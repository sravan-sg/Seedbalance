var Qe = !1,
    Ye = !1,
    J = [],
    Xe = -1;

function Tr(e) {
    Ir(e)
}

function Ir(e) {
    J.includes(e) || J.push(e), Nr()
}

function on(e) {
    let t = J.indexOf(e);
    t !== -1 && t > Xe && J.splice(t, 1)
}

function Nr() {
    !Ye && !Qe && (Qe = !0, queueMicrotask(Dr))
}

function Dr() {
    Qe = !1, Ye = !0;
    for (let e = 0; e < J.length; e++) J[e](), Xe = e;
    J.length = 0, Xe = -1, Ye = !1
}
var te, X, ne, sn, Ze = !0;

function Fr(e) {
    Ze = !1, e(), Ze = !0
}

function Mr(e) {
    te = e.reactive, ne = e.release, X = t => e.effect(t, {
        scheduler: n => {
            Ze ? Tr(n) : n()
        }
    }), sn = e.raw
}

function $t(e) {
    X = e
}

function Lr(e) {
    let t = () => {};
    return [r => {
        let i = X(r);
        return e._x_effects || (e._x_effects = new Set, e._x_runEffects = () => {
            e._x_effects.forEach(a => a())
        }), e._x_effects.add(i), t = () => {
            i !== void 0 && (e._x_effects.delete(i), ne(i))
        }, i
    }, () => {
        t()
    }]
}

function ln(e, t) {
    let n = !0,
        r, i = X(() => {
            let a = e();
            JSON.stringify(a), n ? r = a : queueMicrotask(() => {
                t(a, r), r = a
            }), n = !1
        });
    return () => ne(i)
}
var cn = [],
    un = [],
    fn = [];

function Rr(e) {
    fn.push(e)
}

function _t(e, t) {
    typeof t == "function" ? (e._x_cleanups || (e._x_cleanups = []), e._x_cleanups.push(t)) : (t = e, un.push(t))
}

function dn(e) {
    cn.push(e)
}

function pn(e, t, n) {
    e._x_attributeCleanups || (e._x_attributeCleanups = {}), e._x_attributeCleanups[t] || (e._x_attributeCleanups[t] = []), e._x_attributeCleanups[t].push(n)
}

function hn(e, t) {
    e._x_attributeCleanups && Object.entries(e._x_attributeCleanups).forEach(([n, r]) => {
        (t === void 0 || t.includes(n)) && (r.forEach(i => i()), delete e._x_attributeCleanups[n])
    })
}

function $r(e) {
    if (e._x_cleanups)
        for (; e._x_cleanups.length;) e._x_cleanups.pop()()
}
var bt = new MutationObserver(wt),
    mt = !1;

function yt() {
    bt.observe(document, {
        subtree: !0,
        childList: !0,
        attributes: !0,
        attributeOldValue: !0
    }), mt = !0
}

function gn() {
    kr(), bt.disconnect(), mt = !1
}
var ae = [];

function kr() {
    let e = bt.takeRecords();
    ae.push(() => e.length > 0 && wt(e));
    let t = ae.length;
    queueMicrotask(() => {
        if (ae.length === t)
            for (; ae.length > 0;) ae.shift()()
    })
}

function P(e) {
    if (!mt) return e();
    gn();
    let t = e();
    return yt(), t
}
var xt = !1,
    Te = [];

function jr() {
    xt = !0
}

function Br() {
    xt = !1, wt(Te), Te = []
}

function wt(e) {
    if (xt) {
        Te = Te.concat(e);
        return
    }
    let t = new Set,
        n = new Set,
        r = new Map,
        i = new Map;
    for (let a = 0; a < e.length; a++)
        if (!e[a].target._x_ignoreMutationObserver && (e[a].type === "childList" && (e[a].addedNodes.forEach(o => o.nodeType === 1 && t.add(o)), e[a].removedNodes.forEach(o => o.nodeType === 1 && n.add(o))), e[a].type === "attributes")) {
            let o = e[a].target,
                s = e[a].attributeName,
                l = e[a].oldValue,
                c = () => {
                    r.has(o) || r.set(o, []), r.get(o).push({
                        name: s,
                        value: o.getAttribute(s)
                    })
                },
                u = () => {
                    i.has(o) || i.set(o, []), i.get(o).push(s)
                };
            o.hasAttribute(s) && l === null ? c() : o.hasAttribute(s) ? (u(), c()) : u()
        }
    i.forEach((a, o) => {
        hn(o, a)
    }), r.forEach((a, o) => {
        cn.forEach(s => s(o, a))
    });
    for (let a of n) t.has(a) || un.forEach(o => o(a));
    t.forEach(a => {
        a._x_ignoreSelf = !0, a._x_ignore = !0
    });
    for (let a of t) n.has(a) || a.isConnected && (delete a._x_ignoreSelf, delete a._x_ignore, fn.forEach(o => o(a)), a._x_ignore = !0, a._x_ignoreSelf = !0);
    t.forEach(a => {
        delete a._x_ignoreSelf, delete a._x_ignore
    }), t = null, n = null, r = null, i = null
}

function vn(e) {
    return ge(Z(e))
}

function he(e, t, n) {
    return e._x_dataStack = [t, ...Z(n || e)], () => {
        e._x_dataStack = e._x_dataStack.filter(r => r !== t)
    }
}

function Z(e) {
    return e._x_dataStack ? e._x_dataStack : typeof ShadowRoot == "function" && e instanceof ShadowRoot ? Z(e.host) : e.parentNode ? Z(e.parentNode) : []
}

function ge(e) {
    return new Proxy({
        objects: e
    }, qr)
}
var qr = {
    ownKeys({
        objects: e
    }) {
        return Array.from(new Set(e.flatMap(t => Object.keys(t))))
    },
    has({
        objects: e
    }, t) {
        return t == Symbol.unscopables ? !1 : e.some(n => Object.prototype.hasOwnProperty.call(n, t) || Reflect.has(n, t))
    },
    get({
        objects: e
    }, t, n) {
        return t == "toJSON" ? Vr : Reflect.get(e.find(r => Reflect.has(r, t)) || {}, t, n)
    },
    set({
        objects: e
    }, t, n, r) {
        const i = e.find(o => Object.prototype.hasOwnProperty.call(o, t)) || e[e.length - 1],
            a = Object.getOwnPropertyDescriptor(i, t);
        return a != null && a.set && (a != null && a.get) ? a.set.call(r, n) || !0 : Reflect.set(i, t, n)
    }
};

function Vr() {
    return Reflect.ownKeys(this).reduce((t, n) => (t[n] = Reflect.get(this, n), t), {})
}

function _n(e) {
    let t = r => typeof r == "object" && !Array.isArray(r) && r !== null,
        n = (r, i = "") => {
            Object.entries(Object.getOwnPropertyDescriptors(r)).forEach(([a, {
                value: o,
                enumerable: s
            }]) => {
                if (s === !1 || o === void 0 || typeof o == "object" && o !== null && o.__v_skip) return;
                let l = i === "" ? a : `${i}.${a}`;
                typeof o == "object" && o !== null && o._x_interceptor ? r[a] = o.initialize(e, l, a) : t(o) && o !== r && !(o instanceof Element) && n(o, l)
            })
        };
    return n(e)
}

function bn(e, t = () => {}) {
    let n = {
        initialValue: void 0,
        _x_interceptor: !0,
        initialize(r, i, a) {
            return e(this.initialValue, () => zr(r, i), o => et(r, i, o), i, a)
        }
    };
    return t(n), r => {
        if (typeof r == "object" && r !== null && r._x_interceptor) {
            let i = n.initialize.bind(n);
            n.initialize = (a, o, s) => {
                let l = r.initialize(a, o, s);
                return n.initialValue = l, i(a, o, s)
            }
        } else n.initialValue = r;
        return n
    }
}

function zr(e, t) {
    return t.split(".").reduce((n, r) => n[r], e)
}

function et(e, t, n) {
    if (typeof t == "string" && (t = t.split(".")), t.length === 1) e[t[0]] = n;
    else {
        if (t.length === 0) throw error;
        return e[t[0]] || (e[t[0]] = {}), et(e[t[0]], t.slice(1), n)
    }
}
var mn = {};

function L(e, t) {
    mn[e] = t
}

function tt(e, t) {
    return Object.entries(mn).forEach(([n, r]) => {
        let i = null;

        function a() {
            if (i) return i; {
                let [o, s] = On(t);
                return i = {
                    interceptor: bn,
                    ...o
                }, _t(t, s), i
            }
        }
        Object.defineProperty(e, `$${n}`, {
            get() {
                return r(t, a())
            },
            enumerable: !1
        })
    }), e
}

function Hr(e, t, n, ...r) {
    try {
        return n(...r)
    } catch (i) {
        de(i, e, t)
    }
}

function de(e, t, n = void 0) {
    e = Object.assign(e ? ? {
        message: "No error message given."
    }, {
        el: t,
        expression: n
    }), console.warn(`Alpine Expression Error: ${e.message}

${n?'Expression: "'+n+`"

`:""}`, t), setTimeout(() => {
        throw e
    }, 0)
}
var Ae = !0;

function yn(e) {
    let t = Ae;
    Ae = !1;
    let n = e();
    return Ae = t, n
}

function W(e, t, n = {}) {
    let r;
    return N(e, t)(i => r = i, n), r
}

function N(...e) {
    return xn(...e)
}
var xn = wn;

function Kr(e) {
    xn = e
}

function wn(e, t) {
    let n = {};
    tt(n, e);
    let r = [n, ...Z(e)],
        i = typeof t == "function" ? Ur(r, t) : Wr(r, t, e);
    return Hr.bind(null, e, t, i)
}

function Ur(e, t) {
    return (n = () => {}, {
        scope: r = {},
        params: i = []
    } = {}) => {
        let a = t.apply(ge([r, ...e]), i);
        Ie(n, a)
    }
}
var He = {};

function Jr(e, t) {
    if (He[e]) return He[e];
    let n = Object.getPrototypeOf(async function() {}).constructor,
        r = /^[\n\s]*if.*\(.*\)/.test(e.trim()) || /^(let|const)\s/.test(e.trim()) ? `(async()=>{ ${e} })()` : e,
        a = (() => {
            try {
                let o = new n(["__self", "scope"], `with (scope) { __self.result = ${r} }; __self.finished = true; return __self.result;`);
                return Object.defineProperty(o, "name", {
                    value: `[Alpine] ${e}`
                }), o
            } catch (o) {
                return de(o, t, e), Promise.resolve()
            }
        })();
    return He[e] = a, a
}

function Wr(e, t, n) {
    let r = Jr(t, n);
    return (i = () => {}, {
        scope: a = {},
        params: o = []
    } = {}) => {
        r.result = void 0, r.finished = !1;
        let s = ge([a, ...e]);
        if (typeof r == "function") {
            let l = r(r, s).catch(c => de(c, n, t));
            r.finished ? (Ie(i, r.result, s, o, n), r.result = void 0) : l.then(c => {
                Ie(i, c, s, o, n)
            }).catch(c => de(c, n, t)).finally(() => r.result = void 0)
        }
    }
}

function Ie(e, t, n, r, i) {
    if (Ae && typeof t == "function") {
        let a = t.apply(n, r);
        a instanceof Promise ? a.then(o => Ie(e, o, n, r)).catch(o => de(o, i, t)) : e(a)
    } else typeof t == "object" && t instanceof Promise ? t.then(a => e(a)) : e(t)
}
var St = "x-";

function re(e = "") {
    return St + e
}

function Gr(e) {
    St = e
}
var Ne = {};

function E(e, t) {
    return Ne[e] = t, {
        before(n) {
            if (!Ne[n]) {
                console.warn(String.raw `Cannot find directive \`${n}\`. \`${e}\` will use the default order of execution`);
                return
            }
            const r = U.indexOf(n);
            U.splice(r >= 0 ? r : U.indexOf("DEFAULT"), 0, e)
        }
    }
}

function Qr(e) {
    return Object.keys(Ne).includes(e)
}

function Et(e, t, n) {
    if (t = Array.from(t), e._x_virtualDirectives) {
        let a = Object.entries(e._x_virtualDirectives).map(([s, l]) => ({
                name: s,
                value: l
            })),
            o = Sn(a);
        a = a.map(s => o.find(l => l.name === s.name) ? {
            name: `x-bind:${s.name}`,
            value: `"${s.value}"`
        } : s), t = t.concat(a)
    }
    let r = {};
    return t.map(Pn((a, o) => r[a] = o)).filter(In).map(Zr(r, n)).sort(ei).map(a => Xr(e, a))
}

function Sn(e) {
    return Array.from(e).map(Pn()).filter(t => !In(t))
}
var nt = !1,
    ce = new Map,
    En = Symbol();

function Yr(e) {
    nt = !0;
    let t = Symbol();
    En = t, ce.set(t, []);
    let n = () => {
            for (; ce.get(t).length;) ce.get(t).shift()();
            ce.delete(t)
        },
        r = () => {
            nt = !1, n()
        };
    e(n), r()
}

function On(e) {
    let t = [],
        n = s => t.push(s),
        [r, i] = Lr(e);
    return t.push(i), [{
        Alpine: _e,
        effect: r,
        cleanup: n,
        evaluateLater: N.bind(N, e),
        evaluate: W.bind(W, e)
    }, () => t.forEach(s => s())]
}

function Xr(e, t) {
    let n = () => {},
        r = Ne[t.type] || n,
        [i, a] = On(e);
    pn(e, t.original, a);
    let o = () => {
        e._x_ignore || e._x_ignoreSelf || (r.inline && r.inline(e, t, i), r = r.bind(r, e, t, i), nt ? ce.get(En).push(r) : r())
    };
    return o.runCleanups = a, o
}
var An = (e, t) => ({
        name: n,
        value: r
    }) => (n.startsWith(e) && (n = n.replace(e, t)), {
        name: n,
        value: r
    }),
    Cn = e => e;

function Pn(e = () => {}) {
    return ({
        name: t,
        value: n
    }) => {
        let {
            name: r,
            value: i
        } = Tn.reduce((a, o) => o(a), {
            name: t,
            value: n
        });
        return r !== t && e(r, t), {
            name: r,
            value: i
        }
    }
}
var Tn = [];

function Ot(e) {
    Tn.push(e)
}

function In({
    name: e
}) {
    return Nn().test(e)
}
var Nn = () => new RegExp(`^${St}([^:^.]+)\\b`);

function Zr(e, t) {
    return ({
        name: n,
        value: r
    }) => {
        let i = n.match(Nn()),
            a = n.match(/:([a-zA-Z0-9\-_:]+)/),
            o = n.match(/\.[^.\]]+(?=[^\]]*$)/g) || [],
            s = t || e[n] || n;
        return {
            type: i ? i[1] : null,
            value: a ? a[1] : null,
            modifiers: o.map(l => l.replace(".", "")),
            expression: r,
            original: s
        }
    }
}
var rt = "DEFAULT",
    U = ["ignore", "ref", "data", "id", "anchor", "bind", "init", "for", "model", "modelable", "transition", "show", "if", rt, "teleport"];

function ei(e, t) {
    let n = U.indexOf(e.type) === -1 ? rt : e.type,
        r = U.indexOf(t.type) === -1 ? rt : t.type;
    return U.indexOf(n) - U.indexOf(r)
}

function ue(e, t, n = {}) {
    e.dispatchEvent(new CustomEvent(t, {
        detail: n,
        bubbles: !0,
        composed: !0,
        cancelable: !0
    }))
}

function q(e, t) {
    if (typeof ShadowRoot == "function" && e instanceof ShadowRoot) {
        Array.from(e.children).forEach(i => q(i, t));
        return
    }
    let n = !1;
    if (t(e, () => n = !0), n) return;
    let r = e.firstElementChild;
    for (; r;) q(r, t), r = r.nextElementSibling
}

