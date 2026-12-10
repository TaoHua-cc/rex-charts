# rex-charts

Rex 影视模块「我的榜单」：聚合豆瓣、TMDB、IMDb、Bangumi 榜单，带已更新/总集数角标。

## 导入

模块链接（复制到 Rex 导入）：

```
https://raw.githubusercontent.com/TaoHua-cc/rex-charts/main/rex-charts.js
```

订阅链接（在 Rex 里用订阅链接添加，之后刷新即可更新）：

```
https://raw.githubusercontent.com/TaoHua-cc/rex-charts/main/rex-charts.rex
```

## 首页包

`rex-home/` 是带集数角标的首页包源码（15 行：今日热门、今日全球榜单、全球热门电影、热门国产剧/电影、欧美剧、韩剧、日剧、台剧、国产动漫、全球番剧、美剧、美漫、国产综艺、全球综艺）。打包成 .rex 后在 Rex 里导入，每一行已预设筛选并指向本仓库模块地址，导入即可用。

## 列表

- TMDB 今日热门 / 热门剧集 / 热门电影 / 高分（影视类型：剧集/电影/动漫/综艺；国家/地区：不限/中国大陆/美国/欧美/日本/韩国/英国/中国香港/中国台湾）
- 豆瓣热榜 / 豆瓣榜单（Top250 等）
- IMDb Top250 电影/剧集（官方数据集内嵌）
- Bangumi 近期热门 / 总排行（类型/年份/月份/排序）
