'use client'
import React from 'react'
import '../styles/rule.scss'
import { useLocale } from '@/hp/component/Locale'

export default function Badminton() {
  const t = useLocale()
  return (
    <div className="rule">
      <div className="maindiv stlnt en-gb font16 26">
        <div className="sbk-rules-title">{t('helpText.Badminton.l69nib')}</div>
        <ul style={{ listStyle: 'decimal' }}>
          <li>{t('helpText.Badminton.9ofmwr')}</li>
          <li>{t('helpText.Badminton.8jjdzu')}</li>
          <li>{t('helpText.Badminton.z17dql')}</li>
          <li>{t('helpText.Badminton.izoqjk')}</li>
          <li>{t('helpText.Badminton.tt7f3c')}</li>
          <li>{t('helpText.Badminton.zwur4l')}</li>
        </ul>
        <div className="sbk-rules-title">{t('helpText.Badminton.g27dfw')}</div>
        <p style={{ fontSize: '14px' }}>
          <strong>{t('helpText.Badminton.iivu19')}</strong>
        </p>
        <ul style={{ listStyle: 'decimal' }}>
          <li>{t('helpText.Badminton.hxh69a')}</li>
        </ul>

        <p style={{ fontSize: '14px' }}>
          <strong>{t('helpText.Badminton.fz15dn')}</strong>
        </p>
        <ul style={{ listStyle: 'decimal' }}>
          <li>{t('helpText.Badminton.ia9mhg')}</li>
        </ul>

        <p style={{ fontSize: '14px' }}>
          <strong>{t('helpText.Badminton.8hu37f')}</strong>
        </p>
        <ul style={{ listStyle: 'decimal' }}>
          <li>{t('helpText.Badminton.asiadr')}</li>
          <li>{t('helpText.Badminton.zfvajh')}</li>
        </ul>

        <p style={{ fontSize: '14px' }}>
          <strong>{t('helpText.Badminton.temoy5')}</strong>
        </p>
        <ul style={{ listStyle: 'decimal' }}>
          <li>{t('helpText.Badminton.ukw20s')}</li>
        </ul>

        <p style={{ fontSize: '14px' }}>
          <strong>{t('helpText.Badminton.5dmwbl')}</strong>
        </p>
        <ul style={{ listStyle: 'decimal' }}>
          <li>{t('helpText.Badminton.p5guke')}</li>
          <li>{t('helpText.Badminton.zud07x')}</li>
        </ul>

        <p style={{ fontSize: '14px' }}>
          <strong>{t('helpText.Badminton.en4dcv')}</strong>
        </p>
        <ul style={{ listStyle: 'decimal' }}>
          <li>{t('helpText.Badminton.luww3u')}</li>
          <li>{t('helpText.Badminton.6w1ihy')}</li>
        </ul>

        <p style={{ fontSize: '14px' }}>
          <strong>{t('helpText.Badminton.bnjond')}</strong>
        </p>
        <ul style={{ listStyle: 'decimal' }}>
          <li>{t('helpText.Badminton.s8voyd')}</li>
        </ul>
      </div>
    </div>
  )
}
