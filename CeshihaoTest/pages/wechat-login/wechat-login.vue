<template>
  <view class="container">
    <view class="login-card">
      <view class="title">微信登录</view>
      
      <view class="wechat-login-btn">
        <button 
          class="login-btn" 
          @click="wechatLogin"
          :disabled="isSubmitting"
        >
          <text>{{ isSubmitting ? '登录中...' : '微信一键登录' }}</text>
        </button>
      </view>
      
      <view class="tips">
        <text>点击按钮将使用微信账号登录</text>
      </view>
    </view>
  </view>
</template>

<script>
import request from '../../utils/requestcommon';

export default {
  data() {
    return {
      isSubmitting: false
    };
  },
  methods: {
    /**
     * 微信登录方法
     * 流程：
     * 1. 调用uni.login()获取微信登录凭证code
     * 2. 将code发送到后端接口
     * 3. 后端使用code调用微信官方接口获取openid
     * 4. 后端生成token并返回用户信息
     * 5. 前端保存用户信息到缓存
     * 6. 登录成功后跳转到首页
     */
    async wechatLogin() {
      this.isSubmitting = true;
      
      try {
        // 第一步：调用uni.login()获取微信登录凭证code
        console.log('开始微信登录，获取code...');
        const loginRes = await uni.login({
          provider: 'weixin' // 指定使用微信登录
        });
        
        if (loginRes.errMsg !== 'login:ok') {
          uni.showToast({ title: '获取微信登录凭证失败', icon: 'none' });
          return;
        }
        
        const code = loginRes.code;
        console.log('获取微信登录凭证成功，code:', code);
        
        // 第二步：获取用户信息（可选，根据需要）
        console.log('获取用户信息...');
        const userInfoRes = await uni.getUserInfo({
          provider: 'weixin'
        });
        
        if (userInfoRes.errMsg !== 'getUserInfo:ok') {
          uni.showToast({ title: '获取用户信息失败', icon: 'none' });
          return;
        }
        
        const userInfo = userInfoRes.userInfo;
        console.log('获取用户信息成功:', userInfo);
        
        // 第三步：调用后端登录接口
        console.log('调用后端登录接口...');
        const app = getApp();
        const storageKey = app.globalData.userStorageSessionKey;
        
        // 构建请求参数
        const requestData = {
          code: code,
          userinfo: userInfo
        };
        
        // 调用后端登录接口
        const url = `${app.globalData.httpsdomain}/xiaochengxu/login.aspx/Login`;
        const res = await request(url, requestData, {
          loadingText: '登录中...'
        });
        
        console.log('后端登录接口返回信息:', res);
        
        if (!res.success) {
          uni.showToast({ title: `登录失败: ${res.message}`, icon: 'none' });
          return;
        }
        
        // 第四步：组装用户信息
        console.log('组装用户信息...');
        const userData = {
          token: res.token || '',
          openid: res.openid,
          userid: res.userid,
          userinfo: {
            nickName: userInfo.nickName,
            avatarUrl: userInfo.avatarUrl,
            gender: userInfo.gender
          }
        };
        
        // 第五步：保存用户信息到缓存
        console.log('保存用户信息到缓存...');
        await uni.setStorage({ key: storageKey, data: userData });
        console.log('用户信息已缓存');
        
        // 第六步：登录成功，跳转到首页
        uni.showToast({ title: '登录成功', icon: 'success' });
        setTimeout(() => {
          uni.switchTab({ url: '/pages/index/index' });
        }, 1000);
        
      } catch (error) {
        console.error('登录失败:', error);
        uni.showToast({ title: '登录失败，请重试', icon: 'none' });
      } finally {
        this.isSubmitting = false;
      }
    }
  }
};
</script>

<style scoped>
.container {
  flex: 1;
  background-color: #f5f5f5;
  padding: 40rpx 30rpx;
  display: flex;
  justify-content: center;
  align-items: center;
  min-height: 100vh;
}

.login-card {
  background-color: #fff;
  border-radius: 20rpx;
  padding: 60rpx 40rpx;
  width: 100%;
  max-width: 600rpx;
  box-shadow: 0 4rpx 20rpx rgba(0, 0, 0, 0.1);
  display: flex;
  flex-direction: column;
  align-items: center;
}

.title {
  font-size: 36rpx;
  font-weight: bold;
  text-align: center;
  margin-bottom: 60rpx;
  color: #333;
}

.wechat-login-btn {
  width: 100%;
  margin-bottom: 40rpx;
}

.login-btn {
  width: 100%;
  height: 90rpx;
  line-height: 90rpx;
  font-size: 32rpx;
  color: #fff;
  background-color: #07C160;
  border-radius: 15rpx;
}

.tips {
  text-align: center;
  color: #999;
  font-size: 24rpx;
}
</style>