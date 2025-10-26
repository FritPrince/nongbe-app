import React from 'react';
import { Head, Link } from '@inertiajs/react';
import AppLayout from '@/layouts/app-layout';
import { motion } from 'framer-motion';
import { FiEdit, FiArrowLeft, FiDollarSign, FiCalendar, FiUser, FiCheck, FiX } from 'react-icons/fi';

interface Props {
    fiche: {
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
            date_consultation: string;
        };
    };
}

const Show: React.FC<Props> = ({ fiche }) => {
    const formatMontant = (montant: number | string) => {
        // Convertir en nombre si c'est une chaîne
        const num = typeof montant === 'string' ? parseFloat(montant) : montant;
        // Vérifier que c'est bien un nombre valide
        return !isNaN(num) ? num.toFixed(2) + ' €' : 'Montant invalide';
    };
    return (
        <AppLayout>
            <Head title={`Fiche de paiement #${fiche.id}`} />
            
            <div className="py-8 px-4 sm:px-6 lg:px-8">
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="max-w-4xl mx-auto"
                >
                    {/* Header */}
                    <div className="flex justify-between items-center mb-8">
                        <div>
                            <Link 
                                href={route('fiche-paiement.index')} 
                                className="flex items-center text-blue-600 hover:text-blue-800 mb-2"
                            >
                                <FiArrowLeft className="mr-2" />
                                Retour à la liste
                            </Link>
                            <h1 className="text-3xl font-bold text-gray-900">
                                Fiche de paiement #{fiche.id}
                            </h1>
                        </div>
                        <Link
                            href={route('fiche-paiement.edit', fiche.id)}
                            className="flex items-center px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors"
                        >
                            <FiEdit className="mr-2" />
                            Modifier
                        </Link>
                    </div>

                    {/* Card */}
                    <motion.div
                        initial={{ y: 20, opacity: 0 }}
                        animate={{ y: 0, opacity: 1 }}
                        className="bg-white shadow-sm rounded-lg overflow-hidden border border-gray-200"
                    >
                        <div className="p-6">
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                {/* Informations Patient */}
                                <div>
                                    <h2 className="text-lg font-semibold text-gray-800 mb-4 flex items-center">
                                        <FiUser className="mr-2 text-blue-500" />
                                        Informations Patient
                                    </h2>
                                    <div className="space-y-3">
                                        <div>
                                            <p className="text-sm text-gray-500">Nom complet</p>
                                            <p className="text-gray-900">{fiche.patient.user.name}</p>
                                        </div>
                                    </div>
                                </div>

                                {/* Détails Paiement */}
                                <div>
                                    <h2 className="text-lg font-semibold text-gray-800 mb-4 flex items-center">
                                        <FiDollarSign className="mr-2 text-blue-500" />
                                        Détails du Paiement
                                    </h2>
                                    <div className="space-y-3">
                                        <div>
                                            <p className="text-sm text-gray-500">Date de paiement</p>
                                            <p className="text-gray-900 flex items-center">
                                                <FiCalendar className="mr-2" />
                                                {new Date(fiche.datePaiement).toLocaleDateString()}
                                            </p>
                                        </div>
                                        <div>
                                            <p className="text-sm text-gray-500">Montant payé</p>
                                            <p className="text-gray-900 flex items-center">
                                                <FiDollarSign className="mr-2" />
                                                {formatMontant(fiche.montantPaye)}
                                            </p>
                                        </div>
                                        <div>
                                            <p className="text-sm text-gray-500">Statut</p>
                                            <div className={`inline-flex items-center px-2 py-1 rounded-full text-sm font-medium ${
                                                fiche.indicateurPayement 
                                                    ? 'bg-green-100 text-green-800' 
                                                    : 'bg-yellow-100 text-yellow-800'
                                            }`}>
                                                {fiche.indicateurPayement 
                                                    ? <><FiCheck className="mr-1" /> Payé</> 
                                                    : <><FiX className="mr-1" /> En attente</>}
                                            </div>
                                        </div>
                                    </div>
                                </div>

                                {/* Consultation associée */}
                                {fiche.consultation && (
                                    <div className="md:col-span-2">
                                        <h2 className="text-lg font-semibold text-gray-800 mb-4">
                                            Consultation associée
                                        </h2>
                                        <div className="bg-blue-50 p-4 rounded-lg">
                                            <p className="text-blue-800">
                                                Consultation du {new Date(fiche.consultation.date_consultation).toLocaleDateString()}
                                            </p>
                                            <Link 
                                                href={route('consultations.show', fiche.consultation.id)}
                                                className="text-blue-600 hover:text-blue-800 text-sm mt-2 inline-block"
                                            >
                                                Voir les détails de la consultation
                                            </Link>
                                        </div>
                                    </div>
                                )}
                            </div>
                        </div>
                    </motion.div>
                </motion.div>
            </div>
        </AppLayout>
    );
};

export default Show;