<script>
	import appUpdate from './utils/appUpdateAlternative';
	// import appUpdate from './utils/appUpdate';
	
	export default {
		globalData: {
			userStorageSessionKey: 'openid',
			userinfoSessionKey: "userinfo",
			indexpageurl: "/pages/index/index",
			loginuserdata: null,
			userInfo: null,
			//httpsdomain: "http://localhost:8005"
			httpsdomain: "http://192.168.110.149:8005"
			//httpsdomain: "http://treelogapp.fjbiology.com"
		},
		onLaunch: function() {
			console.log('App Launch')
			
			// #ifdef MP-WEIXIN
			  const updateManager = uni.getUpdateManager()
			  
			  updateManager.onCheckForUpdate(function (res) {
				// 请求完新版本信息的回调
				if(res.hasUpdate) {
				  console.log("发现小程序新版本")
				}
			  })
  
				  updateManager.onUpdateReady(function () {
					// 新的版本已经下载好，调用 applyUpdate 应用新版本并重启
					updateManager.applyUpdate()
					// 如需用户确认，可取消注释下面的代码
					/*
					uni.showModal({
					  title: '更新提示',
					  content: '新版本已经准备好，是否重启应用？',
					  success: function (res) {
						if (res.confirm) {
						  updateManager.applyUpdate()
						}
					  }
					})
					*/
				  })
		
  updateManager.onUpdateFailed(function () {
    // 新版本下载失败
  })
			// #endif
			
			// #ifdef APP-PLUS
			// App 启动时检查更新
			const app = getApp();
		const updateUrl = `${app.globalData.httpsdomain}/appupdate/appupdate.aspx/CheckAppUpdate`;
			setTimeout(() => {
				appUpdate.checkAndUpdate({
					forceUpdate: false,
					showProgress: true,
					updateUrl:updateUrl
				});
			}, 3000); // 延迟3秒检查，避免影响启动速度
			// #endif
		},
		onShow: function() {
			console.log('App Show')
		},
		onHide: function() {
			console.log('App Hide')
		}
	}
</script>

<style>
	/*每个页面公共css */
</style>
