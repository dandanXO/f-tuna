# Locale 组件使用说明
该组件用于统一获取多语言文案

## 使用方法
### 在jsx中便捷使用
```jsx
import { Locale } from '@/hp/component/Locale'
// 'wallet.amountInput.limit': '限额{minAmount}～{maxAmount}元', // 金额输入文案
...
<div>
  <Locale k="wallet.amountInput.limit" minAmount="123" maxAmount="345" />
</div>
```

### 在js中更灵活使用

```typescript
import { useLocale } from '@/hp/component/Locale'
  
const t = useLocale()


// 'wallet.amountInput.limit': '限额{minAmount}～{maxAmount}元', // 金额输入文案
let text = t('wallet.amountInput.limit', { minAmount: 123, maxAmount: 345 });

```

