using System;
using System.Collections.Generic;

namespace cf.Factory
{
    /// <summary>
    /// order_detail_attributes 工厂类
    /// 负责对实体对象属性进行操作
    /// </summary>
    public class order_detail_attributesFactory
    {
        /// <summary>
        /// 设置单个实体对象的其他数据属性
        /// </summary>
        /// <param name="m">实体对象</param>
        public static void SetOtherMData(cf.Model.order_detail_attributesModel m)
        {
            if (m == null)
            {
                return;
            }

            // 设置属性对象
            m.attribute = BLL.BLLsHelper.attributesBLL().GetModel(m.attribute_id);
            
            // 设置属性值对象
            m.attribute_value = BLL.BLLsHelper.attribute_valuesBLL().GetModel(m.attribute_value_id);
            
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
        public static void SetOtherMData(List<cf.Model.order_detail_attributesModel> mlist)
        {
            foreach (var order_detail_attributesFactoryItem in mlist)
            {
                SetOtherMData(order_detail_attributesFactoryItem);
            }
        }
    }
}
