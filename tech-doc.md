# 项目技术文档

## 1. 仓库概览

本项目是一个基于 uni-app 前端和 .NET Framework 4.8 后端的全栈应用，主要实现了用户登录、App 更新等核心功能。

**主要功能/亮点：**
- 微信小程序登录与手机号快捷登录
- App 版本更新（支持 Android 和 iOS）
- 基于 JWT 的身份认证
- 日志管理功能

**典型应用场景：**
- 移动应用用户登录与认证
- 应用版本管理与更新
- 日志记录与查询

## 2. 目录结构

项目采用前后端分离架构，前端使用 uni-app 框架，后端使用 .NET Framework 4.8 WebForms。前端负责用户界面和交互，后端负责业务逻辑和数据处理。

```text
├── CeshihaoTest/                 # uni-app 前端项目
│   ├── components/               # 组件目录
│   ├── pages/                    # 页面目录
│   │   ├── GetUserinfo/          # 用户信息获取页面
│   │   ├── quick-login/          # 快捷登录页面
│   │   ├── phone-login/          # 手机验证码登录页面
│   │   ├── index/                # 首页
│   │   └── mine/                 # 个人中心
│   ├── static/                   # 静态资源
│   ├── utils/                    # 工具类
│   │   ├── requestcommon.js      # 网络请求工具
│   │   ├── requestHeader.js      # 请求头工具
│   │   ├── appUpdate.js          # App更新工具
│   │   └── logincommon_new.js    # 登录工具
│   ├── App.vue                   # 应用入口
│   ├── main.js                   # 主文件
│   └── pages.json                # 页面配置
├── Framework48WebTest/           # .NET 后端项目
│   ├── AppUpdate/                # App更新相关
│   │   ├── appupdate.aspx        # App更新页面
│   │   └── appupdate.aspx.cs     # App更新逻辑
│   ├── App_Code/                 # 代码文件
│   │   ├── BLL/                  # 业务逻辑层
│   │   ├── DAL/                  # 数据访问层
│   │   ├── Model/                # 数据模型
│   │   ├── TokenValidator.cs     # Token验证
│   │   └── RequestHelper.cs      # 请求辅助类
│   ├── xiaochengxu/              # 小程序相关
│   │   ├── login.aspx            # 登录页面
│   │   └── login.aspx.cs         # 登录逻辑
│   ├── Web.config                # 配置文件
│   └── Default.aspx              # 默认页面
```

**模块职责表：**

| 模块 | 主要职责 | 文件位置 | 技术栈 |
|------|----------|----------|--------|
| 前端登录 | 处理用户登录、获取用户信息 | CeshihaoTest/pages/quick-login/ | uni-app, Vue |
| 前端网络请求 | 封装网络请求方法 | CeshihaoTest/utils/requestcommon.js | JavaScript |
| 前端App更新 | 检查和下载App更新 | CeshihaoTest/utils/appUpdate.js | JavaScript |
| 后端登录 | 处理登录请求、生成token | Framework48WebTest/Webtest/xiaochengxu/login.aspx.cs | C#, WebForms |
| 后端App更新 | 检查App版本更新 | Framework48WebTest/Webtest/AppUpdate/appupdate.aspx.cs | C#, WebForms |
| 后端Token验证 | 验证请求中的token | Framework48WebTest/Webtest/App_Code/TokenValidator.cs | C# |

## 3. 系统架构与主流程

系统采用典型的前后端分离架构，前端通过HTTP请求与后端API交互，后端处理业务逻辑并返回数据。

### 架构图

```mermaid
sequenceDiagram
    participant Client as 前端
    participant Server as 后端API
    participant DB as 数据库
    participant WX as 微信API

    Client->>Server: 登录请求（code, 用户信息）
    Server->>WX: 验证code获取openid
    WX-->>Server: 返回openid
    Server->>DB: 查询/创建用户
    DB-->>Server: 返回用户信息
    Server->>Server: 生成JWT token
    Server-->>Client: 返回token和用户信息
    Client->>Client: 存储token
    Client->>Server: 请求需要认证的API（带token）
    Server->>Server: 验证token
    Server->>DB: 业务操作
    DB-->>Server: 返回数据
    Server-->>Client: 返回API结果
```

### 主要流程

1. **用户登录流程**：
   - 前端获取用户信息（头像、昵称）
   - 前端获取手机号授权code
   - 前端调用后端登录接口
   - 后端验证code获取手机号
   - 后端生成JWT token
   - 前端存储token并使用

2. **App更新流程**：
   - 前端获取当前版本信息
   - 前端调用后端更新检查接口
   - 后端返回最新版本信息
   - 前端判断是否需要更新
   - 前端下载并安装更新

3. **API请求流程**：
   - 前端添加token到请求头
   - 后端验证token
   - 后端处理业务逻辑
   - 后端返回结果

