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
using System.Xml.Linq;
using SsdyzCCL.weixinhelper;
using SsdyzCCL.weixinhelper.gongzhonghaopage;
using Newtonsoft.Json;
using SsdyzCCL.TokenService;
using xiaochengxu.Helpers;
using System.Text;
using cf.Model;

public partial class xiaochengxu_login : System.Web.UI.Page
{
    protected void Page_Load(object sender, EventArgs e)
    {

    }
    [WebMethod]
   
    public static void Login()
    {
        // Implement login logic here

        var result = new SsdyzCCL.AjResult.AjResult();
        var context = RequestHelper.GetContext(result);
        if (context == null)
        {
            return;
        }

        try
        {
            string requestBody = RequestHelper.GetRequestBody(context, result);

            JObject requestData = RequestHelper.ParseRequestBody(requestBody, result, context);

            if (!RequestHelper.ValidateParameter(requestData, "code", result, context))
            {
                return;
            }

            var code = requestData["code"].ToString();
            JObject userinfojsonobj = null;
            string userinfo = null;
            if (requestData["userinfo"] != null)
            {
                userinfojsonobj = requestData["userinfo"] as JObject;
                userinfo = userinfojsonobj.ToString();
            }

            wxlogin wxlogin = new wxlogin(WeixinConfig.AppId, WeixinConfig.AppSecret);
            var loginResult = wxlogin.GetAccesstoken_Xiaochengxu(code);
            var openid = loginResult.openid;

            var userid = 0;
            if (loginResult.success)
            {
            }
            else
            {
                var backlist_fail = new
                {
                    errmsg = loginResult.errmsg
                };
                result.messagejson = JsonConvert.SerializeObject(backlist_fail);
                result.message = "Login failed";
                WriteResponseHelper.WriteResponse(context, result);
            }

            var secret = ConfigurationManager.AppSettings["JwtSecret"];
            if (string.IsNullOrWhiteSpace(secret))
            {
                result.message = "jwtsecret缺少";
                WriteResponseHelper.WriteResponse(context, result);
            }

            var svc = new TokenService(secret);
            var additionalClaims = new Dictionary<string, object>
            {
                { "selfziduan", "myselfziduan" },
                { "selfziduan1", "myselfziduan1" }
            };
            if (userinfojsonobj["nickName"] != null) additionalClaims["nickName"] = userinfojsonobj["nickName"].ToString();
            if (userinfojsonobj["avatarUrl"] != null) additionalClaims["avatarUrl"] = userinfojsonobj["avatarUrl"].ToString();

            var token = svc.CreateToken(openid, userid, additionalClaims);

            result.success = true;
            var responseData = new
            {
                success = result.success,
                message = result.message,
                messagejson = result.messagejson,
                openid = openid,
                userid = userid,
                token = token
            };
            WriteResponseHelper.WriteMergedResponse(context, result, responseData);
            
        }
        catch (JsonReaderException ex)
        {
            result.message = "json格式错误: " + ex.Message;

        }
        catch (Exception ex)
        {
            result.message = "处理请求时出错: " + ex.Message;
        }

        WriteResponseHelper.WriteResponse(context, result);
       // return JsonConvert.SerializeObject(result);
    }
    [WebMethod]
    public static void GetInfoByToken()
    {
        var result = new SsdyzCCL.AjResult.AjResult();
        HttpContext context = HttpContext.Current;


        try
        {
            var request = context.Request;





            var validation = TokenValidator.ValidateFromRequest();

            if (!validation.Success)
            {
                result.message = validation.Message;
                result.success = false;
                result.errcode = "0000";
                //var responseJson = JsonConvert.SerializeObject(result);
                //context.Response.Write(responseJson);
                //context.Response.End();
                WriteResponseHelper.WriteResponse(context, result);
                return;
            }


            string openid = validation.OpenId;
            int userid = validation.UserId ?? 0;

            // 从 payload 中提取自定义字段 guid / othersiteid
            string guid = null;
            string othersiteid = null;
            var payload = validation.Payload;
            if (payload != null)
            {
                if (payload["guid"] != null) guid = payload["guid"].ToString();
                if (payload["othersiteid"] != null) othersiteid = payload["othersiteid"].ToString();
            }

            var back = new
            {
                openid = openid,
                userid = userid,
                guid = guid,
                othersiteid = othersiteid,
                payload = payload // JObject���ᱻ���л�Ϊ JSON �ַ���
            };

           // result.messagejson = JsonConvert.SerializeObject(back);
            result.success = true;
            // var responseJson = JsonConvert.SerializeObject(result);
            //context.Response.Write(responseJson);
            //context.Response.End();

            WriteResponseHelper.WriteMergedResponse(context, result, back);
        }
        catch (Exception ex)
        {
            result.message = "验证 token 时发生异常: " + ex.Message;
            result.success = false;
            WriteResponseHelper.WriteResponse(context, result);
            //var responseJson = JsonConvert.SerializeObject(result);
            //context.Response.Write(responseJson);
            //context.Response.End();
        }
    }

