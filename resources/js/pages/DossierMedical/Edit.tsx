import { Head, Link, useForm } from '@inertiajs/react';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import AppLayout from '@/layouts/app-layout';

export default function DossierMedicalEdit({ dossier, patients }: { dossier: any, patients: any[] }) {
    const { data, setData, put, processing, errors } = useForm({
        patient_id: dossier.patient_id.toString(),
    });

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        put(route('dossier-medical.update', dossier.id));
    };

    return (
        <AppLayout>
            <Head title="Modifier Dossier Médical" />
            
            <div className="max-w-2xl mx-auto">
                <h1 className="text-2xl font-bold mb-6">Modifier Dossier Médical</h1>
                
                <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="space-y-2">
                        <Label htmlFor="patient_id">Patient *</Label>
                        <Select
                            onValueChange={(value) => setData('patient_id', value)}
                            value={data.patient_id}
                            required
                        >
                            <SelectTrigger>
                                <SelectValue placeholder="Sélectionner un patient" />
                            </SelectTrigger>
                            <SelectContent>
                                {patients.map((patient) => (
                                    <SelectItem key={patient.id} value={patient.id.toString()}>
                                        {patient.name}
                                    </SelectItem>
                                ))}
                            </SelectContent>
                        </Select>
                        {errors.patient_id && <p className="text-sm text-red-500">{errors.patient_id}</p>}
                    </div>

                    <div className="flex justify-end gap-4">
                        <Button variant="outline" asChild>
                            <Link href={route('dossier-medical.index')}>Annuler</Link>
                        </Button>
                        <Button type="submit" disabled={processing}>
                            Enregistrer
                        </Button>
                    </div>
                </form>
            </div>
        </AppLayout>
    );
}