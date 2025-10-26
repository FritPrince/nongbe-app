import { Head } from '@inertiajs/react';
import AppLayout from '@/layouts/app-layout';

export default function DossierMedicalPrint({ dossier }: { dossier: any }) {
    return (
        <div className="p-6 print:p-0">
            <Head title={`Imprimer Dossier - ${dossier.patient_name}`} />
            
            <div className="text-center space-y-4">
                <h1 className="text-xl font-bold">Dossier Médical</h1>
                <p className="font-medium">{dossier.patient_name}</p>
                
                <div className="flex justify-center my-6">
                    <img 
                        src={dossier.qr_code_url} 
                        alt="QR Code du dossier médical" 
                        className="w-40 h-40"
                    />
                </div>
                
                <p className="text-sm">ID: {dossier.id}</p>
                <p className="text-xs text-gray-500">Scannez ce QR code pour accéder au dossier</p>
            </div>

            <style jsx global>{`
                @media print {
                    body * {
                        visibility: hidden;
                    }
                    .print-content, .print-content * {
                        visibility: visible;
                    }
                    .print-content {
                        position: absolute;
                        left: 0;
                        top: 0;
                        width: 100%;
                    }
                }
            `}</style>
        </div>
    );
}