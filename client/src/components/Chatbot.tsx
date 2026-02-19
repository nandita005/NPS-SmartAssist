import { useState, useRef, useEffect } from 'react';
import { MessageSquare, X, Send, Bot, AlertTriangle, Loader2 } from 'lucide-react';
import { Button } from './ui/Button';
import { Input } from './ui/Input';

interface Message {
    id: string;
    text: string;
    sender: 'user' | 'bot';
    timestamp: Date;
}

export const Chatbot = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [mode, setMode] = useState<'policy' | 'complaint'>('policy');
    const [messages, setMessages] = useState<Message[]>([
        { id: '1', text: "Hello! I'm your NPS Assistant. How can I help you today?", sender: 'bot', timestamp: new Date() }
    ]);
    const [inputText, setInputText] = useState('');
    const [isTyping, setIsTyping] = useState(false);
    const messagesEndRef = useRef<HTMLDivElement>(null);

    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    };

    useEffect(() => {
        scrollToBottom();
    }, [messages]);

    const handleSend = async () => {
        if (!inputText.trim()) return;

        const userMsg: Message = {
            id: Date.now().toString(),
            text: inputText,
            sender: 'user',
            timestamp: new Date()
        };

        setMessages(prev => [...prev, userMsg]);
        setInputText('');
        setIsTyping(true);

        // Simulate AI Response Delay
        setTimeout(() => {
            const botResponse = generateResponse(userMsg.text, mode);
            setMessages(prev => [...prev, {
                id: (Date.now() + 1).toString(),
                text: botResponse,
                sender: 'bot',
                timestamp: new Date()
            }]);
            setIsTyping(false);
        }, 1500);
    };

    const generateResponse = (text: string, currentMode: 'policy' | 'complaint'): string => {
        const lowerText = text.toLowerCase();

        if (currentMode === 'policy') {
            if (lowerText.includes('age') || lowerText.includes('eligibility')) {
                return "Any Indian citizen between 18 and 70 years of age can join NPS.";
            }
            if (lowerText.includes('withdrawal') || lowerText.includes('exit')) {
                return "You can withdraw up to 60% of your corpus as a lump sum at age 60. The remaining 40% must be used to purchase an annuity.";
            }
            if (lowerText.includes('tax')) {
                return "NPS offers tax benefits under Sec 80CCD(1B) for up to ₹50,000, over and above the ₹1.5 Lakh limit of Sec 80C.";
            }
            return "I can help with NPS rules. Ask me about eligibility, withdrawal, or tax benefits.";
        } else {
            // Complaint Mode
            if (lowerText.includes('status')) {
                return "To check your complaint status, please provide your Ticket ID.";
            }
            return `I have registered your grievance regarding "${text}". Your Ticket ID is #TKT-${Math.floor(1000 + Math.random() * 9000)}. Our team will resolve this within 48 hours.`;
        }
    };

    return (
        <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end">
            {/* Chat Window */}
            {isOpen && (
                <div className="bg-white w-96 h-[500px] rounded-2xl shadow-2xl border border-gray-200 flex flex-col mb-4 overflow-hidden animate-in zoom-in duration-300 origin-bottom-right">
                    {/* Header */}
                    <div className={`p-4 ${mode === 'policy' ? 'bg-primary' : 'bg-orange-600'} text-white flex justify-between items-center`}>
                        <div className="flex items-center gap-3">
                            <div className="bg-white/20 p-2 rounded-full">
                                {mode === 'policy' ? <Bot className="h-6 w-6" /> : <AlertTriangle className="h-6 w-6" />}
                            </div>
                            <div>
                                <h3 className="font-bold">{mode === 'policy' ? 'NPS General Assistant' : 'Grievance Redressal'}</h3>
                                <p className="text-xs opacity-90">Online</p>
                            </div>
                        </div>
                        <button onClick={() => setIsOpen(false)} className="hover:bg-white/20 p-1 rounded-full transition">
                            <X className="h-5 w-5" />
                        </button>
                    </div>

                    {/* Mode Switcher */}
                    <div className="flex border-b border-gray-100">
                        <button
                            className={`flex-1 p-3 text-sm font-medium transition ${mode === 'policy' ? 'text-primary border-b-2 border-primary bg-blue-50' : 'text-gray-500 hover:bg-gray-50'}`}
                            onClick={() => setMode('policy')}
                        >
                            Policy & Rules
                        </button>
                        <button
                            className={`flex-1 p-3 text-sm font-medium transition ${mode === 'complaint' ? 'text-orange-600 border-b-2 border-orange-600 bg-orange-50' : 'text-gray-500 hover:bg-gray-50'}`}
                            onClick={() => setMode('complaint')}
                        >
                            File Complaint
                        </button>
                    </div>

                    {/* Messages Area */}
                    <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-gray-50 scrollbar-thin">
                        {messages.map((msg) => (
                            <div key={msg.id} className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}>
                                <div className={`max-w-[80%] rounded-2xl px-4 py-3 shadow-sm ${msg.sender === 'user'
                                    ? 'bg-primary text-white rounded-tr-none'
                                    : 'bg-white text-gray-800 border border-gray-200 rounded-tl-none'
                                    }`}>
                                    <p className="text-sm">{msg.text}</p>
                                    <span className={`text-[10px] mt-1 block opacity-70 ${msg.sender === 'user' ? 'text-blue-100' : 'text-gray-400'}`}>
                                        {msg.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                                    </span>
                                </div>
                            </div>
                        ))}
                        {isTyping && (
                            <div className="flex justify-start">
                                <div className="bg-white border border-gray-200 rounded-2xl rounded-tl-none px-4 py-3 shadow-sm flex items-center gap-2">
                                    <Loader2 className="h-4 w-4 animate-spin text-primary" />
                                    <span className="text-xs text-gray-400">Assistant is typing...</span>
                                </div>
                            </div>
                        )}
                        <div ref={messagesEndRef} />
                    </div>

                    {/* Input Area */}
                    <div className="p-4 bg-white border-t border-gray-100">
                        <div className="flex gap-2">
                            <Input
                                placeholder={mode === 'policy' ? "Ask about withdrawal, tax..." : "Describe your issue..."}
                                value={inputText}
                                onChange={(e) => setInputText(e.target.value)}
                                onKeyDown={(e) => e.key === 'Enter' && handleSend()}
                                className="flex-1"
                            />
                            <Button size="sm" onClick={handleSend} disabled={!inputText.trim() || isTyping}>
                                <Send className="h-5 w-5" />
                            </Button>
                        </div>
                    </div>
                </div>
            )}

            {/* Toggle Button */}
            {!isOpen && (
                <Button
                    variant="primary"
                    size="xl"
                    className="rounded-full shadow-xl flex items-center gap-3 px-6 py-4 animate-bounce-slow"
                    onClick={() => setIsOpen(true)}
                >
                    <MessageSquare className="h-6 w-6" />
                    <span>Chat Assistance</span>
                </Button>
            )}
        </div>
    );
};
