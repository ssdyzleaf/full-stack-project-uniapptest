<%@ Page Language="C#" AutoEventWireup="true" CodeFile="default.aspx.cs" Inherits="admin_index" %>
<%@ Register Src="~/admin/include/Header.ascx" TagPrefix="uc1" TagName="Header" %>
<%@ Register Src="~/admin/include/Sidebar.ascx" TagPrefix="uc1" TagName="Sidebar" %>
<%@ Register Src="~/admin/include/CommonResources.ascx" TagPrefix="uc1" TagName="CommonResources" %>

<!DOCTYPE html>

<html xmlns="http://www.w3.org/1999/xhtml">
<head runat="server">
    <meta http-equiv="Content-Type" content="text/html; charset=utf-8" />
    <title>后台管理系统 - 首页</title>
    <link rel="stylesheet" href="~/admin/css/font-awesome.css" />
    <link rel="stylesheet" href="~/admin/css/testlayout.css" />
    <style>
        .stats {
            display: grid;
            grid-template-columns: repeat(4, 1fr);
            gap: 20px;
            margin-bottom: 30px;
        }
        
        .stat-card {
            background-color: white;
            padding: 20px;
            border-radius: 8px;
            box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
            text-align: center;
        }
        
        .stat-card h3 {
            font-size: 14px;
            color: #666;
            margin-bottom: 10px;
        }
        
        .stat-card .value {
            font-size: 24px;
            font-weight: bold;
            color: #1890ff;
        }
        
        .recent-orders {
            background-color: white;
            padding: 20px;
            border-radius: 8px;
            box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
        }
        
        .recent-orders h2 {
            font-size: 18px;
            color: #333;
            margin-bottom: 20px;
        }
        
        table {
            width: 100%;
            border-collapse: collapse;
        }
        
        th, td {
            padding: 12px;
            text-align: left;
            border-bottom: 1px solid #e8e8e8;
        }
        
        th {
            background-color: #fafafa;
            font-weight: bold;
            color: #333;
        }
        
        tr:hover {
            background-color: #f5f5f5;
        }
        
        .page-header {
            background-color: white;
            padding: 20px;
            border-radius: 8px;
            margin-bottom: 30px;
            box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
        }
        
        .page-header h1 {
            font-size: 24px;
            color: #333;
            margin: 0;
        }
        
        .loading {
            text-align: center;
            padding: 20px;
            color: #666;
        }
    </style>
</head>
<body>
    <!-- 顶部导航栏 -->
    <uc1:Header runat="server" ID="Header" />
    
    <!-- 左侧菜单 -->
    <uc1:Sidebar runat="server" ID="Sidebar" />
    
    <!-- 右侧内容区 -->
    <main class="main-content">
        <div class="content-container">
            <!-- 页面标题 -->
            <div class="page-header">
                <h1>欢迎使用后台管理系统</h1>
            </div>
            
            <!-- 统计卡片 -->
            <div class="stats">
                <div class="stat-card">
                    <h3>总产品数</h3>
                    <div class="value" id="totalProducts">加载中...</div>
                </div>
                <div class="stat-card">
                    <h3>总订单数</h3>
                    <div class="value" id="totalOrders">加载中...</div>
                </div>
                <div class="stat-card">
                    <h3>总销售额</h3>
                    <div class="value" id="totalSales">加载中...</div>
                </div>
                <div class="stat-card">
                    <h3>今日订单</h3>
                    <div class="value" id="todayOrders">加载中...</div>
                </div>
            </div>
            
            <!-- 最近订单 -->
            <div class="recent-orders">
                <h2>最近订单</h2>
                <div id="orderLoading" class="loading">加载中...</div>
                <table id="orderTable" style="display: none;">
                    <thead>
                        <tr>
                            <th>订单号</th>
                            <th>用户ID</th>
                            <th>金额</th>
                            <th>状态</th>
                            <th>创建时间</th>
                        </tr>
                    </thead>
                    <tbody id="orderList">
                    </tbody>
                </table>
            </div>
        </div>
    </main>
    
    <!-- 公共JS和CSS资源 -->
    <uc1:CommonResources runat="server" ID="CommonResources" />
    
    <!-- 引用外部JS文件 -->
    <script src="/admin/js/menu-script.js"></script>
    <script src="/admin/Index/js/index.js"></script>
</body>
</html>