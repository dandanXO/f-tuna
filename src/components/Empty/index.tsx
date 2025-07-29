import React from 'react'
import './index.scss'
import { AlertTriangle } from 'lucide-react'

const Empty = () => {
  return (
    <div className="empty-container">
      <AlertTriangle color="#ff4d4d" size={50} />
      <span className="text">Oops! No Data</span>
    </div>
  )
}

export default Empty
