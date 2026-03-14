<template>
  <view class="container">
    <view class="login-content">
      <!-- 顶部返回按钮 -->
      <view class="header">
        <button class="back-btn" @click="goBack">
          <text class="back-icon">←</text>
        </button>
      </view>
      
      <!-- 登录主体 -->
      <view class="login-body">
        <!-- 应用图标和名称 -->
        <view class="app-info">
          <view class="app-icon">
            <image src="https://cravatar.cn/wp-content/uploads/sites/9/2021/07/4.png" mode="aspectFill"></image>
          </view>
          <view class="app-name">叶子日志</view>
        </view>
        
        <!-- 授权说明 -->
        <view class="auth-info">
          <view class="auth-title">该程序将获取以下授权：</view>
          <view class="auth-item">获得您的手机号信息</view>
        </view>
        
        <!-- 手机号快捷登录按钮 -->
        <view class="login-btn-container">
          <button 
            class="login-btn"
            :class="{ 'disabled': !agreementChecked.includes('agree') || isSubmitting }"
            :disabled="isSubmitting"
            :open-type="agreementChecked.includes('agree') ? 'getPhoneNumber' : ''"
            @getphonenumber="getPhoneNumber"
            @click="handleLoginClick"
          >
            {{ isSubmitting ? '登录中...' : '手机号快捷登录/注册' }} 
          </button>
        </view>
        
        <!-- 暂不登录按钮 -->
        <view class="skip-btn-container">
          <button class="skip-btn" @click="skipLogin">
            暂不登录
          </button>
        </view>
        
        <!-- 协议勾选 -->
        <view class="agreement">
          <checkbox-group @change="agreementChange">
            <label class="checkbox-label">
              <checkbox value="agree" :checked="agreementChecked.includes('agree')" />
              <text>我已阅读并同意</text>
              <text class="agreement-link" @click="showAgreement">《用户服务协议》</text>
              <text>和</text>
              <text class="agreement-link" @click="showPrivacy">《隐私协议》</text>
            </label>
          </checkbox-group>
        </view>
        
        <!-- 手机验证码登录链接 -->
        <view class="sms-login">
          <text class="sms-login-link" @click="gotoSmsLogin">使用手机验证码登录</text>
        </view>
      </view>
    </view>
    

  </view>
</template>

<script>
import request from '../../utils/requestcommon';

