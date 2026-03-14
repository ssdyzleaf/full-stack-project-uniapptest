-- 产品销售系统数据库表结构

-- 分类表
CREATE TABLE [dbo].[categories] (
    [id] INT IDENTITY(1,1) PRIMARY KEY, -- 分类ID
    [name] NVARCHAR(100) NOT NULL, -- 分类名称
    [description] NVARCHAR(500) NULL, -- 分类描述
    [parent_id] INT NULL, -- 父分类ID
    [sort_order] INT DEFAULT 0, -- 排序顺序
    [created_at] DATETIME DEFAULT GETDATE(), -- 创建时间
    [updated_at] DATETIME DEFAULT GETDATE() -- 更新时间
);

-- 产品表
CREATE TABLE [dbo].[products] (
    [id] INT IDENTITY(1,1) PRIMARY KEY, -- 产品ID
    [name] NVARCHAR(200) NOT NULL, -- 产品名称
    [description] NVARCHAR(MAX) NULL, -- 产品描述
    [price] DECIMAL(18,2) NOT NULL, -- 产品价格
    [category_id] INT NOT NULL, -- 分类ID
    [stock] INT NOT NULL DEFAULT 0, -- 总库存
    [remaining_stock] INT NOT NULL DEFAULT 0, -- 剩余库存
    [sold_count] INT NOT NULL DEFAULT 0, -- 已销售数量
    [listing_date] DATETIME DEFAULT GETDATE(), -- 上架日期
    [is_active] BIT DEFAULT 1, -- 是否上架
    [created_at] DATETIME DEFAULT GETDATE(), -- 创建时间
    [updated_at] DATETIME DEFAULT GETDATE(), -- 更新时间
    FOREIGN KEY ([category_id]) REFERENCES [categories]([id])
);

-- 属性表
CREATE TABLE [dbo].[attributes] (
    [id] INT IDENTITY(1,1) PRIMARY KEY, -- 属性ID
    [name] NVARCHAR(100) NOT NULL, -- 属性名称
    [description] NVARCHAR(500) NULL, -- 属性描述
    [sort_order] INT DEFAULT 0, -- 排序顺序
    [created_at] DATETIME DEFAULT GETDATE(), -- 创建时间
    [updated_at] DATETIME DEFAULT GETDATE() -- 更新时间
);

-- 属性值表
CREATE TABLE [dbo].[attribute_values] (
    [id] INT IDENTITY(1,1) PRIMARY KEY, -- 属性值ID
    [attribute_id] INT NOT NULL, -- 属性ID
    [value] NVARCHAR(100) NOT NULL, -- 属性值
    [sort_order] INT DEFAULT 0, -- 排序顺序
    [created_at] DATETIME DEFAULT GETDATE(), -- 创建时间
    [updated_at] DATETIME DEFAULT GETDATE(), -- 更新时间
    FOREIGN KEY ([attribute_id]) REFERENCES [attributes]([id])
);

-- 产品属性关联表
CREATE TABLE [dbo].[product_attributes] (
    [id] INT IDENTITY(1,1) PRIMARY KEY, -- 产品属性关联ID
    [product_id] INT NOT NULL, -- 产品ID
    [attribute_id] INT NOT NULL, -- 属性ID
    [attribute_value_id] INT NOT NULL, -- 属性值ID
    [created_at] DATETIME DEFAULT GETDATE(), -- 创建时间
    FOREIGN KEY ([product_id]) REFERENCES [products]([id]),
    FOREIGN KEY ([attribute_id]) REFERENCES [attributes]([id]),
    FOREIGN KEY ([attribute_value_id]) REFERENCES [attribute_values]([id])
);

-- 购物车表
CREATE TABLE [dbo].[cart] (
    [id] INT IDENTITY(1,1) PRIMARY KEY, -- 购物车项ID
    [user_id] NVARCHAR(100) NOT NULL, -- 用户ID（可以是openid或用户ID）
    [product_id] INT NOT NULL, -- 产品ID
    [quantity] INT NOT NULL DEFAULT 1, -- 数量
    [created_at] DATETIME DEFAULT GETDATE(), -- 创建时间
    [updated_at] DATETIME DEFAULT GETDATE(), -- 更新时间
    FOREIGN KEY ([product_id]) REFERENCES [products]([id])
);

