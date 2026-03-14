<template>
	<view class="update-container">
		<view class="update-content">
			<!-- 下载图标 -->
			<view class="icon-container">
				<text class="icon">📥</text>
			</view>
			
			<!-- 下载标题 -->
			<view class="title">正在下载更新</view>
			
			<!-- 进度条 -->
			<view class="progress-container">
				<progress 
					:percent="downloadProgress" 
					stroke-width="10" 
					activeColor="#007AFF" 
					backgroundColor="#E5E5E5"
					active
					class="progress-bar"
				/>
			</view>
			
			<!-- 进度文字 -->
			<view class="progress-text">
				<text>{{ downloadProgress }}%</text>
			</view>
			
			<!-- 下载状态 -->
			<view class="status-text">
				<text>{{ statusText }}</text>
			</view>
			
			<!-- 下载大小 -->
			<view v-if="downloadedSize > 0" class="size-text">
				<text>已下载: {{ formatSize(downloadedSize) }}</text>
			</view>
			
			<!-- 取消按钮 -->
			<view v-if="canCancel" class="cancel-btn" @click="cancelDownload">
				<text>取消下载</text>
			</view>
		</view>
	</view>
</template>

<script>
export default {
	data() {
		return {
			downloadUrl: '',
			downloadProgress: 0,
			downloadedSize: 0,
			totalSize: 0,
			statusText: '准备下载...',
			downloadTask: null,
			canCancel: true,
			isDownloading: false
		};
	},
	onLoad(options) {
		console.log('更新进度页面加载，参数:', options);
		
		// 获取下载地址
		if (options.downloadUrl) {
			this.downloadUrl = decodeURIComponent(options.downloadUrl);
			console.log('下载地址:', this.downloadUrl);
			
			// 开始下载
			this.startDownload();
		} else {
			uni.showToast({
				title: '下载地址无效',
				icon: 'none'
			});
			setTimeout(() => {
				uni.navigateBack();
			}, 1500);
		}
	},
	onUnload() {
		// 页面卸载时取消下载
		if (this.downloadTask && this.isDownloading) {
			this.downloadTask.abort();
			console.log('页面卸载，取消下载');
		}
	},
	methods: {
		/**
		 * 开始下载
		 */
		startDownload() {
			if (!this.downloadUrl) {
				uni.showToast({
					title: '下载地址无效',
					icon: 'none'
				});
				return;
			}
			
			console.log('开始下载:', this.downloadUrl);
			this.isDownloading = true;
			this.statusText = '正在连接服务器...';
			
			// 使用 uni.downloadFile 下载
			this.downloadTask = uni.downloadFile({
				url: this.downloadUrl,
				success: (res) => {
					console.log('下载完成:', res.tempFilePath);
					
					this.isDownloading = false;
					this.statusText = '下载完成';
					console.log("uni.downloadFile返回的状态码："+res.statusCode);
					
					if (res.statusCode === 200) {
						// 检查文件大小
						uni.getFileInfo({
							filePath: res.tempFilePath,
							success: (fileInfo) => {
								console.log('下载文件大小:', fileInfo.size, '字节');
								
								if (fileInfo.size > 0) {
									// 文件大小正常，开始安装
									this.installUpdate(res.tempFilePath);
								} else {
									// 文件大小为0，下载失败
									this.statusText = '下载失败';
									uni.showModal({
										title: '下载失败',
										content: '下载的文件大小为0，请检查服务器上是否存在该文件',
										showCancel: false,
										confirmText: '确定',
										success: () => {
											uni.navigateBack();
										}
									});
								}
							},
							fail: () => {
								// 无法获取文件信息，尝试安装
								console.log('无法获取文件信息，尝试安装');
								this.installUpdate(res.tempFilePath);
							}
						});
					} else if (res.statusCode === 404) {
						// 文件不存在
						this.statusText = '文件不存在';
						uni.showModal({
							title: '文件不存在',
							content: '服务器上不存在该版本的APK文件，请联系管理员上传文件',
							showCancel: false,
							confirmText: '确定',
							success: () => {
								uni.navigateBack();
							}
						});
					} else {
						// 其他错误
						this.statusText = '下载失败';
						uni.showModal({
							title: '下载失败',
							content: '下载失败，状态码: ' + res.statusCode + '\n请检查服务器上是否存在该文件',
							showCancel: false,
							confirmText: '确定',
							success: () => {
								uni.navigateBack();
							}
						});
					}
				},
				fail: (error) => {
					console.error('下载失败:', error);
					
					this.isDownloading = false;
					this.statusText = '下载失败';
					
					uni.showModal({
						title: '下载失败',
						content: '下载失败: ' + error.errMsg,
						showCancel: false,
						confirmText: '确定',
						success: () => {
							uni.navigateBack();
						}
					});
				}
			});
			
			// 监听下载进度
			this.downloadTask.onProgressUpdate((res) => {
				console.log('下载进度:', res.progress, '%', '已下载:', res.totalBytesWritten, '总大小:', res.totalBytesExpectedToWrite);
				
				this.downloadProgress = res.progress;
				this.downloadedSize = res.totalBytesWritten;
				this.totalSize = res.totalBytesExpectedToWrite;
				
				// 更新状态文字
				if (res.progress < 100) {
					this.statusText = '正在下载...';
				} else {
					this.statusText = '下载完成';
				}
			});
		},
		
		/**
		 * 安装更新
		 */
		installUpdate(filePath) {
			console.log('开始安装:', filePath);
			
			this.statusText = '正在安装...';
			
			// #ifdef APP-PLUS
			// 直接调用安装，不依赖回调函数
			// 因为回调函数的执行时机不确定，可能不会执行
			// 安装成功后应用会自动重启
			plus.runtime.install(filePath);
			
			// 显示提示信息
			uni.showModal({
				title: '安装更新',
				content: '系统将弹出安装确认对话框，请点击"安装"按钮完成更新。\n\n安装完成后应用将自动重启。',
				showCancel: false,
				confirmText: '确定',
				success: () => {
					// 用户点击确定后，返回上一页
					// 实际安装过程由系统处理
					uni.navigateBack();
				}
			});
			// #endif
		},
		
		/**
		 * 取消下载
		 */
		cancelDownload() {
			if (this.downloadTask && this.isDownloading) {
				this.downloadTask.abort();
				this.isDownloading = false;
				this.statusText = '已取消下载';
				
				uni.showModal({
					title: '取消下载',
					content: '已取消下载更新',
					showCancel: false,
					confirmText: '确定',
					success: () => {
						uni.navigateBack();
					}
				});
			}
		},
		
		/**
		 * 格式化文件大小
		 */
		formatSize(bytes) {
			if (bytes === 0) return '0 B';
			
			const k = 1024;
			const sizes = ['B', 'KB', 'MB', 'GB'];
			const i = Math.floor(Math.log(bytes) / Math.log(k));
			
			return Math.round(bytes / Math.pow(k, i) * 100) / 100 + ' ' + sizes[i];
		}
	}
};
</script>

