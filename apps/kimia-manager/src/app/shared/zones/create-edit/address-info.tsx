import React, { useState, useMemo } from 'react'
import { Controller, useFormContext } from 'react-hook-form'
import { Select, Button, Modal } from 'rizzui'
import { useTranslations } from 'next-intl'
import { useGetAddressesQuery } from '@core/services/addressQuery'
import FormGroup from '@shared/form-group'
import { PiPlusBold } from 'react-icons/pi'
import AddressForm from '@shared/addresses/create-edit/address-form'
import { useCreateAddressMutation } from '@core/services/addressQuery'
import toast from 'react-hot-toast'
import { AddressTypeEnum } from '@core/types/address'

export default function AddressInfo({ className }: { className?: string }) {
    const t = useTranslations()
    const { data: addresses = [], isLoading: isLoadingAddresses } = useGetAddressesQuery({ filters: { 'isActive': true } })
    const [createAddress, { isLoading: isCreatingAddress }] = useCreateAddressMutation()
    const [isModalOpen, setIsModalOpen] = useState(false)

    const {
        control,
        formState: { errors },
        setValue
    } = useFormContext()

    // Utiliser useMemo pour éviter de recréer les options à chaque rendu
    const addressOptions = useMemo(() => {
        if (!addresses || isLoadingAddresses) return []

        const options = addresses.map((address) => ({
            value: address.id.toString(),
            label: address.formattedAddress || `${address.street}, ${address.city}`
        }))

        // Ajouter l'option pour créer une nouvelle adresse
        options.push({
            value: 'new',
            label: t('address.actions.createNew')
        })

        return options
    }, [addresses, isLoadingAddresses, t])

    const handleAddressChange = (selectedOption: any) => {
        if (selectedOption?.value === 'new') {
            setIsModalOpen(true)
            return
        }
        
        setValue('address', selectedOption?.value)
    }

    const handleCreateAddress = async (data: any) => {
        try {
            // Ajouter le type d'adresse par défaut si non spécifié
            if (!data.type) {
                data.type = AddressTypeEnum.OTHER
            }
            
            const result = await createAddress(data).unwrap()
            toast.success(t('address.notifications.created'))
            
            // Sélectionner automatiquement la nouvelle adresse
            setValue('address', result.id.toString())
            
            setIsModalOpen(false)
        } catch (error) {
            console.error('Erreur lors de la création de l\'adresse:', error)
            toast.error(t('common.errors.formSubmission'))
        }
    }

    return (
        <>
            <FormGroup
                title={t('zone.sections.addressInfo')}
                description={t('zone.sections.addressInfoDesc')}
                className={className}
            >
                <div className="col-span-full">
                    <Controller
                        name="address"
                        control={control}
                        render={({ field: { value } }) => (
                            <Select
                                label={t('zone.fields.address')}
                                placeholder={t('zone.placeholders.address')}
                                options={addressOptions}
                                value={addressOptions.find(option => option.value === value) || null}
                                onChange={handleAddressChange}
                                error={errors.address?.message as string}
                            />
                        )}
                    />
                </div>

                <div className="col-span-full flex justify-end">
                    <Button
                        variant="outline"
                        onClick={() => setIsModalOpen(true)}
                        className="mt-2"
                    >
                        <PiPlusBold className="me-2 h-4 w-4" strokeWidth={2} />
                        {t('address.actions.createNew')}
                    </Button>
                </div>
            </FormGroup>

            <Modal
                isOpen={isModalOpen}
                onClose={() => setIsModalOpen(false)}
                title={t('address.titles.create')}
                size="xl"
            >
                <div className="mb-6">
                    <AddressForm 
                        onSubmit={handleCreateAddress}
                        isLoading={isCreatingAddress}
                        onCancel={() => setIsModalOpen(false)}
                    />
                </div>
            </Modal>
        </>
    )
}