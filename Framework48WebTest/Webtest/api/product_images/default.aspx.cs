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
/// 产品图片管理API接口类
/// 提供产品图片相关的增删改查操作接口
/// 采用WebMethod方式，每个功能独立接口
/// </summary>
public partial class api_product_images_default : System.Web.UI.Page
{
    protected void Page_Load(object sender, EventArgs e)
    {
        if (!IsPostBack)
        {
        }
    }

    /// <summary>
    /// 获取产品图片列表（支持分页和条件查询）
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
                    int total = BLLsHelper.product_imagesBLL().GetCount(sqlwhere.ToString());
                    WriteResponseHelper.WriteResponse(context, new { success = true, total = total });
                    return;

                case "top":
                    int top = 10;
                    if (jsonData["top"] != null)
                    {
                        top = jsonData["top"].ToObject<int>();
                    }
                    var topList = BLLsHelper.product_imagesBLL().GetList(top, sqlwhere.ToString(), orderby);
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
                    var list = BLLsHelper.product_imagesBLL().GetListByPage(pageSize, currentPage, sqlwhere.ToString(), orderby);
                    int fenyeTotal = BLLsHelper.product_imagesBLL().GetCount(sqlwhere.ToString());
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
    /// 根据ID获取单个产品图片详情
    /// </summary>
    [WebMethod]
    public static void GetProductImage()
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
            var productImage = BLLsHelper.product_imagesBLL().GetModel(id);

            if (productImage != null)
            {
                WriteResponseHelper.WriteResponse(context, new { success = true, data = productImage });
            }
            else
            {
                result.success = false;
                result.message = "产品图片不存在";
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
    /// 根据产品ID获取图片列表
    /// </summary>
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
            var list = BLLsHelper.product_imagesBLL().GetList("product_id = " + productId, "sort_order asc, id desc");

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
    /// 新增产品图片
    /// </summary>
    [WebMethod]
    public static void AddProductImage()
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

            var productImage = new Model.product_imagesModel();
            productImage.product_id = data["product_id"].ToObject<int>();
            productImage.image_url = data["image_url"].ToString();
            productImage.sort_order = 0;
            if (data["sort_order"] != null)
            {
                productImage.sort_order = data["sort_order"].ToObject<int>();
            }
            productImage.created_at = DateTime.Now;

            int newId = BLLsHelper.product_imagesBLL().Add(productImage);

            if (newId > 0)
            {
                WriteResponseHelper.WriteResponse(context, new { success = true, message = "产品图片新增成功", id = newId });
            }
            else
            {
                result.success = false;
                result.message = "产品图片新增失败";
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
    /// 修改产品图片
    /// </summary>
    [WebMethod]
    public static void UpdateProductImage()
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
                result.message = "产品图片ID不能为空";
                WriteResponseHelper.WriteResponse(context, result);
                return;
            }

            var productImage = BLLsHelper.product_imagesBLL().GetModel(id);
            if (productImage == null)
            {
                result.success = false;
                result.message = "产品图片不存�?;
                WriteResponseHelper.WriteResponse(context, result);
                return;
            }

            productImage.product_id = data["product_id"].ToObject<int>();
            productImage.image_url = data["image_url"].ToString();
            productImage.sort_order = 0;
            if (data["sort_order"] != null)
            {
                productImage.sort_order = data["sort_order"].ToObject<int>();
            }
            productImage.updated_at = DateTime.Now;

            bool success = BLLsHelper.product_imagesBLL().Update(productImage);

            if (success)
            {
                result.success = true;
                result.message = "产品图片修改成功";
            }
            else
            {
                result.success = false;
                result.message = "产品图片修改失败";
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
    /// 根据ID删除产品图片
    /// </summary>
    [WebMethod]
    public static void DeleteProductImage()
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
            bool success = BLLsHelper.product_imagesBLL().Delete(id);

            if (success)
            {
                result.success = true;
                result.message = "产品图片删除成功";
            }
            else
            {
                result.success = false;
                result.message = "产品图片删除失败";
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
    /// 批量删除产品图片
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
                result.message = "请提供要删除的产品图片ID";
                WriteResponseHelper.WriteResponse(context, result);
                return;
            }

            string[] idArray = ids.Split(',');
            foreach (string idStr in idArray)
            {
                int id;
                if (int.TryParse(idStr, out id))
                {
                    BLLsHelper.product_imagesBLL().Delete(id);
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
    /// 根据产品ID删除所有图片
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

            var list = BLLsHelper.product_imagesBLL().GetList("product_id = " + productId, "id desc");
            foreach (var item in list)
            {
                BLLsHelper.product_imagesBLL().Delete(item.id);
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
