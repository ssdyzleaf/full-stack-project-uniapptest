-- 数据库表字段优化脚本（完整最终版）
-- 优化内容：
-- 1. 删除所有约束和索引
-- 2. 将user_id字段改为INT类型（用户主键ID）
-- 3. 将状态字段改为SMALLINT（提高查询效率）
-- 4. 将支付方式字段改为SMALLINT（提高查询效率）
-- 5. 将部分NVARCHAR字段改为VARCHAR（节省存储空间）
-- 6. 更新所有字段注释
-- 7. 重新创建必要的索引
-- ============================================================

-- ============================================================
-- 1. 优化 orders 表
-- ============================================================

-- 查找order_no列上的唯一约束名称
DECLARE @constraintName NVARCHAR(256);
SELECT @constraintName = name 
FROM sys.key_constraints 
WHERE type = 'UQ' AND parent_object_id = OBJECT_ID('dbo.orders');

-- 删除order_no列上的唯一约束
IF @constraintName IS NOT NULL
BEGIN
    DECLARE @sql NVARCHAR(MAX);
    SET @sql = 'ALTER TABLE [dbo].[orders] DROP CONSTRAINT ' + QUOTENAME(@constraintName);
    EXEC sp_executesql @sql;
END;

-- 删除orders表上的user_id索引
IF EXISTS (SELECT * FROM sys.indexes WHERE name = 'IX_orders_user_id' AND object_id = OBJECT_ID('dbo.orders'))
BEGIN
    DROP INDEX IX_orders_user_id ON [dbo].[orders];
END;

-- 修改 order_no 字段：NVARCHAR(50) -> VARCHAR(50)
-- 订单号通常是字母+数字组合，不需要Unicode支持
ALTER TABLE [dbo].[orders] 
ALTER COLUMN [order_no] VARCHAR(50) NOT NULL;

-- 修改 user_id 字段：NVARCHAR(100) -> INT
-- user_id是用户主键ID，使用INT类型
ALTER TABLE [dbo].[orders] 
ALTER COLUMN [user_id] INT NOT NULL;

-- 修改 status 字段：NVARCHAR(20) -> SMALLINT
-- 使用数字编码提高查询效率
-- 0: pending(待付款), 1: paid(已付款), 2: shipped(已发货), 3: completed(已完成), 4: cancelled(已取消)
ALTER TABLE [dbo].[orders] 
ALTER COLUMN [status] SMALLINT NOT NULL;

-- 修改 payment_method 字段：NVARCHAR(50) -> SMALLINT
-- 使用数字编码提高查询效率
-- 0: 未支付, 1: 微信支付, 2: 支付宝, 3: 现金支付, 4: 银行卡支付
ALTER TABLE [dbo].[orders] 
ALTER COLUMN [payment_method] SMALLINT NULL;

-- 修改 transaction_id 字段：NVARCHAR(100) -> VARCHAR(100)
-- 交易ID通常是字母+数字组合
ALTER TABLE [dbo].[orders] 
ALTER COLUMN [transaction_id] VARCHAR(100) NULL;

-- 重新添加order_no列的唯一约束
ALTER TABLE [dbo].[orders] 
ADD CONSTRAINT UQ_orders_order_no UNIQUE ([order_no]);

-- 重新创建orders表上的user_id索引
CREATE INDEX IX_orders_user_id ON [orders]([user_id]);

-- ============================================================
-- 2. 优化 cart 表
-- ============================================================

-- 删除cart表上的user_id索引
IF EXISTS (SELECT * FROM sys.indexes WHERE name = 'IX_cart_user_id' AND object_id = OBJECT_ID('dbo.cart'))
BEGIN
    DROP INDEX IX_cart_user_id ON [dbo].[cart];
END;

-- 修改 user_id 字段：NVARCHAR(100) -> INT
-- user_id是用户主键ID，使用INT类型
ALTER TABLE [dbo].[cart] 
ALTER COLUMN [user_id] INT NOT NULL;

-- 重新创建cart表上的user_id索引
CREATE INDEX IX_cart_user_id ON [cart]([user_id]);

-- ============================================================
-- 3. 优化 product_images 表
-- ============================================================

-- 修改 image_url 字段：NVARCHAR(500) -> VARCHAR(500)
-- URL地址通常是ASCII字符
ALTER TABLE [dbo].[product_images] 
ALTER COLUMN [image_url] VARCHAR(500) NOT NULL;

-- ============================================================
-- 4. 创建编码参考表（用于查询状态/支付方式的含义）
-- ============================================================

