# App 更新功能使用说明

## 功能概述

本项目已实现完整的 Android/iOS App 版本更新功能，包括：
- 自动检查更新（App 启动时）
- 手动检查更新
- 可选更新和强制更新
- 下载进度显示
- 自动安装和重启

## 文件说明

### 1. utils/appUpdate.js
版本更新工具类，提供以下功能：
- `checkAndUpdate()` - 检查并更新
- `checkUpdateFromServer()` - 从服务器检查更新
- `showUpdateDialog()` - 显示更新对话框
- `downloadAndInstall()` - 下载并安装更新
- `compareVersion()` - 比较版本号
- `needUpdate()` - 检查是否需要更新

### 2. App.vue
在 App 启动时自动检查更新：
```javascript
// #ifdef APP-PLUS
setTimeout(() => {
  appUpdate.checkAndUpdate({
    forceUpdate: false,
    showProgress: true
  });
}, 3000);
// #endif
```

## 使用方法

### 一、配置版本号

#### 1. 修改 manifest.json
```json
{
  "versionName": "1.0.1",
  "versionCode": "101"
}
```

**版本号规则**：
- `versionName`：显示给用户的版本号，如 1.0.1
- `versionCode`：内部版本代码，如 101
- 每次发布新版本时都需要递增

#### 2. 版本号递增建议
```
1.0.0 → 100
1.0.1 → 101  （修复bug）
1.1.0 → 110  （新增功能）
2.0.0 → 200  （重大更新）
```

### 二、云打包新版本

#### 1. 使用 HBuilderX 云打包

**步骤**：
1. 打开 HBuilderX
2. 点击菜单：发行 → 原生App-云打包
3. 选择平台：Android 或 iOS
4. 填写配置信息：
   - **应用名称**：CeshihaoTest
   - **应用版本号**：1.0.1
   - **应用版本名称**：1.0.1
   - **Android 包名**：com.example.ceshihaotest（首次打包设置）
   - **Android 签名**：选择您的证书文件
5. 点击"打包"按钮
6. 等待打包完成（通常需要几分钟）

#### 2. 配置 Android 签名

**首次打包需要配置签名**：
- 在 manifest.json 中配置：
  ```json
  "app-plus": {
    "distribute": {
      "android": {
        "packagename": "com.example.ceshihaotest",
        "keystore": "your-keystore.keystore",
        "password": "your-password",
        "aliasname": "your-alias"
      }
    }
  }
  ```

**或者使用 HBuilderX 图形界面配置**：
1. 打开 manifest.json
2. 点击"App模块配置"
3. 找到"Android 签名"配置项
4. 填写证书信息

#### 3. 下载 APK

打包完成后：
1. HBuilderX 会自动下载 APK 文件
2. 文件通常保存在：`unpackage/release/apk/` 目录
3. 文件名格式：`CeshihaoTest_1.0.1_20260208.apk`

### 三、上传新版本到服务器

#### 1. 上传 APK 文件
将打包好的 APK 文件上传到服务器，例如：
- 上传到：`https://yourdomain.com/app/app-v1.0.1.apk`
- 确保文件可公开访问

#### 2. 添加版本信息到数据库

在数据库的 `app_version` 表中插入新版本记录：

```sql
INSERT INTO app_version (
  platform, 
  version, 
  version_code, 
  download_url, 
  update_content, 
  force_update, 
  file_size,
  status
) VALUES (
  'android',
  '1.0.1',
  101,
  'https://yourdomain.com/app/app-v1.0.1.apk',
  '修复登录问题，优化用户体验',
  0,
  10240000,
  1
);
```

**字段说明**：
- `platform`：平台（android/ios）
- `version`：版本号（1.0.1）
- `version_code`：版本代码（101）
- `download_url`：APK 下载地址
- `update_content`：更新内容说明
- `force_update`：是否强制更新（0-否，1-是）
- `file_size`：文件大小（字节）
- `status`：状态（1-启用，0-禁用）

### 四、更新流程

#### 1. 自动更新流程
```
用户打开 App
  ↓
App.vue 的 onLaunch 执行
  ↓
延迟 3 秒后检查更新
  ↓
调用后端 CheckAppUpdate 接口
  ↓
返回新版本信息
  ↓
显示更新对话框
  ↓
用户点击"立即更新"
  ↓
下载 APK 文件（显示进度）
  ↓
下载完成，自动安装
  ↓
提示用户重启应用
  ↓
应用重启，更新完成
```

