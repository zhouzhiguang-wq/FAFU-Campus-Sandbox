import http from 'node:http';
import {DatabaseSync} from 'node:sqlite';
import {randomBytes,createHash,timingSafeEqual} from 'node:crypto';
import {pathToFileURL} from 'node:url';
import {mkdirSync} from 'node:fs';
import {dirname} from 'node:path';

const digest=s=>createHash('sha256').update(s).digest('hex');
const token=()=>randomBytes(32).toString('base64url');
const code=()=>randomBytes(4).toString('hex').toUpperCase();
const palette=['teal','blue','orange','purple','green','red'];
const validName=s=>typeof s==='string' && /^[\p{L}\p{N} _\-·]{1,20}$/u.test(s.trim());
const publicUser=u=>({id:u.id,name:u.name,code:u.code,style:u.style});

export function createCampusServer({database=':memory:',origins=['https://zhouzhiguang-wq.github.io']}={}) {
  if(database!==':memory:')mkdirSync(dirname(database),{recursive:true});
  const db=new DatabaseSync(database);
  db.exec(`PRAGMA journal_mode=WAL;
    CREATE TABLE IF NOT EXISTS users(id TEXT PRIMARY KEY, hash TEXT UNIQUE NOT NULL, code TEXT UNIQUE NOT NULL, name TEXT NOT NULL, style TEXT NOT NULL);
    CREATE TABLE IF NOT EXISTS friends(a TEXT NOT NULL,b TEXT NOT NULL,status TEXT NOT NULL,PRIMARY KEY(a,b));
    CREATE TABLE IF NOT EXISTS invites(id TEXT PRIMARY KEY, sender TEXT NOT NULL, recipient TEXT NOT NULL, x REAL, y REAL, z REAL, expires INTEGER NOT NULL);
    CREATE TABLE IF NOT EXISTS blocks(a TEXT NOT NULL,b TEXT NOT NULL,PRIMARY KEY(a,b));`);
  db.exec('CREATE TABLE IF NOT EXISTS stamps(player TEXT, day INTEGER, spot TEXT, PRIMARY KEY(player,day,spot))');
  const waiting=new Map();
  const locations={gate:[37.22,-333.23],library:[78.423,-6.154],track:[5.46,106.85]};
  const today=()=>Math.floor((Date.now()+8*3600000)/86400000);
  const awards=db.prepare('SELECT day,spot FROM stamps WHERE player=? ORDER BY day DESC LIMIT 12');
  function progress(id){
    return {day:today(),stamps:awards.all(id)};
  }
  function checkpoint(id,spot,res){
    if(!Object.hasOwn(locations,spot)||typeof spot!=='string')return json(res,400,{error:'未知任务'});
    const [x,z]=locations[spot],now=Date.now(),day=today();
    function present(who){
      const p=states.get(who);
      return streams.has(who)&&p&&p.mode==='walk'&&now-p.time<5000&&Math.hypot(p.x-x,p.z-z)<=20&&Math.abs(p.y)<6;
    }
    const stamped=who=>db.prepare('SELECT 1 FROM stamps WHERE player=? AND day=? AND spot=?').get(who,day,spot);
    if(!present(id))return json(res,409,{error:'请步行到打卡点 20 米内，待位置同步后再试'});
    if(stamped(id))return json(res,200,progress(id));
    waiting.delete(id);
    for(const [other,entry] of waiting){
      if(entry.until<now||entry.day!==day){waiting.delete(other);continue;}
      if(entry.spot!==spot||other===id||!present(other)||!near(states.get(id),states.get(other),12)
        ||blocked(id,other)||stamped(other))continue;
      const insert=db.prepare('INSERT INTO stamps VALUES(?,?,?)');
      db.exec('BEGIN IMMEDIATE');
      try{insert.run(id,day,spot);insert.run(other,day,spot);db.exec('COMMIT');}
      catch(error){db.exec('ROLLBACK');throw error;}
      waiting.delete(other);
      notify(other,'stamps',progress(other));notify(id,'stamps',progress(id));
      return json(res,200,progress(id));
    }
    waiting.set(id,{spot,day,until:now+30000});
    return json(res,202,{...progress(id),waiting:true});
  }
  const byId=db.prepare('SELECT * FROM users WHERE id=?'), byCode=db.prepare('SELECT * FROM users WHERE code=?');
  const byHash=db.prepare('SELECT * FROM users WHERE hash=?');
  const streams=new Map(), states=new Map(), permits=new Map(), rates=new Map();
  let closed=false;
  function send(res,event,data) {
    if(res.destroyed||res.writableEnded)return;
    if(!res.write('event: '+event+'\ndata: '+JSON.stringify(data)+'\n\n'))res.destroy();
  }
  function notify(id,event,data={}) {for(const res of streams.get(id)||[])send(res,event,data);}
  function blocked(a,b){return !!db.prepare('SELECT 1 FROM blocks WHERE (a=? AND b=?) OR (a=? AND b=?)').get(a,b,b,a);}
  function friend(a,b){return !blocked(a,b)&&!!db.prepare("SELECT 1 FROM friends WHERE status='accepted' AND ((a=? AND b=?) OR (a=? AND b=?))").get(a,b,b,a);}
  function auth(req) {
    const h=req.headers.authorization;
    if(!h||!/^Bearer [A-Za-z0-9_-]{43}$/.test(h))return null;
    return byHash.get(digest(h.slice(7)))||null;
  }
  function json(res,status,body){res.writeHead(status,{'content-type':'application/json; charset=utf-8','cache-control':'no-store'});res.end(JSON.stringify(body));}
  function allowed(origin){return !origin || origins.includes(origin) || /^https?:\/\/(localhost|127\.0\.0\.1)(:\d+)?$/.test(origin);}
  function limit(key,max,window=60000){const now=Date.now(),r=rates.get(key)||{start:now,n:0};if(now-r.start>window){r.start=now;r.n=0;}r.n++;rates.set(key,r);return r.n<=max;}
  async function body(req){
    let size=0,parts=[];
    for await(const p of req){size+=p.length;if(size>4096)throw Error('body');parts.push(p);}
    return JSON.parse(Buffer.concat(parts).toString('utf8')||'{}');
  }
  const near=(a,b,r)=>a&&b&&Math.hypot(a.x-b.x,a.z-b.z)<=r;
  const validPos=p=>p&&[p.x,p.y,p.z].every(Number.isFinite)&&Math.abs(p.x)<=460&&Math.abs(p.z)<=415&&p.y>=-5&&p.y<=80;
  function snapshot(id) {
    const me=states.get(id);if(!me)return [];
    const result=[];
    for(const [other,p] of states) {
      if(other===id||!streams.has(other)||blocked(id,other)||!near(me,p,120))continue;
      const user=byId.get(other);if(user)result.push({...publicUser(user),...p});
    }
    return result.slice(0,40);
  }
  const tick=setInterval(()=>{for(const [id] of streams)notify(id,'snapshot',snapshot(id));},250);
  const heartbeat=setInterval(()=>{for(const [id] of streams)notify(id,'ping');},15000);
  const sweep=setInterval(()=>{
    const now=Date.now();db.prepare('DELETE FROM invites WHERE expires<?').run(now);
    for(const [k,v] of rates)if(now-v.start>120000)rates.delete(k);
    for(const [k,v] of permits)if(v.expires<now)permits.delete(k);
  },60000);
  const server=http.createServer(async(req,res)=>{
    const origin=req.headers.origin;
    if(!allowed(origin))return json(res,403,{error:'来源不允许'});
    if(origin){res.setHeader('access-control-allow-origin',origin);res.setHeader('vary','Origin');}
    res.setHeader('x-content-type-options','nosniff');
    if(req.method==='OPTIONS'){res.writeHead(204,{'access-control-allow-methods':'GET, POST, OPTIONS','access-control-allow-headers':'Authorization, Content-Type','access-control-max-age':'600'});return res.end();}
    const path=new URL(req.url,'http://localhost').pathname;
    try {
      if(path==='/health'&&req.method==='GET')return json(res,200,{ok:true});
      const ip=req.socket.remoteAddress||'unknown';
      if(path==='/session'&&req.method==='POST'){
        const existing=auth(req);
        if(existing)return json(res,200,{user:publicUser(existing)});
        if(!limit('signup:'+ip,30))return json(res,429,{error:'请求过于频繁'});
        const data=await body(req);
        if(!validName(data.name)||!palette.includes(data.style))return json(res,400,{error:'昵称或服装无效'});
        const secret=token(),id=token();
        let friendCode=code();while(byCode.get(friendCode))friendCode=code();
        db.prepare('INSERT INTO users VALUES(?,?,?,?,?)').run(id,digest(secret),friendCode,data.name.trim(),data.style);
        return json(res,201,{token:secret,user:publicUser(byId.get(id))});
      }
      const user=auth(req);if(!user)return json(res,401,{error:'会话无效，请重新加入'});
      const id=user.id;
      if(path==='/events'&&req.method==='GET'){
        if(!streams.has(id))streams.set(id,new Set());
        const group=streams.get(id);
        if(group.size>=2||streams.size>50){if(!group.size)streams.delete(id);return json(res,503,{error:'房间已满'});}
        res.writeHead(200,{'content-type':'text/event-stream; charset=utf-8','cache-control':'no-cache, no-transform','connection':'keep-alive','x-accel-buffering':'no'});
        group.add(res);send(res,'ready',{user:publicUser(user)});send(res,'snapshot',snapshot(id));
        req.on('close',()=>{group.delete(res);if(!group.size){streams.delete(id);states.delete(id);waiting.delete(id);notifyFriends(id);}});
        notifyFriends(id);return;
      }
      if(!limit('user:'+id,420))return json(res,429,{error:'请求过于频繁'});
      if(path==='/life'&&req.method==='GET')return json(res,200,progress(id));
      if(path==='/social'&&req.method==='GET'){
        const friends=db.prepare("SELECT a,b FROM friends WHERE status='accepted' AND (a=? OR b=?)").all(id,id)
          .map(f=>byId.get(f.a===id?f.b:f.a)).filter(u=>u&&!blocked(id,u.id)).map(u=>({...publicUser(u),online:streams.has(u.id)}));
        const requests=db.prepare("SELECT a FROM friends WHERE b=? AND status='pending'").all(id).map(r=>byId.get(r.a)).filter(Boolean).map(publicUser);
        const invites=db.prepare('SELECT * FROM invites WHERE recipient=? AND expires>?').all(id,Date.now())
          .map(v=>({id:v.id,from:publicUser(byId.get(v.sender)),expires:v.expires}));
        return json(res,200,{friends,requests,invites});
      }
      if(req.method!=='POST')return json(res,404,{error:'未找到接口'});
      const data=await body(req);
      if(path==='/life'){
        if(!limit('life:'+id,15))return json(res,429,{error:'请稍后再试'});
        if(data.cancel){waiting.delete(id);return json(res,200,progress(id));}
        return checkpoint(id,data.spot,res);
      }
      if(path==='/profile'){
        if(!validName(data.name)||!palette.includes(data.style))return json(res,400,{error:'昵称或服装无效'});
        db.prepare('UPDATE users SET name=?,style=? WHERE id=?').run(data.name.trim(),data.style,id);
        return json(res,200,{user:publicUser(byId.get(id))});
      }
      if(path==='/state'){
        if(!streams.has(id))return json(res,409,{error:'联机尚未连接'});
        if(!validPos(data))return json(res,400,{error:'坐标无效'});
        const now=Date.now(),old=states.get(id),permit=permits.get(id);
        const approved=permit&&permit.expires>now&&near(permit,data,6);
        const northReset=Math.hypot(data.x-38,data.z+331)<8;
        if(old&&!approved&&!northReset&&Math.hypot(data.x-old.x,data.z-old.z)>3+30*Math.min(2,(now-old.time)/1000))
          return json(res,409,{error:'移动速度异常'});
        const yaw=Number.isFinite(data.yaw)?Math.atan2(Math.sin(data.yaw),Math.cos(data.yaw)):0;
        const speed=Number.isFinite(data.speed)?Math.max(0,Math.min(30,data.speed)):0;
        states.set(id,{x:data.x,y:data.y,z:data.z,yaw,speed,mode:data.mode==='car'?'car':'walk',time:now});
        if(approved)permits.delete(id);
        return json(res,200,{ok:true});
      }
      if(path==='/friend/request'){
        const other=typeof data.code==='string'?byCode.get(data.code.trim().toUpperCase()):null;
        if(!other||other.id===id||blocked(id,other.id))return json(res,400,{error:'好友码不可用'});
        if(friend(id,other.id))return json(res,409,{error:'已是好友'});
        const reverse=db.prepare('SELECT status FROM friends WHERE a=? AND b=?').get(other.id,id);
        if(reverse)return json(res,409,{error:'对方已发送申请，请在好友面板处理'});
        db.prepare("INSERT OR IGNORE INTO friends VALUES(?,?,'pending')").run(id,other.id);
        notify(other.id,'social');return json(res,200,{ok:true});
      }
      if(path==='/friend/respond'){
        const other=typeof data.id==='string'?data.id:'';
        const request=db.prepare("SELECT 1 FROM friends WHERE a=? AND b=? AND status='pending'").get(other,id);
        if(!request||blocked(id,other))return json(res,404,{error:'申请不存在'});
        if(data.accept===true)db.prepare("UPDATE friends SET status='accepted' WHERE a=? AND b=?").run(other,id);
        else db.prepare('DELETE FROM friends WHERE a=? AND b=?').run(other,id);
        notify(other,'social');return json(res,200,{ok:true});
      }
      if(path==='/block'){
        const other=typeof data.id==='string'?byId.get(data.id):null;
        if(!other||other.id===id)return json(res,400,{error:'用户无效'});
        db.prepare('INSERT OR IGNORE INTO blocks VALUES(?,?)').run(id,other.id);
        db.prepare('DELETE FROM friends WHERE (a=? AND b=?) OR (a=? AND b=?)').run(id,other.id,other.id,id);
        db.prepare('DELETE FROM invites WHERE (sender=? AND recipient=?) OR (sender=? AND recipient=?)').run(id,other.id,other.id,id);
        notify(other.id,'social');return json(res,200,{ok:true});
      }
      if(path==='/invite'){
        const other=typeof data.id==='string'?data.id:'',p=states.get(id);
        if(!friend(id,other)||!streams.has(other)||!p)return json(res,400,{error:'好友不在线或位置尚未同步'});
        if(!limit('invite:'+id,8))return json(res,429,{error:'邀请过于频繁'});
        db.prepare('DELETE FROM invites WHERE sender=? AND recipient=?').run(id,other);
        const invite=token(),expires=Date.now()+120000;
        db.prepare('INSERT INTO invites VALUES(?,?,?,?,?,?,?)').run(invite,id,other,p.x,p.y,p.z,expires);
        notify(other,'social');return json(res,200,{ok:true});
      }
      if(path==='/invite/respond'){
        const invite=typeof data.id==='string'?db.prepare('SELECT * FROM invites WHERE id=? AND recipient=? AND expires>?').get(data.id,id,Date.now()):null;
        if(!invite||!friend(id,invite.sender))return json(res,404,{error:'邀请已失效'});
        db.prepare('DELETE FROM invites WHERE id=?').run(invite.id);
        if(data.accept!==true)return json(res,200,{ok:true});
        const pos={x:invite.x,y:invite.y,z:invite.z};
        permits.set(id,{...pos,expires:Date.now()+15000});
        return json(res,200,{position:pos});
      }
      if(path==='/chat'){
        const p=states.get(id),text=typeof data.text==='string'?data.text.trim():'';
        if(!p||!text||text.length>120||/[\x00-\x1f]/.test(text))return json(res,400,{error:'消息无效'});
        if(!limit('chat:'+id,12))return json(res,429,{error:'发送过于频繁'});
        const message={from:publicUser(user),text,time:Date.now()};
        for(const [other,q] of states)if(!blocked(id,other)&&near(p,q,35))notify(other,'chat',message);
        return json(res,200,{ok:true});
      }
      if(path==='/wave'){
        const p=states.get(id);if(!p||!limit('wave:'+id,20))return json(res,429,{error:'操作过于频繁'});
        for(const [other,q] of states)if(!blocked(id,other)&&near(p,q,35))notify(other,'wave',{id});
        return json(res,200,{ok:true});
      }
      return json(res,404,{error:'未找到接口'});
    } catch {if(!res.headersSent)json(res,400,{error:'请求格式无效'});else res.destroy();}
  });
  async function close(){
    if(closed)return;closed=true;clearInterval(tick);clearInterval(heartbeat);clearInterval(sweep);
    for(const group of streams.values())for(const res of group)res.destroy();
    await new Promise(resolve=>server.close(resolve));db.close();
  }
  function notifyFriends(id){
    if(closed)return;
    const rows=db.prepare("SELECT a,b FROM friends WHERE status='accepted' AND (a=? OR b=?)").all(id,id);
    for(const row of rows)notify(row.a===id?row.b:row.a,'social');
  }
  return {server,close};
}
if(process.argv[1]&&import.meta.url===pathToFileURL(process.argv[1]).href){
  const app=createCampusServer({database:process.env.CAMPUS_DB||'./data/campus.sqlite',
    origins:(process.env.ALLOWED_ORIGINS||'https://zhouzhiguang-wq.github.io').split(',').map(x=>x.trim())});
  app.server.listen(Number(process.env.PORT||8080),'0.0.0.0',()=>console.log('Campus multiplayer listening'));
  for(const signal of ['SIGTERM','SIGINT'])process.on(signal,()=>app.close().then(()=>process.exit(0)));
}
