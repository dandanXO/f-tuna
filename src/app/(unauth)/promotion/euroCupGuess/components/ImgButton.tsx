import React from 'react'
import styles from './imgButton.module.scss'
import { IGuessItem } from '@/hp/service/promotion/types'

interface ButtonProps {
  teamId: number
  imgSrc: string
  title: string
  effective: boolean
  myGuessList: IGuessItem[]
  guessedTeamList: IGuessItem[]
  handClick: () => void
}

const IMGButton: React.FC<ButtonProps> = ({
  teamId,
  imgSrc,
  title,
  effective,
  myGuessList,
  guessedTeamList,
  handClick,
}) => {
  const myGuessTeam = myGuessList.find((item) => item.teamId === teamId)
  const guessedTeam = guessedTeamList.find((item) => item.teamId === teamId)
  return (
    <React.Fragment>
      <div className={styles['img-button-mid']}>
        {guessedTeam?.betCount ? (
          <div className={styles['b-num']}>{guessedTeam?.betCount}</div>
        ) : (
          <div className={styles['b-num-0']}>0</div>
        )}

        <img className={styles['b-img']} src={imgSrc} />
        <div className={styles['b-title']}>{title}</div>
        {effective ? (
          <div className={styles['b-button']} onClick={() => handClick()}>
            CHỌN {myGuessTeam?.betCount || ''}
          </div>
        ) : (
          <div className={styles['b-button-desible']}>
            CHỌN {myGuessTeam?.betCount || ''}
          </div>
        )}
      </div>
    </React.Fragment>
  )
}

export default IMGButton
