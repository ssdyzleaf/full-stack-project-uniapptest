<%@ Control Language="C#" AutoEventWireup="true" CodeFile="Sidebar.ascx.cs" Inherits="admin_include_Sidebar" %>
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
                <li><a href="../index/default.aspx">仪表盘</a></li>
            </ul>
        </li>
        <li>
            <a href="#" class="menu-item">
                <i class="fa fa-tasks" aria-hidden="true"></i>
                <span>产品管理</span>
                <span class="menu-toggle">▶</span>
            </a>
            <ul class="submenu">
                <li><a href="../products/default.aspx">产品列表</a></li>
            </ul>
        </li>
        <li>
            <a href="#" class="menu-item">
                <i class="fa fa-list" aria-hidden="true"></i>
                <span>分类管理</span>
                <span class="menu-toggle">▶</span>
            </a>
            <ul class="submenu">
                <li><a href="../categories/default.aspx">分类列表</a></li>
            </ul>
        </li>
        <li>
            <a href="#" class="menu-item">
                <i class="fa fa-shopping-cart" aria-hidden="true"></i>
                <span>订单管理</span>
                <span class="menu-toggle">▶</span>
            </a>
            <ul class="submenu">
                <li><a href="../orders/default.aspx">订单列表</a></li>
            </ul>
        </li>
    </ul>
</nav>

   <!-- 引用菜单脚本 -->
    <script src="/admin/js/menu-script.js"></script>