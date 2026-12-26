# C · 对话、任务与关系存档

仅在校园生活中启用。加载 npc-social.css、npc-dialogue.js、npc-social.js。A 为每个角色创建一次实例，切换角色前 dispose。E 或点按靠近提示，Esc 或结束对话退出。对话期间 A 应清空移动向量并检查 social.open。

## A 接入

```js
const events = new EventTarget();
const world = window.CampusNpcWorld.attach({...ctx, events, network, sample, period, sites});
const social = window.CampusNpcSocial.attach({
  hud, world, events, profileId:key, data:relations, sites, saveSocial, onOpen:ctx.onOpen
});
// 每帧在 world.update 之后调用
social.update({minute:s.minute, weather:period(s).weather, position:p, mode:m, disabled:s.light || menuOpen});
```

B 与 C 共用同一个 events。B 在检查林同学离目标 ≤2 米、玩家离目标 ≤3 米且双方可见后发出 arrived。C 复核当前帧玩家位置、任务、角色和地点。请勿把来自网络或页面的任意事件转发给本地任务。

A 的 saveSocial(profile,data) 核验当前账号并生成 copy 后，在替换 relations 之前加入以下结算。C 第三个参数为预期增量，不能再累加第二遍。

```js
s.xp += window.CampusNpcSocial.reward(relations,copy);
relations = copy;
return save(); // 同一次写入 s 和 social
```

social.v 为 1。guide 从 idle 到 active 到 done，仅 active → done 发放 20 经验。people 按固定 ID 存 meetings、affinity、day、last。首次招呼按模拟日加 2，首次抵达加 8。刷新保留任务，重新找林同学恢复路线。对话不调用联机打卡，不修改纪念章。

## 回归记录

运行 node --test npc-social.test.mjs life.test.mjs。另可将 NPC_WORLD_DIR 设为 B 的源码目录以运行平地带路联调。

- 单人模拟界面通过。覆盖旧档五项状态、余额、经验与纪念章，E 键、触控按钮回调、输入释放、雨天换词、取消与恢复、错误目标、重复抵达。
- 双账号模拟存档通过。solo、a、b 独立计数，切回 a 后跨日再招呼，不影响 b。
- B 的实际移动模块与 C 在模拟平地上联调通过，从北门发起对话到图书馆完成结算。共 11 项测试通过。
- 现有 server.test.mjs 本地双用户连接、好友、聊天与邀请通过。尚需在合并页面验证真实移动端触控、实际道路行走、刷新后的总经验和两浏览器切号。
