import AuthWrapper from '@shared//auth-layout/auth-wrapper.tsx';
import {metaObject} from '@/config/site.config.tsx';
import SignInForm from "@/app/sign-in/sign-in-form.tsx";

export const metadata = {
    ...metaObject('Se connecter'),
};

export default function SignIn() {
    return (
        <AuthWrapper
            title={<p className="text-center text-blue-900">Bienvenue sur Acoriss</p>}
        >
            <SignInForm/>
        </AuthWrapper>
    );
}
