// pagination.js - 通用分页组件

/**
 * 分页组件类
 * @class
 */
class Pagination {
    /**
     * 构造函数
     * @param {object} options - 配置参数
     */
    constructor(options = {}) {
        this.config = {
            // 默认配置
          //  getType: 'fenyelist',//获取类型，fenyelist 或 count
            url: '',//数据接口URL
            where: { wheretype:"default"},//查询条件
            listContainer: '',//数据列表容器选择器
            paginationContainer: '',//分页控件容器选择器
           // itemTemplateID: null,
            itemTemplatePropertyName: 'ssdyz-data-list-item',//模板特有属性名称，默认 ssdyz-data-list-item
            pageSize: 10,//每页显示数量
            currentPage: 1,//当前页码
            ///是否清空容器内的html内容
            isClearContainerHtml: true, //是否清空容器内的html内容
            //以上需要传参配置  

            //totalItems: 0,
            //totalPages: 0,
            //dataKey: 'data',
            //totalKey: 'total',

            //onSuccess: null,
            //onError: null,
            
            params: {},
           
            ...options,
            itemTemplateHtml: "",  //存放提取后的模板字符串
            backResult: null  //存放返回的结果集
        };
        console.log(this.config);

        this.init();
    }

    /**
     * 初始化分页组件
     */
    async init() {
        //this.bindEvents();
        //this.loadData();
        this.InitTemplate_Item_By_Property();
        await this.initCountAndPagination();
    }

    /**
     * 获取总数并初始化分页控件
     * @returns {Promise<void>}
     */
    async initCountAndPagination() {
        try {
            var response = await webrequest(this.config.url, { gettype: "count", where: this.config.where }, { showLoading:false });
            if (response.success) {
                // console.log(response);
                //console.log("获取的数据总量");
                //console.log(response.total);
                $("#" + this.config.paginationContainer).sPage({
                    page: this.config.currentPage,
                    pageSize: this.config.pageSize,
                    total: response.total,
                    showPN: false,
                    backFun: async (page) => {
                        this.config.currentPage = page;
                        await this.AjaxGetListFenye();
                    }
                });
                // this.datalistcount = response.total;
                await this.AjaxGetListFenye();
            } else {
                // 显示错误信息
                console.log(response.message);  
            }
        } catch (e) {
            console.log(e.message);
        }
    }

   async AjaxGetListFenye() {

       try {
           //console.log("config:");
           //console.log(this.config);
           var jsonpost1 = {
               gettype: "fenyelist", ...this.config};
               console.log(JSON.stringify(jsonpost1));
           //var jsonpost = {
           //    gettype: "fenyelist", currentPage: this.config.currentPage, pageSize: this.config.pageSize, where : this.config.where
           //};
           var response = await webrequest(this.config.url, jsonpost1 , { showLoading: false });
            if (response.success) {
                //console.log("调用分页获取数据：");
                //console.log(response);
                this.config.backResult = response;
                if (this.config.isClearContainerHtml) this.ClearContainerHtml();
                var htmldata = "";
                var tt = this.config.itemTemplateHtml;
                for (var i = 0; i < response.data.length; i++) {
                    var item = response.data[i];
                   // console.log(item);
                    var templateItem = tt;
                    for (var key in item) {
                        templateItem = templateItem.ReplaceAll("#" + key + "#", item[key]);
                        
                    }
                 //   console.log(templateItem);
                    htmldata += templateItem;
                }
                var showlistcontainer = $("#" + this.config.listContainer);
                showlistcontainer.html(htmldata);
                
                // 调用成功回调
                console.log('准备调用onSuccess回调，onSuccess类型:', typeof this.config.onSuccess);
                console.log('onSuccess函数:', this.config.onSuccess);
                if (typeof this.config.onSuccess === 'function') {
                    console.log('执行onSuccess回调');
                    this.config.onSuccess(response);
                } else {
                    console.log('onSuccess不是函数，不执行回调');
                }
            } else {
                // 显示错误信息
                console.log("分页获取出现错误：");
                console.log(response.message);
            }
       } catch (e) {
           console.log("分页获取出现异常：");
            console.log(e.message);
        }
    }

