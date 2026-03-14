"use strict";
const common_vendor = require("../common/vendor.js");
const _sfc_main = {
  props: {
    active: {
      type: String,
      default: "home"
      // 默认激活首页
    }
  },
  methods: {
    // 供页面调用的方法：设置激活态
    setActive(activeKey) {
      this.active = activeKey;
    },
    // 跳转首页
    navToHome() {
      if (this.active === "home")
        return;
      common_vendor.index.redirectTo({ url: "/pages/index/index" });
    },
    // 跳转新闻
    navToNews() {
      if (this.active === "news")
        return;
      common_vendor.index.redirectTo({ url: "/pages/news-list/news-list" });
    },
    // 跳转我的
    navToMine() {
      if (this.active === "mine")
        return;
      common_vendor.index.redirectTo({ url: "/pages/mine/mine" });
    }
  }
};
function _sfc_render(_ctx, _cache, $props, $setup, $data, $options) {
  return {
    a: $props.active === "home" ? 1 : "",
    b: common_vendor.o((...args) => $options.navToHome && $options.navToHome(...args)),
    c: $props.active === "news" ? 1 : "",
    d: common_vendor.o((...args) => $options.navToNews && $options.navToNews(...args)),
    e: $props.active === "mine" ? 1 : "",
    f: common_vendor.o((...args) => $options.navToMine && $options.navToMine(...args))
  };
}
const Component = /* @__PURE__ */ common_vendor._export_sfc(_sfc_main, [["render", _sfc_render], ["__scopeId", "data-v-22586f07"]]);
wx.createComponent(Component);
//# sourceMappingURL=../../.sourcemap/mp-weixin/components/tabBar.js.map
