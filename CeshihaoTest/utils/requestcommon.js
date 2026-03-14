// utils/requestcommon.js
import getRequestHeader from './requestHeader';

/**
 * 通用网络请求工具
 * @param {string} url 接口路径（相对路径）
 * @param {object} data 请求参数
 * @param {object} options 配置项（支持method/header/showLoading等）
 * @returns {Promise} 响应数据Promise
 */
export default async (url, data, options = {}) => {
	try{
		console.log("request请求地址："+url);
		// 默认配置
		const defaultOptions = {
		  method: 'POST',
		  // 使用统一的请求头工具
		  header: getRequestHeader(options.header),
		  showLoading: true,
		  loadingText: '努力加载中....'
		};
		
		// 深层合并配置（优先自定义配置，保留默认值）
		const config = {
		  ...defaultOptions,
		  ...options,
		  header: { ...defaultOptions.header, ...options.header } // header深层合并
		};
		
		//const app = getApp();
		//const fullUrl = app.globalData?.httpsdomain + url || url;
		const fullUrl = url;
		// 显示加载提示
		if (config.showLoading) {
		  uni.showLoading({
		    title: config.loadingText,
		    mask: true
		  });
		}
		
		
		return new Promise((resolve, reject) => {
		  // uni-app会自动处理JSON序列化，无需手动处理
		  uni.request({
		    url: fullUrl,
		    data: data,
		    method: config.method,
		    header: config.header,
		    dataType: 'json',
		    success: (res) => {
		      console.log("request返回信息：");
		      console.log(res.data);
		      if (res.statusCode === 200) {
		        resolve(res.data);
		      } else {
		        console.log("request返回状态码不是200");
		        uni.showModal({
		          title: '请求错误',
		          content: `状态码：${res.statusCode}\n地址：${fullUrl}`,
		          showCancel: false
		        });
		        reject(new Error(`HTTP错误: ${res.statusCode}`));
		      }
		    },
		    fail: (err) => {
		      console.error('request fail请求失败:', err);
		      uni.showModal({
		        title: '网络失败',
		        content: `${err.errMsg}\n地址：${fullUrl}`,
		        showCancel: false
		      });
		      reject(err);
		    },
		    complete: () => {
		      // 关闭加载提示
		      if (config.showLoading) {
		        uni.hideLoading();
		      }
		    }
		  });
		});
	}
	catch(errr){
		console.log("requesthelper错误：");
		console.log(errr);
	}
	
  

  
};