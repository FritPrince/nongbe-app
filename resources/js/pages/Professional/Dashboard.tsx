import { Link } from '@inertiajs/react';
import { 
  User,
  Calendar,
  FileText,
  CreditCard,
  MessageSquare,
  HeartPulse
} from 'lucide-react';

const patientNavItems = [
  {
    title: 'Mon Profil',
    href: '/mon-profil',
    icon: User,
    description: 'Informations personnelles'
  },
  {
    title: 'Mes Consultations',
    href: '/mes-consultations',
    icon: Calendar,
    description: 'Rendez-vous passés et futurs'
  },
  {
    title: 'Mes Documents',
    href: '/mes-documents',
    icon: FileText,
    description: 'Ordonnances et résultats'
  },
  {
    title: 'Mes Paiements',
    href: '/mes-paiements',
    icon: CreditCard,
    description: 'Factures et historiques'
  },
  {
    title: 'Messagerie',
    href: '/messagerie',
    icon: MessageSquare,
    description: 'Contact professionnels'
  }
];

export function PatientSpace() {
  return (
    <div className="p-6 max-w-6xl mx-auto">
      <div className="text-center mb-12">
        <h1 className="text-3xl font-bold text-blue-600 flex items-center justify-center gap-2">
          <HeartPulse className="h-8 w-8" />
          Mon Espace Patient
        </h1>
        <p className="text-muted-foreground mt-2">
          Gérez vos informations de santé en toute sécurité
        </p>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {patientNavItems.map((item) => (
          <Link
            href={item.href}
            key={item.href}
            className="border rounded-lg p-6 hover:shadow-md transition-all hover:border-blue-200 hover:bg-blue-50/50"
          >
            <div className="flex items-center gap-4">
              <div className="p-3 rounded-lg bg-blue-100 text-blue-600">
                <item.icon className="h-6 w-6" />
              </div>
              <div className="text-left">
                <h3 className="font-semibold text-lg">{item.title}</h3>
                <p className="text-sm text-muted-foreground">
                  {item.description}
                </p>
              </div>
            </div>
          </Link>
        ))}
      </div>

      <div className="mt-12 bg-blue-50/50 border border-blue-100 rounded-lg p-6">
        <h2 className="font-semibold text-lg mb-4">Prochain rendez-vous</h2>
        {/* Ici vous pourriez ajouter le prochain RDV du patient */}
        <p className="text-muted-foreground">
          Vous n'avez pas de rendez-vous prévu.
        </p>
      </div>
    </div>
  );
}