import { Head, Link } from '@inertiajs/react';
import { PageProps } from '@/types';
import AppLayout from '@/layouts/app-layout';

export default function Index({ auth, ordonnances }: PageProps & { ordonnances: any[] }) {
    return (
        <AppLayout
            user={auth.user}
            header={<h2 className="font-semibold text-xl text-gray-800 leading-tight">Liste des Ordonnances</h2>}
        >
            <Head title="Ordonnances" />

            <div className="py-12">
                <div className="max-w-7xl mx-auto sm:px-6 lg:px-8">
                    <div className="bg-white overflow-hidden shadow-sm sm:rounded-lg">
                        <div className="p-6 bg-white border-b border-gray-200">
                            <div className="flex justify-between mb-6">
                                <h3 className="text-lg font-medium">Ordonnances</h3>
                                <Link
                                    href={route('ordonnances.create')}
                                    className="px-4 py-2 bg-blue-500 text-white rounded-md hover:bg-blue-600"
                                >
                                    Créer une ordonnance
                                </Link>
                            </div>

                            <div className="overflow-x-auto">
                                <table className="min-w-full divide-y divide-gray-200">
                                    <thead className="bg-gray-50">
                                        <tr>
                                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Patient</th>
                                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Médecin</th>
                                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Renouvelable</th>
                                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Date</th>
                                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
                                        </tr>
                                    </thead>
                                    <tbody className="bg-white divide-y divide-gray-200">
                                        {ordonnances.map((ordonnance) => (
                                            <tr key={ordonnance.id}>
                                                <td className="px-6 py-4 whitespace-nowrap">
                {ordonnance.consultation?.patient?.user?.name ?? 'N/A'}
            </td>
            <td className="px-6 py-4 whitespace-nowrap">
            {ordonnance.consultation.professionnel_sante?.user?.name || 
            ordonnance.consultation.professionnelSante?.user?.name || 
            'Nom non disponible'}
</td>
                                                <td className="px-6 py-4 whitespace-nowrap">
                                                    {ordonnance.renouvelable ? 'Oui' : 'Non'}
                                                </td>
                                                <td className="px-6 py-4 whitespace-nowrap">
                                                    {new Date(ordonnance.created_at).toLocaleDateString()}
                                                </td>
                                                <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                                                    <Link
                                                        href={route('ordonnances.show', ordonnance.id)}
                                                        className="text-blue-600 hover:text-blue-900 mr-3"
                                                    >
                                                        Voir
                                                    </Link>
                                                    <Link
                                                        href={route('ordonnances.edit', ordonnance.id)}
                                                        className="text-indigo-600 hover:text-indigo-900 mr-3"
                                                    >
                                                        Modifier
                                                    </Link>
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
        </AppLayout>
    );
}