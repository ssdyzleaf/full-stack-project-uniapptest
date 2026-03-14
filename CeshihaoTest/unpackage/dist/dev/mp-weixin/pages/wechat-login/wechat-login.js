"use strict";
const common_vendor = require("../../common/vendor.js");
const utils_requestcommon = require("../../utils/requestcommon.js");
const _sfc_main = {
  data() {
    return {
      isSubmitting: false
    };
  },
  methods: {
    /**
     * 微信登录方法
     * 流程：
     * 1. 调用uni.login()获取微信登录凭证code
     * 2. 将code发送到后端接口
     * 3. 后端使用code调用微信官方接口获取openid
     * 4. 后端生成token并返回用户信息
     * 5. 前端保存用户信息到缓存
     * 6. 登录成功后跳转到首页
     */
    async wechatLogin() {
      this.isSubmitting = true;
      try {
        common_vendor.index.__f__("log", "at pages/wechat-login/wechat-login.vue:48", "开始微信登录，获取code...");
        const loginRes = await common_vendor.index.login({
          provider: "weixin"
          // 指定使用微信登录
        });
        if (loginRes.errMsg !== "login:ok") {
          common_vendor.index.showToast({ title: "获取微信登录凭证失败", icon: "none" });
          return;
        }
        const code = loginRes.code;
        common_vendor.index.__f__("log", "at pages/wechat-login/wechat-login.vue:59", "获取微信登录凭证成功，code:", code);
        common_vendor.index.__f__("log", "at pages/wechat-login/wechat-login.vue:62", "获取用户信息...");
        const userInfoRes = await common_vendor.index.getUserInfo({
          provider: "weixin"
        });
        if (userInfoRes.errMsg !== "getUserInfo:ok") {
          common_vendor.index.showToast({ title: "获取用户信息失败", icon: "none" });
          return;
        }
        const userInfo = userInfoRes.userInfo;
        common_vendor.index.__f__("log", "at pages/wechat-login/wechat-login.vue:73", "获取用户信息成功:", userInfo);
        common_vendor.index.__f__("log", "at pages/wechat-login/wechat-login.vue:76", "调用后端登录接口...");
        const app = getApp();
        const storageKey = app.globalData.userStorageSessionKey;
        const requestData = {
          code,
          userinfo: userInfo
        };
        const url = `${app.globalData.httpsdomain}/xiaochengxu/login.aspx/Login`;
        const res = await utils_requestcommon.request(url, requestData, {
          loadingText: "登录中..."
        });
        common_vendor.index.__f__("log", "at pages/wechat-login/wechat-login.vue:92", "后端登录接口返回信息:", res);
        if (!res.success) {
          common_vendor.index.showToast({ title: `登录失败: ${res.message}`, icon: "none" });
          return;
        }
        common_vendor.index.__f__("log", "at pages/wechat-login/wechat-login.vue:100", "组装用户信息...");
        const userData = {
          token: res.token || "",
          openid: res.openid,
          userid: res.userid,
          userinfo: {
            nickName: userInfo.nickName,
            avatarUrl: userInfo.avatarUrl,
            gender: userInfo.gender
          }
        };
        common_vendor.index.__f__("log", "at pages/wechat-login/wechat-login.vue:113", "保存用户信息到缓存...");
        await common_vendor.index.setStorage({ key: storageKey, data: userData });
        common_vendor.index.__f__("log", "at pages/wechat-login/wechat-login.vue:115", "用户信息已缓存");
        common_vendor.index.showToast({ title: "登录成功", icon: "success" });
        setTimeout(() => {
          common_vendor.index.switchTab({ url: "/pages/index/index" });
        }, 1e3);
      } catch (error) {
        common_vendor.index.__f__("error", "at pages/wechat-login/wechat-login.vue:124", "登录失败:", error);
        common_vendor.index.showToast({ title: "登录失败，请重试", icon: "none" });
      } finally {
        this.isSubmitting = false;
      }
    }
  }
};
function _sfc_render(_ctx, _cache, $props, $setup, $data, $options) {
  return {
    a: common_vendor.t($data.isSubmitting ? "登录中..." : "微信一键登录"),
    b: common_vendor.o((...args) => $options.wechatLogin && $options.wechatLogin(...args)),
    c: $data.isSubmitting
  };
}
const MiniProgramPage = /* @__PURE__ */ common_vendor._export_sfc(_sfc_main, [["render", _sfc_render], ["__scopeId", "data-v-6d023c09"]]);
wx.createPage(MiniProgramPage);
//# sourceMappingURL=../../../.sourcemap/mp-weixin/pages/wechat-login/wechat-login.js.map
