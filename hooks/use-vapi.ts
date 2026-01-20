import { useEffect, useState, useRef, useCallback } from 'react';
import Vapi from '@vapi-ai/web';

// Singleton pattern - only one Vapi instance across the entire app
let vapiInstance: Vapi | null = null;
let instanceCount = 0;

function getVapiInstance(): Vapi {
    if (!vapiInstance) {
        vapiInstance = new Vapi(process.env.NEXT_PUBLIC_VAPI_PUBLIC_KEY || '');
    }
    return vapiInstance;
}

export function useVapi() {
    const [isSessionActive, setIsSessionActive] = useState(false);
    const [status, setStatus] = useState<'idle' | 'connecting' | 'active'>('idle');
    const isConnecting = useRef(false);
    const isMounted = useRef(true);

    useEffect(() => {
        instanceCount++;
        isMounted.current = true;

        const vapi = getVapiInstance();

        // Event Listeners with mount check
        const onCallStart = () => {
            if (!isMounted.current) return;
            console.log('Call has started');
            setIsSessionActive(true);
            setStatus('active');
            isConnecting.current = false;
        };

        const onCallEnd = () => {
            if (!isMounted.current) return;
            console.log('Call has stopped');
            setIsSessionActive(false);
            setStatus('idle');
            isConnecting.current = false;
        };

        const onError = (e: any) => {
            if (!isMounted.current) return;
            console.error('Vapi Error:', e);
            setStatus('idle');
            setIsSessionActive(false);
            isConnecting.current = false;
        };

        vapi.on('call-start', onCallStart);
        vapi.on('call-end', onCallEnd);
        vapi.on('error', onError);

        return () => {
            isMounted.current = false;
            instanceCount--;

            // Only remove listeners, don't stop calls automatically
            vapi.off('call-start', onCallStart);
            vapi.off('call-end', onCallEnd);
            vapi.off('error', onError);
        };
    }, []);

    const toggleCall = useCallback(async () => {
        const vapi = getVapiInstance();

        // Prevent race conditions
        if (isConnecting.current) {
            console.log('Already connecting, ignoring...');
            return;
        }

        if (isSessionActive) {
            console.log('Stopping call...');
            try {
                vapi.stop();
            } catch (err) {
                console.error('Error stopping call:', err);
            }
        } else {
            isConnecting.current = true;
            setStatus('connecting');

            try {
                console.log('Starting call...');
                await vapi.start(process.env.NEXT_PUBLIC_VAPI_ASSISTANT_ID || '', {
                    transcriber: {
                        provider: "deepgram",
                        model: "nova-2",
                        endpointing: 250,
                    }
                });
            } catch (err) {
                console.error("Failed to start call:", err);
                if (isMounted.current) {
                    setStatus('idle');
                }
                isConnecting.current = false;
            }
        }
    }, [isSessionActive]);

    // Expose a manual stop function for cleanup
    const stopCall = useCallback(() => {
        const vapi = getVapiInstance();
        if (isSessionActive) {
            try {
                vapi.stop();
            } catch (err) {
                console.error('Error stopping call:', err);
            }
        }
    }, [isSessionActive]);

    return { isSessionActive, status, toggleCall, stopCall };
}
