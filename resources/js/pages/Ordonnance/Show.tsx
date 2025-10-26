import { Head } from '@inertiajs/react';
import { PageProps } from '@/types';
import AppLayout from '@/layouts/app-layout';

export default function Show({ auth, ordonnance }: PageProps & { ordonnance: any }) {
    return (
        <AppLayout
            user={auth.user}
            header={<h2 className="font-semibold text-xl text-gray-800 leading-tight">Détails de l'ordonnance</h2>}
        >
            <Head title={`Ordonnance #${ordonnance.id}`} />

            <div className="py-12">
                <div className="max-w-7xl mx-auto sm:px-6 lg:px-8">
                    <div className="bg-white overflow-hidden shadow-sm sm:rounded-lg">
                        <div className="p-6 bg-white border-b border-gray-200">
                            <div className="mb-6">
                                <h3 className="text-lg font-medium">Informations générales</h3>
                                <div className="mt-4 grid grid-cols-1 md:grid-cols-2 gap-4">
                                    <div>
                                        <p className="text-sm text-gray-500">Patient</p>
                                        <p>{ordonnance.consultation?.patient?.user?.name ?? 'N/A'}</p>
                                    </div>
                                    <div>
    <p className="text-sm text-gray-500">Médecin</p>
    <p>{ordonnance.consultation.professionnel_sante?.user?.name || 
            ordonnance.consultation.professionnelSante?.user?.name || 
            'Nom non disponible'}</p>
</div>
                                    <div>
                                        <p className="text-sm text-gray-500">Date</p>
                                        <p>{new Date(ordonnance.created_at).toLocaleDateString()}</p>
                                    </div>
                                    <div>
                                        <p className="text-sm text-gray-500">Renouvelable</p>
                                        <p>{ordonnance.renouvelable ? 'Oui' : 'Non'}</p>
                                    </div>
                                </div>
                            </div>

                            <div className="mt-8">
                                <h3 className="text-lg font-medium">Médicaments prescrits</h3>
                                
                                <div className="mt-4">
                                    <table className="min-w-full divide-y divide-gray-200">
                                        <thead className="bg-gray-50">
                                            <tr>
                                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Médicament</th>
                                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Dosage</th>
                                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Posologie</th>
                                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Durée</th>
                                            </tr>
                                        </thead>
                                        <tbody className="bg-white divide-y divide-gray-200">
                                            {ordonnance.medicaments.map((medicament: any) => (
                                                 <tr key={medicament.id}>
                                                    
                                                 <td className="px-6 py-4 whitespace-nowrap">{medicament.nom}</td>
                                                 <td className="px-6 py-4 whitespace-nowrap">{medicament.dosage}</td>
                                                 <td className="px-6 py-4 whitespace-nowrap">
                                                     {medicament.pivot?.posologie || 'Non spécifié'}
                                                 </td>
                                                 <td className="px-6 py-4 whitespace-nowrap">
                                                     {medicament.pivot?.duree || 'Non spécifié'}
                                                 </td>
                                             </tr>
                                            ))}
                                        </tbody>
                                    </table>
                                </div>
                                
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </AppLayout>
    );
}