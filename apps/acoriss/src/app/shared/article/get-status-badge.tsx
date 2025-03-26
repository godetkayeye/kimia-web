import cn from '@core/utils/class-names';
import {Badge, Flex, Text} from 'rizzui';
import {replaceUnderscoreDash} from '@core/utils/replace-underscore-dash';

const statusColors = {
    success: ['text-green-dark', 'bg-green-dark'],
    warning: ['text-orange-dark', 'bg-orange-dark'],
    danger: ['text-red-dark', 'bg-red-dark'],
    default: ['text-gray-600', 'bg-gray-600'],
};

const allStatus = {
    a: statusColors.success,
}

const allStatusLabel = {
    a: "actif",
}

export type StatusTypes = keyof typeof allStatus;

export function getStatusBadge(status: string) {
    const statusLower = status.toLowerCase() as StatusTypes;
    if (statusLower in allStatus) {
        return (
            <Flex align="center" gap="2" className="w-auto">
                <Badge renderAsDot className={allStatus[statusLower][1]}/>
                <Text
                    className={cn('font-medium capitalize', allStatus[statusLower][0])}
                >
                    {allStatusLabel[statusLower]}
                </Text>
            </Flex>
        );
    }
    return (
        <Flex align="center" gap="2" className="w-auto">
            <Badge renderAsDot className="bg-gray-600"/>
            <Text className="font-medium capitalize text-gray-600">
                {allStatusLabel[statusLower]}
            </Text>
        </Flex>
    );
}
