import React from 'react'
import { QRCodeCanvas } from 'qrcode.react'

interface QRCodeComponentProps {
  url: string
  size?: number
}

const QRCodeComponent = ({ url, size = 80 }: QRCodeComponentProps) => {
  return (
    <QRCodeCanvas
      key={url}
      size={size}
      value={url}
      style={{ borderRadius: '4px' }}
    />
  )
}

export default QRCodeComponent
