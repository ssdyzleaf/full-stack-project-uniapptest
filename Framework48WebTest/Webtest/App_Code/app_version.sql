-- =============================================
-- App版本升级管理数据库表脚本
-- 创建时间：2026-02-08
-- 说明：用于管理Android/iOS App的版本更新
-- =============================================

-- 1. App版本信息表
CREATE TABLE app_version (
    id INT PRIMARY KEY IDENTITY(1,1),
    platform VARCHAR(10) NOT NULL COMMENT '平台：android/ios',
    version VARCHAR(20) NOT NULL COMMENT '版本号，如1.0.0',
    version_code INT NOT NULL COMMENT '版本代码，如100',
    download_url VARCHAR(500) NOT NULL COMMENT '下载地址或App Store链接',
    update_content NVARCHAR(MAX) COMMENT '更新内容说明',
    force_update BIT DEFAULT 0 COMMENT '是否强制更新：1-强制，0-可选',
    file_size BIGINT COMMENT '文件大小（字节）',
    status BIT DEFAULT 1 COMMENT '状态：1-启用，0-禁用',
    create_time DATETIME DEFAULT GETDATE() COMMENT '创建时间',
    update_time DATETIME DEFAULT GETDATE() COMMENT '更新时间',
    CONSTRAINT UQ_app_version_platform_code UNIQUE (platform, version_code)
);
GO

-- 添加表注释
EXEC sp_addextendedproperty 
    @name=N'MS_Description', 
    @value=N'App版本信息表' , 
    @level0type=N'SCHEMA',@level0name=N'dbo', 
    @level1type=N'TABLE',@level1name=N'app_version';
GO

-- 添加字段注释
EXEC sp_addextendedproperty @name=N'MS_Description', @value=N'主键ID' , @level0type=N'SCHEMA',@level0name=N'dbo', @level1type=N'TABLE',@level1name=N'app_version', @level2type=N'COLUMN',@level2name=N'id';
EXEC sp_addextendedproperty @name=N'MS_Description', @value=N'平台：android/ios' , @level0type=N'SCHEMA',@level0name=N'dbo', @level1type=N'TABLE',@level1name=N'app_version', @level2type=N'COLUMN',@level2name=N'platform';
EXEC sp_addextendedproperty @name=N'MS_Description', @value=N'版本号，如1.0.0' , @level0type=N'SCHEMA',@level0name=N'dbo', @level1type=N'TABLE',@level1name=N'app_version', @level2type=N'COLUMN',@level2name=N'version';
EXEC sp_addextendedproperty @name=N'MS_Description', @value=N'版本代码，如100' , @level0type=N'SCHEMA',@level0name=N'dbo', @level1type=N'TABLE',@level1name=N'app_version', @level2type=N'COLUMN',@level2name=N'version_code';
EXEC sp_addextendedproperty @name=N'MS_Description', @value=N'下载地址或App Store链接' , @level0type=N'SCHEMA',@level0name=N'dbo', @level1type=N'TABLE',@level1name=N'app_version', @level2type=N'COLUMN',@level2name=N'download_url';
EXEC sp_addextendedproperty @name=N'MS_Description', @value=N'更新内容说明' , @level0type=N'SCHEMA',@level0name=N'dbo', @level1type=N'TABLE',@level1name=N'app_version', @level2type=N'COLUMN',@level2name=N'update_content';
EXEC sp_addextendedproperty @name=N'MS_Description', @value=N'是否强制更新：1-强制，0-可选' , @level0type=N'SCHEMA',@level0name=N'dbo', @level1type=N'TABLE',@level1name=N'app_version', @level2type=N'COLUMN',@level2name=N'force_update';
EXEC sp_addextendedproperty @name=N'MS_Description', @value=N'文件大小（字节）' , @level0type=N'SCHEMA',@level0name=N'dbo', @level1type=N'TABLE',@level1name=N'app_version', @level2type=N'COLUMN',@level2name=N'file_size';
EXEC sp_addextendedproperty @name=N'MS_Description', @value=N'状态：1-启用，0-禁用' , @level0type=N'SCHEMA',@level0name=N'dbo', @level1type=N'TABLE',@level1name=N'app_version', @level2type=N'COLUMN',@level2name=N'status';
EXEC sp_addextendedproperty @name=N'MS_Description', @value=N'创建时间' , @level0type=N'SCHEMA',@level0name=N'dbo', @level1type=N'TABLE',@level1name=N'app_version', @level2type=N'COLUMN',@level2name=N'create_time';
EXEC sp_addextendedproperty @name=N'MS_Description', @value=N'更新时间' , @level0type=N'SCHEMA',@level0name=N'dbo', @level1type=N'TABLE',@level1name=N'app_version', @level2type=N'COLUMN',@level2name=N'update_time';
GO

