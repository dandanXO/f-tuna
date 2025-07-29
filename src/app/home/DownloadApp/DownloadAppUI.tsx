import React from 'react'
import './index.scss'
import Image from 'next/image'
import QRCodeComponent from '../components/Download/QRCodeComponent'
import { getH5BaseDomain } from '@/utils/common'
import { VipCodeIndentifier } from '@/utils/constant'
import { getApiHost } from '@fenix/sdk/dist/utils/domain'
import styles from '@/components/footer/style.module.scss'

const DownloadAppUI = () => {
  const getDownloadLink = () => {
    const domain = getH5BaseDomain()
    let link = domain + '/download'
    let vipCode
    if (typeof Window !== 'undefined') {
      vipCode = localStorage.getItem(VipCodeIndentifier)
    }
    if (vipCode && vipCode.length > 0) {
      link = link + `/${vipCode}`
    }
    return link
  }

  const bottomContentLogos = [
    '/assets/home/downloadApp/logos/vnpay.png',
    '/assets/home/downloadApp/logos/viettelpay.png',
    '/assets/home/downloadApp/logos/momo.png',
    '/assets/home/downloadApp/logos/zalopay.png',
    '/assets/home/downloadApp/logos/vcb.png',
    '/assets/home/downloadApp/logos/vib.png',
    '/assets/home/downloadApp/logos/techcom.png',
    '/assets/home/downloadApp/logos/vietinbank.png',
    '/assets/home/downloadApp/logos/acb.png',
    '/assets/home/downloadApp/logos/sacombank.png',
    '/assets/home/downloadApp/logos/bidv.png',
    '/assets/home/downloadApp/logos/vpbank.png',
  ]

  const handlerToLink = () => {
    const domain = getApiHost().replace(
      'https://client-api.',
      'https://download.'
    )
    window.open(`${domain}/${localStorage.getItem(VipCodeIndentifier) || ''}`)
  }
  return (
    <div className="download-app-container">
      <div className="content">
        <div className="left">
          <div className="title-top">
            Khám phá thêm nhiều trải nghiệm thú vị hơn với phiên bản ứng dụng
            của AB77
          </div>
          <div className="line"></div>
          <div className="qr-code-box">
            <div className="left-qrcode">
              <div className="qrcode">
                <QRCodeComponent size={120} url={getDownloadLink() || ''} />
              </div>
              <div className="qrcode-line"></div>
              <div className="qrcode-text">Quét mã QR để tải ứng dụng</div>
            </div>
            <div className="right-btn">
              <div className="btn">
                <div className="btn-content">
                  <Image
                    src="/assets/home/downloadApp/apple.svg"
                    alt="logo"
                    width={40}
                    height={24}
                    className={'app-img'}
                  />
                  <div className="divider"></div>
                  Phiên bản dành cho iOS
                </div>
              </div>
              <div className="btn">
                <div className="btn-content">
                  <Image
                    src="/assets/home/downloadApp/android.svg"
                    alt="logo"
                    width={40}
                    height={24}
                    className={'app-img'}
                  />
                  <div className="divider"></div>
                  Phiên bản dành cho Android
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="right">
          <Image
            src="/assets/home/downloadApp/right-img.png"
            alt="icon"
            width={588}
            height={360}
          />
        </div>
      </div>
      <div className="bottom-logos">
        <div className="logo-container">
          {bottomContentLogos.map((logo, index) => (
            <Image
              width={106}
              height={50}
              className="logo-icon"
              alt="logo"
              key={index}
              src={logo}
            />
          ))}
          {bottomContentLogos.map((logo, index) => (
            <Image
              width={106}
              height={50}
              className="logo-icon"
              alt="logo"
              key={`duplicate-${index}`}
              src={logo}
            />
          ))}
        </div>
      </div>
    </div>
  )
}

export default DownloadAppUI
