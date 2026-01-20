"use client";

import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { AIVoiceInput } from "@/components/ui/ai-voice-input";
import { useVapi } from "@/hooks/use-vapi";
import { Sparkles } from "lucide-react";

interface DemoModalProps {
    open: boolean;
    onOpenChange: (open: boolean) => void;
}

export function DemoModal({ open, onOpenChange }: DemoModalProps) {
    const { isSessionActive, status, toggleCall, stopCall } = useVapi();

    const handleOpenChange = (newOpen: boolean) => {
        // If closing the modal while a call is active, stop the call
        if (!newOpen && isSessionActive) {
            stopCall();
        }
        onOpenChange(newOpen);
    };

    return (
        <Dialog open={open} onOpenChange={handleOpenChange}>
            <DialogContent className="sm:max-w-md bg-black/95 backdrop-blur-xl border-white/10">
                <DialogHeader className="text-center">
                    <div className="flex items-center justify-center gap-2 mb-2">
                        <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-violet-500 to-fuchsia-500 flex items-center justify-center">
                            <Sparkles className="w-4 h-4 text-white" />
                        </div>
                        <DialogTitle className="text-xl font-bold bg-gradient-to-r from-white to-white/70 bg-clip-text text-transparent">
                            Talk to Lana
                        </DialogTitle>
                    </div>
                    <DialogDescription className="text-white/50">
                        Experience our AI voice assistant in real-time
                    </DialogDescription>
                </DialogHeader>

                <div className="py-6">
                    <AIVoiceInput
                        isActive={isSessionActive}
                        onToggle={toggleCall}
                    />

                    {/* Status indicator */}
                    {status === 'connecting' && (
                        <p className="text-center text-blue-400 text-sm mt-4 animate-pulse">
                            Connecting to Lana...
                        </p>
                    )}
                </div>

                <div className="text-center text-xs text-white/30 border-t border-white/10 pt-4">
                    <p>Click the microphone to start talking</p>
                    <p className="mt-1">Your voice data is processed securely</p>
                </div>
            </DialogContent>
        </Dialog>
    );
}
