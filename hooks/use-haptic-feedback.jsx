"use client"

import { useCallback, useEffect, useState } from "react"

// type HapticIntensity = "short" | "medium" | "long" | "error"

export function useHapticFeedback() {
    const [hapticSupported, setHapticSupported] = useState(false)

    useEffect(() => {
        // Check if the Vibration API is supported
        setHapticSupported("vibrate" in navigator)
    }, [])

    const triggerHaptic = useCallback(
        (intensity = "short") => {
            if (!hapticSupported) return

            // Different vibration patterns based on intensity
            switch (intensity) {
                case "short":
                    navigator.vibrate(10) // 10ms vibration
                    break
                case "medium":
                    navigator.vibrate(20) // 20ms vibration
                    break
                case "long":
                    navigator.vibrate(40) // 40ms vibration
                    break
                case "error":
                    navigator.vibrate([20, 30, 40]) // Pattern: vibrate, pause, vibrate
                    break
                default:
                    navigator.vibrate(10)
            }
        },
        [hapticSupported],
    )

    return { triggerHaptic, hapticSupported }
}

