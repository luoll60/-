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
                Z([a, [3, 'interaction-scene-canvas quality-'],
                    [
                        [7],
                        [3, 'previewQuality']
                    ]
                ])
                Z([3, 'interaction-canvas'])
                Z([3, '2d'])
                Z([
                    [7],
                    [3, 'selectedFurni']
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
                        [3, 'selectedFurni']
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
                Z(z[17])
                Z([a, [
                    [7],
                    [3, 'previewError']
                ]])
                Z([
                    [2, '&&'],
                    [
                        [2, '&&'],
                        [
                            [7],
                            [3, 'selectedFurni']
                        ],
                        [
                            [7],
                            [3, 'actorVisible']
                        ]
                    ],
                    [
                        [2, '>'],
                        [
                            [6],
                            [
                                [7],
                                [3, 'seatOptions']
                            ],
                            [3, 'length']
                        ],
                        [1, 1]
                    ]
                ])
                Z([3, 'preview-tap-hint'])
                Z([3, '点击预览切换位置'])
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
                Z(z[31])
                Z([3, 'more'])
                Z(z[33])
                Z([
                    [7],
                    [3, 'actionsOpen']
                ])
                Z(z[26])
                Z([3, 'actions-flyout-inner'])
                Z([3, '家具信息'])
                Z([3, 'openDetails'])
                Z(z[36])
                Z(z[31])
                Z([3, 'info-circle'])
                Z([3, '34rpx'])
                Z([3, '预览设置'])
                Z([3, 'openSettings'])
                Z(z[36])
                Z(z[31])
                Z([3, 'setting'])
                Z(z[48])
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
                Z(z[26])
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
                Z(z[31])
                Z([3, 'chevron-left'])
                Z([3, '30rpx'])
                Z([3, '下一个朝向'])
                Z([3, 'nextDirection'])
                Z(z[63])
                Z(z[31])
                Z([3, 'chevron-right'])
                Z(z[66])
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
                Z([3, 'selector-divider'])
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
                Z([
                    [7],
                    [3, 'stateOptions']
                ])
                Z([3, 'value'])
                Z([3, 'selectState'])
                Z([a, [3, 'preview-selector-chip '],
                    [
                        [2, '?:'],
                        [
                            [2, '==='],
                            [
                                [7],
                                [3, 'currentStateIndex']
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
                Z([3, 'quick-strip furniture-quick-strip'])
                Z([3, 'quick-row'])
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
                Z([3, 'toggleActorPreview'])
                Z([3, 'quick-chip quick-chip-accent'])
                Z([a, [
                    [2, '?:'],
                    [
                        [7],
                        [3, 'actorVisible']
                    ],
                    [1, '隐藏人物'],
                    [1, '显示人物']
                ]])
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
                Z([3, 'triggerInteraction'])
                Z([a, [3, 'quick-chip compact '],
                    [
                        [2, '?:'],
                        [
                            [7],
                            [3, 'autoPlaying']
                        ],
                        [1, 'is-playing'],
                        [1, '']
                    ]
                ])
                Z([a, [
                    [2, '?:'],
                    [
                        [7],
                        [3, 'autoPlaying']
                    ],
                    [1, '暂停动画'],
                    [
                        [2, '?:'],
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
                            [3, 'triggerLabel']
                        ],
                        [1, '家具互动']
                    ]
                ]])
                Z(z[84])
                Z([3, 'openActorSheet'])
                Z([3, 'quick-chip'])
                Z([a, [
                    [7],
                    [3, 'selectedActorName']
                ]])
                Z(z[44])
                Z([3, 'quick-chip compact'])
                Z([3, '详情'])
                Z([3, 'catalog-panel-live'])
                Z([a, z[1][1],
                    [
                        [7],
                        [3, 'catalogHeightPx']
                    ], z[1][3]
                ])
                Z([3, 'catalog-body'])
                Z([3, 'category-bar'])
                Z([
                    [7],
                    [3, 'categories']
                ])
                Z([3, 'id'])
                Z([3, 'switchCategory'])
                Z([a, [3, 'category-chip '],
                    [
                        [2, '?:'],
                        [
                            [2, '==='],
                            [
                                [7],
                                [3, 'currentCategory']
                            ],
                            [
                                [6],
                                [
                                    [7],
                                    [3, 'item']
                                ],
                                [3, 'id']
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
                    [3, 'id']
                ])
                Z([
                    [6],
                    [
                        [7],
                        [3, 'item']
                    ],
                    [3, 'iconSrc']
                ])
                Z([3, 'category-icon-image'])
                Z([3, 'aspectFit'])
                Z([3, 'no-referrer'])
                Z(z[109])
                Z([3, 'category-symbol'])
                Z([a, [
                    [6],
                    [
                        [7],
                        [3, 'item']
                    ],
                    [3, 'symbol']
                ]])
                Z([3, 'category-label'])
                Z([a, [
                    [6],
                    [
                        [7],
                        [3, 'item']
                    ],
                    [3, 'name']
                ]])
                Z([3, 'panel-content'])
                Z([3, 'search-container'])
                Z([3, 'catalog-count'])
                Z([a, [
                    [7],
                    [3, 'totalItems']
                ]])
                Z([3, 'search-box'])
                Z([a, [3, 'scope-switch '],
                    [
                        [2, '?:'],
                        [
                            [2, '==='],
                            [
                                [7],
                                [3, 'currentCategory']
                            ],
                            [1, 'all']
                        ],
                        [1, 'is-global'],
                        [1, '']
                    ]
                ])
                Z([a, [
                    [2, '?:'],
                    [
                        [2, '==='],
                        [
                            [7],
                            [3, 'currentCategory']
                        ],
                        [1, 'all']
                    ],
                    [1, '全图鉴'],
                    [1, '当前']
                ]])
                Z([3, 'divider'])
                Z([3, 'search-input-slot'])
                Z([3, 'onSearchInput'])
                Z([3, 'search'])
                Z([3, 'search-input-pixel'])
                Z([3, 'width: 100%;'])
                Z([3, '搜索家具名称或描述'])
                Z([
                    [7],
                    [3, 'searchKey']
                ])
                Z(z[132])
                Z([3, 'clearSearch'])
                Z([3, 'search-clear'])
                Z([3, '×'])
                Z([3, 'toggleFilterModal'])
                Z([a, [3, 'filter-toggle '],
                    [
                        [2, '?:'],
                        [
                            [7],
                            [3, 'showFilter']
                        ],
                        [1, 'active'],
                        [1, '']
                    ]
                ])
                Z([3, '☰'])
                Z(z[137])
                Z([a, [3, 'filter-modal '],
                    [
                        [2, '?:'],
                        [
                            [7],
                            [3, 'showFilter']
                        ],
                        [1, 'show'],
                        [1, '']
                    ]
                ])
                Z(z[26])
                Z([3, 'filter-content'])
                Z([3, 'filter-header'])
                Z([3, '筛选排序'])
                Z(z[137])
                Z([3, 'close-btn'])
                Z(z[136])
                Z([3, 'filter-section'])
                Z([3, 'section-title'])
                Z([3, '排序方式'])
                Z([3, 'option-row'])
                Z([3, 'setSortOrder'])
                Z([a, [3, 'option-btn '],
                    [
                        [2, '?:'],
                        [
                            [2, '==='],
                            [
                                [7],
                                [3, 'sortOrder']
                            ],
                            [1, 'newest']
                        ],
                        [1, 'active'],
                        [1, '']
                    ]
                ])
                Z([3, 'newest'])
                Z([3, '按新到旧'])
                Z(z[153])
                Z([a, z[154][1],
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
                        [1, 'active'],
                        [1, '']
                    ]
                ])
                Z([3, 'oldest'])
                Z([3, '按旧到新'])
                Z([3, 'onCatalogTouchEnd'])
                Z([3, 'onCatalogTouchStart'])
                Z([3, 'item-grid-scroll'])
                Z([
                    [7],
                    [3, 'scrollTop']
                ])
                Z([3, 'item-grid furniture-grid'])
                Z([
                    [7],
                    [3, 'displayItems']
                ])
                Z([3, 'code'])
                Z([3, 'selectFurni'])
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
                    [3, 'code']
                ])
                Z([3, 'img-wrapper furniture-img-wrapper'])
                Z([
                    [6],
                    [
                        [7],
                        [3, 'item']
                    ],
                    [3, 'thumbSrc']
                ])
                Z([3, 'furniture-thumb-image'])
                Z(z[111])
                Z(z[112])
                Z(z[172])
                Z([3, 'furniture-thumb-frame'])
                Z([
                    [6],
                    [
                        [7],
                        [3, 'item']
                    ],
                    [3, 'thumbStyle']
                ])
                Z([3, 'item-footer furniture-item-footer'])
                Z([3, 'item-name'])
                Z([a, z[117][1]])
                Z([3, 'item-info-dot'])
                Z([3, 'i'])
                Z([
                    [7],
                    [3, 'loading']
                ])
                Z([3, 'loading-state'])
                Z([3, 'catalog-loader'])
                Z([a, [
                    [7],
                    [3, 'loadingMessage']
                ]])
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
                Z([3, 'empty-tip'])
                Z([3, '没有找到匹配的家具'])
                Z([3, 'height:24rpx;'])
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
                Z([3, 'firstPage'])
                Z([3, 'page-btn sm'])
                Z([a, [1, '\x3c\x3c']])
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
                    ]
                ])
                Z([3, 'nextPage'])
                Z([a, z[199][1],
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
                Z([a, [1, '\x3e']])
                Z(z[194])
                Z([3, 'lastPage'])
                Z(z[196])
                Z([a, [1, '\x3e\x3e']])
                Z([3, 'closeDetails'])
                Z([3, 'half'])
                Z([
                    [7],
                    [3, 'showDetailSheet']
                ])
                Z([3, '家具详情'])
                Z([3, 'furniture-detail-sheet'])
                Z(z[11])
                Z([3, 'detail-heading'])
                Z([3, 'detail-name'])
                Z([a, z[15][1]])
                Z([3, 'detail-description'])
                Z([a, [
                    [6],
                    [
                        [7],
                        [3, 'selectedFurni']
                    ],
                    [3, 'description']
                ]])
                Z([3, 'detail-grid'])
                Z([
                    [7],
                    [3, 'detailRows']
                ])
                Z([3, 'label'])
                Z([3, 'detail-row'])
                Z([3, 'detail-label'])
                Z([a, z[81][1]])
                Z([3, 'detail-value'])
                Z([a, [
                    [6],
                    [
                        [7],
                        [3, 'item']
                    ],
                    [3, 'value']
                ]])
                Z([3, 'closeActorSheet'])
                Z([3, 'tall'])
                Z([
                    [7],
                    [3, 'showActorSheet']
                ])
                Z([3, '选择互动人物'])
                Z([3, 'actor-sheet'])
                Z([3, 'useDefaultActor'])
                Z([a, [3, 'actor-slot '],
                    [
                        [2, '?:'],
                        [
                            [2, '==='],
                            [
                                [7],
                                [3, 'selectedActorSlotId']
                            ],
                            [1, '']
                        ],
                        [1, 'active'],
                        [1, '']
                    ]
                ])
                Z([3, 'actor-slot-main'])
                Z([3, 'actor-slot-name'])
                Z([3, '默认人物'])
                Z([3, 'actor-slot-sub'])
                Z([3, '使用默认女生形象'])
                Z([3, 'actor-slot-check'])
                Z([a, [
                    [2, '?:'],
                    [
                        [2, '==='],
                        [
                            [7],
                            [3, 'selectedActorSlotId']
                        ],
                        [1, '']
                    ],
                    [1, '✓'],
                    [1, '']
                ]])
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
                Z(z[189])
                Z([3, '搭配页还没有保存的人物存档'])
                Z([
                    [7],
                    [3, 'savedSlots']
                ])
                Z(z[105])
                Z([3, 'chooseActorSlot'])
                Z([a, z[235][1],
                    [
                        [2, '?:'],
                        [
                            [2, '==='],
                            [
                                [7],
                                [3, 'selectedActorSlotId']
                            ],
                            [
                                [6],
                                [
                                    [7],
                                    [3, 'item']
                                ],
                                [3, 'id']
                            ]
                        ],
                        [1, 'active'],
                        [1, '']
                    ]
                ])
                Z(z[108])
                Z(z[236])
                Z(z[237])
                Z([a, z[117][1]])
                Z(z[239])
                Z([a, [
                        [2, '?:'],
                        [
                            [2, '==='],
                            [
                                [6],
                                [
                                    [7],
                                    [3, 'item']
                                ],
                                [3, 'gender']
                            ],
                            [1, 'boy']
                        ],
                        [1, '男生'],
                        [1, '女生']
                    ],
                    [3, ' · '],
                    [
                        [6],
                        [
                            [7],
                            [3, 'item']
                        ],
                        [3, 'timeText']
                    ]
                ])
                Z(z[241])
                Z([a, [
                    [2, '?:'],
                    [
                        [2, '==='],
                        [
                            [7],
                            [3, 'selectedActorSlotId']
                        ],
                        [
                            [6],
                            [
                                [7],
                                [3, 'item']
                            ],
                            [3, 'id']
                        ]
                    ],
                    [1, '✓'],
                    [1, '']
                ]])
                Z([3, 'closeSettings'])
                Z(z[211])
                Z([
                    [7],
                    [3, 'showSettings']
                ])
                Z(z[49])
                Z([3, 'settings-sheet'])
                Z([3, 'setting-section'])
                Z([3, 'section-label'])
                Z([3, '背景'])
                Z([3, 'color-options'])
                Z([3, 'updateBgColor'])
                Z([a, [3, 'color-circle trans '],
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
                        [1, 'active'],
                        [1, '']
                    ]
                ])
                Z([3, 'transparent'])
                Z(z[267])
                Z([a, [3, 'color-circle white '],
                    [
                        [2, '?:'],
                        [
                            [2, '==='],
                            [
                                [7],
                                [3, 'bgColor']
                            ],
                            [1, 'white']
                        ],
                        [1, 'active'],
                        [1, '']
                    ]
                ])
                Z([3, 'white'])
                Z(z[267])
                Z([a, [3, 'color-circle black '],
                    [
                        [2, '?:'],
                        [
                            [2, '==='],
                            [
                                [7],
                                [3, 'bgColor']
                            ],
                            [1, 'black']
                        ],
                        [1, 'active'],
                        [1, '']
                    ]
                ])
                Z([3, 'black'])
                Z(z[267])
                Z([a, [3, 'color-circle cream '],
                    [
                        [2, '?:'],
                        [
                            [2, '==='],
                            [
                                [7],
                                [3, 'bgColor']
                            ],
                            [1, '#F9F4D1']
                        ],
                        [1, 'active'],
                        [1, '']
                    ]
                ])
                Z([3, '#F9F4D1'])
                Z(z[263])
                Z(z[264])
                Z([3, '预览清晰度'])
                Z([3, 'segmented-control'])
                Z([3, 'updatePreviewQuality'])
                Z([a, [3, 'segment '],
                    [
                        [2, '?:'],
                        [
                            [2, '==='],
                            [
                                [7],
                                [3, 'previewQuality']
                            ],
                            [1, 'hd']
                        ],
                        [1, 'active'],
                        [1, '']
                    ]
                ])
                Z([3, 'hd'])
                Z([3, '高清像素'])
                Z(z[283])
                Z([a, z[284][1],
                    [
                        [2, '?:'],
                        [
                            [2, '==='],
                            [
                                [7],
                                [3, 'previewQuality']
                            ],
                            [1, 'game']
                        ],
                        [1, 'active'],
                        [1, '']
                    ]
                ])
                Z([3, 'game'])
                Z([3, '游戏画质'])
                Z([3, 'refreshCatalog'])
                Z([3, 'refresh-button'])
                Z([3, '获取最新家具数据'])
            })(__WXML_GLOBAL__.ops_cached.$gwx_XC_5_1);
            return __WXML_GLOBAL__.ops_cached.$gwx_XC_5_1
        }
        __WXML_GLOBAL__.ops_set.$gwx_XC_5 = z;
        __WXML_GLOBAL__.ops_init.$gwx_XC_5 = true;
        var x = ['./pages/interaction/interaction.wxml'];
        d_[x[0]] = {}
        var m0 = function(e, s, r, gg) {
            var z = gz$gwx_XC_5_1()
            var aRW = _mz(z, 'view', ['class', 0, 'style', 1], [], e, s, gg)
            var tSW = _mz(z, 'view', ['class', 2, 'style', 1], [], e, s, gg)
            var eTW = _mz(z, 'view', ['bindtap', 4, 'class', 1, 'id', 2, 'style', 3], [], e, s, gg)
            var fYW = _mz(z, 'canvas', ['class', 8, 'id', 1, 'type', 2], [], e, s, gg)
            _(eTW, fYW)
            var bUW = _v()
            _(eTW, bUW)
            if (_oz(z, 11, e, s, gg)) {
                bUW.wxVkey = 1
                var cZW = _mz(z, 'view', ['class', 12, 'style', 1], [], e, s, gg)
                var h1W = _n('text')
                _rz(z, h1W, 'class', 14, e, s, gg)
                var o2W = _oz(z, 15, e, s, gg)
                _(h1W, o2W)
                _(cZW, h1W)
                _(bUW, cZW)
            }
            var oVW = _v()
            _(eTW, oVW)
            if (_oz(z, 16, e, s, gg)) {
                oVW.wxVkey = 1
                var c3W = _n('view')
                _rz(z, c3W, 'class', 17, e, s, gg)
                var o4W = _n('view')
                _rz(z, o4W, 'class', 18, e, s, gg)
                _(c3W, o4W)
                var l5W = _n('text')
                var a6W = _oz(z, 19, e, s, gg)
                _(l5W, a6W)
                _(c3W, l5W)
                _(oVW, c3W)
            } else if (_oz(z, 20, e, s, gg)) {
                oVW.wxVkey = 2
                var t7W = _n('view')
                _rz(z, t7W, 'class', 21, e, s, gg)
                var e8W = _n('text')
                var b9W = _oz(z, 22, e, s, gg)
                _(e8W, b9W)
                _(t7W, e8W)
                _(oVW, t7W)
            } else if (_oz(z, 23, e, s, gg)) {
                oVW.wxVkey = 3
                var o0W = _n('view')
                _rz(z, o0W, 'class', 24, e, s, gg)
                var xAX = _oz(z, 25, e, s, gg)
                _(o0W, xAX)
                _(oVW, o0W)
            }
            var oBX = _mz(z, 'view', ['catchtap', 26, 'class', 1], [], e, s, gg)
            var fCX = _mz(z, 'view', ['ariaLabel', 28, 'catchtap', 1, 'class', 2], [], e, s, gg)
            var cDX = _mz(z, 't-icon', ['color', 31, 'name', 1, 'size', 2], [], e, s, gg)
            _(fCX, cDX)
            _(oBX, fCX)
            var hEX = _mz(z, 'view', ['ariaLabel', 34, 'catchtap', 1, 'class', 2], [], e, s, gg)
            var oFX = _mz(z, 't-icon', ['color', 37, 'name', 1, 'size', 2], [], e, s, gg)
            _(hEX, oFX)
            _(oBX, hEX)
            _(eTW, oBX)
            var xWW = _v()
            _(eTW, xWW)
            if (_oz(z, 40, e, s, gg)) {
                xWW.wxVkey = 1
                var cGX = _mz(z, 'view', ['catchtap', 41, 'class', 1], [], e, s, gg)
                var oHX = _mz(z, 'view', ['ariaLabel', 43, 'catchtap', 1, 'class', 2], [], e, s, gg)
                var lIX = _mz(z, 't-icon', ['color', 46, 'name', 1, 'size', 2], [], e, s, gg)
                _(oHX, lIX)
                _(cGX, oHX)
                var aJX = _mz(z, 'view', ['ariaLabel', 49, 'catchtap', 1, 'class', 2], [], e, s, gg)
                var tKX = _mz(z, 't-icon', ['color', 52, 'name', 1, 'size', 2], [], e, s, gg)
                _(aJX, tKX)
                _(cGX, aJX)
                _(xWW, cGX)
            }
            var oXW = _v()
            _(eTW, oXW)
            if (_oz(z, 55, e, s, gg)) {
                oXW.wxVkey = 1
                var eLX = _mz(z, 'scroll-view', ['scrollX', -1, 'catchtap', 56, 'class', 1], [], e, s, gg)
                var bMX = _n('view')
                _rz(z, bMX, 'class', 58, e, s, gg)
                var oNX = _v()
                _(bMX, oNX)
                if (_oz(z, 59, e, s, gg)) {
                    oNX.wxVkey = 1
                    var fQX = _n('view')
                    _rz(z, fQX, 'class', 60, e, s, gg)
                    var cRX = _mz(z, 'view', ['ariaLabel', 61, 'bindtap', 1, 'class', 2], [], e, s, gg)
                    var hSX = _mz(z, 't-icon', ['color', 64, 'name', 1, 'size', 2], [], e, s, gg)
                    _(cRX, hSX)
                    _(fQX, cRX)
                    var oTX = _mz(z, 'view', ['ariaLabel', 67, 'bindtap', 1, 'class', 2], [], e, s, gg)
                    var cUX = _mz(z, 't-icon', ['color', 70, 'name', 1, 'size', 2], [], e, s, gg)
                    _(oTX, cUX)
                    _(fQX, oTX)
                    _(oNX, fQX)
                }
                var xOX = _v()
                _(bMX, xOX)
                if (_oz(z, 73, e, s, gg)) {
                    xOX.wxVkey = 1
                    var oVX = _n('view')
                    _rz(z, oVX, 'class', 74, e, s, gg)
                    _(xOX, oVX)
                }
                var oPX = _v()
                _(bMX, oPX)
                if (_oz(z, 75, e, s, gg)) {
                    oPX.wxVkey = 1
                    var lWX = _v()
                    _(oPX, lWX)
                    var aXX = function(eZX, tYX, b1X, gg) {
                        var x3X = _mz(z, 'view', ['bindtap', 78, 'class', 1, 'data-value', 2], [], eZX, tYX, gg)
                        var o4X = _oz(z, 81, eZX, tYX, gg)
                        _(x3X, o4X)
                        _(b1X, x3X)
                        return b1X
                    }
                    lWX.wxXCkey = 2
                    _2z(z, 76, aXX, e, s, gg, lWX, 'item', 'index', 'value')
                }
                oNX.wxXCkey = 1
                oNX.wxXCkey = 3
                xOX.wxXCkey = 1
                oPX.wxXCkey = 1
                _(eLX, bMX)
                _(oXW, eLX)
            }
            bUW.wxXCkey = 1
            oVW.wxXCkey = 1
            xWW.wxXCkey = 1
            xWW.wxXCkey = 3
            oXW.wxXCkey = 1
            oXW.wxXCkey = 3
            _(tSW, eTW)
            var f5X = _n('view')
            _rz(z, f5X, 'class', 82, e, s, gg)
            var c6X = _n('view')
            _rz(z, c6X, 'class', 83, e, s, gg)
            var h7X = _n('view')
            _rz(z, h7X, 'class', 84, e, s, gg)
            var o8X = _v()
            _(h7X, o8X)
            if (_oz(z, 85, e, s, gg)) {
                o8X.wxVkey = 1
                var o0X = _mz(z, 'view', ['bindtap', 86, 'class', 1], [], e, s, gg)
                var lAY = _oz(z, 88, e, s, gg)
                _(o0X, lAY)
                _(o8X, o0X)
            }
            var c9X = _v()
            _(h7X, c9X)
            if (_oz(z, 89, e, s, gg)) {
                c9X.wxVkey = 1
                var aBY = _mz(z, 'view', ['bindtap', 90, 'class', 1], [], e, s, gg)
                var tCY = _oz(z, 92, e, s, gg)
                _(aBY, tCY)
                _(c9X, aBY)
            }
            o8X.wxXCkey = 1
            c9X.wxXCkey = 1
            _(c6X, h7X)
            var eDY = _n('view')
            _rz(z, eDY, 'class', 93, e, s, gg)
            var bEY = _mz(z, 'view', ['bindtap', 94, 'class', 1], [], e, s, gg)
            var oFY = _oz(z, 96, e, s, gg)
            _(bEY, oFY)
            _(eDY, bEY)
            var xGY = _mz(z, 'view', ['bindtap', 97, 'class', 1], [], e, s, gg)
            var oHY = _oz(z, 99, e, s, gg)
            _(xGY, oHY)
            _(eDY, xGY)
            _(c6X, eDY)
            _(f5X, c6X)
            _(tSW, f5X)
            var fIY = _mz(z, 'view', ['class', 100, 'style', 1], [], e, s, gg)
            var cJY = _n('view')
            _rz(z, cJY, 'class', 102, e, s, gg)
            var hKY = _mz(z, 'scroll-view', ['enableFlex', -1, 'scrollX', -1, 'class', 103], [], e, s, gg)
            var oLY = _v()
            _(hKY, oLY)
            var cMY = function(lOY, oNY, aPY, gg) {
                var eRY = _mz(z, 'view', ['bindtap', 106, 'class', 1, 'data-id', 2], [], lOY, oNY, gg)
                var bSY = _v()
                _(eRY, bSY)
                if (_oz(z, 109, lOY, oNY, gg)) {
                    bSY.wxVkey = 1
                    var oTY = _mz(z, 'image', ['class', 110, 'mode', 1, 'referrerPolicy', 2, 'src', 3], [], lOY, oNY, gg)
                    _(bSY, oTY)
                } else {
                    bSY.wxVkey = 2
                    var xUY = _n('text')
                    _rz(z, xUY, 'class', 114, lOY, oNY, gg)
                    var oVY = _oz(z, 115, lOY, oNY, gg)
                    _(xUY, oVY)
                    _(bSY, xUY)
                }
                var fWY = _n('text')
                _rz(z, fWY, 'class', 116, lOY, oNY, gg)
                var cXY = _oz(z, 117, lOY, oNY, gg)
                _(fWY, cXY)
                _(eRY, fWY)
                bSY.wxXCkey = 1
                _(aPY, eRY)
                return aPY
            }
            oLY.wxXCkey = 2
            _2z(z, 104, cMY, e, s, gg, oLY, 'item', 'index', 'id')
            _(cJY, hKY)
            var hYY = _n('view')
            _rz(z, hYY, 'class', 118, e, s, gg)
            var c1Y = _n('view')
            _rz(z, c1Y, 'class', 119, e, s, gg)
            var o2Y = _n('view')
            _rz(z, o2Y, 'class', 120, e, s, gg)
            var l3Y = _oz(z, 121, e, s, gg)
            _(o2Y, l3Y)
            _(c1Y, o2Y)
            var a4Y = _n('view')
            _rz(z, a4Y, 'class', 122, e, s, gg)
            var e6Y = _n('view')
            _rz(z, e6Y, 'class', 123, e, s, gg)
            var b7Y = _n('text')
            var o8Y = _oz(z, 124, e, s, gg)
            _(b7Y, o8Y)
            _(e6Y, b7Y)
            _(a4Y, e6Y)
            var x9Y = _n('view')
            _rz(z, x9Y, 'class', 125, e, s, gg)
            _(a4Y, x9Y)
            var o0Y = _n('view')
            _rz(z, o0Y, 'class', 126, e, s, gg)
            var fAZ = _mz(z, 'pixel-input', ['bind:input', 127, 'confirmType', 1, 'customClass', 2, 'customStyle', 3, 'placeholder', 4, 'value', 5], [], e, s, gg)
            _(o0Y, fAZ)
            _(a4Y, o0Y)
            var t5Y = _v()
            _(a4Y, t5Y)
            if (_oz(z, 133, e, s, gg)) {
                t5Y.wxVkey = 1
                var cBZ = _mz(z, 'view', ['bindtap', 134, 'class', 1], [], e, s, gg)
                var hCZ = _oz(z, 136, e, s, gg)
                _(cBZ, hCZ)
                _(t5Y, cBZ)
            }
            var oDZ = _mz(z, 'view', ['bindtap', 137, 'class', 1], [], e, s, gg)
            var cEZ = _oz(z, 139, e, s, gg)
            _(oDZ, cEZ)
            _(a4Y, oDZ)
            t5Y.wxXCkey = 1
            _(c1Y, a4Y)
            _(hYY, c1Y)
            var oFZ = _mz(z, 'view', ['bindtap', 140, 'class', 1], [], e, s, gg)
            var lGZ = _mz(z, 'view', ['catchtap', 142, 'class', 1], [], e, s, gg)
            var aHZ = _n('view')
            _rz(z, aHZ, 'class', 144, e, s, gg)
            var tIZ = _n('text')
            var eJZ = _oz(z, 145, e, s, gg)
            _(tIZ, eJZ)
            _(aHZ, tIZ)
            var bKZ = _mz(z, 'view', ['bindtap', 146, 'class', 1], [], e, s, gg)
            var oLZ = _oz(z, 148, e, s, gg)
            _(bKZ, oLZ)
            _(aHZ, bKZ)
            _(lGZ, aHZ)
            var xMZ = _n('view')
            _rz(z, xMZ, 'class', 149, e, s, gg)
            var oNZ = _n('view')
            _rz(z, oNZ, 'class', 150, e, s, gg)
            var fOZ = _oz(z, 151, e, s, gg)
            _(oNZ, fOZ)
            _(xMZ, oNZ)
            var cPZ = _n('view')
            _rz(z, cPZ, 'class', 152, e, s, gg)
            var hQZ = _mz(z, 'view', ['bindtap', 153, 'class', 1, 'data-val', 2], [], e, s, gg)
            var oRZ = _oz(z, 156, e, s, gg)
            _(hQZ, oRZ)
            _(cPZ, hQZ)
            var cSZ = _mz(z, 'view', ['bindtap', 157, 'class', 1, 'data-val', 2], [], e, s, gg)
            var oTZ = _oz(z, 160, e, s, gg)
            _(cSZ, oTZ)
            _(cPZ, cSZ)
            _(xMZ, cPZ)
            _(lGZ, xMZ)
            _(oFZ, lGZ)
            _(hYY, oFZ)
            var lUZ = _mz(z, 'scroll-view', ['scrollY', -1, 'bindtouchend', 161, 'bindtouchstart', 1, 'class', 2, 'scrollTop', 3], [], e, s, gg)
            var eXZ = _n('view')
            _rz(z, eXZ, 'class', 165, e, s, gg)
            var bYZ = _v()
            _(eXZ, bYZ)
            var oZZ = function(o2Z, x1Z, f3Z, gg) {
                var h5Z = _mz(z, 'view', ['bindtap', 168, 'class', 1, 'data-code', 2], [], o2Z, x1Z, gg)
                var o6Z = _n('view')
                _rz(z, o6Z, 'class', 171, o2Z, x1Z, gg)
                var c7Z = _v()
                _(o6Z, c7Z)
                if (_oz(z, 172, o2Z, x1Z, gg)) {
                    c7Z.wxVkey = 1
                    var o8Z = _mz(z, 'image', ['class', 173, 'mode', 1, 'referrerPolicy', 2, 'src', 3], [], o2Z, x1Z, gg)
                    _(c7Z, o8Z)
                } else {
                    c7Z.wxVkey = 2
                    var l9Z = _mz(z, 'view', ['class', 177, 'style', 1], [], o2Z, x1Z, gg)
                    _(c7Z, l9Z)
                }
                var a0Z = _n('view')
                _rz(z, a0Z, 'class', 179, o2Z, x1Z, gg)
                var tA1 = _n('view')
                _rz(z, tA1, 'class', 180, o2Z, x1Z, gg)
                var eB1 = _oz(z, 181, o2Z, x1Z, gg)
                _(tA1, eB1)
                _(a0Z, tA1)
                var bC1 = _n('view')
                _rz(z, bC1, 'class', 182, o2Z, x1Z, gg)
                var oD1 = _oz(z, 183, o2Z, x1Z, gg)
                _(bC1, oD1)
                _(a0Z, bC1)
                _(o6Z, a0Z)
                c7Z.wxXCkey = 1
                _(h5Z, o6Z)
                _(f3Z, h5Z)
                return f3Z
            }
            bYZ.wxXCkey = 2
            _2z(z, 166, oZZ, e, s, gg, bYZ, 'item', 'index', 'code')
            _(lUZ, eXZ)
            var aVZ = _v()
            _(lUZ, aVZ)
            if (_oz(z, 184, e, s, gg)) {
                aVZ.wxVkey = 1
                var xE1 = _n('view')
                _rz(z, xE1, 'class', 185, e, s, gg)
                var oF1 = _n('view')
                _rz(z, oF1, 'class', 186, e, s, gg)
                _(xE1, oF1)
                var fG1 = _n('text')
                var cH1 = _oz(z, 187, e, s, gg)
                _(fG1, cH1)
                _(xE1, fG1)
                _(aVZ, xE1)
            }
            var tWZ = _v()
            _(lUZ, tWZ)
            if (_oz(z, 188, e, s, gg)) {
                tWZ.wxVkey = 1
                var hI1 = _n('view')
                _rz(z, hI1, 'class', 189, e, s, gg)
                var oJ1 = _oz(z, 190, e, s, gg)
                _(hI1, oJ1)
                _(tWZ, hI1)
            }
            var cK1 = _n('view')
            _rz(z, cK1, 'style', 191, e, s, gg)
            _(lUZ, cK1)
            aVZ.wxXCkey = 1
            tWZ.wxXCkey = 1
            _(hYY, lUZ)
            var oZY = _v()
            _(hYY, oZY)
            if (_oz(z, 192, e, s, gg)) {
                oZY.wxVkey = 1
                var oL1 = _n('view')
                _rz(z, oL1, 'class', 193, e, s, gg)
                var lM1 = _v()
                _(oL1, lM1)
                if (_oz(z, 194, e, s, gg)) {
                    lM1.wxVkey = 1
                    var tO1 = _mz(z, 'view', ['bindtap', 195, 'class', 1], [], e, s, gg)
                    var eP1 = _oz(z, 197, e, s, gg)
                    _(tO1, eP1)
                    _(lM1, tO1)
                }
                var bQ1 = _mz(z, 'view', ['bindtap', 198, 'class', 1], [], e, s, gg)
                var oR1 = _oz(z, 200, e, s, gg)
                _(bQ1, oR1)
                _(oL1, bQ1)
                var xS1 = _n('text')
                _rz(z, xS1, 'class', 201, e, s, gg)
                var oT1 = _oz(z, 202, e, s, gg)
                _(xS1, oT1)
                _(oL1, xS1)
                var fU1 = _mz(z, 'view', ['bindtap', 203, 'class', 1], [], e, s, gg)
                var cV1 = _oz(z, 205, e, s, gg)
                _(fU1, cV1)
                _(oL1, fU1)
                var aN1 = _v()
                _(oL1, aN1)
                if (_oz(z, 206, e, s, gg)) {
                    aN1.wxVkey = 1
                    var hW1 = _mz(z, 'view', ['bindtap', 207, 'class', 1], [], e, s, gg)
                    var oX1 = _oz(z, 209, e, s, gg)
                    _(hW1, oX1)
                    _(aN1, hW1)
                }
                lM1.wxXCkey = 1
                aN1.wxXCkey = 1
                _(oZY, oL1)
            }
            oZY.wxXCkey = 1
            _(cJY, hYY)
            _(fIY, cJY)
            _(tSW, fIY)
            _(aRW, tSW)
            var cY1 = _mz(z, 'pixel-sheet', ['bind:close', 210, 'height', 1, 'show', 2, 'title', 3], [], e, s, gg)
            var oZ1 = _n('view')
            _rz(z, oZ1, 'class', 214, e, s, gg)
            var l11 = _v()
            _(oZ1, l11)
            if (_oz(z, 215, e, s, gg)) {
                l11.wxVkey = 1
                var a21 = _n('view')
                _rz(z, a21, 'class', 216, e, s, gg)
                var t31 = _n('view')
                _rz(z, t31, 'class', 217, e, s, gg)
                var e41 = _oz(z, 218, e, s, gg)
                _(t31, e41)
                _(a21, t31)
                var b51 = _n('view')
                _rz(z, b51, 'class', 219, e, s, gg)
                var o61 = _oz(z, 220, e, s, gg)
                _(b51, o61)
                _(a21, b51)
                _(l11, a21)
            }
            var x71 = _n('view')
            _rz(z, x71, 'class', 221, e, s, gg)
            var o81 = _v()
            _(x71, o81)
            var f91 = function(hA2, c01, oB2, gg) {
                var oD2 = _n('view')
                _rz(z, oD2, 'class', 224, hA2, c01, gg)
                var lE2 = _n('text')
                _rz(z, lE2, 'class', 225, hA2, c01, gg)
                var aF2 = _oz(z, 226, hA2, c01, gg)
                _(lE2, aF2)
                _(oD2, lE2)
                var tG2 = _n('text')
                _rz(z, tG2, 'class', 227, hA2, c01, gg)
                var eH2 = _oz(z, 228, hA2, c01, gg)
                _(tG2, eH2)
                _(oD2, tG2)
                _(oB2, oD2)
                return oB2
            }
            o81.wxXCkey = 2
            _2z(z, 222, f91, e, s, gg, o81, 'item', 'index', 'label')
            _(oZ1, x71)
            l11.wxXCkey = 1
            _(cY1, oZ1)
            _(aRW, cY1)
            var bI2 = _mz(z, 'pixel-sheet', ['bind:close', 229, 'height', 1, 'show', 2, 'title', 3], [], e, s, gg)
            var oJ2 = _n('view')
            _rz(z, oJ2, 'class', 233, e, s, gg)
            var oL2 = _mz(z, 'view', ['bindtap', 234, 'class', 1], [], e, s, gg)
            var fM2 = _n('view')
            _rz(z, fM2, 'class', 236, e, s, gg)
            var cN2 = _n('text')
            _rz(z, cN2, 'class', 237, e, s, gg)
            var hO2 = _oz(z, 238, e, s, gg)
            _(cN2, hO2)
            _(fM2, cN2)
            var oP2 = _n('text')
            _rz(z, oP2, 'class', 239, e, s, gg)
            var cQ2 = _oz(z, 240, e, s, gg)
            _(oP2, cQ2)
            _(fM2, oP2)
            _(oL2, fM2)
            var oR2 = _n('text')
            _rz(z, oR2, 'class', 241, e, s, gg)
            var lS2 = _oz(z, 242, e, s, gg)
            _(oR2, lS2)
            _(oL2, oR2)
            _(oJ2, oL2)
            var xK2 = _v()
            _(oJ2, xK2)
            if (_oz(z, 243, e, s, gg)) {
                xK2.wxVkey = 1
                var aT2 = _n('view')
                _rz(z, aT2, 'class', 244, e, s, gg)
                var tU2 = _oz(z, 245, e, s, gg)
                _(aT2, tU2)
                _(xK2, aT2)
            }
            var eV2 = _v()
            _(oJ2, eV2)
            var bW2 = function(xY2, oX2, oZ2, gg) {
                var c22 = _mz(z, 'view', ['bindtap', 248, 'class', 1, 'data-id', 2], [], xY2, oX2, gg)
                var h32 = _n('view')
                _rz(z, h32, 'class', 251, xY2, oX2, gg)
                var o42 = _n('text')
                _rz(z, o42, 'class', 252, xY2, oX2, gg)
                var c52 = _oz(z, 253, xY2, oX2, gg)
                _(o42, c52)
                _(h32, o42)
                var o62 = _n('text')
                _rz(z, o62, 'class', 254, xY2, oX2, gg)
                var l72 = _oz(z, 255, xY2, oX2, gg)
                _(o62, l72)
                _(h32, o62)
                _(c22, h32)
                var a82 = _n('text')
                _rz(z, a82, 'class', 256, xY2, oX2, gg)
                var t92 = _oz(z, 257, xY2, oX2, gg)
                _(a82, t92)
                _(c22, a82)
                _(oZ2, c22)
                return oZ2
            }
            eV2.wxXCkey = 2
            _2z(z, 246, bW2, e, s, gg, eV2, 'item', 'index', 'id')
            xK2.wxXCkey = 1
            _(bI2, oJ2)
            _(aRW, bI2)
            var e02 = _mz(z, 'pixel-sheet', ['bind:close', 258, 'height', 1, 'show', 2, 'title', 3], [], e, s, gg)
            var bA3 = _n('view')
            _rz(z, bA3, 'class', 262, e, s, gg)
            var oB3 = _n('view')
            _rz(z, oB3, 'class', 263, e, s, gg)
            var xC3 = _n('text')
            _rz(z, xC3, 'class', 264, e, s, gg)
            var oD3 = _oz(z, 265, e, s, gg)
            _(xC3, oD3)
            _(oB3, xC3)
            var fE3 = _n('view')
            _rz(z, fE3, 'class', 266, e, s, gg)
            var cF3 = _mz(z, 'view', ['bindtap', 267, 'class', 1, 'data-color', 2], [], e, s, gg)
            _(fE3, cF3)
            var hG3 = _mz(z, 'view', ['bindtap', 270, 'class', 1, 'data-color', 2], [], e, s, gg)
            _(fE3, hG3)
            var oH3 = _mz(z, 'view', ['bindtap', 273, 'class', 1, 'data-color', 2], [], e, s, gg)
            _(fE3, oH3)
            var cI3 = _mz(z, 'view', ['bindtap', 276, 'class', 1, 'data-color', 2], [], e, s, gg)
            _(fE3, cI3)
            _(oB3, fE3)
            _(bA3, oB3)
            var oJ3 = _n('view')
            _rz(z, oJ3, 'class', 279, e, s, gg)
            var lK3 = _n('text')
            _rz(z, lK3, 'class', 280, e, s, gg)
            var aL3 = _oz(z, 281, e, s, gg)
            _(lK3, aL3)
            _(oJ3, lK3)
            var tM3 = _n('view')
            _rz(z, tM3, 'class', 282, e, s, gg)
            var eN3 = _mz(z, 'view', ['bindtap', 283, 'class', 1, 'data-quality', 2], [], e, s, gg)
            var bO3 = _oz(z, 286, e, s, gg)
            _(eN3, bO3)
            _(tM3, eN3)
            var oP3 = _mz(z, 'view', ['bindtap', 287, 'class', 1, 'data-quality', 2], [], e, s, gg)
            var xQ3 = _oz(z, 290, e, s, gg)
            _(oP3, xQ3)
            _(tM3, oP3)
            _(oJ3, tM3)
            _(bA3, oJ3)
            var oR3 = _mz(z, 'view', ['bindtap', 291, 'class', 1], [], e, s, gg)
            var fS3 = _oz(z, 293, e, s, gg)
            _(oR3, fS3)
            _(bA3, oR3)
            _(e02, bA3)
            _(aRW, e02)
            _(r, aRW)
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
                g = "$gwx_XC_5";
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
if (__vd_version_info__.delayedGwx || false) $gwx_XC_5();
if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/interaction/interaction.wxml'] = [$gwx_XC_5, './pages/interaction/interaction.wxml'];
else __wxAppCode__['pages/interaction/interaction.wxml'] = $gwx_XC_5('./pages/interaction/interaction.wxml');

var noCss = typeof __vd_version_info__ !== 'undefined' && __vd_version_info__.noCss === true;
if (!noCss) {
    __wxAppCode__['pages/interaction/interaction.wxss'] = setCssToHead([
        [2, "./pages/interaction/interaction.wxss"]
    ], "Some selectors are not allowed in component wxss, including tag name selectors, ID selectors, and attribute selectors.(./pages/interaction/interaction.wxss:1:26187)", {
        path: "./pages/interaction/interaction.wxss"
    });
}