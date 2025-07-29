'use client'
import React from 'react'
import '../styles/rule.scss'
import { useLocale } from '@/hp/component/Locale'

export default function Boxing() {
  const t = useLocale()
  return (
    <div className="rule">
      <div className="maindiv stlnt en-gb font16 26">
        <div className="sbk-rules-title">{t('helpText.Boxing.prf729')}</div>
        <ul style={{ listStyle: 'decimal' }}>
          <li>{t('helpText.Boxing.t8gu2q')}</li>
          <li>{t('helpText.Boxing.e77yv2')}</li>
          <li>{t('helpText.Boxing.czq8up')}</li>
          <li>{t('helpText.Boxing.lfibhf')}</li>
          <li>{t('helpText.Boxing.kb6jon')}</li>
          <ul style={{ listStyle: 'lower-alpha' }}>
            <li>{t('helpText.Boxing.ly55tv')}</li>
            <li>{t('helpText.Boxing.qc4s0z')}</li>
            <li>{t('helpText.Boxing.ybkdzn')}</li>
          </ul>
          <li>{t('helpText.Boxing.m0w57p')}</li>
          <li>{t('helpText.Boxing.pma3bq')}</li>
          <li>{t('helpText.Boxing.y9f0n8')}</li>
        </ul>

        <p id="pagetop" className="b sub sbk-rules-title">
          {t('helpText.Boxing.4eyqep')}
        </p>

        <div className="sbk-rules-title">{t('helpText.Boxing.prf729')}</div>
        <ul style={{ listStyle: 'decimal' }}>
          <li>{t('helpText.Boxing.y7ju8p')}</li>
          <li>{t('helpText.Boxing.pmqh9j')}</li>
          <li>{t('helpText.Boxing.c4r7jp')}</li>
          <li>{t('helpText.Boxing.phvljs')}</li>

          <ul style={{ listStyle: 'lower-alpha' }}>
            <li>{t('helpText.Boxing.nfrlo1')}</li>
            <li>{t('helpText.Boxing.9wie9x')}</li>
            <li>{t('helpText.Boxing.o3nkic')}</li>
          </ul>

          <li>{t('helpText.Boxing.rtdq0a')}</li>
        </ul>
      </div>
    </div>
  )
}