    /// <summary>
    /// android or ios登录，只通过手机号登录
    /// </summary>
    [WebMethod]
    public static void GetUserByPhone()
    {
        // Implement user query logic by phone number for Android

        var result = new SsdyzCCL.AjResult.AjResult();
        var context = RequestHelper.GetContext(result);
        if (context == null)
        {
            return;
        }

        try
        {
            string requestBody = RequestHelper.GetRequestBody(context, result);

            JObject requestData = RequestHelper.ParseRequestBody(requestBody, result, context);

            if (!RequestHelper.ValidateParameter(requestData, "phone", result, context))
            {
                return;
            }

            var phone = requestData["phone"].ToString();

            // 模拟根据手机号查询数据库查找用户信息
            // 实际项目中，这里应该连接数据库执行查询操作
            // 例如：SELECT * FROM Users WHERE Phone = @phone
            
            // 模拟查询结果
            var userInfo = new
            {
                id = 1,
                phone = phone,
                name = "用户名称",
                avatar = "https://example.com/avatar.jpg",
                // 其他用户信息字段
            };

            
            var secret = ConfigurationManager.AppSettings["JwtSecret"];
            if (string.IsNullOrWhiteSpace(secret))
            {
                result.message = "jwtsecret缺少";
                WriteResponseHelper.WriteResponse(context, result);
            }

            var svc = new TokenService(secret);
            var additionalClaims = new Dictionary<string, object>
            {
                { "selfziduan", "myselfziduan" },
                { "selfziduan1", "myselfziduan1" }
            };
           
            var  openid="testopenid";
            var userid=0;
            var token = svc.CreateToken(openid, userid, additionalClaims);

            result.success = true;
            var responseData = new
            {
                success = result.success,
                message = result.message,
                messagejson = result.messagejson,
                openid = openid,
                userid = userid,
                token = token
            };
            WriteResponseHelper.WriteMergedResponse(context, result, responseData);
            return;
        }
        catch (JsonReaderException ex)
        {
            result.message = "json格式错误: " + ex.Message;
        }
        catch (Exception ex)
        {
            result.message = "处理请求时出错: " + ex.Message;
        }

        WriteResponseHelper.WriteResponse(context, result);
    }

