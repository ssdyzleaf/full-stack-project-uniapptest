// web-ajax.js - 基于jQuery的Web网站AJAX请求工具

/**
 * 获取通用请求头
 * @param {object} customHeaders - 自定义请求头（会覆盖默认值）
 * @returns {object} 合并后的请求头
 */
function getRequestHeader(customHeaders = {}) {
  // 从localStorage获取登录信息（替代微信小程序的wx.getStorageSync）
  const userStorageSessionKey = "openid"; // 与微信小程序保持一致的键名
  const loginData = JSON.parse(localStorage.getItem(userStorageSessionKey)) || {};
  
  // 基础请求头
  const baseHeaders = {
    'Content-Type': 'application/json; charset=utf-8',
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
}

/**
 * 通用网络请求工具
 * @param {string} url 接口路径
 * @param {object} data 请求参数
 * @param {object} options 配置项（支持method/header/showLoading等）
 * @returns {Promise} 响应数据Promise
 */
function webrequest(url, data, options = {}) {
    //console.log("调用webrequest");
    //console.log(url);
    //console.log(data);
  // 默认配置
  const defaultOptions = {
    method: 'POST',
    // 使用统一的请求头工具
    headers: getRequestHeader(options.headers),
    showLoading: true,
    loadingText: '努力加载中....'
  };

  // 深层合并配置（优先自定义配置，保留默认值）
  const config = {
    ...defaultOptions,
    ...options,
    headers: { ...defaultOptions.headers, ...options.headers } // header深层合并
  };

  // 显示加载提示
  if (config.showLoading) {
    // 创建或更新loading元素
    let loadingEl = document.getElementById('ajax-loading');
    if (!loadingEl) {
      loadingEl = document.createElement('div');
      loadingEl.id = 'ajax-loading';
      loadingEl.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        background-color: rgba(0, 0, 0, 0.5);
        display: flex;
        justify-content: center;
        align-items: center;
        z-index: 9999;
        color: white;
        font-size: 16px;
      `;
      document.body.appendChild(loadingEl);
    }
    loadingEl.textContent = config.loadingText;
    loadingEl.style.display = 'flex';
  }

    return new Promise((resolve, reject) => {
        //console.log("request请求：传入的数据");
        //console.log(JSON.stringify(data));
    // 使用jQuery的$.ajax替代微信小程序的wx.request
    $.ajax({
      url: url,
      data: JSON.stringify(data), // 手动序列化数据（jQuery不会自动序列化JSON）
      method: config.method,
      headers: config.headers,
      contentType: config.headers['Content-Type'] || 'application/json; charset=utf-8', // 同时设置contentType参数
      dataType: 'json',
      //jsonp: false, // 明确禁用JSONP，防止英文问号开头的内容被误识别为JSONP请求
      success: (res) => {
          // 解析业务数据（兼容原始响应/业务层数据）
          //console.log("ajax成功返回数据：");
          //console.log(res);
        resolve(res);
      },
      error: (jqXHR, textStatus, errorThrown) => {
        // 错误处理
        console.error('请求失败error:', jqXHR, textStatus, errorThrown);
      //  alert(`请求错误: ${textStatus} - ${errorThrown}`);
        reject(new Error(`请求失败: ${textStatus} - ${errorThrown}`));
      },
      complete: () => {
        // 关闭加载提示
        if (config.showLoading) {
          const loadingEl = document.getElementById('ajax-loading');
          if (loadingEl) {
            loadingEl.style.display = 'none';
          }
        }
      }
    });
  });
}

/**
 * 登录逻辑处理工具（Web版）
 * @param {object} loginOptions 登录配置（可选，如请求头/加载提示等）
 * @returns {Promise} 用户信息Promise
 */
async function login(loginOptions = {}) {
  const httpsdomain = "http://localhost:5180"; // 登录接口域名
  const userStorageSessionKey = "openid";
  const userInfoKey = "userinfo";

  // 登录核心逻辑
  const doLogin = async (userInfo) => {
    // 调用登录接口
    const url = `${httpsdomain}/xiaochengxu/login`;
    // 构建请求参数，确保userinfo是字符串格式（服务器端需要）
    const requestData = {
      code: "web-login-code", // Web环境下可以使用固定值或其他方式获取
      userinfo: JSON.stringify(userInfo)
    };
    // 使用封装的webrequest工具函数
    const fetchRes = await webrequest(url, requestData, {
      ...loginOptions,
      method: 'POST',
      headers: {
        'Content-Type': 'application/json; charset=utf-8'
      },
      showLoading: true,
      loadingText: '登录中...'
    });

    if (!fetchRes.success) {
      alert(`登录失败: ${fetchRes.message}`);
      throw new Error(`登录失败: ${fetchRes.message}`);
    }

    // 组装用户信息
    const userData = {
      token: fetchRes.resultjson?.token || '',
      openid: fetchRes.resultjson.openid,
      userid: fetchRes.resultjson.userid,
      userinfo: {
        nickName: userInfo.nickName,
        avatarUrl: userInfo.avatarUrl,
        gender: userInfo.gender
      }
    };

    // 保存用户信息到localStorage（替代微信小程序的wx.setStorage）
    localStorage.setItem(userStorageSessionKey, JSON.stringify(userData));
    return userData;
  };

  // 第一步：尝试获取缓存的登录信息
  const cachedLoginData = JSON.parse(localStorage.getItem(userStorageSessionKey));

  // 第二步：缓存登录信息有效则直接返回
  if (cachedLoginData?.openid && cachedLoginData?.token) {
    return cachedLoginData;
  }

  // 第三步：缓存登录信息无效，先清除无效缓存
  if (cachedLoginData) {
    localStorage.removeItem(userStorageSessionKey);
    console.log('缓存登录信息失效，已清除');
  }

  // 第四步：获取用户授权信息（Web环境下需要自行实现）
  let userInfo;
  try {
    userInfo = JSON.parse(localStorage.getItem(userInfoKey));
    if (!userInfo) {
      // 模拟获取用户信息（实际Web环境需要根据具体情况实现）
      userInfo = {
        nickName: "Web用户",
        avatarUrl: "https://example.com/avatar.png",
        gender: 0
      };
      localStorage.setItem(userInfoKey, JSON.stringify(userInfo));
    }
  } catch (authErr) {
    // 仅当获取不到用户授权信息时，给出提示
    alert('需要用户授权');
    throw new Error('需要用户授权');
  }

  // 第五步：有用户授权信息，执行登录逻辑
  return await doLogin(userInfo);
}

// 导出函数（如果使用模块化环境）
// export { getRequestHeader, request, login };

// 如果不使用模块化环境，可以将函数挂载到window对象上
// window.getRequestHeader = getRequestHeader;
// window.request = request;
// window.login = login;