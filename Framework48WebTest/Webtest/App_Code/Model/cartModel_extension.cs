using System;

namespace cf.Model
{
    /// <summary>
    /// cart 数据模型扩展类
    /// 用于添加自定义属性和方法
    /// </summary>
    public partial class cartModel
    {
        /// <summary>
        /// 产品对象
        /// </summary>
        public productsModel product { get; set; }
        
        /// <summary>
        /// 小计（数量 * 价格）
        /// </summary>
        public decimal subtotal { get; set; }
        
        /// <summary>
        /// 格式化的创建时间（yyyy-MM-dd HH:mm）
        /// </summary>
        public string formatted_created_at { get; set; }
        
        /// <summary>
        /// 格式化的更新时间（yyyy-MM-dd HH:mm）
        /// </summary>
        public string formatted_updated_at { get; set; }
    }
}
