import { useEffect } from "react"

export const BGEffect = () => {
  useEffect(() => {
    const existing = document.getElementById("particle-effect-script")
    if (existing) return

    const script = document.createElement("script")
    script.id = "particle-effect-script"
    script.src = `${import.meta.env.BASE_URL}particle-effect.js`
    script.async = true
    document.body.appendChild(script)
  }, [])

  return null
}