-- 2. App更新记录表（记录用户的更新历史）
CREATE TABLE app_update_log (
    id INT PRIMARY KEY IDENTITY(1,1),
    platform VARCHAR(10) NOT NULL COMMENT '平台：android/ios',
    device_id VARCHAR(100) COMMENT '设备唯一标识',
    appid VARCHAR(50) COMMENT '应用ID',
    current_version VARCHAR(20) NOT NULL COMMENT '当前版本号',
    current_version_code INT NOT NULL COMMENT '当前版本代码',
    new_version VARCHAR(20) COMMENT '新版本号',
    new_version_code INT COMMENT '新版本代码',
    has_update BIT COMMENT '是否有新版本',
    is_force_update BIT COMMENT '是否强制更新',
    update_type VARCHAR(20) COMMENT '更新类型：auto-自动，manual-手动',
    update_status VARCHAR(20) COMMENT '更新状态：pending-待更新，downloading-下载中，installed-已安装，cancelled-已取消，failed-失败',
    download_time INT COMMENT '下载耗时（秒）',
    create_time DATETIME DEFAULT GETDATE() COMMENT '记录时间'
);
GO

-- 添加表注释
EXEC sp_addextendedproperty 
    @name=N'MS_Description', 
    @value=N'App更新记录表' , 
    @level0type=N'SCHEMA',@level0name=N'dbo', 
    @level1type=N'TABLE',@level1name=N'app_update_log';
GO

-- 添加字段注释
EXEC sp_addextendedproperty @name=N'MS_Description', @value=N'主键ID' , @level0type=N'SCHEMA',@level0name=N'dbo', @level1type=N'TABLE',@level1name=N'app_update_log', @level2type=N'COLUMN',@level2name=N'id';
EXEC sp_addextendedproperty @name=N'MS_Description', @value=N'平台：android/ios' , @level0type=N'SCHEMA',@level0name=N'dbo', @level1type=N'TABLE',@level1name=N'app_update_log', @level2type=N'COLUMN',@level2name=N'platform';
EXEC sp_addextendedproperty @name=N'MS_Description', @value=N'设备唯一标识' , @level0type=N'SCHEMA',@level0name=N'dbo', @level1type=N'TABLE',@level1name=N'app_update_log', @level2type=N'COLUMN',@level2name=N'device_id';
EXEC sp_addextendedproperty @name=N'MS_Description', @value=N'应用ID' , @level0type=N'SCHEMA',@level0name=N'dbo', @level1type=N'TABLE',@level1name=N'app_update_log', @level2type=N'COLUMN',@level2name=N'appid';
EXEC sp_addextendedproperty @name=N'MS_Description', @value=N'当前版本号' , @level0type=N'SCHEMA',@level0name=N'dbo', @level1type=N'TABLE',@level1name=N'app_update_log', @level2type=N'COLUMN',@level2name=N'current_version';
EXEC sp_addextendedproperty @name=N'MS_Description', @value=N'当前版本代码' , @level0type=N'SCHEMA',@level0name=N'dbo', @level1type=N'TABLE',@level1name=N'app_update_log', @level2type=N'COLUMN',@level2name=N'current_version_code';
EXEC sp_addextendedproperty @name=N'MS_Description', @value=N'新版本号' , @level0type=N'SCHEMA',@level0name=N'dbo', @level1type=N'TABLE',@level1name=N'app_update_log', @level2type=N'COLUMN',@level2name=N'new_version';
EXEC sp_addextendedproperty @name=N'MS_Description', @value=N'新版本代码' , @level0type=N'SCHEMA',@level0name=N'dbo', @level1type=N'TABLE',@level1name=N'app_update_log', @level2type=N'COLUMN',@level2name=N'new_version_code';
EXEC sp_addextendedproperty @name=N'MS_Description', @value=N'是否有新版本' , @level0type=N'SCHEMA',@level0name=N'dbo', @level1type=N'TABLE',@level1name=N'app_update_log', @level2type=N'COLUMN',@level2name=N'has_update';
EXEC sp_addextendedproperty @name=N'MS_Description', @value=N'是否强制更新' , @level0type=N'SCHEMA',@level0name=N'dbo', @level1type=N'TABLE',@level1name=N'app_update_log', @level2type=N'COLUMN',@level2name=N'is_force_update';
EXEC sp_addextendedproperty @name=N'MS_Description', @value=N'更新类型：auto-自动，manual-手动' , @level0type=N'SCHEMA',@level0name=N'dbo', @level1type=N'TABLE',@level1name=N'app_update_log', @level2type=N'COLUMN',@level2name=N'update_type';
EXEC sp_addextendedproperty @name=N'MS_Description', @value=N'更新状态：pending-待更新，downloading-下载中，installed-已安装，cancelled-已取消，failed-失败' , @level0type=N'SCHEMA',@level0name=N'dbo', @level1type=N'TABLE',@level1name=N'app_update_log', @level2type=N'COLUMN',@level2name=N'update_status';
EXEC sp_addextendedproperty @name=N'MS_Description', @value=N'下载耗时（秒）' , @level0type=N'SCHEMA',@level0name=N'dbo', @level1type=N'TABLE',@level1name=N'app_update_log', @level2type=N'COLUMN',@level2name=N'download_time';
EXEC sp_addextendedproperty @name=N'MS_Description', @value=N'记录时间' , @level0type=N'SCHEMA',@level0name=N'dbo', @level1type=N'TABLE',@level1name=N'app_update_log', @level2type=N'COLUMN',@level2name=N'create_time';
GO

