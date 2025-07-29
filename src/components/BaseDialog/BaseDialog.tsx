import React, { useRef } from 'react'
import { CSSTransition } from 'react-transition-group'
import './index.scss'

interface BaseDialogProps {
  children: React.ReactNode
  visible: boolean
  onClose?: (event: React.MouseEvent, ...args: any[]) => void
}

const BaseDialog = ({ children, visible, onClose }: BaseDialogProps) => {
  const nodeRef = useRef(null)
  return (
    <CSSTransition
      nodeRef={nodeRef}
      in={visible}
      timeout={300}
      classNames="fade"
      unmountOnExit
    >
      <div
        ref={nodeRef}
        className="baseDialog"
        onClick={(e) => onClose && onClose(e)}
      >
        <div onClick={(e: React.MouseEvent) => e.stopPropagation()}>
          {visible && children}
        </div>
      </div>
    </CSSTransition>
  )
}

export default BaseDialog
