const CONFIG = {
  HEO_HOME_POST_TWO_COLS: true, // 首页博客两列显示，若为false则只显示一列
  HEO_LOADING_COVER: true, // 页面加载的遮罩动画

  HEO_HOME_BANNER_ENABLE: true,

  HEO_INFO_CARD_AVATAR_BLUR: true, // 文章详情页个人资料卡头像样式。true：显示为模糊装饰头像；false：与首页头像保持一致

  HEO_COLOR_PRIMARY: '#4f65f0',
  HEO_COLOR_PRIMARY_HOVER: '#4f46e5',
  HEO_COLOR_PRIMARY_TEXT: '#ffffff',
  HEO_COLOR_ACCENT: '#dca846',
  HEO_COLOR_BG: '#f7f9fe',
  HEO_COLOR_BG_DARK: '#18171d',
  HEO_COLOR_CARD: '#ffffff',
  HEO_COLOR_CARD_DARK: '#1e1e1e',
  HEO_COLOR_CARD_MUTED: '#f1f3f8',
  HEO_COLOR_BORDER: '#4f46e5',
  HEO_COLOR_BORDER_DARK: '#dca846',
  HEO_COLOR_TEXT: '#111827',
  HEO_COLOR_TEXT_SECONDARY: '#4b5563',

  HEO_SITE_CREATE_TIME: '2023-11-13', // 建站日期，用于计算网站运行的第几天

  // 首页顶部通知条滚动内容，如不需要可以留空 []
  HEO_NOTICE_BAR: [
    { title: '🧭 认知边界专栏 · 每日用跨学科模型拓宽思维半径', url: '/category/知行合一' },
    { title: '⚙️ 系统与 AI 架构 · 分布式调优、Agent 评测与工程实践', url: '/tag/技术' },
    { title: '📈 产品与商业道术 · 穿透增长表象，看见结构性价值', url: '/category/商业道术' },
    { title: '✨ 关于 Flame · 资深产品经理 × 系统架构师的立体名片', url: '/about' }
  ],

  // 英雄区左右侧组件颠倒位置
  HEO_HERO_REVERSE: false,
  // 博客主体区左右侧组件颠倒位置
  HEO_HERO_BODY_REVERSE: false,

  // 英雄区(首页顶部大卡)
  HEO_HERO_TITLE_1: '产品思维',
  HEO_HERO_TITLE_2: '与系统架构',
  HEO_HERO_TITLE_3: 'FLAME · PRODUCT × ARCHITECTURE × COGNITION',
  HEO_HERO_TITLE_4: '跨界探索',
  HEO_HERO_TITLE_5: 'AI 原生研发 · 复杂系统 · 商业洞察',
  HEO_HERO_TITLE_LINK: '/about',
  // 英雄区遮罩文字
  HEO_HERO_COVER_TITLE: '随缘探索',

  // 英雄区显示三个置顶分类
  HEO_HERO_CATEGORY_1: { title: '认知破局', url: '/category/知行合一' },
  HEO_HERO_CATEGORY_2: { title: '架构与AI', url: '/tag/技术' },
  HEO_HERO_CATEGORY_3: { title: '商业洞察', url: '/category/商业道术' },

  // 英雄区右侧推荐文章标签, 例如 [推荐] , 最多六篇文章; 若留空白''，则推荐最近更新文章
  HEO_HERO_RECOMMEND_POST_TAG: '推荐',
  HEO_HERO_RECOMMEND_POST_SORT_BY_UPDATE_TIME: false, // 推荐文章排序，为`true`时将强制按最后修改时间倒序
  //   HERO_RECOMMEND_COVER: 'https://cdn.pixabay.com/photo/2015/10/30/20/13/sunrise-1014712_1280.jpg', // 英雄区右侧图片

  // 英雄区右侧推荐文章遮罩控制
  HEO_HERO_RECOMMEND_COVER_ENABLE: false, // 是否显示推荐文章遮罩图片，true显示遮罩需点击查看，false直接显示推荐文章

  // 右侧个人资料卡牌欢迎语，点击可自动切换
  HEO_INFOCARD_GREETINGS: [
    '你好！我是 Flame',
    '🧭 跨学科认知边界探索者',
    '🏗️ 复杂系统与 AI 架构师',
    '🎯 懂技术的资深产品经理',
    '📈 商业本质与博弈思考者',
    '📚 终身阅读与深度写作者',
    '✨ 理性架构，感性生活'
  ],

  // 个人资料底部按钮
  HEO_INFO_CARD_URL1: '/about',
  HEO_INFO_CARD_ICON1: 'fas fa-user',
  HEO_INFO_CARD_URL2: 'https://github.com/flamebobo',
  HEO_INFO_CARD_ICON2: 'fab fa-github',
  HEO_INFO_CARD_ICON_ORCID: 'fab fa-orcid',
  HEO_INFO_CARD_ICON_CSDN: 'fab fa-csdn',
  HEO_INFO_CARD_ICON_JUEJIN: 'fab fa-juejin',
  HEO_INFO_CARD_URL3: '/about',
  HEO_INFO_CARD_TEXT3: '关于 Flame',

  // 用户技能图标（多学科交叉：产品 × 架构 × AI × 商业 × 认知科学）
  HEO_GROUP_ICONS: [
    {
      title_1: 'AI & Agent',
      img_1: '/images/heo/custom/ai-agent.svg',
      color_1: '#6c5ce7',
      title_2: '产品策略',
      img_2: '/images/heo/custom/product.svg',
      color_2: '#ff6b6b'
    },
    {
      title_1: '系统架构',
      img_1: '/images/heo/custom/architecture.svg',
      color_1: '#3b5bdb',
      title_2: '认知科学',
      img_2: '/images/heo/custom/cognition.svg',
      color_2: '#f59f00'
    },
    {
      title_1: 'Python',
      img_1: '/images/heo/20235c0731cd4c0c95fc136a8db961fdf963071502.webp',
      color_1: '#ffffff',
      title_2: 'Docker',
      img_2: '/images/heo/20231108a540b2862d26f8850172e4ea58ed075102.webp',
      color_2: '#57b6e6'
    },
    {
      title_1: '商业博弈',
      img_1: '/images/heo/custom/strategy.svg',
      color_1: '#0ca678',
      title_2: '数据洞察',
      img_2: '/images/heo/custom/data.svg',
      color_2: '#15aabf'
    },
    {
      title_1: '后端与分布式',
      img_1: '/images/heo/custom/backend.svg',
      color_1: '#2f9e44',
      title_2: 'Git',
      img_2: '/images/heo/2023ffa5707c4e25b6beb3e6a3d286ede4c6071102.webp',
      color_2: '#df5b40'
    },
    {
      title_1: '深度阅读与写作',
      img_1: '/images/heo/custom/reading.svg',
      color_1: '#e8590c',
      title_2: '系统论与哲学',
      img_2: '/images/heo/custom/systems.svg',
      color_2: '#2b3a67'
    }
  ],

  HEO_SOCIAL_CARD: true, // 是否显示右侧，点击加入社群按钮
  HEO_SOCIAL_CARD_TITLE_1: '跨界连接',
  HEO_SOCIAL_CARD_TITLE_2: '产品 · 架构 · AI 思想交流',
  HEO_SOCIAL_CARD_TITLE_3: '认识更多面的 Flame',
  HEO_SOCIAL_CARD_URL: '/about',

  // 底部统计面板文案
  HEO_POST_COUNT_TITLE: '文章数:',
  HEO_SITE_TIME_TITLE: '建站天数:',
  HEO_SITE_VISIT_TITLE: '访问量:',
  HEO_SITE_VISITOR_TITLE: '访客数:',

  // *****  以下配置无效，只是预留开发 ****
  // 菜单配置
  HEO_MENU_INDEX: true, // 显示首页
  HEO_MENU_CATEGORY: true, // 显示分类
  HEO_MENU_TAG: true, // 显示标签
  HEO_MENU_ARCHIVE: true, // 显示归档
  HEO_MENU_SEARCH: true, // 显示搜索

  HEO_POST_LIST_COVER: true, // 列表显示文章封面
  HEO_POST_LIST_COVER_HOVER_ENLARGE: false, // 列表鼠标悬停放大

  HEO_POST_LIST_COVER_DEFAULT: true, // 封面为空时用站点背景做默认封面
  HEO_POST_LIST_SUMMARY: true, // 文章摘要
  HEO_POST_LIST_PREVIEW: false, // 读取文章预览
  HEO_POST_LIST_IMG_CROSSOVER: true, // 博客列表图片左右交错

  HEO_ARTICLE_ADJACENT: true, // 显示上一篇下一篇文章推荐
  HEO_ARTICLE_COPYRIGHT: true, // 文章版权声明：true 全部显示；false 全部关闭；custom 仅填写 copyright 时显示
  HEO_ARTICLE_NOT_BY_AI: false, // 显示非AI写作
  HEO_ARTICLE_RECOMMEND: true, // 文章关联推荐

  HEO_WIDGET_LATEST_POSTS: true, // 显示最新文章卡
  HEO_WIDGET_ANALYTICS: false, // 显示统计卡
  HEO_WIDGET_TO_TOP: true,
  HEO_WIDGET_TO_COMMENT: true, // 跳到评论区
  HEO_WIDGET_DARK_MODE: true, // 夜间模式
  HEO_WIDGET_TOC: true // 移动端悬浮目录
}
export default CONFIG
