// ============================================================
// 3D 知识星座图 - 高性能优化版
// ============================================================

const G3D_COLORS = [
  '#5eead4','#38bdf8','#818cf8','#c084fc','#e879f9',
  '#fb7185','#fb923c','#facc15','#a3e635','#34d399',
  '#22d3ee','#60a5fa','#f472b6','#c4b5fd'
];

// ---- 节点数据 ----
const g3dNodes = [
  { id:'core', label:'计算机基础', type:'core', ch:0, icon:'📚',
    info:'四川专升本·大学计算机基础\n覆盖最新考纲全部五大模块',
    details:'闭卷笔试，满分150分，考试时间120分钟。\n五大模块占比：计算机基础知识15%、计算机软硬件基础20%、办公自动化35%、网络与信息安全10%、算法与程序设计约20%。\n题型：单项选择、多项选择、判断、填空、简答、综合应用等。' },
  { id:'ch1', label:'计算机基础', type:'chapter', ch:1, icon:'💻', info:'发展史、分类、冯·诺依曼、应用领域', details:'ENIAC(1946)是第一台电子计算机。冯·诺依曼提出"存储程序"概念，五大部件：运算器、控制器、存储器、输入设备、输出设备。' },
  { id:'ch1_1', label:'ENIAC 1946', type:'topic', ch:1, info:'第一台电子计算机，宾夕法尼亚大学，弹道计算' },
  { id:'ch1_2', label:'冯·诺依曼', type:'topic', ch:1, info:'存储程序概念、五大部件、二进制' },
  { id:'ch1_3', label:'四代演变', type:'topic', ch:1, info:'电子管→晶体管→IC→大规模IC' },
  { id:'ch1_4', label:'应用领域', type:'topic', ch:1, info:'科学计算(最早) 数据处理(最广)\nCAD/CAM/CAI/CAT AI' },

  { id:'ch2', label:'数据与进制', type:'chapter', ch:2, icon:'🔢', info:'进制转换、编码、数据单位', details:'计算机内部使用二进制。1B=8bit，1KB=1024B。' },
  { id:'ch2_1', label:'进制转换', type:'topic', ch:2, info:'十→二：除2取余\n二→十：按权展开\n二↔八：3位一组' },
  { id:'ch2_2', label:'ASCII码', type:'topic', ch:2, info:'空格32, 0=48, A=65, a=97' },
  { id:'ch2_3', label:'汉字编码', type:'topic', ch:2, info:'国标码2字节 16×16点阵32字节' },
  { id:'ch2_4', label:'原反补码', type:'topic', ch:2, info:'计算机用补码 8位:-128~+127' },

  { id:'ch3', label:'硬件系统', type:'chapter', ch:3, icon:'🖥️', info:'CPU、存储器、I/O、总线', details:'CPU=运算器+控制器。存储器层次：寄存器>Cache>内存>外存。' },
  { id:'ch3_1', label:'CPU', type:'topic', ch:3, info:'ALU+CU+寄存器+Cache\n字长、主频、核心数' },
  { id:'ch3_2', label:'存储器', type:'topic', ch:3, info:'RAM易失 ROM非易失\nSRAM→Cache DRAM→内存' },
  { id:'ch3_3', label:'总线', type:'topic', ch:3, info:'数据/地址/控制总线\n地址线→寻址范围' },
  { id:'ch3_4', label:'I/O设备', type:'topic', ch:3, info:'输入:键鼠扫描仪\n输出:显示器打印机\n触摸屏=输入+输出' },

  { id:'ch4', label:'操作系统', type:'chapter', ch:4, icon:'⚙️', info:'Windows、文件管理、快捷键', details:'OS管理硬件软件资源。功能：处理器/存储器/设备/文件管理+用户接口。' },
  { id:'ch4_1', label:'文件管理', type:'topic', ch:4, info:'文件名不含\\/:*?"<>|\n*任意多字符 ?一个字符' },
  { id:'ch4_2', label:'快捷键', type:'topic', ch:4, info:'Ctrl+C/X/V/Z/S/A\nAlt+F4关闭 Win+E资源管理器' },

  { id:'ch5', label:'Word', type:'chapter', ch:5, icon:'📄', info:'排版、表格、图文混排', details:'.docx格式。段落对齐：左/居中/右/两端/分散。图片默认嵌入型。' },
  { id:'ch5_1', label:'选定技巧', type:'topic', ch:5, info:'双击选词 三击选段\nCtrl+A全选' },
  { id:'ch5_2', label:'字体段落', type:'topic', ch:5, info:'初号最大 磅值越大越大\n首行缩进vs悬挂缩进' },
  { id:'ch5_3', label:'图文混排', type:'topic', ch:5, info:'嵌入型(默认)\n四周/紧密/上下\n衬于下/浮于上' },
  { id:'ch5_4', label:'表格合并', type:'topic', ch:5, info:'SUM(ABOVE) 邮件合并\n目录需设标题样式' },

  { id:'ch6', label:'Excel', type:'chapter', ch:6, icon:'📊', info:'公式函数、图表、数据处理', details:'公式以=开头。分类汇总前必须先排序！' },
  { id:'ch6_1', label:'引用方式', type:'topic', ch:6, info:'⭐相对A1 绝对$A$1\n混合$A1/A$1 F4切换' },
  { id:'ch6_2', label:'函数', type:'topic', ch:6, info:'SUM/AVG/MAX/MIN\nIF(条件,真,假)\nCOUNTIF/SUMIF/RANK' },
  { id:'ch6_3', label:'图表', type:'topic', ch:6, info:'柱形→比较 折线→趋势\n饼图→占比 散点→相关' },
  { id:'ch6_4', label:'数据处理', type:'topic', ch:6, info:'排序/筛选(隐藏不删)\n分类汇总先排序!' },

  { id:'ch7', label:'PowerPoint', type:'chapter', ch:7, icon:'📽️', info:'母版、动画、放映', details:'.ppsx直接放映。动画针对对象，切换针对幻灯片间。' },
  { id:'ch7_1', label:'母版', type:'topic', ch:7, info:'幻灯片/讲义/备注母版\n改主母版影响所有' },
  { id:'ch7_2', label:'动画vs切换', type:'topic', ch:7, info:'动画→对象 进入/强调/退出/路径\n切换→幻灯片间过渡' },
  { id:'ch7_3', label:'放映', type:'topic', ch:7, info:'F5从头 Shift+F5当前\nB黑W白 Esc结束' },

  { id:'ch8', label:'计算机网络', type:'chapter', ch:8, icon:'🌐', info:'协议、IP、设备', details:'OSI七层。TCP可靠UDP快速。IPv4 32位 IPv6 128位。' },
  { id:'ch8_1', label:'OSI七层', type:'topic', ch:8, info:'物数网传会表应' },
  { id:'ch8_2', label:'IP地址', type:'topic', ch:8, info:'A:1~126 B:128~191 C:192~223\n127.0.0.1本机' },
  { id:'ch8_3', label:'协议端口', type:'topic', ch:8, info:'HTTP:80 HTTPS:443\nFTP:21 DNS:53\nSMTP:25 POP3:110' },
  { id:'ch8_4', label:'网络设备', type:'topic', ch:8, info:'集线器→物理层\n交换机→链路层\n路由器→网络层' },

  { id:'ch9', label:'数据库', type:'chapter', ch:9, icon:'🗄️', info:'关系模型、SQL、E-R图', details:'二维表。行=元组 列=属性。主键唯一。SELECT最重要。' },
  { id:'ch9_1', label:'关系模型', type:'topic', ch:9, info:'二维表 主键唯一\n三种完整性' },
  { id:'ch9_2', label:'关系运算', type:'topic', ch:9, info:'选择→行 投影→列\n记忆:选行投列' },
  { id:'ch9_3', label:'SQL', type:'topic', ch:9, info:'SELECT最重要\nLIKE: %任意多 _一个' },
  { id:'ch9_4', label:'E-R图', type:'topic', ch:9, info:'矩形=实体 椭圆=属性\n菱形=联系 1:1/1:N/M:N' },

  { id:'ch10', label:'信息安全', type:'chapter', ch:10, icon:'🔒', info:'CIA、病毒、加密', details:'CIA:机密性/完整性/可用性。病毒最基本特征:传染性。' },
  { id:'ch10_1', label:'CIA', type:'topic', ch:10, info:'机密性 完整性 可用性\n+可控性 +不可否认性' },
  { id:'ch10_2', label:'病毒', type:'topic', ch:10, info:'传染性(最基本)\n蠕虫自传播 木马窃密' },
  { id:'ch10_3', label:'加密', type:'topic', ch:10, info:'对称DES/AES 同密钥快\n非对称RSA 公私钥' },
  { id:'ch10_4', label:'防火墙', type:'topic', ch:10, info:'隔离内外网\n不能防内部攻击' },

  { id:'ch11', label:'多媒体', type:'chapter', ch:11, icon:'🎬', info:'图像、音频、压缩', details:'最突出特征:交互性。位图失真 矢量不失真。' },
  { id:'ch11_1', label:'图像格式', type:'topic', ch:11, info:'BMP无压缩 JPEG有损\nPNG透明 GIF动画' },
  { id:'ch11_2', label:'音频', type:'topic', ch:11, info:'采样→量化→编码\nCD:44100Hz' },
  { id:'ch11_3', label:'压缩', type:'topic', ch:11, info:'无损:ZIP/PNG/FLAC\n有损:JPEG/MP3/MP4' },

  { id:'ch12', label:'信息技术', type:'chapter', ch:12, icon:'ℹ️', info:'信息特征、IT发展', details:'共享性(不减少) 时效性 依附性(需载体)。' },
  { id:'ch12_1', label:'信息特征', type:'topic', ch:12, info:'共享 时效 依附\n可处理 价值相对' },
  { id:'ch12_2', label:'五次革命', type:'topic', ch:12, info:'语言→文字→印刷术\n→电报电话→计算机+通信' },

  { id:'ch13', label:'新技术', type:'chapter', ch:13, icon:'🚀', info:'云计算、IoT、大数据、AI', details:'IaaS/PaaS/SaaS。物联网感知/网络/应用层。大数据4V。' },
  { id:'ch13_1', label:'云计算', type:'topic', ch:13, info:'IaaS PaaS SaaS\n按需服务 资源池化' },
  { id:'ch13_2', label:'物联网', type:'topic', ch:13, info:'感知/网络/应用层\nRFID/传感器' },
  { id:'ch13_3', label:'大数据', type:'topic', ch:13, info:'4V:大量/高速/多样/价值低\nHadoop' },
  { id:'ch13_4', label:'人工智能', type:'topic', ch:13, info:'机器学习/深度学习\n图灵测试' },

  { id:'ch14', label:'算法与程序设计', type:'chapter', ch:14, icon:'🧩', info:'算法特征、流程图、三大结构、结构化设计、排序查找', details:'算法五大特征：有穷、确定、可行、输入、输出。三种基本结构：顺序、选择、循环。程序=数据结构+算法。' },
  { id:'ch14_1', label:'算法概念', type:'topic', ch:14, info:'算法=解题的有限步骤\n特征:有穷/确定/可行/输入/输出' },
  { id:'ch14_2', label:'算法表示', type:'topic', ch:14, info:'自然语言/流程图\nN-S图/伪代码\n判断框有2个出口' },
  { id:'ch14_3', label:'语言与翻译', type:'topic', ch:14, info:'机器/汇编/高级语言\n编译 vs 解释\n源程序→目标程序' },
  { id:'ch14_4', label:'三种基本结构', type:'topic', ch:14, info:'顺序/选择/循环\n当型先判断 直到型先执行' },
  { id:'ch14_5', label:'结构化设计', type:'topic', ch:14, info:'自顶向下/逐步细化\n模块化 单入口单出口' },
  { id:'ch14_6', label:'排序与查找', type:'topic', ch:14, info:'冒泡/选择/插入排序\n顺序查找/二分查找(需有序)' },
];

