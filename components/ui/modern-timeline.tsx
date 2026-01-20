"use client"
import React from "react"
import { motion } from "framer-motion"
import { cn } from "@/lib/utils"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { PhoneMissed, Bot, DollarSign } from "lucide-react"

export interface TimelineItem {
    title: string
    description: string
    date?: string
    image?: string
    status?: "problem" | "solution" | "result"
    category?: string
}

export interface TimelineProps {
    items: readonly TimelineItem[] | TimelineItem[]
    className?: string
}

const getStatusConfig = (status: TimelineItem["status"]) => {
    const configs = {
        problem: {
            progressColor: "bg-red-500",
            borderColor: "border-red-500/20",
            badgeBg: "bg-red-500/10",
            badgeText: "text-red-500",
            icon: PhoneMissed
        },
        solution: {
            progressColor: "bg-blue-500",
            borderColor: "border-blue-500/20",
            badgeBg: "bg-blue-500/10",
            badgeText: "text-blue-400",
            icon: Bot
        },
        result: {
            progressColor: "bg-green-500",
            borderColor: "border-green-500/20",
            badgeBg: "bg-green-500/10",
            badgeText: "text-green-500",
            icon: DollarSign
        }
    }
    return configs[status || "solution"]
}

export function Timeline({ items, className }: TimelineProps) {
    if (!items.length) return null

    return (
        <section className={cn("w-full max-w-4xl mx-auto px-4 py-16", className)}>
            <div className="relative">
                {/* Vertical Line */}
                <div className="absolute left-6 top-0 bottom-0 w-px bg-white/10" />

                <div className="space-y-12 relative">
                    {items.map((item, index) => {
                        const config = getStatusConfig(item.status)
                        const Icon = config.icon

                        return (
                            <motion.div
                                key={index}
                                initial={{ opacity: 0, x: -20 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                viewport={{ once: true, margin: "-50px" }}
                                transition={{ duration: 0.5, delay: index * 0.1 }}
                                className="relative pl-16 sm:pl-20"
                            >
                                {/* Timeline Dot/Icon */}
                                <div className={cn(
                                    "absolute left-2 sm:left-2 -translate-x-1/2 w-10 h-10 rounded-full border-2 border-black flex items-center justify-center z-10 bg-zinc-900",
                                    config.badgeText,
                                    config.borderColor
                                )}>
                                    <Icon size={18} />
                                </div>

                                {/* Content Card */}
                                <Card className="bg-zinc-900/50 border-white/10 hover:border-blue-500/30 transition-all duration-300">
                                    <CardContent className="p-6">
                                        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-2">
                                            <h3 className="text-xl font-bold text-white">{item.title}</h3>
                                            <Badge variant="outline" className={cn("w-fit", config.badgeBg, config.badgeText, "border-0")}>
                                                {item.category}
                                            </Badge>
                                        </div>
                                        <p className="text-gray-400 leading-relaxed">
                                            {item.description}
                                        </p>
                                    </CardContent>
                                </Card>
                            </motion.div>
                        )
                    })}
                </div>
            </div>
        </section>
    )
}
