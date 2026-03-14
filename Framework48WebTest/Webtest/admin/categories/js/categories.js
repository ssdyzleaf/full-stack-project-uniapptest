/**
 * 分类管理模块
 * 使用Promise异步方式处理所有API请求
 * 使用layer插件实现弹出窗口
 */

let categoryPagination = null;
let currentEditingCategoryId = null;
let layerIndex = null;
let categoryItemTemplate = null; // 保存模板
let categoryDataList = []; // 保存当前页分类数据列表
let allCategories = []; // 保存所有分类数据，用于查找父分类

/**
 * 初始化页面
 */
$(document).ready(async function() {
    // 保存模板
    if ($('[ssdyz-data-list-item]').length > 0) {
        categoryItemTemplate = $('[ssdyz-data-list-item]').prop('outerHTML');
    }
    // 先加载所有分类数据，用于查找父分类
    await loadCategoriesForSelect();
    initCategoryPagination();
    initEventBindings();
    loadCategoryList();
});

/**
 * 初始化事件绑定
 */
function initEventBindings() {
    $('#addCategoryBtn').click(() => openCategoryModal());
    
    $('#categoryList').on('click', '.edit-btn', function() {
        const id = $(this).data('id');
        editCategory(id);
    });
    
    $('#categoryList').on('click', '.delete-btn', function() {
        const id = $(this).data('id');
        deleteCategory(id);
    });
}

/**
 * 初始化分类分页
 */
function initCategoryPagination() {
    // 恢复模板
    if (categoryItemTemplate) {
        const listContainer = $('#categoryList');
        listContainer.html(categoryItemTemplate);
    }
    
    categoryPagination = new Pagination({
        url: '/api/categories/default.aspx/GetList',
        where: { wheretype: "default" },
        listContainer: 'categoryList',
        paginationContainer: 'pagination',
        pageSize: 2,
        currentPage: 1,
        itemTemplatePropertyName: 'ssdyz-data-list-item',
        isClearContainerHtml: true, // 添加这个配置，确保每次加载数据时清空容器
        onSuccess: function(response) {
            console.log('分页请求成功，响应数据:', response);
            if (response.success && response.data) {
                categoryDataList = response.data;
                console.log('保存分类数据:', categoryDataList);
                // 延迟一下，确保DOM已经更新
                setTimeout(updateParentCategoryNames, 100);
            }
        }
    });
}

/**
 * 加载分类列表
 */
function loadCategoryList() {
    // 如果分页组件已存在，直接刷新，避免重新初始化导致配置丢失
    if (categoryPagination) {
        categoryPagination.refresh();
    } else {
        // 重新初始化分页组件
        initCategoryPagination();
    }
}

/**
 * 更新父分类名称
 */
function updateParentCategoryNames() {
    console.log('开始更新父分类名称');
    console.log('categoryDataList:', categoryDataList);
    
    // 检查categoryDataList是否有数据
    if (!categoryDataList || categoryDataList.length === 0) {
        console.log('categoryDataList为空，不更新父分类名称');
        return;
    }
    
    // 检查DOM中是否有分类项
    const allItems = $('#categoryList .category-item');
    console.log('DOM中所有分类项数量:', allItems.length);
    
    // 遍历所有分类数据
    categoryDataList.forEach(function(category) {
        const categoryId = category.id;
        console.log('处理分类数据，ID:', categoryId, 'parent_id:', category.parent_id);
        
        // 通过 data-id 属性精准查找分类项
        const item = $(`#categoryList .category-item[data-id="${categoryId}"]`);
        console.log('通过 data-id 查找分类项:', item.length);
        
        if (item.length > 0) {
            // 打印item的HTML内容，用于调试
            console.log('找到分类项HTML:', item.prop('outerHTML').substring(0, 200));
            
            // 通过 data-category-parent 属性精准查找父分类单元格
            const parentCell = $(`[data-category-parent="${categoryId}"]`);
            console.log('通过 data-category-parent 查找:', parentCell.length);
            
            if (parentCell.length > 0) {
                console.log('成功找到父分类单元格');
                parentCell.text('');
                
                // 查找父分类
                if (category.parent_id && category.parent_id > 0) {
                    console.log('查找父分类，ID:', category.parent_id);
                    // 从所有分类数据中查找父分类，而不是仅从当前页的数据中查找
                    const parentCategory = allCategories.find(c => c.id == category.parent_id);
                    console.log('找到父分类:', parentCategory);
                    if (parentCategory) {
                        parentCell.text(parentCategory.name);
                        console.log('设置父分类名称:', parentCategory.name);
                    } else {
                        console.log('未找到父分类');
                    }
                } else {
                    console.log('无父分类');
                }
            } else {
                console.error('未找到父分类单元格，选择器:', `[data-category-parent="${categoryId}"]`);
                // 尝试查找所有带data-category-parent属性的元素
                const allParentCells = $('[data-category-parent]');
                console.log('所有带data-category-parent属性的元素数量:', allParentCells.length);
                allParentCells.each(function() {
                    console.log('data-category-parent值:', $(this).attr('data-category-parent'));
                });
            }
        } else {
            console.error('未找到分类项，选择器:', `#categoryList .category-item[data-id="${categoryId}"]`);
        }
    });
    console.log('父分类名称更新完成');
}

