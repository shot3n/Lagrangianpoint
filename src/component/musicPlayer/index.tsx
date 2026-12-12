import { useEffect, useRef, useState } from "react"
import { LazyDiv } from "../lazyDiv"

const AUDIO_SRC = "/Lagrangianpoint/bgm.mp3"
const BG_IMAGE_SRC = "/Lagrangianpoint/lp-bg.png"
const LABEL_IMAGE_SRC = "/Lagrangianpoint/lp-label.png"
const TRACK_TITLE = "OUR WEDDING BGM"

const WAVE_BARS = [
  28, 45, 62, 38, 75, 92, 55, 40, 84, 68, 95, 50, 35, 78, 88, 60, 42, 70, 52,
  36, 64, 48, 30, 58, 40, 26, 34, 22,
]

const formatTime = (sec: number) => {
  if (!Number.isFinite(sec) || sec < 0) return "0:00"
  const m = Math.floor(sec / 60)
  const s = Math.floor(sec % 60)
  return `${m}:${s.toString().padStart(2, "0")}`
}

export const MusicPlayer = () => {
  const audioRef = useRef<HTMLAudioElement | null>(null)
  const [isPlaying, setIsPlaying] = useState(false)
  const [currentTime, setCurrentTime] = useState(0)
  const [duration, setDuration] = useState(0)
  const [isMuted, setIsMuted] = useState(false)

  useEffect(() => {
    const audio = audioRef.current
    if (!audio) return

    let hasUserInteracted = false

    const tryPlay = async () => {
      try {
        await audio.play()
        setIsPlaying(true)
        removeInteractionListeners()
      } catch {
        setIsPlaying(false)
      }
    }

    const handleFirstInteraction = () => {
      if (hasUserInteracted || !audio.paused) return
      hasUserInteracted = true
      void tryPlay()
    }

    const removeInteractionListeners = () => {
      window.removeEventListener("pointerdown", handleFirstInteraction)
      window.removeEventListener("keydown", handleFirstInteraction)
    }

    const onPlay = () => setIsPlaying(true)
    const onPause = () => setIsPlaying(false)
    const onTimeUpdate = () => setCurrentTime(audio.currentTime)
    const onLoadedMetadata = () => setDuration(audio.duration || 0)
    const onEnded = () => setIsPlaying(false)

    audio.addEventListener("play", onPlay)
    audio.addEventListener("pause", onPause)
    audio.addEventListener("timeupdate", onTimeUpdate)
    audio.addEventListener("loadedmetadata", onLoadedMetadata)
    audio.addEventListener("ended", onEnded)

    window.addEventListener("pointerdown", handleFirstInteraction, { passive: true })
    window.addEventListener("keydown", handleFirstInteraction)

    void tryPlay()

    return () => {
      removeInteractionListeners()
      audio.removeEventListener("play", onPlay)
      audio.removeEventListener("pause", onPause)
      audio.removeEventListener("timeupdate", onTimeUpdate)
      audio.removeEventListener("loadedmetadata", onLoadedMetadata)
      audio.removeEventListener("ended", onEnded)
    }
  }, [])

  const togglePlay = async () => {
    const audio = audioRef.current
    if (!audio) return

    if (!audio.paused) {
      audio.pause()
      setIsPlaying(false)
    } else {
      try {
        await audio.play()
        setIsPlaying(true)
      } catch (err) {
        console.error("Audio playback failed:", err)
      }
    }
  }

  const handleRestart = () => {
    const audio = audioRef.current
    if (!audio) return
    audio.currentTime = 0
    setCurrentTime(0)
  }

  const toggleMute = () => {
    const audio = audioRef.current
    if (!audio) return
    audio.muted = !isMuted
    setIsMuted(!isMuted)
  }

  const handleSeek = (e: React.MouseEvent<HTMLDivElement>) => {
    const audio = audioRef.current
    if (!audio || !duration) return
    const rect = e.currentTarget.getBoundingClientRect()
    const ratio = Math.min(Math.max((e.clientX - rect.left) / rect.width, 0), 1)
    audio.currentTime = ratio * duration
    setCurrentTime(audio.currentTime)
  }

  const progressRatio = duration > 0 ? currentTime / duration : 0

  return (
    <LazyDiv className="music-player-card">
      <audio
        ref={audioRef}
        src={AUDIO_SRC}
        autoPlay
        preload="auto"
        loop
      />

      <div className="lp-player-box">
        <img
          src={BG_IMAGE_SRC}
          alt=""
          aria-hidden="true"
          className="lp-bg-art"
          onError={(e) => {
            e.currentTarget.style.display = "none"
          }}
        />
        <div className="lp-bg-overlay" />

        <div className="lp-track-title">{TRACK_TITLE}</div>

        <div className={`lp-vinyl-wrapper ${isPlaying ? "spinning" : ""}`}>
          <div className="lp-vinyl-disc">
            <div className="lp-vinyl-grooves" />
            <div className="lp-vinyl-label">
              <img
                src={LABEL_IMAGE_SRC}
                alt=""
                aria-hidden="true"
                onError={(e) => {
                  e.currentTarget.style.display = "none"
                }}
              />
              <span className="lp-spindle-hole" />
            </div>
          </div>
        </div>

        <div className="lp-controls-area">
          <div
            className="lp-waveform"
            onClick={handleSeek}
            role="slider"
            aria-label="재생 위치 조절"
            aria-valuemin={0}
            aria-valuemax={Math.floor(duration)}
            aria-valuenow={Math.floor(currentTime)}
          >
            {WAVE_BARS.map((height, idx) => {
              const barRatio = (idx + 1) / WAVE_BARS.length
              const isActive = barRatio <= progressRatio
              return (
                <span
                  key={idx}
                  className={`wave-bar ${isActive ? "active" : ""}`}
                  style={{ height: `${height}%` }}
                />
              )
            })}
          </div>

          <div className="lp-progress-line" onClick={handleSeek}>
            <div
              className="lp-progress-fill"
              style={{ width: `${progressRatio * 100}%` }}
            />
            <span
              className="lp-progress-dot"
              style={{ left: `${progressRatio * 100}%` }}
            />
          </div>

          <div className="lp-time-row">
            <span>{formatTime(currentTime)}</span>
            <span>{formatTime(duration)}</span>
          </div>

          <div className="lp-buttons-row">
            <button
              type="button"
              className="lp-btn"
              onClick={handleRestart}
              aria-label="처음부터 재생"
              title="처음부터"
            >
              ⏮
            </button>
            <button
              type="button"
              className="lp-btn play-btn"
              onClick={togglePlay}
              aria-label={isPlaying ? "일시정지" : "재생"}
            >
              {isPlaying ? "❚❚" : "▶"}
            </button>
            <button
              type="button"
              className="lp-btn"
              onClick={toggleMute}
              aria-label={isMuted ? "음소거 해제" : "음소거"}
              title={isMuted ? "소리 켜기" : "음소거"}
            >
              {isMuted ? "🔇" : "🔊"}
            </button>
          </div>
        </div>
      </div>
    </LazyDiv>
  )
}