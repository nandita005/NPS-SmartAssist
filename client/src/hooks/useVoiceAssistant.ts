import { useState, useEffect, useRef } from 'react';
import { useOnboardingStore } from '../store/useOnboardingStore';

interface VoiceAssistantState {
    isListening: boolean;
    transcript: string;
    feedback: string;
}

export function useVoiceAssistant() {
    const [state, setState] = useState<VoiceAssistantState>({
        isListening: false,
        transcript: '',
        feedback: 'Press Mic to Start',
    });

    const recognitionRef = useRef<any>(null);
    const { actions } = useOnboardingStore();

    useEffect(() => {
        if ('webkitSpeechRecognition' in window) {
            const recognition = new (window as any).webkitSpeechRecognition();
            recognition.continuous = false;
            recognition.interimResults = false;
            recognition.lang = 'en-IN'; // Default to Indian English

            recognition.onstart = () => {
                setState(s => ({ ...s, isListening: true, feedback: 'Listening...' }));
            };

            recognition.onend = () => {
                setState(s => ({ ...s, isListening: false }));
            };

            recognition.onresult = (event: any) => {
                const transcript = event.results[0][0].transcript;
                setState(s => ({ ...s, transcript, feedback: `Processed: "${transcript}"` }));
                processCommand(transcript);
            };

            recognition.onerror = (event: any) => {
                setState(s => ({ ...s, feedback: 'Error: ' + event.error }));
            };

            recognitionRef.current = recognition;
        } else {
            setState(s => ({ ...s, feedback: 'Voice not supported in this browser.' }));
        }
    }, []);

    const processCommand = (text: string) => {
        const lowerText = text.toLowerCase();

        // Simple rule-based mapping (AI Simulation)
        if (lowerText.includes('name is') || lowerText.includes('my name')) {
            // Extract name (very basic logic)
            const name = text.replace(/my name is|name is/i, '').trim();
            actions.setField('personalDetails', 'fullName', name);
            speak(`Updated Name to ${name}`);
        } else if (lowerText.includes('pan is') || lowerText.includes('pan number')) {
            const pan = text.replace(/pan is|pan number is/i, '').replace(/\s/g, '').toUpperCase();
            if (pan.length === 10) {
                actions.setField('personalDetails', 'pan', pan);
                speak(`Updated PAN to ${pan.split('').join(' ')}`);
            } else {
                speak("I didn't catch a valid PAN. Please say it clearly.");
            }
        } else if (lowerText.includes('mobile') || lowerText.includes('phone')) {
            const mobile = text.replace(/[^0-9]/g, '');
            if (mobile.length === 10) {
                actions.setField('personalDetails', 'mobile', mobile);
                speak(`Updated Mobile Number`);
            }
        } else {
            speak("Sorry, I didn't understand which field to update.");
        }
    };

    const speak = (text: string) => {
        if ('speechSynthesis' in window) {
            const utterance = new SpeechSynthesisUtterance(text);
            window.speechSynthesis.speak(utterance);
        }
    };

    const toggleListening = () => {
        if (recognitionRef.current) {
            if (state.isListening) {
                recognitionRef.current.stop();
            } else {
                recognitionRef.current.start();
            }
        }
    };

    return { ...state, toggleListening };
}
