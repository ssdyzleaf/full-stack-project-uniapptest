/**
 * 属性管理模块
 * 使用Promise异步方式处理所有API请求
 */

// 全局变量
let attributePagination = null;
let attributeValuePagination = null;
let currentEditingAttributeId = null;
let currentEditingValueId = null;

/**
 * 初始化页面
 */
$(document).ready(function() {
    initTabSwitch();
    initAttributeEvents();
    initAttributeValueEvents();
    initAttributePagination();
    initAttributeValuePagination();
    loadAttributeSelect();
});

/**
 * 标签页切换
 */
function initTabSwitch() {
    $('.tab-item').click(function() {
        const tabId = $(this).data('tab');
        
        // 切换标签样式
        $('.tab-item').removeClass('active');
        $(this).addClass('active');
        
        // 切换内容显示
        $('.tab-content').removeClass('active');
        $(`#${tabId}Tab`).addClass('active');
        
        // 刷新对应列表
        if (tabId === 'attributes') {
            refreshAttributeList();
        } else {
            refreshAttributeValueList();
            loadAttributeSelect();
        }
    });
}

/**
 * 初始化属性事件绑定
 */
function initAttributeEvents() {
    // 保存属性
    $('#saveAttribute').click(() => saveAttribute());
    
    // 重置表单
    $('#resetAttributeForm').click(() => resetAttributeForm());
    
    // 编辑属性
    $('#attributeList').on('click', '.edit-attr-btn', function() {
        const id = $(this).data('id');
        editAttribute(id);
    });
    
    // 删除属性
    $('#attributeList').on('click', '.delete-attr-btn', function() {
        const id = $(this).data('id');
        deleteAttribute(id);
    });
    
    // 查看属性值
    $('#attributeList').on('click', '.view-values-btn', function() {
        const id = $(this).data('id');
        const name = $(this).data('name');
        viewAttributeValues(id, name);
    });
}

/**
 * 初始化属性值事件绑定
 */
function initAttributeValueEvents() {
    // 保存属性值
    $('#saveAttributeValue').click(() => saveAttributeValue());
    
    // 重置表单
    $('#resetValueForm').click(() => resetValueForm());
    
    // 编辑属性值
    $('#attributeValueList').on('click', '.edit-value-btn', function() {
        const id = $(this).data('id');
        editAttributeValue(id);
    });
    
    // 删除属性值
    $('#attributeValueList').on('click', '.delete-value-btn', function() {
        const id = $(this).data('id');
        deleteAttributeValue(id);
    });
}

/**
 * 初始化属性分页
 */
function initAttributePagination() {
    attributePagination = new Pagination({
        url: '/api/attributes/default.aspx/GetList',
        where: { wheretype: "default" },
        listContainer: 'attributeList',
        paginationContainer: 'attributePagination',
        pageSize: 10,
        currentPage: 1,
        itemTemplatePropertyName: 'ssdyz-data-list-item'
    });
}

/**
 * 初始化属性值分页
 */
function initAttributeValuePagination() {
    attributeValuePagination = new Pagination({
        url: '/api/attribute_values/default.aspx/GetList',
        where: { wheretype: "default" },
        listContainer: 'attributeValueList',
        paginationContainer: 'attributeValuePagination',
        pageSize: 10,
        currentPage: 1,
        itemTemplatePropertyName: 'ssdyz-data-list-item'
    });
}

/**
 * 加载属性下拉框
 * @returns {Promise}
 */
async function loadAttributeSelect() {
    try {
        const res = await webrequest('/api/attributes/default.aspx/GetAll', {}, { showLoading: false });
        if (res.success) {
            const select = $('#valueAttributeId');
            select.empty();
            select.append('<option value="0">请选择属性</option>');
            
            res.data.forEach(attr => {
                select.append(`<option value="${attr.id}">${attr.name}</option>`);
            });
        }
    } catch (error) {
        console.error('加载属性列表失败:', error);
    }
}

/**
 * 保存属性
 * @returns {Promise}
 */
async function saveAttribute() {
    const name = $('#attributeName').val().trim();
    const description = $('#attributeDescription').val().trim();
    const sortOrder = $('#attributeSortOrder').val();
    
    if (!name) {
        showMessage('attributeMessage', '请输入属性名称', 'error');
        return;
    }
    
    const data = {
        name: name,
        description: description,
        sort_order: parseInt(sortOrder) || 0
    };
    
    try {
        let res;
        if (currentEditingAttributeId) {
            // 修改
            data.id = currentEditingAttributeId;
            res = await webrequest('/api/attributes/default.aspx/UpdateAttribute', { data: data }, {
                showLoading: true,
                loadingText: '保存中...'
            });
        } else {
            // 新增
            res = await webrequest('/api/attributes/default.aspx/AddAttribute', { data: data }, {
                showLoading: true,
                loadingText: '保存中...'
            });
        }
        
        if (res.success) {
            showMessage('attributeMessage', res.message || '保存成功', 'success');
            resetAttributeForm();
            refreshAttributeList();
            loadAttributeSelect();
        } else {
            showMessage('attributeMessage', res.message || '保存失败', 'error');
        }
    } catch (error) {
        showMessage('attributeMessage', '请求失败: ' + error.message, 'error');
    }
}

/**
 * 编辑属性
 * @param {number} id - 属性ID
 * @returns {Promise}
 */
