$gwx_XC_4 = function(_, _v, _n, _p, _s, _wp, _wl, $gwn, $gwl, $gwh, wh, $gstack, $gwrt, gra, grb, TestTest, wfor, _ca, _da, _r, _rz, _o, _oz, _1, _1z, _2, _2z, _m, _mz, nv_getDate, nv_getRegExp, nv_console, nv_parseInt, nv_parseFloat, nv_isNaN, nv_isFinite, nv_decodeURI, nv_decodeURIComponent, nv_encodeURI, nv_encodeURIComponent, $gdc, nv_JSON, _af, _gv, _ai, _grp, _gd, _gapi, $ixc, _ic, _w, _ev, _tsd) {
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
        var z = __WXML_GLOBAL__.ops_set.$gwx_XC_4 || [];

        function gz$gwx_XC_4_1() {
            if (__WXML_GLOBAL__.ops_cached.$gwx_XC_4_1) return __WXML_GLOBAL__.ops_cached.$gwx_XC_4_1
            __WXML_GLOBAL__.ops_cached.$gwx_XC_4_1 = [];
            (function(z) {
                var a = 11;

                function Z(ops) {
                    z.push(ops)
                }
                Z([
                    [7],
                    [3, 'loading']
                ])
                Z([
                    [9],
                    [
                        [8], 'barTop', [
                            [7],
                            [3, 'barTop']
                        ]
                    ],
                    [
                        [8], 'barHeight', [
                            [7],
                            [3, 'barHeight']
                        ]
                    ]
                ])
                Z([3, 'skeleton'])
                Z([3, 'home-content'])
                Z([3, 'goToMatch'])
                Z([3, 'hero-button'])
                Z([3, 'hero-button--pressed'])
                Z([3, 'palette-1'])
                Z([3, '34rpx'])
                Z([3, 'hero-button-arrow'])
                Z([3, 'chevron-right'])
                Z([3, '30rpx'])
                Z([3, 'feature-strip'])
                Z([3, 'image-1'])
                Z([3, '28rpx'])
                Z([3, 'bookmark'])
                Z(z[14])
                Z([3, 'gesture-click'])
                Z(z[14])
                Z([3, 'tool-grid'])
                Z(z[4])
                Z([3, 'tool-card tool-card--outfit'])
                Z([3, 'tool-card--pressed'])
                Z(z[7])
                Z([3, '46rpx'])
                Z(z[10])
                Z(z[8])
                Z([3, 'goToInteraction'])
                Z([3, 'tool-card tool-card--interaction'])
                Z(z[22])
                Z([3, 'gamepad-1'])
                Z(z[24])
                Z(z[10])
                Z(z[8])
                Z([3, 'goToPets'])
                Z([3, 'tool-card tool-card--pet'])
                Z(z[22])
                Z([3, 'heart'])
                Z(z[24])
                Z(z[10])
                Z(z[8])
                Z([3, 'lightbulb'])
                Z(z[8])
            })(__WXML_GLOBAL__.ops_cached.$gwx_XC_4_1);
            return __WXML_GLOBAL__.ops_cached.$gwx_XC_4_1
        }
        __WXML_GLOBAL__.ops_set.$gwx_XC_4 = z;
        __WXML_GLOBAL__.ops_init.$gwx_XC_4 = true;
        var x = ['./pages/index/index.wxml', 'index.skeleton.wxml'];
        d_[x[0]] = {}
        var m0 = function(e, s, r, gg) {
            var z = gz$gwx_XC_4_1()
            var lMF = e_[x[0]].i
            _ai(lMF, x[1], e_, x[0], 1, 1)
            var aNF = _v()
            _(r, aNF)
            if (_oz(z, 0, e, s, gg)) {
                aNF.wxVkey = 1
                var tOF = _v()
                _(aNF, tOF)
                var ePF = _oz(z, 2, e, s, gg)
                var bQF = _gd(x[0], ePF, e_, d_)
                if (bQF) {
                    var oRF = _1z(z, 1, e, s, gg) || {}
                    var cur_globalf = gg.f
                    tOF.wxXCkey = 3
                    bQF(oRF, oRF, tOF, gg)
                    gg.f = cur_globalf
                } else _w(ePF, x[0], 1, 48)
            } else {
                aNF.wxVkey = 2
                var xSF = _n('view')
                _rz(z, xSF, 'class', 3, e, s, gg)
                var oTF = _mz(z, 'view', ['bindtap', 4, 'class', 1, 'hoverClass', 2], [], e, s, gg)
                var fUF = _mz(z, 't-icon', ['name', 7, 'size', 1], [], e, s, gg)
                _(oTF, fUF)
                var cVF = _mz(z, 't-icon', ['class', 9, 'name', 1, 'size', 2], [], e, s, gg)
                _(oTF, cVF)
                _(xSF, oTF)
                var hWF = _n('view')
                _rz(z, hWF, 'class', 12, e, s, gg)
                var oXF = _mz(z, 't-icon', ['name', 13, 'size', 1], [], e, s, gg)
                _(hWF, oXF)
                var cYF = _mz(z, 't-icon', ['name', 15, 'size', 1], [], e, s, gg)
                _(hWF, cYF)
                var oZF = _mz(z, 't-icon', ['name', 17, 'size', 1], [], e, s, gg)
                _(hWF, oZF)
                _(xSF, hWF)
                var l1F = _n('view')
                _rz(z, l1F, 'class', 19, e, s, gg)
                var a2F = _mz(z, 'view', ['bindtap', 20, 'class', 1, 'hoverClass', 2], [], e, s, gg)
                var t3F = _mz(z, 't-icon', ['name', 23, 'size', 1], [], e, s, gg)
                _(a2F, t3F)
                var e4F = _mz(z, 't-icon', ['name', 25, 'size', 1], [], e, s, gg)
                _(a2F, e4F)
                _(l1F, a2F)
                var b5F = _mz(z, 'view', ['bindtap', 27, 'class', 1, 'hoverClass', 2], [], e, s, gg)
                var o6F = _mz(z, 't-icon', ['name', 30, 'size', 1], [], e, s, gg)
                _(b5F, o6F)
                var x7F = _mz(z, 't-icon', ['name', 32, 'size', 1], [], e, s, gg)
                _(b5F, x7F)
                _(l1F, b5F)
                var o8F = _mz(z, 'view', ['bindtap', 34, 'class', 1, 'hoverClass', 2], [], e, s, gg)
                var f9F = _mz(z, 't-icon', ['name', 37, 'size', 1], [], e, s, gg)
                _(o8F, f9F)
                var c0F = _mz(z, 't-icon', ['name', 39, 'size', 1], [], e, s, gg)
                _(o8F, c0F)
                _(l1F, o8F)
                _(xSF, l1F)
                var hAG = _mz(z, 't-icon', ['name', 41, 'size', 1], [], e, s, gg)
                _(xSF, hAG)
                _(aNF, xSF)
            }
            aNF.wxXCkey = 1
            aNF.wxXCkey = 3
            lMF.pop()
            return r
        }
        e_[x[0]] = {
            f: m0,
            j: [],
            i: [],
            ti: [x[1]],
            ic: []
        }
        if (path && e_[path]) {
            return function(env, dd, global) {
                $gwxc = 0;
                var root = {
                    "tag": "wx-page"
                };
                root.children = [];
                g = "$gwx_XC_4";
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
if (__vd_version_info__.delayedGwx || false) $gwx_XC_4();
if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/index/index.wxml'] = [$gwx_XC_4, './pages/index/index.wxml'];
else __wxAppCode__['pages/index/index.wxml'] = $gwx_XC_4('./pages/index/index.wxml');;
__wxRoute = "pages/index/index";
__wxRouteBegin = true;
__wxAppCurrentFile__ = "pages/index/index.js";
define("pages/index/index.js", function(require, module, exports, window, document, frames, self, location, navigator, localStorage, history, Caches, screen, alert, confirm, prompt, XMLHttpRequest, WebSocket, Reporter, webkit, WeixinJSCore) {
    "use strict";
    Page({
        data: {
            loading: !0,
            barTop: 0,
            barHeight: 44,
            headerRight: 112
        },
        onLoad: function() {
            var t = this;
            this.bootStartedAt = Date.now(), this.initLayout(), this.bootFallbackTimer = setTimeout((function() {
                return t.finishBoot()
            }), 1200)
        },
        onReady: function() {
            var t = this;
            wx.nextTick((function() {
                var o = Date.now() - t.bootStartedAt;
                t.bootReadyTimer = setTimeout((function() {
                    return t.finishBoot()
                }), Math.max(0, 320 - o))
            }))
        },
        onShow: function() {
            this.syncTabBar(0)
        },
        onUnload: function() {
            clearTimeout(this.bootFallbackTimer), clearTimeout(this.bootReadyTimer)
        },
        initLayout: function() {
            try {
                var t = wx.getWindowInfo ? wx.getWindowInfo() : wx.getSystemInfoSync(),
                    o = wx.getMenuButtonBoundingClientRect && wx.getMenuButtonBoundingClientRect(),
                    e = t.statusBarHeight || 0,
                    i = o && o.height ? o.height : 32,
                    n = o && o.top ? o.top : e + 6,
                    a = i + 2 * Math.max(4, n - e),
                    r = o && "number" == typeof o.left ? Math.max(104, t.windowWidth - o.left + 12) : 112;
                this.setData({
                    barTop: e,
                    barHeight: a,
                    headerRight: r
                })
            } catch (t) {
                console.warn("首页布局初始化失败，使用默认尺寸", t)
            }
        },
        finishBoot: function() {
            this.data.loading && (clearTimeout(this.bootFallbackTimer), clearTimeout(this.bootReadyTimer), this.setData({
                loading: !1
            }))
        },
        syncTabBar: function(t) {
            if ("function" == typeof this.getTabBar) {
                var o = this.getTabBar();
                o && o.setData({
                    selected: t
                })
            }
        },
        goToMatch: function() {
            wx.navigateTo({
                url: "/pages/outfit/outfit"
            })
        },
        goToInteraction: function() {
            wx.navigateTo({
                url: "/pages/interaction/interaction"
            })
        },
        goToPets: function() {
            wx.navigateTo({
                url: "/pages/pets/pets"
            })
        },
        onShareAppMessage: function() {
            return {
                title: "皮卡堂工坊 - 自由搭配，创意无限",
                path: "/pages/index/index"
            }
        },
        onShareTimeline: function() {
            return {
                title: "皮卡堂工坊 - 自由搭配，创意无限"
            }
        }
    });
}, {
    isPage: true,
    isComponent: true,
    currentFile: 'pages/index/index.js'
});
require("pages/index/index.js");