import { Outlet } from 'react-router-dom';
import { Mic, Wifi, WifiOff, MicOff } from 'lucide-react';
import { Button } from '../ui/Button';
import { useNetworkStatus } from '../../hooks/useNetworkStatus';
import { useVoiceAssistant } from '../../hooks/useVoiceAssistant';
import { Chatbot } from '../Chatbot';

export default function SubscriberLayout() {
    const isOnline = useNetworkStatus();
    const { isListening, toggleListening, feedback } = useVoiceAssistant();

    return (
        <div className="min-h-screen bg-gray-50 flex flex-col font-sans text-gray-900">
            {/* Header */}
            <header className="bg-white border-b border-gray-200 sticky top-0 z-50 shadow-sm">
                <div className="container mx-auto px-4 h-20 flex items-center justify-between">
                    <div className="flex items-center gap-3">
                        {/* Placeholder Logo */}
                        <div className="h-10 w-10 bg-primary rounded-full flex items-center justify-center text-white font-bold">N</div>
                        <span className="text-2xl font-bold text-primary">NPS SmartAssist</span>

                        {!isOnline && (
                            <div className="flex items-center gap-2 bg-error/10 text-error px-3 py-1 rounded-full text-sm font-medium animate-pulse">
                                <WifiOff className="h-4 w-4" />
                                <span>Offline Mode - Changes Saved Locally</span>
                            </div>
                        )}
                        {isOnline && (
                            <div className="hidden md:flex items-center gap-2 text-success text-sm font-medium ml-4">
                                <Wifi className="h-4 w-4" />
                                <span>Connected</span>
                            </div>
                        )}
                    </div>

                    <div className="flex items-center gap-4">
                        {isListening && <span className="text-sm font-bold text-primary animate-pulse">{feedback}</span>}
                        <Button
                            variant={isListening ? "danger" : "outline"}
                            size="lg"
                            className="flex items-center gap-2 hidden md:flex transition-all"
                            onClick={toggleListening}
                        >
                            {isListening ? <MicOff className="h-6 w-6" /> : <Mic className="h-6 w-6" />}
                            <span>{isListening ? 'Stop Listening' : 'Voice Assistant'}</span>
                        </Button>
                        <Button variant="ghost" size="lg" className="text-gray-700 font-medium">
                            English
                        </Button>
                    </div>
                </div>
            </header>

            {/* Main Content */}
            <main className="flex-1 container mx-auto px-4 py-8 max-w-5xl">
                <Outlet />
            </main>

            {/* Floating Chatbot */}
            <div className="fixed bottom-8 right-8 z-50">
                <Chatbot />
            </div>
        </div>
    );
}
