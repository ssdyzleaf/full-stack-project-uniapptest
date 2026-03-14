"use strict";
Object.defineProperty(exports, Symbol.toStringTag, { value: "Module" });
const common_vendor = require("./common/vendor.js");
if (!Math) {
  "./pages/index/index.js";
  "./pages/news-list/news-list.js";
  "./pages/GetUserinfo/GetUserinfo.js";
  "./pages/mine/mine.js";
  "./pages/info/info.js";
  "./pages/phone-login/phone-login.js";
  "./pages/wechat-login/wechat-login.js";
  "./pages/quick-login/quick-login.js";
  "./pages/update-progress/update-progress.js";
}
const _sfc_main = {
  globalData: {
    userStorageSessionKey: "openid",
    userinfoSessionKey: "userinfo",
    indexpageurl: "/pages/index/index",
    loginuserdata: null,
    userInfo: null,
    //httpsdomain: "http://localhost:8005"
    httpsdomain: "http://192.168.110.149:8005"
    //httpsdomain: "http://treelogapp.fjbiology.com"
  },
  onLaunch: function() {
    common_vendor.index.__f__("log", "at App.vue:17", "App Launch");
    const updateManager = common_vendor.index.getUpdateManager();
    updateManager.onCheckForUpdate(function(res) {
      if (res.hasUpdate) {
        common_vendor.index.__f__("log", "at App.vue:25", "发现小程序新版本");
      }
    });
    updateManager.onUpdateReady(function() {
      updateManager.applyUpdate();
    });
    updateManager.onUpdateFailed(function() {
    });
  },
  onShow: function() {
    common_vendor.index.__f__("log", "at App.vue:65", "App Show");
  },
  onHide: function() {
    common_vendor.index.__f__("log", "at App.vue:68", "App Hide");
  }
};
function createApp() {
  const app = common_vendor.createSSRApp(_sfc_main);
  return {
    app
  };
}
createApp().app.mount("#app");
exports.createApp = createApp;
//# sourceMappingURL=../.sourcemap/mp-weixin/app.js.map
