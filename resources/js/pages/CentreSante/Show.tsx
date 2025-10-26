import React from 'react';
import { Head, Link } from '@inertiajs/react';
import AppLayout from '@/layouts/app-layout';
import { motion } from 'framer-motion';
import { FiEdit, FiArrowLeft, FiMapPin, FiCalendar, FiClock } from 'react-icons/fi';

interface Coordonnees {
    latitude: number;
    longitude: number;
}

interface CentreSante {
    id: number;
    nom: string;
    adresse: string;
    type: string;
    disponibilite: boolean;
    image: string | null;
    coordonnees: Coordonnees;
    created_at: string;
    updated_at: string;
}

interface Props {
    centre: CentreSante;
}

const Show: React.FC<Props> = ({ centre }) => {
    return (
        <AppLayout>
            <Head title={`Détails de ${centre.nom}`} />
            
            <div className="py-8 px-4 sm:px-6 lg:px-8">
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="max-w-4xl mx-auto"
                >
                    <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-8 gap-4">
                        <div>
                            <h1 className="text-2xl font-bold text-gray-900">{centre.nom}</h1>
                            <p className="text-sm text-gray-500 mt-1">{centre.type}</p>
                        </div>
                        <div className="flex flex-col sm:flex-row gap-3 w-full sm:w-auto">
                            <Link 
                                href={route('centre-sante.index')} 
                                className="flex items-center justify-center px-4 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors"
                            >
                                <FiArrowLeft className="mr-2" />
                                Retour à la liste
                            </Link>
                            <Link 
                                href={route('centre-sante.edit', centre.id)}
                                className="flex items-center justify-center px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
                            >
                                <FiEdit className="mr-2" />
                                Modifier
                            </Link>
                        </div>
                    </div>

                    <div className="bg-white shadow rounded-lg overflow-hidden">
                        {/* En-tête avec image */}
                        {centre.image && (
                            <div className="h-48 bg-gray-100 overflow-hidden">
                                <img 
                                    src={`/storage/${centre.image}`} 
                                    alt={centre.nom}
                                    className="w-full h-full object-cover"
                                />
                            </div>
                        )}

                        <div className="p-6">
                            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                                {/* Section Informations principales */}
                                <div className="space-y-6">
                                    <div>
                                        <h2 className="text-lg font-semibold text-gray-900 mb-4 pb-2 border-b border-gray-200">
                                            Informations du centre
                                        </h2>
                                        <div className="space-y-4">
                                            <div>
                                                <h3 className="text-sm font-medium text-gray-500">Adresse</h3>
                                                <p className="mt-1 text-gray-900">{centre.adresse}</p>
                                            </div>

                                            <div>
                                                <h3 className="text-sm font-medium text-gray-500">Statut</h3>
                                                <p className="mt-1">
                                                    <span className={`px-2 py-1 text-xs rounded-full ${
                                                        centre.disponibilite 
                                                            ? 'bg-green-100 text-green-800' 
                                                            : 'bg-red-100 text-red-800'
                                                    }`}>
                                                        {centre.disponibilite ? 'Disponible' : 'Indisponible'}
                                                    </span>
                                                </p>
                                            </div>

                                            {centre.coordonnees && (
                                                <div>
                                                    <h3 className="text-sm font-medium text-gray-500">Localisation</h3>
                                                    <div className="mt-1 space-y-1">
                                                        <p className="text-gray-900">
                                                            <span className="font-medium">Latitude:</span> {centre.coordonnees.latitude}
                                                        </p>
                                                        <p className="text-gray-900">
                                                            <span className="font-medium">Longitude:</span> {centre.coordonnees.longitude}
                                                        </p>
                                                        <a 
                                                            href={`https://www.google.com/maps?q=${centre.coordonnees.latitude},${centre.coordonnees.longitude}`}
                                                            target="_blank"
                                                            rel="noopener noreferrer"
                                                            className="inline-flex items-center text-blue-600 hover:text-blue-800 hover:underline"
                                                        >
                                                            <FiMapPin className="mr-1" />
                                                            Voir sur la carte
                                                        </a>
                                                    </div>
                                                </div>
                                            )}
                                        </div>
                                    </div>
                                </div>

                                {/* Section Métadonnées */}
                                <div className="space-y-6">
                                    <div>
                                        <h2 className="text-lg font-semibold text-gray-900 mb-4 pb-2 border-b border-gray-200">
                                            Historique
                                        </h2>
                                        <div className="space-y-4">
                                            <div className="flex items-start">
                                                <FiCalendar className="flex-shrink-0 mt-1 mr-3 text-gray-400" />
                                                <div>
                                                    <h3 className="text-sm font-medium text-gray-500">Date de création</h3>
                                                    <p className="mt-1 text-gray-900">
                                                        {new Date(centre.created_at).toLocaleDateString('fr-FR', {
                                                            weekday: 'long',
                                                            year: 'numeric',
                                                            month: 'long',
                                                            day: 'numeric'
                                                        })}
                                                    </p>
                                                </div>
                                            </div>

                                            <div className="flex items-start">
                                                <FiClock className="flex-shrink-0 mt-1 mr-3 text-gray-400" />
                                                <div>
                                                    <h3 className="text-sm font-medium text-gray-500">Dernière modification</h3>
                                                    <p className="mt-1 text-gray-900">
                                                        {new Date(centre.updated_at).toLocaleDateString('fr-FR', {
                                                            weekday: 'long',
                                                            year: 'numeric',
                                                            month: 'long',
                                                            day: 'numeric'
                                                        })}
                                                    </p>
                                                    <p className="text-xs text-gray-500 mt-1">
                                                        à {new Date(centre.updated_at).toLocaleTimeString('fr-FR')}
                                                    </p>
                                                </div>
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