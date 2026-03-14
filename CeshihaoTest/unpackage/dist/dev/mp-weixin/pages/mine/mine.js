"use strict";
const common_vendor = require("../../common/vendor.js");
const utils_logincommon_new = require("../../utils/logincommon_new.js");
const utils_requestcommon = require("../../utils/requestcommon.js");
const tabBar = () => "../../components/tabBar.js";
const _sfc_main = {
  components: {
    tabBar
  },
  data() {
    return {
      logindata: {},
      // 日志列表相关数据
      logList: [],
      page: 1,
      pageSize: 5,
      hasMore: true,
      isLoadingMore: false,
      // 添加日志相关数据
      showModal: false,
      logContent: "",
      isSubmitting: false
    };
  },
  async onLoad(options) {
    try {
      let logindata = await utils_logincommon_new.logincommon();
      common_vendor.index.__f__("log", "at pages/mine/mine.vue:129", "mine获取到登录用户:");
      common_vendor.index.__f__("log", "at pages/mine/mine.vue:130", logindata);
      this.logindata = logindata || {};
      if (logindata != null) {
        await this.loadLogList();
      }
    } catch (err) {
      common_vendor.index.__f__("log", "at pages/mine/mine.vue:139", "mine:" + err);
      common_vendor.index.showModal({
        title: "提示",
        content: err.message,
        showCancel: false,
        confirmText: "确定",
        confirmColor: "#07c160"
      });
    }
  },
  // 触底加载更多
  onReachBottom() {
    if (this.hasMore && !this.isLoadingMore) {
      this.loadLogList();
    }
  },
  methods: {
    /**
     * 显示添加日志弹出层
     */
    showAddLogModal() {
      this.showModal = true;
      this.logContent = "";
    },
    /**
     * 隐藏添加日志弹出层
     */
    hideAddLogModal() {
      this.showModal = false;
      this.logContent = "";
    },
    /**
     * 添加日志
     * 调用后端AddLog接口
     */
    async addLog() {
      if (!this.logContent.trim()) {
        common_vendor.index.showToast({ title: "请输入日志内容", icon: "none" });
        return;
      }
      this.isSubmitting = true;
      try {
        const app = getApp();
        const requestData = {
          message: this.logContent.trim()
        };
        const url = `${app.globalData.httpsdomain}/xiaochengxu/login.aspx/AddLog`;
        const res = await utils_requestcommon.request(url, requestData, {
          loadingText: "添加日志中..."
        });
        common_vendor.index.__f__("log", "at pages/mine/mine.vue:201", "添加日志返回信息:", res);
        if (!res.success) {
          common_vendor.index.showToast({ title: `添加日志失败: ${res.message}`, icon: "none" });
          return;
        }
        common_vendor.index.showToast({ title: "添加成功", icon: "success" });
        this.hideAddLogModal();
        this.page = 1;
        this.hasMore = true;
        await this.loadLogList();
      } catch (error) {
        common_vendor.index.__f__("error", "at pages/mine/mine.vue:220", "添加日志失败:", error);
        common_vendor.index.showToast({ title: "添加日志失败，请重试", icon: "none" });
      } finally {
        this.isSubmitting = false;
      }
    },
    /**
     * 加载日志列表
     * 支持分页加载，上拉到底自动加载下一页
     */
    async loadLogList() {
      if (!this.hasMore || this.isLoadingMore) {
        return;
      }
      this.isLoadingMore = true;
      try {
        const app = getApp();
        const requestData = {
          gettype: "fenyelist",
          currentPage: this.page,
          pageSize: this.pageSize,
          where: {}
        };
        const url = `${app.globalData.httpsdomain}/xiaochengxu/login.aspx/GetLogList`;
        const res = await utils_requestcommon.request(url, requestData, {
          loadingText: this.page === 1 ? "加载日志中..." : "加载更多日志..."
        });
        common_vendor.index.__f__("log", "at pages/mine/mine.vue:256", "日志列表返回信息:", res);
        if (!res.success) {
          common_vendor.index.showToast({ title: `加载日志失败: ${res.message}`, icon: "none" });
          return;
        }
        const logs = res.list || [];
        if (this.page === 1) {
          this.logList = logs;
        } else {
          this.logList = [...this.logList, ...logs];
        }
        this.hasMore = logs.length === this.pageSize;
        this.page++;
      } catch (error) {
        common_vendor.index.__f__("error", "at pages/mine/mine.vue:281", "加载日志失败:", error);
        common_vendor.index.showToast({ title: "加载日志失败，请重试", icon: "none" });
      } finally {
        this.isLoadingMore = false;
      }
    },
    /**
     * 格式化日期时间
     * @param {string|number} date - 日期时间
     * @returns {string} 格式化后的日期时间字符串（年月日 时分秒）
     */
    formatDate(date) {
      if (!date)
        return "";
      const d = new Date(date);
      const year = d.getFullYear();
      const month = String(d.getMonth() + 1).padStart(2, "0");
      const day = String(d.getDate()).padStart(2, "0");
      const hours = String(d.getHours()).padStart(2, "0");
      const minutes = String(d.getMinutes()).padStart(2, "0");
      const seconds = String(d.getSeconds()).padStart(2, "0");
      return `${year}-${month}-${day} ${hours}:${minutes}:${seconds}`;
    },
    async GetMyLog() {
    },
    async ValidateTokenRequest() {
      common_vendor.index.showToast({ title: "ValidateTokenRequest", icon: "success" });
      try {
        const app = getApp();
        let ajresult = await utils_requestcommon.request(app.globalData.httpsdomain + "/xiaochengxu/login.aspx/GetInfoByToken", {});
        common_vendor.index.__f__("log", "at pages/mine/mine.vue:319", ajresult);
        common_vendor.index.__f__("log", "at pages/mine/mine.vue:320", ajresult.success);
        if (ajresult.success) {
          common_vendor.index.__f__("log", "at pages/mine/mine.vue:322", "ValidateTokenRequest:ok");
          common_vendor.index.showModal({
            title: "提示",
            content: "验证token有效",
            showCancel: false,
            confirmText: "确定",
            confirmColor: "#07c160"
          });
          common_vendor.index.__f__("log", "at pages/mine/mine.vue:330", "token有效，返回信息：");
          common_vendor.index.__f__("log", "at pages/mine/mine.vue:331", ajresult);
        } else {
          if (ajresult.errcode == "0000") {
            common_vendor.index.showModal({
              title: "提示",
              content: "您的登录信息已过期，点击确定重新登录:" + ajresult.message,
              showCancel: true,
              cancelText: "取消",
              confirmText: "确定",
              confirmColor: "#FF3333",
              success: (res) => {
                if (res.confirm) {
                  common_vendor.index.redirectTo({
                    url: "/pages/index/index"
                  });
                }
              }
            });
          } else {
            common_vendor.index.showModal({
              title: "提示",
              content: "错误：" + ajresult.message,
              showCancel: false,
              confirmText: "确定",
              confirmColor: "#07c160"
            });
          }
        }
      } catch (err) {
        common_vendor.index.__f__("log", "at pages/mine/mine.vue:361", "ValidateTokenRequest:err");
        common_vendor.index.__f__("log", "at pages/mine/mine.vue:362", err);
      }
    },
    gotoindex() {
      const app = getApp();
      common_vendor.index.redirectTo({
        url: app.globalData.indexpageurl
      });
    }
  }
};
if (!Array) {
  const _component_tabBar = common_vendor.resolveComponent("tabBar");
  _component_tabBar();
}
function _sfc_render(_ctx, _cache, $props, $setup, $data, $options) {
  var _a, _b;
  return common_vendor.e({
    a: common_vendor.o((...args) => $options.showAddLogModal && $options.showAddLogModal(...args)),
    b: $data.showModal
  }, $data.showModal ? {
    c: $data.logContent,
    d: common_vendor.o(($event) => $data.logContent = $event.detail.value),
    e: common_vendor.t($data.logContent.length),
    f: common_vendor.o((...args) => $options.hideAddLogModal && $options.hideAddLogModal(...args)),
    g: common_vendor.t($data.isSubmitting ? "添加中..." : "添加"),
    h: common_vendor.o((...args) => $options.addLog && $options.addLog(...args)),
    i: $data.isSubmitting,
    j: common_vendor.o(() => {
    }),
    k: common_vendor.o((...args) => $options.hideAddLogModal && $options.hideAddLogModal(...args))
  } : {}, {
    l: ((_a = $data.logindata.userinfo) == null ? void 0 : _a.avatarUrl) || "https://cravatar.cn/wp-content/uploads/sites/9/2021/07/4.png",
    m: common_vendor.t(((_b = $data.logindata.userinfo) == null ? void 0 : _b.nickName) || "未设置昵称"),
    n: common_vendor.t($data.logindata.phone),
    o: common_vendor.t($data.logindata.token),
    p: common_vendor.o((...args) => $options.ValidateTokenRequest && $options.ValidateTokenRequest(...args)),
    q: common_vendor.o((...args) => $options.gotoindex && $options.gotoindex(...args)),
    r: common_vendor.f($data.logList, (log, index, i0) => {
      return {
        a: common_vendor.t(log.message),
        b: common_vendor.t($options.formatDate(log.addtime)),
        c: index
      };
    }),
    s: $data.hasMore
  }, $data.hasMore ? {
    t: common_vendor.t($data.isLoadingMore ? "加载中..." : "上拉加载更多")
  } : $data.logList.length > 0 ? {} : {}, {
    v: $data.logList.length > 0,
    w: common_vendor.p({
      active: "mine"
    })
  });
}
const MiniProgramPage = /* @__PURE__ */ common_vendor._export_sfc(_sfc_main, [["render", _sfc_render]]);
wx.createPage(MiniProgramPage);
//# sourceMappingURL=../../../.sourcemap/mp-weixin/pages/mine/mine.js.map
