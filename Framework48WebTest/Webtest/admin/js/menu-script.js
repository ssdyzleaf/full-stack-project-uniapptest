// 页面加载完成后执行
window.onload = function() {
    // 初始化菜单
    initMenu();
};

function initMenu() {
    // 1. 先移除所有链接的active类
    const allLinks = document.querySelectorAll('.sidebar a');
    allLinks.forEach(link => {
        link.classList.remove('active');
    });
    
    // 2. 处理菜单展开/折叠功能
    const menuItems = document.querySelectorAll('.menu-item');
    menuItems.forEach(item => {
        item.addEventListener('click', function(e) {
            e.preventDefault();
            const submenu = this.nextElementSibling;
            const toggle = this.querySelector('.menu-toggle');
            
            // 切换子菜单显示状态
            submenu.classList.toggle('open');
            toggle.classList.toggle('open');
        });
    });
    
    // 3. 匹配当前URL，高亮活动菜单项
    const currentUrl = window.location.href;
    let activeLink = null;
    
    allLinks.forEach(link => {
        // 跳过href为#的链接（主菜单项）
        if (link.getAttribute('href') === '#') {
            return;
        }
        
        // 只在链接的href与当前URL完全匹配时添加active类
        if (link.href === currentUrl) {
            activeLink = link;
            link.classList.add('active');
            
            // 展开父菜单
            const parentLi = link.closest('ul.submenu');
            if (parentLi) {
                parentLi.classList.add('open');
                const parentMenuItem = parentLi.previousElementSibling;
                if (parentMenuItem) {
                    const toggle = parentMenuItem.querySelector('.menu-toggle');
                    if (toggle) {
                        toggle.classList.add('open');
                    }
                }
            }
        }
    });
    
    // 4. 侧边栏隐藏/显示切换功能
    const menuToggleBtn = document.getElementById('menuToggle');
    const sidebar = document.querySelector('.sidebar');
    
    if (menuToggleBtn && sidebar) {
        menuToggleBtn.addEventListener('click', function() {
            sidebar.classList.toggle('collapsed');
        });
    }
}