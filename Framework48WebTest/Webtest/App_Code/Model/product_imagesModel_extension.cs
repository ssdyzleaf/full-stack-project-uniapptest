using System;

namespace cf.Model
{
    /// <summary>
    /// product_images 数据模型扩展类
    /// 用于添加自定义属性和方法
    /// </summary>
    public partial class product_imagesModel
    {
        /// <summary>
        /// 产品对象
        /// </summary>
        public productsModel product { get; set; }
        
        /// <summary>
        /// 是否主图文本
        /// </summary>
        public string is_main_text { get; set; }
        
        /// <summary>
        /// 格式化的创建时间（yyyy-MM-dd HH:mm）
        /// </summary>
        public string formatted_created_at { get; set; }
    }
}
