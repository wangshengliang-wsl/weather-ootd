# TabBar 图标说明

由于微信小程序的 tabBar 需要本地图标文件，请添加以下图标文件到此目录：

## 需要的图标文件：

1. `tab-ootd.png` - OOTD 未选中状态图标（灰色）
2. `tab-ootd-active.png` - OOTD 选中状态图标（蓝色）
3. `tab-profile.png` - 我的未选中状态图标（灰色）
4. `tab-profile-active.png` - 我的选中状态图标（蓝色）

## 图标规格：
- 尺寸：81px * 81px
- 格式：PNG
- 大小：不超过 40KB

## 临时方案：
如果暂时没有图标，可以在 app.json 中的 tabBar 配置里去掉 iconPath 和 selectedIconPath，只使用文字标签。

