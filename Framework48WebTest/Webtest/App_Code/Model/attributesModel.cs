using System;

namespace cf.Model
{
    /// <summary>
    /// attributes 数据模型类
    /// </summary>
    public partial class attributesModel
    {
        #region Model

        private int _id;
        /// <summary>
        /// 属性ID，主键，自增
        /// </summary>
        public int id
        {
            set { _id = value; }
            get { return _id; }
        }

        private string _name = "";
        /// <summary>
        /// 属性名称，如颜色、尺寸、材质等
        /// </summary>
        public string name
        {
            set { _name = value; }
            get { return _name; }
        }

        private string _description = "";
        /// <summary>
        /// 属性描述
        /// </summary>
        public string description
        {
            set { _description = value; }
            get { return _description; }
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
