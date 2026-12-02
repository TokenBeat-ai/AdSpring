# AdSpring V3 落地页研发交接

对应需求池 F4。官网改版入口为 `index.html`。页面使用 `css/landing-v3.css`、`js/landing-v3.js` 和 `assets/adspring/landing-v3/`，复用官网原有合作品牌素材。官网为静态站，接入时保持这些相对路径。

## 本地预览

在仓库根目录运行 `python3 -m http.server 8876 --bind 127.0.0.1`，打开 <http://127.0.0.1:8876/>。桌面检查四步两列，手机检查单列及 9∶16 封面；核对首屏滚动墙选中与暂停、创意变体勾选和实时计数，以及 FAQ 展开。

## 接入与验收

- 首屏和四步底部的 **Start creating** 指向现有 HiClaw Webchat。验收访客及登录用户的制作入口。
- 四档 **Subscribe** 继续指向 HiClaw Pricing，并在 `subscribe` 参数中传入套餐。现有线上 Pricing 会让用户重新选套餐。HiClaw 接收参数并续接登录和 Stripe 的代码另行提交。该依赖上线后逐档验证登录、结账、取消与返回。
- 套餐沿用现有月费和月度 Credits；视频时长以 **Up to** 表示。第四步当前使用静态 9∶16 封面。若首发支持播放，替换为同款跑鞋的 9∶16 成片。
- 核对公开页面的品牌标识、客户证言、效果数字和参考素材。先在 staging 复验再发布。
- 保留 GA 入口。验收 `start_creating_clicked` 和 `view_plan_click` 事件及其位置或套餐字段。
