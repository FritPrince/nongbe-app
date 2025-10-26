import React, { useState, useRef, useEffect } from 'react';
import { Head, Link, useForm } from '@inertiajs/react';
import AppLayout from '@/layouts/app-layout';
import { motion } from 'framer-motion';
import { FiMapPin, FiUpload, FiCrosshair } from 'react-icons/fi';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';

// Configuration du marqueur Leaflet (corrige le problème d'icône)
const DefaultIcon = L.icon({
  iconUrl: 'https://unpkg.com/leaflet@1.7.1/dist/images/marker-icon.png',
  iconRetinaUrl: 'https://unpkg.com/leaflet@1.7.1/dist/images/marker-icon-2x.png',
  shadowUrl: 'https://unpkg.com/leaflet@1.7.1/dist/images/marker-shadow.png',
  iconSize: [25, 41],
  iconAnchor: [12, 41],
  popupAnchor: [1, -34],
  shadowSize: [41, 41]
});
L.Marker.prototype.options.icon = DefaultIcon;

const Create: React.FC = () => {
  const { data, setData, post, processing, errors } = useForm({
    nom: '',
    adresse: '',
    type: '',
    disponibilite: true,
    image: null as File | null,
    latitude: '',
    longitude: '',
  });

  const [map, setMap] = useState<L.Map | null>(null);
  const [marker, setMarker] = useState<L.Marker | null>(null);
  const mapRef = useRef<HTMLDivElement>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setData('image', e.target.files[0]);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    post(route('centre-sante.store'), {
      forceFormData: true,
    });
  };

  // Initialisation de la carte Leaflet
  useEffect(() => {
    if (mapRef.current && !map) {
      const initialMap = L.map(mapRef.current).setView([4.051056, 9.767869], 12); // Coordonnées par défaut (Cameroun)
      
      L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
        attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
      }).addTo(initialMap);

      const initialMarker = L.marker([4.051056, 9.767869], {
        draggable: true
      }).addTo(initialMap);

      initialMarker.on('dragend', (e) => {
        const position = e.target.getLatLng();
        setData({
          ...data,
          latitude: position.lat.toString(),
          longitude: position.lng.toString(),
        });
      });

      initialMap.on('click', (e) => {
        initialMarker.setLatLng(e.latlng);
        setData({
          ...data,
          latitude: e.latlng.lat.toString(),
          longitude: e.latlng.lng.toString(),
        });
      });

      setMap(initialMap);
      setMarker(initialMarker);
    }
  }, [map]);

  const handleLocateMe = () => {
    if (navigator.geolocation && map) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          const pos = {
            lat: position.coords.latitude,
            lng: position.coords.longitude,
          };

          setData({
            ...data,
            latitude: pos.lat.toString(),
            longitude: pos.lng.toString(),
          });

          if (marker) {
            marker.setLatLng([pos.lat, pos.lng]);
            map.setView([pos.lat, pos.lng], 15);
          }
        },
        () => {
          alert("Impossible d'obtenir votre position");
        },
        { enableHighAccuracy: true }
      );
    } else {
      alert("La géolocalisation n'est pas supportée par votre navigateur");
    }
  };

  // Mise à jour de la position si les coordonnées changent manuellement
  useEffect(() => {
    if (marker && data.latitude && data.longitude) {
      const lat = parseFloat(data.latitude);
      const lng = parseFloat(data.longitude);
      if (!isNaN(lat) && !isNaN(lng)) {
        marker.setLatLng([lat, lng]);
        if (map) {
          map.setView([lat, lng], map.getZoom());
        }
      }
    }
  }, [data.latitude, data.longitude]);

  // Ajoutez cette fonction
const searchAddress = async (address: string) => {
  try {
    const response = await fetch(
      `https://nominatim.openstreetmap.org/search?format=json&q=${encodeURIComponent(address)}`,
      {
        headers: {
          'User-Agent': 'MyHealthApp/1.0 (email@example.com)',
          'Accept-Language': 'fr',
        },
      }
    );
    const results = await response.json();
    console.log("Résultats géocodage:", results);

    if (results.length === 0) {
      alert("Adresse introuvable. Veuillez essayer une autre formulation.");
      return;
    }

    const firstResult = results[0];
    const lat = parseFloat(firstResult.lat);
    const lon = parseFloat(firstResult.lon);

    setData({
      ...data,
      latitude: lat.toString(),
      longitude: lon.toString(),
      adresse: firstResult.display_name
    });

    if (marker && map) {
      marker.setLatLng([lat, lon]);
      map.setView([lat, lon], 15);
    }
  } catch (error) {
    console.error("Erreur de géocodage:", error);
    alert("Une erreur est survenue lors de la recherche d'adresse.");
  }
};


