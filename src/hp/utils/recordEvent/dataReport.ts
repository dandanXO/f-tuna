// @ts-nocheck
// prettier-ignore
import { getReportDataConfig } from '@/hp/service/common'
import { VipCodeIndentifier } from '@/utils/constant'
import recordEvent from '@/hp/utils/recordEvent/index'

export function initDataReport() {
  const agentPath = window.location.pathname.split('/')[1]
  const vipCode = localStorage.getItem(VipCodeIndentifier)
  // agentPath should be start with 'vip'
  const trackKey = /^vip[\w\d]+/.test(agentPath) ? agentPath : vipCode

  if (!trackKey) return

  getReportDataConfig({
    trackKey,
  }).then((res) => {
    const vipAgents = res?.data || []
    vipAgents?.forEach((vipAgent) => {
      if (vipAgent?.platform === 'Facebook') {
        // eslint-disable-next-line
        !(function (f, b, e, v, n, t, s) {
          if (f.fbq) return
          n = f.fbq = function () {
            n.callMethod
              ? n.callMethod.apply(n, arguments)
              : n.queue.push(arguments)
          }
          if (!f._fbq) f._fbq = n
          n.push = n
          n.loaded = !0
          n.version = '2.0'
          n.queue = []
          t = b.createElement(e)
          t.async = !0
          t.src = v
          s = b.getElementsByTagName(e)[0]
          s.parentNode.insertBefore(t, s)
        })(
          window,
          document,
          'script',
          'https://connect.facebook.net/en_US/fbevents.js'
        )
        window.fbq('init', vipAgent?.tagId)
        window.fbq('track', 'PageView')
      }

      if (vipAgent?.platform === 'Tiktok') {
        // eslint-disable-next-line
        !(function (w, d, t) {
          w.TiktokAnalyticsObject = t
          var ttq = (w[t] = w[t] || [])
          ;(ttq.methods = [
            'page',
            'track',
            'identify',
            'instances',
            'debug',
            'on',
            'off',
            'once',
            'ready',
            'alias',
            'group',
            'enableCookie',
            'disableCookie',
          ]),
            (ttq.setAndDefer = function (t, e) {
              t[e] = function () {
                t.push([e].concat(Array.prototype.slice.call(arguments, 0)))
              }
            })
          for (var i = 0; i < ttq.methods.length; i++)
            ttq.setAndDefer(ttq, ttq.methods[i])
          ;(ttq.instance = function (t) {
            for (var e = ttq._i[t] || [], n = 0; n < ttq.methods.length; n++)
              ttq.setAndDefer(e, ttq.methods[n])
            return e
          }),
            (ttq.load = function (e, n) {
              var i = 'https://analytics.tiktok.com/i18n/pixel/events.js'
              ;(ttq._i = ttq._i || {}),
                (ttq._i[e] = []),
                (ttq._i[e]._u = i),
                (ttq._t = ttq._t || {}),
                (ttq._t[e] = +new Date()),
                (ttq._o = ttq._o || {}),
                (ttq._o[e] = n || {})
              var o = document.createElement('script')
              ;(o.type = 'text/javascript'),
                (o.async = !0),
                (o.src = i + '?sdkid=' + e + '&lib=' + t)
              var a = document.getElementsByTagName('script')[0]
              a.parentNode.insertBefore(o, a)
            })

          ttq.load(vipAgent?.tagId)
          ttq.page()
        })(window, document, 'ttq')
      }
    })

    window.vipAgents = vipAgents

    if (!window.localStorage.getItem('openBefore')) {
      // 首次打开埋点事件
      recordEvent.record('firstOpen')
      window.localStorage.setItem('openBefore', 'true')
    }
  })
}
