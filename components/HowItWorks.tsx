"use client";

import { motion } from "framer-motion";
import { Calendar, Settings, Code, Rocket, TrendingUp } from "lucide-react";
import RadialOrbitalTimeline from "@/components/ui/radial-orbital-timeline";

const workflowData = [
    {
        id: 1,
        title: "Discovery Call",
        date: "Step 1",
        content: "We book a 15-min call to map out your call flows and qualify your needs.",
        category: "Onboarding",
        icon: Calendar,
        relatedIds: [2],
        status: "completed" as const,
        energy: 100,
    },
    {
        id: 2,
        title: "Bot Customization",
        date: "Step 2",
        content: "We clone your voice or pick a pro voice, and upload your knowledge base.",
        category: "Setup",
        icon: Settings,
        relatedIds: [1, 3],
        status: "in-progress" as const,
        energy: 80,
    },
    {
        id: 3,
        title: "Testing Phase",
        date: "Step 3",
        content: "We stress-test Lana against accents, interruptions, and complex queries.",
        category: "QA",
        icon: Code,
        relatedIds: [2, 4],
        status: "pending" as const,
        energy: 60,
    },
    {
        id: 4,
        title: "Go Live",
        date: "Launch",
        content: "Lana starts answering 24/7. You get instant logs and recording access.",
        category: "Launch",
        icon: Rocket,
        relatedIds: [3, 5],
        status: "pending" as const,
        energy: 40,
    },
    {
        id: 5,
        title: "Scale & Optimize",
        date: "Growth",
        content: "We tweak the script based on real data to increase conversion rates.",
        category: "Growth",
        icon: TrendingUp,
        relatedIds: [4],
        status: "pending" as const,
        energy: 20,
    },
];

export default function HowItWorks() {
    return (
        <section className="py-20 bg-black relative overflow-hidden">
            {/* Background Effects */}
            <div className="absolute inset-0 pointer-events-none">
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-violet-500/5 rounded-full blur-3xl" />
            </div>

            <div className="relative z-10 max-w-7xl mx-auto px-6">
                {/* Section Header */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    className="text-center mb-8"
                >
                    <h2 className="text-3xl md:text-5xl font-bold mb-4">
                        <span className="bg-gradient-to-r from-white to-white/80 bg-clip-text text-transparent">
                            How It Works
                        </span>
                    </h2>
                    <p className="text-gray-400 text-lg max-w-2xl mx-auto">
                        From discovery to deployment in days, not months.
                        Here's your journey to 24/7 lead capture.
                    </p>
                </motion.div>

                {/* Orbital Timeline */}
                <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8, delay: 0.2 }}
                >
                    <RadialOrbitalTimeline timelineData={workflowData} />
                </motion.div>
            </div>
        </section>
    );
}
