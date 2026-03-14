<template>
  <view class="container">
    <view class="info-content">
      <text class="info-text">{{ infoMessage }}</text>
    </view>
    <view class="btn-area">
      <button class="btn" type="primary" @click="goToHome">返回首页</button>
    </view>
  </view>
</template>

<script>
export default {
  data() {
    return {
      infoMessage: ''
    }
  },
  onLoad(options) {
    // 接收传递过来的参数
    if (options.message) {
      this.infoMessage = options.message
    } else {
      this.infoMessage = '暂无提示信息'
    }
  },
  methods: {
    goToHome() {
      const app = getApp()
      uni.redirectTo({
        url: app.globalData.indexpageurl
      })
    }
  }
}
</script>

<style>
.container {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  min-height: 100vh;
  padding: 40rpx;
}

.info-content {
  width: 100%;
  max-width: 600rpx;
  padding: 60rpx;
  background-color: #f5f5f5;
  border-radius: 20rpx;
  margin-bottom: 80rpx;
  text-align: center;
}

.info-text {
  font-size: 32rpx;
  color: #333;
  line-height: 1.5;
}

.btn-area {
  width: 100%;
  max-width: 600rpx;
}

.btn {
  width: 100%;
  height: 80rpx;
  font-size: 32rpx;
}
</style>