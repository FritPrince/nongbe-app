import { Head, Link } from '@inertiajs/react';
import { Button } from '@/components/ui/button';
import AppLayout from '@/layouts/app-layout';

export default function DossierMedicalShow({ dossier }: { dossier: any }) {
    return (
        <AppLayout>
            <Head title={`Dossier Médical - ${dossier.patient_name}`} />
            
            <div className="max-w-md mx-auto text-center space-y-6">
                <h1 className="text-2xl font-bold">Dossier Médical</h1>
                
                <div className="bg-white p-6 rounded-lg shadow">
                    <p className="text-lg font-medium mb-4">{dossier.patient_name}</p>
                    
                    <div className="flex justify-center mb-6">
                        <img 
                            src={dossier.qr_code_url} 
                            alt="QR Code du dossier médical" 
                            className="w-48 h-48"
                        />
                    </div>
                    
                    <p className="text-sm text-gray-500">Créé le: {dossier.created_at}</p>
                </div>

                <div className="flex justify-center gap-4">
                    <Button asChild>
                        <Link href={route('dossier-medical.print', dossier.id)}>
                            Imprimer
                        </Link>
                    </Button>
                    <Button variant="outline" asChild>
                        <Link href={route('dossier-medical.index')}>
                            Retour
                        </Link>
                    </Button>
                </div>
            </div>
        </AppLayout>
    );
}