// components/ootd-popup/ootd-popup.js
Component({
  properties: {
    show: {
      type: Boolean,
      value: false
    },
    styleName: {
      type: String,
      value: '运动休闲风'
    },
    city: {
      type: String,
      value: '北京'
    },
    temperature: {
      type: Number,
      value: 25
    },
    weatherDesc: {
      type: String,
      value: '晴朗'
    },
    advice: {
      type: Object,
      value: {
        top: '浅色运动卫衣或短袖T恤，透气舒适',
        bottom: '运动长裤或束脚裤，方便活动',
        shoes: '白色运动鞋，经典百搭',
        accessories: '棒球帽和运动腰包，增添时尚感'
      }
    },
    images: {
      type: Array,
      value: [
        {
          url: 'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=800&h=1000&fit=crop',
          title: '灰色卫衣 + 黑色运动裤',
          desc: '经典配色，简约大方'
        },
        {
          url: 'https://images.unsplash.com/photo-1490367532201-b9bc1dc483f6?w=800&h=1000&fit=crop',
          title: '白色T恤 + 牛仔裤',
          desc: '清爽休闲，活力满满'
        },
        {
          url: 'https://images.unsplash.com/photo-1516826957135-700dedea698c?w=800&h=1000&fit=crop',
          title: '运动夹克 + 束脚裤',
          desc: '时尚运动，潮流十足'
        }
      ]
    }
  },

  data: {
    currentIndex: 0
  },

  methods: {
    onClose() {
      this.triggerEvent('close');
    },

    stopPropagation() {
      // 阻止事件冒泡
    },

    preventMove() {
      // 阻止滚动穿透
      return false;
    },

    onRegenerate() {
      this.triggerEvent('regenerate');
    },

    onFavorite() {
      this.triggerEvent('favorite');
    },

    onCarouselScroll(e) {
      const scrollLeft = e.detail.scrollLeft;
      const systemInfo = wx.getSystemInfoSync();
      const windowWidth = systemInfo.windowWidth;
      // 每个item宽度 = 654rpx + 32rpx(gap) = 686rpx
      const rpxToPx = windowWidth / 750;
      const itemWidth = 686 * rpxToPx;
      const index = Math.round(scrollLeft / itemWidth);
      if (index >= 0 && index < this.data.images.length) {
        this.setData({
          currentIndex: index
        });
      }
    }
  }
})

