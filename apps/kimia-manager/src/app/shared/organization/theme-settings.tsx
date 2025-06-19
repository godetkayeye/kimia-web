'use client';

import { useTranslations } from 'next-intl';
import { Box } from 'rizzui';
import { Title, Text, Input, Button } from 'rizzui';
import { useForm, Controller } from 'react-hook-form';
import { useState, useEffect } from 'react';
import { toast } from 'react-hot-toast';
import {
    ThemeColors,
    ThemeMode,
    applyTheme,
    generateColorVariants,
    generateRandomTheme, 
    Theme
} from '@core/utils/theme-utils'
import { useTheme } from 'next-themes';
import useOrganization from '@/hooks/use-organization'

export default function ThemeSettings() {
    const t = useTranslations('settings.organization');
    const { organization, isPremium } = useOrganization();
    const { theme: systemTheme, setTheme } = useTheme();
    const [isLoading, setIsLoading] = useState(false);
    const [previewMode, setPreviewMode] = useState(false);

    const { control, handleSubmit, watch, reset, setValue } = useForm<Theme>({
        defaultValues: {
            primary: organization?.theme?.primary || generateColorVariants('#0064e0'),
            secondary: organization?.theme?.secondary || generateColorVariants('#EC5B2F'),
            mode: organization?.theme?.mode || 'system',
            navMode: organization?.theme?.navMode || 'default'
        }
    });

    const watchedValues = watch();

    // Appliquer les couleurs en prévisualisation
    useEffect(() => {
        if (previewMode) {
            applyTheme(watchedValues);
            
            // Appliquer le mode du thème si défini
            if (watchedValues.mode && watchedValues.mode !== 'system') {
                setTheme(watchedValues.mode);
            } else if (watchedValues.mode === 'system') {
                // Si le mode est "system", utiliser la préférence système
                setTheme('system');
            }
        } else if (organization?.theme) {
            applyTheme(organization.theme);
            
            // Restaurer le mode du thème de l'organisation
            if (organization.theme.mode) {
                setTheme(organization.theme.mode);
            }
        }
    }, [previewMode, watchedValues, organization, setTheme]);

    const onSubmit = async (data: Theme) => {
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
            
            // Appliquer le mode du thème si défini
            if (data.mode) {
                setTheme(data.mode);
            }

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

    const generatePrimaryVariants = () => {
        const primaryColor = watchedValues.primary.default;
        const variants = generateColorVariants(primaryColor);

        // Mettre à jour les champs du formulaire avec les variantes générées
        setValue('primary.lighter', variants.lighter || '');
        setValue('primary.light', variants.light || '');
        setValue('primary.dark', variants.dark || '');
        setValue('primary.foreground', variants.foreground || '');
    };
    
    const generateSecondaryVariants = () => {
        const secondaryColor = watchedValues.secondary.default;
        const variants = generateColorVariants(secondaryColor);

        // Mettre à jour les champs du formulaire avec les variantes générées
        setValue('secondary.lighter', variants.lighter || '');
        setValue('secondary.light', variants.light || '');
        setValue('secondary.dark', variants.dark || '');
        setValue('secondary.foreground', variants.foreground || '');
    };

    const generateRandom = () => {
        const randomPrimary = generateColorVariants(generateRandomTheme().primary.default);
        const randomSecondary = generateColorVariants(generateRandomTheme().secondary.default);

        // Mettre à jour tous les champs du formulaire
        setValue('primary', randomPrimary);
        setValue('secondary', randomSecondary);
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
                            {t('theme.mode')}
                        </label>
                        <Controller
                            name="mode"
                            control={control}
                            render={({ field }) => (
                                <div className="flex gap-2">
                                    <select
                                        {...field}
                                        className="w-full rounded-md border border-gray-300 px-4 py-2"
                                    >
                                        <option value="light">{t('theme.light_mode')}</option>
                                        <option value="dark">{t('theme.dark_mode')}</option>
                                        <option value="system">{t('theme.system_mode')}</option>
                                    </select>
                                </div>
                            )}
                        />
                    </div>
                    
                    <div>
                        <label className="block text-sm font-medium mb-2">
                            {t('theme.nav_mode')}
                        </label>
                        <Controller
                            name="navMode"
                            control={control}
                            render={({ field }) => (
                                <div className="flex gap-2">
                                    <select
                                        {...field}
                                        className="w-full rounded-md border border-gray-300 px-4 py-2"
                                    >
                                        <option value="default">{t('theme.nav_default')}</option>
                                        <option value="themed">{t('theme.nav_themed')}</option>
                                    </select>
                                </div>
                            )}
                        />
                    </div>

                    {/* Couleurs primaires */}
                    <div className="col-span-2">
                        <Title as="h4" className="mb-4 text-md font-semibold">
                            {t('theme.primary_colors')}
                        </Title>
                    </div>

                    <div>
                        <label className="block text-sm font-medium mb-2">
                            {t('theme.primary_color')}
                        </label>
                        <Controller
                            name="primary.default"
                            control={control}
                            render={({ field }) => (
                                <div className="flex gap-2">
                                    <input 
                                        type="color" 
                                        {...field} 
                                        className="w-full h-10 rounded-md border border-gray-300"
                                    />
                                    <Button
                                        type="button"
                                        size="sm"
                                        variant="outline"
                                        onClick={generatePrimaryVariants}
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
                            name="primary.lighter"
                            control={control}
                            render={({ field }) => (
                                <input 
                                    type="color" 
                                    {...field} 
                                    className="w-full h-10 rounded-md border border-gray-300"
                                />
                            )}
                        />
                    </div>

                    <div>
                        <label className="block text-sm font-medium mb-2">
                            {t('theme.primary_light')}
                        </label>
                        <Controller
                            name="primary.light"
                            control={control}
                            render={({ field }) => (
                                <input 
                                    type="color" 
                                    {...field} 
                                    className="w-full h-10 rounded-md border border-gray-300"
                                />
                            )}
                        />
                    </div>

                    <div>
                        <label className="block text-sm font-medium mb-2">
                            {t('theme.primary_dark')}
                        </label>
                        <Controller
                            name="primary.dark"
                            control={control}
                            render={({ field }) => (
                                <input 
                                    type="color" 
                                    {...field} 
                                    className="w-full h-10 rounded-md border border-gray-300"
                                />
                            )}
                        />
                    </div>

                    <div>
                        <label className="block text-sm font-medium mb-2">
                            {t('theme.foreground_color')}
                        </label>
                        <Controller
                            name="primary.foreground"
                            control={control}
                            render={({ field }) => (
                                <input 
                                    type="color" 
                                    {...field} 
                                    className="w-full h-10 rounded-md border border-gray-300"
                                />
                            )}
                        />
                    </div>
                    
                    {/* Couleurs secondaires */}
                    <div className="col-span-2">
                        <Title as="h4" className="mb-4 text-md font-semibold">
                            {t('theme.secondary_colors')}
                        </Title>
                    </div>

                    <div>
                        <label className="block text-sm font-medium mb-2">
                            {t('theme.secondary_color')}
                        </label>
                        <Controller
                            name="secondary.default"
                            control={control}
                            render={({ field }) => (
                                <div className="flex gap-2">
                                    <input 
                                        type="color" 
                                        {...field} 
                                        className="w-full h-10 rounded-md border border-gray-300"
                                    />
                                    <Button
                                        type="button"
                                        size="sm"
                                        variant="outline"
                                        onClick={generateSecondaryVariants}
                                    >
                                        {t('theme.generate_variants')}
                                    </Button>
                                </div>
                            )}
                        />
                    </div>

                    <div>
                        <label className="block text-sm font-medium mb-2">
                            {t('theme.secondary_lighter')}
                        </label>
                        <Controller
                            name="secondary.lighter"
                            control={control}
                            render={({ field }) => (
                                <input 
                                    type="color" 
                                    {...field} 
                                    className="w-full h-10 rounded-md border border-gray-300"
                                />
                            )}
                        />
                    </div>

                    <div>
                        <label className="block text-sm font-medium mb-2">
                            {t('theme.secondary_light')}
                        </label>
                        <Controller
                            name="secondary.light"
                            control={control}
                            render={({ field }) => (
                                <input 
                                    type="color" 
                                    {...field} 
                                    className="w-full h-10 rounded-md border border-gray-300"
                                />
                            )}
                        />
                    </div>

                    <div>
                        <label className="block text-sm font-medium mb-2">
                            {t('theme.secondary_dark')}
                        </label>
                        <Controller
                            name="secondary.dark"
                            control={control}
                            render={({ field }) => (
                                <input 
                                    type="color" 
                                    {...field} 
                                    className="w-full h-10 rounded-md border border-gray-300"
                                />
                            )}
                        />
                    </div>

                    <div>
                        <label className="block text-sm font-medium mb-2">
                            {t('theme.secondary_foreground')}
                        </label>
                        <Controller
                            name="secondary.foreground"
                            control={control}
                            render={({ field }) => (
                                <input 
                                    type="color" 
                                    {...field} 
                                    className="w-full h-10 rounded-md border border-gray-300"
                                />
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
                                <Input
                                    type="text"
                                    value={field.value}
                                    onChange={field.onChange}
                                    {...field}
                                />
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