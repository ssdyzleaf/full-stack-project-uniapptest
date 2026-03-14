/**
 * 订单详情管理模块
 * 使用Promise异步方式处理所有API请求
 */

// 全局变量
let orderDetailPagination = null;

/**
 * 初始化页面
 */
$(document).ready(function() {
    initOrderDetailPagination();
    initEventBindings();
    loadOrderDetailList();
});

/**
 * 初始化事件绑定
 */
function initEventBindings() {
    // 搜索按钮
    $('#searchBtn').click(() => searchOrderDetails());
    
    // 重置按钮
    $('#resetBtn').click(() => resetSearch());
    
    // 查看详情
    $('#orderDetailList').on('click', '.view-btn', function() {
        const id = $(this).data('id');
        viewOrderDetail(id);
    });
    
    // 关闭模态框
    $('#closeModal').click(() => closeModal());
    
    // 点击模态框外部关闭
    $(window).click(function(event) {
        if ($(event.target).is('#orderDetailModal')) {
            closeModal();
        }
    });
}

/**
 * 初始化订单详情分页
 */
function initOrderDetailPagination() {
    orderDetailPagination = new Pagination({
        url: '/api/order_details/default.aspx/GetList',
        where: { wheretype: "default" },
        listContainer: 'orderDetailList',
        paginationContainer: 'orderDetailPagination',
        pageSize: 10,
        currentPage: 1,
        itemTemplatePropertyName: 'ssdyz-data-list-item',
        dataFormat: function(data) {
            // 格式化数据
            return data.map(item => {
                item.subtotal = (parseFloat(item.unit_price) * parseInt(item.quantity)).toFixed(2);
                item.has_attributes = item.has_attributes ? 'inline' : 'none';
                item.no_attributes = item.has_attributes ? 'none' : 'inline';
                return item;
            });
        }
    });
}

/**
 * 加载订单详情列表
 */
function loadOrderDetailList() {
    if (orderDetailPagination) {
        orderDetailPagination.refresh();
    }
}

/**
 * 搜索订单详情
 */
function searchOrderDetails() {
    const orderId = $('#searchOrderId').val();
    const productId = $('#searchProductId').val();
    
    const where = { wheretype: "default" };
    
    if (orderId) {
        where.order_id = orderId;
    }
    
    if (productId) {
        where.product_id = productId;
    }
    
    if (orderDetailPagination) {
        orderDetailPagination.setWhere(where);
        orderDetailPagination.refresh();
    }
}

/**
 * 重置搜索
 */
function resetSearch() {
    $('#searchOrderId').val('');
    $('#searchProductId').val('');
    
    if (orderDetailPagination) {
        orderDetailPagination.setWhere({ wheretype: "default" });
        orderDetailPagination.refresh();
    }
}

/**
 * 查看订单详情
 * @param {number} id - 订单详情ID
 * @returns {Promise}
 */
async function viewOrderDetail(id) {
    try {
        // 获取订单详情
        const detailRes = await webrequest('/api/order_details/default.aspx/GetOrderDetail', { id: id }, {
            showLoading: true,
            loadingText: '加载中...'
        });
        
        if (!detailRes.success || !detailRes.data) {
            alert('获取订单详情失败');
            return;
        }
        
        const detail = detailRes.data;
        
        // 获取订单信息
        let orderInfo = null;
        try {
            const orderRes = await webrequest('/api/orders/default.aspx/GetOrder', { id: detail.order_id }, { showLoading: false });
            if (orderRes.success && orderRes.data) {
                orderInfo = orderRes.data;
            }
        } catch (e) {
            console.error('获取订单信息失败:', e);
        }
        
        // 获取产品信息
        let productName = '未知产品';
        try {
            const productRes = await webrequest('/api/products/default.aspx/GetProduct', { id: detail.product_id }, { showLoading: false });
            if (productRes.success && productRes.data) {
                productName = productRes.data.name;
            }
        } catch (e) {
            console.error('获取产品信息失败:', e);
        }
        
        // 获取订单详情属性
        let attributesHtml = '';
        try {
            const attrRes = await webrequest('/api/order_detail_attributes/default.aspx/GetByOrderDetailId', { order_detail_id: id }, { showLoading: false });
            
            if (attrRes.success && attrRes.data && attrRes.data.length > 0) {
                const attrDetails = await Promise.all(
                    attrRes.data.map(async (attr) => {
                        try {
                            const [attrNameRes, valueRes] = await Promise.all([
                                webrequest('/api/attributes/default.aspx/GetAttribute', { id: attr.attribute_id }, { showLoading: false }),
                                webrequest('/api/attribute_values/default.aspx/GetAttributeValue', { id: attr.attribute_value_id }, { showLoading: false })
                            ]);
                            
                            return {
                                attribute_name: attrNameRes.success ? attrNameRes.data.name : '未知属性',
                                attribute_value: valueRes.success ? valueRes.data.value : '未知值'
                            };
                        } catch (e) {
                            return { attribute_name: '未知', attribute_value: '未知' };
                        }
                    })
                );
                
                attributesHtml = `
                    <div class="detail-section">
                        <h4>产品属性</h4>
                        <ul class="attributes-list">
                            ${attrDetails.map(attr => `<li>${attr.attribute_name}: ${attr.attribute_value}</li>`).join('')}
                        </ul>
                    </div>
                `;
            } else {
                attributesHtml = '<p>无选中属性</p>';
            }
        } catch (e) {
            attributesHtml = '<p>加载属性失败</p>';
        }
        
        // 计算小计
        const subtotal = (parseFloat(detail.unit_price) * parseInt(detail.quantity)).toFixed(2);
        
        // 显示详情
        const detailHtml = `
            <div class="detail-section">
                <h4>基本信息</h4>
                <div class="detail-row">
                    <div class="detail-label">详情ID：</div>
                    <div class="detail-value">${detail.id}</div>
                </div>
                <div class="detail-row">
                    <div class="detail-label">订单ID：</div>
                    <div class="detail-value">${detail.order_id}</div>
                </div>
                ${orderInfo ? `
                <div class="detail-row">
                    <div class="detail-label">订单编号：</div>
                    <div class="detail-value">${orderInfo.order_no}</div>
                </div>
                ` : ''}
            </div>
            
            <div class="detail-section">
                <h4>产品信息</h4>
                <div class="detail-row">
                    <div class="detail-label">产品ID：</div>
                    <div class="detail-value">${detail.product_id}</div>
                </div>
                <div class="detail-row">
                    <div class="detail-label">产品名称：</div>
                    <div class="detail-value">${productName}</div>
                </div>
                <div class="detail-row">
                    <div class="detail-label">单价：</div>
                    <div class="detail-value">¥${detail.unit_price}</div>
                </div>
                <div class="detail-row">
                    <div class="detail-label">数量：</div>
                    <div class="detail-value">${detail.quantity}</div>
                </div>
                <div class="detail-row">
                    <div class="detail-label">小计：</div>
                    <div class="detail-value" style="color: #ff4d4f; font-weight: bold;">¥${subtotal}</div>
                </div>
            </div>
            
            ${attributesHtml}
        `;
        
        $('#orderDetailContent').html(detailHtml);
        $('#orderDetailModal').show();
        
    } catch (error) {
        console.error('加载订单详情失败:', error);
        alert('加载订单详情失败: ' + error.message);
    }
}

/**
 * 关闭模态框
 */
function closeModal() {
    $('#orderDetailModal').hide();
    $('#orderDetailContent').html('<p>加载中...</p>');
}
