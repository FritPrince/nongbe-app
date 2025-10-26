import React from 'react';
import { Head, Link } from '@inertiajs/react';
import AppLayout from '@/layouts/app-layout';
import { motion } from 'framer-motion';
import { FiEdit2, FiArrowLeft, FiCalendar, FiUser, FiFileText, FiClipboard } from 'react-icons/fi';

interface Props {
    analysis: {
        id: number;
        description: string;
        resultat: string;
        created_at: string;
        updated_at: string;
        patient: {
            id: number;
            groupeSanguin: string | null;
            allergies: string | null;
            antecedents: string | null;
            contactProche: string | null;
            user: {
                name: string;
                email: string;
                adresse: string | null;
                dateNaissance: string | null;
                sexe: string | null;
            };
        };
    };
}

const Show: React.FC<Props> = ({ analysis }) => {
    const cardVariants = {
        hidden: { opacity: 0, y: 20 },
        visible: {
            opacity: 1,
            y: 0,
            transition: {
                duration: 0.6,
                ease: "easeOut"
            }
        }
    };

    return (
        <AppLayout>
            <Head title={`Détails de l'analyse #${analysis.id}`} />

            <div className="py-8 px-4 sm:px-6 lg:px-8">
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 0.3 }}
                    className="max-w-7xl mx-auto"
                >
                    {/* Header with actions */}
                    <div className="flex justify-between items-center mb-8">
                        <div>
                            <Link 
                                href={route('analyses.index')} 
                                className="flex items-center text-blue-600 hover:text-blue-800 transition-colors duration-200 mb-2"
                            >
                                <FiArrowLeft className="mr-2" />
                                Retour à la liste
                            </Link>
                            <h1 className="text-3xl font-bold text-gray-900">Analyse #{analysis.id}</h1>
                        </div>
                        <div className="flex space-x-3">
                            <Link 
                                href={route('analyses.edit', analysis.id)} 
                                className="flex items-center px-4 py-2 bg-gradient-to-r from-green-500 to-green-600 text-white rounded-lg shadow hover:shadow-md transition-all duration-300"
                            >
                                <FiEdit2 className="mr-2" />
                                Modifier
                            </Link>
                        </div>
                    </div>

                    {/* Main content */}
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                        {/* Patient Information Card */}
                        <motion.div
                            variants={cardVariants}
                            initial="hidden"
                            animate="visible"
                            className="bg-white rounded-xl shadow-sm overflow-hidden border border-gray-100"
                        >
                            <div className="px-6 py-5 border-b border-gray-100 bg-gradient-to-r from-blue-50 to-blue-100">
                                <h2 className="text-lg font-semibold text-gray-800 flex items-center">
                                    <FiUser className="mr-2 text-blue-600" />
                                    Informations du patient
                                </h2>
                            </div>
                            <div className="p-6">
                                <div className="flex items-start mb-6">
                                    <div className="flex-shrink-0 h-12 w-12 rounded-full bg-blue-100 flex items-center justify-center text-blue-600 font-medium text-xl mr-4">
                                        {analysis.patient.user.name.charAt(0)}
                                    </div>
                                    <div>
                                        <h3 className="text-lg font-medium text-gray-900">{analysis.patient.user.name}</h3>
                                        <p className="text-sm text-gray-500">{analysis.patient.user.email}</p>
                                        {analysis.patient.groupeSanguin && (
                                            <span className="inline-block mt-1 px-2 py-1 text-xs font-medium bg-blue-100 text-blue-800 rounded-full">
                                                Groupe sanguin: {analysis.patient.groupeSanguin}
                                            </span>
                                        )}
                                    </div>
                                </div>

                                <div className="space-y-4">
                                    <div>
                                        <label className="block text-sm font-medium text-gray-500 mb-1">Date de naissance</label>
                                        <p className="text-sm text-gray-900">
                                            {analysis.patient.user.dateNaissance ? new Date(analysis.patient.user.dateNaissance).toLocaleDateString() : 'Non renseignée'}
                                        </p>
                                    </div>
                                    <div>
                                        <label className="block text-sm font-medium text-gray-500 mb-1">Adresse</label>
                                        <p className="text-sm text-gray-900">
                                            {analysis.patient.user.adresse || 'Non renseignée'}
                                        </p>
                                    </div>
                                    <div>
                                        <label className="block text-sm font-medium text-gray-500 mb-1">Contact d'urgence</label>
                                        <p className="text-sm text-gray-900">
                                            {analysis.patient.contactProche || 'Non renseigné'}
                                        </p>
                                    </div>
                                </div>
                            </div>
                        </motion.div>

                        {/* Analysis Details Card */}
                        <motion.div
                            variants={cardVariants}
                            initial="hidden"
                            animate="visible"
                            transition={{ delay: 0.1 }}
                            className="bg-white rounded-xl shadow-sm overflow-hidden border border-gray-100"
                        >
                            <div className="px-6 py-5 border-b border-gray-100 bg-gradient-to-r from-blue-50 to-blue-100">
                                <h2 className="text-lg font-semibold text-gray-800 flex items-center">
                                    <FiFileText className="mr-2 text-blue-600" />
                                    Détails de l'analyse
                                </h2>
                            </div>
                            <div className="p-6">
                                <div className="mb-6">
                                    <label className="block text-sm font-medium text-gray-500 mb-2">Description</label>
                                    <div className="p-4 bg-gray-50 rounded-lg text-sm text-gray-800 whitespace-pre-line">
                                        {analysis.description}
                                    </div>
                                </div>

                                <div className="mb-6">
                                    <label className="block text-sm font-medium text-gray-500 mb-2 flex items-center">
                                        <FiClipboard className="mr-2" />
                                        Résultats
                                    </label>
                                    <div className="p-4 bg-gray-50 rounded-lg text-sm text-gray-800 whitespace-pre-line">
                                        {analysis.resultat}
                                    </div>
                                </div>

                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-4 border-t border-gray-100">
                                    <div>
                                        <label className="block text-sm font-medium text-gray-500 mb-1 flex items-center">
                                            <FiCalendar className="mr-2" />
                                            Créée le
                                        </label>
                                        <p className="text-sm text-gray-900">
                                            {new Date(analysis.created_at).toLocaleDateString()} à {new Date(analysis.created_at).toLocaleTimeString()}
                                        </p>
                                    </div>
                                    <div>
                                        <label className="block text-sm font-medium text-gray-500 mb-1 flex items-center">
                                            <FiCalendar className="mr-2" />
                                            Modifiée le
                                        </label>
                                        <p className="text-sm text-gray-900">
                                            {new Date(analysis.updated_at).toLocaleDateString()} à {new Date(analysis.updated_at).toLocaleTimeString()}
                                        </p>
                                    </div>
                                </div>
                            </div>
                        </motion.div>

                        {/* Medical History Card (conditional) */}
                        {(analysis.patient.allergies || analysis.patient.antecedents) && (
                            <motion.div
                                variants={cardVariants}
                                initial="hidden"
                                animate="visible"
                                transition={{ delay: 0.2 }}
                                className="lg:col-span-2 bg-white rounded-xl shadow-sm overflow-hidden border border-gray-100"
                            >
                                <div className="px-6 py-5 border-b border-gray-100 bg-gradient-to-r from-blue-50 to-blue-100">
                                    <h2 className="text-lg font-semibold text-gray-800">
                                        Historique médical du patient
                                    </h2>
                                </div>
                                <div className="p-6 grid grid-cols-1 md:grid-cols-2 gap-6">
                                    {analysis.patient.allergies && (
                                        <div>
                                            <label className="block text-sm font-medium text-gray-500 mb-2">Allergies</label>
                                            <div className="p-4 bg-amber-50 rounded-lg text-sm text-amber-800 whitespace-pre-line">
                                                {analysis.patient.allergies}
                                            </div>
                                        </div>
                                    )}
                                    {analysis.patient.antecedents && (
                                        <div>
                                            <label className="block text-sm font-medium text-gray-500 mb-2">Antécédents</label>
                                            <div className="p-4 bg-purple-50 rounded-lg text-sm text-purple-800 whitespace-pre-line">
                                                {analysis.patient.antecedents}
                                            </div>
                                        </div>
                                    )}
                                </div>
                            </motion.div>
                        )}
                    </div>
                </motion.div>
            </div>
        </AppLayout>
    );
};

export default Show;