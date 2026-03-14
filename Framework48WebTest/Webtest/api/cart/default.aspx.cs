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
/// 购物车管理API接口类
/// 提供购物车相关的增删改查操作接口
/// 采用WebMethod方式，每个功能独立接口
/// 删除购物车时会级联删除对应的购物车属性关联
/// </summary>
public partial class api_cart_default : System.Web.UI.Page
{
    protected void Page_Load(object sender, EventArgs e)
    {
        if (!IsPostBack)
        {
        }
    }

    /// <summary>
    /// 获取购物车列表（支持分页和条件查询）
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
                    if (searchm["user_id"] != null && !string.IsNullOrEmpty(searchm["user_id"].ToString()))
                    {
                        sqlwhere.Append(" and user_id=" + searchm["user_id"].ToString());
                    }
                    if (searchm["product_id"] != null && !string.IsNullOrEmpty(searchm["product_id"].ToString()))
                    {
                        sqlwhere.Append(" and product_id=" + searchm["product_id"].ToString());
                    }
                    break;
            }

            string orderby = "created_at desc, id desc";
            if (jsonData["orderby"] != null)
            {
                orderby = jsonData["orderby"].ToString();
            }

            switch (gettype)
            {
                case "count":
                    int total = BLLsHelper.cartBLL().GetCount(sqlwhere.ToString());
                    WriteResponseHelper.WriteResponse(context, new { success = true, total = total });
                    return;

                case "top":
                    int top = 10;
                    if (jsonData["top"] != null)
                    {
                        top = jsonData["top"].ToObject<int>();
                    }
                    var topList = BLLsHelper.cartBLL().GetList(top, sqlwhere.ToString(), orderby);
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
                    var list = BLLsHelper.cartBLL().GetListByPage(pageSize, currentPage, sqlwhere.ToString(), orderby);
                    int fenyeTotal = BLLsHelper.cartBLL().GetCount(sqlwhere.ToString());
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
    /// 根据ID获取单个购物车详情
    /// </summary>
    [WebMethod]
    public static void GetCart()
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
            var cart = BLLsHelper.cartBLL().GetModel(id);

            if (cart != null)
            {
                WriteResponseHelper.WriteResponse(context, new { success = true, data = cart });
            }
            else
            {
                result.success = false;
                result.message = "购物车记录不存在";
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
    /// 根据用户ID获取购物车列表
    /// </summary>
    [WebMethod]
    public static void GetByUserId()
    {
        var result = new AjResult();
        var context = RequestHelper.GetContext(result);
        if (context == null) return;

        try
        {
            string requestBody = RequestHelper.GetRequestBody(context, result);
            JObject jsonData = RequestHelper.ParseRequestBody(requestBody, result, context);

            int userId = 0;
            if (jsonData["user_id"] != null)
            {
                userId = jsonData["user_id"].ToObject<int>();
            }
            var list = BLLsHelper.cartBLL().GetList("user_id = " + userId, "id desc");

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
    /// 新增购物车
    /// </summary>
    [WebMethod]
    public static void AddCart()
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

            var cart = new Model.cartModel();
            cart.user_id = data["user_id"].ToObject<int>();
            cart.product_id = data["product_id"].ToObject<int>();
            cart.quantity = 1;
            if (data["quantity"] != null)
            {
                cart.quantity = data["quantity"].ToObject<int>();
            }
            cart.created_at = DateTime.Now;

            int newId = BLLsHelper.cartBLL().Add(cart);

            if (newId > 0)
            {
                WriteResponseHelper.WriteResponse(context, new { success = true, message = "购物车新增成功", id = newId });
            }
            else
            {
                result.success = false;
                result.message = "购物车新增失败";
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
    /// 修改购物车
    /// </summary>
    [WebMethod]
    public static void UpdateCart()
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
                result.message = "购物车ID不能为空";
                WriteResponseHelper.WriteResponse(context, result);
                return;
            }

            var cart = BLLsHelper.cartBLL().GetModel(id);
            if (cart == null)
            {
                result.success = false;
                result.message = "购物车记录不存在";
                WriteResponseHelper.WriteResponse(context, result);
                return;
            }

            if (data["quantity"] != null)
            {
                cart.quantity = data["quantity"].ToObject<int>();
            }
            cart.updated_at = DateTime.Now;

            bool success = BLLsHelper.cartBLL().Update(cart);

            if (success)
            {
                result.success = true;
                result.message = "购物车修改成功";
            }
            else
            {
                result.success = false;
                result.message = "购物车修改失败";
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
    /// 根据ID删除购物车（级联删除购物车属性关联）
    /// </summary>
    [WebMethod]
    public static void DeleteCart()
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

            // 先删除关联的购物车属性            var cartAttributes = BLLsHelper.cart_attributesBLL().GetList("cart_id = " + id, "id desc");
            foreach (var attr in cartAttributes)
            {
                BLLsHelper.cart_attributesBLL().Delete(attr.id);
            }

            // 再删除购物车
            bool success = BLLsHelper.cartBLL().Delete(id);

            if (success)
            {
                result.success = true;
                result.message = "购物车删除成功（已同步删除关联的属性）";
            }
            else
            {
                result.success = false;
                result.message = "购物车删除失败";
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
    /// 批量删除购物车（级联删除购物车属性关联）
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
                result.message = "请提供要删除的购物车ID";
                WriteResponseHelper.WriteResponse(context, result);
                return;
            }

            string[] idArray = ids.Split(',');
            foreach (string idStr in idArray)
            {
                int id;
                if (int.TryParse(idStr, out id))
                {
                    // 先删除关联的购物车属性                    var cartAttributes = BLLsHelper.cart_attributesBLL().GetModelList("cart_id = " + id);
                    foreach (var attr in cartAttributes)
                    {
                        BLLsHelper.cart_attributesBLL().Delete(attr.id);
                    }

                    // 再删除购物车
                    BLLsHelper.cartBLL().Delete(id);
                }
            }

            WriteResponseHelper.WriteResponse(context, new { success = true, message = "删除成功（已同步删除关联的属性）" });
        }
        catch (Exception ex)
        {
            result.success = false;
            result.message = ex.Message;
            WriteResponseHelper.WriteResponse(context, result);
        }
    }

    /// <summary>
    /// 根据用户ID清空购物车（级联删除购物车属性关联）
    /// </summary>
    [WebMethod]
    public static void ClearByUserId()
    {
        var result = new AjResult();
        var context = RequestHelper.GetContext(result);
        if (context == null) return;

        try
        {
            string requestBody = RequestHelper.GetRequestBody(context, result);
            JObject jsonData = RequestHelper.ParseRequestBody(requestBody, result, context);

            int userId = 0;
            if (jsonData["user_id"] != null)
            {
                userId = jsonData["user_id"].ToObject<int>();
            }
            if (userId <= 0)
            {
                result.success = false;
                result.message = "用户ID不能为空";
                WriteResponseHelper.WriteResponse(context, result);
                return;
            }

            var list = BLLsHelper.cartBLL().GetList("user_id = " + userId, "id desc");
            foreach (var item in list)
            {
                // 先删除关联的购物车属性
                var cartAttributes = BLLsHelper.cart_attributesBLL().GetList("cart_id = " + item.id, "id desc");
                foreach (var attr in cartAttributes)
                {
                    BLLsHelper.cart_attributesBLL().Delete(attr.id);
                }

                // 再删除购物车
                BLLsHelper.cartBLL().Delete(item.id);
            }

            WriteResponseHelper.WriteResponse(context, new { success = true, message = "购物车已清空" });
        }
        catch (Exception ex)
        {
            result.success = false;
            result.message = ex.Message;
            WriteResponseHelper.WriteResponse(context, result);
        }
    }
}
