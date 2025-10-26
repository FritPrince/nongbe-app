import React from 'react';
import { Head, Link } from '@inertiajs/react';
import AppLayout from '@/layouts/app-layout';
import { motion } from 'framer-motion';
import { FiPlus, FiEye, FiEdit } from 'react-icons/fi';

interface ProfessionnelSante {
    id: number;
    specialite: string;
    numeroLicence: string;
    disponibilite: boolean;
    user: {
        name: string;
        email: string;
    };
    centre_sante_id: number | null;
    centreSante?: {
        nom: string;
    };
}

interface Props {
    professionnels: ProfessionnelSante[];
}

const Index: React.FC<Props> = ({ professionnels }) => {
    return (
        <AppLayout>
            <Head title="Professionnels de Santé" />
            
            <div className="py-8 px-4 sm:px-6 lg:px-8">
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="max-w-7xl mx-auto"y
                >
                    <div className="flex justify-between items-center mb-8">
                        <h1 className="text-3xl font-bold text-gray-900">Professionnels de Santé</h1>
                        <Link 
                            href={route('professionnel-sante.create')} 
                            className="flex items-center px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
                        >
                            <FiPlus className="mr-2" />
                            Nouveau Professionnel
                        </Link>
                    </div>

                    <div className="bg-white shadow-sm rounded-lg overflow-hidden">
                        <table className="min-w-full divide-y divide-gray-200">
                            <thead className="bg-gray-50">
                                <tr>
                                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Nom</th>
                                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Email</th>
                                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Spécialité</th>
                                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Licence</th>
                                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Centre</th>
                                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Statut</th>
                                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Actions</th>
                                </tr>
                            </thead>
                            <tbody className="bg-white divide-y divide-gray-200">
                                {professionnels.map((professionnel) => (
                                    <motion.tr 
                                        key={professionnel.id}
                                        initial={{ opacity: 0 }}
                                        animate={{ opacity: 1 }}
                                        whileHover={{ backgroundColor: 'rgba(249, 250, 251, 1)' }}
                                    >
                                        <td className="px-6 py-4 whitespace-nowrap">
                                            {professionnel.user.name}
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap">
                                            {professionnel.user.email}
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap">
                                            {professionnel.specialite}
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap">
                                            {professionnel.numeroLicence}
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap">
                                            {professionnel.centreSante?.nom || 'Non affecté'}
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap">
                                            <span className={`px-2 py-1 text-xs rounded-full ${
                                                professionnel.disponibilite 
                                                    ? 'bg-green-100 text-green-800' 
                                                    : 'bg-red-100 text-red-800'
                                            }`}>
                                                {professionnel.disponibilite ? 'Disponible' : 'Indisponible'}
                                            </span>
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                                            <div className="flex space-x-4">
                                                <Link 
                                                    href={route('professionnel-sante.show', professionnel.id)}
                                                    className="text-blue-600 hover:text-blue-900 flex items-center"
                                                >
                                                    <FiEye className="mr-1" /> Voir
                                                </Link>
                                                <Link 
                                                    href={route('professionnel-sante.edit', professionnel.id)}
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