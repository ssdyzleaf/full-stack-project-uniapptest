using System;

namespace cf.Model
{
    /// <summary>
    /// cart_attributes 数据模型类
    /// </summary>
    public partial class cart_attributesModel
    {
        #region Model

        private int _id;
        /// <summary>
        /// 关联ID，主键，自增
        /// </summary>
        public int id
        {
            set { _id = value; }
            get { return _id; }
        }

        private int _cart_id;
        /// <summary>
        /// 购物车项ID，外键关联cart表
        /// </summary>
        public int cart_id
        {
            set { _cart_id = value; }
            get { return _cart_id; }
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

        private int _attribute_value_id;
        /// <summary>
        /// 属性值ID，外键关联attribute_values表
        /// </summary>
        public int attribute_value_id
        {
            set { _attribute_value_id = value; }
            get { return _attribute_value_id; }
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

        #endregion

    }
}
