using System;
using System.Collections.Generic;

namespace cf.Factory
{
    /// <summary>
    /// orders 工厂类
    /// 负责对实体对象属性进行操作
    /// </summary>
    public class ordersFactory
    {
        /// <summary>
        /// 设置单个实体对象的其他数据属性
        /// </summary>
        /// <param name="m">实体对象</param>
        public static void SetOtherMData(cf.Model.ordersModel m)
        {
            if (m == null)
            {
                return;
            }

            // 设置状态文本
            switch (m.status)
            {
                case 0:
                    m.status_text = "待支付";
                    break;
                case 1:
                    m.status_text = "已支付";
                    break;
                case 2:
                    m.status_text = "已发货";
                    break;
                case 3:
                    m.status_text = "已完成";
                    break;
                case 4:
                    m.status_text = "已取消";
                    break;
                default:
                    m.status_text = "未知";
                    break;
            }
            
            // 设置支付方式文本
            if (m.payment_method.HasValue)
            {
                switch (m.payment_method.Value)
                {
                    case 0:
                        m.payment_method_text = "微信支付";
                        break;
                    case 1:
                        m.payment_method_text = "支付宝";
                        break;
                    case 2:
                        m.payment_method_text = "银行卡";
                        break;
                    default:
                        m.payment_method_text = "未知";
                        break;
                }
            }
            else
            {
                m.payment_method_text = "未支付";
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
            
            // 设置按钮禁用状态
            m.shipped_disabled = m.status != 1 ? "disabled" : "";
            m.completed_disabled = m.status != 2 ? "disabled" : "";
            m.cancelled_disabled = m.status != 0 ? "disabled" : "";
            
            // 获取订单详情列表
            m.order_details = BLL.BLLsHelper.order_detailsBLL().GetList("order_id = " + m.id, "id desc");
            
            // 为订单详情的扩展属性赋值
            order_detailsFactory.SetOtherMData(m.order_details);
        }

        /// <summary>
        /// 设置实体对象列表的其他数据属性
        /// </summary>
        /// <param name="mlist">实体对象列表</param>
        public static void SetOtherMData(List<cf.Model.ordersModel> mlist)
        {
            foreach (var ordersFactoryItem in mlist)
            {
                SetOtherMData(ordersFactoryItem);
            }
        }
    }
}