-- 3. 插入测试数据
INSERT INTO app_version (platform, version, version_code, download_url, update_content, force_update, file_size, status)
VALUES 
('android', '1.0.0', 100, 'https://yourdomain.com/app/app-v1.0.0.apk', '初始版本发布', 0, 10240000, 1),
('android', '1.0.1', 101, 'https://yourdomain.com/app/app-v1.0.1.apk', '修复已知问题，优化用户体验', 0, 10250000, 1),
('ios', '1.0.0', 100, 'https://apps.apple.com/cn/app/yourapp/id123456789', '初始版本发布', 0, 0, 1);
GO

-- 4. 创建索引
CREATE INDEX idx_app_version_platform ON app_version(platform);
CREATE INDEX idx_app_version_status ON app_version(status);
CREATE INDEX idx_app_version_code ON app_version(version_code);
CREATE INDEX idx_app_update_log_platform ON app_update_log(platform);
CREATE INDEX idx_app_update_log_device ON app_update_log(device_id);
CREATE INDEX idx_app_update_log_time ON app_update_log(create_time);
GO

-- 5. 创建查询最新版本的存储过程
CREATE PROCEDURE sp_GetLatestAppVersion
    @platform VARCHAR(10)
AS
BEGIN
    SET NOCOUNT ON;
    
    SELECT TOP 1
        id,
        platform,
        version,
        version_code,
        download_url,
        update_content,
        force_update,
        file_size,
        create_time,
        update_time
    FROM app_version
    WHERE platform = @platform AND status = 1
    ORDER BY version_code DESC;
END
GO

-- 6. 创建检查更新的存储过程
CREATE PROCEDURE sp_CheckAppUpdate
    @platform VARCHAR(10),
    @currentVersionCode INT
AS
BEGIN
    SET NOCOUNT ON;
    
    DECLARE @latestVersionCode INT;
    DECLARE @hasUpdate BIT;
    
    -- 获取最新版本代码
    SELECT TOP 1 @latestVersionCode = version_code
    FROM app_version
    WHERE platform = @platform AND status = 1
    ORDER BY version_code DESC;
    
    -- 判断是否有更新
    IF @latestVersionCode > @currentVersionCode
        SET @hasUpdate = 1;
    ELSE
        SET @hasUpdate = 0;
    
    -- 返回结果
    SELECT
        id,
        platform,
        version,
        version_code,
        download_url,
        update_content,
        force_update,
        file_size,
        @hasUpdate AS has_update,
        @currentVersionCode AS current_version_code
    FROM app_version
    WHERE platform = @platform AND status = 1
    ORDER BY version_code DESC;
