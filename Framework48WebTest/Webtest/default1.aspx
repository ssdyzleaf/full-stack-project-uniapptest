<%@ Page Language="C#" AutoEventWireup="true" CodeFile="default1.aspx.cs" Inherits="_default"  %>

<!DOCTYPE html>

<html xmlns="http://www.w3.org/1999/xhtml">
<head runat="server">
  
    <meta http-equiv="Content-Type" content="text/html; charset=utf-8"/>
   
    <title>应用名称 - 官方网站</title>
    <style type="text/css">
        body {
            font-family: 'Arial', sans-serif;
            margin: 0;
            padding: 0;
            background-color: #f5f5f5;
            color: #333;
        }
        .container {
            max-width: 900px;
            margin: 0 auto;
            padding: 40px 20px;
        }
        .app-header {
            text-align: center;
            margin-bottom: 40px;
        }
        .app-title {
            font-size: 2.5em;
            color: #2c3e50;
            margin-bottom: 10px;
        }
        .app-subtitle {
            font-size: 1.2em;
            color: #7f8c8d;
            margin-bottom: 30px;
        }
        .app-content {
            display: flex;
            flex-direction: column;
            align-items: center;
            gap: 40px;
        }
        .app-image {
            width: 100%;
            max-width: 400px;
            border-radius: 20px;
            box-shadow: 0 10px 30px rgba(0, 0, 0, 0.1);
            transition: transform 0.3s ease;
        }
        .app-image:hover {
            transform: translateY(-10px);
        }
        .app-description {
            text-align: center;
            max-width: 600px;
        }
        .app-description h2 {
            font-size: 1.8em;
            color: #2c3e50;
            margin-bottom: 20px;
        }
        .app-description p {
            font-size: 1.1em;
            line-height: 1.6;
            margin-bottom: 20px;
            color: #555;
        }
        .app-features {
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
            gap: 20px;
            width: 100%;
            max-width: 700px;
            margin-top: 30px;
        }
        .feature-item {
            background-color: white;
            padding: 20px;
            border-radius: 10px;
            box-shadow: 0 2px 10px rgba(0, 0, 0, 0.05);
            text-align: center;
        }
        .feature-item h3 {
            font-size: 1.2em;
            color: #2c3e50;
            margin-bottom: 10px;
        }
        .feature-item p {
            font-size: 0.9em;
            color: #777;
        }
        .app-download {
            margin-top: 40px;
            text-align: center;
        }
        .download-btn {
            display: inline-block;
            padding: 15px 30px;
            background-color: #3498db;
            color: white;
            text-decoration: none;
            border-radius: 30px;
            font-size: 1.1em;
            font-weight: bold;
            transition: background-color 0.3s ease;
        }
        .download-btn:hover {
            background-color: #2980b9;
        }
        .app-footer {
            text-align: center;
            margin-top: 60px;
            padding-top: 20px;
            border-top: 1px solid #e0e0e0;
            color: #999;
            font-size: 0.9em;
        }
        .version-form {
            background-color: white;
            padding: 30px;
            border-radius: 10px;
            box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);
            width: 100%;
            max-width: 700px;
            margin-top: 40px;
        }
        .version-form h3 {
            font-size: 1.5em;
            color: #2c3e50;
            margin-bottom: 20px;
            text-align: center;
        }
        .form-group {
            margin-bottom: 20px;
        }
        .form-group label {
            display: block;
            margin-bottom: 5px;
            font-weight: bold;
            color: #2c3e50;
        }
        .form-group input,
        .form-group select,
        .form-group textarea {
            width: 100%;
            padding: 10px;
            border: 1px solid #ddd;
            border-radius: 5px;
            font-size: 1em;
            box-sizing: border-box;
        }
        .form-group textarea {
            resize: vertical;
            min-height: 100px;
        }
        .form-group input:focus,
        .form-group select:focus,
        .form-group textarea:focus {
            outline: none;
            border-color: #3498db;
        }
        .form-group .checkbox-group {
            display: flex;
            align-items: center;
            gap: 10px;
        }
        .form-group .checkbox-group input[type="checkbox"] {
            width: auto;
        }
        .btn-submit {
            width: 100%;
            padding: 12px;
            background-color: #3498db;
            color: white;
            border: none;
            border-radius: 5px;
            font-size: 1.1em;
            font-weight: bold;
            cursor: pointer;
            transition: background-color 0.3s ease;
        }
        .btn-submit:hover {
            background-color: #2980b9;
        }
        .message {
            padding: 10px;
            margin-bottom: 20px;
            border-radius: 5px;
            text-align: center;
        }
        .message.success {
            background-color: #d4edda;
            color: #155724;
            border: 1px solid #c3e6cb;
        }
        .message.error {
            background-color: #f8d7da;
            color: #721c24;
            border: 1px solid #f5c6cb;
        }
    </style>
</head>
<body>
    <form id="form1" runat="server">
    <div class="container">
        <div class="app-header">
            <h1 class="app-title">应用名称</h1>
            <p class="app-subtitle">让生活更美好的智能助手</p>
        </div>
        
        <div class="app-content">
            <img src="https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=modern%20smartphone%20app%20screenshot%20with%20clean%20interface%2C%20blue%20theme%2C%20professional%20design&image_size=landscape_16_9" alt="应用截图" class="app-image" />
            
            <div class="app-description">
                <h2>关于应用</h2>
                <p>这是一款专为现代生活设计的智能应用，旨在帮助用户更高效地管理日常任务，提升生活品质。通过简洁直观的界面，用户可以轻松访问各种功能，让复杂的事情变得简单。</p>
                <p>无论您是需要管理日程、追踪健康数据，还是寻找生活灵感，这款应用都能满足您的需求。我们致力于提供最优质的用户体验，持续优化功能，为您的生活增添便利。</p>
                
                <div class="app-features">
                    <div class="feature-item">
                        <h3>智能管理</h3>
                        <p>自动化处理日常任务，节省您的宝贵时间</p>
                    </div>
                    <div class="feature-item">
                        <h3>个性化推荐</h3>
                        <p>根据您的使用习惯，提供量身定制的内容</p>
                    </div>
                    <div class="feature-item">
                        <h3>数据安全</h3>
                        <p>采用先进的加密技术，保护您的个人信息</p>
                    </div>
                </div>
            </div>
            
            <div class="app-download">
                <a href="#" class="download-btn">立即下载</a>
            </div>

            <div class="version-form">
                <h3>添加App版本</h3>
                <asp:Label ID="lblMessage" runat="server" CssClass="message" Visible="false"></asp:Label>
                
                <div style="text-align: center; margin-bottom: 20px;">
                    <p>点击按钮添加默认版本信息</p>
                    <p style="color: #666; font-size: 0.9em;">默认数据：Android 1.0.0 (100)</p>
                </div>

                <asp:Button ID="btnSubmit" runat="server" Text="添加版本" CssClass="btn-submit" OnClick="btnSubmit_Click" />
            </div>
            
            <div class="app-footer">
                <p>&copy; 2026 应用名称 版权所有</p>
            </div>
        </div>
    </div>
    </form>
</body>
</html>