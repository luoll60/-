$gwx_XC_7 = function(_, _v, _n, _p, _s, _wp, _wl, $gwn, $gwl, $gwh, wh, $gstack, $gwrt, gra, grb, TestTest, wfor, _ca, _da, _r, _rz, _o, _oz, _1, _1z, _2, _2z, _m, _mz, nv_getDate, nv_getRegExp, nv_console, nv_parseInt, nv_parseFloat, nv_isNaN, nv_isFinite, nv_decodeURI, nv_decodeURIComponent, nv_encodeURI, nv_encodeURIComponent, $gdc, nv_JSON, _af, _gv, _ai, _grp, _gd, _gapi, $ixc, _ic, _w, _ev, _tsd) {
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
        var z = __WXML_GLOBAL__.ops_set.$gwx_XC_7 || [];

        function gz$gwx_XC_7_1() {
            if (__WXML_GLOBAL__.ops_cached.$gwx_XC_7_1) return __WXML_GLOBAL__.ops_cached.$gwx_XC_7_1
            __WXML_GLOBAL__.ops_cached.$gwx_XC_7_1 = [];
            (function(z) {
                var a = 11;

                function Z(ops) {
                    z.push(ops)
                }
                Z([3, 'outfit-workspace'])
                Z([a, [3, 'height:'],
                    [
                        [7],
                        [3, 'windowHeight']
                    ],
                    [3, 'px;padding-top:'],
                    [
                        [7],
                        [3, 'statusBarPadding']
                    ],
                    [3, 'px;box-sizing:border-box;']
                ])
                Z([3, 'preview-stage-shell pet-stage-shell'])
                Z([3, 'preview-card'])
                Z([a, z[1][1],
                    [
                        [7],
                        [3, 'stageHeightPx']
                    ],
                    [3, 'px;']
                ])
                Z([
                    [7],
                    [3, 'previewSrc']
                ])
                Z([
                    [7],
                    [3, 'selectedPet']
                ])
                Z([3, 'noop'])
                Z([3, 'stage-tools-inner'])
                Z([3, '保存预览'])
                Z([3, 'savePreview'])
                Z([3, 'tool-btn tool-btn-accent'])
                Z([3, 'currentColor'])
                Z([3, 'download'])
                Z([3, '36rpx'])
                Z([
                    [2, '?:'],
                    [
                        [7],
                        [3, 'playing']
                    ],
                    [1, '暂停动作'],
                    [1, '播放动作']
                ])
                Z([3, 'togglePlaying'])
                Z([3, 'tool-btn'])
                Z(z[12])
                Z([
                    [2, '?:'],
                    [
                        [7],
                        [3, 'playing']
                    ],
                    [1, 'pause'],
                    [1, 'play']
                ])
                Z(z[14])
                Z(z[6])
                Z([3, 'onMotionChange'])
                Z([3, 'selector'])
                Z([
                    [7],
                    [3, 'motions']
                ])
                Z([3, 'label'])
                Z([
                    [7],
                    [3, 'motionIndex']
                ])
                Z(z[12])
                Z([3, 'play-circle'])
                Z([3, '28rpx'])
                Z([3, 'panel-content'])
                Z([3, 'search-box'])
                Z([
                    [7],
                    [3, 'query']
                ])
                Z([3, 'onSortChange'])
                Z(z[23])
                Z([
                    [7],
                    [3, 'sortOptions']
                ])
                Z([
                    [2, '?:'],
                    [
                        [2, '==='],
                        [
                            [7],
                            [3, 'sortOrder']
                        ],
                        [1, 'oldest']
                    ],
                    [1, 1],
                    [1, 0]
                ])
                Z(z[12])
                Z([3, 'swap'])
                Z([3, '30rpx'])
                Z([
                    [2, '&&'],
                    [
                        [2, '&&'],
                        [
                            [2, '!'],
                            [
                                [7],
                                [3, 'loading']
                            ]
                        ],
                        [
                            [2, '!'],
                            [
                                [7],
                                [3, 'error']
                            ]
                        ]
                    ],
                    [
                        [2, '>'],
                        [
                            [7],
                            [3, 'totalItems']
                        ],
                        [1, 0]
                    ]
                ])
            })(__WXML_GLOBAL__.ops_cached.$gwx_XC_7_1);
            return __WXML_GLOBAL__.ops_cached.$gwx_XC_7_1
        }
        __WXML_GLOBAL__.ops_set.$gwx_XC_7 = z;
        __WXML_GLOBAL__.ops_init.$gwx_XC_7 = true;
        var x = ['./pages/pets/pets.wxml'];
        d_[x[0]] = {}
        var m0 = function(e, s, r, gg) {
            var z = gz$gwx_XC_7_1()
            var o6H = _mz(z, 'view', ['class', 0, 'style', 1], [], e, s, gg)
            var f7H = _mz(z, 'view', ['class', 2, 'id', 1, 'style', 2], [], e, s, gg)
            var c8H = _v()
            _(f7H, c8H)
            if (_oz(z, 5, e, s, gg)) {
                c8H.wxVkey = 1
            }
            var h9H = _v()
            _(f7H, h9H)
            if (_oz(z, 6, e, s, gg)) {
                h9H.wxVkey = 1
            }
            var cAI = _mz(z, 'view', ['catchtap', 7, 'class', 1], [], e, s, gg)
            var oBI = _mz(z, 'view', ['ariaLabel', 9, 'catchtap', 1, 'class', 2], [], e, s, gg)
            var lCI = _mz(z, 't-icon', ['color', 12, 'name', 1, 'size', 2], [], e, s, gg)
            _(oBI, lCI)
            _(cAI, oBI)
            var aDI = _mz(z, 'view', ['ariaLabel', 15, 'catchtap', 1, 'class', 2], [], e, s, gg)
            var tEI = _mz(z, 't-icon', ['color', 18, 'name', 1, 'size', 2], [], e, s, gg)
            _(aDI, tEI)
            _(cAI, aDI)
            _(f7H, cAI)
            var o0H = _v()
            _(f7H, o0H)
            if (_oz(z, 21, e, s, gg)) {
                o0H.wxVkey = 1
            }
            c8H.wxXCkey = 1
            h9H.wxXCkey = 1
            o0H.wxXCkey = 1
            _(o6H, f7H)
            var eFI = _mz(z, 'picker', ['bindchange', 22, 'mode', 1, 'range', 2, 'rangeKey', 3, 'value', 4], [], e, s, gg)
            var bGI = _mz(z, 't-icon', ['color', 27, 'name', 1, 'size', 2], [], e, s, gg)
            _(eFI, bGI)
            _(o6H, eFI)
            var oHI = _n('view')
            _rz(z, oHI, 'class', 30, e, s, gg)
            var oJI = _n('view')
            _rz(z, oJI, 'class', 31, e, s, gg)
            var fKI = _v()
            _(oJI, fKI)
            if (_oz(z, 32, e, s, gg)) {
                fKI.wxVkey = 1
            }
            var cLI = _mz(z, 'picker', ['bindchange', 33, 'mode', 1, 'range', 2, 'value', 3], [], e, s, gg)
            var hMI = _mz(z, 't-icon', ['color', 37, 'name', 1, 'size', 2], [], e, s, gg)
            _(cLI, hMI)
            _(oJI, cLI)
            fKI.wxXCkey = 1
            _(oHI, oJI)
            var xII = _v()
            _(oHI, xII)
            if (_oz(z, 40, e, s, gg)) {
                xII.wxVkey = 1
            }
            xII.wxXCkey = 1
            _(o6H, oHI)
            _(r, o6H)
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
                g = "$gwx_XC_7";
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
if (__vd_version_info__.delayedGwx || false) $gwx_XC_7();
if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/pets/pets.wxml'] = [$gwx_XC_7, './pages/pets/pets.wxml'];
else __wxAppCode__['pages/pets/pets.wxml'] = $gwx_XC_7('./pages/pets/pets.wxml');;
__wxRoute = "pages/pets/pets";
__wxRouteBegin = true;
__wxAppCurrentFile__ = "pages/pets/pets.js";
define("pages/pets/pets.js", function(require, module, exports, window, document, frames, self, location, navigator, localStorage, history, Caches, screen, alert, confirm, prompt, XMLHttpRequest, WebSocket, Reporter, webkit, WeixinJSCore) {
    "use strict";
    var e = require("../../@babel/runtime/helpers/defineProperty"),
        t = require("../../@babel/runtime/helpers/createForOfIteratorHelper"),
        a = require("../../@babel/runtime/helpers/objectSpread2");
    require("../../@babel/runtime/helpers/Objectvalues");
    var n = require("../../@babel/runtime/helpers/regeneratorRuntime"),
        r = require("../../@babel/runtime/helpers/asyncToGenerator"),
        i = require("../../@babel/runtime/helpers/typeof"),
        s = require("../../D111084325E27CECB7776044FAE52453.js"),
        o = require("../../5EEDC96725E27CEC388BA16046C52453.js"),
        c = require("../../B762D36725E27CECD104BB60E7D52453.js"),
        u = {
            key: "stand",
            label: "站立",
            steps: [{
                frameIndex: 0,
                duration: 0,
                directionAware: !1,
                offset: null
            }]
        },
        l = "pkt_pet_view_state_v1";
    Page({
        data: {
            statusBarPadding: 28,
            windowHeight: 667,
            stageHeightPx: 240,
            catalogHeightPx: 400,
            stripHeightPx: 52,
            catalog: [],
            displayItems: [],
            query: "",
            sortOrder: "newest",
            sortOptions: ["最新", "最早"],
            thumbnailMode: "egg",
            page: 1,
            totalPages: 1,
            totalItems: 0,
            scrollTop: 0,
            loading: !0,
            error: "",
            selectedPet: null,
            selectedIndex: -1,
            thumbnails: {},
            directions: s.PET_DIRECTIONS,
            direction: 3,
            motions: [],
            motionIndex: 0,
            playing: !0,
            previewLoading: !1,
            previewError: "",
            previewSrc: "",
            previewTransform: "translate(0px, 0px) scaleX(1)",
            eggThumb: "",
            stageMetaTopPx: 9
        },
        onLoad: function() {
            var e = function() {
                try {
                    var e = wx.getStorageSync(l);
                    return e && "object" === i(e) ? e : {}
                } catch (e) {
                    return console.warn("[Pets] view state unavailable", e), {}
                }
            }();
            this.savedMotionKey = "string" == typeof e.motionKey ? e.motionKey : "", this.computeLayout(), this.loadCatalog()
        },
        onResize: function() {
            this.computeLayout()
        },
        onReady: function() {
            this.initCanvas()
        },
        onUnload: function() {
            this.stopPlayback(), this.thumbRequestId = (this.thumbRequestId || 0) + 1, this.frameRequestId = (this.frameRequestId || 0) + 1, (0, s.clearPetCaches)(), this.canvas = null, this.ctx = null
        },
        computeLayout: function() {
            var e = this;
            try {
                var t = wx.getWindowInfo ? wx.getWindowInfo() : wx.getSystemInfoSync(),
                    a = (t.statusBarHeight || 20) + 8,
                    n = t.windowHeight || 667,
                    r = t.safeArea ? Math.max(0, n - t.safeArea.bottom) : 0,
                    i = wx.getMenuButtonBoundingClientRect ? wx.getMenuButtonBoundingClientRect() : null,
                    s = r,
                    o = Math.max(360, n - s),
                    c = Math.max(320, o - a - 10),
                    u = Math.max(160, Math.floor(.33 * c)),
                    l = Math.max(200, c - u - 52 - 10),
                    d = i ? Math.max(9, Math.ceil(i.bottom - a + 8)) : 9;
                this.setData({
                    statusBarPadding: a,
                    windowHeight: o,
                    stripHeightPx: 52,
                    stageHeightPx: u,
                    catalogHeightPx: l,
                    stageMetaTopPx: d
                }, (function() {
                    e.canvas && e.initCanvas()
                }))
            } catch (e) {
                console.warn("[Pets] layout fallback", e)
            }
        },
        initCanvas: function() {
            var e = this,
                t = wx.createSelectorQuery();
            t.select("#pet-canvas").fields({
                node: !0,
                size: !0
            }), t.exec((function(t) {
                var a = t && t[0];
                if (a && a.node) {
                    var n = wx.getWindowInfo ? wx.getWindowInfo() : wx.getSystemInfoSync(),
                        r = n.pixelRatio || 1,
                        i = Number(a.width || n.windowWidth || 375),
                        s = Number(a.height || 300);
                    e.canvas = a.node, e.canvas.width = Math.max(1, Math.round(i * r)), e.canvas.height = Math.max(1, Math.round(s * r)), e.ctx = e.canvas.getContext("2d"), e.ctx.scale(r, r), e.canvasCssWidth = i, e.canvasCssHeight = s, e.ctx.imageSmoothingEnabled = !1, e.drawEmptyStage(), e.data.selectedPet && (e.loadEggThumbnail(e.data.selectedPet), e.drawSelectedFrame()), e.loadThumbnails(e.data.displayItems)
                } else setTimeout((function() {
                    return e.initCanvas()
                }), 80)
            }))
        },
        drawEmptyStage: function() {
            this.ctx && this.ctx.clearRect(0, 0, this.canvasCssWidth || 300, this.canvasCssHeight || 240)
        },
        syncTabBar: function(e) {
            if ("function" == typeof this.getTabBar) {
                var t = this.getTabBar();
                t && t.setData({
                    selected: e
                })
            }
        },
        noop: function() {},
        loadCatalog: function() {
            var e = this;
            return r(n().mark((function t() {
                var a, r, i, o, c;
                return n().wrap((function(t) {
                    for (;;) switch (t.prev = t.next) {
                        case 0:
                            return e.setData({
                                loading: !0,
                                error: ""
                            }), t.prev = 1, t.next = 2, (0, s.fetchOfficialPetCatalog)();
                        case 2:
                            return a = t.sent, t.next = 3, (0, s.fetchPetMotions)().catch((function() {
                                return {}
                            }));
                        case 3:
                            r = t.sent, i = Object.values(r), o = e.savedMotionKey ? i.findIndex((function(t) {
                                return t.key === e.savedMotionKey
                            })) : -1, e.setData({
                                catalog: a,
                                motions: i,
                                motionIndex: o >= 0 ? o : 0,
                                loading: !1
                            }, (function() {
                                e.refreshList(1, a), a.length && e.selectPet({
                                    currentTarget: {
                                        dataset: {
                                            type: a[0].type
                                        }
                                    }
                                })
                            })), t.next = 5;
                            break;
                        case 4:
                            t.prev = 4, c = t.catch(1), console.error("[Pets] catalog load failed", c), e.setData({
                                loading: !1,
                                error: "官方宠物数据加载失败"
                            });
                        case 5:
                        case "end":
                            return t.stop()
                    }
                }), t, null, [
                    [1, 4]
                ])
            })))()
        },
        refreshList: function() {
            var e = this,
                t = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : this.data.page,
                n = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.data.catalog,
                r = (0, s.filterAndSortPetCatalog)(n, this.data.query, this.data.sortOrder),
                i = (0, s.paginatePetCatalog)(r, t, s.PET_PAGE_SIZE),
                o = i.items.map((function(t) {
                    return a(a({}, t), {}, {
                        active: t.type === (e.data.selectedPet && e.data.selectedPet.type)
                    })
                }));
            this.setData({
                displayItems: o,
                page: i.currentPage,
                totalPages: i.totalPages,
                totalItems: r.length,
                scrollTop: 0
            }), this.loadThumbnails(o)
        },
        loadThumbnails: function(a) {
            var i = this;
            return r(n().mark((function r() {
                var o, c, u, l, d, h, p;
                return n().wrap((function(n) {
                    for (;;) switch (n.prev = n.next) {
                        case 0:
                            o = (i.thumbRequestId || 0) + 1, i.thumbRequestId = o, c = t(a), n.prev = 1, c.s();
                        case 2:
                            if ((u = c.n()).done) {
                                n.next = 8;
                                break
                            }
                            if (l = u.value, o === i.thumbRequestId) {
                                n.next = 3;
                                break
                            }
                            return n.abrupt("return");
                        case 3:
                            return n.prev = 3, n.next = 4, (0, s.renderPetThumbnail)(l, i.data.thumbnailMode, i.canvas);
                        case 4:
                            if (d = n.sent, o === i.thumbRequestId) {
                                n.next = 5;
                                break
                            }
                            return n.abrupt("return");
                        case 5:
                            i.setData(e({}, "thumbnails.".concat(l.type), d)), n.next = 7;
                            break;
                        case 6:
                            n.prev = 6, h = n.catch(3), console.warn("[Pets] thumbnail failed", l.code, h);
                        case 7:
                            n.next = 2;
                            break;
                        case 8:
                            n.next = 10;
                            break;
                        case 9:
                            n.prev = 9, p = n.catch(1), c.e(p);
                        case 10:
                            return n.prev = 10, c.f(), n.finish(10);
                        case 11:
                        case "end":
                            return n.stop()
                    }
                }), r, null, [
                    [1, 9, 10, 11],
                    [3, 6]
                ])
            })))()
        },
        onSearchInput: function(e) {
            var t = this,
                a = e.detail.value || "";
            this.setData({
                query: a
            }, (function() {
                return t.refreshList(1)
            }))
        },
        clearSearch: function() {
            var e = this;
            this.setData({
                query: ""
            }, (function() {
                return e.refreshList(1)
            }))
        },
        onSortChange: function(e) {
            var t = this,
                a = 1 === e.detail.value || "1" === e.detail.value ? "oldest" : "newest";
            this.setData({
                sortOrder: a
            }, (function() {
                return t.refreshList(1)
            }))
        },
        setThumbnailMode: function(e) {
            var t = this,
                a = e.currentTarget.dataset.mode;
            a && a !== this.data.thumbnailMode && this.setData({
                thumbnailMode: a,
                thumbnails: {}
            }, (function() {
                return t.loadThumbnails(t.data.displayItems)
            }))
        },
        selectPet: function(e) {
            var t = this,
                a = Number(e.currentTarget.dataset.type),
                n = this.data.catalog.find((function(e) {
                    return e.type === a
                }));
            n && (this.stopPlayback(), this.motionStepIndex = 0, this.frameReady = !1, this.setData({
                selectedPet: n,
                direction: 3,
                previewLoading: !0,
                previewError: ""
            }, (function() {
                t.refreshList(t.data.page), t.loadEggThumbnail(n), t.drawSelectedFrame(), t.data.playing && t.schedulePlayback()
            })))
        },
        loadEggThumbnail: function(e) {
            var t = this;
            return r(n().mark((function a() {
                var r, i;
                return n().wrap((function(a) {
                    for (;;) switch (a.prev = a.next) {
                        case 0:
                            return a.prev = 0, a.next = 1, (0, s.renderPetThumbnail)(e, "egg", t.canvas);
                        case 1:
                            r = a.sent, t.data.selectedPet && t.data.selectedPet.type === e.type && t.setData({
                                eggThumb: r
                            }), a.next = 3;
                            break;
                        case 2:
                            a.prev = 2, i = a.catch(0), console.warn("[Pets] egg thumbnail failed", i);
                        case 3:
                        case "end":
                            return a.stop()
                    }
                }), a, null, [
                    [0, 2]
                ])
            })))()
        },
        selectDirection: function(e) {
            var t = this,
                a = Number(e.currentTarget.dataset.value);
            a && (this.motionStepIndex = 0, this.setData({
                direction: a
            }, (function() {
                t.stopPlayback(), t.drawSelectedFrame(), t.data.playing && t.schedulePlayback()
            })))
        },
        onMotionChange: function(e) {
            var t = this;
            this.motionStepIndex = 0;
            var a = Number(e.detail.value) || 0,
                n = this.data.motions[a];
            this.setData({
                motionIndex: a
            }, (function() {
                n && n.key && (t.savedMotionKey = n.key, function(e) {
                    try {
                        wx.setStorageSync(l, e)
                    } catch (e) {
                        console.warn("[Pets] view state save failed", e)
                    }
                }({
                    motionKey: n.key
                })), t.stopPlayback(), t.drawSelectedFrame(), t.data.playing && t.schedulePlayback()
            })), this.stopPlayback()
        },
        togglePlaying: function() {
            var e = this,
                t = !this.data.playing;
            this.setData({
                playing: t
            }, (function() {
                t ? e.schedulePlayback() : e.stopPlayback()
            }))
        },
        onPreviewImageLoad: function() {
            this.data.previewSrc && this.setData({
                previewLoading: !1,
                previewError: ""
            })
        },
        onPreviewImageError: function(e) {
            var t = e && e.detail && e.detail.errMsg;
            console.error("[Pets] preview image component failed", {
                src: this.data.previewSrc,
                message: t
            }), this.frameReady = !1, this.setData({
                previewLoading: !1,
                previewError: t ? "宠物图片显示失败：".concat(t) : "宠物图片显示失败"
            })
        },
        savePreview: function() {
            this.data.previewSrc ? wx.saveImageToPhotosAlbum({
                filePath: this.data.previewSrc,
                success: function() {
                    return wx.showToast({
                        title: "已保存到相册",
                        icon: "success"
                    })
                },
                fail: function() {
                    return wx.showToast({
                        title: "保存失败，请授权相册权限",
                        icon: "none"
                    })
                }
            }) : wx.showToast({
                title: "预览还未准备好",
                icon: "none"
            })
        },
        prevPage: function() {
            this.data.page > 1 && this.refreshList(this.data.page - 1)
        },
        nextPage: function() {
            this.data.page < this.data.totalPages && this.refreshList(this.data.page + 1)
        },
        onCatalogTouchStart: function(e) {
            var t = e && e.touches && e.touches[0];
            if (t) {
                var a = Number(null != t.clientX ? t.clientX : t.pageX),
                    n = Number(null != t.clientY ? t.clientY : t.pageY);
                this.catalogTouchStart = Number.isFinite(a) && Number.isFinite(n) ? {
                    x: a,
                    y: n
                } : null
            }
        },
        onCatalogTouchEnd: function(e) {
            var t = this.catalogTouchStart;
            this.catalogTouchStart = null;
            var a = e && e.changedTouches && e.changedTouches[0];
            if (t && a) {
                var n = Number(null != a.clientX ? a.clientX : a.pageX),
                    r = Number(null != a.clientY ? a.clientY : a.pageY);
                if (Number.isFinite(n) && Number.isFinite(r)) {
                    var i = n - t.x,
                        s = r - t.y;
                    Math.abs(i) < 50 || Math.abs(i) <= 1.2 * Math.abs(s) || (i < 0 ? this.nextPage() : this.prevPage())
                }
            }
        },
        stopPlayback: function() {
            this.playTimer && clearTimeout(this.playTimer), this.playTimer = null
        },
        schedulePlayback: function() {
            var e = this;
            if (this.stopPlayback(), this.data.playing && this.data.selectedPet) {
                var t = this.data.motions[this.data.motionIndex] || u;
                if (1 !== t.steps.length || 0 !== t.steps[0].duration) {
                    var a = t.steps[this.motionStepIndex || 0] || t.steps[0],
                        n = Math.max(100, a && a.duration || 500);
                    this.playTimer = setTimeout((function() {
                        var a = (e.motionStepIndex || 0) + 1;
                        e.motionStepIndex = a >= t.steps.length ? 0 : a, e.drawSelectedFrame(), e.schedulePlayback()
                    }), n)
                }
            }
        },
        drawSelectedFrame: function() {
            var e = this;
            return r(n().mark((function t() {
                var a, r, i, o, c, l, d, h, p;
                return n().wrap((function(t) {
                    for (;;) switch (t.prev = t.next) {
                        case 0:
                            if (a = e.data.selectedPet) {
                                t.next = 1;
                                break
                            }
                            return t.abrupt("return");
                        case 1:
                            return r = (e.frameRequestId || 0) + 1, e.frameRequestId = r, i = e.data.motions[e.data.motionIndex] || u, o = i.steps[e.motionStepIndex || 0] || i.steps[0], e.frameReady || e.setData({
                                previewLoading: !0,
                                previewError: ""
                            }), t.prev = 2, t.next = 3, (0, s.loadPetImage)(a, "pet", e.data.direction, o.frameIndex, e.canvas);
                        case 3:
                            if (c = t.sent, r === e.frameRequestId && c) {
                                t.next = 4;
                                break
                            }
                            throw new Error("暂无可用宠物帧");
                        case 4:
                            l = (0, s.resolveMotionOffset)(o, e.data.direction), d = e.frameReady, e.frameReady = !0, e.setData({
                                previewSrc: c.src,
                                previewTransform: "translate(".concat(Math.round(l.x), "px, ").concat(Math.round(l.y), "px) scaleX(").concat(c.mirrored ? -1 : 1, ")"),
                                previewLoading: !d,
                                previewError: ""
                            }), t.next = 6;
                            break;
                        case 5:
                            t.prev = 5, p = t.catch(2), console.error("[Pets] frame failed", {
                                message: p && p.message,
                                code: a.code,
                                resourceKey: a.petResourceKey,
                                direction: e.data.direction,
                                frameIndex: o.frameIndex,
                                error: p
                            }), e.frameReady = !1, r === e.frameRequestId && (h = p && p.message ? "：".concat(p.message) : "", e.setData({
                                previewLoading: !1,
                                previewError: "宠物预览加载失败".concat(h)
                            }));
                        case 6:
                        case "end":
                            return t.stop()
                    }
                }), t, null, [
                    [2, 5]
                ])
            })))()
        },
        retry: function() {
            (0, s.clearPetCaches)(), (0, o.clearOfficialResourceCache)(), (0, c.clearOfficialZipCache)(), this.setData({
                error: "",
                loading: !0
            }), this.loadCatalog()
        }
    });
}, {
    isPage: true,
    isComponent: true,
    currentFile: 'pages/pets/pets.js'
});
require("pages/pets/pets.js");