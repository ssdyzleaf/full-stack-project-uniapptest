"use strict";
const common_vendor = require("../../common/vendor.js");
const utils_requestcommon = require("../../utils/requestcommon.js");
const _sfc_main = {
  data() {
    return {
      // 协议勾选状态
      agreementChecked: [],
      isSubmitting: false,
      // 用户信息
      userInfo: null
    };
  },
  onLoad() {
    this.loadCachedUserInfo();
  },
  methods: {
    /**
     * 返回上一页
     */
    goBack() {
      common_vendor.index.redirectTo({ url: "/pages/index/index" });
    },
    /**
     * 暂不登录
     */
    skipLogin() {
      common_vendor.index.redirectTo({ url: "/pages/index/index" });
    },
    /**
     * 显示用户服务协议
     */
    showAgreement() {
      common_vendor.index.showModal({
        title: "用户服务协议",
        content: "这里是用户服务协议内容...",
        showCancel: false
      });
    },
    /**
     * 显示隐私协议
     */
    showPrivacy() {
      common_vendor.index.showModal({
        title: "隐私协议",
        content: "这里是隐私协议内容...",
        showCancel: false
      });
    },
    /**
     * 跳转到手机验证码登录
     */
    gotoSmsLogin() {
      common_vendor.index.navigateTo({ url: "/pages/phone-login/phone-login" });
    },
    /**
     * 处理登录按钮点击
     */
    handleLoginClick() {
      if (!this.agreementChecked.includes("agree")) {
        common_vendor.index.showToast({ title: "请先阅读并同意相关协议", icon: "none" });
        return false;
      }
    },
    /**
     * 读取缓存的用户信息
     */
    loadCachedUserInfo() {
      try {
        const app = getApp();
        const userInfoKey = app.globalData.userinfoSessionKey;
        const userInfoRes = common_vendor.index.getStorageSync(userInfoKey);
        if (userInfoRes) {
          this.userInfo = userInfoRes;
          common_vendor.index.__f__("log", "at pages/quick-login/quick-login.vue:153", "读取到缓存的用户信息:", this.userInfo);
        } else {
          common_vendor.index.__f__("log", "at pages/quick-login/quick-login.vue:155", "未读取到缓存的用户信息");
          this.userInfo = null;
        }
      } catch (error) {
        common_vendor.index.__f__("error", "at pages/quick-login/quick-login.vue:159", "读取用户信息缓存失败:", error);
        this.userInfo = null;
      }
    },
    /**
     * 协议勾选变化
     */
    agreementChange(e) {
      this.agreementChecked = e.detail.value;
    },
    /**
     * 微信手机号授权回调
     * @param {Object} e - 授权事件对象
     */
    async getPhoneNumber(e) {
      var _a, _b, _c, _d;
      common_vendor.index.__f__("log", "at pages/quick-login/quick-login.vue:176", "getPhoneNumber 被调用");
      common_vendor.index.__f__("log", "at pages/quick-login/quick-login.vue:177", "agreementChecked:", this.agreementChecked);
      if (!this.agreementChecked.includes("agree")) {
        common_vendor.index.__f__("log", "at pages/quick-login/quick-login.vue:181", "用户未勾选协议");
        common_vendor.index.showToast({ title: "请先阅读并同意相关协议", icon: "none" });
        return;
      }
      common_vendor.index.__f__("log", "at pages/quick-login/quick-login.vue:186", "用户已勾选协议");
      if (!e.detail.code) {
        common_vendor.index.__f__("log", "at pages/quick-login/quick-login.vue:190", "用户拒绝授权手机号");
        common_vendor.index.showToast({ title: "您已拒绝授权手机号", icon: "none" });
        return;
      }
      common_vendor.index.__f__("log", "at pages/quick-login/quick-login.vue:195", "用户已授权手机号，code:", e.detail.code);
      this.isSubmitting = true;
      try {
        const app = getApp();
        const requestData = {
          avatarUrl: ((_a = this.userInfo) == null ? void 0 : _a.avatarUrl) || "",
          nickName: ((_b = this.userInfo) == null ? void 0 : _b.nickName) || "",
          code: e.detail.code
          // 微信手机号授权code
        };
        const url = `${app.globalData.httpsdomain}/xiaochengxu/login.aspx/LoginForGetPhoneNumber`;
        const res = await utils_requestcommon.request(url, requestData, {
          loadingText: "登录中..."
        });
        common_vendor.index.__f__("log", "at pages/quick-login/quick-login.vue:215", "手机号登录返回信息:", res);
        if (!res.success) {
          common_vendor.index.showToast({ title: `登录失败: ${res.message}`, icon: "none" });
          return;
        }
        const storageKey = app.globalData.userStorageSessionKey;
        const userData = {
          token: res.token || "",
          openid: res.openid,
          userid: res.userid,
          phone: res.phone,
          // 后端返回的手机号
          userinfo: {
            nickName: ((_c = this.userInfo) == null ? void 0 : _c.nickName) || "",
            avatarUrl: ((_d = this.userInfo) == null ? void 0 : _d.avatarUrl) || ""
          }
        };
        await common_vendor.index.setStorage({ key: storageKey, data: userData });
        common_vendor.index.showToast({ title: "登录成功", icon: "success" });
        setTimeout(() => {
          common_vendor.index.redirectTo({ url: "/pages/index/index" });
        }, 1e3);
      } catch (error) {
        common_vendor.index.__f__("error", "at pages/quick-login/quick-login.vue:248", "登录失败:", error);
        common_vendor.index.showToast({ title: "登录失败，请重试", icon: "none" });
      } finally {
        this.isSubmitting = false;
      }
    }
  }
};
function _sfc_render(_ctx, _cache, $props, $setup, $data, $options) {
  return {
    a: common_vendor.o((...args) => $options.goBack && $options.goBack(...args)),
    b: common_vendor.t($data.isSubmitting ? "登录中..." : "手机号快捷登录/注册"),
    c: !$data.agreementChecked.includes("agree") || $data.isSubmitting ? 1 : "",
    d: $data.isSubmitting,
    e: $data.agreementChecked.includes("agree") ? "getPhoneNumber" : "",
    f: common_vendor.o((...args) => $options.getPhoneNumber && $options.getPhoneNumber(...args)),
    g: common_vendor.o((...args) => $options.handleLoginClick && $options.handleLoginClick(...args)),
    h: common_vendor.o((...args) => $options.skipLogin && $options.skipLogin(...args)),
    i: $data.agreementChecked.includes("agree"),
    j: common_vendor.o((...args) => $options.showAgreement && $options.showAgreement(...args)),
    k: common_vendor.o((...args) => $options.showPrivacy && $options.showPrivacy(...args)),
    l: common_vendor.o((...args) => $options.agreementChange && $options.agreementChange(...args)),
    m: common_vendor.o((...args) => $options.gotoSmsLogin && $options.gotoSmsLogin(...args))
  };
}
const MiniProgramPage = /* @__PURE__ */ common_vendor._export_sfc(_sfc_main, [["render", _sfc_render], ["__scopeId", "data-v-a9602069"]]);
wx.createPage(MiniProgramPage);
//# sourceMappingURL=../../../.sourcemap/mp-weixin/pages/quick-login/quick-login.js.map
