'use client'
import styles from './styles/sports.module.scss'
import React from 'react'
import { cn } from '@/lib/utils'
import { useLocale } from '@/hp/component/Locale'
import AmericanFootball from './compontents/AmericanFootball'
import Rule from './compontents/Rule'
import PassContinuously from './compontents/PassContinuously'
import Soccer from './compontents/Soccer'
import Basketball from './compontents/Basketball'
import Tennis from './compontents/Tennis'
import Badminton from './compontents/Badminton'
import Volleyball from './compontents/Volleyball'
import Pingpong from './compontents/Pingpong'
import Puck from './compontents/Puck'
import EarlySettlementRules from './compontents/EarlySettlementRules'
import Baseball from './compontents/Baseball'
import Snooker from './compontents/Snooker'
import Rugby from './compontents/Rugby'
import Handball from './compontents/Handball'
import Boxing from './compontents/Boxing'
import BeachRow from './compontents/BeachRow'
import CricketBall from './compontents/CricketBall'
import WaterPoloBall from './compontents/WaterPoloBall'
import VirtualRules from './compontents/VirtualRules'
import VirtualSoccer from './compontents/VirtualSoccer'
import VirtualBasketball from './compontents/VirtualBasketball'
import VirtualHorse from './compontents/VirtualHorse'
import VirtualGreyhounds from './compontents/VirtualGreyhounds'
import VirtualMotorbike from './compontents/VirtualMotorbike'
import VirtualSpeedway from './compontents/VirtualSpeedway'

const scrollTo = (position: number) => {
  window.scrollTo({
    top: position,
    behavior: 'smooth',
  })
}

export default function BetRule() {
  const [active, setActive] = React.useState(0)
  const t = useLocale()
  const helps = [
    { name: t('pages.help.kn9w2e'), routeQuery: { id: '1-1' }, key: 0 },
    { name: t('pages.help.vydf8o'), routeQuery: { id: '2-1' }, key: 1 },
    { name: t('pages.setting.hgw9gq'), routeQuery: { id: '2-2' }, key: 2 },
    { name: t('pages.help.a2glyp'), routeQuery: { id: '3-1' }, key: 3 },
    { name: t('pages.help.p1szek'), routeQuery: { id: '3-2' }, key: 4 },
    { name: t('pages.help.wso29e'), routeQuery: { id: '3-3' }, key: 5 },
    { name: t('pages.help.4b07d5'), routeQuery: { id: '3-4' }, key: 6 },
    { name: t('pages.help.p8oaq6'), routeQuery: { id: '3-5' }, key: 7 },
    { name: t('pages.help.paw3yj'), routeQuery: { id: '3-6' }, key: 8 },
    { name: t('pages.help.cer2r5'), routeQuery: { id: '3-7' }, key: 9 },
    { name: t('pages.help.8n91n8'), routeQuery: { id: '3-8' }, key: 10 },
    { name: t('pages.help.qw127d'), routeQuery: { id: '3-9' }, key: 11 },
    { name: t('pages.help.hdaas1'), routeQuery: { id: '3-10' }, key: 12 },
    { name: t('pages.help.hdaas2'), routeQuery: { id: '4-1' }, key: 13 },
    { name: t('pages.help.hdaas3'), routeQuery: { id: '4-2' }, key: 14 },
    { name: t('pages.help.hdaas4'), routeQuery: { id: '4-3' }, key: 15 },
    { name: t('pages.help.hdaas5'), routeQuery: { id: '4-4' }, key: 16 },
    { name: t('pages.help.hdaas51'), routeQuery: { id: '4-5' }, key: 17 },
    { name: t('pages.help.hdaas52'), routeQuery: { id: '4-6' }, key: 18 },
    { name: t('pages.help.81cskb1'), routeQuery: { id: '10-1' }, key: 19 },
    { name: t('pages.help.y760bf1'), routeQuery: { id: '10-2' }, key: 20 },
    { name: t('pages.help.talq8q1'), routeQuery: { id: '10-3' }, key: 21 },
    { name: t('pages.help.qb53es1'), routeQuery: { id: '10-4' }, key: 22 },
    { name: t('pages.help.odvomy1'), routeQuery: { id: '10-5' }, key: 23 },
    { name: t('pages.help.ghcj7s1'), routeQuery: { id: '10-6' }, key: 24 },
    { name: t('pages.help.zpkt4o1'), routeQuery: { id: '10-7' }, key: 25 },
  ]

  const readText = (key: number) => {
    setActive(key)
    scrollTo(0)
  }
  return (
    <div className={styles['sports']}>
      <div className={styles['left']}>
        {helps.map((item, index) => (
          <div
            key={index}
            onClick={() => readText(item.key)}
            className={cn(
              styles['group-children'],
              active === item.key ? styles['actived'] : ''
            )}
          >
            <div className={styles['item-name']}>
              <p className={styles['name']}>{item.name}</p>
            </div>

            <div className={styles['clicked']}>{t('pages.help.kcy24c')}</div>
          </div>
        ))}
      </div>
      <div className={styles['right']}>
        {active === 0 && <Rule />}
        {active === 1 && <PassContinuously />}
        {active === 2 && <EarlySettlementRules />}
        {active === 3 && <Soccer />}
        {active === 4 && <Basketball />}
        {active === 5 && <Tennis />}
        {active === 6 && <Badminton />}
        {active === 7 && <Volleyball />}
        {active === 8 && <Pingpong />}
        {active === 9 && <Puck />}
        {active === 10 && <AmericanFootball />}
        {active === 11 && <Baseball />}
        {active === 12 && <Snooker />}
        {active === 13 && <Rugby />}
        {active === 14 && <Handball />}
        {active === 15 && <Boxing />}
        {active === 16 && <BeachRow />}
        {active === 17 && <CricketBall />}
        {active === 18 && <WaterPoloBall />}
        {active === 19 && <VirtualRules />}
        {active === 20 && <VirtualSoccer />}
        {active === 21 && <VirtualBasketball />}
        {active === 22 && <VirtualHorse />}
        {active === 23 && <VirtualGreyhounds />}
        {active === 24 && <VirtualMotorbike />}
        {active === 25 && <VirtualSpeedway />}
      </div>
    </div>
  )
}