// Appelez cette fonction quand l'adresse change (avec un délai pour éviter trop de requêtes)
useEffect(() => {
  const timer = setTimeout(() => {
    if (data.adresse.length > 3) {
      searchAddress(data.adresse);
    }
  }, 1000);

  return () => clearTimeout(timer);
}, [data.adresse]);

  return (
    <AppLayout>
      <Head title="Créer un Centre de Santé" />
      
      <div className="py-8 px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="max-w-4xl mx-auto"
        >
          <div className="flex justify-between items-center mb-8">
            <h1 className="text-2xl font-bold text-gray-900">Nouveau Centre de Santé</h1>
            <Link 
              href={route('centre-sante.index')} 
              className="px-4 py-2 text-sm bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors"
            >
              Annuler
            </Link>
          </div>

          <div className="bg-white shadow rounded-lg overflow-hidden">
            <form onSubmit={handleSubmit} className="p-6 space-y-6">
              {/* Section Informations de base */}
              <div className="border-b border-gray-200 pb-6">
                <h2 className="text-lg font-medium text-gray-900 mb-4">Informations de base</h2>
                <div className="grid grid-cols-1 gap-4">
                  <div>
                    <label htmlFor="nom" className="block text-sm font-medium text-gray-700 mb-1">
                      Nom du centre *
                    </label>
                    <input
                      id="nom"
                      type="text"
                      value={data.nom}
                      onChange={(e) => setData('nom', e.target.value)}
                      className="block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500"
                      required
                    />
                    {errors.nom && <p className="mt-1 text-sm text-red-600">{errors.nom}</p>}
                  </div>

                  <div>
                    <label htmlFor="type" className="block text-sm font-medium text-gray-700 mb-1">
                      Type de centre *
                    </label>
                    <select
                      id="type"
                      value={data.type}
                      onChange={(e) => setData('type', e.target.value)}
                      className="block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500"
                      required
                    >
                      <option value="">Sélectionnez un type</option>
                      <option value="Hôpital">Hôpital</option>
                      <option value="Clinique">Clinique</option>
                      <option value="Dispensaire">Dispensaire</option>
                      <option value="Centre de santé">Centre de santé</option>
                    </select>
                    {errors.type && <p className="mt-1 text-sm text-red-600">{errors.type}</p>}
                  </div>
                </div>
              </div>

              {/* Section Localisation */}
              <div className="border-b border-gray-200 pb-6">
                <h2 className="text-lg font-medium text-gray-900 mb-4">
                  <FiMapPin className="inline mr-2" />
                  Localisation géographique
                </h2>

                <div className="mb-4">
                  <label htmlFor="adresse" className="block text-sm font-medium text-gray-700 mb-1">
                    Adresse complète *
                  </label>
                  <input
                    id="adresse"
                    type="text"
                    value={data.adresse}
                    onChange={(e) => setData('adresse', e.target.value)}
                    className="block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500"
                    required
                  />
                  {errors.adresse && <p className="mt-1 text-sm text-red-600">{errors.adresse}</p>}
                </div>

                <div className="flex gap-2 mt-2">
  <button
    type="button"
    onClick={() => searchAddress(data.adresse)}
    className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 transition"
  >
    Rechercher l'adresse
  </button>
</div>


                <div className="mb-4">
                  <div className="flex justify-between items-center mb-2">
                    <label className="block text-sm font-medium text-gray-700">
                      Position sur la carte *
                    </label>
                    <button
                      type="button"
                      onClick={handleLocateMe}
                      className="flex items-center text-sm text-blue-600 hover:text-blue-800"
                    >
                      <FiCrosshair className="mr-1" />
                      Me localiser
                    </button>
                  </div>
                  
                  <div 
                    ref={mapRef} 
                    className="w-full h-64 rounded-md border border-gray-300 overflow-hidden z-0"
                  />
                </div>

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
                      onChange={(e) => setData('latitude', e.target.value)}
                      className="block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500"
                      required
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
                      onChange={(e) => setData('longitude', e.target.value)}
                      className="block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500"
                      required
                    />
                    {errors.longitude && <p className="mt-1 text-sm text-red-600">{errors.longitude}</p>}
                  </div>
                </div>
              </div>

              {/* Section Image */}
              <div className="border-b border-gray-200 pb-6">
                <h2 className="text-lg font-medium text-gray-900 mb-4">Image du centre</h2>
                <div>
                  <label htmlFor="image" className="block text-sm font-medium text-gray-700 mb-1">
                    Photo du centre
                  </label>
                  <div className="mt-1 flex items-center">
                    <label
                      htmlFor="image"
                      className="cursor-pointer flex flex-col items-center px-4 py-6 bg-white rounded-md border-2 border-dashed border-gray-300 hover:border-blue-500 transition-colors"
                    >
                      <FiUpload className="text-gray-400 text-xl mb-2" />
                      <span className="text-sm text-gray-600">
                        {data.image ? data.image.name : 'Cliquez pour téléverser une image'}
                      </span>
                      <span className="text-xs text-gray-500 mt-1">JPEG, PNG (Max. 2MB)</span>
                      <input
                        id="image"
                        name="image"
                        type="file"
                        accept="image/jpeg,image/png"
                        onChange={handleFileChange}
                        className="sr-only"
                      />
                    </label>
                  </div>
                  {errors.image && <p className="mt-1 text-sm text-red-600">{errors.image}</p>}
                </div>
              </div>

              {/* Section Disponibilité */}
              <div className="flex items-center">
                <input
                  id="disponibilite"
                  type="checkbox"
                  checked={data.disponibilite}
                  onChange={(e) => setData('disponibilite', e.target.checked)}
                  className="h-4 w-4 rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                />
                <label htmlFor="disponibilite" className="ml-2 block text-sm text-gray-700">
                  Centre actuellement disponible
                </label>
              </div>

              {/* Bouton de soumission */}
              <div className="flex justify-end pt-4">
                <button
                  type="submit"
                  disabled={processing}
                  className="px-6 py-2 bg-blue-600 text-white rounded-lg shadow hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 disabled:opacity-50 transition-colors"
                >
                  {processing ? 'Création en cours...' : 'Créer le centre'}
                </button>
              </div>
            </form>
          </div>
        </motion.div>
      </div>
    </AppLayout>
  );
};

export default Create;