-- 订单状态编码表
IF NOT EXISTS (SELECT * FROM sys.tables WHERE name = 'order_status_codes')
BEGIN
    CREATE TABLE [dbo].[order_status_codes] (
        [code] SMALLINT PRIMARY KEY,
        [name] VARCHAR(20) NOT NULL,
        [description] NVARCHAR(100) NULL
    );

    INSERT INTO [dbo].[order_status_codes] ([code], [name], [description]) VALUES
    (0, 'pending', '待付款'),
    (1, 'paid', '已付款'),
    (2, 'shipped', '已发货'),
    (3, 'completed', '已完成'),
    (4, 'cancelled', '已取消');

    -- 添加表和字段注释
    EXEC sp_addextendedproperty 
        @name = N'MS_Description', 
        @value = N'订单状态编码表，存储订单状态的数字编码和对应含义',
        @level0type = N'SCHEMA', @level0name = N'dbo', 
        @level1type = N'TABLE', @level1name = N'order_status_codes';

    EXEC sp_addextendedproperty 
        @name = N'MS_Description', @value = N'状态编码',
        @level0type = N'SCHEMA', @level0name = N'dbo', 
        @level1type = N'TABLE', @level1name = N'order_status_codes', 
        @level2type = N'COLUMN', @level2name = N'code';

    EXEC sp_addextendedproperty 
        @name = N'MS_Description', @value = N'状态英文名称',
        @level0type = N'SCHEMA', @level0name = N'dbo', 
        @level1type = N'TABLE', @level1name = N'order_status_codes', 
        @level2type = N'COLUMN', @level2name = N'name';

    EXEC sp_addextendedproperty 
        @name = N'MS_Description', @value = N'状态中文描述',
        @level0type = N'SCHEMA', @level0name = N'dbo', 
        @level1type = N'TABLE', @level1name = N'order_status_codes', 
        @level2type = N'COLUMN', @level2name = N'description';
END

-- 支付方式编码表
IF NOT EXISTS (SELECT * FROM sys.tables WHERE name = 'payment_method_codes')
BEGIN
    CREATE TABLE [dbo].[payment_method_codes] (
        [code] SMALLINT PRIMARY KEY,
        [name] VARCHAR(20) NOT NULL,
        [description] NVARCHAR(100) NULL
    );

    INSERT INTO [dbo].[payment_method_codes] ([code], [name], [description]) VALUES
    (0, 'none', '未支付'),
    (1, 'wechat', '微信支付'),
    (2, 'alipay', '支付宝'),
    (3, 'cash', '现金支付'),
    (4, 'card', '银行卡支付');

    -- 添加表和字段注释
    EXEC sp_addextendedproperty 
        @name = N'MS_Description', 
        @value = N'支付方式编码表，存储支付方式的数字编码和对应含义',
        @level0type = N'SCHEMA', @level0name = N'dbo', 
        @level1type = N'TABLE', @level1name = N'payment_method_codes';

    EXEC sp_addextendedproperty 
        @name = N'MS_Description', @value = N'支付方式编码',
        @level0type = N'SCHEMA', @level0name = N'dbo', 
        @level1type = N'TABLE', @level1name = N'payment_method_codes', 
        @level2type = N'COLUMN', @level2name = N'code';

    EXEC sp_addextendedproperty 
        @name = N'MS_Description', @value = N'支付方式英文名称',
        @level0type = N'SCHEMA', @level0name = N'dbo', 
        @level1type = N'TABLE', @level1name = N'payment_method_codes', 
        @level2type = N'COLUMN', @level2name = N'name';

    EXEC sp_addextendedproperty 
        @name = N'MS_Description', @value = N'支付方式中文描述',
        @level0type = N'SCHEMA', @level0name = N'dbo', 
        @level1type = N'TABLE', @level1name = N'payment_method_codes', 
        @level2type = N'COLUMN', @level2name = N'description';
END

-- ============================================================
-- 5. 更新字段注释
-- ============================================================

-- 更新 orders 表字段注释
IF EXISTS (SELECT * FROM sys.extended_properties WHERE name = 'MS_Description' 
    AND major_id = OBJECT_ID('dbo.orders') AND minor_id = COLUMNPROPERTY(OBJECT_ID('dbo.orders'), 'order_no', 'ColumnId'))
BEGIN
    EXEC sp_updateextendedproperty 
        @name = N'MS_Description', 
        @value = N'订单号，唯一标识 (VARCHAR(50))',
        @level0type = N'SCHEMA', @level0name = N'dbo', 
        @level1type = N'TABLE', @level1name = N'orders', 
        @level2type = N'COLUMN', @level2name = N'order_no';
