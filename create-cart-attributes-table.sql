-- 方案2：创建购物车属性关联表
-- ============================================================
-- 购物车属性关联表
-- 用于存储用户在购物车中选择的商品属性
-- ============================================================

-- 创建购物车属性关联表
CREATE TABLE [dbo].[cart_attributes] (
    [id] INT IDENTITY(1,1) PRIMARY KEY, -- 主键ID
    [cart_id] INT NOT NULL, -- 购物车项ID，关联cart表
    [attribute_id] INT NOT NULL, -- 属性ID，关联attributes表
    [attribute_value_id] INT NOT NULL, -- 属性值ID，关联attribute_values表
    [created_at] DATETIME DEFAULT GETDATE() -- 创建时间
);

-- 添加外键约束
ALTER TABLE [dbo].[cart_attributes] 
ADD CONSTRAINT [FK_cart_attributes_cart] 
FOREIGN KEY ([cart_id]) REFERENCES [dbo].[cart]([id]) 
ON DELETE CASCADE;

ALTER TABLE [dbo].[cart_attributes] 
ADD CONSTRAINT [FK_cart_attributes_attributes] 
FOREIGN KEY ([attribute_id]) REFERENCES [dbo].[attributes]([id]);

ALTER TABLE [dbo].[cart_attributes] 
ADD CONSTRAINT [FK_cart_attributes_attribute_values] 
FOREIGN KEY ([attribute_value_id]) REFERENCES [dbo].[attribute_values]([id]);

-- 创建索引
CREATE INDEX IX_cart_attributes_cart_id ON [dbo].[cart_attributes]([cart_id]);
CREATE INDEX IX_cart_attributes_attribute_value_id ON [dbo].[cart_attributes]([attribute_value_id]);

-- ============================================================
-- 添加表和字段注释
-- ============================================================

-- 表注释
EXEC sp_addextendedproperty 
    @name = N'MS_Description', 
    @value = N'购物车属性关联表，存储用户在购物车中选择的商品属性', 
    @level0type = N'SCHEMA', @level0name = N'dbo', 
    @level1type = N'TABLE', @level1name = N'cart_attributes';

-- 字段注释
EXEC sp_addextendedproperty 
    @name = N'MS_Description', @value = N'关联ID，主键，自增', 
    @level0type = N'SCHEMA', @level0name = N'dbo', 
    @level1type = N'TABLE', @level1name = N'cart_attributes', 
    @level2type = N'COLUMN', @level2name = N'id';

EXEC sp_addextendedproperty 
    @name = N'MS_Description', @value = N'购物车项ID，外键关联cart表', 
    @level0type = N'SCHEMA', @level0name = N'dbo', 
    @level1type = N'TABLE', @level1name = N'cart_attributes', 
    @level2type = N'COLUMN', @level2name = N'cart_id';

EXEC sp_addextendedproperty 
    @name = N'MS_Description', @value = N'属性ID，外键关联attributes表', 
    @level0type = N'SCHEMA', @level0name = N'dbo', 
    @level1type = N'TABLE', @level1name = N'cart_attributes', 
    @level2type = N'COLUMN', @level2name = N'attribute_id';

EXEC sp_addextendedproperty 
    @name = N'MS_Description', @value = N'属性值ID，外键关联attribute_values表', 
    @level0type = N'SCHEMA', @level0name = N'dbo', 
    @level1type = N'TABLE', @level1name = N'cart_attributes', 
    @level2type = N'COLUMN', @level2name = N'attribute_value_id';

EXEC sp_addextendedproperty 
    @name = N'MS_Description', @value = N'创建时间', 
    @level0type = N'SCHEMA', @level0name = N'dbo', 
    @level1type = N'TABLE', @level1name = N'cart_attributes', 
    @level2type = N'COLUMN', @level2name = N'created_at';

-- ============================================================
-- 示例：添加商品到购物车并指定属性
-- ============================================================
-- 步骤1：添加商品到购物车
-- INSERT INTO [dbo].[cart] ([user_id], [product_id], [quantity])
-- VALUES ('用户ID', 1, 1); -- 假设用户选择了ID为1的产品

-- 步骤2：获取刚插入的购物车项ID
-- DECLARE @cart_id INT = SCOPE_IDENTITY();

-- 步骤3：为该购物车项添加属性（例如选择了红色和M号）
-- INSERT INTO [dbo].[cart_attributes] ([cart_id], [attribute_id], [attribute_value_id])
-- VALUES 
--     (@cart_id, 1, 1), -- 属性ID=1（颜色），属性值ID=1（红色）
--     (@cart_id, 2, 5); -- 属性ID=2（尺寸），属性值ID=5（M）

-- ============================================================
-- 示例：查询购物车，显示商品及其属性
-- ============================================================
-- SELECT 
--     c.id AS cart_id,
--     p.id AS product_id,
--     p.name AS product_name,
--     p.price,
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
--     c.user_id = '用户ID'
-- GROUP BY 
--     c.id, p.id, p.name, p.price, c.quantity;

-- ============================================================
-- 示例：查询购物车总价（考虑不同属性可能有不同价格的情况）
-- ============================================================
-- 注：如果不同属性组合有不同价格，需要在产品属性关联表中添加价格字段
-- 这里假设所有属性组合价格相同
-- SELECT 
--     SUM(p.price * c.quantity) AS total_amount
-- FROM 
--     cart c
-- JOIN 
--     products p ON c.product_id = p.id
-- WHERE 
--     c.user_id = '用户ID';

-- ============================================================
-- 示例：从购物车中移除商品
-- ============================================================
-- 删除购物车项时，由于设置了级联删除，cart_attributes表中的相关记录会自动删除
-- DELETE FROM [dbo].[cart] WHERE id = @cart_id;

PRINT '购物车属性关联表创建完成！';
