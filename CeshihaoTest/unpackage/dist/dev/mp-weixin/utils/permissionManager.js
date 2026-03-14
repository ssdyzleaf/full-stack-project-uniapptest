"use strict";
const common_vendor = require("../common/vendor.js");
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
      common_vendor.index.__f__("error", "at utils/permissionManager.js:23", "权限请求失败:", error);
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
      common_vendor.index.getSetting({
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
      common_vendor.index.authorize({
        scope,
        success: () => {
          common_vendor.index.__f__("log", "at utils/permissionManager.js:57", `${permissionName}授权成功`);
          resolve(true);
        },
        fail: () => {
          common_vendor.index.__f__("log", "at utils/permissionManager.js:61", `${permissionName}授权失败`);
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
    common_vendor.index.showModal({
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
    common_vendor.index.openSetting({
      success: (res) => {
        if (res.authSetting[scope] === true) {
          common_vendor.index.__f__("log", "at utils/permissionManager.js:99", "权限已开启");
          resolve(true);
        } else {
          common_vendor.index.__f__("log", "at utils/permissionManager.js:102", "权限未开启");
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
   *                 uni.__f__('log','at utils/permissionManager.js:125','保存成功');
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
   *                 uni.__f__('log','at utils/permissionManager.js:149','拍照成功', res.tempFilePaths[0]);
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
   *                 uni.__f__('log','at utils/permissionManager.js:172','位置信息', res);
   *             }
   *         });
   *     }
   * }
   */
  static async requestLocation() {
    return new Promise((resolve) => {
      this.requestLocationForMP(resolve);
    });
  }
  /**
   * 微信小程序端请求位置权限
   * @param {Function} resolve - Promise resolve
   */
  static requestLocationForMP(resolve) {
    common_vendor.index.getLocation({
      type: "wgs84",
      success: (res) => {
        common_vendor.index.__f__("log", "at utils/permissionManager.js:200", "小程序位置授权成功", res);
        resolve(true);
      },
      fail: (err) => {
        common_vendor.index.__f__("log", "at utils/permissionManager.js:204", "小程序位置授权失败", err);
        let content = '需要位置权限才能获取当前位置信息。\n\n请点击"去设置"开启位置权限。';
        if (err.errMsg && err.errMsg.includes("auth deny")) {
          content = '您拒绝了位置权限。\n\n如需使用位置功能，请点击"去设置"开启位置权限。';
        } else if (err.errMsg && err.errMsg.includes("no permission")) {
          content = '没有位置权限。\n\n请点击"去设置"开启位置权限。';
        }
        common_vendor.index.showModal({
          title: "位置权限",
          content,
          confirmText: "去设置",
          cancelText: "取消",
          success: (res) => {
            if (res.confirm) {
              common_vendor.index.openSetting({
                success: (settingRes) => {
                  if (settingRes.authSetting["scope.userLocation"]) {
                    common_vendor.index.__f__("log", "at utils/permissionManager.js:224", "位置权限已开启");
                    resolve(true);
                  } else {
                    common_vendor.index.__f__("log", "at utils/permissionManager.js:227", "位置权限未开启");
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
    common_vendor.index.getLocation({
      type: "wgs84",
      success: (res) => {
        common_vendor.index.__f__("log", "at utils/permissionManager.js:252", "App端位置授权成功", res);
        resolve(true);
      },
      fail: (err) => {
        common_vendor.index.__f__("log", "at utils/permissionManager.js:256", "App端位置授权失败", err);
        common_vendor.index.showModal({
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
      common_vendor.index.__f__("error", "at utils/permissionManager.js:292", "打开设置页面失败:", error);
      common_vendor.index.showToast({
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
   *                 uni.__f__('log','at utils/permissionManager.js:312','录音开始');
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
   *                 uni.__f__('log','at utils/permissionManager.js:334','联系人信息', res);
   *             }
   *         });
   *     }
   * }
   */
  static async requestAddressBook() {
    return this.requestPermission("scope.addressBook", "通讯录");
  }
}
exports.PermissionManager = PermissionManager;
//# sourceMappingURL=../../.sourcemap/mp-weixin/utils/permissionManager.js.map
