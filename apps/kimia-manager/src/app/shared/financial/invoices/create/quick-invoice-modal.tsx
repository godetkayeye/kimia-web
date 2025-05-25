import {Box, Button, Input, Modal, ModalSize, Select, Textarea} from "rizzui";
import {Controller, useForm} from "react-hook-form";
import {BoxOperationType} from "@/config/enums";
import {Box as BoxType} from "@/types";
import {useCreateBoxOperationMutation} from "@/services/boxOperationQuery.ts";
import toast from "react-hot-toast";
import {Client} from "@/types";
import {useEffect, useState, useRef} from "react";
import {useGetClientsQuery} from "@/services/clientQuery.ts";
import {IoChevronDownCircle, IoChevronUpCircleOutline} from "react-icons/io5";
import {motion, AnimatePresence} from "framer-motion";
import {useDebounce} from "@/hooks/use-debounce";
import {useCreateInvoiceMutation} from "@/services/invoiceQuery.ts";
import {InvoiceStatusEnum, PaymentMethodsEnum} from "@/types/invoice";
import {routes} from "@/config/routes"; // Ensure routes is imported

interface QuickInvoice {
    isOpen: boolean;
    onClose: () => void;
    boxes: BoxType[];
    modalSize?: ModalSize;
    initialData?: any; // Add initialData for pre-filling the form
    onSubmitData?: (data: any) => Promise<void>; // Add onSubmitData for handling submission
}

