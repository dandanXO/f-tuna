'use client'
import React from 'react'
import '../styles/rule.scss'
import { useLocale } from '@/hp/component/Locale'

export default function Demo() {
  const t = useLocale()
  return (
    <div className="rule">
      <div className="maindiv stlnt en-gb font16 26">
        <div className="sbk-rules-title">{t('helpText.Volleyball.p3zsyl')}</div>
        <ul style={{ listStyle: 'decimal' }}>
          <li>{t('helpText.Volleyball.i1ye5n')}</li>
          <li>{t('helpText.Volleyball.yjrb5u')}</li>
          <li>{t('helpText.Volleyball.t55wyb')}</li>
          <li>{t('helpText.Volleyball.t55wyb1')}</li>
          <li>{t('helpText.Volleyball.t55wyb2')}</li>
        </ul>
        <div className="sbk-rules-title">{t('helpText.Volleyball.onl76b')}</div>
        <p style={{ fontSize: '14px' }}>
          <strong>{t('helpText.Volleyball.19m46b')}</strong>
        </p>
        <ul style={{ listStyle: 'decimal' }}>
          <li>{t('helpText.Volleyball.4i5e8b')}</li>
        </ul>

        <p style={{ fontSize: '14px' }}>
          <strong>{t('helpText.Volleyball.xnika6')}</strong>
        </p>
        <ul style={{ listStyle: 'decimal' }}>
          <li>{t('helpText.Volleyball.ljfxpi')}</li>
        </ul>

        <p style={{ fontSize: '14px' }}>
          <strong>{t('helpText.Volleyball.yfjx1m')}</strong>
        </p>
        <ul style={{ listStyle: 'decimal' }}>
          <li>{t('helpText.Volleyball.uhm797')}</li>
        </ul>

        <p style={{ fontSize: '14px' }}>
          <strong>{t('helpText.Volleyball.u31q1e')}</strong>
        </p>
        <ul style={{ listStyle: 'decimal' }}>
          <li>{t('helpText.Volleyball.po86pd')}</li>
        </ul>

        <p style={{ fontSize: '14px' }}>
          <strong>{t('helpText.Volleyball.z01e0r')}</strong>
        </p>
        <ul style={{ listStyle: 'decimal' }}>
          <li>{t('helpText.Volleyball.l5on4a')}</li>
          <li>{t('helpText.Volleyball.oahmhq')}</li>
        </ul>

        <p style={{ fontSize: '14px' }}>
          <strong>{t('helpText.Volleyball.s2lf4h')}</strong>
        </p>
        <ul style={{ listStyle: 'decimal' }}>
          <li>{t('helpText.Volleyball.nnmwb7')}</li>
        </ul>
      </div>
    </div>
  )
}
