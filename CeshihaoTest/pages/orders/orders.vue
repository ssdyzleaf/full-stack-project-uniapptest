<template>
  <view class="orders-container">
    <!-- 订单状态筛选 -->
    <view class="status-filter">
      <view 
        v-for="status in statusList" 
        :key="status.value"
        class="status-item"
        :class="{ active: selectedStatus === status.value }"
        @click="selectStatus(status.value)"
      >
        {{ status.label }}
      </view>
    </view>

    <!-- 订单列表 -->
    <scroll-view 
      class="order-list"
      scroll-y="true"
      @refresherrefresh="refresh"
      refresher-enabled="true"
      refresher-threshold="80"
      refresher-background="#f5f5f5"
    >
      <view v-if="orders.length > 0">
        <view 
          v-for="order in orders" 
          :key="order.order_no"
          class="order-item"
          @click="goToDetail(order.order_no)"
        >
          <view class="order-header">
            <view class="order-no">订单号: {{ order.order_no }}</view>
            <view class="order-status" :class="getStatusClass(order.status)">{{ getStatusText(order.status) }}</view>
          </view>
          <view class="order-content">
            <view v-for="(detail, index) in order.details" :key="index" class="order-product">
              <view class="product-image">
                <image src="https://via.placeholder.com/80" mode="aspectFill"></image>
              </view>
              <view class="product-info">
                <view class="product-name">{{ detail.product_name }}</view>
                <view class="product-price">¥{{ detail.price.toFixed(2) }} x {{ detail.quantity }}</view>
              </view>
            </view>
          </view>
          <view class="order-footer">
            <view class="order-total">合计: ¥{{ order.total_amount.toFixed(2) }}</view>
            <view class="order-actions">
              <view 
                v-if="order.status === 'pending'" 
                class="action-btn pay-btn"
                @click.stop="payOrder(order.order_no)"
              >
                去支付
              </view>
              <view 
                v-else-if="order.status === 'paid'" 
                class="action-btn"
              >
                查看物流
              </view>
              <view 
                v-else-if="order.status === 'shipped'" 
                class="action-btn"
              >
                确认收货
              </view>
              <view 
                v-else-if="order.status === 'completed'" 
                class="action-btn"
              >
                再次购买
              </view>
            </view>
          </view>
        </view>
      </view>
      <view v-else class="empty-orders">
        <text class="empty-icon">📋</text>
        <text class="empty-text">暂无订单</text>
      </view>
    </scroll-view>
  </view>
</template>

<script>
import request from '../../utils/requestcommon';

export default {
  data() {
    return {
      orders: [], // 订单列表
      selectedStatus: 'all', // 选中的状态
      statusList: [
        { label: '全部', value: 'all' },
        { label: '待付款', value: 'pending' },
        { label: '待发货', value: 'paid' },
        { label: '待收货', value: 'shipped' },
        { label: '已完成', value: 'completed' }
      ]
    };
  },
  onLoad() {
    this.getOrderList();
  },
  onShow() {
    // 每次页面显示时刷新订单
    this.getOrderList();
  },
  methods: {
    // 获取订单列表
    async getOrderList() {
      try {
        const app = getApp();
        const url = `${app.globalData.httpsdomain}/api/product-api.aspx/GetOrderList`;
        const res = await request(url, {});
        if (res.success) {
          if (this.selectedStatus === 'all') {
            this.orders = res.list;
          } else {
            this.orders = res.list.filter(order => order.status === this.selectedStatus);
          }
        }
      } catch (error) {
        console.error('获取订单列表失败:', error);
        uni.showToast({ title: '获取订单失败', icon: 'none' });
      }
    },
    
    // 选择状态
    selectStatus(status) {
      this.selectedStatus = status;
      this.getOrderList();
    },
    
    // 下拉刷新
    refresh() {
      this.getOrderList();
    },
    
    // 跳转到订单详情
    goToDetail(orderNo) {
      uni.navigateTo({
        url: `/pages/order-detail/order-detail?orderNo=${orderNo}`
      });
    },
    
    // 支付订单
    async payOrder(orderNo) {
      try {
        const app = getApp();
        const url = `${app.globalData.httpsdomain}/api/product-api.aspx/WechatPay`;
        const res = await request(url, { orderNo });
        if (res.success) {
          uni.showToast({ title: '支付成功', icon: 'success' });
          // 刷新订单列表
          this.getOrderList();
        } else {
          uni.showToast({ title: res.message, icon: 'none' });
        }
      } catch (error) {
        console.error('支付失败:', error);
        uni.showToast({ title: '支付失败', icon: 'none' });
      }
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
    
    // 获取状态样式类
    getStatusClass(status) {
      const classMap = {
        'pending': 'status-pending',
        'paid': 'status-paid',
        'shipped': 'status-shipped',
        'completed': 'status-completed',
        'cancelled': 'status-cancelled'
      };
      return classMap[status] || '';
    }
  }
};
</script>

<style scoped>
.orders-container {
  min-height: 100vh;
  background-color: #f5f5f5;
}

.status-filter {
  display: flex;
  background-color: #fff;
  border-bottom: 1rpx solid #e5e5e5;
  position: sticky;
  top: 0;
  z-index: 10;
}

.status-item {
  flex: 1;
  height: 80rpx;
  line-height: 80rpx;
  text-align: center;
  font-size: 28rpx;
  color: #666;
  position: relative;
}

.status-item.active {
  color: #007AFF;
}

.status-item.active::after {
  content: '';
  position: absolute;
  bottom: 0;
  left: 20%;
  right: 20%;
  height: 4rpx;
  background-color: #007AFF;
}

.order-list {
  padding: 20rpx;
  min-height: calc(100vh - 80rpx);
}

.order-item {
  background-color: #fff;
  border-radius: 10rpx;
  padding: 20rpx;
  margin-bottom: 20rpx;
  box-shadow: 0 2rpx 10rpx rgba(0, 0, 0, 0.1);
}

.order-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding-bottom: 15rpx;
  border-bottom: 1rpx solid #f0f0f0;
  margin-bottom: 15rpx;
}

.order-no {
  font-size: 28rpx;
  color: #666;
}

.order-status {
  font-size: 28rpx;
  font-weight: bold;
}

.status-pending {
  color: #ff9800;
}

.status-paid {
  color: #2196f3;
}

.status-shipped {
  color: #4caf50;
}

.status-completed {
  color: #9e9e9e;
}

.status-cancelled {
  color: #f44336;
}

.order-content {
  margin-bottom: 15rpx;
}

.order-product {
  display: flex;
  align-items: center;
  margin-bottom: 15rpx;
}

.product-image {
  width: 80rpx;
  height: 80rpx;
  margin-right: 15rpx;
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
  margin-bottom: 8rpx;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

.product-price {
  font-size: 24rpx;
  color: #666;
}

.order-footer {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding-top: 15rpx;
  border-top: 1rpx solid #f0f0f0;
}

.order-total {
  font-size: 28rpx;
  color: #333;
  font-weight: bold;
}

.order-actions {
  display: flex;
  gap: 10rpx;
}

.action-btn {
  padding: 8rpx 20rpx;
  border: 1rpx solid #e5e5e5;
  border-radius: 20rpx;
  font-size: 24rpx;
  color: #666;
}

.pay-btn {
  background-color: #ff4444;
  color: #fff;
  border-color: #ff4444;
}

.empty-orders {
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
}
</style>