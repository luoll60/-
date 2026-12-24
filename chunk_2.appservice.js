$gwx_XC_2 = function(_, _v, _n, _p, _s, _wp, _wl, $gwn, $gwl, $gwh, wh, $gstack, $gwrt, gra, grb, TestTest, wfor, _ca, _da, _r, _rz, _o, _oz, _1, _1z, _2, _2z, _m, _mz, nv_getDate, nv_getRegExp, nv_console, nv_parseInt, nv_parseFloat, nv_isNaN, nv_isFinite, nv_decodeURI, nv_decodeURIComponent, nv_encodeURI, nv_encodeURIComponent, $gdc, nv_JSON, _af, _gv, _ai, _grp, _gd, _gapi, $ixc, _ic, _w, _ev, _tsd) {
    return function(path, global) {
        if (typeof global === 'undefined') {
            if (typeof __GWX_GLOBAL__ === 'undefined') global = {};
            else global = __GWX_GLOBAL__;
        }
        if (typeof __WXML_GLOBAL__ === 'undefined') {
            __WXML_GLOBAL__ = {};
        }
        __WXML_GLOBAL__.modules = __WXML_GLOBAL__.modules || {};
        var e_ = {}
        if (typeof(global.entrys) === 'undefined') global.entrys = {};
        e_ = global.entrys;
        var d_ = {}
        if (typeof(global.defines) === 'undefined') global.defines = {};
        d_ = global.defines;
        var f_ = {}
        if (typeof(global.modules) === 'undefined') global.modules = {};
        f_ = global.modules || {};
        var p_ = {}
        __WXML_GLOBAL__.ops_cached = __WXML_GLOBAL__.ops_cached || {}
        __WXML_GLOBAL__.ops_set = __WXML_GLOBAL__.ops_set || {};
        __WXML_GLOBAL__.ops_init = __WXML_GLOBAL__.ops_init || {};
        var z = __WXML_GLOBAL__.ops_set.$gwx_XC_2 || [];

        function gz$gwx_XC_2_1() {
            if (__WXML_GLOBAL__.ops_cached.$gwx_XC_2_1) return __WXML_GLOBAL__.ops_cached.$gwx_XC_2_1
            __WXML_GLOBAL__.ops_cached.$gwx_XC_2_1 = [];
            (function(z) {
                var a = 11;

                function Z(ops) {
                    z.push(ops)
                }
                Z([
                    [7],
                    [3, 'ariaHidden']
                ])
                Z([
                    [7],
                    [3, 'ariaLabel']
                ])
                Z([
                    [7],
                    [3, 'ariaRole']
                ])
                Z([3, 'onTap'])
                Z([a, [
                        [2, '?:'],
                        [
                            [7],
                            [3, 'prefix']
                        ],
                        [
                            [7],
                            [3, 'prefix']
                        ],
                        [
                            [7],
                            [3, 'classPrefix']
                        ]
                    ],
                    [3, ' class '],
                    [
                        [7],
                        [3, 'componentPrefix']
                    ],
                    [3, '-class']
                ])
                Z([
                    [12],
                    [
                        [6],
                        [
                            [7],
                            [3, '_']
                        ],
                        [3, '_style']
                    ],
                    [
                        [5],
                        [
                            [4],
                            [
                                [5],
                                [
                                    [5],
                                    [
                                        [5],
                                        [
                                            [7],
                                            [3, 'iconStyle']
                                        ]
                                    ],
                                    [
                                        [7],
                                        [3, 'style']
                                    ]
                                ],
                                [
                                    [7],
                                    [3, 'customStyle']
                                ]
                            ]
                        ]
                    ]
                ])
                Z([
                    [7],
                    [3, 'isImage']
                ])
                Z([
                    [2, '&&'],
                    [
                        [12],
                        [
                            [6],
                            [
                                [7],
                                [3, '_']
                            ],
                            [3, 'isValidIconName']
                        ],
                        [
                            [5],
                            [
                                [7],
                                [3, 'name']
                            ]
                        ]
                    ],
                    [
                        [2, '!'],
                        [
                            [7],
                            [3, 'isImage']
                        ]
                    ]
                ])
            })(__WXML_GLOBAL__.ops_cached.$gwx_XC_2_1);
            return __WXML_GLOBAL__.ops_cached.$gwx_XC_2_1
        }
        __WXML_GLOBAL__.ops_set.$gwx_XC_2 = z;
        __WXML_GLOBAL__.ops_init.$gwx_XC_2 = true;
        var x = ['./miniprogram_npm/tdesign-miniprogram/icon/icon.wxml'];
        d_[x[0]] = {}
        var m0 = function(e, s, r, gg) {
            var z = gz$gwx_XC_2_1()
            var aVE = _mz(z, 'view', ['ariaHidden', 0, 'ariaLabel', 1, 'ariaRole', 1, 'bind:tap', 2, 'class', 3, 'style', 4], [], e, s, gg)
            var tWE = _v()
            _(aVE, tWE)
            if (_oz(z, 6, e, s, gg)) {
                tWE.wxVkey = 1
            }
            var eXE = _v()
            _(aVE, eXE)
            if (_oz(z, 7, e, s, gg)) {
                eXE.wxVkey = 1
            }
            tWE.wxXCkey = 1
            eXE.wxXCkey = 1
            _(r, aVE)
            return r
        }
        e_[x[0]] = {
            f: m0,
            j: [],
            i: [],
            ti: [],
            ic: []
        }
        if (path && e_[path]) {
            return function(env, dd, global) {
                $gwxc = 0;
                var root = {
                    "tag": "wx-page"
                };
                root.children = [];
                g = "$gwx_XC_2";
                var main = e_[path].f
                if (typeof global === "undefined") global = {};
                global.f = $gdc(f_[path], "", 1);
                try {
                    main(env, {}, root, global);
                    _tsd(root)
                } catch (err) {
                    console.log(err)
                };
                g = "";
                return root;
            }
        }
    }
}(__g.a, __g.b, __g.c, __g.d, __g.e, __g.f, __g.g, __g.h, __g.i, __g.j, __g.k, __g.l, __g.m, __g.n, __g.o, __g.p, __g.q, __g.r, __g.s, __g.t, __g.u, __g.v, __g.w, __g.x, __g.y, __g.z, __g.A, __g.B, __g.C, __g.D, __g.E, __g.F, __g.G, __g.H, __g.I, __g.J, __g.K, __g.L, __g.M, __g.N, __g.O, __g.P, __g.Q, __g.R, __g.S, __g.T, __g.U, __g.V, __g.W, __g.X, __g.Y, __g.Z, __g.aa);
if (__vd_version_info__.delayedGwx || false) $gwx_XC_2();
if (__vd_version_info__.delayedGwx) __wxAppCode__['miniprogram_npm/tdesign-miniprogram/icon/icon.wxml'] = [$gwx_XC_2, './miniprogram_npm/tdesign-miniprogram/icon/icon.wxml'];
else __wxAppCode__['miniprogram_npm/tdesign-miniprogram/icon/icon.wxml'] = $gwx_XC_2('./miniprogram_npm/tdesign-miniprogram/icon/icon.wxml');;
__wxRoute = "miniprogram_npm/tdesign-miniprogram/icon/icon";
__wxRouteBegin = true;
__wxAppCurrentFile__ = "miniprogram_npm/tdesign-miniprogram/icon/icon.js";
define("miniprogram_npm/tdesign-miniprogram/icon/icon.js", function(require, module, exports, window, document, frames, self, location, navigator, localStorage, history, Caches, screen, alert, confirm, prompt, XMLHttpRequest, WebSocket, Reporter, webkit, WeixinJSCore) {
    "use strict";
    var e = require("../../../@babel/runtime/helpers/interopRequireDefault").default;
    Object.defineProperty(exports, "__esModule", {
        value: !0
    }), exports.default = void 0;
    var t = require("../../../@babel/runtime/helpers/regeneratorRuntime"),
        r = require("../../../@babel/runtime/helpers/createClass"),
        n = require("../../../@babel/runtime/helpers/classCallCheck"),
        i = require("../../../@babel/runtime/helpers/possibleConstructorReturn"),
        o = require("../../../@babel/runtime/helpers/getPrototypeOf"),
        s = require("../../../@babel/runtime/helpers/inherits"),
        c = require("tslib"),
        a = require("../common/src/index"),
        u = e(require("../common/config")),
        l = e(require("./props")),
        f = require("../common/utils");
    var p = u.default.prefix,
        h = "".concat(p, "-icon"),
        d = function(e) {
            function a() {
                var e, r, s, u;
                return n(this, a), r = this, u = arguments, s = o(s = a), (e = i(r, function() {
                    if ("undefined" == typeof Reflect || !Reflect.construct) return !1;
                    if (Reflect.construct.sham) return !1;
                    if ("function" == typeof Proxy) return !0;
                    try {
                        return !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {})))
                    } catch (e) {
                        return !1
                    }
                }() ? Reflect.construct(s, u || [], o(r).constructor) : s.apply(r, u))).externalClasses = ["".concat(p, "-class")], e.properties = l.default, e.data = {
                    componentPrefix: p,
                    classPrefix: h,
                    isImage: !1,
                    iconStyle: void 0
                }, e.observers = {
                    "name, color, size, style": function() {
                        this.setIconStyle()
                    }
                }, e.methods = {
                    onTap: function(e) {
                        this.triggerEvent("click", e.detail)
                    },
                    setIconStyle: function() {
                        var e = this,
                            r = this.data,
                            n = r.name,
                            i = r.color,
                            o = r.size,
                            s = r.classPrefix,
                            a = -1 !== n.indexOf("/"),
                            u = (0, f.addUnit)(o),
                            l = i ? {
                                color: i
                            } : {},
                            p = o ? {
                                "font-size": u
                            } : {},
                            h = Object.assign(Object.assign({}, l), p);
                        this.setData({
                            isImage: a
                        }, (function() {
                            return (0, c.__awaiter)(e, void 0, void 0, t().mark((function e() {
                                var r;
                                return t().wrap((function(e) {
                                    for (;;) switch (e.prev = e.next) {
                                        case 0:
                                            if (!a) {
                                                e.next = 2;
                                                break
                                            }
                                            if (r = u) {
                                                e.next = 1;
                                                break
                                            }
                                            return e.next = 1, (0, f.getRect)(this, ".".concat(s)).then((function(e) {
                                                r = (0, f.addUnit)(null == e ? void 0 : e.height)
                                            })).catch((function() {}));
                                        case 1:
                                            h.width = r, h.height = r;
                                        case 2:
                                            this.setData({
                                                iconStyle: "".concat((0, f.styles)(h))
                                            });
                                        case 3:
                                        case "end":
                                            return e.stop()
                                    }
                                }), e, this)
                            })))
                        }))
                    }
                }, e
            }
            return s(a, e), r(a)
        }(a.SuperComponent);
    d = (0, c.__decorate)([(0, a.wxComponent)()], d);
    exports.default = d;
}, {
    isPage: false,
    isComponent: true,
    currentFile: 'miniprogram_npm/tdesign-miniprogram/icon/icon.js'
});
require("miniprogram_npm/tdesign-miniprogram/icon/icon.js");