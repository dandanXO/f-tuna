'use client'
import Image from 'next/image'
import React, { useState } from 'react'
import './page.scss'
import NumberLogin from './number'
import UsernameLogin from './username'
import { cn } from '@/lib/utils'
import { useLocale } from '@/hp/component/Locale'

const Tab = {
  Number: 1,
  Username: 2,
}

const Login = () => {
  const [tab, setTab] = useState(Tab.Username)
  const t = useLocale()
  return (
    <div className="login-layout">
      <div className="content">
        <Image
          src="/Register/cover.jpg"
          width={676}
          height={700}
          alt=""
          priority
          className="left"
        />
        <div className="right">
          <div className="title">
            <h1>{t('login.form.welcome')}</h1>
            <h1>{t('login.form.guest')}</h1>
          </div>
          <div className="tabs">
            {Object.values(Tab).map((tabValue) => (
              <div
                key={tabValue}
                className={cn('tab', tab === tabValue ? 'activeTab' : '')}
                onClick={() => setTab(Number(tabValue))}
              >
                {tabValue === Tab.Number
                  ? t('login.loginPhone')
                  : Tab.Username && t('login.loginAccount')}
              </div>
            ))}
          </div>
          <div className="from-wrapper">
            {tab === Tab.Number && <NumberLogin />}
            {tab === Tab.Username && <UsernameLogin />}
          </div>
        </div>
      </div>
    </div>
  )
}

export default Login
