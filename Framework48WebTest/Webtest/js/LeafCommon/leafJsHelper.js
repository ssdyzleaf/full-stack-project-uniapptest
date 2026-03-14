String.prototype.ReplaceAll = function (f, e) {//吧f替换成e
    var reg = new RegExp(f, "g"); //创建正则RegExp对象   
    return this.replace(reg, e);
}

//数组
var leafJsHelper_Arr = function () {

    //new leafJsHelper_Arr().uniqueArr(arr);
    /*去掉数组里面重复的元素，返回新的数组*/
    this.uniqueArr = function (arr) {
        var newArr = [];
        for (var i = 0; i < arr.length; i++) {
            if (newArr.indexOf(arr[i]) === -1) {
                newArr.push(arr[i]);
            }
        }
        return newArr;
    };

    // new leafJsHelper_Arr().ISArrayElementsInAnotherArray(arr1, arr2);
    //判断arr1的元素是不是都在arr2里面，如果都在返回true
    this.ISArrayElementsInAnotherArray = function (arr1, arr2) {
        return arr1.filter(function (val) {
            return arr2.indexOf(val) === -1;
        }).length === 0;
    };
   
};


//复选框操作
var leafJsHelper_CheckBox = function () {

    //new leafJsHelper_CheckBox().Checkbox_SelAll(sender, cbxname);
    /*根据复选框名称全选或取消*/
    this.Checkbox_SelAll = function (sender, cbxname) {
        if ($(sender).is(':checked')) {
            $("input[name=" + cbxname + "]").prop("checked", true);
        } else {
            $("input[name=" + cbxname + "]").prop("checked", false);
        }
    };

    // new leafJsHelper_CheckBox().Checkbox_GetCheckedValue('cbxname',true);
    //多个复选框的时候，传入复选框的名称，获取选择的复选框的纸，默认以 | 分割
    this.Checkbox_GetCheckedValue = function (cbxname, isRemoveLastFengefu) {
        var duoliantemp = '';
        $('input[name="' + cbxname + '"]:checked').each(function () {
            duoliantemp += $(this).val() + '|';
            //console.log($(this).val());
            //console.log(duoliantemp);
        });
        if (isRemoveLastFengefu)//把最后的分隔符去掉，变成1,2,3的形势
        {
            duoliantemp = duoliantemp.substr(0, duoliantemp.length - 1);
        }
        //console.log(duoliantemp);
        return duoliantemp;


        //if (duoliantemp == "") {
        //    layer.alert("请选择要操作的项目！");
        //    return false;
        //}
    };
    // new leafJsHelper_CheckBox().Checkbox_GetCheckedValue_fenge('cbxname', '|',true);
    //多个复选框的时候，传入复选框的名称，获取选择的复选框的纸，默认以 逗号 分割
    this.Checkbox_GetCheckedValue_fenge = function (cbxname, fengefu, isRemoveLastFengefu) {
        var duoliantemp = '';
        $('input[name="' + cbxname + '"]:checked').each(function () {
            duoliantemp += $(this).val() + fengefu;
        });
        if (isRemoveLastFengefu)//把最后的分隔符去掉，变成1,2,3的形势
        {
            duoliantemp = duoliantemp.substr(0, duoliantemp.length - 1);
        }
        return duoliantemp;


        //if (duoliantemp == "") {
        //    layer.alert("请选择要操作的项目！");
        //    return false;
        //}
    };

};

