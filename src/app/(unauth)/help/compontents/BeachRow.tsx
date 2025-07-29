'use client'
import React from 'react'
import '../styles/rule.scss'
import { useLocale } from '@/hp/component/Locale'

export default function BeachRow() {
  const t = useLocale()
  return (
    <div className="rule">
      <div className="maindiv stlnt en-gb font16 26">
        <div className="sbk-rules-title">{t('helpText.BeachRow.jwlwb5')}</div>
        <ul style={{ listStyle: 'decimal' }}>
          <li>{t('helpText.BeachRow.1nv8ya')}</li>
          <li>{t('helpText.BeachRow.yitgpr')}</li>
          <li>{t('helpText.BeachRow.gi55gw')}</li>
          <li>{t('helpText.BeachRow.2enfau')}</li>
          <li>{t('helpText.BeachRow.2enfau1')}</li>
        </ul>
        <div className="sbk-rules-title">{t('helpText.BeachRow.daltd9')}</div>
        <p style={{ fontSize: '14px' }}>
          <strong>{t('helpText.BeachRow.qjp29o')}</strong>
        </p>
        <ul style={{ listStyle: 'decimal' }}>
          <li>{t('helpText.BeachRow.7zml5r')}</li>
        </ul>

        <p style={{ fontSize: '14px' }}>
          <strong>{t('helpText.BeachRow.kbdhbl')}</strong>
        </p>
        <ul style={{ listStyle: 'decimal' }}>
          <li>{t('helpText.BeachRow.n9jt8g')}</li>
          <li>{t('helpText.BeachRow.h6wmok')}</li>
        </ul>

        <p style={{ fontSize: '14px' }}>
          <strong>{t('helpText.BeachRow.tncz1f')}</strong>
        </p>
        <ul style={{ listStyle: 'decimal' }}>
          <li>{t('helpText.BeachRow.oohjni')}</li>
          <li>{t('helpText.BeachRow.lcxr3c')}</li>
        </ul>

        <p style={{ fontSize: '14px' }}>
          <strong>{t('helpText.BeachRow.qjp29f')}</strong>
        </p>
        <ul style={{ listStyle: 'decimal' }}>
          <li>{t('helpText.BeachRow.7zmg5r')}</li>
        </ul>

        <p style={{ fontSize: '14px' }}>
          <strong>{t('helpText.BeachRow.opne95')}</strong>
        </p>
        <ul style={{ listStyle: 'decimal' }}>
          <li>{t('helpText.BeachRow.phosak')}</li>
          <li>{t('helpText.BeachRow.1kz4h6')}</li>
        </ul>

        <p style={{ fontSize: '14px' }}>
          <strong>{t('helpText.BeachRow.wai0ne')}</strong>
        </p>
        <ul style={{ listStyle: 'decimal' }}>
          <li>{t('helpText.BeachRow.h74lgk')}</li>
        </ul>
      </div>
    </div>
  )
}
