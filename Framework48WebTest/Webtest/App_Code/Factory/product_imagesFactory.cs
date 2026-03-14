using System;
using System.Collections.Generic;

namespace cf.Factory
{
    /// <summary>
    /// product_images 工厂类
    /// 负责对实体对象属性进行操作
    /// </summary>
    public class product_imagesFactory
    {
        /// <summary>
        /// 设置单个实体对象的其他数据属性
        /// </summary>
        /// <param name="m">实体对象</param>
        public static void SetOtherMData(cf.Model.product_imagesModel m)
        {
            if (m == null)
            {
                return;
            }

            // 设置产品对象
            m.product = BLL.BLLsHelper.productsBLL().GetModel(m.product_id);
            
            // 设置是否主图文本
            m.is_main_text = m.is_main.HasValue && m.is_main.Value ? "是" : "否";
            
            // 设置格式化的创建时间
            if (m.created_at.HasValue)
            {
                m.formatted_created_at = m.created_at.Value.ToString("yyyy-MM-dd HH:mm");
            }
            else
            {
                m.formatted_created_at = "";
            }
        }

        /// <summary>
        /// 设置实体对象列表的其他数据属性
        /// </summary>
        /// <param name="mlist">实体对象列表</param>
        public static void SetOtherMData(List<cf.Model.product_imagesModel> mlist)
        {
            foreach (var product_imagesFactoryItem in mlist)
            {
                SetOtherMData(product_imagesFactoryItem);
            }
        }
    }
}
