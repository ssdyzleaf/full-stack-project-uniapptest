using System;
using System.Collections.Generic;

namespace cf.Factory
{
    /// <summary>
    /// cf_log 工厂类
    /// 负责对实体对象属性进行操作
    /// </summary>
    public class cf_logFactory
    {
        /// <summary>
        /// 设置单个实体对象的其他数据属性
        /// </summary>
        /// <param name="m">实体对象</param>
        public static void SetOtherMData(cf.Model.cf_logModel m)
        {
            if (m == null)
            {
                return;
            }

            //m.s_contents_nohtmltag = Ssdyzleaf.StringHelper.StringHelper.RegexHtmlCode(m.contents);

            //if (m.shenbaoleibieid.HasValue)
            //{
            //    m.s_m_shenbaoleibieid = campusfootball.ConstData.cf_shenbaoleibie.GetFenleiM(m.shenbaoleibieid.Value);
            //    if (m.s_m_shenbaoleibieid == null)
            //    {
            //        m.s_m_shenbaoleibieid = new cf_shenbaoleibie_model();
            //    }
            //}

        }

        /// <summary>
        /// 设置实体对象列表的其他数据属性
        /// </summary>
        /// <param name="mlist">实体对象列表</param>
        public static void SetOtherMData(List<cf.Model.cf_logModel> mlist)
        {
            foreach (var cf_logFactoryItem in mlist)
            {
                SetOtherMData(cf_logFactoryItem);
            }
        }
    }
}
