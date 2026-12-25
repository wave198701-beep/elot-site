(() => {
  const $ = (s) => document.querySelector(s);

  // 链接：config.js 里没填的，写明还没公开
  for (const p of document.querySelectorAll("[data-link]")) {
    const url = (window.SITE || {})[p.dataset.link];
    if (url && /^https:\/\//.test(url)) {
      const a = document.createElement("a");
      a.className = "btn";
      a.href = url;
      a.rel = "noopener";
      a.textContent = p.dataset.text;
      p.append(a);
    } else {
      p.className = "wait";
      p.textContent = "还没公开";
    }
  }

  const box = $("#office"),
    who = $("#who"),
    looks = $("#looks");
  const LOOKS = [
    ["loft", "原木屋顶"],
    ["tower", "科技高楼"],
    ["neon", "霓虹街区"],
    ["cloud", "云上平台"],
    ["moon", "月球基地"],
  ];
  const first = [who.children[0].textContent, who.children[1].textContent];
  const say = (a, b) => {
    who.children[0].textContent = a;
    who.children[1].textContent = b;
  };
  const onPick = (id) => {
    const row = id && document.querySelector(`#staff [data-id="${id}"]`);
    if (row) say(row.children[0].textContent, row.children[1].textContent);
    else say(...first);
  };
  const noOffice = () => {
    looks.remove();
    say("这就是软件里的办公室", "这台设备打不开 3D，先看图片。画面里是示例数据。");
  };

  const start = () => {
    const demo = window.OfficeDemo;
    let ok = false;
    try {
      ok = !!demo && demo.supported();
    } catch {
      ok = false;
    }
    if (!ok) return noOffice();

    const night = matchMedia("(prefers-color-scheme: dark)");
    let office = null;
    try {
      office = demo.mount(box, { dark: night.matches, onReady() {}, onFail: noOffice, onPick });
    } catch {
      return noOffice();
    }
    night.addEventListener?.("change", (e) => office.setDark(e.matches));

    for (const [id, name] of LOOKS) {
      const b = document.createElement("button");
      b.type = "button";
      b.textContent = name;
      b.setAttribute("aria-pressed", String(id === "loft"));
      b.onclick = () => {
        office.setStyle(id);
        office.home(); // 转到背面时招牌是反的，换外观先回到正面
        for (const x of looks.children) x.setAttribute("aria-pressed", String(x === b));
      };
      looks.append(b);
    }
  };
  // 先让文字和图片显示出来，再启动 3D
  requestAnimationFrame(() => setTimeout(start, 60));
})();