const g3dCrossLinks = [
  { from:'ch2_1', to:'ch3_2', label:'进制→存储容量' },
  { from:'ch3_1', to:'ch2_4', label:'CPU→补码运算' },
  { from:'ch4_2', to:'ch5', label:'快捷键→Office' },
  { from:'ch5_4', to:'ch6', label:'表格函数互通' },
  { from:'ch6_2', to:'ch9_3', label:'函数→SQL' },
  { from:'ch8_3', to:'ch10_3', label:'HTTPS→加密' },
  { from:'ch13_1', to:'ch8', label:'云→互联网' },
  { from:'ch13_3', to:'ch9', label:'大数据→数据库' },
  { from:'ch1', to:'ch2', label:'计算机→数据' },
  { from:'ch1_2', to:'ch3', label:'冯诺依曼→硬件' },
];

// ---- 第四层：卫星节点（把知识点的要点拆成更小的子节点）----
const g3dMoonLinks = [];
(function buildMoons() {
  const SEP = /[，,、;；\n]/;
  const extra = [];
  g3dNodes.forEach(node => {
    if (node.type !== 'topic') return;
    const text = (node.info || node.details || '').replace(/<[^>]+>/g, '');
    const seen = new Set();
    const frags = text.split(SEP)
      .map(s => s.trim())
      .filter(s => s.length >= 2 && s.length <= 26 && !seen.has(s) && (seen.add(s), true))
      .slice(0, 6);
    frags.forEach((f, k) => {
      const id = node.id + '_m' + k;
      const label = f.length > 14 ? f.slice(0, 13) + '…' : f;
      extra.push({ id, label, type: 'moon', ch: node.ch, parent: node.id, info: f });
      g3dMoonLinks.push({ from: node.id, to: id, ch: node.ch });
    });
  });
  g3dNodes.push(...extra);
})();

// ============================================================
// 高性能3D渲染引擎
// ============================================================

let g3d = {
  canvas: null, ctx: null,
  w: 0, h: 0, dpr: 1,
  rotX: 0.3, rotY: 0, targetRotX: 0.3, targetRotY: 0,
  zoom: 1, targetZoom: 1,
  dragging: false, lastMouse: {x:0,y:0},
  hovered: null, selected: null,
  showLinks: true, autoRotate: true,
  lastInteract: 0,      // 上次用户交互时间（ms）
  IDLE_MS: 2000,        // 空闲超过此时长自动旋转
  // 聚焦模式
  focusedId: null,       // 当前聚焦的节点id
  focusProgress: 0,      // 0=无聚焦 1=完全聚焦（用于动画过渡）
  relatedIds: new Set(), // 聚焦时相关的节点id集合
  nodePos: new Map(),
  projected: new Map(),
  stars: [],
  starsCanvas: null,
  time: 0, lastFrame: 0,
  running: false,
  cosX: 1, sinX: 0, cosY: 1, sinY: 0,
};

// 记录用户交互时间（用于空闲自动旋转）
function g3dMarkActive() { g3d.lastInteract = performance.now(); }

// 初始化
function initGraph3D() {
  g3d.canvas = document.getElementById('graph3dCanvas');
  g3d.ctx = g3d.canvas.getContext('2d', { alpha: false });
  g3d.dpr = Math.min(window.devicePixelRatio || 1, 2);

  // 首次进入：自动旋转开启
  g3d.autoRotate = true;
  g3d.lastInteract = performance.now();

  resizeGraph3D();
  window.addEventListener('resize', resizeGraph3D);

  // 记录全局交互，供"空闲 3 秒自动旋转"使用
  ['pointermove','pointerdown','pointerup','wheel','keydown','touchstart','touchmove','touchend']
    .forEach(ev => window.addEventListener(ev, g3dMarkActive, { passive: true }));

  // 生成星空(150颗足够)
  for (let i = 0; i < 150; i++) {
    g3d.stars.push({
      x: Math.random(), y: Math.random(),
      r: Math.random() * 1 + 0.3,
      phase: Math.random() * 6.28
    });
  }

  // 事件
  const c = g3d.canvas;
  c.addEventListener('mousedown', onDown);
  c.addEventListener('mousemove', onMove);
  c.addEventListener('mouseup', () => g3d.dragging = false);
  c.addEventListener('mouseleave', () => { g3d.dragging = false; g3d.hovered = null; });
  c.addEventListener('wheel', onWheel, { passive: false });
  c.addEventListener('click', onClick);
  c.addEventListener('dblclick', g3dReset);
  c.addEventListener('touchstart', onTouchStart, { passive: false });
  c.addEventListener('touchmove', onTouchMove, { passive: false });
  c.addEventListener('touchend', onTouchEnd);

  computeLayout();
  g3d.running = true;
  g3d.lastFrame = performance.now();
  requestAnimationFrame(loop);
}

