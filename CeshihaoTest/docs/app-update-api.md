# App 更新接口文档

## 接口说明

后端需要实现一个检查 App 更新的接口，用于 Android/iOS App 的版本更新功能。

## 接口地址

```
POST /xiaochengxu/login.aspx/CheckAppUpdate
```

## 请求参数

```json
{
  "platform": "android",           // 平台：android 或 ios
  "currentVersion": "1.0.0",      // 当前版本号
  "currentVersionCode": 100,       // 当前版本代码
  "appid": "__UNI__40F44D1"       // 应用ID
}
```

## 返回数据

```json
{
  "success": true,
  "message": "检查成功",
  "data": {
    "hasUpdate": true,              // 是否有新版本
    "version": "1.0.1",          // 新版本号
    "versionCode": 101,            // 新版本代码
    "downloadUrl": "https://yourdomain.com/app/app-v1.0.1.apk",  // APK下载地址
    "updateContent": "修复已知问题，优化用户体验",  // 更新内容
    "forceUpdate": false,           // 是否强制更新
    "fileSize": 10240000,         // 文件大小（字节）
    "updateTime": "2026-02-08 12:00:00"  // 更新时间
  }
}
```

## 返回字段说明

| 字段 | 类型 | 说明 |
|------|------|------|
| success | boolean | 请求是否成功 |
| message | string | 返回消息 |
| data | object | 更新信息对象 |
| data.hasUpdate | boolean | 是否有新版本 |
| data.version | string | 新版本号，如 1.0.1 |
| data.versionCode | number | 新版本代码，如 101 |
| data.downloadUrl | string | APK 文件下载地址 |
| data.updateContent | string | 更新内容说明 |
| data.forceUpdate | boolean | 是否强制更新（true：必须更新才能使用） |
| data.fileSize | number | 文件大小（字节） |
| data.updateTime | string | 更新时间 |

## 版本号规则

### versionName（版本号）
- 格式：主版本号.次版本号.修订号
- 示例：1.0.0、1.0.1、1.1.0
- 每次发布新版本时递增

### versionCode（版本代码）
- 格式：整数
- 示例：100、101、110
- 建议规则：
  - 主版本号 × 100 + 次版本号 × 10 + 修订号
  - 例如：1.0.0 → 100，1.0.1 → 101，1.1.0 → 110

## 更新逻辑

### 1. 检查更新
- App 启动时自动检查更新（延迟3秒）
- 用户也可以手动触发检查更新

### 2. 判断是否有新版本
- 比较 versionCode 或 versionName
- 如果新版本代码 > 当前版本代码，则提示更新

### 3. 更新类型
- **可选更新**：用户可以选择"立即更新"或"稍后更新"
- **强制更新**：用户必须更新才能继续使用应用

### 4. 下载和安装
- 显示下载进度
- 下载完成后自动安装
- 安装完成后提示用户重启应用

## 数据库设计建议

### app_version 表

```sql
CREATE TABLE app_version (
  id INT PRIMARY KEY AUTO_INCREMENT,
  platform VARCHAR(10) NOT NULL COMMENT '平台：android/ios',
  version VARCHAR(20) NOT NULL COMMENT '版本号',
  version_code INT NOT NULL COMMENT '版本代码',
  download_url VARCHAR(500) NOT NULL COMMENT '下载地址',
  update_content TEXT COMMENT '更新内容',
  force_update TINYINT(1) DEFAULT 0 COMMENT '是否强制更新',
  file_size BIGINT COMMENT '文件大小（字节）',
  status TINYINT(1) DEFAULT 1 COMMENT '状态：1-启用，0-禁用',
  create_time DATETIME DEFAULT CURRENT_TIMESTAMP COMMENT '创建时间',
  update_time DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP COMMENT '更新时间'
);
```

## 后端实现示例（ASP.NET）

```csharp
[WebMethod]
public static object CheckAppUpdate(string platform, string currentVersion, int currentVersionCode, string appid)
{
    try
    {
        // 查询最新版本
        string sql = @"
            SELECT version, version_code, download_url, update_content, force_update, file_size 
            FROM app_version 
            WHERE platform = @platform AND status = 1 
            ORDER BY version_code DESC 
            LIMIT 1";
        
        var parameters = new Dictionary<string, object>
        {
            { "@platform", platform }
        };
        
        var latestVersion = ExecuteQuery(sql, parameters);
        
        if (latestVersion == null)
        {
            return new { success = false, message = "暂无版本信息" };
        }
        
        int latestVersionCode = Convert.ToInt32(latestVersion["version_code"]);
        bool hasUpdate = latestVersionCode > currentVersionCode;
        
        return new
        {
            success = true,
            message = "检查成功",
            data = new
            {
                hasUpdate = hasUpdate,
                version = latestVersion["version"],
                versionCode = latestVersionCode,
                downloadUrl = latestVersion["download_url"],
                updateContent = latestVersion["update_content"],
                forceUpdate = Convert.ToBoolean(latestVersion["force_update"]),
                fileSize = latestVersion["file_size"],
                updateTime = latestVersion["update_time"]
            }
        };
    }
    catch (Exception ex)
    {
        return new { success = false, message = "检查失败：" + ex.Message };
    }
}
```

## 使用说明

### 1. 在 App.vue 中自动检查
App 启动时会自动检查更新，无需手动调用。

### 2. 手动检查更新
在需要的地方可以手动调用：

```javascript
import appUpdate from '@/utils/appUpdate';

// 手动检查更新
appUpdate.checkAndUpdate({
  forceUpdate: false,
  showProgress: true
});
```

### 3. 强制检查更新
```javascript
appUpdate.checkAndUpdate({
  forceUpdate: true,
  showProgress: true
});
```

## 注意事项

1. **APK 文件存储**：确保 APK 文件存储在可访问的服务器上
2. **HTTPS 证书**：Android 7.0+ 要求使用 HTTPS 下载 APK
3. **文件大小**：建议 APK 文件不要超过 50MB
4. **版本管理**：及时清理旧版本的 APK 文件
5. **测试更新**：发布前充分测试更新流程