-- 订单表
CREATE TABLE [dbo].[orders] (
    [id] INT IDENTITY(1,1) PRIMARY KEY, -- 订单ID
    [order_no] NVARCHAR(50) NOT NULL UNIQUE, -- 订单号
    [user_id] NVARCHAR(100) NOT NULL, -- 用户ID
    [total_amount] DECIMAL(18,2) NOT NULL, -- 总金额
    [status] NVARCHAR(20) NOT NULL, -- 订单状态（pending, paid, shipped, completed, cancelled）
    [payment_method] NVARCHAR(50) NULL, -- 支付方式
    [transaction_id] NVARCHAR(100) NULL, -- 交易ID
    [created_at] DATETIME DEFAULT GETDATE(), -- 创建时间
    [updated_at] DATETIME DEFAULT GETDATE() -- 更新时间
);

-- 订单详情表
CREATE TABLE [dbo].[order_details] (
    [id] INT IDENTITY(1,1) PRIMARY KEY, -- 订单详情ID
    [order_id] INT NOT NULL, -- 订单ID
    [product_id] INT NOT NULL, -- 产品ID
    [quantity] INT NOT NULL, -- 数量
    [price] DECIMAL(18,2) NOT NULL, -- 价格
    [created_at] DATETIME DEFAULT GETDATE(), -- 创建时间
    FOREIGN KEY ([order_id]) REFERENCES [orders]([id]),
    FOREIGN KEY ([product_id]) REFERENCES [products]([id])
);

-- 产品图片表
CREATE TABLE [dbo].[product_images] (
    [id] INT IDENTITY(1,1) PRIMARY KEY, -- 图片ID
    [product_id] INT NOT NULL, -- 产品ID
    [image_url] NVARCHAR(500) NOT NULL, -- 图片URL
    [is_main] BIT DEFAULT 0, -- 是否主图
    [sort_order] INT DEFAULT 0, -- 排序顺序
    [created_at] DATETIME DEFAULT GETDATE(), -- 创建时间
    FOREIGN KEY ([product_id]) REFERENCES [products]([id])
);

-- 创建索引
CREATE INDEX IX_products_category_id ON [products]([category_id]);
CREATE INDEX IX_cart_user_id ON [cart]([user_id]);
CREATE INDEX IX_orders_user_id ON [orders]([user_id]);
CREATE INDEX IX_order_details_order_id ON [order_details]([order_id]);
CREATE INDEX IX_product_attributes_product_id ON [product_attributes]([product_id]);

-- 插入示例数据
INSERT INTO [categories] ([name], [description]) VALUES
('电子产品', '各类电子产品'),
('服装', '各类服装'),
('食品', '各类食品');

INSERT INTO [attributes] ([name]) VALUES
('颜色'),
('尺寸'),
('材质');

INSERT INTO [attribute_values] ([attribute_id], [value]) VALUES
(1, '红色'),
(1, '蓝色'),
(1, '黑色'),
(2, 'S'),
(2, 'M'),
(2, 'L'),
(2, 'XL'),
(3, '纯棉'),
(3, '涤纶'),
(3, '羊毛');

-- 插入示例产品
INSERT INTO [products] ([name], [description], [price], [category_id], [stock], [remaining_stock]) VALUES
('iPhone 15', '苹果手机', 5999.99, 1, 100, 100),
('纯棉T恤', '舒适纯棉T恤', 99.99, 2, 500, 500),
('巧克力', '进口巧克力', 49.99, 3, 200, 200);

-- 为产品添加属性
INSERT INTO [product_attributes] ([product_id], [attribute_id], [attribute_value_id]) VALUES
(1, 1, 1), -- iPhone 15 红色
(1, 1, 2), -- iPhone 15 蓝色
(1, 1, 3), -- iPhone 15 黑色
(2, 1, 1), -- 纯棉T恤 红色
(2, 1, 2), -- 纯棉T恤 蓝色
(2, 2, 4), -- 纯棉T恤 S
(2, 2, 5), -- 纯棉T恤 M
(2, 2, 6), -- 纯棉T恤 L
(2, 3, 8); -- 纯棉T恤 纯棉