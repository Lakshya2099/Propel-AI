"use client";

import { motion, AnimatePresence } from "framer-motion";
import { AIVoiceInput } from "@/components/ui/ai-voice-input";
import { useVapi } from "@/hooks/use-vapi";
import { X, Phone } from "lucide-react";

interface FullPageDemoProps {
    open: boolean;
    onClose: () => void;
}

export function FullPageDemo({ open, onClose }: FullPageDemoProps) {
    const { isSessionActive, status, toggleCall, stopCall } = useVapi();

    const handleClose = () => {
        if (isSessionActive) {
            stopCall();
        }
        onClose();
    };

    return (
        <AnimatePresence>
            {open && (
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.5 }}
                    className="fixed inset-0 z-[100] bg-black"
                >
                    {/* Background effects */}
                    <div className="absolute inset-0 overflow-hidden">
                        <div className="absolute top-1/4 left-1/4 w-[600px] h-[600px] bg-violet-500/20 rounded-full blur-[120px] animate-pulse" />
                        <div className="absolute bottom-1/4 right-1/4 w-[600px] h-[600px] bg-fuchsia-500/20 rounded-full blur-[120px] animate-pulse" style={{ animationDelay: '1s' }} />
                    </div>

                    {/* Close button */}
                    <motion.button
                        type="button"
                        initial={{ opacity: 0, y: -20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.3 }}
                        onClick={handleClose}
                        className="absolute top-6 right-6 z-50 p-3 rounded-full bg-white/10 hover:bg-white/20 transition-colors group cursor-pointer"
                    >
                        <X className="w-6 h-6 text-white group-hover:rotate-90 transition-transform duration-300" />
                    </motion.button>

                    {/* Main content */}
                    <div className="relative z-10 flex flex-col items-center justify-center h-full px-6">
                        {/* Logo and title */}
                        <motion.div
                            initial={{ opacity: 0, y: 30 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.2, duration: 0.6 }}
                            className="text-center mb-12"
                        >
                            <div className="flex items-center justify-center gap-3 mb-4">
                                <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-violet-500 to-fuchsia-500 flex items-center justify-center shadow-lg shadow-violet-500/30">
                                    <Phone className="w-6 h-6 text-white" />
                                </div>
                            </div>
                            <h1 className="text-4xl md:text-6xl font-bold mb-4">
                                <span className="bg-gradient-to-r from-white via-white to-white/50 bg-clip-text text-transparent">
                                    Talk to{" "}
                                </span>
                                <span className="bg-gradient-to-r from-violet-400 via-fuchsia-400 to-pink-400 bg-clip-text text-transparent">
                                    Lana
                                </span>
                            </h1>
                            <p className="text-lg md:text-xl text-white/50 max-w-md mx-auto">
                                Experience our AI voice assistant in real-time
                            </p>
                        </motion.div>

                        {/* Voice input - centered and larger */}
                        <motion.div
                            initial={{ opacity: 0, scale: 0.8 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ delay: 0.4, duration: 0.5, type: "spring" }}
                            className="mb-8"
                        >
                            <AIVoiceInput
                                isActive={isSessionActive}
                                onToggle={toggleCall}
                            />
                        </motion.div>

                        {/* Status */}
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            transition={{ delay: 0.6 }}
                            className="text-center"
                        >
                            {status === 'connecting' ? (
                                <p className="text-blue-400 text-lg animate-pulse">
                                    Connecting to Lana...
                                </p>
                            ) : isSessionActive ? (
                                <p className="text-green-400 text-lg">
                                    Lana is listening...
                                </p>
                            ) : (
                                <p className="text-white/40 text-lg">
                                    Click the microphone to start talking
                                </p>
                            )}
                        </motion.div>

                        {/* Bottom hint */}
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            transition={{ delay: 0.8 }}
                            className="absolute bottom-8 left-1/2 -translate-x-1/2 text-center"
                        >
                            <p className="text-white/30 text-sm">
                                Your voice data is processed securely
                            </p>
                        </motion.div>
                    </div>
                </motion.div>
            )}
        </AnimatePresence>
    );
}
