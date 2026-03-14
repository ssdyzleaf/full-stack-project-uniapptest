using System;

namespace cf.Model
{
    /// <summary>
    /// order_detail_attributes 数据模型类
    /// </summary>
    public partial class order_detail_attributesModel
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

        private int _order_detail_id;
        /// <summary>
        /// 订单详情ID，外键关联order_details表
        /// </summary>
        public int order_detail_id
        {
            set { _order_detail_id = value; }
            get { return _order_detail_id; }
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
