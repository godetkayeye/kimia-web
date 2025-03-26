import cn from '@core/utils/class-names';
import {Badge, Flex, Text} from 'rizzui';

export function getBooleanBadge(status: boolean, labels: [string, string] = ['active', 'inactive']) {
    if (status) {
        return (
            <Flex align="center" gap="2" className="w-auto">
                <Badge renderAsDot className="bg-green-dark"/>
                <Text
                    className={cn('font-medium capitalize', 'text-green-dark')}
                >
                    {labels[0]}
                </Text>
            </Flex>
        );
    }
    return (
        <Flex align="center" gap="2" className="w-auto">
            <Badge renderAsDot className="bg-red-dark"/>
            <Text className="font-medium capitalize text-red-dark">
            {labels[1]}
            </Text>
        </Flex>
    );
}
