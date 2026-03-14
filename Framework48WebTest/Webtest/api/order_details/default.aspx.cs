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
/// 订单详情管理API接口类
/// 提供订单详情相关的增删改查操作接口
/// 采用WebMethod方式，每个功能独立接口
/// </summary>
public partial class api_order_details_default : System.Web.UI.Page
{
    /// <summary>
    /// 页面加载事件处理
    /// 非PostBack时处理API请求
    /// </summary>
    protected void Page_Load(object sender, EventArgs e)
    {
        if (!IsPostBack)
        {
        }
    }

    /// <summary>
    /// 获取订单详情列表（支持分页和条件查询）
    /// </summary>
    /// <remarks>
    /// 请求参数（JSON）：
    /// {
    ///   "gettype": "fenyelist", // 可选值：fenyelist(分页列表), count(总数), top(前N条)
    ///   "pageSize": 10, // 每页记录数
    ///   "currentPage": 1, // 当前页码
    ///   "top": 10, // 当gettype为"top"时有效，指定返回前N条记录
    ///   "orderby": "id desc", // 排序方式
    ///   "where": {
    ///     "wheretype": "default",
    ///     "id": 1, // 订单详情ID
    ///     "order_id": 1, // 订单ID
    ///     "product_id": 1 // 产品ID
    ///   }
    /// }
    /// </remarks>
    [WebMethod]
    public static void GetList()
    {
        var result = new AjResult();
        var context = RequestHelper.GetContext(result);
        if (context == null)
        {
            return;
        }

        try
        {
            string requestBody = RequestHelper.GetRequestBody(context, result);
            JObject jsonData = RequestHelper.ParseRequestBody(requestBody, result, context);

            string gettype = "fenyelist";
            if (jsonData["gettype"] != null)
            {
                gettype = jsonData["gettype"].ToString();
            }

            #region where 条件
            JObject searchm = new JObject();
            if (jsonData["where"] != null)
            {
                searchm = jsonData["where"] as JObject;
            }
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
                        sqlwhere.Append(" and id=");
                        sqlwhere.Append(searchm["id"].ToString());
                    }
                    if (searchm["order_id"] != null && !string.IsNullOrEmpty(searchm["order_id"].ToString()))
                    {
                        sqlwhere.Append(" and order_id=");
                        sqlwhere.Append(searchm["order_id"].ToString());
                    }
                    if (searchm["product_id"] != null && !string.IsNullOrEmpty(searchm["product_id"].ToString()))
                    {
                        sqlwhere.Append(" and product_id=");
                        sqlwhere.Append(searchm["product_id"].ToString());
                    }
                    break;
            }
            #endregion

            string orderby = "id desc";
            if (jsonData["orderby"] != null)
            {
                orderby = jsonData["orderby"].ToString();
            }

