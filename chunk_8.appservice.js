$gwx_XC_8 = function(_, _v, _n, _p, _s, _wp, _wl, $gwn, $gwl, $gwh, wh, $gstack, $gwrt, gra, grb, TestTest, wfor, _ca, _da, _r, _rz, _o, _oz, _1, _1z, _2, _2z, _m, _mz, nv_getDate, nv_getRegExp, nv_console, nv_parseInt, nv_parseFloat, nv_isNaN, nv_isFinite, nv_decodeURI, nv_decodeURIComponent, nv_encodeURI, nv_encodeURIComponent, $gdc, nv_JSON, _af, _gv, _ai, _grp, _gd, _gapi, $ixc, _ic, _w, _ev, _tsd) {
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
        var z = __WXML_GLOBAL__.ops_set.$gwx_XC_8 || [];

        function gz$gwx_XC_8_1() {
            if (__WXML_GLOBAL__.ops_cached.$gwx_XC_8_1) return __WXML_GLOBAL__.ops_cached.$gwx_XC_8_1
            __WXML_GLOBAL__.ops_cached.$gwx_XC_8_1 = [];
            (function(z) {
                var a = 11;

                function Z(ops) {
                    z.push(ops)
                }
                Z([3, 'detail-page'])
                Z([3, '返回'])
                Z([3, 'goBack'])
                Z([3, 'header-back'])
                Z([3, 'chevron-left'])
                Z([3, '38rpx'])
                Z([3, 'detail-content'])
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
                    [3, 'errorMessage']
                ])
                Z([3, 'error-circle'])
                Z([3, '52rpx'])
                Z([
                    [7],
                    [3, 'post']
                ])
                Z([
                    [2, '&&'],
                    [
                        [6],
                        [
                            [7],
                            [3, 'post']
                        ],
                        [3, 'isBuild']
                    ],
                    [
                        [6],
                        [
                            [7],
                            [3, 'activeHighlights']
                        ],
                        [3, 'length']
                    ]
                ])
                Z([3, 'info-card'])
                Z([3, 'reaction-actions'])
                Z([3, 'toggleLike'])
                Z([a, [3, 'reaction-button '],
                    [
                        [2, '?:'],
                        [
                            [6],
                            [
                                [7],
                                [3, 'post']
                            ],
                            [3, 'liked']
                        ],
                        [1, 'is-active'],
                        [1, '']
                    ],
                    [3, ' '],
                    [
                        [2, '?:'],
                        [
                            [7],
                            [3, 'reactionLoading']
                        ],
                        [1, 'is-busy'],
                        [1, '']
                    ]
                ])
                Z([
                    [2, '?:'],
                    [
                        [6],
                        [
                            [7],
                            [3, 'post']
                        ],
                        [3, 'liked']
                    ],
                    [1, 'heart-filled'],
                    [1, 'heart']
                ])
                Z([3, '30rpx'])
                Z([3, 'toggleFavorite'])
                Z([a, z[17][1],
                    [
                        [2, '?:'],
                        [
                            [6],
                            [
                                [7],
                                [3, 'post']
                            ],
                            [3, 'favorited']
                        ],
                        [1, 'is-active'],
                        [1, '']
                    ], z[17][3], z[17][4]
                ])
                Z([
                    [2, '?:'],
                    [
                        [6],
                        [
                            [7],
                            [3, 'post']
                        ],
                        [3, 'favorited']
                    ],
                    [1, 'bookmark-filled'],
                    [1, 'bookmark']
                ])
                Z(z[19])
                Z([
                    [6],
                    [
                        [7],
                        [3, 'post']
                    ],
                    [3, 'body']
                ])
                Z([
                    [6],
                    [
                        [7],
                        [3, 'post']
                    ],
                    [3, 'isBuild']
                ])
                Z([
                    [6],
                    [
                        [6],
                        [
                            [7],
                            [3, 'post']
                        ],
                        [3, 'pieces']
                    ],
                    [3, 'length']
                ])
                Z(z[25])
                Z([3, 'copyCommunityUrl'])
                Z([3, 'community-button'])
                Z([3, 'link'])
                Z(z[19])
            })(__WXML_GLOBAL__.ops_cached.$gwx_XC_8_1);
            return __WXML_GLOBAL__.ops_cached.$gwx_XC_8_1
        }
        __WXML_GLOBAL__.ops_set.$gwx_XC_8 = z;
        __WXML_GLOBAL__.ops_init.$gwx_XC_8 = true;
        var x = ['./pages/workshop/detail/detail.wxml'];
        d_[x[0]] = {}
        var m0 = function(e, s, r, gg) {
            var z = gz$gwx_XC_8_1()
            var cOI = _n('view')
            _rz(z, cOI, 'class', 0, e, s, gg)
            var oPI = _mz(z, 'view', ['ariaLabel', 1, 'bindtap', 1, 'class', 2], [], e, s, gg)
            var lQI = _mz(z, 't-icon', ['name', 4, 'size', 1], [], e, s, gg)
            _(oPI, lQI)
            _(cOI, oPI)
            var aRI = _mz(z, 'view', ['class', 6, 'style', 1], [], e, s, gg)
            var tSI = _v()
            _(aRI, tSI)
            if (_oz(z, 8, e, s, gg)) {
                tSI.wxVkey = 1
            } else if (_oz(z, 9, e, s, gg)) {
                tSI.wxVkey = 2
                var eTI = _mz(z, 't-icon', ['name', 10, 'size', 1], [], e, s, gg)
                _(tSI, eTI)
            } else if (_oz(z, 12, e, s, gg)) {
                tSI.wxVkey = 3
                var bUI = _v()
                _(tSI, bUI)
                if (_oz(z, 13, e, s, gg)) {
                    bUI.wxVkey = 1
                }
                var oXI = _n('view')
                _rz(z, oXI, 'class', 14, e, s, gg)
                var cZI = _n('view')
                _rz(z, cZI, 'class', 15, e, s, gg)
                var h1I = _mz(z, 'view', ['bindtap', 16, 'class', 1], [], e, s, gg)
                var o2I = _mz(z, 't-icon', ['name', 18, 'size', 1], [], e, s, gg)
                _(h1I, o2I)
                _(cZI, h1I)
                var c3I = _mz(z, 'view', ['bindtap', 20, 'class', 1], [], e, s, gg)
                var o4I = _mz(z, 't-icon', ['name', 22, 'size', 1], [], e, s, gg)
                _(c3I, o4I)
                _(cZI, c3I)
                _(oXI, cZI)
                var fYI = _v()
                _(oXI, fYI)
                if (_oz(z, 24, e, s, gg)) {
                    fYI.wxVkey = 1
                }
                fYI.wxXCkey = 1
                _(tSI, oXI)
                var oVI = _v()
                _(tSI, oVI)
                if (_oz(z, 25, e, s, gg)) {
                    oVI.wxVkey = 1
                }
                var xWI = _v()
                _(tSI, xWI)
                if (_oz(z, 26, e, s, gg)) {
                    xWI.wxVkey = 1
                    var l5I = _v()
                    _(xWI, l5I)
                    if (_oz(z, 27, e, s, gg)) {
                        l5I.wxVkey = 1
                    }
                    l5I.wxXCkey = 1
                }
                var a6I = _mz(z, 'view', ['bindtap', 28, 'class', 1], [], e, s, gg)
                var t7I = _mz(z, 't-icon', ['name', 30, 'size', 1], [], e, s, gg)
                _(a6I, t7I)
                _(tSI, a6I)
                bUI.wxXCkey = 1
                oVI.wxXCkey = 1
                xWI.wxXCkey = 1
            }
            tSI.wxXCkey = 1
            tSI.wxXCkey = 3
            tSI.wxXCkey = 3
            _(cOI, aRI)
            _(r, cOI)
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
                g = "$gwx_XC_8";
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
if (__vd_version_info__.delayedGwx || false) $gwx_XC_8();
if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/workshop/detail/detail.wxml'] = [$gwx_XC_8, './pages/workshop/detail/detail.wxml'];
else __wxAppCode__['pages/workshop/detail/detail.wxml'] = $gwx_XC_8('./pages/workshop/detail/detail.wxml');;
__wxRoute = "pages/workshop/detail/detail";
__wxRouteBegin = true;
__wxAppCurrentFile__ = "pages/workshop/detail/detail.js";
define("pages/workshop/detail/detail.js", function(require, module, exports, window, document, frames, self, location, navigator, localStorage, history, Caches, screen, alert, confirm, prompt, XMLHttpRequest, WebSocket, Reporter, webkit, WeixinJSCore) {
    "use strict";
    var e = require("../../../@babel/runtime/helpers/defineProperty"),
        t = require("../../../@babel/runtime/helpers/regeneratorRuntime"),
        i = require("../../../@babel/runtime/helpers/asyncToGenerator"),
        a = require("../../../AEFE2B3625E27CECC8984331BA662453.js");
    Page({
        data: {
            loading: !0,
            errorMessage: "",
            post: null,
            activePieceKey: "",
            activePieceName: "",
            activeHighlights: [],
            highlightDense: !1,
            scrollIntoView: "",
            reactionLoading: "",
            barTop: 0,
            barHeight: 44,
            headerRight: 112
        },
        onLoad: function(e) {
            this.identifier = String(e.identifier || ""), this.initLayout(), this.loadPost().catch((function() {}))
        },
        initLayout: function() {
            try {
                var e = wx.getWindowInfo ? wx.getWindowInfo() : wx.getSystemInfoSync(),
                    t = wx.getMenuButtonBoundingClientRect && wx.getMenuButtonBoundingClientRect(),
                    i = e.statusBarHeight || 0,
                    a = t && t.height ? t.height : 32,
                    o = t && t.top ? t.top : i + 6,
                    r = a + 2 * Math.max(4, o - i),
                    n = t && "number" == typeof t.left ? Math.max(104, e.windowWidth - t.left + 12) : 112;
                this.setData({
                    barTop: i,
                    barHeight: r,
                    headerRight: n
                })
            } catch (e) {
                console.warn("[workshop-detail] layout fallback", e)
            }
        },
        loadPost: function() {
            var e = this;
            return i(t().mark((function i() {
                var o, r, n, s, c;
                return t().wrap((function(t) {
                    for (;;) switch (t.prev = t.next) {
                        case 0:
                            if (e.identifier) {
                                t.next = 1;
                                break
                            }
                            return e.setData({
                                loading: !1,
                                errorMessage: "缺少工坊作品编号"
                            }), t.abrupt("return", null);
                        case 1:
                            if (!(o = (0, a.getCachedWorkshopPost)(e.identifier)) || o.isBuild && !Array.isArray(o.highlightMarkers)) {
                                t.next = 3;
                                break
                            }
                            return t.next = 2, (0, a.resolveWorkshopPieceNames)(o);
                        case 2:
                            return r = t.sent, (0, a.cacheWorkshopPost)(r), e.setData({
                                loading: !1,
                                post: r,
                                activePieceKey: "",
                                activePieceName: "",
                                activeHighlights: [],
                                highlightDense: !1
                            }), t.abrupt("return", r);
                        case 3:
                            return e.setData({
                                loading: !0,
                                errorMessage: ""
                            }), t.prev = 4, t.next = 5, (0, a.fetchWorkshopPost)(e.identifier);
                        case 5:
                            return n = t.sent, t.next = 6, (0, a.resolveWorkshopPieceNames)(n);
                        case 6:
                            return s = t.sent, (0, a.cacheWorkshopPost)(s), e.setData({
                                loading: !1,
                                post: s,
                                activePieceKey: "",
                                activePieceName: "",
                                activeHighlights: [],
                                highlightDense: !1
                            }), t.abrupt("return", s);
                        case 7:
                            throw t.prev = 7, c = t.catch(4), console.error("[workshop-detail] load failed", c), e.setData({
                                loading: !1,
                                errorMessage: c.message || "工坊作品加载失败"
                            }), c;
                        case 8:
                        case "end":
                            return t.stop()
                    }
                }), i, null, [
                    [4, 7]
                ])
            })))()
        },
        goBack: function() {
            getCurrentPages().length > 1 ? wx.navigateBack() : wx.switchTab({
                url: "/pages/workshop/workshop"
            })
        },
        copyCommunityUrl: function() {
            this.data.post && wx.setClipboardData({
                data: "https://cm.pktgf.top/posts/".concat(this.data.post.id),
                success: function() {
                    wx.showToast({
                        title: "社区页面地址已复制",
                        icon: "none"
                    })
                }
            })
        },
        retry: function() {
            this.loadPost().catch((function() {}))
        },
        toggleLike: function() {
            this.toggleReaction("like")
        },
        toggleFavorite: function() {
            this.toggleReaction("favorite")
        },
        toggleReaction: function(o) {
            var r = this;
            return i(t().mark((function i() {
                var n, s, c, h, g;
                return t().wrap((function(t) {
                    for (;;) switch (t.prev = t.next) {
                        case 0:
                            if ((n = r.data.post) && !r.data.reactionLoading) {
                                t.next = 1;
                                break
                            }
                            return t.abrupt("return");
                        case 1:
                            return r.setData({
                                reactionLoading: o
                            }), t.prev = 2, t.next = 3, (0, a.toggleWorkshopReaction)(n.id, o);
                        case 3:
                            s = t.sent, c = "favorite" === o ? "favoriteCount" : "likeCount", h = e(e({
                                reactionLoading: ""
                            }, "post.".concat("favorite" === o ? "favorited" : "liked"), !0 === s.active), "post.".concat(c), Math.max(0, Number(s.count) || 0)), r.setData(h, (function() {
                                (0, a.cacheWorkshopPost)(r.data.post), (0, a.markWorkshopRefreshNeeded)()
                            })), t.next = 5;
                            break;
                        case 4:
                            t.prev = 4, g = t.catch(2), r.setData({
                                reactionLoading: ""
                            }), wx.showToast({
                                title: g.message || "操作失败，请稍后再试",
                                icon: "none"
                            });
                        case 5:
                        case "end":
                            return t.stop()
                    }
                }), i, null, [
                    [2, 4]
                ])
            })))()
        },
        toggleBuildPieceHighlight: function(e) {
            var t = this,
                i = this.data.post;
            if (i && i.isBuild) {
                var a = String(e.currentTarget.dataset.key || "");
                if (a)
                    if (a !== this.data.activePieceKey) {
                        var o = (i.pieces || []).find((function(e) {
                                return e.key === a
                            })),
                            r = (i.highlightMarkers || []).filter((function(e) {
                                return e.pieceKey === a
                            }));
                        r.length ? this.setData({
                            scrollIntoView: ""
                        }, (function() {
                            t.setData({
                                activePieceKey: a,
                                activePieceName: o ? o.name : "",
                                activeHighlights: r,
                                highlightDense: r.length > 24,
                                scrollIntoView: "work-preview"
                            })
                        })) : wx.showToast({
                            title: "该素材没有可用的定位信息",
                            icon: "none"
                        })
                    } else this.setData({
                        activePieceKey: "",
                        activePieceName: "",
                        activeHighlights: [],
                        highlightDense: !1
                    })
            }
        },
        onShareAppMessage: function() {
            var e = this.data.post;
            return {
                title: e ? "".concat(e.authorName, " 的").concat(e.workTypeText, "：").concat(e.title) : "皮卡堂工坊作品",
                path: "/pages/workshop/detail/detail?identifier=".concat(encodeURIComponent(this.identifier || ""))
            }
        }
    });
}, {
    isPage: true,
    isComponent: true,
    currentFile: 'pages/workshop/detail/detail.js'
});
require("pages/workshop/detail/detail.js");