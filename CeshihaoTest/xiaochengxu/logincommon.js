// utils/logincommon.js
const request = require('./requestcommon');

/**
 * 登录逻辑处理工具
 * @param {object} loginOptions 登录配置（可选，如请求头/加载提示等）
 * @returns {Promise} 用户信息Promise
 */
module.exports = async (loginOptions = {}) => {
  const app = getApp();
  const storageKey = app.globalData.userStorageSessionKey;
  const userInfoKey = app.globalData.userinfoSessionKey;

  // 登录核心逻辑
  const doLogin = async (userInfo) => {
    // 获取微信登录凭证
    const { code } = await wx.login();
    
    // 调用登录接口
    const url = `${app.globalData.httpsdomain}/xiaochengxu/login.aspx/Login`; 
    //const url = `${app.globalData.httpsdomain}/xiaochengxu/login.aspx/LoginWithParam`; 
    //const url = `${app.globalData.httpsdomain}/xiaochengxu/LoginApi.ashx`;
    // 构建请求参数，确保userinfo是字符串格式（服务器端需要）
    const requestData = {
      code: code,
     // userinfo: JSON.stringify(userInfo)
     userinfo: userInfo
    };
    // 使用封装的request工具函数
    console.log("登录请求的数据");
    console.log(requestData);
    const fetchRes = await request(url, requestData, {
      ...loginOptions,
      // method: 'POST',
      // header: {
      //   'content-type': 'application/json; charset=utf-8'
      // },
      loadingText: '登录中...'
    });

    if (!fetchRes.success) {
      // wx.redirectTo({
      //   url: `/pages/commonpage_tishi/commonpage_tishi?message=登录失败，请联系管理员,${fetchRes.message}`
      // });
      throw new Error(`登录失败: ${fetchRes.message}`);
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
    await wx.setStorage({ key: storageKey, data: userData });
    return userData;
  };

  // 第一步：尝试获取缓存的登录信息
  let cachedLoginData;
  try {
    const { data } = await wx.getStorage({ key: storageKey });
    cachedLoginData = data;
  } catch (err) {
    // 缓存登录信息不存在，不处理，继续下一步
    console.log('未获取到缓存的登录信息，准备重新登录');
  }

  // 第二步：缓存登录信息有效则直接返回
  if (cachedLoginData?.openid && cachedLoginData?.token) {
    return cachedLoginData;
  }

  // 第三步：缓存登录信息无效，先清除无效缓存
  if (cachedLoginData) {
    await wx.removeStorage({ key: storageKey });
    console.log('缓存登录信息失效，已清除');
  }

  // 第四步：获取用户授权信息（这一步才是跳转授权页的唯一条件）
  let userInfo;
  try {
    const { data } = await wx.getStorage({ key: userInfoKey });
    userInfo = data;
  } catch (authErr) {
    // 仅当获取不到用户授权信息时，才跳转授权页
    wx.redirectTo({ url: '/pages/GetUserinfo/GetUserinfo' });
   // throw new Error('需要用户授权');
   return;
  }

  // 第五步：有用户授权信息，执行登录逻辑
  return await doLogin(userInfo);
};
