'use client'
import React from 'react'
import '../styles/rule.scss'
import { useLocale } from '@/hp/component/Locale'

export default function WaterPoloBall() {
  const t = useLocale()
  return (
    <div className="rule">
      <div className="maindiv stlnt en-gb font16 26">
        <div className="sbk-rules-title">{t('helpText.WaterPolo.jwlwb5')}</div>
        <ul style={{ listStyle: 'decimal' }}>
          <li>{t('helpText.WaterPolo.1nv8ya')}</li>
          <li>{t('helpText.WaterPolo.yitgpr')}</li>
          <li>{t('helpText.WaterPolo.gi55gw')}</li>
          <li>{t('helpText.WaterPolo.2enfau')}</li>
          <li>{t('helpText.WaterPolo.2enfau1')}</li>
        </ul>
        <div className="sbk-rules-title">{t('helpText.WaterPolo.daltd9')}</div>
        <p style={{ fontSize: '14px' }}>
          <strong>{t('helpText.WaterPolo.qjp29o')}</strong>
        </p>
        <ul style={{ listStyle: 'decimal' }}>
          <li>{t('helpText.WaterPolo.7zml5r')}</li>
        </ul>

        <p style={{ fontSize: '14px' }}>
          <strong>{t('helpText.WaterPolo.kbdhbl')}</strong>
        </p>
        <ul style={{ listStyle: 'decimal' }}>
          <li>{t('helpText.WaterPolo.n9jt8g')}</li>
        </ul>
      </div>
    </div>
  )
}
