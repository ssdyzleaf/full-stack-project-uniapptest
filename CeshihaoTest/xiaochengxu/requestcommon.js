// utils/requestcommon.js
const getRequestHeader = require('./requestHeader');
/**
 * 通用网络请求工具
 * @param {string} url 接口路径（相对路径）
 * @param {object} data 请求参数
 * @param {object} options 配置项（支持method/header/showLoading等）
 * @returns {Promise} 响应数据Promise
 */
module.exports =async (url, data, options = {}) => {
  console.log("request请求地址："+url);
  // 默认配置
  const defaultOptions = {
    method: 'POST',
    // 使用统一的请求头工具
    header: getRequestHeader(options.header),
    showLoading: true,
    loadingText: '努力加载中....'
  };

  // 深层合并配置（优先自定义配置，保留默认值）
  const config = {
    ...defaultOptions,
    ...options,
    header: { ...defaultOptions.header, ...options.header } // header深层合并
  };

  const app = getApp();
  //const fullUrl = app.globalData.httpsdomain + url;
  const fullUrl = url;
  // 显示加载提示
  config.showLoading && wx.showLoading({
    title: config.loadingText,
    mask: true
  });

  return new Promise((resolve, reject) => {
    // 微信小程序会自动处理JSON序列化，无需手动处理
    // content-type为application/json时，wx.request会自动将data对象序列化为JSON字符串
    wx.request({
      url: fullUrl,
      data: data,
      method: config.method,
      header: config.header,
      dataType: 'json',
      success: (res) => {
        console.log("request返回信息：");
        console.log(res.data);
        if (res.statusCode === 200) {
         
          // 解析业务数据（兼容原始响应/业务层数据）
         // const result = res.data?.d ? res.data.d : res.data;
          // 自动解析messagejson字段
          // if (result?.messagejson) {
          //   try {
          //     result.resultjson = JSON.parse(result.messagejson);
          //   } catch (e) {
          //     console.error('messagejson解析失败:', e);
          //   }
          // }
         // resolve(result);
         resolve(res.data);
        } else {
          console.log("request返回状态码不是200");
          wx.showModal({
            title: '请求错误',
            content: `状态码：${res.statusCode}\n地址：${fullUrl}`,
            showCancel: false
          });
          reject(new Error(`HTTP错误: ${res.statusCode}`));
        }
      },
      fail: (err) => {
        console.error('request fail请求失败:', err);
        wx.showModal({
          title: '网络失败',
          content: `${err.errMsg}\n地址：${fullUrl}`,
          showCancel: false
        });
        reject(err);
      },
      complete: () => {
        // 关闭加载提示
        config.showLoading && wx.hideLoading();
      }
    });
  });
};