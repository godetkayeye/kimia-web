import React, { useState } from 'react'
import { Textarea, Button, Tooltip, ActionIcon, Text, Badge, FieldError, Dropdown } from 'rizzui'
import { useTranslations } from 'next-intl'
import { HiOutlineInformationCircle, HiOutlineEye, HiOutlineEyeOff, HiOutlineChevronDown } from 'react-icons/hi'
import { FiPlus } from 'react-icons/fi'
import { BsHash } from 'react-icons/bs'
import { AiOutlineFunction } from 'react-icons/ai'
import cn from '@core/utils/class-names'
import { useGetSyntaxItemsQuery } from '@core/services/inGeneratorQuery'

type RefSyntaxEditorProps = {
    value: string
    onChange: (value: string) => void
    error?: string
    label?: React.ReactNode
    placeholder?: string
    className?: string
    labelClassName?: string
    errorClassName?: string
    helperText?: string
}

export default function RefSyntaxEditor(
    {
        value,
        onChange,
        error,
        label,
        placeholder,
        className,
        labelClassName,
        errorClassName,
        helperText
    }: RefSyntaxEditorProps) {
    const t = useTranslations()
    const [cursorPosition, setCursorPosition] = useState(0)
    const [textareaRef, setTextareaRef] = useState<HTMLTextAreaElement | null>(null)
    const [showPreview, setShowPreview] = useState(false)
    const [selectedItem, setSelectedItem] = useState<string>('')
    const [searchTerm, setSearchTerm] = useState('')

    // Utiliser RTK Query pour récupérer les éléments de syntaxe
    const { data: syntaxItemsData, isLoading } = useGetSyntaxItemsQuery()

    // Convertir les données de l'API en format utilisable par le composant
    const processedSyntaxItems = React.useMemo(() => {
        if (!syntaxItemsData) return {
            constants: [],
            functions: [],
            accessors: []
        }

        // Transformer les constantes
        const constants = Object.entries(syntaxItemsData.constants).map(([key, translationKey]) => ({
            key,
            description: t(translationKey as string)
        }))

        // Transformer les fonctions
        const functions = Object.entries(syntaxItemsData.functions).map(([key, translationKey]) => {
            // Déterminer les paramètres en fonction du type de fonction
            let params = ''
            if (key === 'counter') params = '(prefix, length)'
            else if (key === 'date') params = '(format)'
            else if (key === 'pad') params = '(length, char)'
            else if (key === 'substr') params = '(start, length)'
            else if (key === 'increment') params = '(start, step)'
            else if (key === 'concat') params = '(val1, val2, ...)'

            return {
                key,
                params,
                description: t(translationKey as string)
            }
        })

        // Pour les accesseurs, nous utilisons une liste par défaut car ils dépendent de l'entité
        const accessors = [
            { key: 'id', description: t('in_generator.accessors.id') },
            { key: 'name', description: t('in_generator.accessors.name') },
            { key: 'code', description: t('in_generator.accessors.code') }
        ]

        return {
            constants,
            functions,
            accessors
        }
    }, [syntaxItemsData, t])

    // Exemples de l'API
    const examples = syntaxItemsData?.examples || {
        'Simple': 'DEP-#year-%counter(department, 4)%',
        'Complex': 'DEP-#year/#month-%id+pad(5,0)%',
        'WithFunction': '%name+upper%/#year-%counter(5)%'
    }

    const handleTextareaChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
        onChange(e.target.value)
        setCursorPosition(e.target.selectionStart || 0)
    }

    const handleTextareaClick = (e: React.MouseEvent<HTMLTextAreaElement>) => {
        setCursorPosition(e.currentTarget.selectionStart || 0)
    }

    const insertAtCursor = (textToInsert: string) => {
        if (!textareaRef) return

        const newValue = value.substring(0, cursorPosition) + textToInsert + value.substring(cursorPosition)
        onChange(newValue)

        // Focus back on textarea after insertion and set cursor position after inserted text
        setTimeout(() => {
            if (textareaRef) {
                textareaRef.focus()
                const newPosition = cursorPosition + textToInsert.length
                textareaRef.setSelectionRange(newPosition, newPosition)
                setCursorPosition(newPosition)
            }
        }, 0)
    }

    const insertConstant = (constant: string) => {
        insertAtCursor(`#${constant}`)
    }

    const insertFunction = (func: string, params: string) => {
        insertAtCursor(`%${func}${params}%`)
    }

    const insertAccessor = (accessor: string) => {
        insertAtCursor(`%${accessor}%`)
    }

    const handleSelectChange = (value: string) => {
        setSelectedItem(value)

        // Parse the value to get category and item
        const [category, item] = value.split(':')

        if (category && item) {
            if (category === 'constant') {
                const constant = processedSyntaxItems.constants.find(c => c.key === item)
                if (constant) insertConstant(constant.key)
            } else if (category === 'function') {
                const func = processedSyntaxItems.functions.find(f => f.key === item)
                if (func) insertFunction(func.key, func.params || '')
            } else if (category === 'accessor') {
                const accessor = processedSyntaxItems.accessors.find(a => a.key === item)
                if (accessor) insertAccessor(accessor.key)
            }
        }

        // Reset selection after inserting
        setTimeout(() => setSelectedItem(''), 100)
    }

    const renderPreview = () => {
        if (!value) return null

        // Highlight different parts of the syntax
        const highlightedValue = value
            .replace(/#([a-zA-Z0-9]+)/g, '<span class="text-blue-600 font-medium">#$1</span>')
            .replace(/%([^%]+)%/g, '<span class="text-green-600 font-medium">%$1%</span>')
            .replace(/@([a-zA-Z0-9]+\.[a-zA-Z0-9.]+)/g, '<span class="text-purple-600 font-medium">@$1</span>')

        return (
            <div
                className="p-2 bg-gray-50 dark:bg-gray-800 rounded border border-gray-200 dark:border-gray-700 text-sm">
                <div dangerouslySetInnerHTML={{ __html: highlightedValue }} />
            </div>
        )
    }

    const renderExamples = () => {
        return (
            <div className="mt-3">
                <Text className="text-sm font-medium mb-1">{t('in_generator.examples.label')}:</Text>
                <div className="flex flex-wrap gap-2">
                    {Object.entries(examples).map(([label, exampleValue], index) => (
                        <Badge
                            key={index}
                            variant="outline"
                            className="cursor-pointer hover:bg-gray-100 dark:hover:bg-gray-800"
                            size="sm"
                            onClick={() => onChange(exampleValue)}
                        >
                            {label}
                        </Badge>
                    ))}
                </div>
            </div>
        )
    }

    // Créer les options pour le Select
    const selectOptions = React.useMemo(() => {
        const options = [
            { label: t('in_generator.selectPlaceholder'), value: '' }
        ]

        // Ajouter les constantes
        processedSyntaxItems.constants.forEach(constant => {
            options.push({
                label: `${t('in_generator.constant')}: #${constant.key}`,
                value: `constant:${constant.key}`
            })
        })

        // Ajouter les fonctions
        processedSyntaxItems.functions.forEach(func => {
            options.push({
                label: `${t('in_generator.function')}: %${func.key}${func.params || ''}%`,
                value: `function:${func.key}`
            })
        })

        // Ajouter les accesseurs
        processedSyntaxItems.accessors.forEach(accessor => {
            options.push({
                label: `${t('in_generator.accessor')}: %${accessor.key}%`,
                value: `accessor:${accessor.key}`,
            })
        })

        return options
    }, [processedSyntaxItems, t])

    // Filtrer les options en fonction du terme de recherche
    const filteredOptions = React.useMemo(() => {
        if (!searchTerm) return selectOptions

        return selectOptions.filter(option =>
            option.label.toLowerCase().includes(searchTerm.toLowerCase())
        )
    }, [selectOptions, searchTerm])

    return (
        <div className={cn('ref-syntax-editor', className)}>
            <div className="flex items-center justify-between mb-1.5">
                {label && (
                    <div className="flex items-center">
                        <label
                            className={cn('block text-sm font-medium text-gray-700 dark:text-gray-600', labelClassName)}>
                            {label}
                        </label>
                        <Tooltip
                            content={
                                <div className="w-80 p-3">
                                    <Text className="font-medium mb-2">{t('in_generator.helpTitle')}</Text>
                                    <Text className="text-sm mb-3">{t('in_generator.helpDescription')}</Text>
                                    <div className="space-y-2">
                                        <Text className="text-xs font-medium">{t('in_generator.syntax')}:</Text>
                                        <ul className="text-xs space-y-1 list-disc pl-4">
                                            <li><code
                                                className="bg-gray-100 dark:bg-gray-800 px-1 rounded">#constant</code> - {t('in_generator.syntaxConstant')}
                                            </li>
                                            <li><code
                                                className="bg-gray-100 dark:bg-gray-800 px-1 rounded">%accessor%</code> - {t('in_generator.syntaxAccessor')}
                                            </li>
                                            <li><code
                                                className="bg-gray-100 dark:bg-gray-800 px-1 rounded">%function(params)%</code> - {t('in_generator.syntaxFunction')}
                                            </li>
                                            <li><code
                                                className="bg-gray-100 dark:bg-gray-800 px-1 rounded">%accessor+function%</code> - {t('in_generator.syntaxCombined')}
                                            </li>
                                        </ul>
                                    </div>
                                </div>
                            }
                            placement="top"
                            color="invert"
                        >
                            <ActionIcon
                                variant="text"
                                rounded="full"
                                size="sm"
                                className="ms-1 text-gray-500 hover:text-gray-900"
                            >
                                <HiOutlineInformationCircle className="h-4 w-4" />
                            </ActionIcon>
                        </Tooltip>
                    </div>
                )}
            </div>

            <div className="mb-2 mt-2">
                {showPreview && renderPreview()}
            </div>

            <div
                className="ref-syntax-toolbar border border-muted rounded-t-md bg-gray-50 dark:bg-gray-800 p-2 flex flex-wrap items-center justify-between">
                <div className="flex flex-wrap gap-1 overflow-x-auto">
                    {processedSyntaxItems.constants.slice(0, 5).map((constant) => (
                        <Tooltip
                            key={constant.key}
                            content={constant.description}
                            placement="top"
                            color="invert"
                        >
                            <Button
                                variant="text"
                                size="sm"
                                className="h-7 px-2"
                                onClick={() => insertConstant(constant.key)}
                            >
                                <BsHash className="h-3.5 w-3.5 mr-1" />
                                {constant.key}
                            </Button>
                        </Tooltip>
                    ))}

                    <div className="h-7 w-px bg-gray-200 dark:bg-gray-700 mx-1"></div>

                    {processedSyntaxItems.functions.slice(0, 5).map((func) => (
                        <Tooltip
                            key={func.key}
                            content={`${func.description} ${func.params || ''}`}
                            placement="top"
                            color="invert"
                        >
                            <Button
                                variant="text"
                                size="sm"
                                className="h-7 px-2"
                                onClick={() => insertFunction(func.key, func.params || '')}
                            >
                                <AiOutlineFunction className="h-3.5 w-3.5 mr-1" />
                                {func.key}
                            </Button>
                        </Tooltip>
                    ))}

                    <div className="h-7 w-px bg-gray-200 dark:bg-gray-700 mx-1"></div>

                    {processedSyntaxItems.accessors.map((accessor) => (
                        <Tooltip
                            key={accessor.key}
                            content={accessor.description}
                            placement="top"
                            color="invert"
                        >
                            <Button
                                variant="text"
                                size="sm"
                                className="h-7 px-2"
                                onClick={() => insertAccessor(accessor.key)}
                            >
                                <FiPlus className="h-3.5 w-3.5 mr-1" />
                                {accessor.key}
                            </Button>
                        </Tooltip>
                    ))}
                </div>

                <div className="flex items-center gap-2">
                    {/* Dropdown pour les constantes */}
                    <Dropdown>
                        <Dropdown.Trigger>
                            <Button 
                                variant="outline" 
                                size="sm"
                                className="h-8 px-3"
                            >
                                <BsHash className="h-3.5 w-3.5 mr-1" />
                                {t('in_generator.constants.label')}
                                <HiOutlineChevronDown className="h-3.5 w-3.5 ml-1" />
                            </Button>
                        </Dropdown.Trigger>
                        <Dropdown.Menu className="max-h-60 overflow-y-auto">
                            {processedSyntaxItems.constants.map((constant) => (
                                <Dropdown.Item 
                                    key={constant.key}
                                    className="flex items-center gap-2 text-sm"
                                    onClick={() => insertConstant(constant.key)}
                                >
                                    <BsHash className="h-3.5 w-3.5" />
                                    <span>{constant.key}</span>
                                </Dropdown.Item>
                            ))}
                        </Dropdown.Menu>
                    </Dropdown>

                    {/* Dropdown pour les fonctions */}
                    <Dropdown>
                        <Dropdown.Trigger>
                            <Button 
                                variant="outline" 
                                size="sm"
                                className="h-8 px-3"
                            >
                                <AiOutlineFunction className="h-3.5 w-3.5 mr-1" />
                                {t('in_generator.functions.label')}
                                <HiOutlineChevronDown className="h-3.5 w-3.5 ml-1" />
                            </Button>
                        </Dropdown.Trigger>
                        <Dropdown.Menu className="max-h-60 overflow-y-auto">
                            {processedSyntaxItems.functions.map((func) => (
                                <Dropdown.Item 
                                    key={func.key}
                                    className="flex items-center gap-2 text-sm"
                                    onClick={() => insertFunction(func.key, func.params || '')}
                                >
                                    <AiOutlineFunction className="h-3.5 w-3.5" />
                                    <span>{func.key}{func.params}</span>
                                </Dropdown.Item>
                            ))}
                        </Dropdown.Menu>
                    </Dropdown>

                    {/* Dropdown pour les accesseurs */}
                    <Dropdown>
                        <Dropdown.Trigger>
                            <Button 
                                variant="outline" 
                                size="sm"
                                className="h-8 px-3"
                            >
                                <FiPlus className="h-3.5 w-3.5 mr-1" />
                                {t('in_generator.accessors.label')}
                                <HiOutlineChevronDown className="h-3.5 w-3.5 ml-1" />
                            </Button>
                        </Dropdown.Trigger>
                        <Dropdown.Menu className="max-h-60 overflow-y-auto">
                            {processedSyntaxItems.accessors.map((accessor) => (
                                <Dropdown.Item 
                                    key={accessor.key}
                                    className="flex items-center gap-2 text-sm"
                                    onClick={() => insertAccessor(accessor.key)}
                                >
                                    <FiPlus className="h-3.5 w-3.5" />
                                    <span>{accessor.key}</span>
                                </Dropdown.Item>
                            ))}
                        </Dropdown.Menu>
                    </Dropdown>

                    {/* Bouton d'aperçu */}
                    <Tooltip
                        content={showPreview ? t('in_generator.hidePreview') : t('in_generator.showPreview')}
                        placement="top"
                        color="invert"
                    >
                        <ActionIcon
                            variant="outline"
                            rounded="lg"
                            size="sm"
                            className="text-gray-500 hover:text-gray-900"
                            onClick={() => setShowPreview(!showPreview)}
                        >
                            {showPreview ? <HiOutlineEyeOff className="h-4 w-4" /> :
                                <HiOutlineEye className="h-4 w-4" />}
                        </ActionIcon>
                    </Tooltip>
                </div>
            </div>

            <Textarea
                ref={(el) => setTextareaRef(el)}
                placeholder={placeholder || t('in_generator.placeholder')}
                value={value}
                onChange={handleTextareaChange}
                onClick={handleTextareaClick}
                onKeyUp={(e) => setCursorPosition(e.currentTarget.selectionStart || 0)}
                textareaClassName="min-h-[100px] font-mono rounded-t-none"
                rows={4}
            />

            {error ? (
                <FieldError
                    error={error}
                    className={errorClassName}
                    size="md"
                />
            ) : helperText ? (
                <p className="mt-1 text-xs text-gray-500">{helperText}</p>
            ) : null}

            {renderExamples()}
        </div>
    )
}