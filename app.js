/* ============================================================
   0. 中英切换
   ============================================================ */
const I18N = {
    /* 导航 */
    'nav-home':     { en: 'Home',    cn: '首页' },
    'nav-posts':    { en: 'Posts',   cn: '文章' },
    'nav-projects': { en: 'Projects',cn: '项目' },
    'nav-about':    { en: 'About',   cn: '关于' },

    /* 开屏 */
    'splash-loading': { en: 'Loading', cn: '加载中' },

    /* 首页 hero */
    'hero-eyebrow': { en: '// welcome', cn: '// 欢迎' },
    'hero-heading': null, /* 特殊处理：包含嵌套 span */
    'hero-bio':     { en: 'A place to record learning, thoughts and life.', cn: '记录学习、思考与生活。' },

    /* 搜索 */
    'search-ph':   { en: 'Search posts and projects…', cn: '搜索文章与项目…' },
    'search-hint': { en: 'Press', cn: '按' },
    'search-or':   { en: 'or', cn: '或' },
    'search-to':   { en: 'to jump here', cn: '快速搜索' },

    /* 统计瓦片 */
    'tile-posts':     { en: 'Posts',     cn: '文章' },
    'tile-projects':  { en: 'Projects',  cn: '项目' },
    'tile-stars':     { en: 'Stars',     cn: '收藏' },
    'tile-languages': { en: 'Languages', cn: '语言' },
    'tile-repos':     { en: 'Repos',     cn: '仓库' },
    'tile-on-gitee':  { en: 'On Gitee',  cn: 'Gitee' },

    /* 段落标题 */
    'sec-news':      { en: 'News',              cn: '我的新闻' },
    'sec-latest':    { en: 'Latest Posts',     cn: '最新文章' },
    'sec-featured':  { en: 'Featured Projects', cn: '精选项目' },
    'sec-topics':    { en: 'Topics',            cn: '主题' },
    'sec-all-posts': { en: 'All Posts',         cn: '所有文章' },
    'sec-oss':       { en: 'Open Source Projects', cn: '开源项目' },
    'sec-find-me':   { en: 'Find me on',         cn: '联系方式' },
    'sec-about':     { en: 'About Me',           cn: '关于我' },

    /* 新闻动态 */
    'news-post':         { en: 'New Post',     cn: '新文章' },
    'news-project':      { en: 'New Project',  cn: '新项目' },
    'news-all-posts':    { en: 'All posts →',  cn: '全部文章 →' },
    'news-all-projects': { en: 'All projects →', cn: '全部项目 →' },

    /* 链接 */
    'view-all': { en: 'View all →', cn: '查看全部 →' },

    /* 空状态 / 错误 */
    'empty-posts':   { en: 'No posts yet.',           cn: '暂无文章。' },
    'empty-projects':{ en: 'No projects yet.',        cn: '暂无项目。' },
    'empty-topics':  { en: 'No topics yet',           cn: '暂无主题' },
    'post-not-found':{ en: '😕 Post not found',       cn: '😕 文章未找到' },
    'back-home':     { en: 'Back to home',            cn: '返回首页' },
    'back-list':     { en: '← Back to list',          cn: '← 返回列表' },
    'post-prev':     { en: 'Older',                   cn: '旧文' },
    'post-next':     { en: 'Newer',                   cn: '新文' },
    'post-nav':      { en: 'Post navigation',         cn: '文章导航' },
    'load-fail':     { en: '😕 Failed to load post',  cn: '😕 文章加载失败' },

    /* 侧栏 */
    'sidebar-status': { en: 'Building things on the web', cn: '正在构建互联网产品' },
    'sidebar-topics': { en: 'Topics', cn: '主题' },
    'sidebar-stack':  { en: 'Stack',  cn: '技术栈' },

    /* 关于页 */
    'about-hi':       { en: "Hi, I'm",                   cn: '你好，我是' },
    'about-built':    { en: 'This blog is built with pure HTML + CSS + JavaScript and hosted on Cloudflare Pages.',
                         cn: '本博客使用纯 HTML + CSS + JavaScript 构建，托管于 Cloudflare Pages。' },
    'about-tech':     { en: 'Tech Stack',   cn: '技术栈' },
    'about-contact':  { en: 'Contact',      cn: '联系方式' },
    'about-flag':     { en: 'China',        cn: '中国' },

    /* 页脚 */
    'footer': { en: 'Powered by', cn: '由' },

    /* 回到顶部 */
    'backtop': { en: 'Back to top', cn: '回到顶部' },
};

function getLang() {
    return localStorage.getItem('blog-lang') || 'en';
}

function setLang(lang) {
    if (lang !== 'en' && lang !== 'cn') lang = 'en';
    localStorage.setItem('blog-lang', lang);
    document.documentElement.setAttribute('lang', lang === 'cn' ? 'zh-CN' : 'en');

    /* 更新语言切换按钮文字 */
    const btn = document.getElementById('langBtn');
    if (btn) btn.textContent = lang === 'cn' ? 'EN' : '中';

    /* 先处理深层元素，再处理浅层，避免 innerHTML 覆盖子节点 */
    const all = Array.from(document.querySelectorAll('[data-i18n]'));
    all.sort((a, b) => {
        const dA = a.closest('[data-i18n]') === a ? 0 : 1;
        const dB = b.closest('[data-i18n]') === b ? 0 : 1;
        return dB - dA;
    });

    for (const el of all) {
        const key = el.getAttribute('data-i18n');

        /* 特殊处理：hero 标题包含嵌套 <span class="grad">，I18N 中为 null */
        if (key === 'hero-heading') {
            const inner = el.querySelector('.grad');
            if (inner) {
                el.innerHTML = (lang === 'cn' ? '关于 ' : 'Notes on ')
                    + '<span class="grad">' + (lang === 'cn' ? '代码、游戏与万物之间' : 'code, games &amp; everything in between') + '</span>';
            }
            continue;
        }

        const dict = I18N[key];
        if (!dict) continue;

        el.textContent = dict[lang] || dict.en;
    }

    /* 搜索框 placeholder 不在 data-i18n 流程里，单独处理 */
    const si = document.getElementById('search-input');
    if (si) si.placeholder = I18N['search-ph'][lang] || I18N['search-ph'].en;

    /* 动态侧栏文本 */
    const statusEl = document.querySelector('.status');
    if (statusEl) {
        const dot = statusEl.querySelector('.dot');
        statusEl.textContent = I18N['sidebar-status'][lang] || I18N['sidebar-status'].en;
        if (dot) statusEl.prepend(dot);
    }

    /* 侧栏 section 标题 */
    document.querySelectorAll('.side-title').forEach(el => {
        if (el.textContent.trim() === 'Topics' || el.textContent.trim() === '主题')
            el.textContent = I18N['sidebar-topics'][lang] || I18N['sidebar-topics'].en;
        if (el.textContent.trim() === 'Stack' || el.textContent.trim() === '技术栈')
            el.textContent = I18N['sidebar-stack'][lang] || I18N['sidebar-stack'].en;
    });

    /* 回到顶部 tooltip */
    const bt = document.getElementById('backtop');
    if (bt) {
        bt.title = I18N['backtop'][lang] || I18N['backtop'].en;
        bt.setAttribute('aria-label', I18N['backtop'][lang] || I18N['backtop'].en);
    }

    /* 主题按钮 tooltip */
    document.querySelectorAll('.theme-btn').forEach(b => {
        const map = { light: { en: 'Light', cn: '浅色' }, sepia: { en: 'Sepia', cn: '护眼' }, dark: { en: 'Dark', cn: '深色' } };
        const t = map[b.dataset.themeBtn];
        if (t) b.title = t[lang] || t.en;
    });

    /* aria-label 也要跟着语言走（文末导航、国旗等） */
    document.querySelectorAll('[data-i18n-label]').forEach(el => {
        const dict = I18N[el.getAttribute('data-i18n-label')];
        if (dict) el.setAttribute('aria-label', dict[lang] || dict.en);
    });

    /* 更新页面 title */
    const curHash = location.hash.replace('#/', '') || 'home';
    if (curHash.startsWith('post/') && currentPostTitle) {
        document.title = currentPostTitle + ' - ' + SITE.name;
    } else {
        const titleMap = { home: '', posts: I18N['nav-posts'][lang], projects: I18N['nav-projects'][lang], about: I18N['nav-about'][lang] };
        const prefix = titleMap[curHash] || '';
        document.title = prefix ? prefix + ' - ' + SITE.name : SITE.name + "'s Blog";
    }
}

/* ============================================================
   1. 站点配置
   ============================================================ */
const SITE = {
    name: 'CoMoYo-Yanke',
    avatar: 'CY',
    bio: 'A place to record learning, thoughts and life.',
    github: 'https://github.com/ComoYo-Yanke',
    gitee: 'https://gitee.com/yanke_4_0',
    email: 'comoyoyanke@outlook.com',
};

/* ============================================================
   2. 文章清单
   ── 不再手写数组：清单由 scripts/build-posts.mjs 扫描 posts/*.md 生成，
      文章元信息写在每个 .md 顶部的 front matter 里
   ── 新增文章 = 往 posts/ 丢一个 .md（然后跑一次脚本）
============================================================ */
const POSTS_INDEX = 'posts/index.json';
let POSTS = [];
let postsError = null;
let postsLoaded = false;

/* 去掉 .md 顶部的 front matter，否则会被 marked 当成正文渲染出来 */
function stripFrontMatter(md) {
    return md.replace(/^﻿?---[ \t]*\r?\n[\s\S]*?\r?\n---[ \t]*(\r?\n|$)/, '');
}

/* 载入清单。no-cache 保证重新部署后立刻能看到新文章，而不是吃缓存 */
async function loadPosts() {
    if (postsLoaded) return POSTS;
    try {
        const res = await fetch(POSTS_INDEX, { cache: 'no-cache' });
        if (!res.ok) throw new Error('HTTP ' + res.status);
        const data = await res.json();
        POSTS = Array.isArray(data) ? data : (data.posts || []);
        postsLoaded = true;
        postsError = null; // 上次失败过，这次成功了就把错误清掉
    } catch (e) {
        /* 不设 postsLoaded，这样切页面时还会再试一次 */
        postsError = e.message;
        console.error('[posts] 载入 ' + POSTS_INDEX + ' 失败：' + e.message);
    }
    return POSTS;
}

/* 清单载入失败时给个能自救的提示，而不是干巴巴一句 "No posts yet" */
function postsErrorHTML() {
    return `
    <div class="empty">
      <p>😕 Could not load <code>${POSTS_INDEX}</code> (${postsError})</p>
      <p style="margin-top:10px;font-size:.9em">
        Run <code>node scripts/build-posts.mjs</code> to regenerate it, then reload.
      </p>
    </div>`;
}

/* ============================================================
   3. 开源项目清单
   ── 数据来源：GitHub API / Gitee API，抓取于 2026-12-26
   ── langs 里带 pct 的为仓库语言占比统计；不带 pct 的为仓库文件构成
============================================================ */
/* 语言配色，取自 GitHub Linguist */
const LANG_COLORS = {
    JavaScript: '#f1e05a',
    TypeScript: '#3178c6',
    Vue: '#41b883',
    CSS: '#563d7c',
    SCSS: '#c6538c',
    Sass: '#a53b70',
    HTML: '#e34c26',
    Python: '#3572A5',
    Java: '#b07219',
    Markdown: '#083fa1',
    GDScript: '#355570',
    'C++': '#f34b7d',
    'C#': '#178600',
    Go: '#00ADD8',
    Shell: '#89e051',
};

