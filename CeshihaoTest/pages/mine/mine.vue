<template>
  <view class="icontainer">
    <!-- 添加日志按钮 -->
    <view class="add-log-btn-container">
      <button class="add-log-btn" @click="showAddLogModal">+ 添加日志</button>
    </view>
    
    <!-- 添加日志弹出层 -->
    <view class="modal-mask" v-if="showModal" @click="hideAddLogModal">
      <view class="modal-content" @click.stop>
        <view class="modal-title">添加日志</view>
        <view class="modal-body">
          <textarea 
            class="log-input" 
            v-model="logContent" 
            placeholder="请输入日志内容"
            maxlength="500"
            :show-confirm-bar="false"
          ></textarea>
          <view class="char-count">{{ logContent.length }}/500</view>
        </view>
        <view class="modal-footer">
          <button class="cancel-btn" @click="hideAddLogModal">取消</button>
          <button class="confirm-btn" @click="addLog" :disabled="isSubmitting">
            {{ isSubmitting ? '添加中...' : '添加' }}
          </button>
        </view>
      </view>
    </view>
    
    <!-- 用户信息展示区域 -->
    <!-- #ifdef MP-WEIXIN -->
    <!-- 微信小程序：显示头像+昵称 -->
    <view class="user-info">
      <image 
        class="user-avatar" 
        :src="logindata.userinfo?.avatarUrl || 'https://cravatar.cn/wp-content/uploads/sites/9/2021/07/4.png'" 
        mode="aspectFill"
      ></image>
      <view class="user-nickname">{{ logindata.userinfo?.nickName || '未设置昵称' }}</view>
    </view>

    <view class="itishi">
      <text>手机号： {{ logindata.phone }}</text>
    </view>
    <!-- #endif -->
    
    <!-- #ifndef MP-WEIXIN -->
    <!-- 手机端：显示手机号 -->
    <view class="user-info">
      <view class="user-phone">{{ logindata.phone || '未设置手机号' }}</view>
    </view>

 
    <!-- #endif -->
    <view class="itishi">
      <text>token: {{logindata.token}}</text>
    </view>

    <view class="itishi">
      <button @click="ValidateTokenRequest">验证token请求</button>
    </view>
    <view class="itishi">
      <button @click="gotoindex">返回首页</button>
    </view>
    
    <!-- 日志列表 -->
    <view class="log-section">
      <view class="section-title">日志列表</view>
      <view class="log-list">
        <view 
          v-for="(log, index) in logList" 
          :key="index"
          class="log-item"
        >
          <view class="log-content">
            <view class="log-title">{{ log.message }}</view>
            <view class="log-time">{{ formatDate(log.addtime) }}</view>
          </view>
        </view>
      </view>
      <!-- 加载更多 -->
      <view class="load-more" v-if="hasMore">
        <text>{{ isLoadingMore ? '加载中...' : '上拉加载更多' }}</text>
      </view>
      <!-- 没有更多数据 -->
      <view class="no-more" v-else-if="logList.length > 0">
        <text>没有更多数据了</text>
      </view>
      <!-- 没有数据 -->
      <view class="no-data" v-else>
        <text>暂无日志数据</text>
      </view>
    </view>
    
    <!-- 底部导航栏 -->
    <tabBar active="mine"></tabBar>
  </view>
</template>

<script>
import tabBar from '@/components/tabBar.vue';
// import logincommon from '@/utils/logincommon.js';
import logincommon from '@/utils/logincommon_new.js';
import request from '@/utils/requestcommon.js';

