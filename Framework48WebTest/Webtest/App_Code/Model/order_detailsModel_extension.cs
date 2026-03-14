using System;

namespace cf.Model
{
    /// <summary>
    /// order_details 数据模型扩展类
    /// 用于添加自定义属性和方法
    /// </summary>
    public partial class order_detailsModel
    {
        /// <summary>
        /// 产品对象
        /// </summary>
        public productsModel product { get; set; }
        
        /// <summary>
        /// 格式化的价格（如 ¥99.99）
        /// </summary>
        public string formatted_price { get; set; }
        
        /// <summary>
        /// 小计（数量 * 价格）
        /// </summary>
        public decimal subtotal { get; set; }
        
        /// <summary>
        /// 格式化的创建时间（yyyy-MM-dd HH:mm）
        /// </summary>
        public string formatted_created_at { get; set; }
    }
}
