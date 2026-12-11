import { useEffect } from "react"

export const BGEffect = () => {
  useEffect(() => {
    const existing = document.getElementById("particle-effect-script")
    if (existing) return

    ;(window as unknown as { PARTICLE_SETTINGS?: Record<string, unknown> }).PARTICLE_SETTINGS = {
      shape: "trail",
      count: 20,
      speed: 0.6,
      size: [2, 3],
      colors: ["#ff5c8a", "#ffd93d", "#60a5fa"],
      layer: 9999,
    }

    const script = document.createElement("script")
    script.id = "particle-effect-script"
    script.src = `${import.meta.env.BASE_URL}particle-effect.js`
    script.async = true
    document.body.appendChild(script)
  }, [])

  return null
}