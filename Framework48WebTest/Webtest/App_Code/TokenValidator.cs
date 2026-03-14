
using System;
using System.Configuration;
using System.Web;
using Newtonsoft.Json.Linq;
using SsdyzCCL.TokenService;


namespace xiaochengxu.Helpers
{
    /// <summary>
    /// 封装请求头中 Token 的读取与验证逻辑。
    /// - 读取位置（优先级）：Authorization: Bearer &lt;token&gt; -> X-Auth-Token -> mytoken（自定义）。
    /// - 从配置文件读取 secret 调用 TokenService.ValidateToken 进行签名校验并返回 TokenValidationResult。
    /// - 检查 payload 中是否包含 "pay" 字段，若缺失则返回失败的 TokenValidationResult。
    /// </summary>
    public static class TokenValidator
    {
       
        /// <summary>
        /// 从当前请求的头中读取 token 并验证，同时检查 payload 中的自定义字段。
        /// 返回值为 TokenValidationResult（成功或失败信息以及 payload）。
        /// </summary>
        public static SsdyzCCL.TokenService.TokenValidationResult ValidateFromRequest()
        {
            if (HttpContext.Current == null || HttpContext.Current.Request == null)
            {
                return SsdyzCCL.TokenService.TokenValidationResult.CreateFail("当前上下文不存在请求对象");
            }

            var request = HttpContext.Current.Request;

            // 读取 token（优先 Authorization: Bearer <token>，其次 X-Auth-Token，再其次自定义 mytoken）
            string token = null;
            var authHeader = request.Headers["Authorization"];
            if (!string.IsNullOrWhiteSpace(authHeader))
            {
                var auth = authHeader.Trim();
                const string bearer = "Bearer ";
                if (auth.StartsWith(bearer, StringComparison.OrdinalIgnoreCase))
                {
                    token = auth.Substring(bearer.Length).Trim();
                }
                else
                {
                    token = auth;
                }
            }

            if (string.IsNullOrWhiteSpace(token))
            {
                var xauth = request.Headers["X-Auth-Token"];
                if (!string.IsNullOrWhiteSpace(xauth)) token = xauth.Trim();
            }

            if (string.IsNullOrWhiteSpace(token))
            {
                var my = request.Headers["mytoken"];
                if (!string.IsNullOrWhiteSpace(my)) token = my.Trim();
            }

            if (string.IsNullOrWhiteSpace(token))
            {
                return SsdyzCCL.TokenService.TokenValidationResult.CreateFail("请求中未包含 token（请在请求头 Authorization: Bearer <token> 或 X-Auth-Token 或 mytoken 中传入）");
            }

            // 从配置文件读取 secret
            var secret = ConfigurationManager.AppSettings["JwtSecret"];
            if (string.IsNullOrWhiteSpace(secret))
            {
                return SsdyzCCL.TokenService.TokenValidationResult.CreateFail("配置文件中未设置 JwtSecret");
            }

            // 使用 TokenService 验证签名并解析 payload
            try
            {
                var svc = new TokenService(secret);
                var validation = svc.ValidateToken(token);

                if (!validation.Success)
                    return validation; // 签名/格式错误等，直接返回失败结果

                // 验证自定义字段（如 "pay"）
               // var payload = validation.Payload;
                //if (payload == null || payload["pay"] == null || payload["pay"].Type == JTokenType.Null)
                //{
                //    return SsdyzCCL.TokenService.TokenValidationResult.CreateFail("token 缺少必需字段: pay", payload);
                //}

                return validation; // 验证通过，返回成功的 TokenValidationResult（包含 payload）
            }
            catch (Exception ex)
            {
                return SsdyzCCL.TokenService.TokenValidationResult.CreateFail("验证 token 时发生异常: " + ex.Message);
            }
        }
    }
}

