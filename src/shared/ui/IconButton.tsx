import type { ButtonHTMLAttributes } from 'react'
import type { LucideIcon } from 'lucide-react'

type IconButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  label: string
  Icon: LucideIcon
}

export function IconButton({ label, Icon, ...props }: IconButtonProps) {
  return (
    <button className="icon-button" type="button" title={label} aria-label={label} {...props}>
      <Icon className="icon" aria-hidden="true" />
    </button>
  )
}
