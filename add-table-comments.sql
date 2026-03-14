-- 为产品销售系统数据库表添加注释

-- ============================================================
-- 分类表注释
-- ============================================================
EXEC sp_addextendedproperty 
    @name = N'MS_Description', 
    @value = N'分类表', 
    @level0type = N'SCHEMA', @level0name = N'dbo', 
    @level1type = N'TABLE', @level1name = N'categories';

EXEC sp_addextendedproperty 
    @name = N'MS_Description', @value = N'分类ID，主键，自增', 
    @level0type = N'SCHEMA', @level0name = N'dbo', 
    @level1type = N'TABLE', @level1name = N'categories', 
    @level2type = N'COLUMN', @level2name = N'id';

EXEC sp_addextendedproperty 
    @name = N'MS_Description', @value = N'分类名称', 
    @level0type = N'SCHEMA', @level0name = N'dbo', 
    @level1type = N'TABLE', @level1name = N'categories', 
    @level2type = N'COLUMN', @level2name = N'name';

EXEC sp_addextendedproperty 
    @name = N'MS_Description', @value = N'分类描述', 
    @level0type = N'SCHEMA', @level0name = N'dbo', 
    @level1type = N'TABLE', @level1name = N'categories', 
    @level2type = N'COLUMN', @level2name = N'description';

EXEC sp_addextendedproperty 
    @name = N'MS_Description', @value = N'父分类ID，用于构建分类层级结构', 
    @level0type = N'SCHEMA', @level0name = N'dbo', 
    @level1type = N'TABLE', @level1name = N'categories', 
    @level2type = N'COLUMN', @level2name = N'parent_id';

EXEC sp_addextendedproperty 
    @name = N'MS_Description', @value = N'排序顺序，数值越小越靠前', 
    @level0type = N'SCHEMA', @level0name = N'dbo', 
    @level1type = N'TABLE', @level1name = N'categories', 
    @level2type = N'COLUMN', @level2name = N'sort_order';

EXEC sp_addextendedproperty 
    @name = N'MS_Description', @value = N'创建时间', 
    @level0type = N'SCHEMA', @level0name = N'dbo', 
    @level1type = N'TABLE', @level1name = N'categories', 
    @level2type = N'COLUMN', @level2name = N'created_at';

EXEC sp_addextendedproperty 
    @name = N'MS_Description', @value = N'更新时间', 
    @level0type = N'SCHEMA', @level0name = N'dbo', 
    @level1type = N'TABLE', @level1name = N'categories', 
    @level2type = N'COLUMN', @level2name = N'updated_at';

-- ============================================================
-- 产品表注释
-- ============================================================
EXEC sp_addextendedproperty 
    @name = N'MS_Description', @value = N'产品表', 
    @level0type = N'SCHEMA', @level0name = N'dbo', 
    @level1type = N'TABLE', @level1name = N'products';

EXEC sp_addextendedproperty 
    @name = N'MS_Description', @value = N'产品ID，主键，自增', 
    @level0type = N'SCHEMA', @level0name = N'dbo', 
    @level1type = N'TABLE', @level1name = N'products', 
    @level2type = N'COLUMN', @level2name = N'id';

EXEC sp_addextendedproperty 
    @name = N'MS_Description', @value = N'产品名称', 
    @level0type = N'SCHEMA', @level0name = N'dbo', 
    @level1type = N'TABLE', @level1name = N'products', 
    @level2type = N'COLUMN', @level2name = N'name';

EXEC sp_addextendedproperty 
    @name = N'MS_Description', @value = N'产品描述', 
    @level0type = N'SCHEMA', @level0name = N'dbo', 
    @level1type = N'TABLE', @level1name = N'products', 
    @level2type = N'COLUMN', @level2name = N'description';

EXEC sp_addextendedproperty 
    @name = N'MS_Description', @value = N'产品价格', 
    @level0type = N'SCHEMA', @level0name = N'dbo', 
    @level1type = N'TABLE', @level1name = N'products', 
    @level2type = N'COLUMN', @level2name = N'price';

