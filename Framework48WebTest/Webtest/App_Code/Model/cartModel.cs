using System;

namespace cf.Model
{
    /// <summary>
    /// cart 数据模型类
    /// </summary>
    public partial class cartModel
    {
        #region Model

        private int _id;
        /// <summary>
        /// 购物车项ID，主键，自增
        /// </summary>
        public int id
        {
            set { _id = value; }
            get { return _id; }
        }

        private int _user_id;
        /// <summary>
        /// 用户ID，用户主键ID (INT)
        /// </summary>
        public int user_id
        {
            set { _user_id = value; }
            get { return _user_id; }
        }

        private int _product_id;
        /// <summary>
        /// 产品ID，外键关联products表
        /// </summary>
        public int product_id
        {
            set { _product_id = value; }
            get { return _product_id; }
        }

        private int _quantity = 0;
        /// <summary>
        /// 商品数量
        /// </summary>
        public int quantity
        {
            set { _quantity = value; }
            get { return _quantity; }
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
