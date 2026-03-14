"use strict";
const common_vendor = require("../../common/vendor.js");
const utils_permissionManager = require("../../utils/permissionManager.js");
const tabBar = () => "../../components/tabBar.js";
const _sfc_main = {
  components: {
    tabBar
  },
  data() {
    return {
      title: "Hello",
      locationInfo: ""
    };
  },
  async onLoad() {
    try {
      let user = await this.test1();
      common_vendor.index.__f__("log", "at pages/index/index.vue:48", "test back info:");
      common_vendor.index.__f__("log", "at pages/index/index.vue:49", user);
    } catch (e) {
      common_vendor.index.__f__("log", "at pages/index/index.vue:51", "异常：");
      common_vendor.index.__f__("log", "at pages/index/index.vue:52", e.message);
    }
  },
  methods: {
    async test1() {
      try {
        return await this.test();
      } catch (error) {
        common_vendor.index.__f__("log", "at pages/index/index.vue:62", "异常test1：");
        common_vendor.index.__f__("log", "at pages/index/index.vue:63", error.message);
        throw new Error(`调用test异常`);
      }
    },
    async test() {
      return { user: "userinfo" };
    },
    goToQuickLogin() {
      common_vendor.index.navigateTo({ url: "/pages/quick-login/quick-login" });
    },
    clearAllCache() {
      common_vendor.index.showModal({
        title: "清除缓存",
        content: "确定要清除所有缓存信息吗？",
        confirmText: "确定",
        cancelText: "取消",
        success: (res) => {
          if (res.confirm) {
            const app = getApp();
            const storageKey = app.globalData.userStorageSessionKey;
            const userInfoKey = app.globalData.userinfoSessionKey;
            common_vendor.index.removeStorage({ key: storageKey });
            common_vendor.index.removeStorage({ key: userInfoKey });
            common_vendor.index.removeStorage({ key: "deviceId" });
            common_vendor.index.showToast({
              title: "缓存清除成功",
              icon: "success"
            });
          }
        }
      });
    },
    async getLocationInfo() {
      const authorized = await utils_permissionManager.PermissionManager.requestLocation();
      if (authorized) {
        common_vendor.index.getLocation({
          type: "wgs84",
          success: (res) => {
            this.locationInfo = `经度: ${res.longitude}, 纬度: ${res.latitude}`;
            common_vendor.index.showToast({
              title: "获取位置成功",
              icon: "success"
            });
          },
          fail: (err) => {
            common_vendor.index.__f__("error", "at pages/index/index.vue:120", "获取位置失败:", err);
            common_vendor.index.showToast({
              title: "获取位置失败",
              icon: "none"
            });
          }
        });
      } else {
        common_vendor.index.showToast({
          title: "需要位置权限",
          icon: "none"
        });
      }
    }
  }
};
if (!Array) {
  const _component_tabBar = common_vendor.resolveComponent("tabBar");
  _component_tabBar();
}
function _sfc_render(_ctx, _cache, $props, $setup, $data, $options) {
  return common_vendor.e({
    a: common_vendor.t($data.title),
    b: common_vendor.o((...args) => $options.goToQuickLogin && $options.goToQuickLogin(...args)),
    c: common_vendor.o((...args) => $options.clearAllCache && $options.clearAllCache(...args)),
    d: $data.locationInfo
  }, $data.locationInfo ? {
    e: common_vendor.t($data.locationInfo)
  } : {}, {
    f: common_vendor.o((...args) => $options.getLocationInfo && $options.getLocationInfo(...args)),
    g: common_vendor.p({
      active: "home"
    })
  });
}
const MiniProgramPage = /* @__PURE__ */ common_vendor._export_sfc(_sfc_main, [["render", _sfc_render]]);
wx.createPage(MiniProgramPage);
//# sourceMappingURL=../../../.sourcemap/mp-weixin/pages/index/index.js.map