function F(e, ...t) {
    console.warn(`Alpine Warning: ${e}`, ...t)
}
var kt = !1;

function ti() {
    kt && F("Alpine has already been initialized on this page. Calling Alpine.start() more than once can cause problems."), kt = !0, document.body || F("Unable to initialize. Trying to load Alpine before `<body>` is available. Did you forget to add `defer` in Alpine's `<script>` tag?"), ue(document, "alpine:init"), ue(document, "alpine:initializing"), yt(), Rr(t => k(t, q)), _t(t => kn(t)), dn((t, n) => {
        Et(t, n).forEach(r => r())
    });
    let e = t => !Le(t.parentElement, !0);
    Array.from(document.querySelectorAll(Mn().join(","))).filter(e).forEach(t => {
        k(t)
    }), ue(document, "alpine:initialized"), setTimeout(() => {
        ii()
    })
}
var At = [],
    Dn = [];

function Fn() {
    return At.map(e => e())
}

function Mn() {
    return At.concat(Dn).map(e => e())
}

function Ln(e) {
    At.push(e)
}

function Rn(e) {
    Dn.push(e)
}

function Le(e, t = !1) {
    return ve(e, n => {
        if ((t ? Mn() : Fn()).some(i => n.matches(i))) return !0
    })
}

function ve(e, t) {
    if (e) {
        if (t(e)) return e;
        if (e._x_teleportBack && (e = e._x_teleportBack), !!e.parentElement) return ve(e.parentElement, t)
    }
}

function ni(e) {
    return Fn().some(t => e.matches(t))
}
var $n = [];

function ri(e) {
    $n.push(e)
}

function k(e, t = q, n = () => {}) {
    Yr(() => {
        t(e, (r, i) => {
            n(r, i), $n.forEach(a => a(r, i)), Et(r, r.attributes).forEach(a => a()), r._x_ignore && i()
        })
    })
}

function kn(e, t = q) {
    t(e, n => {
        hn(n), $r(n)
    })
}

function ii() {
    [
        ["ui", "dialog", ["[x-dialog], [x-popover]"]],
        ["anchor", "anchor", ["[x-anchor]"]],
        ["sort", "sort", ["[x-sort]"]]
    ].forEach(([t, n, r]) => {
        Qr(n) || r.some(i => {
            if (document.querySelector(i)) return F(`found "${i}", but missing ${t} plugin`), !0
        })
    })
}
var it = [],
    Ct = !1;

function Pt(e = () => {}) {
    return queueMicrotask(() => {
        Ct || setTimeout(() => {
            at()
        })
    }), new Promise(t => {
        it.push(() => {
            e(), t()
        })
    })
}

function at() {
    for (Ct = !1; it.length;) it.shift()()
}

function ai() {
    Ct = !0
}

function Tt(e, t) {
    return Array.isArray(t) ? jt(e, t.join(" ")) : typeof t == "object" && t !== null ? oi(e, t) : typeof t == "function" ? Tt(e, t()) : jt(e, t)
}

function jt(e, t) {
    let n = i => i.split(" ").filter(a => !e.classList.contains(a)).filter(Boolean),
        r = i => (e.classList.add(...i), () => {
            e.classList.remove(...i)
        });
    return t = t === !0 ? t = "" : t || "", r(n(t))
}

function oi(e, t) {
    let n = s => s.split(" ").filter(Boolean),
        r = Object.entries(t).flatMap(([s, l]) => l ? n(s) : !1).filter(Boolean),
        i = Object.entries(t).flatMap(([s, l]) => l ? !1 : n(s)).filter(Boolean),
        a = [],
        o = [];
    return i.forEach(s => {
        e.classList.contains(s) && (e.classList.remove(s), o.push(s))
    }), r.forEach(s => {
        e.classList.contains(s) || (e.classList.add(s), a.push(s))
    }), () => {
        o.forEach(s => e.classList.add(s)), a.forEach(s => e.classList.remove(s))
    }
}

function Re(e, t) {
    return typeof t == "object" && t !== null ? si(e, t) : li(e, t)
}

function si(e, t) {
    let n = {};
    return Object.entries(t).forEach(([r, i]) => {
        n[r] = e.style[r], r.startsWith("--") || (r = ci(r)), e.style.setProperty(r, i)
    }), setTimeout(() => {
        e.style.length === 0 && e.removeAttribute("style")
    }), () => {
        Re(e, n)
    }
}

function li(e, t) {
    let n = e.getAttribute("style", t);
    return e.setAttribute("style", t), () => {
        e.setAttribute("style", n || "")
    }
}

function ci(e) {
    return e.replace(/([a-z])([A-Z])/g, "$1-$2").toLowerCase()
}

function ot(e, t = () => {}) {
    let n = !1;
    return function() {
        n ? t.apply(this, arguments) : (n = !0, e.apply(this, arguments))
    }
}
E("transition", (e, {
    value: t,
    modifiers: n,
    expression: r
}, {
    evaluate: i
}) => {
    typeof r == "function" && (r = i(r)), r !== !1 && (!r || typeof r == "boolean" ? fi(e, n, t) : ui(e, r, t))
});

function ui(e, t, n) {
    jn(e, Tt, ""), {
        enter: i => {
            e._x_transition.enter.during = i
        },
        "enter-start": i => {
            e._x_transition.enter.start = i
        },
        "enter-end": i => {
            e._x_transition.enter.end = i
        },
        leave: i => {
            e._x_transition.leave.during = i
        },
        "leave-start": i => {
            e._x_transition.leave.start = i
        },
        "leave-end": i => {
            e._x_transition.leave.end = i
        }
    }[n](t)
}

function fi(e, t, n) {
    jn(e, Re);
    let r = !t.includes("in") && !t.includes("out") && !n,
        i = r || t.includes("in") || ["enter"].includes(n),
        a = r || t.includes("out") || ["leave"].includes(n);
    t.includes("in") && !r && (t = t.filter((b, x) => x < t.indexOf("out"))), t.includes("out") && !r && (t = t.filter((b, x) => x > t.indexOf("out")));
    let o = !t.includes("opacity") && !t.includes("scale"),
        s = o || t.includes("opacity"),
        l = o || t.includes("scale"),
        c = s ? 0 : 1,
        u = l ? oe(t, "scale", 95) / 100 : 1,
        p = oe(t, "delay", 0) / 1e3,
        g = oe(t, "origin", "center"),
        _ = "opacity, transform",
        O = oe(t, "duration", 150) / 1e3,
        D = oe(t, "duration", 75) / 1e3,
        h = "cubic-bezier(0.4, 0.0, 0.2, 1)";
    i && (e._x_transition.enter.during = {
        transformOrigin: g,
        transitionDelay: `${p}s`,
        transitionProperty: _,
        transitionDuration: `${O}s`,
        transitionTimingFunction: h
    }, e._x_transition.enter.start = {
        opacity: c,
        transform: `scale(${u})`
    }, e._x_transition.enter.end = {
        opacity: 1,
        transform: "scale(1)"
    }), a && (e._x_transition.leave.during = {
        transformOrigin: g,
        transitionDelay: `${p}s`,
        transitionProperty: _,
        transitionDuration: `${D}s`,
        transitionTimingFunction: h
    }, e._x_transition.leave.start = {
        opacity: 1,
        transform: "scale(1)"
    }, e._x_transition.leave.end = {
        opacity: c,
        transform: `scale(${u})`
    })
}

function jn(e, t, n = {}) {
    e._x_transition || (e._x_transition = {
        enter: {
            during: n,
            start: n,
            end: n
        },
        leave: {
            during: n,
            start: n,
            end: n
        },
        in (r = () => {}, i = () => {}) {
            st(e, t, {
                during: this.enter.during,
                start: this.enter.start,
                end: this.enter.end
            }, r, i)
        },
        out(r = () => {}, i = () => {}) {
            st(e, t, {
                during: this.leave.during,
                start: this.leave.start,
                end: this.leave.end
            }, r, i)
        }
    })
}
window.Element.prototype._x_toggleAndCascadeWithTransitions = function(e, t, n, r) {
    const i = document.visibilityState === "visible" ? requestAnimationFrame : setTimeout;
    let a = () => i(n);
    if (t) {
        e._x_transition && (e._x_transition.enter || e._x_transition.leave) ? e._x_transition.enter && (Object.entries(e._x_transition.enter.during).length || Object.entries(e._x_transition.enter.start).length || Object.entries(e._x_transition.enter.end).length) ? e._x_transition.in(n) : a() : e._x_transition ? e._x_transition.in(n) : a();
        return
    }
    e._x_hidePromise = e._x_transition ? new Promise((o, s) => {
        e._x_transition.out(() => {}, () => o(r)), e._x_transitioning && e._x_transitioning.beforeCancel(() => s({
            isFromCancelledTransition: !0
        }))
    }) : Promise.resolve(r), queueMicrotask(() => {
        let o = Bn(e);
        o ? (o._x_hideChildren || (o._x_hideChildren = []), o._x_hideChildren.push(e)) : i(() => {
            let s = l => {
                let c = Promise.all([l._x_hidePromise, ...(l._x_hideChildren || []).map(s)]).then(([u]) => u == null ? void 0 : u());
                return delete l._x_hidePromise, delete l._x_hideChildren, c
            };
            s(e).catch(l => {
                if (!l.isFromCancelledTransition) throw l
            })
        })
    })
};

function Bn(e) {
    let t = e.parentNode;
    if (t) return t._x_hidePromise ? t : Bn(t)
}

function st(e, t, {
    during: n,
    start: r,
    end: i
} = {}, a = () => {}, o = () => {}) {
    if (e._x_transitioning && e._x_transitioning.cancel(), Object.keys(n).length === 0 && Object.keys(r).length === 0 && Object.keys(i).length === 0) {
        a(), o();
        return
    }
    let s, l, c;
    di(e, {
        start() {
            s = t(e, r)
        },
        during() {
            l = t(e, n)
        },
        before: a,
        end() {
            s(), c = t(e, i)
        },
        after: o,
        cleanup() {
            l(), c()
        }
    })
}

function di(e, t) {
    let n, r, i, a = ot(() => {
        P(() => {
            n = !0, r || t.before(), i || (t.end(), at()), t.after(), e.isConnected && t.cleanup(), delete e._x_transitioning
        })
    });
    e._x_transitioning = {
        beforeCancels: [],
        beforeCancel(o) {
            this.beforeCancels.push(o)
        },
        cancel: ot(function() {
            for (; this.beforeCancels.length;) this.beforeCancels.shift()();
            a()
        }),
        finish: a
    }, P(() => {
        t.start(), t.during()
    }), ai(), requestAnimationFrame(() => {
        if (n) return;
        let o = Number(getComputedStyle(e).transitionDuration.replace(/,.*/, "").replace("s", "")) * 1e3,
            s = Number(getComputedStyle(e).transitionDelay.replace(/,.*/, "").replace("s", "")) * 1e3;
        o === 0 && (o = Number(getComputedStyle(e).animationDuration.replace("s", "")) * 1e3), P(() => {
            t.before()
        }), r = !0, requestAnimationFrame(() => {
            n || (P(() => {
                t.end()
            }), at(), setTimeout(e._x_transitioning.finish, o + s), i = !0)
        })
    })
}

function oe(e, t, n) {
    if (e.indexOf(t) === -1) return n;
    const r = e[e.indexOf(t) + 1];
    if (!r || t === "scale" && isNaN(r)) return n;
    if (t === "duration" || t === "delay") {
        let i = r.match(/([0-9]+)ms/);
        if (i) return i[1]
    }
    return t === "origin" && ["top", "right", "left", "center", "bottom"].includes(e[e.indexOf(t) + 2]) ? [r, e[e.indexOf(t) + 2]].join(" ") : r
}
var V = !1;

function H(e, t = () => {}) {
    return (...n) => V ? t(...n) : e(...n)
}

function pi(e) {
    return (...t) => V && e(...t)
}
var qn = [];

function $e(e) {
    qn.push(e)
}

function hi(e, t) {
    qn.forEach(n => n(e, t)), V = !0, Vn(() => {
        k(t, (n, r) => {
            r(n, () => {})
        })
    }), V = !1
}
var lt = !1;

function gi(e, t) {
    t._x_dataStack || (t._x_dataStack = e._x_dataStack), V = !0, lt = !0, Vn(() => {
        vi(t)
    }), V = !1, lt = !1
}

function vi(e) {
    let t = !1;
    k(e, (r, i) => {
        q(r, (a, o) => {
            if (t && ni(a)) return o();
            t = !0, i(a, o)
        })
    })
}

function Vn(e) {
    let t = X;
    $t((n, r) => {
        let i = t(n);
        return ne(i), () => {}
    }), e(), $t(t)
}

function zn(e, t, n, r = []) {
    switch (e._x_bindings || (e._x_bindings = te({})), e._x_bindings[t] = n, t = r.includes("camel") ? Ei(t) : t, t) {
        case "value":
            _i(e, n);
            break;
        case "style":
            mi(e, n);
            break;
        case "class":
            bi(e, n);
            break;
        case "selected":
        case "checked":
            yi(e, t, n);
            break;
        default:
            Hn(e, t, n);
            break
    }
}

function _i(e, t) {
    if (e.type === "radio") e.attributes.value === void 0 && (e.value = t), window.fromModel && (typeof t == "boolean" ? e.checked = Ce(e.value) === t : e.checked = Bt(e.value, t));
    else if (e.type === "checkbox") Number.isInteger(t) ? e.value = t : !Array.isArray(t) && typeof t != "boolean" && ![null, void 0].includes(t) ? e.value = String(t) : Array.isArray(t) ? e.checked = t.some(n => Bt(n, e.value)) : e.checked = !!t;
    else if (e.tagName === "SELECT") Si(e, t);
    else {
        if (e.value === t) return;
        e.value = t === void 0 ? "" : t
    }
}

function bi(e, t) {
    e._x_undoAddedClasses && e._x_undoAddedClasses(), e._x_undoAddedClasses = Tt(e, t)
}

function mi(e, t) {
    e._x_undoAddedStyles && e._x_undoAddedStyles(), e._x_undoAddedStyles = Re(e, t)
}

function yi(e, t, n) {
    Hn(e, t, n), wi(e, t, n)
}

function Hn(e, t, n) {
    [null, void 0, !1].includes(n) && Oi(t) ? e.removeAttribute(t) : (Kn(t) && (n = t), xi(e, t, n))
}

function xi(e, t, n) {
    e.getAttribute(t) != n && e.setAttribute(t, n)
}

function wi(e, t, n) {
    e[t] !== n && (e[t] = n)
}

function Si(e, t) {
    const n = [].concat(t).map(r => r + "");
    Array.from(e.options).forEach(r => {
        r.selected = n.includes(r.value)
    })
}

function Ei(e) {
    return e.toLowerCase().replace(/-(\w)/g, (t, n) => n.toUpperCase())
}

function Bt(e, t) {
    return e == t
}

function Ce(e) {
    return [1, "1", "true", "on", "yes", !0].includes(e) ? !0 : [0, "0", "false", "off", "no", !1].includes(e) ? !1 : e ? !!e : null
}

function Kn(e) {
    return ["disabled", "checked", "required", "readonly", "open", "selected", "autofocus", "itemscope", "multiple", "novalidate", "allowfullscreen", "allowpaymentrequest", "formnovalidate", "autoplay", "controls", "loop", "muted", "playsinline", "default", "ismap", "reversed", "async", "defer", "nomodule"].includes(e)
}

function Oi(e) {
    return !["aria-pressed", "aria-checked", "aria-expanded", "aria-selected"].includes(e)
}

