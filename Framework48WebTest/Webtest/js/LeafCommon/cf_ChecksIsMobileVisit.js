
var leaf_cf_ChecksIsMobileVisit = function () {
  
    /*判断是不是手机微信浏览器访问*/
    /*
     if (new leaf_cf_ChecksIsMobileVisit().ChecksIsWXVisit()) {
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
     if (new leaf_cf_ChecksIsMobileVisit().ChecksIsMobileVisit()) {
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
   
}
