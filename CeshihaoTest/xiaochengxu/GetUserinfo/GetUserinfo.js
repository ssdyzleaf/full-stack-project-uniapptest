const app = getApp();
Page({
  data: {
    userInfo: {
      avatarUrl: '',
      nickName: '',
    },
   
    canIUseGetUserProfile: wx.canIUse('getUserProfile'),
    canIUseNicknameComp: wx.canIUse('input.type.nickname'),
  },

  // 选择头像：open-type="chooseAvatar" 触发
  onChooseAvatar(e) {
    const { avatarUrl } = e.detail; // 获取选中的头像地址（微信头像/自定义图片）
    let userinfo=this.data.userInfo;
    userinfo["avatarUrl"]=avatarUrl;
    this.setData({userinfo});
    console.log('选中头像：', avatarUrl);
    console.log("userinfo:");
    console.log(this.data.userInfo);
  },

  // 输入昵称：input type="nickname" 触发（自动填充微信昵称）
  onInputNickName(e) {
    const nickName = e.detail.value.trim(); // 去空格
    let userinfo=this.data.userInfo;
    userinfo["nickName"]=nickName;
    this.setData({userinfo});
    console.log("昵称："+nickName);
    console.log("userinfo:");
    console.log(this.data.userInfo);
  },
  getUserProfile(e) {
    // 推荐使用wx.getUserProfile获取用户信息，开发者每次通过该接口获取用户个人信息均需用户确认，开发者妥善保管用户快速填写的头像昵称，避免重复弹窗
    wx.getUserProfile({
      desc: '展示用户信息', // 声明获取用户个人信息后的用途，后续会展示在弹窗中，请谨慎填写
      success: (res) => {
        console.log(res)
        let userinfo=this.data.userInfo;
        userinfo["avatarUrl"]=res.userInfo.avatarUrl;
        userinfo["nickName"]=res.userInfo.nickName;

        this.setData({userInfo})
      }
    })
  },
  // 确认授权：保存信息并返回首页
  onConfirm() {
    const { avatarUrl, nickName } = this.data.userInfo;

    // 校验：头像和昵称不能为空
    if (!avatarUrl) {
      wx.showToast({ title: '请选择头像', icon: 'none' });
      return;
    }
    if (!nickName) {
      wx.showToast({ title: '请填写昵称', icon: 'none' });
      return;
    }

    // 组装用户信息
    const userInfo = {
      avatarUrl, // 头像地址
      nickName,  // 昵称
      updateTime: new Date().getTime() // 缓存更新时间（可选）
    };

    // 保存到缓存 + 全局变量
    const app = getApp();
    //app.saveUserInfoToStorage(userInfo);
  //app.globalData.userInfo=userInfo;
    wx.setStorage({
      key: app.globalData.userinfoSessionKey,
      data: userInfo,
      success() {
        //that.GetLocation()
        wx.redirectTo({
          url: app.globalData.indexpageurl,
        })
      },
      fail(res) {
        wx.showModal({
          title: '提示',
          content: '无法保存您的头像昵称等信息！',
          success(res) {

            if (res.confirm) {
              //console.log('用户点击确定')
            } else if (res.cancel) {
              //console.log('用户点击取消')
            }
          }
        })
      }
    })

    // 跳回首页
    // wx.redirectTo({
    //   url: '/pages/index/index',
    //   success: () => {
    //     wx.showToast({ title: '授权成功', icon: 'success' });
    //   }
    // });
  },

  // 取消授权：返回首页（可选）
  onCancel() {
    wx.redirectTo({
      url: app.globalData.indexpageurl
      // success: () => {
      //   wx.showToast({ title: '您取消了授权', icon: 'none' });
      // }
    });
  }
});