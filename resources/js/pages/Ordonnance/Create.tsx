import { Head, useForm, Link } from '@inertiajs/react';
import { PageProps } from '@/types';
import { useState } from 'react';
import AppLayout from '@/layouts/app-layout';

export default function Create({ auth, consultations, medicaments }: PageProps & { consultations: any[], medicaments: any[] }) {
    const { data, setData, post, processing, errors } = useForm({
        consultation_id: '',
        renouvelable: false,
        medicaments: [] as Array<{ id: string; posologie: string; duree: string }>
    });

    const [selectedMedicament, setSelectedMedicament] = useState('');
    const [posologie, setPosologie] = useState('');
    const [duree, setDuree] = useState('');

    const addMedicament = () => {
        if (selectedMedicament && posologie && duree) {
            setData('medicaments', [
                ...data.medicaments,
                {
                    id: selectedMedicament,
                    posologie,
                    duree
                }
            ]);
            setSelectedMedicament('');
            setPosologie('');
            setDuree('');
        }
    };

    const removeMedicament = (index: number) => {
        const newMedicaments = [...data.medicaments];
        newMedicaments.splice(index, 1);
        setData('medicaments', newMedicaments);
    };

    const submit = (e: React.FormEvent) => {
        e.preventDefault();
        post(route('ordonnances.store'));
    };

    return (
        <AppLayout
            user={auth.user}
            header={<h2 className="font-semibold text-xl text-gray-800 leading-tight">Créer une ordonnance</h2>}
        >
            <Head title="Créer une ordonnance" />

            <div className="py-12">
                <div className="max-w-7xl mx-auto sm:px-6 lg:px-8">
                    <div className="bg-white overflow-hidden shadow-sm sm:rounded-lg">
                        <div className="p-6 bg-white border-b border-gray-200">
                            <form onSubmit={submit}>
                                <div className="mb-6">
                                    <label className="block mb-2 text-sm font-medium text-gray-900">
                                        Consultation
                                    </label>
                                    <select
                                        className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5"
                                        value={data.consultation_id}
                                        onChange={(e) => setData('consultation_id', e.target.value)}
                                        required
                                    >
                                        <option value="">Sélectionner une consultation</option>
                                        {consultations.map((consultation) => (
                                            <option key={consultation.id} value={consultation.id}>
                                            {consultation.patient_name} - {consultation.date}
                                        </option>
                                        
                                        ))}
                                    </select>
                                    {errors.consultation_id && (
                                        <p className="mt-2 text-sm text-red-600">{errors.consultation_id}</p>
                                    )}
                                </div>

                                <div className="mb-6 flex items-center">
                                    <input
                                        id="renouvelable"
                                        type="checkbox"
                                        className="w-4 h-4 text-blue-600 bg-gray-100 border-gray-300 rounded focus:ring-blue-500"
                                        checked={data.renouvelable}
                                        onChange={(e) => setData('renouvelable', e.target.checked)}
                                    />
                                    <label htmlFor="renouvelable" className="ml-2 text-sm font-medium text-gray-900">
                                        Ordonnance renouvelable
                                    </label>
                                </div>

                                <div className="mb-6">
                                    <h3 className="text-lg font-medium mb-4">Médicaments</h3>

                                    <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-4">
                                        <div>
                                            <label className="block mb-2 text-sm font-medium text-gray-900">
                                                Médicament
                                            </label>
                                            <select
                                                className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5"
                                                value={selectedMedicament}
                                                onChange={(e) => setSelectedMedicament(e.target.value)}
                                            >
                                                <option value="">Sélectionner</option>
                                                {medicaments.map((medicament) => (
                                                    <option key={medicament.id} value={medicament.id}>
                                                        {medicament.label}
                                                    </option>
                                                ))}
                                            </select>
                                        </div>

                                        <div>
                                            <label className="block mb-2 text-sm font-medium text-gray-900">
                                                Posologie
                                            </label>
                                            <input
                                                type="text"
                                                className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5"
                                                value={posologie}
                                                onChange={(e) => setPosologie(e.target.value)}
                                            />
                                        </div>

                                        <div>
                                            <label className="block mb-2 text-sm font-medium text-gray-900">
                                                Durée
                                            </label>
                                            <input
                                                type="text"
                                                className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5"
                                                value={duree}
                                                onChange={(e) => setDuree(e.target.value)}
                                            />
                                        </div>

                                        <div className="flex items-end">
                                            <button
                                                type="button"
                                                className="px-4 py-2 bg-blue-500 text-white rounded-md hover:bg-blue-600"
                                                onClick={addMedicament}
                                            >
                                                Ajouter
                                            </button>
                                        </div>
                                    </div>

                                    {data.medicaments.length > 0 && (
                                        <div className="overflow-x-auto">
                                            <table className="min-w-full divide-y divide-gray-200">
                                                <thead className="bg-gray-50">
                                                    <tr>
                                                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Médicament</th>
                                                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Posologie</th>
                                                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Durée</th>
                                                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
                                                    </tr>
                                                </thead>
                                                <tbody className="bg-white divide-y divide-gray-200">
                                                    {data.medicaments.map((med, index) => {
                                                        const medicament = medicaments.find(m => String(m.id) === String(med.id));

                                                        return (
                                                            <tr key={index}>
                                                                <td className="px-6 py-4 whitespace-nowrap">
                                                                    {medicament?.label}
                                                                </td>
                                                                <td className="px-6 py-4 whitespace-nowrap">{med.posologie}</td>
                                                                <td className="px-6 py-4 whitespace-nowrap">{med.duree}</td>
                                                                <td className="px-6 py-4 whitespace-nowrap">
                                                                    <button
                                                                        type="button"
                                                                        className="text-red-600 hover:text-red-900"
                                                                        onClick={() => removeMedicament(index)}
                                                                    >
                                                                        Supprimer
                                                                    </button>
                                                                </td>
                                                            </tr>
                                                        );
                                                    })}
                                                </tbody>
                                            </table>
                                        </div>
                                    )}
                                </div>

                                <div className="flex items-center justify-end space-x-4">
                                    <Link
                                        href={route('ordonnances.index')}
                                        className="px-4 py-2 bg-gray-500 text-white rounded-md hover:bg-gray-600"
                                    >
                                        Annuler
                                    </Link>
                                    <button
                                        type="submit"
                                        className="px-4 py-2 bg-green-500 text-white rounded-md hover:bg-green-600 disabled:opacity-50"
                                        disabled={processing || data.medicaments.length === 0}
                                    >
                                        Enregistrer
                                    </button>
                                </div>
                            </form>
                        </div>
                    </div>
                </div>
            </div>
        </AppLayout>
    );
}