import * as React from 'react'

import { cn } from '@/lib/utils'
import { Eye } from 'lucide-react'
import { EyeOff } from 'lucide-react'

export interface InputProps
  extends React.InputHTMLAttributes<HTMLInputElement> {
  leftLabel?: React.ReactNode
  rightLabel?: React.ReactNode
  leftLabelLine?: boolean
}

const Input = React.forwardRef<HTMLInputElement, InputProps>(
  (
    { className, type, leftLabel, leftLabelLine = false, rightLabel, ...props },
    ref
  ) => {
    const [isPassword, setIsPassword] = React.useState(false)

    React.useEffect(() => {
      if (type === 'password') {
        setIsPassword(true)
      } else {
        setIsPassword(false)
      }
    }, [type])
    return (
      <label
        className={cn(
          'focus-within:border-amber-400 flex gap-x-2.5 h-[48px] items-center rounded-lg  border bg-#f8f8f8 px-3 py-1 text-sm shadow-sm disabled:opacity-50',
          className
        )}
      >
        {leftLabel && <div className="left-label opacity-80">{leftLabel}</div>}
        {leftLabelLine && <div className="opacity-50">|</div>}
        <input
          className="w-full disabled:opacity-50 focus-visible:outline-none placeholder:text-muted-foreground transition-colors file:border-0 bg-#f8f8f8 file:bg-transparent file:text-sm file:font-medium"
          type={isPassword ? 'password' : 'text'}
          ref={ref}
          {...props}
        />
        {rightLabel && <div className="right-label">{rightLabel}</div>}
        {type === 'password' && (
          <div onClick={() => setIsPassword(!isPassword)}>
            {!isPassword ? (
              <Eye className="cursor-pointer" size={16} />
            ) : (
              <EyeOff className="cursor-pointer" size={16} />
            )}
          </div>
        )}
      </label>
    )
  }
)
Input.displayName = 'Input'

export { Input }