export default {
  components: {
    tabBar
  },
  data() {
    return {
      logindata: {},
      // 日志列表相关数据
      logList: [],
      page:1,
      pageSize: 5,
      hasMore: true,
      isLoadingMore: false,
      // 添加日志相关数据
      showModal: false,
      logContent: '',
      isSubmitting: false
    }
  },
   async onLoad(options) {
    try {
      let logindata = await logincommon();
      console.log("mine获取到登录用户:"); 
      console.log(logindata);
      // 确保logindata是一个对象，避免undefined导致的错误
      this.logindata = logindata || {};
      if(logindata!=null)
    {
      // 获取到登录用户信息后加载日志列表
      await this.loadLogList();
    }
    } catch (err) { 
      console.log("mine:" + err); 
      uni.showModal({
        title: '提示',
        content: err.message,
        showCancel: false,
        confirmText: '确定',
        confirmColor: '#07c160'
      });
    }
  },
  
  // 触底加载更多
  onReachBottom() {
    if (this.hasMore && !this.isLoadingMore) {
      this.loadLogList();
    }
  },
  
  methods: {
    /**
     * 显示添加日志弹出层
     */
    showAddLogModal() {
      this.showModal = true;
      this.logContent = '';
    },
    
    /**
     * 隐藏添加日志弹出层
     */
    hideAddLogModal() {
      this.showModal = false;
      this.logContent = '';
    },
    
    /**
     * 添加日志
     * 调用后端AddLog接口
     */
    async addLog() {
      // 验证输入内容
      if (!this.logContent.trim()) {
        uni.showToast({ title: '请输入日志内容', icon: 'none' });
        return;
      }
      
      this.isSubmitting = true;
      
      try {
        const app = getApp();
        
        // 构建请求参数
        const requestData = {
          message: this.logContent.trim()
        };
        
        // 调用后端添加日志接口
        const url = `${app.globalData.httpsdomain}/xiaochengxu/login.aspx/AddLog`;
        const res = await request(url, requestData, {
          loadingText: '添加日志中...'
        });
        
        console.log('添加日志返回信息:', res);
        
        if (!res.success) {
          uni.showToast({ title: `添加日志失败: ${res.message}`, icon: 'none' });
          return;
        }
        
        // 添加成功
        uni.showToast({ title: '添加成功', icon: 'success' });
        
        // 隐藏弹出层
        this.hideAddLogModal();
        
        // 重新加载日志列表（从第一页开始）
        this.page = 1;
        this.hasMore = true;
        await this.loadLogList();
        
      } catch (error) {
        console.error('添加日志失败:', error);
        uni.showToast({ title: '添加日志失败，请重试', icon: 'none' });
      } finally {
        this.isSubmitting = false;
      }
    },
    
    /**
     * 加载日志列表
     * 支持分页加载，上拉到底自动加载下一页
     */
    async loadLogList() {
      // 如果已经没有更多数据或正在加载中，直接返回
      if (!this.hasMore || this.isLoadingMore) {
        return;
      }
      
      this.isLoadingMore = true;
      
      try {
        const app = getApp();
        
        // 构建请求参数
        const requestData = {
          gettype: 'fenyelist',
          currentPage: this.page,
          pageSize: this.pageSize,
          where: {}
        };
        
        // 调用后端日志列表接口
        const url = `${app.globalData.httpsdomain}/xiaochengxu/login.aspx/GetLogList`;
        const res = await request(url, requestData, {
          loadingText: this.page === 1 ? '加载日志中...' : '加载更多日志...'
        });
        
        console.log('日志列表返回信息:', res);
        
        if (!res.success) {
          uni.showToast({ title: `加载日志失败: ${res.message}`, icon: 'none' });
          return;
        }
        
        // 处理返回的日志数据
        const logs = res.list || [];
        
        if (this.page === 1) {
          // 第一页，直接替换数据
          this.logList = logs;
        } else {
          // 非第一页，追加数据
          this.logList = [...this.logList, ...logs];
        }
        
        // 判断是否还有更多数据
        this.hasMore = logs.length === this.pageSize;
        
        // 页码递增
        this.page++;
        
      } catch (error) {
        console.error('加载日志失败:', error);
        uni.showToast({ title: '加载日志失败，请重试', icon: 'none' });
      } finally {
        this.isLoadingMore = false;
      }
    },
    
    /**
     * 格式化日期时间
     * @param {string|number} date - 日期时间
     * @returns {string} 格式化后的日期时间字符串（年月日 时分秒）
     */
    formatDate(date) {
      if (!date) return '';
      
      const d = new Date(date);
      const year = d.getFullYear();
      const month = String(d.getMonth() + 1).padStart(2, '0');
      const day = String(d.getDate()).padStart(2, '0');
      const hours = String(d.getHours()).padStart(2, '0');
      const minutes = String(d.getMinutes()).padStart(2, '0');
      const seconds = String(d.getSeconds()).padStart(2, '0');
      
      return `${year}-${month}-${day} ${hours}:${minutes}:${seconds}`;
    },
    
    async GetMyLog()
	  {
		  
	  }
	  ,
    async ValidateTokenRequest() {
      uni.showToast({ title: 'ValidateTokenRequest', icon: 'success' });

      try {
        const app = getApp();
        let ajresult = await request(app.globalData.httpsdomain + "/xiaochengxu/login.aspx/GetInfoByToken", {});
        
        console.log(ajresult);
        console.log(ajresult.success);
        if (ajresult.success) {
          console.log("ValidateTokenRequest:ok");
          uni.showModal({
            title: '提示',
            content: "验证token有效",
            showCancel: false,
            confirmText: '确定',
            confirmColor: '#07c160'
          });
          console.log("token有效，返回信息：");
          console.log(ajresult);
        } else {
          if (ajresult.errcode == "0000") {
            uni.showModal({
              title: '提示',
              content: '您的登录信息已过期，点击确定重新登录:' + ajresult.message,
              showCancel: true,
              cancelText: '取消',
              confirmText: '确定',
              confirmColor: '#FF3333',
              success: (res) => {
                if (res.confirm) {
                  // 跳转到登录页面，这里暂时跳转到首页
                  uni.redirectTo({
                    url: '/pages/index/index'
                  });
                }
              }
            });
          } else {
            uni.showModal({
              title: '提示',
              content: "错误：" + ajresult.message,
              showCancel: false,
              confirmText: '确定',
              confirmColor: '#07c160'
            });
          }
        }
      } catch (err) {
        console.log("ValidateTokenRequest:err");
        console.log(err);
      }
    },
    gotoindex(){
      const app = getApp();
      uni.redirectTo({
        url: app.globalData.indexpageurl
      });
    }
  }
};
</script>

