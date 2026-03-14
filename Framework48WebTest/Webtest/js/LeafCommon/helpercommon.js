String.prototype.myReplace = function (f, e) {//吧f替换成e
    var reg = new RegExp(f, "g"); //创建正则RegExp对象   
    return this.replace(reg, e);
}

String.prototype.ReplaceAll = function (f, e) {//吧f替换成e
    var reg = new RegExp(f, "g"); //创建正则RegExp对象   
    return this.replace(reg, e);
}


var leaf_helpcommon = function () {
    
    //刷新当前页面
    // new leaf_helpcommon().RefreshPage();
    this.RefreshPage = function() {
        document.location.href = document.location.href;
    };


    //jsurl  页面引用的脚本文件路径
    // new leaf_helpcommon().AddPageJS("js/add.js");
    this.AddPageJS = function(jsurl) {
        var currentUrl = window.location.hostname;
        //  console.log(currentUrl);
        if (currentUrl.indexOf("localhost") != -1) {
            document.write("<script src='" + jsurl + "?v=" + Math.random() + "'></script>");
        } else {
            document.write("<script src='" + jsurl + "?v=" + Math.random() + "'></script>");
        }
    };
    
  
    // new leaf_helpcommon().AddPageCss("/js/d.css");
    this.AddPageCss = function (jsurl) {
        var currentUrl = window.location.hostname;
        //  console.log(currentUrl);
        if (currentUrl.indexOf("localhost") != -1) {
            document.write("<link href='" + jsurl + "?v=" + Math.random() + "' rel=\"stylesheet\" type=\"text/css\"/>");
        } else {
            document.write("<link href='" + jsurl + "?v=" + Math.random() + "' rel=\"stylesheet\" type=\"text/css\"/>");
        }
    };


    //关闭父页面所有layer弹窗
    // new leaf_helpcommon().CloseParentAllLayer();
    this.CloseParentAllLayer = function() {
        parent.layer.closeAll();
    };
    
    //判断是不是正整数  new leaf_helpcommon().CheckIsZhengNum(2);
    this.CheckIsZhengNum=function(value) {
        // var patrn = /^(-)?\d+(\.\d+)?$/;
        //var patrn = /^\d+(\.\d+)?$/;
        var patrn = /^\d+(\d+)?$/;
        if (patrn.exec(value) == null || value == "") {
            return false
        } else {
            return true
        }

    }
    
    // 对int型的数组元素组织成字符串形势，比如 [1,2,3] 转为 "1,2,3"
    // new leaf_helpcommon().IntArr_To_StrForSplit([1,2,3]);
    this.IntArr_To_StrForSplit = function (arr) {
        var str = "";
        $.each(arr, function (index, value) {
            if (arr.length - 1 == index) {
                str += value ;
            } else {
                str += value + ",";
            }
           
        });
        return str;
    };
    



    // new leaf_helpcommon().console("hello world");
    this.console = function (msg) {
        console.log(msg);
    };
}

function checkPhoneleaf(phone) {

    if (!(/^1[3456789]\d{9}$/.test(phone))) {

        return false;
    } else {
        return true;
    }
}


//验证手机和座机
function checkTel(tel) {
    var mobile = /^1[3|5|8]\d{9}$/, phone = /^0\d{2,3}-?\d{7,8}$/;
    return mobile.test(tel) || phone.test(tel);
}




//获取地址栏参数，name:参数名称
function getUrlParms(name) {
    var reg = new RegExp("(^|&)" + name + "=([^&]*)(&|$)");
    var r = window.location.search.substr(1).match(reg);
    if (r != null)
        return unescape(r[2]);
    return null;
}




//验证身份证号码是否正确
function CheckShenfenzhenghaoma(code) {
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
}
