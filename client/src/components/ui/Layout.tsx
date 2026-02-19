import { useState } from 'react';
import { Outlet } from 'react-router-dom';
import { Ear, Type } from 'lucide-react';
import { Button } from './Button';
import VoiceAssistant from '../VoiceAssistant';

export default function Layout() {
    const [fontSize, setFontSize] = useState(18);
    const [isHighContrast, setIsHighContrast] = useState(false);
    const [language, setLanguage] = useState('English');

    const toggleHighContrast = () => {
        setIsHighContrast(!isHighContrast);
        document.body.classList.toggle('high-contrast');
    };

    const increaseFont = () => {
        const newSize = Math.min(fontSize + 2, 24);
        setFontSize(newSize);
        document.documentElement.style.fontSize = `${newSize}px`;
    };

    return (
        <div className={`min-h-screen flex flex-col transition-colors duration-300 ${isHighContrast ? 'bg-black text-yellow-300' : 'bg-background text-slate-900'}`}>
            {/* National Header */}
            <header className={`sticky top-0 z-50 backdrop-blur-md border-b ${isHighContrast ? 'bg-black border-yellow-300' : 'bg-white/80 border-blue-100'} shadow-sm`}>
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
                    {/* Brand */}
                    <div className="flex items-center gap-3">
                        <div className="w-10 h-10 bg-primary rounded-full flex items-center justify-center text-white font-bold text-xl shadow-lg">
                            N
                        </div>
                        <div>
                            <h1 className="text-xl font-bold leading-none text-primary tracking-tight">NPS SmartAssist</h1>
                            <p className="text-xs text-slate-500 font-medium tracking-wide">Govt. of India | PFRDA</p>
                        </div>
                    </div>

                    {/* Accessibility & Language Controls */}
                    <div className="flex items-center gap-2">
                        <Button
                            variant="ghost"
                            size="sm"
                            title="Increase Font Size"
                            onClick={increaseFont}
                            className="text-primary hover:bg-blue-50 px-2"
                        >
                            <Type className="h-6 w-6" />
                        </Button>
                        <Button
                            variant="ghost"
                            size="sm"
                            title="High Contrast Mode"
                            onClick={toggleHighContrast}
                            className={`hover:bg-blue-50 px-2 ${isHighContrast ? 'text-yellow-300' : 'text-primary'}`}
                        >
                            <Ear className="h-6 w-6" /> {/* Using Ear as icon for 'Accessibility' broadly or eye */}
                        </Button>
                        <div className="bg-slate-100 rounded-full px-1 p-1 flex items-center">
                            <Button
                                variant={language === 'English' ? 'secondary' : 'ghost'}
                                size="sm"
                                onClick={() => setLanguage('English')}
                                className={`rounded-full px-3 text-sm ${language === 'English' ? 'bg-white shadow-sm font-bold text-primary' : 'text-slate-500'}`}
                            >
                                ENG
                            </Button>
                            <Button
                                variant={language === 'Hindi' ? 'secondary' : 'ghost'}
                                size="sm"
                                onClick={() => setLanguage('Hindi')}
                                className={`rounded-full px-3 text-sm ${language === 'Hindi' ? 'bg-white shadow-sm font-bold text-primary' : 'text-slate-500'}`}
                            >
                                हिंदी
                            </Button>
                        </div>
                    </div>
                </div>
            </header>

            {/* Main Content Area */}
            <main className="flex-grow flex flex-col relative">
                <Outlet context={{ isHighContrast, fontSize }} />
            </main>

            {/* Global Voice Assistant Toggle (Floating) */}
            <div className="fixed bottom-8 right-8 z-50">
                <VoiceAssistant />
            </div>
        </div>
    );
}
