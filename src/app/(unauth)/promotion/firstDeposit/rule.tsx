import { useGetDepositActivityCopywritingConfig } from '@/hp/querys/promotion'
import React from 'react'

const Rule = () => {
  const { data } = useGetDepositActivityCopywritingConfig({ coins: 'VND' })
  const { description } = data?.data[0] || ''
  return (
    <div className="rule-container">
      <h2 className="promotion-rule-title">CHÍNH SÁCH KHUYẾN MÃI</h2>
      <div
        className="promotion-rule-section"
        contentEditable={false}
        dangerouslySetInnerHTML={{
          __html: description || '',
        }}
      ></div>
      {/* <div className="promotion-rule-section">
        <p>
          1.Sau khi nạp tiền: Số tiền cược hợp lệ phải đạt được (số tiền nạp +
          số tiền thưởng ) * 6 số vòng cược mới có thể thể rút tiền, nếu không
          đạt được số tiền đặt cược được chỉ định, tất cả khoản tiền thưởng sẽ
          bị khấu trừ (cược cả hai bên không được tính cược hợp lệ).
        </p>
      </div>
      <div className="promotion-rule-section">
        <p>Ví dụ nạp đầu:</p>
        <p>
          Trường hợp thực tế 1: Nạp 100K nhận thưởng 60K , yêu cầu cược (100K +
          60K)*6=0.96Tr cược hợp lệ mới có thể rút tiền.
        </p>
        <p>
          Trường hợp thực tế 2: Nạp 6Tr nhận được khuyến mãi tối đa 3Tr , số
          tiền cược hợp lệ cần đạt được (3Tr +3Tr)*6 =36Tr, cộng với số tiền nạp
          trên lệch(6Tr - 3Tr)*1=3Tr, yêu cầu đạt cược hợp lệ 39Tr mới có thể
          rút tiền.
        </p>
        <p>Ví dụ nạp lần 2:</p>
        <p>
          Trường hợp thực tế 1: Nạp 100K, nhận thưởng 30K , yêu cầu cược (100K +
          30K)*6=0.78Tr cược hợp lệ mới có thể rút tiền.
        </p>
        <p>
          Trường hợp thực tế 2: Nạp 20Tr, nhận được khuyến mãi tối đa 3Tr, số
          tiền cược hợp lệ cần đạt được (3Tr+3Tr)*6 =36Tr, cộng với số tiền nạp
          trên lệch (20Tr - 3Tr)*1=17Tr, yêu cầu đạt cược hợp lệ 53Tr mới có thể
          rút tiền.
        </p>
      </div>

      <div className="promotion-rule-section">
        2. Người dùng đặt cược vào các trò chơi tại 2 Game Casino và Slots cần
        cược hợp lệ 12 vòng mới có thể rút tiền.
      </div>

      <div className="promotion-rule-section">
        3. Sau khi người dùng hoàn tất việc nạp tiền, chương trình khuyến mãi
        này sẽ kéo dài trong vòng 7 ngày. Trong thời gian này, người chơi cần
        chọn có tham gia hay không tại trang khuyến mãi. Nếu trong vòng 7 ngày
        không tham gia hoặc có hành động rút tiền, sẽ coi như từ bỏ quyền tham
        gia và không thể tham gia hoạt động này.
      </div>

      <div className="promotion-rule-section">
        <p>
          4. Chương trình khuyến mãi áp dụng duy nhất một tài khoản cho một cá
          nhân, một gia đình, một địa chỉ nhà, một địa chỉ email, một số điện
          thoại, một tài khoản ngân hàng và một địa chỉ IP.
        </p>
      </div>

      <div className="promotion-rule-section">
        5. Công ty có quyền quyết định liệu thành viên có sử dụng chương trình
        khuyến mãi để đặt cược bất thường hay không, chúng tôi sẽ theo dõi hành
        vi của thành viên một cách nghiêm ngặt. Khi phát hiện thành viên vi
        phạm, gian lận hoặc lợi dụng quy định và điều khoản của công ty để hưởng
        lợi cá nhân. Trong trường hợp này, chúng tôi có quyền tạm ngưng việc
        đăng nhập của thành viên và tạm ngừng việc sử dụng trang web của chúng
        tôi mà không cần thông báo trước, đồng thời thu hồi tất cả các phần
        thưởng khuyến mãi và các lợi ích khác phát sinh từ việc này.
      </div>
      <div className="promotion-rule-section">
        6. Định nghĩa doanh thu hợp lệ: Khi có thắng cược: Doanh thu hợp lệ = số
        tiền thanh toán - số tiền cược (giá trị tối đa không vượt quá số tiền
        cược), nghĩa là doanh thu hợp lệ ≤ số tiền vốn; Khi có thua cược: Doanh
        thu = số tiền thua lỗ.
      </div>

      <div className="promotion-rule-section">
        7. Nếu xảy ra vấn đề với chương trình khuyến mãi này, công ty chúng tôi
        có quyền sửa đổi, đình chỉ hoặc hủy bỏ chương trình khuyến mãi này bất
        cứ lúc nào.
      </div> */}
    </div>
  )
}

export default Rule
