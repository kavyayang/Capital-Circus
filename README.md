# 🎪 A股生存指南：资本马戏团

> *A Survival Guide to A-Shares: The Capital Circus*

**灵感来源：** Li, Z., Massa, M., Xu, N., & Zhang, H. (2026). *A Social Norm Perspective on Distorted Information in China.* Journal of Financial and Quantitative Analysis, 61(1), 370–408.

---

## 关于本项目

Li, Massa, Xu & Zhang（2026）在 JFQA 发表的研究揭示了一个令人不安的事实：在中国A股市场，以酒桌文化为代表的社交规范会显著加剧上市公司的盈余管理行为——通俗地说，就是**财报含水量**。研究发现，省级酒精消费量每增加一个标准差，信息扭曲程度就上升4.31%。更耐人寻味的是，市场化机制和反腐败运动都未能有效约束这种效应。

本项目将这一学术发现转化为一个**讽刺性的浏览器互动游戏**。你将扮演一家A股上市公司的董事长，在每个季度末面对含水量越来越离谱的财务报表，做出那个灵魂抉择：**签，还是不签？**

---

## 游戏玩法

1. 点击 **"推进到下个季度"** 按钮
2. 在签字仪式弹窗中，仔细阅读本季度的审计意见摘要
3. 作为董事长，在文件上签字（手会抖，字会歪）
4. 观察财报含水量的变化，以及公司现金的变化
5. 阅读底部滚动新闻条，了解资本市场对你的评价
6. 重复以上步骤，直到你再也无法直视"财报"这两个字

**核心机制：** 含水量越高，报告的营收越高——这就是"数字出官"的数学表达。

---

## 讽刺主题

| 游戏元素 | 学术对应 |
|---|---|
| 财报含水量（%） | Li et al. (2026) 中的盈余管理/信息扭曲度量 |
| 董事长签字仪式 | CEO作为社交规范传播载体的实证发现 |
| 审计豁免章 / "绝密"章 | 外部治理机制失灵 |
| 低含水量："利润主要来自变卖总部打印机" | 真实盈余管理 |
| 中含水量："把老板丈母娘的壳公司归类为全资子公司" | 关联交易与资产掏空（tunneling） |
| 高含水量："量子财务会计——亏损在被观测时坍缩为盈利" | 极端财务造假 |
| 底部滚动新闻条 | 市场信息环境 |
| 证监会发来贺电 | 监管俘获（regulatory capture） |

---

## 技术栈

| 层级 | 技术 |
|---|---|
| 框架 | React 19 |
| 构建工具 | Vite 8 |
| 样式 | Tailwind CSS 4 |
| 动画 | CSS Keyframes（shake、pulse-glow、marquee） |
| 图标 | Lucide React |
| 语言 | JavaScript（ES Modules） |

---

## 快速开始

```bash
# 安装依赖
npm install

# 启动开发服务器
npm run dev

# 构建生产版本
npm run build

# 预览生产构建
npm run preview
```

---

## 项目结构

```
src/
├── main.jsx                          # 应用入口
├── App.jsx                           # 核心游戏逻辑与UI
├── App.css                           # 组件样式
├── index.css                         # 全局样式与关键帧动画
└── components/
    └── SigningCeremonyModal.jsx      # 签字仪式弹窗组件
```

---

## 免责声明

本项目所有内容仅供讽刺与教育目的。游戏中的财务数据由伪随机数生成器产生，不代表任何真实公司。如果你在本游戏中找到了现实对应，那不是bug，是feature。

> *"本公司所有财务报表仅供娱乐，切勿用于实际投资决策。"*
> —— 董事会提醒

---

## 参考文献

Li, Z., Massa, M., Xu, N., & Zhang, H. (2026). A Social Norm Perspective on Distorted Information in China. *Journal of Financial and Quantitative Analysis, 61*(1), 370–408. https://doi.org/10.1017/S0022109025101634
