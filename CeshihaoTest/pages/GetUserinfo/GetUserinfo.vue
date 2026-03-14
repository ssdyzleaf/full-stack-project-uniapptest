<template>
  <view class="auth-container">
    <text class="title">完善您的个人信息</text>
    
    <!-- 选择头像 -->
    <view class="avatar-wrapper">
      <text class="label">头像：</text>
      <!-- 微信小程序使用 open-type="chooseAvatar" -->
      <!-- #ifdef MP-WEIXIN -->
      <button 
        open-type="chooseAvatar" 
        @chooseavatar="onChooseAvatar" 
        class="avatar-btn"
      >
        <image 
          :src="userInfo.avatarUrl || defaultAvatarUrl" 
          mode="aspectFill" 
          class="avatar-img"
        ></image>
        <text v-if="!userInfo.avatarUrl" class="choose-tip">点击选择头像</text>
      </button>
      <!-- #endif -->
      
      <!-- 其他平台使用通用图片选择 -->
      <!-- #ifndef MP-WEIXIN -->
      <view class="avatar-btn" @click="chooseAvatar">
        <image 
          :src="userInfo.avatarUrl || defaultAvatarUrl" 
          mode="aspectFill" 
          class="avatar-img"
        ></image>
        <text v-if="!userInfo.avatarUrl" class="choose-tip">点击选择头像</text>
      </view>
      <!-- #endif -->
    </view>

    <!-- 昵称输入 -->
    <view class="nickname-wrapper">
      <text class="label">昵称：</text>
      <!-- 微信小程序使用 type="nickname" 自动填充微信昵称 -->
      <!-- #ifdef MP-WEIXIN -->
      <input 
        type="nickname" 
        placeholder="请输入您的昵称（自动填充微信昵称）" 
        @input="onInputNickName" 
        :value="userInfo.nickName" 
        class="nickname-input"
      />
      <!-- #endif -->
      
      <!-- 其他平台使用普通输入框 -->
      <!-- #ifndef MP-WEIXIN -->
      <input 
        type="text" 
        placeholder="请输入您的昵称" 
        v-model="userInfo.nickName" 
        class="nickname-input"
      />
      <!-- #endif -->
    </view>

    <!-- 操作按钮 -->
    <button @click="onConfirm" class="confirm-btn">确认</button>
    <button @click="onCancel" class="cancel-btn" plain>取消</button>
  </view>
</template>

