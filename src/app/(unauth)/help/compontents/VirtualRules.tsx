'use client'
import React from 'react'
import '../styles/rule.scss'
import { useLocale } from '@/hp/component/Locale'

export default function VirtualRules() {
  const t = useLocale()
  return (
    <div className="rule">
      <div className="maindiv stlnt en-gb font16 26">
        <div className="sbk-rules-title">
          {t('helpText.VirtualRules.jwlwb5')}
        </div>
        <ul style={{ listStyle: 'decimal' }}>
          <li>{t('helpText.VirtualRules.1nv8ya')}</li>
          <li>{t('helpText.VirtualRules.yitgpr')}</li>
          <li>{t('helpText.VirtualRules.gi55gw')}</li>
          <li>{t('helpText.VirtualRules.2enfau')}</li>
          <li>{t('helpText.VirtualRules.7zml5r')}</li>
          <li>{t('helpText.VirtualRules.h6wmok')}</li>
        </ul>
      </div>
    </div>
  )
}
