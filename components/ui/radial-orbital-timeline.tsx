"use client";

import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { cn } from "@/lib/utils";

interface TimelineItem {
    id: number;
    title: string;
    date: string;
    content: string;
    category: string;
    icon: React.ElementType;
    relatedIds: number[];
    status: "completed" | "in-progress" | "pending";
    energy: number;
}

interface RadialOrbitalTimelineProps {
    timelineData: TimelineItem[];
}

export default function RadialOrbitalTimeline({ timelineData }: RadialOrbitalTimelineProps) {
    const [expandedItem, setExpandedItem] = useState<number | null>(null);
    const [rotationAngle, setRotationAngle] = useState(0);
    const [radius, setRadius] = useState(140); // Default to smaller radius for mobile
    const [autoRotate, setAutoRotate] = useState(true);
    const containerRef = useRef<HTMLDivElement>(null);

    // Update radius based on screen size
    useEffect(() => {
        const handleResize = () => {
            setRadius(window.innerWidth < 768 ? 140 : 180);
        };

        // Initial check
        handleResize();

        window.addEventListener('resize', handleResize);
        return () => window.removeEventListener('resize', handleResize);
    }, []);

    // Auto-rotation effect
    useEffect(() => {
        let rotationTimer: NodeJS.Timeout;
        if (autoRotate) {
            rotationTimer = setInterval(() => {
                setRotationAngle((prev) => (prev + 0.3) % 360);
            }, 50);
        }
        return () => clearInterval(rotationTimer);
    }, [autoRotate]);

    const toggleItem = (id: number, e: React.MouseEvent) => {
        e.stopPropagation();
        if (expandedItem === id) {
            setExpandedItem(null);
            setAutoRotate(true);
        } else {
            setExpandedItem(id);
            setAutoRotate(false);
            // Center the clicked node
            const nodeIndex = timelineData.findIndex((item) => item.id === id);
            const targetAngle = (nodeIndex / timelineData.length) * 360;
            setRotationAngle(270 - targetAngle);
        }
    };

    const calculateNodePosition = (index: number, total: number) => {
        const angle = ((index / total) * 360 + rotationAngle) % 360;
        const radian = (angle * Math.PI) / 180;
        const x = radius * Math.cos(radian);
        const y = radius * Math.sin(radian);
        const scale = 0.7 + 0.3 * ((1 + Math.sin(radian)) / 2);
        const zIndex = Math.round(100 + 50 * Math.sin(radian));
        const opacity = Math.max(0.4, scale);
        return { x, y, scale, zIndex, opacity };
    };

    // Step-based vibrant gradients
    const getStepGradient = (stepId: number) => {
        switch (stepId) {
            case 1: return "from-green-400 to-emerald-600"; // Discovery
            case 2: return "from-purple-400 to-indigo-600"; // Setup
            case 3: return "from-blue-400 to-cyan-600"; // QA
            case 4: return "from-orange-400 to-red-600"; // Launch
            case 5: return "from-pink-400 to-rose-600"; // Growth
            default: return "from-violet-400 to-fuchsia-600";
        }
    };

    const getStepGlow = (stepId: number) => {
        switch (stepId) {
            case 1: return "shadow-green-500/50";
            case 2: return "shadow-purple-500/50";
            case 3: return "shadow-blue-500/50";
            case 4: return "shadow-orange-500/50";
            case 5: return "shadow-pink-500/50";
            default: return "shadow-violet-500/50";
        }
    };

    return (
        <div
            ref={containerRef}
            className="relative w-full h-[600px] md:h-[700px] flex items-center justify-center overflow-hidden"
            onClick={() => {
                setExpandedItem(null);
                setAutoRotate(true);
            }}
        >
            {/* Central Hub - Logo */}
            <motion.div
                className="absolute z-50 w-24 h-24 md:w-28 md:h-28 rounded-full flex items-center justify-center"
                animate={{
                    boxShadow: autoRotate
                        ? ["0 0 40px rgba(139, 92, 246, 0.4)", "0 0 70px rgba(139, 92, 246, 0.6)", "0 0 40px rgba(139, 92, 246, 0.4)"]
                        : "0 0 50px rgba(139, 92, 246, 0.5)"
                }}
                transition={{ duration: 2, repeat: Infinity }}
            >
                {/* Glow ring behind logo */}
                <div className="absolute inset-0 rounded-full bg-gradient-to-br from-violet-500/30 to-fuchsia-500/30 blur-xl animate-pulse" />
                <div className="relative w-20 h-20 md:w-24 md:h-24 rounded-full overflow-hidden border-2 border-white/30 shadow-2xl shadow-violet-500/40">
                    <img
                        src="/logo.jpg"
                        alt="Propel AI"
                        className="w-full h-full object-cover"
                    />
                </div>
            </motion.div>

            {/* Orbital Ring */}
            <motion.div
                className="absolute rounded-full border border-white/10"
                animate={{ width: radius * 2, height: radius * 2 }}
            />
            <motion.div
                className="absolute rounded-full border border-white/5"
                animate={{ width: radius * 2 + 40, height: radius * 2 + 40 }}
            />

            {/* Orbital Nodes */}
            {timelineData.map((item, index) => {
                const { x, y, scale, zIndex, opacity } = calculateNodePosition(index, timelineData.length);
                const Icon = item.icon;
                const isExpanded = expandedItem === item.id;

                return (
                    <motion.div
                        key={item.id}
                        className="absolute cursor-pointer"
                        style={{ zIndex: isExpanded ? 200 : zIndex }}
                        animate={{
                            x,
                            y,
                            scale: isExpanded ? 1.2 : scale,
                            opacity: isExpanded ? 1 : opacity,
                        }}
                        transition={{ type: "spring", stiffness: 100, damping: 20 }}
                        onClick={(e) => toggleItem(item.id, e)}
                    >
                        {/* Node Circle */}
                        <motion.div
                            className={cn(
                                "w-16 h-16 md:w-20 md:h-20 rounded-full flex items-center justify-center border-2 transition-all duration-300 shadow-lg",
                                `bg-gradient-to-br ${getStepGradient(item.id)}`,
                                getStepGlow(item.id),
                                isExpanded ? "border-white shadow-xl" : "border-white/30"
                            )}
                            whileHover={{ scale: 1.15 }}
                            whileTap={{ scale: 0.95 }}
                        >
                            <Icon className="w-6 h-6 md:w-8 md:h-8 text-white drop-shadow-lg" />
                        </motion.div>

                        {/* Step Badge */}
                        <div className="absolute -top-2 -right-2 w-6 h-6 rounded-full bg-black border border-white/30 flex items-center justify-center">
                            <span className="text-xs font-bold text-white">{item.id}</span>
                        </div>

                        {/* Expanded Card */}
                        <AnimatePresence>
                            {isExpanded && (
                                <motion.div
                                    initial={{ opacity: 0, scale: 0.8, y: 10 }}
                                    animate={{ opacity: 1, scale: 1, y: 0 }}
                                    exit={{ opacity: 0, scale: 0.8, y: 10 }}
                                    transition={{ duration: 0.2 }}
                                    className="absolute top-full left-1/2 -translate-x-1/2 mt-4 w-64 md:w-72 p-4 rounded-2xl bg-black/90 backdrop-blur-xl border border-white/20 shadow-2xl"
                                    onClick={(e) => e.stopPropagation()}
                                >
                                    <div className="flex items-center gap-2 mb-2">
                                        <span className={cn(
                                            "px-2 py-0.5 rounded-full text-xs font-medium",
                                            item.status === "completed" && "bg-green-500/20 text-green-400",
                                            item.status === "in-progress" && "bg-violet-500/20 text-violet-400",
                                            item.status === "pending" && "bg-gray-500/20 text-gray-400"
                                        )}>
                                            {item.date}
                                        </span>
                                        <span className="text-xs text-white/50">{item.category}</span>
                                    </div>
                                    <h4 className="text-lg font-bold text-white mb-2">{item.title}</h4>
                                    <p className="text-sm text-white/60 leading-relaxed">{item.content}</p>
                                </motion.div>
                            )}
                        </AnimatePresence>
                    </motion.div>
                );
            })}

            {/* Instructions */}
            <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1 }}
                className="absolute bottom-4 text-white/40 text-sm"
            >
                Click on any step to learn more
            </motion.p>
        </div>
    );
}
