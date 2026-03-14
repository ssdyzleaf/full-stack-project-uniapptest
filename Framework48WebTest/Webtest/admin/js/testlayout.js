// 页面加载完成后执行
document.addEventListener('DOMContentLoaded', function() {
    // 获取所有菜单切换按钮
    const menuItems = document.querySelectorAll('.menu-item');
    const currentUrl = window.location.href;
    
    // 菜单展开/折叠功能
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
    
    // 匹配当前URL，高亮活动菜单项并展开父菜单
    const allLinks = document.querySelectorAll('.sidebar a');
    let activeLink = null;
    
    // 移除所有链接的active类
    allLinks.forEach(link => {
        link.classList.remove('active');
    });
    
    allLinks.forEach(link => {
        // 跳过href为#的链接
        if (link.getAttribute('href') === '#') {
            return;
        }
        
        if (link.href === currentUrl) {
            
            activeLink = link;
            link.classList.add('active');
            
            // 展开父菜单
            const parentLi = link.closest('ul.submenu');
            if (parentLi) {
                parentLi.classList.add('open');
                const parentMenuItem = parentLi.previousElementSibling;
                if (parentMenuItem) {
                    parentMenuItem.querySelector('.menu-toggle').classList.add('open');
                }
            }
        }
    });
    
    // 如果找到活动链接，调整滚动位置确保可见
    if (activeLink) {
        const sidebar = document.querySelector('.sidebar');
        const linkRect = activeLink.getBoundingClientRect();
        const sidebarRect = sidebar.getBoundingClientRect();
        
        // 计算链接在侧边栏中的位置
        const linkTop = linkRect.top - sidebarRect.top + sidebar.scrollTop;
        const linkBottom = linkTop + linkRect.height;
        
        // 检查链接是否在可视区域内
        if (linkTop < sidebar.scrollTop || linkBottom > sidebar.scrollTop + sidebarRect.height) {
            // 调整滚动位置，使链接居中显示
            const scrollTo = linkTop - (sidebarRect.height / 2) + (linkRect.height / 2);
            sidebar.scrollTop = Math.max(0, scrollTo);
        }
    }
    
    // 侧边栏隐藏/显示切换功能
    const menuToggleBtn = document.getElementById('menuToggle');
    const sidebar = document.querySelector('.sidebar');
    
    menuToggleBtn.addEventListener('click', function() {
        sidebar.classList.toggle('collapsed');
    });
});