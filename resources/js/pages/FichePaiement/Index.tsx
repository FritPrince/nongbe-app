import React from 'react';
import { Head, Link } from '@inertiajs/react';
import AppLayout from '@/layouts/app-layout';
import { motion } from 'framer-motion';
import { FiPlus, FiEye, FiEdit, FiDollarSign } from 'react-icons/fi';

interface Props {
    fiches: Array<{
        id: number;
        datePaiement: string;
        montantPaye: number | string;
        indicateurPayement: boolean;
        patient: {
            user: {
                name: string;
            };
        };
        consultation?: {
            id: number;
        };
    }>;
}

const Index: React.FC<Props> = ({ fiches }) => {
    const formatMontant = (montant: number | string) => {
        // Convertir en nombre si c'est une chaîne
        const num = typeof montant === 'string' ? parseFloat(montant) : montant;
        // Vérifier que c'est bien un nombre valide
        return !isNaN(num) ? num.toFixed(2) + ' €' : 'Montant invalide';
    };
    return (
        <AppLayout>
            <Head title="Fiches de Paiement" />
            
            <div className="py-8 px-4 sm:px-6 lg:px-8">
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="max-w-7xl mx-auto"
                >
                    <div className="flex justify-between items-center mb-8">
                        <h1 className="text-3xl font-bold text-gray-900">Fiches de Paiement</h1>
                        <Link 
                            href={route('fiche-paiement.create')} 
                            className="flex items-center px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
                        >
                            <FiPlus className="mr-2" />
                            Nouvelle Fiche
                        </Link>
                    </div>

                    <div className="bg-white shadow-sm rounded-lg overflow-hidden">
                        <table className="min-w-full divide-y divide-gray-200">
                            <thead className="bg-gray-50">
                                <tr>
                                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Patient</th>
                                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Date</th>
                                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Montant</th>
                                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Statut</th>
                                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Actions</th>
                                </tr>
                            </thead>
                            <tbody className="bg-white divide-y divide-gray-200">
                                {fiches.map((fiche) => (
                                    <motion.tr 
                                        key={fiche.id}
                                        initial={{ opacity: 0 }}
                                        animate={{ opacity: 1 }}
                                        whileHover={{ backgroundColor: 'rgba(249, 250, 251, 1)' }}
                                    >
                                        <td className="px-6 py-4 whitespace-nowrap">
                                            {fiche.patient.user.name}
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap">
                                            {new Date(fiche.datePaiement).toLocaleDateString()}
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap">
                                    {formatMontant(fiche.montantPaye)} 
                                </td>
                                        <td className="px-6 py-4 whitespace-nowrap">
                                            <span className={`px-2 py-1 text-xs rounded-full ${
                                                fiche.indicateurPayement 
                                                    ? 'bg-green-100 text-green-800' 
                                                    : 'bg-yellow-100 text-yellow-800'
                                            }`}>
                                                {fiche.indicateurPayement ? 'Payé' : 'En attente'}
                                            </span>
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                                            <div className="flex space-x-4">
                                                <Link 
                                                    href={route('fiche-paiement.show', fiche.id)}
                                                    className="text-blue-600 hover:text-blue-900 flex items-center"
                                                >
                                                    <FiEye className="mr-1" /> Voir
                                                </Link>
                                                <Link 
                                                    href={route('fiche-paiement.edit', fiche.id)}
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