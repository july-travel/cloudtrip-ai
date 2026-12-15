# 云途智行 · CloudTrip AI 云端自动打安卓 APK & 一键上线公网官网指南

> 本指南全程**不需要在你的电脑上安装 Node.js 或 Android Studio**，**0 占用 C 盘空间**，且 **100% 免费**。

---

## 一、最快 1 分钟：拖拽上线公网官网（无需 GitHub）

如果你想立刻把官网发给朋友或投资人看，直接二选一即可：
- **方式 A · Cloudflare Pages（国内访问较稳定，推荐）**
  1. 打开 https://dash.cloudflare.com → 左侧 **Workers & Pages** → **创建** → **Pages** → **直接上传**。
  2. 把整个文件夹 `D:\AntigravityProjects\cloudtrip-ai` 拖进去上传。
  3. 30 秒后获得免费 HTTPS 公网域名（例如 `https://cloudtrip-ai.pages.dev`）：
     - 官网宣传页：`https://你的域名/website/`
     - 在线交互版 App：`https://你的域名/`
- **方式 B · Netlify Drop（最省事）**
  1. 打开 https://app.netlify.com/drop
  2. 直接拖入 `D:\AntigravityProjects\cloudtrip-ai`，项目已内置 `netlify.toml`，松手即上线。

---

## 二、GitHub 云端免费自动打安卓 APK + 自动部署官网（推荐）

项目已内置两套自动化云端流水线：
- `.github/workflows/build-android.yml`：云端自动用 Capacitor 6 + Java 17 + Android SDK 编译出 **`CloudTrip-AI-Android.apk`**（支持直接发手机安装）
- `.github/workflows/deploy-website.yml`：自动把官网与 App 部署到免费 HTTPS 的 **GitHub Pages**

### 第 1 步：创建 GitHub 仓库并上传代码
1. 登录 https://github.com ，点击右上角 **+** → **New repository**，仓库名填 `cloudtrip-ai`，设为 **Public**（公开仓库 GitHub Actions 与 Pages 完全免费）。
2. 将 `D:\AntigravityProjects\cloudtrip-ai` 推送到该仓库：
   - 如果电脑装了 Git，在 `D:\AntigravityProjects\cloudtrip-ai` 打开 PowerShell 运行：
     ```powershell
     git init
     git branch -M main
     git add .
     git commit -m "init CloudTrip AI"
     git remote add origin https://github.com/你的用户名/cloudtrip-ai.git
     git push -u origin main
     ```
   - 如果不想装 Git，也可以直接在 GitHub 仓库页面点击 **Add file → Upload files**，把文件夹内所有内容（含 `.github` 目录）拖进去提交。

### 第 2 步：下载云端编译好的安卓 APK
1. 代码上传后，点击 GitHub 仓库顶部的 **Actions** 标签页。
2. 点击 **Build Android APK (CloudTrip AI)**，等待约 **3–5 分钟** 出现绿色对勾 ✅。
3. 滑到页面最下方 **Artifacts**，点击 **`CloudTrip-AI-Android-APK`** 即可下载压缩包，解压后得到 **`CloudTrip-AI-Android.apk`**，发到安卓手机点击即可安装！

### 第 3 步：生成永久公开的「APK 直接下载链接」（贴到官网上）
1. 在 GitHub 仓库点击 **Actions** → 左侧选 **Build Android APK (CloudTrip AI)** → 右侧点 **Run workflow**。
2. 在 `release_version` 输入框填入 `v1.0.0`，点绿色按钮运行。
3. 编译完成后，仓库右侧 **Releases** 会自动生成正式发布页，里面有可直接点击下载的直链：
   `https://github.com/你的用户名/cloudtrip-ai/releases/latest/download/CloudTrip-AI-Android.apk`

### 第 4 步：一键开启免费 HTTPS 官网（GitHub Pages）
1. 在 GitHub 仓库进入 **Settings → Pages**。
2. 在 **Build and deployment → Source** 下拉框选择 **`GitHub Actions`**。
3. 进入 **Actions → Deploy Official Website & Web App** 点一次 **Run workflow**，约 1 分钟后即可访问：
   - **公网官网宣传页**：`https://你的用户名.github.io/cloudtrip-ai/website/`
   - **公网在线 App**：`https://你的用户名.github.io/cloudtrip-ai/`

---

## 三、正式上架应用商店时：云端自动签发正式签名 Release APK / AAB

当你准备上传华为/小米/OPPO/vivo/Google Play 时，只需在 GitHub 仓库 **Settings → Secrets and variables → Actions** 中添加以下 4 个加密密钥，工作流就会**自动额外产出正式签名版 `CloudTrip-AI-Release.apk` 与 `CloudTrip-AI-GooglePlay.aab`**：

| Secret 名称 | 填写内容说明 |
|---|---|
| `ANDROID_KEYSTORE_BASE64` | 你的 `.jks` / `.keystore` 签名文件转 Base64 后的文本 |
| `ANDROID_KEYSTORE_PASSWORD` | Keystore 密码 |
| `ANDROID_KEY_ALIAS` | 签名别名（Alias） |
| `ANDROID_KEY_PASSWORD` | 密钥密码 |

> ⚠️ 提示：`.gitignore` 已自动排除 `*.keystore` 和 `*.jks`，切勿把签名文件直接上传到公开仓库！
