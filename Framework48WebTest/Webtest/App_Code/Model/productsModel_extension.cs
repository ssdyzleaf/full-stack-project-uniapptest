using System;

namespace cf.Model
{
    /// <summary>
    /// products 数据模型扩展类
    /// 用于添加自定义属性和方法
    /// </summary>
    public partial class productsModel
    {
        /// <summary>
        /// 分类对象
        /// </summary>
        public categoriesModel category { get; set; }
        
        /// <summary>
        /// 状态文本（上架/下架）
        /// </summary>
        public string is_active_text { get; set; }
        
        /// <summary>
        /// 格式化的创建时间（yyyy-MM-dd HH:mm）
        /// </summary>
        public string created_at_text { get; set; }
    }
}
