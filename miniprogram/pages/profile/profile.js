// profile.js
const STORAGE_KEY = 'userProfile';

Page({
  data: {
    city: '北京',
    gender: '男生',
    description: '身高175cm，偏瘦，喜欢运动休闲风格和日系穿搭'
  },

  onLoad() {
    this.loadProfile();
  },

  onShow() {
    if (typeof this.getTabBar === 'function' && this.getTabBar()) {
      this.getTabBar().setData({
        selected: 1
      });
    }
    this.loadProfile();
  },

  loadProfile() {
    const profile = wx.getStorageSync(STORAGE_KEY);
    if (profile) {
      this.setData({
        city: profile.city || this.data.city,
        gender: profile.gender || this.data.gender,
        description: profile.description || this.data.description
      });
    }
  },

  saveProfile() {
    const profile = {
      city: this.data.city,
      gender: this.data.gender,
      description: this.data.description
    };
    wx.setStorageSync(STORAGE_KEY, profile);
  },

  /**
   * 编辑城市
   */
  editCity() {
    const that = this;
    wx.showModal({
      title: '修改城市',
      editable: true,
      placeholderText: '请输入城市名称',
      content: this.data.city,
      success: function(res) {
        if (res.confirm && res.content) {
          that.setData({
            city: res.content.trim()
          });
          that.saveProfile();
          wx.showToast({
            title: '修改成功',
            icon: 'success'
          });
        }
      }
    });
  },

  /**
   * 编辑性别
   */
  editGender() {
    const that = this;
    wx.showActionSheet({
      itemList: ['男生', '女生'],
      success: function(res) {
        const genderList = ['男生', '女生'];
        that.setData({
          gender: genderList[res.tapIndex]
        });
        that.saveProfile();
        wx.showToast({
          title: '修改成功',
          icon: 'success'
        });
      }
    });
  },

  /**
   * 编辑个人描述
   */
  editDescription() {
    const that = this;
    wx.showModal({
      title: '编辑个人描述',
      editable: true,
      placeholderText: '请输入个人描述',
      content: this.data.description,
      success: function(res) {
        if (res.confirm && res.content) {
          that.setData({
            description: res.content.trim()
          });
          that.saveProfile();
          wx.showToast({
            title: '修改成功',
            icon: 'success'
          });
        }
      }
    });
  },

  /**
   * 我的收藏
   */
  goToFavorites() {
    wx.showToast({
      title: '功能开发中',
      icon: 'none'
    });
  },

  /**
   * 穿搭历史
   */
  goToHistory() {
    wx.showToast({
      title: '功能开发中',
      icon: 'none'
    });
  },

  /**
   * 风格偏好
   */
  goToStylePreference() {
    wx.showToast({
      title: '功能开发中',
      icon: 'none'
    });
  },

  /**
   * 提醒设置
   */
  goToReminder() {
    wx.showToast({
      title: '功能开发中',
      icon: 'none'
    });
  },

  /**
   * 隐私政策
   */
  showPrivacy() {
    wx.showModal({
      title: '隐私政策',
      content: '我们重视您的隐私保护，会严格保护您的个人信息安全。',
      showCancel: false
    });
  },

  /**
   * 关于我们
   */
  showAbout() {
    wx.showModal({
      title: '关于我们',
      content: '天气 OOTD v1.0.0\n\n让每一天都穿得精彩\n\n根据天气智能推荐穿搭，做最懂你的穿搭助手。',
      showCancel: false
    });
  },

  /**
   * 意见反馈
   */
  showFeedback() {
    wx.showModal({
      title: '意见反馈',
      editable: true,
      placeholderText: '请输入您的建议',
      success: function(res) {
        if (res.confirm && res.content) {
          wx.showToast({
            title: '感谢您的反馈',
            icon: 'success'
          });
        }
      }
    });
  }
})

