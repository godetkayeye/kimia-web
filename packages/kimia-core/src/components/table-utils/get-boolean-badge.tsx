import { Badge, Flex, Text } from 'rizzui';
import cn from '@core/utils/class-names';

const statusColors = {
    true: ['text-green-dark', 'bg-green-dark'],
    false: ['text-red-dark', 'bg-red-dark'],
};

export function getBooleanBadge(status: boolean, labels: [string, string] = ['Actif', 'Inactif']) {
    const colorStatus = status ? statusColors.true : statusColors.false;
    
    return (
        <Flex align="center" gap="2" className="w-auto">
            <Badge renderAsDot className={colorStatus[1]} />
            <Text className={cn('font-medium capitalize', colorStatus[0])}>
                {status ? labels[0] : labels[1]}
            </Text>
        </Flex>
    );
}