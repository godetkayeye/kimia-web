import Image from 'next/image';
import UnderlineShape from '@core/components/shape/underline';
import SignUpForm from './sign-up-form';
import AuthWrapper from '@/app/shared/auth-layout/auth-wrapper';
import {metaObject} from '@/config/site.config';

export const metadata = {
    ...metaObject("S'inscrire"),
};

export default function SignUp() {
    return (
        <AuthWrapper
            title={
                <>
                    Créer un compte{' '}
                </>
            }
            description="En vous inscrivant, vous accéderez à des contenus exclusifs, des offres spéciales et serez parmi les premiers à découvrir nos actualités et nouveautés."
            bannerTitle="La manière la plus simple de gérer votre projet de construction."
            bannerDescription="Simplifiez votre quotidien grâce à notre solution intuitive et efficace."
            isSocialLoginActive={true}
            pageImage={
                <div className="relative mx-auto aspect-[4/3.37] w-[500px] xl:w-[620px] 2xl:w-[820px]">
                    <Image
                        src={'https://isomorphic-furyroad.s3.amazonaws.com/public/auth/sign-up.webp'}
                        alt="Sign Up Thumbnail"
                        fill
                        priority
                        sizes="(max-width: 768px) 100vw"
                        className="object-cover"
                    />
                </div>
            }
        >
            <SignUpForm/>
        </AuthWrapper>
    );
}
