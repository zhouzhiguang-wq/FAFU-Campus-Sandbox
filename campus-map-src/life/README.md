# 校园生活集成说明

## 入口与构建

基于 gh-pages 的 f408567，普通漫游和生活模式共用一套跑步、冲刺、地面接触、导航和驾驶程序。首页点「校园生活」或在漫游中按 L 加载，点「退出生活，继续漫游」卸载。旧的 life.html 入口保留。P 显示性能监测。按键仅在漫游中使用，手机可点屏幕按钮。停止生活不删除存档。

从 main 项目根目录运行，../pages 必须是 f408567 的干净副本。不要使用普通 npm build 覆盖发布分支。

```sh
node --test campus-map-src/life/*.test.mjs campus-map-src/multiplayer/server.test.mjs
node campus-map-src/life/build.mjs ../pages
node campus-map-src/life/check-qr.mjs ../pages
node campus-map-src/phase-one/check-movement.cjs ../pages
node campus-map-src/life/npc-demo.cjs ../pages
```

只在核对 gh-pages 最新提交并对比差异后提交构建产物。脚本校验基础三维程序及替换位置，在两个入口更新同一份清单。仓库若有后续渲染改动，先更新基线和适配器，再重建。

## 北门到图书馆

在北门靠近林同学到 3 米内，按 E 或点提示，选择「带我去图书馆」。落后 8 米时林同学停下，追到 4 米内继续。打开日程切换模拟天气不会取消带路。双方到达门口后，好感增加 8，经验增加 20，关系和经验一次写入同一个浏览器角色档。中途刷新后可重新找林同学恢复带路。另可在图书馆找陈学姐，在田径场找王同学。后两位目前提供对话。

[查看模拟路线](npc-behaviour.md) · [对话与存档](npc-social.md)

## B 同学接口

在本目录提供 npc-world.js，可选 npc-motion.js。导出 window.CampusNpcWorld.attach(ctx)。未接入时使用 npc-fallback.js。ctx 包含 scene、avatar(style)、floor(x,z)、roads、sites、mobile、period(state)、budget(pressure)、pressure()、events、network、sample。budget 给出可见上限，桌面 6 / 4 / 2，移动 3 / 2 / 1。交谈对象计入上限。模型由 actor.root 挂入场景。省电、驾车和退出时清理模型。

返回 update(t,state,pos,mode)、move(nextScene)、dispose() 和 count 数值，并向 C 实现 nearby()、beginTalk(id)、endTalk()、guideTo(id,siteId)。通过 ctx.events 派发 CustomEvent('arrived',{detail:{id,siteId}})。交谈与同行使用稳定 ID，普通路人不进入真人任务。

## C 同学接口

提供 npc-social.js，可选 npc-dialogue.js 和 npc-social.css。导出 window.CampusNpcSocial.attach({hud,events,world,sites,profileId,data,saveSocial,onOpen})。面板打开时调用 onOpen 释放鼠标锁。data 为当前角色社交存档副本，用 saveSocial(profileId,data) 写回。返回 false 表示旧身份或保存失败。切换身份时会销毁旧实例。不要另写主存档。

返回 open 布尔值、interact()、close()、update({time,minute,weather,position,mode,disabled})、dispose()。E 触发 interact，手机按钮由 C 提供。打开面板时阻止按键冒泡。disabled 时关闭互动。menuOpen 只隐藏提示并关闭当前对话，保留同行。saveSocial 对 active 变为 done 的任务只结算一次。window.CampusNpcSocial 可未安装，保留原有六地标活动与双人打卡。

## 验收操作

1. 同一台电脑或手机固定画质、视角和路线，预热后按 P。分别测试普通漫游、开启生活、开启生活省电。每组从北门沿同一路线移动，另测驾车和图书馆雨天停留，每项重复三次。
2. 点「测 60 秒」，结束后点「导出结果」。记录按步行、驾车、静止、停车分开。切到后台、切换省电或退出生活会取消当前采样。JSON 仅含性能汇总与窗口尺寸，不含角色名、聊天或位置。
3. 查看各组帧间隔中位数对应的 FPS、第 95 百分位帧时间、超过 50 毫秒的帧数及最大行人数。静止状态主动限帧，单独看待。桌面 60、手机 30 FPS 是目标。相同路线的移动帧率中位数下降超过 10% 时暂停默认开启生活。
4. 验证连续开关生活、换场景、上下车、退出重进后模型与事件不重复。两个身份分别存读。检查 G 导航、H 联机、L 生活、P 性能及移动触控。验收脚本覆盖 NPC 互动、带路、切换天气后继续同行及退出重进的经验校验。

多人服务需独立部署，使用同目录上级 multiplayer 中的新版服务。浏览器本地进度依旧按单人与各联机角色隔离。

## 印刷海报与微信入口

[《从北门起飞》海报](https://zhouzhiguang-wq.github.io/FAFU-Campus-Sandbox/share/day/poster.jpg) 与 [独立二维码](https://zhouzhiguang-wq.github.io/FAFU-Campus-Sandbox/share/qr.png) 指向 [正式首页](https://zhouzhiguang-wq.github.io/FAFU-Campus-Sandbox/)。以后更新同一地址的发布内容即可沿用原海报。请保留仓库名、大小写与发布路径。

微信打开后可直接选择模式。如果内置浏览器无法启动 WebGL，可使用右上角菜单或复制网址到系统浏览器。剪贴板授权失败时会显示可长按选取的网址。check-qr.mjs 在模拟浏览器环境检查两个入口的点击、重试与复制回退，发布后还需检查公网响应与真实手机扫码。