function Ai(e, t, n) {
    return e._x_bindings && e._x_bindings[t] !== void 0 ? e._x_bindings[t] : Un(e, t, n)
}

function Ci(e, t, n, r = !0) {
    if (e._x_bindings && e._x_bindings[t] !== void 0) return e._x_bindings[t];
    if (e._x_inlineBindings && e._x_inlineBindings[t] !== void 0) {
        let i = e._x_inlineBindings[t];
        return i.extract = r, yn(() => W(e, i.expression))
    }
    return Un(e, t, n)
}

function Un(e, t, n) {
    let r = e.getAttribute(t);
    return r === null ? typeof n == "function" ? n() : n : r === "" ? !0 : Kn(t) ? !![t, "true"].includes(r) : r
}

function Jn(e, t) {
    var n;
    return function() {
        var r = this,
            i = arguments,
            a = function() {
                n = null, e.apply(r, i)
            };
        clearTimeout(n), n = setTimeout(a, t)
    }
}

function Wn(e, t) {
    let n;
    return function() {
        let r = this,
            i = arguments;
        n || (e.apply(r, i), n = !0, setTimeout(() => n = !1, t))
    }
}

function Gn({
    get: e,
    set: t
}, {
    get: n,
    set: r
}) {
    let i = !0,
        a, o = X(() => {
            let s = e(),
                l = n();
            if (i) r(Ke(s)), i = !1;
            else {
                let c = JSON.stringify(s),
                    u = JSON.stringify(l);
                c !== a ? r(Ke(s)) : c !== u && t(Ke(l))
            }
            a = JSON.stringify(e()), JSON.stringify(n())
        });
    return () => {
        ne(o)
    }
}

function Ke(e) {
    return typeof e == "object" ? JSON.parse(JSON.stringify(e)) : e
}

function Pi(e) {
    (Array.isArray(e) ? e : [e]).forEach(n => n(_e))
}
var K = {},
    qt = !1;

function Ti(e, t) {
    if (qt || (K = te(K), qt = !0), t === void 0) return K[e];
    K[e] = t, typeof t == "object" && t !== null && t.hasOwnProperty("init") && typeof t.init == "function" && K[e].init(), _n(K[e])
}

function Ii() {
    return K
}
var Qn = {};

function Ni(e, t) {
    let n = typeof t != "function" ? () => t : t;
    return e instanceof Element ? Yn(e, n()) : (Qn[e] = n, () => {})
}

function Di(e) {
    return Object.entries(Qn).forEach(([t, n]) => {
        Object.defineProperty(e, t, {
            get() {
                return (...r) => n(...r)
            }
        })
    }), e
}

function Yn(e, t, n) {
    let r = [];
    for (; r.length;) r.pop()();
    let i = Object.entries(t).map(([o, s]) => ({
            name: o,
            value: s
        })),
        a = Sn(i);
    return i = i.map(o => a.find(s => s.name === o.name) ? {
        name: `x-bind:${o.name}`,
        value: `"${o.value}"`
    } : o), Et(e, i, n).map(o => {
        r.push(o.runCleanups), o()
    }), () => {
        for (; r.length;) r.pop()()
    }
}
var Xn = {};

function Fi(e, t) {
    Xn[e] = t
}

function Mi(e, t) {
    return Object.entries(Xn).forEach(([n, r]) => {
        Object.defineProperty(e, n, {
            get() {
                return (...i) => r.bind(t)(...i)
            },
            enumerable: !1
        })
    }), e
}
var Li = {
        get reactive() {
            return te
        },
        get release() {
            return ne
        },
        get effect() {
            return X
        },
        get raw() {
            return sn
        },
        version: "3.14.1",
        flushAndStopDeferringMutations: Br,
        dontAutoEvaluateFunctions: yn,
        disableEffectScheduling: Fr,
        startObservingMutations: yt,
        stopObservingMutations: gn,
        setReactivityEngine: Mr,
        onAttributeRemoved: pn,
        onAttributesAdded: dn,
        closestDataStack: Z,
        skipDuringClone: H,
        onlyDuringClone: pi,
        addRootSelector: Ln,
        addInitSelector: Rn,
        interceptClone: $e,
        addScopeToNode: he,
        deferMutations: jr,
        mapAttributes: Ot,
        evaluateLater: N,
        interceptInit: ri,
        setEvaluator: Kr,
        mergeProxies: ge,
        extractProp: Ci,
        findClosest: ve,
        onElRemoved: _t,
        closestRoot: Le,
        destroyTree: kn,
        interceptor: bn,
        transition: st,
        setStyles: Re,
        mutateDom: P,
        directive: E,
        entangle: Gn,
        throttle: Wn,
        debounce: Jn,
        evaluate: W,
        initTree: k,
        nextTick: Pt,
        prefixed: re,
        prefix: Gr,
        plugin: Pi,
        magic: L,
        store: Ti,
        start: ti,
        clone: gi,
        cloneNode: hi,
        bound: Ai,
        $data: vn,
        watch: ln,
        walk: q,
        data: Fi,
        bind: Ni
    },
    _e = Li;

function Ri(e, t) {
    const n = Object.create(null),
        r = e.split(",");
    for (let i = 0; i < r.length; i++) n[r[i]] = !0;
    return t ? i => !!n[i.toLowerCase()] : i => !!n[i]
}
var $i = Object.freeze({}),
    ki = Object.prototype.hasOwnProperty,
    ke = (e, t) => ki.call(e, t),
    G = Array.isArray,
    fe = e => Zn(e) === "[object Map]",
    ji = e => typeof e == "string",
    It = e => typeof e == "symbol",
    je = e => e !== null && typeof e == "object",
    Bi = Object.prototype.toString,
    Zn = e => Bi.call(e),
    er = e => Zn(e).slice(8, -1),
    Nt = e => ji(e) && e !== "NaN" && e[0] !== "-" && "" + parseInt(e, 10) === e,
    qi = e => {
        const t = Object.create(null);
        return n => t[n] || (t[n] = e(n))
    },
    Vi = qi(e => e.charAt(0).toUpperCase() + e.slice(1)),
    tr = (e, t) => e !== t && (e === e || t === t),
    ct = new WeakMap,
    se = [],
    R, Q = Symbol("iterate"),
    ut = Symbol("Map key iterate");

function zi(e) {
    return e && e._isEffect === !0
}

function Hi(e, t = $i) {
    zi(e) && (e = e.raw);
    const n = Ji(e, t);
    return t.lazy || n(), n
}

function Ki(e) {
    e.active && (nr(e), e.options.onStop && e.options.onStop(), e.active = !1)
}
var Ui = 0;

function Ji(e, t) {
    const n = function() {
        if (!n.active) return e();
        if (!se.includes(n)) {
            nr(n);
            try {
                return Gi(), se.push(n), R = n, e()
            } finally {
                se.pop(), rr(), R = se[se.length - 1]
            }
        }
    };
    return n.id = Ui++, n.allowRecurse = !!t.allowRecurse, n._isEffect = !0, n.active = !0, n.raw = e, n.deps = [], n.options = t, n
}

function nr(e) {
    const {
        deps: t
    } = e;
    if (t.length) {
        for (let n = 0; n < t.length; n++) t[n].delete(e);
        t.length = 0
    }
}
var ee = !0,
    Dt = [];

function Wi() {
    Dt.push(ee), ee = !1
}

function Gi() {
    Dt.push(ee), ee = !0
}

function rr() {
    const e = Dt.pop();
    ee = e === void 0 ? !0 : e
}

function M(e, t, n) {
    if (!ee || R === void 0) return;
    let r = ct.get(e);
    r || ct.set(e, r = new Map);
    let i = r.get(n);
    i || r.set(n, i = new Set), i.has(R) || (i.add(R), R.deps.push(i), R.options.onTrack && R.options.onTrack({
        effect: R,
        target: e,
        type: t,
        key: n
    }))
}

function z(e, t, n, r, i, a) {
    const o = ct.get(e);
    if (!o) return;
    const s = new Set,
        l = u => {
            u && u.forEach(p => {
                (p !== R || p.allowRecurse) && s.add(p)
            })
        };
    if (t === "clear") o.forEach(l);
    else if (n === "length" && G(e)) o.forEach((u, p) => {
        (p === "length" || p >= r) && l(u)
    });
    else switch (n !== void 0 && l(o.get(n)), t) {
        case "add":
            G(e) ? Nt(n) && l(o.get("length")) : (l(o.get(Q)), fe(e) && l(o.get(ut)));
            break;
        case "delete":
            G(e) || (l(o.get(Q)), fe(e) && l(o.get(ut)));
            break;
        case "set":
            fe(e) && l(o.get(Q));
            break
    }
    const c = u => {
        u.options.onTrigger && u.options.onTrigger({
            effect: u,
            target: e,
            key: n,
            type: t,
            newValue: r,
            oldValue: i,
            oldTarget: a
        }), u.options.scheduler ? u.options.scheduler(u) : u()
    };
    s.forEach(c)
}
var Qi = Ri("__proto__,__v_isRef,__isVue"),
    ir = new Set(Object.getOwnPropertyNames(Symbol).map(e => Symbol[e]).filter(It)),
    Yi = ar(),
    Xi = ar(!0),
    Vt = Zi();

function Zi() {
    const e = {};
    return ["includes", "indexOf", "lastIndexOf"].forEach(t => {
        e[t] = function(...n) {
            const r = y(this);
            for (let a = 0, o = this.length; a < o; a++) M(r, "get", a + "");
            const i = r[t](...n);
            return i === -1 || i === !1 ? r[t](...n.map(y)) : i
        }
    }), ["push", "pop", "shift", "unshift", "splice"].forEach(t => {
        e[t] = function(...n) {
            Wi();
            const r = y(this)[t].apply(this, n);
            return rr(), r
        }
    }), e
}

function ar(e = !1, t = !1) {
    return function(r, i, a) {
        if (i === "__v_isReactive") return !e;
        if (i === "__v_isReadonly") return e;
        if (i === "__v_raw" && a === (e ? t ? ga : cr : t ? ha : lr).get(r)) return r;
        const o = G(r);
        if (!e && o && ke(Vt, i)) return Reflect.get(Vt, i, a);
        const s = Reflect.get(r, i, a);
        return (It(i) ? ir.has(i) : Qi(i)) || (e || M(r, "get", i), t) ? s : ft(s) ? !o || !Nt(i) ? s.value : s : je(s) ? e ? ur(s) : Rt(s) : s
    }
}
var ea = ta();

function ta(e = !1) {
    return function(n, r, i, a) {
        let o = n[r];
        if (!e && (i = y(i), o = y(o), !G(n) && ft(o) && !ft(i))) return o.value = i, !0;
        const s = G(n) && Nt(r) ? Number(r) < n.length : ke(n, r),
            l = Reflect.set(n, r, i, a);
        return n === y(a) && (s ? tr(i, o) && z(n, "set", r, i, o) : z(n, "add", r, i)), l
    }
}

function na(e, t) {
    const n = ke(e, t),
        r = e[t],
        i = Reflect.deleteProperty(e, t);
    return i && n && z(e, "delete", t, void 0, r), i
}

function ra(e, t) {
    const n = Reflect.has(e, t);
    return (!It(t) || !ir.has(t)) && M(e, "has", t), n
}

function ia(e) {
    return M(e, "iterate", G(e) ? "length" : Q), Reflect.ownKeys(e)
}
var aa = {
        get: Yi,
        set: ea,
        deleteProperty: na,
        has: ra,
        ownKeys: ia
    },
    oa = {
        get: Xi,
        set(e, t) {
            return console.warn(`Set operation on key "${String(t)}" failed: target is readonly.`, e), !0
        },
        deleteProperty(e, t) {
            return console.warn(`Delete operation on key "${String(t)}" failed: target is readonly.`, e), !0
        }
    },
    Ft = e => je(e) ? Rt(e) : e,
    Mt = e => je(e) ? ur(e) : e,
    Lt = e => e,
    Be = e => Reflect.getPrototypeOf(e);

function be(e, t, n = !1, r = !1) {
    e = e.__v_raw;
    const i = y(e),
        a = y(t);
    t !== a && !n && M(i, "get", t), !n && M(i, "get", a);
    const {
        has: o
    } = Be(i), s = r ? Lt : n ? Mt : Ft;
    if (o.call(i, t)) return s(e.get(t));
    if (o.call(i, a)) return s(e.get(a));
    e !== i && e.get(t)
}

function me(e, t = !1) {
    const n = this.__v_raw,
        r = y(n),
        i = y(e);
    return e !== i && !t && M(r, "has", e), !t && M(r, "has", i), e === i ? n.has(e) : n.has(e) || n.has(i)
}

function ye(e, t = !1) {
    return e = e.__v_raw, !t && M(y(e), "iterate", Q), Reflect.get(e, "size", e)
}

function zt(e) {
    e = y(e);
    const t = y(this);
    return Be(t).has.call(t, e) || (t.add(e), z(t, "add", e, e)), this
}

function Ht(e, t) {
    t = y(t);
    const n = y(this),
        {
            has: r,
            get: i
        } = Be(n);
    let a = r.call(n, e);
    a ? sr(n, r, e) : (e = y(e), a = r.call(n, e));
    const o = i.call(n, e);
    return n.set(e, t), a ? tr(t, o) && z(n, "set", e, t, o) : z(n, "add", e, t), this
}

function Kt(e) {
    const t = y(this),
        {
            has: n,
            get: r
        } = Be(t);
    let i = n.call(t, e);
    i ? sr(t, n, e) : (e = y(e), i = n.call(t, e));
    const a = r ? r.call(t, e) : void 0,
        o = t.delete(e);
    return i && z(t, "delete", e, void 0, a), o
}

function Ut() {
    const e = y(this),
        t = e.size !== 0,
        n = fe(e) ? new Map(e) : new Set(e),
        r = e.clear();
    return t && z(e, "clear", void 0, void 0, n), r
}

function xe(e, t) {
    return function(r, i) {
        const a = this,
            o = a.__v_raw,
            s = y(o),
            l = t ? Lt : e ? Mt : Ft;
        return !e && M(s, "iterate", Q), o.forEach((c, u) => r.call(i, l(c), l(u), a))
    }
}

function we(e, t, n) {
    return function(...r) {
        const i = this.__v_raw,
            a = y(i),
            o = fe(a),
            s = e === "entries" || e === Symbol.iterator && o,
            l = e === "keys" && o,
            c = i[e](...r),
            u = n ? Lt : t ? Mt : Ft;
        return !t && M(a, "iterate", l ? ut : Q), {
            next() {
                const {
                    value: p,
                    done: g
                } = c.next();
                return g ? {
                    value: p,
                    done: g
                } : {
                    value: s ? [u(p[0]), u(p[1])] : u(p),
                    done: g
                }
            },
            [Symbol.iterator]() {
                return this
            }
        }
    }
}

function B(e) {
    return function(...t) {
        {
            const n = t[0] ? `on key "${t[0]}" ` : "";
            console.warn(`${Vi(e)} operation ${n}failed: target is readonly.`, y(this))
        }
        return e === "delete" ? !1 : this
    }
}

