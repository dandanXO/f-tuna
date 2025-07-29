# Authenticate 组件使用说明
该组件用于用户认证，包括登录、注册。保障业务开发无需关心认证逻辑，只需调用该组件提供的接口和数据即可。

## 使用方法
### 在jsx中便捷使用
#### demo1 使用deny和allow方法
- 在未登录时会在执行deny方法，渲染其中的组件。deny方法接收一个对象，包含loginMutation，即登录的方法。
- 在已登录时会执行allow方法，渲染其中的组件。allow方法接收一个对象，包含user，即当前登录的用户信息，和logoutMutation，即登出的方法。
```jsx
import { Authenticate } from './Authenticate';

...
<div>
  <Authentication
    deny={({ loginMutation }) => (
      <button
        onClick={() => {
          loginMutation.mutate({
            isPhoneLogin: false,
            data: {
              userName: 'edtest11',
              password: 'qwer1234',
            },
          })
        }}
      >
        {loginMutation.isPending ? 'loading...' : 'login'}
      </button>
    )}
    allow={({ user, logoutMutation }) => (
      <div>
        hello, {user.userName}
        <button className="ml-4" onClick={logoutMutation.mutate}>
          {logoutMutation.isPending ? 'loading...' : 'logout'}
        </button>
      </div>
    )}
  />
</div>
```
## demo2 直接渲染子组件,实现demo1中相同功能
```jsx
import { Authenticate } from './Authenticate';

...
<div>
  <Authentication>
    {({ user, loginMutation, logoutMutation }) => (
      <div>
        {user ? (
          <div>
            <p>hello, {user.userName}</p>
            <button onClick={logoutMutation.mutate}>logout</button>
          </div>
        ) : (
          <div>
            <button
              onClick={() => {
                loginMutation.mutate({
                  isPhoneLogin: false,
                  data: {
                    userName: 'edtest11',
                    password: 'qwer1234',
                  },
                })
              }}
            >
              {loginMutation.isPending ? 'loading...' : 'login'}
            </button>
          </div>
        )}
      </div>
    )}
  </Authentication>
</div>
```

### 在js中更灵活使用
注：如果无需复杂逻辑建议直接使用以上Authenticate组件可以满足大部分场景。
```typescript
import { useAuthenticate } from '@/hp/component/Authenticate'

const { user, logoutMutation, loginMutation } = useAuthenticate()
if (user) {
  console.log('auth user:', user.userName)
} else {
  console.log('not login yet')
}
```

## 应用外层需要Provider包裹（业务开发忽略此处，系统架构时会初始化该内容）
以下demo中的AuthProvider是必须的，用于初始化用户信息，以及提供登录和登出时需要更新应用的内容，如localStorage中用户的信息。
```jsx
import { AuthProvider, ILoginResponse } from '@/hp/component/Authenticate'

const handleLogin = async (data: ILoginResponse) => {
  window.localStorage.setItem('user', JSON.stringify({ userInfo: data }))
  hpAxios.defaults.headers.common['Authorization'] = data.token
}

const handleLogout = async () => {
  window.localStorage.removeItem('user')
}

let initData: { userInfo?: ILoginResponse } = {}
if (typeof window !== 'undefined') {
  try {
    initData = JSON.parse(window.localStorage.getItem('user') || '{}')
    hpAxios.defaults.headers.common['Authorization'] =
      initData.userInfo?.token
  } catch (e) {
    initData = {}
  }
}

...
    <AuthProvider
      onLogin={handleLogin}
      onLogout={handleLogout}
      initialUser={initData?.userInfo}
    >
      <App />
    </AuthProvider>
...
```
