// 官网首页的 3D 办公室：把软件里的办公室引擎包成一个普通脚本，挂在 window.OfficeDemo 上。
// 画面和软件里是同一套引擎，人物状态是写死的示例数据，不联网、不读任何文件。
//
//   const demo = OfficeDemo.mount(容器, { onReady, onFail, onPick, dark });
//   demo.setStyle("neon"); demo.outside(); demo.tour(结束时调用); demo.dispose();
//
// 容器要有 CSS 尺寸，并且是定位元素（relative / absolute）。同一时间只支持一个办公室。
import { createOffice, hasWebgl2, OFFICE_STYLES } from "./engine/index.js";

// ---------- 示例数据 ----------
const PEOPLE = [
  { id: "manager", name: "AI 店长", status: "idle" },
  { id: "analyst", name: "数据分析师", status: "running", detail: "采集昨天数据" },
  { id: "competitor", name: "竞品盯防员", status: "idle" },
  { id: "service", name: "评价与客服专员", status: "waiting" },
  { id: "finance", name: "订单与财务专员", status: "idle" },
  { id: "ops", name: "商品运营", status: "waiting" },
  { id: "price", name: "价格与活动专员", status: "idle" },
  { id: "design", name: "美工设计", status: "request" },
];
const TEXT = {
  idle: "在岗",
  running: "进行中",
  waiting: "等你批 1 件",
  request: "你发起才干活",
};
/** 画在墙上白底大屏里的颜色，和软件一致 */
const COLOR = { idle: "#2E8B57", running: "#2673C4", waiting: "#C56A00", request: "#2E8B57" };

const lookOf = (style) => ({ style, name: "波动数字电商", slogan: "AI 自动化电商" });
const LABELS = {
  desk: "审批台",
  booth: "电话间",
  poster: { a: "每一步都有记录", b: "改店铺的事，先等你批" },
};
const STATE = {
  paused: false,
  people: PEOPLE.map(({ id, status }) => ({
    id,
    status,
    waiting: status === "waiting" ? 1 : 0,
    finished: false,
  })),
  board: {
    title: "今天",
    note: "示例数据",
    counts: [
      { label: "今天完成", value: 11, color: "#2E8B57" },
      { label: "要你处理", value: 0, color: "#C56A00" },
      { label: "进行中", value: 1, color: "#2673C4" },
      { label: "今天失败", value: 0, color: "#CF3A31" },
    ],
    people: PEOPLE.map(({ name, status }) => ({ name, text: TEXT[status], color: COLOR[status] })),
  },
};

// ---------- 画面精细度 ----------
const ENGINE_RATIO = 1.25; // 引擎自己的上限（world.js 的 PIXEL_RATIO.mid）
const MAX_PIXELS = 2.3e6; // 再大的画面也不超过约 1080p，集成显卡才跑得顺
const NARROW = 600; // 小于这个宽度：只给忙着的人挂名牌

/** 等浏览器空下来 */
const idle = () =>
  new Promise((resolve) => {
    if (globalThis.requestIdleCallback) requestIdleCallback(resolve, { timeout: 800 });
    else setTimeout(resolve, 200);
  });

/** 调用页面给的回调。页面自己的代码出错照常报到控制台，但不算 3D 出错 */
function tell(fn, ...args) {
  try {
    fn?.(...args);
  } catch (error) {
    setTimeout(() => {
      throw error;
    });
  }
}

/** 每个 CSS 像素画几个点 */
function pixelRatio(w, h) {
  return Math.min(globalThis.devicePixelRatio || 1, 1.5, Math.sqrt(MAX_PIXELS / (w * h)));
}