function sa() {
    const e = {
            get(a) {
                return be(this, a)
            },
            get size() {
                return ye(this)
            },
            has: me,
            add: zt,
            set: Ht,
            delete: Kt,
            clear: Ut,
            forEach: xe(!1, !1)
        },
        t = {
            get(a) {
                return be(this, a, !1, !0)
            },
            get size() {
                return ye(this)
            },
            has: me,
            add: zt,
            set: Ht,
            delete: Kt,
            clear: Ut,
            forEach: xe(!1, !0)
        },
        n = {
            get(a) {
                return be(this, a, !0)
            },
            get size() {
                return ye(this, !0)
            },
            has(a) {
                return me.call(this, a, !0)
            },
            add: B("add"),
            set: B("set"),
            delete: B("delete"),
            clear: B("clear"),
            forEach: xe(!0, !1)
        },
        r = {
            get(a) {
                return be(this, a, !0, !0)
            },
            get size() {
                return ye(this, !0)
            },
            has(a) {
                return me.call(this, a, !0)
            },
            add: B("add"),
            set: B("set"),
            delete: B("delete"),
            clear: B("clear"),
            forEach: xe(!0, !0)
        };
    return ["keys", "values", "entries", Symbol.iterator].forEach(a => {
        e[a] = we(a, !1, !1), n[a] = we(a, !0, !1), t[a] = we(a, !1, !0), r[a] = we(a, !0, !0)
    }), [e, n, t, r]
}
var [la, ca, ua, fa] = sa();

function or(e, t) {
    const n = t ? e ? fa : ua : e ? ca : la;
    return (r, i, a) => i === "__v_isReactive" ? !e : i === "__v_isReadonly" ? e : i === "__v_raw" ? r : Reflect.get(ke(n, i) && i in r ? n : r, i, a)
}
var da = {
        get: or(!1, !1)
    },
    pa = {
        get: or(!0, !1)
    };

function sr(e, t, n) {
    const r = y(n);
    if (r !== n && t.call(e, r)) {
        const i = er(e);
        console.warn(`Reactive ${i} contains both the raw and reactive versions of the same object${i==="Map"?" as keys":""}, which can lead to inconsistencies. Avoid differentiating between the raw and reactive versions of an object and only use the reactive version if possible.`)
    }
}
var lr = new WeakMap,
    ha = new WeakMap,
    cr = new WeakMap,
    ga = new WeakMap;

function va(e) {
    switch (e) {
        case "Object":
        case "Array":
            return 1;
        case "Map":
        case "Set":
        case "WeakMap":
        case "WeakSet":
            return 2;
        default:
            return 0
    }
}

function _a(e) {
    return e.__v_skip || !Object.isExtensible(e) ? 0 : va(er(e))
}

function Rt(e) {
    return e && e.__v_isReadonly ? e : fr(e, !1, aa, da, lr)
}

function ur(e) {
    return fr(e, !0, oa, pa, cr)
}

function fr(e, t, n, r, i) {
    if (!je(e)) return console.warn(`value cannot be made reactive: ${String(e)}`), e;
    if (e.__v_raw && !(t && e.__v_isReactive)) return e;
    const a = i.get(e);
    if (a) return a;
    const o = _a(e);
    if (o === 0) return e;
    const s = new Proxy(e, o === 2 ? r : n);
    return i.set(e, s), s
}

function y(e) {
    return e && y(e.__v_raw) || e
}

function ft(e) {
    return !!(e && e.__v_isRef === !0)
}
L("nextTick", () => Pt);
L("dispatch", e => ue.bind(ue, e));
L("watch", (e, {
    evaluateLater: t,
    cleanup: n
}) => (r, i) => {
    let a = t(r),
        s = ln(() => {
            let l;
            return a(c => l = c), l
        }, i);
    n(s)
});
L("store", Ii);
L("data", e => vn(e));
L("root", e => Le(e));
L("refs", e => (e._x_refs_proxy || (e._x_refs_proxy = ge(ba(e))), e._x_refs_proxy));

function ba(e) {
    let t = [];
    return ve(e, n => {
        n._x_refs && t.push(n._x_refs)
    }), t
}
var Ue = {};

function dr(e) {
    return Ue[e] || (Ue[e] = 0), ++Ue[e]
}

function ma(e, t) {
    return ve(e, n => {
        if (n._x_ids && n._x_ids[t]) return !0
    })
}

function ya(e, t) {
    e._x_ids || (e._x_ids = {}), e._x_ids[t] || (e._x_ids[t] = dr(t))
}
L("id", (e, {
    cleanup: t
}) => (n, r = null) => {
    let i = `${n}${r?`-${r}`:""}`;
    return xa(e, i, t, () => {
        let a = ma(e, n),
            o = a ? a._x_ids[n] : dr(n);
        return r ? `${n}-${o}-${r}` : `${n}-${o}`
    })
});
$e((e, t) => {
    e._x_id && (t._x_id = e._x_id)
});

function xa(e, t, n, r) {
    if (e._x_id || (e._x_id = {}), e._x_id[t]) return e._x_id[t];
    let i = r();
    return e._x_id[t] = i, n(() => {
        delete e._x_id[t]
    }), i
}
L("el", e => e);
pr("Focus", "focus", "focus");
pr("Persist", "persist", "persist");

function pr(e, t, n) {
    L(t, r => F(`You can't use [$${t}] without first installing the "${e}" plugin here: https://alpinejs.dev/plugins/${n}`, r))
}
E("modelable", (e, {
    expression: t
}, {
    effect: n,
    evaluateLater: r,
    cleanup: i
}) => {
    let a = r(t),
        o = () => {
            let u;
            return a(p => u = p), u
        },
        s = r(`${t} = __placeholder`),
        l = u => s(() => {}, {
            scope: {
                __placeholder: u
            }
        }),
        c = o();
    l(c), queueMicrotask(() => {
        if (!e._x_model) return;
        e._x_removeModelListeners.default();
        let u = e._x_model.get,
            p = e._x_model.set,
            g = Gn({
                get() {
                    return u()
                },
                set(_) {
                    p(_)
                }
            }, {
                get() {
                    return o()
                },
                set(_) {
                    l(_)
                }
            });
        i(g)
    })
});
E("teleport", (e, {
    modifiers: t,
    expression: n
}, {
    cleanup: r
}) => {
    e.tagName.toLowerCase() !== "template" && F("x-teleport can only be used on a <template> tag", e);
    let i = Jt(n),
        a = e.content.cloneNode(!0).firstElementChild;
    e._x_teleport = a, a._x_teleportBack = e, e.setAttribute("data-teleport-template", !0), a.setAttribute("data-teleport-target", !0), e._x_forwardEvents && e._x_forwardEvents.forEach(s => {
        a.addEventListener(s, l => {
            l.stopPropagation(), e.dispatchEvent(new l.constructor(l.type, l))
        })
    }), he(a, {}, e);
    let o = (s, l, c) => {
        c.includes("prepend") ? l.parentNode.insertBefore(s, l) : c.includes("append") ? l.parentNode.insertBefore(s, l.nextSibling) : l.appendChild(s)
    };
    P(() => {
        o(a, i, t), H(() => {
            k(a), a._x_ignore = !0
        })()
    }), e._x_teleportPutBack = () => {
        let s = Jt(n);
        P(() => {
            o(e._x_teleport, s, t)
        })
    }, r(() => a.remove())
});
var wa = document.createElement("div");

function Jt(e) {
    let t = H(() => document.querySelector(e), () => wa)();
    return t || F(`Cannot find x-teleport element for selector: "${e}"`), t
}
var hr = () => {};
hr.inline = (e, {
    modifiers: t
}, {
    cleanup: n
}) => {
    t.includes("self") ? e._x_ignoreSelf = !0 : e._x_ignore = !0, n(() => {
        t.includes("self") ? delete e._x_ignoreSelf : delete e._x_ignore
    })
};
E("ignore", hr);
E("effect", H((e, {
    expression: t
}, {
    effect: n
}) => {
    n(N(e, t))
}));

function dt(e, t, n, r) {
    let i = e,
        a = l => r(l),
        o = {},
        s = (l, c) => u => c(l, u);
    if (n.includes("dot") && (t = Sa(t)), n.includes("camel") && (t = Ea(t)), n.includes("passive") && (o.passive = !0), n.includes("capture") && (o.capture = !0), n.includes("window") && (i = window), n.includes("document") && (i = document), n.includes("debounce")) {
        let l = n[n.indexOf("debounce") + 1] || "invalid-wait",
            c = De(l.split("ms")[0]) ? Number(l.split("ms")[0]) : 250;
        a = Jn(a, c)
    }
    if (n.includes("throttle")) {
        let l = n[n.indexOf("throttle") + 1] || "invalid-wait",
            c = De(l.split("ms")[0]) ? Number(l.split("ms")[0]) : 250;
        a = Wn(a, c)
    }
    return n.includes("prevent") && (a = s(a, (l, c) => {
        c.preventDefault(), l(c)
    })), n.includes("stop") && (a = s(a, (l, c) => {
        c.stopPropagation(), l(c)
    })), n.includes("once") && (a = s(a, (l, c) => {
        l(c), i.removeEventListener(t, a, o)
    })), (n.includes("away") || n.includes("outside")) && (i = document, a = s(a, (l, c) => {
        e.contains(c.target) || c.target.isConnected !== !1 && (e.offsetWidth < 1 && e.offsetHeight < 1 || e._x_isShown !== !1 && l(c))
    })), n.includes("self") && (a = s(a, (l, c) => {
        c.target === e && l(c)
    })), (Aa(t) || gr(t)) && (a = s(a, (l, c) => {
        Ca(c, n) || l(c)
    })), i.addEventListener(t, a, o), () => {
        i.removeEventListener(t, a, o)
    }
}

function Sa(e) {
    return e.replace(/-/g, ".")
}

function Ea(e) {
    return e.toLowerCase().replace(/-(\w)/g, (t, n) => n.toUpperCase())
}

function De(e) {
    return !Array.isArray(e) && !isNaN(e)
}

function Oa(e) {
    return [" ", "_"].includes(e) ? e : e.replace(/([a-z])([A-Z])/g, "$1-$2").replace(/[_\s]/, "-").toLowerCase()
}

function Aa(e) {
    return ["keydown", "keyup"].includes(e)
}

function gr(e) {
    return ["contextmenu", "click", "mouse"].some(t => e.includes(t))
}

function Ca(e, t) {
    let n = t.filter(a => !["window", "document", "prevent", "stop", "once", "capture", "self", "away", "outside", "passive"].includes(a));
    if (n.includes("debounce")) {
        let a = n.indexOf("debounce");
        n.splice(a, De((n[a + 1] || "invalid-wait").split("ms")[0]) ? 2 : 1)
    }
    if (n.includes("throttle")) {
        let a = n.indexOf("throttle");
        n.splice(a, De((n[a + 1] || "invalid-wait").split("ms")[0]) ? 2 : 1)
    }
    if (n.length === 0 || n.length === 1 && Wt(e.key).includes(n[0])) return !1;
    const i = ["ctrl", "shift", "alt", "meta", "cmd", "super"].filter(a => n.includes(a));
    return n = n.filter(a => !i.includes(a)), !(i.length > 0 && i.filter(o => ((o === "cmd" || o === "super") && (o = "meta"), e[`${o}Key`])).length === i.length && (gr(e.type) || Wt(e.key).includes(n[0])))
}

function Wt(e) {
    if (!e) return [];
    e = Oa(e);
    let t = {
        ctrl: "control",
        slash: "/",
        space: " ",
        spacebar: " ",
        cmd: "meta",
        esc: "escape",
        up: "arrow-up",
        down: "arrow-down",
        left: "arrow-left",
        right: "arrow-right",
        period: ".",
        comma: ",",
        equal: "=",
        minus: "-",
        underscore: "_"
    };
    return t[e] = e, Object.keys(t).map(n => {
        if (t[n] === e) return n
    }).filter(n => n)
}
E("model", (e, {
    modifiers: t,
    expression: n
}, {
    effect: r,
    cleanup: i
}) => {
    let a = e;
    t.includes("parent") && (a = e.parentNode);
    let o = N(a, n),
        s;
    typeof n == "string" ? s = N(a, `${n} = __placeholder`) : typeof n == "function" && typeof n() == "string" ? s = N(a, `${n()} = __placeholder`) : s = () => {};
    let l = () => {
            let g;
            return o(_ => g = _), Gt(g) ? g.get() : g
        },
        c = g => {
            let _;
            o(O => _ = O), Gt(_) ? _.set(g) : s(() => {}, {
                scope: {
                    __placeholder: g
                }
            })
        };
    typeof n == "string" && e.type === "radio" && P(() => {
        e.hasAttribute("name") || e.setAttribute("name", n)
    });
    var u = e.tagName.toLowerCase() === "select" || ["checkbox", "radio"].includes(e.type) || t.includes("lazy") ? "change" : "input";
    let p = V ? () => {} : dt(e, u, t, g => {
        c(Je(e, t, g, l()))
    });
    if (t.includes("fill") && ([void 0, null, ""].includes(l()) || e.type === "checkbox" && Array.isArray(l()) || e.tagName.toLowerCase() === "select" && e.multiple) && c(Je(e, t, {
            target: e
        }, l())), e._x_removeModelListeners || (e._x_removeModelListeners = {}), e._x_removeModelListeners.default = p, i(() => e._x_removeModelListeners.default()), e.form) {
        let g = dt(e.form, "reset", [], _ => {
            Pt(() => e._x_model && e._x_model.set(Je(e, t, {
                target: e
            }, l())))
        });
        i(() => g())
    }
    e._x_model = {
        get() {
            return l()
        },
        set(g) {
            c(g)
        }
    }, e._x_forceModelUpdate = g => {
        g === void 0 && typeof n == "string" && n.match(/\./) && (g = ""), window.fromModel = !0, P(() => zn(e, "value", g)), delete window.fromModel
    }, r(() => {
        let g = l();
        t.includes("unintrusive") && document.activeElement.isSameNode(e) || e._x_forceModelUpdate(g)
    })
});

function Je(e, t, n, r) {
    return P(() => {
        if (n instanceof CustomEvent && n.detail !== void 0) return n.detail !== null && n.detail !== void 0 ? n.detail : n.target.value;
        if (e.type === "checkbox")
            if (Array.isArray(r)) {
                let i = null;
                return t.includes("number") ? i = We(n.target.value) : t.includes("boolean") ? i = Ce(n.target.value) : i = n.target.value, n.target.checked ? r.includes(i) ? r : r.concat([i]) : r.filter(a => !Pa(a, i))
            } else return n.target.checked;
        else {
            if (e.tagName.toLowerCase() === "select" && e.multiple) return t.includes("number") ? Array.from(n.target.selectedOptions).map(i => {
                let a = i.value || i.text;
                return We(a)
            }) : t.includes("boolean") ? Array.from(n.target.selectedOptions).map(i => {
                let a = i.value || i.text;
                return Ce(a)
            }) : Array.from(n.target.selectedOptions).map(i => i.value || i.text); {
                let i;
                return e.type === "radio" ? n.target.checked ? i = n.target.value : i = r : i = n.target.value, t.includes("number") ? We(i) : t.includes("boolean") ? Ce(i) : t.includes("trim") ? i.trim() : i
            }
        }
    })
}

function We(e) {
    let t = e ? parseFloat(e) : null;
    return Ta(t) ? t : e
}

function Pa(e, t) {
    return e == t
}

function Ta(e) {
    return !Array.isArray(e) && !isNaN(e)
}

