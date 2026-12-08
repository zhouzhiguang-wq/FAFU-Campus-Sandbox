#!/usr/bin/env node
/**
 * amap-mcp — 高德地图 MCP 服务器（stdio, JSON-RPC 2.0, 零依赖）
 *
 * 直接封装高德开放平台 Web 服务 API，暴露为 MCP 工具。
 * KEY 来源优先级：环境变量 AMAP_KEY > 同级 amap.key 文件 > ~/.dsh/amap.key
 *
 * 日志一律走 stderr，stdout 只输出 JSON-RPC 帧。
 */
import fs from "node:fs";
import path from "node:path";
import os from "node:os";
import { fileURLToPath } from "node:url";

const SERVER = { name: "amap", version: "1.0.0" };
const PROTOCOL = "2025-06-18";

function readKey() {
  if (process.env.AMAP_KEY) return process.env.AMAP_KEY.trim();
  const cands = [
    path.join(path.dirname(fileURLToPath(import.meta.url)), "amap.key"),
    path.join(os.homedir(), ".dsh", "amap.key"),
  ];
  for (const f of cands) {
    try {
      const t = fs.readFileSync(f, "utf8").trim();
      if (t) return t;
    } catch {}
  }
  return "";
}

const KEY = readKey();

async function amap(apiPath, params = {}) {
  const qs = new URLSearchParams({ ...params, key: KEY });
  const url = `https://restapi.amap.com${apiPath}?${qs}`;
  const res = await fetch(url, { signal: AbortSignal.timeout(20000) });
  const json = await res.json();
  if (json.status !== "1") {
    throw new Error(`高德接口失败: ${json.info || "unknown"} (infocode=${json.infocode || "?"})`);
  }
  return json;
}

const num = (v, d) => (v === undefined || v === null || v === "" ? d : Number(v));

