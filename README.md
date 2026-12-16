# pica_configs
Pica Comic 的配置文件仓库

## 添加漫画源

在 PicaComic 的「设置 → 漫画源管理 → 漫画源列表」中点「添加」。默认仓库无需填写网址。

- 仓库地址使用 https://raw.githubusercontent.com/ikura23/pica_configs/refs/heads/master/index.json
- 单个源使用下方的 .js 原始链接。在浏览器里看到脚本正文是正常的，复制地址到应用的「添加漫画源」输入框即可。
- 下载到本地的 .js 可以通过「使用配置文件」导入。只导入你信任的脚本。

## 维护

修改脚本时同步修改 index.json 的版本号和文件名，提交前运行 `node tools/check-catalog.mjs`。
自动检查文件名大小写、重复项、JS 语法、类声明、静态 key 和版本号。需要实际运行客户端才能确认登录、搜索、章节和图片等功能。

## 注意
目前自定义漫画源处于测试阶段, api可能存在变动

## 列表

### 爱看漫

url: https://raw.githubusercontent.com/ikura23/pica_configs/refs/heads/master/ikmmh.js

### 拷贝漫画

url: https://raw.githubusercontent.com/ikura23/pica_configs/refs/heads/master/copy_manga.js

### Komiic

url: https://raw.githubusercontent.com/ikura23/pica_configs/refs/heads/master/komiic.js