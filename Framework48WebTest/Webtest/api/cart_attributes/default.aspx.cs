using System;
using System.Collections.Generic;
using System.Text;
using System.Web;
using System.Web.Services;
using Newtonsoft.Json.Linq;
using SsdyzCCL.AjResult;
using cf.BLL;
using cf.Model;
using cf.Factory;
using xiaochengxu.Helpers;

/// <summary>
/// 购物车属性关联管理API接口类
/// 提供购物车属性关联相关的增删改查操作接口
/// 采用WebMethod方式，每个功能独立接口
/// </summary>
public partial class api_cart_attributes_default : System.Web.UI.Page
{
    protected void Page_Load(object sender, EventArgs e)
    {
        if (!IsPostBack)
        {
        }
    }

    /// <summary>
    /// 获取购物车属性关联列表（支持分页和条件查询）
    /// </summary>
    [WebMethod]
    public static void GetList()
    {
        var result = new AjResult();
        var context = RequestHelper.GetContext(result);
        if (context == null) return;

        try
        {
            string requestBody = RequestHelper.GetRequestBody(context, result);
            JObject jsonData = RequestHelper.ParseRequestBody(requestBody, result, context);

            string gettype = "fenyelist";
            if (jsonData["gettype"] != null)
            {
                gettype = jsonData["gettype"].ToString();
            }

            JObject searchm = jsonData["where"] as JObject ?? new JObject();
            string wheretype = "default";
            if (searchm["wheretype"] != null)
            {
                wheretype = searchm["wheretype"].ToString();
            }
            var sqlwhere = new StringBuilder("1=1");

            switch (wheretype)
            {
                case "default":
                    if (searchm["id"] != null && !string.IsNullOrEmpty(searchm["id"].ToString()))
                    {
                        sqlwhere.Append(" and id=" + searchm["id"].ToString());
                    }
                    if (searchm["cart_id"] != null && !string.IsNullOrEmpty(searchm["cart_id"].ToString()))
                    {
                        sqlwhere.Append(" and cart_id=" + searchm["cart_id"].ToString());
                    }
                    if (searchm["attribute_id"] != null && !string.IsNullOrEmpty(searchm["attribute_id"].ToString()))
                    {
                        sqlwhere.Append(" and attribute_id=" + searchm["attribute_id"].ToString());
                    }
                    if (searchm["attribute_value_id"] != null && !string.IsNullOrEmpty(searchm["attribute_value_id"].ToString()))
                    {
                        sqlwhere.Append(" and attribute_value_id=" + searchm["attribute_value_id"].ToString());
                    }
                    break;
            }

            string orderby = "id desc";
            if (jsonData["orderby"] != null)
            {
                orderby = jsonData["orderby"].ToString();
            }

            switch (gettype)
            {
                case "count":
                    int total = BLLsHelper.cart_attributesBLL().GetCount(sqlwhere.ToString());
                    WriteResponseHelper.WriteResponse(context, new { success = true, total = total });
                    return;

                case "top":
                    int top = 10;
                    if (jsonData["top"] != null)
                    {
                        top = jsonData["top"].ToObject<int>();
                    }
                    var topList = BLLsHelper.cart_attributesBLL().GetList(top, sqlwhere.ToString(), orderby);
                    WriteResponseHelper.WriteResponse(context, new { success = true, data = topList });
                    return;

                case "fenyelist":
                    int currentPage = 1;
                    if (jsonData["currentPage"] != null)
                    {
                        currentPage = jsonData["currentPage"].ToObject<int>();
                    }
                    int pageSize = 10;
                    if (jsonData["pageSize"] != null)
                    {
                        pageSize = jsonData["pageSize"].ToObject<int>();
                    }
                    var list = BLLsHelper.cart_attributesBLL().GetListByPage(pageSize, currentPage, sqlwhere.ToString(), orderby);
                    int fenyeTotal = BLLsHelper.cart_attributesBLL().GetCount(sqlwhere.ToString());
                    WriteResponseHelper.WriteResponse(context, new { success = true, data = list, total = fenyeTotal });
                    return;

                default:
                    WriteResponseHelper.WriteResponse(context, new { success = true, data = new List<object>() });
                    return;
            }
        }
        catch (Exception ex)
        {
            result.success = false;
            result.message = ex.Message;
            WriteResponseHelper.WriteResponse(context, result);
        }
    }

