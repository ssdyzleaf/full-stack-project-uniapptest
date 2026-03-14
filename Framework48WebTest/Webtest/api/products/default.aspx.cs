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
/// 产品管理API接口类
/// 提供产品相关的增删改查操作接口
/// 采用WebMethod方式，每个功能独立接口
/// </summary>
public partial class api_products_default : System.Web.UI.Page
{
    /// <summary>
    /// 页面加载事件处理
    /// 非PostBack时处理API请求
    /// </summary>
    /// <param name="sender">事件发送者</param>
    /// <param name="e">事件参数</param>
    protected void Page_Load(object sender, EventArgs e)
    {
        if (!IsPostBack)
        {
        }
    }

    /// <summary>
    /// 获取产品分页列表
    /// 支持分页查询和总数统计
    /// </summary>
    /// <remarks>
    /// 请求参数（JSON）：
    /// {
    ///   "gettype": "count" 或 "fenyelist"（默认为"fenyelist"）
    ///   "pageSize": 每页记录数（默认10）
    ///   "currentPage": 当前页码（默认1）
    ///   "where": { "wheretype": "default" }
    /// }
    /// 
    /// count模式返回：{ "success": true, "total": 100 }
    /// fenyelist模式返回：{ "success": true, "data": [...], "total": 100 }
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
            
            int pageSize = 10;
            if (jsonData["pageSize"] != null)
            {
                pageSize = jsonData["pageSize"].ToObject<int>();
            }
            
            int currentPage = 1;
            if (jsonData["currentPage"] != null)
            {
                currentPage = jsonData["currentPage"].ToObject<int>();
            }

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
                    break;
            }

            if (gettype == "count")
            {
                int total = BLLsHelper.productsBLL().GetCount(sqlwhere.ToString());
                var responseData = new { success = true, total = total };
                WriteResponseHelper.WriteResponse(context, responseData);
            }
            else if (gettype == "fenyelist")
            {
                var list = BLLsHelper.productsBLL().GetListByPage(pageSize, currentPage, sqlwhere.ToString(), "id desc");
                int total = BLLsHelper.productsBLL().GetCount(sqlwhere.ToString());

                // 使用productsFactory为扩展属性赋值
                cf.Factory.productsFactory.SetOtherMData(list);

                var responseData = new { success = true, data = list, total = total };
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
    /// 根据产品ID获取单个产品详情
    /// </summary>
    /// <remarks>
    /// 请求参数（JSON）：
    /// {
    ///   "id": 产品ID
    /// }
    /// 
    /// 返回：{ "success": true, "data": {产品对象} }
    /// </remarks>
    [WebMethod]
    public static void GetProduct()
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
            var product = BLLsHelper.productsBLL().GetModel(id);

            if (product != null)
            {
                // 使用productsFactory为扩展属性赋值
                cf.Factory.productsFactory.SetOtherMData(product);

                var responseData = new { success = true, data = product };
                WriteResponseHelper.WriteResponse(context, responseData);
            }
            else
            {
                result.success = false;
                result.message = "产品不存在";
                var responseData = new { success = false, message = "产品不存在" };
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
    /// 新增产品
    /// </summary>
    /// <remarks>
    /// 请求参数（JSON）：
    /// {
    ///   "data": {
    ///     "name": "产品名称",
    ///     "description": "产品描述",
    ///     "price": 99.99,
    ///     "category_id": 1,
    ///     "stock": 100,
    ///     "remaining_stock": 100,
    ///     "is_active": true
    ///   }
    /// }
    /// 
    /// 返回：{ "success": true, "message": "产品新增成功", "id": 1 }
    /// </remarks>
    [WebMethod]
    public static void AddProduct()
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

            var product = new cf.Model.productsModel();
            product.name = data["name"].ToString();
            product.description = data["description"].ToString();
            product.price = data["price"].ToObject<decimal>();
            product.category_id = data["category_id"].ToObject<int>();
            product.stock = data["stock"].ToObject<int>();
            product.remaining_stock = data["remaining_stock"].ToObject<int>();
            product.is_active = data["is_active"].ToObject<bool?>();
            product.created_at = DateTime.Now;
            product.sold_count = 0;

            int newId = BLLsHelper.productsBLL().Add(product);
            bool success = newId > 0;

            if (success)
            {
                var responseData = new { success = true, message = "产品新增成功", id = newId };
                WriteResponseHelper.WriteResponse(context, responseData);
            }
            else
            {
                result.success = false;
                result.message = "产品新增失败";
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
    /// 修改产品
    /// </summary>
    /// <remarks>
    /// 请求参数（JSON）：
    /// {
    ///   "data": {
    ///     "id": 1,
    ///     "name": "产品名称",
    ///     "description": "产品描述",
    ///     "price": 99.99,
    ///     "category_id": 1,
    ///     "stock": 100,
    ///     "remaining_stock": 100,
    ///     "is_active": true
    ///   }
    /// }
    /// 
    /// 返回：{ "success": true, "message": "产品修改成功" }
    /// </remarks>
    [WebMethod]
    public static void UpdateProduct()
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
                result.message = "产品ID不能为空";
                WriteResponseHelper.WriteResponse(context, result);
                return;
            }

            var product = BLLsHelper.productsBLL().GetModel(id);
            if (product == null)
            {
                result.success = false;
                result.message = "产品不存在";
                WriteResponseHelper.WriteResponse(context, result);
                return;
            }

            product.name = data["name"].ToString();
            product.description = data["description"].ToString();
            product.price = data["price"].ToObject<decimal>();
            product.category_id = data["category_id"].ToObject<int>();
            product.stock = data["stock"].ToObject<int>();
            product.remaining_stock = data["remaining_stock"].ToObject<int>();
            product.is_active = data["is_active"].ToObject<bool?>();
            product.updated_at = DateTime.Now;

            bool success = BLLsHelper.productsBLL().Update(product);

            if (success)
            {
                result.success = true;
                result.message = "产品修改成功";
            }
            else
            {
                result.success = false;
                result.message = "产品修改失败";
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
    /// 根据ID删除产品
    /// </summary>
    /// <remarks>
    /// 请求参数（JSON）：
    /// {
    ///   "id": 产品ID
    /// }
    /// 
    /// 返回：{ "success": true, "message": "产品删除成功" }
    /// </remarks>
    [WebMethod]
    public static void DeleteProduct()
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
            bool success = BLLsHelper.productsBLL().Delete(id);

            if (success)
            {
                result.success = true;
                result.message = "产品删除成功";
            }
            else
            {
                result.success = false;
                result.message = "产品删除失败";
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
    /// 批量删除产品
    /// </summary>
    /// <remarks>
    /// 请求参数（JSON）：
    /// {
    ///   "ids": "1,2,3" // 产品ID，多个ID用逗号分隔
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
                result.message = "请提供要删除的产品ID";
                WriteResponseHelper.WriteResponse(context, result);
                return;
            }

            string[] idArray = ids.Split(',');
            foreach (string idStr in idArray)
            {
                int id;
                if (int.TryParse(idStr, out id))
                {
                    BLLsHelper.productsBLL().Delete(id);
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