const TOOLS = [
  {
    name: "geocode",
    description: "地址 → 经纬度（高德地理编码）。返回格式化地址与 lng/lat/level。",
    inputSchema: {
      type: "object",
      properties: {
        address: { type: "string", description: "结构化地址，如 北京市朝阳区阜通东大街6号" },
        city: { type: "string", description: "可选，指定城市名或 citycode，可提高命中率" },
      },
      required: ["address"],
    },
  },
  {
    name: "regeo",
    description: "经纬度 → 地址（逆地理编码）。返回省市区、街道、POI 与附近道路。",
    inputSchema: {
      type: "object",
      properties: {
        lng: { type: "number" }, lat: { type: "number" },
        radius: { type: "number", description: "附近 POI 搜索半径，米，默认 1000" },
      },
      required: ["lng", "lat"],
    },
  },
  {
    name: "poi_search",
    description: "关键字 POI 搜索（分页）。返回名称/地址/坐标/类型/电话。",
    inputSchema: {
      type: "object",
      properties: {
        keywords: { type: "string" },
        city: { type: "string", description: "城市名或 citycode，可选" },
        types: { type: "string", description: "POI 分类码，如 010000 餐饮" },
        page: { type: "number", description: "页码，默认 1" },
        page_size: { type: "number", description: "每页条数，默认 20，最大 25" },
      },
      required: ["keywords"],
    },
  },
  {
    name: "poi_around",
    description: "周边 POI 搜索：以经纬度为中心定半径查询。",
    inputSchema: {
      type: "object",
      properties: {
        lng: { type: "number" }, lat: { type: "number" },
        keywords: { type: "string", description: "可选关键字" },
        types: { type: "string", description: "可选 POI 分类码" },
        radius: { type: "number", description: "半径米数 0-50000，默认 1000" },
        page_size: { type: "number" },
      },
      required: ["lng", "lat"],
    },
  },
  {
    name: "route_plan",
    description: "路径规划：driving 驾车 / walking 步行 / bicycling 骑行 / transit 公交。origin 与 destination 可为 'lng,lat' 或地址。",
    inputSchema: {
      type: "object",
      properties: {
        origin: { type: "string" },
        destination: { type: "string" },
        mode: { type: "string", enum: ["driving", "walking", "bicycling", "transit"], description: "默认 driving" },
        city: { type: "string", description: "transit 模式必填的起点城市" },
      },
      required: ["origin", "destination"],
    },
  },
  {
    name: "weather",
    description: "实时天气 + 未来预报（高德天气 API）。",
    inputSchema: {
      type: "object",
      properties: {
        city: { type: "string", description: "adcode 或城市名" },
        extensions: { type: "string", enum: ["base", "all"], description: "base 实况，all 含预报，默认 all" },
      },
      required: ["city"],
    },
  },
  {
    name: "district",
    description: "行政区查询，返回下辖区域的 adcode / 中心点 / 边界折线（做沙盘范围时用 boundaries=1）。",
    inputSchema: {
      type: "object",
      properties: {
        keywords: { type: "string", description: "行政区名，如 杭州市" },
        subdistrict: { type: "number", description: "返回下级行政区层数 0-3，默认 1" },
        boundaries: { type: "number", description: "1 = 返回边界经纬度折线" },
      },
      required: ["keywords"],
    },
  },
  {
    name: "static_map",
    description: "静态地图：按中心点/缩放级别下载 PNG（沙盘底图、汇报插图）。保存到磁盘并返回路径。",
    inputSchema: {
      type: "object",
      properties: {
        lng: { type: "number" }, lat: { type: "number" },
        zoom: { type: "number", description: "缩放级别 1-17，默认 12" },
        width: { type: "number", description: "像素宽，默认 1024，最大 1024" },
        height: { type: "number", description: "像素高，默认 1024，最大 1024" },
        style: { type: "string", description: "normal | satellite | dark 等，默认 normal" },
        labels: { type: "number", description: "1 显示注记（satellite 等底图适用）" },
        scale: { type: "number", description: "1 返回高清 2x 图" },
        out: { type: "string", description: "输出 PNG 绝对路径；省略则保存到工作目录 amap-<时间戳>.png" },
      },
      required: ["lng", "lat"],
    },
  },
  {
    name: "tiles",
    description: "批量下载 XYZ 瓦片（沙盘贴图 / 离线底图）。返回每个瓦片的落盘路径与缺块数量。",
    inputSchema: {
      type: "object",
      properties: {
        style: { type: "string", description: "normal | satellite | dark | light 等瓦片样式，默认 normal" },
        z: { type: "number", description: "缩放级别" },
        x0: { type: "number" }, y0: { type: "number" },
        x1: { type: "number" }, y1: { type: "number" },
        out_dir: { type: "string", description: "绝对输出目录" },
      },
      required: ["style", "z", "x0", "y0", "x1", "y1", "out_dir"],
    },
  },
];

function out(obj) {
  return { content: [{ type: "text", text: typeof obj === "string" ? obj : JSON.stringify(obj, null, 2) }] };
}

