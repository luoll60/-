$gwx_XC_9 = function(_, _v, _n, _p, _s, _wp, _wl, $gwn, $gwl, $gwh, wh, $gstack, $gwrt, gra, grb, TestTest, wfor, _ca, _da, _r, _rz, _o, _oz, _1, _1z, _2, _2z, _m, _mz, nv_getDate, nv_getRegExp, nv_console, nv_parseInt, nv_parseFloat, nv_isNaN, nv_isFinite, nv_decodeURI, nv_decodeURIComponent, nv_encodeURI, nv_encodeURIComponent, $gdc, nv_JSON, _af, _gv, _ai, _grp, _gd, _gapi, $ixc, _ic, _w, _ev, _tsd) {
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
        var z = __WXML_GLOBAL__.ops_set.$gwx_XC_9 || [];

        function gz$gwx_XC_9_1() {
            if (__WXML_GLOBAL__.ops_cached.$gwx_XC_9_1) return __WXML_GLOBAL__.ops_cached.$gwx_XC_9_1
            __WXML_GLOBAL__.ops_cached.$gwx_XC_9_1 = [];
            (function(z) {
                var a = 11;

                function Z(ops) {
                    z.push(ops)
                }
                Z([3, 'workshop-page'])
                Z([3, 'shop-5'])
                Z([3, '38rpx'])
                Z([3, 'workshop-content'])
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
                Z([3, 'retry'])
                Z([3, 'refresh-chip'])
                Z([3, 'refresh'])
                Z([3, '28rpx'])
                Z([
                    [7],
                    [3, 'loading']
                ])
                Z([
                    [2, '&&'],
                    [
                        [7],
                        [3, 'errorMessage']
                    ],
                    [
                        [2, '!'],
                        [
                            [6],
                            [
                                [7],
                                [3, 'items']
                            ],
                            [3, 'length']
                        ]
                    ]
                ])
                Z([3, 'error-circle'])
                Z([3, '52rpx'])
                Z([
                    [2, '!'],
                    [
                        [6],
                        [
                            [7],
                            [3, 'items']
                        ],
                        [3, 'length']
                    ]
                ])
                Z([3, 'image-off'])
                Z([3, '54rpx'])
                Z([
                    [7],
                    [3, 'items']
                ])
                Z([3, 'id'])
                Z([3, 'openPost'])
                Z([3, 'archive-card'])
                Z([
                    [6],
                    [
                        [7],
                        [3, 'item']
                    ],
                    [3, 'id']
                ])
                Z([3, 'archive-card--pressed'])
                Z([3, 'archive-stats'])
                Z([3, '点赞'])
                Z([3, 'toggleLike'])
                Z([a, [3, 'stat-action '],
                    [
                        [2, '?:'],
                        [
                            [6],
                            [
                                [7],
                                [3, 'item']
                            ],
                            [3, 'liked']
                        ],
                        [1, 'is-active'],
                        [1, '']
                    ]
                ])
                Z(z[20])
                Z([
                    [2, '?:'],
                    [
                        [6],
                        [
                            [7],
                            [3, 'item']
                        ],
                        [3, 'liked']
                    ],
                    [1, 'heart-filled'],
                    [1, 'heart']
                ])
                Z([3, '25rpx'])
                Z([3, '收藏'])
                Z([3, 'toggleFavorite'])
                Z([a, z[25][1],
                    [
                        [2, '?:'],
                        [
                            [6],
                            [
                                [7],
                                [3, 'item']
                            ],
                            [3, 'favorited']
                        ],
                        [1, 'is-active'],
                        [1, '']
                    ]
                ])
                Z(z[20])
                Z([
                    [2, '?:'],
                    [
                        [6],
                        [
                            [7],
                            [3, 'item']
                        ],
                        [3, 'favorited']
                    ],
                    [1, 'bookmark-filled'],
                    [1, 'bookmark']
                ])
                Z(z[28])
                Z([
                    [2, '>'],
                    [
                        [7],
                        [3, 'totalPages']
                    ],
                    [1, 1]
                ])
                Z([3, 'pagination-controls'])
                Z([
                    [2, '>'],
                    [
                        [7],
                        [3, 'totalPages']
                    ],
                    [1, 2]
                ])
                Z([3, '第一页'])
                Z([3, 'firstPage'])
                Z([3, 'page-btn sm'])
                Z([3, 'page-first'])
                Z([3, '32rpx'])
                Z([3, '上一页'])
                Z([3, 'prevPage'])
                Z([a, [3, 'page-btn '],
                    [
                        [2, '?:'],
                        [
                            [2, '<='],
                            [
                                [7],
                                [3, 'page']
                            ],
                            [1, 1]
                        ],
                        [1, 'disabled'],
                        [1, '']
                    ]
                ])
                Z([3, 'chevron-left'])
                Z(z[42])
                Z([3, '下一页'])
                Z([3, 'nextPage'])
                Z([a, z[45][1],
                    [
                        [2, '?:'],
                        [
                            [2, '>='],
                            [
                                [7],
                                [3, 'page']
                            ],
                            [
                                [7],
                                [3, 'totalPages']
                            ]
                        ],
                        [1, 'disabled'],
                        [1, '']
                    ]
                ])
                Z([3, 'chevron-right'])
                Z(z[42])
                Z(z[37])
                Z([3, '最后一页'])
                Z([3, 'lastPage'])
                Z(z[40])
                Z([3, 'page-last'])
                Z(z[42])
                Z([
                    [2, '&&'],
                    [
                        [7],
                        [3, 'errorMessage']
                    ],
                    [
                        [6],
                        [
                            [7],
                            [3, 'items']
                        ],
                        [3, 'length']
                    ]
                ])
            })(__WXML_GLOBAL__.ops_cached.$gwx_XC_9_1);
            return __WXML_GLOBAL__.ops_cached.$gwx_XC_9_1
        }
        __WXML_GLOBAL__.ops_set.$gwx_XC_9 = z;
        __WXML_GLOBAL__.ops_init.$gwx_XC_9 = true;
        var x = ['./pages/workshop/workshop.wxml'];
        d_[x[0]] = {}
        var m0 = function(e, s, r, gg) {
            var z = gz$gwx_XC_9_1()
            var b9I = _n('view')
            _rz(z, b9I, 'class', 0, e, s, gg)
            var o0I = _mz(z, 't-icon', ['name', 1, 'size', 1], [], e, s, gg)
            _(b9I, o0I)
            var xAJ = _mz(z, 'view', ['class', 3, 'style', 1], [], e, s, gg)
            var hEJ = _mz(z, 'view', ['bindtap', 5, 'class', 1], [], e, s, gg)
            var oFJ = _mz(z, 't-icon', ['name', 7, 'size', 1], [], e, s, gg)
            _(hEJ, oFJ)
            _(xAJ, hEJ)
            var oBJ = _v()
            _(xAJ, oBJ)
            if (_oz(z, 9, e, s, gg)) {
                oBJ.wxVkey = 1
            } else if (_oz(z, 10, e, s, gg)) {
                oBJ.wxVkey = 2
                var cGJ = _mz(z, 't-icon', ['name', 11, 'size', 1], [], e, s, gg)
                _(oBJ, cGJ)
            } else if (_oz(z, 13, e, s, gg)) {
                oBJ.wxVkey = 3
                var oHJ = _mz(z, 't-icon', ['name', 14, 'size', 1], [], e, s, gg)
                _(oBJ, oHJ)
            } else {
                oBJ.wxVkey = 4
                var lIJ = _v()
                _(oBJ, lIJ)
                var aJJ = function(eLJ, tKJ, bMJ, gg) {
                    var xOJ = _mz(z, 'view', ['bindtap', 18, 'class', 1, 'data-id', 2, 'hoverClass', 3], [], eLJ, tKJ, gg)
                    var oPJ = _n('view')
                    _rz(z, oPJ, 'class', 22, eLJ, tKJ, gg)
                    var fQJ = _mz(z, 'view', ['ariaLabel', 23, 'catchtap', 1, 'class', 2, 'data-id', 3], [], eLJ, tKJ, gg)
                    var cRJ = _mz(z, 't-icon', ['name', 27, 'size', 1], [], eLJ, tKJ, gg)
                    _(fQJ, cRJ)
                    _(oPJ, fQJ)
                    var hSJ = _mz(z, 'view', ['ariaLabel', 29, 'catchtap', 1, 'class', 2, 'data-id', 3], [], eLJ, tKJ, gg)
                    var oTJ = _mz(z, 't-icon', ['name', 33, 'size', 1], [], eLJ, tKJ, gg)
                    _(hSJ, oTJ)
                    _(oPJ, hSJ)
                    _(xOJ, oPJ)
                    _(bMJ, xOJ)
                    return bMJ
                }
                lIJ.wxXCkey = 4
                _2z(z, 16, aJJ, e, s, gg, lIJ, 'item', 'index', 'id')
            }
            var fCJ = _v()
            _(xAJ, fCJ)
            if (_oz(z, 35, e, s, gg)) {
                fCJ.wxVkey = 1
                var cUJ = _n('view')
                _rz(z, cUJ, 'class', 36, e, s, gg)
                var oVJ = _v()
                _(cUJ, oVJ)
                if (_oz(z, 37, e, s, gg)) {
                    oVJ.wxVkey = 1
                    var aXJ = _mz(z, 'view', ['ariaLabel', 38, 'bindtap', 1, 'class', 2], [], e, s, gg)
                    var tYJ = _mz(z, 't-icon', ['name', 41, 'size', 1], [], e, s, gg)
                    _(aXJ, tYJ)
                    _(oVJ, aXJ)
                }
                var eZJ = _mz(z, 'view', ['ariaLabel', 43, 'bindtap', 1, 'class', 2], [], e, s, gg)
                var b1J = _mz(z, 't-icon', ['name', 46, 'size', 1], [], e, s, gg)
                _(eZJ, b1J)
                _(cUJ, eZJ)
                var o2J = _mz(z, 'view', ['ariaLabel', 48, 'bindtap', 1, 'class', 2], [], e, s, gg)
                var x3J = _mz(z, 't-icon', ['name', 51, 'size', 1], [], e, s, gg)
                _(o2J, x3J)
                _(cUJ, o2J)
                var lWJ = _v()
                _(cUJ, lWJ)
                if (_oz(z, 53, e, s, gg)) {
                    lWJ.wxVkey = 1
                    var o4J = _mz(z, 'view', ['ariaLabel', 54, 'bindtap', 1, 'class', 2], [], e, s, gg)
                    var f5J = _mz(z, 't-icon', ['name', 57, 'size', 1], [], e, s, gg)
                    _(o4J, f5J)
                    _(lWJ, o4J)
                }
                oVJ.wxXCkey = 1
                oVJ.wxXCkey = 3
                lWJ.wxXCkey = 1
                lWJ.wxXCkey = 3
                _(fCJ, cUJ)
            }
            var cDJ = _v()
            _(xAJ, cDJ)
            if (_oz(z, 59, e, s, gg)) {
                cDJ.wxVkey = 1
            }
            oBJ.wxXCkey = 1
            oBJ.wxXCkey = 3
            oBJ.wxXCkey = 3
            oBJ.wxXCkey = 3
            fCJ.wxXCkey = 1
            fCJ.wxXCkey = 3
            cDJ.wxXCkey = 1
            _(b9I, xAJ)
            _(r, b9I)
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
                g = "$gwx_XC_9";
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
if (__vd_version_info__.delayedGwx || false) $gwx_XC_9();
if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/workshop/workshop.wxml'] = [$gwx_XC_9, './pages/workshop/workshop.wxml'];
else __wxAppCode__['pages/workshop/workshop.wxml'] = $gwx_XC_9('./pages/workshop/workshop.wxml');;
__wxRoute = "pages/workshop/workshop";
__wxRouteBegin = true;
__wxAppCurrentFile__ = "pages/workshop/workshop.js";
define("pages/workshop/workshop.js", function(require, module, exports, window, document, frames, self, location, navigator, localStorage, history, Caches, screen, alert, confirm, prompt, XMLHttpRequest, WebSocket, Reporter, webkit, WeixinJSCore) {
    "use strict";
    var t = require("../../@babel/runtime/helpers/defineProperty"),
        e = require("../../@babel/runtime/helpers/regeneratorRuntime"),
        a = require("../../@babel/runtime/helpers/asyncToGenerator"),
        r = require("../../AEFE2B3625E27CECC8984331BA662453.js");
    Page({
        data: {
            loading: !0,
            refreshing: !1,
            errorMessage: "",
            items: [],
            sort: "latest",
            workType: "all",
            page: 1,
            total: 0,
            totalPages: 1,
            barTop: 0,
            barHeight: 44,
            headerRight: 112
        },
        onLoad: function() {
            var t = this;
            this.initLayout();
            var e = (0, r.consumeWorkshopRefreshToken)(),
                a = getApp();
            Promise.resolve(a && a.accountReady).catch((function() {
                return null
            })).finally((function() {
                return t.loadPosts(1, !1, e).catch((function() {}))
            }))
        },
        onShow: function() {
            this.syncTabBar();
            var t = (0, r.consumeWorkshopRefreshToken)();
            t && this.loadPosts(1, !1, t).catch((function() {}))
        },
        onPullDownRefresh: function() {
            this.loadPosts(1, !0).catch((function() {})).finally((function() {
                return wx.stopPullDownRefresh()
            }))
        },
        initLayout: function() {
            try {
                var t = wx.getWindowInfo ? wx.getWindowInfo() : wx.getSystemInfoSync(),
                    e = wx.getMenuButtonBoundingClientRect && wx.getMenuButtonBoundingClientRect(),
                    a = t.statusBarHeight || 0,
                    r = e && e.height ? e.height : 32,
                    n = e && e.top ? e.top : a + 6,
                    s = r + 2 * Math.max(4, n - a),
                    o = e && "number" == typeof e.left ? Math.max(104, t.windowWidth - e.left + 12) : 112;
                this.setData({
                    barTop: a,
                    barHeight: s,
                    headerRight: o
                })
            } catch (t) {
                console.warn("[workshop] layout fallback", t)
            }
        },
        syncTabBar: function() {
            if ("function" == typeof this.getTabBar) {
                var t = this.getTabBar();
                t && t.setData({
                    selected: 1
                })
            }
        },
        loadPosts: function(t) {
            var n = arguments,
                s = this;
            return a(e().mark((function o() {
                var i, c, u;
                return e().wrap((function(o) {
                    for (;;) switch (o.prev = o.next) {
                        case 0:
                            if (i = n.length > 1 && void 0 !== n[1] && n[1], c = n.length > 2 && void 0 !== n[2] ? n[2] : "", !s.postsRequest) {
                                o.next = 4;
                                break
                            }
                            if (c) {
                                o.next = 1;
                                break
                            }
                            return o.abrupt("return", s.postsRequest);
                        case 1:
                            return o.prev = 1, o.next = 2, s.postsRequest;
                        case 2:
                            o.next = 4;
                            break;
                        case 3:
                            o.prev = 3, o.catch(1);
                        case 4:
                            return u = (s.postsRequestId || 0) + 1, s.postsRequestId = u, s.setData({
                                loading: !s.data.items.length,
                                refreshing: i,
                                errorMessage: ""
                            }), s.postsRequest = a(e().mark((function a() {
                                var n, o;
                                return e().wrap((function(e) {
                                    for (;;) switch (e.prev = e.next) {
                                        case 0:
                                            return e.prev = 0, e.next = 1, (0, r.fetchWorkshopPosts)({
                                                page: t,
                                                sort: s.data.sort,
                                                workType: s.data.workType,
                                                refresh: c
                                            });
                                        case 1:
                                            if (n = e.sent, u === s.postsRequestId) {
                                                e.next = 2;
                                                break
                                            }
                                            return e.abrupt("return", null);
                                        case 2:
                                            return s.setData({
                                                items: n.items,
                                                page: n.page,
                                                total: n.total,
                                                totalPages: n.totalPages,
                                                loading: !1,
                                                refreshing: !1
                                            }), e.abrupt("return", n);
                                        case 3:
                                            throw e.prev = 3, o = e.catch(0), console.error("[workshop] load failed", o), u === s.postsRequestId && s.setData({
                                                loading: !1,
                                                refreshing: !1,
                                                errorMessage: o.message || "工坊加载失败，请稍后重试"
                                            }), o;
                                        case 4:
                                            return e.prev = 4, s.postsRequest = null, e.finish(4);
                                        case 5:
                                        case "end":
                                            return e.stop()
                                    }
                                }), a, null, [
                                    [0, 3, 4, 5]
                                ])
                            })))(), o.abrupt("return", s.postsRequest);
                        case 5:
                        case "end":
                            return o.stop()
                    }
                }), o, null, [
                    [1, 3]
                ])
            })))()
        },
        changeSort: function(t) {
            var e = this,
                a = "hot" === t.currentTarget.dataset.sort ? "hot" : "latest";
            a !== this.data.sort && this.setData({
                sort: a,
                items: []
            }, (function() {
                return e.reloadPosts().catch((function() {}))
            }))
        },
        changeWorkType: function(t) {
            var e = this,
                a = String(t.currentTarget.dataset.type || "all"),
                r = "outfit" === a || "build" === a ? a : "all";
            r !== this.data.workType && this.setData({
                workType: r,
                items: []
            }, (function() {
                return e.reloadPosts().catch((function() {}))
            }))
        },
        reloadPosts: function() {
            var t = this;
            return a(e().mark((function a() {
                var r;
                return e().wrap((function(e) {
                    for (;;) switch (e.prev = e.next) {
                        case 0:
                            if (!(r = t.postsRequest)) {
                                e.next = 4;
                                break
                            }
                            return t.postsRequestId = (t.postsRequestId || 0) + 1, e.prev = 1, e.next = 2, r;
                        case 2:
                            e.next = 4;
                            break;
                        case 3:
                            e.prev = 3, e.catch(1);
                        case 4:
                            return e.abrupt("return", t.loadPosts(1));
                        case 5:
                        case "end":
                            return e.stop()
                    }
                }), a, null, [
                    [1, 3]
                ])
            })))()
        },
        toggleLike: function(t) {
            this.toggleReaction(t, "like")
        },
        toggleFavorite: function(t) {
            this.toggleReaction(t, "favorite")
        },
        toggleReaction: function(n, s) {
            var o = this;
            return a(e().mark((function a() {
                var i, c, u, h, l, p, f, d;
                return e().wrap((function(e) {
                    for (;;) switch (e.prev = e.next) {
                        case 0:
                            if (i = String(n.currentTarget.dataset.id || ""), c = "".concat(s, ":").concat(i), i) {
                                e.next = 1;
                                break
                            }
                            return e.abrupt("return");
                        case 1:
                            if (o.reactionRequests || (o.reactionRequests = new Set), !o.reactionRequests.has(c)) {
                                e.next = 2;
                                break
                            }
                            return e.abrupt("return");
                        case 2:
                            return o.reactionRequests.add(c), e.prev = 3, e.next = 4, (0, r.toggleWorkshopReaction)(i, s);
                        case 4:
                            if (u = e.sent, !((h = o.data.items.findIndex((function(t) {
                                    return t.id === i
                                }))) < 0)) {
                                e.next = 5;
                                break
                            }
                            return e.abrupt("return");
                        case 5:
                            l = "favorite" === s ? "favorited" : "liked", p = "favorite" === s ? "favoriteCount" : "likeCount", f = t(t({}, "items[".concat(h, "].").concat(l), !0 === u.active), "items[".concat(h, "].").concat(p), Math.max(0, Number(u.count) || 0)), o.setData(f, (function() {
                                return (0, r.cacheWorkshopPost)(o.data.items[h])
                            })), e.next = 7;
                            break;
                        case 6:
                            e.prev = 6, d = e.catch(3), wx.showToast({
                                title: d.message || "操作失败，请稍后再试",
                                icon: "none"
                            });
                        case 7:
                            return e.prev = 7, o.reactionRequests.delete(c), e.finish(7);
                        case 8:
                        case "end":
                            return e.stop()
                    }
                }), a, null, [
                    [3, 6, 7, 8]
                ])
            })))()
        },
        openPost: function(t) {
            var e = String(t.currentTarget.dataset.id || ""),
                a = this.data.items.find((function(t) {
                    return t.id === e
                }));
            a && ((0, r.cacheWorkshopPost)(a), wx.navigateTo({
                url: "/pages/workshop/detail/detail?identifier=".concat(encodeURIComponent(e))
            }))
        },
        retry: function() {
            this.loadPosts(this.data.page || 1).catch((function() {}))
        },
        firstPage: function() {
            this.data.page <= 1 || this.loadPosts(1).catch((function() {}))
        },
        prevPage: function() {
            this.data.page <= 1 || this.loadPosts(this.data.page - 1).catch((function() {}))
        },
        nextPage: function() {
            this.data.page >= this.data.totalPages || this.loadPosts(this.data.page + 1).catch((function() {}))
        },
        lastPage: function() {
            this.data.page >= this.data.totalPages || this.loadPosts(this.data.totalPages).catch((function() {}))
        },
        onShareAppMessage: function() {
            return {
                title: "皮卡堂工坊 · 大家的搭配与建筑作品",
                path: "/pages/workshop/workshop"
            }
        }
    });
}, {
    isPage: true,
    isComponent: true,
    currentFile: 'pages/workshop/workshop.js'
});
require("pages/workshop/workshop.js");