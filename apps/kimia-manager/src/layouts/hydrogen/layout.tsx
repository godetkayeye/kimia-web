import Header from '@/layouts/hydrogen/header'
import Sidebar from '@/layouts/hydrogen/sidebar'
import ChatButton from '@shared/chat/chat-button'
import ChatDrawer from '@shared/chat/chat-drawer'
import { ChatProvider, useChat } from '@shared/chat/chat-context'
import cn from '@core/utils/class-names'

function HydrogenLayoutContent({ children }: { children: React.ReactNode }) {
    const { isOpen, width } = useChat()

    return (
        <main className="flex min-h-screen flex-grow">
            <Sidebar className="fixed hidden xl:block dark:bg-gray-50" />
            <div
                className="flex w-full flex-col xl:ms-[270px] xl:w-[calc(100%-270px)] 2xl:ms-72 2xl:w-[calc(100%-288px)]">
                <Header />
                <div
                    className="flex w-full flex-col transition-all duration-300 ease-in-out"
                    style={{
                        width: isOpen
                            ? `calc(100% - ${width}px)`
                            : 'calc(100%)',
                        marginRight: isOpen ? `${width}px` : 0
                    }}
                >
                    <div
                        className="flex flex-grow flex-col px-4 pb-6 pt-2 md:px-5 lg:px-6 lg:pb-8 3xl:px-8 3xl:pt-4 4xl:px-10 4xl:pb-9">
                        {children}
                    </div>
                </div>

                {/* Bouton flottant pour ouvrir le chat IA */}
                <ChatButton />

                {/* Drawer AI indépendant */}
                <ChatDrawer />
            </div>
        </main>
    )
}

export default function HydrogenLayout({
                                           children
                                       }: {
    children: React.ReactNode
}) {
    return (
        <ChatProvider>
            <HydrogenLayoutContent>
                {children}
            </HydrogenLayoutContent>
        </ChatProvider>
    )
}