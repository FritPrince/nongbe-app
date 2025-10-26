import { Head, Link } from '@inertiajs/react';
import { type BreadcrumbItem, type Patient } from '@/types';
import { Pagination } from '@/components/ui/pagination';
import { Button } from '@/components/ui/button';
import { 
    Table, 
    TableBody, 
    TableCell, 
    TableHead, 
    TableHeader, 
    TableRow 
} from '@/components/ui/table';
import AppLayout from '@/layouts/app-layout';
import { Badge } from '@/components/ui/badge';
import { formatDate } from '@/lib/utils';
import { 
    EyeIcon, 
    PencilIcon 
} from 'lucide-react';

const breadcrumbs: BreadcrumbItem[] = [
    { title: 'Dashboard', href: '/dashboard' },
    { title: 'Patients', href: '/patients' },
];

interface Props {
    patients: {
        data: Patient[];
        links: any[];
    };
}

export default function PatientIndex({ patients }: Props) {
    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Liste des patients" />
            
            <div className="space-y-6">
                <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                    <div>
                        <h1 className="text-2xl font-bold tracking-tight">Gestion des patients</h1>
                        <p className="text-muted-foreground mt-1">
                            Liste complète des patients enregistrés dans le système
                        </p>
                    </div>
                    <Button asChild>
                        <Link href={route('patients.create')}>
                            + Ajouter un patient
                        </Link>
                    </Button>
                </div>

                <div className="rounded-lg border shadow-sm overflow-hidden">
                    <Table className="min-w-[800px]">
                        <TableHeader className="bg-gray-50 dark:bg-gray-800">
                            <TableRow>
                                <TableHead className="w-[200px]">Patient</TableHead>
                                <TableHead>Contact</TableHead>
                                <TableHead>Groupe sanguin</TableHead>
                                <TableHead>Inscription</TableHead>
                                <TableHead className="text-right">Actions</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {patients.data.map((patient) => (
                                <TableRow key={patient.id} className="hover:bg-gray-50 dark:hover:bg-gray-800/50">
                                    <TableCell>
                                        <div className="font-medium">{patient.name}</div>
                                    </TableCell>
                                    <TableCell>
                                        <div className="text-sm text-gray-600 dark:text-gray-400">
                                            {patient.email}
                                        </div>
                                    </TableCell>
                                    <TableCell>
                                        {patient.groupeSanguin ? (
                                            <Badge variant="outline">
                                                {patient.groupeSanguin}
                                            </Badge>
                                        ) : (
                                            <span className="text-muted-foreground">-</span>
                                        )}
                                    </TableCell>
                                    <TableCell>
                                        <div className="text-sm">
                                            {formatDate(patient.created_at)}
                                        </div>
                                    </TableCell>
                                    <TableCell className="flex justify-end space-x-2">
                                        <Button 
                                            variant="outline" 
                                            size="sm" 
                                            asChild
                                            className="h-8 w-8 p-0"
                                        >
                                            <Link 
                                                href={route('patients.show', patient.id)}
                                                title="Voir détails"
                                            >
                                                <EyeIcon className="h-4 w-4" />
                                            </Link>
                                        </Button>
                                        <Button 
                                            variant="outline" 
                                            size="sm" 
                                            asChild
                                            className="h-8 w-8 p-0"
                                        >
                                            <Link 
                                                href={route('patients.edit', patient.id)}
                                                title="Modifier"
                                            >
                                                <PencilIcon className="h-4 w-4" />
                                            </Link>
                                        </Button>
                                    </TableCell>
                                </TableRow>
                            ))}
                        </TableBody>
                    </Table>
                </div>

                <Pagination 
                    links={patients.links} 
                    className="mt-4"
                />
            </div>
        </AppLayout>
    );
}