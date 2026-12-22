'use client'

import { useEffect, useRef } from 'react'

type DemoEventName =
  | 'page_view'
  | 'video_play'
  | 'progress_25'
  | 'progress_50'
  | 'progress_75'
  | 'video_complete'

interface DemoWalkthroughPlayerProps {
  slug: string
  src: string
  poster: string
  title: string
}

// Write-only Azure Application Insights browser telemetry ingestion (Australia East).
// No cookies or localStorage are used; each page load gets an ephemeral session ID.
const TELEMETRY_ENDPOINT =
  'https://australiaeast-1.in.applicationinsights.azure.com/v2/track'
const TELEMETRY_IKEY = 'dc2715b4-4ceb-4e8f-b452-0f8e3435b5db'
const TELEMETRY_ENVELOPE_NAME =
  'Microsoft.ApplicationInsights.dc2715b44ceb4e8fb4520f8e3435b5db.Event'

function makeSessionId(): string {
  try {
    if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') {
      return crypto.randomUUID()
    }
  } catch {
    // Fallback below
  }
  return `s-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 10)}`
}

function getSourceTag(): string {
  try {
    const params = new URLSearchParams(window.location.search)
    return params.get('src') || params.get('utm_source') || 'direct'
  } catch {
    return 'direct'
  }
}

function sendDemoEvent(
  slug: string,
  sessionId: string,
  event: DemoEventName,
  metrics?: { currentTimeSec?: number; durationSec?: number; percentWatched?: number },
): void {
  try {
    const payload = JSON.stringify([
      {
        ver: 1,
        name: TELEMETRY_ENVELOPE_NAME,
        time: new Date().toISOString(),
        iKey: TELEMETRY_IKEY,
        tags: {
          'ai.session.id': sessionId,
          'ai.user.id': sessionId,
        },
        data: {
          baseType: 'EventData',
          baseData: {
            ver: 2,
            name: 'demo_walkthrough',
            properties: {
              slug,
              event,
              sessionId,
              source: getSourceTag(),
              referrer: typeof document !== 'undefined' && document.referrer ? document.referrer : 'direct',
              viewport:
                typeof window !== 'undefined'
                  ? `${window.innerWidth}x${window.innerHeight}`
                  : 'unknown',
            },
            measurements: {
              currentTimeSec: Math.round(metrics?.currentTimeSec ?? 0),
              durationSec: Math.round(metrics?.durationSec ?? 0),
              percentWatched: Math.round(metrics?.percentWatched ?? 0),
            },
          },
        },
      },
    ])

    if (typeof fetch === 'function') {
      fetch(TELEMETRY_ENDPOINT, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: payload,
        keepalive: true,
        mode: 'cors',
      }).catch(() => {
        // Silent failure so playback is never impaired
      })
      return
    }

    if (typeof navigator !== 'undefined' && typeof navigator.sendBeacon === 'function') {
      const blob = new Blob([payload], { type: 'text/plain;charset=UTF-8' })
      navigator.sendBeacon(TELEMETRY_ENDPOINT, blob)
    }
  } catch {
    // Silent failure so playback is never impaired
  }
}

export function DemoWalkthroughPlayer({
  slug,
  src,
  poster,
  title,
}: DemoWalkthroughPlayerProps) {
  const videoRef = useRef<HTMLVideoElement | null>(null)
  const sessionIdRef = useRef<string>('')
  const firedRef = useRef<Set<DemoEventName>>(new Set())

  const emitOnce = (
    event: DemoEventName,
    metrics?: { currentTimeSec?: number; durationSec?: number; percentWatched?: number },
  ) => {
    if (firedRef.current.has(event)) return
    firedRef.current.add(event)
    if (!sessionIdRef.current) {
      sessionIdRef.current = makeSessionId()
    }
    sendDemoEvent(slug, sessionIdRef.current, event, metrics)
  }

  useEffect(() => {
    sessionIdRef.current = makeSessionId()
    emitOnce('page_view')
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [slug])

  const handlePlay = () => {
    const v = videoRef.current
    const duration = v && Number.isFinite(v.duration) ? v.duration : 0
    const current = v ? v.currentTime : 0
    const pct = duration > 0 ? (current / duration) * 100 : 0
    emitOnce('video_play', {
      currentTimeSec: current,
      durationSec: duration,
      percentWatched: pct,
    })
  }

  const handleTimeUpdate = () => {
    const v = videoRef.current
    if (!v || !Number.isFinite(v.duration) || v.duration <= 0) return
    const pct = (v.currentTime / v.duration) * 100
    const metrics = {
      currentTimeSec: v.currentTime,
      durationSec: v.duration,
      percentWatched: pct,
    }
    if (pct >= 25) emitOnce('progress_25', metrics)
    if (pct >= 50) emitOnce('progress_50', metrics)
    if (pct >= 75) emitOnce('progress_75', metrics)
  }

  const handleEnded = () => {
    const v = videoRef.current
    const duration = v && Number.isFinite(v.duration) ? v.duration : 0
    emitOnce('video_complete', {
      currentTimeSec: duration,
      durationSec: duration,
      percentWatched: 100,
    })
  }

  return (
    <div className="border border-homev3-border-strong bg-ink overflow-hidden">
      <video
        ref={videoRef}
        controls
        playsInline
        preload="metadata"
        poster={poster}
        src={src}
        aria-label={title}
        onPlay={handlePlay}
        onTimeUpdate={handleTimeUpdate}
        onEnded={handleEnded}
        className="w-full h-auto block aspect-[16/10] bg-ink"
      >
        Your browser does not support embedded HTML5 video.
      </video>
    </div>
  )
}
