using System;

namespace cf.Model
{
    /// <summary>
    /// cf_log 数据模型类
    /// </summary>
    public partial class cf_logModel
    {
        #region Model

        private int _id;
        /// <summary>
        /// id
        /// </summary>
        public int id
        {
            set { _id = value; }
            get { return _id; }
        }

        private string _ordernum = "";
        /// <summary>
        /// 订单号，32位GUID生成
        /// </summary>
        public string ordernum
        {
            set { _ordernum = value; }
            get { return _ordernum; }
        }

        private DateTime? _addtime = DateTime.Now;
        /// <summary>
        /// 时间
        /// </summary>
        public DateTime? addtime
        {
            set { _addtime = value; }
            get { return _addtime; }
        }

        private string _message = "我是默认日志信息";
        /// <summary>
        /// 日志内容
        /// </summary>
        public string message
        {
            set { _message = value; }
            get { return _message; }
        }

        #endregion

    }
}
