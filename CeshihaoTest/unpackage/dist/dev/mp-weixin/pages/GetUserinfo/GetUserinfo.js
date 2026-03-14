"use strict";
const common_vendor = require("../../common/vendor.js");
const _sfc_main = {
  data() {
    return {
      userInfo: {
        avatarUrl: "",
        nickName: ""
      },
      defaultAvatarUrl: "https://cravatar.cn/wp-content/uploads/sites/9/2021/07/4.png",
      canIUseNicknameComp: false,
      canIUseGetUserProfile: false
    };
  },
  mounted() {
    this.canIUseNicknameComp = common_vendor.index.canIUse("input.type.nickname");
    this.canIUseGetUserProfile = common_vendor.index.canIUse("getUserProfile");
    common_vendor.index.__f__("log", "at pages/GetUserinfo/GetUserinfo.vue:86", "canIUseNicknameComp:", this.canIUseNicknameComp);
    common_vendor.index.__f__("log", "at pages/GetUserinfo/GetUserinfo.vue:87", "canIUseGetUserProfile:", this.canIUseGetUserProfile);
  },
  methods: {
    // 尝试获取用户信息
    tryGetUserInfo() {
      common_vendor.index.getSetting({
        success: (res) => {
          if (res.authSetting["scope.userInfo"]) {
            common_vendor.index.getUserInfo({
              success: (res2) => {
                this.userInfo.avatarUrl = res2.userInfo.avatarUrl;
                this.userInfo.nickName = res2.userInfo.nickName;
                common_vendor.index.__f__("log", "at pages/GetUserinfo/GetUserinfo.vue:111", "自动获取用户信息成功:", res2.userInfo);
              },
              fail: (err) => {
                common_vendor.index.__f__("error", "at pages/GetUserinfo/GetUserinfo.vue:114", "获取用户信息失败:", err);
              }
            });
          }
        }
      });
    },
    // 微信小程序：选择头像
    onChooseAvatar(e) {
      const { avatarUrl } = e.detail;
      this.userInfo.avatarUrl = avatarUrl;
      common_vendor.index.__f__("log", "at pages/GetUserinfo/GetUserinfo.vue:127", "选中头像：", avatarUrl);
      common_vendor.index.__f__("log", "at pages/GetUserinfo/GetUserinfo.vue:128", "userInfo:", this.userInfo);
    },
    // 其他平台：选择头像
    chooseAvatar() {
    },
    // 微信小程序：输入昵称
    onInputNickName(e) {
      const nickName = e.detail.value.trim();
      this.userInfo.nickName = nickName;
      common_vendor.index.__f__("log", "at pages/GetUserinfo/GetUserinfo.vue:156", "昵称：" + nickName);
      common_vendor.index.__f__("log", "at pages/GetUserinfo/GetUserinfo.vue:157", "userInfo:", this.userInfo);
    },
    // 确认授权：保存信息并返回首页
    onConfirm() {
      var _a, _b, _c;
      const { avatarUrl, nickName } = this.userInfo;
      if (!avatarUrl) {
        common_vendor.index.showToast({ title: "请选择头像", icon: "none" });
        return;
      }
      if (avatarUrl === this.defaultAvatarUrl) {
        common_vendor.index.showToast({ title: "请选择头像", icon: "none" });
        return;
      }
      if (!nickName) {
        common_vendor.index.showToast({ title: "请填写昵称", icon: "none" });
        return;
      }
      const userInfo = {
        avatarUrl,
        // 头像地址
        nickName,
        // 昵称
        updateTime: (/* @__PURE__ */ new Date()).getTime()
        // 缓存更新时间
      };
      const app = getApp();
      common_vendor.index.__f__("log", "at pages/GetUserinfo/GetUserinfo.vue:189", "准备保存用户信息，storageKey:", (_a = app.globalData) == null ? void 0 : _a.userinfoSessionKey);
      common_vendor.index.__f__("log", "at pages/GetUserinfo/GetUserinfo.vue:190", "app.globalData:", app.globalData);
      common_vendor.index.__f__("log", "at pages/GetUserinfo/GetUserinfo.vue:191", "跳转URL:", (_b = app.globalData) == null ? void 0 : _b.indexpageurl);
      common_vendor.index.setStorage({
        key: ((_c = app.globalData) == null ? void 0 : _c.userinfoSessionKey) || "userinfo",
        data: userInfo,
        success: () => {
          var _a2;
          common_vendor.index.__f__("log", "at pages/GetUserinfo/GetUserinfo.vue:197", "用户信息已经缓存");
          common_vendor.index.__f__("log", "at pages/GetUserinfo/GetUserinfo.vue:198", "准备跳转到:", (_a2 = app.globalData) == null ? void 0 : _a2.indexpageurl);
          common_vendor.index.redirectTo({
            //url: app.globalData?.indexpageurl || '/pages/index/index',
            url: "/pages/quick-login/quick-login",
            success: () => {
              common_vendor.index.__f__("log", "at pages/GetUserinfo/GetUserinfo.vue:203", "跳转成功");
              common_vendor.index.showToast({ title: "授权成功", icon: "success" });
            },
            fail: (err) => {
              common_vendor.index.__f__("error", "at pages/GetUserinfo/GetUserinfo.vue:207", "跳转失败:", err);
              common_vendor.index.showToast({ title: "跳转失败", icon: "none" });
            }
          });
        },
        fail: (res) => {
          common_vendor.index.__f__("error", "at pages/GetUserinfo/GetUserinfo.vue:213", "保存用户信息失败:", res);
          common_vendor.index.showModal({
            title: "提示",
            content: "无法保存您的头像昵称等信息！",
            showCancel: false
          });
        }
      });
    },
    // 取消授权：返回首页
    onCancel() {
      const app = getApp();
      common_vendor.index.redirectTo({
        url: app.globalData.indexpageurl,
        success: () => {
          common_vendor.index.showToast({ title: "您取消了授权", icon: "none" });
        }
      });
    }
  }
};
function _sfc_render(_ctx, _cache, $props, $setup, $data, $options) {
  return common_vendor.e({
    a: $data.userInfo.avatarUrl || $data.defaultAvatarUrl,
    b: !$data.userInfo.avatarUrl
  }, !$data.userInfo.avatarUrl ? {} : {}, {
    c: common_vendor.o((...args) => $options.onChooseAvatar && $options.onChooseAvatar(...args)),
    d: common_vendor.o((...args) => $options.onInputNickName && $options.onInputNickName(...args)),
    e: $data.userInfo.nickName,
    f: common_vendor.o((...args) => $options.onConfirm && $options.onConfirm(...args)),
    g: common_vendor.o((...args) => $options.onCancel && $options.onCancel(...args))
  });
}
const MiniProgramPage = /* @__PURE__ */ common_vendor._export_sfc(_sfc_main, [["render", _sfc_render], ["__scopeId", "data-v-6cd4dd3d"]]);
wx.createPage(MiniProgramPage);
//# sourceMappingURL=../../../.sourcemap/mp-weixin/pages/GetUserinfo/GetUserinfo.js.map
