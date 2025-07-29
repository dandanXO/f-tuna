'use client'
import React from 'react'
import '../styles/rule.scss'
import { useLocale } from '@/hp/component/Locale'

export default function VirtualGreyhounds() {
  const t = useLocale()
  return (
    <div className="rule">
      <div className="maindiv stlnt en-gb font16 11">
        <div className="sbk-rules-title">
          {t('helpText.VirtualGreyhounds.jj7eyu')}
        </div>
        <ul style={{ listStyle: 'decimal' }}>
          <li>{t('helpText.VirtualGreyhounds.mgiyb8')}</li>
          <li>{t('helpText.VirtualGreyhounds.ectonf')}</li>
        </ul>

        <div className="sbk-rules-title">
          {t('helpText.VirtualGreyhounds.z4l8zl')}
        </div>
        <p style={{ fontSize: '14px' }}>
          <strong>{t('helpText.VirtualGreyhounds.vqj72a')}</strong>
        </p>
        <ul style={{ listStyle: 'decimal' }}>
          <li>{t('helpText.VirtualGreyhounds.1la0qh')}</li>
        </ul>
        <p style={{ fontSize: '14px' }}>
          <strong>{t('helpText.VirtualGreyhounds.uvzk54')}</strong>
        </p>
        <ul style={{ listStyle: 'decimal' }}>
          <li>{t('helpText.VirtualGreyhounds.nobkrm')}</li>
        </ul>
        <p style={{ fontSize: '14px' }}>
          <strong>{t('helpText.VirtualGreyhounds.sylt6r')}</strong>
        </p>
        <ul style={{ listStyle: 'decimal' }}>
          <li>{t('helpText.VirtualGreyhounds.sxpfgv')}</li>
        </ul>

        <p style={{ fontSize: '14px' }}>
          <strong>{t('helpText.VirtualGreyhounds.vxv98i')}</strong>
        </p>
        <ul style={{ listStyle: 'decimal' }}>
          <li>{t('helpText.VirtualGreyhounds.diij4j')}</li>
        </ul>

        <p style={{ fontSize: '14px' }}>
          <strong>{t('helpText.VirtualGreyhounds.uvzk541')}</strong>
        </p>
        <ul style={{ listStyle: 'decimal' }}>
          <li>{t('helpText.VirtualGreyhounds.nobkrm1')}</li>
        </ul>
        <p style={{ fontSize: '14px' }}>
          <strong>{t('helpText.VirtualGreyhounds.sylt6r1')}</strong>
        </p>
        <ul style={{ listStyle: 'decimal' }}>
          <li>{t('helpText.VirtualGreyhounds.sxpfgv1')}</li>
        </ul>

        <p style={{ fontSize: '14px' }}>
          <strong>{t('helpText.VirtualGreyhounds.vxv98i1')}</strong>
        </p>
        <ul style={{ listStyle: 'decimal' }}>
          <li>{t('helpText.VirtualGreyhounds.diij4j1')}</li>
        </ul>
      </div>
    </div>
  )
}
