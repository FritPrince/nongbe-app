import React, { useState } from 'react';
import { Head, Link } from '@inertiajs/react';
import AppLayout from '@/layouts/app-layout';
import { motion, AnimatePresence } from 'framer-motion';
import { FiPlus, FiEye, FiEdit, FiMapPin, FiImage, FiSearch, FiPhone, FiClock } from 'react-icons/fi';
import { FaClinicMedical, FaHospital, FaHospitalAlt } from 'react-icons/fa';

interface CentreSante {
    id: number;
    nom: string;
    adresse: string;
    type: string;
    disponibilite: boolean;
    image: string | null;
    latitude: number;
    longitude: number;
    horaires?: string;
    telephone?: string;
}

interface Props {
    centres: CentreSante[];
}

const Index: React.FC<Props> = ({ centres }) => {
    const [searchTerm, setSearchTerm] = useState('');
    const [selectedType, setSelectedType] = useState<string>('all');

    const filteredCentres = centres.filter(centre => {
        const matchesSearch = centre.nom.toLowerCase().includes(searchTerm.toLowerCase()) || 
                            centre.adresse.toLowerCase().includes(searchTerm.toLowerCase());
        const matchesType = selectedType === 'all' || centre.type === selectedType;
        return matchesSearch && matchesType;
    });

    const getTypeIcon = (type: string) => {
    switch(type) {
        case 'clinique': return <FaClinicMedical className="text-blue-500" />;
        case 'hopital': return <FaHospital className="text-red-500" />;
        default: return <FaHospitalAlt className="text-green-500" />;
    }
};

    return (
        <AppLayout>
            <Head title="Centres de Santé" />
            
            <div className="py-8 px-4 sm:px-6 lg:px-8">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5 }}
                    className="max-w-7xl mx-auto"
                >
                    <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
                        <div>
                            <h1 className="text-3xl font-bold text-gray-900">Centres de Santé</h1>
                            <p className="text-gray-500 mt-2">Trouvez et gérez les centres de santé partenaires</p>
                        </div>
                        <Link 
                            href={route('centre-sante.create')} 
                            className="flex items-center px-6 py-3 bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-xl hover:from-blue-700 hover:to-indigo-700 transition-all shadow-lg hover:shadow-xl"
                        >
                            <FiPlus className="mr-2" />
                            Ajouter un Centre
                        </Link>
                    </div>

                    {/* Filtres et recherche */}
                    <div className="bg-white rounded-xl shadow-sm p-6 mb-8">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div className="relative">
                                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                    <FiSearch className="text-gray-400" />
                                </div>
                                <input
                                    type="text"
                                    className="block w-full pl-10 pr-3 py-3 border border-gray-300 rounded-xl bg-gray-50 focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                                    placeholder="Rechercher par nom ou adresse..."
                                    value={searchTerm}
                                    onChange={(e) => setSearchTerm(e.target.value)}
                                />
                            </div>
                            <div>
                                <select
                                    className="block w-full px-4 py-3 border border-gray-300 rounded-xl bg-gray-50 focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                                    value={selectedType}
                                    onChange={(e) => setSelectedType(e.target.value)}
                                >
                                    <option value="all">Tous les types</option>
                                    <option value="clinique">Clinique</option>
                                    <option value="hopital">Hôpital</option>
                                    <option value="cabinet">Cabinet médical</option>
                                </select>
                            </div>
                        </div>
                    </div>

                    {/* Liste des centres */}
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        <AnimatePresence>
                            {filteredCentres.length > 0 ? (
                                filteredCentres.map((centre) => (
                                    <motion.div
                                        key={centre.id}
                                        initial={{ opacity: 0, y: 20 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        exit={{ opacity: 0, scale: 0.9 }}
                                        transition={{ duration: 0.3 }}
                                        whileHover={{ y: -5 }}
                                        className="bg-white rounded-xl shadow-sm overflow-hidden border border-gray-100 hover:shadow-md transition-all"
                                    >
                                        {centre.image && (
                                            <div className="h-48 bg-gray-100 overflow-hidden relative">
                                                <img 
                                                    src={`/storage/${centre.image}`}
                                                    alt={centre.nom}
                                                    className="w-full h-full object-cover"
                                                />
                                                <div className="absolute top-4 left-4 flex items-center">
                                                    <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                                                        centre.disponibilite 
                                                            ? 'bg-green-100 text-green-800' 
                                                            : 'bg-red-100 text-red-800'
                                                    }`}>
                                                        {centre.disponibilite ? 'Disponible' : 'Indisponible'}
                                                    </span>
                                                </div>
                                            </div>
                                        )}
                                        <div className="p-6">
                                            <div className="flex items-start justify-between mb-3">
                                                <h3 className="text-xl font-bold text-gray-900">{centre.nom}</h3>
                                                <div className="text-2xl">
                                                    {getTypeIcon(centre.type)}
                                                </div>
                                            </div>
                                            
                                            <div className="space-y-3 text-gray-600">
                                                <div className="flex items-center">
                                                    <FiMapPin className="flex-shrink-0 mr-2 text-blue-500" />
                                                    <span>{centre.adresse}</span>
                                                </div>
                                                
                                                {centre.telephone && (
                                                    <div className="flex items-center">
                                                        <FiPhone className="flex-shrink-0 mr-2 text-green-500" />
                                                        <span>{centre.telephone}</span>
                                                    </div>
                                                )}
                                                
                                                {centre.horaires && (
                                                    <div className="flex items-center">
                                                        <FiClock className="flex-shrink-0 mr-2 text-yellow-500" />
                                                        <span>{centre.horaires}</span>
                                                    </div>
                                                )}
                                            </div>

                                            <div className="mt-6 flex justify-between items-center">
                                                <a 
                                                    href={`https://www.google.com/maps?q=${centre.latitude},${centre.longitude}`}
                                                    target="_blank"
                                                    rel="noopener noreferrer"
                                                    className="inline-flex items-center text-sm text-blue-600 hover:text-blue-800"
                                                >
                                                    <FiMapPin className="mr-1" />
                                                    Localisation
                                                </a>
                                                <div className="flex space-x-3">
                                                    <Link 
                                                        href={route('centre-sante.show', centre.id)}
                                                        className="p-2 text-gray-500 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
                                                        title="Voir détails"
                                                    >
                                                        <FiEye />
                                                    </Link>
                                                    <Link 
                                                        href={route('centre-sante.edit', centre.id)}
                                                        className="p-2 text-gray-500 hover:text-green-600 hover:bg-green-50 rounded-lg transition-colors"
                                                        title="Modifier"
                                                    >
                                                        <FiEdit />
                                                    </Link>
                                                </div>
                                            </div>
                                        </div>
                                    </motion.div>
                                ))
                            ) : (
                                <motion.div
                                    initial={{ opacity: 0 }}
                                    animate={{ opacity: 1 }}
                                    className="col-span-full text-center py-12"
                                >
                                    <FiSearch className="mx-auto h-12 w-12 text-gray-400 mb-4" />
                                    <h3 className="text-lg font-medium text-gray-900">Aucun résultat trouvé</h3>
                                    <p className="mt-1 text-gray-500">Essayez de modifier vos critères de recherche</p>
                                </motion.div>
                            )}
                        </AnimatePresence>
                    </div>
                </motion.div>
            </div>
        </AppLayout>
    );
};

export default Index;