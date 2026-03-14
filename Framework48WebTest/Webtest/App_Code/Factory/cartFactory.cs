using System;
using System.Collections.Generic;

namespace cf.Factory
{
    /// <summary>
    /// cart 工厂类
    /// 负责对实体对象属性进行操作
    /// </summary>
    public class cartFactory
    {
        /// <summary>
        /// 设置单个实体对象的其他数据属性
        /// </summary>
        /// <param name="m">实体对象</param>
        public static void SetOtherMData(cf.Model.cartModel m)
        {
            if (m == null)
            {
                return;
            }

            // 设置产品对象
            m.product = BLL.BLLsHelper.productsBLL().GetModel(m.product_id);
            
            // 计算小计
            decimal price = m.product != null ? m.product.price : 0;
            m.subtotal = m.quantity * price;
            
            // 设置格式化的创建时间
            if (m.created_at.HasValue)
            {
                m.formatted_created_at = m.created_at.Value.ToString("yyyy-MM-dd HH:mm");
            }
            else
            {
                m.formatted_created_at = "";
            }
            
            // 设置格式化的更新时间
            if (m.updated_at.HasValue)
            {
                m.formatted_updated_at = m.updated_at.Value.ToString("yyyy-MM-dd HH:mm");
            }
            else
            {
                m.formatted_updated_at = "";
            }
        }

        /// <summary>
        /// 设置实体对象列表的其他数据属性
        /// </summary>
        /// <param name="mlist">实体对象列表</param>
        public static void SetOtherMData(List<cf.Model.cartModel> mlist)
        {
            foreach (var cartFactoryItem in mlist)
            {
                SetOtherMData(cartFactoryItem);
            }
        }
    }
}