export default {
  data() {
    return {
      // 协议勾选状态
      agreementChecked: [],
      isSubmitting: false,
      // 用户信息
      userInfo: null
    };
  },
  onLoad() {
    // 读取缓存的用户信息
    this.loadCachedUserInfo();
  },
  methods: {
    /**
     * 返回上一页
     */
    goBack() {
      uni.redirectTo({url:'/pages/index/index'});
    },
    
    /**
     * 暂不登录
     */
    skipLogin() {
      uni.redirectTo({ url: '/pages/index/index' });
    },
    
    /**
     * 显示用户服务协议
     */
    showAgreement() {
      uni.showModal({
        title: '用户服务协议',
        content: '这里是用户服务协议内容...',
        showCancel: false
      });
    },
    
    /**
     * 显示隐私协议
     */
    showPrivacy() {
      uni.showModal({
        title: '隐私协议',
        content: '这里是隐私协议内容...',
        showCancel: false
      });
    },
    
    /**
     * 跳转到手机验证码登录
     */
    gotoSmsLogin() {
      uni.navigateTo({ url: '/pages/phone-login/phone-login' });
    },
    
    /**
     * 处理登录按钮点击
     */
    handleLoginClick() {
      if (!this.agreementChecked.includes('agree')) {
        uni.showToast({ title: '请先阅读并同意相关协议', icon: 'none' });
        return false;
      }
    },

    /**
     * 读取缓存的用户信息
     */
    loadCachedUserInfo() {
      try {
        const app = getApp();
        const userInfoKey = app.globalData.userinfoSessionKey;
        const userInfoRes = uni.getStorageSync(userInfoKey);
        if (userInfoRes) {
          this.userInfo = userInfoRes;
          console.log('读取到缓存的用户信息:', this.userInfo);
        } else {
          console.log('未读取到缓存的用户信息');
          this.userInfo = null;
        }
      } catch (error) {
        console.error('读取用户信息缓存失败:', error);
        this.userInfo = null;
      }
    },

    /**
     * 协议勾选变化
     */
    agreementChange(e) {
      this.agreementChecked = e.detail.value;
    },
    
    /**
     * 微信手机号授权回调
     * @param {Object} e - 授权事件对象
     */
    async getPhoneNumber(e) {
      console.log('getPhoneNumber 被调用');
      console.log('agreementChecked:', this.agreementChecked);
      
      // 检查是否同意协议
      if (!this.agreementChecked.includes('agree')) {
        console.log('用户未勾选协议');
        uni.showToast({ title: '请先阅读并同意相关协议', icon: 'none' });
        return;
      }
      
      console.log('用户已勾选协议');
      
      // 检查用户是否授权
      if (!e.detail.code) {
        console.log('用户拒绝授权手机号');
        uni.showToast({ title: '您已拒绝授权手机号', icon: 'none' });
        return;
      }
      
      console.log('用户已授权手机号，code:', e.detail.code);
      
      this.isSubmitting = true;
      
      try {
        const app = getApp();
        
        // 构建请求参数，使用缓存的用户信息（如果有）
        const requestData = {
          avatarUrl: this.userInfo?.avatarUrl || '',
          nickName: this.userInfo?.nickName || '',
          code: e.detail.code // 微信手机号授权code
        };
        
        // 调用后端登录接口
        const url = `${app.globalData.httpsdomain}/xiaochengxu/login.aspx/LoginForGetPhoneNumber`;
        const res = await request(url, requestData, {
          loadingText: '登录中...'
        });
        
        console.log('手机号登录返回信息:', res);
        
        if (!res.success) {
          uni.showToast({ title: `登录失败: ${res.message}`, icon: 'none' });
          return;
        }
        
        // 登录成功，保存用户信息
        const storageKey = app.globalData.userStorageSessionKey;
        const userData = {
          token: res.token || '',
          openid: res.openid,
          userid: res.userid,
          phone: res.phone,// 后端返回的手机号
          userinfo: {
            nickName: this.userInfo?.nickName || '',
            avatarUrl: this.userInfo?.avatarUrl || ''
            
          }
        };
        
        // 保存用户信息到缓存
        await uni.setStorage({ key: storageKey, data: userData });
        
        // 登录成功提示
        uni.showToast({ title: '登录成功', icon: 'success' });
        
        // 跳转到首页
        setTimeout(() => {
          uni.redirectTo({ url: '/pages/index/index' });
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
  min-height: 100vh;
  background-color: #fff;
}

.login-content {
  padding: 40rpx 30rpx;
}

.header {
  margin-bottom: 60rpx;
}

.back-btn {
  background-color: transparent;
  border: none;
  padding: 0;
}

.back-icon {
  font-size: 36rpx;
  color: #333;
}

.login-body {
  display: flex;
  flex-direction: column;
  align-items: center;
}

.app-info {
  display: flex;
  flex-direction: column;
  align-items: center;
  margin-bottom: 80rpx;
}

.app-icon {
  width: 160rpx;
  height: 160rpx;
  border-radius: 30rpx;
  overflow: hidden;
  margin-bottom: 30rpx;
  background-color: #f5f5f5;
}

.app-icon image {
  width: 100%;
  height: 100%;
}

.app-name {
  font-size: 32rpx;
  font-weight: bold;
  color: #333;
}

.auth-info {
  width: 100%;
  margin-bottom: 60rpx;
}

.auth-title {
  font-size: 28rpx;
  color: #666;
  margin-bottom: 20rpx;
  text-align: center;
}

.auth-item {
  font-size: 24rpx;
  color: #999;
  text-align: center;
}

.login-btn-container {
  width: 100%;
  margin-bottom: 30rpx;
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

.login-btn.disabled {
  background-color: #c0c4cc;
  color: #fff;
}

.hidden-button {
  display: none;
}

.skip-btn-container {
  width: 100%;
  margin-bottom: 40rpx;
}

.skip-btn {
  width: 100%;
  height: 90rpx;
  line-height: 90rpx;
  font-size: 32rpx;
  color: #333;
  background-color: #fff;
  border: 2rpx solid #e5e5e5;
  border-radius: 15rpx;
}

.agreement {
  width: 100%;
  margin-bottom: 30rpx;
}

.checkbox-label {
  display: flex;
  align-items: center;
  font-size: 24rpx;
  color: #666;
  flex-wrap: wrap;
}

.checkbox-label checkbox {
  margin-right: 10rpx;
  transform: scale(0.8);
}

.agreement-link {
  color: #1989fa;
  margin: 0 5rpx;
}

.sms-login {
  text-align: center;
}

.sms-login-link {
  font-size: 24rpx;
  color: #1989fa;
}


</style>