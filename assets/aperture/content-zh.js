const projectTranslations = {
  talk: {venue:'预印本', summary:'评估语音接口能否完整传达计算机操作智能体执行任务所需的指令。', description:'Talk2Agent 用于评测语音接口能否保留计算机操作智能体需要的指令信息，并提供一套无需运行智能体即可衡量任务相关信息保留程度的方法。', tags:['语音接口','智能体评测']},
  crisis: {title:'心理危机评估', summary:'结合语音、情绪线索和语言模型推理，理解心理援助热线对话。', description:'这项研究将自动语音识别与大语言模型结合，利用非言语情绪线索和推理增强训练，评估热线来电者的心理危机。', tags:['语音理解','语言模型推理']},
  duplex: {title:'全双工对话', fullTitle:'自然语音交互评测', venue:'字节跳动', date:'2025 年 10 月至今', summary:'研究打断、重叠语音、延迟以及全双工对话中的交互节奏。', description:'我在字节跳动为全双工语音对话制定评测标准、构建基准，关注打断、重叠语音、延迟与交互节奏。', authors:'研究实习 · 字节跳动', tags:['全双工对话','评测','语音交互']},
  vision: {title:'视觉检测', fullTitle:'工业视觉缺陷检测', venue:'视源科技', date:'2023 年 2 月至 5 月', summary:'研究如何用多光源照明和贝叶斯优化检测工业产品缺陷。', description:'我在视源科技参与工业视觉缺陷检测，使用贝叶斯优化改进多光源照明系统。', authors:'实习 · 视源科技', tags:['计算机视觉','贝叶斯优化']},
};
window.STILL_WORK = window.STILL_WORK.map(project => ({...project, ...projectTranslations[project.art]}));
