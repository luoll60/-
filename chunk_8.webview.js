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
                Z([3, 'pixel-grid'])
                Z([3, 'detail-header'])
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
                Z([3, '返回'])
                Z([3, 'goBack'])
                Z([3, 'header-back'])
                Z([3, 'chevron-left'])
                Z([3, '38rpx'])
                Z([3, 'header-copy'])
                Z([3, 'header-title'])
                Z([3, '工坊作品'])
                Z([3, 'header-subtitle'])
                Z([3, 'WORKSHOP ARCHIVE'])
                Z([3, 'detail-scroll'])
                Z([
                    [7],
                    [3, 'scrollIntoView']
                ])
                Z([1, false])
                Z([3, 'detail-content'])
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
                Z([
                    [7],
                    [3, 'loading']
                ])
                Z([3, 'state-card'])
                Z([3, 'loading-orb'])
                Z([3, '正在打开存档…'])
                Z([
                    [7],
                    [3, 'errorMessage']
                ])
                Z([3, 'state-card error-card'])
                Z([3, 'error-circle'])
                Z([3, '52rpx'])
                Z([a, [
                    [7],
                    [3, 'errorMessage']
                ]])
                Z([3, 'retry'])
                Z([3, 'primary-button'])
                Z([3, '重新加载'])
                Z([
                    [7],
                    [3, 'post']
                ])
                Z([3, 'preview-card'])
                Z([3, 'work-preview'])
                Z([a, [3, 'preview-stage '],
                    [
                        [2, '?:'],
                        [
                            [6],
                            [
                                [7],
                                [3, 'post']
                            ],
                            [3, 'isBuild']
                        ],
                        [1, 'is-build'],
                        [1, '']
                    ]
                ])
                Z([a, [3, 'detail-preview '], z[34][2]])
                Z([
                    [2, '?:'],
                    [
                        [6],
                        [
                            [7],
                            [3, 'post']
                        ],
                        [3, 'isBuild']
                    ],
                    [1, 'widthFix'],
                    [1, 'aspectFit']
                ])
                Z([3, 'no-referrer'])
                Z([
                    [6],
                    [
                        [7],
                        [3, 'post']
                    ],
                    [3, 'previewImage']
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
                Z([a, [3, 'highlight-layer '],
                    [
                        [2, '?:'],
                        [
                            [7],
                            [3, 'highlightDense']
                        ],
                        [1, 'is-dense'],
                        [1, '']
                    ]
                ])
                Z([
                    [7],
                    [3, 'activeHighlights']
                ])
                Z([3, 'key'])
                Z([3, 'material-highlight'])
                Z([
                    [6],
                    [
                        [7],
                        [3, 'item']
                    ],
                    [3, 'style']
                ])
                Z([3, 'highlight-pulse'])
                Z([3, 'highlight-core'])
                Z([3, 'highlight-caption'])
                Z([a, [3, '已定位：'],
                    [
                        [7],
                        [3, 'activePieceName']
                    ],
                    [3, ' · '],
                    [
                        [6],
                        [
                            [7],
                            [3, 'activeHighlights']
                        ],
                        [3, 'length']
                    ],
                    [3, ' 件']
                ])
                Z([3, 'preview-meta'])
                Z([a, [
                    [6],
                    [
                        [7],
                        [3, 'post']
                    ],
                    [3, 'workTypeText']
                ]])
                Z([a, [
                    [6],
                    [
                        [7],
                        [3, 'post']
                    ],
                    [3, 'detailCountText']
                ]])
                Z([3, 'info-card'])
                Z([3, 'post-title'])
                Z([a, [
                    [6],
                    [
                        [7],
                        [3, 'post']
                    ],
                    [3, 'title']
                ]])
                Z([3, 'author-row'])
                Z([3, 'author-avatar'])
                Z([a, [
                    [6],
                    [
                        [7],
                        [3, 'post']
                    ],
                    [3, 'authorInitial']
                ]])
                Z([3, 'author-copy'])
                Z([a, [
                    [6],
                    [
                        [7],
                        [3, 'post']
                    ],
                    [3, 'authorName']
                ]])
                Z([a, [
                    [6],
                    [
                        [7],
                        [3, 'post']
                    ],
                    [3, 'publishedText']
                ]])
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
                Z([a, [
                        [2, '?:'],
                        [
                            [6],
                            [
                                [7],
                                [3, 'post']
                            ],
                            [3, 'liked']
                        ],
                        [1, '已点赞'],
                        [1, '点赞']
                    ], z[48][3],
                    [
                        [6],
                        [
                            [7],
                            [3, 'post']
                        ],
                        [3, 'likeCount']
                    ]
                ])
                Z([3, 'toggleFavorite'])
                Z([a, z[63][1],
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
                    ], z[63][3], z[63][4]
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
                Z(z[65])
                Z([a, [
                        [2, '?:'],
                        [
                            [6],
                            [
                                [7],
                                [3, 'post']
                            ],
                            [3, 'favorited']
                        ],
                        [1, '已收藏'],
                        [1, '收藏']
                    ], z[48][3],
                    [
                        [6],
                        [
                            [7],
                            [3, 'post']
                        ],
                        [3, 'favoriteCount']
                    ]
                ])
                Z([
                    [6],
                    [
                        [7],
                        [3, 'post']
                    ],
                    [3, 'body']
                ])
                Z([3, 'post-body'])
                Z([a, [
                    [6],
                    [
                        [7],
                        [3, 'post']
                    ],
                    [3, 'body']
                ]])
                Z([
                    [6],
                    [
                        [7],
                        [3, 'post']
                    ],
                    [3, 'isBuild']
                ])
                Z([3, 'build-info-card'])
                Z([3, 'section-heading'])
                Z([3, '建筑信息'])
                Z([a, [
                    [6],
                    [
                        [7],
                        [3, 'post']
                    ],
                    [3, 'metaText']
                ]])
                Z([3, 'build-info-grid'])
                Z([
                    [6],
                    [
                        [7],
                        [3, 'post']
                    ],
                    [3, 'buildInfo']
                ])
                Z([3, 'label'])
                Z([3, 'build-info-row'])
                Z([a, [
                    [6],
                    [
                        [7],
                        [3, 'item']
                    ],
                    [3, 'label']
                ]])
                Z([a, [
                    [6],
                    [
                        [7],
                        [3, 'item']
                    ],
                    [3, 'value']
                ]])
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
                Z([3, 'pieces-card'])
                Z(z[77])
                Z([a, [
                    [6],
                    [
                        [7],
                        [3, 'post']
                    ],
                    [3, 'sectionTitle']
                ]])
                Z([a, [
                    [6],
                    [
                        [7],
                        [3, 'post']
                    ],
                    [3, 'sectionCountText']
                ]])
                Z(z[75])
                Z([3, 'highlight-hint'])
                Z([3, '点击素材，可在上方预览图中定位；再次点击可取消。'])
                Z([3, 'piece-grid'])
                Z([
                    [6],
                    [
                        [7],
                        [3, 'post']
                    ],
                    [3, 'pieces']
                ])
                Z(z[42])
                Z([3, 'toggleBuildPieceHighlight'])
                Z([a, [3, 'piece-chip '],
                    [
                        [2, '?:'],
                        [
                            [2, '==='],
                            [
                                [7],
                                [3, 'activePieceKey']
                            ],
                            [
                                [6],
                                [
                                    [7],
                                    [3, 'item']
                                ],
                                [3, 'key']
                            ]
                        ],
                        [1, 'is-active'],
                        [1, '']
                    ]
                ])
                Z([
                    [6],
                    [
                        [7],
                        [3, 'item']
                    ],
                    [3, 'key']
                ])
                Z([a, [
                    [6],
                    [
                        [7],
                        [3, 'item']
                    ],
                    [3, 'name']
                ]])
                Z([a, z[84][1]])
                Z([3, 'copyCommunityUrl'])
                Z([3, 'community-button'])
                Z([3, 'link'])
                Z(z[65])
                Z([3, '复制社区原页地址'])
            })(__WXML_GLOBAL__.ops_cached.$gwx_XC_8_1);
            return __WXML_GLOBAL__.ops_cached.$gwx_XC_8_1
        }
        __WXML_GLOBAL__.ops_set.$gwx_XC_8 = z;
        __WXML_GLOBAL__.ops_init.$gwx_XC_8 = true;
        var x = ['./pages/workshop/detail/detail.wxml'];
        d_[x[0]] = {}
        var m0 = function(e, s, r, gg) {
            var z = gz$gwx_XC_8_1()
            var hA9 = _n('view')
            _rz(z, hA9, 'class', 0, e, s, gg)
            var oB9 = _n('view')
            _rz(z, oB9, 'class', 1, e, s, gg)
            _(hA9, oB9)
            var cC9 = _mz(z, 'view', ['class', 2, 'style', 1], [], e, s, gg)
            var oD9 = _mz(z, 'view', ['ariaLabel', 4, 'bindtap', 1, 'class', 2], [], e, s, gg)
            var lE9 = _mz(z, 't-icon', ['name', 7, 'size', 1], [], e, s, gg)
            _(oD9, lE9)
            _(cC9, oD9)
            var aF9 = _n('view')
            _rz(z, aF9, 'class', 9, e, s, gg)
            var tG9 = _n('text')
            _rz(z, tG9, 'class', 10, e, s, gg)
            var eH9 = _oz(z, 11, e, s, gg)
            _(tG9, eH9)
            _(aF9, tG9)
            var bI9 = _n('text')
            _rz(z, bI9, 'class', 12, e, s, gg)
            var oJ9 = _oz(z, 13, e, s, gg)
            _(bI9, oJ9)
            _(aF9, bI9)
            _(cC9, aF9)
            _(hA9, cC9)
            var xK9 = _mz(z, 'scroll-view', ['enhanced', -1, 'scrollWithAnimation', -1, 'scrollY', -1, 'class', 14, 'scrollIntoView', 1, 'showScrollbar', 2], [], e, s, gg)
            var oL9 = _mz(z, 'view', ['class', 17, 'style', 1], [], e, s, gg)
            var fM9 = _v()
            _(oL9, fM9)
            if (_oz(z, 19, e, s, gg)) {
                fM9.wxVkey = 1
                var cN9 = _n('view')
                _rz(z, cN9, 'class', 20, e, s, gg)
                var hO9 = _n('view')
                _rz(z, hO9, 'class', 21, e, s, gg)
                _(cN9, hO9)
                var oP9 = _n('text')
                var cQ9 = _oz(z, 22, e, s, gg)
                _(oP9, cQ9)
                _(cN9, oP9)
                _(fM9, cN9)
            } else if (_oz(z, 23, e, s, gg)) {
                fM9.wxVkey = 2
                var oR9 = _n('view')
                _rz(z, oR9, 'class', 24, e, s, gg)
                var lS9 = _mz(z, 't-icon', ['name', 25, 'size', 1], [], e, s, gg)
                _(oR9, lS9)
                var aT9 = _n('text')
                var tU9 = _oz(z, 27, e, s, gg)
                _(aT9, tU9)
                _(oR9, aT9)
                var eV9 = _mz(z, 'view', ['bindtap', 28, 'class', 1], [], e, s, gg)
                var bW9 = _oz(z, 30, e, s, gg)
                _(eV9, bW9)
                _(oR9, eV9)
                _(fM9, oR9)
            } else if (_oz(z, 31, e, s, gg)) {
                fM9.wxVkey = 3
                var oZ9 = _mz(z, 'view', ['class', 32, 'id', 1], [], e, s, gg)
                var f19 = _n('view')
                _rz(z, f19, 'class', 34, e, s, gg)
                var h39 = _mz(z, 'image', ['class', 35, 'mode', 1, 'referrerPolicy', 2, 'src', 3], [], e, s, gg)
                _(f19, h39)
                var c29 = _v()
                _(f19, c29)
                if (_oz(z, 39, e, s, gg)) {
                    c29.wxVkey = 1
                    var o49 = _n('view')
                    _rz(z, o49, 'class', 40, e, s, gg)
                    var c59 = _v()
                    _(o49, c59)
                    var o69 = function(a89, l79, t99, gg) {
                        var bA0 = _mz(z, 'view', ['class', 43, 'style', 1], [], a89, l79, gg)
                        var oB0 = _n('view')
                        _rz(z, oB0, 'class', 45, a89, l79, gg)
                        _(bA0, oB0)
                        var xC0 = _n('view')
                        _rz(z, xC0, 'class', 46, a89, l79, gg)
                        _(bA0, xC0)
                        _(t99, bA0)
                        return t99
                    }
                    c59.wxXCkey = 2
                    _2z(z, 41, o69, e, s, gg, c59, 'item', 'index', 'key')
                    var oD0 = _n('view')
                    _rz(z, oD0, 'class', 47, e, s, gg)
                    var fE0 = _oz(z, 48, e, s, gg)
                    _(oD0, fE0)
                    _(o49, oD0)
                    _(c29, o49)
                }
                c29.wxXCkey = 1
                _(oZ9, f19)
                var cF0 = _n('view')
                _rz(z, cF0, 'class', 49, e, s, gg)
                var hG0 = _n('text')
                var oH0 = _oz(z, 50, e, s, gg)
                _(hG0, oH0)
                _(cF0, hG0)
                var cI0 = _n('text')
                var oJ0 = _oz(z, 51, e, s, gg)
                _(cI0, oJ0)
                _(cF0, cI0)
                _(oZ9, cF0)
                _(fM9, oZ9)
                var lK0 = _n('view')
                _rz(z, lK0, 'class', 52, e, s, gg)
                var tM0 = _n('text')
                _rz(z, tM0, 'class', 53, e, s, gg)
                var eN0 = _oz(z, 54, e, s, gg)
                _(tM0, eN0)
                _(lK0, tM0)
                var bO0 = _n('view')
                _rz(z, bO0, 'class', 55, e, s, gg)
                var oP0 = _n('view')
                _rz(z, oP0, 'class', 56, e, s, gg)
                var xQ0 = _oz(z, 57, e, s, gg)
                _(oP0, xQ0)
                _(bO0, oP0)
                var oR0 = _n('view')
                _rz(z, oR0, 'class', 58, e, s, gg)
                var fS0 = _n('text')
                var cT0 = _oz(z, 59, e, s, gg)
                _(fS0, cT0)
                _(oR0, fS0)
                var hU0 = _n('text')
                var oV0 = _oz(z, 60, e, s, gg)
                _(hU0, oV0)
                _(oR0, hU0)
                _(bO0, oR0)
                _(lK0, bO0)
                var cW0 = _n('view')
                _rz(z, cW0, 'class', 61, e, s, gg)
                var oX0 = _mz(z, 'view', ['bindtap', 62, 'class', 1], [], e, s, gg)
                var lY0 = _mz(z, 't-icon', ['name', 64, 'size', 1], [], e, s, gg)
                _(oX0, lY0)
                var aZ0 = _n('text')
                var t10 = _oz(z, 66, e, s, gg)
                _(aZ0, t10)
                _(oX0, aZ0)
                _(cW0, oX0)
                var e20 = _mz(z, 'view', ['bindtap', 67, 'class', 1], [], e, s, gg)
                var b30 = _mz(z, 't-icon', ['name', 69, 'size', 1], [], e, s, gg)
                _(e20, b30)
                var o40 = _n('text')
                var x50 = _oz(z, 71, e, s, gg)
                _(o40, x50)
                _(e20, o40)
                _(cW0, e20)
                _(lK0, cW0)
                var aL0 = _v()
                _(lK0, aL0)
                if (_oz(z, 72, e, s, gg)) {
                    aL0.wxVkey = 1
                    var o60 = _n('text')
                    _rz(z, o60, 'class', 73, e, s, gg)
                    var f70 = _oz(z, 74, e, s, gg)
                    _(o60, f70)
                    _(aL0, o60)
                }
                aL0.wxXCkey = 1
                _(fM9, lK0)
                var oX9 = _v()
                _(fM9, oX9)
                if (_oz(z, 75, e, s, gg)) {
                    oX9.wxVkey = 1
                    var c80 = _n('view')
                    _rz(z, c80, 'class', 76, e, s, gg)
                    var h90 = _n('view')
                    _rz(z, h90, 'class', 77, e, s, gg)
                    var o00 = _n('text')
                    var cAAB = _oz(z, 78, e, s, gg)
                    _(o00, cAAB)
                    _(h90, o00)
                    var oBAB = _n('text')
                    var lCAB = _oz(z, 79, e, s, gg)
                    _(oBAB, lCAB)
                    _(h90, oBAB)
                    _(c80, h90)
                    var aDAB = _n('view')
                    _rz(z, aDAB, 'class', 80, e, s, gg)
                    var tEAB = _v()
                    _(aDAB, tEAB)
                    var eFAB = function(oHAB, bGAB, xIAB, gg) {
                        var fKAB = _n('view')
                        _rz(z, fKAB, 'class', 83, oHAB, bGAB, gg)
                        var cLAB = _n('text')
                        var hMAB = _oz(z, 84, oHAB, bGAB, gg)
                        _(cLAB, hMAB)
                        _(fKAB, cLAB)
                        var oNAB = _n('text')
                        var cOAB = _oz(z, 85, oHAB, bGAB, gg)
                        _(oNAB, cOAB)
                        _(fKAB, oNAB)
                        _(xIAB, fKAB)
                        return xIAB
                    }
                    tEAB.wxXCkey = 2
                    _2z(z, 81, eFAB, e, s, gg, tEAB, 'item', 'index', 'label')
                    _(c80, aDAB)
                    _(oX9, c80)
                }
                var xY9 = _v()
                _(fM9, xY9)
                if (_oz(z, 86, e, s, gg)) {
                    xY9.wxVkey = 1
                    var oPAB = _n('view')
                    _rz(z, oPAB, 'class', 87, e, s, gg)
                    var aRAB = _n('view')
                    _rz(z, aRAB, 'class', 88, e, s, gg)
                    var tSAB = _n('text')
                    var eTAB = _oz(z, 89, e, s, gg)
                    _(tSAB, eTAB)
                    _(aRAB, tSAB)
                    var bUAB = _n('text')
                    var oVAB = _oz(z, 90, e, s, gg)
                    _(bUAB, oVAB)
                    _(aRAB, bUAB)
                    _(oPAB, aRAB)
                    var lQAB = _v()
                    _(oPAB, lQAB)
                    if (_oz(z, 91, e, s, gg)) {
                        lQAB.wxVkey = 1
                        var xWAB = _n('text')
                        _rz(z, xWAB, 'class', 92, e, s, gg)
                        var oXAB = _oz(z, 93, e, s, gg)
                        _(xWAB, oXAB)
                        _(lQAB, xWAB)
                    }
                    var fYAB = _n('view')
                    _rz(z, fYAB, 'class', 94, e, s, gg)
                    var cZAB = _v()
                    _(fYAB, cZAB)
                    var h1AB = function(c3AB, o2AB, o4AB, gg) {
                        var a6AB = _mz(z, 'view', ['bindtap', 97, 'class', 1, 'data-key', 2], [], c3AB, o2AB, gg)
                        var t7AB = _n('text')
                        var e8AB = _oz(z, 100, c3AB, o2AB, gg)
                        _(t7AB, e8AB)
                        _(a6AB, t7AB)
                        var b9AB = _n('text')
                        var o0AB = _oz(z, 101, c3AB, o2AB, gg)
                        _(b9AB, o0AB)
                        _(a6AB, b9AB)
                        _(o4AB, a6AB)
                        return o4AB
                    }
                    cZAB.wxXCkey = 2
                    _2z(z, 95, h1AB, e, s, gg, cZAB, 'item', 'index', 'key')
                    _(oPAB, fYAB)
                    lQAB.wxXCkey = 1
                    _(xY9, oPAB)
                }
                var xABB = _mz(z, 'view', ['bindtap', 102, 'class', 1], [], e, s, gg)
                var oBBB = _mz(z, 't-icon', ['name', 104, 'size', 1], [], e, s, gg)
                _(xABB, oBBB)
                var fCBB = _n('text')
                var cDBB = _oz(z, 106, e, s, gg)
                _(fCBB, cDBB)
                _(xABB, fCBB)
                _(fM9, xABB)
                oX9.wxXCkey = 1
                xY9.wxXCkey = 1
            }
            fM9.wxXCkey = 1
            fM9.wxXCkey = 3
            fM9.wxXCkey = 3
            _(xK9, oL9)
            _(hA9, xK9)
            _(r, hA9)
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
                g = "$gwx_XC_8";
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
if (__vd_version_info__.delayedGwx || false) $gwx_XC_8();
if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/workshop/detail/detail.wxml'] = [$gwx_XC_8, './pages/workshop/detail/detail.wxml'];
else __wxAppCode__['pages/workshop/detail/detail.wxml'] = $gwx_XC_8('./pages/workshop/detail/detail.wxml');

var noCss = typeof __vd_version_info__ !== 'undefined' && __vd_version_info__.noCss === true;
if (!noCss) {
    __wxAppCode__['pages/workshop/detail/detail.wxss'] = setCssToHead(["body{background:#f7efe6;height:100%}\n.", [1], "detail-page{background:linear-gradient(180deg,#fbf5ee,#f2e3d3);color:#39261d;height:100vh;overflow:hidden;position:relative}\n.", [1], "pixel-grid{background-image:linear-gradient(rgba(123,87,63,.06) ", [0, 1], ",transparent 0),linear-gradient(90deg,rgba(123,87,63,.06) ", [0, 1], ",transparent 0);background-size:", [0, 32], " ", [0, 32], ";inset:0;opacity:.34;pointer-events:none;position:absolute}\n.", [1], "detail-header{-webkit-backdrop-filter:blur(", [0, 20], ");backdrop-filter:blur(", [0, 20], ");background:hsla(32,62%,96%,.92);border-bottom:", [0, 2], " solid rgba(122,88,66,.14);box-sizing:initial;gap:", [0, 15], ";left:0;padding-left:", [0, 24], ";position:fixed;right:0;top:0;z-index:20}\n.", [1], "detail-header,.", [1], "header-back{-webkit-align-items:center;align-items:center;display:-webkit-flex;display:flex}\n.", [1], "header-back{background:#8f5a3b;border:", [0, 2], " solid #6f4029;border-radius:", [0, 18], ";box-shadow:0 ", [0, 4], " 0 rgba(75,39,24,.24);color:#fff7ee;height:", [0, 62], ";-webkit-justify-content:center;justify-content:center;width:", [0, 62], "}\n.", [1], "header-copy{display:-webkit-flex;display:flex;-webkit-flex-direction:column;flex-direction:column}\n.", [1], "header-title{font-size:", [0, 30], ";font-weight:900}\n.", [1], "header-subtitle{color:#92735f;font-size:", [0, 15], ";font-weight:800;letter-spacing:", [0, 2], ";margin-top:", [0, 2], "}\n.", [1], "detail-scroll{height:100%;position:relative;z-index:1}\n.", [1], "detail-content{box-sizing:border-box;min-height:100%;padding-bottom:calc(", [0, 55], " + env(safe-area-inset-bottom));padding-left:", [0, 27], ";padding-right:", [0, 27], "}\n.", [1], "build-info-card,.", [1], "info-card,.", [1], "pieces-card,.", [1], "preview-card,.", [1], "state-card{background:rgba(255,253,249,.94);border:", [0, 2], " solid rgba(122,88,66,.2);border-radius:", [0, 28], ";box-shadow:0 ", [0, 9], " 0 rgba(74,46,34,.08);overflow:hidden}\n.", [1], "preview-card,.", [1], "preview-stage{position:relative}\n.", [1], "preview-stage.", [1], "is-build{min-height:", [0, 300], "}\n.", [1], "detail-preview,.", [1], "preview-stage.", [1], "is-build{background:linear-gradient(145deg,#eee0d2,#fbf5ee)}\n.", [1], "detail-preview{display:block;height:", [0, 690], ";width:100%}\n.", [1], "detail-preview.", [1], "is-build{height:auto;min-height:", [0, 300], "}\n.", [1], "highlight-layer{inset:0;overflow:hidden;pointer-events:none;position:absolute;z-index:3}\n.", [1], "material-highlight{height:", [0, 50], ";position:absolute;-webkit-transform:translate(-50%,-50%);transform:translate(-50%,-50%);width:", [0, 50], "}\n.", [1], "highlight-core,.", [1], "highlight-pulse{border-radius:50%;position:absolute}\n.", [1], "highlight-pulse{-webkit-animation:material-pulse 1.15s ease-in-out infinite;animation:material-pulse 1.15s ease-in-out infinite;background:rgba(255,189,46,.24);border:", [0, 5], " solid #fff4a8;box-shadow:0 0 0 ", [0, 5], " rgba(129,55,20,.72),0 0 ", [0, 28], " ", [0, 12], " rgba(255,177,32,.82);inset:0}\n.", [1], "highlight-layer.", [1], "is-dense .", [1], "material-highlight{height:", [0, 40], ";width:", [0, 40], "}\n.", [1], "highlight-layer.", [1], "is-dense .", [1], "highlight-pulse{-webkit-animation:none;animation:none;box-shadow:0 0 0 ", [0, 4], " rgba(129,55,20,.68),0 0 ", [0, 18], " ", [0, 7], " rgba(255,177,32,.72)}\n.", [1], "highlight-core{background:#fff7bd;border:", [0, 3], " solid #6d2d13;box-shadow:0 0 ", [0, 10], " #fff;height:", [0, 13], ";left:50%;top:50%;-webkit-transform:translate(-50%,-50%);transform:translate(-50%,-50%);width:", [0, 13], "}\n.", [1], "highlight-caption{background:rgba(72,35,22,.84);border:", [0, 2], " solid rgba(255,244,168,.78);border-radius:", [0, 999], ";box-shadow:0 ", [0, 5], " ", [0, 16], " rgba(42,20,10,.24);box-sizing:border-box;color:#fff9d7;font-size:", [0, 19], ";font-weight:900;left:", [0, 18], ";max-width:calc(100% - ", [0, 36], ");overflow:hidden;padding:", [0, 9], " ", [0, 16], ";position:absolute;text-overflow:ellipsis;top:", [0, 18], ";white-space:nowrap}\n.", [1], "preview-meta{bottom:", [0, 18], ";display:-webkit-flex;display:flex;gap:", [0, 9], ";position:absolute;right:", [0, 18], "}\n.", [1], "preview-meta wx-text{background:rgba(57,38,29,.78);border-radius:", [0, 999], ";color:#fff;font-size:", [0, 19], ";font-weight:800;padding:", [0, 8], " ", [0, 13], "}\n.", [1], "build-info-card,.", [1], "info-card,.", [1], "pieces-card{margin-top:", [0, 22], ";padding:", [0, 27], "}\n.", [1], "post-title{display:block;font-size:", [0, 35], ";font-weight:900;line-height:1.3}\n.", [1], "author-row{margin-top:", [0, 20], "}\n.", [1], "author-avatar,.", [1], "author-row{-webkit-align-items:center;align-items:center;display:-webkit-flex;display:flex}\n.", [1], "author-avatar{background:#e6b97f;border-radius:", [0, 18], ";color:#6c472f;-webkit-flex:none;flex:none;font-size:", [0, 25], ";font-weight:900;height:", [0, 58], ";-webkit-justify-content:center;justify-content:center;width:", [0, 58], "}\n.", [1], "author-copy{display:-webkit-flex;display:flex;-webkit-flex-direction:column;flex-direction:column;margin-left:", [0, 13], ";min-width:0}\n.", [1], "author-copy wx-text:first-child{font-size:", [0, 24], ";font-weight:900}\n.", [1], "author-copy wx-text:last-child{color:#9a806e;font-size:", [0, 18], ";margin-top:", [0, 3], "}\n.", [1], "reaction-actions{display:grid;gap:", [0, 13], ";grid-template-columns:repeat(2,minmax(0,1fr));margin-top:", [0, 20], "}\n.", [1], "reaction-button{-webkit-align-items:center;align-items:center;background:#f3e5d6;border:", [0, 2], " solid rgba(122,88,66,.2);border-radius:", [0, 17], ";color:#765c4b;display:-webkit-flex;display:flex;font-size:", [0, 21], ";font-weight:900;gap:", [0, 8], ";height:", [0, 68], ";-webkit-justify-content:center;justify-content:center;min-width:0}\n.", [1], "reaction-button.", [1], "is-active{background:#f8ded0;border-color:#b85c38;color:#a33f25}\n.", [1], "reaction-button.", [1], "is-busy{opacity:.55}\n.", [1], "post-body{border-top:", [0, 2], " solid rgba(122,88,66,.11);color:#765c4b;display:block;font-size:", [0, 23], ";line-height:1.7;margin-top:", [0, 22], ";padding-top:", [0, 21], ";white-space:pre-wrap}\n.", [1], "section-heading{-webkit-align-items:center;align-items:center;display:-webkit-flex;display:flex;-webkit-justify-content:space-between;justify-content:space-between}\n.", [1], "section-heading wx-text:first-child{font-size:", [0, 27], ";font-weight:900}\n.", [1], "section-heading wx-text:last-child{color:#9a806e;font-size:", [0, 19], "}\n.", [1], "piece-grid{display:grid;gap:", [0, 13], ";grid-template-columns:repeat(2,minmax(0,1fr));margin-top:", [0, 20], "}\n.", [1], "piece-chip{background:#f3e5d6;border-radius:", [0, 17], ";display:-webkit-flex;display:flex;-webkit-flex-direction:column;flex-direction:column;min-width:0;padding:", [0, 16], "}\n.", [1], "piece-chip.", [1], "is-active{background:#ffd99c;box-shadow:inset 0 0 0 ", [0, 3], " #b85c38,0 ", [0, 5], " 0 rgba(143,66,40,.16);color:#7e351a}\n.", [1], "piece-chip wx-text:first-child{font-size:", [0, 21], ";font-weight:900;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}\n.", [1], "piece-chip wx-text:last-child{color:#9a7862;font-size:", [0, 17], ";margin-top:", [0, 5], "}\n.", [1], "piece-chip.", [1], "is-active wx-text:last-child{color:#9a4f2d}\n.", [1], "highlight-hint{color:#9a7862;display:block;font-size:", [0, 18], ";line-height:1.5;margin-top:", [0, 13], "}\n.", [1], "build-info-grid{display:grid;gap:", [0, 13], ";grid-template-columns:repeat(2,minmax(0,1fr));margin-top:", [0, 20], "}\n.", [1], "build-info-row{background:#f3e5d6;border-radius:", [0, 17], ";display:-webkit-flex;display:flex;-webkit-flex-direction:column;flex-direction:column;min-width:0;padding:", [0, 16], "}\n.", [1], "build-info-row wx-text:first-child{color:#9a7862;font-size:", [0, 17], "}\n.", [1], "build-info-row wx-text:last-child{font-size:", [0, 21], ";font-weight:900;margin-top:", [0, 5], ";overflow:hidden;text-overflow:ellipsis;white-space:nowrap}\n.", [1], "community-button,.", [1], "primary-button{background:#b85c38;border-radius:", [0, 21], ";box-shadow:0 ", [0, 7], " 0 #8f4228;color:#fff;font-size:", [0, 24], ";font-weight:900;gap:", [0, 9], ";margin-top:", [0, 24], ";min-height:", [0, 82], "}\n.", [1], "community-button,.", [1], "primary-button,.", [1], "state-card{-webkit-align-items:center;align-items:center;display:-webkit-flex;display:flex;-webkit-justify-content:center;justify-content:center}\n.", [1], "state-card{color:#806552;-webkit-flex-direction:column;flex-direction:column;gap:", [0, 17], ";min-height:", [0, 360], ";padding:", [0, 30], ";text-align:center}\n.", [1], "error-card{color:#8f3a1d}\n.", [1], "loading-orb{-webkit-animation:spin .9s linear infinite;animation:spin .9s linear infinite;border:", [0, 7], " solid rgba(184,92,56,.18);border-radius:50%;border-top-color:#b85c38;height:", [0, 50], ";width:", [0, 50], "}\n@-webkit-keyframes spin{to{-webkit-transform:rotate(1turn);transform:rotate(1turn)}\n}@keyframes spin{to{-webkit-transform:rotate(1turn);transform:rotate(1turn)}\n}@-webkit-keyframes material-pulse{0%,100%{opacity:.8;-webkit-transform:scale(.82);transform:scale(.82)}\n50%{opacity:1;-webkit-transform:scale(1.18);transform:scale(1.18)}\n}@keyframes material-pulse{0%,100%{opacity:.8;-webkit-transform:scale(.82);transform:scale(.82)}\n50%{opacity:1;-webkit-transform:scale(1.18);transform:scale(1.18)}\n}@media (prefers-color-scheme:dark){body{background:#21140f}\n.", [1], "detail-page{background:linear-gradient(180deg,#2a1912,#1f130e);color:#f3e5d7}\n.", [1], "detail-header{background:rgba(36,22,16,.92)}\n.", [1], "header-back{background:#704832;border-color:#9a6a4e;color:#fff7ee}\n.", [1], "build-info-card,.", [1], "info-card,.", [1], "pieces-card,.", [1], "preview-card,.", [1], "state-card{background:rgba(54,34,25,.95)}\n.", [1], "detail-preview{background:#241711}\n.", [1], "build-info-row,.", [1], "piece-chip,.", [1], "reaction-button{background:rgba(91,60,43,.46);color:#e4c9b7}\n.", [1], "reaction-button.", [1], "is-active{background:rgba(150,65,39,.46);color:#ffd4c3}\n.", [1], "post-body{color:#c7ab98}\n}@media (prefers-reduced-motion:reduce){.", [1], "highlight-pulse,.", [1], "loading-orb{-webkit-animation:none;animation:none}\n}", ], "Some selectors are not allowed in component wxss, including tag name selectors, ID selectors, and attribute selectors.(./pages/workshop/detail/detail.wxss:1:7699)", {
        path: "./pages/workshop/detail/detail.wxss"
    });
}