    /// <summary>
    /// 根据ID获取单个购物车属性关联详�?    /// </summary>
    [WebMethod]
    public static void GetCartAttribute()
    {
        var result = new AjResult();
        var context = RequestHelper.GetContext(result);
        if (context == null) return;

        try
        {
            string requestBody = RequestHelper.GetRequestBody(context, result);
            JObject jsonData = RequestHelper.ParseRequestBody(requestBody, result, context);

            int id = 0;
            if (jsonData["id"] != null)
            {
                id = jsonData["id"].ToObject<int>();
            }
            var cartAttribute = BLLsHelper.cart_attributesBLL().GetModel(id);

            if (cartAttribute != null)
            {
                WriteResponseHelper.WriteResponse(context, new { success = true, data = cartAttribute });
            }
            else
            {
                result.success = false;
                result.message = "购物车属性关联不存在";
                WriteResponseHelper.WriteResponse(context, result);
            }
        }
        catch (Exception ex)
        {
            result.success = false;
            result.message = ex.Message;
            WriteResponseHelper.WriteResponse(context, result);
        }
    }

    /// <summary>
    /// 根据购物车ID获取属性关联列�?    /// </summary>
    [WebMethod]
    public static void GetByCartId()
    {
        var result = new AjResult();
        var context = RequestHelper.GetContext(result);
        if (context == null) return;

        try
        {
            string requestBody = RequestHelper.GetRequestBody(context, result);
            JObject jsonData = RequestHelper.ParseRequestBody(requestBody, result, context);

            int cartId = 0;
            if (jsonData["cart_id"] != null)
            {
                cartId = jsonData["cart_id"].ToObject<int>();
            }
            var list = BLLsHelper.cart_attributesBLL().GetList("cart_id = " + cartId, "id desc");

            WriteResponseHelper.WriteResponse(context, new { success = true, data = list });
        }
        catch (Exception ex)
        {
            result.success = false;
            result.message = ex.Message;
            WriteResponseHelper.WriteResponse(context, result);
        }
    }

    /// <summary>
    /// 新增购物车属性关联
    /// </summary>
    [WebMethod]
    public static void AddCartAttribute()
    {
        var result = new AjResult();
        var context = RequestHelper.GetContext(result);
        if (context == null) return;

        try
        {
            string requestBody = RequestHelper.GetRequestBody(context, result);
            JObject jsonData = RequestHelper.ParseRequestBody(requestBody, result, context);

            JObject data = jsonData["data"] as JObject;
            if (data == null)
            {
                result.success = false;
                result.message = "数据参数为空";
                WriteResponseHelper.WriteResponse(context, result);
                return;
            }

            var cartAttribute = new Model.cart_attributesModel();
            cartAttribute.cart_id = data["cart_id"].ToObject<int>();
            cartAttribute.attribute_id = data["attribute_id"].ToObject<int>();
            cartAttribute.attribute_value_id = 0;
            if (data["attribute_value_id"] != null)
            {
                cartAttribute.attribute_value_id = data["attribute_value_id"].ToObject<int>();
            }
            cartAttribute.created_at = DateTime.Now;

            int newId = BLLsHelper.cart_attributesBLL().Add(cartAttribute);

            if (newId > 0)
            {
                WriteResponseHelper.WriteResponse(context, new { success = true, message = "购物车属性关联新增成功", id = newId });
            }
            else
            {
                result.success = false;
                result.message = "购物车属性关联新增失败";
                WriteResponseHelper.WriteResponse(context, result);
            }
        }
        catch (Exception ex)
        {
            result.success = false;
            result.message = ex.Message;
            WriteResponseHelper.WriteResponse(context, result);
        }
    }

    /// <summary>
    /// 修改购物车属性关联
    /// </summary>
    [WebMethod]
    public static void UpdateCartAttribute()
    {
        var result = new AjResult();
        var context = RequestHelper.GetContext(result);
        if (context == null) return;

        try
        {
            string requestBody = RequestHelper.GetRequestBody(context, result);
            JObject jsonData = RequestHelper.ParseRequestBody(requestBody, result, context);

            JObject data = jsonData["data"] as JObject;
            if (data == null)
            {
                result.success = false;
                result.message = "数据参数为空";
                WriteResponseHelper.WriteResponse(context, result);
                return;
            }

            int id = 0;
            if (data["id"] != null)
            {
                id = data["id"].ToObject<int>();
            }
            if (id <= 0)
            {
                result.success = false;
                result.message = "购物车属性关联ID不能为空";
                WriteResponseHelper.WriteResponse(context, result);
                return;
            }

            var cartAttribute = BLLsHelper.cart_attributesBLL().GetModel(id);
            if (cartAttribute == null)
            {
                result.success = false;
                result.message = "购物车属性关联不存在";
                WriteResponseHelper.WriteResponse(context, result);
                return;
            }

            cartAttribute.cart_id = data["cart_id"].ToObject<int>();
            cartAttribute.attribute_id = data["attribute_id"].ToObject<int>();
            cartAttribute.attribute_value_id = 0;
            if (data["attribute_value_id"] != null)
            {
                cartAttribute.attribute_value_id = data["attribute_value_id"].ToObject<int>();
            }
            cartAttribute.updated_at = DateTime.Now;

            bool success = BLLsHelper.cart_attributesBLL().Update(cartAttribute);

            if (success)
            {
                result.success = true;
                result.message = "购物车属性关联修改成�?;
            }
            else
            {
                result.success = false;
                result.message = "购物车属性关联修改失败";
            }

            WriteResponseHelper.WriteResponse(context, result);
        }
        catch (Exception ex)
        {
            result.success = false;
            result.message = ex.Message;
            WriteResponseHelper.WriteResponse(context, result);
        }
    }

