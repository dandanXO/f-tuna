import React from 'react'
import * as Accordion from '@radix-ui/react-accordion'
import { styled, keyframes } from '@stitches/react'
import { mauve } from '@radix-ui/colors'
import { ChevronDownIcon } from '@radix-ui/react-icons'
import TheFirstArticle from './TheFirstArticle'
import TheThirdArticle from './TheThirdArticle'
import TheFourthArticle from './TheFourthArticle'
import './content.scss'

const AccordionDemo = () => (
  <AccordionRoot type="single" defaultValue="item-1" collapsible>
    <AccordionItem value="item-1">
      <AccordionTrigger>Giới thiệu về chúng tôi - AB77</AccordionTrigger>
      <AccordionContent>
        <TheFirstArticle />
      </AccordionContent>
    </AccordionItem>

    <AccordionItem value="item-2">
      <AccordionTrigger>Nhiệm vụ của AB77 kể từ khi ra mắt</AccordionTrigger>
      <AccordionContent>
        <div className="about-content-text">
          Ngay từ thời điểm ra mắt, AB77 đã xây dựng mục tiêu: Trở thành địa chỉ
          cá cược số 1 thị trường. Điều này cũng chứng minh rõ qua số lượng
          người chơi và chất lượng dịch vụ. Nhà cái chúng tôi nói không với các
          hoạt động lừa đảo, mua/bán thông tin trái phép.
        </div>
      </AccordionContent>
    </AccordionItem>

    <AccordionItem value="item-3">
      <AccordionTrigger>
        AB77 tạo nên sự khác biệt như thế nào?
      </AccordionTrigger>
      <AccordionContent>
        <TheThirdArticle />
      </AccordionContent>
    </AccordionItem>
    <AccordionItem value="item-4">
      <AccordionTrigger>Cam kết của AB77 đối với người chơi</AccordionTrigger>
      <AccordionContent>
        <TheFourthArticle />
      </AccordionContent>
    </AccordionItem>

    <AccordionItem value="item-5">
      <AccordionTrigger>Lời kết</AccordionTrigger>
      <AccordionContent>
        <div className="about-content-text">
          AB77 là thương hiệu cá cược trực tuyến hàng đầu thị trường, sự lựa
          chọn tuyệt vời của hơn 100N người chơi hiện nay. Với tôn chỉ “Mang đến
          cho khách hàng những trải nghiệm tuyệt vời nhất”, chúng tôi luôn cố
          gắng không ngừng để đem lại sự hài lòng, trở thành tụ điểm giải trí
          đáng tin cậy mà bạn có thể yên tâm truy cập mỗi ngày.
        </div>
      </AccordionContent>
    </AccordionItem>
  </AccordionRoot>
)

const AccordionRoot = styled(Accordion.Root, {
  borderRadius: 8,
  width: '100%',
  backgroundColor: '#fffffff',
})

const AccordionItem = styled(Accordion.Item, {
  overflow: 'hidden',
  marginTop: 12,
  borderRadius: 8,
  border: '1px solid #EAEAF0',
  color: '#000000',

  '&:hover': {
    cursor: 'pointer',
  },
})

const AccordionTrigger = React.forwardRef(
  ({ children, ...props }, forwardedRef) => (
    <StyledHeader>
      <StyledTrigger {...props} ref={forwardedRef}>
        {children}
        <StyledChevron aria-hidden />
      </StyledTrigger>
    </StyledHeader>
  )
)

const AccordionContent = React.forwardRef(
  ({ children, ...props }, forwardedRef) => (
    <StyledContent {...props} ref={forwardedRef}>
      <StyledContentText>{children}</StyledContentText>
    </StyledContent>
  )
)

const StyledHeader = styled(Accordion.Header, {
  all: 'unset',
  display: 'flex',
  backgroundColor: '#F8F8F8',
})

const StyledTrigger = styled(Accordion.Trigger, {
  all: 'unset',
  fontFamily: 'inherit',
  padding: '0 20px',
  height: 45,
  flex: 1,
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'space-between',
  fontSize: 15,
  lineHeight: 1,
  color: '#000000',
  boxShadow: `0 1px 0 ${mauve.mauve6}`,
  backgroundColor: '#F8F8F8',
  borderRadius: '8px',
})

const StyledChevron = styled(ChevronDownIcon, {
  color: '#000000',
  backgroundImage:
    "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='%23000'%3E%3Cpath d='M7 10l5 5 5-5z'/%3E%3C/svg%3E\")",
  transition: 'transform 300ms cubic-bezier(0.87, 0, 0.13, 1)',
  '[data-state=open] &': { transform: 'rotate(180deg)' },
})

const slideDown = keyframes({
  from: { height: 0 },
  to: { height: 'var(--radix-accordion-content-height)' },
})

const slideUp = keyframes({
  from: { height: 'var(--radix-accordion-content-height)' },
  to: { height: 0 },
})

const StyledContent = styled(Accordion.Content, {
  overflow: 'hidden',
  fontSize: 15,
  color: mauve.mauve11,
  backgroundColor: '#F5F5FA',

  '&[data-state="open"]': {
    animation: `${slideDown} 300ms cubic-bezier(0.87, 0, 0.13, 1)`,
  },
  '&[data-state="closed"]': {
    animation: `${slideUp} 300ms cubic-bezier(0.87, 0, 0.13, 1)`,
  },
})

const StyledContentText = styled('div', {
  padding: '15px 20px',
})

export default AccordionDemo
