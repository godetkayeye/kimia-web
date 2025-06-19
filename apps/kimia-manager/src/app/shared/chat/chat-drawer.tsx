'use client'

import { useState, useRef, useEffect } from 'react'
import { Avatar, Text, Badge, Tooltip, ActionIcon, Dropdown, Input } from 'rizzui'
import {
    PiXBold,
    PiCaretDownBold,
    PiTrashBold,
    PiDownloadBold,
    PiGearBold,
    PiMagnifyingGlassBold,
    PiUserBold,
    PiChatCircleBold,
    PiUsersBold
} from 'react-icons/pi'
import SimpleBar from '@core/ui/simplebar'
import { useChat, Contact } from './chat-context'
import cn from '@core/utils/class-names'
import { useFocusReturn } from '@core/ui/carbon-menu/popover/use-focus-return'
import AdvancedEditor from './components/advanced-editor'
import { BsThreeDotsVertical } from 'react-icons/bs'
import { ContactType } from '@core/config/enums'
import { useGetMembersQuery } from '@core/services/memberQuery'
import { useGetDepartmentsQuery } from '@core/services/departmentQuery'
import { useTranslations } from 'next-intl'

type Message = {
    id: string;
    content: string;
    sender: 'user' | 'ai';
    timestamp: Date;
};

