// utils/appUpdateAlternative.js
// 提供多种进度显示方式的更新工具

/**
 * App 版本更新工具（多种进度显示方案）
 */

export default {
	/**
	 * 检查并更新 App
	 */
	checkAndUpdate(options = {}) {
		const {
			forceUpdate = false,
			showProgress = true,
			updateUrl = ''
		} = options;

		plus.runtime.getProperty(plus.runtime.appid, (widgetInfo) => {
			console.log('当前应用信息:', widgetInfo);
			
			const currentVersion = widgetInfo.version;
			const currentVersionCode = parseInt(widgetInfo.versionCode);
			
			this.checkUpdateFromServer(currentVersion, currentVersionCode, {
				forceUpdate,
				showProgress,
				updateUrl
			});
		}, (error) => {
			console.error('获取应用信息失败:', error);
		});
	},

	/**
	 * 从服务器检查更新
	 */
	checkUpdateFromServer(currentVersion, currentVersionCode, options) {
		const app = getApp();
		const updateUrl = options.updateUrl || `${app.globalData.httpsdomain}/xiaochengxu/login.aspx/CheckAppUpdate`;
		const platform = uni.getSystemInfoSync().platform === 'ios' ? 'ios' : 'android';
		
		const requestData = {
			platform: platform,
			currentVersion: currentVersion,
			currentVersionCode: currentVersionCode,
			appid: plus.runtime.appid
		};
		
		uni.request({
			url: updateUrl,
			method: 'POST',
			data: requestData,
			success: (res) => {
				console.log('检查更新接口返回:', res);
				
				if (res.statusCode === 200 && res.data && res.data.success) {
					const updateInfo = res.data;
					
					if (updateInfo && updateInfo.hasUpdate) {
						console.log('发现新版本:', updateInfo);
						this.showUpdateDialog(updateInfo, options);
					} else {
						console.log('当前已是最新版本');
						if (!options.forceUpdate) {
							uni.showToast({
								title: '当前已是最新版本',
								icon: 'none'
							});
						}
					}
				} else {
					console.error('检查更新接口返回错误:', res.data);
				}
			},
			fail: (error) => {
				console.error('检查更新失败:', error);
				uni.showToast({
					title: '检查更新失败',
					icon: 'none'
				});
			}
		});
	},

	/**
	 * 显示更新对话框
	 */
	showUpdateDialog(updateInfo, options) {
		const {
			forceUpdate = false,
			showProgress = true
		} = options;
		
		const platform = uni.getSystemInfoSync().platform === 'ios' ? 'ios' : 'android';
		const updateContent = updateInfo.updateContent || '修复已知问题，优化用户体验';
		
		if (forceUpdate || updateInfo.forceUpdate) {
			uni.showModal({
				title: '发现新版本',
				content: `新版本 ${updateInfo.version} 已发布，必须更新才能继续使用。\n\n更新内容：\n${updateContent}`,
				showCancel: false,
				confirmText: '立即更新',
				success: () => {
					this.handleUpdate(updateInfo, platform, showProgress);
				}
			});
		} else {
			uni.showModal({
				title: '发现新版本',
				content: `发现新版本 ${updateInfo.version}，是否立即更新？\n\n更新内容：\n${updateContent}`,
				confirmText: '立即更新',
				cancelText: '稍后更新',
				success: (res) => {
					if (res.confirm) {
						this.handleUpdate(updateInfo, platform, showProgress);
					}
				}
			});
		}
	},

	/**
	 * 处理更新
	 */
	handleUpdate(updateInfo, platform, showProgress) {
		if (platform === 'ios') {
			this.jumpToAppStore(updateInfo);
		} else {
			//this.downloadAndInstall_Browser(updateInfo, showProgress);
			this.downloadAndInstall(updateInfo, showProgress);
			//this.downloadAndInstall_CustomPage(updateInfo, showProgress);
		}
	},

	/**
	 * 跳转到 App Store
	 */
	jumpToAppStore(updateInfo) {
		const appStoreUrl = updateInfo.downloadUrl || updateInfo.appStoreUrl;
		
		if (!appStoreUrl) {
			uni.showToast({
				title: 'App Store 地址无效',
				icon: 'none'
			});
			return;
		}
		
		console.log('跳转到 App Store:', appStoreUrl);
		
		plus.runtime.openURL(appStoreUrl, (error) => {
			if (error) {
				console.error('跳转 App Store 失败:', error);
				uni.showToast({
					title: '跳转失败，请手动前往 App Store 更新',
					icon: 'none'
				});
			}
		});
	},

	/**
	 * 下载并安装更新 - 方案1：使用系统浏览器
	 */
	downloadAndInstall_Browser(updateInfo, showProgress = true) {
		const downloadUrl = updateInfo.downloadUrl;
		
		if (!downloadUrl) {
			uni.showToast({
				title: '下载地址无效',
				icon: 'none'
			});
			return;
		}
		
		console.log('使用系统浏览器下载:', downloadUrl);
		
		uni.showModal({
			title: '下载更新',
			content: '即将打开系统浏览器下载更新包，下载完成后请手动安装。',
			confirmText: '确定',
			cancelText: '取消',
			success: (res) => {
				if (res.confirm) {
					plus.runtime.openURL(downloadUrl, (error) => {
						if (error) {
							console.error('打开浏览器失败:', error);
							uni.showToast({
								title: '打开浏览器失败',
								icon: 'none'
							});
						} else {
							uni.showToast({
								title: '已打开浏览器，请手动下载安装',
								icon: 'none',
								duration: 3000
							});
						}
					});
				}
			}
		});
	},

	/**
	 * 下载并安装更新 - 方案2：使用 uni.downloadFile + showToast
	 */
	downloadAndInstall_Toast(updateInfo, showProgress = true) {
		const downloadUrl = updateInfo.downloadUrl;
		
		if (!downloadUrl) {
			uni.showToast({
				title: '下载地址无效',
				icon: 'none'
			});
			return;
		}
		
		console.log('开始下载更新包:', downloadUrl);
		
		// 使用 uni.downloadFile 下载
		const downloadTask = uni.downloadFile({
			url: downloadUrl,
			success: (res) => {
				console.log('下载成功:', res.tempFilePath);
				
				if (res.statusCode === 200) {
					// 安装更新
					plus.runtime.install(res.tempFilePath, () => {
						console.log('安装成功');
						
						uni.showModal({
							title: '更新完成',
							content: '新版本已安装完成，需要重启应用才能生效。',
							showCancel: false,
							confirmText: '立即重启',
							success: () => {
								plus.runtime.restart();
							}
						});
					}, (error) => {
						console.error('安装失败:', error);
						
						uni.showToast({
							title: '安装失败: ' + error.message,
							icon: 'none'
						});
					});
				} else {
					console.error('下载失败，状态码:', res.statusCode);
					
					uni.showToast({
						title: '下载失败，状态码: ' + res.statusCode,
						icon: 'none'
					});
				}
			},
			fail: (error) => {
				console.error('下载失败:', error);
				
				uni.showToast({
					title: '下载失败: ' + error.errMsg,
					icon: 'none'
				});
			}
		});
		
		// 监听下载进度 - 使用 showToast
		if (showProgress) {
			let lastProgress = 0;
			let lastUpdateTime = 0;
			
			downloadTask.onProgressUpdate((res) => {
				console.log('下载进度:', res.progress, '%');
				
				// 节流：每 10% 更新一次
				const now = Date.now();
				const shouldUpdate = (res.progress - lastProgress >= 10) || (now - lastUpdateTime >= 1000);
				
				if (shouldUpdate) {
					lastProgress = res.progress;
					lastUpdateTime = now;
					
					// 使用 showToast 显示进度
					uni.showToast({
						title: `下载中 ${res.progress}%`,
						icon: 'none',
						duration: 1000
					});
				}
			});
		}
	},

	/**
	 * 下载并安装更新 - 方案3：使用 uni.downloadFile + 无进度提示
	 */
	downloadAndInstall_Simple(updateInfo, showProgress = true) {
		const downloadUrl = updateInfo.downloadUrl;
		
		if (!downloadUrl) {
			uni.showToast({
				title: '下载地址无效',
				icon: 'none'
			});
			return;
		}
		
		console.log('开始下载更新包:', downloadUrl);
		
		// 显示简单的下载提示
		if (showProgress) {
			uni.showToast({
				title: '正在下载更新包，请稍候...',
				icon: 'loading',
				duration: 0
			});
		}
		
		// 使用 uni.downloadFile 下载
		const downloadTask = uni.downloadFile({
			url: downloadUrl,
			success: (res) => {
				console.log('下载成功:', res.tempFilePath);
				
				// 隐藏下载提示
				uni.hideToast();
				
				if (res.statusCode === 200) {
					// 安装更新
					plus.runtime.install(res.tempFilePath, () => {
						console.log('安装成功');
						
						uni.showModal({
							title: '更新完成',
							content: '新版本已安装完成，需要重启应用才能生效。',
							showCancel: false,
							confirmText: '立即重启',
							success: () => {
								plus.runtime.restart();
							}
						});
					}, (error) => {
						console.error('安装失败:', error);
						
						uni.showToast({
							title: '安装失败: ' + error.message,
							icon: 'none'
						});
					});
				} else {
					console.error('下载失败，状态码:', res.statusCode);
					
					uni.showToast({
						title: '下载失败，状态码: ' + res.statusCode,
						icon: 'none'
					});
				}
			},
			fail: (error) => {
				console.error('下载失败:', error);
				
				// 隐藏下载提示
				uni.hideToast();
				
				uni.showToast({
					title: '下载失败: ' + error.errMsg,
					icon: 'none'
				});
			}
		});
	},

	/**
	 * 下载并安装更新 - 方案4：使用自定义进度页面
	 */
	downloadAndInstall_CustomPage(updateInfo, showProgress = true) {
		const downloadUrl = updateInfo.downloadUrl;
		
		if (!downloadUrl) {
			uni.showToast({
				title: '下载地址无效',
				icon: 'none'
			});
			return;
		}
		
		console.log('开始下载更新包:', downloadUrl);
		
		// 跳转到自定义进度页面
		uni.navigateTo({
			url: `/pages/update-progress/update-progress?downloadUrl=${encodeURIComponent(downloadUrl)}`
		});
	},

	/**
	 * 默认下载方法（使用方案4：自定义进度页面）
	 */
	downloadAndInstall(updateInfo, showProgress = true) {
		// 使用方案4：自定义进度页面
		this.downloadAndInstall_CustomPage(updateInfo, showProgress);
	}
};
