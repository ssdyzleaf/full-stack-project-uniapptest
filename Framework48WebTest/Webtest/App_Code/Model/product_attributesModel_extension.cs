using System;

namespace cf.Model
{
    /// <summary>
    /// product_attributes 数据模型扩展类
    /// 用于添加自定义属性和方法
    /// </summary>
    public partial class product_attributesModel
    {
        /// <summary>
        /// 产品对象
        /// </summary>
        public productsModel product { get; set; }
        
        /// <summary>
        /// 属性对象
        /// </summary>
        public attributesModel attribute { get; set; }
        
        /// <summary>
        /// 属性值对象
        /// </summary>
        public attribute_valuesModel attribute_value { get; set; }
        
        /// <summary>
        /// 格式化的创建时间（yyyy-MM-dd HH:mm）
        /// </summary>
        public string formatted_created_at { get; set; }
    }
}
