using Newtonsoft.Json.Linq;
using System;
using System.Collections.Generic;
using System.Configuration;
using System.IO;
using System.Linq;
using System.Web;
using System.Web.Services;
using System.Web.UI;
using System.Web.UI.WebControls;
using Newtonsoft.Json;
using SsdyzCCL.TokenService;
using xiaochengxu.Helpers;
using System.Text;
using cf.Model;
using cf.BLL;

/// <summary>
/// 小程序产品API接口�?/// 提供小程序端所需的分类、产品、购物车、订单等相关接口
/// 采用三层架构模式，通过BLL层调用业务逻辑
/// 所有接口都需要验证用户Token（除获取分类和产品列表外�?/// </summary>
public partial class api_product_api : System.Web.UI.Page
{
    /// <summary>
    /// 页面加载事件处理
    /// 当前页面主要作为WebMethod的容器，页面加载时无需特殊处理
    /// </summary>
    /// <param name="sender">事件发送�?/param>
    /// <param name="e">事件参数</param>
    protected void Page_Load(object sender, EventArgs e)
    {
        // 页面加载时无需处理，所有逻辑通过WebMethod暴露
    }

    #region 分类相关API

    /// <summary>
    /// 获取分类列表
    /// 获取所有分类，用于小程序首页展示产品分�?    /// </summary>
    /// <remarks>
    /// 接口类型：WebMethod（静态方法）
    /// 请求方式：POST
    /// 请求参数：无
    /// 
    /// 返回数据格式�?    /// {
    ///   "success": true,
    ///   "message": "获取分类列表成功",
    ///   "list": [
    ///     {
    ///       "id": 1,
    ///       "name": "分类名称",
    ///       "description": "分类描述",
    ///       "parent_id": 0,
    ///       "is_active": true,
    ///       "created_at": "2024-01-01T00:00:00"
    ///     },
    ///     ...
    ///   ]
    /// }
    /// 
    /// 返回数据格式（失败）�?    /// {
    ///   "success": false,
    ///   "message": "获取分类列表失败: 错误信息"
    /// }
    /// </remarks>
    [WebMethod]
    public static void GetCategoryList()
    {
        // 初始化返回结果对�?        var result = new SsdyzCCL.AjResult.AjResult();
        // 获取HTTP上下�?        var context = RequestHelper.GetContext(result);
        if (context == null)
        {
            return;
        }

        try
        {
            // 调用BLL层获取所有分类列�?            var categoryList = BLLsHelper.categoriesBLL().GetList();
            result.success = true;
            result.message = "获取分类列表成功";
            // 构建响应数据对象，合并标准返回格式和业务数据
            var responseData = new
            {
                success = result.success,
                message = result.message,
                list = categoryList
            };
            WriteResponseHelper.WriteMergedResponse(context, result, responseData);
        }
        catch (Exception ex)
        {
            // 异常处理
            result.success = false;
            result.message = "获取分类列表失败: " + ex.Message;
            WriteResponseHelper.WriteResponse(context, result);
        }
    }

    #endregion

    #region 产品相关API

