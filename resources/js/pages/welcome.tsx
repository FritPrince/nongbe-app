import { type SharedData } from '@/types';
import { Head, Link, usePage } from '@inertiajs/react';

export default function Welcome() {
    const { auth } = usePage<SharedData>().props;

    return (
        <>
            <Head title="Welcome">
                <link rel="preconnect" href="https://fonts.bunny.net" />
                <link href="https://fonts.bunny.net/css?family=poppins:400,500,600,700|inter:400,500" rel="stylesheet" />
            </Head>
            
            <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 dark:from-gray-900 dark:to-gray-800">
                {/* Navigation */}
                <nav className="container mx-auto px-6 py-4 flex justify-end">
                    {auth.user ? (
                        <Link
                            href={route('dashboard')}
                            className="px-6 py-2 bg-indigo-600 text-white rounded-lg shadow-md hover:bg-indigo-700 transition-colors duration-300"
                        >
                            Dashboard
                        </Link>
                    ) : (
                        <div className="flex gap-4">
                            <Link
                                href={route('login')}
                                className="px-6 py-2 text-indigo-600 dark:text-indigo-400 font-medium rounded-lg hover:bg-indigo-50 dark:hover:bg-gray-700 transition-colors duration-300"
                            >
                                Connexion
                            </Link>
                            <Link
                                href={route('register')}
                                className="px-6 py-2 bg-indigo-600 text-white rounded-lg shadow-md hover:bg-indigo-700 transition-colors duration-300"
                            >
                                Inscription
                            </Link>
                        </div>
                    )}
                </nav>

                {/* Hero Section */}
                <div className="container mx-auto px-6 py-16 md:py-24 flex flex-col md:flex-row items-center">
                    <div className="md:w-1/2 mb-12 md:mb-0">
                        <h1 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-6">
                            Gestion Médicale <span className="text-indigo-600">Simplifiée</span>
                        </h1>
                        <p className="text-lg text-gray-600 dark:text-gray-300 mb-8 max-w-lg">
                            Une solution complète pour la gestion des patients, dossiers médicaux, 
                            prescriptions et consultations. Optimisez votre pratique médicale avec 
                            notre plateforme intuitive.
                        </p>
                        
                        <div className="flex flex-col space-y-4 sm:space-y-0 sm:flex-row sm:space-x-4">
                            <Link
                                href={auth.user ? route('dashboard') : route('register')}
                                className="px-8 py-3 bg-indigo-600 text-white rounded-lg shadow-lg hover:bg-indigo-700 transition-colors duration-300 text-center font-medium"
                            >
                                Commencer maintenant
                            </Link>
                            <Link
                                href="#features"
                                className="px-8 py-3 border border-indigo-600 text-indigo-600 dark:text-indigo-400 rounded-lg hover:bg-indigo-50 dark:hover:bg-gray-700 transition-colors duration-300 text-center font-medium"
                            >
                                En savoir plus
                            </Link>
                        </div>
                    </div>

                    <div className="md:w-1/2 relative">
                        <div className="relative z-10 bg-white dark:bg-gray-800 p-6 rounded-2xl shadow-xl">
                            <div className="flex items-center mb-4">
                                <div className="w-3 h-3 rounded-full bg-red-500 mr-2"></div>
                                <div className="w-3 h-3 rounded-full bg-yellow-500 mr-2"></div>
                                <div className="w-3 h-3 rounded-full bg-green-500"></div>
                            </div>
                            <div className="bg-gray-100 dark:bg-gray-700 rounded-lg p-4 mb-4">
                                <div className="flex items-center mb-2">
                                    <div className="w-8 h-8 rounded-full bg-indigo-100 dark:bg-indigo-900 flex items-center justify-center mr-3">
                                        <svg className="w-4 h-4 text-indigo-600 dark:text-indigo-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"></path>
                                        </svg>
                                    </div>
                                    <div>
                                        <div className="h-3 w-32 bg-gray-300 dark:bg-gray-600 rounded"></div>
                                        <div className="h-2 w-24 bg-gray-200 dark:bg-gray-500 rounded mt-1"></div>
                                    </div>
                                </div>
                                <div className="space-y-2">
                                    <div className="h-3 w-full bg-gray-300 dark:bg-gray-600 rounded"></div>
                                    <div className="h-3 w-5/6 bg-gray-300 dark:bg-gray-600 rounded"></div>
                                    <div className="h-3 w-4/6 bg-gray-300 dark:bg-gray-600 rounded"></div>
                                </div>
                            </div>
                            <div className="flex justify-between">
                                <div className="h-8 w-20 bg-indigo-100 dark:bg-indigo-900 rounded-lg"></div>
                                <div className="h-8 w-24 bg-indigo-600 rounded-lg"></div>
                            </div>
                        </div>
                        <div className="absolute -bottom-6 -right-6 w-64 h-64 bg-indigo-200 dark:bg-indigo-900 rounded-full opacity-20"></div>
                        <div className="absolute -top-6 -left-6 w-32 h-32 bg-purple-200 dark:bg-purple-900 rounded-full opacity-20"></div>
                    </div>
                </div>

                {/* Features Section */}
                <div id="features" className="py-16 bg-white dark:bg-gray-900">
                    <div className="container mx-auto px-6">
                        <h2 className="text-3xl font-bold text-center text-gray-900 dark:text-white mb-12">
                            Fonctionnalités clés
                        </h2>
                        
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                            {/* Feature 1 */}
                            <div className="bg-gray-50 dark:bg-gray-800 p-6 rounded-xl shadow-sm hover:shadow-md transition-shadow duration-300">
                                <div className="w-12 h-12 bg-indigo-100 dark:bg-indigo-900 rounded-lg flex items-center justify-center mb-4">
                                    <svg className="w-6 h-6 text-indigo-600 dark:text-indigo-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2"></path>
                                    </svg>
                                </div>
                                <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">Dossiers patients</h3>
                                <p className="text-gray-600 dark:text-gray-400">
                                    Gestion centralisée des dossiers médicaux avec historique complet et accès sécurisé.
                                </p>
                            </div>
                            
                            {/* Feature 2 */}
                            <div className="bg-gray-50 dark:bg-gray-800 p-6 rounded-xl shadow-sm hover:shadow-md transition-shadow duration-300">
                                <div className="w-12 h-12 bg-indigo-100 dark:bg-indigo-900 rounded-lg flex items-center justify-center mb-4">
                                    <svg className="w-6 h-6 text-indigo-600 dark:text-indigo-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10"></path>
                                    </svg>
                                </div>
                                <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">Gestion des consultations</h3>
                                <p className="text-gray-600 dark:text-gray-400">
                                    Planification et suivi des consultations avec notes détaillées et rappels automatiques.
                                </p>
                            </div>
                            
                            {/* Feature 3 */}
                            <div className="bg-gray-50 dark:bg-gray-800 p-6 rounded-xl shadow-sm hover:shadow-md transition-shadow duration-300">
                                <div className="w-12 h-12 bg-indigo-100 dark:bg-indigo-900 rounded-lg flex items-center justify-center mb-4">
                                    <svg className="w-6 h-6 text-indigo-600 dark:text-indigo-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"></path>
                                    </svg>
                                </div>
                                <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">Prescriptions électroniques</h3>
                                <p className="text-gray-600 dark:text-gray-400">
                                    Création et gestion des ordonnances avec base de données des médicaments et posologies.
                                </p>
                            </div>
                        </div>
                    </div>
                </div>

                {/* CTA Section */}
                <div className="py-16 bg-indigo-600 dark:bg-indigo-800">
                    <div className="container mx-auto px-6 text-center">
                        <h2 className="text-3xl font-bold text-white mb-6">Prêt à transformer votre pratique médicale ?</h2>
                        <p className="text-xl text-indigo-100 mb-8 max-w-2xl mx-auto">
                            Rejoignez des centaines de professionnels de santé qui utilisent déjà notre plateforme.
                        </p>
                        <Link
                            href={auth.user ? route('dashboard') : route('register')}
                            className="inline-block px-8 py-3 bg-white text-indigo-600 rounded-lg shadow-lg hover:bg-gray-100 transition-colors duration-300 font-medium"
                        >
                            Essai gratuit
                        </Link>
                    </div>
                </div>

                {/* Footer */}
                <footer className="bg-gray-900 text-white py-8">
                    <div className="container mx-auto px-6">
                        <div className="flex flex-col md:flex-row justify-between items-center">
                            <div className="mb-4 md:mb-0">
                                <span className="text-xl font-bold">MediSoft</span>
                                <p className="text-gray-400 mt-1">Solution de gestion médicale</p>
                            </div>
                            <div className="flex space-x-6">
                                <a href="#" className="text-gray-400 hover:text-white transition-colors duration-300">
                                    Confidentialité
                                </a>
                                <a href="#" className="text-gray-400 hover:text-white transition-colors duration-300">
                                    Conditions
                                </a>
                                <a href="#" className="text-gray-400 hover:text-white transition-colors duration-300">
                                    Contact
                                </a>
                            </div>
                        </div>
                        <div className="border-t border-gray-800 mt-6 pt-6 text-center text-gray-400 text-sm">
                            © {new Date().getFullYear()} MediSoft. Tous droits réservés.
                        </div>
                    </div>
                </footer>
            </div>
        </>
    );
}