/**
 * 加载所有分类数据（用于父分类查找和选择）
 * @param {jQuery} context - jQuery 上下文对象，用于在弹出窗口中查找元素
 */
async function loadCategoriesForSelect(context = null) {
    try {
        console.log('开始加载分类数据，context:', context);
        const res = await webrequest('/api/categories/default.aspx/GetCategories', {}, { showLoading: false });
        console.log('分类数据加载成功:', res);
        
        if (res.success && res.data) {
            // 保存所有分类数据，用于查找父分类
            allCategories = res.data;
            console.log('保存所有分类数据:', allCategories);
            
            const categorySelect = context ? context.find('#categoryParentId') : $('#categoryParentId');
            console.log('找到父分类选择框:', categorySelect.length);
            
            const currentValue = categorySelect.val();
            console.log('当前值:', currentValue);
            
            categorySelect.empty();
            categorySelect.append('<option value="0">无父分类</option>');
            
            res.data.forEach(category => {
                if (category.id !== currentEditingCategoryId) {
                    categorySelect.append(`<option value="${category.id}">${category.name}</option>`);
                }
            });
            
            if (currentValue) {
                categorySelect.val(currentValue);
                console.log('设置当前值:', currentValue);
            }
        }
    } catch (error) {
        console.error('加载分类数据失败:', error);
    }
}

/**
 * 打开分类模态框
 */
async function openCategoryModal() {
    currentEditingCategoryId = null;
    resetCategoryForm();
    await loadCategoriesForSelect();
    $('#formTitle').text('添加分类');
    
    layerIndex = layer.open({
        type: 1,
        title: '添加分类',
        area: ['500px', 'auto'],
        content: $('.category-form-container').html(),
        btn: ['保存', '取消'],
        yes: function(index) {
            saveCategory();
        },
        btn2: function(index) {
            layer.close(index);
        }
    });
}

/**
 * 保存分类
 */
async function saveCategory() {
    // 获取弹出层中的表单元素
    const layerForm = $('.layui-layer-content');
    const name = layerForm.find('#categoryName').val().trim();
    const description = layerForm.find('#categoryDescription').val().trim();
    const parentId = layerForm.find('#categoryParentId').val();
    const sortOrder = layerForm.find('#categorySortOrder').val();
    
    if (!name) {
        layer.msg('请输入分类名称', { icon: 5 });
        return;
    }
    
    const data = {
        name: name,
        description: description,
        parent_id: parseInt(parentId) || 0,
        sort_order: parseInt(sortOrder) || 0
    };
    
    try {
        let res;
        if (currentEditingCategoryId) {
            data.id = currentEditingCategoryId;
            res = await webrequest('/api/categories/default.aspx/UpdateCategory', { data: data }, {
                showLoading: true,
                loadingText: '保存中...'
            });
        } else {
            res = await webrequest('/api/categories/default.aspx/AddCategory', { data: data }, {
                showLoading: true,
                loadingText: '保存中...'
            });
        }
        
        if (res.success) {
            layer.msg(res.message || '保存成功', { icon: 6 });
            setTimeout(() => {
                layer.close(layerIndex);
                // 如果是编辑分类，更新当前页面的显示数据
                if (currentEditingCategoryId) {
                    // 获取最新的分类信息
                    webrequest('/api/categories/default.aspx/GetCategory', { id: currentEditingCategoryId }, { showLoading: false })
                        .then(response => {
                            if (response.success && response.data) {
                                const updatedCategory = response.data;
                                
                                // 更新 categoryDataList 中的数据
                                const index = categoryDataList.findIndex(c => c.id == currentEditingCategoryId);
                                if (index !== -1) {
                                    categoryDataList[index] = updatedCategory;
                                }
                                
                                // 更新页面上显示的数据
                                updateCategoryDisplay(updatedCategory);
                            }
                        })
                        .catch(error => {
                            console.error('获取最新分类信息失败:', error);
                            // 如果获取失败，重新加载列表
                            loadCategoryList();
                        });
                } else {
                    // 如果是添加分类，重新加载列表
                    loadCategoryList();
                }
            }, 1000);
        } else {
            layer.msg(res.message || '保存失败', { icon: 5 });
        }
    } catch (error) {
        layer.msg('请求失败: ' + error.message, { icon: 5 });
    }
}

