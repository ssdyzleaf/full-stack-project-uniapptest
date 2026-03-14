"use strict";
const common_vendor = require("../../common/vendor.js");
const utils_requestcommon = require("../../utils/requestcommon.js");
const _sfc_main = {
  data() {
    return {
      phone: "13465718872",
      code: "541269",
      countdown: 0,
      isSubmitting: false
    };
  },
  methods: {
    // 发送验证码
    sendCode() {
      if (!this.phone) {
        common_vendor.index.showToast({ title: "请输入手机号", icon: "none" });
        return;
      }
      if (!/^1[3-9]\d{9}$/.test(this.phone)) {
        common_vendor.index.showToast({ title: "请输入正确的手机号", icon: "none" });
        return;
      }
      common_vendor.index.showToast({ title: "验证码已发送", icon: "success" });
      this.countdown = 60;
      const timer = setInterval(() => {
        this.countdown--;
        if (this.countdown <= 0) {
          clearInterval(timer);
        }
      }, 1e3);
    },
    // 表单验证
    validateForm() {
      if (!this.phone) {
        common_vendor.index.showToast({ title: "请输入手机号", icon: "none" });
        return false;
      }
      if (!/^1[3-9]\d{9}$/.test(this.phone)) {
        common_vendor.index.showToast({ title: "请输入正确的手机号", icon: "none" });
        return false;
      }
      if (!this.code) {
        common_vendor.index.showToast({ title: "请输入验证码", icon: "none" });
        return false;
      }
      if (this.code.length !== 6) {
        common_vendor.index.showToast({ title: "请输入6位验证码", icon: "none" });
        return false;
      }
      return true;
    },
    // 登录
    async login() {
      if (!this.validateForm()) {
        return;
      }
      this.isSubmitting = true;
      try {
        const app = getApp();
        const storageKey = app.globalData.userStorageSessionKey;
        const requestData = {
          phone: this.phone,
          code: this.code
        };
        const url = `${app.globalData.httpsdomain}/xiaochengxu/login.aspx/GetUserByPhone`;
        const res = await utils_requestcommon.request(url, requestData, {
          loadingText: "登录中..."
        });
        common_vendor.index.__f__("log", "at pages/phone-login/phone-login.vue:145", "手机号登录返回信息：");
        common_vendor.index.__f__("log", "at pages/phone-login/phone-login.vue:146", res);
        if (!res.success) {
          common_vendor.index.showToast({ title: `登录失败: ${res.message}`, icon: "none" });
          return;
        }
        const userData = {
          token: res.token || "",
          openid: res.openid,
          userid: res.userid,
          userinfo: {
            nickName: res.nickName || "用户",
            avatarUrl: res.avatarUrl || "",
            gender: res.gender || 0,
            phone: this.phone
          }
        };
        await common_vendor.index.setStorage({ key: storageKey, data: userData });
        common_vendor.index.__f__("log", "at pages/phone-login/phone-login.vue:168", "用户信息已缓存");
        common_vendor.index.showToast({ title: "登录成功", icon: "success" });
        setTimeout(() => {
          common_vendor.index.redirectTo({ url: app.globalData.indexpageurl });
        }, 1e3);
      } catch (error) {
        common_vendor.index.__f__("error", "at pages/phone-login/phone-login.vue:177", "登录失败:", error);
        common_vendor.index.showToast({ title: "登录失败，请重试", icon: "none" });
      } finally {
        this.isSubmitting = false;
      }
    },
    // 取消，返回首页
    cancel() {
      common_vendor.index.redirectTo({ url: "/pages/index/index" });
    }
  }
};
function _sfc_render(_ctx, _cache, $props, $setup, $data, $options) {
  return {
    a: $data.phone,
    b: common_vendor.o(($event) => $data.phone = $event.detail.value),
    c: $data.code,
    d: common_vendor.o(($event) => $data.code = $event.detail.value),
    e: common_vendor.t($data.countdown > 0 ? `${$data.countdown}秒后重发` : "获取验证码"),
    f: common_vendor.o((...args) => $options.sendCode && $options.sendCode(...args)),
    g: $data.countdown > 0,
    h: common_vendor.t($data.isSubmitting ? "登录中..." : "登录"),
    i: common_vendor.o((...args) => $options.login && $options.login(...args)),
    j: $data.isSubmitting,
    k: common_vendor.o((...args) => $options.cancel && $options.cancel(...args))
  };
}
const MiniProgramPage = /* @__PURE__ */ common_vendor._export_sfc(_sfc_main, [["render", _sfc_render], ["__scopeId", "data-v-e0aec1e2"]]);
wx.createPage(MiniProgramPage);
//# sourceMappingURL=../../../.sourcemap/mp-weixin/pages/phone-login/phone-login.js.map