END
GO

-- 7. 创建记录更新日志的存储过程
CREATE PROCEDURE sp_AddUpdateLog
    @platform VARCHAR(10),
    @deviceId VARCHAR(100),
    @appid VARCHAR(50),
    @currentVersion VARCHAR(20),
    @currentVersionCode INT,
    @newVersion VARCHAR(20),
    @newVersionCode INT,
    @hasUpdate BIT,
    @isForceUpdate BIT,
    @updateType VARCHAR(20)
AS
BEGIN
    SET NOCOUNT ON;
    
    INSERT INTO app_update_log (
        platform,
        device_id,
        appid,
        current_version,
        current_version_code,
        new_version,
        new_version_code,
        has_update,
        is_force_update,
        update_type,
        update_status
    )
    VALUES (
        @platform,
        @deviceId,
        @appid,
        @currentVersion,
        @currentVersionCode,
        @newVersion,
        @newVersionCode,
        @hasUpdate,
        @isForceUpdate,
        @updateType,
        'pending'
    );
    
    SELECT SCOPE_IDENTITY() AS log_id;
END
GO

-- 8. 创建更新日志状态的存储过程
CREATE PROCEDURE sp_UpdateLogStatus
    @logId INT,
    @status VARCHAR(20),
    @downloadTime INT = NULL
AS
BEGIN
    SET NOCOUNT ON;
    
    UPDATE app_update_log
    SET update_status = @status,
        download_time = @downloadTime
    WHERE id = @logId;
END
GO

-- 9. 创建视图：统计更新数据
CREATE VIEW vw_UpdateStatistics AS
SELECT
    platform,
    COUNT(*) AS total_checks,
    SUM(CAST(has_update AS INT)) AS has_update_count,
    SUM(CAST(update_status = 'installed' AS INT)) AS installed_count,
    SUM(CAST(update_status = 'cancelled' AS INT)) AS cancelled_count,
    SUM(CAST(update_status = 'failed' AS INT)) AS failed_count,
    AVG(CAST(download_time AS FLOAT)) AS avg_download_time
FROM app_update_log
GROUP BY platform;
GO

-- 10. 添加触发器：自动更新update_time字段
CREATE TRIGGER trg_app_version_update_time
ON app_version
AFTER UPDATE
AS
BEGIN
    SET NOCOUNT ON;
    
    UPDATE app_version
    SET update_time = GETDATE()
    WHERE id IN (SELECT id FROM inserted);
END
GO

-- =============================================
-- 使用说明
-- =============================================
-- 1. 查询Android最新版本
-- EXEC sp_GetLatestAppVersion 'android'

-- 2. 检查是否有更新
-- EXEC sp_CheckAppUpdate 'android', 100

-- 3. 添加更新日志
-- EXEC sp_AddUpdateLog 'android', 'device123', '__UNI__40F44D1', '1.0.0', 100, '1.0.1', 101, 1, 0, 'auto'

-- 4. 更新日志状态
-- EXEC sp_UpdateLogStatus 1, 'installed', 30

-- 5. 查看统计信息
-- SELECT * FROM vw_UpdateStatistics

-- 6. 添加新版本
-- INSERT INTO app_version (platform, version, version_code, download_url, update_content, force_update, file_size, status)
-- VALUES ('android', '1.0.2', 102, 'https://yourdomain.com/app/app-v1.0.2.apk', '新功能上线', 0, 10300000, 1)

-- =============================================
-- 注意事项
-- =============================================
-- 1. version_code建议规则：主版本号×100 + 次版本号×10 + 修订号
--    例如：1.0.0 → 100，1.0.1 → 101，1.1.0 → 110
-- 2. Android的download_url为APK下载地址，iOS为App Store链接
-- 3. force_update为1时，用户必须更新才能继续使用应用
-- 4. 建议定期清理旧版本的APK文件，节省服务器空间
-- 5. 可以通过app_update_log表分析用户更新行为和下载成功率
-- =============================================