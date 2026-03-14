// utils/logincommon.js
import request from './requestcommon';

/**
 * 登录逻辑处理工具
 * @param {object} loginOptions 登录配置（可选，如请求头/加载提示等）
 * @returns {Promise} 用户信息Promise
 */
export default async (loginOptions = {}) => {
  try {
    const app = getApp();
    const storageKey = app.globalData.userStorageSessionKey;
    const userInfoKey = app.globalData.userinfoSessionKey;
    
    // 登录核心逻辑
    const doLogin = async (userInfo) => {
      // 构建请求参数
      let requestData = {
        userinfo: userInfo
      };
      
      // #ifdef MP-WEIXIN
      // 微信小程序：获取登录凭证code
      let loginRes;
      try {
        loginRes = await uni.login();
      } catch (loginErr) {
        throw new Error('获取登录凭证失败: ' + loginErr.errMsg);
      }
      const code = loginRes.code;
      requestData.code = code;
	  console.log("检测到是小程序运行，组织小程序登录传递的参数：");
	  console.log(requestData);
      // #endif
      
      // #ifndef MP-WEIXIN
      // Android/iOS：使用设备标识作为替代
      const platformInfo = uni.getSystemInfoSync();
      requestData.platform = platformInfo.platform || 'unknown';
      // 使用设备唯一标识或生成一个临时标识
      let deviceId = uni.getStorageSync('deviceId');
      if (!deviceId) {
        // 生成一个简单的设备标识
        deviceId = 'device_' + Date.now() + '_' + Math.random().toString(36).substr(2, 9);
        uni.setStorageSync('deviceId', deviceId);
      }
      requestData.deviceId = deviceId;
	  console.log("检测到是andorid运行，组织android登录传递的参数：");
	  console.log(requestData);
      // #endif
      
      // 调用登录接口
      const url = `${app.globalData.httpsdomain}/xiaochengxu/login.aspx/Login`; 
      // 使用封装的request工具函数
      console.log("登录请求的数据");
      console.log(requestData);
      try {
        const fetchRes = await request(url, requestData, {
          ...loginOptions,
          loadingText: '登录中...'
        });
        
        console.log("调用登录接口返回信息：")
        console.log(fetchRes);
        if (!fetchRes.success) {
			console.log(`fetchRes.success 返回结果为false,返回信息：${fetchRes.message}`);
          // 跳转到信息页面显示错误信息
          uni.redirectTo({
            url: `/pages/info/info?message=登录失败: ${fetchRes.message}`
          }); 
          // 不再抛出异常，而是返回一个标记值
         // return { loginFailed: true };
		 return ;
        }
        // 组装用户信息
        const userData = {
          token: fetchRes.token || '',
          openid: fetchRes.openid,
          userid: fetchRes.userid,
          userinfo: {
            nickName: userInfo.nickName,
            avatarUrl: userInfo.avatarUrl,
            gender: userInfo.gender
          }
        };
        
        // 保存用户信息到缓存
        await uni.setStorage({ key: storageKey, data: userData });
        return userData;
      } catch (error1) {
        throw new Error(`登录请求失败: ${error1.message}`);
      }
    };
 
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
    // 微信小程序：获取用户授权信息
    let userInfo;
    try {
      const storageRes = await uni.getStorage({ key: userInfoKey });
      userInfo = storageRes.data;
    } catch (authErr) {
      // 仅当获取不到用户授权信息时，才跳转授权页
      uni.redirectTo({ url: '/pages/GetUserinfo/GetUserinfo' });
      return null;
    }

    // 第五步：有用户授权信息，执行登录逻辑
    const loginResult = await doLogin(userInfo);
    // #endif
    
    // #ifndef MP-WEIXIN
    // Android/iOS：直接跳转到手机号登录页
    uni.redirectTo({ url: '/pages/phone-login/phone-login' });
    return null;
    // #endif
   
    return loginResult;
  } catch (error) {
    console.error(`调用logincommon出错：${error.message}`);
    throw new Error(`调用logincommon出错：${error.message}`);
  }
};