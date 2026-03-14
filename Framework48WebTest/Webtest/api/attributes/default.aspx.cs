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
/// 属性管理API接口类
/// 提供属性相关的增删改查操作接口
/// 采用WebMethod方式，每个功能独立接口
/// 删除属性时会级联删除对应的属性值
/// </summary>
public partial class api_attributes_default : System.Web.UI.Page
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
    /// 获取属性列表（支持分页和条件查询）
    /// </summary>
    /// <remarks>
    /// 请求参数（JSON）：
    /// {
    ///   "gettype": "fenyelist", // 可选值：fenyelist(分页列表), count(总数), top(前N条)
    ///   "pageSize": 10, // 每页记录数
    ///   "currentPage": 1, // 当前页码
    ///   "top": 10, // 当gettype为"top"时有效，指定返回前N条记录
    ///   "orderby": "sort_order asc, id desc", // 排序方式
    ///   "where": {
    ///     "wheretype": "default",
    ///     "id": 1, // 属性ID
    ///     "name": "颜色" // 属性名称（模糊查询）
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
                    if (searchm["name"] != null && !string.IsNullOrEmpty(searchm["name"].ToString()))
                    {
                        sqlwhere.Append(" and name like '%");
                        sqlwhere.Append(searchm["name"].ToString());
                        sqlwhere.Append("%'");
                    }
                    break;
            }
            #endregion

            string orderby = "sort_order asc, id desc";
            if (jsonData["orderby"] != null)
            {
                orderby = jsonData["orderby"].ToString();
            }

            switch (gettype)
            {
                case "count":
                    int total = BLLsHelper.attributesBLL().GetCount(sqlwhere.ToString());
                    var countResponse = new { success = true, total = total };
                    WriteResponseHelper.WriteResponse(context, countResponse);
                    return;

                case "top":
                    int top = 10;
                    if (jsonData["top"] != null)
                    {
                        top = jsonData["top"].ToObject<int>();
                    }
                    var topList = BLLsHelper.attributesBLL().GetList(top, sqlwhere.ToString(), orderby);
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
                    var list = BLLsHelper.attributesBLL().GetListByPage(pageSize, currentPage, sqlwhere.ToString(), orderby);
                    int fenyeTotal = BLLsHelper.attributesBLL().GetCount(sqlwhere.ToString());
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
    /// 根据属性ID获取单个属性详情
    /// </summary>
    /// <remarks>
    /// 请求参数（JSON）：
    /// {
    ///   "id": 属性ID
    /// }
    /// </remarks>
    [WebMethod]
    public static void GetAttribute()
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
            var attribute = BLLsHelper.attributesBLL().GetModel(id);

            if (attribute != null)
            {
                var responseData = new { success = true, data = attribute };
                WriteResponseHelper.WriteResponse(context, responseData);
            }
            else
            {
                result.success = false;
                result.message = "属性不存在";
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
    /// 获取所有属性列表（不分页）
    /// </summary>
    /// <remarks>
    /// 请求参数（JSON）：无
    /// </remarks>
    [WebMethod]
    public static void GetAll()
    {
        var result = new AjResult();
        var context = RequestHelper.GetContext(result);
        if (context == null)
        {
            return;
        }

        try
        {
            var list = BLLsHelper.attributesBLL().GetList("", "sort_order asc, id desc");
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
    /// 新增属性
    /// </summary>
    /// <remarks>
    /// 请求参数（JSON）：
    /// {
    ///   "data": {
    ///     "name": "颜色",
    ///     "description": "商品颜色",
    ///     "sort_order": 1
    ///   }
    /// }
    /// </remarks>
    [WebMethod]
    public static void AddAttribute()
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

            var attribute = new Model.attributesModel();
            attribute.name = data["name"].ToString();
            attribute.description = "";
            if (data["description"] != null)
            {
                attribute.description = data["description"].ToString();
            }
            attribute.sort_order = 0;
            if (data["sort_order"] != null)
            {
                attribute.sort_order = data["sort_order"].ToObject<int>();
            }
            attribute.created_at = DateTime.Now;

            int newId = BLLsHelper.attributesBLL().Add(attribute);
            bool success = newId > 0;

            if (success)
            {
                var responseData = new { success = true, message = "属性新增成�?, id = newId };
                WriteResponseHelper.WriteResponse(context, responseData);
            }
            else
            {
                result.success = false;
                result.message = "属性新增失败";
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
    /// 修改属性
    /// </summary>
    /// <remarks>
    /// 请求参数（JSON）：
    /// {
    ///   "data": {
    ///     "id": 1,
    ///     "name": "颜色",
    ///     "description": "商品颜色",
    ///     "sort_order": 1
    ///   }
    /// }
    /// </remarks>
    [WebMethod]
    public static void UpdateAttribute()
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
                result.message = "属性ID不能为空";
                WriteResponseHelper.WriteResponse(context, result);
                return;
            }

            var attribute = BLLsHelper.attributesBLL().GetModel(id);
            if (attribute == null)
            {
                result.success = false;
                result.message = "属性不存在";
                WriteResponseHelper.WriteResponse(context, result);
                return;
            }

            attribute.name = data["name"].ToString();
            attribute.description = "";
            if (data["description"] != null)
            {
                attribute.description = data["description"].ToString();
            }
            attribute.sort_order = 0;
            if (data["sort_order"] != null)
            {
                attribute.sort_order = data["sort_order"].ToObject<int>();
            }
            attribute.updated_at = DateTime.Now;

            bool success = BLLsHelper.attributesBLL().Update(attribute);

            if (success)
            {
                result.success = true;
                result.message = "属性修改成功";
            }
            else
            {
                result.success = false;
                result.message = "属性修改失败";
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
    /// 根据ID删除属性（级联删除对应的属性值）
    /// </summary>
    /// <remarks>
    /// 请求参数（JSON）：
    /// {
    ///   "id": 属性ID
    /// }
    /// 删除属性时会同时删除attribute_values表中attribute_id等于该属性ID的所有记录    /// </remarks>
    [WebMethod]
    public static void DeleteAttribute()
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
            if (id <= 0)
            {
                result.success = false;
                result.message = "属性ID不能为空";
                WriteResponseHelper.WriteResponse(context, result);
                return;
            }

            // 先删除关联的属性值            var attributeValues = BLLsHelper.attribute_valuesBLL().GetList("attribute_id = " + id, "id desc");
            foreach (var value in attributeValues)
            {
                BLLsHelper.attribute_valuesBLL().Delete(value.id);
            }

            // 再删除属性            bool success = BLLsHelper.attributesBLL().Delete(id);

            if (success)
            {
                result.success = true;
                result.message = "属性删除成功（已同步删除关联的属性值）";
            }
            else
            {
                result.success = false;
                result.message = "属性删除失败";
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
    /// 批量删除属性（级联删除对应的属性值）
    /// </summary>
    /// <remarks>
    /// 请求参数（JSON）：
    /// {
    ///   "ids": "1,2,3" // 属性ID，多个ID用逗号分隔
    /// }
    /// 删除属性时会同时删除attribute_values表中attribute_id等于该属性ID的所有记录    /// </remarks>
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
                result.message = "请提供要删除的属性ID";
                WriteResponseHelper.WriteResponse(context, result);
                return;
            }

            string[] idArray = ids.Split(',');
            foreach (string idStr in idArray)
            {
                int id;
                if (int.TryParse(idStr, out id))
                {
                    // 先删除关联的属性值                    var attributeValues = BLLsHelper.attribute_valuesBLL().GetModelList("attribute_id = " + id);
                    foreach (var value in attributeValues)
                    {
                        BLLsHelper.attribute_valuesBLL().Delete(value.id);
                    }

                    // 再删除属性                    BLLsHelper.attributesBLL().Delete(id);
                }
            }

            var responseData = new { success = true, message = "删除成功（已同步删除关联的属性值）" };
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
