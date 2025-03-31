import React from 'react'
import { DoubleSidedImage } from 'components/shared'
import { Button } from 'components/ui'

const Step1 = ({ onNext, onInvitation, setIsStarter }) => {
    return (
        <div className="text-center">
            <DoubleSidedImage
                className="mx-auto mb-8"
                src="/img/others/welcome.png"
                darkModeSrc="/img/others/welcome-dark.png"
                alt="Welcome"
            />
            <h3 className="mb-2">
                Bienvenue sur Kimia Manager
            </h3>
            <p className="text-base">
                Parlez-nous un peu de vous pour obtenir la meilleure expérience, ce ne prendra qu&apos;une minute ou deux.
            </p>
            <div className="mt-8 max-w-[350px] mx-auto">
                <Button className="mb-2" variant="solid" onClick={onNext} block>
                    Créer votre établissement
                </Button>
                <Button className="mb-2" variant="twoTone" onClick={onInvitation} block>
                    Réjoindre un établissement
                </Button>
                <Button variant="plain" onClick={() => setIsStarter(false)} block>
                    Quitter
                </Button>
            </div>
        </div>
    )
}

export default Step1
