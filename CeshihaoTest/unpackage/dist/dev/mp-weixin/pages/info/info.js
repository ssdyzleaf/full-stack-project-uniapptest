"use strict";
const common_vendor = require("../../common/vendor.js");
const _sfc_main = {
  data() {
    return {
      infoMessage: ""
    };
  },
  onLoad(options) {
    if (options.message) {
      this.infoMessage = options.message;
    } else {
      this.infoMessage = "暂无提示信息";
    }
  },
  methods: {
    goToHome() {
      const app = getApp();
      common_vendor.index.redirectTo({
        url: app.globalData.indexpageurl
      });
    }
  }
};
function _sfc_render(_ctx, _cache, $props, $setup, $data, $options) {
  return {
    a: common_vendor.t($data.infoMessage),
    b: common_vendor.o((...args) => $options.goToHome && $options.goToHome(...args))
  };
}
const MiniProgramPage = /* @__PURE__ */ common_vendor._export_sfc(_sfc_main, [["render", _sfc_render]]);
wx.createPage(MiniProgramPage);
//# sourceMappingURL=../../../.sourcemap/mp-weixin/pages/info/info.js.map
