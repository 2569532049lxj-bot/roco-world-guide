# 小洛克开荒清单

第二站首版：`洛克王国：世界` 新手前 48 小时开荒攻略站。

## 范围

- 纯静态站点，无后端、无登录、无支付。
- 首页 + 7 个攻略页。
- 交互：每日清单本地勾选、路线偏好切换。
- 不使用官方角色图、地图截图或他站图片。

## 本地打开

```bash
python3 -m http.server 5177
```

然后访问：

```text
http://localhost:5177/
```

## 测试

```bash
node --test tests/seo-smoke.test.mjs
```

## 预计部署 URL

```text
https://2569532049lxj-bot.github.io/roco-world-guide/
```

如果实际 GitHub Pages 仓库名不同，需要同步替换 `canonical`、`sitemap.xml`、`robots.txt` 和测试里的 `SITE_URL`。
