'use client';

import { useTranslations } from 'next-intl';
import { Box } from 'rizzui';
import { Title, Text, Input, Button } from 'rizzui';
import { useForm, Controller } from 'react-hook-form';
import useOrganization from '@core/hooks/use-organization';
import { useState, useEffect } from 'react';
import { toast } from 'react-hot-toast';
import { 
    ThemeColors, 
    applyTheme, 
    generateColorVariants, 
    generateRandomTheme 
} from '@core/utils/theme-utils';
import {CgColorPicker} from "react-icons/cg";

export default function ThemeSettings() {
    const t = useTranslations('settings.organization');
    const { organization, isPremium } = useOrganization();
    const [isLoading, setIsLoading] = useState(false);
    const [previewMode, setPreviewMode] = useState(false);

    // Valeurs par défaut basées sur le thème de l'organisation ou des valeurs par défaut
    const defaultTheme: ThemeColors = organization?.theme || {
        primaryColor: '#EC5B2F',
        primaryLighter: '#F5B0A1',
        primaryLight: '#F28E61',
        primaryDark: '#B74B1D',
        foregroundColor: '#FFFFFF',
        fontFamily: 'Inter, sans-serif',
    };

    const { control, handleSubmit, watch, reset, setValue } = useForm<ThemeColors>({
        defaultValues: defaultTheme
    });

    const watchedValues = watch();

    // Appliquer les couleurs en prévisualisation
    useEffect(() => {
        if (previewMode) {
            applyTheme(watchedValues);
        } else if (organization?.theme) {
            applyTheme(organization.theme);
        }
    }, [previewMode, watchedValues, organization]);

    const onSubmit = async (data: ThemeColors) => {
        if (!isPremium) {
            toast.error(t('theme.premium_required'));
            return;
        }

        setIsLoading(true);
        try {
            // Appel API pour mettre à jour le thème de l'organisation
            // Exemple: await updateOrganizationTheme(organization.id, data);
            
            // Appliquer les changements
            applyTheme(data);
            
            toast.success(t('theme.success'));
            setPreviewMode(false);
        } catch (error) {
            toast.error(t('theme.error'));
        } finally {
            setIsLoading(false);
        }
    };

    const togglePreview = () => {
        setPreviewMode(!previewMode);
    };

    const generateVariants = () => {
        const primaryColor = watchedValues.primaryColor;
        const variants = generateColorVariants(primaryColor);
        
        // Mettre à jour les champs du formulaire avec les variantes générées
        setValue('primaryLighter', variants.primaryLighter || '');
        setValue('primaryLight', variants.primaryLight || '');
        setValue('primaryDark', variants.primaryDark || '');
        setValue('foregroundColor', variants.foregroundColor || '');
    };

    const generateRandom = () => {
        const randomTheme = generateRandomTheme();
        
        // Mettre à jour tous les champs du formulaire
        Object.entries(randomTheme).forEach(([key, value]) => {
            setValue(key as keyof ThemeColors, value);
        });
    };

    if (!isPremium) {
        return (
            <Box className="p-6">
                <Title as="h3" className="mb-4 text-lg font-semibold">
                    {t('theme.title')}
                </Title>
                <div className="bg-yellow-50 p-4 rounded-lg">
                    <Text className="text-yellow-800">
                        {t('theme.premium_required_message')}
                    </Text>
                    <Button 
                        className="mt-4" 
                        variant="outline"
                    >
                        {t('theme.upgrade')}
                    </Button>
                </div>
            </Box>
        );
    }

    return (
        <Box className="p-6">
            <Title as="h3" className="mb-4 text-lg font-semibold">
                {t('theme.title')}
            </Title>
            
            <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                        <label className="block text-sm font-medium mb-2">
                            {t('theme.primary_color')}
                        </label>
                        <Controller
                            name="primaryColor"
                            control={control}
                            render={({ field }) => (
                                <div className="flex gap-2">
                                    <CgColorPicker {...field} />
                                    <Button 
                                        type="button" 
                                        size="sm"
                                        variant="outline"
                                        onClick={generateVariants}
                                    >
                                        {t('theme.generate_variants')}
                                    </Button>
                                </div>
                            )}
                        />
                    </div>
                    
                    <div>
                        <label className="block text-sm font-medium mb-2">
                            {t('theme.primary_lighter')}
                        </label>
                        <Controller
                            name="primaryLighter"
                            control={control}
                            render={({ field }) => (
                                <CgColorPicker {...field} />
                            )}
                        />
                    </div>
                    
                    <div>
                        <label className="block text-sm font-medium mb-2">
                            {t('theme.primary_light')}
                        </label>
                        <Controller
                            name="primaryLight"
                            control={control}
                            render={({ field }) => (
                                <CgColorPicker {...field} />
                            )}
                        />
                    </div>
                    
                    <div>
                        <label className="block text-sm font-medium mb-2">
                            {t('theme.primary_dark')}
                        </label>
                        <Controller
                            name="primaryDark"
                            control={control}
                            render={({ field }) => (
                                <CgColorPicker {...field} />
                            )}
                        />
                    </div>
                    
                    <div>
                        <label className="block text-sm font-medium mb-2">
                            {t('theme.foreground_color')}
                        </label>
                        <Controller
                            name="foregroundColor"
                            control={control}
                            render={({ field }) => (
                                <CgColorPicker {...field} />
                            )}
                        />
                    </div>
                    
                    <div>
                        <label className="block text-sm font-medium mb-2">
                            {t('theme.font_family')}
                        </label>
                        <Controller
                            name="fontFamily"
                            control={control}
                            render={({ field }) => (
                                <Input {...field} />
                            )}
                        />
                    </div>
                </div>
                
                <div className="flex gap-4">
                    <Button 
                        type="button"
                        variant="outline"
                        onClick={generateRandom}
                    >
                        {t('theme.random_theme')}
                    </Button>
                    
                    <Button 
                        type="button"
                        variant={previewMode ? "solid" : "outline"}
                        onClick={togglePreview}
                    >
                        {previewMode ? t('theme.stop_preview') : t('theme.preview')}
                    </Button>
                    
                    <Button 
                        type="submit"
                        isLoading={isLoading}
                    >
                        {t('theme.save')}
                    </Button>
                </div>
            </form>
        </Box>
    );
}