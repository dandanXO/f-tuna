import * as React from 'react'
import { cn } from '@/lib/utils'
import { debounce } from 'lodash-es'
import { useCallback, useEffect, useState } from 'react'

export interface InputProps
  extends React.InputHTMLAttributes<HTMLInputElement> {}

const Input = React.forwardRef<HTMLInputElement, InputProps>(
  ({ onChange, className, type, value: propValue, ...props }, ref) => {
    const [value, setValue] = useState(propValue || '')

    useEffect(() => {
      setValue(propValue || '')
    }, [propValue])

    const debouncedOnChange = useCallback(
      debounce((event: React.ChangeEvent<HTMLInputElement>) => {
        onChange?.(event)
      }, 300),
      [onChange]
    )

    const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
      setValue(event.target.value)
      debouncedOnChange(event)
    }
    return (
      <input
        type={type}
        className={cn(
          'flex h-9 w-full rounded-md border border-input bg-transparent px-3 py-1 text-sm shadow-sm transition-colors file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50',
          className
        )}
        ref={ref}
        value={value}
        {...props}
        onChange={handleChange}
      />
    )
  }
)
Input.displayName = 'Input'

export { Input }
