interface Window {
  vipAgents: {
    name?: string
    platform?: 'Facebook' | 'Google' | 'Tiktok'
    tagId?: string
    trackKey?: string
  }[]
  gtag: (type: 'event' | 'config', gaEvent: string, params?: any) => void
  fbq: (type: 'track' | 'init', pixelEvent: string, options?: any) => void
  ttq: {
    track: (eventName: string, eventValue?: any) => void
    [property: string]: any
  }
}