// ---------- 样式 ----------
const CSS = `
.od-root{position:absolute;inset:0;overflow:hidden;isolation:isolate;-webkit-user-select:none;user-select:none;
  --od-bg:#fff;--od-ink:#1c2329;--od-line:rgba(28,35,41,.14);--od-hot:var(--od-accent,#e8692a);
  --od-running:#1f63ad;--od-waiting:#a35200;--od-idle:#2e8b57}
.od-root.od-dark{--od-bg:#1d2229;--od-ink:#f1f4f7;--od-line:rgba(255,255,255,.16);
  --od-running:#7dbbff;--od-waiting:#ffb454;--od-idle:#4fc685}
.od-canvas{position:absolute;inset:0;width:100%;height:100%;display:block;opacity:0;cursor:grab;outline:0;
  -webkit-tap-highlight-color:transparent;transition:opacity .4s ease-out}
.od-canvas.od-hover{cursor:pointer}
.od-canvas:active{cursor:grabbing}
.od-ready .od-canvas{opacity:1}
.od-tags{position:absolute;inset:0;pointer-events:none;opacity:0;transition:opacity .25s ease-out}
.od-ready.od-inside .od-tags{opacity:1}
.od-tag{position:absolute;left:0;top:0;box-sizing:border-box;visibility:hidden;padding:4px 9px;border-radius:8px;
  border:1px solid var(--od-line);background:var(--od-bg);color:var(--od-ink);box-shadow:0 2px 8px rgba(10,16,24,.18);
  font-size:13px;line-height:18px;letter-spacing:0;text-align:left;white-space:nowrap;will-change:transform}
.od-tag.od-selected{border-color:var(--od-hot);box-shadow:0 0 0 1px var(--od-hot),0 2px 10px rgba(10,16,24,.24);z-index:1}
.od-name{display:flex;align-items:center;gap:6px;font-weight:600}
.od-dot{flex:none;width:7px;height:7px;border-radius:50%;background:var(--od-idle)}
.od-text{display:none;font-size:12px;line-height:17px}
.od-running .od-dot{background:var(--od-running)}
.od-waiting .od-dot{background:var(--od-waiting)}
.od-running .od-text{display:block;color:var(--od-running)}
.od-waiting .od-text{display:block;color:var(--od-waiting)}
.od-narrow .od-tag{padding:2px 7px;font-size:12px;line-height:17px;border-radius:7px}
.od-narrow .od-text{display:none}
.od-narrow .od-tag:not(.od-running,.od-waiting,.od-selected){display:none}
@media (prefers-reduced-motion:reduce){.od-canvas,.od-tags{transition:none}}
`;
function addStyles() {
  if (document.getElementById("od-styles")) return;
  const el = document.createElement("style");
  el.id = "od-styles";
  el.textContent = CSS;
  document.head.append(el);
}

// ---------- 名牌 ----------
const GAP = 4;
/** 名牌放哪：默认在头顶；被挡住就挪到挡它的那块上面，上面没地方再放下面；都放不下就不显示。 */
function placeTags(boxes, width, height) {
  const done = [];
  for (const b of boxes.sort((p, q) => q.y - p.y)) {
    const x = Math.max(b.w / 2 + GAP, Math.min(width - b.w / 2 - GAP, b.x));
    const top = b.h + GAP;
    const want = Math.max(top, b.y);
    const near = done.filter((q) => Math.abs(q.x - x) < (q.w + b.w) / 2 + GAP);
    const fits = (y) =>
      y >= top &&
      y <= height - GAP &&
      near.every((q) => y <= q.y - q.h - GAP || y - b.h >= q.y + GAP);
    let best = null;
    let cost = 1e9;
    for (const y of [want, ...near.flatMap((q) => [q.y - q.h - GAP, q.y + b.h + GAP])]) {
      const c = y > want ? (y - want) * 2 : want - y;
      if (c < cost && fits(y)) {
        best = y;
        cost = c;
      }
    }
    if (best !== null) done.push({ ...b, x, y: best });
  }
  return done;
}

