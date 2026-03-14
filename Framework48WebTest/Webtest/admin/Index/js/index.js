/**
 * 后台首页模块
 * 使用Promise异步方式处理所有API请求
 */

/**
 * 初始化页面
 */
$(document).ready(function() {
    loadStatistics();
    loadRecentOrders();
});

/**
 * 加载统计数据
 */
async function loadStatistics() {
    try {
        // 并行请求所有统计数据
        const [productsCount, ordersCount, salesAmount, todayOrders] = await Promise.all([
            loadProductCount(),
            loadOrderCount(),
            loadSalesAmount(),
            loadTodayOrders()
        ]);
        
        // 更新UI
        $('#totalProducts').text(productsCount);
        $('#totalOrders').text(ordersCount);
        $('#totalSales').text('¥' + salesAmount.toFixed(2));
        $('#todayOrders').text(todayOrders);
    } catch (error) {
        console.error('加载统计数据失败:', error);
        // 加载失败时显示错误信息
        $('#totalProducts').text('加载失败');
        $('#totalOrders').text('加载失败');
        $('#totalSales').text('加载失败');
        $('#todayOrders').text('加载失败');
    }
}

/**
 * 加载产品数量
 */
async function loadProductCount() {
    const res = await webrequest('/api/products/default.aspx/GetList', { gettype: 'count' }, { showLoading: false });
    return res.success ? res.total : 0;
}

/**
 * 加载订单数量
 */
async function loadOrderCount() {
    const res = await webrequest('/api/orders/default.aspx/GetList', { gettype: 'count' }, { showLoading: false });
    return res.success ? res.total : 0;
}

/**
 * 加载销售总额
 */
async function loadSalesAmount() {
    // 这里需要实现一个获取销售总额的API
    // 暂时使用模拟数据
    return 0;
}

/**
 * 加载今日订单数
 */
async function loadTodayOrders() {
    // 这里需要实现一个获取今日订单数的API
    // 暂时使用模拟数据
    return 0;
}

/**
 * 加载最近订单
 */
async function loadRecentOrders() {
    try {
        const res = await webrequest('/api/orders/default.aspx/GetList', {
            gettype: 'top',
            top: 10,
            orderby: 'created_at desc'
        }, { showLoading: false });
        
        if (res.success && res.data) {
            renderOrderList(res.data);
        }
    } catch (error) {
        console.error('加载最近订单失败:', error);
        $('#orderLoading').text('加载失败');
    }
}

/**
 * 渲染订单列表
 */
function renderOrderList(orders) {
    const orderList = $('#orderList');
    orderList.empty();
    
    if (orders.length === 0) {
        orderList.append('<tr><td colspan="5" class="loading">暂无订单数据</td></tr>');
    } else {
        orders.forEach(order => {
            const statusText = getStatusText(order.status);
            const createdAt = order.created_at ? new Date(order.created_at).toLocaleString('zh-CN') : '';
            
            orderList.append(`
                <tr>
                    <td>${order.order_no}</td>
                    <td>${order.user_id}</td>
                    <td>¥${order.total_amount ? order.total_amount.toFixed(2) : '0.00'}</td>
                    <td>${statusText}</td>
                    <td>${createdAt}</td>
                </tr>
            `);
        });
    }
    
    // 显示表格，隐藏加载提示
    $('#orderLoading').hide();
    $('#orderTable').show();
}

/**
 * 获取订单状态文本
 */
function getStatusText(status) {
    switch (status) {
        case 0:
            return '待付款';
        case 1:
            return '待发货';
        case 2:
            return '待收货';
        case 3:
            return '已完成';
        case 4:
            return '已取消';
        default:
            return '未知';
    }
}