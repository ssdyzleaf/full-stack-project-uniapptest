/**
 * 订单管理模块
 * 使用Promise异步方式处理所有API请求
 */

let orderPagination = null;

/**
 * 初始化页面
 */
$(document).ready(function() {
    initOrderPagination();
    initEventBindings();
    loadOrderList();
});

/**
 * 初始化事件绑定
 */
function initEventBindings() {
    $('#orderList').on('click', '.view-btn', function() {
        const id = $(this).data('id');
        showOrderDetails(id);
    });
    
    $('#orderList').on('click', '.ship-btn', function() {
        const id = $(this).data('id');
        const status = $(this).data('status');
        updateOrderStatus(id, 2);
    });
    
    $('#orderList').on('click', '.cancel-btn', function() {
        const id = $(this).data('id');
        updateOrderStatus(id, 4);
    });
    
    $('.close').click(function() {
        closeModal();
    });
    
    $(window).click(function(event) {
        if (event.target.id === 'orderModal') {
            closeModal();
        }
    });
}

/**
 * 初始化订单分页
 */
function initOrderPagination() {
    orderPagination = new Pagination({
        url: '/api/orders/default.aspx/GetList',
        where: { wheretype: "default" },
        listContainer: 'orderList',
        paginationContainer: 'pagination',
        pageSize: 10,
        currentPage: 1,
        itemTemplatePropertyName: 'ssdyz-data-list-item'
    });
}

/**
 * 加载订单列表
 */
function loadOrderList() {
    if (orderPagination) {
        orderPagination.refresh();
    }
}

/**
 * 显示订单详情
 */
async function showOrderDetails(id) {
    try {
        const res = await webrequest('/api/orders/default.aspx/GetOrder', { id: id }, {
            showLoading: true,
            loadingText: '加载中...'
        });
        
        if (res.success && res.data) {
            const order = res.data;
            const statusText = getStatusText(order.status);
            const paymentMethodText = getPaymentMethodText(order.payment_method);
            
            let detailHtml = `
                <div class="order-info">
                    <p><strong>订单号:</strong> ${order.order_no}</p>
                    <p><strong>用户ID:</strong> ${order.user_id}</p>
                    <p><strong>金额:</strong> ¥${order.total_amount ? order.total_amount.toFixed(2) : '0.00'}</p>
                    <p><strong>状态:</strong> ${statusText}</p>
                    <p><strong>支付方式:</strong> ${paymentMethodText}</p>
                    <p><strong>创建时间:</strong> ${order.created_at || ''}</p>
                </div>
            `;
            
            if (order.items && order.items.length > 0) {
                detailHtml += `
                    <div class="order-details">
                        <h3>商品详情</h3>
                        <table>
                            <thead>
                                <tr>
                                    <th>商品名称</th>
                                    <th>数量</th>
                                    <th>单价</th>
                                    <th>小计</th>
                                </tr>
                            </thead>
                            <tbody>
                                ${order.items.map(item => `
                                    <tr>
                                        <td>${item.product_name || ''}</td>
                                        <td>${item.quantity || 0}</td>
                                        <td>¥${item.price ? item.price.toFixed(2) : '0.00'}</td>
                                        <td>¥${((item.price || 0) * (item.quantity || 0)).toFixed(2)}</td>
                                    </tr>
                                `).join('')}
                            </tbody>
                        </table>
                    </div>
                `;
            }
            
            $('#orderDetailContent').html(detailHtml);
            $('#orderModal').show();
        } else {
            $('#orderDetailContent').html('<p>加载失败：' + (res.message || '未知错误') + '</p>');
            $('#orderModal').show();
        }
    } catch (error) {
        $('#orderDetailContent').html('<p>请求失败: ' + error.message + '</p>');
        $('#orderModal').show();
    }
}

/**
 * 更新订单状态
 */
async function updateOrderStatus(id, status) {
    const statusText = getStatusText(status);
    if (!confirm(`确定要将订单状态更改为"${statusText}"吗？`)) {
        return;
    }
    
    try {
        const res = await webrequest('/api/orders/default.aspx/UpdateStatus', { 
            id: id, 
            status: status 
        }, {
            showLoading: true,
            loadingText: '更新中...'
        });
        
        if (res.success) {
            loadOrderList();
        } else {
            alert(res.message || '更新失败');
        }
    } catch (error) {
        alert('更新失败: ' + error.message);
    }
}

/**
 * 关闭模态框
 */
function closeModal() {
    $('#orderModal').hide();
}

/**
 * 获取订单状态文本
 */
function getStatusText(status) {
    switch (status) {
        case 0: return '待付款';
        case 1: return '待发货';
        case 2: return '待收货';
        case 3: return '已完成';
        case 4: return '已取消';
        default: return '未知';
    }
}

/**
 * 获取支付方式文本
 */
function getPaymentMethodText(paymentMethod) {
    switch (paymentMethod) {
        case 1: return '微信支付';
        case 2: return '支付宝';
        case 3: return '银行卡';
        default: return '未支付';
    }
}