class Tags {
  constructor(root) {
    this.layer = document.createElement("div");
    this.layer.className = "od-tags";
    this.layer.setAttribute("aria-hidden", "true");
    this.items = new Map();
    for (const p of PEOPLE) {
      const el = document.createElement("div");
      el.className = `od-tag od-${p.status}`;
      const name = document.createElement("div");
      name.className = "od-name";
      const dot = document.createElement("span");
      dot.className = "od-dot";
      name.append(dot, p.name);
      const text = document.createElement("div");
      text.className = "od-text";
      text.textContent = p.detail ? `${TEXT[p.status]} · ${p.detail}` : TEXT[p.status];
      el.append(name, text);
      this.layer.append(el);
      this.items.set(p.id, { el, x: 0, y: 0, w: 0, h: 0, lift: null, shown: false });
    }
    root.append(this.layer);
  }
  /** 名牌大小变了（宽窄切换、选中、字体加载完）才重新量，不要每帧读布局 */
  measure() {
    for (const t of this.items.values()) {
      t.w = t.el.offsetWidth;
      t.h = t.el.offsetHeight;
    }
  }
  select(id) {
    for (const [key, t] of this.items) t.el.classList.toggle("od-selected", key === id);
    this.measure();
  }
  /** 把名牌挪到人物头顶 */
  move(anchors, width, height, smooth) {
    const boxes = [];
    for (const a of anchors) {
      const t = this.items.get(a.id);
      if (t?.w && a.inView) boxes.push({ id: a.id, x: a.x, y: a.y, w: t.w, h: t.h, from: a.y });
    }
    const seen = new Set();
    for (const { id, x, y, from } of placeTags(boxes, width, height)) {
      const t = this.items.get(id);
      seen.add(id);
      // 紧跟着人走，只有「让位」的那段距离慢慢变，免得两块名牌交换位置时跳一下
      const lift = y - from;
      const far = t.lift === null || !t.shown || !smooth;
      t.lift = far ? lift : t.lift + (lift - t.lift) * 0.3;
      if (Math.abs(lift - t.lift) < 0.5) t.lift = lift;
      t.x = Math.round(x - t.w / 2);
      t.y = Math.round(from + t.lift - t.h);
      t.el.style.transform = `translate(${t.x}px,${t.y}px)`;
      this.#show(t, true);
    }
    for (const [id, t] of this.items) if (!seen.has(id)) this.#show(t, false);
  }
  /** 这个点落在谁的名牌上；名牌本身不接鼠标，这样在名牌上也能拖动、滚动 */
  at(x, y) {
    for (const [id, t] of this.items)
      if (t.shown && x >= t.x && x <= t.x + t.w && y >= t.y && y <= t.y + t.h) return id;
    return null;
  }
  #show(t, on) {
    if (t.shown === on) return;
    t.shown = on;
    t.el.style.visibility = on ? "visible" : "hidden";
  }
}

// ---------- 对外 ----------
let webgl2;
const supported = () => (webgl2 ??= hasWebgl2());
let current = null; // 引擎里有几份全局数据（灯光、外观），两个办公室会互相影响