const PROJECTS = [
    {
        name: 'MOA',
        desc: 'Minecraft Online Assistant — a desktop tool that simplifies online multiplayer, supporting LAN, VPN, server and intranet penetration. Fully free and non-profit.',
        url: 'https://github.com/ComoYo-Yanke/MOA',
        icon: '⛏️',
        host: 'github',
        featured: true,
        langs: [
            { name: 'Vue', pct: 72.5 },
            { name: 'JavaScript', pct: 11.9 },
            { name: 'CSS', pct: 7.6 },
            { name: 'TypeScript', pct: 6.4 },
            { name: 'HTML', pct: 1.6 },
        ],
        stars: 1,
    },
    {
        name: 'my-daw',
        desc: 'A digital audio workstation (DAW), similar to FL Studio.',
        url: 'https://github.com/ComoYo-Yanke/my-daw',
        icon: '🎹',
        host: 'github',
        featured: true,
        langs: [
            { name: 'TypeScript', pct: 90.3 },
            { name: 'CSS', pct: 9.6 },
        ],
        stars: 1,
    },
    {
        name: 'CCHabit',
        desc: 'Fully local · No server · No account · No network. A TapHabit-style habit tracker — all data lives in WeChat Mini Program storage.',
        url: 'https://github.com/ComoYo-Yanke/CCHabit',
        icon: '🌱',
        host: 'github',
        featured: true,
        langs: [{ name: 'JavaScript', pct: 100 }],
        stars: 1,
    },
    {
        name: 'AI-Blog',
        desc: 'An enterprise-grade full-stack blog platform with real-time capabilities.',
        url: 'https://github.com/ComoYo-Yanke/AI-Blog',
        icon: '📰',
        host: 'github',
        langs: [
            { name: 'Vue', pct: 48.0 },
            { name: 'Java', pct: 44.4 },
            { name: 'JavaScript', pct: 5.0 },
            { name: 'CSS', pct: 2.4 },
        ],
        stars: 0,
    },
    {
        name: 'flight-control-ground-station',
        desc: 'A ground control station for drones with WebSocket communication, real-time map display and autonomous navigation.',
        url: 'https://github.com/ComoYo-Yanke/flight-control-ground-station',
        icon: '🛩️',
        host: 'github',
        langs: [
            { name: 'Python', pct: 82.2 },
            { name: 'HTML', pct: 17.8 },
        ],
        stars: 1,
    },
    {
        name: 'hly-system',
        desc: "Records the user's health status, including daily meals, water intake, wake-up and sleep times, and exercise.",
        url: 'https://github.com/ComoYo-Yanke/hly-system',
        icon: '🩺',
        host: 'github',
        langs: [
            { name: 'Java', pct: 98.2 },
            { name: 'JavaScript', pct: 1.2 },
        ],
        stars: 0,
    },
    {
        name: 'HCIA-Practice-miniProgramme',
        desc: 'A practice mini-program tailored for HCIA exam preparation. Native WeChat mini-program, zero backend, entirely local — import your own question bank and drill it on the memory curve.',
        url: 'https://gitee.com/yanke_4_0/base_bank_practice',
        icon: '📚',
        host: 'gitee',
        langs: [{ name: 'TypeScript' }, { name: 'Sass' }],
        stars: 2,
    },
    {
        name: 'Class Fee System',
        desc: 'A class common-account bookkeeping tool built with Spring Boot 3, Vue 3, Element Plus, ECharts and SQLite.',
        url: 'https://gitee.com/yanke_4_0/class-fee-system',
        icon: '💰',
        host: 'gitee',
        langs: [{ name: 'Java' }, { name: 'Vue' }],
        stars: 5,
    },
    {
        name: 'LiMind',
        desc: 'A lightweight, free mind-mapping tool based on Electron.',
        url: 'https://gitee.com/yanke_4_0/imf-post',
        icon: '🧠',
        host: 'gitee',
        langs: [{ name: 'Vue' }, { name: 'JavaScript' }],
        stars: 2,
    },
    {
        name: 'Self_Official_Web',
        desc: 'The website I use for my official and personal presence.',
        url: 'https://github.com/ComoYo-Yanke/self_-official_-web',
        icon: '🌐',
        host: 'github',
        langs: [
            { name: 'Vue', pct: 58.5 },
            { name: 'CSS', pct: 17.1 },
            { name: 'Java', pct: 13.8 },
            { name: 'HTML', pct: 6.7 },
            { name: 'JavaScript', pct: 3.9 },
        ],
        stars: 0,
    },
    {
        name: 'comprehensive-test-result',
        desc: 'lzy-zongce',
        url: 'https://github.com/ComoYo-Yanke/comprehensive-test-result',
        icon: '🧑‍🎓',
        host: 'github',
        langs: [
            { name: 'Java', pct: 63.8 },
            { name: 'Vue', pct: 31.8 },
            { name: 'JavaScript', pct: 4.1 },
            { name: 'HTML', pct: 0.2 },
        ],
        stars: 1,
    },
    {
        name: 'Ubuntu-Web-SSH-Local',
        desc: 'A local web-page about ssh to remote Ubuntu server',
        url: 'https://github.com/ComoYo-Yanke/Ubuntu-Web-SSH-Local',
        icon: '🖥️',
        host: 'github',
        langs: [
            { name: 'HTML', pct: 81.5 },
            { name: 'JavaScript', pct: 18.5 },
        ],
        stars: 0,
    },
    {
        name: 'My-Blog',
        desc: 'This very blog — a pure static personal site built with HTML, CSS and vanilla JavaScript, deployed on Cloudflare Pages.',
        url: 'https://github.com/ComoYo-Yanke/My-Blog',
        icon: '🌐',
        host: 'github',
        langs: [
            { name: 'JavaScript', pct: 66.4 },
            { name: 'HTML', pct: 23.4 },
            { name: 'CSS', pct: 10.1 },
        ],
        stars: 1,
    },
    {
        name: 'TankTown',
        desc: '钢铁小镇 (Steel Town) — a Godot 4.5 tank battle game with armor penetration, track physics, destruction effects and rich graphics settings, built with GPT-6.3 Astra.',
        url: 'https://github.com/ComoYo-Yanke/TankTown',
        icon: '💥',
        host: 'github',
        langs: [
            { name: 'GDScript', pct: 96.8 },
            { name: 'Python', pct: 1.8 },
        ],
        stars: 0,
    },
    {
        name: 'Moonpost',
        desc: '月沉邮局 (Moonpost) — a Chinese narrative puzzle game made with Godot 4.5: sail a paper boat, collect ten letters and uncover a mother\'s story. 10 levels, 2 endings.',
        url: 'https://github.com/ComoYo-Yanke/Moonpost',
        icon: '🌙',
        host: 'github',
        langs: [{ name: 'GDScript', pct: 100 }],
        stars: 0,
    },
    {
        name: 'rustWarning_Godot',
        desc: 'rustDemo — a learning-oriented real-time strategy prototype in Godot 4.5 with data-driven units, mod support, pathfinding, combat, economy and strategic enemy AI.',
        url: 'https://github.com/ComoYo-Yanke/rustWarning_Godot',
        icon: '⚔️',
        host: 'github',
        langs: [
            { name: 'GDScript', pct: 90.2 },
            { name: 'Python', pct: 9.8 },
        ],
        stars: 0,
    },
    {
        name: 'Lnk-Jianghu',
        desc: 'Ink Jianghu (墨江湖) — a third-person ink-wash action roguelite running on pure HTML + WebGL (Three.js), with no build step and playable offline.',
        url: 'https://github.com/ComoYo-Yanke/Lnk-Jianghu',
        icon: '🖌️',
        host: 'github',
        langs: [
            { name: 'JavaScript', pct: 93.6 },
            { name: 'CSS', pct: 5.2 },
            { name: 'HTML', pct: 1.2 },
        ],
        stars: 0,
    },
    {
        name: 'duanJinag',
        desc: '断江 (Duanjiang) — a third-person ink-wash swordfight for the browser; choose a fighter and follow a killer across a snow-bound river in a single HTML file.',
        url: 'https://github.com/ComoYo-Yanke/duanJinag',
        icon: '🗡️',
        host: 'github',
        langs: [
            { name: 'HTML', pct: 98.6 },
            { name: 'JavaScript', pct: 1.4 },
        ],
        stars: 0,
    },
    {
        name: 'STOMPLAB',
        desc: 'A web audio guitar rig — a stompbox-style effects chain built with JavaScript and the Web Audio API.',
        url: 'https://github.com/ComoYo-Yanke/STOMPLAB',
        icon: '🎸',
        host: 'github',
        langs: [
            { name: 'JavaScript', pct: 53.8 },
            { name: 'CSS', pct: 36.3 },
            { name: 'HTML', pct: 9.5 },
        ],
        stars: 0,
    },
    {
        name: 'ai-practice-cube-player',
        desc: '俄罗斯方块 AI · 遗传算法训练台 — evolve a Tetris-playing AI from scratch with a genetic algorithm, with live training visualization and fitness curves.',
        url: 'https://github.com/ComoYo-Yanke/ai-practice-cube-player',
        icon: '🧬',
        host: 'github',
        langs: [
            { name: 'JavaScript', pct: 62.9 },
            { name: 'HTML', pct: 37.1 },
        ],
        stars: 0,
    },
    {
        name: 'PentestKit',
        desc: 'A modular penetration-testing learning toolkit written with the pure Python standard library, for authorized testing and teaching — every module explains the why behind the code.',
        url: 'https://github.com/ComoYo-Yanke/course_work_for_ai',
        icon: '🛡️',
        host: 'github',
        langs: [{ name: 'Python', pct: 100 }],
        stars: 0,
    },
    {
        name: 'my_first_ai_agent',
        desc: '贴身女仆 铃兰 — a local AI agent with a tool loop, web search and a FastAPI + single-file web chat UI.',
        url: 'https://github.com/ComoYo-Yanke/my_first_ai_agent',
        icon: '🤖',
        host: 'github',
        langs: [
            { name: 'Python', pct: 69.1 },
            { name: 'HTML', pct: 30.9 },
        ],
        stars: 0,
    },
    {
        name: 'sky-take-out-new',
        desc: '苍穹外卖 — a Spring Boot food-delivery course project rebuilt by hand in the AI era (sky-common / sky-pojo / sky-server).',
        url: 'https://github.com/ComoYo-Yanke/sky-take-out-new',
        icon: '🍜',
        host: 'github',
        langs: [{ name: 'Java', pct: 100 }],
        stars: 0,
    },
    {
        name: 'Mint-C',
        desc: 'A web-based digit recognition tool: C++23 backend for CNN inference and training, Vue 3 frontend with dataset management, visual dashboard and real-time recognition.',
        url: 'https://github.com/ComoYo-Yanke/Mint-C',
        icon: '🔢',
        host: 'github',
        langs: [
            { name: 'C++', pct: 50.0 },
            { name: 'Vue', pct: 31.4 },
            { name: 'JavaScript', pct: 16.6 },
        ],
        stars: 0,
    },
    {
        name: 'RainyNightGatehouse',
        desc: '雨夜门房 (Rainy Night Gatehouse) — a Godot 4.5 text adventure: cover the night shift for Old Zhou on a stormy night, five windows, and the last bus out.',
        url: 'https://github.com/ComoYo-Yanke/RainyNightGatehouse',
        icon: '🌧️',
        host: 'github',
        langs: [
            { name: 'GDScript', pct: 98.8 },
            { name: 'Python', pct: 1.2 },
        ],
        stars: 0,
    },
    {
        name: 'data-visualization-tool',
        desc: 'A local desktop data visualization tool built with Electron and Chart.js — edit tables inline, import CSV / Excel, and chart line, bar, pie, donut and scatter views.',
        url: 'https://github.com/ComoYo-Yanke/data-visualization-tool',
        icon: '📊',
        host: 'github',
        langs: [
            { name: 'HTML', pct: 83.8 },
            { name: 'JavaScript', pct: 16.2 },
        ],
        stars: 0,
    },
    {
        name: 'Harness',
        desc: 'A personal AI workbench that runs in the browser: a Node.js local server, a React UI and SQLite for conversations, plugins and tool configs.',
        url: 'https://github.com/ComoYo-Yanke/Harness',
        icon: '🧰',
        host: 'github',
        langs: [
            { name: 'JavaScript', pct: 78.6 },
            { name: 'CSS', pct: 11.3 },
            { name: 'HTML', pct: 9.9 },
        ],
        stars: 0,
    },
    {
        name: 'TapHabit-2.0',
        desc: 'TapHabit 2.0 — a habit-tracking app with a Go + SQLite backend and a native WeChat mini-program client.',
        url: 'https://github.com/ComoYo-Yanke/TapHabit-2.0',
        icon: '🎯',
        host: 'github',
        langs: [
            { name: 'JavaScript', pct: 87.9 },
            { name: 'Go', pct: 7.9 },
            { name: 'CSS', pct: 2.4 },
            { name: 'HTML', pct: 1.3 },
        ],
        stars: 0,
    },
    {
        name: 'InkLink-Lite',
        desc: 'Use an iPad + Apple Pencil as a wireless pen for Windows 11 — the lightweight version: one web page and one WebSocket, no WebRTC.',
        url: 'https://github.com/ComoYo-Yanke/InkLink-Lite',
        icon: '✏️',
        host: 'github',
        langs: [
            { name: 'JavaScript', pct: 54.8 },
            { name: 'HTML', pct: 44.3 },
        ],
        stars: 0,
    },
    {
        name: 'InkLink',
        desc: 'Turn an iPad + Apple Pencil into a wireless pressure-sensitive drawing tablet for Windows 11 (WebRTC + Windows Ink).',
        url: 'https://github.com/ComoYo-Yanke/InkLink',
        icon: '🖊️',
        host: 'github',
        langs: [
            { name: 'HTML', pct: 59.7 },
            { name: 'JavaScript', pct: 39.4 },
        ],
        stars: 0,
    },
    {
        name: 'Personal-Portal',
        desc: 'Personal Portal · NODE//OPS — a self-hosted personal console with file transfer, host performance overview, process inspection and user management, built with Spring Boot 3 + Vue 3 + MySQL.',
        url: 'https://github.com/ComoYo-Yanke/Personal-Portal',
        icon: '🔐',
        host: 'github',
        langs: [
            { name: 'Vue', pct: 42.2 },
            { name: 'Java', pct: 37.1 },
            { name: 'Shell', pct: 13.0 },
            { name: 'JavaScript', pct: 4.1 },
            { name: 'CSS', pct: 3.4 },
        ],
        stars: 0,
    },
    {
        name: 'aiCodeGame',
        desc: 'A tiny Godot 4.5 arcade game: dodge the meteors falling from the sky to score, press R to restart after a hit.',
        url: 'https://github.com/ComoYo-Yanke/aiCodeGame',
        icon: '☄️',
        host: 'github',
        langs: [{ name: 'GDScript', pct: 100 }],
        stars: 0,
    },
    {
        name: 'GalgameDemo01',
        desc: 'A fan visual-novel demo in Godot 4.5 (C#) with typewriter text, background switching and character expression sprites.',
        url: 'https://github.com/ComoYo-Yanke/GalgameDemo01',
        icon: '💬',
        host: 'github',
        langs: [{ name: 'C#', pct: 100 }],
        stars: 0,
    },
    {
        name: 'LittleManTest',
        desc: 'Godot 4.5 (C#) practice project: a Player sprite that listens to keyboard and mouse input (placeholder implementation).',
        url: 'https://github.com/ComoYo-Yanke/LittleManTest',
        icon: '🕹️',
        host: 'github',
        langs: [{ name: 'C#', pct: 100 }],
        stars: 0,
    },
    {
        name: 'OutoMa',
        desc: 'Godot 4.5 (C#) practice project: a top-down CharacterBody2D movement controller with adjustable move speed.',
        url: 'https://github.com/ComoYo-Yanke/OutoMa',
        icon: '🏃',
        host: 'github',
        langs: [{ name: 'C#', pct: 100 }],
        stars: 0,
    }
];