EXEC sp_addextendedproperty 
    @name = N'MS_Description', @value = N'分类ID，外键关联categories表', 
    @level0type = N'SCHEMA', @level0name = N'dbo', 
    @level1type = N'TABLE', @level1name = N'products', 
    @level2type = N'COLUMN', @level2name = N'category_id';

EXEC sp_addextendedproperty 
    @name = N'MS_Description', @value = N'总库存数量', 
    @level0type = N'SCHEMA', @level0name = N'dbo', 
    @level1type = N'TABLE', @level1name = N'products', 
    @level2type = N'COLUMN', @level2name = N'stock';

EXEC sp_addextendedproperty 
    @name = N'MS_Description', @value = N'剩余库存数量', 
    @level0type = N'SCHEMA', @level0name = N'dbo', 
    @level1type = N'TABLE', @level1name = N'products', 
    @level2type = N'COLUMN', @level2name = N'remaining_stock';

EXEC sp_addextendedproperty 
    @name = N'MS_Description', @value = N'已销售数量', 
    @level0type = N'SCHEMA', @level0name = N'dbo', 
    @level1type = N'TABLE', @level1name = N'products', 
    @level2type = N'COLUMN', @level2name = N'sold_count';

EXEC sp_addextendedproperty 
    @name = N'MS_Description', @value = N'上架日期', 
    @level0type = N'SCHEMA', @level0name = N'dbo', 
    @level1type = N'TABLE', @level1name = N'products', 
    @level2type = N'COLUMN', @level2name = N'listing_date';

EXEC sp_addextendedproperty 
    @name = N'MS_Description', @value = N'是否上架，1表示上架，0表示下架', 
    @level0type = N'SCHEMA', @level0name = N'dbo', 
    @level1type = N'TABLE', @level1name = N'products', 
    @level2type = N'COLUMN', @level2name = N'is_active';

EXEC sp_addextendedproperty 
    @name = N'MS_Description', @value = N'创建时间', 
    @level0type = N'SCHEMA', @level0name = N'dbo', 
    @level1type = N'TABLE', @level1name = N'products', 
    @level2type = N'COLUMN', @level2name = N'created_at';

EXEC sp_addextendedproperty 
    @name = N'MS_Description', @value = N'更新时间', 
    @level0type = N'SCHEMA', @level0name = N'dbo', 
    @level1type = N'TABLE', @level1name = N'products', 
    @level2type = N'COLUMN', @level2name = N'updated_at';

-- ============================================================
-- 属性表注释
-- ============================================================
EXEC sp_addextendedproperty 
    @name = N'MS_Description', @value = N'属性表，存储产品属性定义', 
    @level0type = N'SCHEMA', @level0name = N'dbo', 
    @level1type = N'TABLE', @level1name = N'attributes';

EXEC sp_addextendedproperty 
    @name = N'MS_Description', @value = N'属性ID，主键，自增', 
    @level0type = N'SCHEMA', @level0name = N'dbo', 
    @level1type = N'TABLE', @level1name = N'attributes', 
    @level2type = N'COLUMN', @level2name = N'id';

EXEC sp_addextendedproperty 
    @name = N'MS_Description', @value = N'属性名称，如颜色、尺寸、材质等', 
    @level0type = N'SCHEMA', @level0name = N'dbo', 
    @level1type = N'TABLE', @level1name = N'attributes', 
    @level2type = N'COLUMN', @level2name = N'name';

EXEC sp_addextendedproperty 
    @name = N'MS_Description', @value = N'属性描述', 
    @level0type = N'SCHEMA', @level0name = N'dbo', 
    @level1type = N'TABLE', @level1name = N'attributes', 
    @level2type = N'COLUMN', @level2name = N'description';

EXEC sp_addextendedproperty 
    @name = N'MS_Description', @value = N'排序顺序，数值越小越靠前', 
    @level0type = N'SCHEMA', @level0name = N'dbo', 
    @level1type = N'TABLE', @level1name = N'attributes', 
    @level2type = N'COLUMN', @level2name = N'sort_order';

