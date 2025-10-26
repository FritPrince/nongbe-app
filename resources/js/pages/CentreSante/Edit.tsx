import React from 'react';
import { Head, Link, router, useForm } from '@inertiajs/react';
import AppLayout from '@/layouts/app-layout';
import { motion } from 'framer-motion';
import { FiUpload, FiX } from 'react-icons/fi';

interface CentreSante {
    id: number;
    nom: string;
    adresse: string;
    type: string;
    disponibilite: boolean;
    image: string | null;
    latitude: number;
    longitude: number;
}

interface Props {
    centre: CentreSante;
}

const Edit: React.FC<Props> = ({ centre }) => {
    const { data, setData, put, processing, errors, transform } = useForm({
    nom: centre.nom,
    adresse: centre.adresse,
    type: centre.type,
    disponibilite: centre.disponibilite,
    image: null as File | null,
    latitude: centre.latitude,
    longitude: centre.longitude,
});

transform((data) => ({
    ...data,
    disponibilite: Boolean(data.disponibilite),
    latitude: Number(data.latitude),
    longitude: Number(data.longitude),
}));

const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const formData = new FormData();
    formData.append('nom', data.nom);
    formData.append('adresse', data.adresse);
    formData.append('type', data.type);
    formData.append('disponibilite', data.disponibilite ? '1' : '0');
    formData.append('latitude', data.latitude.toString());
    formData.append('longitude', data.longitude.toString());

    if (data.image instanceof File) {
        formData.append('image', data.image);
    }

    // Très important pour Laravel de comprendre que c'est une requête PUT
    formData.append('_method', 'PUT');

    // Envoie la requête avec post (pas put)
    router.post(route('centre-sante.update', centre.id), formData, {
        forceFormData: true,
        preserveScroll: true,
        onError: (errors) => {
            console.error('Validation errors:', errors);
        },
    });
};


    const [previewImage, setPreviewImage] = React.useState<string | null>(
        centre.image ? `/storage/${centre.image}` : null
    );

    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (file) {
            setData('image', file);
            setPreviewImage(URL.createObjectURL(file));
        }
    };

    const removeImage = () => {
        setData('image', null);
        setPreviewImage(null);
    };

   

    return (
        <AppLayout>
            <Head title={`Modifier ${centre.nom}`} />
            
            <div className="py-8 px-4 sm:px-6 lg:px-8">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="max-w-3xl mx-auto"
                >
                    <div className="flex justify-between items-center mb-8">
                        <div>
                            <h1 className="text-2xl font-bold text-gray-900">Modifier le centre</h1>
                            <p className="text-gray-600 mt-1">Mettez à jour les informations de {centre.nom}</p>
                        </div>
                        <Link 
                            href={route('centre-sante.index')} 
                            className="px-4 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors"
                        >
                            Retour
                        </Link>
                    </div>

                    <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100">
                        <form onSubmit={handleSubmit} className="space-y-6">
                            {/* Champ Image */}
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-2">
                                    Photo du centre
                                </label>
                                <div className="flex items-center gap-4">
                                    <div className="relative">
                                        <div className="w-24 h-24 rounded-lg bg-gray-100 overflow-hidden border border-gray-200">
                                            {previewImage ? (
                                                <img 
                                                    src={previewImage} 
                                                    alt="Preview" 
                                                    className="w-full h-full object-cover"
                                                />
                                            ) : (
                                                <div className="w-full h-full flex items-center justify-center text-gray-400">
                                                    Aucune image
                                                </div>
                                            )}
                                        </div>
                                        {previewImage && (
                                            <button
                                                type="button"
                                                onClick={removeImage}
                                                className="absolute -top-2 -right-2 bg-red-500 text-white p-1 rounded-full shadow-sm hover:bg-red-600 transition-colors"
                                            >
                                                <FiX className="h-3 w-3" />
                                            </button>
                                        )}
                                    </div>
                                    <label className="flex flex-col items-center px-4 py-2 bg-white rounded-lg border border-gray-300 cursor-pointer hover:bg-gray-50">
                                        <FiUpload className="h-4 w-4 text-gray-500 mb-1" />
                                        <span className="text-sm text-gray-700">
                                            {data.image ? 'Changer' : 'Téléverser'}
                                        </span>
                                        <input 
                                            type="file" 
                                            className="hidden" 
                                            accept="image/*"
                                            onChange={handleFileChange}
                                        />
                                    </label>
                                </div>
                                {errors.image && <p className="mt-1 text-sm text-red-600">{errors.image}</p>}
                            </div>

                            {/* Champ Nom */}
                            <div>
                                <label htmlFor="nom" className="block text-sm font-medium text-gray-700 mb-1">
                                    Nom *
                                </label>
                                <input
                                    id="nom"
                                    type="text"
                                    value={data.nom}
                                    onChange={(e) => setData('nom', e.target.value)}
                                    className="w-full rounded-lg border-gray-300 focus:border-blue-500 focus:ring-blue-500"
                                />
                                {errors.nom && <p className="mt-1 text-sm text-red-600">{errors.nom}</p>}
                            </div>

                            {/* Champ Adresse */}
                            <div>
                                <label htmlFor="adresse" className="block text-sm font-medium text-gray-700 mb-1">
                                    Adresse *
                                </label>
                                <input
                                    id="adresse"
                                    type="text"
                                    value={data.adresse}
                                    onChange={(e) => setData('adresse', e.target.value)}
                                    className="w-full rounded-lg border-gray-300 focus:border-blue-500 focus:ring-blue-500"
                                />
                                {errors.adresse && <p className="mt-1 text-sm text-red-600">{errors.adresse}</p>}
                            </div>

                            {/* Champ Type */}
                            <div>
                                <label htmlFor="type" className="block text-sm font-medium text-gray-700 mb-1">
                                    Type *
                                </label>
                                <select
                                    id="type"
                                    value={data.type}
                                    onChange={(e) => setData('type', e.target.value)}
                                    className="w-full rounded-lg border-gray-300 focus:border-blue-500 focus:ring-blue-500"
                                >
                                    <option value="Hôpital">Hôpital</option>
                                    <option value="Clinique">Clinique</option>
                                    <option value="Dispensaire">Dispensaire</option>
                                    <option value="Centre de santé">Centre de santé</option>
                                </select>
                                {errors.type && <p className="mt-1 text-sm text-red-600">{errors.type}</p>}
                            </div>

                            {/* Coordonnées GPS */}
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <div>
                                    <label htmlFor="latitude" className="block text-sm font-medium text-gray-700 mb-1">
                                        Latitude *
                                    </label>
                                    <input
                                        id="latitude"
                                        type="number"
                                        step="0.000001"
                                        value={data.latitude}
                                        onChange={(e) => setData('latitude', parseFloat(e.target.value))}
                                        className="w-full rounded-lg border-gray-300 focus:border-blue-500 focus:ring-blue-500"
                                    />
                                    {errors.latitude && <p className="mt-1 text-sm text-red-600">{errors.latitude}</p>}
                                </div>
                                <div>
                                    <label htmlFor="longitude" className="block text-sm font-medium text-gray-700 mb-1">
                                        Longitude *
                                    </label>
                                    <input
                                        id="longitude"
                                        type="number"
                                        step="0.000001"
                                        value={data.longitude}
                                        onChange={(e) => setData('longitude', parseFloat(e.target.value))}
                                        className="w-full rounded-lg border-gray-300 focus:border-blue-500 focus:ring-blue-500"
                                    />
                                    {errors.longitude && <p className="mt-1 text-sm text-red-600">{errors.longitude}</p>}
                                </div>
                            </div>

                            {/* Champ Disponibilité */}
                            <div className="flex items-center">
                                <input
                                    id="disponibilite"
                                    type="checkbox"
                                    checked={data.disponibilite}
                                    onChange={(e) => setData('disponibilite', e.target.checked)}
                                    className="h-4 w-4 rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                                />
                                <label htmlFor="disponibilite" className="ml-2 text-sm text-gray-700">
                                    Centre actuellement disponible
                                </label>
                            </div>

                            {/* Boutons */}
                            <div className="flex justify-end gap-3 pt-4">
                                <Link
                                    href={route('centre-sante.index')}
                                    className="px-4 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50 transition-colors"
                                >
                                    Annuler
                                </Link>
                                <button
                                    type="submit"
                                    disabled={processing}
                                    className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:opacity-50 transition-colors"
                                >
                                    {processing ? 'Enregistrement...' : 'Enregistrer'}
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