import React from 'react';
import { Head, Link } from '@inertiajs/react';
import AppLayout from '@/layouts/app-layout';
import { motion } from 'framer-motion';
import { FiEdit, FiArrowLeft } from 'react-icons/fi';

interface User {
    name: string;
    email: string;
}

interface CentreSante {
    nom: string;
    adresse: string;
}

interface ProfessionnelSante {
    id: number;
    specialite: string;
    numeroLicence: string;
    disponibilite: boolean;
    created_at: string;
    updated_at: string;
    user: User;
   centre_sante_id: number | null;
   centre_sante?: CentreSante;
}

interface Props {
    professionnel: ProfessionnelSante;
}

const Show: React.FC<Props> = ({ professionnel }) => {
     console.log('Professionnel data:', professionnel);
    console.log('CentreSante:', professionnel.centreSante);
    return (
        <AppLayout>
            <Head title={`Détails de ${professionnel.user.name}`} />
            
            <div className="py-8 px-4 sm:px-6 lg:px-8">
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="max-w-4xl mx-auto"
                >
                    <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-8 gap-4">
                        <div>
                            <h1 className="text-2xl font-bold text-gray-900">{professionnel.user.name}</h1>
                            <p className="text-sm text-gray-500 mt-1">{professionnel.specialite}</p>
                        </div>
                        <div className="flex flex-col sm:flex-row gap-3 w-full sm:w-auto">
                            <Link 
                                href={route('professionnel-sante.index')} 
                                className="flex items-center justify-center px-4 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors"
                            >
                                <FiArrowLeft className="mr-2" />
                                Retour à la liste
                            </Link>
                            <Link 
                                href={route('professionnel-sante.edit', professionnel.id)}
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
                                            Informations professionnelles
                                        </h2>
                                        <div className="space-y-4">
                                            <div>
                                                <h3 className="text-sm font-medium text-gray-500">Spécialité</h3>
                                                <p className="mt-1 text-gray-900">{professionnel.specialite}</p>
                                            </div>

                                            <div>
                                                <h3 className="text-sm font-medium text-gray-500">Numéro de licence</h3>
                                                <p className="mt-1 text-gray-900">{professionnel.numeroLicence}</p>
                                            </div>

                                            <div>
                                                <h3 className="text-sm font-medium text-gray-500">Statut</h3>
                                                <p className="mt-1">
                                                    <span className={`px-2 py-1 text-xs rounded-full ${
                                                        professionnel.disponibilite 
                                                            ? 'bg-green-100 text-green-800' 
                                                            : 'bg-red-100 text-red-800'
                                                    }`}>
                                                        {professionnel.disponibilite ? 'Disponible' : 'Indisponible'}
                                                    </span>
                                                </p>
                                            </div>
                                        </div>
                                    </div>
                                </div>

                                 <div className="space-y-6">
            <div>
                <h2 className="text-lg font-semibold text-gray-900 mb-4 pb-2 border-b border-gray-200">
                    Affectation
                </h2>
                {professionnel.centre_sante_id ? (
                    <div className="space-y-4">
                        <div>
                            <h3 className="text-sm font-medium text-gray-500">Centre de santé</h3>
                            {professionnel.centre_sante ? (
                                <>
                                    <p className="mt-1 text-gray-900 font-medium">
                                        {professionnel.centre_sante.nom} ({professionnel.centre_sante.type})
                                    </p>
                                    <p className="text-sm text-gray-600 mt-1">
                                        {professionnel.centre_sante.adresse}
                                    </p>
                                    <p className="text-xs text-gray-500 mt-1">
                                        Statut: {professionnel.centre_sante.disponibilite ? 'Ouvert' : 'Fermé'}
                                    </p>
                                </>
                            ) : (
                                <div className="flex items-center gap-2">
                                    <span className="text-gray-900">
                                        Centre ID: {professionnel.centre_sante_id}
                                    </span>
                                    <span className="text-red-500 text-sm">
                                        (erreur de chargement des détails)
                                    </span>
                                </div>
                            )}
                        </div>
                    </div>
                ) : (
                    <div className="flex items-center">
                        <span className="text-gray-500 mr-2">Non affecté à un centre</span>
                        <Link 
                            href={route('professionnel-sante.edit', professionnel.id)}
                            className="text-blue-600 hover:text-blue-800 text-sm"
                        >
                            (Affecter)
                        </Link>
                    </div>
                )}
            </div>
    
                                    <div>
                                        <h2 className="text-lg font-semibold text-gray-900 mb-4 pb-2 border-b border-gray-200">
                                            Informations personnelles
                                        </h2>
                                        <div className="space-y-4">
                                            <div>
                                                <h3 className="text-sm font-medium text-gray-500">Email</h3>
                                                <p className="mt-1 text-gray-900">{professionnel.user.email}</p>
                                            </div>
                                        </div>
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