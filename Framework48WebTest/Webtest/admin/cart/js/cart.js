/**
 * 购物车管理模块
 * 使用Promise异步方式处理所有API请求
 */

// 全局变量
let cartPagination = null;

/**
 * 初始化页面
 */
$(document).ready(function() {
    initCartPagination();
    initEventBindings();
    loadCartList();
});

/**
 * 初始化事件绑定
 */
function initEventBindings() {
    // 搜索按钮
    $('#searchBtn').click(() => searchCart());
    
    // 重置按钮
    $('#resetBtn').click(() => resetSearch());
    
    // 查看详情
    $('#cartList').on('click', '.view-btn', function() {
        const id = $(this).data('id');
        viewCartDetail(id);
    });
    
    // 删除购物车
    $('#cartList').on('click', '.delete-btn', function() {
        const id = $(this).data('id');
        deleteCart(id);
    });
    
    // 关闭模态框
    $('#closeModal').click(() => closeModal());
    
    // 点击模态框外部关闭
    $(window).click(function(event) {
        if ($(event.target).is('#cartDetailModal')) {
            closeModal();
        }
    });
}

/**
 * 初始化购物车分页
 */
function initCartPagination() {
    cartPagination = new Pagination({
        url: '/api/cart/default.aspx/GetList',
        where: { wheretype: "default" },
        listContainer: 'cartList',
        paginationContainer: 'cartPagination',
        pageSize: 10,
        currentPage: 1,
        itemTemplatePropertyName: 'ssdyz-data-list-item',
        dataFormat: function(data) {
            // 格式化数据，处理属性显示
            return data.map(item => {
                item.has_attributes = item.attributes && item.attributes.length > 0 ? 'block' : 'none';
                item.no_attributes = item.attributes && item.attributes.length > 0 ? 'none' : 'inline';
                
                if (item.attributes && item.attributes.length > 0) {
                    const attrTexts = item.attributes.map(attr => {
                        return `${attr.attribute_name}: ${attr.attribute_value}`;
                    });
                    item.attributes_text = attrTexts.join(', ');
                } else {
                    item.attributes_text = '';
                }
                
                return item;
            });
        }
    });
}

/**
 * 加载购物车列表
 */
function loadCartList() {
    if (cartPagination) {
        cartPagination.refresh();
    }
}

/**
 * 搜索购物车
 */
function searchCart() {
    const userId = $('#searchUserId').val();
    const productId = $('#searchProductId').val();
    
    const where = { wheretype: "default" };
    
    if (userId) {
        where.user_id = userId;
    }
    
    if (productId) {
        where.product_id = productId;
    }
    
    if (cartPagination) {
        cartPagination.setWhere(where);
        cartPagination.refresh();
    }
}

/**
 * 重置搜索
 */
function resetSearch() {
    $('#searchUserId').val('');
    $('#searchProductId').val('');
    
    if (cartPagination) {
        cartPagination.setWhere({ wheretype: "default" });
        cartPagination.refresh();
    }
}

/**
 * 查看购物车详情
 * @param {number} id - 购物车ID
 * @returns {Promise}
 */
async function viewCartDetail(id) {
    try {
        // 获取购物车详情
        const cartRes = await webrequest('/api/cart/default.aspx/GetCart', { id: id }, {
            showLoading: true,
            loadingText: '加载中...'
        });
        
        if (!cartRes.success || !cartRes.data) {
            alert('获取购物车详情失败');
            return;
        }
        
        const cart = cartRes.data;
        
        // 获取购物车属性
        const attrRes = await webrequest('/api/cart_attributes/default.aspx/GetByCartId', { cart_id: id }, {
            showLoading: false
        });
        
        let attributesHtml = '';
        if (attrRes.success && attrRes.data && attrRes.data.length > 0) {
            // 获取属性名称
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
                <div class="cart-attributes">
                    <div class="cart-attributes-title">已选属性：</div>
                    <ul>
                        ${attrDetails.map(attr => `<li>${attr.attribute_name}: ${attr.attribute_value}</li>`).join('')}
                    </ul>
                </div>
            `;
        } else {
            attributesHtml = '<p>无选中属性</p>';
        }
        
        // 获取产品信息
        let productName = '未知产品';
        try {
            const productRes = await webrequest('/api/products/default.aspx/GetProduct', { id: cart.product_id }, { showLoading: false });
            if (productRes.success && productRes.data) {
                productName = productRes.data.name;
            }
        } catch (e) {
            console.error('获取产品信息失败:', e);
        }
        
        // 显示详情
        const detailHtml = `
            <div style="margin-bottom: 20px;">
                <p><strong>购物车ID：</strong>${cart.id}</p>
                <p><strong>用户ID：</strong>${cart.user_id}</p>
                <p><strong>产品ID：</strong>${cart.product_id}</p>
                <p><strong>产品名称：</strong>${productName}</p>
                <p><strong>数量：</strong>${cart.quantity}</p>
                <p><strong>创建时间：</strong>${cart.created_at}</p>
                <p><strong>更新时间：</strong>${cart.updated_at || '未更新'}</p>
            </div>
            <div style="margin-bottom: 20px;">
                <h4>属性信息</h4>
                ${attributesHtml}
            </div>
        `;
        
        $('#cartDetailContent').html(detailHtml);
        $('#cartDetailModal').show();
        
    } catch (error) {
        console.error('加载购物车详情失败:', error);
        alert('加载购物车详情失败: ' + error.message);
    }
}

/**
 * 删除购物车
 * @param {number} id - 购物车ID
 * @returns {Promise}
 */
async function deleteCart(id) {
    if (!confirm('确定要删除这个购物车记录吗？删除后将同时删除其属性关联！')) {
        return;
    }
    
    try {
        const res = await webrequest('/api/cart/default.aspx/DeleteCart', { id: id }, {
            showLoading: true,
            loadingText: '删除中...'
        });
        
        if (res.success) {
            alert(res.message || '删除成功');
            loadCartList();
        } else {
            alert(res.message || '删除失败');
        }
    } catch (error) {
        alert('删除失败: ' + error.message);
    }
}

/**
 * 关闭模态框
 */
function closeModal() {
    $('#cartDetailModal').hide();
    $('#cartDetailContent').html('<p>加载中...</p>');
}
