# TUNA

> tuna: 金枪鱼，又名吞拿鱼。Fenix 前端 PC 项目


# 导航

- [技术栈](#技术栈)
- [系统必装依赖](#系统必装依赖)(安装必看 👏)
- [如何安装](#如何安装)(安装必看 👏)
- [开发常用命令](#开发常用命令)(编码必看 ⌨️)
- [项目目录结构](#项目目录结构)(编码必看 ⌨️)
- [分支规范](#分支规范)(编码必看 ⌨️)
- [代码提交](#代码提交)(编码必看 ⌨️)
- [如何开发页面](#如何开发页面)(编码必看 ⌨️)(待补充)
- [代码风格指南](#代码风格指南)(编码必看 ⌨️)

# 技术栈

- NextJs
- React
- TypeScript

# 系统必装依赖

- [Node.js 18+](https://nodejs.org/zh-cn/)
- [Yarn](https://yarnpkg.com/)
- [vite](https://cn.vitejs.dev/guide/)

# 如何安装

1. 安装系统依赖请按照上述的清单安装，版本符合要求即可

2. 安装并配置 yarn (node16 以下使用此方法，高版本请忽略)
   > yarn 不要使用 npm!

```bash
brew install yarn
```

3. 下载项目代码

4. 安装依赖

```bash
yarn
```

6. 启动项目

```bash
yarn dev
```

# 开发常用命令

```bash
yarn dev      # 开发以启动项目
```

# 项目目录结构

(待补充)

### 国际化

(待补充)

### mock

(待补充)

### 页面

app 自动注册为路由：

- example/page.tsx -> /example
- profile/user/page.tsx -> /profile/user

### 样式

(待补充)

# 分支规范

## 特殊分支
(暂定旧版本，后续修改为 mr 合并版本)

| 分支名称   | 直接提交代码 | 提交 PR           | 合并 PR         | 说明                                 |
| ---------- | ------------ | ----------------- | --------------- | ------------------------------------ |
| **master** | NO           | 一般只接收 `fix/` | NO (管理员除外) | 代码一般从 dev 分支合并              |
| **dev**    | NO           | YES               | YES             | 日常开发分支                         |
| **test**   | YES          | YES               | YES             | 测试线分支，有想测试的代码都合到这里 |

## 普通分支

如果想修复线上代码，建议从 `master` 分支拉一个新的分支，命名为 `fix/xxx` 分支。  
日常开发或者重构，建议从 `dev` 分支拉新的分支，命名为 `feat/xxx` 或者 `refactor/xxx`。

## 提交规范

提交的格式为：`<type>: <subject>`，type 用于说明 commit 的类别，subject 是 commit 原因的简短描述，type 可以使用如下类别：

| commit 前缀   | 说明                     |
| ------------- | ------------------------ |
| **init:**     | 项目初始化               |
| **feat:**     | 增加新功能               |
| **fix:**      | 修补 bug                 |
| **doc:**      | 修改文档                 |
| **change:**   | 不影响代码功能的变动     |
| **refactor:** | 对某个功能进行了重构     |
| **test:**     | 增加测试                 |
| **chore:**    | 构建过程或辅助工具的变动 |

> 比如我在工程里新增了一个组件， commit 的格式就是 feat:新增 XX 组件

# 代码提交

（暂未实现，待部署提交语法检查 lint-staged）~~代码提交前会**自动**检查代码语法，检查不过关会提交失败。~~

需要注意：

- 检查每行被 staged 的代码，不要提交无关重要的代码！
- 不要提交无意义的 `print()`
- 合并代码时记得通过提 PR 的方式，并且 assign 给管理员：

# 如何开发页面

（待补充）


# 代码风格指南

此风格指南主要基于目前流行的 JavaScript 标准。对于项目中是否应允许使用一些惯例（如 async/await，静态 class 属性等）的问题，应视具体情况而定。目前，本指南不包含并且不推荐使用任何第三阶段\*前的功能。

## 基本规则

- 每个文件只包含一个 React 组件
  - 但多个[无状态模块](https://facebook.github.io/react/docs/reusable-components.html#stateless-functions)可以放在单个文件中. eslint: [`react/no-multi-comp`](https://github.com/yannickcr/eslint-plugin-react/blob/master/docs/rules/no-multi-comp.md#ignorestateless).
- 推荐使用 JSX 语法.
- 不要使用 `React.createElement`，除非在从一个非 JSX 的文件中初始化 app.

## Class vs React.createClass vs stateless

- 如果你要用`state refs`, 推荐使用 `class extends React.Component` 而不是 `React.createClass`.
  eslint: [`react/prefer-es6-class`](https://github.com/yannickcr/eslint-plugin-react/blob/master/docs/rules/prefer-es6-class.md) [`react/prefer-stateless-function`](https://github.com/yannickcr/eslint-plugin-react/blob/master/docs/rules/prefer-stateless-function.md)

  ```jsx
  // bad
  const Listing = React.createClass({
    // ...
    render() {
      return <div>{this.state.hello}</div>;
    },
  });

  // good
  class Listing extends React.Component {
    // ...
    render() {
      return <div>{this.state.hello}</div>;
    }
  }
  ```

  如果你的模块没有状态或是没有引用`state refs`， 最好用正常函数（非箭头函数）而不是类:

  ```jsx
  // bad
  class Listing extends React.Component {
    render() {
      return <div>{this.props.hello}</div>;
    }
  }

  // bad (relying on function name inference is discouraged)
  const Listing = ({ hello }) => <div>{hello}</div>;

  // good
  function Listing({ hello }) {
    return <div>{hello}</div>;
  }
  ```

## Mixins

- [不要使用 mixins](https://facebook.github.io/react/blog/2016/07/13/mixins-considered-harmful.html).

> 为什么? Mixins 会增加隐式的依赖，导致命名冲突，并且会以雪球式增加复杂度。在大多数情况下 Mixins 可以被更好的方法替代，如：组件化，高阶组件，工具模块等。

## 命名规范

- **扩展名**: 用 `.jsx` 作为组件扩展名.

  > eslint: [`react/jsx-filename-extension`](https://github.com/yannickcr/eslint-plugin-react/blob/master/docs/rules/jsx-filename-extension.md)

- **文件名**: 用大驼峰作为文件名. 如, `ReservationCard.jsx`.

- **引用命名**: React 组件用大驼峰命名，组件的实例用小驼峰命名. eslint: [`react/jsx-pascal-case`](https://github.com/yannickcr/eslint-plugin-react/blob/master/docs/rules/jsx-pascal-case.md)

  ```jsx
  // bad
  import reservationCard from './ReservationCard';

  // good
  import ReservationCard from './ReservationCard';

  // bad
  const ReservationItem = <ReservationCard />;

  // good
  const reservationItem = <ReservationCard />;
  ```

- **组件命名**: 文件名作为组件名. 比如 `ReservationCard.jsx` 应该用 `ReservationCard` 作为参数名. 但是，如果整个文件夹是一个组件，应该用 `index.js` 作为文件名，然后文件夹名作为组件的名称:

  ```jsx
  // bad
  import Footer from './Footer/Footer';

  // bad
  import Footer from './Footer/index';

  // good
  import Footer from './Footer';
  ```

- **高阶组件命名**: 用高阶组件名和传入的组件名组合作为生成的组件的 `displayName`.例如, 一个高阶组件 `withFoo()`, 当传入一个组件 `Bar` ，应该生成一个新的组件, 他的 `displayName` 应为 `withFoo(Bar)`.

  > 为什么？一个组件的 `displayName` 可以用于开发者工具或者错误信息中，同时还有一个值可以清晰的表达这种组件关系，这可以帮助人们理解到底发生了什么，更好地进行 Debug。

  ```jsx
  // bad
  export default function withFoo(WrappedComponent) {
    return function WithFoo(props) {
      return <WrappedComponent {...props} foo />;
    }
  }

  // good
  export default function withFoo(WrappedComponent) {
    function WithFoo(props) {
      return <WrappedComponent {...props} foo />;
    }

    const wrappedComponentName = WrappedComponent.displayName
      || WrappedComponent.name
      || 'Component';

    WithFoo.displayName = `withFoo(${wrappedComponentName})`;
    return WithFoo;
  }
  ```

- **Props 命名**: 避免用 DOM 组件的属性名表达不同的意义

  > 为什么？人们期望`style` 和 `className` 这种属性代表一个明确的意义。 因为应用程序的一个子集改变此 API 会使代码的可读性降低，维护性降低，并可能导致错误。

  ```jsx
  // bad
  <MyComponent style="fancy" />

  // good
  <MyComponent variant="fancy" />
  ```

## 声明

- 不要使用 `displayName` 命名组件。最好通过引用命名组件， 如 class 名称.

  ```jsx
  // bad
  export default React.createClass({
    displayName: 'ReservationCard',
    // stuff goes here
  });

  // good
  export default class ReservationCard extends React.Component {
  }
  ```

## 缩进/格式

- 遵循以下的 JSX 语法缩进/格式. eslint: [`react/jsx-closing-bracket-location`](https://github.com/yannickcr/eslint-plugin-react/blob/master/docs/rules/jsx-closing-bracket-location.md) [`react/jsx-closing-tag-location`](https://github.com/yannickcr/eslint-plugin-react/blob/master/docs/rules/jsx-closing-tag-location.md)

  ```jsx
  // bad
  <Foo superLongParam="bar"
       anotherSuperLongParam="baz" />

  // good
  <Foo
    superLongParam="bar"
    anotherSuperLongParam="baz"
  />

  // if props fit in one line then keep it on the same line
  <Foo bar="bar" />

  // children get indented normally
  <Foo
    superLongParam="bar"
    anotherSuperLongParam="baz"
  >
    <Quux />
  </Foo>

  // bad
  {showButton &&
    <Button />
  }

  // bad
  {
    showButton &&
      <Button />
  }

  // good
  {showButton && (
    <Button />
  )}

  // good
  {showButton && <Button />}

  // good
  {someReallyLongConditional
    && anotherLongConditional
    && (
      <Foo
        superLongParam="bar"
        anotherSuperLongParam="baz"
      />
    )
  }

  // good
  {someConditional ? (
    <Foo />
  ) : (
    <Foo
      superLongParam="bar"
      anotherSuperLongParam="baz"
    />
  )}
  ```

## 引用

- 在 JSX 属性中用双引号(`"`), 但是在 js 里用单引号(`'`). eslint: [`jsx-quotes`](http://eslint.org/docs/rules/jsx-quotes)

  > 为什么? HTML 属性也是用双引号, 因此 JSX 的属性也遵循此约定.

  ```jsx
  // bad
  <Foo bar='bar' />

  // good
  <Foo bar="bar" />

  // bad
  <Foo style={{ left: "20px" }} />

  // good
  <Foo style={{ left: '20px' }} />
  ```

## 间距

- 在自闭和标签内空一格. eslint: [`no-multi-spaces`](http://eslint.org/docs/rules/no-multi-spaces), [`react/jsx-tag-spacing`](https://github.com/yannickcr/eslint-plugin-react/blob/master/docs/rules/jsx-tag-spacing.md)

  ```jsx
  // bad
  <Foo/>

  // very bad
  <Foo                 />

  // bad
  <Foo
   />

  // good
  <Foo />
  ```

- JSX 里的大括号不要空格. eslint: [`react/jsx-curly-spacing`](https://github.com/yannickcr/eslint-plugin-react/blob/master/docs/rules/jsx-curly-spacing.md)

  ```jsx
  // bad
  <Foo bar={ baz } />

  // good
  <Foo bar={baz} />
  ```

## 属性

- props 用小驼峰

  ```jsx
  // bad
  <Foo
    UserName="hello"
    phone_number={12345678}
  />

  // good
  <Foo
    userName="hello"
    phoneNumber={12345678}
    Component={SomeComponent}
  />
  ```

- 如果 prop 的值是 true 可以忽略这个值，直接写 prop 名就可以. eslint: [`react/jsx-boolean-value`](https://github.com/yannickcr/eslint-plugin-react/blob/master/docs/rules/jsx-boolean-value.md)

  ```jsx
  // bad
  <Foo
    hidden={true}
  />

  // good
  <Foo
    hidden
  />

  // good
  <Foo hidden />
  ```

- `<img>` 标签通常会设置 `alt` 属性. 如果图片是表现型的，`alt` 可为空字符串, 或者`<img>` 必须有 `role="presentation"`. eslint: [`jsx-a11y/alt-text`](https://github.com/evcohen/eslint-plugin-jsx-a11y/blob/master/docs/rules/alt-text.md)

  ```jsx
  // bad
  <img src="hello.jpg" />

  // good
  <img src="hello.jpg" alt="Me waving hello" />

  // good
  <img src="hello.jpg" alt="" />

  // good
  <img src="hello.jpg" role="presentation" />
  ```

- 不要在 `<img>` 的 `alt` 属性里使用如 "image", "photo", or "picture"包括图片含义这样的词， 中文也一样. eslint: [`jsx-a11y/img-redundant-alt`](https://github.com/evcohen/eslint-plugin-jsx-a11y/blob/master/docs/rules/img-redundant-alt.md)

  > 为什么? 屏幕助读器已经把 `img` 标签标注为图片了, 所以没有必要再在 `alt` 里说明了.

  ```jsx
  // bad
  <img src="hello.jpg" alt="Picture of me waving hello" />

  // good
  <img src="hello.jpg" alt="Me waving hello" />
  ```

- 只用可用的, 不抽象的 [ARIA roles](https://www.w3.org/TR/wai-aria/roles#usage_intro). eslint: [`jsx-a11y/aria-role`](https://github.com/evcohen/eslint-plugin-jsx-a11y/blob/master/docs/rules/aria-role.md)

  ```jsx
  // bad - not an ARIA role
  <div role="datepicker" />

  // bad - abstract ARIA role
  <div role="range" />

  // good
  <div role="button" />
  ```

- 不要在元素上用 `accessKey` 属性. eslint: [`jsx-a11y/no-access-key`](https://github.com/evcohen/eslint-plugin-jsx-a11y/blob/master/docs/rules/no-access-key.md)

> 为什么? 屏幕助读器在键盘快捷键与键盘命令时造成的不统一性会导致阅读性更加复杂.

```jsx
// bad
<div accessKey="h" />

// good
<div />
```

- 避免用数组下标作为 `key` 推荐用稳定的 ID。

  > key 属性指名称为 `key` 的属性，即 `props.key`

  应当使用稳定不变的 ID。(使用不稳定的 ID 是一个[反面模式](https://medium.com/@robinpokorny/index-as-a-key-is-an-anti-pattern-e0349aece318)，会降低性能、造成组件状态出错) 。特别是当元素的顺序可能改变的情况下，不应使用数组的 index 作为 `key`.

  > 反面模式 (Anti-Pattern)，指低效或是有待优化的软件设计模式。

```jsx
// bad
{
  todos.map((todo, index) => <Todo {...todo} key={index} />);
}

// good
{
  todos.map((todo) => <Todo {...todo} key={todo.id} />);
}
```

- 对于所有非必须的属性，定义一个明确的默认值.

> 为什么? propTypes 是一个文档形式,同时提供默认属性意味着使用者不需要假定那么多值. 另外, 这也意味着你的代码可以忽略类型检查.

```jsx
// bad
function SFC({ foo, bar, children }) {
  return (
    <div>
      {foo}
      {bar}
      {children}
    </div>
  );
}
SFC.propTypes = {
  foo: PropTypes.number.isRequired,
  bar: PropTypes.string,
  children: PropTypes.node,
};

// good
function SFC({ foo, bar, children }) {
  return (
    <div>
      {foo}
      {bar}
      {children}
    </div>
  );
}
SFC.propTypes = {
  foo: PropTypes.number.isRequired,
  bar: PropTypes.string,
  children: PropTypes.node,
};
SFC.defaultProps = {
  bar: '',
  children: null,
};
```

- 少用 props 扩展运算符，既

> 为什么? 除非你更喜欢把不需要的 props 属性传入组件。对于 React v15.6.1 和更早的版本，你可以[给 DOM 传递一些无效的 HTML 属性](https://doc.react-china.org/blog/2017/09/08/dom-attributes-in-react-16.html)

例外情况:

- 使用了变量提升的高阶组件

```jsx
function HOC(WrappedComponent) {
  return class Proxy extends React.Component {
    Proxy.propTypes = {
      text: PropTypes.string,
      isLoading: PropTypes.bool
    };

    render() {
      return <WrappedComponent {...this.props} />
    }
  }
}
```

- 扩展一个已知的，有明确属性的对象也是可以的。这个对用 Mocha 的 `beforeEach` 函数做单测时尤其有用。

```jsx
export default function Foo {
  const props = {
    text: '',
    isPublished: false
  }

  return (<div {...props} />);
}
```

特别提醒：尽可能地筛选出不必要的属性。同时，使用[prop-types-exact](https://www.npmjs.com/package/prop-types-exact)来预防问题出现。

```jsx
// bad
render() {
  const { irrelevantProp, ...relevantProps  } = this.props;
  return <WrappedComponent {...this.props} />
}

// good
render() {
  const { irrelevantProp, ...relevantProps  } = this.props;
  return <WrappedComponent {...relevantProps} />
}
```

## Refs

- 推荐用 ref callback 函数. eslint: [`react/no-string-refs`](https://github.com/yannickcr/eslint-plugin-react/blob/master/docs/rules/no-string-refs.md)

  ```jsx
  // bad
  <Foo
    ref="myRef"
  />

  // good
  <Foo
    ref={(ref) => { this.myRef = ref; }}
  />
  ```

## Parentheses 括号

- 将多行的 JSX 标签写在 `()`里. eslint: [`react/jsx-wrap-multilines`](https://github.com/yannickcr/eslint-plugin-react/blob/master/docs/rules/jsx-wrap-multilines.md)

  ```jsx
  // bad
  render() {
    return <MyComponent className="long body" foo="bar">
             <MyChild />
           </MyComponent>;
  }

  // good
  render() {
    return (
      <MyComponent className="long body" foo="bar">
        <MyChild />
      </MyComponent>
    );
  }

  // good, 单行可以不需要
  render() {
    const body = <div>hello</div>;
    return <MyComponent>{body}</MyComponent>;
  }
  ```
  