export default function QuickInvoiceModal({
                                              isOpen,
                                              onClose = () => {
                                              }, // Provide a default no-op function
                                              boxes,
                                              modalSize = null,
                                              initialData = {}, // Default to an empty object
                                              onSubmitData,
                                          }: QuickInvoice) {
    const [isClientInfoOpen, setIsClientInfoOpen] = useState(false);
    const {control, handleSubmit, reset, setValue, watch} = useForm({
        defaultValues: initialData,
    });
    const [createInvoice] = useCreateInvoiceMutation();
    const [searchTerm, setSearchTerm] = useState("");
    const debouncedSearch = useDebounce(searchTerm, 500);
    const {data: clients} = useGetClientsQuery(
        {search: debouncedSearch},
        {skip: debouncedSearch.length < 3}
    );

    const currentYear = new Date().getFullYear();

    const selectedPrefix = watch("prefix");

    const referenceInputRef = useRef<HTMLInputElement | null>(null);

    useEffect(() => {
        if (selectedPrefix) {
            setValue("reference", selectedPrefix);
            referenceInputRef.current?.focus();
        }
    }, [selectedPrefix, setValue]);

    useEffect(() => {
        if (clients && clients.length === 1) {
            onClientSelect(clients[0]);
        }
    }, [clients]);
    const [isLoading, setLoading] = useState(false);

    const onClientSelect = (client: Client) => {
        setValue("clientName", client.name);
        setValue("clientPhone", client.phone);
        setValue("clientEmail", client.email);
        setValue("client", `/api/clients/${client.id}`);
        setSearchTerm("");
    };

    const onSubmit = async (data: any) => {
        setLoading(true);
        if (onSubmitData) {
            await onSubmitData(data);
            reset();
            onClose();
        } else {
            try {
                const response = await createInvoice({
                    items: [data.reason],
                    amount: parseFloat(data.amount),
                    payout: parseFloat(data.amount),
                    currency: "/api/currencies/CYVDDW0320113257",
                    paymentMethod: data.paymentMethod.value as PaymentMethodsEnum,
                    isProforma: false,
                    status: InvoiceStatusEnum.PAID,
                    reason: data.reason,
                    paymentReference: data.reference,
                    box: "/api/boxes/" + data.box.value,
                    clientName: data.clientName,
                    clientPhone: data.clientPhone,
                    clientEmail: data.clientEmail,
                    clientAddress: "Kinshasa - RDC",
                    withOperation: true,
                }).unwrap();

                toast.success("Reçu créé avec succès");
                reset();
                window.location.href = `${routes.financial.invoices.builder(String(response.id))}`; // Convert response.id to string
                onClose();
            } catch (error) {
                toast.error("Erreur lors de la création du reçu");
            } finally {
                setLoading(false); // Stop loading animation
            }
        }
    };

    const [selectedBox, setSelectedBox] = useState<BoxType | null>(null);

    return (
        <Modal isOpen={isOpen} onClose={onClose} size={modalSize}>
            <div className="m-auto px-5 py-4">
                <h3 className="mb-4 text-lg font-medium text-gray-900">
                    {onSubmitData ? "Modifier le reçu" : "Nouveau reçu"}
                </h3>
                <form isLoading={isLoading} onSubmit={handleSubmit(onSubmit)} className="space-y-4">
                    <Controller
                        name="box"
                        control={control}
                        rules={{required: true}}
                        render={({field}) => (
                            <div className="space-y-2">
                                <Select
                                    label="Caisse"
                                    options={boxes
                                        .filter((box) => box.name.toLowerCase().includes("silikin")) // Filter boxes containing "silikin"
                                        .map((box) => ({value: box.id, label: box.name}))
                                    }
                                    onChange={(e: any) => {
                                        field.onChange(e);
                                        setSelectedBox(
                                            boxes.find((box) => box.id === e?.value) || null
                                        );
                                    }}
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
                          <span className="text-lg font-semibold text-primary">
                            {selectedBox.name.charAt(0)}
                          </span>
                                                </motion.div>
                                                <motion.div
                                                    initial={{opacity: 0}}
                                                    animate={{opacity: 1}}
                                                    transition={{delay: 0.2}}
                                                >
                                                    <h4 className="font-medium">{selectedBox.name}</h4>
                                                    <p className="text-sm text-gray-500">
                                                        Solde: {selectedBox.balance}{" "}
                                                        {selectedBox.currency?.code}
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
                            name="prefix"
                            control={control}
                            rules={{required: true}}
                            render={({field}) => (
                                <Select
                                    label="Prefix du reçu"
                                    options={[
                                        {
                                            value: `CTX-DIGI/${currentYear}/`,
                                            label: `CTX-DIGI/${currentYear}/`,
                                        },
                                        {
                                            value: `ACTG/${currentYear}/`,
                                            label: `ACTG/${currentYear}/`,
                                        },
                                    ]}
                                    onChange={(selectedOption: {
                                        value: string
                                    }) => field.onChange(selectedOption.value)}
                                    value={field.value ? {value: field.value, label: field.value} : null}
                                />
                            )}
                        />
                        <Controller
                            name="reference"
                            control={control}
                            render={({field}) => (
                                <Input
                                    label="Référence"
                                    {...field}
                                    ref={(el) => {
                                        field.ref(el);
                                        referenceInputRef.current = el;
                                    }}
                                    value={field.value || ""}
                                    onChange={(e) => field.onChange(e.target.value)}
                                />
                            )}
                        />
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                        <Controller
                            name="paymentMethod"
                            control={control}
                            rules={{required: true}}
                            render={({field}) => (
                                <Select
                                    label="Méthode de paiement"
                                    options={[
                                        {value: PaymentMethodsEnum.CASH, label: "Espèces"},
                                        {value: PaymentMethodsEnum.CARD, label: "Carte"},
                                        // { value: PaymentMethodsEnum.TRANSFER, label: 'Virement' },
                                        // { value: PaymentMethodsEnum.CHECK, label: 'Chèque' },
                                        // { value: PaymentMethodsEnum.OTHER, label: 'Autre' },
                                    ]}
                                    {...field}
                                />
                            )}
                        />
                        <Controller
                            name="amount"
                            control={control}
                            rules={{required: true}}
                            render={({field}) => (
                                <Input
                                    type="number"
                                    label="Montant"
                                    suffix={selectedBox?.currency.code || ""}
                                    {...field}
                                />
                            )}
                        />
                    </div>

                    <Controller
                        name="reason"
                        control={control}
                        render={({field}) => <Textarea label="Raison" {...field} />}
                    />

                    <div className="border-t pt-4 mt-4">
                        <motion.div
                            className="flex items-center justify-between cursor-pointer"
                            onClick={() => setIsClientInfoOpen(!isClientInfoOpen)}
                            whileHover={{scale: 1.01}}
                            whileTap={{scale: 0.99}}
                        >
                            <h4 className="text-sm font-medium text-gray-700">
                                Informations client
                            </h4>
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
                                                        <p className="font-medium">{client.name}</p>
                                                        <p className="text-sm text-gray-500">
                                                            {client.phone}
                                                        </p>
                                                        <p className="text-sm text-gray-500">
                                                            {client.email}
                                                        </p>
                                                    </div>
                                                ))}
                                            </div>
                                        )}

                                        <Controller
                                            name="clientName"
                                            control={control}
                                            render={({field}) => (
                                                <Input label="Nom du client/ Intitulé" {...field} />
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
                        <Button variant="outline" onClick={onClose}>
                            Annuler
                        </Button>
                        <Button type="submit" isLoading={isLoading}>
                            Enregistrer
                        </Button>
                    </div>
                </form>
            </div>
        </Modal>
    );
}
