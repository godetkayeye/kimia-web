import {useState} from "react";
import {PiCheckCircleBold, PiClock, PiClockBold, PiPlusCircle} from "react-icons/pi";
import {Select, SelectOption, Text} from "rizzui";
import {useUpdateTaskStatusMutation} from "@/services/taskQuery.ts";
import toast from "react-hot-toast";

export function StatusSelect({id, selectItem, options}: {
    id?: number;
    selectItem?: string;
    options: SelectOption[];
}) {
    const [updateTaskStatus, {isLoading, error}] = useUpdateTaskStatusMutation();
    const selectItemValue = options.find((option) => option.value === selectItem)
    const [value, setValue] = useState(selectItemValue)

    const updateStatus = async (id: number, data: SelectOption) => {
        try {
            const response = await updateTaskStatus({id, data: {status: data.value}}).unwrap()
            if (response) {
                toast.success(`Status modifié avec succès !`)
                setValue(data)
            }
        } catch (err) {
            toast.error(err.data.detail)
        }
    }

    return (
        <Select
            dropdownClassName="!z-10"
            className="min-w-[140px]"
            placeholder="Select Role"
            options={options}
            value={value}
            onChange={(value: SelectOption) => updateStatus(id, value)}
            displayValue={(option: { value: string, label: string }) => renderOptionDisplayValue(option)}
        />
    )
}

function renderOptionDisplayValue(status: { value: any, label: any }) {
    switch (status.value) {
        case "C":
            return (
                <div className="flex items-center">
                    <PiClockBold className="shrink-0 fill-green-dark text-base"/>
                    <Text className="ms-1.5 text-sm font-medium text-gray-700">{status.label}</Text>
                </div>
            );
        case "X":
            return (
                <div className="flex items-center">
                    <PiPlusCircle className="shrink-0 rotate-45 fill-red-dark text-lg"/>
                    <Text className="ms-1.5 text-sm font-medium text-gray-700">{status.label}</Text>
                </div>
            );
        case "H":
            return (
                <div className="flex items-center">
                    <PiCheckCircleBold className="shrink-0 fill-green-dark text-lg"/>
                    <Text className="ms-1.5 text-sm font-medium text-gray-700">{status.label}</Text>
                </div>
            );
        case "P":
            return (
                <div className="flex items-center">
                    <PiClock className="shrink-0 fill-orange text-base"/>
                    <Text className="ms-1.5 text-sm font-medium text-gray-700">{status.label}</Text>
                </div>
            );
        default:
            return (
                <div className="flex items-center">
                    <PiCheckCircleBold className="shrink-0 fill-green text-base"/>
                    <Text className="ms-1.5 text-sm font-medium text-gray-700">{status.label}</Text>
                </div>
            );
    }
}
