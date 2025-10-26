import React from 'react';
import { Head, Link } from '@inertiajs/react';
import { Medicament } from '@/types';
import AppLayout from '@/layouts/app-layout';

interface Props {
    medicaments: Medicament[];
}

const Index: React.FC<Props> = ({ medicaments }) => {
    return (
        <AppLayout>
            <Head title="Médicaments" />

            <div className="py-12">
                <div className="max-w-7xl mx-auto sm:px-6 lg:px-8">
                    <div className="bg-white overflow-hidden shadow-sm sm:rounded-lg">
                        <div className="p-6 bg-white border-b border-gray-200">
                            <div className="flex justify-between items-center mb-6">
                                <h1 className="text-2xl font-bold">Liste des Médicaments</h1>
                                <Link 
                                    href={route('medicaments.create')} 
                                    className="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600"
                                >
                                    Ajouter un médicament
                                </Link>
                            </div>

                            <div className="overflow-x-auto">
                                <table className="min-w-full divide-y divide-gray-200">
                                    <thead className="bg-gray-50">
                                        <tr>
                                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Nom</th>
                                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Dosage</th>
                                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
                                        </tr>
                                    </thead>
                                    <tbody className="bg-white divide-y divide-gray-200">
                                        {medicaments.map((medicament) => (
                                            <tr key={medicament.id}>
                                                <td className="px-6 py-4 whitespace-nowrap">{medicament.nom}</td>
                                                <td className="px-6 py-4 whitespace-nowrap">{medicament.dosage}</td>
                                                <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                                                    <Link 
                                                        href={route('medicaments.show', medicament.id)} 
                                                        className="text-blue-600 hover:text-blue-900 mr-3"
                                                    >
                                                        Voir
                                                    </Link>
                                                    <Link 
                                                        href={route('medicaments.edit', medicament.id)} 
                                                        className="text-green-600 hover:text-green-900 mr-3"
                                                    >
                                                        Modifier
                                                    </Link>
                                                </td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </AppLayout>
    );
};

export default Index;