#### 2. 手动检查更新
在需要的地方（如设置页面）添加检查更新按钮：

```vue
<template>
  <view>
    <button @click="checkUpdate">检查更新</button>
  </view>
</template>

<script>
import appUpdate from '@/utils/appUpdate';

export default {
  methods: {
    checkUpdate() {
      appUpdate.checkAndUpdate({
        forceUpdate: false,
        showProgress: true
      });
    }
  }
}
</script>
```

## 配置说明

### 1. manifest.json 配置

```json
{
  "name": "CeshihaoTest",
  "appid": "__UNI__40F44D1",
  "description": "叶子日志应用",
  "versionName": "1.0.1",
  "versionCode": "101",
  
  "app-plus": {
    "distribute": {
      "android": {
        "packagename": "com.example.ceshihaotest",
        "abiFilters": ["armeabi-v7a", "arm64-v8a", "x86"]
      }
    }
  }
}
```

### 2. App.vue 配置

```javascript
import appUpdate from './utils/appUpdate';

export default {
  globalData: {
    httpsdomain: "http://192.168.110.149:8005"
  },
  onLaunch: function() {
    // #ifdef APP-PLUS
    setTimeout(() => {
      appUpdate.checkAndUpdate({
        forceUpdate: false,
        showProgress: true
      });
    }, 3000);
    // #endif
  }
}
```

### 3. 自定义更新接口地址

如果需要使用不同的更新接口地址：

```javascript
appUpdate.checkAndUpdate({
  forceUpdate: false,
  showProgress: true,
  updateUrl: 'https://yourdomain.com/api/check-update'
});
```

## 发布新版本的完整步骤

### 步骤 1：修改版本号
```json
// manifest.json
{
  "versionName": "1.0.1",
  "versionCode": "101"
}
```

### 步骤 2：云打包
1. HBuilderX → 发行 → 原生App-云打包
2. 选择 Android 平台
3. 填写版本信息
4. 点击"打包"

### 步骤 3：下载 APK
1. 等待打包完成
2. 下载 APK 文件
3. 测试安装（可选）

### 步骤 4：上传到服务器
1. 上传 APK 到服务器
2. 记录下载地址

### 步骤 5：添加版本信息
```sql
INSERT INTO app_version (platform, version, version_code, download_url, update_content, force_update, file_size, status)
VALUES ('android', '1.0.1', 101, 'https://yourdomain.com/app/app-v1.0.1.apk', '更新内容', 0, 10240000, 1);
```

### 步骤 6：测试更新
1. 安装旧版本（1.0.0）
2. 打开应用，检查是否提示更新
3. 点击"立即更新"
4. 验证下载、安装、重启流程

## 注意事项

### 1. HTTPS 要求
- Android 7.0+ 要求使用 HTTPS 下载 APK
- 确保服务器配置了 HTTPS 证书

### 2. 文件大小
- APK 文件建议不超过 50MB
- 过大的文件会影响下载体验

### 3. 版本管理
- 及时清理旧版本的 APK 文件
- 只保留最近几个版本

### 4. 强制更新
- 重大更新或安全修复时使用强制更新
- 普通更新使用可选更新

### 5. 测试
- 发布前充分测试更新流程
- 测试不同网络环境下的下载

## 常见问题

### Q1: 为什么检查更新失败？
A: 检查以下几点：
- 网络连接是否正常
- 更新接口地址是否正确
- 后端接口是否正常返回数据

### Q2: 下载 APK 失败怎么办？
A: 可能原因：
- APK 文件不存在或地址错误
- 服务器未配置 HTTPS（Android 7.0+）
- 网络问题

### Q3: 如何禁用自动检查更新？
A: 注释掉 App.vue 中的检查代码：
```javascript
// #ifdef APP-PLUS
// setTimeout(() => {
//   appUpdate.checkAndUpdate({
//     forceUpdate: false,
//     showProgress: true
//   });
// }, 3000);
// #endif
```

### Q4: 如何设置强制更新？
A: 在数据库中将 `force_update` 设置为 1：
```sql
UPDATE app_version SET force_update = 1 WHERE version_code = 101;
```

## 总结

App 更新功能已经完整实现，您只需要：
1. 修改 manifest.json 中的版本号
2. 使用 HBuilderX 云打包新版本
3. 上传 APK 到服务器
4. 在数据库中添加版本信息
5. 用户打开应用时会自动检查更新

详细的后端接口文档请参考：[app-update-api.md](./app-update-api.md)
