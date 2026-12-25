// 3D 办公室对外只有这一个入口。外面把状态传进来，这里只管画。
// 这个文件夹是软件里 3D 办公室引擎的原样副本，只有本文件为网页加了两处：onError 和 prepare。
import { World } from "./world.js";

const FRAME = 1 / 30; // 画面固定 30 帧：够顺，也不和采集、店铺窗口抢显卡
export const OFFICE_STYLES = ["loft", "tower", "neon", "cloud", "moon"];

export function hasWebgl2() {
  try {
    const gl = document.createElement("canvas").getContext("webgl2");
    gl?.getExtension("WEBGL_lose_context")?.loseContext();
    return !!gl;
  } catch {
    return false;
  }
}

export function createOffice(canvas, options) {
  const world = new World(canvas, options);
  let raf = 0;
  let last = 0;
  let running = false;
  let dead = false;
  let busy = 0;
  let count = 0;
  const step = (dt) => {
    world.advance(dt);
    const t0 = performance.now();
    world.render();
    busy += performance.now() - t0;
    count++;
    options.onFrame?.(world.anchors());
  };
  // 真的画不动（连续几秒明显达不到 30 帧）就自动换成流畅画质；后台被降频不算
  let slow = 0;
  const watch = (raw) => {
    if (world.level === "low" || document.hidden) return;
    slow = raw > 0.055 && raw < 0.4 ? slow + raw : Math.max(0, slow - raw);
    if (slow > 4) world.quality("low");
  };
  const loop = (now) => {
    if (!running) return;
    raf = requestAnimationFrame(loop);
    const raw = (now - last) / 1000;
    if (raw < FRAME * 0.9) return;
    last = now;
    watch(raw);
    // 官网版改动：画的过程中出错就停下来并告诉外面，不要每帧反复报错
    try {
      step(Math.min(0.1, raw));
    } catch (error) {
      api.stop();
      if (!options.onError) throw error;
      options.onError(error);
    }
  };
  const lost = (e) => {
    e.preventDefault();
    api.stop();
    if (!dead) options.onLost?.();
  };
  canvas.addEventListener("webglcontextlost", lost);
  const api = {
    setState({ people, paused, board }) {
      world.sim.setState(people, paused || world.frozen);
      world.dim = paused ? 0.5 : 1;
      world.setBoard(board);
    },
    setLook: (look) => world.setLook(look),
    setDark: (dark) => {
      world.dark = dark;
    },
    select(id) {
      world.selected = id ? world.sim.byId.get(id) || null : null;
    },
    lookAt(id) {
      const a = world.sim.byId.get(id);
      if (a) world.rig.look(a.visible ? a : a.desk);
    },
    home: () => world.rig.home(),
    outside: () => world.rig.outside(),
    tour: (onEnd) => world.rig.startTour(onEnd),
    stopTour: () => world.rig.stopTour(),
    setZoom: (on) => {
      world.rig.c.enableZoom = on;
    },
    pick(x, y) {
      const nx = (x / world.width) * 2 - 1;
      const ny = 1 - (y / world.height) * 2;
      const a = world.pick(nx, ny);
      if (a) return { kind: "employee", id: a.id };
      return world.pickApprovalDesk(nx, ny) ? { kind: "approvals" } : null;
    },
    resize: (w, h) => world.resize(w, h),
    start() {
      if (running || dead) return;
      running = true;
      last = performance.now();
      raf = requestAnimationFrame(loop);
    },
    stop() {
      running = false;
      cancelAnimationFrame(raf);
    },
    /**
     * 官网版新增：画之前先让显卡在后台把着色器编译好，返回 Promise。
     * 直接画的话，第一次打开时浏览器会卡住好几秒等编译。
     */
    prepare() {
      world.renderer.debug.checkShaderErrors = false; // 逐个查错也会卡住，网页上用不着
      world.advance(0);
      return world.renderer.compileAsync(world.scene, world.camera);
    },
    /** 只画一帧（减少动态效果时、测试时用） */
    step,
    stats() {
      const i = world.renderer.info;
      return {
        level: world.level,
        triangles: i.render.triangles,
        calls: i.render.calls,
        geometries: i.memory.geometries,
        textures: i.memory.textures,
        cpuMs: count ? busy / count : 0,
      };
    },
    dispose() {
      if (dead) return;
      dead = true;
      api.stop();
      canvas.removeEventListener("webglcontextlost", lost);
      world.dispose();
    },
  };
  return api;
}