/* ============================================================
   4. 主题持久化
   ============================================================ */
const THEMES = ['light', 'sepia', 'dark'];

function applyTheme(theme) {
    if (!THEMES.includes(theme)) theme = 'light';
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('blog-theme', theme);
    document.querySelectorAll('[data-theme-btn]').forEach(btn => {
        btn.classList.toggle('active', btn.dataset.themeBtn === theme);
    });
}

/* ============================================================
   5. 路由
   ============================================================ */
function navigate(path) { location.hash = '#/' + path; }

/* slug 里的中文等字符在 URL 里是百分号编码的，取出来要还原 */
function decodeSlug(s) {
    try { return decodeURIComponent(s); } catch (e) { return s; }
}

function parseRoute() {
    const raw = location.hash.replace(/^#\/?/, '');
    const parts = raw.split('/').filter(Boolean);
    if (parts.length === 0) return { page: 'home' };
    if (parts[0] === 'posts') return { page: 'posts' };
    if (parts[0] === 'projects') return { page: 'projects' };
    if (parts[0] === 'about') return { page: 'about' };
    if (parts[0] === 'post' && parts[1]) return { page: 'post', slug: decodeSlug(parts[1]) };
    return { page: 'home' };
}

/* 文章之间会互相引用（[01_xxx](01_xxx.md)）。浏览器把这种链接当普通相对路径请求，
   落到 /01_xxx.md 直接 404。这里换成站内路由 #/post/<slug>，交给 hashchange 处理。 */
function postHref(target) {
    const clean = decodeURIComponent(String(target).split('#')[0].split('?')[0]).replace(/^\.?\//, '');
    if (!/\.md$/i.test(clean)) return null;
    const stem = clean.replace(/\.md$/i, '');
    const hit = POSTS.find(p => (p.file || '').toLowerCase() === clean.toLowerCase())
        || POSTS.find(p => p.slug === clean)
        || POSTS.find(p => p.slug === stem)
        || POSTS.find(p => (p.file || '').replace(/\.md$/i, '') === stem);
    return hit ? '#/post/' + encodeURIComponent(hit.slug) : null;
}

/* 渲染完正文后把 .md 链接改成站内跳转。
   万一指向一个没发布的文件（比如 _draft.md），就退回指向 posts/ 下的原始 .md。 */
function rewritePostLinks(html) {
    return html.replace(/href=(["'])([^"']+\.md(?:#[^"']*)?)\1/gi, (all, q, target) => {
        const href = postHref(target);
        if (href) return 'href=' + q + href + q;
        const clean = decodeURIComponent(String(target).split('#')[0]).replace(/^\.?\//, '');
        return 'href=' + q + 'posts/' + clean + q;
    });
}

/* ============================================================
   6. 工具函数
   ============================================================ */
const app = document.getElementById('app');

function setActiveNav(page) {
    document.querySelectorAll('[data-nav]').forEach(el => {
        el.classList.toggle('active', el.dataset.nav === page);
    });
}

function showToast(msg) {
    const toast = document.getElementById('toast');
    toast.textContent = msg;
    toast.classList.add('show');
    clearTimeout(toast._timer);
    toast._timer = setTimeout(() => toast.classList.remove('show'), 1800);
}

async function copyText(text, btn) {
    try {
        if (navigator.clipboard && window.isSecureContext) {
            await navigator.clipboard.writeText(text);
        } else {
            // 兼容旧浏览器 / 非 HTTPS
            const ta = document.createElement('textarea');
            ta.value = text;
            ta.style.position = 'fixed';
            ta.style.opacity = '0';
            document.body.appendChild(ta);
            ta.select();
            document.execCommand('copy');
            document.body.removeChild(ta);
        }
        showToast('✅ Copied: ' + text);
        if (btn) {
            const original = btn.innerHTML;
            btn.classList.add('copied');
            btn.innerHTML = '✓ Copied';
            setTimeout(() => {
                btn.classList.remove('copied');
                btn.innerHTML = original;
            }, 1500);
        }
    } catch (e) {
        showToast('❌ Copy failed');
    }
}

/* SVG 图标 */
const ICONS = {
    github: `<svg viewBox="0 0 24 24"><path d="M12 .5C5.7.5.5 5.7.5 12c0 5.1 3.3 9.4 7.9 10.9.6.1.8-.2.8-.6v-2c-3.2.7-3.9-1.5-3.9-1.5-.5-1.3-1.3-1.7-1.3-1.7-1.1-.7.1-.7.1-.7 1.2.1 1.8 1.2 1.8 1.2 1 1.8 2.8 1.3 3.5 1 .1-.8.4-1.3.7-1.6-2.6-.3-5.3-1.3-5.3-5.8 0-1.3.5-2.3 1.2-3.2-.1-.3-.5-1.5.1-3 0 0 1-.3 3.3 1.2a11.5 11.5 0 016 0c2.3-1.5 3.3-1.2 3.3-1.2.6 1.5.2 2.7.1 3 .8.9 1.2 1.9 1.2 3.2 0 4.5-2.7 5.5-5.3 5.8.4.4.8 1.1.8 2.2v3.3c0 .4.2.7.8.6 4.6-1.5 7.9-5.8 7.9-10.9C23.5 5.7 18.3.5 12 .5z"/></svg>`,
    gitee: `<svg viewBox="0 0 24 24"><path d="M11.984 0A12 12 0 0 0 0 12a12 12 0 0 0 12 12 12 12 0 0 0 12-12A12 12 0 0 0 12 0a12 12 0 0 0-.016 0zm6.09 5.333c.328 0 .593.266.592.593v1.482a.594.594 0 0 1-.593.592H9.777c-.982 0-1.778.796-1.778 1.778v5.63c0 .327.266.592.593.592h5.63c.982 0 1.778-.796 1.778-1.778v-.296a.593.593 0 0 0-.592-.593h-4.15a.592.592 0 0 1-.592-.592v-1.482a.593.593 0 0 1 .593-.592h6.815c.327 0 .593.265.593.592v3.408a4 4 0 0 1-4 4H5.926a.593.593 0 0 1-.593-.593V9.778a4.444 4.444 0 0 1 4.445-4.444h8.296Z"/></svg>`,
    mail: `<svg viewBox="0 0 24 24"><path d="M20 4H4a2 2 0 00-2 2v12a2 2 0 002 2h16a2 2 0 002-2V6a2 2 0 00-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z"/></svg>`,
    copy: `<svg viewBox="0 0 24 24" style="width:14px;height:14px;fill:currentColor"><path d="M16 1H4a2 2 0 00-2 2v14h2V3h12V1zm3 4H8a2 2 0 00-2 2v14a2 2 0 002 2h11a2 2 0 002-2V7a2 2 0 00-2-2zm0 16H8V7h11v14z"/></svg>`,
    star: `<svg viewBox="0 0 24 24" style="width:13px;height:13px;fill:currentColor"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/></svg>`,
    search: `<svg viewBox="0 0 24 24" style="width:14px;height:14px;fill:currentColor"><path d="M15.5 14h-.79l-.28-.27A6.47 6.47 0 0016 9.5 6.5 6.5 0 109.5 16c1.61 0 3.09-.59 4.23-1.57l.27.28v.79l4.99 4.99L20.48 19l-4.98-5zm-6 0C7.01 14 5 11.99 5 9.5S7.01 5 9.5 5 14 7.01 14 9.5 11.99 14 9.5 14z"/></svg>`,
};

/* 生成社交按钮 HTML */
function socialButtons() {
    return `
    <a class="social-btn" href="${SITE.github}" target="_blank" rel="noopener">
      ${ICONS.github} GitHub
    </a>
    <a class="social-btn" href="${SITE.gitee}" target="_blank" rel="noopener">
      ${ICONS.gitee} Gitee
    </a>
    <button class="social-btn" onclick="copyText('${SITE.email}', this)">
      ${ICONS.mail} Email
    </button>
  `;
}

/* ============================================================
   7. 渲染页面
   ============================================================ */

/* -------- 首页 -------- */
/* -------- 文章卡片（首页 / 文章页共用） -------- */
/* hl 只在搜索结果里传进来（负责转义 + 高亮）；平时用 esc 转义。
   用 typeof 判断而不是真值判断：.map(renderPostCard) 会把下标当成第二个参数传进来。 */
function renderPostCard(p, hl) {
    const T = (field, s) => (typeof hl === 'function' ? hl(field, s) : esc(s));
    const tags = (p.tags || []).map(tag => `<span class="tag">${esc(tag)}</span>`).join('');
    return `
    <a class="post-card" onclick="navigate('post/${encodeURIComponent(p.slug)}')">
      <div class="pc-main">
        <h2>${T('title', p.title)}</h2>
        ${p.excerpt ? `<div class="excerpt">${T('excerpt', p.excerpt)}</div>` : ''}
        ${tags ? `<div class="post-meta">${tags}</div>` : ''}
      </div>
      <div class="pc-side">
        <time class="pc-date">${p.date}</time>
        <span class="pc-arrow">→</span>
      </div>
    </a>
  `;
}

/* 按日期倒序，文章页和首页都用同一个顺序 */
function sortedPosts() {
    return POSTS.slice().sort((a, b) => b.date.localeCompare(a.date));
}

function postCardsHTML() {
    const sorted = sortedPosts();
    if (!sorted.length) return postsError ? postsErrorHTML() : '<div class="empty">No posts yet.</div>';
    return sorted.map(renderPostCard).join('');
}

/* -------- 站点统计（首页数据块 / 侧栏共用） -------- */
function siteStats() {
    const langs = new Set();
    let stars = 0;
    for (const p of PROJECTS) {
        if (typeof p.stars === 'number') stars += p.stars;
        (p.langs || []).forEach(l => langs.add(l.name));
    }
    return { posts: POSTS.length, projects: PROJECTS.length, stars, languages: langs.size };
}

/* 所有文章标签按出现次数排序，取前 n 个 */
function topTags(n = 8) {
    const counts = new Map();
    for (const p of POSTS) {
        for (const tag of (p.tags || [])) counts.set(tag, (counts.get(tag) || 0) + 1);
    }
    return [...counts.entries()]
        .sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]))
        .slice(0, n)
        .map(([name, count]) => ({ name, count }));
}

