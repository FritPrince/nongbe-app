import React from 'react';
import { Head, Link } from '@inertiajs/react';
import AppLayout from '@/layouts/app-layout';
import { motion } from 'framer-motion';
import { FiPlus, FiEye, FiEdit2 } from 'react-icons/fi';

interface Props {
    analyses: Array<{
        id: number;
        description: string;
        resultat: string;
        created_at: string;
        updated_at: string;
        patient: {
            id: number;
            groupeSanguin: string | null;
            user: {
                name: string;
            };
        };
    }>;
}

const Index: React.FC<Props> = ({ analyses }) => {
    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: {
                staggerChildren: 0.1
            }
        }
    };

    const itemVariants = {
        hidden: { y: 20, opacity: 0 },
        visible: {
            y: 0,
            opacity: 1,
            transition: {
                duration: 0.5
            }
        }
    };

    return (
        <AppLayout>
            <Head title="Analyses Médicales" />

            <div className="py-8 px-4 sm:px-6 lg:px-8">
                <motion.div
                    initial={{ opacity: 0, y: -20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5 }}
                    className="max-w-7xl mx-auto"
                >
                    <div className="flex justify-between items-center mb-8">
                        <h1 className="text-3xl font-bold text-gray-900">Analyses Médicales</h1>
                        <Link 
                            href={route('analyses.create')} 
                            className="flex items-center px-4 py-2 bg-gradient-to-r from-blue-500 to-blue-600 text-white rounded-lg shadow-md hover:shadow-lg transition-all duration-300 hover:from-blue-600 hover:to-blue-700"
                        >
                            <FiPlus className="mr-2" />
                            Nouvelle Analyse
                        </Link>
                    </div>

                    <motion.div
                        variants={containerVariants}
                        initial="hidden"
                        animate="visible"
                        className="bg-white rounded-xl shadow-sm overflow-hidden"
                    >
                        <div className="overflow-x-auto">
                            <table className="min-w-full divide-y divide-gray-200">
                                <thead className="bg-gray-50">
                                    <tr>
                                        <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Patient</th>
                                        <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Description</th>
                                        <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Résultat</th>
                                        <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
                                    </tr>
                                </thead>
                                <tbody className="bg-white divide-y divide-gray-200">
                                    {analyses.map((analysis) => (
                                        <motion.tr
                                            key={analysis.id}
                                            variants={itemVariants}
                                            whileHover={{ scale: 1.01 }}
                                            className="hover:bg-gray-50 transition-colors duration-150"
                                        >
                                            <td className="px-6 py-4 whitespace-nowrap">
                                                <div className="flex items-center">
                                                    <div className="flex-shrink-0 h-10 w-10 rounded-full bg-blue-100 flex items-center justify-center text-blue-600 font-medium">
                                                        {analysis.patient.user.name.charAt(0)}
                                                    </div>
                                                    <div className="ml-4">
                                                        <div className="text-sm font-medium text-gray-900">
                                                            {analysis.patient.user.name}
                                                        </div>
                                                        {analysis.patient.groupeSanguin && (
                                                            <div className="text-xs text-gray-500">
                                                                Groupe: {analysis.patient.groupeSanguin}
                                                            </div>
                                                        )}
                                                    </div>
                                                </div>
                                            </td>
                                            <td className="px-6 py-4 max-w-xs">
                                                <div className="text-sm text-gray-900 line-clamp-2">
                                                    {analysis.description}
                                                </div>
                                            </td>
                                            <td className="px-6 py-4 max-w-xs">
                                                <div className="text-sm text-gray-900 line-clamp-2">
                                                    {analysis.resultat}
                                                </div>
                                            </td>
                                            <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                                                <div className="flex space-x-3">
                                                    <Link 
                                                        href={route('analyses.show', analysis.id)} 
                                                        className="text-blue-600 hover:text-blue-800 transition-colors duration-200 flex items-center"
                                                    >
                                                        <FiEye className="mr-1" /> Voir
                                                    </Link>
                                                    <Link 
                                                        href={route('analyses.edit', analysis.id)} 
                                                        className="text-green-600 hover:text-green-800 transition-colors duration-200 flex items-center"
                                                    >
                                                        <FiEdit2 className="mr-1" /> Modifier
                                                    </Link>
                                                </div>
                                            </td>
                                        </motion.tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>

                        {analyses.length === 0 && (
                            <motion.div 
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                className="p-8 text-center text-gray-500"
                            >
                                Aucune analyse trouvée. Commencez par créer une nouvelle analyse.
                            </motion.div>
                        )}
                    </motion.div>
                </motion.div>
            </div>
        </AppLayout>
    );
};

export default Index;