    /// <summary>
    /// 获取产品列表
    /// 支持按分类筛选和分页查询
    /// 用于小程序产品列表页面展�?    /// </summary>
    /// <remarks>
    /// 接口类型：WebMethod（静态方法）
    /// 请求方式：POST
    /// 请求参数（JSON格式）：
    /// - categoryId: 分类ID（整数，可选，0或不传表示所有分类）
    /// - pageSize: 每页记录数（整数，可选，默认�?0�?    /// - pageIndex: 当前页码（整数，可选，默认�?�?    /// 
    /// 返回数据格式�?    /// {
    ///   "success": true,
    ///   "message": "获取产品列表成功",
    ///   "list": [
    ///     {
    ///       "id": 1,
    ///       "name": "产品名称",
    ///       "description": "产品描述",
    ///       "price": 99.99,
    ///       "category_id": 1,
    ///       "stock": 100,
    ///       "remaining_stock": 80,
    ///       "is_active": true,
    ///       "created_at": "2024-01-01T00:00:00"
    ///     },
    ///     ...
    ///   ],
    ///   "total": 100,
    ///   "pageSize": 10,
    ///   "pageIndex": 1
    /// }
    /// 
    /// 返回数据格式（失败）�?    /// {
    ///   "success": false,
    ///   "message": "获取产品列表失败: 错误信息"
    /// }
    /// </remarks>
    [WebMethod]
    public static void GetProductList()
    {
        // 初始化返回结果对�?        var result = new SsdyzCCL.AjResult.AjResult();
        // 获取HTTP上下�?        var context = RequestHelper.GetContext(result);
        if (context == null)
        {
            return;
        }

        try
        {
            // 获取请求体内�?            string requestBody = RequestHelper.GetRequestBody(context, result);
            // 解析JSON请求数据
            JObject jsonData = RequestHelper.ParseRequestBody(requestBody, result, context);

            // 获取分类ID参数，默认为0（表示所有分类）
            int categoryId = 0;
            if (jsonData["categoryId"] != null)
            {
                categoryId = jsonData["categoryId"].ToObject<int>();
            }

            // 获取每页记录数，默认�?0
            int pageSize = 10;
            if (jsonData["pageSize"] != null)
            {
                pageSize = jsonData["pageSize"].ToObject<int>();
            }

            // 获取当前页码，默认为1
            int pageIndex = 1;
            if (jsonData["pageIndex"] != null)
            {
                pageIndex = jsonData["pageIndex"].ToObject<int>();
            }

            // 调用BLL层获取分页产品列�?            // 如果categoryId大于0，则添加分类筛选条�?            var productList = BLLsHelper.productsBLL().GetListByPage(pageSize, pageIndex, categoryId > 0 ? "category_id = " + categoryId : null, "id DESC");
            // 获取总记录数
            int total = BLLsHelper.productsBLL().GetCount(categoryId > 0 ? "category_id = " + categoryId : null);

            result.success = true;
            result.message = "获取产品列表成功";
            // 构建响应数据对象
            var responseData = new
            {
                success = result.success,
                message = result.message,
                list = productList,
                total = total,
                pageSize = pageSize,
                pageIndex = pageIndex
            };
            WriteResponseHelper.WriteMergedResponse(context, result, responseData);
        }
        catch (Exception ex)
        {
            // 异常处理
            result.success = false;
            result.message = "获取产品列表失败: " + ex.Message;
            WriteResponseHelper.WriteResponse(context, result);
        }
    }

