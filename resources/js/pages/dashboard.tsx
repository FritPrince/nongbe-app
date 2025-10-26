import { PlaceholderPattern } from '@/components/ui/placeholder-pattern';
import AppLayout from '@/layouts/app-layout';
import { type BreadcrumbItem } from '@/types';
import { Head } from '@inertiajs/react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Icons } from '@/components/icons';
import {
  Activity,
  Stethoscope,
  User,
  HeartPulse,
  Pill,
  Hospital,
  Shield,
  CalendarCheck,
  Plus
} from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { BarChart, PieChart } from '@/components/charts';
import { motion } from 'framer-motion';
import { cn } from '@/lib/utils';

const breadcrumbs: BreadcrumbItem[] = [
  {
    title: 'Dashboard',
    href: '/dashboard',
  },
];

const StatCard = ({ title, value, change, icon: Icon, color }: { title: string; value: number; change?: string; icon: any; color: string }) => (
  <motion.div 
    whileHover={{ y: -5 }}
    transition={{ type: "spring", stiffness: 300 }}
  >
    <Card className="border-transparent bg-gradient-to-br from-white to-gray-50 shadow-sm dark:from-gray-900 dark:to-gray-800">
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
        <CardTitle className="text-sm font-medium text-gray-600 dark:text-gray-300">{title}</CardTitle>
        <div className={cn("rounded-lg p-2", color)}>
          <Icon className="h-5 w-5 text-white" />
        </div>
      </CardHeader>
      <CardContent>
        <div className="text-3xl font-bold">{value}</div>
        {change && (
          <p className="text-xs text-muted-foreground mt-1">
            <span className={change.startsWith('+') ? 'text-green-500' : 'text-red-500'}>{change}</span> vs last month
          </p>
        )}
      </CardContent>
    </Card>
  </motion.div>
);

export default function Dashboard({ 
  stats,
  recentConsultations,
  patientDemographics 
}: {
  stats: any,
  recentConsultations: any[],
  patientDemographics: any
}) {
  return (
    <AppLayout breadcrumbs={breadcrumbs}>
      <Head title="Dashboard" />
      <div className="flex h-full flex-1 flex-col gap-6 p-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold tracking-tight">Tableau de bord médical</h1>
            <p className="text-muted-foreground">Aperçu des activités et statistiques</p>
          </div>
          <Button>
            <Plus className="mr-2 h-4 w-4" />
            Nouvelle consultation
          </Button>
        </div>

        {/* Quick Stats Overview */}
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          <StatCard 
            title="Patients" 
            value={stats.totalPatients} 
            change={`+${stats.newPatientsThisMonth}`} 
            icon={User} 
            color="bg-blue-500" 
          />
          
          <StatCard 
            title="Professionnels" 
            value={stats.totalProfessionals} 
            change={`${stats.availableProfessionals} disponibles`} 
            icon={Stethoscope} 
            color="bg-emerald-500" 
          />
          
          <StatCard 
            title="Centres de santé" 
            value={stats.totalHealthCenters} 
            change={`${stats.availableHealthCenters} ouverts`} 
            icon={Hospital} 
            color="bg-violet-500" 
          />
          
          <StatCard 
            title="Consultations" 
            value={stats.recentConsultations} 
            change={`${stats.completedConsultations} terminées`} 
            icon={Activity} 
            color="bg-rose-500" 
          />
        </div>

        {/* Main Content Area */}
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-7">
          {/* Patient Demographics Chart */}
          <Card className="md:col-span-4 border-transparent bg-gradient-to-br from-white to-gray-50 shadow-sm dark:from-gray-900 dark:to-gray-800">
            <CardHeader>
              <CardTitle>Démographie des patients</CardTitle>
              <CardDescription>Répartition par tranche d'âge</CardDescription>
            </CardHeader>
            <CardContent className="pl-2">
              <BarChart
                data={patientDemographics.ageDistribution}
                xAxis="ageGroup"
                yAxis="count"
                colors={['#3b82f6', '#8b5cf6', '#ec4899']}
                height={300}
              />
            </CardContent>
          </Card>

          {/* Gender Distribution */}
          <Card className="md:col-span-3 border-transparent bg-gradient-to-br from-white to-gray-50 shadow-sm dark:from-gray-900 dark:to-gray-800">
            <CardHeader>
              <CardTitle>Répartition par genre</CardTitle>
              <CardDescription>Proportion hommes/femmes/autres</CardDescription>
            </CardHeader>
            <CardContent>
              <PieChart
                data={patientDemographics.genderDistribution}
                nameKey="gender"
                valueKey="count"
                colors={['#3b82f6', '#ec4899', '#8b5cf6']}
                height={300}
              />
            </CardContent>
          </Card>
        </div>

        {/* Recent Activity */}
        <Card className="border-transparent bg-gradient-to-br from-white to-gray-50 shadow-sm dark:from-gray-900 dark:to-gray-800">
          <CardHeader>
            <div className="flex items-center justify-between">
              <div>
                <CardTitle>Consultations récentes</CardTitle>
                <CardDescription>Dernières activités du système</CardDescription>
              </div>
              <Button variant="outline" size="sm" className="shadow-sm">
                Voir tout
              </Button>
            </div>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {recentConsultations.map((consultation) => (
                <motion.div 
                  key={consultation.id} 
                  className="flex items-center justify-between p-3 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-800/50 transition-colors"
                  whileHover={{ scale: 1.01 }}
                  transition={{ type: "spring", stiffness: 300 }}
                >
                  <div className="flex items-center gap-4">
                    <div className="rounded-lg bg-blue-100 p-3 dark:bg-blue-900/50">
                      <CalendarCheck className="h-5 w-5 text-blue-600 dark:text-blue-400" />
                    </div>
                    <div>
                      <p className="font-medium">{consultation.patient_name}</p>
                      <p className="text-sm text-muted-foreground">
                        {consultation.professional_name} • {consultation.date}
                      </p>
                    </div>
                  </div>
                  <Badge 
                    variant={consultation.completed ? 'default' : 'secondary'}
                    className={cn(
                      "shadow-sm",
                      consultation.completed ? "bg-green-100 text-green-800 dark:bg-green-900/50 dark:text-green-300" : 
                      "bg-yellow-100 text-yellow-800 dark:bg-yellow-900/50 dark:text-yellow-300"
                    )}
                  >
                    {consultation.completed ? 'Terminée' : 'En attente'}
                  </Badge>
                </motion.div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </AppLayout>
  );
}