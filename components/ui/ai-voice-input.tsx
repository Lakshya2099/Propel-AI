"use client";
import { Mic, PhoneOff } from "lucide-react";
import { useState, useEffect } from "react";
import { cn } from "@/lib/utils";

interface AIVoiceInputProps {
    onToggle: () => void;
    isActive: boolean;
    visualizerBars?: number;
    className?: string;
}

export function AIVoiceInput({
    onToggle,
    isActive,
    visualizerBars = 48,
    className
}: AIVoiceInputProps) {
    const [time, setTime] = useState(0);
    const [isClient, setIsClient] = useState(false);

    useEffect(() => {
        setIsClient(true);
    }, []);

    // Timer Logic
    useEffect(() => {
        let intervalId: NodeJS.Timeout;
        if (isActive) {
            intervalId = setInterval(() => setTime((t) => t + 1), 1000);
        } else {
            setTime(0);
        }
        return () => clearInterval(intervalId);
    }, [isActive]);

    const formatTime = (seconds: number) => {
        const mins = Math.floor(seconds / 60);
        const secs = seconds % 60;
        return `${mins.toString().padStart(2, "0")}:${secs.toString().padStart(2, "0")}`;
    };

    return (
        <div className={cn("w-full py-4", className)}>
            <div className="relative max-w-xl w-full mx-auto flex items-center flex-col gap-4">

                {/* Timer */}
                <span className={cn(
                    "font-mono text-2xl transition-opacity duration-300",
                    isActive ? "text-white" : "text-white/30"
                )}>
                    {formatTime(time)}
                </span>

                {/* Visualizer */}
                <div className="h-12 w-64 flex items-center justify-center gap-1">
                    {[...Array(visualizerBars)].map((_, i) => (
                        <div
                            key={i}
                            className={cn(
                                "w-1 rounded-full transition-all duration-300",
                                isActive ? "bg-blue-500 animate-pulse" : "bg-white/10 h-1"
                            )}
                            style={isActive && isClient ? {
                                height: `${20 + Math.random() * 80}%`,
                                animationDelay: `${i * 0.05}s`,
                            } : undefined}
                        />
                    ))}
                </div>

                {/* Status Text */}
                <p className="h-4 text-sm text-gray-400">
                    {isActive ? "Lana is listening..." : "Ready to start"}
                </p>

                {/* Mic Button */}
                <button
                    className={cn(
                        "group w-20 h-20 rounded-full flex items-center justify-center transition-all shadow-xl",
                        isActive
                            ? "bg-red-500 hover:bg-red-600 animate-pulse"
                            : "bg-white hover:bg-gray-200"
                    )}
                    type="button"
                    onClick={onToggle}
                >
                    {isActive ? (
                        <PhoneOff className="w-8 h-8 text-white" />
                    ) : (
                        <Mic className="w-8 h-8 text-black" />
                    )}
                </button>
            </div>
        </div>
    );
}
