using System;
using System.IO;
using System.Web;
using Newtonsoft.Json.Linq;

namespace xiaochengxu.Helpers
{
    public static class RequestHelper
    {
        public static HttpContext GetContext(SsdyzCCL.AjResult.AjResult result)
        {
            var context = HttpContext.Current;
            if (context == null)
            {
                result.message = "Context 不能为空";
                WriteResponseHelper.WriteResponse(context, result);
                return null;
            }
            return context;
        }

        public static string GetRequestBody(HttpContext context, SsdyzCCL.AjResult.AjResult result)
        {
            string requestBody;
            using (var reader = new StreamReader(context.Request.InputStream))
            {
                context.Request.InputStream.Position = 0;
                requestBody = reader.ReadToEnd();
            }

            if (string.IsNullOrWhiteSpace(requestBody))
            {
                result.message = "No request body";
                WriteResponseHelper.WriteResponse(context, result);
                return null;
            }

            return requestBody;
        }

        public static JObject ParseRequestBody(string requestBody, SsdyzCCL.AjResult.AjResult result, HttpContext context)
        {
            try
            {
                return JObject.Parse(requestBody);
            }
            catch (Exception ex)
            {
                //result.message = "JSON格式错误：" + ex.Message;
                result.message="json error:"+ex.Message;
                WriteResponseHelper.WriteResponse(context, result);
                return null;
            }
        }

        public static bool ValidateParameter(JObject jsonData, string parameterName, SsdyzCCL.AjResult.AjResult result, HttpContext context)
        {
            if (jsonData[parameterName] == null)
            {
                result.message = "Missing required parameter: " + parameterName;
                WriteResponseHelper.WriteResponse(context, result);
                return false;
            }
            return true;
        }
    }
}