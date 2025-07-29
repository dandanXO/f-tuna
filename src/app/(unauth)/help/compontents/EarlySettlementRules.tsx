'use client'
import React from 'react'
import '../styles/rule.scss'
import { useLocale } from '@/hp/component/Locale'

export default function EarlySettlementRules() {
  const t = useLocale()
  return (
    <div className="rule">
      <div data-v-3ff80090="" className="bet-rules-bet-content">
        <div className="maindiv stlnt en-gb font16 4">
          <div className="sbk-rules-title">
            {t('helpText.EarlySettlementRules.qr69hr')}
          </div>
          <ul style={{ listStyle: 'decimal' }}>
            <li>{t('helpText.EarlySettlementRules.pijdyd')}</li>
            <li>{t('helpText.EarlySettlementRules.24ceue')}</li>
            <li>{t('helpText.EarlySettlementRules.tq4bx9')}</li>
            <li>
              {t('helpText.EarlySettlementRules.j9xyz8')}
              <p>
                {t('helpText.EarlySettlementRules.n38eae')}
                <br />
                {t('helpText.EarlySettlementRules.33qjes')}
                <br />
                {t('helpText.EarlySettlementRules.psm6ee')}
              </p>
            </li>
            <li>{t('helpText.EarlySettlementRules.0svxgs')}</li>
            <li>
              {t('helpText.EarlySettlementRules.xq480z')}
              <p>
                {t('helpText.EarlySettlementRules.dc6618')}
                <br />
                {t('helpText.EarlySettlementRules.xruaeo')}
              </p>
            </li>
            <li>
              {t('helpText.EarlySettlementRules.2va3cr')}
              <p>{t('helpText.EarlySettlementRules.45jpp5')}</p>
            </li>
          </ul>

          <p className="sbk-rules-title">
            <strong>{t('helpText.EarlySettlementRules.r7gmok')}</strong>
          </p>
          <p>{t('helpText.EarlySettlementRules.7rzf3v')}</p>
          <ul style={{ listStyle: 'decimal' }}>
            <li>{t('helpText.EarlySettlementRules.wj3hdk')}</li>
            <li>{t('helpText.EarlySettlementRules.osnxx1')}</li>
          </ul>

          <p className="sbk-rules-title">
            <strong>{t('helpText.EarlySettlementRules.evet6a')}</strong>
          </p>
          <ul style={{ listStyle: 'decimal' }}>
            <li>{t('helpText.EarlySettlementRules.txztm8')}</li>
            <li>{t('helpText.EarlySettlementRules.b0j99v')}</li>
            <li>{t('helpText.EarlySettlementRules.9nejt9')}</li>
          </ul>

          <p className="sbk-rules-title">
            <strong>{t('helpText.EarlySettlementRules.z8gsc7')}</strong>
          </p>
          <ul style={{ listStyle: 'decimal' }}>
            <li>
              {t('helpText.EarlySettlementRules.c6xxxn')}
              <p>{t('helpText.EarlySettlementRules.b3okco')}</p>
            </li>
            <li>
              {t('helpText.EarlySettlementRules.wyjm73')}
              <p>{t('helpText.EarlySettlementRules.3s6fw8')}</p>
            </li>
            <li>
              {t('helpText.EarlySettlementRules.rlx8p8')}
              <p>{t('helpText.EarlySettlementRules.jdo5fh')}</p>
            </li>
            <li>
              {t('helpText.EarlySettlementRules.qkpcuo')}
              <p>{t('helpText.EarlySettlementRules.amfz0i')}</p>
            </li>
          </ul>
        </div>
      </div>
    </div>
  )
}
