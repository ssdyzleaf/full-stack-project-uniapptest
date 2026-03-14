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
/// 属性值管理API接口类
/// 提供属性值相关的增删改查操作接口
/// 采用WebMethod方式，每个功能独立接口
/// </summary>
public partial class api_attribute_values_default : System.Web.UI.Page
{
    protected void Page_Load(object sender, EventArgs e)
    {
        if (!IsPostBack)
        {
        }
    }

    /// <summary>
    /// 获取属性值列表（支持分页和条件查询）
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
                    if (searchm["attribute_id"] != null && !string.IsNullOrEmpty(searchm["attribute_id"].ToString()))
                    {
                        sqlwhere.Append(" and attribute_id=" + searchm["attribute_id"].ToString());
                    }
                    if (searchm["value"] != null && !string.IsNullOrEmpty(searchm["value"].ToString()))
                    {
                        sqlwhere.Append(" and value like '%" + searchm["value"].ToString() + "%'");
                    }
                    break;
            }

            string orderby = "sort_order asc, id desc";
            if (jsonData["orderby"] != null)
            {
                orderby = jsonData["orderby"].ToString();
            }

            switch (gettype)
            {
                case "count":
                    int total = BLLsHelper.attribute_valuesBLL().GetCount(sqlwhere.ToString());
                    WriteResponseHelper.WriteResponse(context, new { success = true, total = total });
                    return;

                case "top":
                    int top = 10;
                    if (jsonData["top"] != null)
                    {
                        top = jsonData["top"].ToObject<int>();
                    }
                    var topList = BLLsHelper.attribute_valuesBLL().GetList(top, sqlwhere.ToString(), orderby);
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
                    var list = BLLsHelper.attribute_valuesBLL().GetListByPage(pageSize, currentPage, sqlwhere.ToString(), orderby);
                    int fenyeTotal = BLLsHelper.attribute_valuesBLL().GetCount(sqlwhere.ToString());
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
    /// 根据属性值ID获取单个属性值详情
    /// </summary>
    [WebMethod]
    public static void GetAttributeValue()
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
            var attributeValue = BLLsHelper.attribute_valuesBLL().GetModel(id);

            if (attributeValue != null)
            {
                WriteResponseHelper.WriteResponse(context, new { success = true, data = attributeValue });
            }
            else
            {
                result.success = false;
                result.message = "属性值不存在";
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
    /// 根据属性ID获取属性值列表
    /// </summary>
    [WebMethod]
    public static void GetByAttributeId()
    {
        var result = new AjResult();
        var context = RequestHelper.GetContext(result);
        if (context == null) return;

        try
        {
            string requestBody = RequestHelper.GetRequestBody(context, result);
            JObject jsonData = RequestHelper.ParseRequestBody(requestBody, result, context);

            int attributeId = 0;
            if (jsonData["attribute_id"] != null)
            {
                attributeId = jsonData["attribute_id"].ToObject<int>();
            }
            var list = BLLsHelper.attribute_valuesBLL().GetList("attribute_id = " + attributeId, "id desc");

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
    /// 新增属性值
    /// </summary>
    [WebMethod]
    public static void AddAttributeValue()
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

            var attributeValue = new Model.attribute_valuesModel();
            attributeValue.attribute_id = data["attribute_id"].ToObject<int>();
            attributeValue.value = data["value"].ToString();
            attributeValue.sort_order = 0;
            if (data["sort_order"] != null)
            {
                attributeValue.sort_order = data["sort_order"].ToObject<int>();
            }
            attributeValue.created_at = DateTime.Now;

            int newId = BLLsHelper.attribute_valuesBLL().Add(attributeValue);

            if (newId > 0)
            {
                WriteResponseHelper.WriteResponse(context, new { success = true, message = "属性值新增成功", id = newId });
            }
            else
            {
                result.success = false;
                result.message = "属性值新增失败";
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
    /// 修改属性值
    /// </summary>
    [WebMethod]
    public static void UpdateAttributeValue()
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
                result.message = "属性值ID不能为空";
                WriteResponseHelper.WriteResponse(context, result);
                return;
            }

            var attributeValue = BLLsHelper.attribute_valuesBLL().GetModel(id);
            if (attributeValue == null)
            {
                result.success = false;
                result.message = "属性值不存在";
                WriteResponseHelper.WriteResponse(context, result);
                return;
            }

            attributeValue.attribute_id = data["attribute_id"].ToObject<int>();
            attributeValue.value = data["value"].ToString();
            attributeValue.sort_order = 0;
            if (data["sort_order"] != null)
            {
                attributeValue.sort_order = data["sort_order"].ToObject<int>();
            }
            attributeValue.updated_at = DateTime.Now;

            bool success = BLLsHelper.attribute_valuesBLL().Update(attributeValue);

            if (success)
            {
                result.success = true;
                result.message = "属性值修改成功";
            }
            else
            {
                result.success = false;
                result.message = "属性值修改失败";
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
    /// 根据ID删除属性值
    /// </summary>
    [WebMethod]
    public static void DeleteAttributeValue()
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
            bool success = BLLsHelper.attribute_valuesBLL().Delete(id);

            if (success)
            {
                result.success = true;
                result.message = "属性值删除成功";
            }
            else
            {
                result.success = false;
                result.message = "属性值删除失败";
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
    /// 批量删除属性值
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
                result.message = "请提供要删除的属性值ID";
                WriteResponseHelper.WriteResponse(context, result);
                return;
            }

            string[] idArray = ids.Split(',');
            foreach (string idStr in idArray)
            {
                int id;
                if (int.TryParse(idStr, out id))
                {
                    BLLsHelper.attribute_valuesBLL().Delete(id);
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
}