function Gt(e) {
    return e !== null && typeof e == "object" && typeof e.get == "function" && typeof e.set == "function"
}
E("cloak", e => queueMicrotask(() => P(() => e.removeAttribute(re("cloak")))));
Rn(() => `[${re("init")}]`);
E("init", H((e, {
    expression: t
}, {
    evaluate: n
}) => typeof t == "string" ? !!t.trim() && n(t, {}, !1) : n(t, {}, !1)));
E("text", (e, {
    expression: t
}, {
    effect: n,
    evaluateLater: r
}) => {
    let i = r(t);
    n(() => {
        i(a => {
            P(() => {
                e.textContent = a
            })
        })
    })
});
E("html", (e, {
    expression: t
}, {
    effect: n,
    evaluateLater: r
}) => {
    let i = r(t);
    n(() => {
        i(a => {
            P(() => {
                e.innerHTML = a, e._x_ignoreSelf = !0, k(e), delete e._x_ignoreSelf
            })
        })
    })
});
Ot(An(":", Cn(re("bind:"))));
var vr = (e, {
    value: t,
    modifiers: n,
    expression: r,
    original: i
}, {
    effect: a,
    cleanup: o
}) => {
    if (!t) {
        let l = {};
        Di(l), N(e, r)(u => {
            Yn(e, u, i)
        }, {
            scope: l
        });
        return
    }
    if (t === "key") return Ia(e, r);
    if (e._x_inlineBindings && e._x_inlineBindings[t] && e._x_inlineBindings[t].extract) return;
    let s = N(e, r);
    a(() => s(l => {
        l === void 0 && typeof r == "string" && r.match(/\./) && (l = ""), P(() => zn(e, t, l, n))
    })), o(() => {
        e._x_undoAddedClasses && e._x_undoAddedClasses(), e._x_undoAddedStyles && e._x_undoAddedStyles()
    })
};
vr.inline = (e, {
    value: t,
    modifiers: n,
    expression: r
}) => {
    t && (e._x_inlineBindings || (e._x_inlineBindings = {}), e._x_inlineBindings[t] = {
        expression: r,
        extract: !1
    })
};
E("bind", vr);

function Ia(e, t) {
    e._x_keyExpression = t
}
Ln(() => `[${re("data")}]`);
E("data", (e, {
    expression: t
}, {
    cleanup: n
}) => {
    if (Na(e)) return;
    t = t === "" ? "{}" : t;
    let r = {};
    tt(r, e);
    let i = {};
    Mi(i, r);
    let a = W(e, t, {
        scope: i
    });
    (a === void 0 || a === !0) && (a = {}), tt(a, e);
    let o = te(a);
    _n(o);
    let s = he(e, o);
    o.init && W(e, o.init), n(() => {
        o.destroy && W(e, o.destroy), s()
    })
});
$e((e, t) => {
    e._x_dataStack && (t._x_dataStack = e._x_dataStack, t.setAttribute("data-has-alpine-state", !0))
});

function Na(e) {
    return V ? lt ? !0 : e.hasAttribute("data-has-alpine-state") : !1
}
E("show", (e, {
    modifiers: t,
    expression: n
}, {
    effect: r
}) => {
    let i = N(e, n);
    e._x_doHide || (e._x_doHide = () => {
        P(() => {
            e.style.setProperty("display", "none", t.includes("important") ? "important" : void 0)
        })
    }), e._x_doShow || (e._x_doShow = () => {
        P(() => {
            e.style.length === 1 && e.style.display === "none" ? e.removeAttribute("style") : e.style.removeProperty("display")
        })
    });
    let a = () => {
            e._x_doHide(), e._x_isShown = !1
        },
        o = () => {
            e._x_doShow(), e._x_isShown = !0
        },
        s = () => setTimeout(o),
        l = ot(p => p ? o() : a(), p => {
            typeof e._x_toggleAndCascadeWithTransitions == "function" ? e._x_toggleAndCascadeWithTransitions(e, p, o, a) : p ? s() : a()
        }),
        c, u = !0;
    r(() => i(p => {
        !u && p === c || (t.includes("immediate") && (p ? s() : a()), l(p), c = p, u = !1)
    }))
});
E("for", (e, {
    expression: t
}, {
    effect: n,
    cleanup: r
}) => {
    let i = Fa(t),
        a = N(e, i.items),
        o = N(e, e._x_keyExpression || "index");
    e._x_prevKeys = [], e._x_lookup = {}, n(() => Da(e, i, a, o)), r(() => {
        Object.values(e._x_lookup).forEach(s => s.remove()), delete e._x_prevKeys, delete e._x_lookup
    })
});

function Da(e, t, n, r) {
    let i = o => typeof o == "object" && !Array.isArray(o),
        a = e;
    n(o => {
        Ma(o) && o >= 0 && (o = Array.from(Array(o).keys(), h => h + 1)), o === void 0 && (o = []);
        let s = e._x_lookup,
            l = e._x_prevKeys,
            c = [],
            u = [];
        if (i(o)) o = Object.entries(o).map(([h, b]) => {
            let x = Qt(t, b, h, o);
            r(A => {
                u.includes(A) && F("Duplicate key on x-for", e), u.push(A)
            }, {
                scope: {
                    index: h,
                    ...x
                }
            }), c.push(x)
        });
        else
            for (let h = 0; h < o.length; h++) {
                let b = Qt(t, o[h], h, o);
                r(x => {
                    u.includes(x) && F("Duplicate key on x-for", e), u.push(x)
                }, {
                    scope: {
                        index: h,
                        ...b
                    }
                }), c.push(b)
            }
        let p = [],
            g = [],
            _ = [],
            O = [];
        for (let h = 0; h < l.length; h++) {
            let b = l[h];
            u.indexOf(b) === -1 && _.push(b)
        }
        l = l.filter(h => !_.includes(h));
        let D = "template";
        for (let h = 0; h < u.length; h++) {
            let b = u[h],
                x = l.indexOf(b);
            if (x === -1) l.splice(h, 0, b), p.push([D, h]);
            else if (x !== h) {
                let A = l.splice(h, 1)[0],
                    T = l.splice(x - 1, 1)[0];
                l.splice(h, 0, T), l.splice(x, 0, A), g.push([A, T])
            } else O.push(b);
            D = b
        }
        for (let h = 0; h < _.length; h++) {
            let b = _[h];
            s[b]._x_effects && s[b]._x_effects.forEach(on), s[b].remove(), s[b] = null, delete s[b]
        }
        for (let h = 0; h < g.length; h++) {
            let [b, x] = g[h], A = s[b], T = s[x], m = document.createElement("div");
            P(() => {
                T || F('x-for ":key" is undefined or invalid', a, x, s), T.after(m), A.after(T), T._x_currentIfEl && T.after(T._x_currentIfEl), m.before(A), A._x_currentIfEl && A.after(A._x_currentIfEl), m.remove()
            }), T._x_refreshXForScope(c[u.indexOf(x)])
        }
        for (let h = 0; h < p.length; h++) {
            let [b, x] = p[h], A = b === "template" ? a : s[b];
            A._x_currentIfEl && (A = A._x_currentIfEl);
            let T = c[x],
                m = u[x],
                f = document.importNode(a.content, !0).firstElementChild,
                d = te(T);
            he(f, d, a), f._x_refreshXForScope = v => {
                Object.entries(v).forEach(([S, w]) => {
                    d[S] = w
                })
            }, P(() => {
                A.after(f), H(() => k(f))()
            }), typeof m == "object" && F("x-for key cannot be an object, it must be a string or an integer", a), s[m] = f
        }
        for (let h = 0; h < O.length; h++) s[O[h]]._x_refreshXForScope(c[u.indexOf(O[h])]);
        a._x_prevKeys = u
    })
}

function Fa(e) {
    let t = /,([^,\}\]]*)(?:,([^,\}\]]*))?$/,
        n = /^\s*\(|\)\s*$/g,
        r = /([\s\S]*?)\s+(?:in|of)\s+([\s\S]*)/,
        i = e.match(r);
    if (!i) return;
    let a = {};
    a.items = i[2].trim();
    let o = i[1].replace(n, "").trim(),
        s = o.match(t);
    return s ? (a.item = o.replace(t, "").trim(), a.index = s[1].trim(), s[2] && (a.collection = s[2].trim())) : a.item = o, a
}

function Qt(e, t, n, r) {
    let i = {};
    return /^\[.*\]$/.test(e.item) && Array.isArray(t) ? e.item.replace("[", "").replace("]", "").split(",").map(o => o.trim()).forEach((o, s) => {
        i[o] = t[s]
    }) : /^\{.*\}$/.test(e.item) && !Array.isArray(t) && typeof t == "object" ? e.item.replace("{", "").replace("}", "").split(",").map(o => o.trim()).forEach(o => {
        i[o] = t[o]
    }) : i[e.item] = t, e.index && (i[e.index] = n), e.collection && (i[e.collection] = r), i
}

function Ma(e) {
    return !Array.isArray(e) && !isNaN(e)
}

function _r() {}
_r.inline = (e, {
    expression: t
}, {
    cleanup: n
}) => {
    let r = Le(e);
    r._x_refs || (r._x_refs = {}), r._x_refs[t] = e, n(() => delete r._x_refs[t])
};
E("ref", _r);
E("if", (e, {
    expression: t
}, {
    effect: n,
    cleanup: r
}) => {
    e.tagName.toLowerCase() !== "template" && F("x-if can only be used on a <template> tag", e);
    let i = N(e, t),
        a = () => {
            if (e._x_currentIfEl) return e._x_currentIfEl;
            let s = e.content.cloneNode(!0).firstElementChild;
            return he(s, {}, e), P(() => {
                e.after(s), H(() => k(s))()
            }), e._x_currentIfEl = s, e._x_undoIf = () => {
                q(s, l => {
                    l._x_effects && l._x_effects.forEach(on)
                }), s.remove(), delete e._x_currentIfEl
            }, s
        },
        o = () => {
            e._x_undoIf && (e._x_undoIf(), delete e._x_undoIf)
        };
    n(() => i(s => {
        s ? a() : o()
    })), r(() => e._x_undoIf && e._x_undoIf())
});
E("id", (e, {
    expression: t
}, {
    evaluate: n
}) => {
    n(t).forEach(i => ya(e, i))
});
$e((e, t) => {
    e._x_ids && (t._x_ids = e._x_ids)
});
Ot(An("@", Cn(re("on:"))));
E("on", H((e, {
    value: t,
    modifiers: n,
    expression: r
}, {
    cleanup: i
}) => {
    let a = r ? N(e, r) : () => {};
    e.tagName.toLowerCase() === "template" && (e._x_forwardEvents || (e._x_forwardEvents = []), e._x_forwardEvents.includes(t) || e._x_forwardEvents.push(t));
    let o = dt(e, t, n, s => {
        a(() => {}, {
            scope: {
                $event: s
            },
            params: [s]
        })
    });
    i(() => o())
}));
qe("Collapse", "collapse", "collapse");
qe("Intersect", "intersect", "intersect");
qe("Focus", "trap", "focus");
qe("Mask", "mask", "mask");

function qe(e, t, n) {
    E(t, r => F(`You can't use [x-${t}] without first installing the "${e}" plugin here: https://alpinejs.dev/plugins/${n}`, r))
}
_e.setEvaluator(wn);
_e.setReactivityEngine({
    reactive: Rt,
    effect: Hi,
    release: Ki,
    raw: y
});
var La = _e,
    C = La;

function Ra(e) {
    e.directive("collapse", t), t.inline = (n, {
        modifiers: r
    }) => {
        r.includes("min") && (n._x_doShow = () => {}, n._x_doHide = () => {})
    };

    function t(n, {
        modifiers: r
    }) {
        let i = Yt(r, "duration", 250) / 1e3,
            a = Yt(r, "min", 0),
            o = !r.includes("min");
        n._x_isShown || (n.style.height = `${a}px`), !n._x_isShown && o && (n.hidden = !0), n._x_isShown || (n.style.overflow = "hidden");
        let s = (c, u) => {
                let p = e.setStyles(c, u);
                return u.height ? () => {} : p
            },
            l = {
                transitionProperty: "height",
                transitionDuration: `${i}s`,
                transitionTimingFunction: "cubic-bezier(0.4, 0.0, 0.2, 1)"
            };
        n._x_transition = { in (c = () => {}, u = () => {}) {
                o && (n.hidden = !1), o && (n.style.display = null);
                let p = n.getBoundingClientRect().height;
                n.style.height = "auto";
                let g = n.getBoundingClientRect().height;
                p === g && (p = a), e.transition(n, e.setStyles, {
                    during: l,
                    start: {
                        height: p + "px"
                    },
                    end: {
                        height: g + "px"
                    }
                }, () => n._x_isShown = !0, () => {
                    Math.abs(n.getBoundingClientRect().height - g) < 1 && (n.style.overflow = null)
                })
            },
            out(c = () => {}, u = () => {}) {
                let p = n.getBoundingClientRect().height;
                e.transition(n, s, {
                    during: l,
                    start: {
                        height: p + "px"
                    },
                    end: {
                        height: a + "px"
                    }
                }, () => n.style.overflow = "hidden", () => {
                    n._x_isShown = !1, n.style.height == `${a}px` && o && (n.style.display = "none", n.hidden = !0)
                })
            }
        }
    }
}

function Yt(e, t, n) {
    if (e.indexOf(t) === -1) return n;
    const r = e[e.indexOf(t) + 1];
    if (!r) return n;
    if (t === "duration") {
        let i = r.match(/([0-9]+)ms/);
        if (i) return i[1]
    }
    if (t === "min") {
        let i = r.match(/([0-9]+)px/);
        if (i) return i[1]
    }
    return r
}
var $a = Ra; /*! js-cookie v3.0.5 | MIT */
function Se(e) {
    for (var t = 1; t < arguments.length; t++) {
        var n = arguments[t];
        for (var r in n) e[r] = n[r]
    }
    return e
}
var ka = {
    read: function(e) {
        return e[0] === '"' && (e = e.slice(1, -1)), e.replace(/(%[\dA-F]{2})+/gi, decodeURIComponent)
    },
    write: function(e) {
        return encodeURIComponent(e).replace(/%(2[346BF]|3[AC-F]|40|5[BDE]|60|7[BCD])/g, decodeURIComponent)
    }
};

function pt(e, t) {
    function n(i, a, o) {
        if (!(typeof document > "u")) {
            o = Se({}, t, o), typeof o.expires == "number" && (o.expires = new Date(Date.now() + o.expires * 864e5)), o.expires && (o.expires = o.expires.toUTCString()), i = encodeURIComponent(i).replace(/%(2[346B]|5E|60|7C)/g, decodeURIComponent).replace(/[()]/g, escape);
            var s = "";
            for (var l in o) o[l] && (s += "; " + l, o[l] !== !0 && (s += "=" + o[l].split(";")[0]));
            return document.cookie = i + "=" + e.write(a, i) + s
        }
    }

    function r(i) {
        if (!(typeof document > "u" || arguments.length && !i)) {
            for (var a = document.cookie ? document.cookie.split("; ") : [], o = {}, s = 0; s < a.length; s++) {
                var l = a[s].split("="),
                    c = l.slice(1).join("=");
                try {
                    var u = decodeURIComponent(l[0]);
                    if (o[u] = e.read(c, u), i === u) break
                } catch {}
            }
            return i ? o[i] : o
        }
    }
    return Object.create({
        set: n,
        get: r,
        remove: function(i, a) {
            n(i, "", Se({}, a, {
                expires: -1
            }))
        },
        withAttributes: function(i) {
            return pt(this.converter, Se({}, this.attributes, i))
        },
        withConverter: function(i) {
            return pt(Se({}, this.converter, i), this.attributes)
        }
    }, {
        attributes: {
            value: Object.freeze(t)
        },
        converter: {
            value: Object.freeze(e)
        }
    })
}
var ht = pt(ka, {
    path: "/"
});
const pe = e => {
        let t = Number(e / 100);
        return t % 1 === 0 ? `$${t}` : `$${t.toFixed(2)}`
    },
    ja = () => ({
        variants: [],
        variantMetafields: [],
        options: [],
        selectedOptions: [],
        imageThumbnailIndex: 0,
        qty: 1,
        hover: !1,
        get currentOptions() {
            return this.selectedOptions
        },
        get currentVariantIndex() {
            var t;
            return (t = this.variants) == null ? void 0 : t.findIndex(({
                options: n
            }) => this.selectedOptions.every(r => n.includes(r)))
        },
        get currentVariant() {
            var t;
            return (t = this.variants) == null ? void 0 : t.find(({
                options: n
            }) => this.selectedOptions.every(r => n.includes(r)))
        },
        get mainImage() {
            return this.currentVariant ? this.currentVariant.featured_image.src : null
        },
        get compareAtPrice() {
            var e, t;
            return (e = this.currentVariant) != null && e.compare_at_price ? pe((t = this.currentVariant) == null ? void 0 : t.compare_at_price) : null
        },
        get currentPrice() {
            var e;
            return pe((e = this.currentVariant) == null ? void 0 : e.price)
        },
        get currentQty() {
            return this.qty
        },
        init() {
            var r;
            let e = this.$root.getElementsByTagName("script")[0],
                t = this.$root.getElementsByTagName("script")[1],
                n = this.$root.getElementsByTagName("script")[2];
            if (this.variants = JSON.parse(e.innerHTML), this.options = JSON.parse(t.innerHTML), n) {
                let i = JSON.parse(n.innerHTML);
                this.selectedOptions.push(...i.options)
            } else(r = this.options) == null || r.forEach(({
                position: i,
                values: a
            }) => {
                this.selectedOptions[i - 1] = a[0]
            })
        },
        selectOption(e, t) {
            this.selectedOptions[e] = t, this.imageThumbnailIndex = 0
        },
        setImageThumbnailIndex(e) {
            this.imageThumbnailIndex = e
        },
        setQty(e) {
            this.qty = e
        }
    }),
    Ba = () => ({
        menu: "",
        setMenu(e) {
            this.menu = e, document.body.classList.add("overflow-hidden"), document.documentElement.classList.remove("overflow-x-hidden"), document.body.classList.add("shop-now-menu-open")
        },
        closeMenu() {
            this.menu = "", document.body.classList.remove("overflow-hidden"), document.documentElement.classList.add("overflow-x-hidden"), document.body.classList.remove("shop-now-menu-open")
        },
        init() {}
    }),
    qa = () => ({
        open: !0,
        closeBanner() {
            this.open = !1
        }
    });

