// 日期，在原有日期基础上，增加days天数，默认增加1天
function addDate_leaf(date, days) {
    if (days == undefined || days == '') {
        days = 1;
    } else {
        days = parseInt(days.toString());
    }
    var date = new Date(date);
    date.setDate(date.getDate() + days);
    var month = date.getMonth() + 1;
    var day = date.getDate();
    return date;
}

// 日期月份/天的显示，如果是1位数，则在前面加上'0'
function getFormatDate_leaf(arg) {
    if (arg == undefined || arg == '') {
        return '';
    }

    var re = arg + '';
    if (re.length < 2) {
        re = '0' + re;
    }

    return re;
}

//使用  date_dateFtt("yyyy-MM-dd hh:mm:ss",new Date(timuArr[i].lastlogintime));
function date_dateFtt(fmt, date) { //author: meizz   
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
}


//使用  date_dateFtt_leaf("yyyy-MM-dd hh:mm:ss",new Date(m.lastlogintime));
function date_dateFtt_leaf(fmt, datepar) { //author: meizz   
    var date = new Date(datepar);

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
}

//计算两个日期相差几天，第一个参数小，第二个参数大
function Date_Computation_Leaf(sDate1, sDate2) {


    var date1 = new Date(sDate1);
    var date2 = new Date(sDate2);
    var date = (date2.getTime() - date1.getTime()) / (1000 * 60 * 60 * 24);/*不用考虑闰年否*/
  //  alert("相差" + date + "天");

    //console.log("sDate1:" + sDate1);
    //console.log("sDate2:" + sDate2);
    return date;
    var aDate, oDate1, oDate2, iDays
    aDate = sDate1.split("-")
    oDate1 = new Date(aDate[2] + '-' + aDate[1] + '-' + aDate[0])
    aDate = sDate2.split("-")
    oDate2 = new Date(aDate[2] + '-' + aDate[1] + '-' + aDate[0])
    iDays = parseInt(Math.abs(oDate1 - oDate2) / 1000 / 60 / 60 / 24)
    return iDays
}


var LeafDateHelper = function () {
    //var current_time = "2007-2-31 ";
    //var stop_time = "2007-1-31 ";
    //alert(CompareDate(current_time, stop_time));
    //比较两个日期大小，第一个比第二个大返回true,否则false
    // new LeafDateHelper().CompareDate(d1,d2);
    this.CompareDate = function (d1, d2) {
        return ((new Date(d1.replace(/-/g, "\/"))) > (new Date(d2.replace(/-/g, "\/"))));
    };
    //倒计时，d1距离d2还有多少天多少时多少分多少秒多少毫秒
    //调用方法示例
    //var div = document.getElementById("showtime");
    //setInterval(function () {
    //    div.innerHTML = new LeafDateHelper().Daojishi("2020-09-01 20:01:01","2020-09-11 23:01:01");
    //}, 100);  //反复执行函数本身
    this.Daojishi = function (d1,d2) {
        var nowtime = new Date(d1); //获取当前时间
          //  endtime = new Date("2020/9/25 23:59:59"); //定义结束时间
              endtime = new Date(d2); //定义结束时间
        var lefttime = endtime.getTime() - nowtime.getTime(), //距离结束时间的毫秒数
            leftd = Math.floor(lefttime / (1000 * 60 * 60 * 24)); //计算天数

        var leftdstr = "";
        if (leftd >= 1) {
            leftdstr = leftd + "天";
        }
        lefth = Math.floor(lefttime / (1000 * 60 * 60) % 24); //计算小时数
        var lefthstr = "";
        if (lefth >= 1) {
            lefthstr = lefth + "时";
        }
        leftm = Math.floor(lefttime / (1000 * 60) % 60); //计算分钟数
        var leftmstr = "";
        if (leftm >= 1) {
            leftmstr = leftm + "分";
        }
        lefts = Math.floor(lefttime / 1000 % 60); //计算秒数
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
}


