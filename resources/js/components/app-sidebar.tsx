import { motion } from 'framer-motion';
import { NavFooter } from '@/components/nav-footer';
import { NavMain } from '@/components/nav-main';
import { NavUser } from '@/components/nav-user';
import { Sidebar, SidebarContent, SidebarFooter, SidebarHeader, SidebarMenu, SidebarMenuButton, SidebarMenuItem } from '@/components/ui/sidebar';
import { type NavItem } from '@/types';
import { Link } from '@inertiajs/react';
import { 
  BookOpen, 
  Folder, 
  LayoutGrid,
  Users,
  FileText,
  Calendar,
  ClipboardList,
  Pill,
  Activity,
  CreditCard,
  Home,
  UserCog,
  Clock,
  Settings,
  HeartPulse
} from 'lucide-react';

const mainNavItems: NavItem[] = [
  {
    title: 'Dashboard',
    href: '/dashboard',
    icon: LayoutGrid,
    color: 'text-blue-500'
  },
  {
    title: 'Patients',
    href: '/patients',
    icon: Users,
    color: 'text-emerald-500'
  },
  {
    title: 'Dossiers médicaux',
    href: '/dossier-medical',
    icon: FileText,
    color: 'text-violet-500'
  },
  {
    title: 'Consultations',
    href: '/consultations',
    icon: Calendar,
    color: 'text-rose-500'
  },
  {
    title: 'Ordonnances',
    href: '/ordonnances',
    icon: ClipboardList,
    color: 'text-amber-500'
  },
  {
    title: 'Médicaments',
    href: '/medicaments',
    icon: Pill,
    color: 'text-indigo-500'
  },
  {
    title: 'Analyses',
    href: '/analyses',
    icon: Activity,
    color: 'text-cyan-500'
  },
  {
    title: 'Paiements',
    href: '/fiche-paiement',
    icon: CreditCard,
    color: 'text-lime-500'
  },
  {
    title: 'Centres de santé',
    href: '/centre-sante',
    icon: Home,
    color: 'text-orange-500'
  },
  {
    title: 'Professionnels',
    href: '/professionnel-sante',
    icon: UserCog,
    color: 'text-purple-500'
  },
  {
    title: 'Garde patients',
    href: '/garde-malade',
    icon: Clock,
    color: 'text-pink-500'
  },
  {
    title: 'Paramètres',
    href: '/settings',
    icon: Settings,
    color: 'text-gray-500'
  },
];

const footerNavItems: NavItem[] = [
  {
    title: 'Repository',
    href: 'https://github.com/laravel/react-starter-kit',
    icon: Folder,
    color: 'text-gray-400'
  },
  {
    title: 'Documentation',
    href: 'https://laravel.com/docs/starter-kits',
    icon: BookOpen,
    color: 'text-gray-400'
  },
];

const HeartBeatLogo = () => (
  <motion.div
    initial={{ scale: 1 }}
    animate={{
      scale: [1, 1.1, 1],
      rotate: [0, 5, -5, 0]
    }}
    transition={{
      duration: 2,
      ease: "easeInOut",
      repeat: Infinity,
      repeatType: "reverse"
    }}
    className="relative"
  >
    <motion.div
      className="absolute inset-0 bg-red-500 rounded-full opacity-20"
      animate={{
        scale: [1, 1.5, 1.8],
        opacity: [0.2, 0.1, 0]
      }}
      transition={{
        duration: 2,
        ease: "easeOut",
        repeat: Infinity,
        repeatType: "loop"
      }}
    />
    <HeartPulse className="h-8 w-8 text-red-500" strokeWidth={2.5} />
  </motion.div>
);

export function AppSidebar() {
  return (
    <Sidebar collapsible="icon" variant="inset" className="bg-gradient-to-b from-white to-gray-50 dark:from-gray-900 dark:to-gray-800 border-r dark:border-gray-700">
      <SidebarHeader className="px-4 py-6">
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton size="lg" asChild className="hover:bg-transparent">
              <Link href="/dashboard" prefetch className="flex items-center justify-center">
                <div className="flex items-center space-x-3">
                  <HeartBeatLogo />
                  <motion.span 
                    className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-red-500 to-pink-500"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.2 }}
                  >
                    CareSync
                  </motion.span>
                </div>
              </Link>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarHeader>

      <SidebarContent className="px-2">
        <NavMain 
          items={mainNavItems} 
          itemClassName="hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg transition-colors"
          activeItemClassName="bg-blue-50 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400"
          iconClassName="mr-3 h-5 w-5"
        />
      </SidebarContent>

      <SidebarFooter className="px-2 pb-4">
        <NavFooter 
          items={footerNavItems} 
          className="mt-auto border-t border-gray-100 dark:border-gray-700 pt-4"
          itemClassName="text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200"
          iconClassName="mr-3 h-4 w-4"
        />
        <NavUser className="mt-4" />
      </SidebarFooter>
    </Sidebar>
  );
}