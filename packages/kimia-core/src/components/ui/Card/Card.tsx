import React, { ReactNode } from 'react'
import cn from "@core/utils/class-names.ts";

type Props = {
  bordered: boolean,
  clickable: boolean,
  bodyClass: string,
  headerClass: string,
  footerClass: string,
  headerBorder: boolean,
  footerBorder: boolean,
  header?: string,
  footer?: string,
  onClick: (e: any) => void,
  className?: string,
  children: ReactNode
  headerExtra: string
}

const Card = (
  (props: Props) => {
    const {
      children,
      className,
      clickable,
      onClick,
      bordered = false || false,
      bodyClass,
      header,
      headerClass,
      headerBorder,
      headerExtra,
      footer,
      footerClass,
      footerBorder,
      ...rest
    } = props

    const cardClass = cn(
      'card',
      className,
      bordered ? `card-border` : `card-shadow`,
      clickable && 'cursor-pointer user-select-none'
    )

    const cardBodyClasss = cn('card-body', bodyClass)
    const cardHeaderClass = cn(
      'card-header',
      headerBorder && 'card-header-border',
      headerExtra && 'card-header-extra',
      headerClass
    )
    const cardFooterClass = cn(
      'card-footer',
      footerBorder && `card-footer-border`,
      footerClass
    )

    const renderHeader = () => {
      if (typeof header === 'string') {
        return <h4>{header}</h4>
      }
      return <>{header}</>
    }

    const onCardClick = (e: any) => {
      onClick?.(e)
    }

    return (
      <div className={cardClass} {...rest} onClick={onCardClick}>
        {header && (
          <div className={cardHeaderClass}>
            {renderHeader()}
            {headerExtra && <span>{headerExtra}</span>}
          </div>
        )}
        <div className={cardBodyClasss}>{children}</div>
        {footer && <div className={cardFooterClass}>{footer}</div>}
      </div>
    )
  })

export default Card
