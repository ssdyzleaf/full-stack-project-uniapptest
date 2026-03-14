<%@ Page Language="C#" AutoEventWireup="true" CodeFile="layout.aspx.cs" Inherits="admin_Index_layout" %>

<!DOCTYPE html>

<html xmlns="http://www.w3.org/1999/xhtml">
<head runat="server">
 <meta charset="utf-8" />
 <meta name="viewport" content="width=device-width, initial-scale=1.0" />
 <title>TestLayout</title>
 <!-- 引用外部CSS文件 -->
 <link rel="stylesheet" href="~/admin/css/font-awesome.css" />
 <link rel="stylesheet" href="~/admin/css/testlayout.css" /></head>

    <body>
    <!-- 顶部导航栏 -->
    <header class="top-nav">
        <div>
            <button class="menu-toggle-btn" id="menuToggle">☰</button>
            <h1>TestLayout 系统</h1>
        </div>
        <div>用户信息</div>
    </header>
    
    <!-- 左侧菜单 -->
    <nav class="sidebar">
        <ul>
            <li>
                <a href="#" class="menu-item">
                    <i class="fa fa-dashboard" aria-hidden="true"></i>
                    <span>首页</span>
                    <span class="menu-toggle">▶</span>
                </a>
                <ul class="submenu">
                    <li><a href="@Url.Action("Index", "Home", new { area = "testLayout" })">首页内容</a></li>
                    <li><a href="@Url.Action("Dashboard", "Home", new { area = "TestLayout" })">仪表盘</a></li>
                </ul>
            </li>
            <li>
                <a href="#" class="menu-item">
                    <i class="fa fa-users" aria-hidden="true"></i>
                    <span>用户管理</span>
                    <span class="menu-toggle">▶</span>
                </a>
                <ul class="submenu">
                    <li><a href="@Url.Action("UserList", "Home", new { area = "TestLayout" })">用户列表</a></li>
                    <li><a href="@Url.Action("UserAdd", "Home", new { area = "TestLayout" })">添加用户</a></li>
                    <li><a href="@Url.Action("UserEdit", "Home", new { area = "TestLayout", id = 1 })">编辑用户</a></li>
                </ul>
            </li>
            <li>
                <a href="#" class="menu-item">
                    <i class="fa fa-shopping-cart" aria-hidden="true"></i>
                    <span>订单管理</span>
                    <span class="menu-toggle">▶</span>
                </a>
                <ul class="submenu">
                    <li><a href="@Url.Action("OrderList", "Home", new { area = "TestLayout" })">订单列表</a></li>
                    <li><a href="@Url.Action("OrderDetail", "Home", new { area = "TestLayout", id = 1 })">订单详情</a></li>
                    <li><a href="@Url.Action("OrderExport", "Home", new { area = "TestLayout" })">订单导出</a></li>
                </ul>
            </li>
            <li>
                <a href="#" class="menu-item">
                    <i class="fa fa-tasks" aria-hidden="true"></i>
                    <span>产品管理</span>
                    <span class="menu-toggle">▶</span>
                </a>
                <ul class="submenu">
                    <li><a href="@Url.Action("ProductList", "Home", new { area = "TestLayout" })">产品列表</a></li>
                    <li><a href="@Url.Action("ProductAdd", "Home", new { area = "TestLayout" })">添加产品</a></li>
                    <li><a href="@Url.Action("ProductEdit", "Home", new { area = "TestLayout", id = 1 })">编辑产品</a></li>
                </ul>
            </li>
            <li>
                <a href="#" class="menu-item">
                    <i class="fa fa-bar-chart-o" aria-hidden="true"></i>
                    <span>报表统计</span>
                    <span class="menu-toggle">▶</span>
                </a>
                <ul class="submenu">
                    <li><a href="@Url.Action("SalesReport", "Home", new { area = "TestLayout" })">销售报表</a></li>
                    <li><a href="@Url.Action("UserReport", "Home", new { area = "TestLayout" })">用户报表</a></li>
                    <li><a href="@Url.Action("ProductReport", "Home", new { area = "TestLayout" })">产品报表</a></li>
                </ul>
            </li>
            <li>
                <a href="#" class="menu-item">
                    <i class="fa fa-cog" aria-hidden="true"></i>
                    <span>系统设置</span>
                    <span class="menu-toggle">▶</span>
                </a>
                <ul class="submenu">
                    <li><a href="@Url.Action("SystemConfig", "Home", new { area = "TestLayout" })">系统配置</a></li>
                    <li><a href="@Url.Action("UserConfig", "Home", new { area = "TestLayout" })">用户配置</a></li>
                    <li><a href="@Url.Action("SecurityConfig", "Home", new { area = "TestLayout" })">安全设置</a></li>
                </ul>
            </li>
            <li>
                <a href="#" class="menu-item">
                    <i class="fa fa-question-circle" aria-hidden="true"></i>
                    <span>帮助中心</span>
                    <span class="menu-toggle">▶</span>
                </a>
                <ul class="submenu">
                    <li><a href="@Url.Action("HelpIndex", "Home", new { area = "TestLayout" })">帮助首页</a></li>
                    <li><a href="@Url.Action("FAQ", "Home", new { area = "TestLayout" })">常见问题</a></li>
                    <li><a href="@Url.Action("Contact", "Home", new { area = "TestLayout" })">联系我们</a></li>
                </ul>
            </li>
            <li>
                <a href="#" class="menu-item">
                    <i class="fa fa-info-circle" aria-hidden="true"></i>
                    <span>关于我们</span>
                    <span class="menu-toggle">▶</span>
                </a>
                <ul class="submenu">
                    <li><a href="@Url.Action("about", "home", new { area = "testLayout" })">公司介绍</a></li>
                    <li><a href="@Url.Action("Team", "Home", new { area = "TestLayout" })">团队成员</a></li>
                    <li><a href="@Url.Action("Careers", "Home", new { area = "TestLayout" })">招贤纳士</a></li>
                </ul>
            </li>
        </ul>
    </nav>
    
    <!-- 右侧内容区 -->
    <main class="main-content">
        <div class="content-container">
          
        </div>
    </main>
    
    <!-- 引用外部JS文件 -->
    <script src="/admin/js/testlayout.js"></script>
    
   
</body>

</html>
