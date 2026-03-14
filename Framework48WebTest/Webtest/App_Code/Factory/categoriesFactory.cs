using System;
using System.Collections.Generic;

namespace cf.Factory
{
    /// <summary>
    /// categories 工厂类
    /// 负责对实体对象属性进行操作
    /// </summary>
    public class categoriesFactory
    {
        /// <summary>
        /// 设置单个实体对象的其他数据属性
        /// </summary>
        /// <param name="m">实体对象</param>
        public static void SetOtherMData(cf.Model.categoriesModel m)
        {
            if (m == null)
            {
                return;
            }

            // 设置父分类对象
            if (m.parent_id.HasValue && m.parent_id.Value > 0)
            {
                m.parent_category = BLL.BLLsHelper.categoriesBLL().GetModel(m.parent_id.Value);
            }
            else
            {
                m.parent_category = null;
            }
            
            // 设置格式化的创建时间
            if (m.created_at.HasValue)
            {
                m.created_at_text = m.created_at.Value.ToString("yyyy-MM-dd HH:mm");
            }
            else
            {
                m.created_at_text = "";
            }
        }

        /// <summary>
        /// 设置实体对象列表的其他数据属性
        /// </summary>
        /// <param name="mlist">实体对象列表</param>
        public static void SetOtherMData(List<cf.Model.categoriesModel> mlist)
        {
            foreach (var categoriesFactoryItem in mlist)
            {
                SetOtherMData(categoriesFactoryItem);
            }
        }
    }
}
