import React from 'react';
import { Head, Link } from '@inertiajs/react';
import AppLayout from '@/layouts/app-layout';
import { motion } from 'framer-motion';
import { FiPlus, FiEye, FiEdit } from 'react-icons/fi';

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
}

interface Props {
    gardeMalades: GardeMalade[];
}

const Index: React.FC<Props> = ({ gardeMalades }) => {
    return (
        <AppLayout>
            <Head title="Garde-malades" />
            
            <div className="py-8 px-4 sm:px-6 lg:px-8">
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="max-w-7xl mx-auto"
                >
                    <div className="flex justify-between items-center mb-8">
                        <h1 className="text-3xl font-bold text-gray-900">Garde-malades</h1>
                        <Link 
                            href={route('garde-malade.create')} 
                            className="flex items-center px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
                        >
                            <FiPlus className="mr-2" />
                            Nouveau garde-malade
                        </Link>
                    </div>

                    <div className="bg-white shadow-sm rounded-lg overflow-hidden">
                        <table className="min-w-full divide-y divide-gray-200">
                            <thead className="bg-gray-50">
                                <tr>
                                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Nom</th>
                                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Email</th>
                                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Besoins spécifiques</th>
                                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Patients</th>
                                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Actions</th>
                                </tr>
                            </thead>
                            <tbody className="bg-white divide-y divide-gray-200">
                                {gardeMalades.map((garde) => (
                                    <motion.tr 
                                        key={garde.id}
                                        initial={{ opacity: 0 }}
                                        animate={{ opacity: 1 }}
                                        whileHover={{ backgroundColor: 'rgba(249, 250, 251, 1)' }}
                                    >
                                        <td className="px-6 py-4 whitespace-nowrap">
                                            {garde.user.name}
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap">
                                            {garde.user.email}
                                        </td>
                                        <td className="px-6 py-4">
                                            <div className="line-clamp-2">
                                                {garde.besoinSpecifiques}
                                            </div>
                                        </td>
                                        <td className="px-6 py-4">
                                            {garde.patients.length > 0 ? (
                                                <div className="flex flex-wrap gap-1">
                                                    {garde.patients.map(patient => (
                                                        <span key={patient.id} className="px-2 py-1 bg-blue-100 text-blue-800 text-xs rounded-full">
                                                            {patient.user.name}
                                                        </span>
                                                    ))}
                                                </div>
                                            ) : (
                                                <span className="text-gray-500">Aucun patient</span>
                                            )}
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                                            <div className="flex space-x-4">
                                                <Link 
                                                    href={route('garde-malade.show', garde.id)}
                                                    className="text-blue-600 hover:text-blue-900 flex items-center"
                                                >
                                                    <FiEye className="mr-1" /> Voir
                                                </Link>
                                                <Link 
                                                    href={route('garde-malade.edit', garde.id)}
                                                    className="text-green-600 hover:text-green-900 flex items-center"
                                                >
                                                    <FiEdit className="mr-1" /> Modifier
                                                </Link>
                                            </div>
                                        </td>
                                    </motion.tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </motion.div>
            </div>
        </AppLayout>
    );
};

export default Index;