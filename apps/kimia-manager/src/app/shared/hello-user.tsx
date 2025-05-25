import {useTranslations} from "next-intl";

export default function HelloUser({name}: { name?: string }) {
    const t = useTranslations("wellcome.greeting");
    const currentTime = new Date()
    const currentHour = currentTime.getHours()
    const splitAfternoon = 12
    const splitEvening = 17

    let welcomeMsg = 'morning';
    if (currentHour >= splitAfternoon && currentHour <= splitEvening)
        welcomeMsg = 'afternoon';
    else if (currentHour >= splitEvening)
        welcomeMsg = 'evening';

    return (
        <>
            {t(welcomeMsg, {name: name ? ' ' + name : ''})}
        </>
    );
}
