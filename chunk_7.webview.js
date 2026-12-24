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
                Z([3, 'outfit-page pet-page'])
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
                Z([3, 'preview-stage-shell pet-stage-shell'])
                Z([3, 'preview-card'])
                Z([a, z[1][1],
                    [
                        [7],
                        [3, 'stageHeightPx']
                    ], z[1][3]
                ])
                Z([3, 'pet-canvas'])
                Z(z[7])
                Z([3, '2d'])
                Z([
                    [7],
                    [3, 'previewSrc']
                ])
                Z([3, 'onPreviewImageError'])
                Z([3, 'onPreviewImageLoad'])
                Z([3, 'pet-preview-image'])
                Z([3, 'aspectFit'])
                Z([3, 'no-referrer'])
                Z(z[10])
                Z([a, [3, 'transform:'],
                    [
                        [7],
                        [3, 'previewTransform']
                    ],
                    [3, ';']
                ])
                Z([
                    [7],
                    [3, 'selectedPet']
                ])
                Z([3, 'furniture-stage-meta'])
                Z([a, [3, 'top:'],
                    [
                        [7],
                        [3, 'stageMetaTopPx']
                    ], z[1][3]
                ])
                Z([3, 'furniture-stage-name'])
                Z([a, [
                    [6],
                    [
                        [7],
                        [3, 'selectedPet']
                    ],
                    [3, 'name']
                ]])
                Z([
                    [7],
                    [3, 'previewLoading']
                ])
                Z([3, 'preview-state-overlay'])
                Z([3, 'preview-spinner'])
                Z([3, '加载预览中'])
                Z([
                    [7],
                    [3, 'previewError']
                ])
                Z(z[24])
                Z([a, [
                    [7],
                    [3, 'previewError']
                ]])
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
                Z(z[35])
                Z([
                    [2, '?:'],
                    [
                        [7],
                        [3, 'playing']
                    ],
                    [1, 'pause'],
                    [1, 'play']
                ])
                Z(z[37])
                Z(z[18])
                Z([3, 'egg-preview pet-egg-preview'])
                Z([
                    [7],
                    [3, 'eggThumb']
                ])
                Z(z[14])
                Z(z[15])
                Z(z[46])
                Z([3, 'pet-mini-spinner'])
                Z([3, '宠物蛋'])
                Z(z[30])
                Z([3, 'preview-selector-scroll'])
                Z([3, 'preview-selector-row'])
                Z([
                    [7],
                    [3, 'directions']
                ])
                Z([3, 'value'])
                Z([3, 'selectDirection'])
                Z([a, [3, 'preview-selector-chip '],
                    [
                        [2, '?:'],
                        [
                            [2, '==='],
                            [
                                [7],
                                [3, 'direction']
                            ],
                            [
                                [6],
                                [
                                    [7],
                                    [3, 'item']
                                ],
                                [3, 'value']
                            ]
                        ],
                        [1, 'active'],
                        [1, '']
                    ]
                ])
                Z([
                    [6],
                    [
                        [7],
                        [3, 'item']
                    ],
                    [3, 'value']
                ])
                Z([a, [
                    [6],
                    [
                        [7],
                        [3, 'item']
                    ],
                    [3, 'label']
                ]])
                Z([3, 'quick-strip pet-quick-strip'])
                Z([3, 'quick-row'])
                Z([3, 'quick-actions'])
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
                Z([3, 'quick-chip quick-chip-accent'])
                Z(z[35])
                Z([3, 'play-circle'])
                Z([3, '28rpx'])
                Z([a, [
                    [2, '?:'],
                    [
                        [6],
                        [
                            [7],
                            [3, 'motions']
                        ],
                        [3, 'length']
                    ],
                    [
                        [6],
                        [
                            [6],
                            [
                                [7],
                                [3, 'motions']
                            ],
                            [
                                [7],
                                [3, 'motionIndex']
                            ]
                        ],
                        [3, 'label']
                    ],
                    [1, '站立']
                ]])
                Z(z[63])
                Z([3, 'setThumbnailMode'])
                Z([a, [3, 'quick-chip '],
                    [
                        [2, '?:'],
                        [
                            [2, '==='],
                            [
                                [7],
                                [3, 'thumbnailMode']
                            ],
                            [1, 'egg']
                        ],
                        [1, 'quick-chip-accent'],
                        [1, '']
                    ]
                ])
                Z([3, 'egg'])
                Z(z[51])
                Z(z[75])
                Z([a, z[76][1],
                    [
                        [2, '?:'],
                        [
                            [2, '==='],
                            [
                                [7],
                                [3, 'thumbnailMode']
                            ],
                            [1, 'pet']
                        ],
                        [1, 'quick-chip-accent'],
                        [1, '']
                    ]
                ])
                Z([3, 'pet'])
                Z([3, '宠物'])
                Z([3, 'catalog-panel-live pet-catalog-panel'])
                Z([a, z[1][1],
                    [
                        [7],
                        [3, 'catalogHeightPx']
                    ], z[1][3]
                ])
                Z([3, 'catalog-body'])
                Z([3, 'panel-content'])
                Z([3, 'search-container pet-search-container'])
                Z([3, 'catalog-count'])
                Z([a, [
                    [7],
                    [3, 'totalItems']
                ]])
                Z([3, 'search-box'])
                Z([3, 'scope-switch is-global'])
                Z([3, '宠物图鉴'])
                Z([3, 'divider'])
                Z([3, 'search-input-slot'])
                Z([3, 'onSearchInput'])
                Z([3, 'search-input-pixel'])
                Z([3, 'search'])
                Z([3, '搜索名称或代码'])
                Z([
                    [7],
                    [3, 'query']
                ])
                Z(z[99])
                Z([3, 'clearSearch'])
                Z([3, 'search-clear'])
                Z([3, '×'])
                Z([3, 'onSortChange'])
                Z(z[65])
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
                Z([3, '排序'])
                Z([3, 'filter-toggle pet-sort-toggle'])
                Z(z[35])
                Z([3, 'swap'])
                Z([3, '30rpx'])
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
                Z([3, 'loading-state pet-loading-state'])
                Z([3, 'catalog-loader'])
                Z([3, '获取官方宠物数据中...'])
                Z([
                    [7],
                    [3, 'error']
                ])
                Z([3, 'empty-tip pet-error-state'])
                Z([a, [
                    [7],
                    [3, 'error']
                ]])
                Z([3, 'retry'])
                Z(z[69])
                Z([3, '重新加载'])
                Z([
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
                ])
                Z([3, 'empty-tip'])
                Z([3, '没有找到匹配的宠物'])
                Z([3, 'item-grid pet-grid'])
                Z([
                    [7],
                    [3, 'displayItems']
                ])
                Z([3, 'type'])
                Z([3, 'selectPet'])
                Z([a, [3, 'grid-item '],
                    [
                        [2, '?:'],
                        [
                            [6],
                            [
                                [7],
                                [3, 'item']
                            ],
                            [3, 'active']
                        ],
                        [1, 'active'],
                        [1, '']
                    ]
                ])
                Z([
                    [6],
                    [
                        [7],
                        [3, 'item']
                    ],
                    [3, 'type']
                ])
                Z([3, 'img-wrapper pet-img-wrapper'])
                Z([
                    [6],
                    [
                        [7],
                        [3, 'thumbnails']
                    ],
                    [
                        [6],
                        [
                            [7],
                            [3, 'item']
                        ],
                        [3, 'type']
                    ]
                ])
                Z([3, 'pet-card-thumb'])
                Z(z[14])
                Z(z[15])
                Z(z[137])
                Z(z[50])
                Z([3, 'item-footer pet-item-footer'])
                Z([3, 'item-name'])
                Z([a, [
                    [6],
                    [
                        [7],
                        [3, 'item']
                    ],
                    [3, 'name']
                ]])
                Z([3, 'height:24rpx;'])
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
                Z([3, 'pagination-controls'])
                Z([3, 'prevPage'])
                Z([3, 'page-btn sm'])
                Z([a, [1, '\x3c']])
                Z([3, 'page-info'])
                Z([a, [
                        [7],
                        [3, 'page']
                    ],
                    [3, ' / '],
                    [
                        [7],
                        [3, 'totalPages']
                    ],
                    [3, ' · '],
                    [
                        [2, '?:'],
                        [
                            [2, '==='],
                            [
                                [7],
                                [3, 'sortOrder']
                            ],
                            [1, 'oldest']
                        ],
                        [1, '最早'],
                        [1, '最新']
                    ]
                ])
                Z([3, 'nextPage'])
                Z(z[150])
                Z([a, [1, '\x3e']])
            })(__WXML_GLOBAL__.ops_cached.$gwx_XC_7_1);
            return __WXML_GLOBAL__.ops_cached.$gwx_XC_7_1
        }
        __WXML_GLOBAL__.ops_set.$gwx_XC_7 = z;
        __WXML_GLOBAL__.ops_init.$gwx_XC_7 = true;
        var x = ['./pages/pets/pets.wxml'];
        d_[x[0]] = {}
        var m0 = function(e, s, r, gg) {
            var z = gz$gwx_XC_7_1()
            var o05 = _mz(z, 'view', ['class', 0, 'style', 1], [], e, s, gg)
            var lA6 = _mz(z, 'view', ['class', 2, 'style', 1], [], e, s, gg)
            var aB6 = _mz(z, 'view', ['class', 4, 'id', 1, 'style', 2], [], e, s, gg)
            var xG6 = _mz(z, 'canvas', ['class', 7, 'id', 1, 'type', 2], [], e, s, gg)
            _(aB6, xG6)
            var tC6 = _v()
            _(aB6, tC6)
            if (_oz(z, 10, e, s, gg)) {
                tC6.wxVkey = 1
                var oH6 = _mz(z, 'image', ['binderror', 11, 'bindload', 1, 'class', 2, 'mode', 3, 'referrerPolicy', 4, 'src', 5, 'style', 6], [], e, s, gg)
                _(tC6, oH6)
            }
            var eD6 = _v()
            _(aB6, eD6)
            if (_oz(z, 18, e, s, gg)) {
                eD6.wxVkey = 1
                var fI6 = _mz(z, 'view', ['class', 19, 'style', 1], [], e, s, gg)
                var cJ6 = _n('text')
                _rz(z, cJ6, 'class', 21, e, s, gg)
                var hK6 = _oz(z, 22, e, s, gg)
                _(cJ6, hK6)
                _(fI6, cJ6)
                _(eD6, fI6)
            }
            var bE6 = _v()
            _(aB6, bE6)
            if (_oz(z, 23, e, s, gg)) {
                bE6.wxVkey = 1
                var oL6 = _n('view')
                _rz(z, oL6, 'class', 24, e, s, gg)
                var cM6 = _n('view')
                _rz(z, cM6, 'class', 25, e, s, gg)
                _(oL6, cM6)
                var oN6 = _n('text')
                var lO6 = _oz(z, 26, e, s, gg)
                _(oN6, lO6)
                _(oL6, oN6)
                _(bE6, oL6)
            } else if (_oz(z, 27, e, s, gg)) {
                bE6.wxVkey = 2
                var aP6 = _n('view')
                _rz(z, aP6, 'class', 28, e, s, gg)
                var tQ6 = _n('text')
                var eR6 = _oz(z, 29, e, s, gg)
                _(tQ6, eR6)
                _(aP6, tQ6)
                _(bE6, aP6)
            }
            var bS6 = _mz(z, 'view', ['catchtap', 30, 'class', 1], [], e, s, gg)
            var oT6 = _mz(z, 'view', ['ariaLabel', 32, 'catchtap', 1, 'class', 2], [], e, s, gg)
            var xU6 = _mz(z, 't-icon', ['color', 35, 'name', 1, 'size', 2], [], e, s, gg)
            _(oT6, xU6)
            _(bS6, oT6)
            var oV6 = _mz(z, 'view', ['ariaLabel', 38, 'catchtap', 1, 'class', 2], [], e, s, gg)
            var fW6 = _mz(z, 't-icon', ['color', 41, 'name', 1, 'size', 2], [], e, s, gg)
            _(oV6, fW6)
            _(bS6, oV6)
            _(aB6, bS6)
            var oF6 = _v()
            _(aB6, oF6)
            if (_oz(z, 44, e, s, gg)) {
                oF6.wxVkey = 1
                var cX6 = _n('view')
                _rz(z, cX6, 'class', 45, e, s, gg)
                var hY6 = _v()
                _(cX6, hY6)
                if (_oz(z, 46, e, s, gg)) {
                    hY6.wxVkey = 1
                    var oZ6 = _mz(z, 'image', ['mode', 47, 'referrerPolicy', 1, 'src', 2], [], e, s, gg)
                    _(hY6, oZ6)
                } else {
                    hY6.wxVkey = 2
                    var c16 = _n('view')
                    _rz(z, c16, 'class', 50, e, s, gg)
                    _(hY6, c16)
                }
                var o26 = _n('text')
                var l36 = _oz(z, 51, e, s, gg)
                _(o26, l36)
                _(cX6, o26)
                hY6.wxXCkey = 1
                _(oF6, cX6)
            }
            var a46 = _mz(z, 'scroll-view', ['scrollX', -1, 'catchtap', 52, 'class', 1], [], e, s, gg)
            var t56 = _n('view')
            _rz(z, t56, 'class', 54, e, s, gg)
            var e66 = _v()
            _(t56, e66)
            var b76 = function(x96, o86, o06, gg) {
                var cB7 = _mz(z, 'view', ['bindtap', 57, 'class', 1, 'data-value', 2], [], x96, o86, gg)
                var hC7 = _oz(z, 60, x96, o86, gg)
                _(cB7, hC7)
                _(o06, cB7)
                return o06
            }
            e66.wxXCkey = 2
            _2z(z, 55, b76, e, s, gg, e66, 'item', 'index', 'value')
            _(a46, t56)
            _(aB6, a46)
            tC6.wxXCkey = 1
            eD6.wxXCkey = 1
            bE6.wxXCkey = 1
            oF6.wxXCkey = 1
            _(lA6, aB6)
            var oD7 = _n('view')
            _rz(z, oD7, 'class', 61, e, s, gg)
            var cE7 = _n('view')
            _rz(z, cE7, 'class', 62, e, s, gg)
            var oF7 = _n('view')
            _rz(z, oF7, 'class', 63, e, s, gg)
            var lG7 = _mz(z, 'picker', ['bindchange', 64, 'mode', 1, 'range', 2, 'rangeKey', 3, 'value', 4], [], e, s, gg)
            var aH7 = _n('view')
            _rz(z, aH7, 'class', 69, e, s, gg)
            var tI7 = _mz(z, 't-icon', ['color', 70, 'name', 1, 'size', 2], [], e, s, gg)
            _(aH7, tI7)
            var eJ7 = _n('text')
            var bK7 = _oz(z, 73, e, s, gg)
            _(eJ7, bK7)
            _(aH7, eJ7)
            _(lG7, aH7)
            _(oF7, lG7)
            _(cE7, oF7)
            var oL7 = _n('view')
            _rz(z, oL7, 'class', 74, e, s, gg)
            var xM7 = _mz(z, 'view', ['bindtap', 75, 'class', 1, 'data-mode', 2], [], e, s, gg)
            var oN7 = _oz(z, 78, e, s, gg)
            _(xM7, oN7)
            _(oL7, xM7)
            var fO7 = _mz(z, 'view', ['bindtap', 79, 'class', 1, 'data-mode', 2], [], e, s, gg)
            var cP7 = _oz(z, 82, e, s, gg)
            _(fO7, cP7)
            _(oL7, fO7)
            _(cE7, oL7)
            _(oD7, cE7)
            _(lA6, oD7)
            var hQ7 = _mz(z, 'view', ['class', 83, 'style', 1], [], e, s, gg)
            var oR7 = _n('view')
            _rz(z, oR7, 'class', 85, e, s, gg)
            var cS7 = _n('view')
            _rz(z, cS7, 'class', 86, e, s, gg)
            var lU7 = _n('view')
            _rz(z, lU7, 'class', 87, e, s, gg)
            var aV7 = _n('view')
            _rz(z, aV7, 'class', 88, e, s, gg)
            var tW7 = _oz(z, 89, e, s, gg)
            _(aV7, tW7)
            _(lU7, aV7)
            var eX7 = _n('view')
            _rz(z, eX7, 'class', 90, e, s, gg)
            var oZ7 = _n('view')
            _rz(z, oZ7, 'class', 91, e, s, gg)
            var x17 = _oz(z, 92, e, s, gg)
            _(oZ7, x17)
            _(eX7, oZ7)
            var o27 = _n('view')
            _rz(z, o27, 'class', 93, e, s, gg)
            _(eX7, o27)
            var f37 = _n('view')
            _rz(z, f37, 'class', 94, e, s, gg)
            var c47 = _mz(z, 'input', ['bindinput', 95, 'class', 1, 'confirmType', 2, 'placeholder', 3, 'value', 4], [], e, s, gg)
            _(f37, c47)
            _(eX7, f37)
            var bY7 = _v()
            _(eX7, bY7)
            if (_oz(z, 100, e, s, gg)) {
                bY7.wxVkey = 1
                var h57 = _mz(z, 'view', ['bindtap', 101, 'class', 1], [], e, s, gg)
                var o67 = _oz(z, 103, e, s, gg)
                _(h57, o67)
                _(bY7, h57)
            }
            var c77 = _mz(z, 'picker', ['bindchange', 104, 'mode', 1, 'range', 2, 'value', 3], [], e, s, gg)
            var o87 = _mz(z, 'view', ['ariaLabel', 108, 'class', 1], [], e, s, gg)
            var l97 = _mz(z, 't-icon', ['color', 110, 'name', 1, 'size', 2], [], e, s, gg)
            _(o87, l97)
            _(c77, o87)
            _(eX7, c77)
            bY7.wxXCkey = 1
            _(lU7, eX7)
            _(cS7, lU7)
            var a07 = _mz(z, 'scroll-view', ['scrollY', -1, 'bindtouchend', 113, 'bindtouchstart', 1, 'class', 2, 'scrollTop', 3], [], e, s, gg)
            var tA8 = _v()
            _(a07, tA8)
            if (_oz(z, 117, e, s, gg)) {
                tA8.wxVkey = 1
                var eB8 = _n('view')
                _rz(z, eB8, 'class', 118, e, s, gg)
                var bC8 = _n('view')
                _rz(z, bC8, 'class', 119, e, s, gg)
                _(eB8, bC8)
                var oD8 = _n('text')
                var xE8 = _oz(z, 120, e, s, gg)
                _(oD8, xE8)
                _(eB8, oD8)
                _(tA8, eB8)
            } else if (_oz(z, 121, e, s, gg)) {
                tA8.wxVkey = 2
                var oF8 = _n('view')
                _rz(z, oF8, 'class', 122, e, s, gg)
                var fG8 = _n('text')
                var cH8 = _oz(z, 123, e, s, gg)
                _(fG8, cH8)
                _(oF8, fG8)
                var hI8 = _mz(z, 'view', ['bindtap', 124, 'class', 1], [], e, s, gg)
                var oJ8 = _oz(z, 126, e, s, gg)
                _(hI8, oJ8)
                _(oF8, hI8)
                _(tA8, oF8)
            } else if (_oz(z, 127, e, s, gg)) {
                tA8.wxVkey = 3
                var cK8 = _n('view')
                _rz(z, cK8, 'class', 128, e, s, gg)
                var oL8 = _oz(z, 129, e, s, gg)
                _(cK8, oL8)
                _(tA8, cK8)
            } else {
                tA8.wxVkey = 4
                var lM8 = _n('view')
                _rz(z, lM8, 'class', 130, e, s, gg)
                var aN8 = _v()
                _(lM8, aN8)
                var tO8 = function(bQ8, eP8, oR8, gg) {
                    var oT8 = _mz(z, 'view', ['bindtap', 133, 'class', 1, 'data-type', 2], [], bQ8, eP8, gg)
                    var fU8 = _n('view')
                    _rz(z, fU8, 'class', 136, bQ8, eP8, gg)
                    var cV8 = _v()
                    _(fU8, cV8)
                    if (_oz(z, 137, bQ8, eP8, gg)) {
                        cV8.wxVkey = 1
                        var hW8 = _mz(z, 'image', ['lazyLoad', -1, 'class', 138, 'mode', 1, 'referrerPolicy', 2, 'src', 3], [], bQ8, eP8, gg)
                        _(cV8, hW8)
                    } else {
                        cV8.wxVkey = 2
                        var oX8 = _n('view')
                        _rz(z, oX8, 'class', 142, bQ8, eP8, gg)
                        _(cV8, oX8)
                    }
                    var cY8 = _n('view')
                    _rz(z, cY8, 'class', 143, bQ8, eP8, gg)
                    var oZ8 = _n('view')
                    _rz(z, oZ8, 'class', 144, bQ8, eP8, gg)
                    var l18 = _oz(z, 145, bQ8, eP8, gg)
                    _(oZ8, l18)
                    _(cY8, oZ8)
                    _(fU8, cY8)
                    cV8.wxXCkey = 1
                    _(oT8, fU8)
                    _(oR8, oT8)
                    return oR8
                }
                aN8.wxXCkey = 2
                _2z(z, 131, tO8, e, s, gg, aN8, 'item', 'index', 'type')
                _(tA8, lM8)
            }
            var a28 = _n('view')
            _rz(z, a28, 'style', 146, e, s, gg)
            _(a07, a28)
            tA8.wxXCkey = 1
            _(cS7, a07)
            var oT7 = _v()
            _(cS7, oT7)
            if (_oz(z, 147, e, s, gg)) {
                oT7.wxVkey = 1
                var t38 = _n('view')
                _rz(z, t38, 'class', 148, e, s, gg)
                var e48 = _mz(z, 'view', ['bindtap', 149, 'class', 1], [], e, s, gg)
                var b58 = _oz(z, 151, e, s, gg)
                _(e48, b58)
                _(t38, e48)
                var o68 = _n('text')
                _rz(z, o68, 'class', 152, e, s, gg)
                var x78 = _oz(z, 153, e, s, gg)
                _(o68, x78)
                _(t38, o68)
                var o88 = _mz(z, 'view', ['bindtap', 154, 'class', 1], [], e, s, gg)
                var f98 = _oz(z, 156, e, s, gg)
                _(o88, f98)
                _(t38, o88)
                _(oT7, t38)
            }
            oT7.wxXCkey = 1
            _(oR7, cS7)
            _(hQ7, oR7)
            _(lA6, hQ7)
            _(o05, lA6)
            _(r, o05)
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
                g = "$gwx_XC_7";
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
if (__vd_version_info__.delayedGwx || false) $gwx_XC_7();
if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/pets/pets.wxml'] = [$gwx_XC_7, './pages/pets/pets.wxml'];
else __wxAppCode__['pages/pets/pets.wxml'] = $gwx_XC_7('./pages/pets/pets.wxml');

var noCss = typeof __vd_version_info__ !== 'undefined' && __vd_version_info__.noCss === true;
if (!noCss) {
    __wxAppCode__['pages/pets/pets.wxss'] = setCssToHead([
        [2, "./pages/interaction/interaction.wxss"], ".", [1], "pet-page{--pet-glow:hsla(30,53%,64%,.24)}\n.", [1], "pet-stage-shell{min-height:170px}\n.", [1], "pet-canvas{height:100%;left:0;top:0;width:100%;z-index:1}\n.", [1], "pet-canvas,.", [1], "pet-preview-image{display:block;image-rendering:-moz-crisp-edges;image-rendering:-webkit-optimize-contrast;image-rendering:pixelated;image-rendering:crisp-edges;pointer-events:none;position:absolute}\n.", [1], "pet-preview-image{height:72%;left:14%;top:14%;-webkit-transform-origin:center center;transform-origin:center center;width:72%;z-index:2}\n.", [1], "pet-stage-meta{-webkit-align-items:flex-end;align-items:flex-end;-webkit-backdrop-filter:blur(8px);backdrop-filter:blur(8px);background:var(--outfits-panel-strong);border:", [0, 1], " solid hsla(30,53%,64%,.2);border-color:var(--outfits-border);border-radius:", [0, 16], ";box-shadow:0 ", [0, 6], " ", [0, 14], " rgba(68,39,26,.12);color:var(--outfits-text);display:-webkit-flex;display:flex;-webkit-flex-direction:column;flex-direction:column;max-width:46%;padding:", [0, 10], " ", [0, 14], ";position:absolute;right:", [0, 18], ";top:", [0, 18], ";z-index:12}\n.", [1], "pet-stage-name{font-size:", [0, 24], ";font-weight:700;overflow:hidden;text-align:right;text-overflow:ellipsis;white-space:nowrap;width:100%}\n.", [1], "preview-state-overlay{z-index:9}\n.", [1], "pet-egg-preview{-webkit-align-items:center;align-items:center;background:var(--outfits-panel-strong);border:", [0, 1], " solid var(--outfits-border);border-radius:", [0, 14], ";bottom:", [0, 66], ";box-shadow:0 ", [0, 6], " ", [0, 14], " rgba(68,39,26,.12);box-sizing:border-box;color:var(--outfits-text);display:-webkit-flex;display:flex;-webkit-flex-direction:column;flex-direction:column;font-size:", [0, 18], ";height:", [0, 102], ";-webkit-justify-content:center;justify-content:center;position:absolute;right:", [0, 18], ";width:", [0, 86], ";z-index:12}\n.", [1], "pet-egg-preview wx-image{height:", [0, 72], ";image-rendering:pixelated;width:", [0, 72], "}\n.", [1], "pet-egg-preview wx-text{line-height:", [0, 22], "}\n.", [1], "pet-quick-strip{padding:", [0, 8], " ", [0, 12], "}\n.", [1], "pet-quick-strip .", [1], "quick-row{gap:", [0, 8], "}\n.", [1], "pet-quick-strip .", [1], "quick-actions{gap:", [0, 8], ";min-width:0}\n.", [1], "pet-quick-strip .", [1], "quick-chip{font-size:", [0, 22], ";height:", [0, 54], ";max-width:", [0, 220], ";min-height:", [0, 54], ";min-width:0;overflow:hidden;padding:0 ", [0, 14], ";text-overflow:ellipsis;white-space:nowrap}\n.", [1], "pet-quick-strip wx-picker{display:block;min-width:0}\n.", [1], "pet-quick-strip .", [1], "quick-chip.", [1], "is-playing{box-shadow:0 0 0 ", [0, 4], " var(--pet-glow)}\n.", [1], "pet-catalog-panel{min-height:0}\n.", [1], "pet-search-container{padding-bottom:", [0, 4], "}\n.", [1], "pet-search-container .", [1], "search-box{min-height:", [0, 64], "}\n.", [1], "pet-search-container .", [1], "search-input-slot{-webkit-flex:1;flex:1;min-width:0}\n.", [1], "search-input-pixel{background:transparent;border:none;box-sizing:border-box;color:var(--outfits-text);font-size:", [0, 23], ";height:", [0, 60], ";min-height:", [0, 60], ";outline:none;padding:0;width:100%}\n.", [1], "search-input-pixel::-webkit-input-placeholder{color:var(--outfits-muted)}\n.", [1], "search-input-pixel::placeholder{color:var(--outfits-muted)}\n.", [1], "pet-sort-toggle{-webkit-align-items:center;align-items:center;display:-webkit-flex;display:flex;height:", [0, 60], ";-webkit-justify-content:center;justify-content:center;padding:0;width:", [0, 58], "}\n.", [1], "pet-grid{-webkit-align-items:stretch;align-items:stretch}\n.", [1], "pet-grid .", [1], "grid-item{aspect-ratio:auto;height:", [0, 162], ";width:100%}\n.", [1], "pet-img-wrapper{-webkit-align-items:center;align-items:center;box-sizing:border-box;display:-webkit-flex;display:flex;-webkit-justify-content:center;justify-content:center;padding-bottom:", [0, 30], "}\n.", [1], "pet-card-thumb{box-sizing:border-box;display:block;height:100%;image-rendering:pixelated;padding:", [0, 6], " ", [0, 8], " ", [0, 26], ";width:100%}\n.", [1], "pet-item-footer{min-height:", [0, 38], ";padding:", [0, 12], " ", [0, 8], " ", [0, 6], "}\n.", [1], "pet-item-footer .", [1], "item-name{color:var(--outfits-text)}\n.", [1], "pet-error-state,.", [1], "pet-loading-state{-webkit-align-items:center;align-items:center;display:-webkit-flex;display:flex;-webkit-flex-direction:column;flex-direction:column;gap:", [0, 14], ";-webkit-justify-content:center;justify-content:center;min-height:", [0, 240], "}\n.", [1], "pet-mini-spinner{-webkit-animation:pet-spin .8s linear infinite;animation:pet-spin .8s linear infinite;border:", [0, 3], " solid hsla(30,53%,64%,.24);border-radius:50%;border-top:", [0, 3], " solid var(--outfits-accent);box-sizing:border-box;height:", [0, 24], ";width:", [0, 24], "}\n@-webkit-keyframes pet-spin{to{-webkit-transform:rotate(1turn);transform:rotate(1turn)}\n}@keyframes pet-spin{to{-webkit-transform:rotate(1turn);transform:rotate(1turn)}\n}@media (min-width:900px){.", [1], "pet-grid{grid-template-columns:repeat(5,minmax(0,1fr))}\n}",
    ], "Some selectors are not allowed in component wxss, including tag name selectors, ID selectors, and attribute selectors.(./pages/pets/pets.wxss:1:26187)", {
        path: "./pages/pets/pets.wxss"
    });
}