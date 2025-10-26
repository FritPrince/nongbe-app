import { Head, Link } from '@inertiajs/react';
import { Button } from '@/components/ui/button';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import AppLayout from '@/layouts/app-layout';
import { EyeIcon, PencilIcon, Trash2Icon } from 'lucide-react';

export default function ConsultationIndex({ consultations }: { consultations: any }) {
    return (
        <AppLayout>
            <Head title="Consultations" />
            
            <div className="flex justify-between items-center mb-6">
                <h1 className="text-2xl font-bold">Liste des Consultations</h1>
                <Button asChild>
                    <Link href={route('consultations.create')}>Nouvelle Consultation</Link>
                </Button>
            </div>

            <div className="bg-white rounded-lg shadow">
                <Table>
                    <TableHeader>
                        <TableRow>
                            <TableHead>Patient</TableHead>
                            <TableHead>Professionnel</TableHead>
                            <TableHead>Motifs</TableHead>
                            <TableHead className="text-right">Actions</TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {consultations.data.map((consultation: any) => (
                            <TableRow key={consultation.id}>
                                <TableCell>{consultation.patient.user.name}</TableCell>
                                <TableCell>{consultation.professionnel_sante.user.name}</TableCell>
                                <TableCell className="max-w-xs truncate">{consultation.motifs}</TableCell>
                                <TableCell className="flex justify-end gap-2">
                                    <Button size="sm" variant="outline" asChild>
                                        <Link href={route('consultations.show', consultation.id)}>
                                            <EyeIcon className="h-4 w-4" />
                                        </Link>
                                    </Button>
                                    <Button size="sm" variant="outline" asChild>
                                        <Link href={route('consultations.edit', consultation.id)}>
                                            <PencilIcon className="h-4 w-4" />
                                        </Link>
                                    </Button>
                                </TableCell>
                            </TableRow>
                        ))}
                    </TableBody>
                </Table>
            </div>
        </AppLayout>
    );
}