function mount(container, opts = {}) {
  current?.dispose();
  addStyles();
  const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const root = document.createElement("div");
  root.className = "od-root od-inside";
  const canvas = document.createElement("canvas");
  canvas.className = "od-canvas";
  canvas.setAttribute("role", "img");
  canvas.setAttribute("aria-label", "3D 办公室示例：8 位数字员工，1 位进行中，2 位等你批");
  root.append(canvas);
  const tags = new Tags(root);
  container.append(root);

  let office = null;
  let ready = false; // 第一帧已经画出来
  let preparing = 0; // 正在后台编译着色器：先不画，保留上一帧
  let gone = false;
  let style = "loft";
  let dark = !!opts.dark;
  let selected = null;
  let view = "in"; // in 看办公室 / out 看外面 / tour 参观
  let tourEnd = null;
  let tourTimer = 0;
  let onScreen = true;
  let picking = false;
  let size = { w: 0, h: 0 };
  let scale = 1; // 传给引擎的尺寸 = CSS 尺寸 × scale，用来控制实际画多少像素
  let waiting = []; // 第一帧之前收到的操作
  root.classList.toggle("od-dark", dark);

  const setView = (next) => {
    view = next;
    root.classList.toggle("od-inside", next === "in");
  };
  /** 参观被别的操作打断时，也要告诉外面「参观结束了」 */
  const endTour = () => {
    clearTimeout(tourTimer);
    const end = tourEnd;
    tourEnd = null;
    tell(end);
  };
  /** 还没准备好就先记下，准备好以后按顺序补做；中途出错按打不开处理 */
  const run = (fn) => {
    if (gone) return;
    if (!ready) {
      waiting.push(fn);
      return;
    }
    try {
      fn();
    } catch (error) {
      fail(error);
    }
  };
  const sync = () => {
    if (!ready) return;
    if (onScreen && !document.hidden && !preparing) office.start();
    else office.stop();
  };
  let round = 0;
  /** 新画面用到的着色器编译好以后再接着画，页面不会卡在等编译上 */
  const prepare = async (then) => {
    const mine = ++round;
    preparing = mine;
    sync();
    try {
      await office.prepare();
      if (gone || mine !== round) return;
      preparing = 0;
      then?.();
      if (gone || mine !== round) return; // 刚补做的操作里又换了外观
      office.step(0.05);
      sync();
    } catch (error) {
      fail(error);
    }
  };

  // ---------- 建立与尺寸 ----------
  let booting = false;
  const boot = async () => {
    booting = true;
    // 建场景要占用主线程一两秒：先让页面把文字和封面图画出来
    await idle();
    if (gone) return;
    if (!supported()) throw new Error("WebGL2 不可用");
    await idle();
    if (gone) return;
    office = createOffice(canvas, {
      look: lookOf(style),
      dark,
      frozen: still,
      labels: LABELS,
      onFrame(anchors) {
        if (view !== "in") return;
        for (const a of anchors) {
          a.x /= scale;
          a.y /= scale;
        }
        tags.move(anchors, size.w, size.h, !still);
      },
      onLost: () => fail(new Error("3D 画面中断")),
      onError: fail,
    });
    // 引擎的镜头控制会关掉触摸滚动；这里放开上下滑动和双指缩放页面，只留左右拖动给镜头
    canvas.style.touchAction = "pan-y pinch-zoom";
    applySize();
    office.setState(STATE);
    prepare(() => {
      office.step(0.05);
      ready = true;
      const todo = waiting;
      waiting = [];
      for (const fn of todo) run(fn);
      if (gone) return;
      root.classList.add("od-ready");
      tell(opts.onReady);
    });
  };
  const applySize = () => {
    const { w, h } = size;
    root.classList.toggle("od-narrow", w < NARROW);
    tags.measure();
    scale = pixelRatio(w, h) / Math.min(globalThis.devicePixelRatio || 1, ENGINE_RATIO);
    office.resize(w * scale, h * scale);
  };
  const resized = () => {
    const w = container.clientWidth;
    const h = container.clientHeight;
    if (gone || !w || !h || (w === size.w && h === size.h)) return;
    const before = size.w / size.h;
    size = { w, h };
    try {
      if (!office) {
        if (!booting) boot().catch(fail);
        return;
      }
      applySize();
      // 横竖屏切换这类大变化：重新对准，否则办公室会跑出画面
      if (view === "in" && Math.abs(w / h / before - 1) > 0.2) office.home();
      if (ready) office.step(0); // 改尺寸会清空画布，马上补一帧，免得闪一下
    } catch (error) {
      fail(error);
    }
  };
  const sizes = new ResizeObserver(resized);
  sizes.observe(container);
  const seen = new IntersectionObserver((entries) => {
    onScreen = entries.at(-1).isIntersecting;
    sync();
  });
  seen.observe(container);
  document.addEventListener("visibilitychange", sync);
  document.fonts?.ready.then(() => !gone && tags.measure());

  // ---------- 点人 ----------
  const mark = (id) => {
    selected = id;
    tags.select(id);
    run(() => office.select(id));
  };
  /** 鼠标或手指点着谁：先看名牌，再看人 */
  const personAt = (e) => {
    // 页面可能用 transform 缩放过，按实际显示的比例换算
    const box = canvas.getBoundingClientRect();
    const x = ((e.clientX - box.left) / box.width) * size.w;
    const y = ((e.clientY - box.top) / box.height) * size.h;
    const tag = tags.at(x, y);
    if (tag) return tag;
    const hit = office.pick(x * scale, y * scale);
    return hit?.kind === "employee" ? hit.id : null;
  };
  canvas.addEventListener("pointermove", (e) => {
    if (e.pointerType !== "mouse" || e.buttons || !ready) return;
    run(() => canvas.classList.toggle("od-hover", view === "in" && !!personAt(e)));
  });
  let down = null;
  canvas.addEventListener("pointerdown", (e) => {
    down = e.isPrimary && e.button === 0 ? [e.clientX, e.clientY] : null;
  });
  canvas.addEventListener("pointercancel", () => {
    down = null;
  });
  canvas.addEventListener("pointerup", (e) => {
    const click = down && Math.hypot(down[0] - e.clientX, down[1] - e.clientY) < 6;
    down = null;
    if (!click || !ready || view !== "in") return;
    run(() => {
      const id = personAt(e);
      if (id === selected) return;
      mark(id);
      picking = true;
      tell(opts.onPick, id);
      picking = false;
    });
  });

  // ---------- 收尾 ----------
  function dispose() {
    if (gone) return;
    gone = true;
    if (current === handle) current = null;
    clearTimeout(tourTimer);
    tourEnd = null;
    waiting = [];
    sizes.disconnect();
    seen.disconnect();
    document.removeEventListener("visibilitychange", sync);
    try {
      office?.dispose();
    } catch {
      // 显卡已经断开时释放会报错，没有东西可以再释放了
    }
    office = null;
    root.remove();
  }
  function fail(error) {
    if (gone) return;
    console.warn("[office-demo] 3D 办公室打不开：", error);
    dispose();
    tell(opts.onFail);
  }

  const handle = {
    setStyle(next) {
      if (!OFFICE_STYLES.includes(next)) return;
      style = next;
      run(() => {
        if (view === "tour") handle.stopTour();
        office.setLook(lookOf(next));
        prepare();
      });
    },
    setDark(on) {
      dark = !!on;
      root.classList.toggle("od-dark", dark);
      run(() => office.setDark(!!on));
    },
    home() {
      run(() => {
        office.home();
        setView("in");
        endTour();
      });
    },
    outside() {
      run(() => {
        office.outside();
        setView("out");
        endTour();
      });
    },
    tour(onEnd) {
      run(() => {
        endTour();
        setView("tour");
        tourEnd = onEnd || null;
        // 系统设了「减少动态效果」：不飞，只切到外面看一眼再切回来
        if (still) {
          office.outside();
          tourTimer = setTimeout(handle.home, 2500);
          return;
        }
        office.tour(() => {
          setView("in");
          endTour();
        });
      });
    },
    stopTour() {
      run(() => {
        if (view !== "tour") return;
        if (still) handle.home();
        else office.stopTour();
      });
    },
    /** 选中一位员工并把镜头转过去；在画面里直接点人时镜头不动 */
    select(id) {
      const person = PEOPLE.some((p) => p.id === id) ? id : null;
      if (picking && person === selected) return;
      mark(person);
      if (!person) return;
      run(() => {
        office.lookAt(person);
        setView("in");
        endTour();
      });
    },
    dispose,
  };
  current = handle;
  return handle;
}

window.OfficeDemo = { supported, mount };
