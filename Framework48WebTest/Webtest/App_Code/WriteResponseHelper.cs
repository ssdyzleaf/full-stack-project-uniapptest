using Newtonsoft.Json;
using Newtonsoft.Json.Linq;
using SsdyzCCL.AjResult;
using System.Web;

namespace xiaochengxu.Helpers
{
    public static class WriteResponseHelper
    {
        public static object MergeObjects(object source, object additional)
        {
            JObject sourceJObject = JObject.FromObject(source);
            JObject additionalJObject = JObject.FromObject(additional);
            sourceJObject.Merge(additionalJObject, new JsonMergeSettings
            {
                MergeArrayHandling = MergeArrayHandling.Union,
                MergeNullValueHandling = MergeNullValueHandling.Merge
            });
            return sourceJObject.ToObject<dynamic>();
        }

        public static void WriteResponse(HttpContext context, object result)
        {
            context.Response.Write(JsonConvert.SerializeObject(result));
            context.Response.Flush();
            context.Response.SuppressContent = true;
            context.ApplicationInstance.CompleteRequest();
        }

        public static void WriteMergedResponse(HttpContext context, object source, object additional)
        {
            var mergedResult = MergeObjects(source, additional);
            WriteResponse(context, mergedResult);
        }
    }
}