END
ELSE
BEGIN
    EXEC sp_addextendedproperty 
        @name = N'MS_Description', 
        @value = N'订单号，唯一标识 (VARCHAR(50))',
        @level0type = N'SCHEMA', @level0name = N'dbo', 
        @level1type = N'TABLE', @level1name = N'orders', 
        @level2type = N'COLUMN', @level2name = N'order_no';
END

IF EXISTS (SELECT * FROM sys.extended_properties WHERE name = 'MS_Description' 
    AND major_id = OBJECT_ID('dbo.orders') AND minor_id = COLUMNPROPERTY(OBJECT_ID('dbo.orders'), 'user_id', 'ColumnId'))
BEGIN
    EXEC sp_updateextendedproperty 
        @name = N'MS_Description', 
        @value = N'用户ID，用户主键ID (INT)',
        @level0type = N'SCHEMA', @level0name = N'dbo', 
        @level1type = N'TABLE', @level1name = N'orders', 
        @level2type = N'COLUMN', @level2name = N'user_id';
END
ELSE
BEGIN
    EXEC sp_addextendedproperty 
        @name = N'MS_Description', 
        @value = N'用户ID，用户主键ID (INT)',
        @level0type = N'SCHEMA', @level0name = N'dbo', 
        @level1type = N'TABLE', @level1name = N'orders', 
        @level2type = N'COLUMN', @level2name = N'user_id';
END

IF EXISTS (SELECT * FROM sys.extended_properties WHERE name = 'MS_Description' 
    AND major_id = OBJECT_ID('dbo.orders') AND minor_id = COLUMNPROPERTY(OBJECT_ID('dbo.orders'), 'status', 'ColumnId'))
BEGIN
    EXEC sp_updateextendedproperty 
        @name = N'MS_Description', 
        @value = N'订单状态 (SMALLINT)：0-待付款(pending), 1-已付款(paid), 2-已发货(shipped), 3-已完成(completed), 4-已取消(cancelled)',
        @level0type = N'SCHEMA', @level0name = N'dbo', 
        @level1type = N'TABLE', @level1name = N'orders', 
        @level2type = N'COLUMN', @level2name = N'status';
END
ELSE
BEGIN
    EXEC sp_addextendedproperty 
        @name = N'MS_Description', 
        @value = N'订单状态 (SMALLINT)：0-待付款(pending), 1-已付款(paid), 2-已发货(shipped), 3-已完成(completed), 4-已取消(cancelled)',
        @level0type = N'SCHEMA', @level0name = N'dbo', 
        @level1type = N'TABLE', @level1name = N'orders', 
        @level2type = N'COLUMN', @level2name = N'status';
END

IF EXISTS (SELECT * FROM sys.extended_properties WHERE name = 'MS_Description' 
    AND major_id = OBJECT_ID('dbo.orders') AND minor_id = COLUMNPROPERTY(OBJECT_ID('dbo.orders'), 'payment_method', 'ColumnId'))
BEGIN
    EXEC sp_updateextendedproperty 
        @name = N'MS_Description', 
        @value = N'支付方式 (SMALLINT)：0-未支付, 1-微信支付, 2-支付宝, 3-现金支付, 4-银行卡支付',
        @level0type = N'SCHEMA', @level0name = N'dbo', 
        @level1type = N'TABLE', @level1name = N'orders', 
        @level2type = N'COLUMN', @level2name = N'payment_method';
END
ELSE
BEGIN
    EXEC sp_addextendedproperty 
        @name = N'MS_Description', 
        @value = N'支付方式 (SMALLINT)：0-未支付, 1-微信支付, 2-支付宝, 3-现金支付, 4-银行卡支付',
        @level0type = N'SCHEMA', @level0name = N'dbo', 
        @level1type = N'TABLE', @level1name = N'orders', 
        @level2type = N'COLUMN', @level2name = N'payment_method';
END

IF EXISTS (SELECT * FROM sys.extended_properties WHERE name = 'MS_Description' 
    AND major_id = OBJECT_ID('dbo.orders') AND minor_id = COLUMNPROPERTY(OBJECT_ID('dbo.orders'), 'transaction_id', 'ColumnId'))
BEGIN
    EXEC sp_updateextendedproperty 
        @name = N'MS_Description', 
        @value = N'交易ID，支付平台返回的交易流水号 (VARCHAR(100))',
        @level0type = N'SCHEMA', @level0name = N'dbo', 
        @level1type = N'TABLE', @level1name = N'orders', 
        @level2type = N'COLUMN', @level2name = N'transaction_id';
END
ELSE
BEGIN
    EXEC sp_addextendedproperty 
        @name = N'MS_Description', 
        @value = N'交易ID，支付平台返回的交易流水号 (VARCHAR(100))',
        @level0type = N'SCHEMA', @level0name = N'dbo', 
        @level1type = N'TABLE', @level1name = N'orders', 
        @level2type = N'COLUMN', @level2name = N'transaction_id';
