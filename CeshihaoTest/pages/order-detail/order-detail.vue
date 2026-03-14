<template>
  <view class="order-detail-container">
    <!-- 订单状态 -->
    <view class="order-status">
      <view class="status-icon">{{ getStatusIcon(order.status) }}</view>
      <view class="status-text">{{ getStatusText(order.status) }}</view>
    </view>

    <!-- 订单信息 -->
    <view class="order-info">
      <view class="info-item">
        <view class="info-label">订单号</view>
        <view class="info-value">{{ order.order_no }}</view>
      </view>
      <view class="info-item">
        <view class="info-label">下单时间</view>
        <view class="info-value">{{ formatDate(order.created_at) }}</view>
      </view>
      <view class="info-item" v-if="order.payment_method">
        <view class="info-label">支付方式</view>
        <view class="info-value">{{ order.payment_method }}</view>
      </view>
      <view class="info-item" v-if="order.transaction_id">
        <view class="info-label">交易ID</view>
        <view class="info-value">{{ order.transaction_id }}</view>
      </view>
    </view>

    <!-- 商品列表 -->
    <view class="product-list">
      <view class="section-title">商品信息</view>
      <view 
        v-for="(detail, index) in order.details" 
        :key="index"
        class="product-item"
      >
        <view class="product-image">
          <image src="https://via.placeholder.com/100" mode="aspectFill"></image>
        </view>
        <view class="product-info">
          <view class="product-name">{{ detail.product_name }}</view>
          <view class="product-price">¥{{ detail.price.toFixed(2) }} x {{ detail.quantity }}</view>
        </view>
        <view class="product-subtotal">¥{{ detail.subtotal.toFixed(2) }}</view>
      </view>
    </view>

    <!-- 费用信息 -->
    <view class="cost-info">
      <view class="cost-item">
        <view class="cost-label">商品总价</view>
        <view class="cost-value">¥{{ order.total_amount.toFixed(2) }}</view>
      </view>
      <view class="cost-item">
        <view class="cost-label">运费</view>
        <view class="cost-value">¥0.00</view>
      </view>
      <view class="cost-item total">
        <view class="cost-label">实付金额</view>
        <view class="cost-value">¥{{ order.total_amount.toFixed(2) }}</view>
      </view>
    </view>

    <!-- 底部操作栏 -->
    <view v-if="order.status === 'pending'" class="bottom-bar">
      <view class="total-amount">合计: ¥{{ order.total_amount.toFixed(2) }}</view>
      <view class="pay-btn" @click="payOrder">立即支付</view>
    </view>
  </view>
</template>

<script>
import request from '../../utils/requestcommon';

export default {
  data() {
    return {
      order: {} // 订单信息
    };
  },
  onLoad(options) {
    if (options.orderNo) {
      this.getOrderDetail(options.orderNo);
    }
  },
  methods: {
    // 获取订单详情
    async getOrderDetail(orderNo) {
      try {
        const app = getApp();
        const url = `${app.globalData.httpsdomain}/api/product-api.aspx/GetOrderDetail`;
        const res = await request(url, { orderNo });
        if (res.success) {
          this.order = res.order;
        } else {
          uni.showToast({ title: res.message, icon: 'none' });
          setTimeout(() => {
            uni.navigateBack();
          }, 1000);
        }
      } catch (error) {
        console.error('获取订单详情失败:', error);
        uni.showToast({ title: '获取订单详情失败', icon: 'none' });
      }
    },
    
    // 格式化日期
    formatDate(date) {
      if (!date) return '';
      const d = new Date(date);
      return `${d.getFullYear()}-${(d.getMonth() + 1).toString().padStart(2, '0')}-${d.getDate().toString().padStart(2, '0')} ${d.getHours().toString().padStart(2, '0')}:${d.getMinutes().toString().padStart(2, '0')}`;
    },
    
    // 获取状态文本
    getStatusText(status) {
      const statusMap = {
        'pending': '待付款',
        'paid': '待发货',
        'shipped': '待收货',
        'completed': '已完成',
        'cancelled': '已取消'
      };
      return statusMap[status] || status;
    },
    
    // 获取状态图标
    getStatusIcon(status) {
      const iconMap = {
        'pending': '💳',
        'paid': '📦',
        'shipped': '🚚',
        'completed': '✅',
        'cancelled': '❌'
      };
      return iconMap[status] || '📋';
    },
    
    // 支付订单
    async payOrder() {
      try {
        const app = getApp();
        const url = `${app.globalData.httpsdomain}/api/product-api.aspx/WechatPay`;
        const res = await request(url, { orderNo: this.order.order_no });
        if (res.success) {
          uni.showToast({ title: '支付成功', icon: 'success' });
          // 刷新订单详情
          this.getOrderDetail(this.order.order_no);
        } else {
          uni.showToast({ title: res.message, icon: 'none' });
        }
      } catch (error) {
        console.error('支付失败:', error);
        uni.showToast({ title: '支付失败', icon: 'none' });
      }
    }
  }
};
</script>

