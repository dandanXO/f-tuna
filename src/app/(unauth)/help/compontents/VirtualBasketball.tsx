'use client'
import React from 'react'
import '../styles/rule.scss'
import { useLocale } from '@/hp/component/Locale'

export default function VirtualBasketball() {
  const t = useLocale()
  return (
    <div className="rule">
      <div className="maindiv stlnt en-gb font16 11">
        <div className="sbk-rules-title">
          {t('helpText.VirtualBasketball.jj7eyu')}
        </div>
        <ul style={{ listStyle: 'decimal' }}>
          <li>{t('helpText.VirtualBasketball.mgiyb8')}</li>
          <li>{t('helpText.VirtualBasketball.ectonf')}</li>
          <li>{t('helpText.VirtualBasketball.dlvg5j')}</li>
        </ul>

        <div className="sbk-rules-title">
          {t('helpText.VirtualBasketball.z4l8zl')}
        </div>
        <p style={{ fontSize: '14px' }}>
          <strong>{t('helpText.VirtualBasketball.vqj72a')}</strong>
        </p>
        <ul style={{ listStyle: 'decimal' }}>
          <li>{t('helpText.VirtualBasketball.1la0qh')}</li>
        </ul>
        <p style={{ fontSize: '14px' }}>
          <strong>{t('helpText.VirtualBasketball.uvzk54')}</strong>
        </p>
        <ul style={{ listStyle: 'decimal' }}>
          <li>{t('helpText.VirtualBasketball.nobkrm')}</li>
        </ul>
        <p style={{ fontSize: '14px' }}>
          <strong>{t('helpText.VirtualBasketball.sylt6r')}</strong>
        </p>
        <ul style={{ listStyle: 'decimal' }}>
          <li>{t('helpText.VirtualBasketball.sxpfgv')}</li>
        </ul>

        <p style={{ fontSize: '14px' }}>
          <strong>{t('helpText.VirtualBasketball.vxv98i')}</strong>
        </p>
        <ul style={{ listStyle: 'decimal' }}>
          <li>{t('helpText.VirtualBasketball.diij4j')}</li>
        </ul>
      </div>
    </div>
  )
}