const HANDLERS = {
  async geocode(a) {
    const j = await amap("/v3/geocode/geo", { address: a.address, city: a.city || "" });
    const list = (j.geocodes || []).map((g) => ({
      formatted: g.formatted_address, province: g.province, city: g.city, district: g.district,
      level: g.level, lnglat: g.location, adcode: g.adcode,
    }));
    if (!list.length) throw new Error("未找到匹配地址：" + a.address);
    return out({ count: list.length, results: list });
  },
  async regeo(a) {
    const j = await amap("/v3/geocode/regeo", {
      location: `${a.lng},${a.lat}`, radius: num(a.radius, 1000), extensions: "all",
    });
    const rc = j.regeocode || {};
    return out({
      formatted: rc.formatted_address,
      addressComponent: rc.addressComponent,
      pois: (rc.pois || []).slice(0, 10).map((p) => ({ name: p.name, address: p.address, distance: p.distance, lnglat: p.location })),
      roads: (rc.roads || []).slice(0, 6).map((r) => ({ name: r.name, distance: r.distance })),
    });
  },
  async poi_search(a) {
    const j = await amap("/v3/place/text", {
      keywords: a.keywords, city: a.city || "", types: a.types || "",
      page: num(a.page, 1), offset: num(a.page_size, 20), extensions: "all",
    });
    return out({
      count: Number(j.count || 0),
      results: (j.pois || []).map((p) => ({
        name: p.name, type: p.type, address: p.address, lnglat: p.location,
        tel: p.tel || undefined, adcode: p.adcode,
      })),
    });
  },
  async poi_around(a) {
    const j = await amap("/v3/place/around", {
      location: `${a.lng},${a.lat}`, keywords: a.keywords || "", types: a.types || "",
      radius: num(a.radius, 1000), offset: num(a.page_size, 20), extensions: "base",
    });
    return out({
      count: Number(j.count || 0),
      results: (j.pois || []).map((p) => ({ name: p.name, type: p.type, address: p.address, distance: p.distance, lnglat: p.location })),
    });
  },
  async route_plan(a) {
    const mode = a.mode || "driving";
    const pt = (s) => s;
    let apiPath, params;
    if (mode === "transit") {
      apiPath = "/v3/direction/transit/integrated";
      params = { origin: pt(a.origin), destination: pt(a.destination), city: a.city || "", cityd: a.city || "" };
    } else {
      apiPath = `/v3/direction/${mode}`;
      params = { origin: pt(a.origin), destination: pt(a.destination), extensions: "all" };
    }
    const j = await amap(apiPath, params);
    const route = j.route || {};
    const paths = (route.paths || route.transits || []).slice(0, 3);
    return out({
      mode,
      distance_m: route.distance, duration_s: route.duration,
      taxi_cost: route.taxi_cost || undefined,
      paths: paths.map((p) => ({
        distance_m: p.distance, duration_s: p.duration,
        strategy: p.strategy || undefined, tolls: p.tolls || undefined,
        steps: (p.steps || []).slice(0, 12).map((s) => ({ instruction: s.instruction, road: s.road, distance: s.distance })),
      })),
    });
  },
  async weather(a) {
    const j = await amap("/v3/weather/weatherInfo", { city: a.city, extensions: a.extensions || "all" });
    return out({ city: j.city || undefined, lives: j.lives, forecasts: j.forecasts });
  },
  async district(a) {
    const j = await amap("/v3/config/district", {
      keywords: a.keywords, subdistrict: num(a.subdistrict, 1), extensions: "all", boundaries: num(a.boundaries, 0),
    });
    const shape = (d) => ({
      name: d.name, adcode: d.adcode, level: d.level, center: d.center,
      children: (d.districts || []).map((c) => ({ name: c.name, adcode: c.adcode, center: c.center, level: c.level })),
      boundary_ring_count: d.polyline ? d.polyline.length : 0,
      polyline: d.polyline ? d.polyline.map((ring) => ring.slice(0, 4000)) : undefined,
    });
    return out((j.districts || []).map(shape));
  },
  async static_map(a) {
    const w = Math.min(num(a.width, 1024), 1024), h = Math.min(num(a.height, 1024), 1024);
    const params = {
      location: `${a.lng},${a.lat}`, zoom: num(a.zoom, 12), size: `${w},${h}`,
      scale: num(a.scale, 1), style: a.style || "normal", key: KEY,
    };
    if (a.labels !== undefined) params.labels = a.labels;
    const url = `https://restapi.amap.com/v3/staticmap?${new URLSearchParams(params)}`;
    const res = await fetch(url, { signal: AbortSignal.timeout(30000) });
    const ct = res.headers.get("content-type") || "";
    if (!ct.includes("image")) {
      const txt = await res.text();
      throw new Error("静态图返回非图片：" + txt.slice(0, 200));
    }
    const buf = Buffer.from(await res.arrayBuffer());
    const outPath = a.out || path.join(process.cwd(), `amap-${Date.now()}.png`);
    fs.mkdirSync(path.dirname(outPath), { recursive: true });
    fs.writeFileSync(outPath, buf);
    return out({ path: outPath, bytes: buf.length, size: `${w}x${h}`, zoom: params.zoom, style: params.style });
  },
  async tiles(a) {
    const { style, z, x0, y0, x1, y1, out_dir } = a;
    const dir = out_dir;
    fs.mkdirSync(dir, { recursive: true });
    const urls = {
      normal: "https://webrd0{1-4}.is.autonavi.com/appmaptile?lang=zh_cn&size=1&scale=1&style=8&x={x}&y={y}&z={z}",
      satellite: "https://webst0{1-4}.is.autonavi.com/appmaptile?style=6&x={x}&y={y}&z={z}",
      labels: "https://webst0{1-4}.is.autonavi.com/appmaptile?style=8&x={x}&y={y}&z={z}",
      dark: "https://webrd0{1-4}.is.autonavi.com/appmaptile?lang=zh_cn&size=1&scale=1&style=7&x={x}&y={y}&z={z}",
    };
    const tpl = urls[style] || urls.normal;
    const written = [], missing = [];
    for (let x = x0; x <= x1; x++) {
      for (let y = y0; y <= y1; y++) {
        const srv = 1 + ((x + y) % 4);
        const url = tpl.replace("{1-4}", String(srv)).replace("{x}", String(x)).replace("{y}", String(y)).replace("{z}", String(z));
        try {
          const res = await fetch(url, { signal: AbortSignal.timeout(20000), headers: { "User-Agent": "Mozilla/5.0" } });
          if (!res.ok) throw new Error("HTTP " + res.status);
          const buf = Buffer.from(await res.arrayBuffer());
          if (buf.length < 100) throw new Error("empty");
          const p = path.join(dir, `${z}_${x}_${y}.png`);
          fs.writeFileSync(p, buf);
          written.push(p);
        } catch (e) {
          missing.push(`${x}/${y}: ${e.message}`);
        }
      }
    }
    return out({ style, z, requested: (x1 - x0 + 1) * (y1 - y0 + 1), written: written.length, out_dir: dir, missing });
  },
};

