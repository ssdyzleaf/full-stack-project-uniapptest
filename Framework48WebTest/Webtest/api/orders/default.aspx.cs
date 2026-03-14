using System;
using System.Collections.Generic;
using System.Text;
using System.Web;
using System.Web.Services;
using Newtonsoft.Json;
using Newtonsoft.Json.Linq;
using SsdyzCCL.AjResult;
using cf.BLL;
using cf.Model;
using cf.Factory;
using xiaochengxu.Helpers;

/// <summary>
/// 订单管理API接口类
/// 提供订单相关的增删改查操作接口
/// 采用WebMethod方式，每个功能独立接口
/// </summary>
public partial class api_orders_default : System.Web.UI.Page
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
    /// 获取订单列表（支持分页和条件查询）
    /// </summary>
    /// <remarks>
    /// 请求参数（JSON）：
    /// {
    ///   "gettype": "fenyelist", // 可选值：fenyelist(分页列表), count(总数), top(前N条)
    ///   "pageSize": 10, // 每页记录数
    ///   "currentPage": 1, // 当前页码
    ///   "top": 10, // 当gettype为"top"时有效，指定返回前N条记录
    ///   "orderby": "created_at desc", // 排序方式，默认为"created_at desc"
    ///   "where": {
    ///     "wheretype": "default",
    ///     "id": 1, // 订单ID
    ///     "order_no": "订单号", // 订单号
    ///     "user_id": 1, // 用户ID
    ///     "status": 1, // 订单状态
    ///     "payment_method": 1, // 支付方式
    ///     "created_at": "2024-01-01" // 创建时间
    ///   }
    /// }
    /// 
    /// fenyelist模式返回：{ "success": true, "data": [...], "total": 100 }
    /// count模式返回：{ "success": true, "total": 100 }
    /// top模式返回：{ "success": true, "data": [...] }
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

            // 提取参数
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
                    // id 字段搜索
                    if (searchm["id"] != null && !string.IsNullOrEmpty(searchm["id"].ToString()))
                    {
                        sqlwhere.Append(" and id=");
                        sqlwhere.Append(searchm["id"].ToString());
                    }

                    // order_no 字段搜索
                    if (searchm["order_no"] != null && !string.IsNullOrEmpty(searchm["order_no"].ToString()))
                    {
                        sqlwhere.Append(" and order_no ='");
                        sqlwhere.Append(searchm["order_no"].ToString());
                        sqlwhere.Append("'");
                    }

                    // user_id 字段搜索
                    if (searchm["user_id"] != null && !string.IsNullOrEmpty(searchm["user_id"].ToString()))
                    {
                        sqlwhere.Append(" and user_id=");
                        sqlwhere.Append(searchm["user_id"].ToString());
                    }

                    // status 字段搜索
                    if (searchm["status"] != null && !string.IsNullOrEmpty(searchm["status"].ToString()))
                    {
                        sqlwhere.Append(" and status=");
                        sqlwhere.Append(searchm["status"].ToString());
                    }

                    // payment_method 字段搜索
                    if (searchm["payment_method"] != null && !string.IsNullOrEmpty(searchm["payment_method"].ToString()))
                    {
                        sqlwhere.Append(" and payment_method=");
                        sqlwhere.Append(searchm["payment_method"].ToString());
                    }

                    // created_at 字段搜索
                    if (searchm["created_at"] != null && !string.IsNullOrEmpty(searchm["created_at"].ToString()))
                    {
                        string dateStr = searchm["created_at"].ToString();
                        DateTime searchDate;

                        // 尝试解析多种日期格式
                        string[] dateFormats = { "yyyy-MM-dd", "yyyy/MM/dd", "yyyy.MM.dd", "yyyy-MM-dd HH:mm:ss", "yyyy/MM/dd HH:mm:ss", "yyyy.MM.dd HH:mm:ss" };
                        if (DateTime.TryParseExact(dateStr, dateFormats, System.Globalization.CultureInfo.InvariantCulture, System.Globalization.DateTimeStyles.None, out searchDate))
                        {
                            // 使用SQL函数进行年月日精准查询
                            int year = searchDate.Year;
                            int month = searchDate.Month;
                            int day = searchDate.Day;
                            sqlwhere.Append(" and YEAR(created_at) = " + year + " and MONTH(created_at) = " + month + " and DAY(created_at) = " + day);
                        }
                        else if (DateTime.TryParse(dateStr, out searchDate))
                        {
                            // 如果尝试解析多种格式失败，使用默认解析
                            int year = searchDate.Year;
                            int month = searchDate.Month;
                            int day = searchDate.Day;
                            sqlwhere.Append(" and YEAR(created_at) = " + year + " and MONTH(created_at) = " + month + " and DAY(created_at) = " + day);
                        }
                        else
                        {
                            // 不是有效时间格式，返回错误
                            result.success = false;
                            result.message = "created_at参数不是有效的日期格式";
                            WriteResponseHelper.WriteResponse(context, result);
                            return;
                        }
                    }
                    break;
            }

            #endregion

            // 根据gettype返回不同的数据
            switch (gettype)
            {
                case "count":
                    // 返回总记录数
                    int total = BLLsHelper.ordersBLL().GetCount(sqlwhere.ToString());
                    var countResponse = new { success = true, total = total };
                    WriteResponseHelper.WriteResponse(context, countResponse);
                    return;

                case "top":
                    // 返回前N条记录
                    int top = 10;
                    if (jsonData["top"] != null)
                    {
                        top = jsonData["top"].ToObject<int>();
                    }
                    var topOrderby = "created_at desc";
                    if (jsonData["orderby"] != null)
                    {
                        topOrderby = jsonData["orderby"].ToString();
                    }

                    var topList = BLLsHelper.ordersBLL().GetList(top, sqlwhere.ToString(), topOrderby);
                    // 使用ordersFactory为扩展属性赋值
                    cf.Factory.ordersFactory.SetOtherMData(topList);
                    var topResponse = new { success = true, data = topList };
                    WriteResponseHelper.WriteResponse(context, topResponse);
                    return;

                case "fenyelist":
                    // 返回分页数据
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
                    var fenyeOrderby = "created_at desc";
                    if (jsonData["orderby"] != null)
                    {
                        fenyeOrderby = jsonData["orderby"].ToString();
                    }

                    var list = BLLsHelper.ordersBLL().GetListByPage(pageSize, currentPage, sqlwhere.ToString(), fenyeOrderby);
                    int fenyeTotal = BLLsHelper.ordersBLL().GetCount(sqlwhere.ToString());

                    // 使用ordersFactory为扩展属性赋值
                    cf.Factory.ordersFactory.SetOtherMData(list);

                    var fenyeResponse = new { success = true, data = list, total = fenyeTotal };
                    WriteResponseHelper.WriteResponse(context, fenyeResponse);
                    return;
                default:
                    var defaultResponse = new { success = true, data = new List<object>() };
                    WriteResponseHelper.WriteResponse(context, defaultResponse);
                    return;
            }
        }
        catch (System.Net.WebException ex)
        {
            result.success = false;
            result.message = "HTTP请求失败: " + ex.Message;
            WriteResponseHelper.WriteResponse(context, result);
        }
        catch (JsonReaderException ex)
        {
            result.success = false;
            result.message = "JSON格式错误: " + ex.Message;
            WriteResponseHelper.WriteResponse(context, result);
        }
        catch (Exception ex)
        {
            result.success = false;
            result.message = "处理请求时出错: " + ex.Message;
            WriteResponseHelper.WriteResponse(context, result);
        }
    }

    /// <summary>
    /// 根据订单ID获取单个订单详情
    /// </summary>
    /// <remarks>
    /// 请求参数（JSON）：
    /// {
    ///   "id": 订单ID
    /// }
    /// 
    /// 返回：{ "success": true, "data": {订单对象} }
    /// </remarks>
    [WebMethod]
    public static void GetOrder()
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
            var order = BLLsHelper.ordersBLL().GetModel(id);

            if (order != null)
            {
                // 使用ordersFactory为扩展属性赋值
                cf.Factory.ordersFactory.SetOtherMData(order);

                var responseData = new { success = true, data = order };
                WriteResponseHelper.WriteResponse(context, responseData);
            }
            else
            {
                result.success = false;
                result.message = "订单不存在";
                var responseData = new { success = false, message = "订单不存在" };
                WriteResponseHelper.WriteResponse(context, responseData);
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
    /// 新增订单
    /// </summary>
    /// <remarks>
    /// 请求参数（JSON）：
    /// {
    ///   "data": {
    ///     "order_no": "ORD202401010001",
    ///     "user_id": 1,
    ///     "total_amount": 199.99,
    ///     "status": 0,
    ///     "payment_method": null,
    ///     "transaction_id": ""
    ///   }
    /// }
    /// 
    /// 返回：{ "success": true, "message": "订单新增成功", "id": 1 }
    /// </remarks>
    [WebMethod]
    public static void AddOrder()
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

            var order = new cf.Model.ordersModel();
            order.order_no = data["order_no"].ToString();
            order.user_id = data["user_id"].ToObject<int>();
            order.total_amount = data["total_amount"].ToObject<decimal>();
            order.status = 0;
            if (data["status"] != null)
            {
                order.status = data["status"].ToObject<int>();
            }
            if (data["payment_method"] != null && data["payment_method"].Type != JTokenType.Null)
            {
                order.payment_method = data["payment_method"].ToObject<int>();
            }
            if (data["transaction_id"] != null)
            {
                order.transaction_id = data["transaction_id"].ToString();
            }
            order.created_at = DateTime.Now;

            int newId = BLLsHelper.ordersBLL().Add(order);
            bool success = newId > 0;

            if (success)
            {
                var responseData = new { success = true, message = "订单新增成功", id = newId };
                WriteResponseHelper.WriteResponse(context, responseData);
            }
            else
            {
                result.success = false;
                result.message = "订单新增失败";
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
    /// 修改订单
    /// </summary>
    /// <remarks>
    /// 请求参数（JSON）：
    /// {
    ///   "data": {
    ///     "id": 1,
    ///     "order_no": "ORD202401010001",
    ///     "user_id": 1,
    ///     "total_amount": 199.99,
    ///     "status": 1,
    ///     "payment_method": 1,
    ///     "transaction_id": "TXN123456"
    ///   }
    /// }
    /// 
    /// 返回：{ "success": true, "message": "订单修改成功" }
    /// </remarks>
    [WebMethod]
    public static void UpdateOrder()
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
                result.message = "订单ID不能为空";
                WriteResponseHelper.WriteResponse(context, result);
                return;
            }

            var order = BLLsHelper.ordersBLL().GetModel(id);
            if (order == null)
            {
                result.success = false;
                result.message = "订单不存在";
                WriteResponseHelper.WriteResponse(context, result);
                return;
            }

            order.order_no = data["order_no"].ToString();
            order.user_id = data["user_id"].ToObject<int>();
            order.total_amount = data["total_amount"].ToObject<decimal>();
            order.status = 0;
            if (data["status"] != null)
            {
                order.status = data["status"].ToObject<int>();
            }
            if (data["payment_method"] != null && data["payment_method"].Type != JTokenType.Null)
            {
                order.payment_method = data["payment_method"].ToObject<int>();
            }
            if (data["transaction_id"] != null)
            {
                order.transaction_id = data["transaction_id"].ToString();
            }
            order.updated_at = DateTime.Now;

            bool success = BLLsHelper.ordersBLL().Update(order);

            if (success)
            {
                result.success = true;
                result.message = "订单修改成功";
            }
            else
            {
                result.success = false;
                result.message = "订单修改失败";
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
    /// 根据ID删除订单
    /// </summary>
    /// <remarks>
    /// 请求参数（JSON）：
    /// {
    ///   "id": 订单ID
    /// }
    /// 
    /// 返回：{ "success": true, "message": "订单删除成功" }
    /// </remarks>
    [WebMethod]
    public static void DeleteOrder()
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
            bool success = BLLsHelper.ordersBLL().Delete(id);

            if (success)
            {
                result.success = true;
                result.message = "订单删除成功";
            }
            else
            {
                result.success = false;
                result.message = "订单删除失败";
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
    /// 批量删除订单
    /// </summary>
    /// <remarks>
    /// 请求参数（JSON）：
    /// {
    ///   "ids": "1,2,3" // 订单ID，多个ID用逗号分隔
    /// }
    /// 
    /// 返回：{ "success": true, "message": "删除成功" }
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
                result.message = "请提供要删除的订单ID";
                WriteResponseHelper.WriteResponse(context, result);
                return;
            }

            string[] idArray = ids.Split(',');
            foreach (string idStr in idArray)
            {
                int id;
                if (int.TryParse(idStr, out id))
                {
                    BLLsHelper.ordersBLL().Delete(id);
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

    /// <summary>
    /// 更新订单状态
    /// </summary>
    /// <remarks>
    /// 请求参数（JSON）：
    /// {
    ///   "id": 1,
    ///   "status": 2
    /// }
    /// 
    /// 返回：{ "success": true, "message": "订单状态更新成功" }
    /// </remarks>
    [WebMethod]
    public static void UpdateStatus()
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
            int status = 0;
            if (jsonData["status"] != null)
            {
                status = jsonData["status"].ToObject<int>();
            }

            if (id <= 0)
            {
                result.success = false;
                result.message = "订单ID不能为空";
                WriteResponseHelper.WriteResponse(context, result);
                return;
            }

            var order = BLLsHelper.ordersBLL().GetModel(id);
            if (order == null)
            {
                result.success = false;
                result.message = "订单不存在";
                WriteResponseHelper.WriteResponse(context, result);
                return;
            }

            order.status = status;
            order.updated_at = DateTime.Now;

            bool success = BLLsHelper.ordersBLL().Update(order);

            if (success)
            {
                result.success = true;
                result.message = "订单状态更新成功";
            }
            else
            {
                result.success = false;
                result.message = "订单状态更新失败";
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
}
