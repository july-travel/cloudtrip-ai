# 云途智行 · 安卓版（Android）打包与国内应用商店上架完整指南

> **重要提醒（C 盘空间保护）**：Android Studio、Android SDK 与 Gradle 缓存默认会占用 C 盘 8–12 GB 空间。请务必按下方步骤全部安装和配置到 **D 盘**！

---

## 一、环境准备（全部装到 D 盘，零占用 C 盘）

1. **安装 Node.js LTS**：安装路径选 `D:\nodejs\`
2. **安装 Android Studio**：安装路径选 `D:\Android\AndroidStudio\`，首次引导时将 Android SDK 路径改为 `D:\Android\Sdk`
3. **配置 D 盘缓存环境变量（PowerShell 一次性执行）**：
   ```powershell
   [Environment]::SetEnvironmentVariable("ANDROID_HOME", "D:\Android\Sdk", "User")
   [Environment]::SetEnvironmentVariable("GRADLE_USER_HOME", "D:\Android\.gradle", "User")
   npm config set cache "D:\npm-cache" --global
   ```
   设置完重启终端生效。

---

## 二、把当前项目打包成原生 Android APK / AAB

在 `D:\AntigravityProjects\cloudtrip-ai` 打开终端执行：

```bash
# 1. 安装 Capacitor 原生桥接依赖
npm install

# 2. 生成原生 Android 工程目录（D:\AntigravityProjects\cloudtrip-ai\android）
npm run android:add

# 3. 同步前端页面与资源进原生工程
npm run sync:mobile

# 4. 用 Android Studio 打开打包签名
npm run android:open
```

在 Android Studio 中：
- 菜单 `Build` → `Generate Signed Bundle / APK...`
- 首次创建你的签名证书文件（`.jks` Keystore），**务必永久备份好证书和密码**（后续版本更新必须用同一把签名证书！）
- 国内安卓商店（华为/小米/OPPO/vivo/应用宝）上传 **`.apk`**（支持 64 位 `arm64-v8a`）；Google Play 上传 **`.aab`**。

---

## 三、正式上架国内安卓应用商店，还必须完成的 4 件事

### 1. 接入真实后端与合规数据（替换当前演示数据）
- **云端服务器 + 数据库**：部署一套后端接口（阿里云/腾讯云轻量服务器即可起步，约 ¥100–300/年），负责账号登录、帖子/图片存储（OSS）、实时聊天（腾讯云 IM / 融云）与商家入驻审核。
- **配置 `js/api-service.js` 中的 5 类正规授权接口**：
  - 高德地图开放平台（真实地图、POI、实时路况导航）
  - 和风天气 / 彩云天气商业 API（实时与行程日预报）
  - OTA 联盟分销接口（携程/同程/飞猪官方联盟，合规拉取交通票务与客流热度并可拿返佣）
  - 实名核验 & 内容安全审核 API（过滤评论/聊天违规内容）

### 2. 办理上架硬性资质（中国大陆应用商店必需）
| 资质项 | 是否必须 | 说明与周期 |
|---|---|---|
| **主体资质（公司营业执照）** | 强烈建议企业主体 | 个人主体在华为/小米/应用宝限制极多，且无法接入微信/支付宝商业支付与旅游社交/OTA 分销。 |
| **工信部 App 备案** | **强制必须** | 通过云服务器商（阿里云/腾讯云）免费提交，关联域名与 App 签名 MD5/公钥，通常 **1–2 周** 审核通过。 |
| **软件著作权（软著）** | **国内大厂商店必需** | 华为、小米、OPPO、vivo、应用宝均要求提供软著证书或电子版权认证，普通办理约 **1–2 个月**。 |
| **在线《隐私政策》链接** | **强制必须** | 需托管在已备案的 HTTPS 域名下（如 `https://你的域名/privacy.html`），供商店审核及 App 弹窗内链使用。 |
| **增值电信/导游合规** | 按业务阶段 | 纯攻略展示+OTA 跳转返佣可先不办 ICP 证；若平台自营交易收款/收取撮合佣金，后续需评估办理 ICP 许可证；入驻向导须核验国家电子导游证。 |

### 3. 准备应用商店提审物料
- **应用图标**：`512×512` PNG（无透明边角）
- **应用截图**：4–5 张真机竖屏截图（`1080×1920` 或 `1080×2400`，展示首页天气客流、复古手绘舆图、多城行程、四大联系模块、AI 样图修图）
- **应用简介与一句话卖点**（注意不要在标题/简介里写其他竞品商标名）
- **测试账号**（审核员登录体验聊天、发帖功能用）

### 4. 分发到主流安卓应用商店
按顺序注册企业开发者账号并提交审核（审核通常 1–3 个工作日）：
1. **华为应用市场**（AppGallery Connect）
2. **小米应用商店**
3. **OPPO 软件商店 / vivo 开放平台 / 荣耀开发者平台**
4. **腾讯应用宝**
5. （若面向海外）**Google Play Console**（需 \$25 一次性注册费，无需国内备案和软著，上传 `.aab`）
