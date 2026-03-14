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
/// 分类管理API接口类
/// 提供分类相关的增删改查操作接口
/// 采用WebMethod方式，每个功能独立接口
/// </summary>
public partial class api_categories_default : System.Web.UI.Page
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
    /// 获取分类分页列表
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
                int total = BLLsHelper.categoriesBLL().GetCount(sqlwhere.ToString());
                var responseData = new { success = true, total = total };
                WriteResponseHelper.WriteResponse(context, responseData);
            }
            else if (gettype == "fenyelist")
            {
                var list = BLLsHelper.categoriesBLL().GetListByPage(pageSize, currentPage, sqlwhere.ToString(), "id desc");
                int total = BLLsHelper.categoriesBLL().GetCount(sqlwhere.ToString());

                // 使用categoriesFactory为扩展属性赋值
                cf.Factory.categoriesFactory.SetOtherMData(list);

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
    /// 获取激活状态的分类列表
    /// 用于产品编辑时选择分类
    /// </summary>
    /// <remarks>
    /// 请求参数（JSON）：无
    /// 
    /// 返回：{ "success": true, "data": [{ "id": 1, "name": "分类名称" }, ...] }
    /// </remarks>
    [WebMethod]
    public static void GetCategories()
    {
        var result = new AjResult();
        var context = RequestHelper.GetContext(result);
        if (context == null)
        {
            return;
        }

        try
        {
            var categories = BLLsHelper.categoriesBLL().GetList("", "sort_order asc, id desc");

            // 使用categoriesFactory为扩展属性赋值
            cf.Factory.categoriesFactory.SetOtherMData(categories);

            var responseData = new { success = true, data = categories };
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
    /// 根据分类ID获取单个分类详情
    /// </summary>
    /// <remarks>
    /// 请求参数（JSON）：
    /// {
    ///   "id": 分类ID
    /// }
    /// 
    /// 返回：{ "success": true, "data": {分类对象} }
    /// </remarks>
    [WebMethod]
    public static void GetCategory()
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
                result.message = "分类ID不能为空";
                WriteResponseHelper.WriteResponse(context, result);
                return;
            }
            
            var category = BLLsHelper.categoriesBLL().GetModel(id);

            if (category != null)
            {
                // 使用categoriesFactory为扩展属性赋值
                cf.Factory.categoriesFactory.SetOtherMData(category);

                var responseData = new { success = true, data = category };
                WriteResponseHelper.WriteResponse(context, responseData);
            }
            else
            {
                result.success = false;
                result.message = "分类不存在";
                var responseData = new { success = false, message = "分类不存在" };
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
    /// 新增分类
    /// </summary>
    /// <remarks>
    /// 请求参数（JSON）：
    /// {
    ///   "data": {
    ///     "name": "分类名称",
    ///     "description": "分类描述",
    ///     "parent_id": 0,
    ///     "sort_order": 0
    ///   }
    /// }
    /// 
    /// 返回：{ "success": true, "message": "分类新增成功", "id": 1 }
    /// </remarks>
    [WebMethod]
    public static void AddCategory()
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

            var category = new cf.Model.categoriesModel();
            category.name = data["name"].ToString();
            category.description = data["description"].ToString();
            if (data["parent_id"] != null)
            {
                category.parent_id = data["parent_id"].ToObject<int>();
            }
            if (data["sort_order"] != null)
            {
                category.sort_order = data["sort_order"].ToObject<int>();
            }
            category.created_at = DateTime.Now;

            int newId = BLLsHelper.categoriesBLL().Add(category);
            bool success = newId > 0;

            if (success)
            {
                var responseData = new { success = true, message = "分类新增成功", id = newId };
                WriteResponseHelper.WriteResponse(context, responseData);
            }
            else
            {
                result.success = false;
                result.message = "分类新增失败";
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
    /// 修改分类
    /// </summary>
    /// <remarks>
    /// 请求参数（JSON）：
    /// {
    ///   "data": {
    ///     "id": 1,
    ///     "name": "分类名称",
    ///     "description": "分类描述",
    ///     "parent_id": 0,
    ///     "sort_order": 0
    ///   }
    /// }
    /// 
    /// 返回：{ "success": true, "message": "分类修改成功" }
    /// </remarks>
    [WebMethod]
    public static void UpdateCategory()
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
                result.message = "分类ID不能为空";
                WriteResponseHelper.WriteResponse(context, result);
                return;
            }

            var category = BLLsHelper.categoriesBLL().GetModel(id);
            if (category == null)
            {
                result.success = false;
                result.message = "分类不存在";
                WriteResponseHelper.WriteResponse(context, result);
                return;
            }

            category.name = data["name"].ToString();
            category.description = data["description"].ToString();
            if (data["parent_id"] != null)
            {
                category.parent_id = data["parent_id"].ToObject<int>();
            }
            if (data["sort_order"] != null)
            {
                category.sort_order = data["sort_order"].ToObject<int>();
            }
            category.updated_at = DateTime.Now;

            bool success = BLLsHelper.categoriesBLL().Update(category);

            if (success)
            {
                result.success = true;
                result.message = "分类修改成功";
            }
            else
            {
                result.success = false;
                result.message = "分类修改失败";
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
    /// 根据ID删除分类
    /// </summary>
    /// <remarks>
    /// 请求参数（JSON）：
    /// {
    ///   "id": 分类ID
    /// }
    /// 
    /// 返回：{ "success": true, "message": "分类删除成功" }
    /// </remarks>
    [WebMethod]
    public static void DeleteCategory()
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
                result.message = "分类ID不能为空";
                WriteResponseHelper.WriteResponse(context, result);
                return;
            }
            
            bool success = BLLsHelper.categoriesBLL().Delete(id);

            if (success)
            {
                result.success = true;
                result.message = "分类删除成功";
            }
            else
            {
                result.success = false;
                result.message = "分类删除失败";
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
    /// 批量删除分类
    /// </summary>
    /// <remarks>
    /// 请求参数（JSON）：
    /// {
    ///   "ids": "1,2,3" // 分类ID，多个ID用逗号分隔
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
                result.message = "请提供要删除的分类ID";
                WriteResponseHelper.WriteResponse(context, result);
                return;
            }

            string[] idArray = ids.Split(',');
            foreach (string idStr in idArray)
            {
                int id;
                if (int.TryParse(idStr, out id))
                {
                    BLLsHelper.categoriesBLL().Delete(id);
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
