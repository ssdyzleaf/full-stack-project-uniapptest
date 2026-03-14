using System;
using System.Collections.Generic;

namespace cf.Factory
{
    /// <summary>
    /// order_details 工厂类
    /// 负责对实体对象属性进行操作
    /// </summary>
    public class order_detailsFactory
    {
        /// <summary>
        /// 设置单个实体对象的其他数据属性
        /// </summary>
        /// <param name="m">实体对象</param>
        public static void SetOtherMData(cf.Model.order_detailsModel m)
        {
            if (m == null)
            {
                return;
            }

            // 设置产品对象
            m.product = BLL.BLLsHelper.productsBLL().GetModel(m.product_id);
            
            // 设置格式化的价格
            m.formatted_price = string.Format("¥{0:F2}", m.price);
            
            // 计算小计
            m.subtotal = m.quantity * m.price;
            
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
        public static void SetOtherMData(List<cf.Model.order_detailsModel> mlist)
        {
            foreach (var order_detailsFactoryItem in mlist)
            {
                SetOtherMData(order_detailsFactoryItem);
            }
        }
    }
}
