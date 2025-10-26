import React from 'react';
import { Head, Link, useForm } from '@inertiajs/react';
import AppLayout from '@/layouts/app-layout';
import { motion } from 'framer-motion';

interface User {
    id: number;
    name: string;
    email: string;
}

interface Patient {
    id: number;
    user: User;
}

interface Props {
    gardeMalade: {
        id: number;
        user_id: number;
        besoinSpecifiques: string;
        patients: Patient[];
    };
    users: User[];
    allPatients: Patient[];
    currentPatientIds: number[];
}

const Edit: React.FC<Props> = ({ gardeMalade, users, allPatients, currentPatientIds }) => {
    const { data, setData, put, processing, errors } = useForm({
        user_id: gardeMalade.user_id,
        besoinSpecifiques: gardeMalade.besoinSpecifiques,
        patient_ids: currentPatientIds,
    });

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        put(route('garde-malade.update', gardeMalade.id));
    };

    const togglePatient = (patientId: number) => {
        setData('patient_ids', 
            data.patient_ids.includes(patientId)
                ? data.patient_ids.filter(id => id !== patientId)
                : [...data.patient_ids, patientId]
        );
    };

    return (
        <AppLayout>
            <Head title={`Modifier ${gardeMalade.user_id}`} />
            
            <div className="py-8 px-4 sm:px-6 lg:px-8">
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="max-w-3xl mx-auto"
                >
                    <div className="flex justify-between items-center mb-8">
                        <h1 className="text-2xl font-bold text-gray-900">Modifier garde-malade</h1>
                        <Link 
                            href={route('garde-malade.index')} 
                            className="px-4 py-2 text-sm bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors"
                        >
                            Annuler
                        </Link>
                    </div>

                    <div className="bg-white shadow rounded-lg overflow-hidden">
                        <form onSubmit={handleSubmit} className="p-6 space-y-6">
                            <div className="grid grid-cols-1 gap-6">
                                <div>
                                    <label htmlFor="user_id" className="block text-sm font-medium text-gray-700 mb-1">
                                        Utilisateur *
                                    </label>
                                    <select
                                        id="user_id"
                                        value={data.user_id}
                                        onChange={(e) => setData('user_id', Number(e.target.value))}
                                        className="block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500"
                                        required
                                    >
                                        <option value="">Sélectionnez un utilisateur</option>
                                        {users.map((user) => (
                                            <option key={user.id} value={user.id}>
                                                {user.name} ({user.email})
                                            </option>
                                        ))}
                                    </select>
                                    {errors.user_id && <p className="mt-1 text-sm text-red-600">{errors.user_id}</p>}
                                </div>

                                <div>
                                    <label htmlFor="besoinSpecifiques" className="block text-sm font-medium text-gray-700 mb-1">
                                        Besoins spécifiques *
                                    </label>
                                    <textarea
                                        id="besoinSpecifiques"
                                        value={data.besoinSpecifiques}
                                        onChange={(e) => setData('besoinSpecifiques', e.target.value)}
                                        rows={4}
                                        className="block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500"
                                        required
                                    />
                                    {errors.besoinSpecifiques && <p className="mt-1 text-sm text-red-600">{errors.besoinSpecifiques}</p>}
                                </div>

                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">
                                        Patients à suivre
                                    </label>
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-2 mt-2">
                                        {allPatients.map((patient) => (
                                            <div key={patient.id} className="flex items-center">
                                                <input
                                                    id={`patient-${patient.id}`}
                                                    type="checkbox"
                                                    checked={data.patient_ids.includes(patient.id)}
                                                    onChange={() => togglePatient(patient.id)}
                                                    className="h-4 w-4 rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                                                />
                                                <label htmlFor={`patient-${patient.id}`} className="ml-2 text-sm text-gray-700">
                                                    {patient.user.name}
                                                </label>
                                            </div>
                                        ))}
                                    </div>
                                </div>

                                <div className="flex justify-end pt-4">
                                    <button
                                        type="submit"
                                        disabled={processing}
                                        className="px-6 py-2 bg-blue-600 text-white rounded-lg shadow hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 disabled:opacity-50 transition-colors"
                                    >
                                        {processing ? 'Mise à jour...' : 'Mettre à jour'}
                                    </button>
                                </div>
                            </div>
                        </form>
                    </div>
                </motion.div>
            </div>
        </AppLayout>
    );
};

export default Edit;