    /// <summary>
    /// 获取产品详情
    /// 根据产品ID获取单个产品的详细信�?    /// 用于小程序产品详情页面展�?    /// </summary>
    /// <remarks>
    /// 接口类型：WebMethod（静态方法）
    /// 请求方式：POST
    /// 请求参数（JSON格式）：
    /// - productId: 产品ID（整数，必填�?    /// 
    /// 返回数据格式�?    /// {
    ///   "success": true,
    ///   "message": "获取产品详情成功",
    ///   "product": {
    ///     "id": 1,
    ///     "name": "产品名称",
    ///     "description": "产品描述",
    ///     "price": 99.99,
    ///     "category_id": 1,
    ///     "stock": 100,
    ///     "remaining_stock": 80,
    ///     "is_active": true,
    ///     "created_at": "2024-01-01T00:00:00"
    ///   }
    /// }
    /// 
    /// 返回数据格式（失败）�?    /// {
    ///   "success": false,
    ///   "message": "产品不存�? �?"获取产品详情失败: 错误信息"
    /// }
    /// </remarks>
    [WebMethod]
    public static void GetProductDetail()
    {
        // 初始化返回结果对�?        var result = new SsdyzCCL.AjResult.AjResult();
        // 获取HTTP上下�?        var context = RequestHelper.GetContext(result);
        if (context == null)
        {
            return;
        }

        try
        {
            // 获取请求体内�?            string requestBody = RequestHelper.GetRequestBody(context, result);
            // 解析JSON请求数据
            JObject jsonData = RequestHelper.ParseRequestBody(requestBody, result, context);

            // 验证必填参数productId
            if (!RequestHelper.ValidateParameter(jsonData, "productId", result, context))
            {
                return;
            }

            // 获取产品ID
            int productId = jsonData["productId"].ToObject<int>();
            // 调用BLL层获取产品详�?            var product = BLLsHelper.productsBLL().GetModel(productId);

            // 判断产品是否存在
            if (product == null)
            {
                result.success = false;
                result.message = "产品不存�?;
                WriteResponseHelper.WriteResponse(context, result);
                return;
            }

            result.success = true;
            result.message = "获取产品详情成功";
            // 构建响应数据对象
            var responseData = new
            {
                success = result.success,
                message = result.message,
                product = product
            };
            WriteResponseHelper.WriteMergedResponse(context, result, responseData);
        }
        catch (Exception ex)
        {
            // 异常处理
            result.success = false;
            result.message = "获取产品详情失败: " + ex.Message;
            WriteResponseHelper.WriteResponse(context, result);
        }
    }

    #endregion

    #region 购物车相关API

    /// <summary>
    /// 获取购物车列�?    /// 获取当前登录用户的购物车商品列表
    /// 需要验证用户Token
    /// </summary>
    /// <remarks>
    /// 接口类型：WebMethod（静态方法）
    /// 请求方式：POST
    /// 请求Header：需要包含有效的Token
    /// 请求参数：无
    /// 
    /// 返回数据格式�?    /// {
    ///   "success": true,
    ///   "message": "获取购物车列表成�?,
    ///   "list": [
    ///     {
    ///       "id": 1,
    ///       "user_id": "openid123456",
    ///       "product_id": 1,
    ///       "product_name": "产品名称",
    ///       "quantity": 2,
    ///       "price": 99.99,
    ///       "subtotal": 199.98
    ///     },
    ///     ...
    ///   ],
    ///   "totalAmount": 299.97
    /// }
    /// 
    /// 返回数据格式（Token无效）：
    /// {
    ///   "success": false,
    ///   "message": "Token验证失败信息"
    /// }
    /// 
    /// 返回数据格式（失败）�?    /// {
    ///   "success": false,
    ///   "message": "获取购物车列表失�? 错误信息"
    /// }
    /// </remarks>
    [WebMethod]
    public static void GetCartList()
    {
        // 初始化返回结果对�?        var result = new SsdyzCCL.AjResult.AjResult();
        // 获取HTTP上下�?        var context = RequestHelper.GetContext(result);
        if (context == null)
        {
            return;
        }

        try
        {
            // 验证token获取用户ID
            var validation = TokenValidator.ValidateFromRequest();
            if (!validation.Success)
            {
                result.success = false;
                result.message = validation.Message;
                WriteResponseHelper.WriteResponse(context, result);
                return;
            }

            // 获取用户ID（微信openid�?            string userId = validation.OpenId;
            // 调用BLL层获取用户购物车列表
            var cartList = BLLsHelper.cartBLL().GetListByUserId(userId);

            // 计算购物车商品总金�?            decimal totalAmount = 0;
            foreach (var item in cartList)
            {
                totalAmount += item.subtotal;
            }

            result.success = true;
            result.message = "获取购物车列表成�?;
            // 构建响应数据对象
            var responseData = new
            {
                success = result.success,
                message = result.message,
                list = cartList,
                totalAmount = totalAmount
            };
            WriteResponseHelper.WriteMergedResponse(context, result, responseData);
        }
        catch (Exception ex)
        {
            // 异常处理
            result.success = false;
            result.message = "获取购物车列表失�? " + ex.Message;
            WriteResponseHelper.WriteResponse(context, result);
        }
    }

