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
/// 产品属性关联管理API接口�?/// 提供产品属性关联相关的增删改查操作接口
/// 采用WebMethod方式，每个功能独立接�?/// </summary>
public partial class api_product_attributes_default : System.Web.UI.Page
{
    protected void Page_Load(object sender, EventArgs e)
    {
        if (!IsPostBack)
        {
        }
    }

    /// <summary>
    /// 获取产品属性关联列表（支持分页和条件查询）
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
                    if (searchm["product_id"] != null && !string.IsNullOrEmpty(searchm["product_id"].ToString()))
                    {
                        sqlwhere.Append(" and product_id=" + searchm["product_id"].ToString());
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
                    int total = BLLsHelper.product_attributesBLL().GetCount(sqlwhere.ToString());
                    WriteResponseHelper.WriteResponse(context, new { success = true, total = total });
                    return;

                case "top":
                    int top = 10;
                    if (jsonData["top"] != null)
                    {
                        top = jsonData["top"].ToObject<int>();
                    }
                    var topList = BLLsHelper.product_attributesBLL().GetList(top, sqlwhere.ToString(), orderby);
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
                    var list = BLLsHelper.product_attributesBLL().GetListByPage(pageSize, currentPage, sqlwhere.ToString(), orderby);
                    int fenyeTotal = BLLsHelper.product_attributesBLL().GetCount(sqlwhere.ToString());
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
    /// 根据ID获取单个产品属性关联详情
    /// </summary>
    [WebMethod]
    public static void GetProductAttribute()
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
            var productAttribute = BLLsHelper.product_attributesBLL().GetModel(id);

            if (productAttribute != null)
            {
                WriteResponseHelper.WriteResponse(context, new { success = true, data = productAttribute });
            }
            else
            {
                result.success = false;
                result.message = "产品属性关联不存在";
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
    /// 根据产品ID获取属性关联列�?    /// </summary>
    [WebMethod]
    public static void GetByProductId()
    {
        var result = new AjResult();
        var context = RequestHelper.GetContext(result);
        if (context == null) return;

        try
        {
            string requestBody = RequestHelper.GetRequestBody(context, result);
            JObject jsonData = RequestHelper.ParseRequestBody(requestBody, result, context);

            int productId = 0;
            if (jsonData["product_id"] != null)
            {
                productId = jsonData["product_id"].ToObject<int>();
            }
            var list = BLLsHelper.product_attributesBLL().GetList("product_id = " + productId, "id desc");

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
    /// 新增产品属性关�?    /// </summary>
    [WebMethod]
    public static void AddProductAttribute()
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

            var productAttribute = new Model.product_attributesModel();
            productAttribute.product_id = data["product_id"].ToObject<int>();
            productAttribute.attribute_id = data["attribute_id"].ToObject<int>();
            productAttribute.attribute_value_id = 0;
            if (data["attribute_value_id"] != null)
            {
                productAttribute.attribute_value_id = data["attribute_value_id"].ToObject<int>();
            }
            productAttribute.created_at = DateTime.Now;

            int newId = BLLsHelper.product_attributesBLL().Add(productAttribute);

            if (newId > 0)
            {
                WriteResponseHelper.WriteResponse(context, new { success = true, message = "产品属性关联新增成功", id = newId });
            }
            else
            {
                result.success = false;
                result.message = "产品属性关联新增失�?;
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
    /// 修改产品属性关�?    /// </summary>
    [WebMethod]
    public static void UpdateProductAttribute()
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
                result.message = "产品属性关联ID不能为空";
                WriteResponseHelper.WriteResponse(context, result);
                return;
            }

            var productAttribute = BLLsHelper.product_attributesBLL().GetModel(id);
            if (productAttribute == null)
            {
                result.success = false;
                result.message = "产品属性关联不存在";
                WriteResponseHelper.WriteResponse(context, result);
                return;
            }

            productAttribute.product_id = data["product_id"].ToObject<int>();
            productAttribute.attribute_id = data["attribute_id"].ToObject<int>();
            productAttribute.attribute_value_id = 0;
            if (data["attribute_value_id"] != null)
            {
                productAttribute.attribute_value_id = data["attribute_value_id"].ToObject<int>();
            }
            productAttribute.updated_at = DateTime.Now;

            bool success = BLLsHelper.product_attributesBLL().Update(productAttribute);

            if (success)
            {
                result.success = true;
                result.message = "产品属性关联修改成�?;
            }
            else
            {
                result.success = false;
                result.message = "产品属性关联修改失�?;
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
    /// 根据ID删除产品属性关联
    /// </summary>
    [WebMethod]
    public static void DeleteProductAttribute()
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
            bool success = BLLsHelper.product_attributesBLL().Delete(id);

            if (success)
            {
                result.success = true;
                result.message = "产品属性关联删除成�?;
            }
            else
            {
                result.success = false;
                result.message = "产品属性关联删除失�?;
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
    /// 批量删除产品属性关�?    /// </summary>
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
                result.message = "请提供要删除的产品属性关联ID";
                WriteResponseHelper.WriteResponse(context, result);
                return;
            }

            string[] idArray = ids.Split(',');
            foreach (string idStr in idArray)
            {
                int id;
                if (int.TryParse(idStr, out id))
                {
                    BLLsHelper.product_attributesBLL().Delete(id);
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
    /// 根据产品ID删除所有属性关联
    /// </summary>
    [WebMethod]
    public static void DeleteByProductId()
    {
        var result = new AjResult();
        var context = RequestHelper.GetContext(result);
        if (context == null) return;

        try
        {
            string requestBody = RequestHelper.GetRequestBody(context, result);
            JObject jsonData = RequestHelper.ParseRequestBody(requestBody, result, context);

            int productId = 0;
            if (jsonData["product_id"] != null)
            {
                productId = jsonData["product_id"].ToObject<int>();
            }
            if (productId <= 0)
            {
                result.success = false;
                result.message = "产品ID不能为空";
                WriteResponseHelper.WriteResponse(context, result);
                return;
            }

            var list = BLLsHelper.product_attributesBLL().GetList("product_id = " + productId, "id desc");
            foreach (var item in list)
            {
                BLLsHelper.product_attributesBLL().Delete(item.id);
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
