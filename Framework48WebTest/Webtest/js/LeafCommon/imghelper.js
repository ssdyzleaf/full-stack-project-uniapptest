var constimgnopictureurl_leaf = "/images/common/nopicture.png";
$(document).ready(function () {

   
    $(".formtips").find("img").each(function (i, e) {

        if ($(this).attr("src") == undefined || $(this).attr("src") == null || $(this).attr("src") == "") {
            // $(this).attr("src", "/images/common/footballColor_jsh.png");
            $(this).attr("src", constimgnopictureurl_leaf);
        }
    });

});


var ImgHelperLeaf = function () {
    //判断用户是否有选择图片
    //new ImgHelperLeaf().IsNoPicture("imgcontrolid");
    this.IsNoPicture=function(imgid) {
        var imgcontrol = $("#" + imgid);
        if (imgcontrol.attr("src") == undefined || imgcontrol.attr("src") == null || imgcontrol.attr("src") == "") {
            //  $(this).attr("src", "/images/common/footballColor_jsh.png");
            return true;
        } else {
            var imgsrc = imgcontrol.attr("src");
            if (imgsrc.indexOf(constimgnopictureurl_leaf) != -1) {
                return true;
            }
            return false;
        }
    },
    //new ImgHelperLeaf().ReplaceNoPictureForEmpty("imgcontrolid");
    this.ReplaceNoPictureForEmpty = function (imgid) {
        var imgcontrol = $("#" + imgid);
        if (imgcontrol.attr("src") == undefined || imgcontrol.attr("src") == null || imgcontrol.attr("src") == "") {
            //  $(this).attr("src", "/images/common/footballColor_jsh.png");
            return "";
        } else {
            var imgsrc = imgcontrol.attr("src");
            if (imgsrc.indexOf(constimgnopictureurl_leaf) != -1) {
                return "";
            }
            return imgsrc;
        }
    }
    

    ,
    //判断用户是否有选择图片
    //new ImgHelperLeaf().IsNoPicture_ForImgSrc(imgsrc);
     this.IsNoPicture_ForImgSrc=function(imgsrc) {
        
         if (imgsrc == undefined || imgsrc == null ||imgsrc == "") {
             //  $(this).attr("src", "/images/common/footballColor_jsh.png");
             return true;
         } else {
            
             if (imgsrc.indexOf(constimgnopictureurl_leaf) != -1) {
                 return true;
             }
             return false;
         }
     }
    ,
    //new ImgHelperLeaf().ReplaceNoPictureForEmpty_ForImgSrc(imgsrc);
    this.ReplaceNoPictureForEmpty_ForImgSrc = function (imgsrc) {
        if (imgsrc == undefined || imgsrc == null || imgsrc == "") {
            //  $(this).attr("src", "/images/common/footballColor_jsh.png");
            return "";
        } else {

            if (imgsrc.indexOf(constimgnopictureurl_leaf) != -1) {
                return "";
            }
            return imgsrc;
        }
    }
    
    ,
    //new ImgHelperLeaf().ReplaceOrHideErrorImg("containerid");
     this.ReplaceOrHideErrorImg = function (containerid) {
         $("#" + containerid + " img[isreplacecommonimg]").each(function (i, e) {

             if ($(this).attr("src") == undefined || $(this).attr("src") == null || $(this).attr("src") == "") {
                 //  $(this).attr("src", "/images/common/footballColor_jsh.png");
                 $(this).attr("src", constimgnopictureurl_leaf);
             }
         });



         $("#" + containerid + " img[notimgtohide]").each(function (i, e) {

             if ($(this).attr("src") == undefined || $(this).attr("src") == null || $(this).attr("src") == "") {
                 //$(this).hide();
                 $(this).remove();
             }
         });
     }
    ,
    //new ImgHelperLeaf().ReplaceOrHideErrorImg_single("imgid");
     this.ReplaceOrHideErrorImg_single = function (imgid) {
       
             var imgcontrol = $("#" + imgid);
             if (imgcontrol.attr("src") == undefined || imgcontrol == null || imgcontrol.attr("src") == "") {
                 //  $(this).attr("src", "/images/common/footballColor_jsh.png");
                 imgcontrol.attr("src", constimgnopictureurl_leaf);
             }
       
             if (imgcontrol.attr("src") == undefined || imgcontrol == null || imgcontrol.attr("src") == "") {
                 //  $(this).attr("src", "/images/common/footballColor_jsh.png");
                 imgcontrol.remove();
             }
     }
}


//图片如果加载出错替代图片
function OnLoadImgErrorv1() {
    $("img[onerrorreplace]").bind("error", function (i, e) {
        
       
        //$(this).attr("src", "/images/common/footballColor_jsh.png");
        
        $(this).attr("src", "/images/common/nopicture.png");
       
    });
    
    $("img[isreplacecommonimg]").each(function (i, e) {

        if ($(this).attr("src") == undefined || $(this).attr("src") == null || $(this).attr("src") == "") {
            //  $(this).attr("src", "/images/common/footballColor_jsh.png");
            $(this).attr("src", "/images/common/nopicture.png");
        }
    });


    
    $("img[notimgtohide]").each(function (i, e) {
      
        if ($(this).attr("src") == undefined || $(this).attr("src") == null || $(this).attr("src") == "") {
            $(this).hide();
        }
    });
   
}


var loadbingimgsrc = function bindimgsrc() {
    
    this.bind=function() {
        $("img[bindimgsrc]").each(function (i, e) {
            $(this).attr("src", $(this).attr("bindimgsrc"));
        });
    }
   
}

