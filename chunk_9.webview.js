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
                Z([3, 'pixel-grid'])
                Z([3, 'workshop-header'])
                Z([a, [3, 'padding-top:'],
                    [
                        [7],
                        [3, 'barTop']
                    ],
                    [3, 'px;height:'],
                    [
                        [7],
                        [3, 'barHeight']
                    ],
                    [3, 'px;padding-right:'],
                    [
                        [7],
                        [3, 'headerRight']
                    ],
                    [3, 'px;']
                ])
                Z([3, 'brand-block'])
                Z([3, 'brand-icon'])
                Z([3, 'shop-5'])
                Z([3, '38rpx'])
                Z([3, 'header-title'])
                Z([3, '工坊'])
                Z([3, 'header-subtitle'])
                Z([3, 'COMMUNITY ARCHIVES'])
                Z([3, 'workshop-scroll'])
                Z([1, false])
                Z([3, 'workshop-content'])
                Z([a, z[3][1],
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
                    ], z[3][7]
                ])
                Z([3, '作品类型'])
                Z([3, 'work-type-tabs'])
                Z([3, 'changeWorkType'])
                Z([a, [3, 'work-type-tab '],
                    [
                        [2, '?:'],
                        [
                            [2, '==='],
                            [
                                [7],
                                [3, 'workType']
                            ],
                            [1, 'all']
                        ],
                        [1, 'is-active'],
                        [1, '']
                    ]
                ])
                Z([3, 'all'])
                Z([3, '全部'])
                Z(z[18])
                Z([a, z[19][1],
                    [
                        [2, '?:'],
                        [
                            [2, '==='],
                            [
                                [7],
                                [3, 'workType']
                            ],
                            [1, 'outfit']
                        ],
                        [1, 'is-active'],
                        [1, '']
                    ]
                ])
                Z([3, 'outfit'])
                Z([3, '搭配'])
                Z(z[18])
                Z([a, z[19][1],
                    [
                        [2, '?:'],
                        [
                            [2, '==='],
                            [
                                [7],
                                [3, 'workType']
                            ],
                            [1, 'build']
                        ],
                        [1, 'is-active'],
                        [1, '']
                    ]
                ])
                Z([3, 'build'])
                Z([3, '建筑'])
                Z([3, 'toolbar'])
                Z([3, 'sort-tabs'])
                Z([3, 'changeSort'])
                Z([a, [3, 'sort-tab '],
                    [
                        [2, '?:'],
                        [
                            [2, '==='],
                            [
                                [7],
                                [3, 'sort']
                            ],
                            [1, 'latest']
                        ],
                        [1, 'is-active'],
                        [1, '']
                    ]
                ])
                Z([3, 'latest'])
                Z([3, '最新'])
                Z(z[32])
                Z([a, z[33][1],
                    [
                        [2, '?:'],
                        [
                            [2, '==='],
                            [
                                [7],
                                [3, 'sort']
                            ],
                            [1, 'hot']
                        ],
                        [1, 'is-active'],
                        [1, '']
                    ]
                ])
                Z([3, 'hot'])
                Z([3, '热门'])
                Z([3, 'retry'])
                Z([3, 'refresh-chip'])
                Z([3, 'refresh'])
                Z([3, '28rpx'])
                Z([a, [
                    [2, '?:'],
                    [
                        [7],
                        [3, 'refreshing']
                    ],
                    [1, '刷新中'],
                    [1, '刷新']
                ]])
                Z([
                    [7],
                    [3, 'loading']
                ])
                Z([3, 'state-card'])
                Z([3, 'loading-orb'])
                Z([3, '正在搬运大家的作品…'])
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
                Z([3, 'state-card error-card'])
                Z([3, 'error-circle'])
                Z([3, '52rpx'])
                Z([3, 'state-title'])
                Z([3, '工坊暂时没有开门'])
                Z([3, 'state-message'])
                Z([a, [
                    [7],
                    [3, 'errorMessage']
                ]])
                Z(z[40])
                Z([3, 'retry-button'])
                Z([3, '重新加载'])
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
                Z(z[46])
                Z([3, 'image-off'])
                Z([3, '54rpx'])
                Z(z[53])
                Z([3, '还没有公开作品'])
                Z([3, 'archive-grid'])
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
                Z([3, 'preview-wrap'])
                Z([3, 'archive-preview'])
                Z([3, 'aspectFit'])
                Z([3, 'no-referrer'])
                Z([
                    [6],
                    [
                        [7],
                        [3, 'item']
                    ],
                    [3, 'previewImage']
                ])
                Z([a, [3, 'work-type-badge '],
                    [
                        [2, '?:'],
                        [
                            [6],
                            [
                                [7],
                                [3, 'item']
                            ],
                            [3, 'isBuild']
                        ],
                        [1, 'is-build'],
                        [1, '']
                    ]
                ])
                Z([a, [
                    [6],
                    [
                        [7],
                        [3, 'item']
                    ],
                    [3, 'workTypeText']
                ]])
                Z([3, 'item-count'])
                Z([a, [
                    [6],
                    [
                        [7],
                        [3, 'item']
                    ],
                    [3, 'itemCountLabel']
                ]])
                Z([3, 'archive-copy'])
                Z([3, 'archive-title'])
                Z([a, [
                    [6],
                    [
                        [7],
                        [3, 'item']
                    ],
                    [3, 'title']
                ]])
                Z([3, 'author-row'])
                Z([3, 'author-avatar'])
                Z([a, [
                    [6],
                    [
                        [7],
                        [3, 'item']
                    ],
                    [3, 'authorInitial']
                ]])
                Z([3, 'author-name'])
                Z([a, [
                    [6],
                    [
                        [7],
                        [3, 'item']
                    ],
                    [3, 'authorName']
                ]])
                Z([3, 'published-time'])
                Z([a, [
                    [6],
                    [
                        [7],
                        [3, 'item']
                    ],
                    [3, 'publishedText']
                ]])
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
                Z(z[71])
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
                Z([a, [
                    [6],
                    [
                        [7],
                        [3, 'item']
                    ],
                    [3, 'likeCount']
                ]])
                Z([3, '收藏'])
                Z([3, 'toggleFavorite'])
                Z([a, z[95][1],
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
                Z(z[71])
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
                Z(z[98])
                Z([a, [
                    [6],
                    [
                        [7],
                        [3, 'item']
                    ],
                    [3, 'favoriteCount']
                ]])
                Z([a, [3, 'gender-tag '], z[78][2]])
                Z([a, [
                    [6],
                    [
                        [7],
                        [3, 'item']
                    ],
                    [3, 'metaText']
                ]])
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
                Z(z[116])
                Z([3, 'page-info'])
                Z([a, [
                        [7],
                        [3, 'page']
                    ],
                    [3, ' / '],
                    [
                        [7],
                        [3, 'totalPages']
                    ]
                ])
                Z([3, '下一页'])
                Z([3, 'nextPage'])
                Z([a, z[119][1],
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
                Z(z[116])
                Z(z[111])
                Z([3, '最后一页'])
                Z([3, 'lastPage'])
                Z(z[114])
                Z([3, 'page-last'])
                Z(z[116])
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
                Z([3, 'inline-error'])
                Z([a, z[56][1]])
            })(__WXML_GLOBAL__.ops_cached.$gwx_XC_9_1);
            return __WXML_GLOBAL__.ops_cached.$gwx_XC_9_1
        }
        __WXML_GLOBAL__.ops_set.$gwx_XC_9 = z;
        __WXML_GLOBAL__.ops_init.$gwx_XC_9 = true;
        var x = ['./pages/workshop/workshop.wxml'];
        d_[x[0]] = {}
        var m0 = function(e, s, r, gg) {
            var z = gz$gwx_XC_9_1()
            var oFBB = _n('view')
            _rz(z, oFBB, 'class', 0, e, s, gg)
            var cGBB = _n('view')
            _rz(z, cGBB, 'class', 1, e, s, gg)
            _(oFBB, cGBB)
            var oHBB = _mz(z, 'view', ['class', 2, 'style', 1], [], e, s, gg)
            var lIBB = _n('view')
            _rz(z, lIBB, 'class', 4, e, s, gg)
            var aJBB = _n('view')
            _rz(z, aJBB, 'class', 5, e, s, gg)
            var tKBB = _mz(z, 't-icon', ['name', 6, 'size', 1], [], e, s, gg)
            _(aJBB, tKBB)
            _(lIBB, aJBB)
            var eLBB = _n('view')
            var bMBB = _n('text')
            _rz(z, bMBB, 'class', 8, e, s, gg)
            var oNBB = _oz(z, 9, e, s, gg)
            _(bMBB, oNBB)
            _(eLBB, bMBB)
            var xOBB = _n('text')
            _rz(z, xOBB, 'class', 10, e, s, gg)
            var oPBB = _oz(z, 11, e, s, gg)
            _(xOBB, oPBB)
            _(eLBB, xOBB)
            _(lIBB, eLBB)
            _(oHBB, lIBB)
            _(oFBB, oHBB)
            var fQBB = _mz(z, 'scroll-view', ['enhanced', -1, 'scrollY', -1, 'class', 12, 'showScrollbar', 1], [], e, s, gg)
            var cRBB = _mz(z, 'view', ['class', 14, 'style', 1], [], e, s, gg)
            var oVBB = _mz(z, 'view', ['ariaLabel', 16, 'class', 1], [], e, s, gg)
            var lWBB = _mz(z, 'view', ['bindtap', 18, 'class', 1, 'data-type', 2], [], e, s, gg)
            var aXBB = _oz(z, 21, e, s, gg)
            _(lWBB, aXBB)
            _(oVBB, lWBB)
            var tYBB = _mz(z, 'view', ['bindtap', 22, 'class', 1, 'data-type', 2], [], e, s, gg)
            var eZBB = _oz(z, 25, e, s, gg)
            _(tYBB, eZBB)
            _(oVBB, tYBB)
            var b1BB = _mz(z, 'view', ['bindtap', 26, 'class', 1, 'data-type', 2], [], e, s, gg)
            var o2BB = _oz(z, 29, e, s, gg)
            _(b1BB, o2BB)
            _(oVBB, b1BB)
            _(cRBB, oVBB)
            var x3BB = _n('view')
            _rz(z, x3BB, 'class', 30, e, s, gg)
            var o4BB = _n('view')
            _rz(z, o4BB, 'class', 31, e, s, gg)
            var f5BB = _mz(z, 'view', ['bindtap', 32, 'class', 1, 'data-sort', 2], [], e, s, gg)
            var c6BB = _oz(z, 35, e, s, gg)
            _(f5BB, c6BB)
            _(o4BB, f5BB)
            var h7BB = _mz(z, 'view', ['bindtap', 36, 'class', 1, 'data-sort', 2], [], e, s, gg)
            var o8BB = _oz(z, 39, e, s, gg)
            _(h7BB, o8BB)
            _(o4BB, h7BB)
            _(x3BB, o4BB)
            var c9BB = _mz(z, 'view', ['bindtap', 40, 'class', 1], [], e, s, gg)
            var o0BB = _mz(z, 't-icon', ['name', 42, 'size', 1], [], e, s, gg)
            _(c9BB, o0BB)
            var lACB = _n('text')
            var aBCB = _oz(z, 44, e, s, gg)
            _(lACB, aBCB)
            _(c9BB, lACB)
            _(x3BB, c9BB)
            _(cRBB, x3BB)
            var hSBB = _v()
            _(cRBB, hSBB)
            if (_oz(z, 45, e, s, gg)) {
                hSBB.wxVkey = 1
                var tCCB = _n('view')
                _rz(z, tCCB, 'class', 46, e, s, gg)
                var eDCB = _n('view')
                _rz(z, eDCB, 'class', 47, e, s, gg)
                _(tCCB, eDCB)
                var bECB = _n('text')
                var oFCB = _oz(z, 48, e, s, gg)
                _(bECB, oFCB)
                _(tCCB, bECB)
                _(hSBB, tCCB)
            } else if (_oz(z, 49, e, s, gg)) {
                hSBB.wxVkey = 2
                var xGCB = _n('view')
                _rz(z, xGCB, 'class', 50, e, s, gg)
                var oHCB = _mz(z, 't-icon', ['name', 51, 'size', 1], [], e, s, gg)
                _(xGCB, oHCB)
                var fICB = _n('text')
                _rz(z, fICB, 'class', 53, e, s, gg)
                var cJCB = _oz(z, 54, e, s, gg)
                _(fICB, cJCB)
                _(xGCB, fICB)
                var hKCB = _n('text')
                _rz(z, hKCB, 'class', 55, e, s, gg)
                var oLCB = _oz(z, 56, e, s, gg)
                _(hKCB, oLCB)
                _(xGCB, hKCB)
                var cMCB = _mz(z, 'view', ['bindtap', 57, 'class', 1], [], e, s, gg)
                var oNCB = _oz(z, 59, e, s, gg)
                _(cMCB, oNCB)
                _(xGCB, cMCB)
                _(hSBB, xGCB)
            } else if (_oz(z, 60, e, s, gg)) {
                hSBB.wxVkey = 3
                var lOCB = _n('view')
                _rz(z, lOCB, 'class', 61, e, s, gg)
                var aPCB = _mz(z, 't-icon', ['name', 62, 'size', 1], [], e, s, gg)
                _(lOCB, aPCB)
                var tQCB = _n('text')
                _rz(z, tQCB, 'class', 64, e, s, gg)
                var eRCB = _oz(z, 65, e, s, gg)
                _(tQCB, eRCB)
                _(lOCB, tQCB)
                _(hSBB, lOCB)
            } else {
                hSBB.wxVkey = 4
                var bSCB = _n('view')
                _rz(z, bSCB, 'class', 66, e, s, gg)
                var oTCB = _v()
                _(bSCB, oTCB)
                var xUCB = function(fWCB, oVCB, cXCB, gg) {
                    var oZCB = _mz(z, 'view', ['bindtap', 69, 'class', 1, 'data-id', 2, 'hoverClass', 3], [], fWCB, oVCB, gg)
                    var c1CB = _n('view')
                    _rz(z, c1CB, 'class', 73, fWCB, oVCB, gg)
                    var o2CB = _mz(z, 'image', ['lazyLoad', -1, 'class', 74, 'mode', 1, 'referrerPolicy', 2, 'src', 3], [], fWCB, oVCB, gg)
                    _(c1CB, o2CB)
                    var l3CB = _n('view')
                    _rz(z, l3CB, 'class', 78, fWCB, oVCB, gg)
                    var a4CB = _oz(z, 79, fWCB, oVCB, gg)
                    _(l3CB, a4CB)
                    _(c1CB, l3CB)
                    var t5CB = _n('view')
                    _rz(z, t5CB, 'class', 80, fWCB, oVCB, gg)
                    var e6CB = _oz(z, 81, fWCB, oVCB, gg)
                    _(t5CB, e6CB)
                    _(c1CB, t5CB)
                    _(oZCB, c1CB)
                    var b7CB = _n('view')
                    _rz(z, b7CB, 'class', 82, fWCB, oVCB, gg)
                    var o8CB = _n('text')
                    _rz(z, o8CB, 'class', 83, fWCB, oVCB, gg)
                    var x9CB = _oz(z, 84, fWCB, oVCB, gg)
                    _(o8CB, x9CB)
                    _(b7CB, o8CB)
                    var o0CB = _n('view')
                    _rz(z, o0CB, 'class', 85, fWCB, oVCB, gg)
                    var fADB = _n('view')
                    _rz(z, fADB, 'class', 86, fWCB, oVCB, gg)
                    var cBDB = _oz(z, 87, fWCB, oVCB, gg)
                    _(fADB, cBDB)
                    _(o0CB, fADB)
                    var hCDB = _n('text')
                    _rz(z, hCDB, 'class', 88, fWCB, oVCB, gg)
                    var oDDB = _oz(z, 89, fWCB, oVCB, gg)
                    _(hCDB, oDDB)
                    _(o0CB, hCDB)
                    var cEDB = _n('text')
                    _rz(z, cEDB, 'class', 90, fWCB, oVCB, gg)
                    var oFDB = _oz(z, 91, fWCB, oVCB, gg)
                    _(cEDB, oFDB)
                    _(o0CB, cEDB)
                    _(b7CB, o0CB)
                    var lGDB = _n('view')
                    _rz(z, lGDB, 'class', 92, fWCB, oVCB, gg)
                    var aHDB = _mz(z, 'view', ['ariaLabel', 93, 'catchtap', 1, 'class', 2, 'data-id', 3], [], fWCB, oVCB, gg)
                    var tIDB = _mz(z, 't-icon', ['name', 97, 'size', 1], [], fWCB, oVCB, gg)
                    _(aHDB, tIDB)
                    var eJDB = _n('text')
                    var bKDB = _oz(z, 99, fWCB, oVCB, gg)
                    _(eJDB, bKDB)
                    _(aHDB, eJDB)
                    _(lGDB, aHDB)
                    var oLDB = _mz(z, 'view', ['ariaLabel', 100, 'catchtap', 1, 'class', 2, 'data-id', 3], [], fWCB, oVCB, gg)
                    var xMDB = _mz(z, 't-icon', ['name', 104, 'size', 1], [], fWCB, oVCB, gg)
                    _(oLDB, xMDB)
                    var oNDB = _n('text')
                    var fODB = _oz(z, 106, fWCB, oVCB, gg)
                    _(oNDB, fODB)
                    _(oLDB, oNDB)
                    _(lGDB, oLDB)
                    var cPDB = _n('text')
                    _rz(z, cPDB, 'class', 107, fWCB, oVCB, gg)
                    var hQDB = _oz(z, 108, fWCB, oVCB, gg)
                    _(cPDB, hQDB)
                    _(lGDB, cPDB)
                    _(b7CB, lGDB)
                    _(oZCB, b7CB)
                    _(cXCB, oZCB)
                    return cXCB
                }
                oTCB.wxXCkey = 4
                _2z(z, 67, xUCB, e, s, gg, oTCB, 'item', 'index', 'id')
                _(hSBB, bSCB)
            }
            var oTBB = _v()
            _(cRBB, oTBB)
            if (_oz(z, 109, e, s, gg)) {
                oTBB.wxVkey = 1
                var oRDB = _n('view')
                _rz(z, oRDB, 'class', 110, e, s, gg)
                var cSDB = _v()
                _(oRDB, cSDB)
                if (_oz(z, 111, e, s, gg)) {
                    cSDB.wxVkey = 1
                    var lUDB = _mz(z, 'view', ['ariaLabel', 112, 'bindtap', 1, 'class', 2], [], e, s, gg)
                    var aVDB = _mz(z, 't-icon', ['name', 115, 'size', 1], [], e, s, gg)
                    _(lUDB, aVDB)
                    _(cSDB, lUDB)
                }
                var tWDB = _mz(z, 'view', ['ariaLabel', 117, 'bindtap', 1, 'class', 2], [], e, s, gg)
                var eXDB = _mz(z, 't-icon', ['name', 120, 'size', 1], [], e, s, gg)
                _(tWDB, eXDB)
                _(oRDB, tWDB)
                var bYDB = _n('text')
                _rz(z, bYDB, 'class', 122, e, s, gg)
                var oZDB = _oz(z, 123, e, s, gg)
                _(bYDB, oZDB)
                _(oRDB, bYDB)
                var x1DB = _mz(z, 'view', ['ariaLabel', 124, 'bindtap', 1, 'class', 2], [], e, s, gg)
                var o2DB = _mz(z, 't-icon', ['name', 127, 'size', 1], [], e, s, gg)
                _(x1DB, o2DB)
                _(oRDB, x1DB)
                var oTDB = _v()
                _(oRDB, oTDB)
                if (_oz(z, 129, e, s, gg)) {
                    oTDB.wxVkey = 1
                    var f3DB = _mz(z, 'view', ['ariaLabel', 130, 'bindtap', 1, 'class', 2], [], e, s, gg)
                    var c4DB = _mz(z, 't-icon', ['name', 133, 'size', 1], [], e, s, gg)
                    _(f3DB, c4DB)
                    _(oTDB, f3DB)
                }
                cSDB.wxXCkey = 1
                cSDB.wxXCkey = 3
                oTDB.wxXCkey = 1
                oTDB.wxXCkey = 3
                _(oTBB, oRDB)
            }
            var cUBB = _v()
            _(cRBB, cUBB)
            if (_oz(z, 135, e, s, gg)) {
                cUBB.wxVkey = 1
                var h5DB = _n('view')
                _rz(z, h5DB, 'class', 136, e, s, gg)
                var o6DB = _oz(z, 137, e, s, gg)
                _(h5DB, o6DB)
                _(cUBB, h5DB)
            }
            hSBB.wxXCkey = 1
            hSBB.wxXCkey = 3
            hSBB.wxXCkey = 3
            hSBB.wxXCkey = 3
            oTBB.wxXCkey = 1
            oTBB.wxXCkey = 3
            cUBB.wxXCkey = 1
            _(fQBB, cRBB)
            _(oFBB, fQBB)
            _(r, oFBB)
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
            outerGlobal.__wxml_comp_version__ = 0.02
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
                if (typeof(outerGlobal.__webview_engine_version__) != 'undefined' && outerGlobal.__webview_engine_version__ + 1e-6 >= 0.02 + 1e-6 && outerGlobal.__mergeData__) {
                    env = outerGlobal.__mergeData__(env, dd);
                }
                try {
                    main(env, {}, root, global);
                    _tsd(root)
                    if (typeof(outerGlobal.__webview_engine_version__) == 'undefined' || outerGlobal.__webview_engine_version__ + 1e-6 < 0.01 + 1e-6) {
                        return _ev(root);
                    }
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
else __wxAppCode__['pages/workshop/workshop.wxml'] = $gwx_XC_9('./pages/workshop/workshop.wxml');

var noCss = typeof __vd_version_info__ !== 'undefined' && __vd_version_info__.noCss === true;
if (!noCss) {
    __wxAppCode__['pages/workshop/workshop.wxss'] = setCssToHead(["body{background:#f7efe6;height:100%}\n.", [1], "workshop-page{background:radial-gradient(circle at 88% 5%,hsla(30,53%,64%,.22),transparent 32%),linear-gradient(180deg,#fbf5ee,#f2e3d3);color:#39261d;height:100vh;overflow:hidden;position:relative}\n.", [1], "pixel-grid{background-image:linear-gradient(rgba(123,87,63,.06) ", [0, 1], ",transparent 0),linear-gradient(90deg,rgba(123,87,63,.06) ", [0, 1], ",transparent 0);background-size:", [0, 32], " ", [0, 32], ";inset:0;opacity:.34;pointer-events:none;position:absolute}\n.", [1], "workshop-header{-webkit-backdrop-filter:blur(", [0, 20], ");backdrop-filter:blur(", [0, 20], ");background:hsla(32,62%,96%,.92);border-bottom:", [0, 2], " solid rgba(122,88,66,.14);box-sizing:initial;left:0;padding-left:", [0, 26], ";position:fixed;right:0;top:0;z-index:20}\n.", [1], "archive-stats,.", [1], "author-row,.", [1], "brand-block,.", [1], "refresh-chip,.", [1], "sort-tabs,.", [1], "toolbar,.", [1], "work-type-tabs,.", [1], "workshop-header{-webkit-align-items:center;align-items:center;display:-webkit-flex;display:flex}\n.", [1], "brand-block{gap:", [0, 15], "}\n.", [1], "brand-icon{-webkit-align-items:center;align-items:center;background:#e6b97f;border-radius:", [0, 18], ";color:#67442f;display:-webkit-flex;display:flex;height:", [0, 62], ";-webkit-justify-content:center;justify-content:center;width:", [0, 62], "}\n.", [1], "brand-block \x3e wx-view:last-child{display:-webkit-flex;display:flex;-webkit-flex-direction:column;flex-direction:column}\n.", [1], "header-title{font-size:", [0, 30], ";font-weight:900}\n.", [1], "header-subtitle{color:#92735f;font-size:", [0, 15], ";font-weight:800;letter-spacing:", [0, 2], ";margin-top:", [0, 2], "}\n.", [1], "workshop-scroll{height:100%;position:relative;z-index:1}\n.", [1], "workshop-content{box-sizing:border-box;min-height:100%;padding-bottom:calc(", [0, 154], " + env(safe-area-inset-bottom));padding-left:", [0, 24], ";padding-right:", [0, 24], "}\n.", [1], "work-type-tabs{background:rgba(116,79,57,.08);border:", [0, 2], " solid rgba(122,88,66,.12);border-radius:", [0, 18], ";box-sizing:border-box;margin:", [0, 2], " 0 ", [0, 16], ";padding:", [0, 7], ";width:100%}\n.", [1], "work-type-tab{-webkit-align-items:center;align-items:center;border-radius:", [0, 13], ";color:#896c59;display:-webkit-flex;display:flex;-webkit-flex:1;flex:1;font-size:", [0, 22], ";font-weight:900;height:", [0, 58], ";-webkit-justify-content:center;justify-content:center;min-width:0}\n.", [1], "work-type-tab.", [1], "is-active{background:#754832;box-shadow:0 ", [0, 4], " 0 #543121;color:#fff8ef}\n.", [1], "toolbar{-webkit-justify-content:space-between;justify-content:space-between;margin:", [0, 2], " ", [0, 2], " ", [0, 19], "}\n.", [1], "sort-tabs{background:rgba(116,79,57,.1);border-radius:", [0, 20], ";gap:", [0, 8], ";padding:", [0, 7], "}\n.", [1], "sort-tab{border-radius:", [0, 15], ";color:#896c59;font-size:", [0, 23], ";font-weight:900;padding:", [0, 12], " ", [0, 24], "}\n.", [1], "sort-tab.", [1], "is-active{background:#b85c38;box-shadow:0 ", [0, 5], " 0 #8f4228;color:#fff}\n.", [1], "refresh-chip{color:#725240;font-size:", [0, 21], ";font-weight:800;gap:", [0, 8], "}\n.", [1], "archive-grid{display:grid;gap:", [0, 20], ";grid-template-columns:repeat(2,minmax(0,1fr))}\n.", [1], "archive-card{background:rgba(255,253,249,.94);border:", [0, 2], " solid rgba(122,88,66,.2);border-radius:", [0, 25], ";box-shadow:0 ", [0, 8], " 0 rgba(74,46,34,.08);min-width:0;overflow:hidden;transition:-webkit-transform .12s ease;transition:transform .12s ease;transition:transform .12s ease,-webkit-transform .12s ease}\n.", [1], "archive-card--pressed{-webkit-transform:translateY(", [0, 4], ") scale(.985);transform:translateY(", [0, 4], ") scale(.985)}\n.", [1], "preview-wrap{background:linear-gradient(145deg,#eee0d2,#fbf5ee);height:", [0, 310], ";overflow:hidden;position:relative}\n.", [1], "archive-preview{height:100%;width:100%}\n.", [1], "work-type-badge{background:rgba(184,92,56,.9);border-radius:", [0, 999], ";color:#fff;font-size:", [0, 18], ";font-weight:900;left:", [0, 12], ";padding:", [0, 7], " ", [0, 12], ";position:absolute;top:", [0, 12], "}\n.", [1], "work-type-badge.", [1], "is-build{background:rgba(78,101,57,.9)}\n.", [1], "item-count{background:rgba(57,38,29,.76);border-radius:", [0, 999], ";bottom:", [0, 12], ";color:#fff;font-size:", [0, 18], ";font-weight:800;padding:", [0, 7], " ", [0, 12], ";position:absolute;right:", [0, 12], "}\n.", [1], "archive-copy{padding:", [0, 19], "}\n.", [1], "archive-title{display:block;font-size:", [0, 26], ";font-weight:900;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}\n.", [1], "author-row{margin-top:", [0, 14], ";min-width:0}\n.", [1], "author-avatar{-webkit-align-items:center;align-items:center;background:#e6b97f;border-radius:", [0, 12], ";color:#6c472f;display:-webkit-flex;display:flex;-webkit-flex:none;flex:none;font-size:", [0, 18], ";font-weight:900;height:", [0, 37], ";-webkit-justify-content:center;justify-content:center;width:", [0, 37], "}\n.", [1], "author-name{color:#765b49;font-size:", [0, 20], ";margin-left:", [0, 9], ";min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}\n.", [1], "published-time{color:#a38a79;-webkit-flex:none;flex:none;font-size:", [0, 17], ";margin-left:auto}\n.", [1], "archive-stats{color:#896957;gap:", [0, 13], ";margin-top:", [0, 16], "}\n.", [1], "archive-stats \x3e wx-view{-webkit-align-items:center;align-items:center;display:-webkit-flex;display:flex;font-size:", [0, 19], ";gap:", [0, 5], "}\n.", [1], "stat-action{border-radius:", [0, 12], ";-webkit-justify-content:center;justify-content:center;min-height:", [0, 42], ";min-width:", [0, 48], "}\n.", [1], "stat-action.", [1], "is-active{background:#f8ded0;color:#b6482d}\n.", [1], "gender-tag{background:#f1dfcc;border-radius:", [0, 999], ";color:#875139;font-size:", [0, 17], ";font-weight:800;margin-left:auto;padding:", [0, 6], " ", [0, 10], "}\n.", [1], "gender-tag.", [1], "is-build{background:#e3ead6;color:#52633e}\n.", [1], "state-card{-webkit-align-items:center;align-items:center;background:rgba(255,253,249,.9);border:", [0, 2], " solid rgba(122,88,66,.2);border-radius:", [0, 28], ";color:#806552;display:-webkit-flex;display:flex;-webkit-flex-direction:column;flex-direction:column;gap:", [0, 17], ";-webkit-justify-content:center;justify-content:center;min-height:", [0, 330], ";padding:", [0, 30], ";text-align:center}\n.", [1], "loading-orb{-webkit-animation:spin .9s linear infinite;animation:spin .9s linear infinite;border:", [0, 7], " solid rgba(184,92,56,.18);border-radius:50%;border-top-color:#b85c38;height:", [0, 48], ";width:", [0, 48], "}\n@-webkit-keyframes spin{to{-webkit-transform:rotate(1turn);transform:rotate(1turn)}\n}@keyframes spin{to{-webkit-transform:rotate(1turn);transform:rotate(1turn)}\n}.", [1], "error-card{color:#8f3a1d}\n.", [1], "state-title{font-size:", [0, 28], ";font-weight:900}\n.", [1], "state-message{color:#846657;font-size:", [0, 22], "}\n.", [1], "retry-button{background:#b85c38;border-radius:", [0, 16], ";color:#fff;font-size:", [0, 22], ";font-weight:900;padding:", [0, 14], " ", [0, 23], "}\n.", [1], "pagination-controls{gap:", [0, 12], ";margin-top:", [0, 28], ";padding:", [0, 12], " ", [0, 8], " ", [0, 4], "}\n.", [1], "page-btn,.", [1], "pagination-controls{-webkit-align-items:center;align-items:center;display:-webkit-flex;display:flex;-webkit-justify-content:center;justify-content:center}\n.", [1], "page-btn{background:#e4b47c;border:", [0, 2], " solid #bd8858;border-radius:", [0, 14], ";box-shadow:0 ", [0, 4], " 0 rgba(91,55,38,.22);box-sizing:border-box;color:#43291e;font-size:", [0, 24], ";font-weight:900;height:", [0, 56], ";min-width:", [0, 56], "}\n.", [1], "page-btn.", [1], "sm{min-width:", [0, 48], "}\n.", [1], "page-btn.", [1], "disabled{opacity:.35}\n.", [1], "page-info{color:#654735;font-size:", [0, 22], ";font-weight:900;min-width:", [0, 80], ";text-align:center}\n.", [1], "inline-error{background:#fff1ec;border-radius:", [0, 17], ";color:#8f3a1d;font-size:", [0, 21], ";margin-top:", [0, 18], ";padding:", [0, 17], "}\n@media (prefers-color-scheme:dark){body{background:#21140f}\n.", [1], "workshop-page{background:linear-gradient(180deg,#2a1912,#1f130e);color:#f3e5d7}\n.", [1], "workshop-header{background:rgba(36,22,16,.92)}\n.", [1], "archive-card,.", [1], "state-card{background:rgba(54,34,25,.95)}\n.", [1], "preview-wrap{background:#241711}\n.", [1], "page-btn{background:#79513b;border-color:#d4a373;box-shadow:0 ", [0, 4], " 0 rgba(0,0,0,.3);color:#fff4e6}\n.", [1], "page-info{color:#f0d6c2}\n}@media (prefers-reduced-motion:reduce){.", [1], "loading-orb{-webkit-animation:none;animation:none}\n.", [1], "archive-card{transition:none}\n}", ], "Some selectors are not allowed in component wxss, including tag name selectors, ID selectors, and attribute selectors.(./pages/workshop/workshop.wxss:1:6541)", {
        path: "./pages/workshop/workshop.wxss"
    });
}