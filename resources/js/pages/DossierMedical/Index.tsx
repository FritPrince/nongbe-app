import { Head, Link } from '@inertiajs/react';
import { Button } from '@/components/ui/button';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import AppLayout from '@/layouts/app-layout';
import { PrinterIcon, QrCodeIcon, EyeIcon, PencilIcon, Trash2Icon } from 'lucide-react';

export default function DossierMedicalIndex({ dossiers }: { dossiers: any }) {
    return (
        <AppLayout>
            <Head title="Dossiers Médicaux" />
            
            <div className="flex justify-between items-center mb-6">
                <h1 className="text-2xl font-bold">Dossiers Médicaux</h1>
                <Button asChild>
                    <Link href={route('dossier-medical.create')}>Nouveau Dossier</Link>
                </Button>
            </div>

            <div className="bg-white rounded-lg shadow">
                <Table>
                    <TableHeader>
                        <TableRow>
                            <TableHead>Patient</TableHead>
                            <TableHead>Date Création</TableHead>
                            <TableHead className="text-right">Actions</TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {dossiers.data.map((dossier: any) => (
                            <TableRow key={dossier.id}>
                                <TableCell>{dossier.patient_name}</TableCell>
                                <TableCell>{dossier.created_at}</TableCell>
                                <TableCell className="flex justify-end gap-2">
                                    <Button size="sm" variant="outline" asChild>
                                        <Link href={route('dossier-medical.print', dossier.id)}>
                                            <PrinterIcon className="h-4 w-4" />
                                        </Link>
                                    </Button>
                                    <Button size="sm" variant="outline" asChild>
                                        <Link href={route('dossier-medical.show', dossier.id)}>
                                            <QrCodeIcon className="h-4 w-4" />
                                        </Link>
                                    </Button>
                                    <Button size="sm" variant="outline" asChild>
                                        <Link href={route('dossier-medical.edit', dossier.id)}>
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