$gwx_XC_5 = function(_, _v, _n, _p, _s, _wp, _wl, $gwn, $gwl, $gwh, wh, $gstack, $gwrt, gra, grb, TestTest, wfor, _ca, _da, _r, _rz, _o, _oz, _1, _1z, _2, _2z, _m, _mz, nv_getDate, nv_getRegExp, nv_console, nv_parseInt, nv_parseFloat, nv_isNaN, nv_isFinite, nv_decodeURI, nv_decodeURIComponent, nv_encodeURI, nv_encodeURIComponent, $gdc, nv_JSON, _af, _gv, _ai, _grp, _gd, _gapi, $ixc, _ic, _w, _ev, _tsd) {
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
        var z = __WXML_GLOBAL__.ops_set.$gwx_XC_5 || [];

        function gz$gwx_XC_5_1() {
            if (__WXML_GLOBAL__.ops_cached.$gwx_XC_5_1) return __WXML_GLOBAL__.ops_cached.$gwx_XC_5_1
            __WXML_GLOBAL__.ops_cached.$gwx_XC_5_1 = [];
            (function(z) {
                var a = 11;

                function Z(ops) {
                    z.push(ops)
                }
                Z([3, 'outfit-page furniture-page'])
                Z([a, [3, 'height:'],
                    [
                        [7],
                        [3, 'windowHeight']
                    ],
                    [3, 'px;']
                ])
                Z([3, 'outfit-workspace'])
                Z([a, z[1][1], z[1][2],
                    [3, 'px;padding-top:'],
                    [
                        [7],
                        [3, 'statusBarPadding']
                    ],
                    [3, 'px;box-sizing:border-box;']
                ])
                Z([3, 'onPreviewTap'])
                Z([3, 'preview-stage-shell furniture-stage-shell'])
                Z([3, 'preview-card'])
                Z([a, z[1][1],
                    [
                        [7],
                        [3, 'stageHeightPx']
                    ],
                    [3, 'px;background-color:'],
                    [
                        [2, '?:'],
                        [
                            [2, '==='],
                            [
                                [7],
                                [3, 'bgColor']
                            ],
                            [1, 'transparent']
                        ],
                        [1, ''],
                        [
                            [7],
                            [3, 'bgColor']
                        ]
                    ],
                    [3, ';']
                ])
                Z([
                    [7],
                    [3, 'selectedFurni']
                ])
                Z([3, 'stopProp'])
                Z([3, 'stage-tools-inner'])
                Z([3, '下载预览'])
                Z([3, 'downloadPreview'])
                Z([3, 'tool-btn tool-btn-accent'])
                Z([3, 'currentColor'])
                Z([3, 'download'])
                Z([3, '36rpx'])
                Z([3, '更多操作'])
                Z([3, 'toggleActionsMenu'])
                Z([3, 'tool-btn'])
                Z(z[14])
                Z([3, 'more'])
                Z(z[16])
                Z([
                    [7],
                    [3, 'actionsOpen']
                ])
                Z(z[9])
                Z([3, 'actions-flyout-inner'])
                Z([3, '家具信息'])
                Z([3, 'openDetails'])
                Z(z[19])
                Z(z[14])
                Z([3, 'info-circle'])
                Z([3, '34rpx'])
                Z([3, '预览设置'])
                Z([3, 'openSettings'])
                Z(z[19])
                Z(z[14])
                Z([3, 'setting'])
                Z(z[31])
                Z([
                    [2, '||'],
                    [
                        [2, '>'],
                        [
                            [6],
                            [
                                [7],
                                [3, 'directionOptions']
                            ],
                            [3, 'length']
                        ],
                        [1, 1]
                    ],
                    [
                        [2, '>'],
                        [
                            [6],
                            [
                                [7],
                                [3, 'stateOptions']
                            ],
                            [3, 'length']
                        ],
                        [1, 1]
                    ]
                ])
                Z(z[9])
                Z([3, 'preview-selector-scroll'])
                Z([3, 'preview-selector-row'])
                Z([
                    [2, '>'],
                    [
                        [6],
                        [
                            [7],
                            [3, 'directionOptions']
                        ],
                        [3, 'length']
                    ],
                    [1, 1]
                ])
                Z([3, 'preview-direction-stepper'])
                Z([3, '上一个朝向'])
                Z([3, 'prevDirection'])
                Z([3, 'preview-direction-btn'])
                Z(z[14])
                Z([3, 'chevron-left'])
                Z([3, '30rpx'])
                Z([3, '下一个朝向'])
                Z([3, 'nextDirection'])
                Z(z[46])
                Z(z[14])
                Z([3, 'chevron-right'])
                Z(z[49])
                Z([
                    [2, '&&'],
                    [
                        [2, '>'],
                        [
                            [6],
                            [
                                [7],
                                [3, 'directionOptions']
                            ],
                            [3, 'length']
                        ],
                        [1, 1]
                    ],
                    [
                        [2, '>'],
                        [
                            [6],
                            [
                                [7],
                                [3, 'stateOptions']
                            ],
                            [3, 'length']
                        ],
                        [1, 1]
                    ]
                ])
                Z([
                    [2, '>'],
                    [
                        [6],
                        [
                            [7],
                            [3, 'stateOptions']
                        ],
                        [3, 'length']
                    ],
                    [1, 1]
                ])
                Z([3, 'quick-actions'])
                Z([
                    [2, '&&'],
                    [
                        [7],
                        [3, 'interactionProfile']
                    ],
                    [
                        [6],
                        [
                            [7],
                            [3, 'interactionProfile']
                        ],
                        [3, 'actorEffect']
                    ]
                ])
                Z([
                    [2, '&&'],
                    [
                        [7],
                        [3, 'interactionProfile']
                    ],
                    [
                        [2, '!=='],
                        [
                            [6],
                            [
                                [7],
                                [3, 'interactionProfile']
                            ],
                            [3, 'mode']
                        ],
                        [1, 'static']
                    ]
                ])
                Z([3, 'panel-content'])
                Z([3, 'search-box'])
                Z([3, 'onSearchInput'])
                Z([3, 'search'])
                Z([3, 'search-input-pixel'])
                Z([3, 'width: 100%;'])
                Z([3, '搜索家具名称或描述'])
                Z([
                    [7],
                    [3, 'searchKey']
                ])
                Z(z[68])
                Z([3, 'onCatalogTouchEnd'])
                Z([3, 'onCatalogTouchStart'])
                Z([3, 'item-grid-scroll'])
                Z([
                    [7],
                    [3, 'scrollTop']
                ])
                Z([
                    [7],
                    [3, 'loading']
                ])
                Z([
                    [2, '&&'],
                    [
                        [2, '!'],
                        [
                            [7],
                            [3, 'loading']
                        ]
                    ],
                    [
                        [2, '==='],
                        [
                            [6],
                            [
                                [7],
                                [3, 'displayItems']
                            ],
                            [3, 'length']
                        ],
                        [1, 0]
                    ]
                ])
                Z([
                    [2, '&&'],
                    [
                        [2, '!'],
                        [
                            [7],
                            [3, 'loading']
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
                Z([3, 'pagination-controls'])
                Z([
                    [2, '>'],
                    [
                        [7],
                        [3, 'totalPages']
                    ],
                    [1, 2]
                ])
                Z(z[78])
                Z([3, 'closeDetails'])
                Z([3, 'half'])
                Z([
                    [7],
                    [3, 'showDetailSheet']
                ])
                Z([3, '家具详情'])
                Z(z[8])
                Z([3, 'closeActorSheet'])
                Z([3, 'tall'])
                Z([
                    [7],
                    [3, 'showActorSheet']
                ])
                Z([3, '选择互动人物'])
                Z([
                    [2, '==='],
                    [
                        [6],
                        [
                            [7],
                            [3, 'savedSlots']
                        ],
                        [3, 'length']
                    ],
                    [1, 0]
                ])
                Z([3, 'closeSettings'])
                Z(z[81])
                Z([
                    [7],
                    [3, 'showSettings']
                ])
                Z(z[32])
            })(__WXML_GLOBAL__.ops_cached.$gwx_XC_5_1);
            return __WXML_GLOBAL__.ops_cached.$gwx_XC_5_1
        }
        __WXML_GLOBAL__.ops_set.$gwx_XC_5 = z;
        __WXML_GLOBAL__.ops_init.$gwx_XC_5 = true;
        var x = ['./pages/interaction/interaction.wxml'];
        d_[x[0]] = {}
        var m0 = function(e, s, r, gg) {
            var z = gz$gwx_XC_5_1()
            var cCG = _mz(z, 'view', ['class', 0, 'style', 1], [], e, s, gg)
            var oDG = _mz(z, 'view', ['class', 2, 'style', 1], [], e, s, gg)
            var lEG = _mz(z, 'view', ['bindtap', 4, 'class', 1, 'id', 2, 'style', 3], [], e, s, gg)
            var aFG = _v()
            _(lEG, aFG)
            if (_oz(z, 8, e, s, gg)) {
                aFG.wxVkey = 1
            }
            var bIG = _mz(z, 'view', ['catchtap', 9, 'class', 1], [], e, s, gg)
            var oJG = _mz(z, 'view', ['ariaLabel', 11, 'catchtap', 1, 'class', 2], [], e, s, gg)
            var xKG = _mz(z, 't-icon', ['color', 14, 'name', 1, 'size', 2], [], e, s, gg)
            _(oJG, xKG)
            _(bIG, oJG)
            var oLG = _mz(z, 'view', ['ariaLabel', 17, 'catchtap', 1, 'class', 2], [], e, s, gg)
            var fMG = _mz(z, 't-icon', ['color', 20, 'name', 1, 'size', 2], [], e, s, gg)
            _(oLG, fMG)
            _(bIG, oLG)
            _(lEG, bIG)
            var tGG = _v()
            _(lEG, tGG)
            if (_oz(z, 23, e, s, gg)) {
                tGG.wxVkey = 1
                var cNG = _mz(z, 'view', ['catchtap', 24, 'class', 1], [], e, s, gg)
                var hOG = _mz(z, 'view', ['ariaLabel', 26, 'catchtap', 1, 'class', 2], [], e, s, gg)
                var oPG = _mz(z, 't-icon', ['color', 29, 'name', 1, 'size', 2], [], e, s, gg)
                _(hOG, oPG)
                _(cNG, hOG)
                var cQG = _mz(z, 'view', ['ariaLabel', 32, 'catchtap', 1, 'class', 2], [], e, s, gg)
                var oRG = _mz(z, 't-icon', ['color', 35, 'name', 1, 'size', 2], [], e, s, gg)
                _(cQG, oRG)
                _(cNG, cQG)
                _(tGG, cNG)
            }
            var eHG = _v()
            _(lEG, eHG)
            if (_oz(z, 38, e, s, gg)) {
                eHG.wxVkey = 1
                var lSG = _mz(z, 'scroll-view', ['scrollX', -1, 'catchtap', 39, 'class', 1], [], e, s, gg)
                var aTG = _n('view')
                _rz(z, aTG, 'class', 41, e, s, gg)
                var tUG = _v()
                _(aTG, tUG)
                if (_oz(z, 42, e, s, gg)) {
                    tUG.wxVkey = 1
                    var oXG = _n('view')
                    _rz(z, oXG, 'class', 43, e, s, gg)
                    var xYG = _mz(z, 'view', ['ariaLabel', 44, 'bindtap', 1, 'class', 2], [], e, s, gg)
                    var oZG = _mz(z, 't-icon', ['color', 47, 'name', 1, 'size', 2], [], e, s, gg)
                    _(xYG, oZG)
                    _(oXG, xYG)
                    var f1G = _mz(z, 'view', ['ariaLabel', 50, 'bindtap', 1, 'class', 2], [], e, s, gg)
                    var c2G = _mz(z, 't-icon', ['color', 53, 'name', 1, 'size', 2], [], e, s, gg)
                    _(f1G, c2G)
                    _(oXG, f1G)
                    _(tUG, oXG)
                }
                var eVG = _v()
                _(aTG, eVG)
                if (_oz(z, 56, e, s, gg)) {
                    eVG.wxVkey = 1
                }
                var bWG = _v()
                _(aTG, bWG)
                if (_oz(z, 57, e, s, gg)) {
                    bWG.wxVkey = 1
                }
                tUG.wxXCkey = 1
                tUG.wxXCkey = 3
                eVG.wxXCkey = 1
                bWG.wxXCkey = 1
                _(lSG, aTG)
                _(eHG, lSG)
            }
            aFG.wxXCkey = 1
            tGG.wxXCkey = 1
            tGG.wxXCkey = 3
            eHG.wxXCkey = 1
            eHG.wxXCkey = 3
            _(oDG, lEG)
            var h3G = _n('view')
            _rz(z, h3G, 'class', 58, e, s, gg)
            var o4G = _v()
            _(h3G, o4G)
            if (_oz(z, 59, e, s, gg)) {
                o4G.wxVkey = 1
            }
            var c5G = _v()
            _(h3G, c5G)
            if (_oz(z, 60, e, s, gg)) {
                c5G.wxVkey = 1
            }
            o4G.wxXCkey = 1
            c5G.wxXCkey = 1
            _(oDG, h3G)
            var o6G = _n('view')
            _rz(z, o6G, 'class', 61, e, s, gg)
            var a8G = _n('view')
            _rz(z, a8G, 'class', 62, e, s, gg)
            var e0G = _mz(z, 'pixel-input', ['bind:input', 63, 'confirmType', 1, 'customClass', 2, 'customStyle', 3, 'placeholder', 4, 'value', 5], [], e, s, gg)
            _(a8G, e0G)
            var t9G = _v()
            _(a8G, t9G)
            if (_oz(z, 69, e, s, gg)) {
                t9G.wxVkey = 1
            }
            t9G.wxXCkey = 1
            _(o6G, a8G)
            var bAH = _mz(z, 'scroll-view', ['scrollY', -1, 'bindtouchend', 70, 'bindtouchstart', 1, 'class', 2, 'scrollTop', 3], [], e, s, gg)
            var oBH = _v()
            _(bAH, oBH)
            if (_oz(z, 74, e, s, gg)) {
                oBH.wxVkey = 1
            }
            var xCH = _v()
            _(bAH, xCH)
            if (_oz(z, 75, e, s, gg)) {
                xCH.wxVkey = 1
            }
            oBH.wxXCkey = 1
            xCH.wxXCkey = 1
            _(o6G, bAH)
            var l7G = _v()
            _(o6G, l7G)
            if (_oz(z, 76, e, s, gg)) {
                l7G.wxVkey = 1
                var oDH = _n('view')
                _rz(z, oDH, 'class', 77, e, s, gg)
                var fEH = _v()
                _(oDH, fEH)
                if (_oz(z, 78, e, s, gg)) {
                    fEH.wxVkey = 1
                }
                var cFH = _v()
                _(oDH, cFH)
                if (_oz(z, 79, e, s, gg)) {
                    cFH.wxVkey = 1
                }
                fEH.wxXCkey = 1
                cFH.wxXCkey = 1
                _(l7G, oDH)
            }
            l7G.wxXCkey = 1
            _(oDG, o6G)
            _(cCG, oDG)
            var hGH = _mz(z, 'pixel-sheet', ['bind:close', 80, 'height', 1, 'show', 2, 'title', 3], [], e, s, gg)
            var oHH = _v()
            _(hGH, oHH)
            if (_oz(z, 84, e, s, gg)) {
                oHH.wxVkey = 1
            }
            oHH.wxXCkey = 1
            _(cCG, hGH)
            var cIH = _mz(z, 'pixel-sheet', ['bind:close', 85, 'height', 1, 'show', 2, 'title', 3], [], e, s, gg)
            var oJH = _v()
            _(cIH, oJH)
            if (_oz(z, 89, e, s, gg)) {
                oJH.wxVkey = 1
            }
            oJH.wxXCkey = 1
            _(cCG, cIH)
            var lKH = _mz(z, 'pixel-sheet', ['bind:close', 90, 'height', 1, 'show', 2, 'title', 3], [], e, s, gg)
            _(cCG, lKH)
            _(r, cCG)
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
                g = "$gwx_XC_5";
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
if (__vd_version_info__.delayedGwx || false) $gwx_XC_5();
if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/interaction/interaction.wxml'] = [$gwx_XC_5, './pages/interaction/interaction.wxml'];
else __wxAppCode__['pages/interaction/interaction.wxml'] = $gwx_XC_5('./pages/interaction/interaction.wxml');;
__wxRoute = "pages/interaction/interaction";
__wxRouteBegin = true;
__wxAppCurrentFile__ = "pages/interaction/interaction.js";
define("pages/interaction/interaction.js", function(require, module, exports, window, document, frames, self, location, navigator, localStorage, history, Caches, screen, alert, confirm, prompt, XMLHttpRequest, WebSocket, Reporter, webkit, WeixinJSCore) {
    "use strict";
    require("../../@babel/runtime/helpers/Objectentries");
    var e = require("../../@babel/runtime/helpers/slicedToArray");
    require("../../@babel/runtime/helpers/Arrayincludes"), require("../../@babel/runtime/helpers/Objectvalues");
    var t = require("../../@babel/runtime/helpers/objectSpread2"),
        r = require("../../@babel/runtime/helpers/regeneratorRuntime"),
        n = require("../../@babel/runtime/helpers/asyncToGenerator"),
        a = require("../../@babel/runtime/helpers/typeof"),
        i = require("../../0CA6819025E27CEC6AC0E997E9F52453.js"),
        o = require("../../5EEDC96725E27CEC388BA16046C52453.js"),
        c = require("../../5DDE445625E27CEC3BB82C5112E52453.js"),
        s = require("../../91E3F7C125E27CECF7859FC6A5852453.js"),
        u = require("../../B762D36725E27CECD104BB60E7D52453.js"),
        l = require("../../341AD9D125E27CEC527CB1D6E7952453.js"),
        d = "pkt_furniture_view_state_v1";
    Page({
        data: {
            categories: s.FURNITURE_CATEGORIES,
            currentCategory: "all",
            searchKey: "",
            sortOrder: "newest",
            showFilter: !1,
            displayItems: [],
            page: 1,
            pageSize: 20,
            totalPages: 1,
            totalItems: 0,
            scrollTop: 0,
            loading: !0,
            loadingMessage: "正在获取家具数据...",
            selectedFurni: null,
            selectedCode: "",
            detailRows: [],
            interactionProfile: null,
            interactionHint: "选择家具后可查看官方互动",
            directionOptions: [],
            currentDirection: 3,
            stateOptions: [],
            currentStateIndex: 0,
            seatOptions: [],
            selectedSeatIndex: 0,
            actorVisible: !1,
            autoPlaying: !1,
            previewLoading: !1,
            previewError: "",
            gender: "girl",
            savedSlots: [],
            selectedActorSlotId: "",
            selectedActorName: "默认人物",
            showActorSheet: !1,
            showDetailSheet: !1,
            showSettings: !1,
            actionsOpen: !1,
            previewQuality: "hd",
            bgColor: "transparent",
            downloading: !1,
            statusBarPadding: 28,
            windowHeight: 667,
            stageHeightPx: 240,
            catalogHeightPx: 400,
            stripHeightPx: 52,
            stageMetaTopPx: 9
        },
        onLoad: function() {
            var e = this,
                t = function() {
                    try {
                        var e = wx.getStorageSync(d);
                        return e && "object" === a(e) ? e : {}
                    } catch (e) {
                        return console.warn("[Furniture] view state unavailable", e), {}
                    }
                }();
            this.pendingActorRestore = !0, this.categoryCache = Object.create(null), this.currentItems = [], this.filteredItems = [], this.officialConfigMap = null, this.officialFurniMotionConfig = null, this.catalogRequestId = 0, this.selectionRequestId = 0, this.savedActorsPromise = this.loadSavedActors(), this.setData({
                actorVisible: !0 === t.actorVisible,
                selectedActorSlotId: "string" == typeof t.selectedActorSlotId ? t.selectedActorSlotId : ""
            }), this.computeLayout(), this.loadOfficialFurnitureConfig().catch((function() {})), (0, o.fetchOfficialFurniMotionConfig)().then((function(t) {
                e.officialFurniMotionConfig = t
            })).catch((function(e) {
                return console.warn("[Furniture] official motion config unavailable", e)
            })), this.loadCategory("all", {
                selectDefault: !0
            })
        },
        onReady: function() {
            this.initCanvas()
        },
        onUnload: function() {
            this.stopFurniturePlayback()
        },
        computeLayout: function() {
            try {
                var e = wx.getWindowInfo ? wx.getWindowInfo() : wx.getSystemInfoSync(),
                    t = (e.statusBarHeight || 20) + 8,
                    r = e.windowHeight || 667,
                    n = e.safeArea ? Math.max(0, r - e.safeArea.bottom) : 0,
                    a = wx.getMenuButtonBoundingClientRect ? wx.getMenuButtonBoundingClientRect() : null,
                    i = Math.max(360, r - n),
                    o = Math.max(320, i - t - 10),
                    c = Math.max(170, Math.floor(.36 * o)),
                    s = Math.max(200, o - c - 52 - 10),
                    u = a ? Math.max(9, Math.ceil(a.bottom - t + 8)) : 9;
                this.setData({
                    statusBarPadding: t,
                    windowHeight: i,
                    stripHeightPx: 52,
                    stageHeightPx: c,
                    catalogHeightPx: s,
                    stageMetaTopPx: u
                })
            } catch (e) {
                console.warn("[Furniture] layout fallback", e)
            }
        },
        initCanvas: function() {
            var e = this,
                t = wx.createSelectorQuery();
            t.select("#interaction-canvas").fields({
                node: !0,
                size: !0
            }), t.select("#preview-card").boundingClientRect(), t.exec((function(t) {
                var a = t && t[0],
                    o = t && t[1];
                if (a && a.node) {
                    var c = a.node,
                        s = wx.getWindowInfo ? wx.getWindowInfo() : wx.getSystemInfoSync(),
                        u = s.pixelRatio || 1,
                        l = s.windowWidth || 375,
                        d = Number(a.width || o && o.width || l),
                        h = Number(a.height || o && o.height || e.data.stageHeightPx || 240),
                        f = Math.max(1, d),
                        g = Math.max(1, h);
                    c.width = Math.max(1, Math.round(f * u)), c.height = Math.max(1, Math.round(g * u));
                    var p = c.getContext("2d");
                    e.interactionRenderer = new i.OutFitRenderer(c, p), e.interactionRenderer.setRenderMode("scene"), e.interactionRenderer.setViewport({
                        dpr: u,
                        drawWidth: f,
                        drawHeight: g,
                        offsetX: 0,
                        offsetY: 0,
                        logicalWidth: 144,
                        logicalHeight: 152
                    }), e.interactionRenderer.setPreviewQuality(e.data.previewQuality), e.interactionRenderer.updateBgColor(e.data.bgColor), e.interactionRenderer.init(e.data.gender).then(n(r().mark((function t() {
                        return r().wrap((function(t) {
                            for (;;) switch (t.prev = t.next) {
                                case 0:
                                    return t.next = 1, e.restoreSavedActor();
                                case 1:
                                    e.selectedItem && e.renderSelectedFurniture(), e.data.categories && e.data.categories.length && e.loadFurnitureCategoryIcons(e.data.categories), e.data.displayItems && e.data.displayItems.length && e.loadFurnitureThumbs((e.filteredItems || []).slice(0, 20), e.data.page);
                                case 2:
                                case "end":
                                    return t.stop()
                            }
                        }), t)
                    }))))
                } else setTimeout((function() {
                    return e.initCanvas()
                }), 50)
            }))
        },
        loadOfficialFurnitureConfig: function() {
            var e = this;
            return n(r().mark((function t() {
                return r().wrap((function(t) {
                    for (;;) switch (t.prev = t.next) {
                        case 0:
                            if (!e.configPromise) {
                                t.next = 1;
                                break
                            }
                            return t.abrupt("return", e.configPromise);
                        case 1:
                            return e.configPromise = (0, o.fetchOfficialFurnitureCatalog)().then((function(t) {
                                var r = (0, s.normalizeOfficialFurnitureCatalog)(t),
                                    n = new Map(r.map((function(e) {
                                        return [e.code, e]
                                    })));
                                e.officialCatalog = r, e.officialConfigMap = n;
                                var a = (0, s.buildFurnitureCategories)(r);
                                return e.setData({
                                    categories: a
                                }), e.loadFurnitureCategoryIcons(a), n
                            })).catch((function(t) {
                                throw console.warn("[Furniture] official catalog unavailable", t), e.officialCatalog = [], e.officialConfigMap = null, t
                            })), t.abrupt("return", e.configPromise);
                        case 2:
                        case "end":
                            return t.stop()
                    }
                }), t)
            })))()
        },
        fetchCategory: function(e) {
            var t = this;
            return n(r().mark((function n() {
                var a, i;
                return r().wrap((function(r) {
                    for (;;) switch (r.prev = r.next) {
                        case 0:
                            if (!t.categoryCache[e]) {
                                r.next = 1;
                                break
                            }
                            return r.abrupt("return", t.categoryCache[e]);
                        case 1:
                            return r.next = 2, t.loadOfficialFurnitureConfig();
                        case 2:
                            return a = t.officialCatalog || [], i = "all" === e ? a : a.filter((function(t) {
                                return t.categoryId === e
                            })), t.categoryCache[e] = i, r.abrupt("return", i);
                        case 3:
                        case "end":
                            return r.stop()
                    }
                }), n)
            })))()
        },
        fetchAllCategories: function(e) {
            var t = this;
            return n(r().mark((function n() {
                return r().wrap((function(r) {
                    for (;;) switch (r.prev = r.next) {
                        case 0:
                            if (e === t.catalogRequestId) {
                                r.next = 1;
                                break
                            }
                            return r.abrupt("return", []);
                        case 1:
                            return r.next = 2, t.loadOfficialFurnitureConfig();
                        case 2:
                            return r.abrupt("return", t.officialCatalog || []);
                        case 3:
                        case "end":
                            return r.stop()
                    }
                }), n)
            })))()
        },
        loadCategory: function(e) {
            var t = arguments,
                a = this;
            return n(r().mark((function n() {
                var i, o, c, s, u, l;
                return r().wrap((function(r) {
                    for (;;) switch (r.prev = r.next) {
                        case 0:
                            if (i = t.length > 1 && void 0 !== t[1] ? t[1] : {}, o = ++a.catalogRequestId, a.setData({
                                    loading: !0,
                                    loadingMessage: "all" === e ? "正在汇总全部家具..." : "正在获取家具数据...",
                                    currentCategory: e,
                                    page: 1,
                                    scrollTop: 0
                                }), r.prev = 1, "all" !== e) {
                                r.next = 3;
                                break
                            }
                            return r.next = 2, a.fetchAllCategories(o);
                        case 2:
                            u = r.sent, r.next = 5;
                            break;
                        case 3:
                            return r.next = 4, a.fetchCategory(e);
                        case 4:
                            u = r.sent;
                        case 5:
                            if (c = u, o === a.catalogRequestId) {
                                r.next = 6;
                                break
                            }
                            return r.abrupt("return");
                        case 6:
                            a.currentItems = c, a.filterFurnitureList(), i.selectDefault && !a.selectedItem && (s = c.find((function(e) {
                                return "cha0003" === e.code
                            })) || c[0]) && a.selectFurnitureByCode(s.code), r.next = 9;
                            break;
                        case 7:
                            if (r.prev = 7, l = r.catch(1), o === a.catalogRequestId) {
                                r.next = 8;
                                break
                            }
                            return r.abrupt("return");
                        case 8:
                            console.error("[Furniture] catalog load failed", l), a.currentItems = [], a.filteredItems = [], a.setData({
                                displayItems: [],
                                totalItems: 0,
                                totalPages: 1,
                                loading: !1,
                                loadingMessage: "家具数据加载失败，请稍后重试"
                            });
                        case 9:
                        case "end":
                            return r.stop()
                    }
                }), n, null, [
                    [1, 7]
                ])
            })))()
        },
        filterFurnitureList: function() {
            var e = this,
                t = String(this.data.searchKey || "").trim().toLowerCase(),
                r = this.currentItems || [];
            t && (r = r.filter((function(e) {
                return String(e.name || "").toLowerCase().includes(t) || String(e.description || "").toLowerCase().includes(t) || String(e.code || "").toLowerCase().includes(t)
            }))), r = r.slice().sort((function(t, r) {
                return (0, s.compareFurniture)(t, r, e.data.sortOrder)
            })), this.filteredItems = r;
            var n = Math.max(1, Math.ceil(r.length / 20));
            this.setData({
                totalItems: r.length,
                totalPages: n,
                page: 1,
                loading: !1
            }, (function() {
                return e.renderPage(1)
            }))
        },
        renderPage: function(e) {
            var t = Math.max(1, Math.min(e, this.data.totalPages || 1)),
                r = 20 * (t - 1),
                n = this.selectedItem ? this.selectedItem.code : "",
                a = (this.filteredItems || []).slice(r, r + 20),
                i = a.map((function(e) {
                    return (0, s.toFurnitureGridItem)(e, n)
                }));
            this.setData({
                page: t,
                displayItems: i,
                scrollTop: 0
            }), this.loadFurnitureThumbs(a, t)
        },
        loadFurnitureCategoryIcons: function(e) {
            var a = this;
            return n(r().mark((function i() {
                var o, c, s;
                return r().wrap((function(i) {
                    for (;;) switch (i.prev = i.next) {
                        case 0:
                            if (a.interactionRenderer) {
                                i.next = 1;
                                break
                            }
                            return i.abrupt("return");
                        case 1:
                            return o = (a.categoryIconRequestId || 0) + 1, a.categoryIconRequestId = o, i.next = 2, Promise.all((e || []).map(function() {
                                var e = n(r().mark((function e(t) {
                                    var n, i, o;
                                    return r().wrap((function(e) {
                                        for (;;) switch (e.prev = e.next) {
                                            case 0:
                                                if (t.iconCode) {
                                                    e.next = 1;
                                                    break
                                                }
                                                return e.abrupt("return", [t.id, ""]);
                                            case 1:
                                                return e.prev = 1, n = t.id, e.next = 2, (0, u.resolveOfficialFurnitureThumbnailSource)(t.iconCode, a.interactionRenderer.canvas);
                                            case 2:
                                                return i = e.sent, e.abrupt("return", [n, i]);
                                            case 3:
                                                return e.prev = 3, o = e.catch(1), console.warn("[Furniture] category icon unavailable", t.id, o), e.abrupt("return", [t.id, ""]);
                                            case 4:
                                            case "end":
                                                return e.stop()
                                        }
                                    }), e, null, [
                                        [1, 3]
                                    ])
                                })));
                                return function(t) {
                                    return e.apply(this, arguments)
                                }
                            }()));
                        case 2:
                            if (c = i.sent, o === a.categoryIconRequestId) {
                                i.next = 3;
                                break
                            }
                            return i.abrupt("return");
                        case 3:
                            s = new Map(c), a.setData({
                                categories: (a.data.categories || []).map((function(e) {
                                    return t(t({}, e), {}, {
                                        iconSrc: s.get(e.id) || ""
                                    })
                                }))
                            });
                        case 4:
                        case "end":
                            return i.stop()
                    }
                }), i)
            })))()
        },
        loadFurnitureThumbs: function(e, a) {
            var i = this;
            return n(r().mark((function o() {
                var c, s, l, d;
                return r().wrap((function(o) {
                    for (;;) switch (o.prev = o.next) {
                        case 0:
                            if (i.interactionRenderer) {
                                o.next = 1;
                                break
                            }
                            return o.abrupt("return");
                        case 1:
                            return c = (i.thumbnailRequestId || 0) + 1, i.thumbnailRequestId = c, o.next = 2, Promise.all(e.map(function() {
                                var e = n(r().mark((function e(t) {
                                    var n, a, o;
                                    return r().wrap((function(e) {
                                        for (;;) switch (e.prev = e.next) {
                                            case 0:
                                                return e.prev = 0, n = t.code, e.next = 1, (0, u.resolveOfficialFurnitureThumbnailSource)(t.code, i.interactionRenderer && i.interactionRenderer.canvas);
                                            case 1:
                                                return a = e.sent, e.abrupt("return", [n, a]);
                                            case 2:
                                                return e.prev = 2, o = e.catch(0), console.warn("[Furniture] thumbnail unavailable", t.code, o), e.abrupt("return", [t.code, ""]);
                                            case 3:
                                            case "end":
                                                return e.stop()
                                        }
                                    }), e, null, [
                                        [0, 2]
                                    ])
                                })));
                                return function(t) {
                                    return e.apply(this, arguments)
                                }
                            }()));
                        case 2:
                            if (s = o.sent, c === i.thumbnailRequestId && a === i.data.page) {
                                o.next = 3;
                                break
                            }
                            return o.abrupt("return");
                        case 3:
                            l = new Map(s), d = (i.data.displayItems || []).map((function(e) {
                                return t(t({}, e), {}, {
                                    thumbSrc: l.get(e.code) || ""
                                })
                            })), i.setData({
                                displayItems: d
                            });
                        case 4:
                        case "end":
                            return o.stop()
                    }
                }), o)
            })))()
        },
        switchCategory: function(e) {
            var t = e.currentTarget.dataset.id;
            t && t !== this.data.currentCategory && (this.setData({
                searchKey: ""
            }), this.loadCategory(t))
        },
        onSearchInput: function(e) {
            var t = this;
            this.setData({
                searchKey: e.detail.value || ""
            }), this.searchTimer && clearTimeout(this.searchTimer), this.searchTimer = setTimeout((function() {
                return t.filterFurnitureList()
            }), 180)
        },
        clearSearch: function() {
            var e = this;
            this.setData({
                searchKey: ""
            }, (function() {
                return e.filterFurnitureList()
            }))
        },
        toggleFilterModal: function() {
            this.setData({
                showFilter: !this.data.showFilter
            })
        },
        stopProp: function() {},
        setSortOrder: function(e) {
            var t = this,
                r = e.currentTarget.dataset.val;
            this.setData({
                sortOrder: r,
                showFilter: !1
            }, (function() {
                return t.filterFurnitureList()
            }))
        },
        firstPage: function() {
            this.renderPage(1)
        },
        lastPage: function() {
            this.renderPage(this.data.totalPages)
        },
        prevPage: function() {
            this.data.page > 1 && this.renderPage(this.data.page - 1)
        },
        nextPage: function() {
            this.data.page < this.data.totalPages && this.renderPage(this.data.page + 1)
        },
        onCatalogTouchStart: function(e) {
            var t = e && e.touches && e.touches[0];
            if (t) {
                var r = Number(null != t.clientX ? t.clientX : t.pageX),
                    n = Number(null != t.clientY ? t.clientY : t.pageY);
                this.catalogTouchStart = Number.isFinite(r) && Number.isFinite(n) ? {
                    x: r,
                    y: n
                } : null
            }
        },
        onCatalogTouchEnd: function(e) {
            var t = this.catalogTouchStart;
            this.catalogTouchStart = null;
            var r = e && e.changedTouches && e.changedTouches[0];
            if (t && r) {
                var n = Number(null != r.clientX ? r.clientX : r.pageX),
                    a = Number(null != r.clientY ? r.clientY : r.pageY);
                if (Number.isFinite(n) && Number.isFinite(a)) {
                    var i = n - t.x,
                        o = a - t.y;
                    Math.abs(i) < 50 || Math.abs(i) <= 1.2 * Math.abs(o) || (i < 0 ? this.nextPage() : this.prevPage())
                }
            }
        },
        selectFurni: function(e) {
            this.selectFurnitureByCode(e.currentTarget.dataset.code)
        },
        findFurniture: function(e) {
            if (!e) return null;
            var t = (this.currentItems || []).find((function(t) {
                return t.code === e
            }));
            if (t) return t;
            for (var r = 0, n = Object.values(this.categoryCache || {}); r < n.length; r++) {
                var a = n[r].find((function(t) {
                    return t.code === e
                }));
                if (a) return a
            }
            return null
        },
        selectFurnitureByCode: function(e) {
            var t = this.findFurniture(e);
            t && (this.selectedItem && this.selectedItem.code === t.code || (this.stopFurniturePlayback(), this.selectedItem = t, this.selectionRequestId += 1, this.setData({
                selectedCode: t.code,
                currentStateIndex: 0,
                selectedSeatIndex: 0,
                previewLoading: !(this.interactionRenderer && this.interactionRenderer.furni && this.interactionRenderer.furni.image),
                previewError: ""
            }), this.interactionRenderer && this.interactionRenderer.setSceneActorOptions({
                visible: !1
            }), this.refreshSelectedFurnitureMeta(), this.renderPage(this.data.page), this.interactionRenderer && this.renderSelectedFurniture()))
        },
        renderSelectedFurniture: function() {
            var e = this;
            return n(r().mark((function t() {
                var n, a, i;
                return r().wrap((function(t) {
                    for (;;) switch (t.prev = t.next) {
                        case 0:
                            if (e.interactionRenderer && e.selectedItem) {
                                t.next = 1;
                                break
                            }
                            return t.abrupt("return");
                        case 1:
                            return n = e.selectionRequestId, a = e.selectedItem, t.next = 2, e.interactionRenderer.loadFurni(a.code, a, {
                                dir: e.data.currentDirection,
                                frame: e.data.currentStateIndex
                            });
                        case 2:
                            if (i = t.sent, n === e.selectionRequestId) {
                                t.next = 3;
                                break
                            }
                            return t.abrupt("return");
                        case 3:
                            if (i && e.interactionRenderer.furni.config && e.interactionRenderer.furni.config._frameEntries && (a._frameEntries = e.interactionRenderer.furni.config._frameEntries, e.refreshSelectedFurnitureMeta()), i) {
                                t.next = 4;
                                break
                            }
                            return e.setData({
                                previewLoading: !1,
                                previewError: "该家具预览资源加载失败"
                            }), t.abrupt("return");
                        case 4:
                            e.interactionRenderer.batchUpdates((function() {
                                e.interactionRenderer.updateFurniState({
                                    dir: e.data.currentDirection,
                                    frame: e.data.currentStateIndex
                                }), e.updateSceneActorPlacement()
                            })), e.setData({
                                previewLoading: !1,
                                previewError: ""
                            }), e.data.interactionProfile && e.data.interactionProfile.startsPlaying && e.startFurniturePlayback(!1);
                        case 5:
                        case "end":
                            return t.stop()
                    }
                }), t)
            })))()
        },
        refreshSelectedFurnitureMeta: function() {
            var e = this,
                t = this.selectedItem;
            if (t) {
                var r = (0, s.getFurnitureDirections)(t),
                    n = (0, s.getFurnitureSourceDirections)(t),
                    a = r.includes(this.data.currentDirection) ? this.data.currentDirection : r.includes(3) ? 3 : r[0],
                    i = (0, s.getFurnitureStateEntries)(t, a),
                    o = (0, l.analyzeFurnitureInteraction)(t, i.length),
                    c = o.actorEffect,
                    u = (0, l.getFurniturePlacementOptions)(t, c, a, n),
                    d = r.map((function(e) {
                        return {
                            value: e,
                            label: 0 === e ? "默认" : "朝向 ".concat(e)
                        }
                    })),
                    h = i.map((function(e, t) {
                        return {
                            value: t,
                            label: "状态 ".concat(t + 1),
                            serial: e.state
                        }
                    })),
                    f = u.map((function(e, t) {
                        return {
                            value: t,
                            label: "位置 ".concat(t + 1),
                            point: e
                        }
                    })),
                    g = {
                        code: t.code,
                        name: t.name,
                        description: t.description || "暂无家具说明",
                        categoryName: t.categoryName,
                        configReady: Boolean(this.officialConfigMap)
                    };
                this.setData({
                    selectedFurni: g,
                    directionOptions: d,
                    currentDirection: a,
                    stateOptions: h,
                    currentStateIndex: Math.min(this.data.currentStateIndex, Math.max(i.length - 1, 0)),
                    seatOptions: f,
                    selectedSeatIndex: Math.min(this.data.selectedSeatIndex, Math.max(u.length - 1, 0)),
                    interactionProfile: o,
                    interactionHint: o.description,
                    detailRows: (0, l.buildFurnitureDetailRows)(t)
                }), this.interactionRenderer && this.interactionRenderer.furni && this.interactionRenderer.furni.code === t.code && (this.interactionRenderer.furni.config = t, this.interactionRenderer.batchUpdates((function() {
                    e.interactionRenderer.updateFurniState({
                        dir: a,
                        frame: e.data.currentStateIndex
                    }), e.updateSceneActorPlacement()
                })), o.startsPlaying && i.length > 1 && this.startFurniturePlayback(!1))
            }
        },
        applyDirection: function(e) {
            var t = this;
            if (e !== this.data.currentDirection) {
                this.stopFurniturePlayback();
                var r = (0, s.getFurnitureStateEntries)(this.selectedItem, e),
                    n = (0, l.analyzeFurnitureInteraction)(this.selectedItem, r.length),
                    a = (0, s.getFurnitureSourceDirections)(this.selectedItem),
                    i = n.actorEffect,
                    o = (0, l.getFurniturePlacementOptions)(this.selectedItem, i, e, a);
                this.setData({
                    currentDirection: e,
                    currentStateIndex: 0,
                    stateOptions: r.map((function(e, t) {
                        return {
                            value: t,
                            label: "状态 ".concat(t + 1),
                            serial: e.state
                        }
                    })),
                    seatOptions: o.map((function(e, t) {
                        return {
                            value: t,
                            label: "位置 ".concat(t + 1),
                            point: e
                        }
                    })),
                    selectedSeatIndex: 0,
                    interactionProfile: n,
                    interactionHint: n.description
                }), this.interactionRenderer && this.interactionRenderer.batchUpdates((function() {
                    t.interactionRenderer.updateFurniState({
                        dir: e,
                        frame: 0
                    }), t.updateSceneActorPlacement()
                })), n.startsPlaying && this.startFurniturePlayback(!1)
            }
        },
        stepDirection: function(e) {
            var t = this,
                r = this.data.directionOptions || [];
            if (!(r.length <= 1)) {
                var n = (Math.max(0, r.findIndex((function(e) {
                    return e.value === t.data.currentDirection
                }))) + e + r.length) % r.length;
                this.applyDirection(r[n].value)
            }
        },
        prevDirection: function() {
            this.stepDirection(-1)
        },
        nextDirection: function() {
            this.stepDirection(1)
        },
        selectState: function(e) {
            this.stopFurniturePlayback(), this.updateFurnitureState(Number(e.currentTarget.dataset.value))
        },
        selectSeat: function(e) {
            var t = this;
            this.setData({
                selectedSeatIndex: Number(e.currentTarget.dataset.value)
            }, (function() {
                return t.updateSceneActorPlacement()
            }))
        },
        updateFurnitureState: function(e) {
            var t = this,
                r = Math.max((this.data.stateOptions || []).length - 1, 0),
                n = Math.max(0, Math.min(e, r));
            this.setData({
                currentStateIndex: n
            }), this.interactionRenderer && this.interactionRenderer.batchUpdates((function() {
                t.interactionRenderer.updateFurniState({
                    frame: n
                }), t.updateSceneActorPlacement()
            }))
        },
        onPreviewTap: function() {
            var e = this,
                t = this.data.seatOptions || [];
            !this.selectedItem || !this.data.actorVisible || t.length <= 1 || this.setData({
                selectedSeatIndex: (this.data.selectedSeatIndex + 1) % t.length
            }, (function() {
                return e.updateSceneActorPlacement()
            }))
        },
        toggleActorPreview: function() {
            var e = this,
                t = this.data.interactionProfile;
            this.selectedItem && t && t.actorEffect && this.setData({
                actorVisible: !this.data.actorVisible
            }, (function() {
                e.persistFurnitureViewState(), e.updateSceneActorPlacement()
            }))
        },
        triggerInteraction: function() {
            var e = this,
                t = this.data.interactionProfile;
            if (this.selectedItem && t) {
                var r;
                r = (e.data.stateOptions || []).length, "autoplay" === t.mode ? e.data.autoPlaying ? e.stopFurniturePlayback() : e.startFurniturePlayback(!1) : "toggle" === t.mode ? e.updateFurnitureState(0 === e.data.currentStateIndex ? Math.min(1, r - 1) : 0) : "cycle" === t.mode ? e.updateFurnitureState(r ? (e.data.currentStateIndex + 1) % r : 0) : "oneshot" === t.mode && e.startFurniturePlayback(!0), e.updateSceneActorPlacement()
            }
        },
        startFurniturePlayback: function(e) {
            var t = this,
                r = (this.data.stateOptions || []).length;
            if (r <= 1) this.updateSceneActorPlacement();
            else {
                this.stopFurniturePlayback();
                var n = this.selectedItem && this.selectedItem.animation ? String(this.selectedItem.animation).toLowerCase() : "",
                    a = this.officialFurniMotionConfig && n ? this.officialFurniMotionConfig[n] : null,
                    i = a && Array.isArray(a.frames) && a.frames.length ? a.frames : Array.from({
                        length: r
                    }, (function(e, t) {
                        return {
                            serial: t + 1,
                            duration: 200
                        }
                    })),
                    o = 0;
                this.setData({
                    autoPlaying: !0
                });
                var c = function() {
                    if (t.data.autoPlaying && t.selectedItem) {
                        var n = i[o] || {},
                            a = Number(n.serial),
                            s = (t.data.stateOptions || []).findIndex((function(e) {
                                return e.serial === a
                            }));
                        t.updateFurnitureState(s >= 0 ? s : o % r);
                        var u = Math.max(80, Number(n.duration) || 200);
                        if ((o += 1) >= i.length) {
                            if (e) return void(t.playbackTimer = setTimeout((function() {
                                return t.stopFurniturePlayback()
                            }), u));
                            o = 0
                        }
                        t.playbackTimer = setTimeout(c, u)
                    }
                };
                c()
            }
        },
        stopFurniturePlayback: function() {
            this.playbackTimer && clearTimeout(this.playbackTimer), this.playbackTimer = null, this.data && this.data.autoPlaying && this.setData({
                autoPlaying: !1
            })
        },
        updateSceneActorPlacement: function() {
            var e = this;
            if (this.interactionRenderer && this.selectedItem) {
                var t = Boolean(this.data.actorVisible && this.data.interactionProfile && this.data.interactionProfile.actorEffect),
                    r = this.data.interactionProfile ? this.data.interactionProfile.actorEffect : null,
                    n = this.interactionRenderer.getFurniSceneLayout(t);
                if (t && r && n) {
                    var a, i, o = (0, s.getFurnitureSourceDirections)(this.selectedItem),
                        c = (0, l.getFurniturePlacementOptions)(this.selectedItem, r, this.data.currentDirection, o),
                        u = Math.min(this.data.selectedSeatIndex, Math.max(c.length - 1, 0)),
                        d = c[u] || null,
                        h = (0, l.resolveActorDirection)(this.selectedItem, r, this.data.currentDirection, u),
                        f = (0, l.getActorRootOffset)(r, h);
                    if (d) {
                        var g = n.selection.mirrored ? n.selection.rect.w - d.x : d.x;
                        a = Math.round(n.x + (g - f.x) * n.scale), i = Math.round(n.y + (d.y - f.y) * n.scale)
                    } else a = Math.min(102, n.x + n.width + 5), i = Math.max(12, n.y + n.height - 60 * n.scale);
                    this.interactionRenderer.batchUpdates((function() {
                        e.interactionRenderer.setActorDirection((0, l.mapFurnitureDirectionToActorDirection)(h)), e.interactionRenderer.setActorBodyFrame(r.frame.body), e.interactionRenderer.updateFrames(r.frame.arm, r.frame.leg), e.interactionRenderer.setSceneActorOptions({
                            visible: !0,
                            scale: n.scale,
                            useFurnitureMask: r.rooted
                        }), e.interactionRenderer.setSceneActorPosition(a, i)
                    }))
                } else this.interactionRenderer.setSceneActorOptions({
                    visible: !1
                })
            }
        },
        toggleActionsMenu: function() {
            this.setData({
                actionsOpen: !this.data.actionsOpen
            })
        },
        goBack: function() {
            wx.navigateBack({
                fail: function() {
                    return wx.switchTab({
                        url: "/pages/index/index"
                    })
                }
            })
        },
        openDetails: function() {
            this.selectedItem && this.setData({
                showDetailSheet: !0,
                actionsOpen: !1
            })
        },
        closeDetails: function() {
            this.setData({
                showDetailSheet: !1
            })
        },
        openSettings: function() {
            this.setData({
                showSettings: !0,
                actionsOpen: !1
            })
        },
        closeSettings: function() {
            this.setData({
                showSettings: !1
            })
        },
        updateBgColor: function(e) {
            var t = e.currentTarget.dataset.color;
            this.setData({
                bgColor: t
            }), this.interactionRenderer && this.interactionRenderer.updateBgColor(t)
        },
        updatePreviewQuality: function(e) {
            var t = e.currentTarget.dataset.quality;
            this.setData({
                previewQuality: t
            }), this.interactionRenderer && this.interactionRenderer.setPreviewQuality(t)
        },
        refreshCatalog: function() {
            var e = this;
            return n(r().mark((function t() {
                var n;
                return r().wrap((function(t) {
                    for (;;) switch (t.prev = t.next) {
                        case 0:
                            return n = e.data.currentCategory, (0, o.clearOfficialResourceCache)(), (0, u.clearOfficialZipCache)(), e.configPromise = null, e.officialCatalog = null, e.officialConfigMap = null, e.officialFurniMotionConfig = null, e.categoryCache = Object.create(null), e.interactionRenderer && (e.interactionRenderer.furnitureImageCache.clear(), e.interactionRenderer.furnitureFrameCache.clear()), e.setData({
                                showSettings: !1
                            }), t.next = 1, e.loadCategory(n);
                        case 1:
                        case "end":
                            return t.stop()
                    }
                }), t)
            })))()
        },
        loadSavedActors: function() {
            var e = this;
            return n(r().mark((function n() {
                var a, i, o;
                return r().wrap((function(r) {
                    for (;;) switch (r.prev = r.next) {
                        case 0:
                            return r.prev = 0, r.next = 1, (0, c.loadSaveSlots)();
                        case 1:
                            return a = r.sent, i = (a || []).map((function(e) {
                                return t(t({}, e), {}, {
                                    timeText: (r = e.timestamp, n = new Date(r || Date.now()), a = String(n.getMinutes()).padStart(2, "0"), "".concat(n.getMonth() + 1, "/").concat(n.getDate(), " ").concat(n.getHours(), ":").concat(a))
                                });
                                var r, n, a
                            })), r.next = 2, new Promise((function(t) {
                                e.setData({
                                    savedSlots: i
                                }, t)
                            }));
                        case 2:
                            return r.abrupt("return", i);
                        case 3:
                            return r.prev = 3, o = r.catch(0), console.warn("[Furniture] saved actor slots unavailable", o), r.abrupt("return", []);
                        case 4:
                        case "end":
                            return r.stop()
                    }
                }), n, null, [
                    [0, 3]
                ])
            })))()
        },
        persistFurnitureViewState: function() {
            ! function(e) {
                try {
                    wx.setStorageSync(d, e)
                } catch (e) {
                    console.warn("[Furniture] view state save failed", e)
                }
            }({
                actorVisible: !0 === this.data.actorVisible,
                selectedActorSlotId: this.data.selectedActorSlotId || ""
            })
        },
        restoreSavedActor: function() {
            var e = this;
            return n(r().mark((function t() {
                var n, a, i;
                return r().wrap((function(t) {
                    for (;;) switch (t.prev = t.next) {
                        case 0:
                            if (e.pendingActorRestore && e.interactionRenderer) {
                                t.next = 1;
                                break
                            }
                            return t.abrupt("return");
                        case 1:
                            if (e.pendingActorRestore = !1, t.prev = 2, !e.savedActorsPromise) {
                                t.next = 3;
                                break
                            }
                            return t.next = 3, e.savedActorsPromise;
                        case 3:
                            if (n = e.data.selectedActorSlotId, !(a = n && (e.data.savedSlots || []).find((function(e) {
                                    return e.id === n
                                })))) {
                                t.next = 5;
                                break
                            }
                            return t.next = 4, e.applyActorSlot(a);
                        case 4:
                            e.setData({
                                selectedActorSlotId: a.id,
                                selectedActorName: a.name
                            }), t.next = 6;
                            break;
                        case 5:
                            n && (e.setData({
                                selectedActorSlotId: "",
                                selectedActorName: "默认人物"
                            }), e.persistFurnitureViewState());
                        case 6:
                            e.updateSceneActorPlacement(), t.next = 8;
                            break;
                        case 7:
                            t.prev = 7, i = t.catch(2), console.warn("[Furniture] restore actor state failed", i);
                        case 8:
                        case "end":
                            return t.stop()
                    }
                }), t, null, [
                    [2, 7]
                ])
            })))()
        },
        openActorSheet: function() {
            this.loadSavedActors(), this.setData({
                showActorSheet: !0
            })
        },
        closeActorSheet: function() {
            this.setData({
                showActorSheet: !1
            })
        },
        chooseActorSlot: function(e) {
            var t = this;
            return n(r().mark((function n() {
                var a, i, o;
                return r().wrap((function(r) {
                    for (;;) switch (r.prev = r.next) {
                        case 0:
                            if (a = e.currentTarget.dataset.id, (i = (t.data.savedSlots || []).find((function(e) {
                                    return e.id === a
                                }))) && t.interactionRenderer) {
                                r.next = 1;
                                break
                            }
                            return r.abrupt("return");
                        case 1:
                            return wx.showLoading({
                                title: "正在加载人物"
                            }), r.prev = 2, r.next = 3, t.applyActorSlot(i);
                        case 3:
                            t.setData({
                                selectedActorSlotId: i.id,
                                selectedActorName: i.name,
                                showActorSheet: !1
                            }), t.persistFurnitureViewState(), t.updateSceneActorPlacement(), wx.hideLoading(), r.next = 5;
                            break;
                        case 4:
                            r.prev = 4, o = r.catch(2), console.error("[Furniture] actor slot failed", o), wx.hideLoading(), wx.showToast({
                                title: "人物存档加载失败",
                                icon: "none"
                            });
                        case 5:
                        case "end":
                            return r.stop()
                    }
                }), n, null, [
                    [2, 4]
                ])
            })))()
        },
        useDefaultActor: function() {
            var e = this;
            return n(r().mark((function t() {
                return r().wrap((function(t) {
                    for (;;) switch (t.prev = t.next) {
                        case 0:
                            if (e.interactionRenderer) {
                                t.next = 1;
                                break
                            }
                            return t.abrupt("return");
                        case 1:
                            return t.next = 2, e.interactionRenderer.init("girl");
                        case 2:
                            e.setData({
                                gender: "girl",
                                selectedActorSlotId: "",
                                selectedActorName: "默认人物",
                                showActorSheet: !1
                            }), e.persistFurnitureViewState(), e.updateSceneActorPlacement();
                        case 3:
                        case "end":
                            return t.stop()
                    }
                }), t)
            })))()
        },
        applyActorSlot: function(t) {
            var a = this;
            return n(r().mark((function n() {
                var i, o, c, s, u, l, d, h, f;
                return r().wrap((function(r) {
                    for (;;) switch (r.prev = r.next) {
                        case 0:
                            return i = t.gender || "girl", r.next = 1, a.interactionRenderer.init(i);
                        case 1:
                            o = t.wornItems || {}, c = t.wornItemMeta || {}, s = 0, u = Object.entries(o);
                        case 2:
                            if (!(s < u.length)) {
                                r.next = 5;
                                break
                            }
                            if (l = e(u[s], 2), d = l[0], h = l[1]) {
                                r.next = 3;
                                break
                            }
                            return r.abrupt("continue", 4);
                        case 3:
                            return f = c[d] || {}, r.next = 4, a.interactionRenderer.equip(d, h, f.gender || i, {
                                name: f.name || h,
                                fileName: h,
                                animate: f.animate || null,
                                transformation: f.transformation || null,
                                hideParts: f.hideParts || null,
                                category: f.type || d,
                                renderHints: f.renderHints || null
                            });
                        case 4:
                            s++, r.next = 2;
                            break;
                        case 5:
                            if (!t.currentEmotionFile || o.face) {
                                r.next = 6;
                                break
                            }
                            return r.next = 6, a.interactionRenderer.equip("face", t.currentEmotionFile, i, t.currentEmotionMeta || {
                                name: t.currentEmotionFile,
                                fileName: t.currentEmotionFile,
                                category: "face"
                            });
                        case 6:
                            a.setData({
                                gender: i
                            });
                        case 7:
                        case "end":
                            return r.stop()
                    }
                }), n)
            })))()
        },
        downloadPreview: function() {
            var e = this;
            return n(r().mark((function t() {
                var n, a;
                return r().wrap((function(t) {
                    for (;;) switch (t.prev = t.next) {
                        case 0:
                            if (e.interactionRenderer && e.selectedItem && !e.data.downloading) {
                                t.next = 1;
                                break
                            }
                            return t.abrupt("return");
                        case 1:
                            return e.setData({
                                downloading: !0
                            }), wx.showLoading({
                                title: "正在生成图片"
                            }), t.prev = 2, t.next = 3, e.interactionRenderer.exportHighRes(6);
                        case 3:
                            return n = t.sent, t.next = 4, new Promise((function(e, t) {
                                wx.saveImageToPhotosAlbum({
                                    filePath: n,
                                    success: e,
                                    fail: t
                                })
                            }));
                        case 4:
                            wx.hideLoading(), wx.showToast({
                                title: "已保存到相册",
                                icon: "success"
                            }), t.next = 6;
                            break;
                        case 5:
                            t.prev = 5, a = t.catch(2), console.error("[Furniture] download failed", a), wx.hideLoading(), wx.showToast({
                                title: "保存失败，请检查相册权限",
                                icon: "none"
                            });
                        case 6:
                            return t.prev = 6, e.setData({
                                downloading: !1
                            }), t.finish(6);
                        case 7:
                        case "end":
                            return t.stop()
                    }
                }), t, null, [
                    [2, 5, 6, 7]
                ])
            })))()
        }
    });
}, {
    isPage: true,
    isComponent: true,
    currentFile: 'pages/interaction/interaction.js'
});
require("pages/interaction/interaction.js");