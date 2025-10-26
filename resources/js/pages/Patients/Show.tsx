import { Head } from '@inertiajs/react';
import { type BreadcrumbItem } from '@/types';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import AppLayout from '@/layouts/app-layout';

const breadcrumbs: BreadcrumbItem[] = [
    { title: 'Dashboard', href: '/dashboard' },
    { title: 'Patients', href: '/patients' },
    { title: 'Détails patient', href: '' },
];

interface Props {
    patient: {
        id: number;
        name: string;
        email: string;
        groupeSanguin: string;
        allergies: string;
        antecedents: string;
        contactProche: string;
        created_at: string;
    };
}

export default function PatientShow({ patient }: Props) {
    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title={`Détails patient - ${patient.name}`} />
            
            <div className="max-w-3xl mx-auto">
                <div className="flex justify-between items-center mb-6">
                    <h1 className="text-2xl font-bold">Détails du patient</h1>
                    <div className="flex space-x-2">
                        <Button variant="outline" asChild>
                            <a href={route('patients.edit', patient.id)}>Modifier</a>
                        </Button>
                    </div>
                </div>

                <Card>
                    <CardHeader>
                        <CardTitle>Informations personnelles</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div>
                                <p className="text-sm text-gray-500">Nom complet</p>
                                <p className="font-medium">{patient.name}</p>
                            </div>
                            <div>
                                <p className="text-sm text-gray-500">Email</p>
                                <p className="font-medium">{patient.email}</p>
                            </div>
                            <div>
                                <p className="text-sm text-gray-500">Groupe sanguin</p>
                                <p className="font-medium">{patient.groupeSanguin || '-'}</p>
                            </div>
                            <div>
                                <p className="text-sm text-gray-500">Date d'inscription</p>
                                <p className="font-medium">{patient.created_at}</p>
                            </div>
                        </div>

                        <div>
                            <p className="text-sm text-gray-500">Allergies</p>
                            <p className="font-medium whitespace-pre-line">
                                {patient.allergies || 'Aucune allergie connue'}
                            </p>
                        </div>

                        <div>
                            <p className="text-sm text-gray-500">Antécédents médicaux</p>
                            <p className="font-medium whitespace-pre-line">
                                {patient.antecedents || 'Aucun antécédent connu'}
                            </p>
                        </div>

                        <div>
                            <p className="text-sm text-gray-500">Contact d'urgence</p>
                            <p className="font-medium">
                                {patient.contactProche || 'Non renseigné'}
                            </p>
                        </div>
                    </CardContent>
                </Card>
            </div>
        </AppLayout>
    );
}