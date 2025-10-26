import { Head, Link } from '@inertiajs/react';
import { Button } from '@/components/ui/button';
import AppLayout from '@/layouts/app-layout';

export default function ConsultationShow({ consultation }: { consultation: any }) {
    return (
        <AppLayout>
            <Head title={`Consultation - ${consultation.patient.user.name}`} />
            
            <div className="max-w-3xl mx-auto space-y-6">
                <div className="flex justify-between items-center">
                    <h1 className="text-2xl font-bold">Détails de la Consultation</h1>
                    <Button variant="outline" asChild>
                        <Link href={route('consultations.index')}>Retour</Link>
                    </Button>
                </div>

                <div className="bg-white p-6 rounded-lg shadow space-y-4">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                            <h2 className="font-medium">Patient</h2>
                            <p>{consultation.patient.user.name}</p>
                        </div>
                        <div>
                            <h2 className="font-medium">Professionnel de santé</h2>
                            <p>{consultation.professionnel_sante.user.name}</p>
                        </div>
                    </div>

                    <div>
                        <h2 className="font-medium">Motifs</h2>
                        <p className="whitespace-pre-line">{consultation.motifs}</p>
                    </div>

                    {consultation.notes && (
                        <div>
                            <h2 className="font-medium">Notes</h2>
                            <p className="whitespace-pre-line">{consultation.notes}</p>
                        </div>
                    )}

                    <div className="pt-4 flex justify-end gap-4">
                        <Button asChild>
                            <Link href={route('consultations.edit', consultation.id)}>
                                Modifier
                            </Link>
                        </Button>
                    </div>
                </div>
            </div>
        </AppLayout>
    );
}