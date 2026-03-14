// utils/appUpdateUni.js
// 使用 uni.downloadFile 替代 plus.downloader 的更新工具

/**
 * App 版本更新工具（使用 uni.downloadFile）
 * 用于 Android/iOS App 的版本检查和更新
 */

export default {
	/**
	 * 检查并更新 App
	 * @param {Object} options 配置选项
	 * @param {boolean} options.forceUpdate 是否强制更新
	 * @param {boolean} options.showProgress 是否显示下载进度
	 * @param {string} options.updateUrl 更新接口地址（可选）
	 */
	checkAndUpdate(options = {}) {
		const {
			forceUpdate = false,
			showProgress = true,
			updateUrl = ''
		} = options;

		// 获取当前应用信息
		plus.runtime.getProperty(plus.runtime.appid, (widgetInfo) => {
			console.log('当前应用信息:', widgetInfo);
			
			// 获取 manifest.json 中的版本信息
			const currentVersion = widgetInfo.version;
			const currentVersionCode = parseInt(widgetInfo.versionCode);
			
			console.log('当前版本:', currentVersion, '版本代码:', currentVersionCode);
			
			// 调用后端接口检查更新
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
	 * @param {string} currentVersion 当前版本号
	 * @param {number} currentVersionCode 当前版本代码
	 * @param {Object} options 配置选项
	 */
	checkUpdateFromServer(currentVersion, currentVersionCode, options) {
		const app = getApp();
		const updateUrl = options.updateUrl || `${app.globalData.httpsdomain}/xiaochengxu/login.aspx/CheckAppUpdate`;
		
		// 获取当前平台
		const platform = uni.getSystemInfoSync().platform === 'ios' ? 'ios' : 'android';
		
		// 构建请求参数
		const requestData = {
			platform: platform,
			currentVersion: currentVersion,
			currentVersionCode: currentVersionCode,
			appid: plus.runtime.appid
		};
		
		// 调用更新检查接口
		uni.request({
			url: updateUrl,
			method: 'POST',
			data: requestData,
			success: (res) => {
				console.log('检查更新接口返回:', res);
				
				if (res.statusCode === 200 && res.data && res.data.success) {
					const updateInfo = res.data;
					
					// 检查是否有新版本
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
	 * @param {Object} updateInfo 更新信息
	 * @param {Object} options 配置选项
	 */
	showUpdateDialog(updateInfo, options) {
		const {
			forceUpdate = false,
			showProgress = true
		} = options;
		
		// 获取当前平台
		const platform = uni.getSystemInfoSync().platform === 'ios' ? 'ios' : 'android';
		
		// 构建更新内容
		const updateContent = updateInfo.updateContent || '修复已知问题，优化用户体验';
		
		// 根据是否强制更新显示不同的对话框
		if (forceUpdate || updateInfo.forceUpdate) {
			// 强制更新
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
			// 可选更新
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
	 * 处理更新（根据平台选择不同的更新方式）
	 * @param {Object} updateInfo 更新信息
	 * @param {string} platform 平台类型：android 或 ios
	 * @param {boolean} showProgress 是否显示进度
	 */
	handleUpdate(updateInfo, platform, showProgress) {
		if (platform === 'ios') {
			// iOS：跳转到 App Store
			this.jumpToAppStore(updateInfo);
		} else {
			// Android：下载并安装 APK
			this.downloadAndInstall(updateInfo, showProgress);
		}
	},

	/**
	 * 跳转到 App Store（iOS）
	 * @param {Object} updateInfo 更新信息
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
		
		// 跳转到 App Store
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
	 * 下载并安装更新（使用 uni.downloadFile）
	 * @param {Object} updateInfo 更新信息
	 * @param {boolean} showProgress 是否显示进度
	 */
	downloadAndInstall(updateInfo, showProgress = true) {
		const downloadUrl = updateInfo.downloadUrl;
		
		if (!downloadUrl) {
			uni.showToast({
				title: '下载地址无效',
				icon: 'none'
			});
			return;
		}
		
		console.log('开始下载更新包:', downloadUrl);
		
		// 显示下载进度
		if (showProgress) {
			uni.showLoading({
				title: '准备下载...',
				mask: true
			});
		}
		
		// 添加节流，避免频繁更新进度显示
		let lastProgress = 0;
		let lastUpdateTime = 0;
		
		// 使用 uni.downloadFile 下载
		const downloadTask = uni.downloadFile({
			url: downloadUrl,
			success: (res) => {
				console.log('下载成功:', res.tempFilePath);
				
				if (res.statusCode === 200) {
					// 隐藏加载提示
					if (showProgress) {
						uni.hideLoading();
					}
					
					// 安装更新
					plus.runtime.install(res.tempFilePath, () => {
						console.log('安装成功');
						
						// 提示用户重启应用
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
					
					if (showProgress) {
						uni.hideLoading();
					}
					
					uni.showToast({
						title: '下载失败，状态码: ' + res.statusCode,
						icon: 'none'
					});
				}
			},
			fail: (error) => {
				console.error('下载失败:', error);
				
				if (showProgress) {
					uni.hideLoading();
				}
				
				uni.showToast({
					title: '下载失败: ' + error.errMsg,
					icon: 'none'
				});
			}
		});
		
		// 监听下载进度
		if (showProgress) {
			downloadTask.onProgressUpdate((res) => {
				console.log('下载进度:', res.progress, '%');
				
				// 节流：每 5% 或 500ms 更新一次进度显示
				const now = Date.now();
				const shouldUpdate = 
					(res.progress - lastProgress >= 5) || 
					(now - lastUpdateTime >= 500);
				
				if (shouldUpdate) {
					lastProgress = res.progress;
					lastUpdateTime = now;
					
					// 显示下载进度
					uni.showLoading({
						title: `下载中 ${res.progress}%`,
						mask: true
					});
				}
			});
		}
	},

	/**
	 * 比较版本号
	 * @param {string} version1 版本号1，如 1.0.0
	 * @param {string} version2 版本号2，如 1.0.1
	 * @returns {number} 1: version1 > version2, 0: version1 == version2, -1: version1 < version2
	 */
	compareVersion(version1, version2) {
		const v1 = version1.split('.').map(Number);
		const v2 = version2.split('.').map(Number);
		
		for (let i = 0; i < Math.max(v1.length, v2.length); i++) {
			const num1 = v1[i] || 0;
			const num2 = v2[i] || 0;
			
			if (num1 > num2) return 1;
			if (num1 < num2) return -1;
		}
		
		return 0;
	},

	/**
	 * 检查是否需要更新
	 * @param {string} currentVersion 当前版本号
	 * @param {string} newVersion 新版本号
	 * @returns {boolean} 是否需要更新
	 */
	needUpdate(currentVersion, newVersion) {
		return this.compareVersion(newVersion, currentVersion) > 0;
	}
};