<style scoped>
.update-container {
	width: 100%;
	height: 100vh;
	display: flex;
	align-items: center;
	justify-content: center;
	background-color: #F5F5F5;
}

.update-content {
	width: 80%;
	max-width: 400px;
	background-color: #FFFFFF;
	border-radius: 16rpx;
	padding: 60rpx 40rpx;
	box-shadow: 0 4rpx 20rpx rgba(0, 0, 0, 0.1);
	display: flex;
	flex-direction: column;
	align-items: center;
}

.icon-container {
	width: 120rpx;
	height: 120rpx;
	background: linear-gradient(135deg, #007AFF, #00C6FF);
	border-radius: 50%;
	display: flex;
	align-items: center;
	justify-content: center;
	margin-bottom: 40rpx;
}

.icon {
	font-size: 60rpx;
}

.title {
	font-size: 36rpx;
	font-weight: bold;
	color: #333333;
	margin-bottom: 60rpx;
}

.progress-container {
	width: 100%;
	margin-bottom: 30rpx;
}

.progress-bar {
	width: 100%;
}

.progress-text {
	font-size: 48rpx;
	font-weight: bold;
	color: #007AFF;
	margin-bottom: 30rpx;
}

.status-text {
	font-size: 28rpx;
	color: #666666;
	margin-bottom: 20rpx;
}

.size-text {
	font-size: 24rpx;
	color: #999999;
	margin-bottom: 40rpx;
}

.cancel-btn {
	width: 100%;
	height: 80rpx;
	background-color: #FFFFFF;
	border: 2rpx solid #E5E5E5;
	border-radius: 40rpx;
	display: flex;
	align-items: center;
	justify-content: center;
}

.cancel-btn text {
	font-size: 28rpx;
	color: #666666;
}

.cancel-btn:active {
	background-color: #F5F5F5;
}
</style>