function chipsHTML(tags) {
    return tags.map(t => `<span class="chip">${esc(t.name)}<span class="n">${t.count}</span></span>`).join('');
}

/* -------- 动效小工具 -------- */
const reducedMotion = () => {
    try {
        return !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
    } catch (e) {
        return false;
    }
};

/* 换了页面就让内容区重新播一次入场动画 */
function enterPage() {
    if (!app || !app.classList) return;
    app.classList.remove('page-enter');
    void app.offsetWidth; /* 强制回流，动画才会重新开始 */
    app.classList.add('page-enter');
    updateBackTop();
    setLang(getLang()); /* 每次路由切换后重新应用语言 */
}

/* 数字从 0 数到目标值 */
function countUp(el, target, dur) {
    const n = Number(target);
    if (!el || !isFinite(n) || reducedMotion() || typeof requestAnimationFrame !== 'function') {
        if (el) el.textContent = target;
        return;
    }
    const now = () => (window.performance && performance.now ? performance.now() : Date.now());
    const t0 = now(), d = dur || 650;
    el.textContent = '0';
    const tick = () => {
        const p = Math.min(1, (now() - t0) / d);
        const eased = 1 - Math.pow(1 - p, 3); /* easeOutCubic */
        el.textContent = String(Math.round(n * eased));
        if (p < 1) requestAnimationFrame(tick);
        else el.textContent = String(n);
    };
    requestAnimationFrame(tick);
}

/* 把当前页面里带数字的元素都数一遍 */
function animateTiles() {
    if (reducedMotion() || typeof document.querySelectorAll !== 'function') return;
    document.querySelectorAll('.tiles .tile b').forEach(el => {
        const n = Number(el.textContent.trim());
        if (isFinite(n) && n > 0) countUp(el, n);
    });
}

/* 侧栏那三个数字 */
function animateCounts() {
    if (reducedMotion() || typeof document.querySelectorAll !== 'function') return;
    document.querySelectorAll('.stat-row .stat b').forEach(el => {
        const n = Number(el.textContent.trim());
        if (isFinite(n) && n > 0) countUp(el, n);
    });
}

/* 文章页顶部的阅读进度条 */
function hideReadProgress() {
    const bar = document.getElementById('read-progress');
    if (!bar) return;
    bar.classList.remove('on');
    bar.style.transform = 'scaleX(0)';
}

function updateReadProgress() {
    const bar = document.getElementById('read-progress');
    if (!bar) return;
    const body = document.getElementById('post-body');
    if (!body || typeof body.getBoundingClientRect !== 'function') {
        hideReadProgress();
        return;
    }
    const rect = body.getBoundingClientRect();
    const total = rect.height - window.innerHeight;
    if (total <= 40) { /* 一屏能放下就没必要显示 */
        hideReadProgress();
        return;
    }
    const p = Math.min(1, Math.max(0, -rect.top / total));
    bar.classList.add('on');
    bar.style.transform = 'scaleX(' + p.toFixed(4) + ')';
}

/* 右下角「回到顶部」：滚过一段才出现，圆环显示整页进度 */
const BACKTOP_CIRC = 59.06; /* 2π × 9.4 */
let rocketBusy = false;

function updateBackTop() {
    const btn = document.getElementById('backtop');
    if (!btn || rocketBusy) return;
    const y = typeof window.pageYOffset === 'number' ? window.pageYOffset : (window.scrollY || 0);
    const el = document.documentElement;
    const total = el && typeof el.scrollHeight === 'number' ? el.scrollHeight - window.innerHeight : 0;
    const p = total > 0 ? Math.min(1, Math.max(0, y / total)) : 0;
    if (y > 320) btn.classList.add('show');
    else btn.classList.remove('show');
    const ring = document.getElementById('backtop-ring');
    if (ring && ring.style) ring.style.strokeDashoffset = (BACKTOP_CIRC * (1 - p)).toFixed(2);
}

function scrollToTop() {
    const smooth = !reducedMotion() && 'scrollBehavior' in document.documentElement.style;
    window.scrollTo({ top: 0, behavior: smooth ? 'smooth' : 'auto' });
}

/* 一枚小火箭的 SVG：机身 / 舷窗 / 尾翼 / 喷焰 */
const ROCKET_SVG = `
  <svg viewBox="0 0 32 44" fill="none" aria-hidden="true">
    <defs>
      <linearGradient id="fxBody" x1="16" y1="2" x2="16" y2="30" gradientUnits="userSpaceOnUse">
        <stop stop-color="#fff" stop-opacity=".95"/>
        <stop offset="1" stop-color="currentColor"/>
      </linearGradient>
    </defs>
    <path d="M16 2c5.2 4.2 7.4 10.2 7.4 16.2 0 3.9-.9 7-2.1 9.4H10.7c-1.2-2.4-2.1-5.5-2.1-9.4C8.6 12.2 10.8 6.2 16 2z"
          fill="url(#fxBody)"/>
    <circle cx="16" cy="14.5" r="3.1" fill="#0b1220" fill-opacity=".55"/>
    <circle cx="16" cy="14.5" r="3.1" stroke="#fff" stroke-opacity=".85" stroke-width="1"/>
    <path d="M10.9 24.6 6.6 32.3l5.2-1.4" fill="currentColor" fill-opacity=".85"/>
    <path d="M21.1 24.6l4.3 7.7-5.2-1.4" fill="currentColor" fill-opacity=".85"/>
    <path class="fx-flame" d="M16 28.4c-2.3 3.6-2.5 7.3-.2 10.6.2-3 1-4.6 2.4-6.4-1.4 3.4-.6 5.6.1 6.6 2.2-3.3 2-7-.3-10.8z"
          fill="currentColor" fill-opacity=".7"/>
  </svg>`;

/* 点按钮：火箭带着一串粒子冲出屏幕顶部，同时页面滚回去 */
function launchRocket() {
    const btn = document.getElementById('backtop');
    const canAnim = typeof Element.prototype.animate === 'function';
    if (!btn || !canAnim || !document.body || typeof document.body.appendChild !== 'function') {
        scrollToTop();
        return;
    }
    const r = btn.getBoundingClientRect();
    const cx = r.left + r.width / 2;
    const cy = r.top + r.height / 2;

    const layer = document.createElement('div');
    layer.className = 'fx-layer';
    document.body.appendChild(layer);

    const rocket = document.createElement('div');
    rocket.className = 'fx-rocket';
    rocket.innerHTML = ROCKET_SVG;
    rocket.style.left = cx + 'px';
    rocket.style.top = cy + 'px';
    layer.appendChild(rocket);

    /* 一小撮火星，往上散开 */
    const N = 18;
    const colors = ['var(--accent)', 'var(--accent-2)', '#ffffff'];
    for (let i = 0; i < N; i++) {
        const dot = document.createElement('span');
        const size = 4 + Math.random() * 6;
        dot.className = 'fx-spark';
        dot.style.left = cx + 'px';
        dot.style.top = cy + 'px';
        dot.style.width = dot.style.height = size + 'px';
        dot.style.margin = (-size / 2) + 'px 0 0 ' + (-size / 2) + 'px';
        dot.style.background = colors[i % colors.length];
        dot.style.boxShadow = '0 0 8px ' + colors[i % colors.length];
        layer.appendChild(dot);

        const ang = -Math.PI / 2 + (Math.random() - 0.5) * 2.4; /* 上方扇形 */
        const dist = 50 + Math.random() * 130;
        dot.animate([
            { transform: 'translate(0,0) scale(1)', opacity: 1 },
            { transform: `translate(${Math.cos(ang) * dist * 0.55}px, ${Math.sin(ang) * dist * 0.55}px) scale(.7)`, opacity: .8, offset: .55 },
            { transform: `translate(${Math.cos(ang) * dist}px, ${Math.sin(ang) * dist + 40}px) scale(.15)`, opacity: 0 },
        ], {
            duration: 620 + Math.random() * 480,
            delay: Math.random() * 120,
            easing: 'cubic-bezier(.16,.7,.3,1)',
            fill: 'forwards',
        });
    }

    /* 火箭本体：笔直向上，飞到顶部再淡出 */
    const rise = 88 - cy; /* 让机头刚好停在导航条下方 */
    const flight = rocket.animate([
        { transform: 'translateY(0) scale(1)', opacity: 1 },
        { transform: `translateY(${rise * .35}px) scale(1.06)`, opacity: 1, offset: .35 },
        { transform: `translateY(${rise * .8}px) scale(1.02)`, opacity: 1, offset: .8 },
        { transform: `translateY(${rise}px) scale(.7)`, opacity: 0 },
    ], {
        duration: 950,
        easing: 'cubic-bezier(.34,.1,.4,1)',
        fill: 'forwards',
    });

    const done = () => { if (layer.parentNode) layer.parentNode.removeChild(layer); };
    flight.onfinish = done;
    setTimeout(done, 1600); /* 兜底：动画被系统掐掉也要清场 */
}

function onBackToTop() {
    if (rocketBusy) return;
    if (reducedMotion()) { scrollToTop(); return; }
    rocketBusy = true;
    const btn = document.getElementById('backtop');
    if (btn) btn.classList.remove('show'); /* 按钮化身火箭，先让位 */
    launchRocket();
    window.scrollTo({ top: 0, behavior: 'smooth' });
    setTimeout(() => { rocketBusy = false; updateBackTop(); }, 1000);
}

/* -------- 联系方式行（文章页 / 项目页 / 关于页共用） -------- */
function contactRowsHTML() {
    const rows = [
        ['GitHub', SITE.github, SITE.github, true],
        ['Gitee', SITE.gitee, SITE.gitee, true],
        ['Email', SITE.email, 'mailto:' + SITE.email, false],
    ];
    return rows.map(([label, text, href, external]) => `
        <div class="contact-row">
          <span class="contact-label">${label}</span>
          <span class="contact-value"><a href="${href}"${external ? ' target="_blank" rel="noopener"' : ''}>${text}</a></span>
          <button class="copy-btn" onclick="copyText('${text}', this)">${ICONS.copy} Copy</button>
        </div>`).join('');
}

function contactCardHTML() {
    return `
      <div class="about-card">${contactRowsHTML()}
      </div>`;
}

/* -------- 新闻动态（首页） -------- */
const HOME_NEWS_POSTS = 3;
const HOME_NEWS_PROJECTS = 3;

/* 最新文章（按日期）+ 最新项目（按加入顺序，追加在 PROJECTS 末尾的算最新）混排 */
function homeNewsItems() {
    const posts = sortedPosts().slice(0, HOME_NEWS_POSTS);
    const projects = PROJECTS.slice(-HOME_NEWS_PROJECTS).reverse();
    const items = [];
    const max = Math.max(posts.length, projects.length);
    for (let i = 0; i < max; i++) {
        if (posts[i]) items.push({ kind: 'post', data: posts[i] });
        if (projects[i]) items.push({ kind: 'project', data: projects[i] });
    }
    return items;
}

