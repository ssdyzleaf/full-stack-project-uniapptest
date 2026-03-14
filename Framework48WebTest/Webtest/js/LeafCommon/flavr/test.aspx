<%@ Page Language="C#" AutoEventWireup="true" CodeFile="test.aspx.cs" Inherits="Scripts_flavr_test" %>

<!DOCTYPE html>

<html xmlns="http://www.w3.org/1999/xhtml">
<head runat="server">
<meta http-equiv="Content-Type" content="text/html; charset=utf-8"/>
    <!-- GOOGLE FONTS -->

    <link rel="stylesheet" type="text/css" href="./index_files/lato.css">


    <!-- flavr CSS -->

    <link rel="stylesheet" type="text/css" href="./index_files/animate.css">

    <link rel="stylesheet" type="text/css" href="./index_files/flavr.css">

    <!-- END flavr CSS -->
    
    <script src="../jquery-1.11.3.min.js"></script>
    
<script type="text/javascript" src="./index_files/bootstrap.min.js"></script>



<script type="text/javascript" src="./index_files/jquery.browser.js"></script>



<script type="text/javascript" src="./index_files/livedemo.js"></script>

  
    <!-- BEGIN flavr SCRIPT -->



<script type="text/javascript" src="./index_files/flavr.min.js"></script>



<!-- END flavr SCRIPT -->
<%--<script type="text/javascript" src="./index_files/highlight.pack.js"></script>--%>
</head>
<body>
    <form id="form1" runat="server">
    <div>
      <input id="Button1" type="button" value="button" onclick="test();"/>
    </div>
    </form>
</body>
</html>
<script>
    function test() {

        new $.flavr({

            content: 'I am dialog #1',

            buttons: {

                exit: {
                    text: 'Close All', style: 'danger',

                    action: function () {
                        alert("exit");
                        this.exit();

                    }

                },

                ok: {
                    text: '确定', style: 'danger',

                    action: function () {
                        alert("确定");
                        this.exit();

                    }
                }

            }

        });

        return;

        new $.flavr({

            content: 'Are you sure to delete your memories?',

            dialog: 'confirm',

            onConfirm: function () {

                alert('Deleted');

            },

            onCancel: function () {

                alert('Canceled');

            }

        });


        //new $.flavr({

        //    content: '暂无赛事信息',

        //    buttons: {

        //        exit: {
        //            text: '关闭', style: 'danger',

        //            action: function () {

        //                this.exit();

        //            }

        //        }

        //    }

        //});

    }
</script>