'use client'
import React from 'react'
import '../styles/rule.scss'
import { useLocale } from '@/hp/component/Locale'

export default function Handball() {
  const t = useLocale()
  return (
    <div className="rule">
      <div className="maindiv stlnt en-gb font16 26">
        <div className="sbk-rules-title">{t('helpText.Handball.6uirio')}</div>
        <ul style={{ listStyle: 'decimal' }}>
          <li>{t('helpText.Handball.z36kve')}</li>
          <li>{t('helpText.Handball.fq86gi')}</li>
          <li>{t('helpText.Handball.jd535m')}</li>
          <li>{t('helpText.Handball.jd535m1')}</li>
          <li>{t('helpText.Handball.jd535m2')}</li>
        </ul>
        <div className="sbk-rules-title">{t('helpText.Handball.q88cg8')}</div>
        <p style={{ fontSize: '14px' }}>
          <strong>{t('helpText.Handball.nnjprr')}</strong>
        </p>
        <ul style={{ listStyle: 'decimal' }}>
          <li>{t('helpText.Handball.7ctw5s')}</li>
          <li>{t('helpText.Handball.fq0m9t')}</li>
        </ul>

        <p style={{ fontSize: '14px' }}>
          <strong>{t('helpText.Handball.rzrm2j')}</strong>
        </p>
        <ul style={{ listStyle: 'decimal' }}>
          <li>{t('helpText.Handball.t0e4tl')}</li>
          <li>{t('helpText.Handball.lr2k4b')}</li>
        </ul>

        <p style={{ fontSize: '14px' }}>
          <strong>{t('helpText.Handball.83xmaj')}</strong>
        </p>
        <ul style={{ listStyle: 'decimal' }}>
          <li>{t('helpText.Handball.mzxrlw')}</li>
          <li>{t('helpText.Handball.jccc06')}</li>
        </ul>

        <p style={{ fontSize: '14px' }}>
          <strong>{t('helpText.Handball.lm3syx')}</strong>
        </p>
        <ul style={{ listStyle: 'decimal' }}>
          <li>{t('helpText.Handball.v7ij44')}</li>
          <li>{t('helpText.Handball.gx0ie2')}</li>
          <li>{t('helpText.Handball.uz7uus')}</li>
          <li>{t('helpText.Handball.ldebkf')}</li>
        </ul>

        <p style={{ fontSize: '14px' }}>
          <strong>{t('helpText.Handball.aw3qqr')}</strong>
        </p>
        <ul style={{ listStyle: 'decimal' }}>
          <li>{t('helpText.Handball.rrj22h')}</li>
          <li>{t('helpText.Handball.9ut6r7')}</li>
          <li>{t('helpText.Handball.ahlfb9')}</li>
          <li>{t('helpText.Handball.cxpeec')}</li>
        </ul>

        <p style={{ fontSize: '14px' }}>
          <strong>{t('helpText.Handball.aisr32')}</strong>
        </p>
        <ul style={{ listStyle: 'decimal' }}>
          <li>{t('helpText.Handball.5wppr6')}</li>
          <li>{t('helpText.Handball.ul60n6')}</li>
        </ul>

        <p style={{ fontSize: '14px' }}>
          <strong>{t('helpText.Handball.58isra')}</strong>
        </p>
        <ul style={{ listStyle: 'decimal' }}>
          <li>{t('helpText.Handball.9kha1l')}</li>
          <li>{t('helpText.Handball.yuqcgq')}</li>
        </ul>
      </div>
    </div>
  )
}