EXEC sp_addextendedproperty 
    @name = N'MS_Description', @value = N'创建时间', 
    @level0type = N'SCHEMA', @level0name = N'dbo', 
    @level1type = N'TABLE', @level1name = N'attributes', 
    @level2type = N'COLUMN', @level2name = N'created_at';

EXEC sp_addextendedproperty 
    @name = N'MS_Description', @value = N'更新时间', 
    @level0type = N'SCHEMA', @level0name = N'dbo', 
    @level1type = N'TABLE', @level1name = N'attributes', 
    @level2type = N'COLUMN', @level2name = N'updated_at';

-- ============================================================
-- 属性值表注释
-- ============================================================
EXEC sp_addextendedproperty 
    @name = N'MS_Description', @value = N'属性值表，存储属性的具体值', 
    @level0type = N'SCHEMA', @level0name = N'dbo', 
    @level1type = N'TABLE', @level1name = N'attribute_values';

EXEC sp_addextendedproperty 
    @name = N'MS_Description', @value = N'属性值ID，主键，自增', 
    @level0type = N'SCHEMA', @level0name = N'dbo', 
    @level1type = N'TABLE', @level1name = N'attribute_values', 
    @level2type = N'COLUMN', @level2name = N'id';

EXEC sp_addextendedproperty 
    @name = N'MS_Description', @value = N'属性ID，外键关联attributes表', 
    @level0type = N'SCHEMA', @level0name = N'dbo', 
    @level1type = N'TABLE', @level1name = N'attribute_values', 
    @level2type = N'COLUMN', @level2name = N'attribute_id';

EXEC sp_addextendedproperty 
    @name = N'MS_Description', @value = N'属性值，如红色、蓝色、S、M、L等', 
    @level0type = N'SCHEMA', @level0name = N'dbo', 
    @level1type = N'TABLE', @level1name = N'attribute_values', 
    @level2type = N'COLUMN', @level2name = N'value';

EXEC sp_addextendedproperty 
    @name = N'MS_Description', @value = N'排序顺序，数值越小越靠前', 
    @level0type = N'SCHEMA', @level0name = N'dbo', 
    @level1type = N'TABLE', @level1name = N'attribute_values', 
    @level2type = N'COLUMN', @level2name = N'sort_order';

EXEC sp_addextendedproperty 
    @name = N'MS_Description', @value = N'创建时间', 
    @level0type = N'SCHEMA', @level0name = N'dbo', 
    @level1type = N'TABLE', @level1name = N'attribute_values', 
    @level2type = N'COLUMN', @level2name = N'created_at';

EXEC sp_addextendedproperty 
    @name = N'MS_Description', @value = N'更新时间', 
    @level0type = N'SCHEMA', @level0name = N'dbo', 
    @level1type = N'TABLE', @level1name = N'attribute_values', 
    @level2type = N'COLUMN', @level2name = N'updated_at';

-- ============================================================
-- 产品属性关联表注释
-- ============================================================
EXEC sp_addextendedproperty 
    @name = N'MS_Description', @value = N'产品属性关联表，建立产品与属性的多对多关系', 
    @level0type = N'SCHEMA', @level0name = N'dbo', 
    @level1type = N'TABLE', @level1name = N'product_attributes';

EXEC sp_addextendedproperty 
    @name = N'MS_Description', @value = N'关联ID，主键，自增', 
    @level0type = N'SCHEMA', @level0name = N'dbo', 
    @level1type = N'TABLE', @level1name = N'product_attributes', 
    @level2type = N'COLUMN', @level2name = N'id';

EXEC sp_addextendedproperty 
    @name = N'MS_Description', @value = N'产品ID，外键关联products表', 
    @level0type = N'SCHEMA', @level0name = N'dbo', 
    @level1type = N'TABLE', @level1name = N'product_attributes', 
    @level2type = N'COLUMN', @level2name = N'product_id';

EXEC sp_addextendedproperty 
    @name = N'MS_Description', @value = N'属性ID，外键关联attributes表', 
    @level0type = N'SCHEMA', @level0name = N'dbo', 
    @level1type = N'TABLE', @level1name = N'product_attributes', 
    @level2type = N'COLUMN', @level2name = N'attribute_id';

