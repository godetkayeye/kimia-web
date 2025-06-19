import { useState, useRef, useEffect } from 'react'
import { Button, Avatar, ActionIcon, Tooltip } from 'rizzui'
import { LuSmile, LuHash, LuAtSign, LuSend } from 'react-icons/lu'
import { BsSlash } from 'react-icons/bs'
import SimpleBar from '@core/ui/simplebar'
import { ContactType } from '@core/config/enums'
import { useChat } from '@shared/chat/chat-context'
import { Contact } from '../chat-context'
import { useTranslations } from 'next-intl'
import { useGetMembersQuery } from '@core/services/memberQuery'
import { useGetClientsQuery } from '@core/services/clientQuery'

// Types pour les suggestions
type Suggestion = {
    id: string;
    name: string;
    type: 'user' | 'client' | 'guest' | 'module' | 'context' | 'action';
    avatar?: string;
};

// Données de test pour les modules, contextes et actions
const moduleSuggestions: Suggestion[] = [
    { id: 'm1', name: 'clients', type: 'module' },
    { id: 'm2', name: 'factures', type: 'module' },
    { id: 'm3', name: 'produits', type: 'module' },
    { id: 'm4', name: 'commandes', type: 'module' }
]

const contextSuggestions: Suggestion[] = [
    { id: 'c1', name: 'support', type: 'context' },
    { id: 'c2', name: 'vente', type: 'context' },
    { id: 'c3', name: 'marketing', type: 'context' },
    { id: 'c4', name: 'technique', type: 'context' }
]

const actionSuggestions: Suggestion[] = [
    { id: 'a1', name: 'créer', type: 'action' },
    { id: 'a2', name: 'rechercher', type: 'action' },
    { id: 'a3', name: 'modifier', type: 'action' },
    { id: 'a4', name: 'supprimer', type: 'action' }
]

const popularEmojis = ['😊', '👍', '🙏', '❤️', '👋', '🎉', '✅', '⭐', '🔥', '💯', '🤔', '👀', '💪', '🚀', '👏', '😂']

// Composant pour afficher les tooltips après 2 secondes de hover
function DelayedTooltip(
    {
        children,
        content,
        delay = 2000
    }: {
        children: React.ReactNode;
        content: string;
        delay?: number;
    }) {
    const [showTooltip, setShowTooltip] = useState(false)
    const [position, setPosition] = useState({ top: 0, left: 0 })
    const timeoutRef = useRef<NodeJS.Timeout | null>(null)

    const handleMouseEnter = (e: React.MouseEvent) => {
        // Enregistrer la position de la souris
        setPosition({
            top: e.clientY - 30,
            left: e.clientX
        })

        // Démarrer le timer
        timeoutRef.current = setTimeout(() => {
            setShowTooltip(true)
        }, delay)
    }

    const handleMouseLeave = () => {
        // Annuler le timer si la souris quitte l'élément
        if (timeoutRef.current) {
            clearTimeout(timeoutRef.current)
            timeoutRef.current = null
        }
        setShowTooltip(false)
    }

    // Nettoyer le timer lors du démontage
    useEffect(() => {
        return () => {
            if (timeoutRef.current) {
                clearTimeout(timeoutRef.current)
            }
        }
    }, [])

    return (
        <span
            className="relative inline-block"
            onMouseEnter={handleMouseEnter}
            onMouseLeave={handleMouseLeave}
        >
            {children}

            {showTooltip && (
                <div
                    className="fixed z-50 bg-gray-900 text-white text-xs rounded py-1 px-2 transform -translate-x-1/2"
                    style={{
                        top: position.top,
                        left: position.left,
                        pointerEvents: 'none'
                    }}
                >
                    {content}
                </div>
            )}
        </span>
    )
}

