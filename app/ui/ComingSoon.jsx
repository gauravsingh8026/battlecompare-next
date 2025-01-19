'use client'

import { useState, useEffect } from 'react'
// import { Button } from "@/components/ui/button"
// import { Input } from "@/components/ui/input"
import { Rocket, Mail } from 'lucide-react'

export default function ComingSoon() {
    const [days, setDays] = useState(0)
    const [hours, setHours] = useState(0)
    const [minutes, setMinutes] = useState(0)
    const [seconds, setSeconds] = useState(0)

    useEffect(() => {
        const target = new Date("2025-12-31 23:59:59")

        const interval = setInterval(() => {
            const now = new Date()
            const difference = target.getTime() - now.getTime()

            const d = Math.floor(difference / (1000 * 60 * 60 * 24))
            setDays(d)

            const h = Math.floor(
                (difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)
            )
            setHours(h)

            const m = Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60))
            setMinutes(m)

            const s = Math.floor((difference % (1000 * 60)) / 1000)
            setSeconds(s)
        }, 1000)

        return () => clearInterval(interval)
    }, [])

    return (
        <div className="h-full flex items-center justify-center bg-gradient-to-br from-purple-600 to-blue-500">
            <div className="text-center text-white p-8 rounded-lg backdrop-blur-lg bg-white/10">
                <Rocket className="w-16 h-16 mx-auto mb-6 animate-bounce" />
                <h1 className="text-4xl font-bold mb-4">Coming Soon</h1>
                <p className="text-xl mb-8">We're working hard to bring you something amazing!</p>
                <div className="flex justify-center space-x-4 mb-8">
                    <div className="text-center">
                        <span className="text-5xl font-bold">{days}</span>
                        <p className="text-sm">Days</p>
                    </div>
                    <div className="text-center">
                        <span className="text-5xl font-bold">{hours}</span>
                        <p className="text-sm">Hours</p>
                    </div>
                    <div className="text-center">
                        <span className="text-5xl font-bold">{minutes}</span>
                        <p className="text-sm">Minutes</p>
                    </div>
                    <div className="text-center">
                        <span className="text-5xl font-bold">{seconds}</span>
                        <p className="text-sm">Seconds</p>
                    </div>
                </div>
                {/* <div className="flex flex-col sm:flex-row justify-center items-center space-y-4 sm:space-y-0 sm:space-x-4">
                    <Input
                        type="email"
                        placeholder="Enter your email"
                        className="bg-white/20 border-white/40 text-white placeholder-white/60 w-full sm:w-64"
                    />
                    <Button className="w-full sm:w-auto">
                        <Mail className="mr-2 h-4 w-4" /> Notify Me
                    </Button>
                </div> */}
            </div>
        </div>
    )
}

