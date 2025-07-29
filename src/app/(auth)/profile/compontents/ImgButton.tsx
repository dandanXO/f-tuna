import React from 'react'
import styles from './styles/imgButton.module.scss'
import { useRouter } from 'next/navigation'
import Image from 'next/image'

interface ButtonProps {
  imgSrc: string
  href: string
  text: string
}

const IMGButton: React.FC<ButtonProps> = ({ imgSrc, href, text }) => {
  const router = useRouter()
  const handClick = (href: string) => {
    router.push(href)
  }

  return (
    <React.Fragment>
      <div className={styles['img-button']} onClick={() => handClick(href)}>
        <div className={styles['img']}>
          <Image src={imgSrc} fill alt="icon" />
        </div>
        <div className={styles['text']}>{text}</div>
      </div>
    </React.Fragment>
  )
}

export default IMGButton
