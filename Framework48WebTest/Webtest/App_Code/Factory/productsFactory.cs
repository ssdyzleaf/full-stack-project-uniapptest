using System;
using System.Collections.Generic;

namespace cf.Factory
{
    /// <summary>
    /// products 工厂类
    /// 负责对实体对象属性进行操作
    /// </summary>
    public class productsFactory
    {
        /// <summary>
        /// 设置单个实体对象的其他数据属性
        /// </summary>
        /// <param name="m">实体对象</param>
        public static void SetOtherMData(cf.Model.productsModel m)
        {
            if (m == null)
            {
                return;
            }

            // 设置分类对象
            m.category = BLL.BLLsHelper.categoriesBLL().GetModel(m.category_id);
            
            // 设置状态文本
            m.is_active_text = m.is_active.HasValue && m.is_active.Value ? "上架" : "下架";
            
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
        public static void SetOtherMData(List<cf.Model.productsModel> mlist)
        {
            foreach (var productsFactoryItem in mlist)
            {
                SetOtherMData(productsFactoryItem);
            }
        }
    }
}
