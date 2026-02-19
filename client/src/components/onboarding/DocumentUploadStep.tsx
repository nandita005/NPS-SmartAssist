import { Upload, FileText, Check, X } from 'lucide-react';
import { useOnboardingStore } from '../../store/useOnboardingStore';
import { Button } from '../ui/Button';

export const DocumentUploadStep = () => {
    const { formData, actions } = useOnboardingStore();
    const { documents } = formData;

    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>, docType: string) => {
        if (e.target.files && e.target.files[0]) {
            // For now, we simulate file upload by storing the file object or just a name
            // In a real app, we'd upload to server and get a URL/ID
            // actions.updateDocuments({ [docType]: e.target.files[0] });
            console.log(`Uploaded ${docType}:`, e.target.files[0].name);
            // Mock update since we can't store File easily in persist storage without serialization
            // treating it as success for UI demo
        }
    };

    const docs = [
        { id: 'photo', label: 'Passport Size Photo', icon: <UserIcon />, description: 'JPEG/PNG, max 2MB' },
        { id: 'panCard', label: 'PAN Card Copy', icon: <CardIcon />, description: 'PDF/JPEG' },
        { id: 'aadhaarCard', label: 'Aadhaar Card Copy', icon: <CardIcon />, description: 'PDF/JPEG' },
        { id: 'signature', label: 'Signature', icon: <PenIcon />, description: 'Sign on white paper' },
    ];

    return (
        <div className="space-y-6 animate-in slide-in-from-right-10 duration-500">
            <h2 className="text-2xl font-bold mb-6 text-slate-800">Upload Documents</h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {docs.map((doc) => (
                    <div key={doc.id} className="border-2 border-dashed border-slate-300 rounded-2xl p-6 flex flex-col items-center justify-center text-center hover:border-primary hover:bg-blue-50 transition-colors group cursor-pointer relative">
                        <input
                            type="file"
                            id={doc.id}
                            className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                            onChange={(e) => handleFileChange(e, doc.id)}
                        />

                        <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mb-4 text-primary group-hover:scale-110 transition-transform">
                            <Upload className="h-8 w-8" />
                        </div>

                        <h3 className="font-bold text-lg text-slate-700">{doc.label}</h3>
                        <p className="text-sm text-slate-400 mt-1">{doc.description}</p>

                        <Button variant="outline" size="sm" className="mt-4 pointer-events-none">
                            Select File
                        </Button>
                    </div>
                ))}
            </div>

            <div className="flex justify-between pt-6">
                <Button onClick={actions.prevStep} variant="outline" className="btn-outline">
                    Back
                </Button>
                <Button onClick={actions.nextStep} className="btn-primary">
                    Save & Continue
                </Button>
            </div>
        </div>
    );
};

// Simple Icons
const UserIcon = () => <div className="h-6 w-6 bg-slate-200" />;
const CardIcon = () => <div className="h-6 w-6 bg-slate-200" />;
const PenIcon = () => <div className="h-6 w-6 bg-slate-200" />;