EXEC sp_addextendedproperty 
    @name = N'MS_Description', @value = N'属性值ID，外键关联attribute_values表', 
    @level0type = N'SCHEMA', @level0name = N'dbo', 
    @level1type = N'TABLE', @level1name = N'product_attributes', 
    @level2type = N'COLUMN', @level2name = N'attribute_value_id';

EXEC sp_addextendedproperty 
    @name = N'MS_Description', @value = N'创建时间', 
    @level0type = N'SCHEMA', @level0name = N'dbo', 
    @level1type = N'TABLE', @level1name = N'product_attributes', 
    @level2type = N'COLUMN', @level2name = N'created_at';

-- ============================================================
-- 购物车表注释
-- ============================================================
EXEC sp_addextendedproperty 
    @name = N'MS_Description', @value = N'购物车表，存储用户的购物车信息', 
    @level0type = N'SCHEMA', @level0name = N'dbo', 
    @level1type = N'TABLE', @level1name = N'cart';

EXEC sp_addextendedproperty 
    @name = N'MS_Description', @value = N'购物车项ID，主键，自增', 
    @level0type = N'SCHEMA', @level0name = N'dbo', 
    @level1type = N'TABLE', @level1name = N'cart', 
    @level2type = N'COLUMN', @level2name = N'id';

EXEC sp_addextendedproperty 
    @name = N'MS_Description', @value = N'用户ID，可以是微信openid或其他用户标识', 
    @level0type = N'SCHEMA', @level0name = N'dbo', 
    @level1type = N'TABLE', @level1name = N'cart', 
    @level2type = N'COLUMN', @level2name = N'user_id';

EXEC sp_addextendedproperty 
    @name = N'MS_Description', @value = N'产品ID，外键关联products表', 
    @level0type = N'SCHEMA', @level0name = N'dbo', 
    @level1type = N'TABLE', @level1name = N'cart', 
    @level2type = N'COLUMN', @level2name = N'product_id';

EXEC sp_addextendedproperty 
    @name = N'MS_Description', @value = N'商品数量', 
    @level0type = N'SCHEMA', @level0name = N'dbo', 
    @level1type = N'TABLE', @level1name = N'cart', 
    @level2type = N'COLUMN', @level2name = N'quantity';

EXEC sp_addextendedproperty 
    @name = N'MS_Description', @value = N'创建时间', 
    @level0type = N'SCHEMA', @level0name = N'dbo', 
    @level1type = N'TABLE', @level1name = N'cart', 
    @level2type = N'COLUMN', @level2name = N'created_at';

EXEC sp_addextendedproperty 
    @name = N'MS_Description', @value = N'更新时间', 
    @level0type = N'SCHEMA', @level0name = N'dbo', 
    @level1type = N'TABLE', @level1name = N'cart', 
    @level2type = N'COLUMN', @level2name = N'updated_at';

-- ============================================================
-- 订单表注释
-- ============================================================
EXEC sp_addextendedproperty 
    @name = N'MS_Description', @value = N'订单表，存储订单基本信息', 
    @level0type = N'SCHEMA', @level0name = N'dbo', 
    @level1type = N'TABLE', @level1name = N'orders';

EXEC sp_addextendedproperty 
    @name = N'MS_Description', @value = N'订单ID，主键，自增', 
    @level0type = N'SCHEMA', @level0name = N'dbo', 
    @level1type = N'TABLE', @level1name = N'orders', 
    @level2type = N'COLUMN', @level2name = N'id';

EXEC sp_addextendedproperty 
    @name = N'MS_Description', @value = N'订单号，唯一标识', 
    @level0type = N'SCHEMA', @level0name = N'dbo', 
    @level1type = N'TABLE', @level1name = N'orders', 
    @level2type = N'COLUMN', @level2name = N'order_no';

EXEC sp_addextendedproperty 
    @name = N'MS_Description', @value = N'用户ID，可以是微信openid或其他用户标识', 
    @level0type = N'SCHEMA', @level0name = N'dbo', 
    @level1type = N'TABLE', @level1name = N'orders', 
    @level2type = N'COLUMN', @level2name = N'user_id';

