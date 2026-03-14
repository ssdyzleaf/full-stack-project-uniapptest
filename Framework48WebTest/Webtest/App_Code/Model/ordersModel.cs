using System;

namespace cf.Model
{
    /// <summary>
    /// orders 数据模型类
    /// </summary>
    public partial class ordersModel
    {
        #region Model

        private int _id;
        /// <summary>
        /// 订单ID，主键，自增
        /// </summary>
        public int id
        {
            set { _id = value; }
            get { return _id; }
        }

        private string _order_no = "";
        /// <summary>
        /// 订单号，唯一标识 (VARCHAR(50))
        /// </summary>
        public string order_no
        {
            set { _order_no = value; }
            get { return _order_no; }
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

        private decimal _total_amount;
        /// <summary>
        /// 订单总金额
        /// </summary>
        public decimal total_amount
        {
            set { _total_amount = value; }
            get { return _total_amount; }
        }

        private int _status;
        /// <summary>
        /// 订单状态 (SMALLINT)：0-待付款(pending), 1-已付款(paid), 2-已发货(shipped), 3-已完成(completed), 4-已取消(cancelled)
        /// </summary>
        public int status
        {
            set { _status = value; }
            get { return _status; }
        }

        private int? _payment_method;
        /// <summary>
        /// 支付方式 (SMALLINT)：0-未支付, 1-微信支付, 2-支付宝, 3-现金支付, 4-银行卡支付
        /// </summary>
        public int? payment_method
        {
            set { _payment_method = value; }
            get { return _payment_method; }
        }

        private string _transaction_id = "";
        /// <summary>
        /// 交易ID，支付平台返回的交易流水号 (VARCHAR(100))
        /// </summary>
        public string transaction_id
        {
            set { _transaction_id = value; }
            get { return _transaction_id; }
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
