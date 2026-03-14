/**
 * 产品管理模块
 * 使用Promise异步方式处理所有API请求
 */

let productPagination = null;
let currentEditingProductId = null;

/**
 * 初始化页面
 */
$(document).ready(function() {
    initProductPagination();
    initEventBindings();
    loadCategories();
    loadProductList();
});

/**
 * 初始化事件绑定
 */
function initEventBindings() {
    $('#saveProduct').click(() => saveProduct());
    
    $('#resetProductForm').click(() => resetProductForm());
    
    $('#productList').on('click', '.edit-btn', function() {
        const id = $(this).data('id');
        editProduct(id);
    });
    
    $('#productList').on('click', '.delete-btn', function() {
        const id = $(this).data('id');
        deleteProduct(id);
    });
}

/**
 * 初始化产品分页
 */
function initProductPagination() {
    productPagination = new Pagination({
        url: '/api/products/default.aspx/GetList',
        where: { wheretype: "default" },
        listContainer: 'productList',
        paginationContainer: 'pagination',
        pageSize: 10,
        currentPage: 1,
        itemTemplatePropertyName: 'ssdyz-data-list-item'
    });
}

/**
 * 加载产品列表
 */
function loadProductList() {
    if (productPagination) {
        productPagination.refresh();
    }
}

/**
 * 加载分类数据
 */
async function loadCategories() {
    try {
        const res = await webrequest('/api/categories/default.aspx/GetCategories', {}, { showLoading: false });
        if (res.success && res.data) {
            const categorySelect = $('#productCategory');
            categorySelect.empty();
            categorySelect.append('<option value="0">请选择分类</option>');
            
            res.data.forEach(category => {
                categorySelect.append(`<option value="${category.id}">${category.name}</option>`);
            });
        }
    } catch (error) {
        console.error('加载分类数据失败:', error);
    }
}

/**
 * 保存产品
 */
async function saveProduct() {
    const name = $('#productName').val().trim();
    const description = $('#productDescription').val().trim();
    const price = $('#productPrice').val();
    const categoryId = $('#productCategory').val();
    const stock = $('#productStock').val();
    const remainingStock = $('#productRemainingStock').val();
    const isActive = $('#productIsActive').val() === 'true';
    
    if (!name) {
        showMessage('productMessage', '请输入产品名称', 'error');
        return;
    }
    
    if (!price || parseFloat(price) <= 0) {
        showMessage('productMessage', '请输入有效的产品价格', 'error');
        return;
    }
    
    if (categoryId === '0') {
        showMessage('productMessage', '请选择产品分类', 'error');
        return;
    }
    
    const data = {
        name: name,
        description: description,
        price: parseFloat(price),
        category_id: parseInt(categoryId),
        stock: parseInt(stock) || 0,
        remaining_stock: parseInt(remainingStock) || 0,
        is_active: isActive
    };
    
    try {
        let res;
        if (currentEditingProductId) {
            data.id = currentEditingProductId;
            res = await webrequest('/api/products/default.aspx/UpdateProduct', { data: data }, {
                showLoading: true,
                loadingText: '保存中...'
            });
        } else {
            res = await webrequest('/api/products/default.aspx/AddProduct', { data: data }, {
                showLoading: true,
                loadingText: '保存中...'
            });
        }
        
        if (res.success) {
            showMessage('productMessage', res.message || '保存成功', 'success');
            resetProductForm();
            loadProductList();
        } else {
            showMessage('productMessage', res.message || '保存失败', 'error');
        }
    } catch (error) {
        showMessage('productMessage', '请求失败: ' + error.message, 'error');
    }
}

/**
 * 编辑产品
 */
async function editProduct(id) {
    try {
        const res = await webrequest('/api/products/default.aspx/GetProduct', { id: id }, {
            showLoading: true,
            loadingText: '加载中...'
        });
        
        if (res.success && res.data) {
            const product = res.data;
            currentEditingProductId = product.id;
            
            $('#productName').val(product.name);
            $('#productDescription').val(product.description);
            $('#productPrice').val(product.price);
            $('#productCategory').val(product.category_id);
            $('#productStock').val(product.stock);
            $('#productRemainingStock').val(product.remaining_stock);
            $('#productIsActive').val(product.is_active ? 'true' : 'false');
            
            $('#formTitle').text('编辑产品');
            $('#saveProduct').text('更新产品');
            $('#resetProductForm').show();
            
            $('#productForm')[0].scrollIntoView({ behavior: 'smooth' });
        }
    } catch (error) {
        console.error('加载产品详情失败:', error);
    }
}

/**
 * 删除产品
 */
async function deleteProduct(id) {
    if (!confirm('确定要删除这个产品吗？')) {
        return;
    }
    
    try {
        const res = await webrequest('/api/products/default.aspx/DeleteProduct', { id: id }, {
            showLoading: true,
            loadingText: '删除中...'
        });
        
        if (res.success) {
            loadProductList();
        } else {
            alert(res.message || '删除失败');
        }
    } catch (error) {
        alert('删除失败: ' + error.message);
    }
}

/**
 * 重置产品表单
 */
function resetProductForm() {
    currentEditingProductId = null;
    $('#productForm')[0].reset();
    $('#formTitle').text('添加产品');
    $('#saveProduct').text('保存产品');
    $('#resetProductForm').hide();
    $('#productMessage').html('');
}

/**
 * 显示消息
 */
function showMessage(containerId, message, type) {
    const className = type === 'success' ? 'success-message' : 'error-message';
    $(`#${containerId}`).html(`<div class="${className}">${message}</div>`);
    
    setTimeout(() => {
        $(`#${containerId}`).html('');
    }, 3000);
}