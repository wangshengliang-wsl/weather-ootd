// index.js
const STORAGE_KEY = 'userProfile';

Page({
  data: {
    // 城市和天气信息
    city: '北京',
    temperature: 25,
    weatherDesc: '大部分晴朗',
    precipitation: 4,
    humidity: 61,
    uvIndex: 7,
    
    // 未来7天天气预报
    forecastList: [
      { icon: '🌤️', temp: 22, date: 'Friday, 1 Nov', desc: '多云' },
      { icon: '🌧️', temp: 19, date: 'Sunday, 3 Nov', desc: '小雨' },
      { icon: '🌤️', temp: 25, date: 'Saturday, 2 Nov', desc: '晴转多云' },
      { icon: '⛈️', temp: 20, date: 'Monday, 4 Nov', desc: '中雨' }
    ],
    
    // 穿搭风格列表
    styleList: [
      '运动休闲风',
      '商务精英风',
      '日系潮流风',
      '韩系简约风',
      '学院风',
      '街头嘻哈风',
      '户外机能风',
      '复古文艺风',
      '极简主义风',
      '工装风'
    ],
    
    // 当前选中的风格
    selectedStyle: 0,

    userProfile: null,

    // Popup 相关
    showPopup: false,
    selectedStyleName: '运动休闲风',
    ootdAdvice: {
      top: '浅色运动卫衣或短袖T恤，透气舒适',
      bottom: '运动长裤或束脚裤，方便活动',
      shoes: '白色运动鞋，经典百搭',
      accessories: '棒球帽和运动腰包，增添时尚感'
    },
    ootdImages: [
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
  },

  onLoad() {
    // 页面加载时的初始化
    this.updateGreeting();
    // 延迟检查，避免页面还没渲染就跳转
    setTimeout(() => {
      const profile = wx.getStorageSync(STORAGE_KEY);
      if (!profile || !profile.city || !profile.gender || !profile.description) {
        wx.redirectTo({
          url: '/pages/onboarding/onboarding'
        });
        return;
      }
      this.loadProfile();
    }, 100);
  },

  onShow() {
    if (typeof this.getTabBar === 'function' && this.getTabBar()) {
      this.getTabBar().setData({
        selected: 0
      });
    }
    // 检查用户资料
    const profile = wx.getStorageSync(STORAGE_KEY);
    if (profile && profile.city && profile.gender && profile.description) {
      this.loadProfile();
    }
  },

  checkUserProfile() {
    const profile = wx.getStorageSync(STORAGE_KEY);
    if (!profile || !profile.city || !profile.gender || !profile.description) {
      return false;
    }
    this.setData({ userProfile: profile });
    return true;
  },

  loadProfile() {
    const profile = wx.getStorageSync(STORAGE_KEY);
    if (profile && profile.city && profile.gender) {
      this.setData({ userProfile: profile });
    }
  },

  /**
   * 更新问候语（根据时间）
   */
  updateGreeting() {
    const hour = new Date().getHours();
    let greeting = '早上好';
    
    if (hour >= 12 && hour < 18) {
      greeting = '下午好';
    } else if (hour >= 18) {
      greeting = '晚上好';
    }
    
    // 可以通过 setData 更新问候语
    // this.setData({ greeting });
  },

  /**
   * 选择穿搭风格
   */
  onStyleSelect(e) {
    const index = e.currentTarget.dataset.index;
    this.setData({
      selectedStyle: index,
      selectedStyleName: this.data.styleList[index]
    });
  },

  /**
   * 生成 OOTD
   */
  onGenerate() {
    const selectedStyleName = this.data.styleList[this.data.selectedStyle];
    
    wx.showLoading({
      title: '生成中...',
    });
    
    // 模拟生成过程
    setTimeout(() => {
      wx.hideLoading();
      
      // 根据选中的风格生成不同的建议
      const adviceMap = {
        '运动休闲风': {
          top: '浅色运动卫衣或短袖T恤，透气舒适',
          bottom: '运动长裤或束脚裤，方便活动',
          shoes: '白色运动鞋，经典百搭',
          accessories: '棒球帽和运动腰包，增添时尚感'
        },
        '商务精英风': {
          top: '白色衬衫或Polo衫，简洁干练',
          bottom: '深色西裤或卡其裤，正式得体',
          shoes: '商务皮鞋或乐福鞋，彰显品味',
          accessories: '商务手表和公文包，专业形象'
        },
        '日系潮流风': {
          top: '宽松T恤或衬衫，层次感强',
          bottom: '宽松直筒裤或工装裤，舒适随性',
          shoes: '帆布鞋或复古跑鞋，日系经典',
          accessories: '渔夫帽和帆布包，日系标配'
        },
        '韩系简约风': {
          top: '基础款T恤或针织衫，简约大方',
          bottom: '修身牛仔裤或休闲裤，线条流畅',
          shoes: '小白鞋或板鞋，百搭经典',
          accessories: '简约背包和配饰，韩系风格'
        },
        '学院风': {
          top: '格子衬衫或针织背心，学院气息',
          bottom: '卡其裤或牛仔裤，青春活力',
          shoes: '帆布鞋或牛津鞋，学院经典',
          accessories: '双肩包和眼镜，学生气质'
        }
      };

      const advice = adviceMap[selectedStyleName] || adviceMap['运动休闲风'];
      
      this.setData({
        showPopup: true,
        selectedStyleName: selectedStyleName,
        ootdAdvice: advice
      });
    }, 1500);
  },

  /**
   * 关闭 Popup
   */
  onClosePopup() {
    this.setData({
      showPopup: false
    });
  },

  /**
   * 重新生成 OOTD
   */
  onRegenerateOOTD() {
    this.setData({
      showPopup: false
    });
    // 延迟后重新生成
    setTimeout(() => {
      this.onGenerate();
    }, 300);
  },

  /**
   * 收藏搭配
   */
  onFavoriteOOTD() {
    wx.showToast({
      title: '收藏成功',
      icon: 'success'
    });
    // TODO: 保存到收藏列表
  },

  /**
   * 获取天气数据（后续可接入真实天气API）
   */
  fetchWeatherData() {
    // TODO: 调用天气API获取实际数据
    wx.request({
      url: 'your-weather-api-endpoint',
      success: (res) => {
        this.setData({
          temperature: res.data.temperature,
          weatherDesc: res.data.description,
          // ... 其他天气数据
        });
      },
      fail: (err) => {
        console.error('获取天气数据失败', err);
      }
    });
  }
})