function resizeGraph3D() {
  const main = document.getElementById('graph3dMain');
  if (!main) return;
  g3d.w = main.clientWidth;
  g3d.h = main.clientHeight;
  g3d.canvas.width = g3d.w * g3d.dpr;
  g3d.canvas.height = g3d.h * g3d.dpr;
  g3d.canvas.style.width = g3d.w + 'px';
  g3d.canvas.style.height = g3d.h + 'px';
  g3d.ctx.setTransform(g3d.dpr, 0, 0, g3d.dpr, 0, 0);

  // 重绘离屏星空
  rebuildStarsCache();
}

// 离屏星空缓存(避免每帧重算)
function rebuildStarsCache() {
  if (!g3d.starsCanvas) g3d.starsCanvas = document.createElement('canvas');
  g3d.starsCanvas.width = g3d.w * g3d.dpr;
  g3d.starsCanvas.height = g3d.h * g3d.dpr;
  const ctx = g3d.starsCanvas.getContext('2d');
  ctx.setTransform(g3d.dpr, 0, 0, g3d.dpr, 0, 0);
  const W = g3d.w, H = g3d.h;

  // 深空渐变背景
  const bg = ctx.createRadialGradient(W/2, H*0.42, 0, W/2, H*0.5, Math.max(W, H) * 0.8);
  bg.addColorStop(0, '#12123a');
  bg.addColorStop(0.5, '#0a0a22');
  bg.addColorStop(1, '#04040f');
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, W, H);

  // 星云光斑（低透明度，营造纵深）
  function nebula(cx, cy, rad, col) {
    const g = ctx.createRadialGradient(cx, cy, 0, cx, cy, rad);
    g.addColorStop(0, col);
    g.addColorStop(0.55, col.replace(/[\d.]+\)$/, '0.02)'));
    g.addColorStop(1, 'transparent');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, W, H);
  }
  nebula(W*0.26, H*0.28, Math.max(W,H)*0.5, 'rgba(76,201,240,0.07)');
  nebula(W*0.76, H*0.72, Math.max(W,H)*0.55, 'rgba(192,132,252,0.07)');
  nebula(W*0.62, H*0.2, Math.max(W,H)*0.4, 'rgba(244,114,182,0.045)');

  // 星星（大小/亮度有层次）
  g3d.stars.forEach(s => {
    const big = s.r > 1.05;
    ctx.fillStyle = `rgba(210,225,255,${big ? 0.55 + Math.random()*0.35 : 0.22 + Math.random()*0.4})`;
    ctx.beginPath();
    ctx.arc(s.x * W, s.y * H, s.r, 0, 6.28);
    ctx.fill();
    // 亮星加一点十字星芒
    if (big) {
      ctx.strokeStyle = 'rgba(200,220,255,0.18)';
      ctx.lineWidth = 0.6;
      const L = s.r * 4;
      ctx.beginPath();
      ctx.moveTo(s.x*W - L, s.y*H); ctx.lineTo(s.x*W + L, s.y*H);
      ctx.moveTo(s.x*W, s.y*H - L); ctx.lineTo(s.x*W, s.y*H + L);
      ctx.stroke();
    }
  });
}

// 布局计算
function computeLayout() {
  g3d.nodePos.clear();
  g3d.nodePos.set('core', { x:0, y:0, z:0 });

  // 先按父节点归类卫星
  const moonsByParent = new Map();
  g3dNodes.forEach(n => {
    if (n.type !== 'moon') return;
    if (!moonsByParent.has(n.parent)) moonsByParent.set(n.parent, []);
    moonsByParent.get(n.parent).push(n);
  });

  // 小球面上均匀摆一组子节点
  function placeCluster(cx, cy, cz, children, radius, seed) {
    const n = children.length;
    children.forEach((c, k) => {
      const phi = Math.acos(1 - 2 * (k + 0.5) / n);
      const theta = Math.PI * (1 + Math.sqrt(5)) * (k + 0.5) + seed * 0.7;
      g3d.nodePos.set(c.id, {
        x: cx + radius * Math.sin(phi) * Math.cos(theta),
        y: cy + radius * Math.sin(phi) * Math.sin(theta),
        z: cz + radius * Math.cos(phi)
      });
    });
  }

  const chapters = g3dNodes.filter(n => n.type === 'chapter');
  const R = 4.7;
  chapters.forEach((ch, i) => {
    const phi = Math.acos(1 - 2 * (i + 0.5) / chapters.length);
    const theta = Math.PI * (1 + Math.sqrt(5)) * (i + 0.5);
    const x = R * Math.sin(phi) * Math.cos(theta);
    const y = R * Math.sin(phi) * Math.sin(theta);
    const z = R * Math.cos(phi);
    g3d.nodePos.set(ch.id, { x, y, z });

    const topics = g3dNodes.filter(n => n.type === 'topic' && n.ch === ch.ch);
    const tr = 1.35;
    // 让知识点整体朝章节外侧散开，避免全挤向中心
    const outLen = Math.hypot(x, y, z) || 1;
    const ox = x / outLen, oy = y / outLen, oz = z / outLen;
    topics.forEach((t, j) => {
      const tPhi = Math.acos(1 - 2 * (j + 0.5) / topics.length);
      const tTheta = Math.PI * (1 + Math.sqrt(5)) * (j + 0.5) + i * 0.7;
      const tx = x + tr * Math.sin(tPhi) * Math.cos(tTheta) + ox * 0.45;
      const ty = y + tr * Math.sin(tPhi) * Math.sin(tTheta) + oy * 0.45;
      const tz = z + tr * Math.cos(tPhi) + oz * 0.45;
      g3d.nodePos.set(t.id, { x: tx, y: ty, z: tz });

      // 第四层：卫星围绕知识点
      const moons = moonsByParent.get(t.id);
      if (moons && moons.length) {
        placeCluster(tx, ty, tz, moons, 0.62, i * 7 + j);
      }
    });
  });
}

// 3D投影(缓存三角函数)
function project(x, y, z) {
  // 绕Y
  let nx = x * g3d.cosY - z * g3d.sinY;
  let nz = x * g3d.sinY + z * g3d.cosY;
  x = nx; z = nz;
  // 绕X
  let ny = y * g3d.cosX - z * g3d.sinX;
  nz = y * g3d.sinX + z * g3d.cosX;
  y = ny; z = nz;
  // 透视（fov 越大透视越弱，避免近处节点过大）
  const fov = 9;
  const s = g3d.zoom * Math.min(g3d.w, g3d.h) * 0.088;
  const p = fov / (fov + z);
  return { sx: g3d.w/2 + x * s * p, sy: g3d.h/2 + y * s * p, scale: p, depth: z };
}

// 预投影所有节点(每帧一次)
function projectAll() {
  g3d.projected.clear();
  g3d.cosX = Math.cos(g3d.rotX);
  g3d.sinX = Math.sin(g3d.rotX);
  g3d.cosY = Math.cos(g3d.rotY);
  g3d.sinY = Math.sin(g3d.rotY);

  g3dNodes.forEach(node => {
    const pos = g3d.nodePos.get(node.id);
    if (pos) g3d.projected.set(node.id, project(pos.x, pos.y, pos.z));
  });
}

// 计算聚焦时的相关节点集合
function computeRelated(nodeId) {
  const related = new Set();
  if (!nodeId) return related;
  related.add(nodeId);
  related.add('core'); // 核心始终相关

  const node = g3dNodes.find(n => n.id === nodeId);
  if (!node) return related;

  if (node.type === 'core') {
    // 聚焦核心：所有章节相关
    g3dNodes.filter(n => n.type === 'chapter').forEach(n => related.add(n.id));
  } else if (node.type === 'chapter') {
    // 聚焦章节：其所有子知识点 + 这些知识点的卫星 + 核心
    g3dNodes.filter(n => n.type === 'topic' && n.ch === node.ch).forEach(n => related.add(n.id));
    g3dNodes.filter(n => n.type === 'moon' && n.ch === node.ch).forEach(n => related.add(n.id));
  } else if (node.type === 'topic') {
    // 聚焦知识点：父章节 + 同章节其他知识点及其卫星 + 本知识点的卫星
    g3dNodes.filter(n => n.ch === node.ch).forEach(n => related.add(n.id));
    related.add('ch' + node.ch);
    g3dMoonLinks.forEach(l => { if (l.from === nodeId) related.add(l.to); });
  } else if (node.type === 'moon') {
    // 聚焦卫星：父知识点 + 兄弟卫星 + 同章节知识点 + 核心
    related.add(node.parent);
    const parent = g3dNodes.find(n => n.id === node.parent);
    if (parent) {
      related.add('ch' + parent.ch);
      g3dMoonLinks.forEach(l => { if (l.from === parent.id) related.add(l.to); });
    }
    g3dNodes.filter(n => n.type === 'topic' && n.ch === node.ch).forEach(n => related.add(n.id));
  }

  // 跨章关联的节点也算弱相关
  g3dCrossLinks.forEach(link => {
    if (link.from === nodeId) related.add(link.to);
    if (link.to === nodeId) related.add(link.from);
  });

  return related;
}

