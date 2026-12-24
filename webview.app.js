var __globalThis = (typeof __vd_version_info__ !== 'undefined' && typeof __vd_version_info__.globalThis !== 'undefined') ? __vd_version_info__.globalThis : window;
var __mainPageFrameReady__ = __globalThis.__mainPageFrameReady__ || function() {};
var __pageFrameStartTime__ = Date.now();
var __webviewId__;
var __wxAppCode__ = __wxAppCode__ || {};
var __WXML_GLOBAL__ = __WXML_GLOBAL__ || {
    entrys: {},
    defines: {},
    modules: {},
    ops: [],
    wxs_nf_init: undefined,
    total_ops: 0
};
var __GWX_GLOBAL__ = __GWX_GLOBAL__ || {};; /*v0.5vv_20211229_syb_scopedata*/
__globalThis.__wcc_version__ = 'v0.5vv_20211229_syb_scopedata';
__globalThis.__wcc_version_info__ = {
    "customComponents": true,
    "fixZeroRpx": true,
    "propValueDeepCopy": false
};
var $gwxc
var $gaic = {}
var outerGlobal = typeof __globalThis === 'undefined' ? window : __globalThis;
$gwx = function(_, _v, _n, _p, _s, _wp, _wl, $gwn, $gwl, $gwh, wh, $gstack, $gwrt, gra, grb, TestTest, wfor, _ca, _da, _r, _rz, _o, _oz, _1, _1z, _2, _2z, _m, _mz, nv_getDate, nv_getRegExp, nv_console, nv_parseInt, nv_parseFloat, nv_isNaN, nv_isFinite, nv_decodeURI, nv_decodeURIComponent, nv_encodeURI, nv_encodeURIComponent, $gdc, nv_JSON, _af, _gv, _ai, _grp, _gd, _gapi, $ixc, _ic, _w, _ev, _tsd) {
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
        var z = __WXML_GLOBAL__.ops_set.$gwx || [];

        function gz$gwx_1() {
            if (__WXML_GLOBAL__.ops_cached.$gwx_1) return __WXML_GLOBAL__.ops_cached.$gwx_1
            __WXML_GLOBAL__.ops_cached.$gwx_1 = [];
            (function(z) {
                var a = 11;

                function Z(ops) {
                    z.push(ops)
                }
                Z([3, 'tabbar-safe-area'])
                Z([3, 'tabbar-shell'])
                Z([
                    [7],
                    [3, 'list']
                ])
                Z([3, 'pagePath'])
                Z([
                    [6],
                    [
                        [7],
                        [3, 'item']
                    ],
                    [3, 'text']
                ])
                Z([3, 'button'])
                Z([3, 'switchTab'])
                Z([a, [3, 'tab-item '],
                    [
                        [2, '?:'],
                        [
                            [2, '==='],
                            [
                                [7],
                                [3, 'selected']
                            ],
                            [
                                [7],
                                [3, 'index']
                            ]
                        ],
                        [1, 'tab-item--active'],
                        [1, '']
                    ]
                ])
                Z([
                    [7],
                    [3, 'index']
                ])
                Z([3, 'tab-item--pressed'])
                Z([3, 'tab-icon-wrap'])
                Z([
                    [6],
                    [
                        [7],
                        [3, 'item']
                    ],
                    [3, 'icon']
                ])
                Z(z[11])
                Z([3, '42rpx'])
                Z([3, 'tab-icon'])
                Z([3, 'aspectFit'])
                Z([
                    [6],
                    [
                        [7],
                        [3, 'item']
                    ],
                    [3, 'iconPath']
                ])
                Z([3, 'tab-label'])
                Z([a, [
                    [6],
                    [
                        [7],
                        [3, 'item']
                    ],
                    [3, 'text']
                ]])
                Z([3, 'tab-active-mark'])
            })(__WXML_GLOBAL__.ops_cached.$gwx_1);
            return __WXML_GLOBAL__.ops_cached.$gwx_1
        }

        function gz$gwx_2() {
            if (__WXML_GLOBAL__.ops_cached.$gwx_2) return __WXML_GLOBAL__.ops_cached.$gwx_2
            __WXML_GLOBAL__.ops_cached.$gwx_2 = [];
            (function(z) {
                var a = 11;

                function Z(ops) {
                    z.push(ops)
                }
                Z([3, 'skeleton'])
                Z([3, 'sk-container'])
                Z([3, 'home-page sk-image'])
                Z([3, 'pixel-grid sk-image'])
                Z([3, 'home-header'])
                Z([3, 'padding-top:47px;height:40px;padding-right:106px;'])
                Z([3, 'brand-block'])
                Z([3, 'brand-mark sk-image'])
                Z([3, 'aspectFill'])
                Z([3, 'brand-copy'])
                Z([3, 'brand-name sk-transparent sk-text-6-5217-70 sk-text'])
                Z([3, '皮卡堂工坊'])
                Z([3, 'brand-en sk-transparent sk-text-0-0000-841 sk-text'])
                Z([3, 'PICATOWN WORKSHOP'])
                Z([3, 'online-chip'])
                Z([3, 'online-dot'])
                Z([3, 'sk-transparent sk-text-14-2857-334 sk-text'])
                Z([3, '工坊在线'])
                Z([3, 'home-scroll'])
                Z([3, 'true'])
                Z(z[19])
                Z([3, 'home-content'])
                Z([3, 'scroll-snap-align:none;'])
                Z([3, 'hero-card sk-pseudo sk-pseudo-circle sk-image'])
                Z([3, 'hero-copy'])
                Z([3, 'eyebrow-row'])
                Z([3, 'eyebrow-line'])
                Z([3, 'sk-transparent sk-text-14-2857-26 sk-text'])
                Z([3, '今日工坊'])
                Z([3, 'hero-title sk-transparent sk-text-10-0000-706 sk-text'])
                Z([3, '把灵感，穿在角色身上'])
                Z([3, 'hero-desc sk-transparent sk-text-17-7419-344 sk-text'])
                Z([3, '挑选服装、预览动作，保存属于你的像素搭配。'])
                Z([3, 'hero-button sk-image'])
                Z([3, 'hero-button--pressed'])
                Z([3, 't-icon icon--t-icon  '])
                Z([3, 'font-size:17px;'])
                Z([3, 't-icon-palette-1 icon--t-icon-palette-1 t-icon-base icon--t-icon-base sk-pseudo sk-pseudo-circle'])
                Z([3, 'sk-transparent sk-text-14-2857-933 sk-text'])
                Z([3, '开始搭配'])
                Z([3, 't-icon icon--t-icon hero-button-arrow '])
                Z([3, 'font-size:15px;'])
                Z([3, 't-icon-chevron-right icon--t-icon-chevron-right t-icon-base icon--t-icon-base sk-pseudo sk-pseudo-circle'])
                Z([3, 'hero-art'])
                Z([3, 'hero-orbit hero-orbit--outer'])
                Z([3, 'hero-orbit hero-orbit--inner'])
                Z([3, 'hero-logo-wrap'])
                Z([3, 'hero-logo sk-image'])
                Z(z[8])
                Z([3, 'pixel-spark pixel-spark--one'])
                Z([3, 'pixel-spark pixel-spark--two'])
                Z([3, 'pixel-spark pixel-spark--three'])
                Z([3, 'feature-strip'])
                Z([3, 'feature-chip'])
                Z(z[35])
                Z([3, 'font-size:14px;'])
                Z([3, 't-icon-image-1 icon--t-icon-image-1 t-icon-base icon--t-icon-base sk-pseudo sk-pseudo-circle'])
                Z([3, 'sk-transparent sk-text-14-2857-485 sk-text'])
                Z([3, '高清预览'])
                Z([3, 'feature-divider'])
                Z(z[53])
                Z(z[35])
                Z(z[55])
                Z([3, 't-icon-bookmark icon--t-icon-bookmark t-icon-base icon--t-icon-base sk-pseudo sk-pseudo-circle'])
                Z([3, 'sk-transparent sk-text-14-2857-944 sk-text'])
                Z([3, '本地存档'])
                Z(z[59])
                Z(z[53])
                Z(z[35])
                Z(z[55])
                Z([3, 't-icon-gesture-click icon--t-icon-gesture-click t-icon-base icon--t-icon-base sk-pseudo sk-pseudo-circle'])
                Z([3, 'sk-transparent sk-text-14-2857-704 sk-text'])
                Z([3, '即时互动'])
                Z([3, 'section-heading'])
                Z([3, 'section-kicker sk-transparent sk-text-14-2857-114 sk-text'])
                Z([3, 'WORKSHOP TOOLS'])
                Z([3, 'section-title sk-transparent sk-text-14-2857-804 sk-text'])
                Z([3, '工坊入口'])
                Z([3, 'section-note sk-transparent sk-text-14-2857-563 sk-text'])
                Z([3, '选择一项开始'])
                Z([3, 'tool-grid'])
                Z([3, 'tool-card tool-card--outfit sk-pseudo sk-pseudo-circle'])
                Z([3, 'tool-card--pressed'])
                Z([3, 'tool-icon tool-icon--gold'])
                Z(z[35])
                Z([3, 'font-size:23px;'])
                Z(z[37])
                Z([3, 'tool-copy'])
                Z([3, 'tool-title sk-transparent sk-text-14-2857-830 sk-text'])
                Z([3, '衣柜搭配'])
                Z([3, 'tool-desc sk-transparent sk-text-15-5172-53 sk-text'])
                Z([3, '组合服饰与表情，实时预览角色效果'])
                Z([3, 'tool-arrow'])
                Z(z[35])
                Z(z[36])
                Z(z[42])
                Z([3, 'tool-card tool-card--interaction sk-pseudo sk-pseudo-circle'])
                Z(z[82])
                Z([3, 'tool-icon tool-icon--rose'])
                Z([3, 'tool-icon-image sk-image'])
                Z([3, 'aspectFit'])
                Z(z[87])
                Z([3, 'tool-title sk-transparent sk-text-14-2857-591 sk-text'])
                Z([3, '家具图鉴'])
                Z([3, 'tool-desc sk-transparent sk-text-15-5172-157 sk-text'])
                Z([3, '浏览完整家具资源，预览方向、动画与人物互动'])
                Z(z[92])
                Z(z[35])
                Z(z[36])
                Z(z[42])
                Z([3, 'tool-card tool-card--pet sk-pseudo sk-pseudo-circle'])
                Z(z[82])
                Z(z[83])
                Z(z[35])
                Z(z[85])
                Z([3, 't-icon-heart icon--t-icon-heart t-icon-base icon--t-icon-base sk-pseudo sk-pseudo-circle'])
                Z(z[87])
                Z([3, 'tool-title sk-transparent sk-text-14-2857-473 sk-text'])
                Z([3, '宠物图鉴'])
                Z([3, 'tool-desc sk-transparent sk-text-15-5172-117 sk-text'])
                Z([3, '浏览宠物蛋与孵化形态，播放宠物动作'])
                Z(z[92])
                Z(z[35])
                Z(z[36])
                Z(z[42])
                Z([3, 'workshop-note'])
                Z([3, 'note-icon'])
                Z(z[35])
                Z(z[36])
                Z([3, 't-icon-lightbulb icon--t-icon-lightbulb t-icon-base icon--t-icon-base sk-pseudo sk-pseudo-circle'])
                Z([3, 'note-copy'])
                Z([3, 'note-title sk-transparent sk-text-14-2857-958 sk-text'])
                Z([3, '小提示'])
                Z([3, 'note-desc sk-transparent sk-text-16-6667-312 sk-text'])
                Z([3, '搭配页的高清模式会按设备像素密度输出，保存后可获得清晰大图。'])
            })(__WXML_GLOBAL__.ops_cached.$gwx_2);
            return __WXML_GLOBAL__.ops_cached.$gwx_2
        }

        function gz$gwx_3() {
            if (__WXML_GLOBAL__.ops_cached.$gwx_3) return __WXML_GLOBAL__.ops_cached.$gwx_3
            __WXML_GLOBAL__.ops_cached.$gwx_3 = [];
            (function(z) {
                var a = 11;

                function Z(ops) {
                    z.push(ops)
                }
                Z([3, 'catalog-body'])
                Z([3, 'category-bar'])
                Z([
                    [7],
                    [3, 'showFavorites']
                ])
                Z([3, 'onCategoryTap'])
                Z([a, [3, 'category-chip '],
                    [
                        [2, '?:'],
                        [
                            [2, '!'],
                            [
                                [7],
                                [3, 'favoriteCategory']
                            ]
                        ],
                        [1, 'active'],
                        [1, '']
                    ]
                ])
                Z([3, 'all'])
                Z([3, 'currentColor'])
                Z([3, 'bookmark-filled'])
                Z([3, '40rpx'])
                Z([3, 'category-label'])
                Z([3, '全部'])
                Z([
                    [7],
                    [3, 'categories']
                ])
                Z([3, 'id'])
                Z(z[3])
                Z([a, z[4][1],
                    [
                        [2, '?:'],
                        [
                            [7],
                            [3, 'showFavorites']
                        ],
                        [
                            [2, '?:'],
                            [
                                [2, '==='],
                                [
                                    [7],
                                    [3, 'favoriteCategory']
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
                        ],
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
                Z([3, 'category-icon'])
                Z([3, 'aspectFit'])
                Z([3, 'no-referrer'])
                Z([
                    [6],
                    [
                        [7],
                        [3, 'item']
                    ],
                    [3, 'icon']
                ])
                Z(z[9])
                Z([a, [
                    [6],
                    [
                        [7],
                        [3, 'item']
                    ],
                    [3, 'name']
                ]])
                Z([
                    [2, '==='],
                    [
                        [7],
                        [3, 'currentCategory']
                    ],
                    [1, 'save']
                ])
                Z([3, 'panel-content save-inline'])
                Z([3, 'save-header'])
                Z([3, 'save-title'])
                Z([3, '存档管理'])
                Z([3, 'save-actions'])
                Z([3, 'toggleNewFolderInput'])
                Z([3, 'text-btn'])
                Z([3, '新建文件夹'])
                Z([
                    [7],
                    [3, 'currentFolder']
                ])
                Z([3, 'deleteFolder'])
                Z([3, 'text-btn danger'])
                Z([3, '删除文件夹'])
                Z([3, 'folder-row'])
                Z([3, 'setCurrentFolder'])
                Z([a, [3, 'folder-chip '],
                    [
                        [2, '?:'],
                        [
                            [2, '==='],
                            [
                                [7],
                                [3, 'currentFolder']
                            ],
                            [1, '']
                        ],
                        [1, 'active'],
                        [1, '']
                    ]
                ])
                Z([3, ''])
                Z(z[10])
                Z([
                    [7],
                    [3, 'folders']
                ])
                Z([3, '*this'])
                Z(z[36])
                Z([a, z[37][1],
                    [
                        [2, '?:'],
                        [
                            [2, '==='],
                            [
                                [7],
                                [3, 'currentFolder']
                            ],
                            [
                                [7],
                                [3, 'item']
                            ]
                        ],
                        [1, 'active'],
                        [1, '']
                    ]
                ])
                Z([
                    [7],
                    [3, 'item']
                ])
                Z([a, [
                    [7],
                    [3, 'item']
                ]])
                Z([
                    [7],
                    [3, 'showNewFolderInput']
                ])
                Z([3, 'save-new-folder'])
                Z([3, 'onNewFolderInput'])
                Z([3, '文件夹名称'])
                Z([
                    [7],
                    [3, 'newFolderInput']
                ])
                Z([3, 'createFolder'])
                Z([3, 'sm'])
                Z([3, '创建'])
                Z([3, 'accent'])
                Z([3, 'save-new-slot'])
                Z([3, 'onSlotNameInput'])
                Z([
                    [2, '?:'],
                    [
                        [7],
                        [3, 'currentFolder']
                    ],
                    [
                        [2, '+'],
                        [1, '保存到 '],
                        [
                            [7],
                            [3, 'currentFolder']
                        ]
                    ],
                    [1, '输入存档名称']
                ])
                Z([
                    [7],
                    [3, 'slotNameInput']
                ])
                Z([3, 'saveCurrentSlot'])
                Z(z[52])
                Z([3, '保存'])
                Z(z[54])
                Z([3, 'item-grid-scroll'])
                Z([
                    [2, '==='],
                    [
                        [6],
                        [
                            [7],
                            [3, 'currentFolderSlots']
                        ],
                        [3, 'length']
                    ],
                    [1, 0]
                ])
                Z([3, 'empty-tip'])
                Z([3, '暂无存档'])
                Z([
                    [7],
                    [3, 'currentFolderSlots']
                ])
                Z(z[12])
                Z([3, 'save-item'])
                Z([3, 'onLoadSlotTap'])
                Z([3, 'save-info'])
                Z(z[15])
                Z([3, 'save-name'])
                Z([a, z[21][1]])
                Z([3, 'save-time'])
                Z([a, [
                    [6],
                    [
                        [7],
                        [3, 'item']
                    ],
                    [3, 'timeText']
                ]])
                Z([3, 'onDeleteSlotTap'])
                Z([3, 'save-delete'])
                Z(z[15])
                Z([3, '删除'])
                Z([3, 'panel-content'])
                Z([3, 'search-container'])
                Z([
                    [2, '?:'],
                    [
                        [7],
                        [3, 'showFavorites']
                    ],
                    [1, '显示全部部件'],
                    [1, '只看收藏']
                ])
                Z([3, 'toggleShowFavorites'])
                Z([a, [3, 'fav-toggle '],
                    [
                        [2, '?:'],
                        [
                            [7],
                            [3, 'showFavorites']
                        ],
                        [1, 'active'],
                        [1, '']
                    ]
                ])
                Z(z[6])
                Z([
                    [2, '?:'],
                    [
                        [7],
                        [3, 'showFavorites']
                    ],
                    [1, 'bookmark-filled'],
                    [1, 'bookmark']
                ])
                Z([3, '32rpx'])
                Z([3, '上传自定义素材'])
                Z([3, 'openImportSheet'])
                Z([3, 'fav-toggle import-toggle'])
                Z(z[6])
                Z([3, 'upload'])
                Z(z[88])
                Z([3, 'search-box'])
                Z([3, 'toggleSearchScope'])
                Z([a, [3, 'scope-switch '],
                    [
                        [2, '?:'],
                        [
                            [2, '==='],
                            [
                                [7],
                                [3, 'searchScope']
                            ],
                            [1, 'global']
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
                            [3, 'searchScope']
                        ],
                        [1, 'global']
                    ],
                    [1, '全搜索'],
                    [1, '当前']
                ]])
                Z([3, 'divider'])
                Z([3, 'search-input-slot'])
                Z([3, 'onSearchInput'])
                Z([3, 'search'])
                Z([3, 'search-input-pixel'])
                Z([3, 'width: 100%;'])
                Z([3, '搜索...'])
                Z([
                    [7],
                    [3, 'searchKey']
                ])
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
                Z(z[107])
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
                Z([3, 'stopProp'])
                Z([3, 'filter-content'])
                Z([3, 'filter-header'])
                Z([3, '筛选排序'])
                Z(z[107])
                Z([3, 'close-btn'])
                Z([3, '×'])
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
                            [1, 'desc']
                        ],
                        [1, 'active'],
                        [1, '']
                    ]
                ])
                Z([3, 'desc'])
                Z([3, '最新优先'])
                Z(z[123])
                Z([a, z[124][1],
                    [
                        [2, '?:'],
                        [
                            [2, '==='],
                            [
                                [7],
                                [3, 'sortOrder']
                            ],
                            [1, 'asc']
                        ],
                        [1, 'active'],
                        [1, '']
                    ]
                ])
                Z([3, 'asc'])
                Z([3, '最旧优先'])
                Z(z[119])
                Z(z[120])
                Z([3, '性别优先'])
                Z(z[122])
                Z([3, 'setGenderPriority'])
                Z([a, z[124][1],
                    [
                        [2, '?:'],
                        [
                            [2, '==='],
                            [
                                [7],
                                [3, 'genderPriority']
                            ],
                            [1, 'all']
                        ],
                        [1, 'active'],
                        [1, '']
                    ]
                ])
                Z(z[5])
                Z([3, '通用优先'])
                Z(z[135])
                Z([a, z[124][1],
                    [
                        [2, '?:'],
                        [
                            [2, '==='],
                            [
                                [7],
                                [3, 'genderPriority']
                            ],
                            [1, 'specific']
                        ],
                        [1, 'active'],
                        [1, '']
                    ]
                ])
                Z([3, 'specific'])
                Z(z[133])
                Z(z[2])
                Z([3, 'fav-hint'])
                Z([3, '长按拖到部件上替换，拖到中间插入，拖到最后面移到末尾'])
                Z([3, 'onCatalogTouchEnd'])
                Z([3, 'onCatalogTouchStart'])
                Z([a, [3, 'item-grid-scroll '],
                    [
                        [2, '?:'],
                        [
                            [7],
                            [3, 'dragPageHint']
                        ],
                        [
                            [2, '+'],
                            [1, 'edge-'],
                            [
                                [7],
                                [3, 'dragPageHint']
                            ]
                        ],
                        [1, '']
                    ]
                ])
                Z([3, 'fav-item-scroll'])
                Z([
                    [7],
                    [3, 'scrollTop']
                ])
                Z([
                    [2, '!'],
                    [
                        [7],
                        [3, 'isDraggingFavorite']
                    ]
                ])
                Z([3, 'item-grid'])
                Z([3, 'fav-item-grid'])
                Z([
                    [7],
                    [3, 'displayItems']
                ])
                Z([3, 'fileName'])
                Z([3, 'onFavoriteItemLongPress'])
                Z([3, 'equipItem'])
                Z([3, 'onFavoriteItemTouchCancel'])
                Z([3, 'onFavoriteItemTouchEnd'])
                Z([3, 'onFavoriteItemTouchMove'])
                Z([3, 'onFavoriteItemTouchStart'])
                Z([a, [3, 'grid-item '],
                    [
                        [2, '?:'],
                        [
                            [2, '==='],
                            [
                                [6],
                                [
                                    [7],
                                    [3, 'wornItems']
                                ],
                                [
                                    [2, '||'],
                                    [
                                        [6],
                                        [
                                            [7],
                                            [3, 'item']
                                        ],
                                        [3, 'category']
                                    ],
                                    [
                                        [7],
                                        [3, 'currentCategory']
                                    ]
                                ]
                            ],
                            [
                                [6],
                                [
                                    [7],
                                    [3, 'item']
                                ],
                                [3, 'fileName']
                            ]
                        ],
                        [1, 'active'],
                        [1, '']
                    ],
                    [3, ' '],
                    [
                        [2, '?:'],
                        [
                            [2, '&&'],
                            [
                                [7],
                                [3, 'isDraggingFavorite']
                            ],
                            [
                                [2, '==='],
                                [
                                    [7],
                                    [3, 'dragFileName']
                                ],
                                [
                                    [6],
                                    [
                                        [7],
                                        [3, 'item']
                                    ],
                                    [3, 'fileName']
                                ]
                            ]
                        ],
                        [1, 'is-dragging'],
                        [1, '']
                    ],
                    [3, ' '],
                    [
                        [2, '?:'],
                        [
                            [2, '&&'],
                            [
                                [2, '&&'],
                                [
                                    [7],
                                    [3, 'isDraggingFavorite']
                                ],
                                [
                                    [2, '==='],
                                    [
                                        [7],
                                        [3, 'dragDropMode']
                                    ],
                                    [1, 'swap']
                                ]
                            ],
                            [
                                [2, '==='],
                                [
                                    [7],
                                    [3, 'dragOverIndex']
                                ],
                                [
                                    [7],
                                    [3, 'index']
                                ]
                            ]
                        ],
                        [1, 'is-drag-over'],
                        [1, '']
                    ],
                    [3, ' '],
                    [
                        [2, '?:'],
                        [
                            [2, '&&'],
                            [
                                [2, '&&'],
                                [
                                    [2, '&&'],
                                    [
                                        [7],
                                        [3, 'isDraggingFavorite']
                                    ],
                                    [
                                        [2, '==='],
                                        [
                                            [7],
                                            [3, 'dragDropMode']
                                        ],
                                        [1, 'insert']
                                    ]
                                ],
                                [
                                    [2, '!=='],
                                    [
                                        [7],
                                        [3, 'dragFileName']
                                    ],
                                    [
                                        [6],
                                        [
                                            [7],
                                            [3, 'item']
                                        ],
                                        [3, 'fileName']
                                    ]
                                ]
                            ],
                            [
                                [2, '==='],
                                [
                                    [7],
                                    [3, 'dragInsertIndex']
                                ],
                                [
                                    [2, '+'],
                                    [
                                        [7],
                                        [3, 'pageStart']
                                    ],
                                    [
                                        [7],
                                        [3, 'index']
                                    ]
                                ]
                            ]
                        ],
                        [1, 'is-insert-before'],
                        [1, '']
                    ],
                    [3, ' '],
                    [
                        [2, '?:'],
                        [
                            [2, '&&'],
                            [
                                [2, '&&'],
                                [
                                    [2, '&&'],
                                    [
                                        [7],
                                        [3, 'isDraggingFavorite']
                                    ],
                                    [
                                        [2, '==='],
                                        [
                                            [7],
                                            [3, 'dragDropMode']
                                        ],
                                        [1, 'insert']
                                    ]
                                ],
                                [
                                    [2, '!=='],
                                    [
                                        [7],
                                        [3, 'dragFileName']
                                    ],
                                    [
                                        [6],
                                        [
                                            [7],
                                            [3, 'item']
                                        ],
                                        [3, 'fileName']
                                    ]
                                ]
                            ],
                            [
                                [2, '==='],
                                [
                                    [7],
                                    [3, 'dragInsertIndex']
                                ],
                                [
                                    [2, '+'],
                                    [
                                        [2, '+'],
                                        [
                                            [7],
                                            [3, 'pageStart']
                                        ],
                                        [
                                            [7],
                                            [3, 'index']
                                        ]
                                    ],
                                    [1, 1]
                                ]
                            ]
                        ],
                        [1, 'is-insert-after'],
                        [1, '']
                    ]
                ])
                Z([
                    [7],
                    [3, 'index']
                ])
                Z(z[44])
                Z([
                    [2, '&&'],
                    [
                        [2, '&&'],
                        [
                            [2, '&&'],
                            [
                                [7],
                                [3, 'isDraggingFavorite']
                            ],
                            [
                                [2, '==='],
                                [
                                    [7],
                                    [3, 'dragDropMode']
                                ],
                                [1, 'insert']
                            ]
                        ],
                        [
                            [2, '!=='],
                            [
                                [7],
                                [3, 'dragFileName']
                            ],
                            [
                                [6],
                                [
                                    [7],
                                    [3, 'item']
                                ],
                                [3, 'fileName']
                            ]
                        ]
                    ],
                    [
                        [2, '==='],
                        [
                            [7],
                            [3, 'dragInsertIndex']
                        ],
                        [
                            [2, '+'],
                            [
                                [7],
                                [3, 'pageStart']
                            ],
                            [
                                [7],
                                [3, 'index']
                            ]
                        ]
                    ]
                ])
                Z([3, 'fav-insert-line is-before'])
                Z([
                    [2, '&&'],
                    [
                        [2, '&&'],
                        [
                            [2, '&&'],
                            [
                                [7],
                                [3, 'isDraggingFavorite']
                            ],
                            [
                                [2, '==='],
                                [
                                    [7],
                                    [3, 'dragDropMode']
                                ],
                                [1, 'insert']
                            ]
                        ],
                        [
                            [2, '!=='],
                            [
                                [7],
                                [3, 'dragFileName']
                            ],
                            [
                                [6],
                                [
                                    [7],
                                    [3, 'item']
                                ],
                                [3, 'fileName']
                            ]
                        ]
                    ],
                    [
                        [2, '==='],
                        [
                            [7],
                            [3, 'dragInsertIndex']
                        ],
                        [
                            [2, '+'],
                            [
                                [2, '+'],
                                [
                                    [7],
                                    [3, 'pageStart']
                                ],
                                [
                                    [7],
                                    [3, 'index']
                                ]
                            ],
                            [1, 1]
                        ]
                    ]
                ])
                Z([3, 'fav-insert-line is-after'])
                Z([3, 'img-wrapper'])
                Z([
                    [2, '||'],
                    [
                        [6],
                        [
                            [7],
                            [3, 'item']
                        ],
                        [3, 'animateImagePath']
                    ],
                    [1, '']
                ])
                Z([
                    [2, '&&'],
                    [
                        [6],
                        [
                            [7],
                            [3, 'item']
                        ],
                        [3, 'animate']
                    ],
                    [
                        [6],
                        [
                            [6],
                            [
                                [7],
                                [3, 'item']
                            ],
                            [3, 'animate']
                        ],
                        [3, 'isAnimated']
                    ]
                ])
                Z([3, 'thumb-comp'])
                Z([
                    [2, '||'],
                    [
                        [6],
                        [
                            [7],
                            [3, 'item']
                        ],
                        [3, 'animateFrame']
                    ],
                    [1, 0]
                ])
                Z([
                    [7],
                    [3, 'gender']
                ])
                Z([
                    [6],
                    [
                        [7],
                        [3, 'item']
                    ],
                    [3, 'hasProp']
                ])
                Z([
                    [2, '||'],
                    [
                        [6],
                        [
                            [7],
                            [3, 'item']
                        ],
                        [3, 'imagePath']
                    ],
                    [1, '']
                ])
                Z([
                    [7],
                    [3, 'thumbnailMode']
                ])
                Z([
                    [6],
                    [
                        [7],
                        [3, 'item']
                    ],
                    [3, 'fileName']
                ])
                Z([
                    [7],
                    [3, 'previewQuality']
                ])
                Z([
                    [6],
                    [
                        [7],
                        [3, 'item']
                    ],
                    [3, 'renderHints']
                ])
                Z([
                    [7],
                    [3, 'itemScale']
                ])
                Z([
                    [2, '||'],
                    [
                        [6],
                        [
                            [7],
                            [3, 'item']
                        ],
                        [3, 'category']
                    ],
                    [
                        [7],
                        [3, 'currentCategory']
                    ]
                ])
                Z([
                    [6],
                    [
                        [7],
                        [3, 'item']
                    ],
                    [3, 'isImported']
                ])
                Z([3, 'item-imported-badge'])
                Z([3, '自'])
                Z(z[183])
                Z([3, 'onImportedItemSettings'])
                Z([3, 'item-settings-btn'])
                Z(z[44])
                Z([3, '···'])
                Z([3, 'item-footer'])
                Z([3, 'item-name'])
                Z([a, z[21][1]])
                Z([
                    [2, '?:'],
                    [
                        [6],
                        [
                            [7],
                            [3, 'item']
                        ],
                        [3, 'isFavorite']
                    ],
                    [1, '取消收藏'],
                    [1, '收藏部件']
                ])
                Z([3, 'onToggleItemFavorite'])
                Z([a, [3, 'item-fav-btn '],
                    [
                        [2, '?:'],
                        [
                            [6],
                            [
                                [7],
                                [3, 'item']
                            ],
                            [3, 'isFavorite']
                        ],
                        [1, 'active'],
                        [1, '']
                    ]
                ])
                Z(z[44])
                Z(z[6])
                Z([
                    [2, '?:'],
                    [
                        [6],
                        [
                            [7],
                            [3, 'item']
                        ],
                        [3, 'isFavorite']
                    ],
                    [1, 'bookmark-checked-filled'],
                    [1, 'bookmark-add']
                ])
                Z([3, '28rpx'])
                Z([
                    [2, '&&'],
                    [
                        [7],
                        [3, 'showFavorites']
                    ],
                    [
                        [7],
                        [3, 'isDraggingFavorite']
                    ]
                ])
                Z([a, [3, 'fav-end-zone '],
                    [
                        [2, '?:'],
                        [
                            [2, '&&'],
                            [
                                [2, '==='],
                                [
                                    [7],
                                    [3, 'dragDropMode']
                                ],
                                [1, 'insert']
                            ],
                            [
                                [2, '==='],
                                [
                                    [7],
                                    [3, 'dragInsertIndex']
                                ],
                                [
                                    [7],
                                    [3, 'favoriteTotalCount']
                                ]
                            ]
                        ],
                        [1, 'active'],
                        [1, '']
                    ]
                ])
                Z([3, 'fav-end-zone'])
                Z([3, '放到最后'])
                Z([
                    [7],
                    [3, 'loading']
                ])
                Z([3, 'loading-state'])
                Z([3, '获取数据中...'])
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
                Z(z[65])
                Z([a, [
                    [2, '?:'],
                    [
                        [7],
                        [3, 'showFavorites']
                    ],
                    [1, '还没有收藏或自定义素材'],
                    [1, '没有找到素材']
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
                            [2, '>'],
                            [
                                [7],
                                [3, 'totalPages']
                            ],
                            [1, 0]
                        ]
                    ],
                    [
                        [2, '>'],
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
                    ], z[162][3],
                    [
                        [2, '?:'],
                        [
                            [2, '==='],
                            [
                                [7],
                                [3, 'dragPageHint']
                            ],
                            [1, 'prev']
                        ],
                        [1, 'is-edge-hint'],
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
                Z([a, z[219][1],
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
                    ], z[162][3],
                    [
                        [2, '?:'],
                        [
                            [2, '==='],
                            [
                                [7],
                                [3, 'dragPageHint']
                            ],
                            [1, 'next']
                        ],
                        [1, 'is-edge-hint'],
                        [1, '']
                    ]
                ])
                Z([a, [1, '\x3e']])
                Z(z[214])
                Z([3, 'lastPage'])
                Z(z[216])
                Z([a, [1, '\x3e\x3e']])
                Z([
                    [2, '&&'],
                    [
                        [7],
                        [3, 'isDraggingFavorite']
                    ],
                    [
                        [7],
                        [3, 'dragGhostItem']
                    ]
                ])
                Z([3, 'fav-drag-ghost'])
                Z([a, [3, 'left:'],
                    [
                        [7],
                        [3, 'dragGhostX']
                    ],
                    [3, 'px;top:'],
                    [
                        [7],
                        [3, 'dragGhostY']
                    ],
                    [3, 'px;']
                ])
                Z([3, 'fav-drag-ghost-card'])
                Z([
                    [2, '||'],
                    [
                        [6],
                        [
                            [7],
                            [3, 'dragGhostItem']
                        ],
                        [3, 'animateImagePath']
                    ],
                    [1, '']
                ])
                Z([
                    [2, '&&'],
                    [
                        [6],
                        [
                            [7],
                            [3, 'dragGhostItem']
                        ],
                        [3, 'animate']
                    ],
                    [
                        [6],
                        [
                            [6],
                            [
                                [7],
                                [3, 'dragGhostItem']
                            ],
                            [3, 'animate']
                        ],
                        [3, 'isAnimated']
                    ]
                ])
                Z(z[172])
                Z([
                    [2, '||'],
                    [
                        [6],
                        [
                            [7],
                            [3, 'dragGhostItem']
                        ],
                        [3, 'animateFrame']
                    ],
                    [1, 0]
                ])
                Z(z[174])
                Z([
                    [6],
                    [
                        [7],
                        [3, 'dragGhostItem']
                    ],
                    [3, 'hasProp']
                ])
                Z([
                    [2, '||'],
                    [
                        [6],
                        [
                            [7],
                            [3, 'dragGhostItem']
                        ],
                        [3, 'imagePath']
                    ],
                    [1, '']
                ])
                Z(z[177])
                Z([
                    [6],
                    [
                        [7],
                        [3, 'dragGhostItem']
                    ],
                    [3, 'fileName']
                ])
                Z(z[179])
                Z([
                    [6],
                    [
                        [7],
                        [3, 'dragGhostItem']
                    ],
                    [3, 'renderHints']
                ])
                Z(z[181])
                Z([
                    [2, '||'],
                    [
                        [6],
                        [
                            [7],
                            [3, 'dragGhostItem']
                        ],
                        [3, 'category']
                    ],
                    [
                        [7],
                        [3, 'currentCategory']
                    ]
                ])
                Z([3, 'fav-drag-ghost-name'])
                Z([a, [
                    [7],
                    [3, 'dragGhostName']
                ]])
            })(__WXML_GLOBAL__.ops_cached.$gwx_3);
            return __WXML_GLOBAL__.ops_cached.$gwx_3
        }
        __WXML_GLOBAL__.ops_set.$gwx = z;
        __WXML_GLOBAL__.ops_init.$gwx = true;
        var nv_require = function() {
            var nnm = {
                "p_./miniprogram_npm/tdesign-miniprogram/common/utils.wxs": np_0,
            };
            var nom = {};
            return function(n) {
                if (n[0] === 'p' && n[1] === '_' && f_[n.slice(2)]) return f_[n.slice(2)];
                return function() {
                    if (!nnm[n]) return undefined;
                    try {
                        if (!nom[n]) nom[n] = nnm[n]();
                        return nom[n];
                    } catch (e) {
                        e.message = e.message.replace(/nv_/g, '');
                        var tmp = e.stack.substring(0, e.stack.lastIndexOf(n));
                        e.stack = tmp.substring(0, tmp.lastIndexOf('\n'));
                        e.stack = e.stack.replace(/\snv_/g, ' ');
                        e.stack = $gstack(e.stack);
                        e.stack += '\n    at ' + n.substring(2);
                        console.error(e);
                    }
                }
            }
        }()
        f_['./miniprogram_npm/tdesign-miniprogram/common/utils.wxs'] = nv_require("p_./miniprogram_npm/tdesign-miniprogram/common/utils.wxs");

        function np_0() {
            var nv_module = {
                nv_exports: {}
            };

            function nv_addUnit(nv_value) {
                var nv_REGEXP = nv_getRegExp('^-?\x5cd+(.\x5cd+)?$');
                if (nv_value == null) {
                    return (undefined)
                };
                return (nv_REGEXP.nv_test('' + nv_value) ? nv_value + 'px' : nv_value)
            };

            function nv_isString(nv_string) {
                return (nv_string && nv_string.nv_constructor === 'String')
            };

            function nv_isArray(nv_array) {
                return (nv_array && nv_array.nv_constructor === 'Array')
            };

            function nv_isObject(nv_obj) {
                return (nv_obj && nv_obj.nv_constructor === 'Object')
            };

            function nv_isBoolean(nv_value) {
                return (typeof nv_value === 'boolean')
            };

            function nv_isNoEmptyObj(nv_obj) {
                return (nv_isObject(nv_obj) && nv_JSON.nv_stringify(nv_obj) !== '{}')
            };

            function nv_includes(nv_arr, nv_value) {
                if (!nv_arr || !nv_isArray(nv_arr)) return (false);;
                var nv_i = 0;
                var nv_len = nv_arr.nv_length;
                for (; nv_i < nv_len; nv_i++) {
                    if (nv_arr[((nt_0 = (nv_i), null == nt_0 ? undefined : 'number' === typeof nt_0 ? nt_0 : "nv_" + nt_0))] === nv_value) return (true);
                };
                return (false)
            };

            function nv_cls(nv_base, nv_arr) {
                var nv_res = [nv_base];
                var nv_i = 0;
                for (var nv_size = nv_arr.nv_length; nv_i < nv_size; nv_i++) {
                    var nv_item = nv_arr[((nt_1 = (nv_i), null == nt_1 ? undefined : 'number' === typeof nt_1 ? nt_1 : "nv_" + nt_1))];
                    if (nv_item && nv_item.nv_constructor === 'Array') {
                        var nv_key = nv_arr[((nt_2 = (nv_i), null == nt_2 ? undefined : 'number' === typeof nt_2 ? nt_2 : "nv_" + nt_2))][(0)];
                        var nv_value = nv_arr[((nt_3 = (nv_i), null == nt_3 ? undefined : 'number' === typeof nt_3 ? nt_3 : "nv_" + nt_3))][(1)];
                        if (nv_value) {
                            nv_res.nv_push(nv_base + '--' + nv_key)
                        }
                    } else if (typeof nv_item === 'string' || typeof nv_item === 'number') {
                        if (nv_item) {
                            nv_res.nv_push(nv_base + '--' + nv_item)
                        }
                    }
                };
                return (nv_res.nv_join(' '))
            };

            function nv_getBadgeAriaLabel(nv_options) {
                var nv_maxCount = nv_options.nv_maxCount || 99;
                if (nv_options.nv_dot) {
                    return ('有新的消息')
                };
                if (nv_options.nv_count === '...') {
                    return ('有很多消息')
                };
                if (nv_isNaN(nv_options.nv_count)) {
                    return (nv_options.nv_count)
                };
                var nv_str1 = '有' + nv_maxCount + '+条消息';
                var nv_str2 = '有' + nv_options.nv_count + '条消息';
                return (Number)(nv_options.nv_count) > nv_maxCount ? nv_str1 : nv_str2
            };

            function nv_endsWith(nv_str, nv_endStr) {
                return (nv_str.nv_slice(-nv_endStr.nv_length) === nv_endStr ? nv_str : nv_str + nv_endStr)
            };

            function nv_keys(nv_obj) {
                return (nv_JSON.nv_stringify(nv_obj).nv_replace(nv_getRegExp('{|}|\x22', 'g'), '').nv_split(',').nv_map((function(nv_item) {
                    return (nv_item.nv_split(':')[(0)])
                })))
            };

            function nv_kebabCase(nv_str) {
                return (nv_str.nv_replace(nv_getRegExp('[A-Z]', 'g'), (function(nv_ele) {
                    return ('-' + nv_ele)
                })).nv_toLowerCase())
            };

            function nv__style(nv_styles) {
                if (nv_isArray(nv_styles)) {
                    return (nv_styles.nv_filter((function(nv_item) {
                        return (nv_item != null && nv_item !== '')
                    })).nv_map((function(nv_item) {
                        return (nv_isArray(nv_item) ? nv__style(nv_item) : nv_endsWith(nv_item, ';'))
                    })).nv_join(' '))
                };
                if (nv_isObject(nv_styles)) {
                    return (nv_keys(nv_styles).nv_filter((function(nv_key) {
                        return (nv_styles[((nt_5 = (nv_key), null == nt_5 ? undefined : 'number' === typeof nt_5 ? nt_5 : "nv_" + nt_5))] != null && nv_styles[((nt_6 = (nv_key), null == nt_6 ? undefined : 'number' === typeof nt_6 ? nt_6 : "nv_" + nt_6))] !== '')
                    })).nv_map((function(nv_key) {
                        return ([nv_kebabCase(nv_key), [nv_styles[((nt_7 = (nv_key), null == nt_7 ? undefined : 'number' === typeof nt_7 ? nt_7 : "nv_" + nt_7))]]].nv_join(':'))
                    })).nv_join(';'))
                };
                return (nv_styles)
            };

            function nv_isValidIconName(nv_str) {
                return (nv_getRegExp('^[A-Za-z0-9\x5c-\x5c_]+$').nv_test(nv_str))
            };
            nv_module.nv_exports = ({
                nv_addUnit: nv_addUnit,
                nv_isString: nv_isString,
                nv_isArray: nv_isArray,
                nv_isObject: nv_isObject,
                nv_isBoolean: nv_isBoolean,
                nv_isNoEmptyObj: nv_isNoEmptyObj,
                nv_includes: nv_includes,
                nv_cls: nv_cls,
                nv_getBadgeAriaLabel: nv_getBadgeAriaLabel,
                nv__style: nv__style,
                nv_isValidIconName: nv_isValidIconName,
            });
            return nv_module.nv_exports;
        }

        f_['./miniprogram_npm/tdesign-miniprogram/icon/icon.wxml'] = {};
        f_['./miniprogram_npm/tdesign-miniprogram/icon/icon.wxml']['_'] = f_['./miniprogram_npm/tdesign-miniprogram/common/utils.wxs'] || nv_require("p_./miniprogram_npm/tdesign-miniprogram/common/utils.wxs");
        f_['./miniprogram_npm/tdesign-miniprogram/icon/icon.wxml']['_']();

        var x = ['./custom-tab-bar/index.wxml', './pages/index/index.skeleton.wxml', './pages/outfit/catalog-body.wxml'];
        d_[x[0]] = {}
        var m0 = function(e, s, r, gg) {
            var z = gz$gwx_1()
            var oB = _n('view')
            _rz(z, oB, 'class', 0, e, s, gg)
            var xC = _n('view')
            _rz(z, xC, 'class', 1, e, s, gg)
            var oD = _v()
            _(xC, oD)
            var fE = function(hG, cF, oH, gg) {
                var oJ = _mz(z, 'view', ['ariaLabel', 4, 'ariaRole', 1, 'bindtap', 2, 'class', 3, 'data-index', 4, 'hoverClass', 5], [], hG, cF, gg)
                var lK = _n('view')
                _rz(z, lK, 'class', 10, hG, cF, gg)
                var aL = _v()
                _(lK, aL)
                if (_oz(z, 11, hG, cF, gg)) {
                    aL.wxVkey = 1
                    var tM = _mz(z, 't-icon', ['name', 12, 'size', 1], [], hG, cF, gg)
                    _(aL, tM)
                } else {
                    aL.wxVkey = 2
                    var eN = _mz(z, 'image', ['class', 14, 'mode', 1, 'src', 2], [], hG, cF, gg)
                    _(aL, eN)
                }
                aL.wxXCkey = 1
                aL.wxXCkey = 3
                _(oJ, lK)
                var bO = _n('text')
                _rz(z, bO, 'class', 17, hG, cF, gg)
                var oP = _oz(z, 18, hG, cF, gg)
                _(bO, oP)
                _(oJ, bO)
                var xQ = _n('view')
                _rz(z, xQ, 'class', 19, hG, cF, gg)
                _(oJ, xQ)
                _(oH, oJ)
                return oH
            }
            oD.wxXCkey = 4
            _2z(z, 2, fE, e, s, gg, oD, 'item', 'index', 'pagePath')
            _(oB, xC)
            _(r, oB)
            return r
        }
        e_[x[0]] = {
            f: m0,
            j: [],
            i: [],
            ti: [],
            ic: []
        }
        d_[x[1]] = {}
        d_[x[1]]["skeleton"] = function(e, s, r, gg) {
            var z = gz$gwx_2()
            var b = x[1] + ':skeleton'
            r.wxVkey = b
            gg.f = $gdc(f_["./pages/index/index.skeleton.wxml"], "", 1)
            if (p_[b]) {
                _wl(b, x[1]);
                return
            }
            p_[b] = true
            try {
                var oB = _n('view')
                _rz(z, oB, 'class', 1, e, s, gg)
                var xC = _n('view')
                _rz(z, xC, 'class', 2, e, s, gg)
                var oD = _n('view')
                _rz(z, oD, 'class', 3, e, s, gg)
                _(xC, oD)
                var fE = _mz(z, 'view', ['class', 4, 'style', 1], [], e, s, gg)
                var cF = _n('view')
                _rz(z, cF, 'class', 6, e, s, gg)
                var hG = _mz(z, 'image', ['class', 7, 'mode', 1], [], e, s, gg)
                _(cF, hG)
                var oH = _n('view')
                _rz(z, oH, 'class', 9, e, s, gg)
                var cI = _n('text')
                _rz(z, cI, 'class', 10, e, s, gg)
                var oJ = _oz(z, 11, e, s, gg)
                _(cI, oJ)
                _(oH, cI)
                var lK = _n('text')
                _rz(z, lK, 'class', 12, e, s, gg)
                var aL = _oz(z, 13, e, s, gg)
                _(lK, aL)
                _(oH, lK)
                _(cF, oH)
                _(fE, cF)
                var tM = _n('view')
                _rz(z, tM, 'class', 14, e, s, gg)
                var eN = _n('view')
                _rz(z, eN, 'class', 15, e, s, gg)
                _(tM, eN)
                var bO = _n('text')
                _rz(z, bO, 'class', 16, e, s, gg)
                var oP = _oz(z, 17, e, s, gg)
                _(bO, oP)
                _(tM, bO)
                _(fE, tM)
                _(xC, fE)
                var xQ = _mz(z, 'scroll-view', ['class', 18, 'enhanced', 1, 'scrollY', 2], [], e, s, gg)
                var oR = _mz(z, 'view', ['class', 21, 'style', 1], [], e, s, gg)
                var fS = _n('view')
                _rz(z, fS, 'class', 23, e, s, gg)
                var cT = _n('view')
                _rz(z, cT, 'class', 24, e, s, gg)
                var hU = _n('view')
                _rz(z, hU, 'class', 25, e, s, gg)
                var oV = _n('view')
                _rz(z, oV, 'class', 26, e, s, gg)
                _(hU, oV)
                var cW = _n('text')
                _rz(z, cW, 'class', 27, e, s, gg)
                var oX = _oz(z, 28, e, s, gg)
                _(cW, oX)
                _(hU, cW)
                _(cT, hU)
                var lY = _n('text')
                _rz(z, lY, 'class', 29, e, s, gg)
                var aZ = _oz(z, 30, e, s, gg)
                _(lY, aZ)
                _(cT, lY)
                var t1 = _n('text')
                _rz(z, t1, 'class', 31, e, s, gg)
                var e2 = _oz(z, 32, e, s, gg)
                _(t1, e2)
                _(cT, t1)
                var b3 = _mz(z, 'view', ['class', 33, 'hoverClass', 1], [], e, s, gg)
                var o4 = _mz(z, 'view', ['class', 35, 'style', 1], [], e, s, gg)
                var x5 = _n('label')
                _rz(z, x5, 'class', 37, e, s, gg)
                _(o4, x5)
                _(b3, o4)
                var o6 = _n('text')
                _rz(z, o6, 'class', 38, e, s, gg)
                var f7 = _oz(z, 39, e, s, gg)
                _(o6, f7)
                _(b3, o6)
                var c8 = _mz(z, 'view', ['class', 40, 'style', 1], [], e, s, gg)
                var h9 = _n('label')
                _rz(z, h9, 'class', 42, e, s, gg)
                _(c8, h9)
                _(b3, c8)
                _(cT, b3)
                _(fS, cT)
                var o0 = _n('view')
                _rz(z, o0, 'class', 43, e, s, gg)
                var cAB = _n('view')
                _rz(z, cAB, 'class', 44, e, s, gg)
                _(o0, cAB)
                var oBB = _n('view')
                _rz(z, oBB, 'class', 45, e, s, gg)
                _(o0, oBB)
                var lCB = _n('view')
                _rz(z, lCB, 'class', 46, e, s, gg)
                var aDB = _mz(z, 'image', ['class', 47, 'mode', 1], [], e, s, gg)
                _(lCB, aDB)
                _(o0, lCB)
                var tEB = _n('view')
                _rz(z, tEB, 'class', 49, e, s, gg)
                _(o0, tEB)
                var eFB = _n('view')
                _rz(z, eFB, 'class', 50, e, s, gg)
                _(o0, eFB)
                var bGB = _n('view')
                _rz(z, bGB, 'class', 51, e, s, gg)
                _(o0, bGB)
                _(fS, o0)
                _(oR, fS)
                var oHB = _n('view')
                _rz(z, oHB, 'class', 52, e, s, gg)
                var xIB = _n('view')
                _rz(z, xIB, 'class', 53, e, s, gg)
                var oJB = _mz(z, 'view', ['class', 54, 'style', 1], [], e, s, gg)
                var fKB = _n('label')
                _rz(z, fKB, 'class', 56, e, s, gg)
                _(oJB, fKB)
                _(xIB, oJB)
                var cLB = _n('text')
                _rz(z, cLB, 'class', 57, e, s, gg)
                var hMB = _oz(z, 58, e, s, gg)
                _(cLB, hMB)
                _(xIB, cLB)
                _(oHB, xIB)
                var oNB = _n('view')
                _rz(z, oNB, 'class', 59, e, s, gg)
                _(oHB, oNB)
                var cOB = _n('view')
                _rz(z, cOB, 'class', 60, e, s, gg)
                var oPB = _mz(z, 'view', ['class', 61, 'style', 1], [], e, s, gg)
                var lQB = _n('label')
                _rz(z, lQB, 'class', 63, e, s, gg)
                _(oPB, lQB)
                _(cOB, oPB)
                var aRB = _n('text')
                _rz(z, aRB, 'class', 64, e, s, gg)
                var tSB = _oz(z, 65, e, s, gg)
                _(aRB, tSB)
                _(cOB, aRB)
                _(oHB, cOB)
                var eTB = _n('view')
                _rz(z, eTB, 'class', 66, e, s, gg)
                _(oHB, eTB)
                var bUB = _n('view')
                _rz(z, bUB, 'class', 67, e, s, gg)
                var oVB = _mz(z, 'view', ['class', 68, 'style', 1], [], e, s, gg)
                var xWB = _n('label')
                _rz(z, xWB, 'class', 70, e, s, gg)
                _(oVB, xWB)
                _(bUB, oVB)
                var oXB = _n('text')
                _rz(z, oXB, 'class', 71, e, s, gg)
                var fYB = _oz(z, 72, e, s, gg)
                _(oXB, fYB)
                _(bUB, oXB)
                _(oHB, bUB)
                _(oR, oHB)
                var cZB = _n('view')
                _rz(z, cZB, 'class', 73, e, s, gg)
                var h1B = _n('view')
                var o2B = _n('text')
                _rz(z, o2B, 'class', 74, e, s, gg)
                var c3B = _oz(z, 75, e, s, gg)
                _(o2B, c3B)
                _(h1B, o2B)
                var o4B = _n('text')
                _rz(z, o4B, 'class', 76, e, s, gg)
                var l5B = _oz(z, 77, e, s, gg)
                _(o4B, l5B)
                _(h1B, o4B)
                _(cZB, h1B)
                var a6B = _n('text')
                _rz(z, a6B, 'class', 78, e, s, gg)
                var t7B = _oz(z, 79, e, s, gg)
                _(a6B, t7B)
                _(cZB, a6B)
                _(oR, cZB)
                var e8B = _n('view')
                _rz(z, e8B, 'class', 80, e, s, gg)
                var b9B = _mz(z, 'view', ['class', 81, 'hoverClass', 1], [], e, s, gg)
                var o0B = _n('view')
                _rz(z, o0B, 'class', 83, e, s, gg)
                var xAC = _mz(z, 'view', ['class', 84, 'style', 1], [], e, s, gg)
                var oBC = _n('label')
                _rz(z, oBC, 'class', 86, e, s, gg)
                _(xAC, oBC)
                _(o0B, xAC)
                _(b9B, o0B)
                var fCC = _n('view')
                _rz(z, fCC, 'class', 87, e, s, gg)
                var cDC = _n('text')
                _rz(z, cDC, 'class', 88, e, s, gg)
                var hEC = _oz(z, 89, e, s, gg)
                _(cDC, hEC)
                _(fCC, cDC)
                var oFC = _n('text')
                _rz(z, oFC, 'class', 90, e, s, gg)
                var cGC = _oz(z, 91, e, s, gg)
                _(oFC, cGC)
                _(fCC, oFC)
                _(b9B, fCC)
                var oHC = _n('view')
                _rz(z, oHC, 'class', 92, e, s, gg)
                var lIC = _mz(z, 'view', ['class', 93, 'style', 1], [], e, s, gg)
                var aJC = _n('label')
                _rz(z, aJC, 'class', 95, e, s, gg)
                _(lIC, aJC)
                _(oHC, lIC)
                _(b9B, oHC)
                _(e8B, b9B)
                var tKC = _mz(z, 'view', ['class', 96, 'hoverClass', 1], [], e, s, gg)
                var eLC = _n('view')
                _rz(z, eLC, 'class', 98, e, s, gg)
                var bMC = _mz(z, 'image', ['class', 99, 'mode', 1], [], e, s, gg)
                _(eLC, bMC)
                _(tKC, eLC)
                var oNC = _n('view')
                _rz(z, oNC, 'class', 101, e, s, gg)
                var xOC = _n('text')
                _rz(z, xOC, 'class', 102, e, s, gg)
                var oPC = _oz(z, 103, e, s, gg)
                _(xOC, oPC)
                _(oNC, xOC)
                var fQC = _n('text')
                _rz(z, fQC, 'class', 104, e, s, gg)
                var cRC = _oz(z, 105, e, s, gg)
                _(fQC, cRC)
                _(oNC, fQC)
                _(tKC, oNC)
                var hSC = _n('view')
                _rz(z, hSC, 'class', 106, e, s, gg)
                var oTC = _mz(z, 'view', ['class', 107, 'style', 1], [], e, s, gg)
                var cUC = _n('label')
                _rz(z, cUC, 'class', 109, e, s, gg)
                _(oTC, cUC)
                _(hSC, oTC)
                _(tKC, hSC)
                _(e8B, tKC)
                var oVC = _mz(z, 'view', ['class', 110, 'hoverClass', 1], [], e, s, gg)
                var lWC = _n('view')
                _rz(z, lWC, 'class', 112, e, s, gg)
                var aXC = _mz(z, 'view', ['class', 113, 'style', 1], [], e, s, gg)
                var tYC = _n('label')
                _rz(z, tYC, 'class', 115, e, s, gg)
                _(aXC, tYC)
                _(lWC, aXC)
                _(oVC, lWC)
                var eZC = _n('view')
                _rz(z, eZC, 'class', 116, e, s, gg)
                var b1C = _n('text')
                _rz(z, b1C, 'class', 117, e, s, gg)
                var o2C = _oz(z, 118, e, s, gg)
                _(b1C, o2C)
                _(eZC, b1C)
                var x3C = _n('text')
                _rz(z, x3C, 'class', 119, e, s, gg)
                var o4C = _oz(z, 120, e, s, gg)
                _(x3C, o4C)
                _(eZC, x3C)
                _(oVC, eZC)
                var f5C = _n('view')
                _rz(z, f5C, 'class', 121, e, s, gg)
                var c6C = _mz(z, 'view', ['class', 122, 'style', 1], [], e, s, gg)
                var h7C = _n('label')
                _rz(z, h7C, 'class', 124, e, s, gg)
                _(c6C, h7C)
                _(f5C, c6C)
                _(oVC, f5C)
                _(e8B, oVC)
                _(oR, e8B)
                var o8C = _n('view')
                _rz(z, o8C, 'class', 125, e, s, gg)
                var c9C = _n('view')
                _rz(z, c9C, 'class', 126, e, s, gg)
                var o0C = _mz(z, 'view', ['class', 127, 'style', 1], [], e, s, gg)
                var lAD = _n('label')
                _rz(z, lAD, 'class', 129, e, s, gg)
                _(o0C, lAD)
                _(c9C, o0C)
                _(o8C, c9C)
                var aBD = _n('view')
                _rz(z, aBD, 'class', 130, e, s, gg)
                var tCD = _n('text')
                _rz(z, tCD, 'class', 131, e, s, gg)
                var eDD = _oz(z, 132, e, s, gg)
                _(tCD, eDD)
                _(aBD, tCD)
                var bED = _n('text')
                _rz(z, bED, 'class', 133, e, s, gg)
                var oFD = _oz(z, 134, e, s, gg)
                _(bED, oFD)
                _(aBD, bED)
                _(o8C, aBD)
                _(oR, o8C)
                _(xQ, oR)
                _(xC, xQ)
                _(oB, xC)
                _(r, oB)
            } catch (err) {
                p_[b] = false
                throw err
            }
            p_[b] = false
            return r
        }
        var m1 = function(e, s, r, gg) {
            var z = gz$gwx_2()
            return r
        }
        e_[x[1]] = {
            f: m1,
            j: [],
            i: [],
            ti: [],
            ic: []
        }
        d_[x[2]] = {}
        var m2 = function(e, s, r, gg) {
            var z = gz$gwx_3()
            var cT = _n('view')
            _rz(z, cT, 'class', 0, e, s, gg)
            var oV = _mz(z, 'scroll-view', ['enableFlex', -1, 'scrollX', -1, 'class', 1], [], e, s, gg)
            var cW = _v()
            _(oV, cW)
            if (_oz(z, 2, e, s, gg)) {
                cW.wxVkey = 1
                var oX = _mz(z, 'view', ['bindtap', 3, 'class', 1, 'data-id', 2], [], e, s, gg)
                var lY = _mz(z, 't-icon', ['color', 6, 'name', 1, 'size', 2], [], e, s, gg)
                _(oX, lY)
                var aZ = _n('text')
                _rz(z, aZ, 'class', 9, e, s, gg)
                var t1 = _oz(z, 10, e, s, gg)
                _(aZ, t1)
                _(oX, aZ)
                _(cW, oX)
            }
            var e2 = _v()
            _(oV, e2)
            var b3 = function(x5, o4, o6, gg) {
                var c8 = _mz(z, 'view', ['bindtap', 13, 'class', 1, 'data-id', 2], [], x5, o4, gg)
                var h9 = _mz(z, 'image', ['class', 16, 'mode', 1, 'referrerPolicy', 2, 'src', 3], [], x5, o4, gg)
                _(c8, h9)
                var o0 = _n('text')
                _rz(z, o0, 'class', 20, x5, o4, gg)
                var cAB = _oz(z, 21, x5, o4, gg)
                _(o0, cAB)
                _(c8, o0)
                _(o6, c8)
                return o6
            }
            e2.wxXCkey = 2
            _2z(z, 11, b3, e, s, gg, e2, 'item', 'index', 'id')
            cW.wxXCkey = 1
            cW.wxXCkey = 3
            _(cT, oV)
            var hU = _v()
            _(cT, hU)
            if (_oz(z, 22, e, s, gg)) {
                hU.wxVkey = 1
                var oBB = _n('view')
                _rz(z, oBB, 'class', 23, e, s, gg)
                var aDB = _n('view')
                _rz(z, aDB, 'class', 24, e, s, gg)
                var tEB = _n('text')
                _rz(z, tEB, 'class', 25, e, s, gg)
                var eFB = _oz(z, 26, e, s, gg)
                _(tEB, eFB)
                _(aDB, tEB)
                var bGB = _n('view')
                _rz(z, bGB, 'class', 27, e, s, gg)
                var xIB = _mz(z, 'view', ['bindtap', 28, 'class', 1], [], e, s, gg)
                var oJB = _oz(z, 30, e, s, gg)
                _(xIB, oJB)
                _(bGB, xIB)
                var oHB = _v()
                _(bGB, oHB)
                if (_oz(z, 31, e, s, gg)) {
                    oHB.wxVkey = 1
                    var fKB = _mz(z, 'view', ['bindtap', 32, 'class', 1], [], e, s, gg)
                    var cLB = _oz(z, 34, e, s, gg)
                    _(fKB, cLB)
                    _(oHB, fKB)
                }
                oHB.wxXCkey = 1
                _(aDB, bGB)
                _(oBB, aDB)
                var hMB = _mz(z, 'scroll-view', ['scrollX', -1, 'class', 35], [], e, s, gg)
                var oNB = _mz(z, 'view', ['bindtap', 36, 'class', 1, 'data-folder', 2], [], e, s, gg)
                var cOB = _oz(z, 39, e, s, gg)
                _(oNB, cOB)
                _(hMB, oNB)
                var oPB = _v()
                _(hMB, oPB)
                var lQB = function(tSB, aRB, eTB, gg) {
                    var oVB = _mz(z, 'view', ['bindtap', 42, 'class', 1, 'data-folder', 2], [], tSB, aRB, gg)
                    var xWB = _oz(z, 45, tSB, aRB, gg)
                    _(oVB, xWB)
                    _(eTB, oVB)
                    return eTB
                }
                oPB.wxXCkey = 2
                _2z(z, 40, lQB, e, s, gg, oPB, 'item', 'index', '*this')
                _(oBB, hMB)
                var lCB = _v()
                _(oBB, lCB)
                if (_oz(z, 46, e, s, gg)) {
                    lCB.wxVkey = 1
                    var oXB = _n('view')
                    _rz(z, oXB, 'class', 47, e, s, gg)
                    var fYB = _mz(z, 'pixel-input', ['bind:input', 48, 'placeholder', 1, 'value', 2], [], e, s, gg)
                    _(oXB, fYB)
                    var cZB = _mz(z, 'pixel-button', ['bind:tap', 51, 'size', 1, 'text', 2, 'variant', 3], [], e, s, gg)
                    _(oXB, cZB)
                    _(lCB, oXB)
                }
                var h1B = _n('view')
                _rz(z, h1B, 'class', 55, e, s, gg)
                var o2B = _mz(z, 'pixel-input', ['bind:input', 56, 'placeholder', 1, 'value', 2], [], e, s, gg)
                _(h1B, o2B)
                var c3B = _mz(z, 'pixel-button', ['bind:tap', 59, 'size', 1, 'text', 2, 'variant', 3], [], e, s, gg)
                _(h1B, c3B)
                _(oBB, h1B)
                var o4B = _mz(z, 'scroll-view', ['scrollY', -1, 'class', 63], [], e, s, gg)
                var l5B = _v()
                _(o4B, l5B)
                if (_oz(z, 64, e, s, gg)) {
                    l5B.wxVkey = 1
                    var a6B = _n('view')
                    _rz(z, a6B, 'class', 65, e, s, gg)
                    var t7B = _oz(z, 66, e, s, gg)
                    _(a6B, t7B)
                    _(l5B, a6B)
                }
                var e8B = _v()
                _(o4B, e8B)
                var b9B = function(xAC, o0B, oBC, gg) {
                    var cDC = _n('view')
                    _rz(z, cDC, 'class', 69, xAC, o0B, gg)
                    var hEC = _mz(z, 'view', ['bindtap', 70, 'class', 1, 'data-id', 2], [], xAC, o0B, gg)
                    var oFC = _n('view')
                    _rz(z, oFC, 'class', 73, xAC, o0B, gg)
                    var cGC = _oz(z, 74, xAC, o0B, gg)
                    _(oFC, cGC)
                    _(hEC, oFC)
                    var oHC = _n('view')
                    _rz(z, oHC, 'class', 75, xAC, o0B, gg)
                    var lIC = _oz(z, 76, xAC, o0B, gg)
                    _(oHC, lIC)
                    _(hEC, oHC)
                    _(cDC, hEC)
                    var aJC = _mz(z, 'view', ['catchtap', 77, 'class', 1, 'data-id', 2], [], xAC, o0B, gg)
                    var tKC = _oz(z, 80, xAC, o0B, gg)
                    _(aJC, tKC)
                    _(cDC, aJC)
                    _(oBC, cDC)
                    return oBC
                }
                e8B.wxXCkey = 2
                _2z(z, 67, b9B, e, s, gg, e8B, 'item', 'index', 'id')
                l5B.wxXCkey = 1
                _(oBB, o4B)
                lCB.wxXCkey = 1
                lCB.wxXCkey = 3
                _(hU, oBB)
            } else {
                hU.wxVkey = 2
                var eLC = _n('view')
                _rz(z, eLC, 'class', 81, e, s, gg)
                var oPC = _n('view')
                _rz(z, oPC, 'class', 82, e, s, gg)
                var fQC = _mz(z, 'view', ['ariaLabel', 83, 'bindtap', 1, 'class', 2], [], e, s, gg)
                var cRC = _mz(z, 't-icon', ['color', 86, 'name', 1, 'size', 2], [], e, s, gg)
                _(fQC, cRC)
                _(oPC, fQC)
                var hSC = _mz(z, 'view', ['ariaLabel', 89, 'bindtap', 1, 'class', 2], [], e, s, gg)
                var oTC = _mz(z, 't-icon', ['color', 92, 'name', 1, 'size', 2], [], e, s, gg)
                _(hSC, oTC)
                _(oPC, hSC)
                var cUC = _n('view')
                _rz(z, cUC, 'class', 95, e, s, gg)
                var oVC = _mz(z, 'view', ['bindtap', 96, 'class', 1], [], e, s, gg)
                var lWC = _n('text')
                var aXC = _oz(z, 98, e, s, gg)
                _(lWC, aXC)
                _(oVC, lWC)
                _(cUC, oVC)
                var tYC = _n('view')
                _rz(z, tYC, 'class', 99, e, s, gg)
                _(cUC, tYC)
                var eZC = _n('view')
                _rz(z, eZC, 'class', 100, e, s, gg)
                var b1C = _mz(z, 'pixel-input', ['bind:input', 101, 'confirmType', 1, 'customClass', 2, 'customStyle', 3, 'placeholder', 4, 'value', 5], [], e, s, gg)
                _(eZC, b1C)
                _(cUC, eZC)
                var o2C = _mz(z, 'view', ['bindtap', 107, 'class', 1], [], e, s, gg)
                var x3C = _oz(z, 109, e, s, gg)
                _(o2C, x3C)
                _(cUC, o2C)
                _(oPC, cUC)
                _(eLC, oPC)
                var o4C = _mz(z, 'view', ['bindtap', 110, 'class', 1], [], e, s, gg)
                var f5C = _mz(z, 'view', ['catchtap', 112, 'class', 1], [], e, s, gg)
                var c6C = _n('view')
                _rz(z, c6C, 'class', 114, e, s, gg)
                var h7C = _n('text')
                var o8C = _oz(z, 115, e, s, gg)
                _(h7C, o8C)
                _(c6C, h7C)
                var c9C = _mz(z, 'view', ['bindtap', 116, 'class', 1], [], e, s, gg)
                var o0C = _oz(z, 118, e, s, gg)
                _(c9C, o0C)
                _(c6C, c9C)
                _(f5C, c6C)
                var lAD = _n('view')
                _rz(z, lAD, 'class', 119, e, s, gg)
                var aBD = _n('view')
                _rz(z, aBD, 'class', 120, e, s, gg)
                var tCD = _oz(z, 121, e, s, gg)
                _(aBD, tCD)
                _(lAD, aBD)
                var eDD = _n('view')
                _rz(z, eDD, 'class', 122, e, s, gg)
                var bED = _mz(z, 'view', ['bindtap', 123, 'class', 1, 'data-val', 2], [], e, s, gg)
                var oFD = _oz(z, 126, e, s, gg)
                _(bED, oFD)
                _(eDD, bED)
                var xGD = _mz(z, 'view', ['bindtap', 127, 'class', 1, 'data-val', 2], [], e, s, gg)
                var oHD = _oz(z, 130, e, s, gg)
                _(xGD, oHD)
                _(eDD, xGD)
                _(lAD, eDD)
                _(f5C, lAD)
                var fID = _n('view')
                _rz(z, fID, 'class', 131, e, s, gg)
                var cJD = _n('view')
                _rz(z, cJD, 'class', 132, e, s, gg)
                var hKD = _oz(z, 133, e, s, gg)
                _(cJD, hKD)
                _(fID, cJD)
                var oLD = _n('view')
                _rz(z, oLD, 'class', 134, e, s, gg)
                var cMD = _mz(z, 'view', ['bindtap', 135, 'class', 1, 'data-val', 2], [], e, s, gg)
                var oND = _oz(z, 138, e, s, gg)
                _(cMD, oND)
                _(oLD, cMD)
                var lOD = _mz(z, 'view', ['bindtap', 139, 'class', 1, 'data-val', 2], [], e, s, gg)
                var aPD = _oz(z, 142, e, s, gg)
                _(lOD, aPD)
                _(oLD, lOD)
                _(fID, oLD)
                _(f5C, fID)
                _(o4C, f5C)
                _(eLC, o4C)
                var bMC = _v()
                _(eLC, bMC)
                if (_oz(z, 143, e, s, gg)) {
                    bMC.wxVkey = 1
                    var tQD = _n('view')
                    _rz(z, tQD, 'class', 144, e, s, gg)
                    var eRD = _oz(z, 145, e, s, gg)
                    _(tQD, eRD)
                    _(bMC, tQD)
                }
                var bSD = _mz(z, 'scroll-view', ['bindtouchend', 146, 'bindtouchstart', 1, 'class', 2, 'id', 3, 'scrollTop', 4, 'scrollY', 5], [], e, s, gg)
                var fWD = _mz(z, 'view', ['class', 152, 'id', 1], [], e, s, gg)
                var cXD = _v()
                _(fWD, cXD)
                var hYD = function(c1D, oZD, o2D, gg) {
                    var a4D = _mz(z, 'view', ['bindlongpress', 156, 'bindtap', 1, 'bindtouchcancel', 2, 'bindtouchend', 3, 'bindtouchmove', 4, 'bindtouchstart', 5, 'class', 6, 'data-index', 7, 'data-item', 8], [], c1D, oZD, gg)
                    var t5D = _v()
                    _(a4D, t5D)
                    if (_oz(z, 165, c1D, oZD, gg)) {
                        t5D.wxVkey = 1
                        var b7D = _n('view')
                        _rz(z, b7D, 'class', 166, c1D, oZD, gg)
                        _(t5D, b7D)
                    }
                    var e6D = _v()
                    _(a4D, e6D)
                    if (_oz(z, 167, c1D, oZD, gg)) {
                        e6D.wxVkey = 1
                        var o8D = _n('view')
                        _rz(z, o8D, 'class', 168, c1D, oZD, gg)
                        _(e6D, o8D)
                    }
                    var x9D = _n('view')
                    _rz(z, x9D, 'class', 169, c1D, oZD, gg)
                    var cBE = _mz(z, 'item-thumb', ['animateImagePath', 170, 'animated', 1, 'class', 2, 'frameCount', 3, 'gender', 4, 'hasProp', 5, 'imagePath', 6, 'mode', 7, 'name', 8, 'quality', 9, 'renderHints', 10, 'scale', 11, 'type', 12], [], c1D, oZD, gg)
                    _(x9D, cBE)
                    var o0D = _v()
                    _(x9D, o0D)
                    if (_oz(z, 183, c1D, oZD, gg)) {
                        o0D.wxVkey = 1
                        var hCE = _n('view')
                        _rz(z, hCE, 'class', 184, c1D, oZD, gg)
                        var oDE = _oz(z, 185, c1D, oZD, gg)
                        _(hCE, oDE)
                        _(o0D, hCE)
                    }
                    var fAE = _v()
                    _(x9D, fAE)
                    if (_oz(z, 186, c1D, oZD, gg)) {
                        fAE.wxVkey = 1
                        var cEE = _mz(z, 'view', ['catchtap', 187, 'class', 1, 'data-item', 2], [], c1D, oZD, gg)
                        var oFE = _oz(z, 190, c1D, oZD, gg)
                        _(cEE, oFE)
                        _(fAE, cEE)
                    }
                    var lGE = _n('view')
                    _rz(z, lGE, 'class', 191, c1D, oZD, gg)
                    var aHE = _n('view')
                    _rz(z, aHE, 'class', 192, c1D, oZD, gg)
                    var tIE = _oz(z, 193, c1D, oZD, gg)
                    _(aHE, tIE)
                    _(lGE, aHE)
                    var eJE = _mz(z, 'view', ['ariaLabel', 194, 'catchtap', 1, 'class', 2, 'data-item', 3], [], c1D, oZD, gg)
                    var bKE = _mz(z, 't-icon', ['color', 198, 'name', 1, 'size', 2], [], c1D, oZD, gg)
                    _(eJE, bKE)
                    _(lGE, eJE)
                    _(x9D, lGE)
                    o0D.wxXCkey = 1
                    fAE.wxXCkey = 1
                    _(a4D, x9D)
                    t5D.wxXCkey = 1
                    e6D.wxXCkey = 1
                    _(o2D, a4D)
                    return o2D
                }
                cXD.wxXCkey = 4
                _2z(z, 154, hYD, e, s, gg, cXD, 'item', 'index', 'fileName')
                _(bSD, fWD)
                var oTD = _v()
                _(bSD, oTD)
                if (_oz(z, 201, e, s, gg)) {
                    oTD.wxVkey = 1
                    var oLE = _mz(z, 'view', ['class', 202, 'id', 1], [], e, s, gg)
                    var xME = _oz(z, 204, e, s, gg)
                    _(oLE, xME)
                    _(oTD, oLE)
                }
                var xUD = _v()
                _(bSD, xUD)
                if (_oz(z, 205, e, s, gg)) {
                    xUD.wxVkey = 1
                    var oNE = _n('view')
                    _rz(z, oNE, 'class', 206, e, s, gg)
                    var fOE = _n('text')
                    var cPE = _oz(z, 207, e, s, gg)
                    _(fOE, cPE)
                    _(oNE, fOE)
                    _(xUD, oNE)
                }
                var oVD = _v()
                _(bSD, oVD)
                if (_oz(z, 208, e, s, gg)) {
                    oVD.wxVkey = 1
                    var hQE = _n('view')
                    _rz(z, hQE, 'class', 209, e, s, gg)
                    var oRE = _oz(z, 210, e, s, gg)
                    _(hQE, oRE)
                    _(oVD, hQE)
                }
                var cSE = _n('view')
                _rz(z, cSE, 'style', 211, e, s, gg)
                _(bSD, cSE)
                oTD.wxXCkey = 1
                xUD.wxXCkey = 1
                oVD.wxXCkey = 1
                _(eLC, bSD)
                var oNC = _v()
                _(eLC, oNC)
                if (_oz(z, 212, e, s, gg)) {
                    oNC.wxVkey = 1
                    var oTE = _n('view')
                    _rz(z, oTE, 'class', 213, e, s, gg)
                    var lUE = _v()
                    _(oTE, lUE)
                    if (_oz(z, 214, e, s, gg)) {
                        lUE.wxVkey = 1
                        var tWE = _mz(z, 'view', ['bindtap', 215, 'class', 1], [], e, s, gg)
                        var eXE = _oz(z, 217, e, s, gg)
                        _(tWE, eXE)
                        _(lUE, tWE)
                    }
                    var bYE = _mz(z, 'view', ['bindtap', 218, 'class', 1], [], e, s, gg)
                    var oZE = _oz(z, 220, e, s, gg)
                    _(bYE, oZE)
                    _(oTE, bYE)
                    var x1E = _n('text')
                    _rz(z, x1E, 'class', 221, e, s, gg)
                    var o2E = _oz(z, 222, e, s, gg)
                    _(x1E, o2E)
                    _(oTE, x1E)
                    var f3E = _mz(z, 'view', ['bindtap', 223, 'class', 1], [], e, s, gg)
                    var c4E = _oz(z, 225, e, s, gg)
                    _(f3E, c4E)
                    _(oTE, f3E)
                    var aVE = _v()
                    _(oTE, aVE)
                    if (_oz(z, 226, e, s, gg)) {
                        aVE.wxVkey = 1
                        var h5E = _mz(z, 'view', ['bindtap', 227, 'class', 1], [], e, s, gg)
                        var o6E = _oz(z, 229, e, s, gg)
                        _(h5E, o6E)
                        _(aVE, h5E)
                    }
                    lUE.wxXCkey = 1
                    aVE.wxXCkey = 1
                    _(oNC, oTE)
                }
                var xOC = _v()
                _(eLC, xOC)
                if (_oz(z, 230, e, s, gg)) {
                    xOC.wxVkey = 1
                    var c7E = _mz(z, 'view', ['class', 231, 'style', 1], [], e, s, gg)
                    var o8E = _n('view')
                    _rz(z, o8E, 'class', 233, e, s, gg)
                    var l9E = _mz(z, 'item-thumb', ['animateImagePath', 234, 'animated', 1, 'class', 2, 'frameCount', 3, 'gender', 4, 'hasProp', 5, 'imagePath', 6, 'mode', 7, 'name', 8, 'quality', 9, 'renderHints', 10, 'scale', 11, 'type', 12], [], e, s, gg)
                    _(o8E, l9E)
                    _(c7E, o8E)
                    var a0E = _n('text')
                    _rz(z, a0E, 'class', 247, e, s, gg)
                    var tAF = _oz(z, 248, e, s, gg)
                    _(a0E, tAF)
                    _(c7E, a0E)
                    _(xOC, c7E)
                }
                bMC.wxXCkey = 1
                oNC.wxXCkey = 1
                xOC.wxXCkey = 1
                xOC.wxXCkey = 3
                _(hU, eLC)
            }
            hU.wxXCkey = 1
            hU.wxXCkey = 3
            hU.wxXCkey = 3
            _(r, cT)
            return r
        }
        e_[x[2]] = {
            f: m2,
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
                g = "$gwx";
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
if (__vd_version_info__.delayedGwx || true) $gwx();
if (__vd_version_info__.delayedGwx) __wxAppCode__['custom-tab-bar/index.wxml'] = [$gwx, './custom-tab-bar/index.wxml'];
else __wxAppCode__['custom-tab-bar/index.wxml'] = $gwx('./custom-tab-bar/index.wxml');
if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/index/index.skeleton.wxml'] = [$gwx, './pages/index/index.skeleton.wxml'];
else __wxAppCode__['pages/index/index.skeleton.wxml'] = $gwx('./pages/index/index.skeleton.wxml');
if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/outfit/catalog-body.wxml'] = [$gwx, './pages/outfit/catalog-body.wxml'];
else __wxAppCode__['pages/outfit/catalog-body.wxml'] = $gwx('./pages/outfit/catalog-body.wxml');;
var noCss = typeof __vd_version_info__ !== 'undefined' && __vd_version_info__.noCss === true;
if (!noCss) {
    var BASE_DEVICE_WIDTH = 750;
    var isIOS = navigator.userAgent.match("iPhone");
    var deviceWidth = window.screen.width || 375;
    var deviceDPR = window.devicePixelRatio || 2;
    var checkDeviceWidth = window.__checkDeviceWidth__ || function() {
        var newDeviceWidth = window.screen.width || 375
        var newDeviceDPR = window.devicePixelRatio || 2
        var newDeviceHeight = window.screen.height || 375
        if (window.screen.orientation && /^landscape/.test(window.screen.orientation.type || '')) newDeviceWidth = newDeviceHeight
        if (newDeviceWidth !== deviceWidth || newDeviceDPR !== deviceDPR) {
            deviceWidth = newDeviceWidth
            deviceDPR = newDeviceDPR
        }
    }
    checkDeviceWidth()
    var eps = 1e-4;
    var transformRPX = window.__transformRpx__ || function(number, newDeviceWidth) {
        if (number === 0) return 0;
        number = number / BASE_DEVICE_WIDTH * (newDeviceWidth || deviceWidth);
        number = Math.floor(number + eps);
        if (number === 0) {
            if (deviceDPR === 1 || !isIOS) {
                return 1;
            } else {
                return 0.5;
            }
        }
        return number;
    }
    window.__rpxRecalculatingFuncs__ = window.__rpxRecalculatingFuncs__ || [];
    var __COMMON_STYLESHEETS__ = __COMMON_STYLESHEETS__ || {}
    if (!__COMMON_STYLESHEETS__.hasOwnProperty('./pages/index/index.skeleton.wxss')) __COMMON_STYLESHEETS__['./pages/index/index.skeleton.wxss'] = [".", [1], "sk-transparent{color:transparent!important}\n.", [1], "sk-text-6-5217-70{background-image:linear-gradient(transparent 6.5217%,#eee 0,#eee 93.4783%,transparent 0)!important;background-size:100% ", [0, 34.5], ";position:relative!important}\n.", [1], "sk-text{background-clip:content-box!important;background-color:initial!important;background-origin:content-box!important;background-repeat:repeat-y!important;color:transparent!important}\n.", [1], "sk-text-0-0000-841{background-image:linear-gradient(transparent 0,#eee 0,#eee 100%,transparent 0)!important;background-size:100% ", [0, 16], ";position:relative!important}\n.", [1], "sk-text-14-2857-26,.", [1], "sk-text-14-2857-334{background-image:linear-gradient(transparent 14.2857%,#eee 0,#eee 85.7143%,transparent 0)!important;background-size:100% ", [0, 28], ";position:relative!important}\n.", [1], "sk-text-10-0000-706{background-image:linear-gradient(transparent 10%,#eee 0,#eee 90%,transparent 0)!important;background-size:100% ", [0, 52.5], ";position:relative!important}\n.", [1], "sk-text-17-7419-344{background-image:linear-gradient(transparent 17.7419%,#eee 0,#eee 82.2581%,transparent 0)!important;background-size:100% ", [0, 34.1], ";position:relative!important}\n.", [1], "sk-text-14-2857-933{background-size:100% ", [0, 33.6], "}\n.", [1], "sk-text-14-2857-485,.", [1], "sk-text-14-2857-933{background-image:linear-gradient(transparent 14.2857%,#eee 0,#eee 85.7143%,transparent 0)!important;position:relative!important}\n.", [1], "sk-text-14-2857-485{background-size:100% ", [0, 28], "}\n.", [1], "sk-text-14-2857-704,.", [1], "sk-text-14-2857-944{background-size:100% ", [0, 28], "}\n.", [1], "sk-text-14-2857-114,.", [1], "sk-text-14-2857-704,.", [1], "sk-text-14-2857-944{background-image:linear-gradient(transparent 14.2857%,#eee 0,#eee 85.7143%,transparent 0)!important;position:relative!important}\n.", [1], "sk-text-14-2857-114{background-size:100% ", [0, 25.2], "}\n.", [1], "sk-text-14-2857-804{background-size:100% ", [0, 47.6], "}\n.", [1], "sk-text-14-2857-563,.", [1], "sk-text-14-2857-804{background-image:linear-gradient(transparent 14.2857%,#eee 0,#eee 85.7143%,transparent 0)!important;position:relative!important}\n.", [1], "sk-text-14-2857-563{background-size:100% ", [0, 28], "}\n.", [1], "sk-text-14-2857-830{background-image:linear-gradient(transparent 14.2857%,#eee 0,#eee 85.7143%,transparent 0)!important;background-size:100% ", [0, 42], ";position:relative!important}\n.", [1], "sk-text-15-5172-53{background-image:linear-gradient(transparent 15.5172%,#eee 0,#eee 84.4828%,transparent 0)!important;background-size:100% ", [0, 31.9], ";position:relative!important}\n.", [1], "sk-text-14-2857-591{background-image:linear-gradient(transparent 14.2857%,#eee 0,#eee 85.7143%,transparent 0)!important;background-size:100% ", [0, 42], ";position:relative!important}\n.", [1], "sk-text-15-5172-157{background-image:linear-gradient(transparent 15.5172%,#eee 0,#eee 84.4828%,transparent 0)!important;background-size:100% ", [0, 31.9], ";position:relative!important}\n.", [1], "sk-text-14-2857-473{background-image:linear-gradient(transparent 14.2857%,#eee 0,#eee 85.7143%,transparent 0)!important;background-size:100% ", [0, 42], ";position:relative!important}\n.", [1], "sk-text-15-5172-117{background-image:linear-gradient(transparent 15.5172%,#eee 0,#eee 84.4828%,transparent 0)!important;background-size:100% ", [0, 31.9], ";position:relative!important}\n.", [1], "sk-text-14-2857-958{background-image:linear-gradient(transparent 14.2857%,#eee 0,#eee 85.7143%,transparent 0)!important;background-size:100% ", [0, 33.6], ";position:relative!important}\n.", [1], "sk-text-16-6667-312{background-image:linear-gradient(transparent 16.6667%,#eee 0,#eee 83.3333%,transparent 0)!important;background-size:100% ", [0, 30], ";position:relative!important}\n.", [1], "sk-image{background:#efefef!important}\n.", [1], "sk-pseudo::after,.", [1], "sk-pseudo::before{background:#efefef!important;background-image:none!important;border-color:transparent!important;color:transparent!important}\n.", [1], "sk-pseudo-rect::after,.", [1], "sk-pseudo-rect::before{border-radius:0!important}\n.", [1], "sk-pseudo-circle::after,.", [1], "sk-pseudo-circle::before{border-radius:50%!important}\n.", [1], "sk-container{background-color:initial;height:100%;left:0;overflow:hidden;position:absolute;top:0;width:100%}\n", ];
    if (!__COMMON_STYLESHEETS__.hasOwnProperty('./pages/interaction/interaction.wxss')) __COMMON_STYLESHEETS__['./pages/interaction/interaction.wxss'] = [
        [2, "./pages/outfit/outfit.wxss"], ".", [1], "furniture-page{--furniture-glow:hsla(30,53%,64%,.24)}\n.", [1], "furniture-stage-shell{min-height:170px}\n.", [1], "interaction-scene-canvas{height:100%;left:0;pointer-events:none;position:absolute;top:0;width:100%;z-index:1}\n.", [1], "interaction-scene-canvas.", [1], "quality-hd{image-rendering:-moz-crisp-edges;image-rendering:-webkit-optimize-contrast;image-rendering:pixelated;image-rendering:crisp-edges}\n.", [1], "interaction-scene-canvas.", [1], "quality-game{image-rendering:auto}\n.", [1], "furniture-stage-meta{-webkit-align-items:flex-end;align-items:flex-end;-webkit-backdrop-filter:blur(8px);backdrop-filter:blur(8px);background:var(--outfits-panel-strong);border:", [0, 1], " solid var(--outfits-border);border-radius:", [0, 16], ";box-shadow:0 ", [0, 6], " ", [0, 14], " rgba(68,39,26,.12);color:var(--outfits-text);display:-webkit-flex;display:flex;-webkit-flex-direction:column;flex-direction:column;max-width:46%;padding:", [0, 10], " ", [0, 14], ";position:absolute;right:", [0, 18], ";top:", [0, 18], ";z-index:12}\n.", [1], "furniture-stage-name{font-size:", [0, 24], ";font-weight:700;overflow:hidden;text-align:right;text-overflow:ellipsis;white-space:nowrap;width:100%}\n.", [1], "preview-state-overlay{-webkit-align-items:center;align-items:center;background:var(--outfits-panel);color:var(--outfits-text);display:-webkit-flex;display:flex;-webkit-flex-direction:column;flex-direction:column;font-size:", [0, 22], ";gap:", [0, 12], ";inset:0;-webkit-justify-content:center;justify-content:center;position:absolute;z-index:9}\n.", [1], "catalog-loader,.", [1], "preview-spinner{-webkit-animation:furniture-spin .8s linear infinite;animation:furniture-spin .8s linear infinite;border:", [0, 4], " solid hsla(30,53%,64%,.24);border-radius:50%;border-top:", [0, 4], " solid var(--outfits-accent);height:", [0, 34], ";width:", [0, 34], "}\n@-webkit-keyframes furniture-spin{to{-webkit-transform:rotate(1turn);transform:rotate(1turn)}\n}@keyframes furniture-spin{to{-webkit-transform:rotate(1turn);transform:rotate(1turn)}\n}.", [1], "preview-tap-hint{background:var(--outfits-panel-strong);border:", [0, 1], " solid var(--outfits-border);border-radius:", [0, 999], ";bottom:", [0, 82], ";box-shadow:0 ", [0, 6], " ", [0, 14], " rgba(68,39,26,.12);color:var(--outfits-text);font-size:", [0, 20], ";left:50%;padding:", [0, 8], " ", [0, 16], ";position:absolute;-webkit-transform:translateX(-50%);transform:translateX(-50%);white-space:nowrap;z-index:11}\n.", [1], "preview-selector-scroll{bottom:", [0, 12], ";left:", [0, 14], ";position:absolute;right:", [0, 14], ";white-space:nowrap;width:auto;z-index:13}\n.", [1], "preview-selector-row{-webkit-align-items:center;align-items:center;box-sizing:border-box;display:-webkit-inline-flex;display:inline-flex;gap:", [0, 8], ";-webkit-justify-content:center;justify-content:center;min-width:100%;padding:", [0, 6], " ", [0, 8], "}\n.", [1], "preview-selector-chip{background:var(--outfits-panel-strong);border:", [0, 1], " solid var(--outfits-border);border-radius:", [0, 999], ";box-shadow:0 ", [0, 4], " ", [0, 10], " rgba(68,39,26,.1);color:var(--outfits-text);-webkit-flex-shrink:0;flex-shrink:0;font-size:", [0, 19], ";padding:", [0, 8], " ", [0, 14], "}\n.", [1], "preview-selector-chip.", [1], "active{background:var(--outfits-accent);border-color:transparent;color:var(--outfits-accent-text);font-weight:700}\n.", [1], "preview-direction-stepper{gap:", [0, 8], "}\n.", [1], "preview-direction-btn,.", [1], "preview-direction-stepper{-webkit-align-items:center;align-items:center;display:-webkit-flex;display:flex}\n.", [1], "preview-direction-btn{background:var(--outfits-accent);border:", [0, 1], " solid transparent;border-radius:", [0, 999], ";color:var(--outfits-accent-text);-webkit-flex:0 0 ", [0, 52], ";flex:0 0 ", [0, 52], ";height:", [0, 44], ";-webkit-justify-content:center;justify-content:center;width:", [0, 52], "}\n.", [1], "selector-divider{background:hsla(30,53%,64%,.3);-webkit-flex-shrink:0;flex-shrink:0;height:", [0, 28], ";width:", [0, 1], "}\n.", [1], "furniture-quick-strip{padding-left:", [0, 12], ";padding-right:", [0, 12], "}\n.", [1], "furniture-quick-strip .", [1], "quick-row{gap:", [0, 8], "}\n.", [1], "furniture-quick-strip .", [1], "quick-actions{gap:", [0, 8], ";min-width:0}\n.", [1], "furniture-quick-strip .", [1], "quick-chip{font-size:", [0, 22], ";height:", [0, 54], ";max-width:", [0, 210], ";min-height:", [0, 54], ";min-width:0;overflow:hidden;padding:0 ", [0, 16], ";text-overflow:ellipsis;white-space:nowrap}\n.", [1], "furniture-quick-strip .", [1], "quick-chip.", [1], "compact{max-width:none;padding:0 ", [0, 14], "}\n.", [1], "quick-chip.", [1], "is-playing{box-shadow:0 0 0 ", [0, 4], " var(--furniture-glow)}\n.", [1], "category-icon-image{-webkit-flex:0 0 ", [0, 48], ";flex:0 0 ", [0, 48], ";height:", [0, 48], ";image-rendering:pixelated;width:", [0, 48], "}\n.", [1], "category-symbol{color:currentColor;font-size:", [0, 36], ";font-weight:700;height:", [0, 48], ";line-height:", [0, 48], "}\n.", [1], "catalog-count{-webkit-align-items:center;align-items:center;background:hsla(30,53%,64%,.22);border-radius:", [0, 999], ";box-sizing:border-box;color:var(--outfits-text);display:-webkit-flex;display:flex;font-size:", [0, 20], ";font-weight:700;height:", [0, 60], ";-webkit-justify-content:center;justify-content:center;min-width:", [0, 60], ";padding:0 ", [0, 10], "}\n.", [1], "search-clear{background:rgba(74,46,34,.1);border-radius:50%;color:var(--outfits-muted);-webkit-flex-shrink:0;flex-shrink:0;font-size:", [0, 26], ";height:", [0, 38], ";line-height:", [0, 36], ";text-align:center;width:", [0, 38], "}\n.", [1], "furniture-grid{-webkit-align-items:stretch;align-items:stretch}\n.", [1], "furniture-grid .", [1], "grid-item{aspect-ratio:auto;height:", [0, 162], ";width:100%}\n.", [1], "furniture-img-wrapper{-webkit-align-items:center;align-items:center;box-sizing:border-box;display:-webkit-flex;display:flex;-webkit-justify-content:center;justify-content:center;padding-bottom:", [0, 30], "}\n.", [1], "furniture-thumb-image{-webkit-flex:0 0 auto;flex:0 0 auto;height:", [0, 112], ";image-rendering:pixelated;width:", [0, 112], "}\n.", [1], "furniture-thumb-frame{background-repeat:no-repeat;-webkit-flex:0 0 auto;flex:0 0 auto;image-rendering:-moz-crisp-edges;image-rendering:-webkit-optimize-contrast;image-rendering:pixelated;image-rendering:crisp-edges;-webkit-transform-origin:center center;transform-origin:center center}\n.", [1], "furniture-item-footer{min-height:", [0, 38], ";padding:", [0, 12], " ", [0, 8], " ", [0, 6], "}\n.", [1], "furniture-item-footer .", [1], "item-name{color:var(--outfits-text)}\n.", [1], "item-info-dot{background:var(--outfits-btn);border-radius:50%;color:var(--outfits-btn-text);-webkit-flex:0 0 ", [0, 26], ";flex:0 0 ", [0, 26], ";font-size:", [0, 17], ";font-weight:700;height:", [0, 26], ";line-height:", [0, 26], ";text-align:center;width:", [0, 26], "}\n.", [1], "loading-state{-webkit-align-items:center;align-items:center;display:-webkit-flex;display:flex;-webkit-flex-direction:column;flex-direction:column;gap:", [0, 14], "}\n.", [1], "actor-sheet,.", [1], "furniture-detail-sheet{box-sizing:border-box;padding:0 ", [0, 22], " ", [0, 30], "}\n.", [1], "detail-heading{background:var(--outfits-panel-strong);border:", [0, 1], " solid var(--outfits-border);border-radius:", [0, 22], ";padding:", [0, 22], "}\n.", [1], "detail-name{color:var(--outfits-text);font-size:", [0, 34], ";font-weight:800}\n.", [1], "detail-description{color:var(--outfits-text);font-size:", [0, 25], ";line-height:1.65;margin-top:", [0, 18], "}\n.", [1], "detail-grid{border:", [0, 1], " solid var(--outfits-border);border-radius:", [0, 20], ";margin-top:", [0, 18], ";overflow:hidden}\n.", [1], "detail-row{-webkit-align-items:center;align-items:center;background:var(--outfits-panel-strong);border-bottom:", [0, 1], " solid var(--outfits-border);display:-webkit-flex;display:flex;font-size:", [0, 23], ";gap:", [0, 20], ";-webkit-justify-content:space-between;justify-content:space-between;min-height:", [0, 68], ";padding:0 ", [0, 20], "}\n.", [1], "detail-row:last-child{border-bottom:none}\n.", [1], "detail-label{color:var(--outfits-muted)}\n.", [1], "detail-value{color:var(--outfits-text);text-align:right}\n.", [1], "actor-slot{-webkit-align-items:center;align-items:center;background:var(--outfits-panel-strong);border:", [0, 1], " solid var(--outfits-border);border-radius:", [0, 20], ";box-sizing:border-box;color:var(--outfits-text);display:-webkit-flex;display:flex;gap:", [0, 18], ";margin-bottom:", [0, 14], ";min-height:", [0, 94], ";padding:", [0, 16], " ", [0, 20], "}\n.", [1], "actor-slot.", [1], "active{border-color:var(--outfits-accent);box-shadow:0 0 0 ", [0, 2], " hsla(30,53%,64%,.24)}\n.", [1], "actor-slot-main{display:-webkit-flex;display:flex;-webkit-flex:1;flex:1;-webkit-flex-direction:column;flex-direction:column;min-width:0}\n.", [1], "actor-slot-name{font-size:", [0, 26], ";font-weight:700;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}\n.", [1], "actor-slot-sub{color:var(--outfits-muted);font-size:", [0, 20], ";margin-top:", [0, 5], "}\n.", [1], "actor-slot-check{color:var(--outfits-accent);font-size:", [0, 30], ";font-weight:800;text-align:center;width:", [0, 38], "}\n.", [1], "refresh-button{-webkit-align-items:center;align-items:center;background:var(--outfits-accent);border-radius:", [0, 18], ";color:var(--outfits-accent-text);display:-webkit-flex;display:flex;font-size:", [0, 25], ";font-weight:700;-webkit-justify-content:center;justify-content:center;min-height:", [0, 76], "}\n",
    ];
    if (!__COMMON_STYLESHEETS__.hasOwnProperty('./pages/outfit/outfit.wxss')) __COMMON_STYLESHEETS__['./pages/outfit/outfit.wxss'] = ["body{background:var(--outfits-bg,#f3e4d2);height:100%}\n.", [1], "outfit-page{background-color:var(--outfits-bg,#1a0f0a);background-image:linear-gradient(hsla(30,53%,64%,.06) 1px,transparent 0),linear-gradient(90deg,hsla(30,53%,64%,.06) 1px,transparent 0);background-size:", [0, 40], " ", [0, 40], ";color:var(--outfits-text,#faedcd)}\n.", [1], "outfit-page,.", [1], "outfit-workspace{box-sizing:border-box;overflow:hidden;width:100%}\n.", [1], "outfit-workspace{display:-webkit-flex;display:flex;-webkit-flex-direction:column;flex-direction:column;padding:0}\n.", [1], "preview-stage-shell{background-color:var(--outfits-stage,#140c09);background-image:linear-gradient(hsla(30,53%,64%,.05) 1px,transparent 0),linear-gradient(90deg,hsla(30,53%,64%,.05) 1px,transparent 0),radial-gradient(circle at top,hsla(0,0%,100%,.08),transparent 46%);background-size:", [0, 32], " ", [0, 32], ",", [0, 32], " ", [0, 32], ",auto;border:", [0, 1], " solid hsla(30,53%,64%,.22);border-radius:", [0, 24], ";box-shadow:0 ", [0, 18], " ", [0, 34], " rgba(0,0,0,.28);box-sizing:border-box;-webkit-flex:0 0 auto;flex:0 0 auto;margin-bottom:", [0, 12], ";margin-left:", [0, 16], ";margin-right:", [0, 16], ";overflow:hidden;position:relative;width:100%;width:auto}\n.", [1], "bottom-chrome{-webkit-flex:0 0 auto;flex:0 0 auto;-webkit-flex-direction:column;flex-direction:column;gap:", [0, 12], ";overflow:hidden}\n.", [1], "bottom-chrome,.", [1], "catalog-dock{box-sizing:border-box;display:-webkit-flex;display:flex;width:100%}\n.", [1], "catalog-dock{-webkit-align-items:center;align-items:center;background:linear-gradient(180deg,#3a2418,#2a1810);border:", [0, 1], " solid hsla(30,53%,64%,.28);border-bottom:none;border-radius:", [0, 24], " ", [0, 24], " 0 0;-webkit-flex:1 1 auto;flex:1 1 auto;-webkit-flex-direction:column;flex-direction:column;-webkit-justify-content:center;justify-content:center;min-height:0;padding:", [0, 18], " ", [0, 20], " ", [0, 20], "}\n.", [1], "catalog-dock-handle{background:rgba(74,46,34,.2);border-radius:", [0, 999], ";height:", [0, 8], ";margin-bottom:", [0, 16], ";width:", [0, 72], "}\n.", [1], "catalog-dock-title{color:#faedcd;font-size:", [0, 30], ";font-weight:700}\n.", [1], "catalog-dock-sub{color:#d4a373;font-size:", [0, 22], ";margin-top:", [0, 8], "}\n.", [1], "catalog-dock-handle{background:hsla(30,53%,64%,.35)}\n@media (prefers-color-scheme:dark){.", [1], "catalog-dock{background:linear-gradient(180deg,rgba(56,33,25,.96),rgba(36,20,13,.94));border-color:hsla(30,53%,64%,.28)}\n}.", [1], "preview-stage{border-radius:", [0, 16], ";height:100%;overflow:hidden;position:relative;width:100%}\n.", [1], "stage-tools-inner{top:", [0, 16], ";z-index:20}\n.", [1], "actions-flyout-inner,.", [1], "stage-tools-inner{display:-webkit-flex;display:flex;gap:", [0, 12], ";left:", [0, 16], ";position:absolute}\n.", [1], "actions-flyout-inner{background:linear-gradient(180deg,rgba(101,67,49,.96),rgba(76,49,37,.96));border:", [0, 1], " solid rgba(26,15,10,.35);border-radius:", [0, 28], ";-webkit-flex-direction:column;flex-direction:column;padding:", [0, 12], ";top:", [0, 92], ";z-index:21}\n.", [1], "preview-scaler{height:152px;left:0;pointer-events:none;top:0;-webkit-transform:translateZ(0);transform:translateZ(0);-webkit-transform-origin:0 0;transform-origin:0 0;width:144px}\n.", [1], "preview-layer,.", [1], "preview-scaler{image-rendering:-moz-crisp-edges;image-rendering:-webkit-optimize-contrast;image-rendering:pixelated;image-rendering:crisp-edges;position:absolute}\n.", [1], "preview-layer{background-repeat:no-repeat}\n.", [1], "preview-stage.", [1], "quality-hd .", [1], "preview-layer,.", [1], "preview-stage.", [1], "quality-hd .", [1], "preview-scaler{image-rendering:-moz-crisp-edges;image-rendering:-webkit-optimize-contrast;image-rendering:pixelated;image-rendering:crisp-edges}\n.", [1], "preview-stage.", [1], "quality-game .", [1], "preview-layer,.", [1], "preview-stage.", [1], "quality-game .", [1], "preview-scaler{image-rendering:auto}\n.", [1], "outfit-canvas{display:block}\n.", [1], "outfit-canvas.", [1], "quality-hd{image-rendering:-moz-crisp-edges;image-rendering:-webkit-optimize-contrast;image-rendering:pixelated;image-rendering:crisp-edges}\n.", [1], "outfit-canvas.", [1], "quality-game{image-rendering:auto}\n.", [1], "outfit-canvas.", [1], "is-hidden{height:1px;left:0;opacity:0;pointer-events:none;position:absolute;top:0;width:1px}\n.", [1], "outfit-canvas.", [1], "canvas-preview{opacity:1;z-index:1}\n.", [1], "outfit-canvas.", [1], "canvas-preview,.", [1], "stage-snapshot{height:100%;left:0;pointer-events:none;position:absolute;top:0;width:100%}\n.", [1], "stage-snapshot{z-index:2}\n.", [1], "stage-snapshot.", [1], "quality-hd{image-rendering:-moz-crisp-edges;image-rendering:-webkit-optimize-contrast;image-rendering:pixelated;image-rendering:crisp-edges}\n.", [1], "stage-snapshot.", [1], "quality-game{image-rendering:auto}\n.", [1], "stage-tools{z-index:1200}\n.", [1], "actions-flyout,.", [1], "stage-tools{display:-webkit-flex;display:flex;gap:", [0, 12], ";pointer-events:auto;position:fixed;right:", [0, 20], "}\n.", [1], "actions-flyout{background:linear-gradient(180deg,rgba(101,67,49,.96),rgba(76,49,37,.96));border:", [0, 1], " solid rgba(26,15,10,.35);border-radius:", [0, 28], ";box-shadow:0 ", [0, 16], " ", [0, 28], " rgba(0,0,0,.18);-webkit-flex-direction:column;flex-direction:column;padding:", [0, 12], ";z-index:1201}\n.", [1], "tool-btn{-webkit-align-items:center;align-items:center;background:var(--outfits-btn);border:", [0, 1], " solid rgba(26,15,10,.28);border-radius:50%;box-shadow:0 ", [0, 8], " ", [0, 16], " rgba(50,28,19,.16);color:var(--outfits-btn-text);display:-webkit-flex;display:flex;height:", [0, 64], ";-webkit-justify-content:center;justify-content:center;width:", [0, 64], "}\n.", [1], "tool-btn-accent{background:var(--outfits-accent);color:var(--outfits-accent-text)}\n.", [1], "quick-strip{background:var(--outfits-panel,rgba(56,33,25,.92));border:", [0, 1], " solid var(--outfits-border,hsla(30,53%,64%,.28));border-radius:var(--outfits-radius-md);box-shadow:0 ", [0, 10], " ", [0, 20], " rgba(68,39,26,.06);-webkit-flex:0 0 auto;flex:0 0 auto;margin:", [0, 10], " ", [0, 16], " ", [0, 8], ";padding:", [0, 12], " ", [0, 16], ";z-index:5}\n.", [1], "catalog-panel-live{background:var(--outfits-panel);border:", [0, 1], " solid var(--outfits-border);border-bottom:none;border-radius:", [0, 24], " ", [0, 24], " 0 0;box-sizing:border-box;color:var(--outfits-text);-webkit-flex:0 0 auto;flex:0 0 auto;margin:0 ", [0, 16], ";overflow:hidden}\n.", [1], "catalog-panel-live,.", [1], "catalog-panel-live .", [1], "catalog-body{display:-webkit-flex;display:flex;-webkit-flex-direction:column;flex-direction:column}\n.", [1], "catalog-panel-live .", [1], "catalog-body{height:100%;min-height:0}\n.", [1], "catalog-panel-live .", [1], "panel-content{display:-webkit-flex;display:flex;-webkit-flex:1;flex:1;-webkit-flex-direction:column;flex-direction:column;min-height:0}\n.", [1], "catalog-panel-live .", [1], "item-grid-scroll{-webkit-flex:1;flex:1;height:0;min-height:0}\n.", [1], "quick-row{-webkit-align-items:center;align-items:center;gap:", [0, 16], ";-webkit-justify-content:space-between;justify-content:space-between}\n.", [1], "quick-row,.", [1], "seg{display:-webkit-flex;display:flex}\n.", [1], "seg{background:rgba(74,46,34,.08);padding:", [0, 4], "}\n.", [1], "seg,.", [1], "seg-item{border-radius:", [0, 999], "}\n.", [1], "seg-item{color:var(--outfits-muted);font-size:", [0, 24], ";min-width:", [0, 72], ";padding:", [0, 10], " ", [0, 18], ";text-align:center}\n.", [1], "seg-item.", [1], "active{background:var(--outfits-btn);color:var(--outfits-btn-text);font-weight:700}\n.", [1], "quick-actions{gap:", [0, 12], "}\n.", [1], "quick-actions,.", [1], "quick-chip{display:-webkit-flex;display:flex}\n.", [1], "quick-chip{-webkit-align-items:center;align-items:center;background:var(--outfits-btn);border:", [0, 1], " solid rgba(26,15,10,.2);border-radius:", [0, 999], ";color:var(--outfits-btn-text);font-size:", [0, 24], ";font-weight:600;-webkit-justify-content:center;justify-content:center;min-height:", [0, 56], ";padding:0 ", [0, 22], "}\n.", [1], "quick-chip-accent{background:var(--outfits-accent);color:var(--outfits-accent-text)}\n.", [1], "catalog-column{-webkit-flex:1;flex:1;min-height:0;min-width:0}\n.", [1], "catalog-body,.", [1], "catalog-panel{box-sizing:border-box;display:-webkit-flex;display:flex;-webkit-flex-direction:column;flex-direction:column;height:100%;min-height:0}\n.", [1], "outfits-pixel-sheet .", [1], "catalog-body,.", [1], "pixel-sheet__body .", [1], "catalog-body{height:100%;min-height:50vh}\n.", [1], "catalog-panel{padding:", [0, 16], "}\n.", [1], "category-bar{padding:", [0, 8], " ", [0, 8], " ", [0, 16], ";white-space:nowrap;width:100%}\n.", [1], "category-chip{-webkit-align-items:center;align-items:center;border:", [0, 1], " solid transparent;border-radius:", [0, 20], ";color:var(--outfits-muted);display:-webkit-inline-flex;display:inline-flex;-webkit-flex-direction:column;flex-direction:column;-webkit-justify-content:center;justify-content:center;margin-right:", [0, 12], ";padding:", [0, 10], " ", [0, 8], ";width:", [0, 96], "}\n.", [1], "category-chip.", [1], "active{background:hsla(30,53%,64%,.22);border-color:rgba(74,46,34,.18);color:var(--outfits-text)}\n.", [1], "category-icon{height:", [0, 48], ";width:", [0, 48], "}\n.", [1], "category-label{font-size:", [0, 20], ";margin-top:", [0, 6], "}\n.", [1], "panel-content{display:-webkit-flex;display:flex;-webkit-flex:1;flex:1;-webkit-flex-direction:column;flex-direction:column;min-height:0;position:relative}\n.", [1], "search-container{gap:", [0, 12], ";padding:0 ", [0, 8], " ", [0, 12], "}\n.", [1], "fav-toggle,.", [1], "search-container{-webkit-align-items:center;align-items:center;display:-webkit-flex;display:flex}\n.", [1], "fav-toggle{background:rgba(74,46,34,.08);border-radius:50%;color:#8f6a54;font-size:", [0, 30], ";height:", [0, 64], ";-webkit-justify-content:center;justify-content:center;width:", [0, 64], "}\n.", [1], "fav-toggle.", [1], "active{background:hsla(30,53%,64%,.28);color:#b56a25}\n.", [1], "search-box{-webkit-align-items:center;align-items:center;background:var(--outfits-panel-strong);border:", [0, 1], " solid var(--outfits-border);border-radius:", [0, 20], ";box-sizing:border-box;display:-webkit-flex;display:flex;-webkit-flex:1;flex:1;gap:", [0, 8], ";min-height:", [0, 72], ";min-width:0;padding:0 ", [0, 8], " 0 ", [0, 12], "}\n.", [1], "scope-switch{color:var(--outfits-muted);-webkit-flex-shrink:0;flex-shrink:0;font-size:", [0, 22], ";padding:0 ", [0, 4], "}\n.", [1], "scope-switch.", [1], "is-global{color:var(--outfits-text);font-weight:700}\n.", [1], "divider{background:var(--outfits-border);height:", [0, 28], ";width:", [0, 1], "}\n.", [1], "search-input-slot{-webkit-flex:1 1 0;flex:1 1 0;min-width:0;overflow:hidden}\n.", [1], "search-input-pixel{background:transparent!important;border:none!important;box-shadow:none!important;min-height:", [0, 64], "!important;min-width:0;padding:0!important;width:100%!important}\n.", [1], "filter-toggle{-webkit-align-items:center;align-items:center;color:var(--outfits-muted);display:-webkit-flex;display:flex;-webkit-flex:0 0 ", [0, 56], ";flex:0 0 ", [0, 56], ";font-size:", [0, 28], ";height:", [0, 64], ";-webkit-justify-content:center;justify-content:center;margin-left:auto;text-align:center;width:", [0, 56], "}\n.", [1], "filter-toggle.", [1], "active{color:var(--outfits-text)}\n.", [1], "filter-modal{background:rgba(20,12,9,.28);inset:0;opacity:0;pointer-events:none;position:absolute;transition:opacity .18s ease;z-index:30}\n.", [1], "filter-modal.", [1], "show{opacity:1;pointer-events:auto}\n.", [1], "filter-content{background:var(--outfits-panel-strong);border:", [0, 1], " solid var(--outfits-border);border-radius:", [0, 24], ";box-shadow:var(--outfits-shadow);margin:", [0, 88], " ", [0, 24], " 0;padding:", [0, 24], "}\n.", [1], "filter-header,.", [1], "flex-row-between,.", [1], "settings-header{-webkit-align-items:center;align-items:center;color:var(--outfits-text);display:-webkit-flex;display:flex;font-weight:700;-webkit-justify-content:space-between;justify-content:space-between;margin-bottom:", [0, 16], "}\n.", [1], "close-btn{background:rgba(74,46,34,.08);border-radius:50%;color:var(--outfits-muted);font-size:", [0, 32], ";height:", [0, 48], ";line-height:", [0, 44], ";text-align:center;width:", [0, 48], "}\n.", [1], "filter-section,.", [1], "setting-section{margin-bottom:", [0, 24], "}\n.", [1], "section-label,.", [1], "section-title{color:var(--outfits-muted);display:block;font-size:", [0, 24], ";margin-bottom:", [0, 12], "}\n.", [1], "download-grid,.", [1], "option-row{display:-webkit-flex;display:flex;-webkit-flex-wrap:wrap;flex-wrap:wrap;gap:", [0, 12], "}\n.", [1], "download-opt,.", [1], "option-btn{background:hsla(0,0%,100%,.28);border:", [0, 1], " solid var(--outfits-border);border-radius:", [0, 16], ";color:var(--outfits-text);-webkit-flex:1;flex:1;font-size:", [0, 24], ";min-width:40%;padding:", [0, 16], " ", [0, 12], ";text-align:center}\n.", [1], "download-opt.", [1], "active,.", [1], "option-btn.", [1], "active{background:hsla(30,53%,64%,.35);border-color:rgba(74,46,34,.28);font-weight:700}\n.", [1], "item-grid-scroll{-webkit-flex:1;flex:1;height:0;min-height:0}\n.", [1], "item-grid-scroll.", [1], "edge-prev{box-shadow:inset ", [0, 18], " 0 ", [0, 24], " rgba(181,106,37,.22),inset 0 ", [0, 18], " ", [0, 24], " rgba(181,106,37,.18)}\n.", [1], "item-grid-scroll.", [1], "edge-next{box-shadow:inset ", [0, -18], " 0 ", [0, 24], " rgba(181,106,37,.22),inset 0 ", [0, -18], " ", [0, 24], " rgba(181,106,37,.18)}\n.", [1], "item-grid{display:grid;gap:", [0, 16], ";grid-template-columns:repeat(4,minmax(0,1fr));padding:", [0, 8], " ", [0, 12], " ", [0, 20], "}\n.", [1], "grid-item{aspect-ratio:1;background:var(--outfits-panel-strong);border:", [0, 2], " solid transparent;border-radius:", [0, 18], ";display:-webkit-flex;display:flex;-webkit-flex-direction:column;flex-direction:column;overflow:hidden;position:relative}\n.", [1], "grid-item.", [1], "active{border-color:var(--outfits-accent);box-shadow:0 0 0 ", [0, 2], " hsla(30,53%,64%,.35)}\n.", [1], "img-wrapper{height:100%;overflow:hidden;position:relative;width:100%}\n.", [1], "thumb-comp{height:100%;right:0;top:0}\n.", [1], "item-footer,.", [1], "thumb-comp{bottom:0;left:0;position:absolute;width:100%}\n.", [1], "item-footer{-webkit-align-items:center;align-items:center;background:linear-gradient(180deg,transparent,rgba(26,15,10,.35));box-sizing:border-box;display:-webkit-flex;display:flex;gap:", [0, 4], ";padding:0 ", [0, 8], " ", [0, 8], ";z-index:2}\n.", [1], "item-name{color:var(--outfits-muted);-webkit-flex:1;flex:1;font-size:", [0, 18], ";min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}\n.", [1], "item-fav-btn{-webkit-align-items:center;align-items:center;border-radius:", [0, 8], ";color:#9b7a66;display:-webkit-flex;display:flex;-webkit-flex:0 0 ", [0, 36], ";flex:0 0 ", [0, 36], ";height:", [0, 36], ";-webkit-justify-content:center;justify-content:center;width:", [0, 36], "}\n.", [1], "item-fav-btn.", [1], "active{background:hsla(30,53%,64%,.24);color:#b56a25}\n.", [1], "pagination-controls{-webkit-align-items:center;align-items:center;display:-webkit-flex;display:flex;gap:", [0, 12], ";-webkit-justify-content:center;justify-content:center;padding:", [0, 12], " ", [0, 8], " ", [0, 4], "}\n.", [1], "mini-btn,.", [1], "page-btn{background:hsla(30,53%,64%,.28);border-radius:", [0, 14], ";color:var(--outfits-text);font-size:", [0, 24], ";height:", [0, 56], ";line-height:", [0, 56], ";min-width:", [0, 56], ";text-align:center}\n.", [1], "page-btn.", [1], "sm{min-width:", [0, 48], "}\n.", [1], "mini-btn.", [1], "disabled,.", [1], "page-btn.", [1], "disabled{opacity:.35}\n.", [1], "mini-pg-text,.", [1], "page-info{color:var(--outfits-muted);font-size:", [0, 22], "}\n.", [1], "empty-tip,.", [1], "loading-state{color:var(--outfits-muted);font-size:", [0, 24], ";padding:", [0, 48], " ", [0, 20], ";text-align:center}\n.", [1], "history-sheet,.", [1], "save-inline,.", [1], "worn-sheet{box-sizing:border-box;display:-webkit-flex;display:flex;-webkit-flex-direction:column;flex-direction:column;height:100%;min-height:0;padding:0 ", [0, 20], " ", [0, 12], "}\n.", [1], "save-header,.", [1], "save-new-folder,.", [1], "save-new-slot,.", [1], "worn-actions{-webkit-align-items:center;align-items:center;display:-webkit-flex;display:flex;gap:", [0, 12], ";-webkit-justify-content:space-between;justify-content:space-between;margin-bottom:", [0, 12], "}\n.", [1], "save-title{font-size:", [0, 28], ";font-weight:700}\n.", [1], "save-actions,.", [1], "text-btn{color:var(--outfits-muted);display:-webkit-flex;display:flex;font-size:", [0, 24], ";gap:", [0, 16], "}\n.", [1], "text-btn.", [1], "danger{color:#c03952}\n.", [1], "folder-row{margin-bottom:", [0, 12], ";white-space:nowrap;width:100%}\n.", [1], "folder-chip{-webkit-align-items:center;align-items:center;background:rgba(74,46,34,.08);border-radius:", [0, 999], ";color:var(--outfits-muted);display:-webkit-inline-flex;display:inline-flex;font-size:", [0, 22], ";margin-right:", [0, 10], ";padding:", [0, 10], " ", [0, 20], "}\n.", [1], "folder-chip.", [1], "active{background:hsla(30,53%,64%,.35);color:var(--outfits-text);font-weight:700}\n.", [1], "save-list-scroll,.", [1], "worn-scroll{-webkit-flex:1;flex:1;height:0;min-height:0}\n.", [1], "save-item,.", [1], "worn-item{-webkit-align-items:center;align-items:center;border-bottom:", [0, 1], " solid var(--outfits-border);display:-webkit-flex;display:flex;gap:", [0, 12], ";-webkit-justify-content:space-between;justify-content:space-between;padding:", [0, 18], " ", [0, 8], "}\n.", [1], "save-info,.", [1], "worn-meta{-webkit-flex:1;flex:1;min-width:0}\n.", [1], "save-time,.", [1], "worn-cat{color:var(--outfits-muted);display:block;font-size:", [0, 20], "}\n.", [1], "save-name,.", [1], "worn-name{color:var(--outfits-text);display:block;font-size:", [0, 26], ";font-weight:600;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}\n.", [1], "save-delete,.", [1], "unequip-btn{background:rgba(192,57,82,.1);border-radius:", [0, 12], ";color:#c03952;font-size:", [0, 24], ";padding:", [0, 8], " ", [0, 16], "}\n.", [1], "save-item-actions{-webkit-align-items:center;align-items:center;display:-webkit-flex;display:flex;gap:", [0, 8], "}\n.", [1], "save-share{background:hsla(30,53%,64%,.24);border-radius:", [0, 12], ";color:#7d4a2f;font-size:", [0, 24], ";padding:", [0, 8], " ", [0, 16], "}\n.", [1], "save-share.", [1], "is-disabled{opacity:.5}\n.", [1], "settings-sheet{color:var(--outfits-text);padding:", [0, 24], " ", [0, 28], " calc(", [0, 24], " + env(safe-area-inset-bottom))}\n.", [1], "settings-scroll-page{max-height:60vh}\n.", [1], "segmented-control{background:rgba(74,46,34,.08);border-radius:", [0, 16], ";display:-webkit-flex;display:flex;overflow:hidden}\n.", [1], "segment{color:var(--outfits-muted);-webkit-flex:1;flex:1;font-size:", [0, 24], ";padding:", [0, 18], " ", [0, 8], ";text-align:center}\n.", [1], "segment.", [1], "active{background:hsla(30,53%,64%,.4);color:var(--outfits-text);font-weight:700}\n.", [1], "color-options{display:-webkit-flex;display:flex;gap:", [0, 18], "}\n.", [1], "color-circle{border:", [0, 3], " solid rgba(74,46,34,.15);border-radius:50%;box-sizing:border-box;height:", [0, 56], ";width:", [0, 56], "}\n.", [1], "color-circle.", [1], "active{border-color:var(--outfits-accent);box-shadow:0 0 0 ", [0, 4], " hsla(30,53%,64%,.28)}\n.", [1], "color-circle.", [1], "trans{background:linear-gradient(45deg,#ccc 25%,transparent 0),linear-gradient(-45deg,#ccc 25%,transparent 0),linear-gradient(45deg,transparent 75%,#ccc 0),linear-gradient(-45deg,transparent 75%,#ccc 0);background-color:#fff;background-position:0 0,0 ", [0, 8], ",", [0, 8], " ", [0, -8], ",", [0, -8], " 0;background-size:", [0, 16], " ", [0, 16], "}\n.", [1], "color-circle.", [1], "white{background:#fff}\n.", [1], "color-circle.", [1], "black{background:#111}\n.", [1], "color-circle.", [1], "cream{background:#f9f4d1}\n.", [1], "text-hint{color:var(--outfits-muted);font-size:", [0, 22], "}\n.", [1], "tabs-header{display:-webkit-flex;display:flex;gap:", [0, 8], ";margin-bottom:", [0, 16], "}\n.", [1], "tab-item{background:rgba(74,46,34,.06);border-radius:", [0, 16], ";color:var(--outfits-muted);-webkit-flex:1;flex:1;font-size:", [0, 24], ";padding:", [0, 16], " ", [0, 8], ";text-align:center}\n.", [1], "tab-item.", [1], "active{background:hsla(30,53%,64%,.35);color:var(--outfits-text);font-weight:700}\n.", [1], "grid-4-col{display:grid;gap:", [0, 12], ";grid-template-columns:repeat(4,minmax(0,1fr))}\n.", [1], "grid-cell,.", [1], "grid-cell-text{-webkit-align-items:center;align-items:center;background:hsla(0,0%,100%,.22);border:", [0, 2], " solid transparent;border-radius:", [0, 16], ";color:var(--outfits-text);display:-webkit-flex;display:flex;font-size:", [0, 22], ";-webkit-justify-content:center;justify-content:center;min-height:", [0, 120], "}\n.", [1], "thumb-mini{-webkit-align-self:stretch;align-self:stretch;display:block;-webkit-flex:1;flex:1;height:", [0, 120], ";width:100%}\n.", [1], "grid-cell-text.", [1], "active,.", [1], "grid-cell.", [1], "active{background:hsla(30,53%,64%,.2);border-color:var(--outfits-accent)}\n.", [1], "pagination-mini{gap:", [0, 16], ";-webkit-justify-content:center;justify-content:center;margin-top:", [0, 16], "}\n.", [1], "checkbox-row,.", [1], "pagination-mini{-webkit-align-items:center;align-items:center;display:-webkit-flex;display:flex}\n.", [1], "checkbox-row{gap:", [0, 12], "}\n.", [1], "checkbox{-webkit-align-items:center;align-items:center;border:", [0, 2], " solid var(--outfits-border);border-radius:", [0, 8], ";display:-webkit-flex;display:flex;height:", [0, 36], ";-webkit-justify-content:center;justify-content:center;width:", [0, 36], "}\n.", [1], "checkbox.", [1], "checked{background:var(--outfits-accent);border-color:var(--outfits-accent);color:var(--outfits-accent-text)}\n.", [1], "action-row{margin-top:", [0, 24], "}\n.", [1], "workshop-dialog-layer{-webkit-align-items:center;align-items:center;bottom:0;box-sizing:border-box;display:-webkit-flex;display:flex;-webkit-justify-content:center;justify-content:center;left:0;padding:", [0, 32], ";position:fixed;right:0;top:0;z-index:12000}\n.", [1], "workshop-dialog-mask{background:rgba(20,12,9,.56);bottom:0;left:0;position:absolute;right:0;top:0}\n.", [1], "workshop-dialog{-webkit-animation:workshop-dialog-in .16s ease-out;animation:workshop-dialog-in .16s ease-out;background-color:var(--outfits-panel-strong);background-image:linear-gradient(rgba(74,46,34,.04) ", [0, 1], ",transparent 0),linear-gradient(90deg,rgba(74,46,34,.04) ", [0, 1], ",transparent 0);background-size:", [0, 24], " ", [0, 24], ";border:", [0, 2], " solid var(--outfits-border);border-radius:", [0, 36], ";box-shadow:0 ", [0, 24], " ", [0, 60], " rgba(26,15,10,.32),var(--outfits-inset);box-sizing:border-box;color:var(--outfits-text);max-width:", [0, 620], ";padding:", [0, 28], ";position:relative;width:100%;z-index:1}\n.", [1], "workshop-dialog-header{-webkit-align-items:center;align-items:center;display:-webkit-flex;display:flex;-webkit-justify-content:center;justify-content:center;margin-bottom:", [0, 22], ";min-height:", [0, 56], ";padding:0 ", [0, 64], ";position:relative}\n.", [1], "workshop-dialog-header-centered{padding:0}\n.", [1], "workshop-dialog-title{color:var(--outfits-text);font-size:", [0, 30], ";font-weight:800}\n.", [1], "workshop-dialog-close{background:rgba(74,46,34,.1);border-radius:", [0, 18], ";color:var(--outfits-muted);font-size:", [0, 34], ";height:", [0, 56], ";line-height:", [0, 52], ";position:absolute;right:0;text-align:center;top:0;width:", [0, 56], "}\n.", [1], "workshop-title-actions{display:-webkit-flex;display:flex;gap:", [0, 16], ";margin-top:", [0, 24], "}\n.", [1], "workshop-title-action{-webkit-flex:1;flex:1;min-width:0}\n.", [1], "workshop-dialog-success{-webkit-flex-direction:column;flex-direction:column;text-align:center}\n.", [1], "workshop-dialog-success,.", [1], "workshop-success-mark{-webkit-align-items:center;align-items:center;display:-webkit-flex;display:flex}\n.", [1], "workshop-success-mark{background:var(--outfits-accent);border:", [0, 2], " solid rgba(117,74,51,.26);border-radius:", [0, 20], ";box-shadow:inset 0 ", [0, -5], " 0 rgba(117,74,51,.18);color:var(--outfits-accent-text);font-size:", [0, 38], ";font-weight:900;height:", [0, 72], ";-webkit-justify-content:center;justify-content:center;margin:", [0, 4], " 0 ", [0, 18], ";width:", [0, 72], "}\n.", [1], "workshop-success-message{color:var(--outfits-muted);font-size:", [0, 25], ";line-height:1.65}\n.", [1], "workshop-dialog-success .", [1], "workshop-title-actions{width:100%}\n@-webkit-keyframes workshop-dialog-in{from{opacity:0;-webkit-transform:scale(.94);transform:scale(.94)}\nto{opacity:1;-webkit-transform:scale(1);transform:scale(1)}\n}@keyframes workshop-dialog-in{from{opacity:0;-webkit-transform:scale(.94);transform:scale(.94)}\nto{opacity:1;-webkit-transform:scale(1);transform:scale(1)}\n}@media (prefers-reduced-motion:reduce){.", [1], "workshop-dialog{-webkit-animation:none;animation:none}\n}.", [1], "download-action-btn{background:var(--outfits-accent);border-radius:", [0, 20], ";box-sizing:border-box;color:var(--outfits-accent-text);font-size:", [0, 28], ";font-weight:700;padding:", [0, 24], " ", [0, 16], ";text-align:center;width:100%}\n.", [1], "download-action-btn.", [1], "is-disabled{opacity:.55}\n.", [1], "custom-toast{-webkit-align-items:center;align-items:center;background:rgba(26,15,10,.88);border-radius:", [0, 999], ";bottom:18%;color:#faedcd;display:-webkit-flex;display:flex;font-size:", [0, 24], ";gap:", [0, 12], ";left:50%;opacity:0;padding:", [0, 16], " ", [0, 28], ";pointer-events:none;position:fixed;-webkit-transform:translateX(-50%) translateY(", [0, 20], ");transform:translateX(-50%) translateY(", [0, 20], ");transition:all .2s ease;z-index:2000}\n.", [1], "custom-toast.", [1], "show{opacity:1;-webkit-transform:translateX(-50%) translateY(0);transform:translateX(-50%) translateY(0)}\n.", [1], "toast-spinner{-webkit-animation:toast-spin .8s linear infinite;animation:toast-spin .8s linear infinite;border:", [0, 3], " solid hsla(43,82%,89%,.25);border-radius:50%;border-top-color:#faedcd;height:", [0, 24], ";width:", [0, 24], "}\n@-webkit-keyframes toast-spin{to{-webkit-transform:rotate(1turn);transform:rotate(1turn)}\n}@keyframes toast-spin{to{-webkit-transform:rotate(1turn);transform:rotate(1turn)}\n}.", [1], "outfit-workspace.", [1], "desktop-layout{-webkit-align-items:stretch;align-items:stretch;-webkit-flex-direction:row;flex-direction:row}\n.", [1], "desktop-layout .", [1], "preview-column{-webkit-flex:0 0 42%;flex:0 0 42%;max-width:520px}\n.", [1], "desktop-layout .", [1], "catalog-column{-webkit-flex:1;flex:1}\n.", [1], "desktop-layout .", [1], "preview-stage-shell,.", [1], "desktop-layout .", [1], "preview-stage-shell.", [1], "is-compact,.", [1], "desktop-layout .", [1], "preview-stage-shell.", [1], "is-expanded{-webkit-flex:1;flex:1;height:100%;max-height:none;min-height:0}\n.", [1], "desktop-layout .", [1], "item-grid{grid-template-columns:repeat(4,minmax(0,1fr))}\n@media (min-width:900px){.", [1], "desktop-layout .", [1], "item-grid{grid-template-columns:repeat(5,minmax(0,1fr))}\n}.", [1], "import-toggle{color:#7d4a2f}\n.", [1], "fav-hint{color:var(--outfits-muted);font-size:", [0, 20], ";padding:0 ", [0, 16], " ", [0, 8], "}\n.", [1], "grid-item.", [1], "is-dragging{border:none;box-shadow:none;height:2px;left:0;opacity:0;overflow:hidden;pointer-events:auto;position:absolute;top:0;width:2px}\n.", [1], "grid-item.", [1], "is-drag-over{border-color:var(--outfits-accent);box-shadow:0 0 0 ", [0, 4], " hsla(30,53%,64%,.45);-webkit-transform:scale(1.03);transform:scale(1.03)}\n.", [1], "grid-item.", [1], "is-insert-after,.", [1], "grid-item.", [1], "is-insert-before{border-color:transparent}\n.", [1], "fav-insert-line{background:var(--outfits-accent);border-radius:", [0, 8], ";bottom:", [0, 10], ";box-shadow:0 0 0 ", [0, 4], " hsla(30,53%,64%,.28);pointer-events:none;position:absolute;top:", [0, 10], ";width:", [0, 8], ";z-index:6}\n.", [1], "fav-insert-line.", [1], "is-before{left:", [0, 4], "}\n.", [1], "fav-insert-line.", [1], "is-after{right:", [0, 4], "}\n.", [1], "fav-end-zone{-webkit-align-items:center;align-items:center;border:", [0, 2], " dashed hsla(30,53%,64%,.35);border-radius:", [0, 16], ";color:var(--outfits-muted);display:-webkit-flex;display:flex;font-size:", [0, 22], ";height:", [0, 56], ";-webkit-justify-content:center;justify-content:center;margin:", [0, 4], " ", [0, 12], " ", [0, 12], "}\n.", [1], "fav-end-zone.", [1], "active{background:hsla(30,53%,64%,.16);border-color:var(--outfits-accent);color:var(--outfits-text)}\n.", [1], "page-btn.", [1], "is-edge-hint{background:hsla(30,53%,64%,.45);color:var(--outfits-text)}\n.", [1], "item-imported-badge{background:rgba(181,106,37,.92);color:#fff8e8;font-size:", [0, 16], ";left:", [0, 8], ";line-height:", [0, 28], ";min-width:", [0, 28], ";padding:0 ", [0, 6], ";top:", [0, 8], ";z-index:3}\n.", [1], "item-imported-badge,.", [1], "item-settings-btn{border-radius:", [0, 8], ";height:", [0, 28], ";position:absolute;text-align:center}\n.", [1], "item-settings-btn{background:rgba(26,15,10,.42);color:#faedcd;font-size:", [0, 18], ";line-height:", [0, 24], ";right:", [0, 6], ";top:", [0, 6], ";width:", [0, 36], ";z-index:4}\n.", [1], "fav-drag-ghost{-webkit-align-items:center;align-items:center;display:-webkit-flex;display:flex;-webkit-flex-direction:column;flex-direction:column;gap:", [0, 8], ";pointer-events:none;position:fixed;-webkit-transform:translate(-50%,-72%);transform:translate(-50%,-72%);width:", [0, 156], ";z-index:80}\n.", [1], "fav-drag-ghost-card{-webkit-animation:fav-drag-float .85s ease-in-out infinite;animation:fav-drag-float .85s ease-in-out infinite;background:var(--outfits-panel-strong);border:", [0, 2], " solid hsla(43,82%,89%,.55);border-radius:", [0, 20], ";box-shadow:0 ", [0, 18], " ", [0, 36], " rgba(0,0,0,.38);height:", [0, 156], ";overflow:hidden;position:relative;width:", [0, 156], "}\n.", [1], "fav-drag-ghost-card .", [1], "thumb-comp{bottom:0;height:100%;left:0;position:absolute;right:0;top:0;width:100%}\n.", [1], "fav-drag-ghost-name{background:rgba(26,15,10,.82);border-radius:", [0, 999], ";color:#faedcd;display:block;font-size:", [0, 20], ";max-width:", [0, 180], ";overflow:hidden;padding:", [0, 4], " ", [0, 10], ";text-overflow:ellipsis;white-space:nowrap}\n@-webkit-keyframes fav-drag-float{0%,100%{-webkit-transform:scale(1.08) rotate(-3deg) translateY(0);transform:scale(1.08) rotate(-3deg) translateY(0)}\n50%{-webkit-transform:scale(1.14) rotate(-1deg) translateY(", [0, -10], ");transform:scale(1.14) rotate(-1deg) translateY(", [0, -10], ")}\n}@keyframes fav-drag-float{0%,100%{-webkit-transform:scale(1.08) rotate(-3deg) translateY(0);transform:scale(1.08) rotate(-3deg) translateY(0)}\n50%{-webkit-transform:scale(1.14) rotate(-1deg) translateY(", [0, -10], ");transform:scale(1.14) rotate(-1deg) translateY(", [0, -10], ")}\n}.", [1], "import-cat-grid{display:-webkit-flex;display:flex;-webkit-flex-wrap:wrap;flex-wrap:wrap;gap:", [0, 12], "}\n.", [1], "import-cat-grid .", [1], "option-btn{-webkit-flex:1 1 20%;flex:1 1 20%;min-width:20%}\n.", [1], "import-upload-card{-webkit-align-items:center;align-items:center;background:hsla(0,0%,100%,.22);border:", [0, 1], " dashed rgba(74,46,34,.28);border-radius:", [0, 18], ";display:-webkit-flex;display:flex;-webkit-justify-content:center;justify-content:center;min-height:", [0, 180], ";overflow:hidden}\n.", [1], "import-preview{height:", [0, 180], ";width:100%}\n.", [1], "import-frame-row{-webkit-align-items:center;align-items:center;display:-webkit-flex;display:flex;gap:", [0, 16], ";margin-top:", [0, 16], "}\n.", [1], "import-frame-row .", [1], "pixel-input-wrap,.", [1], "import-frame-row wx-pixel-input{-webkit-flex:1;flex:1}\n.", [1], "import-tip{display:block;margin-bottom:", [0, 20], "}\n.", [1], "import-actions{gap:", [0, 16], "}\n.", [1], "segment.", [1], "is-disabled{opacity:.35}\n", ];
    var setCssToHead = function(file, _xcInvalid, info) {
        var Ca = {};
        var css_id;
        var info = info || {};
        var _C = __COMMON_STYLESHEETS__

        function makeup(file, opt) {
            var _n = typeof(file) === "string";
            if (_n && Ca.hasOwnProperty(file)) return "";
            if (_n) Ca[file] = 1;
            var ex = _n ? _C[file] : file;
            var res = "";
            for (var i = ex.length - 1; i >= 0; i--) {
                var content = ex[i];
                if (typeof(content) === "object") {
                    var op = content[0];
                    if (op == 0)
                        res = transformRPX(content[1], opt.deviceWidth) + (window.__convertRpxToVw__ ? "vw" : "px") + res;
                    else if (op == 1)
                        res = opt.suffix + res;
                    else if (op == 2)
                        res = makeup(content[1], opt) + res;
                } else
                    res = content + res
            }
            return res;
        }
        var styleSheetManager = window.__styleSheetManager2__
        var rewritor = function(suffix, opt, style) {
            opt = opt || {};
            suffix = suffix || "";
            opt.suffix = suffix;
            if (opt.allowIllegalSelector != undefined && _xcInvalid != undefined) {
                if (opt.allowIllegalSelector)
                    console.warn("For developer:" + _xcInvalid);
                else {
                    console.error(_xcInvalid);
                }
            }
            Ca = {};
            css = makeup(file, opt);
            if (styleSheetManager) {
                var key = (info.path || Math.random()) + ':' + suffix
                if (!style) {
                    styleSheetManager.addItem(key, info.path);
                    window.__rpxRecalculatingFuncs__.push(function(size) {
                        opt.deviceWidth = size.width;
                        rewritor(suffix, opt, true);
                    });
                }
                styleSheetManager.setCss(key, css);
                return;
            }
            if (!style) {
                var head = document.head || document.getElementsByTagName('head')[0];
                style = document.createElement('style');
                style.type = 'text/css';
                style.setAttribute("wxss:path", info.path);
                head.appendChild(style);
                window.__rpxRecalculatingFuncs__.push(function(size) {
                    opt.deviceWidth = size.width;
                    rewritor(suffix, opt, style);
                });
            }
            if (style.styleSheet) {
                style.styleSheet.cssText = css;
            } else {
                if (style.childNodes.length == 0)
                    style.appendChild(document.createTextNode(css));
                else
                    style.childNodes[0].nodeValue = css;
            }
        }
        return rewritor;
    }
    setCssToHead(["[is\x3d\x22custom-tab-bar/index\x22]{--tab-text:#b89074;--tab-active:#2d1b14;--tab-shell:rgba(36,21,15,.97);--tab-pill:#d4a373}\n", ])();
    setCssToHead([".", [1], "pixel-page,body{--outfits-bg:#f3e4d2;--outfits-bg-deep:#ead7bf;--outfits-grid:rgba(74,46,34,.08);--outfits-text:#2d1b14;--outfits-muted:#7a5842;--outfits-panel:hsla(43,82%,89%,.92);--outfits-panel-strong:hsla(32,67%,87%,.96);--outfits-shell:#1a0f0a;--outfits-shell-soft:#4a2e22;--outfits-btn:#d4a373;--outfits-btn-hover:#c7925f;--outfits-btn-text:#1a0f0a;--outfits-accent:#d4a373;--outfits-accent-text:#1a0f0a;--outfits-stage:#f7ead6;--outfits-stage-grid:rgba(74,46,34,.09);--outfits-scroll-track:#2d1b14;--outfits-scroll-thumb:#d4a373;--outfits-border:rgba(26,15,10,.18);--outfits-shadow:0 ", [0, 18], " ", [0, 34], " rgba(68,39,26,.12);--outfits-inset:inset 0 ", [0, 1], " 0 hsla(0,0%,100%,.32);--outfits-radius-sm:", [0, 16], ";--outfits-radius-md:", [0, 24], ";--outfits-radius-lg:", [0, 36], ";--outfits-radius-pill:", [0, 999], ";--app-header-height:", [0, 88], ";--app-safe-bottom:env(safe-area-inset-bottom)}\n@media (prefers-color-scheme:dark){.", [1], "pixel-page,body{--outfits-bg:#1a0f0a;--outfits-bg-deep:#24140d;--outfits-grid:hsla(30,53%,64%,.06);--outfits-text:#faedcd;--outfits-muted:#d4a373;--outfits-panel:rgba(45,27,20,.92);--outfits-panel-strong:rgba(56,33,25,.96);--outfits-shell:#120905;--outfits-shell-soft:#5c3828;--outfits-btn:#4a2e22;--outfits-btn-hover:#6b422f;--outfits-btn-text:#faedcd;--outfits-accent:#d4a373;--outfits-accent-text:#1a0f0a;--outfits-stage:#140c09;--outfits-stage-grid:hsla(30,53%,64%,.05);--outfits-scroll-track:#2d1b14;--outfits-scroll-thumb:#d4a373;--outfits-border:hsla(30,53%,64%,.24);--outfits-shadow:0 ", [0, 20], " ", [0, 40], " rgba(0,0,0,.28);--outfits-inset:inset 0 ", [0, 1], " 0 hsla(0,0%,100%,.05)}\n}@media (prefers-color-scheme:light){.", [1], "page,body{--td-brand-color-1:#f2f3ff;--td-brand-color-2:#d9e1ff;--td-brand-color-3:#b5c7ff;--td-brand-color-4:#8eabff;--td-brand-color-5:#618dff;--td-brand-color-6:#366ef4;--td-brand-color-7:#0052d9;--td-brand-color-8:#003cab;--td-brand-color-9:#002a7c;--td-brand-color-10:#001a57;--td-primary-color-1:var(--td-brand-color-1);--td-primary-color-2:var(--td-brand-color-2);--td-primary-color-3:var(--td-brand-color-3);--td-primary-color-4:var(--td-brand-color-4);--td-primary-color-5:var(--td-brand-color-5);--td-primary-color-6:var(--td-brand-color-6);--td-primary-color-7:var(--td-brand-color-7);--td-primary-color-8:var(--td-brand-color-8);--td-primary-color-9:var(--td-brand-color-9);--td-primary-color-10:var(--td-brand-color-10);--td-warning-color-1:#fff1e9;--td-warning-color-2:#ffd9c2;--td-warning-color-3:#ffb98c;--td-warning-color-4:#fa9550;--td-warning-color-5:#e37318;--td-warning-color-6:#be5a00;--td-warning-color-7:#954500;--td-warning-color-8:#713300;--td-warning-color-9:#532300;--td-warning-color-10:#3b1700;--td-error-color-1:#fff0ed;--td-error-color-2:#ffd8d2;--td-error-color-3:#ffb9b0;--td-error-color-4:#ff9285;--td-error-color-5:#f6685d;--td-error-color-6:#d54941;--td-error-color-7:#ad352f;--td-error-color-8:#881f1c;--td-error-color-9:#68070a;--td-error-color-10:#490002;--td-success-color-1:#e3f9e9;--td-success-color-2:#c6f3d7;--td-success-color-3:#92dab2;--td-success-color-4:#56c08d;--td-success-color-5:#2ba471;--td-success-color-6:#008858;--td-success-color-7:#006c45;--td-success-color-8:#005334;--td-success-color-9:#003b23;--td-success-color-10:#002515;--td-gray-color-1:#f3f3f3;--td-gray-color-2:#eee;--td-gray-color-3:#e7e7e7;--td-gray-color-4:#dcdcdc;--td-gray-color-5:#c5c5c5;--td-gray-color-6:#a6a6a6;--td-gray-color-7:#8b8b8b;--td-gray-color-8:#777;--td-gray-color-9:#5e5e5e;--td-gray-color-10:#4b4b4b;--td-gray-color-11:#383838;--td-gray-color-12:#2c2c2c;--td-gray-color-13:#242424;--td-gray-color-14:#181818;--td-font-white-1:#fff;--td-font-white-2:hsla(0,0%,100%,.55);--td-font-white-3:hsla(0,0%,100%,.35);--td-font-white-4:hsla(0,0%,100%,.22);--td-font-gray-1:rgba(0,0,0,.9);--td-font-gray-2:rgba(0,0,0,.6);--td-font-gray-3:rgba(0,0,0,.4);--td-font-gray-4:rgba(0,0,0,.26);--td-brand-color:var(--td-primary-color-7);--td-warning-color:var(--td-warning-color-5);--td-error-color:var(--td-error-color-6);--td-success-color:var(--td-success-color-5);--td-brand-color-focus:var(--td-primary-color-1);--td-brand-color-active:var(--td-primary-color-8);--td-brand-color-disabled:var(--td-primary-color-3);--td-brand-color-light:var(--td-primary-color-1);--td-brand-color-light-active:var(--td-primary-color-2);--td-warning-color-active:var(--td-warning-color-6);--td-warning-color-disabled:var(--td-warning-color-3);--td-warning-color-focus:var(--td-warning-color-2);--td-warning-color-light:var(--td-warning-color-1);--td-warning-color-light-active:var(--td-warning-color-2);--td-error-color-focus:var(--td-error-color-2);--td-error-color-active:var(--td-error-color-7);--td-error-color-disabled:var(--td-error-color-3);--td-error-color-light:var(--td-error-color-1);--td-error-color-light-active:var(--td-error-color-2);--td-success-color-focus:var(--td-success-color-2);--td-success-color-active:var(--td-success-color-6);--td-success-color-disabled:var(--td-success-color-3);--td-success-color-light:var(--td-success-color-1);--td-success-color-light-active:var(--td-success-color-2);--td-mask-active:rgba(0,0,0,.6);--td-mask-disabled:hsla(0,0%,100%,.6);--td-bg-color-page:var(--td-gray-color-1);--td-bg-color-container:var(--td-font-white-1);--td-bg-color-container-active:var(--td-gray-color-3);--td-bg-color-secondarycontainer:var(--td-gray-color-1);--td-bg-color-secondarycontainer-active:var(--td-gray-color-4);--td-bg-color-component:var(--td-gray-color-3);--td-bg-color-component-active:var(--td-gray-color-6);--td-bg-color-component-disabled:var(--td-gray-color-2);--td-bg-color-secondarycomponent:var(--td-gray-color-4);--td-bg-color-secondarycomponent-active:var(--td-gray-color-6);--td-bg-color-specialcomponent:#fff;--td-text-color-primary:var(--td-font-gray-1);--td-text-color-secondary:var(--td-font-gray-2);--td-text-color-placeholder:var(--td-font-gray-3);--td-text-color-disabled:var(--td-font-gray-4);--td-text-color-anti:var(--td-font-white-1);--td-text-color-brand:var(--td-brand-color);--td-text-color-link:var(--td-brand-color);--td-border-level-1-color:var(--td-gray-color-3);--td-component-stroke:var(--td-gray-color-3);--td-border-level-2-color:var(--td-gray-color-4);--td-component-border:var(--td-gray-color-4);--td-shadow-1:0 1px 10px rgba(0,0,0,.05),0 4px 5px rgba(0,0,0,.08),0 2px 4px -1px rgba(0,0,0,.12);--td-shadow-2:0 3px 14px 2px rgba(0,0,0,.05),0 8px 10px 1px rgba(0,0,0,.06),0 5px 5px -3px rgba(0,0,0,.1);--td-shadow-3:0 6px 30px 5px rgba(0,0,0,.05),0 16px 24px 2px rgba(0,0,0,.04),0 8px 10px -5px rgba(0,0,0,.08);--td-shadow-4:0 2px 8px 0 rgba(0,0,0,.06);--td-shadow-inset-top:inset 0 0.5px 0 #dcdcdc;--td-shadow-inset-right:inset 0.5px 0 0 #dcdcdc;--td-shadow-inset-bottom:inset 0 -0.5px 0 #dcdcdc;--td-shadow-inset-left:inset -0.5px 0 0 #dcdcdc;--td-table-shadow-color:rgba(0,0,0,.08);--td-scrollbar-color:rgba(0,0,0,.1);--td-scrollbar-hover-color:rgba(0,0,0,.3);--td-scroll-track-color:#fff}\n}@media (prefers-color-scheme:dark){.", [1], "page,body{--td-brand-color-1:#1b2f51;--td-brand-color-2:#173463;--td-brand-color-3:#143975;--td-brand-color-4:#103d88;--td-brand-color-5:#0d429a;--td-brand-color-6:#054bbe;--td-brand-color-7:#2667d4;--td-brand-color-8:#4582e6;--td-brand-color-9:#699ef5;--td-brand-color-10:#96bbf8;--td-primary-color-1:var(--td-brand-color-1);--td-primary-color-2:var(--td-brand-color-2);--td-primary-color-3:var(--td-brand-color-3);--td-primary-color-4:var(--td-brand-color-4);--td-primary-color-5:var(--td-brand-color-5);--td-primary-color-6:var(--td-brand-color-6);--td-primary-color-7:var(--td-brand-color-7);--td-primary-color-8:var(--td-brand-color-8);--td-primary-color-9:var(--td-brand-color-9);--td-primary-color-10:var(--td-brand-color-10);--td-warning-color-1:#4f2a1d;--td-warning-color-2:#582f21;--td-warning-color-3:#733c23;--td-warning-color-4:#a75d2b;--td-warning-color-5:#cf6e2d;--td-warning-color-6:#dc7633;--td-warning-color-7:#e8935c;--td-warning-color-8:#ecbf91;--td-warning-color-9:#eed7bf;--td-warning-color-10:#f3e9dc;--td-error-color-1:#472324;--td-error-color-2:#5e2a2d;--td-error-color-3:#703439;--td-error-color-4:#83383e;--td-error-color-5:#a03f46;--td-error-color-6:#c64751;--td-error-color-7:#de6670;--td-error-color-8:#ec888e;--td-error-color-9:#edb1b6;--td-error-color-10:#eeced0;--td-success-color-1:#193a2a;--td-success-color-2:#1a4230;--td-success-color-3:#17533d;--td-success-color-4:#0d7a55;--td-success-color-5:#059465;--td-success-color-6:#43af8a;--td-success-color-7:#46bf96;--td-success-color-8:#80d2b6;--td-success-color-9:#b4e1d3;--td-success-color-10:#deede8;--td-gray-color-1:#f3f3f3;--td-gray-color-2:#eee;--td-gray-color-3:#e8e8e8;--td-gray-color-4:#ddd;--td-gray-color-5:#c6c6c6;--td-gray-color-6:#a6a6a6;--td-gray-color-7:#8b8b8b;--td-gray-color-8:#777;--td-gray-color-9:#5e5e5e;--td-gray-color-10:#4b4b4b;--td-gray-color-11:#383838;--td-gray-color-12:#2c2c2c;--td-gray-color-13:#242424;--td-gray-color-14:#181818;--td-font-white-1:hsla(0,0%,100%,.9);--td-font-white-2:hsla(0,0%,100%,.55);--td-font-white-3:hsla(0,0%,100%,.35);--td-font-white-4:hsla(0,0%,100%,.22);--td-font-gray-1:rgba(0,0,0,.9);--td-font-gray-2:rgba(0,0,0,.6);--td-font-gray-3:rgba(0,0,0,.4);--td-font-gray-4:rgba(0,0,0,.26);--td-brand-color:var(--td-primary-color-8);--td-warning-color:var(--td-warning-color-5);--td-error-color:var(--td-error-color-6);--td-success-color:var(--td-success-color-5);--td-brand-color-focus:var(--td-primary-color-1);--td-brand-color-active:var(--td-primary-color-9);--td-brand-color-disabled:var(--td-primary-color-3);--td-brand-color-light:var(--td-primary-color-1);--td-brand-color-light-active:var(--td-primary-color-2);--td-warning-color-focus:var(--td-warning-color-2);--td-warning-color-active:var(--td-warning-color-4);--td-warning-color-disabled:var(--td-warning-color-3);--td-warning-color-light:var(--td-warning-color-1);--td-warning-color-light-active:var(--td-warning-color-2);--td-error-color-focus:var(--td-error-color-2);--td-error-color-active:var(--td-error-color-5);--td-error-color-disabled:var(--td-error-color-3);--td-error-color-light:var(--td-error-color-1);--td-error-color-light-active:var(--td-error-color-2);--td-success-color-focus:var(--td-success-color-2);--td-success-color-active:var(--td-success-color-4);--td-success-color-disabled:var(--td-success-color-3);--td-success-color-light:var(--td-success-color-1);--td-success-color-light-active:var(--td-success-color-2);--td-mask-active:rgba(0,0,0,.4);--td-mask-disabled:rgba(0,0,0,.6);--td-bg-color-page:var(--td-gray-color-14);--td-bg-color-container:var(--td-gray-color-13);--td-bg-color-secondarycontainer:var(--td-gray-color-12);--td-bg-color-component:var(--td-gray-color-11);--td-bg-color-container-active:var(--td-gray-color-12);--td-bg-color-secondarycontainer-active:var(--td-gray-color-11);--td-bg-color-component-active:var(--td-gray-color-10);--td-bg-color-component-disabled:var(--td-gray-color-12);--td-bg-color-specialcomponent:transparent;--td-text-color-primary:var(--td-font-white-1);--td-text-color-secondary:var(--td-font-white-2);--td-text-color-placeholder:var(--td-font-white-3);--td-text-color-disabled:var(--td-font-white-4);--td-text-color-anti:var(--td-font-white-1);--td-text-color-brand:var(--td-primary-color-8);--td-text-color-link:var(--td-primary-color-8);--td-border-level-1-color:var(--td-gray-color-11);--td-component-stroke:var(--td-gray-color-11);--td-border-level-2-color:var(--td-gray-color-9);--td-component-border:var(--td-gray-color-9);--td-shadow-1:0 4px 6px rgba(0,0,0,.06),0 1px 10px rgba(0,0,0,.08),0 2px 4px rgba(0,0,0,.12);--td-shadow-2:0 8px 10px rgba(0,0,0,.12),0 3px 14px rgba(0,0,0,.1),0 5px 5px rgba(0,0,0,.16);--td-shadow-3:0 16px 24px rgba(0,0,0,.14),0 6px 30px rgba(0,0,0,.12),0 8px 10px rgba(0,0,0,.2);--td-shadow-inset-top:inset 0 0.5px 0 #5e5e5e;--td-shadow-inset-right:inset 0.5px 0 0 #5e5e5e;--td-shadow-inset-bottom:inset 0 -0.5px 0 #5e5e5e;--td-shadow-inset-left:inset -0.5px 0 0 #5e5e5e;--td-table-shadow-color:rgba(0,0,0,.55);--td-scrollbar-color:hsla(0,0%,100%,.1);--td-scroll-track-color:#333}\n}.", [1], "page,body{--td-radius-small:", [0, 6], ";--td-radius-default:", [0, 12], ";--td-radius-large:", [0, 18], ";--td-radius-extra-large:", [0, 24], ";--td-radius-round:999px;--td-radius-circle:50%;--td-font-family:PingFang SC,Microsoft YaHei,Arial Regular;--td-font-family-medium:PingFang SC,Microsoft YaHei,Arial Medium;--td-font-size-link-small:", [0, 24], ";--td-font-size-link-medium:", [0, 28], ";--td-font-size-link-large:", [0, 32], ";--td-font-size-mark-extra-small:", [0, 20], ";--td-font-size-mark-small:", [0, 24], ";--td-font-size-mark-medium:", [0, 28], ";--td-font-size-mark-large:", [0, 32], ";--td-font-size-body-extra-small:", [0, 20], ";--td-font-size-body-small:", [0, 24], ";--td-font-size-body-medium:", [0, 28], ";--td-font-size-body-large:", [0, 32], ";--td-font-size-title-small:", [0, 28], ";--td-font-size-title-medium:", [0, 32], ";--td-font-size-title-large:", [0, 36], ";--td-font-size-title-extra-large:", [0, 40], ";--td-font-size-headline-small:", [0, 48], ";--td-font-size-headline-medium:", [0, 56], ";--td-font-size-headline-large:", [0, 72], ";--td-font-size-display-medium:", [0, 96], ";--td-font-size-display-large:", [0, 128], ";--td-font-size:", [0, 20], ";--td-font-size-xs:var(--td-font-size-body-extra-small);--td-font-size-s:var(--td-font-size-body-small);--td-font-size-base:var(--td-font-size-title-small);--td-font-size-m:var(--td-font-size-title-medium);--td-font-size-l:var(--td-font-size-title-large);--td-font-size-xl:var(--td-font-size-title-extra-large);--td-font-size-xxl:var(--td-font-size-headline-large);--td-spacer:", [0, 16], ";--td-spacer-1:", [0, 24], ";--td-spacer-2:", [0, 32], ";--td-spacer-3:", [0, 48], ";--td-spacer-4:", [0, 64], ";--td-spacer-5:", [0, 96], ";--td-spacer-6:", [0, 160], "}\n@media (prefers-color-scheme:light){.", [1], "page,body{--td-picker-transparent-color:hsla(0,0%,100%,0)}\n}@media (prefers-color-scheme:dark){.", [1], "page,body{--td-button-primary-disabled-color:var(--td-font-white-4);--td-skeleton-animation-gradient:hsla(0,0%,100%,.06);--td-slider-dot-bg-color:var(--td-gray-color-4);--td-slider-dot-disabled-bg-color:var(--td-gray-color-11);--td-slider-dot-disabled-border-color:var(--td-gray-color-12);--td-picker-transparent-color:transparent;--td-switch-dot-disabled-color:var(--td-font-white-2)}\n}@font-face{font-display:swap;font-family:TCloudNumber;font-style:normal;font-weight:400;src:url(\x22data:font/ttf;charset\x3dutf-8;base64,AAEAAAANAIAAAwBQRkZUTZcMD6UAAB/UAAAAHEdERUYAKQBRAAAftAAAAB5PUy8yaSQEaAAAAVgAAABgY21hcHhknPwAAALcAAACFmdhc3D//wADAAAfrAAAAAhnbHlm71OdawAABYwAABNoaGVhZBwlK2YAAADcAAAANmhoZWEIYAOBAAABFAAAACRobXR4hAYRwgAAAbgAAAEkbG9jYbX8u2YAAAT0AAAAmG1heHAAwgB3AAABOAAAACBuYW1lQleYFwAAGPQAAAYAcG9zdAz/DUMAAB70AAAAuAABAAAAAQKPg0b06l8PPPUACwPoAAAAANeCVUMAAAAA4YOP8wAe/xAD4gOsAAAACAACAAAAAAAAAAEAAAO0/xQAyAQlAAAAAAPiAAEAAAAAAAAAAAAAAAAAAABHAAEAAABLAFgACgAAAAAAAQACAB4ABgAAAGQAAAAAAAAABAHkAZAABQAAAooCWAAAAEsCigJYAAABXgAyATMAAAAAAAAAAAAAAACAAAADAAAAQAAAAAAAAAAAVUtXTgDAACAiZQO0/xQAyAO0AOwAAAABAAAAAAIAAsgAAAAgAAECTgBuAAAAAAFNAAAA8AAAARgAUAHgAF8CFgArA0gAQwL4ADgBGABQAU4AOAFOADgB4AA1AhYAQwEYADcCFgBDARgAUAHgAB4CFgA+AhYAbwIWACsCFgAuAhYAJgIWADECFgAxAhYATwIWAC4CFgAuARgAUAEYACgCFgBDAhYAQwIWAEMCFgA5AvgALwFOAC8B4AAeAU4ALwIWADsCFgBDAU4AIAFOAHMBTgAgAhYAQwEYAFAB4AAsAhYAQwIWAEMBGABQAeAAKwIWADcCFgBLAhYAQwEYADwBGAA8ARgANwHgAFAB4ABQAeAAUAIWAJMCFgAeBCUAQwHgAIgB4ACIAhYALwIWAEMCFgBDAhYAQwIWAEMC+AAgAhYARwBDAEMAQwBDAAAAAwAAAAMAAAAcAAEAAAAAARAAAwABAAAAHAAEAPQAAAA4ACAABAAYACMAQABfAH4AoQCsALEAtwC7AL8A1wD3IBogHiAiICYgMCA6IgIiDyISIhoiHiIrIkgiYCJl//8AAAAgACUAWwB7AKAAqwCxALcAuwC/ANcA9yAYIBwgIiAmIDAgOSICIg8iESIaIh4iKyJIImAiZP///+P/4v/I/60AAP+C/37/ef92/3P/XP894B3gHOAZ4BbgDeAF3j7eMt4x3ireJ94b3f/d6N3lAAEAAAAAAAAAAAAwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAADACwAAAEGAAABAAAAAAAAAAECAAAAAgAAAAAAAAAAAAAAAAAAAAEAAAMEBQYABwgJCgsMDQ4PEBESExQVFhcYGRobHB0eHyAhIgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAIyQlJicAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAoKSorAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA7AAAAAAAAAEgAAEUvSUoAAEBCQQBGAAAAAAAyLC5EAEcALTE8AwAAAAAAAAA4OTU2NAAAAAAAPj8AAAAwNzo9AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABkAGQAZABkAHgAjACwAQwBZgF0AZgBvAHeAfIB/gIMAhgCJgJYAmgCmgLIAuIDEgNIA1gDpAPaA+wEAAQWBCoEQAR2BOgE+gUKBRwFMAU8BYIFkAXWBfAGBAYgBjQGUAZcBnoGsAbKBuQG8gcABwwHIAc0B0YHVAdwB/AIAggUCF4IeAiQCJ4IugkWCTIJYAl6CZgJtAAKAG7/EAHkA6wAAwAHAAsAFwAdACcAKwAxAD0ASAAABSERIQEVMzUHIzUzJxUzNTMVIzUjFTM1JxUjFTM1JxUzFSMVMzUzNScjNTMnFTM1IzUnFTMVIxUzNSM1MzUDFTMHFTM1IzczNQHk/ooBdv7hxCd2dk8oJ3YnxCedxMROTnZOdicnTsROdU1OxE5OxFNTxHhSJvAEnPzbhYVeN/NCGzdehYWQTih2RycrJ1InSCsoeyhTmCcsJycsJ/yKJzgnJzgnAAAAAAIAUAAAAMgCyAADAAcAABMDIwMTFSM1yAhoCHh4Asj+KAHY/bB4eAACAF8B2AGBAsgAAwAHAAATMzcjFzM3I19aHniqWh54Adjw8PAAAAAABAArAAAB6wLIAAMABwALAA8AAAEVITUFFSE1EwMjEyEDIxMB6/5UAZj+VOBkaGQBNGRoZAIAaGjUaGgBnP04Asj9OALIAAAABQBD//oDBgLOAA8AEwAfAC8AOwAAAD4BNTQuASMiDgEVFB4BMwEjATMCJjU0NjMyFhUUBiMAPgE1NC4BIyIOARUUHgEzLgE1NDYzMhYVFAYjAQhHKipHKipHKipHKgHEaP5laEQmJhsbJiYbAbdHKipHKipHKipHKhsmJhsbJiYbAZgqRyoqRyoqRyoqRyoBMP04AfImGxsmJhsbJv4IKkcqKkcqKkcqKkcqWiYbGyYmGxsmAAAAAAMAOAAAAsgCyAARACEAOwAAEj4BMzIeARUUDgEHASMBLgE1HgIzMj4BNTQuASMiDgEVAA4BIyIuATU0PgEzFSIOARUUHgEzMj4BJzOnMVMxMVMxIjslATl4/okYGmgVJBQUJBUVJBQUJBUBjESWZU6GUE+HTjJXMzNXMkZmKxJoAkRTMTFTMShIMwv+mwGWGUEjFCQVFSQUFCQVFSQU/uuhXT5pPTxoPmghOSAhOSI4b08AAAEAUAHYAMgCyAADAAATMzcjUFoeeAHY8AAAAAABADj/wwEWAwYAFAAAEg4BFRQeARczJy4CNTQ+ATc2NyOFMB0dMCloFB0gFRUgHQoKaAKzd4dRUYd2UzRKYHlKSnpjSBoZAAABADj/wwEWAwYAFAAAEhceAhUUDgEPATM+AjU0LgEnI0IKHSAVFSAdFGgpMB0dMCloAu0aSGN6Skp5YEo0U3aHUVGHd1MAAAABADUAtAGrAjAAEQAANzMnFzcnNycHNyMXJwcXBxc3w1oCYy1mZi1jAloCYy1mZi1jtHQ8Tjg4Tj11dT1OODhOPAAAAAEAQwCdAdMCLQALAAATFTMVMzUzNSM1IxVDlGiUlGgBmWiUlGiUlAABADf/iADXAHgAAwAAFzM3IzdaRnh48AABAEMBMQHTAZkAAwAAEyE1IUMBkP5wATFoAAAAAQBQAAAAyAB4AAMAADsBNSNQeHh4AAAAAQAe/8MBwgMGAAMAAAEjATMBwmj+xGkDBvy9AAIAPv/6AdgCzgARAB8AAAE0LgEjIg4BFREUHgEzMj4BNSMUBiMiJjURNDYzMhYVAdg3Xjg4Xjc3Xjg4XjdoOyoqOzsqKjsCATheNzdeOP7GOF43N144KkBAKgE6KkBAKgAAAAABAG8AAAFlAs8ABQAAExU3ETMRb45oAkFuSP3lAs8AAAEAKwAAAegCzgAdAAATNjc+ATMyFx4BFRQHASE1IxM2NTQmJyYjIgYHBgejAxAQLhkhHBUYE/7HAb36yyYvKzZBM1weIAUCBhwXFRgTEC4ZIRz+QWIBIjZBM1weJi8rLDgAAAABAC7/+QHeAsgAHAAAAR4CFRQOASMiJic3HgEzMjY1NCYrASc3IzUhFQEXN1s1O2U8S3YTZAo/JzBERDBZOcD0AYEBsAU+YDg8ZTtcRhslMEQwMEQ55GJSAAAAAAEAJgAAAfICyAAOAAAhMzUzNSM1IxUjEyMDFSEBQGhKSmik5m3vARp5YsXFAe39/k0AAAABADH/9QHwAsQAHgAAEzM2MzIWFRQGIyImJwceATMyPgE1NC4BIyIHNzM1IU9wISoyR0cyJz8NZhh2Sz5qPj5qPiQeHtv+0wE6GkcyMkctJCREVj5qPj5qPgqrYgAAAAACADH/+QHpAsgAFQAhAAAABxMjAwYHBhUUHgEzMj4BNTQmJyYjAiY1NDYzMhYVFAYjAQIWiXSrEwcLO2U8PGU7OzIzPDBERDAwREQwAbECARn+oCodJiY8ZTs7ZTw8ZR0e/rBEMDBERDAwRAABAE8AAAH3AsgABQAAMyMTITUh9HHj/ukBqAJkZAAAAAMALv/1AeYC0wAbACcAMwAAEgYVFB4BMzI+ATU0Jic+ATU0LgEjIg4BFRQWFzYmNTQ2MzIWFRQGIwImNTQ2MzIWFRQGI1krO2U8PGU7KyUfIjdeODheNyIfYjs7Kio7OyowREQwMEREMAFXVzI7ZDo6ZDsyVx4cTSs3XTY2XTcrTRwyOSkpOTkpKTn+tkIvL0JCLy9CAAAAAgAuAAAB5gLTABUAIQAAADcDMxM2NzY1NC4BIyIOARUUFhcWMxIWFRQGIyImNTQ2MwEVFol0qxAKCztlPDxlOzsyMzwwREQwMEREMAEbAv7jAWQiJSclPGU7O2U8PGUdHgFQRDAwREQwMEQAAgBQAL4AyAImAAMABwAAEzM1IxEzNSNQeHh4eAGueP6YeAAAAgAo/4gAyAImAAMABwAAExUjNQMzNyPIeChaRngCJnh4/WLwAAAAAAIAQwBgAdMCaAADAAcAAAEFNSURJTUFAdP+cAGQ/nABkAIA0GjQ/fjQaNAAAgBDAMgB0wIAAAMABwAAEyE1IREhNSFDAZD+cAGQ/nABmGj+yGgAAAIAQwBgAdMCaAADAAcAAAEVJTUFFQU1AdP+cAGQ/nABmGjQaNBo0GgAAAAAAgA5AAAB3wLOABsAHwAAEzY3PgEzMhceARUWDwEzNzYnNCYnJiMiBgcGBwEVIzWhAxAQLhogHBUYARSSeG8oAi8rNkEzXB4hBQEPeAIGHBcVGBMQLhkhHM+UNUIzXB4mLys2OP5yeHgAAAAAAgAv//cCxQLIADsASQAAABYVFAYHDgE3PgI3Ni4BBw4CBwYeARcWNjcHDgEnLgI3PgIzMh4BBw4CBwYnDgEnLgI3PgEzDgEWFxY2NzU+ATcmBgcB5TQPDg4HDhkpGgQEIUo4OmxPDxEPPTQ/4EkSVtNQSGQjFxh1nVVVdjUICjtOJzsZC0QqJSgDEhdmOVoLBw8RGw8IEQUeLg0CIi0oGDYoJiUBATtYLCtCJQEBO2pESnJHCQsbEWgYEgkIX6RpbplNRXRGW4FDBQYmGhMMCkNgNURYvi8hAwMbJAEVPBsHJh0AAQAv/8MBHwMGAAcAAAEVIxEzFSMRAR94ePADBmj9jWgDQwAAAQAe/8MBwgMGAAMAAAUBIwEBwv7EaAE7PQND/L0AAAABAC//wwEfAwYABwAABSM1MxEjNTMBH/B4ePA9aAJzaAAAAAACADsBlAHbAsgAAwAHAAATMwMjEzMTI9donGicaJxoAsj+zAE0/swAAQBDAAAB0wBoAAMAADMhNSFDAZD+cGgAAQAg/8MBLgMGAC4AAAQmJyY2PwE0LgEjMj4BNScuATc+ATM1IgYHDgIVFA4BIxUyHgEVFB4BFx4BMzUBCioLCAIEAhwkDQ0kHAIEAggMKSQ3Px0dGwYVHQsLHRUGGx0dPzcNJiMYWi8aJzEVFTEnGi9aGCMnMBkjIk5JNRYeD2gPHxY1SU4iIxkwAAABAHMAAADbAsgAAwAAExEjEdtoAsj9OALIAAAAAQAg/8MBLgMGAC4AABY2Nz4CNTQ+ATM1Ii4BNTQuAScuASMVMhYXFgYPARQeATMiDgEVFx4BBw4BIxVXPx0dGwYVHQsLHRUGGx0dPzckKQwIAgQCHCQNDSQcAgQCCAsqJD0ZIyJOSTUWHw9oDx4WNUlOIiMZMCcjGFovGicxFRUxJxovWhgjJjAAAAABAEMBEQHTAbgADQAAEiIHFTYyFxYyNzUGIifdZTU1ZS4uZjQ0Zi4BuCBoICAfH2gfHwAAAgBQ/4gAyAI+AAMABwAAEzMTIxMVIzVYaAh4eHgBTv46ArZ4eAAAAAIALABgAbUCaAAFAAsAABsBIwMTMxsBIwMTM5RoaGhoaFFoaGhoaAFk/vwBBAEE/vz+/AEEAQQAAgBDAMgB0wIAAAMABwAAASE1ITERIxEB0/5wAZB4AZho/sgBOAAAAAIAQwBgAdMCaAADAA8AACUhNSEBFTMVMzUzNSM1IxUB0/5wAZD+cJRolJRoYGgBHmiCgmiCggAAAQBQASgAyAGgAAMAABMVIzXIeAGgeHgAAgArAGABtAJoAAUACwAAARMDIxMDIxMDIxMDAUxoaGhoaFFoaGhoaAJo/vz+/AEEAQT+/P78AQQBBAAAAgA3/3AB3QI+ABsAHwAAJQYHDgEjIicuATUmPwEjBwYXFBYXFjMyNjc2NwE1MxUBdQMQEC4aIBwVGAEUknhvKAIvKzZBM1weIQX+8Xg4HBcVGBMQLhkhHM+UNUIzXB4mLys2OAGOeHgAAAAAAQBLAKUBywIlAAsAAAEnBycHFwcXNxc3JwHLSXd3SXZ2SXd3SXYB3El2dkl3d0l2dkl3AAMAQwCOAdMCPAADAAcACwAAEyE1ISUVIzUTFSM1QwGQ/nABBHh4eAExaKN4eP7KeHgAAAABADwB2ADcAsgAAwAAEyMHM9xaRngCyPAAAAAAAQA8AdgA3ALIAAMAABMzNyM8WkZ4AdjwAAAAAAEAN/+IANcAeAADAAAXMzcjN1pGeHjwAAIAUAHYAZACyAADAAcAABMjBzM3Iwcz8FpGeMhaRngCyPDw8AAAAAACAFAB2AGQAsgAAwAHAAATMzcjBzM3I/BaRnjIWkZ4Adjw8PAAAAAAAgBQ/4gBkAB4AAMABwAAFzM3IxczNyNQWkZ4eFpGeHjw8PAAAQCTAOwBgwHcAAMAAAEVIzUBg/AB3PDwAAAAAAQAHgAAAfgAeAADAAcACwAPAAA7ATUjFTM1IxczNSMXMzUjHnh4eHixeHixeHh4eHh4eHh4AAAABwBD//oD4gLOAA8AEwAfAC8AOwBLAFcAAAA+ATU0LgEjIg4BFRQeATMBIwEzAiY1NDYzMhYVFAYjAD4BNTQuASMiDgEVFB4BMy4BNTQ2MzIWFRQGIwQ+ATU0LgEjIg4BFRQeATMuATU0NjMyFhUUBiMBCEcqKkcqKkcqKkcqAcRo/mVoRCYmGxsmJhsBt0cqKkcqKkcqKkcqGyYmGxsmJhsBBkcqKkcqKkcqKkcqGyYmGxsmJhsBmCpHKipHKipHKipHKgEw/TgB8iYbGyYmGxsm/ggqRyoqRyoqRyoqRypaJhsbJiYbGyZaKkcqKkcqKkcqKkcqWiYbGyYmGxsmAAEAiABgAVgCaAAFAAAbASMDEzPwaGhoaGgBZP78AQQBBAAAAAEAiABgAVgCaAAFAAAbAQMjEwPwaGhoaGgCaP78/vwBBAEEAAIALwAAAecCyAAiADIAADIuATU0PgEzMhYXNTQuASMiDgEHIz4CMzIeARURFRQOASMmHgEzMj4BNTQuASMiDgEVz2U7O2U8IDoaHzYfHDEgBWkFPWA5PGU7O2U8dB82Hx82Hx82Hx82HztlPDxlOxEQVR82HxkrGzdbNTtlPP7yAjxlO702Hx82Hx82Hx82HwAAAAADAEMAAAHTAsgAAwAHAAsAAAEVITUhESMRIxEjEQHT/nABkGjAaALIaGj9OALI/TgCyAAAAQBDAAAB0wLIAAsAABM1IRUhFwchFSE1N0MBkP7oyMgBGP5wyAJgaGj8/Gho/AAAAQBDATEB0wGZAAMAABMhNSFDAZD+cAExaAAAAAMAQwAAAdMCyAADAAcACwAAAQMjEwMTIwMzFSM1AdN4aHiAPGg8NHQCyP04Asj+a/7NATNoaAAABAAgAGAC2AJoAA8AHwAvAD8AADYuATU0PgEzMh4BFRQOASM+AjU0LgEjIg4BFRQeATMWLgE1ND4BMzIeARUUDgEjPgI1NC4BIyIOARUUHgEzs1w3N1w2NVw2Nlw1GisaGisaGi0aGi0a8lw3N1w2NVw2Nlw1GisaGisaGi0aGi0aYEd4RkV3R0d3RUZ4R2grSCopSCoqSCkqSCtoR3hGRXdHR3dFRnhHaCtIKilIKipIKSpIKwAAAAMARwAAAc8CyAADAAcACwAAAQcjNzMDIxsBByM3Ac8M0AxoUGhQJAzQDALIaGj9OALI/aBoaAAAAgBDAKkB0wIgAA0AGwAAEiIHFTYyFxYyNzUGIicGIgcVNjIXFjI3NQYiJ91lNTVlLi5mNDRmLi5lNTVlLi5mNDRmLgIgIGggIB8faB8fsCBoICAfH2gfHwAAAAADAEMAYAHTAmgAAwAHAAsAABMhNSERITUhFzMTI0MBkP5wAZD+cCR40HgBmGj+yGjQAggAAwBDAGAB0wJoAAMABwALAAABBTUlESU1BREhNSEB0/5wAZD+cAGQ/nABkAIAgmiC/pSCaIL+/GgAAAAAAwBDAGAB0wJoAAMABwALAAABFSU1BRUFNQUVITUB0/5wAZD+cAGQ/nAB5miCaIJogmicaGgAAAAAABoBPgABAAAAAAAAACIARgABAAAAAAABAAwAgwABAAAAAAACAAcAoAABAAAAAAADAB8A6AABAAAAAAAEABQBMgABAAAAAAAFACEBiwABAAAAAAAGABQB1wABAAAAAAAIABUCGAABAAAAAAALABoCZAABAAAAAAANAJADoQABAAAAAAAOABoEaAABAAAAAAAQAAwEnQABAAAAAAARAAcEugADAAEECQAAAEQAAAADAAEECQABABgAaQADAAEECQACAA4AkAADAAEECQADAD4AqAADAAEECQAEACgBCAADAAEECQAFAEIBRwADAAEECQAGACgBrQADAAEECQAIACoB7AADAAEECQALADQCLgADAAEECQANASACfwADAAEECQAOADQEMgADAAEECQAQABgEgwADAAEECQARAA4EqgBDAG8AcAB5AHIAaQBnAGgAdAAgACgAYwApACAAMgAwADIAMQAtAHAAcgBlAHMAZQBuAHQAIABUAEQAZQBzAGkAZwBuAABDb3B5cmlnaHQgKGMpIDIwMjEtcHJlc2VudCBURGVzaWduAABUAEMAbABvAHUAZABOAHUAbQBiAGUAcgAAVENsb3VkTnVtYmVyAABSAGUAZwB1AGwAYQByAABSZWd1bGFyAAAxAC4AMAAxADAAOwBVAEsAVwBOADsAVABDAGwAbwB1AGQATgB1AG0AYgBlAHIALQBSAGUAZwB1AGwAYQByAAAxLjAxMDtVS1dOO1RDbG91ZE51bWJlci1SZWd1bGFyAABUAEMAbABvAHUAZABOAHUAbQBiAGUAcgAgAFIAZQBnAHUAbABhAHIAAFRDbG91ZE51bWJlciBSZWd1bGFyAABWAGUAcgBzAGkAbwBuACAAMQAuADAAMQAwADsARwBsAHkAcABoAHMAIAAzAC4AMQAuADEAIAAoADMAMQAzADUAKQAAVmVyc2lvbiAxLjAxMDtHbHlwaHMgMy4xLjEgKDMxMzUpAABUAEMAbABvAHUAZABOAHUAbQBiAGUAcgAtAFIAZQBnAHUAbABhAHIAAFRDbG91ZE51bWJlci1SZWd1bGFyAABUAGUAbgBjAGUAbgB0ACAAVABEAGUAcwBpAGcAbgAgAE8AdABlAGEAbQAAVGVuY2VudCBURGVzaWduIE90ZWFtAABoAHQAdABwADoALwAvAHQAZABlAHMAaQBnAG4ALgB0AGUAbgBjAGUAbgB0AC4AYwBvAG0AAGh0dHA6Ly90ZGVzaWduLnRlbmNlbnQuY29tAABUAGgAaQBzACAARgBvAG4AdAAgAFMAbwBmAHQAdwBhAHIAZQAgAGkAcwAgAGwAaQBjAGUAbgBzAGUAZAAgAHUAbgBkAGUAcgAgAHQAaABlACAAUwBJAEwAIABPAHAAZQBuACAARgBvAG4AdAAgAEwAaQBjAGUAbgBzAGUALAAgAFYAZQByAHMAaQBvAG4AIAAxAC4AMQAuACAAVABoAGkAcwAgAGwAaQBjAGUAbgBzAGUAIABpAHMAIABhAHYAYQBpAGwAYQBiAGwAZQAgAHcAaQB0AGgAIABhACAARgBBAFEAIABhAHQAOgAgAGgAdAB0AHAAOgAvAC8AcwBjAHIAaQBwAHQAcwAuAHMAaQBsAC4AbwByAGcALwBPAEYATAAAVGhpcyBGb250IFNvZnR3YXJlIGlzIGxpY2Vuc2VkIHVuZGVyIHRoZSBTSUwgT3BlbiBGb250IExpY2Vuc2UsIFZlcnNpb24gMS4xLiBUaGlzIGxpY2Vuc2UgaXMgYXZhaWxhYmxlIHdpdGggYSBGQVEgYXQ6IGh0dHA6Ly9zY3JpcHRzLnNpbC5vcmcvT0ZMAABoAHQAdABwADoALwAvAHMAYwByAGkAcAB0AHMALgBzAGkAbAAuAG8AcgBnAC8ATwBGAEwAAGh0dHA6Ly9zY3JpcHRzLnNpbC5vcmcvT0ZMAABUAEMAbABvAHUAZABOAHUAbQBiAGUAcgAAVENsb3VkTnVtYmVyAABSAGUAZwB1AGwAYQByAABSZWd1bGFyAAACAAAAAAAA/5wAMgAAAAAAAAAAAAAAAAAAAAAAAAAAAEsAAAABAAIAAwAEAAUABgAIAAkACgALAAwADQAOAA8AEAARABIAEwAUABUAFgAXABgAGQAaABsAHAAdAB4AHwAgACEAIgAjAD4APwBAAEEAQgBeAF8AYABhAKMAqQCkAJMAwwCqAKIA8AC4ALYAtwDEALQAtQDFAIcAqwDGAL4AvwCYAJoAmQDvAKUAkgCcAKcAjwCUAJUAAAAB//8AAgABAAAADAAAABYAAAACAAEAAwBKAAEABAAAAAIAAAAAAAAAAQAAAADeBipuAAAAANeCVUMAAAAA4YOP8w\x3d\x3d\x22) format(\x22truetype\x22)}\nbody{--bg-color-demo-desc:var(--td-text-color-secondary);--bg-color-demo-title:var(--td-text-color-primary);--bg-color-demo:var(--td-bg-color-container);--bg-color-demo-secondary:var(--td-bg-color-container);--td-navbar-bg-color:var(--td-bg-color-page);--td-navbar-color:var(--td-text-color-primary);--td-progress-circle-inner-bg-color:var(--bg-color-demo);background-color:var(--td-bg-color-page)}\n.", [1], "skyline{display:-webkit-flex;display:flex;-webkit-flex-direction:column;flex-direction:column;height:100vh}\n.", [1], "skyline .", [1], "scroll-view{-webkit-flex:1;flex:1;height:0}\n.", [1], "demo{padding-bottom:", [0, 56], "}\n.", [1], "demo-navbar{--td-navbar-bg-color:var(--td-bg-color-container);--td-navbar-color:var(--td-text-color-primary)}\n.", [1], "demo-title{color:var(--bg-color-demo-title);font-size:", [0, 48], ";font-weight:700;line-height:", [0, 64], ";margin:", [0, 48], " ", [0, 32], " 0}\n.", [1], "demo-desc{color:var(--bg-color-demo-desc);font-size:", [0, 28], ";line-height:", [0, 44], ";margin:", [0, 16], " ", [0, 32], " 0}\n", ], "Some selectors are not allowed in component wxss, including tag name selectors, ID selectors, and attribute selectors.(./app.wxss:1:901)", {
        path: "./app.wxss"
    })();;
    __wxAppCode__['custom-tab-bar/index.wxss'] = setCssToHead([".", [1], "tabbar-safe-area{bottom:0;box-sizing:border-box;left:0;padding:0 ", [0, 22], " calc(", [0, 12], " + env(safe-area-inset-bottom));pointer-events:none;position:fixed;right:0;z-index:9999}\n.", [1], "tabbar-shell{background:linear-gradient(hsla(30,53%,64%,.05) ", [0, 1], ",transparent ", [0, 1], "),linear-gradient(90deg,hsla(30,53%,64%,.05) ", [0, 1], ",transparent ", [0, 1], "),var(--tab-shell);background-size:", [0, 24], " ", [0, 24], ",", [0, 24], " ", [0, 24], ",auto;border:", [0, 2], " solid hsla(30,53%,64%,.34);border-radius:", [0, 31], ";box-shadow:0 ", [0, 14], " ", [0, 34], " rgba(26,15,10,.3),inset 0 ", [0, 1], " 0 hsla(43,82%,89%,.08);height:", [0, 106], ";overflow:hidden;padding:", [0, 10], ";pointer-events:auto}\n.", [1], "tab-item,.", [1], "tabbar-shell{-webkit-align-items:center;align-items:center;box-sizing:border-box;display:-webkit-flex;display:flex;position:relative}\n.", [1], "tab-item{border:", [0, 2], " solid transparent;border-radius:", [0, 23], ";color:var(--tab-text);-webkit-flex:1;flex:1;gap:", [0, 12], ";height:", [0, 84], ";transition:background-color .16s ease,-webkit-transform .12s ease;transition:transform .12s ease,background-color .16s ease;transition:transform .12s ease,background-color .16s ease,-webkit-transform .12s ease}\n.", [1], "tab-icon-wrap,.", [1], "tab-item{-webkit-justify-content:center;justify-content:center}\n.", [1], "tab-icon-wrap{-webkit-align-items:center;align-items:center;display:-webkit-flex;display:flex;height:", [0, 48], ";opacity:.56;-webkit-transform:scale(.9);transform:scale(.9);transition:opacity .16s ease,-webkit-transform .16s ease;transition:opacity .16s ease,transform .16s ease;transition:opacity .16s ease,transform .16s ease,-webkit-transform .16s ease;width:", [0, 48], "}\n.", [1], "tab-icon{height:", [0, 42], ";image-rendering:pixelated;width:", [0, 42], "}\n.", [1], "tab-label{font-size:", [0, 24], ";font-weight:800;letter-spacing:", [0, 1], "}\n.", [1], "tab-active-mark{background:#754a33;border-radius:", [0, 999], ";bottom:", [0, 8], ";height:", [0, 5], ";left:50%;opacity:0;position:absolute;-webkit-transform:translateX(-50%);transform:translateX(-50%);width:", [0, 26], "}\n.", [1], "tab-item--active{background:linear-gradient(180deg,#e4b47c 0,var(--tab-pill) 100%);border-color:#efc18e;box-shadow:inset 0 ", [0, -5], " 0 rgba(117,74,51,.18),0 ", [0, 5], " 0 rgba(0,0,0,.2);color:var(--tab-active)}\n.", [1], "tab-item--active .", [1], "tab-icon-wrap{opacity:1;-webkit-transform:scale(1.08);transform:scale(1.08)}\n.", [1], "tab-item--active .", [1], "tab-active-mark{opacity:1}\n.", [1], "tab-item--pressed{-webkit-transform:translateY(", [0, 3], ") scale(.985);transform:translateY(", [0, 3], ") scale(.985)}\n@media (prefers-reduced-motion:reduce){.", [1], "tab-icon-wrap,.", [1], "tab-item{transition:none}\n}", ], undefined, {
        path: "./custom-tab-bar/index.wxss"
    });
    __wxAppCode__['pages/index/index.skeleton.wxss'] = setCssToHead([
        [2, "./pages/index/index.skeleton.wxss"]
    ], undefined, {
        path: "./pages/index/index.skeleton.wxss"
    });
    __wxAppCode__['pages/outfit/catalog-body.wxss'] = setCssToHead([], undefined, {
        path: "./pages/outfit/catalog-body.wxss"
    });;
}
__mainPageFrameReady__();
var __pageFrameEndTime__ = Date.now();