import React from 'react';
import { Head, Link, useForm } from '@inertiajs/react';
import AppLayout from '@/layouts/app-layout';
import { motion } from 'framer-motion';
import { FiSave, FiX, FiUser, FiFileText, FiClipboard } from 'react-icons/fi';

interface Props {
    analysis: {
        id: number;
        patient_id: number;
        description: string;
        resultat: string;
        patient?: {
            user: {
                name: string;
            };
        };
    };
    patients: Array<{
        id: number;
        user: {
            name: string;
        };
        groupeSanguin: string | null;
    }>;
}

const Edit: React.FC<Props> = ({ analysis, patients }) => {
    const { data, setData, put, processing, errors } = useForm({
        patient_id: analysis.patient_id,
        description: analysis.description,
        resultat: analysis.resultat,
    });

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        put(route('analyses.update', analysis.id));
    };

    const currentPatientName = analysis.patient?.user.name || "Patient non trouvé";

    return (
        <AppLayout>
            <Head title={`Modifier l'analyse #${analysis.id}`} />

            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.3 }}
                className="py-8 px-4 sm:px-6 lg:px-8"
            >
                <div className="max-w-4xl mx-auto">
                    {/* Header */}
                    <div className="flex justify-between items-center mb-8">
                        <div>
                            <Link 
                                href={route('analyses.index')} 
                                className="flex items-center text-blue-600 hover:text-blue-800 transition-colors duration-200 mb-2"
                            >
                                <FiX className="mr-2" />
                                Annuler
                            </Link>
                            <h1 className="text-3xl font-bold text-gray-900">
                                Modifier l'analyse #{analysis.id}
                            </h1>
                            <p className="text-sm text-gray-500 mt-1">
                                Patient actuel: {currentPatientName}
                            </p>
                        </div>
                    </div>

                    {/* Form */}
                    <motion.div
                        initial={{ y: 20, opacity: 0 }}
                        animate={{ y: 0, opacity: 1 }}
                        transition={{ delay: 0.1 }}
                        className="bg-white rounded-xl shadow-sm overflow-hidden border border-gray-100"
                    >
                        <form onSubmit={handleSubmit}>
                            <div className="p-6 space-y-6">
                                {/* Patient Selection */}
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-2 flex items-center">
                                        <FiUser className="mr-2 text-blue-500" />
                                        Patient
                                    </label>
                                    <select
                                        value={data.patient_id}
                                        onChange={(e) => setData('patient_id', e.target.value)}
                                        className={`mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 sm:text-sm ${
                                            errors.patient_id ? 'border-red-500' : 'border-gray-300'
                                        }`}
                                    >
                                        <option value="">Sélectionner un patient</option>
                                        {patients.map((patient) => (
                                            <option key={patient.id} value={patient.id}>
                                                {patient.user.name}
                                                {patient.groupeSanguin && ` (${patient.groupeSanguin})`}
                                            </option>
                                        ))}
                                    </select>
                                    {errors.patient_id && (
                                        <p className="mt-1 text-sm text-red-600">{errors.patient_id}</p>
                                    )}
                                </div>

                                {/* Description */}
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-2 flex items-center">
                                        <FiFileText className="mr-2 text-blue-500" />
                                        Description
                                    </label>
                                    <textarea
                                        rows={4}
                                        value={data.description}
                                        onChange={(e) => setData('description', e.target.value)}
                                        className={`mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 sm:text-sm ${
                                            errors.description ? 'border-red-500' : 'border-gray-300'
                                        }`}
                                        placeholder="Décrivez l'analyse effectuée..."
                                    />
                                    {errors.description && (
                                        <p className="mt-1 text-sm text-red-600">{errors.description}</p>
                                    )}
                                </div>

                                {/* Results */}
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-2 flex items-center">
                                        <FiClipboard className="mr-2 text-blue-500" />
                                        Résultats
                                    </label>
                                    <textarea
                                        rows={6}
                                        value={data.resultat}
                                        onChange={(e) => setData('resultat', e.target.value)}
                                        className={`mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 sm:text-sm ${
                                            errors.resultat ? 'border-red-500' : 'border-gray-300'
                                        }`}
                                        placeholder="Entrez les résultats de l'analyse..."
                                    />
                                    {errors.resultat && (
                                        <p className="mt-1 text-sm text-red-600">{errors.resultat}</p>
                                    )}
                                </div>
                            </div>

                            {/* Form Footer */}
                            <div className="flex items-center justify-end gap-4 bg-gray-50 px-6 py-4 border-t border-gray-100">
                                <Link 
                                    href={route('analyses.index')} 
                                    className="inline-flex items-center px-4 py-2 border border-gray-300 text-sm font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
                                >
                                    Annuler
                                </Link>
                                <button
                                    type="submit"
                                    disabled={processing}
                                    className={`inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 ${
                                        processing ? 'opacity-75 cursor-not-allowed' : ''
                                    }`}
                                >
                                    <FiSave className="mr-2" />
                                    {processing ? 'Enregistrement...' : 'Enregistrer les modifications'}
                                </button>
                            </div>
                        </form>
                    </motion.div>
                </div>
            </motion.div>
        </AppLayout>
    );
};

export default Edit;