## 4. 核心功能模块

### 4.1 用户登录模块

**功能说明**：实现微信小程序登录和手机号快捷登录，生成JWT token用于后续API认证。

**实现流程**：
1. 前端获取用户信息（头像、昵称）
2. 前端获取手机号授权code
3. 前端调用 `LoginForGetPhoneNumber` 接口
4. 后端调用微信API获取手机号
5. 后端生成JWT token
6. 前端存储token

**核心代码**：
- 前端登录调用：`CeshihaoTest/pages/quick-login/quick-login.vue:210-213`
- 后端登录处理：`Framework48WebTest/Webtest/xiaochengxu/login.aspx.cs:514-655`

### 4.2 App更新模块

**功能说明**：实现App版本检查和更新，支持Android和iOS平台。

**实现流程**：
1. 前端获取当前版本信息
2. 前端调用 `CheckAppUpdate` 接口
3. 后端查询最新版本信息
4. 前端判断是否需要更新
5. 前端根据平台选择更新方式（Android下载APK，iOS跳转到App Store）

**核心代码**：
- 前端更新检查：`CeshihaoTest/utils/appUpdate.js:35-40`
- 后端更新检查：`Framework48WebTest/Webtest/AppUpdate/appupdate.aspx.cs:22-109`

### 4.3 日志管理模块

**功能说明**：实现日志的添加和查询功能，支持分页查询和条件筛选。

**实现流程**：
1. 前端调用 `AddLog` 接口添加日志
2. 前端调用 `GetLogList` 接口查询日志
3. 后端处理日志操作
4. 后端返回日志数据

**核心代码**：
- 后端添加日志：`Framework48WebTest/Webtest/xiaochengxu/login.aspx.cs:455-511`
- 后端查询日志：`Framework48WebTest/Webtest/xiaochengxu/login.aspx.cs:280-452`

## 5. 核心 API/类/函数

### 5.1 前端核心API

**request**
- **功能**：封装网络请求方法
- **参数**：
  - `url`：请求地址
  - `data`：请求数据
  - `options`：配置选项（method, header等）
- **返回值**：Promise对象， resolve响应数据
- **文件位置**：`CeshihaoTest/utils/requestcommon.js:4-71`

**getPhoneNumber**
- **功能**：处理微信手机号授权
- **参数**：`e`：授权事件对象
- **返回值**：无
- **文件位置**：`CeshihaoTest/pages/quick-login/quick-login.vue:175-253`

**checkAndUpdate**
- **功能**：检查并更新App
- **参数**：
  - `options`：配置选项（forceUpdate, showProgress, updateUrl）
- **返回值**：无
- **文件位置**：`CeshihaoTest/utils/appUpdate.js:16-43`

### 5.2 后端核心API

**LoginForGetPhoneNumber**
- **功能**：处理手机号快捷登录
- **参数**：
  - `code`：微信手机号授权code
  - `avatarUrl`：用户头像
  - `nickName`：用户昵称
- **返回值**：包含token、用户信息的JSON
- **文件位置**：`Framework48WebTest/Webtest/xiaochengxu/login.aspx.cs:514-655`

**CheckAppUpdate**
- **功能**：检查App更新
- **参数**：
  - `platform`：平台（android/ios）
  - `currentVersion`：当前版本号
  - `currentVersionCode`：当前版本代码
- **返回值**：包含更新信息的JSON
- **文件位置**：`Framework48WebTest/Webtest/AppUpdate/appupdate.aspx.cs:22-109`

**TokenValidator.ValidateFromRequest**
- **功能**：验证请求中的token
- **参数**：无
- **返回值**：TokenValidationResult对象
- **文件位置**：`Framework48WebTest/Webtest/App_Code/TokenValidator.cs:24-96`

## 6. 技术栈与依赖

| 类别 | 技术/依赖 | 版本 | 用途 | 来源 |
|------|-----------|------|------|------|
| 前端框架 | uni-app | - | 跨平台应用开发 | `CeshihaoTest` |
| 前端语言 | Vue | - | 前端开发 | `CeshihaoTest` |
| 后端框架 | .NET Framework | 4.8 | 后端开发 | `Framework48WebTest/Webtest/Web.config:17` |
| 后端语言 | C# | - | 后端开发 | `Framework48WebTest` |
| 数据库 | SQL Server | - | 数据存储 | `Framework48WebTest/Webtest/Web.config:13` |
| 认证 | JWT | - | 身份认证 | `Framework48WebTest/Webtest/App_Code/TokenValidator.cs` |
| JSON处理 | Newtonsoft.Json | - | JSON序列化/反序列化 | `Framework48WebTest/Webtest/Bin/Newtonsoft.Json.dll` |
| 微信API | SsdyzCCL | - | 微信接口调用 | `Framework48WebTest/Webtest/Bin/SsdyzCCL.dll` |

