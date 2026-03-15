import { ref as E, computed as $, defineComponent as J, onMounted as Z, onUnmounted as ee, openBlock as f, createElementBlock as h, createElementVNode as t, withModifiers as C, normalizeStyle as R, Fragment as N, renderList as A, normalizeClass as q, toDisplayString as S, createCommentVNode as z, unref as M } from "vue";
import { defineStore as te } from "pinia";
function Q() {
  return "el-" + Date.now().toString(36) + Math.random().toString(36).substr(2, 9);
}
function V() {
  return "page-" + Date.now().toString(36) + Math.random().toString(36).substr(2, 9);
}
function ne() {
  return "program-" + Date.now().toString(36) + Math.random().toString(36).substr(2, 9);
}
const T = te("editor", () => {
  const i = E({
    id: ne(),
    name: "未命名节目",
    pages: [{
      id: V(),
      name: "页面 1",
      width: 1920,
      height: 1080,
      background: "#000000",
      transition: "none",
      elements: []
    }],
    currentPageIndex: 0
  }), n = E(null), o = E(0), g = E(1), a = E({
    past: [],
    future: []
  }), d = $(() => i.value.pages[o.value]), e = $(() => !n.value || !d.value ? null : d.value.elements.find((u) => u.id === n.value) || null);
  function s() {
    a.value.past.push(JSON.parse(JSON.stringify(i.value))), a.value.past.length > 50 && a.value.past.shift(), a.value.future = [];
  }
  function p() {
    if (a.value.past.length === 0) return;
    const u = a.value.past.pop();
    a.value.future.push(JSON.parse(JSON.stringify(i.value))), i.value = u;
  }
  function c() {
    if (a.value.future.length === 0) return;
    const u = a.value.future.pop();
    a.value.past.push(JSON.parse(JSON.stringify(i.value))), i.value = u;
  }
  function y(u) {
    d.value.elements.push(u), n.value = u.id;
  }
  function b(u, I) {
    const w = d.value.elements.findIndex((l) => l.id === u);
    w !== -1 && (d.value.elements[w] = { ...d.value.elements[w], ...I });
  }
  function _(u) {
    d.value.elements = d.value.elements.filter((I) => I.id !== u), n.value === u && (n.value = null);
  }
  function m(u) {
    n.value = u;
  }
  function P(u, I) {
    const w = d.value.elements, l = w.findIndex((v) => v.id === u);
    l !== -1 && (I === "up" && l < w.length - 1 ? [w[l], w[l + 1]] = [w[l + 1], w[l]] : I === "down" && l > 0 && ([w[l], w[l - 1]] = [w[l - 1], w[l]]), w.forEach((v, x) => v.zIndex = x));
  }
  function Y() {
    const u = {
      id: V(),
      name: `页面 ${i.value.pages.length + 1}`,
      width: 1920,
      height: 1080,
      background: "#000000",
      transition: "none",
      elements: []
    };
    i.value.pages.push(u), o.value = i.value.pages.length - 1;
  }
  function L(u) {
    i.value.pages.length <= 1 || (i.value.pages.splice(u, 1), o.value >= i.value.pages.length && (o.value = i.value.pages.length - 1));
  }
  function O(u) {
    const I = i.value.pages[u], w = {
      ...JSON.parse(JSON.stringify(I)),
      id: V(),
      name: `${I.name} (副本)`
    };
    w.elements.forEach((l) => l.id = Q()), i.value.pages.splice(u + 1, 0, w), o.value = u + 1;
  }
  function U(u) {
    o.value = u, n.value = null;
  }
  function W(u, I) {
    i.value.pages[u] = { ...i.value.pages[u], ...I };
  }
  function j(u) {
    i.value.name = u;
  }
  function D() {
    return JSON.stringify(i.value, null, 2);
  }
  function B(u) {
    try {
      const I = JSON.parse(u);
      i.value = I, n.value = null, o.value = 0, a.value = { past: [], future: [] };
    } catch (I) {
      console.error("Invalid JSON:", I);
    }
  }
  return {
    program: i,
    selectedElementId: n,
    selectedPageIndex: o,
    zoom: g,
    history: a,
    currentPage: d,
    selectedElement: e,
    addElement: y,
    updateElement: b,
    deleteElement: _,
    selectElement: m,
    moveElement: P,
    addPage: Y,
    deletePage: L,
    copyPage: O,
    selectPage: U,
    updatePage: W,
    setProgramName: j,
    exportJSON: D,
    importJSON: B,
    undo: p,
    redo: c,
    saveHistory: s
  };
}), le = ["onMousedown"], oe = ["src"], se = ["src", "autoplay", "loop", "muted"], ae = /* @__PURE__ */ J({
  __name: "EditorCanvas",
  setup(i) {
    const n = T(), o = E(), g = E(1), a = E(!1), d = E(!1), e = E({ x: 0, y: 0, elX: 0, elY: 0 }), s = E(""), p = E({ x: 0, y: 0, width: 0, height: 0, elX: 0, elY: 0 }), c = $(() => n.currentPage), y = $(() => n.selectedElementId), b = $(() => c.value ? {
      width: c.value.width + "px",
      height: c.value.height + "px",
      transform: `scale(${g.value})`,
      transformOrigin: "top left"
    } : {}), _ = $(() => c.value ? {
      background: c.value.background
    } : {});
    function m(l) {
      return {
        left: l.x + "px",
        top: l.y + "px",
        width: l.width + "px",
        height: l.height + "px",
        zIndex: l.zIndex,
        opacity: l.opacity,
        transform: `rotate(${l.rotation}deg)`
      };
    }
    function P(l) {
      return {
        fontFamily: l.fontFamily,
        fontSize: l.fontSize + "px",
        fontWeight: l.fontWeight,
        color: l.color,
        textAlign: l.textAlign,
        lineHeight: l.lineHeight,
        width: "100%",
        height: "100%",
        display: "flex",
        alignItems: "center",
        justifyContent: l.textAlign === "left" ? "flex-start" : l.textAlign === "right" ? "flex-end" : "center"
      };
    }
    function Y(l) {
      return {
        background: l.fill,
        border: l.border,
        borderRadius: l.borderRadius + "px",
        width: "100%",
        height: "100%"
      };
    }
    function L(l) {
      return {
        background: l.fill,
        border: l.border,
        borderRadius: "50%",
        width: "100%",
        height: "100%"
      };
    }
    function O() {
      n.selectElement(null);
    }
    function U(l, v) {
      n.selectElement(v.id), a.value = !0, e.value = {
        x: l.clientX,
        y: l.clientY,
        elX: v.x,
        elY: v.y
      };
    }
    function W(l) {
      if (a.value && y.value) {
        const v = (l.clientX - e.value.x) / g.value, x = (l.clientY - e.value.y) / g.value;
        n.updateElement(y.value, {
          x: Math.round(e.value.elX + v),
          y: Math.round(e.value.elY + x)
        });
      }
      if (d.value && y.value) {
        const v = (l.clientX - p.value.x) / g.value, x = (l.clientY - p.value.y) / g.value;
        let r = p.value.width, k = p.value.height, H = p.value.elX, F = p.value.elY;
        s.value.includes("e") && (r += v), s.value.includes("w") && (r -= v, H = p.value.elX + v), s.value.includes("s") && (k += x), s.value.includes("n") && (k -= x, F = p.value.elY + x), n.updateElement(y.value, {
          width: Math.max(20, Math.round(r)),
          height: Math.max(20, Math.round(k)),
          x: Math.round(H),
          y: Math.round(F)
        });
      }
    }
    function j() {
      (a.value || d.value) && n.saveHistory(), a.value = !1, d.value = !1;
    }
    function D(l, v) {
      const x = n.selectedElement;
      x && (d.value = !0, s.value = v, p.value = {
        x: l.clientX,
        y: l.clientY,
        width: x.width,
        height: x.height,
        elX: x.x,
        elY: x.y
      });
    }
    function B(l) {
      l.preventDefault();
    }
    function u(l) {
      var G, K;
      l.preventDefault();
      const v = (G = l.dataTransfer) == null ? void 0 : G.getData("elementType");
      if (!v || !c.value || !o.value) return;
      const x = o.value.getBoundingClientRect(), r = ((K = l.target.closest(".editor-canvas")) == null ? void 0 : K.getBoundingClientRect()) || x, k = Math.round((l.clientX - r.left) / g.value), H = Math.round((l.clientY - r.top) / g.value), F = I(v, k, H);
      n.addElement(F), n.saveHistory();
    }
    function I(l, v, x) {
      var k;
      const r = {
        id: Q(),
        x: v,
        y: x,
        zIndex: ((k = c.value) == null ? void 0 : k.elements.length) || 0,
        visible: !0,
        rotation: 0,
        opacity: 1
      };
      switch (l) {
        case "image":
          return { ...r, type: "image", src: "", width: 300, height: 200, borderRadius: 0 };
        case "text":
          return { ...r, type: "text", content: "文字", width: 200, height: 50, fontFamily: "Arial", fontSize: 24, fontWeight: 400, color: "#ffffff", textAlign: "center", lineHeight: 1.5 };
        case "rect":
          return { ...r, type: "rect", width: 200, height: 150, fill: "#409eff", border: "none", borderRadius: 0 };
        case "circle":
          return { ...r, type: "circle", width: 150, height: 150, fill: "#67c23a", border: "none" };
        case "video":
          return { ...r, type: "video", src: "", width: 400, height: 300, autoplay: !0, loop: !0, muted: !0 };
      }
    }
    function w() {
      if (!o.value || !c.value) return;
      const l = o.value, v = 40, x = l.clientWidth - v * 2, r = l.clientHeight - v * 2, k = x / c.value.width, H = r / c.value.height;
      g.value = Math.min(k, H, 1);
    }
    return Z(() => {
      w(), window.addEventListener("resize", w);
    }), ee(() => {
      window.removeEventListener("resize", w);
    }), (l, v) => {
      var x;
      return f(), h("div", {
        class: "editor-canvas-wrapper",
        ref_key: "wrapperRef",
        ref: o
      }, [
        t("div", {
          class: "editor-canvas",
          style: R(b.value),
          onMousedown: C(O, ["self"]),
          onMousemove: W,
          onMouseup: j,
          onMouseleave: j,
          onDragover: B,
          onDrop: u
        }, [
          t("div", {
            class: "canvas-background",
            style: R(_.value)
          }, null, 4),
          (f(!0), h(N, null, A((x = c.value) == null ? void 0 : x.elements, (r) => (f(), h("div", {
            key: r.id,
            class: q(["canvas-element", { selected: r.id === y.value, hidden: !r.visible }]),
            style: R(m(r)),
            onMousedown: C((k) => U(k, r), ["stop"])
          }, [
            r.type === "image" ? (f(), h("img", {
              key: 0,
              src: r.src,
              style: R({ borderRadius: r.borderRadius + "px" }),
              draggable: "false"
            }, null, 12, oe)) : r.type === "text" ? (f(), h("div", {
              key: 1,
              class: "text-content",
              style: R(P(r))
            }, S(r.content), 5)) : r.type === "rect" ? (f(), h("div", {
              key: 2,
              class: "rect-content",
              style: R(Y(r))
            }, null, 4)) : r.type === "circle" ? (f(), h("div", {
              key: 3,
              class: "circle-content",
              style: R(L(r))
            }, null, 4)) : r.type === "video" ? (f(), h("video", {
              key: 4,
              src: r.src,
              autoplay: r.autoplay,
              loop: r.loop,
              muted: r.muted,
              draggable: "false"
            }, null, 8, se)) : z("", !0),
            r.id === y.value ? (f(), h(N, { key: 5 }, [
              v[4] || (v[4] = t("div", { class: "selection-border" }, null, -1)),
              t("div", {
                class: "resize-handle nw",
                onMousedown: v[0] || (v[0] = C((k) => D(k, "nw"), ["stop"]))
              }, null, 32),
              t("div", {
                class: "resize-handle ne",
                onMousedown: v[1] || (v[1] = C((k) => D(k, "ne"), ["stop"]))
              }, null, 32),
              t("div", {
                class: "resize-handle sw",
                onMousedown: v[2] || (v[2] = C((k) => D(k, "sw"), ["stop"]))
              }, null, 32),
              t("div", {
                class: "resize-handle se",
                onMousedown: v[3] || (v[3] = C((k) => D(k, "se"), ["stop"]))
              }, null, 32)
            ], 64)) : z("", !0)
          ], 46, le))), 128))
        ], 36)
      ], 512);
    };
  }
}), X = (i, n) => {
  const o = i.__vccOpts || i;
  for (const [g, a] of n)
    o[g] = a;
  return o;
}, ie = /* @__PURE__ */ X(ae, [["__scopeId", "data-v-ba5c3174"]]), ue = { class: "editor-toolbar" }, re = { class: "toolbar-left" }, de = ["value"], ve = { class: "toolbar-center" }, pe = ["disabled"], ce = ["disabled"], ge = { class: "toolbar-right" }, ye = { class: "resolution-selector" }, fe = ["value"], he = ["value"], me = /* @__PURE__ */ J({
  __name: "EditorToolbar",
  setup(i) {
    const n = T(), o = E(), g = $(() => n.program), a = $(() => n.selectedPageIndex), d = $(() => n.history), e = [
      { label: "1920×1080", width: 1920, height: 1080, value: 0 },
      { label: "3840×2160", width: 3840, height: 2160, value: 1 },
      { label: "1366×768", width: 1366, height: 768, value: 2 },
      { label: "1280×720", width: 1280, height: 720, value: 3 }
    ];
    function s(b) {
      const _ = parseInt(b.target.value);
      if (_ === -1) {
        const m = prompt("请输入宽度:", "1920"), P = prompt("请输入高度:", "1080");
        m && P && (n.saveHistory(), n.updatePage(n.selectedPageIndex, {
          width: parseInt(m),
          height: parseInt(P)
        }));
      } else {
        const m = e[_];
        m && (n.saveHistory(), n.updatePage(n.selectedPageIndex, {
          width: m.width,
          height: m.height
        }));
      }
    }
    function p() {
      const b = n.exportJSON(), _ = new Blob([b], { type: "application/json" }), m = URL.createObjectURL(_), P = document.createElement("a");
      P.href = m, P.download = `${n.program.name}.json`, P.click(), URL.revokeObjectURL(m);
    }
    function c() {
      var b;
      (b = o.value) == null || b.click();
    }
    function y(b) {
      var m;
      const _ = (m = b.target.files) == null ? void 0 : m[0];
      if (_) {
        const P = new FileReader();
        P.onload = (Y) => {
          var O;
          const L = (O = Y.target) == null ? void 0 : O.result;
          n.importJSON(L);
        }, P.readAsText(_);
      }
    }
    return (b, _) => (f(), h("div", ue, [
      t("div", re, [
        t("input", {
          type: "text",
          class: "program-name",
          value: g.value.name,
          onInput: _[0] || (_[0] = (m) => M(n).setProgramName(m.target.value)),
          placeholder: "节目名称"
        }, null, 40, de)
      ]),
      t("div", ve, [
        t("button", {
          onClick: _[1] || (_[1] = (m) => M(n).undo()),
          disabled: d.value.past.length === 0,
          title: "撤销"
        }, "↩️ 撤销", 8, pe),
        t("button", {
          onClick: _[2] || (_[2] = (m) => M(n).redo()),
          disabled: d.value.future.length === 0,
          title: "重做"
        }, "↪️ 重做", 8, ce)
      ]),
      t("div", ge, [
        t("div", ye, [
          _[4] || (_[4] = t("label", null, "分辨率:", -1)),
          t("select", {
            value: a.value,
            onChange: s
          }, [
            (f(), h(N, null, A(e, (m) => t("option", {
              key: m.label,
              value: m.value
            }, S(m.label) + " (" + S(m.width) + "×" + S(m.height) + ") ", 9, he)), 64)),
            _[3] || (_[3] = t("option", { value: "-1" }, "自定义", -1))
          ], 40, fe)
        ]),
        t("button", { onClick: p }, "📤 导出"),
        t("button", { onClick: c }, "📥 导入"),
        t("input", {
          ref_key: "fileInput",
          ref: o,
          type: "file",
          accept: ".json",
          style: { display: "none" },
          onChange: y
        }, null, 544)
      ])
    ]));
  }
}), be = /* @__PURE__ */ X(me, [["__scopeId", "data-v-674a7139"]]), _e = { class: "component-panel" }, we = { class: "component-list" }, xe = ["onDragstart"], ke = { class: "component-icon" }, Ie = { class: "component-name" }, $e = /* @__PURE__ */ J({
  __name: "ComponentPanel",
  setup(i) {
    const n = [
      { type: "image", name: "图片", icon: "🖼️" },
      { type: "text", name: "文字", icon: "📝" },
      { type: "rect", name: "矩形", icon: "⬜" },
      { type: "circle", name: "圆形", icon: "⭕" },
      { type: "video", name: "视频", icon: "🎬" }
    ];
    function o(g, a) {
      var d;
      (d = g.dataTransfer) == null || d.setData("elementType", a);
    }
    return (g, a) => (f(), h("div", _e, [
      a[0] || (a[0] = t("h3", null, "组件库", -1)),
      t("div", we, [
        (f(), h(N, null, A(n, (d) => t("div", {
          key: d.type,
          class: "component-item",
          draggable: "true",
          onDragstart: (e) => o(e, d.type)
        }, [
          t("span", ke, S(d.icon), 1),
          t("span", Ie, S(d.name), 1)
        ], 40, xe)), 64))
      ])
    ]));
  }
}), Pe = /* @__PURE__ */ X($e, [["__scopeId", "data-v-8a26ee2b"]]), Ee = { class: "properties-panel" }, Ce = { class: "property-group" }, Se = { class: "property-row" }, Me = ["value"], Re = { class: "property-row" }, ze = ["value"], Ne = { class: "property-row" }, Oe = ["value"], De = { class: "property-row" }, He = ["value"], Je = { class: "property-row" }, Xe = ["value"], Ye = { class: "property-row" }, Le = ["value"], Ae = { class: "property-row" }, Te = ["checked"], je = {
  key: 0,
  class: "property-group"
}, Fe = { class: "property-row" }, Ue = ["value"], We = { class: "property-row" }, Be = ["value"], Ve = {
  key: 1,
  class: "property-group"
}, qe = { class: "property-row full" }, Ge = ["value"], Ke = { class: "property-row" }, Qe = ["value"], Ze = { class: "property-row" }, et = ["value"], tt = { class: "property-row" }, nt = ["value"], lt = {
  key: 2,
  class: "property-group"
}, ot = { class: "property-row" }, st = ["value"], at = { class: "property-row" }, it = ["value"], ut = { class: "property-row" }, rt = ["value"], dt = {
  key: 3,
  class: "property-group"
}, vt = { class: "property-row" }, pt = ["value"], ct = { class: "property-row" }, gt = ["value"], yt = {
  key: 4,
  class: "property-group"
}, ft = { class: "property-row" }, ht = ["value"], mt = { class: "property-row" }, bt = ["checked"], _t = { class: "property-row" }, wt = ["checked"], xt = {
  key: 1,
  class: "no-selection"
}, kt = /* @__PURE__ */ J({
  __name: "PropertiesPanel",
  setup(i) {
    const n = T(), o = $(() => n.selectedElement);
    function g(d, e) {
      o.value && (n.saveHistory(), n.updateElement(o.value.id, { [d]: e }));
    }
    function a(d, e) {
      o.value && (n.saveHistory(), n.updateElement(o.value.id, { [d]: e }));
    }
    return (d, e) => (f(), h("div", Ee, [
      e[48] || (e[48] = t("h3", null, "属性", -1)),
      o.value ? (f(), h(N, { key: 0 }, [
        t("div", Ce, [
          e[28] || (e[28] = t("h4", null, "通用", -1)),
          t("div", Se, [
            e[21] || (e[21] = t("label", null, "X", -1)),
            t("input", {
              type: "number",
              value: o.value.x,
              onInput: e[0] || (e[0] = (s) => g("x", +s.target.value))
            }, null, 40, Me)
          ]),
          t("div", Re, [
            e[22] || (e[22] = t("label", null, "Y", -1)),
            t("input", {
              type: "number",
              value: o.value.y,
              onInput: e[1] || (e[1] = (s) => g("y", +s.target.value))
            }, null, 40, ze)
          ]),
          t("div", Ne, [
            e[23] || (e[23] = t("label", null, "宽度", -1)),
            t("input", {
              type: "number",
              value: o.value.width,
              onInput: e[2] || (e[2] = (s) => g("width", +s.target.value))
            }, null, 40, Oe)
          ]),
          t("div", De, [
            e[24] || (e[24] = t("label", null, "高度", -1)),
            t("input", {
              type: "number",
              value: o.value.height,
              onInput: e[3] || (e[3] = (s) => g("height", +s.target.value))
            }, null, 40, He)
          ]),
          t("div", Je, [
            e[25] || (e[25] = t("label", null, "旋转", -1)),
            t("input", {
              type: "number",
              value: o.value.rotation,
              onInput: e[4] || (e[4] = (s) => g("rotation", +s.target.value))
            }, null, 40, Xe)
          ]),
          t("div", Ye, [
            e[26] || (e[26] = t("label", null, "透明度", -1)),
            t("input", {
              type: "range",
              min: "0",
              max: "1",
              step: "0.1",
              value: o.value.opacity,
              onInput: e[5] || (e[5] = (s) => g("opacity", +s.target.value))
            }, null, 40, Le)
          ]),
          t("div", Ae, [
            e[27] || (e[27] = t("label", null, "显示", -1)),
            t("input", {
              type: "checkbox",
              checked: o.value.visible,
              onChange: e[6] || (e[6] = (s) => g("visible", s.target.checked))
            }, null, 40, Te)
          ])
        ]),
        o.value.type === "image" ? (f(), h("div", je, [
          e[31] || (e[31] = t("h4", null, "图片", -1)),
          t("div", Fe, [
            e[29] || (e[29] = t("label", null, "地址", -1)),
            t("input", {
              type: "text",
              value: o.value.src,
              onInput: e[7] || (e[7] = (s) => a("src", s.target.value))
            }, null, 40, Ue)
          ]),
          t("div", We, [
            e[30] || (e[30] = t("label", null, "圆角", -1)),
            t("input", {
              type: "number",
              value: o.value.borderRadius,
              onInput: e[8] || (e[8] = (s) => a("borderRadius", +s.target.value))
            }, null, 40, Be)
          ])
        ])) : z("", !0),
        o.value.type === "text" ? (f(), h("div", Ve, [
          e[36] || (e[36] = t("h4", null, "文字", -1)),
          t("div", qe, [
            t("textarea", {
              value: o.value.content,
              onInput: e[9] || (e[9] = (s) => a("content", s.target.value))
            }, null, 40, Ge)
          ]),
          t("div", Ke, [
            e[32] || (e[32] = t("label", null, "字号", -1)),
            t("input", {
              type: "number",
              value: o.value.fontSize,
              onInput: e[10] || (e[10] = (s) => a("fontSize", +s.target.value))
            }, null, 40, Qe)
          ]),
          t("div", Ze, [
            e[33] || (e[33] = t("label", null, "颜色", -1)),
            t("input", {
              type: "color",
              value: o.value.color,
              onInput: e[11] || (e[11] = (s) => a("color", s.target.value))
            }, null, 40, et)
          ]),
          t("div", tt, [
            e[35] || (e[35] = t("label", null, "对齐", -1)),
            t("select", {
              value: o.value.textAlign,
              onChange: e[12] || (e[12] = (s) => a("textAlign", s.target.value))
            }, [...e[34] || (e[34] = [
              t("option", { value: "left" }, "左对齐", -1),
              t("option", { value: "center" }, "居中", -1),
              t("option", { value: "right" }, "右对齐", -1)
            ])], 40, nt)
          ])
        ])) : z("", !0),
        o.value.type === "rect" ? (f(), h("div", lt, [
          e[40] || (e[40] = t("h4", null, "矩形", -1)),
          t("div", ot, [
            e[37] || (e[37] = t("label", null, "填充", -1)),
            t("input", {
              type: "color",
              value: o.value.fill,
              onInput: e[13] || (e[13] = (s) => a("fill", s.target.value))
            }, null, 40, st)
          ]),
          t("div", at, [
            e[38] || (e[38] = t("label", null, "边框", -1)),
            t("input", {
              type: "text",
              value: o.value.border,
              onInput: e[14] || (e[14] = (s) => a("border", s.target.value))
            }, null, 40, it)
          ]),
          t("div", ut, [
            e[39] || (e[39] = t("label", null, "圆角", -1)),
            t("input", {
              type: "number",
              value: o.value.borderRadius,
              onInput: e[15] || (e[15] = (s) => a("borderRadius", +s.target.value))
            }, null, 40, rt)
          ])
        ])) : z("", !0),
        o.value.type === "circle" ? (f(), h("div", dt, [
          e[43] || (e[43] = t("h4", null, "圆形", -1)),
          t("div", vt, [
            e[41] || (e[41] = t("label", null, "填充", -1)),
            t("input", {
              type: "color",
              value: o.value.fill,
              onInput: e[16] || (e[16] = (s) => a("fill", s.target.value))
            }, null, 40, pt)
          ]),
          t("div", ct, [
            e[42] || (e[42] = t("label", null, "边框", -1)),
            t("input", {
              type: "text",
              value: o.value.border,
              onInput: e[17] || (e[17] = (s) => a("border", s.target.value))
            }, null, 40, gt)
          ])
        ])) : z("", !0),
        o.value.type === "video" ? (f(), h("div", yt, [
          e[47] || (e[47] = t("h4", null, "视频", -1)),
          t("div", ft, [
            e[44] || (e[44] = t("label", null, "地址", -1)),
            t("input", {
              type: "text",
              value: o.value.src,
              onInput: e[18] || (e[18] = (s) => a("src", s.target.value))
            }, null, 40, ht)
          ]),
          t("div", mt, [
            e[45] || (e[45] = t("label", null, "自动播放", -1)),
            t("input", {
              type: "checkbox",
              checked: o.value.autoplay,
              onChange: e[19] || (e[19] = (s) => a("autoplay", s.target.checked))
            }, null, 40, bt)
          ]),
          t("div", _t, [
            e[46] || (e[46] = t("label", null, "循环", -1)),
            t("input", {
              type: "checkbox",
              checked: o.value.loop,
              onChange: e[20] || (e[20] = (s) => a("loop", s.target.checked))
            }, null, 40, wt)
          ])
        ])) : z("", !0)
      ], 64)) : (f(), h("p", xt, "请选择元素"))
    ]));
  }
}), It = /* @__PURE__ */ X(kt, [["__scopeId", "data-v-df75c6ba"]]), $t = { class: "layers-panel" }, Pt = { class: "layer-list" }, Et = ["onClick"], Ct = { class: "layer-icon" }, St = { class: "layer-name" }, Mt = { class: "layer-actions" }, Rt = ["onClick"], zt = ["onClick"], Nt = ["onClick"], Ot = ["onClick"], Dt = /* @__PURE__ */ J({
  __name: "LayersPanel",
  setup(i) {
    const n = T(), o = $(() => {
      var c;
      return [...((c = n.currentPage) == null ? void 0 : c.elements) || []].reverse();
    }), g = $(() => n.selectedElementId);
    function a(p) {
      return {
        image: "🖼️",
        text: "📝",
        rect: "⬜",
        circle: "⭕",
        video: "🎬"
      }[p] || "📄";
    }
    function d(p) {
      if (p.type === "text") {
        const c = p.content;
        return c.length > 10 ? c.substring(0, 10) + "..." : c || "文字";
      }
      return p.type;
    }
    function e(p) {
      n.saveHistory(), n.updateElement(p.id, { visible: !p.visible });
    }
    function s(p) {
      n.saveHistory(), n.deleteElement(p);
    }
    return (p, c) => (f(), h("div", $t, [
      c[0] || (c[0] = t("h3", null, "图层", -1)),
      t("div", Pt, [
        (f(!0), h(N, null, A(o.value, (y) => (f(), h("div", {
          key: y.id,
          class: q(["layer-item", { selected: y.id === g.value }]),
          onClick: (b) => M(n).selectElement(y.id)
        }, [
          t("span", Ct, S(a(y.type)), 1),
          t("span", St, S(d(y)), 1),
          t("div", Mt, [
            t("button", {
              onClick: C((b) => M(n).moveElement(y.id, "up"), ["stop"]),
              title: "上移"
            }, "↑", 8, Rt),
            t("button", {
              onClick: C((b) => M(n).moveElement(y.id, "down"), ["stop"]),
              title: "下移"
            }, "↓", 8, zt),
            t("button", {
              onClick: C((b) => e(y), ["stop"]),
              title: "显隐"
            }, S(y.visible ? "👁️" : "🚫"), 9, Nt),
            t("button", {
              onClick: C((b) => s(y.id), ["stop"]),
              title: "删除"
            }, "×", 8, Ot)
          ])
        ], 10, Et))), 128))
      ])
    ]));
  }
}), Ht = /* @__PURE__ */ X(Dt, [["__scopeId", "data-v-d8671892"]]), Jt = { class: "page-panel" }, Xt = { class: "page-list" }, Yt = ["onClick"], Lt = { class: "page-index" }, At = { class: "page-info" }, Tt = ["value", "onInput"], jt = { class: "page-size" }, Ft = { class: "page-actions" }, Ut = ["onClick"], Wt = ["onClick", "disabled"], Bt = /* @__PURE__ */ J({
  __name: "PagePanel",
  setup(i) {
    const n = T(), o = $(() => n.program), g = $(() => n.selectedPageIndex);
    function a(s, p) {
      n.updatePage(s, { name: p });
    }
    function d() {
      n.saveHistory(), n.addPage();
    }
    function e(s) {
      n.saveHistory(), n.deletePage(s);
    }
    return (s, p) => (f(), h("div", Jt, [
      p[1] || (p[1] = t("h3", null, "页面", -1)),
      t("div", Xt, [
        (f(!0), h(N, null, A(o.value.pages, (c, y) => (f(), h("div", {
          key: c.id,
          class: q(["page-item", { selected: y === g.value }]),
          onClick: (b) => M(n).selectPage(y)
        }, [
          t("span", Lt, S(y + 1), 1),
          t("div", At, [
            t("input", {
              type: "text",
              value: c.name,
              onInput: (b) => a(y, b.target.value),
              onClick: p[0] || (p[0] = C(() => {
              }, ["stop"]))
            }, null, 40, Tt),
            t("span", jt, S(c.width) + " × " + S(c.height), 1)
          ]),
          t("div", Ft, [
            t("button", {
              onClick: C((b) => M(n).copyPage(y), ["stop"]),
              title: "复制"
            }, "📋", 8, Ut),
            t("button", {
              onClick: C((b) => e(y), ["stop"]),
              title: "删除",
              disabled: o.value.pages.length <= 1
            }, "🗑️", 8, Wt)
          ])
        ], 10, Yt))), 128))
      ]),
      t("button", {
        class: "add-page-btn",
        onClick: d
      }, "+ 添加页面")
    ]));
  }
}), Vt = /* @__PURE__ */ X(Bt, [["__scopeId", "data-v-2e2c7356"]]), Kt = {
  install(i) {
    i.component("EditorCanvas", ie), i.component("EditorToolbar", be), i.component("ComponentPanel", Pe), i.component("PropertiesPanel", It), i.component("LayersPanel", Ht), i.component("PagePanel", Vt);
  }
};
export {
  Pe as ComponentPanel,
  ie as EditorCanvas,
  be as EditorToolbar,
  Ht as LayersPanel,
  Vt as PagePanel,
  It as PropertiesPanel,
  Kt as default,
  T as useEditorStore
};
