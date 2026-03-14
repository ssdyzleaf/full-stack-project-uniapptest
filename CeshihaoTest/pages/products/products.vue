<template>
  <view class="products-container">
    <!-- 分类导航 -->
    <view class="category-nav">
      <scroll-view scroll-x="true" class="category-scroll">
        <view 
          v-for="category in categories" 
          :key="category.id"
          class="category-item"
          :class="{ active: selectedCategory === category.id }"
          @click="selectCategory(category.id)"
        >
          {{ category.name }}
        </view>
      </scroll-view>
    </view>

    <!-- 产品列表 -->
    <scroll-view 
      class="product-list"
      scroll-y="true"
      @scrolltolower="loadMore"
      @refresherrefresh="refresh"
      refresher-enabled="true"
      refresher-threshold="80"
      refresher-background="#f5f5f5"
    >
      <view v-if="products.length > 0" class="product-grid">
        <view 
          v-for="product in products" 
          :key="product.id"
          class="product-item"
          @click="goToDetail(product.id)"
        >
          <view class="product-image">
            <!-- 这里应该显示产品图片，暂时使用占位图 -->
            <image 
              src="https://via.placeholder.com/200" 
              mode="aspectFill"
            ></image>
          </view>
          <view class="product-info">
            <view class="product-name">{{ product.name }}</view>
            <view class="product-price">¥{{ product.price.toFixed(2) }}</view>
            <view class="product-stock">库存: {{ product.remaining_stock }}</view>
          </view>
        </view>
      </view>
      <view v-else class="empty-state">
        <text>暂无产品</text>
      </view>
      <view v-if="loading" class="loading-more">
        <text>加载中...</text>
      </view>
    </scroll-view>
  </view>
</template>

<script>
import request from '../../utils/requestcommon';

export default {
  data() {
    return {
      categories: [], // 分类列表
      products: [], // 产品列表
      selectedCategory: 0, // 选中的分类ID，0表示全部
      pageIndex: 1, // 当前页码
      pageSize: 10, // 每页数量
      loading: false, // 加载状态
      hasMore: true // 是否有更多数据
    };
  },
  onLoad() {
    this.getCategories();
    this.getProducts();
  },
  methods: {
    // 获取分类列表
    async getCategories() {
      try {
        const app = getApp();
        const url = `${app.globalData.httpsdomain}/api/product-api.aspx/GetCategoryList`;
        const res = await request(url, {});
        if (res.success) {
          this.categories = res.list;
        }
      } catch (error) {
        console.error('获取分类列表失败:', error);
        uni.showToast({ title: '获取分类失败', icon: 'none' });
      }
    },
    
    // 获取产品列表
    async getProducts(refresh = false) {
      if (this.loading) return;
      
      if (refresh) {
        this.pageIndex = 1;
        this.products = [];
        this.hasMore = true;
      }
      
      if (!this.hasMore) return;
      
      this.loading = true;
      try {
        const app = getApp();
        const url = `${app.globalData.httpsdomain}/api/product-api.aspx/GetProductList`;
        const res = await request(url, {
          categoryId: this.selectedCategory,
          pageSize: this.pageSize,
          pageIndex: this.pageIndex
        });
        
        if (res.success) {
          if (refresh) {
            this.products = res.list;
          } else {
            this.products = [...this.products, ...res.list];
          }
          
          // 判断是否还有更多数据
          if (res.list.length < this.pageSize) {
            this.hasMore = false;
          } else {
            this.pageIndex++;
          }
        }
      } catch (error) {
        console.error('获取产品列表失败:', error);
        uni.showToast({ title: '获取产品失败', icon: 'none' });
      } finally {
        this.loading = false;
      }
    },
    
    // 选择分类
    selectCategory(categoryId) {
      this.selectedCategory = categoryId;
      this.getProducts(true);
    },
    
    // 下拉刷新
    refresh() {
      this.getProducts(true);
    },
    
    // 上拉加载更多
    loadMore() {
      if (!this.loading && this.hasMore) {
        this.getProducts();
      }
    },
    
    // 跳转到产品详情页
    goToDetail(productId) {
      uni.navigateTo({
        url: `/pages/product-detail/product-detail?id=${productId}`
      });
    }
  }
};
</script>

<style scoped>
.products-container {
  min-height: 100vh;
  background-color: #f5f5f5;
}

.category-nav {
  background-color: #fff;
  border-bottom: 1rpx solid #e5e5e5;
  position: sticky;
  top: 0;
  z-index: 10;
}

.category-scroll {
  white-space: nowrap;
  padding: 20rpx 0;
}

.category-item {
  display: inline-block;
  padding: 0 30rpx;
  font-size: 32rpx;
  color: #333;
  height: 60rpx;
  line-height: 60rpx;
  margin: 0 10rpx;
  border-radius: 30rpx;
}

.category-item.active {
  background-color: #007AFF;
  color: #fff;
}

.product-list {
  padding: 20rpx;
  min-height: calc(100vh - 100rpx);
}

.product-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 20rpx;
}

.product-item {
  background-color: #fff;
  border-radius: 10rpx;
  overflow: hidden;
  box-shadow: 0 2rpx 10rpx rgba(0, 0, 0, 0.1);
}

.product-image {
  width: 100%;
  height: 300rpx;
  overflow: hidden;
}

.product-image image {
  width: 100%;
  height: 100%;
}

.product-info {
  padding: 20rpx;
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
  font-size: 32rpx;
  color: #ff4444;
  font-weight: bold;
  margin-bottom: 10rpx;
}

.product-stock {
  font-size: 24rpx;
  color: #999;
}

.empty-state {
  text-align: center;
  padding: 100rpx 0;
  color: #999;
  font-size: 28rpx;
}

.loading-more {
  text-align: center;
  padding: 20rpx 0;
  color: #999;
  font-size: 24rpx;
}
</style>