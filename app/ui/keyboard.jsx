"use client"

import { useEffect, useState } from "react"
import { Button } from "./button"
import { SkipBackIcon as Backspace, Vibrate, VibrateIcon, VibrateOff } from "lucide-react"
import { useHapticFeedback } from "@/hooks/use-haptic-feedback"

export default function Keyboard({
    onKeyPress,
    disabledKeys = [],
    usedHints = 0,
    maxHints = 3,
    onUseHint = () => { },
    wrongKeys= new Set(),
    rightKeys = new Set(),
    // enableHaptic = true,
}) {
    const [enableHaptic, setEnableHaptic] = useState(true);
    const rows = [
        ["Q", "W", "E", "R", "T", "Y", "U", "I", "O", "P"],
        ["A", "S", "D", "F", "G", "H", "J", "K", "L"],
        ["Z", "X", "C", "V", "B", "N", "M"],
    ]
    const { triggerHaptic, hapticSupported } = useHapticFeedback()
    const handleKeyPress = (key) => {
        if (enableHaptic) {
            if (key === "ENTER" || key === "BACKSPACE") {
                triggerHaptic("medium")
            } else {
                triggerHaptic("short")
            }
        }
        onKeyPress(key)
    }
    const handleHintPress = () => {
        if (enableHaptic) {
            triggerHaptic("long")
        }
        onUseHint()
    }
    // const handleKeyDown = (e) => {
    //     const key = e.key.toUpperCase()

    //     if (key === "ENTER") {
    //         onKeyPress("ENTER")
    //     } else if (key === "BACKSPACE") {
    //         onKeyPress("BACKSPACE")
    //     } else if (/^[A-Z]$/.test(key)) {
    //         onKeyPress(key)
    //     }
    // }

    // useEffect(() => {
    //     window.addEventListener("keydown", handleKeyDown)
    //     return () => {
    //         window.removeEventListener("keydown", handleKeyDown)
    //     }
    // }, [])

    const hintsRemaining = maxHints - usedHints

    return (
        <div className="w-full max-w-3xl mx-auto p-2 select-none">
            {/* Hint buttons row */}
            <div className="flex justify-center mb-4 gap-2">
                {hapticSupported  && <Button
                    
                    variant="default"
                    className={`h-10 px-4`}
                    onClick={()=>setEnableHaptic(!enableHaptic)}
                    
                >
                    {enableHaptic ? <Vibrate className="h-4 w-4 sm:h-5 sm:w-5" /> :
                        <VibrateOff className="h-4 w-4 sm:h-5 sm:w-5" />}
                </Button>}
                {Array.from({ length: maxHints }).map((_, index) => (
                    <Button
                        key={`hint-${index}`}
                        variant={index < usedHints ? "outline" : "default"}
                        className={`h-10 px-4 ${index < usedHints ? "opacity-50" : ""}`}
                        onClick={handleHintPress}
                        disabled={index < usedHints || hintsRemaining === 0}
                    >
                        {index < usedHints ? "Used" : "Hint"}
                    </Button>
                ))}
            </div>

            {/* Keyboard rows */}
            <div className="flex flex-col items-center gap-1.5">
                {rows.map((row, rowIndex) => (
                    <div key={`row-${rowIndex}`} className="flex justify-center gap-1.5 w-full">
                        {rowIndex === 2 && (
                            <Button className="h-12 px-2 sm:px-4" onClick={() => handleKeyPress("BACKSPACE")}>
                                <Backspace className="h-4 w-4 sm:h-5 sm:w-5" />
                            </Button>
                            
                        )}

                        {row.map((key) => (
                            <Button
                                key={key}
                                variant={rightKeys.has(key) ? 'right-outline':(wrongKeys.has(key) ? 'wrong-outline':'outline')}
                                className={`h-12 w-8 sm:w-10 md:w-12 text-sm sm:text-base font-medium ${disabledKeys.includes(key) ? "opacity-50 bg-muted" : ""
                                    }`}
                                onClick={() => handleKeyPress(key)}
                                disabled={disabledKeys.includes(key)}
                            >
                                {key}
                            </Button>
                        ))}

                        {rowIndex === 2 && (
                            <Button className="h-12 px-2 sm:px-4 text-xs sm:text-sm font-medium"
                                onClick={() => handleKeyPress("ENTER")}
                            >
                                Enter
                            </Button>
                        )}
                    </div>
                ))}
            </div>
        </div>
    )
}

