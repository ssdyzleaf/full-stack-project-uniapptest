
//   new LoginedUserHelper().GetLoginedUser(function(user){});
//   new LoginedUserHelper().GetLoginedUserForAdmin(function(user) { muser = user;});

//  
//
var LoginedUserHelper = function () {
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
}