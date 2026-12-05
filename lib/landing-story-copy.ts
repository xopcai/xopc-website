export const storyCopy = {
  zh: {
    eyebrow: "xopc · 本地优先的个人 AI 助理",
    headlineLead: "不止对话。",
    headlineAccent: "替你把事做完。",
    description: "运行在你的电脑上，记住你的目标与习惯，真正推进工作与日常。",
    download: "下载 xopc",
    watch: "观看短片",
    supporting: "开源 · 本地优先 · macOS / Windows / Linux / 手机随行",

    theater: {
      title: "把想法做出来，\n留出时间给生活。",
      tabs: [
        { id: "launch", label: "发布", duration: "0:52" },
        { id: "work", label: "工作空间", duration: "0:55" },
        { id: "ada", label: "Ada 日常", duration: "1:04" },
      ] as const,
    },

    pillarsIntro: {
      eyebrow: "核心能力",
      title: "从想法到成品，\n都在同一个本地空间。",
    },

    pillars: {
      ada: {
        num: "01",
        tag: "Ada · 个人 Agent",
        title: "聊清楚，\n交出去，拿成品。",
        body: "和 Ada 文字或语音聊想法，任务在后台自动分配专家推进；中途随时纠偏，结果按标准验收。",
        linkLabel: "认识 Ada",
        visual: {
          prompt: "把 Q1 渠道数据整理成一页汇报，标出异常项。",
          status: "已验收 · v2",
          artifact: "Q1 渠道汇报页.html",
          checks: ["保留数据来源与依据", "标出 3 月异常缺失项"],
          reviseBtn: "修订一版",
          revisedBtn: "已更新至 v2",
        },
      },
      workspace: {
        num: "02",
        tag: "工作空间与资料库",
        title: "文件留在一起，\n改动先审后用。",
        body: "项目、笔记与多版本成品统一沉淀。表格支持圈选单元格对话，先审阅 AI 公式修改再应用。",
        visual: {
          file: "Q1_Sales_Summary.xlsx",
          cols: ["月份", "Revenue", "客单价 AOV"],
          rows: [
            ["1 月", "78,000", "346.67"],
            ["2 月", "84,000", "350.00"],
            ["3 月", "93,000", "353.61"],
          ],
          diffBefore: "350.27",
          diffAfter: "=B5/C5",
          applyBtn: "应用公式",
          appliedBtn: "已应用 · v2",
        },
      },
      screen: {
        num: "03",
        tag: "真实界面操控",
        title: "操作真实窗口，\n随时一键接管。",
        body: "按授权操控 Chrome 与桌面原生窗口，全程实时可见、不抢焦点；遇登录或高影响操作自动停下。",
        visual: {
          window: "Chrome · 飞书文档（已授权）",
          live: "实时可见",
          takenOver: "已人工接管",
          stepDone: "已写入会议纪要并核对回执",
          stepWait: "外部发布前已暂停，等待你的确认",
          takeoverBtn: "一键接管",
          resumeBtn: "恢复演示",
        },
      },
      hub: {
        num: "04",
        tag: "一台本地中枢",
        title: "数据留在本机，\n全端随时接续。",
        body: "核心状态保存在 ~/.xopc/，内置 50+ 本地应用与双向 MCP；离开桌面后，在手机与常用聊天软件无缝继续。",
        visual: {
          center: "~/.xopc/",
          sub: "Local Gateway · MIT 开源",
          groups: [
            { label: "客户端", value: "macOS · Windows · Linux · Web · CLI · iOS / Android / 鸿蒙" },
            { label: "聊天软件", value: "微信 · 飞书 · 钉钉 · 企微 · Telegram · Slack · Discord" },
            { label: "扩展与模型", value: "50+ 沙箱本地应用 · 双向 MCP · 自带 Key / 本地模型" },
          ],
        },
      },
    },

    trust: {
      eyebrow: "信任与控制",
      title: "事情在向前。\n决定仍在你手里。",
      items: [
        {
          num: "01",
          title: "核心状态本地优先",
          body: "记忆与资料默认留在你的电脑，云端与本地模型自由切换。",
        },
        {
          num: "02",
          title: "记忆透明可治理",
          body: "事实与推断严格分离，随时查看来源、纠正或彻底遗忘。",
        },
        {
          num: "03",
          title: "渐进授权，随时接管",
          body: "从只读观察到确认执行逐级开放，高风险动作绝不越权。",
        },
      ],
      privacy: "隐私与数据边界",
      philosophy: "产品理念",
    },

    downloadTitle: "把 xopc 带到你的电脑与手机。",
    downloadDesc: "桌面应用内置本地 Gateway，安装后即可连接首个模型并配对手机。",
    mobileDownload: "移动端（iOS / Android / 鸿蒙）",
  },
  en: {
    eyebrow: "xopc · Local-first personal AI assistant",
    headlineLead: "More than chat.",
    headlineAccent: "Built to finish the work.",
    description: "Runs on your computer, learns your goals, and moves real work forward across desktop and life.",
    download: "Download xopc",
    watch: "Watch film",
    supporting: "Open source · Local-first · macOS / Windows / Linux / Mobile",

    theater: {
      title: "Move ideas forward.\nMake room for life.",
      tabs: [
        { id: "launch", label: "Launch", duration: "0:52" },
        { id: "work", label: "Workspace", duration: "0:55" },
        { id: "ada", label: "Ada", duration: "1:04" },
      ] as const,
    },

    pillarsIntro: {
      eyebrow: "CAPABILITIES",
      title: "From thought to deliverable,\nin one calm local space.",
    },

    pillars: {
      ada: {
        num: "01",
        tag: "Ada · Personal Agent",
        title: "Think it through.\nGet verified results.",
        body: "Talk with Ada by text or voice while background specialists execute—steer mid-run and review finished deliverables.",
        linkLabel: "Meet Ada",
        visual: {
          prompt: "Turn Q1 channel data into a one-page report and flag exceptions.",
          status: "Verified · v2",
          artifact: "Q1_Channel_Report.html",
          checks: ["Source citations preserved", "Missing March row flagged"],
          reviseBtn: "Revise once",
          revisedBtn: "Updated to v2",
        },
      },
      workspace: {
        num: "02",
        tag: "Workspace & Library",
        title: "Files stay together.\nReview every edit.",
        body: "Keep projects, notes, and versioned outputs in one place. Review AI formula diffs inside editable workbooks before applying.",
        visual: {
          file: "Q1_Sales_Summary.xlsx",
          cols: ["Month", "Revenue", "AOV"],
          rows: [
            ["Jan", "78,000", "346.67"],
            ["Feb", "84,000", "350.00"],
            ["Mar", "93,000", "353.61"],
          ],
          diffBefore: "350.27",
          diffAfter: "=B5/C5",
          applyBtn: "Apply formula",
          appliedBtn: "Applied · v2",
        },
      },
      screen: {
        num: "03",
        tag: "Real Screen Control",
        title: "Act on real screens.\nTake over anytime.",
        body: "Authorize Chrome or native desktop windows with live visibility—high-impact actions always pause for your approval.",
        visual: {
          window: "Chrome · Workspace Doc (Authorized)",
          live: "Live",
          takenOver: "Taken over",
          stepDone: "Drafted notes with verified native receipt",
          stepWait: "Paused before external publish — awaiting OK",
          takeoverBtn: "Take over",
          resumeBtn: "Resume demo",
        },
      },
      hub: {
        num: "04",
        tag: "One Local Hub",
        title: "Your machine.\nEvery surface.",
        body: "State lives under ~/.xopc/ with 50+ sandboxed local apps and bidirectional MCP—synced to mobile and your messengers.",
        visual: {
          center: "~/.xopc/",
          sub: "Local Gateway · MIT Open Source",
          groups: [
            { label: "Clients", value: "macOS · Windows · Linux · Web · CLI · iOS / Android / HarmonyOS" },
            { label: "Messengers", value: "WeChat · Feishu · DingTalk · WeCom · Telegram · Slack · Discord" },
            { label: "Open stack", value: "50+ Local Apps · Bidirectional MCP · BYOK / Local Models" },
          ],
        },
      },
    },

    trust: {
      eyebrow: "TRUST & CONTROL",
      title: "Work moves forward.\nThe direction stays yours.",
      items: [
        {
          num: "01",
          title: "Local-first by default",
          body: "Memory and files stay on your computer. Switch freely between cloud and local models.",
        },
        {
          num: "02",
          title: "Inspectable memory",
          body: "Facts stay separate from inferences—trace sources, correct, or forget anytime.",
        },
        {
          num: "03",
          title: "Earned authority",
          body: "Start read-only, approve impactful actions, and take over any live session in one click.",
        },
      ],
      privacy: "Privacy & data boundaries",
      philosophy: "Product philosophy",
    },

    downloadTitle: "Bring xopc to your computer and phone.",
    downloadDesc: "The desktop app bundles your local Gateway—connect a model in chat and pair your phone.",
    mobileDownload: "Mobile (iOS / Android / HarmonyOS)",
  },
} as const;
