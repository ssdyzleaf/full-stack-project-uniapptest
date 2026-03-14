using System;

namespace cf.Model
{
    /// <summary>
    /// app_version 数据模型类
    /// </summary>
    public partial class app_versionModel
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

        private string _platform = "";
        /// <summary>
        /// 平台：android/ios
        /// </summary>
        public string platform
        {
            set { _platform = value; }
            get { return _platform; }
        }

        private string _version = "";
        /// <summary>
        /// 版本号，如1.0.0
        /// </summary>
        public string version
        {
            set { _version = value; }
            get { return _version; }
        }

        private int _version_code;
        /// <summary>
        /// 版本代码，如100
        /// </summary>
        public int version_code
        {
            set { _version_code = value; }
            get { return _version_code; }
        }

        private string _download_url = "";
        /// <summary>
        /// 下载地址或App Store链接
        /// </summary>
        public string download_url
        {
            set { _download_url = value; }
            get { return _download_url; }
        }

        private string _update_content = "";
        /// <summary>
        /// 更新内容说明
        /// </summary>
        public string update_content
        {
            set { _update_content = value; }
            get { return _update_content; }
        }

        private bool? _force_update = false;
        /// <summary>
        /// 是否强制更新：1-强制，0-可选
        /// </summary>
        public bool? force_update
        {
            set { _force_update = value; }
            get { return _force_update; }
        }

        private long? _file_size;
        /// <summary>
        /// 文件大小（字节）
        /// </summary>
        public long? file_size
        {
            set { _file_size = value; }
            get { return _file_size; }
        }

        private bool? _status = false;
        /// <summary>
        /// 状态：1-启用，0-禁用
        /// </summary>
        public bool? status
        {
            set { _status = value; }
            get { return _status; }
        }

        private DateTime? _create_time = DateTime.Now;
        /// <summary>
        /// 创建时间
        /// </summary>
        public DateTime? create_time
        {
            set { _create_time = value; }
            get { return _create_time; }
        }

        private DateTime? _update_time = DateTime.Now;
        /// <summary>
        /// 更新时间
        /// </summary>
        public DateTime? update_time
        {
            set { _update_time = value; }
            get { return _update_time; }
        }

        #endregion

    }
}
