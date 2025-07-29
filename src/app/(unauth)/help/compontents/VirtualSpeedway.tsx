'use client'
import React from 'react'
import '../styles/rule.scss'
import { useLocale } from '@/hp/component/Locale'

export default function VirtualSpeedway() {
  const t = useLocale()
  return (
    <div className="rule">
      <div className="maindiv stlnt en-gb font16 11">
        <div className="sbk-rules-title">
          {t('helpText.VirtualSpeedway.jj7eyu')}
        </div>
        <ul style={{ listStyle: 'decimal' }}>
          <li>{t('helpText.VirtualSpeedway.mgiyb8')}</li>
          <li>{t('helpText.VirtualSpeedway.ectonf')}</li>
        </ul>

        <div className="sbk-rules-title">
          {t('helpText.VirtualSpeedway.z4l8zl')}
        </div>
        <p style={{ fontSize: '14px' }}>
          <strong>{t('helpText.VirtualSpeedway.vqj72a')}</strong>
        </p>
        <ul style={{ listStyle: 'decimal' }}>
          <li>{t('helpText.VirtualSpeedway.1la0qh')}</li>
        </ul>
        <p style={{ fontSize: '14px' }}>
          <strong>{t('helpText.VirtualSpeedway.uvzk54')}</strong>
        </p>
        <ul style={{ listStyle: 'decimal' }}>
          <li>{t('helpText.VirtualSpeedway.nobkrm')}</li>
        </ul>
        <p style={{ fontSize: '14px' }}>
          <strong>{t('helpText.VirtualSpeedway.sylt6r')}</strong>
        </p>
        <ul style={{ listStyle: 'decimal' }}>
          <li>{t('helpText.VirtualSpeedway.sxpfgv')}</li>
        </ul>

        <p style={{ fontSize: '14px' }}>
          <strong>{t('helpText.VirtualSpeedway.vxv98i')}</strong>
        </p>
        <ul style={{ listStyle: 'decimal' }}>
          <li>{t('helpText.VirtualSpeedway.diij4j')}</li>
        </ul>

        <p style={{ fontSize: '14px' }}>
          <strong>{t('helpText.VirtualSpeedway.uvzk541')}</strong>
        </p>
        <ul style={{ listStyle: 'decimal' }}>
          <li>{t('helpText.VirtualSpeedway.nobkrm1')}</li>
        </ul>
        <p style={{ fontSize: '14px' }}>
          <strong>{t('helpText.VirtualSpeedway.sylt6r1')}</strong>
        </p>
        <ul style={{ listStyle: 'decimal' }}>
          <li>{t('helpText.VirtualSpeedway.sxpfgv1')}</li>
        </ul>

        <p style={{ fontSize: '14px' }}>
          <strong>{t('helpText.VirtualSpeedway.vxv98i1')}</strong>
        </p>
        <ul style={{ listStyle: 'decimal' }}>
          <li>{t('helpText.VirtualSpeedway.diij4j1')}</li>
        </ul>
      </div>
    </div>
  )
}
