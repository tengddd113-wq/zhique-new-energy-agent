import type { CourseModule, FaultCase, ProjectProfile, StudentProfile } from "./types.js";

export const projectProfile: ProjectProfile = {
  name: "智驱新能",
  slogan: "新能源汽车技术专业 AI 教学与实训闭环 Agent 系统",
  major: "新能源汽车技术",
  courseUrl: "https://mooc1.chaoxing.com/course/portal/Ck0S3DzIp28IpvCASHRnDg==",
  courseActivityCount: 23650,
  githubRepoSuggestion: "zhique-new-energy-agent",
  positioning: "面向高职新能源汽车技术专业，围绕岗课赛证融通、理实一体化教学、故障诊断训练与学情闭环改进构建的多 Agent 教学项目。",
  impactHighlights: [
    "依托已上线课程资源，课程活动量已达到 23650 次，具备真实教学应用基础。",
    "覆盖课前备课、课中实训、课后评价、个性化补练四个环节。",
    "可沉淀为 GitHub 开源项目，便于兄弟院校复用、二次开发和校企共建。"
  ]
};

export const courseModules: CourseModule[] = [
  {
    id: "battery-bms",
    name: "动力电池及管理系统",
    course: "新能源汽车动力电池及管理系统检修",
    knowledgePoints: ["电池单体与模组结构", "SOC/SOH 估算", "BMS 采样与均衡", "热管理", "绝缘检测"],
    skillPoints: ["高压安全防护", "电压/温度数据读取", "绝缘电阻检测", "电池包故障定位", "维修工单填写"],
    typicalTasks: ["动力电池包外观检查", "BMS 数据流分析", "单体压差异常排查", "绝缘故障诊断"],
    safetyNotes: ["执行断电验电流程", "佩戴绝缘手套与护目镜", "使用 CAT III 及以上等级仪表", "禁止带电插拔高压连接器"],
    certificateMapping: ["1+X 新能源汽车动力电池系统检修", "新能源汽车维修工职业技能等级"],
    competitionMapping: ["新能源汽车检测与维修赛项", "动力电池系统检测模块"]
  },
  {
    id: "motor-control",
    name: "驱动电机与控制技术",
    course: "新能源汽车驱动电机与控制系统检修",
    knowledgePoints: ["永磁同步电机结构", "电机控制器", "旋变/位置传感器", "IGBT/SiC 功率模块", "冷却系统"],
    skillPoints: ["三相绕组检测", "控制器供电检测", "旋变信号分析", "冷却回路检查", "数据流判读"],
    typicalTasks: ["电机无法启动故障排查", "电机过温诊断", "控制器低压供电异常检测", "旋变信号异常分析"],
    safetyNotes: ["确认高压互锁状态", "拆装前完成放电等待", "避免控制器端子短接", "记录检测前后数据"],
    certificateMapping: ["1+X 新能源汽车电驱动系统检修", "汽车维修电工相关技能点"],
    competitionMapping: ["新能源汽车检测与维修赛项", "电驱动系统检测模块"]
  },
  {
    id: "vehicle-diagnosis",
    name: "整车故障诊断",
    course: "新能源汽车整车控制与故障诊断",
    knowledgePoints: ["整车控制策略", "高压互锁", "CAN 通信", "故障码逻辑", "诊断仪使用"],
    skillPoints: ["读取 DTC 与冻结帧", "CAN 波形初判", "故障树构建", "维修手册检索", "诊断报告撰写"],
    typicalTasks: ["车辆无法 Ready", "高压互锁故障", "充电异常", "CAN 通信中断"],
    safetyNotes: ["先低压后高压定位", "严禁跳过互锁保护", "双人监护高压作业", "保留诊断日志"],
    certificateMapping: ["1+X 新能源汽车检测与维修", "智能新能源汽车职业技能等级"],
    competitionMapping: ["新能源汽车检测与维修赛项", "整车故障诊断模块"]
  },
  {
    id: "charging-system",
    name: "充电系统与车载电源",
    course: "新能源汽车充电系统检修",
    knowledgePoints: ["交流慢充", "直流快充", "OBC", "DC/DC", "充电握手", "充电安全保护"],
    skillPoints: ["充电口检测", "OBC 输入输出检测", "DC/DC 输出检测", "充电通信状态分析", "故障码复核"],
    typicalTasks: ["交流无法充电", "DC/DC 不输出", "充电中断", "充电枪锁止异常"],
    safetyNotes: ["充电检测遵循断电隔离", "确认 PE 接地", "检测前确认环境干燥", "避免模拟信号误短接"],
    certificateMapping: ["1+X 新能源汽车充电系统检修", "新能源汽车维修工职业技能等级"],
    competitionMapping: ["新能源汽车检测与维修赛项", "充电系统检测模块"]
  }
];

