import SignInForm from './sign-in/sign-in-form.tsx';
import AuthWrapper from '@shared//auth-layout/auth-wrapper.tsx';
import {metaObject} from '@/config/site.config.tsx';

export const metadata = {
    ...metaObject('Se connecter'),
};

export default function SignIn() {
    return (
        <AuthWrapper
            title={
                <p className="text-center text-blue-900">Bienvenue à la PGC <br/>du Ministère des Postes, Télécommunications et Numérique</p>
            }
        >
            <SignInForm/>
        </AuthWrapper>
    );
}
