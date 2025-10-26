import { Head, useForm } from '@inertiajs/react';
import { LoaderCircle } from 'lucide-react';
import { FormEventHandler } from 'react';
import { motion } from 'framer-motion';

import InputError from '@/components/input-error';
import TextLink from '@/components/text-link';
import { Button } from '@/components/ui/button';
import { Checkbox } from '@/components/ui/checkbox';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import AuthLayout from '@/layouts/auth-layout';
import { HeartPulse } from 'lucide-react';

type LoginForm = {
    email: string;
    password: string;
    remember: boolean;
};

interface LoginProps {
    status?: string;
    canResetPassword: boolean;
}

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
    className="relative mx-auto mb-6"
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
    <HeartPulse className="h-12 w-12 text-red-500" strokeWidth={2.5} />
  </motion.div>
);

export default function Login({ status, canResetPassword }: LoginProps) {
    const { data, setData, post, processing, errors, reset } = useForm<Required<LoginForm>>({
        email: '',
        password: '',
        remember: false,
    });

    const submit: FormEventHandler = (e) => {
        e.preventDefault();
        post(route('login'), {
            onFinish: () => reset('password'),
        });
    };

    return (
        <AuthLayout>
            <Head title="Log in" />
            
            <div className="mx-auto w-full max-w-md space-y-8">
                <div className="text-center">
                    <HeartBeatLogo />
                    <motion.h2 
                        className="mt-4 text-3xl font-bold tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-red-500 to-pink-500"
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.2 }}
                    >
                        CareSync
                    </motion.h2>
                    <motion.p 
                        className="mt-2 text-gray-600 dark:text-gray-300"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.4 }}
                    >
                        Connectez-vous à votre espace santé
                    </motion.p>
                </div>

                <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.6 }}
                    className="rounded-xl bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm p-8 shadow-lg border border-gray-200 dark:border-gray-700"
                >
                    {status && (
                        <div className="mb-4 rounded-md bg-green-50 dark:bg-green-900/30 p-4 text-center text-sm font-medium text-green-600 dark:text-green-300">
                            {status}
                        </div>
                    )}

                    <form className="space-y-6" onSubmit={submit}>
                        <div className="space-y-4">
                            <div>
                                <Label htmlFor="email" className="text-gray-700 dark:text-gray-300">Email</Label>
                                <Input
                                    id="email"
                                    type="email"
                                    required
                                    autoFocus
                                    tabIndex={1}
                                    autoComplete="email"
                                    value={data.email}
                                    onChange={(e) => setData('email', e.target.value)}
                                    placeholder="email@example.com"
                                    className="mt-1 bg-white/50 dark:bg-gray-700/50 border-gray-300 dark:border-gray-600 focus:ring-2 focus:ring-red-500 focus:border-red-500"
                                />
                                <InputError message={errors.email} />
                            </div>

                            <div>
                                <div className="flex items-center">
                                    <Label htmlFor="password" className="text-gray-700 dark:text-gray-300">Mot de passe</Label>
                                    {canResetPassword && (
                                        <TextLink 
                                            href={route('password.request')} 
                                            className="ml-auto text-sm text-red-500 hover:text-red-600 dark:text-red-400 dark:hover:text-red-300"
                                            tabIndex={5}
                                        >
                                            Mot de passe oublié?
                                        </TextLink>
                                    )}
                                </div>
                                <Input
                                    id="password"
                                    type="password"
                                    required
                                    tabIndex={2}
                                    autoComplete="current-password"
                                    value={data.password}
                                    onChange={(e) => setData('password', e.target.value)}
                                    placeholder="••••••••"
                                    className="mt-1 bg-white/50 dark:bg-gray-700/50 border-gray-300 dark:border-gray-600 focus:ring-2 focus:ring-red-500 focus:border-red-500"
                                />
                                <InputError message={errors.password} />
                            </div>

                            <div className="flex items-center">
                                <Checkbox
                                    id="remember"
                                    name="remember"
                                    checked={data.remember}
                                    onClick={() => setData('remember', !data.remember)}
                                    tabIndex={3}
                                    className="h-4 w-4 rounded border-gray-300 dark:border-gray-600 text-red-500 focus:ring-red-500"
                                />
                                <Label htmlFor="remember" className="ml-2 text-gray-700 dark:text-gray-300">
                                    Se souvenir de moi
                                </Label>
                            </div>
                        </div>

                        <div>
                            <Button 
                                type="submit" 
                                className="w-full bg-gradient-to-r from-red-500 to-pink-500 hover:from-red-600 hover:to-pink-600 shadow-lg"
                                tabIndex={4} 
                                disabled={processing}
                            >
                                {processing ? (
                                    <>
                                        <LoaderCircle className="mr-2 h-4 w-4 animate-spin" />
                                        Connexion...
                                    </>
                                ) : 'Se connecter'}
                            </Button>
                        </div>
                    </form>

                    <div className="mt-6 text-center text-sm text-gray-600 dark:text-gray-400">
                        Pas encore de compte?{' '}
                        <TextLink 
                            href={route('register')} 
                            className="font-medium text-red-500 hover:text-red-600 dark:text-red-400 dark:hover:text-red-300"
                            tabIndex={5}
                        >
                            S'inscrire
                        </TextLink>
                    </div>
                </motion.div>
            </div>
        </AuthLayout>
    );
}