    /// <summary>
    /// 添加到购物车
    /// 将指定数量的商品添加到当前用户的购物�?    /// 需要验证用户Token
    /// </summary>
    /// <remarks>
    /// 接口类型：WebMethod（静态方法）
    /// 请求方式：POST
    /// 请求Header：需要包含有效的Token
    /// 请求参数（JSON格式）：
    /// - productId: 产品ID（整数，必填�?    /// - quantity: 购买数量（整数，必填，必须大�?�?    /// 
    /// 返回数据格式（成功）�?    /// {
    ///   "success": true,
    ///   "message": "添加到购物车成功"
    /// }
    /// 
    /// 返回数据格式（失败）�?    /// {
    ///   "success": false,
    ///   "message": "添加到购物车失败，可能是库存不足" �?"添加到购物车失败: 错误信息"
    /// }
    /// 
    /// 返回数据格式（Token无效）：
    /// {
    ///   "success": false,
    ///   "message": "Token验证失败信息"
    /// }
    /// 
    /// 注意事项�?    /// - 添加前会检查商品库存是否充�?    /// - 如果购物车中已存在该商品，会累加数量
    /// </remarks>
    [WebMethod]
    public static void AddToCart()
    {
        // 初始化返回结果对�?        var result = new SsdyzCCL.AjResult.AjResult();
        // 获取HTTP上下�?        var context = RequestHelper.GetContext(result);
        if (context == null)
        {
            return;
        }

        try
        {
            // 验证token获取用户ID
            var validation = TokenValidator.ValidateFromRequest();
            if (!validation.Success)
            {
                result.success = false;
                result.message = validation.Message;
                WriteResponseHelper.WriteResponse(context, result);
                return;
            }

            // 获取用户ID（微信openid�?            string userId = validation.OpenId;
            // 获取请求体内�?            string requestBody = RequestHelper.GetRequestBody(context, result);
            // 解析JSON请求数据
            JObject jsonData = RequestHelper.ParseRequestBody(requestBody, result, context);

            // 验证必填参数productId
            if (!RequestHelper.ValidateParameter(jsonData, "productId", result, context))
            {
                return;
            }

            // 验证必填参数quantity
            if (!RequestHelper.ValidateParameter(jsonData, "quantity", result, context))
            {
                return;
            }

            // 获取产品ID和购买数�?            int productId = jsonData["productId"].ToObject<int>();
            int quantity = jsonData["quantity"].ToObject<int>();

            // 调用BLL层添加到购物�?            bool success = BLLsHelper.cartBLL().AddToCart(userId, productId, quantity);
            if (success)
            {
                result.success = true;
                result.message = "添加到购物车成功";
            }
            else
            {
                result.success = false;
                result.message = "添加到购物车失败，可能是库存不足";
            }
            WriteResponseHelper.WriteResponse(context, result);
        }
        catch (Exception ex)
        {
            // 异常处理
            result.success = false;
            result.message = "添加到购物车失败: " + ex.Message;
            WriteResponseHelper.WriteResponse(context, result);
        }
    }