    /**
     * 根据属性加载模板
     * 一般情况下根据id加载，但是有些页面需要用到swiper插件
     * 如果根据id加载，swiper里面的slide块的id都一样，这样swiper会出错
     */
    InitTemplate_Item_By_Property() {
        //判断元素是否存在
        if ($("[" + this.config.itemTemplatePropertyName + "]").length > 0) {
            var outerHtml = $("[" + this.config.itemTemplatePropertyName + "]").prop("outerHTML");
            if (outerHtml.indexOf("visibility: hidden") == -1 &&
                outerHtml.indexOf("visibility:hidden") == -1 &&
                outerHtml.indexOf("display:none") == -1 &&
                outerHtml.indexOf("display: none") == -1) {
                console.log("AjaxPostLeafHelper：请检查模板字符串是否正确，未找到相关属性");
                console.log(outerHtml);
            }
            this.config.itemTemplateHtml = outerHtml.ReplaceAll("visibility: hidden;", "").ReplaceAll("display:none;", "").ReplaceAll("visibility:hidden;", "").ReplaceAll("display: none;", "");
        }
    }

    /**
     * 替换模板中的默认关键字
     * @param {string} templateitem - 模板字符串
     * @param {object} mjson - 数据对象
     * @returns {string} 替换后的模板字符串
     */
    ReplaceDefaultKeyForTemplate(templateitem, mjson) {
        var tt = templateitem;
        for (var key in mjson) {
            tt = tt.ReplaceAll("#" + key + "#", mjson[key]);
        }
        return tt;
    }


    /**
     * 清除容器里面的html数据
     */
    ClearContainerHtml() {
        var showlistcontainer = $("#" + this.config.listContainer);
        showlistcontainer.html("");
    }

    /**
     * 绑定事件
     */
    bindEvents() {
        const container = document.querySelector(this.config.paginationContainer);
        if (!container) return;

        // 使用事件委托处理分页按钮点击
        container.addEventListener('click', (e) => {
            if (e.target.classList.contains('page-link')) {
                e.preventDefault();
                const page = parseInt(e.target.dataset.page);
                if (!isNaN(page)) {
                    this.goToPage(page);
                }
            } else if (e.target.closest('.page-link')) {
                e.preventDefault();
                const link = e.target.closest('.page-link');
                const page = parseInt(link.dataset.page);
                if (!isNaN(page)) {
                    this.goToPage(page);
                }
            }
        });
    }

    /**
     * 加载数据
     */
    async loadData() {
        try {
            // 构建请求参数
            const requestParams = {
                pageindex: this.config.currentPage,
                pagesize: this.config.pageSize,
                gettype: this.config.getType,
                ...this.config.params
            };

            // 使用webrequest函数请求数据
            const response = await webrequest(this.config.url, requestParams, {
                showLoading: true,
                loadingText: '加载数据中...'
            });

            // 如果是获取总数，更新总数后重新加载数据
            if (this.config.getType === 'count') {
                this.config.totalItems = response[this.config.totalKey] || 0;
                this.config.totalPages = Math.ceil(this.config.totalItems / this.config.pageSize);
                this.config.getType = 'fenyelist';
                this.loadData();
                return;
            }

            // 更新数据
            this.updateData(response);

            // 如果配置了获取总数，单独请求总数
            if (this.config.getType === 'fenyelist' && response[this.config.totalKey] === undefined) {
                this.config.getType = 'count';
                this.loadData();
            }

            // 调用成功回调
            if (typeof this.config.onSuccess === 'function') {
                this.config.onSuccess(response);
            }
        } catch (error) {
            console.error('加载数据失败:', error);
            // 调用错误回调
            if (typeof this.config.onError === 'function') {
                this.config.onError(error);
            }
        }
    }

    /**
     * 更新数据列表
     * @param {object} response - 响应数据
     */
    updateData(response) {
        const container = document.querySelector(this.config.listContainer);
        if (!container) return;

        const data = response[this.config.dataKey] || response;
        
        // 更新总数（如果响应包含）
        if (response[this.config.totalKey] !== undefined) {
            this.config.totalItems = response[this.config.totalKey];
            this.config.totalPages = Math.ceil(this.config.totalItems / this.config.pageSize);
        }

        // 清空容器
        container.innerHTML = '';

        // 渲染数据项
        if (data && Array.isArray(data) && data.length > 0) {
            data.forEach(item => {
                const html = this.renderItem(item);
                container.insertAdjacentHTML('beforeend', html);
            });
        } else {
            // 无数据提示
            container.innerHTML = '<div class="no-logs">暂无数据</div>';
        }

        // 渲染分页控件
        this.renderPagination();
    }

