import React from 'react';
import { Head, Link, useForm } from '@inertiajs/react';
import AppLayout from '@/layouts/app-layout';
import { motion } from 'framer-motion';
import { FiSave, FiX, FiDollarSign, FiCalendar } from 'react-icons/fi';

interface Props {
    patients: Array<{
        id: number;
        user?: { // Rend user optionnel
            name: string;
        };
    }>;
    consultations: Array<{
        id: number;
        date: string;
        patient_name: string;
    }>;
}

const Create: React.FC<Props> = ({ patients, consultations }) => {
    const { data, setData, post, processing, errors } = useForm({
        patient_id: '',
        consultation_id: null,
        datePaiement: new Date().toISOString().split('T')[0],
        montantPaye: 0,
        indicateurPayement: false
    });

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        post(route('fiche-paiement.store'));
    };

    return (
        <AppLayout>
            <Head title="Créer une fiche de paiement" />
            
            <div className="py-8 px-4 sm:px-6 lg:px-8">
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="max-w-3xl mx-auto"
                >
                    <div className="flex justify-between items-center mb-8">
                        <div>
                            <Link 
                                href={route('fiche-paiement.index')} 
                                className="flex items-center text-blue-600 hover:text-blue-800 mb-2"
                            >
                                <FiX className="mr-2" />
                                Retour
                            </Link>
                            <h1 className="text-3xl font-bold text-gray-900">Nouvelle Fiche de Paiement</h1>
                        </div>
                    </div>

                    <motion.div
                        initial={{ y: 20, opacity: 0 }}
                        animate={{ y: 0, opacity: 1 }}
                        className="bg-white shadow-sm rounded-lg overflow-hidden border border-gray-200"
                    >
                        <form onSubmit={handleSubmit}>
                            <div className="p-6 space-y-6">
                                {/* Patient Selection */}
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-2">
                                        Patient *
                                    </label>
                                    <select
                                        value={data.patient_id}
                                        onChange={(e) => setData('patient_id', e.target.value)}
                                        className={`mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 sm:text-sm ${
                                            errors.patient_id ? 'border-red-500' : ''
                                        }`}
                                        required
                                    >
                                        <option value="">Sélectionnez un patient</option>
                                        {patients.map((patient) => (
                                            <option key={patient.id} value={patient.id}>
                                                {patient.user?.name || 'Nom non disponible'}
                                            </option>
                                        ))}
                                    </select>
                                    {errors.patient_id && (
                                        <p className="mt-1 text-sm text-red-600">{errors.patient_id}</p>
                                    )}
                                </div>

                                {/* Consultation Selection */}
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-2">
                                        Consultation (optionnelle)
                                    </label>
                                    <select
                                        value={data.consultation_id || ''}
                                        onChange={(e) => setData('consultation_id', e.target.value || null)}
                                        className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 sm:text-sm"
                                    >
                                        <option value="">Sélectionnez une consultation</option>
                                        {consultations.map((consultation) => (
                                            <option key={consultation.id} value={consultation.id}>
                                                {new Date(consultation.date).toLocaleDateString()} - {consultation.patient_name}
                                            </option>
                                        ))}
                                    </select>
                                </div>

                                {/* Date */}
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-2 flex items-center">
                                        <FiCalendar className="mr-2" />
                                        Date de paiement *
                                    </label>
                                    <input
                                        type="date"
                                        value={data.datePaiement}
                                        onChange={(e) => setData('datePaiement', e.target.value)}
                                        className={`mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 sm:text-sm ${
                                            errors.datePaiement ? 'border-red-500' : ''
                                        }`}
                                        required
                                    />
                                    {errors.datePaiement && (
                                        <p className="mt-1 text-sm text-red-600">{errors.datePaiement}</p>
                                    )}
                                </div>

                                {/* Amount */}
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-2 flex items-center">
                                        <FiDollarSign className="mr-2" />
                                        Montant payé *
                                    </label>
                                    <input
                                        type="number"
                                        min="0"
                                        step="0.01"
                                        value={data.montantPaye}
                                        onChange={(e) => setData('montantPaye', parseFloat(e.target.value))}
                                        className={`mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 sm:text-sm ${
                                            errors.montantPaye ? 'border-red-500' : ''
                                        }`}
                                        required
                                    />
                                    {errors.montantPaye && (
                                        <p className="mt-1 text-sm text-red-600">{errors.montantPaye}</p>
                                    )}
                                </div>

                                {/* Payment Status */}
                                <div className="flex items-center">
                                    <input
                                        id="indicateurPayement"
                                        type="checkbox"
                                        checked={data.indicateurPayement}
                                        onChange={(e) => setData('indicateurPayement', e.target.checked)}
                                        className="h-4 w-4 rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                                    />
                                    <label htmlFor="indicateurPayement" className="ml-2 block text-sm text-gray-700">
                                        Paiement effectué
                                    </label>
                                </div>
                            </div>

                            {/* Form Footer */}
                            <div className="flex items-center justify-end gap-4 bg-gray-50 px-6 py-4 border-t border-gray-200">
                                <Link 
                                    href={route('fiche-paiement.index')} 
                                    className="inline-flex items-center px-4 py-2 border border-gray-300 text-sm font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50"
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
                                    {processing ? 'Enregistrement...' : 'Enregistrer'}
                                </button>
                            </div>
                        </form>
                    </motion.div>
                </motion.div>
            </div>
        </AppLayout>
    );
};

export default Create;