    /// <summary>
    /// 删除购物车项
    /// 从购物车中删除指定的商品�?    /// 需要验证用户Token
    /// </summary>
    /// <remarks>
    /// 接口类型：WebMethod（静态方法）
    /// 请求方式：POST
    /// 请求Header：需要包含有效的Token
    /// 请求参数（JSON格式）：
    /// - cartId: 购物车项ID（整数，必填�?    /// 
    /// 返回数据格式（成功）�?    /// {
    ///   "success": true,
    ///   "message": "删除购物车项成功"
    /// }
    /// 
    /// 返回数据格式（失败）�?    /// {
    ///   "success": false,
    ///   "message": "删除购物车项失败" �?"删除购物车项失败: 错误信息"
    /// }
    /// 
    /// 返回数据格式（Token无效）：
    /// {
    ///   "success": false,
    ///   "message": "Token验证失败信息"
    /// }
    /// </remarks>
    [WebMethod]
    public static void DeleteCartItem()
    {
        // 初始化返回结果对�?        var result = new SsdyzCCL.AjResult.AjResult();
        // 获取HTTP上下�?        var context = RequestHelper.GetContext(result);
        if (context == null)
        {
            return;
        }

        try
        {
            // 验证token获取用户ID
            var validation = TokenValidator.ValidateFromRequest();
            if (!validation.Success)
            {
                result.success = false;
                result.message = validation.Message;
                WriteResponseHelper.WriteResponse(context, result);
                return;
            }

            // 获取请求体内�?            string requestBody = RequestHelper.GetRequestBody(context, result);
            // 解析JSON请求数据
            JObject jsonData = RequestHelper.ParseRequestBody(requestBody, result, context);

            // 验证必填参数cartId
            if (!RequestHelper.ValidateParameter(jsonData, "cartId", result, context))
            {
                return;
            }

            // 获取购物车项ID
            int cartId = jsonData["cartId"].ToObject<int>();
            // 调用BLL层删除购物车�?            bool success = BLLsHelper.cartBLL().Delete(cartId);
            if (success)
            {
                result.success = true;
                result.message = "删除购物车项成功";
            }
            else
            {
                result.success = false;
                result.message = "删除购物车项失败";
            }
            WriteResponseHelper.WriteResponse(context, result);
        }
        catch (Exception ex)
        {
            // 异常处理
            result.success = false;
            result.message = "删除购物车项失败: " + ex.Message;
            WriteResponseHelper.WriteResponse(context, result);
        }
    }

    #endregion

    #region 订单相关API

    /// <summary>
    /// 创建订单
    /// 根据当前用户的购物车商品创建订单
    /// 创建成功后清空购物车
    /// 需要验证用户Token
    /// </summary>
    /// <remarks>
    /// 接口类型：WebMethod（静态方法）
    /// 请求方式：POST
    /// 请求Header：需要包含有效的Token
    /// 请求参数：无
    /// 
    /// 返回数据格式（成功）�?    /// {
    ///   "success": true,
    ///   "message": "创建订单成功",
    ///   "orderNo": "ORDER202401011200001"
    /// }
    /// 
    /// 返回数据格式（购物车为空）：
    /// {
    ///   "success": false,
    ///   "message": "购物车为�?
    /// }
    /// 
    /// 返回数据格式（失败）�?    /// {
    ///   "success": false,
    ///   "message": "创建订单失败" �?"创建订单失败: 错误信息"
    /// }
    /// 
    /// 返回数据格式（Token无效）：
    /// {
    ///   "success": false,
    ///   "message": "Token验证失败信息"
    /// }
    /// 
    /// 业务流程�?    /// 1. 验证用户Token
    /// 2. 获取用户购物车列�?    /// 3. 检查购物车是否为空
    /// 4. 调用BLL层创建订单（生成订单号、保存订单主表、保存订单明细、扣减库存）
    /// 5. 清空购物�?    /// 6. 返回订单�?    /// </remarks>
    [WebMethod]
    public static void CreateOrder()
    {
        // 初始化返回结果对�?        var result = new SsdyzCCL.AjResult.AjResult();
        // 获取HTTP上下�?        var context = RequestHelper.GetContext(result);
        if (context == null)
        {
            return;
        }

        try
        {
            // 验证token获取用户ID
            var validation = TokenValidator.ValidateFromRequest();
            if (!validation.Success)
            {
                result.success = false;
                result.message = validation.Message;
                WriteResponseHelper.WriteResponse(context, result);
                return;
            }

            // 获取用户ID（微信openid�?            string userId = validation.OpenId;
            
            // 获取用户购物车列�?            var cartList = BLLsHelper.cartBLL().GetListByUserId(userId);
            // 检查购物车是否为空
            if (cartList == null || cartList.Count == 0)
            {
                result.success = false;
                result.message = "购物车为�?;
                WriteResponseHelper.WriteResponse(context, result);
                return;
            }

            // 调用BLL层创建订�?            string orderNo = BLLsHelper.ordersBLL().CreateOrder(userId, cartList);
            // 检查订单是否创建成�?            if (string.IsNullOrEmpty(orderNo))
            {
                result.success = false;
                result.message = "创建订单失败";
                WriteResponseHelper.WriteResponse(context, result);
                return;
            }

            result.success = true;
            result.message = "创建订单成功";
            // 构建响应数据对象
            var responseData = new
            {
                success = result.success,
                message = result.message,
                orderNo = orderNo
            };
            WriteResponseHelper.WriteMergedResponse(context, result, responseData);
        }
        catch (Exception ex)
        {
            // 异常处理
            result.success = false;
            result.message = "创建订单失败: " + ex.Message;
            WriteResponseHelper.WriteResponse(context, result);
        }
    }

