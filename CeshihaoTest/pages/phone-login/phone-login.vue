<template>
  <view class="container">
    <view class="login-card">
      <view class="title">手机号登录</view>
      
      <view class="form-item">
        <text class="label">手机号</text>
        <input 
          class="input" 
          type="number" 
          v-model="phone" 
          placeholder="请输入手机号"
          maxlength="11"
		  
        />
      </view>
      
      <view class="form-item">
        <text class="label">验证码</text>
        <view class="code-input">
          <input 
            class="input code" 
            type="number" 
            v-model="code" 
            placeholder="请输入验证码"
            maxlength="6"
			
          />
          <button 
            class="code-btn" 
            @click="sendCode"
            :disabled="countdown > 0"
          >
            {{ countdown > 0 ? `${countdown}秒后重发` : '获取验证码' }}
          </button>
        </view>
      </view>
      
      <view class="btn-group">
        <button 
          class="login-btn" 
          @click="login"
          :disabled="isSubmitting"
        >
          {{ isSubmitting ? '登录中...' : '登录' }}
        </button>
        <button 
          class="cancel-btn" 
          @click="cancel"
        >
          取消
        </button>
      </view>
    </view>
  </view>
</template>

<script>
import request from '../../utils/requestcommon';

export default {
  data() {
    return {
      phone: '13465718872',
      code: '541269',
      countdown: 0,
      isSubmitting: false
    };
  },
  methods: {
    // 发送验证码
    sendCode() {
      if (!this.phone) {
        uni.showToast({ title: '请输入手机号', icon: 'none' });
        return;
      }
      
      if (!/^1[3-9]\d{9}$/.test(this.phone)) {
        uni.showToast({ title: '请输入正确的手机号', icon: 'none' });
        return;
      }
      
      // 模拟发送验证码
      uni.showToast({ title: '验证码已发送', icon: 'success' });
      
      // 开始倒计时
      this.countdown = 60;
      const timer = setInterval(() => {
        this.countdown--;
        if (this.countdown <= 0) {
          clearInterval(timer);
        }
      }, 1000);
    },
    
    // 表单验证
    validateForm() {
      if (!this.phone) {
        uni.showToast({ title: '请输入手机号', icon: 'none' });
        return false;
      }
      
      if (!/^1[3-9]\d{9}$/.test(this.phone)) {
        uni.showToast({ title: '请输入正确的手机号', icon: 'none' });
        return false;
      }
      
      if (!this.code) {
        uni.showToast({ title: '请输入验证码', icon: 'none' });
        return false;
      }
      
      if (this.code.length !== 6) {
        uni.showToast({ title: '请输入6位验证码', icon: 'none' });
        return false;
      }
      
      return true;
    },
    
    // 登录
    async login() {
      if (!this.validateForm()) {
        return;
      }
      
      this.isSubmitting = true;
      
      try {
        const app = getApp();
        const storageKey = app.globalData.userStorageSessionKey;
        
        // 构建请求参数
        const requestData = {
          phone: this.phone,
          code: this.code
        };
        
        // 调用后端GetUserByPhone接口
        const url = `${app.globalData.httpsdomain}/xiaochengxu/login.aspx/GetUserByPhone`;
        const res = await request(url, requestData, {
          loadingText: '登录中...'
        });
        
        console.log('手机号登录返回信息：');
        console.log(res);
        
        if (!res.success) {
          uni.showToast({ title: `登录失败: ${res.message}`, icon: 'none' });
          return;
        }
        
        // 组装用户信息
        const userData = {
          token: res.token || '',
          openid: res.openid,
          userid: res.userid,
          userinfo: {
            nickName: res.nickName || '用户',
            avatarUrl: res.avatarUrl || '',
            gender: res.gender || 0,
            phone: this.phone 
          }
        };
        
        // 保存用户信息到缓存
        await uni.setStorage({ key: storageKey, data: userData });
        console.log('用户信息已缓存');
        
        // 登录成功，跳转到首页
        uni.showToast({ title: '登录成功', icon: 'success' });
        setTimeout(() => {
          uni.redirectTo({ url: app.globalData.indexpageurl });
        }, 1000);
        
      } catch (error) {
        console.error('登录失败:', error);
        uni.showToast({ title: '登录失败，请重试', icon: 'none' });
      } finally {
        this.isSubmitting = false;
      }
    },
    
    // 取消，返回首页
    cancel() {
      uni.redirectTo({ url: '/pages/index/index' });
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
  padding: 40rpx;
  width: 100%;
  max-width: 600rpx;
  box-shadow: 0 4rpx 20rpx rgba(0, 0, 0, 0.1);
}

.title {
  font-size: 32rpx;
  font-weight: bold;
  text-align: center;
  margin-bottom: 40rpx;
  color: #333;
}

.form-item {
  margin-bottom: 30rpx;
}

.label {
  display: block;
  font-size: 28rpx;
  color: #666;
  margin-bottom: 10rpx;
}

.input {
  width: 100%;
  height: 80rpx;
  border: 2rpx solid #e5e5e5;
  border-radius: 10rpx;
  padding: 0 20rpx;
  font-size: 28rpx;
  color: #333;
}

.code-input {
  display: flex;
  align-items: center;
}

.code {
  flex: 1;
  margin-right: 20rpx;
}

.code-btn {
  width: 200rpx;
  height: 80rpx;
  line-height: 80rpx;
  font-size: 24rpx;
  color: #1989fa;
  border: 2rpx solid #1989fa;
  border-radius: 10rpx;
  background-color: #fff;
}

.code-btn:disabled {
  color: #c0c4cc;
  border-color: #c0c4cc;
}

.btn-group {
  margin-top: 50rpx;
}

.login-btn {
  width: 100%;
  height: 80rpx;
  line-height: 80rpx;
  font-size: 30rpx;
  color: #fff;
  background-color: #1989fa;
  border-radius: 10rpx;
  margin-bottom: 20rpx;
}

.cancel-btn {
  width: 100%;
  height: 80rpx;
  line-height: 80rpx;
  font-size: 30rpx;
  color: #666;
  background-color: #f5f5f5;
  border-radius: 10rpx;
}
</style>