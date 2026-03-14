"use strict";
const common_vendor = require("../common/vendor.js");
const logincommon = async (loginOptions = {}) => {
  try {
    const app = getApp();
    const storageKey = app.globalData.userStorageSessionKey;
    const userInfoKey = app.globalData.userinfoSessionKey;
    let cachedLoginData;
    try {
      const storageRes = await common_vendor.index.getStorage({ key: storageKey });
      cachedLoginData = storageRes.data;
    } catch (err) {
      common_vendor.index.__f__("log", "at utils/logincommon_new.js:22", "未获取到缓存的登录信息，准备重新登录");
    }
    if (cachedLoginData == null ? void 0 : cachedLoginData.token) {
      return cachedLoginData;
    }
    if (cachedLoginData) {
      await common_vendor.index.removeStorage({ key: storageKey });
      common_vendor.index.__f__("log", "at utils/logincommon_new.js:33", "缓存登录信息失效，已清除");
    }
    let cachedUserInfo;
    try {
      const userInfoRes = await common_vendor.index.getStorage({ key: userInfoKey });
      cachedUserInfo = userInfoRes.data;
    } catch (err) {
      common_vendor.index.__f__("log", "at utils/logincommon_new.js:44", "未获取到缓存的用户信息，准备获取用户信息");
    }
    if (!cachedUserInfo) {
      common_vendor.index.__f__("log", "at utils/logincommon_new.js:49", "跳转到GetUserinfo页面获取用户信息");
      common_vendor.index.redirectTo({ url: "/pages/GetUserinfo/GetUserinfo" });
      return null;
    }
    common_vendor.index.__f__("log", "at utils/logincommon_new.js:55", "已有用户信息，跳转到quick-login页面获取手机号");
    common_vendor.index.redirectTo({ url: "/pages/quick-login/quick-login" });
    return null;
  } catch (error) {
    common_vendor.index.__f__("error", "at utils/logincommon_new.js:67", `调用logincommon_new出错：${error.message}`);
    throw new Error(`调用logincommon_new出错：${error.message}`);
  }
};
exports.logincommon = logincommon;
//# sourceMappingURL=../../.sourcemap/mp-weixin/utils/logincommon_new.js.map
