
//   new LoginedUserHelper().GetLoginedUser(function(user){});
//   new LoginedUserHelper().GetLoginedUserForAdmin(function(user) { muser = user;});

//  
//

var AdminLUser = null;//保存后台管理员登录账号信息

var LoginedUserHelper = function () {
    
    //该方法是Promise方法
    this.GetLoginedUser_P = function () {
        return new Promise(function (resolve, reject) {

        var ajaxdata = 'mpar:\'{';

        ajaxdata += '}\'';

        var pagehelper_getqiudui = new AjaxPostLeafHelper();
        pagehelper_getqiudui.isshowloading = false;
        pagehelper_getqiudui.requestpath = "/ajaxhandler/user/h.aspx/GetCurrentLoginUser";

        pagehelper_getqiudui.ajaxdata = ajaxdata;
        //pagehelper_getqiudui.AjaxCommon
        pagehelper_getqiudui.AjaxCommon(function (result) {
            var resultjson = $.parseJSON(result.message);
            var user = resultjson.muser;
            console.log("user:");
            console.log(user);
            resolve(user);
        });

        });

        //AjaxPost_json_new("/ajaxhandler/user/h.aspx/GetCurrentLoginUser", "{mpar:'" + "" + "'}", function (result) {


        //    var resultjson = $.parseJSON(result.message);
        //    var user = resultjson.muser;
        //    console.log("user:" );
        //    console.log( user);
        //    fn(user);

        //}, null);

    };
    this.GetLoginedUser = function (fn) {

      
        var ajaxdata = 'mpar:\'{';

        ajaxdata += '}\'';

        var pagehelper_getqiudui = new AjaxPostLeafHelper();
        pagehelper_getqiudui.isshowloading = false;
        pagehelper_getqiudui.requestpath = "/ajaxhandler/user/h.aspx/GetCurrentLoginUser";

        pagehelper_getqiudui.ajaxdata = ajaxdata;
        //pagehelper_getqiudui.AjaxCommon
        pagehelper_getqiudui.AjaxCommon(function (result) {
            var resultjson = $.parseJSON(result.message);
            var user = resultjson.muser;
            console.log("user:");
            console.log(user);
            fn(user);
        });



        //AjaxPost_json_new("/ajaxhandler/user/h.aspx/GetCurrentLoginUser", "{mpar:'" + "" + "'}", function (result) {


        //    var resultjson = $.parseJSON(result.message);
        //    var user = resultjson.muser;
        //    console.log("user:" );
        //    console.log( user);
        //    fn(user);

            //}, null);
      
    };


    this.GetLoginedUserForAdmin = function (fn) {



        var ajaxdata = 'mpar:\'{';

        ajaxdata += '}\'';

        var pagehelper_getqiudui = new AjaxPostLeafHelper();
        pagehelper_getqiudui.isshowloading = false;
        pagehelper_getqiudui.requestpath = "/ajaxhandler/admin/h.aspx/GetCurrentLoginUser";

        pagehelper_getqiudui.ajaxdata = ajaxdata;
        //pagehelper_getqiudui.AjaxCommon
        pagehelper_getqiudui.AjaxCommon(function (result) {
            var resultjson = $.parseJSON(result.message);
            var user = resultjson.muser;
            fn(user);
        });

        //AjaxPost_json_new("/ajaxhandler/admin/h.aspx/GetCurrentLoginUser", "{mpar:'" + "" + "'}", function (result) {


        //    var resultjson = $.parseJSON(result.message);
        //    var user = resultjson.muser;
        //    fn(user);

        //}, null);
    }
    //该方法是Promise方法
    this.GetLoginedUserForAdmin_P = function () {
        return new Promise(function (resolve, reject) {


        var ajaxdata = 'mpar:\'{';

        ajaxdata += '}\'';

        var pagehelper_getqiudui = new AjaxPostLeafHelper();
        pagehelper_getqiudui.isshowloading = false;
        pagehelper_getqiudui.requestpath = "/ajaxhandler/cf_admin/h.aspx/GetCurrentLoginUser";

        pagehelper_getqiudui.ajaxdata = ajaxdata;
        //pagehelper_getqiudui.AjaxCommon
        pagehelper_getqiudui.AjaxCommon(function (result) {
            var resultjson = $.parseJSON(result.message);
            var user = resultjson.muser;
            console.log("admin logined user:");
            console.log(user);

            AdminLUser = user;

            resolve(user);
        });
        });
      
    }
}