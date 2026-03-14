using System;
using cf.BLL;

namespace cf.BLL
{
    /// <summary>
    /// BLL层辅助类，提供各表BLL实例的访问入口
    /// </summary>
    public class BLLsHelper
    {

        #region SqlDataBase
        //public static SqlDataBase Get_SqlDataBase()
        //{
        //    return new SqlDataBase("SQLConnString", false);
        //}
        #endregion

        public static cf.BLL.cf_logBLL cf_logBLL()
        {
            return new cf_logBLL();
        }

        public static cf.BLL.order_detailsBLL order_detailsBLL()
        {
            return new order_detailsBLL();
        }

        public static cf.BLL.product_imagesBLL product_imagesBLL()
        {
            return new product_imagesBLL();
        }

        public static cf.BLL.cart_attributesBLL cart_attributesBLL()
        {
            return new cart_attributesBLL();
        }

        public static cf.BLL.order_detail_attributesBLL order_detail_attributesBLL()
        {
            return new order_detail_attributesBLL();
        }

        public static cf.BLL.app_versionBLL app_versionBLL()
        {
            return new app_versionBLL();
        }

        public static cf.BLL.categoriesBLL categoriesBLL()
        {
            return new categoriesBLL();
        }

        public static cf.BLL.productsBLL productsBLL()
        {
            return new productsBLL();
        }

        public static cf.BLL.attributesBLL attributesBLL()
        {
            return new attributesBLL();
        }

        public static cf.BLL.attribute_valuesBLL attribute_valuesBLL()
        {
            return new attribute_valuesBLL();
        }

        public static cf.BLL.product_attributesBLL product_attributesBLL()
        {
            return new product_attributesBLL();
        }

        public static cf.BLL.cartBLL cartBLL()
        {
            return new cartBLL();
        }

        public static cf.BLL.ordersBLL ordersBLL()
        {
            return new ordersBLL();
        }

    }
}