    /**
     * 渲染单个数据项
     * @param {object} item - 数据项
     * @returns {string} HTML字符串
     */
    renderItem(item) {
        if (typeof this.config.itemTemplate === 'function') {
            return this.config.itemTemplate(item);
        }
        // 默认模板
        return `<div>${JSON.stringify(item)}</div>`;
    }

    /**
     * 渲染分页控件
     */
    renderPagination() {
        const container = document.querySelector(this.config.paginationContainer);
        if (!container) return;

        // 计算分页信息
        const totalPages = this.config.totalPages;
        const currentPage = this.config.currentPage;

        // 构建分页HTML
        let html = '<nav aria-label="Page navigation example"><ul class="pagination justify-content-center">';

        // 上一页
        html += `<li class="page-item ${currentPage === 1 ? 'disabled' : ''}">`;
        html += `<a class="page-link" href="#" data-page="${currentPage - 1}" aria-label="Previous">`;
        html += '<span aria-hidden="true">&laquo;</span>';
        html += '</a></li>';

        // 页码
        const maxVisiblePages = 5;
        let startPage = Math.max(1, currentPage - Math.floor(maxVisiblePages / 2));
        let endPage = Math.min(totalPages, startPage + maxVisiblePages - 1);

        if (endPage - startPage + 1 < maxVisiblePages) {
            startPage = Math.max(1, endPage - maxVisiblePages + 1);
        }

        // 首页
        if (startPage > 1) {
            html += `<li class="page-item"><a class="page-link" href="#" data-page="1">1</a></li>`;
            if (startPage > 2) {
                html += '<li class="page-item disabled"><a class="page-link" href="#">...</a></li>';
            }
        }

        // 中间页码
        for (let i = startPage; i <= endPage; i++) {
            html += `<li class="page-item ${i === currentPage ? 'active' : ''}">`;
            html += `<a class="page-link" href="#" data-page="${i}">${i}</a>`;
            html += '</li>';
        }

        // 末页
        if (endPage < totalPages) {
            if (endPage < totalPages - 1) {
                html += '<li class="page-item disabled"><a class="page-link" href="#">...</a></li>';
            }
            html += `<li class="page-item"><a class="page-link" href="#" data-page="${totalPages}">${totalPages}</a></li>`;
        }

        // 下一页
        html += `<li class="page-item ${currentPage === totalPages ? 'disabled' : ''}">`;
        html += `<a class="page-link" href="#" data-page="${currentPage + 1}" aria-label="Next">`;
        html += '<span aria-hidden="true">&raquo;</span>';
        html += '</a></li>';

        html += '</ul></nav>';

        container.innerHTML = html;
    }

    /**
     * 跳转到指定页面
     * @param {number} page - 页码
     */
    goToPage(page) {
        if (page < 1 || page > this.config.totalPages || page === this.config.currentPage) {
            return;
        }

        this.config.currentPage = page;
        this.loadData();
    }

    /**
     * 设置每页显示数量
     * @param {number} size - 每页数量
     */
    setPageSize(size) {
        this.config.pageSize = size;
        this.config.currentPage = 1;
        this.loadData();
    }

    /**
     * 刷新数据
     */
    async refresh() {
        await this.initCountAndPagination();
    }

    /**
     * 更新参数
     * @param {object} params - 新参数
     */
    updateParams(params) {
        this.config.params = { ...this.config.params, ...params };
        this.config.currentPage = 1;
        this.loadData();
    }

    /**
     * 获取当前页码
     * @returns {number}
     */
    getCurrentPage() {
        return this.config.currentPage;
    }

    /**
     * 获取总页数
     * @returns {number}
     */
    getTotalPages() {
        return this.config.totalPages;
    }

    /**
     * 获取总记录数
     * @returns {number}
     */
    getTotalItems() {
        return this.config.totalItems;
    }
}

// 如果不使用模块化，将Pagination挂载到window对象
if (typeof window !== 'undefined') {
    window.Pagination = Pagination;
}

// 导出模块（如果使用模块化）
// export default Pagination;