<%@ Page Language="C#" AutoEventWireup="true" CodeFile="default.aspx.cs" Inherits="admin_attributes" %>
<%@ Register Src="~/admin/include/Header.ascx" TagPrefix="uc1" TagName="Header" %>
<%@ Register Src="~/admin/include/Sidebar.ascx" TagPrefix="uc1" TagName="Sidebar" %>
<%@ Register Src="~/admin/include/CommonResources.ascx" TagPrefix="uc1" TagName="CommonResources" %>

<!DOCTYPE html>

<html xmlns="http://www.w3.org/1999/xhtml">
<head runat="server">
    <meta http-equiv="Content-Type" content="text/html; charset=utf-8" />
    <title>后台管理系统 - 属性管理</title>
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
        
        .tab-nav {
            background-color: white;
            padding: 0 20px;
            border-radius: 8px 8px 0 0;
            border-bottom: 1px solid #e8e8e8;
            display: flex;
        }
        
        .tab-nav .tab-item {
            padding: 15px 25px;
            cursor: pointer;
            border-bottom: 2px solid transparent;
            transition: all 0.3s;
        }
        
        .tab-nav .tab-item:hover {
            color: #1890ff;
        }
        
        .tab-nav .tab-item.active {
            color: #1890ff;
            border-bottom-color: #1890ff;
        }
        
        .tab-content {
            display: none;
        }
        
        .tab-content.active {
            display: block;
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
            height: 80px;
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
        
        .btn-sm {
            padding: 5px 10px;
            font-size: 12px;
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
                <h1>属性管理</h1>
            </div>
            
            <!-- 标签页导航 -->
            <div class="tab-nav">
                <div class="tab-item active" data-tab="attributes">属性管理</div>
                <div class="tab-item" data-tab="attributeValues">属性值管理</div>
            </div>
            
            <!-- 属性管理标签页 -->
            <div id="attributesTab" class="tab-content active">
                <!-- 添加/编辑属性 -->
                <div class="actions">
                    <h2>添加属性</h2>
                    <form id="attributeForm">
                        <input type="hidden" id="attributeId" />
                        <div class="form-group">
                            <label for="attributeName">属性名称</label>
                            <input type="text" id="attributeName" placeholder="请输入属性名称，如：颜色、尺寸" />
                        </div>
                        <div class="form-group">
                            <label for="attributeDescription">属性描述</label>
                            <textarea id="attributeDescription" placeholder="请输入属性描述"></textarea>
                        </div>
                        <div class="form-group">
                            <label for="attributeSortOrder">排序</label>
                            <input type="number" id="attributeSortOrder" placeholder="请输入排序号，数字越小越靠前" value="0" />
                        </div>
                        <button type="button" class="btn btn-primary" id="saveAttribute">保存属性</button>
                        <button type="button" class="btn btn-warning" id="resetAttributeForm" style="display:none;">取消编辑</button>
                        <div id="attributeMessage"></div>
                    </form>
                </div>
                
                <!-- 属性列表 -->
                <div class="list-container">
                    <h2>属性列表</h2>
                    <div id="attributeList">
                        <table>
                            <thead>
                                <tr>
                                    <th>ID</th>
                                    <th>属性名称</th>
                                    <th>描述</th>
                                    <th>排序</th>
                                    <th>创建时间</th>
                                    <th>操作</th>
                                </tr>
                            </thead>
                            <tbody ssdyz-data-list-item style="visibility:hidden;">
                                <tr>
                                    <td>#id#</td>
                                    <td>#name#</td>
                                    <td>#description#</td>
                                    <td>#sort_order#</td>
                                    <td>#created_at#</td>
                                    <td>
                                        <button class="btn btn-primary btn-sm edit-attr-btn" data-id="#id#">编辑</button>
                                        <button class="btn btn-danger btn-sm delete-attr-btn" data-id="#id#">删除</button>
                                        <button class="btn btn-success btn-sm view-values-btn" data-id="#id#" data-name="#name#">查看属性值</button>
                                    </td>
                                </tr>
                            </tbody>
                        </table>
                    </div>
                    <div class="pagination-container" id="attributePagination"></div>
                </div>
            </div>
            
            <!-- 属性值管理标签页 -->
            <div id="attributeValuesTab" class="tab-content">
                <!-- 添加/编辑属性值 -->
                <div class="actions">
                    <h2>添加属性值 <span id="currentAttributeName" style="color:#1890ff;"></span></h2>
                    <form id="attributeValueForm">
                        <input type="hidden" id="attributeValueId" />
                        <div class="form-group">
                            <label for="valueAttributeId">所属属性</label>
                            <select id="valueAttributeId">
                                <option value="0">请选择属性</option>
                            </select>
                        </div>
                        <div class="form-group">
                            <label for="attributeValue">属性值</label>
                            <input type="text" id="attributeValue" placeholder="请输入属性值，如：红色、XL" />
                        </div>
                        <div class="form-group">
                            <label for="valueSortOrder">排序</label>
                            <input type="number" id="valueSortOrder" placeholder="请输入排序号" value="0" />
                        </div>
                        <button type="button" class="btn btn-primary" id="saveAttributeValue">保存属性值</button>
                        <button type="button" class="btn btn-warning" id="resetValueForm" style="display:none;">取消编辑</button>
                        <div id="attributeValueMessage"></div>
                    </form>
                </div>
                
                <!-- 属性值列表 -->
                <div class="list-container">
                    <h2>属性值列表</h2>
                    <div id="attributeValueList">
                        <table>
                            <thead>
                                <tr>
                                    <th>ID</th>
                                    <th>所属属性</th>
                                    <th>属性值</th>
                                    <th>排序</th>
                                    <th>创建时间</th>
                                    <th>操作</th>
                                </tr>
                            </thead>
                            <tbody ssdyz-data-list-item style="visibility:hidden;">
                                <tr>
                                    <td>#id#</td>
                                    <td>#attribute_name#</td>
                                    <td>#value#</td>
                                    <td>#sort_order#</td>
                                    <td>#created_at#</td>
                                    <td>
                                        <button class="btn btn-primary btn-sm edit-value-btn" data-id="#id#">编辑</button>
                                        <button class="btn btn-danger btn-sm delete-value-btn" data-id="#id#">删除</button>
                                    </td>
                                </tr>
                            </tbody>
                        </table>
                    </div>
                    <div class="pagination-container" id="attributeValuePagination"></div>
                </div>
            </div>
        </div>
    </main>
    
    <!-- 公共JS和CSS资源 -->
    <uc1:CommonResources runat="server" ID="CommonResources" />
    
    <!-- 引用外部JS文件 -->
    <script src="/admin/js/menu-script.js"></script>
    <script src="/admin/attributes/js/attributes.js"></script>
</body>
</html>
