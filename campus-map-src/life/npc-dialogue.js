// Local dialogue only. No player IDs or multiplayer requests.
globalThis.CampusNPCDialogue = Object.freeze({
  'npc-lin': {
    name: '林同学',
    greeting: '第一次去博文图书馆？我可以带你走到门口。跟紧我，到了我们一起签到。',
    topic: '带我去图书馆', activity: '同行到博文图书馆',
    reply: '我们到啦！下次见面，可以一起聊聊最近读的书。'
  },
  'npc-chen': {
    name: '陈学姐',
    greeting: '我在做校园植物观察笔记。想听一个认树的小窍门吗？',
    topic: '怎样认出榕树？', activity: '一起观察榕树',
    reply: '抬头找找树枝上垂下的细须，那是气生根。有些长进土里，还能像柱子一样撑住树枝。'
  },
  'npc-wang': {
    name: '王同学',
    greeting: '我准备去弘毅田径场慢跑，要一起吗？',
    topic: '约好去跑步', activity: '相约慢跑',
    reply: '说好啦，田径场东北角见！先热身，再慢慢跑一圈。',
    rain: {
      greeting: '下雨啦，今天先不跑了。要不要约在博文图书馆自习？',
      topic: '约好去自习', activity: '相约自习',
      reply: '好呀，图书馆门口见。记得带伞！'
    }
  }
});