    /// <summary>
    /// 获取订单列表
    /// 获取当前登录用户的订单列�?    /// 需要验证用户Token
    /// </summary>
    /// <remarks>
    /// 接口类型：WebMethod（静态方法）
    /// 请求方式：POST
    /// 请求Header：需要包含有效的Token
    /// 请求参数（JSON格式）：
    /// - pageSize: 每页记录数（整数，可选，默认�?0�?    /// - pageIndex: 当前页码（整数，可选，默认�?�?    /// 
    /// 返回数据格式�?    /// {
    ///   "success": true,
    ///   "message": "获取订单列表成功",
    ///   "list": [
    ///     {
    ///       "order_no": "ORDER202401011200001",
    ///       "user_id": "openid123456",
    ///       "total_amount": 299.99,
    ///       "status": "pending",
    ///       "payment_method": null,
    ///       "created_at": "2024-01-01T00:00:00"
    ///     },
    ///     ...
    ///   ]
    /// }
    /// 
    /// 返回数据格式（Token无效）：
    /// {
    ///   "success": false,
    ///   "message": "Token验证失败信息"
    /// }
    /// 
    /// 返回数据格式（失败）�?    /// {
    ///   "success": false,
    ///   "message": "获取订单列表失败: 错误信息"
    /// }
    /// </remarks>
    [WebMethod]
    public static void GetOrderList()
    {
        // 初始化返回结果对�?        var result = new SsdyzCCL.AjResult.AjResult();
        // 获取HTTP上下�?        var context = RequestHelper.GetContext(result);
        if (context == null)
        {
            return;
        }

        try
        {
            // 验证token获取用户ID
            var validation = TokenValidator.ValidateFromRequest();
            if (!validation.Success)
            {
                result.success = false;
                result.message = validation.Message;
                WriteResponseHelper.WriteResponse(context, result);
                return;
            }

            // 获取用户ID（微信openid�?            string userId = validation.OpenId;
            // 获取请求体内�?            string requestBody = RequestHelper.GetRequestBody(context, result);
            // 解析JSON请求数据
            JObject jsonData = RequestHelper.ParseRequestBody(requestBody, result, context);

            // 获取每页记录数，默认�?0
            int pageSize = 10;
            if (jsonData["pageSize"] != null)
            {
                pageSize = jsonData["pageSize"].ToObject<int>();
            }

            // 获取当前页码，默认为1
            int pageIndex = 1;
            if (jsonData["pageIndex"] != null)
            {
                pageIndex = jsonData["pageIndex"].ToObject<int>();
            }

            // 调用BLL层获取用户订单列�?            var orderList = BLLsHelper.ordersBLL().GetListByUserId(userId, pageSize, pageIndex);

            result.success = true;
            result.message = "获取订单列表成功";
            // 构建响应数据对象
            var responseData = new
            {
                success = result.success,
                message = result.message,
                list = orderList
            };
            WriteResponseHelper.WriteMergedResponse(context, result, responseData);
        }
        catch (Exception ex)
        {
            // 异常处理
            result.success = false;
            result.message = "获取订单列表失败: " + ex.Message;
            WriteResponseHelper.WriteResponse(context, result);
        }
    }

