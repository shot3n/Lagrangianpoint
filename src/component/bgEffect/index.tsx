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
      colors: ["#ececec", "#f3f3f1", "#ece9e3"],
      layer: 9999,
    }

    const script = document.createElement("script")
    script.id = "particle-effect-script"
    script.src = "/Lagrangianpoint/particle-effect.js"
    script.async = true
    document.body.appendChild(script)
  }, [])

  return null
}