export const topicStructure = {
  processModel: {
    title: '软件过程模型',
    description: '围绕典型软件过程模型建立子知识点导航与独立页面结构。',
    basePath: '/process-model',
    items: [
      { slug: 'waterfall', title: '瀑布模型', description: '线性阶段推进的软件开发模型。' },
      { slug: 'prototype', title: '快速原型模型', description: '通过快速构建原型澄清需求。' },
      { slug: 'incremental', title: '增量模型', description: '按功能分批交付与演进。' },
      { slug: 'spiral', title: '螺旋模型', description: '以风险驱动为核心的迭代模型。' },
      { slug: 'fountain', title: '喷泉模型', description: '支持面向对象开发中的迭代与交叉。' },
      { slug: 'agile', title: '敏捷模型', description: '强调快速反馈与持续协作。' },
      { slug: 'unified-process', title: '统一过程模型', description: '以阶段与迭代结合的统一过程。' },
      { slug: 'waterfall-vs-agile', title: '瀑布模型 VS 敏捷模型', description: '对比两类模型的流程与适用场景。' },
    ],
  },
  requirements: {
    title: '需求分析',
    description: '围绕需求表达与信息流动建立子知识点导航。',
    basePath: '/requirements',
    items: [
      { slug: 'use-case-flow', title: '用例图执行流程', description: '展示参与者与用例之间的业务执行过程。' },
      { slug: 'dfd-flow', title: '数据流图（DFD）数据流动', description: '展示数据在处理、存储与外部实体间的流动。' },
    ],
  },
  design: {
    title: '系统设计',
    description: '围绕静态结构与动态交互建立子知识点导航。',
    basePath: '/design',
    items: [
      { slug: 'class-diagram', title: '类图', description: '展示类、属性、方法及类间关系。' },
      { slug: 'sequence-login', title: '顺序图（登录场景）', description: '展示登录过程中对象间的时序交互。' },
    ],
  },
  testing: {
    title: '测试',
    description: '围绕路径验证与测试用例设计建立子知识点导航。',
    basePath: '/testing',
    items: [
      { slug: 'white-box-path', title: '白盒测试路径走查', description: '展示代码路径与判定分支的覆盖思路。' },
      { slug: 'black-box-cases', title: '黑盒测试用例生成', description: '展示等价类划分与边界值分析。' },
    ],
  },
}
