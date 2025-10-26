import React from 'react';
import { Head, Link } from '@inertiajs/react';
import AppLayout from '@/layouts/app-layout';
import { motion } from 'framer-motion';
import { FiEdit, FiArrowLeft } from 'react-icons/fi';

interface User {
    id: number;
    name: string;
    email: string;
}

interface Patient {
    id: number;
    user: User;
}

interface GardeMalade {
    id: number;
    besoinSpecifiques: string;
    user: User;
    patients: Patient[];
    created_at: string;
    updated_at: string;
}

interface Props {
    gardeMalade: GardeMalade;
}

const Show: React.FC<Props> = ({ gardeMalade }) => {
    return (
        <AppLayout>
            <Head title={`Détails de ${gardeMalade.user.name}`} />
            
            <div className="py-8 px-4 sm:px-6 lg:px-8">
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="max-w-4xl mx-auto"
                >
                    <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-8 gap-4">
                        <div>
                            <h1 className="text-2xl font-bold text-gray-900">{gardeMalade.user.name}</h1>
                            <p className="text-sm text-gray-500 mt-1">{gardeMalade.user.email}</p>
                        </div>
                        <div className="flex flex-col sm:flex-row gap-3 w-full sm:w-auto">
                            <Link 
                                href={route('garde-malade.index')} 
                                className="flex items-center justify-center px-4 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors"
                            >
                                <FiArrowLeft className="mr-2" />
                                Retour à la liste
                            </Link>
                            <Link 
                                href={route('garde-malade.edit', gardeMalade.id)}
                                className="flex items-center justify-center px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
                            >
                                <FiEdit className="mr-2" />
                                Modifier
                            </Link>
                        </div>
                    </div>

                    <div className="bg-white shadow rounded-lg overflow-hidden">
                        <div className="p-6">
                            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                                <div className="space-y-6">
                                    <div>
                                        <h2 className="text-lg font-semibold text-gray-900 mb-4 pb-2 border-b border-gray-200">
                                            Informations personnelles
                                        </h2>
                                        <div className="space-y-4">
                                            <div>
                                                <h3 className="text-sm font-medium text-gray-500">Email</h3>
                                                <p className="mt-1 text-gray-900">{gardeMalade.user.email}</p>
                                            </div>
                                            <div>
                                                <h3 className="text-sm font-medium text-gray-500">Enregistré le</h3>
                                                <p className="mt-1 text-gray-900">
                                                    {new Date(gardeMalade.created_at).toLocaleDateString()}
                                                </p>
                                            </div>
                                        </div>
                                    </div>
                                </div>

                                <div className="space-y-6">
                                    <div>
                                        <h2 className="text-lg font-semibold text-gray-900 mb-4 pb-2 border-b border-gray-200">
                                            Détails professionnels
                                        </h2>
                                        <div className="space-y-4">
                                            <div>
                                                <h3 className="text-sm font-medium text-gray-500">Besoins spécifiques</h3>
                                                <p className="mt-1 text-gray-900 whitespace-pre-line">
                                                    {gardeMalade.besoinSpecifiques}
                                                </p>
                                            </div>
                                        </div>
                                    </div>

                                    <div>
                                        <h2 className="text-lg font-semibold text-gray-900 mb-4 pb-2 border-b border-gray-200">
                                            Patients suivis ({gardeMalade.patients.length})
                                        </h2>
                                        {gardeMalade.patients.length > 0 ? (
                                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                                                {gardeMalade.patients.map(patient => (
                                                    <div key={patient.id} className="border rounded-lg p-3">
                                                        <h3 className="font-medium text-gray-900">{patient.user.name}</h3>
                                                        <p className="text-sm text-gray-500">{patient.user.email}</p>
                                                    </div>
                                                ))}
                                            </div>
                                        ) : (
                                            <p className="text-gray-500">Aucun patient assigné</p>
                                        )}
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </motion.div>
            </div>
        </AppLayout>
    );
};

export default Show;