    /// <summary>
    /// 获取订单详情
    /// 根据订单号获取订单的详细信息
    /// 需要验证用户Token
    /// </summary>
    /// <remarks>
    /// 接口类型：WebMethod（静态方法）
    /// 请求方式：POST
    /// 请求Header：需要包含有效的Token
    /// 请求参数（JSON格式）：
    /// - orderNo: 订单号（字符串，必填�?    /// 
    /// 返回数据格式�?    /// {
    ///   "success": true,
    ///   "message": "获取订单详情成功",
    ///   "order": {
    ///     "order_no": "ORDER202401011200001",
    ///     "user_id": "openid123456",
    ///     "total_amount": 299.99,
    ///     "status": "pending",
    ///     "payment_method": null,
    ///     "created_at": "2024-01-01T00:00:00"
    ///   }
    /// }
    /// 
    /// 返回数据格式（订单不存在）：
    /// {
    ///   "success": false,
    ///   "message": "订单不存�?
    /// }
    /// 
    /// 返回数据格式（Token无效）：
    /// {
    ///   "success": false,
    ///   "message": "Token验证失败信息"
    /// }
    /// 
    /// 返回数据格式（失败）�?    /// {
    ///   "success": false,
    ///   "message": "获取订单详情失败: 错误信息"
    /// }
    /// </remarks>
    [WebMethod]
    public static void GetOrderDetail()
    {
        // 初始化返回结果对�?        var result = new SsdyzCCL.AjResult.AjResult();
        // 获取HTTP上下�?        var context = RequestHelper.GetContext(result);
        if (context == null)
        {
            return;
        }

        try
        {
            // 验证token获取用户ID
            var validation = TokenValidator.ValidateFromRequest();
            if (!validation.Success)
            {
                result.success = false;
                result.message = validation.Message;
                WriteResponseHelper.WriteResponse(context, result);
                return;
            }

            // 获取请求体内�?            string requestBody = RequestHelper.GetRequestBody(context, result);
            // 解析JSON请求数据
            JObject jsonData = RequestHelper.ParseRequestBody(requestBody, result, context);

            // 验证必填参数orderNo
            if (!RequestHelper.ValidateParameter(jsonData, "orderNo", result, context))
            {
                return;
            }

            // 获取订单�?            string orderNo = jsonData["orderNo"].ToString();
            // 调用BLL层根据订单号获取订单详情
            var order = BLLsHelper.ordersBLL().GetModelByOrderNo(orderNo);

            // 判断订单是否存在
            if (order == null)
            {
                result.success = false;
                result.message = "订单不存�?;
                WriteResponseHelper.WriteResponse(context, result);
                return;
            }

            result.success = true;
            result.message = "获取订单详情成功";
            // 构建响应数据对象
            var responseData = new
            {
                success = result.success,
                message = result.message,
                order = order
            };
            WriteResponseHelper.WriteMergedResponse(context, result, responseData);
        }
        catch (Exception ex)
        {
            // 异常处理
            result.success = false;
            result.message = "获取订单详情失败: " + ex.Message;
            WriteResponseHelper.WriteResponse(context, result);
        }
    }

