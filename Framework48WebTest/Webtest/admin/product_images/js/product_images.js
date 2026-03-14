/**
 * 产品图片管理模块
 * 使用Promise异步方式处理所有API请求
 */

// 全局变量
let imagePagination = null;
let currentEditingImageId = null;
let productsCache = [];

/**
 * 初始化页面
 */
$(document).ready(function() {
    initImagePagination();
    initEventBindings();
    loadProducts();
    loadImageList();
});

/**
 * 初始化事件绑定
 */
function initEventBindings() {
    // 保存图片
    $('#saveImage').click(() => saveImage());
    
    // 重置表单
    $('#resetForm').click(() => resetForm());
    
    // 图片URL变化时预览
    $('#imageUrl').on('input', function() {
        previewImage($(this).val());
    });
    
    // 搜索按钮
    $('#searchBtn').click(() => searchImages());
    
    // 重置按钮
    $('#resetBtn').click(() => resetSearch());
    
    // 编辑图片
    $('#imageList').on('click', '.edit-btn', function() {
        const id = $(this).data('id');
        editImage(id);
    });
    
    // 删除图片
    $('#imageList').on('click', '.delete-btn', function() {
        const id = $(this).data('id');
        deleteImage(id);
    });
}

/**
 * 初始化图片分页
 */
function initImagePagination() {
    imagePagination = new Pagination({
        url: '/api/product_images/default.aspx/GetList',
        where: { wheretype: "default" },
        listContainer: 'imageList',
        paginationContainer: 'imagePagination',
        pageSize: 10,
        currentPage: 1,
        itemTemplatePropertyName: 'ssdyz-data-list-item',
        dataFormat: function(data) {
            // 格式化数据，添加产品名称
            return data.map(item => {
                const product = productsCache.find(p => p.id === item.product_id);
                item.product_name = product ? product.name : '未知产品';
                return item;
            });
        }
    });
}

/**
 * 加载产品列表
 * @returns {Promise}
 */
async function loadProducts() {
    try {
        const res = await webrequest('/api/products/default.aspx/GetList', {
            gettype: 'top',
            top: 1000,
            where: { wheretype: 'default' }
        }, { showLoading: false });
        
        if (res.success && res.data) {
            productsCache = res.data;
            
            // 填充下拉框
            const searchSelect = $('#searchProductId');
            const formSelect = $('#imageProductId');
            
            searchSelect.empty();
            formSelect.empty();
            
            searchSelect.append('<option value="">全部产品</option>');
            formSelect.append('<option value="0">请选择产品</option>');
            
            res.data.forEach(product => {
                searchSelect.append(`<option value="${product.id}">${product.name}</option>`);
                formSelect.append(`<option value="${product.id}">${product.name}</option>`);
            });
        }
    } catch (error) {
        console.error('加载产品列表失败:', error);
    }
}

/**
 * 加载图片列表
 */
function loadImageList() {
    if (imagePagination) {
        imagePagination.refresh();
    }
}

/**
 * 搜索图片
 */
function searchImages() {
    const productId = $('#searchProductId').val();
    
    const where = { wheretype: "default" };
    
    if (productId) {
        where.product_id = productId;
    }
    
    if (imagePagination) {
        imagePagination.setWhere(where);
        imagePagination.refresh();
    }
}

/**
 * 重置搜索
 */
function resetSearch() {
    $('#searchProductId').val('');
    
    if (imagePagination) {
        imagePagination.setWhere({ wheretype: "default" });
        imagePagination.refresh();
    }
}

/**
 * 预览图片
 * @param {string} url - 图片URL
 */
function previewImage(url) {
    const preview = $('#imagePreview');
    if (url) {
        preview.attr('src', url);
        preview.show();
    } else {
        preview.hide();
    }
}

/**
 * 保存图片
 * @returns {Promise}
 */
async function saveImage() {
    const productId = $('#imageProductId').val();
    const imageUrl = $('#imageUrl').val().trim();
    const sortOrder = $('#imageSortOrder').val();
    
    if (productId === '0') {
        showMessage('imageMessage', '请选择产品', 'error');
        return;
    }
    
    if (!imageUrl) {
        showMessage('imageMessage', '请输入图片URL', 'error');
        return;
    }
    
    const data = {
        product_id: parseInt(productId),
        image_url: imageUrl,
        sort_order: parseInt(sortOrder) || 0
    };
    
    try {
        let res;
        if (currentEditingImageId) {
            // 修改
            data.id = currentEditingImageId;
            res = await webrequest('/api/product_images/default.aspx/UpdateProductImage', { data: data }, {
                showLoading: true,
                loadingText: '保存中...'
            });
        } else {
            // 新增
            res = await webrequest('/api/product_images/default.aspx/AddProductImage', { data: data }, {
                showLoading: true,
                loadingText: '保存中...'
            });
        }
        
        if (res.success) {
            showMessage('imageMessage', res.message || '保存成功', 'success');
            resetForm();
            loadImageList();
        } else {
            showMessage('imageMessage', res.message || '保存失败', 'error');
        }
    } catch (error) {
        showMessage('imageMessage', '请求失败: ' + error.message, 'error');
    }
}

/**
 * 编辑图片
 * @param {number} id - 图片ID
 * @returns {Promise}
 */
async function editImage(id) {
    try {
        const res = await webrequest('/api/product_images/default.aspx/GetProductImage', { id: id }, {
            showLoading: true,
            loadingText: '加载中...'
        });
        
        if (res.success && res.data) {
            const image = res.data;
            currentEditingImageId = image.id;
            $('#imageId').val(image.id);
            $('#imageProductId').val(image.product_id);
            $('#imageUrl').val(image.image_url);
            $('#imageSortOrder').val(image.sort_order);
            
            // 预览图片
            previewImage(image.image_url);
            
            $('#saveImage').text('更新图片');
            $('#resetForm').show();
            
            // 滚动到表单
            $('#imageForm')[0].scrollIntoView({ behavior: 'smooth' });
        }
    } catch (error) {
        console.error('加载图片详情失败:', error);
    }
}

/**
 * 删除图片
 * @param {number} id - 图片ID
 * @returns {Promise}
 */
async function deleteImage(id) {
    if (!confirm('确定要删除这张图片吗？')) {
        return;
    }
    
    try {
        const res = await webrequest('/api/product_images/default.aspx/DeleteProductImage', { id: id }, {
            showLoading: true,
            loadingText: '删除中...'
        });
        
        if (res.success) {
            loadImageList();
        } else {
            alert(res.message || '删除失败');
        }
    } catch (error) {
        alert('删除失败: ' + error.message);
    }
}

/**
 * 重置表单
 */
function resetForm() {
    currentEditingImageId = null;
    $('#imageForm')[0].reset();
    $('#imageId').val('');
    $('#saveImage').text('保存图片');
    $('#resetForm').hide();
    $('#imageMessage').html('');
    $('#imagePreview').hide();
}

/**
 * 显示消息
 * @param {string} containerId - 容器ID
 * @param {string} message - 消息内容
 * @param {string} type - 消息类型: success/error
 */
function showMessage(containerId, message, type) {
    const className = type === 'success' ? 'success-message' : 'error-message';
    $(`#${containerId}`).html(`<div class="${className}">${message}</div>`);
    
    // 3秒后自动清除
    setTimeout(() => {
        $(`#${containerId}`).html('');
    }, 3000);
}