//判断是手机访问（包括微信浏览器访问）还是PC端访问页面
var leafJsHelper_ChecksIsMobileVisit = function () {

    /*判断是不是手机微信浏览器访问*/
    /*
     if (new leafJsHelper_ChecksIsMobileVisit().ChecksIsWXVisit()) {
            alert("微信访问");
        } else {
        }
    */
    this.ChecksIsWXVisit = function () {

        var ua = navigator.userAgent.toLowerCase();
        var isWeixin = ua.indexOf('micromessenger') != -1;

        if (isWeixin) {
            //alert("手机访问");
            // console.log("isWeixin:" + isWeixin + "\n isAndroid:" + isAndroid + "\n isIos:" + isIos);
            return true;

        } else {
            //alert("PC访问");
            //  console.log("PC访问");
            return false;
        }

    };


    /*判断是手机访问（包括微信浏览器访问）还是PC端访问页面*/
    /*
     if (new leafJsHelper_ChecksIsMobileVisit().ChecksIsMobileVisit()) {
            alert("手机访问");
        } else {
            alert("Pc访问");
        }
    */
    this.ChecksIsMobileVisit = function () {

        var ua = navigator.userAgent.toLowerCase();
        var isWeixin = ua.indexOf('micromessenger') != -1;
        var isAndroid = ua.indexOf('android') != -1;
        var isIos = (ua.indexOf('iphone') != -1) || (ua.indexOf('ipad') != -1);
        if (isWeixin || isAndroid || isIos) {
            //alert("手机访问");
            // console.log("isWeixin:" + isWeixin + "\n isAndroid:" + isAndroid + "\n isIos:" + isIos);
            return true;

        } else {
            //alert("PC访问");
            //  console.log("PC访问");
            return false;
        }

    };

};

//flavr提示框
var leafJsHelper_flavr = function () {
    //new leafJsHelper_flavr().alert("msg",fn);
    this.alert = function (msg, fn) {
        new $.flavr({
            content: msg,

            buttons: {
                exit: {
                    text: '关闭',
                    style: 'danger',

                    action: function () {

                        this.exit();

                        if (fn != null) {
                            fn();
                        }
                    }
                }
            }
        });
    };
    //确定操作或者取消对话框
    //new leafJsHelper_flavr().Confirm("确定删除吗",fn);
    this.Confirm = function (tishicontents, fn) {

        var flavrM = new $.flavr({
            content: tishicontents + '？',

            buttons: {
                exit: {
                    text: '取消',
                    style: 'default',

                    action: function () {
                        flavrM.exit();
                        //this.exit();

                    }
                },

                ok: {
                    text: '确定',
                    style: 'primary',

                    action: function () {

                        // this.exit();
                        flavrM.exit();
                        fn();
                    }
                }
            }
        });
        //去掉多余的遮罩
        var flavrlist = $(".flavr-container.modal.center.shown");
        if (flavrlist.length > 1) {
            flavrlist.each(function (fi, fv) {
                // console.log(this);
                if (fi == 0) {

                }
                else {
                    $(this).remove();
                }
            });
        }
    };

    //   new leafJsHelper_flavr().msg("请完善信息");
    this.msg = function (msg) {
        layer.msg(msg);
    };

    //new leafJsHelper_flavr().msg_time("msg",5000);
    this.msg_time = function (msg, time) {
        layer.msg(msg, { time: time });
    };
};

//Page
var leafJsHelper_page = function () {
    //返回到上一级页面 
    //   new leafJsHelper_page().ReturnreferrerUrl();
    this.ReturnreferrerUrl = function () {
        document.location.href = document.referrer;
    };
    //页面跳转 
    //   new leafJsHelper_page().ReturnUrlTo("/page/");
    this.ReturnUrlTo = function (url) {
        document.location.href = (url);
    };


    //jsurl  页面引用的脚本文件路径
    // new leafJsHelper_page().AddPageJS("js/add.js");
    this.AddPageJS = function (jsurl) {
        var currentUrl = window.location.hostname;
        //  console.log(currentUrl);
        if (currentUrl.indexOf("localhost") != -1) {
            document.write("<script src='" + jsurl + "?v=" + Math.random() + "'></script>");
        } else {
            document.write("<script src='" + jsurl + "?v=" + Math.random() + "'></script>");
        }
    };
    // new leafJsHelper_page().AddPageCss("/js/d.css");
    this.AddPageCss = function (jsurl) {
        var currentUrl = window.location.hostname;
        //  console.log(currentUrl);
        if (currentUrl.indexOf("localhost") != -1) {
            document.write("<link href='" + jsurl + "?v=" + Math.random() + "' rel=\"stylesheet\" type=\"text/css\"/>");
        } else {
            document.write("<link href='" + jsurl + "?v=" + Math.random() + "' rel=\"stylesheet\" type=\"text/css\"/>");
        }
    };

    //获取地址栏参数，name:参数名称
    // new leafJsHelper_page().getUrlParms("id");
    this.getUrlParms = function (name) {
        var reg = new RegExp("(^|&)" + name + "=([^&]*)(&|$)");
        var r = window.location.search.substr(1).match(reg);
        if (r != null)
            return unescape(r[2]);
        return null;
    };
};