function Va(e, t, n) {
    n === void 0 && (n = {});
    var r = Object.assign({}, n, {
            g: e,
            email: t
        }),
        i = Object.keys(r).reduce(function(a, o) {
            return a.append(o, r[o]), a
        }, new URLSearchParams);
    return fetch("https://manage.kmail-lists.com/ajax/subscriptions/subscribe", {
        method: "POST",
        headers: {
            "Access-Control-Allow-Headers": "*",
            "Content-Type": "application/x-www-form-urlencoded; charset=utf-8"
        },
        body: i
    }).then(function(a) {
        return a.json()
    })
}
const za = e => ({
        email: "",
        success: !1,
        error: !1,
        async submit() {
            if (!e) return this.error = !0;
            try {
                (await Va(e, this.email)).success ? (this.success = !0, this.$dispatch("newsletter-success")) : this.error = !0
            } catch (t) {
                throw this.error = !0, t
            }
        }
    }),
    Ha = () => ({
        async submit() {
            const e = this.$root,
                t = new FormData(e),
                n = t.get("id"),
                r = t.get("quantity"),
                i = t.get("selling_plan"),
                a = i ? [{
                    id: Number(n),
                    quantity: Number(r) || 1,
                    selling_plan: Number(i)
                }] : [{
                    id: Number(n),
                    quantity: Number(r) || 1
                }];
            await this.$store.cart.addLines(a)
        }
    }),
    Ka = e => (e = e.replace(/\W/g, "-"), e = e.replace(/-+/g, "-"), e = e.replace(/^-|-$/g, ""), e = e.toLowerCase(), e),
    Ua = e => ({
        line: e,
        get quantity() {
            var t;
            return (t = this.line) == null ? void 0 : t.variant_title
        },
        get mealQuantity() {
            var t;
            return ((t = this.line) == null ? void 0 : t.quantity) * 6
        },
        get bgColor() {
            var n;
            let t = document.getElementById("cart_global_variants");
            if (t) return (n = JSON.parse(t.innerHTML).find(a => {
                var l;
                const o = a.variant.lastIndexOf("/"),
                    s = a.variant.slice(o + 1);
                return Number(s) === ((l = this.line) == null ? void 0 : l.id)
            })) == null ? void 0 : n.cart_bg_color
        },
        get currentOption() {
            var t, n;
            return (t = this.line) != null && t.variant_title ? Ka((n = this.line) == null ? void 0 : n.variant_title) : ""
        },
        get currentPrice() {
            var t;
            return pe(Number((t = this.line) == null ? void 0 : t.original_price) * this.line.quantity)
        },
        async remove() {
            const t = this.$store.cart,
                n = {
                    [this.line.id]: 0
                };
            await t.updateLines(n)
        },
        async decreaseQty() {
            let t = this.line.quantity;
            t = t - 1;
            const n = this.$store.cart,
                r = {
                    [this.line.id]: t
                },
                i = await n.updateLines(r);
            t !== 0 && (this.line = i.items.find(a => a.id === this.line.id) || null)
        },
        async increaseQty() {
            let t = this.line.quantity;
            t = t + 1;
            const n = this.$store.cart,
                r = {
                    [this.line.id]: t
                },
                i = await n.updateLines(r);
            this.line = i.items.find(a => a.id === this.line.id) || null
        }
    }),
    Ja = () => ({
        variants: [],
        options: [],
        selectedOptions: [],
        currentVariant: null,
        init() {
            let e = this.$root.getElementsByTagName("script")[0],
                t = this.$root.getElementsByTagName("script")[1],
                n = this.$root.getElementsByTagName("script")[2];
            this.variants = JSON.parse(e.innerHTML), this.options = JSON.parse(t.innerHTML);
            let r = JSON.parse(n.innerHTML);
            this.currentVariant = r, this.options.forEach((i, a) => {
                this.selectedOptions[a] = r.options[a]
            })
        },
        selectOption(e, t) {
            this.selectedOptions[e] = t, this.updateCurrentVariant()
        },
        updateCurrentVariant() {
            this.currentVariant = this.variants.find(e => e.options.every((t, n) => t === this.selectedOptions[n]))
        },
        addToCart() {
            console.log(`Adding to cart: ${this.currentVariant.title}`)
        }
    }),
    Ge = async function(e, t = "POST", n) {
        try {
            return await fetch(e, {
                method: t,
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify(n)
            }).then(i => i.json())
        } catch (r) {
            throw r
        }
    },
    Wa = {
        shopify: null,
        active: !1,
        threshold: 0,
        open() {
            this.active = !0, document.body.classList.add("overflow-hidden"), document.documentElement.classList.remove("overflow-x-hidden")
        },
        close() {
            this.active = !1, document.body.classList.remove("overflow-hidden"), document.documentElement.classList.add("overflow-x-hidden")
        },
        init() {
            var e;
            this.threshold = ((e = document.querySelectorAll("[data-threshold]")[0].dataset) == null ? void 0 : e.threshold) || 0, this.load(), window.addEventListener("resize", () => {
                this.close()
            })
        },
        setShopify(e) {
            this.shopify = e
        },
        async load(e) {
            this.loading = !0;
            try {
                const t = await Ge("/cart.js", "get");
                this.setShopify(t)
            } catch (t) {
                throw Error(t)
            } finally {
                e && (this.active = !0), this.loading = !1
            }
        },
        async updateLines(e = {}) {
            if (!this.loading) {
                this.loading = !0;
                try {
                    const t = await Ge("/cart/update.js", "post", {
                        updates: e
                    });
                    return this.setShopify(t), t
                } catch (t) {
                    throw Error(t)
                } finally {
                    this.loading = !1
                }
            }
        },
        async addLines(e = []) {
            if (!this.loading) {
                this.loading = !0;
                try {
                    await Ge("/cart/add.js", "post", {
                        items: e
                    })
                } catch (t) {
                    throw Error(t)
                } finally {
                    this.load(!0)
                }
            }
        },
        get count() {
            var e;
            return ((e = this.shopify) == null ? void 0 : e.item_count) || 0
        },
        get hasItems() {
            var e;
            return ((e = this.shopify) == null ? void 0 : e.item_count) > 0 || !1
        },
        get totalPrice() {
            var e;
            return (e = this.shopify) == null ? void 0 : e.total_price
        },
        get total() {
            var e;
            return pe(((e = this.shopify) == null ? void 0 : e.total_price) || 0)
        },
        get cartLines() {
            var e;
            return ((e = this.shopify) == null ? void 0 : e.items) || []
        },
        get hasFreeShipping() {
            var t;
            return this.threshold * 100 - ((t = this.shopify) == null ? void 0 : t.total_price) <= 0
        },
        get freeShippingLeft() {
            var t;
            const e = this.threshold * 100 - ((t = this.shopify) == null ? void 0 : t.total_price);
            return pe(e)
        },
        get freeShippingPercentage() {
            var t;
            return ((t = this.shopify) == null ? void 0 : t.total_price) / this.threshold
        }
    },
    Ga = {
        active: !1,
        menu: "",
        open() {
            this.active = !0, document.body.classList.add("overflow-hidden"), document.documentElement.classList.remove("overflow-x-hidden")
        },
        close() {
            document.body.classList.remove("overflow-hidden"), document.documentElement.classList.add("overflow-x-hidden"), this.active = !1, this.menu = ""
        },
        toggle() {
            this.active ? this.close() : this.open()
        },
        init() {
            window.addEventListener("resize", () => {
                this.close()
            })
        },
        setMenu(e) {
            this.menu = e
        }
    },
    Qa = () => ({
        active: !1,
        cookie: "cookie-popup",
        expiration: 14,
        close() {
            this.active = !1, this.setCookie(), this.$dispatch("set-popup")
        },
        open() {
            this.active = !0
        },
        init() {
            Shopify.designMode && this.customizer(), !(ht.get(this.cookie) || Shopify.designMode) && (this.expiration = this.$root.dataset.expiration, setTimeout(() => {
                this.open()
            }, 3e3))
        },
        setCookie() {
            ht.set(this.cookie, !0, {
                expires: Number(this.expiration)
            })
        },
        customizer() {
            document.addEventListener("shopify:block:select", ({
                detail: e
            }) => {
                const {
                    blockId: t
                } = e;
                t == "shopify-section-Cookie" && (this.active = !0)
            }), document.addEventListener("shopify:block:deselect", () => {
                this.active = !1
            })
        }
    }),
    Ya = () => ({
        loaded: !1,
        init() {
            const e = this.$root,
                t = () => {
                    this.loaded = !0, e.classList.remove("opacity-0")
                };
            return e.complete ? t() : (e.addEventListener("load", t), {
                destroy() {
                    e.removeEventListener("load", t)
                }
            })
        }
    });
var br = ["input", "select", "textarea", "a[href]", "button", "[tabindex]:not(slot)", "audio[controls]", "video[controls]", '[contenteditable]:not([contenteditable="false"])', "details>summary:first-of-type", "details"],
    Fe = br.join(","),
    mr = typeof Element > "u",
    Y = mr ? function() {} : Element.prototype.matches || Element.prototype.msMatchesSelector || Element.prototype.webkitMatchesSelector,
    gt = !mr && Element.prototype.getRootNode ? function(e) {
        return e.getRootNode()
    } : function(e) {
        return e.ownerDocument
    },
    yr = function(t, n, r) {
        var i = Array.prototype.slice.apply(t.querySelectorAll(Fe));
        return n && Y.call(t, Fe) && i.unshift(t), i = i.filter(r), i
    },
    xr = function e(t, n, r) {
        for (var i = [], a = Array.from(t); a.length;) {
            var o = a.shift();
            if (o.tagName === "SLOT") {
                var s = o.assignedElements(),
                    l = s.length ? s : o.children,
                    c = e(l, !0, r);
                r.flatten ? i.push.apply(i, c) : i.push({
                    scope: o,
                    candidates: c
                })
            } else {
                var u = Y.call(o, Fe);
                u && r.filter(o) && (n || !t.includes(o)) && i.push(o);
                var p = o.shadowRoot || typeof r.getShadowRoot == "function" && r.getShadowRoot(o),
                    g = !r.shadowRootFilter || r.shadowRootFilter(o);
                if (p && g) {
                    var _ = e(p === !0 ? o.children : p.children, !0, r);
                    r.flatten ? i.push.apply(i, _) : i.push({
                        scope: o,
                        candidates: _
                    })
                } else a.unshift.apply(a, o.children)
            }
        }
        return i
    },
    wr = function(t, n) {
        return t.tabIndex < 0 && (n || /^(AUDIO|VIDEO|DETAILS)$/.test(t.tagName) || t.isContentEditable) && isNaN(parseInt(t.getAttribute("tabindex"), 10)) ? 0 : t.tabIndex
    },
    Xa = function(t, n) {
        return t.tabIndex === n.tabIndex ? t.documentOrder - n.documentOrder : t.tabIndex - n.tabIndex
    },
    Sr = function(t) {
        return t.tagName === "INPUT"
    },
    Za = function(t) {
        return Sr(t) && t.type === "hidden"
    },
    eo = function(t) {
        var n = t.tagName === "DETAILS" && Array.prototype.slice.apply(t.children).some(function(r) {
            return r.tagName === "SUMMARY"
        });
        return n
    },
    to = function(t, n) {
        for (var r = 0; r < t.length; r++)
            if (t[r].checked && t[r].form === n) return t[r]
    },
    no = function(t) {
        if (!t.name) return !0;
        var n = t.form || gt(t),
            r = function(s) {
                return n.querySelectorAll('input[type="radio"][name="' + s + '"]')
            },
            i;
        if (typeof window < "u" && typeof window.CSS < "u" && typeof window.CSS.escape == "function") i = r(window.CSS.escape(t.name));
        else try {
            i = r(t.name)
        } catch (o) {
            return console.error("Looks like you have a radio button with a name attribute containing invalid CSS selector characters and need the CSS.escape polyfill: %s", o.message), !1
        }
        var a = to(i, t.form);
        return !a || a === t
    },
    ro = function(t) {
        return Sr(t) && t.type === "radio"
    },
    io = function(t) {
        return ro(t) && !no(t)
    },
    Xt = function(t) {
        var n = t.getBoundingClientRect(),
            r = n.width,
            i = n.height;
        return r === 0 && i === 0
    },
    ao = function(t, n) {
        var r = n.displayCheck,
            i = n.getShadowRoot;
        if (getComputedStyle(t).visibility === "hidden") return !0;
        var a = Y.call(t, "details>summary:first-of-type"),
            o = a ? t.parentElement : t;
        if (Y.call(o, "details:not([open]) *")) return !0;
        var s = gt(t).host,
            l = (s == null ? void 0 : s.ownerDocument.contains(s)) || t.ownerDocument.contains(t);
        if (!r || r === "full") {
            if (typeof i == "function") {
                for (var c = t; t;) {
                    var u = t.parentElement,
                        p = gt(t);
                    if (u && !u.shadowRoot && i(u) === !0) return Xt(t);
                    t.assignedSlot ? t = t.assignedSlot : !u && p !== t.ownerDocument ? t = p.host : t = u
                }
                t = c
            }
            if (l) return !t.getClientRects().length
        } else if (r === "non-zero-area") return Xt(t);
        return !1
    },
    oo = function(t) {
        if (/^(INPUT|BUTTON|SELECT|TEXTAREA)$/.test(t.tagName))
            for (var n = t.parentElement; n;) {
                if (n.tagName === "FIELDSET" && n.disabled) {
                    for (var r = 0; r < n.children.length; r++) {
                        var i = n.children.item(r);
                        if (i.tagName === "LEGEND") return Y.call(n, "fieldset[disabled] *") ? !0 : !i.contains(t)
                    }
                    return !0
                }
                n = n.parentElement
            }
        return !1
    },
    Me = function(t, n) {
        return !(n.disabled || Za(n) || ao(n, t) || eo(n) || oo(n))
    },
    vt = function(t, n) {
        return !(io(n) || wr(n) < 0 || !Me(t, n))
    },
    so = function(t) {
        var n = parseInt(t.getAttribute("tabindex"), 10);
        return !!(isNaN(n) || n >= 0)
    },
    lo = function e(t) {
        var n = [],
            r = [];
        return t.forEach(function(i, a) {
            var o = !!i.scope,
                s = o ? i.scope : i,
                l = wr(s, o),
                c = o ? e(i.candidates) : s;
            l === 0 ? o ? n.push.apply(n, c) : n.push(s) : r.push({
                documentOrder: a,
                tabIndex: l,
                item: i,
                isScope: o,
                content: c
            })
        }), r.sort(Xa).reduce(function(i, a) {
            return a.isScope ? i.push.apply(i, a.content) : i.push(a.content), i
        }, []).concat(n)
    },
    co = function(t, n) {
        n = n || {};
        var r;
        return n.getShadowRoot ? r = xr([t], n.includeContainer, {
            filter: vt.bind(null, n),
            flatten: !1,
            getShadowRoot: n.getShadowRoot,
            shadowRootFilter: so
        }) : r = yr(t, n.includeContainer, vt.bind(null, n)), lo(r)
    },
    Er = function(t, n) {
        n = n || {};
        var r;
        return n.getShadowRoot ? r = xr([t], n.includeContainer, {
            filter: Me.bind(null, n),
            flatten: !0,
            getShadowRoot: n.getShadowRoot
        }) : r = yr(t, n.includeContainer, Me.bind(null, n)), r
    },
    Ee = function(t, n) {
        if (n = n || {}, !t) throw new Error("No node provided");
        return Y.call(t, Fe) === !1 ? !1 : vt(n, t)
    },
    uo = br.concat("iframe").join(","),
    Pe = function(t, n) {
        if (n = n || {}, !t) throw new Error("No node provided");
        return Y.call(t, uo) === !1 ? !1 : Me(n, t)
    };

