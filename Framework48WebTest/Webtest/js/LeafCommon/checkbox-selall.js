/*根据复选框名称全选或取消*/
function Checkbox_SelAll(sender, cbxname) {
    if ($(sender).is(':checked')) {
        $("input[name=" + cbxname + "]").prop("checked", true);
    }
    else {
        $("input[name=" + cbxname + "]").prop("checked", false);
    }
}

//多个复选框的时候，传入复选框的名称，获取选择的复选框的纸，默认以 逗号 分割
function Checkbox_GetCheckedValue(cbxname) {
    var duoliantemp = '';
    $('input[name="' + cbxname + '"]:checked').each(function () {
        duoliantemp += $(this).val() + ',';
    });

    return duoliantemp;


    //if (duoliantemp == "") {
    //    layer.alert("请选择要操作的项目！");
    //    return false;
    //}
}

//多个复选框的时候，传入复选框的名称，获取选择的复选框的纸，默认以 逗号 分割
function Checkbox_GetCheckedValue_fenge(cbxname, fengefu) {
    var duoliantemp = '';
    $('input[name="' + cbxname + '"]:checked').each(function () {
        duoliantemp += $(this).val() + fengefu;
    });

    return duoliantemp;


    //if (duoliantemp == "") {
    //    layer.alert("请选择要操作的项目！");
    //    return false;
    //}
}

