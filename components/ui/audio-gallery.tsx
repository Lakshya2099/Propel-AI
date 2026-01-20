"use client";

import { useState, useRef, useEffect } from "react";
import { motion } from "framer-motion";
import { Play, Pause, Wrench, Home, Stethoscope } from "lucide-react";
import { cn } from "@/lib/utils";
import { Card, CardContent } from "@/components/ui/card";

interface AudioSample {
    id: string;
    title: string;
    description: string;
    icon: React.ElementType;
    audioUrl: string;
    accentColor: string;
    glowColor: string;
}

const audioSamples: AudioSample[] = [
    {
        id: "hvac",
        title: "HVAC - Emergency Repair",
        description: "Customer needs urgent AC repair. AI qualifies the lead and books same-day appointment.",
        icon: Wrench,
        audioUrl: "/audio/hvac-sample.mp3", // Replace with actual URL
        accentColor: "text-blue-400",
        glowColor: "hover:border-blue-500/50 data-[playing=true]:border-blue-500 data-[playing=true]:shadow-blue-500/20",
    },
    {
        id: "realestate",
        title: "Real Estate - Lead Qualification",
        description: "Prospect inquires about a $500k listing. AI gathers budget, timeline, and pre-approval status.",
        icon: Home,
        audioUrl: "/audio/realestate-sample.mp3", // Replace with actual URL
        accentColor: "text-green-400",
        glowColor: "hover:border-green-500/50 data-[playing=true]:border-green-500 data-[playing=true]:shadow-green-500/20",
    },
    {
        id: "dental",
        title: "Dental - Appointment Booking",
        description: "Patient calls to schedule a cleaning. AI checks availability and confirms the booking.",
        icon: Stethoscope,
        audioUrl: "/audio/dental-sample.mp3", // Replace with actual URL
        accentColor: "text-violet-400",
        glowColor: "hover:border-violet-500/50 data-[playing=true]:border-violet-500 data-[playing=true]:shadow-violet-500/20",
    },
];

function Waveform({ isPlaying }: { isPlaying: boolean }) {
    const bars = 24;

    return (
        <div className="flex items-center justify-center gap-0.5 h-8 w-full">
            {[...Array(bars)].map((_, i) => (
                <motion.div
                    key={i}
                    className={cn(
                        "w-1 rounded-full transition-colors",
                        isPlaying ? "bg-white/60" : "bg-white/20"
                    )}
                    animate={isPlaying ? {
                        height: [4, 16 + Math.random() * 16, 4],
                    } : {
                        height: 4,
                    }}
                    transition={isPlaying ? {
                        duration: 0.5 + Math.random() * 0.3,
                        repeat: Infinity,
                        repeatType: "reverse",
                        delay: i * 0.02,
                    } : {
                        duration: 0.2,
                    }}
                />
            ))}
        </div>
    );
}

interface AudioCardProps {
    sample: AudioSample;
    isPlaying: boolean;
    onPlay: () => void;
    onPause: () => void;
}

function AudioCard({ sample, isPlaying, onPlay, onPause }: AudioCardProps) {
    const Icon = sample.icon;

    return (
        <Card
            data-playing={isPlaying}
            className={cn(
                "bg-zinc-900/50 border-white/10 transition-all duration-300 shadow-lg",
                sample.glowColor,
                isPlaying && "shadow-lg"
            )}
        >
            <CardContent className="p-6">
                <div className="flex items-start gap-4 mb-4">
                    <div className={cn(
                        "w-12 h-12 rounded-xl flex items-center justify-center bg-white/5",
                        sample.accentColor
                    )}>
                        <Icon className="w-6 h-6" />
                    </div>
                    <div className="flex-1 min-w-0">
                        <h3 className="text-lg font-semibold text-white truncate">{sample.title}</h3>
                        <p className="text-sm text-gray-400 line-clamp-2 mt-1">{sample.description}</p>
                    </div>
                </div>

                {/* Waveform Visualizer */}
                <div className="mb-4">
                    <Waveform isPlaying={isPlaying} />
                </div>

                {/* Play/Pause Button */}
                <button
                    onClick={isPlaying ? onPause : onPlay}
                    className={cn(
                        "w-full py-3 rounded-xl flex items-center justify-center gap-2 font-medium transition-all",
                        isPlaying
                            ? "bg-white text-black hover:bg-gray-200"
                            : "bg-white/10 text-white hover:bg-white/20"
                    )}
                >
                    {isPlaying ? (
                        <>
                            <Pause className="w-5 h-5" />
                            <span>Pause</span>
                        </>
                    ) : (
                        <>
                            <Play className="w-5 h-5" />
                            <span>Play Sample</span>
                        </>
                    )}
                </button>
            </CardContent>
        </Card>
    );
}

export function AudioGallery() {
    const [currentlyPlaying, setCurrentlyPlaying] = useState<string | null>(null);
    const audioRef = useRef<HTMLAudioElement | null>(null);

    // Cleanup audio on unmount
    useEffect(() => {
        return () => {
            if (audioRef.current) {
                audioRef.current.pause();
                audioRef.current = null;
            }
        };
    }, []);

    const handlePlay = (sample: AudioSample) => {
        // Stop current audio if playing
        if (audioRef.current) {
            audioRef.current.pause();
            audioRef.current = null;
        }

        // Create new audio instance
        const audio = new Audio(sample.audioUrl);
        audioRef.current = audio;

        audio.addEventListener("ended", () => {
            // Only update state if this audio instance is still current
            if (audioRef.current === audio) {
                setCurrentlyPlaying(null);
            }
        });

        audio.addEventListener("error", () => {
            // Only update state if this audio instance is still current
            if (audioRef.current === audio) {
                console.warn(`Failed to load audio: ${sample.audioUrl}`);
                setCurrentlyPlaying(null);
            }
        });

        setCurrentlyPlaying(sample.id);

        audio.play().catch((err) => {
            // Ignore AbortError - happens when audio is interrupted (user clicks another sample)
            if (err.name === "AbortError") {
                return;
            }
            // Only log real errors if this audio instance is still current
            if (audioRef.current === audio) {
                console.error("Audio playback failed:", err);
                setCurrentlyPlaying(null);
            }
        });
    };

    const handlePause = () => {
        if (audioRef.current) {
            audioRef.current.pause();
        }
        setCurrentlyPlaying(null);
    };

    return (
        <section className="py-20 bg-black">
            <div className="max-w-6xl mx-auto px-6">
                {/* Section Header */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    className="text-center mb-12"
                >
                    <h2 className="text-3xl md:text-5xl font-bold mb-4">
                        <span className="bg-gradient-to-r from-white to-white/80 bg-clip-text text-transparent">
                            Hear Lana in Action
                        </span>
                    </h2>
                    <p className="text-gray-400 text-lg max-w-2xl mx-auto">
                        Listen to real call samples across different industries.
                        No scripts—just natural conversation.
                    </p>
                </motion.div>

                {/* Audio Cards Grid */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, delay: 0.2 }}
                    className="grid md:grid-cols-2 lg:grid-cols-3 gap-6"
                >
                    {audioSamples.map((sample) => (
                        <AudioCard
                            key={sample.id}
                            sample={sample}
                            isPlaying={currentlyPlaying === sample.id}
                            onPlay={() => handlePlay(sample)}
                            onPause={handlePause}
                        />
                    ))}
                </motion.div>
            </div>
        </section>
    );
}