<style>
.icontainer {
  padding: 40rpx;
  min-height: 100vh;
  padding-bottom: 120rpx; /* 为底部导航栏留出空间 */
}

/* 添加日志按钮样式 */
.add-log-btn-container {
  margin-bottom: 30rpx;
}

.add-log-btn {
  width: 100%;
  height: 90rpx;
  line-height: 90rpx;
  font-size: 32rpx;
  font-weight: bold;
  color: #fff;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  border-radius: 15rpx;
  box-shadow: 0 4rpx 15rpx rgba(102, 126, 234, 0.4);
}

/* 弹出层样式 */
.modal-mask {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background-color: rgba(0, 0, 0, 0.5);
  display: flex;
  justify-content: center;
  align-items: center;
  z-index: 9999;
}

.modal-content {
  width: 80%;
  max-width: 600rpx;
  background-color: #fff;
  border-radius: 20rpx;
  overflow: hidden;
}

.modal-title {
  font-size: 32rpx;
  font-weight: bold;
  color: #333;
  text-align: center;
  padding: 30rpx 0;
  border-bottom: 1rpx solid #e5e5e5;
}

.modal-body {
  padding: 30rpx;
}

.log-input {
  width: 100%;
  height: 300rpx;
  padding: 20rpx;
  font-size: 28rpx;
  color: #333;
  background-color: #f5f5f5;
  border-radius: 10rpx;
  border: none;
  resize: none;
}

.char-count {
  text-align: right;
  font-size: 24rpx;
  color: #999;
  margin-top: 10rpx;
}

.modal-footer {
  display: flex;
  border-top: 1rpx solid #e5e5e5;
}

.cancel-btn,
.confirm-btn {
  flex: 1;
  height: 90rpx;
  line-height: 90rpx;
  font-size: 30rpx;
  border: none;
  border-radius: 0;
}

.cancel-btn {
  background-color: #f5f5f5;
  color: #666;
}

.confirm-btn {
  background-color: #667eea;
  color: #fff;
}

.confirm-btn:disabled {
  background-color: #c0c4cc;
  color: #fff;
}

.user-info {
  display: flex;
  flex-direction: column;
  align-items: center;
  margin-bottom: 60rpx;
}

.user-avatar {
  width: 160rpx;
  height: 160rpx;
  border-radius: 50%;
  margin-bottom: 20rpx;
}

.user-nickname {
  font-size: 32rpx;
  font-weight: bold;
  color: #333;
}

.user-phone {
  font-size: 32rpx;
  font-weight: bold;
  color: #333;
}

.itishi {
  margin-bottom: 30rpx;
  padding: 20rpx;
  background-color: #f5f5f5;
  border-radius: 10rpx;
}

.itishi text {
  font-size: 28rpx;
  color: #666;
  line-height: 1.5;
}

.itishi button {
  width: 100%;
  height: 80rpx;
  font-size: 32rpx;
  background-color: #007AFF;
  color: #fff;
}

/* 日志列表样式 */
.log-section {
  margin-top: 40rpx;
}

.section-title {
  font-size: 32rpx;
  font-weight: bold;
  color: #333;
  margin-bottom: 20rpx;
  padding-left: 20rpx;
}

.log-list {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 20rpx;
}

.log-item {
  background-color: #f5f5f5;
  border-radius: 10rpx;
  padding: 20rpx;
  min-height: 150rpx;
}

.log-content {
  display: flex;
  flex-direction: column;
  height: 100%;
}

.log-title {
  font-size: 28rpx;
  color: #333;
  font-weight: 500;
  margin-bottom: 10rpx;
  line-height: 1.4;
  overflow: hidden;
  text-overflow: ellipsis;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  /* 确保长字符串也能截断 */
  word-break: break-all;
  word-wrap: break-word;
  /* 固定高度，防止撑开容器 */
  max-height: 80rpx;
}

.log-time {
  font-size: 24rpx;
  color: #999;
  margin-top: auto;
}

/* 加载更多样式 */
.load-more,
.no-more,
.no-data {
  text-align: center;
  padding: 30rpx 0;
  font-size: 24rpx;
  color: #999;
}

.load-more {
  color: #666;
}

.no-data {
  padding: 80rpx 0;
}
</style>