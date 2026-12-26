# 福建农林大学福州大学城校区三维沙盘

福州大学城校区的独立 WebGL 沙盘。可以浏览全校建筑，也可以切换到键盘飞行模式观察立面和场地。

[在线沙盘](https://zhouzhiguang-wq.github.io/FAFU-Campus-Sandbox/) · [双桥赏月](https://zhouzhiguang-wq.github.io/FAFU-Campus-Sandbox/?view=moon) · [从鹿鸣苑 2 号楼九楼看南侧长楼](https://zhouzhiguang-wq.github.io/FAFU-Campus-Sandbox/?view=luming-south)

[微信分享图文 · 今晚，飞去双桥看月亮](https://zhouzhiguang-wq.github.io/FAFU-Campus-Sandbox/share/) 可直接进入沙盘、双桥夜景或鹿鸣苑九楼视角。分享页使用沙盘截图，打开图文时无需下载三维模型。页面与配图在 `share/`，二维码直达沙盘首页。

## 网页端性能和发布

当前 `gh-pages` 包含校园漫游、驾车和 VR。此分支的 `npm run build` 仍生成较早的独立浏览器版本，不能直接覆盖线上站点。下文的自动加载模式和完整模型大小针对该独立版本。线上入口保留手动选择。

- 移动镜头时暂时隐藏地名、简化反射并限制渲染像素。连续慢帧会进一步降低分辨率，停稳约半秒后恢复静止画质和地名。桌面端移动时延后高清分块处理，避免和交互争用主线程。
- 普通浏览时，桌面移动时的像素上限依次为 144 万、92.16 万、57.6 万，静止时为 320 万。触屏或窄窗口对应 96 万、64 万、40 万和 180 万。浏览器像素比上限为 1.5。VR 使用原有渲染路径。
- 首页保留校园导航、室内演示和多人入口。移动时按相机所在网格复用细节筛选结果，步行 3 米一格，驾车 6 米一格。替换高清分块、切换昼夜、上下车或画质变化时重算。道路材质和角色跳过这项筛选。连续两次超过 500 毫秒的前台移动帧会触发降档，切换标签页后清空计数。
- 步行速度为 2.6 米/秒，跑步为 6.2 米/秒。按住 Shift 可从任一档进入 8.6 米/秒的冲刺。屏幕上的速度按钮按跑步、冲刺、走路依次切换。水中仍按水深减速。
- 行走时根据坡道、铺装和路缘表面调整脚底高度。围栏、部分墙面、立柱与树木参与碰撞。移动检测间隔最多 11 厘米。仍有未分类的装饰物和精细模型，不能保证所有表面都与碰撞边界完全一致。
- 重建本次主页时，从 `gh-pages` 提交 `7317bdbfe643f0236fc73df58832baaa3a9d37e4` 的干净工作副本运行 `node campus-map-src/phase-one/build-walk-update.mjs <副本目录>`。用 `node campus-map-src/phase-one/check-movement.cjs <副本目录>` 解码总览模型并检查移动、碰撞和渲染策略。发布时只同步入口、主程序、六个程序分块、导航和多人资源及室内演示页。主样式表及独立 `life.html` 预览保留线上现有版本。
- 下面的独立版构建、第一阶段和多人版构建说明用于复现各自版本。

## 独立版本的画质和加载

电脑打开沙盘时，默认一次加载[全校高清模型](https://zhouzhiguang-wq.github.io/FAFU-Campus-Sandbox/?quality=full)（下载约 94.5 MiB，解压约 274 MiB）。加载完成后，切换地点、缩放和飞行都无需再下载场景分块。离线单文件版也始终使用完整模型。

手机和平板默认使用[自动高清](https://zhouzhiguang-wq.github.io/FAFU-Campus-Sandbox/?quality=auto)，先下载约 1.19 MiB 的三维总览。拉近或选中地点后，优先载入对应楼栋，再补充周边细节。远处仍使用总览。网络中断时可在画质菜单里重试。

可在左上角的画质菜单手动切换。打开带有 `?quality=full` 或 `?quality=auto` 的链接时，以链接指定的模式为准。自动高清使用的分块在构建时逐字节核对顶点属性和索引，贴图沿用原文件。

在微信中打开时，画面准备好后再点「校园目录」。如果加载超过 8 秒没有进展，可以继续等待、重试或先看[校园平面图](https://zhouzhiguang-wq.github.io/FAFU-Campus-Sandbox/plan.html)。若提示三维显示无法启动，可从微信右上角菜单选择在系统浏览器中打开。

## 白天街景与实拍细节

- [仁德楼西面](https://zhouzhiguang-wq.github.io/FAFU-Campus-Sandbox/?place=P03&angle=exitView)可看绿篱和铁树。[近看窗格](https://zhouzhiguang-wq.github.io/FAFU-Campus-Sandbox/?place=P03&angle=streetView)时移动镜头，可观察玻璃的色调和天空、树影与楼群的倒影。
- [弘毅文体馆西路](https://zhouzhiguang-wq.github.io/FAFU-Campus-Sandbox/?place=P06&angle=southView)可看道路左侧的绿化带、校庆灯旗、场名、消防标线和排水口。[近看花池](https://zhouzhiguang-wq.github.io/FAFU-Campus-Sandbox/?place=P06&angle=laneView)可看高矮两株树、斜撑、灌木和消防栓。[进入西廊](https://zhouzhiguang-wq.github.io/FAFU-Campus-Sandbox/?place=P06&angle=courtyardView)可看格栅顶和石凳。
- [从南岸看青云桥](https://zhouzhiguang-wq.github.io/FAFU-Campus-Sandbox/?place=B03&angle=southView)可看主拱和两侧的四个小孔。[从桥上看子衿餐厅](https://zhouzhiguang-wq.github.io/FAFU-Campus-Sandbox/?place=B03&angle=exitView)可看到临水木栈台。[从凌云桥看鹤鸣苑](https://zhouzhiguang-wq.github.io/FAFU-Campus-Sandbox/?place=R01&angle=reverseView)可对照河岸和楼翼。
- 博文图书馆台阶上，南侧为[江一真像](https://zhouzhiguang-wq.github.io/FAFU-Campus-Sandbox/?place=P01&angle=approachView)，北侧为[林景润像](https://zhouzhiguang-wq.github.io/FAFU-Campus-Sandbox/?place=P01&angle=panoramaView)。[南侧停车区](https://zhouzhiguang-wq.github.io/FAFU-Campus-Sandbox/?place=P01&angle=laneView)在车库入口外。
- [梧桐餐厅](https://zhouzhiguang-wq.github.io/FAFU-Campus-Sandbox/?place=P05&angle=streetView)可看第四食堂与人工智能学院门牌。[敏学园②六楼](https://zhouzhiguang-wq.github.io/FAFU-Campus-Sandbox/?place=T02&angle=reverseView)可以望向③号楼。
- 在[敏学园④东侧回车道](https://zhouzhiguang-wq.github.io/FAFU-Campus-Sandbox/?place=T04&angle=porchView)看门廊和小池，转身可看[⑤号楼入口和消防标线](https://zhouzhiguang-wq.github.io/FAFU-Campus-Sandbox/?place=T04&angle=vergeView)。[沿棕榈树向南](https://zhouzhiguang-wq.github.io/FAFU-Campus-Sandbox/?place=T04&angle=laneView)可以走到天演路。小池和南侧水道之间隔着草坡和支路。

网页和离线版都在加载时应用 `campus-map-src/survey-*.mjs` 中的建模与材质。白天模拟晴天下午的光照。建筑石材、墙砖和金属按材质区分表面起伏与反光。玻璃按窗格和观察角度模拟透光、反射与室内遮挡。近景中可见面积较大的一个玻璃立面会实时反射场景，其余窗格按校区建筑高度和植被分布估算倒影。树木、灯位、桥拱尺寸按照片和现有路网估算，远处仍有程序生成的植被。铭文只转录能辨认的部分。

调整建筑首层轮廓、柱廊或路边构件后，可运行 `node tools/build-occlusion.mjs` 重新生成墙脚和柱脚的环境遮蔽数据，再重新打包。

这些细节没有写入基础 GLB 或 Blender 工程。若将新增的敏学园②③楼间路 RD170、青云桥起拱、田径场灯杆移动或文体馆西路标线做进底模，需同步调整对应网页模块，以免重复绘制或移动。

## 操作

- 左键拖动旋转，右键拖动平移，滚轮缩放。
- 手机单指旋转，双指平移或缩放。进入「触屏飞行」后拖动画面转向，长按左下角方向键移动，长按右下角按钮升降。
- 在初始全校视角点击「夜景」可从双桥看月亮和星空。其他位置切换昼夜会保留镜头，点击右上角「赏月视角」可回到双桥。月亮和星空为艺术模拟。系统开启减少动态效果时，星光保持静止。
- 校园目录支持搜索和定位。点击地名可聚焦建筑，右下角可开关地名。切换校园平面与三维沙盘会保留两边共有的地点。「正北俯视」可用于核对平面布局。
- 搜索「敏学园5号楼」可从三楼或路面查看海国环路。搜索「孔子像」可从草坪看向青云桥，或转向敏学园。
- 搜索「鹿鸣苑 2 号楼」或「南侧长楼」可在九楼视角切换长楼正面和西侧路口。选中长楼还可以走到楼前步道。机位和尺寸按两张实拍的透视关系估算，背面及支路末端未获实拍确认。
- 点「键盘飞行」后，W、A、S、D 控制平面移动，↑、↓ 控制升降，Shift 加速，Esc 退出。
- 飞行时用鼠标转向。页面提示「左键拖动转向」时，按住左键拖动。

## 本地构建

需要 Node.js 22 或更新版本和支持 WebGL 2 的浏览器。

```sh
npm ci
npm run build
python -m http.server 8080 --directory dist
```

在浏览器打开 `http://127.0.0.1:8080/`。若需双击即可打开的单文件版，运行 `npm run build:offline`，成品在 `offline/旗山校区三维沙盘.html`。

## 源码和资源

- `campus-map-src/` 包含 Three.js 查看器、飞行控制、环境和人物表现、页面样式、构建脚本、总平面数据及 Blender 建模脚本。
- `assets/` 包含压缩后的 GLB、建筑目录和首屏预览。网页构建直接使用现有模型。
- `modeling/` 包含可编辑的 Blender 场景。场景对象和建筑目录用 `campusId` 对应。落在校区内的模型水平单位为米。部分立面、高度和地面细节为估算。
- `tools/` 包含本地高德 MCP 和平面配准工具。地图网页无需高德 Key。本地 MCP 通过 `AMAP_KEY` 环境变量或本地 `amap.key` 文件读取 Key。

## 修改校园道路

平面图和三维路面共用 `campus-map-src/campus-layout.json` 中的节点与路段。底图使用高德 17 级像素坐标。相交的路段应共用端点，影像无法确认的路段保留 `approx` 标记。

修改路网后，在装有 Shapely 2.1 或更高版本的 Python 环境中运行 `python campus-map-src/compile-roads.py 输出目录`。该脚本检查交点、楼体轮廓、球场和跨水路段，生成 `network.json` 和 `road-audit.json`。审查结果只反映模型内部的几何关系。

从已有的精修前场景和配套目录运行 Blender 脚本 `refine-library-dorms.py` 时，传入同一输出目录。`campus-roads.py` 会校验路网版本，合并路口、铺设路缘和标线，并给道路与已有桥面应用沥青材质。重新导出的模型和目录放入 `assets/` 后，再运行网页构建。只改平面数据并运行 npm 不会重建三维模型。

## 南门与景艺楼

[南门一带俯视](https://zhouzhiguang-wq.github.io/FAFU-Campus-Sandbox/?place=P12&angle=northView) · [快递服务中心](https://zhouzhiguang-wq.github.io/FAFU-Campus-Sandbox/?place=P12&angle=porchView) · [鹿鸣苑④](https://zhouzhiguang-wq.github.io/FAFU-Campus-Sandbox/?place=R06&angle=southView) · [景艺楼](https://zhouzhiguang-wq.github.io/FAFU-Campus-Sandbox/?place=R11&angle=southView)

`survey-south-line.mjs` 以南门为原点，沿鹿鸣苑④南面的校内道路定位驿站和南1门通道。平面图与三维场景共用这组基准。门楼和驿站在浏览器中生成，旧门楼随底模加载时移除。驿站后墙、通道外端、浮雕图案及树灯间距按可见影像估算。

## 单独更新景艺楼底模（原鹿鸣苑南侧长楼）

在 Windows 下使用 Blender 4.5、黑体字体和上文的 Python 环境。以下命令从已发布的工程重新生成长楼和配套视角，成品写入另一个目录。

```sh
python campus-map-src/compile-roads.py build-luming
blender -b modeling/qishan-campus.blend --python-exit-code 4 --python campus-map-src/luming-south.py -- assets/catalog.json build-luming
```

## 大学城校区西侧

[鹤鸣苑俯瞰](https://zhouzhiguang-wq.github.io/FAFU-Campus-Sandbox/?view=heming) · [梧桐餐厅](https://zhouzhiguang-wq.github.io/FAFU-Campus-Sandbox/?place=P05) · [篮排球场](https://zhouzhiguang-wq.github.io/FAFU-Campus-Sandbox/?place=L09) · [孔子像](https://zhouzhiguang-wq.github.io/FAFU-Campus-Sandbox/?place=L10)

两栋宿舍和餐厅的轮廓参考[承建方竣工航拍](https://4cd.cscec.com/xwzx/yxdt/202512/3923581.html)。梧桐餐厅与第四食堂的对应关系依据[学校走访报道](https://www.fafu.edu.cn/2026/0410/c128a95518/pagem.htm)。东广场、孔子像及体育区地名参考[校区迎新通告](https://www.fafu.edu.cn/qsxq/2026/0904/c555a98495/page.htm)。楼高、窗格、棚架、器材、树木和局部步道按影像估建。网页中的行道树由 `campus-landscape.mjs` 在加载模型时生成。

用已发布的场景更新该区域时，可在上面的 Blender 环境中执行以下命令。将新场景、模型和目录分别放回对应目录后重新构建网页。

```sh
python campus-map-src/compile-roads.py build-west
blender -b modeling/qishan-campus.blend --python-exit-code 4 --python campus-map-src/university-town.py -- assets/catalog.json build-west
```

## 田径场东北侧配套楼

[隔池看单层配楼](https://zhouzhiguang-wq.github.io/FAFU-Campus-Sandbox/?place=P09&angle=approachView) · [路口看西墙](https://zhouzhiguang-wq.github.io/FAFU-Campus-Sandbox/?place=P09&angle=streetView) · [南侧台阶](https://zhouzhiguang-wq.github.io/FAFU-Campus-Sandbox/?place=P09&angle=reverseView) · [配楼与子衿餐厅](https://zhouzhiguang-wq.github.io/FAFU-Campus-Sandbox/?place=P09&angle=courtyardView)

P09 在子衿餐厅西侧。单层外墙、双开门、百叶窗、空调外机和蓝瓦檐口参照现场照片建模。建筑尺寸、屋顶内侧和小池岸线均为估算。小池与图书馆旁的水道共用一次倒影渲染。

在 Windows 下用 Blender 4.5 和黑体字库，从当前工程重新生成配楼和配套视角。将输出的 `qishan-campus.blend` 放回 `modeling/`，将 `catalog.json` 和 `campus-model.glb.gz` 放回 `assets/` 后重新构建网页。

```sh
python campus-map-src/compile-roads.py build-annex
blender -b modeling/qishan-campus.blend --python-exit-code 4 --python campus-map-src/track-annex.py -- assets/catalog.json build-annex
```

## 凌云桥、子衿餐厅西门和弘毅文体馆

[凌云桥南端](https://zhouzhiguang-wq.github.io/FAFU-Campus-Sandbox/?place=L07&angle=approachView) · [石栏桥名](https://zhouzhiguang-wq.github.io/FAFU-Campus-Sandbox/?place=L07&angle=courtyardView) · [圆形树池](https://zhouzhiguang-wq.github.io/FAFU-Campus-Sandbox/?place=L07&angle=reverseView) · [西面第一食堂](https://zhouzhiguang-wq.github.io/FAFU-Campus-Sandbox/?place=P04&angle=panoramaView) · [文体馆北广场](https://zhouzhiguang-wq.github.io/FAFU-Campus-Sandbox/?place=P06&angle=panoramaView) · [文体馆西廊](https://zhouzhiguang-wq.github.io/FAFU-Campus-Sandbox/?place=P06&angle=courtyardView) · [弘毅篮排球场](https://zhouzhiguang-wq.github.io/FAFU-Campus-Sandbox/?place=L09&angle=streetView)

凌云桥沿用原亲水步道的 L07 编号。RD63 由独立的石拱桥模型承接，北端接圆形广场，南端经石阶通向群己路。弘毅文体馆西侧的 RD100 两端接步道，中段按现场照片调整为带标线的车道。桥跨、坡度、柱距、门窗和植栽尺寸按照片估算。

在 Windows 上安装黑体、楷体并使用 Blender 4.5。下列命令从工程文件重新生成这四处模型。将输出的 `qishan-campus.blend` 放到 `modeling/`，将 `campus-model.glb.gz` 和 `catalog.json` 放到 `assets/`，再运行 `npm run build:offline`。

```sh
python campus-map-src/compile-roads.py build-lingyun
blender -b modeling/qishan-campus.blend --python-exit-code 4 --python campus-map-src/hongyi-west.py -- assets/catalog.json build-lingyun
```

## 部署

GitHub Pages 从 `gh-pages` 分支的根目录发布。`main` 保存源码与模型资源，发布分支保存带漫游功能的静态成品。它包含 `.nojekyll`，资源路径相对项目入口。上述构建流程适用于独立版本。当前漫游版的发布说明见上文。

校园外形参照校区总平面、[校方道路及建筑资料](https://www.fafu.edu.cn/qsxq/2025/1127/c555a92781/page.htm)、[高德南门点位](https://ditu.amap.com/place/B0FFH9BRU3)和现场照片。地形采用 Mapzen Terrarium 数据。部分通用材质来自 [Poly Haven](https://polyhaven.com/license)。

## 12 月 16 日实拍补充

- 博文图书馆二层平台南边是[江一真像](https://zhouzhiguang-wq.github.io/FAFU-Campus-Sandbox/?place=P01&angle=approachView)，北边是[林景润像](https://zhouzhiguang-wq.github.io/FAFU-Campus-Sandbox/?place=P01&angle=panoramaView)。[南侧车库入口](https://zhouzhiguang-wq.github.io/FAFU-Campus-Sandbox/?place=P01&angle=southView)与[馆名旁的出口](https://zhouzhiguang-wq.github.io/FAFU-Campus-Sandbox/?place=P01&angle=exitView)分开查看。
- 从[旗山教学楼南侧](https://zhouzhiguang-wq.github.io/FAFU-Campus-Sandbox/?place=T01&angle=southView)到[敏学园②草坪](https://zhouzhiguang-wq.github.io/FAFU-Campus-Sandbox/?place=T02&angle=courtyardView)，可切换到[二号楼六楼看三号楼](https://zhouzhiguang-wq.github.io/FAFU-Campus-Sandbox/?place=T02&angle=reverseView)。[四号楼南岸](https://zhouzhiguang-wq.github.io/FAFU-Campus-Sandbox/?place=T04&angle=southView)和[五号楼天演路旁](https://zhouzhiguang-wq.github.io/FAFU-Campus-Sandbox/?place=T11&angle=southView)也有临水视角。
- [梧桐餐厅](https://zhouzhiguang-wq.github.io/FAFU-Campus-Sandbox/?place=P05&angle=streetView)可用「第四食堂」「梧桐楼」「人工智能学院」搜索。[子衿餐厅北侧喷泉](https://zhouzhiguang-wq.github.io/FAFU-Campus-Sandbox/?place=P04&angle=southView)对着[青云桥](https://zhouzhiguang-wq.github.io/FAFU-Campus-Sandbox/?place=P04&angle=exitView)，桥东是[孔子像对面的广场](https://zhouzhiguang-wq.github.io/FAFU-Campus-Sandbox/?place=L06&angle=reverseView)。
- [仁德楼后小路](https://zhouzhiguang-wq.github.io/FAFU-Campus-Sandbox/?place=P03&angle=approachView)通往凌云桥。[从桥上看鹤鸣苑①](https://zhouzhiguang-wq.github.io/FAFU-Campus-Sandbox/?place=R01&angle=reverseView)和[鹤鸣苑②东门](https://zhouzhiguang-wq.github.io/FAFU-Campus-Sandbox/?place=R02&angle=streetView)可分别查看两座门厅。

`campus-map-src/december-views.py` 从 `e399198` 的场景和目录增量建模。先按上文生成路网，再用 Blender 4.5 打开该版场景并运行脚本，在 `--` 后传入该版 catalog.json 和路网输出目录。现有场景已包含这些更改。人物五官、楼高、植栽、弯道和机位按照片估算。车库只建入口和出口外观。

## 第一阶段 · 漫游体验

- 漫游和驾驶降低移动时渲染像素预算，扩大远景筛选缓存间隔。驾驶物理以最高每秒 120 个子步积分，碰撞仍按行驶距离检查。
- 按 G 或点击校园导航，选择地点后沿已有道路获得方向与距离提示。路线仅供参考，断开的道路会提示无法连通。
- 校园目录中博文图书馆与子衿餐厅可打开室内交互演示。室内布局为示意方案，尚未按真实楼层图复原。
- 运行 `node --test campus-map-src/phase-one/campus-assist.test.mjs` 检查导航逻辑。

发布版基于 gh-pages 提交 `3e343d64fcc54b45b41b559461a6e7e7f5d266e1`。从该提交的干净工作副本运行 `node campus-map-src/phase-one/build-phase-one.mjs <工作副本目录>` 可重建本次增量。脚本会核对原始程序哈希。普通 npm build 仍生成独立浏览版本。

## 多人校园试用版

新增角色预设、实时同屏、好友申请与邀请、附近聊天、挥手和本地合照。联机需要独立运行 Node 服务，GitHub Pages 只托管网页。服务启动、测试和发布步骤见 [多人校园说明](campus-map-src/multiplayer/README.md)。

## 校园生活体验版

从[首页](https://zhouzhiguang-wq.github.io/FAFU-Campus-Sandbox/)选择「校园生活」，或在漫游中按 L 开启。靠近北门林同学按 E 可邀请带路。按 P 查看帧率和行人数，按 H 联机。普通漫游按需加载生活模块，保留[原入口](https://zhouzhiguang-wq.github.io/FAFU-Campus-Sandbox/life.html)。角色成长与好感存在当前浏览器，双人任务需要联机服务。详见[玩法、测试与构建](campus-map-src/life/README.md)。