async function editAttribute(id) {
    try {
        const res = await webrequest('/api/attributes/default.aspx/GetAttribute', { id: id }, {
            showLoading: true,
            loadingText: '加载中...'
        });
        
        if (res.success && res.data) {
            const attr = res.data;
            currentEditingAttributeId = attr.id;
            $('#attributeId').val(attr.id);
            $('#attributeName').val(attr.name);
            $('#attributeDescription').val(attr.description);
            $('#attributeSortOrder').val(attr.sort_order);
            
            $('#saveAttribute').text('更新属性');
            $('#resetAttributeForm').show();
            
            // 滚动到表单
            $('#attributeForm')[0].scrollIntoView({ behavior: 'smooth' });
        }
    } catch (error) {
        console.error('加载属性详情失败:', error);
    }
}

/**
 * 删除属性
 * @param {number} id - 属性ID
 * @returns {Promise}
 */
async function deleteAttribute(id) {
    if (!confirm('确定要删除这个属性吗？删除属性将同时删除其所有属性值！')) {
        return;
    }
    
    try {
        const res = await webrequest('/api/attributes/default.aspx/DeleteAttribute', { id: id }, {
            showLoading: true,
            loadingText: '删除中...'
        });
        
        if (res.success) {
            refreshAttributeList();
            loadAttributeSelect();
        } else {
            alert(res.message || '删除失败');
        }
    } catch (error) {
        alert('删除失败: ' + error.message);
    }
}

/**
 * 重置属性表单
 */
function resetAttributeForm() {
    currentEditingAttributeId = null;
    $('#attributeForm')[0].reset();
    $('#attributeId').val('');
    $('#saveAttribute').text('保存属性');
    $('#resetAttributeForm').hide();
    $('#attributeMessage').html('');
}

/**
 * 刷新属性列表
 */
function refreshAttributeList() {
    if (attributePagination) {
        attributePagination.refresh();
    }
}

/**
 * 查看属性值（切换到属性值标签页并筛选）
 * @param {number} attributeId - 属性ID
 * @param {string} attributeName - 属性名称
 */
function viewAttributeValues(attributeId, attributeName) {
    // 切换到属性值标签页
    $('.tab-item[data-tab="attributeValues"]').click();
    
    // 设置当前属性
    $('#valueAttributeId').val(attributeId);
    $('#currentAttributeName').text(`(${attributeName})`);
    
    // 筛选该属性的属性值
    if (attributeValuePagination) {
        attributeValuePagination.setWhere({ wheretype: 'default', attribute_id: attributeId });
        attributeValuePagination.refresh();
    }
}

/**
 * 保存属性值
 * @returns {Promise}
 */
async function saveAttributeValue() {
    const attributeId = $('#valueAttributeId').val();
    const value = $('#attributeValue').val().trim();
    const sortOrder = $('#valueSortOrder').val();
    
    if (attributeId === '0') {
        showMessage('attributeValueMessage', '请选择所属属性', 'error');
        return;
    }
    
    if (!value) {
        showMessage('attributeValueMessage', '请输入属性值', 'error');
        return;
    }
    
    const data = {
        attribute_id: parseInt(attributeId),
        value: value,
        sort_order: parseInt(sortOrder) || 0
    };
    
    try {
        let res;
        if (currentEditingValueId) {
            // 修改
            data.id = currentEditingValueId;
            res = await webrequest('/api/attribute_values/default.aspx/UpdateAttributeValue', { data: data }, {
                showLoading: true,
                loadingText: '保存中...'
            });
        } else {
            // 新增
            res = await webrequest('/api/attribute_values/default.aspx/AddAttributeValue', { data: data }, {
                showLoading: true,
                loadingText: '保存中...'
            });
        }
        
        if (res.success) {
            showMessage('attributeValueMessage', res.message || '保存成功', 'success');
            resetValueForm();
            refreshAttributeValueList();
        } else {
            showMessage('attributeValueMessage', res.message || '保存失败', 'error');
        }
    } catch (error) {
        showMessage('attributeValueMessage', '请求失败: ' + error.message, 'error');
    }
}

/**
 * 编辑属性值
 * @param {number} id - 属性值ID
 * @returns {Promise}
 */
async function editAttributeValue(id) {
    try {
        const res = await webrequest('/api/attribute_values/default.aspx/GetAttributeValue', { id: id }, {
            showLoading: true,
            loadingText: '加载中...'
        });
        
        if (res.success && res.data) {
            const val = res.data;
            currentEditingValueId = val.id;
            $('#attributeValueId').val(val.id);
            $('#valueAttributeId').val(val.attribute_id);
            $('#attributeValue').val(val.value);
            $('#valueSortOrder').val(val.sort_order);
            
            $('#saveAttributeValue').text('更新属性值');
            $('#resetValueForm').show();
            
            // 滚动到表单
            $('#attributeValueForm')[0].scrollIntoView({ behavior: 'smooth' });
        }
    } catch (error) {
        console.error('加载属性值详情失败:', error);
    }
}

/**
 * 删除属性值
 * @param {number} id - 属性值ID
 * @returns {Promise}
 */
async function deleteAttributeValue(id) {
    if (!confirm('确定要删除这个属性值吗？')) {
        return;
    }
    
    try {
        const res = await webrequest('/api/attribute_values/default.aspx/DeleteAttributeValue', { id: id }, {
            showLoading: true,
            loadingText: '删除中...'
        });
        
        if (res.success) {
            refreshAttributeValueList();
        } else {
            alert(res.message || '删除失败');
        }
    } catch (error) {
        alert('删除失败: ' + error.message);
    }
}

/**
 * 重置属性值表单
 */
function resetValueForm() {
    currentEditingValueId = null;
    $('#attributeValueForm')[0].reset();
    $('#attributeValueId').val('');
    $('#saveAttributeValue').text('保存属性值');
    $('#resetValueForm').hide();
    $('#attributeValueMessage').html('');
    $('#currentAttributeName').text('');
}

/**
 * 刷新属性值列表
 */
function refreshAttributeValueList() {
    if (attributeValuePagination) {
        attributeValuePagination.refresh();
    }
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
