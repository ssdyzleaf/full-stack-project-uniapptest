if (typeof Promise !== "undefined" && !Promise.prototype.finally) {
  Promise.prototype.finally = function(callback) {
    const promise = this.constructor;
    return this.then(
      (value) => promise.resolve(callback()).then(() => value),
      (reason) => promise.resolve(callback()).then(() => {
        throw reason;
      })
    );
  };
}
;
if (typeof uni !== "undefined" && uni && uni.requireGlobal) {
  const global = uni.requireGlobal();
  ArrayBuffer = global.ArrayBuffer;
  Int8Array = global.Int8Array;
  Uint8Array = global.Uint8Array;
  Uint8ClampedArray = global.Uint8ClampedArray;
  Int16Array = global.Int16Array;
  Uint16Array = global.Uint16Array;
  Int32Array = global.Int32Array;
  Uint32Array = global.Uint32Array;
  Float32Array = global.Float32Array;
  Float64Array = global.Float64Array;
  BigInt64Array = global.BigInt64Array;
  BigUint64Array = global.BigUint64Array;
}
;
if (uni.restoreGlobal) {
  uni.restoreGlobal(Vue, weex, plus, setTimeout, clearTimeout, setInterval, clearInterval);
}
(function(vue) {
  "use strict";
  function formatAppLog(type, filename, ...args) {
    if (uni.__log__) {
      uni.__log__(type, filename, ...args);
    } else {
      console[type].apply(console, [...args, filename]);
    }
  }
  const _export_sfc = (sfc, props) => {
    const target = sfc.__vccOpts || sfc;
    for (const [key, val] of props) {
      target[key] = val;
    }
    return target;
  };
  const _sfc_main$a = {
    props: {
      active: {
        type: String,
        default: "home"
        // 默认激活首页
      }
    },
    methods: {
      // 供页面调用的方法：设置激活态
      setActive(activeKey) {
        this.active = activeKey;
      },
      // 跳转首页
      navToHome() {
        if (this.active === "home")
          return;
        uni.redirectTo({ url: "/pages/index/index" });
      },
      // 跳转新闻
      navToNews() {
        if (this.active === "news")
          return;
        uni.redirectTo({ url: "/pages/news-list/news-list" });
      },
      // 跳转我的
      navToMine() {
        if (this.active === "mine")
          return;
        uni.redirectTo({ url: "/pages/mine/mine" });
      }
    }
  };
  function _sfc_render$9(_ctx, _cache, $props, $setup, $data, $options) {
    return vue.openBlock(), vue.createElementBlock(
      vue.Fragment,
      null,
      [
        vue.createElementVNode("view", { class: "tab-bar-placeholder" }),
        vue.createElementVNode("view", { class: "tab-bar" }, [
          vue.createElementVNode("view", {
            class: "tab-item",
            onClick: _cache[0] || (_cache[0] = (...args) => $options.navToHome && $options.navToHome(...args))
          }, [
            vue.createElementVNode(
              "text",
              {
                class: vue.normalizeClass(["tab-text", { active: $props.active === "home" }])
              },
              "首页",
              2
              /* CLASS */
            )
          ]),
          vue.createElementVNode("view", {
            class: "tab-item",
            onClick: _cache[1] || (_cache[1] = (...args) => $options.navToNews && $options.navToNews(...args))
          }, [
            vue.createElementVNode(
              "text",
              {
                class: vue.normalizeClass(["tab-text", { active: $props.active === "news" }])
              },
              "新闻",
              2
              /* CLASS */
            )
          ]),
          vue.createElementVNode("view", {
            class: "tab-item",
            onClick: _cache[2] || (_cache[2] = (...args) => $options.navToMine && $options.navToMine(...args))
          }, [
            vue.createElementVNode(
              "text",
              {
                class: vue.normalizeClass(["tab-text", { active: $props.active === "mine" }])
              },
              "我的日志",
              2
              /* CLASS */
            )
          ])
        ])
      ],
      64
      /* STABLE_FRAGMENT */
    );
  }
  const tabBar = /* @__PURE__ */ _export_sfc(_sfc_main$a, [["render", _sfc_render$9], ["__scopeId", "data-v-22586f07"], ["__file", "E:/UniApp/CeshihaoTest/CeshihaoTest/components/tabBar.vue"]]);
  class PermissionManager {
    /**
     * 请求权限
     * @param {string} scope - 权限范围
     * @param {string} permissionName - 权限名称
     * @returns {Promise<boolean>} - 授权结果
     */
    static async requestPermission(scope, permissionName) {
      try {
        const hasPermission = await this.checkPermission(scope);
        if (hasPermission) {
          return true;
        }
        const authorized = await this.authorizePermission(scope, permissionName);
        return authorized;
      } catch (error) {
        formatAppLog("error", "at utils/permissionManager.js:23", "权限请求失败:", error);
        return false;
      }
    }
    /**
     * 检查权限状态
     * @param {string} scope - 权限范围
     * @returns {Promise<boolean>} - 权限状态
     */
    static async checkPermission(scope) {
      return new Promise((resolve) => {
        uni.getSetting({
          success: (res) => {
            resolve(res.authSetting[scope] === true);
          },
          fail: () => {
            resolve(false);
          }
        });
      });
    }
    /**
     * 授权权限
     * @param {string} scope - 权限范围
     * @param {string} permissionName - 权限名称
     * @returns {Promise<boolean>} - 授权结果
     */
    static async authorizePermission(scope, permissionName) {
      return new Promise((resolve) => {
        uni.authorize({
          scope,
          success: () => {
            formatAppLog("log", "at utils/permissionManager.js:57", `${permissionName}授权成功`);
            resolve(true);
          },
          fail: () => {
            formatAppLog("log", "at utils/permissionManager.js:61", `${permissionName}授权失败`);
            this.showPermissionDialog(scope, permissionName, resolve);
          }
        });
      });
    }
    /**
     * 显示权限对话框
     * @param {string} scope - 权限范围
     * @param {string} permissionName - 权限名称
     * @param {Function} resolve - Promise resolve
     */
    static showPermissionDialog(scope, permissionName, resolve) {
      uni.showModal({
        title: "权限提示",
        content: `需要${permissionName}权限才能完成操作，请前往设置开启`,
        confirmText: "去设置",
        cancelText: "取消",
        success: (res) => {
          if (res.confirm) {
            this.openSetting(scope, resolve);
          } else {
            resolve(false);
          }
        }
      });
    }
    /**
     * 打开设置页面
     * @param {string} scope - 权限范围
     * @param {Function} resolve - Promise resolve
     */
    static openSetting(scope, resolve) {
      uni.openSetting({
        success: (res) => {
          if (res.authSetting[scope] === true) {
            formatAppLog("log", "at utils/permissionManager.js:99", "权限已开启");
            resolve(true);
          } else {
            formatAppLog("log", "at utils/permissionManager.js:102", "权限未开启");
            resolve(false);
          }
        },
        fail: () => {
          resolve(false);
        }
      });
    }
    /**
     * 请求存储权限
     * @returns {Promise<boolean>} - 授权结果
     * 
     * 使用示例:
     * import PermissionManager from '@/utils/permissionManager.js';
     * 
     * async function saveImage() {
     *     const authorized = await PermissionManager.requestStorage();
     *     if (authorized) {
     *         uni.saveImageToPhotosAlbum({
     *             filePath: '/path/to/image.jpg',
     *             success: () => {
     *                 __f__('log','at utils/permissionManager.js:125','保存成功');
     *             }
     *         });
     *     }
     * }
     */
    static async requestStorage() {
      return this.requestPermission("scope.writePhotosAlbum", "存储");
    }
    /**
     * 请求相机权限
     * @returns {Promise<boolean>} - 授权结果
     * 
     * 使用示例:
     * import PermissionManager from '@/utils/permissionManager.js';
     * 
     * async function takePhoto() {
     *     const authorized = await PermissionManager.requestCamera();
     *     if (authorized) {
     *         uni.chooseImage({
     *             count: 1,
     *             sourceType: ['camera'],
     *             success: (res) => {
     *                 __f__('log','at utils/permissionManager.js:149','拍照成功', res.tempFilePaths[0]);
     *             }
     *         });
     *     }
     * }
     */
    static async requestCamera() {
      return this.requestPermission("scope.camera", "相机");
    }
    /**
     * 请求位置权限
     * @returns {Promise<boolean>} - 授权结果
     * 
     * 使用示例:
     * import PermissionManager from '@/utils/permissionManager.js';
     * 
     * async function getLocation() {
     *     const authorized = await PermissionManager.requestLocation();
     *     if (authorized) {
     *         uni.getLocation({
     *             type: 'wgs84',
     *             success: (res) => {
     *                 __f__('log','at utils/permissionManager.js:172','位置信息', res);
     *             }
     *         });
     *     }
     * }
     */
    static async requestLocation() {
      return new Promise((resolve) => {
        this.requestLocationForApp(resolve);
      });
    }
    /**
     * 微信小程序端请求位置权限
     * @param {Function} resolve - Promise resolve
     */
    static requestLocationForMP(resolve) {
      uni.getLocation({
        type: "wgs84",
        success: (res) => {
          formatAppLog("log", "at utils/permissionManager.js:200", "小程序位置授权成功", res);
          resolve(true);
        },
        fail: (err) => {
          formatAppLog("log", "at utils/permissionManager.js:204", "小程序位置授权失败", err);
          let content = '需要位置权限才能获取当前位置信息。\n\n请点击"去设置"开启位置权限。';
          if (err.errMsg && err.errMsg.includes("auth deny")) {
            content = '您拒绝了位置权限。\n\n如需使用位置功能，请点击"去设置"开启位置权限。';
          } else if (err.errMsg && err.errMsg.includes("no permission")) {
            content = '没有位置权限。\n\n请点击"去设置"开启位置权限。';
          }
          uni.showModal({
            title: "位置权限",
            content,
            confirmText: "去设置",
            cancelText: "取消",
            success: (res) => {
              if (res.confirm) {
                uni.openSetting({
                  success: (settingRes) => {
                    if (settingRes.authSetting["scope.userLocation"]) {
                      formatAppLog("log", "at utils/permissionManager.js:224", "位置权限已开启");
                      resolve(true);
                    } else {
                      formatAppLog("log", "at utils/permissionManager.js:227", "位置权限未开启");
                      resolve(false);
                    }
                  },
                  fail: () => {
                    resolve(false);
                  }
                });
              } else {
                resolve(false);
              }
            }
          });
        }
      });
    }
    /**
     * App 端请求位置权限
     * @param {Function} resolve - Promise resolve
     */
    static requestLocationForApp(resolve) {
      uni.getLocation({
        type: "wgs84",
        success: (res) => {
          formatAppLog("log", "at utils/permissionManager.js:252", "App端位置授权成功", res);
          resolve(true);
        },
        fail: (err) => {
          formatAppLog("log", "at utils/permissionManager.js:256", "App端位置授权失败", err);
          uni.showModal({
            title: "位置权限",
            content: '需要位置权限才能获取当前位置信息。\n\n请点击"去设置"开启位置权限。',
            confirmText: "去设置",
            cancelText: "取消",
            success: (res) => {
              if (res.confirm) {
                this.openAppSettings();
              }
              resolve(false);
            }
          });
        }
      });
    }
    /**
     * 打开应用设置页面
     */
    static openAppSettings() {
      try {
        const main = plus.android.runtimeMainActivity();
        const Intent = plus.android.importClass("android.content.Intent");
        const Settings = plus.android.importClass("android.provider.Settings");
        const Uri = plus.android.importClass("android.net.Uri");
        const intent = new Intent();
        intent.setAction(Settings.ACTION_APPLICATION_DETAILS_SETTINGS);
        const uri = Uri.fromParts("package", main.getPackageName(), null);
        intent.setData(uri);
        intent.addFlags(Intent.FLAG_ACTIVITY_NEW_TASK);
        main.startActivity(intent);
      } catch (error) {
        formatAppLog("error", "at utils/permissionManager.js:292", "打开设置页面失败:", error);
        uni.showToast({
          title: "请手动前往设置",
          icon: "none"
        });
      }
    }
    /**
     * 请求麦克风权限
     * @returns {Promise<boolean>} - 授权结果
     * 
     * 使用示例:
     * import PermissionManager from '@/utils/permissionManager.js';
     * 
     * async function startRecord() {
     *     const authorized = await PermissionManager.requestRecord();
     *     if (authorized) {
     *         uni.startRecord({
     *             success: () => {
     *                 __f__('log','at utils/permissionManager.js:312','录音开始');
     *             }
     *         });
     *     }
     * }
     */
    static async requestRecord() {
      return this.requestPermission("scope.record", "麦克风");
    }
    /**
     * 请求通讯录权限
     * @returns {Promise<boolean>} - 授权结果
     * 
     * 使用示例:
     * import PermissionManager from '@/utils/permissionManager.js';
     * 
     * async function getContacts() {
     *     const authorized = await PermissionManager.requestAddressBook();
     *     if (authorized) {
     *         uni.chooseContact({
     *             success: (res) => {
     *                 __f__('log','at utils/permissionManager.js:334','联系人信息', res);
     *             }
     *         });
     *     }
     * }
     */
    static async requestAddressBook() {
      return this.requestPermission("scope.addressBook", "通讯录");
    }
  }
  const _sfc_main$9 = {
    components: {
      tabBar
    },
    data() {
      return {
        title: "Hello",
        locationInfo: ""
      };
    },
    async onLoad() {
      try {
        let user = await this.test1();
        formatAppLog("log", "at pages/index/index.vue:48", "test back info:");
        formatAppLog("log", "at pages/index/index.vue:49", user);
      } catch (e) {
        formatAppLog("log", "at pages/index/index.vue:51", "异常：");
        formatAppLog("log", "at pages/index/index.vue:52", e.message);
      }
    },
    methods: {
      async test1() {
        try {
          return await this.test();
        } catch (error) {
          formatAppLog("log", "at pages/index/index.vue:62", "异常test1：");
          formatAppLog("log", "at pages/index/index.vue:63", error.message);
          throw new Error(`调用test异常`);
        }
      },
      async test() {
        return { user: "userinfo" };
      },
      goToQuickLogin() {
        uni.navigateTo({ url: "/pages/quick-login/quick-login" });
      },
      clearAllCache() {
        uni.showModal({
          title: "清除缓存",
          content: "确定要清除所有缓存信息吗？",
          confirmText: "确定",
          cancelText: "取消",
          success: (res) => {
            if (res.confirm) {
              const app = getApp();
              const storageKey = app.globalData.userStorageSessionKey;
              const userInfoKey = app.globalData.userinfoSessionKey;
              uni.removeStorage({ key: storageKey });
              uni.removeStorage({ key: userInfoKey });
              uni.removeStorage({ key: "deviceId" });
              uni.showToast({
                title: "缓存清除成功",
                icon: "success"
              });
            }
          }
        });
      },
      async getLocationInfo() {
        const authorized = await PermissionManager.requestLocation();
        if (authorized) {
          uni.getLocation({
            type: "wgs84",
            success: (res) => {
              this.locationInfo = `经度: ${res.longitude}, 纬度: ${res.latitude}`;
              uni.showToast({
                title: "获取位置成功",
                icon: "success"
              });
            },
            fail: (err) => {
              formatAppLog("error", "at pages/index/index.vue:120", "获取位置失败:", err);
              uni.showToast({
                title: "获取位置失败",
                icon: "none"
              });
            }
          });
        } else {
          uni.showToast({
            title: "需要位置权限",
            icon: "none"
          });
        }
      }
    }
  };
  function _sfc_render$8(_ctx, _cache, $props, $setup, $data, $options) {
    const _component_tabBar = vue.resolveComponent("tabBar");
    return vue.openBlock(), vue.createElementBlock("view", { class: "content" }, [
      vue.createElementVNode("view", { class: "text-area" }, [
        vue.createElementVNode(
          "text",
          { class: "title" },
          vue.toDisplayString($data.title),
          1
          /* TEXT */
        ),
        vue.createElementVNode("text", { class: "welcome" }, "欢迎使用treelog1.0.2")
      ]),
      vue.createElementVNode("view", { class: "btn-flex" }, [
        vue.createElementVNode("button", {
          class: "btn",
          type: "primary",
          onClick: _cache[0] || (_cache[0] = (...args) => $options.goToQuickLogin && $options.goToQuickLogin(...args))
        }, "小程序快捷登录"),
        vue.createElementVNode("button", {
          class: "btn",
          type: "warn",
          onClick: _cache[1] || (_cache[1] = (...args) => $options.clearAllCache && $options.clearAllCache(...args))
        }, "清除我的信息")
      ]),
      vue.createElementVNode("view", { class: "msg" }, " 开始记录你的日志吧 "),
      $data.locationInfo ? (vue.openBlock(), vue.createElementBlock("view", {
        key: 0,
        class: "location-info"
      }, [
        vue.createElementVNode("text", { class: "location-label" }, "当前位置："),
        vue.createElementVNode(
          "text",
          { class: "location-text" },
          vue.toDisplayString($data.locationInfo),
          1
          /* TEXT */
        )
      ])) : vue.createCommentVNode("v-if", true),
      vue.createElementVNode("button", {
        class: "location-btn",
        type: "default",
        onClick: _cache[2] || (_cache[2] = (...args) => $options.getLocationInfo && $options.getLocationInfo(...args))
      }, "获取位置信息"),
      vue.createVNode(_component_tabBar, { active: "home" })
    ]);
  }
  const PagesIndexIndex = /* @__PURE__ */ _export_sfc(_sfc_main$9, [["render", _sfc_render$8], ["__file", "E:/UniApp/CeshihaoTest/CeshihaoTest/pages/index/index.vue"]]);
  const _sfc_main$8 = {
    components: {
      tabBar
    },
    data() {
      return {
        newsList: [],
        page: 1,
        pageSize: 20,
        loading: false,
        hasMore: true
      };
    },
    onLoad() {
      this.getNewsList();
    },
    onReachBottom() {
      if (!this.loading && this.hasMore) {
        this.getNewsList();
      }
    },
    methods: {
      getNewsList() {
        this.loading = true;
        setTimeout(() => {
          const mockData = this.generateMockData();
          if (mockData.length > 0) {
            this.newsList = this.newsList.concat(mockData);
            this.page++;
            if (mockData.length < this.pageSize) {
              this.hasMore = false;
            }
          } else {
            this.hasMore = false;
          }
          this.loading = false;
        }, 1e3);
      },
      generateMockData() {
        const data = [];
        const start = (this.page - 1) * this.pageSize;
        const end = start + this.pageSize;
        for (let i = start; i < end && i < 100; i++) {
          data.push({
            id: i + 1,
            title: `新闻标题 ${i + 1}`,
            desc: `这是新闻 ${i + 1} 的描述内容，包含了新闻的主要信息。`,
            img: `https://via.placeholder.com/300x200?text=News+${i + 1}`
          });
        }
        return data;
      }
    }
  };
  function _sfc_render$7(_ctx, _cache, $props, $setup, $data, $options) {
    const _component_tabBar = vue.resolveComponent("tabBar");
    return vue.openBlock(), vue.createElementBlock("view", { class: "news-list-container" }, [
      $data.newsList.length > 0 ? (vue.openBlock(), vue.createElementBlock("view", {
        key: 0,
        class: "news-list"
      }, [
        (vue.openBlock(true), vue.createElementBlock(
          vue.Fragment,
          null,
          vue.renderList($data.newsList, (item, index) => {
            return vue.openBlock(), vue.createElementBlock("view", {
              class: "news-item",
              key: index
            }, [
              vue.createElementVNode("image", {
                class: "news-img",
                src: item.img,
                mode: "aspectFill"
              }, null, 8, ["src"]),
              vue.createElementVNode("view", { class: "news-info" }, [
                vue.createElementVNode(
                  "text",
                  { class: "news-title" },
                  vue.toDisplayString(item.title),
                  1
                  /* TEXT */
                ),
                vue.createElementVNode(
                  "text",
                  { class: "news-desc" },
                  vue.toDisplayString(item.desc),
                  1
                  /* TEXT */
                )
              ])
            ]);
          }),
          128
          /* KEYED_FRAGMENT */
        ))
      ])) : (vue.openBlock(), vue.createElementBlock("view", {
        key: 1,
        class: "empty-state"
      }, [
        vue.createElementVNode("text", null, "暂无新闻数据")
      ])),
      $data.loading ? (vue.openBlock(), vue.createElementBlock("view", {
        key: 2,
        class: "loading"
      }, [
        vue.createElementVNode("text", null, "加载中...")
      ])) : vue.createCommentVNode("v-if", true),
      !$data.loading && $data.hasMore ? (vue.openBlock(), vue.createElementBlock("view", {
        key: 3,
        class: "load-more"
      }, [
        vue.createElementVNode("text", null, "上拉加载更多")
      ])) : vue.createCommentVNode("v-if", true),
      !$data.loading && !$data.hasMore ? (vue.openBlock(), vue.createElementBlock("view", {
        key: 4,
        class: "load-more"
      }, [
        vue.createElementVNode("text", null, "没有更多数据了")
      ])) : vue.createCommentVNode("v-if", true),
      vue.createVNode(_component_tabBar, { active: "news" })
    ]);
  }
  const PagesNewsListNewsList = /* @__PURE__ */ _export_sfc(_sfc_main$8, [["render", _sfc_render$7], ["__file", "E:/UniApp/CeshihaoTest/CeshihaoTest/pages/news-list/news-list.vue"]]);
  const _sfc_main$7 = {
    data() {
      return {
        userInfo: {
          avatarUrl: "",
          nickName: ""
        },
        defaultAvatarUrl: "https://cravatar.cn/wp-content/uploads/sites/9/2021/07/4.png",
        canIUseNicknameComp: false,
        canIUseGetUserProfile: false
      };
    },
    mounted() {
    },
    methods: {
      // 尝试获取用户信息
      tryGetUserInfo() {
        uni.getSetting({
          success: (res) => {
            if (res.authSetting["scope.userInfo"]) {
              uni.getUserInfo({
                success: (res2) => {
                  this.userInfo.avatarUrl = res2.userInfo.avatarUrl;
                  this.userInfo.nickName = res2.userInfo.nickName;
                  formatAppLog("log", "at pages/GetUserinfo/GetUserinfo.vue:111", "自动获取用户信息成功:", res2.userInfo);
                },
                fail: (err) => {
                  formatAppLog("error", "at pages/GetUserinfo/GetUserinfo.vue:114", "获取用户信息失败:", err);
                }
              });
            }
          }
        });
      },
      // 微信小程序：选择头像
      onChooseAvatar(e) {
      },
      // 其他平台：选择头像
      chooseAvatar() {
        uni.chooseImage({
          count: 1,
          sizeType: ["compressed"],
          sourceType: ["album", "camera"],
          success: (res) => {
            const tempFilePaths = res.tempFilePaths;
            this.userInfo.avatarUrl = tempFilePaths[0];
            formatAppLog("log", "at pages/GetUserinfo/GetUserinfo.vue:142", "选中头像：", tempFilePaths[0]);
          },
          fail: (err) => {
            formatAppLog("error", "at pages/GetUserinfo/GetUserinfo.vue:145", "选择头像失败:", err);
          }
        });
      },
      // 微信小程序：输入昵称
      onInputNickName(e) {
      },
      // 确认授权：保存信息并返回首页
      onConfirm() {
        var _a, _b, _c;
        const { avatarUrl, nickName } = this.userInfo;
        if (!avatarUrl) {
          uni.showToast({ title: "请选择头像", icon: "none" });
          return;
        }
        if (avatarUrl === this.defaultAvatarUrl) {
          uni.showToast({ title: "请选择头像", icon: "none" });
          return;
        }
        if (!nickName) {
          uni.showToast({ title: "请填写昵称", icon: "none" });
          return;
        }
        const userInfo = {
          avatarUrl,
          // 头像地址
          nickName,
          // 昵称
          updateTime: (/* @__PURE__ */ new Date()).getTime()
          // 缓存更新时间
        };
        const app = getApp();
        formatAppLog("log", "at pages/GetUserinfo/GetUserinfo.vue:189", "准备保存用户信息，storageKey:", (_a = app.globalData) == null ? void 0 : _a.userinfoSessionKey);
        formatAppLog("log", "at pages/GetUserinfo/GetUserinfo.vue:190", "app.globalData:", app.globalData);
        formatAppLog("log", "at pages/GetUserinfo/GetUserinfo.vue:191", "跳转URL:", (_b = app.globalData) == null ? void 0 : _b.indexpageurl);
        uni.setStorage({
          key: ((_c = app.globalData) == null ? void 0 : _c.userinfoSessionKey) || "userinfo",
          data: userInfo,
          success: () => {
            var _a2;
            formatAppLog("log", "at pages/GetUserinfo/GetUserinfo.vue:197", "用户信息已经缓存");
            formatAppLog("log", "at pages/GetUserinfo/GetUserinfo.vue:198", "准备跳转到:", (_a2 = app.globalData) == null ? void 0 : _a2.indexpageurl);
            uni.redirectTo({
              //url: app.globalData?.indexpageurl || '/pages/index/index',
              url: "/pages/quick-login/quick-login",
              success: () => {
                formatAppLog("log", "at pages/GetUserinfo/GetUserinfo.vue:203", "跳转成功");
                uni.showToast({ title: "授权成功", icon: "success" });
              },
              fail: (err) => {
                formatAppLog("error", "at pages/GetUserinfo/GetUserinfo.vue:207", "跳转失败:", err);
                uni.showToast({ title: "跳转失败", icon: "none" });
              }
            });
          },
          fail: (res) => {
            formatAppLog("error", "at pages/GetUserinfo/GetUserinfo.vue:213", "保存用户信息失败:", res);
            uni.showModal({
              title: "提示",
              content: "无法保存您的头像昵称等信息！",
              showCancel: false
            });
          }
        });
      },
      // 取消授权：返回首页
      onCancel() {
        const app = getApp();
        uni.redirectTo({
          url: app.globalData.indexpageurl,
          success: () => {
            uni.showToast({ title: "您取消了授权", icon: "none" });
          }
        });
      }
    }
  };
  function _sfc_render$6(_ctx, _cache, $props, $setup, $data, $options) {
    return vue.openBlock(), vue.createElementBlock("view", { class: "auth-container" }, [
      vue.createElementVNode("text", { class: "title" }, "完善您的个人信息"),
      vue.createElementVNode("view", { class: "avatar-wrapper" }, [
        vue.createElementVNode("text", { class: "label" }, "头像："),
        vue.createElementVNode("view", {
          class: "avatar-btn",
          onClick: _cache[0] || (_cache[0] = (...args) => $options.chooseAvatar && $options.chooseAvatar(...args))
        }, [
          vue.createElementVNode("image", {
            src: $data.userInfo.avatarUrl || $data.defaultAvatarUrl,
            mode: "aspectFill",
            class: "avatar-img"
          }, null, 8, ["src"]),
          !$data.userInfo.avatarUrl ? (vue.openBlock(), vue.createElementBlock("text", {
            key: 0,
            class: "choose-tip"
          }, "点击选择头像")) : vue.createCommentVNode("v-if", true)
        ])
      ]),
      vue.createElementVNode("view", { class: "nickname-wrapper" }, [
        vue.createElementVNode("text", { class: "label" }, "昵称："),
        vue.withDirectives(vue.createElementVNode(
          "input",
          {
            type: "text",
            placeholder: "请输入您的昵称",
            "onUpdate:modelValue": _cache[1] || (_cache[1] = ($event) => $data.userInfo.nickName = $event),
            class: "nickname-input"
          },
          null,
          512
          /* NEED_PATCH */
        ), [
          [vue.vModelText, $data.userInfo.nickName]
        ])
      ]),
      vue.createElementVNode("button", {
        onClick: _cache[2] || (_cache[2] = (...args) => $options.onConfirm && $options.onConfirm(...args)),
        class: "confirm-btn"
      }, "确认"),
      vue.createElementVNode("button", {
        onClick: _cache[3] || (_cache[3] = (...args) => $options.onCancel && $options.onCancel(...args)),
        class: "cancel-btn",
        plain: ""
      }, "取消")
    ]);
  }
  const PagesGetUserinfoGetUserinfo = /* @__PURE__ */ _export_sfc(_sfc_main$7, [["render", _sfc_render$6], ["__scopeId", "data-v-6cd4dd3d"], ["__file", "E:/UniApp/CeshihaoTest/CeshihaoTest/pages/GetUserinfo/GetUserinfo.vue"]]);
  function getRequestHeader(customHeaders = {}) {
    var _a;
    const app = getApp();
    const loginData = uni.getStorageSync(((_a = app.globalData) == null ? void 0 : _a.userStorageSessionKey) || "openid") || {};
    const baseHeaders = {
      "content-type": "application/json; charset=utf-8",
      "Accept": "application/json"
    };
    if (loginData.token) {
      baseHeaders["Authorization"] = `Bearer ${loginData.token}`;
      baseHeaders["X-Auth-Token"] = loginData.token;
      baseHeaders["mytoken"] = loginData.token;
    }
    return { ...baseHeaders, ...customHeaders };
  }
  const request = async (url, data, options = {}) => {
    try {
      formatAppLog("log", "at utils/requestcommon.js:13", "request请求地址：" + url);
      const defaultOptions = {
        method: "POST",
        // 使用统一的请求头工具
        header: getRequestHeader(options.header),
        showLoading: true,
        loadingText: "努力加载中...."
      };
      const config = {
        ...defaultOptions,
        ...options,
        header: { ...defaultOptions.header, ...options.header }
        // header深层合并
      };
      const fullUrl = url;
      if (config.showLoading) {
        uni.showLoading({
          title: config.loadingText,
          mask: true
        });
      }
      return new Promise((resolve, reject) => {
        uni.request({
          url: fullUrl,
          data,
          method: config.method,
          header: config.header,
          dataType: "json",
          success: (res) => {
            formatAppLog("log", "at utils/requestcommon.js:51", "request返回信息：");
            formatAppLog("log", "at utils/requestcommon.js:52", res.data);
            if (res.statusCode === 200) {
              resolve(res.data);
            } else {
              formatAppLog("log", "at utils/requestcommon.js:56", "request返回状态码不是200");
              uni.showModal({
                title: "请求错误",
                content: `状态码：${res.statusCode}
地址：${fullUrl}`,
                showCancel: false
              });
              reject(new Error(`HTTP错误: ${res.statusCode}`));
            }
          },
          fail: (err) => {
            formatAppLog("error", "at utils/requestcommon.js:66", "request fail请求失败:", err);
            uni.showModal({
              title: "网络失败",
              content: `${err.errMsg}
地址：${fullUrl}`,
              showCancel: false
            });
            reject(err);
          },
          complete: () => {
            if (config.showLoading) {
              uni.hideLoading();
            }
          }
        });
      });
    } catch (errr) {
      formatAppLog("log", "at utils/requestcommon.js:84", "requesthelper错误：");
      formatAppLog("log", "at utils/requestcommon.js:85", errr);
    }
  };
  const logincommon = async (loginOptions = {}) => {
    try {
      const app = getApp();
      const storageKey = app.globalData.userStorageSessionKey;
      const userInfoKey = app.globalData.userinfoSessionKey;
      let cachedLoginData;
      try {
        const storageRes = await uni.getStorage({ key: storageKey });
        cachedLoginData = storageRes.data;
      } catch (err) {
        formatAppLog("log", "at utils/logincommon_new.js:22", "未获取到缓存的登录信息，准备重新登录");
      }
      if (cachedLoginData == null ? void 0 : cachedLoginData.token) {
        return cachedLoginData;
      }
      if (cachedLoginData) {
        await uni.removeStorage({ key: storageKey });
        formatAppLog("log", "at utils/logincommon_new.js:33", "缓存登录信息失效，已清除");
      }
      uni.redirectTo({ url: "/pages/phone-login/phone-login" });
      return null;
    } catch (error) {
      formatAppLog("error", "at utils/logincommon_new.js:67", `调用logincommon_new出错：${error.message}`);
      throw new Error(`调用logincommon_new出错：${error.message}`);
    }
  };
  const _sfc_main$6 = {
    components: {
      tabBar
    },
    data() {
      return {
        logindata: {},
        // 日志列表相关数据
        logList: [],
        page: 1,
        pageSize: 5,
        hasMore: true,
        isLoadingMore: false,
        // 添加日志相关数据
        showModal: false,
        logContent: "",
        isSubmitting: false
      };
    },
    async onLoad(options) {
      try {
        let logindata = await logincommon();
        formatAppLog("log", "at pages/mine/mine.vue:129", "mine获取到登录用户:");
        formatAppLog("log", "at pages/mine/mine.vue:130", logindata);
        this.logindata = logindata || {};
        if (logindata != null) {
          await this.loadLogList();
        }
      } catch (err) {
        formatAppLog("log", "at pages/mine/mine.vue:139", "mine:" + err);
        uni.showModal({
          title: "提示",
          content: err.message,
          showCancel: false,
          confirmText: "确定",
          confirmColor: "#07c160"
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
        this.logContent = "";
      },
      /**
       * 隐藏添加日志弹出层
       */
      hideAddLogModal() {
        this.showModal = false;
        this.logContent = "";
      },
      /**
       * 添加日志
       * 调用后端AddLog接口
       */
      async addLog() {
        if (!this.logContent.trim()) {
          uni.showToast({ title: "请输入日志内容", icon: "none" });
          return;
        }
        this.isSubmitting = true;
        try {
          const app = getApp();
          const requestData = {
            message: this.logContent.trim()
          };
          const url = `${app.globalData.httpsdomain}/xiaochengxu/login.aspx/AddLog`;
          const res = await request(url, requestData, {
            loadingText: "添加日志中..."
          });
          formatAppLog("log", "at pages/mine/mine.vue:201", "添加日志返回信息:", res);
          if (!res.success) {
            uni.showToast({ title: `添加日志失败: ${res.message}`, icon: "none" });
            return;
          }
          uni.showToast({ title: "添加成功", icon: "success" });
          this.hideAddLogModal();
          this.page = 1;
          this.hasMore = true;
          await this.loadLogList();
        } catch (error) {
          formatAppLog("error", "at pages/mine/mine.vue:220", "添加日志失败:", error);
          uni.showToast({ title: "添加日志失败，请重试", icon: "none" });
        } finally {
          this.isSubmitting = false;
        }
      },
      /**
       * 加载日志列表
       * 支持分页加载，上拉到底自动加载下一页
       */
      async loadLogList() {
        if (!this.hasMore || this.isLoadingMore) {
          return;
        }
        this.isLoadingMore = true;
        try {
          const app = getApp();
          const requestData = {
            gettype: "fenyelist",
            currentPage: this.page,
            pageSize: this.pageSize,
            where: {}
          };
          const url = `${app.globalData.httpsdomain}/xiaochengxu/login.aspx/GetLogList`;
          const res = await request(url, requestData, {
            loadingText: this.page === 1 ? "加载日志中..." : "加载更多日志..."
          });
          formatAppLog("log", "at pages/mine/mine.vue:256", "日志列表返回信息:", res);
          if (!res.success) {
            uni.showToast({ title: `加载日志失败: ${res.message}`, icon: "none" });
            return;
          }
          const logs = res.list || [];
          if (this.page === 1) {
            this.logList = logs;
          } else {
            this.logList = [...this.logList, ...logs];
          }
          this.hasMore = logs.length === this.pageSize;
          this.page++;
        } catch (error) {
          formatAppLog("error", "at pages/mine/mine.vue:281", "加载日志失败:", error);
          uni.showToast({ title: "加载日志失败，请重试", icon: "none" });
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
        if (!date)
          return "";
        const d = new Date(date);
        const year = d.getFullYear();
        const month = String(d.getMonth() + 1).padStart(2, "0");
        const day = String(d.getDate()).padStart(2, "0");
        const hours = String(d.getHours()).padStart(2, "0");
        const minutes = String(d.getMinutes()).padStart(2, "0");
        const seconds = String(d.getSeconds()).padStart(2, "0");
        return `${year}-${month}-${day} ${hours}:${minutes}:${seconds}`;
      },
      async GetMyLog() {
      },
      async ValidateTokenRequest() {
        uni.showToast({ title: "ValidateTokenRequest", icon: "success" });
        try {
          const app = getApp();
          let ajresult = await request(app.globalData.httpsdomain + "/xiaochengxu/login.aspx/GetInfoByToken", {});
          formatAppLog("log", "at pages/mine/mine.vue:319", ajresult);
          formatAppLog("log", "at pages/mine/mine.vue:320", ajresult.success);
          if (ajresult.success) {
            formatAppLog("log", "at pages/mine/mine.vue:322", "ValidateTokenRequest:ok");
            uni.showModal({
              title: "提示",
              content: "验证token有效",
              showCancel: false,
              confirmText: "确定",
              confirmColor: "#07c160"
            });
            formatAppLog("log", "at pages/mine/mine.vue:330", "token有效，返回信息：");
            formatAppLog("log", "at pages/mine/mine.vue:331", ajresult);
          } else {
            if (ajresult.errcode == "0000") {
              uni.showModal({
                title: "提示",
                content: "您的登录信息已过期，点击确定重新登录:" + ajresult.message,
                showCancel: true,
                cancelText: "取消",
                confirmText: "确定",
                confirmColor: "#FF3333",
                success: (res) => {
                  if (res.confirm) {
                    uni.redirectTo({
                      url: "/pages/index/index"
                    });
                  }
                }
              });
            } else {
              uni.showModal({
                title: "提示",
                content: "错误：" + ajresult.message,
                showCancel: false,
                confirmText: "确定",
                confirmColor: "#07c160"
              });
            }
          }
        } catch (err) {
          formatAppLog("log", "at pages/mine/mine.vue:361", "ValidateTokenRequest:err");
          formatAppLog("log", "at pages/mine/mine.vue:362", err);
        }
      },
      gotoindex() {
        const app = getApp();
        uni.redirectTo({
          url: app.globalData.indexpageurl
        });
      }
    }
  };
  function _sfc_render$5(_ctx, _cache, $props, $setup, $data, $options) {
    const _component_tabBar = vue.resolveComponent("tabBar");
    return vue.openBlock(), vue.createElementBlock("view", { class: "icontainer" }, [
      vue.createElementVNode("view", { class: "add-log-btn-container" }, [
        vue.createElementVNode("button", {
          class: "add-log-btn",
          onClick: _cache[0] || (_cache[0] = (...args) => $options.showAddLogModal && $options.showAddLogModal(...args))
        }, "+ 添加日志")
      ]),
      $data.showModal ? (vue.openBlock(), vue.createElementBlock("view", {
        key: 0,
        class: "modal-mask",
        onClick: _cache[5] || (_cache[5] = (...args) => $options.hideAddLogModal && $options.hideAddLogModal(...args))
      }, [
        vue.createElementVNode("view", {
          class: "modal-content",
          onClick: _cache[4] || (_cache[4] = vue.withModifiers(() => {
          }, ["stop"]))
        }, [
          vue.createElementVNode("view", { class: "modal-title" }, "添加日志"),
          vue.createElementVNode("view", { class: "modal-body" }, [
            vue.withDirectives(vue.createElementVNode(
              "textarea",
              {
                class: "log-input",
                "onUpdate:modelValue": _cache[1] || (_cache[1] = ($event) => $data.logContent = $event),
                placeholder: "请输入日志内容",
                maxlength: "500",
                "show-confirm-bar": false
              },
              null,
              512
              /* NEED_PATCH */
            ), [
              [vue.vModelText, $data.logContent]
            ]),
            vue.createElementVNode(
              "view",
              { class: "char-count" },
              vue.toDisplayString($data.logContent.length) + "/500",
              1
              /* TEXT */
            )
          ]),
          vue.createElementVNode("view", { class: "modal-footer" }, [
            vue.createElementVNode("button", {
              class: "cancel-btn",
              onClick: _cache[2] || (_cache[2] = (...args) => $options.hideAddLogModal && $options.hideAddLogModal(...args))
            }, "取消"),
            vue.createElementVNode("button", {
              class: "confirm-btn",
              onClick: _cache[3] || (_cache[3] = (...args) => $options.addLog && $options.addLog(...args)),
              disabled: $data.isSubmitting
            }, vue.toDisplayString($data.isSubmitting ? "添加中..." : "添加"), 9, ["disabled"])
          ])
        ])
      ])) : vue.createCommentVNode("v-if", true),
      vue.createElementVNode("view", { class: "user-info" }, [
        vue.createElementVNode(
          "view",
          { class: "user-phone" },
          vue.toDisplayString($data.logindata.phone || "未设置手机号"),
          1
          /* TEXT */
        )
      ]),
      vue.createElementVNode("view", { class: "itishi" }, [
        vue.createElementVNode(
          "text",
          null,
          "token: " + vue.toDisplayString($data.logindata.token),
          1
          /* TEXT */
        )
      ]),
      vue.createElementVNode("view", { class: "itishi" }, [
        vue.createElementVNode("button", {
          onClick: _cache[6] || (_cache[6] = (...args) => $options.ValidateTokenRequest && $options.ValidateTokenRequest(...args))
        }, "验证token请求")
      ]),
      vue.createElementVNode("view", { class: "itishi" }, [
        vue.createElementVNode("button", {
          onClick: _cache[7] || (_cache[7] = (...args) => $options.gotoindex && $options.gotoindex(...args))
        }, "返回首页")
      ]),
      vue.createElementVNode("view", { class: "log-section" }, [
        vue.createElementVNode("view", { class: "section-title" }, "日志列表"),
        vue.createElementVNode("view", { class: "log-list" }, [
          (vue.openBlock(true), vue.createElementBlock(
            vue.Fragment,
            null,
            vue.renderList($data.logList, (log, index) => {
              return vue.openBlock(), vue.createElementBlock("view", {
                key: index,
                class: "log-item"
              }, [
                vue.createElementVNode("view", { class: "log-content" }, [
                  vue.createElementVNode(
                    "view",
                    { class: "log-title" },
                    vue.toDisplayString(log.message),
                    1
                    /* TEXT */
                  ),
                  vue.createElementVNode(
                    "view",
                    { class: "log-time" },
                    vue.toDisplayString($options.formatDate(log.addtime)),
                    1
                    /* TEXT */
                  )
                ])
              ]);
            }),
            128
            /* KEYED_FRAGMENT */
          ))
        ]),
        $data.hasMore ? (vue.openBlock(), vue.createElementBlock("view", {
          key: 0,
          class: "load-more"
        }, [
          vue.createElementVNode(
            "text",
            null,
            vue.toDisplayString($data.isLoadingMore ? "加载中..." : "上拉加载更多"),
            1
            /* TEXT */
          )
        ])) : $data.logList.length > 0 ? (vue.openBlock(), vue.createElementBlock("view", {
          key: 1,
          class: "no-more"
        }, [
          vue.createElementVNode("text", null, "没有更多数据了")
        ])) : (vue.openBlock(), vue.createElementBlock("view", {
          key: 2,
          class: "no-data"
        }, [
          vue.createElementVNode("text", null, "暂无日志数据")
        ]))
      ]),
      vue.createVNode(_component_tabBar, { active: "mine" })
    ]);
  }
  const PagesMineMine = /* @__PURE__ */ _export_sfc(_sfc_main$6, [["render", _sfc_render$5], ["__file", "E:/UniApp/CeshihaoTest/CeshihaoTest/pages/mine/mine.vue"]]);
  const _sfc_main$5 = {
    data() {
      return {
        infoMessage: ""
      };
    },
    onLoad(options) {
      if (options.message) {
        this.infoMessage = options.message;
      } else {
        this.infoMessage = "暂无提示信息";
      }
    },
    methods: {
      goToHome() {
        const app = getApp();
        uni.redirectTo({
          url: app.globalData.indexpageurl
        });
      }
    }
  };
  function _sfc_render$4(_ctx, _cache, $props, $setup, $data, $options) {
    return vue.openBlock(), vue.createElementBlock("view", { class: "container" }, [
      vue.createElementVNode("view", { class: "info-content" }, [
        vue.createElementVNode(
          "text",
          { class: "info-text" },
          vue.toDisplayString($data.infoMessage),
          1
          /* TEXT */
        )
      ]),
      vue.createElementVNode("view", { class: "btn-area" }, [
        vue.createElementVNode("button", {
          class: "btn",
          type: "primary",
          onClick: _cache[0] || (_cache[0] = (...args) => $options.goToHome && $options.goToHome(...args))
        }, "返回首页")
      ])
    ]);
  }
  const PagesInfoInfo = /* @__PURE__ */ _export_sfc(_sfc_main$5, [["render", _sfc_render$4], ["__file", "E:/UniApp/CeshihaoTest/CeshihaoTest/pages/info/info.vue"]]);
  const _sfc_main$4 = {
    data() {
      return {
        phone: "13465718872",
        code: "541269",
        countdown: 0,
        isSubmitting: false
      };
    },
    methods: {
      // 发送验证码
      sendCode() {
        if (!this.phone) {
          uni.showToast({ title: "请输入手机号", icon: "none" });
          return;
        }
        if (!/^1[3-9]\d{9}$/.test(this.phone)) {
          uni.showToast({ title: "请输入正确的手机号", icon: "none" });
          return;
        }
        uni.showToast({ title: "验证码已发送", icon: "success" });
        this.countdown = 60;
        const timer = setInterval(() => {
          this.countdown--;
          if (this.countdown <= 0) {
            clearInterval(timer);
          }
        }, 1e3);
      },
      // 表单验证
      validateForm() {
        if (!this.phone) {
          uni.showToast({ title: "请输入手机号", icon: "none" });
          return false;
        }
        if (!/^1[3-9]\d{9}$/.test(this.phone)) {
          uni.showToast({ title: "请输入正确的手机号", icon: "none" });
          return false;
        }
        if (!this.code) {
          uni.showToast({ title: "请输入验证码", icon: "none" });
          return false;
        }
        if (this.code.length !== 6) {
          uni.showToast({ title: "请输入6位验证码", icon: "none" });
          return false;
        }
        return true;
      },
      // 登录
      async login() {
        if (!this.validateForm()) {
          return;
        }
        this.isSubmitting = true;
        try {
          const app = getApp();
          const storageKey = app.globalData.userStorageSessionKey;
          const requestData = {
            phone: this.phone,
            code: this.code
          };
          const url = `${app.globalData.httpsdomain}/xiaochengxu/login.aspx/GetUserByPhone`;
          const res = await request(url, requestData, {
            loadingText: "登录中..."
          });
          formatAppLog("log", "at pages/phone-login/phone-login.vue:145", "手机号登录返回信息：");
          formatAppLog("log", "at pages/phone-login/phone-login.vue:146", res);
          if (!res.success) {
            uni.showToast({ title: `登录失败: ${res.message}`, icon: "none" });
            return;
          }
          const userData = {
            token: res.token || "",
            openid: res.openid,
            userid: res.userid,
            userinfo: {
              nickName: res.nickName || "用户",
              avatarUrl: res.avatarUrl || "",
              gender: res.gender || 0,
              phone: this.phone
            }
          };
          await uni.setStorage({ key: storageKey, data: userData });
          formatAppLog("log", "at pages/phone-login/phone-login.vue:168", "用户信息已缓存");
          uni.showToast({ title: "登录成功", icon: "success" });
          setTimeout(() => {
            uni.redirectTo({ url: app.globalData.indexpageurl });
          }, 1e3);
        } catch (error) {
          formatAppLog("error", "at pages/phone-login/phone-login.vue:177", "登录失败:", error);
          uni.showToast({ title: "登录失败，请重试", icon: "none" });
        } finally {
          this.isSubmitting = false;
        }
      },
      // 取消，返回首页
      cancel() {
        uni.redirectTo({ url: "/pages/index/index" });
      }
    }
  };
  function _sfc_render$3(_ctx, _cache, $props, $setup, $data, $options) {
    return vue.openBlock(), vue.createElementBlock("view", { class: "container" }, [
      vue.createElementVNode("view", { class: "login-card" }, [
        vue.createElementVNode("view", { class: "title" }, "手机号登录"),
        vue.createElementVNode("view", { class: "form-item" }, [
          vue.createElementVNode("text", { class: "label" }, "手机号"),
          vue.withDirectives(vue.createElementVNode(
            "input",
            {
              class: "input",
              type: "number",
              "onUpdate:modelValue": _cache[0] || (_cache[0] = ($event) => $data.phone = $event),
              placeholder: "请输入手机号",
              maxlength: "11"
            },
            null,
            512
            /* NEED_PATCH */
          ), [
            [vue.vModelText, $data.phone]
          ])
        ]),
        vue.createElementVNode("view", { class: "form-item" }, [
          vue.createElementVNode("text", { class: "label" }, "验证码"),
          vue.createElementVNode("view", { class: "code-input" }, [
            vue.withDirectives(vue.createElementVNode(
              "input",
              {
                class: "input code",
                type: "number",
                "onUpdate:modelValue": _cache[1] || (_cache[1] = ($event) => $data.code = $event),
                placeholder: "请输入验证码",
                maxlength: "6"
              },
              null,
              512
              /* NEED_PATCH */
            ), [
              [vue.vModelText, $data.code]
            ]),
            vue.createElementVNode("button", {
              class: "code-btn",
              onClick: _cache[2] || (_cache[2] = (...args) => $options.sendCode && $options.sendCode(...args)),
              disabled: $data.countdown > 0
            }, vue.toDisplayString($data.countdown > 0 ? `${$data.countdown}秒后重发` : "获取验证码"), 9, ["disabled"])
          ])
        ]),
        vue.createElementVNode("view", { class: "btn-group" }, [
          vue.createElementVNode("button", {
            class: "login-btn",
            onClick: _cache[3] || (_cache[3] = (...args) => $options.login && $options.login(...args)),
            disabled: $data.isSubmitting
          }, vue.toDisplayString($data.isSubmitting ? "登录中..." : "登录"), 9, ["disabled"]),
          vue.createElementVNode("button", {
            class: "cancel-btn",
            onClick: _cache[4] || (_cache[4] = (...args) => $options.cancel && $options.cancel(...args))
          }, " 取消 ")
        ])
      ])
    ]);
  }
  const PagesPhoneLoginPhoneLogin = /* @__PURE__ */ _export_sfc(_sfc_main$4, [["render", _sfc_render$3], ["__scopeId", "data-v-e0aec1e2"], ["__file", "E:/UniApp/CeshihaoTest/CeshihaoTest/pages/phone-login/phone-login.vue"]]);
  const _sfc_main$3 = {
    data() {
      return {
        isSubmitting: false
      };
    },
    methods: {
      /**
       * 微信登录方法
       * 流程：
       * 1. 调用uni.login()获取微信登录凭证code
       * 2. 将code发送到后端接口
       * 3. 后端使用code调用微信官方接口获取openid
       * 4. 后端生成token并返回用户信息
       * 5. 前端保存用户信息到缓存
       * 6. 登录成功后跳转到首页
       */
      async wechatLogin() {
        this.isSubmitting = true;
        try {
          formatAppLog("log", "at pages/wechat-login/wechat-login.vue:48", "开始微信登录，获取code...");
          const loginRes = await uni.login({
            provider: "weixin"
            // 指定使用微信登录
          });
          if (loginRes.errMsg !== "login:ok") {
            uni.showToast({ title: "获取微信登录凭证失败", icon: "none" });
            return;
          }
          const code = loginRes.code;
          formatAppLog("log", "at pages/wechat-login/wechat-login.vue:59", "获取微信登录凭证成功，code:", code);
          formatAppLog("log", "at pages/wechat-login/wechat-login.vue:62", "获取用户信息...");
          const userInfoRes = await uni.getUserInfo({
            provider: "weixin"
          });
          if (userInfoRes.errMsg !== "getUserInfo:ok") {
            uni.showToast({ title: "获取用户信息失败", icon: "none" });
            return;
          }
          const userInfo = userInfoRes.userInfo;
          formatAppLog("log", "at pages/wechat-login/wechat-login.vue:73", "获取用户信息成功:", userInfo);
          formatAppLog("log", "at pages/wechat-login/wechat-login.vue:76", "调用后端登录接口...");
          const app = getApp();
          const storageKey = app.globalData.userStorageSessionKey;
          const requestData = {
            code,
            userinfo: userInfo
          };
          const url = `${app.globalData.httpsdomain}/xiaochengxu/login.aspx/Login`;
          const res = await request(url, requestData, {
            loadingText: "登录中..."
          });
          formatAppLog("log", "at pages/wechat-login/wechat-login.vue:92", "后端登录接口返回信息:", res);
          if (!res.success) {
            uni.showToast({ title: `登录失败: ${res.message}`, icon: "none" });
            return;
          }
          formatAppLog("log", "at pages/wechat-login/wechat-login.vue:100", "组装用户信息...");
          const userData = {
            token: res.token || "",
            openid: res.openid,
            userid: res.userid,
            userinfo: {
              nickName: userInfo.nickName,
              avatarUrl: userInfo.avatarUrl,
              gender: userInfo.gender
            }
          };
          formatAppLog("log", "at pages/wechat-login/wechat-login.vue:113", "保存用户信息到缓存...");
          await uni.setStorage({ key: storageKey, data: userData });
          formatAppLog("log", "at pages/wechat-login/wechat-login.vue:115", "用户信息已缓存");
          uni.showToast({ title: "登录成功", icon: "success" });
          setTimeout(() => {
            uni.switchTab({ url: "/pages/index/index" });
          }, 1e3);
        } catch (error) {
          formatAppLog("error", "at pages/wechat-login/wechat-login.vue:124", "登录失败:", error);
          uni.showToast({ title: "登录失败，请重试", icon: "none" });
        } finally {
          this.isSubmitting = false;
        }
      }
    }
  };
  function _sfc_render$2(_ctx, _cache, $props, $setup, $data, $options) {
    return vue.openBlock(), vue.createElementBlock("view", { class: "container" }, [
      vue.createElementVNode("view", { class: "login-card" }, [
        vue.createElementVNode("view", { class: "title" }, "微信登录"),
        vue.createElementVNode("view", { class: "wechat-login-btn" }, [
          vue.createElementVNode("button", {
            class: "login-btn",
            onClick: _cache[0] || (_cache[0] = (...args) => $options.wechatLogin && $options.wechatLogin(...args)),
            disabled: $data.isSubmitting
          }, [
            vue.createElementVNode(
              "text",
              null,
              vue.toDisplayString($data.isSubmitting ? "登录中..." : "微信一键登录"),
              1
              /* TEXT */
            )
          ], 8, ["disabled"])
        ]),
        vue.createElementVNode("view", { class: "tips" }, [
          vue.createElementVNode("text", null, "点击按钮将使用微信账号登录")
        ])
      ])
    ]);
  }
  const PagesWechatLoginWechatLogin = /* @__PURE__ */ _export_sfc(_sfc_main$3, [["render", _sfc_render$2], ["__scopeId", "data-v-6d023c09"], ["__file", "E:/UniApp/CeshihaoTest/CeshihaoTest/pages/wechat-login/wechat-login.vue"]]);
  const _sfc_main$2 = {
    data() {
      return {
        // 协议勾选状态
        agreementChecked: [],
        isSubmitting: false,
        // 用户信息
        userInfo: null
      };
    },
    onLoad() {
      this.loadCachedUserInfo();
    },
    methods: {
      /**
       * 返回上一页
       */
      goBack() {
        uni.redirectTo({ url: "/pages/index/index" });
      },
      /**
       * 暂不登录
       */
      skipLogin() {
        uni.redirectTo({ url: "/pages/index/index" });
      },
      /**
       * 显示用户服务协议
       */
      showAgreement() {
        uni.showModal({
          title: "用户服务协议",
          content: "这里是用户服务协议内容...",
          showCancel: false
        });
      },
      /**
       * 显示隐私协议
       */
      showPrivacy() {
        uni.showModal({
          title: "隐私协议",
          content: "这里是隐私协议内容...",
          showCancel: false
        });
      },
      /**
       * 跳转到手机验证码登录
       */
      gotoSmsLogin() {
        uni.navigateTo({ url: "/pages/phone-login/phone-login" });
      },
      /**
       * 处理登录按钮点击
       */
      handleLoginClick() {
        if (!this.agreementChecked.includes("agree")) {
          uni.showToast({ title: "请先阅读并同意相关协议", icon: "none" });
          return false;
        }
      },
      /**
       * 读取缓存的用户信息
       */
      loadCachedUserInfo() {
        try {
          const app = getApp();
          const userInfoKey = app.globalData.userinfoSessionKey;
          const userInfoRes = uni.getStorageSync(userInfoKey);
          if (userInfoRes) {
            this.userInfo = userInfoRes;
            formatAppLog("log", "at pages/quick-login/quick-login.vue:153", "读取到缓存的用户信息:", this.userInfo);
          } else {
            formatAppLog("log", "at pages/quick-login/quick-login.vue:155", "未读取到缓存的用户信息");
            this.userInfo = null;
          }
        } catch (error) {
          formatAppLog("error", "at pages/quick-login/quick-login.vue:159", "读取用户信息缓存失败:", error);
          this.userInfo = null;
        }
      },
      /**
       * 协议勾选变化
       */
      agreementChange(e) {
        this.agreementChecked = e.detail.value;
      },
      /**
       * 微信手机号授权回调
       * @param {Object} e - 授权事件对象
       */
      async getPhoneNumber(e) {
        var _a, _b, _c, _d;
        formatAppLog("log", "at pages/quick-login/quick-login.vue:176", "getPhoneNumber 被调用");
        formatAppLog("log", "at pages/quick-login/quick-login.vue:177", "agreementChecked:", this.agreementChecked);
        if (!this.agreementChecked.includes("agree")) {
          formatAppLog("log", "at pages/quick-login/quick-login.vue:181", "用户未勾选协议");
          uni.showToast({ title: "请先阅读并同意相关协议", icon: "none" });
          return;
        }
        formatAppLog("log", "at pages/quick-login/quick-login.vue:186", "用户已勾选协议");
        if (!e.detail.code) {
          formatAppLog("log", "at pages/quick-login/quick-login.vue:190", "用户拒绝授权手机号");
          uni.showToast({ title: "您已拒绝授权手机号", icon: "none" });
          return;
        }
        formatAppLog("log", "at pages/quick-login/quick-login.vue:195", "用户已授权手机号，code:", e.detail.code);
        this.isSubmitting = true;
        try {
          const app = getApp();
          const requestData = {
            avatarUrl: ((_a = this.userInfo) == null ? void 0 : _a.avatarUrl) || "",
            nickName: ((_b = this.userInfo) == null ? void 0 : _b.nickName) || "",
            code: e.detail.code
            // 微信手机号授权code
          };
          const url = `${app.globalData.httpsdomain}/xiaochengxu/login.aspx/LoginForGetPhoneNumber`;
          const res = await request(url, requestData, {
            loadingText: "登录中..."
          });
          formatAppLog("log", "at pages/quick-login/quick-login.vue:215", "手机号登录返回信息:", res);
          if (!res.success) {
            uni.showToast({ title: `登录失败: ${res.message}`, icon: "none" });
            return;
          }
          const storageKey = app.globalData.userStorageSessionKey;
          const userData = {
            token: res.token || "",
            openid: res.openid,
            userid: res.userid,
            phone: res.phone,
            // 后端返回的手机号
            userinfo: {
              nickName: ((_c = this.userInfo) == null ? void 0 : _c.nickName) || "",
              avatarUrl: ((_d = this.userInfo) == null ? void 0 : _d.avatarUrl) || ""
            }
          };
          await uni.setStorage({ key: storageKey, data: userData });
          uni.showToast({ title: "登录成功", icon: "success" });
          setTimeout(() => {
            uni.redirectTo({ url: "/pages/index/index" });
          }, 1e3);
        } catch (error) {
          formatAppLog("error", "at pages/quick-login/quick-login.vue:248", "登录失败:", error);
          uni.showToast({ title: "登录失败，请重试", icon: "none" });
        } finally {
          this.isSubmitting = false;
        }
      }
    }
  };
  function _sfc_render$1(_ctx, _cache, $props, $setup, $data, $options) {
    return vue.openBlock(), vue.createElementBlock("view", { class: "container" }, [
      vue.createElementVNode("view", { class: "login-content" }, [
        vue.createElementVNode("view", { class: "header" }, [
          vue.createElementVNode("button", {
            class: "back-btn",
            onClick: _cache[0] || (_cache[0] = (...args) => $options.goBack && $options.goBack(...args))
          }, [
            vue.createElementVNode("text", { class: "back-icon" }, "←")
          ])
        ]),
        vue.createElementVNode("view", { class: "login-body" }, [
          vue.createElementVNode("view", { class: "app-info" }, [
            vue.createElementVNode("view", { class: "app-icon" }, [
              vue.createElementVNode("image", {
                src: "https://cravatar.cn/wp-content/uploads/sites/9/2021/07/4.png",
                mode: "aspectFill"
              })
            ]),
            vue.createElementVNode("view", { class: "app-name" }, "叶子日志")
          ]),
          vue.createElementVNode("view", { class: "auth-info" }, [
            vue.createElementVNode("view", { class: "auth-title" }, "该程序将获取以下授权："),
            vue.createElementVNode("view", { class: "auth-item" }, "获得您的手机号信息")
          ]),
          vue.createElementVNode("view", { class: "login-btn-container" }, [
            vue.createElementVNode("button", {
              class: vue.normalizeClass(["login-btn", { "disabled": !$data.agreementChecked.includes("agree") || $data.isSubmitting }]),
              disabled: $data.isSubmitting,
              "open-type": $data.agreementChecked.includes("agree") ? "getPhoneNumber" : "",
              onGetphonenumber: _cache[1] || (_cache[1] = (...args) => $options.getPhoneNumber && $options.getPhoneNumber(...args)),
              onClick: _cache[2] || (_cache[2] = (...args) => $options.handleLoginClick && $options.handleLoginClick(...args))
            }, vue.toDisplayString($data.isSubmitting ? "登录中..." : "手机号快捷登录/注册"), 43, ["disabled", "open-type"])
          ]),
          vue.createElementVNode("view", { class: "skip-btn-container" }, [
            vue.createElementVNode("button", {
              class: "skip-btn",
              onClick: _cache[3] || (_cache[3] = (...args) => $options.skipLogin && $options.skipLogin(...args))
            }, " 暂不登录 ")
          ]),
          vue.createElementVNode("view", { class: "agreement" }, [
            vue.createElementVNode(
              "checkbox-group",
              {
                onChange: _cache[6] || (_cache[6] = (...args) => $options.agreementChange && $options.agreementChange(...args))
              },
              [
                vue.createElementVNode("label", { class: "checkbox-label" }, [
                  vue.createElementVNode("checkbox", {
                    value: "agree",
                    checked: $data.agreementChecked.includes("agree")
                  }, null, 8, ["checked"]),
                  vue.createElementVNode("text", null, "我已阅读并同意"),
                  vue.createElementVNode("text", {
                    class: "agreement-link",
                    onClick: _cache[4] || (_cache[4] = (...args) => $options.showAgreement && $options.showAgreement(...args))
                  }, "《用户服务协议》"),
                  vue.createElementVNode("text", null, "和"),
                  vue.createElementVNode("text", {
                    class: "agreement-link",
                    onClick: _cache[5] || (_cache[5] = (...args) => $options.showPrivacy && $options.showPrivacy(...args))
                  }, "《隐私协议》")
                ])
              ],
              32
              /* NEED_HYDRATION */
            )
          ]),
          vue.createElementVNode("view", { class: "sms-login" }, [
            vue.createElementVNode("text", {
              class: "sms-login-link",
              onClick: _cache[7] || (_cache[7] = (...args) => $options.gotoSmsLogin && $options.gotoSmsLogin(...args))
            }, "使用手机验证码登录")
          ])
        ])
      ])
    ]);
  }
  const PagesQuickLoginQuickLogin = /* @__PURE__ */ _export_sfc(_sfc_main$2, [["render", _sfc_render$1], ["__scopeId", "data-v-a9602069"], ["__file", "E:/UniApp/CeshihaoTest/CeshihaoTest/pages/quick-login/quick-login.vue"]]);
  const _sfc_main$1 = {
    data() {
      return {
        downloadUrl: "",
        downloadProgress: 0,
        downloadedSize: 0,
        totalSize: 0,
        statusText: "准备下载...",
        downloadTask: null,
        canCancel: true,
        isDownloading: false
      };
    },
    onLoad(options) {
      formatAppLog("log", "at pages/update-progress/update-progress.vue:62", "更新进度页面加载，参数:", options);
      if (options.downloadUrl) {
        this.downloadUrl = decodeURIComponent(options.downloadUrl);
        formatAppLog("log", "at pages/update-progress/update-progress.vue:67", "下载地址:", this.downloadUrl);
        this.startDownload();
      } else {
        uni.showToast({
          title: "下载地址无效",
          icon: "none"
        });
        setTimeout(() => {
          uni.navigateBack();
        }, 1500);
      }
    },
    onUnload() {
      if (this.downloadTask && this.isDownloading) {
        this.downloadTask.abort();
        formatAppLog("log", "at pages/update-progress/update-progress.vue:85", "页面卸载，取消下载");
      }
    },
    methods: {
      /**
       * 开始下载
       */
      startDownload() {
        if (!this.downloadUrl) {
          uni.showToast({
            title: "下载地址无效",
            icon: "none"
          });
          return;
        }
        formatAppLog("log", "at pages/update-progress/update-progress.vue:101", "开始下载:", this.downloadUrl);
        this.isDownloading = true;
        this.statusText = "正在连接服务器...";
        this.downloadTask = uni.downloadFile({
          url: this.downloadUrl,
          success: (res) => {
            formatAppLog("log", "at pages/update-progress/update-progress.vue:109", "下载完成:", res.tempFilePath);
            this.isDownloading = false;
            this.statusText = "下载完成";
            formatAppLog("log", "at pages/update-progress/update-progress.vue:113", "uni.downloadFile返回的状态码：" + res.statusCode);
            if (res.statusCode === 200) {
              uni.getFileInfo({
                filePath: res.tempFilePath,
                success: (fileInfo) => {
                  formatAppLog("log", "at pages/update-progress/update-progress.vue:120", "下载文件大小:", fileInfo.size, "字节");
                  if (fileInfo.size > 0) {
                    this.installUpdate(res.tempFilePath);
                  } else {
                    this.statusText = "下载失败";
                    uni.showModal({
                      title: "下载失败",
                      content: "下载的文件大小为0，请检查服务器上是否存在该文件",
                      showCancel: false,
                      confirmText: "确定",
                      success: () => {
                        uni.navigateBack();
                      }
                    });
                  }
                },
                fail: () => {
                  formatAppLog("log", "at pages/update-progress/update-progress.vue:141", "无法获取文件信息，尝试安装");
                  this.installUpdate(res.tempFilePath);
                }
              });
            } else if (res.statusCode === 404) {
              this.statusText = "文件不存在";
              uni.showModal({
                title: "文件不存在",
                content: "服务器上不存在该版本的APK文件，请联系管理员上传文件",
                showCancel: false,
                confirmText: "确定",
                success: () => {
                  uni.navigateBack();
                }
              });
            } else {
              this.statusText = "下载失败";
              uni.showModal({
                title: "下载失败",
                content: "下载失败，状态码: " + res.statusCode + "\n请检查服务器上是否存在该文件",
                showCancel: false,
                confirmText: "确定",
                success: () => {
                  uni.navigateBack();
                }
              });
            }
          },
          fail: (error) => {
            formatAppLog("error", "at pages/update-progress/update-progress.vue:172", "下载失败:", error);
            this.isDownloading = false;
            this.statusText = "下载失败";
            uni.showModal({
              title: "下载失败",
              content: "下载失败: " + error.errMsg,
              showCancel: false,
              confirmText: "确定",
              success: () => {
                uni.navigateBack();
              }
            });
          }
        });
        this.downloadTask.onProgressUpdate((res) => {
          formatAppLog("log", "at pages/update-progress/update-progress.vue:191", "下载进度:", res.progress, "%", "已下载:", res.totalBytesWritten, "总大小:", res.totalBytesExpectedToWrite);
          this.downloadProgress = res.progress;
          this.downloadedSize = res.totalBytesWritten;
          this.totalSize = res.totalBytesExpectedToWrite;
          if (res.progress < 100) {
            this.statusText = "正在下载...";
          } else {
            this.statusText = "下载完成";
          }
        });
      },
      /**
       * 安装更新
       */
      installUpdate(filePath) {
        formatAppLog("log", "at pages/update-progress/update-progress.vue:210", "开始安装:", filePath);
        this.statusText = "正在安装...";
        plus.runtime.install(filePath);
        uni.showModal({
          title: "安装更新",
          content: '系统将弹出安装确认对话框，请点击"安装"按钮完成更新。\n\n安装完成后应用将自动重启。',
          showCancel: false,
          confirmText: "确定",
          success: () => {
            uni.navigateBack();
          }
        });
      },
      /**
       * 取消下载
       */
      cancelDownload() {
        if (this.downloadTask && this.isDownloading) {
          this.downloadTask.abort();
          this.isDownloading = false;
          this.statusText = "已取消下载";
          uni.showModal({
            title: "取消下载",
            content: "已取消下载更新",
            showCancel: false,
            confirmText: "确定",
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
        if (bytes === 0)
          return "0 B";
        const k = 1024;
        const sizes = ["B", "KB", "MB", "GB"];
        const i = Math.floor(Math.log(bytes) / Math.log(k));
        return Math.round(bytes / Math.pow(k, i) * 100) / 100 + " " + sizes[i];
      }
    }
  };
  function _sfc_render(_ctx, _cache, $props, $setup, $data, $options) {
    return vue.openBlock(), vue.createElementBlock("view", { class: "update-container" }, [
      vue.createElementVNode("view", { class: "update-content" }, [
        vue.createElementVNode("view", { class: "icon-container" }, [
          vue.createElementVNode("text", { class: "icon" }, "📥")
        ]),
        vue.createElementVNode("view", { class: "title" }, "正在下载更新"),
        vue.createElementVNode("view", { class: "progress-container" }, [
          vue.createElementVNode("progress", {
            percent: $data.downloadProgress,
            "stroke-width": "10",
            activeColor: "#007AFF",
            backgroundColor: "#E5E5E5",
            active: "",
            class: "progress-bar"
          }, null, 8, ["percent"])
        ]),
        vue.createElementVNode("view", { class: "progress-text" }, [
          vue.createElementVNode(
            "text",
            null,
            vue.toDisplayString($data.downloadProgress) + "%",
            1
            /* TEXT */
          )
        ]),
        vue.createElementVNode("view", { class: "status-text" }, [
          vue.createElementVNode(
            "text",
            null,
            vue.toDisplayString($data.statusText),
            1
            /* TEXT */
          )
        ]),
        $data.downloadedSize > 0 ? (vue.openBlock(), vue.createElementBlock("view", {
          key: 0,
          class: "size-text"
        }, [
          vue.createElementVNode(
            "text",
            null,
            "已下载: " + vue.toDisplayString($options.formatSize($data.downloadedSize)),
            1
            /* TEXT */
          )
        ])) : vue.createCommentVNode("v-if", true),
        $data.canCancel ? (vue.openBlock(), vue.createElementBlock("view", {
          key: 1,
          class: "cancel-btn",
          onClick: _cache[0] || (_cache[0] = (...args) => $options.cancelDownload && $options.cancelDownload(...args))
        }, [
          vue.createElementVNode("text", null, "取消下载")
        ])) : vue.createCommentVNode("v-if", true)
      ])
    ]);
  }
  const PagesUpdateProgressUpdateProgress = /* @__PURE__ */ _export_sfc(_sfc_main$1, [["render", _sfc_render], ["__scopeId", "data-v-a21582d5"], ["__file", "E:/UniApp/CeshihaoTest/CeshihaoTest/pages/update-progress/update-progress.vue"]]);
  __definePage("pages/index/index", PagesIndexIndex);
  __definePage("pages/news-list/news-list", PagesNewsListNewsList);
  __definePage("pages/GetUserinfo/GetUserinfo", PagesGetUserinfoGetUserinfo);
  __definePage("pages/mine/mine", PagesMineMine);
  __definePage("pages/info/info", PagesInfoInfo);
  __definePage("pages/phone-login/phone-login", PagesPhoneLoginPhoneLogin);
  __definePage("pages/wechat-login/wechat-login", PagesWechatLoginWechatLogin);
  __definePage("pages/quick-login/quick-login", PagesQuickLoginQuickLogin);
  __definePage("pages/update-progress/update-progress", PagesUpdateProgressUpdateProgress);
  const appUpdate = {
    /**
     * 检查并更新 App
     */
    checkAndUpdate(options = {}) {
      const {
        forceUpdate = false,
        showProgress = true,
        updateUrl = ""
      } = options;
      plus.runtime.getProperty(plus.runtime.appid, (widgetInfo) => {
        formatAppLog("log", "at utils/appUpdateAlternative.js:20", "当前应用信息:", widgetInfo);
        const currentVersion = widgetInfo.version;
        const currentVersionCode = parseInt(widgetInfo.versionCode);
        this.checkUpdateFromServer(currentVersion, currentVersionCode, {
          forceUpdate,
          showProgress,
          updateUrl
        });
      }, (error) => {
        formatAppLog("error", "at utils/appUpdateAlternative.js:31", "获取应用信息失败:", error);
      });
    },
    /**
     * 从服务器检查更新
     */
    checkUpdateFromServer(currentVersion, currentVersionCode, options) {
      const app = getApp();
      const updateUrl = options.updateUrl || `${app.globalData.httpsdomain}/xiaochengxu/login.aspx/CheckAppUpdate`;
      const platform = uni.getSystemInfoSync().platform === "ios" ? "ios" : "android";
      const requestData = {
        platform,
        currentVersion,
        currentVersionCode,
        appid: plus.runtime.appid
      };
      uni.request({
        url: updateUrl,
        method: "POST",
        data: requestData,
        success: (res) => {
          formatAppLog("log", "at utils/appUpdateAlternative.js:55", "检查更新接口返回:", res);
          if (res.statusCode === 200 && res.data && res.data.success) {
            const updateInfo = res.data;
            if (updateInfo && updateInfo.hasUpdate) {
              formatAppLog("log", "at utils/appUpdateAlternative.js:61", "发现新版本:", updateInfo);
              this.showUpdateDialog(updateInfo, options);
            } else {
              formatAppLog("log", "at utils/appUpdateAlternative.js:64", "当前已是最新版本");
              if (!options.forceUpdate) {
                uni.showToast({
                  title: "当前已是最新版本",
                  icon: "none"
                });
              }
            }
          } else {
            formatAppLog("error", "at utils/appUpdateAlternative.js:73", "检查更新接口返回错误:", res.data);
          }
        },
        fail: (error) => {
          formatAppLog("error", "at utils/appUpdateAlternative.js:77", "检查更新失败:", error);
          uni.showToast({
            title: "检查更新失败",
            icon: "none"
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
      const platform = uni.getSystemInfoSync().platform === "ios" ? "ios" : "android";
      const updateContent = updateInfo.updateContent || "修复已知问题，优化用户体验";
      if (forceUpdate || updateInfo.forceUpdate) {
        uni.showModal({
          title: "发现新版本",
          content: `新版本 ${updateInfo.version} 已发布，必须更新才能继续使用。

更新内容：
${updateContent}`,
          showCancel: false,
          confirmText: "立即更新",
          success: () => {
            this.handleUpdate(updateInfo, platform, showProgress);
          }
        });
      } else {
        uni.showModal({
          title: "发现新版本",
          content: `发现新版本 ${updateInfo.version}，是否立即更新？

更新内容：
${updateContent}`,
          confirmText: "立即更新",
          cancelText: "稍后更新",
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
      if (platform === "ios") {
        this.jumpToAppStore(updateInfo);
      } else {
        this.downloadAndInstall(updateInfo, showProgress);
      }
    },
    /**
     * 跳转到 App Store
     */
    jumpToAppStore(updateInfo) {
      const appStoreUrl = updateInfo.downloadUrl || updateInfo.appStoreUrl;
      if (!appStoreUrl) {
        uni.showToast({
          title: "App Store 地址无效",
          icon: "none"
        });
        return;
      }
      formatAppLog("log", "at utils/appUpdateAlternative.js:150", "跳转到 App Store:", appStoreUrl);
      plus.runtime.openURL(appStoreUrl, (error) => {
        if (error) {
          formatAppLog("error", "at utils/appUpdateAlternative.js:154", "跳转 App Store 失败:", error);
          uni.showToast({
            title: "跳转失败，请手动前往 App Store 更新",
            icon: "none"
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
          title: "下载地址无效",
          icon: "none"
        });
        return;
      }
      formatAppLog("log", "at utils/appUpdateAlternative.js:177", "使用系统浏览器下载:", downloadUrl);
      uni.showModal({
        title: "下载更新",
        content: "即将打开系统浏览器下载更新包，下载完成后请手动安装。",
        confirmText: "确定",
        cancelText: "取消",
        success: (res) => {
          if (res.confirm) {
            plus.runtime.openURL(downloadUrl, (error) => {
              if (error) {
                formatAppLog("error", "at utils/appUpdateAlternative.js:188", "打开浏览器失败:", error);
                uni.showToast({
                  title: "打开浏览器失败",
                  icon: "none"
                });
              } else {
                uni.showToast({
                  title: "已打开浏览器，请手动下载安装",
                  icon: "none",
                  duration: 3e3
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
          title: "下载地址无效",
          icon: "none"
        });
        return;
      }
      formatAppLog("log", "at utils/appUpdateAlternative.js:220", "开始下载更新包:", downloadUrl);
      const downloadTask = uni.downloadFile({
        url: downloadUrl,
        success: (res) => {
          formatAppLog("log", "at utils/appUpdateAlternative.js:226", "下载成功:", res.tempFilePath);
          if (res.statusCode === 200) {
            plus.runtime.install(res.tempFilePath, () => {
              formatAppLog("log", "at utils/appUpdateAlternative.js:231", "安装成功");
              uni.showModal({
                title: "更新完成",
                content: "新版本已安装完成，需要重启应用才能生效。",
                showCancel: false,
                confirmText: "立即重启",
                success: () => {
                  plus.runtime.restart();
                }
              });
            }, (error) => {
              formatAppLog("error", "at utils/appUpdateAlternative.js:243", "安装失败:", error);
              uni.showToast({
                title: "安装失败: " + error.message,
                icon: "none"
              });
            });
          } else {
            formatAppLog("error", "at utils/appUpdateAlternative.js:251", "下载失败，状态码:", res.statusCode);
            uni.showToast({
              title: "下载失败，状态码: " + res.statusCode,
              icon: "none"
            });
          }
        },
        fail: (error) => {
          formatAppLog("error", "at utils/appUpdateAlternative.js:260", "下载失败:", error);
          uni.showToast({
            title: "下载失败: " + error.errMsg,
            icon: "none"
          });
        }
      });
      if (showProgress) {
        let lastProgress = 0;
        let lastUpdateTime = 0;
        downloadTask.onProgressUpdate((res) => {
          formatAppLog("log", "at utils/appUpdateAlternative.js:275", "下载进度:", res.progress, "%");
          const now = Date.now();
          const shouldUpdate = res.progress - lastProgress >= 10 || now - lastUpdateTime >= 1e3;
          if (shouldUpdate) {
            lastProgress = res.progress;
            lastUpdateTime = now;
            uni.showToast({
              title: `下载中 ${res.progress}%`,
              icon: "none",
              duration: 1e3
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
          title: "下载地址无效",
          icon: "none"
        });
        return;
      }
      formatAppLog("log", "at utils/appUpdateAlternative.js:310", "开始下载更新包:", downloadUrl);
      if (showProgress) {
        uni.showToast({
          title: "正在下载更新包，请稍候...",
          icon: "loading",
          duration: 0
        });
      }
      uni.downloadFile({
        url: downloadUrl,
        success: (res) => {
          formatAppLog("log", "at utils/appUpdateAlternative.js:325", "下载成功:", res.tempFilePath);
          uni.hideToast();
          if (res.statusCode === 200) {
            plus.runtime.install(res.tempFilePath, () => {
              formatAppLog("log", "at utils/appUpdateAlternative.js:333", "安装成功");
              uni.showModal({
                title: "更新完成",
                content: "新版本已安装完成，需要重启应用才能生效。",
                showCancel: false,
                confirmText: "立即重启",
                success: () => {
                  plus.runtime.restart();
                }
              });
            }, (error) => {
              formatAppLog("error", "at utils/appUpdateAlternative.js:345", "安装失败:", error);
              uni.showToast({
                title: "安装失败: " + error.message,
                icon: "none"
              });
            });
          } else {
            formatAppLog("error", "at utils/appUpdateAlternative.js:353", "下载失败，状态码:", res.statusCode);
            uni.showToast({
              title: "下载失败，状态码: " + res.statusCode,
              icon: "none"
            });
          }
        },
        fail: (error) => {
          formatAppLog("error", "at utils/appUpdateAlternative.js:362", "下载失败:", error);
          uni.hideToast();
          uni.showToast({
            title: "下载失败: " + error.errMsg,
            icon: "none"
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
          title: "下载地址无效",
          icon: "none"
        });
        return;
      }
      formatAppLog("log", "at utils/appUpdateAlternative.js:389", "开始下载更新包:", downloadUrl);
      uni.navigateTo({
        url: `/pages/update-progress/update-progress?downloadUrl=${encodeURIComponent(downloadUrl)}`
      });
    },
    /**
     * 默认下载方法（使用方案4：自定义进度页面）
     */
    downloadAndInstall(updateInfo, showProgress = true) {
      this.downloadAndInstall_CustomPage(updateInfo, showProgress);
    }
  };
  const _sfc_main = {
    globalData: {
      userStorageSessionKey: "openid",
      userinfoSessionKey: "userinfo",
      indexpageurl: "/pages/index/index",
      loginuserdata: null,
      userInfo: null,
      //httpsdomain: "http://localhost:8005"
      httpsdomain: "http://192.168.110.149:8005"
      //httpsdomain: "http://treelogapp.fjbiology.com"
    },
    onLaunch: function() {
      formatAppLog("log", "at App.vue:17", "App Launch");
      const app = getApp();
      const updateUrl = `${app.globalData.httpsdomain}/appupdate/appupdate.aspx/CheckAppUpdate`;
      setTimeout(() => {
        appUpdate.checkAndUpdate({
          forceUpdate: false,
          showProgress: true,
          updateUrl
        });
      }, 3e3);
    },
    onShow: function() {
      formatAppLog("log", "at App.vue:65", "App Show");
    },
    onHide: function() {
      formatAppLog("log", "at App.vue:68", "App Hide");
    }
  };
  const App = /* @__PURE__ */ _export_sfc(_sfc_main, [["__file", "E:/UniApp/CeshihaoTest/CeshihaoTest/App.vue"]]);
  function createApp() {
    const app = vue.createVueApp(App);
    return {
      app
    };
  }
  const { app: __app__, Vuex: __Vuex__, Pinia: __Pinia__ } = createApp();
  uni.Vuex = __Vuex__;
  uni.Pinia = __Pinia__;
  __app__.provide("__globalStyles", __uniConfig.styles);
  __app__._component.mpType = "app";
  __app__._component.render = () => {
  };
  __app__.mount("#app");
})(Vue);
