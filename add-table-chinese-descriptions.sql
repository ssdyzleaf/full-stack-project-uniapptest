-- 为产品销售系统数据库表添加中文说明
-- ============================================================

-- 分类表说明
EXEC sp_addextendedproperty 
    @name = N'MS_Description', 
    @value = N'分类表，存储产品分类信息', 
    @level0type = N'SCHEMA', @level0name = N'dbo', 
    @level1type = N'TABLE', @level1name = N'categories';

-- 产品表说明
EXEC sp_addextendedproperty 
    @name = N'MS_Description', 
    @value = N'产品表，存储产品基本信息', 
    @level0type = N'SCHEMA', @level0name = N'dbo', 
    @level1type = N'TABLE', @level1name = N'products';

-- 属性表说明
EXEC sp_addextendedproperty 
    @name = N'MS_Description', 
    @value = N'属性表，存储产品属性定义', 
    @level0type = N'SCHEMA', @level0name = N'dbo', 
    @level1type = N'TABLE', @level1name = N'attributes';

-- 属性值表说明
EXEC sp_addextendedproperty 
    @name = N'MS_Description', 
    @value = N'属性值表，存储属性的具体值', 
    @level0type = N'SCHEMA', @level0name = N'dbo', 
    @level1type = N'TABLE', @level1name = N'attribute_values';

-- 产品属性关联表说明
EXEC sp_addextendedproperty 
    @name = N'MS_Description', 
    @value = N'产品属性关联表，建立产品与属性的多对多关系', 
    @level0type = N'SCHEMA', @level0name = N'dbo', 
    @level1type = N'TABLE', @level1name = N'product_attributes';

-- 购物车表说明
EXEC sp_addextendedproperty 
    @name = N'MS_Description', 
    @value = N'购物车表，存储用户的购物车信息', 
    @level0type = N'SCHEMA', @level0name = N'dbo', 
    @level1type = N'TABLE', @level1name = N'cart';

-- 购物车属性关联表说明
EXEC sp_addextendedproperty 
    @name = N'MS_Description', 
    @value = N'购物车属性关联表，存储用户在购物车中选择的商品属性', 
    @level0type = N'SCHEMA', @level0name = N'dbo', 
    @level1type = N'TABLE', @level1name = N'cart_attributes';

-- 订单表说明
EXEC sp_addextendedproperty 
    @name = N'MS_Description', 
    @value = N'订单表，存储订单基本信息', 
    @level0type = N'SCHEMA', @level0name = N'dbo', 
    @level1type = N'TABLE', @level1name = N'orders';

-- 订单详情表说明
EXEC sp_addextendedproperty 
    @name = N'MS_Description', 
    @value = N'订单详情表，存储订单中的商品明细', 
    @level0type = N'SCHEMA', @level0name = N'dbo', 
    @level1type = N'TABLE', @level1name = N'order_details';

-- 产品图片表说明
EXEC sp_addextendedproperty 
    @name = N'MS_Description', 
    @value = N'产品图片表，存储产品图片信息', 
    @level0type = N'SCHEMA', @level0name = N'dbo', 
    @level1type = N'TABLE', @level1name = N'product_images';

-- ============================================================
-- 验证表说明是否添加成功
-- ============================================================
-- 查看所有表及其说明
-- SELECT 
--     t.name AS 表名,
--     ep.value AS 表说明
-- FROM sys.tables t
-- LEFT JOIN sys.extended_properties ep ON t.object_id = ep.major_id 
--     AND ep.minor_id = 0 
--     AND ep.name = 'MS_Description'
-- WHERE t.schema_id = SCHEMA_ID('dbo')
-- ORDER BY t.name;

PRINT '所有表中文说明已添加完成！';
