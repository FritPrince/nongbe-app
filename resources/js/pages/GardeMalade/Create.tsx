import React, { useState } from 'react';
import { Head, Link, useForm } from '@inertiajs/react';
import AppLayout from '@/layouts/app-layout';
import { motion } from 'framer-motion';
import { FiPlus, FiMinus } from 'react-icons/fi';

interface Patient {
    id: number;
    user: {
        id: number;
        name: string;
    };
}

interface Props {
    patients: Patient[];
}

const Create: React.FC<Props> = ({ patients }) => {
    const { data, setData, post, processing, errors } = useForm({
        // Informations utilisateur
        name: '',
        email: '',
        password: '',
        password_confirmation: '',
        adresse: '',
        dateNaissance: '',
        sexe: '',
        
        // Informations garde-malade
        besoinSpecifiques: '',
        patient_ids: [] as number[],
    });

    const [showUserForm, setShowUserForm] = useState(true);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        post(route('garde-malade.store'));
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
            <Head title="Créer un garde-malade" />
            
            <div className="py-8 px-4 sm:px-6 lg:px-8">
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="max-w-3xl mx-auto"
                >
                    <div className="flex justify-between items-center mb-8">
                        <h1 className="text-2xl font-bold text-gray-900">Nouveau garde-malade</h1>
                        <Link 
                            href={route('garde-malade.index')} 
                            className="px-4 py-2 text-sm bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors"
                        >
                            Annuler
                        </Link>
                    </div>

                    <div className="bg-white shadow rounded-lg overflow-hidden">
                        <form onSubmit={handleSubmit} className="p-6 space-y-6">
                            <div className="space-y-6">
                                {/* Section Utilisateur */}
                                <div className="border-b border-gray-200 pb-6">
                                    <div className="flex justify-between items-center mb-4">
                                        <h2 className="text-lg font-medium text-gray-900">Informations utilisateur</h2>
                                        <button
                                            type="button"
                                            onClick={() => setShowUserForm(!showUserForm)}
                                            className="text-blue-600 hover:text-blue-800 flex items-center text-sm"
                                        >
                                            {showUserForm ? (
                                                <>
                                                    <FiMinus className="mr-1" /> Masquer
                                                </>
                                            ) : (
                                                <>
                                                    <FiPlus className="mr-1" /> Afficher
                                                </>
                                            )}
                                        </button>
                                    </div>

                                    {showUserForm && (
                                        <div className="grid grid-cols-1 gap-4">
                                            <div>
                                                <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-1">
                                                    Nom complet *
                                                </label>
                                                <input
                                                    id="name"
                                                    type="text"
                                                    value={data.name}
                                                    onChange={(e) => setData('name', e.target.value)}
                                                    className="block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500"
                                                    required
                                                />
                                                {errors.name && <p className="mt-1 text-sm text-red-600">{errors.name}</p>}
                                            </div>

                                            <div>
                                                <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1">
                                                    Email *
                                                </label>
                                                <input
                                                    id="email"
                                                    type="email"
                                                    value={data.email}
                                                    onChange={(e) => setData('email', e.target.value)}
                                                    className="block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500"
                                                    required
                                                />
                                                {errors.email && <p className="mt-1 text-sm text-red-600">{errors.email}</p>}
                                            </div>

                                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                                <div>
                                                    <label htmlFor="password" className="block text-sm font-medium text-gray-700 mb-1">
                                                        Mot de passe *
                                                    </label>
                                                    <input
                                                        id="password"
                                                        type="password"
                                                        value={data.password}
                                                        onChange={(e) => setData('password', e.target.value)}
                                                        className="block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500"
                                                        required
                                                    />
                                                    {errors.password && <p className="mt-1 text-sm text-red-600">{errors.password}</p>}
                                                </div>
                                                <div>
                                                    <label htmlFor="password_confirmation" className="block text-sm font-medium text-gray-700 mb-1">
                                                        Confirmer le mot de passe *
                                                    </label>
                                                    <input
                                                        id="password_confirmation"
                                                        type="password"
                                                        value={data.password_confirmation}
                                                        onChange={(e) => setData('password_confirmation', e.target.value)}
                                                        className="block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500"
                                                        required
                                                    />
                                                </div>
                                            </div>

                                            <div>
                                                <label htmlFor="adresse" className="block text-sm font-medium text-gray-700 mb-1">
                                                    Adresse
                                                </label>
                                                <input
                                                    id="adresse"
                                                    type="text"
                                                    value={data.adresse}
                                                    onChange={(e) => setData('adresse', e.target.value)}
                                                    className="block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500"
                                                />
                                            </div>

                                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                                <div>
                                                    <label htmlFor="dateNaissance" className="block text-sm font-medium text-gray-700 mb-1">
                                                        Date de naissance
                                                    </label>
                                                    <input
                                                        id="dateNaissance"
                                                        type="date"
                                                        value={data.dateNaissance}
                                                        onChange={(e) => setData('dateNaissance', e.target.value)}
                                                        className="block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500"
                                                    />
                                                </div>
                                                <div>
                                                    <label htmlFor="sexe" className="block text-sm font-medium text-gray-700 mb-1">
                                                        Sexe
                                                    </label>
                                                    <select
                                                        id="sexe"
                                                        value={data.sexe}
                                                        onChange={(e) => setData('sexe', e.target.value)}
                                                        className="block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500"
                                                    >
                                                        <option value="">Sélectionnez...</option>
                                                        <option value="M">Masculin</option>
                                                        <option value="F">Féminin</option>
                                                        <option value="Autre">Autre</option>
                                                    </select>
                                                </div>
                                            </div>
                                        </div>
                                    )}
                                </div>

                                {/* Section Garde-malade */}
                                <div className="border-b border-gray-200 pb-6">
                                    <h2 className="text-lg font-medium text-gray-900 mb-4">Informations garde-malade</h2>
                                    <div className="space-y-4">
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
                                            {patients.length > 0 ? (
                                                <div className="grid grid-cols-1 md:grid-cols-2 gap-2 mt-2">
                                                    {patients.map((patient) => (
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
                                            ) : (
                                                <p className="text-sm text-gray-500">Aucun patient disponible</p>
                                            )}
                                        </div>
                                    </div>
                                </div>

                                <div className="flex justify-end pt-4">
                                    <button
                                        type="submit"
                                        disabled={processing}
                                        className="px-6 py-2 bg-blue-600 text-white rounded-lg shadow hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 disabled:opacity-50 transition-colors"
                                    >
                                        {processing ? 'Création en cours...' : 'Créer le garde-malade'}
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

export default Create;