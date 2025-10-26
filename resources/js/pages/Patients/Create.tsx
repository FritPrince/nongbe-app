import { Head, Link, useForm } from '@inertiajs/react';
import { type BreadcrumbItem } from '@/types';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import AppLayout from '@/layouts/app-layout';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { ArrowLeftIcon, Loader2Icon } from 'lucide-react';

const breadcrumbs: BreadcrumbItem[] = [
  { title: 'Dashboard', href: '/dashboard' },
  { title: 'Patients', href: '/patients' },
  { title: 'Nouveau patient', href: '/patients/create' },
];

export default function PatientCreate() {
  const { data, setData, post, processing, errors } = useForm({
    name: '',
    email: '',
    groupeSanguin: '',
    allergies: '',
    antecedents: '',
    contactProche: '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    post(route('patients.store'));
  };

  return (
    <AppLayout breadcrumbs={breadcrumbs}>
      <Head title="Nouveau patient" />

      <div className="max-w-3xl mx-auto">
        <Button variant="ghost" asChild className="mb-4">
          <Link href={route('patients.index')} className="flex items-center gap-2">
            <ArrowLeftIcon className="h-4 w-4" />
            Retour à la liste
          </Link>
        </Button>

        <Card>
          <CardHeader>
            <CardTitle className="text-2xl font-bold">Créer un nouveau patient</CardTitle>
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
                  {errors.name && <p className="text-sm text-red-500">{errors.name}</p>}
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
                  {errors.email && <p className="text-sm text-red-500">{errors.email}</p>}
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
                  rows={3}
                  className="min-h-[100px]"
                  placeholder="Listez les allergies connues du patient..."
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="antecedents">Antécédents médicaux</Label>
                <Textarea
                  id="antecedents"
                  value={data.antecedents}
                  onChange={(e) => setData('antecedents', e.target.value)}
                  rows={3}
                  className="min-h-[100px]"
                  placeholder="Décrivez les antécédents médicaux importants..."
                />
              </div>

              <div className="flex justify-end gap-4 pt-4 border-t">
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
                    'Enregistrer le patient'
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