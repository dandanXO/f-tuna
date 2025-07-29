'use client'
import React from 'react'
import '../styles/rule.scss'
import { useLocale } from '@/hp/component/Locale'

export default function VirtualHorse() {
  const t = useLocale()
  return (
    <div className="rule">
      <div className="maindiv stlnt en-gb font16 11">
        <div className="sbk-rules-title">
          {t('helpText.VirtualHorse.jj7eyu')}
        </div>
        <ul style={{ listStyle: 'decimal' }}>
          <li>{t('helpText.VirtualHorse.mgiyb8')}</li>
          <li>{t('helpText.VirtualHorse.ectonf')}</li>
        </ul>

        <div className="sbk-rules-title">
          {t('helpText.VirtualHorse.z4l8zl')}
        </div>
        <p style={{ fontSize: '14px' }}>
          <strong>{t('helpText.VirtualHorse.vqj72a')}</strong>
        </p>
        <ul style={{ listStyle: 'decimal' }}>
          <li>{t('helpText.VirtualHorse.1la0qh')}</li>
        </ul>
        <p style={{ fontSize: '14px' }}>
          <strong>{t('helpText.VirtualHorse.uvzk54')}</strong>
        </p>
        <ul style={{ listStyle: 'decimal' }}>
          <li>{t('helpText.VirtualHorse.nobkrm')}</li>
        </ul>
        <p style={{ fontSize: '14px' }}>
          <strong>{t('helpText.VirtualHorse.sylt6r')}</strong>
        </p>
        <ul style={{ listStyle: 'decimal' }}>
          <li>{t('helpText.VirtualHorse.sxpfgv')}</li>
        </ul>

        <p style={{ fontSize: '14px' }}>
          <strong>{t('helpText.VirtualHorse.vxv98i')}</strong>
        </p>
        <ul style={{ listStyle: 'decimal' }}>
          <li>{t('helpText.VirtualHorse.diij4j')}</li>
        </ul>

        <p style={{ fontSize: '14px' }}>
          <strong>{t('helpText.VirtualHorse.uvzk541')}</strong>
        </p>
        <ul style={{ listStyle: 'decimal' }}>
          <li>{t('helpText.VirtualHorse.nobkrm1')}</li>
        </ul>
        <p style={{ fontSize: '14px' }}>
          <strong>{t('helpText.VirtualHorse.sylt6r1')}</strong>
        </p>
        <ul style={{ listStyle: 'decimal' }}>
          <li>{t('helpText.VirtualHorse.sxpfgv1')}</li>
        </ul>

        <p style={{ fontSize: '14px' }}>
          <strong>{t('helpText.VirtualHorse.vxv98i1')}</strong>
        </p>
        <ul style={{ listStyle: 'decimal' }}>
          <li>{t('helpText.VirtualHorse.diij4j1')}</li>
        </ul>
      </div>
    </div>
  )
}