<style scoped>
.order-detail-container {
  min-height: 100vh;
  background-color: #f5f5f5;
}

.order-status {
  background-color: #007AFF;
  color: #fff;
  padding: 40rpx 0;
  display: flex;
  flex-direction: column;
  align-items: center;
}

.status-icon {
  font-size: 80rpx;
  margin-bottom: 20rpx;
}

.status-text {
  font-size: 36rpx;
  font-weight: bold;
}

.order-info {
  background-color: #fff;
  padding: 30rpx;
  margin: 20rpx 0;
}

.info-item {
  display: flex;
  justify-content: space-between;
  margin-bottom: 20rpx;
}

.info-item:last-child {
  margin-bottom: 0;
}

.info-label {
  font-size: 28rpx;
  color: #666;
}

.info-value {
  font-size: 28rpx;
  color: #333;
}

.product-list {
  background-color: #fff;
  padding: 30rpx;
  margin-bottom: 20rpx;
}

.section-title {
  font-size: 32rpx;
  font-weight: bold;
  color: #333;
  margin-bottom: 20rpx;
  padding-bottom: 10rpx;
  border-bottom: 1rpx solid #e5e5e5;
}

.product-item {
  display: flex;
  align-items: center;
  margin-bottom: 20rpx;
}

.product-item:last-child {
  margin-bottom: 0;
}

.product-image {
  width: 100rpx;
  height: 100rpx;
  margin-right: 20rpx;
  border-radius: 8rpx;
  overflow: hidden;
}

.product-image image {
  width: 100%;
  height: 100%;
}

.product-info {
  flex: 1;
}

.product-name {
  font-size: 28rpx;
  color: #333;
  margin-bottom: 10rpx;
  line-height: 1.4;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

.product-price {
  font-size: 24rpx;
  color: #666;
}

.product-subtotal {
  font-size: 28rpx;
  color: #333;
  font-weight: bold;
}

.cost-info {
  background-color: #fff;
  padding: 30rpx;
  margin-bottom: 100rpx;
}

.cost-item {
  display: flex;
  justify-content: space-between;
  margin-bottom: 20rpx;
}

.cost-item:last-child {
  margin-bottom: 0;
}

.cost-label {
  font-size: 28rpx;
  color: #666;
}

.cost-value {
  font-size: 28rpx;
  color: #333;
}

.cost-item.total {
  padding-top: 20rpx;
  border-top: 1rpx solid #e5e5e5;
}

.cost-item.total .cost-label {
  font-size: 32rpx;
  font-weight: bold;
  color: #333;
}

.cost-item.total .cost-value {
  font-size: 36rpx;
  font-weight: bold;
  color: #ff4444;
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

.total-amount {
  flex: 1;
  font-size: 32rpx;
  color: #333;
  font-weight: bold;
}

.pay-btn {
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