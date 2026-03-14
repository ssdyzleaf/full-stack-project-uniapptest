using System;

namespace cf.Model
{
    /// <summary>
    /// order_details 数据模型类
    /// </summary>
    public partial class order_detailsModel
    {
        #region Model

        private int _id;
        /// <summary>
        /// 订单详情ID，主键，自增
        /// </summary>
        public int id
        {
            set { _id = value; }
            get { return _id; }
        }

        private int _order_id;
        /// <summary>
        /// 订单ID，外键关联orders表
        /// </summary>
        public int order_id
        {
            set { _order_id = value; }
            get { return _order_id; }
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

        private int _quantity;
        /// <summary>
        /// 商品数量
        /// </summary>
        public int quantity
        {
            set { _quantity = value; }
            get { return _quantity; }
        }

        private decimal _price;
        /// <summary>
        /// 商品价格，下单时的价格
        /// </summary>
        public decimal price
        {
            set { _price = value; }
            get { return _price; }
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
