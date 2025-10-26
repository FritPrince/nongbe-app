import { Head, Link, useForm } from '@inertiajs/react';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import AppLayout from '@/layouts/app-layout';

export default function ConsultationCreate({ patients, professionnels }: { patients: any[], professionnels: any[] }) {
    const { data, setData, post, processing, errors } = useForm({
        patient_id: '',
        professionnel_sante_id: '',
        motifs: '',
        notes: '',
    });

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        post(route('consultations.store'));
    };

    return (
        <AppLayout>
            <Head title="Nouvelle Consultation" />
            
            <div className="max-w-3xl mx-auto">
                <h1 className="text-2xl font-bold mb-6">Nouvelle Consultation</h1>
                
                <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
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

                        <div className="space-y-2">
                            <Label htmlFor="professionnel_sante_id">Professionnel *</Label>
                            <Select
                                onValueChange={(value) => setData('professionnel_sante_id', value)}
                                value={data.professionnel_sante_id}
                                required
                            >
                                <SelectTrigger>
                                    <SelectValue placeholder="Sélectionner un professionnel" />
                                </SelectTrigger>
                                <SelectContent>
                                    {professionnels.map((professionnel) => (
                                        <SelectItem key={professionnel.id} value={professionnel.id.toString()}>
                                            {professionnel.name}
                                        </SelectItem>
                                    ))}
                                </SelectContent>
                            </Select>
                            {errors.professionnel_sante_id && <p className="text-sm text-red-500">{errors.professionnel_sante_id}</p>}
                        </div>
                    </div>

                    <div className="space-y-2">
                        <Label htmlFor="motifs">Motifs *</Label>
                        <Textarea
                            id="motifs"
                            value={data.motifs}
                            onChange={(e) => setData('motifs', e.target.value)}
                            required
                            rows={4}
                        />
                        {errors.motifs && <p className="text-sm text-red-500">{errors.motifs}</p>}
                    </div>

                    <div className="space-y-2">
                        <Label htmlFor="notes">Notes</Label>
                        <Textarea
                            id="notes"
                            value={data.notes}
                            onChange={(e) => setData('notes', e.target.value)}
                            rows={4}
                        />
                    </div>

                    <div className="flex justify-end gap-4">
                        <Button variant="outline" asChild>
                            <Link href={route('consultations.index')}>Annuler</Link>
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