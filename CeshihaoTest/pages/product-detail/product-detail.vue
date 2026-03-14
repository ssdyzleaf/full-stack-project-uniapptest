<template>
  <view class="product-detail-container">
    <!-- 产品图片 -->
    <swiper class="product-images" indicator-dots="true" autoplay="false">
      <swiper-item v-for="(image, index) in productImages" :key="index">
        <image :src="image" mode="aspectFill"></image>
      </swiper-item>
    </swiper>

    <!-- 产品信息 -->
    <view class="product-info">
      <view class="product-name">{{ product.name }}</view>
      <view class="product-price">¥{{ product.price.toFixed(2) }}</view>
      <view class="product-stock">库存: {{ product.remaining_stock }} | 已售: {{ product.sold_count }}</view>
      <view class="product-category">分类: {{ product.category_name }}</view>
      <view class="product-date">上架日期: {{ formatDate(product.上架日期) }}</view>
    </view>

    <!-- 产品描述 -->
    <view class="product-description">
      <view class="section-title">产品描述</view>
      <view class="description-content">{{ product.description || '暂无描述' }}</view>
    </view>

    <!-- 底部操作栏 -->
    <view class="bottom-bar">
      <view class="cart-btn" @click="goToCart">
        <text class="icon">🛒</text>
        <text class="text">购物车</text>
      </view>
      <view class="buy-btn" @click="buyNow">立即购买</view>
      <view class="add-cart-btn" @click="addToCart">加入购物车</view>
    </view>
  </view>
</template>

<script>
import request from '../../utils/requestcommon';

export default {
  data() {
    return {
      product: {}, // 产品信息
      productImages: [
        'https://via.placeholder.com/400',
        'https://via.placeholder.com/400',
        'https://via.placeholder.com/400'
      ], // 产品图片
      quantity: 1 // 购买数量
    };
  },
  onLoad(options) {
    if (options.id) {
      this.getProductDetail(options.id);
    }
  },
  methods: {
    // 获取产品详情
    async getProductDetail(productId) {
      try {
        const app = getApp();
        const url = `${app.globalData.httpsdomain}/api/product-api.aspx/GetProductDetail`;
        const res = await request(url, { productId });
        if (res.success) {
          this.product = res.product;
        } else {
          uni.showToast({ title: res.message, icon: 'none' });
          setTimeout(() => {
            uni.navigateBack();
          }, 1000);
        }
      } catch (error) {
        console.error('获取产品详情失败:', error);
        uni.showToast({ title: '获取产品详情失败', icon: 'none' });
      }
    },
    
    // 格式化日期
    formatDate(date) {
      if (!date) return '';
      const d = new Date(date);
      return `${d.getFullYear()}-${(d.getMonth() + 1).toString().padStart(2, '0')}-${d.getDate().toString().padStart(2, '0')}`;
    },
    
    // 加入购物车
    async addToCart() {
      try {
        const app = getApp();
        const url = `${app.globalData.httpsdomain}/api/product-api.aspx/AddToCart`;
        const res = await request(url, {
          productId: this.product.id,
          quantity: this.quantity
        });
        if (res.success) {
          uni.showToast({ title: '加入购物车成功', icon: 'success' });
        } else {
          uni.showToast({ title: res.message, icon: 'none' });
        }
      } catch (error) {
        console.error('加入购物车失败:', error);
        uni.showToast({ title: '加入购物车失败', icon: 'none' });
      }
    },
    
    // 立即购买
    buyNow() {
      // 先加入购物车，然后跳转到购物车页面
      this.addToCart().then(() => {
        uni.navigateTo({
          url: '/pages/cart/cart'
        });
      });
    },
    
    // 跳转到购物车
    goToCart() {
      uni.navigateTo({
        url: '/pages/cart/cart'
      });
    }
  }
};
</script>

<style scoped>
.product-detail-container {
  min-height: 100vh;
  background-color: #f5f5f5;
}

.product-images {
  width: 100%;
  height: 500rpx;
  background-color: #fff;
}

.product-images image {
  width: 100%;
  height: 100%;
}

.product-info {
  background-color: #fff;
  padding: 30rpx;
  margin-bottom: 20rpx;
}

.product-name {
  font-size: 36rpx;
  font-weight: bold;
  color: #333;
  margin-bottom: 20rpx;
  line-height: 1.4;
}

.product-price {
  font-size: 40rpx;
  color: #ff4444;
  font-weight: bold;
  margin-bottom: 15rpx;
}

.product-stock,
.product-category,
.product-date {
  font-size: 28rpx;
  color: #666;
  margin-bottom: 10rpx;
}

.product-description {
  background-color: #fff;
  padding: 30rpx;
  margin-bottom: 100rpx;
}

.section-title {
  font-size: 32rpx;
  font-weight: bold;
  color: #333;
  margin-bottom: 20rpx;
  padding-bottom: 10rpx;
  border-bottom: 1rpx solid #e5e5e5;
}

.description-content {
  font-size: 28rpx;
  color: #666;
  line-height: 1.6;
}

.bottom-bar {
  position: fixed;
  bottom: 0;
  left: 0;
  right: 0;
  height: 100rpx;
  background-color: #fff;
  border-top: 1rpx solid #e5e5e5;
  display: flex;
  align-items: center;
  padding: 0 20rpx;
  z-index: 100;
}

.cart-btn {
  flex: 1;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
}

.cart-btn .icon {
  font-size: 36rpx;
  margin-bottom: 5rpx;
}

.cart-btn .text {
  font-size: 24rpx;
  color: #666;
}

.buy-btn,
.add-cart-btn {
  flex: 2;
  height: 70rpx;
  line-height: 70rpx;
  text-align: center;
  border-radius: 35rpx;
  font-size: 32rpx;
  margin: 0 10rpx;
}

.add-cart-btn {
  background-color: #ffb800;
  color: #fff;
}

.buy-btn {
  background-color: #ff4444;
  color: #fff;
}
</style>