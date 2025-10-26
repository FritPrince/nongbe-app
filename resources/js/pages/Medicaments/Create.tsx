import React, { useState } from 'react';
import { Head, Link, useForm } from '@inertiajs/react';
import { Button, Input, Card, CardBody, CardFooter } from '@material-tailwind/react';
import AppLayout from '@/layouts/app-layout';

const Create = () => {
    const { data, setData, post, processing, errors } = useForm({
        nom: '',
        dosage: '',
    });

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        post(route('medicaments.store'));
    };

    return (
        <AppLayout>
            <Head title="Ajouter un médicament" />

            <div className="py-12">
                <div className="max-w-7xl mx-auto sm:px-6 lg:px-8">
                    <Card className="overflow-hidden">
                        <form onSubmit={handleSubmit}>
                            <CardBody className="p-6">
                                <h2 className="text-2xl font-bold mb-6">Ajouter un nouveau médicament</h2>

                                <div className="mb-4">
                                    <Input
                                        label="Nom du médicament"
                                        value={data.nom}
                                        onChange={(e) => setData('nom', e.target.value)}
                                        error={!!errors.nom}
                                    />
                                    {errors.nom && <p className="text-red-500 text-xs mt-1">{errors.nom}</p>}
                                </div>

                                <div className="mb-4">
                                    <Input
                                        label="Dosage"
                                        value={data.dosage}
                                        onChange={(e) => setData('dosage', e.target.value)}
                                        error={!!errors.dosage}
                                    />
                                    {errors.dosage && <p className="text-red-500 text-xs mt-1">{errors.dosage}</p>}
                                </div>
                            </CardBody>
                            <CardFooter className="flex items-center justify-end gap-4 bg-gray-50 px-6 py-3">
                                <Link href={route('medicaments.index')}>
                                    <Button variant="text" color="red">Annuler</Button>
                                </Link>
                                <Button type="submit" color="blue" disabled={processing}>
                                    {processing ? 'Enregistrement...' : 'Enregistrer'}
                                </Button>
                            </CardFooter>
                        </form>
                    </Card>
                </div>
            </div>
        </AppLayout>
    );
};

export default Create;