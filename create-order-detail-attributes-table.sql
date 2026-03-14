-- 创建订单详情属性关联表
-- ============================================================
-- 订单详情属性关联表
-- 用于存储订单中产品的具体属性信息
-- ============================================================

-- 创建订单详情属性关联表
CREATE TABLE [dbo].[order_detail_attributes] (
    [id] INT IDENTITY(1,1) PRIMARY KEY, -- 主键ID
    [order_detail_id] INT NOT NULL, -- 订单详情ID，关联order_details表
    [attribute_id] INT NOT NULL, -- 属性ID，关联attributes表
    [attribute_value_id] INT NOT NULL, -- 属性值ID，关联attribute_values表
    [created_at] DATETIME DEFAULT GETDATE() -- 创建时间
);

-- 添加外键约束
ALTER TABLE [dbo].[order_detail_attributes] 
ADD CONSTRAINT [FK_order_detail_attributes_order_details] 
FOREIGN KEY ([order_detail_id]) REFERENCES [dbo].[order_details]([id]) 
ON DELETE CASCADE;

ALTER TABLE [dbo].[order_detail_attributes] 
ADD CONSTRAINT [FK_order_detail_attributes_attributes] 
FOREIGN KEY ([attribute_id]) REFERENCES [dbo].[attributes]([id]);

ALTER TABLE [dbo].[order_detail_attributes] 
ADD CONSTRAINT [FK_order_detail_attributes_attribute_values] 
FOREIGN KEY ([attribute_value_id]) REFERENCES [dbo].[attribute_values]([id]);

-- 创建索引
CREATE INDEX IX_order_detail_attributes_order_detail_id ON [dbo].[order_detail_attributes]([order_detail_id]);
CREATE INDEX IX_order_detail_attributes_attribute_value_id ON [dbo].[order_detail_attributes]([attribute_value_id]);

-- ============================================================
-- 添加表和字段注释
-- ============================================================

-- 表注释
EXEC sp_addextendedproperty 
    @name = N'MS_Description', 
    @value = N'订单详情属性关联表，存储订单中产品的具体属性信息', 
    @level0type = N'SCHEMA', @level0name = N'dbo', 
    @level1type = N'TABLE', @level1name = N'order_detail_attributes';

-- 字段注释
EXEC sp_addextendedproperty 
    @name = N'MS_Description', @value = N'关联ID，主键，自增', 
    @level0type = N'SCHEMA', @level0name = N'dbo', 
    @level1type = N'TABLE', @level1name = N'order_detail_attributes', 
    @level2type = N'COLUMN', @level2name = N'id';

EXEC sp_addextendedproperty 
    @name = N'MS_Description', @value = N'订单详情ID，外键关联order_details表', 
    @level0type = N'SCHEMA', @level0name = N'dbo', 
    @level1type = N'TABLE', @level1name = N'order_detail_attributes', 
    @level2type = N'COLUMN', @level2name = N'order_detail_id';

EXEC sp_addextendedproperty 
    @name = N'MS_Description', @value = N'属性ID，外键关联attributes表', 
    @level0type = N'SCHEMA', @level0name = N'dbo', 
    @level1type = N'TABLE', @level1name = N'order_detail_attributes', 
    @level2type = N'COLUMN', @level2name = N'attribute_id';

EXEC sp_addextendedproperty 
    @name = N'MS_Description', @value = N'属性值ID，外键关联attribute_values表', 
    @level0type = N'SCHEMA', @level0name = N'dbo', 
    @level1type = N'TABLE', @level1name = N'order_detail_attributes', 
    @level2type = N'COLUMN', @level2name = N'attribute_value_id';

EXEC sp_addextendedproperty 
    @name = N'MS_Description', @value = N'创建时间', 
    @level0type = N'SCHEMA', @level0name = N'dbo', 
    @level1type = N'TABLE', @level1name = N'order_detail_attributes', 
    @level2type = N'COLUMN', @level2name = N'created_at';

-- ============================================================
-- 示例：从购物车下单时，创建订单详情属性关联记录
-- ============================================================
-- 假设已经创建了订单和订单详情记录
-- DECLARE @order_id INT = 1; -- 订单ID
-- DECLARE @cart_id INT = 2; -- 购物车项ID
-- DECLARE @order_detail_id INT = 3; -- 订单详情ID

-- -- 从购物车属性表复制属性信息到订单详情属性表
-- INSERT INTO [dbo].[order_detail_attributes] ([order_detail_id], [attribute_id], [attribute_value_id])
-- SELECT 
--     @order_detail_id,
--     ca.attribute_id,
--     ca.attribute_value_id
-- FROM 
--     [dbo].[cart_attributes] ca
-- WHERE 
--     ca.cart_id = @cart_id;

-- ============================================================
-- 示例：查询订单详情及其属性
-- ============================================================
-- SELECT 
--     o.order_no,
--     od.id AS order_detail_id,
--     p.name AS product_name,
--     od.quantity,
--     od.price,
--     STRING_AGG(CONCAT(a.name, ':', av.value), ', ') AS selected_attributes
-- FROM 
--     orders o
-- JOIN 
--     order_details od ON o.id = od.order_id
-- JOIN 
--     products p ON od.product_id = p.id
-- LEFT JOIN 
--     order_detail_attributes oda ON od.id = oda.order_detail_id
-- LEFT JOIN 
--     attributes a ON oda.attribute_id = a.id
-- LEFT JOIN 
--     attribute_values av ON oda.attribute_value_id = av.id
-- WHERE 
--     o.id = @order_id
-- GROUP BY 
--     o.order_no, od.id, p.name, od.quantity, od.price;

-- ============================================================
-- 示例：删除订单时，由于设置了级联删除，相关记录会自动删除
-- ============================================================
-- DELETE FROM [dbo].[orders] WHERE id = @order_id;

PRINT '订单详情属性关联表创建完成！';