            switch (gettype)
            {
                case "count":
                    int total = BLLsHelper.order_detailsBLL().GetCount(sqlwhere.ToString());
                    var countResponse = new { success = true, total = total };
                    WriteResponseHelper.WriteResponse(context, countResponse);
                    return;

                case "top":
                    int top = 10;
                    if (jsonData["top"] != null)
                    {
                        top = jsonData["top"].ToObject<int>();
                    }
                    var topList = BLLsHelper.order_detailsBLL().GetList(top, sqlwhere.ToString(), orderby);
                    cf.Factory.order_detailsFactory.SetOtherMData(topList);
                    var topResponse = new { success = true, data = topList };
                    WriteResponseHelper.WriteResponse(context, topResponse);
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
                    var list = BLLsHelper.order_detailsBLL().GetListByPage(pageSize, currentPage, sqlwhere.ToString(), orderby);
                    int fenyeTotal = BLLsHelper.order_detailsBLL().GetCount(sqlwhere.ToString());
                    cf.Factory.order_detailsFactory.SetOtherMData(list);
                    var fenyeResponse = new { success = true, data = list, total = fenyeTotal };
                    WriteResponseHelper.WriteResponse(context, fenyeResponse);
                    return;

                default:
                    var defaultResponse = new { success = true, data = new List<object>() };
                    WriteResponseHelper.WriteResponse(context, defaultResponse);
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
    /// 根据订单详情ID获取单个订单详情
    /// </summary>
    /// <remarks>
    /// 请求参数（JSON）：
    /// {
    ///   "id": 订单详情ID
    /// }
    /// </remarks>
    [WebMethod]
    public static void GetOrderDetail()
    {
        var result = new AjResult();
        var context = RequestHelper.GetContext(result);
        if (context == null)
        {
            return;
        }

        try
        {
            string requestBody = RequestHelper.GetRequestBody(context, result);
            JObject jsonData = RequestHelper.ParseRequestBody(requestBody, result, context);

            int id = 0;
            if (jsonData["id"] != null)
            {
                id = jsonData["id"].ToObject<int>();
            }
            var orderDetail = BLLsHelper.order_detailsBLL().GetModel(id);

            if (orderDetail != null)
            {
                cf.Factory.order_detailsFactory.SetOtherMData(orderDetail);
                var responseData = new { success = true, data = orderDetail };
                WriteResponseHelper.WriteResponse(context, responseData);
            }
            else
            {
                result.success = false;
                result.message = "订单详情不存在";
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
    /// 根据订单ID获取订单详情列表
    /// </summary>
    /// <remarks>
    /// 请求参数（JSON）：
    /// {
    ///   "order_id": 订单ID
    /// }
    /// </remarks>
    [WebMethod]
    public static void GetByOrderId()
    {
        var result = new AjResult();
        var context = RequestHelper.GetContext(result);
        if (context == null)
        {
            return;
        }

        try
        {
            string requestBody = RequestHelper.GetRequestBody(context, result);
            JObject jsonData = RequestHelper.ParseRequestBody(requestBody, result, context);

            int orderId = 0;
            if (jsonData["order_id"] != null)
            {
                orderId = jsonData["order_id"].ToObject<int>();
            }
            var list = BLLsHelper.order_detailsBLL().GetList("order_id = " + orderId, "id desc");
            cf.Factory.order_detailsFactory.SetOtherMData(list);

            var responseData = new { success = true, data = list };
            WriteResponseHelper.WriteResponse(context, responseData);
        }
        catch (Exception ex)
        {
            result.success = false;
            result.message = ex.Message;
            WriteResponseHelper.WriteResponse(context, result);
        }
    }

    /// <summary>
    /// 新增订单详情
    /// </summary>
    /// <remarks>
    /// 请求参数（JSON）：
    /// {
    ///   "data": {
    ///     "order_id": 1,
    ///     "product_id": 1,
    ///     "quantity": 2,
    ///     "price": 99.99
    ///   }
    /// }
    /// </remarks>
    [WebMethod]
    public static void AddOrderDetail()
    {
        var result = new AjResult();
        var context = RequestHelper.GetContext(result);
        if (context == null)
        {
            return;
        }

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

            var orderDetail = new Model.order_detailsModel();
            orderDetail.order_id = data["order_id"].ToObject<int>();
            orderDetail.product_id = data["product_id"].ToObject<int>();
            orderDetail.quantity = data["quantity"].ToObject<int>();
            orderDetail.price = data["price"].ToObject<decimal>();
            orderDetail.created_at = DateTime.Now;

            int newId = BLLsHelper.order_detailsBLL().Add(orderDetail);
            bool success = newId > 0;

            if (success)
            {
                var responseData = new { success = true, message = "订单详情新增成功", id = newId };
                WriteResponseHelper.WriteResponse(context, responseData);
            }
            else
            {
                result.success = false;
                result.message = "订单详情新增失败";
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
    /// 修改订单详情
    /// </summary>
    /// <remarks>
    /// 请求参数（JSON）：
    /// {
    ///   "data": {
    ///     "id": 1,
    ///     "order_id": 1,
    ///     "product_id": 1,
    ///     "quantity": 2,
    ///     "price": 99.99
    ///   }
    /// }
    /// </remarks>
    [WebMethod]
    public static void UpdateOrderDetail()
    {
        var result = new AjResult();
        var context = RequestHelper.GetContext(result);
        if (context == null)
        {
            return;
        }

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
                result.message = "订单详情ID不能为空";
                WriteResponseHelper.WriteResponse(context, result);
                return;
            }

            var orderDetail = BLLsHelper.order_detailsBLL().GetModel(id);
            if (orderDetail == null)
            {
                result.success = false;
                result.message = "订单详情不存在";
                WriteResponseHelper.WriteResponse(context, result);
                return;
            }

            orderDetail.order_id = data["order_id"].ToObject<int>();
            orderDetail.product_id = data["product_id"].ToObject<int>();
            orderDetail.quantity = data["quantity"].ToObject<int>();
            orderDetail.price = data["price"].ToObject<decimal>();

            bool success = BLLsHelper.order_detailsBLL().Update(orderDetail);

            if (success)
            {
                result.success = true;
                result.message = "订单详情修改成功";
            }
            else
            {
                result.success = false;
                result.message = "订单详情修改失败";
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
    /// 根据ID删除订单详情
    /// </summary>
    /// <remarks>
    /// 请求参数（JSON）：
    /// {
    ///   "id": 订单详情ID
    /// }
    /// </remarks>
    [WebMethod]
    public static void DeleteOrderDetail()
    {
        var result = new AjResult();
        var context = RequestHelper.GetContext(result);
        if (context == null)
        {
            return;
        }

        try
        {
            string requestBody = RequestHelper.GetRequestBody(context, result);
            JObject jsonData = RequestHelper.ParseRequestBody(requestBody, result, context);

            int id = 0;
            if (jsonData["id"] != null)
            {
                id = jsonData["id"].ToObject<int>();
            }
            bool success = BLLsHelper.order_detailsBLL().Delete(id);

            if (success)
            {
                result.success = true;
                result.message = "订单详情删除成功";
            }
            else
            {
                result.success = false;
                result.message = "订单详情删除失败";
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
    /// 批量删除订单详情
    /// </summary>
    /// <remarks>
    /// 请求参数（JSON）：
    /// {
    ///   "ids": "1,2,3" // 订单详情ID，多个ID用逗号分隔
    /// }
    /// </remarks>
    [WebMethod]
    public static void DeleteBatch()
    {
        var result = new AjResult();
        var context = RequestHelper.GetContext(result);
        if (context == null)
        {
            return;
        }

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
                result.message = "请提供要删除的订单详情ID";
                WriteResponseHelper.WriteResponse(context, result);
                return;
            }

            string[] idArray = ids.Split(',');
            foreach (string idStr in idArray)
            {
                int id;
                if (int.TryParse(idStr, out id))
                {
                    BLLsHelper.order_detailsBLL().Delete(id);
                }
            }

            var responseData = new { success = true, message = "删除成功" };
            WriteResponseHelper.WriteResponse(context, responseData);
        }
        catch (Exception ex)
        {
            result.success = false;
            result.message = ex.Message;
            WriteResponseHelper.WriteResponse(context, result);
        }
    }
}
