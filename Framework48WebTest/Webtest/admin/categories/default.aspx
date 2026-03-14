<%@ Page Language="C#" AutoEventWireup="true" CodeFile="default.aspx.cs" Inherits="admin_categories" %>
<%@ Register Src="~/admin/include/Header.ascx" TagPrefix="uc1" TagName="Header" %>
<%@ Register Src="~/admin/include/Sidebar.ascx" TagPrefix="uc1" TagName="Sidebar" %>
<%@ Register Src="~/admin/include/CommonResources.ascx" TagPrefix="uc1" TagName="CommonResources" %>

<!DOCTYPE html>

<html xmlns="http://www.w3.org/1999/xhtml">
<head runat="server">
    <meta http-equiv="Content-Type" content="text/html; charset=utf-8" />
    <title>后台管理系统 - 分类管理</title>
    <link rel="stylesheet" href="~/admin/css/font-awesome.css" />
    <link rel="stylesheet" href="~/admin/css/testlayout.css" />
    <link rel="stylesheet" href="~/js/LeafCommon/layer/skin/layer.css" />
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
        
        .page-header .btn {
            float: right;
            margin-top: -5px;
        }
        
        .categories-list {
            background-color: white;
            padding: 20px;
            border-radius: 8px;
            box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
        }
        
        .categories-list h2 {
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
        
        .form-group {
            margin-bottom: 20px;
        }
        
        .form-group label {
            display: block;
            margin-bottom: 8px;
            color: #666;
            font-weight: 500;
            font-size: 14px;
        }
        
        .form-group input,
        .form-group select {
            width: 100%;
            padding: 12px 15px;
            border: 1px solid #d9d9d9;
            border-radius: 4px;
            font-size: 14px;
            transition: all 0.3s;
        }
        
        .form-group input:focus,
        .form-group select:focus {
            border-color: #1890ff;
            box-shadow: 0 0 0 2px rgba(24, 144, 255, 0.2);
            outline: none;
        }
        
        /* 表单控件样式 */
        .form-control {
            width: 100%;
            padding: 12px 15px;
            border: 1px solid #d9d9d9;
            border-radius: 4px;
            font-size: 14px;
            transition: all 0.3s;
            background-color: #fff;
        }
        
        .form-control:focus {
            border-color: #1890ff;
            box-shadow: 0 0 0 2px rgba(24, 144, 255, 0.2);
            outline: none;
        }
        
        /* 必填项标记 */
        .required {
            color: #ff4d4f;
            font-size: 14px;
            margin-left: 4px;
        }
        
        /* 表单消息 */
        .form-message {
            margin-top: 12px;
            padding: 10px 15px;
            border-radius: 4px;
            font-size: 14px;
        }
        
        .error-message {
            color: #ff4d4f;
            background-color: #fff2f0;
            border: 1px solid #ffccc7;
        }
        
        .success-message {
            color: #52c41a;
            background-color: #f6ffed;
            border: 1px solid #b7eb8f;
        }
        
        .pagination-container {
            margin-top: 20px;
            padding-top: 20px;
            border-top: 1px solid #e8e8e8;
        }
        
        /* 弹出窗口样式 */
        .category-form-container {
            padding: 0;
            width: 100%;
            box-sizing: border-box;
            background-color: #fff;
            border-radius: 8px;
            overflow: hidden;
        }
        
        .form-content {
            padding: 30px;
        }
        
        .form-content h3 {
            margin-top: 0;
            margin-bottom: 24px;
            color: #333;
            font-size: 18px;
            font-weight: 600;
            text-align: center;
        }
        
        .form-content .form-group {
            margin-bottom: 20px;
        }
        
        .form-content .form-group label {
            display: block;
            margin-bottom: 8px;
            color: #666;
            font-weight: 500;
            font-size: 14px;
        }
        
        .form-content .form-control {
            width: 100%;
            padding: 12px 15px;
            border: 1px solid #d9d9d9;
            border-radius: 4px;
            font-size: 14px;
            transition: all 0.3s;
            background-color: #fff;
        }
        
        .form-content .form-control:focus {
            border-color: #1890ff;
            box-shadow: 0 0 0 2px rgba(24, 144, 255, 0.2);
            outline: none;
        }
        
        .form-content .form-group:last-child {
            margin-bottom: 24px;
        }
        
        .form-content .form-message {
            margin-top: 12px;
            padding: 10px 15px;
            border-radius: 4px;
            font-size: 14px;
        }
        
        .form-content .btn {
            min-width: 80px;
            padding: 10px 20px;
            font-size: 14px;
            border-radius: 4px;
            transition: all 0.3s;
        }
        
        .form-content .btn:first-child {
            margin-right: 12px;
        }
        
        .form-content .btn:hover {
            opacity: 0.8;
        }
        
        .form-content .btn:active {
            transform: translateY(1px);
        }
        
        /* 分类列表容器 */
        .category-list-container {
            border: 1px solid #e8e8e8;
            border-radius: 8px;
            overflow: hidden;
        }
        
        /* 分类列表头部 */
        .category-list-header {
            display: flex;
            background-color: #fafafa;
            font-weight: bold;
            color: #333;
            border-bottom: 1px solid #e8e8e8;
        }
        
        .category-list-header > div {
            padding: 12px;
            text-align: left;
        }
        
        /* 头部列宽度 */
        .header-id {
            flex: 0 0 60px;
        }
        
        .header-name {
            flex: 0 0 150px;
        }
        
        .header-description {
            flex: 1;
        }
        
        .header-parent {
            flex: 0 0 120px;
        }
        
        .header-sort {
            flex: 0 0 80px;
        }
        
        .header-created {
            flex: 0 0 150px;
        }
        
        .header-action {
            flex: 0 0 120px;
        }
        
        /* 分类列表项 */
        .category-item {
            display: flex;
            border-bottom: 1px solid #e8e8e8;
        }
        
        .category-item:hover {
            background-color: #f5f5f5;
        }
        
        .category-item > div {
            padding: 12px;
            text-align: left;
        }
        
        /* 列表项列宽度 */
        .item-id {
            flex: 0 0 60px;
        }
        
        .item-name {
            flex: 0 0 150px;
        }
        
        .item-description {
            flex: 1;
        }
        
        .item-parent {
            flex: 0 0 120px;
        }
        
        .item-sort {
            flex: 0 0 80px;
        }
        
        .item-created {
            flex: 0 0 150px;
        }
        
        .item-action {
            flex: 0 0 120px;
            display: flex;
            gap: 8px;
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
                <h1>分类管理</h1>
                <button type="button" class="btn btn-primary" id="addCategoryBtn">添加分类</button>
            </div>
            
            <!-- 分类列表 -->
            <div class="categories-list">
                <h2>分类列表</h2>
                <div class="category-list-container">
                    <div class="category-list-header">
                        <div class="header-id">ID</div>
                        <div class="header-name">分类名称</div>
                        <div class="header-description">描述</div>
                        <div class="header-parent">父分类</div>
                        <div class="header-sort">排序</div>
                        <div class="header-created">创建时间</div>
                        <div class="header-action">操作</div>
                    </div>
                    <div id="categoryList">
                        <div class="category-item" ssdyz-data-list-item style="visibility:hidden;" data-id="#id#">
                            <div class="item-id">#id#</div>
                            <div class="item-name" data-category-name="#id#">#name#</div>
                            <div class="item-description" data-category-description="#id#">#description#</div>
                            <div class="item-parent" data-category-parent="#id#"></div>
                            <div class="item-sort" data-category-sort="#id#">#sort_order#</div>
                            <div class="item-created">#created_at#</div>
                            <div class="item-action">
                                <button class="btn btn-primary btn-sm edit-btn" data-id="#id#">编辑</button>
                                <button class="btn btn-danger btn-sm delete-btn" data-id="#id#">删除</button>
                            </div>
                        </div>
                    </div>
                    <div class="pagination-container" id="pagination"></div>
                </div>
            </div>
        </div>
    </main>
    
    <!-- 分类表单 -->
    <div style="display:none;">
        <div class="category-form-container">
            <form id="categoryForm">
                <div class="form-content">
                    <h3 id="formTitle">添加分类</h3>
                    <div class="form-group">
                        <label for="categoryName">分类名称 <span class="required">*</span></label>
                        <input type="text" id="categoryName" name="categoryName" placeholder="请输入分类名称" class="form-control" />
                    </div>
                    <div class="form-group">
                        <label for="categoryDescription">分类描述</label>
                        <input type="text" id="categoryDescription" name="categoryDescription" placeholder="请输入分类描述" class="form-control" />
                    </div>
                    <div class="form-group">
                        <label for="categoryParentId">父分类</label>
                        <select id="categoryParentId" name="categoryParentId" class="form-control">
                            <option value="0">无父分类</option>
                        </select>
                    </div>
                    <div class="form-group">
                        <label for="categorySortOrder">排序</label>
                        <input type="number" id="categorySortOrder" name="categorySortOrder" value="0" placeholder="请输入排序值" class="form-control" />
                    </div>
                    <div id="categoryMessage" class="form-message"></div>
                </div>
            </form>
        </div>
    </div>
    
    <!-- 公共JS和CSS资源 -->
    <uc1:CommonResources runat="server" ID="CommonResources" />
    
    <!-- 引用外部JS文件 -->
    <script src="/js/LeafCommon/layer/layer.js"></script>
    <script src="/admin/js/menu-script.js"></script>
   <%-- <script src="/admin/categories/js/categories.js"></script>--%>
    <script>
        new leafJsHelper_page().AddPageJS("/admin/categories/js/categories.js");
</script>
</body>
</html>