EXEC sp_addextendedproperty 
    @name = N'MS_Description', @value = N'订单总金额', 
    @level0type = N'SCHEMA', @level0name = N'dbo', 
    @level1type = N'TABLE', @level1name = N'orders', 
    @level2type = N'COLUMN', @level2name = N'total_amount';

EXEC sp_addextendedproperty 
    @name = N'MS_Description', @value = N'订单状态：pending-待付款，paid-已付款，shipped-已发货，completed-已完成，cancelled-已取消', 
    @level0type = N'SCHEMA', @level0name = N'dbo', 
    @level1type = N'TABLE', @level1name = N'orders', 
    @level2type = N'COLUMN', @level2name = N'status';

EXEC sp_addextendedproperty 
    @name = N'MS_Description', @value = N'支付方式，如微信支付、支付宝等', 
    @level0type = N'SCHEMA', @level0name = N'dbo', 
    @level1type = N'TABLE', @level1name = N'orders', 
    @level2type = N'COLUMN', @level2name = N'payment_method';

EXEC sp_addextendedproperty 
    @name = N'MS_Description', @value = N'交易ID，支付平台返回的交易流水号', 
    @level0type = N'SCHEMA', @level0name = N'dbo', 
    @level1type = N'TABLE', @level1name = N'orders', 
    @level2type = N'COLUMN', @level2name = N'transaction_id';

EXEC sp_addextendedproperty 
    @name = N'MS_Description', @value = N'创建时间', 
    @level0type = N'SCHEMA', @level0name = N'dbo', 
    @level1type = N'TABLE', @level1name = N'orders', 
    @level2type = N'COLUMN', @level2name = N'created_at';

EXEC sp_addextendedproperty 
    @name = N'MS_Description', @value = N'更新时间', 
    @level0type = N'SCHEMA', @level0name = N'dbo', 
    @level1type = N'TABLE', @level1name = N'orders', 
    @level2type = N'COLUMN', @level2name = N'updated_at';

-- ============================================================
-- 订单详情表注释
-- ============================================================
EXEC sp_addextendedproperty 
    @name = N'MS_Description', @value = N'订单详情表，存储订单中的商品明细', 
    @level0type = N'SCHEMA', @level0name = N'dbo', 
    @level1type = N'TABLE', @level1name = N'order_details';

EXEC sp_addextendedproperty 
    @name = N'MS_Description', @value = N'订单详情ID，主键，自增', 
    @level0type = N'SCHEMA', @level0name = N'dbo', 
    @level1type = N'TABLE', @level1name = N'order_details', 
    @level2type = N'COLUMN', @level2name = N'id';

EXEC sp_addextendedproperty 
    @name = N'MS_Description', @value = N'订单ID，外键关联orders表', 
    @level0type = N'SCHEMA', @level0name = N'dbo', 
    @level1type = N'TABLE', @level1name = N'order_details', 
    @level2type = N'COLUMN', @level2name = N'order_id';

EXEC sp_addextendedproperty 
    @name = N'MS_Description', @value = N'产品ID，外键关联products表', 
    @level0type = N'SCHEMA', @level0name = N'dbo', 
    @level1type = N'TABLE', @level1name = N'order_details', 
    @level2type = N'COLUMN', @level2name = N'product_id';

EXEC sp_addextendedproperty 
    @name = N'MS_Description', @value = N'商品数量', 
    @level0type = N'SCHEMA', @level0name = N'dbo', 
    @level1type = N'TABLE', @level1name = N'order_details', 
    @level2type = N'COLUMN', @level2name = N'quantity';

EXEC sp_addextendedproperty 
    @name = N'MS_Description', @value = N'商品价格，下单时的价格', 
    @level0type = N'SCHEMA', @level0name = N'dbo', 
    @level1type = N'TABLE', @level1name = N'order_details', 
    @level2type = N'COLUMN', @level2name = N'price';

