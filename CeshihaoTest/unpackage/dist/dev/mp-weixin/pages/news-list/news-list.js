"use strict";
const common_vendor = require("../../common/vendor.js");
const tabBar = () => "../../components/tabBar.js";
const _sfc_main = {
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
if (!Array) {
  const _component_tabBar = common_vendor.resolveComponent("tabBar");
  _component_tabBar();
}
function _sfc_render(_ctx, _cache, $props, $setup, $data, $options) {
  return common_vendor.e({
    a: $data.newsList.length > 0
  }, $data.newsList.length > 0 ? {
    b: common_vendor.f($data.newsList, (item, index, i0) => {
      return {
        a: item.img,
        b: common_vendor.t(item.title),
        c: common_vendor.t(item.desc),
        d: index
      };
    })
  } : {}, {
    c: $data.loading
  }, $data.loading ? {} : {}, {
    d: !$data.loading && $data.hasMore
  }, !$data.loading && $data.hasMore ? {} : {}, {
    e: !$data.loading && !$data.hasMore
  }, !$data.loading && !$data.hasMore ? {} : {}, {
    f: common_vendor.p({
      active: "news"
    })
  });
}
const MiniProgramPage = /* @__PURE__ */ common_vendor._export_sfc(_sfc_main, [["render", _sfc_render]]);
wx.createPage(MiniProgramPage);
//# sourceMappingURL=../../../.sourcemap/mp-weixin/pages/news-list/news-list.js.map
