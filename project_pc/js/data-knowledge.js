// 知识点数据库 - 四川专升本计算机基础
// 在此文件中修改/添加知识点内容

const knowledgeBase = [
  {
    id: 1, title: "计算机基础知识", icon: "💻", desc: "发展史、分类、特点、应用领域",
    points: [
      { section: "计算机的诞生与发展", items: [
        "世界上第一台电子计算机：<strong>ENIAC</strong>（1946年，美国宾夕法尼亚大学）",
        "ENIAC主要用于：<strong>弹道计算</strong>（军事用途）",
        "冯·诺依曼提出的<strong>存储程序</strong>概念是现代计算机的基础",
        "冯·诺依曼体系结构五大部件：<strong>运算器、控制器、存储器、输入设备、输出设备</strong>",
        "第一代计算机（1946-1958）：<strong>电子管</strong>，主要用于科学计算",
        "第二代计算机（1959-1964）：<strong>晶体管</strong>，开始用于数据处理",
        "第三代计算机（1965-1970）：<strong>中小规模集成电路</strong>，出现操作系统",
        "第四代计算机（1971至今）：<strong>大规模/超大规模集成电路</strong>，进入个人计算机时代",
        "计算机发展趋势：<strong>巨型化、微型化、网络化、智能化</strong>"
      ]},
      { section: "计算机的分类", items: [
        "按规模分：<strong>巨型机、大型机、小型机、微型机、工作站</strong>",
        "个人计算机（PC）属于<strong>微型计算机</strong>",
        "按用途分：<strong>通用计算机、专用计算机</strong>",
        "服务器属于<strong>大型机/小型机</strong>范畴"
      ]},
      { section: "计算机的特点", items: [
        "<strong>运算速度快</strong>：每秒可执行数十亿次运算",
        "<strong>计算精度高</strong>：可达到很高的有效数字位数",
        "<strong>存储容量大</strong>：可存储大量数据和程序",
        "<strong>具有逻辑判断能力</strong>：可进行逻辑运算",
        "<strong>自动化程度高</strong>：按程序自动执行，无需人工干预"
      ]},
      { section: "计算机的应用领域", items: [
        "<strong>科学计算</strong>（数值计算）：如天气预报、航天模拟——最早的应用",
        "<strong>数据处理</strong>（信息处理）：如统计、报表——目前最广泛的应用",
        "<strong>过程控制</strong>（实时控制）：如工业自动化、导弹制导",
        "<strong>计算机辅助系统</strong>：CAD（辅助设计）、CAM（辅助制造）、CAI（辅助教学）、CAT（辅助测试）",
        "<strong>人工智能</strong>（AI）：如专家系统、模式识别、自然语言理解",
        "<strong>电子商务</strong>：网上购物、网上银行",
        "<strong>多媒体应用</strong>：音视频处理、虚拟现实"
      ]}
    ]
  },
  {
    id: 2, title: "数据表示与进制转换", icon: "🔢", desc: "进制、编码、数据单位",
    points: [
      { section: "数据单位", items: [
        "位（bit，b）：计算机中<strong>最小</strong>的数据单位，取值0或1",
        "字节（Byte，B）：计算机中<strong>基本</strong>的存储单位，<strong>1B = 8bit</strong>",
        "1KB = <strong>1024</strong>B = 2^10 B",
        "1MB = <strong>1024</strong>KB",
        "1GB = <strong>1024</strong>MB",
        "1TB = <strong>1024</strong>GB"
      ]},
      { section: "常用进制", items: [
        "二进制（B）：逢<strong>二进一</strong>，数字0、1",
        "八进制（O）：逢<strong>八进一</strong>，数字0~7",
        "十进制（D）：逢<strong>十进一</strong>，数字0~9",
        "十六进制（H）：逢<strong>十六进一</strong>，数字0~9、A~F（A=10,B=11,...F=15）"
      ]},
      { section: "进制转换方法", items: [
        "<strong>十进制→二进制</strong>：整数部分<strong>除2取余</strong>（逆序排列），小数部分<strong>乘2取整</strong>（顺序排列）",
        "<strong>二进制→十进制</strong>：<strong>按权展开求和</strong>，如 (1011)₂ = 1×2³+0×2²+1×2¹+1×2⁰ = 11",
        "<strong>二进制→八进制</strong>：整数部分从右向左每<strong>3位</strong>一组，不足补0",
        "<strong>八进制→二进制</strong>：每位八进制展开为<strong>3位</strong>二进制",
        "<strong>二进制→十六进制</strong>：整数部分从右向左每<strong>4位</strong>一组，不足补0",
        "<strong>十六进制→二进制</strong>：每位十六进制展开为<strong>4位</strong>二进制",
        "<strong>八进制↔十六进制</strong>：先转为二进制再转目标进制",
        "常见转换速记：(FF)₁₆ = (255)₁₀ = (11111111)₂ = (377)₈"
      ]},
      { section: "字符编码", items: [
        "<strong>BCD码</strong>：用4位二进制表示1位十进制数（8421码最常用）",
        "<strong>ASCII码</strong>：美国标准信息交换码，用<strong>7位二进制</strong>编码（共128个字符），占1个字节",
        "ASCII码中：<strong>空格</strong>=32，<strong>0</strong>=48，<strong>A</strong>=65，<strong>a</strong>=97",
        "大小关系：<strong>空格 < 0 < A < a</strong>（即32<48<65<97）",
        "大写字母A~Z：65~90；小写字母a~z：97~122",
        "大小写字母之差：<strong>32</strong>（即大小写转换加减32）",
        "<strong>汉字编码</strong>：输入码（拼音/五笔）→ 机内码（存储处理）→ 字形码/字模码（显示打印）",
        "国标码（GB2312）：每个汉字用<strong>2个字节</strong>表示",
        "一个汉字的国标码占<strong>2字节</strong>，一个汉字的字形码（16×16点阵）占<strong>32字节</strong>（16×16/8）",
        "UTF-8编码：变长编码，英文1字节，中文通常3字节"
      ]},
      { section: "原码、反码、补码", items: [
        "<strong>原码</strong>：最高位为符号位（0正1负），其余为数值位",
        "<strong>反码</strong>：正数反码=原码；负数反码=符号位不变，其余取反",
        "<strong>补码</strong>：正数补码=原码；负数补码=反码+1",
        "计算机中使用<strong>补码</strong>表示带符号数（可统一加减运算）",
        "+0和-0的补码相同，都是00000000",
        "8位二进制补码表示范围：<strong>-128 ~ +127</strong>"
      ]}
    ]
  },
  {
    id: 3, title: "计算机硬件系统", icon: "🖥️", desc: "CPU、存储器、I/O设备",
    points: [
      { section: "中央处理器（CPU）", items: [
        "CPU = <strong>运算器 + 控制器</strong> + 寄存器 + 高速缓存",
        "<strong>运算器</strong>（ALU）：执行算术运算和逻辑运算",
        "<strong>控制器</strong>（CU）：指挥协调各部件工作，是计算机的<strong>神经中枢</strong>",
        "控制器组成：<strong>指令寄存器、指令译码器、程序计数器（PC）、操作控制器</strong>",
        "<strong>程序计数器（PC）</strong>：存放下一条要执行指令的地址",
        "<strong>指令寄存器（IR）</strong>：存放当前正在执行的指令",
        "CPU主要性能指标：<strong>字长、主频（时钟频率）、核心数、缓存容量</strong>",
        "字长：CPU一次能处理的二进制位数，如32位、64位",
        "主频单位：GHz，主频越高运算速度越快",
        "缓存（Cache）：位于CPU与内存之间，速度<strong>最快</strong>，容量<strong>最小</strong>"
      ]},
      { section: "存储器体系", items: [
        "存储器层次（速度由快到慢）：<strong>寄存器 > Cache > 内存（主存）> 外存（辅存）</strong>",
        "存储器层次（容量由小到大）：<strong>寄存器 < Cache < 内存 < 外存</strong>",
        "<strong>内存储器（主存）</strong>：直接与CPU交换数据",
        "<strong>RAM</strong>（随机存取存储器）：<strong>可读可写</strong>，断电<strong>数据丢失</strong>（易失性）",
        "<strong>ROM</strong>（只读存储器）：<strong>只读不写</strong>，断电<strong>数据不丢失</strong>（非易失性）",
        "RAM分<strong>SRAM</strong>（静态，用于Cache）和<strong>DRAM</strong>（动态，用于内存条）",
        "ROM常用于存储<strong>BIOS</strong>（基本输入输出系统）",
        "<strong>外存储器（辅存）</strong>：硬盘、U盘、光盘等，容量大，断电数据不丢失",
        "硬盘接口类型：<strong>SATA、NVMe(M.2)</strong>",
        "内存与外存的区别：内存速度快但断电丢失，外存速度慢但永久保存"
      ]},
      { section: "总线", items: [
        "总线是连接各部件的公共通信通道",
        "按功能分：<strong>数据总线（DB）、地址总线（AB）、控制总线（CB）</strong>",
        "<strong>数据总线</strong>：传输数据信息，位数决定一次传输数据量",
        "<strong>地址总线</strong>：传输地址信息，位数决定可寻址内存范围（n位地址总线可寻址2^n个存储单元）",
        "<strong>控制总线</strong>：传输控制信号"
      ]},
      { section: "输入/输出设备", items: [
        "<strong>输入设备</strong>：键盘、鼠标、扫描仪、摄像头、麦克风、触摸屏（输入部分）、光笔、数码相机",
        "<strong>输出设备</strong>：显示器、打印机、音箱/耳机、投影仪、绘图仪",
        "触摸屏既是输入设备也是输出设备",
        "显示器类型：<strong>CRT</strong>（显像管，已淘汰）、<strong>LCD</strong>（液晶）、<strong>LED</strong>、<strong>OLED</strong>",
        "显示器指标：<strong>分辨率</strong>（如1920×1080）、<strong>刷新率</strong>（Hz）、<strong>点距</strong>",
        "打印机类型：<strong>针式</strong>（击打式，可打多联纸）、<strong>喷墨</strong>、<strong>激光</strong>（速度快质量好）",
        "键盘上：<strong>F1~F12</strong>为功能键，<strong>Esc</strong>为退出键"
      ]}
    ]
  },
  {
    id: 4, title: "操作系统基础", icon: "⚙️", desc: "Windows操作系统操作",
    points: [
      { section: "操作系统概述", items: [
        "操作系统（OS）是管理计算机<strong>硬件和软件资源</strong>的系统软件",
        "操作系统是最基本的<strong>系统软件</strong>，是用户与计算机的<strong>接口</strong>",
        "操作系统功能：<strong>处理器管理、存储器管理、设备管理、文件管理、用户接口</strong>",
        "常见操作系统：<strong>Windows、macOS、Linux、Android、iOS</strong>",
        "Linux是<strong>开源、免费</strong>的操作系统",
        "Android基于<strong>Linux</strong>内核"
      ]},
      { section: "Windows桌面与基本操作", items: [
        "桌面组成：<strong>图标、任务栏、开始菜单、桌面背景</strong>",
        "任务栏组成：<strong>开始按钮、快速启动栏、通知区域（系统托盘）、任务按钮区</strong>",
        "<strong>开始菜单</strong>是Windows操作的起点",
        "Windows文件路径用<strong>反斜杠（\\）</strong>分隔",
        "<strong>文件扩展名</strong>标识文件类型：.txt文本、.doc Word文档、.xls Excel、.ppt PPT、.exe可执行、.jpg图片、.mp3音频、.mp4视频、.html网页"
      ]},
      { section: "文件管理", items: [
        "文件名格式：<strong>主文件名.扩展名</strong>",
        "文件名不能包含的字符：<strong>\\ / : * ? \" < > |</strong>",
        "<strong>通配符</strong>：* 代表任意多个字符，? 代表任意一个字符",
        "如 *.doc 表示所有Word文档，a?.txt 表示a开头两个字符的文本文件",
        "删除文件到回收站：<strong>Delete键</strong>",
        "永久删除文件（不经过回收站）：<strong>Shift + Delete</strong>",
        "撤消操作：<strong>Ctrl + Z</strong>",
        "全选：<strong>Ctrl + A</strong>",
        "复制：<strong>Ctrl + C</strong>；剪切：<strong>Ctrl + X</strong>；粘贴：<strong>Ctrl + V</strong>",
        "<strong>剪切与复制的区别</strong>：剪切后原位置没有文件，复制后原位置仍有文件"
      ]},
      { section: "常用快捷键", items: [
        "<strong>Ctrl+C</strong>：复制 / <strong>Ctrl+X</strong>：剪切 / <strong>Ctrl+V</strong>：粘贴",
        "<strong>Ctrl+Z</strong>：撤销 / <strong>Ctrl+Y</strong>：恢复（重做）",
        "<strong>Ctrl+A</strong>：全选 / <strong>Ctrl+S</strong>：保存 / <strong>Ctrl+N</strong>：新建",
        "<strong>Ctrl+F</strong>：查找 / <strong>Ctrl+H</strong>：替换",
        "<strong>Ctrl+P</strong>：打印 / <strong>Alt+F4</strong>：关闭当前窗口/程序",
        "<strong>Alt+Tab</strong>：切换窗口 / <strong>F5</strong>：刷新",
        "<strong>Windows键+E</strong>：打开资源管理器 / <strong>Windows键+D</strong>：显示桌面",
        "<strong>Print Screen</strong>：截取全屏 / <strong>Alt+Print Screen</strong>：截取当前窗口"
      ]},
      { section: "控制面板与系统设置", items: [
        "控制面板可设置：<strong>外观、用户账户、网络、程序卸载、日期时间、区域语言</strong>等",
        "<strong>任务管理器</strong>（Ctrl+Shift+Esc 或 Ctrl+Alt+Del）：查看/结束进程",
        "磁盘清理：删除临时文件释放空间",
        "磁盘碎片整理：提高磁盘读写速度（仅机械硬盘需要）"
      ]}
    ]
  },
  {
    id: 5, title: "Word 文字处理", icon: "📄", desc: "⭐ 高频考点密集章节：文档操作、字体段落、页面排版、表格、图文混排",
    points: [
      { section: "⭐ 文件类型与扩展名（必考）", items: [
        "<strong>.docx</strong> → Word 2007+默认文档格式",
        "<strong>.doc</strong> → Word 97-2003文档格式",
        "<strong>.dotx</strong> → Word模板文件（预设格式/样式，可重复使用）",
        "<strong>.dotm</strong> → 启用宏的Word模板",
        "<strong>.pdf</strong> → 可另存为PDF格式（文件→另存为→选PDF）",
        "<strong>.rtf</strong> → 富文本格式（跨平台兼容）",
        "<strong>.txt</strong> → 纯文本（不保留格式）"
      ]},
      { section: "⭐ Word界面组成（常考填空/选择）", items: [
        "Word 2010界面：<strong>标题栏、快速访问工具栏、功能区（选项卡）、编辑区、状态栏</strong>",
        "功能区选项卡：<strong>文件、开始、插入、页面布局、引用、邮件、审阅、视图</strong>",
        "<strong>快速访问工具栏</strong>：位于标题栏左侧，可自定义添加常用命令",
        "<strong>状态栏</strong>位于窗口底部，显示：页码/总页数、字数、拼写检查状态、视图切换按钮",
        "视图切换按钮（状态栏右侧）：<strong>页面视图、阅读版式、Web版式、大纲视图、草稿视图</strong>",
        "默认视图：<strong>页面视图</strong>（所见即所得）"
      ]},
      { section: "⭐ 文档基本操作快捷键（高频考点）", items: [
        "新建空白文档：<strong>Ctrl+N</strong>",
        "保存文档：<strong>Ctrl+S</strong>（首次保存弹出'另存为'对话框）",
        "另存为：<strong>F12</strong>（可改文件名/路径/格式）",
        "打开文档：<strong>Ctrl+O</strong>",
        "关闭当前文档：<strong>Ctrl+W</strong>",
        "打印：<strong>Ctrl+P</strong>",
        "💡 '保存'与'另存为'区别：保存直接覆盖原文件；另存为可修改文件名、路径、格式"
      ]},
      { section: "⭐ 文本选定方法（必考！各种操作的前提）", items: [
        "选定一个字/词：将光标置于词上<strong>双击</strong>",
        "选定一行：在行左侧选定区（页边距处）<strong>单击</strong>",
        "选定一段：在段左侧选定区<strong>双击</strong>",
        "选定整篇文档：<strong>Ctrl+A</strong> 或 在选定区<strong>三击</strong> 或 开始→编辑→选择→全选",
        "选定一句：<strong>Ctrl+单击</strong>该句中任意位置",
        "选定连续区域：点击起始位置，按住<strong>Shift</strong>点击结束位置",
        "选定不连续区域：选定第一处后，按住<strong>Ctrl</strong>再选其他区域",
        "选定矩形块（列选）：按住<strong>Alt</strong>+鼠标拖动",
        "⚠️ 易错：双击选的是'词'不是'句'；Ctrl+单击选的才是'句'"
      ]},
      { section: "⭐ 字体格式设置（高频考点）", items: [
        "字体格式包括：字体（如宋体、黑体）、字号、字形（加粗B/倾斜I/下划线U）、颜色、字符间距、上标/下标、删除线、着重号",
        "字号有两种表示方式：",
        "<strong>中文字号</strong>：初号(42磅) > 小初(36磅) > 一号(26磅) > 二号(22磅) > 三号(16磅) > 四号(14磅) > 小四(12磅) > 五号(10.5磅) > ... > 八号(5磅)",
        "<strong>磅值</strong>：5磅~1638磅，数值越大字越大",
        "⚠️ 中文字号越大字越大（初号最大）；磅值也是越大字越大——两者方向一致",
        "默认字体：宋体，默认字号：五号（10.5磅）",
        "上标快捷键：<strong>Ctrl+Shift+=</strong>；下标快捷键：<strong>Ctrl+=</strong>",
        "加粗：<strong>Ctrl+B</strong>；倾斜：<strong>Ctrl+I</strong>；下划线：<strong>Ctrl+U</strong>"
      ]},
      { section: "⭐ 段落格式设置（必考！选择/填空/简答）", items: [
        "段落格式包括：<strong>对齐方式、缩进、行间距、段间距</strong>",
        "五种对齐方式：<strong>左对齐、居中、右对齐、两端对齐、分散对齐</strong>",
        "对齐快捷键：<strong>Ctrl+L</strong>左对齐、<strong>Ctrl+E</strong>居中、<strong>Ctrl+R</strong>右对齐、<strong>Ctrl+J</strong>两端对齐",
        "默认对齐方式：<strong>两端对齐</strong>",
        "缩进类型：<strong>左缩进、右缩进、首行缩进、悬挂缩进</strong>",
        "<strong>首行缩进</strong>：只有段落第一行缩进（最常用）",
        "<strong>悬挂缩进</strong>：除第一行外其余行缩进",
        "行间距设置：单倍行距、1.5倍行距、2倍行距、最小值、固定值、多倍行距",
        "段间距：段前/段后间距（单位：行或磅）",
        "💡 设置段落格式时，光标在段落中即可（不需要选定整段）",
        "⚠️ 行间距设为'固定值'时，如果字号大于行间距值，文字会被截断显示不全"
      ]},
      { section: "⭐ 格式刷与样式（高频考点）", items: [
        "<strong>格式刷</strong>作用：复制格式（不是复制文字！）",
        "单击格式刷：使用<strong>一次</strong>后自动关闭",
        "双击格式刷：可<strong>连续多次</strong>使用，按<strong>Esc</strong>键退出",
        "⚠️ 格式刷复制的是格式（字体、字号、颜色、段落等），不是文字内容",
        "<strong>样式</strong>：一组预设的格式集合，可快速统一文档格式",
        "内置样式：正文、标题1、标题2、标题3...",
        "💡 目录生成必须基于样式——先设置标题1/2/3样式，再生成目录"
      ]},
      { section: "⭐ 页面设置（必考填空/选择）", items: [
        "设置路径：页面布局→页面设置",
        "默认纸张：<strong>A4</strong>（210mm×297mm）",
        "默认页边距：上下<strong>2.54cm</strong>，左右<strong>3.17cm</strong>",
        "纸张方向：<strong>纵向</strong>（默认）、<strong>横向</strong>",
        "每页行数、每行字符数也可设置",
        "💡 常见纸张大小：A3(297×420mm)、A4(210×297mm)、B5(176×250mm)、16开(184×260mm)"
      ]},
      { section: "⭐ 分栏与分页分节（高频考点）", items: [
        "<strong>分栏</strong>：页面布局→分栏（2栏、3栏、偏左、偏右、更多栏）",
        "分栏可设置栏宽、栏间距、分隔线",
        "<strong>分页符</strong>：<strong>Ctrl+Enter</strong>（强制从下一页开始）",
        "<strong>分节符</strong>：页面布局→分隔符→分节符",
        "分节符类型：<strong>下一页、连续、偶数页、奇数页</strong>",
        "💡 分节符'下一页'：新节从下一页开始（最常用）",
        "💡 分节符'连续'：新节从同一页开始（用于同一页不同分栏/不同页眉）",
        "⚠️ 分节的核心作用：每节可以有<strong>不同的页面设置</strong>（不同页边距、不同纸张方向、不同页眉页脚）",
        "删除分节符：切换到草稿视图，找到分节符标记后删除"
      ]},
      { section: "⭐ 页眉页脚与页码（必考）", items: [
        "插入路径：插入→页眉/页脚",
        "页眉：位于页面<strong>顶部</strong>，每页重复显示",
        "页脚：位于页面<strong>底部</strong>，每页重复显示",
        "页码：插入→页码（可设置位置：页面顶端/底端、页边距等）",
        "设置起始页码：插入→页码→设置页码格式→起始页码",
        "💡 奇偶页不同的页眉：页面布局→页面设置→版式→勾选'奇偶页不同'",
        "💡 首页不同的页眉：勾选'首页不同'",
        "⚠️ 不同节要设置不同页眉：需取消'链接到前一条页眉'"
      ]},
      { section: "⭐ 表格操作（高频考点，选择/填空/简答）", items: [
        "插入表格：插入→表格（拖选/插入表格对话框/绘制表格/Excel电子表格）",
        "表格组成：行、列、单元格；表格左上角有<strong>十字标记</strong>（选中整个表格）",
        "<strong>合并单元格</strong>：选中多个单元格→布局→合并单元格（或右键→合并单元格）",
        "<strong>拆分单元格</strong>：选中单元格→布局→拆分单元格",
        "<strong>拆分表格</strong>：将表格从光标所在行拆成两个表格（布局→拆分表格 或 <strong>Ctrl+Shift+Enter</strong>）",
        "<strong>插入行/列</strong>：选中行/列→右键→插入；或在表格边缘双击",
        "<strong>删除行/列</strong>：选中→右键→删除",
        "表格对齐：整个表格可居中/左对齐/右对齐（表格属性→表格→对齐方式）",
        "<strong>表格排序</strong>：布局→排序（可按多关键字，升序/降序）",
        "<strong>表格公式</strong>：布局→公式",
        "=SUM(ABOVE) 求上方所有单元格之和",
        "=SUM(LEFT) 求左方所有单元格之和",
        "=AVERAGE(ABOVE) 求上方平均值",
        "=COUNT(ABOVE) 计算上方单元格个数",
        "💡 ABOVE表示上方单元格，LEFT表示左方，RIGHT表示右方，BELOW表示下方",
        "<strong>表格与文本转换</strong>：布局→转换为文本 / 文本转换为表格",
        "⚠️ 合并后的单元格只保留<strong>左上角</strong>的内容，其他内容丢失"
      ]},
      { section: "⭐ 图文混排（必考！图片环绕方式是高频考点）", items: [
        "插入图片：插入→图片/剪贴画/形状/SmartArt/文本框/艺术字",
        "<strong>图片环绕方式</strong>（⭐高频考点，必须牢记！）：",
        "<strong>嵌入型</strong>（默认）：图片作为字符处理，随文字移动，<strong>不能随意拖动</strong>",
        "<strong>四周型</strong>：文字环绕在图片四周（矩形边界）",
        "<strong>紧密型</strong>：文字紧密环绕图片轮廓（不规则边界）",
        "<strong>穿越型</strong>：文字穿过图片不规则区域",
        "<strong>上下型</strong>：文字在图片上方和下方",
        "<strong>衬于文字下方</strong>：图片在文字下方（作背景）",
        "<strong>浮于文字上方</strong>：图片在文字上方（遮盖文字）",
        "⚠️ 嵌入型不能自由移动；其他6种都可以自由拖动",
        "⚠️ 嵌入型图片只能随文字移动，改变行间距会影响图片位置",
        "<strong>文本框</strong>：可以放在页面任意位置，默认有边框",
        "<strong>SmartArt</strong>：用于创建专业图表（流程图、组织结构图、循环图等）"
      ]},
      { section: "⭐ 查找替换与邮件合并（常考）", items: [
        "<strong>查找</strong>：<strong>Ctrl+F</strong>",
        "<strong>替换</strong>：<strong>Ctrl+H</strong>（可替换文字、格式、特殊字符）",
        "替换特殊字符：^p=段落标记、^t=制表符、^l=手动换行符",
        "通配符查找：勾选'使用通配符'后 * 代表任意字符串，? 代表任意单个字符",
        "<strong>邮件合并</strong>（⭐重要考点）：",
        "作用：批量生成格式相同但内容不同的文档（如邀请函、成绩单、工资条）",
        "三要素：<strong>主文档</strong>（模板）+ <strong>数据源</strong>（Excel/Access等）+ <strong>合并域</strong>（插入的变量）",
        "操作步骤：①准备数据源 ②创建主文档 ③邮件→开始邮件合并 ④插入合并域 ⑤预览结果 ⑥完成并合并",
        "<strong>拼写与语法检查</strong>：F7 / 审阅→拼写和语法",
        "红色波浪线=拼写错误，蓝色/绿色波浪线=语法错误",
        "<strong>字数统计</strong>：审阅→字数统计（显示页数、字数、字符数、段落数、行数）"
      ]},
      { section: "⭐ 目录、脚注、尾注、题注（常考）", items: [
        "<strong>自动目录</strong>：前提→先设置标题样式（标题1/2/3），然后引用→目录→自动目录",
        "更新目录：右键目录→更新域→更新整个目录/只更新页码",
        "⚠️ 如果文档修改后目录没更新，需手动更新",
        "<strong>脚注</strong>：位于<strong>当前页底部</strong>，用于对当前页内容注释",
        "<strong>尾注</strong>：位于<strong>文档末尾</strong>（或节末尾），用于整体注释",
        "插入路径：引用→插入脚注/插入尾注",
        "<strong>题注</strong>：为图片/表格添加编号和说明（如'图1-1'、'表3-2'）",
        "引用→插入题注",
        "<strong>首字下沉</strong>：选中段落→插入→首字下沉（设置下沉行数、字体、距正文距离）"
      ]},
      { section: "💡 Word视图方式（选择题常考）", items: [
        "<strong>页面视图</strong>（默认）：所见即所得，显示页眉页脚、分栏效果等",
        "<strong>阅读版式</strong>：方便阅读，隐藏大部分工具栏",
        "<strong>Web版式</strong>：模拟网页显示效果",
        "<strong>大纲视图</strong>：显示文档结构（标题层级），方便调整章节顺序",
        "<strong>草稿视图</strong>：简化显示，不显示页眉页脚和分栏效果，编辑速度最快",
        "⚠️ 只有页面视图和阅读版式能显示页眉页脚",
        "⚠️ 草稿视图下看不到分栏效果，需切换到页面视图"
      ]}
    ]
  },
  {
    id: 6, title: "Excel 电子表格", icon: "📊", desc: "⭐ 重点中的重点：函数公式、单元格引用、图表、数据处理（分值占比最高）",
    points: [
      { section: "⭐ 基本概念与文件类型（必考）", items: [
        "<strong>.xlsx</strong> → Excel 2007+默认工作簿格式",
        "<strong>.xls</strong> → Excel 97-2003工作簿格式",
        "<strong>.xlsm</strong> → 启用宏的Excel工作簿",
        "<strong>.csv</strong> → 逗号分隔值文件（纯文本）",
        "<strong>.xlt/.xltx</strong> → Excel模板文件",
        "一个<strong>工作簿</strong>（文件）可包含<strong>多个工作表</strong>（默认3个：Sheet1/2/3）",
        "一个工作表：<strong>1048576行</strong>（2^20）×<strong>16384列</strong>（2^14，A~XFD）",
        "<strong>单元格地址</strong> = 列标 + 行号，如 A1、B3、C5、AA100",
        "单元格是Excel中<strong>最基本</strong>的操作单位",
        "活动单元格：当前选中的单元格，有<strong>粗黑边框</strong>，一次只能有一个",
        "编辑栏（公式栏）：显示活动单元格的<strong>内容或公式</strong>",
        "名称框：显示当前活动单元格的地址"
      ]},
      { section: "⭐ 数据输入与编辑（高频考点）", items: [
        "<strong>默认对齐方式</strong>（必记！）：",
        "<strong>文本</strong>→左对齐；<strong>数值</strong>→右对齐；<strong>日期/时间</strong>→右对齐；<strong>逻辑值</strong>→居中",
        "⚠️ 如果输入数字被当作文本（左对齐），说明前面有单引号'或单元格格式设为文本",
        "输入分数：先输入<strong>0和空格</strong>，再输入分数，如 <strong>0 1/2</strong>（否则会被识别为日期）",
        "输入负数：直接输入<strong>-5</strong> 或用括号 <strong>(5)</strong>（自动转为-5）",
        "输入长数字（如身份证号）：先设置单元格格式为<strong>文本</strong>或在数字前加单引号<strong>'</strong>",
        "⚠️ Excel精度只有<strong>15位</strong>，超过15位的数字后面全变0（如18位身份证号需设为文本格式）",
        "<strong>填充柄</strong>：单元格右下角的<strong>小方块</strong>（黑色十字），拖动可自动填充",
        "等差序列：输入前两个值确定步长，选中后拖动填充柄",
        "<strong>Ctrl+D</strong>：向下填充（Duplicate）",
        "<strong>Ctrl+R</strong>：向右填充（Right）",
        "同时选中多个单元格输入相同内容：<strong>Ctrl+Enter</strong>",
        "<strong>数据有效性</strong>：数据→数据有效性（限制输入类型/范围/下拉列表）",
        "⚠️ 删除行/列后不可用Ctrl+Z恢复（某些版本）"
      ]},
      { section: "⭐⭐ 公式基础（核心重点！必考）", items: [
        "所有公式必须以<strong>=</strong>号开头（不以=开头会被当作文本）",
        "公式中可以包含：数字、单元格引用、函数、运算符",
        "<strong>运算符优先级</strong>（由高到低）：",
        "① 括号 <strong>()</strong> ② 负号<strong>-</strong> ③ 百分比<strong>%</strong> ④ 幂<strong>^</strong> ⑤ 乘<strong>*</strong> 除<strong>/</strong> ⑥ 加<strong>+</strong> 减<strong>-</strong>",
        "比较运算符：= > < >= <= <>（不等于）",
        "文本连接符：<strong>&</strong>（如 =A1&\"班\" 将A1内容与'班'连接）",
        "⚠️ 公式中引用其他工作表：=Sheet2!A1",
        "⚠️ 公式显示#####：列宽不够，双击列边框加宽即可"
      ]},
      { section: "⭐⭐ 单元格引用（⭐核心中的核心！每年必考！）", items: [
        "三种引用方式（<strong>理解原理比死记硬背更重要</strong>）：",
        "<strong>① 相对引用 A1</strong>：复制公式时，行列<strong>自动调整</strong>",
        "例：B1公式=A1，复制到B2变为=A2（行号+1）",
        "<strong>② 绝对引用 $A$1</strong>：复制公式时，行列<strong>都不变</strong>（锁定行列）",
        "例：B1公式=$A$1，复制到任何位置始终是=$A$1",
        "<strong>③ 混合引用</strong>：只锁定行或只锁定列",
        "<strong>$A1</strong>：列绝对（$A锁定A列），行相对（行号会变）",
        "<strong>A$1</strong>：列相对（列标会变），行绝对（$1锁定第1行）",
        "💡 记忆技巧：$在哪边就锁定哪边——$A锁定列，$1锁定行",
        "💡 按<strong>F4</strong>键可在引用方式间快速切换：A1→$A$1→A$1→$A1→A1",
        "⚠️ 考试常见题型：给出公式，问复制到另一单元格后公式变成什么",
        "💡 使用绝对引用的典型场景：乘以固定税率、引用固定参数单元格"
      ]},
      { section: "⭐⭐ 常用函数详解（重点！占分最高！）", items: [
        "<strong>SUM(数值1, 数值2, ...)</strong>：求和",
        "=SUM(A1:A10) 求A1到A10的和；=SUM(A1,B1,C1) 求指定单元格之和",
        "<strong>AVERAGE(数值1, ...)</strong>：求算术平均值",
        "=AVERAGE(A1:A10) 求A1到A10的平均值",
        "<strong>MAX(数值1, ...) / MIN(数值1, ...)</strong>：最大值 / 最小值",
        "<strong>COUNT(数值1, ...)</strong>：计数<strong>数值型</strong>数据个数（文本不算）",
        "<strong>COUNTA(值1, ...)</strong>：计数<strong>非空</strong>单元格个数（文本、数字都算）",
        "<strong>COUNTBLANK(范围)</strong>：计数<strong>空</strong>单元格个数",
        "<strong>COUNTIF(范围, 条件)</strong>：按条件计数",
        "=COUNTIF(A1:A10,\">60\") 统计大于60的个数",
        "=COUNTIF(A1:A10,\"及格\") 统计包含'及格'的个数",
        "<strong>SUMIF(范围, 条件, [求和范围])</strong>：按条件求和",
        "=SUMIF(A1:A10,\">60\",B1:B10) 当A列>60时对B列对应值求和"
      ]},
      { section: "⭐⭐ 常用函数详解（续）", items: [
        "<strong>IF(条件, 真值, 假值)</strong>：条件判断（⭐每年必考！）",
        "=IF(A1>=60,\"及格\",\"不及格\") → 如果A1≥60返回'及格'，否则返回'不及格'",
        "=IF(A1>90,\"优\",IF(A1>80,\"良\",IF(A1>60,\"及格\",\"不及格\"))) → 嵌套IF",
        "<strong>RANK(数值, 引用, [排序])</strong>：排名",
        "=RANK(A1,$A$1:$A$10,0) → 求A1在A1:A10中的降序排名（0降序，1升序）",
        "⚠️ 引用范围通常用<strong>绝对引用</strong>（$A$1:$A$10），方便公式复制",
        "<strong>ROUND(数值, 小数位数)</strong>：四舍五入",
        "=ROUND(3.456, 2) → 3.46；=ROUND(3.456, 0) → 3；=ROUND(3.5, 0) → 4",
        "<strong>INT(数值)</strong>：向下取整",
        "=INT(3.7) → 3；=INT(-3.2) → -4（注意负数！向下取整）",
        "<strong>MOD(被除数, 除数)</strong>：取余数",
        "=MOD(10,3) → 1；=MOD(7,2) → 1（常用于判断奇偶：=MOD(A1,2)=0为偶数）",
        "<strong>ABS(数值)</strong>：取绝对值 =ABS(-5) → 5"
      ]},
      { section: "⭐ 文本与日期函数", items: [
        "<strong>LEFT(文本, 字符数)</strong>：从左截取",
        "=LEFT(\"Hello\",3) → \"Hel\"",
        "<strong>RIGHT(文本, 字符数)</strong>：从右截取",
        "=RIGHT(\"Hello\",2) → \"lo\"",
        "<strong>MID(文本, 起始位置, 字符数)</strong>：从中间截取",
        "=MID(\"HelloWorld\",6,5) → \"World\"（从第6个字符开始取5个）",
        "<strong>LEN(文本)</strong>：返回文本字符数 =LEN(\"Hello\") → 5",
        "<strong>CONCATENATE(文本1, 文本2, ...)</strong>：连接多个文本（也可以用 & 连接）",
        "<strong>TRIM(文本)</strong>：去除多余空格",
        "<strong>TODAY()</strong>：返回当前日期（无参数）",
        "<strong>NOW()</strong>：返回当前日期和时间",
        "<strong>YEAR(日期)/MONTH(日期)/DAY(日期)</strong>：提取年/月/日"
      ]},
      { section: "⭐ 数据格式化（高频考点）", items: [
        "<strong>数字格式</strong>：常规、数值（小数位数）、货币（带¥符号）、日期、时间、百分比、文本、科学记数",
        "⚠️ 改变数字格式<strong>不会</strong>改变实际值，只改变显示方式",
        "<strong>合并单元格</strong>：选中多个单元格→开始→合并后居中",
        "⚠️ 合并后只保留<strong>左上角</strong>的数据",
        "<strong>条件格式</strong>：根据条件自动设置格式（如成绩<60自动标红）",
        "开始→条件格式→突出显示单元格规则",
        "<strong>自动换行</strong>：开始→自动换行（单元格内容超出列宽时自动换行显示）",
        "<strong>冻结窗格</strong>：固定行/列标题，滚动时始终可见",
        "冻结首行：视图→冻结窗格→冻结首行",
        "冻结首列：视图→冻结窗格→冻结首列",
        "自定义冻结：选中单元格→视图→冻结窗格（冻结选中单元格<strong>上方和左侧</strong>的所有行列）",
        "💡 要冻结第1行和第1列：选中<strong>B2</strong>单元格→冻结窗格"
      ]},
      { section: "⭐⭐ 图表（必考！类型和适用场景）", items: [
        "创建图表：选中数据区域→插入→选择图表类型",
        "<strong>柱形图</strong>：用于<strong>比较不同类别的数据大小</strong>（最常用）",
        "<strong>条形图</strong>：与柱形图类似，但水平方向（适合类别名称较长时）",
        "<strong>折线图</strong>：用于显示<strong>数据随时间变化的趋势</strong>",
        "<strong>饼图</strong>：用于显示<strong>各部分占总体的比例/百分比</strong>",
        "⚠️ 饼图只能使用<strong>一个数据系列</strong>（一组数据）",
        "<strong>散点图</strong>：用于显示<strong>两组数据之间的关系/相关性</strong>",
        "<strong>面积图</strong>：强调数据随时间变化的总量",
        "图表组成要素：<strong>图表区、绘图区、数据系列、坐标轴（X/Y轴）、图例、数据标签、图表标题</strong>",
        "💡 坐标轴：柱形图/折线图有坐标轴；饼图<strong>没有</strong>坐标轴",
        "修改图表：双击图表元素可修改格式；右键菜单可更改图表类型/数据源"
      ]},
      { section: "⭐⭐ 数据管理（排序/筛选/分类汇总——必考）", items: [
        "<strong>排序</strong>：数据→排序",
        "可按一个或多个关键字排序（主要关键字、次要关键字...）",
        "升序（A→Z, 1→9）或降序（Z→A, 9→1）",
        "⚠️ 排序时注意是否勾选'数据包含标题'（首行是否为标题行）",
        "<strong>自动筛选</strong>：数据→筛选（列标题出现下拉箭头）",
        "可按条件筛选（等于/大于/小于/前10个/自定义等）",
        "⚠️ 筛选只是<strong>隐藏</strong>不满足条件的行，<strong>不会删除</strong>数据",
        "取消筛选：再次点击筛选按钮",
        "<strong>高级筛选</strong>：可使用复杂条件（多条件组合，AND/OR）",
        "需要单独设置条件区域",
        "⚠️ 同一行条件为AND（同时满足）；不同行条件为OR（满足其一）",
        "<strong>分类汇总</strong>（⭐⭐高频考点！操作步骤是必考内容）",
        "操作前提：<strong>必须先排序！必须先排序！必须先排序！</strong>",
        "步骤：①对分类字段排序 → ②数据→分类汇总 → ③选择分类字段、汇总方式（求和/计数/平均）、汇总项",
        "⚠️ 不排序直接分类汇总会导致结果错误（相同类别不连续会被分成多组）",
        "分级显示：分类汇总后左侧出现1/2/3级别按钮，可折叠/展开"
      ]},
      { section: "⭐ 工作表操作与其他功能", items: [
        "重命名工作表：双击工作表标签",
        "移动/复制工作表：右键标签→移动或复制工作表",
        "保护工作表：审阅→保护工作表（设置密码）",
        "保护工作簿结构：审阅→保护工作簿",
        "<strong>数据透视表</strong>：插入→数据透视表（交互式数据分析，快速汇总大量数据）",
        "<strong>模拟分析</strong>：数据→模拟分析",
        "单变量求解：已知结果求输入值",
        "模拟运算表：分析一个/两个变量对结果的影响",
        "方案管理器：保存多组变量值进行比较",
        "⚠️ Excel中公式最多嵌套<strong>64层</strong>IF（2007+版本）"
      ]}
    ]
  },
  {
    id: 7, title: "PowerPoint 演示文稿", icon: "📽️", desc: "⭐ 高频考点：母版、视图、动画切换、放映设置、快捷键",
    points: [
      { section: "⭐ 文件类型与扩展名（必考）", items: [
        "<strong>.pptx</strong> → PowerPoint 2007+默认演示文稿格式",
        "<strong>.ppt</strong> → PowerPoint 97-2003演示文稿格式",
        "<strong>.potx</strong> → PPT模板文件（预设设计/版式，可重复使用）",
        "<strong>.potm</strong> → 启用宏的PPT模板",
        "<strong>.ppsx</strong> → PPT放映文件（<strong>双击直接全屏放映</strong>，不能编辑）",
        "⚠️ .ppsx 双击直接进入放映模式；.pptx 双击进入编辑模式——这是常考易错点"
      ]},
      { section: "⭐ 界面与视图方式（必考！每种视图的特点）", items: [
        "PPT 2010界面：标题栏、功能区、幻灯片窗格、备注窗格、状态栏",
        "<strong>普通视图</strong>（默认视图）：主要编辑视图",
        "左侧：幻灯片缩略图窗格（可切换为大纲窗格）",
        "中间：幻灯片编辑窗格",
        "下方：备注窗格（添加演讲备注）",
        "<strong>幻灯片浏览视图</strong>：以缩略图方式显示所有幻灯片，便于调整顺序、复制、删除",
        "⚠️ 在浏览视图中<strong>不能编辑</strong>单张幻灯片的内容",
        "<strong>幻灯片放映视图</strong>：全屏放映模式",
        "<strong>备注页视图</strong>：上方显示幻灯片缩略图，下方显示备注（可打印带备注的讲义）",
        "<strong>阅读视图</strong>：窗口内放映（不全屏）"
      ]},
      { section: "⭐ 幻灯片基本操作", items: [
        "新建幻灯片：<strong>Ctrl+M</strong> 或 开始→新建幻灯片",
        "⚠️ 注意区分：Ctrl+N是新建<strong>演示文稿</strong>；Ctrl+M是新建<strong>幻灯片</strong>",
        "复制幻灯片：选中→Ctrl+C→Ctrl+V",
        "删除幻灯片：选中→<strong>Delete</strong>键 或 右键→删除幻灯片",
        "移动幻灯片：在左侧缩略图窗格中拖拽",
        "选择多张幻灯片：<strong>Shift+点击</strong>选连续，<strong>Ctrl+点击</strong>选不连续",
        "<strong>版式</strong>：幻灯片的预定义布局（标题幻灯片、标题和内容、两栏内容、空白等）",
        "修改版式：开始→版式（更换当前幻灯片版式）",
        "<strong>占位符</strong>：幻灯片中预留的内容区域（标题占位符、文本占位符、图片占位符等）",
        "⚠️ 占位符是版式的一部分，删除后可以通过重置版式恢复"
      ]},
      { section: "⭐⭐ 母版（⭐必考重点！）", items: [
        "母版的作用：统一控制整个演示文稿的<strong>外观和布局</strong>",
        "设置路径：视图→幻灯片母版",
        "<strong>三种母版</strong>（必须区分！）：",
        "<strong>幻灯片母版</strong>：控制<strong>幻灯片</strong>的外观（最常用）",
        "<strong>讲义母版</strong>：控制<strong>打印讲义</strong>的外观",
        "<strong>备注母版</strong>：控制<strong>备注页</strong>的外观",
        "💡 母版层次：<strong>主母版</strong>（最上面的大幻灯片）控制所有版式；各<strong>版式母版</strong>控制各自的布局",
        "修改主母版 → 影响<strong>所有</strong>幻灯片",
        "修改某个版式母版 → 只影响使用<strong>该版式</strong>的幻灯片",
        "⚠️ 如果只想修改一张幻灯片的外观，直接修改幻灯片即可，不用改母版",
        "<strong>主题</strong>：一组统一的颜色、字体、效果方案",
        "设计→主题（预设主题可选）",
        "主题包含：主题颜色、主题字体、主题效果",
        "<strong>背景设置</strong>：设计→背景样式（纯色填充/渐变填充/图片填充/纹理填充）",
        "⚠️ 背景设置中勾选'隐藏背景图形'可隐藏母版中的装饰元素"
      ]},
      { section: "⭐⭐ 动画效果（必考！动画 vs 切换的区别）", items: [
        "⚠️ 首先要区分两个概念（常考判断题/选择题）：",
        "<strong>动画效果</strong>：针对<strong>幻灯片内单个对象</strong>（文字、图片、形状等）的动画",
        "<strong>切换效果</strong>：针对<strong>幻灯片之间</strong>的过渡效果",
        "<strong>动画类型</strong>（四种）：",
        "<strong>进入</strong>：对象出现在幻灯片上（如淡出、飞入、浮入）",
        "<strong>强调</strong>：对象已在幻灯片上，进行强调（如放大/缩小、脉冲、变色）",
        "<strong>退出</strong>：对象从幻灯片上消失",
        "<strong>动作路径</strong>：对象沿指定路径移动",
        "<strong>动画触发方式</strong>（三种）：",
        "<strong>单击时</strong>：鼠标单击后播放（默认）",
        "<strong>与上一动画同时</strong>：和前一个动画同时播放",
        "<strong>上一动画之后</strong>：前一个动画播放完后自动播放",
        "动画窗格：动画→动画窗格（查看/调整所有动画的顺序和设置）",
        "⚠️ 一个对象可以添加<strong>多个</strong>动画效果（按顺序播放）",
        "💡 删除动画：选中对象→动画→选'无'"
      ]},
      { section: "⭐ 切换效果（幻灯片之间）", items: [
        "设置路径：切换→选择切换效果",
        "常见切换效果：无、淡出、推入、擦除、分割、溶解、轮辐、随机线条等",
        "切换选项：",
        "<strong>持续时间</strong>：切换效果的播放速度（时间越长越慢）",
        "<strong>声音</strong>：可为切换效果添加音效",
        "<strong>换片方式</strong>：单击鼠标时 / 设置自动换片时间",
        "⚠️ 如果设置了'自动换片时间'且取消勾选'单击鼠标时'，则无法手动翻页",
        "⚠️ '全部应用'：将当前切换效果应用到<strong>所有</strong>幻灯片"
      ]},
      { section: "⭐⭐ 放映设置（必考！快捷键和功能）", items: [
        "<strong>从头放映</strong>：<strong>F5</strong>",
        "<strong>从当前幻灯片放映</strong>：<strong>Shift+F5</strong>",
        "<strong>结束放映</strong>：<strong>Esc</strong>键",
        "放映中操作（⭐快捷键常考）：",
        "下一张：<strong>Enter/空格/→/↓/PageDown/N</strong>",
        "上一张：<strong>BackSpace/←/↑/PageUp/P</strong>",
        "跳转到指定幻灯片：输入<strong>幻灯片编号+Enter</strong>",
        "黑屏：<strong>B</strong>键（再按恢复）/ 白屏：<strong>W</strong>键",
        "屏幕画笔：<strong>Ctrl+P</strong>（画笔），<strong>Ctrl+E</strong>（橡皮擦）",
        "激光笔：<strong>Ctrl+L</strong>",
        "⚠️ B=Black(黑)、W=White(白)、P=Pen(画笔)、L=Laser(激光)"
      ]},
      { section: "⭐ 放映类型（选择题常考）", items: [
        "三种放映类型（设置→幻灯片放映→设置幻灯片放映）：",
        "<strong>演讲者放映</strong>（默认）：全屏显示，演讲者控制，可包含动画和切换",
        "<strong>观众自行浏览</strong>：窗口化显示，观众自行操作，有滚动条",
        "<strong>在展台浏览</strong>：全屏自动循环播放，<strong>不能手动翻页</strong>（适合展览/无人值守）",
        "⚠️ '在展台浏览'模式下，除了超链接和动作按钮外，<strong>不能进行任何其他操作</strong>",
        "<strong>排练计时</strong>：幻灯片放映→排练计时（记录每张幻灯片的放映时间）",
        "排练计时后，可选择'使用计时'自动放映",
        "<strong>隐藏幻灯片</strong>：右键→隐藏幻灯片（放映时跳过该幻灯片，编辑时可见）",
        "⚠️ 隐藏的幻灯片只是放映时不显示，编辑视图中仍然可以看到"
      ]},
      { section: "⭐ 超链接与动作按钮", items: [
        "<strong>超链接</strong>：插入→超链接（可链接到网页/其他文件/其他幻灯片/电子邮件）",
        "设置方法：选中对象→插入→超链接→选择目标",
        "⚠️ 超链接可以在放映时<strong>点击跳转</strong>（实现非线性放映）",
        "<strong>动作按钮</strong>：插入→形状→动作按钮（预设的超链接按钮）",
        "动作设置：插入→动作（可设置鼠标单击/鼠标悬停时的动作）",
        "动作类型：超链接到、运行程序、播放声音等",
        "💡 超链接和动作按钮在'在展台浏览'模式下仍然有效"
      ]},
      { section: "💡 其他实用功能", items: [
        "<strong>打包成CD</strong>：文件→保存并发送→将演示文稿打包成CD",
        "作用：将PPT和相关文件打包，可在没有安装PPT的电脑上播放",
        "<strong>演示文稿讲义</strong>：文件→打印→讲义（每页1/2/3/4/6/9张幻灯片）",
        "⚠️ 每页打印3张幻灯片时，右侧留有<strong>备注行</strong>（方便观众记笔记）",
        "<strong>自定义放映</strong>：幻灯片放映→自定义幻灯片放映（从演示文稿中选择部分幻灯片组成子放映）",
        "<strong>录制旁白</strong>：幻灯片放映→录制幻灯片放映（录制讲解声音）",
        "⚠️ PPT可以导出为视频：文件→保存并发送→创建视频"
      ]}
    ]
  },
  {
    id: 8, title: "计算机网络基础", icon: "🌐", desc: "网络概念、协议、IP地址",
    points: [
      { section: "网络基本概念", items: [
        "计算机网络：通过<strong>通信线路和设备</strong>将多台计算机互联，按<strong>网络协议</strong>实现<strong>资源共享</strong>和<strong>数据通信</strong>",
        "网络最基本功能：<strong>资源共享</strong>（硬件/软件/数据共享）",
        "网络功能：资源共享、数据通信、分布式处理",
        "网络组成：<strong>计算机、通信设备、传输介质、网络协议、网络软件</strong>",
        "按覆盖范围分类：<strong>局域网（LAN）</strong>、<strong>城域网（MAN）</strong>、<strong>广域网（WAN）</strong>",
        "Internet是最大的<strong>广域网</strong>",
        "按拓扑结构分类：<strong>星型</strong>（最常用）、<strong>总线型</strong>、<strong>环型</strong>、树型、网状型",
        "按传输方式：<strong>有线网络</strong>（双绞线、光纤）、<strong>无线网络</strong>（WiFi、蓝牙）"
      ]},
      { section: "网络体系结构", items: [
        "<strong>OSI七层模型</strong>（从下到上）：<strong>物理层、数据链路层、网络层、传输层、会话层、表示层、应用层</strong>",
        "记忆口诀：<strong>物数网传会表应</strong>",
        "<strong>TCP/IP四层模型</strong>：<strong>网络接口层、网络层（网际层）、传输层、应用层</strong>",
        "<strong>TCP/IP</strong>是Internet的基础协议",
        "物理层：传输<strong>比特流</strong>（0和1的物理信号）",
        "数据链路层：以<strong>帧</strong>为单位传输数据，如以太网协议",
        "网络层：负责<strong>路由选择</strong>，核心协议<strong>IP</strong>",
        "传输层：提供端到端通信，核心协议<strong>TCP和UDP</strong>",
        "应用层：直接为用户服务，如HTTP、FTP、DNS"
      ]},
      { section: "常见网络协议", items: [
        "<strong>TCP</strong>：传输控制协议，<strong>可靠</strong>传输，面向连接，三次握手",
        "<strong>UDP</strong>：用户数据报协议，<strong>不可靠</strong>但速度快，无连接",
        "<strong>IP</strong>：网际协议，网络层核心协议，负责寻址和路由",
        "<strong>HTTP</strong>：超文本传输协议，端口<strong>80</strong>，用于网页浏览",
        "<strong>HTTPS</strong>：安全超文本传输协议，端口<strong>443</strong>，加密传输",
        "<strong>FTP</strong>：文件传输协议，端口<strong>21</strong>（控制）/ <strong>20</strong>（数据）",
        "<strong>DNS</strong>：域名系统，端口<strong>53</strong>，将域名解析为IP地址",
        "<strong>DHCP</strong>：动态主机配置协议，自动分配IP地址",
        "<strong>SMTP</strong>：简单邮件传输协议，端口<strong>25</strong>，发送邮件",
        "<strong>POP3</strong>：邮局协议，端口<strong>110</strong>，接收邮件",
        "<strong>ARP</strong>：地址解析协议，IP地址→MAC地址"
      ]},
      { section: "IP地址", items: [
        "<strong>IPv4</strong>：32位，用<strong>点分十进制</strong>表示（如192.168.1.1）",
        "IP地址 = <strong>网络号 + 主机号</strong>",
        "IP地址分类：",
        "<strong>A类</strong>：1.0.0.0~126.255.255.255（第1字节1~126），大型网络",
        "<strong>B类</strong>：128.0.0.0~191.255.255.255（第1字节128~191），中型网络",
        "<strong>C类</strong>：192.0.0.0~223.255.255.255（第1字节192~223），小型网络",
        "特殊IP：<strong>127.0.0.1</strong>为本机回环地址（localhost）",
        "<strong>子网掩码</strong>：用于区分IP地址中的网络号和主机号",
        "A类默认子网掩码：<strong>255.0.0.0</strong>",
        "B类默认子网掩码：<strong>255.255.0.0</strong>",
        "C类默认子网掩码：<strong>255.255.255.0</strong>",
        "<strong>IPv6</strong>：128位，解决IPv4地址不足问题，用冒号分隔的8组十六进制表示"
      ]},
      { section: "域名系统（DNS）", items: [
        "域名：便于记忆的<strong>IP地址别名</strong>",
        "域名结构（从右到左）：<strong>顶级域名.二级域名.主机名</strong>",
        "如 www.tsinghua.edu.cn → cn（中国）.edu（教育）.tsinghua（清华）.www（主机）",
        "常见顶级域名：<strong>.com</strong>（商业）、<strong>.edu</strong>（教育）、<strong>.gov</strong>（政府）、<strong>.org</strong>（非盈利组织）、<strong>.net</strong>（网络服务）、<strong>.cn</strong>（中国）、<strong>.us</strong>（美国）",
        "DNS的作用：<strong>域名解析</strong>（域名→IP地址）",
        "URL（统一资源定位符）格式：<strong>协议://域名或IP/路径/文件名</strong>",
        "如 http://www.example.com/index.html"
      ]},
      { section: "网络设备", items: [
        "<strong>网卡（NIC）</strong>：计算机连接网络的接口设备，每个网卡有唯一的<strong>MAC地址</strong>（物理地址，48位）",
        "<strong>调制解调器（Modem）</strong>：数字信号↔模拟信号转换（电话线拨号上网）",
        "<strong>集线器（Hub）</strong>：物理层设备，广播方式转发数据（已淘汰）",
        "<strong>交换机（Switch）</strong>：数据链路层设备，根据MAC地址转发数据",
        "<strong>路由器（Router）</strong>：网络层设备，根据IP地址转发数据，连接不同网络",
        "<strong>网关（Gateway）</strong>：不同协议网络之间的转换器",
        "<strong>防火墙</strong>：安全设备，控制网络间数据流通"
      ]},
      { section: "传输介质", items: [
        "<strong>双绞线</strong>：最常用的局域网传输介质，RJ-45接口",
        "<strong>光纤</strong>：传输速度最快，抗干扰强，分为单模和多模",
        "<strong>同轴电缆</strong>：有线电视使用",
        "无线传输：<strong>WiFi（IEEE 802.11）</strong>、蓝牙、红外",
        "WiFi标准：<strong>802.11a/b/g/n/ac/ax</strong>"
      ]}
    ]
  },
  {
    id: 9, title: "数据库基础", icon: "🗄️", desc: "数据模型、关系数据库、SQL",
    points: [
      { section: "数据库基本概念", items: [
        "<strong>数据库（DB）</strong>：长期存储在计算机内的、有组织的、可共享的数据集合",
        "<strong>数据库管理系统（DBMS）</strong>：管理数据库的系统软件",
        "<strong>数据库系统（DBS）</strong>= DB + DBMS + 应用程序 + DBA + 用户",
        "常见DBMS：<strong>MySQL、Oracle、SQL Server、Access、SQLite</strong>",
        "Access是<strong>微软</strong>的桌面型关系数据库",
        "数据管理三个阶段：<strong>人工管理→文件管理→数据库管理</strong>",
        "数据库管理阶段特点：<strong>数据结构化、共享性高、冗余度低、独立性强</strong>"
      ]},
      { section: "数据模型", items: [
        "<strong>层次模型</strong>：树形结构，有且仅有一个根节点，节点间一对多关系",
        "<strong>网状模型</strong>：图形结构，允许多个父节点",
        "<strong>关系模型</strong>：用<strong>二维表</strong>表示数据，⭐最重要、最常用",
        "关系模型术语：",
        "<strong>关系（Relation）</strong>：一张二维表",
        "<strong>元组（Tuple）</strong>：表中的一行（一条记录）",
        "<strong>属性（Attribute）</strong>：表中的一列（一个字段）",
        "<strong>域（Domain）</strong>：属性的取值范围",
        "<strong>主键（Primary Key）</strong>：唯一标识一条记录的属性或属性组合",
        "<strong>外键（Foreign Key）</strong>：建立表与表之间联系的属性"
      ]},
      { section: "关系运算", items: [
        "<strong>选择（σ）</strong>：从表中选出满足条件的<strong>行</strong>（水平方向）",
        "<strong>投影（π）</strong>：从表中选出指定的<strong>列</strong>（垂直方向）",
        "<strong>连接（⋈）</strong>：将两个表按条件合并",
        "选择→筛选行；投影→筛选列",
        "记忆：<strong>选行投列</strong>"
      ]},
      { section: "关系完整性", items: [
        "<strong>实体完整性</strong>：主键不能为空（NULL），主键值不能重复",
        "<strong>参照完整性</strong>：外键的值必须在被引用表中存在（或为空）",
        "<strong>用户自定义完整性</strong>：用户定义的约束条件（如年龄>0）"
      ]},
      { section: "E-R图", items: [
        "<strong>E-R图</strong>（实体-联系图）：描述现实世界概念模型的图形工具",
        "<strong>实体</strong>：用<strong>矩形</strong>表示（如学生、课程）",
        "<strong>属性</strong>：用<strong>椭圆形</strong>表示（如学号、姓名）",
        "<strong>联系</strong>：用<strong>菱形</strong>表示（如选课）",
        "联系类型：<strong>一对一（1:1）</strong>、<strong>一对多（1:N）</strong>、<strong>多对多（M:N）</strong>",
        "例：一个班级有多个学生（1:N），一个学生可选多门课（M:N）"
      ]},
      { section: "SQL语言基础", items: [
        "SQL = <strong>Structured Query Language</strong>（结构化查询语言）",
        "SQL分类：",
        "<strong>DDL</strong>（数据定义语言）：CREATE、DROP、ALTER",
        "<strong>DML</strong>（数据操作语言）：INSERT、DELETE、UPDATE",
        "<strong>DQL</strong>（数据查询语言）：<strong>SELECT</strong>（⭐最重要）",
        "<strong>DCL</strong>（数据控制语言）：GRANT、REVOKE",
        "SELECT 列名 FROM 表名 WHERE 条件 ORDER BY 列名 ASC/DESC",
        "INSERT INTO 表名 VALUES (值1, 值2, ...)",
        "UPDATE 表名 SET 列名=新值 WHERE 条件",
        "DELETE FROM 表名 WHERE 条件",
        "WHERE条件中常用：=、>、<、>=、<=、<>（不等于）、BETWEEN、IN、LIKE",
        "<strong>LIKE</strong>配合通配符：%代表任意多个字符，_代表一个字符"
      ]}
    ]
  },
  {
    id: 10, title: "信息安全与病毒防治", icon: "🔒", desc: "安全特征、病毒、加密、防火墙",
    points: [
      { section: "信息安全基本概念", items: [
        "信息安全五要素（CIA+）：<strong>机密性、完整性、可用性、可控性、不可否认性</strong>",
        "<strong>机密性</strong>：确保信息不被未授权的人获取",
        "<strong>完整性</strong>：确保信息不被非法篡改",
        "<strong>可用性</strong>：确保合法用户能正常使用信息和资源",
        "<strong>可控性</strong>：对信息传播可控制",
        "<strong>不可否认性</strong>：信息发送方不能否认已发送的信息"
      ]},
      { section: "计算机病毒", items: [
        "计算机病毒：编制或在程序中插入的<strong>能自我复制</strong>的一组计算机指令或程序代码",
        "病毒特点：<strong>传染性、隐蔽性、潜伏性、破坏性、可触发性</strong>",
        "病毒最基本的特征：<strong>传染性</strong>",
        "病毒分类：",
        "按寄生方式：<strong>引导型、文件型、混合型</strong>",
        "按破坏程度：<strong>良性病毒、恶性病毒</strong>",
        "<strong>蠕虫病毒</strong>：通过网络自动传播，不需要宿主文件（如熊猫烧香）",
        "<strong>木马</strong>：伪装成正常程序，窃取信息，不自我复制",
        "<strong>宏病毒</strong>：感染Office文档（Word、Excel），用VBA宏语言编写",
        "CIH病毒：破坏硬盘数据和BIOS",
        "病毒传播途径：<strong>网络、移动存储设备（U盘）、电子邮件</strong>"
      ]},
      { section: "加密技术", items: [
        "<strong>对称加密</strong>（单密钥加密）：加密和解密使用<strong>相同密钥</strong>",
        "代表算法：<strong>DES</strong>（56位密钥）、<strong>AES</strong>（128/192/256位）",
        "优点：速度快；缺点：密钥分发困难",
        "<strong>非对称加密</strong>（公钥加密）：使用<strong>公钥加密、私钥解密</strong>",
        "代表算法：<strong>RSA</strong>",
        "公钥公开，私钥保密",
        "优点：解决密钥分发问题；缺点：速度慢",
        "实际应用：对称加密传数据 + 非对称加密传密钥（混合加密）"
      ]},
      { section: "数字签名与认证", items: [
        "<strong>数字签名</strong>：用发送方的<strong>私钥</strong>签名，接收方用发送方的<strong>公钥</strong>验证",
        "数字签名作用：<strong>验证身份</strong>（认证）+ <strong>防止否认</strong>（不可否认性）+ <strong>验证完整性</strong>",
        "<strong>数字证书</strong>：由<strong>CA（证书授权机构）</strong>签发，包含公钥和身份信息",
        "数字证书作用：证明公钥属于某个用户/组织"
      ]},
      { section: "防火墙技术", items: [
        "防火墙：隔离内部网络与外部网络的<strong>安全屏障</strong>",
        "防火墙功能：控制内外网之间的数据流通，过滤不安全数据",
        "防火墙类型：<strong>包过滤防火墙、应用代理防火墙、状态检测防火墙</strong>",
        "防火墙<strong>不能</strong>防止：内部攻击、不经过防火墙的攻击、病毒传播",
        "防火墙只能防范<strong>已知</strong>的、<strong>可通过规则定义</strong>的威胁"
      ]},
      { section: "信息安全防范", items: [
        "安装<strong>杀毒软件</strong>并定期更新病毒库",
        "定期<strong>备份</strong>重要数据",
        "不随意打开来历不明的邮件和链接",
        "使用<strong>强密码</strong>（包含大小写字母、数字、特殊字符，8位以上）",
        "及时安装系统<strong>安全补丁</strong>",
        "不在公共WiFi下进行敏感操作（网银等）",
        "我国信息系统安全等级保护分<strong>五级</strong>（一级最低，五级最高）"
      ]}
    ]
  },
  {
    id: 11, title: "多媒体技术基础", icon: "🎬", desc: "媒体类型、数字化、数据压缩",
    points: [
      { section: "多媒体基本概念", items: [
        "媒体分类：<strong>感觉媒体、表示媒体、显示媒体、存储媒体、传输媒体</strong>",
        "多媒体：融合两种或两种以上<strong>媒体</strong>的信息表现形式",
        "多媒体类型：<strong>文本、图形/图像、音频、视频、动画</strong>",
        "多媒体技术特征：<strong>集成性、交互性、多样性、实时性</strong>",
        "多媒体技术最突出的特征：<strong>交互性</strong>"
      ]},
      { section: "图像与图形", items: [
        "<strong>位图（点阵图）</strong>：由像素点组成，放大后失真（模糊/锯齿）",
        "位图格式：<strong>BMP</strong>（无压缩）、<strong>JPEG/JPG</strong>（有损压缩，照片常用）、<strong>PNG</strong>（无损压缩，支持透明）、<strong>GIF</strong>（无损压缩，支持动画，最多256色）",
        "<strong>矢量图</strong>：用数学公式描述，放大后<strong>不失真</strong>",
        "矢量图格式：<strong>SVG、WMF、AI、CDR</strong>",
        "位图与矢量图区别：位图适合照片，矢量图适合Logo/图标",
        "图像分辨率：单位长度上的像素数，单位<strong>ppi</strong>（像素/英寸）或<strong>dpi</strong>（点/英寸）",
        "颜色深度（位深度）：表示每个像素用多少位表示颜色",
        "24位真彩色 = R(8位) + G(8位) + B(8位)，可表示<strong>2^24 ≈ 1677万</strong>种颜色",
        "图像文件大小计算：宽×高×颜色深度/8（字节）"
      ]},
      { section: "音频", items: [
        "声音数字化过程：<strong>采样→量化→编码</strong>",
        "<strong>采样</strong>：按固定时间间隔对模拟信号取值",
        "<strong>采样定理</strong>（奈奎斯特定理）：采样频率 ≥ <strong>2倍</strong>最高信号频率",
        "人耳听觉范围：20Hz~20000Hz",
        "CD音质采样率：<strong>44100Hz</strong>",
        "量化：将采样值用二进制数表示",
        "量化位数越高，音质越好，数据量越大",
        "音频格式：<strong>WAV</strong>（无压缩，音质好）、<strong>MP3</strong>（有损压缩）、<strong>WMA</strong>、<strong>FLAC</strong>（无损压缩）、<strong>MIDI</strong>（电子乐器数字接口）",
        "音频文件大小 = 采样频率 × 量化位数 × 声道数 × 时间/8（字节）"
      ]},
      { section: "视频与动画", items: [
        "视频：连续的图像帧 + 音频",
        "帧率：每秒播放的画面数，单位<strong>fps</strong>（帧/秒），电影24fps，视频30/60fps",
        "视频格式：<strong>AVI、MP4、WMV、FLV、MKV、MOV</strong>",
        "动画格式：<strong>GIF</strong>（简单动画）、<strong>SWF/Flash</strong>（已淘汰）",
        "数据压缩分类：<strong>无损压缩</strong>（可完全还原，如ZIP、PNG、FLAC）和<strong>有损压缩</strong>（不可完全还原，如JPEG、MP3、MP4）"
      ]},
      { section: "数据压缩标准", items: [
        "<strong>JPEG</strong>：静态图像压缩标准（有损）",
        "<strong>MPEG</strong>：运动图像压缩标准",
        "MPEG-1：VCD质量 / MPEG-2：DVD质量 / MPEG-4：网络视频（H.264/H.265）",
        "<strong>MP3</strong> = MPEG-1 Audio Layer 3"
      ]}
    ]
  },
  {
    id: 12, title: "信息与信息技术", icon: "ℹ️", desc: "信息特征、信息技术发展",
    points: [
      { section: "信息的基本概念", items: [
        "<strong>信息</strong>：自然界、人类社会和思维活动中普遍存在的一切物质和事物的属性",
        "<strong>数据</strong>：存储在某种媒体上可以加以鉴别的符号（信息的载体）",
        "信息与数据的关系：数据是信息的<strong>载体</strong>，信息是数据的<strong>内涵</strong>",
        "信息的基本特征：<strong>传递性、共享性、依附性、可处理性、价值相对性、时效性、真伪性</strong>",
        "<strong>共享性</strong>：信息可以被多人共享而不减少（信息交换后每人都有）",
        "<strong>时效性</strong>：信息随时间变化可能失去价值（如天气预报、股票信息）",
        "<strong>依附性</strong>：信息必须依附于载体而存在",
        "<strong>可处理性</strong>：信息可以加工、处理、转换"
      ]},
      { section: "信息技术", items: [
        "<strong>信息技术（IT）</strong>：获取、加工、存储、传输信息的技术",
        "信息技术包括：<strong>计算机技术</strong>（核心）、<strong>通信技术</strong>、<strong>微电子技术</strong>、<strong>传感技术</strong>",
        "信息技术的发展历程：",
        "第一次：语言的使用",
        "第二次：文字的创造",
        "第三次：造纸术和印刷术的发明",
        "第四次：电报、电话、广播、电视的发明",
        "第五次：<strong>电子计算机和现代通信技术</strong>的应用（当前时代）"
      ]}
    ]
  },
  {
    id: 13, title: "新一代信息技术", icon: "🚀", desc: "云计算、物联网、大数据、AI",
    points: [
      { section: "云计算", items: [
        "<strong>云计算</strong>：通过互联网按需提供计算资源（服务器、存储、数据库、网络、软件等）",
        "云计算特点：<strong>按需服务、资源池化、高可扩展性、服务可计量</strong>",
        "云服务模式：",
        "<strong>IaaS</strong>（基础设施即服务）：提供虚拟机、存储等基础设施",
        "<strong>PaaS</strong>（平台即服务）：提供开发平台和运行环境",
        "<strong>SaaS</strong>（软件即服务）：提供在线软件服务（如在线Office）",
        "云部署模式：<strong>公有云、私有云、混合云</strong>",
        "代表产品：阿里云、腾讯云、AWS、Azure"
      ]},
      { section: "物联网", items: [
        "<strong>物联网（IoT）</strong>：将物体通过传感器、网络连接到互联网，实现智能识别和管理",
        "物联网三层架构：<strong>感知层、网络层、应用层</strong>",
        "关键技术：<strong>RFID</strong>（射频识别）、传感器、嵌入式系统、M2M",
        "<strong>RFID</strong>：利用射频信号自动识别目标对象，无需接触（如ETC、门禁卡）",
        "物联网应用：智能家居、智慧城市、智能交通、智能医疗"
      ]},
      { section: "大数据", items: [
        "<strong>大数据</strong>：海量、高增长率、多样化的信息资产",
        "大数据特征（4V）：<strong>Volume</strong>（大量）、<strong>Velocity</strong>（高速）、<strong>Variety</strong>（多样）、<strong>Value</strong>（价值密度低）",
        "大数据处理技术：<strong>Hadoop、Spark</strong>",
        "大数据应用：精准营销、个性化推荐、数据分析、预测决策"
      ]},
      { section: "人工智能", items: [
        "<strong>人工智能（AI）</strong>：让计算机模拟人类智能行为的技术",
        "AI研究领域：<strong>机器学习、深度学习、自然语言处理、计算机视觉、专家系统、机器人</strong>",
        "AI应用：语音识别（如Siri）、图像识别、自动驾驶、智能翻译、智能推荐",
        "<strong>图灵测试</strong>：判断机器是否具有智能的方法"
      ]}
    ]
  },
  {
    id: 14, title: "算法与程序设计", icon: "🧩", desc: "算法特征、流程图、三大结构、结构化设计、排序查找",
    points: [
      { section: "算法的基本概念", items: [
        "<strong>算法</strong>：为解决某一问题而采取的确定的、有限的步骤（即解题的方法和步骤）",
        "算法特征（5个）：<strong>有穷性、确定性、可行性、输入、输出</strong>",
        "<strong>有穷性</strong>：算法必须在执行有限步之后结束，不能无限循环",
        "<strong>确定性</strong>：每一步都有确切含义，不能有二义性",
        "<strong>可行性</strong>：每一步都能有效执行，且能在有限时间内完成",
        "一个算法可以有0个或多个输入，但<strong>至少有1个输出</strong>（没有输出的算法无意义）",
        "著名公式：<strong>程序 = 数据结构 + 算法</strong>（N.沃思提出）；算法 + 语言 = 程序"
      ]},
      { section: "算法的描述与流程图", items: [
        "算法常用的描述方法：<strong>自然语言、流程图、N-S结构图（盒图）、伪代码、计算机语言</strong>",
        "流程图符号：<strong>起止框</strong>（圆角矩形）、<strong>处理框</strong>（矩形）、<strong>判断框</strong>（菱形）、<strong>输入/输出框</strong>（平行四边形）、<strong>流程线</strong>（带箭头）、<strong>连接点</strong>（圆）",
        "<strong>判断框</strong>有1个入口、2个出口（“是/否”或“Y/N”），是分支结构的核心",
        "处理框（矩形）表示赋值、计算等操作，只有1个入口1个出口",
        "N-S图（盒图）取消了流程线，更不能随意转移，适合表示结构化程序"
      ]},
      { section: "程序设计语言与翻译", items: [
        "<strong>机器语言</strong>：由二进制指令构成，计算机能直接执行，执行效率最高，但可移植性差",
        "<strong>汇编语言</strong>：用助记符表示指令，需经<strong>汇编程序</strong>翻译成机器语言",
        "<strong>高级语言</strong>：接近自然语言和数学语言，需翻译后才能执行（如C、Python、Java）",
        "高级语言翻译方式：<strong>编译</strong>与<strong>解释</strong>",
        "<strong>编译方式</strong>：一次性把源程序翻译成目标程序，再连接成可执行程序，执行效率高",
        "<strong>解释方式</strong>：逐条翻译并执行，不生成目标程序，便于调试、执行较慢",
        "源程序 →（编译）→ 目标程序 →（连接）→ 可执行程序"
      ]},
      { section: "程序设计的三种基本结构", items: [
        "任何算法都可由<strong>顺序结构、选择结构、循环结构</strong>三种基本结构组合而成",
        "<strong>顺序结构</strong>：程序自上而下、逐条依次执行，是最简单的结构",
        "<strong>选择（分支）结构</strong>：根据条件成立与否选择执行不同分支，如 if…else，有单分支、双分支、多分支",
        "<strong>循环结构</strong>：重复执行某段程序，直到条件满足为止",
        "<strong>当型循环</strong>（while）：先判断条件，条件成立才执行循环体（先判断后执行）",
        "<strong>直到型循环</strong>（do…while）：先执行一次循环体，再判断条件（先执行后判断，至少执行一次）"
      ]},
      { section: "结构化程序设计", items: [
        "基本思想：<strong>自顶向下、逐步细化、模块化设计、结构化编码</strong>",
        "只用三种基本结构，限制或避免使用 goto 语句",
        "模块化要求每个模块<strong>单入口、单出口</strong>，便于阅读和维护",
        "程序设计一般步骤：<strong>分析问题 → 设计算法 → 编写程序 → 调试运行 → 维护</strong>",
        "结构化程序强调程序的可读性、可靠性和可维护性"
      ]},
      { section: "常见算法：排序与查找", items: [
        "<strong>冒泡排序</strong>：相邻两元素比较，大的（或小的）向后移动，n个数最多需 n−1 趟",
        "<strong>选择排序</strong>：每趟从待排序序列中选出最小（或最大）元素放到已排序序列末尾",
        "<strong>插入排序</strong>：把待排序元素逐个插入到已排序序列中的合适位置",
        "<strong>顺序（线性）查找</strong>：从一端逐个比较，对数据是否有序无要求",
        "<strong>二分（折半）查找</strong>：要求数据<strong>有序</strong>，每次与中间元素比较，查找范围减半，效率高",
        "排序、查找、迭代、递归等都是常见的基本算法思想"
      ]}
    ]
  }
];