// 获取节点在聚焦模式下的透明度
function getNodeAlpha(node, baseAlpha) {
  if (!g3d.focusedId || g3d.focusProgress < 0.01) return baseAlpha;
  if (g3d.relatedIds.has(node.id)) return baseAlpha;
  // 不相关节点淡化
  return baseAlpha * (1 - g3d.focusProgress * 0.82);
}

// 获取连线在聚焦模式下的透明度
function getLinkAlpha(link, baseAlpha) {
  if (!g3d.focusedId || g3d.focusProgress < 0.01) return baseAlpha;
  const a = link.nodeA, b = link.nodeB;
  // 两端都在相关集合内 → 增强
  if (g3d.relatedIds.has(a) && g3d.relatedIds.has(b)) return baseAlpha * 1.4;
  // 只有一端相关 → 保持
  if (g3d.relatedIds.has(a) || g3d.relatedIds.has(b)) return baseAlpha;
  // 都不相关 → 大幅淡化
  return baseAlpha * (1 - g3d.focusProgress * 0.92);
}

// 聚焦到某节点 — 只淡化无关节点，不移动相机
function focusOnNode(nodeId) {
  g3d.focusedId = nodeId;
  g3d.relatedIds = computeRelated(nodeId);
}

function unfocus() {
  g3d.focusedId = null;
  g3d.relatedIds.clear();
}

// ---- 主循环 ----
function loop(now) {
  if (!g3d.running) return;
  const dt = Math.min(32, now - g3d.lastFrame) / 1000;
  g3d.lastFrame = now;
  g3d.time += dt;

  // 平滑插值
  const lerp = 1 - Math.pow(0.001, dt);
  g3d.rotX += (g3d.targetRotX - g3d.rotX) * lerp;
  g3d.rotY += (g3d.targetRotY - g3d.rotY) * lerp;
  g3d.zoom += (g3d.targetZoom - g3d.zoom) * lerp;

  // 聚焦动画过渡
  const targetFocus = g3d.focusedId ? 1 : 0;
  g3d.focusProgress += (targetFocus - g3d.focusProgress) * Math.min(1, dt * 4);

  // 空闲超过 2 秒 → 自动旋转（拖拽/聚焦/截图模式除外）
  const inShot = document.body.classList.contains('shot-mode');
  const idle = (now - g3d.lastInteract) > g3d.IDLE_MS;
  if (!g3d.dragging && !g3d.focusedId && !inShot) {
    if (!g3d.autoRotate && idle) g3d.autoRotate = true;
    if (g3d.autoRotate) g3d.targetRotY += dt * 0.15;
  }

  projectAll();
  render();
  requestAnimationFrame(loop);
}

// ---- 渲染 ----
// 3D 轨道环：随视角旋转，增强空间纵深
const G3D_ORBITS = [
  { R: 6.6, tiltX: 0.00, tiltZ: 0.00, color: 'rgba(120,180,255,0.10)' },
  { R: 7.4, tiltX: 1.10, tiltZ: 0.30, color: 'rgba(180,140,255,0.085)' },
  { R: 5.8, tiltX: 0.50, tiltZ: -0.85, color: 'rgba(94,234,212,0.075)' },
];

function drawOrbits(ctx) {
  const SEG = 96;
  for (const ring of G3D_ORBITS) {
    const cT = Math.cos(ring.tiltX), sT = Math.sin(ring.tiltX);
    const cZ = Math.cos(ring.tiltZ), sZ = Math.sin(ring.tiltZ);
    ctx.beginPath();
    let started = false;
    for (let i = 0; i <= SEG; i++) {
      const a = (i / SEG) * Math.PI * 2;
      let x = Math.cos(a) * ring.R, y = 0, z = Math.sin(a) * ring.R;
      // 绕 X 倾斜
      let ny = y * cT - z * sT, nz = y * sT + z * cT;
      y = ny; z = nz;
      // 绕 Z 倾斜
      let nx = x * cZ - y * sZ;
      ny = x * sZ + y * cZ;
      x = nx; y = ny;
      const p = project(x, y, z);
      if (!started) { ctx.moveTo(p.sx, p.sy); started = true; }
      else ctx.lineTo(p.sx, p.sy);
    }
    ctx.strokeStyle = ring.color;
    ctx.lineWidth = 1;
    ctx.stroke();
  }
}

function render() {
  const ctx = g3d.ctx;

  // 绘制缓存的星空背景
  ctx.drawImage(g3d.starsCanvas, 0, 0, g3d.w, g3d.h);

  // 3D 轨道环（背景层）
  drawOrbits(ctx);

  // 收集渲染项
  const items = [];

  // 层级线(章节→核心) — 默认白灰色，选中时通电
  g3dNodes.forEach(n => {
    if (n.type !== 'chapter') return;
    const p1 = g3d.projected.get('core');
    const p2 = g3d.projected.get(n.id);
    if (p1 && p2) {
      const active = g3d.focusedId && g3d.relatedIds.has(n.id) && g3d.relatedIds.has('core');
      items.push({ kind:'link', depth:(p1.depth+p2.depth)/2, p1, p2, nodeA:'core', nodeB:n.id, active, w:1, dash:false, color:G3D_COLORS[((n.ch||1)-1)%G3D_COLORS.length] });
    }
  });

  // 子节点线(知识点→章节) — 默认白灰色，选中时通电
  g3dNodes.forEach(n => {
    if (n.type !== 'topic') return;
    const chId = 'ch' + n.ch;
    const p1 = g3d.projected.get(chId);
    const p2 = g3d.projected.get(n.id);
    if (p1 && p2) {
      const active = g3d.focusedId && g3d.relatedIds.has(n.id) && g3d.relatedIds.has(chId);
      items.push({ kind:'link', depth:(p1.depth+p2.depth)/2, p1, p2, nodeA:chId, nodeB:n.id, active, w:1, dash:false, color:G3D_COLORS[((n.ch||1)-1)%G3D_COLORS.length] });
    }
  });

  // 卫星线(卫星→知识点) — 更细的章节色连线
  g3dMoonLinks.forEach(l => {
    const p1 = g3d.projected.get(l.from);
    const p2 = g3d.projected.get(l.to);
    if (!p1 || !p2) return;
    const active = g3d.focusedId && g3d.relatedIds.has(l.from) && g3d.relatedIds.has(l.to);
    items.push({ kind:'link', depth:(p1.depth+p2.depth)/2, p1, p2, nodeA:l.from, nodeB:l.to, active, w:0.5, dash:false, color:G3D_COLORS[((l.ch||1)-1)%G3D_COLORS.length] });
  });

  // 跨章关联 — 默认暗灰虚线
  if (g3d.showLinks) {
    g3dCrossLinks.forEach(link => {
      const p1 = g3d.projected.get(link.from);
      const p2 = g3d.projected.get(link.to);
      if (p1 && p2) {
        const active = g3d.focusedId && g3d.relatedIds.has(link.from) && g3d.relatedIds.has(link.to);
        items.push({ kind:'link', depth:(p1.depth+p2.depth)/2+0.5, p1, p2, nodeA:link.from, nodeB:link.to, active, w:0.8, dash:true, label:link.label });
      }
    });
  }

  // 节点：全部按真实深度参与排序，选中节点也一样（保证正确 3D 遮挡）
  g3dNodes.forEach(node => {
    const proj = g3d.projected.get(node.id);
    if (!proj) return;
    items.push({ kind:'node', depth:proj.depth, proj, node });
  });

  // 深度排序（远的先画，近的后画=显示在前面）
  items.sort((a, b) => b.depth - a.depth);

  // 渲染所有项
  for (let i = 0; i < items.length; i++) {
    const item = items[i];
    if (item.kind === 'link') drawLink(ctx, item);
    else drawNode(ctx, item);
  }
}

