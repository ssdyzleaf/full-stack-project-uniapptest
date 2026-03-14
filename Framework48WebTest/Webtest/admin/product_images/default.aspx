<%@ Page Language="C#" AutoEventWireup="true" CodeFile="default.aspx.cs" Inherits="admin_product_images" %>
<%@ Register Src="~/admin/include/Header.ascx" TagPrefix="uc1" TagName="Header" %>
<%@ Register Src="~/admin/include/Sidebar.ascx" TagPrefix="uc1" TagName="Sidebar" %>
<%@ Register Src="~/admin/include/CommonResources.ascx" TagPrefix="uc1" TagName="CommonResources" %>

<!DOCTYPE html>

<html xmlns="http://www.w3.org/1999/xhtml">
<head runat="server">
    <meta http-equiv="Content-Type" content="text/html; charset=utf-8" />
    <title>后台管理系统 - 产品图片管理</title>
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
        
        .actions {
            background-color: white;
            padding: 20px;
            border-radius: 8px;
            margin-bottom: 30px;
            box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
        }
        
        .actions h2 {
            font-size: 18px;
            color: #333;
            margin-bottom: 20px;
        }
        
        .form-group {
            margin-bottom: 15px;
        }
        
        .form-group label {
            display: block;
            margin-bottom: 5px;
            color: #666;
        }
        
        .form-group input,
        .form-group select {
            width: 100%;
            padding: 10px;
            border: 1px solid #e8e8e8;
            border-radius: 4px;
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
        
        .product-image {
            width: 80px;
            height: 80px;
            object-fit: cover;
            border-radius: 4px;
            border: 1px solid #e8e8e8;
        }
        
        .image-preview {
            max-width: 200px;
            max-height: 200px;
            margin-top: 10px;
            border: 1px solid #e8e8e8;
            border-radius: 4px;
            display: none;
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
        
        .search-form .form-group {
            display: inline-block;
            margin-right: 15px;
            margin-bottom: 0;
        }
        
        .search-form .form-group input,
        .search-form .form-group select {
            width: 200px;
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
                <h1>产品图片管理</h1>
            </div>
            
            <!-- 搜索栏 -->
            <div class="search-bar">
                <h2>筛选条件</h2>
                <div class="search-form">
                    <div class="form-group">
                        <label for="searchProductId">产品：</label>
                        <select id="searchProductId">
                            <option value="">全部产品</option>
                        </select>
                    </div>
                    <button type="button" class="btn btn-primary" id="searchBtn">搜索</button>
                    <button type="button" class="btn btn-warning" id="resetBtn">重置</button>
                </div>
            </div>
            
            <!-- 添加/编辑图片 -->
            <div class="actions">
                <h2>添加产品图片</h2>
                <form id="imageForm">
                    <input type="hidden" id="imageId" />
                    <div class="form-group">
                        <label for="imageProductId">选择产品</label>
                        <select id="imageProductId">
                            <option value="0">请选择产品</option>
                        </select>
                    </div>
                    <div class="form-group">
                        <label for="imageUrl">图片URL</label>
                        <input type="text" id="imageUrl" placeholder="请输入图片URL地址" />
                        <img id="imagePreview" class="image-preview" alt="图片预览" />
                    </div>
                    <div class="form-group">
                        <label for="imageSortOrder">排序</label>
                        <input type="number" id="imageSortOrder" placeholder="请输入排序号，数字越小越靠前" value="0" />
                    </div>
                    <button type="button" class="btn btn-primary" id="saveImage">保存图片</button>
                    <button type="button" class="btn btn-warning" id="resetForm" style="display:none;">取消编辑</button>
                    <div id="imageMessage"></div>
                </form>
            </div>
            
            <!-- 图片列表 -->
            <div class="list-container">
                <h2>产品图片列表</h2>
                <div id="imageList">
                    <table>
                        <thead>
                            <tr>
                                <th>ID</th>
                                <th>产品ID</th>
                                <th>产品名称</th>
                                <th>图片</th>
                                <th>排序</th>
                                <th>创建时间</th>
                                <th>操作</th>
                            </tr>
                        </thead>
                        <tbody ssdyz-data-list-item style="visibility:hidden;">
                            <tr>
                                <td>#id#</td>
                                <td>#product_id#</td>
                                <td>#product_name#</td>
                                <td><img src="#image_url#" class="product-image" alt="产品图片" onerror="this.src='/images/no-image.png'" /></td>
                                <td>#sort_order#</td>
                                <td>#created_at#</td>
                                <td>
                                    <button class="btn btn-primary btn-sm edit-btn" data-id="#id#">编辑</button>
                                    <button class="btn btn-danger btn-sm delete-btn" data-id="#id#">删除</button>
                                </td>
                            </tr>
                        </tbody>
                    </table>
                </div>
                <div class="pagination-container" id="imagePagination"></div>
            </div>
        </div>
    </main>
    
    <!-- 公共JS和CSS资源 -->
    <uc1:CommonResources runat="server" ID="CommonResources" />
    
    <!-- 引用外部JS文件 -->
    <script src="/admin/js/menu-script.js"></script>
    <script src="/admin/product_images/js/product_images.js"></script>
</body>
</html>
