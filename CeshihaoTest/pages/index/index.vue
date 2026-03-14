<template>
	<view class="content">
		<!-- <image class="logo" src="/static/logo.png"></image> -->
		<view class="text-area">
			<text class="title">{{title}}</text>
			<text class="welcome">欢迎使用treelog1.0.2</text>
		</view>
		<view class="btn-flex">
					<button class="btn" type="primary" @click="goToQuickLogin">小程序快捷登录</button>
					<button class="btn" type="warn" @click="clearAllCache">清除我的信息</button>
				</view>
		<view class="msg">
			开始记录你的日志吧
		</view>
		
		<!-- 位置信息 -->
		<view class="location-info" v-if="locationInfo">
			<text class="location-label">当前位置：</text>
			<text class="location-text">{{locationInfo}}</text>
		</view>
		
		<!-- 获取位置按钮 -->
		<button class="location-btn" type="default" @click="getLocationInfo">获取位置信息</button>
		
		<!-- 底部导航栏 -->
		<tabBar active="home"></tabBar>
	</view>
</template>

<script>
	
	import tabBar from '@/components/tabBar.vue';
	import PermissionManager from '@/utils/permissionManager.js';
		export default {
			
		components: {
			tabBar
		},
		data() {
			return {
				title: 'Hello',
				locationInfo: ''
			}
		},
	async	onLoad() {
		try{
    let user=await this.test1();
	console.log("test back info:");
	console.log(user)
	}catch(e){
		console.log("异常：");
		console.log(e.message);
	};
		},
		methods: {
						async test1()
						{
							try {
								return await this.test();
							} catch (error) {
								//TODO handle the exception
								console.log("异常test1：");
								console.log(error.message);
								throw new Error(`调用test异常`);
							}	
						}
						,
						async test(){
							 //throw new Error(`登录失败`);
							return {user:"userinfo"};
						}
						,
						goToQuickLogin() {
							uni.navigateTo({ url: '/pages/quick-login/quick-login' });
						}
						,
				
				clearAllCache() {
					// 显示确认对话框
					uni.showModal({
						title: '清除缓存',
						content: '确定要清除所有缓存信息吗？',
						confirmText: '确定',
						cancelText: '取消',
						success: (res) => {
							if (res.confirm) {
								// 获取全局数据中的缓存键名
								const app = getApp();
								const storageKey = app.globalData.userStorageSessionKey;
								const userInfoKey = app.globalData.userinfoSessionKey;
								
								// 清除所有缓存
								uni.removeStorage({ key: storageKey });
								uni.removeStorage({ key: userInfoKey });
								uni.removeStorage({ key: 'deviceId' });
								
								// 显示清除成功提示
								uni.showToast({
									title: '缓存清除成功',
									icon: 'success'
								});
							}
						}
					});
				},
				
				async getLocationInfo() {
					const authorized = await PermissionManager.requestLocation();
					if (authorized) {
						uni.getLocation({
							type: 'wgs84',
							success: (res) => {
								this.locationInfo = `经度: ${res.longitude}, 纬度: ${res.latitude}`;
								uni.showToast({
									title: '获取位置成功',
									icon: 'success'
								});
							},
							fail: (err) => {
								console.error('获取位置失败:', err);
								uni.showToast({
									title: '获取位置失败',
									icon: 'none'
								});
							}
						});
					} else {
						uni.showToast({
							title: '需要位置权限',
							icon: 'none'
						});
					}
				}
			}
	}
</script>

<style>
	.msg{
		
		margin-top: 20rpx;
	}
	.content {
		display: flex;
		flex-direction: column;
		align-items: center;
		justify-content: center;
		padding-bottom: 120rpx; /* 为底部导航栏留出空间 */
	}

	.logo {
		height: 200rpx;
		width: 200rpx;
		margin-top: 200rpx;
		margin-left: auto;
		margin-right: auto;
		margin-bottom: 50rpx;
	}

	.text-area {
		display: flex;
		flex-direction: column;
		align-items: center;
		justify-content: center;
		margin-bottom: 60rpx;
	}

	.title {
		font-size: 36rpx;
		color: #8f8f94;
		margin-bottom: 20rpx;
	}

	.welcome {
		font-size: 42rpx;
		color: #333;
		font-weight: bold;
	}
.btn-flex{
	width: 100%;
	display: flex;
	align-items: center;
}
	.btn {
		width:40%;
		height: 80rpx;
		font-size: 32rpx;
	}
	
	.location-info {
		margin-top: 40rpx;
		padding: 30rpx;
		background-color: #f5f5f5;
		border-radius: 10rpx;
		width: 90%;
		display: flex;
		flex-direction: column;
		align-items: center;
	}
	
	.location-label {
		font-size: 32rpx;
		color: #666;
		margin-bottom: 20rpx;
	}
	
	.location-text {
		font-size: 28rpx;
		color: #333;
		text-align: center;
	}
	
	.location-btn {
		margin-top: 30rpx;
		width: 60%;
		height: 80rpx;
		font-size: 32rpx;
		background-color: #007AFF;
		color: #FFFFFF;
		border-radius: 40rpx;
	}
</style>