function renderNewsItem(item) {
    if (item.kind === 'post') {
        const p = item.data;
        return `
      <a class="news-item" href="#/post/${encodeURIComponent(p.slug)}">
        <span class="news-type post" data-i18n="news-post">New Post</span>
        <span class="news-title">${esc(p.title)}</span>
        <time class="news-date">${esc(p.date)}</time>
        <span class="news-arrow">→</span>
      </a>`;
    }
    const p = item.data;
    const isLocal = p.host === 'local';
    const hostName = isLocal ? 'Local' : (p.host === 'gitee' ? 'Gitee' : 'GitHub');
    return `
      <a class="news-item" href="${p.url}"${isLocal ? '' : ' target="_blank" rel="noopener"'}>
        <span class="news-type project" data-i18n="news-project">New Project</span>
        <span class="news-title">${p.icon || '🚀'} ${esc(p.name)}</span>
        <span class="news-date">${hostName}</span>
        <span class="news-arrow">→</span>
      </a>`;
}

function newsHTML() {
    const items = homeNewsItems();
    if (!items.length) return '';
    return `
      <div class="section-title">
        <span data-i18n="sec-news">News</span>
        ${POSTS.length ? `<a class="view-all" onclick="navigate('posts')" data-i18n="news-all-posts">All posts →</a>` : ''}
        ${PROJECTS.length ? `<a class="view-all" onclick="navigate('projects')" data-i18n="news-all-projects">All projects →</a>` : ''}
      </div>
      <div class="news-list fade-in">${items.map(renderNewsItem).join('')}</div>`;
}

/* -------- 首页 -------- */
const HOME_POST_LIMIT = 3; // 首页只放最新的几篇，全部在 Posts 页

function renderHome() {
    setActiveNav('home');
    document.title = SITE.name + "'s Blog";

    const preview = sortedPosts().slice(0, HOME_POST_LIMIT);
    const postsHTML = preview.length
        ? preview.map(renderPostCard).join('')
        : (postsError ? postsErrorHTML() : '<div class="empty" data-i18n="empty-posts">No posts yet.</div>');

    /* 首页只放 featured 的项目，没标注就退回前 3 个 */
    const featured = PROJECTS.filter(p => p.featured);
    const projectsPreview = (featured.length ? featured : PROJECTS.slice(0, 3))
        .map(renderProjectCard).join('');

    const stats = siteStats();
    const tags = topTags(9);

    app.innerHTML = `
    <section class="hero glass fade-in">
      <div class="hero-eyebrow" data-i18n="hero-eyebrow">// welcome</div>
      <h1 data-i18n="hero-heading">Notes on <span class="grad">code, games &amp; everything in between</span></h1>
      <p data-i18n="hero-bio">${SITE.bio}</p>
${searchBoxHTML()}
    </section>

    <div class="tiles fade-in">
      <div class="tile glass"><b>${stats.posts}</b><span data-i18n="tile-posts">Posts</span></div>
      <div class="tile glass"><b>${stats.projects}</b><span data-i18n="tile-projects">Projects</span></div>
      <div class="tile glass"><b>${stats.stars}</b><span data-i18n="tile-stars">Stars</span></div>
      <div class="tile glass"><b>${stats.languages}</b><span data-i18n="tile-languages">Languages</span></div>
    </div>

    <div id="search-results" hidden></div>

    <div id="home-default">
      ${newsHTML()}

      <div class="section-title"><span data-i18n="sec-latest">Latest Posts</span>${POSTS.length ? `<a class="view-all" onclick="navigate('posts')" data-i18n="view-all">View all →</a>` : ''}</div>
      <div class="post-list fade-in">${postsHTML}</div>

      <div class="section-title"><span data-i18n="sec-featured">Featured Projects</span>${PROJECTS.length ? `<a class="view-all" onclick="navigate('projects')" data-i18n="view-all">View all →</a>` : ''}</div>
      <div class="project-grid fade-in">${projectsPreview}</div>

      ${tags.length ? `<div class="section-title"><span data-i18n="sec-topics">Topics</span></div>
      <div class="chips fade-in">${chipsHTML(tags)}</div>` : ''}
    </div>
  `;
    attachSearch();
    window.scrollTo(0, 0);
    enterPage();
    animateTiles();
}

/* -------- 文章页（和项目页同构） -------- */
function renderPosts() {
    setActiveNav('posts');
    document.title = 'Posts - ' + SITE.name;

    const tags = topTags(9);

    app.innerHTML = `
    <div class="fade-in">
      <div class="section-title"><span data-i18n="sec-all-posts">All Posts</span>${POSTS.length ? `<span class="count">${POSTS.length}</span>` : ''}</div>
      ${tags.length ? `<div class="chips" style="margin-bottom:18px">${chipsHTML(tags)}</div>` : ''}
      <div class="post-list">${postCardsHTML()}</div>

      <div class="section-title"><span data-i18n="sec-find-me">Find me on</span></div>
${contactCardHTML()}
    </div>
  `;
    window.scrollTo(0, 0);
    enterPage();
}

/* -------- 项目卡片 -------- */
function langColor(name) {
    return LANG_COLORS[name] || '#8b949e';
}

/* hl 同 renderPostCard：.map(renderProjectCard) 会把下标传进来，所以用 typeof 判断 */
function renderProjectCard(p, hl) {
    const T = (field, s) => (typeof hl === 'function' ? hl(field, s) : s);
    const langs = p.langs || [];
    const measured = langs.filter(l => typeof l.pct === 'number');
    const primary = langs[0];
    const isLocal = p.host === 'local';
    const hostName = isLocal ? 'Local' : (p.host === 'gitee' ? 'Gitee' : 'GitHub');

    /* 语言占比条：只在拿到平台统计数据时才画 */
    const langBar = measured.length > 1
        ? `<div class="lang-bar" title="${measured.map(l => `${l.name} ${l.pct}%`).join(' · ')}">
          ${measured.map(l => `<span style="flex:${l.pct};background:${langColor(l.name)}"></span>`).join('')}
        </div>`
        : '';

    /* 有占比 → 只列主语言（附带百分比）；无占比 → 平铺所有语言 */
    let langHTML = '';
    if (primary && measured.length) {
        langHTML = `<span class="project-lang">
          <span class="lang-dot" style="background:${langColor(primary.name)}"></span>
          ${primary.name}${measured.length > 1 ? ` ${primary.pct}%` : ''}
        </span>`;
    } else if (primary) {
        langHTML = langs.map(l => `<span class="project-lang">
          <span class="lang-dot" style="background:${langColor(l.name)}"></span>
          ${l.name}
        </span>`).join('');
    }

    /* stars 用 typeof 判断，0 也要显示出来 */
    const starsHTML = typeof p.stars === 'number'
        ? `<span class="project-stars" title="${p.stars} star${p.stars === 1 ? '' : 's'} on ${hostName}">${ICONS.star} ${p.stars}</span>`
        : '';

    /* 本地项目不新开窗口的 */
    const linkAttrs = isLocal ? '' : 'target="_blank" rel="noopener"';
    const hostIcon = isLocal ? '🔗' : (p.host === 'gitee' ? ICONS.gitee : ICONS.github);

    return `
    <a class="project-card" href="${p.url}" ${linkAttrs}>
      <div class="project-head">
        <div class="project-icon">${p.icon}</div>
        <div class="project-name">${T('name', p.name)}</div>
        <span class="project-host" title="${isLocal ? 'Local project' : 'Hosted on ' + hostName}">${hostIcon}</span>
      </div>
      <div class="project-desc">${T('desc', p.desc)}</div>
      ${langBar}
      <div class="project-foot">
        ${langHTML}
        ${starsHTML}
      </div>
    </a>
  `;
}

function renderProjects() {
    setActiveNav('projects');
    document.title = 'Projects - ' + SITE.name;

    const grid = PROJECTS.length
        ? PROJECTS.map(renderProjectCard).join('')
        : '<div class="empty" data-i18n="empty-projects">No projects yet.</div>';

    const stats = siteStats();
    const onGitee = PROJECTS.filter(p => p.host === 'gitee').length;

    app.innerHTML = `
    <div class="fade-in">
      <div class="section-title"><span data-i18n="sec-oss">Open Source Projects</span>${PROJECTS.length ? `<span class="count">${PROJECTS.length}</span>` : ''}</div>

      <div class="tiles" style="margin-bottom:20px">
        <div class="tile glass"><b>${stats.projects}</b><span data-i18n="tile-repos">Repos</span></div>
        <div class="tile glass"><b>${stats.stars}</b><span data-i18n="tile-stars">Stars</span></div>
        <div class="tile glass"><b>${stats.languages}</b><span data-i18n="tile-languages">Languages</span></div>
        <div class="tile glass"><b>${onGitee}</b><span data-i18n="tile-on-gitee">On Gitee</span></div>
      </div>

      <div class="project-grid">${grid}</div>

      <div class="section-title"><span data-i18n="sec-find-me">Find me on</span></div>
${contactCardHTML()}
    </div>
  `;
    window.scrollTo(0, 0);
    enterPage();
    animateTiles();
}

/* -------- 关于页 -------- */
function renderAbout() {
    setActiveNav('about');
    document.title = 'About - ' + SITE.name;

    app.innerHTML = `
    <div class="fade-in">
      <div class="section-title"><span data-i18n="sec-about">About Me</span></div>
      <div class="about-card">
        <svg class="about-flag" viewBox="0 0 30 20" role="img" data-i18n-label="about-flag" aria-label="China">
          <rect width="30" height="20" fill="#ee1c25" />
          <polygon fill="#ffde00" points="5.00,2.00 5.67,4.07 7.85,4.07 6.09,5.35 6.76,7.43 5.00,6.15 3.24,7.43 3.91,5.35 2.15,4.07 4.33,4.07" />
          <polygon fill="#ffde00" points="10.39,1.08 10.33,1.80 11.00,2.09 10.29,2.25 10.22,2.97 9.85,2.35 9.14,2.51 9.62,1.97 9.25,1.34 9.91,1.63" />
          <polygon fill="#ffde00" points="12.72,3.30 12.38,3.95 12.88,4.47 12.17,4.34 11.83,4.99 11.73,4.27 11.01,4.14 11.66,3.82 11.56,3.10 12.07,3.62" />
          <polygon fill="#ffde00" points="12.94,6.66 12.37,7.10 12.62,7.79 12.01,7.38 11.44,7.83 11.64,7.13 11.04,6.73 11.76,6.70 11.96,6.00 12.21,6.68" />
          <polygon fill="#ffde00" points="10.35,8.06 10.32,8.79 11.00,9.05 10.30,9.24 10.26,9.96 9.87,9.36 9.16,9.55 9.62,8.98 9.22,8.38 9.90,8.63" />
        </svg>
        <h2><span data-i18n="about-hi">Hi, I'm</span> ${SITE.name} 👋</h2>
        <p data-i18n="hero-bio">${SITE.bio}</p>
        <p data-i18n="about-built">This blog is built with pure HTML + CSS + JavaScript and hosted on Cloudflare Pages.</p>

        <h3><span data-i18n="about-tech">Tech Stack</span></h3>
        <ul>
          <li>Hosting: Cloudflare Pages</li>
          <li>Markdown: marked.js</li>
          <li>Themes: Light / Sepia / Dark, remembered via localStorage</li>
          <li>Translation: Google Translate widget (one-click)</li>
          <li>Background art: <a href="https://opengameart.org/content/sunny-sky" target="_blank" rel="noopener">Sunny sky</a> by LisadiKaprio (CC-BY 4.0), <a href="https://opengameart.org/content/three-sky-backgrounds-day-sunsetsunrise-night" target="_blank" rel="noopener">Three Sky Backgrounds</a> by KokoroReflections (CC-BY 4.0), <a href="https://opengameart.org/content/background-nightsky" target="_blank" rel="noopener">Background Nightsky</a> by tigitalart (CC0) — via OpenGameArt</li>
        </ul>

        <h3><span data-i18n="about-contact">Contact</span></h3>${contactRowsHTML()}
      </div>
    </div>
  `;
    window.scrollTo(0, 0);
    enterPage();
}

