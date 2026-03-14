<%@ Page Language="C#" AutoEventWireup="true" CodeFile="default.aspx.cs" Inherits="admin_products" %>
<%@ Register Src="~/admin/include/Header.ascx" TagPrefix="uc1" TagName="Header" %>
<%@ Register Src="~/admin/include/Sidebar.ascx" TagPrefix="uc1" TagName="Sidebar" %>
<%@ Register Src="~/admin/include/CommonResources.ascx" TagPrefix="uc1" TagName="CommonResources" %>

<!DOCTYPE html>

<html xmlns="http://www.w3.org/1999/xhtml">
<head runat="server">
    <meta http-equiv="Content-Type" content="text/html; charset=utf-8" />
    <title>后台管理系统 - 产品管理</title>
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
        .form-group select,
        .form-group textarea {
            width: 100%;
            padding: 10px;
            border: 1px solid #e8e8e8;
            border-radius: 4px;
        }
        
        .form-group textarea {
            height: 100px;
            resize: vertical;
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
        
        .btn-sm {
            padding: 5px 10px;
            font-size: 12px;
        }
        
        .products-list {
            background-color: white;
            padding: 20px;
            border-radius: 8px;
            box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
        }
        
        .products-list h2 {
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
        
        .error-message {
            color: #ff4d4f;
            margin-top: 10px;
        }
        
        .success-message {
            color: #52c41a;
            margin-top: 10px;
        }
        
        .pagination-container {
            margin-top: 20px;
            padding-top: 20px;
            border-top: 1px solid #e8e8e8;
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
                <h1>产品管理</h1>
            </div>
            
            <!-- 添加/编辑产品 -->
            <div class="actions">
                <h2 id="formTitle">添加产品</h2>
                <form id="productForm">
                    <div class="form-group">
                        <label for="productName">产品名称</label>
                        <input type="text" id="productName" name="productName" placeholder="请输入产品名称" />
                    </div>
                    <div class="form-group">
                        <label for="productDescription">产品描述</label>
                        <textarea id="productDescription" name="productDescription" placeholder="请输入产品描述"></textarea>
                    </div>
                    <div class="form-group">
                        <label for="productPrice">产品价格</label>
                        <input type="number" id="productPrice" name="productPrice" placeholder="请输入产品价格" step="0.01" />
                    </div>
                    <div class="form-group">
                        <label for="productCategory">产品分类</label>
                        <select id="productCategory" name="productCategory">
                            <option value="0">请选择分类</option>
                        </select>
                    </div>
                    <div class="form-group">
                        <label for="productStock">产品库存</label>
                        <input type="number" id="productStock" name="productStock" placeholder="请输入产品库存" />
                    </div>
                    <div class="form-group">
                        <label for="productRemainingStock">剩余库存</label>
                        <input type="number" id="productRemainingStock" name="productRemainingStock" placeholder="请输入剩余库存" />
                    </div>
                    <div class="form-group">
                        <label for="productIsActive">是否上架</label>
                        <select id="productIsActive" name="productIsActive">
                            <option value="true">是</option>
                            <option value="false">否</option>
                        </select>
                    </div>
                    <button type="button" class="btn btn-primary" id="saveProduct">保存产品</button>
                    <button type="button" class="btn btn-success" id="resetProductForm" style="display:none;">重置</button>
                    <div id="productMessage"></div>
                </form>
            </div>
            
            <!-- 产品列表 -->
            <div class="products-list">
                <h2>产品列表</h2>
                <table id="productTable">
                    <thead>
                        <tr>
                            <th>ID</th>
                            <th>产品名称</th>
                            <th>价格</th>
                            <th>分类</th>
                            <th>库存</th>
                            <th>剩余库存</th>
                            <th>已售</th>
                            <th>状态</th>
                            <th>创建时间</th>
                            <th>操作</th>
                        </tr>
                    </thead>
                    <tbody id="productList">
                        <tr class="product-item" ssdyz-data-list-item style="visibility:hidden;">
                            <td>#id#</td>
                            <td>#name#</td>
                            <td>¥#price#</td>
                            <td>#category_name#</td>
                            <td>#stock#</td>
                            <td>#remaining_stock#</td>
                            <td>#sold_count#</td>
                            <td>#is_active_text#</td>
                            <td>#created_at#</td>
                            <td>
                                <button class="btn btn-primary btn-sm edit-btn" data-id="#id#">编辑</button>
                                <button class="btn btn-danger btn-sm delete-btn" data-id="#id#">删除</button>
                            </td>
                        </tr>
                    </tbody>
                </table>
                <div class="pagination-container" id="pagination"></div>
            </div>
        </div>
    </main>
    
    <!-- 公共JS和CSS资源 -->
    <uc1:CommonResources runat="server" ID="CommonResources" />
    
    <!-- 引用外部JS文件 -->
    <script src="/admin/js/menu-script.js"></script>
    <script src="/admin/products/js/products.js"></script>
</body>
</html>