function Zt(e, t) {
    var n = Object.keys(e);
    if (Object.getOwnPropertySymbols) {
        var r = Object.getOwnPropertySymbols(e);
        t && (r = r.filter(function(i) {
            return Object.getOwnPropertyDescriptor(e, i).enumerable
        })), n.push.apply(n, r)
    }
    return n
}

function en(e) {
    for (var t = 1; t < arguments.length; t++) {
        var n = arguments[t] != null ? arguments[t] : {};
        t % 2 ? Zt(Object(n), !0).forEach(function(r) {
            fo(e, r, n[r])
        }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n)) : Zt(Object(n)).forEach(function(r) {
            Object.defineProperty(e, r, Object.getOwnPropertyDescriptor(n, r))
        })
    }
    return e
}

function fo(e, t, n) {
    return t in e ? Object.defineProperty(e, t, {
        value: n,
        enumerable: !0,
        configurable: !0,
        writable: !0
    }) : e[t] = n, e
}
var tn = function() {
        var e = [];
        return {
            activateTrap: function(n) {
                if (e.length > 0) {
                    var r = e[e.length - 1];
                    r !== n && r.pause()
                }
                var i = e.indexOf(n);
                i === -1 || e.splice(i, 1), e.push(n)
            },
            deactivateTrap: function(n) {
                var r = e.indexOf(n);
                r !== -1 && e.splice(r, 1), e.length > 0 && e[e.length - 1].unpause()
            }
        }
    }(),
    po = function(t) {
        return t.tagName && t.tagName.toLowerCase() === "input" && typeof t.select == "function"
    },
    ho = function(t) {
        return t.key === "Escape" || t.key === "Esc" || t.keyCode === 27
    },
    go = function(t) {
        return t.key === "Tab" || t.keyCode === 9
    },
    nn = function(t) {
        return setTimeout(t, 0)
    },
    rn = function(t, n) {
        var r = -1;
        return t.every(function(i, a) {
            return n(i) ? (r = a, !1) : !0
        }), r
    },
    le = function(t) {
        for (var n = arguments.length, r = new Array(n > 1 ? n - 1 : 0), i = 1; i < n; i++) r[i - 1] = arguments[i];
        return typeof t == "function" ? t.apply(void 0, r) : t
    },
    Oe = function(t) {
        return t.target.shadowRoot && typeof t.composedPath == "function" ? t.composedPath()[0] : t.target
    },
    vo = function(t, n) {
        var r = (n == null ? void 0 : n.document) || document,
            i = en({
                returnFocusOnDeactivate: !0,
                escapeDeactivates: !0,
                delayInitialFocus: !0
            }, n),
            a = {
                containers: [],
                containerGroups: [],
                tabbableGroups: [],
                nodeFocusedBeforeActivation: null,
                mostRecentlyFocusedNode: null,
                active: !1,
                paused: !1,
                delayInitialFocusTimer: void 0
            },
            o, s = function(f, d, v) {
                return f && f[d] !== void 0 ? f[d] : i[v || d]
            },
            l = function(f) {
                return a.containerGroups.findIndex(function(d) {
                    var v = d.container,
                        S = d.tabbableNodes;
                    return v.contains(f) || S.find(function(w) {
                        return w === f
                    })
                })
            },
            c = function(f) {
                var d = i[f];
                if (typeof d == "function") {
                    for (var v = arguments.length, S = new Array(v > 1 ? v - 1 : 0), w = 1; w < v; w++) S[w - 1] = arguments[w];
                    d = d.apply(void 0, S)
                }
                if (d === !0 && (d = void 0), !d) {
                    if (d === void 0 || d === !1) return d;
                    throw new Error("`".concat(f, "` was specified but was not a node, or did not return a node"))
                }
                var I = d;
                if (typeof d == "string" && (I = r.querySelector(d), !I)) throw new Error("`".concat(f, "` as selector refers to no known node"));
                return I
            },
            u = function() {
                var f = c("initialFocus");
                if (f === !1) return !1;
                if (f === void 0)
                    if (l(r.activeElement) >= 0) f = r.activeElement;
                    else {
                        var d = a.tabbableGroups[0],
                            v = d && d.firstTabbableNode;
                        f = v || c("fallbackFocus")
                    }
                if (!f) throw new Error("Your focus-trap needs to have at least one focusable element");
                return f
            },
            p = function() {
                if (a.containerGroups = a.containers.map(function(f) {
                        var d = co(f, i.tabbableOptions),
                            v = Er(f, i.tabbableOptions);
                        return {
                            container: f,
                            tabbableNodes: d,
                            focusableNodes: v,
                            firstTabbableNode: d.length > 0 ? d[0] : null,
                            lastTabbableNode: d.length > 0 ? d[d.length - 1] : null,
                            nextTabbableNode: function(w) {
                                var I = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : !0,
                                    $ = v.findIndex(function(j) {
                                        return j === w
                                    });
                                if (!($ < 0)) return I ? v.slice($ + 1).find(function(j) {
                                    return Ee(j, i.tabbableOptions)
                                }) : v.slice(0, $).reverse().find(function(j) {
                                    return Ee(j, i.tabbableOptions)
                                })
                            }
                        }
                    }), a.tabbableGroups = a.containerGroups.filter(function(f) {
                        return f.tabbableNodes.length > 0
                    }), a.tabbableGroups.length <= 0 && !c("fallbackFocus")) throw new Error("Your focus-trap must have at least one container with at least one tabbable node in it at all times")
            },
            g = function m(f) {
                if (f !== !1 && f !== r.activeElement) {
                    if (!f || !f.focus) {
                        m(u());
                        return
                    }
                    f.focus({
                        preventScroll: !!i.preventScroll
                    }), a.mostRecentlyFocusedNode = f, po(f) && f.select()
                }
            },
            _ = function(f) {
                var d = c("setReturnFocus", f);
                return d || (d === !1 ? !1 : f)
            },
            O = function(f) {
                var d = Oe(f);
                if (!(l(d) >= 0)) {
                    if (le(i.clickOutsideDeactivates, f)) {
                        o.deactivate({
                            returnFocus: i.returnFocusOnDeactivate && !Pe(d, i.tabbableOptions)
                        });
                        return
                    }
                    le(i.allowOutsideClick, f) || f.preventDefault()
                }
            },
            D = function(f) {
                var d = Oe(f),
                    v = l(d) >= 0;
                v || d instanceof Document ? v && (a.mostRecentlyFocusedNode = d) : (f.stopImmediatePropagation(), g(a.mostRecentlyFocusedNode || u()))
            },
            h = function(f) {
                var d = Oe(f);
                p();
                var v = null;
                if (a.tabbableGroups.length > 0) {
                    var S = l(d),
                        w = S >= 0 ? a.containerGroups[S] : void 0;
                    if (S < 0) f.shiftKey ? v = a.tabbableGroups[a.tabbableGroups.length - 1].lastTabbableNode : v = a.tabbableGroups[0].firstTabbableNode;
                    else if (f.shiftKey) {
                        var I = rn(a.tabbableGroups, function(Ve) {
                            var ze = Ve.firstTabbableNode;
                            return d === ze
                        });
                        if (I < 0 && (w.container === d || Pe(d, i.tabbableOptions) && !Ee(d, i.tabbableOptions) && !w.nextTabbableNode(d, !1)) && (I = S), I >= 0) {
                            var $ = I === 0 ? a.tabbableGroups.length - 1 : I - 1,
                                j = a.tabbableGroups[$];
                            v = j.lastTabbableNode
                        }
                    } else {
                        var ie = rn(a.tabbableGroups, function(Ve) {
                            var ze = Ve.lastTabbableNode;
                            return d === ze
                        });
                        if (ie < 0 && (w.container === d || Pe(d, i.tabbableOptions) && !Ee(d, i.tabbableOptions) && !w.nextTabbableNode(d)) && (ie = S), ie >= 0) {
                            var Cr = ie === a.tabbableGroups.length - 1 ? 0 : ie + 1,
                                Pr = a.tabbableGroups[Cr];
                            v = Pr.firstTabbableNode
                        }
                    }
                } else v = c("fallbackFocus");
                v && (f.preventDefault(), g(v))
            },
            b = function(f) {
                if (ho(f) && le(i.escapeDeactivates, f) !== !1) {
                    f.preventDefault(), o.deactivate();
                    return
                }
                if (go(f)) {
                    h(f);
                    return
                }
            },
            x = function(f) {
                var d = Oe(f);
                l(d) >= 0 || le(i.clickOutsideDeactivates, f) || le(i.allowOutsideClick, f) || (f.preventDefault(), f.stopImmediatePropagation())
            },
            A = function() {
                if (a.active) return tn.activateTrap(o), a.delayInitialFocusTimer = i.delayInitialFocus ? nn(function() {
                    g(u())
                }) : g(u()), r.addEventListener("focusin", D, !0), r.addEventListener("mousedown", O, {
                    capture: !0,
                    passive: !1
                }), r.addEventListener("touchstart", O, {
                    capture: !0,
                    passive: !1
                }), r.addEventListener("click", x, {
                    capture: !0,
                    passive: !1
                }), r.addEventListener("keydown", b, {
                    capture: !0,
                    passive: !1
                }), o
            },
            T = function() {
                if (a.active) return r.removeEventListener("focusin", D, !0), r.removeEventListener("mousedown", O, !0), r.removeEventListener("touchstart", O, !0), r.removeEventListener("click", x, !0), r.removeEventListener("keydown", b, !0), o
            };
        return o = {
            get active() {
                return a.active
            },
            get paused() {
                return a.paused
            },
            activate: function(f) {
                if (a.active) return this;
                var d = s(f, "onActivate"),
                    v = s(f, "onPostActivate"),
                    S = s(f, "checkCanFocusTrap");
                S || p(), a.active = !0, a.paused = !1, a.nodeFocusedBeforeActivation = r.activeElement, d && d();
                var w = function() {
                    S && p(), A(), v && v()
                };
                return S ? (S(a.containers.concat()).then(w, w), this) : (w(), this)
            },
            deactivate: function(f) {
                if (!a.active) return this;
                var d = en({
                    onDeactivate: i.onDeactivate,
                    onPostDeactivate: i.onPostDeactivate,
                    checkCanReturnFocus: i.checkCanReturnFocus
                }, f);
                clearTimeout(a.delayInitialFocusTimer), a.delayInitialFocusTimer = void 0, T(), a.active = !1, a.paused = !1, tn.deactivateTrap(o);
                var v = s(d, "onDeactivate"),
                    S = s(d, "onPostDeactivate"),
                    w = s(d, "checkCanReturnFocus"),
                    I = s(d, "returnFocus", "returnFocusOnDeactivate");
                v && v();
                var $ = function() {
                    nn(function() {
                        I && g(_(a.nodeFocusedBeforeActivation)), S && S()
                    })
                };
                return I && w ? (w(_(a.nodeFocusedBeforeActivation)).then($, $), this) : ($(), this)
            },
            pause: function() {
                return a.paused || !a.active ? this : (a.paused = !0, T(), this)
            },
            unpause: function() {
                return !a.paused || !a.active ? this : (a.paused = !1, p(), A(), this)
            },
            updateContainerElements: function(f) {
                var d = [].concat(f).filter(Boolean);
                return a.containers = d.map(function(v) {
                    return typeof v == "string" ? r.querySelector(v) : v
                }), a.active && p(), this
            }
        }, o.updateContainerElements(t), o
    };

function _o(e) {
    let t, n;
    window.addEventListener("focusin", () => {
        t = n, n = document.activeElement
    }), e.magic("focus", r => {
        let i = r;
        return {
            __noscroll: !1,
            __wrapAround: !1,
            within(a) {
                return i = a, this
            },
            withoutScrolling() {
                return this.__noscroll = !0, this
            },
            noscroll() {
                return this.__noscroll = !0, this
            },
            withWrapAround() {
                return this.__wrapAround = !0, this
            },
            wrap() {
                return this.withWrapAround()
            },
            focusable(a) {
                return Pe(a)
            },
            previouslyFocused() {
                return t
            },
            lastFocused() {
                return t
            },
            focused() {
                return n
            },
            focusables() {
                return Array.isArray(i) ? i : Er(i, {
                    displayCheck: "none"
                })
            },
            all() {
                return this.focusables()
            },
            isFirst(a) {
                let o = this.all();
                return o[0] && o[0].isSameNode(a)
            },
            isLast(a) {
                let o = this.all();
                return o.length && o.slice(-1)[0].isSameNode(a)
            },
            getFirst() {
                return this.all()[0]
            },
            getLast() {
                return this.all().slice(-1)[0]
            },
            getNext() {
                let a = this.all(),
                    o = document.activeElement;
                if (a.indexOf(o) !== -1) return this.__wrapAround && a.indexOf(o) === a.length - 1 ? a[0] : a[a.indexOf(o) + 1]
            },
            getPrevious() {
                let a = this.all(),
                    o = document.activeElement;
                if (a.indexOf(o) !== -1) return this.__wrapAround && a.indexOf(o) === 0 ? a.slice(-1)[0] : a[a.indexOf(o) - 1]
            },
            first() {
                this.focus(this.getFirst())
            },
            last() {
                this.focus(this.getLast())
            },
            next() {
                this.focus(this.getNext())
            },
            previous() {
                this.focus(this.getPrevious())
            },
            prev() {
                return this.previous()
            },
            focus(a) {
                a && setTimeout(() => {
                    a.hasAttribute("tabindex") || a.setAttribute("tabindex", "0"), a.focus({
                        preventScroll: this.__noscroll
                    })
                })
            }
        }
    }), e.directive("trap", e.skipDuringClone((r, {
        expression: i,
        modifiers: a
    }, {
        effect: o,
        evaluateLater: s,
        cleanup: l
    }) => {
        let c = s(i),
            u = !1,
            p = {
                escapeDeactivates: !1,
                allowOutsideClick: !0,
                fallbackFocus: () => r
            };
        if (a.includes("noautofocus")) p.initialFocus = !1;
        else {
            let h = r.querySelector("[autofocus]");
            h && (p.initialFocus = h)
        }
        let g = vo(r, p),
            _ = () => {},
            O = () => {};
        const D = () => {
            _(), _ = () => {}, O(), O = () => {}, g.deactivate({
                returnFocus: !a.includes("noreturn")
            })
        };
        o(() => c(h => {
            u !== h && (h && !u && (a.includes("noscroll") && (O = bo()), a.includes("inert") && (_ = an(r)), setTimeout(() => {
                g.activate()
            }, 15)), !h && u && D(), u = !!h)
        })), l(D)
    }, (r, {
        expression: i,
        modifiers: a
    }, {
        evaluate: o
    }) => {
        a.includes("inert") && o(i) && an(r)
    }))
}

