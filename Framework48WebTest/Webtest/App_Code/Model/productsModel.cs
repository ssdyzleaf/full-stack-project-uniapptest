using System;

namespace cf.Model
{
    /// <summary>
    /// products 数据模型类
    /// </summary>
    public partial class productsModel
    {
        #region Model

        private int _id;
        /// <summary>
        /// 产品ID，主键，自增
        /// </summary>
        public int id
        {
            set { _id = value; }
            get { return _id; }
        }

        private string _name = "";
        /// <summary>
        /// 产品名称
        /// </summary>
        public string name
        {
            set { _name = value; }
            get { return _name; }
        }

        private string _description = "";
        /// <summary>
        /// 产品描述
        /// </summary>
        public string description
        {
            set { _description = value; }
            get { return _description; }
        }

        private decimal _price;
        /// <summary>
        /// 产品价格
        /// </summary>
        public decimal price
        {
            set { _price = value; }
            get { return _price; }
        }

        private int _category_id;
        /// <summary>
        /// 分类ID，外键关联categories表
        /// </summary>
        public int category_id
        {
            set { _category_id = value; }
            get { return _category_id; }
        }

        private int _stock = 0;
        /// <summary>
        /// 总库存数量
        /// </summary>
        public int stock
        {
            set { _stock = value; }
            get { return _stock; }
        }

        private int _remaining_stock = 0;
        /// <summary>
        /// 剩余库存数量
        /// </summary>
        public int remaining_stock
        {
            set { _remaining_stock = value; }
            get { return _remaining_stock; }
        }

        private int _sold_count = 0;
        /// <summary>
        /// 已销售数量
        /// </summary>
        public int sold_count
        {
            set { _sold_count = value; }
            get { return _sold_count; }
        }

        private DateTime? _listing_date = DateTime.Now;
        /// <summary>
        /// 上架日期
        /// </summary>
        public DateTime? listing_date
        {
            set { _listing_date = value; }
            get { return _listing_date; }
        }

        private bool? _is_active = false;
        /// <summary>
        /// 是否上架，1表示上架，0表示下架
        /// </summary>
        public bool? is_active
        {
            set { _is_active = value; }
            get { return _is_active; }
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
