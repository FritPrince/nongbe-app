import { Head, Link, useForm } from '@inertiajs/react';
import { type BreadcrumbItem } from '@/types';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import AppLayout from '@/layouts/app-layout';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { ArrowLeftIcon, Loader2Icon } from 'lucide-react';

interface Props {
  patient: {
    id: number;
    name: string;
    email: string;
    groupeSanguin: string;
    allergies: string;
    antecedents: string;
    contactProche: string;
  };
}

export default function PatientEdit({ patient }: Props) {
  const breadcrumbs: BreadcrumbItem[] = [
    { title: 'Dashboard', href: '/dashboard' },
    { title: 'Patients', href: '/patients' },
    { title: `Modifier ${patient.name}`, href: '' },
  ];

  const { data, setData, put, processing, errors } = useForm({
    name: patient.name,
    email: patient.email,
    groupeSanguin: patient.groupeSanguin,
    allergies: patient.allergies,
    antecedents: patient.antecedents,
    contactProche: patient.contactProche,
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    put(route('patients.update', patient.id));
  };

  return (
    <AppLayout breadcrumbs={breadcrumbs}>
      <Head title={`Modifier ${patient.name}`} />
      
      <div className="max-w-3xl mx-auto space-y-6">
        <Button variant="ghost" asChild className="px-0">
          <Link href={route('patients.index')} className="flex items-center gap-2">
            <ArrowLeftIcon className="h-4 w-4" />
            Retour à la liste
          </Link>
        </Button>

        <Card>
          <CardHeader>
            <CardTitle className="text-2xl font-bold">
              Modifier le patient: {patient.name}
            </CardTitle>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <Label htmlFor="name">Nom complet *</Label>
                  <Input
                    id="name"
                    value={data.name}
                    onChange={(e) => setData('name', e.target.value)}
                    required
                  />
                  {errors.name && (
                    <p className="text-sm text-red-500 mt-1">{errors.name}</p>
                  )}
                </div>

                <div className="space-y-2">
                  <Label htmlFor="email">Email *</Label>
                  <Input
                    id="email"
                    type="email"
                    value={data.email}
                    onChange={(e) => setData('email', e.target.value)}
                    required
                  />
                  {errors.email && (
                    <p className="text-sm text-red-500 mt-1">{errors.email}</p>
                  )}
                </div>

                <div className="space-y-2">
                  <Label htmlFor="groupeSanguin">Groupe sanguin</Label>
                  <Input
                    id="groupeSanguin"
                    value={data.groupeSanguin}
                    onChange={(e) => setData('groupeSanguin', e.target.value)}
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="contactProche">Contact d'urgence</Label>
                  <Input
                    id="contactProche"
                    value={data.contactProche}
                    onChange={(e) => setData('contactProche', e.target.value)}
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="allergies">Allergies</Label>
                <Textarea
                  id="allergies"
                  value={data.allergies}
                  onChange={(e) => setData('allergies', e.target.value)}
                  rows={4}
                  className="min-h-[120px]"
                  placeholder="Aucune allergie connue..."
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="antecedents">Antécédents médicaux</Label>
                <Textarea
                  id="antecedents"
                  value={data.antecedents}
                  onChange={(e) => setData('antecedents', e.target.value)}
                  rows={4}
                  className="min-h-[120px]"
                  placeholder="Aucun antécédent notable..."
                />
              </div>

              <div className="flex justify-end gap-4 pt-6 border-t">
                <Button variant="outline" asChild>
                  <Link href={route('patients.index')}>Annuler</Link>
                </Button>
                <Button type="submit" disabled={processing}>
                  {processing ? (
                    <>
                      <Loader2Icon className="mr-2 h-4 w-4 animate-spin" />
                      Enregistrement...
                    </>
                  ) : (
                    'Mettre à jour'
                  )}
                </Button>
              </div>
            </form>
          </CardContent>
        </Card>
      </div>
    </AppLayout>
  );
}