<script>
export default {
  data() {
    return {
      userInfo: {
        avatarUrl: '',
        nickName: '',
      },
      defaultAvatarUrl: 'https://cravatar.cn/wp-content/uploads/sites/9/2021/07/4.png',
      canIUseNicknameComp: false,
      canIUseGetUserProfile: false
    };
  },
  mounted() {
    // 检测微信小程序功能支持情况
    // #ifdef MP-WEIXIN
    this.canIUseNicknameComp = uni.canIUse('input.type.nickname');
    this.canIUseGetUserProfile = uni.canIUse('getUserProfile');
    console.log('canIUseNicknameComp:', this.canIUseNicknameComp);
    console.log('canIUseGetUserProfile:', this.canIUseGetUserProfile);
    
    // 尝试获取用户信息，模拟微信小程序的自动填充功能
    //this.tryGetUserInfo();
    // #endif
    
    // 其他平台尝试获取用户信息
    // #ifndef MP-WEIXIN
   // this.tryGetUserInfo();
    // #endif
  },
  methods: {
    // 尝试获取用户信息
    tryGetUserInfo() {
      // 在uni-app中，获取用户信息需要用户授权
      // 这里模拟微信小程序的自动填充功能
      uni.getSetting({
        success: (res) => {
          if (res.authSetting['scope.userInfo']) {
            // 已经授权，可以获取用户信息
            uni.getUserInfo({
              success: (res) => {
                this.userInfo.avatarUrl = res.userInfo.avatarUrl;
                this.userInfo.nickName = res.userInfo.nickName;
                console.log('自动获取用户信息成功:', res.userInfo);
              },
              fail: (err) => {
                console.error('获取用户信息失败:', err);
              }
            });
          }
        }
      });
    },
    
    // 微信小程序：选择头像
    onChooseAvatar(e) {
      // #ifdef MP-WEIXIN
      const { avatarUrl } = e.detail;
      this.userInfo.avatarUrl = avatarUrl;
      console.log('选中头像：', avatarUrl);
      console.log('userInfo:', this.userInfo);
      // #endif
    },
    
    // 其他平台：选择头像
    chooseAvatar() {
      // #ifndef MP-WEIXIN
      uni.chooseImage({
        count: 1,
        sizeType: ['compressed'],
        sourceType: ['album', 'camera'],
        success: (res) => {
          const tempFilePaths = res.tempFilePaths;
          this.userInfo.avatarUrl = tempFilePaths[0];
          console.log('选中头像：', tempFilePaths[0]);
        },
        fail: (err) => {
          console.error('选择头像失败:', err);
        }
      });
      // #endif
    },
    
    // 微信小程序：输入昵称
    onInputNickName(e) {
      // #ifdef MP-WEIXIN
      const nickName = e.detail.value.trim();
      this.userInfo.nickName = nickName;
      console.log('昵称：' + nickName);
      console.log('userInfo:', this.userInfo);
      // #endif
    },

    // 确认授权：保存信息并返回首页
    onConfirm() {
      const { avatarUrl, nickName } = this.userInfo;

      // 校验：头像和昵称不能为空
      if (!avatarUrl) {
        uni.showToast({ title: '请选择头像', icon: 'none' });
        return;
      }
      // 校验：不能使用默认头像
      if (avatarUrl === this.defaultAvatarUrl) {
        uni.showToast({ title: '请选择头像', icon: 'none' });
        return;
      }
      if (!nickName) {
        uni.showToast({ title: '请填写昵称', icon: 'none' });
        return;
      }

      // 组装用户信息
      const userInfo = {
        avatarUrl, // 头像地址
        nickName,  // 昵称
        updateTime: new Date().getTime() // 缓存更新时间
      };

      // 保存到缓存
      const app = getApp();
      console.log("准备保存用户信息，storageKey:", app.globalData?.userinfoSessionKey);
      console.log("app.globalData:", app.globalData);
      console.log("跳转URL:", app.globalData?.indexpageurl);
      
      uni.setStorage({
        key: app.globalData?.userinfoSessionKey || 'userinfo',
        data: userInfo,
        success: () => {
			console.log("用户信息已经缓存");
			console.log("准备跳转到:", app.globalData?.indexpageurl);
          uni.redirectTo({
            //url: app.globalData?.indexpageurl || '/pages/index/index',
            url: '/pages/quick-login/quick-login',
            success: () => {
              console.log("跳转成功");
              uni.showToast({ title: '授权成功', icon: 'success' });
            },
            fail: (err) => {
              console.error("跳转失败:", err);
              uni.showToast({ title: '跳转失败', icon: 'none' });
            }
          });
        },
        fail: (res) => {
          console.error("保存用户信息失败:", res);
          uni.showModal({
            title: '提示',
            content: '无法保存您的头像昵称等信息！',
            showCancel: false
          });
        }
      });
    },

    // 取消授权：返回首页
    onCancel() {
      const app = getApp();
      uni.redirectTo({
        url: app.globalData.indexpageurl,
        success: () => {
          uni.showToast({ title: '您取消了授权', icon: 'none' });
        }
      });
    }
  }
};
</script>

<style scoped>
.auth-container {
  padding: 40rpx;
  display: flex;
  flex-direction: column;
  align-items: center;
  min-height: 100vh;
}

.title {
  font-size: 36rpx;
  font-weight: bold;
  color: #333;
  margin-bottom: 60rpx;
}

.avatar-wrapper {
  display: flex;
  align-items: center;
  margin-bottom: 40rpx;
  width: 100%;
}

.label {
  font-size: 32rpx;
  color: #666;
  width: 120rpx;
}

.avatar-btn {
  position: relative;
  width: 160rpx;
  height: 160rpx;
  background-color: transparent;
  border: none;
  padding: 0;
}

.avatar-btn::after {
  border: none;
}

.avatar-img {
  width: 100%;
  height: 100%;
  border-radius: 50%;
}

.choose-tip {
  position: absolute;
  bottom: 0;
  left: 0;
  right: 0;
  background-color: rgba(0, 0, 0, 0.5);
  color: #fff;
  font-size: 24rpx;
  text-align: center;
  padding: 10rpx;
  border-radius: 0 0 80rpx 80rpx;
}

.nickname-wrapper {
  display: flex;
  align-items: center;
  margin-bottom: 60rpx;
  width: 100%;
}

.nickname-input {
  flex: 1;
  height: 80rpx;
  border: 1rpx solid #ddd;
  border-radius: 10rpx;
  padding: 0 20rpx;
  font-size: 32rpx;
  /* 模拟微信小程序type="nickname"的样式 */
  -webkit-appearance: none;
  appearance: none;
}

/* 针对微信小程序平台的特殊样式 */
/* #ifdef MP-WEIXIN */
.nickname-input {
  /* 微信小程序中type="nickname"的输入框样式 */
  padding-right: 40rpx;
}
/* #endif */

.confirm-btn {
  width: 100%;
  height: 80rpx;
  font-size: 32rpx;
  margin-bottom: 20rpx;
  background-color: #007AFF;
  color: #fff;
}

.cancel-btn {
  width: 100%;
  height: 80rpx;
  font-size: 32rpx;
  border-color: #007AFF;
  color: #007AFF;
}
</style>