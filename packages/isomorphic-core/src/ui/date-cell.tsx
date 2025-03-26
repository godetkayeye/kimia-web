import cn from '../utils/class-names';
import {formatDate} from '../utils/format-date';

interface DateCellProps {
    date: Date;
    className?: string;
    dateFormat?: string;
    dateClassName?: string;
    timeFormat?: string;
    timeClassName?: string;
    locale?: string;
}

export default function DateCell({
    date,
    className,
    timeClassName,
    dateClassName,
    dateFormat = 'DD MMM YYYY',
    timeFormat,
    locale = 'fr-FR',
}: DateCellProps) {
    return (
        <div className={cn('grid gap-1', className)}>
            <time
                dateTime={formatDate(date, 'YYYY-MM-DD', locale)}
                className={cn('font-medium text-gray-700', dateClassName)}
            >
                {formatDate(date, dateFormat, locale)}
            </time>
            {timeFormat && (
                <time
                    dateTime={formatDate(date, 'HH:mm:ss', locale)}
                    className={cn('text-[13px] text-gray-500', timeClassName)}
                >
                    {formatDate(date, timeFormat, locale)}
                </time>
            )}
        </div>
    );
}
