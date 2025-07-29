'use client'
import React from 'react'
import styles from './styles/page.module.scss'
import { useLocale } from '@/hp/component/Locale'
import AccordionList from './compontents/AccordionList'

export default function Help() {
  const t = useLocale()
  return (
    <div className={styles['about-us']}>
      <div className={styles['banner']}>
        <img src="/assets/about/banner.svg" />
      </div>
      <div className={styles['about-all']}>
        <div className={styles['title']}>
          Về chúng tôi - AB77
          <div className={styles['title-text']}>
            AB77 - Nền tảng cá cược trực tuyến uy tín - minh bạch mà bạn không
            thể bỏ qua. Hiểu rõ hơn về chúng tôi để có được trải nghiệm tuyệt
            vời nhất. Nhắc tới Top địa chỉ cá cược uy tín nhất 2024, chắc chắn
            không thể bỏ qua AB77, tân binh mới nổi trên thị trường trò chơi
            trực tuyến. Nhà cái chúng tôi theo đuổi tôn chỉ “An Toàn – Uy Tín –
            Xanh Chín”, hứa hẹn mang tới cho người chơi những trải nghiệm tốt
            nhất. Ở thời điểm hiện tại, AB77VNN đã và đang hướng tới mục tiêu
            “Trở Thành Nhà Cung Cấp Hàng Đầu Trong Ngành Công Nghiệp Cá Cược”.
          </div>
        </div>
        <div className={styles['content']}>
          <AccordionList />
        </div>
      </div>
    </div>
  )
}
