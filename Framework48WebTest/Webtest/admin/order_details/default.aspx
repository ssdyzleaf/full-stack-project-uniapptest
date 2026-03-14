<%@ Page Language="C#" AutoEventWireup="true" CodeFile="default.aspx.cs" Inherits="admin_order_details" %>
<%@ Register Src="~/admin/include/Header.ascx" TagPrefix="uc1" TagName="Header" %>
<%@ Register Src="~/admin/include/Sidebar.ascx" TagPrefix="uc1" TagName="Sidebar" %>
<%@ Register Src="~/admin/include/CommonResources.ascx" TagPrefix="uc1" TagName="CommonResources" %>

<!DOCTYPE html>

<html xmlns="http://www.w3.org/1999/xhtml">
<head runat="server">
    <meta http-equiv="Content-Type" content="text/html; charset=utf-8" />
    <title>后台管理系统 - 订单详情管理</title>
    <link rel="stylesheet" href="~/admin/css/font-awesome.css" />
    <link rel="stylesheet" href="~/admin/css/testlayout.css" />
    <style>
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
        
        .search-bar {
            background-color: white;
            padding: 20px;
            border-radius: 8px;
            margin-bottom: 30px;
            box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
        }
        
        .search-bar h2 {
            font-size: 18px;
            color: #333;
            margin-bottom: 20px;
        }
        
        .form-group {
            margin-bottom: 15px;
            display: inline-block;
            margin-right: 15px;
        }
        
        .form-group label {
            display: inline-block;
            margin-right: 10px;
            color: #666;
        }
        
        .form-group input,
        .form-group select {
            padding: 8px 12px;
            border: 1px solid #e8e8e8;
            border-radius: 4px;
            width: 200px;
        }
        
        .btn {
            padding: 10px 20px;
            border: none;
            border-radius: 4px;
            cursor: pointer;
            font-size: 14px;
            margin-right: 10px;
        }
        
        .btn-primary {
            background-color: #1890ff;
            color: white;
        }
        
        .btn-success {
            background-color: #52c41a;
            color: white;
        }
        
        .btn-danger {
            background-color: #ff4d4f;
            color: white;
        }
        
        .btn-warning {
            background-color: #faad14;
            color: white;
        }
        
        .btn-info {
            background-color: #13c2c2;
            color: white;
        }
        
        .list-container {
            background-color: white;
            padding: 20px;
            border-radius: 8px;
            box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
        }
        
        .list-container h2 {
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
        
        .pagination-container {
            margin-top: 20px;
            padding-top: 20px;
            border-top: 1px solid #e8e8e8;
        }
        
        .btn-sm {
            padding: 5px 10px;
            font-size: 12px;
        }
        
        .modal {
            display: none;
            position: fixed;
            z-index: 1000;
            left: 0;
            top: 0;
            width: 100%;
            height: 100%;
            background-color: rgba(0, 0, 0, 0.5);
        }
        
        .modal-content {
            background-color: white;
            margin: 5% auto;
            padding: 30px;
            border-radius: 8px;
            width: 800px;
            max-height: 90vh;
            overflow-y: auto;
        }
        
        .modal-header {
            display: flex;
            justify-content: space-between;
            align-items: center;
            margin-bottom: 20px;
            padding-bottom: 15px;
            border-bottom: 1px solid #e8e8e8;
        }
        
        .modal-header h3 {
            margin: 0;
            font-size: 20px;
        }
        
        .close-btn {
            font-size: 28px;
            font-weight: bold;
            color: #aaa;
            cursor: pointer;
        }
        
        .close-btn:hover {
            color: #000;
        }
        
        .detail-section {
            margin-bottom: 20px;
            padding: 15px;
            background-color: #f6ffed;
            border: 1px solid #b7eb8f;
            border-radius: 4px;
        }
        
        .detail-section h4 {
            margin-top: 0;
            color: #52c41a;
        }
        
        .detail-row {
            display: flex;
            margin-bottom: 10px;
        }
        
        .detail-label {
            width: 120px;
            font-weight: bold;
            color: #666;
        }
        
        .detail-value {
            flex: 1;
        }
        
        .attributes-list {
            margin-top: 10px;
        }
        
        .attributes-list li {
            margin-bottom: 5px;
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
                <h1>订单详情管理</h1>
            </div>
            
            <!-- 搜索栏 -->
            <div class="search-bar">
                <h2>筛选条件</h2>
                <div class="form-group">
                    <label for="searchOrderId">订单ID：</label>
                    <input type="number" id="searchOrderId" placeholder="请输入订单ID" />
                </div>
                <div class="form-group">
                    <label for="searchProductId">产品ID：</label>
                    <input type="number" id="searchProductId" placeholder="请输入产品ID" />
                </div>
                <button type="button" class="btn btn-primary" id="searchBtn">搜索</button>
                <button type="button" class="btn btn-warning" id="resetBtn">重置</button>
            </div>
            
            <!-- 订单详情列表 -->
            <div class="list-container">
                <h2>订单详情列表</h2>
                <div id="orderDetailList">
                    <table>
                        <thead>
                            <tr>
                                <th>ID</th>
                                <th>订单ID</th>
                                <th>产品ID</th>
                                <th>产品名称</th>
                                <th>单价</th>
                                <th>数量</th>
                                <th>小计</th>
                                <th>选中属性</th>
                                <th>操作</th>
                            </tr>
                        </thead>
                        <tbody ssdyz-data-list-item style="visibility:hidden;">
                            <tr>
                                <td>#id#</td>
                                <td>#order_id#</td>
                                <td>#product_id#</td>
                                <td>#product_name#</td>
                                <td>¥#unit_price#</td>
                                <td>#quantity#</td>
                                <td>¥#subtotal#</td>
                                <td>
                                    <span style="display:#has_attributes#;" class="badge badge-success">有</span>
                                    <span style="display:#no_attributes#;">无</span>
                                </td>
                                <td>
                                    <button class="btn btn-info btn-sm view-btn" data-id="#id#">查看</button>
                                </td>
                            </tr>
                        </tbody>
                    </table>
                </div>
                <div class="pagination-container" id="orderDetailPagination"></div>
            </div>
        </div>
    </main>
    
    <!-- 查看订单详情模态框 -->
    <div id="orderDetailModal" class="modal">
        <div class="modal-content">
            <div class="modal-header">
                <h3>订单详情</h3>
                <span class="close-btn" id="closeModal">&times;</span>
            </div>
            <div id="orderDetailContent">
                <p>加载中...</p>
            </div>
        </div>
    </div>
    
    <!-- 公共JS和CSS资源 -->
    <uc1:CommonResources runat="server" ID="CommonResources" />
    
    <!-- 引用外部JS文件 -->
    <script src="/admin/js/menu-script.js"></script>
    <script src="/admin/order_details/js/order_details.js"></script>
</body>
</html>