function an(e) {
    let t = [];
    return Or(e, n => {
        let r = n.hasAttribute("aria-hidden");
        n.setAttribute("aria-hidden", "true"), t.push(() => r || n.removeAttribute("aria-hidden"))
    }), () => {
        for (; t.length;) t.pop()()
    }
}

function Or(e, t) {
    e.isSameNode(document.body) || !e.parentNode || Array.from(e.parentNode.children).forEach(n => {
        n.isSameNode(e) ? Or(e.parentNode, t) : t(n)
    })
}

function bo() {
    let e = document.documentElement.style.overflow,
        t = document.documentElement.style.paddingRight,
        n = window.innerWidth - document.documentElement.clientWidth;
    return document.documentElement.style.overflow = "hidden", document.documentElement.style.paddingRight = `${n}px`, () => {
        document.documentElement.style.overflow = e, document.documentElement.style.paddingRight = t
    }
}
var mo = _o;
/*! Bundled license information:

tabbable/dist/index.esm.js:
  (*!
  * tabbable 5.3.3
  * @license MIT, https://github.com/focus-trap/tabbable/blob/master/LICENSE
  *)

focus-trap/dist/focus-trap.esm.js:
  (*!
  * focus-trap 6.9.4
  * @license MIT, https://github.com/focus-trap/focus-trap/blob/master/LICENSE
  *)
*/
const yo = e => typeof e == "function";

function xo(e, t) {
    var n;
    return typeof e == "string" ? t ? ((n = t[e]) !== null && n !== void 0 || (t[e] = document.querySelectorAll(e)), e = t[e]) : e = document.querySelectorAll(e) : e instanceof Element && (e = [e]), Array.from(e || [])
}
const wo = {
    any: 0,
    all: 1
};

function Ar(e, t, {
    root: n,
    margin: r,
    amount: i = "any"
} = {}) {
    if (typeof IntersectionObserver > "u") return () => {};
    const a = xo(e),
        o = new WeakMap,
        s = c => {
            c.forEach(u => {
                const p = o.get(u.target);
                if (u.isIntersecting !== !!p)
                    if (u.isIntersecting) {
                        const g = t(u);
                        yo(g) ? o.set(u.target, g) : l.unobserve(u.target)
                    } else p && (p(u), o.delete(u.target))
            })
        },
        l = new IntersectionObserver(s, {
            root: n,
            rootMargin: r,
            threshold: typeof i == "number" ? i : wo[i]
        });
    return a.forEach(c => l.observe(c)), () => l.disconnect()
}
const So = () => ({
        loaded: !1,
        playing: !1,
        video: null,
        currentTime: null,
        init() {
            this.video = this.$root;
            const e = this,
                t = () => {
                    e.loaded = !0
                };
            Ar(this.video, () => (this.play(), () => {
                this.pause()
            })), this.video.addEventListener("load", t)
        },
        play() {
            this.playing = !0, this.video.play()
        },
        pause() {
            this.playing = !1, this.video.pause()
        }
    }),
    Eo = () => ({
        stop: null,
        init() {
            const e = this.$root.querySelector("[data-hide]") || this.$root;
            this.stop = Ar(this.$root, () => (e.classList.remove("hidden"), () => {
                e.classList.add("hidden")
            }))
        },
        destroy() {
            this.stop()
        }
    }),
    Oo = e => ({
        boxData: {
            sizeInterval: [],
            selectableProductVariants: [],
            percentDiscountTier: {}
        },
        selectedSize: 0,
        selectedProducts: [],
        loading: !0,
        error: null,
        showProductSelection: !1,
        selectedSellingPlan: null,
        subscriptionOptions: [],
        planNames: {},
        planDescriptions: {},
        async init() {
            await this.fetchDynamicBoxData(e)
        },
        async fetchDynamicBoxData(t) {
            try {
                this.loading = !0;
                const n = await fetch("https://api.skio.com/storefront-http/get-dynamic-box", {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json"
                    },
                    body: JSON.stringify({
                        productPlatformId: t
                    })
                });
                if (!n.ok) throw new Error("Failed to fetch dynamic box data");
                const r = await n.json();
                console.log("Skio API Response:", r);
                const i = document.getElementById("variant-metafields"),
                    a = i ? JSON.parse(i.textContent) : {},
                    o = document.getElementById("plan-metafields"),
                    s = o ? JSON.parse(o.textContent) : {
                        "6_meal_plan": "6 Meal Plan",
                        "12_meal_plan": "12 Meal Plan",
                        "24_meal_plan": "24 Meal Plan"
                    },
                    l = document.getElementById("plan-description-metafields"),
                    c = l ? JSON.parse(l.textContent) : {
                        "6_meal_plan": "Delivered monthly. Free shipping for all US orders.",
                        "12_meal_plan": "Delivered monthly. Free shipping for all US orders.",
                        "24_meal_plan": "Delivered monthly. Free shipping for all US orders."
                    },
                    u = document.getElementById("skio-selling-plan-data"),
                    p = u ? JSON.parse(u.textContent) : null;
                console.log("Selling plan group data:", p);
                const g = document.getElementById("variant-descriptions"),
                    _ = g ? JSON.parse(g.textContent) : null;
                this.boxData = r.DynamicBox || {
                    sizeInterval: [],
                    selectableProductVariants: [],
                    percentDiscountTier: {},
                    sellingPlanGroup: null
                }, this.processSellingPlan(), this.$nextTick(() => {
                    this.planNames = s, this.planDescriptions = c, this.boxData.selectableProductVariants.forEach(O => {
                        O.productVariants.forEach(D => {
                            var b;
                            const h = D.productVariantTitle;
                            _ && _[h] ? D.shortDescription = _[h].description || "No description available" : D.shortDescription = ((b = a[h]) == null ? void 0 : b.shortDescription) || "No description available"
                        })
                    }), this.selectedSize === 0 && this.boxData.sizeInterval.length > 0 && (this.selectedSize = this.boxData.sizeInterval[0])
                })
            } catch (n) {
                console.error("Error fetching dynamic box data:", n), this.error = "Error fetching dynamic box data: " + n.message
            } finally {
                this.loading = !1
            }
        },
        processSellingPlan() {
            var n;
            if (console.log("Processing selling plan group:", this.boxData.sellingPlanGroup), this.boxData.sellingPlanGroup) {
                const r = Object.keys(this.boxData.sellingPlanGroup)[0];
                if (console.log("Found selling plan ID:", r), r) {
                    const i = this.boxData.sellingPlanGroup[r];
                    if (console.log("Selling plan data:", i), i) {
                        const a = r.split("/").pop();
                        return console.log("Extracted numeric ID:", a), this.selectedSellingPlan = {
                            id: a,
                            interval: i.interval,
                            intervalCount: i.intervalCount,
                            title: i.title
                        }, console.log("Selected selling plan set to:", this.selectedSellingPlan), !0
                    } else console.error("No selling plan data found for ID:", r)
                } else console.error("No selling plan ID found in group")
            } else console.error("No selling plan group found in box data");
            console.log("Falling back to DOM for selling plan data");
            const t = document.getElementById("skio-selling-plan-data");
            if (t) try {
                const r = JSON.parse(t.textContent);
                if (console.log("DOM selling plan data:", r), r && r.length > 0 && r[0].selling_plans && r[0].selling_plans.length > 0) {
                    const i = r[0].selling_plans[0];
                    return this.selectedSellingPlan = {
                        id: i.id,
                        interval: ((n = i.options[0]) == null ? void 0 : n.value) || "monthly",
                        intervalCount: 1,
                        title: i.name
                    }, console.log("Fallback: Selected selling plan set to:", this.selectedSellingPlan), !0
                } else console.error("No valid selling plans found in DOM data")
            } catch (r) {
                console.error("Error parsing DOM selling plan data:", r)
            } else console.error("No selling plan group element found in DOM");
            return !1
        },
        selectSize(t) {
            this.selectedSize = t, this.selectedProducts = []
        },
        toggleProductSelection() {
            this.dynamicBoxShowProductSelection = !this.dynamicBoxShowProductSelection
        },
        incrementProduct(t) {
            if (this.selectedProducts.reduce((r, i) => r + i.quantity, 0) < this.selectedSize) {
                const r = this.boxData.selectableProductVariants.flatMap(a => a.productVariants).find(a => a.platformId === t),
                    i = this.selectedProducts.find(a => a.platformId === t);
                i ? i.quantity += 1 : this.selectedProducts.push({ ...r,
                    quantity: 1
                })
            }
        },
        decrementProduct(t) {
            const n = this.selectedProducts.findIndex(r => r.platformId === t);
            n !== -1 && (this.selectedProducts[n].quantity > 1 ? this.selectedProducts[n].quantity -= 1 : this.selectedProducts.splice(n, 1))
        },
        isAnyProductSelected() {
            return this.selectedProducts.length > 0
        },
        getPlanName(t) {
            const n = this.boxData.sizeInterval;
            if (n.length === 3) {
                if (t === n[0]) return this.planNames["6_meal_plan"] || "6 Meal Plan";
                if (t === n[1]) return this.planNames["12_meal_plan"] || "12 Meal Plan";
                if (t === n[2]) return this.planNames["24_meal_plan"] || "24 Meal Plan"
            } else return t === 2 ? this.planNames["12_meal_plan"] || "12 Meal Plan" : this.planNames["24_meal_plan"] || "24 Meal Plan"
        },
        getPlanDescription(t) {
            const n = this.boxData.sizeInterval;
            if (n.length === 3) {
                if (t === n[0]) return this.planDescriptions["6_meal_plan"] || "Delivered monthly. Free shipping for all US orders.";
                if (t === n[1]) return this.planDescriptions["12_meal_plan"] || "Delivered monthly. Free shipping for all US orders.";
                if (t === n[2]) return this.planDescriptions["24_meal_plan"] || "Delivered monthly. Free shipping for all US orders."
            } else return t === 2 ? this.planDescriptions["12_meal_plan"] || "Delivered monthly. Free shipping for all US orders." : this.planDescriptions["24_meal_plan"] || "Delivered monthly. Free shipping for all US orders."
        },
        getPlanImage(t) {
            return `https://cdn.shopify.com/s/files/1/0818/3870/2913/files/${this.getPlanName(t).split(" ")[0].toLowerCase()}.png?v=1725776731`
        },
        getProductQuantity(t) {
            const n = this.selectedProducts.find(r => r.platformId === t);
            return n ? n.quantity : 0
        },
        isVariantSelected(t) {
            return this.getProductQuantity(t) > 0
        },
        removeFromSelection(t) {
            this.selectedProducts = this.selectedProducts.filter(n => n.platformId !== t)
        },
        calculateDiscountedPrice(t) {
            const n = t * 30,
                r = this.boxData.percentDiscountTier[t] || 0;
            return Math.round(n * (1 - r / 100))
        },
        calculatePricePerMeal(t) {
            const n = this.calculateDiscountedPrice(t);
            return Math.round(n / (t * 6))
        },
        get totalPrice() {
            return this.selectedProducts.reduce((t, n) => {
                const r = parseFloat(n.price) || 0;
                return t + r * n.quantity
            }, 0)
        },
        get isSelectionComplete() {
            return this.selectedProducts.reduce((n, r) => n + r.quantity, 0) === this.selectedSize
        },
        get selectionCounter() {
            return `${this.selectedProducts.reduce((n,r)=>n+r.quantity,0)}/${this.selectedSize} selected`
        },
        get mealsPerBoxInfo() {
            return "Each box of flavor contains 6 individual meals."
        },
        get selectedPlanInfo() {
            return `${this.getPlanName(this.selectedSize)} (${this.selectedSize*6} meals)`
        },
        extractNumericId(t) {
            const n = t.match(/\/ProductVariant\/(\d+)/);
            return n ? n[1] : null
        },
        async handleCheckout() {
            if (!this.isSelectionComplete) {
                alert("Please complete your selection before proceeding to checkout.");
                return
            }
            try {
                await fetch("/cart/clear.js", {
                    method: "POST"
                }), console.log("Starting checkout with:", {
                    selectedProducts: this.selectedProducts,
                    selectedSellingPlan: this.selectedSellingPlan,
                    boxData: this.boxData
                });
                const t = this.selectedProducts.map(i => {
                    var a;
                    return {
                        id: this.extractNumericId(i.platformId),
                        quantity: i.quantity,
                        selling_plan: (a = this.selectedSellingPlan) != null && a.id ? Number(this.selectedSellingPlan.id) : null,
                        properties: {
                            _dynamicBoxIndex: 0,
                            _dynamicBoxId: this.boxData.boxId
                        }
                    }
                });
                console.log("Adding items to cart:", JSON.stringify(t, null, 2));
                const n = await fetch("/cart/add.js", {
                        method: "POST",
                        headers: {
                            "Content-Type": "application/json"
                        },
                        body: JSON.stringify({
                            items: t
                        })
                    }),
                    r = await n.json();
                if (console.log("Cart add response:", r), !n.ok) throw new Error(`Failed to add items to cart: ${n.status} ${n.statusText}. Error details: ${JSON.stringify(r)}`);
                window.location.href = "/checkout"
            } catch (t) {
                console.error("Error updating cart:", t), alert(`An error occurred while updating your cart: ${t.message}`)
            }
        },
        toggleSubscription(t) {
            this.selectedSellingPlan = t
        }
    }),
    Ao = () => {
        const e = {
                root: null,
                rootMargin: "-100px 0px",
                threshold: 0
            },
            t = (i, a) => {
                i.forEach(o => {
                    o.isIntersecting && (o.target.classList.add("active"), a.unobserve(o.target))
                })
            },
            n = new IntersectionObserver(t, e);
        document.querySelectorAll(".fade-in").forEach(i => {
            n.observe(i)
        })
    },
    Co = () => {
        C.store("cart", Wa), C.store("mobile", Ga), C.data("image", Ya), C.data("cookie", Qa), C.data("hide", Eo), C.data("dynamicBox", Oo), C.data("video", So), C.data("productForm", Ha), C.data("product", ja), C.data("productAlternate", Ja), C.data("header", Ba), C.data("banner", qa), C.data("cartLine", Ua), C.data("newsletter", za), C.data("pageLoad", () => ({
            init() {
                this.$root.classList.add("loaded")
            }
        })), C.data("load", () => ({
            running: !1,
            container: !0,
            init() {
                this.running = !0, Ao(), setTimeout(() => (this.running = !1, this.container = !1, this.close()), 1800)
            },
            close() {
                ht.set("load", !0, {
                    expires: 7,
                    sameSite: "strict"
                })
            }
        })), C.plugin($a), C.plugin(mo), C.start()
    };
Co();