"use strict";
const common_vendor = require("../../common/vendor.js");
const _sfc_main = {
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
    common_vendor.index.__f__("log", "at pages/update-progress/update-progress.vue:62", "更新进度页面加载，参数:", options);
    if (options.downloadUrl) {
      this.downloadUrl = decodeURIComponent(options.downloadUrl);
      common_vendor.index.__f__("log", "at pages/update-progress/update-progress.vue:67", "下载地址:", this.downloadUrl);
      this.startDownload();
    } else {
      common_vendor.index.showToast({
        title: "下载地址无效",
        icon: "none"
      });
      setTimeout(() => {
        common_vendor.index.navigateBack();
      }, 1500);
    }
  },
  onUnload() {
    if (this.downloadTask && this.isDownloading) {
      this.downloadTask.abort();
      common_vendor.index.__f__("log", "at pages/update-progress/update-progress.vue:85", "页面卸载，取消下载");
    }
  },
  methods: {
    /**
     * 开始下载
     */
    startDownload() {
      if (!this.downloadUrl) {
        common_vendor.index.showToast({
          title: "下载地址无效",
          icon: "none"
        });
        return;
      }
      common_vendor.index.__f__("log", "at pages/update-progress/update-progress.vue:101", "开始下载:", this.downloadUrl);
      this.isDownloading = true;
      this.statusText = "正在连接服务器...";
      this.downloadTask = common_vendor.index.downloadFile({
        url: this.downloadUrl,
        success: (res) => {
          common_vendor.index.__f__("log", "at pages/update-progress/update-progress.vue:109", "下载完成:", res.tempFilePath);
          this.isDownloading = false;
          this.statusText = "下载完成";
          common_vendor.index.__f__("log", "at pages/update-progress/update-progress.vue:113", "uni.downloadFile返回的状态码：" + res.statusCode);
          if (res.statusCode === 200) {
            common_vendor.index.getFileInfo({
              filePath: res.tempFilePath,
              success: (fileInfo) => {
                common_vendor.index.__f__("log", "at pages/update-progress/update-progress.vue:120", "下载文件大小:", fileInfo.size, "字节");
                if (fileInfo.size > 0) {
                  this.installUpdate(res.tempFilePath);
                } else {
                  this.statusText = "下载失败";
                  common_vendor.index.showModal({
                    title: "下载失败",
                    content: "下载的文件大小为0，请检查服务器上是否存在该文件",
                    showCancel: false,
                    confirmText: "确定",
                    success: () => {
                      common_vendor.index.navigateBack();
                    }
                  });
                }
              },
              fail: () => {
                common_vendor.index.__f__("log", "at pages/update-progress/update-progress.vue:141", "无法获取文件信息，尝试安装");
                this.installUpdate(res.tempFilePath);
              }
            });
          } else if (res.statusCode === 404) {
            this.statusText = "文件不存在";
            common_vendor.index.showModal({
              title: "文件不存在",
              content: "服务器上不存在该版本的APK文件，请联系管理员上传文件",
              showCancel: false,
              confirmText: "确定",
              success: () => {
                common_vendor.index.navigateBack();
              }
            });
          } else {
            this.statusText = "下载失败";
            common_vendor.index.showModal({
              title: "下载失败",
              content: "下载失败，状态码: " + res.statusCode + "\n请检查服务器上是否存在该文件",
              showCancel: false,
              confirmText: "确定",
              success: () => {
                common_vendor.index.navigateBack();
              }
            });
          }
        },
        fail: (error) => {
          common_vendor.index.__f__("error", "at pages/update-progress/update-progress.vue:172", "下载失败:", error);
          this.isDownloading = false;
          this.statusText = "下载失败";
          common_vendor.index.showModal({
            title: "下载失败",
            content: "下载失败: " + error.errMsg,
            showCancel: false,
            confirmText: "确定",
            success: () => {
              common_vendor.index.navigateBack();
            }
          });
        }
      });
      this.downloadTask.onProgressUpdate((res) => {
        common_vendor.index.__f__("log", "at pages/update-progress/update-progress.vue:191", "下载进度:", res.progress, "%", "已下载:", res.totalBytesWritten, "总大小:", res.totalBytesExpectedToWrite);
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
      common_vendor.index.__f__("log", "at pages/update-progress/update-progress.vue:210", "开始安装:", filePath);
      this.statusText = "正在安装...";
    },
    /**
     * 取消下载
     */
    cancelDownload() {
      if (this.downloadTask && this.isDownloading) {
        this.downloadTask.abort();
        this.isDownloading = false;
        this.statusText = "已取消下载";
        common_vendor.index.showModal({
          title: "取消下载",
          content: "已取消下载更新",
          showCancel: false,
          confirmText: "确定",
          success: () => {
            common_vendor.index.navigateBack();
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
  return common_vendor.e({
    a: $data.downloadProgress,
    b: common_vendor.t($data.downloadProgress),
    c: common_vendor.t($data.statusText),
    d: $data.downloadedSize > 0
  }, $data.downloadedSize > 0 ? {
    e: common_vendor.t($options.formatSize($data.downloadedSize))
  } : {}, {
    f: $data.canCancel
  }, $data.canCancel ? {
    g: common_vendor.o((...args) => $options.cancelDownload && $options.cancelDownload(...args))
  } : {});
}
const MiniProgramPage = /* @__PURE__ */ common_vendor._export_sfc(_sfc_main, [["render", _sfc_render], ["__scopeId", "data-v-a21582d5"]]);
wx.createPage(MiniProgramPage);
//# sourceMappingURL=../../../.sourcemap/mp-weixin/pages/update-progress/update-progress.js.map
