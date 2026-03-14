

var leaf_flavr = function () {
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
    //   new leaf_flavr().msg("请完善信息");
    this.msg = function(msg) {
        layer.msg(msg);
    };
    
    //new leaf_flavr().msg_time("msg",5000);
    this.msg_time = function(msg,time) {
        layer.msg(msg, { time: time });
    };
}


//此方法为通用方法，返回到上一级页面
function ReturnreferrerUrl() {

    document.location.href = document.referrer;

}


//此方法为通用方法，返回到上一级页面
function ReturnUrlTo(url) {

    document.location.href = (url);

}




//弹出新页面公共方法
function openpageurl_commonmethod_v1(url) {
    //iframe层
    layer.open({
        type: 2,
        title: '平台',
        shadeClose: true,
        shade: 0.8,
        area: ['95%', '95%'],
        content: url  //iframe的url
    });
}
//弹出新页面公共方法
function openpageurl_commonmethod_v3(url,closefn) {
    //iframe层
    layer.open({
        type: 2,
        title: '平台',
        shadeClose: true,
        shade: 0.8,
        area: ['95%', '95%'],
        content: url,  //iframe的url
        cancel: function(index, layero) {
            closefn();
        return false; 
    }    
    });
}
//弹出新页面公共方法
function openpageurl_commonmethod_v2(url, width, height) {
    //iframe层
    layer.open({
        type: 2,
        title: '平台',
        shadeClose: true,
        shade: 0.8,
        scrollbar :false,
        // area: ['95%', '95%'],
        area: [width, height],
        content: url  //iframe的url
    });
}



//公共确认对话框
function Confirm_Common(tishicontents, quedingbtncontents, cancelbtncontents, fn) {
    var quedingcontents = "确定";
    var quxiaocontents = "取消";
    if (quedingbtncontents != null && quedingbtncontents != '') {
        quedingcontents = quedingbtncontents;
    }
    if (cancelbtncontents != null && cancelbtncontents != '') {
        quxiaocontents = cancelbtncontents;
    }

    var layindex = layer.confirm(tishicontents + '？', {
        btn: [quedingcontents, quxiaocontents] //按钮
    }, function () {

        layer.close(layindex);
        fn();

    }, function () {
        layer.closeAll();

        // document.location.href = "add.aspx";
        //layer.msg('也可以这样', {
        //    time: 20000, //20s后自动关闭
        //    btn: ['明白了', '知道了']
        //});
    });

}
//公共确认对话框
function Confirm_Common_havebtn1(tishicontents, fn) {




    var layindex = layer.confirm(tishicontents + '？', {
        btn: ['确定', '取消'] //按钮
    }, function () {

        layer.close(layindex);
        //return true;
        fn();

    }, function () {
        layer.closeAll();
        //  result = false;
        // document.location.href = "add.aspx";
        //layer.msg('也可以这样', {
        //    time: 20000, //20s后自动关闭
        //    btn: ['明白了', '知道了']
        //});
    });

}
//公共确认对话框
function Confirm_Common_havebtn(tishicontents, fn) {


    new $.flavr({

        content: tishicontents + '？',

        buttons: {

            exit: {
                text: '取消', style: 'default',

                action: function () {

                    this.exit();

                }
            },

            ok: {
                text: '确定', style: 'primary',

                action: function () {

                    this.exit();
                    fn();

                }
            }

        }

    });



}


//图片如果加载出错替代图片
function OnLoadImgError() {
    $("img").bind("error", function (i, e) {
        $(this).attr("src", "/css/jsh/img/jsh/footballColor_jsh.jpg");
    });
}

//替换字符串通用类
var Leaf_Help_Replace_Common = function () {
    //换行符替换成<br>
    this.replace_huanhang=function(str) {
       return str.myReplace("\n", "<br>");
    },
    //换<br>替换成文本框的\n换行
    this.replace_back_huanhang = function (str) {
        return str.myReplace("<br>", "\n");
    }
}


$(document).ready(function () {

    //window.setTimeout("LeafSetFooter();",0);
   

    //处理页面所有详情页面的导航“首页”的链接
  //  $("div.weizhi").children().eq(0).attr("href","/");
    //判断是不是首页，如果不是则取消友情链接地址
    //$("#a_youqinglianjie_c").removeAttr("href");
    //if ($("html").attr("isshouye") != "1") {
    //    $("#a_youqinglianjie_c").removeAttr("href");
    //}

    //$("img").each(function (index, element) {


    //    $(this).load(function () {


    //        $(this).fadeIn("slow");
    //    });

    //    if ($(this).attr("src") == "" || $(this).attr("src") == undefined || $(this).attr("src") == null) {
    //        $(this).hide();
    //    }

    //});


});

function LeafSetFooter() {
    var windowheight = $(window).height();
    var bodyheight = $(document.body).height();
    var min_height = windowheight - $("#div_top_allmenu").outerHeight(true) - $("#cf_footer").outerHeight(true);
    $("#maincontainerleaf").css("min-height", min_height);
    //$("#maincontainerleaf").css("border","solid 1px transparent");
   // console.log(min_height);
   
    if (bodyheight < windowheight) {
       
        //$(document.body).height(windowheight);
        //console.log($(document.body).height());
        //var style = $("#cf_footer").attr("style");
        //style += "position: fixed;bottom: 0px; ";
        //$("#cf_footer").attr("style", style);
        $("#cf_footer").show();
    } else {
        $("#cf_footer").show();
    }
}