    /// <summary>
    /// 根据ID删除购物车属性关联
    /// </summary>
    [WebMethod]
    public static void DeleteCartAttribute()
    {
        var result = new AjResult();
        var context = RequestHelper.GetContext(result);
        if (context == null) return;

        try
        {
            string requestBody = RequestHelper.GetRequestBody(context, result);
            JObject jsonData = RequestHelper.ParseRequestBody(requestBody, result, context);

            int id = 0;
            if (jsonData["id"] != null)
            {
                id = jsonData["id"].ToObject<int>();
            }
            bool success = BLLsHelper.cart_attributesBLL().Delete(id);

            if (success)
            {
                result.success = true;
                result.message = "购物车属性关联删除成功";
            }
            else
            {
                result.success = false;
                result.message = "购物车属性关联删除失败";
            }

            WriteResponseHelper.WriteResponse(context, result);
        }
        catch (Exception ex)
        {
            result.success = false;
            result.message = ex.Message;
            WriteResponseHelper.WriteResponse(context, result);
        }
    }

    /// <summary>
    /// 批量删除购物车属性关联
    /// </summary>
    [WebMethod]
    public static void DeleteBatch()
    {
        var result = new AjResult();
        var context = RequestHelper.GetContext(result);
        if (context == null) return;

        try
        {
            string requestBody = RequestHelper.GetRequestBody(context, result);
            JObject jsonData = RequestHelper.ParseRequestBody(requestBody, result, context);

            string ids = "";
            if (jsonData["ids"] != null)
            {
                ids = jsonData["ids"].ToString();
            }
            
            if (string.IsNullOrEmpty(ids))
            {
                result.success = false;
                result.message = "请提供要删除的购物车属性关联ID";
                WriteResponseHelper.WriteResponse(context, result);
                return;
            }

            string[] idArray = ids.Split(',');
            foreach (string idStr in idArray)
            {
                int id;
                if (int.TryParse(idStr, out id))
                {
                    BLLsHelper.cart_attributesBLL().Delete(id);
                }
            }

            WriteResponseHelper.WriteResponse(context, new { success = true, message = "删除成功" });
        }
        catch (Exception ex)
        {
            result.success = false;
            result.message = ex.Message;
            WriteResponseHelper.WriteResponse(context, result);
        }
    }

    /// <summary>
    /// 根据购物车ID删除所有属性关联
    /// </summary>
    [WebMethod]
    public static void DeleteByCartId()
    {
        var result = new AjResult();
        var context = RequestHelper.GetContext(result);
        if (context == null) return;

        try
        {
            string requestBody = RequestHelper.GetRequestBody(context, result);
            JObject jsonData = RequestHelper.ParseRequestBody(requestBody, result, context);

            int cartId = 0;
            if (jsonData["cart_id"] != null)
            {
                cartId = jsonData["cart_id"].ToObject<int>();
            }
            if (cartId <= 0)
            {
                result.success = false;
                result.message = "购物车ID不能为空";
                WriteResponseHelper.WriteResponse(context, result);
                return;
            }

            var list = BLLsHelper.cart_attributesBLL().GetList("cart_id = " + cartId, "id desc");
            foreach (var item in list)
            {
                BLLsHelper.cart_attributesBLL().Delete(item.id);
            }

            WriteResponseHelper.WriteResponse(context, new { success = true, message = "删除成功" });
        }
        catch (Exception ex)
        {
            result.success = false;
            result.message = ex.Message;
            WriteResponseHelper.WriteResponse(context, result);
        }
    }
}
