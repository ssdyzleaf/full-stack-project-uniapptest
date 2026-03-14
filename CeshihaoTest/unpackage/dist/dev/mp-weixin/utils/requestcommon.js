"use strict";
const common_vendor = require("../common/vendor.js");
const utils_requestHeader = require("./requestHeader.js");
const request = async (url, data, options = {}) => {
  try {
    common_vendor.index.__f__("log", "at utils/requestcommon.js:13", "request请求地址：" + url);
    const defaultOptions = {
      method: "POST",
      // 使用统一的请求头工具
      header: utils_requestHeader.getRequestHeader(options.header),
      showLoading: true,
      loadingText: "努力加载中...."
    };
    const config = {
      ...defaultOptions,
      ...options,
      header: { ...defaultOptions.header, ...options.header }
      // header深层合并
    };
    const fullUrl = url;
    if (config.showLoading) {
      common_vendor.index.showLoading({
        title: config.loadingText,
        mask: true
      });
    }
    return new Promise((resolve, reject) => {
      common_vendor.index.request({
        url: fullUrl,
        data,
        method: config.method,
        header: config.header,
        dataType: "json",
        success: (res) => {
          common_vendor.index.__f__("log", "at utils/requestcommon.js:51", "request返回信息：");
          common_vendor.index.__f__("log", "at utils/requestcommon.js:52", res.data);
          if (res.statusCode === 200) {
            resolve(res.data);
          } else {
            common_vendor.index.__f__("log", "at utils/requestcommon.js:56", "request返回状态码不是200");
            common_vendor.index.showModal({
              title: "请求错误",
              content: `状态码：${res.statusCode}
地址：${fullUrl}`,
              showCancel: false
            });
            reject(new Error(`HTTP错误: ${res.statusCode}`));
          }
        },
        fail: (err) => {
          common_vendor.index.__f__("error", "at utils/requestcommon.js:66", "request fail请求失败:", err);
          common_vendor.index.showModal({
            title: "网络失败",
            content: `${err.errMsg}
地址：${fullUrl}`,
            showCancel: false
          });
          reject(err);
        },
        complete: () => {
          if (config.showLoading) {
            common_vendor.index.hideLoading();
          }
        }
      });
    });
  } catch (errr) {
    common_vendor.index.__f__("log", "at utils/requestcommon.js:84", "requesthelper错误：");
    common_vendor.index.__f__("log", "at utils/requestcommon.js:85", errr);
  }
};
exports.request = request;
//# sourceMappingURL=../../.sourcemap/mp-weixin/utils/requestcommon.js.map
