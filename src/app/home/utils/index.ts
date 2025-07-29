import { DeviceType } from '@/hp/type'
import { baseurl } from '@/hp/config'

export async function openWindowAsync(req: () => any) {
  let openUrl = `/loading`
  const newWindow = window.open(openUrl)
  if (!newWindow) {
    return Promise.reject()
  }

  try {
    const res = await req()

    if (!newWindow) {
      return Promise.reject()
    }

    if (res.type === 'iframe') {
      newWindow.onload = () => {
        // console.log('New window loaded')
        const deviceType = DeviceType.PC
        // 从localStorage获取用户信息
        const userStr = localStorage.getItem('user')
        const user = userStr ? JSON.parse(userStr) : null
        const userId = user?.userInfo?.id || ''
        // console.log('user:', user, userId)
        // console.log('openWindowAsync iframe:', res.params, deviceType, userId)
        const { channelId, channelGameCode, gameType, gameId } = res.params
        // 用iframe的方式打开游戏
        const iframe = newWindow.document.createElement('iframe')
        iframe.style.width = '100%'
        iframe.style.height = '100%'
        iframe.style.border = 'none'
        iframe.style.overflow = 'hidden'
        iframe.style.position = 'absolute'
        iframe.style.top = '0'
        iframe.style.left = '0'
        iframe.style.zIndex = '9999'
        iframe.style.backgroundColor = '#000'
        iframe.allow =
          'web-share *; clipboard-write *; screen-wake-lock *; fullscreen *;'
        iframe.src = `${baseurl}/cooperate/gameCenter/loginPg?channelId=${channelId}&channelGameCode=${channelGameCode}&gameType=${gameType}&gameId=${gameId}&deviceType=${deviceType}&userId=${userId}`
        newWindow.document.body.appendChild(iframe)
        iframe.onload = () => {
          console.log('Iframe loaded successfully')
        }
        iframe.onerror = (error) => {
          console.error('Error loading iframe:', error)
        }
      }
    } else {
      if (typeof res === 'string') {
        newWindow?.location.replace(res)
      } else {
        if (res.writeHtml) {
          newWindow?.document.write(res.html)
        }
      }
    }

    return Promise.resolve()
  } catch (e) {
    console.error('Error opening game window:', e)
    newWindow?.close()
    return Promise.reject()
  }
}
