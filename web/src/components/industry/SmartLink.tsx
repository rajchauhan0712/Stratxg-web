import type { ReactNode } from 'react'
import { Link } from 'react-router-dom'

type Props = {
  to: string
  className?: string
  children: ReactNode
}

/** Internal routes use the router, in-page anchors stay native, external URLs open in a new tab. */
export function SmartLink({ to, className, children }: Props) {
  if (to.startsWith('#')) {
    return (
      <a href={to} className={className}>
        {children}
      </a>
    )
  }
  if (/^https?:\/\//.test(to)) {
    return (
      <a href={to} className={className} target="_blank" rel="noopener noreferrer">
        {children}
      </a>
    )
  }
  return (
    <Link to={to} className={className}>
      {children}
    </Link>
  )
}
