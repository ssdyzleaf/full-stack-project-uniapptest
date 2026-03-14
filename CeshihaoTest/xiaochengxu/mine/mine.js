// pages/mine/mine.js
const request = require('../../utils/requestcommon');
const logincommon = require('../../utils/logincommon');
// 在需要获取app对象的地方调用
const app = getApp();
Page({

  /**
   * 页面的初始数据
   */
  data: {
    logindata:{}
  },

  /**
   * 生命周期函数--监听页面加载
   */
  async onLoad(options) {
   // 获取组件实例
   this.tabBar = this.selectComponent('#customTabBar');
   // 调用组件的setActive方法，设置“首页”为激活态
   this.tabBar.setActive('mine');

    var that=this;
    try{ 
let logindata=await logincommon();
console.log("mine获取到登录用户:"); 
console.log(logindata);
that.setData({logindata});
    }
    catch(err)
    {
      console.log("mine:"+err); 
      wx.showModal({
        title: '提示', // 弹窗标题（可选）
        content: err.message, // 弹窗内容（必填）
        showCancel: false, // 隐藏取消按钮（仅保留确定）
        confirmText: '确定', // 自定义确定按钮文字（可选，默认“确定”）
        confirmColor: '#07c160', // 自定义确定按钮颜色（可选）
      
      });
    }

  },

  async ValidateTokenRequest(){
try{
 let ajresult= await request(app.globalData.httpsdomain+"/xiaochengxu/login.aspx/GetInfoByToken",{});
//let ajresult= await request(app.globalData.httpsdomain+"/xiaochengxu/GetInfoByToken");

 console.log(ajresult);
 console.log(ajresult.success);
      if(ajresult.success)
      {console.log("ValidateTokenRequest:ok");
        wx.showModal({
          title: '提示', // 弹窗标题（可选）
          content: "验证token有效", // 弹窗内容（必填）
          showCancel: false, // 隐藏取消按钮（仅保留确定）
          confirmText: '确定', // 自定义确定按钮文字（可选，默认“确定”）
          confirmColor: '#07c160', // 自定义确定按钮颜色（可选）
        
        });
        console.log("token有效，返回信息：");
        console.log(ajresult);
      }
      else{
        if(ajresult.errcode=="0000")
        {
          wx.showModal({
            title: '提示', // 弹窗标题（可选）
            content: '您的登录信息已过期，点击确定重新登录:'+ajresult.message, // 弹窗内容（必传）
            // 可选：是否显示取消按钮（默认 true）
            showCancel: true,
            // 可选：取消按钮文案（默认 "取消"）
            cancelText: '取消',
            // 可选：确认按钮文案（默认 "确定"）
            confirmText: '确定',
            // 可选：确认按钮颜色（默认 #3CC51F）
            confirmColor: '#FF3333',
            // 点击按钮后的回调
            success(res) {
              if (res.confirm) {
                // 用户点击“确认”时执行
               // console.log('用户确认删除');
                // 这里调用删除接口/逻辑
                
                wx.redirectTo({
                  url: '/pages/relogin/relogin', // 跳首页，原页面被销毁
                });
              } else if (res.cancel) {
                // 用户点击“取消”时执行
               // console.log('用户取消删除');
              }
            }
          });
        
        }
        else{
          wx.showModal({
            title: '提示', // 弹窗标题（可选）
            content: "错误："+ajresult.message, // 弹窗内容（必填）
            showCancel: false, // 隐藏取消按钮（仅保留确定）
            confirmText: '确定', // 自定义确定按钮文字（可选，默认“确定”）
            confirmColor: '#07c160', // 自定义确定按钮颜色（可选）
          
          });
        }
      }
}catch(err){console.log("ValidateTokenRequest:err");
      console.log(err);};

  },

  /**
   * 生命周期函数--监听页面初次渲染完成
   */
  onReady() {

  },

  /**
   * 生命周期函数--监听页面显示
   */
  onShow() {

  },

  /**
   * 生命周期函数--监听页面隐藏
   */
  onHide() {

  },

  /**
   * 生命周期函数--监听页面卸载
   */
  onUnload() {

  },

  /**
   * 页面相关事件处理函数--监听用户下拉动作
   */
  onPullDownRefresh() {

  },

  /**
   * 页面上拉触底事件的处理函数
   */
  onReachBottom() {

  },

  /**
   * 用户点击右上角分享
   */
  onShareAppMessage() {

  }
})