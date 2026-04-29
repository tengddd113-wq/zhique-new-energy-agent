# 智驱新能｜新能源汽车技术专业 AI 教学与实训闭环 Agent 系统

“智驱新能”是一个面向高职新能源汽车技术专业的 AI 教学项目示范系统，重点体现 **完整项目闭环、课程真实影响力、长链推理、多 Agent 协作、岗课赛证融通**。

- 在线课程基础：<https://mooc1.chaoxing.com/course/portal/Ck0S3DzIp28IpvCASHRnDg==>
- 当前课程活动量：**23650 次**
- 推荐 GitHub 仓库名：`zhique-new-energy-agent`

## 项目解决的核心痛点

1. **技术更新快**：动力电池、驱动电机、电控、充电系统、整车诊断等内容迭代快，教师资源更新压力大。
2. **学生差异大**：高职学生基础差异明显，统一实训任务难以兼顾不同层次。
3. **诊断链条长**：新能源汽车故障诊断需要从现象、DTC、数据流、检测步骤、结论复测形成完整证据链。
4. **评价反馈慢**：实训报告批改、过程评价、学情分析耗时长，难以及时形成个性化补练。

## 核心功能

- 课程解析：课程标准、岗位任务、1+X 证书与技能竞赛要求映射。
- 教学设计：自动生成项目化教学流程与资源清单。
- 分层实训：基础任务、提升任务、挑战任务与安全清单。
- 故障诊断：输出“现象—DTC—数据—检测—复测”的显性长链推理。
- 批改评价：生成 100 分制评分量规和结构化反馈信号。
- 学情分析：识别薄弱技能、风险学生和个性化补练任务。
- 质检审核：审核专业适配、高压安全、多 Agent 闭环和申报表达质量。

## 技术栈

- Monorepo：npm workspaces
- 核心逻辑：TypeScript
- 后端 API：Express
- 前端页面：React + Vite
- 默认模式：内置规则与示例知识库，可离线演示；后续可接入真实大模型 API。

## 快速开始

```bash
npm install
npm run build
npm run dev
```

打开前端：<http://localhost:5173>

API 地址：<http://localhost:4201/api/health>

## API 示例

```bash
curl -X POST http://localhost:4201/api/workflows/full-pipeline \
  -H "Content-Type: application/json" \
  -d '{
    "courseModuleId": "vehicle-diagnosis",
    "topic": "车辆无法 Ready 故障诊断",
    "className": "新能源汽车技术 2401 班",
    "studentLevel": "mixed",
    "lessonHours": 4,
    "targetTask": "高压互锁回路异常排查",
    "selectedFaultCaseId": "case-ready-fail-hvil"
  }'
```

Windows PowerShell：

```powershell
Invoke-RestMethod -Method Post http://localhost:4201/api/workflows/full-pipeline `
  -ContentType "application/json" `
  -Body '{"courseModuleId":"vehicle-diagnosis","topic":"车辆无法 Ready 故障诊断","className":"新能源汽车技术 2401 班","studentLevel":"mixed","lessonHours":4,"targetTask":"高压互锁回路异常排查","selectedFaultCaseId":"case-ready-fail-hvil"}'
```

## 项目结构

```text
apps/
  api/          # Express API，提供 Agent 工作流接口
  web/          # React + Vite 前端演示页面
packages/
  core/         # 多 Agent 核心逻辑、知识库、编排器与测试
data/           # 可扩展示例数据
docs/           # 项目设计说明与申报材料支撑文档
```

## 申报材料可用表述

本项目依托已建设的新能源汽车技术专业在线课程，课程活动量已达到 **23650 次**。系统采用“长链推理 + 多 Agent 协作”的核心逻辑，围绕课前备课、课中实训、课后评价、个性化补练构建闭环，实现课程目标拆解、项目化任务生成、故障诊断推理、实训报告评价、学情分析和质量审核，支撑高职新能源汽车技术专业的岗课赛证融通与数字化教学改革。

## License

MIT
