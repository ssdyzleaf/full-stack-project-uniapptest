<template>
  <view class="cart-container">
    <!-- 购物车列表 -->
    <scroll-view class="cart-list" scroll-y="true">
      <view v-if="cartList.length > 0">
        <view 
          v-for="item in cartList" 
          :key="item.id"
          class="cart-item"
        >
          <view class="item-image">
            <image src="https://via.placeholder.com/100" mode="aspectFill"></image>
          </view>
          <view class="item-info">
            <view class="item-name">{{ item.product.name }}</view>
            <view class="item-price">¥{{ item.product.price.toFixed(2) }}</view>
            <view class="item-quantity">
              <view class="quantity-btn" @click="decreaseQuantity(item.id)">-</view>
              <view class="quantity-input">{{ item.quantity }}</view>
              <view class="quantity-btn" @click="increaseQuantity(item.id)">+</view>
            </view>
          </view>
          <view class="item-action">
            <view class="delete-btn" @click="deleteItem(item.id)">删除</view>
          </view>
        </view>
      </view>
      <view v-else class="empty-cart">
        <text class="empty-icon">🛒</text>
        <text class="empty-text">购物车是空的</text>
        <button class="go-shopping" @click="goToProducts">去购物</button>
      </view>
    </scroll-view>

    <!-- 底部结算栏 -->
    <view v-if="cartList.length > 0" class="bottom-bar">
      <view class="total-info">
        <text class="total-label">合计:</text>
        <text class="total-amount">¥{{ totalAmount.toFixed(2) }}</text>
      </view>
      <view class="checkout-btn" @click="checkout">结算</view>
    </view>
  </view>
</template>

<script>
import request from '../../utils/requestcommon';

export default {
  data() {
    return {
      cartList: [], // 购物车列表
      totalAmount: 0 // 总金额
    };
  },
  onLoad() {
    this.getCartList();
  },
  onShow() {
    // 每次页面显示时刷新购物车
    this.getCartList();
  },
  methods: {
    // 获取购物车列表
    async getCartList() {
      try {
        const app = getApp();
        const url = `${app.globalData.httpsdomain}/api/product-api.aspx/GetCartList`;
        const res = await request(url, {});
        if (res.success) {
          this.cartList = res.list;
          this.totalAmount = res.totalAmount || 0;
        }
      } catch (error) {
        console.error('获取购物车列表失败:', error);
        uni.showToast({ title: '获取购物车失败', icon: 'none' });
      }
    },
    
    // 减少数量
    decreaseQuantity(cartId) {
      const item = this.cartList.find(item => item.id === cartId);
      if (item && item.quantity > 1) {
        // 这里应该调用API更新数量，暂时直接修改本地数据
        item.quantity--;
        this.calculateTotal();
      }
    },
    
    // 增加数量
    increaseQuantity(cartId) {
      const item = this.cartList.find(item => item.id === cartId);
      if (item && item.quantity < item.product.remaining_stock) {
        // 这里应该调用API更新数量，暂时直接修改本地数据
        item.quantity++;
        this.calculateTotal();
      } else {
        uni.showToast({ title: '库存不足', icon: 'none' });
      }
    },
    
    // 计算总金额
    calculateTotal() {
      this.totalAmount = this.cartList.reduce((total, item) => {
        return total + (item.product.price * item.quantity);
      }, 0);
    },
    
    // 删除购物车项
    async deleteItem(cartId) {
      uni.showModal({
        title: '确认删除',
        content: '确定要删除这个商品吗？',
        success: async (res) => {
          if (res.confirm) {
            try {
              const app = getApp();
              const url = `${app.globalData.httpsdomain}/api/product-api.aspx/DeleteCartItem`;
              const res = await request(url, { cartId });
              if (res.success) {
                uni.showToast({ title: '删除成功', icon: 'success' });
                this.getCartList();
              } else {
                uni.showToast({ title: res.message, icon: 'none' });
              }
            } catch (error) {
              console.error('删除购物车项失败:', error);
              uni.showToast({ title: '删除失败', icon: 'none' });
            }
          }
        }
      });
    },
    
    // 结算
    async checkout() {
      try {
        const app = getApp();
        const url = `${app.globalData.httpsdomain}/api/product-api.aspx/CreateOrder`;
        const res = await request(url, {});
        if (res.success) {
          uni.showToast({ title: '订单创建成功', icon: 'success' });
          // 跳转到订单详情页
          setTimeout(() => {
            uni.navigateTo({
              url: `/pages/order-detail/order-detail?orderNo=${res.orderNo}`
            });
          }, 1000);
        } else {
          uni.showToast({ title: res.message, icon: 'none' });
        }
      } catch (error) {
        console.error('创建订单失败:', error);
        uni.showToast({ title: '创建订单失败', icon: 'none' });
      }
    },
    
    // 去购物
    goToProducts() {
      uni.navigateTo({
        url: '/pages/products/products'
      });
    }
  }
};
</script>

