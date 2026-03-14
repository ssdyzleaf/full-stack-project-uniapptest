using System;

namespace cf.Model
{
    /// <summary>
    /// attribute_values 数据模型扩展类
    /// 用于添加自定义属性和方法
    /// </summary>
    public partial class attribute_valuesModel
    {
        /// <summary>
        /// 属性名称
        /// </summary>
        public string attribute_name { get; set; }
        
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