EXEC sp_addextendedproperty 
    @name = N'MS_Description', @value = N'创建时间', 
    @level0type = N'SCHEMA', @level0name = N'dbo', 
    @level1type = N'TABLE', @level1name = N'order_details', 
    @level2type = N'COLUMN', @level2name = N'created_at';

-- ============================================================
-- 产品图片表注释
-- ============================================================
EXEC sp_addextendedproperty 
    @name = N'MS_Description', @value = N'产品图片表，存储产品图片信息', 
    @level0type = N'SCHEMA', @level0name = N'dbo', 
    @level1type = N'TABLE', @level1name = N'product_images';

EXEC sp_addextendedproperty 
    @name = N'MS_Description', @value = N'图片ID，主键，自增', 
    @level0type = N'SCHEMA', @level0name = N'dbo', 
    @level1type = N'TABLE', @level1name = N'product_images', 
    @level2type = N'COLUMN', @level2name = N'id';

EXEC sp_addextendedproperty 
    @name = N'MS_Description', @value = N'产品ID，外键关联products表', 
    @level0type = N'SCHEMA', @level0name = N'dbo', 
    @level1type = N'TABLE', @level1name = N'product_images', 
    @level2type = N'COLUMN', @level2name = N'product_id';

EXEC sp_addextendedproperty 
    @name = N'MS_Description', @value = N'图片URL地址', 
    @level0type = N'SCHEMA', @level0name = N'dbo', 
    @level1type = N'TABLE', @level1name = N'product_images', 
    @level2type = N'COLUMN', @level2name = N'image_url';

EXEC sp_addextendedproperty 
    @name = N'MS_Description', @value = N'是否为主图，1表示主图，0表示非主图', 
    @level0type = N'SCHEMA', @level0name = N'dbo', 
    @level1type = N'TABLE', @level1name = N'product_images', 
    @level2type = N'COLUMN', @level2name = N'is_main';

EXEC sp_addextendedproperty 
    @name = N'MS_Description', @value = N'排序顺序，数值越小越靠前', 
    @level0type = N'SCHEMA', @level0name = N'dbo', 
    @level1type = N'TABLE', @level1name = N'product_images', 
    @level2type = N'COLUMN', @level2name = N'sort_order';

EXEC sp_addextendedproperty 
    @name = N'MS_Description', @value = N'创建时间', 
    @level0type = N'SCHEMA', @level0name = N'dbo', 
    @level1type = N'TABLE', @level1name = N'product_images', 
    @level2type = N'COLUMN', @level2name = N'created_at';

-- ============================================================
-- 查看注释的SQL语句（可选）
-- ============================================================
-- 查看所有表及其注释
-- SELECT 
--     t.name AS 表名,
--     ep.value AS 表注释
-- FROM sys.tables t
-- LEFT JOIN sys.extended_properties ep ON t.object_id = ep.major_id 
--     AND ep.minor_id = 0 
--     AND ep.name = 'MS_Description'
-- WHERE t.schema_id = SCHEMA_ID('dbo')
-- ORDER BY t.name;

-- 查看指定表的所有字段注释
-- SELECT 
--     c.name AS 字段名,
--     ep.value AS 字段注释
-- FROM sys.columns c
-- LEFT JOIN sys.extended_properties ep ON c.object_id = ep.major_id 
--     AND c.column_id = ep.minor_id 
--     AND ep.name = 'MS_Description'
-- WHERE c.object_id = OBJECT_ID('dbo.products')
-- ORDER BY c.column_id;

-- ============================================================
-- 删除注释的SQL语句（如需删除注释，请使用以下语句）
-- ============================================================
-- 删除表注释
-- EXEC sp_dropextendedproperty 
--     @name = N'MS_Description', 
--     @level0type = N'SCHEMA', @level0name = N'dbo', 
--     @level1type = N'TABLE', @level1name = N'表名';

-- 删除字段注释
-- EXEC sp_dropextendedproperty 
--     @name = N'MS_Description', 
--     @level0type = N'SCHEMA', @level0name = N'dbo', 
--     @level1type = N'TABLE', @level1name = N'表名', 
--     @level2type = N'COLUMN', @level2name = N'字段名';

PRINT '所有表和字段注释已添加完成！';
