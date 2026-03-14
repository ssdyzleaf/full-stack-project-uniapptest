using System;

namespace cf.Model
{
    /// <summary>
    /// product_images 数据模型类
    /// </summary>
    public partial class product_imagesModel
    {
        #region Model

        private int _id;
        /// <summary>
        /// 图片ID，主键，自增
        /// </summary>
        public int id
        {
            set { _id = value; }
            get { return _id; }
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

        private string _image_url = "";
        /// <summary>
        /// 图片URL地址 (VARCHAR(500))
        /// </summary>
        public string image_url
        {
            set { _image_url = value; }
            get { return _image_url; }
        }

        private bool? _is_main = false;
        /// <summary>
        /// 是否为主图，1表示主图，0表示非主图
        /// </summary>
        public bool? is_main
        {
            set { _is_main = value; }
            get { return _is_main; }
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

        #endregion

    }
}
