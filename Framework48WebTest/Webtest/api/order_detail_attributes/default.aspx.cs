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
/// 订单详情属性关联管理API接口类
/// 提供订单详情属性关联相关的增删改查操作接口
/// 采用WebMethod方式，每个功能独立接口
/// </summary>
public partial class api_order_detail_attributes_default : System.Web.UI.Page
{
    protected void Page_Load(object sender, EventArgs e)
    {
        if (!IsPostBack)
        {
        }
    }

    /// <summary>
    /// 获取订单详情属性关联列表（支持分页和条件查询）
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
                    if (searchm["order_detail_id"] != null && !string.IsNullOrEmpty(searchm["order_detail_id"].ToString()))
                    {
                        sqlwhere.Append(" and order_detail_id=" + searchm["order_detail_id"].ToString());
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
                    int total = BLLsHelper.order_detail_attributesBLL().GetCount(sqlwhere.ToString());
                    WriteResponseHelper.WriteResponse(context, new { success = true, total = total });
                    return;

                case "top":
                    int top = 10;
                    if (jsonData["top"] != null)
                    {
                        top = jsonData["top"].ToObject<int>();
                    }
                    var topList = BLLsHelper.order_detail_attributesBLL().GetList(top, sqlwhere.ToString(), orderby);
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
                    var list = BLLsHelper.order_detail_attributesBLL().GetListByPage(pageSize, currentPage, sqlwhere.ToString(), orderby);
                    int fenyeTotal = BLLsHelper.order_detail_attributesBLL().GetCount(sqlwhere.ToString());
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
    /// 根据ID获取单个订单详情属性关联详情
    /// </summary>
    [WebMethod]
    public static void GetOrderDetailAttribute()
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
            var orderDetailAttribute = BLLsHelper.order_detail_attributesBLL().GetModel(id);

            if (orderDetailAttribute != null)
            {
                WriteResponseHelper.WriteResponse(context, new { success = true, data = orderDetailAttribute });
            }
            else
            {
                result.success = false;
                result.message = "订单详情属性关联不存在";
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
    /// 根据订单详情ID获取属性关联列�?    /// </summary>
    [WebMethod]
    public static void GetByOrderDetailId()
    {
        var result = new AjResult();
        var context = RequestHelper.GetContext(result);
        if (context == null) return;

        try
        {
            string requestBody = RequestHelper.GetRequestBody(context, result);
            JObject jsonData = RequestHelper.ParseRequestBody(requestBody, result, context);

            int orderDetailId = 0;
            if (jsonData["order_detail_id"] != null)
            {
                orderDetailId = jsonData["order_detail_id"].ToObject<int>();
            }
            var list = BLLsHelper.order_detail_attributesBLL().GetList("order_detail_id = " + orderDetailId, "id desc");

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
    /// 新增订单详情属性关联
    /// </summary>
    [WebMethod]
    public static void AddOrderDetailAttribute()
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

            var orderDetailAttribute = new Model.order_detail_attributesModel();
            orderDetailAttribute.order_detail_id = data["order_detail_id"].ToObject<int>();
            orderDetailAttribute.attribute_id = data["attribute_id"].ToObject<int>();
            orderDetailAttribute.attribute_value_id = 0;
            if (data["attribute_value_id"] != null)
            {
                orderDetailAttribute.attribute_value_id = data["attribute_value_id"].ToObject<int>();
            }
            orderDetailAttribute.created_at = DateTime.Now;

            int newId = BLLsHelper.order_detail_attributesBLL().Add(orderDetailAttribute);

            if (newId > 0)
            {
                WriteResponseHelper.WriteResponse(context, new { success = true, message = "订单详情属性关联新增成功", id = newId });
            }
            else
            {
                result.success = false;
                result.message = "订单详情属性关联新增失�?;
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
    /// 修改订单详情属性关联
    /// </summary>
    [WebMethod]
    public static void UpdateOrderDetailAttribute()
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
                result.message = "订单详情属性关联ID不能为空";
                WriteResponseHelper.WriteResponse(context, result);
                return;
            }

            var orderDetailAttribute = BLLsHelper.order_detail_attributesBLL().GetModel(id);
            if (orderDetailAttribute == null)
            {
                result.success = false;
                result.message = "订单详情属性关联不存在";
                WriteResponseHelper.WriteResponse(context, result);
                return;
            }

            orderDetailAttribute.order_detail_id = data["order_detail_id"].ToObject<int>();
            orderDetailAttribute.attribute_id = data["attribute_id"].ToObject<int>();
            orderDetailAttribute.attribute_value_id = 0;
            if (data["attribute_value_id"] != null)
            {
                orderDetailAttribute.attribute_value_id = data["attribute_value_id"].ToObject<int>();
            }
            orderDetailAttribute.updated_at = DateTime.Now;

            bool success = BLLsHelper.order_detail_attributesBLL().Update(orderDetailAttribute);

            if (success)
            {
                result.success = true;
                result.message = "订单详情属性关联修改成�?;
            }
            else
            {
                result.success = false;
                result.message = "订单详情属性关联修改失�?;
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
    /// 根据ID删除订单详情属性关联
    /// </summary>
    [WebMethod]
    public static void DeleteOrderDetailAttribute()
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
            bool success = BLLsHelper.order_detail_attributesBLL().Delete(id);

            if (success)
            {
                result.success = true;
                result.message = "订单详情属性关联删除成功";
            }
            else
            {
                result.success = false;
                result.message = "订单详情属性关联删除失败";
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
    /// 批量删除订单详情属性关�?    /// </summary>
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
                result.message = "请提供要删除的订单详情属性关联ID";
                WriteResponseHelper.WriteResponse(context, result);
                return;
            }

            string[] idArray = ids.Split(',');
            foreach (string idStr in idArray)
            {
                int id;
                if (int.TryParse(idStr, out id))
                {
                    BLLsHelper.order_detail_attributesBLL().Delete(id);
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
    /// 根据订单详情ID删除所有属性关联
    /// </summary>
    [WebMethod]
    public static void DeleteByOrderDetailId()
    {
        var result = new AjResult();
        var context = RequestHelper.GetContext(result);
        if (context == null) return;

        try
        {
            string requestBody = RequestHelper.GetRequestBody(context, result);
            JObject jsonData = RequestHelper.ParseRequestBody(requestBody, result, context);

            int orderDetailId = 0;
            if (jsonData["order_detail_id"] != null)
            {
                orderDetailId = jsonData["order_detail_id"].ToObject<int>();
            }
            if (orderDetailId <= 0)
            {
                result.success = false;
                result.message = "订单详情ID不能为空";
                WriteResponseHelper.WriteResponse(context, result);
                return;
            }

            var list = BLLsHelper.order_detail_attributesBLL().GetList("order_detail_id = " + orderDetailId, "id desc");
            foreach (var item in list)
            {
                BLLsHelper.order_detail_attributesBLL().Delete(item.id);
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
