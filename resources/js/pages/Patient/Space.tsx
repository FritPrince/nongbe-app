import { Link, PageProps, router } from '@inertiajs/react';
import { 
  User, Calendar, FileText, CreditCard, MessageSquare, 
  HeartPulse, Search, LogOut, MapPin, Clock, ChevronRight, ChevronLeft,
  ChevronDown
} from 'lucide-react';
import { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface PatientProps {
  patient: {
    id: number;
    groupeSanguin: string | null;
    allergies: string | null;
    antecedents: string | null;
    contactProche: string | null;
    user: {
      name: string;
      email: string;
    };
  };
  nextAppointment: any | null;
  centresSante: Array<{
    id: number;
    nom: string;
    adresse: string;
    type: string;
    disponibilite: boolean;
    image: string | null;
    latitude: number | null;
    longitude: number | null;
  }>;
}

export default function PatientSpace({ patient, nextAppointment, centresSante }: PageProps<PatientProps>) {
  const [searchTerm, setSearchTerm] = useState('');
  const [showMedicalInfo, setShowMedicalInfo] = useState(false);
  const [currentCentreIndex, setCurrentCentreIndex] = useState(0);
  const carouselRef = useRef<HTMLDivElement>(null);

  const filteredCentres = centresSante.filter(centre =>
    centre.nom.toLowerCase().includes(searchTerm.toLowerCase()) ||
    centre.adresse.toLowerCase().includes(searchTerm.toLowerCase()) ||
    centre.type.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleLogout = () => router.post(route('logout'));

  const nextCentre = () => {
    setCurrentCentreIndex((prev) => 
      prev === filteredCentres.length - 1 ? 0 : prev + 1
    );
  };

  const prevCentre = () => {
    setCurrentCentreIndex((prev) => 
      prev === 0 ? filteredCentres.length - 1 : prev - 1
    );
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm sticky top-0 z-10">
        <div className="max-w-7xl mx-auto px-4 py-4 flex justify-between items-center">
          <div className="flex items-center space-x-2">
            <HeartPulse className="h-8 w-8 text-red-500" />
            <span className="text-xl font-bold text-gray-900">CareSync</span>
          </div>
          <button
            onClick={handleLogout}
            className="flex items-center space-x-1 text-gray-600 hover:text-gray-900"
          >
            <LogOut className="h-5 w-5" />
            <span className="hidden sm:inline">Déconnexion</span>
          </button>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 py-6">
        {/* Welcome Section */}
        <div className="mb-8">
          <h1 className="text-2xl font-bold text-gray-900 flex items-center gap-2">
            <HeartPulse className="h-6 w-6 text-blue-500" />
            Bonjour, {patient.user.name}
          </h1>
          <p className="text-gray-500">Bienvenue dans votre espace santé</p>
        </div>

        {/* Main Grid Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Left Column - Quick Actions */}
          <div className="lg:col-span-1 space-y-6">
            {/* Quick Actions */}
            <div className="bg-white rounded-xl shadow-sm p-6">
              <h2 className="font-semibold text-lg mb-4">Accès rapide</h2>
              <div className="space-y-3">
                <Link
                  href="/mes-consultations"
                  className="flex items-center space-x-3 p-3 rounded-lg hover:bg-gray-50 transition-colors"
                >
                  <div className="p-2 bg-blue-100 rounded-lg text-blue-600">
                    <Calendar className="h-5 w-5" />
                  </div>
                  <div>
                    <h3 className="font-medium">Mes Rendez-vous</h3>
                    <p className="text-sm text-gray-500">Gérer mes consultations</p>
                  </div>
                </Link>
                
                <Link
                  href="/mes-documents"
                  className="flex items-center space-x-3 p-3 rounded-lg hover:bg-gray-50 transition-colors"
                >
                  <div className="p-2 bg-green-100 rounded-lg text-green-600">
                    <FileText className="h-5 w-5" />
                  </div>
                  <div>
                    <h3 className="font-medium">Mes Documents</h3>
                    <p className="text-sm text-gray-500">Ordonnances et résultats</p>
                  </div>
                </Link>
                
                <Link
                  href="/mes-paiements"
                  className="flex items-center space-x-3 p-3 rounded-lg hover:bg-gray-50 transition-colors"
                >
                  <div className="p-2 bg-purple-100 rounded-lg text-purple-600">
                    <CreditCard className="h-5 w-5" />
                  </div>
                  <div>
                    <h3 className="font-medium">Mes Paiements</h3>
                    <p className="text-sm text-gray-500">Factures et historiques</p>
                  </div>
                </Link>
                
                <Link
                  href="/messagerie"
                  className="flex items-center space-x-3 p-3 rounded-lg hover:bg-gray-50 transition-colors"
                >
                  <div className="p-2 bg-orange-100 rounded-lg text-orange-600">
                    <MessageSquare className="h-5 w-5" />
                  </div>
                  <div>
                    <h3 className="font-medium">Messagerie</h3>
                    <p className="text-sm text-gray-500">Contact professionnels</p>
                  </div>
                </Link>
              </div>
            </div>

            {/* Medical Info */}
            <div className="bg-white rounded-xl shadow-sm p-6">
              <div className="flex justify-between items-center mb-4">
                <h2 className="font-semibold text-lg">Informations médicales</h2>
                <button
                  onClick={() => setShowMedicalInfo(!showMedicalInfo)}
                  className="text-blue-600 text-sm flex items-center gap-1"
                >
                  {showMedicalInfo ? 'Réduire' : 'Voir tout'}
                  <ChevronDown className={`h-4 w-4 transition-transform ${showMedicalInfo ? 'rotate-180' : ''}`} />
                </button>
              </div>
              
              <div className={`grid grid-cols-1 gap-3 ${showMedicalInfo ? '' : 'max-h-32 overflow-hidden'}`}>
                <div>
                  <h3 className="text-sm text-gray-500">Groupe sanguin</h3>
                  <p className={patient.groupeSanguin ? 'font-medium' : 'text-gray-400'}>
                    {patient.groupeSanguin || 'Non renseigné'}
                  </p>
                </div>
                <div>
                  <h3 className="text-sm text-gray-500">Allergies</h3>
                  <p className={patient.allergies ? 'font-medium' : 'text-gray-400'}>
                    {patient.allergies || 'Aucune allergie connue'}
                  </p>
                </div>
                {showMedicalInfo && (
                  <>
                    <div>
                      <h3 className="text-sm text-gray-500">Antécédents</h3>
                      <p className={patient.antecedents ? 'font-medium' : 'text-gray-400'}>
                        {patient.antecedents || 'Aucun antécédent notable'}
                      </p>
                    </div>
                    <div>
                      <h3 className="text-sm text-gray-500">Contact d'urgence</h3>
                      <p className={patient.contactProche ? 'font-medium' : 'text-gray-400'}>
                        {patient.contactProche || 'Non renseigné'}
                      </p>
                    </div>
                  </>
                )}
              </div>
            </div>
          </div>

          {/* Main Content Column */}
          <div className="lg:col-span-2 space-y-6">
            {/* Next Appointment */}
            <div className="bg-white rounded-xl shadow-sm p-6">
              <div className="flex justify-between items-center mb-4">
                <h2 className="font-semibold text-lg flex items-center gap-2">
                  <Clock className="h-5 w-5 text-blue-500" />
                  Prochain rendez-vous
                </h2>
                <Link 
                  href="/mes-consultations" 
                  className="text-sm text-blue-600 hover:underline"
                >
                  Voir tous
                </Link>
              </div>
              
              {nextAppointment ? (
                <div className="space-y-3">
                  <div className="flex items-start gap-4">
                    <div className="p-3 bg-blue-50 rounded-lg text-blue-600">
                      <Calendar className="h-6 w-6" />
                    </div>
                    <div>
                      <p className="font-medium">
                        {new Date(nextAppointment.date).toLocaleDateString('fr-FR', { 
                          weekday: 'long', 
                          day: 'numeric', 
                          month: 'long',
                          hour: '2-digit',
                          minute: '2-digit'
                        })}
                      </p>
                      <p className="text-gray-600 mt-1">Avec {nextAppointment.professional_name}</p>
                      {nextAppointment.reason && (
                        <p className="text-sm text-gray-500 mt-1">Motif: {nextAppointment.reason}</p>
                      )}
                    </div>
                  </div>
                </div>
              ) : (
                <div className="text-center py-6">
                  <Calendar className="mx-auto h-10 w-10 text-gray-400 mb-3" />
                  <p className="text-gray-500 mb-4">Vous n'avez pas de rendez-vous prévu</p>
                  <Link 
                    href="/mes-consultations" 
                    className="inline-flex items-center px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors text-sm"
                  >
                    Prendre rendez-vous
                  </Link>
                </div>
              )}
            </div>

            {/* Health Centers Carousel */}
            <div className="bg-white rounded-xl shadow-sm p-6">
              <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-4 gap-3">
                <h2 className="font-semibold text-lg flex items-center gap-2">
                  <MapPin className="h-5 w-5 text-green-500" />
                  Centres de santé à proximité
                </h2>
                <div className="relative w-full sm:w-64">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                  <input
                    type="text"
                    placeholder="Rechercher un centre..."
                    className="w-full pl-10 pr-4 py-2 rounded-lg border border-gray-300 focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                  />
                </div>
              </div>

              {filteredCentres.length > 0 ? (
                <div className="relative">
                  <div className="overflow-hidden" ref={carouselRef}>
                    <div className="relative h-64">
                      <AnimatePresence>
                        <motion.div
                          key={currentCentreIndex}
                          initial={{ opacity: 0, x: 100 }}
                          animate={{ opacity: 1, x: 0 }}
                          exit={{ opacity: 0, x: -100 }}
                          transition={{ duration: 0.3 }}
                          className="absolute inset-0"
                        >
                          <div className="border rounded-lg p-4 h-full flex flex-col">
                            <div className="flex-1 flex flex-col sm:flex-row gap-4">
                              {filteredCentres[currentCentreIndex].image && (
                                <div className="flex-shrink-0 w-full sm:w-1/3 h-40 sm:h-auto rounded-lg bg-gray-200 overflow-hidden">
                                  <img 
                                    src={filteredCentres[currentCentreIndex].image} 
                                    alt={filteredCentres[currentCentreIndex].nom}
                                    className="w-full h-full object-cover"
                                  />
                                </div>
                              )}
                              <div className="flex-1">
                                <h3 className="font-semibold text-lg">{filteredCentres[currentCentreIndex].nom}</h3>
                                <p className="text-sm text-gray-600 flex items-center gap-1 mt-2">
                                  <MapPin className="h-4 w-4 flex-shrink-0" />
                                  {filteredCentres[currentCentreIndex].adresse}
                                </p>
                                <div className="flex justify-between items-center mt-4">
                                  <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                                    filteredCentres[currentCentreIndex].disponibilite 
                                      ? 'bg-green-100 text-green-800' 
                                      : 'bg-red-100 text-red-800'
                                  }`}>
                                    {filteredCentres[currentCentreIndex].disponibilite ? 'Disponible' : 'Indisponible'}
                                  </span>
                                  <span className="text-sm text-gray-500">{filteredCentres[currentCentreIndex].type}</span>
                                </div>
                                {filteredCentres[currentCentreIndex].latitude && filteredCentres[currentCentreIndex].longitude && (
                                  <a
                                    href={`https://www.google.com/maps?q=${filteredCentres[currentCentreIndex].latitude},${filteredCentres[currentCentreIndex].longitude}`}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="mt-4 inline-flex items-center text-sm text-blue-600 hover:text-blue-800"
                                  >
                                    Voir sur la carte
                                  </a>
                                )}
                              </div>
                            </div>
                          </div>
                        </motion.div>
                      </AnimatePresence>
                    </div>
                  </div>

                  {filteredCentres.length > 1 && (
                    <>
                      <button
                        onClick={prevCentre}
                        className="absolute left-2 top-1/2 -translate-y-1/2 bg-white p-2 rounded-full shadow-md hover:bg-gray-100 z-10"
                      >
                        <ChevronLeft className="h-5 w-5 text-gray-700" />
                      </button>
                      <button
                        onClick={nextCentre}
                        className="absolute right-2 top-1/2 -translate-y-1/2 bg-white p-2 rounded-full shadow-md hover:bg-gray-100 z-10"
                      >
                        <ChevronRight className="h-5 w-5 text-gray-700" />
                      </button>
                      
                      <div className="flex justify-center mt-4 space-x-2">
                        {filteredCentres.map((_, index) => (
                          <button
                            key={index}
                            onClick={() => setCurrentCentreIndex(index)}
                            className={`h-2 w-2 rounded-full ${index === currentCentreIndex ? 'bg-blue-600' : 'bg-gray-300'}`}
                            aria-label={`Aller au centre ${index + 1}`}
                          />
                        ))}
                      </div>
                    </>
                  )}
                </div>
              ) : (
                <div className="text-center py-8">
                  <Search className="mx-auto h-10 w-10 text-gray-400 mb-3" />
                  <p className="text-gray-500">Aucun centre ne correspond à votre recherche</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}