function drawLink(ctx, item) {
  const { p1, p2, w, dash, active } = item;
  // 视口剔除
  if (p1.sx < -80 && p2.sx < -80) return;
  if (p1.sx > g3d.w+80 && p2.sx > g3d.w+80) return;
  if (p1.sy < -80 && p2.sy < -80) return;
  if (p1.sy > g3d.h+80 && p2.sy > g3d.h+80) return;

  const fade = getLinkAlpha(item, 1);
  if (fade < 0.03) return;

  const dx = p2.sx - p1.sx, dy = p2.sy - p1.sy;
  const dist = Math.sqrt(dx*dx + dy*dy);
  if (dist < 3) return;

  // 弧线控制点
  const mx = (p1.sx + p2.sx) / 2;
  const my = (p1.sy + p2.sy) / 2;
  const curve = dash ? 0.1 : 0.04;
  const cx = mx - dy * curve;
  const cy = my + dx * curve;

  ctx.save();
  ctx.globalAlpha = fade;

  if (active) {
    // ===== 通电状态：白色发光流动线 =====
    // 第1层：宽幅柔光(最外层光晕)
    ctx.shadowColor = 'rgba(255,255,255,0.6)';
    ctx.shadowBlur = 12;
    ctx.strokeStyle = 'rgba(255,255,255,0.15)';
    ctx.lineWidth = w + 5;
    ctx.beginPath();
    ctx.moveTo(p1.sx, p1.sy);
    ctx.quadraticCurveTo(cx, cy, p2.sx, p2.sy);
    ctx.stroke();

    // 第2层：明亮主线
    ctx.shadowBlur = 6;
    ctx.strokeStyle = 'rgba(255,255,255,0.7)';
    ctx.lineWidth = w + 1.5;
    ctx.beginPath();
    ctx.moveTo(p1.sx, p1.sy);
    ctx.quadraticCurveTo(cx, cy, p2.sx, p2.sy);
    ctx.stroke();

    // 第3层：流动光点( animated dash )
    ctx.shadowBlur = 4;
    ctx.shadowColor = 'rgba(255,255,255,0.8)';
    ctx.strokeStyle = 'rgba(255,255,255,0.9)';
    ctx.lineWidth = 1.2;
    ctx.setLineDash([2, 12]);
    ctx.lineDashOffset = -g3d.time * 40;
    ctx.beginPath();
    ctx.moveTo(p1.sx, p1.sy);
    ctx.quadraticCurveTo(cx, cy, p2.sx, p2.sy);
    ctx.stroke();
    ctx.setLineDash([]);
    ctx.shadowBlur = 0;

  } else {
    // ===== 默认状态：按所属章节着色的低透明连线 =====
    if (dash) {
      ctx.strokeStyle = 'rgba(255,180,0,0.13)';   // 跨章关联：暖色虚线
    } else {
      ctx.strokeStyle = item.color ? hexA(item.color, 0.26) : 'rgba(255,255,255,0.13)';
    }
    ctx.lineWidth = dash ? 0.6 : 0.8;
    if (dash) ctx.setLineDash([3, 6]);
    ctx.beginPath();
    ctx.moveTo(p1.sx, p1.sy);
    ctx.quadraticCurveTo(cx, cy, p2.sx, p2.sy);
    ctx.stroke();
    if (dash) ctx.setLineDash([]);
  }

  ctx.restore();
}

function drawNode(ctx, item, isFocused) {
  const { proj, node } = item;
  const { sx, sy, scale } = proj;
  const hovered = g3d.hovered === node.id;
  const selected = g3d.selected === node.id || isFocused;

  // 基础半径
  let r;
  if (node.type === 'core') r = 30;
  else if (node.type === 'chapter') r = 16;
  else if (node.type === 'topic') r = 9;
  else r = 4.2; // 卫星
  r *= scale * g3d.zoom * (hovered ? 1.2 : 1);

  // 太小不渲染
  if (r < 1.6 || sx < -50 || sx > g3d.w+50 || sy < -50 || sy > g3d.h+50) return;

  const color = node.type === 'core' ? '#4cc9f0' : G3D_COLORS[((node.ch||1)-1) % G3D_COLORS.length];
  const baseAlpha = Math.max(0.35, Math.min(1, 1.1 - proj.depth * 0.08));
  let alpha = getNodeAlpha(node, baseAlpha);
  if (node.type === 'moon') alpha *= 0.8;

  ctx.save();
  ctx.globalAlpha = alpha;

  // ---- 外层辉光（卫星太便宜，跳过以省性能）----
  if (node.type !== 'moon') {
    const glowR = node.type === 'core' ? r * 3 : node.type === 'chapter' ? r * 2.2 : r * 1.8;
    const glow = ctx.createRadialGradient(sx, sy, r * 0.3, sx, sy, glowR);
    glow.addColorStop(0, color + (hovered || selected ? '50' : '25'));
    glow.addColorStop(0.4, color + '12');
    glow.addColorStop(1, 'transparent');
    ctx.fillStyle = glow;
    ctx.beginPath();
    ctx.arc(sx, sy, glowR, 0, 6.28);
    ctx.fill();
  }

  // ---- 核心节点：旋转轨道环 ----
  if (node.type === 'core' && r > 10) {
    ctx.save();
    ctx.translate(sx, sy);
    ctx.rotate(g3d.time * 0.4);
    ctx.strokeStyle = 'rgba(76,201,240,0.35)';
    ctx.lineWidth = 1.2;
    ctx.beginPath();
    ctx.ellipse(0, 0, r * 1.8, r * 0.45, 0, 0, 6.28);
    ctx.stroke();
    // 环上小点
    for (let i = 0; i < 3; i++) {
      const a = g3d.time * 0.6 + i * 2.09;
      ctx.fillStyle = '#4cc9f0';
      ctx.beginPath();
      ctx.arc(Math.cos(a) * r * 1.8, Math.sin(a) * r * 0.45, 2, 0, 6.28);
      ctx.fill();
    }
    ctx.restore();
  }

  // ---- 章节节点：虚线轨道 ----
  if (node.type === 'chapter' && r > 8) {
    ctx.strokeStyle = color + '20';
    ctx.lineWidth = 0.8;
    ctx.setLineDash([3, 4]);
    ctx.beginPath();
    ctx.arc(sx, sy, r * 1.7, 0, 6.28);
    ctx.stroke();
    ctx.setLineDash([]);
  }

  // ---- 选中脉冲环 ----
  if (selected) {
    const pulse = (Math.sin(g3d.time * 3.5) + 1) * 0.5;
    for (let i = 0; i < 2; i++) {
      const p = (pulse + i * 0.5) % 1;
      ctx.strokeStyle = color;
      ctx.lineWidth = 1.2 * (1 - p);
      ctx.globalAlpha = alpha * (1 - p) * 0.5;
      ctx.beginPath();
      ctx.arc(sx, sy, r + 3 + p * 18, 0, 6.28);
      ctx.stroke();
    }
    ctx.globalAlpha = alpha;
  }

  // ---- 节点主体：星座发光星点 ----
  if (node.type === 'core') {
    // 核心：十字星芒
    const coreR = r * 0.55;
    // 中心亮核
    const cg = ctx.createRadialGradient(sx, sy, 0, sx, sy, coreR);
    cg.addColorStop(0, '#ffffff');
    cg.addColorStop(0.3, '#b0e0ff');
    cg.addColorStop(0.7, '#4cc9f0');
    cg.addColorStop(1, 'rgba(76,201,240,0)');
    ctx.fillStyle = cg;
    ctx.beginPath();
    ctx.arc(sx, sy, coreR, 0, 6.28);
    ctx.fill();
    // 十字光芒
    ctx.strokeStyle = 'rgba(200,230,255,0.5)';
    ctx.lineWidth = 1.5;
    const rayLen = r * 1.4;
    ctx.beginPath();
    ctx.moveTo(sx - rayLen, sy); ctx.lineTo(sx + rayLen, sy);
    ctx.moveTo(sx, sy - rayLen); ctx.lineTo(sx, sy + rayLen);
    ctx.stroke();
    // 斜向短芒
    ctx.strokeStyle = 'rgba(200,230,255,0.25)';
    ctx.lineWidth = 0.8;
    const sray = r * 0.8;
    ctx.beginPath();
    ctx.moveTo(sx - sray, sy - sray); ctx.lineTo(sx + sray, sy + sray);
    ctx.moveTo(sx + sray, sy - sray); ctx.lineTo(sx - sray, sy + sray);
    ctx.stroke();

  } else if (node.type === 'chapter') {
    // 章节：发光圆盘 + 亮芯
    const cg = ctx.createRadialGradient(sx, sy, 0, sx, sy, r);
    cg.addColorStop(0, lighten(color, 90));
    cg.addColorStop(0.25, lighten(color, 40));
    cg.addColorStop(0.6, color);
    cg.addColorStop(1, darken(color, 50));
    ctx.fillStyle = cg;
    ctx.beginPath();
    ctx.arc(sx, sy, r, 0, 6.28);
    ctx.fill();
    // 清晰边缘环
    ctx.strokeStyle = lighten(color, 70);
    ctx.lineWidth = 1.2;
    ctx.beginPath();
    ctx.arc(sx, sy, Math.max(0.5, r - 0.6), 0, 6.28);
    ctx.stroke();
    // 明亮芯点
    ctx.fillStyle = 'rgba(255,255,255,0.6)';
    ctx.beginPath();
    ctx.arc(sx, sy, r * 0.22, 0, 6.28);
    ctx.fill();
    // 球面高光
    ctx.fillStyle = 'rgba(255,255,255,0.5)';
    ctx.beginPath();
    ctx.arc(sx - r * 0.32, sy - r * 0.34, r * 0.16, 0, 6.28);
    ctx.fill();

  } else if (node.type === 'topic') {
    // 知识点：小光点 + 光晕环
    // 外层柔光
    const tg = ctx.createRadialGradient(sx, sy, 0, sx, sy, r);
    tg.addColorStop(0, lighten(color, 60));
    tg.addColorStop(0.5, color);
    tg.addColorStop(1, darken(color, 30));
    ctx.fillStyle = tg;
    ctx.beginPath();
    ctx.arc(sx, sy, r, 0, 6.28);
    ctx.fill();
    // 清晰边缘
    ctx.strokeStyle = lighten(color, 45);
    ctx.lineWidth = 0.9;
    ctx.beginPath();
    ctx.arc(sx, sy, Math.max(0.4, r - 0.4), 0, 6.28);
    ctx.stroke();
    // 中心亮点
    ctx.fillStyle = 'rgba(255,255,255,0.7)';
    ctx.beginPath();
    ctx.arc(sx, sy, r * 0.3, 0, 6.28);
    ctx.fill();
    // 球面高光
    ctx.fillStyle = 'rgba(255,255,255,0.55)';
    ctx.beginPath();
    ctx.arc(sx - r * 0.3, sy - r * 0.32, r * 0.18, 0, 6.28);
    ctx.fill();

  } else {
    // 卫星：极简小点（省性能）
    ctx.fillStyle = lighten(color, 35);
    ctx.beginPath();
    ctx.arc(sx, sy, r, 0, 6.28);
    ctx.fill();
    ctx.strokeStyle = hexA(color, 0.7);
    ctx.lineWidth = Math.max(0.5, r * 0.22);
    ctx.beginPath();
    ctx.arc(sx, sy, r, 0, 6.28);
    ctx.stroke();
  }

  // ---- 标签（按需显示，避免满屏文字拥挤）----
  const isRelated = g3d.focusedId && g3d.relatedIds.has(node.id);
  const zoomGate = node.type === 'moon' ? 1.95 : node.type === 'topic' ? 1.45 : 0;
  const showLabel =
    node.type === 'core' ||
    node.type === 'chapter' ||
    hovered || selected || isRelated ||
    (!g3d.focusedId && zoomGate && g3d.zoom > zoomGate);

  if (showLabel && r > (node.type === 'moon' ? 2.2 : 3)) {
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';

    if (node.type === 'core') {
      ctx.font = `bold ${Math.max(10, r * 0.42 | 0)}px "Microsoft YaHei",sans-serif`;
      ctx.fillStyle = '#fff';
      ctx.shadowColor = 'rgba(0,0,0,0.8)';
      ctx.shadowBlur = 4;
      ctx.fillText('计算机', sx, sy - r * 0.15);
      ctx.fillText('基础', sx, sy + r * 0.25);
      ctx.shadowBlur = 0;
    } else if (node.type === 'chapter') {
      // 章节标签：柔和半透明底 + 发光文字
      const txt = (node.icon || '') + ' ' + node.label;
      const fontSize = Math.max(10, r * 0.5 | 0);
      ctx.font = `bold ${fontSize}px "Microsoft YaHei",sans-serif`;
      const tw = ctx.measureText(txt).width;
      const lx = sx, ly = sy + r + fontSize * 0.95;
      ctx.fillStyle = 'rgba(6,8,20,0.6)';
      roundRect(ctx, lx - tw / 2 - 8, ly - fontSize / 2 - 4, tw + 16, fontSize + 8, 6);
      ctx.fill();
      ctx.strokeStyle = color + '40';
      ctx.lineWidth = 0.8;
      ctx.stroke();
      ctx.fillStyle = '#f5f8ff';
      ctx.shadowColor = color;
      ctx.shadowBlur = 6;
      ctx.fillText(txt, lx, ly);
      ctx.shadowBlur = 0;
    } else {
      // 知识点 / 卫星标签：发光文字
      const isMoon = node.type === 'moon';
      const fontSize = isMoon
        ? Math.max(8, Math.min(10, r * 1.0 | 0))
        : Math.max(9, Math.min(13, r * 0.8 | 0));
      ctx.font = `${fontSize}px "Microsoft YaHei",sans-serif`;
      const ly = sy + r + fontSize * 0.75;
      ctx.fillStyle = isMoon ? 'rgba(220,230,250,0.85)' : 'rgba(236,243,255,0.95)';
      ctx.shadowColor = 'rgba(0,0,0,0.9)';
      ctx.shadowBlur = 6;
      ctx.fillText(node.label, sx, ly);
      ctx.shadowBlur = 0;
    }
  }

  ctx.restore();
}

