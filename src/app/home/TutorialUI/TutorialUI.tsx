import React from 'react'
import './index.scss'
import Image from 'next/image'
import { useAuthenticate } from '@/hp/component/Authenticate'
import { useRouter } from 'next/navigation'

const TutorialUI = () => {
  const router = useRouter()
  const { user } = useAuthenticate()

  const toRegister = () => {
    if (!!user) {
      router.push('/home/gameSelector')
    } else {
      router.push('/register')
    }
  }
  const toTopup = () => {
    if (!!user) {
      router.push('/wallet?tab=deposit')
    } else {
      router.push('/login')
    }
  }
  const toGame = () => {
    router.push('/home/gameSelector')
  }
  const toWithdraw = () => {
    if (!!user) {
      router.push('/wallet?tab=withdraw')
    } else {
      router.push('/login')
    }
  }
  return (
    <div className="tutorial-container">
      <div className="content">
        <div className="title">
          <Image
            src="/assets/home/tutorial/title-icon.svg"
            alt="icon"
            width={24}
            height={24}
          />
          Làm thế nào để bắt đầu với AB77 ?
        </div>
        <div className="tutorialList">
          <div className="tutorialItem-box">
            <div className="tutorialItem" onClick={toRegister}>
              {/* <img
                src="/assets/home/tutorial/step-decoration.png"
                alt="decoration"
                className="decoration-img"
              /> */}
              <Image
                src="/assets/home/tutorial/step-1.png"
                alt="icon"
                width={48}
                height={48}
                className="icon"
              />
              <div className="title-text">Mở tài khoản</div>
              <p className="description-text">
                Nhấn chọn đăng ký và cung cấp thông tin cá nhân theo yêu cầu để
                có thể tiến hành tạo tài khoản.
              </p>
            </div>
            <div className="step-box">
              <div className="stepItem">
                <div className="stepLine"></div>
                <div className="stepText">Bước 1</div>
              </div>
            </div>
          </div>
          <div className="tutorialItem-box">
            <div className="tutorialItem" onClick={toTopup}>
              {/* <img
                src="/assets/home/tutorial/step-decoration.png"
                alt="decoration"
                className="decoration-img"
              /> */}
              <Image
                src="/assets/home/tutorial/step-2.png"
                alt="icon"
                width={48}
                height={48}
                className="icon"
              />
              <div className="title-text">Gửi tiền vào ví chính</div>
              <p className="description-text">
                {` Chọn mục “Nạp tiền” => thêm thông tin ngân hàng => Chọn hình thức nạp tiền => Điền số tiền muốn nạp (Gửi tối thiểu 50K vào ví qua Ngân hàng, Ví điện tử,...).`}
              </p>
            </div>
            <div className="step-box">
              <div className="stepItem">
                <div className="stepLine"></div>
                <div className="stepText">Bước 2</div>
              </div>
            </div>
          </div>
          <div className="tutorialItem-box">
            <div className="tutorialItem" onClick={toGame}>
              {/* <img
                src="/assets/home/tutorial/step-decoration.png"
                alt="decoration"
                className="decoration-img"
              /> */}
              <Image
                src="/assets/home/tutorial/step-3.png"
                alt="icon"
                width={48}
                height={48}
                className="icon"
              />
              <div className="title-text">Tiến hành đặt cược</div>
              <p className="description-text">
                {` Chọn sảnh game => Tham gia vào trò chơi yêu thích => Chọn bàn cược và mức cược phù hợp.`}
              </p>
            </div>
            <div className="step-box">
              <div className="stepItem">
                <div className="stepLine"></div>
                <div className="stepText">Bước 3</div>
              </div>
            </div>
          </div>
          <div className="tutorialItem-box">
            <div className="tutorialItem" onClick={toWithdraw}>
              {/* <img
                src="/assets/home/tutorial/step-decoration.png"
                alt="decoration"
                className="decoration-img"
              /> */}
              <Image
                src="/assets/home/tutorial/step-4.png"
                alt="icon"
                width={48}
                height={48}
                className="icon"
              />
              <div className="title-text">Rút tiền về ngân hàng</div>
              <p className="description-text">
                {` Đến giao diện “Rút tiền” => Chọn hình thức rút (ngân hàng, ví USDT,...) => Nhập số tiền muốn rút => Bấm “ Rút tiền ngay”`}
              </p>
            </div>
            <div className="step-box">
              <div className="stepItem">
                <div className="stepLine"></div>
                <div className="stepText">Bước 4</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default TutorialUI
