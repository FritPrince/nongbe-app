import React from 'react';
import { Head, Link, useForm } from '@inertiajs/react';
import AppLayout from '@/layouts/app-layout';
import { motion } from 'framer-motion';

interface CentreSante {
    id: number;
    nom: string;
}

interface ProfessionnelSante {
    id: number;
    centre_sante_id: string;
    specialite: string;
    numeroLicence: string;
    disponibilite: boolean;
    user: {
        name: string;
        email: string;
        adresse: string;
        dateNaissance: string;
        sexe: string;
    };
}

interface Props {
    centres: CentreSante[];
    professionnel: ProfessionnelSante;
}

const Edit: React.FC<Props> = ({ centres, professionnel }) => {
    const { data, setData, put, processing, errors } = useForm({
        // Champs utilisateur
        name: professionnel.user.name,
        email: professionnel.user.email,
        password: '',
        password_confirmation: '',
        adresse: professionnel.user.adresse || '',
        dateNaissance: professionnel.user.dateNaissance || '',
        sexe: professionnel.user.sexe || '',
        
        // Champs professionnel
        centre_sante_id: professionnel.centre_sante_id || '',
        specialite: professionnel.specialite,
        numeroLicence: professionnel.numeroLicence,
        disponibilite: professionnel.disponibilite,
    })

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        put(route('professionnel-sante.update', professionnel.id));
    };

    return (
        <AppLayout>
            <Head title={`Modifier ${professionnel.name}`} />
            
            <div className="py-8 px-4 sm:px-6 lg:px-8">
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="max-w-3xl mx-auto"
                >
                    <div className="flex justify-between items-center mb-8">
                        <h1 className="text-2xl font-bold text-gray-900">Modifier Professionnel de Santé</h1>
                        <Link 
                            href={route('professionnel-sante.index')} 
                            className="px-4 py-2 text-sm bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors"
                        >
                            Annuler
                        </Link>
                    </div>

                    <div className="bg-white shadow rounded-lg overflow-hidden">
                        <form onSubmit={handleSubmit} className="p-6 space-y-6">
                            <div className="border-b border-gray-200 pb-6">
                                <h2 className="text-lg font-medium text-gray-900 mb-4">Informations personnelles</h2>
                                <div className="grid grid-cols-1 gap-6">
                                    <div>
                                        <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-1">
                                            Nom complet *
                                        </label>
                                        <input
                                            id="name"
                                            type="text"
                                            value={data.name}
                                            onChange={(e) => setData('name', e.target.value)}
                                            className="block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500"
                                            required
                                        />
                                        {errors.name && <p className="mt-1 text-sm text-red-600">{errors.name}</p>}
                                    </div>

                                    <div>
                                        <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1">
                                            Email *
                                        </label>
                                        <input
                                            id="email"
                                            type="email"
                                            value={data.email}
                                            onChange={(e) => setData('email', e.target.value)}
                                            className="block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500"
                                            required
                                        />
                                        {errors.email && <p className="mt-1 text-sm text-red-600">{errors.email}</p>}
                                    </div>

                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                        <div>
                                            <label htmlFor="password" className="block text-sm font-medium text-gray-700 mb-1">
                                                Nouveau mot de passe
                                            </label>
                                            <input
                                                id="password"
                                                type="password"
                                                value={data.password}
                                                onChange={(e) => setData('password', e.target.value)}
                                                className="block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500"
                                            />
                                            {errors.password && <p className="mt-1 text-sm text-red-600">{errors.password}</p>}
                                        </div>
                                        <div>
                                            <label htmlFor="password_confirmation" className="block text-sm font-medium text-gray-700 mb-1">
                                                Confirmer le mot de passe
                                            </label>
                                            <input
                                                id="password_confirmation"
                                                type="password"
                                                value={data.password_confirmation}
                                                onChange={(e) => setData('password_confirmation', e.target.value)}
                                                className="block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500"
                                            />
                                        </div>
                                    </div>

                                    <div>
                                        <label htmlFor="adresse" className="block text-sm font-medium text-gray-700 mb-1">
                                            Adresse
                                        </label>
                                        <input
                                            id="adresse"
                                            type="text"
                                            value={data.adresse}
                                            onChange={(e) => setData('adresse', e.target.value)}
                                            className="block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500"
                                        />
                                        {errors.adresse && <p className="mt-1 text-sm text-red-600">{errors.adresse}</p>}
                                    </div>

                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                        <div>
                                            <label htmlFor="dateNaissance" className="block text-sm font-medium text-gray-700 mb-1">
                                                Date de naissance
                                            </label>
                                            <input
                                                id="dateNaissance"
                                                type="date"
                                                value={data.dateNaissance}
                                                onChange={(e) => setData('dateNaissance', e.target.value)}
                                                className="block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500"
                                            />
                                            {errors.dateNaissance && <p className="mt-1 text-sm text-red-600">{errors.dateNaissance}</p>}
                                        </div>
                                        <div>
                                            <label htmlFor="sexe" className="block text-sm font-medium text-gray-700 mb-1">
                                                Sexe
                                            </label>
                                            <select
                                                id="sexe"
                                                value={data.sexe}
                                                onChange={(e) => setData('sexe', e.target.value)}
                                                className="block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500"
                                            >
                                                <option value="">Sélectionnez...</option>
                                                <option value="M">Masculin</option>
                                                <option value="F">Féminin</option>
                                                <option value="Autre">Autre</option>
                                            </select>
                                            {errors.sexe && <p className="mt-1 text-sm text-red-600">{errors.sexe}</p>}
                                        </div>
                                    </div>
                                </div>
                            </div>

                            <div className="border-b border-gray-200 pb-6">
                                <h2 className="text-lg font-medium text-gray-900 mb-4">Informations professionnelles</h2>
                                <div className="grid grid-cols-1 gap-6">
                                    <div>
                                        <label htmlFor="centre_sante_id" className="block text-sm font-medium text-gray-700 mb-1">
                                            Centre de santé
                                        </label>
                                        <select
                                            id="centre_sante_id"
                                            value={data.centre_sante_id}
                                            onChange={(e) => setData('centre_sante_id', e.target.value)}
                                            className="block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500"
                                        >
                                            <option value="">Non affecté</option>
                                            {centres.map((centre) => (
                                                <option key={centre.id} value={centre.id}>
                                                    {centre.nom}
                                                </option>
                                            ))}
                                        </select>
                                        {errors.centre_sante_id && <p className="mt-1 text-sm text-red-600">{errors.centre_sante_id}</p>}
                                    </div>

                                    <div>
                                        <label htmlFor="specialite" className="block text-sm font-medium text-gray-700 mb-1">
                                            Spécialité *
                                        </label>
                                        <input
                                            id="specialite"
                                            type="text"
                                            value={data.specialite}
                                            onChange={(e) => setData('specialite', e.target.value)}
                                            className="block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500"
                                            required
                                        />
                                        {errors.specialite && <p className="mt-1 text-sm text-red-600">{errors.specialite}</p>}
                                    </div>

                                    <div>
                                        <label htmlFor="numeroLicence" className="block text-sm font-medium text-gray-700 mb-1">
                                            Numéro de licence *
                                        </label>
                                        <input
                                            id="numeroLicence"
                                            type="text"
                                            value={data.numeroLicence}
                                            onChange={(e) => setData('numeroLicence', e.target.value)}
                                            className="block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500"
                                            required
                                        />
                                        {errors.numeroLicence && <p className="mt-1 text-sm text-red-600">{errors.numeroLicence}</p>}
                                    </div>

                                    <div className="flex items-center">
                                        <input
                                            id="disponibilite"
                                            type="checkbox"
                                            checked={data.disponibilite}
                                            onChange={(e) => setData('disponibilite', e.target.checked)}
                                            className="h-4 w-4 rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                                        />
                                        <label htmlFor="disponibilite" className="ml-2 block text-sm text-gray-700">
                                            Disponible immédiatement
                                        </label>
                                    </div>
                                </div>
                            </div>

                            <div className="flex justify-end pt-4">
                                <button
                                    type="submit"
                                    disabled={processing}
                                    className="px-6 py-2 bg-blue-600 text-white rounded-lg shadow hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 disabled:opacity-50 transition-colors"
                                >
                                    {processing ? 'Mise à jour en cours...' : 'Mettre à jour'}
                                </button>
                            </div>
                        </form>
                    </div>
                </motion.div>
            </div>
        </AppLayout>
    );
};

export default Edit;