using System;

namespace cf.Model
{
    /// <summary>
    /// categories 数据模型扩展类
    /// 用于添加自定义属性和方法
    /// </summary>
    public partial class categoriesModel
    {
        /// <summary>
        /// 父分类对象
        /// </summary>
        public categoriesModel parent_category { get; set; }
        
        /// <summary>
        /// 格式化的创建时间（yyyy-MM-dd HH:mm）
        /// </summary>
        public string created_at_text { get; set; }
    }
}
