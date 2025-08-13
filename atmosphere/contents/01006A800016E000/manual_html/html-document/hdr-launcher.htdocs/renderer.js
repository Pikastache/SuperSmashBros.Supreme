/*! For license information please see renderer.js.LICENSE.txt */
!function (e, t) {
  if ("object" == typeof exports && "object" == typeof module) module.exports = t();
   else if ("function" == typeof define && define.amd) define([], t);
   else {
    var n = t();
    for (var r in n) ("object" == typeof exports ? exports : e) [r] = n[r]
  }
}(self, (() =>(() =>{
  var e = {
    3429: (e, t, n) =>{
      var r = {
        "./stage_2_75.jpg": 2706,
        "./stage_2_animal_city.jpg": 4090,
        "./stage_2_animal_island.jpg": 8212,
        "./stage_2_animal_village.jpg": 7054,
        "./stage_2_balloonfight.jpg": 3012,
        "./stage_2_battlefield.jpg": 3942,
        "./stage_2_battlefieldl.jpg": 2883,
        "./stage_2_bayo_clock.jpg": 6470,
        "./stage_2_bossstage_final2.jpg": 5935,
        "./stage_2_brave_altar.jpg": 7411,
        "./stage_2_buddy_spiral.jpg": 3569,
        "./stage_2_demon_dojo.jpg": 1570,
        "./stage_2_dk_jungle.jpg": 6201,
        "./stage_2_dk_lodge.jpg": 2492,
        "./stage_2_dk_waterfall.jpg": 9352,
        "./stage_2_dolly_stadium.jpg": 4724,
        "./stage_2_dracula_castle.jpg": 9502,
        "./stage_2_duckhunt.jpg": 2970,
        "./stage_2_end.jpg": 8290,
        "./stage_2_fe_arena.jpg": 6137,
        "./stage_2_fe_colloseum.jpg": 1252,
        "./stage_2_fe_shrine.jpg": 1421,
        "./stage_2_fe_siege.jpg": 1091,
        "./stage_2_ff_cave.jpg": 8696,
        "./stage_2_ff_midgar.jpg": 8272,
        "./stage_2_flatzonex.jpg": 1207,
        "./stage_2_fox_corneria.jpg": 2771,
        "./stage_2_fox_lylatcruise.jpg": 2878,
        "./stage_2_fox_venom.jpg": 8655,
        "./stage_2_fzero_bigblue.jpg": 3384,
        "./stage_2_fzero_mutecity3ds.jpg": 1913,
        "./stage_2_fzero_porttown.jpg": 5509,
        "./stage_2_icarus_angeland.jpg": 5348,
        "./stage_2_icarus_skyworld.jpg": 7557,
        "./stage_2_icarus_uprising.jpg": 1674,
        "./stage_2_ice_top.jpg": 6676,
        "./stage_2_jack_mementoes.jpg": 4749,
        "./stage_2_kart_circuitfor.jpg": 2695,
        "./stage_2_kart_circuitx.jpg": 4301,
        "./stage_2_kirby_cave.jpg": 8415,
        "./stage_2_kirby_fountain.jpg": 5464,
        "./stage_2_kirby_gameboy.jpg": 3595,
        "./stage_2_kirby_greens.jpg": 6339,
        "./stage_2_kirby_halberd.jpg": 7194,
        "./stage_2_kirby_pupupu64.jpg": 4988,
        "./stage_2_luigimansion.jpg": 5951,
        "./stage_2_mario_3dland.jpg": 183,
        "./stage_2_mario_castle64.jpg": 4611,
        "./stage_2_mario_castledx.jpg": 6682,
        "./stage_2_mario_dolpic.jpg": 3882,
        "./stage_2_mario_galaxy.jpg": 4727,
        "./stage_2_mario_maker+us.jpg": 5751,
        "./stage_2_mario_newbros2.jpg": 282,
        "./stage_2_mario_odyssey.jpg": 6482,
        "./stage_2_mario_paper.jpg": 9779,
        "./stage_2_mario_past64.jpg": 8189,
        "./stage_2_mario_pastusa.jpg": 6897,
        "./stage_2_mario_pastx.jpg": 288,
        "./stage_2_mario_rainbow.jpg": 6259,
        "./stage_2_mario_uworld.jpg": 6731,
        "./stage_2_mariobros.jpg": 3510,
        "./stage_2_metroid_kraid.jpg": 3426,
        "./stage_2_metroid_norfair.jpg": 3202,
        "./stage_2_metroid_orpheon.jpg": 3224,
        "./stage_2_metroid_zebesdx.jpg": 8904,
        "./stage_2_mg_shadowmoses.jpg": 463,
        "./stage_2_mother_fourside.jpg": 9922,
        "./stage_2_mother_magicant.jpg": 6708,
        "./stage_2_mother_newpork.jpg": 7682,
        "./stage_2_mother_onett.jpg": 4117,
        "./stage_2_nintendogs.jpg": 1149,
        "./stage_2_pac_land.jpg": 3692,
        "./stage_2_pickel_world.jpg": 9129,
        "./stage_2_pictochat.jpg": 6146,
        "./stage_2_pikmin_garden.jpg": 653,
        "./stage_2_pikmin_planet.jpg": 4894,
        "./stage_2_pilotwings.jpg": 5358,
        "./stage_2_plankton.jpg": 2823,
        "./stage_2_poke_kalos.jpg": 326,
        "./stage_2_poke_stadium.jpg": 2237,
        "./stage_2_poke_stadium2.jpg": 5657,
        "./stage_2_poke_tengam.jpg": 3288,
        "./stage_2_poke_tower.jpg": 2913,
        "./stage_2_poke_unova.jpg": 270,
        "./stage_2_poke_yamabuki.jpg": 1443,
        "./stage_2_punchoutsb.jpg": 9238,
        "./stage_2_rock_wily.jpg": 7448,
        "./stage_2_sf_suzaku.jpg": 7690,
        "./stage_2_sonic_greenhill.jpg": 5892,
        "./stage_2_sonic_windyhill.jpg": 6657,
        "./stage_2_spla_parking.jpg": 590,
        "./stage_2_streetpass.jpg": 2647,
        "./stage_2_tantan_spring.jpg": 283,
        "./stage_2_tomodachi.jpg": 7984,
        "./stage_2_trail_castle.jpg": 8557,
        "./stage_2_training.jpg": 6445,
        "./stage_2_wario_gamer.jpg": 8852,
        "./stage_2_wario_madein.jpg": 3394,
        "./stage_2_wiifit.jpg": 5530,
        "./stage_2_wreckingcrew.jpg": 1834,
        "./stage_2_wufuisland.jpg": 1322,
        "./stage_2_xeno_alst.jpg": 1860,
        "./stage_2_xeno_gaur.jpg": 9663,
        "./stage_2_yoshi_cartboard.jpg": 4598,
        "./stage_2_yoshi_island.jpg": 1291,
        "./stage_2_yoshi_story.jpg": 3147,
        "./stage_2_yoshi_yoster.jpg": 1353,
        "./stage_2_zelda_gerudo.jpg": 1855,
        "./stage_2_zelda_greatbay.jpg": 3796,
        "./stage_2_zelda_hyrule.jpg": 775,
        "./stage_2_zelda_oldin.jpg": 6203,
        "./stage_2_zelda_pirates.jpg": 8504,
        "./stage_2_zelda_skyward.jpg": 5990,
        "./stage_2_zelda_temple.jpg": 5601,
        "./stage_2_zelda_tower.jpg": 3580,
        "./stage_2_zelda_train.jpg": 3550
      };
      function o(e) {
        var t = i(e);
        return n(t)
      }
      function i(e) {
        if (!n.o(r, e)) {
          var t = new Error("Cannot find module '" + e + "'");
          throw t.code = "MODULE_NOT_FOUND",
          t
        }
        return r[e]
      }
      o.keys = function () {
        return Object.keys(r)
      },
      o.resolve = i,
      e.exports = o,
      o.id = 3429
    },
    478: (e, t, n) =>{
      "use strict";
      var r = n(2854),
      o = Object.prototype.hasOwnProperty,
      i = {
        align: "text-align",
        valign: "vertical-align",
        height: "height",
        width: "width"
      };
      function a(e) {
        var t;
        if ("tr"=== e.tagName || "td"=== e.tagName || "th"=== e.tagName) for (t in i) o.call(i, t) && void 0 !== e.properties[t] && (l(e, i[t], e.properties[t]), delete e.properties[t])
      }
      function l(e, t, n) {
        var r = (e.properties.style || "").trim();
        r && !/;\s*/.test(r) && (r += ";"),
        r && (r += " ");
        var o = r + t + ": " + n + ";";
        e.properties.style = o
      }
      e.exports = function (e) {
        return r(e, "element", a),
        e
      }
    },
    3108: (e, t, n) =>{
      var r = n(7294),
      o = n(5697);
      function i(e) {
        if (e && e.__esModule) return e;
        var t = Object.create(null);
        return e && Object.keys(e).forEach((function (n) {
          if ("default" !== n) {
            var r = Object.getOwnPropertyDescriptor(e, n);
            Object.defineProperty(t, n, r.get ? r : {
              enumerable: !0,
              get: function () {
                return e[n]
              }
            })
          }
        })),
        t.default = e,
        Object.freeze(t)
      }
      var a = i(r),
      l = i(o),
      u = function () {
        return u = Object.assign || function (e) {
          for (var t, n = 1, r = arguments.length; n < r; n++) for (var o in t = arguments[n]) Object.prototype.hasOwnProperty.call(t, o) && (e[o] = t[o]);
          return e
        },
        u.apply(this, arguments)
      },
      s = function (e) {
        var t,
        n = e.bgColor,
        r = e.completed,
        o = e.baseBgColor,
        i = e.height,
        l = e.width,
        s = e.margin,
        c = e.padding,
        f = e.borderRadius,
        p = e.labelAlignment,
        d = e.labelColor,
        h = e.labelSize,
        g = e.isLabelVisible,
        m = e.customLabelStyles,
        v = e.transitionDuration,
        y = e.transitionTimingFunction,
        b = e.className,
        w = e.dir,
        x = e.ariaValuemin,
        _ = e.ariaValuemax,
        k = e.ariaValuetext,
        S = e.maxCompleted,
        C = e.customLabel,
        E = e.animateOnRender,
        P = e.barContainerClassName,
        j = e.completedClassName,
        O = e.labelClassName,
        T = e.initCompletedOnAnimation,
        N = void 0=== T ? 0 : T,
        M = "left"=== (t = p) ? "flex-start" : "center"=== t ? "center" : "right"=== t ? "flex-end" : null,
        F = "number" == typeof N ? "".concat(N, "%") : N,
        R = function (e, t) {
          if (e) {
            var n = Number(t) / e;
            return n > 1 ? "100%" : "".concat(100 * n, "%")
          }
          return F
        }(S, r),
        D = a.useState(F),
        L = D[0],
        I = D[1],
        z = {
          height: i,
          background: o,
          borderRadius: f,
          padding: c,
          width: l,
          margin: s,
          overflow: "hidden"
        },
        A = {
          height: i,
          width: E ? L : R,
          background: n,
          transition: "width ".concat(v || "1s", " ").concat(y || "ease-in-out"),
          borderRadius: "inherit",
          display: "flex",
          alignItems: "center",
          justifyContent: "outside" !== p && M ? M : "normal"
        },
        B = u({
          padding: "outside"=== p ? "0 0 0 5px" : "5px",
          color: d,
          fontWeight: "bold",
          fontSize: h,
          display: g ? "initial" : "none"
        }, m),
        U = {
          display: "outside"=== p ? "flex" : "initial",
          alignItems: "outside"=== p ? "center" : "initial"
        },
        H = "number" == typeof r ? "".concat(r, "%") : "".concat(r),
        V = C || H;
        return a.useEffect((function () {
          E && requestAnimationFrame((function () {
            return I(R)
          }))
        }), [
          R,
          E
        ]),
        a.createElement("div", {
          style: b ? void 0 : U,
          className: b,
          dir: w,
          role: "progressbar",
          "aria-valuenow": parseFloat(V),
          "aria-valuemin": x,
          "aria-valuemax": _,
          "aria-valuetext": "".concat(null=== k ? V : k)
        }, a.createElement("div", {
          style: P ? void 0 : z,
          className: P
        }, a.createElement("div", {
          style: j ? void 0 : A,
          className: j
        }, "outside" !== p && a.createElement("span", {
          style: O ? void 0 : B,
          className: O
        }, V))), "outside"=== p && a.createElement("span", {
          style: O ? void 0 : B,
          className: O
        }, V))
      };
      s.propTypes = {
        completed: l.oneOfType([l.string,
        l.number]).isRequired,
        bgColor: l.string,
        baseBgColor: l.string,
        height: l.string,
        width: l.string,
        borderRadius: l.string,
        margin: l.string,
        padding: l.string,
        labelAlignment: l.oneOf(["left",
        "center",
        "right",
        "outside"]),
        labelColor: l.string,
        labelSize: l.string,
        isLabelVisible: l.bool,
        className: l.string,
        dir: l.oneOf(["rtl",
        "ltr",
        "auto"]),
        maxCompleted: l.number,
        customLabel: l.string,
        animateOnRender: l.bool,
        barContainerClassName: l.string,
        completedClassName: l.string,
        labelClassName: l.string,
        initCompletedOnAnimation: l.oneOfType([l.string,
        l.number])
      },
      s.defaultProps = {
        bgColor: "#6a1b9a",
        height: "20px",
        width: "100%",
        borderRadius: "50px",
        labelAlignment: "right",
        baseBgColor: "#e0e0de",
        labelColor: "#fff",
        labelSize: "15px",
        isLabelVisible: !0,
        dir: "ltr",
        ariaValuemin: 0,
        ariaValuemax: 100,
        ariaValuetext: null,
        maxCompleted: 100,
        animateOnRender: !1,
        initCompletedOnAnimation: 0
      },
      t.Z = s
    },
    8869: e=>{
      "use strict";
      e.exports = function (e) {
        if (e) throw e
      }
    },
    6851: (e, t) =>{
      "use strict";
      t.parse = function (e) {
        var t,
        n = [
        ],
        r = String(e || ""),
        o = r.indexOf(","),
        i = 0,
        a = !1;
        for (; !a; ) - 1=== o && (o = r.length, a = !0),
        !(t = r.slice(i, o).trim()) && a || n.push(t),
        i = o + 1,
        o = r.indexOf(",", i);
        return n
      },
      t.stringify = function (e, t) {
        var n = t || {
        },
        r = !1=== n.padLeft ? "" : " ",
        o = n.padRight ? " " : "";
        ""=== e[e.length - 1] && (e = e.concat(""));
        return e.join(o + "," + r).trim()
      }
    },
    8875: (e, t, n) =>{
      var r;
      !function () {
        "use strict";
        var o = !("undefined" == typeof window || !window.document || !window.document.createElement),
        i = {
          canUseDOM: o,
          canUseWorkers: "undefined" != typeof Worker,
          canUseEventListeners: o && !(!window.addEventListener && !window.attachEvent),
          canUseViewport: o && !!window.screen
        };
        void 0=== (r = function () {
          return i
        }.call(t, n, t, e)) || (e.exports = r)
      }()
    },
    4470: e=>{
      "use strict";
      var t = Object.prototype.hasOwnProperty,
      n = Object.prototype.toString,
      r = Object.defineProperty,
      o = Object.getOwnPropertyDescriptor,
      i = function (e) {
        return "function" == typeof Array.isArray ? Array.isArray(e) : "[object Array]"=== n.call(e)
      },
      a = function (e) {
        if (!e || "[object Object]" !== n.call(e)) return !1;
        var r,
        o = t.call(e, "constructor"),
        i = e.constructor && e.constructor.prototype && t.call(e.constructor.prototype, "isPrototypeOf");
        if (e.constructor && !o && !i) return !1;
        for (r in e);
        return void 0=== r || t.call(e, r)
      },
      l = function (e, t) {
        r && "__proto__"=== t.name ? r(e, t.name, {
          enumerable: !0,
          configurable: !0,
          value: t.newValue,
          writable: !0
        }) : e[t.name] = t.newValue
      },
      u = function (e, n) {
        if ("__proto__"=== n) {
          if (!t.call(e, n)) return;
          if (o) return o(e, n).value
        }
        return e[n]
      };
      e.exports = function e() {
        var t,
        n,
        r,
        o,
        s,
        c,
        f = arguments[0],
        p = 1,
        d = arguments.length,
        h = !1;
        for ("boolean" == typeof f && (h = f, f = arguments[1] || {
        }, p = 2), (null == f || "object" != typeof f && "function" != typeof f) && (f = {
        }); p < d; ++p) if (null != (t = arguments[p])) for (n in t) r = u(f, n),
        f !== (o = u(t, n)) && (h && o && (a(o) || (s = i(o))) ? (s ? (s = !1, c = r && i(r) ? r : [
        ]) : c = r && a(r) ? r : {
        }, l(f, {
          name: n,
          newValue: e(h, c, o)
        })) : void 0 !== o && l(f, {
          name: n,
          newValue: o
        }));
        return f
      }
    },
    6331: (e, t, n) =>{
      "use strict";
      var r = n(7247),
      o = n(1218),
      i = n(9560),
      a = n(9640),
      l = n(6582),
      u = n(6851),
      s = n(7848),
      c = n(6),
      f = n(8145),
      p = f("root"),
      d = f("element"),
      h = f("text");
      function g(e, t, n) {
        var r,
        i,
        a = n.schema,
        l = a,
        u = t.tagName,
        s = {
        },
        f = [
        ],
        p = - 1;
        for (r in "html"=== a.space && "svg"=== u.toLowerCase() && (l = o, n.schema = l), t.properties) m(s, r, t.properties[r], n, u);
        if (n.vdom && ("html"=== l.space ? u = u.toUpperCase() : s.namespace = c[l.space]), n.prefix && (n.key++, s.key = n.prefix + n.key), t.children) for (; ++p < t.children.length; ) i = t.children[p],
        d(i) ? f.push(g(e, i, n)) : h(i) && f.push(i.value);
        return n.schema = a,
        f.length ? e.call(t, u, s, f) : e.call(t, u, s)
      }
      function m(e, t, n, r, o) {
        var c,
        f = i(r.schema, t);
        null == n || n != n || !1=== n && (r.vue || r.vdom || r.hyperscript) || !n && f.boolean && (r.vue || r.vdom || r.hyperscript) || (n && "object" == typeof n && "length"in n && (n = (f.commaSeparated ? u : l).stringify(n)), f.boolean && r.hyperscript && (n = ""), "style"=== f.property && "string" == typeof n && (r.react || r.vue || r.vdom) && (n = function (e, t) {
          var n = {
          };
          try {
            s(e, r)
          } catch (e) {
            throw e.message = t + "[style]" + e.message.slice("undefined".length),
            e
          }
          return n;
          function r(e, t) {
            "-ms-"=== e.slice(0, 4) && (e = "ms-" + e.slice(4)),
            n[e.replace(/-([a-z])/g, y)] = t
          }
        }(n, o)), r.vue ? "style" !== f.property && (c = "attrs") : f.mustUseProperty || (r.vdom ? "style" !== f.property && (c = "attributes") : r.hyperscript && (c = "attrs")), c ? (e[c] || (e[c] = {
        }), e[c][f.attribute] = n) : f.space && r.react ? e[a[f.property] || f.property] = n : e[f.attribute] = n)
      }
      function v(e) {
        return Boolean(e && e.context && e.cleanup)
      }
      function y(e, t) {
        return t.toUpperCase()
      }
      e.exports = function (e, t, n) {
        var i,
        a = n || {
        },
        l = function (e) {
          var t = e && e("div");
          return Boolean(t && ("_owner"in t || "_store"in t) && null == t.key)
        }(e),
        u = function (e) {
          var t = e && e("div");
          return Boolean(t && t.context && t.context._isVue)
        }(e),
        s = function (e) {
          return e && "VirtualNode"=== e("div").type
        }(e);
        if ("function" != typeof e) throw new Error("h is not a function");
        "string" == typeof a || "boolean" == typeof a ? (i = a, a = {
        }) : i = a.prefix;
        if (p(t)) t = 1=== t.children.length && d(t.children[0]) ? t.children[0] : {
          type: "element",
          tagName: "div",
          properties: {
          },
          children: t.children
        };
         else if (!d(t)) throw new Error("Expected root or element, not `" + (t && t.type || t) + "`");
        return g(e, t, {
          schema: "svg"=== a.space ? o : r,
          prefix: null == i ? l || u || s ? "h-" : null : i,
          key: 0,
          react: l,
          vue: u,
          vdom: s,
          hyperscript: v(e)
        })
      }
    },
    8139: e=>{
      var t = /\/\*[^*]*\*+([^/*][^*]*\*+)*\//g,
      n = /\n/g,
      r = /^\s*/,
      o = /^(\*?[-#/*\\\w]+(\[[0-9a-z_-]+\])?)\s*/,
      i = /^:\s*/,
      a = /^((?:'(?:\\'|.)*?'|"(?:\\"|.)*?"|\([^)]*?\)|[^};])+)/,
      l = /^[;\s]*/,
      u = /^\s+|\s+$/g,
      s = "";
      function c(e) {
        return e ? e.replace(u, s) : s
      }
      e.exports = function (e, u) {
        if ("string" != typeof e) throw new TypeError("First argument must be a string");
        if (!e) return [];
        u = u || {
        };
        var f = 1,
        p = 1;
        function d(e) {
          var t = e.match(n);
          t && (f += t.length);
          var r = e.lastIndexOf("\n");
          p = ~r ? e.length - r : p + e.length
        }
        function h() {
          var e = {
            line: f,
            column: p
          };
          return function (t) {
            return t.position = new g(e),
            b(),
            t
          }
        }
        function g(e) {
          this.start = e,
          this.end = {
            line: f,
            column: p
          },
          this.source = u.source
        }
        g.prototype.content = e;
        var m = [
        ];
        function v(t) {
          var n = new Error(u.source + ":" + f + ":" + p + ": " + t);
          if (n.reason = t, n.filename = u.source, n.line = f, n.column = p, n.source = e, !u.silent) throw n;
          m.push(n)
        }
        function y(t) {
          var n = t.exec(e);
          if (n) {
            var r = n[0];
            return d(r),
            e = e.slice(r.length),
            n
          }
        }
        function b() {
          y(r)
        }
        function w(e) {
          var t;
          for (e = e || [
          ]; t = x(); ) !1 !== t && e.push(t);
          return e
        }
        function x() {
          var t = h();
          if ("/" == e.charAt(0) && "*" == e.charAt(1)) {
            for (var n = 2; s != e.charAt(n) && ("*" != e.charAt(n) || "/" != e.charAt(n + 1)); ) ++n;
            if (n += 2, s=== e.charAt(n - 1)) return v("End of comment missing");
            var r = e.slice(2, n - 2);
            return p += 2,
            d(r),
            e = e.slice(n),
            p += 2,
            t({
              type: "comment",
              comment: r
            })
          }
        }
        function _() {
          var e = h(),
          n = y(o);
          if (n) {
            if (x(), !y(i)) return v("property missing ':'");
            var r = y(a),
            u = e({
              type: "declaration",
              property: c(n[0].replace(t, s)),
              value: r ? c(r[0].replace(t, s)) : s
            });
            return y(l),
            u
          }
        }
        return b(),
        function () {
          var e,
          t = [
          ];
          for (w(t); e = _(); ) !1 !== e && (t.push(e), w(t));
          return t
        }()
      }
    },
    8738: e=>{
      e.exports = function (e) {
        return null != e && null != e.constructor && "function" == typeof e.constructor.isBuffer && e.constructor.isBuffer(e)
      }
    },
    6630: (e, t, n) =>{
      "use strict";
      var r = n(959);
      e.exports = function (e, t) {
        return function (e) {
          return t;
          function t(t) {
            var n = t && i(t);
            return n && o.call(e, n) ? e[n] : null
          }
        }(function (e) {
          var t = {
          };
          if (!e || !e.type) throw new Error("mdast-util-definitions expected node");
          return r(e, "definition", n),
          t;
          function n(e) {
            var n = i(e.identifier);
            o.call(t, n) || (t[n] = e)
          }
        }(e))
      };
      var o = {
      }.hasOwnProperty;
      function i(e) {
        return e.toUpperCase()
      }
    },
    6702: e=>{
      e.exports = function (e) {
        return e
      }
    },
    9692: (e, t, n) =>{
      "use strict";
      e.exports = u;
      var r = n(8145),
      o = n(6702),
      i = !0,
      a = "skip",
      l = !1;
      function u(e, t, n, u) {
        var s,
        c;
        "function" == typeof t && "function" != typeof n && (u = n, n = t, t = null),
        c = r(t),
        s = u ? - 1 : 1,
        function e(r, f, p) {
          var d,
          h = "object" == typeof r && null !== r ? r : {
          };
          "string" == typeof h.type && (d = "string" == typeof h.tagName ? h.tagName : "string" == typeof h.name ? h.name : void 0, g.displayName = "node (" + o(h.type + (d ? "<" + d + ">" : "")) + ")");
          return g;
          function g() {
            var o,
            d,
            h = p.concat(r),
            g = [
            ];
            if ((!t || c(r, f, p[p.length - 1] || null)) && (g = function (e) {
              if (null !== e && "object" == typeof e && "length"in e) return e;
              if ("number" == typeof e) return [i,
              e];
              return [e]
            }(n(r, p)), g[0]=== l)) return g;
            if (r.children && g[0] !== a) for (d = (u ? r.children.length : - 1) + s; d > - 1 && d < r.children.length; ) {
              if (o = e(r.children[d], d, h) (), o[0]=== l) return o;
              d = "number" == typeof o[1] ? o[1] : d + s
            }
            return g
          }
        }(e, null, [
        ]) ()
      }
      u.CONTINUE = true,
      u.SKIP = a,
      u.EXIT = l
    },
    959: (e, t, n) =>{
      "use strict";
      e.exports = l;
      var r = n(9692),
      o = r.CONTINUE,
      i = r.SKIP,
      a = r.EXIT;
      function l(e, t, n, o) {
        "function" == typeof t && "function" != typeof n && (o = n, n = t, t = null),
        r(e, t, (function (e, t) {
          var r = t[t.length - 1],
          o = r ? r.children.indexOf(e) : null;
          return n(e, o, r)
        }), o)
      }
      l.CONTINUE = o,
      l.SKIP = i,
      l.EXIT = a
    },
    2524: (e, t, n) =>{
      "use strict";
      e.exports = function (e, t, n) {
        "string" != typeof t && (n = t, t = void 0);
        return function (e) {
          var t = e || {
          },
          n = function (e, t) {
            var n = - 1;
            for (; ++n < t.length; ) d(e, t[n]);
            return e
          }({
            transforms: [
            ],
            canContainEols: [
              "emphasis",
              "fragment",
              "heading",
              "paragraph",
              "strong"
            ],
            enter: {
              autolink: v(pe),
              autolinkProtocol: I,
              autolinkEmail: I,
              atxHeading: v(ue),
              blockQuote: v(re),
              characterEscape: I,
              characterReference: I,
              codeFenced: v(oe),
              codeFencedFenceInfo: y,
              codeFencedFenceMeta: y,
              codeIndented: v(oe, y),
              codeText: v(ie, y),
              codeTextData: I,
              data: I,
              codeFlowValue: I,
              definition: v(ae),
              definitionDestinationString: y,
              definitionLabelString: y,
              definitionTitleString: y,
              emphasis: v(le),
              hardBreakEscape: v(se),
              hardBreakTrailing: v(se),
              htmlFlow: v(ce, y),
              htmlFlowData: I,
              htmlText: v(ce, y),
              htmlTextData: I,
              image: v(fe),
              label: y,
              link: v(pe),
              listItem: v(he),
              listItemValue: S,
              listOrdered: v(de, k),
              listUnordered: v(de),
              paragraph: v(ge),
              reference: Y,
              referenceString: y,
              resourceDestinationString: y,
              resourceTitleString: y,
              setextHeading: v(ue),
              strong: v(me),
              thematicBreak: v(ye)
            },
            exit: {
              atxHeading: w(),
              atxHeadingSequence: F,
              autolink: w(),
              autolinkEmail: ne,
              autolinkProtocol: te,
              blockQuote: w(),
              characterEscapeValue: z,
              characterReferenceMarkerHexadecimal: Z,
              characterReferenceMarkerNumeric: Z,
              characterReferenceValue: ee,
              codeFenced: w(j),
              codeFencedFence: P,
              codeFencedFenceInfo: C,
              codeFencedFenceMeta: E,
              codeFlowValue: z,
              codeIndented: w(O),
              codeText: w(V),
              codeTextData: z,
              data: z,
              definition: w(),
              definitionDestinationString: M,
              definitionLabelString: T,
              definitionTitleString: N,
              emphasis: w(),
              hardBreakEscape: w(B),
              hardBreakTrailing: w(B),
              htmlFlow: w(U),
              htmlFlowData: z,
              htmlText: w(H),
              htmlTextData: z,
              image: w(q),
              label: Q,
              labelText: $,
              lineEnding: A,
              link: w(W),
              listItem: w(),
              listOrdered: w(),
              listUnordered: w(),
              paragraph: w(),
              referenceString: J,
              resourceDestinationString: G,
              resourceTitleString: K,
              resource: X,
              setextHeading: w(L),
              setextHeadingLineSequence: D,
              setextHeadingText: R,
              strong: w(),
              thematicBreak: w()
            }
          }, t.mdastExtensions || [
          ]),
          u = {
          };
          return s;
          function s(e) {
            for (var t, r = {
              type: "root",
              children: [
              ]
            }, a = [
            ], l = [
            ], u = - 1, s = {
              stack: [
                r
              ],
              tokenStack: a,
              config: n,
              enter: b,
              exit: x,
              buffer: y,
              resume: _,
              setData: h,
              getData: g
            }; ++u < e.length; ) "listOrdered" !== e[u][1].type && "listUnordered" !== e[u][1].type || ("enter"=== e[u][0] ? l.push(u) : u = c(e, l.pop(u), u));
            for (u = - 1; ++u < e.length; ) t = n[e[u][0]],
            i.call(t, e[u][1].type) && t[e[u][1].type].call(o({
              sliceSerialize: e[u][2].sliceSerialize
            }, s), e[u][1]);
            if (a.length) throw new Error("Cannot close document, a token (`" + a[a.length - 1].type + "`, " + p({
              start: a[a.length - 1].start,
              end: a[a.length - 1].end
            }) + ") is still open");
            for (r.position = {
              start: m(e.length ? e[0][1].start : {
                line: 1,
                column: 1,
                offset: 0
              }),
              end: m(e.length ? e[e.length - 2][1].end : {
                line: 1,
                column: 1,
                offset: 0
              })
            }, u = - 1; ++u < n.transforms.length; ) r = n.transforms[u](r) || r;
            return r
          }
          function c(e, t, n) {
            for (var r, o, i, a, l, u, s, c = t - 1, f = - 1, p = !1; ++c <= n; ) if ("listUnordered"=== (l = e[c]) [1].type || "listOrdered"=== l[1].type || "blockQuote"=== l[1].type ? ("enter"=== l[0] ? f++ : f--, s = void 0) : "lineEndingBlank"=== l[1].type ? "enter"=== l[0] && (!r || s || f || u || (u = c), s = void 0) : "linePrefix"=== l[1].type || "listItemValue"=== l[1].type || "listItemMarker"=== l[1].type || "listItemPrefix"=== l[1].type || "listItemPrefixWhitespace"=== l[1].type || (s = void 0), !f && "enter"=== l[0] && "listItemPrefix"=== l[1].type || - 1=== f && "exit"=== l[0] && ("listUnordered"=== l[1].type || "listOrdered"=== l[1].type)) {
              if (r) {
                for (o = c, i = void 0; o--; ) if ("lineEnding"=== (a = e[o]) [1].type || "lineEndingBlank"=== a[1].type) {
                  if ("exit"=== a[0]) continue;
                  i && (e[i][1].type = "lineEndingBlank", p = !0),
                  a[1].type = "lineEnding",
                  i = o
                } else if ("linePrefix" !== a[1].type && "blockQuotePrefix" !== a[1].type && "blockQuotePrefixWhitespace" !== a[1].type && "blockQuoteMarker" !== a[1].type && "listItemIndent" !== a[1].type) break;
                u && (!i || u < i) && (r._spread = !0),
                r.end = m(i ? e[i][1].start : l[1].end),
                e.splice(i || c, 0, [
                  "exit",
                  r,
                  l[2]
                ]),
                c++,
                n++
              }
              "listItemPrefix"=== l[1].type && (r = {
                type: "listItem",
                _spread: !1,
                start: m(l[1].start)
              }, e.splice(c, 0, [
                "enter",
                r,
                l[2]
              ]), c++, n++, u = void 0, s = !0)
            }
            return e[t][1]._spread = p,
            n
          }
          function h(e, t) {
            u[e] = t
          }
          function g(e) {
            return u[e]
          }
          function m(e) {
            return {
              line: e.line,
              column: e.column,
              offset: e.offset
            }
          }
          function v(e, t) {
            return n;
            function n(n) {
              b.call(this, e(n), n),
              t && t.call(this, n)
            }
          }
          function y() {
            this.stack.push({
              type: "fragment",
              children: [
              ]
            })
          }
          function b(e, t) {
            return this.stack[this.stack.length - 1].children.push(e),
            this.stack.push(e),
            this.tokenStack.push(t),
            e.position = {
              start: m(t.start)
            },
            e
          }
          function w(e) {
            return t;
            function t(t) {
              e && e.call(this, t),
              x.call(this, t)
            }
          }
          function x(e) {
            var t = this.stack.pop(),
            n = this.tokenStack.pop();
            if (!n) throw new Error("Cannot close `" + e.type + "` (" + p({
              start: e.start,
              end: e.end
            }) + "): it’s not open");
            if (n.type !== e.type) throw new Error("Cannot close `" + e.type + "` (" + p({
              start: e.start,
              end: e.end
            }) + "): a different token (`" + n.type + "`, " + p({
              start: n.start,
              end: n.end
            }) + ") is open");
            return t.position.end = m(e.end),
            t
          }
          function _() {
            return r(this.stack.pop())
          }
          function k() {
            h("expectingFirstListItemValue", !0)
          }
          function S(e) {
            g("expectingFirstListItemValue") && (this.stack[this.stack.length - 2].start = parseInt(this.sliceSerialize(e), 10), h("expectingFirstListItemValue"))
          }
          function C() {
            var e = this.resume();
            this.stack[this.stack.length - 1].lang = e
          }
          function E() {
            var e = this.resume();
            this.stack[this.stack.length - 1].meta = e
          }
          function P() {
            g("flowCodeInside") || (this.buffer(), h("flowCodeInside", !0))
          }
          function j() {
            var e = this.resume();
            this.stack[this.stack.length - 1].value = e.replace(/^(\r?\n|\r)|(\r?\n|\r)$/g, ""),
            h("flowCodeInside")
          }
          function O() {
            var e = this.resume();
            this.stack[this.stack.length - 1].value = e
          }
          function T(e) {
            var t = this.resume();
            this.stack[this.stack.length - 1].label = t,
            this.stack[this.stack.length - 1].identifier = a(this.sliceSerialize(e)).toLowerCase()
          }
          function N() {
            var e = this.resume();
            this.stack[this.stack.length - 1].title = e
          }
          function M() {
            var e = this.resume();
            this.stack[this.stack.length - 1].url = e
          }
          function F(e) {
            this.stack[this.stack.length - 1].depth || (this.stack[this.stack.length - 1].depth = this.sliceSerialize(e).length)
          }
          function R() {
            h("setextHeadingSlurpLineEnding", !0)
          }
          function D(e) {
            this.stack[this.stack.length - 1].depth = 61=== this.sliceSerialize(e).charCodeAt(0) ? 1 : 2
          }
          function L() {
            h("setextHeadingSlurpLineEnding")
          }
          function I(e) {
            var t = this.stack[this.stack.length - 1].children,
            n = t[t.length - 1];
            n && "text"=== n.type || ((n = ve()).position = {
              start: m(e.start)
            }, this.stack[this.stack.length - 1].children.push(n)),
            this.stack.push(n)
          }
          function z(e) {
            var t = this.stack.pop();
            t.value += this.sliceSerialize(e),
            t.position.end = m(e.end)
          }
          function A(e) {
            var t = this.stack[this.stack.length - 1];
            if (g("atHardBreak")) return t.children[t.children.length - 1].position.end = m(e.end),
            void h("atHardBreak");
            !g("setextHeadingSlurpLineEnding") && n.canContainEols.indexOf(t.type) > - 1 && (I.call(this, e), z.call(this, e))
          }
          function B() {
            h("atHardBreak", !0)
          }
          function U() {
            var e = this.resume();
            this.stack[this.stack.length - 1].value = e
          }
          function H() {
            var e = this.resume();
            this.stack[this.stack.length - 1].value = e
          }
          function V() {
            var e = this.resume();
            this.stack[this.stack.length - 1].value = e
          }
          function W() {
            var e = this.stack[this.stack.length - 1];
            g("inReference") ? (e.type += "Reference", e.referenceType = g("referenceType") || "shortcut", delete e.url, delete e.title) : (delete e.identifier, delete e.label, delete e.referenceType),
            h("referenceType")
          }
          function q() {
            var e = this.stack[this.stack.length - 1];
            g("inReference") ? (e.type += "Reference", e.referenceType = g("referenceType") || "shortcut", delete e.url, delete e.title) : (delete e.identifier, delete e.label, delete e.referenceType),
            h("referenceType")
          }
          function $(e) {
            this.stack[this.stack.length - 2].identifier = a(this.sliceSerialize(e)).toLowerCase()
          }
          function Q() {
            var e = this.stack[this.stack.length - 1],
            t = this.resume();
            this.stack[this.stack.length - 1].label = t,
            h("inReference", !0),
            "link"=== this.stack[this.stack.length - 1].type ? this.stack[this.stack.length - 1].children = e.children : this.stack[this.stack.length - 1].alt = t
          }
          function G() {
            var e = this.resume();
            this.stack[this.stack.length - 1].url = e
          }
          function K() {
            var e = this.resume();
            this.stack[this.stack.length - 1].title = e
          }
          function X() {
            h("inReference")
          }
          function Y() {
            h("referenceType", "collapsed")
          }
          function J(e) {
            var t = this.resume();
            this.stack[this.stack.length - 1].label = t,
            this.stack[this.stack.length - 1].identifier = a(this.sliceSerialize(e)).toLowerCase(),
            h("referenceType", "full")
          }
          function Z(e) {
            h("characterReferenceType", e.type)
          }
          function ee(e) {
            var t,
            n,
            r = this.sliceSerialize(e),
            o = g("characterReferenceType");
            o ? (t = l(r, "characterReferenceMarkerNumeric"=== o ? 10 : 16), h("characterReferenceType")) : t = f(r),
            (n = this.stack.pop()).value += t,
            n.position.end = m(e.end)
          }
          function te(e) {
            z.call(this, e),
            this.stack[this.stack.length - 1].url = this.sliceSerialize(e)
          }
          function ne(e) {
            z.call(this, e),
            this.stack[this.stack.length - 1].url = "mailto:" + this.sliceSerialize(e)
          }
          function re() {
            return {
              type: "blockquote",
              children: [
              ]
            }
          }
          function oe() {
            return {
              type: "code",
              lang: null,
              meta: null,
              value: ""
            }
          }
          function ie() {
            return {
              type: "inlineCode",
              value: ""
            }
          }
          function ae() {
            return {
              type: "definition",
              identifier: "",
              label: null,
              title: null,
              url: ""
            }
          }
          function le() {
            return {
              type: "emphasis",
              children: [
              ]
            }
          }
          function ue() {
            return {
              type: "heading",
              depth: void 0,
              children: [
              ]
            }
          }
          function se() {
            return {
              type: "break"
            }
          }
          function ce() {
            return {
              type: "html",
              value: ""
            }
          }
          function fe() {
            return {
              type: "image",
              title: null,
              url: "",
              alt: null
            }
          }
          function pe() {
            return {
              type: "link",
              title: null,
              url: "",
              children: [
              ]
            }
          }
          function de(e) {
            return {
              type: "list",
              ordered: "listOrdered"=== e.type,
              start: null,
              spread: e._spread,
              children: [
              ]
            }
          }
          function he(e) {
            return {
              type: "listItem",
              spread: e._spread,
              checked: null,
              children: [
              ]
            }
          }
          function ge() {
            return {
              type: "paragraph",
              children: [
              ]
            }
          }
          function me() {
            return {
              type: "strong",
              children: [
              ]
            }
          }
          function ve() {
            return {
              type: "text",
              value: ""
            }
          }
          function ye() {
            return {
              type: "thematicBreak"
            }
          }
        }(n) (c(u(n).document().write(s() (e, t, !0))))
      };
      var r = n(4999),
      o = n(9198),
      i = n(6706),
      a = n(5478),
      l = n(596),
      u = n(2976),
      s = n(162),
      c = n(1242),
      f = n(9435),
      p = n(5432);
      function d(e, t) {
        var n,
        r;
        for (n in t) r = i.call(e, n) ? e[n] : e[n] = {
        },
        "canContainEols"=== n || "transforms"=== n ? e[n] = [
        ].concat(r, t[n]) : Object.assign(r, t[n])
      }
    },
    9671: (e, t, n) =>{
      "use strict";
      e.exports = n(2524)
    },
    5288: (e, t, n) =>{
      "use strict";
      e.exports = n(1601)
    },
    5426: (e, t, n) =>{
      "use strict";
      e.exports = function (e, t) {
        var n,
        o,
        i = t.children || [
        ],
        a = i.length,
        l = [
        ],
        u = - 1;
        for (; ++u < a; ) (n = r(e, i[u], t)) && (u && "break"=== i[u - 1].type && (n.value && (n.value = n.value.replace(/^\s+/, "")), (o = n.children && n.children[0]) && o.value && (o.value = o.value.replace(/^\s+/, ""))), l = l.concat(n));
        return l
      };
      var r = n(719)
    },
    1696: (e, t, n) =>{
      "use strict";
      e.exports = function (e) {
        var t,
        n,
        a,
        l,
        u = e.footnoteById,
        s = e.footnoteOrder,
        c = s.length,
        f = - 1,
        p = [
        ];
        for (; ++f < c; ) (t = u[s[f].toUpperCase()]) && (a = t.children.concat(), l = a[a.length - 1], n = {
          type: "link",
          url: "#fnref-" + t.identifier,
          data: {
            hProperties: {
              className: [
                "footnote-backref"
              ]
            }
          },
          children: [
            {
              type: "text",
              value: "↩"
            }
          ]
        }, l && "paragraph"=== l.type || (l = {
          type: "paragraph",
          children: [
          ]
        }, a.push(l)), l.children.push(n), p.push({
          type: "listItem",
          data: {
            hProperties: {
              id: "fn-" + t.identifier
            }
          },
          children: a,
          position: t.position
        }));
        if (0=== p.length) return null;
        return e(null, "div", {
          className: [
            "footnotes"
          ]
        }, i([r(e),
        o(e, {
          type: "list",
          ordered: !0,
          children: p
        })], !0))
      };
      var r = n(7552),
      o = n(7888),
      i = n(6115)
    },
    3126: (e, t, n) =>{
      "use strict";
      e.exports = function (e, t) {
        return e(t, "blockquote", r(o(e, t), !0))
      };
      var r = n(6115),
      o = n(5426)
    },
    3562: (e, t, n) =>{
      "use strict";
      e.exports = function (e, t) {
        return [e(t, "br"),
        r("text", "\n")]
      };
      var r = n(914)
    },
    7891: (e, t, n) =>{
      "use strict";
      e.exports = function (e, t) {
        var n,
        o = t.value ? t.value + "\n" : "",
        i = t.lang && t.lang.match(/^[^ \t]+(?=[ \t]|$)/),
        a = {
        };
        i && (a.className = [
          "language-" + i
        ]);
        n = e(t, "code", a, [
          r("text", o)
        ]),
        t.meta && (n.data = {
          meta: t.meta
        });
        return e(t.position, "pre", [
          n
        ])
      };
      var r = n(914)
    },
    9381: (e, t, n) =>{
      "use strict";
      e.exports = function (e, t) {
        return e(t, "del", r(e, t))
      };
      var r = n(5426)
    },
    790: (e, t, n) =>{
      "use strict";
      e.exports = function (e, t) {
        return e(t, "em", r(e, t))
      };
      var r = n(5426)
    },
    8235: (e, t, n) =>{
      "use strict";
      e.exports = function (e, t) {
        var n = e.footnoteOrder,
        o = String(t.identifier);
        - 1=== n.indexOf(o) && n.push(o);
        return e(t.position, "sup", {
          id: "fnref-" + o
        }, [
          e(t, "a", {
            href: "#fn-" + o,
            className: [
              "footnote-ref"
            ]
          }, [
            r("text", t.label || o)
          ])
        ])
      };
      var r = n(914)
    },
    5758: (e, t, n) =>{
      "use strict";
      e.exports = function (e, t) {
        var n = e.footnoteById,
        o = e.footnoteOrder,
        i = 1;
        for (; i in n; ) i++;
        return i = String(i),
        o.push(i),
        n[i] = {
          type: "footnoteDefinition",
          identifier: i,
          children: [
            {
              type: "paragraph",
              children: t.children
            }
          ],
          position: t.position
        },
        r(e, {
          type: "footnoteReference",
          identifier: i,
          position: t.position
        })
      };
      var r = n(8235)
    },
    4890: (e, t, n) =>{
      "use strict";
      e.exports = function (e, t) {
        return e(t, "h" + t.depth, r(e, t))
      };
      var r = n(5426)
    },
    2202: (e, t, n) =>{
      "use strict";
      e.exports = function (e, t) {
        return e.dangerous ? e.augment(t, r("raw", t.value)) : null
      };
      var r = n(914)
    },
    1454: (e, t, n) =>{
      "use strict";
      e.exports = function (e, t) {
        var n,
        i = e.definition(t.identifier);
        if (!i) return o(e, t);
        n = {
          src: r(i.url || ""),
          alt: t.alt
        },
        null !== i.title && void 0 !== i.title && (n.title = i.title);
        return e(t, "img", n)
      };
      var r = n(729),
      o = n(713)
    },
    5037: (e, t, n) =>{
      "use strict";
      var r = n(729);
      e.exports = function (e, t) {
        var n = {
          src: r(t.url),
          alt: t.alt
        };
        null !== t.title && void 0 !== t.title && (n.title = t.title);
        return e(t, "img", n)
      }
    },
    4617: (e, t, n) =>{
      "use strict";
      function r() {
        return null
      }
      e.exports = {
        blockquote: n(3126),
        break : n(3562),
        code: n(7891),
        delete : n(9381),
        emphasis: n(790),
        footnoteReference: n(8235),
        footnote: n(5758),
        heading: n(4890),
        html: n(2202),
        imageReference: n(1454),
        image: n(5037),
        inlineCode: n(8409),
        linkReference: n(9266),
        link: n(404),
        listItem: n(4463),
        list: n(7888),
        paragraph: n(8346),
        root: n(8100),
        strong: n(4970),
        table: n(2605),
        text: n(989),
        thematicBreak: n(7552),
        toml: r,
        yaml: r,
        definition: r,
        footnoteDefinition: r
      }
    },
    8409: (e, t, n) =>{
      "use strict";
      e.exports = function (e, t) {
        var n = t.value.replace(/\r?\n|\r/g, " ");
        return e(t, "code", [
          r("text", n)
        ])
      };
      var r = n(914)
    },
    9266: (e, t, n) =>{
      "use strict";
      e.exports = function (e, t) {
        var n,
        a = e.definition(t.identifier);
        if (!a) return o(e, t);
        n = {
          href: r(a.url || "")
        },
        null !== a.title && void 0 !== a.title && (n.title = a.title);
        return e(t, "a", n, i(e, t))
      };
      var r = n(729),
      o = n(713),
      i = n(5426)
    },
    404: (e, t, n) =>{
      "use strict";
      var r = n(729),
      o = n(5426);
      e.exports = function (e, t) {
        var n = {
          href: r(t.url)
        };
        null !== t.title && void 0 !== t.title && (n.title = t.title);
        return e(t, "a", n, o(e, t))
      }
    },
    4463: (e, t, n) =>{
      "use strict";
      e.exports = function (e, t, n) {
        var a,
        l,
        u,
        s = o(e, t),
        c = s[0],
        f = n ? function (e) {
          var t = e.spread,
          n = e.children,
          r = n.length,
          o = - 1;
          for (; !t && ++o < r; ) t = i(n[o]);
          return t
        }(n) : i(t),
        p = {
        },
        d = [
        ];
        "boolean" == typeof t.checked && (c && "p"=== c.tagName || (c = e(null, "p", [
        ]), s.unshift(c)), c.children.length > 0 && c.children.unshift(r("text", " ")), c.children.unshift(e(null, "input", {
          type: "checkbox",
          checked: t.checked,
          disabled: !0
        })), p.className = [
          "task-list-item"
        ]);
        a = s.length,
        l = - 1;
        for (; ++l < a; ) u = s[l],
        (f || 0 !== l || "p" !== u.tagName) && d.push(r("text", "\n")),
        "p" !== u.tagName || f ? d.push(u) : d = d.concat(u.children);
        a && (f || "p" !== u.tagName) && d.push(r("text", "\n"));
        return e(t, "li", p, d)
      };
      var r = n(914),
      o = n(5426);
      function i(e) {
        var t = e.spread;
        return null == t ? e.children.length > 1 : t
      }
    },
    7888: (e, t, n) =>{
      "use strict";
      e.exports = function (e, t) {
        var n,
        i,
        a = {
        },
        l = t.ordered ? "ol" : "ul",
        u = - 1;
        "number" == typeof t.start && 1 !== t.start && (a.start = t.start);
        n = o(e, t),
        i = n.length;
        for (; ++u < i; ) if (n[u].properties.className && - 1 !== n[u].properties.className.indexOf("task-list-item")) {
          a.className = [
            "contains-task-list"
          ];
          break
        }
        return e(t, l, a, r(n, !0))
      };
      var r = n(6115),
      o = n(5426)
    },
    8346: (e, t, n) =>{
      "use strict";
      e.exports = function (e, t) {
        return e(t, "p", r(e, t))
      };
      var r = n(5426)
    },
    8100: (e, t, n) =>{
      "use strict";
      e.exports = function (e, t) {
        return e.augment(t, r("root", o(i(e, t))))
      };
      var r = n(914),
      o = n(6115),
      i = n(5426)
    },
    4970: (e, t, n) =>{
      "use strict";
      e.exports = function (e, t) {
        return e(t, "strong", r(e, t))
      };
      var r = n(5426)
    },
    2605: (e, t, n) =>{
      "use strict";
      e.exports = function (e, t) {
        var n,
        a,
        l,
        u,
        s,
        c = t.children,
        f = c.length,
        p = t.align || [
        ],
        d = p.length,
        h = [
        ];
        for (; f--; ) {
          for (a = c[f].children, u = 0=== f ? "th" : "td", n = d || a.length, l = [
          ]; n--; ) s = a[n],
          l[n] = e(s, u, {
            align: p[n]
          }, s ? i(e, s) : [
          ]);
          h[f] = e(c[f], "tr", o(l, !0))
        }
        return e(t, "table", o([e(h[0].position, "thead", o([h[0]], !0))].concat(h[1] ? e({
          start: r.start(h[1]),
          end: r.end(h[h.length - 1])
        }, "tbody", o(h.slice(1), !0)) : [
        ]), !0))
      };
      var r = n(7361),
      o = n(6115),
      i = n(5426)
    },
    989: (e, t, n) =>{
      "use strict";
      e.exports = function (e, t) {
        return e.augment(t, r("text", String(t.value).replace(/[ \t]*(\r?\n|\r)[ \t]*/g, "$1")))
      };
      var r = n(914)
    },
    7552: e=>{
      "use strict";
      e.exports = function (e, t) {
        return e(t, "hr")
      }
    },
    1601: (e, t, n) =>{
      "use strict";
      e.exports = function (e, t) {
        var n = function (e, t) {
          var n = t || {
          };
          void 0=== n.allowDangerousHTML || p || (p = !0, console.warn("mdast-util-to-hast: deprecation: `allowDangerousHTML` is nonstandard, use `allowDangerousHtml` instead"));
          var r = n.allowDangerousHtml || n.allowDangerousHTML,
          u = {
          };
          return d.dangerous = r,
          d.definition = l(e),
          d.footnoteById = u,
          d.footnoteOrder = [
          ],
          d.augment = s,
          d.handlers = Object.assign({
          }, c, n.handlers),
          d.unknownHandler = n.unknownHandler,
          d.passThrough = n.passThrough,
          o(e, "footnoteDefinition", h),
          d;
          function s(e, t) {
            var n,
            r;
            return e && e.data && ((n = e.data).hName && ("element" !== t.type && (t = {
              type: "element",
              tagName: "",
              properties: {
              },
              children: [
              ]
            }), t.tagName = n.hName), "element"=== t.type && n.hProperties && (t.properties = Object.assign({
            }, t.properties, n.hProperties)), t.children && n.hChildren && (t.children = n.hChildren)),
            r = e && e.position ? e : {
              position: e
            },
            a(r) || (t.position = {
              start: i.start(r),
              end: i.end(r)
            }),
            t
          }
          function d(e, t, n, r) {
            return null == r && "object" == typeof n && "length"in n && (r = n, n = {
            }),
            s(e, {
              type: "element",
              tagName: t,
              properties: n || {
              },
              children: r || [
              ]
            })
          }
          function h(e) {
            var t = String(e.identifier).toUpperCase();
            f.call(u, t) || (u[t] = e)
          }
        }(e, t),
        d = u(n, e),
        h = s(n);
        h && (d.children = d.children.concat(r("text", "\n"), h));
        return d
      };
      var r = n(914),
      o = n(8681),
      i = n(7361),
      a = n(1744),
      l = n(6630),
      u = n(719),
      s = n(1696),
      c = n(4617),
      f = {
      }.hasOwnProperty,
      p = !1
    },
    719: (e, t, n) =>{
      "use strict";
      e.exports = function (e, t, n) {
        var r,
        o = t && t.type;
        if (!o) throw new Error("Expected node, got `" + t + "`");
        r = i.call(e.handlers, o) ? e.handlers[o] : e.passThrough && e.passThrough.indexOf(o) > - 1 ? l : e.unknownHandler;
        return ("function" == typeof r ? r : a) (e, t, n)
      };
      var r = n(914),
      o = n(5426),
      i = {
      }.hasOwnProperty;
      function a(e, t) {
        return function (e) {
          var t = e.data || {
          };
          if (i.call(t, "hName") || i.call(t, "hProperties") || i.call(t, "hChildren")) return !1;
          return "value"in e
        }(t) ? e.augment(t, r("text", t.value)) : e(t, "div", o(e, t))
      }
      function l(e, t) {
        var n;
        return t.children ? ((n = Object.assign({
        }, t)).children = o(e, t), n) : t
      }
    },
    713: (e, t, n) =>{
      "use strict";
      e.exports = function (e, t) {
        var n,
        i,
        a,
        l = t.referenceType,
        u = "]";
        "collapsed"=== l ? u += "[]" : "full"=== l && (u += "[" + (t.label || t.identifier) + "]");
        if ("imageReference"=== t.type) return r("text", "![" + t.alt + u);
        n = o(e, t),
        (i = n[0]) && "text"=== i.type ? i.value = "[" + i.value : n.unshift(r("text", "["));
        (a = n[n.length - 1]) && "text"=== a.type ? a.value += u : n.push(r("text", u));
        return n
      };
      var r = n(914),
      o = n(5426)
    },
    6115: (e, t, n) =>{
      "use strict";
      e.exports = function (e, t) {
        var n = [
        ],
        o = - 1,
        i = e.length;
        t && n.push(r("text", "\n"));
        for (; ++o < i; ) o && n.push(r("text", "\n")),
        n.push(e[o]);
        t && e.length > 0 && n.push(r("text", "\n"));
        return n
      };
      var r = n(914)
    },
    9007: e=>{
      e.exports = function (e) {
        return e
      }
    },
    9255: (e, t, n) =>{
      "use strict";
      e.exports = u;
      var r = n(8145),
      o = n(9007),
      i = !0,
      a = "skip",
      l = !1;
      function u(e, t, n, u) {
        var s,
        c;
        "function" == typeof t && "function" != typeof n && (u = n, n = t, t = null),
        c = r(t),
        s = u ? - 1 : 1,
        function e(r, f, p) {
          var d,
          h = "object" == typeof r && null !== r ? r : {
          };
          "string" == typeof h.type && (d = "string" == typeof h.tagName ? h.tagName : "string" == typeof h.name ? h.name : void 0, g.displayName = "node (" + o(h.type + (d ? "<" + d + ">" : "")) + ")");
          return g;
          function g() {
            var o,
            d,
            h = p.concat(r),
            g = [
            ];
            if ((!t || c(r, f, p[p.length - 1] || null)) && (g = function (e) {
              if (null !== e && "object" == typeof e && "length"in e) return e;
              if ("number" == typeof e) return [i,
              e];
              return [e]
            }(n(r, p)), g[0]=== l)) return g;
            if (r.children && g[0] !== a) for (d = (u ? r.children.length : - 1) + s; d > - 1 && d < r.children.length; ) {
              if (o = e(r.children[d], d, h) (), o[0]=== l) return o;
              d = "number" == typeof o[1] ? o[1] : d + s
            }
            return g
          }
        }(e, null, [
        ]) ()
      }
      u.CONTINUE = true,
      u.SKIP = a,
      u.EXIT = l
    },
    8681: (e, t, n) =>{
      "use strict";
      e.exports = l;
      var r = n(9255),
      o = r.CONTINUE,
      i = r.SKIP,
      a = r.EXIT;
      function l(e, t, n, o) {
        "function" == typeof t && "function" != typeof n && (o = n, n = t, t = null),
        r(e, t, (function (e, t) {
          var r = t[t.length - 1],
          o = r ? r.children.indexOf(e) : null;
          return n(e, o, r)
        }), o)
      }
      l.CONTINUE = o,
      l.SKIP = i,
      l.EXIT = a
    },
    4999: e=>{
      "use strict";
      function t(e) {
        return e && (e.value || e.alt || e.title || "children"in e && n(e.children) || "length"in e && n(e)) || ""
      }
      function n(e) {
        for (var n = [
        ], r = - 1; ++r < e.length; ) n[r] = t(e[r]);
        return n.join("")
      }
      e.exports = t
    },
    729: e=>{
      "use strict";
      var t = {
      };
      function n(e, r, o) {
        var i,
        a,
        l,
        u,
        s,
        c = "";
        for ("string" != typeof r && (o = r, r = n.defaultChars), void 0=== o && (o = !0), s = function (e) {
          var n,
          r,
          o = t[e];
          if (o) return o;
          for (o = t[e] = [
          ], n = 0; n < 128; n++) r = String.fromCharCode(n),
          /^[0-9a-z]$/i.test(r) ? o.push(r) : o.push("%" + ("0" + n.toString(16).toUpperCase()).slice( - 2));
          for (n = 0; n < e.length; n++) o[e.charCodeAt(n)] = e[n];
          return o
        }(r), i = 0, a = e.length; i < a; i++) if (l = e.charCodeAt(i), o && 37=== l && i + 2 < a && /^[0-9a-f]{2}$/i.test(e.slice(i + 1, i + 3))) c += e.slice(i, i + 3),
        i += 2;
         else if (l < 128) c += s[l];
         else if (l >= 55296 && l <= 57343) {
          if (l >= 55296 && l <= 56319 && i + 1 < a && (u = e.charCodeAt(i + 1)) >= 56320 && u <= 57343) {
            c += encodeURIComponent(e[i] + e[i + 1]),
            i++;
            continue
          }
          c += "%EF%BF%BD"
        } else c += encodeURIComponent(e[i]);
        return c
      }
      n.defaultChars = ";/?:@&=+$,-_.!~*'()#",
      n.componentChars = "-_.!~*'()",
      e.exports = n
    },
    6734: (e, t, n) =>{
      "use strict";
      var r = n(2841) (/[A-Za-z]/);
      e.exports = r
    },
    6712: (e, t, n) =>{
      "use strict";
      var r = n(2841) (/[\dA-Za-z]/);
      e.exports = r
    },
    3571: (e, t, n) =>{
      "use strict";
      var r = n(2841) (/[#-'*+\--9=?A-Z^-~]/);
      e.exports = r
    },
    9696: e=>{
      "use strict";
      e.exports = function (e) {
        return e < 32 || 127=== e
      }
    },
    3977: (e, t, n) =>{
      "use strict";
      var r = n(2841) (/\d/);
      e.exports = r
    },
    6238: (e, t, n) =>{
      "use strict";
      var r = n(2841) (/[\dA-Fa-f]/);
      e.exports = r
    },
    3074: (e, t, n) =>{
      "use strict";
      var r = n(2841) (/[!-/:-@[-`{-~]/);
      e.exports = r
    },
    8367: e=>{
      "use strict";
      e.exports = function (e) {
        return e < 0 || 32=== e
      }
    },
    7238: e=>{
      "use strict";
      e.exports = function (e) {
        return e < - 2
      }
    },
    3654: e=>{
      "use strict";
      e.exports = function (e) {
        return - 2=== e || - 1=== e || 32=== e
      }
    },
    6996: (e, t, n) =>{
      "use strict";
      var r = n(6830),
      o = n(2841) (r);
      e.exports = o
    },
    395: (e, t, n) =>{
      "use strict";
      var r = n(2841) (/\s/);
      e.exports = r
    },
    9198: e=>{
      "use strict";
      var t = Object.assign;
      e.exports = t
    },
    3267: e=>{
      "use strict";
      var t = String.fromCharCode;
      e.exports = t
    },
    6706: e=>{
      "use strict";
      var t = {
      }.hasOwnProperty;
      e.exports = t
    },
    7139: e=>{
      "use strict";
      e.exports = [
        "address",
        "article",
        "aside",
        "base",
        "basefont",
        "blockquote",
        "body",
        "caption",
        "center",
        "col",
        "colgroup",
        "dd",
        "details",
        "dialog",
        "dir",
        "div",
        "dl",
        "dt",
        "fieldset",
        "figcaption",
        "figure",
        "footer",
        "form",
        "frame",
        "frameset",
        "h1",
        "h2",
        "h3",
        "h4",
        "h5",
        "h6",
        "head",
        "header",
        "hr",
        "html",
        "iframe",
        "legend",
        "li",
        "link",
        "main",
        "menu",
        "menuitem",
        "nav",
        "noframes",
        "ol",
        "optgroup",
        "option",
        "p",
        "param",
        "section",
        "source",
        "summary",
        "table",
        "tbody",
        "td",
        "tfoot",
        "th",
        "thead",
        "title",
        "tr",
        "track",
        "ul"
      ]
    },
    5823: e=>{
      "use strict";
      e.exports = [
        "pre",
        "script",
        "style",
        "textarea"
      ]
    },
    1362: e=>{
      "use strict";
      var t = [
      ].splice;
      e.exports = t
    },
    6830: e=>{
      "use strict";
      e.exports = /[!-\/:-@\[-`\{-~\xA1\xA7\xAB\xB6\xB7\xBB\xBF\u037E\u0387\u055A-\u055F\u0589\u058A\u05BE\u05C0\u05C3\u05C6\u05F3\u05F4\u0609\u060A\u060C\u060D\u061B\u061E\u061F\u066A-\u066D\u06D4\u0700-\u070D\u07F7-\u07F9\u0830-\u083E\u085E\u0964\u0965\u0970\u09FD\u0A76\u0AF0\u0C77\u0C84\u0DF4\u0E4F\u0E5A\u0E5B\u0F04-\u0F12\u0F14\u0F3A-\u0F3D\u0F85\u0FD0-\u0FD4\u0FD9\u0FDA\u104A-\u104F\u10FB\u1360-\u1368\u1400\u166E\u169B\u169C\u16EB-\u16ED\u1735\u1736\u17D4-\u17D6\u17D8-\u17DA\u1800-\u180A\u1944\u1945\u1A1E\u1A1F\u1AA0-\u1AA6\u1AA8-\u1AAD\u1B5A-\u1B60\u1BFC-\u1BFF\u1C3B-\u1C3F\u1C7E\u1C7F\u1CC0-\u1CC7\u1CD3\u2010-\u2027\u2030-\u2043\u2045-\u2051\u2053-\u205E\u207D\u207E\u208D\u208E\u2308-\u230B\u2329\u232A\u2768-\u2775\u27C5\u27C6\u27E6-\u27EF\u2983-\u2998\u29D8-\u29DB\u29FC\u29FD\u2CF9-\u2CFC\u2CFE\u2CFF\u2D70\u2E00-\u2E2E\u2E30-\u2E4F\u2E52\u3001-\u3003\u3008-\u3011\u3014-\u301F\u3030\u303D\u30A0\u30FB\uA4FE\uA4FF\uA60D-\uA60F\uA673\uA67E\uA6F2-\uA6F7\uA874-\uA877\uA8CE\uA8CF\uA8F8-\uA8FA\uA8FC\uA92E\uA92F\uA95F\uA9C1-\uA9CD\uA9DE\uA9DF\uAA5C-\uAA5F\uAADE\uAADF\uAAF0\uAAF1\uABEB\uFD3E\uFD3F\uFE10-\uFE19\uFE30-\uFE52\uFE54-\uFE61\uFE63\uFE68\uFE6A\uFE6B\uFF01-\uFF03\uFF05-\uFF0A\uFF0C-\uFF0F\uFF1A\uFF1B\uFF1F\uFF20\uFF3B-\uFF3D\uFF3F\uFF5B\uFF5D\uFF5F-\uFF65]/
    },
    6274: (e, t, n) =>{
      "use strict";
      Object.defineProperty(t, "__esModule", {
        value: !0
      });
      var r = n(7082),
      o = n(7542),
      i = n(1349),
      a = n(5485),
      l = n(9653),
      u = n(6713),
      s = n(6597),
      c = n(431),
      f = n(26),
      p = n(3865),
      d = n(5694),
      h = n(5565),
      g = n(6872),
      m = n(8911),
      v = n(1294),
      y = n(6215),
      b = n(534),
      w = n(2607),
      x = n(6931),
      _ = n(5874),
      k = n(7039),
      S = {
        42: x,
        43: x,
        45: x,
        48: x,
        49: x,
        50: x,
        51: x,
        52: x,
        53: x,
        54: x,
        55: x,
        56: x,
        57: x,
        62: a
      },
      C = {
        91: p
      },
      E = {
        "-2": c,
        "-1": c,
        32: c
      },
      P = {
        35: h,
        42: k,
        45: [
          _,
          k
        ],
        60: g,
        61: _,
        95: k,
        96: s,
        126: s
      },
      j = {
        38: u,
        92: l
      },
      O = {
        "-5": w,
        "-4": w,
        "-3": w,
        33: y,
        38: u,
        42: o,
        60: [
          i,
          m
        ],
        91: b,
        92: [
          d,
          l
        ],
        93: v,
        95: o,
        96: f
      },
      T = {
        null: [
          o,
          r.resolver
        ]
      };
      t.contentInitial = C,
      t.disable = {
        null: [
        ]
      },
      t.document = S,
      t.flow = P,
      t.flowInitial = E,
      t.insideSpan = T,
      t.string = j,
      t.text = O
    },
    3745: (e, t, n) =>{
      "use strict";
      Object.defineProperty(t, "__esModule", {
        value: !0
      });
      var r = n(7238),
      o = n(2928),
      i = function (e) {
        var t,
        n = e.attempt(this.parser.constructs.contentInitial, (function (t) {
          if (null=== t) return void e.consume(t);
          return e.enter("lineEnding"),
          e.consume(t),
          e.exit("lineEnding"),
          o(e, n, "linePrefix")
        }), (function (t) {
          return e.enter("paragraph"),
          i(t)
        }));
        return n;
        function i(n) {
          var r = e.enter("chunkText", {
            contentType: "text",
            previous: t
          });
          return t && (t.next = r),
          t = r,
          a(n)
        }
        function a(t) {
          return null=== t ? (e.exit("chunkText"), e.exit("paragraph"), void e.consume(t)) : r(t) ? (e.consume(t), e.exit("chunkText"), i) : (e.consume(t), a)
        }
      };
      t.tokenize = i
    },
    4201: (e, t, n) =>{
      "use strict";
      Object.defineProperty(t, "__esModule", {
        value: !0
      });
      var r = n(7238),
      o = n(2928),
      i = n(6532),
      a = function (e) {
        var t,
        n,
        o,
        a = this,
        s = [
        ],
        c = 0,
        f = {
          tokenize: function (e, r) {
            var o = 0;
            return t = {
            },
            c;
            function c(r) {
              return o < s.length ? (a.containerState = s[o][1], e.attempt(s[o][0].continuation, f, p) (r)) : n.currentConstruct && n.currentConstruct.concrete ? (t.flowContinue = !0, g(r)) : (a.interrupt = n.currentConstruct && n.currentConstruct.interruptible, a.containerState = {
              }, e.attempt(l, h, g) (r))
            }
            function f(e) {
              return o++,
              a.containerState._closeFlow ? h(e) : c(e)
            }
            function p(t) {
              return n.currentConstruct && n.currentConstruct.lazy ? (a.containerState = {
              }, e.attempt(l, h, e.attempt(u, h, e.check(i, h, d))) (t)) : h(t)
            }
            function d(e) {
              return o = s.length,
              t.lazy = !0,
              t.flowContinue = !0,
              g(e)
            }
            function h(e) {
              return t.flowEnd = !0,
              g(e)
            }
            function g(e) {
              return t.continued = o,
              a.interrupt = a.containerState = void 0,
              r(e)
            }
          },
          partial: !0
        };
        return p;
        function p(t) {
          return c < s.length ? (a.containerState = s[c][1], e.attempt(s[c][0].continuation, d, h) (t)) : h(t)
        }
        function d(e) {
          return c++,
          p(e)
        }
        function h(r) {
          return t && t.flowContinue ? m(r) : (a.interrupt = n && n.currentConstruct && n.currentConstruct.interruptible, a.containerState = {
          }, e.attempt(l, g, m) (r))
        }
        function g(e) {
          return s.push([a.currentConstruct,
          a.containerState]),
          a.containerState = void 0,
          h(e)
        }
        function m(t) {
          return null=== t ? (w(0, !0), void e.consume(t)) : (n = n || a.parser.flow(a.now()), e.enter("chunkFlow", {
            contentType: "flow",
            previous: o,
            _tokenizer: n
          }), v(t))
        }
        function v(t) {
          return null=== t ? (b(e.exit("chunkFlow")), m(t)) : r(t) ? (e.consume(t), b(e.exit("chunkFlow")), e.check(f, y)) : (e.consume(t), v)
        }
        function y(e) {
          return w(t.continued, t && t.flowEnd),
          c = 0,
          p(e)
        }
        function b(e) {
          o && (o.next = e),
          o = e,
          n.lazy = t && t.lazy,
          n.defineSkip(e.start),
          n.write(a.sliceStream(e))
        }
        function w(t, r) {
          var i = s.length;
          for (n && r && (n.write([null]), o = n = void 0); i-- > t; ) a.containerState = s[i][1],
          s[i][0].exit.call(a, e);
          s.length = t
        }
      },
      l = {
        tokenize: function (e, t, n) {
          return o(e, e.attempt(this.parser.constructs.document, t, n), "linePrefix", this.parser.constructs.disable.null.indexOf("codeIndented") > - 1 ? void 0 : 4)
        }
      },
      u = {
        tokenize: function (e, t, n) {
          return o(e, e.lazy(this.parser.constructs.flow, t, n), "linePrefix", this.parser.constructs.disable.null.indexOf("codeIndented") > - 1 ? void 0 : 4)
        }
      };
      t.tokenize = a
    },
    2871: (e, t, n) =>{
      "use strict";
      Object.defineProperty(t, "__esModule", {
        value: !0
      });
      var r = n(4590),
      o = n(2928),
      i = n(6532),
      a = function (e) {
        var t = this,
        n = e.attempt(i, (function (r) {
          if (null=== r) return void e.consume(r);
          return e.enter("lineEndingBlank"),
          e.consume(r),
          e.exit("lineEndingBlank"),
          t.currentConstruct = void 0,
          n
        }), e.attempt(this.parser.constructs.flowInitial, a, o(e, e.attempt(this.parser.constructs.flow, a, e.attempt(r, a)), "linePrefix")));
        return n;
        function a(r) {
          if (null !== r) return e.enter("lineEnding"),
          e.consume(r),
          e.exit("lineEnding"),
          t.currentConstruct = void 0,
          n;
          e.consume(r)
        }
      };
      t.tokenize = a
    },
    7082: (e, t, n) =>{
      "use strict";
      Object.defineProperty(t, "__esModule", {
        value: !0
      });
      var r = n(9198),
      o = n(5923),
      i = u("text"),
      a = u("string"),
      l = {
        resolveAll: s()
      };
      function u(e) {
        return {
          tokenize: function (t) {
            var n = this,
            r = this.parser.constructs[e],
            o = t.attempt(r, i, a);
            return i;
            function i(e) {
              return u(e) ? o(e) : a(e)
            }
            function a(e) {
              if (null !== e) return t.enter("data"),
              t.consume(e),
              l;
              t.consume(e)
            }
            function l(e) {
              return u(e) ? (t.exit("data"), o(e)) : (t.consume(e), l)
            }
            function u(e) {
              var t = r[e],
              o = - 1;
              if (null=== e) return !0;
              if (t) for (; ++o < t.length; ) if (!t[o].previous || t[o].previous.call(n, n.previous)) return !0
            }
          },
          resolveAll: s("text"=== e ? c : void 0)
        }
      }
      function s(e) {
        return function (t, n) {
          var r,
          o = - 1;
          for (; ++o <= t.length; ) void 0=== r ? t[o] && "data"=== t[o][1].type && (r = o, o++) : t[o] && "data"=== t[o][1].type || (o !== r + 2 && (t[r][1].end = t[o - 1][1].end, t.splice(r + 2, o - r - 2), o = r + 2), r = void 0);
          return e ? e(t, n) : t
        }
      }
      function c(e, t) {
        for (var n, i, a, l, u, s, c, f, p = - 1; ++p <= e.length; ) if ((p=== e.length || "lineEnding"=== e[p][1].type) && "data"=== e[p - 1][1].type) {
          for (i = e[p - 1][1], l = (n = t.sliceStream(i)).length, u = - 1, s = 0, c = void 0; l--; ) if ("string" == typeof (a = n[l])) {
            for (u = a.length; 32=== a.charCodeAt(u - 1); ) s++,
            u--;
            if (u) break;
            u = - 1
          } else if ( - 2=== a) c = !0,
          s++;
           else if ( - 1 !== a) {
            l++;
            break
          }
          s && (f = {
            type: p=== e.length || c || s < 2 ? "lineSuffix" : "hardBreakTrailing",
            start: {
              line: i.end.line,
              column: i.end.column - s,
              offset: i.end.offset - s,
              _index: i.start._index + l,
              _bufferIndex: l ? u : i.start._bufferIndex + u
            },
            end: o(i.end)
          }, i.end = o(f.start), i.start.offset=== i.end.offset ? r(i, f) : (e.splice(p, 0, [
            "enter",
            f,
            t
          ], [
            "exit",
            f,
            t
          ]), p += 2)),
          p++
        }
        return e
      }
      t.resolver = l,
      t.string = a,
      t.text = i
    },
    2976: (e, t, n) =>{
      "use strict";
      var r = n(3745),
      o = n(4201),
      i = n(2871),
      a = n(7082),
      l = n(2952),
      u = n(1388),
      s = n(8180),
      c = n(6274);
      e.exports = function (e) {
        var t = {
          defined: [
          ],
          constructs: l([c].concat(s((e || {
          }).extensions))),
          content: n(r),
          document: n(o),
          flow: n(i),
          string: n(a.string),
          text: n(a.text)
        };
        return t;
        function n(e) {
          return function (n) {
            return u(t, e, n)
          }
        }
      }
    },
    1242: (e, t, n) =>{
      "use strict";
      var r = n(4423);
      e.exports = function (e) {
        for (; !r(e); );
        return e
      }
    },
    162: e=>{
      "use strict";
      var t = /[\0\t\n\r]/g;
      e.exports = function () {
        var e,
        n = !0,
        r = 1,
        o = "";
        return function (i, a, l) {
          var u,
          s,
          c,
          f,
          p,
          d = [
          ];
          i = o + i.toString(a),
          c = 0,
          o = "",
          n && (65279=== i.charCodeAt(0) && c++, n = void 0);
          for (; c < i.length; ) {
            if (t.lastIndex = c, u = t.exec(i), f = u ? u.index : i.length, p = i.charCodeAt(f), !u) {
              o = i.slice(c);
              break
            }
            if (10=== p && c=== f && e) d.push( - 3),
            e = void 0;
             else if (e && (d.push( - 5), e = void 0), c < f && (d.push(i.slice(c, f)), r += f - c), 0=== p) d.push(65533),
            r++;
             else if (9=== p) for (s = 4 * Math.ceil(r/ 4), d.push( - 2); r++ < s; ) d.push( - 1);
             else 10=== p ? (d.push( - 4), r = 1) : (e = !0, r = 1);
            c = f + 1
          }
          l && (e && d.push( - 5), o && d.push(o), d.push(null));
          return d
        }
      }
    },
    7542: (e, t, n) =>{
      "use strict";
      var r = n(8811),
      o = n(6808),
      i = n(9444),
      a = n(5644),
      l = n(8280),
      u = n(5923),
      s = {
        name: "attention",
        tokenize: function (e, t) {
          var n,
          r = i(this.previous);
          return function (t) {
            return e.enter("attentionSequence"),
            n = t,
            o(t)
          };
          function o(a) {
            var l,
            u,
            s,
            c;
            return a=== n ? (e.consume(a), o) : (l = e.exit("attentionSequence"), s = !(u = i(a)) || 2=== u && r, c = !r || 2=== r && u, l._open = 42=== n ? s : s && (r || !c), l._close = 42=== n ? c : c && (u || !s), t(a))
          }
        },
        resolveAll: function (e, t) {
          var n,
          i,
          s,
          c,
          f,
          p,
          d,
          h,
          g = - 1;
          for (; ++g < e.length; ) if ("enter"=== e[g][0] && "attentionSequence"=== e[g][1].type && e[g][1]._close) for (n = g; n--; ) if ("exit"=== e[n][0] && "attentionSequence"=== e[n][1].type && e[n][1]._open && t.sliceSerialize(e[n][1]).charCodeAt(0) === t.sliceSerialize(e[g][1]).charCodeAt(0)) {
            if ((e[n][1]._close || e[g][1]._open) && (e[g][1].end.offset - e[g][1].start.offset) % 3 && !((e[n][1].end.offset - e[n][1].start.offset + e[g][1].end.offset - e[g][1].start.offset) % 3)) continue;
            p = e[n][1].end.offset - e[n][1].start.offset > 1 && e[g][1].end.offset - e[g][1].start.offset > 1 ? 2 : 1,
            c = {
              type: p > 1 ? "strongSequence" : "emphasisSequence",
              start: a(u(e[n][1].end), - p),
              end: u(e[n][1].end)
            },
            f = {
              type: p > 1 ? "strongSequence" : "emphasisSequence",
              start: u(e[g][1].start),
              end: a(u(e[g][1].start), p)
            },
            s = {
              type: p > 1 ? "strongText" : "emphasisText",
              start: u(e[n][1].end),
              end: u(e[g][1].start)
            },
            i = {
              type: p > 1 ? "strong" : "emphasis",
              start: u(c.start),
              end: u(f.end)
            },
            e[n][1].end = u(c.start),
            e[g][1].start = u(f.end),
            d = [
            ],
            e[n][1].end.offset - e[n][1].start.offset && (d = r(d, [
              ["enter",
              e[n][1],
              t],
              [
                "exit",
                e[n][1],
                t
              ]
            ])),
            d = r(d, [
              ["enter",
              i,
              t],
              [
                "enter",
                c,
                t
              ],
              [
                "exit",
                c,
                t
              ],
              [
                "enter",
                s,
                t
              ]
            ]),
            d = r(d, l(t.parser.constructs.insideSpan.null, e.slice(n + 1, g), t)),
            d = r(d, [
              ["exit",
              s,
              t],
              [
                "enter",
                f,
                t
              ],
              [
                "exit",
                f,
                t
              ],
              [
                "exit",
                i,
                t
              ]
            ]),
            e[g][1].end.offset - e[g][1].start.offset ? (h = 2, d = r(d, [
              ["enter",
              e[g][1],
              t],
              [
                "exit",
                e[g][1],
                t
              ]
            ])) : h = 0,
            o(e, n - 1, g - n + 3, d),
            g = n + d.length - h - 2;
            break
          }
          g = - 1;
          for (; ++g < e.length; ) "attentionSequence"=== e[g][1].type && (e[g][1].type = "data");
          return e
        }
      };
      e.exports = s
    },
    1349: (e, t, n) =>{
      "use strict";
      var r = n(6734),
      o = n(6712),
      i = n(3571),
      a = n(9696),
      l = {
        name: "autolink",
        tokenize: function (e, t, n) {
          var l = 1;
          return function (t) {
            return e.enter("autolink"),
            e.enter("autolinkMarker"),
            e.consume(t),
            e.exit("autolinkMarker"),
            e.enter("autolinkProtocol"),
            u
          };
          function u(t) {
            return r(t) ? (e.consume(t), s) : i(t) ? p(t) : n(t)
          }
          function s(e) {
            return 43=== e || 45=== e || 46=== e || o(e) ? c(e) : p(e)
          }
          function c(t) {
            return 58=== t ? (e.consume(t), f) : (43=== t || 45=== t || 46=== t || o(t)) && l++ < 32 ? (e.consume(t), c) : p(t)
          }
          function f(t) {
            return 62=== t ? (e.exit("autolinkProtocol"), m(t)) : 32=== t || 60=== t || a(t) ? n(t) : (e.consume(t), f)
          }
          function p(t) {
            return 64=== t ? (e.consume(t), l = 0, d) : i(t) ? (e.consume(t), p) : n(t)
          }
          function d(e) {
            return o(e) ? h(e) : n(e)
          }
          function h(t) {
            return 46=== t ? (e.consume(t), l = 0, d) : 62=== t ? (e.exit("autolinkProtocol").type = "autolinkEmail", m(t)) : g(t)
          }
          function g(t) {
            return (45=== t || o(t)) && l++ < 63 ? (e.consume(t), 45=== t ? g : h) : n(t)
          }
          function m(n) {
            return e.enter("autolinkMarker"),
            e.consume(n),
            e.exit("autolinkMarker"),
            e.exit("autolink"),
            t
          }
        }
      };
      e.exports = l
    },
    5485: (e, t, n) =>{
      "use strict";
      var r = n(3654),
      o = n(2928),
      i = {
        name: "blockQuote",
        tokenize: function (e, t, n) {
          var o = this;
          return function (t) {
            if (62=== t) return o.containerState.open || (e.enter("blockQuote", {
              _container: !0
            }), o.containerState.open = !0),
            e.enter("blockQuotePrefix"),
            e.enter("blockQuoteMarker"),
            e.consume(t),
            e.exit("blockQuoteMarker"),
            i;
            return n(t)
          };
          function i(n) {
            return r(n) ? (e.enter("blockQuotePrefixWhitespace"), e.consume(n), e.exit("blockQuotePrefixWhitespace"), e.exit("blockQuotePrefix"), t) : (e.exit("blockQuotePrefix"), t(n))
          }
        },
        continuation: {
          tokenize: function (e, t, n) {
            return o(e, e.attempt(i, t, n), "linePrefix", this.parser.constructs.disable.null.indexOf("codeIndented") > - 1 ? void 0 : 4)
          }
        },
        exit: function (e) {
          e.exit("blockQuote")
        }
      };
      e.exports = i
    },
    9653: (e, t, n) =>{
      "use strict";
      var r = n(3074),
      o = {
        name: "characterEscape",
        tokenize: function (e, t, n) {
          return function (t) {
            return e.enter("characterEscape"),
            e.enter("escapeMarker"),
            e.consume(t),
            e.exit("escapeMarker"),
            o
          };
          function o(o) {
            return r(o) ? (e.enter("characterEscapeValue"), e.consume(o), e.exit("characterEscapeValue"), e.exit("characterEscape"), t) : n(o)
          }
        }
      };
      e.exports = o
    },
    6713: (e, t, n) =>{
      "use strict";
      var r = n(9435),
      o = n(6712),
      i = n(3977),
      a = n(6238);
      function l(e) {
        return e && "object" == typeof e && "default"in e ? e : {
        default:
          e
        }
      }
      var u = l(r),
      s = {
        name: "characterReference",
        tokenize: function (e, t, n) {
          var r,
          l,
          s = this,
          c = 0;
          return function (t) {
            return e.enter("characterReference"),
            e.enter("characterReferenceMarker"),
            e.consume(t),
            e.exit("characterReferenceMarker"),
            f
          };
          function f(t) {
            return 35=== t ? (e.enter("characterReferenceMarkerNumeric"), e.consume(t), e.exit("characterReferenceMarkerNumeric"), p) : (e.enter("characterReferenceValue"), r = 31, l = o, d(t))
          }
          function p(t) {
            return 88=== t || 120=== t ? (e.enter("characterReferenceMarkerHexadecimal"), e.consume(t), e.exit("characterReferenceMarkerHexadecimal"), e.enter("characterReferenceValue"), r = 6, l = a, d) : (e.enter("characterReferenceValue"), r = 7, l = i, d(t))
          }
          function d(i) {
            var a;
            return 59=== i && c ? (a = e.exit("characterReferenceValue"), l !== o || u.default(s.sliceSerialize(a)) ? (e.enter("characterReferenceMarker"), e.consume(i), e.exit("characterReferenceMarker"), e.exit("characterReference"), t) : n(i)) : l(i) && c++ < r ? (e.consume(i), d) : n(i)
          }
        }
      };
      e.exports = s
    },
    6597: (e, t, n) =>{
      "use strict";
      var r = n(7238),
      o = n(8367),
      i = n(5096),
      a = n(2928),
      l = {
        name: "codeFenced",
        tokenize: function (e, t, n) {
          var l,
          u = this,
          s = {
            tokenize: function (e, t, n) {
              var o = 0;
              return a(e, i, "linePrefix", this.parser.constructs.disable.null.indexOf("codeIndented") > - 1 ? void 0 : 4);
              function i(t) {
                return e.enter("codeFencedFence"),
                e.enter("codeFencedFenceSequence"),
                u(t)
              }
              function u(t) {
                return t=== l ? (e.consume(t), o++, u) : o < f ? n(t) : (e.exit("codeFencedFenceSequence"), a(e, s, "whitespace") (t))
              }
              function s(o) {
                return null=== o || r(o) ? (e.exit("codeFencedFence"), t(o)) : n(o)
              }
            },
            partial: !0
          },
          c = i(this.events, "linePrefix"),
          f = 0;
          return function (t) {
            return e.enter("codeFenced"),
            e.enter("codeFencedFence"),
            e.enter("codeFencedFenceSequence"),
            l = t,
            p(t)
          };
          function p(t) {
            return t=== l ? (e.consume(t), f++, p) : (e.exit("codeFencedFenceSequence"), f < 3 ? n(t) : a(e, d, "whitespace") (t))
          }
          function d(t) {
            return null=== t || r(t) ? v(t) : (e.enter("codeFencedFenceInfo"), e.enter("chunkString", {
              contentType: "string"
            }), h(t))
          }
          function h(t) {
            return null=== t || o(t) ? (e.exit("chunkString"), e.exit("codeFencedFenceInfo"), a(e, g, "whitespace") (t)) : 96=== t && t=== l ? n(t) : (e.consume(t), h)
          }
          function g(t) {
            return null=== t || r(t) ? v(t) : (e.enter("codeFencedFenceMeta"), e.enter("chunkString", {
              contentType: "string"
            }), m(t))
          }
          function m(t) {
            return null=== t || r(t) ? (e.exit("chunkString"), e.exit("codeFencedFenceMeta"), v(t)) : 96=== t && t=== l ? n(t) : (e.consume(t), m)
          }
          function v(n) {
            return e.exit("codeFencedFence"),
            u.interrupt ? t(n) : y(n)
          }
          function y(t) {
            return null=== t ? w(t) : r(t) ? (e.enter("lineEnding"), e.consume(t), e.exit("lineEnding"), e.attempt(s, w, c ? a(e, y, "linePrefix", c + 1) : y)) : (e.enter("codeFlowValue"), b(t))
          }
          function b(t) {
            return null=== t || r(t) ? (e.exit("codeFlowValue"), y(t)) : (e.consume(t), b)
          }
          function w(n) {
            return e.exit("codeFenced"),
            t(n)
          }
        },
        concrete: !0
      };
      e.exports = l
    },
    431: (e, t, n) =>{
      "use strict";
      var r = n(7238),
      o = n(6808),
      i = n(5096),
      a = n(2928),
      l = {
        name: "codeIndented",
        tokenize: function (e, t, n) {
          return e.attempt(u, o, n);
          function o(n) {
            return null=== n ? t(n) : r(n) ? e.attempt(u, o, t) (n) : (e.enter("codeFlowValue"), i(n))
          }
          function i(t) {
            return null=== t || r(t) ? (e.exit("codeFlowValue"), o(t)) : (e.consume(t), i)
          }
        },
        resolve: function (e, t) {
          var n = {
            type: "codeIndented",
            start: e[0][1].start,
            end: e[e.length - 1][1].end
          };
          return o(e, 0, 0, [
            ["enter",
            n,
            t]
          ]),
          o(e, e.length, 0, [
            ["exit",
            n,
            t]
          ]),
          e
        }
      },
      u = {
        tokenize: function (e, t, n) {
          var o = this;
          return a(e, (function l(u) {
            if (r(u)) return e.enter("lineEnding"),
            e.consume(u),
            e.exit("lineEnding"),
            a(e, l, "linePrefix", 5);
            return i(o.events, "linePrefix") < 4 ? n(u) : t(u)
          }), "linePrefix", 5)
        },
        partial: !0
      };
      e.exports = l
    },
    26: (e, t, n) =>{
      "use strict";
      var r = n(7238),
      o = {
        name: "codeText",
        tokenize: function (e, t, n) {
          var o,
          i,
          a = 0;
          return function (t) {
            return e.enter("codeText"),
            e.enter("codeTextSequence"),
            l(t)
          };
          function l(t) {
            return 96=== t ? (e.consume(t), a++, l) : (e.exit("codeTextSequence"), u(t))
          }
          function u(t) {
            return null=== t ? n(t) : 96=== t ? (i = e.enter("codeTextSequence"), o = 0, c(t)) : 32=== t ? (e.enter("space"), e.consume(t), e.exit("space"), u) : r(t) ? (e.enter("lineEnding"), e.consume(t), e.exit("lineEnding"), u) : (e.enter("codeTextData"), s(t))
          }
          function s(t) {
            return null=== t || 32=== t || 96=== t || r(t) ? (e.exit("codeTextData"), u(t)) : (e.consume(t), s)
          }
          function c(n) {
            return 96=== n ? (e.consume(n), o++, c) : o=== a ? (e.exit("codeTextSequence"), e.exit("codeText"), t(n)) : (i.type = "codeTextData", s(n))
          }
        },
        resolve: function (e) {
          var t,
          n,
          r = e.length - 4,
          o = 3;
          if (!("lineEnding" !== e[o][1].type && "space" !== e[o][1].type || "lineEnding" !== e[r][1].type && "space" !== e[r][1].type)) for (t = o; ++t < r; ) if ("codeTextData"=== e[t][1].type) {
            e[r][1].type = e[o][1].type = "codeTextPadding",
            o += 2,
            r -= 2;
            break
          }
          t = o - 1,
          r++;
          for (; ++t <= r; ) void 0=== n ? t !== r && "lineEnding" !== e[t][1].type && (n = t) : t !== r && "lineEnding" !== e[t][1].type || (e[n][1].type = "codeTextData", t !== n + 2 && (e[n][1].end = e[t - 1][1].end, e.splice(n + 2, t - n - 2), r -= t - n - 2, t = n + 2), n = void 0);
          return e
        },
        previous: function (e) {
          return 96 !== e || "characterEscape"=== this.events[this.events.length - 1][1].type
        }
      };
      e.exports = o
    },
    4590: (e, t, n) =>{
      "use strict";
      var r = n(7238),
      o = n(5096),
      i = n(4423),
      a = n(2928),
      l = {
        tokenize: function (e, t) {
          var n;
          return function (t) {
            return e.enter("content"),
            n = e.enter("chunkContent", {
              contentType: "content"
            }),
            o(t)
          };
          function o(t) {
            return null=== t ? i(t) : r(t) ? e.check(u, a, i) (t) : (e.consume(t), o)
          }
          function i(n) {
            return e.exit("chunkContent"),
            e.exit("content"),
            t(n)
          }
          function a(t) {
            return e.consume(t),
            e.exit("chunkContent"),
            n = n.next = e.enter("chunkContent", {
              contentType: "content",
              previous: n
            }),
            o
          }
        },
        resolve: function (e) {
          return i(e),
          e
        },
        interruptible: !0,
        lazy: !0
      },
      u = {
        tokenize: function (e, t, n) {
          var i = this;
          return function (t) {
            return e.enter("lineEnding"),
            e.consume(t),
            e.exit("lineEnding"),
            a(e, l, "linePrefix")
          };
          function l(a) {
            return null=== a || r(a) ? n(a) : i.parser.constructs.disable.null.indexOf("codeIndented") > - 1 || o(i.events, "linePrefix") < 4 ? e.interrupt(i.parser.constructs.flow, n, t) (a) : t(a)
          }
        },
        partial: !0
      };
      e.exports = l
    },
    3865: (e, t, n) =>{
      "use strict";
      var r = n(7238),
      o = n(8367),
      i = n(5478),
      a = n(8229),
      l = n(7154),
      u = n(2928),
      s = n(1056),
      c = n(9283),
      f = {
        name: "definition",
        tokenize: function (e, t, n) {
          var o,
          c = this;
          return function (t) {
            return e.enter("definition"),
            l.call(c, e, f, n, "definitionLabel", "definitionLabelMarker", "definitionLabelString") (t)
          };
          function f(t) {
            return o = i(c.sliceSerialize(c.events[c.events.length - 1][1]).slice(1, - 1)),
            58=== t ? (e.enter("definitionMarker"), e.consume(t), e.exit("definitionMarker"), s(e, a(e, e.attempt(p, u(e, d, "whitespace"), u(e, d, "whitespace")), n, "definitionDestination", "definitionDestinationLiteral", "definitionDestinationLiteralMarker", "definitionDestinationRaw", "definitionDestinationString"))) : n(t)
          }
          function d(i) {
            return null=== i || r(i) ? (e.exit("definition"), c.parser.defined.indexOf(o) < 0 && c.parser.defined.push(o), t(i)) : n(i)
          }
        }
      },
      p = {
        tokenize: function (e, t, n) {
          return function (t) {
            return o(t) ? s(e, i) (t) : n(t)
          };
          function i(t) {
            return 34=== t || 39=== t || 40=== t ? c(e, u(e, a, "whitespace"), n, "definitionTitle", "definitionTitleMarker", "definitionTitleString") (t) : n(t)
          }
          function a(e) {
            return null=== e || r(e) ? t(e) : n(e)
          }
        },
        partial: !0
      };
      e.exports = f
    },
    8229: (e, t, n) =>{
      "use strict";
      var r = n(9696),
      o = n(8367),
      i = n(7238);
      e.exports = function (e, t, n, a, l, u, s, c, f) {
        var p = f || 1/ 0,
        d = 0;
        return function (t) {
          if (60=== t) return e.enter(a),
          e.enter(l),
          e.enter(u),
          e.consume(t),
          e.exit(u),
          h;
          if (r(t) || 41=== t) return n(t);
          return e.enter(a),
          e.enter(s),
          e.enter(c),
          e.enter("chunkString", {
            contentType: "string"
          }),
          v(t)
        };
        function h(n) {
          return 62=== n ? (e.enter(u), e.consume(n), e.exit(u), e.exit(l), e.exit(a), t) : (e.enter(c), e.enter("chunkString", {
            contentType: "string"
          }), g(n))
        }
        function g(t) {
          return 62=== t ? (e.exit("chunkString"), e.exit(c), h(t)) : null=== t || 60=== t || i(t) ? n(t) : (e.consume(t), 92=== t ? m : g)
        }
        function m(t) {
          return 60=== t || 62=== t || 92=== t ? (e.consume(t), g) : g(t)
        }
        function v(i) {
          return 40=== i ? ++d > p ? n(i) : (e.consume(i), v) : 41=== i ? d-- ? (e.consume(i), v) : (e.exit("chunkString"), e.exit(c), e.exit(s), e.exit(a), t(i)) : null=== i || o(i) ? d ? n(i) : (e.exit("chunkString"), e.exit(c), e.exit(s), e.exit(a), t(i)) : r(i) ? n(i) : (e.consume(i), 92=== i ? y : v)
        }
        function y(t) {
          return 40=== t || 41=== t || 92=== t ? (e.consume(t), v) : v(t)
        }
      }
    },
    7154: (e, t, n) =>{
      "use strict";
      var r = n(7238),
      o = n(3654);
      e.exports = function (e, t, n, i, a, l) {
        var u,
        s = this,
        c = 0;
        return function (t) {
          return e.enter(i),
          e.enter(a),
          e.consume(t),
          e.exit(a),
          e.enter(l),
          f
        };
        function f(o) {
          return null=== o || 91=== o || 93=== o && !u || 94=== o && !c && "_hiddenFootnoteSupport"in s.parser.constructs || c > 999 ? n(o) : 93=== o ? (e.exit(l), e.enter(a), e.consume(o), e.exit(a), e.exit(i), t) : r(o) ? (e.enter("lineEnding"), e.consume(o), e.exit("lineEnding"), f) : (e.enter("chunkString", {
            contentType: "string"
          }), p(o))
        }
        function p(t) {
          return null=== t || 91=== t || 93=== t || r(t) || c++ > 999 ? (e.exit("chunkString"), f(t)) : (e.consume(t), u = u || !o(t), 92=== t ? d : p)
        }
        function d(t) {
          return 91=== t || 92=== t || 93=== t ? (e.consume(t), c++, p) : p(t)
        }
      }
    },
    2928: (e, t, n) =>{
      "use strict";
      var r = n(3654);
      e.exports = function (e, t, n, o) {
        var i = o ? o - 1 : 1/ 0,
        a = 0;
        return function (o) {
          if (r(o)) return e.enter(n),
          l(o);
          return t(o)
        };
        function l(o) {
          return r(o) && a++ < i ? (e.consume(o), l) : (e.exit(n), t(o))
        }
      }
    },
    9283: (e, t, n) =>{
      "use strict";
      var r = n(7238),
      o = n(2928);
      e.exports = function (e, t, n, i, a, l) {
        var u;
        return function (t) {
          return e.enter(i),
          e.enter(a),
          e.consume(t),
          e.exit(a),
          u = 40=== t ? 41 : t,
          s
        };
        function s(n) {
          return n=== u ? (e.enter(a), e.consume(n), e.exit(a), e.exit(i), t) : (e.enter(l), c(n))
        }
        function c(t) {
          return t=== u ? (e.exit(l), s(u)) : null=== t ? n(t) : r(t) ? (e.enter("lineEnding"), e.consume(t), e.exit("lineEnding"), o(e, c, "linePrefix")) : (e.enter("chunkString", {
            contentType: "string"
          }), f(t))
        }
        function f(t) {
          return t=== u || null=== t || r(t) ? (e.exit("chunkString"), c(t)) : (e.consume(t), 92=== t ? p : f)
        }
        function p(t) {
          return t=== u || 92=== t ? (e.consume(t), f) : f(t)
        }
      }
    },
    1056: (e, t, n) =>{
      "use strict";
      var r = n(7238),
      o = n(3654),
      i = n(2928);
      e.exports = function (e, t) {
        var n;
        return function a(l) {
          if (r(l)) return e.enter("lineEnding"),
          e.consume(l),
          e.exit("lineEnding"),
          n = !0,
          a;
          if (o(l)) return i(e, a, n ? "linePrefix" : "lineSuffix") (l);
          return t(l)
        }
      }
    },
    5694: (e, t, n) =>{
      "use strict";
      var r = n(7238),
      o = {
        name: "hardBreakEscape",
        tokenize: function (e, t, n) {
          return function (t) {
            return e.enter("hardBreakEscape"),
            e.enter("escapeMarker"),
            e.consume(t),
            o
          };
          function o(o) {
            return r(o) ? (e.exit("escapeMarker"), e.exit("hardBreakEscape"), t(o)) : n(o)
          }
        }
      };
      e.exports = o
    },
    5565: (e, t, n) =>{
      "use strict";
      var r = n(7238),
      o = n(8367),
      i = n(3654),
      a = n(6808),
      l = n(2928),
      u = {
        name: "headingAtx",
        tokenize: function (e, t, n) {
          var a = this,
          u = 0;
          return function (t) {
            return e.enter("atxHeading"),
            e.enter("atxHeadingSequence"),
            s(t)
          };
          function s(r) {
            return 35=== r && u++ < 6 ? (e.consume(r), s) : null=== r || o(r) ? (e.exit("atxHeadingSequence"), a.interrupt ? t(r) : c(r)) : n(r)
          }
          function c(n) {
            return 35=== n ? (e.enter("atxHeadingSequence"), f(n)) : null=== n || r(n) ? (e.exit("atxHeading"), t(n)) : i(n) ? l(e, c, "whitespace") (n) : (e.enter("atxHeadingText"), p(n))
          }
          function f(t) {
            return 35=== t ? (e.consume(t), f) : (e.exit("atxHeadingSequence"), c(t))
          }
          function p(t) {
            return null=== t || 35=== t || o(t) ? (e.exit("atxHeadingText"), c(t)) : (e.consume(t), p)
          }
        },
        resolve: function (e, t) {
          var n,
          r,
          o = e.length - 2,
          i = 3;
          "whitespace"=== e[i][1].type && (i += 2);
          o - 2 > i && "whitespace"=== e[o][1].type && (o -= 2);
          "atxHeadingSequence"=== e[o][1].type && (i=== o - 1 || o - 4 > i && "whitespace"=== e[o - 2][1].type) && (o -= i + 1=== o ? 2 : 4);
          o > i && (n = {
            type: "atxHeadingText",
            start: e[i][1].start,
            end: e[o][1].end
          }, r = {
            type: "chunkText",
            start: e[i][1].start,
            end: e[o][1].end,
            contentType: "text"
          }, a(e, i, o - i + 1, [
            ["enter",
            n,
            t],
            [
              "enter",
              r,
              t
            ],
            [
              "exit",
              r,
              t
            ],
            [
              "exit",
              n,
              t
            ]
          ]));
          return e
        }
      };
      e.exports = u
    },
    6872: (e, t, n) =>{
      "use strict";
      var r = n(6734),
      o = n(6712),
      i = n(7238),
      a = n(8367),
      l = n(3654),
      u = n(3267),
      s = n(7139),
      c = n(5823),
      f = n(6532),
      p = {
        name: "htmlFlow",
        tokenize: function (e, t, n) {
          var f,
          p,
          h,
          g,
          m,
          v = this;
          return function (t) {
            return e.enter("htmlFlow"),
            e.enter("htmlFlowData"),
            e.consume(t),
            y
          };
          function y(o) {
            return 33=== o ? (e.consume(o), b) : 47=== o ? (e.consume(o), _) : 63=== o ? (e.consume(o), f = 3, v.interrupt ? t : H) : r(o) ? (e.consume(o), h = u(o), p = !0, k) : n(o)
          }
          function b(o) {
            return 45=== o ? (e.consume(o), f = 2, w) : 91=== o ? (e.consume(o), f = 5, h = "CDATA[", g = 0, x) : r(o) ? (e.consume(o), f = 4, v.interrupt ? t : H) : n(o)
          }
          function w(r) {
            return 45=== r ? (e.consume(r), v.interrupt ? t : H) : n(r)
          }
          function x(r) {
            return r=== h.charCodeAt(g++) ? (e.consume(r), g=== h.length ? v.interrupt ? t : D : x) : n(r)
          }
          function _(t) {
            return r(t) ? (e.consume(t), h = u(t), k) : n(t)
          }
          function k(r) {
            return null=== r || 47=== r || 62=== r || a(r) ? 47 !== r && p && c.indexOf(h.toLowerCase()) > - 1 ? (f = 1, v.interrupt ? t(r) : D(r)) : s.indexOf(h.toLowerCase()) > - 1 ? (f = 6, 47=== r ? (e.consume(r), S) : v.interrupt ? t(r) : D(r)) : (f = 7, v.interrupt ? n(r) : p ? E(r) : C(r)) : 45=== r || o(r) ? (e.consume(r), h += u(r), k) : n(r)
          }
          function S(r) {
            return 62=== r ? (e.consume(r), v.interrupt ? t : D) : n(r)
          }
          function C(t) {
            return l(t) ? (e.consume(t), C) : F(t)
          }
          function E(t) {
            return 47=== t ? (e.consume(t), F) : 58=== t || 95=== t || r(t) ? (e.consume(t), P) : l(t) ? (e.consume(t), E) : F(t)
          }
          function P(t) {
            return 45=== t || 46=== t || 58=== t || 95=== t || o(t) ? (e.consume(t), P) : j(t)
          }
          function j(t) {
            return 61=== t ? (e.consume(t), O) : l(t) ? (e.consume(t), j) : E(t)
          }
          function O(t) {
            return null=== t || 60=== t || 61=== t || 62=== t || 96=== t ? n(t) : 34=== t || 39=== t ? (e.consume(t), m = t, T) : l(t) ? (e.consume(t), O) : (m = void 0, N(t))
          }
          function T(t) {
            return t=== m ? (e.consume(t), M) : null=== t || i(t) ? n(t) : (e.consume(t), T)
          }
          function N(t) {
            return null=== t || 34=== t || 39=== t || 60=== t || 61=== t || 62=== t || 96=== t || a(t) ? j(t) : (e.consume(t), N)
          }
          function M(e) {
            return 47=== e || 62=== e || l(e) ? E(e) : n(e)
          }
          function F(t) {
            return 62=== t ? (e.consume(t), R) : n(t)
          }
          function R(t) {
            return l(t) ? (e.consume(t), R) : null=== t || i(t) ? D(t) : n(t)
          }
          function D(t) {
            return 45=== t && 2=== f ? (e.consume(t), z) : 60=== t && 1=== f ? (e.consume(t), A) : 62=== t && 4=== f ? (e.consume(t), V) : 63=== t && 3=== f ? (e.consume(t), H) : 93=== t && 5=== f ? (e.consume(t), U) : !i(t) || 6 !== f && 7 !== f ? null=== t || i(t) ? L(t) : (e.consume(t), D) : e.check(d, V, L) (t)
          }
          function L(t) {
            return e.exit("htmlFlowData"),
            I(t)
          }
          function I(t) {
            return null=== t ? W(t) : i(t) ? (e.enter("lineEnding"), e.consume(t), e.exit("lineEnding"), I) : (e.enter("htmlFlowData"), D(t))
          }
          function z(t) {
            return 45=== t ? (e.consume(t), H) : D(t)
          }
          function A(t) {
            return 47=== t ? (e.consume(t), h = "", B) : D(t)
          }
          function B(t) {
            return 62=== t && c.indexOf(h.toLowerCase()) > - 1 ? (e.consume(t), V) : r(t) && h.length < 8 ? (e.consume(t), h += u(t), B) : D(t)
          }
          function U(t) {
            return 93=== t ? (e.consume(t), H) : D(t)
          }
          function H(t) {
            return 62=== t ? (e.consume(t), V) : D(t)
          }
          function V(t) {
            return null=== t || i(t) ? (e.exit("htmlFlowData"), W(t)) : (e.consume(t), V)
          }
          function W(n) {
            return e.exit("htmlFlow"),
            t(n)
          }
        },
        resolveTo: function (e) {
          var t = e.length;
          for (; t-- && ("enter" !== e[t][0] || "htmlFlow" !== e[t][1].type); );
          t > 1 && "linePrefix"=== e[t - 2][1].type && (e[t][1].start = e[t - 2][1].start, e[t + 1][1].start = e[t - 2][1].start, e.splice(t - 2, 2));
          return e
        },
        concrete: !0
      },
      d = {
        tokenize: function (e, t, n) {
          return function (r) {
            return e.exit("htmlFlowData"),
            e.enter("lineEndingBlank"),
            e.consume(r),
            e.exit("lineEndingBlank"),
            e.attempt(f, t, n)
          }
        },
        partial: !0
      };
      e.exports = p
    },
    8911: (e, t, n) =>{
      "use strict";
      var r = n(6734),
      o = n(6712),
      i = n(7238),
      a = n(8367),
      l = n(3654),
      u = n(2928),
      s = {
        name: "htmlText",
        tokenize: function (e, t, n) {
          var s,
          c,
          f,
          p,
          d = this;
          return function (t) {
            return e.enter("htmlText"),
            e.enter("htmlTextData"),
            e.consume(t),
            h
          };
          function h(t) {
            return 33=== t ? (e.consume(t), g) : 47=== t ? (e.consume(t), j) : 63=== t ? (e.consume(t), E) : r(t) ? (e.consume(t), N) : n(t)
          }
          function g(t) {
            return 45=== t ? (e.consume(t), m) : 91=== t ? (e.consume(t), c = "CDATA[", f = 0, x) : r(t) ? (e.consume(t), C) : n(t)
          }
          function m(t) {
            return 45=== t ? (e.consume(t), v) : n(t)
          }
          function v(t) {
            return null=== t || 62=== t ? n(t) : 45=== t ? (e.consume(t), y) : b(t)
          }
          function y(e) {
            return null=== e || 62=== e ? n(e) : b(e)
          }
          function b(t) {
            return null=== t ? n(t) : 45=== t ? (e.consume(t), w) : i(t) ? (p = b, A(t)) : (e.consume(t), b)
          }
          function w(t) {
            return 45=== t ? (e.consume(t), U) : b(t)
          }
          function x(t) {
            return t=== c.charCodeAt(f++) ? (e.consume(t), f=== c.length ? _ : x) : n(t)
          }
          function _(t) {
            return null=== t ? n(t) : 93=== t ? (e.consume(t), k) : i(t) ? (p = _, A(t)) : (e.consume(t), _)
          }
          function k(t) {
            return 93=== t ? (e.consume(t), S) : _(t)
          }
          function S(t) {
            return 62=== t ? U(t) : 93=== t ? (e.consume(t), S) : _(t)
          }
          function C(t) {
            return null=== t || 62=== t ? U(t) : i(t) ? (p = C, A(t)) : (e.consume(t), C)
          }
          function E(t) {
            return null=== t ? n(t) : 63=== t ? (e.consume(t), P) : i(t) ? (p = E, A(t)) : (e.consume(t), E)
          }
          function P(e) {
            return 62=== e ? U(e) : E(e)
          }
          function j(t) {
            return r(t) ? (e.consume(t), O) : n(t)
          }
          function O(t) {
            return 45=== t || o(t) ? (e.consume(t), O) : T(t)
          }
          function T(t) {
            return i(t) ? (p = T, A(t)) : l(t) ? (e.consume(t), T) : U(t)
          }
          function N(t) {
            return 45=== t || o(t) ? (e.consume(t), N) : 47=== t || 62=== t || a(t) ? M(t) : n(t)
          }
          function M(t) {
            return 47=== t ? (e.consume(t), U) : 58=== t || 95=== t || r(t) ? (e.consume(t), F) : i(t) ? (p = M, A(t)) : l(t) ? (e.consume(t), M) : U(t)
          }
          function F(t) {
            return 45=== t || 46=== t || 58=== t || 95=== t || o(t) ? (e.consume(t), F) : R(t)
          }
          function R(t) {
            return 61=== t ? (e.consume(t), D) : i(t) ? (p = R, A(t)) : l(t) ? (e.consume(t), R) : M(t)
          }
          function D(t) {
            return null=== t || 60=== t || 61=== t || 62=== t || 96=== t ? n(t) : 34=== t || 39=== t ? (e.consume(t), s = t, L) : i(t) ? (p = D, A(t)) : l(t) ? (e.consume(t), D) : (e.consume(t), s = void 0, z)
          }
          function L(t) {
            return t=== s ? (e.consume(t), I) : null=== t ? n(t) : i(t) ? (p = L, A(t)) : (e.consume(t), L)
          }
          function I(e) {
            return 62=== e || 47=== e || a(e) ? M(e) : n(e)
          }
          function z(t) {
            return null=== t || 34=== t || 39=== t || 60=== t || 61=== t || 96=== t ? n(t) : 62=== t || a(t) ? M(t) : (e.consume(t), z)
          }
          function A(t) {
            return e.exit("htmlTextData"),
            e.enter("lineEnding"),
            e.consume(t),
            e.exit("lineEnding"),
            u(e, B, "linePrefix", d.parser.constructs.disable.null.indexOf("codeIndented") > - 1 ? void 0 : 4)
          }
          function B(t) {
            return e.enter("htmlTextData"),
            p(t)
          }
          function U(r) {
            return 62=== r ? (e.consume(r), e.exit("htmlTextData"), e.exit("htmlText"), t) : n(r)
          }
        }
      };
      e.exports = s
    },
    1294: (e, t, n) =>{
      "use strict";
      var r = n(8367),
      o = n(8811),
      i = n(6808),
      a = n(5478),
      l = n(8280),
      u = n(5923),
      s = n(8229),
      c = n(7154),
      f = n(9283),
      p = n(1056),
      d = {
        name: "labelEnd",
        tokenize: function (e, t, n) {
          var r,
          o,
          i = this,
          l = i.events.length;
          for (; l--; ) if (("labelImage"=== i.events[l][1].type || "labelLink"=== i.events[l][1].type) && !i.events[l][1]._balanced) {
            r = i.events[l][1];
            break
          }
          return function (t) {
            if (!r) return n(t);
            return r._inactive ? s(t) : (o = i.parser.defined.indexOf(a(i.sliceSerialize({
              start: r.end,
              end: i.now()
            }))) > - 1, e.enter("labelEnd"), e.enter("labelMarker"), e.consume(t), e.exit("labelMarker"), e.exit("labelEnd"), u)
          };
          function u(n) {
            return 40=== n ? e.attempt(h, t, o ? t : s) (n) : 91=== n ? e.attempt(g, t, o ? e.attempt(m, t, s) : s) (n) : o ? t(n) : s(n)
          }
          function s(e) {
            return r._balanced = !0,
            n(e)
          }
        },
        resolveTo: function (e, t) {
          var n,
          r,
          a,
          s,
          c,
          f,
          p,
          d = e.length,
          h = 0;
          for (; d--; ) if (s = e[d][1], c) {
            if ("link"=== s.type || "labelLink"=== s.type && s._inactive) break;
            "enter"=== e[d][0] && "labelLink"=== s.type && (s._inactive = !0)
          } else if (f) {
            if ("enter"=== e[d][0] && ("labelImage"=== s.type || "labelLink"=== s.type) && !s._balanced && (c = d, "labelLink" !== s.type)) {
              h = 2;
              break
            }
          } else "labelEnd"=== s.type && (f = d);
          return n = {
            type: "labelLink"=== e[c][1].type ? "link" : "image",
            start: u(e[c][1].start),
            end: u(e[e.length - 1][1].end)
          },
          r = {
            type: "label",
            start: u(e[c][1].start),
            end: u(e[f][1].end)
          },
          a = {
            type: "labelText",
            start: u(e[c + h + 2][1].end),
            end: u(e[f - 2][1].start)
          },
          p = o(p = [
            ["enter",
            n,
            t],
            [
              "enter",
              r,
              t
            ]
          ], e.slice(c + 1, c + h + 3)),
          p = o(p, [
            ["enter",
            a,
            t]
          ]),
          p = o(p, l(t.parser.constructs.insideSpan.null, e.slice(c + h + 4, f - 3), t)),
          p = o(p, [
            ["exit",
            a,
            t],
            e[f - 2],
            e[f - 1],
            [
              "exit",
              r,
              t
            ]
          ]),
          p = o(p, e.slice(f + 1)),
          p = o(p, [
            ["exit",
            n,
            t]
          ]),
          i(e, c, e.length, p),
          e
        },
        resolveAll: function (e) {
          var t,
          n = - 1;
          for (; ++n < e.length; ) (t = e[n][1])._used || "labelImage" !== t.type && "labelLink" !== t.type && "labelEnd" !== t.type || (e.splice(n + 1, "labelImage"=== t.type ? 4 : 2), t.type = "data", n++);
          return e
        }
      },
      h = {
        tokenize: function (e, t, n) {
          return function (t) {
            return e.enter("resource"),
            e.enter("resourceMarker"),
            e.consume(t),
            e.exit("resourceMarker"),
            p(e, o)
          };
          function o(t) {
            return 41=== t ? l(t) : s(e, i, n, "resourceDestination", "resourceDestinationLiteral", "resourceDestinationLiteralMarker", "resourceDestinationRaw", "resourceDestinationString", 3) (t)
          }
          function i(t) {
            return r(t) ? p(e, a) (t) : l(t)
          }
          function a(t) {
            return 34=== t || 39=== t || 40=== t ? f(e, p(e, l), n, "resourceTitle", "resourceTitleMarker", "resourceTitleString") (t) : l(t)
          }
          function l(r) {
            return 41=== r ? (e.enter("resourceMarker"), e.consume(r), e.exit("resourceMarker"), e.exit("resource"), t) : n(r)
          }
        }
      },
      g = {
        tokenize: function (e, t, n) {
          var r = this;
          return function (t) {
            return c.call(r, e, o, n, "reference", "referenceMarker", "referenceString") (t)
          };
          function o(e) {
            return r.parser.defined.indexOf(a(r.sliceSerialize(r.events[r.events.length - 1][1]).slice(1, - 1))) < 0 ? n(e) : t(e)
          }
        }
      },
      m = {
        tokenize: function (e, t, n) {
          return function (t) {
            return e.enter("reference"),
            e.enter("referenceMarker"),
            e.consume(t),
            e.exit("referenceMarker"),
            r
          };
          function r(r) {
            return 93=== r ? (e.enter("referenceMarker"), e.consume(r), e.exit("referenceMarker"), e.exit("reference"), t) : n(r)
          }
        }
      };
      e.exports = d
    },
    6215: (e, t, n) =>{
      "use strict";
      var r = {
        name: "labelStartImage",
        tokenize: function (e, t, n) {
          var r = this;
          return function (t) {
            return e.enter("labelImage"),
            e.enter("labelImageMarker"),
            e.consume(t),
            e.exit("labelImageMarker"),
            o
          };
          function o(t) {
            return 91=== t ? (e.enter("labelMarker"), e.consume(t), e.exit("labelMarker"), e.exit("labelImage"), i) : n(t)
          }
          function i(e) {
            return 94=== e && "_hiddenFootnoteSupport"in r.parser.constructs ? n(e) : t(e)
          }
        },
        resolveAll: n(1294).resolveAll
      };
      e.exports = r
    },
    534: (e, t, n) =>{
      "use strict";
      var r = {
        name: "labelStartLink",
        tokenize: function (e, t, n) {
          var r = this;
          return function (t) {
            return e.enter("labelLink"),
            e.enter("labelMarker"),
            e.consume(t),
            e.exit("labelMarker"),
            e.exit("labelLink"),
            o
          };
          function o(e) {
            return 94=== e && "_hiddenFootnoteSupport"in r.parser.constructs ? n(e) : t(e)
          }
        },
        resolveAll: n(1294).resolveAll
      };
      e.exports = r
    },
    2607: (e, t, n) =>{
      "use strict";
      var r = n(2928),
      o = {
        name: "lineEnding",
        tokenize: function (e, t) {
          return function (n) {
            return e.enter("lineEnding"),
            e.consume(n),
            e.exit("lineEnding"),
            r(e, t, "linePrefix")
          }
        }
      };
      e.exports = o
    },
    6931: (e, t, n) =>{
      "use strict";
      var r = n(3977),
      o = n(3654),
      i = n(5096),
      a = n(8892),
      l = n(2928),
      u = n(6532),
      s = n(7039),
      c = {
        name: "list",
        tokenize: function (e, t, n) {
          var l = this,
          c = i(l.events, "linePrefix"),
          p = 0;
          return function (t) {
            var o = l.containerState.type || (42=== t || 43=== t || 45=== t ? "listUnordered" : "listOrdered");
            if ("listUnordered"=== o ? !l.containerState.marker || t=== l.containerState.marker : r(t)) {
              if (l.containerState.type || (l.containerState.type = o, e.enter(o, {
                _container: !0
              })), "listUnordered"=== o) return e.enter("listItemPrefix"),
              42=== t || 45=== t ? e.check(s, n, h) (t) : h(t);
              if (!l.interrupt || 49=== t) return e.enter("listItemPrefix"),
              e.enter("listItemValue"),
              d(t)
            }
            return n(t)
          };
          function d(t) {
            return r(t) && ++p < 10 ? (e.consume(t), d) : (!l.interrupt || p < 2) && (l.containerState.marker ? t=== l.containerState.marker : 41=== t || 46=== t) ? (e.exit("listItemValue"), h(t)) : n(t)
          }
          function h(t) {
            return e.enter("listItemMarker"),
            e.consume(t),
            e.exit("listItemMarker"),
            l.containerState.marker = l.containerState.marker || t,
            e.check(u, l.interrupt ? n : g, e.attempt(f, v, m))
          }
          function g(e) {
            return l.containerState.initialBlankLine = !0,
            c++,
            v(e)
          }
          function m(t) {
            return o(t) ? (e.enter("listItemPrefixWhitespace"), e.consume(t), e.exit("listItemPrefixWhitespace"), v) : n(t)
          }
          function v(n) {
            return l.containerState.size = c + a(l.sliceStream(e.exit("listItemPrefix"))),
            t(n)
          }
        },
        continuation: {
          tokenize: function (e, t, n) {
            var r = this;
            return r.containerState._closeFlow = void 0,
            e.check(u, (function (n) {
              return r.containerState.furtherBlankLines = r.containerState.furtherBlankLines || r.containerState.initialBlankLine,
              l(e, t, "listItemIndent", r.containerState.size + 1) (n)
            }), (function (n) {
              if (r.containerState.furtherBlankLines || !o(n)) return r.containerState.furtherBlankLines = r.containerState.initialBlankLine = void 0,
              i(n);
              return r.containerState.furtherBlankLines = r.containerState.initialBlankLine = void 0,
              e.attempt(p, t, i) (n)
            }));
            function i(o) {
              return r.containerState._closeFlow = !0,
              r.interrupt = void 0,
              l(e, e.attempt(c, t, n), "linePrefix", r.parser.constructs.disable.null.indexOf("codeIndented") > - 1 ? void 0 : 4) (o)
            }
          }
        },
        exit: function (e) {
          e.exit(this.containerState.type)
        }
      },
      f = {
        tokenize: function (e, t, n) {
          var r = this;
          return l(e, (function (e) {
            return o(e) || !i(r.events, "listItemPrefixWhitespace") ? n(e) : t(e)
          }), "listItemPrefixWhitespace", r.parser.constructs.disable.null.indexOf("codeIndented") > - 1 ? void 0 : 5)
        },
        partial: !0
      },
      p = {
        tokenize: function (e, t, n) {
          var r = this;
          return l(e, (function (e) {
            return i(r.events, "listItemIndent") === r.containerState.size ? t(e) : n(e)
          }), "listItemIndent", r.containerState.size + 1)
        },
        partial: !0
      };
      e.exports = c
    },
    6532: (e, t, n) =>{
      "use strict";
      var r = n(7238),
      o = n(2928),
      i = {
        tokenize: function (e, t, n) {
          return o(e, (function (e) {
            return null=== e || r(e) ? t(e) : n(e)
          }), "linePrefix")
        },
        partial: !0
      };
      e.exports = i
    },
    5874: (e, t, n) =>{
      "use strict";
      var r = n(7238),
      o = n(5923),
      i = n(2928),
      a = {
        name: "setextUnderline",
        tokenize: function (e, t, n) {
          var o,
          a,
          l = this,
          u = l.events.length;
          for (; u--; ) if ("lineEnding" !== l.events[u][1].type && "linePrefix" !== l.events[u][1].type && "content" !== l.events[u][1].type) {
            a = "paragraph"=== l.events[u][1].type;
            break
          }
          return function (t) {
            if (!l.lazy && (l.interrupt || a)) return e.enter("setextHeadingLine"),
            e.enter("setextHeadingLineSequence"),
            o = t,
            s(t);
            return n(t)
          };
          function s(t) {
            return t=== o ? (e.consume(t), s) : (e.exit("setextHeadingLineSequence"), i(e, c, "lineSuffix") (t))
          }
          function c(o) {
            return null=== o || r(o) ? (e.exit("setextHeadingLine"), t(o)) : n(o)
          }
        },
        resolveTo: function (e, t) {
          var n,
          r,
          i,
          a,
          l = e.length;
          for (; l--; ) if ("enter"=== e[l][0]) {
            if ("content"=== e[l][1].type) {
              n = l;
              break
            }
            "paragraph"=== e[l][1].type && (r = l)
          } else "content"=== e[l][1].type && e.splice(l, 1),
          i || "definition" !== e[l][1].type || (i = l);
          a = {
            type: "setextHeading",
            start: o(e[r][1].start),
            end: o(e[e.length - 1][1].end)
          },
          e[r][1].type = "setextHeadingText",
          i ? (e.splice(r, 0, [
            "enter",
            a,
            t
          ]), e.splice(i + 1, 0, [
            "exit",
            e[n][1],
            t
          ]), e[n][1].end = o(e[i][1].end)) : e[n][1] = a;
          return e.push(["exit",
          a,
          t]),
          e
        }
      };
      e.exports = a
    },
    7039: (e, t, n) =>{
      "use strict";
      var r = n(7238),
      o = n(3654),
      i = n(2928),
      a = {
        name: "thematicBreak",
        tokenize: function (e, t, n) {
          var a,
          l = 0;
          return function (t) {
            return e.enter("thematicBreak"),
            a = t,
            u(t)
          };
          function u(c) {
            return c=== a ? (e.enter("thematicBreakSequence"), s(c)) : o(c) ? i(e, u, "whitespace") (c) : l < 3 || null !== c && !r(c) ? n(c) : (e.exit("thematicBreak"), t(c))
          }
          function s(t) {
            return t=== a ? (e.consume(t), l++, s) : (e.exit("thematicBreakSequence"), u(t))
          }
        }
      };
      e.exports = a
    },
    8811: (e, t, n) =>{
      "use strict";
      var r = n(6808);
      e.exports = function (e, t) {
        return e.length ? (r(e, e.length, 0, t), e) : t
      }
    },
    6808: (e, t, n) =>{
      "use strict";
      var r = n(1362);
      e.exports = function (e, t, n, o) {
        var i,
        a = e.length,
        l = 0;
        if (t = t < 0 ? - t > a ? 0 : a + t : t > a ? a : t, n = n > 0 ? n : 0, o.length < 1e4) (i = Array.from(o)).unshift(t, n),
        r.apply(e, i);
         else for (n && r.apply(e, [
          t,
          n
        ]); l < o.length; ) (i = o.slice(l, l + 1e4)).unshift(t, 0),
        r.apply(e, i),
        l += 1e4,
        t += 1e4
      }
    },
    9444: (e, t, n) =>{
      "use strict";
      var r = n(8367),
      o = n(6996),
      i = n(395);
      e.exports = function (e) {
        return null=== e || r(e) || i(e) ? 1 : o(e) ? 2 : void 0
      }
    },
    2952: (e, t, n) =>{
      "use strict";
      var r = n(6706),
      o = n(6808),
      i = n(8180);
      function a(e, t) {
        var n,
        o,
        a,
        u;
        for (n in t) for (u in o = r.call(e, n) ? e[n] : e[n] = {
        }, a = t[n]) o[u] = l(i(a[u]), r.call(o, u) ? o[u] : [
        ])
      }
      function l(e, t) {
        for (var n = - 1, r = [
        ]; ++n < e.length; ) ("after"=== e[n].add ? t : r).push(e[n]);
        return o(t, 0, 0, r),
        t
      }
      e.exports = function (e) {
        for (var t = {
        }, n = - 1; ++n < e.length; ) a(t, e[n]);
        return t
      }
    },
    1388: (e, t, n) =>{
      "use strict";
      var r = n(9198),
      o = n(7238),
      i = n(8811),
      a = n(6808),
      l = n(8180),
      u = n(8280),
      s = n(3082),
      c = n(5923),
      f = n(2774);
      e.exports = function (e, t, n) {
        var p = n ? c(n) : {
          line: 1,
          column: 1,
          offset: 0
        },
        d = {
        },
        h = [
        ],
        g = [
        ],
        m = [
        ],
        v = {
          consume: function (e) {
            o(e) ? (p.line++, p.column = 1, p.offset += - 3=== e ? 2 : 1, P()) : - 1 !== e && (p.column++, p.offset++);
            p._bufferIndex < 0 ? p._index++ : (p._bufferIndex++, p._bufferIndex=== g[p._index].length && (p._bufferIndex = - 1, p._index++));
            y.previous = e
          },
          enter: function (e, t) {
            var n = t || {
            };
            return n.type = e,
            n.start = x(),
            y.events.push(["enter",
            n,
            y]),
            m.push(n),
            n
          },
          exit: function (e) {
            var t = m.pop();
            return t.end = x(),
            y.events.push(["exit",
            t,
            y]),
            t
          },
          attempt: C((function (e, t) {
            E(e, t.from)
          })),
          check: C(S),
          interrupt: C(S, {
            interrupt: !0
          }),
          lazy: C(S, {
            lazy: !0
          })
        },
        y = {
          previous: null,
          events: [
          ],
          parser: e,
          sliceStream: w,
          sliceSerialize: function (e) {
            return s(w(e))
          },
          now: x,
          defineSkip: function (e) {
            d[e.line] = e.column,
            P()
          },
          write: function (e) {
            if (g = i(g, e), _(), null !== g[g.length - 1]) return [];
            return E(t, 0),
            y.events = u(h, y.events, y),
            y.events
          }
        },
        b = t.tokenize.call(y, v);
        return t.resolveAll && h.push(t),
        p._index = 0,
        p._bufferIndex = - 1,
        y;
        function w(e) {
          return f(g, e)
        }
        function x() {
          return c(p)
        }
        function _() {
          for (var e, t; p._index < g.length; ) if ("string" == typeof (t = g[p._index])) for (e = p._index, p._bufferIndex < 0 && (p._bufferIndex = 0); p._index=== e && p._bufferIndex < t.length; ) k(t.charCodeAt(p._bufferIndex));
           else k(t)
        }
        function k(e) {
          b = b(e)
        }
        function S(e, t) {
          t.restore()
        }
        function C(e, t) {
          return function (n, o, i) {
            var a,
            u,
            s,
            c;
            return n.tokenize || "length"in n ? f(l(n)) : function (e) {
              if (e in n || null in n) return f(n.null ? l(n[e]).concat(l(n.null)) : n[e]) (e);
              return i(e)
            };
            function f(e) {
              return a = e,
              d(e[u = 0])
            }
            function d(e) {
              return function (n) {
                c = function () {
                  var e = x(),
                  t = y.previous,
                  n = y.currentConstruct,
                  r = y.events.length,
                  o = Array.from(m);
                  return {
                    restore: i,
                    from: r
                  };
                  function i() {
                    p = e,
                    y.previous = t,
                    y.currentConstruct = n,
                    y.events.length = r,
                    m = o,
                    P()
                  }
                }(),
                s = e,
                e.partial || (y.currentConstruct = e);
                if (e.name && y.parser.constructs.disable.null.indexOf(e.name) > - 1) return g();
                return e.tokenize.call(t ? r({
                }, y, t) : y, v, h, g) (n)
              }
            }
            function h(t) {
              return e(s, c),
              o
            }
            function g(e) {
              return c.restore(),
              ++u < a.length ? d(a[u]) : i
            }
          }
        }
        function E(e, t) {
          e.resolveAll && h.indexOf(e) < 0 && h.push(e),
          e.resolve && a(y.events, t, y.events.length - t, e.resolve(y.events.slice(t), y)),
          e.resolveTo && (y.events = e.resolveTo(y.events, y))
        }
        function P() {
          p.line in d && p.column < 2 && (p.column = d[p.line], p.offset += d[p.line] - 1)
        }
      }
    },
    8180: e=>{
      "use strict";
      e.exports = function (e) {
        return null == e ? [
        ] : "length"in e ? e : [
          e
        ]
      }
    },
    5644: e=>{
      "use strict";
      e.exports = function (e, t) {
        return e.column += t,
        e.offset += t,
        e._bufferIndex += t,
        e
      }
    },
    5478: e=>{
      "use strict";
      e.exports = function (e) {
        return e.replace(/[\t\n\r ]+/g, " ").replace(/^ | $/g, "").toLowerCase().toUpperCase()
      }
    },
    5096: (e, t, n) =>{
      "use strict";
      var r = n(8892);
      e.exports = function (e, t) {
        var n = e[e.length - 1];
        return n && n[1].type=== t ? r(n[2].sliceStream(n[1])) : 0
      }
    },
    2841: (e, t, n) =>{
      "use strict";
      var r = n(3267);
      e.exports = function (e) {
        return function (t) {
          return e.test(r(t))
        }
      }
    },
    8280: e=>{
      "use strict";
      e.exports = function (e, t, n) {
        for (var r, o = [
        ], i = - 1; ++i < e.length; ) (r = e[i].resolveAll) && o.indexOf(r) < 0 && (t = r(t, n), o.push(r));
        return t
      }
    },
    596: (e, t, n) =>{
      "use strict";
      var r = n(3267);
      e.exports = function (e, t) {
        var n = parseInt(e, t);
        return n < 9 || 11=== n || n > 13 && n < 32 || n > 126 && n < 160 || n > 55295 && n < 57344 || n > 64975 && n < 65008 || 65535 == (65535 & n) || 65534 == (65535 & n) || n > 1114111 ? "�" : r(n)
      }
    },
    3082: (e, t, n) =>{
      "use strict";
      var r = n(3267);
      e.exports = function (e) {
        for (var t, n, o, i = - 1, a = [
        ]; ++i < e.length; ) {
          if ("string" == typeof (t = e[i])) n = t;
           else if ( - 5=== t) n = "\r";
           else if ( - 4=== t) n = "\n";
           else if ( - 3=== t) n = "\r\n";
           else if ( - 2=== t) n = "\t";
           else if ( - 1=== t) {
            if (o) continue;
            n = " "
          } else n = r(t);
          o = - 2=== t,
          a.push(n)
        }
        return a.join("")
      }
    },
    5923: (e, t, n) =>{
      "use strict";
      var r = n(9198);
      e.exports = function (e) {
        return r({
        }, e)
      }
    },
    8892: e=>{
      "use strict";
      e.exports = function (e) {
        for (var t = - 1, n = 0; ++t < e.length; ) n += "string" == typeof e[t] ? e[t].length : 1;
        return n
      }
    },
    2774: e=>{
      "use strict";
      e.exports = function (e, t) {
        var n,
        r = t.start._index,
        o = t.start._bufferIndex,
        i = t.end._index,
        a = t.end._bufferIndex;
        return r=== i ? n = [
          e[r].slice(o, a)
        ] : (n = e.slice(r, i), o > - 1 && (n[0] = n[0].slice(o)), a > 0 && n.push(e[i].slice(0, a))),
        n
      }
    },
    4423: (e, t, n) =>{
      "use strict";
      var r = n(9198),
      o = n(6808),
      i = n(5923);
      function a(e, t) {
        for (var n, r, i, a, l, u, s = e[t][1], c = e[t][2], f = t - 1, p = [
        ], d = s._tokenizer || c.parser[s.contentType](s.start), h = d.events, g = [
        ], m = {
        }; s; ) {
          for (; e[++f][1] !== s; );
          p.push(f),
          s._tokenizer || (n = c.sliceStream(s), s.next || n.push(null), r && d.defineSkip(s.start), s.isInFirstContentOfListItem && (d._gfmTasklistFirstContentOfListItem = !0), d.write(n), s.isInFirstContentOfListItem && (d._gfmTasklistFirstContentOfListItem = void 0)),
          r = s,
          s = s.next
        }
        for (s = r, i = h.length; i--; ) "enter"=== h[i][0] ? a = !0 : a && h[i][1].type=== h[i - 1][1].type && h[i][1].start.line !== h[i][1].end.line && (v(h.slice(i + 1, l)), s._tokenizer = s.next = void 0, s = s.previous, l = i + 1);
        for (d.events = s._tokenizer = s.next = void 0, v(h.slice(0, l)), i = - 1, u = 0; ++i < g.length; ) m[u + g[i][0]] = u + g[i][1],
        u += g[i][1] - g[i][0] - 1;
        return m;
        function v(t) {
          var n = p.pop();
          g.unshift([n,
          n + t.length - 1]),
          o(e, n, 2, t)
        }
      }
      e.exports = function (e) {
        for (var t, n, l, u, s, c, f, p = {
        }, d = - 1; ++d < e.length; ) {
          for (; d in p; ) d = p[d];
          if (t = e[d], d && "chunkFlow"=== t[1].type && "listItemPrefix"=== e[d - 1][1].type && ((l = 0) < (c = t[1]._tokenizer.events).length && "lineEndingBlank"=== c[l][1].type && (l += 2), l < c.length && "content"=== c[l][1].type)) for (; ++l < c.length && "content" !== c[l][1].type; ) "chunkText"=== c[l][1].type && (c[l][1].isInFirstContentOfListItem = !0, l++);
          if ("enter"=== t[0]) t[1].contentType && (r(p, a(e, d)), d = p[d], f = !0);
           else if (t[1]._container || t[1]._movePreviousLineEndings) {
            for (l = d, n = void 0; l-- && ("lineEnding"=== (u = e[l]) [1].type || "lineEndingBlank"=== u[1].type); ) "enter"=== u[0] && (n && (e[n][1].type = "lineEndingBlank"), u[1].type = "lineEnding", n = l);
            n && (t[1].end = i(e[n][1].start), (s = e.slice(n, d)).unshift(t), o(e, n, d - n + 1, s))
          }
        }
        return !f
      }
    },
    1706: function (e, t, n) {
      "use strict";
      var r,
      o = this && this.__extends || (r = function (e, t) {
        return r = Object.setPrototypeOf || {
          __proto__: [
          ]
        }
        instanceof Array && function (e, t) {
          e.__proto__ = t
        }
        || function (e, t) {
          for (var n in t) Object.prototype.hasOwnProperty.call(t, n) && (e[n] = t[n])
        },
        r(e, t)
      }, function (e, t) {
        if ("function" != typeof t && null !== t) throw new TypeError("Class extends value " + String(t) + " is not a constructor or null");
        function n() {
          this.constructor = e
        }
        r(e, t),
        e.prototype = null=== t ? Object.create(t) : (n.prototype = t.prototype, new n)
      }),
      i = this && this.__awaiter || function (e, t, n, r) {
        return new (n || (n = Promise)) ((function (o, i) {
          function a(e) {
            try {
              u(r.next(e))
            } catch (e) {
              i(e)
            }
          }
          function l(e) {
            try {
              u(r.throw (e))
            } catch (e) {
              i(e)
            }
          }
          function u(e) {
            var t;
            e.done ? o(e.value) : (t = e.value, t instanceof n ? t : new n((function (e) {
              e(t)
            }))).then(a, l)
          }
          u((r = r.apply(e, t || [
          ])).next())
        }))
      },
      a = this && this.__generator || function (e, t) {
        var n,
        r,
        o,
        i,
        a = {
          label: 0,
          sent: function () {
            if (1 & o[0]) throw o[1];
            return o[1]
          },
          trys: [
          ],
          ops: [
          ]
        };
        return i = {
          next: l(0),
          throw : l(1),
          return : l(2)
        },
        "function" == typeof Symbol && (i[Symbol.iterator] = function () {
          return this
        }),
        i;
        function l(i) {
          return function (l) {
            return function (i) {
              if (n) throw new TypeError("Generator is already executing.");
              for (; a; ) try {
                if (n = 1, r && (o = 2 & i[0] ? r.return : i[0] ? r.throw || ((o = r.return ) && o.call(r), 0) : r.next) && !(o = o.call(r, i[1])).done) return o;
                switch (r = 0, o && (i = [
                    2 & i[0],
                    o.value
                  ]), i[0]) {
                  case 0:
                  case 1:
                    o = i;
                    break;
                  case 4:
                    return a.label++,
                    {
                      value: i[1],
                      done: !1
                    };
                  case 5:
                    a.label++,
                    r = i[1],
                    i = [
                      0
                    ];
                    continue;
                  case 7:
                    i = a.ops.pop(),
                    a.trys.pop();
                    continue;
                  default:
                    if (!(o = a.trys, (o = o.length > 0 && o[o.length - 1]) || 6 !== i[0] && 2 !== i[0])) {
                      a = 0;
                      continue
                    }
                    if (3=== i[0] && (!o || i[1] > o[0] && i[1] < o[3])) {
                      a.label = i[1];
                      break
                    }
                    if (6=== i[0] && a.label < o[1]) {
                      a.label = o[1],
                      o = i;
                      break
                    }
                    if (o && a.label < o[2]) {
                      a.label = o[2],
                      a.ops.push(i);
                      break
                    }
                    o[2] && a.ops.pop(),
                    a.trys.pop();
                    continue
                }
                i = t.call(e, a)
              } catch (e) {
                i = [
                  6,
                  e
                ],
                r = 0
              } finally {
                n = o = 0
              }
              if (5 & i[0]) throw i[1];
              return {
                value: i[0] ? i[1] : void 0,
                done: !0
              }
            }([i,
            l])
          }
        }
      };
      Object.defineProperty(t, "__esModule", {
        value: !0
      }),
      t.SwitchBackend = t.DefaultMessenger = t.BasicMessenger = void 0;
      var l = n(6159),
      u = n(9828),
      s = n(6798),
      c = n(7350),
      f = function () {
        function e(e) {
          this.supplier = e || d.instance()
        }
        return e.prototype.booleanRequest = function (e, t) {
          return i(this, void 0, void 0, (function () {
            var n = this;
            return a(this, (function (r) {
              return [2,
              new Promise((function (r, o) {
                n.customRequest(e, t).then((function (e) {
                  return r("true"=== e)
                })).catch ((function (e) {
                  console.error(e),
                  o(e)
                }))
              }))]
            }))
          }))
        },
        e.prototype.customRequest = function (e, t, n) {
          return i(this, void 0, void 0, (function () {
            var r = this;
            return a(this, (function (o) {
              return console.debug("beginning " + e),
              [
                2,
                new Promise((function (o, i) {
                  r.supplier.invoke(e, t, n).then((function (t) {
                    console.debug("response for " + e + ": " + t);
                    var n = c.OkOrError.from(t);
                    n.isOk() ? o(n.getMessage()) : i("Operation failed on the backend, reason: " + n.message)
                  })).catch ((function (e) {
                    console.error("rejection of customRequest: " + e),
                    i(e)
                  }))
                }))
              ]
            }))
          }))
        },
        e.prototype.invoke = function (e, t, n) {
          return this.supplier.invoke(e, t, n)
        },
        e
      }();
      t.BasicMessenger = f;
      var p = function (e) {
        function t() {
          return null !== e && e.apply(this, arguments) || this
        }
        return o(t, e),
        t.prototype.ping = function () {
          return i(this, void 0, void 0, (function () {
            return a(this, (function (e) {
              return [2,
              this.customRequest("ping", null).then((function (e) {
                return console.debug("Ping got response: " + e),
                !0
              })).catch ((function (e) {
                throw console.debug("Ping failed: " + e),
                e
              }))]
            }))
          }))
        },
        t.prototype.println = function (e) {
          return i(this, void 0, void 0, (function () {
            return a(this, (function (t) {
              return [2,
              this.invoke("log", [
                e
              ])]
            }))
          }))
        },
        t.prototype.exitSession = function () {
          return this.invoke("exit_session", null)
        },
        t.prototype.exitApplication = function () {
          return this.invoke("exit_application", null)
        },
        t.prototype.downloadFile = function (e, t, n) {
          return i(this, void 0, void 0, (function () {
            return a(this, (function (r) {
              return [2,
              this.customRequest("download_file", [
                e,
                t
              ], n)]
            }))
          }))
        },
        t.prototype.readFile = function (e) {
          return i(this, void 0, void 0, (function () {
            return a(this, (function (t) {
              return [2,
              this.customRequest("read_file", [
                e
              ])]
            }))
          }))
        },
        t.prototype.deleteFile = function (e) {
          return i(this, void 0, void 0, (function () {
            return a(this, (function (t) {
              return [2,
              this.customRequest("delete_file", [
                e
              ])]
            }))
          }))
        },
        t.prototype.writeFile = function (e, t) {
          return i(this, void 0, void 0, (function () {
            return a(this, (function (n) {
              return [2,
              this.customRequest("write_file", [
                e,
                t
              ])]
            }))
          }))
        },
        t.prototype.getMd5 = function (e) {
          return i(this, void 0, void 0, (function () {
            return a(this, (function (t) {
              return [2,
              this.customRequest("get_md5", [
                e
              ])]
            }))
          }))
        },
        t.prototype.mkdir = function (e) {
          return i(this, void 0, void 0, (function () {
            return a(this, (function (t) {
              return [2,
              this.customRequest("mkdir", [
                e
              ])]
            }))
          }))
        },
        t.prototype.unzip = function (e, t, n) {
          return i(this, void 0, void 0, (function () {
            return a(this, (function (r) {
              return [2,
              this.customRequest("unzip", [
                e,
                t
              ], n)]
            }))
          }))
        },
        t.prototype.fileExists = function (e) {
          return i(this, void 0, void 0, (function () {
            return a(this, (function (t) {
              return [2,
              this.booleanRequest("file_exists", [
                e
              ])]
            }))
          }))
        },
        t.prototype.dirExists = function (e) {
          return i(this, void 0, void 0, (function () {
            return a(this, (function (t) {
              return [2,
              this.booleanRequest("dir_exists", [
                e
              ])]
            }))
          }))
        },
        t.prototype.listDirAll = function (e, t) {
          return i(this, void 0, void 0, (function () {
            var n = this;
            return a(this, (function (r) {
              return [2,
              new Promise((function (r, o) {
                n.customRequest("list_all_files", [
                  e
                ], t).then((function (e) {
                  var t = c.DirTree.fromStr(e);
                  console.debug("parsed directory list as PathList!"),
                  r(t)
                })).catch ((function (e) {
                  console.error("Error while parsing result as PathList! " + e),
                  o(e)
                }))
              }))]
            }))
          }))
        },
        t.prototype.listDir = function (e) {
          return i(this, void 0, void 0, (function () {
            var t = this;
            return a(this, (function (n) {
              return [2,
              new Promise((function (n, r) {
                t.customRequest("list_dir", [
                  e
                ]).then((function (e) {
                  console.debug("parsing as PathList: " + e);
                  var t = c.PathList.from(e);
                  console.debug("parsed directory list as PathList!"),
                  n(t)
                })).catch ((function (e) {
                  console.error("Error while parsing result as PathList! " + e),
                  r(e)
                }))
              }))]
            }))
          }))
        },
        t.prototype.getRequest = function (e, t) {
          return i(this, void 0, void 0, (function () {
            var n = this;
            return a(this, (function (r) {
              return [2,
              new Promise((function (r, o) {
                n.customRequest("get_request", [
                  e
                ], t).then((function (e) {
                  console.debug("get request result: " + e),
                  r(e)
                })).catch ((function (e) {
                  console.error("Error while performing GET request: " + e),
                  o(e)
                }))
              }))]
            }))
          }))
        },
        t.prototype.getJson = function (e, t) {
          return i(this, void 0, void 0, (function () {
            var n = this;
            return a(this, (function (r) {
              return [2,
              new Promise((function (r, o) {
                n.getRequest(e, t).then((function (e) {
                  r(JSON.parse(e))
                })).catch ((function (e) {
                  o(e)
                }))
              }))]
            }))
          }))
        },
        t
      }(f);
      t.DefaultMessenger = p;
      var d = function () {
        function e() {
          var e = this;
          this.callbacks = new Map,
          l.skyline.addEventListener("message", (function (t) {
            var n = t.data;
            try {
              try {
                var r = JSON.parse(n),
                o = r.id
              } catch (e) {
                return console.error("parse/callback failure of received data!\nError: " + e + "\nData: " + n),
                void alert("An error has occurred while receiving data from the backend.\n" + e)
              }
              var i = e.callbacks.get(o);
              if (void 0 !== i) try {
                i(r)
              } catch (e) {
                console.error("Callback failed for id " + o + " with error " + e)
              } else "progress"=== o ? console.debug("got progress, but no callback assigned. Dropping.") : console.error("Received response for unknown ID: " + JSON.stringify(r))
            } catch (e) {
              console.error("general error while calling back in skyline: " + e + "\nData: " + n)
            }
          }))
        }
        return e.instance = function () {
          return this.singleton || (this.singleton = new e),
          this.singleton
        },
        e.prototype.invoke = function (e, t, n) {
          var r = this,
          o = new u.Message(e, t);
          return console.debug("trying to invoke on nx: " + JSON.stringify(o)),
          new Promise((function (e, t) {
            try {
              console.debug("beginning callback for skyline invocation, callback?: " + n),
              void 0 !== n ? r.callbacks.set("progress", (function (e) {
                try {
                  n(s.Progress.from(e.message))
                } catch (t) {
                  console.error("Could not parse response as Progress: " + e)
                }
              })) : r.callbacks.set("progress", (function (e) {
              }));
              var i = null;
              r.callbacks.set(o.id, (function (t) {
                console.debug("response called back for id " + o.id + " with response"),
                null == i ? (console.debug("got first response"), i = t) : (console.debug("appending..."), i.message += t.message),
                void 0 !== t.more && 0 != t.more || (r.callbacks.delete (o.id), r.callbacks.delete ("progress"), e(JSON.stringify(i)))
              })),
              console.debug("sending message to skyline: " + JSON.stringify(o)),
              l.skyline.sendMessage(JSON.stringify(o)),
              console.debug("waiting for response from skyline")
            } catch (e) {
              console.error("Error while invoking on skyline: " + e + ", object data: " + JSON.stringify(e)),
              r.callbacks.delete ("progress"),
              t("Error: " + JSON.stringify(e))
            }
          }))
        },
        e
      }();
      t.SwitchBackend = d
    },
    6159: (e, t, n) =>{
      "use strict";
      Object.defineProperty(t, "__esModule", {
        value: !0
      }),
      t.DefaultMessenger = t.SwitchBackend = t.BasicMessenger = t.Progress = t.Responses = t.Messages = t.skyline = void 0,
      t.skyline = n(9908),
      t.Messages = n(9828),
      t.Responses = n(7350);
      var r = n(6798);
      Object.defineProperty(t, "Progress", {
        enumerable: !0,
        get: function () {
          return r.Progress
        }
      });
      var o = n(1706);
      Object.defineProperty(t, "BasicMessenger", {
        enumerable: !0,
        get: function () {
          return o.BasicMessenger
        }
      }),
      Object.defineProperty(t, "SwitchBackend", {
        enumerable: !0,
        get: function () {
          return o.SwitchBackend
        }
      }),
      Object.defineProperty(t, "DefaultMessenger", {
        enumerable: !0,
        get: function () {
          return o.DefaultMessenger
        }
      })
    },
    9828: (e, t) =>{
      "use strict";
      Object.defineProperty(t, "__esModule", {
        value: !0
      }),
      t.Message = void 0;
      var n = function () {
        function e(t, n) {
          e.idCounter;
          e.idCounter++,
          this.id = e.idCounter.toString(),
          this.call_name = t,
          this.arguments = n
        }
        return e.prototype.getName = function () {
          return this.call_name
        },
        e.prototype.getId = function () {
          return this.id
        },
        e.idCounter = 0,
        e
      }();
      t.Message = n
    },
    6798: (e, t) =>{
      "use strict";
      Object.defineProperty(t, "__esModule", {
        value: !0
      }),
      t.Progress = void 0;
      var n = function () {
        function e(e, t, n) {
          this.title = e,
          this.info = t,
          this.progress = n
        }
        return e.from = function (t) {
          var n = JSON.parse(t);
          return new e(n.title, n.info, n.progress)
        },
        e
      }();
      t.Progress = n
    },
    7350: (e, t) =>{
      "use strict";
      Object.defineProperty(t, "__esModule", {
        value: !0
      }),
      t.DirTree = t.PathList = t.PathEntry = t.OkOrError = void 0;
      var n = function () {
        function e(e, t, n) {
          this.ok = e,
          this.message = t.toString(),
          this.id = n
        }
        return e.from = function (t) {
          try {
            var n = JSON.parse(t);
            return new e(String(n.ok).toLowerCase().includes("true"), n.message, n.id)
          } catch (e) {
            throw console.error("Could not parse object as OkOrError: " + JSON.stringify(n)),
            e
          }
        },
        e.prototype.isOk = function () {
          return this.ok
        },
        e.prototype.getMessage = function () {
          return this.message
        },
        e
      }();
      t.OkOrError = n;
      var r = function () {
        function e(e, t) {
          this.path = e,
          this.kind = t
        }
        return e.from = function (t) {
          var n = JSON.parse(t);
          if (void 0=== n.path) throw new TypeError("string object could not be parsed as PathEntry: " + t);
          if (void 0=== n.kind) throw new TypeError("string object could not be parsed as PathEntry: " + t);
          return new e(n.path, n.kind)
        },
        e.FILE = 0,
        e.DIRECTORY = 1,
        e
      }();
      t.PathEntry = r;
      var o = function () {
        function e(e) {
          this.list = e
        }
        return e.from = function (t) {
          var n = JSON.parse(t);
          if (void 0=== n.list) throw new TypeError("string could not be parsed as PathList: " + t);
          return new e(n.list)
        },
        e
      }();
      t.PathList = o;
      var i = function () {
        function e(e) {
          this.dirs = [
          ],
          this.files = [
          ],
          this.name = e
        }
        return e.fromStr = function (t) {
          var n = JSON.parse(t);
          return e.from(n)
        },
        e.from = function (t) {
          var n = new e(t.name);
          return t.dirs.forEach((function (t) {
            n.dirs.push(e.from(t))
          })),
          n.files = t.files,
          n
        },
        e.prototype.toList = function (e) {
          var t = [
          ];
          return this.toListInner(e, t),
          t
        },
        e.prototype.toListInner = function (e, t) {
          return this.files.forEach((function (n) {
            return t.push(e + "/" + n)
          })),
          this.dirs.forEach((function (n) {
            return n.toListInner(e + "/" + n.name, t)
          })),
          t
        },
        e
      }();
      t.DirTree = i
    },
    9908: (e, t) =>{
      "use strict";
      Object.defineProperty(t, "__esModule", {
        value: !0
      }),
      t.setScrollSpeed = t.setButtonAction = t.removeEventListener = t.addEventListener = t.sendMessage = void 0,
      t.sendMessage = function (e) {
        console.debug("sending to nx: \n" + e),
        void 0 !== window.nx ? window.nx.sendMessage(e) : console.warn("window.nx is not defined, this is likely a test environment.")
      },
      t.addEventListener = function (e, t) {
        if (void 0 !== window.nx) return window.nx.addEventListener(e, t);
        console.warn("window.nx is not defined, this is likely a test environment.")
      },
      t.removeEventListener = function (e) {
        if (void 0 !== window.nx) return window.nx.removeEventListener(e);
        console.warn("window.nx is not defined, this is likely a test environment.")
      },
      t.setButtonAction = function (e, t) {
        window.nx && window.nx.footer.setAssign(e, "", t)
      },
      t.setScrollSpeed = function (e) {
        window.nx && window.nx.setCursorScrollSpeed(e)
      }
    },
    9435: e=>{
      "use strict";
      var t;
      e.exports = function (e) {
        var n,
        r = "&" + e + ";";
        if ((t = t || document.createElement("i")).innerHTML = r, 59=== (n = t.textContent).charCodeAt(n.length - 1) && "semi" !== e) return !1;
        return n !== r && n
      }
    },
    2703: (e, t, n) =>{
      "use strict";
      var r = n(414);
      function o() {
      }
      function i() {
      }
      i.resetWarningCache = o,
      e.exports = function () {
        function e(e, t, n, o, i, a) {
          if (a !== r) {
            var l = new Error("Calling PropTypes validators directly is not supported by the `prop-types` package. Use PropTypes.checkPropTypes() to call them. Read more at http://fb.me/use-check-prop-types");
            throw l.name = "Invariant Violation",
            l
          }
        }
        function t() {
          return e
        }
        e.isRequired = e;
        var n = {
          array: e,
          bigint: e,
          bool: e,
          func: e,
          number: e,
          object: e,
          string: e,
          symbol: e,
          any: e,
          arrayOf: t,
          element: e,
          elementType: e,
          instanceOf: t,
          node: e,
          objectOf: t,
          oneOf: t,
          oneOfType: t,
          shape: t,
          exact: t,
          checkPropTypes: i,
          resetWarningCache: o
        };
        return n.PropTypes = n,
        n
      }
    },
    5697: (e, t, n) =>{
      e.exports = n(2703) ()
    },
    414: e=>{
      "use strict";
      e.exports = "SECRET_DO_NOT_PASS_THIS_OR_YOU_WILL_BE_FIRED"
    },
    9560: (e, t, n) =>{
      "use strict";
      var r = n(6632),
      o = n(8805),
      i = n(7643),
      a = "data";
      e.exports = function (e, t) {
        var n = r(t),
        p = t,
        d = i;
        if (n in e.normal) return e.property[e.normal[n]];
        n.length > 4 && n.slice(0, 4) === a && l.test(t) && ("-"=== t.charAt(4) ? p = function (e) {
          var t = e.slice(5).replace(u, f);
          return a + t.charAt(0).toUpperCase() + t.slice(1)
        }(t) : t = function (e) {
          var t = e.slice(4);
          if (u.test(t)) return e;
          "-" !== (t = t.replace(s, c)).charAt(0) && (t = "-" + t);
          return a + t
        }(t), d = o);
        return new d(p, t)
      };
      var l = /^data[-\w.:]+$/i,
      u = /-[a-z]/g,
      s = /[A-Z]/g;
      function c(e) {
        return "-" + e.toLowerCase()
      }
      function f(e) {
        return e.charAt(1).toUpperCase()
      }
    },
    7247: (e, t, n) =>{
      "use strict";
      var r = n(9940),
      o = n(8289),
      i = n(5812),
      a = n(4397),
      l = n(7716),
      u = n(1805);
      e.exports = r([i,
      o,
      a,
      l,
      u])
    },
    7716: (e, t, n) =>{
      "use strict";
      var r = n(7e3),
      o = n(7596),
      i = r.booleanish,
      a = r.number,
      l = r.spaceSeparated;
      e.exports = o({
        transform: function (e, t) {
          return "role"=== t ? t : "aria-" + t.slice(4).toLowerCase()
        },
        properties: {
          ariaActiveDescendant: null,
          ariaAtomic: i,
          ariaAutoComplete: null,
          ariaBusy: i,
          ariaChecked: i,
          ariaColCount: a,
          ariaColIndex: a,
          ariaColSpan: a,
          ariaControls: l,
          ariaCurrent: null,
          ariaDescribedBy: l,
          ariaDetails: null,
          ariaDisabled: i,
          ariaDropEffect: l,
          ariaErrorMessage: null,
          ariaExpanded: i,
          ariaFlowTo: l,
          ariaGrabbed: i,
          ariaHasPopup: null,
          ariaHidden: i,
          ariaInvalid: null,
          ariaKeyShortcuts: null,
          ariaLabel: null,
          ariaLabelledBy: l,
          ariaLevel: a,
          ariaLive: null,
          ariaModal: i,
          ariaMultiLine: i,
          ariaMultiSelectable: i,
          ariaOrientation: null,
          ariaOwns: l,
          ariaPlaceholder: null,
          ariaPosInSet: a,
          ariaPressed: i,
          ariaReadOnly: i,
          ariaRelevant: null,
          ariaRequired: i,
          ariaRoleDescription: l,
          ariaRowCount: a,
          ariaRowIndex: a,
          ariaRowSpan: a,
          ariaSelected: i,
          ariaSetSize: a,
          ariaSort: null,
          ariaValueMax: a,
          ariaValueMin: a,
          ariaValueNow: a,
          ariaValueText: null,
          role: null
        }
      })
    },
    1805: (e, t, n) =>{
      "use strict";
      var r = n(7e3),
      o = n(7596),
      i = n(855),
      a = r.boolean,
      l = r.overloadedBoolean,
      u = r.booleanish,
      s = r.number,
      c = r.spaceSeparated,
      f = r.commaSeparated;
      e.exports = o({
        space: "html",
        attributes: {
          acceptcharset: "accept-charset",
          classname: "class",
          htmlfor: "for",
          httpequiv: "http-equiv"
        },
        transform: i,
        mustUseProperty: [
          "checked",
          "multiple",
          "muted",
          "selected"
        ],
        properties: {
          abbr: null,
          accept: f,
          acceptCharset: c,
          accessKey: c,
          action: null,
          allow: null,
          allowFullScreen: a,
          allowPaymentRequest: a,
          allowUserMedia: a,
          alt: null,
          as: null,
          async: a,
          autoCapitalize: null,
          autoComplete: c,
          autoFocus: a,
          autoPlay: a,
          capture: a,
          charSet: null,
          checked: a,
          cite: null,
          className: c,
          cols: s,
          colSpan: null,
          content: null,
          contentEditable: u,
          controls: a,
          controlsList: c,
          coords: s | f,
          crossOrigin: null,
          data: null,
          dateTime: null,
          decoding: null,
        default:
          a,
          defer: a,
          dir: null,
          dirName: null,
          disabled: a,
          download: l,
          draggable: u,
          encType: null,
          enterKeyHint: null,
          form: null,
          formAction: null,
          formEncType: null,
          formMethod: null,
          formNoValidate: a,
          formTarget: null,
          headers: c,
          height: s,
          hidden: a,
          high: s,
          href: null,
          hrefLang: null,
          htmlFor: c,
          httpEquiv: c,
          id: null,
          imageSizes: null,
          imageSrcSet: f,
          inputMode: null,
          integrity: null,
          is: null,
          isMap: a,
          itemId: null,
          itemProp: c,
          itemRef: c,
          itemScope: a,
          itemType: c,
          kind: null,
          label: null,
          lang: null,
          language: null,
          list: null,
          loading: null,
          loop: a,
          low: s,
          manifest: null,
          max: null,
          maxLength: s,
          media: null,
          method: null,
          min: null,
          minLength: s,
          multiple: a,
          muted: a,
          name: null,
          nonce: null,
          noModule: a,
          noValidate: a,
          onAbort: null,
          onAfterPrint: null,
          onAuxClick: null,
          onBeforePrint: null,
          onBeforeUnload: null,
          onBlur: null,
          onCancel: null,
          onCanPlay: null,
          onCanPlayThrough: null,
          onChange: null,
          onClick: null,
          onClose: null,
          onContextMenu: null,
          onCopy: null,
          onCueChange: null,
          onCut: null,
          onDblClick: null,
          onDrag: null,
          onDragEnd: null,
          onDragEnter: null,
          onDragExit: null,
          onDragLeave: null,
          onDragOver: null,
          onDragStart: null,
          onDrop: null,
          onDurationChange: null,
          onEmptied: null,
          onEnded: null,
          onError: null,
          onFocus: null,
          onFormData: null,
          onHashChange: null,
          onInput: null,
          onInvalid: null,
          onKeyDown: null,
          onKeyPress: null,
          onKeyUp: null,
          onLanguageChange: null,
          onLoad: null,
          onLoadedData: null,
          onLoadedMetadata: null,
          onLoadEnd: null,
          onLoadStart: null,
          onMessage: null,
          onMessageError: null,
          onMouseDown: null,
          onMouseEnter: null,
          onMouseLeave: null,
          onMouseMove: null,
          onMouseOut: null,
          onMouseOver: null,
          onMouseUp: null,
          onOffline: null,
          onOnline: null,
          onPageHide: null,
          onPageShow: null,
          onPaste: null,
          onPause: null,
          onPlay: null,
          onPlaying: null,
          onPopState: null,
          onProgress: null,
          onRateChange: null,
          onRejectionHandled: null,
          onReset: null,
          onResize: null,
          onScroll: null,
          onSecurityPolicyViolation: null,
          onSeeked: null,
          onSeeking: null,
          onSelect: null,
          onSlotChange: null,
          onStalled: null,
          onStorage: null,
          onSubmit: null,
          onSuspend: null,
          onTimeUpdate: null,
          onToggle: null,
          onUnhandledRejection: null,
          onUnload: null,
          onVolumeChange: null,
          onWaiting: null,
          onWheel: null,
          open: a,
          optimum: s,
          pattern: null,
          ping: c,
          placeholder: null,
          playsInline: a,
          poster: null,
          preload: null,
          readOnly: a,
          referrerPolicy: null,
          rel: c,
          required: a,
          reversed: a,
          rows: s,
          rowSpan: s,
          sandbox: c,
          scope: null,
          scoped: a,
          seamless: a,
          selected: a,
          shape: null,
          size: s,
          sizes: null,
          slot: null,
          span: s,
          spellCheck: u,
          src: null,
          srcDoc: null,
          srcLang: null,
          srcSet: f,
          start: s,
          step: null,
          style: null,
          tabIndex: s,
          target: null,
          title: null,
          translate: null,
          type: null,
          typeMustMatch: a,
          useMap: null,
          value: u,
          width: s,
          wrap: null,
          align: null,
          aLink: null,
          archive: c,
          axis: null,
          background: null,
          bgColor: null,
          border: s,
          borderColor: null,
          bottomMargin: s,
          cellPadding: null,
          cellSpacing: null,
          char: null,
          charOff: null,
          classId: null,
          clear: null,
          code: null,
          codeBase: null,
          codeType: null,
          color: null,
          compact: a,
          declare: a,
          event: null,
          face: null,
          frame: null,
          frameBorder: null,
          hSpace: s,
          leftMargin: s,
          link: null,
          longDesc: null,
          lowSrc: null,
          marginHeight: s,
          marginWidth: s,
          noResize: a,
          noHref: a,
          noShade: a,
          noWrap: a,
          object: null,
          profile: null,
          prompt: null,
          rev: null,
          rightMargin: s,
          rules: null,
          scheme: null,
          scrolling: u,
          standby: null,
          summary: null,
          text: null,
          topMargin: s,
          valueType: null,
          version: null,
          vAlign: null,
          vLink: null,
          vSpace: s,
          allowTransparency: null,
          autoCorrect: null,
          autoSave: null,
          disablePictureInPicture: a,
          disableRemotePlayback: a,
          prefix: null,
          property: null,
          results: s,
          security: null,
          unselectable: null
        }
      })
    },
    5789: (e, t, n) =>{
      "use strict";
      var r = n(7e3),
      o = n(7596),
      i = n(8740),
      a = r.boolean,
      l = r.number,
      u = r.spaceSeparated,
      s = r.commaSeparated,
      c = r.commaOrSpaceSeparated;
      e.exports = o({
        space: "svg",
        attributes: {
          accentHeight: "accent-height",
          alignmentBaseline: "alignment-baseline",
          arabicForm: "arabic-form",
          baselineShift: "baseline-shift",
          capHeight: "cap-height",
          className: "class",
          clipPath: "clip-path",
          clipRule: "clip-rule",
          colorInterpolation: "color-interpolation",
          colorInterpolationFilters: "color-interpolation-filters",
          colorProfile: "color-profile",
          colorRendering: "color-rendering",
          crossOrigin: "crossorigin",
          dataType: "datatype",
          dominantBaseline: "dominant-baseline",
          enableBackground: "enable-background",
          fillOpacity: "fill-opacity",
          fillRule: "fill-rule",
          floodColor: "flood-color",
          floodOpacity: "flood-opacity",
          fontFamily: "font-family",
          fontSize: "font-size",
          fontSizeAdjust: "font-size-adjust",
          fontStretch: "font-stretch",
          fontStyle: "font-style",
          fontVariant: "font-variant",
          fontWeight: "font-weight",
          glyphName: "glyph-name",
          glyphOrientationHorizontal: "glyph-orientation-horizontal",
          glyphOrientationVertical: "glyph-orientation-vertical",
          hrefLang: "hreflang",
          horizAdvX: "horiz-adv-x",
          horizOriginX: "horiz-origin-x",
          horizOriginY: "horiz-origin-y",
          imageRendering: "image-rendering",
          letterSpacing: "letter-spacing",
          lightingColor: "lighting-color",
          markerEnd: "marker-end",
          markerMid: "marker-mid",
          markerStart: "marker-start",
          navDown: "nav-down",
          navDownLeft: "nav-down-left",
          navDownRight: "nav-down-right",
          navLeft: "nav-left",
          navNext: "nav-next",
          navPrev: "nav-prev",
          navRight: "nav-right",
          navUp: "nav-up",
          navUpLeft: "nav-up-left",
          navUpRight: "nav-up-right",
          onAbort: "onabort",
          onActivate: "onactivate",
          onAfterPrint: "onafterprint",
          onBeforePrint: "onbeforeprint",
          onBegin: "onbegin",
          onCancel: "oncancel",
          onCanPlay: "oncanplay",
          onCanPlayThrough: "oncanplaythrough",
          onChange: "onchange",
          onClick: "onclick",
          onClose: "onclose",
          onCopy: "oncopy",
          onCueChange: "oncuechange",
          onCut: "oncut",
          onDblClick: "ondblclick",
          onDrag: "ondrag",
          onDragEnd: "ondragend",
          onDragEnter: "ondragenter",
          onDragExit: "ondragexit",
          onDragLeave: "ondragleave",
          onDragOver: "ondragover",
          onDragStart: "ondragstart",
          onDrop: "ondrop",
          onDurationChange: "ondurationchange",
          onEmptied: "onemptied",
          onEnd: "onend",
          onEnded: "onended",
          onError: "onerror",
          onFocus: "onfocus",
          onFocusIn: "onfocusin",
          onFocusOut: "onfocusout",
          onHashChange: "onhashchange",
          onInput: "oninput",
          onInvalid: "oninvalid",
          onKeyDown: "onkeydown",
          onKeyPress: "onkeypress",
          onKeyUp: "onkeyup",
          onLoad: "onload",
          onLoadedData: "onloadeddata",
          onLoadedMetadata: "onloadedmetadata",
          onLoadStart: "onloadstart",
          onMessage: "onmessage",
          onMouseDown: "onmousedown",
          onMouseEnter: "onmouseenter",
          onMouseLeave: "onmouseleave",
          onMouseMove: "onmousemove",
          onMouseOut: "onmouseout",
          onMouseOver: "onmouseover",
          onMouseUp: "onmouseup",
          onMouseWheel: "onmousewheel",
          onOffline: "onoffline",
          onOnline: "ononline",
          onPageHide: "onpagehide",
          onPageShow: "onpageshow",
          onPaste: "onpaste",
          onPause: "onpause",
          onPlay: "onplay",
          onPlaying: "onplaying",
          onPopState: "onpopstate",
          onProgress: "onprogress",
          onRateChange: "onratechange",
          onRepeat: "onrepeat",
          onReset: "onreset",
          onResize: "onresize",
          onScroll: "onscroll",
          onSeeked: "onseeked",
          onSeeking: "onseeking",
          onSelect: "onselect",
          onShow: "onshow",
          onStalled: "onstalled",
          onStorage: "onstorage",
          onSubmit: "onsubmit",
          onSuspend: "onsuspend",
          onTimeUpdate: "ontimeupdate",
          onToggle: "ontoggle",
          onUnload: "onunload",
          onVolumeChange: "onvolumechange",
          onWaiting: "onwaiting",
          onZoom: "onzoom",
          overlinePosition: "overline-position",
          overlineThickness: "overline-thickness",
          paintOrder: "paint-order",
          panose1: "panose-1",
          pointerEvents: "pointer-events",
          referrerPolicy: "referrerpolicy",
          renderingIntent: "rendering-intent",
          shapeRendering: "shape-rendering",
          stopColor: "stop-color",
          stopOpacity: "stop-opacity",
          strikethroughPosition: "strikethrough-position",
          strikethroughThickness: "strikethrough-thickness",
          strokeDashArray: "stroke-dasharray",
          strokeDashOffset: "stroke-dashoffset",
          strokeLineCap: "stroke-linecap",
          strokeLineJoin: "stroke-linejoin",
          strokeMiterLimit: "stroke-miterlimit",
          strokeOpacity: "stroke-opacity",
          strokeWidth: "stroke-width",
          tabIndex: "tabindex",
          textAnchor: "text-anchor",
          textDecoration: "text-decoration",
          textRendering: "text-rendering",
          typeOf: "typeof",
          underlinePosition: "underline-position",
          underlineThickness: "underline-thickness",
          unicodeBidi: "unicode-bidi",
          unicodeRange: "unicode-range",
          unitsPerEm: "units-per-em",
          vAlphabetic: "v-alphabetic",
          vHanging: "v-hanging",
          vIdeographic: "v-ideographic",
          vMathematical: "v-mathematical",
          vectorEffect: "vector-effect",
          vertAdvY: "vert-adv-y",
          vertOriginX: "vert-origin-x",
          vertOriginY: "vert-origin-y",
          wordSpacing: "word-spacing",
          writingMode: "writing-mode",
          xHeight: "x-height",
          playbackOrder: "playbackorder",
          timelineBegin: "timelinebegin"
        },
        transform: i,
        properties: {
          about: c,
          accentHeight: l,
          accumulate: null,
          additive: null,
          alignmentBaseline: null,
          alphabetic: l,
          amplitude: l,
          arabicForm: null,
          ascent: l,
          attributeName: null,
          attributeType: null,
          azimuth: l,
          bandwidth: null,
          baselineShift: null,
          baseFrequency: null,
          baseProfile: null,
          bbox: null,
          begin: null,
          bias: l,
          by: null,
          calcMode: null,
          capHeight: l,
          className: u,
          clip: null,
          clipPath: null,
          clipPathUnits: null,
          clipRule: null,
          color: null,
          colorInterpolation: null,
          colorInterpolationFilters: null,
          colorProfile: null,
          colorRendering: null,
          content: null,
          contentScriptType: null,
          contentStyleType: null,
          crossOrigin: null,
          cursor: null,
          cx: null,
          cy: null,
          d: null,
          dataType: null,
          defaultAction: null,
          descent: l,
          diffuseConstant: l,
          direction: null,
          display: null,
          dur: null,
          divisor: l,
          dominantBaseline: null,
          download: a,
          dx: null,
          dy: null,
          edgeMode: null,
          editable: null,
          elevation: l,
          enableBackground: null,
          end: null,
          event: null,
          exponent: l,
          externalResourcesRequired: null,
          fill: null,
          fillOpacity: l,
          fillRule: null,
          filter: null,
          filterRes: null,
          filterUnits: null,
          floodColor: null,
          floodOpacity: null,
          focusable: null,
          focusHighlight: null,
          fontFamily: null,
          fontSize: null,
          fontSizeAdjust: null,
          fontStretch: null,
          fontStyle: null,
          fontVariant: null,
          fontWeight: null,
          format: null,
          fr: null,
          from: null,
          fx: null,
          fy: null,
          g1: s,
          g2: s,
          glyphName: s,
          glyphOrientationHorizontal: null,
          glyphOrientationVertical: null,
          glyphRef: null,
          gradientTransform: null,
          gradientUnits: null,
          handler: null,
          hanging: l,
          hatchContentUnits: null,
          hatchUnits: null,
          height: null,
          href: null,
          hrefLang: null,
          horizAdvX: l,
          horizOriginX: l,
          horizOriginY: l,
          id: null,
          ideographic: l,
          imageRendering: null,
          initialVisibility: null,
          in : null,
          in2: null,
          intercept: l,
          k: l,
          k1: l,
          k2: l,
          k3: l,
          k4: l,
          kernelMatrix: c,
          kernelUnitLength: null,
          keyPoints: null,
          keySplines: null,
          keyTimes: null,
          kerning: null,
          lang: null,
          lengthAdjust: null,
          letterSpacing: null,
          lightingColor: null,
          limitingConeAngle: l,
          local: null,
          markerEnd: null,
          markerMid: null,
          markerStart: null,
          markerHeight: null,
          markerUnits: null,
          markerWidth: null,
          mask: null,
          maskContentUnits: null,
          maskUnits: null,
          mathematical: null,
          max: null,
          media: null,
          mediaCharacterEncoding: null,
          mediaContentEncodings: null,
          mediaSize: l,
          mediaTime: null,
          method: null,
          min: null,
          mode: null,
          name: null,
          navDown: null,
          navDownLeft: null,
          navDownRight: null,
          navLeft: null,
          navNext: null,
          navPrev: null,
          navRight: null,
          navUp: null,
          navUpLeft: null,
          navUpRight: null,
          numOctaves: null,
          observer: null,
          offset: null,
          onAbort: null,
          onActivate: null,
          onAfterPrint: null,
          onBeforePrint: null,
          onBegin: null,
          onCancel: null,
          onCanPlay: null,
          onCanPlayThrough: null,
          onChange: null,
          onClick: null,
          onClose: null,
          onCopy: null,
          onCueChange: null,
          onCut: null,
          onDblClick: null,
          onDrag: null,
          onDragEnd: null,
          onDragEnter: null,
          onDragExit: null,
          onDragLeave: null,
          onDragOver: null,
          onDragStart: null,
          onDrop: null,
          onDurationChange: null,
          onEmptied: null,
          onEnd: null,
          onEnded: null,
          onError: null,
          onFocus: null,
          onFocusIn: null,
          onFocusOut: null,
          onHashChange: null,
          onInput: null,
          onInvalid: null,
          onKeyDown: null,
          onKeyPress: null,
          onKeyUp: null,
          onLoad: null,
          onLoadedData: null,
          onLoadedMetadata: null,
          onLoadStart: null,
          onMessage: null,
          onMouseDown: null,
          onMouseEnter: null,
          onMouseLeave: null,
          onMouseMove: null,
          onMouseOut: null,
          onMouseOver: null,
          onMouseUp: null,
          onMouseWheel: null,
          onOffline: null,
          onOnline: null,
          onPageHide: null,
          onPageShow: null,
          onPaste: null,
          onPause: null,
          onPlay: null,
          onPlaying: null,
          onPopState: null,
          onProgress: null,
          onRateChange: null,
          onRepeat: null,
          onReset: null,
          onResize: null,
          onScroll: null,
          onSeeked: null,
          onSeeking: null,
          onSelect: null,
          onShow: null,
          onStalled: null,
          onStorage: null,
          onSubmit: null,
          onSuspend: null,
          onTimeUpdate: null,
          onToggle: null,
          onUnload: null,
          onVolumeChange: null,
          onWaiting: null,
          onZoom: null,
          opacity: null,
          operator: null,
          order: null,
          orient: null,
          orientation: null,
          origin: null,
          overflow: null,
          overlay: null,
          overlinePosition: l,
          overlineThickness: l,
          paintOrder: null,
          panose1: null,
          path: null,
          pathLength: l,
          patternContentUnits: null,
          patternTransform: null,
          patternUnits: null,
          phase: null,
          ping: u,
          pitch: null,
          playbackOrder: null,
          pointerEvents: null,
          points: null,
          pointsAtX: l,
          pointsAtY: l,
          pointsAtZ: l,
          preserveAlpha: null,
          preserveAspectRatio: null,
          primitiveUnits: null,
          propagate: null,
          property: c,
          r: null,
          radius: null,
          referrerPolicy: null,
          refX: null,
          refY: null,
          rel: c,
          rev: c,
          renderingIntent: null,
          repeatCount: null,
          repeatDur: null,
          requiredExtensions: c,
          requiredFeatures: c,
          requiredFonts: c,
          requiredFormats: c,
          resource: null,
          restart: null,
          result: null,
          rotate: null,
          rx: null,
          ry: null,
          scale: null,
          seed: null,
          shapeRendering: null,
          side: null,
          slope: null,
          snapshotTime: null,
          specularConstant: l,
          specularExponent: l,
          spreadMethod: null,
          spacing: null,
          startOffset: null,
          stdDeviation: null,
          stemh: null,
          stemv: null,
          stitchTiles: null,
          stopColor: null,
          stopOpacity: null,
          strikethroughPosition: l,
          strikethroughThickness: l,
          string: null,
          stroke: null,
          strokeDashArray: c,
          strokeDashOffset: null,
          strokeLineCap: null,
          strokeLineJoin: null,
          strokeMiterLimit: l,
          strokeOpacity: l,
          strokeWidth: null,
          style: null,
          surfaceScale: l,
          syncBehavior: null,
          syncBehaviorDefault: null,
          syncMaster: null,
          syncTolerance: null,
          syncToleranceDefault: null,
          systemLanguage: c,
          tabIndex: l,
          tableValues: null,
          target: null,
          targetX: l,
          targetY: l,
          textAnchor: null,
          textDecoration: null,
          textRendering: null,
          textLength: null,
          timelineBegin: null,
          title: null,
          transformBehavior: null,
          type: null,
          typeOf: c,
          to: null,
          transform: null,
          u1: null,
          u2: null,
          underlinePosition: l,
          underlineThickness: l,
          unicode: null,
          unicodeBidi: null,
          unicodeRange: null,
          unitsPerEm: l,
          values: null,
          vAlphabetic: l,
          vMathematical: l,
          vectorEffect: null,
          vHanging: l,
          vIdeographic: l,
          version: null,
          vertAdvY: l,
          vertOriginX: l,
          vertOriginY: l,
          viewBox: null,
          viewTarget: null,
          visibility: null,
          width: null,
          widths: null,
          wordSpacing: null,
          writingMode: null,
          x: null,
          x1: null,
          x2: null,
          xChannelSelector: null,
          xHeight: l,
          y: null,
          y1: null,
          y2: null,
          yChannelSelector: null,
          z: null,
          zoomAndPan: null
        }
      })
    },
    855: (e, t, n) =>{
      "use strict";
      var r = n(8740);
      e.exports = function (e, t) {
        return r(e, t.toLowerCase())
      }
    },
    8740: e=>{
      "use strict";
      e.exports = function (e, t) {
        return t in e ? e[t] : t
      }
    },
    7596: (e, t, n) =>{
      "use strict";
      var r = n(6632),
      o = n(9607),
      i = n(8805);
      e.exports = function (e) {
        var t,
        n,
        a = e.space,
        l = e.mustUseProperty || [
        ],
        u = e.attributes || {
        },
        s = e.properties,
        c = e.transform,
        f = {
        },
        p = {
        };
        for (t in s) n = new i(t, c(u, t), s[t], a),
        - 1 !== l.indexOf(t) && (n.mustUseProperty = !0),
        f[t] = n,
        p[r(t)] = t,
        p[r(n.attribute)] = t;
        return new o(f, p, a)
      }
    },
    8805: (e, t, n) =>{
      "use strict";
      var r = n(7643),
      o = n(7e3);
      e.exports = l,
      l.prototype = new r,
      l.prototype.defined = !0;
      var i = [
        "boolean",
        "booleanish",
        "overloadedBoolean",
        "number",
        "commaSeparated",
        "spaceSeparated",
        "commaOrSpaceSeparated"
      ],
      a = i.length;
      function l(e, t, n, l) {
        var s,
        c = - 1;
        for (u(this, "space", l), r.call(this, e, t); ++c < a; ) u(this, s = i[c], (n & o[s]) === o[s])
      }
      function u(e, t, n) {
        n && (e[t] = n)
      }
    },
    7643: e=>{
      "use strict";
      e.exports = n;
      var t = n.prototype;
      function n(e, t) {
        this.property = e,
        this.attribute = t
      }
      t.space = null,
      t.attribute = null,
      t.property = null,
      t.boolean = !1,
      t.booleanish = !1,
      t.overloadedBoolean = !1,
      t.number = !1,
      t.commaSeparated = !1,
      t.spaceSeparated = !1,
      t.commaOrSpaceSeparated = !1,
      t.mustUseProperty = !1,
      t.defined = !1
    },
    9940: (e, t, n) =>{
      "use strict";
      var r = n(7529),
      o = n(9607);
      e.exports = function (e) {
        var t,
        n,
        i = e.length,
        a = [
        ],
        l = [
        ],
        u = - 1;
        for (; ++u < i; ) t = e[u],
        a.push(t.property),
        l.push(t.normal),
        n = t.space;
        return new o(r.apply(null, a), r.apply(null, l), n)
      }
    },
    9607: e=>{
      "use strict";
      e.exports = n;
      var t = n.prototype;
      function n(e, t, n) {
        this.property = e,
        this.normal = t,
        n && (this.space = n)
      }
      t.space = null,
      t.normal = {
      },
      t.property = {
      }
    },
    7e3: (e, t) =>{
      "use strict";
      var n = 0;
      function r() {
        return Math.pow(2, ++n)
      }
      t.boolean = r(),
      t.booleanish = r(),
      t.overloadedBoolean = r(),
      t.number = r(),
      t.spaceSeparated = r(),
      t.commaSeparated = r(),
      t.commaOrSpaceSeparated = r()
    },
    8289: (e, t, n) =>{
      "use strict";
      var r = n(7596);
      e.exports = r({
        space: "xlink",
        transform: function (e, t) {
          return "xlink:" + t.slice(5).toLowerCase()
        },
        properties: {
          xLinkActuate: null,
          xLinkArcRole: null,
          xLinkHref: null,
          xLinkRole: null,
          xLinkShow: null,
          xLinkTitle: null,
          xLinkType: null
        }
      })
    },
    5812: (e, t, n) =>{
      "use strict";
      var r = n(7596);
      e.exports = r({
        space: "xml",
        transform: function (e, t) {
          return "xml:" + t.slice(3).toLowerCase()
        },
        properties: {
          xmlLang: null,
          xmlBase: null,
          xmlSpace: null
        }
      })
    },
    4397: (e, t, n) =>{
      "use strict";
      var r = n(7596),
      o = n(855);
      e.exports = r({
        space: "xmlns",
        attributes: {
          xmlnsxlink: "xmlns:xlink"
        },
        transform: o,
        properties: {
          xmlns: null,
          xmlnsXLink: null
        }
      })
    },
    6632: e=>{
      "use strict";
      e.exports = function (e) {
        return e.toLowerCase()
      }
    },
    1218: (e, t, n) =>{
      "use strict";
      var r = n(9940),
      o = n(8289),
      i = n(5812),
      a = n(4397),
      l = n(7716),
      u = n(5789);
      e.exports = r([i,
      o,
      a,
      l,
      u])
    },
    4448: (e, t, n) =>{
      "use strict";
      var r = n(7294),
      o = n(3840);
      function i(e) {
        for (var t = "https://reactjs.org/docs/error-decoder.html?invariant=" + e, n = 1; n < arguments.length; n++) t += "&args[]=" + encodeURIComponent(arguments[n]);
        return "Minified React error #" + e + "; visit " + t + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings."
      }
      var a = new Set,
      l = {
      };
      function u(e, t) {
        s(e, t),
        s(e + "Capture", t)
      }
      function s(e, t) {
        for (l[e] = t, e = 0; e < t.length; e++) a.add(t[e])
      }
      var c = !("undefined" == typeof window || void 0=== window.document || void 0=== window.document.createElement),
      f = Object.prototype.hasOwnProperty,
      p = /^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/,
      d = {
      },
      h = {
      };
      function g(e, t, n, r, o, i, a) {
        this.acceptsBooleans = 2=== t || 3=== t || 4=== t,
        this.attributeName = r,
        this.attributeNamespace = o,
        this.mustUseProperty = n,
        this.propertyName = e,
        this.type = t,
        this.sanitizeURL = i,
        this.removeEmptyString = a
      }
      var m = {
      };
      "children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style".split(" ").forEach((function (e) {
        m[e] = new g(e, 0, !1, e, null, !1, !1)
      })),
      [
        ["acceptCharset",
        "accept-charset"],
        [
          "className",
          "class"
        ],
        [
          "htmlFor",
          "for"
        ],
        [
          "httpEquiv",
          "http-equiv"
        ]
      ].forEach((function (e) {
        var t = e[0];
        m[t] = new g(t, 1, !1, e[1], null, !1, !1)
      })),
      [
        "contentEditable",
        "draggable",
        "spellCheck",
        "value"
      ].forEach((function (e) {
        m[e] = new g(e, 2, !1, e.toLowerCase(), null, !1, !1)
      })),
      [
        "autoReverse",
        "externalResourcesRequired",
        "focusable",
        "preserveAlpha"
      ].forEach((function (e) {
        m[e] = new g(e, 2, !1, e, null, !1, !1)
      })),
      "allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope".split(" ").forEach((function (e) {
        m[e] = new g(e, 3, !1, e.toLowerCase(), null, !1, !1)
      })),
      [
        "checked",
        "multiple",
        "muted",
        "selected"
      ].forEach((function (e) {
        m[e] = new g(e, 3, !0, e, null, !1, !1)
      })),
      [
        "capture",
        "download"
      ].forEach((function (e) {
        m[e] = new g(e, 4, !1, e, null, !1, !1)
      })),
      [
        "cols",
        "rows",
        "size",
        "span"
      ].forEach((function (e) {
        m[e] = new g(e, 6, !1, e, null, !1, !1)
      })),
      [
        "rowSpan",
        "start"
      ].forEach((function (e) {
        m[e] = new g(e, 5, !1, e.toLowerCase(), null, !1, !1)
      }));
      var v = /[\-:]([a-z])/g;
      function y(e) {
        return e[1].toUpperCase()
      }
      function b(e, t, n, r) {
        var o = m.hasOwnProperty(t) ? m[t] : null;
        (null !== o ? 0 !== o.type : r || !(2 < t.length) || "o" !== t[0] && "O" !== t[0] || "n" !== t[1] && "N" !== t[1]) && (function (e, t, n, r) {
          if (null == t || function (e, t, n, r) {
            if (null !== n && 0=== n.type) return !1;
            switch (typeof t) {
              case "function":
              case "symbol":
                return !0;
              case "boolean":
                return !r && (null !== n ? !n.acceptsBooleans : "data-" !== (e = e.toLowerCase().slice(0, 5)) && "aria-" !== e);
              default:
                return !1
            }
          }(e, t, n, r)) return !0;
          if (r) return !1;
          if (null !== n) switch (n.type) {
            case 3:
              return !t;
            case 4:
              return !1=== t;
            case 5:
              return isNaN(t);
            case 6:
              return isNaN(t) || 1 > t
          }
          return !1
        }(t, n, o, r) && (n = null), r || null=== o ? function (e) {
          return !!f.call(h, e) || !f.call(d, e) && (p.test(e) ? h[e] = !0 : (d[e] = !0, !1))
        }(t) && (null=== n ? e.removeAttribute(t) : e.setAttribute(t, "" + n)) : o.mustUseProperty ? e[o.propertyName] = null=== n ? 3 !== o.type && "" : n : (t = o.attributeName, r = o.attributeNamespace, null=== n ? e.removeAttribute(t) : (n = 3=== (o = o.type) || 4=== o && !0=== n ? "" : "" + n, r ? e.setAttributeNS(r, t, n) : e.setAttribute(t, n))))
      }
      "accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height".split(" ").forEach((function (e) {
        var t = e.replace(v, y);
        m[t] = new g(t, 1, !1, e, null, !1, !1)
      })),
      "xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach((function (e) {
        var t = e.replace(v, y);
        m[t] = new g(t, 1, !1, e, "http://www.w3.org/1999/xlink", !1, !1)
      })),
      [
        "xml:base",
        "xml:lang",
        "xml:space"
      ].forEach((function (e) {
        var t = e.replace(v, y);
        m[t] = new g(t, 1, !1, e, "http://www.w3.org/XML/1998/namespace", !1, !1)
      })),
      [
        "tabIndex",
        "crossOrigin"
      ].forEach((function (e) {
        m[e] = new g(e, 1, !1, e.toLowerCase(), null, !1, !1)
      })),
      m.xlinkHref = new g("xlinkHref", 1, !1, "xlink:href", "http://www.w3.org/1999/xlink", !0, !1),
      [
        "src",
        "href",
        "action",
        "formAction"
      ].forEach((function (e) {
        m[e] = new g(e, 1, !1, e.toLowerCase(), null, !0, !0)
      }));
      var w = r.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED,
      x = Symbol.for ("react.element"),
      _ = Symbol.for ("react.portal"),
      k = Symbol.for ("react.fragment"),
      S = Symbol.for ("react.strict_mode"),
      C = Symbol.for ("react.profiler"),
      E = Symbol.for ("react.provider"),
      P = Symbol.for ("react.context"),
      j = Symbol.for ("react.forward_ref"),
      O = Symbol.for ("react.suspense"),
      T = Symbol.for ("react.suspense_list"),
      N = Symbol.for ("react.memo"),
      M = Symbol.for ("react.lazy");
      Symbol.for ("react.scope"),
      Symbol.for ("react.debug_trace_mode");
      var F = Symbol.for ("react.offscreen");
      Symbol.for ("react.legacy_hidden"),
      Symbol.for ("react.cache"),
      Symbol.for ("react.tracing_marker");
      var R = Symbol.iterator;
      function D(e) {
        return null=== e || "object" != typeof e ? null : "function" == typeof (e = R && e[R] || e["@@iterator"]) ? e : null
      }
      var L,
      I = Object.assign;
      function z(e) {
        if (void 0=== L) try {
          throw Error()
        } catch (e) {
          var t = e.stack.trim().match(/\n( *(at )?)/);
          L = t && t[1] || ""
        }
        return "\n" + L + e
      }
      var A = !1;
      function B(e, t) {
        if (!e || A) return "";
        A = !0;
        var n = Error.prepareStackTrace;
        Error.prepareStackTrace = void 0;
        try {
          if (t) if (t = function () {
            throw Error()
          }, Object.defineProperty(t.prototype, "props", {
            set: function () {
              throw Error()
            }
          }), "object" == typeof Reflect && Reflect.construct) {
            try {
              Reflect.construct(t, [
              ])
            } catch (e) {
              var r = e
            }
            Reflect.construct(e, [
            ], t)
          } else {
            try {
              t.call()
            } catch (e) {
              r = e
            }
            e.call(t.prototype)
          } else {
            try {
              throw Error()
            } catch (e) {
              r = e
            }
            e()
          }
        } catch (t) {
          if (t && r && "string" == typeof t.stack) {
            for (var o = t.stack.split("\n"), i = r.stack.split("\n"), a = o.length - 1, l = i.length - 1; 1 <= a && 0 <= l && o[a] !== i[l]; ) l--;
            for (; 1 <= a && 0 <= l; a--, l--) if (o[a] !== i[l]) {
              if (1 !== a || 1 !== l) do {
                if (a--, 0 > --l || o[a] !== i[l]) {
                  var u = "\n" + o[a].replace(" at new ", " at ");
                  return e.displayName && u.includes("<anonymous>") && (u = u.replace("<anonymous>", e.displayName)),
                  u
                }
              } while (1 <= a && 0 <= l);
              break
            }
          }
        } finally {
          A = !1,
          Error.prepareStackTrace = n
        }
        return (e = e ? e.displayName || e.name : "") ? z(e) : ""
      }
      function U(e) {
        switch (e.tag) {
          case 5:
            return z(e.type);
          case 16:
            return z("Lazy");
          case 13:
            return z("Suspense");
          case 19:
            return z("SuspenseList");
          case 0:
          case 2:
          case 15:
            return e = B(e.type, !1);
          case 11:
            return e = B(e.type.render, !1);
          case 1:
            return e = B(e.type, !0);
          default:
            return ""
        }
      }
      function H(e) {
        if (null == e) return null;
        if ("function" == typeof e) return e.displayName || e.name || null;
        if ("string" == typeof e) return e;
        switch (e) {
          case k:
            return "Fragment";
          case _:
            return "Portal";
          case C:
            return "Profiler";
          case S:
            return "StrictMode";
          case O:
            return "Suspense";
          case T:
            return "SuspenseList"
        }
        if ("object" == typeof e) switch (e.$$typeof) {
          case P:
            return (e.displayName || "Context") + ".Consumer";
          case E:
            return (e._context.displayName || "Context") + ".Provider";
          case j:
            var t = e.render;
            return (e = e.displayName) || (e = "" !== (e = t.displayName || t.name || "") ? "ForwardRef(" + e + ")" : "ForwardRef"),
            e;
          case N:
            return null !== (t = e.displayName || null) ? t : H(e.type) || "Memo";
          case M:
            t = e._payload,
            e = e._init;
            try {
              return H(e(t))
            } catch (e) {
            }
        }
        return null
      }
      function V(e) {
        var t = e.type;
        switch (e.tag) {
          case 24:
            return "Cache";
          case 9:
            return (t.displayName || "Context") + ".Consumer";
          case 10:
            return (t._context.displayName || "Context") + ".Provider";
          case 18:
            return "DehydratedFragment";
          case 11:
            return e = (e = t.render).displayName || e.name || "",
            t.displayName || ("" !== e ? "ForwardRef(" + e + ")" : "ForwardRef");
          case 7:
            return "Fragment";
          case 5:
            return t;
          case 4:
            return "Portal";
          case 3:
            return "Root";
          case 6:
            return "Text";
          case 16:
            return H(t);
          case 8:
            return t=== S ? "StrictMode" : "Mode";
          case 22:
            return "Offscreen";
          case 12:
            return "Profiler";
          case 21:
            return "Scope";
          case 13:
            return "Suspense";
          case 19:
            return "SuspenseList";
          case 25:
            return "TracingMarker";
          case 1:
          case 0:
          case 17:
          case 2:
          case 14:
          case 15:
            if ("function" == typeof t) return t.displayName || t.name || null;
            if ("string" == typeof t) return t
        }
        return null
      }
      function W(e) {
        switch (typeof e) {
          case "boolean":
          case "number":
          case "string":
          case "undefined":
          case "object":
            return e;
          default:
            return ""
        }
      }
      function q(e) {
        var t = e.type;
        return (e = e.nodeName) && "input"=== e.toLowerCase() && ("checkbox"=== t || "radio"=== t)
      }
      function $(e) {
        e._valueTracker || (e._valueTracker = function (e) {
          var t = q(e) ? "checked" : "value",
          n = Object.getOwnPropertyDescriptor(e.constructor.prototype, t),
          r = "" + e[t];
          if (!e.hasOwnProperty(t) && void 0 !== n && "function" == typeof n.get && "function" == typeof n.set) {
            var o = n.get,
            i = n.set;
            return Object.defineProperty(e, t, {
              configurable: !0,
              get: function () {
                return o.call(this)
              },
              set: function (e) {
                r = "" + e,
                i.call(this, e)
              }
            }),
            Object.defineProperty(e, t, {
              enumerable: n.enumerable
            }),
            {
              getValue: function () {
                return r
              },
              setValue: function (e) {
                r = "" + e
              },
              stopTracking: function () {
                e._valueTracker = null,
                delete e[t]
              }
            }
          }
        }(e))
      }
      function Q(e) {
        if (!e) return !1;
        var t = e._valueTracker;
        if (!t) return !0;
        var n = t.getValue(),
        r = "";
        return e && (r = q(e) ? e.checked ? "true" : "false" : e.value),
        (e = r) !== n && (t.setValue(e), !0)
      }
      function G(e) {
        if (void 0=== (e = e || ("undefined" != typeof document ? document : void 0))) return null;
        try {
          return e.activeElement || e.body
        } catch (t) {
          return e.body
        }
      }
      function K(e, t) {
        var n = t.checked;
        return I({
        }, t, {
          defaultChecked: void 0,
          defaultValue: void 0,
          value: void 0,
          checked: null != n ? n : e._wrapperState.initialChecked
        })
      }
      function X(e, t) {
        var n = null == t.defaultValue ? "" : t.defaultValue,
        r = null != t.checked ? t.checked : t.defaultChecked;
        n = W(null != t.value ? t.value : n),
        e._wrapperState = {
          initialChecked: r,
          initialValue: n,
          controlled: "checkbox"=== t.type || "radio"=== t.type ? null != t.checked : null != t.value
        }
      }
      function Y(e, t) {
        null != (t = t.checked) && b(e, "checked", t, !1)
      }
      function J(e, t) {
        Y(e, t);
        var n = W(t.value),
        r = t.type;
        if (null != n) "number"=== r ? (0=== n && ""=== e.value || e.value != n) && (e.value = "" + n) : e.value !== "" + n && (e.value = "" + n);
         else if ("submit"=== r || "reset"=== r) return void e.removeAttribute("value");
        t.hasOwnProperty("value") ? ee(e, t.type, n) : t.hasOwnProperty("defaultValue") && ee(e, t.type, W(t.defaultValue)),
        null == t.checked && null != t.defaultChecked && (e.defaultChecked = !!t.defaultChecked)
      }
      function Z(e, t, n) {
        if (t.hasOwnProperty("value") || t.hasOwnProperty("defaultValue")) {
          var r = t.type;
          if (!("submit" !== r && "reset" !== r || void 0 !== t.value && null !== t.value)) return;
          t = "" + e._wrapperState.initialValue,
          n || t=== e.value || (e.value = t),
          e.defaultValue = t
        }
        "" !== (n = e.name) && (e.name = ""),
        e.defaultChecked = !!e._wrapperState.initialChecked,
        "" !== n && (e.name = n)
      }
      function ee(e, t, n) {
        "number"=== t && G(e.ownerDocument) === e || (null == n ? e.defaultValue = "" + e._wrapperState.initialValue : e.defaultValue !== "" + n && (e.defaultValue = "" + n))
      }
      var te = Array.isArray;
      function ne(e, t, n, r) {
        if (e = e.options, t) {
          t = {
          };
          for (var o = 0; o < n.length; o++) t["$" + n[o]] = !0;
          for (n = 0; n < e.length; n++) o = t.hasOwnProperty("$" + e[n].value),
          e[n].selected !== o && (e[n].selected = o),
          o && r && (e[n].defaultSelected = !0)
        } else {
          for (n = "" + W(n), t = null, o = 0; o < e.length; o++) {
            if (e[o].value=== n) return e[o].selected = !0,
            void (r && (e[o].defaultSelected = !0));
            null !== t || e[o].disabled || (t = e[o])
          }
          null !== t && (t.selected = !0)
        }
      }
      function re(e, t) {
        if (null != t.dangerouslySetInnerHTML) throw Error(i(91));
        return I({
        }, t, {
          value: void 0,
          defaultValue: void 0,
          children: "" + e._wrapperState.initialValue
        })
      }
      function oe(e, t) {
        var n = t.value;
        if (null == n) {
          if (n = t.children, t = t.defaultValue, null != n) {
            if (null != t) throw Error(i(92));
            if (te(n)) {
              if (1 < n.length) throw Error(i(93));
              n = n[0]
            }
            t = n
          }
          null == t && (t = ""),
          n = t
        }
        e._wrapperState = {
          initialValue: W(n)
        }
      }
      function ie(e, t) {
        var n = W(t.value),
        r = W(t.defaultValue);
        null != n && ((n = "" + n) !== e.value && (e.value = n), null == t.defaultValue && e.defaultValue !== n && (e.defaultValue = n)),
        null != r && (e.defaultValue = "" + r)
      }
      function ae(e) {
        var t = e.textContent;
        t=== e._wrapperState.initialValue && "" !== t && null !== t && (e.value = t)
      }
      function le(e) {
        switch (e) {
          case "svg":
            return "http://www.w3.org/2000/svg";
          case "math":
            return "http://www.w3.org/1998/Math/MathML";
          default:
            return "http://www.w3.org/1999/xhtml"
        }
      }
      function ue(e, t) {
        return null == e || "http://www.w3.org/1999/xhtml"=== e ? le(t) : "http://www.w3.org/2000/svg"=== e && "foreignObject"=== t ? "http://www.w3.org/1999/xhtml" : e
      }
      var se,
      ce,
      fe = (ce = function (e, t) {
        if ("http://www.w3.org/2000/svg" !== e.namespaceURI || "innerHTML"in e) e.innerHTML = t;
         else {
          for ((se = se || document.createElement("div")).innerHTML = "<svg>" + t.valueOf().toString() + "</svg>", t = se.firstChild; e.firstChild; ) e.removeChild(e.firstChild);
          for (; t.firstChild; ) e.appendChild(t.firstChild)
        }
      }, "undefined" != typeof MSApp && MSApp.execUnsafeLocalFunction ? function (e, t, n, r) {
        MSApp.execUnsafeLocalFunction((function () {
          return ce(e, t)
        }))
      }
       : ce);
      function pe(e, t) {
        if (t) {
          var n = e.firstChild;
          if (n && n=== e.lastChild && 3=== n.nodeType) return void (n.nodeValue = t)
        }
        e.textContent = t
      }
      var de = {
        animationIterationCount: !0,
        aspectRatio: !0,
        borderImageOutset: !0,
        borderImageSlice: !0,
        borderImageWidth: !0,
        boxFlex: !0,
        boxFlexGroup: !0,
        boxOrdinalGroup: !0,
        columnCount: !0,
        columns: !0,
        flex: !0,
        flexGrow: !0,
        flexPositive: !0,
        flexShrink: !0,
        flexNegative: !0,
        flexOrder: !0,
        gridArea: !0,
        gridRow: !0,
        gridRowEnd: !0,
        gridRowSpan: !0,
        gridRowStart: !0,
        gridColumn: !0,
        gridColumnEnd: !0,
        gridColumnSpan: !0,
        gridColumnStart: !0,
        fontWeight: !0,
        lineClamp: !0,
        lineHeight: !0,
        opacity: !0,
        order: !0,
        orphans: !0,
        tabSize: !0,
        widows: !0,
        zIndex: !0,
        zoom: !0,
        fillOpacity: !0,
        floodOpacity: !0,
        stopOpacity: !0,
        strokeDasharray: !0,
        strokeDashoffset: !0,
        strokeMiterlimit: !0,
        strokeOpacity: !0,
        strokeWidth: !0
      },
      he = [
        "Webkit",
        "ms",
        "Moz",
        "O"
      ];
      function ge(e, t, n) {
        return null == t || "boolean" == typeof t || ""=== t ? "" : n || "number" != typeof t || 0=== t || de.hasOwnProperty(e) && de[e] ? ("" + t).trim() : t + "px"
      }
      function me(e, t) {
        for (var n in e = e.style, t) if (t.hasOwnProperty(n)) {
          var r = 0=== n.indexOf("--"),
          o = ge(n, t[n], r);
          "float"=== n && (n = "cssFloat"),
          r ? e.setProperty(n, o) : e[n] = o
        }
      }
      Object.keys(de).forEach((function (e) {
        he.forEach((function (t) {
          t = t + e.charAt(0).toUpperCase() + e.substring(1),
          de[t] = de[e]
        }))
      }));
      var ve = I({
        menuitem: !0
      }, {
        area: !0,
        base: !0,
        br: !0,
        col: !0,
        embed: !0,
        hr: !0,
        img: !0,
        input: !0,
        keygen: !0,
        link: !0,
        meta: !0,
        param: !0,
        source: !0,
        track: !0,
        wbr: !0
      });
      function ye(e, t) {
        if (t) {
          if (ve[e] && (null != t.children || null != t.dangerouslySetInnerHTML)) throw Error(i(137, e));
          if (null != t.dangerouslySetInnerHTML) {
            if (null != t.children) throw Error(i(60));
            if ("object" != typeof t.dangerouslySetInnerHTML || !("__html"in t.dangerouslySetInnerHTML)) throw Error(i(61))
          }
          if (null != t.style && "object" != typeof t.style) throw Error(i(62))
        }
      }
      function be(e, t) {
        if ( - 1=== e.indexOf("-")) return "string" == typeof t.is;
        switch (e) {
          case "annotation-xml":
          case "color-profile":
          case "font-face":
          case "font-face-src":
          case "font-face-uri":
          case "font-face-format":
          case "font-face-name":
          case "missing-glyph":
            return !1;
          default:
            return !0
        }
      }
      var we = null;
      function xe(e) {
        return (e = e.target || e.srcElement || window).correspondingUseElement && (e = e.correspondingUseElement),
        3=== e.nodeType ? e.parentNode : e
      }
      var _e = null,
      ke = null,
      Se = null;
      function Ce(e) {
        if (e = wo(e)) {
          if ("function" != typeof _e) throw Error(i(280));
          var t = e.stateNode;
          t && (t = _o(t), _e(e.stateNode, e.type, t))
        }
      }
      function Ee(e) {
        ke ? Se ? Se.push(e) : Se = [
          e
        ] : ke = e
      }
      function Pe() {
        if (ke) {
          var e = ke,
          t = Se;
          if (Se = ke = null, Ce(e), t) for (e = 0; e < t.length; e++) Ce(t[e])
        }
      }
      function je(e, t) {
        return e(t)
      }
      function Oe() {
      }
      var Te = !1;
      function Ne(e, t, n) {
        if (Te) return e(t, n);
        Te = !0;
        try {
          return je(e, t, n)
        } finally {
          Te = !1,
          (null !== ke || null !== Se) && (Oe(), Pe())
        }
      }
      function Me(e, t) {
        var n = e.stateNode;
        if (null=== n) return null;
        var r = _o(n);
        if (null=== r) return null;
        n = r[t];
        e: switch (t) {
          case "onClick":
          case "onClickCapture":
          case "onDoubleClick":
          case "onDoubleClickCapture":
          case "onMouseDown":
          case "onMouseDownCapture":
          case "onMouseMove":
          case "onMouseMoveCapture":
          case "onMouseUp":
          case "onMouseUpCapture":
          case "onMouseEnter":
            (r = !r.disabled) || (r = !("button"=== (e = e.type) || "input"=== e || "select"=== e || "textarea"=== e)),
            e = !r;
            break e;
          default:
            e = !1
        }
        if (e) return null;
        if (n && "function" != typeof n) throw Error(i(231, t, typeof n));
        return n
      }
      var Fe = !1;
      if (c) try {
        var Re = {
        };
        Object.defineProperty(Re, "passive", {
          get: function () {
            Fe = !0
          }
        }),
        window.addEventListener("test", Re, Re),
        window.removeEventListener("test", Re, Re)
      } catch (ce) {
        Fe = !1
      }
      function De(e, t, n, r, o, i, a, l, u) {
        var s = Array.prototype.slice.call(arguments, 3);
        try {
          t.apply(n, s)
        } catch (e) {
          this.onError(e)
        }
      }
      var Le = !1,
      Ie = null,
      ze = !1,
      Ae = null,
      Be = {
        onError: function (e) {
          Le = !0,
          Ie = e
        }
      };
      function Ue(e, t, n, r, o, i, a, l, u) {
        Le = !1,
        Ie = null,
        De.apply(Be, arguments)
      }
      function He(e) {
        var t = e,
        n = e;
        if (e.alternate) for (; t.return; ) t = t.return;
         else {
          e = t;
          do {
            0 != (4098 & (t = e).flags) && (n = t.return ),
            e = t.return
          } while (e)
        }
        return 3=== t.tag ? n : null
      }
      function Ve(e) {
        if (13=== e.tag) {
          var t = e.memoizedState;
          if (null=== t && (null !== (e = e.alternate) && (t = e.memoizedState)), null !== t) return t.dehydrated
        }
        return null
      }
      function We(e) {
        if (He(e) !== e) throw Error(i(188))
      }
      function qe(e) {
        return null !== (e = function (e) {
          var t = e.alternate;
          if (!t) {
            if (null=== (t = He(e))) throw Error(i(188));
            return t !== e ? null : e
          }
          for (var n = e, r = t; ; ) {
            var o = n.return;
            if (null=== o) break;
            var a = o.alternate;
            if (null=== a) {
              if (null !== (r = o.return )) {
                n = r;
                continue
              }
              break
            }
            if (o.child=== a.child) {
              for (a = o.child; a; ) {
                if (a=== n) return We(o),
                e;
                if (a=== r) return We(o),
                t;
                a = a.sibling
              }
              throw Error(i(188))
            }
            if (n.return !== r.return ) n = o,
            r = a;
             else {
              for (var l = !1, u = o.child; u; ) {
                if (u=== n) {
                  l = !0,
                  n = o,
                  r = a;
                  break
                }
                if (u=== r) {
                  l = !0,
                  r = o,
                  n = a;
                  break
                }
                u = u.sibling
              }
              if (!l) {
                for (u = a.child; u; ) {
                  if (u=== n) {
                    l = !0,
                    n = a,
                    r = o;
                    break
                  }
                  if (u=== r) {
                    l = !0,
                    r = a,
                    n = o;
                    break
                  }
                  u = u.sibling
                }
                if (!l) throw Error(i(189))
              }
            }
            if (n.alternate !== r) throw Error(i(190))
          }
          if (3 !== n.tag) throw Error(i(188));
          return n.stateNode.current=== n ? e : t
        }(e)) ? $e(e) : null
      }
      function $e(e) {
        if (5=== e.tag || 6=== e.tag) return e;
        for (e = e.child; null !== e; ) {
          var t = $e(e);
          if (null !== t) return t;
          e = e.sibling
        }
        return null
      }
      var Qe = o.unstable_scheduleCallback,
      Ge = o.unstable_cancelCallback,
      Ke = o.unstable_shouldYield,
      Xe = o.unstable_requestPaint,
      Ye = o.unstable_now,
      Je = o.unstable_getCurrentPriorityLevel,
      Ze = o.unstable_ImmediatePriority,
      et = o.unstable_UserBlockingPriority,
      tt = o.unstable_NormalPriority,
      nt = o.unstable_LowPriority,
      rt = o.unstable_IdlePriority,
      ot = null,
      it = null;
      var at = Math.clz32 ? Math.clz32 : function (e) {
        return 0=== (e>>>= 0) ? 32 : 31 - (lt(e) / ut | 0) | 0
      },
      lt = Math.log,
      ut = Math.LN2;
      var st = 64,
      ct = 4194304;
      function ft(e) {
        switch (e & - e) {
          case 1:
            return 1;
          case 2:
            return 2;
          case 4:
            return 4;
          case 8:
            return 8;
          case 16:
            return 16;
          case 32:
            return 32;
          case 64:
          case 128:
          case 256:
          case 512:
          case 1024:
          case 2048:
          case 4096:
          case 8192:
          case 16384:
          case 32768:
          case 65536:
          case 131072:
          case 262144:
          case 524288:
          case 1048576:
          case 2097152:
            return 4194240 & e;
          case 4194304:
          case 8388608:
          case 16777216:
          case 33554432:
          case 67108864:
            return 130023424 & e;
          case 134217728:
            return 134217728;
          case 268435456:
            return 268435456;
          case 536870912:
            return 536870912;
          case 1073741824:
            return 1073741824;
          default:
            return e
        }
      }
      function pt(e, t) {
        var n = e.pendingLanes;
        if (0=== n) return 0;
        var r = 0,
        o = e.suspendedLanes,
        i = e.pingedLanes,
        a = 268435455 & n;
        if (0 !== a) {
          var l = a & ~o;
          0 !== l ? r = ft(l) : 0 !== (i &= a) && (r = ft(i))
        } else 0 !== (a = n & ~o) ? r = ft(a) : 0 !== i && (r = ft(i));
        if (0=== r) return 0;
        if (0 !== t && t !== r && 0 == (t & o) && ((o = r & - r) >= (i = t & - t) || 16=== o && 0 != (4194240 & i))) return t;
        if (0 != (4 & r) && (r |= 16 & n), 0 !== (t = e.entangledLanes)) for (e = e.entanglements, t &= r; 0 < t; ) o = 1 << (n = 31 - at(t)),
        r |= e[n],
        t &= ~o;
        return r
      }
      function dt(e, t) {
        switch (e) {
          case 1:
          case 2:
          case 4:
            return t + 250;
          case 8:
          case 16:
          case 32:
          case 64:
          case 128:
          case 256:
          case 512:
          case 1024:
          case 2048:
          case 4096:
          case 8192:
          case 16384:
          case 32768:
          case 65536:
          case 131072:
          case 262144:
          case 524288:
          case 1048576:
          case 2097152:
            return t + 5e3;
          default:
            return - 1
        }
      }
      function ht(e) {
        return 0 !== (e = - 1073741825 & e.pendingLanes) ? e : 1073741824 & e ? 1073741824 : 0
      }
      function gt() {
        var e = st;
        return 0 == (4194240 & (st <<= 1)) && (st = 64),
        e
      }
      function mt(e) {
        for (var t = [
        ], n = 0; 31 > n; n++) t.push(e);
        return t
      }
      function vt(e, t, n) {
        e.pendingLanes |= t,
        536870912 !== t && (e.suspendedLanes = 0, e.pingedLanes = 0),
        (e = e.eventTimes) [t = 31 - at(t)] = n
      }
      function yt(e, t) {
        var n = e.entangledLanes |= t;
        for (e = e.entanglements; n; ) {
          var r = 31 - at(n),
          o = 1 << r;
          o & t | e[r] & t && (e[r] |= t),
          n &= ~o
        }
      }
      var bt = 0;
      function wt(e) {
        return 1 < (e &= - e) ? 4 < e ? 0 != (268435455 & e) ? 16 : 536870912 : 4 : 1
      }
      var xt,
      _t,
      kt,
      St,
      Ct,
      Et = !1,
      Pt = [
      ],
      jt = null,
      Ot = null,
      Tt = null,
      Nt = new Map,
      Mt = new Map,
      Ft = [
      ],
      Rt = "mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");
      function Dt(e, t) {
        switch (e) {
          case "focusin":
          case "focusout":
            jt = null;
            break;
          case "dragenter":
          case "dragleave":
            Ot = null;
            break;
          case "mouseover":
          case "mouseout":
            Tt = null;
            break;
          case "pointerover":
          case "pointerout":
            Nt.delete (t.pointerId);
            break;
          case "gotpointercapture":
          case "lostpointercapture":
            Mt.delete (t.pointerId)
        }
      }
      function Lt(e, t, n, r, o, i) {
        return null=== e || e.nativeEvent !== i ? (e = {
          blockedOn: t,
          domEventName: n,
          eventSystemFlags: r,
          nativeEvent: i,
          targetContainers: [
            o
          ]
        }, null !== t && (null !== (t = wo(t)) && _t(t)), e) : (e.eventSystemFlags |= r, t = e.targetContainers, null !== o && - 1=== t.indexOf(o) && t.push(o), e)
      }
      function It(e) {
        var t = bo(e.target);
        if (null !== t) {
          var n = He(t);
          if (null !== n) if (13=== (t = n.tag)) {
            if (null !== (t = Ve(n))) return e.blockedOn = t,
            void Ct(e.priority, (function () {
              kt(n)
            }))
          } else if (3=== t && n.stateNode.current.memoizedState.isDehydrated) return void (e.blockedOn = 3=== n.tag ? n.stateNode.containerInfo : null)
        }
        e.blockedOn = null
      }
      function zt(e) {
        if (null !== e.blockedOn) return !1;
        for (var t = e.targetContainers; 0 < t.length; ) {
          var n = Kt(e.domEventName, e.eventSystemFlags, t[0], e.nativeEvent);
          if (null !== n) return null !== (t = wo(n)) && _t(t),
          e.blockedOn = n,
          !1;
          var r = new (n = e.nativeEvent).constructor(n.type, n);
          we = r,
          n.target.dispatchEvent(r),
          we = null,
          t.shift()
        }
        return !0
      }
      function At(e, t, n) {
        zt(e) && n.delete (t)
      }
      function Bt() {
        Et = !1,
        null !== jt && zt(jt) && (jt = null),
        null !== Ot && zt(Ot) && (Ot = null),
        null !== Tt && zt(Tt) && (Tt = null),
        Nt.forEach(At),
        Mt.forEach(At)
      }
      function Ut(e, t) {
        e.blockedOn=== t && (e.blockedOn = null, Et || (Et = !0, o.unstable_scheduleCallback(o.unstable_NormalPriority, Bt)))
      }
      function Ht(e) {
        function t(t) {
          return Ut(t, e)
        }
        if (0 < Pt.length) {
          Ut(Pt[0], e);
          for (var n = 1; n < Pt.length; n++) {
            var r = Pt[n];
            r.blockedOn=== e && (r.blockedOn = null)
          }
        }
        for (null !== jt && Ut(jt, e), null !== Ot && Ut(Ot, e), null !== Tt && Ut(Tt, e), Nt.forEach(t), Mt.forEach(t), n = 0; n < Ft.length; n++) (r = Ft[n]).blockedOn=== e && (r.blockedOn = null);
        for (; 0 < Ft.length && null=== (n = Ft[0]).blockedOn; ) It(n),
        null=== n.blockedOn && Ft.shift()
      }
      var Vt = w.ReactCurrentBatchConfig,
      Wt = !0;
      function qt(e, t, n, r) {
        var o = bt,
        i = Vt.transition;
        Vt.transition = null;
        try {
          bt = 1,
          Qt(e, t, n, r)
        } finally {
          bt = o,
          Vt.transition = i
        }
      }
      function $t(e, t, n, r) {
        var o = bt,
        i = Vt.transition;
        Vt.transition = null;
        try {
          bt = 4,
          Qt(e, t, n, r)
        } finally {
          bt = o,
          Vt.transition = i
        }
      }
      function Qt(e, t, n, r) {
        if (Wt) {
          var o = Kt(e, t, n, r);
          if (null=== o) Wr(e, t, r, Gt, n),
          Dt(e, r);
           else if (function (e, t, n, r, o) {
            switch (t) {
              case "focusin":
                return jt = Lt(jt, e, t, n, r, o),
                !0;
              case "dragenter":
                return Ot = Lt(Ot, e, t, n, r, o),
                !0;
              case "mouseover":
                return Tt = Lt(Tt, e, t, n, r, o),
                !0;
              case "pointerover":
                var i = o.pointerId;
                return Nt.set(i, Lt(Nt.get(i) || null, e, t, n, r, o)),
                !0;
              case "gotpointercapture":
                return i = o.pointerId,
                Mt.set(i, Lt(Mt.get(i) || null, e, t, n, r, o)),
                !0
            }
            return !1
          }(o, e, t, n, r)) r.stopPropagation();
           else if (Dt(e, r), 4 & t && - 1 < Rt.indexOf(e)) {
            for (; null !== o; ) {
              var i = wo(o);
              if (null !== i && xt(i), null=== (i = Kt(e, t, n, r)) && Wr(e, t, r, Gt, n), i=== o) break;
              o = i
            }
            null !== o && r.stopPropagation()
          } else Wr(e, t, r, null, n)
        }
      }
      var Gt = null;
      function Kt(e, t, n, r) {
        if (Gt = null, null !== (e = bo(e = xe(r)))) if (null=== (t = He(e))) e = null;
         else if (13=== (n = t.tag)) {
          if (null !== (e = Ve(t))) return e;
          e = null
        } else if (3=== n) {
          if (t.stateNode.current.memoizedState.isDehydrated) return 3=== t.tag ? t.stateNode.containerInfo : null;
          e = null
        } else t !== e && (e = null);
        return Gt = e,
        null
      }
      function Xt(e) {
        switch (e) {
          case "cancel":
          case "click":
          case "close":
          case "contextmenu":
          case "copy":
          case "cut":
          case "auxclick":
          case "dblclick":
          case "dragend":
          case "dragstart":
          case "drop":
          case "focusin":
          case "focusout":
          case "input":
          case "invalid":
          case "keydown":
          case "keypress":
          case "keyup":
          case "mousedown":
          case "mouseup":
          case "paste":
          case "pause":
          case "play":
          case "pointercancel":
          case "pointerdown":
          case "pointerup":
          case "ratechange":
          case "reset":
          case "resize":
          case "seeked":
          case "submit":
          case "touchcancel":
          case "touchend":
          case "touchstart":
          case "volumechange":
          case "change":
          case "selectionchange":
          case "textInput":
          case "compositionstart":
          case "compositionend":
          case "compositionupdate":
          case "beforeblur":
          case "afterblur":
          case "beforeinput":
          case "blur":
          case "fullscreenchange":
          case "focus":
          case "hashchange":
          case "popstate":
          case "select":
          case "selectstart":
            return 1;
          case "drag":
          case "dragenter":
          case "dragexit":
          case "dragleave":
          case "dragover":
          case "mousemove":
          case "mouseout":
          case "mouseover":
          case "pointermove":
          case "pointerout":
          case "pointerover":
          case "scroll":
          case "toggle":
          case "touchmove":
          case "wheel":
          case "mouseenter":
          case "mouseleave":
          case "pointerenter":
          case "pointerleave":
            return 4;
          case "message":
            switch (Je()) {
              case Ze:
                return 1;
              case et:
                return 4;
              case tt:
              case nt:
                return 16;
              case rt:
                return 536870912;
              default:
                return 16
            }
          default:
            return 16
        }
      }
      var Yt = null,
      Jt = null,
      Zt = null;
      function en() {
        if (Zt) return Zt;
        var e,
        t,
        n = Jt,
        r = n.length,
        o = "value"in Yt ? Yt.value : Yt.textContent,
        i = o.length;
        for (e = 0; e < r && n[e]=== o[e]; e++);
        var a = r - e;
        for (t = 1; t <= a && n[r - t]=== o[i - t]; t++);
        return Zt = o.slice(e, 1 < t ? 1 - t : void 0)
      }
      function tn(e) {
        var t = e.keyCode;
        return "charCode"in e ? 0=== (e = e.charCode) && 13=== t && (e = 13) : e = t,
        10=== e && (e = 13),
        32 <= e || 13=== e ? e : 0
      }
      function nn() {
        return !0
      }
      function rn() {
        return !1
      }
      function on(e) {
        function t(t, n, r, o, i) {
          for (var a in this._reactName = t, this._targetInst = r, this.type = n, this.nativeEvent = o, this.target = i, this.currentTarget = null, e) e.hasOwnProperty(a) && (t = e[a], this[a] = t ? t(o) : o[a]);
          return this.isDefaultPrevented = (null != o.defaultPrevented ? o.defaultPrevented : !1=== o.returnValue) ? nn : rn,
          this.isPropagationStopped = rn,
          this
        }
        return I(t.prototype, {
          preventDefault: function () {
            this.defaultPrevented = !0;
            var e = this.nativeEvent;
            e && (e.preventDefault ? e.preventDefault() : "unknown" != typeof e.returnValue && (e.returnValue = !1), this.isDefaultPrevented = nn)
          },
          stopPropagation: function () {
            var e = this.nativeEvent;
            e && (e.stopPropagation ? e.stopPropagation() : "unknown" != typeof e.cancelBubble && (e.cancelBubble = !0), this.isPropagationStopped = nn)
          },
          persist: function () {
          },
          isPersistent: nn
        }),
        t
      }
      var an,
      ln,
      un,
      sn = {
        eventPhase: 0,
        bubbles: 0,
        cancelable: 0,
        timeStamp: function (e) {
          return e.timeStamp || Date.now()
        },
        defaultPrevented: 0,
        isTrusted: 0
      },
      cn = on(sn),
      fn = I({
      }, sn, {
        view: 0,
        detail: 0
      }),
      pn = on(fn),
      dn = I({
      }, fn, {
        screenX: 0,
        screenY: 0,
        clientX: 0,
        clientY: 0,
        pageX: 0,
        pageY: 0,
        ctrlKey: 0,
        shiftKey: 0,
        altKey: 0,
        metaKey: 0,
        getModifierState: Cn,
        button: 0,
        buttons: 0,
        relatedTarget: function (e) {
          return void 0=== e.relatedTarget ? e.fromElement=== e.srcElement ? e.toElement : e.fromElement : e.relatedTarget
        },
        movementX: function (e) {
          return "movementX"in e ? e.movementX : (e !== un && (un && "mousemove"=== e.type ? (an = e.screenX - un.screenX, ln = e.screenY - un.screenY) : ln = an = 0, un = e), an)
        },
        movementY: function (e) {
          return "movementY"in e ? e.movementY : ln
        }
      }),
      hn = on(dn),
      gn = on(I({
      }, dn, {
        dataTransfer: 0
      })),
      mn = on(I({
      }, fn, {
        relatedTarget: 0
      })),
      vn = on(I({
      }, sn, {
        animationName: 0,
        elapsedTime: 0,
        pseudoElement: 0
      })),
      yn = I({
      }, sn, {
        clipboardData: function (e) {
          return "clipboardData"in e ? e.clipboardData : window.clipboardData
        }
      }),
      bn = on(yn),
      wn = on(I({
      }, sn, {
        data: 0
      })),
      xn = {
        Esc: "Escape",
        Spacebar: " ",
        Left: "ArrowLeft",
        Up: "ArrowUp",
        Right: "ArrowRight",
        Down: "ArrowDown",
        Del: "Delete",
        Win: "OS",
        Menu: "ContextMenu",
        Apps: "ContextMenu",
        Scroll: "ScrollLock",
        MozPrintableKey: "Unidentified"
      },
      _n = {
        8: "Backspace",
        9: "Tab",
        12: "Clear",
        13: "Enter",
        16: "Shift",
        17: "Control",
        18: "Alt",
        19: "Pause",
        20: "CapsLock",
        27: "Escape",
        32: " ",
        33: "PageUp",
        34: "PageDown",
        35: "End",
        36: "Home",
        37: "ArrowLeft",
        38: "ArrowUp",
        39: "ArrowRight",
        40: "ArrowDown",
        45: "Insert",
        46: "Delete",
        112: "F1",
        113: "F2",
        114: "F3",
        115: "F4",
        116: "F5",
        117: "F6",
        118: "F7",
        119: "F8",
        120: "F9",
        121: "F10",
        122: "F11",
        123: "F12",
        144: "NumLock",
        145: "ScrollLock",
        224: "Meta"
      },
      kn = {
        Alt: "altKey",
        Control: "ctrlKey",
        Meta: "metaKey",
        Shift: "shiftKey"
      };
      function Sn(e) {
        var t = this.nativeEvent;
        return t.getModifierState ? t.getModifierState(e) : !!(e = kn[e]) && !!t[e]
      }
      function Cn() {
        return Sn
      }
      var En = I({
      }, fn, {
        key: function (e) {
          if (e.key) {
            var t = xn[e.key] || e.key;
            if ("Unidentified" !== t) return t
          }
          return "keypress"=== e.type ? 13=== (e = tn(e)) ? "Enter" : String.fromCharCode(e) : "keydown"=== e.type || "keyup"=== e.type ? _n[e.keyCode] || "Unidentified" : ""
        },
        code: 0,
        location: 0,
        ctrlKey: 0,
        shiftKey: 0,
        altKey: 0,
        metaKey: 0,
        repeat: 0,
        locale: 0,
        getModifierState: Cn,
        charCode: function (e) {
          return "keypress"=== e.type ? tn(e) : 0
        },
        keyCode: function (e) {
          return "keydown"=== e.type || "keyup"=== e.type ? e.keyCode : 0
        },
        which: function (e) {
          return "keypress"=== e.type ? tn(e) : "keydown"=== e.type || "keyup"=== e.type ? e.keyCode : 0
        }
      }),
      Pn = on(En),
      jn = on(I({
      }, dn, {
        pointerId: 0,
        width: 0,
        height: 0,
        pressure: 0,
        tangentialPressure: 0,
        tiltX: 0,
        tiltY: 0,
        twist: 0,
        pointerType: 0,
        isPrimary: 0
      })),
      On = on(I({
      }, fn, {
        touches: 0,
        targetTouches: 0,
        changedTouches: 0,
        altKey: 0,
        metaKey: 0,
        ctrlKey: 0,
        shiftKey: 0,
        getModifierState: Cn
      })),
      Tn = on(I({
      }, sn, {
        propertyName: 0,
        elapsedTime: 0,
        pseudoElement: 0
      })),
      Nn = I({
      }, dn, {
        deltaX: function (e) {
          return "deltaX"in e ? e.deltaX : "wheelDeltaX"in e ? - e.wheelDeltaX : 0
        },
        deltaY: function (e) {
          return "deltaY"in e ? e.deltaY : "wheelDeltaY"in e ? - e.wheelDeltaY : "wheelDelta"in e ? - e.wheelDelta : 0
        },
        deltaZ: 0,
        deltaMode: 0
      }),
      Mn = on(Nn),
      Fn = [
        9,
        13,
        27,
        32
      ],
      Rn = c && "CompositionEvent"in window,
      Dn = null;
      c && "documentMode"in document && (Dn = document.documentMode);
      var Ln = c && "TextEvent"in window && !Dn,
      In = c && (!Rn || Dn && 8 < Dn && 11 >= Dn),
      zn = String.fromCharCode(32),
      An = !1;
      function Bn(e, t) {
        switch (e) {
          case "keyup":
            return - 1 !== Fn.indexOf(t.keyCode);
          case "keydown":
            return 229 !== t.keyCode;
          case "keypress":
          case "mousedown":
          case "focusout":
            return !0;
          default:
            return !1
        }
      }
      function Un(e) {
        return "object" == typeof (e = e.detail) && "data"in e ? e.data : null
      }
      var Hn = !1;
      var Vn = {
        color: !0,
        date: !0,
        datetime: !0,
        "datetime-local": !0,
        email: !0,
        month: !0,
        number: !0,
        password: !0,
        range: !0,
        search: !0,
        tel: !0,
        text: !0,
        time: !0,
        url: !0,
        week: !0
      };
      function Wn(e) {
        var t = e && e.nodeName && e.nodeName.toLowerCase();
        return "input"=== t ? !!Vn[e.type] : "textarea"=== t
      }
      function qn(e, t, n, r) {
        Ee(r),
        0 < (t = $r(t, "onChange")).length && (n = new cn("onChange", "change", null, n, r), e.push({
          event: n,
          listeners: t
        }))
      }
      var $n = null,
      Qn = null;
      function Gn(e) {
        zr(e, 0)
      }
      function Kn(e) {
        if (Q(xo(e))) return e
      }
      function Xn(e, t) {
        if ("change"=== e) return t
      }
      var Yn = !1;
      if (c) {
        var Jn;
        if (c) {
          var Zn = "oninput"in document;
          if (!Zn) {
            var er = document.createElement("div");
            er.setAttribute("oninput", "return;"),
            Zn = "function" == typeof er.oninput
          }
          Jn = Zn
        } else Jn = !1;
        Yn = Jn && (!document.documentMode || 9 < document.documentMode)
      }
      function tr() {
        $n && ($n.detachEvent("onpropertychange", nr), Qn = $n = null)
      }
      function nr(e) {
        if ("value"=== e.propertyName && Kn(Qn)) {
          var t = [
          ];
          qn(t, Qn, e, xe(e)),
          Ne(Gn, t)
        }
      }
      function rr(e, t, n) {
        "focusin"=== e ? (tr(), Qn = n, ($n = t).attachEvent("onpropertychange", nr)) : "focusout"=== e && tr()
      }
      function or(e) {
        if ("selectionchange"=== e || "keyup"=== e || "keydown"=== e) return Kn(Qn)
      }
      function ir(e, t) {
        if ("click"=== e) return Kn(t)
      }
      function ar(e, t) {
        if ("input"=== e || "change"=== e) return Kn(t)
      }
      var lr = "function" == typeof Object.is ? Object.is : function (e, t) {
        return e=== t && (0 !== e || 1/ e == 1/ t) || e != e && t != t
      };
      function ur(e, t) {
        if (lr(e, t)) return !0;
        if ("object" != typeof e || null=== e || "object" != typeof t || null=== t) return !1;
        var n = Object.keys(e),
        r = Object.keys(t);
        if (n.length !== r.length) return !1;
        for (r = 0; r < n.length; r++) {
          var o = n[r];
          if (!f.call(t, o) || !lr(e[o], t[o])) return !1
        }
        return !0
      }
      function sr(e) {
        for (; e && e.firstChild; ) e = e.firstChild;
        return e
      }
      function cr(e, t) {
        var n,
        r = sr(e);
        for (e = 0; r; ) {
          if (3=== r.nodeType) {
            if (n = e + r.textContent.length, e <= t && n >= t) return {
              node: r,
              offset: t - e
            };
            e = n
          }
          e: {
            for (; r; ) {
              if (r.nextSibling) {
                r = r.nextSibling;
                break e
              }
              r = r.parentNode
            }
            r = void 0
          }
          r = sr(r)
        }
      }
      function fr(e, t) {
        return !(!e || !t) && (e=== t || (!e || 3 !== e.nodeType) && (t && 3=== t.nodeType ? fr(e, t.parentNode) : "contains"in e ? e.contains(t) : !!e.compareDocumentPosition && !!(16 & e.compareDocumentPosition(t))))
      }
      function pr() {
        for (var e = window, t = G(); t instanceof e.HTMLIFrameElement; ) {
          try {
            var n = "string" == typeof t.contentWindow.location.href
          } catch (e) {
            n = !1
          }
          if (!n) break;
          t = G((e = t.contentWindow).document)
        }
        return t
      }
      function dr(e) {
        var t = e && e.nodeName && e.nodeName.toLowerCase();
        return t && ("input"=== t && ("text"=== e.type || "search"=== e.type || "tel"=== e.type || "url"=== e.type || "password"=== e.type) || "textarea"=== t || "true"=== e.contentEditable)
      }
      function hr(e) {
        var t = pr(),
        n = e.focusedElem,
        r = e.selectionRange;
        if (t !== n && n && n.ownerDocument && fr(n.ownerDocument.documentElement, n)) {
          if (null !== r && dr(n)) if (t = r.start, void 0=== (e = r.end) && (e = t), "selectionStart"in n) n.selectionStart = t,
          n.selectionEnd = Math.min(e, n.value.length);
           else if ((e = (t = n.ownerDocument || document) && t.defaultView || window).getSelection) {
            e = e.getSelection();
            var o = n.textContent.length,
            i = Math.min(r.start, o);
            r = void 0=== r.end ? i : Math.min(r.end, o),
            !e.extend && i > r && (o = r, r = i, i = o),
            o = cr(n, i);
            var a = cr(n, r);
            o && a && (1 !== e.rangeCount || e.anchorNode !== o.node || e.anchorOffset !== o.offset || e.focusNode !== a.node || e.focusOffset !== a.offset) && ((t = t.createRange()).setStart(o.node, o.offset), e.removeAllRanges(), i > r ? (e.addRange(t), e.extend(a.node, a.offset)) : (t.setEnd(a.node, a.offset), e.addRange(t)))
          }
          for (t = [
          ], e = n; e = e.parentNode; ) 1=== e.nodeType && t.push({
            element: e,
            left: e.scrollLeft,
            top: e.scrollTop
          });
          for ("function" == typeof n.focus && n.focus(), n = 0; n < t.length; n++) (e = t[n]).element.scrollLeft = e.left,
          e.element.scrollTop = e.top
        }
      }
      var gr = c && "documentMode"in document && 11 >= document.documentMode,
      mr = null,
      vr = null,
      yr = null,
      br = !1;
      function wr(e, t, n) {
        var r = n.window=== n ? n.document : 9=== n.nodeType ? n : n.ownerDocument;
        br || null == mr || mr !== G(r) || ("selectionStart"in (r = mr) && dr(r) ? r = {
          start: r.selectionStart,
          end: r.selectionEnd
        }
         : r = {
          anchorNode: (r = (r.ownerDocument && r.ownerDocument.defaultView || window).getSelection()).anchorNode,
          anchorOffset: r.anchorOffset,
          focusNode: r.focusNode,
          focusOffset: r.focusOffset
        }, yr && ur(yr, r) || (yr = r, 0 < (r = $r(vr, "onSelect")).length && (t = new cn("onSelect", "select", null, t, n), e.push({
          event: t,
          listeners: r
        }), t.target = mr)))
      }
      function xr(e, t) {
        var n = {
        };
        return n[e.toLowerCase()] = t.toLowerCase(),
        n["Webkit" + e] = "webkit" + t,
        n["Moz" + e] = "moz" + t,
        n
      }
      var _r = {
        animationend: xr("Animation", "AnimationEnd"),
        animationiteration: xr("Animation", "AnimationIteration"),
        animationstart: xr("Animation", "AnimationStart"),
        transitionend: xr("Transition", "TransitionEnd")
      },
      kr = {
      },
      Sr = {
      };
      function Cr(e) {
        if (kr[e]) return kr[e];
        if (!_r[e]) return e;
        var t,
        n = _r[e];
        for (t in n) if (n.hasOwnProperty(t) && t in Sr) return kr[e] = n[t];
        return e
      }
      c && (Sr = document.createElement("div").style, "AnimationEvent"in window || (delete _r.animationend.animation, delete _r.animationiteration.animation, delete _r.animationstart.animation), "TransitionEvent"in window || delete _r.transitionend.transition);
      var Er = Cr("animationend"),
      Pr = Cr("animationiteration"),
      jr = Cr("animationstart"),
      Or = Cr("transitionend"),
      Tr = new Map,
      Nr = "abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");
      function Mr(e, t) {
        Tr.set(e, t),
        u(t, [
          e
        ])
      }
      for (var Fr = 0; Fr < Nr.length; Fr++) {
        var Rr = Nr[Fr];
        Mr(Rr.toLowerCase(), "on" + (Rr[0].toUpperCase() + Rr.slice(1)))
      }
      Mr(Er, "onAnimationEnd"),
      Mr(Pr, "onAnimationIteration"),
      Mr(jr, "onAnimationStart"),
      Mr("dblclick", "onDoubleClick"),
      Mr("focusin", "onFocus"),
      Mr("focusout", "onBlur"),
      Mr(Or, "onTransitionEnd"),
      s("onMouseEnter", [
        "mouseout",
        "mouseover"
      ]),
      s("onMouseLeave", [
        "mouseout",
        "mouseover"
      ]),
      s("onPointerEnter", [
        "pointerout",
        "pointerover"
      ]),
      s("onPointerLeave", [
        "pointerout",
        "pointerover"
      ]),
      u("onChange", "change click focusin focusout input keydown keyup selectionchange".split(" ")),
      u("onSelect", "focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")),
      u("onBeforeInput", [
        "compositionend",
        "keypress",
        "textInput",
        "paste"
      ]),
      u("onCompositionEnd", "compositionend focusout keydown keypress keyup mousedown".split(" ")),
      u("onCompositionStart", "compositionstart focusout keydown keypress keyup mousedown".split(" ")),
      u("onCompositionUpdate", "compositionupdate focusout keydown keypress keyup mousedown".split(" "));
      var Dr = "abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),
      Lr = new Set("cancel close invalid load scroll toggle".split(" ").concat(Dr));
      function Ir(e, t, n) {
        var r = e.type || "unknown-event";
        e.currentTarget = n,
        function (e, t, n, r, o, a, l, u, s) {
          if (Ue.apply(this, arguments), Le) {
            if (!Le) throw Error(i(198));
            var c = Ie;
            Le = !1,
            Ie = null,
            ze || (ze = !0, Ae = c)
          }
        }(r, t, void 0, e),
        e.currentTarget = null
      }
      function zr(e, t) {
        t = 0 != (4 & t);
        for (var n = 0; n < e.length; n++) {
          var r = e[n],
          o = r.event;
          r = r.listeners;
          e: {
            var i = void 0;
            if (t) for (var a = r.length - 1; 0 <= a; a--) {
              var l = r[a],
              u = l.instance,
              s = l.currentTarget;
              if (l = l.listener, u !== i && o.isPropagationStopped()) break e;
              Ir(o, l, s),
              i = u
            } else for (a = 0; a < r.length; a++) {
              if (u = (l = r[a]).instance, s = l.currentTarget, l = l.listener, u !== i && o.isPropagationStopped()) break e;
              Ir(o, l, s),
              i = u
            }
          }
        }
        if (ze) throw e = Ae,
        ze = !1,
        Ae = null,
        e
      }
      function Ar(e, t) {
        var n = t[mo];
        void 0=== n && (n = t[mo] = new Set);
        var r = e + "__bubble";
        n.has(r) || (Vr(t, e, 2, !1), n.add(r))
      }
      function Br(e, t, n) {
        var r = 0;
        t && (r |= 4),
        Vr(n, e, r, t)
      }
      var Ur = "_reactListening" + Math.random().toString(36).slice(2);
      function Hr(e) {
        if (!e[Ur]) {
          e[Ur] = !0,
          a.forEach((function (t) {
            "selectionchange" !== t && (Lr.has(t) || Br(t, !1, e), Br(t, !0, e))
          }));
          var t = 9=== e.nodeType ? e : e.ownerDocument;
          null=== t || t[Ur] || (t[Ur] = !0, Br("selectionchange", !1, t))
        }
      }
      function Vr(e, t, n, r) {
        switch (Xt(t)) {
          case 1:
            var o = qt;
            break;
          case 4:
            o = $t;
            break;
          default:
            o = Qt
        }
        n = o.bind(null, t, n, e),
        o = void 0,
        !Fe || "touchstart" !== t && "touchmove" !== t && "wheel" !== t || (o = !0),
        r ? void 0 !== o ? e.addEventListener(t, n, {
          capture: !0,
          passive: o
        }) : e.addEventListener(t, n, !0) : void 0 !== o ? e.addEventListener(t, n, {
          passive: o
        }) : e.addEventListener(t, n, !1)
      }
      function Wr(e, t, n, r, o) {
        var i = r;
        if (0 == (1 & t) && 0 == (2 & t) && null !== r) e: for (; ; ) {
          if (null=== r) return;
          var a = r.tag;
          if (3=== a || 4=== a) {
            var l = r.stateNode.containerInfo;
            if (l=== o || 8=== l.nodeType && l.parentNode=== o) break;
            if (4=== a) for (a = r.return; null !== a; ) {
              var u = a.tag;
              if ((3=== u || 4=== u) && ((u = a.stateNode.containerInfo) === o || 8=== u.nodeType && u.parentNode=== o)) return;
              a = a.return
            }
            for (; null !== l; ) {
              if (null=== (a = bo(l))) return;
              if (5=== (u = a.tag) || 6=== u) {
                r = i = a;
                continue e
              }
              l = l.parentNode
            }
          }
          r = r.return
        }
        Ne((function () {
          var r = i,
          o = xe(n),
          a = [
          ];
          e: {
            var l = Tr.get(e);
            if (void 0 !== l) {
              var u = cn,
              s = e;
              switch (e) {
                case "keypress":
                  if (0=== tn(n)) break e;
                case "keydown":
                case "keyup":
                  u = Pn;
                  break;
                case "focusin":
                  s = "focus",
                  u = mn;
                  break;
                case "focusout":
                  s = "blur",
                  u = mn;
                  break;
                case "beforeblur":
                case "afterblur":
                  u = mn;
                  break;
                case "click":
                  if (2=== n.button) break e;
                case "auxclick":
                case "dblclick":
                case "mousedown":
                case "mousemove":
                case "mouseup":
                case "mouseout":
                case "mouseover":
                case "contextmenu":
                  u = hn;
                  break;
                case "drag":
                case "dragend":
                case "dragenter":
                case "dragexit":
                case "dragleave":
                case "dragover":
                case "dragstart":
                case "drop":
                  u = gn;
                  break;
                case "touchcancel":
                case "touchend":
                case "touchmove":
                case "touchstart":
                  u = On;
                  break;
                case Er:
                case Pr:
                case jr:
                  u = vn;
                  break;
                case Or:
                  u = Tn;
                  break;
                case "scroll":
                  u = pn;
                  break;
                case "wheel":
                  u = Mn;
                  break;
                case "copy":
                case "cut":
                case "paste":
                  u = bn;
                  break;
                case "gotpointercapture":
                case "lostpointercapture":
                case "pointercancel":
                case "pointerdown":
                case "pointermove":
                case "pointerout":
                case "pointerover":
                case "pointerup":
                  u = jn
              }
              var c = 0 != (4 & t),
              f = !c && "scroll"=== e,
              p = c ? null !== l ? l + "Capture" : null : l;
              c = [
              ];
              for (var d, h = r; null !== h; ) {
                var g = (d = h).stateNode;
                if (5=== d.tag && null !== g && (d = g, null !== p && (null != (g = Me(h, p)) && c.push(qr(h, g, d)))), f) break;
                h = h.return
              }
              0 < c.length && (l = new u(l, s, null, n, o), a.push({
                event: l,
                listeners: c
              }))
            }
          }
          if (0 == (7 & t)) {
            if (u = "mouseout"=== e || "pointerout"=== e, (!(l = "mouseover"=== e || "pointerover"=== e) || n=== we || !(s = n.relatedTarget || n.fromElement) || !bo(s) && !s[go]) && (u || l) && (l = o.window=== o ? o : (l = o.ownerDocument) ? l.defaultView || l.parentWindow : window, u ? (u = r, null !== (s = (s = n.relatedTarget || n.toElement) ? bo(s) : null) && (s !== (f = He(s)) || 5 !== s.tag && 6 !== s.tag) && (s = null)) : (u = null, s = r), u !== s)) {
              if (c = hn, g = "onMouseLeave", p = "onMouseEnter", h = "mouse", "pointerout" !== e && "pointerover" !== e || (c = jn, g = "onPointerLeave", p = "onPointerEnter", h = "pointer"), f = null == u ? l : xo(u), d = null == s ? l : xo(s), (l = new c(g, h + "leave", u, n, o)).target = f, l.relatedTarget = d, g = null, bo(o) === r && ((c = new c(p, h + "enter", s, n, o)).target = d, c.relatedTarget = f, g = c), f = g, u && s) e: {
                for (p = s, h = 0, d = c = u; d; d = Qr(d)) h++;
                for (d = 0, g = p; g; g = Qr(g)) d++;
                for (; 0 < h - d; ) c = Qr(c),
                h--;
                for (; 0 < d - h; ) p = Qr(p),
                d--;
                for (; h--; ) {
                  if (c=== p || null !== p && c=== p.alternate) break e;
                  c = Qr(c),
                  p = Qr(p)
                }
                c = null
              } else c = null;
              null !== u && Gr(a, l, u, c, !1),
              null !== s && null !== f && Gr(a, f, s, c, !0)
            }
            if ("select"=== (u = (l = r ? xo(r) : window).nodeName && l.nodeName.toLowerCase()) || "input"=== u && "file"=== l.type) var m = Xn;
             else if (Wn(l)) if (Yn) m = ar;
             else {
              m = or;
              var v = rr
            } else (u = l.nodeName) && "input"=== u.toLowerCase() && ("checkbox"=== l.type || "radio"=== l.type) && (m = ir);
            switch (m && (m = m(e, r)) ? qn(a, m, n, o) : (v && v(e, l, r), "focusout"=== e && (v = l._wrapperState) && v.controlled && "number"=== l.type && ee(l, "number", l.value)), v = r ? xo(r) : window, e) {
              case "focusin":
                (Wn(v) || "true"=== v.contentEditable) && (mr = v, vr = r, yr = null);
                break;
              case "focusout":
                yr = vr = mr = null;
                break;
              case "mousedown":
                br = !0;
                break;
              case "contextmenu":
              case "mouseup":
              case "dragend":
                br = !1,
                wr(a, n, o);
                break;
              case "selectionchange":
                if (gr) break;
              case "keydown":
              case "keyup":
                wr(a, n, o)
            }
            var y;
            if (Rn) e: {
              switch (e) {
                case "compositionstart":
                  var b = "onCompositionStart";
                  break e;
                case "compositionend":
                  b = "onCompositionEnd";
                  break e;
                case "compositionupdate":
                  b = "onCompositionUpdate";
                  break e
              }
              b = void 0
            } else Hn ? Bn(e, n) && (b = "onCompositionEnd") : "keydown"=== e && 229=== n.keyCode && (b = "onCompositionStart");
            b && (In && "ko" !== n.locale && (Hn || "onCompositionStart" !== b ? "onCompositionEnd"=== b && Hn && (y = en()) : (Jt = "value"in (Yt = o) ? Yt.value : Yt.textContent, Hn = !0)), 0 < (v = $r(r, b)).length && (b = new wn(b, e, null, n, o), a.push({
              event: b,
              listeners: v
            }), y ? b.data = y : null !== (y = Un(n)) && (b.data = y))),
            (y = Ln ? function (e, t) {
              switch (e) {
                case "compositionend":
                  return Un(t);
                case "keypress":
                  return 32 !== t.which ? null : (An = !0, zn);
                case "textInput":
                  return (e = t.data) === zn && An ? null : e;
                default:
                  return null
              }
            }(e, n) : function (e, t) {
              if (Hn) return "compositionend"=== e || !Rn && Bn(e, t) ? (e = en(), Zt = Jt = Yt = null, Hn = !1, e) : null;
              switch (e) {
                case "paste":
                default:
                  return null;
                case "keypress":
                  if (!(t.ctrlKey || t.altKey || t.metaKey) || t.ctrlKey && t.altKey) {
                    if (t.char && 1 < t.char.length) return t.char;
                    if (t.which) return String.fromCharCode(t.which)
                  }
                  return null;
                case "compositionend":
                  return In && "ko" !== t.locale ? null : t.data
              }
            }(e, n)) && (0 < (r = $r(r, "onBeforeInput")).length && (o = new wn("onBeforeInput", "beforeinput", null, n, o), a.push({
              event: o,
              listeners: r
            }), o.data = y))
          }
          zr(a, t)
        }))
      }
      function qr(e, t, n) {
        return {
          instance: e,
          listener: t,
          currentTarget: n
        }
      }
      function $r(e, t) {
        for (var n = t + "Capture", r = [
        ]; null !== e; ) {
          var o = e,
          i = o.stateNode;
          5=== o.tag && null !== i && (o = i, null != (i = Me(e, n)) && r.unshift(qr(e, i, o)), null != (i = Me(e, t)) && r.push(qr(e, i, o))),
          e = e.return
        }
        return r
      }
      function Qr(e) {
        if (null=== e) return null;
        do {
          e = e.return
        } while (e && 5 !== e.tag);
        return e || null
      }
      function Gr(e, t, n, r, o) {
        for (var i = t._reactName, a = [
        ]; null !== n && n !== r; ) {
          var l = n,
          u = l.alternate,
          s = l.stateNode;
          if (null !== u && u=== r) break;
          5=== l.tag && null !== s && (l = s, o ? null != (u = Me(n, i)) && a.unshift(qr(n, u, l)) : o || null != (u = Me(n, i)) && a.push(qr(n, u, l))),
          n = n.return
        }
        0 !== a.length && e.push({
          event: t,
          listeners: a
        })
      }
      var Kr = /\r\n?/g,
      Xr = /\u0000|\uFFFD/g;
      function Yr(e) {
        return ("string" == typeof e ? e : "" + e).replace(Kr, "\n").replace(Xr, "")
      }
      function Jr(e, t, n) {
        if (t = Yr(t), Yr(e) !== t && n) throw Error(i(425))
      }
      function Zr() {
      }
      var eo = null,
      to = null;
      function no(e, t) {
        return "textarea"=== e || "noscript"=== e || "string" == typeof t.children || "number" == typeof t.children || "object" == typeof t.dangerouslySetInnerHTML && null !== t.dangerouslySetInnerHTML && null != t.dangerouslySetInnerHTML.__html
      }
      var ro = "function" == typeof setTimeout ? setTimeout : void 0,
      oo = "function" == typeof clearTimeout ? clearTimeout : void 0,
      io = "function" == typeof Promise ? Promise : void 0,
      ao = "function" == typeof queueMicrotask ? queueMicrotask : void 0 !== io ? function (e) {
        return io.resolve(null).then(e).catch (lo)
      }
       : ro;
      function lo(e) {
        setTimeout((function () {
          throw e
        }))
      }
      function uo(e, t) {
        var n = t,
        r = 0;
        do {
          var o = n.nextSibling;
          if (e.removeChild(n), o && 8=== o.nodeType) if ("/$"=== (n = o.data)) {
            if (0=== r) return e.removeChild(o),
            void Ht(t);
            r--
          } else "$" !== n && "$?" !== n && "$!" !== n || r++;
          n = o
        } while (n);
        Ht(t)
      }
      function so(e) {
        for (; null != e; e = e.nextSibling) {
          var t = e.nodeType;
          if (1=== t || 3=== t) break;
          if (8=== t) {
            if ("$"=== (t = e.data) || "$!"=== t || "$?"=== t) break;
            if ("/$"=== t) return null
          }
        }
        return e
      }
      function co(e) {
        e = e.previousSibling;
        for (var t = 0; e; ) {
          if (8=== e.nodeType) {
            var n = e.data;
            if ("$"=== n || "$!"=== n || "$?"=== n) {
              if (0=== t) return e;
              t--
            } else "/$"=== n && t++
          }
          e = e.previousSibling
        }
        return null
      }
      var fo = Math.random().toString(36).slice(2),
      po = "__reactFiber$" + fo,
      ho = "__reactProps$" + fo,
      go = "__reactContainer$" + fo,
      mo = "__reactEvents$" + fo,
      vo = "__reactListeners$" + fo,
      yo = "__reactHandles$" + fo;
      function bo(e) {
        var t = e[po];
        if (t) return t;
        for (var n = e.parentNode; n; ) {
          if (t = n[go] || n[po]) {
            if (n = t.alternate, null !== t.child || null !== n && null !== n.child) for (e = co(e); null !== e; ) {
              if (n = e[po]) return n;
              e = co(e)
            }
            return t
          }
          n = (e = n).parentNode
        }
        return null
      }
      function wo(e) {
        return !(e = e[po] || e[go]) || 5 !== e.tag && 6 !== e.tag && 13 !== e.tag && 3 !== e.tag ? null : e
      }
      function xo(e) {
        if (5=== e.tag || 6=== e.tag) return e.stateNode;
        throw Error(i(33))
      }
      function _o(e) {
        return e[ho] || null
      }
      var ko = [
      ],
      So = - 1;
      function Co(e) {
        return {
          current: e
        }
      }
      function Eo(e) {
        0 > So || (e.current = ko[So], ko[So] = null, So--)
      }
      function Po(e, t) {
        So++,
        ko[So] = e.current,
        e.current = t
      }
      var jo = {
      },
      Oo = Co(jo),
      To = Co(!1),
      No = jo;
      function Mo(e, t) {
        var n = e.type.contextTypes;
        if (!n) return jo;
        var r = e.stateNode;
        if (r && r.__reactInternalMemoizedUnmaskedChildContext=== t) return r.__reactInternalMemoizedMaskedChildContext;
        var o,
        i = {
        };
        for (o in n) i[o] = t[o];
        return r && ((e = e.stateNode).__reactInternalMemoizedUnmaskedChildContext = t, e.__reactInternalMemoizedMaskedChildContext = i),
        i
      }
      function Fo(e) {
        return null != (e = e.childContextTypes)
      }
      function Ro() {
        Eo(To),
        Eo(Oo)
      }
      function Do(e, t, n) {
        if (Oo.current !== jo) throw Error(i(168));
        Po(Oo, t),
        Po(To, n)
      }
      function Lo(e, t, n) {
        var r = e.stateNode;
        if (t = t.childContextTypes, "function" != typeof r.getChildContext) return n;
        for (var o in r = r.getChildContext()) if (!(o in t)) throw Error(i(108, V(e) || "Unknown", o));
        return I({
        }, n, r)
      }
      function Io(e) {
        return e = (e = e.stateNode) && e.__reactInternalMemoizedMergedChildContext || jo,
        No = Oo.current,
        Po(Oo, e),
        Po(To, To.current),
        !0
      }
      function zo(e, t, n) {
        var r = e.stateNode;
        if (!r) throw Error(i(169));
        n ? (e = Lo(e, t, No), r.__reactInternalMemoizedMergedChildContext = e, Eo(To), Eo(Oo), Po(Oo, e)) : Eo(To),
        Po(To, n)
      }
      var Ao = null,
      Bo = !1,
      Uo = !1;
      function Ho(e) {
        null=== Ao ? Ao = [
          e
        ] : Ao.push(e)
      }
      function Vo() {
        if (!Uo && null !== Ao) {
          Uo = !0;
          var e = 0,
          t = bt;
          try {
            var n = Ao;
            for (bt = 1; e < n.length; e++) {
              var r = n[e];
              do {
                r = r(!0)
              } while (null !== r)
            }
            Ao = null,
            Bo = !1
          } catch (t) {
            throw null !== Ao && (Ao = Ao.slice(e + 1)),
            Qe(Ze, Vo),
            t
          } finally {
            bt = t,
            Uo = !1
          }
        }
        return null
      }
      var Wo = [
      ],
      qo = 0,
      $o = null,
      Qo = 0,
      Go = [
      ],
      Ko = 0,
      Xo = null,
      Yo = 1,
      Jo = "";
      function Zo(e, t) {
        Wo[qo++] = Qo,
        Wo[qo++] = $o,
        $o = e,
        Qo = t
      }
      function ei(e, t, n) {
        Go[Ko++] = Yo,
        Go[Ko++] = Jo,
        Go[Ko++] = Xo,
        Xo = e;
        var r = Yo;
        e = Jo;
        var o = 32 - at(r) - 1;
        r &= ~(1 << o),
        n += 1;
        var i = 32 - at(t) + o;
        if (30 < i) {
          var a = o - o % 5;
          i = (r & (1 << a) - 1).toString(32),
          r >>= a,
          o -= a,
          Yo = 1 << 32 - at(t) + o | n << o | r,
          Jo = i + e
        } else Yo = 1 << i | n << o | r,
        Jo = e
      }
      function ti(e) {
        null !== e.return && (Zo(e, 1), ei(e, 1, 0))
      }
      function ni(e) {
        for (; e=== $o; ) $o = Wo[--qo],
        Wo[qo] = null,
        Qo = Wo[--qo],
        Wo[qo] = null;
        for (; e=== Xo; ) Xo = Go[--Ko],
        Go[Ko] = null,
        Jo = Go[--Ko],
        Go[Ko] = null,
        Yo = Go[--Ko],
        Go[Ko] = null
      }
      var ri = null,
      oi = null,
      ii = !1,
      ai = null;
      function li(e, t) {
        var n = Ns(5, null, null, 0);
        n.elementType = "DELETED",
        n.stateNode = t,
        n.return = e,
        null=== (t = e.deletions) ? (e.deletions = [
          n
        ], e.flags |= 16) : t.push(n)
      }
      function ui(e, t) {
        switch (e.tag) {
          case 5:
            var n = e.type;
            return null !== (t = 1 !== t.nodeType || n.toLowerCase() !== t.nodeName.toLowerCase() ? null : t) && (e.stateNode = t, ri = e, oi = so(t.firstChild), !0);
          case 6:
            return null !== (t = ""=== e.pendingProps || 3 !== t.nodeType ? null : t) && (e.stateNode = t, ri = e, oi = null, !0);
          case 13:
            return null !== (t = 8 !== t.nodeType ? null : t) && (n = null !== Xo ? {
              id: Yo,
              overflow: Jo
            }
             : null, e.memoizedState = {
              dehydrated: t,
              treeContext: n,
              retryLane: 1073741824
            }, (n = Ns(18, null, null, 0)).stateNode = t, n.return = e, e.child = n, ri = e, oi = null, !0);
          default:
            return !1
        }
      }
      function si(e) {
        return 0 != (1 & e.mode) && 0 == (128 & e.flags)
      }
      function ci(e) {
        if (ii) {
          var t = oi;
          if (t) {
            var n = t;
            if (!ui(e, t)) {
              if (si(e)) throw Error(i(418));
              t = so(n.nextSibling);
              var r = ri;
              t && ui(e, t) ? li(r, n) : (e.flags = - 4097 & e.flags | 2, ii = !1, ri = e)
            }
          } else {
            if (si(e)) throw Error(i(418));
            e.flags = - 4097 & e.flags | 2,
            ii = !1,
            ri = e
          }
        }
      }
      function fi(e) {
        for (e = e.return; null !== e && 5 !== e.tag && 3 !== e.tag && 13 !== e.tag; ) e = e.return;
        ri = e
      }
      function pi(e) {
        if (e !== ri) return !1;
        if (!ii) return fi(e),
        ii = !0,
        !1;
        var t;
        if ((t = 3 !== e.tag) && !(t = 5 !== e.tag) && (t = "head" !== (t = e.type) && "body" !== t && !no(e.type, e.memoizedProps)), t && (t = oi)) {
          if (si(e)) throw di(),
          Error(i(418));
          for (; t; ) li(e, t),
          t = so(t.nextSibling)
        }
        if (fi(e), 13=== e.tag) {
          if (!(e = null !== (e = e.memoizedState) ? e.dehydrated : null)) throw Error(i(317));
          e: {
            for (e = e.nextSibling, t = 0; e; ) {
              if (8=== e.nodeType) {
                var n = e.data;
                if ("/$"=== n) {
                  if (0=== t) {
                    oi = so(e.nextSibling);
                    break e
                  }
                  t--
                } else "$" !== n && "$!" !== n && "$?" !== n || t++
              }
              e = e.nextSibling
            }
            oi = null
          }
        } else oi = ri ? so(e.stateNode.nextSibling) : null;
        return !0
      }
      function di() {
        for (var e = oi; e; ) e = so(e.nextSibling)
      }
      function hi() {
        oi = ri = null,
        ii = !1
      }
      function gi(e) {
        null=== ai ? ai = [
          e
        ] : ai.push(e)
      }
      var mi = w.ReactCurrentBatchConfig;
      function vi(e, t) {
        if (e && e.defaultProps) {
          for (var n in t = I({
          }, t), e = e.defaultProps) void 0=== t[n] && (t[n] = e[n]);
          return t
        }
        return t
      }
      var yi = Co(null),
      bi = null,
      wi = null,
      xi = null;
      function _i() {
        xi = wi = bi = null
      }
      function ki(e) {
        var t = yi.current;
        Eo(yi),
        e._currentValue = t
      }
      function Si(e, t, n) {
        for (; null !== e; ) {
          var r = e.alternate;
          if ((e.childLanes & t) !== t ? (e.childLanes |= t, null !== r && (r.childLanes |= t)) : null !== r && (r.childLanes & t) !== t && (r.childLanes |= t), e=== n) break;
          e = e.return
        }
      }
      function Ci(e, t) {
        bi = e,
        xi = wi = null,
        null !== (e = e.dependencies) && null !== e.firstContext && (0 != (e.lanes & t) && (wl = !0), e.firstContext = null)
      }
      function Ei(e) {
        var t = e._currentValue;
        if (xi !== e) if (e = {
          context: e,
          memoizedValue: t,
          next: null
        }, null=== wi) {
          if (null=== bi) throw Error(i(308));
          wi = e,
          bi.dependencies = {
            lanes: 0,
            firstContext: e
          }
        } else wi = wi.next = e;
        return t
      }
      var Pi = null;
      function ji(e) {
        null=== Pi ? Pi = [
          e
        ] : Pi.push(e)
      }
      function Oi(e, t, n, r) {
        var o = t.interleaved;
        return null=== o ? (n.next = n, ji(t)) : (n.next = o.next, o.next = n),
        t.interleaved = n,
        Ti(e, r)
      }
      function Ti(e, t) {
        e.lanes |= t;
        var n = e.alternate;
        for (null !== n && (n.lanes |= t), n = e, e = e.return; null !== e; ) e.childLanes |= t,
        null !== (n = e.alternate) && (n.childLanes |= t),
        n = e,
        e = e.return;
        return 3=== n.tag ? n.stateNode : null
      }
      var Ni = !1;
      function Mi(e) {
        e.updateQueue = {
          baseState: e.memoizedState,
          firstBaseUpdate: null,
          lastBaseUpdate: null,
          shared: {
            pending: null,
            interleaved: null,
            lanes: 0
          },
          effects: null
        }
      }
      function Fi(e, t) {
        e = e.updateQueue,
        t.updateQueue=== e && (t.updateQueue = {
          baseState: e.baseState,
          firstBaseUpdate: e.firstBaseUpdate,
          lastBaseUpdate: e.lastBaseUpdate,
          shared: e.shared,
          effects: e.effects
        })
      }
      function Ri(e, t) {
        return {
          eventTime: e,
          lane: t,
          tag: 0,
          payload: null,
          callback: null,
          next: null
        }
      }
      function Di(e, t, n) {
        var r = e.updateQueue;
        if (null=== r) return null;
        if (r = r.shared, 0 != (2 & ju)) {
          var o = r.pending;
          return null=== o ? t.next = t : (t.next = o.next, o.next = t),
          r.pending = t,
          Ti(e, n)
        }
        return null=== (o = r.interleaved) ? (t.next = t, ji(r)) : (t.next = o.next, o.next = t),
        r.interleaved = t,
        Ti(e, n)
      }
      function Li(e, t, n) {
        if (null !== (t = t.updateQueue) && (t = t.shared, 0 != (4194240 & n))) {
          var r = t.lanes;
          n |= r &= e.pendingLanes,
          t.lanes = n,
          yt(e, n)
        }
      }
      function Ii(e, t) {
        var n = e.updateQueue,
        r = e.alternate;
        if (null !== r && n=== (r = r.updateQueue)) {
          var o = null,
          i = null;
          if (null !== (n = n.firstBaseUpdate)) {
            do {
              var a = {
                eventTime: n.eventTime,
                lane: n.lane,
                tag: n.tag,
                payload: n.payload,
                callback: n.callback,
                next: null
              };
              null=== i ? o = i = a : i = i.next = a,
              n = n.next
            } while (null !== n);
            null=== i ? o = i = t : i = i.next = t
          } else o = i = t;
          return n = {
            baseState: r.baseState,
            firstBaseUpdate: o,
            lastBaseUpdate: i,
            shared: r.shared,
            effects: r.effects
          },
          void (e.updateQueue = n)
        }
        null=== (e = n.lastBaseUpdate) ? n.firstBaseUpdate = t : e.next = t,
        n.lastBaseUpdate = t
      }
      function zi(e, t, n, r) {
        var o = e.updateQueue;
        Ni = !1;
        var i = o.firstBaseUpdate,
        a = o.lastBaseUpdate,
        l = o.shared.pending;
        if (null !== l) {
          o.shared.pending = null;
          var u = l,
          s = u.next;
          u.next = null,
          null=== a ? i = s : a.next = s,
          a = u;
          var c = e.alternate;
          null !== c && ((l = (c = c.updateQueue).lastBaseUpdate) !== a && (null=== l ? c.firstBaseUpdate = s : l.next = s, c.lastBaseUpdate = u))
        }
        if (null !== i) {
          var f = o.baseState;
          for (a = 0, c = s = u = null, l = i; ; ) {
            var p = l.lane,
            d = l.eventTime;
            if ((r & p) === p) {
              null !== c && (c = c.next = {
                eventTime: d,
                lane: 0,
                tag: l.tag,
                payload: l.payload,
                callback: l.callback,
                next: null
              });
              e: {
                var h = e,
                g = l;
                switch (p = t, d = n, g.tag) {
                  case 1:
                    if ("function" == typeof (h = g.payload)) {
                      f = h.call(d, f, p);
                      break e
                    }
                    f = h;
                    break e;
                  case 3:
                    h.flags = - 65537 & h.flags | 128;
                  case 0:
                    if (null == (p = "function" == typeof (h = g.payload) ? h.call(d, f, p) : h)) break e;
                    f = I({
                    }, f, p);
                    break e;
                  case 2:
                    Ni = !0
                }
              }
              null !== l.callback && 0 !== l.lane && (e.flags |= 64, null=== (p = o.effects) ? o.effects = [
                l
              ] : p.push(l))
            } else d = {
              eventTime: d,
              lane: p,
              tag: l.tag,
              payload: l.payload,
              callback: l.callback,
              next: null
            },
            null=== c ? (s = c = d, u = f) : c = c.next = d,
            a |= p;
            if (null=== (l = l.next)) {
              if (null=== (l = o.shared.pending)) break;
              l = (p = l).next,
              p.next = null,
              o.lastBaseUpdate = p,
              o.shared.pending = null
            }
          }
          if (null=== c && (u = f), o.baseState = u, o.firstBaseUpdate = s, o.lastBaseUpdate = c, null !== (t = o.shared.interleaved)) {
            o = t;
            do {
              a |= o.lane,
              o = o.next
            } while (o !== t)
          } else null=== i && (o.shared.lanes = 0);
          Lu |= a,
          e.lanes = a,
          e.memoizedState = f
        }
      }
      function Ai(e, t, n) {
        if (e = t.effects, t.effects = null, null !== e) for (t = 0; t < e.length; t++) {
          var r = e[t],
          o = r.callback;
          if (null !== o) {
            if (r.callback = null, r = n, "function" != typeof o) throw Error(i(191, o));
            o.call(r)
          }
        }
      }
      var Bi = (new r.Component).refs;
      function Ui(e, t, n, r) {
        n = null == (n = n(r, t = e.memoizedState)) ? t : I({
        }, t, n),
        e.memoizedState = n,
        0=== e.lanes && (e.updateQueue.baseState = n)
      }
      var Hi = {
        isMounted: function (e) {
          return !!(e = e._reactInternals) && He(e) === e
        },
        enqueueSetState: function (e, t, n) {
          e = e._reactInternals;
          var r = es(),
          o = ts(e),
          i = Ri(r, o);
          i.payload = t,
          null != n && (i.callback = n),
          null !== (t = Di(e, i, o)) && (ns(t, e, o, r), Li(t, e, o))
        },
        enqueueReplaceState: function (e, t, n) {
          e = e._reactInternals;
          var r = es(),
          o = ts(e),
          i = Ri(r, o);
          i.tag = 1,
          i.payload = t,
          null != n && (i.callback = n),
          null !== (t = Di(e, i, o)) && (ns(t, e, o, r), Li(t, e, o))
        },
        enqueueForceUpdate: function (e, t) {
          e = e._reactInternals;
          var n = es(),
          r = ts(e),
          o = Ri(n, r);
          o.tag = 2,
          null != t && (o.callback = t),
          null !== (t = Di(e, o, r)) && (ns(t, e, r, n), Li(t, e, r))
        }
      };
      function Vi(e, t, n, r, o, i, a) {
        return "function" == typeof (e = e.stateNode).shouldComponentUpdate ? e.shouldComponentUpdate(r, i, a) : !t.prototype || !t.prototype.isPureReactComponent || (!ur(n, r) || !ur(o, i))
      }
      function Wi(e, t, n) {
        var r = !1,
        o = jo,
        i = t.contextType;
        return "object" == typeof i && null !== i ? i = Ei(i) : (o = Fo(t) ? No : Oo.current, i = (r = null != (r = t.contextTypes)) ? Mo(e, o) : jo),
        t = new t(n, i),
        e.memoizedState = null !== t.state && void 0 !== t.state ? t.state : null,
        t.updater = Hi,
        e.stateNode = t,
        t._reactInternals = e,
        r && ((e = e.stateNode).__reactInternalMemoizedUnmaskedChildContext = o, e.__reactInternalMemoizedMaskedChildContext = i),
        t
      }
      function qi(e, t, n, r) {
        e = t.state,
        "function" == typeof t.componentWillReceiveProps && t.componentWillReceiveProps(n, r),
        "function" == typeof t.UNSAFE_componentWillReceiveProps && t.UNSAFE_componentWillReceiveProps(n, r),
        t.state !== e && Hi.enqueueReplaceState(t, t.state, null)
      }
      function $i(e, t, n, r) {
        var o = e.stateNode;
        o.props = n,
        o.state = e.memoizedState,
        o.refs = Bi,
        Mi(e);
        var i = t.contextType;
        "object" == typeof i && null !== i ? o.context = Ei(i) : (i = Fo(t) ? No : Oo.current, o.context = Mo(e, i)),
        o.state = e.memoizedState,
        "function" == typeof (i = t.getDerivedStateFromProps) && (Ui(e, t, i, n), o.state = e.memoizedState),
        "function" == typeof t.getDerivedStateFromProps || "function" == typeof o.getSnapshotBeforeUpdate || "function" != typeof o.UNSAFE_componentWillMount && "function" != typeof o.componentWillMount || (t = o.state, "function" == typeof o.componentWillMount && o.componentWillMount(), "function" == typeof o.UNSAFE_componentWillMount && o.UNSAFE_componentWillMount(), t !== o.state && Hi.enqueueReplaceState(o, o.state, null), zi(e, n, o, r), o.state = e.memoizedState),
        "function" == typeof o.componentDidMount && (e.flags |= 4194308)
      }
      function Qi(e, t, n) {
        if (null !== (e = n.ref) && "function" != typeof e && "object" != typeof e) {
          if (n._owner) {
            if (n = n._owner) {
              if (1 !== n.tag) throw Error(i(309));
              var r = n.stateNode
            }
            if (!r) throw Error(i(147, e));
            var o = r,
            a = "" + e;
            return null !== t && null !== t.ref && "function" == typeof t.ref && t.ref._stringRef=== a ? t.ref : (t = function (e) {
              var t = o.refs;
              t=== Bi && (t = o.refs = {
              }),
              null=== e ? delete t[a] : t[a] = e
            }, t._stringRef = a, t)
          }
          if ("string" != typeof e) throw Error(i(284));
          if (!n._owner) throw Error(i(290, e))
        }
        return e
      }
      function Gi(e, t) {
        throw e = Object.prototype.toString.call(t),
        Error(i(31, "[object Object]"=== e ? "object with keys {" + Object.keys(t).join(", ") + "}" : e))
      }
      function Ki(e) {
        return (0, e._init) (e._payload)
      }
      function Xi(e) {
        function t(t, n) {
          if (e) {
            var r = t.deletions;
            null=== r ? (t.deletions = [
              n
            ], t.flags |= 16) : r.push(n)
          }
        }
        function n(n, r) {
          if (!e) return null;
          for (; null !== r; ) t(n, r),
          r = r.sibling;
          return null
        }
        function r(e, t) {
          for (e = new Map; null !== t; ) null !== t.key ? e.set(t.key, t) : e.set(t.index, t),
          t = t.sibling;
          return e
        }
        function o(e, t) {
          return (e = Fs(e, t)).index = 0,
          e.sibling = null,
          e
        }
        function a(t, n, r) {
          return t.index = r,
          e ? null !== (r = t.alternate) ? (r = r.index) < n ? (t.flags |= 2, n) : r : (t.flags |= 2, n) : (t.flags |= 1048576, n)
        }
        function l(t) {
          return e && null=== t.alternate && (t.flags |= 2),
          t
        }
        function u(e, t, n, r) {
          return null=== t || 6 !== t.tag ? ((t = Is(n, e.mode, r)).return = e, t) : ((t = o(t, n)).return = e, t)
        }
        function s(e, t, n, r) {
          var i = n.type;
          return i=== k ? f(e, t, n.props.children, r, n.key) : null !== t && (t.elementType=== i || "object" == typeof i && null !== i && i.$$typeof=== M && Ki(i) === t.type) ? ((r = o(t, n.props)).ref = Qi(e, t, n), r.return = e, r) : ((r = Rs(n.type, n.key, n.props, null, e.mode, r)).ref = Qi(e, t, n), r.return = e, r)
        }
        function c(e, t, n, r) {
          return null=== t || 4 !== t.tag || t.stateNode.containerInfo !== n.containerInfo || t.stateNode.implementation !== n.implementation ? ((t = zs(n, e.mode, r)).return = e, t) : ((t = o(t, n.children || [
          ])).return = e, t)
        }
        function f(e, t, n, r, i) {
          return null=== t || 7 !== t.tag ? ((t = Ds(n, e.mode, r, i)).return = e, t) : ((t = o(t, n)).return = e, t)
        }
        function p(e, t, n) {
          if ("string" == typeof t && "" !== t || "number" == typeof t) return (t = Is("" + t, e.mode, n)).return = e,
          t;
          if ("object" == typeof t && null !== t) {
            switch (t.$$typeof) {
              case x:
                return (n = Rs(t.type, t.key, t.props, null, e.mode, n)).ref = Qi(e, null, t),
                n.return = e,
                n;
              case _:
                return (t = zs(t, e.mode, n)).return = e,
                t;
              case M:
                return p(e, (0, t._init) (t._payload), n)
            }
            if (te(t) || D(t)) return (t = Ds(t, e.mode, n, null)).return = e,
            t;
            Gi(e, t)
          }
          return null
        }
        function d(e, t, n, r) {
          var o = null !== t ? t.key : null;
          if ("string" == typeof n && "" !== n || "number" == typeof n) return null !== o ? null : u(e, t, "" + n, r);
          if ("object" == typeof n && null !== n) {
            switch (n.$$typeof) {
              case x:
                return n.key=== o ? s(e, t, n, r) : null;
              case _:
                return n.key=== o ? c(e, t, n, r) : null;
              case M:
                return d(e, t, (o = n._init) (n._payload), r)
            }
            if (te(n) || D(n)) return null !== o ? null : f(e, t, n, r, null);
            Gi(e, n)
          }
          return null
        }
        function h(e, t, n, r, o) {
          if ("string" == typeof r && "" !== r || "number" == typeof r) return u(t, e = e.get(n) || null, "" + r, o);
          if ("object" == typeof r && null !== r) {
            switch (r.$$typeof) {
              case x:
                return s(t, e = e.get(null=== r.key ? n : r.key) || null, r, o);
              case _:
                return c(t, e = e.get(null=== r.key ? n : r.key) || null, r, o);
              case M:
                return h(e, t, n, (0, r._init) (r._payload), o)
            }
            if (te(r) || D(r)) return f(t, e = e.get(n) || null, r, o, null);
            Gi(t, r)
          }
          return null
        }
        function g(o, i, l, u) {
          for (var s = null, c = null, f = i, g = i = 0, m = null; null !== f && g < l.length; g++) {
            f.index > g ? (m = f, f = null) : m = f.sibling;
            var v = d(o, f, l[g], u);
            if (null=== v) {
              null=== f && (f = m);
              break
            }
            e && f && null=== v.alternate && t(o, f),
            i = a(v, i, g),
            null=== c ? s = v : c.sibling = v,
            c = v,
            f = m
          }
          if (g=== l.length) return n(o, f),
          ii && Zo(o, g),
          s;
          if (null=== f) {
            for (; g < l.length; g++) null !== (f = p(o, l[g], u)) && (i = a(f, i, g), null=== c ? s = f : c.sibling = f, c = f);
            return ii && Zo(o, g),
            s
          }
          for (f = r(o, f); g < l.length; g++) null !== (m = h(f, o, g, l[g], u)) && (e && null !== m.alternate && f.delete (null=== m.key ? g : m.key), i = a(m, i, g), null=== c ? s = m : c.sibling = m, c = m);
          return e && f.forEach((function (e) {
            return t(o, e)
          })),
          ii && Zo(o, g),
          s
        }
        function m(o, l, u, s) {
          var c = D(u);
          if ("function" != typeof c) throw Error(i(150));
          if (null == (u = c.call(u))) throw Error(i(151));
          for (var f = c = null, g = l, m = l = 0, v = null, y = u.next(); null !== g && !y.done; m++, y = u.next()) {
            g.index > m ? (v = g, g = null) : v = g.sibling;
            var b = d(o, g, y.value, s);
            if (null=== b) {
              null=== g && (g = v);
              break
            }
            e && g && null=== b.alternate && t(o, g),
            l = a(b, l, m),
            null=== f ? c = b : f.sibling = b,
            f = b,
            g = v
          }
          if (y.done) return n(o, g),
          ii && Zo(o, m),
          c;
          if (null=== g) {
            for (; !y.done; m++, y = u.next()) null !== (y = p(o, y.value, s)) && (l = a(y, l, m), null=== f ? c = y : f.sibling = y, f = y);
            return ii && Zo(o, m),
            c
          }
          for (g = r(o, g); !y.done; m++, y = u.next()) null !== (y = h(g, o, m, y.value, s)) && (e && null !== y.alternate && g.delete (null=== y.key ? m : y.key), l = a(y, l, m), null=== f ? c = y : f.sibling = y, f = y);
          return e && g.forEach((function (e) {
            return t(o, e)
          })),
          ii && Zo(o, m),
          c
        }
        return function e(r, i, a, u) {
          if ("object" == typeof a && null !== a && a.type=== k && null=== a.key && (a = a.props.children), "object" == typeof a && null !== a) {
            switch (a.$$typeof) {
              case x:
                e: {
                  for (var s = a.key, c = i; null !== c; ) {
                    if (c.key=== s) {
                      if ((s = a.type) === k) {
                        if (7=== c.tag) {
                          n(r, c.sibling),
                          (i = o(c, a.props.children)).return = r,
                          r = i;
                          break e
                        }
                      } else if (c.elementType=== s || "object" == typeof s && null !== s && s.$$typeof=== M && Ki(s) === c.type) {
                        n(r, c.sibling),
                        (i = o(c, a.props)).ref = Qi(r, c, a),
                        i.return = r,
                        r = i;
                        break e
                      }
                      n(r, c);
                      break
                    }
                    t(r, c),
                    c = c.sibling
                  }
                  a.type=== k ? ((i = Ds(a.props.children, r.mode, u, a.key)).return = r, r = i) : ((u = Rs(a.type, a.key, a.props, null, r.mode, u)).ref = Qi(r, i, a), u.return = r, r = u)
                }
                return l(r);
              case _:
                e: {
                  for (c = a.key; null !== i; ) {
                    if (i.key=== c) {
                      if (4=== i.tag && i.stateNode.containerInfo=== a.containerInfo && i.stateNode.implementation=== a.implementation) {
                        n(r, i.sibling),
                        (i = o(i, a.children || [
                        ])).return = r,
                        r = i;
                        break e
                      }
                      n(r, i);
                      break
                    }
                    t(r, i),
                    i = i.sibling
                  }(i = zs(a, r.mode, u)).return = r,
                  r = i
                }
                return l(r);
              case M:
                return e(r, i, (c = a._init) (a._payload), u)
            }
            if (te(a)) return g(r, i, a, u);
            if (D(a)) return m(r, i, a, u);
            Gi(r, a)
          }
          return "string" == typeof a && "" !== a || "number" == typeof a ? (a = "" + a, null !== i && 6=== i.tag ? (n(r, i.sibling), (i = o(i, a)).return = r, r = i) : (n(r, i), (i = Is(a, r.mode, u)).return = r, r = i), l(r)) : n(r, i)
        }
      }
      var Yi = Xi(!0),
      Ji = Xi(!1),
      Zi = {
      },
      ea = Co(Zi),
      ta = Co(Zi),
      na = Co(Zi);
      function ra(e) {
        if (e=== Zi) throw Error(i(174));
        return e
      }
      function oa(e, t) {
        switch (Po(na, t), Po(ta, e), Po(ea, Zi), e = t.nodeType) {
          case 9:
          case 11:
            t = (t = t.documentElement) ? t.namespaceURI : ue(null, "");
            break;
          default:
            t = ue(t = (e = 8=== e ? t.parentNode : t).namespaceURI || null, e = e.tagName)
        }
        Eo(ea),
        Po(ea, t)
      }
      function ia() {
        Eo(ea),
        Eo(ta),
        Eo(na)
      }
      function aa(e) {
        ra(na.current);
        var t = ra(ea.current),
        n = ue(t, e.type);
        t !== n && (Po(ta, e), Po(ea, n))
      }
      function la(e) {
        ta.current=== e && (Eo(ea), Eo(ta))
      }
      var ua = Co(0);
      function sa(e) {
        for (var t = e; null !== t; ) {
          if (13=== t.tag) {
            var n = t.memoizedState;
            if (null !== n && (null=== (n = n.dehydrated) || "$?"=== n.data || "$!"=== n.data)) return t
          } else if (19=== t.tag && void 0 !== t.memoizedProps.revealOrder) {
            if (0 != (128 & t.flags)) return t
          } else if (null !== t.child) {
            t.child.return = t,
            t = t.child;
            continue
          }
          if (t=== e) break;
          for (; null=== t.sibling; ) {
            if (null=== t.return || t.return === e) return null;
            t = t.return
          }
          t.sibling.return = t.return ,
          t = t.sibling
        }
        return null
      }
      var ca = [
      ];
      function fa() {
        for (var e = 0; e < ca.length; e++) ca[e]._workInProgressVersionPrimary = null;
        ca.length = 0
      }
      var pa = w.ReactCurrentDispatcher,
      da = w.ReactCurrentBatchConfig,
      ha = 0,
      ga = null,
      ma = null,
      va = null,
      ya = !1,
      ba = !1,
      wa = 0,
      xa = 0;
      function _a() {
        throw Error(i(321))
      }
      function ka(e, t) {
        if (null=== t) return !1;
        for (var n = 0; n < t.length && n < e.length; n++) if (!lr(e[n], t[n])) return !1;
        return !0
      }
      function Sa(e, t, n, r, o, a) {
        if (ha = a, ga = t, t.memoizedState = null, t.updateQueue = null, t.lanes = 0, pa.current = null=== e || null=== e.memoizedState ? ll : ul, e = n(r, o), ba) {
          a = 0;
          do {
            if (ba = !1, wa = 0, 25 <= a) throw Error(i(301));
            a += 1,
            va = ma = null,
            t.updateQueue = null,
            pa.current = sl,
            e = n(r, o)
          } while (ba)
        }
        if (pa.current = al, t = null !== ma && null !== ma.next, ha = 0, va = ma = ga = null, ya = !1, t) throw Error(i(300));
        return e
      }
      function Ca() {
        var e = 0 !== wa;
        return wa = 0,
        e
      }
      function Ea() {
        var e = {
          memoizedState: null,
          baseState: null,
          baseQueue: null,
          queue: null,
          next: null
        };
        return null=== va ? ga.memoizedState = va = e : va = va.next = e,
        va
      }
      function Pa() {
        if (null=== ma) {
          var e = ga.alternate;
          e = null !== e ? e.memoizedState : null
        } else e = ma.next;
        var t = null=== va ? ga.memoizedState : va.next;
        if (null !== t) va = t,
        ma = e;
         else {
          if (null=== e) throw Error(i(310));
          e = {
            memoizedState: (ma = e).memoizedState,
            baseState: ma.baseState,
            baseQueue: ma.baseQueue,
            queue: ma.queue,
            next: null
          },
          null=== va ? ga.memoizedState = va = e : va = va.next = e
        }
        return va
      }
      function ja(e, t) {
        return "function" == typeof t ? t(e) : t
      }
      function Oa(e) {
        var t = Pa(),
        n = t.queue;
        if (null=== n) throw Error(i(311));
        n.lastRenderedReducer = e;
        var r = ma,
        o = r.baseQueue,
        a = n.pending;
        if (null !== a) {
          if (null !== o) {
            var l = o.next;
            o.next = a.next,
            a.next = l
          }
          r.baseQueue = o = a,
          n.pending = null
        }
        if (null !== o) {
          a = o.next,
          r = r.baseState;
          var u = l = null,
          s = null,
          c = a;
          do {
            var f = c.lane;
            if ((ha & f) === f) null !== s && (s = s.next = {
              lane: 0,
              action: c.action,
              hasEagerState: c.hasEagerState,
              eagerState: c.eagerState,
              next: null
            }),
            r = c.hasEagerState ? c.eagerState : e(r, c.action);
             else {
              var p = {
                lane: f,
                action: c.action,
                hasEagerState: c.hasEagerState,
                eagerState: c.eagerState,
                next: null
              };
              null=== s ? (u = s = p, l = r) : s = s.next = p,
              ga.lanes |= f,
              Lu |= f
            }
            c = c.next
          } while (null !== c && c !== a);
          null=== s ? l = r : s.next = u,
          lr(r, t.memoizedState) || (wl = !0),
          t.memoizedState = r,
          t.baseState = l,
          t.baseQueue = s,
          n.lastRenderedState = r
        }
        if (null !== (e = n.interleaved)) {
          o = e;
          do {
            a = o.lane,
            ga.lanes |= a,
            Lu |= a,
            o = o.next
          } while (o !== e)
        } else null=== o && (n.lanes = 0);
        return [t.memoizedState,
        n.dispatch]
      }
      function Ta(e) {
        var t = Pa(),
        n = t.queue;
        if (null=== n) throw Error(i(311));
        n.lastRenderedReducer = e;
        var r = n.dispatch,
        o = n.pending,
        a = t.memoizedState;
        if (null !== o) {
          n.pending = null;
          var l = o = o.next;
          do {
            a = e(a, l.action),
            l = l.next
          } while (l !== o);
          lr(a, t.memoizedState) || (wl = !0),
          t.memoizedState = a,
          null=== t.baseQueue && (t.baseState = a),
          n.lastRenderedState = a
        }
        return [a,
        r]
      }
      function Na() {
      }
      function Ma(e, t) {
        var n = ga,
        r = Pa(),
        o = t(),
        a = !lr(r.memoizedState, o);
        if (a && (r.memoizedState = o, wl = !0), r = r.queue, Wa(Da.bind(null, n, r, e), [
          e
        ]), r.getSnapshot !== t || a || null !== va && 1 & va.memoizedState.tag) {
          if (n.flags |= 2048, Aa(9, Ra.bind(null, n, r, o, t), void 0, null), null=== Ou) throw Error(i(349));
          0 != (30 & ha) || Fa(n, t, o)
        }
        return o
      }
      function Fa(e, t, n) {
        e.flags |= 16384,
        e = {
          getSnapshot: t,
          value: n
        },
        null=== (t = ga.updateQueue) ? (t = {
          lastEffect: null,
          stores: null
        }, ga.updateQueue = t, t.stores = [
          e
        ]) : null=== (n = t.stores) ? t.stores = [
          e
        ] : n.push(e)
      }
      function Ra(e, t, n, r) {
        t.value = n,
        t.getSnapshot = r,
        La(t) && Ia(e)
      }
      function Da(e, t, n) {
        return n((function () {
          La(t) && Ia(e)
        }))
      }
      function La(e) {
        var t = e.getSnapshot;
        e = e.value;
        try {
          var n = t();
          return !lr(e, n)
        } catch (e) {
          return !0
        }
      }
      function Ia(e) {
        var t = Ti(e, 1);
        null !== t && ns(t, e, 1, - 1)
      }
      function za(e) {
        var t = Ea();
        return "function" == typeof e && (e = e()),
        t.memoizedState = t.baseState = e,
        e = {
          pending: null,
          interleaved: null,
          lanes: 0,
          dispatch: null,
          lastRenderedReducer: ja,
          lastRenderedState: e
        },
        t.queue = e,
        e = e.dispatch = nl.bind(null, ga, e),
        [
          t.memoizedState,
          e
        ]
      }
      function Aa(e, t, n, r) {
        return e = {
          tag: e,
          create: t,
          destroy: n,
          deps: r,
          next: null
        },
        null=== (t = ga.updateQueue) ? (t = {
          lastEffect: null,
          stores: null
        }, ga.updateQueue = t, t.lastEffect = e.next = e) : null=== (n = t.lastEffect) ? t.lastEffect = e.next = e : (r = n.next, n.next = e, e.next = r, t.lastEffect = e),
        e
      }
      function Ba() {
        return Pa().memoizedState
      }
      function Ua(e, t, n, r) {
        var o = Ea();
        ga.flags |= e,
        o.memoizedState = Aa(1 | t, n, void 0, void 0=== r ? null : r)
      }
      function Ha(e, t, n, r) {
        var o = Pa();
        r = void 0=== r ? null : r;
        var i = void 0;
        if (null !== ma) {
          var a = ma.memoizedState;
          if (i = a.destroy, null !== r && ka(r, a.deps)) return void (o.memoizedState = Aa(t, n, i, r))
        }
        ga.flags |= e,
        o.memoizedState = Aa(1 | t, n, i, r)
      }
      function Va(e, t) {
        return Ua(8390656, 8, e, t)
      }
      function Wa(e, t) {
        return Ha(2048, 8, e, t)
      }
      function qa(e, t) {
        return Ha(4, 2, e, t)
      }
      function $a(e, t) {
        return Ha(4, 4, e, t)
      }
      function Qa(e, t) {
        return "function" == typeof t ? (e = e(), t(e), function () {
          t(null)
        }) : null != t ? (e = e(), t.current = e, function () {
          t.current = null
        }) : void 0
      }
      function Ga(e, t, n) {
        return n = null != n ? n.concat([e]) : null,
        Ha(4, 4, Qa.bind(null, t, e), n)
      }
      function Ka() {
      }
      function Xa(e, t) {
        var n = Pa();
        t = void 0=== t ? null : t;
        var r = n.memoizedState;
        return null !== r && null !== t && ka(t, r[1]) ? r[0] : (n.memoizedState = [
          e,
          t
        ], e)
      }
      function Ya(e, t) {
        var n = Pa();
        t = void 0=== t ? null : t;
        var r = n.memoizedState;
        return null !== r && null !== t && ka(t, r[1]) ? r[0] : (e = e(), n.memoizedState = [
          e,
          t
        ], e)
      }
      function Ja(e, t, n) {
        return 0 == (21 & ha) ? (e.baseState && (e.baseState = !1, wl = !0), e.memoizedState = n) : (lr(n, t) || (n = gt(), ga.lanes |= n, Lu |= n, e.baseState = !0), t)
      }
      function Za(e, t) {
        var n = bt;
        bt = 0 !== n && 4 > n ? n : 4,
        e(!0);
        var r = da.transition;
        da.transition = {
        };
        try {
          e(!1),
          t()
        } finally {
          bt = n,
          da.transition = r
        }
      }
      function el() {
        return Pa().memoizedState
      }
      function tl(e, t, n) {
        var r = ts(e);
        if (n = {
          lane: r,
          action: n,
          hasEagerState: !1,
          eagerState: null,
          next: null
        }, rl(e)) ol(t, n);
         else if (null !== (n = Oi(e, t, n, r))) {
          ns(n, e, r, es()),
          il(n, t, r)
        }
      }
      function nl(e, t, n) {
        var r = ts(e),
        o = {
          lane: r,
          action: n,
          hasEagerState: !1,
          eagerState: null,
          next: null
        };
        if (rl(e)) ol(t, o);
         else {
          var i = e.alternate;
          if (0=== e.lanes && (null=== i || 0=== i.lanes) && null !== (i = t.lastRenderedReducer)) try {
            var a = t.lastRenderedState,
            l = i(a, n);
            if (o.hasEagerState = !0, o.eagerState = l, lr(l, a)) {
              var u = t.interleaved;
              return null=== u ? (o.next = o, ji(t)) : (o.next = u.next, u.next = o),
              void (t.interleaved = o)
            }
          } catch (e) {
          }
          null !== (n = Oi(e, t, o, r)) && (ns(n, e, r, o = es()), il(n, t, r))
        }
      }
      function rl(e) {
        var t = e.alternate;
        return e=== ga || null !== t && t=== ga
      }
      function ol(e, t) {
        ba = ya = !0;
        var n = e.pending;
        null=== n ? t.next = t : (t.next = n.next, n.next = t),
        e.pending = t
      }
      function il(e, t, n) {
        if (0 != (4194240 & n)) {
          var r = t.lanes;
          n |= r &= e.pendingLanes,
          t.lanes = n,
          yt(e, n)
        }
      }
      var al = {
        readContext: Ei,
        useCallback: _a,
        useContext: _a,
        useEffect: _a,
        useImperativeHandle: _a,
        useInsertionEffect: _a,
        useLayoutEffect: _a,
        useMemo: _a,
        useReducer: _a,
        useRef: _a,
        useState: _a,
        useDebugValue: _a,
        useDeferredValue: _a,
        useTransition: _a,
        useMutableSource: _a,
        useSyncExternalStore: _a,
        useId: _a,
        unstable_isNewReconciler: !1
      },
      ll = {
        readContext: Ei,
        useCallback: function (e, t) {
          return Ea().memoizedState = [
            e,
            void 0=== t ? null : t
          ],
          e
        },
        useContext: Ei,
        useEffect: Va,
        useImperativeHandle: function (e, t, n) {
          return n = null != n ? n.concat([e]) : null,
          Ua(4194308, 4, Qa.bind(null, t, e), n)
        },
        useLayoutEffect: function (e, t) {
          return Ua(4194308, 4, e, t)
        },
        useInsertionEffect: function (e, t) {
          return Ua(4, 2, e, t)
        },
        useMemo: function (e, t) {
          var n = Ea();
          return t = void 0=== t ? null : t,
          e = e(),
          n.memoizedState = [
            e,
            t
          ],
          e
        },
        useReducer: function (e, t, n) {
          var r = Ea();
          return t = void 0 !== n ? n(t) : t,
          r.memoizedState = r.baseState = t,
          e = {
            pending: null,
            interleaved: null,
            lanes: 0,
            dispatch: null,
            lastRenderedReducer: e,
            lastRenderedState: t
          },
          r.queue = e,
          e = e.dispatch = tl.bind(null, ga, e),
          [
            r.memoizedState,
            e
          ]
        },
        useRef: function (e) {
          return e = {
            current: e
          },
          Ea().memoizedState = e
        },
        useState: za,
        useDebugValue: Ka,
        useDeferredValue: function (e) {
          return Ea().memoizedState = e
        },
        useTransition: function () {
          var e = za(!1),
          t = e[0];
          return e = Za.bind(null, e[1]),
          Ea().memoizedState = e,
          [
            t,
            e
          ]
        },
        useMutableSource: function () {
        },
        useSyncExternalStore: function (e, t, n) {
          var r = ga,
          o = Ea();
          if (ii) {
            if (void 0=== n) throw Error(i(407));
            n = n()
          } else {
            if (n = t(), null=== Ou) throw Error(i(349));
            0 != (30 & ha) || Fa(r, t, n)
          }
          o.memoizedState = n;
          var a = {
            value: n,
            getSnapshot: t
          };
          return o.queue = a,
          Va(Da.bind(null, r, a, e), [
            e
          ]),
          r.flags |= 2048,
          Aa(9, Ra.bind(null, r, a, n, t), void 0, null),
          n
        },
        useId: function () {
          var e = Ea(),
          t = Ou.identifierPrefix;
          if (ii) {
            var n = Jo;
            t = ":" + t + "R" + (n = (Yo & ~(1 << 32 - at(Yo) - 1)).toString(32) + n),
            0 < (n = wa++) && (t += "H" + n.toString(32)),
            t += ":"
          } else t = ":" + t + "r" + (n = xa++).toString(32) + ":";
          return e.memoizedState = t
        },
        unstable_isNewReconciler: !1
      },
      ul = {
        readContext: Ei,
        useCallback: Xa,
        useContext: Ei,
        useEffect: Wa,
        useImperativeHandle: Ga,
        useInsertionEffect: qa,
        useLayoutEffect: $a,
        useMemo: Ya,
        useReducer: Oa,
        useRef: Ba,
        useState: function () {
          return Oa(ja)
        },
        useDebugValue: Ka,
        useDeferredValue: function (e) {
          return Ja(Pa(), ma.memoizedState, e)
        },
        useTransition: function () {
          return [Oa(ja) [0],
          Pa().memoizedState]
        },
        useMutableSource: Na,
        useSyncExternalStore: Ma,
        useId: el,
        unstable_isNewReconciler: !1
      },
      sl = {
        readContext: Ei,
        useCallback: Xa,
        useContext: Ei,
        useEffect: Wa,
        useImperativeHandle: Ga,
        useInsertionEffect: qa,
        useLayoutEffect: $a,
        useMemo: Ya,
        useReducer: Ta,
        useRef: Ba,
        useState: function () {
          return Ta(ja)
        },
        useDebugValue: Ka,
        useDeferredValue: function (e) {
          var t = Pa();
          return null=== ma ? t.memoizedState = e : Ja(t, ma.memoizedState, e)
        },
        useTransition: function () {
          return [Ta(ja) [0],
          Pa().memoizedState]
        },
        useMutableSource: Na,
        useSyncExternalStore: Ma,
        useId: el,
        unstable_isNewReconciler: !1
      };
      function cl(e, t) {
        try {
          var n = "",
          r = t;
          do {
            n += U(r),
            r = r.return
          } while (r);
          var o = n
        } catch (e) {
          o = "\nError generating stack: " + e.message + "\n" + e.stack
        }
        return {
          value: e,
          source: t,
          stack: o,
          digest: null
        }
      }
      function fl(e, t, n) {
        return {
          value: e,
          source: null,
          stack: null != n ? n : null,
          digest: null != t ? t : null
        }
      }
      function pl(e, t) {
        try {
          console.error(t.value)
        } catch (e) {
          setTimeout((function () {
            throw e
          }))
        }
      }
      var dl = "function" == typeof WeakMap ? WeakMap : Map;
      function hl(e, t, n) {
        (n = Ri( - 1, n)).tag = 3,
        n.payload = {
          element: null
        };
        var r = t.value;
        return n.callback = function () {
          Wu || (Wu = !0, qu = r),
          pl(0, t)
        },
        n
      }
      function gl(e, t, n) {
        (n = Ri( - 1, n)).tag = 3;
        var r = e.type.getDerivedStateFromError;
        if ("function" == typeof r) {
          var o = t.value;
          n.payload = function () {
            return r(o)
          },
          n.callback = function () {
            pl(0, t)
          }
        }
        var i = e.stateNode;
        return null !== i && "function" == typeof i.componentDidCatch && (n.callback = function () {
          pl(0, t),
          "function" != typeof r && (null=== $u ? $u = new Set([this]) : $u.add(this));
          var e = t.stack;
          this.componentDidCatch(t.value, {
            componentStack: null !== e ? e : ""
          })
        }),
        n
      }
      function ml(e, t, n) {
        var r = e.pingCache;
        if (null=== r) {
          r = e.pingCache = new dl;
          var o = new Set;
          r.set(t, o)
        } else void 0=== (o = r.get(t)) && (o = new Set, r.set(t, o));
        o.has(n) || (o.add(n), e = Cs.bind(null, e, t, n), t.then(e, e))
      }
      function vl(e) {
        do {
          var t;
          if ((t = 13=== e.tag) && (t = null=== (t = e.memoizedState) || null !== t.dehydrated), t) return e;
          e = e.return
        } while (null !== e);
        return null
      }
      function yl(e, t, n, r, o) {
        return 0 == (1 & e.mode) ? (e=== t ? e.flags |= 65536 : (e.flags |= 128, n.flags |= 131072, n.flags &= - 52805, 1=== n.tag && (null=== n.alternate ? n.tag = 17 : ((t = Ri( - 1, 1)).tag = 2, Di(n, t, 1))), n.lanes |= 1), e) : (e.flags |= 65536, e.lanes = o, e)
      }
      var bl = w.ReactCurrentOwner,
      wl = !1;
      function xl(e, t, n, r) {
        t.child = null=== e ? Ji(t, null, n, r) : Yi(t, e.child, n, r)
      }
      function _l(e, t, n, r, o) {
        n = n.render;
        var i = t.ref;
        return Ci(t, o),
        r = Sa(e, t, n, r, i, o),
        n = Ca(),
        null=== e || wl ? (ii && n && ti(t), t.flags |= 1, xl(e, t, r, o), t.child) : (t.updateQueue = e.updateQueue, t.flags &= - 2053, e.lanes &= ~o, Wl(e, t, o))
      }
      function kl(e, t, n, r, o) {
        if (null=== e) {
          var i = n.type;
          return "function" != typeof i || Ms(i) || void 0 !== i.defaultProps || null !== n.compare || void 0 !== n.defaultProps ? ((e = Rs(n.type, null, r, t, t.mode, o)).ref = t.ref, e.return = t, t.child = e) : (t.tag = 15, t.type = i, Sl(e, t, i, r, o))
        }
        if (i = e.child, 0 == (e.lanes & o)) {
          var a = i.memoizedProps;
          if ((n = null !== (n = n.compare) ? n : ur) (a, r) && e.ref=== t.ref) return Wl(e, t, o)
        }
        return t.flags |= 1,
        (e = Fs(i, r)).ref = t.ref,
        e.return = t,
        t.child = e
      }
      function Sl(e, t, n, r, o) {
        if (null !== e) {
          var i = e.memoizedProps;
          if (ur(i, r) && e.ref=== t.ref) {
            if (wl = !1, t.pendingProps = r = i, 0 == (e.lanes & o)) return t.lanes = e.lanes,
            Wl(e, t, o);
            0 != (131072 & e.flags) && (wl = !0)
          }
        }
        return Pl(e, t, n, r, o)
      }
      function Cl(e, t, n) {
        var r = t.pendingProps,
        o = r.children,
        i = null !== e ? e.memoizedState : null;
        if ("hidden"=== r.mode) if (0 == (1 & t.mode)) t.memoizedState = {
          baseLanes: 0,
          cachePool: null,
          transitions: null
        },
        Po(Fu, Mu),
        Mu |= n;
         else {
          if (0 == (1073741824 & n)) return e = null !== i ? i.baseLanes | n : n,
          t.lanes = t.childLanes = 1073741824,
          t.memoizedState = {
            baseLanes: e,
            cachePool: null,
            transitions: null
          },
          t.updateQueue = null,
          Po(Fu, Mu),
          Mu |= e,
          null;
          t.memoizedState = {
            baseLanes: 0,
            cachePool: null,
            transitions: null
          },
          r = null !== i ? i.baseLanes : n,
          Po(Fu, Mu),
          Mu |= r
        } else null !== i ? (r = i.baseLanes | n, t.memoizedState = null) : r = n,
        Po(Fu, Mu),
        Mu |= r;
        return xl(e, t, o, n),
        t.child
      }
      function El(e, t) {
        var n = t.ref;
        (null=== e && null !== n || null !== e && e.ref !== n) && (t.flags |= 512, t.flags |= 2097152)
      }
      function Pl(e, t, n, r, o) {
        var i = Fo(n) ? No : Oo.current;
        return i = Mo(t, i),
        Ci(t, o),
        n = Sa(e, t, n, r, i, o),
        r = Ca(),
        null=== e || wl ? (ii && r && ti(t), t.flags |= 1, xl(e, t, n, o), t.child) : (t.updateQueue = e.updateQueue, t.flags &= - 2053, e.lanes &= ~o, Wl(e, t, o))
      }
      function jl(e, t, n, r, o) {
        if (Fo(n)) {
          var i = !0;
          Io(t)
        } else i = !1;
        if (Ci(t, o), null=== t.stateNode) Vl(e, t),
        Wi(t, n, r),
        $i(t, n, r, o),
        r = !0;
         else if (null=== e) {
          var a = t.stateNode,
          l = t.memoizedProps;
          a.props = l;
          var u = a.context,
          s = n.contextType;
          "object" == typeof s && null !== s ? s = Ei(s) : s = Mo(t, s = Fo(n) ? No : Oo.current);
          var c = n.getDerivedStateFromProps,
          f = "function" == typeof c || "function" == typeof a.getSnapshotBeforeUpdate;
          f || "function" != typeof a.UNSAFE_componentWillReceiveProps && "function" != typeof a.componentWillReceiveProps || (l !== r || u !== s) && qi(t, a, r, s),
          Ni = !1;
          var p = t.memoizedState;
          a.state = p,
          zi(t, r, a, o),
          u = t.memoizedState,
          l !== r || p !== u || To.current || Ni ? ("function" == typeof c && (Ui(t, n, c, r), u = t.memoizedState), (l = Ni || Vi(t, n, l, r, p, u, s)) ? (f || "function" != typeof a.UNSAFE_componentWillMount && "function" != typeof a.componentWillMount || ("function" == typeof a.componentWillMount && a.componentWillMount(), "function" == typeof a.UNSAFE_componentWillMount && a.UNSAFE_componentWillMount()), "function" == typeof a.componentDidMount && (t.flags |= 4194308)) : ("function" == typeof a.componentDidMount && (t.flags |= 4194308), t.memoizedProps = r, t.memoizedState = u), a.props = r, a.state = u, a.context = s, r = l) : ("function" == typeof a.componentDidMount && (t.flags |= 4194308), r = !1)
        } else {
          a = t.stateNode,
          Fi(e, t),
          l = t.memoizedProps,
          s = t.type=== t.elementType ? l : vi(t.type, l),
          a.props = s,
          f = t.pendingProps,
          p = a.context,
          "object" == typeof (u = n.contextType) && null !== u ? u = Ei(u) : u = Mo(t, u = Fo(n) ? No : Oo.current);
          var d = n.getDerivedStateFromProps;
          (c = "function" == typeof d || "function" == typeof a.getSnapshotBeforeUpdate) || "function" != typeof a.UNSAFE_componentWillReceiveProps && "function" != typeof a.componentWillReceiveProps || (l !== f || p !== u) && qi(t, a, r, u),
          Ni = !1,
          p = t.memoizedState,
          a.state = p,
          zi(t, r, a, o);
          var h = t.memoizedState;
          l !== f || p !== h || To.current || Ni ? ("function" == typeof d && (Ui(t, n, d, r), h = t.memoizedState), (s = Ni || Vi(t, n, s, r, p, h, u) || !1) ? (c || "function" != typeof a.UNSAFE_componentWillUpdate && "function" != typeof a.componentWillUpdate || ("function" == typeof a.componentWillUpdate && a.componentWillUpdate(r, h, u), "function" == typeof a.UNSAFE_componentWillUpdate && a.UNSAFE_componentWillUpdate(r, h, u)), "function" == typeof a.componentDidUpdate && (t.flags |= 4), "function" == typeof a.getSnapshotBeforeUpdate && (t.flags |= 1024)) : ("function" != typeof a.componentDidUpdate || l=== e.memoizedProps && p=== e.memoizedState || (t.flags |= 4), "function" != typeof a.getSnapshotBeforeUpdate || l=== e.memoizedProps && p=== e.memoizedState || (t.flags |= 1024), t.memoizedProps = r, t.memoizedState = h), a.props = r, a.state = h, a.context = u, r = s) : ("function" != typeof a.componentDidUpdate || l=== e.memoizedProps && p=== e.memoizedState || (t.flags |= 4), "function" != typeof a.getSnapshotBeforeUpdate || l=== e.memoizedProps && p=== e.memoizedState || (t.flags |= 1024), r = !1)
        }
        return Ol(e, t, n, r, i, o)
      }
      function Ol(e, t, n, r, o, i) {
        El(e, t);
        var a = 0 != (128 & t.flags);
        if (!r && !a) return o && zo(t, n, !1),
        Wl(e, t, i);
        r = t.stateNode,
        bl.current = t;
        var l = a && "function" != typeof n.getDerivedStateFromError ? null : r.render();
        return t.flags |= 1,
        null !== e && a ? (t.child = Yi(t, e.child, null, i), t.child = Yi(t, null, l, i)) : xl(e, t, l, i),
        t.memoizedState = r.state,
        o && zo(t, n, !0),
        t.child
      }
      function Tl(e) {
        var t = e.stateNode;
        t.pendingContext ? Do(0, t.pendingContext, t.pendingContext !== t.context) : t.context && Do(0, t.context, !1),
        oa(e, t.containerInfo)
      }
      function Nl(e, t, n, r, o) {
        return hi(),
        gi(o),
        t.flags |= 256,
        xl(e, t, n, r),
        t.child
      }
      var Ml,
      Fl,
      Rl,
      Dl = {
        dehydrated: null,
        treeContext: null,
        retryLane: 0
      };
      function Ll(e) {
        return {
          baseLanes: e,
          cachePool: null,
          transitions: null
        }
      }
      function Il(e, t, n) {
        var r,
        o = t.pendingProps,
        a = ua.current,
        l = !1,
        u = 0 != (128 & t.flags);
        if ((r = u) || (r = (null=== e || null !== e.memoizedState) && 0 != (2 & a)), r ? (l = !0, t.flags &= - 129) : null !== e && null=== e.memoizedState || (a |= 1), Po(ua, 1 & a), null=== e) return ci(t),
        null !== (e = t.memoizedState) && null !== (e = e.dehydrated) ? (0 == (1 & t.mode) ? t.lanes = 1 : "$!"=== e.data ? t.lanes = 8 : t.lanes = 1073741824, null) : (u = o.children, e = o.fallback, l ? (o = t.mode, l = t.child, u = {
          mode: "hidden",
          children: u
        }, 0 == (1 & o) && null !== l ? (l.childLanes = 0, l.pendingProps = u) : l = Ls(u, o, 0, null), e = Ds(e, o, n, null), l.return = t, e.return = t, l.sibling = e, t.child = l, t.child.memoizedState = Ll(n), t.memoizedState = Dl, e) : zl(t, u));
        if (null !== (a = e.memoizedState) && null !== (r = a.dehydrated)) return function (e, t, n, r, o, a, l) {
          if (n) return 256 & t.flags ? (t.flags &= - 257, Al(e, t, l, r = fl(Error(i(422))))) : null !== t.memoizedState ? (t.child = e.child, t.flags |= 128, null) : (a = r.fallback, o = t.mode, r = Ls({
            mode: "visible",
            children: r.children
          }, o, 0, null), (a = Ds(a, o, l, null)).flags |= 2, r.return = t, a.return = t, r.sibling = a, t.child = r, 0 != (1 & t.mode) && Yi(t, e.child, null, l), t.child.memoizedState = Ll(l), t.memoizedState = Dl, a);
          if (0 == (1 & t.mode)) return Al(e, t, l, null);
          if ("$!"=== o.data) {
            if (r = o.nextSibling && o.nextSibling.dataset) var u = r.dgst;
            return r = u,
            Al(e, t, l, r = fl(a = Error(i(419)), r, void 0))
          }
          if (u = 0 != (l & e.childLanes), wl || u) {
            if (null !== (r = Ou)) {
              switch (l & - l) {
                case 4:
                  o = 2;
                  break;
                case 16:
                  o = 8;
                  break;
                case 64:
                case 128:
                case 256:
                case 512:
                case 1024:
                case 2048:
                case 4096:
                case 8192:
                case 16384:
                case 32768:
                case 65536:
                case 131072:
                case 262144:
                case 524288:
                case 1048576:
                case 2097152:
                case 4194304:
                case 8388608:
                case 16777216:
                case 33554432:
                case 67108864:
                  o = 32;
                  break;
                case 536870912:
                  o = 268435456;
                  break;
                default:
                  o = 0
              }
              0 !== (o = 0 != (o & (r.suspendedLanes | l)) ? 0 : o) && o !== a.retryLane && (a.retryLane = o, Ti(e, o), ns(r, e, o, - 1))
            }
            return gs(),
            Al(e, t, l, r = fl(Error(i(421))))
          }
          return "$?"=== o.data ? (t.flags |= 128, t.child = e.child, t = Ps.bind(null, e), o._reactRetry = t, null) : (e = a.treeContext, oi = so(o.nextSibling), ri = t, ii = !0, ai = null, null !== e && (Go[Ko++] = Yo, Go[Ko++] = Jo, Go[Ko++] = Xo, Yo = e.id, Jo = e.overflow, Xo = t), (t = zl(t, r.children)).flags |= 4096, t)
        }(e, t, u, o, r, a, n);
        if (l) {
          l = o.fallback,
          u = t.mode,
          r = (a = e.child).sibling;
          var s = {
            mode: "hidden",
            children: o.children
          };
          return 0 == (1 & u) && t.child !== a ? ((o = t.child).childLanes = 0, o.pendingProps = s, t.deletions = null) : (o = Fs(a, s)).subtreeFlags = 14680064 & a.subtreeFlags,
          null !== r ? l = Fs(r, l) : (l = Ds(l, u, n, null)).flags |= 2,
          l.return = t,
          o.return = t,
          o.sibling = l,
          t.child = o,
          o = l,
          l = t.child,
          u = null=== (u = e.child.memoizedState) ? Ll(n) : {
            baseLanes: u.baseLanes | n,
            cachePool: null,
            transitions: u.transitions
          },
          l.memoizedState = u,
          l.childLanes = e.childLanes & ~n,
          t.memoizedState = Dl,
          o
        }
        return e = (l = e.child).sibling,
        o = Fs(l, {
          mode: "visible",
          children: o.children
        }),
        0 == (1 & t.mode) && (o.lanes = n),
        o.return = t,
        o.sibling = null,
        null !== e && (null=== (n = t.deletions) ? (t.deletions = [
          e
        ], t.flags |= 16) : n.push(e)),
        t.child = o,
        t.memoizedState = null,
        o
      }
      function zl(e, t) {
        return (t = Ls({
          mode: "visible",
          children: t
        }, e.mode, 0, null)).return = e,
        e.child = t
      }
      function Al(e, t, n, r) {
        return null !== r && gi(r),
        Yi(t, e.child, null, n),
        (e = zl(t, t.pendingProps.children)).flags |= 2,
        t.memoizedState = null,
        e
      }
      function Bl(e, t, n) {
        e.lanes |= t;
        var r = e.alternate;
        null !== r && (r.lanes |= t),
        Si(e.return , t, n)
      }
      function Ul(e, t, n, r, o) {
        var i = e.memoizedState;
        null=== i ? e.memoizedState = {
          isBackwards: t,
          rendering: null,
          renderingStartTime: 0,
          last: r,
          tail: n,
          tailMode: o
        }
         : (i.isBackwards = t, i.rendering = null, i.renderingStartTime = 0, i.last = r, i.tail = n, i.tailMode = o)
      }
      function Hl(e, t, n) {
        var r = t.pendingProps,
        o = r.revealOrder,
        i = r.tail;
        if (xl(e, t, r.children, n), 0 != (2 & (r = ua.current))) r = 1 & r | 2,
        t.flags |= 128;
         else {
          if (null !== e && 0 != (128 & e.flags)) e: for (e = t.child; null !== e; ) {
            if (13=== e.tag) null !== e.memoizedState && Bl(e, n, t);
             else if (19=== e.tag) Bl(e, n, t);
             else if (null !== e.child) {
              e.child.return = e,
              e = e.child;
              continue
            }
            if (e=== t) break e;
            for (; null=== e.sibling; ) {
              if (null=== e.return || e.return === t) break e;
              e = e.return
            }
            e.sibling.return = e.return ,
            e = e.sibling
          }
          r &= 1
        }
        if (Po(ua, r), 0 == (1 & t.mode)) t.memoizedState = null;
         else switch (o) {
          case "forwards":
            for (n = t.child, o = null; null !== n; ) null !== (e = n.alternate) && null=== sa(e) && (o = n),
            n = n.sibling;
            null=== (n = o) ? (o = t.child, t.child = null) : (o = n.sibling, n.sibling = null),
            Ul(t, !1, o, n, i);
            break;
          case "backwards":
            for (n = null, o = t.child, t.child = null; null !== o; ) {
              if (null !== (e = o.alternate) && null=== sa(e)) {
                t.child = o;
                break
              }
              e = o.sibling,
              o.sibling = n,
              n = o,
              o = e
            }
            Ul(t, !0, n, null, i);
            break;
          case "together":
            Ul(t, !1, null, null, void 0);
            break;
          default:
            t.memoizedState = null
        }
        return t.child
      }
      function Vl(e, t) {
        0 == (1 & t.mode) && null !== e && (e.alternate = null, t.alternate = null, t.flags |= 2)
      }
      function Wl(e, t, n) {
        if (null !== e && (t.dependencies = e.dependencies), Lu |= t.lanes, 0 == (n & t.childLanes)) return null;
        if (null !== e && t.child !== e.child) throw Error(i(153));
        if (null !== t.child) {
          for (n = Fs(e = t.child, e.pendingProps), t.child = n, n.return = t; null !== e.sibling; ) e = e.sibling,
          (n = n.sibling = Fs(e, e.pendingProps)).return = t;
          n.sibling = null
        }
        return t.child
      }
      function ql(e, t) {
        if (!ii) switch (e.tailMode) {
          case "hidden":
            t = e.tail;
            for (var n = null; null !== t; ) null !== t.alternate && (n = t),
            t = t.sibling;
            null=== n ? e.tail = null : n.sibling = null;
            break;
          case "collapsed":
            n = e.tail;
            for (var r = null; null !== n; ) null !== n.alternate && (r = n),
            n = n.sibling;
            null=== r ? t || null=== e.tail ? e.tail = null : e.tail.sibling = null : r.sibling = null
        }
      }
      function $l(e) {
        var t = null !== e.alternate && e.alternate.child=== e.child,
        n = 0,
        r = 0;
        if (t) for (var o = e.child; null !== o; ) n |= o.lanes | o.childLanes,
        r |= 14680064 & o.subtreeFlags,
        r |= 14680064 & o.flags,
        o.return = e,
        o = o.sibling;
         else for (o = e.child; null !== o; ) n |= o.lanes | o.childLanes,
        r |= o.subtreeFlags,
        r |= o.flags,
        o.return = e,
        o = o.sibling;
        return e.subtreeFlags |= r,
        e.childLanes = n,
        t
      }
      function Ql(e, t, n) {
        var r = t.pendingProps;
        switch (ni(t), t.tag) {
          case 2:
          case 16:
          case 15:
          case 0:
          case 11:
          case 7:
          case 8:
          case 12:
          case 9:
          case 14:
            return $l(t),
            null;
          case 1:
          case 17:
            return Fo(t.type) && Ro(),
            $l(t),
            null;
          case 3:
            return r = t.stateNode,
            ia(),
            Eo(To),
            Eo(Oo),
            fa(),
            r.pendingContext && (r.context = r.pendingContext, r.pendingContext = null),
            null !== e && null !== e.child || (pi(t) ? t.flags |= 4 : null=== e || e.memoizedState.isDehydrated && 0 == (256 & t.flags) || (t.flags |= 1024, null !== ai && (as(ai), ai = null))),
            $l(t),
            null;
          case 5:
            la(t);
            var o = ra(na.current);
            if (n = t.type, null !== e && null != t.stateNode) Fl(e, t, n, r),
            e.ref !== t.ref && (t.flags |= 512, t.flags |= 2097152);
             else {
              if (!r) {
                if (null=== t.stateNode) throw Error(i(166));
                return $l(t),
                null
              }
              if (e = ra(ea.current), pi(t)) {
                r = t.stateNode,
                n = t.type;
                var a = t.memoizedProps;
                switch (r[po] = t, r[ho] = a, e = 0 != (1 & t.mode), n) {
                  case "dialog":
                    Ar("cancel", r),
                    Ar("close", r);
                    break;
                  case "iframe":
                  case "object":
                  case "embed":
                    Ar("load", r);
                    break;
                  case "video":
                  case "audio":
                    for (o = 0; o < Dr.length; o++) Ar(Dr[o], r);
                    break;
                  case "source":
                    Ar("error", r);
                    break;
                  case "img":
                  case "image":
                  case "link":
                    Ar("error", r),
                    Ar("load", r);
                    break;
                  case "details":
                    Ar("toggle", r);
                    break;
                  case "input":
                    X(r, a),
                    Ar("invalid", r);
                    break;
                  case "select":
                    r._wrapperState = {
                      wasMultiple: !!a.multiple
                    },
                    Ar("invalid", r);
                    break;
                  case "textarea":
                    oe(r, a),
                    Ar("invalid", r)
                }
                for (var u in ye(n, a), o = null, a) if (a.hasOwnProperty(u)) {
                  var s = a[u];
                  "children"=== u ? "string" == typeof s ? r.textContent !== s && (!0 !== a.suppressHydrationWarning && Jr(r.textContent, s, e), o = [
                    "children",
                    s
                  ]) : "number" == typeof s && r.textContent !== "" + s && (!0 !== a.suppressHydrationWarning && Jr(r.textContent, s, e), o = [
                    "children",
                    "" + s
                  ]) : l.hasOwnProperty(u) && null != s && "onScroll"=== u && Ar("scroll", r)
                }
                switch (n) {
                  case "input":
                    $(r),
                    Z(r, a, !0);
                    break;
                  case "textarea":
                    $(r),
                    ae(r);
                    break;
                  case "select":
                  case "option":
                    break;
                  default:
                    "function" == typeof a.onClick && (r.onclick = Zr)
                }
                r = o,
                t.updateQueue = r,
                null !== r && (t.flags |= 4)
              } else {
                u = 9=== o.nodeType ? o : o.ownerDocument,
                "http://www.w3.org/1999/xhtml"=== e && (e = le(n)),
                "http://www.w3.org/1999/xhtml"=== e ? "script"=== n ? ((e = u.createElement("div")).innerHTML = "<script><\/script>", e = e.removeChild(e.firstChild)) : "string" == typeof r.is ? e = u.createElement(n, {
                  is: r.is
                }) : (e = u.createElement(n), "select"=== n && (u = e, r.multiple ? u.multiple = !0 : r.size && (u.size = r.size))) : e = u.createElementNS(e, n),
                e[po] = t,
                e[ho] = r,
                Ml(e, t),
                t.stateNode = e;
                e: {
                  switch (u = be(n, r), n) {
                    case "dialog":
                      Ar("cancel", e),
                      Ar("close", e),
                      o = r;
                      break;
                    case "iframe":
                    case "object":
                    case "embed":
                      Ar("load", e),
                      o = r;
                      break;
                    case "video":
                    case "audio":
                      for (o = 0; o < Dr.length; o++) Ar(Dr[o], e);
                      o = r;
                      break;
                    case "source":
                      Ar("error", e),
                      o = r;
                      break;
                    case "img":
                    case "image":
                    case "link":
                      Ar("error", e),
                      Ar("load", e),
                      o = r;
                      break;
                    case "details":
                      Ar("toggle", e),
                      o = r;
                      break;
                    case "input":
                      X(e, r),
                      o = K(e, r),
                      Ar("invalid", e);
                      break;
                    case "option":
                    default:
                      o = r;
                      break;
                    case "select":
                      e._wrapperState = {
                        wasMultiple: !!r.multiple
                      },
                      o = I({
                      }, r, {
                        value: void 0
                      }),
                      Ar("invalid", e);
                      break;
                    case "textarea":
                      oe(e, r),
                      o = re(e, r),
                      Ar("invalid", e)
                  }
                  for (a in ye(n, o), s = o) if (s.hasOwnProperty(a)) {
                    var c = s[a];
                    "style"=== a ? me(e, c) : "dangerouslySetInnerHTML"=== a ? null != (c = c ? c.__html : void 0) && fe(e, c) : "children"=== a ? "string" == typeof c ? ("textarea" !== n || "" !== c) && pe(e, c) : "number" == typeof c && pe(e, "" + c) : "suppressContentEditableWarning" !== a && "suppressHydrationWarning" !== a && "autoFocus" !== a && (l.hasOwnProperty(a) ? null != c && "onScroll"=== a && Ar("scroll", e) : null != c && b(e, a, c, u))
                  }
                  switch (n) {
                    case "input":
                      $(e),
                      Z(e, r, !1);
                      break;
                    case "textarea":
                      $(e),
                      ae(e);
                      break;
                    case "option":
                      null != r.value && e.setAttribute("value", "" + W(r.value));
                      break;
                    case "select":
                      e.multiple = !!r.multiple,
                      null != (a = r.value) ? ne(e, !!r.multiple, a, !1) : null != r.defaultValue && ne(e, !!r.multiple, r.defaultValue, !0);
                      break;
                    default:
                      "function" == typeof o.onClick && (e.onclick = Zr)
                  }
                  switch (n) {
                    case "button":
                    case "input":
                    case "select":
                    case "textarea":
                      r = !!r.autoFocus;
                      break e;
                    case "img":
                      r = !0;
                      break e;
                    default:
                      r = !1
                  }
                }
                r && (t.flags |= 4)
              }
              null !== t.ref && (t.flags |= 512, t.flags |= 2097152)
            }
            return $l(t),
            null;
          case 6:
            if (e && null != t.stateNode) Rl(0, t, e.memoizedProps, r);
             else {
              if ("string" != typeof r && null=== t.stateNode) throw Error(i(166));
              if (n = ra(na.current), ra(ea.current), pi(t)) {
                if (r = t.stateNode, n = t.memoizedProps, r[po] = t, (a = r.nodeValue !== n) && null !== (e = ri)) switch (e.tag) {
                  case 3:
                    Jr(r.nodeValue, n, 0 != (1 & e.mode));
                    break;
                  case 5:
                    !0 !== e.memoizedProps.suppressHydrationWarning && Jr(r.nodeValue, n, 0 != (1 & e.mode))
                }
                a && (t.flags |= 4)
              } else (r = (9=== n.nodeType ? n : n.ownerDocument).createTextNode(r)) [po] = t,
              t.stateNode = r
            }
            return $l(t),
            null;
          case 13:
            if (Eo(ua), r = t.memoizedState, null=== e || null !== e.memoizedState && null !== e.memoizedState.dehydrated) {
              if (ii && null !== oi && 0 != (1 & t.mode) && 0 == (128 & t.flags)) di(),
              hi(),
              t.flags |= 98560,
              a = !1;
               else if (a = pi(t), null !== r && null !== r.dehydrated) {
                if (null=== e) {
                  if (!a) throw Error(i(318));
                  if (!(a = null !== (a = t.memoizedState) ? a.dehydrated : null)) throw Error(i(317));
                  a[po] = t
                } else hi(),
                0 == (128 & t.flags) && (t.memoizedState = null),
                t.flags |= 4;
                $l(t),
                a = !1
              } else null !== ai && (as(ai), ai = null),
              a = !0;
              if (!a) return 65536 & t.flags ? t : null
            }
            return 0 != (128 & t.flags) ? (t.lanes = n, t) : ((r = null !== r) !== (null !== e && null !== e.memoizedState) && r && (t.child.flags |= 8192, 0 != (1 & t.mode) && (null=== e || 0 != (1 & ua.current) ? 0=== Ru && (Ru = 3) : gs())), null !== t.updateQueue && (t.flags |= 4), $l(t), null);
          case 4:
            return ia(),
            null=== e && Hr(t.stateNode.containerInfo),
            $l(t),
            null;
          case 10:
            return ki(t.type._context),
            $l(t),
            null;
          case 19:
            if (Eo(ua), null=== (a = t.memoizedState)) return $l(t),
            null;
            if (r = 0 != (128 & t.flags), null=== (u = a.rendering)) if (r) ql(a, !1);
             else {
              if (0 !== Ru || null !== e && 0 != (128 & e.flags)) for (e = t.child; null !== e; ) {
                if (null !== (u = sa(e))) {
                  for (t.flags |= 128, ql(a, !1), null !== (r = u.updateQueue) && (t.updateQueue = r, t.flags |= 4), t.subtreeFlags = 0, r = n, n = t.child; null !== n; ) e = r,
                  (a = n).flags &= 14680066,
                  null=== (u = a.alternate) ? (a.childLanes = 0, a.lanes = e, a.child = null, a.subtreeFlags = 0, a.memoizedProps = null, a.memoizedState = null, a.updateQueue = null, a.dependencies = null, a.stateNode = null) : (a.childLanes = u.childLanes, a.lanes = u.lanes, a.child = u.child, a.subtreeFlags = 0, a.deletions = null, a.memoizedProps = u.memoizedProps, a.memoizedState = u.memoizedState, a.updateQueue = u.updateQueue, a.type = u.type, e = u.dependencies, a.dependencies = null=== e ? null : {
                    lanes: e.lanes,
                    firstContext: e.firstContext
                  }),
                  n = n.sibling;
                  return Po(ua, 1 & ua.current | 2),
                  t.child
                }
                e = e.sibling
              }
              null !== a.tail && Ye() > Hu && (t.flags |= 128, r = !0, ql(a, !1), t.lanes = 4194304)
            } else {
              if (!r) if (null !== (e = sa(u))) {
                if (t.flags |= 128, r = !0, null !== (n = e.updateQueue) && (t.updateQueue = n, t.flags |= 4), ql(a, !0), null=== a.tail && "hidden"=== a.tailMode && !u.alternate && !ii) return $l(t),
                null
              } else 2 * Ye() - a.renderingStartTime > Hu && 1073741824 !== n && (t.flags |= 128, r = !0, ql(a, !1), t.lanes = 4194304);
              a.isBackwards ? (u.sibling = t.child, t.child = u) : (null !== (n = a.last) ? n.sibling = u : t.child = u, a.last = u)
            }
            return null !== a.tail ? (t = a.tail, a.rendering = t, a.tail = t.sibling, a.renderingStartTime = Ye(), t.sibling = null, n = ua.current, Po(ua, r ? 1 & n | 2 : 1 & n), t) : ($l(t), null);
          case 22:
          case 23:
            return fs(),
            r = null !== t.memoizedState,
            null !== e && null !== e.memoizedState !== r && (t.flags |= 8192),
            r && 0 != (1 & t.mode) ? 0 != (1073741824 & Mu) && ($l(t), 6 & t.subtreeFlags && (t.flags |= 8192)) : $l(t),
            null;
          case 24:
          case 25:
            return null
        }
        throw Error(i(156, t.tag))
      }
      function Gl(e, t) {
        switch (ni(t), t.tag) {
          case 1:
            return Fo(t.type) && Ro(),
            65536 & (e = t.flags) ? (t.flags = - 65537 & e | 128, t) : null;
          case 3:
            return ia(),
            Eo(To),
            Eo(Oo),
            fa(),
            0 != (65536 & (e = t.flags)) && 0 == (128 & e) ? (t.flags = - 65537 & e | 128, t) : null;
          case 5:
            return la(t),
            null;
          case 13:
            if (Eo(ua), null !== (e = t.memoizedState) && null !== e.dehydrated) {
              if (null=== t.alternate) throw Error(i(340));
              hi()
            }
            return 65536 & (e = t.flags) ? (t.flags = - 65537 & e | 128, t) : null;
          case 19:
            return Eo(ua),
            null;
          case 4:
            return ia(),
            null;
          case 10:
            return ki(t.type._context),
            null;
          case 22:
          case 23:
            return fs(),
            null;
          default:
            return null
        }
      }
      Ml = function (e, t) {
        for (var n = t.child; null !== n; ) {
          if (5=== n.tag || 6=== n.tag) e.appendChild(n.stateNode);
           else if (4 !== n.tag && null !== n.child) {
            n.child.return = n,
            n = n.child;
            continue
          }
          if (n=== t) break;
          for (; null=== n.sibling; ) {
            if (null=== n.return || n.return === t) return;
            n = n.return
          }
          n.sibling.return = n.return ,
          n = n.sibling
        }
      },
      Fl = function (e, t, n, r) {
        var o = e.memoizedProps;
        if (o !== r) {
          e = t.stateNode,
          ra(ea.current);
          var i,
          a = null;
          switch (n) {
            case "input":
              o = K(e, o),
              r = K(e, r),
              a = [
              ];
              break;
            case "select":
              o = I({
              }, o, {
                value: void 0
              }),
              r = I({
              }, r, {
                value: void 0
              }),
              a = [
              ];
              break;
            case "textarea":
              o = re(e, o),
              r = re(e, r),
              a = [
              ];
              break;
            default:
              "function" != typeof o.onClick && "function" == typeof r.onClick && (e.onclick = Zr)
          }
          for (c in ye(n, r), n = null, o) if (!r.hasOwnProperty(c) && o.hasOwnProperty(c) && null != o[c]) if ("style"=== c) {
            var u = o[c];
            for (i in u) u.hasOwnProperty(i) && (n || (n = {
            }), n[i] = "")
          } else "dangerouslySetInnerHTML" !== c && "children" !== c && "suppressContentEditableWarning" !== c && "suppressHydrationWarning" !== c && "autoFocus" !== c && (l.hasOwnProperty(c) ? a || (a = [
          ]) : (a = a || [
          ]).push(c, null));
          for (c in r) {
            var s = r[c];
            if (u = null != o ? o[c] : void 0, r.hasOwnProperty(c) && s !== u && (null != s || null != u)) if ("style"=== c) if (u) {
              for (i in u) !u.hasOwnProperty(i) || s && s.hasOwnProperty(i) || (n || (n = {
              }), n[i] = "");
              for (i in s) s.hasOwnProperty(i) && u[i] !== s[i] && (n || (n = {
              }), n[i] = s[i])
            } else n || (a || (a = [
            ]), a.push(c, n)),
            n = s;
             else "dangerouslySetInnerHTML"=== c ? (s = s ? s.__html : void 0, u = u ? u.__html : void 0, null != s && u !== s && (a = a || [
            ]).push(c, s)) : "children"=== c ? "string" != typeof s && "number" != typeof s || (a = a || [
            ]).push(c, "" + s) : "suppressContentEditableWarning" !== c && "suppressHydrationWarning" !== c && (l.hasOwnProperty(c) ? (null != s && "onScroll"=== c && Ar("scroll", e), a || u=== s || (a = [
            ])) : (a = a || [
            ]).push(c, s))
          }
          n && (a = a || [
          ]).push("style", n);
          var c = a;
          (t.updateQueue = c) && (t.flags |= 4)
        }
      },
      Rl = function (e, t, n, r) {
        n !== r && (t.flags |= 4)
      };
      var Kl = !1,
      Xl = !1,
      Yl = "function" == typeof WeakSet ? WeakSet : Set,
      Jl = null;
      function Zl(e, t) {
        var n = e.ref;
        if (null !== n) if ("function" == typeof n) try {
          n(null)
        } catch (n) {
          Ss(e, t, n)
        } else n.current = null
      }
      function eu(e, t, n) {
        try {
          n()
        } catch (n) {
          Ss(e, t, n)
        }
      }
      var tu = !1;
      function nu(e, t, n) {
        var r = t.updateQueue;
        if (null !== (r = null !== r ? r.lastEffect : null)) {
          var o = r = r.next;
          do {
            if ((o.tag & e) === e) {
              var i = o.destroy;
              o.destroy = void 0,
              void 0 !== i && eu(t, n, i)
            }
            o = o.next
          } while (o !== r)
        }
      }
      function ru(e, t) {
        if (null !== (t = null !== (t = t.updateQueue) ? t.lastEffect : null)) {
          var n = t = t.next;
          do {
            if ((n.tag & e) === e) {
              var r = n.create;
              n.destroy = r()
            }
            n = n.next
          } while (n !== t)
        }
      }
      function ou(e) {
        var t = e.ref;
        if (null !== t) {
          var n = e.stateNode;
          e.tag,
          e = n,
          "function" == typeof t ? t(e) : t.current = e
        }
      }
      function iu(e) {
        var t = e.alternate;
        null !== t && (e.alternate = null, iu(t)),
        e.child = null,
        e.deletions = null,
        e.sibling = null,
        5=== e.tag && (null !== (t = e.stateNode) && (delete t[po], delete t[ho], delete t[mo], delete t[vo], delete t[yo])),
        e.stateNode = null,
        e.return = null,
        e.dependencies = null,
        e.memoizedProps = null,
        e.memoizedState = null,
        e.pendingProps = null,
        e.stateNode = null,
        e.updateQueue = null
      }
      function au(e) {
        return 5=== e.tag || 3=== e.tag || 4=== e.tag
      }
      function lu(e) {
        e: for (; ; ) {
          for (; null=== e.sibling; ) {
            if (null=== e.return || au(e.return )) return null;
            e = e.return
          }
          for (e.sibling.return = e.return , e = e.sibling; 5 !== e.tag && 6 !== e.tag && 18 !== e.tag; ) {
            if (2 & e.flags) continue e;
            if (null=== e.child || 4=== e.tag) continue e;
            e.child.return = e,
            e = e.child
          }
          if (!(2 & e.flags)) return e.stateNode
        }
      }
      function uu(e, t, n) {
        var r = e.tag;
        if (5=== r || 6=== r) e = e.stateNode,
        t ? 8=== n.nodeType ? n.parentNode.insertBefore(e, t) : n.insertBefore(e, t) : (8=== n.nodeType ? (t = n.parentNode).insertBefore(e, n) : (t = n).appendChild(e), null != (n = n._reactRootContainer) || null !== t.onclick || (t.onclick = Zr));
         else if (4 !== r && null !== (e = e.child)) for (uu(e, t, n), e = e.sibling; null !== e; ) uu(e, t, n),
        e = e.sibling
      }
      function su(e, t, n) {
        var r = e.tag;
        if (5=== r || 6=== r) e = e.stateNode,
        t ? n.insertBefore(e, t) : n.appendChild(e);
         else if (4 !== r && null !== (e = e.child)) for (su(e, t, n), e = e.sibling; null !== e; ) su(e, t, n),
        e = e.sibling
      }
      var cu = null,
      fu = !1;
      function pu(e, t, n) {
        for (n = n.child; null !== n; ) du(e, t, n),
        n = n.sibling
      }
      function du(e, t, n) {
        if (it && "function" == typeof it.onCommitFiberUnmount) try {
          it.onCommitFiberUnmount(ot, n)
        } catch (e) {
        }
        switch (n.tag) {
          case 5:
            Xl || Zl(n, t);
          case 6:
            var r = cu,
            o = fu;
            cu = null,
            pu(e, t, n),
            fu = o,
            null !== (cu = r) && (fu ? (e = cu, n = n.stateNode, 8=== e.nodeType ? e.parentNode.removeChild(n) : e.removeChild(n)) : cu.removeChild(n.stateNode));
            break;
          case 18:
            null !== cu && (fu ? (e = cu, n = n.stateNode, 8=== e.nodeType ? uo(e.parentNode, n) : 1=== e.nodeType && uo(e, n), Ht(e)) : uo(cu, n.stateNode));
            break;
          case 4:
            r = cu,
            o = fu,
            cu = n.stateNode.containerInfo,
            fu = !0,
            pu(e, t, n),
            cu = r,
            fu = o;
            break;
          case 0:
          case 11:
          case 14:
          case 15:
            if (!Xl && (null !== (r = n.updateQueue) && null !== (r = r.lastEffect))) {
              o = r = r.next;
              do {
                var i = o,
                a = i.destroy;
                i = i.tag,
                void 0 !== a && (0 != (2 & i) || 0 != (4 & i)) && eu(n, t, a),
                o = o.next
              } while (o !== r)
            }
            pu(e, t, n);
            break;
          case 1:
            if (!Xl && (Zl(n, t), "function" == typeof (r = n.stateNode).componentWillUnmount)) try {
              r.props = n.memoizedProps,
              r.state = n.memoizedState,
              r.componentWillUnmount()
            } catch (e) {
              Ss(n, t, e)
            }
            pu(e, t, n);
            break;
          case 21:
            pu(e, t, n);
            break;
          case 22:
            1 & n.mode ? (Xl = (r = Xl) || null !== n.memoizedState, pu(e, t, n), Xl = r) : pu(e, t, n);
            break;
          default:
            pu(e, t, n)
        }
      }
      function hu(e) {
        var t = e.updateQueue;
        if (null !== t) {
          e.updateQueue = null;
          var n = e.stateNode;
          null=== n && (n = e.stateNode = new Yl),
          t.forEach((function (t) {
            var r = js.bind(null, e, t);
            n.has(t) || (n.add(t), t.then(r, r))
          }))
        }
      }
      function gu(e, t) {
        var n = t.deletions;
        if (null !== n) for (var r = 0; r < n.length; r++) {
          var o = n[r];
          try {
            var a = e,
            l = t,
            u = l;
            e: for (; null !== u; ) {
              switch (u.tag) {
                case 5:
                  cu = u.stateNode,
                  fu = !1;
                  break e;
                case 3:
                case 4:
                  cu = u.stateNode.containerInfo,
                  fu = !0;
                  break e
              }
              u = u.return
            }
            if (null=== cu) throw Error(i(160));
            du(a, l, o),
            cu = null,
            fu = !1;
            var s = o.alternate;
            null !== s && (s.return = null),
            o.return = null
          } catch (e) {
            Ss(o, t, e)
          }
        }
        if (12854 & t.subtreeFlags) for (t = t.child; null !== t; ) mu(t, e),
        t = t.sibling
      }
      function mu(e, t) {
        var n = e.alternate,
        r = e.flags;
        switch (e.tag) {
          case 0:
          case 11:
          case 14:
          case 15:
            if (gu(t, e), vu(e), 4 & r) {
              try {
                nu(3, e, e.return ),
                ru(3, e)
              } catch (t) {
                Ss(e, e.return , t)
              }
              try {
                nu(5, e, e.return )
              } catch (t) {
                Ss(e, e.return , t)
              }
            }
            break;
          case 1:
            gu(t, e),
            vu(e),
            512 & r && null !== n && Zl(n, n.return );
            break;
          case 5:
            if (gu(t, e), vu(e), 512 & r && null !== n && Zl(n, n.return ), 32 & e.flags) {
              var o = e.stateNode;
              try {
                pe(o, "")
              } catch (t) {
                Ss(e, e.return , t)
              }
            }
            if (4 & r && null != (o = e.stateNode)) {
              var a = e.memoizedProps,
              l = null !== n ? n.memoizedProps : a,
              u = e.type,
              s = e.updateQueue;
              if (e.updateQueue = null, null !== s) try {
                "input"=== u && "radio"=== a.type && null != a.name && Y(o, a),
                be(u, l);
                var c = be(u, a);
                for (l = 0; l < s.length; l += 2) {
                  var f = s[l],
                  p = s[l + 1];
                  "style"=== f ? me(o, p) : "dangerouslySetInnerHTML"=== f ? fe(o, p) : "children"=== f ? pe(o, p) : b(o, f, p, c)
                }
                switch (u) {
                  case "input":
                    J(o, a);
                    break;
                  case "textarea":
                    ie(o, a);
                    break;
                  case "select":
                    var d = o._wrapperState.wasMultiple;
                    o._wrapperState.wasMultiple = !!a.multiple;
                    var h = a.value;
                    null != h ? ne(o, !!a.multiple, h, !1) : d !== !!a.multiple && (null != a.defaultValue ? ne(o, !!a.multiple, a.defaultValue, !0) : ne(o, !!a.multiple, a.multiple ? [
                    ] : "", !1))
                }
                o[ho] = a
              } catch (t) {
                Ss(e, e.return , t)
              }
            }
            break;
          case 6:
            if (gu(t, e), vu(e), 4 & r) {
              if (null=== e.stateNode) throw Error(i(162));
              o = e.stateNode,
              a = e.memoizedProps;
              try {
                o.nodeValue = a
              } catch (t) {
                Ss(e, e.return , t)
              }
            }
            break;
          case 3:
            if (gu(t, e), vu(e), 4 & r && null !== n && n.memoizedState.isDehydrated) try {
              Ht(t.containerInfo)
            } catch (t) {
              Ss(e, e.return , t)
            }
            break;
          case 4:
          default:
            gu(t, e),
            vu(e);
            break;
          case 13:
            gu(t, e),
            vu(e),
            8192 & (o = e.child).flags && (a = null !== o.memoizedState, o.stateNode.isHidden = a, !a || null !== o.alternate && null !== o.alternate.memoizedState || (Uu = Ye())),
            4 & r && hu(e);
            break;
          case 22:
            if (f = null !== n && null !== n.memoizedState, 1 & e.mode ? (Xl = (c = Xl) || f, gu(t, e), Xl = c) : gu(t, e), vu(e), 8192 & r) {
              if (c = null !== e.memoizedState, (e.stateNode.isHidden = c) && !f && 0 != (1 & e.mode)) for (Jl = e, f = e.child; null !== f; ) {
                for (p = Jl = f; null !== Jl; ) {
                  switch (h = (d = Jl).child, d.tag) {
                    case 0:
                    case 11:
                    case 14:
                    case 15:
                      nu(4, d, d.return );
                      break;
                    case 1:
                      Zl(d, d.return );
                      var g = d.stateNode;
                      if ("function" == typeof g.componentWillUnmount) {
                        r = d,
                        n = d.return;
                        try {
                          t = r,
                          g.props = t.memoizedProps,
                          g.state = t.memoizedState,
                          g.componentWillUnmount()
                        } catch (e) {
                          Ss(r, n, e)
                        }
                      }
                      break;
                    case 5:
                      Zl(d, d.return );
                      break;
                    case 22:
                      if (null !== d.memoizedState) {
                        xu(p);
                        continue
                      }
                  }
                  null !== h ? (h.return = d, Jl = h) : xu(p)
                }
                f = f.sibling
              }
              e: for (f = null, p = e; ; ) {
                if (5=== p.tag) {
                  if (null=== f) {
                    f = p;
                    try {
                      o = p.stateNode,
                      c ? "function" == typeof (a = o.style).setProperty ? a.setProperty("display", "none", "important") : a.display = "none" : (u = p.stateNode, l = null != (s = p.memoizedProps.style) && s.hasOwnProperty("display") ? s.display : null, u.style.display = ge("display", l))
                    } catch (t) {
                      Ss(e, e.return , t)
                    }
                  }
                } else if (6=== p.tag) {
                  if (null=== f) try {
                    p.stateNode.nodeValue = c ? "" : p.memoizedProps
                  } catch (t) {
                    Ss(e, e.return , t)
                  }
                } else if ((22 !== p.tag && 23 !== p.tag || null=== p.memoizedState || p=== e) && null !== p.child) {
                  p.child.return = p,
                  p = p.child;
                  continue
                }
                if (p=== e) break e;
                for (; null=== p.sibling; ) {
                  if (null=== p.return || p.return === e) break e;
                  f=== p && (f = null),
                  p = p.return
                }
                f=== p && (f = null),
                p.sibling.return = p.return ,
                p = p.sibling
              }
            }
            break;
          case 19:
            gu(t, e),
            vu(e),
            4 & r && hu(e);
          case 21:
        }
      }
      function vu(e) {
        var t = e.flags;
        if (2 & t) {
          try {
            e: {
              for (var n = e.return; null !== n; ) {
                if (au(n)) {
                  var r = n;
                  break e
                }
                n = n.return
              }
              throw Error(i(160))
            }
            switch (r.tag) {
              case 5:
                var o = r.stateNode;
                32 & r.flags && (pe(o, ""), r.flags &= - 33),
                su(e, lu(e), o);
                break;
              case 3:
              case 4:
                var a = r.stateNode.containerInfo;
                uu(e, lu(e), a);
                break;
              default:
                throw Error(i(161))
            }
          } catch (t) {
            Ss(e, e.return , t)
          }
          e.flags &= - 3
        }
        4096 & t && (e.flags &= - 4097)
      }
      function yu(e, t, n) {
        Jl = e,
        bu(e, t, n)
      }
      function bu(e, t, n) {
        for (var r = 0 != (1 & e.mode); null !== Jl; ) {
          var o = Jl,
          i = o.child;
          if (22=== o.tag && r) {
            var a = null !== o.memoizedState || Kl;
            if (!a) {
              var l = o.alternate,
              u = null !== l && null !== l.memoizedState || Xl;
              l = Kl;
              var s = Xl;
              if (Kl = a, (Xl = u) && !s) for (Jl = o; null !== Jl; ) u = (a = Jl).child,
              22=== a.tag && null !== a.memoizedState ? _u(o) : null !== u ? (u.return = a, Jl = u) : _u(o);
              for (; null !== i; ) Jl = i,
              bu(i, t, n),
              i = i.sibling;
              Jl = o,
              Kl = l,
              Xl = s
            }
            wu(e)
          } else 0 != (8772 & o.subtreeFlags) && null !== i ? (i.return = o, Jl = i) : wu(e)
        }
      }
      function wu(e) {
        for (; null !== Jl; ) {
          var t = Jl;
          if (0 != (8772 & t.flags)) {
            var n = t.alternate;
            try {
              if (0 != (8772 & t.flags)) switch (t.tag) {
                case 0:
                case 11:
                case 15:
                  Xl || ru(5, t);
                  break;
                case 1:
                  var r = t.stateNode;
                  if (4 & t.flags && !Xl) if (null=== n) r.componentDidMount();
                   else {
                    var o = t.elementType=== t.type ? n.memoizedProps : vi(t.type, n.memoizedProps);
                    r.componentDidUpdate(o, n.memoizedState, r.__reactInternalSnapshotBeforeUpdate)
                  }
                  var a = t.updateQueue;
                  null !== a && Ai(t, a, r);
                  break;
                case 3:
                  var l = t.updateQueue;
                  if (null !== l) {
                    if (n = null, null !== t.child) switch (t.child.tag) {
                      case 5:
                      case 1:
                        n = t.child.stateNode
                    }
                    Ai(t, l, n)
                  }
                  break;
                case 5:
                  var u = t.stateNode;
                  if (null=== n && 4 & t.flags) {
                    n = u;
                    var s = t.memoizedProps;
                    switch (t.type) {
                      case "button":
                      case "input":
                      case "select":
                      case "textarea":
                        s.autoFocus && n.focus();
                        break;
                      case "img":
                        s.src && (n.src = s.src)
                    }
                  }
                  break;
                case 6:
                case 4:
                case 12:
                case 19:
                case 17:
                case 21:
                case 22:
                case 23:
                case 25:
                  break;
                case 13:
                  if (null=== t.memoizedState) {
                    var c = t.alternate;
                    if (null !== c) {
                      var f = c.memoizedState;
                      if (null !== f) {
                        var p = f.dehydrated;
                        null !== p && Ht(p)
                      }
                    }
                  }
                  break;
                default:
                  throw Error(i(163))
              }
              Xl || 512 & t.flags && ou(t)
            } catch (e) {
              Ss(t, t.return , e)
            }
          }
          if (t=== e) {
            Jl = null;
            break
          }
          if (null !== (n = t.sibling)) {
            n.return = t.return ,
            Jl = n;
            break
          }
          Jl = t.return
        }
      }
      function xu(e) {
        for (; null !== Jl; ) {
          var t = Jl;
          if (t=== e) {
            Jl = null;
            break
          }
          var n = t.sibling;
          if (null !== n) {
            n.return = t.return ,
            Jl = n;
            break
          }
          Jl = t.return
        }
      }
      function _u(e) {
        for (; null !== Jl; ) {
          var t = Jl;
          try {
            switch (t.tag) {
              case 0:
              case 11:
              case 15:
                var n = t.return;
                try {
                  ru(4, t)
                } catch (e) {
                  Ss(t, n, e)
                }
                break;
              case 1:
                var r = t.stateNode;
                if ("function" == typeof r.componentDidMount) {
                  var o = t.return;
                  try {
                    r.componentDidMount()
                  } catch (e) {
                    Ss(t, o, e)
                  }
                }
                var i = t.return;
                try {
                  ou(t)
                } catch (e) {
                  Ss(t, i, e)
                }
                break;
              case 5:
                var a = t.return;
                try {
                  ou(t)
                } catch (e) {
                  Ss(t, a, e)
                }
            }
          } catch (e) {
            Ss(t, t.return , e)
          }
          if (t=== e) {
            Jl = null;
            break
          }
          var l = t.sibling;
          if (null !== l) {
            l.return = t.return ,
            Jl = l;
            break
          }
          Jl = t.return
        }
      }
      var ku,
      Su = Math.ceil,
      Cu = w.ReactCurrentDispatcher,
      Eu = w.ReactCurrentOwner,
      Pu = w.ReactCurrentBatchConfig,
      ju = 0,
      Ou = null,
      Tu = null,
      Nu = 0,
      Mu = 0,
      Fu = Co(0),
      Ru = 0,
      Du = null,
      Lu = 0,
      Iu = 0,
      zu = 0,
      Au = null,
      Bu = null,
      Uu = 0,
      Hu = 1/ 0,
      Vu = null,
      Wu = !1,
      qu = null,
      $u = null,
      Qu = !1,
      Gu = null,
      Ku = 0,
      Xu = 0,
      Yu = null,
      Ju = - 1,
      Zu = 0;
      function es() {
        return 0 != (6 & ju) ? Ye() : - 1 !== Ju ? Ju : Ju = Ye()
      }
      function ts(e) {
        return 0 == (1 & e.mode) ? 1 : 0 != (2 & ju) && 0 !== Nu ? Nu & - Nu : null !== mi.transition ? (0=== Zu && (Zu = gt()), Zu) : 0 !== (e = bt) ? e : e = void 0=== (e = window.event) ? 16 : Xt(e.type)
      }
      function ns(e, t, n, r) {
        if (50 < Xu) throw Xu = 0,
        Yu = null,
        Error(i(185));
        vt(e, n, r),
        0 != (2 & ju) && e=== Ou || (e=== Ou && (0 == (2 & ju) && (Iu |= n), 4=== Ru && ls(e, Nu)), rs(e, r), 1=== n && 0=== ju && 0 == (1 & t.mode) && (Hu = Ye() + 500, Bo && Vo()))
      }
      function rs(e, t) {
        var n = e.callbackNode;
        !function (e, t) {
          for (var n = e.suspendedLanes, r = e.pingedLanes, o = e.expirationTimes, i = e.pendingLanes; 0 < i; ) {
            var a = 31 - at(i),
            l = 1 << a,
            u = o[a];
            - 1=== u ? 0 != (l & n) && 0 == (l & r) || (o[a] = dt(l, t)) : u <= t && (e.expiredLanes |= l),
            i &= ~l
          }
        }(e, t);
        var r = pt(e, e=== Ou ? Nu : 0);
        if (0=== r) null !== n && Ge(n),
        e.callbackNode = null,
        e.callbackPriority = 0;
         else if (t = r & - r, e.callbackPriority !== t) {
          if (null != n && Ge(n), 1=== t) 0=== e.tag ? function (e) {
            Bo = !0,
            Ho(e)
          }(us.bind(null, e)) : Ho(us.bind(null, e)),
          ao((function () {
            0 == (6 & ju) && Vo()
          })),
          n = null;
           else {
            switch (wt(r)) {
              case 1:
                n = Ze;
                break;
              case 4:
                n = et;
                break;
              case 16:
              default:
                n = tt;
                break;
              case 536870912:
                n = rt
            }
            n = Os(n, os.bind(null, e))
          }
          e.callbackPriority = t,
          e.callbackNode = n
        }
      }
      function os(e, t) {
        if (Ju = - 1, Zu = 0, 0 != (6 & ju)) throw Error(i(327));
        var n = e.callbackNode;
        if (_s() && e.callbackNode !== n) return null;
        var r = pt(e, e=== Ou ? Nu : 0);
        if (0=== r) return null;
        if (0 != (30 & r) || 0 != (r & e.expiredLanes) || t) t = ms(e, r);
         else {
          t = r;
          var o = ju;
          ju |= 2;
          var a = hs();
          for (Ou=== e && Nu=== t || (Vu = null, Hu = Ye() + 500, ps(e, t)); ; ) try {
            ys();
            break
          } catch (t) {
            ds(e, t)
          }
          _i(),
          Cu.current = a,
          ju = o,
          null !== Tu ? t = 0 : (Ou = null, Nu = 0, t = Ru)
        }
        if (0 !== t) {
          if (2=== t && (0 !== (o = ht(e)) && (r = o, t = is(e, o))), 1=== t) throw n = Du,
          ps(e, 0),
          ls(e, r),
          rs(e, Ye()),
          n;
          if (6=== t) ls(e, r);
           else {
            if (o = e.current.alternate, 0 == (30 & r) && !function (e) {
              for (var t = e; ; ) {
                if (16384 & t.flags) {
                  var n = t.updateQueue;
                  if (null !== n && null !== (n = n.stores)) for (var r = 0; r < n.length; r++) {
                    var o = n[r],
                    i = o.getSnapshot;
                    o = o.value;
                    try {
                      if (!lr(i(), o)) return !1
                    } catch (e) {
                      return !1
                    }
                  }
                }
                if (n = t.child, 16384 & t.subtreeFlags && null !== n) n.return = t,
                t = n;
                 else {
                  if (t=== e) break;
                  for (; null=== t.sibling; ) {
                    if (null=== t.return || t.return === e) return !0;
                    t = t.return
                  }
                  t.sibling.return = t.return ,
                  t = t.sibling
                }
              }
              return !0
            }(o) && (2=== (t = ms(e, r)) && (0 !== (a = ht(e)) && (r = a, t = is(e, a))), 1=== t)) throw n = Du,
            ps(e, 0),
            ls(e, r),
            rs(e, Ye()),
            n;
            switch (e.finishedWork = o, e.finishedLanes = r, t) {
              case 0:
              case 1:
                throw Error(i(345));
              case 2:
              case 5:
                xs(e, Bu, Vu);
                break;
              case 3:
                if (ls(e, r), (130023424 & r) === r && 10 < (t = Uu + 500 - Ye())) {
                  if (0 !== pt(e, 0)) break;
                  if (((o = e.suspendedLanes) & r) !== r) {
                    es(),
                    e.pingedLanes |= e.suspendedLanes & o;
                    break
                  }
                  e.timeoutHandle = ro(xs.bind(null, e, Bu, Vu), t);
                  break
                }
                xs(e, Bu, Vu);
                break;
              case 4:
                if (ls(e, r), (4194240 & r) === r) break;
                for (t = e.eventTimes, o = - 1; 0 < r; ) {
                  var l = 31 - at(r);
                  a = 1 << l,
                  (l = t[l]) > o && (o = l),
                  r &= ~a
                }
                if (r = o, 10 < (r = (120 > (r = Ye() - r) ? 120 : 480 > r ? 480 : 1080 > r ? 1080 : 1920 > r ? 1920 : 3e3 > r ? 3e3 : 4320 > r ? 4320 : 1960 * Su(r/ 1960)) - r)) {
                  e.timeoutHandle = ro(xs.bind(null, e, Bu, Vu), r);
                  break
                }
                xs(e, Bu, Vu);
                break;
              default:
                throw Error(i(329))
            }
          }
        }
        return rs(e, Ye()),
        e.callbackNode=== n ? os.bind(null, e) : null
      }
      function is(e, t) {
        var n = Au;
        return e.current.memoizedState.isDehydrated && (ps(e, t).flags |= 256),
        2 !== (e = ms(e, t)) && (t = Bu, Bu = n, null !== t && as(t)),
        e
      }
      function as(e) {
        null=== Bu ? Bu = e : Bu.push.apply(Bu, e)
      }
      function ls(e, t) {
        for (t &= ~zu, t &= ~Iu, e.suspendedLanes |= t, e.pingedLanes &= ~t, e = e.expirationTimes; 0 < t; ) {
          var n = 31 - at(t),
          r = 1 << n;
          e[n] = - 1,
          t &= ~r
        }
      }
      function us(e) {
        if (0 != (6 & ju)) throw Error(i(327));
        _s();
        var t = pt(e, 0);
        if (0 == (1 & t)) return rs(e, Ye()),
        null;
        var n = ms(e, t);
        if (0 !== e.tag && 2=== n) {
          var r = ht(e);
          0 !== r && (t = r, n = is(e, r))
        }
        if (1=== n) throw n = Du,
        ps(e, 0),
        ls(e, t),
        rs(e, Ye()),
        n;
        if (6=== n) throw Error(i(345));
        return e.finishedWork = e.current.alternate,
        e.finishedLanes = t,
        xs(e, Bu, Vu),
        rs(e, Ye()),
        null
      }
      function ss(e, t) {
        var n = ju;
        ju |= 1;
        try {
          return e(t)
        } finally {
          0=== (ju = n) && (Hu = Ye() + 500, Bo && Vo())
        }
      }
      function cs(e) {
        null !== Gu && 0=== Gu.tag && 0 == (6 & ju) && _s();
        var t = ju;
        ju |= 1;
        var n = Pu.transition,
        r = bt;
        try {
          if (Pu.transition = null, bt = 1, e) return e()
        } finally {
          bt = r,
          Pu.transition = n,
          0 == (6 & (ju = t)) && Vo()
        }
      }
      function fs() {
        Mu = Fu.current,
        Eo(Fu)
      }
      function ps(e, t) {
        e.finishedWork = null,
        e.finishedLanes = 0;
        var n = e.timeoutHandle;
        if ( - 1 !== n && (e.timeoutHandle = - 1, oo(n)), null !== Tu) for (n = Tu.return; null !== n; ) {
          var r = n;
          switch (ni(r), r.tag) {
            case 1:
              null != (r = r.type.childContextTypes) && Ro();
              break;
            case 3:
              ia(),
              Eo(To),
              Eo(Oo),
              fa();
              break;
            case 5:
              la(r);
              break;
            case 4:
              ia();
              break;
            case 13:
            case 19:
              Eo(ua);
              break;
            case 10:
              ki(r.type._context);
              break;
            case 22:
            case 23:
              fs()
          }
          n = n.return
        }
        if (Ou = e, Tu = e = Fs(e.current, null), Nu = Mu = t, Ru = 0, Du = null, zu = Iu = Lu = 0, Bu = Au = null, null !== Pi) {
          for (t = 0; t < Pi.length; t++) if (null !== (r = (n = Pi[t]).interleaved)) {
            n.interleaved = null;
            var o = r.next,
            i = n.pending;
            if (null !== i) {
              var a = i.next;
              i.next = o,
              r.next = a
            }
            n.pending = r
          }
          Pi = null
        }
        return e
      }
      function ds(e, t) {
        for (; ; ) {
          var n = Tu;
          try {
            if (_i(), pa.current = al, ya) {
              for (var r = ga.memoizedState; null !== r; ) {
                var o = r.queue;
                null !== o && (o.pending = null),
                r = r.next
              }
              ya = !1
            }
            if (ha = 0, va = ma = ga = null, ba = !1, wa = 0, Eu.current = null, null=== n || null=== n.return ) {
              Ru = 1,
              Du = t,
              Tu = null;
              break
            }
            e: {
              var a = e,
              l = n.return ,
              u = n,
              s = t;
              if (t = Nu, u.flags |= 32768, null !== s && "object" == typeof s && "function" == typeof s.then) {
                var c = s,
                f = u,
                p = f.tag;
                if (0 == (1 & f.mode) && (0=== p || 11=== p || 15=== p)) {
                  var d = f.alternate;
                  d ? (f.updateQueue = d.updateQueue, f.memoizedState = d.memoizedState, f.lanes = d.lanes) : (f.updateQueue = null, f.memoizedState = null)
                }
                var h = vl(l);
                if (null !== h) {
                  h.flags &= - 257,
                  yl(h, l, u, 0, t),
                  1 & h.mode && ml(a, c, t),
                  s = c;
                  var g = (t = h).updateQueue;
                  if (null=== g) {
                    var m = new Set;
                    m.add(s),
                    t.updateQueue = m
                  } else g.add(s);
                  break e
                }
                if (0 == (1 & t)) {
                  ml(a, c, t),
                  gs();
                  break e
                }
                s = Error(i(426))
              } else if (ii && 1 & u.mode) {
                var v = vl(l);
                if (null !== v) {
                  0 == (65536 & v.flags) && (v.flags |= 256),
                  yl(v, l, u, 0, t),
                  gi(cl(s, u));
                  break e
                }
              }
              a = s = cl(s, u),
              4 !== Ru && (Ru = 2),
              null=== Au ? Au = [
                a
              ] : Au.push(a),
              a = l;
              do {
                switch (a.tag) {
                  case 3:
                    a.flags |= 65536,
                    t &= - t,
                    a.lanes |= t,
                    Ii(a, hl(0, s, t));
                    break e;
                  case 1:
                    u = s;
                    var y = a.type,
                    b = a.stateNode;
                    if (0 == (128 & a.flags) && ("function" == typeof y.getDerivedStateFromError || null !== b && "function" == typeof b.componentDidCatch && (null=== $u || !$u.has(b)))) {
                      a.flags |= 65536,
                      t &= - t,
                      a.lanes |= t,
                      Ii(a, gl(a, u, t));
                      break e
                    }
                }
                a = a.return
              } while (null !== a)
            }
            ws(n)
          } catch (e) {
            t = e,
            Tu=== n && null !== n && (Tu = n = n.return );
            continue
          }
          break
        }
      }
      function hs() {
        var e = Cu.current;
        return Cu.current = al,
        null=== e ? al : e
      }
      function gs() {
        0 !== Ru && 3 !== Ru && 2 !== Ru || (Ru = 4),
        null=== Ou || 0 == (268435455 & Lu) && 0 == (268435455 & Iu) || ls(Ou, Nu)
      }
      function ms(e, t) {
        var n = ju;
        ju |= 2;
        var r = hs();
        for (Ou=== e && Nu=== t || (Vu = null, ps(e, t)); ; ) try {
          vs();
          break
        } catch (t) {
          ds(e, t)
        }
        if (_i(), ju = n, Cu.current = r, null !== Tu) throw Error(i(261));
        return Ou = null,
        Nu = 0,
        Ru
      }
      function vs() {
        for (; null !== Tu; ) bs(Tu)
      }
      function ys() {
        for (; null !== Tu && !Ke(); ) bs(Tu)
      }
      function bs(e) {
        var t = ku(e.alternate, e, Mu);
        e.memoizedProps = e.pendingProps,
        null=== t ? ws(e) : Tu = t,
        Eu.current = null
      }
      function ws(e) {
        var t = e;
        do {
          var n = t.alternate;
          if (e = t.return , 0 == (32768 & t.flags)) {
            if (null !== (n = Ql(n, t, Mu))) return void (Tu = n)
          } else {
            if (null !== (n = Gl(n, t))) return n.flags &= 32767,
            void (Tu = n);
            if (null=== e) return Ru = 6,
            void (Tu = null);
            e.flags |= 32768,
            e.subtreeFlags = 0,
            e.deletions = null
          }
          if (null !== (t = t.sibling)) return void (Tu = t);
          Tu = t = e
        } while (null !== t);
        0=== Ru && (Ru = 5)
      }
      function xs(e, t, n) {
        var r = bt,
        o = Pu.transition;
        try {
          Pu.transition = null,
          bt = 1,
          function (e, t, n, r) {
            do {
              _s()
            } while (null !== Gu);
            if (0 != (6 & ju)) throw Error(i(327));
            n = e.finishedWork;
            var o = e.finishedLanes;
            if (null=== n) return null;
            if (e.finishedWork = null, e.finishedLanes = 0, n=== e.current) throw Error(i(177));
            e.callbackNode = null,
            e.callbackPriority = 0;
            var a = n.lanes | n.childLanes;
            if (function (e, t) {
              var n = e.pendingLanes & ~t;
              e.pendingLanes = t,
              e.suspendedLanes = 0,
              e.pingedLanes = 0,
              e.expiredLanes &= t,
              e.mutableReadLanes &= t,
              e.entangledLanes &= t,
              t = e.entanglements;
              var r = e.eventTimes;
              for (e = e.expirationTimes; 0 < n; ) {
                var o = 31 - at(n),
                i = 1 << o;
                t[o] = 0,
                r[o] = - 1,
                e[o] = - 1,
                n &= ~i
              }
            }(e, a), e=== Ou && (Tu = Ou = null, Nu = 0), 0 == (2064 & n.subtreeFlags) && 0 == (2064 & n.flags) || Qu || (Qu = !0, Os(tt, (function () {
              return _s(),
              null
            }))), a = 0 != (15990 & n.flags), 0 != (15990 & n.subtreeFlags) || a) {
              a = Pu.transition,
              Pu.transition = null;
              var l = bt;
              bt = 1;
              var u = ju;
              ju |= 4,
              Eu.current = null,
              function (e, t) {
                if (eo = Wt, dr(e = pr())) {
                  if ("selectionStart"in e) var n = {
                    start: e.selectionStart,
                    end: e.selectionEnd
                  };
                   else e: {
                    var r = (n = (n = e.ownerDocument) && n.defaultView || window).getSelection && n.getSelection();
                    if (r && 0 !== r.rangeCount) {
                      n = r.anchorNode;
                      var o = r.anchorOffset,
                      a = r.focusNode;
                      r = r.focusOffset;
                      try {
                        n.nodeType,
                        a.nodeType
                      } catch (e) {
                        n = null;
                        break e
                      }
                      var l = 0,
                      u = - 1,
                      s = - 1,
                      c = 0,
                      f = 0,
                      p = e,
                      d = null;
                      t: for (; ; ) {
                        for (var h; p !== n || 0 !== o && 3 !== p.nodeType || (u = l + o), p !== a || 0 !== r && 3 !== p.nodeType || (s = l + r), 3=== p.nodeType && (l += p.nodeValue.length), null !== (h = p.firstChild); ) d = p,
                        p = h;
                        for (; ; ) {
                          if (p=== e) break t;
                          if (d=== n && ++c=== o && (u = l), d=== a && ++f=== r && (s = l), null !== (h = p.nextSibling)) break;
                          d = (p = d).parentNode
                        }
                        p = h
                      }
                      n = - 1=== u || - 1=== s ? null : {
                        start: u,
                        end: s
                      }
                    } else n = null
                  }
                  n = n || {
                    start: 0,
                    end: 0
                  }
                } else n = null;
                for (to = {
                  focusedElem: e,
                  selectionRange: n
                }, Wt = !1, Jl = t; null !== Jl; ) if (e = (t = Jl).child, 0 != (1028 & t.subtreeFlags) && null !== e) e.return = t,
                Jl = e;
                 else for (; null !== Jl; ) {
                  t = Jl;
                  try {
                    var g = t.alternate;
                    if (0 != (1024 & t.flags)) switch (t.tag) {
                      case 0:
                      case 11:
                      case 15:
                      case 5:
                      case 6:
                      case 4:
                      case 17:
                        break;
                      case 1:
                        if (null !== g) {
                          var m = g.memoizedProps,
                          v = g.memoizedState,
                          y = t.stateNode,
                          b = y.getSnapshotBeforeUpdate(t.elementType=== t.type ? m : vi(t.type, m), v);
                          y.__reactInternalSnapshotBeforeUpdate = b
                        }
                        break;
                      case 3:
                        var w = t.stateNode.containerInfo;
                        1=== w.nodeType ? w.textContent = "" : 9=== w.nodeType && w.documentElement && w.removeChild(w.documentElement);
                        break;
                      default:
                        throw Error(i(163))
                    }
                  } catch (e) {
                    Ss(t, t.return , e)
                  }
                  if (null !== (e = t.sibling)) {
                    e.return = t.return ,
                    Jl = e;
                    break
                  }
                  Jl = t.return
                }
                g = tu,
                tu = !1
              }(e, n),
              mu(n, e),
              hr(to),
              Wt = !!eo,
              to = eo = null,
              e.current = n,
              yu(n, e, o),
              Xe(),
              ju = u,
              bt = l,
              Pu.transition = a
            } else e.current = n;
            if (Qu && (Qu = !1, Gu = e, Ku = o), 0=== (a = e.pendingLanes) && ($u = null), function (e) {
              if (it && "function" == typeof it.onCommitFiberRoot) try {
                it.onCommitFiberRoot(ot, e, void 0, 128 == (128 & e.current.flags))
              } catch (e) {
              }
            }(n.stateNode), rs(e, Ye()), null !== t) for (r = e.onRecoverableError, n = 0; n < t.length; n++) o = t[n],
            r(o.value, {
              componentStack: o.stack,
              digest: o.digest
            });
            if (Wu) throw Wu = !1,
            e = qu,
            qu = null,
            e;
            0 != (1 & Ku) && 0 !== e.tag && _s(),
            0 != (1 & (a = e.pendingLanes)) ? e=== Yu ? Xu++ : (Xu = 0, Yu = e) : Xu = 0,
            Vo()
          }(e, t, n, r)
        } finally {
          Pu.transition = o,
          bt = r
        }
        return null
      }
      function _s() {
        if (null !== Gu) {
          var e = wt(Ku),
          t = Pu.transition,
          n = bt;
          try {
            if (Pu.transition = null, bt = 16 > e ? 16 : e, null=== Gu) var r = !1;
             else {
              if (e = Gu, Gu = null, Ku = 0, 0 != (6 & ju)) throw Error(i(331));
              var o = ju;
              for (ju |= 4, Jl = e.current; null !== Jl; ) {
                var a = Jl,
                l = a.child;
                if (0 != (16 & Jl.flags)) {
                  var u = a.deletions;
                  if (null !== u) {
                    for (var s = 0; s < u.length; s++) {
                      var c = u[s];
                      for (Jl = c; null !== Jl; ) {
                        var f = Jl;
                        switch (f.tag) {
                          case 0:
                          case 11:
                          case 15:
                            nu(8, f, a)
                        }
                        var p = f.child;
                        if (null !== p) p.return = f,
                        Jl = p;
                         else for (; null !== Jl; ) {
                          var d = (f = Jl).sibling,
                          h = f.return;
                          if (iu(f), f=== c) {
                            Jl = null;
                            break
                          }
                          if (null !== d) {
                            d.return = h,
                            Jl = d;
                            break
                          }
                          Jl = h
                        }
                      }
                    }
                    var g = a.alternate;
                    if (null !== g) {
                      var m = g.child;
                      if (null !== m) {
                        g.child = null;
                        do {
                          var v = m.sibling;
                          m.sibling = null,
                          m = v
                        } while (null !== m)
                      }
                    }
                    Jl = a
                  }
                }
                if (0 != (2064 & a.subtreeFlags) && null !== l) l.return = a,
                Jl = l;
                 else e: for (; null !== Jl; ) {
                  if (0 != (2048 & (a = Jl).flags)) switch (a.tag) {
                    case 0:
                    case 11:
                    case 15:
                      nu(9, a, a.return )
                  }
                  var y = a.sibling;
                  if (null !== y) {
                    y.return = a.return ,
                    Jl = y;
                    break e
                  }
                  Jl = a.return
                }
              }
              var b = e.current;
              for (Jl = b; null !== Jl; ) {
                var w = (l = Jl).child;
                if (0 != (2064 & l.subtreeFlags) && null !== w) w.return = l,
                Jl = w;
                 else e: for (l = b; null !== Jl; ) {
                  if (0 != (2048 & (u = Jl).flags)) try {
                    switch (u.tag) {
                      case 0:
                      case 11:
                      case 15:
                        ru(9, u)
                    }
                  } catch (e) {
                    Ss(u, u.return , e)
                  }
                  if (u=== l) {
                    Jl = null;
                    break e
                  }
                  var x = u.sibling;
                  if (null !== x) {
                    x.return = u.return ,
                    Jl = x;
                    break e
                  }
                  Jl = u.return
                }
              }
              if (ju = o, Vo(), it && "function" == typeof it.onPostCommitFiberRoot) try {
                it.onPostCommitFiberRoot(ot, e)
              } catch (e) {
              }
              r = !0
            }
            return r
          } finally {
            bt = n,
            Pu.transition = t
          }
        }
        return !1
      }
      function ks(e, t, n) {
        e = Di(e, t = hl(0, t = cl(n, t), 1), 1),
        t = es(),
        null !== e && (vt(e, 1, t), rs(e, t))
      }
      function Ss(e, t, n) {
        if (3=== e.tag) ks(e, e, n);
         else for (; null !== t; ) {
          if (3=== t.tag) {
            ks(t, e, n);
            break
          }
          if (1=== t.tag) {
            var r = t.stateNode;
            if ("function" == typeof t.type.getDerivedStateFromError || "function" == typeof r.componentDidCatch && (null=== $u || !$u.has(r))) {
              t = Di(t, e = gl(t, e = cl(n, e), 1), 1),
              e = es(),
              null !== t && (vt(t, 1, e), rs(t, e));
              break
            }
          }
          t = t.return
        }
      }
      function Cs(e, t, n) {
        var r = e.pingCache;
        null !== r && r.delete (t),
        t = es(),
        e.pingedLanes |= e.suspendedLanes & n,
        Ou=== e && (Nu & n) === n && (4=== Ru || 3=== Ru && (130023424 & Nu) === Nu && 500 > Ye() - Uu ? ps(e, 0) : zu |= n),
        rs(e, t)
      }
      function Es(e, t) {
        0=== t && (0 == (1 & e.mode) ? t = 1 : (t = ct, 0 == (130023424 & (ct <<= 1)) && (ct = 4194304)));
        var n = es();
        null !== (e = Ti(e, t)) && (vt(e, t, n), rs(e, n))
      }
      function Ps(e) {
        var t = e.memoizedState,
        n = 0;
        null !== t && (n = t.retryLane),
        Es(e, n)
      }
      function js(e, t) {
        var n = 0;
        switch (e.tag) {
          case 13:
            var r = e.stateNode,
            o = e.memoizedState;
            null !== o && (n = o.retryLane);
            break;
          case 19:
            r = e.stateNode;
            break;
          default:
            throw Error(i(314))
        }
        null !== r && r.delete (t),
        Es(e, n)
      }
      function Os(e, t) {
        return Qe(e, t)
      }
      function Ts(e, t, n, r) {
        this.tag = e,
        this.key = n,
        this.sibling = this.child = this.return = this.stateNode = this.type = this.elementType = null,
        this.index = 0,
        this.ref = null,
        this.pendingProps = t,
        this.dependencies = this.memoizedState = this.updateQueue = this.memoizedProps = null,
        this.mode = r,
        this.subtreeFlags = this.flags = 0,
        this.deletions = null,
        this.childLanes = this.lanes = 0,
        this.alternate = null
      }
      function Ns(e, t, n, r) {
        return new Ts(e, t, n, r)
      }
      function Ms(e) {
        return !(!(e = e.prototype) || !e.isReactComponent)
      }
      function Fs(e, t) {
        var n = e.alternate;
        return null=== n ? ((n = Ns(e.tag, t, e.key, e.mode)).elementType = e.elementType, n.type = e.type, n.stateNode = e.stateNode, n.alternate = e, e.alternate = n) : (n.pendingProps = t, n.type = e.type, n.flags = 0, n.subtreeFlags = 0, n.deletions = null),
        n.flags = 14680064 & e.flags,
        n.childLanes = e.childLanes,
        n.lanes = e.lanes,
        n.child = e.child,
        n.memoizedProps = e.memoizedProps,
        n.memoizedState = e.memoizedState,
        n.updateQueue = e.updateQueue,
        t = e.dependencies,
        n.dependencies = null=== t ? null : {
          lanes: t.lanes,
          firstContext: t.firstContext
        },
        n.sibling = e.sibling,
        n.index = e.index,
        n.ref = e.ref,
        n
      }
      function Rs(e, t, n, r, o, a) {
        var l = 2;
        if (r = e, "function" == typeof e) Ms(e) && (l = 1);
         else if ("string" == typeof e) l = 5;
         else e: switch (e) {
          case k:
            return Ds(n.children, o, a, t);
          case S:
            l = 8,
            o |= 8;
            break;
          case C:
            return (e = Ns(12, n, t, 2 | o)).elementType = C,
            e.lanes = a,
            e;
          case O:
            return (e = Ns(13, n, t, o)).elementType = O,
            e.lanes = a,
            e;
          case T:
            return (e = Ns(19, n, t, o)).elementType = T,
            e.lanes = a,
            e;
          case F:
            return Ls(n, o, a, t);
          default:
            if ("object" == typeof e && null !== e) switch (e.$$typeof) {
              case E:
                l = 10;
                break e;
              case P:
                l = 9;
                break e;
              case j:
                l = 11;
                break e;
              case N:
                l = 14;
                break e;
              case M:
                l = 16,
                r = null;
                break e
            }
            throw Error(i(130, null == e ? e : typeof e, ""))
        }
        return (t = Ns(l, n, t, o)).elementType = e,
        t.type = r,
        t.lanes = a,
        t
      }
      function Ds(e, t, n, r) {
        return (e = Ns(7, e, r, t)).lanes = n,
        e
      }
      function Ls(e, t, n, r) {
        return (e = Ns(22, e, r, t)).elementType = F,
        e.lanes = n,
        e.stateNode = {
          isHidden: !1
        },
        e
      }
      function Is(e, t, n) {
        return (e = Ns(6, e, null, t)).lanes = n,
        e
      }
      function zs(e, t, n) {
        return (t = Ns(4, null !== e.children ? e.children : [
        ], e.key, t)).lanes = n,
        t.stateNode = {
          containerInfo: e.containerInfo,
          pendingChildren: null,
          implementation: e.implementation
        },
        t
      }
      function As(e, t, n, r, o) {
        this.tag = t,
        this.containerInfo = e,
        this.finishedWork = this.pingCache = this.current = this.pendingChildren = null,
        this.timeoutHandle = - 1,
        this.callbackNode = this.pendingContext = this.context = null,
        this.callbackPriority = 0,
        this.eventTimes = mt(0),
        this.expirationTimes = mt( - 1),
        this.entangledLanes = this.finishedLanes = this.mutableReadLanes = this.expiredLanes = this.pingedLanes = this.suspendedLanes = this.pendingLanes = 0,
        this.entanglements = mt(0),
        this.identifierPrefix = r,
        this.onRecoverableError = o,
        this.mutableSourceEagerHydrationData = null
      }
      function Bs(e, t, n, r, o, i, a, l, u) {
        return e = new As(e, t, n, l, u),
        1=== t ? (t = 1, !0=== i && (t |= 8)) : t = 0,
        i = Ns(3, null, null, t),
        e.current = i,
        i.stateNode = e,
        i.memoizedState = {
          element: r,
          isDehydrated: n,
          cache: null,
          transitions: null,
          pendingSuspenseBoundaries: null
        },
        Mi(i),
        e
      }
      function Us(e, t, n) {
        var r = 3 < arguments.length && void 0 !== arguments[3] ? arguments[3] : null;
        return {
          $$typeof: _,
          key: null == r ? null : "" + r,
          children: e,
          containerInfo: t,
          implementation: n
        }
      }
      function Hs(e) {
        if (!e) return jo;
        e: {
          if (He(e = e._reactInternals) !== e || 1 !== e.tag) throw Error(i(170));
          var t = e;
          do {
            switch (t.tag) {
              case 3:
                t = t.stateNode.context;
                break e;
              case 1:
                if (Fo(t.type)) {
                  t = t.stateNode.__reactInternalMemoizedMergedChildContext;
                  break e
                }
            }
            t = t.return
          } while (null !== t);
          throw Error(i(171))
        }
        if (1=== e.tag) {
          var n = e.type;
          if (Fo(n)) return Lo(e, n, t)
        }
        return t
      }
      function Vs(e, t, n, r, o, i, a, l, u) {
        return (e = Bs(n, r, !0, e, 0, i, 0, l, u)).context = Hs(null),
        n = e.current,
        (i = Ri(r = es(), o = ts(n))).callback = null != t ? t : null,
        Di(n, i, o),
        e.current.lanes = o,
        vt(e, o, r),
        rs(e, r),
        e
      }
      function Ws(e, t, n, r) {
        var o = t.current,
        i = es(),
        a = ts(o);
        return n = Hs(n),
        null=== t.context ? t.context = n : t.pendingContext = n,
        (t = Ri(i, a)).payload = {
          element: e
        },
        null !== (r = void 0=== r ? null : r) && (t.callback = r),
        null !== (e = Di(o, t, a)) && (ns(e, o, a, i), Li(e, o, a)),
        a
      }
      function qs(e) {
        return (e = e.current).child ? (e.child.tag, e.child.stateNode) : null
      }
      function $s(e, t) {
        if (null !== (e = e.memoizedState) && null !== e.dehydrated) {
          var n = e.retryLane;
          e.retryLane = 0 !== n && n < t ? n : t
        }
      }
      function Qs(e, t) {
        $s(e, t),
        (e = e.alternate) && $s(e, t)
      }
      ku = function (e, t, n) {
        if (null !== e) if (e.memoizedProps !== t.pendingProps || To.current) wl = !0;
         else {
          if (0 == (e.lanes & n) && 0 == (128 & t.flags)) return wl = !1,
          function (e, t, n) {
            switch (t.tag) {
              case 3:
                Tl(t),
                hi();
                break;
              case 5:
                aa(t);
                break;
              case 1:
                Fo(t.type) && Io(t);
                break;
              case 4:
                oa(t, t.stateNode.containerInfo);
                break;
              case 10:
                var r = t.type._context,
                o = t.memoizedProps.value;
                Po(yi, r._currentValue),
                r._currentValue = o;
                break;
              case 13:
                if (null !== (r = t.memoizedState)) return null !== r.dehydrated ? (Po(ua, 1 & ua.current), t.flags |= 128, null) : 0 != (n & t.child.childLanes) ? Il(e, t, n) : (Po(ua, 1 & ua.current), null !== (e = Wl(e, t, n)) ? e.sibling : null);
                Po(ua, 1 & ua.current);
                break;
              case 19:
                if (r = 0 != (n & t.childLanes), 0 != (128 & e.flags)) {
                  if (r) return Hl(e, t, n);
                  t.flags |= 128
                }
                if (null !== (o = t.memoizedState) && (o.rendering = null, o.tail = null, o.lastEffect = null), Po(ua, ua.current), r) break;
                return null;
              case 22:
              case 23:
                return t.lanes = 0,
                Cl(e, t, n)
            }
            return Wl(e, t, n)
          }(e, t, n);
          wl = 0 != (131072 & e.flags)
        } else wl = !1,
        ii && 0 != (1048576 & t.flags) && ei(t, Qo, t.index);
        switch (t.lanes = 0, t.tag) {
          case 2:
            var r = t.type;
            Vl(e, t),
            e = t.pendingProps;
            var o = Mo(t, Oo.current);
            Ci(t, n),
            o = Sa(null, t, r, e, o, n);
            var a = Ca();
            return t.flags |= 1,
            "object" == typeof o && null !== o && "function" == typeof o.render && void 0=== o.$$typeof ? (t.tag = 1, t.memoizedState = null, t.updateQueue = null, Fo(r) ? (a = !0, Io(t)) : a = !1, t.memoizedState = null !== o.state && void 0 !== o.state ? o.state : null, Mi(t), o.updater = Hi, t.stateNode = o, o._reactInternals = t, $i(t, r, e, n), t = Ol(null, t, r, !0, a, n)) : (t.tag = 0, ii && a && ti(t), xl(null, t, o, n), t = t.child),
            t;
          case 16:
            r = t.elementType;
            e: {
              switch (Vl(e, t), e = t.pendingProps, r = (o = r._init) (r._payload), t.type = r, o = t.tag = function (e) {
                  if ("function" == typeof e) return Ms(e) ? 1 : 0;
                  if (null != e) {
                    if ((e = e.$$typeof) === j) return 11;
                    if (e=== N) return 14
                  }
                  return 2
                }(r), e = vi(r, e), o) {
                case 0:
                  t = Pl(null, t, r, e, n);
                  break e;
                case 1:
                  t = jl(null, t, r, e, n);
                  break e;
                case 11:
                  t = _l(null, t, r, e, n);
                  break e;
                case 14:
                  t = kl(null, t, r, vi(r.type, e), n);
                  break e
              }
              throw Error(i(306, r, ""))
            }
            return t;
          case 0:
            return r = t.type,
            o = t.pendingProps,
            Pl(e, t, r, o = t.elementType=== r ? o : vi(r, o), n);
          case 1:
            return r = t.type,
            o = t.pendingProps,
            jl(e, t, r, o = t.elementType=== r ? o : vi(r, o), n);
          case 3:
            e: {
              if (Tl(t), null=== e) throw Error(i(387));
              r = t.pendingProps,
              o = (a = t.memoizedState).element,
              Fi(e, t),
              zi(t, r, null, n);
              var l = t.memoizedState;
              if (r = l.element, a.isDehydrated) {
                if (a = {
                  element: r,
                  isDehydrated: !1,
                  cache: l.cache,
                  pendingSuspenseBoundaries: l.pendingSuspenseBoundaries,
                  transitions: l.transitions
                }, t.updateQueue.baseState = a, t.memoizedState = a, 256 & t.flags) {
                  t = Nl(e, t, r, n, o = cl(Error(i(423)), t));
                  break e
                }
                if (r !== o) {
                  t = Nl(e, t, r, n, o = cl(Error(i(424)), t));
                  break e
                }
                for (oi = so(t.stateNode.containerInfo.firstChild), ri = t, ii = !0, ai = null, n = Ji(t, null, r, n), t.child = n; n; ) n.flags = - 3 & n.flags | 4096,
                n = n.sibling
              } else {
                if (hi(), r=== o) {
                  t = Wl(e, t, n);
                  break e
                }
                xl(e, t, r, n)
              }
              t = t.child
            }
            return t;
          case 5:
            return aa(t),
            null=== e && ci(t),
            r = t.type,
            o = t.pendingProps,
            a = null !== e ? e.memoizedProps : null,
            l = o.children,
            no(r, o) ? l = null : null !== a && no(r, a) && (t.flags |= 32),
            El(e, t),
            xl(e, t, l, n),
            t.child;
          case 6:
            return null=== e && ci(t),
            null;
          case 13:
            return Il(e, t, n);
          case 4:
            return oa(t, t.stateNode.containerInfo),
            r = t.pendingProps,
            null=== e ? t.child = Yi(t, null, r, n) : xl(e, t, r, n),
            t.child;
          case 11:
            return r = t.type,
            o = t.pendingProps,
            _l(e, t, r, o = t.elementType=== r ? o : vi(r, o), n);
          case 7:
            return xl(e, t, t.pendingProps, n),
            t.child;
          case 8:
          case 12:
            return xl(e, t, t.pendingProps.children, n),
            t.child;
          case 10:
            e: {
              if (r = t.type._context, o = t.pendingProps, a = t.memoizedProps, l = o.value, Po(yi, r._currentValue), r._currentValue = l, null !== a) if (lr(a.value, l)) {
                if (a.children=== o.children && !To.current) {
                  t = Wl(e, t, n);
                  break e
                }
              } else for (null !== (a = t.child) && (a.return = t); null !== a; ) {
                var u = a.dependencies;
                if (null !== u) {
                  l = a.child;
                  for (var s = u.firstContext; null !== s; ) {
                    if (s.context=== r) {
                      if (1=== a.tag) {
                        (s = Ri( - 1, n & - n)).tag = 2;
                        var c = a.updateQueue;
                        if (null !== c) {
                          var f = (c = c.shared).pending;
                          null=== f ? s.next = s : (s.next = f.next, f.next = s),
                          c.pending = s
                        }
                      }
                      a.lanes |= n,
                      null !== (s = a.alternate) && (s.lanes |= n),
                      Si(a.return , n, t),
                      u.lanes |= n;
                      break
                    }
                    s = s.next
                  }
                } else if (10=== a.tag) l = a.type=== t.type ? null : a.child;
                 else if (18=== a.tag) {
                  if (null=== (l = a.return )) throw Error(i(341));
                  l.lanes |= n,
                  null !== (u = l.alternate) && (u.lanes |= n),
                  Si(l, n, t),
                  l = a.sibling
                } else l = a.child;
                if (null !== l) l.return = a;
                 else for (l = a; null !== l; ) {
                  if (l=== t) {
                    l = null;
                    break
                  }
                  if (null !== (a = l.sibling)) {
                    a.return = l.return ,
                    l = a;
                    break
                  }
                  l = l.return
                }
                a = l
              }
              xl(e, t, o.children, n),
              t = t.child
            }
            return t;
          case 9:
            return o = t.type,
            r = t.pendingProps.children,
            Ci(t, n),
            r = r(o = Ei(o)),
            t.flags |= 1,
            xl(e, t, r, n),
            t.child;
          case 14:
            return o = vi(r = t.type, t.pendingProps),
            kl(e, t, r, o = vi(r.type, o), n);
          case 15:
            return Sl(e, t, t.type, t.pendingProps, n);
          case 17:
            return r = t.type,
            o = t.pendingProps,
            o = t.elementType=== r ? o : vi(r, o),
            Vl(e, t),
            t.tag = 1,
            Fo(r) ? (e = !0, Io(t)) : e = !1,
            Ci(t, n),
            Wi(t, r, o),
            $i(t, r, o, n),
            Ol(null, t, r, !0, e, n);
          case 19:
            return Hl(e, t, n);
          case 22:
            return Cl(e, t, n)
        }
        throw Error(i(156, t.tag))
      };
      var Gs = "function" == typeof reportError ? reportError : function (e) {
        console.error(e)
      };
      function Ks(e) {
        this._internalRoot = e
      }
      function Xs(e) {
        this._internalRoot = e
      }
      function Ys(e) {
        return !(!e || 1 !== e.nodeType && 9 !== e.nodeType && 11 !== e.nodeType)
      }
      function Js(e) {
        return !(!e || 1 !== e.nodeType && 9 !== e.nodeType && 11 !== e.nodeType && (8 !== e.nodeType || " react-mount-point-unstable " !== e.nodeValue))
      }
      function Zs() {
      }
      function ec(e, t, n, r, o) {
        var i = n._reactRootContainer;
        if (i) {
          var a = i;
          if ("function" == typeof o) {
            var l = o;
            o = function () {
              var e = qs(a);
              l.call(e)
            }
          }
          Ws(t, a, e, o)
        } else a = function (e, t, n, r, o) {
          if (o) {
            if ("function" == typeof r) {
              var i = r;
              r = function () {
                var e = qs(a);
                i.call(e)
              }
            }
            var a = Vs(t, r, e, 0, null, !1, 0, "", Zs);
            return e._reactRootContainer = a,
            e[go] = a.current,
            Hr(8=== e.nodeType ? e.parentNode : e),
            cs(),
            a
          }
          for (; o = e.lastChild; ) e.removeChild(o);
          if ("function" == typeof r) {
            var l = r;
            r = function () {
              var e = qs(u);
              l.call(e)
            }
          }
          var u = Bs(e, 0, !1, null, 0, !1, 0, "", Zs);
          return e._reactRootContainer = u,
          e[go] = u.current,
          Hr(8=== e.nodeType ? e.parentNode : e),
          cs((function () {
            Ws(t, u, n, r)
          })),
          u
        }(n, t, e, o, r);
        return qs(a)
      }
      Xs.prototype.render = Ks.prototype.render = function (e) {
        var t = this._internalRoot;
        if (null=== t) throw Error(i(409));
        Ws(e, t, null, null)
      },
      Xs.prototype.unmount = Ks.prototype.unmount = function () {
        var e = this._internalRoot;
        if (null !== e) {
          this._internalRoot = null;
          var t = e.containerInfo;
          cs((function () {
            Ws(null, e, null, null)
          })),
          t[go] = null
        }
      },
      Xs.prototype.unstable_scheduleHydration = function (e) {
        if (e) {
          var t = St();
          e = {
            blockedOn: null,
            target: e,
            priority: t
          };
          for (var n = 0; n < Ft.length && 0 !== t && t < Ft[n].priority; n++);
          Ft.splice(n, 0, e),
          0=== n && It(e)
        }
      },
      xt = function (e) {
        switch (e.tag) {
          case 3:
            var t = e.stateNode;
            if (t.current.memoizedState.isDehydrated) {
              var n = ft(t.pendingLanes);
              0 !== n && (yt(t, 1 | n), rs(t, Ye()), 0 == (6 & ju) && (Hu = Ye() + 500, Vo()))
            }
            break;
          case 13:
            cs((function () {
              var t = Ti(e, 1);
              if (null !== t) {
                var n = es();
                ns(t, e, 1, n)
              }
            })),
            Qs(e, 1)
        }
      },
      _t = function (e) {
        if (13=== e.tag) {
          var t = Ti(e, 134217728);
          if (null !== t) ns(t, e, 134217728, es());
          Qs(e, 134217728)
        }
      },
      kt = function (e) {
        if (13=== e.tag) {
          var t = ts(e),
          n = Ti(e, t);
          if (null !== n) ns(n, e, t, es());
          Qs(e, t)
        }
      },
      St = function () {
        return bt
      },
      Ct = function (e, t) {
        var n = bt;
        try {
          return bt = e,
          t()
        } finally {
          bt = n
        }
      },
      _e = function (e, t, n) {
        switch (t) {
          case "input":
            if (J(e, n), t = n.name, "radio"=== n.type && null != t) {
              for (n = e; n.parentNode; ) n = n.parentNode;
              for (n = n.querySelectorAll("input[name=" + JSON.stringify("" + t) + '][type="radio"]'), t = 0; t < n.length; t++) {
                var r = n[t];
                if (r !== e && r.form=== e.form) {
                  var o = _o(r);
                  if (!o) throw Error(i(90));
                  Q(r),
                  J(r, o)
                }
              }
            }
            break;
          case "textarea":
            ie(e, n);
            break;
          case "select":
            null != (t = n.value) && ne(e, !!n.multiple, t, !1)
        }
      },
      je = ss,
      Oe = cs;
      var tc = {
        usingClientEntryPoint: !1,
        Events: [
          wo,
          xo,
          _o,
          Ee,
          Pe,
          ss
        ]
      },
      nc = {
        findFiberByHostInstance: bo,
        bundleType: 0,
        version: "18.2.0",
        rendererPackageName: "react-dom"
      },
      rc = {
        bundleType: nc.bundleType,
        version: nc.version,
        rendererPackageName: nc.rendererPackageName,
        rendererConfig: nc.rendererConfig,
        overrideHookState: null,
        overrideHookStateDeletePath: null,
        overrideHookStateRenamePath: null,
        overrideProps: null,
        overridePropsDeletePath: null,
        overridePropsRenamePath: null,
        setErrorHandler: null,
        setSuspenseHandler: null,
        scheduleUpdate: null,
        currentDispatcherRef: w.ReactCurrentDispatcher,
        findHostInstanceByFiber: function (e) {
          return null=== (e = qe(e)) ? null : e.stateNode
        },
        findFiberByHostInstance: nc.findFiberByHostInstance || function () {
          return null
        },
        findHostInstancesForRefresh: null,
        scheduleRefresh: null,
        scheduleRoot: null,
        setRefreshHandler: null,
        getCurrentFiber: null,
        reconcilerVersion: "18.2.0-next-9e3b772b8-20220608"
      };
      if ("undefined" != typeof __REACT_DEVTOOLS_GLOBAL_HOOK__) {
        var oc = __REACT_DEVTOOLS_GLOBAL_HOOK__;
        if (!oc.isDisabled && oc.supportsFiber) try {
          ot = oc.inject(rc),
          it = oc
        } catch (ce) {
        }
      }
      t.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED = tc,
      t.createPortal = function (e, t) {
        var n = 2 < arguments.length && void 0 !== arguments[2] ? arguments[2] : null;
        if (!Ys(t)) throw Error(i(200));
        return Us(e, t, null, n)
      },
      t.createRoot = function (e, t) {
        if (!Ys(e)) throw Error(i(299));
        var n = !1,
        r = "",
        o = Gs;
        return null != t && (!0=== t.unstable_strictMode && (n = !0), void 0 !== t.identifierPrefix && (r = t.identifierPrefix), void 0 !== t.onRecoverableError && (o = t.onRecoverableError)),
        t = Bs(e, 1, !1, null, 0, n, 0, r, o),
        e[go] = t.current,
        Hr(8=== e.nodeType ? e.parentNode : e),
        new Ks(t)
      },
      t.findDOMNode = function (e) {
        if (null == e) return null;
        if (1=== e.nodeType) return e;
        var t = e._reactInternals;
        if (void 0=== t) {
          if ("function" == typeof e.render) throw Error(i(188));
          throw e = Object.keys(e).join(","),
          Error(i(268, e))
        }
        return e = null=== (e = qe(t)) ? null : e.stateNode
      },
      t.flushSync = function (e) {
        return cs(e)
      },
      t.hydrate = function (e, t, n) {
        if (!Js(t)) throw Error(i(200));
        return ec(null, e, t, !0, n)
      },
      t.hydrateRoot = function (e, t, n) {
        if (!Ys(e)) throw Error(i(405));
        var r = null != n && n.hydratedSources || null,
        o = !1,
        a = "",
        l = Gs;
        if (null != n && (!0=== n.unstable_strictMode && (o = !0), void 0 !== n.identifierPrefix && (a = n.identifierPrefix), void 0 !== n.onRecoverableError && (l = n.onRecoverableError)), t = Vs(t, null, e, 1, null != n ? n : null, o, 0, a, l), e[go] = t.current, Hr(e), r) for (e = 0; e < r.length; e++) o = (o = (n = r[e])._getVersion) (n._source),
        null == t.mutableSourceEagerHydrationData ? t.mutableSourceEagerHydrationData = [
          n,
          o
        ] : t.mutableSourceEagerHydrationData.push(n, o);
        return new Xs(t)
      },
      t.render = function (e, t, n) {
        if (!Js(t)) throw Error(i(200));
        return ec(null, e, t, !1, n)
      },
      t.unmountComponentAtNode = function (e) {
        if (!Js(e)) throw Error(i(40));
        return !!e._reactRootContainer && (cs((function () {
          ec(null, null, e, !1, (function () {
            e._reactRootContainer = null,
            e[go] = null
          }))
        })), !0)
      },
      t.unstable_batchedUpdates = ss,
      t.unstable_renderSubtreeIntoContainer = function (e, t, n, r) {
        if (!Js(n)) throw Error(i(200));
        if (null == e || void 0=== e._reactInternals) throw Error(i(38));
        return ec(e, t, n, !1, r)
      },
      t.version = "18.2.0-next-9e3b772b8-20220608"
    },
    745: (e, t, n) =>{
      "use strict";
      var r = n(3935);
      t.s = r.createRoot,
      r.hydrateRoot
    },
    3935: (e, t, n) =>{
      "use strict";
      !function e() {
        if ("undefined" != typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ && "function" == typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE) try {
          __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(e)
        } catch (e) {
          console.error(e)
        }
      }(),
      e.exports = n(4448)
    },
    6871: (e, t, n) =>{
      "use strict";
      function r() {
        var e = this.constructor.getDerivedStateFromProps(this.props, this.state);
        null != e && this.setState(e)
      }
      function o(e) {
        this.setState(function (t) {
          var n = this.constructor.getDerivedStateFromProps(e, t);
          return null != n ? n : null
        }.bind(this))
      }
      function i(e, t) {
        try {
          var n = this.props,
          r = this.state;
          this.props = e,
          this.state = t,
          this.__reactInternalSnapshotFlag = !0,
          this.__reactInternalSnapshot = this.getSnapshotBeforeUpdate(n, r)
        } finally {
          this.props = n,
          this.state = r
        }
      }
      function a(e) {
        var t = e.prototype;
        if (!t || !t.isReactComponent) throw new Error("Can only polyfill class components");
        if ("function" != typeof e.getDerivedStateFromProps && "function" != typeof t.getSnapshotBeforeUpdate) return e;
        var n = null,
        a = null,
        l = null;
        if ("function" == typeof t.componentWillMount ? n = "componentWillMount" : "function" == typeof t.UNSAFE_componentWillMount && (n = "UNSAFE_componentWillMount"), "function" == typeof t.componentWillReceiveProps ? a = "componentWillReceiveProps" : "function" == typeof t.UNSAFE_componentWillReceiveProps && (a = "UNSAFE_componentWillReceiveProps"), "function" == typeof t.componentWillUpdate ? l = "componentWillUpdate" : "function" == typeof t.UNSAFE_componentWillUpdate && (l = "UNSAFE_componentWillUpdate"), null !== n || null !== a || null !== l) {
          var u = e.displayName || e.name,
          s = "function" == typeof e.getDerivedStateFromProps ? "getDerivedStateFromProps()" : "getSnapshotBeforeUpdate()";
          throw Error("Unsafe legacy lifecycles will not be called for components using new component APIs.\n\n" + u + " uses " + s + " but also contains the following legacy lifecycles:" + (null !== n ? "\n  " + n : "") + (null !== a ? "\n  " + a : "") + (null !== l ? "\n  " + l : "") + "\n\nThe above lifecycles should be removed. Learn more about this warning here:\nhttps://fb.me/react-async-component-lifecycle-hooks")
        }
        if ("function" == typeof e.getDerivedStateFromProps && (t.componentWillMount = r, t.componentWillReceiveProps = o), "function" == typeof t.getSnapshotBeforeUpdate) {
          if ("function" != typeof t.componentDidUpdate) throw new Error("Cannot polyfill getSnapshotBeforeUpdate() for components that do not define componentDidUpdate() on the prototype");
          t.componentWillUpdate = i;
          var c = t.componentDidUpdate;
          t.componentDidUpdate = function (e, t, n) {
            var r = this.__reactInternalSnapshotFlag ? this.__reactInternalSnapshot : n;
            c.call(this, e, t, r)
          }
        }
        return e
      }
      n.r(t),
      n.d(t, {
        polyfill: () =>a
      }),
      r.__suppressDeprecationWarning = !0,
      o.__suppressDeprecationWarning = !0,
      i.__suppressDeprecationWarning = !0
    },
    9983: (e, t, n) =>{
      "use strict";
      Object.defineProperty(t, "__esModule", {
        value: !0
      }),
      t.bodyOpenClassName = t.portalClassName = void 0;
      var r = Object.assign || function (e) {
        for (var t = 1; t < arguments.length; t++) {
          var n = arguments[t];
          for (var r in n) Object.prototype.hasOwnProperty.call(n, r) && (e[r] = n[r])
        }
        return e
      },
      o = function () {
        function e(e, t) {
          for (var n = 0; n < t.length; n++) {
            var r = t[n];
            r.enumerable = r.enumerable || !1,
            r.configurable = !0,
            "value"in r && (r.writable = !0),
            Object.defineProperty(e, r.key, r)
          }
        }
        return function (t, n, r) {
          return n && e(t.prototype, n),
          r && e(t, r),
          t
        }
      }(),
      i = n(7294),
      a = h(i),
      l = h(n(3935)),
      u = h(n(5697)),
      s = h(n(8747)),
      c = function (e) {
        if (e && e.__esModule) return e;
        var t = {
        };
        if (null != e) for (var n in e) Object.prototype.hasOwnProperty.call(e, n) && (t[n] = e[n]);
        return t.default = e,
        t
      }(n(7149)),
      f = n(1112),
      p = h(f),
      d = n(6871);
      function h(e) {
        return e && e.__esModule ? e : {
        default:
          e
        }
      }
      function g(e, t) {
        if (!(e instanceof t)) throw new TypeError("Cannot call a class as a function")
      }
      function m(e, t) {
        if (!e) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
        return !t || "object" != typeof t && "function" != typeof t ? e : t
      }
      var v = t.portalClassName = "ReactModalPortal",
      y = t.bodyOpenClassName = "ReactModal__Body--open",
      b = f.canUseDOM && void 0 !== l.default.createPortal,
      w = function (e) {
        return document.createElement(e)
      },
      x = function () {
        return b ? l.default.createPortal:
        l.default.unstable_renderSubtreeIntoContainer
      };
      function _(e) {
        return e()
      }
      var k = function (e) {
        function t() {
          var e,
          n,
          o;
          g(this, t);
          for (var i = arguments.length, u = Array(i), c = 0; c < i; c++) u[c] = arguments[c];
          return n = o = m(this, (e = t.__proto__ || Object.getPrototypeOf(t)).call.apply(e, [
            this
          ].concat(u))),
          o.removePortal = function () {
            !b && l.default.unmountComponentAtNode(o.node);
            var e = _(o.props.parentSelector);
            e && e.contains(o.node) ? e.removeChild(o.node) : console.warn('React-Modal: "parentSelector" prop did not returned any DOM element. Make sure that the parent element is unmounted to avoid any memory leaks.')
          },
          o.portalRef = function (e) {
            o.portal = e
          },
          o.renderPortal = function (e) {
            var n = x() (o, a.default.createElement(s.default,
            r({
              defaultStyles: t.defaultStyles
            }, e)), o.node);
            o.portalRef(n)
          }, m(o, n)
        }
        return function (e, t) {
          if ("function" != typeof t && null !== t) throw new TypeError("Super expression must either be null or a function, not " + typeof t);
          e.prototype = Object.create(t && t.prototype, {
            constructor: {
              value: e,
              enumerable: !1,
              writable: !0,
              configurable: !0
            }
          }),
          t && (Object.setPrototypeOf ? Object.setPrototypeOf(e, t) : e.__proto__ = t)
        }(t, e),
        o(t, [
          {
            key: "componentDidMount",
            value: function () {
              f.canUseDOM && (b || (this.node = w("div")), this.node.className = this.props.portalClassName, _(this.props.parentSelector).appendChild(this.node), !b && this.renderPortal(this.props))
            }
          },
          {
            key: "getSnapshotBeforeUpdate",
            value: function (e) {
              return {
                prevParent: _(e.parentSelector),
                nextParent: _(this.props.parentSelector)
              }
            }
          },
          {
            key: "componentDidUpdate",
            value: function (e, t, n) {
              if (f.canUseDOM) {
                var r = this.props,
                o = r.isOpen,
                i = r.portalClassName;
                e.portalClassName !== i && (this.node.className = i);
                var a = n.prevParent,
                l = n.nextParent;
                l !== a && (a.removeChild(this.node), l.appendChild(this.node)),
                (e.isOpen || o) && !b && this.renderPortal(this.props)
              }
            }
          },
          {
            key: "componentWillUnmount",
            value: function () {
              if (f.canUseDOM && this.node && this.portal) {
                var e = this.portal.state,
                t = Date.now(),
                n = e.isOpen && this.props.closeTimeoutMS && (e.closesAt || t + this.props.closeTimeoutMS);
                n ? (e.beforeClose || this.portal.closeWithTimeout(), setTimeout(this.removePortal, n - t)) : this.removePortal()
              }
            }
          },
          {
            key: "render",
            value: function () {
              return f.canUseDOM && b ? (!this.node && b && (this.node = w("div")), x() (a.default.createElement(s.default,
              r({
                ref: this.portalRef,
                defaultStyles: t.defaultStyles
              }, this.props)), this.node)) : null
            }
          }
          ],
          [
            {
              key: "setAppElement",
              value: function (e) {
                c.setElement(e)
              }
            }
          ]),
          t
        }(i.Component);
        k.propTypes = {
          isOpen: u.default.bool.isRequired,
          style:
          u.default.shape({
            content: u.default.object,
            overlay:
            u.default.object
          }), portalClassName: u.default.string,
          bodyOpenClassName:
          u.default.string,
          htmlOpenClassName:
          u.default.string,
          className:
          u.default.oneOfType([u.default.string,
          u.default.shape({
            base: u.default.string.isRequired,
            afterOpen:
            u.default.string.isRequired,
            beforeClose:
            u.default.string.isRequired
          })]),
          overlayClassName:
          u.default.oneOfType([u.default.string,
          u.default.shape({
            base: u.default.string.isRequired,
            afterOpen:
            u.default.string.isRequired,
            beforeClose:
            u.default.string.isRequired
          })]),
          appElement:
          u.default.oneOfType([u.default.instanceOf(p.default), u.default.instanceOf(f.SafeHTMLCollection),
          u.default.instanceOf(f.SafeNodeList),
          u.default.arrayOf(u.default.instanceOf(p.default))]),
          onAfterOpen:
          u.default.func,
          onRequestClose:
          u.default.func,
          closeTimeoutMS:
          u.default.number,
          ariaHideApp:
          u.default.bool,
          shouldFocusAfterRender:
          u.default.bool,
          shouldCloseOnOverlayClick:
          u.default.bool,
          shouldReturnFocusAfterClose:
          u.default.bool,
          preventScroll:
          u.default.bool,
          parentSelector:
          u.default.func,
          aria:
          u.default.object,
          data:
          u.default.object,
          role:
          u.default.string,
          contentLabel:
          u.default.string,
          shouldCloseOnEsc:
          u.default.bool,
          overlayRef:
          u.default.func,
          contentRef:
          u.default.func,
          id:
          u.default.string,
          overlayElement:
          u.default.func,
          contentElement:
          u.default.func
        },
        k.defaultProps = {
          isOpen: !1,
          portalClassName: v,
          bodyOpenClassName: y,
          role: "dialog",
          ariaHideApp: !0,
          closeTimeoutMS: 0,
          shouldFocusAfterRender: !0,
          shouldCloseOnEsc: !0,
          shouldCloseOnOverlayClick: !0,
          shouldReturnFocusAfterClose: !0,
          preventScroll: !1,
          parentSelector: function () {
            return document.body
          },
          overlayElement: function (e, t) {
            return a.default.createElement("div", e, t)
          },
          contentElement: function (e, t) {
            return a.default.createElement("div", e, t)
          }
        },
        k.defaultStyles = {
          overlay: {
            position: "fixed",
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            backgroundColor: "rgba(255, 255, 255, 0.75)"
          },
          content: {
            position: "absolute",
            top: "40px",
            left: "40px",
            right: "40px",
            bottom: "40px",
            border: "1px solid #ccc",
            background: "#fff",
            overflow: "auto",
            WebkitOverflowScrolling: "touch",
            borderRadius: "4px",
            outline: "none",
            padding: "20px"
          }
        },
        (0, d.polyfill) (k),
        t.default = k
      },
      8747: (e, t, n) =>{
        "use strict";
        Object.defineProperty(t, "__esModule", {
          value: !0
        });
        var r = Object.assign || function (e) {
          for (var t = 1; t < arguments.length; t++) {
            var n = arguments[t];
            for (var r in n) Object.prototype.hasOwnProperty.call(n, r) && (e[r] = n[r])
          }
          return e
        },
        o = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function (e) {
          return typeof e
        }
         : function (e) {
          return e && "function" == typeof Symbol && e.constructor=== Symbol && e !== Symbol.prototype ? "symbol" : typeof e
        },
        i = function () {
          function e(e, t) {
            for (var n = 0; n < t.length; n++) {
              var r = t[n];
              r.enumerable = r.enumerable || !1,
              r.configurable = !0,
              "value"in r && (r.writable = !0),
              Object.defineProperty(e, r.key, r)
            }
          }
          return function (t, n, r) {
            return n && e(t.prototype, n),
            r && e(t, r),
            t
          }
        }(),
        a = n(7294),
        l = m(n(5697)),
        u = g(n(9685)),
        s = m(n(8338)),
        c = g(n(7149)),
        f = g(n(2409)),
        p = n(1112),
        d = m(p),
        h = m(n(9623));
        function g(e) {
          if (e && e.__esModule) return e;
          var t = {
          };
          if (null != e) for (var n in e) Object.prototype.hasOwnProperty.call(e, n) && (t[n] = e[n]);
          return t.default = e,
          t
        }
        function m(e) {
          return e && e.__esModule ? e : {
          default:
            e
          }
        }
        n(5063);
        var v = {
          overlay: "ReactModal__Overlay",
          content: "ReactModal__Content"
        },
        y = 0,
        b = function (e) {
          function t(e) {
            !function (e, t) {
              if (!(e instanceof t)) throw new TypeError("Cannot call a class as a function")
            }(this, t);
            var n = function (e, t) {
              if (!e) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
              return !t || "object" != typeof t && "function" != typeof t ? e : t
            }(this, (t.__proto__ || Object.getPrototypeOf(t)).call(this, e));
            return n.setOverlayRef = function (e) {
              n.overlay = e,
              n.props.overlayRef && n.props.overlayRef(e)
            },
            n.setContentRef = function (e) {
              n.content = e,
              n.props.contentRef && n.props.contentRef(e)
            },
            n.afterClose = function () {
              var e = n.props,
              t = e.appElement,
              r = e.ariaHideApp,
              o = e.htmlOpenClassName,
              i = e.bodyOpenClassName,
              a = e.parentSelector,
              l = a && a().ownerDocument || document;
              i && f.remove(l.body, i),
              o && f.remove(l.getElementsByTagName("html") [0], o),
              r && y > 0 && 0=== (y -= 1) && c.show(t),
              n.props.shouldFocusAfterRender && (n.props.shouldReturnFocusAfterClose ? (u.returnFocus(n.props.preventScroll), u.teardownScopedFocus()) : u.popWithoutFocus()),
              n.props.onAfterClose && n.props.onAfterClose(),
              h.default.deregister(n)
            },
            n.open = function () {
              n.beforeOpen(),
              n.state.afterOpen && n.state.beforeClose ? (clearTimeout(n.closeTimer), n.setState({
                beforeClose: !1
              })) : (n.props.shouldFocusAfterRender && (u.setupScopedFocus(n.node), u.markForFocusLater()), n.setState({
                isOpen: !0
              }, (function () {
                n.openAnimationFrame = requestAnimationFrame((function () {
                  n.setState({
                    afterOpen: !0
                  }),
                  n.props.isOpen && n.props.onAfterOpen && n.props.onAfterOpen({
                    overlayEl: n.overlay,
                    contentEl: n.content
                  })
                }))
              })))
            },
            n.close = function () {
              n.props.closeTimeoutMS > 0 ? n.closeWithTimeout() : n.closeWithoutTimeout()
            },
            n.focusContent = function () {
              return n.content && !n.contentHasFocus() && n.content.focus({
                preventScroll: !0
              })
            },
            n.closeWithTimeout = function () {
              var e = Date.now() + n.props.closeTimeoutMS;
              n.setState({
                beforeClose: !0,
                closesAt: e
              }, (function () {
                n.closeTimer = setTimeout(n.closeWithoutTimeout, n.state.closesAt - Date.now())
              }))
            },
            n.closeWithoutTimeout = function () {
              n.setState({
                beforeClose: !1,
                isOpen: !1,
                afterOpen: !1,
                closesAt: null
              }, n.afterClose)
            },
            n.handleKeyDown = function (e) {
              (function (e) {
                return "Tab"=== e.code || 9=== e.keyCode
              }) (e) && (0, s.default) (n.content, e), n.props.shouldCloseOnEsc && function (e) {
                return "Escape"=== e.code || 27=== e.keyCode
              }(e) && (e.stopPropagation(), n.requestClose(e))
            },
            n.handleOverlayOnClick = function (e) {
              null=== n.shouldClose && (n.shouldClose = !0),
              n.shouldClose && n.props.shouldCloseOnOverlayClick && (n.ownerHandlesClose() ? n.requestClose(e) : n.focusContent()),
              n.shouldClose = null
            },
            n.handleContentOnMouseUp = function () {
              n.shouldClose = !1
            },
            n.handleOverlayOnMouseDown = function (e) {
              n.props.shouldCloseOnOverlayClick || e.target != n.overlay || e.preventDefault()
            },
            n.handleContentOnClick = function () {
              n.shouldClose = !1
            },
            n.handleContentOnMouseDown = function () {
              n.shouldClose = !1
            },
            n.requestClose = function (e) {
              return n.ownerHandlesClose() && n.props.onRequestClose(e)
            },
            n.ownerHandlesClose = function () {
              return n.props.onRequestClose
            },
            n.shouldBeClosed = function () {
              return !n.state.isOpen && !n.state.beforeClose
            },
            n.contentHasFocus = function () {
              return document.activeElement=== n.content || n.content.contains(document.activeElement)
            },
            n.buildClassName = function (e, t) {
              var r = "object"=== (void 0=== t ? "undefined" : o(t)) ? t : {
                base: v[e],
                afterOpen: v[e] + "--after-open",
                beforeClose: v[e] + "--before-close"
              },
              i = r.base;
              return n.state.afterOpen && (i = i + " " + r.afterOpen),
              n.state.beforeClose && (i = i + " " + r.beforeClose),
              "string" == typeof t && t ? i + " " + t : i
            },
            n.attributesFromObject = function (e, t) {
              return Object.keys(t).reduce((function (n, r) {
                return n[e + "-" + r] = t[r],
                n
              }), {
              })
            },
            n.state = {
              afterOpen: !1,
              beforeClose: !1
            },
            n.shouldClose = null,
            n.moveFromContentToOverlay = null,
            n
          }
          return function (e, t) {
            if ("function" != typeof t && null !== t) throw new TypeError("Super expression must either be null or a function, not " + typeof t);
            e.prototype = Object.create(t && t.prototype, {
              constructor: {
                value: e,
                enumerable: !1,
                writable: !0,
                configurable: !0
              }
            }),
            t && (Object.setPrototypeOf ? Object.setPrototypeOf(e, t) : e.__proto__ = t)
          }(t, e),
          i(t, [
            {
              key: "componentDidMount",
              value: function () {
                this.props.isOpen && this.open()
              }
            },
            {
              key: "componentDidUpdate",
              value: function (e, t) {
                this.props.isOpen && !e.isOpen ? this.open() : !this.props.isOpen && e.isOpen && this.close(),
                this.props.shouldFocusAfterRender && this.state.isOpen && !t.isOpen && this.focusContent()
              }
            },
            {
              key: "componentWillUnmount",
              value: function () {
                this.state.isOpen && this.afterClose(),
                clearTimeout(this.closeTimer),
                cancelAnimationFrame(this.openAnimationFrame)
              }
            },
            {
              key: "beforeOpen",
              value: function () {
                var e = this.props,
                t = e.appElement,
                n = e.ariaHideApp,
                r = e.htmlOpenClassName,
                o = e.bodyOpenClassName,
                i = e.parentSelector,
                a = i && i().ownerDocument || document;
                o && f.add(a.body, o),
                r && f.add(a.getElementsByTagName("html") [0], r),
                n && (y += 1, c.hide(t)),
                h.default.register(this)
              }
            },
            {
              key: "render",
              value: function () {
                var e = this.props,
                t = e.id,
                n = e.className,
                o = e.overlayClassName,
                i = e.defaultStyles,
                a = e.children,
                l = n ? {
                }
                 : i.content,
                u = o ? {
                }
                 : i.overlay;
                if (this.shouldBeClosed()) return null;
                var s = {
                  ref: this.setOverlayRef,
                  className: this.buildClassName("overlay", o),
                  style: r({
                  }, u, this.props.style.overlay),
                  onClick: this.handleOverlayOnClick,
                  onMouseDown: this.handleOverlayOnMouseDown
                },
                c = r({
                  id: t,
                  ref: this.setContentRef,
                  style: r({
                  }, l, this.props.style.content),
                  className: this.buildClassName("content", n),
                  tabIndex: "-1",
                  onKeyDown: this.handleKeyDown,
                  onMouseDown: this.handleContentOnMouseDown,
                  onMouseUp: this.handleContentOnMouseUp,
                  onClick: this.handleContentOnClick,
                  role: this.props.role,
                  "aria-label": this.props.contentLabel
                }, this.attributesFromObject("aria", r({
                  modal: !0
                }, this.props.aria)), this.attributesFromObject("data", this.props.data || {
                }), {
                  "data-testid": this.props.testId
                }),
                f = this.props.contentElement(c, a);
                return this.props.overlayElement(s, f)
              }
            }
            ]), t
          }(a.Component);
          b.defaultProps = {
            style: {
              overlay: {
              },
              content: {
              }
            },
            defaultStyles: {
            }
          },
          b.propTypes = {
            isOpen: l.default.bool.isRequired,
            defaultStyles:
            l.default.shape({
              content: l.default.object,
              overlay:
              l.default.object
            }), style: l.default.shape({
              content: l.default.object,
              overlay:
              l.default.object
            }), className: l.default.oneOfType([l.default.string,
            l.default.object]),
            overlayClassName: l.default.oneOfType([l.default.string,
            l.default.object]),
            parentSelector: l.default.func,
            bodyOpenClassName:
            l.default.string,
            htmlOpenClassName:
            l.default.string,
            ariaHideApp:
            l.default.bool,
            appElement:
            l.default.oneOfType([l.default.instanceOf(d.default), l.default.instanceOf(p.SafeHTMLCollection),
            l.default.instanceOf(p.SafeNodeList),
            l.default.arrayOf(l.default.instanceOf(d.default))]),
            onAfterOpen:
            l.default.func,
            onAfterClose:
            l.default.func,
            onRequestClose:
            l.default.func,
            closeTimeoutMS:
            l.default.number,
            shouldFocusAfterRender:
            l.default.bool,
            shouldCloseOnOverlayClick:
            l.default.bool,
            shouldReturnFocusAfterClose:
            l.default.bool,
            preventScroll:
            l.default.bool,
            role:
            l.default.string,
            contentLabel:
            l.default.string,
            aria:
            l.default.object,
            data:
            l.default.object,
            children:
            l.default.node,
            shouldCloseOnEsc:
            l.default.bool,
            overlayRef:
            l.default.func,
            contentRef:
            l.default.func,
            id:
            l.default.string,
            overlayElement:
            l.default.func,
            contentElement:
            l.default.func,
            testId:
            l.default.string
          },
          t.default = b,
          e.exports = t.default
        },
        7149:
        (e, t, n) =>{
          "use strict";
          Object.defineProperty(t, "__esModule", {
            value: !0
          }),
          t.resetState = function () {
            l && (l.removeAttribute ? l.removeAttribute("aria-hidden") : null != l.length ? l.forEach((function (e) {
              return e.removeAttribute("aria-hidden")
            })) : document.querySelectorAll(l).forEach((function (e) {
              return e.removeAttribute("aria-hidden")
            })));
            l = null
          },
          t.log = function () {
            0
          },
          t.assertNodeList = u,
          t.setElement = function (e) {
            var t = e;
            if ("string" == typeof t && a.canUseDOM) {
              var n = document.querySelectorAll(t);
              u(n, t),
              t = n
            }
            return l = t || l
          },
          t.validateElement = s,
          t.hide = function (e) {
            var t = !0,
            n = !1,
            r = void 0;
            try {
              for (var o, i = s(e) [Symbol.iterator](); !(t = (o = i.next()).done); t = !0) {
                o.value.setAttribute("aria-hidden", "true")
              }
            } catch (e) {
              n = !0,
              r = e
            } finally {
              try {
                !t && i.return && i.return ()
              } finally {
                if (n) throw r
              }
            }
          },
          t.show = function (e) {
            var t = !0,
            n = !1,
            r = void 0;
            try {
              for (var o, i = s(e) [Symbol.iterator](); !(t = (o = i.next()).done); t = !0) {
                o.value.removeAttribute("aria-hidden")
              }
            } catch (e) {
              n = !0,
              r = e
            } finally {
              try {
                !t && i.return && i.return ()
              } finally {
                if (n) throw r
              }
            }
          },
          t.documentNotReadyOrSSRTesting = function () {
            l = null
          };
          var r,
          o = n(2473),
          i = (r = o) && r.__esModule ? r : {
          default:
            r
          },
          a = n(1112);
          var l = null;
          function u(e, t) {
            if (!e || !e.length) throw new Error("react-modal: No elements were found for selector " + t + ".")
          }
          function s(e) {
            var t = e || l;
            return t ? Array.isArray(t) || t instanceof HTMLCollection || t instanceof NodeList ? t : [
              t
            ] : ((0, i.default) (!1, [
              "react-modal: App element is not defined.",
              "Please use `Modal.setAppElement(el)` or set `appElement={el}`.",
              "This is needed so screen readers don't see main content",
              "when modal is opened. It is not recommended, but you can opt-out",
              "by setting `ariaHideApp={false}`."
            ].join(" ")), [
            ])
          }
        },
        5063: (e, t, n) =>{
          "use strict";
          Object.defineProperty(t, "__esModule", {
            value: !0
          }),
          t.resetState = function () {
            for (var e = [
              a,
              l
            ], t = 0; t < e.length; t++) {
              var n = e[t];
              n && (n.parentNode && n.parentNode.removeChild(n))
            }
            a = l = null,
            u = [
            ]
          },
          t.log = function () {
            console.log("bodyTrap ----------"),
            console.log(u.length);
            for (var e = [
              a,
              l
            ], t = 0; t < e.length; t++) {
              var n = e[t] || {
              };
              console.log(n.nodeName, n.className, n.id)
            }
            console.log("edn bodyTrap ----------")
          };
          var r,
          o = n(9623),
          i = (r = o) && r.__esModule ? r : {
          default:
            r
          };
          var a = void 0,
          l = void 0,
          u = [
          ];
          function s() {
            0 !== u.length && u[u.length - 1].focusContent()
          }
          i.default.subscribe((function (e, t) {
            a || l || ((a = document.createElement("div")).setAttribute("data-react-modal-body-trap", ""), a.style.position = "absolute", a.style.opacity = "0", a.setAttribute("tabindex", "0"), a.addEventListener("focus", s), (l = a.cloneNode()).addEventListener("focus", s)),
            (u = t).length > 0 ? (document.body.firstChild !== a && document.body.insertBefore(a, document.body.firstChild), document.body.lastChild !== l && document.body.appendChild(l)) : (a.parentElement && a.parentElement.removeChild(a), l.parentElement && l.parentElement.removeChild(l))
          }))
        },
        2409: (e, t) =>{
          "use strict";
          Object.defineProperty(t, "__esModule", {
            value: !0
          }),
          t.resetState = function () {
            var e = document.getElementsByTagName("html") [0];
            for (var t in n) o(e, n[t]);
            var i = document.body;
            for (var a in r) o(i, r[a]);
            n = {
            },
            r = {
            }
          },
          t.log = function () {
            0
          };
          var n = {
          },
          r = {
          };
          function o(e, t) {
            e.classList.remove(t)
          }
          t.add = function (e, t) {
            return o = e.classList,
            i = "html" == e.nodeName.toLowerCase() ? n : r,
            void t.split(" ").forEach((function (e) {
              !function (e, t) {
                e[t] || (e[t] = 0),
                e[t] += 1
              }(i, e),
              o.add(e)
            }));
            var o,
            i
          },
          t.remove = function (e, t) {
            return o = e.classList,
            i = "html" == e.nodeName.toLowerCase() ? n : r,
            void t.split(" ").forEach((function (e) {
              !function (e, t) {
                e[t] && (e[t] -= 1)
              }(i, e),
              0=== i[e] && o.remove(e)
            }));
            var o,
            i
          }
        },
        9685: (e, t, n) =>{
          "use strict";
          Object.defineProperty(t, "__esModule", {
            value: !0
          }),
          t.resetState = function () {
            a = [
            ]
          },
          t.log = function () {
            0
          },
          t.handleBlur = s,
          t.handleFocus = c,
          t.markForFocusLater = function () {
            a.push(document.activeElement)
          },
          t.returnFocus = function () {
            var e = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
            t = null;
            try {
              return void (0 !== a.length && (t = a.pop()).focus({
                preventScroll: e
              }))
            } catch (e) {
              console.warn(["You tried to return focus to",
              t,
              "but it is not in the DOM anymore"].join(" "))
            }
          },
          t.popWithoutFocus = function () {
            a.length > 0 && a.pop()
          },
          t.setupScopedFocus = function (e) {
            l = e,
            window.addEventListener ? (window.addEventListener("blur", s, !1), document.addEventListener("focus", c, !0)) : (window.attachEvent("onBlur", s), document.attachEvent("onFocus", c))
          },
          t.teardownScopedFocus = function () {
            l = null,
            window.addEventListener ? (window.removeEventListener("blur", s), document.removeEventListener("focus", c)) : (window.detachEvent("onBlur", s), document.detachEvent("onFocus", c))
          };
          var r,
          o = n(7845),
          i = (r = o) && r.__esModule ? r : {
          default:
            r
          };
          var a = [
          ],
          l = null,
          u = !1;
          function s() {
            u = !0
          }
          function c() {
            if (u) {
              if (u = !1, !l) return;
              setTimeout((function () {
                l.contains(document.activeElement) || ((0, i.default) (l) [0] || l).focus()
              }), 0)
            }
          }
        },
        9623: (e, t) =>{
          "use strict";
          Object.defineProperty(t, "__esModule", {
            value: !0
          }),
          t.log = function () {
            console.log("portalOpenInstances ----------"),
            console.log(r.openInstances.length),
            r.openInstances.forEach((function (e) {
              return console.log(e)
            })),
            console.log("end portalOpenInstances ----------")
          },
          t.resetState = function () {
            r = new n
          };
          var n = function e() {
            var t = this;
            !function (e, t) {
              if (!(e instanceof t)) throw new TypeError("Cannot call a class as a function")
            }(this, e),
            this.register = function (e) {
              - 1=== t.openInstances.indexOf(e) && (t.openInstances.push(e), t.emit("register"))
            },
            this.deregister = function (e) {
              var n = t.openInstances.indexOf(e);
              - 1 !== n && (t.openInstances.splice(n, 1), t.emit("deregister"))
            },
            this.subscribe = function (e) {
              t.subscribers.push(e)
            },
            this.emit = function (e) {
              t.subscribers.forEach((function (n) {
                return n(e, t.openInstances.slice())
              }))
            },
            this.openInstances = [
            ],
            this.subscribers = [
            ]
          },
          r = new n;
          t.default = r
        },
        1112: (e, t, n) =>{
          "use strict";
          Object.defineProperty(t, "__esModule", {
            value: !0
          }),
          t.canUseDOM = t.SafeNodeList = t.SafeHTMLCollection = void 0;
          var r,
          o = n(8875);
          var i = ((r = o) && r.__esModule ? r : {
          default:
            r
          }).default,
          a = i.canUseDOM ? window.HTMLElement : {
          };
          t.SafeHTMLCollection = i.canUseDOM ? window.HTMLCollection : {
          },
          t.SafeNodeList = i.canUseDOM ? window.NodeList : {
          },
          t.canUseDOM = i.canUseDOM;
          t.default = a
        },
        8338:
        (e, t, n) =>{
          "use strict";
          Object.defineProperty(t, "__esModule", {
            value: !0
          }),
          t.default = function (e, t) {
            var n = (0, i.default) (e); if (!n.length) return void t.preventDefault(); var r = void 0, o = t.shiftKey, l = n[0], u = n[n.length - 1], s = a(); if (e=== s) {
              if (!o) return;
              r = u
            }
            u !== s || o || (r = l); l=== s && o && (r = u); if (r) return t.preventDefault(), void r.focus(); var c = /(\bChrome\b|\bSafari\b)\//.exec(navigator.userAgent); if (null == c || "Chrome" == c[1] || null != /\biPod\b|\biPad\b/g.exec(navigator.userAgent)) return; var f = n.indexOf(s); f > - 1 && (f += o ? - 1 : 1); if (void 0=== (r = n[f])) return t.preventDefault(), void (r = o ? u : l).focus(); t.preventDefault(), r.focus()
          };
          var r,
          o = n(7845),
          i = (r = o) && r.__esModule ? r : {
          default:
            r
          };
          function a() {
            var e = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : document;
            return e.activeElement.shadowRoot ? a(e.activeElement.shadowRoot) : e.activeElement
          }
          e.exports = t.default
        },
        7845: (e, t) =>{
          "use strict";
          Object.defineProperty(t, "__esModule", {
            value: !0
          }),
          t.default = function e(t) {
            var n = [
            ].slice.call(t.querySelectorAll("*"), 0).reduce((function (t, n) {
              return t.concat(n.shadowRoot ? e(n.shadowRoot) : [
                n
              ])
            }), [
            ]);
            return n.filter(i)
          };
          var n = /input|select|textarea|button|object|iframe/;
          function r(e) {
            var t = e.offsetWidth <= 0 && e.offsetHeight <= 0;
            if (t && !e.innerHTML) return !0;
            try {
              var n = window.getComputedStyle(e),
              r = n.getPropertyValue("display");
              return t ? "contents" !== r && function (e, t) {
                return "visible" !== t.getPropertyValue("overflow") || e.scrollWidth <= 0 && e.scrollHeight <= 0
              }(e, n) : "none"=== r
            } catch (e) {
              return console.warn("Failed to inspect element style"),
              !1
            }
          }
          function o(e, t) {
            var o = e.nodeName.toLowerCase();
            return (n.test(o) && !e.disabled || "a"=== o && e.href || t) && function (e) {
              for (var t = e, n = e.getRootNode && e.getRootNode(); t && t !== document.body; ) {
                if (n && t=== n && (t = n.host.parentNode), r(t)) return !1;
                t = t.parentNode
              }
              return !0
            }(e)
          }
          function i(e) {
            var t = e.getAttribute("tabindex");
            null=== t && (t = void 0);
            var n = isNaN(t);
            return (n || t >= 0) && o(e, !n)
          }
          e.exports = t.default
        },
        3253:
        (e, t, n) =>{
          "use strict";
          Object.defineProperty(t, "__esModule", {
            value: !0
          });
          var r,
          o = n(9983),
          i = (r = o) && r.__esModule ? r : {
          default:
            r
          };
          t.default = i.default,
          e.exports = t.default
        },
        5251:
        (e, t, n) =>{
          "use strict";
          var r = n(7294),
          o = Symbol.for ("react.element"),
          i = Symbol.for ("react.fragment"),
          a = Object.prototype.hasOwnProperty,
          l = r.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner,
          u = {
            key: !0,
            ref: !0,
            __self: !0,
            __source: !0
          };
          function s(e, t, n) {
            var r,
            i = {
            },
            s = null,
            c = null;
            for (r in void 0 !== n && (s = "" + n), void 0 !== t.key && (s = "" + t.key), void 0 !== t.ref && (c = t.ref), t) a.call(t, r) && !u.hasOwnProperty(r) && (i[r] = t[r]);
            if (e && e.defaultProps) for (r in t = e.defaultProps) void 0=== i[r] && (i[r] = t[r]);
            return {
              $$typeof: o,
              type: e,
              key: s,
              ref: c,
              props: i,
              _owner: l.current
            }
          }
          t.jsx = s,
          t.jsxs = s
        },
        2408:
        (e, t) =>{
          "use strict";
          var n = Symbol.for ("react.element"),
          r = Symbol.for ("react.portal"),
          o = Symbol.for ("react.fragment"),
          i = Symbol.for ("react.strict_mode"),
          a = Symbol.for ("react.profiler"),
          l = Symbol.for ("react.provider"),
          u = Symbol.for ("react.context"),
          s = Symbol.for ("react.forward_ref"),
          c = Symbol.for ("react.suspense"),
          f = Symbol.for ("react.memo"),
          p = Symbol.for ("react.lazy"),
          d = Symbol.iterator;
          var h = {
            isMounted: function () {
              return !1
            },
            enqueueForceUpdate: function () {
            },
            enqueueReplaceState: function () {
            },
            enqueueSetState: function () {
            }
          },
          g = Object.assign,
          m = {
          };
          function v(e, t, n) {
            this.props = e,
            this.context = t,
            this.refs = m,
            this.updater = n || h
          }
          function y() {
          }
          function b(e, t, n) {
            this.props = e,
            this.context = t,
            this.refs = m,
            this.updater = n || h
          }
          v.prototype.isReactComponent = {
          },
          v.prototype.setState = function (e, t) {
            if ("object" != typeof e && "function" != typeof e && null != e) throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");
            this.updater.enqueueSetState(this, e, t, "setState")
          },
          v.prototype.forceUpdate = function (e) {
            this.updater.enqueueForceUpdate(this, e, "forceUpdate")
          },
          y.prototype = v.prototype;
          var w = b.prototype = new y;
          w.constructor = b,
          g(w, v.prototype),
          w.isPureReactComponent = !0;
          var x = Array.isArray,
          _ = Object.prototype.hasOwnProperty,
          k = {
            current: null
          },
          S = {
            key: !0,
            ref: !0,
            __self: !0,
            __source: !0
          };
          function C(e, t, r) {
            var o,
            i = {
            },
            a = null,
            l = null;
            if (null != t) for (o in void 0 !== t.ref && (l = t.ref), void 0 !== t.key && (a = "" + t.key), t) _.call(t, o) && !S.hasOwnProperty(o) && (i[o] = t[o]);
            var u = arguments.length - 2;
            if (1=== u) i.children = r;
             else if (1 < u) {
              for (var s = Array(u), c = 0; c < u; c++) s[c] = arguments[c + 2];
              i.children = s
            }
            if (e && e.defaultProps) for (o in u = e.defaultProps) void 0=== i[o] && (i[o] = u[o]);
            return {
              $$typeof: n,
              type: e,
              key: a,
              ref: l,
              props: i,
              _owner: k.current
            }
          }
          function E(e) {
            return "object" == typeof e && null !== e && e.$$typeof=== n
          }
          var P = /\/+/g;
          function j(e, t) {
            return "object" == typeof e && null !== e && null != e.key ? function (e) {
              var t = {
                "=": "=0",
                ":": "=2"
              };
              return "$" + e.replace(/[=:]/g, (function (e) {
                return t[e]
              }))
            }("" + e.key) : t.toString(36)
          }
          function O(e, t, o, i, a) {
            var l = typeof e;
            "undefined" !== l && "boolean" !== l || (e = null);
            var u = !1;
            if (null=== e) u = !0;
             else switch (l) {
              case "string":
              case "number":
                u = !0;
                break;
              case "object":
                switch (e.$$typeof) {
                  case n:
                  case r:
                    u = !0
                }
            }
            if (u) return a = a(u = e),
            e = ""=== i ? "." + j(u, 0) : i,
            x(a) ? (o = "", null != e && (o = e.replace(P, "$&/") + "/"), O(a, t, o, "", (function (e) {
              return e
            }))) : null != a && (E(a) && (a = function (e, t) {
              return {
                $$typeof: n,
                type: e.type,
                key: t,
                ref: e.ref,
                props: e.props,
                _owner: e._owner
              }
            }(a, o + (!a.key || u && u.key=== a.key ? "" : ("" + a.key).replace(P, "$&/") + "/") + e)), t.push(a)),
            1;
            if (u = 0, i = ""=== i ? "." : i + ":", x(e)) for (var s = 0; s < e.length; s++) {
              var c = i + j(l = e[s], s);
              u += O(l, t, o, c, a)
            } else if (c = function (e) {
              return null=== e || "object" != typeof e ? null : "function" == typeof (e = d && e[d] || e["@@iterator"]) ? e : null
            }(e), "function" == typeof c) for (e = c.call(e), s = 0; !(l = e.next()).done; ) u += O(l = l.value, t, o, c = i + j(l, s++), a);
             else if ("object"=== l) throw t = String(e),
            Error("Objects are not valid as a React child (found: " + ("[object Object]"=== t ? "object with keys {" + Object.keys(e).join(", ") + "}" : t) + "). If you meant to render a collection of children, use an array instead.");
            return u
          }
          function T(e, t, n) {
            if (null == e) return e;
            var r = [
            ],
            o = 0;
            return O(e, r, "", "", (function (e) {
              return t.call(n, e, o++)
            })),
            r
          }
          function N(e) {
            if ( - 1=== e._status) {
              var t = e._result;
              (t = t()).then((function (t) {
                0 !== e._status && - 1 !== e._status || (e._status = 1, e._result = t)
              }), (function (t) {
                0 !== e._status && - 1 !== e._status || (e._status = 2, e._result = t)
              })),
              - 1=== e._status && (e._status = 0, e._result = t)
            }
            if (1=== e._status) return e._result.default;
            throw e._result
          }
          var M = {
            current: null
          },
          F = {
            transition: null
          },
          R = {
            ReactCurrentDispatcher: M,
            ReactCurrentBatchConfig: F,
            ReactCurrentOwner: k
          };
          t.Children = {
            map: T,
            forEach: function (e, t, n) {
              T(e, (function () {
                t.apply(this, arguments)
              }), n)
            },
            count: function (e) {
              var t = 0;
              return T(e, (function () {
                t++
              })),
              t
            },
            toArray: function (e) {
              return T(e, (function (e) {
                return e
              })) || [
              ]
            },
            only: function (e) {
              if (!E(e)) throw Error("React.Children.only expected to receive a single React element child.");
              return e
            }
          },
          t.Component = v,
          t.Fragment = o,
          t.Profiler = a,
          t.PureComponent = b,
          t.StrictMode = i,
          t.Suspense = c,
          t.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED = R,
          t.cloneElement = function (e, t, r) {
            if (null == e) throw Error("React.cloneElement(...): The argument must be a React element, but you passed " + e + ".");
            var o = g({
            }, e.props),
            i = e.key,
            a = e.ref,
            l = e._owner;
            if (null != t) {
              if (void 0 !== t.ref && (a = t.ref, l = k.current), void 0 !== t.key && (i = "" + t.key), e.type && e.type.defaultProps) var u = e.type.defaultProps;
              for (s in t) _.call(t, s) && !S.hasOwnProperty(s) && (o[s] = void 0=== t[s] && void 0 !== u ? u[s] : t[s])
            }
            var s = arguments.length - 2;
            if (1=== s) o.children = r;
             else if (1 < s) {
              u = Array(s);
              for (var c = 0; c < s; c++) u[c] = arguments[c + 2];
              o.children = u
            }
            return {
              $$typeof: n,
              type: e.type,
              key: i,
              ref: a,
              props: o,
              _owner: l
            }
          },
          t.createContext = function (e) {
            return (e = {
              $$typeof: u,
              _currentValue: e,
              _currentValue2: e,
              _threadCount: 0,
              Provider: null,
              Consumer: null,
              _defaultValue: null,
              _globalName: null
            }).Provider = {
              $$typeof: l,
              _context: e
            },
            e.Consumer = e
          },
          t.createElement = C,
          t.createFactory = function (e) {
            var t = C.bind(null, e);
            return t.type = e,
            t
          },
          t.createRef = function () {
            return {
              current: null
            }
          },
          t.forwardRef = function (e) {
            return {
              $$typeof: s,
              render: e
            }
          },
          t.isValidElement = E,
          t.lazy = function (e) {
            return {
              $$typeof: p,
              _payload: {
                _status: - 1,
                _result: e
              },
              _init: N
            }
          },
          t.memo = function (e, t) {
            return {
              $$typeof: f,
              type: e,
              compare: void 0=== t ? null : t
            }
          },
          t.startTransition = function (e) {
            var t = F.transition;
            F.transition = {
            };
            try {
              e()
            } finally {
              F.transition = t
            }
          },
          t.unstable_act = function () {
            throw Error("act(...) is not supported in production builds of React.")
          },
          t.useCallback = function (e, t) {
            return M.current.useCallback(e, t)
          },
          t.useContext = function (e) {
            return M.current.useContext(e)
          },
          t.useDebugValue = function () {
          },
          t.useDeferredValue = function (e) {
            return M.current.useDeferredValue(e)
          },
          t.useEffect = function (e, t) {
            return M.current.useEffect(e, t)
          },
          t.useId = function () {
            return M.current.useId()
          },
          t.useImperativeHandle = function (e, t, n) {
            return M.current.useImperativeHandle(e, t, n)
          },
          t.useInsertionEffect = function (e, t) {
            return M.current.useInsertionEffect(e, t)
          },
          t.useLayoutEffect = function (e, t) {
            return M.current.useLayoutEffect(e, t)
          },
          t.useMemo = function (e, t) {
            return M.current.useMemo(e, t)
          },
          t.useReducer = function (e, t, n) {
            return M.current.useReducer(e, t, n)
          },
          t.useRef = function (e) {
            return M.current.useRef(e)
          },
          t.useState = function (e) {
            return M.current.useState(e)
          },
          t.useSyncExternalStore = function (e, t, n) {
            return M.current.useSyncExternalStore(e, t, n)
          },
          t.useTransition = function () {
            return M.current.useTransition()
          },
          t.version = "18.2.0"
        },
        7294: (e, t, n) =>{
          "use strict";
          e.exports = n(2408)
        },
        5893: (e, t, n) =>{
          "use strict";
          e.exports = n(5251)
        },
        7431: (e, t, n) =>{
          "use strict";
          var r = n(6331),
          o = n(478);
          e.exports = function (e) {
            var t = e || {
            },
            n = t.createElement;
            function l(e, r, o) {
              var l = e;
              return o && a.has(e) && (o = o.filter((function (e) {
                return "\n" !== e
              }))),
              t.components && i.call(t.components, e) && (l = t.components[e], t.passNode && (r.node = this)),
              n(l, r, o)
            }
            this.Compiler = function (e) {
              var i = r(l, o(e), t.prefix);
              return "root"=== e.type ? (i = "div" !== i.type || 1=== e.children.length && "element"=== e.children[0].type ? [
                i
              ] : i.props.children, n(t.Fragment || "div", {
              }, i)) : i
            }
          };
          var i = {
          }.hasOwnProperty,
          a = new Set(["table",
          "thead",
          "tbody",
          "tfoot",
          "tr",
          "th",
          "td"])
        },
        2861: (e, t, n) =>{
          "use strict";
          e.exports = function (e) {
            var t = this;
            this.Parser = function (n) {
              return r(n, Object.assign({
              }, t.data("settings"), e, {
                extensions: t.data("micromarkExtensions") || [
                ],
                mdastExtensions: t.data("fromMarkdownExtensions") || [
                ]
              }))
            }
          };
          var r = n(9671)
        },
        8818: (e, t, n) =>{
          "use strict";
          var r = n(5288);
          e.exports = function (e, t) {
            e && !e.process && (t = e, e = null);
            return e ? function (e, t) {
              return n;
              function n(n, o, i) {
                function a(e) {
                  i(e)
                }
                e.run(r(n, t), o, a)
              }
            }(e, t) : function (e) {
              return t;
              function t(t) {
                return r(t, e)
              }
            }(t)
          }
        },
        53: (e, t) =>{
          "use strict";
          function n(e, t) {
            var n = e.length;
            e.push(t);
            e: for (; 0 < n; ) {
              var r = n - 1>>> 1,
              o = e[r];
              if (!(0 < i(o, t))) break e;
              e[r] = t,
              e[n] = o,
              n = r
            }
          }
          function r(e) {
            return 0=== e.length ? null : e[0]
          }
          function o(e) {
            if (0=== e.length) return null;
            var t = e[0],
            n = e.pop();
            if (n !== t) {
              e[0] = n;
              e: for (var r = 0, o = e.length, a = o>>> 1; r < a; ) {
                var l = 2 * (r + 1) - 1,
                u = e[l],
                s = l + 1,
                c = e[s];
                if (0 > i(u, n)) s < o && 0 > i(c, u) ? (e[r] = c, e[s] = n, r = s) : (e[r] = u, e[l] = n, r = l);
                 else {
                  if (!(s < o && 0 > i(c, n))) break e;
                  e[r] = c,
                  e[s] = n,
                  r = s
                }
              }
            }
            return t
          }
          function i(e, t) {
            var n = e.sortIndex - t.sortIndex;
            return 0 !== n ? n : e.id - t.id
          }
          if ("object" == typeof performance && "function" == typeof performance.now) {
            var a = performance;
            t.unstable_now = function () {
              return a.now()
            }
          } else {
            var l = Date,
            u = l.now();
            t.unstable_now = function () {
              return l.now() - u
            }
          }
          var s = [
          ],
          c = [
          ],
          f = 1,
          p = null,
          d = 3,
          h = !1,
          g = !1,
          m = !1,
          v = "function" == typeof setTimeout ? setTimeout : null,
          y = "function" == typeof clearTimeout ? clearTimeout : null,
          b = "undefined" != typeof setImmediate ? setImmediate : null;
          function w(e) {
            for (var t = r(c); null !== t; ) {
              if (null=== t.callback) o(c);
               else {
                if (!(t.startTime <= e)) break;
                o(c),
                t.sortIndex = t.expirationTime,
                n(s, t)
              }
              t = r(c)
            }
          }
          function x(e) {
            if (m = !1, w(e), !g) if (null !== r(s)) g = !0,
            F(_);
             else {
              var t = r(c);
              null !== t && R(x, t.startTime - e)
            }
          }
          function _(e, n) {
            g = !1,
            m && (m = !1, y(E), E = - 1),
            h = !0;
            var i = d;
            try {
              for (w(n), p = r(s); null !== p && (!(p.expirationTime > n) || e && !O()); ) {
                var a = p.callback;
                if ("function" == typeof a) {
                  p.callback = null,
                  d = p.priorityLevel;
                  var l = a(p.expirationTime <= n);
                  n = t.unstable_now(),
                  "function" == typeof l ? p.callback = l : p=== r(s) && o(s),
                  w(n)
                } else o(s);
                p = r(s)
              }
              if (null !== p) var u = !0;
               else {
                var f = r(c);
                null !== f && R(x, f.startTime - n),
                u = !1
              }
              return u
            } finally {
              p = null,
              d = i,
              h = !1
            }
          }
          "undefined" != typeof navigator && void 0 !== navigator.scheduling && void 0 !== navigator.scheduling.isInputPending && navigator.scheduling.isInputPending.bind(navigator.scheduling);
          var k,
          S = !1,
          C = null,
          E = - 1,
          P = 5,
          j = - 1;
          function O() {
            return !(t.unstable_now() - j < P)
          }
          function T() {
            if (null !== C) {
              var e = t.unstable_now();
              j = e;
              var n = !0;
              try {
                n = C(!0, e)
              } finally {
                n ? k() : (S = !1, C = null)
              }
            } else S = !1
          }
          if ("function" == typeof b) k = function () {
            b(T)
          };
           else if ("undefined" != typeof MessageChannel) {
            var N = new MessageChannel,
            M = N.port2;
            N.port1.onmessage = T,
            k = function () {
              M.postMessage(null)
            }
          } else k = function () {
            v(T, 0)
          };
          function F(e) {
            C = e,
            S || (S = !0, k())
          }
          function R(e, n) {
            E = v((function () {
              e(t.unstable_now())
            }), n)
          }
          t.unstable_IdlePriority = 5,
          t.unstable_ImmediatePriority = 1,
          t.unstable_LowPriority = 4,
          t.unstable_NormalPriority = 3,
          t.unstable_Profiling = null,
          t.unstable_UserBlockingPriority = 2,
          t.unstable_cancelCallback = function (e) {
            e.callback = null
          },
          t.unstable_continueExecution = function () {
            g || h || (g = !0, F(_))
          },
          t.unstable_forceFrameRate = function (e) {
            0 > e || 125 < e ? console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported") : P = 0 < e ? Math.floor(1e3/ e) : 5
          },
          t.unstable_getCurrentPriorityLevel = function () {
            return d
          },
          t.unstable_getFirstCallbackNode = function () {
            return r(s)
          },
          t.unstable_next = function (e) {
            switch (d) {
              case 1:
              case 2:
              case 3:
                var t = 3;
                break;
              default:
                t = d
            }
            var n = d;
            d = t;
            try {
              return e()
            } finally {
              d = n
            }
          },
          t.unstable_pauseExecution = function () {
          },
          t.unstable_requestPaint = function () {
          },
          t.unstable_runWithPriority = function (e, t) {
            switch (e) {
              case 1:
              case 2:
              case 3:
              case 4:
              case 5:
                break;
              default:
                e = 3
            }
            var n = d;
            d = e;
            try {
              return t()
            } finally {
              d = n
            }
          },
          t.unstable_scheduleCallback = function (e, o, i) {
            var a = t.unstable_now();
            switch ("object" == typeof i && null !== i ? i = "number" == typeof (i = i.delay) && 0 < i ? a + i : a : i = a, e) {
              case 1:
                var l = - 1;
                break;
              case 2:
                l = 250;
                break;
              case 5:
                l = 1073741823;
                break;
              case 4:
                l = 1e4;
                break;
              default:
                l = 5e3
            }
            return e = {
              id: f++,
              callback: o,
              priorityLevel: e,
              startTime: i,
              expirationTime: l = i + l,
              sortIndex: - 1
            },
            i > a ? (e.sortIndex = i, n(c, e), null=== r(s) && e=== r(c) && (m ? (y(E), E = - 1) : m = !0, R(x, i - a))) : (e.sortIndex = l, n(s, e), g || h || (g = !0, F(_))),
            e
          },
          t.unstable_shouldYield = O,
          t.unstable_wrapCallback = function (e) {
            var t = d;
            return function () {
              var n = d;
              d = t;
              try {
                return e.apply(this, arguments)
              } finally {
                d = n
              }
            }
          }
        },
        3840: (e, t, n) =>{
          "use strict";
          e.exports = n(53)
        },
        6582: (e, t) =>{
          "use strict";
          t.parse = function (e) {
            var t = String(e || "").trim();
            return ""=== t ? [
            ] : t.split(n)
          },
          t.stringify = function (e) {
            return e.join(" ").trim()
          };
          var n = /[ \t\n\r\f]+/g
        },
        7848: (e, t, n) =>{
          var r = n(8139);
          e.exports = function (e, t) {
            var n,
            o = null;
            if (!e || "string" != typeof e) return o;
            for (var i, a, l = r(e), u = "function" == typeof t, s = 0, c = l.length; s < c; s++) i = (n = l[s]).property,
            a = n.value,
            u ? t(i, a, n) : a && (o || (o = {
            }), o[i] = a);
            return o
          }
        },
        8281: (e, t, n) =>{
          "use strict";
          var r = n(3368);
          e.exports = i,
          i.wrap = r;
          var o = [
          ].slice;
          function i() {
            var e = [
            ],
            t = {
              run: function () {
                var t = - 1,
                n = o.call(arguments, 0, - 1),
                i = arguments[arguments.length - 1];
                if ("function" != typeof i) throw new Error("Expected function as last argument, not " + i);
                function a(l) {
                  var u = e[++t],
                  s = o.call(arguments, 0),
                  c = s.slice(1),
                  f = n.length,
                  p = - 1;
                  if (l) i(l);
                   else {
                    for (; ++p < f; ) null !== c[p] && void 0 !== c[p] || (c[p] = n[p]);
                    n = c,
                    u ? r(u, a).apply(null, n) : i.apply(null, [
                      null
                    ].concat(n))
                  }
                }
                a.apply(null, [
                  null
                ].concat(n))
              },
              use: function (n) {
                if ("function" != typeof n) throw new Error("Expected `fn` to be a function, not " + n);
                return e.push(n),
                t
              }
            };
            return t
          }
        },
        3368: e=>{
          "use strict";
          var t = [
          ].slice;
          e.exports = function (e, n) {
            var r;
            return function () {
              var n,
              a = t.call(arguments, 0),
              l = e.length > a.length;
              l && a.push(o);
              try {
                n = e.apply(null, a)
              } catch (e) {
                if (l && r) throw e;
                return o(e)
              }
              l || (n && "function" == typeof n.then ? n.then(i, o) : n instanceof Error ? o(n) : i(n))
            };
            function o() {
              r || (r = !0, n.apply(null, arguments))
            }
            function i(e) {
              o(null, e)
            }
          }
        },
        8835: (e, t, n) =>{
          "use strict";
          var r = n(8869),
          o = n(8738),
          i = n(4470),
          a = n(8568),
          l = n(8281),
          u = n(939);
          e.exports = function e() {
            var t,
            n = [
            ],
            o = l(),
            y = {
            },
            b = - 1;
            return w.data = function (e, n) {
              if ("string" == typeof e) return 2=== arguments.length ? (g("data", t), y[e] = n, w) : c.call(y, e) && y[e] || null;
              if (e) return g("data", t),
              y = e,
              w;
              return y
            },
            w.freeze = x,
            w.attachers = n,
            w.use = function (e) {
              var r;
              if (g("use", t), null == e);
               else if ("function" == typeof e) c.apply(null, arguments);
               else {
                if ("object" != typeof e) throw new Error("Expected usable value, not `" + e + "`");
                "length"in e ? u(e) : o(e)
              }
              r && (y.settings = i(y.settings || {
              }, r));
              return w;
              function o(e) {
                u(e.plugins),
                e.settings && (r = i(r || {
                }, e.settings))
              }
              function l(e) {
                if ("function" == typeof e) c(e);
                 else {
                  if ("object" != typeof e) throw new Error("Expected usable value, not `" + e + "`");
                  "length"in e ? c.apply(null, e) : o(e)
                }
              }
              function u(e) {
                var t = - 1;
                if (null == e);
                 else {
                  if ("object" != typeof e || !("length"in e)) throw new Error("Expected a list of plugins, not `" + e + "`");
                  for (; ++t < e.length; ) l(e[t])
                }
              }
              function c(e, t) {
                var r = _(e);
                r ? (a(r[1]) && a(t) && (t = i(!0, r[1], t)), r[1] = t) : n.push(s.call(arguments))
              }
            },
            w.parse = function (e) {
              var t,
              n = u(e);
              if (x(), d("parse", t = w.Parser), p(t, "parse")) return new t(String(n), n).parse();
              return t(String(n), n)
            },
            w.stringify = function (e, t) {
              var n,
              r = u(t);
              if (x(), h("stringify", n = w.Compiler), m(e), p(n, "compile")) return new n(e, r).compile();
              return n(e, r)
            },
            w.run = k,
            w.runSync = function (e, t) {
              var n,
              o;
              return k(e, t, i),
              v("runSync", "run", o),
              n;
              function i(e, t) {
                o = !0,
                n = t,
                r(e)
              }
            },
            w.process = S,
            w.processSync = function (e) {
              var t,
              n;
              return x(),
              d("processSync", w.Parser),
              h("processSync", w.Compiler),
              S(t = u(e), o),
              v("processSync", "process", n),
              t;
              function o(e) {
                n = !0,
                r(e)
              }
            },
            w;
            function w() {
              for (var t = e(), r = - 1; ++r < n.length; ) t.use.apply(null, n[r]);
              return t.data(i(!0, {
              }, y)),
              t
            }
            function x() {
              var e,
              r;
              if (t) return w;
              for (; ++b < n.length; ) !1 !== (e = n[b]) [1] && (!0=== e[1] && (e[1] = void 0), "function" == typeof (r = e[0].apply(w, e.slice(1))) && o.use(r));
              return t = !0,
              b = 1/ 0,
              w
            }
            function _(e) {
              for (var t = - 1; ++t < n.length; ) if (n[t][0]=== e) return n[t]
            }
            function k(e, t, n) {
              if (m(e), x(), n || "function" != typeof t || (n = t, t = null), !n) return new Promise(r);
              function r(r, i) {
                o.run(e, u(t), (function (t, o, a) {
                  o = o || e,
                  t ? i(t) : r ? r(o) : n(null, o, a)
                }))
              }
              r(null, n)
            }
            function S(e, t) {
              if (x(), d("process", w.Parser), h("process", w.Compiler), !t) return new Promise(n);
              function n(n, r) {
                var o = u(e);
                f.run(w, {
                  file: o
                }, (function (e) {
                  e ? r(e) : n ? n(o) : t(null, o)
                }))
              }
              n(null, t)
            }
          }().freeze();
          var s = [
          ].slice,
          c = {
          }.hasOwnProperty,
          f = l().use((function (e, t) {
            t.tree = e.parse(t.file)
          })).use((function (e, t, n) {
            e.run(t.tree, t.file, (function (e, r, o) {
              e ? n(e) : (t.tree = r, t.file = o, n())
            }))
          })).use((function (e, t) {
            var n = e.stringify(t.tree, t.file);
            null == n || ("string" == typeof n || o(n) ? ("value"in t.file && (t.file.value = n), t.file.contents = n) : t.file.result = n)
          }));
          function p(e, t) {
            return "function" == typeof e && e.prototype && (function (e) {
              var t;
              for (t in e) return !0;
              return !1
            }(e.prototype) || t in e.prototype)
          }
          function d(e, t) {
            if ("function" != typeof t) throw new Error("Cannot `" + e + "` without `Parser`")
          }
          function h(e, t) {
            if ("function" != typeof t) throw new Error("Cannot `" + e + "` without `Compiler`")
          }
          function g(e, t) {
            if (t) throw new Error("Cannot invoke `" + e + "` on a frozen processor.\nCreate a new processor first, by invoking it: use `processor()` instead of `processor`.")
          }
          function m(e) {
            if (!e || "string" != typeof e.type) throw new Error("Expected node, got `" + e + "`")
          }
          function v(e, t, n) {
            if (!n) throw new Error("`" + e + "` finished async. Use `" + t + "` instead")
          }
        },
        8568: e=>{
          "use strict";
          e.exports = e=>{
            if ("[object Object]" !== Object.prototype.toString.call(e)) return !1;
            var t = Object.getPrototypeOf(e);
            return null=== t || t=== Object.prototype
          }
        },
        914: e=>{
          "use strict";
          e.exports = function (e, t, n) {
            var r;
            null != n || "object" == typeof t && !Array.isArray(t) || (n = t, t = {
            });
            r = Object.assign({
              type: String(e)
            }, t),
            Array.isArray(n) ? r.children = n : null != n && (r.value = String(n));
            return r
          }
        },
        1744: e=>{
          "use strict";
          e.exports = function (e) {
            return !(e && e.position && e.position.start && e.position.start.line && e.position.start.column && e.position.end && e.position.end.line && e.position.end.column)
          }
        },
        8145: e=>{
          "use strict";
          function t(e) {
            if (null == e) return n;
            if ("string" == typeof e) return function (e) {
              return t;
              function t(t) {
                return Boolean(t && t.type=== e)
              }
            }(e);
            if ("object" == typeof e) return "length"in e ? function (e) {
              var n = [
              ],
              r = - 1;
              for (; ++r < e.length; ) n[r] = t(e[r]);
              return o;
              function o() {
                for (var e = - 1; ++e < n.length; ) if (n[e].apply(this, arguments)) return !0;
                return !1
              }
            }(e) : function (e) {
              return t;
              function t(t) {
                var n;
                for (n in e) if (t[n] !== e[n]) return !1;
                return !0
              }
            }(e);
            if ("function" == typeof e) return e;
            throw new Error("Expected function, string, or object as test")
          }
          function n() {
            return !0
          }
          e.exports = t
        },
        7361: e=>{
          "use strict";
          var t = o("start"),
          n = o("end");
          function r(e) {
            return {
              start: t(e),
              end: n(e)
            }
          }
          function o(e) {
            return t.displayName = e,
            t;
            function t(t) {
              var n = t && t.position && t.position[e] || {
              };
              return {
                line: n.line || null,
                column: n.column || null,
                offset: isNaN(n.offset) ? null : n.offset
              }
            }
          }
          e.exports = r,
          r.start = t,
          r.end = n
        },
        5432: e=>{
          "use strict";
          var t = {
          }.hasOwnProperty;
          function n(e) {
            return e && "object" == typeof e || (e = {
            }),
            o(e.line) + ":" + o(e.column)
          }
          function r(e) {
            return e && "object" == typeof e || (e = {
            }),
            n(e.start) + "-" + n(e.end)
          }
          function o(e) {
            return e && "number" == typeof e ? e : 1
          }
          e.exports = function (e) {
            if (!e || "object" != typeof e) return "";
            if (t.call(e, "position") || t.call(e, "type")) return r(e.position);
            if (t.call(e, "start") || t.call(e, "end")) return r(e);
            if (t.call(e, "line") || t.call(e, "column")) return n(e);
            return ""
          }
        },
        9294: (e, t, n) =>{
          "use strict";
          e.exports = a;
          var r = n(1743),
          o = "skip",
          i = !1;
          function a(e, t, n, a) {
            var u;
            function s(e, r, c) {
              var f,
              p = [
              ];
              return (t && !u(e, r, c[c.length - 1] || null) || (p = l(n(e, c))) [0] !== i) && e.children && p[0] !== o ? (f = l(function (e, t) {
                var n,
                r = - 1,
                o = a ? - 1 : 1,
                l = (a ? e.length : r) + o;
                for (; l > r && l < e.length; ) {
                  if ((n = s(e[l], l, t)) [0]=== i) return n;
                  l = "number" == typeof n[1] ? n[1] : l + o
                }
              }(e.children, c.concat(e))), f[0]=== i ? f : p) : p
            }
            "function" == typeof t && "function" != typeof n && (a = n, n = t, t = null),
            u = r(t),
            s(e, null, [
            ])
          }
          function l(e) {
            return null !== e && "object" == typeof e && "length"in e ? e : "number" == typeof e ? [
              true,
              e
            ] : [
              e
            ]
          }
          a.CONTINUE = true,
          a.SKIP = o,
          a.EXIT = i
        },
        1743: e=>{
          "use strict";
          function t(e) {
            if ("string" == typeof e) return function (e) {
              return t;
              function t(t) {
                return Boolean(t && t.type=== e)
              }
            }(e);
            if (null == e) return o;
            if ("object" == typeof e) return ("length"in e ? r : n) (e);
            if ("function" == typeof e) return e;
            throw new Error("Expected function, string, or object as test")
          }
          function n(e) {
            return function (t) {
              var n;
              for (n in e) if (t[n] !== e[n]) return !1;
              return !0
            }
          }
          function r(e) {
            var n = function (e) {
              for (var n = [
              ], r = e.length, o = - 1; ++o < r; ) n[o] = t(e[o]);
              return n
            }(e),
            r = n.length;
            return function () {
              var e = - 1;
              for (; ++e < r; ) if (n[e].apply(this, arguments)) return !0;
              return !1
            }
          }
          function o() {
            return !0
          }
          e.exports = t
        },
        2854: (e, t, n) =>{
          "use strict";
          e.exports = l;
          var r = n(9294),
          o = r.CONTINUE,
          i = r.SKIP,
          a = r.EXIT;
          function l(e, t, n, o) {
            "function" == typeof t && "function" != typeof n && (o = n, n = t, t = null),
            r(e, t, (function (e, t) {
              var r = t[t.length - 1],
              o = r ? r.children.indexOf(e) : null;
              return n(e, o, r)
            }), o)
          }
          l.CONTINUE = o,
          l.SKIP = i,
          l.EXIT = a
        },
        734: (e, t, n) =>{
          "use strict";
          var r = n(5432);
          function o() {
          }
          e.exports = a,
          o.prototype = Error.prototype,
          a.prototype = new o;
          var i = a.prototype;
          function a(e, t, n) {
            var o,
            i,
            a;
            "string" == typeof t && (n = t, t = null),
            o = function (e) {
              var t,
              n = [
                null,
                null
              ];
              "string" == typeof e && ( - 1=== (t = e.indexOf(":")) ? n[1] = e : (n[0] = e.slice(0, t), n[1] = e.slice(t + 1)));
              return n
            }(n),
            i = r(t) || "1:1",
            a = {
              start: {
                line: null,
                column: null
              },
              end: {
                line: null,
                column: null
              }
            },
            t && t.position && (t = t.position),
            t && (t.start ? (a = t, t = t.start) : a.start = t),
            e.stack && (this.stack = e.stack, e = e.message),
            this.message = e,
            this.name = i,
            this.reason = e,
            this.line = t ? t.line : null,
            this.column = t ? t.column : null,
            this.location = a,
            this.source = o[0],
            this.ruleId = o[1]
          }
          i.file = "",
          i.name = "",
          i.reason = "",
          i.message = "",
          i.stack = "",
          i.fatal = null,
          i.column = null,
          i.line = null
        },
        939: (e, t, n) =>{
          "use strict";
          e.exports = n(5905)
        },
        5442: (e, t, n) =>{
          "use strict";
          var r = n(8064),
          o = n(4228),
          i = n(8738);
          e.exports = u;
          var a = {
          }.hasOwnProperty,
          l = [
            "history",
            "path",
            "basename",
            "stem",
            "extname",
            "dirname"
          ];
          function u(e) {
            var t,
            n;
            if (e) {
              if ("string" == typeof e || i(e)) e = {
                contents: e
              };
               else if ("message"in e && "messages"in e) return e
            } else e = {
            };
            if (!(this instanceof u)) return new u(e);
            for (this.data = {
            }, this.messages = [
            ], this.history = [
            ], this.cwd = o.cwd(), n = - 1; ++n < l.length; ) t = l[n],
            a.call(e, t) && (this[t] = e[t]);
            for (t in e) l.indexOf(t) < 0 && (this[t] = e[t])
          }
          function s(e, t) {
            if (e && e.indexOf(r.sep) > - 1) throw new Error("`" + t + "` cannot be a path: did not expect `" + r.sep + "`")
          }
          function c(e, t) {
            if (!e) throw new Error("`" + t + "` cannot be empty")
          }
          function f(e, t) {
            if (!e) throw new Error("Setting `" + t + "` requires `path` to be set too")
          }
          u.prototype.toString = function (e) {
            return (this.contents || "").toString(e)
          },
          Object.defineProperty(u.prototype, "path", {
            get: function () {
              return this.history[this.history.length - 1]
            },
            set: function (e) {
              c(e, "path"),
              this.path !== e && this.history.push(e)
            }
          }),
          Object.defineProperty(u.prototype, "dirname", {
            get: function () {
              return "string" == typeof this.path ? r.dirname(this.path) : void 0
            },
            set: function (e) {
              f(this.path, "dirname"),
              this.path = r.join(e || "", this.basename)
            }
          }),
          Object.defineProperty(u.prototype, "basename", {
            get: function () {
              return "string" == typeof this.path ? r.basename(this.path) : void 0
            },
            set: function (e) {
              c(e, "basename"),
              s(e, "basename"),
              this.path = r.join(this.dirname || "", e)
            }
          }),
          Object.defineProperty(u.prototype, "extname", {
            get: function () {
              return "string" == typeof this.path ? r.extname(this.path) : void 0
            },
            set: function (e) {
              if (s(e, "extname"), f(this.path, "extname"), e) {
                if (46 !== e.charCodeAt(0)) throw new Error("`extname` must start with `.`");
                if (e.indexOf(".", 1) > - 1) throw new Error("`extname` cannot contain multiple dots")
              }
              this.path = r.join(this.dirname, this.stem + (e || ""))
            }
          }),
          Object.defineProperty(u.prototype, "stem", {
            get: function () {
              return "string" == typeof this.path ? r.basename(this.path, this.extname) : void 0
            },
            set: function (e) {
              c(e, "stem"),
              s(e, "stem"),
              this.path = r.join(this.dirname || "", e + (this.extname || ""))
            }
          })
        },
        5905: (e, t, n) =>{
          "use strict";
          var r = n(734),
          o = n(5442);
          e.exports = o,
          o.prototype.message = function (e, t, n) {
            var o = new r(e, t, n);
            this.path && (o.name = this.path + ":" + o.name, o.file = this.path);
            return o.fatal = !1,
            this.messages.push(o),
            o
          },
          o.prototype.info = function () {
            var e = this.message.apply(this, arguments);
            return e.fatal = null,
            e
          },
          o.prototype.fail = function () {
            var e = this.message.apply(this, arguments);
            throw e.fatal = !0,
            e
          }
        },
        8064: (e, t) =>{
          "use strict";
          function n(e) {
            var t,
            n;
            return r(e),
            t = 47=== e.charCodeAt(0),
            n = function (e, t) {
              var n,
              r,
              o = "",
              i = 0,
              a = - 1,
              l = 0,
              u = - 1;
              for (; ++u <= e.length; ) {
                if (u < e.length) n = e.charCodeAt(u);
                 else {
                  if (47=== n) break;
                  n = 47
                }
                if (47=== n) {
                  if (a=== u - 1 || 1=== l);
                   else if (a !== u - 1 && 2=== l) {
                    if (o.length < 2 || 2 !== i || 46 !== o.charCodeAt(o.length - 1) || 46 !== o.charCodeAt(o.length - 2)) if (o.length > 2) {
                      if ((r = o.lastIndexOf("/")) !== o.length - 1) {
                        r < 0 ? (o = "", i = 0) : i = (o = o.slice(0, r)).length - 1 - o.lastIndexOf("/"),
                        a = u,
                        l = 0;
                        continue
                      }
                    } else if (o.length) {
                      o = "",
                      i = 0,
                      a = u,
                      l = 0;
                      continue
                    }
                    t && (o = o.length ? o + "/.." : "..", i = 2)
                  } else o.length ? o += "/" + e.slice(a + 1, u) : o = e.slice(a + 1, u),
                  i = u - a - 1;
                  a = u,
                  l = 0
                } else 46=== n && l > - 1 ? l++ : l = - 1
              }
              return o
            }(e, !t),
            n.length || t || (n = "."),
            n.length && 47=== e.charCodeAt(e.length - 1) && (n += "/"),
            t ? "/" + n : n
          }
          function r(e) {
            if ("string" != typeof e) throw new TypeError("Path must be a string. Received " + JSON.stringify(e))
          }
          t.basename = function (e, t) {
            var n,
            o,
            i,
            a,
            l = 0,
            u = - 1;
            if (void 0 !== t && "string" != typeof t) throw new TypeError('"ext" argument must be a string');
            if (r(e), n = e.length, void 0=== t || !t.length || t.length > e.length) {
              for (; n--; ) if (47=== e.charCodeAt(n)) {
                if (i) {
                  l = n + 1;
                  break
                }
              } else u < 0 && (i = !0, u = n + 1);
              return u < 0 ? "" : e.slice(l, u)
            }
            if (t=== e) return "";
            o = - 1,
            a = t.length - 1;
            for (; n--; ) if (47=== e.charCodeAt(n)) {
              if (i) {
                l = n + 1;
                break
              }
            } else o < 0 && (i = !0, o = n + 1),
            a > - 1 && (e.charCodeAt(n) === t.charCodeAt(a--) ? a < 0 && (u = n) : (a = - 1, u = o));
            l=== u ? u = o : u < 0 && (u = e.length);
            return e.slice(l, u)
          },
          t.dirname = function (e) {
            var t,
            n,
            o;
            if (r(e), !e.length) return ".";
            t = - 1,
            o = e.length;
            for (; --o; ) if (47=== e.charCodeAt(o)) {
              if (n) {
                t = o;
                break
              }
            } else n || (n = !0);
            return t < 0 ? 47=== e.charCodeAt(0) ? "/" : "." : 1=== t && 47=== e.charCodeAt(0) ? "//" : e.slice(0, t)
          },
          t.extname = function (e) {
            var t,
            n,
            o,
            i = - 1,
            a = 0,
            l = - 1,
            u = 0;
            r(e),
            o = e.length;
            for (; o--; ) if (47 !== (n = e.charCodeAt(o))) l < 0 && (t = !0, l = o + 1),
            46=== n ? i < 0 ? i = o : 1 !== u && (u = 1) : i > - 1 && (u = - 1);
             else if (t) {
              a = o + 1;
              break
            }
            if (i < 0 || l < 0 || 0=== u || 1=== u && i=== l - 1 && i=== a + 1) return "";
            return e.slice(i, l)
          },
          t.join = function () {
            var e,
            t = - 1;
            for (; ++t < arguments.length; ) r(arguments[t]),
            arguments[t] && (e = void 0=== e ? arguments[t] : e + "/" + arguments[t]);
            return void 0=== e ? "." : n(e)
          },
          t.sep = "/"
        },
        4228: (e, t) =>{
          "use strict";
          t.cwd = function () {
            return "/"
          }
        },
        2473: e=>{
          "use strict";
          var t = function () {
          };
          e.exports = t
        },
        7529: e=>{
          e.exports = function () {
            for (var e = {
            }, n = 0; n < arguments.length; n++) {
              var r = arguments[n];
              for (var o in r) t.call(r, o) && (e[o] = r[o])
            }
            return e
          };
          var t = Object.prototype.hasOwnProperty
        },
        2706: (e, t, n) =>{
          "use strict";
          e.exports = n.p + "static/stage_2_75.jpg"
        },
        4090: (e, t, n) =>{
          "use strict";
          e.exports = n.p + "static/stage_2_animal_city.jpg"
        },
        8212: (e, t, n) =>{
          "use strict";
          e.exports = n.p + "static/stage_2_animal_island.jpg"
        },
        7054: (e, t, n) =>{
          "use strict";
          e.exports = n.p + "static/stage_2_animal_village.jpg"
        },
        3012: (e, t, n) =>{
          "use strict";
          e.exports = n.p + "static/stage_2_balloonfight.jpg"
        },
        3942: (e, t, n) =>{
          "use strict";
          e.exports = n.p + "static/stage_2_battlefield.jpg"
        },
        2883: (e, t, n) =>{
          "use strict";
          e.exports = n.p + "static/stage_2_battlefieldl.jpg"
        },
        6470: (e, t, n) =>{
          "use strict";
          e.exports = n.p + "static/stage_2_bayo_clock.jpg"
        },
        5935: (e, t, n) =>{
          "use strict";
          e.exports = n.p + "static/stage_2_bossstage_final2.jpg"
        },
        7411: (e, t, n) =>{
          "use strict";
          e.exports = n.p + "static/stage_2_brave_altar.jpg"
        },
        3569: (e, t, n) =>{
          "use strict";
          e.exports = n.p + "static/stage_2_buddy_spiral.jpg"
        },
        1570: (e, t, n) =>{
          "use strict";
          e.exports = n.p + "static/stage_2_demon_dojo.jpg"
        },
        6201: (e, t, n) =>{
          "use strict";
          e.exports = n.p + "static/stage_2_dk_jungle.jpg"
        },
        2492: (e, t, n) =>{
          "use strict";
          e.exports = n.p + "static/stage_2_dk_lodge.jpg"
        },
        9352: (e, t, n) =>{
          "use strict";
          e.exports = n.p + "static/stage_2_dk_waterfall.jpg"
        },
        4724: (e, t, n) =>{
          "use strict";
          e.exports = n.p + "static/stage_2_dolly_stadium.jpg"
        },
        9502: (e, t, n) =>{
          "use strict";
          e.exports = n.p + "static/stage_2_dracula_castle.jpg"
        },
        2970: (e, t, n) =>{
          "use strict";
          e.exports = n.p + "static/stage_2_duckhunt.jpg"
        },
        8290: (e, t, n) =>{
          "use strict";
          e.exports = n.p + "static/stage_2_end.jpg"
        },
        6137: (e, t, n) =>{
          "use strict";
          e.exports = n.p + "static/stage_2_fe_arena.jpg"
        },
        1252: (e, t, n) =>{
          "use strict";
          e.exports = n.p + "static/stage_2_fe_colloseum.jpg"
        },
        1421: (e, t, n) =>{
          "use strict";
          e.exports = n.p + "static/stage_2_fe_shrine.jpg"
        },
        1091: (e, t, n) =>{
          "use strict";
          e.exports = n.p + "static/stage_2_fe_siege.jpg"
        },
        8696: (e, t, n) =>{
          "use strict";
          e.exports = n.p + "static/stage_2_ff_cave.jpg"
        },
        8272: (e, t, n) =>{
          "use strict";
          e.exports = n.p + "static/stage_2_ff_midgar.jpg"
        },
        1207: (e, t, n) =>{
          "use strict";
          e.exports = n.p + "static/stage_2_flatzonex.jpg"
        },
        2771: (e, t, n) =>{
          "use strict";
          e.exports = n.p + "static/stage_2_fox_corneria.jpg"
        },
        2878: (e, t, n) =>{
          "use strict";
          e.exports = n.p + "static/stage_2_fox_lylatcruise.jpg"
        },
        8655: (e, t, n) =>{
          "use strict";
          e.exports = n.p + "static/stage_2_fox_venom.jpg"
        },
        3384: (e, t, n) =>{
          "use strict";
          e.exports = n.p + "static/stage_2_fzero_bigblue.jpg"
        },
        1913: (e, t, n) =>{
          "use strict";
          e.exports = n.p + "static/stage_2_fzero_mutecity3ds.jpg"
        },
        5509: (e, t, n) =>{
          "use strict";
          e.exports = n.p + "static/stage_2_fzero_porttown.jpg"
        },
        5348: (e, t, n) =>{
          "use strict";
          e.exports = n.p + "static/stage_2_icarus_angeland.jpg"
        },
        7557: (e, t, n) =>{
          "use strict";
          e.exports = n.p + "static/stage_2_icarus_skyworld.jpg"
        },
        1674: (e, t, n) =>{
          "use strict";
          e.exports = n.p + "static/stage_2_icarus_uprising.jpg"
        },
        6676: (e, t, n) =>{
          "use strict";
          e.exports = n.p + "static/stage_2_ice_top.jpg"
        },
        4749: (e, t, n) =>{
          "use strict";
          e.exports = n.p + "static/stage_2_jack_mementoes.jpg"
        },
        2695: (e, t, n) =>{
          "use strict";
          e.exports = n.p + "static/stage_2_kart_circuitfor.jpg"
        },
        4301: (e, t, n) =>{
          "use strict";
          e.exports = n.p + "static/stage_2_kart_circuitx.jpg"
        },
        8415: (e, t, n) =>{
          "use strict";
          e.exports = n.p + "static/stage_2_kirby_cave.jpg"
        },
        5464: (e, t, n) =>{
          "use strict";
          e.exports = n.p + "static/stage_2_kirby_fountain.jpg"
        },
        3595: (e, t, n) =>{
          "use strict";
          e.exports = n.p + "static/stage_2_kirby_gameboy.jpg"
        },
        6339: (e, t, n) =>{
          "use strict";
          e.exports = n.p + "static/stage_2_kirby_greens.jpg"
        },
        7194: (e, t, n) =>{
          "use strict";
          e.exports = n.p + "static/stage_2_kirby_halberd.jpg"
        },
        4988: (e, t, n) =>{
          "use strict";
          e.exports = n.p + "static/stage_2_kirby_pupupu64.jpg"
        },
        5951: (e, t, n) =>{
          "use strict";
          e.exports = n.p + "static/stage_2_luigimansion.jpg"
        },
        183: (e, t, n) =>{
          "use strict";
          e.exports = n.p + "static/stage_2_mario_3dland.jpg"
        },
        4611: (e, t, n) =>{
          "use strict";
          e.exports = n.p + "static/stage_2_mario_castle64.jpg"
        },
        6682: (e, t, n) =>{
          "use strict";
          e.exports = n.p + "static/stage_2_mario_castledx.jpg"
        },
        3882: (e, t, n) =>{
          "use strict";
          e.exports = n.p + "static/stage_2_mario_dolpic.jpg"
        },
        4727: (e, t, n) =>{
          "use strict";
          e.exports = n.p + "static/stage_2_mario_galaxy.jpg"
        },
        5751: (e, t, n) =>{
          "use strict";
          e.exports = n.p + "static/stage_2_mario_maker+us.jpg"
        },
        282: (e, t, n) =>{
          "use strict";
          e.exports = n.p + "static/stage_2_mario_newbros2.jpg"
        },
        6482: (e, t, n) =>{
          "use strict";
          e.exports = n.p + "static/stage_2_mario_odyssey.jpg"
        },
        9779: (e, t, n) =>{
          "use strict";
          e.exports = n.p + "static/stage_2_mario_paper.jpg"
        },
        8189: (e, t, n) =>{
          "use strict";
          e.exports = n.p + "static/stage_2_mario_past64.jpg"
        },
        6897: (e, t, n) =>{
          "use strict";
          e.exports = n.p + "static/stage_2_mario_pastusa.jpg"
        },
        288: (e, t, n) =>{
          "use strict";
          e.exports = n.p + "static/stage_2_mario_pastx.jpg"
        },
        6259: (e, t, n) =>{
          "use strict";
          e.exports = n.p + "static/stage_2_mario_rainbow.jpg"
        },
        6731: (e, t, n) =>{
          "use strict";
          e.exports = n.p + "static/stage_2_mario_uworld.jpg"
        },
        3510: (e, t, n) =>{
          "use strict";
          e.exports = n.p + "static/stage_2_mariobros.jpg"
        },
        3426: (e, t, n) =>{
          "use strict";
          e.exports = n.p + "static/stage_2_metroid_kraid.jpg"
        },
        3202: (e, t, n) =>{
          "use strict";
          e.exports = n.p + "static/stage_2_metroid_norfair.jpg"
        },
        3224: (e, t, n) =>{
          "use strict";
          e.exports = n.p + "static/stage_2_metroid_orpheon.jpg"
        },
        8904: (e, t, n) =>{
          "use strict";
          e.exports = n.p + "static/stage_2_metroid_zebesdx.jpg"
        },
        463: (e, t, n) =>{
          "use strict";
          e.exports = n.p + "static/stage_2_mg_shadowmoses.jpg"
        },
        9922: (e, t, n) =>{
          "use strict";
          e.exports = n.p + "static/stage_2_mother_fourside.jpg"
        },
        6708: (e, t, n) =>{
          "use strict";
          e.exports = n.p + "static/stage_2_mother_magicant.jpg"
        },
        7682: (e, t, n) =>{
          "use strict";
          e.exports = n.p + "static/stage_2_mother_newpork.jpg"
        },
        4117: (e, t, n) =>{
          "use strict";
          e.exports = n.p + "static/stage_2_mother_onett.jpg"
        },
        1149: (e, t, n) =>{
          "use strict";
          e.exports = n.p + "static/stage_2_nintendogs.jpg"
        },
        3692: (e, t, n) =>{
          "use strict";
          e.exports = n.p + "static/stage_2_pac_land.jpg"
        },
        9129: (e, t, n) =>{
          "use strict";
          e.exports = n.p + "static/stage_2_pickel_world.jpg"
        },
        6146: (e, t, n) =>{
          "use strict";
          e.exports = n.p + "static/stage_2_pictochat.jpg"
        },
        653: (e, t, n) =>{
          "use strict";
          e.exports = n.p + "static/stage_2_pikmin_garden.jpg"
        },
        4894: (e, t, n) =>{
          "use strict";
          e.exports = n.p + "static/stage_2_pikmin_planet.jpg"
        },
        5358: (e, t, n) =>{
          "use strict";
          e.exports = n.p + "static/stage_2_pilotwings.jpg"
        },
        2823: (e, t, n) =>{
          "use strict";
          e.exports = n.p + "static/stage_2_plankton.jpg"
        },
        326: (e, t, n) =>{
          "use strict";
          e.exports = n.p + "static/stage_2_poke_kalos.jpg"
        },
        2237: (e, t, n) =>{
          "use strict";
          e.exports = n.p + "static/stage_2_poke_stadium.jpg"
        },
        5657: (e, t, n) =>{
          "use strict";
          e.exports = n.p + "static/stage_2_poke_stadium2.jpg"
        },
        3288: (e, t, n) =>{
          "use strict";
          e.exports = n.p + "static/stage_2_poke_tengam.jpg"
        },
        2913: (e, t, n) =>{
          "use strict";
          e.exports = n.p + "static/stage_2_poke_tower.jpg"
        },
        270: (e, t, n) =>{
          "use strict";
          e.exports = n.p + "static/stage_2_poke_unova.jpg"
        },
        1443: (e, t, n) =>{
          "use strict";
          e.exports = n.p + "static/stage_2_poke_yamabuki.jpg"
        },
        9238: (e, t, n) =>{
          "use strict";
          e.exports = n.p + "static/stage_2_punchoutsb.jpg"
        },
        7448: (e, t, n) =>{
          "use strict";
          e.exports = n.p + "static/stage_2_rock_wily.jpg"
        },
        7690: (e, t, n) =>{
          "use strict";
          e.exports = n.p + "static/stage_2_sf_suzaku.jpg"
        },
        5892: (e, t, n) =>{
          "use strict";
          e.exports = n.p + "static/stage_2_sonic_greenhill.jpg"
        },
        6657: (e, t, n) =>{
          "use strict";
          e.exports = n.p + "static/stage_2_sonic_windyhill.jpg"
        },
        590: (e, t, n) =>{
          "use strict";
          e.exports = n.p + "static/stage_2_spla_parking.jpg"
        },
        2647: (e, t, n) =>{
          "use strict";
          e.exports = n.p + "static/stage_2_streetpass.jpg"
        },
        283: (e, t, n) =>{
          "use strict";
          e.exports = n.p + "static/stage_2_tantan_spring.jpg"
        },
        7984: (e, t, n) =>{
          "use strict";
          e.exports = n.p + "static/stage_2_tomodachi.jpg"
        },
        8557: (e, t, n) =>{
          "use strict";
          e.exports = n.p + "static/stage_2_trail_castle.jpg"
        },
        6445: (e, t, n) =>{
          "use strict";
          e.exports = n.p + "static/stage_2_training.jpg"
        },
        8852: (e, t, n) =>{
          "use strict";
          e.exports = n.p + "static/stage_2_wario_gamer.jpg"
        },
        3394: (e, t, n) =>{
          "use strict";
          e.exports = n.p + "static/stage_2_wario_madein.jpg"
        },
        5530: (e, t, n) =>{
          "use strict";
          e.exports = n.p + "static/stage_2_wiifit.jpg"
        },
        1834: (e, t, n) =>{
          "use strict";
          e.exports = n.p + "static/stage_2_wreckingcrew.jpg"
        },
        1322: (e, t, n) =>{
          "use strict";
          e.exports = n.p + "static/stage_2_wufuisland.jpg"
        },
        1860: (e, t, n) =>{
          "use strict";
          e.exports = n.p + "static/stage_2_xeno_alst.jpg"
        },
        9663: (e, t, n) =>{
          "use strict";
          e.exports = n.p + "static/stage_2_xeno_gaur.jpg"
        },
        4598: (e, t, n) =>{
          "use strict";
          e.exports = n.p + "static/stage_2_yoshi_cartboard.jpg"
        },
        1291: (e, t, n) =>{
          "use strict";
          e.exports = n.p + "static/stage_2_yoshi_island.jpg"
        },
        3147: (e, t, n) =>{
          "use strict";
          e.exports = n.p + "static/stage_2_yoshi_story.jpg"
        },
        1353: (e, t, n) =>{
          "use strict";
          e.exports = n.p + "static/stage_2_yoshi_yoster.jpg"
        },
        1855: (e, t, n) =>{
          "use strict";
          e.exports = n.p + "static/stage_2_zelda_gerudo.jpg"
        },
        3796: (e, t, n) =>{
          "use strict";
          e.exports = n.p + "static/stage_2_zelda_greatbay.jpg"
        },
        775: (e, t, n) =>{
          "use strict";
          e.exports = n.p + "static/stage_2_zelda_hyrule.jpg"
        },
        6203: (e, t, n) =>{
          "use strict";
          e.exports = n.p + "static/stage_2_zelda_oldin.jpg"
        },
        8504: (e, t, n) =>{
          "use strict";
          e.exports = n.p + "static/stage_2_zelda_pirates.jpg"
        },
        5990: (e, t, n) =>{
          "use strict";
          e.exports = n.p + "static/stage_2_zelda_skyward.jpg"
        },
        5601: (e, t, n) =>{
          "use strict";
          e.exports = n.p + "static/stage_2_zelda_temple.jpg"
        },
        3580: (e, t, n) =>{
          "use strict";
          e.exports = n.p + "static/stage_2_zelda_tower.jpg"
        },
        3550: (e, t, n) =>{
          "use strict";
          e.exports = n.p + "static/stage_2_zelda_train.jpg"
        },
        9640: e=>{
          "use strict";
          e.exports = JSON.parse('{"classId":"classID","dataType":"datatype","itemId":"itemID","strokeDashArray":"strokeDasharray","strokeDashOffset":"strokeDashoffset","strokeLineCap":"strokeLinecap","strokeLineJoin":"strokeLinejoin","strokeMiterLimit":"strokeMiterlimit","typeOf":"typeof","xLinkActuate":"xlinkActuate","xLinkArcRole":"xlinkArcrole","xLinkHref":"xlinkHref","xLinkRole":"xlinkRole","xLinkShow":"xlinkShow","xLinkTitle":"xlinkTitle","xLinkType":"xlinkType","xmlnsXLink":"xmlnsXlink"}')
        },
        6: e=>{
          "use strict";
          e.exports = JSON.parse('{"html":"http://www.w3.org/1999/xhtml","mathml":"http://www.w3.org/1998/Math/MathML","svg":"http://www.w3.org/2000/svg","xlink":"http://www.w3.org/1999/xlink","xml":"http://www.w3.org/XML/1998/namespace","xmlns":"http://www.w3.org/2000/xmlns/"}')
        }
      },
      t = {
      };
      function n(r) {
        var o = t[r];
        if (void 0 !== o) return o.exports;
        var i = t[r] = {
          exports: {
          }
        };
        return e[r].call(i.exports, i, i.exports, n),
        i.exports
      }
      n.n = e=>{
        var t = e && e.__esModule ? (() =>e.default) : (() =>e); return n.d(t, {
          a: t
        }), t
      },
      n.d = (e, t) =>{
        for (var r in t) n.o(t, r) && !n.o(e, r) && Object.defineProperty(e, r, {
          enumerable: !0,
          get: t[r]
        })
      },
      n.o = (e, t) =>Object.prototype.hasOwnProperty.call(e, t),
      n.r = e=>{
        "undefined" != typeof Symbol && Symbol.toStringTag && Object.defineProperty(e, Symbol.toStringTag, {
          value: "Module"
        }),
        Object.defineProperty(e, "__esModule", {
          value: !0
        })
      },
      n.p = "./";
      var r = {
      };
      return (() =>{
        "use strict";
        n.r(r);
        var e,
        t = n(5893),
        o = n(745),
        i = n(6159),
        a = n(7294);
        function l() {
          return l = Object.assign ? Object.assign.bind() : function (e) {
            for (var t = 1; t < arguments.length; t++) {
              var n = arguments[t];
              for (var r in n) Object.prototype.hasOwnProperty.call(n, r) && (e[r] = n[r])
            }
            return e
          },
          l.apply(this, arguments)
        }
        !function (e) {
          e.Pop = "POP",
          e.Push = "PUSH",
          e.Replace = "REPLACE"
        }(e || (e = {
        }));
        var u = function (e) {
          return e
        };
        var s = "beforeunload",
        c = "popstate";
        function f(t) {
          void 0=== t && (t = {
          });
          var n = t.window,
          r = void 0=== n ? document.defaultView : n,
          o = r.history;
          function i() {
            var e = m(r.location.hash.substr(1)),
            t = e.pathname,
            n = void 0=== t ? "/" : t,
            i = e.search,
            a = void 0=== i ? "" : i,
            l = e.hash,
            s = void 0=== l ? "" : l,
            c = o.state || {
            };
            return [c.idx,
            u({
              pathname: n,
              search: a,
              hash: s,
              state: c.usr || null,
              key: c.key || "default"
            })]
          }
          var a = null;
          function f() {
            if (a) _.call(a),
            a = null;
             else {
              var t = e.Pop,
              n = i(),
              r = n[0],
              o = n[1];
              if (_.length) {
                if (null != r) {
                  var l = b - r;
                  l && (a = {
                    action: t,
                    location: o,
                    retry: function () {
                      j( - 1 * l)
                    }
                  }, j(l))
                }
              } else P(t)
            }
          }
          r.addEventListener(c, f),
          r.addEventListener("hashchange", (function () {
            g(i() [1]) !== g(w) && f()
          }));
          var v = e.Pop,
          y = i(),
          b = y[0],
          w = y[1],
          x = d(),
          _ = d();
          function k(e) {
            return function () {
              var e = document.querySelector("base"),
              t = "";
              if (e && e.getAttribute("href")) {
                var n = r.location.href,
                o = n.indexOf("#");
                t = - 1=== o ? n : n.slice(0, o)
              }
              return t
            }() + "#" + ("string" == typeof e ? e : g(e))
          }
          function S(e, t) {
            return void 0=== t && (t = null),
            u(l({
              pathname: w.pathname,
              hash: "",
              search: ""
            }, "string" == typeof e ? m(e) : e, {
              state: t,
              key: h()
            }))
          }
          function C(e, t) {
            return [{
              usr: e.state,
              key: e.key,
              idx: t
            },
            k(e)]
          }
          function E(e, t, n) {
            return !_.length || (_.call({
              action: e,
              location: t,
              retry: n
            }), !1)
          }
          function P(e) {
            v = e;
            var t = i();
            b = t[0],
            w = t[1],
            x.call({
              action: v,
              location: w
            })
          }
          function j(e) {
            o.go(e)
          }
          null == b && (b = 0, o.replaceState(l({
          }, o.state, {
            idx: b
          }), ""));
          var O = {
            get action() {
              return v
            },
            get location() {
              return w
            },
            createHref: k,
            push: function t(n, i) {
              var a = e.Push,
              l = S(n, i);
              if (E(a, l, (function () {
                t(n, i)
              }))) {
                var u = C(l, b + 1),
                s = u[0],
                c = u[1];
                try {
                  o.pushState(s, "", c)
                } catch (e) {
                  r.location.assign(c)
                }
                P(a)
              }
            },
            replace: function t(n, r) {
              var i = e.Replace,
              a = S(n, r);
              if (E(i, a, (function () {
                t(n, r)
              }))) {
                var l = C(a, b),
                u = l[0],
                s = l[1];
                o.replaceState(u, "", s),
                P(i)
              }
            },
            go: j,
            back: function () {
              j( - 1)
            },
            forward: function () {
              j(1)
            },
            listen: function (e) {
              return x.push(e)
            },
            block: function (e) {
              var t = _.push(e);
              return 1=== _.length && r.addEventListener(s, p),
              function () {
                t(),
                _.length || r.removeEventListener(s, p)
              }
            }
          };
          return O
        }
        function p(e) {
          e.preventDefault(),
          e.returnValue = ""
        }
        function d() {
          var e = [
          ];
          return {
            get length() {
              return e.length
            },
            push: function (t) {
              return e.push(t),
              function () {
                e = e.filter((function (e) {
                  return e !== t
                }))
              }
            },
            call: function (t) {
              e.forEach((function (e) {
                return e && e(t)
              }))
            }
          }
        }
        function h() {
          return Math.random().toString(36).substr(2, 8)
        }
        function g(e) {
          var t = e.pathname,
          n = void 0=== t ? "/" : t,
          r = e.search,
          o = void 0=== r ? "" : r,
          i = e.hash,
          a = void 0=== i ? "" : i;
          return o && "?" !== o && (n += "?"=== o.charAt(0) ? o : "?" + o),
          a && "#" !== a && (n += "#"=== a.charAt(0) ? a : "#" + a),
          n
        }
        function m(e) {
          var t = {
          };
          if (e) {
            var n = e.indexOf("#");
            n >= 0 && (t.hash = e.substr(n), e = e.substr(0, n));
            var r = e.indexOf("?");
            r >= 0 && (t.search = e.substr(r), e = e.substr(0, r)),
            e && (t.pathname = e)
          }
          return t
        }
        var v = (0, a.createContext) (null);
        var y = (0, a.createContext) (null);
        var b = (0, a.createContext) ({
          outlet: null,
          matches: [
          ]
        });
        function w(e, t) {
          if (!e) throw new Error(t)
        }
        function x(e, t, n) {
          void 0=== n && (n = "/");
          var r = O(("string" == typeof t ? m(t) : t).pathname || "/", n);
          if (null == r) return null;
          var o = _(e);
          !function (e) {
            e.sort(((e, t) =>e.score !== t.score ? t.score - e.score : function (e, t) {
              return e.length=== t.length && e.slice(0, - 1).every(((e, n) =>e=== t[n])) ? e[e.length - 1] - t[t.length - 1] : 0
            }(e.routesMeta.map((e=>e.childrenIndex)), t.routesMeta.map((e=>e.childrenIndex)))))
          }(o);
          var i = null;
          for (var e = 0; null == i && e < o.length; ++e) i = E(o[e], r);
          return i
        }
        function _(e, t, n, r) {
          return void 0=== t && (t = [
          ]),
          void 0=== n && (n = [
          ]),
          void 0=== r && (r = ""),
          e.forEach(((e, o) =>{
            var i = {
              relativePath: e.path || "",
              caseSensitive: !0=== e.caseSensitive,
              childrenIndex: o,
              route: e
            };
            i.relativePath.startsWith("/") && (i.relativePath.startsWith(r) || w(!1), i.relativePath = i.relativePath.slice(r.length));
            var a = T([r,
            i.relativePath]),
            l = n.concat(i);
            e.children && e.children.length > 0 && (!0=== e.index && w(!1), _(e.children, t, l, a)),
            (null != e.path || e.index) && t.push({
              path: a,
              score: C(a, e.index),
              routesMeta: l
            })
          })),
          t
        }
        var k = /^:\w+$/,
        S = e=>"*"=== e;
        function C(e, t) {
          var n = e.split("/"),
          r = n.length;
          return n.some(S) && (r += - 2),
          t && (r += 2),
          n.filter((e=>!S(e))).reduce(((e, t) =>e + (k.test(t) ? 3 : ""=== t ? 1 : 10)), r)
        }
        function E(e, t) {
          var {
            routesMeta: n
          }
          = e,
          r = {
          },
          o = "/",
          i = [
          ];
          for (var e = 0; e < n.length; ++e) {
            var a = n[e],
            l = e=== n.length - 1,
            u = "/"=== o ? t : t.slice(o.length) || "/",
            s = P({
              path: a.relativePath,
              caseSensitive: a.caseSensitive,
              end: l
            }, u);
            if (!s) return null;
            Object.assign(r, s.params);
            var c = a.route;
            i.push({
              params: r,
              pathname: T([o,
              s.pathname]),
              pathnameBase: N(T([o,
              s.pathnameBase])),
              route: c
            }),
            "/" !== s.pathnameBase && (o = T([o,
            s.pathnameBase]))
          }
          return i
        }
        function P(e, t) {
          "string" == typeof e && (e = {
            path: e,
            caseSensitive: !1,
            end: !0
          });
          var [n,
          r] = function (e, t, n) {
            void 0=== t && (t = !1);
            void 0=== n && (n = !0);
            var r = [
            ],
            o = "^" + e.replace(/\/*\*?$/, "").replace(/^\/*/, "/").replace(/[\\.*+^$?{}|()[\]]/g, "\\$&").replace(/:(\w+)/g, ((e, t) =>(r.push(t), "([^\\/]+)")));
            e.endsWith("*") ? (r.push("*"), o += "*"=== e || "/*"=== e ? "(.*)$" : "(?:\\/(.+)|\\/*)$") : o += n ? "\\/*$" : "(?:(?=[.~-]|%[0-9A-F]{2})|\\b|\\/|$)";
            return [new RegExp(o, t ? void 0 : "i"),
            r]
          }(e.path, e.caseSensitive, e.end),
          o = t.match(n);
          if (!o) return null;
          var i = o[0],
          a = i.replace(/(.)\/+$/, "$1"),
          l = o.slice(1);
          return {
            params: r.reduce(((e, t, n) =>{
              if ("*"=== t) {
                var e = l[n] || "";
                a = i.slice(0, i.length - e.length).replace(/(.)\/+$/, "$1")
              }
              return e[t] = function (e, t) {
                try {
                  return decodeURIComponent(e)
                } catch (t) {
                  return e
                }
              }(l[n] || ""),
              e
            }), {
            }),
            pathname: i,
            pathnameBase: a,
            pattern: e
          }
        }
        function j(e, t, n) {
          var r,
          o = "string" == typeof e ? m(e) : e,
          i = ""=== e || ""=== o.pathname ? "/" : o.pathname;
          if (null == i) r = n;
           else {
            var e = t.length - 1;
            if (i.startsWith("..")) {
              var t = i.split("/");
              for (; ".."=== t[0]; ) t.shift(),
              e -= 1;
              o.pathname = t.join("/")
            }
            r = e >= 0 ? t[e] : "/"
          }
          var a = function (e, t) {
            void 0=== t && (t = "/");
            var {
              pathname: n,
              search: r = "",
              hash: o = ""
            }
            = "string" == typeof e ? m(e) : e,
            i = n ? n.startsWith("/") ? n : function (e, t) {
              var n = t.replace(/\/+$/, "").split("/");
              return e.split("/").forEach((e=>{
                ".."=== e ? n.length > 1 && n.pop() : "." !== e && n.push(e)
              })),
              n.length > 1 ? n.join("/") : "/"
            }(n, t) : t;
            return {
              pathname: i,
              search: M(r),
              hash: F(o)
            }
          }(o, r);
          return i && "/" !== i && i.endsWith("/") && !a.pathname.endsWith("/") && (a.pathname += "/"),
          a
        }
        function O(e, t) {
          if ("/"=== t) return e;
          if (!e.toLowerCase().startsWith(t.toLowerCase())) return null;
          var n = e.charAt(t.length);
          return n && "/" !== n ? null : e.slice(t.length) || "/"
        }
        var T = e=>e.join("/").replace(/\/\/+/g, "/"),
        N = e=>e.replace(/\/+$/, "").replace(/^\/*/, "/"),
        M = e=>e && "?" !== e ? e.startsWith("?") ? e : "?" + e : "",
        F = e=>e && "#" !== e ? e.startsWith("#") ? e : "#" + e : "";
        function R() {
          return null != (0, a.useContext) (y)
        }
        function D() {
          return R() || w(!1),
          (0, a.useContext) (y).location
        }
        function L() {
          R() || w(!1);
          var {
            basename: e,
            navigator: t
          }
          = (0, a.useContext) (v),
          {
            matches: n
          }
          = (0, a.useContext) (b),
          {
            pathname: r
          }
          = D(),
          o = JSON.stringify(n.map((e=>e.pathnameBase))),
          i = (0, a.useRef) (!1);
          return (0, a.useEffect) ((() =>{
            i.current = !0
          })),
          (0, a.useCallback) ((function (n, a) {
            if (void 0=== a && (a = {
            }), !i.current) return;
            if ("number" == typeof n) return void t.go(n);
            var l = j(n, JSON.parse(o), r);
            "/" !== e && (l.pathname = T([e,
            l.pathname])),
            (a.replace ? t.replace : t.push) (l, a.state)
          }), [
            e,
            t,
            o,
            r
          ])
        }
        function I(e, t) {
          return void 0=== t && (t = [
          ]),
          null == e ? null : e.reduceRight(((n, r, o) =>(0, a.createElement) (b.Provider, {
            children: void 0 !== r.route.element ? r.route.element : n,
            value: {
              outlet: n,
              matches: t.concat(e.slice(0, o + 1))
            }
          })), null)
        }
        function z(e) {
          var {
            to: t,
            replace: n,
            state: r
          }
          = e;
          R() || w(!1);
          var o = L();
          return (0, a.useEffect) ((() =>{
            o(t, {
              replace: n,
              state: r
            })
          })),
          null
        }
        function A(e) {
          w(!1)
        }
        function B(t) {
          var {
            basename: n = "/",
            children: r = null,
            location: o,
            navigationType: i = e.Pop,
            navigator: l,
            static : u = !1
          }
          = t;
          R() && w(!1);
          var s = N(n),
          c = (0, a.useMemo) ((() =>({
            basename: s,
            navigator: l,
            static : u
          })), [
            s,
            l,
            u
          ]);
          "string" == typeof o && (o = m(o));
          var {
            pathname: f = "/",
            search: p = "",
            hash: d = "",
            state: h = null,
            key: g = "default"
          }
          = o,
          b = (0, a.useMemo) ((() =>{
            var e = O(f, s);
            return null == e ? null : {
              pathname: e,
              search: p,
              hash: d,
              state: h,
              key: g
            }
          }), [
            s,
            f,
            p,
            d,
            h,
            g
          ]);
          return null == b ? null : (0, a.createElement) (v.Provider, {
            value: c
          }, (0, a.createElement) (y.Provider, {
            children: r,
            value: {
              location: b,
              navigationType: i
            }
          }))
        }
        function U(e) {
          var {
            children: t,
            location: n
          }
          = e;
          return function (e, t) {
            R() || w(!1);
            var {
              matches: n
            }
            = (0, a.useContext) (b),
            r = n[n.length - 1],
            o = r ? r.params : {
            },
            i = (r && r.pathname, r ? r.pathnameBase : "/");
            r && r.route;
            var l,
            u = D();
            if (t) {
              var s;
              var e = "string" == typeof t ? m(t) : t;
              "/"=== i || (null == (s = e.pathname) ? void 0 : s.startsWith(i)) || w(!1),
              l = e
            } else l = u;
            var c = l.pathname || "/",
            f = x(e, {
              pathname: "/"=== i ? c : c.slice(i.length) || "/"
            });
            return I(f && f.map((e=>Object.assign({
            }, e, {
              params: Object.assign({
              }, o, e.params),
              pathname: T([i,
              e.pathname]),
              pathnameBase: "/"=== e.pathnameBase ? i : T([i,
              e.pathnameBase])
            }))), n)
          }(H(t), n)
        }
        function H(e) {
          var t = [
          ];
          return a.Children.forEach(e, (e=>{
            if (!(0, a.isValidElement) (e)) return;
            if (e.type=== a.Fragment) return void t.push.apply(t, H(e.props.children));
            e.type !== A && w(!1);
            var n = {
              caseSensitive: e.props.caseSensitive,
              element: e.props.element,
              index: e.props.index,
              path: e.props.path
            };
            e.props.children && (n.children = H(e.props.children)),
            t.push(n)
          })),
          t
        }
        var V;
        !function (e) {
          e.STARTUP = "/",
          e.LOADING_SCREEN = "/loading",
          e.MAIN_MENU = "/mainmenu",
          e.STAGE_CONFIG = "/stageconfig",
          e.PULL_REQUESTS = "/pullrequests"
        }(V || (V = {
        }));
        var W,
        q = (W = function (e, t) {
          return W = Object.setPrototypeOf || {
            __proto__: [
            ]
          }
          instanceof Array && function (e, t) {
            e.__proto__ = t
          }
          || function (e, t) {
            for (var n in t) Object.prototype.hasOwnProperty.call(t, n) && (e[n] = t[n])
          },
          W(e, t)
        }, function (e, t) {
          if ("function" != typeof t && null !== t) throw new TypeError("Class extends value " + String(t) + " is not a constructor or null");
          function n() {
            this.constructor = e
          }
          W(e, t),
          e.prototype = null=== t ? Object.create(t) : (n.prototype = t.prototype, new n)
        }),
        $ = function (e, t, n, r) {
          return new (n || (n = Promise)) ((function (o, i) {
            function a(e) {
              try {
                u(r.next(e))
              } catch (e) {
                i(e)
              }
            }
            function l(e) {
              try {
                u(r.throw (e))
              } catch (e) {
                i(e)
              }
            }
            function u(e) {
              var t;
              e.done ? o(e.value) : (t = e.value, t instanceof n ? t : new n((function (e) {
                e(t)
              }))).then(a, l)
            }
            u((r = r.apply(e, t || [
            ])).next())
          }))
        },
        Q = function (e, t) {
          var n,
          r,
          o,
          i,
          a = {
            label: 0,
            sent: function () {
              if (1 & o[0]) throw o[1];
              return o[1]
            },
            trys: [
            ],
            ops: [
            ]
          };
          return i = {
            next: l(0),
            throw : l(1),
            return : l(2)
          },
          "function" == typeof Symbol && (i[Symbol.iterator] = function () {
            return this
          }),
          i;
          function l(i) {
            return function (l) {
              return function (i) {
                if (n) throw new TypeError("Generator is already executing.");
                for (; a; ) try {
                  if (n = 1, r && (o = 2 & i[0] ? r.return : i[0] ? r.throw || ((o = r.return ) && o.call(r), 0) : r.next) && !(o = o.call(r, i[1])).done) return o;
                  switch (r = 0, o && (i = [
                      2 & i[0],
                      o.value
                    ]), i[0]) {
                    case 0:
                    case 1:
                      o = i;
                      break;
                    case 4:
                      return a.label++,
                      {
                        value: i[1],
                        done: !1
                      };
                    case 5:
                      a.label++,
                      r = i[1],
                      i = [
                        0
                      ];
                      continue;
                    case 7:
                      i = a.ops.pop(),
                      a.trys.pop();
                      continue;
                    default:
                      if (!(o = a.trys, (o = o.length > 0 && o[o.length - 1]) || 6 !== i[0] && 2 !== i[0])) {
                        a = 0;
                        continue
                      }
                      if (3=== i[0] && (!o || i[1] > o[0] && i[1] < o[3])) {
                        a.label = i[1];
                        break
                      }
                      if (6=== i[0] && a.label < o[1]) {
                        a.label = o[1],
                        o = i;
                        break
                      }
                      if (o && a.label < o[2]) {
                        a.label = o[2],
                        a.ops.push(i);
                        break
                      }
                      o[2] && a.ops.pop(),
                      a.trys.pop();
                      continue
                  }
                  i = t.call(e, a)
                } catch (e) {
                  i = [
                    6,
                    e
                  ],
                  r = 0
                } finally {
                  n = o = 0
                }
                if (5 & i[0]) throw i[1];
                return {
                  value: i[0] ? i[1] : void 0,
                  done: !0
                }
              }([i,
              l])
            }
          }
        },
        G = function (e) {
          function t(t, n) {
            var r = e.call(this, n) || this;
            return r.backendType = t,
            r
          }
          return q(t, e),
          t.instance = function () {
            return null == t.backendInstance && (null == window.Main ? t.backendInstance = new t("Switch") : t.backendInstance = new t("Node", new K)),
            t.backendInstance
          },
          t.isNode = function () {
            return "Node" == t.instance().backendType
          },
          t.isSwitch = function () {
            return "Switch" == t.instance().backendType
          },
          t.platformName = function () {
            return this.isNode() ? "Emulator" : "Switch"
          },
          t.prototype.getPlatform = function () {
            return $(this, void 0, Promise, (function () {
              var e;
              return Q(this, (function (n) {
                switch (n.label) {
                  case 0:
                    return void 0 !== t.platform ? [
                      3,
                      2
                    ] : (e = t, [
                      4,
                      this.customRequest("get_platform", null)
                    ]);
                  case 1:
                    e.platform = n.sent(),
                    n.label = 2;
                  case 2:
                    return [2,
                    t.platform]
                }
              }))
            }))
          },
          t.prototype.getSdRoot = function () {
            return $(this, void 0, Promise, (function () {
              return Q(this, (function (e) {
                return [2,
                this.customRequest("get_sdcard_root", null)]
              }))
            }))
          },
          t.prototype.isInstalled = function () {
            return $(this, void 0, Promise, (function () {
              return Q(this, (function (e) {
                return [2,
                this.booleanRequest("is_installed", null)]
              }))
            }))
          },
          t.prototype.getVersion = function () {
            return $(this, void 0, Promise, (function () {
              return Q(this, (function (e) {
                return [2,
                this.customRequest("get_version", null)]
              }))
            }))
          },
          t.prototype.play = function () {
            return this.exitSession()
          },
          t.prototype.openModManager = function () {
            return this.invoke("open_mod_manager", null)
          },
          t.prototype.isModEnabled = function (e) {
            return this.booleanRequest("is_mod_enabled", [
              e
            ])
          },
          t.prototype.getArcropApiVersion = function () {
            return this.customRequest("get_arcrop_api_version", null)
          },
          t.prototype.getLauncherVersion = function () {
            return this.customRequest("get_launcher_version", null)
          },
          t.prototype.relaunchApplication = function () {
            return t.isNode() ? new Promise((function (e) {
              return e("relaunch is NOP on PC")
            })) : this.customRequest("relaunch_application", null)
          },
          t.prototype.cloneMod = function (e, t, n) {
            return this.customRequest("clone_mod", [
              e,
              t
            ], n)
          },
          t.prototype.removeDirAll = function (e) {
            return this.customRequest("remove_dir_all", [
              e
            ])
          },
          t.prototype.customRequest = function (t, n, r) {
            var o = this;
            return new Promise((function (i, a) {
              e.prototype.customRequest.call(o, t, n, r).then((function (e) {
                return i(e)
              })).catch ((function (e) {
                console.error("request ".concat(t, " rejected, args: ").concat(null == n ? void 0 : n.join(","))),
                a(e)
              }))
            }))
          },
          t.backendInstance = null,
          t
        }(i.DefaultMessenger),
        K = function () {
          function e() {
          }
          return e.prototype.invoke = function (e, t, n) {
            var r = new i.Messages.Message(e, t);
            console.debug("invoking on node backend:\n".concat(JSON.stringify(r)));
            return new Promise((function (e, t) {
              void 0 !== n && window.Main.on("progress", (function (e) {
                n(e)
              })),
              window.Main.invoke("request", r).then((function (t) {
                console.debug("got response: ".concat(JSON.stringify(t)));
                var n = JSON.stringify(t);
                e(n)
              })).catch ((function (e) {
                throw console.error("error while invoking on node backend. ".concat(JSON.stringify(e))),
                e
              }))
            }))
          },
          e
        }(),
        X = function (e, t, n, r) {
          return new (n || (n = Promise)) ((function (o, i) {
            function a(e) {
              try {
                u(r.next(e))
              } catch (e) {
                i(e)
              }
            }
            function l(e) {
              try {
                u(r.throw (e))
              } catch (e) {
                i(e)
              }
            }
            function u(e) {
              var t;
              e.done ? o(e.value) : (t = e.value, t instanceof n ? t : new n((function (e) {
                e(t)
              }))).then(a, l)
            }
            u((r = r.apply(e, t || [
            ])).next())
          }))
        },
        Y = function (e, t) {
          var n,
          r,
          o,
          i,
          a = {
            label: 0,
            sent: function () {
              if (1 & o[0]) throw o[1];
              return o[1]
            },
            trys: [
            ],
            ops: [
            ]
          };
          return i = {
            next: l(0),
            throw : l(1),
            return : l(2)
          },
          "function" == typeof Symbol && (i[Symbol.iterator] = function () {
            return this
          }),
          i;
          function l(i) {
            return function (l) {
              return function (i) {
                if (n) throw new TypeError("Generator is already executing.");
                for (; a; ) try {
                  if (n = 1, r && (o = 2 & i[0] ? r.return : i[0] ? r.throw || ((o = r.return ) && o.call(r), 0) : r.next) && !(o = o.call(r, i[1])).done) return o;
                  switch (r = 0, o && (i = [
                      2 & i[0],
                      o.value
                    ]), i[0]) {
                    case 0:
                    case 1:
                      o = i;
                      break;
                    case 4:
                      return a.label++,
                      {
                        value: i[1],
                        done: !1
                      };
                    case 5:
                      a.label++,
                      r = i[1],
                      i = [
                        0
                      ];
                      continue;
                    case 7:
                      i = a.ops.pop(),
                      a.trys.pop();
                      continue;
                    default:
                      if (!(o = a.trys, (o = o.length > 0 && o[o.length - 1]) || 6 !== i[0] && 2 !== i[0])) {
                        a = 0;
                        continue
                      }
                      if (3=== i[0] && (!o || i[1] > o[0] && i[1] < o[3])) {
                        a.label = i[1];
                        break
                      }
                      if (6=== i[0] && a.label < o[1]) {
                        a.label = o[1],
                        o = i;
                        break
                      }
                      if (o && a.label < o[2]) {
                        a.label = o[2],
                        a.ops.push(i);
                        break
                      }
                      o[2] && a.ops.pop(),
                      a.trys.pop();
                      continue
                  }
                  i = t.call(e, a)
                } catch (e) {
                  i = [
                    6,
                    e
                  ],
                  r = 0
                } finally {
                  n = o = 0
                }
                if (5 & i[0]) throw i[1];
                return {
                  value: i[0] ? i[1] : void 0,
                  done: !0
                }
              }([i,
              l])
            }
          }
        },
        J = "ultimate/hdr-config";
        function Z(e, t) {
          return X(this, void 0, Promise, (function () {
            var n = this;
            return Y(this, (function (r) {
              return [2,
              new Promise((function (r, o) {
                return X(n, void 0, void 0, (function () {
                  var n,
                  i,
                  a,
                  l,
                  u;
                  return Y(this, (function (s) {
                    switch (s.label) {
                      case 0:
                        return s.trys.push([0,
                        8,
                        ,
                        9]),
                        [
                          4,
                          (n = G.instance()).getSdRoot()
                        ];
                      case 1:
                        return i = s.sent(),
                        a = i + J,
                        [
                          4,
                          n.fileExists("".concat(a, "/").concat(e))
                        ];
                      case 2:
                        return !(l = s.sent()) || t ? [
                          3,
                          4
                        ] : [
                          4,
                          n.deleteFile("".concat(a, "/").concat(e))
                        ];
                      case 3:
                        return s.sent(),
                        [
                          3,
                          7
                        ];
                      case 4:
                        return l || !t ? [
                          3,
                          7
                        ] : [
                          4,
                          n.mkdir(a)
                        ];
                      case 5:
                        return s.sent(),
                        [
                          4,
                          n.writeFile("".concat(a, "/").concat(e), "foo")
                        ];
                      case 6:
                        s.sent(),
                        s.label = 7;
                      case 7:
                        return r(),
                        [
                          3,
                          9
                        ];
                      case 8:
                        return u = s.sent(),
                        alert("Could not set config setting ".concat(e, "\n").concat(u)),
                        o(u),
                        [
                          3,
                          9
                        ];
                      case 9:
                        return [2]
                    }
                  }))
                }))
              }))]
            }))
          }))
        }
        function ee(e) {
          return X(this, void 0, Promise, (function () {
            var t = this;
            return Y(this, (function (n) {
              return [2,
              new Promise((function (n, r) {
                return X(t, void 0, void 0, (function () {
                  var t,
                  o,
                  i,
                  a,
                  l;
                  return Y(this, (function (u) {
                    switch (u.label) {
                      case 0:
                        return u.trys.push([0,
                        3,
                        ,
                        4]),
                        [
                          4,
                          (t = G.instance()).getSdRoot()
                        ];
                      case 1:
                        return o = u.sent(),
                        i = o + J,
                        [
                          4,
                          t.fileExists("".concat(i, "/").concat(e))
                        ];
                      case 2:
                        return a = u.sent(),
                        n(!!a),
                        [
                          3,
                          4
                        ];
                      case 3:
                        return l = u.sent(),
                        alert("Could not get config setting ".concat(e, "\n").concat(l)),
                        r(l),
                        [
                          3,
                          4
                        ];
                      case 4:
                        return [2]
                    }
                  }))
                }))
              }))]
            }))
          }))
        }
        var te,
        ne = function (e, t, n, r) {
          return new (n || (n = Promise)) ((function (o, i) {
            function a(e) {
              try {
                u(r.next(e))
              } catch (e) {
                i(e)
              }
            }
            function l(e) {
              try {
                u(r.throw (e))
              } catch (e) {
                i(e)
              }
            }
            function u(e) {
              var t;
              e.done ? o(e.value) : (t = e.value, t instanceof n ? t : new n((function (e) {
                e(t)
              }))).then(a, l)
            }
            u((r = r.apply(e, t || [
            ])).next())
          }))
        },
        re = function (e, t) {
          var n,
          r,
          o,
          i,
          a = {
            label: 0,
            sent: function () {
              if (1 & o[0]) throw o[1];
              return o[1]
            },
            trys: [
            ],
            ops: [
            ]
          };
          return i = {
            next: l(0),
            throw : l(1),
            return : l(2)
          },
          "function" == typeof Symbol && (i[Symbol.iterator] = function () {
            return this
          }),
          i;
          function l(i) {
            return function (l) {
              return function (i) {
                if (n) throw new TypeError("Generator is already executing.");
                for (; a; ) try {
                  if (n = 1, r && (o = 2 & i[0] ? r.return : i[0] ? r.throw || ((o = r.return ) && o.call(r), 0) : r.next) && !(o = o.call(r, i[1])).done) return o;
                  switch (r = 0, o && (i = [
                      2 & i[0],
                      o.value
                    ]), i[0]) {
                    case 0:
                    case 1:
                      o = i;
                      break;
                    case 4:
                      return a.label++,
                      {
                        value: i[1],
                        done: !1
                      };
                    case 5:
                      a.label++,
                      r = i[1],
                      i = [
                        0
                      ];
                      continue;
                    case 7:
                      i = a.ops.pop(),
                      a.trys.pop();
                      continue;
                    default:
                      if (!(o = a.trys, (o = o.length > 0 && o[o.length - 1]) || 6 !== i[0] && 2 !== i[0])) {
                        a = 0;
                        continue
                      }
                      if (3=== i[0] && (!o || i[1] > o[0] && i[1] < o[3])) {
                        a.label = i[1];
                        break
                      }
                      if (6=== i[0] && a.label < o[1]) {
                        a.label = o[1],
                        o = i;
                        break
                      }
                      if (o && a.label < o[2]) {
                        a.label = o[2],
                        a.ops.push(i);
                        break
                      }
                      o[2] && a.ops.pop(),
                      a.trys.pop();
                      continue
                  }
                  i = t.call(e, a)
                } catch (e) {
                  i = [
                    6,
                    e
                  ],
                  r = 0
                } finally {
                  n = o = 0
                }
                if (5 & i[0]) throw i[1];
                return {
                  value: i[0] ? i[1] : void 0,
                  done: !0
                }
              }([i,
              l])
            }
          }
        };
        function oe(e) {
          return e.toLowerCase().includes("prerelease") ? te.PreRelease : e.toLowerCase().includes("beta") ? te.Beta : te.Unknown
        }
        function ie(e) {
          switch (e) {
            case te.Beta:
              return "HDR-Releases";
            case te.PreRelease:
              return "HDR-PreReleases";
            default:
              return "unknown"
          }
        }
        function ae(e, t) {
          return ne(this, void 0, void 0, (function () {
            return re(this, (function (n) {
              return void 0=== t ? (console.info("defaulting to beta installation"), [
                2,
                se("switch-package.zip", "latest", te.Beta, e)
              ]) : [
                2,
                se("switch-package.zip", "latest", t, e)
              ]
            }))
          }))
        }
        function le(e, t) {
          return ne(this, void 0, void 0, (function () {
            return re(this, (function (n) {
              return [2,
              se("to-prerelease.zip", e, te.Beta, t).then((function () {
                return ge(e, "to_prerelease_deletions.json", t)
              }))]
            }))
          }))
        }
        function ue(e, t) {
          return ne(this, void 0, void 0, (function () {
            return re(this, (function (n) {
              return [2,
              se("to-beta.zip", e, te.PreRelease, t).then((function () {
                return ge(e, "to_beta_deletions.json", t)
              }))]
            }))
          }))
        }
        function se(e, t, n, r) {
          return ne(this, void 0, void 0, (function () {
            var o,
            a,
            l,
            u,
            s,
            c;
            return re(this, (function (f) {
              switch (f.label) {
                case 0:
                  return f.trys.push([0,
                  3,
                  ,
                  4]),
                  o = G.instance(),
                  a = "",
                  [
                    4,
                    o.getSdRoot().then((function (e) {
                      a = e
                    })).catch ((function (e) {
                      console.error("Could not get SD root. ".concat(e))
                    }))
                  ];
                case 1:
                  return f.sent(),
                  r && r(new i.Progress("Checking version", "Checking", null)),
                  l = "".concat(a, "downloads/"),
                  console.info("version: ".concat(t)),
                  u = ie(n),
                  s = "latest" == t ? "https://github.com/HDR-Development/".concat(u, "/releases/latest/download/").concat(e) : "https://github.com/HDR-Development/".concat(u, "/releases/download/").concat(t.split("-") [0], "/").concat(e),
                  console.info("downloading from: ".concat(s)),
                  r && r(new i.Progress("Downloading ".concat(e), "Downloading", null)),
                  [
                    4,
                    o.downloadFile(s, "".concat(l, "hdr-install.zip"), r).then((function (e) {
                      return console.info("Result of download: ".concat(e))
                    })).then((function () {
                      r && r(new i.Progress("Extracting", "Extracting files", 0))
                    })).then((function () {
                      return o.unzip("".concat(l, "hdr-install.zip"), a, r)
                    })).then((function (e) {
                      return console.info("Result of extraction: ".concat(e))
                    })).catch ((function (e) {
                      console.error("Error during install! ".concat(e)),
                      alert("Error during install: ".concat(e))
                    }))
                  ];
                case 2:
                  return f.sent(),
                  [
                    3,
                    4
                  ];
                case 3:
                  return c = f.sent(),
                  alert("Exception while installing: ".concat(c)),
                  [
                    3,
                    4
                  ];
                case 4:
                  return [2]
              }
            }))
          }))
        }
        !function (e) {
          e[e.Beta = 0] = "Beta",
          e[e.PreRelease = 1] = "PreRelease",
          e[e.Unknown = 2] = "Unknown"
        }(te || (te = {
        }));
        var ce = function (e, t, n, r) {
          return new (n || (n = Promise)) ((function (o, i) {
            function a(e) {
              try {
                u(r.next(e))
              } catch (e) {
                i(e)
              }
            }
            function l(e) {
              try {
                u(r.throw (e))
              } catch (e) {
                i(e)
              }
            }
            function u(e) {
              var t;
              e.done ? o(e.value) : (t = e.value, t instanceof n ? t : new n((function (e) {
                e(t)
              }))).then(a, l)
            }
            u((r = r.apply(e, t || [
            ])).next())
          }))
        },
        fe = function (e, t) {
          var n,
          r,
          o,
          i,
          a = {
            label: 0,
            sent: function () {
              if (1 & o[0]) throw o[1];
              return o[1]
            },
            trys: [
            ],
            ops: [
            ]
          };
          return i = {
            next: l(0),
            throw : l(1),
            return : l(2)
          },
          "function" == typeof Symbol && (i[Symbol.iterator] = function () {
            return this
          }),
          i;
          function l(i) {
            return function (l) {
              return function (i) {
                if (n) throw new TypeError("Generator is already executing.");
                for (; a; ) try {
                  if (n = 1, r && (o = 2 & i[0] ? r.return : i[0] ? r.throw || ((o = r.return ) && o.call(r), 0) : r.next) && !(o = o.call(r, i[1])).done) return o;
                  switch (r = 0, o && (i = [
                      2 & i[0],
                      o.value
                    ]), i[0]) {
                    case 0:
                    case 1:
                      o = i;
                      break;
                    case 4:
                      return a.label++,
                      {
                        value: i[1],
                        done: !1
                      };
                    case 5:
                      a.label++,
                      r = i[1],
                      i = [
                        0
                      ];
                      continue;
                    case 7:
                      i = a.ops.pop(),
                      a.trys.pop();
                      continue;
                    default:
                      if (!(o = a.trys, (o = o.length > 0 && o[o.length - 1]) || 6 !== i[0] && 2 !== i[0])) {
                        a = 0;
                        continue
                      }
                      if (3=== i[0] && (!o || i[1] > o[0] && i[1] < o[3])) {
                        a.label = i[1];
                        break
                      }
                      if (6=== i[0] && a.label < o[1]) {
                        a.label = o[1],
                        o = i;
                        break
                      }
                      if (o && a.label < o[2]) {
                        a.label = o[2],
                        a.ops.push(i);
                        break
                      }
                      o[2] && a.ops.pop(),
                      a.trys.pop();
                      continue
                  }
                  i = t.call(e, a)
                } catch (e) {
                  i = [
                    6,
                    e
                  ],
                  r = 0
                } finally {
                  n = o = 0
                }
                if (5 & i[0]) throw i[1];
                return {
                  value: i[0] ? i[1] : void 0,
                  done: !0
                }
              }([i,
              l])
            }
          }
        };
        function pe(e) {
          return ce(this, void 0, Promise, (function () {
            var t = this;
            return fe(this, (function (n) {
              return [2,
              new Promise((function (n, r) {
                return ce(t, void 0, void 0, (function () {
                  var t,
                  r,
                  o;
                  return fe(this, (function (i) {
                    switch (i.label) {
                      case 0:
                        return i.trys.push([0,
                        3,
                        ,
                        4]),
                        function (t) {
                          void 0 !== e && e(t)
                        },
                        [
                          4,
                          de(e)
                        ];
                      case 1:
                        return t = i.sent(),
                        [
                          4,
                          G.instance().getVersion()
                        ];
                      case 2:
                        return r = i.sent(),
                        n(t !== r),
                        [
                          3,
                          4
                        ];
                      case 3:
                        return o = i.sent(),
                        console.warn("Could not determine if an update is available: ".concat(o)),
                        n(!1),
                        [
                          3,
                          4
                        ];
                      case 4:
                        return [2]
                    }
                  }))
                }))
              }))]
            }))
          }))
        }
        function de(e) {
          return ce(this, void 0, Promise, (function () {
            var t = this;
            return fe(this, (function (n) {
              return [2,
              new Promise((function (n, r) {
                return ce(t, void 0, void 0, (function () {
                  var t,
                  o,
                  i,
                  a,
                  l;
                  return fe(this, (function (u) {
                    switch (u.label) {
                      case 0:
                        return u.trys.push([0,
                        3,
                        ,
                        4]),
                        function (t) {
                          void 0 !== e && e(t)
                        },
                        [
                          4,
                          (t = G.instance()).getVersion()
                        ];
                      case 1:
                        return o = u.sent(),
                        i = ie(oe(o)),
                        [
                          4,
                          t.getRequest("https://github.com/HDR-Development/".concat(i, "/releases/latest/download/hdr_version.txt"))
                        ];
                      case 2:
                        return (a = u.sent()).startsWith('"') && a.endsWith('"') && (a = a.substring(1, a.length - 1)),
                        console.info("Latest is ".concat(a)),
                        n(a),
                        [
                          3,
                          4
                        ];
                      case 3:
                        return l = u.sent(),
                        r(l),
                        [
                          3,
                          4
                        ];
                      case 4:
                        return [2]
                    }
                  }))
                }))
              }))]
            }))
          }))
        }
        function he(e) {
          return ce(this, void 0, Promise, (function () {
            var t = this;
            return fe(this, (function (n) {
              return [2,
              new Promise((function (n, r) {
                return ce(t, void 0, void 0, (function () {
                  var t,
                  o,
                  a,
                  l,
                  u,
                  s,
                  c,
                  f,
                  p,
                  d,
                  h,
                  g,
                  m,
                  v,
                  y;
                  return fe(this, (function (b) {
                    switch (b.label) {
                      case 0:
                        return b.trys.push([0,
                        18,
                        ,
                        19]),
                        t = function (t) {
                          void 0 !== e && e(t)
                        },
                        [
                          4,
                          (o = G.instance()).getSdRoot()
                        ];
                      case 1:
                        return a = b.sent(),
                        t(new i.Progress("Checking for Updates", "checking for updates", 1)),
                        l = "".concat(a, "downloads/"),
                        u = "unknown",
                        [
                          4,
                          de(e)
                        ];
                      case 2:
                        return s = b.sent(),
                        [
                          4,
                          o.getVersion()
                        ];
                      case 3:
                        c = b.sent(),
                        f = ie(oe(c)),
                        c=== s && (console.info("The latest version was already installed."), n({
                          updated: !1,
                          text: [
                            "The latest version was already installed!"
                          ]
                        })),
                        p = [
                          "Updates:"
                        ],
                        console.info("attempting to update chain"),
                        b.label = 4;
                      case 4:
                        return c=== s ? [
                          3,
                          17
                        ] : (t(new i.Progress("Checking for Updates", "checking for updates", 1)), [
                          4,
                          o.getVersion()
                        ]);
                      case 5:
                        if (c = b.sent(), u = c.split("-") [0], console.info("version is: ".concat(c)), null != (d = document.getElementById("version")) && (d.innerHTML = "Version: ".concat(String(c))), console.info("latest is: ".concat(s)), String(c) === s) return n({
                          updated: !0,
                          text: p
                        }),
                        [
                          2
                        ];
                        t(new i.Progress("Updating to ".concat(u), "Updating to version ".concat(c), 0)),
                        h = void 0,
                        b.label = 6;
                      case 6:
                        return b.trys.push([6,
                        8,
                        ,
                        9]),
                        [
                          4,
                          o.downloadFile("https://github.com/HDR-Development/".concat(f, "/releases/download/").concat(u, "/upgrade.zip"), "".concat(l, "upgrade.zip"), (function (e) {
                            return t(e)
                          }))
                        ];
                      case 7:
                        return h = b.sent(),
                        [
                          3,
                          9
                        ];
                      case 8:
                        return g = b.sent(),
                        r(new Error("An error occurred while downloading upgrade.zip from version ".concat(c, "!\nError info: ").concat(g, "\nPlease report this in #help-questions in the HDR Discord, ") + "as this is likely a packaging issue (not a *you* issue).")),
                        [
                          2
                        ];
                      case 9:
                        return console.info(h),
                        t(new i.Progress("Extracting", "Extracting update".concat(c), 0)),
                        [
                          4,
                          o.unzip("".concat(l, "upgrade.zip"), a, e)
                        ];
                      case 10:
                        return b.sent(),
                        [
                          4,
                          o.deleteFile("".concat(l, "upgrade.zip"))
                        ];
                      case 11:
                        return b.sent(),
                        [
                          4,
                          ge(c, "deletions.json", e)
                        ];
                      case 12:
                        b.sent(),
                        b.label = 13;
                      case 13:
                        return b.trys.push([13,
                        15,
                        ,
                        16]),
                        t(new i.Progress("Getting Changelog", "Getting changelog".concat(c), 0)),
                        [
                          4,
                          o.getRequest("https://github.com/HDR-Development/".concat(f, "/releases/download/").concat(u, "/CHANGELOG.md"))
                        ];
                      case 14:
                        return m = b.sent(),
                        p.push(m),
                        [
                          3,
                          16
                        ];
                      case 15:
                        return v = b.sent(),
                        console.error("Error while getting changelogs: ".concat(v)),
                        [
                          3,
                          16
                        ];
                      case 16:
                        return [3,
                        4];
                      case 17:
                        return [3,
                        19];
                      case 18:
                        return y = b.sent(),
                        console.error("During update: ".concat(y)),
                        r(y),
                        [
                          3,
                          19
                        ];
                      case 19:
                        return [2]
                    }
                  }))
                }))
              }))]
            }))
          }))
        }
        function ge(e, t, n) {
          return ce(this, void 0, Promise, (function () {
            var r = this;
            return fe(this, (function (o) {
              return [2,
              new Promise((function (o, a) {
                return ce(r, void 0, void 0, (function () {
                  var r,
                  l,
                  u,
                  s,
                  c,
                  f,
                  p,
                  d,
                  h,
                  g,
                  m,
                  v,
                  y;
                  return fe(this, (function (b) {
                    switch (b.label) {
                      case 0:
                        return b.trys.push([0,
                        12,
                        ,
                        13]),
                        r = function (e) {
                          void 0 !== n && n(e)
                        },
                        [
                          4,
                          (l = G.instance()).getSdRoot()
                        ];
                      case 1:
                        return u = b.sent(),
                        s = "".concat(u, "downloads/"),
                        c = e.split("-") [0],
                        f = ie(oe(e)),
                        p = "".concat(s, "deletions.json"),
                        [
                          4,
                          l.downloadFile("https://github.com/HDR-Development/".concat(f, "/releases/download/").concat(c, "/").concat(t), p, (function (e) {
                            return r(e)
                          }))
                        ];
                      case 2:
                        return b.sent(),
                        [
                          4,
                          l.readFile(p)
                        ];
                      case 3:
                        if (d = b.sent(), h = JSON.parse(d), g = 0, m = h.length, void 0=== h.length) throw new Error("Could not get file deletions!");
                        if (0=== h.length) return console.debug("No files to delete."),
                        o("no files to delete."),
                        [
                          2
                        ];
                        b.label = 4;
                      case 4:
                        if (!(g < m)) return [3,
                        11];
                        v = h[g],
                        r(new i.Progress("deleting removed files", "file: ".concat(v), g/ h.length)),
                        b.label = 5;
                      case 5:
                        return b.trys.push([5,
                        9,
                        ,
                        10]),
                        [
                          4,
                          l.fileExists(u + v)
                        ];
                      case 6:
                        return b.sent() ? [
                          4,
                          l.deleteFile(u + v)
                        ] : [
                          3,
                          8
                        ];
                      case 7:
                        b.sent(),
                        console.debug("File deleted successfully"),
                        b.label = 8;
                      case 8:
                        return [3,
                        10];
                      case 9:
                        return b.sent(),
                        console.error("Failed to detect/delete file: ".concat(v)),
                        alert("Failed to detect/delete certain HDR files. Please run verify to ensure your installation is correct."),
                        [
                          3,
                          10
                        ];
                      case 10:
                        return g += 1,
                        [
                          3,
                          4
                        ];
                      case 11:
                        return console.info("done deleting removed files."),
                        o("done deleting files."),
                        [
                          3,
                          13
                        ];
                      case 12:
                        return y = b.sent(),
                        a(y),
                        [
                          3,
                          13
                        ];
                      case 13:
                        return [2]
                    }
                  }))
                }))
              }))]
            }))
          }))
        }
        var me = function () {
          return me = Object.assign || function (e) {
            for (var t, n = 1, r = arguments.length; n < r; n++) for (var o in t = arguments[n]) Object.prototype.hasOwnProperty.call(t, o) && (e[o] = t[o]);
            return e
          },
          me.apply(this, arguments)
        },
        ve = function (e, t) {
          var n = "function" == typeof Symbol && e[Symbol.iterator];
          if (!n) return e;
          var r,
          o,
          i = n.call(e),
          a = [
          ];
          try {
            for (; (void 0=== t || t-- > 0) && !(r = i.next()).done; ) a.push(r.value)
          } catch (e) {
            o = {
              error: e
            }
          } finally {
            try {
              r && !r.done && (n = i.return ) && n.call(i)
            } finally {
              if (o) throw o.error
            }
          }
          return a
        },
        ye = !1;
        function be() {
          var e = ve((0, a.useState) (!1), 2),
          n = (e[0], e[1]),
          r = L();
          return (0, a.useEffect) ((function () {
            G.isSwitch() ? ee("skip_launcher").then((function (e) {
              ye = e,
              n(e)
            })).then((function () {
              return pe()
            })).then((function (e) {
              e && ye && (alert("An HDR update is available!"), ye = !1)
            })).catch ((function (e) {
              return alert(e)
            })) : ye = !1,
            setTimeout((function () {
              ye && G.instance().exitSession(),
              r(V.MAIN_MENU)
            }), 2500)
          }), [
          ]),
          (0, t.jsxs) ("div", me({
            className: "overlay-opening"
          }, {
            children: [
              (0, t.jsxs) ("div", me({
                className: "loading"
              }, {
                children: [
                  (0, t.jsx) ("h1", me({
                    className: "loading-left hewdraw"
                  }, {
                    children: "HewDraw"
                  })),
                  (0, t.jsx) ("h1", me({
                    className: "loading-right remix"
                  }, {
                    children: "Remix"
                  }))
                ]
              })),
              ye ? (0, t.jsx) ("button", me({
                autoFocus: !0,
                className: "loading-button",
                onClick: function () {
                  ye = !1,
                  n(!1)
                }
              }, {
                children: "(A) Open Launcher"
              })) : (0, t.jsx) ("div", {
              })
            ]
          }))
        }
        var we = function (e, t, n, r) {
          return new (n || (n = Promise)) ((function (o, i) {
            function a(e) {
              try {
                u(r.next(e))
              } catch (e) {
                i(e)
              }
            }
            function l(e) {
              try {
                u(r.throw (e))
              } catch (e) {
                i(e)
              }
            }
            function u(e) {
              var t;
              e.done ? o(e.value) : (t = e.value, t instanceof n ? t : new n((function (e) {
                e(t)
              }))).then(a, l)
            }
            u((r = r.apply(e, t || [
            ])).next())
          }))
        },
        xe = function (e, t) {
          var n,
          r,
          o,
          i,
          a = {
            label: 0,
            sent: function () {
              if (1 & o[0]) throw o[1];
              return o[1]
            },
            trys: [
            ],
            ops: [
            ]
          };
          return i = {
            next: l(0),
            throw : l(1),
            return : l(2)
          },
          "function" == typeof Symbol && (i[Symbol.iterator] = function () {
            return this
          }),
          i;
          function l(i) {
            return function (l) {
              return function (i) {
                if (n) throw new TypeError("Generator is already executing.");
                for (; a; ) try {
                  if (n = 1, r && (o = 2 & i[0] ? r.return : i[0] ? r.throw || ((o = r.return ) && o.call(r), 0) : r.next) && !(o = o.call(r, i[1])).done) return o;
                  switch (r = 0, o && (i = [
                      2 & i[0],
                      o.value
                    ]), i[0]) {
                    case 0:
                    case 1:
                      o = i;
                      break;
                    case 4:
                      return a.label++,
                      {
                        value: i[1],
                        done: !1
                      };
                    case 5:
                      a.label++,
                      r = i[1],
                      i = [
                        0
                      ];
                      continue;
                    case 7:
                      i = a.ops.pop(),
                      a.trys.pop();
                      continue;
                    default:
                      if (!(o = a.trys, (o = o.length > 0 && o[o.length - 1]) || 6 !== i[0] && 2 !== i[0])) {
                        a = 0;
                        continue
                      }
                      if (3=== i[0] && (!o || i[1] > o[0] && i[1] < o[3])) {
                        a.label = i[1];
                        break
                      }
                      if (6=== i[0] && a.label < o[1]) {
                        a.label = o[1],
                        o = i;
                        break
                      }
                      if (o && a.label < o[2]) {
                        a.label = o[2],
                        a.ops.push(i);
                        break
                      }
                      o[2] && a.ops.pop(),
                      a.trys.pop();
                      continue
                  }
                  i = t.call(e, a)
                } catch (e) {
                  i = [
                    6,
                    e
                  ],
                  r = 0
                } finally {
                  n = o = 0
                }
                if (5 & i[0]) throw i[1];
                return {
                  value: i[0] ? i[1] : void 0,
                  done: !0
                }
              }([i,
              l])
            }
          }
        },
        _e = function (e, t) {
          var n = "function" == typeof Symbol && e[Symbol.iterator];
          if (!n) return e;
          var r,
          o,
          i = n.call(e),
          a = [
          ];
          try {
            for (; (void 0=== t || t-- > 0) && !(r = i.next()).done; ) a.push(r.value)
          } catch (e) {
            o = {
              error: e
            }
          } finally {
            try {
              r && !r.done && (n = i.return ) && n.call(i)
            } finally {
              if (o) throw o.error
            }
          }
          return a
        },
        ke = function (e, t, n) {
          if (n || 2=== arguments.length) for (var r, o = 0, i = t.length; o < i; o++) !r && o in t || (r || (r = Array.prototype.slice.call(t, 0, o)), r[o] = t[o]);
          return e.concat(r || Array.prototype.slice.call(t))
        },
        Se = function (e, t, n) {
          this.next = e,
          this.previous = t,
          this.entry = n
        },
        Ce = function () {
          function e() {
            this.head = null,
            this.tail = null,
            this.length = 0
          }
          return e.prototype.append = function (e) {
            if (this.length += 1, null=== this.head || null=== this.tail) return this.head = new Se(null, null, e),
            void (this.tail = this.head);
            this.tail.next = new Se(null, this.tail, e),
            this.tail = this.tail.next
          },
          e.prototype.prepend = function (e) {
            if (this.length += 1, null=== this.head || null=== this.tail) return this.head = new Se(null, null, e),
            void (this.tail = this.head);
            this.head.previous = new Se(this.head, null, e),
            this.head = this.head.previous
          },
          e.prototype.removeHead = function () {
            null !== this.head && (this.length -= 1, null !== this.head.next ? (this.head = this.head.next, this.head.previous = null) : (this.head = null, this.tail = null))
          },
          e.prototype.removeTail = function () {
            null !== this.tail && (this.length -= 1, null !== this.tail.previous ? (this.tail = this.tail.previous, this.tail.next = null) : (this.tail = null, this.head = null))
          },
          e
        }(),
        Ee = function (e, t) {
          this.level = e,
          this.data = t,
          this.time = new Date
        };
        function Pe(e) {
          switch (e) {
            case "DEBUG":
              return 0;
            case "INFO":
              return 1;
            case "WARNING":
              return 2;
            default:
              return 3
          }
        }
        var je = function () {
          function e() {
            this.logs = new Ce,
            this.max = 1e4,
            this.level = "INFO",
            this.listeners = new Set,
            this.redirectLogs()
          }
          return e.instance = function () {
            return e.singleton || (e.singleton = new e),
            e.singleton
          },
          e.prototype.save = function () {
            return we(this, void 0, void 0, (function () {
              var t,
              n,
              r;
              return xe(this, (function (o) {
                switch (o.label) {
                  case 0:
                    return [4,
                    (t = G.instance()).getSdRoot()];
                  case 1:
                    return n = o.sent(),
                    r = "".concat(n, "hdr_launcher_log.json"),
                    [
                      4,
                      t.fileExists(r)
                    ];
                  case 2:
                    return o.sent() ? [
                      4,
                      t.deleteFile(r)
                    ] : [
                      3,
                      4
                    ];
                  case 3:
                    o.sent(),
                    o.label = 4;
                  case 4:
                    return [4,
                    t.writeFile(r, JSON.stringify(e.instance().getAll())).then((function (e) {
                      var t = "Logs were written to sd:/hdr_launcher_log.json";
                      console.info(t),
                      alert(t)
                    })).catch ((function (e) {
                      var t = "Error while saving logs: ".concat(e);
                      console.error(t),
                      alert(t)
                    }))];
                  case 5:
                    return o.sent(),
                    [
                      2
                    ]
                }
              }))
            }))
          },
          e.prototype.setMax = function (e) {
            this.max = e
          },
          e.prototype.setLevel = function (e) {
            this.level = e,
            this.triggerListeners()
          },
          e.prototype.getLevel = function () {
            return this.level
          },
          e.prototype.triggerListeners = function () {
            var e = this;
            this.listeners.forEach((function (t) {
              if (null == t || void 0=== t.update) e.listeners.delete (t);
               else try {
                t.update()
              } catch (e) {
                alert("Error while calling back log listener ".concat(t, " : ").concat(e))
              }
            }))
          },
          e.prototype.add = function (e, t) {
            Pe(e) >= Pe(this.level) && (this.logs.prepend(new Ee(e, t)), this.logs.length > this.max && this.logs.removeTail(), this.triggerListeners())
          },
          e.prototype.registerChangeCallback = function (e) {
            this.listeners.add(e)
          },
          e.prototype.unregisterChangeCallback = function (e) {
            this.listeners.delete (e)
          },
          e.prototype.getAll = function () {
            return this.logs
          },
          e.prototype.clear = function () {
            e.instance().logs = new Ce,
            this.triggerListeners()
          },
          e.prototype.redirectLogs = function () {
            var t = console.debug;
            console.debug = function () {
              for (var n = [
              ], r = 0; r < arguments.length; r++) n[r] = arguments[r];
              try {
                t.apply(void 0, ke([], _e(n), !1))
              } catch (e) {
              }
              n.forEach((function (t) {
                return e.instance().add("DEBUG", t)
              }))
            };
            var n = console.log;
            console.log = function () {
              for (var t = [
              ], r = 0; r < arguments.length; r++) t[r] = arguments[r];
              try {
                n.apply(void 0, ke([], _e(t), !1))
              } catch (e) {
              }
              t.forEach((function (t) {
                return e.instance().add("INFO", t)
              }))
            };
            var r = console.info;
            console.info = function () {
              for (var t = [
              ], n = 0; n < arguments.length; n++) t[n] = arguments[n];
              try {
                r.apply(void 0, ke([], _e(t), !1))
              } catch (e) {
              }
              t.forEach((function (t) {
                return e.instance().add("INFO", t)
              }))
            };
            var o = console.warn;
            console.warn = function () {
              for (var t = [
              ], n = 0; n < arguments.length; n++) t[n] = arguments[n];
              try {
                o.apply(void 0, ke([], _e(t), !1))
              } catch (e) {
              }
              t.forEach((function (t) {
                return e.instance().add("WARNING", t)
              }))
            };
            var i = console.error;
            console.error = function () {
              for (var t = [
              ], n = 0; n < arguments.length; n++) t[n] = arguments[n];
              try {
                i.apply(void 0, ke([], _e(t), !1))
              } catch (e) {
              }
              t.forEach((function (t) {
                return e.instance().add("ERROR", t)
              }))
            };
            var a = console.trace;
            console.trace = function () {
              for (var t = [
              ], n = 0; n < arguments.length; n++) t[n] = arguments[n];
              try {
                a.apply(void 0, ke([], _e(t), !1))
              } catch (e) {
              }
              t.forEach((function (t) {
                return e.instance().add("ERROR", t)
              }))
            }
          },
          e
        }();
        !function () {
          function e() {
            var e = this;
            this.fadeInterval = null,
            this.music = new Audio("theme.wav"),
            this.music.load(),
            this.music.volume = .1,
            this.music.play(),
            this.music.addEventListener("ended", (function () {
              e.music.currentTime = 0,
              e.music.play()
            }))
          }
          e.singleton = function () {
            return void 0=== e.instance && (e.instance = new e),
            e.instance
          },
          e.prototype.isFading = function () {
            return this.fadeInterval
          },
          e.prototype.play = function () {
            var e = this;
            return new Promise((function () {
              return e.music.play()
            }))
          },
          e.prototype.pause = function () {
            var e = this;
            return new Promise((function () {
              return e.music.pause()
            }))
          },
          e.prototype.fadeOut = function () {
            return this.fadeTo(0)
          },
          e.prototype.fadeIn = function () {
            return this.fadeTo(.95)
          },
          e.prototype.fadeTo = function (t) {
            t = Math.min(Math.max(0, t), .95),
            null !== this.fadeInterval && clearInterval(this.fadeInterval);
            var n = this.music,
            r = this.music.volume;
            return new Promise((function (o) {
              e.singleton().fadeInterval = setInterval((function () {
                if (r !== t) r = Math.min(Math.max(r + .05 * Math.sign(t - r), 0), .95),
                n.volume = r;
                 else {
                  var i = e.singleton().fadeInterval;
                  null !== i && (clearInterval(i), e.singleton().fadeInterval = null, o(r))
                }
              }), 150)
            }))
          }
        }();
        function Oe(e) {
          var {
            basename: t,
            children: n,
            window: r
          }
          = e,
          o = (0, a.useRef) ();
          null == o.current && (o.current = f({
            window: r
          }));
          var i = o.current,
          [
            l,
            u
          ] = (0, a.useState) ({
            action: i.action,
            location: i.location
          });
          return (0, a.useLayoutEffect) ((() =>i.listen(u)), [
            i
          ]),
          (0, a.createElement) (B, {
            basename: t,
            children: n,
            location: l.location,
            navigationType: l.action,
            navigator: i
          })
        }
        var Te = function (e, t, n, r) {
          return new (n || (n = Promise)) ((function (o, i) {
            function a(e) {
              try {
                u(r.next(e))
              } catch (e) {
                i(e)
              }
            }
            function l(e) {
              try {
                u(r.throw (e))
              } catch (e) {
                i(e)
              }
            }
            function u(e) {
              var t;
              e.done ? o(e.value) : (t = e.value, t instanceof n ? t : new n((function (e) {
                e(t)
              }))).then(a, l)
            }
            u((r = r.apply(e, t || [
            ])).next())
          }))
        },
        Ne = function (e, t) {
          var n,
          r,
          o,
          i,
          a = {
            label: 0,
            sent: function () {
              if (1 & o[0]) throw o[1];
              return o[1]
            },
            trys: [
            ],
            ops: [
            ]
          };
          return i = {
            next: l(0),
            throw : l(1),
            return : l(2)
          },
          "function" == typeof Symbol && (i[Symbol.iterator] = function () {
            return this
          }),
          i;
          function l(i) {
            return function (l) {
              return function (i) {
                if (n) throw new TypeError("Generator is already executing.");
                for (; a; ) try {
                  if (n = 1, r && (o = 2 & i[0] ? r.return : i[0] ? r.throw || ((o = r.return ) && o.call(r), 0) : r.next) && !(o = o.call(r, i[1])).done) return o;
                  switch (r = 0, o && (i = [
                      2 & i[0],
                      o.value
                    ]), i[0]) {
                    case 0:
                    case 1:
                      o = i;
                      break;
                    case 4:
                      return a.label++,
                      {
                        value: i[1],
                        done: !1
                      };
                    case 5:
                      a.label++,
                      r = i[1],
                      i = [
                        0
                      ];
                      continue;
                    case 7:
                      i = a.ops.pop(),
                      a.trys.pop();
                      continue;
                    default:
                      if (!(o = a.trys, (o = o.length > 0 && o[o.length - 1]) || 6 !== i[0] && 2 !== i[0])) {
                        a = 0;
                        continue
                      }
                      if (3=== i[0] && (!o || i[1] > o[0] && i[1] < o[3])) {
                        a.label = i[1];
                        break
                      }
                      if (6=== i[0] && a.label < o[1]) {
                        a.label = o[1],
                        o = i;
                        break
                      }
                      if (o && a.label < o[2]) {
                        a.label = o[2],
                        a.ops.push(i);
                        break
                      }
                      o[2] && a.ops.pop(),
                      a.trys.pop();
                      continue
                  }
                  i = t.call(e, a)
                } catch (e) {
                  i = [
                    6,
                    e
                  ],
                  r = 0
                } finally {
                  n = o = 0
                }
                if (5 & i[0]) throw i[1];
                return {
                  value: i[0] ? i[1] : void 0,
                  done: !0
                }
              }([i,
              l])
            }
          }
        },
        Me = function () {
          function e() {
          }
          return e.pullRequests = function () {
            return Te(this, void 0, Promise, (function () {
              var t = this;
              return Ne(this, (function (n) {
                return [2,
                new Promise((function (n, r) {
                  return Te(t, void 0, void 0, (function () {
                    return Ne(this, (function (t) {
                      switch (t.label) {
                        case 0:
                          return null != e.prs ? [
                            3,
                            2
                          ] : [
                            4,
                            G.instance().getJson("https://api.github.com/repos/HDR-Development/HewDraw-Remix/pulls?per_page=100&state=open").then((function (t) {
                              return e.prs = t
                            })).catch ((function (e) {
                              return r(e)
                            }))
                          ];
                        case 1:
                          t.sent(),
                          t.label = 2;
                        case 2:
                          return n(e.prs),
                          [
                            2
                          ]
                      }
                    }))
                  }))
                }))]
              }))
            }))
          },
          e.prs = null,
          e
        }();
        var Fe = function () {
          function e() {
          }
          return e.request = function () {
            if (G.isNode()) return !0;
            var e = (new Date).getTime();
            return !(e - this.last_time < this.MIN_WAIT_TIME) && (this.last_time = e, !0)
          },
          e.last_time = (new Date).getTime(),
          e.MIN_WAIT_TIME = 150,
          e
        }();
        var Re = function () {
          return Re = Object.assign || function (e) {
            for (var t, n = 1, r = arguments.length; n < r; n++) for (var o in t = arguments[n]) Object.prototype.hasOwnProperty.call(t, o) && (e[o] = t[o]);
            return e
          },
          Re.apply(this, arguments)
        },
        De = a.forwardRef((function (e, n) {
          return (0, t.jsxs) ("button", Re({
            ref: n,
            style: e.style,
            className: e.className,
            autoFocus: e.autofocus,
            onMouseMove: function (e) {
              return e.currentTarget.focus()
            },
            onMouseEnter: function (e) {
              return e.currentTarget.focus()
            },
            onMouseLeave: function (e) {
              return e.currentTarget.blur()
            },
            onBlur: function (e) {
              Fe.request() || e.currentTarget.focus()
            },
            onFocus: function () {
              e.onFocus && e.onFocus()
            },
            onClick: e.onClick
          }, {
            children: [
              e.text,
              e.children
            ]
          }))
        }));
        function Le(e) {
          var n = (0, a.useRef) (null);
          return (0, t.jsx) (De, {
            ref: n,
            className: e.className,
            autofocus: e.autofocus,
            onFocus: function () {
              var t,
              r,
              o;
              if (e.onFocus && e.onFocus(), null != n) {
                if (!G.isNode()) {
                  var i = null=== (t = n.current) || void 0=== t ? void 0 : t.parentElement;
                  if (null != i) {
                    var a = i.getBoundingClientRect().bottom,
                    l = i.getBoundingClientRect().top,
                    u = null=== (r = n.current) || void 0=== r ? void 0 : r.nextElementSibling;
                    if (null != u) u.getBoundingClientRect().bottom > a && u.scrollIntoView(!1);
                    var s = null=== (o = n.current) || void 0=== o ? void 0 : o.previousElementSibling;
                    if (null != s) s.getBoundingClientRect().top < l && s.scrollIntoView(!0)
                  } else console.warn("no parent found for scrolling button!")
                }
              } else console.warn("Self ref not found for ScrollFocusButton!")
            },
            onClick: e.onClick,
            text: e.text,
            children: e.children
          })
        }
        var Ie = function () {
          return Ie = Object.assign || function (e) {
            for (var t, n = 1, r = arguments.length; n < r; n++) for (var o in t = arguments[n]) Object.prototype.hasOwnProperty.call(t, o) && (e[o] = t[o]);
            return e
          },
          Ie.apply(this, arguments)
        };
        function ze() {
          for (var e = [
          ], n = 0, r = je.instance().getAll().head; null !== r && n < 500; ) e.push((0, t.jsx) ("div", {
            children: "".concat(r.entry.level.toString(), " (").concat(r.entry.time.toLocaleTimeString(), "): ").concat(r.entry.data)
          }, n)),
          ++n,
          r = r.next;
          return e
        }
        var Ae = function () {
          return (0, t.jsx) ("div", Ie({
            className: "log-box",
            id: "log-box"
          }, {
            children: ze()
          }))
        },
        Be = function () {
          var e = function (t, n) {
            return e = Object.setPrototypeOf || {
              __proto__: [
              ]
            }
            instanceof Array && function (e, t) {
              e.__proto__ = t
            }
            || function (e, t) {
              for (var n in t) Object.prototype.hasOwnProperty.call(t, n) && (e[n] = t[n])
            },
            e(t, n)
          };
          return function (t, n) {
            if ("function" != typeof n && null !== n) throw new TypeError("Class extends value " + String(n) + " is not a constructor or null");
            function r() {
              this.constructor = t
            }
            e(t, n),
            t.prototype = null=== n ? Object.create(n) : (r.prototype = n.prototype, new r)
          }
        }(),
        Ue = function () {
          return Ue = Object.assign || function (e) {
            for (var t, n = 1, r = arguments.length; n < r; n++) for (var o in t = arguments[n]) Object.prototype.hasOwnProperty.call(t, o) && (e[o] = t[o]);
            return e
          },
          Ue.apply(this, arguments)
        },
        He = function (e, t, n, r) {
          return new (n || (n = Promise)) ((function (o, i) {
            function a(e) {
              try {
                u(r.next(e))
              } catch (e) {
                i(e)
              }
            }
            function l(e) {
              try {
                u(r.throw (e))
              } catch (e) {
                i(e)
              }
            }
            function u(e) {
              var t;
              e.done ? o(e.value) : (t = e.value, t instanceof n ? t : new n((function (e) {
                e(t)
              }))).then(a, l)
            }
            u((r = r.apply(e, t || [
            ])).next())
          }))
        },
        Ve = function (e, t) {
          var n,
          r,
          o,
          i,
          a = {
            label: 0,
            sent: function () {
              if (1 & o[0]) throw o[1];
              return o[1]
            },
            trys: [
            ],
            ops: [
            ]
          };
          return i = {
            next: l(0),
            throw : l(1),
            return : l(2)
          },
          "function" == typeof Symbol && (i[Symbol.iterator] = function () {
            return this
          }),
          i;
          function l(i) {
            return function (l) {
              return function (i) {
                if (n) throw new TypeError("Generator is already executing.");
                for (; a; ) try {
                  if (n = 1, r && (o = 2 & i[0] ? r.return : i[0] ? r.throw || ((o = r.return ) && o.call(r), 0) : r.next) && !(o = o.call(r, i[1])).done) return o;
                  switch (r = 0, o && (i = [
                      2 & i[0],
                      o.value
                    ]), i[0]) {
                    case 0:
                    case 1:
                      o = i;
                      break;
                    case 4:
                      return a.label++,
                      {
                        value: i[1],
                        done: !1
                      };
                    case 5:
                      a.label++,
                      r = i[1],
                      i = [
                        0
                      ];
                      continue;
                    case 7:
                      i = a.ops.pop(),
                      a.trys.pop();
                      continue;
                    default:
                      if (!(o = a.trys, (o = o.length > 0 && o[o.length - 1]) || 6 !== i[0] && 2 !== i[0])) {
                        a = 0;
                        continue
                      }
                      if (3=== i[0] && (!o || i[1] > o[0] && i[1] < o[3])) {
                        a.label = i[1];
                        break
                      }
                      if (6=== i[0] && a.label < o[1]) {
                        a.label = o[1],
                        o = i;
                        break
                      }
                      if (o && a.label < o[2]) {
                        a.label = o[2],
                        a.ops.push(i);
                        break
                      }
                      o[2] && a.ops.pop(),
                      a.trys.pop();
                      continue
                  }
                  i = t.call(e, a)
                } catch (e) {
                  i = [
                    6,
                    e
                  ],
                  r = 0
                } finally {
                  n = o = 0
                }
                if (5 & i[0]) throw i[1];
                return {
                  value: i[0] ? i[1] : void 0,
                  done: !0
                }
              }([i,
              l])
            }
          }
        },
        We = function (e) {
          function n(t) {
            var n = e.call(this, t) || this;
            return n.state = {
              logs: je.instance().getAll()
            },
            je.instance().registerChangeCallback(n),
            n
          }
          return Be(n, e),
          n.prototype.update = function () {
            this.setState({
              logs: je.instance().getAll()
            })
          },
          n.prototype.componentWillUnmount = function () {
            je.instance().unregisterChangeCallback(this)
          },
          n.prototype.render = function () {
            var e = this;
            function n(e) {
              return (0, t.jsx) ("option", Ue({
                value: e
              }, {
                children: e
              }), e)
            }
            return (0, t.jsxs) ("div", Ue({
              className: "full"
            }, {
              children: [
                (0, t.jsxs) ("select", Ue({
                  className: "simple-button inline",
                  name: "loglevels",
                  defaultValue: je.instance().getLevel(),
                  id: "loglevels",
                  onChange: function (e) {
                    je.instance().setLevel(e.target.value)
                  }
                }, {
                  children: [
                    n("DEBUG"),
                    n("INFO"),
                    n("WARNING"),
                    n("ERROR")
                  ]
                })),
                (0, t.jsx) ("button", Ue({
                  className: "simple-button inline",
                  onClick: function () {
                    je.instance().clear()
                  }
                }, {
                  children: " Clear Logs "
                })),
                (0, t.jsx) ("button", Ue({
                  className: "simple-button inline",
                  onClick: function () {
                    return He(e, void 0, void 0, (function () {
                      return Ve(this, (function (e) {
                        return [2,
                        je.instance().save()]
                      }))
                    }))
                  }
                }, {
                  children: " Save Logs "
                })),
                (0, t.jsx) (Ae, {
                })
              ]
            }))
          },
          n
        }(a.Component),
        qe = function () {
          var e = function (t, n) {
            return e = Object.setPrototypeOf || {
              __proto__: [
              ]
            }
            instanceof Array && function (e, t) {
              e.__proto__ = t
            }
            || function (e, t) {
              for (var n in t) Object.prototype.hasOwnProperty.call(t, n) && (e[n] = t[n])
            },
            e(t, n)
          };
          return function (t, n) {
            if ("function" != typeof n && null !== n) throw new TypeError("Class extends value " + String(n) + " is not a constructor or null");
            function r() {
              this.constructor = t
            }
            e(t, n),
            t.prototype = null=== n ? Object.create(n) : (r.prototype = n.prototype, new r)
          }
        }(),
        $e = function () {
          return $e = Object.assign || function (e) {
            for (var t, n = 1, r = arguments.length; n < r; n++) for (var o in t = arguments[n]) Object.prototype.hasOwnProperty.call(t, o) && (e[o] = t[o]);
            return e
          },
          $e.apply(this, arguments)
        },
        Qe = function (e) {
          function n() {
            var t = null !== e && e.apply(this, arguments) || this;
            return t.state = {
              isOpen: !1,
              contents: "No logs."
            },
            t
          }
          return qe(n, e),
          n.prototype.render = function () {
            var e = this;
            return (0, t.jsxs) ("div", $e({
              className: "sidebar-container".concat(this.state.isOpen ? " wide" : "")
            }, {
              children: [
                (0, t.jsx) ("div", $e({
                  className: "button-container"
                }, {
                  children: (0, t.jsx) (De, {
                    className: "open-button simple-button",
                    onClick: function () {
                      return e.setState({
                        isOpen: !e.state.isOpen,
                        contents: e.state.contents
                      })
                    },
                    text: this.state.isOpen ? "Close Logs" : "Open Logs"
                  })
                })),
                this.state.isOpen ? (0, t.jsx) ("div", $e({
                  className: "open-sidebar".concat(G.isNode() ? " blur-back" : " opaque")
                }, {
                  children: (0, t.jsx) (We, {
                  })
                })) : (0, t.jsx) ("div", {
                })
              ]
            }))
          },
          n
        }(a.Component),
        Ge = n(3108),
        Ke = n(3253);
        function Xe() {
          return (0, t.jsx) ("div", {
            children: G.isNode() ? (0, t.jsxs) ("div", {
              children: [
                (0, t.jsx) ("div", {
                  className: "bg"
                }),
                (0, t.jsx) ("div", {
                  className: "bg bg2"
                }),
                (0, t.jsx) ("div", {
                  className: "bg bg3"
                })
              ]
            }) : (0, t.jsx) ("div", {
              className: "gradient-background"
            })
          })
        }
        var Ye = function () {
          return Ye = Object.assign || function (e) {
            for (var t, n = 1, r = arguments.length; n < r; n++) for (var o in t = arguments[n]) Object.prototype.hasOwnProperty.call(t, o) && (e[o] = t[o]);
            return e
          },
          Ye.apply(this, arguments)
        };
        n.n(Ke) ().setAppElement("#root");
        var Je = a.memo((function (e) {
          return void 0=== e.progress || null == e.progress ? (0, t.jsx) ("div", {
          }) : (0, t.jsxs) ("div", Ye({
            className: "overlay-progress"
          }, {
            children: [
              (0, t.jsxs) ("div", Ye({
                className: "progress-block vertical-center"
              }, {
                children: [
                  e.animate ? (0, t.jsx) (Xe, {
                  }) : (0, t.jsx) ("div", {
                  }),
                  (0, t.jsx) ("h1", {
                    children: e.progress.title
                  }),
                  (0, t.jsx) (Ge.Z, {
                    className: "progress-wrapper",
                    completed: null == e.progress.progress ? 0 : 100 * e.progress.progress,
                    transitionDuration: "100ms",
                    isLabelVisible: !1,
                    bgColor: "var(--main-button-bg-color)",
                    borderRadius: "0px"
                  })
                ]
              })),
              (0, t.jsx) (Qe, {
              })
            ]
          }))
        })),
        Ze = n(8835),
        et = n.n(Ze),
        tt = n(2861),
        nt = n.n(tt),
        rt = n(8818),
        ot = n.n(rt),
        it = n(7431),
        at = n.n(it);
        function lt() {
          return lt = Object.assign || function (e) {
            for (var t = 1; t < arguments.length; t++) {
              var n = arguments[t];
              for (var r in n) Object.prototype.hasOwnProperty.call(n, r) && (e[r] = n[r])
            }
            return e
          },
          lt.apply(this, arguments)
        }
        var ut = [
          "children"
        ],
        st = function (e) {
          var t = e.children,
          n = function (e) {
            var t = void 0=== e ? {
            }
             : e,
            n = t.remarkParseOptions,
            r = t.remarkToRehypeOptions,
            o = t.rehypeReactOptions,
            i = t.remarkPlugins,
            l = void 0=== i ? [
            ] : i,
            u = t.rehypePlugins,
            s = void 0=== u ? [
            ] : u,
            c = t.onError,
            f = void 0=== c ? function () {
            }
             : c,
            p = (0, a.useState) (null),
            d = p[0],
            h = p[1];
            return [d,
            (0, a.useCallback) ((function (e) {
              et() ().use(nt(), n).use(l).use(ot(), r).use(s).use(at(), lt({
                createElement: a.createElement,
                Fragment: a.Fragment
              }, o)).process(e).then((function (e) {
                return h(e.result)
              })).catch (f)
            }), [
            ])]
          }(function (e, t) {
            if (null == e) return {
            };
            var n,
            r,
            o = {
            },
            i = Object.keys(e);
            for (r = 0; r < i.length; r++) n = i[r],
            t.indexOf(n) >= 0 || (o[n] = e[n]);
            return o
          }(e, ut)),
          r = n[0],
          o = n[1];
          return (0, a.useEffect) ((function () {
            o(t)
          }), [
            t,
            o
          ]),
          r
        },
        ct = function () {
          return ct = Object.assign || function (e) {
            for (var t, n = 1, r = arguments.length; n < r; n++) for (var o in t = arguments[n]) Object.prototype.hasOwnProperty.call(t, o) && (e[o] = t[o]);
            return e
          },
          ct.apply(this, arguments)
        };
        function ft(e) {
          return (0, t.jsxs) ("div", ct({
            className: "full"
          }, {
            children: [
              (0, t.jsx) ("h1", ct({
                style: {
                  color: "white"
                },
                className: "border-bottom"
              }, {
                children: e.pullRequest.title
              })),
              (0, t.jsxs) ("h4", ct({
                style: {
                  color: "white",
                  paddingTop: "5px",
                  paddingBottom: "5px"
                },
                className: "border-bottom"
              }, {
                children: [
                  "Labels:",
                  " ",
                  e.pullRequest.labels.map((function (e) {
                    return (0, t.jsxs) ("span", ct({
                      style: {
                        padding: "3px"
                      }
                    }, {
                      children: [
                        "[",
                        (0, t.jsx) ("span", ct({
                          style: {
                            color: "lightgreen"
                          }
                        }, {
                          children: String(e.name)
                        })),
                        "]"
                      ]
                    }))
                  }))
                ]
              })),
              0 != e.pullRequest.labels.filter((function (e) {
                return String(e.name).includes("includes assets")
              })).length ? (0, t.jsx) ("h4", ct({
                style: {
                  color: "yellow",
                  paddingTop: "5px",
                  paddingBottom: "5px"
                },
                className: "border-bottom"
              }, {
                children: "Warning: Pull Requests including assets typically take ~10 minutes to clone existing assets and install the PR changes."
              })) : (0, t.jsx) ("div", {
              }),
              (0, t.jsx) ("div", ct({
                className: "scrolling-fit"
              }, {
                children: (0, t.jsx) ("p", ct({
                  style: {
                    color: "white",
                    paddingTop: "10px",
                    paddingLeft: "18px"
                  }
                }, {
                  children: (0, t.jsx) (st, {
                    children: e.pullRequest.body
                  })
                }))
              }))
            ]
          }))
        }
        var pt = function () {
          return pt = Object.assign || function (e) {
            for (var t, n = 1, r = arguments.length; n < r; n++) for (var o in t = arguments[n]) Object.prototype.hasOwnProperty.call(t, o) && (e[o] = t[o]);
            return e
          },
          pt.apply(this, arguments)
        },
        dt = function (e, t, n, r) {
          return new (n || (n = Promise)) ((function (o, i) {
            function a(e) {
              try {
                u(r.next(e))
              } catch (e) {
                i(e)
              }
            }
            function l(e) {
              try {
                u(r.throw (e))
              } catch (e) {
                i(e)
              }
            }
            function u(e) {
              var t;
              e.done ? o(e.value) : (t = e.value, t instanceof n ? t : new n((function (e) {
                e(t)
              }))).then(a, l)
            }
            u((r = r.apply(e, t || [
            ])).next())
          }))
        },
        ht = function (e, t) {
          var n,
          r,
          o,
          i,
          a = {
            label: 0,
            sent: function () {
              if (1 & o[0]) throw o[1];
              return o[1]
            },
            trys: [
            ],
            ops: [
            ]
          };
          return i = {
            next: l(0),
            throw : l(1),
            return : l(2)
          },
          "function" == typeof Symbol && (i[Symbol.iterator] = function () {
            return this
          }),
          i;
          function l(i) {
            return function (l) {
              return function (i) {
                if (n) throw new TypeError("Generator is already executing.");
                for (; a; ) try {
                  if (n = 1, r && (o = 2 & i[0] ? r.return : i[0] ? r.throw || ((o = r.return ) && o.call(r), 0) : r.next) && !(o = o.call(r, i[1])).done) return o;
                  switch (r = 0, o && (i = [
                      2 & i[0],
                      o.value
                    ]), i[0]) {
                    case 0:
                    case 1:
                      o = i;
                      break;
                    case 4:
                      return a.label++,
                      {
                        value: i[1],
                        done: !1
                      };
                    case 5:
                      a.label++,
                      r = i[1],
                      i = [
                        0
                      ];
                      continue;
                    case 7:
                      i = a.ops.pop(),
                      a.trys.pop();
                      continue;
                    default:
                      if (!(o = a.trys, (o = o.length > 0 && o[o.length - 1]) || 6 !== i[0] && 2 !== i[0])) {
                        a = 0;
                        continue
                      }
                      if (3=== i[0] && (!o || i[1] > o[0] && i[1] < o[3])) {
                        a.label = i[1];
                        break
                      }
                      if (6=== i[0] && a.label < o[1]) {
                        a.label = o[1],
                        o = i;
                        break
                      }
                      if (o && a.label < o[2]) {
                        a.label = o[2],
                        a.ops.push(i);
                        break
                      }
                      o[2] && a.ops.pop(),
                      a.trys.pop();
                      continue
                  }
                  i = t.call(e, a)
                } catch (e) {
                  i = [
                    6,
                    e
                  ],
                  r = 0
                } finally {
                  n = o = 0
                }
                if (5 & i[0]) throw i[1];
                return {
                  value: i[0] ? i[1] : void 0,
                  done: !0
                }
              }([i,
              l])
            }
          }
        },
        gt = function (e, t) {
          var n = "function" == typeof Symbol && e[Symbol.iterator];
          if (!n) return e;
          var r,
          o,
          i = n.call(e),
          a = [
          ];
          try {
            for (; (void 0=== t || t-- > 0) && !(r = i.next()).done; ) a.push(r.value)
          } catch (e) {
            o = {
              error: e
            }
          } finally {
            try {
              r && !r.done && (n = i.return ) && n.call(i)
            } finally {
              if (o) throw o.error
            }
          }
          return a
        },
        mt = function (e) {
          var t = "function" == typeof Symbol && Symbol.iterator,
          n = t && e[t],
          r = 0;
          if (n) return n.call(e);
          if (e && "number" == typeof e.length) return {
            next: function () {
              return e && r >= e.length && (e = void 0),
              {
                value: e && e[r++],
                done: !e
              }
            }
          };
          throw new TypeError(t ? "Object is not iterable." : "Symbol.iterator is not defined.")
        };
        function vt() {
          var e = this,
          n = gt((0, a.useState) (null), 2),
          r = n[0],
          o = n[1],
          l = (0, a.useRef) (null),
          u = gt((0, a.useState) (null), 2),
          s = u[0],
          c = u[1],
          f = gt((0, a.useState) (null), 2),
          p = f[0],
          d = f[1],
          h = L();
          return (0, a.useEffect) ((function () {
            Me.pullRequests().then((function (e) {
              var t = e.filter((function (e) {
                return !e.draft
              }));
              o(t)
            })).catch ((function (e) {
              return alert("Error while getting pull requests: ".concat(e))
            }))
          }), [
          ]),
          (0, t.jsxs) ("div", pt({
            className: "overlay-progress scroll-hidden"
          }, {
            children: [
              null !== p ? (0, t.jsx) (Je, {
                progress: p,
                animate: G.isNode()
              }) : (0, t.jsx) ("div", {
              }),
              (0, t.jsxs) ("div", pt({
                className: "border-bottom"
              }, {
                children: [
                  (0, t.jsx) (De, {
                    ref: l,
                    autofocus: !0,
                    className: "simple-button-bigger",
                    onClick: function () {
                      return dt(e, void 0, void 0, (function () {
                        return ht(this, (function (e) {
                          return h(V.MAIN_MENU),
                          [
                            2
                          ]
                        }))
                      }))
                    },
                    text: "Exit"
                  }),
                  (0, t.jsx) ("p", pt({
                    id: "title",
                    className: "header-item"
                  }, {
                    children: "Pull Request Installation Menu"
                  }))
                ]
              })),
              null !== r ? (0, t.jsxs) ("div", pt({
                className: "stage-config-body border-bottom"
              }, {
                children: [
                  (0, t.jsx) ("div", pt({
                    className: "scrolling-fit-nobar left-side"
                  }, {
                    children: r.map((function (n) {
                      return (0, t.jsx) (Le, {
                        className: "longer-main-button".concat(G.isSwitch() ? " no-transition" : ""),
                        onFocus: function () {
                          c(n)
                        },
                        text: "".concat(n.title.length < 27 ? n.title : "".concat(n.title.substring(0, 24), "..."), " | #").concat(n.number, " "),
                        onClick: function () {
                          return dt(e, void 0, void 0, (function () {
                            var e,
                            t,
                            r,
                            o,
                            a,
                            l,
                            u,
                            s,
                            c,
                            f,
                            p,
                            h,
                            g,
                            m,
                            v,
                            y,
                            b,
                            w,
                            x;
                            return ht(this, (function (_) {
                              switch (_.label) {
                                case 0:
                                  return _.trys.push([0,
                                  25,
                                  ,
                                  26]),
                                  d(new i.Progress("Installing PR", "Installing a PR", 0)),
                                  [
                                    4,
                                    (e = G.instance()).getSdRoot()
                                  ];
                                case 1:
                                  return t = _.sent(),
                                  [
                                    4,
                                    e.getJson(n.comments_url, (function (e) {
                                      return d(e)
                                    }))
                                  ];
                                case 2:
                                  r = _.sent(),
                                  _.label = 3;
                                case 3:
                                  _.trys.push([3,
                                  22,
                                  23,
                                  24]),
                                  o = mt(r),
                                  a = o.next(),
                                  _.label = 4;
                                case 4:
                                  return a.done ? [
                                    3,
                                    21
                                  ] : (l = a.value).user.login.includes("github-actions") ? (console.info("parsing hdr-pr comment body."), (u = l.body).includes("[hdr-switch](https://") ? (s = u.indexOf("[hdr-switch](https://"), c = u.indexOf("https://", s), f = u.indexOf(")", c), 0=== (p = u.substring(c, f)).length ? (alert("Error: bad url of length 0 for PR comment body:\n".concat(u)), [
                                    3,
                                    20
                                  ]) : (console.info("downloading hdr-pr"), [
                                    4,
                                    e.downloadFile(p, "".concat(t, "downloads/pr.zip"), (function (e) {
                                      return d(e)
                                    }))
                                  ])) : [
                                    3,
                                    20
                                  ]) : [
                                    3,
                                    20
                                  ];
                                case 5:
                                  return _.sent(),
                                  console.info("removing existing hdr-pr"),
                                  d(new i.Progress("Extracting PR", "Extracting", 0)),
                                  [
                                    4,
                                    e.fileExists("".concat(t, "ultimate/mods/hdr-pr"))
                                  ];
                                case 6:
                                  return _.sent() ? [
                                    4,
                                    e.removeDirAll("".concat(t, "ultimate/mods/hdr-pr"))
                                  ] : [
                                    3,
                                    8
                                  ];
                                case 7:
                                  _.sent(),
                                  _.label = 8;
                                case 8:
                                  return console.info("extracting hdr-pr"),
                                  [
                                    4,
                                    e.unzip("".concat(t, "downloads/pr.zip"), t, (function (e) {
                                      return d(e)
                                    }))
                                  ];
                                case 9:
                                  return _.sent(),
                                  n.labels.filter((function (e) {
                                    return e.name.includes("includes assets")
                                  })).length && n.body.includes(".zip](https://") ? (console.info("beginning handling of hdr-assets-pr"), d(new i.Progress("Installing PR Assets", "Getting PR assets", 0)), h = n.body.indexOf(".zip](https://"), g = n.body.indexOf("https://", h), m = n.body.indexOf(")", g), 0=== (v = n.body.substring(g, m)).length ? (alert("Error: bad url of length 0 for parsing asset body:\n".concat(n.body)), [
                                    3,
                                    20
                                  ]) : (console.info("checking if hdr-assets-pr exists"), [
                                    4,
                                    e.dirExists("".concat(t, "ultimate/mods/hdr-assets-pr"))
                                  ])) : [
                                    3,
                                    19
                                  ];
                                case 10:
                                  return _.sent() ? [
                                    4,
                                    e.removeDirAll("".concat(t, "ultimate/mods/hdr-assets-pr"))
                                  ] : [
                                    3,
                                    12
                                  ];
                                case 11:
                                  _.sent(),
                                  _.label = 12;
                                case 12:
                                  return console.info("cloning hdr-assets dir"),
                                  [
                                    4,
                                    e.cloneMod("hdr-assets", "hdr-assets-pr", (function (e) {
                                      return d(e)
                                    }))
                                  ];
                                case 13:
                                  return _.sent(),
                                  d(new i.Progress("Downloading assets", "downloading assets", 0)),
                                  console.info("checking if a pr-assets.zip already exists"),
                                  [
                                    4,
                                    e.dirExists("".concat(t, "downloads/pr-assets.zip"))
                                  ];
                                case 14:
                                  return _.sent() ? (console.info("removing the existing pr-assets.zip"), [
                                    4,
                                    e.deleteFile("".concat(t, "downloads/pr-assets.zip"))
                                  ]) : [
                                    3,
                                    16
                                  ];
                                case 15:
                                  _.sent(),
                                  _.label = 16;
                                case 16:
                                  return console.info("downloading pr assets zip"),
                                  [
                                    4,
                                    e.downloadFile(v, "".concat(t, "downloads/pr-assets.zip"), (function (e) {
                                      return d(e)
                                    }))
                                  ];
                                case 17:
                                  return _.sent(),
                                  d(new i.Progress("Extracting assets", "Extracting assets", 0)),
                                  console.info("extracting pr assets"),
                                  [
                                    4,
                                    e.unzip("".concat(t, "downloads/pr-assets.zip"), "".concat(t, "ultimate/mods/hdr-assets-pr/"), (function (e) {
                                      return d(e)
                                    }))
                                  ];
                                case 18:
                                  return _.sent(),
                                  alert("Pull request and assets downloaded! Please disable 'hdr' and 'HDR Assets' in Arcadia, and enable 'hdr-pr' and 'hdr-assets-pr' instead."),
                                  e.openModManager(),
                                  d(null),
                                  [
                                    2
                                  ];
                                case 19:
                                  return alert("Pull request downloaded! Please disable 'hdr' in Arcadia, and enable 'hdr-pr' instead."),
                                  e.openModManager(),
                                  d(null),
                                  [
                                    2
                                  ];
                                case 20:
                                  return a = o.next(),
                                  [
                                    3,
                                    4
                                  ];
                                case 21:
                                  return [3,
                                  24];
                                case 22:
                                  return y = _.sent(),
                                  w = {
                                    error: y
                                  },
                                  [
                                    3,
                                    24
                                  ];
                                case 23:
                                  try {
                                    a && !a.done && (x = o.return ) && x.call(o)
                                  } finally {
                                    if (w) throw w.error
                                  }
                                  return [7];
                                case 24:
                                  return [3,
                                  26];
                                case 25:
                                  return b = _.sent(),
                                  alert("Error while downloading PR: ".concat(b)),
                                  d(null),
                                  [
                                    3,
                                    26
                                  ];
                                case 26:
                                  return [2]
                              }
                            }))
                          }))
                        }
                      })
                    }))
                  })),
                  (0, t.jsx) ("div", pt({
                    className: "right-side-pr thick-border"
                  }, {
                    children: null !== s ? (0, t.jsx) (ft, {
                      pullRequest: s
                    }) : (0, t.jsx) ("div", {
                    })
                  }))
                ]
              })) : (0, t.jsx) ("h1", pt({
                style: {
                  color: "white"
                }
              }, {
                children: "Getting pull requests..."
              })),
              (0, t.jsx) (Qe, {
              })
            ]
          }))
        }
        var yt = function () {
          return yt = Object.assign || function (e) {
            for (var t, n = 1, r = arguments.length; n < r; n++) for (var o in t = arguments[n]) Object.prototype.hasOwnProperty.call(t, o) && (e[o] = t[o]);
            return e
          },
          yt.apply(this, arguments)
        },
        bt = function (e, t) {
          var n = "function" == typeof Symbol && e[Symbol.iterator];
          if (!n) return e;
          var r,
          o,
          i = n.call(e),
          a = [
          ];
          try {
            for (; (void 0=== t || t-- > 0) && !(r = i.next()).done; ) a.push(r.value)
          } catch (e) {
            o = {
              error: e
            }
          } finally {
            try {
              r && !r.done && (n = i.return ) && n.call(i)
            } finally {
              if (o) throw o.error
            }
          }
          return a
        };
        function wt(e) {
          var n = bt((0, a.useState) (!1), 2),
          r = n[0],
          o = n[1];
          return (0, a.useEffect) ((function () {
            void 0 !== e.checkStatus && e.checkStatus().then((function (e) {
              return o(e)
            })).catch ((function (e) {
              return alert(e)
            }))
          }), [
          ]),
          (0, t.jsxs) ("button", yt({
            className: e.className,
            autoFocus: e.autofocus,
            onMouseMove: function (e) {
              return e.currentTarget.focus()
            },
            onMouseEnter: function (e) {
              return e.currentTarget.focus()
            },
            onMouseLeave: function (e) {
              return e.currentTarget.blur()
            },
            onBlur: function (e) {
              Fe.request() || e.currentTarget.focus()
            },
            onFocus: function () {
              e.onFocus && e.onFocus()
            },
            onClick: function () {
              e.onClick().then((function () {
                void 0 !== e.checkStatus && e.checkStatus().then((function (e) {
                  return o(e)
                })).catch ((function (e) {
                  return alert(e)
                }))
              })).catch ((function (e) {
                return alert(e)
              }))
            }
          }, {
            children: [
              e.text,
              " ",
              (0, t.jsx) ("input", {
                className: "focus-check",
                type: "checkbox",
                readOnly: !0,
                checked: r
              })
            ]
          }), e.text)
        }
        var xt = function (e, t, n, r) {
          return new (n || (n = Promise)) ((function (o, i) {
            function a(e) {
              try {
                u(r.next(e))
              } catch (e) {
                i(e)
              }
            }
            function l(e) {
              try {
                u(r.throw (e))
              } catch (e) {
                i(e)
              }
            }
            function u(e) {
              var t;
              e.done ? o(e.value) : (t = e.value, t instanceof n ? t : new n((function (e) {
                e(t)
              }))).then(a, l)
            }
            u((r = r.apply(e, t || [
            ])).next())
          }))
        },
        _t = function (e, t) {
          var n,
          r,
          o,
          i,
          a = {
            label: 0,
            sent: function () {
              if (1 & o[0]) throw o[1];
              return o[1]
            },
            trys: [
            ],
            ops: [
            ]
          };
          return i = {
            next: l(0),
            throw : l(1),
            return : l(2)
          },
          "function" == typeof Symbol && (i[Symbol.iterator] = function () {
            return this
          }),
          i;
          function l(i) {
            return function (l) {
              return function (i) {
                if (n) throw new TypeError("Generator is already executing.");
                for (; a; ) try {
                  if (n = 1, r && (o = 2 & i[0] ? r.return : i[0] ? r.throw || ((o = r.return ) && o.call(r), 0) : r.next) && !(o = o.call(r, i[1])).done) return o;
                  switch (r = 0, o && (i = [
                      2 & i[0],
                      o.value
                    ]), i[0]) {
                    case 0:
                    case 1:
                      o = i;
                      break;
                    case 4:
                      return a.label++,
                      {
                        value: i[1],
                        done: !1
                      };
                    case 5:
                      a.label++,
                      r = i[1],
                      i = [
                        0
                      ];
                      continue;
                    case 7:
                      i = a.ops.pop(),
                      a.trys.pop();
                      continue;
                    default:
                      if (!(o = a.trys, (o = o.length > 0 && o[o.length - 1]) || 6 !== i[0] && 2 !== i[0])) {
                        a = 0;
                        continue
                      }
                      if (3=== i[0] && (!o || i[1] > o[0] && i[1] < o[3])) {
                        a.label = i[1];
                        break
                      }
                      if (6=== i[0] && a.label < o[1]) {
                        a.label = o[1],
                        o = i;
                        break
                      }
                      if (o && a.label < o[2]) {
                        a.label = o[2],
                        a.ops.push(i);
                        break
                      }
                      o[2] && a.ops.pop(),
                      a.trys.pop();
                      continue
                  }
                  i = t.call(e, a)
                } catch (e) {
                  i = [
                    6,
                    e
                  ],
                  r = 0
                } finally {
                  n = o = 0
                }
                if (5 & i[0]) throw i[1];
                return {
                  value: i[0] ? i[1] : void 0,
                  done: !0
                }
              }([i,
              l])
            }
          }
        },
        kt = function (e, t) {
          var n = "function" == typeof Symbol && e[Symbol.iterator];
          if (!n) return e;
          var r,
          o,
          i = n.call(e),
          a = [
          ];
          try {
            for (; (void 0=== t || t-- > 0) && !(r = i.next()).done; ) a.push(r.value)
          } catch (e) {
            o = {
              error: e
            }
          } finally {
            try {
              r && !r.done && (n = i.return ) && n.call(i)
            } finally {
              if (o) throw o.error
            }
          }
          return a
        },
        St = function (e, t, n) {
          if (n || 2=== arguments.length) for (var r, o = 0, i = t.length; o < i; o++) !r && o in t || (r || (r = Array.prototype.slice.call(t, 0, o)), r[o] = t[o]);
          return e.concat(r || Array.prototype.slice.call(t))
        },
        Ct = function (e) {
          var t = "function" == typeof Symbol && Symbol.iterator,
          n = t && e[t],
          r = 0;
          if (n) return n.call(e);
          if (e && "number" == typeof e.length) return {
            next: function () {
              return e && r >= e.length && (e = void 0),
              {
                value: e && e[r++],
                done: !e
              }
            }
          };
          throw new TypeError(t ? "Object is not iterable." : "Symbol.iterator is not defined.")
        },
        Et = function () {
          function e() {
          }
          return e.prototype.getByDisplay = function (t) {
            return xt(this, void 0, Promise, (function () {
              return _t(this, (function (n) {
                if (!t) throw new Error("display_name was not valid!");
                return this.loadCache(),
                [
                  2,
                  e.display_map.get(t)
                ]
              }))
            }))
          },
          e.prototype.getById = function (t) {
            return xt(this, void 0, Promise, (function () {
              return _t(this, (function (n) {
                if (!t) throw new Error("display_name was not valid!");
                return this.loadCache(),
                [
                  2,
                  e.id_map.get(t)
                ]
              }))
            }))
          },
          e.prototype.list = function () {
            return xt(this, void 0, Promise, (function () {
              return _t(this, (function (t) {
                return this.loadCache(),
                [
                  2,
                  St([], kt(e.display_map.values()), !1)
                ]
              }))
            }))
          },
          e.prototype.loadCache = function () {
            var t,
            n,
            r;
            if (0 == e.display_map.size) {
              var o = Object.keys(Pt);
              try {
                for (var i = Ct(o), a = i.next(); !a.done; a = i.next()) {
                  var l = a.value,
                  u = null=== (r = Pt[l]) || void 0=== r ? void 0 : r.display_name;
                  e.display_map.set(u, {
                    name_id: l,
                    display_name: u
                  }),
                  e.id_map.set(l, {
                    name_id: l,
                    display_name: u
                  })
                }
              } catch (e) {
                t = {
                  error: e
                }
              } finally {
                try {
                  a && !a.done && (n = i.return ) && n.call(i)
                } finally {
                  if (t) throw t.error
                }
              }
            }
          },
          e.display_map = new Map,
          e.id_map = new Map,
          e
        }(),
        Pt = {
          BattleField: {
            display_name: "Battlefield"
          },
          BattleFieldL: {
            display_name: "Big Battlefield"
          },
          End: {
            display_name: "Final Destination"
          },
          BossStage_Final2: {
            display_name: "Deadline"
          },
          Mario_Castle64: {
            display_name: "Peach's Castle 64"
          },
          DK_Jungle: {
            display_name: "Bramble Blast"
          },
          Zelda_Hyrule: {
            display_name: "Hyrule Castle 64"
          },
          Kirby_Pupupu64: {
            display_name: "Dreamland"
          },
          Poke_Yamabuki: {
            display_name: "Saffron City"
          },
          Mario_Past64: {
            display_name: "Mushroom Kingdom"
          },
          Mario_CastleDx: {
            display_name: "Bowser's Castle"
          },
          Mario_Rainbow: {
            display_name: "Rainbow Cruise"
          },
          DK_WaterFall: {
            display_name: "Kongo Falls"
          },
          DK_Lodge: {
            display_name: "Jungle Japes"
          },
          Zelda_Greatbay: {
            display_name: "Great Bay"
          },
          Zelda_Temple: {
            display_name: "Hyrule Temple"
          },
          Metroid_ZebesDx: {
            display_name: "Brinstar"
          },
          Yoshi_Yoster: {
            display_name: "Dinosaur Land"
          },
          Yoshi_CartBoard: {
            display_name: "Yoshi's Story"
          },
          Kirby_Fountain: {
            display_name: "Fountain of Dreams"
          },
          Kirby_Greens: {
            display_name: "Green Greens"
          },
          Fox_Corneria: {
            display_name: "Corneria"
          },
          Fox_Venom: {
            display_name: "Venom"
          },
          Poke_Stadium: {
            display_name: "Pokémon Stadium"
          },
          Mother_Onett: {
            display_name: "Onett"
          },
          Mario_PastUsa: {
            display_name: "Mushroom Kingdom II"
          },
          Metroid_Kraid: {
            display_name: "Brinstar Depths"
          },
          Yoshi_Story: {
            display_name: "Yoshi's Island (Brawl)"
          },
          Fzero_Bigblue: {
            display_name: "Big Blue"
          },
          Mother_Fourside: {
            display_name: "Fourside"
          },
          Mario_Dolpic: {
            display_name: "Delfino Plaza"
          },
          Mario_PastX: {
            display_name: "Mushroomy Kingdom"
          },
          Kart_CircuitX: {
            display_name: "Figure 8 Circuit"
          },
          Wario_Madein: {
            display_name: "Wario Land"
          },
          Zelda_Oldin: {
            display_name: "Bridge of Elden"
          },
          Metroid_Norfair: {
            display_name: "Norfair"
          },
          Metroid_Orpheon: {
            display_name: "Frigate Orpheon"
          },
          Yoshi_Island: {
            display_name: "Yoshi's Island"
          },
          Kirby_Halberd: {
            display_name: "Halberd"
          },
          Fox_LylatCruise: {
            display_name: "Lylat Cruise"
          },
          Poke_Stadium2: {
            display_name: "Pokémon Stadium 3"
          },
          Fzero_Porttown: {
            display_name: "Port Town Aero Dive"
          },
          FE_Siege: {
            display_name: "Castle Siege"
          },
          Pikmin_Planet: {
            display_name: "Distant Planet"
          },
          Animal_Island: {
            display_name: "Tortimer Island"
          },
          Animal_Village: {
            display_name: "Smashville"
          },
          Mother_Newpork: {
            display_name: "New Pork Town"
          },
          Ice_Top: {
            display_name: "Summit"
          },
          Icarus_SkyWorld: {
            display_name: "Skyworld"
          },
          MG_Shadowmoses: {
            display_name: "Shadow Moses Island"
          },
          LuigiMansion: {
            display_name: "Luigi's Mansion"
          },
          Zelda_Pirates: {
            display_name: "Ganon's Tower"
          },
          Poke_Tengam: {
            display_name: "Spear Pillar"
          },
          MarioBros: {
            display_name: "Mario Bros."
          },
          Plankton: {
            display_name: "Electroplankton"
          },
          Sonic_Greenhill: {
            display_name: "Sky Sanctuary Zone"
          },
          Mario_3DLand: {
            display_name: "3D Land"
          },
          Mario_NewBros2: {
            display_name: "World 1-2"
          },
          Mario_Paper: {
            display_name: "Paper Mario"
          },
          Zelda_Gerudo: {
            display_name: "Gerudo Valley"
          },
          Zelda_Train: {
            display_name: "Spirit Tracks"
          },
          Kirby_Gameboy: {
            display_name: "Dreamland GB"
          },
          Poke_Unova: {
            display_name: "Unova Pokémon League"
          },
          Poke_Tower: {
            display_name: "Prism Tower"
          },
          Fzero_Mutecity3DS: {
            display_name: "Mute City"
          },
          Mother_Magicant: {
            display_name: "Magicant"
          },
          FE_Arena: {
            display_name: "Arena Ferox"
          },
          Icarus_Uprising: {
            display_name: "Reset Bomb Forest"
          },
          BalloonFight: {
            display_name: "Balloon Fight"
          },
          NintenDogs: {
            display_name: "NintenDogs"
          },
          StreetPass: {
            display_name: "Find Mii"
          },
          Tomodachi: {
            display_name: "Tomodachi Life"
          },
          Pictochat2: {
            display_name: "Pictochat 2"
          },
          Mario_Uworld: {
            display_name: "Snake Train Chamber"
          },
          Mario_Galaxy: {
            display_name: "Mario Galaxy"
          },
          Kart_CircuitFor: {
            display_name: "Mario Circuit"
          },
          Zelda_Skyward: {
            display_name: "Skyloft"
          },
          Kirby_Cave: {
            display_name: "Great Cave Offensive"
          },
          Poke_Kalos: {
            display_name: "Kalos Pokémon League"
          },
          FE_Colloseum: {
            display_name: "Colloseum"
          },
          FlatZoneX: {
            display_name: "Flat Zone"
          },
          Icarus_Angeland: {
            display_name: "Palutena's Temple"
          },
          Wario_Gamer: {
            display_name: "Gamer"
          },
          Pikmin_Garden: {
            display_name: "Garden of Hope"
          },
          Animal_City: {
            display_name: "Town & City"
          },
          WiiFit: {
            display_name: "Wii Fit Studio"
          },
          PunchOutSB: {
            display_name: "Boxing Ring (SSB)"
          },
          Xeno_Gaur: {
            display_name: "Guar Plain"
          },
          DuckHunt: {
            display_name: "Duck Hunt"
          },
          WreckingCrew: {
            display_name: "Realm of Gamecube"
          },
          Pilotwings: {
            display_name: "Pilotwings"
          },
          WufuIsland: {
            display_name: "Wuhu Island"
          },
          Sonic_Windyhill: {
            display_name: "Windy Hill Zone"
          },
          Rock_Wily: {
            display_name: "Wily's Castle"
          },
          Pac_Land: {
            display_name: "Pac Land"
          },
          Mario_Maker: {
            display_name: "Mario Maker"
          },
          SF_Suzaku: {
            display_name: "Suzaku Castle"
          },
          FF_Midgar: {
            display_name: "Midgar"
          },
          Bayo_Clock: {
            display_name: "Umbra Clock Tower"
          },
          Mario_Odyssey: {
            display_name: "New Donk City"
          },
          Zelda_Tower: {
            display_name: "Great Plateau Tower"
          },
          Spla_Parking: {
            display_name: "Moray Towers"
          },
          Dracula_Castle: {
            display_name: "Dracula's Castle"
          },
          Jack_Mementoes: {
            display_name: "Mementos"
          },
          Brave_Altar: {
            display_name: "Yggdrasil's Altar"
          },
          Buddy_Spiral: {
            display_name: "Spiral Mountain"
          },
          Dolly_Stadium: {
            display_name: "KoF Stadium"
          },
          FE_Shrine: {
            display_name: "Garreg Mach Monastery"
          },
          Tantan_Spring: {
            display_name: "Spring Stadium"
          },
          Pickel_World: {
            display_name: "Minecraft World"
          },
          FF_Cave: {
            display_name: "Northern Cave"
          },
          Xeno_Alst: {
            display_name: "Cloud Sea of Alrest"
          },
          Demon_Dojo: {
            display_name: "Mishima Dojo"
          },
          Trail_Castle: {
            display_name: "Hallow Bastion"
          },
          BattleFieldS: {
            display_name: "Duel Battlefield"
          }
        },
        jt = function (e, t, n, r) {
          return new (n || (n = Promise)) ((function (o, i) {
            function a(e) {
              try {
                u(r.next(e))
              } catch (e) {
                i(e)
              }
            }
            function l(e) {
              try {
                u(r.throw (e))
              } catch (e) {
                i(e)
              }
            }
            function u(e) {
              var t;
              e.done ? o(e.value) : (t = e.value, t instanceof n ? t : new n((function (e) {
                e(t)
              }))).then(a, l)
            }
            u((r = r.apply(e, t || [
            ])).next())
          }))
        },
        Ot = function (e, t) {
          var n,
          r,
          o,
          i,
          a = {
            label: 0,
            sent: function () {
              if (1 & o[0]) throw o[1];
              return o[1]
            },
            trys: [
            ],
            ops: [
            ]
          };
          return i = {
            next: l(0),
            throw : l(1),
            return : l(2)
          },
          "function" == typeof Symbol && (i[Symbol.iterator] = function () {
            return this
          }),
          i;
          function l(i) {
            return function (l) {
              return function (i) {
                if (n) throw new TypeError("Generator is already executing.");
                for (; a; ) try {
                  if (n = 1, r && (o = 2 & i[0] ? r.return : i[0] ? r.throw || ((o = r.return ) && o.call(r), 0) : r.next) && !(o = o.call(r, i[1])).done) return o;
                  switch (r = 0, o && (i = [
                      2 & i[0],
                      o.value
                    ]), i[0]) {
                    case 0:
                    case 1:
                      o = i;
                      break;
                    case 4:
                      return a.label++,
                      {
                        value: i[1],
                        done: !1
                      };
                    case 5:
                      a.label++,
                      r = i[1],
                      i = [
                        0
                      ];
                      continue;
                    case 7:
                      i = a.ops.pop(),
                      a.trys.pop();
                      continue;
                    default:
                      if (!(o = a.trys, (o = o.length > 0 && o[o.length - 1]) || 6 !== i[0] && 2 !== i[0])) {
                        a = 0;
                        continue
                      }
                      if (3=== i[0] && (!o || i[1] > o[0] && i[1] < o[3])) {
                        a.label = i[1];
                        break
                      }
                      if (6=== i[0] && a.label < o[1]) {
                        a.label = o[1],
                        o = i;
                        break
                      }
                      if (o && a.label < o[2]) {
                        a.label = o[2],
                        a.ops.push(i);
                        break
                      }
                      o[2] && a.ops.pop(),
                      a.trys.pop();
                      continue
                  }
                  i = t.call(e, a)
                } catch (e) {
                  i = [
                    6,
                    e
                  ],
                  r = 0
                } finally {
                  n = o = 0
                }
                if (5 & i[0]) throw i[1];
                return {
                  value: i[0] ? i[1] : void 0,
                  done: !0
                }
              }([i,
              l])
            }
          }
        },
        Tt = function (e) {
          var t = "function" == typeof Symbol && Symbol.iterator,
          n = t && e[t],
          r = 0;
          if (n) return n.call(e);
          if (e && "number" == typeof e.length) return {
            next: function () {
              return e && r >= e.length && (e = void 0),
              {
                value: e && e[r++],
                done: !e
              }
            }
          };
          throw new TypeError(t ? "Object is not iterable." : "Symbol.iterator is not defined.")
        },
        Nt = "ultimate/hdr-config/tourney_mode.json";
        (new Et).list().then((function (e) {
          return e.forEach((function (e) {
            try {
              n(3429) ("./stage_2_".concat(e.name_id.toLowerCase(), ".jpg"))
            } catch (t) {
              console.warn("Could not find stage preview for: ".concat(e.name_id))
            }
          }))
        }));
        var Mt = function () {
          function e(e, t, n) {
            this.enabled = e,
            this.starters = t,
            this.counterpicks = n
          }
          return e.prototype.includes = function (e) {
            return !(void 0=== this.starters.find((function (t) {
              return e.name_id=== t.name_id
            })) || void 0=== this.counterpicks.find((function (t) {
              return e.name_id=== t.name_id
            })))
          },
          e
        }();
        function Ft(e) {
          return jt(this, void 0, Promise, (function () {
            var t = this;
            return Ot(this, (function (n) {
              return [2,
              new Promise((function (n, r) {
                return jt(t, void 0, void 0, (function () {
                  var t,
                  o,
                  i,
                  a,
                  l,
                  u;
                  return Ot(this, (function (s) {
                    switch (s.label) {
                      case 0:
                        return s.trys.push([0,
                        6,
                        ,
                        7]),
                        [
                          4,
                          (t = G.instance()).getSdRoot()
                        ];
                      case 1:
                        return o = s.sent(),
                        i = {
                          enabled: e.enabled,
                          starters: [
                          ],
                          counterpicks: [
                          ]
                        },
                        new Et,
                        i.counterpicks = e.counterpicks.map((function (e) {
                          return e.name_id
                        })),
                        i.starters = e.starters.map((function (e) {
                          return e.name_id
                        })),
                        a = JSON.stringify(i),
                        l = o + "ultimate/hdr-config/",
                        [
                          4,
                          t.fileExists(l)
                        ];
                      case 2:
                        return s.sent() ? [
                          3,
                          4
                        ] : [
                          4,
                          t.mkdir(l)
                        ];
                      case 3:
                        s.sent(),
                        s.label = 4;
                      case 4:
                        return [4,
                        G.instance().writeFile(o + Nt, a)];
                      case 5:
                        return s.sent(),
                        n(),
                        [
                          3,
                          7
                        ];
                      case 6:
                        return u = s.sent(),
                        r(u),
                        [
                          3,
                          7
                        ];
                      case 7:
                        return [2]
                    }
                  }))
                }))
              }))]
            }))
          }))
        }
        var Rt = function () {
          return Rt = Object.assign || function (e) {
            for (var t, n = 1, r = arguments.length; n < r; n++) for (var o in t = arguments[n]) Object.prototype.hasOwnProperty.call(t, o) && (e[o] = t[o]);
            return e
          },
          Rt.apply(this, arguments)
        },
        Dt = function (e) {
          return (0, t.jsx) ("div", Rt({
            className: "overlay-progress scroll-hidden"
          }, {
            children: e.children
          }))
        },
        Lt = function () {
          return Lt = Object.assign || function (e) {
            for (var t, n = 1, r = arguments.length; n < r; n++) for (var o in t = arguments[n]) Object.prototype.hasOwnProperty.call(t, o) && (e[o] = t[o]);
            return e
          },
          Lt.apply(this, arguments)
        },
        It = a.forwardRef((function (e, n) {
          return (0, t.jsx) ("select", Lt({
            style: e.style,
            ref: n,
            className: e.className,
            autoFocus: e.autofocus,
            defaultValue: e.defaultValue,
            value: e.forcedValue,
            onMouseMove: function (e) {
              return e.currentTarget.focus()
            },
            onMouseEnter: function (e) {
              return e.currentTarget.focus()
            },
            onMouseLeave: function (e) {
              return e.currentTarget.blur()
            },
            onBlur: function (e) {
              Fe.request() || e.currentTarget.focus()
            },
            onFocus: function () {
              e.onFocus && e.onFocus()
            },
            onChange: e.onChange
          }, {
            children: e.options.map((function (e) {
              return (0, t.jsx) ("option", Lt({
                value: e
              }, {
                children: e
              }), e)
            }))
          }))
        })),
        zt = function () {
          return zt = Object.assign || function (e) {
            for (var t, n = 1, r = arguments.length; n < r; n++) for (var o in t = arguments[n]) Object.prototype.hasOwnProperty.call(t, o) && (e[o] = t[o]);
            return e
          },
          zt.apply(this, arguments)
        },
        At = function (e, t, n, r) {
          return new (n || (n = Promise)) ((function (o, i) {
            function a(e) {
              try {
                u(r.next(e))
              } catch (e) {
                i(e)
              }
            }
            function l(e) {
              try {
                u(r.throw (e))
              } catch (e) {
                i(e)
              }
            }
            function u(e) {
              var t;
              e.done ? o(e.value) : (t = e.value, t instanceof n ? t : new n((function (e) {
                e(t)
              }))).then(a, l)
            }
            u((r = r.apply(e, t || [
            ])).next())
          }))
        },
        Bt = function (e, t) {
          var n,
          r,
          o,
          i,
          a = {
            label: 0,
            sent: function () {
              if (1 & o[0]) throw o[1];
              return o[1]
            },
            trys: [
            ],
            ops: [
            ]
          };
          return i = {
            next: l(0),
            throw : l(1),
            return : l(2)
          },
          "function" == typeof Symbol && (i[Symbol.iterator] = function () {
            return this
          }),
          i;
          function l(i) {
            return function (l) {
              return function (i) {
                if (n) throw new TypeError("Generator is already executing.");
                for (; a; ) try {
                  if (n = 1, r && (o = 2 & i[0] ? r.return : i[0] ? r.throw || ((o = r.return ) && o.call(r), 0) : r.next) && !(o = o.call(r, i[1])).done) return o;
                  switch (r = 0, o && (i = [
                      2 & i[0],
                      o.value
                    ]), i[0]) {
                    case 0:
                    case 1:
                      o = i;
                      break;
                    case 4:
                      return a.label++,
                      {
                        value: i[1],
                        done: !1
                      };
                    case 5:
                      a.label++,
                      r = i[1],
                      i = [
                        0
                      ];
                      continue;
                    case 7:
                      i = a.ops.pop(),
                      a.trys.pop();
                      continue;
                    default:
                      if (!(o = a.trys, (o = o.length > 0 && o[o.length - 1]) || 6 !== i[0] && 2 !== i[0])) {
                        a = 0;
                        continue
                      }
                      if (3=== i[0] && (!o || i[1] > o[0] && i[1] < o[3])) {
                        a.label = i[1];
                        break
                      }
                      if (6=== i[0] && a.label < o[1]) {
                        a.label = o[1],
                        o = i;
                        break
                      }
                      if (o && a.label < o[2]) {
                        a.label = o[2],
                        a.ops.push(i);
                        break
                      }
                      o[2] && a.ops.pop(),
                      a.trys.pop();
                      continue
                  }
                  i = t.call(e, a)
                } catch (e) {
                  i = [
                    6,
                    e
                  ],
                  r = 0
                } finally {
                  n = o = 0
                }
                if (5 & i[0]) throw i[1];
                return {
                  value: i[0] ? i[1] : void 0,
                  done: !0
                }
              }([i,
              l])
            }
          }
        },
        Ut = function (e, t) {
          var n = "function" == typeof Symbol && e[Symbol.iterator];
          if (!n) return e;
          var r,
          o,
          i = n.call(e),
          a = [
          ];
          try {
            for (; (void 0=== t || t-- > 0) && !(r = i.next()).done; ) a.push(r.value)
          } catch (e) {
            o = {
              error: e
            }
          } finally {
            try {
              r && !r.done && (n = i.return ) && n.call(i)
            } finally {
              if (o) throw o.error
            }
          }
          return a
        };
        function Ht(e) {
          var n = this,
          r = Ut((0, a.useState) (e.stages), 2),
          o = r[0],
          i = r[1];
          return (0, t.jsx) ("div", zt({
            style: {
              height: "300px",
              position: "relative",
              padding: 0
            }
          }, {
            children: (0, t.jsxs) ("div", zt({
              className: "thick-border",
              style: {
                position: "relative",
                top: "2.5%",
                left: "2.5%",
                height: "95%",
                width: "95%"
              }
            }, {
              children: [
                (0, t.jsxs) ("h2", zt({
                  style: {
                    color: "white",
                    backgroundColor: "var(--main-button-bg-color)",
                    padding: 5
                  },
                  className: "border-bottom"
                }, {
                  children: [
                    e.category,
                    "s"
                  ]
                })),
                e.options ? o.map((function (r, o) {
                  return (0, t.jsx) (Vt, {
                    options: e.options,
                    selected: r,
                    onChange: function (t) {
                      return At(n, void 0, void 0, (function () {
                        var n;
                        return Bt(this, (function (r) {
                          switch (r.label) {
                            case 0:
                              return [4,
                              (new Et).getByDisplay(t.target.value)];
                            case 1:
                              return n = r.sent(),
                              e.stages[o] = n,
                              e.onUpdate(e.stages),
                              [
                                2
                              ]
                          }
                        }))
                      }))
                    },
                    onHover: e.onHover,
                    onRemove: function () {
                      var t = [
                      ];
                      console.info("ignoring: ".concat(o)),
                      e.stages.forEach((function (e, n) {
                        o != n && t.push(e)
                      })),
                      e.onUpdate(t),
                      i(t)
                    }
                  })
                })) : (0, t.jsx) ("div", {
                }),
                e.stages.length < 7 ? (0, t.jsx) (De, {
                  className: "hover-color",
                  text: "+",
                  style: {
                    width: "100%",
                    color: "lightgreen",
                    fontWeight: "bold",
                    fontSize: "large",
                    paddingTop: 3,
                    paddingBottom: 1,
                    paddingLeft: 10,
                    paddingRight: 10
                  },
                  onClick: function () {
                    return At(n, void 0, void 0, (function () {
                      var t,
                      n,
                      r,
                      o,
                      a,
                      l;
                      return Bt(this, (function (u) {
                        switch (u.label) {
                          case 0:
                            return t = [
                            ],
                            n = new Et,
                            a = (o = n).getByDisplay,
                            [
                              4,
                              n.list()
                            ];
                          case 1:
                            return [4,
                            a.apply(o, [
                              null=== (l = u.sent() [0]) || void 0=== l ? void 0 : l.display_name
                            ])];
                          case 2:
                            return r = u.sent(),
                            e.stages.forEach((function (e) {
                              return t.push(e)
                            })),
                            t.push(r),
                            e.onUpdate(t),
                            i(t),
                            [
                              2
                            ]
                        }
                      }))
                    }))
                  },
                  onFocus: function () {
                  }
                }) : (0, t.jsx) ("div", {
                })
              ]
            }))
          }))
        }
        function Vt(e) {
          var n;
          return (0, t.jsxs) ("div", {
            children: [
              (0, t.jsx) (It, {
                className: "hover-color",
                style: {
                  width: "90%",
                  color: "white",
                  fontSize: "large",
                  paddingTop: 3,
                  paddingBottom: 3
                },
                onChange: e.onChange,
                forcedValue: null=== (n = e.selected) || void 0=== n ? void 0 : n.display_name,
                onFocus: function () {
                  e.onHover && e.onHover(e.selected)
                },
                options: e.options
              }),
              (0, t.jsx) (De, {
                className: "hover-color",
                style: {
                  width: "10%",
                  color: "pink",
                  fontWeight: "bold",
                  fontSize: "large",
                  paddingTop: 3,
                  paddingBottom: 1
                },
                text: "X",
                onFocus: function () {
                  e.onHover && e.onHover(e.selected)
                },
                onClick: e.onRemove
              })
            ]
          })
        }
        var Wt = n.p + "static/logo_full.png";
        var qt = function () {
          return qt = Object.assign || function (e) {
            for (var t, n = 1, r = arguments.length; n < r; n++) for (var o in t = arguments[n]) Object.prototype.hasOwnProperty.call(t, o) && (e[o] = t[o]);
            return e
          },
          qt.apply(this, arguments)
        };
        function $t(e) {
          var n,
          r,
          o;
          new Et;
          return null=== e.stage ? (0, t.jsx) ("div", qt({
            className: "image preview"
          }, {
            children: (0, t.jsx) ("img", {
              src: Wt,
              alt: "Logo"
            })
          })) : (0, t.jsxs) ("div", qt({
            className: "image preview"
          }, {
            children: [
              (0, t.jsxs) ("div", qt({
                style: {
                  left: 0,
                  top: 0,
                  position: "absolute"
                }
              }, {
                children: [
                  (0, t.jsx) ("div", qt({
                    style: {
                      border: "3px solid var(--main-button-border-color)",
                      transform: "skewX(-20deg)",
                      boxShadow: "3px 3px 5px #333",
                      backgroundColor: "var(--main-button-bg-color)",
                      color: "var(--main-text-color)",
                      fontSize: "2rem",
                      textAlign: "right",
                      position: "relative",
                      display: "inline-block",
                      paddingLeft: "50px",
                      paddingRight: "5px",
                      top: 15,
                      left: - 45
                    }
                  }, {
                    children: null=== (n = e.stage) || void 0=== n ? void 0 : n.display_name
                  })),
                  (0, t.jsx) ("br", {
                  })
                ]
              })),
              (0, t.jsx) ("img", {
                style: {
                  position: "absolute",
                  zIndex: - 1,
                  height: "100%",
                  top: 0,
                  left: 0
                },
                src: "/static/stage_2_".concat(null=== (r = e.stage) || void 0=== r ? void 0 : r.name_id.toLowerCase(), ".jpg"),
                alt: "Preview",
                onError: function (e) {
                  var t = e.currentTarget;
                  t.onerror = null,
                  console.warn("failed to load preview!"),
                  t.src = Wt
                }
              })
            ]
          }), null=== (o = e.stage) || void 0=== o ? void 0 : o.display_name)
        }
        var Qt = function () {
          return Qt = Object.assign || function (e) {
            for (var t, n = 1, r = arguments.length; n < r; n++) for (var o in t = arguments[n]) Object.prototype.hasOwnProperty.call(t, o) && (e[o] = t[o]);
            return e
          },
          Qt.apply(this, arguments)
        },
        Gt = function (e, t, n, r) {
          return new (n || (n = Promise)) ((function (o, i) {
            function a(e) {
              try {
                u(r.next(e))
              } catch (e) {
                i(e)
              }
            }
            function l(e) {
              try {
                u(r.throw (e))
              } catch (e) {
                i(e)
              }
            }
            function u(e) {
              var t;
              e.done ? o(e.value) : (t = e.value, t instanceof n ? t : new n((function (e) {
                e(t)
              }))).then(a, l)
            }
            u((r = r.apply(e, t || [
            ])).next())
          }))
        },
        Kt = function (e, t) {
          var n,
          r,
          o,
          i,
          a = {
            label: 0,
            sent: function () {
              if (1 & o[0]) throw o[1];
              return o[1]
            },
            trys: [
            ],
            ops: [
            ]
          };
          return i = {
            next: l(0),
            throw : l(1),
            return : l(2)
          },
          "function" == typeof Symbol && (i[Symbol.iterator] = function () {
            return this
          }),
          i;
          function l(i) {
            return function (l) {
              return function (i) {
                if (n) throw new TypeError("Generator is already executing.");
                for (; a; ) try {
                  if (n = 1, r && (o = 2 & i[0] ? r.return : i[0] ? r.throw || ((o = r.return ) && o.call(r), 0) : r.next) && !(o = o.call(r, i[1])).done) return o;
                  switch (r = 0, o && (i = [
                      2 & i[0],
                      o.value
                    ]), i[0]) {
                    case 0:
                    case 1:
                      o = i;
                      break;
                    case 4:
                      return a.label++,
                      {
                        value: i[1],
                        done: !1
                      };
                    case 5:
                      a.label++,
                      r = i[1],
                      i = [
                        0
                      ];
                      continue;
                    case 7:
                      i = a.ops.pop(),
                      a.trys.pop();
                      continue;
                    default:
                      if (!(o = a.trys, (o = o.length > 0 && o[o.length - 1]) || 6 !== i[0] && 2 !== i[0])) {
                        a = 0;
                        continue
                      }
                      if (3=== i[0] && (!o || i[1] > o[0] && i[1] < o[3])) {
                        a.label = i[1];
                        break
                      }
                      if (6=== i[0] && a.label < o[1]) {
                        a.label = o[1],
                        o = i;
                        break
                      }
                      if (o && a.label < o[2]) {
                        a.label = o[2],
                        a.ops.push(i);
                        break
                      }
                      o[2] && a.ops.pop(),
                      a.trys.pop();
                      continue
                  }
                  i = t.call(e, a)
                } catch (e) {
                  i = [
                    6,
                    e
                  ],
                  r = 0
                } finally {
                  n = o = 0
                }
                if (5 & i[0]) throw i[1];
                return {
                  value: i[0] ? i[1] : void 0,
                  done: !0
                }
              }([i,
              l])
            }
          }
        },
        Xt = function (e, t) {
          var n = "function" == typeof Symbol && e[Symbol.iterator];
          if (!n) return e;
          var r,
          o,
          i = n.call(e),
          a = [
          ];
          try {
            for (; (void 0=== t || t-- > 0) && !(r = i.next()).done; ) a.push(r.value)
          } catch (e) {
            o = {
              error: e
            }
          } finally {
            try {
              r && !r.done && (n = i.return ) && n.call(i)
            } finally {
              if (o) throw o.error
            }
          }
          return a
        };
        function Yt() {
          var e = this,
          n = L(),
          r = Xt((0, a.useState) (null), 2),
          o = r[0],
          i = r[1],
          l = Xt((0, a.useState) (null), 2),
          u = l[0],
          s = l[1],
          c = Xt((0, a.useState) (null), 2),
          f = c[0],
          p = c[1];
          return (0, a.useEffect) ((function () {
            null=== u && function () {
              return jt(this, void 0, Promise, (function () {
                var e = this;
                return Ot(this, (function (t) {
                  return [2,
                  new Promise((function (t, n) {
                    return jt(e, void 0, void 0, (function () {
                      var e,
                      r,
                      o,
                      i,
                      a = this;
                      return Ot(this, (function (l) {
                        switch (l.label) {
                          case 0:
                            return l.trys.push([0,
                            4,
                            ,
                            5]),
                            [
                              4,
                              (e = G.instance()).getSdRoot()
                            ];
                          case 1:
                            return r = l.sent(),
                            [
                              4,
                              e.fileExists(r + Nt)
                            ];
                          case 2:
                            return l.sent() ? [
                              4,
                              e.readFile(r + Nt).then((function (e) {
                                return jt(a, void 0, void 0, (function () {
                                  var n,
                                  r,
                                  o,
                                  i,
                                  a,
                                  l,
                                  u,
                                  s,
                                  c,
                                  f,
                                  p,
                                  d,
                                  h,
                                  g,
                                  m,
                                  v,
                                  y,
                                  b,
                                  w;
                                  return Ot(this, (function (x) {
                                    switch (x.label) {
                                      case 0:
                                        n = JSON.parse(e),
                                        r = new Et,
                                        (o = new Mt(!1, [
                                        ], [
                                        ])).enabled = n.enabled,
                                        o.counterpicks = [
                                        ],
                                        x.label = 1;
                                      case 1:
                                        x.trys.push([1,
                                        10,
                                        11,
                                        12]),
                                        i = Tt(n.counterpicks),
                                        a = i.next(),
                                        x.label = 2;
                                      case 2:
                                        if (a.done) return [3,
                                        9];
                                        p = a.value,
                                        x.label = 3;
                                      case 3:
                                        return x.trys.push([3,
                                        7,
                                        ,
                                        8]),
                                        [
                                          4,
                                          r.getById(p)
                                        ];
                                      case 4:
                                        return (l = x.sent()) ? [
                                          3,
                                          6
                                        ] : [
                                          4,
                                          r.list()
                                        ];
                                      case 5:
                                        l = x.sent() [0],
                                        x.label = 6;
                                      case 6:
                                        return o.counterpicks.push(l),
                                        [
                                          3,
                                          8
                                        ];
                                      case 7:
                                        return u = x.sent(),
                                        console.error("Error loading stage ".concat(p, ": ").concat(u)),
                                        [
                                          3,
                                          8
                                        ];
                                      case 8:
                                        return a = i.next(),
                                        [
                                          3,
                                          2
                                        ];
                                      case 9:
                                        return [3,
                                        12];
                                      case 10:
                                        return s = x.sent(),
                                        v = {
                                          error: s
                                        },
                                        [
                                          3,
                                          12
                                        ];
                                      case 11:
                                        try {
                                          a && !a.done && (y = i.return ) && y.call(i)
                                        } finally {
                                          if (v) throw v.error
                                        }
                                        return [7];
                                      case 12:
                                        o.starters = [
                                        ],
                                        x.label = 13;
                                      case 13:
                                        x.trys.push([13,
                                        20,
                                        21,
                                        22]),
                                        c = Tt(n.starters),
                                        f = c.next(),
                                        x.label = 14;
                                      case 14:
                                        if (f.done) return [3,
                                        19];
                                        p = f.value,
                                        x.label = 15;
                                      case 15:
                                        return x.trys.push([15,
                                        17,
                                        ,
                                        18]),
                                        h = (d = o.starters).push,
                                        [
                                          4,
                                          r.getById(p)
                                        ];
                                      case 16:
                                        return h.apply(d, [
                                          x.sent()
                                        ]),
                                        [
                                          3,
                                          18
                                        ];
                                      case 17:
                                        return g = x.sent(),
                                        console.error("Error loading stage ".concat(p, ": ").concat(g)),
                                        [
                                          3,
                                          18
                                        ];
                                      case 18:
                                        return f = c.next(),
                                        [
                                          3,
                                          14
                                        ];
                                      case 19:
                                        return [3,
                                        22];
                                      case 20:
                                        return m = x.sent(),
                                        b = {
                                          error: m
                                        },
                                        [
                                          3,
                                          22
                                        ];
                                      case 21:
                                        try {
                                          f && !f.done && (w = c.return ) && w.call(c)
                                        } finally {
                                          if (b) throw b.error
                                        }
                                        return [7];
                                      case 22:
                                        return t(o),
                                        [
                                          2
                                        ]
                                    }
                                  }))
                                }))
                              })).catch ((function (e) {
                                return n(e)
                              }))
                            ] : (o = new Mt(!1, [
                            ], [
                            ]), t(o), [
                              2
                            ]);
                          case 3:
                            return l.sent(),
                            [
                              3,
                              5
                            ];
                          case 4:
                            return i = l.sent(),
                            n(i),
                            [
                              3,
                              5
                            ];
                          case 5:
                            return [2]
                        }
                      }))
                    }))
                  }))]
                }))
              }))
            }().then((function (e) {
              return s(e)
            })).catch ((function (e) {
              return alert("failed to preload stage config: ".concat(e))
            }))
          }), [
          ]),
          (0, a.useEffect) ((function () {
            (new Et).list().then((function (e) {
              return p(e.map((function (e) {
                return null == e ? void 0 : e.display_name
              })))
            })).catch ((function (e) {
              return alert("failed to set new options: ".concat(e))
            }))
          }), [
            u
          ]),
          (0, t.jsxs) (Dt, {
            children: [
              (0, t.jsxs) ("div", Qt({
                id: "header-bar",
                className: "border-bottom",
                style: {
                }
              }, {
                children: [
                  (0, t.jsx) (De, {
                    text: "Back",
                    onClick: function () {
                      return Gt(e, void 0, void 0, (function () {
                        return Kt(this, (function (e) {
                          return null !== u && Ft(u),
                          n(V.MAIN_MENU),
                          [
                            2
                          ]
                        }))
                      }))
                    },
                    className: "simple-button-bigger",
                    onFocus: function () {
                    },
                    autofocus: !0
                  }),
                  u ? (0, t.jsx) (wt, {
                    text: "Enabled",
                    onClick: function () {
                      return Gt(e, void 0, void 0, (function () {
                        return Kt(this, (function (e) {
                          return u.enabled = !u.enabled,
                          Ft(u),
                          [
                            2
                          ]
                        }))
                      }))
                    },
                    className: "simple-button-bigger",
                    onFocus: function () {
                    },
                    checkStatus: function () {
                      return Gt(e, void 0, void 0, (function () {
                        return Kt(this, (function (e) {
                          return [2,
                          u.enabled]
                        }))
                      }))
                    }
                  }) : (0, t.jsx) ("div", {
                  })
                ]
              })),
              u && f ? (0, t.jsxs) ("div", Qt({
                id: "main-content",
                className: "stage-config-body"
              }, {
                children: [
                  (0, t.jsxs) ("div", Qt({
                    style: {
                      width: "40%"
                    }
                  }, {
                    children: [
                      (0, t.jsx) (Ht, {
                        category: "Starter",
                        stages: u.starters,
                        options: f,
                        onUpdate: function (e) {
                          var t = new Mt(u.enabled, e, u.counterpicks);
                          Ft(t),
                          s(t)
                        },
                        onHover: function (e) {
                          return i(e)
                        }
                      }),
                      (0, t.jsx) (Ht, {
                        category: "Counterpick",
                        stages: u.counterpicks,
                        options: f,
                        onUpdate: function (e) {
                          var t = new Mt(u.enabled, u.starters, e);
                          Ft(t),
                          s(t)
                        },
                        onHover: function (e) {
                          return i(e)
                        }
                      })
                    ]
                  })),
                  (0, t.jsx) ("div", Qt({
                    style: {
                      width: "60%",
                      height: "100%"
                    }
                  }, {
                    children: (0, t.jsx) ("div", Qt({
                      style: {
                        margin: 10,
                        height: "80%"
                      }
                    }, {
                      children: null !== o ? (0, t.jsx) ($t, {
                        stage: o
                      }) : (0, t.jsx) ("div", {
                      })
                    }))
                  }))
                ]
              })) : (0, t.jsx) ("div", {
                children: "loading..."
              })
            ]
          })
        }
        var Jt = function () {
          return Jt = Object.assign || function (e) {
            for (var t, n = 1, r = arguments.length; n < r; n++) for (var o in t = arguments[n]) Object.prototype.hasOwnProperty.call(t, o) && (e[o] = t[o]);
            return e
          },
          Jt.apply(this, arguments)
        };
        function Zt(e) {
          return (0, t.jsx) ("div", Jt({
            className: "info-container"
          }, {
            children: (0, t.jsx) ("div", Jt({
              className: "visible-box"
            }, {
              children: (0, t.jsx) ("div", {
                children: e.text
              })
            }))
          }))
        }
        var en = function () {
          return en = Object.assign || function (e) {
            for (var t, n = 1, r = arguments.length; n < r; n++) for (var o in t = arguments[n]) Object.prototype.hasOwnProperty.call(t, o) && (e[o] = t[o]);
            return e
          },
          en.apply(this, arguments)
        },
        tn = function (e, t) {
          var n = "function" == typeof Symbol && e[Symbol.iterator];
          if (!n) return e;
          var r,
          o,
          i = n.call(e),
          a = [
          ];
          try {
            for (; (void 0=== t || t-- > 0) && !(r = i.next()).done; ) a.push(r.value)
          } catch (e) {
            o = {
              error: e
            }
          } finally {
            try {
              r && !r.done && (n = i.return ) && n.call(i)
            } finally {
              if (o) throw o.error
            }
          }
          return a
        };
        var nn = a.memo((function (e) {
          var n = tn((0, a.useState) ("unknown"), 2),
          r = n[0],
          o = n[1];
          return (0, a.useEffect) ((function () {
            G.instance().getLauncherVersion().then((function (e) {
              return o(e)
            })).catch ((function (e) {
              return alert(e)
            }))
          }), [
          ]),
          (0, t.jsxs) ("div", en({
            id: "header",
            className: "header"
          }, {
            children: [
              (0, t.jsxs) ("p", en({
                id: "title",
                className: "header-item"
              }, {
                children: [
                  "HDR ",
                  G.platformName(),
                  " Launcher",
                  " ",
                  e.submenu.length > 0 ? " > ".concat(e.submenu.join(">")) : ""
                ]
              })),
              (0, t.jsxs) ("p", en({
                id: "version",
                className: "header-right"
              }, {
                children: [
                  "HDR ",
                  e.version,
                  ", Launcher v",
                  r
                ]
              }))
            ]
          }))
        })),
        rn = function () {
          return rn = Object.assign || function (e) {
            for (var t, n = 1, r = arguments.length; n < r; n++) for (var o in t = arguments[n]) Object.prototype.hasOwnProperty.call(t, o) && (e[o] = t[o]);
            return e
          },
          rn.apply(this, arguments)
        },
        on = function () {
          return (0, t.jsx) ("div", rn({
            className: "right-side",
            id: "right-side"
          }, {
            children: (0, t.jsx) ("div", rn({
              className: "image"
            }, {
              children: (0, t.jsx) ("img", {
                src: Wt,
                alt: "Logo"
              })
            }))
          }))
        },
        an = function (e, t, n) {
          this.options = e,
          this.text = t,
          this.onSelect = n
        },
        ln = function (e, t) {
          var n = "function" == typeof Symbol && e[Symbol.iterator];
          if (!n) return e;
          var r,
          o,
          i = n.call(e),
          a = [
          ];
          try {
            for (; (void 0=== t || t-- > 0) && !(r = i.next()).done; ) a.push(r.value)
          } catch (e) {
            o = {
              error: e
            }
          } finally {
            try {
              r && !r.done && (n = i.return ) && n.call(i)
            } finally {
              if (o) throw o.error
            }
          }
          return a
        },
        un = function (e) {
          var n = ln((0, a.useState) (!1), 2),
          r = n[0],
          o = n[1],
          i = e.onClick,
          l = e.onFocus;
          return (0, a.useEffect) ((function () {
            pe().then((function (e) {
              return o(e)
            })).catch ((function (e) {
              return alert(e)
            }))
          }), [
          ]),
          (0, t.jsx) (De, {
            className: "main-buttons",
            text: "Update".concat(r ? "(!) " : " "),
            onClick: function () {
              i().then((function () {
                return o(!1)
              })).then((function () {
                return pe()
              })).then((function (e) {
                return o(e)
              })).catch ((function (e) {
                return alert(e)
              }))
            },
            onFocus: function () {
              return l()
            }
          })
        },
        sn = function () {
          return sn = Object.assign || function (e) {
            for (var t, n = 1, r = arguments.length; n < r; n++) for (var o in t = arguments[n]) Object.prototype.hasOwnProperty.call(t, o) && (e[o] = t[o]);
            return e
          },
          sn.apply(this, arguments)
        },
        cn = function (e) {
          return (0, t.jsx) ("div", sn({
            className: "overlay-progress"
          }, {
            children: (0, t.jsxs) ("div", sn({
              className: "progress-block vertical-center"
            }, {
              children: [
                (0, t.jsx) (st, {
                  children: e.data.text
                }),
                e.data.options.map((function (n, r) {
                  return (0, t.jsx) (De, {
                    autofocus: 0 == r,
                    className: "simple-button inline popup-button",
                    onClick: function () {
                      return e.data.onSelect(n)
                    },
                    text: n
                  }, r)
                }))
              ]
            }))
          }))
        },
        fn = function () {
          var e = function (t, n) {
            return e = Object.setPrototypeOf || {
              __proto__: [
              ]
            }
            instanceof Array && function (e, t) {
              e.__proto__ = t
            }
            || function (e, t) {
              for (var n in t) Object.prototype.hasOwnProperty.call(t, n) && (e[n] = t[n])
            },
            e(t, n)
          };
          return function (t, n) {
            if ("function" != typeof n && null !== n) throw new TypeError("Class extends value " + String(n) + " is not a constructor or null");
            function r() {
              this.constructor = t
            }
            e(t, n),
            t.prototype = null=== n ? Object.create(n) : (r.prototype = n.prototype, new r)
          }
        }(),
        pn = function (e) {
          function n() {
            var t = null !== e && e.apply(this, arguments) || this;
            return t.state = {
              progress: null,
              popup: null
            },
            t
          }
          return fn(n, e),
          n.prototype.showProgress = function (e) {
            this.setState({
              progress: e,
              popup: null
            })
          },
          n.prototype.showPopupData = function (e) {
            this.setState({
              progress: null,
              popup: e
            })
          },
          n.prototype.showMenu = function () {
            this.setState({
              progress: null,
              popup: null
            })
          },
          n.prototype.render = function () {
            return (0, t.jsxs) ("div", {
              children: [
                null != this.state.popup ? (0, t.jsx) (cn, {
                  data: this.state.popup
                }) : (0, t.jsx) ("div", {
                }),
                null != this.state.progress ? (0, t.jsx) (Je, {
                  progress: this.state.progress,
                  animate: G.isNode()
                }) : (0, t.jsx) ("div", {
                })
              ]
            })
          },
          n
        }(a.Component),
        dn = function () {
          var e = function (t, n) {
            return e = Object.setPrototypeOf || {
              __proto__: [
              ]
            }
            instanceof Array && function (e, t) {
              e.__proto__ = t
            }
            || function (e, t) {
              for (var n in t) Object.prototype.hasOwnProperty.call(t, n) && (e[n] = t[n])
            },
            e(t, n)
          };
          return function (t, n) {
            if ("function" != typeof n && null !== n) throw new TypeError("Class extends value " + String(n) + " is not a constructor or null");
            function r() {
              this.constructor = t
            }
            e(t, n),
            t.prototype = null=== n ? Object.create(n) : (r.prototype = n.prototype, new r)
          }
        }(),
        hn = function () {
          return hn = Object.assign || function (e) {
            for (var t, n = 1, r = arguments.length; n < r; n++) for (var o in t = arguments[n]) Object.prototype.hasOwnProperty.call(t, o) && (e[o] = t[o]);
            return e
          },
          hn.apply(this, arguments)
        },
        gn = function (e, t, n, r) {
          return new (n || (n = Promise)) ((function (o, i) {
            function a(e) {
              try {
                u(r.next(e))
              } catch (e) {
                i(e)
              }
            }
            function l(e) {
              try {
                u(r.throw (e))
              } catch (e) {
                i(e)
              }
            }
            function u(e) {
              var t;
              e.done ? o(e.value) : (t = e.value, t instanceof n ? t : new n((function (e) {
                e(t)
              }))).then(a, l)
            }
            u((r = r.apply(e, t || [
            ])).next())
          }))
        },
        mn = function (e, t) {
          var n,
          r,
          o,
          i,
          a = {
            label: 0,
            sent: function () {
              if (1 & o[0]) throw o[1];
              return o[1]
            },
            trys: [
            ],
            ops: [
            ]
          };
          return i = {
            next: l(0),
            throw : l(1),
            return : l(2)
          },
          "function" == typeof Symbol && (i[Symbol.iterator] = function () {
            return this
          }),
          i;
          function l(i) {
            return function (l) {
              return function (i) {
                if (n) throw new TypeError("Generator is already executing.");
                for (; a; ) try {
                  if (n = 1, r && (o = 2 & i[0] ? r.return : i[0] ? r.throw || ((o = r.return ) && o.call(r), 0) : r.next) && !(o = o.call(r, i[1])).done) return o;
                  switch (r = 0, o && (i = [
                      2 & i[0],
                      o.value
                    ]), i[0]) {
                    case 0:
                    case 1:
                      o = i;
                      break;
                    case 4:
                      return a.label++,
                      {
                        value: i[1],
                        done: !1
                      };
                    case 5:
                      a.label++,
                      r = i[1],
                      i = [
                        0
                      ];
                      continue;
                    case 7:
                      i = a.ops.pop(),
                      a.trys.pop();
                      continue;
                    default:
                      if (!(o = a.trys, (o = o.length > 0 && o[o.length - 1]) || 6 !== i[0] && 2 !== i[0])) {
                        a = 0;
                        continue
                      }
                      if (3=== i[0] && (!o || i[1] > o[0] && i[1] < o[3])) {
                        a.label = i[1];
                        break
                      }
                      if (6=== i[0] && a.label < o[1]) {
                        a.label = o[1],
                        o = i;
                        break
                      }
                      if (o && a.label < o[2]) {
                        a.label = o[2],
                        a.ops.push(i);
                        break
                      }
                      o[2] && a.ops.pop(),
                      a.trys.pop();
                      continue
                  }
                  i = t.call(e, a)
                } catch (e) {
                  i = [
                    6,
                    e
                  ],
                  r = 0
                } finally {
                  n = o = 0
                }
                if (5 & i[0]) throw i[1];
                return {
                  value: i[0] ? i[1] : void 0,
                  done: !0
                }
              }([i,
              l])
            }
          }
        };
        var vn = function (e) {
          function n(t) {
            return e.call(this, t) || this
          }
          return dn(n, e),
          n.prototype.showMenu = function () {
            e.prototype.showMenu.call(this),
            this.props.switchTo(sr.MainMenu)
          },
          n.prototype.render = function () {
            var n = this;
            return (0, t.jsxs) ("div", hn({
              className: "main-menu",
              id: "menu"
            }, {
              children: [
                (0, t.jsx) (De, {
                  text: "Play ",
                  className: "main-buttons",
                  onClick: function () {
                    G.instance().play().then((function () {
                    }))
                  },
                  autofocus: G.isSwitch(),
                  onFocus: function () {
                    return n.props.setInfo("Play HDR!")
                  }
                }),
                (0, t.jsx) (un, {
                  onClick: function () {
                    return new Promise((function (e, t) {
                      return gn(n, void 0, void 0, (function () {
                        var t = this;
                        return mn(this, (function (n) {
                          switch (n.label) {
                            case 0:
                              return [4,
                              he((function (e) {
                                return t.showProgress(e)
                              })).then((function (n) {
                                var r = n.updated,
                                o = n.text;
                                console.info("finished updating"),
                                t.showMenu(),
                                t.props.switchTo(sr.MainMenu),
                                t.showPopupData(new an(["Ok",
                                "See changes list"], "Your installation is up to date.", (function (n) {
                                  "Ok" == n ? (t.showMenu(), e(), r && G.instance().relaunchApplication()) : t.showPopupData(new an(["Ok"], o.join("\n"), (function () {
                                    t.showMenu(),
                                    e(),
                                    r && G.instance().relaunchApplication()
                                  })))
                                })))
                              })).catch ((function (n) {
                                alert("Error while updating: ".concat(n)),
                                G.instance().relaunchApplication(),
                                t.showMenu(),
                                e(n)
                              }))];
                            case 1:
                              return n.sent(),
                              [
                                2
                              ]
                          }
                        }))
                      }))
                    }))
                  },
                  onFocus: function () {
                    return n.props.setInfo("Update your HDR Installation")
                  }
                }),
                (0, t.jsx) (De, {
                  text: "Tools ",
                  className: "main-buttons",
                  onClick: function () {
                    return n.props.switchTo(sr.Tools)
                  },
                  onFocus: function () {
                    return n.props.setInfo("Open the Tools menu")
                  }
                }),
                (0, t.jsx) (De, {
                  text: "Options ",
                  className: "main-buttons",
                  onClick: function () {
                    return n.props.switchTo(sr.Options)
                  },
                  onFocus: function () {
                    return n.props.setInfo("Open the Options menu")
                  }
                }),
                (0, t.jsx) (De, {
                  text: "Exit ",
                  className: "main-buttons",
                  onClick: function () {
                    return G.instance().exitApplication()
                  },
                  onFocus: function () {
                    return n.props.setInfo("Exit the game")
                  }
                }),
                e.prototype.render.call(this)
              ]
            }))
          },
          n
        }(pn);
        var yn = function (e, t, n, r) {
          return new (n || (n = Promise)) ((function (o, i) {
            function a(e) {
              try {
                u(r.next(e))
              } catch (e) {
                i(e)
              }
            }
            function l(e) {
              try {
                u(r.throw (e))
              } catch (e) {
                i(e)
              }
            }
            function u(e) {
              var t;
              e.done ? o(e.value) : (t = e.value, t instanceof n ? t : new n((function (e) {
                e(t)
              }))).then(a, l)
            }
            u((r = r.apply(e, t || [
            ])).next())
          }))
        },
        bn = function (e, t) {
          var n,
          r,
          o,
          i,
          a = {
            label: 0,
            sent: function () {
              if (1 & o[0]) throw o[1];
              return o[1]
            },
            trys: [
            ],
            ops: [
            ]
          };
          return i = {
            next: l(0),
            throw : l(1),
            return : l(2)
          },
          "function" == typeof Symbol && (i[Symbol.iterator] = function () {
            return this
          }),
          i;
          function l(i) {
            return function (l) {
              return function (i) {
                if (n) throw new TypeError("Generator is already executing.");
                for (; a; ) try {
                  if (n = 1, r && (o = 2 & i[0] ? r.return : i[0] ? r.throw || ((o = r.return ) && o.call(r), 0) : r.next) && !(o = o.call(r, i[1])).done) return o;
                  switch (r = 0, o && (i = [
                      2 & i[0],
                      o.value
                    ]), i[0]) {
                    case 0:
                    case 1:
                      o = i;
                      break;
                    case 4:
                      return a.label++,
                      {
                        value: i[1],
                        done: !1
                      };
                    case 5:
                      a.label++,
                      r = i[1],
                      i = [
                        0
                      ];
                      continue;
                    case 7:
                      i = a.ops.pop(),
                      a.trys.pop();
                      continue;
                    default:
                      if (!(o = a.trys, (o = o.length > 0 && o[o.length - 1]) || 6 !== i[0] && 2 !== i[0])) {
                        a = 0;
                        continue
                      }
                      if (3=== i[0] && (!o || i[1] > o[0] && i[1] < o[3])) {
                        a.label = i[1];
                        break
                      }
                      if (6=== i[0] && a.label < o[1]) {
                        a.label = o[1],
                        o = i;
                        break
                      }
                      if (o && a.label < o[2]) {
                        a.label = o[2],
                        a.ops.push(i);
                        break
                      }
                      o[2] && a.ops.pop(),
                      a.trys.pop();
                      continue
                  }
                  i = t.call(e, a)
                } catch (e) {
                  i = [
                    6,
                    e
                  ],
                  r = 0
                } finally {
                  n = o = 0
                }
                if (5 & i[0]) throw i[1];
                return {
                  value: i[0] ? i[1] : void 0,
                  done: !0
                }
              }([i,
              l])
            }
          }
        },
        wn = function (e, t) {
          var n = "function" == typeof Symbol && e[Symbol.iterator];
          if (!n) return e;
          var r,
          o,
          i = n.call(e),
          a = [
          ];
          try {
            for (; (void 0=== t || t-- > 0) && !(r = i.next()).done; ) a.push(r.value)
          } catch (e) {
            o = {
              error: e
            }
          } finally {
            try {
              r && !r.done && (n = i.return ) && n.call(i)
            } finally {
              if (o) throw o.error
            }
          }
          return a
        },
        xn = function (e) {
          var n = wn((0, a.useState) (null), 2);
          n[0],
          n[1];
          return (0, a.useEffect) ((function () {
            G.instance().getVersion().then((function (t) {
              return e.onComplete(t)
            })).catch ((function (t) {
              return yn(void 0, void 0, void 0, (function () {
                var t,
                n,
                r,
                o;
                return bn(this, (function (i) {
                  switch (i.label) {
                    case 0:
                      return [4,
                      (t = G.instance()).getSdRoot()];
                    case 1:
                      n = i.sent(),
                      i.label = 2;
                    case 2:
                      return i.trys.push([2,
                      5,
                      ,
                      6]),
                      [
                        4,
                        t.readFile("".concat(n, "ultimate/mods/hdr-pr/ui/hdr_version.txt"))
                      ];
                    case 3:
                      return r = i.sent(),
                      [
                        4,
                        t.isModEnabled("sd:/ultimate/mods/hdr-pr")
                      ];
                    case 4:
                      return i.sent() ? e.onComplete(r) : e.onComplete(null),
                      [
                        3,
                        6
                      ];
                    case 5:
                      return o = i.sent(),
                      console.error("Error while checking if HDR is installed!\n".concat(o)),
                      alert("Error while checking if HDR is installed!\n".concat(o)),
                      e.onComplete(null),
                      [
                        3,
                        6
                      ];
                    case 6:
                      return [2]
                  }
                }))
              }))
            }))
          }), [
          ]),
          (0, t.jsx) ("div", {
            children: "checking if HDR is installed..."
          })
        };
        function _n(e) {
          var n = L();
          return (0, t.jsx) (De, {
            text: "".concat(e.text, " "),
            className: e.className,
            onClick: function () {
              n(e.page)
            },
            onFocus: e.onFocus
          })
        }
        var kn = function (e, t, n, r) {
          return new (n || (n = Promise)) ((function (o, i) {
            function a(e) {
              try {
                u(r.next(e))
              } catch (e) {
                i(e)
              }
            }
            function l(e) {
              try {
                u(r.throw (e))
              } catch (e) {
                i(e)
              }
            }
            function u(e) {
              var t;
              e.done ? o(e.value) : (t = e.value, t instanceof n ? t : new n((function (e) {
                e(t)
              }))).then(a, l)
            }
            u((r = r.apply(e, t || [
            ])).next())
          }))
        },
        Sn = function (e, t) {
          var n,
          r,
          o,
          i,
          a = {
            label: 0,
            sent: function () {
              if (1 & o[0]) throw o[1];
              return o[1]
            },
            trys: [
            ],
            ops: [
            ]
          };
          return i = {
            next: l(0),
            throw : l(1),
            return : l(2)
          },
          "function" == typeof Symbol && (i[Symbol.iterator] = function () {
            return this
          }),
          i;
          function l(i) {
            return function (l) {
              return function (i) {
                if (n) throw new TypeError("Generator is already executing.");
                for (; a; ) try {
                  if (n = 1, r && (o = 2 & i[0] ? r.return : i[0] ? r.throw || ((o = r.return ) && o.call(r), 0) : r.next) && !(o = o.call(r, i[1])).done) return o;
                  switch (r = 0, o && (i = [
                      2 & i[0],
                      o.value
                    ]), i[0]) {
                    case 0:
                    case 1:
                      o = i;
                      break;
                    case 4:
                      return a.label++,
                      {
                        value: i[1],
                        done: !1
                      };
                    case 5:
                      a.label++,
                      r = i[1],
                      i = [
                        0
                      ];
                      continue;
                    case 7:
                      i = a.ops.pop(),
                      a.trys.pop();
                      continue;
                    default:
                      if (!(o = a.trys, (o = o.length > 0 && o[o.length - 1]) || 6 !== i[0] && 2 !== i[0])) {
                        a = 0;
                        continue
                      }
                      if (3=== i[0] && (!o || i[1] > o[0] && i[1] < o[3])) {
                        a.label = i[1];
                        break
                      }
                      if (6=== i[0] && a.label < o[1]) {
                        a.label = o[1],
                        o = i;
                        break
                      }
                      if (o && a.label < o[2]) {
                        a.label = o[2],
                        a.ops.push(i);
                        break
                      }
                      o[2] && a.ops.pop(),
                      a.trys.pop();
                      continue
                  }
                  i = t.call(e, a)
                } catch (e) {
                  i = [
                    6,
                    e
                  ],
                  r = 0
                } finally {
                  n = o = 0
                }
                if (5 & i[0]) throw i[1];
                return {
                  value: i[0] ? i[1] : void 0,
                  done: !0
                }
              }([i,
              l])
            }
          }
        },
        Cn = function (e) {
          var t = "function" == typeof Symbol && Symbol.iterator,
          n = t && e[t],
          r = 0;
          if (n) return n.call(e);
          if (e && "number" == typeof e.length) return {
            next: function () {
              return e && r >= e.length && (e = void 0),
              {
                value: e && e[r++],
                done: !e
              }
            }
          };
          throw new TypeError(t ? "Object is not iterable." : "Symbol.iterator is not defined.")
        },
        En = "atmosphere/contents/01006A800016E000/romfs/skyline/plugins",
        Pn = [
          "".concat(En, "/libsmashline_hook_development.nro"),
          "".concat(En, "/libhdr.nro"),
          "".concat(En, "/libnn_hid_hook"),
          "".concat(En, "/libparam_hook.nro"),
          "".concat(En, "/libtraining_modpack.nro"),
          "".concat(En, "/libHDR-Launcher.nro"),
          "".concat(En, "/libnn_hid_hook.nro"),
          "".concat(En, "/libacmd_hook.nro")
        ],
        jn = [
          "bgm_property.bin",
          "ui_bgm_db.prc",
          "ui_series_db.prc",
          "msg_bgm+us_en.msbt",
          "msg_title+us_en.mbst",
          "bgm_property.bin"
        ],
        On = "../mods/contents/01006A800016E000/",
        Tn = "atmosphere/contents/01006A800016E000/romfs/smashline/development.nro",
        Nn = [
          "ultimate/mods/hdr",
          "ultimate/mods/hdr-stages",
          "ultimate/mods/hdr-assets"
        ],
        Mn = [
          "changelog.toml",
          "hdr-launcher.nro",
          "ui_stage_db.prcxml"
        ];
        function Fn(e) {
          return kn(this, void 0, Promise, (function () {
            var t = this;
            return Sn(this, (function (n) {
              return [2,
              new Promise((function (n, r) {
                return kn(t, void 0, void 0, (function () {
                  var t,
                  o,
                  a,
                  l,
                  u,
                  s,
                  c,
                  f,
                  p,
                  d,
                  h,
                  g,
                  m,
                  v,
                  y,
                  b,
                  w,
                  x,
                  _,
                  k,
                  S,
                  C,
                  E,
                  P,
                  j,
                  O,
                  T,
                  N,
                  M,
                  F,
                  R,
                  D,
                  L,
                  I,
                  z,
                  A,
                  B,
                  U,
                  H,
                  V,
                  W,
                  q,
                  $,
                  Q,
                  K,
                  X,
                  Y,
                  J,
                  Z,
                  te,
                  ne,
                  re,
                  ae = this;
                  return Sn(this, (function (le) {
                    switch (le.label) {
                      case 0:
                        return le.trys.push([0,
                        37,
                        ,
                        38]),
                        t = function (t) {
                          void 0 !== e && e(t)
                        },
                        [
                          4,
                          (o = G.instance()).getSdRoot()
                        ];
                      case 1:
                        return a = le.sent(),
                        t(new i.Progress("Checking Versions", "Checking", null)),
                        l = "".concat(a, "downloads/"),
                        [
                          4,
                          o.getVersion()
                        ];
                      case 2:
                        return u = le.sent(),
                        console.debug("version is: ".concat(u)),
                        [
                          4,
                          ee("ignore_music")
                        ];
                      case 3:
                        return s = le.sent(),
                        c = u.split("-") [0],
                        f = "".concat(l, "content_hashes.json"),
                        p = ie(oe(u)),
                        [
                          4,
                          o.downloadFile("https://github.com/HDR-Development/".concat(p, "/releases/download/").concat(c, "/content_hashes.json"), f, (function (e) {
                            return t(e)
                          }))
                        ];
                      case 4:
                        return le.sent(),
                        d = !0,
                        [
                          4,
                          o.readFile(f)
                        ];
                      case 5:
                        if (h = le.sent(), g = JSON.parse(h), m = 0, v = g.length, void 0=== g.length || 0 == g.length) throw new Error("Could not get file hashes!");
                        y = [
                        ],
                        b = [
                        ],
                        w = [
                        ],
                        x = "",
                        _ = function () {
                          var e,
                          n,
                          r;
                          return Sn(this, (function (l) {
                            switch (l.label) {
                              case 0:
                                return e = g[m].path,
                                n = g[m].hash,
                                r = !1,
                                Mn.forEach((function (t) {
                                  e.endsWith(t) && (r = !0)
                                })),
                                s && jn.forEach((function (t) {
                                  e.endsWith(t) && (r = !0)
                                })),
                                r ? (console.info("Ignoring: ".concat(e)), m++, [
                                  2,
                                  "continue"
                                ]) : (t(new i.Progress("Verifying Files", "File: ".concat(e), m/ g.length)), [
                                  4,
                                  o.fileExists(a + e)
                                ]);
                              case 1:
                                return l.sent() ? [
                                  4,
                                  o.getMd5(a + e).then((function (t) {
                                    t != n && (d = !1, console.error("hash was wrong for ".concat(e, "\nGot: ").concat(t, ", Expected: ").concat(n)), b.push(e))
                                  })).catch ((function (t) {
                                    d = !1,
                                    console.error("Error while getting hash for path :".concat(e, "\nError: ").concat(t)),
                                    w.push("".concat(e, ": ").concat(t))
                                  }))
                                ] : (y.push(e), m++, [
                                  2,
                                  "continue"
                                ]);
                              case 2:
                                return l.sent(),
                                m++,
                                [
                                  2
                                ]
                            }
                          }))
                        },
                        le.label = 6;
                      case 6:
                        return m < v ? [
                          5,
                          _()
                        ] : [
                          3,
                          8
                        ];
                      case 7:
                        return le.sent(),
                        [
                          3,
                          6
                        ];
                      case 8:
                        k = [
                        ],
                        S = [
                        ],
                        g.forEach((function (e) {
                          return k.push(e.path.replace(/\\/g, "/"))
                        })),
                        le.label = 9;
                      case 9:
                        le.trys.push([9,
                        14,
                        15,
                        16]),
                        C = Cn(Nn),
                        E = C.next(),
                        le.label = 10;
                      case 10:
                        return E.done ? [
                          3,
                          13
                        ] : (P = E.value, t(new i.Progress("Checking ".concat(P), "Folder: ".concat(P), m/ Nn.length)), [
                          4,
                          o.listDirAll(a + P)
                        ]);
                      case 11:
                        j = le.sent().toList("/".concat(P)).map((function (e) {
                          return e.replace(/\\/g, "/")
                        })),
                        console.info("got ".concat(P, " files")),
                        O = function (e) {
                          k.includes(e) || 0 != Mn.filter((function (t) {
                            return e.includes(t)
                          })).length || (console.error("File should be removed: ".concat(e)), S.push(e))
                        };
                        try {
                          for (Z = void 0, T = Cn(j), N = T.next(); !N.done; N = T.next()) M = N.value,
                          O(M)
                        } catch (e) {
                          Z = {
                            error: e
                          }
                        } finally {
                          try {
                            N && !N.done && (te = T.return ) && te.call(T)
                          } finally {
                            if (Z) throw Z.error
                          }
                        }
                        le.label = 12;
                      case 12:
                        return E = C.next(),
                        [
                          3,
                          10
                        ];
                      case 13:
                        return [3,
                        16];
                      case 14:
                        return F = le.sent(),
                        Y = {
                          error: F
                        },
                        [
                          3,
                          16
                        ];
                      case 15:
                        try {
                          E && !E.done && (J = C.return ) && J.call(C)
                        } finally {
                          if (Y) throw Y.error
                        }
                        return [7];
                      case 16:
                        return S.length > 0 && (R = S.length < 10 ? "The following unexpected files were found which will be deleted:\n".concat(S.join("\n")) : "Multiple unexpected files were found in the HDR folders, which will be deleted.", confirm(R) ? (S.forEach((function (e) {
                          return kn(ae, void 0, void 0, (function () {
                            return Sn(this, (function (t) {
                              return [2,
                              o.deleteFile(a + e).catch ((function (e) {
                                alert("an error occurred while deleting file:\n".concat(e)),
                                w.push(e)
                              }))]
                            }))
                          }))
                        })), S = [
                        ]) : alert("The files were not deleted. Be aware, this constitutes an nonstandard HDR install which may desync online.")),
                        D = [
                        ],
                        L = [
                        ],
                        [
                          4,
                          o.listDirAll(a + En)
                        ];
                      case 17:
                        I = le.sent().toList("/".concat(En)).map((function (e) {
                          return e.replace(/\\/g, "/")
                        })),
                        console.info("got existing plugins.");
                        try {
                          for (z = Cn(I), A = z.next(); !A.done; A = z.next()) B = A.value,
                          Pn.includes(B) ? (console.error("Plugin should be disabled: ".concat(B)), D.push(B)) : k.includes(B) || L.push(B)
                        } catch (e) {
                          ne = {
                            error: e
                          }
                        } finally {
                          try {
                            A && !A.done && (re = z.return ) && re.call(z)
                          } finally {
                            if (ne) throw ne.error
                          }
                        }
                        return [4,
                        o.fileExists(a + Tn)];
                      case 18:
                        return le.sent() ? confirm("You have a development nro, would you like to delete it?") ? [
                          4,
                          o.deleteFile(a + Tn)
                        ] : [
                          3,
                          20
                        ] : [
                          3,
                          21
                        ];
                      case 19:
                        return le.sent(),
                        [
                          3,
                          21
                        ];
                      case 20:
                        x += "\nWarning: A development.nro is present on this machine.",
                        le.label = 21;
                      case 21:
                        return (U = G.isNode()) ? [
                          4,
                          o.dirExists(a + On)
                        ] : [
                          3,
                          23
                        ];
                      case 22:
                        U = le.sent(),
                        le.label = 23;
                      case 23:
                        return U ? [
                          4,
                          o.listDir(a + On).then((function (e) {
                            e.list.length > 0 && (x += "\nThere are files in ".concat(a).concat(On, " which may cause conflicts with HDR, as we do not use this form of mod loading."))
                          })).catch ((function (e) {
                            return console.error(e)
                          }))
                        ] : [
                          3,
                          25
                        ];
                      case 24:
                        le.sent(),
                        le.label = 25;
                      case 25:
                        return (H = G.isNode()) ? [
                          4,
                          o.fileExists("".concat(a + En, "/hdr-launcher.nro"))
                        ] : [
                          3,
                          27
                        ];
                      case 26:
                        H = le.sent(),
                        le.label = 27;
                      case 27:
                        return H ? [
                          4,
                          o.deleteFile("".concat(a + En, "/hdr-launcher.nro")).then((function (e) {
                            return console.debug("deleted old launcher")
                          })).catch ((function (e) {
                            return alert("Failed to delete old launcher nro for emulator, which will likely crash on game boot.")
                          }))
                        ] : [
                          3,
                          29
                        ];
                      case 28:
                        le.sent(),
                        le.label = 29;
                      case 29:
                        return G.isSwitch() ? [
                          4,
                          o.getArcropApiVersion()
                        ] : [
                          3,
                          36
                        ];
                      case 30:
                        return V = le.sent().split("."),
                        Number(V[0]) >= 1 && Number(V[1]) >= 7 ? [
                          4,
                          o.isModEnabled("sd:/ultimate/mods/hdr")
                        ] : [
                          3,
                          36
                        ];
                      case 31:
                        return W = le.sent(),
                        [
                          4,
                          o.isModEnabled("sd:/ultimate/mods/hdr-assets")
                        ];
                      case 32:
                        return q = le.sent(),
                        [
                          4,
                          o.isModEnabled("sd:/ultimate/mods/hdr-stages")
                        ];
                      case 33:
                        return $ = le.sent(),
                        [
                          4,
                          o.isModEnabled("sd:/ultimate/mods/hdr-dev")
                        ];
                      case 34:
                        return Q = le.sent(),
                        [
                          4,
                          o.isModEnabled("sd:/ultimate/mods/hdr-pr")
                        ];
                      case 35:
                        K = le.sent(),
                        W || (x += "\nThe main hdr mod folder is not enabled in Arcropolis config! Please enable this in the options menu or the mod manager."),
                        q || (x += "\nThe hdr-assets mod folder is not enabled in Arcropolis config! Please enable this in the options menu or the mod manager."),
                        $ || (x += "\nThe hdr-stages mod folder is not enabled in Arcropolis config! Please enable this in the options menu or the mod manager."),
                        Q && (x += "\nhdr-dev is currently enabled! Be aware that this is not currently an official build."),
                        K && (x += "\nA Pull Request build (hdr-pr) is currently enabled! Be aware that this is not currently an official build."),
                        le.label = 36;
                      case 36:
                        return y.length > 0 && (x += "\nMissing files: \n".concat(y.join("\n"))),
                        b.length > 0 && (x += "\nWrong: \n".concat(b.join("\n"))),
                        S.length > 0 && (x += "\nUnexpected files: \n".concat(S.join("\n"))),
                        D.length > 0 && (x += "\nPlugins to please disable: \n".concat(D.join("\n"))),
                        L.length > 0 && (x += "\nnon-HDR plugins: \n".concat(L.join("\n"))),
                        w.length > 0 && (x += "\nErrors during verify: \n".concat(w.join("\n"))),
                        0 == x.length ? n("Your installation should be clean and correct.") : r(x),
                        console.info("All expected files are correct: ".concat(d)),
                        [
                          3,
                          38
                        ];
                      case 37:
                        return X = le.sent(),
                        r(X),
                        [
                          3,
                          38
                        ];
                      case 38:
                        return [2]
                    }
                  }))
                }))
              }))]
            }))
          }))
        }
        var Rn = function (e, t, n, r) {
          return new (n || (n = Promise)) ((function (o, i) {
            function a(e) {
              try {
                u(r.next(e))
              } catch (e) {
                i(e)
              }
            }
            function l(e) {
              try {
                u(r.throw (e))
              } catch (e) {
                i(e)
              }
            }
            function u(e) {
              var t;
              e.done ? o(e.value) : (t = e.value, t instanceof n ? t : new n((function (e) {
                e(t)
              }))).then(a, l)
            }
            u((r = r.apply(e, t || [
            ])).next())
          }))
        },
        Dn = function (e, t) {
          var n,
          r,
          o,
          i,
          a = {
            label: 0,
            sent: function () {
              if (1 & o[0]) throw o[1];
              return o[1]
            },
            trys: [
            ],
            ops: [
            ]
          };
          return i = {
            next: l(0),
            throw : l(1),
            return : l(2)
          },
          "function" == typeof Symbol && (i[Symbol.iterator] = function () {
            return this
          }),
          i;
          function l(i) {
            return function (l) {
              return function (i) {
                if (n) throw new TypeError("Generator is already executing.");
                for (; a; ) try {
                  if (n = 1, r && (o = 2 & i[0] ? r.return : i[0] ? r.throw || ((o = r.return ) && o.call(r), 0) : r.next) && !(o = o.call(r, i[1])).done) return o;
                  switch (r = 0, o && (i = [
                      2 & i[0],
                      o.value
                    ]), i[0]) {
                    case 0:
                    case 1:
                      o = i;
                      break;
                    case 4:
                      return a.label++,
                      {
                        value: i[1],
                        done: !1
                      };
                    case 5:
                      a.label++,
                      r = i[1],
                      i = [
                        0
                      ];
                      continue;
                    case 7:
                      i = a.ops.pop(),
                      a.trys.pop();
                      continue;
                    default:
                      if (!(o = a.trys, (o = o.length > 0 && o[o.length - 1]) || 6 !== i[0] && 2 !== i[0])) {
                        a = 0;
                        continue
                      }
                      if (3=== i[0] && (!o || i[1] > o[0] && i[1] < o[3])) {
                        a.label = i[1];
                        break
                      }
                      if (6=== i[0] && a.label < o[1]) {
                        a.label = o[1],
                        o = i;
                        break
                      }
                      if (o && a.label < o[2]) {
                        a.label = o[2],
                        a.ops.push(i);
                        break
                      }
                      o[2] && a.ops.pop(),
                      a.trys.pop();
                      continue
                  }
                  i = t.call(e, a)
                } catch (e) {
                  i = [
                    6,
                    e
                  ],
                  r = 0
                } finally {
                  n = o = 0
                }
                if (5 & i[0]) throw i[1];
                return {
                  value: i[0] ? i[1] : void 0,
                  done: !0
                }
              }([i,
              l])
            }
          }
        },
        Ln = function (e, t) {
          var n = "function" == typeof Symbol && e[Symbol.iterator];
          if (!n) return e;
          var r,
          o,
          i = n.call(e),
          a = [
          ];
          try {
            for (; (void 0=== t || t-- > 0) && !(r = i.next()).done; ) a.push(r.value)
          } catch (e) {
            o = {
              error: e
            }
          } finally {
            try {
              r && !r.done && (n = i.return ) && n.call(i)
            } finally {
              if (o) throw o.error
            }
          }
          return a
        },
        In = function (e) {
          var n = Ln((0, a.useState) ("..."), 2),
          r = n[0],
          o = n[1];
          (0, a.useEffect) ((function () {
            G.instance().getVersion().then((function (e) {
              o(e)
            })).catch ((function (e) {
              return console.error("Error while loading version for switch button: ".concat(e))
            }))
          }), [
          ]);
          var i = "...";
          return r.toLowerCase().includes("prerelease") ? i = "Beta" : r.toLowerCase().includes("beta") && (i = "PreRelease"),
          (0, t.jsx) (Le, {
            text: "Install ".concat(i, " "),
            className: "smaller-main-button",
            onClick: function () {
              return Rn(void 0, void 0, void 0, (function () {
                return Dn(this, (function (t) {
                  return e.onClick(r),
                  G.instance().getVersion().then((function (e) {
                    o(e)
                  })).catch ((function (e) {
                    return console.error("Error while loading version for switch button: ".concat(e))
                  })),
                  [
                    2
                  ]
                }))
              }))
            },
            onFocus: function () {
              return e.setInfo("Switch to the ".concat(i, " version of HDR"))
            }
          })
        },
        zn = function (e, t, n, r) {
          return new (n || (n = Promise)) ((function (o, i) {
            function a(e) {
              try {
                u(r.next(e))
              } catch (e) {
                i(e)
              }
            }
            function l(e) {
              try {
                u(r.throw (e))
              } catch (e) {
                i(e)
              }
            }
            function u(e) {
              var t;
              e.done ? o(e.value) : (t = e.value, t instanceof n ? t : new n((function (e) {
                e(t)
              }))).then(a, l)
            }
            u((r = r.apply(e, t || [
            ])).next())
          }))
        },
        An = function (e, t) {
          var n,
          r,
          o,
          i,
          a = {
            label: 0,
            sent: function () {
              if (1 & o[0]) throw o[1];
              return o[1]
            },
            trys: [
            ],
            ops: [
            ]
          };
          return i = {
            next: l(0),
            throw : l(1),
            return : l(2)
          },
          "function" == typeof Symbol && (i[Symbol.iterator] = function () {
            return this
          }),
          i;
          function l(i) {
            return function (l) {
              return function (i) {
                if (n) throw new TypeError("Generator is already executing.");
                for (; a; ) try {
                  if (n = 1, r && (o = 2 & i[0] ? r.return : i[0] ? r.throw || ((o = r.return ) && o.call(r), 0) : r.next) && !(o = o.call(r, i[1])).done) return o;
                  switch (r = 0, o && (i = [
                      2 & i[0],
                      o.value
                    ]), i[0]) {
                    case 0:
                    case 1:
                      o = i;
                      break;
                    case 4:
                      return a.label++,
                      {
                        value: i[1],
                        done: !1
                      };
                    case 5:
                      a.label++,
                      r = i[1],
                      i = [
                        0
                      ];
                      continue;
                    case 7:
                      i = a.ops.pop(),
                      a.trys.pop();
                      continue;
                    default:
                      if (!(o = a.trys, (o = o.length > 0 && o[o.length - 1]) || 6 !== i[0] && 2 !== i[0])) {
                        a = 0;
                        continue
                      }
                      if (3=== i[0] && (!o || i[1] > o[0] && i[1] < o[3])) {
                        a.label = i[1];
                        break
                      }
                      if (6=== i[0] && a.label < o[1]) {
                        a.label = o[1],
                        o = i;
                        break
                      }
                      if (o && a.label < o[2]) {
                        a.label = o[2],
                        a.ops.push(i);
                        break
                      }
                      o[2] && a.ops.pop(),
                      a.trys.pop();
                      continue
                  }
                  i = t.call(e, a)
                } catch (e) {
                  i = [
                    6,
                    e
                  ],
                  r = 0
                } finally {
                  n = o = 0
                }
                if (5 & i[0]) throw i[1];
                return {
                  value: i[0] ? i[1] : void 0,
                  done: !0
                }
              }([i,
              l])
            }
          }
        },
        Bn = function (e, t) {
          var n = "function" == typeof Symbol && e[Symbol.iterator];
          if (!n) return e;
          var r,
          o,
          i = n.call(e),
          a = [
          ];
          try {
            for (; (void 0=== t || t-- > 0) && !(r = i.next()).done; ) a.push(r.value)
          } catch (e) {
            o = {
              error: e
            }
          } finally {
            try {
              r && !r.done && (n = i.return ) && n.call(i)
            } finally {
              if (o) throw o.error
            }
          }
          return a
        },
        Un = function (e) {
          var n = Bn((0, a.useState) (!1), 2),
          r = n[0],
          o = n[1];
          return (0, a.useEffect) ((function () {
            ee("enable_dev_tools").then((function (e) {
              o(e)
            })).catch ((function (e) {
              return console.error("Error while if dev tools were enabled: ".concat(e))
            }))
          }), [
          ]),
          r ? (0, t.jsx) (Le, {
            text: "Create ".concat(e.modName, "-dev "),
            className: "smaller-main-button",
            onClick: function () {
              return zn(void 0, void 0, void 0, (function () {
                var t;
                return An(this, (function (n) {
                  switch (n.label) {
                    case 0:
                      return n.trys.push([0,
                      4,
                      ,
                      5]),
                      e.showProgress(new i.Progress("Creating ".concat(e.modName, " folder"), "Creating ".concat(e.modName, " folder"), 0)),
                      [
                        4,
                        G.instance().cloneMod(e.modName, "".concat(e.modName, "-dev"))
                      ];
                    case 1:
                      return n.sent(),
                      void 0=== e.then ? [
                        3,
                        3
                      ] : [
                        4,
                        e.then()
                      ];
                    case 2:
                      n.sent(),
                      n.label = 3;
                    case 3:
                      return e.onComplete(),
                      [
                        3,
                        5
                      ];
                    case 4:
                      return t = n.sent(),
                      alert("Error while cloning ".concat(e.modName, ": ").concat(t)),
                      [
                        3,
                        5
                      ];
                    case 5:
                      return [2]
                  }
                }))
              }))
            },
            onFocus: function () {
              return e.setInfo("Create an ".concat(e.modName, "-dev mod folder from your current ").concat(e.modName, " folder"))
            }
          }) : (0, t.jsx) ("div", {
          })
        },
        Hn = function () {
          var e = function (t, n) {
            return e = Object.setPrototypeOf || {
              __proto__: [
              ]
            }
            instanceof Array && function (e, t) {
              e.__proto__ = t
            }
            || function (e, t) {
              for (var n in t) Object.prototype.hasOwnProperty.call(t, n) && (e[n] = t[n])
            },
            e(t, n)
          };
          return function (t, n) {
            if ("function" != typeof n && null !== n) throw new TypeError("Class extends value " + String(n) + " is not a constructor or null");
            function r() {
              this.constructor = t
            }
            e(t, n),
            t.prototype = null=== n ? Object.create(n) : (r.prototype = n.prototype, new r)
          }
        }(),
        Vn = function () {
          return Vn = Object.assign || function (e) {
            for (var t, n = 1, r = arguments.length; n < r; n++) for (var o in t = arguments[n]) Object.prototype.hasOwnProperty.call(t, o) && (e[o] = t[o]);
            return e
          },
          Vn.apply(this, arguments)
        },
        Wn = function (e, t, n, r) {
          return new (n || (n = Promise)) ((function (o, i) {
            function a(e) {
              try {
                u(r.next(e))
              } catch (e) {
                i(e)
              }
            }
            function l(e) {
              try {
                u(r.throw (e))
              } catch (e) {
                i(e)
              }
            }
            function u(e) {
              var t;
              e.done ? o(e.value) : (t = e.value, t instanceof n ? t : new n((function (e) {
                e(t)
              }))).then(a, l)
            }
            u((r = r.apply(e, t || [
            ])).next())
          }))
        },
        qn = function (e, t) {
          var n,
          r,
          o,
          i,
          a = {
            label: 0,
            sent: function () {
              if (1 & o[0]) throw o[1];
              return o[1]
            },
            trys: [
            ],
            ops: [
            ]
          };
          return i = {
            next: l(0),
            throw : l(1),
            return : l(2)
          },
          "function" == typeof Symbol && (i[Symbol.iterator] = function () {
            return this
          }),
          i;
          function l(i) {
            return function (l) {
              return function (i) {
                if (n) throw new TypeError("Generator is already executing.");
                for (; a; ) try {
                  if (n = 1, r && (o = 2 & i[0] ? r.return : i[0] ? r.throw || ((o = r.return ) && o.call(r), 0) : r.next) && !(o = o.call(r, i[1])).done) return o;
                  switch (r = 0, o && (i = [
                      2 & i[0],
                      o.value
                    ]), i[0]) {
                    case 0:
                    case 1:
                      o = i;
                      break;
                    case 4:
                      return a.label++,
                      {
                        value: i[1],
                        done: !1
                      };
                    case 5:
                      a.label++,
                      r = i[1],
                      i = [
                        0
                      ];
                      continue;
                    case 7:
                      i = a.ops.pop(),
                      a.trys.pop();
                      continue;
                    default:
                      if (!(o = a.trys, (o = o.length > 0 && o[o.length - 1]) || 6 !== i[0] && 2 !== i[0])) {
                        a = 0;
                        continue
                      }
                      if (3=== i[0] && (!o || i[1] > o[0] && i[1] < o[3])) {
                        a.label = i[1];
                        break
                      }
                      if (6=== i[0] && a.label < o[1]) {
                        a.label = o[1],
                        o = i;
                        break
                      }
                      if (o && a.label < o[2]) {
                        a.label = o[2],
                        a.ops.push(i);
                        break
                      }
                      o[2] && a.ops.pop(),
                      a.trys.pop();
                      continue
                  }
                  i = t.call(e, a)
                } catch (e) {
                  i = [
                    6,
                    e
                  ],
                  r = 0
                } finally {
                  n = o = 0
                }
                if (5 & i[0]) throw i[1];
                return {
                  value: i[0] ? i[1] : void 0,
                  done: !0
                }
              }([i,
              l])
            }
          }
        },
        $n = function (e) {
          function n(t) {
            return e.call(this, t) || this
          }
          return Hn(n, e),
          n.prototype.showMenu = function () {
            e.prototype.showMenu.call(this),
            this.props.switchTo(sr.Tools)
          },
          n.prototype.render = function () {
            var n = this;
            return (0, t.jsxs) ("div", Vn({
              className: "main-menu full"
            }, {
              children: [
                (0, t.jsxs) ("div", Vn({
                  className: "scrolling-fit-nobar scroll-hidden"
                }, {
                  children: [
                    (0, t.jsx) (Le, {
                      text: "⇠ Main Menu ",
                      className: "smaller-main-button",
                      onClick: function () {
                        return n.props.switchTo(sr.MainMenu)
                      },
                      onFocus: function () {
                        return n.props.setInfo("Return to the Main menu")
                      }
                    }),
                    (0, t.jsx) (Le, {
                      text: "Open ".concat(G.isSwitch() ? "Arcadia" : "Mod Folder", " "),
                      className: "smaller-main-button",
                      onClick: function () {
                        return G.instance().openModManager()
                      },
                      onFocus: function () {
                        return n.props.setInfo("Open the Mod Manager")
                      }
                    }),
                    (0, t.jsx) (Le, {
                      text: "Verify Files ",
                      className: "smaller-main-button",
                      onClick: function () {
                        Fn((function (e) {
                          return n.showProgress(e)
                        })).then((function (e) {
                          console.info("finished verifying successfully"),
                          n.showMenu(),
                          n.showPopupData(new an(["Ok"], e, (function () {
                            return n.showMenu()
                          })))
                        })).catch ((function (e) {
                          console.info("finished verifying, issues reported."),
                          n.showMenu(),
                          n.showPopupData(new an(["Ok"], e, (function () {
                            return n.showMenu()
                          })))
                        }))
                      },
                      onFocus: function () {
                        return n.props.setInfo("Verify your HDR files")
                      }
                    }),
                    (0, t.jsx) (_n, {
                      text: "Stage Config",
                      page: V.STAGE_CONFIG,
                      className: "smaller-main-button",
                      onFocus: function () {
                        return n.props.setInfo("Open the stage configuration menu")
                      }
                    }),
                    (0, t.jsx) (In, {
                      setInfo: function (e) {
                        return n.props.setInfo(e)
                      },
                      onClick: function (e) {
                        return Wn(n, void 0, void 0, (function () {
                          var t,
                          n = this;
                          return qn(this, (function (r) {
                            switch (r.label) {
                              case 0:
                                switch (t = oe(e), t) {
                                  case te.Beta:
                                    return [3,
                                    1];
                                  case te.PreRelease:
                                    return [3,
                                    3]
                                }
                                return [3,
                                5];
                              case 1:
                                return [4,
                                le(e, (function (e) {
                                  return n.showProgress(e)
                                })).then((function () {
                                  alert("Switched successfully!"),
                                  G.isSwitch() && G.instance().relaunchApplication(),
                                  n.props.switchTo(sr.MainMenu)
                                })).catch ((function (e) {
                                  n.props.switchTo(sr.MainMenu),
                                  alert("Error during prerelease switch: ".concat(e))
                                }))];
                              case 2:
                              case 4:
                                return r.sent(),
                                [
                                  3,
                                  6
                                ];
                              case 3:
                                return [4,
                                ue(e, (function (e) {
                                  return n.showProgress(e)
                                })).then((function () {
                                  alert("Switched successfully!"),
                                  G.isSwitch() && G.instance().relaunchApplication(),
                                  n.props.switchTo(sr.MainMenu)
                                })).catch ((function (e) {
                                  n.props.switchTo(sr.MainMenu),
                                  alert("Error during beta switch: ".concat(e))
                                }))];
                              case 5:
                                return console.error("Could not switch! Current version is unknown!"),
                                alert("Could not switch! Current version is unknown!"),
                                [
                                  3,
                                  6
                                ];
                              case 6:
                                return [2]
                            }
                          }))
                        }))
                      }
                    }),
                    (0, t.jsx) (_n, {
                      className: "smaller-main-button",
                      text: "Install PR Build",
                      page: V.PULL_REQUESTS,
                      onFocus: function () {
                        return n.props.setInfo("Open the stage configuration menu")
                      }
                    }),
                    (0, t.jsx) (Un, {
                      modName: "hdr",
                      onComplete: function () {
                        return n.showMenu()
                      },
                      setInfo: function (e) {
                        return n.props.setInfo(e)
                      },
                      showProgress: function (e) {
                        return n.showProgress(e)
                      },
                      then: function () {
                        return Wn(n, void 0, void 0, (function () {
                          var e,
                          t;
                          return qn(this, (function (n) {
                            switch (n.label) {
                              case 0:
                                return [4,
                                (e = G.instance()).getSdRoot()];
                              case 1:
                                return t = n.sent(),
                                [
                                  4,
                                  e.writeFile("".concat(t, "ultimate/mods/hdr-dev/ui/hdr_version.txt"), "v0.69.420-dev")
                                ];
                              case 2:
                                return n.sent(),
                                [
                                  2
                                ]
                            }
                          }))
                        }))
                      }
                    }),
                    (0, t.jsx) (Un, {
                      modName: "hdr-assets",
                      onComplete: function () {
                        return n.showMenu()
                      },
                      setInfo: function (e) {
                        return n.props.setInfo(e)
                      },
                      showProgress: function (e) {
                        return n.showProgress(e)
                      }
                    })
                  ]
                })),
                e.prototype.render.call(this)
              ]
            }))
          },
          n
        }(pn);
        var Qn = $n;
        var Gn = function () {
          var e = function (t, n) {
            return e = Object.setPrototypeOf || {
              __proto__: [
              ]
            }
            instanceof Array && function (e, t) {
              e.__proto__ = t
            }
            || function (e, t) {
              for (var n in t) Object.prototype.hasOwnProperty.call(t, n) && (e[n] = t[n])
            },
            e(t, n)
          };
          return function (t, n) {
            if ("function" != typeof n && null !== n) throw new TypeError("Class extends value " + String(n) + " is not a constructor or null");
            function r() {
              this.constructor = t
            }
            e(t, n),
            t.prototype = null=== n ? Object.create(n) : (r.prototype = n.prototype, new r)
          }
        }(),
        Kn = function () {
          return Kn = Object.assign || function (e) {
            for (var t, n = 1, r = arguments.length; n < r; n++) for (var o in t = arguments[n]) Object.prototype.hasOwnProperty.call(t, o) && (e[o] = t[o]);
            return e
          },
          Kn.apply(this, arguments)
        },
        Xn = function (e, t, n, r) {
          return new (n || (n = Promise)) ((function (o, i) {
            function a(e) {
              try {
                u(r.next(e))
              } catch (e) {
                i(e)
              }
            }
            function l(e) {
              try {
                u(r.throw (e))
              } catch (e) {
                i(e)
              }
            }
            function u(e) {
              var t;
              e.done ? o(e.value) : (t = e.value, t instanceof n ? t : new n((function (e) {
                e(t)
              }))).then(a, l)
            }
            u((r = r.apply(e, t || [
            ])).next())
          }))
        },
        Yn = function (e, t) {
          var n,
          r,
          o,
          i,
          a = {
            label: 0,
            sent: function () {
              if (1 & o[0]) throw o[1];
              return o[1]
            },
            trys: [
            ],
            ops: [
            ]
          };
          return i = {
            next: l(0),
            throw : l(1),
            return : l(2)
          },
          "function" == typeof Symbol && (i[Symbol.iterator] = function () {
            return this
          }),
          i;
          function l(i) {
            return function (l) {
              return function (i) {
                if (n) throw new TypeError("Generator is already executing.");
                for (; a; ) try {
                  if (n = 1, r && (o = 2 & i[0] ? r.return : i[0] ? r.throw || ((o = r.return ) && o.call(r), 0) : r.next) && !(o = o.call(r, i[1])).done) return o;
                  switch (r = 0, o && (i = [
                      2 & i[0],
                      o.value
                    ]), i[0]) {
                    case 0:
                    case 1:
                      o = i;
                      break;
                    case 4:
                      return a.label++,
                      {
                        value: i[1],
                        done: !1
                      };
                    case 5:
                      a.label++,
                      r = i[1],
                      i = [
                        0
                      ];
                      continue;
                    case 7:
                      i = a.ops.pop(),
                      a.trys.pop();
                      continue;
                    default:
                      if (!(o = a.trys, (o = o.length > 0 && o[o.length - 1]) || 6 !== i[0] && 2 !== i[0])) {
                        a = 0;
                        continue
                      }
                      if (3=== i[0] && (!o || i[1] > o[0] && i[1] < o[3])) {
                        a.label = i[1];
                        break
                      }
                      if (6=== i[0] && a.label < o[1]) {
                        a.label = o[1],
                        o = i;
                        break
                      }
                      if (o && a.label < o[2]) {
                        a.label = o[2],
                        a.ops.push(i);
                        break
                      }
                      o[2] && a.ops.pop(),
                      a.trys.pop();
                      continue
                  }
                  i = t.call(e, a)
                } catch (e) {
                  i = [
                    6,
                    e
                  ],
                  r = 0
                } finally {
                  n = o = 0
                }
                if (5 & i[0]) throw i[1];
                return {
                  value: i[0] ? i[1] : void 0,
                  done: !0
                }
              }([i,
              l])
            }
          }
        };
        var Jn = function (e) {
          function n(t) {
            return e.call(this, t) || this
          }
          return Gn(n, e),
          n.prototype.render = function () {
            var n = this;
            return (0, t.jsxs) ("div", Kn({
              className: "main-menu"
            }, {
              children: [
                (0, t.jsx) (De, {
                  text: "⇠ Main Menu ",
                  className: "smaller-main-button",
                  onClick: function () {
                    return n.props.switchTo(sr.MainMenu)
                  },
                  onFocus: function () {
                    return n.props.setInfo("Return to the Main menu")
                  }
                }),
                G.isSwitch() ? (0, t.jsx) (wt, {
                  className: "smaller-main-button",
                  onClick: function () {
                    return Xn(n, void 0, void 0, (function () {
                      return Yn(this, (function (e) {
                        switch (e.label) {
                          case 0:
                            return [4,
                            ee("skip_launcher")];
                          case 1:
                            return [4,
                            Z("skip_launcher", !e.sent())];
                          case 2:
                            return e.sent(),
                            [
                              2
                            ]
                        }
                      }))
                    }))
                  },
                  checkStatus: function () {
                    return Xn(n, void 0, void 0, (function () {
                      return Yn(this, (function (e) {
                        return [2,
                        ee("skip_launcher")]
                      }))
                    }))
                  },
                  text: "Skip Launcher ",
                  onFocus: function () {
                    return n.props.setInfo("Skip the launcher on boot unless updates are available.")
                  }
                }) : (0, t.jsx) ("div", {
                }),
                (0, t.jsx) (wt, {
                  className: "smaller-main-button",
                  onClick: function () {
                    return Xn(n, void 0, void 0, (function () {
                      return Yn(this, (function (e) {
                        switch (e.label) {
                          case 0:
                            return [4,
                            ee("enable_dev_tools")];
                          case 1:
                            return [4,
                            Z("enable_dev_tools", !e.sent())];
                          case 2:
                            return e.sent(),
                            [
                              2
                            ]
                        }
                      }))
                    }))
                  },
                  checkStatus: function () {
                    return Xn(n, void 0, void 0, (function () {
                      return Yn(this, (function (e) {
                        return [2,
                        ee("enable_dev_tools")]
                      }))
                    }))
                  },
                  text: "Enable Dev Tools ",
                  onFocus: function () {
                    return n.props.setInfo("Enable the dev tools menu (for HDR developers and contributors)")
                  }
                }),
                (0, t.jsx) (wt, {
                  className: "smaller-main-button",
                  onClick: function () {
                    return Xn(n, void 0, void 0, (function () {
                      var e;
                      return Yn(this, (function (t) {
                        switch (t.label) {
                          case 0:
                            return [4,
                            ee("ignore_music")];
                          case 1:
                            return [4,
                            Z("ignore_music", !(e = t.sent()))];
                          case 2:
                            return t.sent(),
                            console.info("setting: ".concat(!e)),
                            [
                              2
                            ]
                        }
                      }))
                    }))
                  },
                  checkStatus: function () {
                    return Xn(n, void 0, void 0, (function () {
                      var e;
                      return Yn(this, (function (t) {
                        switch (t.label) {
                          case 0:
                            return [4,
                            ee("ignore_music")];
                          case 1:
                            return e = !t.sent(),
                            console.info("Checked: ".concat(e)),
                            [
                              2,
                              e
                            ]
                        }
                      }))
                    }))
                  },
                  text: "Verify Music ",
                  onFocus: function () {
                    return n.props.setInfo("Disable this if you wish to use music mods which conflict with HDR.")
                  }
                }),
                e.prototype.render.call(this)
              ]
            }))
          },
          n
        }(pn);
        var Zn = function () {
          var e = function (t, n) {
            return e = Object.setPrototypeOf || {
              __proto__: [
              ]
            }
            instanceof Array && function (e, t) {
              e.__proto__ = t
            }
            || function (e, t) {
              for (var n in t) Object.prototype.hasOwnProperty.call(t, n) && (e[n] = t[n])
            },
            e(t, n)
          };
          return function (t, n) {
            if ("function" != typeof n && null !== n) throw new TypeError("Class extends value " + String(n) + " is not a constructor or null");
            function r() {
              this.constructor = t
            }
            e(t, n),
            t.prototype = null=== n ? Object.create(n) : (r.prototype = n.prototype, new r)
          }
        }(),
        er = function () {
          return er = Object.assign || function (e) {
            for (var t, n = 1, r = arguments.length; n < r; n++) for (var o in t = arguments[n]) Object.prototype.hasOwnProperty.call(t, o) && (e[o] = t[o]);
            return e
          },
          er.apply(this, arguments)
        },
        tr = function (e, t, n, r) {
          return new (n || (n = Promise)) ((function (o, i) {
            function a(e) {
              try {
                u(r.next(e))
              } catch (e) {
                i(e)
              }
            }
            function l(e) {
              try {
                u(r.throw (e))
              } catch (e) {
                i(e)
              }
            }
            function u(e) {
              var t;
              e.done ? o(e.value) : (t = e.value, t instanceof n ? t : new n((function (e) {
                e(t)
              }))).then(a, l)
            }
            u((r = r.apply(e, t || [
            ])).next())
          }))
        },
        nr = function (e, t) {
          var n,
          r,
          o,
          i,
          a = {
            label: 0,
            sent: function () {
              if (1 & o[0]) throw o[1];
              return o[1]
            },
            trys: [
            ],
            ops: [
            ]
          };
          return i = {
            next: l(0),
            throw : l(1),
            return : l(2)
          },
          "function" == typeof Symbol && (i[Symbol.iterator] = function () {
            return this
          }),
          i;
          function l(i) {
            return function (l) {
              return function (i) {
                if (n) throw new TypeError("Generator is already executing.");
                for (; a; ) try {
                  if (n = 1, r && (o = 2 & i[0] ? r.return : i[0] ? r.throw || ((o = r.return ) && o.call(r), 0) : r.next) && !(o = o.call(r, i[1])).done) return o;
                  switch (r = 0, o && (i = [
                      2 & i[0],
                      o.value
                    ]), i[0]) {
                    case 0:
                    case 1:
                      o = i;
                      break;
                    case 4:
                      return a.label++,
                      {
                        value: i[1],
                        done: !1
                      };
                    case 5:
                      a.label++,
                      r = i[1],
                      i = [
                        0
                      ];
                      continue;
                    case 7:
                      i = a.ops.pop(),
                      a.trys.pop();
                      continue;
                    default:
                      if (!(o = a.trys, (o = o.length > 0 && o[o.length - 1]) || 6 !== i[0] && 2 !== i[0])) {
                        a = 0;
                        continue
                      }
                      if (3=== i[0] && (!o || i[1] > o[0] && i[1] < o[3])) {
                        a.label = i[1];
                        break
                      }
                      if (6=== i[0] && a.label < o[1]) {
                        a.label = o[1],
                        o = i;
                        break
                      }
                      if (o && a.label < o[2]) {
                        a.label = o[2],
                        a.ops.push(i);
                        break
                      }
                      o[2] && a.ops.pop(),
                      a.trys.pop();
                      continue
                  }
                  i = t.call(e, a)
                } catch (e) {
                  i = [
                    6,
                    e
                  ],
                  r = 0
                } finally {
                  n = o = 0
                }
                if (5 & i[0]) throw i[1];
                return {
                  value: i[0] ? i[1] : void 0,
                  done: !0
                }
              }([i,
              l])
            }
          }
        };
        var rr = function (e) {
          function n(t) {
            return e.call(this, t) || this
          }
          return Zn(n, e),
          n.prototype.render = function () {
            var n = this;
            return (0, t.jsxs) ("div", er({
              id: "menu"
            }, {
              children: [
                (0, t.jsxs) ("div", er({
                  className: "main-menu"
                }, {
                  children: [
                    (0, t.jsx) (De, {
                      text: "Play Vanilla ",
                      className: "main-buttons",
                      onClick: function () {
                        return G.instance().play()
                      },
                      onFocus: function () {
                        return n.props.setInfo("Play vanilla Ultimate")
                      }
                    }),
                    (0, t.jsx) (De, {
                      text: "Install HDR ",
                      className: "main-buttons",
                      onClick: function () {
                        return tr(n, void 0, void 0, (function () {
                          var e = this;
                          return nr(this, (function (t) {
                            switch (t.label) {
                              case 0:
                                return [4,
                                ae((function (t) {
                                  return e.showProgress(t)
                                }))];
                              case 1:
                                return t.sent(),
                                Fn((function (t) {
                                  return e.showProgress(t)
                                })).then((function (t) {
                                  return tr(e, void 0, void 0, (function () {
                                    return nr(this, (function (e) {
                                      return console.info("finished verifying installation successfully"),
                                      this.showMenu(),
                                      G.isSwitch() ? alert("HDR's files have been installed. Please enable hdr, hdr-assets, and hdr-stages when arcropolis offers.") : alert("HDR's files have been installed."),
                                      this.props.switchTo(sr.CheckingInstalled),
                                      [
                                        2
                                      ]
                                    }))
                                  }))
                                })).catch ((function (t) {
                                  console.info("finished installing, issues reported."),
                                  e.showMenu(),
                                  e.showPopupData(new an(["Ok"], t, (function () {
                                    e.props.switchTo(sr.CheckingInstalled),
                                    G.instance().relaunchApplication()
                                  })))
                                })),
                                [
                                  2
                                ]
                            }
                          }))
                        }))
                      },
                      onFocus: function () {
                        return n.props.setInfo("Install the latest version of HDR")
                      }
                    })
                  ]
                })),
                e.prototype.render.call(this)
              ]
            }))
          },
          n
        }(pn);
        var or = function () {
          var e = function (t, n) {
            return e = Object.setPrototypeOf || {
              __proto__: [
              ]
            }
            instanceof Array && function (e, t) {
              e.__proto__ = t
            }
            || function (e, t) {
              for (var n in t) Object.prototype.hasOwnProperty.call(t, n) && (e[n] = t[n])
            },
            e(t, n)
          };
          return function (t, n) {
            if ("function" != typeof n && null !== n) throw new TypeError("Class extends value " + String(n) + " is not a constructor or null");
            function r() {
              this.constructor = t
            }
            e(t, n),
            t.prototype = null=== n ? Object.create(n) : (r.prototype = n.prototype, new r)
          }
        }(),
        ir = function () {
          return ir = Object.assign || function (e) {
            for (var t, n = 1, r = arguments.length; n < r; n++) for (var o in t = arguments[n]) Object.prototype.hasOwnProperty.call(t, o) && (e[o] = t[o]);
            return e
          },
          ir.apply(this, arguments)
        },
        ar = function (e, t, n, r) {
          return new (n || (n = Promise)) ((function (o, i) {
            function a(e) {
              try {
                u(r.next(e))
              } catch (e) {
                i(e)
              }
            }
            function l(e) {
              try {
                u(r.throw (e))
              } catch (e) {
                i(e)
              }
            }
            function u(e) {
              var t;
              e.done ? o(e.value) : (t = e.value, t instanceof n ? t : new n((function (e) {
                e(t)
              }))).then(a, l)
            }
            u((r = r.apply(e, t || [
            ])).next())
          }))
        },
        lr = function (e, t) {
          var n,
          r,
          o,
          i,
          a = {
            label: 0,
            sent: function () {
              if (1 & o[0]) throw o[1];
              return o[1]
            },
            trys: [
            ],
            ops: [
            ]
          };
          return i = {
            next: l(0),
            throw : l(1),
            return : l(2)
          },
          "function" == typeof Symbol && (i[Symbol.iterator] = function () {
            return this
          }),
          i;
          function l(i) {
            return function (l) {
              return function (i) {
                if (n) throw new TypeError("Generator is already executing.");
                for (; a; ) try {
                  if (n = 1, r && (o = 2 & i[0] ? r.return : i[0] ? r.throw || ((o = r.return ) && o.call(r), 0) : r.next) && !(o = o.call(r, i[1])).done) return o;
                  switch (r = 0, o && (i = [
                      2 & i[0],
                      o.value
                    ]), i[0]) {
                    case 0:
                    case 1:
                      o = i;
                      break;
                    case 4:
                      return a.label++,
                      {
                        value: i[1],
                        done: !1
                      };
                    case 5:
                      a.label++,
                      r = i[1],
                      i = [
                        0
                      ];
                      continue;
                    case 7:
                      i = a.ops.pop(),
                      a.trys.pop();
                      continue;
                    default:
                      if (!(o = a.trys, (o = o.length > 0 && o[o.length - 1]) || 6 !== i[0] && 2 !== i[0])) {
                        a = 0;
                        continue
                      }
                      if (3=== i[0] && (!o || i[1] > o[0] && i[1] < o[3])) {
                        a.label = i[1];
                        break
                      }
                      if (6=== i[0] && a.label < o[1]) {
                        a.label = o[1],
                        o = i;
                        break
                      }
                      if (o && a.label < o[2]) {
                        a.label = o[2],
                        a.ops.push(i);
                        break
                      }
                      o[2] && a.ops.pop(),
                      a.trys.pop();
                      continue
                  }
                  i = t.call(e, a)
                } catch (e) {
                  i = [
                    6,
                    e
                  ],
                  r = 0
                } finally {
                  n = o = 0
                }
                if (5 & i[0]) throw i[1];
                return {
                  value: i[0] ? i[1] : void 0,
                  done: !0
                }
              }([i,
              l])
            }
          }
        };
        var ur = function (e) {
          function n(t) {
            return e.call(this, t) || this
          }
          return or(n, e),
          n.prototype.render = function () {
            var n = this;
            return (0, t.jsxs) ("div", ir({
              id: "menu"
            }, {
              children: [
                (0, t.jsxs) ("div", ir({
                  className: "main-menu"
                }, {
                  children: [
                    (0, t.jsx) (De, {
                      text: "Play PR Build ",
                      className: "main-buttons",
                      onClick: function () {
                        return G.instance().play()
                      },
                      onFocus: function () {
                        return n.props.setInfo("Play the installed PR build.")
                      }
                    }),
                    (0, t.jsx) (De, {
                      text: "Remove PR ",
                      className: "main-buttons",
                      onClick: function () {
                        return ar(n, void 0, void 0, (function () {
                          return lr(this, (function (e) {
                            return G.instance().openModManager(),
                            [
                              2
                            ]
                          }))
                        }))
                      },
                      onFocus: function () {
                        return n.props.setInfo("Go and remove the PR build, and replace the hdr folder.")
                      }
                    }),
                    (0, t.jsx) (De, {
                      text: "Reload ",
                      className: "main-buttons",
                      onClick: function () {
                        return ar(n, void 0, void 0, (function () {
                          return lr(this, (function (e) {
                            return this.props.switchTo(sr.CheckingInstalled),
                            [
                              2
                            ]
                          }))
                        }))
                      },
                      onFocus: function () {
                        return n.props.setInfo("Reload the launcher ui")
                      }
                    })
                  ]
                })),
                e.prototype.render.call(this)
              ]
            }))
          },
          n
        }(pn);
        var sr,
        cr = function () {
          var e = function (t, n) {
            return e = Object.setPrototypeOf || {
              __proto__: [
              ]
            }
            instanceof Array && function (e, t) {
              e.__proto__ = t
            }
            || function (e, t) {
              for (var n in t) Object.prototype.hasOwnProperty.call(t, n) && (e[n] = t[n])
            },
            e(t, n)
          };
          return function (t, n) {
            if ("function" != typeof n && null !== n) throw new TypeError("Class extends value " + String(n) + " is not a constructor or null");
            function r() {
              this.constructor = t
            }
            e(t, n),
            t.prototype = null=== n ? Object.create(n) : (r.prototype = n.prototype, new r)
          }
        }(),
        fr = function () {
          return fr = Object.assign || function (e) {
            for (var t, n = 1, r = arguments.length; n < r; n++) for (var o in t = arguments[n]) Object.prototype.hasOwnProperty.call(t, o) && (e[o] = t[o]);
            return e
          },
          fr.apply(this, arguments)
        };
        !function (e) {
          e[e.MainMenu = 0] = "MainMenu",
          e[e.Options = 1] = "Options",
          e[e.Tools = 2] = "Tools",
          e[e.NotInstalled = 3] = "NotInstalled",
          e[e.CheckingInstalled = 4] = "CheckingInstalled",
          e[e.PrInstalled = 5] = "PrInstalled"
        }(sr || (sr = {
        }));
        var pr = function (e) {
          function n() {
            var t = null !== e && e.apply(this, arguments) || this;
            return t.state = {
              currentMenu: sr.CheckingInstalled,
              version: "unknown",
              info: "  "
            },
            t
          }
          return cr(n, e),
          n.prototype.switchTo = function (e) {
            var t = this;
            switch (this.setState({
                currentMenu: e,
                version: this.state.version,
                info: this.state.info
              }), this.loadVersion(), i.skyline.setButtonAction("X", (function () {
              })), this.state.currentMenu) {
              case sr.Options:
              case sr.Tools:
                i.skyline.setButtonAction("B", (function () {
                  return t.switchTo(sr.MainMenu)
                }));
                break;
              default:
                i.skyline.setButtonAction("B", (function () {
                }))
            }
          },
          n.prototype.setVersion = function (e) {
            console.debug("setting version: ".concat(e)),
            this.setState({
              currentMenu: this.state.currentMenu,
              version: e,
              info: this.state.info
            })
          },
          n.prototype.loadVersion = function () {
            var e = this;
            G.instance().getVersion().then((function (t) {
              console.debug("loaded version: ".concat(t)),
              e.setVersion(t)
            })).catch ((function (e) {
              return console.error("console error: ".concat(e))
            }))
          },
          n.prototype.setInfo = function (e) {
            this.setState({
              currentMenu: this.state.currentMenu,
              version: this.state.version,
              info: e
            })
          },
          n.prototype.getMenu = function () {
            var e = this;
            switch (this.state.currentMenu) {
              case sr.Options:
                return (0, t.jsx) (Jn, {
                  setInfo: function (t) {
                    return e.setInfo(t)
                  },
                  switchTo: function (t) {
                    return e.switchTo(t)
                  },
                  version: this.state.version
                });
              case sr.Tools:
                return (0, t.jsx) (Qn, {
                  setInfo: function (t) {
                    return e.setInfo(t)
                  },
                  switchTo: function (t) {
                    return e.switchTo(t)
                  }
                });
              case sr.CheckingInstalled:
                return (0, t.jsx) (xn, {
                  onComplete: function (t) {
                    console.info(t),
                    null !== t ? t.endsWith("pr") ? e.switchTo(sr.PrInstalled) : e.switchTo(sr.MainMenu) : e.switchTo(sr.NotInstalled)
                  }
                });
              case sr.NotInstalled:
                return (0, t.jsx) (rr, {
                  setInfo: function (t) {
                    return e.setInfo(t)
                  },
                  switchTo: function (t) {
                    return e.switchTo(t)
                  }
                });
              case sr.PrInstalled:
                return (0, t.jsx) (ur, {
                  setInfo: function (t) {
                    return e.setInfo(t)
                  },
                  switchTo: function (t) {
                    return e.switchTo(t)
                  }
                });
              default:
                return (0, t.jsx) (vn, {
                  setInfo: function (t) {
                    return e.setInfo(t)
                  },
                  switchTo: function (t) {
                    return e.switchTo(t)
                  }
                })
            }
          },
          n.prototype.render = function () {
            return (0, t.jsxs) ("div", fr({
              className: "full"
            }, {
              children: [
                (0, t.jsx) (nn, {
                  version: this.state.version,
                  submenu: this.state.currentMenu == sr.Options ? [
                    "Options"
                  ] : this.state.currentMenu == sr.Tools ? [
                    "Tools"
                  ] : [
                  ]
                }),
                (0, t.jsxs) ("div", fr({
                  className: "app-body"
                }, {
                  children: [
                    (0, t.jsx) ("div", fr({
                      className: "left-side",
                      id: "left-side"
                    }, {
                      children: this.getMenu()
                    })),
                    (0, t.jsx) (on, {
                    })
                  ]
                })),
                (0, t.jsx) (Zt, {
                  text: this.state.info
                })
              ]
            }))
          },
          n.prototype.componentDidMount = function () {
            this.loadVersion()
          },
          n
        }(a.PureComponent);
        var dr = pr;
        var hr = function () {
          return hr = Object.assign || function (e) {
            for (var t, n = 1, r = arguments.length; n < r; n++) for (var o in t = arguments[n]) Object.prototype.hasOwnProperty.call(t, o) && (e[o] = t[o]);
            return e
          },
          hr.apply(this, arguments)
        };
        function gr() {
          return (0, a.useEffect) ((function () {
            console.log("we are on the main menu.")
          }), [
          ]),
          (0, t.jsxs) ("div", hr({
            className: "full"
          }, {
            children: [
              (0, t.jsx) (dr, {
              }),
              (0, t.jsx) (Qe, {
              }),
              (0, t.jsx) (Xe, {
              })
            ]
          }))
        }
        var mr = function () {
          var e = function (t, n) {
            return e = Object.setPrototypeOf || {
              __proto__: [
              ]
            }
            instanceof Array && function (e, t) {
              e.__proto__ = t
            }
            || function (e, t) {
              for (var n in t) Object.prototype.hasOwnProperty.call(t, n) && (e[n] = t[n])
            },
            e(t, n)
          };
          return function (t, n) {
            if ("function" != typeof n && null !== n) throw new TypeError("Class extends value " + String(n) + " is not a constructor or null");
            function r() {
              this.constructor = t
            }
            e(t, n),
            t.prototype = null=== n ? Object.create(n) : (r.prototype = n.prototype, new r)
          }
        }(),
        vr = function () {
          return vr = Object.assign || function (e) {
            for (var t, n = 1, r = arguments.length; n < r; n++) for (var o in t = arguments[n]) Object.prototype.hasOwnProperty.call(t, o) && (e[o] = t[o]);
            return e
          },
          vr.apply(this, arguments)
        };
        var yr = function () {
          return (0, t.jsxs) ("div", {
            children: [
              (0, t.jsx) ("div", vr({
                style: {
                  top: "25%",
                  bottom: "25%",
                  left: "25%",
                  right: "25%",
                  position: "absolute"
                }
              }, {
                children: (0, t.jsxs) ("div", vr({
                  style: {
                    color: "white",
                    textAlign: "center",
                    top: "50%",
                    transform: "translate(0, -50%)",
                    position: "relative"
                  }
                }, {
                  children: [
                    "An unexpected error ocurred in the launcher! Check the logs to investigate.",
                    (0, t.jsx) (_n, {
                      className: "simple-button",
                      text: "Return to Main Menu",
                      page: V.LOADING_SCREEN
                    })
                  ]
                }))
              })),
              (0, t.jsx) (br, vr({
                fallback: (0, t.jsx) ("div", {
                  children: "failed to load log window."
                })
              }, {
                children: (0, t.jsx) (Qe, {
                })
              }))
            ]
          })
        },
        br = function (e) {
          function t(t) {
            var n = e.call(this, t) || this;
            return n.state = {
              hasError: !1
            },
            n.state = {
              hasError: !1
            },
            n
          }
          return mr(t, e),
          t.getDerivedStateFromError = function (e) {
            return {
              hasError: !0
            }
          },
          t.prototype.componentDidCatch = function (e, t) {
          },
          t.prototype.render = function () {
            return this.state.hasError ? this.props.fallback : this.props.children
          },
          t
        }(a.Component),
        wr = document.getElementById("root");
        (0, o.s) (wr).render((0, t.jsx) ((function () {
          return (0, a.useEffect) ((function () {
            je.instance()
          }), [
          ]),
          (0, t.jsx) (Oe, {
            children: (0, t.jsxs) (U, {
              children: [
                (0, t.jsx) (A, {
                  path: V.STARTUP,
                  element: (0, t.jsx) (z, {
                    to: V.LOADING_SCREEN
                  })
                }),
                (0, t.jsx) (A, {
                  path: V.LOADING_SCREEN,
                  element: (0, t.jsx) (be, {
                  })
                }),
                (0, t.jsx) (A, {
                  path: V.MAIN_MENU,
                  element: (0, t.jsx) (br, vr({
                    fallback: (0, t.jsx) (yr, {
                    })
                  }, {
                    children: (0, t.jsx) (gr, {
                    })
                  }))
                }),
                (0, t.jsx) (A, {
                  path: V.STAGE_CONFIG,
                  element: (0, t.jsx) (br, vr({
                    fallback: (0, t.jsx) (yr, {
                    })
                  }, {
                    children: (0, t.jsx) (Yt, {
                    })
                  }))
                }),
                (0, t.jsx) (A, {
                  path: V.PULL_REQUESTS,
                  element: (0, t.jsx) (br, vr({
                    fallback: (0, t.jsx) (yr, {
                    })
                  }, {
                    children: (0, t.jsx) (vt, {
                    })
                  }))
                })
              ]
            })
          })
        }), {
        })),
        i.skyline.setButtonAction("B", (function () {
        })),
        i.skyline.setButtonAction("X", (function () {
        }))
      }) (),
      r
    }) ()));
    //# sourceMappingURL=renderer.js.map