//layer
var leafJsHelper_layer = function () {
    //打开页面 
    //   new leafJsHelper_layer().OpenPage({title:'平台',shadeClose:true,url:'/pageurl/'});
    this.OpenPage = function (parobj) {
        //iframe层
        layer.open({
            type: 2,
            title: parobj.title == undefined ? '平台' : parobj.title,
            shadeClose: parobj.shadeClose == undefined ? true : false,
            shade: 0.8,
            area: [parobj.areaWidth == undefined ? '95%' : parobj.areaWidth, parobj.areaHeight == undefined ? '95%' : parobj.areaHeight],
            content: parobj.url,  //iframe的url
            cancel: function (index, layero) {
                if (parobj.closefn != undefined && parobj.closefn != null) {
                    closefn();
                }
                return false;
            }
        });
    };

};
//img
var leafJsHelper_img = function () {

    this.constimgnopictureurl_leaf = "/images/common/nopicture.png";

    //图片加载出错用默认图片代替
    //   new leafJsHelper_img().OnLoadImgError();
    this.OnLoadImgError = function () {
        $("img").bind("error", function (i, e) {
            $(this).attr("src", "/css/jsh/img/jsh/footballColor_jsh.jpg");
        });
    };
    //判断用户是否有选择图片
    //new leafJsHelper_img().IsNoPicture("imgcontrolid");
    this.IsNoPicture = function (imgid) {
        var that = this;
        var imgcontrol = $("#" + imgid);
        if (imgcontrol.attr("src") == undefined || imgcontrol.attr("src") == null || imgcontrol.attr("src") == "") {
            //  $(this).attr("src", "/images/common/footballColor_jsh.png");
            return false;
        } else {
            var imgsrc = imgcontrol.attr("src");
            if (imgsrc.indexOf(that.constimgnopictureurl_leaf) != -1) {
                return false;
            }
            return true;
        }
    };

    //获取用户选择的图片地址,没有选择返回空串
    //new leafJsHelper_img().getImgSrc("imgcontrolid");
    this.getImgSrc = function (imgid) {
        var that = this;
        var imgcontrol = $("#" + imgid);
        if (imgcontrol.attr("src") == undefined || imgcontrol.attr("src") == null || imgcontrol.attr("src") == "") {
            //  $(this).attr("src", "/images/common/footballColor_jsh.png");
            return "";
        } else {
            var imgsrc = imgcontrol.attr("src");
            if (imgsrc.indexOf(that.constimgnopictureurl_leaf) != -1) {
                return "";
            }
            return imgsrc;
        }
    };

};


//string
var leafJsHelper_string = function () {
    //换行符替换成<br>
    //   new leafJsHelper_string().replace_huanhang();
    this.replace_huanhang = function (str) {
        return str.myReplace("\n", "<br>");
    };
    //换<br>替换成文本框的\n换行
    //   new leafJsHelper_string().replace_back_huanhang();
    this.replace_back_huanhang = function (str) {
        return str.myReplace("<br>", "\n");
    };
    // 对int型的数组元素组织成字符串形势，比如 [1,2,3] 转为 "1,2,3"
    // new leafJsHelper_string().IntArr_To_StrForSplit([1,2,3]);
    this.IntArr_To_StrForSplit = function (arr) {
        var str = "";
        $.each(arr, function (index, value) {
            if (arr.length - 1 == index) {
                str += value;
            } else {
                str += value + ",";
            }

        });
        return str;
    };
};