// 辅助：圆角矩形
function roundRect(ctx, x, y, w, h, r) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.lineTo(x + w - r, y);
  ctx.quadraticCurveTo(x + w, y, x + w, y + r);
  ctx.lineTo(x + w, y + h - r);
  ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
  ctx.lineTo(x + r, y + h);
  ctx.quadraticCurveTo(x, y + h, x, y + h - r);
  ctx.lineTo(x, y + r);
  ctx.quadraticCurveTo(x, y, x + r, y);
  ctx.closePath();
}

// ---- 交互 ----
function mousePos(e) {
  const r = g3d.canvas.getBoundingClientRect();
  return { x: e.clientX - r.left, y: e.clientY - r.top };
}

function hitTest(mx, my) {
  let best = null, bestD = Infinity;
  g3dNodes.forEach(node => {
    const p = g3d.projected.get(node.id);
    if (!p) return;
    let r = node.type==='core' ? 26 : node.type==='chapter' ? 16 : node.type==='topic' ? 9 : 5;
    r *= p.scale * g3d.zoom;
    const pad = node.type === 'moon' ? 5 : 10;
    const d = Math.hypot(mx - p.sx, my - p.sy);
    if (d < r + pad && d < bestD) { best = node; bestD = d; }
  });
  return best;
}

function onDown(e) {
  g3d.dragging = true;
  g3d.lastMouse = { x: e.clientX, y: e.clientY };
  g3d.autoRotate = false;
  g3dMarkActive();
}

function onMove(e) {
  if (g3d.dragging) {
    g3d.targetRotY += (e.clientX - g3d.lastMouse.x) * 0.004;
    g3d.targetRotX += (e.clientY - g3d.lastMouse.y) * 0.004;
    g3d.targetRotX = Math.max(-1.4, Math.min(1.4, g3d.targetRotX));
    g3d.lastMouse = { x: e.clientX, y: e.clientY };
  } else {
    const p = mousePos(e);
    const hit = hitTest(p.x, p.y);
    g3d.hovered = hit ? hit.id : null;
    g3d.canvas.style.cursor = hit ? 'pointer' : 'grab';
  }
}

function onClick(e) {
  const p = mousePos(e);
  const hit = hitTest(p.x, p.y);
  if (hit) {
    g3d.selected = hit.id;
    focusOnNode(hit.id);
    showDetail(hit);
  }
}

function onWheel(e) {
  e.preventDefault();
  g3d.targetZoom = Math.max(0.3, Math.min(3, g3d.targetZoom * (e.deltaY > 0 ? 0.92 : 1.08)));
}

