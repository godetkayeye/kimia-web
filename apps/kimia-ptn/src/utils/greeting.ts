export default function greeting(): string {
    const currentTime = new Date()
    const currentHour = currentTime.getHours()
    const splitAfternoon = 12
    const splitEvening = 17

    if (currentHour >= splitAfternoon && currentHour <= splitEvening)
        return 'Bon après-midi'
    else if (currentHour >= splitEvening)
        return 'Bonsoir'
    else
        return 'Bonjour'
}