/* -------- 文章详情 -------- */
/* 当前文章标题，setLang 刷新页面 title 时用（避免被写回默认站点标题） */
let currentPostTitle = '';

/* 文末的上一篇 / 下一篇。按日期倒序排：上一篇 = 更早发布的（下标 +1），下一篇 = 更新的（下标 -1） */
function postNavHTML(meta) {
    const list = sortedPosts();
    const idx = list.findIndex(p => p.slug === meta.slug);
    if (idx === -1) return '';
    const older = list[idx + 1];
    const newer = list[idx - 1];
    if (!older && !newer) return '';
    const btn = (p, dir) => {
        if (!p) return `<span class="post-nav-spacer" aria-hidden="true"></span>`;
        const isPrev = dir === 'prev';
        const arrows = isPrev
            ? `<span class="post-nav-arrow" aria-hidden="true">←</span><span data-i18n="post-prev">Older</span>`
            : `<span data-i18n="post-next">Newer</span><span class="post-nav-arrow" aria-hidden="true">→</span>`;
        return `<a class="post-nav-btn ${dir}" href="#/post/${encodeURIComponent(p.slug)}">
          <span class="post-nav-dir">${arrows}</span>
          <span class="post-nav-title">${esc(p.title)}</span>
        </a>`;
    };
    return `<nav class="post-nav" data-i18n-label="post-nav" aria-label="Post navigation">${btn(older, 'prev')}${btn(newer, 'next')}</nav>`;
}

async function renderPost(slug, seq) {
    setActiveNav('posts'); // 文章详情属于 Posts 这一支，导航保持高亮
    const meta = POSTS.find(p => p.slug === slug);

    if (!meta) {
        currentPostTitle = '';
        app.innerHTML = `
      <div class="empty fade-in">
        <p data-i18n="post-not-found">😕 Post not found</p>
        ${postsError ? postsErrorHTML() : ''}
        <p style="margin-top:10px"><a onclick="navigate('home')" style="cursor:pointer" data-i18n="back-home">Back to home</a></p>
      </div>`;
        return;
    }

    currentPostTitle = meta.title;
    document.title = meta.title + ' - ' + SITE.name;

    app.innerHTML = `
    <a class="back-btn" onclick="navigate('home')" data-i18n="back-list">← Back to list</a>
    <article class="fade-in">
      <header class="article-header">
        <h1>${esc(meta.title)}</h1>
        <div class="post-meta">
          <span>📅 ${esc(meta.date)}</span>
          ${(meta.tags || []).map(tag => `<span class="tag">${esc(tag)}</span>`).join('')}
        </div>
      </header>
      <div class="article-content" id="post-body">
        <div class="loading"><div class="spinner"></div>Loading...</div>
      </div>
      ${postNavHTML(meta)}
    </article>
  `;
    window.scrollTo(0, 0);
    enterPage();

    const body = document.getElementById('post-body');
    /* 用清单里的真实文件名取内容：文件名可以是中文，slug 只负责 URL */
    const file = meta.file || slug + '.md';
    try {
        const res = await fetch('posts/' + encodeURIComponent(file));
        if (!res.ok) throw new Error('not found');
        const md = await res.text();
        if (seq !== navSeq) return; // 正文还在路上时用户又跳走了，别覆盖新页面
        body.innerHTML = rewritePostLinks(marked.parse(stripFrontMatter(md)));
        updateReadProgress();
    } catch (e) {
        if (seq !== navSeq) return;
        body.innerHTML = `<div class="empty" data-i18n="load-fail">😕 Failed to load post</div>`;
        return;
    }
    /* 翻译是可选项，单独兜底：它自己出问题也不能把已经渲染好的正文顶掉 */
    try {
        if (isTranslated()) triggerTranslate();
    } catch (e) {
        console.warn('[translate] ' + e.message);
    }
}

/* 每次导航自增。带 await 的渲染回来后先对一下号，
   防止慢的那次把用户已经切过去的新页面覆盖掉。
   例：清单还没载完就点了 Projects，首页那次渲染回来会把项目页顶掉。 */
let navSeq = 0;

async function router() {
    const seq = ++navSeq;
    const route = parseRoute();
    hideReadProgress(); /* 换页时先收掉，文章页渲染完会重新点亮 */
    if (route.page === 'projects') renderProjects();
    else if (route.page === 'about') renderAbout();
    else {
        await loadPosts(); // 首页 / 文章页 / 文章详情都要先拿到清单
        if (seq !== navSeq) return;
        if (route.page === 'posts') renderPosts();
        else if (route.page === 'post') await renderPost(route.slug, seq);
        else renderHome();
    }
}

/* ============================================================
   8. 搜索（首页）—— 模糊匹配文章 + 项目
   ============================================================ */

