$gwx_XC_6 = function(_, _v, _n, _p, _s, _wp, _wl, $gwn, $gwl, $gwh, wh, $gstack, $gwrt, gra, grb, TestTest, wfor, _ca, _da, _r, _rz, _o, _oz, _1, _1z, _2, _2z, _m, _mz, nv_getDate, nv_getRegExp, nv_console, nv_parseInt, nv_parseFloat, nv_isNaN, nv_isFinite, nv_decodeURI, nv_decodeURIComponent, nv_encodeURI, nv_encodeURIComponent, $gdc, nv_JSON, _af, _gv, _ai, _grp, _gd, _gapi, $ixc, _ic, _w, _ev, _tsd) {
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
        var z = __WXML_GLOBAL__.ops_set.$gwx_XC_6 || [];

        function gz$gwx_XC_6_1() {
            if (__WXML_GLOBAL__.ops_cached.$gwx_XC_6_1) return __WXML_GLOBAL__.ops_cached.$gwx_XC_6_1
            __WXML_GLOBAL__.ops_cached.$gwx_XC_6_1 = [];
            (function(z) {
                var a = 11;

                function Z(ops) {
                    z.push(ops)
                }
                Z([3, 'me-content'])
                Z([a, [3, 'padding-top:'],
                    [
                        [2, '+'],
                        [
                            [2, '+'],
                            [
                                [7],
                                [3, 'barTop']
                            ],
                            [
                                [7],
                                [3, 'barHeight']
                            ]
                        ],
                        [1, 22]
                    ],
                    [3, 'px;']
                ])
                Z([
                    [7],
                    [3, 'loading']
                ])
                Z([
                    [7],
                    [3, 'account']
                ])
                Z([3, 'profile-card'])
                Z([3, 'user-circle'])
                Z([3, '62rpx'])
                Z([
                    [6],
                    [
                        [7],
                        [3, 'account']
                    ],
                    [3, 'isOAuthBound']
                ])
                Z([3, 'openAccount'])
                Z([3, 'account-action'])
                Z([3, 'chevron-right'])
                Z([3, '30rpx'])
                Z([
                    [7],
                    [3, 'errorMessage']
                ])
                Z([3, 'error-circle'])
                Z([3, '48rpx'])
                Z([3, 'menu-card'])
                Z([3, 'openOutfit'])
                Z([3, 'menu-item'])
                Z([3, 'bookmark'])
                Z([3, '36rpx'])
                Z(z[10])
                Z([3, '31rpx'])
                Z([3, 'openPets'])
                Z(z[17])
                Z([3, 'heart'])
                Z(z[19])
                Z(z[10])
                Z(z[21])
                Z(z[8])
                Z(z[17])
                Z([3, 'lock-on'])
                Z(z[19])
                Z(z[10])
                Z(z[21])
            })(__WXML_GLOBAL__.ops_cached.$gwx_XC_6_1);
            return __WXML_GLOBAL__.ops_cached.$gwx_XC_6_1
        }
        __WXML_GLOBAL__.ops_set.$gwx_XC_6 = z;
        __WXML_GLOBAL__.ops_init.$gwx_XC_6 = true;
        var x = ['./pages/me/me.wxml'];
        d_[x[0]] = {}
        var m0 = function(e, s, r, gg) {
            var z = gz$gwx_XC_6_1()
            var tMH = _mz(z, 'view', ['class', 0, 'style', 1], [], e, s, gg)
            var eNH = _v()
            _(tMH, eNH)
            if (_oz(z, 2, e, s, gg)) {
                eNH.wxVkey = 1
            } else if (_oz(z, 3, e, s, gg)) {
                eNH.wxVkey = 2
                var bOH = _n('view')
                _rz(z, bOH, 'class', 4, e, s, gg)
                var xQH = _mz(z, 't-icon', ['name', 5, 'size', 1], [], e, s, gg)
                _(bOH, xQH)
                var oPH = _v()
                _(bOH, oPH)
                if (_oz(z, 7, e, s, gg)) {
                    oPH.wxVkey = 1
                }
                var oRH = _mz(z, 'view', ['bindtap', 8, 'class', 1], [], e, s, gg)
                var fSH = _mz(z, 't-icon', ['name', 10, 'size', 1], [], e, s, gg)
                _(oRH, fSH)
                _(bOH, oRH)
                oPH.wxXCkey = 1
                _(eNH, bOH)
            } else if (_oz(z, 12, e, s, gg)) {
                eNH.wxVkey = 3
                var cTH = _mz(z, 't-icon', ['name', 13, 'size', 1], [], e, s, gg)
                _(eNH, cTH)
            }
            var hUH = _n('view')
            _rz(z, hUH, 'class', 15, e, s, gg)
            var oVH = _mz(z, 'view', ['bindtap', 16, 'class', 1], [], e, s, gg)
            var cWH = _mz(z, 't-icon', ['name', 18, 'size', 1], [], e, s, gg)
            _(oVH, cWH)
            var oXH = _mz(z, 't-icon', ['name', 20, 'size', 1], [], e, s, gg)
            _(oVH, oXH)
            _(hUH, oVH)
            var lYH = _mz(z, 'view', ['bindtap', 22, 'class', 1], [], e, s, gg)
            var aZH = _mz(z, 't-icon', ['name', 24, 'size', 1], [], e, s, gg)
            _(lYH, aZH)
            var t1H = _mz(z, 't-icon', ['name', 26, 'size', 1], [], e, s, gg)
            _(lYH, t1H)
            _(hUH, lYH)
            var e2H = _mz(z, 'view', ['bindtap', 28, 'class', 1], [], e, s, gg)
            var b3H = _mz(z, 't-icon', ['name', 30, 'size', 1], [], e, s, gg)
            _(e2H, b3H)
            var o4H = _mz(z, 't-icon', ['name', 32, 'size', 1], [], e, s, gg)
            _(e2H, o4H)
            _(hUH, e2H)
            _(tMH, hUH)
            eNH.wxXCkey = 1
            eNH.wxXCkey = 3
            eNH.wxXCkey = 3
            _(r, tMH)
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
                g = "$gwx_XC_6";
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
if (__vd_version_info__.delayedGwx || false) $gwx_XC_6();
if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/me/me.wxml'] = [$gwx_XC_6, './pages/me/me.wxml'];
else __wxAppCode__['pages/me/me.wxml'] = $gwx_XC_6('./pages/me/me.wxml');;
__wxRoute = "pages/me/me";
__wxRouteBegin = true;
__wxAppCurrentFile__ = "pages/me/me.js";
define("pages/me/me.js", function(require, module, exports, window, document, frames, self, location, navigator, localStorage, history, Caches, screen, alert, confirm, prompt, XMLHttpRequest, WebSocket, Reporter, webkit, WeixinJSCore) {
    "use strict";
    var t = require("../../@babel/runtime/helpers/regeneratorRuntime"),
        e = require("../../@babel/runtime/helpers/asyncToGenerator"),
        n = require("../../68EE835125E27CEC0E88EB5631452453.js");
    Page({
        data: {
            loading: !0,
            refreshing: !1,
            errorMessage: "",
            account: null,
            accountCode: "",
            barTop: 0,
            barHeight: 44,
            headerRight: 112
        },
        onLoad: function() {
            this.initLayout()
        },
        onShow: function() {
            this.syncTabBar(), this.loadAccount(Boolean(this.data.account)).catch((function() {}))
        },
        onPullDownRefresh: function() {
            this.loadAccount(!0).catch((function() {})).finally((function() {
                return wx.stopPullDownRefresh()
            }))
        },
        initLayout: function() {
            try {
                var t = wx.getWindowInfo ? wx.getWindowInfo() : wx.getSystemInfoSync(),
                    e = wx.getMenuButtonBoundingClientRect && wx.getMenuButtonBoundingClientRect(),
                    n = t.statusBarHeight || 0,
                    a = e && e.height ? e.height : 32,
                    o = e && e.top ? e.top : n + 6,
                    r = a + 2 * Math.max(4, o - n),
                    c = e && "number" == typeof e.left ? Math.max(104, t.windowWidth - e.left + 12) : 112;
                this.setData({
                    barTop: n,
                    barHeight: r,
                    headerRight: c
                })
            } catch (t) {
                console.warn("[me] layout fallback", t)
            }
        },
        syncTabBar: function() {
            if ("function" == typeof this.getTabBar) {
                var t = this.getTabBar();
                t && t.setData({
                    selected: 2
                })
            }
        },
        loadAccount: function(a) {
            var o = this;
            return e(t().mark((function r() {
                return t().wrap((function(r) {
                    for (;;) switch (r.prev = r.next) {
                        case 0:
                            if (!o.accountRequest) {
                                r.next = 1;
                                break
                            }
                            return r.abrupt("return", o.accountRequest);
                        case 1:
                            return o.setData({
                                loading: !o.data.account,
                                refreshing: Boolean(o.data.account),
                                errorMessage: ""
                            }), o.accountRequest = e(t().mark((function e() {
                                var r, c;
                                return t().wrap((function(t) {
                                    for (;;) switch (t.prev = t.next) {
                                        case 0:
                                            return t.prev = 0, t.next = 1, (0, n.ensureMiniProgramAccount)({
                                                force: a
                                            });
                                        case 1:
                                            return r = t.sent, o.setData({
                                                account: r,
                                                accountCode: r && r.id ? r.id.slice(-8).toUpperCase() : "",
                                                loading: !1,
                                                refreshing: !1
                                            }), t.abrupt("return", r);
                                        case 2:
                                            throw t.prev = 2, c = t.catch(0), console.error("[me] account load failed", c), o.setData({
                                                loading: !1,
                                                refreshing: !1,
                                                errorMessage: c.message || "账户加载失败"
                                            }), c;
                                        case 3:
                                            return t.prev = 3, o.accountRequest = null, t.finish(3);
                                        case 4:
                                        case "end":
                                            return t.stop()
                                    }
                                }), e, null, [
                                    [0, 2, 3, 4]
                                ])
                            })))(), r.abrupt("return", o.accountRequest);
                        case 2:
                        case "end":
                            return r.stop()
                    }
                }), r)
            })))()
        },
        openAccount: function() {
            wx.navigateTo({
                url: "/pages/account/account"
            })
        },
        openOutfit: function() {
            wx.navigateTo({
                url: "/pages/outfit/outfit"
            })
        },
        openPets: function() {
            wx.navigateTo({
                url: "/pages/pets/pets"
            })
        },
        retryAccount: function() {
            this.loadAccount(!0).catch((function() {}))
        },
        copyAccountCode: function() {
            this.data.accountCode && wx.setClipboardData({
                data: this.data.accountCode
            })
        }
    });
}, {
    isPage: true,
    isComponent: true,
    currentFile: 'pages/me/me.js'
});
require("pages/me/me.js");