function send(obj) {
  process.stdout.write(JSON.stringify(obj) + "\n");
}

function reply(id, result) {
  send({ jsonrpc: "2.0", id, result });
}
function fail(id, code, message) {
  send({ jsonrpc: "2.0", id, error: { code, message } });
}

let buf = "";
let queue = Promise.resolve();
process.stdin.setEncoding("utf8");
process.stdin.resume();
process.stdin.on("data", (chunk) => {
  buf += chunk;
  let idx;
  while ((idx = buf.indexOf("\n")) >= 0) {
    const line = buf.slice(0, idx).trim();
    buf = buf.slice(idx + 1);
    if (!line) continue;
    let msg;
    try { msg = JSON.parse(line); } catch { continue; }
    queue = queue.then(() => handle(msg)).catch((e) => process.stderr.write("[amap-mcp] handler error: " + e + "\n"));
  }
});
process.stdin.on("end", () => { queue.then(() => process.exit(0)); });

async function handle(msg) {
  const { id, method, params } = msg;
  try {
    if (method === "initialize") {
      return reply(id, {
        protocolVersion: PROTOCOL,
        capabilities: { tools: { listChanged: false } },
        serverInfo: SERVER,
        instructions: KEY
          ? "高德地图工具已就绪。地理编码用 geocode，周边用 poi_around，沙盘底图用 static_map 或 tiles。"
          : "尚未配置高德 KEY：请在高德开放平台申请 Web服务 key，写入环境变量 AMAP_KEY，或保存到 ~/.dsh/amap.key 后重启。",
      });
    }
    if (method === "notifications/initialized") return;
    if (method === "ping") return reply(id, {});
    if (method === "tools/list") return reply(id, { tools: TOOLS });
    if (method === "tools/call") {
      const name = params?.name;
      const h = HANDLERS[name];
      if (!h) return fail(id, -32602, "未知工具: " + name);
      if (!KEY) return fail(id, -32000, "未配置 AMAP_KEY。申请地址 https://console.amap.com/dev/key/app ，写入环境变量 AMAP_KEY 或 ~/.dsh/amap.key。");
      const res = await h(params.arguments || {});
      return reply(id, res);
    }
    if (method === "resources/list") return reply(id, { resources: [] });
    if (method === "prompts/list") return reply(id, { prompts: [] });
    return fail(id, -32601, "未实现: " + method);
  } catch (e) {
    fail(id, -32000, String(e && e.message ? e.message : e));
  }
}

process.stderr.write(`[amap-mcp] ready key=${KEY ? "present" : "MISSING"}\n`);