export default function ChatDrawer() {
    const t = useTranslations('common.chat')
    
    const { 
        isOpen, 
        closeChat, 
        width, 
        setWidth, 
        activeContact, 
        setActiveContact, 
        contacts, 
        setContacts 
    } = useChat()
    
    // Récupérer les membres et départements depuis l'API
    const { data: members = [], isLoading: isLoadingMembers } = useGetMembersQuery({})
    const { data: departments = [], isLoading: isLoadingDepartments } = useGetDepartmentsQuery({})
    
    const [messages, setMessages] = useState<Message[]>([
        {
            id: '1',
            content: t('welcome-bot'),
            sender: 'ai',
            timestamp: new Date()
        }
    ])
    const [input, setInput] = useState('')
    const [isLoading, setIsLoading] = useState(false)
    const [isResizing, setIsResizing] = useState(false)
    const messagesEndRef = useRef<HTMLDivElement>(null)
    const drawerRef = useRef<HTMLDivElement>(null)
    const inputRef = useRef<HTMLInputElement>(null)
    
    // État pour la recherche
    const [searchTerm, setSearchTerm] = useState('')
    const [showContactSearch, setShowContactSearch] = useState(false)
    
    // Suggestions rapides pour l'opérateur
    const quickSuggestions = [
        t('quick-suggestions.help-order'),
        t('quick-suggestions.product-info'),
        t('quick-suggestions.delivery-questions')
    ]
    
    // Initialiser les contacts et le contact actif
    useEffect(() => {
        const botContact: Contact = {
            id: 'bot1',
            name: 'Kimi Bot',
            type: ContactType.BOT,
            status: 'online'
        }
        if (members.length > 0 && departments.length > 0) {
            // Créer la liste des contacts à partir des données réelles
            
            const memberContacts: Contact[] = members.map(member => ({
                id: member.id.toString(),
                name: member.fullName || `${member.firstname} ${member.lastname}`,
                type: ContactType.MEMBER,
                status: member.isActive ? 'online' : 'offline',
                profile: member.profile?.label || '',
                avatar: member?.photo?.contentUrl || ""
            }))
            
            const departmentContacts: Contact[] = departments.map(dept => ({
                id: dept.id,
                name: dept.name,
                type: ContactType.DEPARTMENT
            }))
            
            // Combiner tous les contacts
            const allContacts = [botContact, ...memberContacts, ...departmentContacts]
            
            // Mettre à jour le contexte
            setContacts(allContacts)
        } else {
            setContacts([botContact])
        }
    }, [members, departments, setContacts])

    // Deuxième useEffect pour gérer le contact actif
    useEffect(() => {
        // Si aucun contact actif n'est défini mais que nous avons des contacts
        if (!activeContact && contacts.length > 0) {
            // Trouver le contact bot
            const botContact = contacts.find(contact => contact.type === ContactType.BOT)
            if (botContact) {
                setActiveContact(botContact)
            } else {
                // Ou utiliser le premier contact disponible
                setActiveContact(contacts[0])
            }
        }
    }, [contacts, activeContact, setActiveContact])

    // Filtrer les contacts en fonction du terme de recherche
    const filteredContacts = contacts.filter(contact => 
        contact.name.toLowerCase().includes(searchTerm.toLowerCase())
    )

    // Fonction pour changer de contact
    const changeContact = (contact: Contact) => {
        setActiveContact(contact)
        setShowContactSearch(false)
        
        // Réinitialiser la conversation avec un message de bienvenue
        let welcomeMessage = t('welcome-bot')
        
        if (contact.type === ContactType.MEMBER) {
            welcomeMessage = t('welcome-member', { name: contact.name })
        } else if (contact.type === ContactType.TEAM || contact.type === ContactType.DEPARTMENT || contact.type === ContactType.CHANNEL) {
            welcomeMessage = t('welcome-channel', { name: contact.name })
        }
        
        setMessages([{
            id: generateId(),
            content: welcomeMessage,
            sender: 'ai',
            timestamp: new Date()
        }])
    }

    // Fonction pour générer un ID unique
    const generateId = () => Math.random().toString(36).substring(2, 9)

    // Focus sur l'input quand le drawer s'ouvre
    useEffect(() => {
        if (isOpen && inputRef.current) {
            // Petit délai pour s'assurer que le drawer est complètement ouvert
            setTimeout(() => {
                inputRef.current?.focus()
            }, 300)
        }
    }, [isOpen])

    // Utiliser useFocusReturn pour gérer le focus quand le drawer se ferme
    useFocusReturn({
        opened: isOpen,
        shouldReturnFocus: true
    })

    // Fonction pour envoyer un message
    const sendMessage = async (messageContent = input) => {
        if (!messageContent.trim()) return

        // Ajouter le message de l'utilisateur
        const userMessage: Message = {
            id: generateId(),
            content: messageContent,
            sender: 'user',
            timestamp: new Date()
        }

        setMessages((prev) => [...prev, userMessage])
        setInput('')
        setIsLoading(true)

        // Simuler une réponse de l'IA (à remplacer par un appel API réel)
        setTimeout(() => {
            const aiResponse: Message = {
                id: generateId(),
                content: `Je comprends votre question sur "${messageContent}". Je travaille sur une réponse pertinente.`,
                sender: 'ai',
                timestamp: new Date()
            }

            setMessages((prev) => [...prev, aiResponse])
            setIsLoading(false)
        }, 1000)
    }

    // Fonction pour envoyer une suggestion rapide
    const sendQuickSuggestion = (suggestion: string) => {
        sendMessage(suggestion)
    }

    // Faire défiler vers le bas lorsque de nouveaux messages arrivent
    useEffect(() => {
        messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
    }, [messages])

    // Gestion du redimensionnement
    const startResizing = (e: React.MouseEvent) => {
        e.preventDefault()
        setIsResizing(true)
    }

    useEffect(() => {
        const handleMouseMove = (e: MouseEvent) => {
            if (!isResizing) return

            // Calculer la nouvelle largeur en fonction de la position de la souris
            const newWidth = window.innerWidth - e.clientX

            // Limiter la largeur entre 300px et 800px
            const clampedWidth = Math.max(300, Math.min(800, newWidth))

            setWidth(clampedWidth)
        }

        const handleMouseUp = () => {
            setIsResizing(false)
        }

        if (isResizing) {
            document.addEventListener('mousemove', handleMouseMove)
            document.addEventListener('mouseup', handleMouseUp)
        }

        return () => {
            document.removeEventListener('mousemove', handleMouseMove)
            document.removeEventListener('mouseup', handleMouseUp)
        }
    }, [isResizing, setWidth])

    const [topHeight, setTopHeight] = useState(0)

    useEffect(() => {
        const updateHeight = () => {
            const screenHeight = window.innerHeight
            const screenWidth = window.innerWidth

            let headerHeight = 70 // Valeur par défaut
            if (screenWidth >= 1536) {
                // 2xl
                headerHeight = 82
            } else if (screenWidth >= 768) {
                // md
                headerHeight = 74
            } else if (screenWidth >= 640) {
                // sm
                headerHeight = 73
            }

            setTopHeight(screenHeight - headerHeight)
        }

        updateHeight() // première exécution
        window.addEventListener('resize', updateHeight)

        return () => window.removeEventListener('resize', updateHeight)
    }, [])

    const imageKimiBot = '/img/kimi-bot.png'

    return (
        <>
            {/* Overlay pour fermer le drawer sur mobile */}
            {isOpen && (
                <div
                    className="fixed inset-0 z-40 bg-black/50 xl:hidden"
                    onClick={closeChat}
                />
            )}

            {/* Conteneur principal avec transition */}
            <div
                className={cn(
                    'fixed right-0 top-[70px] sm:top-[73px] md:top-[74px] 2xl:top-[82px] z-40 flex transition-transform duration-300 ease-in-out',
                    isOpen ? 'translate-x-0' : 'translate-x-full'
                )}
                style={{ height: `${topHeight}px` }}
            >
                {/* Poignée de redimensionnement */}
                <div
                    className={cn(
                        'relative w-[3px] cursor-ew-resize bg-none hover:bg-gray-300 dark:bg-gray-600 dark:hover:bg-gray-500',
                        isResizing ? 'bg-primary dark:bg-primary' : ''
                    )}
                    onMouseDown={startResizing}
                    onDoubleClick={closeChat}
                    title="Double-cliquez pour fermer"
                >
                    <div className="absolute left-0 top-0 h-full w-full border-l border-r border-gray-300 dark:border-gray-500 opacity-50"></div>
                    {/* <div
                        className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 transform flex flex-col items-center gap-2">
                        <div className="h-1 w-1 rounded-full bg-gray-200 hover:bg-gray-300 dark:bg-gray-600 dark:hover:bg-gray-500 shadow-sm z-10"></div>
                    </div> */}
                </div>

                {/* Drawer principal */}
                <div
                    ref={drawerRef}
                    className="h-full bg-white shadow-xl dark:bg-gray-50 flex-shrink-0"
                    style={{ width: `${width}px` }}
                >
                    <div className="flex h-full flex-col">
                        {/* En-tête */}
                        <div className="flex items-center justify-between border-b p-2">
                            <div className="flex items-center gap-2">
                                <Avatar
                                    src={activeContact?.type === ContactType.BOT ? imageKimiBot : activeContact?.avatar || ""}
                                    name={activeContact?.name || "Assistant"}
                                    className="h-8 w-8"
                                />
                                <div className={'flex flex-col gap-0'}>
                                    <Text className="font-semibold text-md">
                                        {activeContact?.name || "Assistant"}
                                    </Text>
                                    <Text className="text-xs text-gray-500">
                                        {activeContact?.status && (
                                            <Badge 
                                                renderAsDot
                                                className={"mr-2"}
                                                color={activeContact.status === 'online' ? 'success' : 
                                                       activeContact.status === 'away' ? 'warning' : 'danger'}
                                            /> 
                                        )}
                                        {activeContact?.type === ContactType.BOT ? t('contact-types.bot') : 
                                         activeContact?.type === ContactType.MEMBER ? (activeContact.profile || t('contact-types.member')) :
                                         activeContact?.type === ContactType.TEAM ? t('contact-types.team') :
                                         activeContact?.type === ContactType.DEPARTMENT ? t('contact-types.department') : t('contact-types.channel')}
                                    </Text>
                                </div>
                            </div>
                            <div className="flex items-center gap-1">
                                <Tooltip content={t('options.search-contact')} placement="top">
                                    <Dropdown
                                        open={showContactSearch}
                                        onOpenChange={setShowContactSearch}
                                    >
                                        <Dropdown.Trigger>
                                            <ActionIcon
                                                variant="text"
                                                size="sm"
                                                className="h-8 w-8"
                                                onClick={() => setShowContactSearch(!showContactSearch)}
                                            >
                                                <PiCaretDownBold className="h-5 w-5" />
                                            </ActionIcon>
                                        </Dropdown.Trigger>
                                        <Dropdown.Menu className="w-64">
                                            <div className="p-2">
                                                <Input
                                                    type="search"
                                                    placeholder={t('search-placeholder')}
                                                    value={searchTerm}
                                                    onChange={(e) => setSearchTerm(e.target.value)}
                                                    className="mb-2"
                                                    autoFocus
                                                    prefix={<PiMagnifyingGlassBold className="h-4 w-4" />}
                                                    clearable
                                                    onClear={() => setSearchTerm('')}
                                                />
                                            </div>
                                            <SimpleBar style={{ maxHeight: '300px' }}>
                                                {isLoadingMembers || isLoadingDepartments ? (
                                                    <div className="px-4 py-3 text-center text-sm text-gray-500">
                                                        {t('loading-contacts')}
                                                    </div>
                                                ) : (
                                                    filteredContacts.map((contact) => (
                                                        <Dropdown.Item
                                                            key={contact.id}
                                                            className="flex items-center gap-2 px-2 py-2"
                                                            onClick={() => changeContact(contact)}
                                                        >
                                                            <Avatar
                                                                src={contact.type === ContactType.BOT ? imageKimiBot : contact?.avatar || ''}
                                                                name={contact.name}
                                                                size="sm"
                                                            />
                                                            <div className="flex flex-col">
                                                                <Text
                                                                    className="text-sm font-medium">{contact.name}</Text>
                                                                <div className="flex items-center gap-1">
                                                                    {contact.type === ContactType.BOT &&
                                                                        <PiChatCircleBold className="h-3 w-3" />}
                                                                    {contact.type === ContactType.MEMBER &&
                                                                        <PiUserBold className="h-3 w-3" />}
                                                                    {contact.type === ContactType.TEAM &&
                                                                        <PiUsersBold className="h-3 w-3" />}
                                                                    {contact.type === ContactType.DEPARTMENT &&
                                                                        <PiUsersBold className="h-3 w-3" />}
                                                                    {contact.type === ContactType.CHANNEL &&
                                                                        <PiChatCircleBold className="h-3 w-3" />}
                                                                    <Text className="text-xs text-gray-500">
                                                                        {contact.type === ContactType.BOT ? t('contact-types.bot') : 
                                                                            contact.type === ContactType.MEMBER ? (contact.profile || t('contact-types.member')) :
                                                                                contact.type === ContactType.TEAM ? t('contact-types.team') :
                                                                                    contact.type === ContactType.DEPARTMENT ? t('contact-types.department') : t('contact-types.channel')}
                                                                    </Text>
                                                                </div>
                                                            </div>
                                                            {contact.status && (
                                                                <Badge
                                                                    renderAsDot
                                                                    size="sm"
                                                                    color={contact.status === 'online' ? 'success' :
                                                                        contact.status === 'away' ? 'warning' : 'danger'}
                                                                    className="ml-auto"
                                                                />
                                                            )}
                                                        </Dropdown.Item>
                                                    ))
                                                )}
                                                {filteredContacts.length === 0 && !isLoadingMembers && !isLoadingDepartments && (
                                                    <div className="px-4 py-3 text-center text-sm text-gray-500">
                                                        {t('no-results')}
                                                    </div>
                                                )}
                                            </SimpleBar>
                                        </Dropdown.Menu>
                                    </Dropdown>
                                </Tooltip>
                                <Tooltip content={t('options.chat-options')} placement="top">
                                    <Dropdown>
                                        <Dropdown.Trigger>
                                            <ActionIcon
                                                variant="text"
                                                size="sm"
                                                className="h-8 w-8"
                                            >
                                                <BsThreeDotsVertical className="h-5 w-5" />
                                            </ActionIcon>
                                        </Dropdown.Trigger>
                                        <Dropdown.Menu className="w-48">
                                            <Dropdown.Item
                                                className="flex items-center gap-2"
                                                onClick={() => {
                                                    // Logique pour effacer l'historique
                                                    const welcomeMessage = activeContact?.type === ContactType.BOT
                                                        ? t('welcome-bot')
                                                        : t('welcome-member', { name: activeContact?.name || '' });
                                                    
                                                    setMessages([{
                                                        id: '1',
                                                        content: welcomeMessage,
                                                        sender: 'ai',
                                                        timestamp: new Date()
                                                    }])
                                                }}
                                            >
                                                <PiTrashBold className="h-4 w-4" />
                                                {t('options.clear-history')}
                                            </Dropdown.Item>
                                            <Dropdown.Item
                                                className="flex items-center gap-2"
                                                onClick={() => {
                                                    // Logique pour exporter la conversation
                                                    console.log('Exporter la conversation')
                                                }}
                                            >
                                                <PiDownloadBold className="h-4 w-4" />
                                                {t('options.export-conversation')}
                                            </Dropdown.Item>
                                            <Dropdown.Item
                                                className="flex items-center gap-2"
                                                onClick={() => {
                                                    // Logique pour les paramètres
                                                    console.log('Paramètres')
                                                }}
                                            >
                                                <PiGearBold className="h-4 w-4" />
                                                {t('options.settings')}
                                            </Dropdown.Item>
                                        </Dropdown.Menu>
                                    </Dropdown>
                                </Tooltip>
                                <ActionIcon
                                    variant="text"
                                    size="sm"
                                    className="h-8 w-8"
                                    onClick={closeChat}
                                >
                                    <PiXBold className="h-5 w-5" />
                                </ActionIcon>
                            </div>
                        </div>

                        {/* Zone de messages */}
                        <SimpleBar className="flex-grow p-3 max-h-[calc(100%-226px)]">
                            <div className="flex flex-col gap-3">
                                {messages.map((message) => (
                                    <div
                                        key={message.id}
                                        className={`flex ${
                                            message.sender === 'user' ? 'justify-end' : 'justify-start'
                                        }`}
                                    >
                                        <div
                                            className={`max-w-[80%] rounded-lg p-3 ${
                                                message.sender === 'user'
                                                    ? 'bg-primary text-white'
                                                    : 'bg-gray-100 dark:bg-gray-200'
                                            }`}
                                        >
                                            <Text>{message.content}</Text>
                                            <Text className="mt-1 text-xs opacity-70">
                                                {message.timestamp.toLocaleTimeString([], {
                                                    hour: '2-digit',
                                                    minute: '2-digit'
                                                })}
                                            </Text>
                                        </div>
                                    </div>
                                ))}
                                <div ref={messagesEndRef} />
                            </div>
                        </SimpleBar>

                        {/* Suggestions rapides */}
                        {activeContact?.type === ContactType.BOT && messages.length <= 2 && (
                            <div className="border-t p-2">
                                <Text className="mb-2 text-xs font-medium text-gray-500">{t('quick-suggestions.title')}</Text>
                                <div className="flex flex-wrap gap-2">
                                    {quickSuggestions.map((suggestion, index) => (
                                        <Badge
                                            key={index}
                                            size="sm"
                                            variant="outline"
                                            className="cursor-pointer hover:bg-gray-200"
                                            onClick={() => sendQuickSuggestion(suggestion)}
                                        >
                                            {suggestion}
                                        </Badge>
                                    ))}
                                </div>
                            </div>
                        )}

                        {/* Zone de saisie */}
                        <div className="border-t p-2">
                            <AdvancedEditor
                                value={input}
                                onChange={setInput}
                                onSend={() => sendMessage()}
                                isLoading={isLoading}
                            />
                        </div>
                    </div>
                </div>
            </div>
        </>
    )
}
