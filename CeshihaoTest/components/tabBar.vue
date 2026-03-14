<template>
  <!-- 占位元素：与导航栏等高，用于填充页面底部空间 -->
  <view class="tab-bar-placeholder"></view>
  
  <!-- 底部导航栏 -->
  <view class="tab-bar">
    <view class="tab-item" @click="navToHome">
      <text class="tab-text" :class="{ active: active === 'home' }">首页</text>
    </view>
    <view class="tab-item" @click="navToNews">
      <text class="tab-text" :class="{ active: active === 'news' }">新闻</text>
    </view>
   
    <view class="tab-item" @click="navToMine">
      <text class="tab-text" :class="{ active: active === 'mine' }">我的日志</text>
    </view>
  </view>
</template>

<script>
export default {
  props: {
    active: {
      type: String,
      default: 'home' // 默认激活首页
    }
  },
  methods: {
    // 供页面调用的方法：设置激活态
    setActive(activeKey) {
      this.active = activeKey; // 接收页面传的key，更新选中态
    },
    // 跳转首页
    navToHome() {
      // 避免重复跳转（当前已是首页则不操作）
      if (this.active === 'home') return;
      uni.redirectTo({ url: '/pages/index/index' });
    },
    // 跳转新闻
    navToNews() {
      if (this.active === 'news') return;
      uni.redirectTo({ url: '/pages/news-list/news-list' });
    },
    
    // 跳转我的
    navToMine() {
      if (this.active === 'mine') return;
      uni.redirectTo({ url: '/pages/mine/mine' });
    }
  }
};
</script>

<style scoped>
.tab-bar-placeholder {
  height: 100rpx;
}

.tab-bar {
  position: fixed;
  bottom: 0;
  left: 0;
  right: 0;
  height: 100rpx;
  background-color: #fff;
  display: flex;
  justify-content: space-around;
  align-items: center;
  box-shadow: 0 -2rpx 10rpx rgba(0, 0, 0, 0.1);
  z-index: 999;
}

.tab-item {
  flex: 1;
  display: flex;
  justify-content: center;
  align-items: center;
  height: 100%;
}

.tab-text {
  font-size: 28rpx;
  color: #666;
  padding: 10rpx 0;
}

.tab-text.active {
  color: #007AFF;
  font-weight: bold;
  border-bottom: 4rpx solid #007AFF;
}
</style>