## 7. 关键模块与典型用例

### 7.1 用户登录

**功能说明**：用户通过微信手机号授权进行登录。

**配置与依赖**：
- 微信小程序AppId和AppSecret：在 `WeixinConfig` 中配置
- JWT密钥：在 `Web.config` 中配置

**使用示例**：

```javascript
// 前端调用登录接口
const requestData = {
  avatarUrl: this.userInfo?.avatarUrl || '',
  nickName: this.userInfo?.nickName || '',
  code: e.detail.code // 微信手机号授权code
};

const url = `${app.globalData.httpsdomain}/xiaochengxu/login.aspx/LoginForGetPhoneNumber`;
const res = await request(url, requestData, {
  loadingText: '登录中...'
});

// 登录成功，保存用户信息
if (res.success) {
  const userData = {
    token: res.token || '',
    openid: res.openid,
    userid: res.userid,
    phone: res.phone,
    userinfo: {
      nickName: this.userInfo?.nickName || '',
      avatarUrl: this.userInfo?.avatarUrl || ''
    }
  };
  await uni.setStorage({ key: storageKey, data: userData });
}
```

### 7.2 App更新

**功能说明**：检查并更新App到最新版本。

**配置与依赖**：
- 更新接口地址：在前端 `appUpdate.js` 中配置
- 版本信息：在数据库 `app_version` 表中存储

**使用示例**：

```javascript
// 前端检查更新
const app = getApp();
const updateUrl = `${app.globalData.httpsdomain}/appupdate/appupdate.aspx/CheckAppUpdate`;

appUpdate.checkAndUpdate({
  forceUpdate: false,
  showProgress: true,
  updateUrl: updateUrl
});
```

## 8. 配置、部署与开发

### 8.1 前端配置

**API域名配置**：
- 文件：`CeshihaoTest/App.vue:13`
- 配置项：`httpsdomain`
- 默认值：`http://192.168.110.149:8005`

**存储键配置**：
- 文件：`CeshihaoTest/App.vue:7-8`
- 配置项：`userStorageSessionKey`, `userinfoSessionKey`

### 8.2 后端配置

**JWT密钥配置**：
- 文件：`Framework48WebTest/Webtest/Web.config:12`
- 配置项：`JwtSecret`
- 值：`rnd24joKeqxsQCTrcFqUlPEeTcmE5dPnBepi-qpbBkI`

**数据库连接配置**：
- 文件：`Framework48WebTest/Webtest/Web.config:13`
- 配置项：`ConnectionString`
- 值：`server=.\sqlserver2022;database=treelogapp;uid=sa;pwd=1234ab.`

### 8.3 部署说明

**前端部署**：
1. 使用HBuilderX构建前端项目
2. 生成对应平台的安装包（Android APK、iOS IPA、微信小程序代码包）
3. 部署到对应平台

**后端部署**：
1. 发布.NET项目到IIS服务器
2. 配置IIS站点
3. 确保数据库连接正常
4. 配置微信小程序AppId和AppSecret

## 9. 监控与维护

### 9.1 日志管理

**日志记录**：
- 后端实现了 `AddLog` 接口，用于添加日志
- 后端实现了 `GetLogList` 接口，用于查询日志
- 日志存储在 `cf_log` 表中

**日志查询**：
- 支持按ID、订单号、日期、消息内容等条件查询
- 支持分页查询和获取前N条记录

### 9.2 常见问题与解决方案

| 问题 | 可能原因 | 解决方案 |
|------|----------|----------|
| 登录失败 | 微信授权code无效 | 检查微信小程序配置，确保AppId和AppSecret正确 |
| Token验证失败 | Token过期或无效 | 重新登录获取新token |
| App更新失败 | 下载地址无效 | 检查后端版本配置，确保下载地址正确 |
| 数据库连接失败 | 连接字符串配置错误 | 检查Web.config中的ConnectionString配置 |

## 10. 总结与亮点回顾

本项目是一个功能完整的全栈应用，实现了用户登录、App更新、日志管理等核心功能。

**技术亮点**：
- 使用 uni-app 框架实现跨平台应用，支持Android、iOS和微信小程序
- 基于 JWT 的身份认证机制，确保API安全
- 完善的App更新机制，支持强制更新和可选更新
- 模块化设计，代码结构清晰，易于维护和扩展
- 良好的错误处理和日志记录，便于问题排查

**应用价值**：
- 为移动应用提供了完整的用户认证方案
- 实现了App版本的自动化管理和更新
- 提供了日志管理功能，便于系统监控和问题排查
- 前后端分离架构，便于团队协作和功能扩展

本项目可以作为移动应用开发的参考模板，特别是在用户登录、App更新等方面的实现方案具有一定的参考价值。