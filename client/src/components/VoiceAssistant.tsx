import { useState, useEffect } from 'react';
import { Mic, Activity } from 'lucide-react';
import { Button } from './ui/Button';

export default function VoiceAssistant() {
    const [isListening, setIsListening] = useState(false);
    const [transcript, setTranscript] = useState('');
    const [isSupported, setIsSupported] = useState(true);

    useEffect(() => {
        if (!('webkitSpeechRecognition' in window) && !('SpeechRecognition' in window)) {
            setIsSupported(false);
        }
    }, []);

    const toggleListening = () => {
        if (!isSupported) {
            alert("Voice recognition is not supported in this browser.");
            return;
        }

        setIsListening(!isListening);
        if (!isListening) {
            setTranscript("Listening...");
            // Simulate voice recognition for demo
            setTimeout(() => {
                setTranscript("I want to open a Tier 1 account.");
            }, 2000);
        } else {
            setTranscript("");
        }
    };

    if (!isSupported) return null;

    return (
        <div className="fixed bottom-24 right-8 z-40 flex flex-col items-end gap-2">

            {/* Live Transcript Bubble */}
            {isListening && transcript && (
                <div className="bg-slate-900 text-white px-4 py-2 rounded-xl rounded-tr-none shadow-lg max-w-xs animate-in slide-in-from-bottom-5 fade-in duration-300">
                    <p className="text-sm font-medium">{transcript}</p>
                </div>
            )}

            {/* Mic Button with Waveform Animation */}
            <div className="relative">
                {isListening && (
                    <span className="absolute inset-0 rounded-full bg-accent opacity-75 animate-ping"></span>
                )}
                <Button
                    onClick={toggleListening}
                    className={`rounded-full h-16 w-16 shadow-2xl flex items-center justify-center transition-all ${isListening ? 'bg-red-500 hover:bg-red-600' : 'bg-primary hover:bg-blue-800'}`}
                >
                    {isListening ? <Activity className="h-8 w-8 text-white animate-pulse" /> : <Mic className="h-8 w-8 text-white" />}
                </Button>
            </div>
        </div>
    );
}