/**
 * 编辑分类
 */
async function editCategory(id) {
    try {
        const res = await webrequest('/api/categories/default.aspx/GetCategory', { id: id }, {
            showLoading: true,
            loadingText: '加载中...'
        });
        
        if (res.success && res.data) {
            const category = res.data;
            currentEditingCategoryId = category.id;
            
            $('#formTitle').text('编辑分类');
            
            layerIndex = layer.open({
                type: 1,
                title: '编辑分类',
                area: ['500px', 'auto'],
                content: $('.category-form-container').html(),
                btn: ['更新', '取消'],
                yes: function(index) {
                    saveCategory();
                },
                btn2: function(index) {
                    layer.close(index);
                },
                success: function (layero, index) {
                    console.log("编辑分类,当前编辑的对象：");
                    console.log(category);
                    // 在弹出窗口成功后设置表单值
                    const layerForm = $(layero).find('.layui-layer-content');
                    layerForm.find('#categoryName').val(category.name);
                    layerForm.find('#categoryDescription').val(category.description);
                    
                    loadCategoriesForSelect(layerForm).then(() => {
                        layerForm.find('#categoryParentId').val(category.parent_id || 0);
                        layerForm.find('#categorySortOrder').val(category.sort_order || 0);
                    });
                }
            });
        }
    } catch (error) {
        console.error('加载分类详情失败:', error);
    }
}

/**
 * 删除分类
 */
async function deleteCategory(id) {
    layer.confirm('确定要删除这个分类吗？', {
        title: '删除确认',
        btn: ['确定', '取消']
    }, async function(index) {
        try {
            const res = await webrequest('/api/categories/default.aspx/DeleteCategory', { id: id }, {
                showLoading: true,
                loadingText: '删除中...'
            });
            
            if (res.success) {
                layer.close(index);
                loadCategoryList();
            } else {
                layer.msg(res.message || '删除失败', { icon: 5 });
            }
        } catch (error) {
            layer.msg('删除失败: ' + error.message, { icon: 5 });
        }
    });
}

/**
 * 重置分类表单
 */
function resetCategoryForm() {
    $('#categoryName').val('');
    $('#categoryDescription').val('');
    $('#categoryParentId').val('0');
    $('#categorySortOrder').val('0');
    $('#formTitle').text('添加分类');
    $('#categoryMessage').html('');
}

/**
 * 更新分类在页面上的显示
 * @param {object} category - 分类对象
 */
function updateCategoryDisplay(category) {
    console.log('开始更新分类显示:', category);
    
    // 检查分类对象是否有效
    if (!category || !category.id) {
        console.error('无效的分类对象:', category);
        return;
    }
    
    // 检查选择器是否能找到元素
    const nameElement = $(`[data-category-name="${category.id}"]`);
    console.log('找到名称元素:', nameElement.length);
    
    // 更新分类名称
    if (nameElement.length > 0) {
        nameElement.text(category.name);
        console.log('更新分类名称为:', category.name);
    } else {
        console.error('未找到分类名称元素:', `[data-category-name="${category.id}"]`);
    }
    
    // 更新分类描述
    const descElement = $(`[data-category-description="${category.id}"]`);
    console.log('找到描述元素:', descElement.length);
    if (descElement.length > 0) {
        descElement.text(category.description);
        console.log('更新分类描述为:', category.description);
    } else {
        console.error('未找到分类描述元素:', `[data-category-description="${category.id}"]`);
    }
    
    // 更新分类排序
    const sortElement = $(`[data-category-sort="${category.id}"]`);
    console.log('找到排序元素:', sortElement.length);
    if (sortElement.length > 0) {
        sortElement.text(category.sort_order || 0);
        console.log('更新分类排序为:', category.sort_order || 0);
    } else {
        console.error('未找到分类排序元素:', `[data-category-sort="${category.id}"]`);
    }
    
    // 更新父分类名称
    const parentCell = $(`[data-category-parent="${category.id}"]`);
    console.log('找到父分类元素:', parentCell.length);
    if (parentCell.length > 0) {
        if (category.parent_id && category.parent_id > 0) {
            // 从所有分类数据中查找父分类
            let parentCategory = allCategories.find(c => c.id == category.parent_id);
            console.log('从 allCategories 找到父分类:', parentCategory);
            
            if (parentCategory) {
                parentCell.text(parentCategory.name);
                console.log('更新父分类名称为:', parentCategory.name);
            } else {
                // 如果找不到，可能是父分类不在当前页，设置为空
                parentCell.text('');
                console.log('未找到父分类，设置为空');
            }
        } else {
            parentCell.text('');
            console.log('无父分类，设置为空');
        }
    } else {
        console.error('未找到父分类元素:', `[data-category-parent="${category.id}"]`);
    }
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