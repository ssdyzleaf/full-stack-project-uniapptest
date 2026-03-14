using System;
using System.Collections.Generic;

namespace cf.Model
{
    /// <summary>
    /// orders 数据模型扩展类
    /// 用于添加自定义属性和方法
    /// </summary>
    public partial class ordersModel
    {
        /// <summary>
        /// 状态文本（订单状态的中文描述）
        /// </summary>
        public string status_text { get; set; }
        
        /// <summary>
        /// 支付方式文本（支付方式的中文描述）
        /// </summary>
        public string payment_method_text { get; set; }
        
        /// <summary>
        /// 格式化的创建时间（yyyy-MM-dd HH:mm）
        /// </summary>
        public string created_at_text { get; set; }
        
        /// <summary>
        /// 发货按钮禁用状态
        /// </summary>
        public string shipped_disabled { get; set; }
        
        /// <summary>
        /// 完成按钮禁用状态
        /// </summary>
        public string completed_disabled { get; set; }
        
        /// <summary>
        /// 取消按钮禁用状态
        /// </summary>
        public string cancelled_disabled { get; set; }
        
        /// <summary>
        /// 订单详情列表
        /// </summary>
        public List<order_detailsModel> order_details { get; set; }
    }
}