    /// <summary>
    /// 获取日志列表
    /// 
    // {
//   "gettype": "fenyelist", // 可选值："count"(获取总数), "top"(获取前N条), "fenyelist"(分页获取)
//   "where": {
//     "wheretype": "default", // 搜索条件类型，目前仅支持"default"
//     "id": "123", // 可选，日志ID
//     "ordernum": "202301010001", // 可选，订单号
//     "addtime": "2023-01-01", // 可选，日期时间，支持多种格式：yyyy-MM-dd, yyyy/MM/dd, yyyy.MM.dd, yyyy-MM-dd HH:mm:ss等
//     "message": "错误信息" // 可选，消息内容，支持模糊搜索
//   },
//   "top": 10, // 当gettype为"top"时有效，指定返回前N条记录
//   "currentPage": 1, // 当gettype为"fenyelist"时有效，当前页码
//   "pageSize": 10, // 当gettype为"fenyelist"时有效，每页记录数
//   "orderby": "id desc" // 排序方式，默认为"id desc"
// }
    /// </summary>
    [WebMethod]
    public static void GetLogList()
    {
        var result = new SsdyzCCL.AjResult.AjResult();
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

                    // ordernum 字段搜索
                    if (searchm["ordernum"] != null && !string.IsNullOrEmpty(searchm["ordernum"].ToString()))
                    {
                        sqlwhere.Append(" and ordernum ='");
                        sqlwhere.Append(searchm["ordernum"].ToString());
                        sqlwhere.Append("'");
                    }

                    // addtime 字段搜索
                    if (searchm["addtime"] != null && !string.IsNullOrEmpty(searchm["addtime"].ToString()))
                    {
                        string dateStr = searchm["addtime"].ToString();
                        DateTime searchDate;

                        // 尝试解析多种日期格式
                        string[] dateFormats = { "yyyy-MM-dd", "yyyy/MM/dd", "yyyy.MM.dd", "yyyy-MM-dd HH:mm:ss", "yyyy/MM/dd HH:mm:ss", "yyyy.MM.dd HH:mm:ss" };
                        if (DateTime.TryParseExact(dateStr, dateFormats, System.Globalization.CultureInfo.InvariantCulture, System.Globalization.DateTimeStyles.None, out searchDate))
                        {
                            // 使用SQL函数进行年月日精准查询
                            int year = searchDate.Year;
                            int month = searchDate.Month;
                            int day = searchDate.Day;
                            sqlwhere.Append(" and YEAR(addtime) = ").Append(year).Append(" and MONTH(addtime) = ").Append(month).Append(" and DAY(addtime) = ").Append(day);
                        }
                        else if (DateTime.TryParse(dateStr, out searchDate))
                        {
                            // 如果尝试解析多种格式失败，使用默认解析
                            int year = searchDate.Year;
                            int month = searchDate.Month;
                            int day = searchDate.Day;
                            sqlwhere.Append(" and YEAR(addtime) = ").Append(year).Append(" and MONTH(addtime) = ").Append(month).Append(" and DAY(addtime) = ").Append(day);
                        }
                        else
                        {
                            // 不是有效时间格式，返回错误
                            result.success = false;
                            result.message = "addtime参数不是有效的日期格式";
                            WriteResponseHelper.WriteResponse(context, result);
                            return;
                        }
                    }

                    // message 字段搜索
                    if (searchm["message"] != null && !string.IsNullOrEmpty(searchm["message"].ToString()))
                    {
                        sqlwhere.Append(" and message like '%");
                        sqlwhere.Append(searchm["message"].ToString());
                        sqlwhere.Append("%'");
                    }
                    break;
            }

            #endregion

