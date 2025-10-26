import React from 'react';
import { Head, Link } from '@inertiajs/react';
import { Medicament } from '@/types';
import AppLayout from '@/layouts/app-layout';

interface Props {
    medicament: Medicament;
}

const Show: React.FC<Props> = ({ medicament }) => {
    return (
        <AppLayout>
            <Head title={`Détails de ${medicament.nom}`} />

            <div className="py-12">
                <div className="max-w-7xl mx-auto sm:px-6 lg:px-8">
                    <div className="bg-white overflow-hidden shadow-sm sm:rounded-lg">
                        <div className="p-6 bg-white border-b border-gray-200">
                            <div className="flex justify-between items-center mb-6">
                                <h1 className="text-2xl font-bold">Détails du médicament</h1>
                                <div className="space-x-2">
                                    <Link 
                                        href={route('medicaments.edit', medicament.id)} 
                                        className="px-4 py-2 bg-green-500 text-white rounded hover:bg-green-600"
                                    >
                                        Modifier
                                    </Link>
                                    <Link 
                                        href={route('medicaments.index')} 
                                        className="px-4 py-2 bg-gray-500 text-white rounded hover:bg-gray-600"
                                    >
                                        Retour
                                    </Link>
                                </div>
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div>
                                    <h2 className="text-lg font-medium text-gray-900">Informations générales</h2>
                                    <div className="mt-4 space-y-4">
                                        <div>
                                            <label className="block text-sm font-medium text-gray-700">Nom</label>
                                            <p className="mt-1 text-sm text-gray-900">{medicament.nom}</p>
                                        </div>
                                        <div>
                                            <label className="block text-sm font-medium text-gray-700">Dosage</label>
                                            <p className="mt-1 text-sm text-gray-900">{medicament.dosage}</p>
                                        </div>
                                    </div>
                                </div>

                                <div>
                                    <h2 className="text-lg font-medium text-gray-900">Dates</h2>
                                    <div className="mt-4 space-y-4">
                                        <div>
                                            <label className="block text-sm font-medium text-gray-700">Créé le</label>
                                            <p className="mt-1 text-sm text-gray-900">
                                                {new Date(medicament.created_at).toLocaleDateString()}
                                            </p>
                                        </div>
                                        <div>
                                            <label className="block text-sm font-medium text-gray-700">Modifié le</label>
                                            <p className="mt-1 text-sm text-gray-900">
                                                {new Date(medicament.updated_at).toLocaleDateString()}
                                            </p>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </AppLayout>
    );
};

export default Show;