export const faultCases: FaultCase[] = [
  {
    id: "case-ready-fail-hvil",
    title: "车辆无法 Ready：高压互锁回路异常",
    moduleId: "vehicle-diagnosis",
    vehiclePlatform: "纯电动乘用车实训平台",
    symptoms: ["仪表提示高压系统故障", "车辆无法 Ready", "诊断仪可进入 VCU 与 BMS"],
    dtcs: ["P1A0D 高压互锁回路断开", "U0111 与电池管理系统通信偶发异常"],
    measuredData: { "12V battery voltage": "12.4V", "HVIL status": "Open", "BMS main relay command": "OFF", "insulation resistance": "8.6MΩ" },
    possibleCauses: ["维修开关未锁止", "高压连接器互锁针脚接触不良", "VCU 互锁输入线路断路", "BMS 互锁检测异常"],
    recommendedChecks: ["确认低压电源与诊断通信正常", "检查维修开关锁止状态", "分段测量互锁回路连续性", "晃动高压连接器复测 HVIL 状态"],
    expectedConclusion: "高压连接器互锁端子接触不良导致 VCU 判定 HVIL Open，禁止上高压，因此车辆无法 Ready。",
    safetyWarning: "互锁故障排查必须先确认断电验电，禁止通过短接互锁回路绕过安全保护。"
  },
  {
    id: "case-cell-voltage-diff",
    title: "动力电池单体压差过大",
    moduleId: "battery-bms",
    vehiclePlatform: "动力电池与 BMS 实训台",
    symptoms: ["仪表提示动力电池故障", "续航明显下降", "快充提前中止"],
    dtcs: ["P0A80 电池组性能衰退", "P1B13 单体电压差过大"],
    measuredData: { "max cell voltage": "3.731V", "min cell voltage": "3.421V", "cell voltage delta": "310mV", "pack temperature max": "32℃" },
    possibleCauses: ["单体一致性变差", "采样线束接触不良", "BMS 均衡策略失效", "电池模组老化"],
    recommendedChecks: ["核对 BMS 数据流与万用表实测", "检查采样线束插接", "执行静置复测", "查看均衡状态与历史告警"],
    expectedConclusion: "第 7 串采样电压异常且线束插接松动，复位后压差恢复，判定为采样线束接触不良。",
    safetyWarning: "电池包检测必须使用绝缘工具，禁止直接触碰裸露高压铜排。"
  },
  {
    id: "case-obc-no-charge",
    title: "交流充电无法启动：CC/CP 信号异常",
    moduleId: "charging-system",
    vehiclePlatform: "交流充电系统实训台",
    symptoms: ["插枪后充电指示灯不亮", "仪表未显示充电连接", "诊断仪显示 OBC 未进入充电准备"],
    dtcs: ["P31A2 交流充电连接确认异常", "P0D27 充电控制导引信号异常"],
    measuredData: { "CP voltage": "9V steady, no PWM", "CC resistance": "680Ω", "OBC low voltage supply": "12.1V", "PE continuity": "Normal" },
    possibleCauses: ["充电枪 CP 信号异常", "车辆充电口信号线断路", "OBC 唤醒异常", "接地检测异常"],
    recommendedChecks: ["测量充电口 CP/CC", "更换充电枪复测", "检查 OBC 低压供电与唤醒", "查看充电口端子腐蚀情况"],
    expectedConclusion: "充电口 CP 端子氧化导致控制导引信号异常，清洁并复测后恢复 PWM 握手。",
    safetyWarning: "充电系统检测需确认 PE 接地可靠，禁止湿手插拔充电枪。"
  }
];

export const studentProfiles: StudentProfile[] = [
  { id: "s001", name: "张同学", className: "新能源汽车技术 2401 班", activityCount: 86, quizScore: 78, reportScore: 74, operationScore: 68, weakSkills: ["高压安全流程", "诊断报告撰写", "数据流判读"], strengths: ["课堂互动", "工具准备"] },
  { id: "s002", name: "李同学", className: "新能源汽车技术 2401 班", activityCount: 143, quizScore: 91, reportScore: 88, operationScore: 86, weakSkills: ["维修手册检索"], strengths: ["故障树构建", "BMS 数据分析"] },
  { id: "s003", name: "王同学", className: "新能源汽车技术 2401 班", activityCount: 52, quizScore: 66, reportScore: 61, operationScore: 59, weakSkills: ["高压安全流程", "万用表规范使用", "故障码复核"], strengths: ["小组协作"] },
  { id: "s004", name: "赵同学", className: "新能源汽车技术 2402 班", activityCount: 103, quizScore: 83, reportScore: 79, operationScore: 81, weakSkills: ["CAN 通信波形初判", "充电握手流程"], strengths: ["实训操作", "记录习惯"] },
  { id: "s005", name: "刘同学", className: "新能源汽车技术 2402 班", activityCount: 71, quizScore: 72, reportScore: 70, operationScore: 63, weakSkills: ["电驱控制器供电检测", "冷却回路检查", "安全复核"], strengths: ["问题意识"] }
];
