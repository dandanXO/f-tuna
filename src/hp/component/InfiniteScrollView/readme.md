# InfiniteScrollView 组件使用说明
配合useInfiniteQuery使用，实现无限滚动加载数据。 

## 参数说明：

- loadingMoreView: 底部加载更多时显示的loading视图
- loadingView: 数据加载中显示的loading视图
- noDataView: 没有数据时显示的视图
- errorView: 加载数据失败时显示的视图
- dataToRowItem: 将数据转换为行视图的函数, 大部分场景接口数据不能直接使用，需要转换为每列的数据。
- renderRow?: 渲染行视图的函数
- children: 子视图，第一个参数为dataToRowItem转换后的数据，第二个参数为接口返回的原始数据

## 使用示例：

```tsx
<InfiniteScrollView
  infiniteQuery={useOrderDetailInfiniteQuery(day, status, gameId)}
  loadingMoreView={
    <h3>
      <Spinner />
    </h3>
  }
  loadingView={
    <div className={styles['empty']}>
      <Spinner />
    </div>
  }
  noDataView={
    <div className={styles['empty']}>
      <Image
        src="/assets/order/common_empty.svg"
        alt=""
        width={30}
        height={50}
      />
      <p>{t('betting.noData')}</p>
    </div>
  }
  dataToRowItem={useCallback<TDataToRowItem<IOrder[], IOrder>>(
    (data) => data?.pages?.flatMap((item) => item?.data?.records) ?? [],
    []
  )}
>
  {(items) => (
    <ul>
      {items.map((item) => (
        <DetailItem key={item.id} order={item} loading />
      ))}
    </ul>
  )}
</InfiniteScrollView>
```