//验证
var leafJsHelper_validate = function () {
    //判断是不是正整数  new leafJsHelper_validate().CheckIsZhengNum(2);
    this.CheckIsZhengNum = function (value) {
        // var patrn = /^(-)?\d+(\.\d+)?$/;
        //var patrn = /^\d+(\.\d+)?$/;
        var patrn = /^\d+(\d+)?$/;
        if (patrn.exec(value) == null || value == "") {
            return false;
        } else {
            return true;
        }
    };
    //验证手机号  new leafJsHelper_validate().checkPhone('13569854125');
    this.checkPhone = function (phone) {
        if (!(/^1[3456789]\d{9}$/.test(phone))) {

            return false;
        } else {
            return true;
        }
    };
    //验证手机号  new leafJsHelper_validate().checkTel('0533-6985478');
    this.checkTel = function (tel) {
        var mobile = /^1[3|5|8]\d{9}$/, phone = /^0\d{2,3}-?\d{7,8}$/;
        return mobile.test(tel) || phone.test(tel);
    };
    //验证身份证号码是否正确 
    //var chkresult= new leafJsHelper_validate().CheckShenfenzhenghaoma('1545787541641654654');
    //if (chkresult.pass) {
    //    //ok
    //} else {
    //    //error
    //}

    this.CheckShenfenzhenghaoma = function (code) {
        //身份证号合法性验证
        //支持15位和18位身份证号
        //支持地址编码、出生日期、校验位验证
        var city = { 11: "北京", 12: "天津", 13: "河北", 14: "山西", 15: "内蒙古", 21: "辽宁", 22: "吉林", 23: "黑龙江 ", 31: "上海", 32: "江苏", 33: "浙江", 34: "安徽", 35: "福建", 36: "江西", 37: "山东", 41: "河南", 42: "湖北 ", 43: "湖南", 44: "广东", 45: "广西", 46: "海南", 50: "重庆", 51: "四川", 52: "贵州", 53: "云南", 54: "西藏 ", 61: "陕西", 62: "甘肃", 63: "青海", 64: "宁夏", 65: "新疆", 71: "台湾", 81: "香港", 82: "澳门", 91: "国外 " };
        var row = {
            'pass': true,
            'msg': '验证成功'
        };
        if (!code || !/^\d{6}(18|19|20)?\d{2}(0[1-9]|1[012])(0[1-9]|[12]\d|3[01])\d{3}(\d|[xX])$/.test(code)) {
            row = {
                'pass': false,
                'msg': '身份证号格式错误'
            };
        } else if (!city[code.substr(0, 2)]) {
            row = {
                'pass': false,
                'msg': '身份证号地址编码错误'
            };
        } else {
            //18位身份证需要验证最后一位校验位
            if (code.length == 18) {
                code = code.split('');
                //∑(ai×Wi)(mod 11)
                //加权因子
                var factor = [7, 9, 10, 5, 8, 4, 2, 1, 6, 3, 7, 9, 10, 5, 8, 4, 2];
                //校验位
                var parity = [1, 0, 'X', 9, 8, 7, 6, 5, 4, 3, 2];
                var sum = 0;
                var ai = 0;
                var wi = 0;
                for (var i = 0; i < 17; i++) {
                    ai = code[i];
                    wi = factor[i];
                    sum += ai * wi;
                }
                if (parity[sum % 11] != code[17].toUpperCase()) {
                    row = {
                        'pass': false,
                        'msg': '身份证号校验位错误'
                    };
                }
            }
        }
        return row;
    };
};

