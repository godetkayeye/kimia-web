import {getServerSession} from 'next-auth';
import {authOptions} from '@/app/api/auth/[...nextauth]/auth-options';

export async function updateSession(data: any) {
    const session = await getServerSession(authOptions);

    if (!session)
        throw new Error('Session not found');

    Object.assign(session, data);

    return session;
}
