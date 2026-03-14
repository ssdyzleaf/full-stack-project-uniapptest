<template>
	<view class="news-list-container">
		<view class="news-list" v-if="newsList.length > 0">
			<view class="news-item" v-for="(item, index) in newsList" :key="index">
				<image class="news-img" :src="item.img" mode="aspectFill"></image>
				<view class="news-info">
					<text class="news-title">{{item.title}}</text>
					<text class="news-desc">{{item.desc}}</text>
				</view>
			</view>
		</view>
		<view v-else class="empty-state">
			<text>暂无新闻数据</text>
		</view>
		<view class="loading" v-if="loading">
			<text>加载中...</text>
		</view>
		<view class="load-more" v-if="!loading && hasMore">
			<text>上拉加载更多</text>
		</view>
		<view class="load-more" v-if="!loading && !hasMore">
			<text>没有更多数据了</text>
		</view>
		
		<!-- 底部导航栏 -->
		<tabBar active="news"></tabBar>
	</view>
</template>

<script>
	import tabBar from '@/components/tabBar.vue';
		export default {
		components: {
			tabBar
		},
		data() {
			return {
				newsList: [],
				page: 1,
				pageSize: 20,
				loading: false,
				hasMore: true
			}
		},
		onLoad() {
			this.getNewsList();
		},
		onReachBottom() {
			if (!this.loading && this.hasMore) {
				this.getNewsList();
			}
		},
		methods: {
			getNewsList() {
				this.loading = true;
				// 模拟API请求
				setTimeout(() => {
					const mockData = this.generateMockData();
					if (mockData.length > 0) {
						this.newsList = this.newsList.concat(mockData);
						this.page++;
						if (mockData.length < this.pageSize) {
							this.hasMore = false;
						}
					} else {
						this.hasMore = false;
					}
					this.loading = false;
				}, 1000);
			},
			generateMockData() {
				const data = [];
				const start = (this.page - 1) * this.pageSize;
				const end = start + this.pageSize;
				
				// 生成模拟数据，最多生成100条
				for (let i = start; i < end && i < 100; i++) {
					data.push({
						id: i + 1,
						title: `新闻标题 ${i + 1}`,
						desc: `这是新闻 ${i + 1} 的描述内容，包含了新闻的主要信息。`,
						img: `https://via.placeholder.com/300x200?text=News+${i + 1}`
					});
				}
				return data;
			}
		}
	}
</script>

<style>
	.news-list-container {
		padding: 20rpx;
		min-height: 100vh;
		padding-bottom: 120rpx; /* 为底部导航栏留出空间 */
	}

	.news-list {
		display: flex;
		flex-wrap: wrap;
		justify-content: space-between;
	}

	.news-item {
		width: 48%;
		background-color: #fff;
		border-radius: 12rpx;
		overflow: hidden;
		margin-bottom: 20rpx;
		box-shadow: 0 2rpx 8rpx rgba(0, 0, 0, 0.1);
	}

	.news-img {
		width: 100%;
		height: 200rpx;
	}

	.news-info {
		padding: 16rpx;
	}

	.news-title {
		font-size: 28rpx;
		font-weight: bold;
		color: #333;
		margin-bottom: 10rpx;
		display: -webkit-box;
		-webkit-line-clamp: 2;
		-webkit-box-orient: vertical;
		overflow: hidden;
	}

	.news-desc {
		font-size: 24rpx;
		color: #666;
		display: -webkit-box;
		-webkit-line-clamp: 2;
		-webkit-box-orient: vertical;
		overflow: hidden;
	}

	.empty-state {
		display: flex;
		justify-content: center;
		align-items: center;
		height: 60vh;
		font-size: 32rpx;
		color: #999;
	}

	.loading {
		display: flex;
		justify-content: center;
		align-items: center;
		padding: 30rpx 0;
		font-size: 28rpx;
		color: #666;
	}

	.load-more {
		display: flex;
		justify-content: center;
		align-items: center;
		padding: 30rpx 0;
		font-size: 28rpx;
		color: #999;
	}
</style>