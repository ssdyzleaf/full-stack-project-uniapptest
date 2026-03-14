using System;

namespace cf.Model
{
    /// <summary>
    /// attribute_values 数据模型类
    /// </summary>
    public partial class attribute_valuesModel
    {
        #region Model

        private int _id;
        /// <summary>
        /// 属性值ID，主键，自增
        /// </summary>
        public int id
        {
            set { _id = value; }
            get { return _id; }
        }

        private int _attribute_id;
        /// <summary>
        /// 属性ID，外键关联attributes表
        /// </summary>
        public int attribute_id
        {
            set { _attribute_id = value; }
            get { return _attribute_id; }
        }

        private string _value = "";
        /// <summary>
        /// 属性值，如红色、蓝色、S、M、L等
        /// </summary>
        public string value
        {
            set { _value = value; }
            get { return _value; }
        }

        private int? _sort_order = 0;
        /// <summary>
        /// 排序顺序，数值越小越靠前
        /// </summary>
        public int? sort_order
        {
            set { _sort_order = value; }
            get { return _sort_order; }
        }

        private DateTime? _created_at = DateTime.Now;
        /// <summary>
        /// 创建时间
        /// </summary>
        public DateTime? created_at
        {
            set { _created_at = value; }
            get { return _created_at; }
        }

        private DateTime? _updated_at = DateTime.Now;
        /// <summary>
        /// 更新时间
        /// </summary>
        public DateTime? updated_at
        {
            set { _updated_at = value; }
            get { return _updated_at; }
        }

        #endregion

    }
}
