import React, { useState } from 'react'
import { Card, Button } from 'components/ui'
import useThemeClass from 'utils/hooks/useThemeClass'
import { APP_NAME } from 'constants/app.constant'
import { useNavigate } from 'react-router-dom'
import { HiOutlineLockClosed } from 'react-icons/hi'

const quickStartList = [
    {
        label: 'Complétez vos informations de compte',
        desc: 'Renseignez vos informations pour compléter votre compte',
        btnText: 'Remplissez maintenant',
        id: '0',
        disabled: false,
        navigate: '/app/establishment/kyc-form',
    },
    {
        label: 'Créez votre premier espace de travail',
        desc: 'Nous recommandons un projet par espace de travail',
        btnText: 'Créer un espace de travail',
        id: '1',
        disabled: true,
        callBack: () => {},
    },
    {
        label: "Inviter les membres de l'équipe",
        desc: "Montrez à l'équipe ce que vous avez accompli jusqu'à présent.",
        btnText: 'Inviter',
        id: '2',
        disabled: true,
    },
]

const QuickStartItem = (props) => {
    const {
        title,
        desc,
        btnText,
        index,
        available,
        textTheme = '',
        borderTheme = '',
        path = '',
        callBack,
    } = props

    const navigate = useNavigate()

    const handleClick = () => {
        if (available) {
            callBack?.()
            if (path) {
                navigate(path)
            }
        }
    }

    return (
        <Card className="mb-4">
            <div className="md:flex items-center md:justify-between gap-4">
                <div className="flex items-center gap-4">
                    {!available ? (
                        <span className="text-3xl">
                            <HiOutlineLockClosed />
                        </span>
                    ) : (
                        <span
                            className={`font-semibold text-xl rounded-full border-2 min-w-[30px] h-[30px] flex items-center justify-center ${borderTheme} ${textTheme}`}
                        >
                            {index + 1}
                        </span>
                    )}
                    <div>
                        <h5>{title}</h5>
                        <p>{desc}</p>
                    </div>
                </div>
                <Button
                    disabled={!available}
                    variant="solid"
                    className="mt-4 md:mt-0"
                    size="sm"
                    onClick={handleClick}
                >
                    {btnText}
                </Button>
            </div>
        </Card>
    )
}

const QuickStart = () => {
    const { textTheme, borderTheme } = useThemeClass()

    const [completion] = useState([
        { value: '0', completed: false, current: true },
        { value: '1', completed: false, current: false },
        { value: '2', completed: false, current: false },
    ])

    return (
        <div>
            <h3 className="mb-2 text-center">
                <span>🚀 Allons vous installer avec </span>
                <span className={textTheme}>{APP_NAME}</span>
            </h3>
            <div className="mt-8 max-w-[800px] lg:min-w-[800px]">
                {quickStartList.map((item, index) => (
                    <QuickStartItem
                        index={index}
                        textTheme={textTheme}
                        borderTheme={borderTheme}
                        key={item.id}
                        title={item.label}
                        btnText={item.btnText}
                        desc={item.desc}
                        available={completion.some(
                            (c) =>
                                c.value === item.id &&
                                (c.completed || c.current)
                        )}
                        path={item.navigate}
                        callBack={item.callBack}
                    />
                ))}
            </div>
        </div>
    )
}

export default QuickStart
