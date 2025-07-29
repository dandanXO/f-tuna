import * as React from 'react'
import { cn } from '@/lib/utils'
import Script from 'next/script'
import { useLocale } from '@/hp/component/Locale'
import recordEvent from '@/hp/utils/recordEvent'

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  className?: string
  disabled?: boolean
  onClick?: (validate: any) => void
  isCountdown?: boolean
  countdown?: number
}

export interface ICaptchaResult {
  lot_number: string
  captcha_output: string
  pass_token: string
  gen_time: string
}

declare global {
  interface Window {
    initGeetest4: any
  }
}

const OTPButton = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, disabled, onClick, isCountdown, countdown, ...props }, ref) => {
    const t = useLocale()
    const handleClick = (event: React.MouseEvent<HTMLButtonElement>) => {
      // 获取验证码埋点事件
      recordEvent.record('getRegistrationVerifyCode')

      window.initGeetest4(
        {
          captchaId: '85e35043dfd3fbb89478db2a39b1d90f',
          product: 'bind',
          language: 'vie',
        },
        handle
      )
    }

    const handle = (captcha: any) => {
      captcha
        .onReady(function () {
          captcha.showCaptcha()
        })
        .onSuccess(async function () {
          const result = captcha.getValidate()
          const validate = {
            captchaOutput: result.captcha_output,
            genTime: result.gen_time,
            lotNumber: result.lot_number,
            passToken: result.pass_token,
          }
          if (onClick) {
            onClick(validate)
          }
          captcha.reset()
          captcha.destroy()
        })
        .onClose(function () {
          captcha.reset()
          captcha.destroy()
        })
    }

    return (
      <React.Fragment>
        <Script type="text/javascript" src="/gt4.js"></Script>
        <button
          disabled={disabled || isCountdown}
          className={cn(
            className,
            'min-content h-[30px] px-1 bg-[#DFBF83] hover:opacity-80 text-white  font-semibold rounded-lg text-xs disabled:opacity-50 disabled:bg-[#ffffff] disabled:text-black disabled:border disabled:border-[rgba(40,40,40,0.25)] whitespace-nowrap'
          )}
          ref={ref}
          {...props}
          onClick={handleClick}
        >
          {isCountdown ? `${countdown}s` : t('global.captchaButton.getCode')}
        </button>
      </React.Fragment>
    )
  }
)
OTPButton.displayName = 'Button'

export default OTPButton
