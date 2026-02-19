import { useEffect, useRef, useState } from 'react';
import { Camera, RefreshCw, CheckCircle, Smartphone } from 'lucide-react';
import { useOnboardingStore } from '../../store/useOnboardingStore';
import { Button } from '../ui/Button';

export const FaceVerificationStep = () => {
    const { actions } = useOnboardingStore();
    const videoRef = useRef<HTMLVideoElement>(null);
    const [isScanning, setIsScanning] = useState(false);
    const [progress, setProgress] = useState(0);
    const [isVerified, setIsVerified] = useState(false);

    useEffect(() => {
        startCamera();
        return () => stopCamera();
    }, []);

    const startCamera = async () => {
        try {
            const stream = await navigator.mediaDevices.getUserMedia({ video: true });
            if (videoRef.current) {
                videoRef.current.srcObject = stream;
            }
        } catch (err) {
            console.error("Camera access denied:", err);
        }
    };

    const stopCamera = () => {
        if (videoRef.current && videoRef.current.srcObject) {
            const stream = videoRef.current.srcObject as MediaStream;
            stream.getTracks().forEach(track => track.stop());
        }
    };

    const handleVerify = () => {
        setIsScanning(true);
        let p = 0;
        const interval = setInterval(() => {
            p += 5;
            setProgress(p);
            if (p >= 100) {
                clearInterval(interval);
                setIsScanning(false);
                setIsVerified(true);
                actions.setFaceVerified(true);
                setTimeout(() => actions.nextStep(), 1500); // Auto-advance
            }
        }, 100);
    };

    return (
        <div className="flex flex-col items-center justify-center space-y-8 animate-in zoom-in-95 duration-500">
            <h2 className="text-2xl font-bold text-slate-800 text-center">Liveness Check Required</h2>
            <p className="text-slate-500 text-center max-w-md">
                Please align your face within the frame. Blink twice to verify.
            </p>

            <div className="relative w-72 h-72 md:w-96 md:h-96 rounded-full overflow-hidden border-4 border-slate-200 shadow-2xl bg-black">
                {isVerified ? (
                    <div className="absolute inset-0 flex items-center justify-center bg-green-50">
                        <CheckCircle className="h-32 w-32 text-success animate-bounce" />
                    </div>
                ) : (
                    <video ref={videoRef} autoPlay playsInline muted className="w-full h-full object-cover transform scale-x-[-1]" />
                )}

                {/* Overlay Ring */}
                {!isVerified && (
                    <div className={`absolute inset-0 rounded-full border-4 ${isScanning ? 'border-primary animate-pulse' : 'border-transparent'}`}></div>
                )}

                {/* Scanning Line */}
                {isScanning && (
                    <div className="absolute top-0 left-0 w-full h-1 bg-primary/50 shadow-[0_0_20px_rgba(59,130,246,0.8)] animate-scan"></div>
                )}
            </div>

            {isScanning && (
                <div className="w-64 bg-slate-200 rounded-full h-2 overflow-hidden">
                    <div className="bg-primary h-full transition-all duration-100" style={{ width: `${progress}%` }}></div>
                </div>
            )}

            {!isVerified && !isScanning && (
                <div className="flex gap-4">
                    <Button onClick={handleVerify} size="lg" className="rounded-full px-8 btn-primary hover:shadow-lg hover:scale-105 transition-all">
                        <Camera className="mr-2 h-5 w-5" /> Start Verification
                    </Button>
                </div>
            )}

            {isVerified && (
                <p className="text-success font-bold text-lg animate-in fade-in slide-in-from-bottom-2">Verification Successful!</p>
            )}

            <div className="flex items-center gap-2 text-slate-400 text-sm mt-4">
                <Smartphone className="h-4 w-4" />
                <span>Works best on mobile</span>
            </div>
        </div>
    );
};
