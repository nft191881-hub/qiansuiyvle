# 浩天娱乐城

现有 Render 静态站发布仓库根目录的 index.html 和 vue 目录。首页来自同一套 PHP 视图，导航进入新加坡的 PHP 动态站。两站都保留了原游戏书签。

## 源码

- casino-portal 固定了 transangca/casino-portal 的完整上游提交 cd3483d399f51e016a76d4eda5f33a3fc4c9cb26。克隆仓库时使用 git clone --recurse-submodules 即可同时取回文档、测试、上游页面和原始媒体。上游 MIT 许可保留在 server/LICENSE。
- server 下为应用源码和数据库迁移脚本，含英文别名搜索修正以及工单模块缺少的两张表。原有的供应商代码和页面仍保留。实际发布使用独立的 deployment/guest.php 入口，调用框架 Router、Controller、Service 和 Database。
- deployment/views 为中文游客视图，vue 为本地静态资源和原站小游戏。运行 PHP 导出前请连接已初始化的预览数据库，设置 APP_URL=/ 和 APP_NAME=浩天娱乐城，再运行 php deployment/export.php。
- 上一版大厅位于 Git 提交 52addc030c11969ed3ba8c458b8d5dbb10219de4。

## 运行边界

Dockerfile 用单容器启动 PHP 和仅监听容器本地的 MariaDB，每次启动均重新初始化演示数据。公开服务使用只读数据库账户，无用户注册、付款、提现、外部游戏会话或平台账号。请勿向该容器导入真实业务数据。游戏目录与素材不代表商业分发授权。试玩由本地引擎执行，收藏和记录仅存于当前域名的浏览器。

管理预览仅在配置 HT_ADMIN_PREVIEW_PASSWORD 后开放，访问 /admin，用户名为 admin。默认配置不创建平台管理员用户。使用浏览器 HTTP 认证，后台原始表单禁用，应用仅接受 GET 和 HEAD。管理预览部分内容沿用越南语。切勿将仓库根目录或原版安装脚本直接作为公开站点。

## 烟雾测试

```sh
docker build -t haotian-portal .
docker run --rm -p 127.0.0.1:10000:10000 haotian-portal
# 另开一个终端
curl -fsS http://127.0.0.1:10000/healthz
curl -fsS 'http://127.0.0.1:10000/games?q=mahjong'
```

## 厂商试玩入口

deployment/pg-pages.json 保存已按游戏编号核对的 PG 公开页面编号。官网页面编号与游戏编号不同。Pragmatic Play 的 Gates of Olympus 直接链接至官方演示页。仅链接到厂商网站，由厂商处理地区、年龄、会话和音频，未复用任何第三方令牌。Chicky Royale 暂无已确认的可用页面。经典六款是本站开源合集。原有本地试玩入口保留，音效的上游许可见 vue/games/NOTICE.txt。
