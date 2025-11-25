// onboarding.js
const STORAGE_KEY = 'userProfile';
const DEFAULT_DESCRIPTION = '身高175cm，偏瘦，喜欢运动休闲风格和日系穿搭';

Page({
  data: {
    city: '',
    gender: '男生',
    description: ''
  },

  onLoad() {
    const storedProfile = wx.getStorageSync(STORAGE_KEY);
    if (storedProfile) {
      this.setData({
        city: storedProfile.city || '',
        gender: storedProfile.gender || '男生',
        description: storedProfile.description || ''
      });
    }
  },

  onCityInput(e) {
    this.setData({ city: e.detail.value });
  },

  onDescriptionInput(e) {
    this.setData({ description: e.detail.value });
  },

  onGenderSelect(e) {
    const gender = e.currentTarget.dataset.gender;
    this.setData({ gender });
  },

  handleStart() {
    if (!this.data.city.trim()) {
      wx.showToast({
        title: '请填写城市',
        icon: 'none'
      });
      return;
    }
    this.saveProfile();
    wx.showToast({
      title: '保存成功',
      icon: 'success',
      duration: 1000
    });
    setTimeout(() => {
      wx.switchTab({
        url: '/pages/index/index'
      });
    }, 800);
  },

  handleSkip() {
    if (!this.data.city) {
      this.setData({ city: '北京' });
    }
    if (!this.data.description) {
      this.setData({ description: DEFAULT_DESCRIPTION });
    }
    this.saveProfile();
    wx.switchTab({
      url: '/pages/index/index'
    });
  },

  saveProfile() {
    const profile = {
      city: this.data.city.trim() || '北京',
      gender: this.data.gender,
      description: this.data.description.trim() || DEFAULT_DESCRIPTION
    };
    wx.setStorageSync(STORAGE_KEY, profile);
  }
});

