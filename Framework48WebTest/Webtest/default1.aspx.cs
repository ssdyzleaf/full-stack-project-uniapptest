using System;
using System.Collections.Generic;
using System.Linq;
using System.Web;
using System.Web.UI;
using System.Web.UI.WebControls;
using cf.Model;
using cf.BLL;

    public partial class _default : System.Web.UI.Page
    {
        protected void Page_Load(object sender, EventArgs e)
        {

        }

        protected void btnSubmit_Click(object sender, EventArgs e)
        {
            try
            {
                app_versionModel model = new app_versionModel();

                // 设置默认数据
                model.platform = "android";
                model.version = "1.0.1";
                model.version_code = 101;
                model.download_url = "http://192.168.110.149:8005/AppUpdate/apk/__UNI__40F44D1__20260211174705_1.0.1.apk";
                model.update_content = "1.0.1版本 1. 修复已知bug\n2. 优化用户体验\n3. 新增功能";
                model.force_update = false;
                model.status = true;
                model.file_size = 10240000; // 10MB
                model.create_time = DateTime.Now;
                model.update_time = DateTime.Now;

                app_versionBLL bll = new app_versionBLL();
                int newId = bll.Add(model);

                if (newId > 0)
                {
                    ShowMessage("添加版本成功，ID: " + newId, true);
                }
                else
                {
                    ShowMessage("添加版本失败", false);
                }
            }
            catch (Exception ex)
            {
                ShowMessage("添加版本时出错: " + ex.Message, false);
            }
        }

        private void ShowMessage(string message, bool isSuccess)
        {
            lblMessage.Visible = true;
            lblMessage.Text = message;
            lblMessage.CssClass = isSuccess ? "message success" : "message error";
        }


    }