/* 分词时忽略、匹配时可以跳过的字符 */
const SEARCH_SEP = /[\s\-_./\\,;:!?()[\]{}"'`~@#$%^&*+=|<>·—–…、，。；：！？（）【】《》“”‘’]/;

/* 命中哪个字段的权重：标题 > 标签 > 摘要 > 正文 */
const FIELD_WEIGHT = { title: 2, name: 2, tags: 1.2, excerpt: 1, desc: 1, slug: .8, body: .6 };

/* 允许模糊（子序列）匹配的字段 —— 标题、名字、标签这种短而确定的。
   摘要/描述/正文只认连续子串：否则 "react" 能在一整段英文描述里凑出
   r..e..a..c..t，把压根没提它的项目也算命中。
   语言名也不做模糊："vue"/"python"/"java" 用户都是照着输入，
   放开只会让 "test" 因为 t..e..s..t 命中 TypeScript。 */
const FUZZY_FIELDS = new Set(['title', 'name', 'tags', 'slug', 'host']);

function esc(s) {
    return String(s).replace(/[&<>"']/g, c =>
        ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
}

/* 一个词对一段文本打分。命中返回 { score, ranges }，ranges 是 [start, end) 区间，用来画高亮 */
function matchText(text, q, fuzzy) {
    const lower = String(text).toLowerCase();
    const needle = q.toLowerCase();
    if (!needle) return null;

    /* 1) 连续子串优先 */
    const at = lower.indexOf(needle);
    if (at !== -1) {
        let score = 1000 - Math.min(at, 200) + needle.length * 8;
        if (at === 0) score += 120;                            // 就在开头
        else if (SEARCH_SEP.test(lower[at - 1])) score += 80;  // 词首
        return { score, ranges: [[at, at + needle.length]] };
    }

    /* 长字段到此为止，不做模糊 */
    if (!fuzzy) return null;

    /* 2) 退而求其次：子序列。跳字越多分越低，"hw" 也能命中 "Hello, World" */
    let from = 0, prev = -1, start = -1, gaps = 0, adjacent = 0;
    const hits = [];
    for (const c of needle) {
        if (SEARCH_SEP.test(c)) continue;   // query 里的空格/连字符不算数
        let found = -1;
        for (let i = from; i < lower.length; i++) if (lower[i] === c) { found = i; break; }
        if (found === -1) return null;
        if (start === -1) start = found;
        if (prev !== -1) { if (found === prev + 1) adjacent++; else gaps += found - prev - 1; }
        hits.push(found);
        prev = found;
        from = found + 1;
    }
    if (!hits.length) return null;

    /* 命中散得太开就丢掉。否则 "vue" 能在一整段描述里凑出 v..u..e，
       把一个只是碰巧有这三个字母的项目也算命中，结果全是噪音
       （span 是首尾命中之间的跨度）。 */
    if (prev - start + 1 > needle.length * 4 + 4) return null;

    /* 挨着的命中合成一个区间，高亮才不会一格一格的 */
    const ranges = [];
    for (const i of hits) {
        const last = ranges[ranges.length - 1];
        if (last && last[1] === i) last[1] = i + 1;
        else ranges.push([i, i + 1]);
    }
    return { score: 400 + adjacent * 12 - Math.min(gaps, 120) - Math.min(start, 100), ranges };
}

/* 每个词都必须命中（AND），且可以命中不同字段 */
function scoreFields(fields, tokens) {
    let total = 0;
    const ranges = {};
    for (const t of tokens) {
        let best = null, bestField = null;
        for (const [name, text] of Object.entries(fields)) {
            if (!text) continue;
            const m = matchText(text, t, FUZZY_FIELDS.has(name));
            if (!m) continue;
            const sc = m.score * (FIELD_WEIGHT[name] || 1);
            if (!best || sc > best.score) { best = { score: sc, ranges: m.ranges }; bestField = name; }
        }
        if (!best) return null;
        total += best.score;
        (ranges[bestField] = ranges[bestField] || []).push(...best.ranges);
    }
    return { score: total, ranges };
}

const searchTokens = q => q.trim().toLowerCase().split(/\s+/).filter(Boolean);

/* ---------- 正文索引：第一次搜索时才按需抓，抓到就缓存 ---------- */
const POST_BODIES = new Map();   // slug -> 抹平的纯文本
let bodiesLoading = false;
let bodiesDone = false;

/** 把 Markdown 抹成纯文本，只为搜索用 */
function mdToPlain(md) {
    return stripFrontMatter(md)
        .replace(/```[\s\S]*?```/g, ' ')                 // 代码块
        .replace(/`[^`]*`/g, ' ')                        // 行内代码
        .replace(/!\[[^\]]*\]\([^)]*\)/g, ' ')           // 图片
        .replace(/\[([^\]]*)\]\([^)]*\)/g, '$1')         // 链接留文字
        .replace(/^\s{0,3}#{1,6}\s+/gm, ' ')             // 标题符号
        .replace(/^\s{0,3}>\s?/gm, ' ')                  // 引用
        .replace(/^\s*[-*+]\s+/gm, ' ')                  // 列表
        .replace(/[*_~|]/g, ' ')
        .replace(/\s+/g, ' ')
        .trim();
}

async function loadPostBodies() {
    if (bodiesLoading || bodiesDone) return;
    bodiesLoading = true;
    await Promise.all(POSTS.map(async p => {
        if (POST_BODIES.has(p.slug)) return;
        try {
            const res = await fetch('posts/' + encodeURIComponent(p.file || p.slug + '.md'));
            if (res.ok) POST_BODIES.set(p.slug, mdToPlain(await res.text()));
        } catch (e) { /* 正文抓不到就算了，标题和摘要照常能搜 */ }
    }));
    bodiesLoading = false;
    bodiesDone = true;
    /* 正文到位了，把当前结果重画一遍，让只命中正文的也冒出来 */
    const input = document.getElementById('search-input');
    if (input && input.value.trim()) renderSearchResults(input.value.trim());
}

/* ---------- 检索 ---------- */

function searchPosts(q) {
    const tokens = searchTokens(q);
    if (!tokens.length) return [];
    const out = [];
    for (const p of POSTS) {
        const hit = scoreFields({
            title: p.title,
            excerpt: p.excerpt,
            tags: (p.tags || []).join(' '),
            slug: p.slug,
            body: POST_BODIES.get(p.slug) || '',
        }, tokens);
        if (hit) out.push({ post: p, ...hit });
    }
    return out.sort((a, b) => b.score - a.score || b.post.date.localeCompare(a.post.date));
}

function searchProjects(q) {
    const tokens = searchTokens(q);
    if (!tokens.length) return [];
    const out = [];
    for (const p of PROJECTS) {
        const hit = scoreFields({
            name: p.name,
            desc: p.desc,
            langs: (p.langs || []).map(l => l.name).join(' '),
            host: p.host === 'gitee' ? 'gitee github' : 'github',
        }, tokens);
        if (hit) out.push({ project: p, ...hit });
    }
    return out.sort((a, b) => b.score - a.score);
}

/* ---------- 结果渲染 ---------- */

function highlightHTML(text, ranges) {
    if (!ranges || !ranges.length) return esc(text);
    let out = '', last = 0;
    for (const [s, e] of ranges) {
        if (s < last || e <= s) continue;   // 区间交叉就跳过，别把标签套乱
        out += esc(text.slice(last, s)) + '<mark>' + esc(text.slice(s, e)) + '</mark>';
        last = e;
    }
    return out + esc(text.slice(last));
}

const hitHL = hit => (field, value) => highlightHTML(value, hit.ranges[field]);

function renderSearchResults(q) {
    const box = document.getElementById('search-results');
    if (!box) return;

    loadPostBodies();   // 第一次搜索时才去抓正文，抓到会再调一次本函数

    const posts = searchPosts(q);
    const projects = searchProjects(q);
    const total = posts.length + projects.length;
    const pending = bodiesDone ? '' : '<span class="search-note">searching post contents…</span>';

    if (!total) {
        box.innerHTML = `
      <div class="search-summary"><span>No matches for “${esc(q)}”</span>${pending}</div>
      <div class="empty">
        <p>😕 Nothing found.</p>
        <p style="margin-top:8px;font-size:.9em">Try a shorter word, or a tag like <code>Essay</code>.</p>
      </div>`;
        return;
    }

    box.innerHTML = `
      <div class="search-summary">
        <span>${total} result${total === 1 ? '' : 's'} for “${esc(q)}”</span>${pending}
      </div>
      ${posts.length ? `
      <div class="section-title">Posts<span class="count">${posts.length}</span></div>
      <div class="post-grid fade-in">${posts.map(h => renderPostCard(h.post, hitHL(h))).join('')}</div>` : ''}
      ${projects.length ? `
      <div class="section-title">Projects<span class="count">${projects.length}</span></div>
      <div class="project-grid fade-in">${projects.map(h => renderProjectCard(h.project, hitHL(h))).join('')}</div>` : ''}
    `;
}

/* ---------- 搜索框 ---------- */

function searchBoxHTML() {
    return `
      <div class="search-wrap">
        <span class="search-icon">${ICONS.search}</span>
        <input id="search-input" class="search-input" type="search" autocomplete="off" spellcheck="false"
               placeholder="Search posts and projects…" aria-label="Search posts and projects">
        <button id="search-clear" class="search-clear" type="button" hidden aria-label="Clear search">✕</button>
      </div>
      <div class="search-hint"><span data-i18n="search-hint">Press</span> <kbd>/</kbd> <span data-i18n="search-or">or</span> <kbd>Ctrl</kbd>+<kbd>K</kbd> <span data-i18n="search-to">to jump here</span></div>`;
}

let lastQuery = '';   // 从结果点进文章再退回来，别把搜的词弄丢了

function attachSearch() {
    const input = document.getElementById('search-input');
    const clear = document.getElementById('search-clear');
    const results = document.getElementById('search-results');
    const fallback = document.getElementById('home-default');
    if (!input || !results) return;

    const run = () => {
        lastQuery = input.value.trim();
        if (clear) clear.hidden = !input.value;
        if (!lastQuery) {
            results.hidden = true;
            results.innerHTML = '';
            if (fallback) fallback.hidden = false;
            return;
        }
        if (fallback) fallback.hidden = true;
        results.hidden = false;
        renderSearchResults(lastQuery);
    };

    input.addEventListener('input', run);
    input.addEventListener('keydown', e => {
        if (e.key === 'Escape') { input.value = ''; run(); input.blur(); }
        if (e.key === 'Enter') e.preventDefault();   // 没有表单，回车别乱跳
    });
    if (clear) clear.addEventListener('click', () => { input.value = ''; run(); input.focus(); });

    if (lastQuery) { input.value = lastQuery; run(); }   // 回到首页时接着上次的结果
}

/* 全局快捷键：/ 或 Ctrl+K 跳到搜索框 */
function focusSearch(tries = 24) {
    const input = document.getElementById('search-input');
    if (input) { input.focus(); input.select(); return; }
    if (tries > 0) setTimeout(() => focusSearch(tries - 1), 50);   // 首页还在渲染就再等等
}

function handleSearchShortcut(e) {
    const el = e.target;
    const tag = ((el && el.tagName) || '').toLowerCase();
    const typing = tag === 'input' || tag === 'textarea' || (el && el.isContentEditable);
    const slash = e.key === '/' && !typing && !e.ctrlKey && !e.metaKey && !e.altKey;
    const cmdK = (e.ctrlKey || e.metaKey) && !e.altKey && (e.key === 'k' || e.key === 'K');
    if (!slash && !cmdK) return;
    e.preventDefault();
    if (!document.getElementById('search-input')) navigate('home');   // 别的页面就先回首页
    focusSearch();
}

/* ============================================================
   9. Google 翻译集成 —— 目前整块被注释掉了

   但调用点还留在 init() 和 renderPost() 里，直接调会抛
   ReferenceError。这里先放几个空实现顶上。

   注意：它们必须写在真正的实现「前面」——同名的函数声明后者生效，
   所以哪天要启用翻译，把下面那整段注释解开即可，这里不用动。
   ============================================================ */

/* ↓↓ 翻译关掉期间的空实现，启用翻译后可删 ↓↓ */
function isTranslated() { return false; }
function triggerTranslate() { }
function updateTranslateBtn() { }
function loadGoogleTranslate() { }
function toggleTranslate() { }   /* 翻译按钮本身也被注释了，留着以防单独解开会报错 */
/* ↑↑ 翻译关掉期间的空实现，启用翻译后可删 ↑↑ */

/* ------------------------------------------------------------
   下面这一整段是原来的 Google 翻译实现，暂时注释掉了
   ------------------------------------------------------------ */
/*
let translateReady = false;

function isTranslated() {
    const v = getCookie('googtrans');
    return v && v.includes('/zh-CN');
}

function getCookie(name) {
    const m = document.cookie.match(new RegExp('(^| )' + name + '=([^;]+)'));
    return m ? decodeURIComponent(m[2]) : null;
}

function setCookie(name, value, days) {
    const d = new Date();
    d.setTime(d.getTime() + days * 864e5);
    document.cookie = `${name}=${value}; expires=${d.toUTCString()}; path=/`;
}

function deleteCookie(name) {
    document.cookie = `${name}=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/`;
    document.cookie = `${name}=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/; domain=${location.hostname}`;
}

function toggleTranslate() {
    if (!translateReady) {
        alert('翻译组件还在加载，请稍候再试。');
        return;
    }
    if (isTranslated()) {
        deleteCookie('googtrans');
        location.reload();
    } else {
        setCookie('googtrans', '/en/zh-CN', 365);
        location.reload();
    }
}

function triggerTranslate() {
    if (window.google && window.google.translate) {
        const sel = document.querySelector('.goog-te-combo');
        if (sel) { sel.value = 'zh-CN'; sel.dispatchEvent(new Event('change')); }
    }
}

function updateTranslateBtn() {
    const btn = document.getElementById('translateBtn');
    if (!btn) return;
    const span = btn.querySelector('span');
    if (isTranslated()) {
        span.textContent = 'English';
        btn.title = 'Show original English';
    } else {
        span.textContent = '中文';
        btn.title = '翻译成中文';
    }
}

function loadGoogleTranslate() {
    window.googleTranslateElementInit = function () {
        new google.translate.TranslateElement(
            { pageLanguage: 'en', includedLanguages: 'zh-CN,en', autoDisplay: false },
            'google_translate_element'
        );
        translateReady = true;
        updateTranslateBtn();
    };
    const s = document.createElement('script');
    s.src = 'https://translate.google.com/translate_a/element.js?cb=googleTranslateElementInit';
    s.async = true;
    document.head.appendChild(s);
}
*/
/* ============================================================
   10. 侧栏（静态 HTML，数据在这里填）
   ============================================================ */
function updateSidebar() {
    const s = siteStats();
    const set = (id, v) => { const el = document.getElementById(id); if (el) el.textContent = v; };
    set('stat-posts', s.posts);
    set('stat-projects', s.projects);
    set('stat-stars', s.stars);
    set('sidebar-name', SITE.name);
    set('sidebar-bio', SITE.bio);
    set('sidebar-avatar', SITE.avatar);

    const tagBox = document.getElementById('sidebar-tags');
    if (tagBox) {
        const tags = topTags(8);
        tagBox.innerHTML = tags.length ? chipsHTML(tags) : '<span class="chip" data-i18n="empty-topics">No topics yet</span>';
    }

    const stackBox = document.getElementById('sidebar-stack');
    if (stackBox) {
        const langs = [];
        for (const p of PROJECTS) {
            for (const l of (p.langs || [])) if (!langs.includes(l.name)) langs.push(l.name);
        }
        stackBox.innerHTML = langs.map(n => `<span class="chip">${esc(n)}</span>`).join('');
    }

    const soc = document.getElementById('sidebar-socials');
    if (soc) soc.innerHTML = socialButtons();

    animateCounts(); /* 侧栏 Posts / Projects / Stars 数一遍 */
    setLang(getLang()); /* 侧栏内容更新后重新应用语言 */
}

/* ============================================================
   11. 跟随鼠标的背景光效
   ============================================================ */
function initCursorFx() {
    const glow = document.getElementById('cursor-glow');
    if (!glow || reducedMotion()) return;
    /* 触屏、没有精确指针的设备直接跳过 */
    if (typeof window.matchMedia === 'function' &&
        !window.matchMedia('(hover: hover) and (pointer: fine)').matches) return;

    let tx = window.innerWidth / 2, ty = window.innerHeight * 0.4;
    let x = tx, y = ty, running = false;

    function paint() {
        glow.style.transform =
            'translate3d(' + x.toFixed(1) + 'px,' + y.toFixed(1) + 'px,0)';
    }

    function frame() {
        x += (tx - x) * 0.085; /* 慢一点跟上，光斑是“跟”而不是“粘” */
        y += (ty - y) * 0.085;
        paint();
        if (Math.abs(tx - x) < 0.4 && Math.abs(ty - y) < 0.4) {
            x = tx; y = ty; paint();
            running = false;
            return;
        }
        requestAnimationFrame(frame);
    }

    function wake() {
        if (running) return;
        running = true;
        requestAnimationFrame(frame);
    }

    window.addEventListener('pointermove', e => {
        tx = e.clientX;
        ty = e.clientY;
        document.documentElement.classList.add('cursor-on');
        /* 极光色块朝反方向轻轻让开一点，制造层次 */
        const nx = e.clientX / window.innerWidth - 0.5;
        const ny = e.clientY / window.innerHeight - 0.5;
        document.body.style.setProperty('--par-x', (nx * -16).toFixed(1) + 'px');
        document.body.style.setProperty('--par-y', (ny * -12).toFixed(1) + 'px');
        wake();
    }, { passive: true });

    window.addEventListener('pointerleave', () => {
        document.documentElement.classList.remove('cursor-on');
    });
    window.addEventListener('pointerenter', () => {
        document.documentElement.classList.add('cursor-on');
    });

    paint();
}

/* ============================================================
   11.5 二次元背景动效（Canvas）：飘落的樱花花瓣 + 闪烁星芒
   ============================================================ */
function initParticles() {
    const canvas = document.getElementById('particles');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    /* 减少动效偏好：只留静止的背景插画，不画花瓣 */
    if (reducedMotion()) return;

    let width = window.innerWidth;
    let height = window.innerHeight;
    let mouseX = -9999, mouseY = -9999;
    let petals = [];
    let sparkles = [];
    let palette = { petals: ['#ffb7c5', '#ffc9d8', '#f8a8c0'], sparkle: '#ffffff' };
    let time = 0;

    const rand = (a, b) => a + Math.random() * (b - a);

    /* 配色从 CSS 变量读，跟着浅色 / 深色 / 护眼主题走 */
    function readPalette() {
        const cs = getComputedStyle(document.documentElement);
        const pick = (name, fallback) => cs.getPropertyValue(name).trim() || fallback;
        palette = {
            petals: [pick('--petal-1', '#ffb7c5'), pick('--petal-2', '#ffc9d8'), pick('--petal-3', '#f8a8c0')],
            sparkle: pick('--sparkle', '#ffffff'),
        };
    }

    function makePetal(initial) {
        const size = rand(6, 15);
        return {
            x: rand(-60, width + 60),
            y: initial ? rand(-40, height) : rand(-120, -20),
            size,
            rot: rand(0, Math.PI * 2),
            spin: rand(-0.018, 0.018),
            flip: rand(0, Math.PI * 2),
            flipSpeed: rand(0.015, 0.045),
            vy: rand(0.35, 1.15) * (size / 11),
            vx: rand(-0.25, 0.45),
            phase: rand(0, Math.PI * 2),
            sway: rand(0.5, 1.4),
            alpha: rand(0.42, 0.85),
            color: Math.floor(rand(0, 3)),
        };
    }

    function makeSparkle() {
        return {
            x: rand(0, width),
            y: rand(0, height * 0.85),
            size: rand(3.5, 9),
            rot: rand(-0.3, 0.3),
            phase: rand(0, Math.PI * 2),
            speed: rand(0.012, 0.035),
            alpha: rand(0.35, 0.9),
            drift: rand(-0.12, 0.12),
        };
    }

    function resize() {
        width = window.innerWidth;
        height = window.innerHeight;
        canvas.width = width;
        canvas.height = height;
        const petalCount = Math.max(14, Math.min(34, Math.round(width / 42)));
        const sparkleCount = Math.max(10, Math.min(26, Math.round(width / 72)));
        petals = Array.from({ length: petalCount }, () => makePetal(true));
        sparkles = Array.from({ length: sparkleCount }, () => makeSparkle());
    }

    function onMouseMove(e) {
        mouseX = e.clientX;
        mouseY = e.clientY;
    }

    function onMouseLeave() {
        mouseX = -9999;
        mouseY = -9999;
    }

    /* 一片樱花花瓣：带缺口的泪滴形，根部颜色略深 */
    function drawPetal(p) {
        const s = p.size;
        const col = palette.petals[p.color % palette.petals.length];
        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rot);
        /* cos(flip) 模拟花瓣在空中翻面 */
        ctx.scale(1, Math.cos(p.flip) * 0.72 + 0.28);
        ctx.globalAlpha = p.alpha;
        const grad = ctx.createLinearGradient(0, -s, 0, s);
        grad.addColorStop(0, hexToRgba(col, 1));
        grad.addColorStop(1, hexToRgba(col, 0.55));
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.moveTo(0, -s);
        ctx.bezierCurveTo(s * 0.95, -s * 0.55, s * 0.85, s * 0.55, s * 0.16, s);
        ctx.quadraticCurveTo(0, s * 0.8, -s * 0.16, s);
        ctx.bezierCurveTo(-s * 0.85, s * 0.55, -s * 0.95, -s * 0.55, 0, -s);
        ctx.closePath();
        ctx.fill();
        ctx.restore();
    }

    /* 四角星芒：一闪一闪 */
    function drawSparkle(sp) {
        const pulse = 0.35 + 0.65 * Math.pow(0.5 + 0.5 * Math.sin(sp.phase), 3);
        const r = sp.size * pulse;
        ctx.save();
        ctx.translate(sp.x, sp.y);
        ctx.rotate(sp.rot);
        ctx.globalAlpha = sp.alpha * pulse;
        ctx.fillStyle = palette.sparkle;
        ctx.beginPath();
        ctx.moveTo(0, -r);
        ctx.quadraticCurveTo(0, 0, r, 0);
        ctx.quadraticCurveTo(0, 0, 0, r);
        ctx.quadraticCurveTo(0, 0, -r, 0);
        ctx.quadraticCurveTo(0, 0, 0, -r);
        ctx.fill();
        ctx.restore();
    }

    let tick = 0;
    function draw() {
        ctx.clearRect(0, 0, width, height);

        /* 每 ~1.5 秒重读一次配色，切主题后花瓣和星芒跟着换色 */
        if (tick % 90 === 0) readPalette();
        tick++;
        time += 1;

        /* 星芒（在后层） */
        for (const sp of sparkles) {
            sp.phase += sp.speed;
            sp.x += sp.drift;
            if (sp.x < -20) sp.x = width + 20;
            else if (sp.x > width + 20) sp.x = -20;
            drawSparkle(sp);
        }

        /* 花瓣（在前层） */
        const pushR = 140;
        for (const p of petals) {
            p.phase += 0.012 + p.size * 0.0005;
            p.x += p.vx + Math.sin(p.phase) * p.sway * 0.5;
            p.y += p.vy;
            p.rot += p.spin;
            p.flip += p.flipSpeed;

            /* 鼠标经过时花瓣被轻轻拨开 */
            const dx = p.x - mouseX;
            const dy = p.y - mouseY;
            const d = Math.sqrt(dx * dx + dy * dy);
            if (d < pushR && d > 0.01) {
                const f = (1 - d / pushR) * 1.6;
                p.x += (dx / d) * f;
                p.y += (dy / d) * f * 0.6;
            }

            if (p.y > height + 40) Object.assign(p, makePetal(false));
            if (p.x < -90) p.x = width + 70;
            else if (p.x > width + 90) p.x = -70;

            drawPetal(p);
        }

        requestAnimationFrame(draw);
    }

    /* HEX 转 RGBA */
    function hexToRgba(hex, alpha) {
        hex = hex.trim().replace('#', '');
        if (hex.length === 3) hex = hex.split('').map(c => c + c).join('');
        const r = parseInt(hex.substring(0, 2), 16);
        const g = parseInt(hex.substring(2, 4), 16);
        const b = parseInt(hex.substring(4, 6), 16);
        return `rgba(${r}, ${g}, ${b}, ${alpha})`;
    }

    resize();
    readPalette();
    window.addEventListener('resize', resize);
    window.addEventListener('mousemove', onMouseMove);
    window.addEventListener('mouseleave', onMouseLeave);
    draw();
}

/* ============================================================
   12. 原子鼠标 / 开屏
   ============================================================ */
function initAtomCursor() {
    const atom = document.getElementById('atom');
    if (!atom || reducedMotion()) return;
    if (typeof window.matchMedia === 'function' &&
        !window.matchMedia('(hover: hover) and (pointer: fine)').matches) return;

    const HOT = 'a,button,[onclick],.stat,.post-card,.project-card,.back-btn,.view-all,.theme-btn';
    let shown = false;
    let lastPetal = 0;

    /* 原生指针只在星芒指针生效后才藏起来 */
    document.documentElement.classList.add('atom-cursor-on');

    window.addEventListener('pointermove', e => {
        atom.style.transform = 'translate3d(' + e.clientX + 'px,' + e.clientY + 'px,0)';
        if (!shown) { shown = true; atom.classList.add('on'); }
        const t = e.target;
        const hot = !!(t && t.closest && t.closest(HOT));
        atom.classList.toggle('hot', hot);

        /* 划得快一点，身后飘几片小花瓣 */
        const now = performance.now();
        if (now - lastPetal > 85) {
            lastPetal = now;
            dropCursorPetal(e.clientX, e.clientY);
        }
    }, { passive: true });

    window.addEventListener('pointerleave', () => {
        shown = false;
        atom.classList.remove('on');
    });
    window.addEventListener('pointerenter', () => {
        shown = true;
        atom.classList.add('on');
    });
}

/* 鼠标划过时留下一片很快淡出的花瓣 */
function dropCursorPetal(x, y) {
    const el = document.createElement('span');
    el.className = 'cursor-petal';
    el.style.left = x + 'px';
    el.style.top = y + 'px';
    el.style.setProperty('--dx', (Math.random() * 28 - 14).toFixed(1) + 'px');
    el.style.setProperty('--dy', (18 + Math.random() * 22).toFixed(1) + 'px');
    el.style.setProperty('--rot', Math.round(Math.random() * 180 - 90) + 'deg');
    el.style.setProperty('--s', (0.6 + Math.random() * 0.55).toFixed(2));
    document.body.appendChild(el);
    setTimeout(() => el.remove(), 900);
}

function revealPage() {
    const body = document.body;
    if (!body || body.classList.contains('reveal')) return;
    body.classList.add('reveal');
    /* 入场动画只跑首屏这一次，之后路由切换继续用 pageIn */
    setTimeout(() => body.classList.remove('reveal'), 1700);
}

function hideSplash() {
    const splash = document.getElementById('splash');
    if (!splash || splash.dataset.gone) return;
    splash.dataset.gone = '1';
    splash.classList.add('done'); /* 文字和转圈先淡出 */
    const quiet = reducedMotion();
    setTimeout(() => {
        splash.classList.add('leave'); /* 遮罩再整体滑下去 */
        revealPage(); /* 遮罩开始退的同一刻，后面的内容从四面八方聚过来 */
        setTimeout(() => {
            if (splash.parentNode) splash.parentNode.removeChild(splash);
            document.documentElement.classList.remove('splashing'); /* 开屏彻底退场后再恢复滚动 */
        }, quiet ? 20 : 850);
    }, quiet ? 0 : 240);
}

/* ============================================================
   13. 初始化
   ============================================================ */
function init() {
    const savedTheme = localStorage.getItem('blog-theme');
    if (savedTheme && THEMES.includes(savedTheme)) {
        document.documentElement.setAttribute('data-theme', savedTheme);
        document.querySelectorAll('[data-theme-btn]').forEach(btn => {
            btn.classList.toggle('active', btn.dataset.themeBtn === savedTheme);
        });
    } else {
        const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
        applyTheme(prefersDark ? 'dark' : 'light');
    }

    document.querySelectorAll('[data-theme-btn]').forEach(btn => {
        btn.addEventListener('click', () => applyTheme(btn.dataset.themeBtn));
    });

    /* router 要先等清单载入，先摆个转圈占位 */
    app.innerHTML = '<div class="loading"><div class="spinner"></div>Loading...</div>';

    window.addEventListener('hashchange', router);
    window.addEventListener('scroll', () => {
        updateReadProgress();
        updateBackTop();
    }, { passive: true });
    document.addEventListener('keydown', handleSearchShortcut);

    const backBtn = document.getElementById('backtop');
    if (backBtn) backBtn.addEventListener('click', onBackToTop);
    updateBackTop();
    /* 侧栏的数字要等清单到手，先画骨架再补数据 */
    updateSidebar();
    loadPosts().then(updateSidebar);

    const firstRender = router();
    updateTranslateBtn();
    loadGoogleTranslate();

    /* 首屏渲染完后应用中英设置 */
    Promise.resolve(firstRender)
        .then(() => setLang(getLang()))
        .catch(() => setLang(getLang()));

    /* 等首屏渲染、字体、页面资源全都就绪，才撤掉黑幕、开始所有动画。
       开屏动画完整播放 SPLASH_DURATION 之后再退场 */
    const SPLASH_DURATION = 2200;
    let splashStarted = false;
    const startSplash = () => {
        if (splashStarted) return;
        splashStarted = true;
        const splash = document.getElementById('splash');
        const mask = document.getElementById('boot-mask');
        if (splash) splash.classList.add('play');
        if (mask) mask.classList.add('gone');
        /* 开屏期间锁住滚动，右侧不会冒出滚动条（等 hideSplash 退场后再解开） */
        document.documentElement.classList.add('splashing');
        /* 黑幕淡出结束后移除它（滚动仍由 html.splashing 锁着，直到开屏退场） */
        setTimeout(() => {
            if (mask && mask.parentNode) mask.parentNode.removeChild(mask);
            document.documentElement.classList.remove('booting');
        }, reducedMotion() ? 0 : 650);
        setTimeout(hideSplash, reducedMotion() ? 0 : SPLASH_DURATION);
        /* 加载期间环境动效也停着，和开屏动画一起启动 */
        initCursorFx();
        initParticles();
        initAtomCursor();
    };

    const renderReady = Promise.resolve(firstRender).catch(() => { });
    const fontsReady = document.fonts && document.fonts.ready
        ? document.fonts.ready.catch(() => { })
        : Promise.resolve();
    const pageLoaded = new Promise(resolve => {
        if (document.readyState === 'complete') resolve();
        else window.addEventListener('load', () => resolve(), { once: true });
    });
    Promise.all([renderReady, fontsReady, pageLoaded]).then(startSplash);
    /* 兜底：万一有资源一直卡着，也不能把人永远关在黑幕后面 */
    setTimeout(startSplash, 6000);
}

function toggleLang() {
    setLang(getLang() === 'en' ? 'cn' : 'en');
}

document.addEventListener('DOMContentLoaded', init);