// Touch
let touchDist = 0;
function onTouchStart(e) {
  e.preventDefault();
  if (e.touches.length === 1) {
    g3d.dragging = true;
    g3d.lastMouse = { x: e.touches[0].clientX, y: e.touches[0].clientY };
    g3d.autoRotate = false;
  } else if (e.touches.length === 2) {
    touchDist = Math.hypot(e.touches[0].clientX-e.touches[1].clientX, e.touches[0].clientY-e.touches[1].clientY);
  }
}
function onTouchMove(e) {
  e.preventDefault();
  if (e.touches.length === 1 && g3d.dragging) {
    g3d.targetRotY += (e.touches[0].clientX - g3d.lastMouse.x) * 0.004;
    g3d.targetRotX += (e.touches[0].clientY - g3d.lastMouse.y) * 0.004;
    g3d.targetRotX = Math.max(-1.4, Math.min(1.4, g3d.targetRotX));
    g3d.lastMouse = { x: e.touches[0].clientX, y: e.touches[0].clientY };
  } else if (e.touches.length === 2) {
    const d = Math.hypot(e.touches[0].clientX-e.touches[1].clientX, e.touches[0].clientY-e.touches[1].clientY);
    g3d.targetZoom = Math.max(0.3, Math.min(3, g3d.targetZoom * (d / touchDist)));
    touchDist = d;
  }
}
function onTouchEnd(e) {
  if (e.changedTouches.length === 1) {
    const r = g3d.canvas.getBoundingClientRect();
    const p = { x: e.changedTouches[0].clientX - r.left, y: e.changedTouches[0].clientY - r.top };
    const hit = hitTest(p.x, p.y);
    if (hit) { g3d.selected = hit.id; showDetail(hit); }
  }
  g3d.dragging = false;
}

// ---- 控制 ----
function g3dZoomIn() { g3d.targetZoom = Math.min(3, g3d.targetZoom * 1.3); }
function g3dZoomOut() { g3d.targetZoom = Math.max(0.3, g3d.targetZoom / 1.3); }
function g3dReset() {
  g3d.targetRotX = 0.3; g3d.targetRotY = 0; g3d.targetZoom = 1;
  g3d.selected = null;
  unfocus();
  g3dCloseDetail();
}
function g3dToggleLinks() {
  g3d.showLinks = !g3d.showLinks;
  document.getElementById('btnG3dLinks')?.classList.toggle('active', g3d.showLinks);
}
function g3dFullscreen() {
  const el = document.getElementById('panel-mindmap');
  if (!document.fullscreenElement) {
    const rfs = el.requestFullscreen || el.webkitRequestFullscreen || el.msRequestFullscreen;
    if (rfs) {
      rfs.call(el).then(() => setTimeout(resizeGraph3D, 100));
    }
  } else {
    (document.exitFullscreen || document.webkitExitFullscreen || document.msExitFullscreen).call(document);
  }
}
// 全屏变化时重绘
document.addEventListener('fullscreenchange', () => setTimeout(resizeGraph3D, 100));
document.addEventListener('webkitfullscreenchange', () => setTimeout(resizeGraph3D, 100));

// ---- 截图模式：隐藏所有 UI，仅保留右下角退出按钮 ----
function g3dEnterShot() {
  if (!g3d.canvas) return;
  g3dCloseDetail();
  // 拍图时停止旋转/拖拽，画面更清晰
  g3d.autoRotate = false;
  g3d.dragging = false;
  document.body.classList.add('shot-mode');
  setTimeout(resizeGraph3D, 60);
  setTimeout(resizeGraph3D, 320);
}
function g3dExitShot() {
  document.body.classList.remove('shot-mode');
  setTimeout(resizeGraph3D, 60);
  setTimeout(resizeGraph3D, 320);
}
document.addEventListener('keydown', e => {
  if (e.key === 'Escape' && document.body.classList.contains('shot-mode')) g3dExitShot();
});

// ---- 详情面板 ----
function showDetail(node) {
  const panel = document.getElementById('graph3dDetail');
  panel.classList.add('open');

  const color = node.type === 'core' ? '#4cc9f0' : G3D_COLORS[((node.ch||1)-1) % G3D_COLORS.length];
  document.getElementById('detailIcon').textContent = node.icon || '📌';
  document.getElementById('detailTitle').textContent = node.label;
  const tag = document.getElementById('detailTag');
  tag.textContent = node.type==='core' ? '核心'
    : node.type==='chapter' ? `第${node.ch}章`
    : node.type==='moon' ? `第${node.ch}章 · 要点`
    : `第${node.ch}章 · 知识点`;
  tag.style.background = color + '25';
  tag.style.color = color;

  let html = '';

  // ---- 层级导航 ----
  if (node.type === 'moon') {
    const parentTopic = g3dNodes.find(n => n.id === node.parent);
    const parentCh = g3dNodes.find(n => n.id === 'ch' + node.ch);
    if (parentTopic) {
      html += `<div style="margin-bottom:12px">`;
      html += `<div style="font-size:.78em;color:rgba(255,255,255,.5);margin-bottom:6px">🪐 所属知识点</div>`;
      html += `<div class="nav-pill parent" onclick="g3dFocusNode('${parentTopic.id}')" style="display:flex;align-items:center;gap:8px;padding:8px 12px;background:rgba(67,97,238,.1);border:1px solid rgba(67,97,238,.2);border-radius:8px;cursor:pointer;transition:all .15s">`;
      html += `<span style="font-size:1.2em">📌</span>`;
      html += `<div><div style="font-size:.88em;color:#fff;font-weight:600">${parentTopic.label}</div>`;
      html += `<div style="font-size:.72em;color:rgba(255,255,255,.5)">点击跳转</div></div></div></div>`;
    }
    if (parentCh) {
      html += `<div style="margin-bottom:12px">`;
      html += `<div style="font-size:.78em;color:rgba(255,255,255,.5);margin-bottom:6px">📂 所属章节</div>`;
      html += `<div class="nav-pill parent" onclick="g3dFocusNode('${parentCh.id}')" style="display:flex;align-items:center;gap:8px;padding:8px 12px;background:rgba(76,201,240,.08);border:1px solid rgba(76,201,240,.15);border-radius:8px;cursor:pointer;transition:all .15s">`;
      html += `<span style="font-size:1.2em">${parentCh.icon}</span>`;
      html += `<div><div style="font-size:.88em;color:#fff;font-weight:600">${parentCh.label}</div>`;
      html += `<div style="font-size:.72em;color:rgba(255,255,255,.5)">第${parentCh.ch}章 · 点击跳转</div></div></div></div>`;
    }
  } else if (node.type === 'topic') {
    const parentCh = g3dNodes.find(n => n.id === 'ch' + node.ch);
    html += `<div style="margin-bottom:12px">`;
    html += `<div style="font-size:.78em;color:rgba(255,255,255,.5);margin-bottom:6px">📂 所属章节</div>`;
    html += `<div class="nav-pill parent" onclick="g3dFocusNode('${parentCh.id}')" style="display:flex;align-items:center;gap:8px;padding:8px 12px;background:rgba(67,97,238,.1);border:1px solid rgba(67,97,238,.2);border-radius:8px;cursor:pointer;transition:all .15s">`;
    html += `<span style="font-size:1.2em">${parentCh.icon}</span>`;
    html += `<div><div style="font-size:.88em;color:#fff;font-weight:600">${parentCh.label}</div>`;
    html += `<div style="font-size:.72em;color:rgba(255,255,255,.5)">第${parentCh.ch}章 · 点击跳转</div></div></div></div>`;

    // 同级知识点
    const siblings = g3dNodes.filter(n => n.type === 'topic' && n.ch === node.ch && n.id !== node.id);
    if (siblings.length) {
      html += `<div style="margin-bottom:12px">`;
      html += `<div style="font-size:.78em;color:rgba(255,255,255,.5);margin-bottom:6px">🔖 同级知识点</div>`;
      html += `<div style="display:flex;flex-wrap:wrap;gap:4px">`;
      siblings.forEach(s => {
        html += `<span class="kp-pill" onclick="g3dFocusNode('${s.id}')" style="cursor:pointer;transition:all .15s" title="点击跳转">${s.label}</span>`;
      });
      html += `</div></div>`;
    }

    // 包含要点（卫星）
    const moons = g3dMoonLinks.filter(l => l.from === node.id)
      .map(l => g3dNodes.find(n => n.id === l.to))
      .filter(Boolean);
    if (moons.length) {
      html += `<div style="margin-bottom:12px">`;
      html += `<div style="font-size:.78em;color:rgba(255,255,255,.5);margin-bottom:6px">🪐 包含要点 (${moons.length})</div>`;
      html += `<div style="display:flex;flex-wrap:wrap;gap:4px">`;
      moons.forEach(m => {
        html += `<span class="kp-pill" onclick="g3dFocusNode('${m.id}')" style="cursor:pointer;transition:all .15s" title="点击查看">${m.label}</span>`;
      });
      html += `</div></div>`;
    }
  } else if (node.type === 'chapter') {
    // 核心(上级)
    html += `<div style="margin-bottom:12px">`;
    html += `<div class="nav-pill parent" onclick="g3dFocusNode('core')" style="display:flex;align-items:center;gap:8px;padding:8px 12px;background:rgba(76,201,240,.08);border:1px solid rgba(76,201,240,.15);border-radius:8px;cursor:pointer;transition:all .15s">`;
    html += `<span style="font-size:1.2em">📚</span>`;
    html += `<div><div style="font-size:.88em;color:#fff;font-weight:600">计算机基础</div>`;
    html += `<div style="font-size:.72em;color:rgba(255,255,255,.5)">核心 · 点击跳转</div></div></div></div>`;

    // 子知识点
    const topics = g3dNodes.filter(n => n.type === 'topic' && n.ch === node.ch);
    if (topics.length) {
      html += `<div style="margin-bottom:12px">`;
      html += `<div style="font-size:.78em;color:rgba(255,255,255,.5);margin-bottom:6px">📎 包含知识点 (${topics.length})</div>`;
      html += `<div style="display:flex;flex-wrap:wrap;gap:4px">`;
      topics.forEach(t => {
        html += `<span class="kp-pill" onclick="g3dFocusNode('${t.id}')" style="cursor:pointer;transition:all .15s" title="点击跳转">${t.label}</span>`;
      });
      html += `</div></div>`;
    }
  } else if (node.type === 'core') {
    // 所有章节
    html += `<div style="margin-bottom:12px">`;
    html += `<div style="font-size:.78em;color:rgba(255,255,255,.5);margin-bottom:6px">📚 全部章节 (${13})</div>`;
    html += `<div style="display:flex;flex-wrap:wrap;gap:4px">`;
    g3dNodes.filter(n => n.type === 'chapter').forEach(ch => {
      html += `<span class="kp-pill" onclick="g3dFocusNode('${ch.id}')" style="cursor:pointer;transition:all .15s;border-color:${G3D_COLORS[(ch.ch-1)%G3D_COLORS.length]}40;color:${G3D_COLORS[(ch.ch-1)%G3D_COLORS.length]}" title="第${ch.ch}章">${ch.icon} ${ch.label}</span>`;
    });
    html += `</div></div>`;
  }

  // ---- 概述 ----
  if (node.details || node.info) {
    html += `<h4>📖 概述</h4><p>${(node.details||node.info).replace(/\n/g,'<br>')}</p>`;
  }

  // ---- 详细知识点 (章节节点) ----
  if (node.type === 'chapter' && typeof knowledgeBase !== 'undefined') {
    const ch = knowledgeBase.find(c => c.id === node.ch);
    if (ch) {
      const kpCount = ch.points.reduce((s,p) => s + p.items.length, 0);
      const qCount = typeof questionBank !== 'undefined' ? questionBank.filter(q => q.ch === node.ch).length : 0;
      html += `<h4>📊 学习数据</h4><p>📖 ${kpCount} 知识点 · 📝 ${qCount} 道题</p>`;
      html += `<h4>📋 详细知识点</h4>`;
      ch.points.forEach(sec => {
        html += `<p style="color:${color};font-weight:600;margin-top:10px;font-size:.88em">${sec.section}</p><ul>`;
        sec.items.forEach(item => html += `<li>${item.replace(/<[^>]+>/g,'')}</li>`);
        html += `</ul>`;
      });
    }
  }

  // ---- 详细知识点 (知识点节点 → 显示所在section) ----
  if (node.type === 'topic' && typeof knowledgeBase !== 'undefined') {
    const ch = knowledgeBase.find(c => c.id === node.ch);
    if (ch) {
      const sec = ch.points.find(p => p.items.some(i => i.includes(node.label) || node.label.includes(i.substring(0,5))));
      if (sec) {
        html += `<h4>📋 ${sec.section}</h4><ul>`;
        sec.items.forEach(item => {
          const clean = item.replace(/<[^>]+>/g,'');
          const active = clean.includes(node.label);
          html += `<li${active?' style="color:#f7c948;font-weight:600"':''}>${clean}</li>`;
        });
        html += `</ul>`;
      }
    }
  }

  // ---- 跨章关联 (可点击) ----
  const related = g3dCrossLinks.filter(l => l.from === node.id || l.to === node.id);
  if (related.length) {
    html += `<h4>🔗 跨章关联</h4>`;
    related.forEach(link => {
      const oid = link.from === node.id ? link.to : link.from;
      const other = g3dNodes.find(n => n.id === oid);
      html += `<div class="link-item" onclick="g3dFocusNode('${oid}')" style="cursor:pointer"><span class="arrow">${link.from===node.id?'→':'←'}</span> <span style="flex:1">${other?other.label:oid}</span><em style="font-size:.78em;opacity:.7">${link.label}</em></div>`;
    });
  }

  document.getElementById('detailBody').innerHTML = html;

  // Footer
  const chId = node.ch || 1;
  const qCount = typeof questionBank !== 'undefined' ? questionBank.filter(q => q.ch === chId).length : 0;
  document.getElementById('detailFooter').innerHTML = qCount > 0
    ? `<button onclick="g3dStartQuiz(${chId})">📝 练习本章 (${qCount}题)</button>` : '';

  setTimeout(resizeGraph3D, 400);
}

