# Aqua

[English](README.md) | [Español](README.es.md) | 简体中文

[![ci](https://github.com/magthx/Aqua/actions/workflows/ci.yml/badge.svg)](https://github.com/magthx/Aqua/actions/workflows/ci.yml)

一款天气应用，提供任意城市的当前天气、逐小时预报和 7 天预报。

**[在线演示](https://aqua-wine.vercel.app)**

![Aqua 显示当前天气、详细信息和预报](docs/screenshot.png)

## 功能

- 城市搜索和“使用我的位置”。
- 当前天气：体感温度、湿度、风、紫外线指数、降雨、气压、日出和日落。
- 未来 24 小时和未来 7 天。
- 摄氏度或华氏度，并记住上次查看的城市。
- 背景随天气和时间变化。
- 响应式布局、支持键盘操作、可安装。

应用界面为西班牙语。

## 技术栈

Next.js、React、TypeScript 和 Tailwind CSS。天气和城市搜索由 [Open-Meteo](https://open-meteo.com/) 提供（CC BY 4.0，非商业用途免费），地点名称由 [BigDataCloud](https://www.bigdatacloud.com/) 提供。无需 API 密钥。

## 本地运行

需要 Node.js 22.18 或更高版本。

```
git clone https://github.com/magthx/Aqua.git
cd Aqua
npm install
npm run dev
```

然后打开 `http://localhost:3000`。使用 `npm test` 和 `npm run lint` 运行检查。

## 许可证

[MIT](LICENSE)