            // 根据gettype返回不同的数据
            switch (gettype)
            {
                case "count":
                    // 返回总记录数
                    int total = cf.BLL.BLLsHelper.cf_logBLL().GetCount(sqlwhere.ToString());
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
                    var topOrderby = "id desc";
                    if (jsonData["orderby"] != null)
                    {
                        topOrderby = jsonData["orderby"].ToString();
                    }

                    var topList = cf.BLL.BLLsHelper.cf_logBLL().GetList(top, sqlwhere.ToString(), topOrderby);
                    var topResponse = new { success = true, list = topList };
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
                    var fenyeOrderby = "id desc";
                    if (jsonData["orderby"] != null)
                    {
                        fenyeOrderby = jsonData["orderby"].ToString();
                    }

                    var list = cf.BLL.BLLsHelper.cf_logBLL().GetListByPage(pageSize, currentPage, sqlwhere.ToString(), fenyeOrderby);
                    var fenyeResponse = new { success = true, list = list };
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

    [WebMethod]
    public static void AddLog()
    {
        var result = new SsdyzCCL.AjResult.AjResult();
        var context = RequestHelper.GetContext(result);
        if (context == null)
        {
            return;
        }

        try
        {
            string requestBody = RequestHelper.GetRequestBody(context, result);

            // 反序列化成log实体类
            // 使用cf_logModel实体类
            cf_logModel logEntity = JsonConvert.DeserializeObject<cf_logModel>(requestBody);

            if (logEntity == null)
            {
                result.message = "Invalid log data";
                WriteResponseHelper.WriteResponse(context, result);
                return;
            }
            logEntity.ordernum = Guid.NewGuid().ToString("N"); // 生成32位GUID作为订单号
            // 添加日志到数据库
            // 实际项目中，这里应该调用相应的BLL方法添加日志
            // 例如：BLLsHelper.cf_log().Add(logEntity);
            int addResult = cf.BLL.BLLsHelper.cf_logBLL().Add(logEntity);
            bool addSuccess = addResult > 0;

            if (addSuccess)
            {
                result.success = true;
                result.message = "添加日志成功，ID：" + addResult;
                WriteResponseHelper.WriteResponse(context, result);
            }
            else
            {
                result.success = false;
                result.message = "添加日志失败";
                WriteResponseHelper.WriteResponse(context, result);
            }
            return;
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

    [WebMethod]
    public static void LoginForGetPhoneNumber()
    {
        var result = new SsdyzCCL.AjResult.AjResult();
        var context = RequestHelper.GetContext(result);
        if (context == null)
        {
            return;
        }

        try
        {
            string requestBody = RequestHelper.GetRequestBody(context, result);

            JObject jsonData = RequestHelper.ParseRequestBody(requestBody, result, context);

            if (!RequestHelper.ValidateParameter(jsonData, "code", result, context))
            {
                return;
            }

            var code = jsonData["code"].ToString();

            // 获取头像和昵称信息
            string avatarUrl = "";
            string nickName = "";
            if (jsonData["avatarUrl"] != null)
            {
                avatarUrl = jsonData["avatarUrl"].ToString();
            }
            if (jsonData["nickName"] != null)
            {
                nickName = jsonData["nickName"].ToString();
            }

            // 调用微信API获取手机号
            // 首先获取access_token
            wxlogin wxlogin = new wxlogin(WeixinConfig.AppId, WeixinConfig.AppSecret);
            var accessToken = wxlogin.GetAccessToken_ForGetPhone();
            
            if (string.IsNullOrEmpty(accessToken))
            {
                result.success = false;
                result.message = "获取access_token失败";
                WriteResponseHelper.WriteResponse(context, result);
                return;
            }

            // 获取手机号
            WeixinPhoneInfo phoneInfo = wxlogin.GetPhoneNumber(accessToken, code);

            // 处理返回结果
            if (phoneInfo.success)
            {
                if (phoneInfo.phone_info != null)
                {
                    string phoneNumber = phoneInfo.phone_info.phoneNumber; // 完整手机号（带国家码）
                    string purePhoneNumber = phoneInfo.phone_info.purePhoneNumber; // 纯手机号
                    string countryCode = phoneInfo.phone_info.countryCode; // 国家码

                    // 暂时设置默认值
                    var openid = "test";
                    var userid = 0;

                    // 生成token
                    var secret = ConfigurationManager.AppSettings["JwtSecret"];
                    if (string.IsNullOrWhiteSpace(secret))
                    {
                        result.success = false;
                        result.message = "jwtsecret缺少";
                        WriteResponseHelper.WriteResponse(context, result);
                        return;
                    }

                    var svc = new TokenService(secret);
                    var additionalClaims = new Dictionary<string, object>
                    {
                        { "phone", purePhoneNumber},
                        { "nickName", nickName},
                        { "avatarUrl", avatarUrl}
                    };
                    var token = svc.CreateToken(openid, userid, additionalClaims);

                    // 构建响应数据
                    var phoneInfoResponse = new
                    {
                        phoneNumber = phoneNumber,
                        purePhoneNumber = purePhoneNumber,
                        countryCode = countryCode
                    };

                    result.success = true;
                    result.message = "获取手机号成功";
                    var responseData = new
                    {
                        success = result.success,
                        message = result.message,
                        phoneInfo = phoneInfoResponse,
                        openid = openid,
                        userid = userid,
                        token = token,
                        phone = purePhoneNumber,
                        nickName = nickName,
                        avatarUrl = avatarUrl
                    };
                    WriteResponseHelper.WriteMergedResponse(context, result, responseData);
                    return;
                }
                else
                {
                    result.success = false;
                    result.message = "手机号信息为空";
                    WriteResponseHelper.WriteResponse(context, result);
                    return;
                }
            }
            else
            {
                result.success = false;
                result.message = "获取手机号失败: " + phoneInfo.errmsg;
                WriteResponseHelper.WriteResponse(context, result);
                return;
            }
        }
        catch (JsonReaderException ex)
        {
            result.success = false;
            result.message = "JSON格式错误: " + ex.Message;
            WriteResponseHelper.WriteResponse(context, result);
        }
        catch (System.Net.WebException ex)
        {
            result.success = false;
            result.message = "HTTP请求失败: " + ex.Message;
            WriteResponseHelper.WriteResponse(context, result);
        }
        catch (Exception ex)
        {
            result.success = false;
            result.message = "处理请求时出错: " + ex.Message;
            WriteResponseHelper.WriteResponse(context, result);
        }
    }

}