function g3dCloseDetail() {
  const detail = document.getElementById('graph3dDetail');
  detail.classList.remove('open');
  detail.style.height = ''; // 清除拖拽时的内联高度
  g3d.selected = null;
  unfocus();
  setTimeout(resizeGraph3D, 400);
}

// 从详情卡片中点击某节点
function g3dFocusNode(nodeId) {
  const node = g3dNodes.find(n => n.id === nodeId);
  if (!node) return;
  g3d.selected = nodeId;
  focusOnNode(nodeId);
  showDetail(node);
}

function g3dStartQuiz(chId) {
  document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
  document.querySelectorAll('.panel').forEach(p => p.classList.remove('active'));
  document.querySelector('[data-tab="quiz"]').classList.add('active');
  document.getElementById('panel-quiz').classList.add('active');
  const opts = document.querySelectorAll('#quizChapterSelect .quiz-opt');
  opts.forEach(o => o.classList.remove('selected'));
  if (opts[chId]) opts[chId].classList.add('selected');
  if (typeof quizSelectedChapter !== 'undefined') quizSelectedChapter = chId;
}

// ---- 颜色工具 ----
function hexA(hex, a) {
  const n = parseInt(hex.slice(1), 16);
  return `rgba(${n >> 16},${(n >> 8) & 255},${n & 255},${a})`;
}
function lighten(hex, amt) {
  const n = parseInt(hex.slice(1), 16);
  return `rgb(${Math.min(255,(n>>16)+amt)},${Math.min(255,((n>>8)&255)+amt)},${Math.min(255,(n&255)+amt)})`;
}
function darken(hex, amt) {
  const n = parseInt(hex.slice(1), 16);
  return `rgb(${Math.max(0,(n>>16)-amt)},${Math.max(0,((n>>8)&255)-amt)},${Math.max(0,(n&255)-amt)})`;
}

// ---- 底部抽屉拖拽关闭 (移动端) ----
function initDragHandle() {
  const handle = document.getElementById('detailDragHandle');
  const detail = document.getElementById('graph3dDetail');
  if (!handle || !detail) return;

  let startY = 0, startHeight = 0, dragging = false;
  const isMobile = () => window.innerWidth <= 600;

  handle.addEventListener('touchstart', e => {
    if (!isMobile() || !detail.classList.contains('open')) return;
    startY = e.touches[0].clientY;
    startHeight = detail.offsetHeight;
    dragging = true;
    detail.style.transition = 'none';
  }, { passive: true });

  handle.addEventListener('touchmove', e => {
    if (!dragging) return;
    const dy = e.touches[0].clientY - startY;
    if (dy > 0) {
      const newH = Math.max(0, startHeight - dy);
      detail.style.height = newH + 'px';
    }
  }, { passive: true });

  handle.addEventListener('touchend', () => {
    if (!dragging) return;
    dragging = false;
    detail.style.transition = '';
    const currentH = detail.offsetHeight;
    // 下拉超过1/3就关闭，否则弹回
    if (currentH < startHeight * 0.6) {
      g3dCloseDetail();
    } else {
      detail.style.height = '';
    }
  });
}

// ---- 启动 ----
document.querySelectorAll('.tab-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    if (btn.dataset.tab === 'mindmap' && !g3d.canvas) {
      setTimeout(initGraph3D, 100);
      setTimeout(initDragHandle, 200);
    }
    if (btn.dataset.tab === 'mindmap' && g3d.canvas) setTimeout(resizeGraph3D, 50);
  });
});
