var AjaxPostLeafHelper = function () {
    this.pageindex = 0;
    this.pagesize = 0;
    this.template_item = '';
    this.requestpath = "";
    this.backresult = null;//ajax返回的对象
    this.ajaxdata = '';
    this.fenyecontrol = '';//pc
    this.InitTemplate_Item = function (templateID) {
        //判断元素是否存在
        if ($("#" + templateID).length && $("#" + templateID).length > 0) {
            var outerHtml = $("#" + templateID).prop("outerHTML");
            //var qukonggehtml = outerHtml.replace(/\s+/g, "");
            if (outerHtml.indexOf("visibility: hidden") == -1 &&
                outerHtml.indexOf("visibility:hidden") == -1 &&
                outerHtml.indexOf("display:none") == -1 &&
                outerHtml.indexOf("display: none") == -1)
            {
                console.log("AjaxPostLeafHelper：请检查模板字符串是否正确，未找到相关属性");
                console.log(outerHtml);
            }
            this.template_item = outerHtml.ReplaceAll("visibility: hidden;", "").ReplaceAll("display:none;", "").ReplaceAll("visibility:hidden;", "").ReplaceAll("display: none;", "");
           
        }
    };
    //根据属性加载模板，一般情况下根据id加载，但是有些页面需要用到swiper插件，如果根据id加载，swiper里面的slide块的id都一样，这样swiper会出错
    this.InitTemplate_Item_By_Property = function (Property) {
        //判断元素是否存在
        if ($("[" + Property + "]").length && $("[" + Property + "]").length > 0) {
            var outerHtml = $("[" + Property + "]").prop("outerHTML");
            //var qukonggehtml = outerHtml.replace(/\s+/g, "");
            if (outerHtml.indexOf("visibility: hidden") == -1 &&
                outerHtml.indexOf("visibility:hidden") == -1 &&
                outerHtml.indexOf("display:none") == -1 &&
                outerHtml.indexOf("display: none") == -1) {
                console.log("AjaxPostLeafHelper：请检查模板字符串是否正确，未找到相关属性");
                console.log(outerHtml);
            }
            this.template_item = outerHtml.ReplaceAll("visibility: hidden;", "").ReplaceAll("display:none;", "").ReplaceAll("visibility:hidden;", "").ReplaceAll("display: none;", "");

        }
    };
    this.ResultD = {};//ajax返回的原始数据

    //mobile site page optinos ****************************************
    this.Mobile_load_more_control = "",
      this.InitMobile_AjaxGetListFenye = function () {
          

          var that = this;
          $("#" + this.Mobile_load_more_control).text("加载更多");
          $("#" + this.Mobile_load_more_control).unbind("click");
          $("#" + this.Mobile_load_more_control).bind("click", function () {
              that.pageindex = ++that.pageindex;
              that.isclearcontainerhtml = false;
              that.Mobild_AjaxGetListFenye();

          });
          this.Mobild_AjaxGetListFenye();
      };
    this.Mobild_AjaxGetListFenye = function () {
        var that = this;
        this.AjaxPostSend(this.requestpath, this.requestpars("list"), function (result) {

            var resultjson = result.resultjson;

            var list = resultjson.list;
            that.backresult = list;

            that.lihtml = '';
            if (list.length < that.pagesize) {
                $("#" + that.Mobile_load_more_control).unbind("click");
                //$("#" + that.Mobile_load_more_control).text("已加载全部");
                $("#" + that.Mobile_load_more_control).text("");
            }
            that.ShowlistFn();

        }, null);
    };
    this.Mobile_showlist = function () {
        var showlistcontainer = $("#" + this.showlistcontainername);
        if (this.isclearcontainerhtml) {
            showlistcontainer.html("");
        }
        if (this.lihtml == "") {
            $("#" + this.Mobile_load_more_control).unbind("click");
            $("#" + this.Mobile_load_more_control).text("暂无数据");
            //showlistcontainer.append("<div  style='text-align:center; padding-top:35px;padding-bottom:35px;color:#fff; '>暂无信息</div>");

        } else {

            showlistcontainer.append(this.lihtml);
            new ImgHelperLeaf().ReplaceOrHideErrorImg(this.showlistcontainername);
            OnLoadImgErrorv1();
            new loadbingimgsrc().bind();
            


            //window.onscroll = function () {
              
            //    var scrollTop = 0, bodyScrollTop = 0, documentScrollTop = 0;
            //    if (document.body) {
            //        bodyScrollTop = document.body.scrollTop;
            //    }
            //    if (document.documentElement) {
            //        documentScrollTop = document.documentElement.scrollTop;
            //    }
            //    scrollTop = (bodyScrollTop - documentScrollTop > 0) ? bodyScrollTop : documentScrollTop;
            //    console.log("scrollTop:" + scrollTop);

            //    if (scrollTop + document.body.clientHeight >= document.body.scrollHeight) {
            //        console.log("滚动到了底部,scrollTop:" + scrollTop + "  , 屏幕可见区域高度：" + document.body.clientHeight + "   ,页面整体高度：" + document.body.scrollHeight);
            //    }
                
            //}

        }


    };
    //清除容器里面的html数据
    this.ClearContainerHtml=function() {
        var showlistcontainer = $("#" + this.showlistcontainername);
       
            showlistcontainer.html("");
        
    }
    //mobile site page optinos *********************************************
    

    this.ajaxdata_fenye = function () {



        var ajaxdata_fenyestr = '{';
        ajaxdata_fenyestr += '"pagesize":"' + this.pagesize + '",';
        ajaxdata_fenyestr += '"pageindex":"' + this.pageindex + '"';
        ajaxdata_fenyestr += '}';

        return ajaxdata_fenyestr;
    };

    this.requestpars = function (type) {

        var pars = "";

        pars = "{operatetype:'" + type + "',mparfenye:'" + this.ajaxdata_fenye() + "'," + this.ajaxdata + "}";

        //if (type == "count") {
        //     pars = "{operatetype:'count',mparfenye:'" + "'," + this.ajaxdata + "}";
        //}
        //if (type == "list") {
        //    pars = "{operatetype:'list',mparfenye:'" + this.ajaxdata_fenye() + "'," + this.ajaxdata + "}";
        //}
        return pars;
    };

    this.datalistcount = 0;
    this.AjaxGetCountFenye = function () {
        var that = this;
        this.AjaxPostSend(this.requestpath, this.requestpars("count"), function (result) {
            //var resultjson = $.parseJSON(result.message);
            var resultjson = result.resultjson;
            var count = resultjson.count;


            $("#" + that.fenyecontrol).sPage({
                page: that.pageindex,
                pageSize: that.pagesize,
                total: count,
                showPN: false,
                backFun: function (page) {
                    //  $("#pNum2").text(page);
                    that.pageindex = page;
                    that.AjaxGetListFenye();
                }
            });
            that.datalistcount = count;
            that.AjaxGetListFenye();

        }, null);
    };
    this.ShowlistFn = null;
    this.AjaxGetListFenye = function () {
        var that = this;
        this.AjaxPostSend(this.requestpath, this.requestpars("list"), function (result) {

            var resultjson = result.resultjson;

            var list = resultjson.list;
            that.backresult = list;

            that.lihtml = '';
         
            if (that.ShowlistFn != null) {
                that.ShowlistFn();
            }

        }, function () {
            new leaf_flavr().alert("操作失败：请检查数据是否正确！", function () {

            });
        });
    };

    /*new version*/
    /*
       var tt = pagehelper_getqiudui.template_item;
          
            tt = tt.ReplaceAll("#newstime#", date_dateFtt_leaf("yyyy-MM-dd ", new Date(m.newstime)));
            tt= pagehelper_getqiudui.ReplaceDefaultKeyForTemplate(tt, m);

            pagehelper_getqiudui.lihtml += tt;
    */
    this.ReplaceDefaultKeyForTemplate = function (templateitem, mjson) {
        var tt = templateitem;
        for (var key in mjson) {
            // console.log(ejson[key]);

            tt = tt.ReplaceAll("#" + key + "#", mjson[key]);


            // console.log(key + ":" + json[key]);//json对象中属性的名字：对象中属性的值
        }//获取对象中属性的值的方式：对象.属性名称（属性必须存在）；对象[属性名字]

        return tt;
    };
    /*new version*/

    this.AjaxGetListAll = function () {
        var that = this;
        this.AjaxPostSend(this.requestpath, this.requestpars("all"), function (result) {
            var resultjson = result.resultjson;

            var list = resultjson.list;
            that.backresult = list;
            that.ShowlistFn();

        }, null);
    };
    //以Promise方式调用
    //var pagehelper_getqiudui = new AjaxPostLeafHelper();
    //pagehelper_getqiudui.requestpath = "/ajaxhandler/cf_companyproduct_sort/h.aspx/Get_Page_list";
    //      var mModel = {};

    //    var ajaxdata = 'mpar:\'';
    //    ajaxdata += JSON.stringify(mModel);;

    //    ajaxdata += '\'';
    //pagehelper_getqiudui.ajaxdata = ajaxdata;
    //pagehelper_getqiudui.InitTemplate_Item("template_item_sort");
    //pagehelper_getqiudui.isclearcontainerhtml = false;
    //pagehelper_getqiudui.showlistcontainername = "sortlist";
    //pagehelper_getqiudui.AjaxGetListAll_P().then(function (lefaajax) {
    //    var result = lefaajax.backresult;
    //    console.log(result);
    //    var nation = $("#" + selectid);
    //    $.each(result, function (index, value) {

    //        var m = value;
    //        // console.log(value);
    //        nation.append("<option value='" + m.id + "'>" + m.title + "</option>");

    //    });
    //for (var i = 0; i < result.length; i++) {
    //    var m = result[i];
    //    var tt = lefaajax.template_item;
    //    tt = tt.ReplaceAll("#分类名称#", m.title);
    //    tt = lefaajax.ReplaceDefaultKeyForTemplate(tt, m);
    //    lefaajax.lihtml += tt;
    //}
    //$("#sortlist").append(lefaajax.lihtml);
    // lefaajax.showlist();
    //});
     this.AjaxGetListAll_P = function () {
         var that = this;
         
         return new Promise(function(resolve, reject) {
             that.AjaxPostSend(that.requestpath, that.requestpars("all"), function (result) {
                 var resultjson = result.resultjson;

                 var list = resultjson.list;
                 that.backresult = list;
                 resolve(that);
             }, null);
         });

      
    };
    //function GetShuoshuo(seltype) {

    //    var pagehelper_getqiudui = new AjaxPostLeafHelper();
    //    pagehelper_getqiudui.isshowloading = false;
    //    pagehelper_getqiudui.InitTemplate_Item("newslisttemplate");

    //    var mModel = {

    //    };

    //    var ajaxdata = 'mpar:\'';
    //    ajaxdata += JSON.stringify(mModel);;

    //    ajaxdata += '\'';


    //    pagehelper_getqiudui.pageindex = 1;
    //    pagehelper_getqiudui.pagesize = 20;
    //    pagehelper_getqiudui.showlistcontainername = "newslistcontainer";
    //    mModel.orderby = "faburiqi desc";


    //    pagehelper_getqiudui.requestpath = "/ajaxhandler/cf_news/h.aspx/Get_Page_list";

    //    pagehelper_getqiudui.ajaxdata = ajaxdata;

    //    pagehelper_getqiudui.ShowlistFn = function () {
    //        $.each(pagehelper_getqiudui.backresult, function (index, value) {

    //            var m = value;
    //            console.log("mm:");
    //            console.log(m);
    //            var tt = pagehelper_getqiudui.template_item;

    //            tt = tt.ReplaceAll("#faburiqi#", date_dateFtt_leaf("yyyy-MM-dd ", new Date(m.faburiqi)));
    //            tt = pagehelper_getqiudui.ReplaceDefaultKeyForTemplate(tt, m);
    //            pagehelper_getqiudui.lihtml += tt;
    //        });

    //        pagehelper_getqiudui.showlist();


    //    };
    //    pagehelper_getqiudui.AjaxGetTop();
    //}

    this.AjaxGetTop = function () {
        var that = this;
        this.AjaxPostSend(this.requestpath, this.requestpars("top"), function (result) {
            var resultjson = result.resultjson;
            //console.log("AjaxGetTop:resultjson");
            //console.log(resultjson);
            var list = resultjson.list;
            that.backresult = list;
            //console.log("AjaxGetTop:backresult");
            //console.log(list.list);
            that.ShowlistFn();

        }, null);
    };
    //var ajaxhelper = new AjaxPostLeafHelper();
    //ajaxhelper.isshowloading = false;
    //var mModel = {};
    //mModel.tbtype = _SetCaopanleixingPar.tbtype;
    //mModel.infoid = _SetCaopanleixingPar.infoid;
    //var ajaxdata = 'mpar:\'';
    //ajaxdata += JSON.stringify(mModel);
    //ajaxdata += '\'';
    //ajaxhelper.pageindex = 1;
    //ajaxhelper.pagesize = 1;
    //ajaxhelper.requestpath = "/ajaxhandler/cf_zhengce_smssend/h.aspx/Get_Page_list";

    //ajaxhelper.ajaxdata = ajaxdata;
    //return ajaxhelper.AjaxGetTop_P().then(function (ajaxresult) {
    //    if (ajaxresult.ResultD.resultjson.list.length > 0) {
    //        _SetCaopanleixingPar.currentZhengceSms = ajaxresult.ResultD.resultjson.list[0];

    //    } else {

    //    }
    //    return new Promise(function (resolve, reject) {
    //        resolve();
    //    });
    //    // console.log(m);


    //});
    this.AjaxGetTop_P = function () {
        var that = this;

        return new Promise(function (resolve, reject) {
            that.AjaxPostSend(that.requestpath, that.requestpars("top"), function (resultD) {
               // var resultjson = result.resultjson;
                //console.log("AjaxGetTop:resultjson");
                //console.log(resultjson);
               // var list = resultjson.list;
               // that.backresult = resultD;
                //console.log("AjaxGetTop:backresult");
                //console.log(list.list);
                that.ResultD = resultD;
                resolve(that);

            }, null);
        });

      
    };




    this.showlistcontainername = '';
    this.lihtml = '';
    this.isclearcontainerhtml = true;
    this.ishsownodatamsg = true;
    this.showlist_nodata_color = '#fff';//显示信息的时候如果没有数据，设置提示暂无信息的文字颜色
    this.showlist = function () {
        if (this.showlistcontainername == "") {
            console.error("no show list container！");
            return false;
        }
        var showlistcontainer = $("#" + this.showlistcontainername);
        if (this.isclearcontainerhtml) {
            showlistcontainer.html("");
        }
        if (this.lihtml == "" && this.ishsownodatamsg) {

            showlistcontainer.append("<div  style='text-align:center; padding-top:35px;padding-bottom:35px;color:" + this.showlist_nodata_color + "; '>暂无信息</div>");

        } else {

            showlistcontainer.append(this.lihtml);
            new ImgHelperLeaf().ReplaceOrHideErrorImg(this.showlistcontainername);
            OnLoadImgErrorv1();
            new loadbingimgsrc().bind();
        }


    };
    //*******************************************************************************************

  
    this.ModelPar = null;
    this.ModelPar_BuildAjaxData=function() {
        var ajaxdata = 'mpar:\'';
        ajaxdata += JSON.stringify(this.ModelPar);

        ajaxdata += '\'';
        this.ajaxdata = ajaxdata;
        return ajaxdata;
    }
 //   new LoginedUserHelper().GetLoginedUser_P()
 //.then(function (user) {
 //    muser = user;
 //    var pagehelper_getqiudui = new AjaxPostLeafHelper();
 //    pagehelper_getqiudui.requestpath = "/ajaxhandler/cf_xuexiao/h.aspx/GetM";
 //    pagehelper_getqiudui.ModelPar = { id: muser.suozaixuexiaoid };
 //    pagehelper_getqiudui.GetM().then(function (m) {
 //        console.log(m);
 //        $("#span_xuexiao_info_name").text(m.name);
 //    });
 //});

    this.GetM = function () {
        var that = this;
        return new Promise(function (resolve, reject) {

            var ajaxdata = 'mpar:\'';
            ajaxdata += JSON.stringify(that.ModelPar);

            ajaxdata += '\'';

            // var pagehelper_getqiudui = new AjaxPostLeafHelper();
           
            that.requestpath = that.requestpath;
            that.isshowloading = false;
            that.ajaxdata = ajaxdata;
            //pagehelper_getqiudui.AjaxCommon
            that.AjaxCommon(function (result) {
                var resultjson = result.resultjson;
                var m = resultjson.m;
                resolve(m);
            });

        });
    }
   

    this.AjaxCommon = function (AjaxCommonFn) {
        var that = this;
        this.AjaxPostSend(this.requestpath, "{" + this.ajaxdata + "}", function (result) {
            var resultjson = result.resultjson;
            var list = resultjson.list;
           
            that.backresult = list;
            AjaxCommonFn(result);

        }, null);
    };

    this.AjaxCommonForSubmit = function (AjaxCommonFn) {
        var that = this;
        this.AjaxPostSend(this.requestpath, "{" + this.ajaxdata + "}", function (result) {
            var resultjson = result.resultjson;
            var list = resultjson.list;
           
            that.backresult = list;
            AjaxCommonFn(result);

        }, function () {
            new leaf_flavr().alert("操作失败：请检查数据是否正确！", function () {

            });
        });
    };
    
    //异步行驶调用
    this.AjaxCommonForSubmit_P = function () {
        var that = this;
        return new Promise(function (resolve, reject) {
           
            that.AjaxPostSend(that.requestpath, "{" + that.ajaxdata + "}", function (result) {
                var resultjson = result.resultjson;
                var list = resultjson.list;

                that.backresult = list;
                //AjaxCommonFn(result);
                that.ResultD = result;
                resolve(that);

            }, function () {
                new leaf_flavr().alert("操作失败：请检查数据是否正确！", function () {
                });
            });
        });
       
    };
    
    ////查询是否是企业
    //var mModel = {};
    //mModel.qiyemingcheng = keyword;

    //var pars = {};
    //pars.operatetype = "count";
    //pars.mparfenye = "";
    //pars.mpar = JSON.stringify(mModel);

    //var ajaxdata = JSON.stringify(pars);

    //var ajqiyecount = new AjaxPostLeafHelper();
    //ajqiyecount.requestpath = "/ajaxhandler/" + "cf_user" + "/h.aspx/Get_Page_list";

    //ajqiyecount.ajaxdata = ajaxdata;
    ////pagehelper_getqiudui.AjaxCommon
    //ajqiyecount.AjaxCommonForSubmit_P1().then(function (result) {
    //    if (ajqiyecount.ResultD.resultjson.count > 0) {
    //        console.log("存在企业：" + mModel.qiyemingcheng);
    //    } else {
    //        console.log("不存在企业：" + mModel.qiyemingcheng);
    //    }
    //});


    /**************************************************************
    //查询
    var mModel = {};
    mModel.bisaiid = pagepars.bisaiid;

    var pars = {};
    pars.operatetype = "top";
    pars.mparfenye = JSON.stringify({ pageindex: 1, pagesize: 1 });
    pars.mpar = JSON.stringify(mModel);

    var ajaxdata = JSON.stringify(pars);

    var ajqiyecount = new AjaxPostLeafHelper();
    ajqiyecount.requestpath = "/ajaxhandler/" + "cf_bisaiid_jibenmian" + "/h.aspx/Get_Page_list";

    ajqiyecount.ajaxdata = ajaxdata;
    //pagehelper_getqiudui.AjaxCommon
    var returnresult = {};
    return ajqiyecount.AjaxCommonForSubmit_P1().then(function (result) {
        if (ajqiyecount.ResultD.resultjson.list.count > 0) {
            console.log("存在：" + mModel.qiyemingcheng);
            returnresult.ishave = true;
            returnresult.id = ajqiyecount.ResultD.resultjson.list[0].id;
        } else {
            console.log("不存在：" + mModel.qiyemingcheng);
            returnresult.ishave = false;
        }
        return returnresult;
    });
    ***********************************************************/


    /************************************************************************************
     return new Promise(function (resolve, reject) {
        //查询
        var mModel = {};
        mModel.bisaiid = $("#txtbisaiid").val();
        mModel.companytype = 14;
        var pars = {};
        pars.mpar = {};

        var mpar1 = {};

        mpar1.operatetype = "top";
        mpar1.mparfenye = JSON.stringify({ pageindex: 1, pagesize: 1 });
        mpar1.mpar = JSON.stringify(mModel);
        pars.mpar = JSON.stringify(mpar1);
        console.log(JSON.stringify(pars));
        //return;
        //pars.operatetype = "top";
        //pars.mparfenye = JSON.stringify({ pageindex: 1, pagesize: 1 });
        //pars.mpar = JSON.stringify(mModel);

        var ajaxdata = JSON.stringify(pars);

        var ajqiyecount = new AjaxPostLeafHelper();
        ajqiyecount.requestpath = "/ajaxhandler/" + "cf_footballbisaitongji_okooo_oupei_new" + "/h.aspx/Get_Page_list_v1";

        ajqiyecount.ajaxdata = ajaxdata;
        //pagehelper_getqiudui.AjaxCommon
        var returnresult = {};
         ajqiyecount.AjaxCommonForSubmit_P1().then(function (result) {
            if (ajqiyecount.ResultD.resultjson.list.count > 0) {
                //console.log("存在：" + mModel.qiyemingcheng);
                //returnresult.ishave = true;
                //returnresult.id = ajqiyecount.ResultD.resultjson.list[0].id;
                var moupei = ajqiyecount.ResultD.resultjson.list[0];
                $("#txtweilian_data_idlist").val(moupei.id);
                $("#txtweilian_data_id_qujian_end").val(moupei.id);

            } else {
                //console.log("不存在：" + mModel.qiyemingcheng);
                //returnresult.ishave = false;
                new leafJsHelper_flavr().msg("缺少赔率值");
            }
            // return returnresult;
            resolve();
        });
       
    });

    *****************************************************************************************************************************************/

    //异步行驶调用
    this.AjaxCommonForSubmit_P1 = function () {
        var that = this;
        return new Promise(function (resolve, reject) {

            that.AjaxPostSend(that.requestpath,   that.ajaxdata , function (result) {
                var resultjson = result.resultjson;
                var list = resultjson.list;

                that.backresult = list;
                //AjaxCommonFn(result);
                that.ResultD = result;
                resolve(that);

            }, function () {
                new leaf_flavr().alert("操作失败：请检查数据是否正确！", function () {
                });
            });
        });

    };


    this.isshowloading = true;
    this.AjaxPostSend = function (url, data, successfn, errorfn) {
        var that = this;
        var index_layerload;
        topbar.show();
        if (this.isshowloading) {

            //加载层
            index_layerload = layer.load(1, { shade: [0.1, '#fff'] }); //0代表加载的风格
        }



        $.ajax({
            type: "POST",
             contentType: "application/json; charset=utf-8",
           // contentType: "text/plain; charset=utf-8",
            url: url,
            data: data,
            dataType: 'json',
            jsonp: false, // 明确禁用JSONP，防止英文问号开头的内容被误识别为JSONP请求
            //traditional: true,
            success: function (result) {
                topbar.hide();
                if (that.isshowloading) {
                    layer.close(index_layerload);

                }
                //if ($("#div_loadingtop").length > 0) {
                //    $("#div_loadingtop").remove();
                //    $("#div_loadingimg").remove();
                //}

                var dd = result.d;
               // console.log(result.d.messagejson);
                if (result.d.messagejson != '') {
                    dd.resultjson = $.parseJSON(result.d.messagejson);
                }
                //  console.log(dd.resultjson.m);
                that.ResultD = dd;
            return    successfn(dd);

                //successfn(result.d);

            },
            error: function (err) {
                console.log(err);
                topbar.hide();
                if (that.isshowloading) {
                    layer.close(index_layerload);

                }
                //if ($("#div_loadingtop").length > 0) {
                //    $("#div_loadingtop").remove();
                //    $("#div_loadingimg").remove();
                //}
                if (errorfn == null) {


                } else {
                    errorfn(err);
                }

            }
            // });
            //}

        });
    }


    return this;
}