<style scoped>
.cart-container {
  min-height: 100vh;
  background-color: #f5f5f5;
}

.cart-list {
  padding: 20rpx;
  min-height: calc(100vh - 100rpx);
}

.cart-item {
  background-color: #fff;
  border-radius: 10rpx;
  padding: 20rpx;
  margin-bottom: 20rpx;
  display: flex;
  align-items: center;
  box-shadow: 0 2rpx 10rpx rgba(0, 0, 0, 0.1);
}

.item-image {
  width: 120rpx;
  height: 120rpx;
  margin-right: 20rpx;
  border-radius: 10rpx;
  overflow: hidden;
}

.item-image image {
  width: 100%;
  height: 100%;
}

.item-info {
  flex: 1;
}

.item-name {
  font-size: 28rpx;
  color: #333;
  margin-bottom: 10rpx;
  line-height: 1.4;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

.item-price {
  font-size: 32rpx;
  color: #ff4444;
  font-weight: bold;
  margin-bottom: 15rpx;
}

.item-quantity {
  display: flex;
  align-items: center;
}

.quantity-btn {
  width: 50rpx;
  height: 50rpx;
  line-height: 50rpx;
  text-align: center;
  border: 1rpx solid #e5e5e5;
  font-size: 32rpx;
}

.quantity-input {
  width: 80rpx;
  height: 50rpx;
  line-height: 50rpx;
  text-align: center;
  border-top: 1rpx solid #e5e5e5;
  border-bottom: 1rpx solid #e5e5e5;
}

.item-action {
  margin-left: 20rpx;
}

.delete-btn {
  font-size: 28rpx;
  color: #ff4444;
  padding: 10rpx 20rpx;
  border: 1rpx solid #ff4444;
  border-radius: 25rpx;
}

.empty-cart {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 200rpx 0;
}

.empty-icon {
  font-size: 100rpx;
  margin-bottom: 30rpx;
}

.empty-text {
  font-size: 32rpx;
  color: #999;
  margin-bottom: 40rpx;
}

.go-shopping {
  width: 200rpx;
  height: 70rpx;
  line-height: 70rpx;
  background-color: #007AFF;
  color: #fff;
  border-radius: 35rpx;
  font-size: 28rpx;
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
  padding: 0 30rpx;
  z-index: 100;
}

.total-info {
  flex: 1;
  display: flex;
  align-items: center;
}

.total-label {
  font-size: 28rpx;
  color: #333;
  margin-right: 10rpx;
}

.total-amount {
  font-size: 36rpx;
  color: #ff4444;
  font-weight: bold;
}

.checkout-btn {
  width: 200rpx;
  height: 70rpx;
  line-height: 70rpx;
  background-color: #ff4444;
  color: #fff;
  border-radius: 35rpx;
  text-align: center;
  font-size: 32rpx;
}
</style>