//Date
var leafJsHelper_date = function () {
    //日期，在原有日期基础上，增加days天数，默认增加1天
    // new leafJsHelper_date().addDate(date,3);
    this.addDate = function (date, days) {
        if (days == undefined || days == '') {
            days = 1;
        } else {
            days = parseInt(days.toString());
        }
        var date1 = new Date(date);
        date1.setDate(date1.getDate() + days);

        return date1;
    };

    // 日期月份/天的显示，如果是1位数，则在前面加上'0'
    // new leafJsHelper_date().buildzero(3);
    this.buildzero = function (arg) {
        if (arg == undefined || arg == '') {
            return '';
        }

        var re = arg + '';
        if (re.length < 2) {
            re = '0' + re;
        }

        return re;
    };
    // 日期转为指定的格式
    // new leafJsHelper_date().dateFtt("yyyy-MM-dd hh:mm:ss",new Date(timuArr[i].lastlogintime));
    this.dateFtt = function (fmt, date) {
        date = new Date(date);
        var o = {
            "M+": date.getMonth() + 1,                 //月份   
            "d+": date.getDate(),                    //日   
            "h+": date.getHours(),                   //小时   
            "m+": date.getMinutes(),                 //分   
            "s+": date.getSeconds(),                 //秒   
            "q+": Math.floor((date.getMonth() + 3) / 3), //季度   
            "S": date.getMilliseconds()             //毫秒   
        };
        if (/(y+)/.test(fmt))
            fmt = fmt.replace(RegExp.$1, (date.getFullYear() + "").substr(4 - RegExp.$1.length));
        for (var k in o)
            if (new RegExp("(" + k + ")").test(fmt))
                fmt = fmt.replace(RegExp.$1, (RegExp.$1.length == 1) ? (o[k]) : (("00" + o[k]).substr(("" + o[k]).length)));
        return fmt;
    };

    // 计算两个日期相差几天，第一个参数小，第二个参数大
    // new leafJsHelper_date().Difference();
    this.DifferenceDays = function (sDate1, sDate2) {
        var date1 = new Date(sDate1);
        var date2 = new Date(sDate2);
        var date = (date2.getTime() - date1.getTime()) / (1000 * 60 * 60 * 24);/*不用考虑闰年否*/
        //  alert("相差" + date + "天");

        //console.log("sDate1:" + sDate1);
        //console.log("sDate2:" + sDate2);
        return date;
    };
    // 比较两个日期大小，第一个比第二个大返回true,否则false
    // new leafJsHelper_date().CompareDate(d1,d2);
    this.CompareDate = function (d1, d2) {
        return ((new Date(d1.replace(/-/g, "\/"))) > (new Date(d2.replace(/-/g, "\/"))));
    };

    //倒计时，d1距离d2还有多少天多少时多少分多少秒多少毫秒
    //调用方法示例
    //var div = document.getElementById("showtime");
    //setInterval(function () {
    //    div.innerHTML = new leafJsHelper_date().Daojishi("2020-09-01 20:01:01","2020-09-11 23:01:01");
    //}, 100);  //反复执行函数本身
    this.Daojishi = function (d1, d2) {
        var nowtime = new Date(d1); //获取当前时间
        //  endtime = new Date("2020/9/25 23:59:59"); //定义结束时间
        var endtime = new Date(d2); //定义结束时间
        var lefttime = endtime.getTime() - nowtime.getTime(), //距离结束时间的毫秒数
            leftd = Math.floor(lefttime / (1000 * 60 * 60 * 24)); //计算天数

        var leftdstr = "";
        if (leftd >= 1) {
            leftdstr = leftd + "天";
        }
        var lefth = Math.floor(lefttime / (1000 * 60 * 60) % 24); //计算小时数
        var lefthstr = "";
        if (lefth >= 1) {
            lefthstr = lefth + "时";
        }
        var leftm = Math.floor(lefttime / (1000 * 60) % 60); //计算分钟数
        var leftmstr = "";
        if (leftm >= 1) {
            leftmstr = leftm + "分";
        }
        var lefts = Math.floor(lefttime / 1000 % 60); //计算秒数
        var leftsstr = "";
        if (lefts >= 1) {
            leftsstr = lefts + "秒";
        }

        var leftmsstr = "";
        //leftms = Math.floor(lefttime % 1000); //计算毫秒数

        //if (leftms >= 1) {
        //    leftmsstr = ":" + leftms;
        //}
        return leftdstr + lefthstr + leftmstr + leftsstr + leftmsstr; //返回倒计时的字符串
    };
};

//省市区下拉框选择  需要引入distpicker
var leafJsHelper_Shengshiqu = function () {
    //this.shengc = shengc;
    //this.shic = shic;
    //this.quc = quc;
    // new leafJsHelper_Shengshiqu().InitShengshiqu('selsheng', 'selshi', 'selqu').Init();
    this.InitShengshiqu = function (shengc, shic, quc) {
        $("#" + shengc).val('山东省');
        $("#" + shengc).trigger('change');

        $("#" + shic).val('滨州市');
        $('#' + shic).trigger('change');

        $("#" + quc).val('滨城区');


        //$("#distpicker3").distpicker({
        //    province: "山东省",
        //    city: "滨州市",
        //    district: "滨城区"
        //});
    };
};



//登录用户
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
    };
    //该方法是Promise方法
    this.GetLoginedUserForAdmin_P = function () {


        console.log("get logined  user begin....");
        return new Promise(function (resolve, reject) {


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
                console.log("admin logined user:");
                console.log(user);

                // AdminLUser = user;

                resolve(user);
            });
        });

    };
}