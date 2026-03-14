Component({
  /**
   * 组件的属性列表：接收父页面传入的当前激活标签
   */
  properties: {
    active: {
      type: String,
      value: 'home' // 默认激活首页
    }
  },

  /**
   * 组件的方法列表
   */
  methods: {
      // 供页面调用的方法：设置激活态
      setActive(activeKey) {
        this.setData({
          active: activeKey // 接收页面传的key，更新选中态
        });
      },
    // 跳转首页
    navToHome() {
      // 避免重复跳转（当前已是首页则不操作）
      if (this.properties.active === 'home') return;
      // wx.switchTab({ // tabBar页面建议用switchTab，需在app.json配置tabBar
      //   url: '/pages/index/index'
      // });
      // 若不是tabBar页面，用navigateTo：
      wx.redirectTo({ url: '/pages/index/index' });
    },
    // 跳转新闻
    navToNews() {
      if (this.properties.active === 'news') return;
      wx.redirectTo({ url: '/pages/news/news' });
    },
    // 跳转商品
    navToGoods() {
      if (this.properties.active === 'goods') return;
      wx.redirectTo({ url: '/pages/goodslist/goodslist' });
    },
    // 跳转我的
    navToMine() {
      if (this.properties.active === 'mine') return;
      // wx.switchTab({
      //   url: '/pages/mine/mine'
      // });
      // 非tabBar页面写法：
       wx.redirectTo({ url: '/pages/mine/mine' });
    },
    // 跳转地图
    navToMap() {
      if (this.properties.active === 'map') return;
      wx.redirectTo({ url: '/pages/map/map' });
    },
    // 跳转组件测试
    navToVanttest() {
      if (this.properties.active === 'vanttest') return;
      wx.redirectTo({ url: '/pages/vanttest/vanttest' });
    }
  }
});