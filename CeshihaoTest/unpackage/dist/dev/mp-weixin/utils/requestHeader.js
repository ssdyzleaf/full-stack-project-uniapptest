"use strict";
const common_vendor = require("../common/vendor.js");
function getRequestHeader(customHeaders = {}) {
  var _a;
  const app = getApp();
  const loginData = common_vendor.index.getStorageSync(((_a = app.globalData) == null ? void 0 : _a.userStorageSessionKey) || "openid") || {};
  const baseHeaders = {
    "content-type": "application/json; charset=utf-8",
    "Accept": "application/json"
  };
  if (loginData.token) {
    baseHeaders["Authorization"] = `Bearer ${loginData.token}`;
    baseHeaders["X-Auth-Token"] = loginData.token;
    baseHeaders["mytoken"] = loginData.token;
  }
  return { ...baseHeaders, ...customHeaders };
}
exports.getRequestHeader = getRequestHeader;
//# sourceMappingURL=../../.sourcemap/mp-weixin/utils/requestHeader.js.map
