// utils/requestHeader.js


/**
 * 获取通用请求头
 * @param {object} customHeaders - 自定义请求头（会覆盖默认值）
 * @returns {object} 合并后的请求头
 */
export default function getRequestHeader(customHeaders = {}) {
const app = getApp();
  // 从缓存获取登录信息
  const loginData = uni.getStorageSync(app.globalData?.userStorageSessionKey || 'openid') || {};
  
  // 基础请求头
  const baseHeaders = {
    'content-type': 'application/json; charset=utf-8',
    'Accept': 'application/json'
  };
  
  // 如果有token，添加认证头
  if (loginData.token) {
    baseHeaders['Authorization'] = `Bearer ${loginData.token}`;
    baseHeaders['X-Auth-Token'] = loginData.token;
    baseHeaders['mytoken'] = loginData.token;
  }
  
  // 合并自定义请求头（自定义的会覆盖基础的）
  return { ...baseHeaders, ...customHeaders };
};