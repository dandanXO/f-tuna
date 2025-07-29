import React, { useState } from 'react'
import Image from 'next/image'
import { IGameInfo } from '@/hp/service/game/types'
import { useLocale } from '@/hp/component/Locale'
import { getGameImgUrl } from '@/app/utils'
import styles from './styles.module.scss'
import { getMaintainTime } from '@/hp/utils/gameUtils'
import { toast } from 'react-hot-toast'
import classNames from 'classnames'

function GameItemCard({
  item,
  handleGameSelector,
}: {
  item: IGameInfo
  handleGameSelector: (gameId: IGameInfo) => void
}) {
  const t = useLocale()
  const [hoveredItem, setHoveredItem] = useState<string | null>(null)
  const getLogoImg = (gameInfo: IGameInfo, type: number) => {
    return gameInfo.logoList
      ? getGameImgUrl(gameInfo.logoList, type)
      : undefined
  }
  const boxImg = item.logoList ? getGameImgUrl(item.logoList) : undefined

  // 旧版本的游戏标签， 2025-03-31
  const getGameTag = (indexInfo: number) => {
    return {
      1: t('home.game.comingSoon'),
      2: t('home.game.new'),
      3: t('home.game.recommend'),
    }[indexInfo]
  }

  const gameTagClass = (indexInfo: number) => {
    console.log(
      'classname',
      [
        'tag-comming',
        'tag-new',
        'tag-hot', // recomend
      ][indexInfo - 1]
    )
    return [
      'tag-comming',
      'tag-new',
      'tag-hot', // recomend
    ][indexInfo - 1]
  }

  const maintainTimeObj = getMaintainTime(item)
  const maintainTime = maintainTimeObj?.dateStr ?? ''

  const activeIndexInfo = item.indexInfos?.find(
    (v) => v.indexInfo !== 0 && v.deviceType === 0
  )

  const onClick = () => {
    if (maintainTime) {
      toast(t('home.game.maintenanceToast'))
    } else {
      handleGameSelector(item)
    }
  }
  console.log('activeIndexInfo', activeIndexInfo)

  return (
    <li
      data-testid="game-item"
      className={styles['game-item']}
      onMouseEnter={() => setHoveredItem(String(item.id))}
      onMouseLeave={() => setHoveredItem(null)}
      onClick={() => onClick()}
    >
      <Image
        quality={100}
        fill
        src={
          hoveredItem === String(item.id)
            ? getLogoImg(item, 2) || '/placeholder.png'
            : getLogoImg(item, 1) || '/placeholder.png'
        }
        alt="logo-image"
        unoptimized
      />

      <div className={styles['img-box']}>
        {boxImg && boxImg !== '/' && (
          <Image
            width={70}
            height={70}
            src={boxImg}
            alt="box-img"
            unoptimized
          />
        )}
      </div>
      {activeIndexInfo && !maintainTime && (
        <div
          // className={`${styles['game-tag']} ${styles[`game-tag${activeIndexInfo?.indexInfo}`]}`}
          className={classNames(styles['game-tag'], {
            [styles['tag-comming']]: activeIndexInfo?.indexInfo === 1,
            [styles['tag-new']]: activeIndexInfo?.indexInfo === 2,
            [styles['tag-hot']]: activeIndexInfo?.indexInfo === 3,
          })}
        >
          {/* <span
            className={
              styles[gameTagClass(activeIndexInfo?.indexInfo as number)]
            }
          ></span> */}
        </div>
      )}
      {maintainTime && (
        <div className={`${styles['game-maintenance']}`}>
          <span className={styles.maintenance}>
            {t('home.game.maintenance')}
          </span>
          <span>{maintainTime}</span>
        </div>
      )}
    </li>
  )
}

export default GameItemCard