export default function AdvancedEditor(
    {
        value,
        onChange,
        onSend,
        isLoading
    }: {
        value: string;
        onChange: (value: string) => void;
        onSend: () => void;
        isLoading: boolean;
    }) {
    const t = useTranslations('common.chat')
    const [showEmojis, setShowEmojis] = useState(false)
    const [showMentions, setShowMentions] = useState(false)
    const [showTags, setShowTags] = useState(false)
    const [showActions, setShowActions] = useState(false)
    const [searchTerm, setSearchTerm] = useState('')
    const editorRef = useRef<HTMLTextAreaElement>(null)
    const previewRef = useRef<HTMLDivElement>(null)
    const [isFocused, setIsFocused] = useState(false)
    const { activeContact, contacts } = useChat()

    // Récupérer les membres et clients depuis l'API
    const { data: members = [], isLoading: isLoadingMembers } = useGetMembersQuery({})
    const { data: clients = [], isLoading: isLoadingClients } = useGetClientsQuery({})

    const memberSuggestions: Suggestion[] = members.map(member => ({
        id: member.id.toString(),
        name: `${member.firstname} ${member.lastname}`,
        type: 'user',
        avatar: member.photo?.contentUrl
    }))

    const clientSuggestions: Suggestion[] = clients.map(client => ({
        id: client.id.toString(),
        name: client.fullName || `${client.firstname} ${client.lastname}`,
        type: 'client',
        avatar: client.avatar?.contentUrl
    }))

    // Combiner les suggestions d'utilisateurs
    const userSuggestions = [...memberSuggestions, ...clientSuggestions]

    // Gérer l'insertion d'emoji
    const insertEmoji = (emoji: string) => {
        if (!editorRef.current) return

        const start = editorRef.current.selectionStart
        const end = editorRef.current.selectionEnd

        const newValue = value.substring(0, start) + emoji + value.substring(end)
        onChange(newValue)

        // Remettre le focus et positionner le curseur après l'emoji
        setTimeout(() => {
            if (editorRef.current) {
                const newCursorPos = start + emoji.length
                editorRef.current.focus()
                editorRef.current.setSelectionRange(newCursorPos, newCursorPos)
            }
        }, 0)

        setShowEmojis(false)
    }

    // Gérer l'insertion de suggestion
    const insertSuggestion = (suggestion: Suggestion) => {
        if (!editorRef.current) return

        let prefix = ''
        let suffix = ''

        switch (suggestion.type) {
            case 'user':
            case 'client':
            case 'guest':
                prefix = '@'
                break
            case 'module':
            case 'context':
                prefix = '#'
                break
            case 'action':
                prefix = '/'
                break
        }

        const start = editorRef.current.selectionStart
        const text = value
        let startPos = start

        // Trouver le début du mot actuel
        while (startPos > 0 && text[startPos - 1] !== ' ' && text[startPos - 1] !== '\n') {
            startPos--
        }

        // Remplacer le texte entre startPos et start par la suggestion
        const newValue = text.substring(0, startPos) +
            prefix + suggestion.name + suffix +
            text.substring(start)

        onChange(newValue)

        // Remettre le focus et positionner le curseur après la suggestion
        setTimeout(() => {
            if (editorRef.current) {
                const newCursorPos = startPos + prefix.length + suggestion.name.length + suffix.length
                editorRef.current.focus()
                editorRef.current.setSelectionRange(newCursorPos, newCursorPos)
            }
        }, 0)

        // Fermer tous les popups
        setShowMentions(false)
        setShowTags(false)
        setShowActions(false)
    }

    // Gérer les événements clavier
    const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
        if (e.key === 'Enter' && !e.shiftKey) {
            e.preventDefault()
            onSend()
            return
        }

        // Vérifier si on tape @ pour les mentions
        if (e.key === '@') {
            setShowMentions(true)
            setShowTags(false)
            setShowActions(false)
            setSearchTerm('')
        }

        // Vérifier si on tape # pour les tags
        else if (e.key === '#') {
            setShowTags(true)
            setShowMentions(false)
            setShowActions(false)
            setSearchTerm('')
        }

        // Vérifier si on tape / pour les actions
        else if (e.key === '/') {
            setShowActions(true)
            setShowMentions(false)
            setShowTags(false)
            setSearchTerm('')
        }

        // Fermer les suggestions si on appuie sur Escape
        else if (e.key === 'Escape') {
            setShowMentions(false)
            setShowTags(false)
            setShowActions(false)
            setShowEmojis(false)
        }
    }

    // Mettre à jour le terme de recherche lors de la saisie
    const handleInput = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
        const content = e.target.value
        onChange(content)

        // Si un popup de suggestion est ouvert, mettre à jour le terme de recherche
        if (showMentions || showTags || showActions) {
            const curPos = e.target.selectionStart
            const text = content
            let startPos = curPos

            // Trouver le début du mot actuel
            while (startPos > 0 && text[startPos - 1] !== ' ' && text[startPos - 1] !== '\n' &&
            text[startPos - 1] !== '@' && text[startPos - 1] !== '#' && text[startPos - 1] !== '/') {
                startPos--
            }

            // Extraire le terme de recherche
            const term = text.substring(startPos, curPos)
            setSearchTerm(term)
        }
    }

    // Filtrer les suggestions en fonction du terme de recherche
    const filteredUsers = userSuggestions.filter(user =>
        user.name.toLowerCase().includes(searchTerm.toLowerCase())
    )

    const filteredContexts = contextSuggestions.concat(moduleSuggestions).filter(ctx =>
        ctx.name.toLowerCase().includes(searchTerm.toLowerCase())
    )

    const filteredActions = actionSuggestions.filter(action =>
        action.name.toLowerCase().includes(searchTerm.toLowerCase())
    )

    // Gérer le focus
    const handleFocus = () => {
        setIsFocused(true)
    }

    const handleBlur = () => {
        setIsFocused(false)
    }

    // Synchroniser le défilement entre le textarea et la prévisualisation
    const handleScroll = (e: React.UIEvent<HTMLTextAreaElement>) => {
        if (previewRef.current) {
            previewRef.current.scrollTop = e.currentTarget.scrollTop
        }
    }

    // Fonction pour analyser le texte et créer des éléments avec tooltips
    const renderFormattedText = () => {
        if (!value) return null

        // Regex pour identifier les différents types de texte
        const mentionRegex = /@(\w+)/g
        const tagRegex = /#(\w+)/g
        const actionRegex = /\/(\w+)/g

        // Trouver toutes les correspondances
        const mentions = Array.from(value.matchAll(mentionRegex))
        const tags = Array.from(value.matchAll(tagRegex))
        const actions = Array.from(value.matchAll(actionRegex))

        // Combiner et trier toutes les correspondances par position
        const allMatches = [
            ...mentions.map(match => ({ type: 'mention', match })),
            ...tags.map(match => ({ type: 'tag', match })),
            ...actions.map(match => ({ type: 'action', match }))
        ].sort((a, b) => (a.match.index || 0) - (b.match.index || 0))

        // Si aucune correspondance, retourner le texte brut
        if (allMatches.length === 0) {
            return <span>{value}</span>
        }

        // Construire les éléments React
        const elements: React.ReactNode[] = []
        let lastIndex = 0

        allMatches.forEach(({ type, match }, index) => {
            const matchIndex = match.index || 0
            const matchText = match[0]

            // Ajouter le texte avant la correspondance
            if (matchIndex > lastIndex) {
                elements.push(
                    <span key={`text-${index}`}>
                        {value.substring(lastIndex, matchIndex)}
                    </span>
                )
            }

            // Ajouter la correspondance avec tooltip
            let tooltipContent = ''
            let className = ''

            switch (type) {
                case 'mention':
                    tooltipContent = t('editor.mention-tooltip', {
                        name: match[1],
                        defaultValue: `Utilisateur: ${match[1]}`
                    })
                    className = 'text-blue-500 font-medium'
                    break
                case 'tag':
                    tooltipContent = t('editor.tag-tooltip', { tag: match[1], defaultValue: `Tag: ${match[1]}` })
                    className = 'text-green-500 font-medium'
                    break
                case 'action':
                    tooltipContent = t('editor.action-tooltip', {
                        action: match[1],
                        defaultValue: `Action: ${match[1]}`
                    })
                    className = 'text-purple-500 font-medium'
                    break
            }

            elements.push(
                <DelayedTooltip key={`${type}-${index}`} content={tooltipContent} delay={2000}>
                    <span className={className}>{matchText}</span>
                </DelayedTooltip>
            )

            lastIndex = matchIndex + matchText.length
        })

        // Ajouter le texte restant après la dernière correspondance
        if (lastIndex < value.length) {
            elements.push(
                <span key="text-end">
                    {value.substring(lastIndex)}
                </span>
            )
        }

        return <>{elements}</>
    }

    return (
        <div
            className={`relative rounded-lg border ${isFocused ? 'border-primary' : 'bg-gray-50 dark:bg-gray-100'} transition-colors duration-200 rounded-lg`}>
            {/* Textarea pour la saisie */}
            <div className="relative">
                <div className="flex">
                    <textarea
                        ref={editorRef}
                        value={value}
                        onChange={handleInput}
                        onKeyDown={handleKeyDown}
                        onFocus={handleFocus}
                        onBlur={handleBlur}
                        onScroll={handleScroll}
                        placeholder={activeContact?.type === ContactType.BOT
                            ? t('editor.placeholder-bot', { defaultValue: 'Posez votre question...' })
                            : t('editor.placeholder-default', { defaultValue: 'Écrivez votre message...' })
                        }
                        className="w-full caret-black dark:caret-white min-h-[150px] max-h-[200px] overflow-y-auto resize-none bg-transparent border-none px-2 pt-2 pb-12 outline-none dark:text-gray-800 text-left rounded-lg"
                        style={{
                            whiteSpace: 'pre-wrap',
                            fontFamily: 'inherit',
                            fontSize: '12px',
                            lineHeight: '1.3',
                            letterSpacing: '1px',
                            color: 'transparent'
                        }}
                    />

                    {/* Prévisualisation avec tooltips (visible et superposée au textarea) */}
                    <div
                        ref={previewRef}
                        className="absolute top-[0px] left-[0px] right-0 min-h-[150px] max-h-[200px] overflow-y-hidden px-2 pt-2 pb-12 pointer-events-none"
                        style={{
                            whiteSpace: 'pre-wrap',
                            fontFamily: 'inherit',
                            fontSize: '12px',
                            lineHeight: '1.3',
                            letterSpacing: '0.987px'
                        }}
                    >
                        {renderFormattedText()}
                    </div>
                </div>

                {/* Barre d'outils */}
                <div
                    className="absolute bottom-[1px] right-[1px] left-[1px] flex items-center justify-between px-2 bg-gray-50 dark:bg-gray-100 border-t border-gray-200 rounded-b-lg"
                >
                    <div className="flex gap-1.5">
                        <Tooltip content={t('editor.emoji-tooltip', { defaultValue: 'Insérer un emoji' })}
                                 placement="top" color="invert">
                            <ActionIcon
                                variant="text"
                                size="sm"
                                onClick={() => {
                                    setShowEmojis(!showEmojis)
                                    setShowMentions(false)
                                    setShowTags(false)
                                    setShowActions(false)
                                }}
                                className="text-gray-500 hover:text-gray-700 transition-colors h-5 w-5"
                            >
                                <LuSmile className="h-4 w-4" />
                            </ActionIcon>
                        </Tooltip>

                        <Tooltip content={t('editor.mention-button', { defaultValue: 'Mentionner quelqu\'un' })}
                                 placement="top" color="invert">
                            <ActionIcon
                                variant="text"
                                size="sm"
                                onClick={() => {
                                    setShowMentions(!showMentions)
                                    setShowEmojis(false)
                                    setShowTags(false)
                                    setShowActions(false)
                                    setSearchTerm('')
                                }}
                                className="text-gray-500 hover:text-gray-700 transition-colors h-5 w-5"
                            >
                                <LuAtSign className="h-4 w-4" />
                            </ActionIcon>
                        </Tooltip>

                        <Tooltip content={t('editor.tag-button', { defaultValue: 'Ajouter un tag' })} placement="top"
                                 color="invert">
                            <ActionIcon
                                variant="text"
                                size="sm"
                                onClick={() => {
                                    setShowTags(!showTags)
                                    setShowEmojis(false)
                                    setShowMentions(false)
                                    setShowActions(false)
                                    setSearchTerm('')
                                }}
                                className="text-gray-500 hover:text-gray-700 transition-colors h-5 w-5"
                            >
                                <LuHash className="h-4 w-4" />
                            </ActionIcon>
                        </Tooltip>

                        <Tooltip content={t('editor.action-button', { defaultValue: 'Exécuter une action' })}
                                 placement="top" color="invert">
                            <ActionIcon
                                variant="text"
                                size="sm"
                                onClick={() => {
                                    setShowActions(!showActions)
                                    setShowEmojis(false)
                                    setShowMentions(false)
                                    setShowTags(false)
                                    setSearchTerm('')
                                }}
                                className="text-gray-500 hover:text-gray-700 transition-colors h-5 w-5"
                            >
                                /
                            </ActionIcon>
                        </Tooltip>
                    </div>

                    <Button
                        variant="solid"
                        size="sm"
                        onClick={onSend}
                        isLoading={isLoading}
                        disabled={isLoading || !value.trim()}
                        className="rounded-md my-1 py-1.5 pr-3"
                    >
                        <LuSend size={14} />
                    </Button>
                </div>
            </div>

            <div className={'relative'}>
                {/* Popover pour les emojis */}
                {showEmojis && (
                    <div
                        className="absolute bottom-full left-0 mb-2 w-64 rounded-lg border bg-white p-3 shadow-lg dark:border-gray-600 dark:bg-gray-100 z-50">
                        <div
                            className="mb-2 text-sm font-medium">{t('editor.popular-emojis', { defaultValue: 'Emojis populaires' })}</div>
                        <div className="grid grid-cols-8 gap-1">
                            {popularEmojis.map((emoji, index) => (
                                <button
                                    key={index}
                                    className="flex h-8 w-8 items-center justify-center rounded-md hover:bg-gray-100 dark:hover:bg-gray-200"
                                    onClick={() => insertEmoji(emoji)}
                                >
                                    {emoji}
                                </button>
                            ))}
                        </div>
                    </div>
                )}

                {/* Popover pour les mentions */}
                {showMentions && (
                    <div
                        className="absolute bottom-full left-0 mb-2 w-64 max-h-64 overflow-auto rounded-lg border bg-white shadow-lg dark:border-gray-600 dark:bg-gray-100 z-50">
                        <div className="p-2 text-sm font-medium border-b dark:border-gray-600">
                            {t('editor.mention-title', { defaultValue: 'Mentionner quelqu\'un' })}
                        </div>
                        <SimpleBar style={{ maxHeight: '200px' }}>
                            {isLoadingMembers || isLoadingClients ? (
                                <div className="p-2 text-sm text-gray-500">{t('loading-contacts')}</div>
                            ) : filteredUsers.length > 0 ? (
                                filteredUsers.map(user => (
                                    <div
                                        key={user.id}
                                        className="flex items-center gap-2 p-2 hover:bg-gray-100 dark:hover:bg-gray-200 cursor-pointer"
                                        onClick={() => insertSuggestion(user)}
                                    >
                                        <Avatar
                                            src={user.avatar}
                                            name={user.name}
                                            size="sm"
                                        />
                                        <div>
                                            <div className="text-sm font-medium text-blue-500">@{user.name}</div>
                                            <div className="text-xs text-gray-500">
                                                {user.type === 'user'
                                                    ? t('contact-types.member')
                                                    : user.type === 'client'
                                                        ? t('editor.client-type', { defaultValue: 'Client' })
                                                        : t('editor.guest-type', { defaultValue: 'Invité' })
                                                }
                                            </div>
                                        </div>
                                    </div>
                                ))
                            ) : (
                                <div className="p-2 text-sm text-gray-500">{t('no-results')}</div>
                            )}
                        </SimpleBar>
                    </div>
                )}

                {/* Popover pour les tags */}
                {showTags && (
                    <div
                        className="absolute bottom-full left-0 mb-2 w-64 max-h-64 overflow-auto rounded-lg border bg-white shadow-lg dark:border-gray-600 dark:bg-gray-100 z-50">
                        <div className="p-2 text-sm font-medium border-b dark:border-gray-600">
                            {t('editor.tag-title', { defaultValue: 'Ajouter un tag' })}
                        </div>
                        <SimpleBar style={{ maxHeight: '200px' }}>
                            {filteredContexts.length > 0 ? (
                                filteredContexts.map(ctx => (
                                    <div
                                        key={ctx.id}
                                        className="flex items-center gap-2 p-2 hover:bg-gray-100 dark:hover:bg-gray-200 cursor-pointer"
                                        onClick={() => insertSuggestion(ctx)}
                                    >
                                        <div
                                            className="flex h-8 w-8 items-center justify-center rounded-full bg-gray-100 dark:bg-gray-200">
                                            <LuHash className="h-4 w-4" />
                                        </div>
                                        <div>
                                            <div className="text-sm font-medium text-green-500">#{ctx.name}</div>
                                            <div className="text-xs text-gray-500">
                                                {ctx.type === 'module'
                                                    ? t('editor.module-type', { defaultValue: 'Module' })
                                                    : t('editor.context-type', { defaultValue: 'Contexte' })
                                                }
                                            </div>
                                        </div>
                                    </div>
                                ))
                            ) : (
                                <div className="p-2 text-sm text-gray-500">{t('no-results')}</div>
                            )}
                        </SimpleBar>
                    </div>
                )}

                {/* Popover pour les actions */}
                {showActions && (
                    <div
                        className="absolute bottom-full left-0 mb-2 w-64 max-h-64 overflow-auto rounded-lg border bg-white shadow-lg dark:border-gray-600 dark:bg-gray-100 z-50">
                        <div className="p-2 text-sm font-medium border-b dark:border-gray-600">
                            {t('editor.action-title', { defaultValue: 'Exécuter une action' })}
                        </div>
                        <SimpleBar style={{ maxHeight: '200px' }}>
                            {filteredActions.length > 0 ? (
                                filteredActions.map(action => (
                                    <div
                                        key={action.id}
                                        className="flex items-center gap-2 p-2 hover:bg-gray-100 dark:hover:bg-gray-200 cursor-pointer"
                                        onClick={() => insertSuggestion(action)}
                                    >
                                        <div
                                            className="flex h-8 w-8 items-center justify-center rounded-full bg-gray-100 dark:bg-gray-200">
                                            <BsSlash className="h-4 w-4" />
                                        </div>
                                        <div className="text-sm font-medium text-purple-500">/{action.name}</div>
                                    </div>
                                ))
                            ) : (
                                <div className="p-2 text-sm text-gray-500">{t('no-results')}</div>
                            )}
                        </SimpleBar>
                    </div>
                )}
            </div>
        </div>
    )
}