END

-- 更新 cart 表字段注释
IF EXISTS (SELECT * FROM sys.extended_properties WHERE name = 'MS_Description' 
    AND major_id = OBJECT_ID('dbo.cart') AND minor_id = COLUMNPROPERTY(OBJECT_ID('dbo.cart'), 'user_id', 'ColumnId'))
BEGIN
    EXEC sp_updateextendedproperty 
        @name = N'MS_Description', 
        @value = N'用户ID，用户主键ID (INT)',
        @level0type = N'SCHEMA', @level0name = N'dbo', 
        @level1type = N'TABLE', @level1name = N'cart', 
        @level2type = N'COLUMN', @level2name = N'user_id';
END
ELSE
BEGIN
    EXEC sp_addextendedproperty 
        @name = N'MS_Description', 
        @value = N'用户ID，用户主键ID (INT)',
        @level0type = N'SCHEMA', @level0name = N'dbo', 
        @level1type = N'TABLE', @level1name = N'cart', 
        @level2type = N'COLUMN', @level2name = N'user_id';
END

-- 更新 product_images 表字段注释
IF EXISTS (SELECT * FROM sys.extended_properties WHERE name = 'MS_Description' 
    AND major_id = OBJECT_ID('dbo.product_images') AND minor_id = COLUMNPROPERTY(OBJECT_ID('dbo.product_images'), 'image_url', 'ColumnId'))
BEGIN
    EXEC sp_updateextendedproperty 
        @name = N'MS_Description', 
        @value = N'图片URL地址 (VARCHAR(500))',
        @level0type = N'SCHEMA', @level0name = N'dbo', 
        @level1type = N'TABLE', @level1name = N'product_images', 
        @level2type = N'COLUMN', @level2name = N'image_url';
END
ELSE
BEGIN
    EXEC sp_addextendedproperty 
        @name = N'MS_Description', 
        @value = N'图片URL地址 (VARCHAR(500))',
        @level0type = N'SCHEMA', @level0name = N'dbo', 
        @level1type = N'TABLE', @level1name = N'product_images', 
        @level2type = N'COLUMN', @level2name = N'image_url';
END

-- ============================================================
-- 6. 示例查询（使用优化后的字段）
-- ============================================================

-- 查询订单列表（使用数字状态码）
-- SELECT 
--     o.id,
--     o.order_no,
--     o.total_amount,
--     osc.name AS status_name,
--     osc.description AS status_description,
--     pmc.name AS payment_method_name,
--     pmc.description AS payment_method_description,
--     o.created_at
-- FROM 
--     orders o
-- LEFT JOIN 
--     order_status_codes osc ON o.status = osc.code
-- LEFT JOIN 
--     payment_method_codes pmc ON o.payment_method = pmc.code
-- WHERE 
--     o.status = 1  -- 查询已付款的订单
-- ORDER BY 
--     o.created_at DESC;

-- 查询订单统计（按状态分组）
-- SELECT 
--     osc.description AS status_name,
--     COUNT(*) AS order_count,
--     SUM(o.total_amount) AS total_amount
-- FROM 
--     orders o
-- JOIN 
--     order_status_codes osc ON o.status = osc.code
-- GROUP BY 
--     osc.description;

-- 查询用户的购物车（使用INT类型的user_id）
-- SELECT 
--     c.id AS cart_id,
--     p.name AS product_name,
--     c.quantity,
--     STRING_AGG(CONCAT(a.name, ':', av.value), ', ') AS selected_attributes
-- FROM 
--     cart c
-- JOIN 
--     products p ON c.product_id = p.id
-- LEFT JOIN 
--     cart_attributes ca ON c.id = ca.cart_id
-- LEFT JOIN 
--     attributes a ON ca.attribute_id = a.id
-- LEFT JOIN 
--     attribute_values av ON ca.attribute_value_id = av.id
-- WHERE 
--     c.user_id = 1  -- 使用INT类型的用户ID
-- GROUP BY 
--     c.id, p.name, c.quantity;

PRINT '数据库表字段优化完成！';
PRINT '优化内容：';
PRINT '1. orders表：order_no, transaction_id 改为VARCHAR；user_id 改为INT；status, payment_method 改为SMALLINT';
PRINT '2. cart表：user_id 改为INT';
PRINT '3. product_images表：image_url 改为VARCHAR';
PRINT '4. 创建了order_status_codes和payment_method_codes参考表';
PRINT '5. 重新创建了必要的索引';
