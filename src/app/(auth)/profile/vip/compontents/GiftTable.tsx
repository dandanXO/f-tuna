import * as React from 'react'
import styles from './styles/giftTable.module.scss'
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table'
import { fortmatNumberWithUnits } from '@/utils/common'
import { useLocale } from '@/hp/component/Locale'

export interface GiftTableProps {
  list: any // TODO should refactor this type
}

const GiftTable = ({ list }: GiftTableProps) => {
  const t = useLocale()
  return (
    <React.Fragment>
      <div className={styles['gift-table']}>
        <Table>
          <TableHeader className={styles['table-gift-header']}>
            <TableRow>
              <TableHead className={styles['table-gift-dh']}>
                {t('vip.detail.vipLevel')}
              </TableHead>
              <TableHead className={styles['table-gift-dh']}>
                {t('vip.detail.upgradeExp')}
              </TableHead>
              <TableHead className={styles['table-gift-dh']}>
                {t('vip.detail.maintainExp')}
              </TableHead>
              <TableHead className={styles['table-gift-dh']}>
                {t('vip.detail.upgrades')}
              </TableHead>
              <TableHead className={styles['table-gift-dh']}>
                {t('vip.detail.monthlyRedPacket')}
              </TableHead>
              <TableHead className={styles['table-gift-dh']}>
                {t('vip.detail.birthday')}
              </TableHead>
              <TableHead className={styles['table-gift-dh']}>
                {t('vip.detail.holidayGift')}
              </TableHead>
              <TableHead className={styles['table-gift-dh']}>
                {t('vip.detail.exclusiveEvent')}
              </TableHead>
              <TableHead className={styles['table-gift-dh']}>
                {t('vip.detail.fastMoneyOut')}
              </TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {list?.map((item: any, index: number) => (
              <TableRow key={item.level} className={styles['table-gift-tr']}>
                <TableCell className={styles['gift-td']}>
                  {item.levelName}
                </TableCell>
                <TableCell className={styles['gift-td']}>
                  {/* 特殊处理，v1升级不需要经验，本列向后取值显示*/}
                  {index
                    ? fortmatNumberWithUnits(list[index - 1].upgradeExp, {
                        precision: 3,
                        defaultValue: '-',
                      })
                    : '-'}
                </TableCell>
                <TableCell className={styles['gift-td']}>
                  {fortmatNumberWithUnits(item.maintainExp, {
                    precision: 3,
                    defaultValue: '-',
                  })}
                </TableCell>
                <TableCell className={styles['gift-td']}>
                  {fortmatNumberWithUnits(item.upgradeCashGift, {
                    precision: 3,
                    defaultValue: '-',
                  })}
                </TableCell>
                <TableCell className={styles['gift-td']}>
                  {fortmatNumberWithUnits(item.monthCashGift, {
                    precision: 3,
                    defaultValue: '-',
                  })}
                </TableCell>
                <TableCell className={styles['gift-td']}>
                  {fortmatNumberWithUnits(item.birthdayCashGift, {
                    precision: 3,
                    defaultValue: '-',
                  })}
                </TableCell>
                <TableCell className={styles['gift-td']}>
                  <div className={styles['ture-false']}>
                    {item.holidayGifts ? (
                      <div className={styles['is-true']} />
                    ) : (
                      <div className={styles['not-true']} />
                    )}
                  </div>
                </TableCell>
                <TableCell className={styles['gift-td']}>
                  <div className={styles['ture-false']}>
                    {item.exclusiveActivity ? (
                      <div className={styles['is-true']} />
                    ) : (
                      <div className={styles['not-true']} />
                    )}
                  </div>
                </TableCell>
                <TableCell className={styles['gift-td']}>
                  <div className={styles['ture-false']}>
                    {item.fastWithdrawals ? (
                      <div className={styles['is-true']} />
                    ) : (
                      <div className={styles['not-true']} />
                    )}
                  </div>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </React.Fragment>
  )
}

export default GiftTable
