'use client'
import React from 'react'
import '../styles/rule.scss'
import { useLocale } from '@/hp/component/Locale'

export default function VirtualMotorbike() {
  const t = useLocale()
  return (
    <div className="rule">
      <div className="maindiv stlnt en-gb font16 11">
        <div className="sbk-rules-title">
          {t('helpText.VirtualMotorbike.jj7eyu')}
        </div>
        <ul style={{ listStyle: 'decimal' }}>
          <li>{t('helpText.VirtualMotorbike.mgiyb8')}</li>
          <li>{t('helpText.VirtualMotorbike.ectonf')}</li>
        </ul>

        <div className="sbk-rules-title">
          {t('helpText.VirtualMotorbike.z4l8zl')}
        </div>
        <p style={{ fontSize: '14px' }}>
          <strong>{t('helpText.VirtualMotorbike.vqj72a')}</strong>
        </p>
        <ul style={{ listStyle: 'decimal' }}>
          <li>{t('helpText.VirtualMotorbike.1la0qh')}</li>
        </ul>
        <p style={{ fontSize: '14px' }}>
          <strong>{t('helpText.VirtualMotorbike.uvzk54')}</strong>
        </p>
        <ul style={{ listStyle: 'decimal' }}>
          <li>{t('helpText.VirtualMotorbike.nobkrm')}</li>
        </ul>
        <p style={{ fontSize: '14px' }}>
          <strong>{t('helpText.VirtualMotorbike.sylt6r')}</strong>
        </p>
        <ul style={{ listStyle: 'decimal' }}>
          <li>{t('helpText.VirtualMotorbike.sxpfgv')}</li>
        </ul>

        <p style={{ fontSize: '14px' }}>
          <strong>{t('helpText.VirtualMotorbike.vxv98i')}</strong>
        </p>
        <ul style={{ listStyle: 'decimal' }}>
          <li>{t('helpText.VirtualMotorbike.diij4j')}</li>
        </ul>

        <p style={{ fontSize: '14px' }}>
          <strong>{t('helpText.VirtualMotorbike.uvzk541')}</strong>
        </p>
        <ul style={{ listStyle: 'decimal' }}>
          <li>{t('helpText.VirtualMotorbike.nobkrm1')}</li>
        </ul>
        <p style={{ fontSize: '14px' }}>
          <strong>{t('helpText.VirtualMotorbike.sylt6r1')}</strong>
        </p>
        <ul style={{ listStyle: 'decimal' }}>
          <li>{t('helpText.VirtualMotorbike.sxpfgv1')}</li>
        </ul>

        <p style={{ fontSize: '14px' }}>
          <strong>{t('helpText.VirtualMotorbike.vxv98i1')}</strong>
        </p>
        <ul style={{ listStyle: 'decimal' }}>
          <li>{t('helpText.VirtualMotorbike.diij4j1')}</li>
        </ul>
      </div>
    </div>
  )
}
