import {Button, Input, Modal, ModalSize, Select, Textarea} from "rizzui";
import {Controller, useForm} from "react-hook-form";
import {BoxOperationType} from "@/config/enums";
import {Box as BoxType} from "@core/types/box";
import {useCreateBoxOperationMutation} from "@/services/boxOperationQuery";
import toast from "react-hot-toast";
import {Client} from "@core/types/client";
import {useEffect, useState} from "react";
import {useGetClientsQuery} from "@/services/clientQuery";
import {IoChevronDownCircle} from "react-icons/io5";
import {motion, AnimatePresence} from "framer-motion";
import {toCurrency} from "@core/utils/to-currency";
import Image from "next/image";
import {useGetCurrenciesQuery} from "@core/services/currencyQuery";
import {Currency} from "@core/types/currency";

interface OperationModalProps {
    isOpen: boolean;
    onClose: () => void;
    boxes: BoxType[];
    modalSize?: ModalSize;
}

export default function OperationModal({isOpen, onClose, boxes, modalSize}: OperationModalProps) {
    const [isClientInfoOpen, setIsClientInfoOpen] = useState(false);
    const {control, handleSubmit, reset, setValue} = useForm();
    const [createOperation] = useCreateBoxOperationMutation();
    const [searchTerm, setSearchTerm] = useState("");
    const {data: clients} = useGetClientsQuery({});
    const {data: currencies} = useGetCurrenciesQuery();

    useEffect(() => {
        if (clients && clients.length === 1) {
            onClientSelect(clients[0]);
        }
    }, [clients]);

    const onClientSelect = (client: Client) => {
        setValue("clientName", client.fullName);
        setValue("clientPhone", client.phone);
        setValue("clientEmail", client.email);
        setValue("client", `/api/clients/${client.id}`);
        setSearchTerm("");
    };

    const onSubmit = async (data: any) => {
        try {
            await createOperation({
                type: data.type.value,
                box: '/api/boxes/' + data.box.value,
                currency: '/api/currencies/' + data.currency.value,
                amount: parseFloat(data.amount),
                reason: data.reason,
                reference: data.reference,
                client: data.client,
                clientName: data.clientName,
                clientPhone: data.clientPhone,
                clientEmail: data.clientEmail
            }).unwrap();

            toast.success("Opération créée avec succès");
            reset();
            onClose();
        } catch (error) {
            toast.error("Erreur lors de la création de l'opération");
        }
    };

    const [selectedBox, setSelectedBox] = useState<BoxType | null>(null);
    const [selectedCurrency, setSelectedCurrency] = useState<Currency | null>(null);

    const operationTypeOptions = [
        {value: BoxOperationType.DEPOSIT, label: 'Dépôt'},
        {value: BoxOperationType.WITHDRAWAL, label: 'Retrait'},
        {value: BoxOperationType.TRANSFER, label: 'Transfert'},
        {value: BoxOperationType.EXCHANGE, label: 'Ajustement'},
        {value: BoxOperationType.PAYMENT, label: 'Paiement'},
    ];

    function handleChangeBox(e: any, field: any) {
        field.onChange(e);
        let box = setSelectedBox(boxes.find(box => box.id === e?.value) || null);
        //todo: changer la liste des opérations et des dévises en fonction de la caisse séléctionnée
    }

    return (
        <Modal isOpen={isOpen} onClose={onClose} size={modalSize}>
            <div className="m-auto px-5 py-4">
                <h3 className="mb-4 text-lg font-medium text-gray-900">Nouvelle opération</h3>
                <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
                    <Controller
                        name="box"
                        control={control}
                        rules={{required: true}}
                        render={({field}) => (
                            <div className="space-y-2">
                                <Select
                                    label="Caisse"
                                    options={boxes.map(box => ({value: box.id, label: box.name}))}
                                    onChange={e => handleChangeBox(e, field)}
                                    value={field.value}
                                />
                                <AnimatePresence>
                                    {selectedBox && (
                                        <motion.div
                                            initial={{opacity: 0, y: -10}}
                                            animate={{opacity: 1, y: 0}}
                                            exit={{opacity: 0, y: -10}}
                                            transition={{duration: 0.2}}
                                            className="p-3 border rounded-lg bg-gray-50"
                                        >
                                            <motion.div
                                                className="flex items-center gap-3"
                                                initial={{x: -20}}
                                                animate={{x: 0}}
                                                transition={{delay: 0.1}}
                                            >
                                                <motion.div
                                                    className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center"
                                                    whileHover={{scale: 1.05}}
                                                    whileTap={{scale: 0.95}}
                                                >
                                                    <Image
                                                        src={selectedBox.logo?.contentUrl || ''}
                                                        alt={selectedBox.name}
                                                        width={48}
                                                        height={48}
                                                        className="object-cover"
                                                    />
                                                </motion.div>
                                                <motion.div
                                                    initial={{opacity: 0}}
                                                    animate={{opacity: 1}}
                                                    transition={{delay: 0.2}}
                                                >
                                                    <h4 className="font-medium">{selectedBox.name}</h4>
                                                    <p className="text-sm text-gray-500">
                                                        Balance: {Object.entries(selectedBox.balance)
                                                        .map(([currency, balance]) => toCurrency(balance, currency))
                                                        .join(', ')}
                                                    </p>
                                                </motion.div>
                                            </motion.div>
                                        </motion.div>
                                    )}
                                </AnimatePresence>
                            </div>
                        )}
                    />
                    <div className="grid grid-cols-2 gap-4">
                        <Controller
                            name="type"
                            control={control}
                            rules={{required: true}}
                            render={({field}) => {
                                return (
                                    <Select
                                        label="Type d'opération"
                                        options={operationTypeOptions}
                                        {...field}
                                    />
                                );
                            }}
                        />
                        <Controller
                            name="reference"
                            control={control}
                            render={({field}) => (
                                <Input label="Référence" {...field} />
                            )}
                        />
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                        <Controller
                            name="amount"
                            control={control}
                            rules={{required: true}}
                            render={({field}) => (
                                <Input
                                    type="number"
                                    label="Montant"
                                    {...field}
                                />
                            )}
                        />
                        <Controller
                            name="currency"
                            control={control}
                            rules={{required: true}}
                            render={({field}) => (
                                <Select
                                    label="Devise"
                                    options={currencies?.map(c => ({value: c.id, label: c.name})) || []}
                                    onChange={(e: any) => {
                                        field.onChange(e);
                                        setSelectedCurrency(currencies?.find(c => c.id === e?.value) || null);
                                    }}
                                    value={field.value}
                                />
                            )}
                        />
                    </div>

                    <Controller
                        name="reason"
                        control={control}
                        render={({field}) => (
                            <Textarea label="Raison" {...field} />
                        )}
                    />

                    <div className="border-t pt-4 mt-4">
                        <motion.div
                            className="flex items-center justify-between cursor-pointer"
                            onClick={() => setIsClientInfoOpen(!isClientInfoOpen)}
                            whileHover={{scale: 1.01}}
                            whileTap={{scale: 0.99}}
                        >
                            <h4 className="text-sm font-medium text-gray-700">Informations client</h4>
                            <motion.div
                                animate={{rotate: isClientInfoOpen ? 180 : 0}}
                                transition={{duration: 0.3}}
                            >
                                <IoChevronDownCircle className="h-4 w-4"/>
                            </motion.div>
                        </motion.div>

                        <AnimatePresence>
                            {isClientInfoOpen && (
                                <motion.div
                                    initial={{height: 0, opacity: 0}}
                                    animate={{height: "auto", opacity: 1}}
                                    exit={{height: 0, opacity: 0}}
                                    transition={{duration: 0.3}}
                                    className="overflow-hidden"
                                >
                                    <div className="space-y-4 mt-4">
                                        <Input
                                            label="Rechercher un client (nom ou email)"
                                            value={searchTerm}
                                            onChange={(e) => setSearchTerm(e.target.value)}
                                            placeholder="Minimum 3 caractères..."
                                        />
                                        {clients && clients.length > 0 && (
                                            <div className="max-h-32 overflow-auto border rounded-lg p-2">
                                                {clients.map((client) => (
                                                    <div
                                                        key={client.id}
                                                        className="p-2 hover:bg-gray-100 cursor-pointer rounded"
                                                        onClick={() => onClientSelect(client)}
                                                    >
                                                        <p className="font-medium">{client.fullName}</p>
                                                        <p className="text-sm text-gray-500">{client.phone}</p>
                                                        <p className="text-sm text-gray-500">{client.email}</p>
                                                    </div>
                                                ))}
                                            </div>
                                        )}

                                        <Controller
                                            name="clientName"
                                            control={control}
                                            render={({field}) => (
                                                <Input label="Nom du client" {...field} />
                                            )}
                                        />
                                        <Controller
                                            name="clientPhone"
                                            control={control}
                                            render={({field}) => (
                                                <Input label="Téléphone" type="tel" {...field} />
                                            )}
                                        />
                                        <Controller
                                            name="clientEmail"
                                            control={control}
                                            render={({field}) => (
                                                <Input label="Email" type="email" {...field} />
                                            )}
                                        />
                                    </div>
                                </motion.div>
                            )}
                        </AnimatePresence>
                    </div>

                    <div className="flex justify-end gap-4 pt-2">
                        <Button variant="outline" onClick={onClose}>Annuler</Button>
                        <Button type="submit">Enregistrer</Button>
                    </div>
                </form>
            </div>
        </Modal>
    );
}