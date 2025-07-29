'use client'

import { ChatWootBaseUrl, ChatWootWebToken } from '@/utils/constant'
import { localCache } from '@fenix/sdk/dist/utils/cache'
import React from 'react'

declare global {
  interface Window {
    chatwootSettings: {
      hideMessageBubble: boolean
      showPopoutButton: boolean
      launcherTitle: string
      darkMode: string
      position: string
      locale: string
      type: string
    }
    chatwootSDK: {
      run: (options: { websiteToken: string; baseUrl: string }) => void
    }
  }
}

class ChatwootWidget extends React.Component {
  componentDidMount() {
    // Add Chatwoot Settings

    window.chatwootSettings = {
      hideMessageBubble: true,
      position: 'right', // This can be left or right
      locale: 'zh_CN', // Language to be set
      type: 'standard', // [standard, expanded_bubble]
      launcherTitle: 'Fenix', // Add the missing property 'launcherTitle'
      darkMode: 'auto',
      showPopoutButton: false,
    }

    // Paste the script from inbox settings except the <script> tag
    ;(function (d, t) {
      // let BASE_URL = localCache.getCache('endpoint')
      //   ? `https://chat.${localCache.getCache('endpoint')}`
      //   : ChatWootBaseUrl
      let BASE_URL = ChatWootBaseUrl
      // let BASE_URL = ChatWootBaseUrl
      let g = d.createElement(t) as HTMLScriptElement
      let s = d.getElementsByTagName(t)[0]
      g.src = BASE_URL + '/packs/js/sdk.js'
      if (s) {
        s.parentNode?.insertBefore(g, s)
      }
      g.async = !0
      g.onload = function () {
        window.chatwootSDK.run({
          websiteToken: ChatWootWebToken,
          baseUrl: BASE_URL,
        })
      }
    })(document, 'script')
  }

  render() {
    return null
  }
}

export default ChatwootWidget
