using System;
using System.Collections.Generic;
using System.Linq;
using System.Web;
using System.Web.UI;
using System.Web.UI.WebControls;
using System.Web.Services;
using Newtonsoft.Json;
using Newtonsoft.Json.Linq;
using xiaochengxu.Helpers;
using cf.BLL;
using cf.Model;

public partial class AppUpdate_appupdate : System.Web.UI.Page
{
    protected void Page_Load(object sender, EventArgs e)
    {

    }

    [WebMethod]
    public static void CheckAppUpdate()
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

            if (!RequestHelper.ValidateParameter(jsonData, "platform", result, context))
            {
                return;
            }

            if (!RequestHelper.ValidateParameter(jsonData, "currentVersion", result, context))
            {
                return;
            }

            if (!RequestHelper.ValidateParameter(jsonData, "currentVersionCode", result, context))
            {
                return;
            }

            string platform = jsonData["platform"].ToString();
            string currentVersion = jsonData["currentVersion"].ToString();
            int currentVersionCode = jsonData["currentVersionCode"].ToObject<int>();

            string appid = "";
            if (jsonData["appid"] != null)
            {
                appid = jsonData["appid"].ToString();
            }

            string strWhere = "status = 1";
            if (!string.IsNullOrEmpty(platform))
            {
                strWhere += " and platform = '" + platform + "'";
            }

            var latestVersionList = BLLsHelper.app_versionBLL().GetList(1, strWhere, "version_code desc");

            if (latestVersionList == null || latestVersionList.Count == 0)
            {
                result.success = false;
                result.message = "no version info";
                WriteResponseHelper.WriteResponse(context, result);
                return;
            }

            app_versionModel latestVersion = latestVersionList[0];
            int latestVersionCode = latestVersion.version_code;
            bool hasUpdate = latestVersionCode > currentVersionCode;

            result.success = true;
            result.message = "check update ok";
            var responseData = new
            {
                hasUpdate = hasUpdate,
                version = latestVersion.version,
                versionCode = latestVersionCode,
                downloadUrl = latestVersion.download_url,
                updateContent = latestVersion.update_content,
                forceUpdate = latestVersion.force_update,
                fileSize = latestVersion.file_size,
                updateTime = latestVersion.update_time.HasValue ? latestVersion.update_time.Value.ToString("yyyy-MM-dd HH:mm:ss") : ""
            };
            WriteResponseHelper.WriteMergedResponse(context, result, responseData);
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
            result.message = "check failed: " + ex.Message;
            WriteResponseHelper.WriteResponse(context, result);
        }
    }
}