    /// <summary>
    /// 微信支付
    /// 对指定订单进行微信支�?    /// 当前为模拟实现，实际应调用微信支付API
    /// 需要验证用户Token
    /// </summary>
    /// <remarks>
    /// 接口类型：WebMethod（静态方法）
    /// 请求方式：POST
    /// 请求Header：需要包含有效的Token
    /// 请求参数（JSON格式）：
    /// - orderNo: 订单号（字符串，必填�?    /// 
    /// 返回数据格式（成功）�?    /// {
    ///   "success": true,
    ///   "message": "支付成功",
    ///   "orderNo": "ORDER202401011200001"
    /// }
    /// 
    /// 返回数据格式（订单不存在）：
    /// {
    ///   "success": false,
    ///   "message": "订单不存�?
    /// }
    /// 
    /// 返回数据格式（订单状态不正确）：
    /// {
    ///   "success": false,
    ///   "message": "订单状态不正确"
    /// }
    /// 
    /// 返回数据格式（支付失败）�?    /// {
    ///   "success": false,
    ///   "message": "支付失败"
    /// }
    /// 
    /// 返回数据格式（Token无效）：
    /// {
    ///   "success": false,
    ///   "message": "Token验证失败信息"
    /// }
    /// 
    /// 返回数据格式（失败）�?    /// {
    ///   "success": false,
    ///   "message": "支付失败: 错误信息"
    /// }
    /// 
    /// 注意事项�?    /// - 只有待付�?pending)状态的订单才能进行支付
    /// - 支付成功后订单状态会更新为已付款(paid)
    /// - TODO: 需要接入真实的微信支付API
    /// </remarks>
    [WebMethod]
    public static void WechatPay()
    {
        // 初始化返回结果对�?        var result = new SsdyzCCL.AjResult.AjResult();
        // 获取HTTP上下�?        var context = RequestHelper.GetContext(result);
        if (context == null)
        {
            return;
        }

        try
        {
            // 验证token获取用户ID
            var validation = TokenValidator.ValidateFromRequest();
            if (!validation.Success)
            {
                result.success = false;
                result.message = validation.Message;
                WriteResponseHelper.WriteResponse(context, result);
                return;
            }

            // 获取用户ID（微信openid�?            string userId = validation.OpenId;
            // 获取请求体内�?            string requestBody = RequestHelper.GetRequestBody(context, result);
            // 解析JSON请求数据
            JObject jsonData = RequestHelper.ParseRequestBody(requestBody, result, context);

            // 验证必填参数orderNo
            if (!RequestHelper.ValidateParameter(jsonData, "orderNo", result, context))
            {
                return;
            }

            // 获取订单�?            string orderNo = jsonData["orderNo"].ToString();
            // 调用BLL层根据订单号获取订单详情
            var order = BLLsHelper.ordersBLL().GetModelByOrderNo(orderNo);

            // 判断订单是否存在
            if (order == null)
            {
                result.success = false;
                result.message = "订单不存�?;
                WriteResponseHelper.WriteResponse(context, result);
                return;
            }

            // 检查订单状态，只有待付款状态的订单才能支付
            if (order.status != "pending")
            {
                result.success = false;
                result.message = "订单状态不正确";
                WriteResponseHelper.WriteResponse(context, result);
                return;
            }

            // TODO: 这里实现微信支付逻辑
            // 1. 调用微信支付API生成支付参数
            // 2. 返回支付参数给前�?
            // 模拟支付成功，更新订单支付信�?            bool paySuccess = BLLsHelper.ordersBLL().UpdatePaymentInfo(orderNo, "wechat", "test_transaction_id");

            if (paySuccess)
            {
                result.success = true;
                result.message = "支付成功";
                // 构建响应数据对象
                var responseData = new
                {
                    success = result.success,
                    message = result.message,
                    orderNo = orderNo
                };
                WriteResponseHelper.WriteMergedResponse(context, result, responseData);
            }
            else
            {
                result.success = false;
                result.message = "支付失败";
                WriteResponseHelper.WriteResponse(context, result);
            }
        }
        catch (Exception ex)
        {
            // 异常处理
            result.success = false;
            result.message = "支付失败: " + ex.Message;
            WriteResponseHelper.WriteResponse(context, result);
        }
    }

    #endregion
}
