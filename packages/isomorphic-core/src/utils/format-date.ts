import dayjs from 'dayjs';

export function formatDate(
    date?: Date,
    format: string = 'DD MMMM YYYY',
    locale: string = 'fr-FR'
): string {
    if (!date)
        return '';
    return dayjs(date).locale(locale).format(format);
}
