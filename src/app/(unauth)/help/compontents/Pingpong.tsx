'use client'
import React from 'react'
import '../styles/rule.scss'
import { useLocale } from '@/hp/component/Locale'

export default function Pingpong() {
  const t = useLocale()
  return (
    <div className="rule">
      <div className="maindiv stlnt en-gb font16 26">
        <div className="sbk-rules-title">{t('helpText.Pingpong.rqceng')}</div>
        <ul style={{ listStyle: 'decimal' }}>
          <li>{t('helpText.Pingpong.2m56pg')}</li>
          <li>{t('helpText.Pingpong.61egbo')}</li>
          <li>{t('helpText.Pingpong.1kum45')}</li>
          <li>{t('helpText.Pingpong.zu0msx')}</li>
          <li>{t('helpText.Pingpong.zu0msx1')}</li>
          <li>{t('helpText.Pingpong.zu0msx2')}</li>
        </ul>
        <div className="sbk-rules-title">{t('helpText.Pingpong.0ecg1i')}</div>
        <p style={{ fontSize: '14px' }}>
          <strong>{t('helpText.Pingpong.on9ko7')}</strong>
        </p>
        <ul style={{ listStyle: 'decimal' }}>
          <li>{t('helpText.Pingpong.qnsev8')}</li>
        </ul>

        <p style={{ fontSize: '14px' }}>
          <strong>{t('helpText.Pingpong.awliow')}</strong>
        </p>
        <ul style={{ listStyle: 'decimal' }}>
          <li>{t('helpText.Pingpong.9rewul')}</li>
        </ul>

        <p style={{ fontSize: '14px' }}>
          <strong>{t('helpText.Pingpong.4ixvnj')}</strong>
        </p>
        <ul style={{ listStyle: 'decimal' }}>
          <li>{t('helpText.Pingpong.8309jg')}</li>
          <li>{t('helpText.Pingpong.1oy4lp')}</li>
        </ul>

        <p style={{ fontSize: '14px' }}>
          <strong>{t('helpText.Pingpong.50izti')}</strong>
        </p>
        <ul style={{ listStyle: 'decimal' }}>
          <li>{t('helpText.Pingpong.3to95a')}</li>
          <li>{t('helpText.Pingpong.8cyr28')}</li>
        </ul>

        <p style={{ fontSize: '14px' }}>
          <strong>{t('helpText.Pingpong.1nqu4i')}</strong>
        </p>
        <ul style={{ listStyle: 'decimal' }}>
          <li>{t('helpText.Pingpong.lhh92s')}</li>
        </ul>
      </div>
    </div>
  )
}
