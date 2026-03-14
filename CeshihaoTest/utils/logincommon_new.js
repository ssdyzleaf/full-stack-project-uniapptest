// utils/logincommon_new.js
import request from './requestcommon';

/**
 * 登录逻辑处理工具（新）
 * @param {object} loginOptions 登录配置（可选，如请求头/加载提示等）
 * @returns {Promise} 用户信息Promise
 */
export default async (loginOptions = {}) => {
  try {
    const app = getApp();
    const storageKey = app.globalData.userStorageSessionKey;
    const userInfoKey = app.globalData.userinfoSessionKey;
    
    // 第一步：尝试获取缓存的登录信息
    let cachedLoginData;
    try {
      const storageRes = await uni.getStorage({ key: storageKey });
      cachedLoginData = storageRes.data;
    } catch (err) {
      // 缓存登录信息不存在，不处理，继续下一步
      console.log('未获取到缓存的登录信息，准备重新登录');
    }

    // 第二步：缓存登录信息有效则直接返回
    if ( cachedLoginData?.token) {
      return cachedLoginData;
    }

    // 第三步：缓存登录信息无效，先清除无效缓存
    if (cachedLoginData) {
      await uni.removeStorage({ key: storageKey });
      console.log('缓存登录信息失效，已清除');
    }

    // 第四步：根据平台执行不同的登录流程
    // #ifdef MP-WEIXIN
    // 微信小程序：先跳转到GetUserinfo获取用户信息，再跳转到quick-login获取手机号
    let cachedUserInfo;
    try {
      const userInfoRes = await uni.getStorage({ key: userInfoKey });
      cachedUserInfo = userInfoRes.data;
    } catch (err) {
      console.log('未获取到缓存的用户信息，准备获取用户信息');
    }
    
    // 如果没有缓存的用户信息，跳转到GetUserinfo页面
    if (!cachedUserInfo) {
      console.log('跳转到GetUserinfo页面获取用户信息');
      uni.redirectTo({ url: '/pages/GetUserinfo/GetUserinfo' });
      return null;
    }
    
    // 如果有缓存的用户信息，直接跳转到quick-login页面获取手机号
    console.log('已有用户信息，跳转到quick-login页面获取手机号');
    uni.redirectTo({ url: '/pages/quick-login/quick-login' });
    return null;
    // #endif
    
    // #ifndef MP-WEIXIN
    // Android/iOS：跳转到phone-login页面
    uni.redirectTo({ url: '/pages/phone-login/phone-login' });
    return null;
    // #endif
   
  } catch (error) {
    console.error(`调用logincommon_new出错：${error.message}`);
    throw new Error(`调用logincommon_new出错：${error.message}`);
  }
};
