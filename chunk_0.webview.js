$gwx_XC_0 = function(_, _v, _n, _p, _s, _wp, _wl, $gwn, $gwl, $gwh, wh, $gstack, $gwrt, gra, grb, TestTest, wfor, _ca, _da, _r, _rz, _o, _oz, _1, _1z, _2, _2z, _m, _mz, nv_getDate, nv_getRegExp, nv_console, nv_parseInt, nv_parseFloat, nv_isNaN, nv_isFinite, nv_decodeURI, nv_decodeURIComponent, nv_encodeURI, nv_encodeURIComponent, $gdc, nv_JSON, _af, _gv, _ai, _grp, _gd, _gapi, $ixc, _ic, _w, _ev, _tsd) {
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
        var z = __WXML_GLOBAL__.ops_set.$gwx_XC_0 || [];

        function gz$gwx_XC_0_1() {
            if (__WXML_GLOBAL__.ops_cached.$gwx_XC_0_1) return __WXML_GLOBAL__.ops_cached.$gwx_XC_0_1
            __WXML_GLOBAL__.ops_cached.$gwx_XC_0_1 = [];
            (function(z) {
                var a = 11;

                function Z(ops) {
                    z.push(ops)
                }
                Z([a, [3, 'thumb-container '],
                    [
                        [2, '?:'],
                        [
                            [2, '==='],
                            [
                                [7],
                                [3, 'quality']
                            ],
                            [1, 'hd']
                        ],
                        [1, 'quality-hd'],
                        [1, 'quality-game']
                    ]
                ])
                Z([
                    [7],
                    [3, 'thumbSrc']
                ])
                Z([3, 'thumb-img'])
                Z([3, 'aspectFit'])
                Z([3, 'no-referrer'])
                Z(z[1])
                Z([
                    [6],
                    [
                        [7],
                        [3, 'imageLayers']
                    ],
                    [3, 'length']
                ])
                Z([3, 'thumb-scaler'])
                Z([a, [3, 'transform:scale('],
                    [
                        [7],
                        [3, 'scale']
                    ],
                    [3, ');']
                ])
                Z([
                    [7],
                    [3, 'imageLayers']
                ])
                Z([3, 'index'])
                Z([3, 'thumb-clip'])
                Z([
                    [6],
                    [
                        [7],
                        [3, 'item']
                    ],
                    [3, 'style']
                ])
                Z([3, 'thumb-sheet'])
                Z([3, 'scaleToFill'])
                Z(z[4])
                Z([
                    [6],
                    [
                        [7],
                        [3, 'item']
                    ],
                    [3, 'src']
                ])
                Z([
                    [6],
                    [
                        [7],
                        [3, 'item']
                    ],
                    [3, 'imgStyle']
                ])
                Z([
                    [6],
                    [
                        [7],
                        [3, 'layers']
                    ],
                    [3, 'length']
                ])
                Z(z[7])
                Z([a, z[8][1], z[8][2], z[8][3]])
                Z([
                    [7],
                    [3, 'layers']
                ])
                Z(z[10])
                Z([3, 'thumb-layer'])
                Z(z[12])
                Z([
                    [7],
                    [3, 'hasProp']
                ])
                Z([3, 'prop-icon'])
                Z([3, 'prop-img'])
                Z(z[3])
                Z([3, '/assets/imgs/icon/icon_item.png'])
                Z([
                    [7],
                    [3, 'loading']
                ])
                Z([3, 'loading-spinner'])
            })(__WXML_GLOBAL__.ops_cached.$gwx_XC_0_1);
            return __WXML_GLOBAL__.ops_cached.$gwx_XC_0_1
        }

        function gz$gwx_XC_0_2() {
            if (__WXML_GLOBAL__.ops_cached.$gwx_XC_0_2) return __WXML_GLOBAL__.ops_cached.$gwx_XC_0_2
            __WXML_GLOBAL__.ops_cached.$gwx_XC_0_2 = [];
            (function(z) {
                var a = 11;

                function Z(ops) {
                    z.push(ops)
                }
                Z([3, 'onTap'])
                Z([a, [3, 'pixel-button outfits-pixel-btn variant-'],
                    [
                        [7],
                        [3, 'variant']
                    ],
                    [3, ' size-'],
                    [
                        [7],
                        [3, 'size']
                    ],
                    [3, ' '],
                    [
                        [2, '?:'],
                        [
                            [7],
                            [3, 'block']
                        ],
                        [1, 'is-block'],
                        [1, '']
                    ],
                    [3, ' '],
                    [
                        [2, '?:'],
                        [
                            [7],
                            [3, 'round']
                        ],
                        [1, 'is-round'],
                        [1, '']
                    ],
                    [3, ' '],
                    [
                        [2, '?:'],
                        [
                            [7],
                            [3, 'iconOnly']
                        ],
                        [1, 'is-icon-only'],
                        [1, '']
                    ],
                    [3, ' '],
                    [
                        [2, '?:'],
                        [
                            [2, '||'],
                            [
                                [7],
                                [3, 'disabled']
                            ],
                            [
                                [7],
                                [3, 'loading']
                            ]
                        ],
                        [1, 'is-disabled'],
                        [1, '']
                    ],
                    [3, ' '],
                    [
                        [7],
                        [3, 'customClass']
                    ]
                ])
                Z([
                    [2, '||'],
                    [
                        [7],
                        [3, 'disabled']
                    ],
                    [
                        [7],
                        [3, 'loading']
                    ]
                ])
                Z([3, 'pixel-button-hover'])
                Z([
                    [7],
                    [3, 'customStyle']
                ])
                Z([
                    [7],
                    [3, 'loading']
                ])
                Z([3, 'pixel-button__spinner'])
                Z([
                    [7],
                    [3, 'text']
                ])
                Z([3, 'pixel-button__text'])
                Z([a, [
                    [7],
                    [3, 'text']
                ]])
            })(__WXML_GLOBAL__.ops_cached.$gwx_XC_0_2);
            return __WXML_GLOBAL__.ops_cached.$gwx_XC_0_2
        }

        function gz$gwx_XC_0_3() {
            if (__WXML_GLOBAL__.ops_cached.$gwx_XC_0_3) return __WXML_GLOBAL__.ops_cached.$gwx_XC_0_3
            __WXML_GLOBAL__.ops_cached.$gwx_XC_0_3 = [];
            (function(z) {
                var a = 11;

                function Z(ops) {
                    z.push(ops)
                }
                Z([a, [3, 'pixel-panel outfits-pixel-panel '],
                    [
                        [7],
                        [3, 'customClass']
                    ]
                ])
                Z([
                    [7],
                    [3, 'customStyle']
                ])
            })(__WXML_GLOBAL__.ops_cached.$gwx_XC_0_3);
            return __WXML_GLOBAL__.ops_cached.$gwx_XC_0_3
        }

        function gz$gwx_XC_0_4() {
            if (__WXML_GLOBAL__.ops_cached.$gwx_XC_0_4) return __WXML_GLOBAL__.ops_cached.$gwx_XC_0_4
            __WXML_GLOBAL__.ops_cached.$gwx_XC_0_4 = [];
            (function(z) {
                var a = 11;

                function Z(ops) {
                    z.push(ops)
                }
                Z([a, [3, 'outfit-page '],
                    [
                        [2, '?:'],
                        [
                            [7],
                            [3, 'isDesktop']
                        ],
                        [1, 'is-desktop'],
                        [1, '']
                    ]
                ])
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
                Z([3, 'preview-stage-shell'])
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
                    [2, '||'],
                    [
                        [2, '!'],
                        [
                            [7],
                            [3, 'useCanvasPreview']
                        ]
                    ],
                    [
                        [7],
                        [3, 'sheetCoversStage']
                    ]
                ])
                Z([a, [3, 'preview-stage '],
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
                        [1, 'quality-hd'],
                        [1, 'quality-game']
                    ]
                ])
                Z([3, 'preview-stage'])
                Z([3, 'preview-scaler'])
                Z([a, [3, 'transform:translate('],
                    [
                        [7],
                        [3, 'previewOffsetX']
                    ],
                    [3, 'px, '],
                    [
                        [7],
                        [3, 'previewOffsetY']
                    ],
                    [3, 'px) scale('],
                    [
                        [7],
                        [3, 'previewScale']
                    ],
                    [3, ');']
                ])
                Z([
                    [7],
                    [3, 'previewLayers']
                ])
                Z([3, 'index'])
                Z([3, 'preview-layer'])
                Z([
                    [6],
                    [
                        [7],
                        [3, 'item']
                    ],
                    [3, 'style']
                ])
                Z([
                    [2, '&&'],
                    [
                        [7],
                        [3, 'sheetCoversStage']
                    ],
                    [
                        [7],
                        [3, 'stageSnapshot']
                    ]
                ])
                Z([a, [3, 'stage-snapshot quality-'],
                    [
                        [7],
                        [3, 'previewQuality']
                    ]
                ])
                Z([3, 'aspectFit'])
                Z([3, 'no-referrer'])
                Z([
                    [7],
                    [3, 'stageSnapshot']
                ])
                Z([a, [3, 'outfit-canvas quality-'], z[17][2],
                    [3, ' '],
                    [
                        [2, '?:'],
                        [
                            [2, '&&'],
                            [
                                [7],
                                [3, 'useCanvasPreview']
                            ],
                            [
                                [2, '!'],
                                [
                                    [7],
                                    [3, 'sheetCoversStage']
                                ]
                            ]
                        ],
                        [1, 'canvas-preview'],
                        [1, 'is-hidden']
                    ]
                ])
                Z([3, 'outfit-canvas'])
                Z([3, '2d'])
                Z([3, 'noop'])
                Z([3, 'stage-tools-inner'])
                Z([3, '下载'])
                Z([3, 'toggleDownload'])
                Z([3, 'tool-btn tool-btn-accent'])
                Z([3, 'currentColor'])
                Z([3, 'download'])
                Z([3, '36rpx'])
                Z([3, '更多'])
                Z([3, 'toggleActionsMenu'])
                Z([3, 'tool-btn'])
                Z(z[29])
                Z([3, 'more'])
                Z(z[31])
                Z([
                    [7],
                    [3, 'actionsOpen']
                ])
                Z(z[24])
                Z([3, 'actions-flyout-inner'])
                Z([3, '表情'])
                Z([3, 'toggleEmotionPanel'])
                Z(z[34])
                Z(z[29])
                Z([3, 'smile'])
                Z([3, '34rpx'])
                Z([3, '设置'])
                Z([3, 'toggleSettings'])
                Z(z[34])
                Z(z[29])
                Z([3, 'setting'])
                Z(z[46])
                Z([3, 'quick-strip'])
                Z([3, 'quick-row'])
                Z([3, 'seg'])
                Z([3, 'switchGender'])
                Z([a, [3, 'seg-item '],
                    [
                        [2, '?:'],
                        [
                            [2, '==='],
                            [
                                [7],
                                [3, 'gender']
                            ],
                            [1, 'girl']
                        ],
                        [1, 'active'],
                        [1, '']
                    ]
                ])
                Z([3, 'girl'])
                Z([3, '女'])
                Z(z[56])
                Z([a, z[57][1],
                    [
                        [2, '?:'],
                        [
                            [2, '==='],
                            [
                                [7],
                                [3, 'gender']
                            ],
                            [1, 'boy']
                        ],
                        [1, 'active'],
                        [1, '']
                    ]
                ])
                Z([3, 'boy'])
                Z([3, '男'])
                Z([3, 'quick-actions'])
                Z([3, 'toggleWornSheet'])
                Z([3, 'quick-chip'])
                Z([a, [3, '已穿 '],
                    [
                        [7],
                        [3, 'wornCount']
                    ]
                ])
                Z([3, 'openHistorySheet'])
                Z(z[66])
                Z([3, '存档'])
                Z([3, 'catalog-panel-live'])
                Z([a, z[1][1],
                    [
                        [7],
                        [3, 'catalogHeightPx']
                    ], z[1][3]
                ])
                Z([3, 'closeWornSheet'])
                Z([3, 'half'])
                Z([
                    [7],
                    [3, 'wornSheetOpen']
                ])
                Z([3, '已穿清单'])
                Z([3, 'worn-sheet'])
                Z([3, 'worn-actions'])
                Z([3, 'resetOutfit'])
                Z([3, 'sm'])
                Z([3, '一键卸下'])
                Z([3, 'worn-scroll'])
                Z([
                    [2, '==='],
                    [
                        [6],
                        [
                            [7],
                            [3, 'wornList']
                        ],
                        [3, 'length']
                    ],
                    [1, 0]
                ])
                Z([3, 'empty-tip'])
                Z([3, '还没有穿戴任何部件'])
                Z([
                    [7],
                    [3, 'wornList']
                ])
                Z([3, 'category'])
                Z([3, 'worn-item'])
                Z([3, 'worn-meta'])
                Z([3, 'worn-cat'])
                Z([a, [
                    [6],
                    [
                        [7],
                        [3, 'item']
                    ],
                    [3, 'categoryName']
                ]])
                Z([3, 'worn-name'])
                Z([a, [
                    [6],
                    [
                        [7],
                        [3, 'item']
                    ],
                    [3, 'name']
                ]])
                Z([3, 'unequipWornCategory'])
                Z([3, 'unequip-btn'])
                Z([
                    [6],
                    [
                        [7],
                        [3, 'item']
                    ],
                    [3, 'category']
                ])
                Z([3, '卸下'])
                Z([3, 'closeHistorySheet'])
                Z([3, 'tall'])
                Z([
                    [7],
                    [3, 'historySheetOpen']
                ])
                Z([3, '收藏 / 历史存档'])
                Z([3, 'history-sheet'])
                Z([3, 'save-header'])
                Z([3, 'toggleNewFolderInput'])
                Z(z[80])
                Z([3, '新建文件夹'])
                Z([
                    [7],
                    [3, 'currentFolder']
                ])
                Z([3, 'deleteFolder'])
                Z(z[80])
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
                Z([3, '全部'])
                Z([
                    [7],
                    [3, 'folders']
                ])
                Z([3, '*this'])
                Z(z[112])
                Z([a, z[113][1],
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
                Z(z[80])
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
                Z(z[80])
                Z([3, '保存'])
                Z(z[130])
                Z([3, 'save-list-scroll'])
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
                Z(z[84])
                Z([3, '暂无存档'])
                Z([
                    [7],
                    [3, 'currentFolderSlots']
                ])
                Z([3, 'id'])
                Z([3, 'save-item'])
                Z([3, 'onLoadSlotTap'])
                Z([3, 'save-info'])
                Z([
                    [6],
                    [
                        [7],
                        [3, 'item']
                    ],
                    [3, 'id']
                ])
                Z([3, 'save-name'])
                Z([a, z[93][1]])
                Z([3, 'save-time'])
                Z([a, [
                    [6],
                    [
                        [7],
                        [3, 'item']
                    ],
                    [3, 'timeText']
                ]])
                Z([3, 'save-item-actions'])
                Z([3, 'onShareSlotTap'])
                Z([a, [3, 'save-share '],
                    [
                        [2, '?:'],
                        [
                            [2, '==='],
                            [
                                [7],
                                [3, 'sharingSlotId']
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
                        [1, 'is-disabled'],
                        [1, '']
                    ]
                ])
                Z(z[148])
                Z([a, [
                    [2, '?:'],
                    [
                        [2, '==='],
                        [
                            [7],
                            [3, 'sharingSlotId']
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
                    [1, '上传中'],
                    [1, '上传到工坊']
                ]])
                Z([3, 'onDeleteSlotTap'])
                Z([3, 'save-delete'])
                Z(z[148])
                Z([3, '删除'])
                Z([3, 'closeAllOverlays'])
                Z(z[99])
                Z([
                    [7],
                    [3, 'showSettings']
                ])
                Z([3, '外观设置'])
                Z([3, 'settings-sheet'])
                Z([3, 'settings-scroll-page'])
                Z([3, 'max-height:60vh;'])
                Z([3, 'setting-section'])
                Z([3, 'section-label'])
                Z([3, '性别'])
                Z([3, 'segmented-control'])
                Z(z[56])
                Z([a, [3, 'segment '], z[57][2]])
                Z(z[58])
                Z([3, '女生'])
                Z(z[56])
                Z([a, z[174][1], z[61][2]])
                Z(z[62])
                Z([3, '男生'])
                Z(z[169])
                Z(z[170])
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
                Z(z[185])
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
                Z(z[185])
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
                Z(z[185])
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
                Z(z[169])
                Z(z[170])
                Z([3, '显示'])
                Z(z[172])
                Z([3, 'margin-bottom:24rpx;'])
                Z([3, 'updateHidePart'])
                Z([a, z[174][1],
                    [
                        [2, '?:'],
                        [
                            [2, '==='],
                            [
                                [7],
                                [3, 'hidePart']
                            ],
                            [1, 'none']
                        ],
                        [1, 'active'],
                        [1, '']
                    ]
                ])
                Z([3, 'none'])
                Z([3, '全部显示'])
                Z(z[202])
                Z([a, z[174][1],
                    [
                        [2, '?:'],
                        [
                            [2, '==='],
                            [
                                [7],
                                [3, 'hidePart']
                            ],
                            [1, 'head']
                        ],
                        [1, 'active'],
                        [1, '']
                    ]
                ])
                Z([3, 'head'])
                Z([3, '隐藏头部'])
                Z(z[202])
                Z([a, z[174][1],
                    [
                        [2, '?:'],
                        [
                            [2, '==='],
                            [
                                [7],
                                [3, 'hidePart']
                            ],
                            [1, 'body']
                        ],
                        [1, 'active'],
                        [1, '']
                    ]
                ])
                Z([3, 'body'])
                Z([3, '隐藏身体'])
                Z(z[172])
                Z(z[201])
                Z([3, 'updateBaseTemplate'])
                Z([a, z[174][1],
                    [
                        [2, '?:'],
                        [
                            [2, '==='],
                            [
                                [7],
                                [3, 'baseTemplate']
                            ],
                            [1, 'none']
                        ],
                        [1, 'active'],
                        [1, '']
                    ]
                ])
                Z(z[204])
                Z([3, '无边框'])
                Z(z[216])
                Z([a, z[174][1],
                    [
                        [2, '?:'],
                        [
                            [2, '==='],
                            [
                                [7],
                                [3, 'baseTemplate']
                            ],
                            [1, 'frame']
                        ],
                        [1, 'active'],
                        [1, '']
                    ]
                ])
                Z([3, 'frame'])
                Z([3, '带边框'])
                Z(z[170])
                Z([3, '缩略图模式'])
                Z(z[172])
                Z([3, 'updateThumbnailMode'])
                Z([a, z[174][1],
                    [
                        [2, '?:'],
                        [
                            [2, '==='],
                            [
                                [7],
                                [3, 'thumbnailMode']
                            ],
                            [1, 'big']
                        ],
                        [1, 'active'],
                        [1, '']
                    ]
                ])
                Z([3, 'big'])
                Z([3, '大图缩略图'])
                Z(z[227])
                Z([a, z[174][1],
                    [
                        [2, '?:'],
                        [
                            [2, '==='],
                            [
                                [7],
                                [3, 'thumbnailMode']
                            ],
                            [1, 'small']
                        ],
                        [1, 'active'],
                        [1, '']
                    ]
                ])
                Z([3, 'small'])
                Z([3, '小图缩略图'])
                Z(z[169])
                Z(z[170])
                Z([3, '预览清晰度'])
                Z(z[172])
                Z([3, 'updatePreviewQuality'])
                Z([a, z[174][1],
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
                Z([3, '高清'])
                Z(z[239])
                Z([a, z[174][1],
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
                Z([3, 'text-hint'])
                Z([3, '仅影响预览区，下载不受影响'])
                Z(z[169])
                Z(z[170])
                Z([3, '数据'])
                Z([3, 'refreshData'])
                Z([3, '获取最新数据'])
                Z(z[130])
                Z([3, 'height:40rpx;'])
                Z(z[162])
                Z(z[99])
                Z([
                    [7],
                    [3, 'showEmotionPanel']
                ])
                Z([3, '表情 / 动作'])
                Z(z[166])
                Z([3, 'tabs-header'])
                Z([3, 'switchTab'])
                Z([a, [3, 'tab-item '],
                    [
                        [2, '?:'],
                        [
                            [2, '==='],
                            [
                                [7],
                                [3, 'activeTab']
                            ],
                            [1, 'emotion']
                        ],
                        [1, 'active'],
                        [1, '']
                    ]
                ])
                Z([3, 'emotion'])
                Z([3, '表情'])
                Z(z[262])
                Z([a, z[263][1],
                    [
                        [2, '?:'],
                        [
                            [2, '==='],
                            [
                                [7],
                                [3, 'activeTab']
                            ],
                            [1, 'arm']
                        ],
                        [1, 'active'],
                        [1, '']
                    ]
                ])
                Z([3, 'arm'])
                Z([3, '手臂动作'])
                Z(z[262])
                Z([a, z[263][1],
                    [
                        [2, '?:'],
                        [
                            [2, '==='],
                            [
                                [7],
                                [3, 'activeTab']
                            ],
                            [1, 'leg']
                        ],
                        [1, 'active'],
                        [1, '']
                    ]
                ])
                Z([3, 'leg'])
                Z([3, '腿部动作'])
                Z(z[167])
                Z([3, 'max-height:50vh;'])
                Z([
                    [2, '==='],
                    [
                        [7],
                        [3, 'activeTab']
                    ],
                    [1, 'emotion']
                ])
                Z([3, 'tab-content'])
                Z(z[170])
                Z([3, '表情选择'])
                Z([3, 'grid-4-col'])
                Z([3, 'selectEmotion'])
                Z([a, [3, 'grid-cell '],
                    [
                        [2, '?:'],
                        [
                            [2, '!'],
                            [
                                [7],
                                [3, 'currentEmotionFile']
                            ]
                        ],
                        [1, 'active'],
                        [1, '']
                    ]
                ])
                Z([1, null])
                Z(z[247])
                Z([3, '默认'])
                Z([
                    [7],
                    [3, 'emotionList']
                ])
                Z([3, 'fileName'])
                Z(z[281])
                Z([a, z[282][1],
                    [
                        [2, '?:'],
                        [
                            [2, '==='],
                            [
                                [7],
                                [3, 'currentEmotionFile']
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
                    ]
                ])
                Z(z[120])
                Z([3, 'thumb-mini'])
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
                    [3, 'fileName']
                ])
                Z(z[17][2])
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
                    [3, 'emotionScale']
                ])
                Z([3, 'face'])
                Z([
                    [2, '>'],
                    [
                        [7],
                        [3, 'emotionTotalPages']
                    ],
                    [1, 1]
                ])
                Z([3, 'pagination-mini'])
                Z([3, 'prevEmotionPage'])
                Z([a, [3, 'mini-btn '],
                    [
                        [2, '?:'],
                        [
                            [2, '<='],
                            [
                                [7],
                                [3, 'emotionPage']
                            ],
                            [1, 1]
                        ],
                        [1, 'disabled'],
                        [1, '']
                    ]
                ])
                Z([3, '◀'])
                Z([3, 'mini-pg-text'])
                Z([a, [
                        [7],
                        [3, 'emotionPage']
                    ],
                    [3, ' / '],
                    [
                        [7],
                        [3, 'emotionTotalPages']
                    ]
                ])
                Z([3, 'nextEmotionPage'])
                Z([a, z[301][1],
                    [
                        [2, '?:'],
                        [
                            [2, '>='],
                            [
                                [7],
                                [3, 'emotionPage']
                            ],
                            [
                                [7],
                                [3, 'emotionTotalPages']
                            ]
                        ],
                        [1, 'disabled'],
                        [1, '']
                    ]
                ])
                Z([3, '▶'])
                Z([
                    [2, '==='],
                    [
                        [7],
                        [3, 'activeTab']
                    ],
                    [1, 'arm']
                ])
                Z(z[277])
                Z([3, 'flex-row-between'])
                Z(z[170])
                Z([3, '手臂动作帧'])
                Z(z[247])
                Z([3, '共 24 帧'])
                Z(z[280])
                Z([
                    [7],
                    [3, 'armFrames']
                ])
                Z([3, 'val'])
                Z([3, 'changeArmFrame'])
                Z([a, [3, 'grid-cell-text '],
                    [
                        [2, '?:'],
                        [
                            [2, '==='],
                            [
                                [7],
                                [3, 'armFrame']
                            ],
                            [
                                [6],
                                [
                                    [7],
                                    [3, 'item']
                                ],
                                [3, 'val']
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
                    [3, 'val']
                ])
                Z([a, [
                    [6],
                    [
                        [7],
                        [3, 'item']
                    ],
                    [3, 'label']
                ]])
                Z([
                    [2, '==='],
                    [
                        [7],
                        [3, 'activeTab']
                    ],
                    [1, 'leg']
                ])
                Z(z[277])
                Z(z[310])
                Z(z[170])
                Z([3, '腿部动作帧'])
                Z(z[247])
                Z([3, '共 12 帧'])
                Z(z[280])
                Z([
                    [7],
                    [3, 'legFrames']
                ])
                Z(z[317])
                Z([3, 'changeLegFrame'])
                Z([a, z[319][1],
                    [
                        [2, '?:'],
                        [
                            [2, '==='],
                            [
                                [7],
                                [3, 'legFrame']
                            ],
                            [
                                [6],
                                [
                                    [7],
                                    [3, 'item']
                                ],
                                [3, 'val']
                            ]
                        ],
                        [1, 'active'],
                        [1, '']
                    ]
                ])
                Z(z[320])
                Z([a, z[321][1]])
                Z(z[255])
                Z(z[162])
                Z(z[74])
                Z([
                    [7],
                    [3, 'showDownload']
                ])
                Z([3, '下载图片'])
                Z(z[166])
                Z(z[167])
                Z(z[169])
                Z(z[170])
                Z([3, '选择区域'])
                Z([3, 'download-grid'])
                Z([3, 'setDownloadRegion'])
                Z([a, [3, 'option-btn download-opt '],
                    [
                        [2, '?:'],
                        [
                            [2, '==='],
                            [
                                [7],
                                [3, 'downloadRegion']
                            ],
                            [1, 'full']
                        ],
                        [1, 'active'],
                        [1, '']
                    ]
                ])
                Z([3, 'full'])
                Z([3, '完整画布'])
                Z(z[347])
                Z([a, z[348][1],
                    [
                        [2, '?:'],
                        [
                            [2, '==='],
                            [
                                [7],
                                [3, 'downloadRegion']
                            ],
                            [1, 'main']
                        ],
                        [1, 'active'],
                        [1, '']
                    ]
                ])
                Z([3, 'main'])
                Z([3, '仅大图'])
                Z(z[347])
                Z([a, z[348][1],
                    [
                        [2, '?:'],
                        [
                            [2, '==='],
                            [
                                [7],
                                [3, 'downloadRegion']
                            ],
                            [1, 'mini-front']
                        ],
                        [1, 'active'],
                        [1, '']
                    ]
                ])
                Z([3, 'mini-front'])
                Z([3, '正面小图'])
                Z(z[347])
                Z([a, z[348][1],
                    [
                        [2, '?:'],
                        [
                            [2, '==='],
                            [
                                [7],
                                [3, 'downloadRegion']
                            ],
                            [1, 'mini-back']
                        ],
                        [1, 'active'],
                        [1, '']
                    ]
                ])
                Z([3, 'mini-back'])
                Z([3, '背面小图'])
                Z([
                    [2, '==='],
                    [
                        [7],
                        [3, 'downloadRegion']
                    ],
                    [1, 'full']
                ])
                Z(z[169])
                Z([3, 'toggleIncludeItems'])
                Z([3, 'checkbox-row'])
                Z([a, [3, 'checkbox '],
                    [
                        [2, '?:'],
                        [
                            [7],
                            [3, 'includeItems']
                        ],
                        [1, 'checked'],
                        [1, '']
                    ]
                ])
                Z([
                    [7],
                    [3, 'includeItems']
                ])
                Z([3, 'check-mark'])
                Z([3, '✓'])
                Z([3, 'checkbox-label'])
                Z([3, '顶部附带已选部件'])
                Z([3, 'action-row'])
                Z([3, 'doDownload'])
                Z([a, [3, 'download-action-btn '],
                    [
                        [2, '?:'],
                        [
                            [7],
                            [3, 'downloading']
                        ],
                        [1, 'is-disabled'],
                        [1, '']
                    ]
                ])
                Z([a, [
                    [2, '?:'],
                    [
                        [7],
                        [3, 'downloading']
                    ],
                    [1, '保存中...'],
                    [1, '保存到相册']
                ]])
                Z([
                    [7],
                    [3, 'workshopTitleSheetOpen']
                ])
                Z(z[24])
                Z([3, 'workshop-dialog-layer'])
                Z([3, 'cancelWorkshopTitlePrompt'])
                Z([3, 'workshop-dialog-mask'])
                Z(z[24])
                Z([3, 'workshop-dialog'])
                Z([3, 'workshop-dialog-header'])
                Z([3, 'workshop-dialog-title'])
                Z([3, '填写搭配标题'])
                Z(z[380])
                Z([3, 'workshop-dialog-close'])
                Z([3, '×'])
                Z([3, 'confirmWorkshopTitlePrompt'])
                Z([3, 'onWorkshopTitleInput'])
                Z([3, 'done'])
                Z([3, '80'])
                Z(z[114])
                Z([
                    [7],
                    [3, 'workshopTitleInput']
                ])
                Z([3, 'workshop-title-actions'])
                Z([3, 'workshop-title-action'])
                Z(z[380])
                Z([3, '取消'])
                Z(z[397])
                Z(z[390])
                Z([3, '确认上传'])
                Z(z[130])
                Z([
                    [7],
                    [3, 'workshopSuccessSheetOpen']
                ])
                Z(z[24])
                Z(z[379])
                Z(z[24])
                Z(z[381])
                Z(z[24])
                Z([3, 'workshop-dialog workshop-dialog-success'])
                Z([3, 'workshop-dialog-header workshop-dialog-header-centered'])
                Z(z[385])
                Z([3, '上传成功'])
                Z([3, 'workshop-success-mark'])
                Z(z[370])
                Z([3, 'workshop-success-message'])
                Z([3, '搭配已上传到工坊，可以在工坊中查看。'])
                Z(z[396])
                Z(z[397])
                Z([3, 'closeWorkshopShareSuccess'])
                Z([3, '继续搭配'])
                Z(z[397])
                Z([3, 'goToWorkshopAfterShare'])
                Z([3, '去工坊'])
                Z(z[130])
                Z([3, 'closeImportSheet'])
                Z(z[99])
                Z([
                    [7],
                    [3, 'importSheetOpen']
                ])
                Z([3, '导入自定义素材'])
                Z([3, 'settings-sheet import-sheet'])
                Z(z[167])
                Z([3, 'max-height:62vh;'])
                Z(z[169])
                Z(z[170])
                Z([3, '分类类型'])
                Z([3, 'import-cat-grid'])
                Z([
                    [7],
                    [3, 'importCategories']
                ])
                Z(z[144])
                Z([3, 'setImportCategory'])
                Z([a, [3, 'option-btn '],
                    [
                        [2, '?:'],
                        [
                            [2, '==='],
                            [
                                [7],
                                [3, 'importCategory']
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
                Z(z[148])
                Z([a, z[93][1]])
                Z(z[169])
                Z(z[170])
                Z([3, '素材名称'])
                Z([3, 'onImportNameInput'])
                Z([3, '输入素材名称'])
                Z([
                    [7],
                    [3, 'importName']
                ])
                Z(z[169])
                Z(z[170])
                Z([3, '素材类型'])
                Z(z[172])
                Z([3, 'setImportMode'])
                Z([a, z[174][1],
                    [
                        [2, '?:'],
                        [
                            [2, '==='],
                            [
                                [7],
                                [3, 'importMode']
                            ],
                            [1, 'static']
                        ],
                        [1, 'active'],
                        [1, '']
                    ]
                ])
                Z([3, 'static'])
                Z([3, '静态素材'])
                Z(z[453])
                Z([a, z[174][1],
                    [
                        [2, '?:'],
                        [
                            [2, '==='],
                            [
                                [7],
                                [3, 'importMode']
                            ],
                            [1, 'animated']
                        ],
                        [1, 'active'],
                        [1, '']
                    ], z[21][3],
                    [
                        [2, '?:'],
                        [
                            [7],
                            [3, 'importAnimationSupported']
                        ],
                        [1, ''],
                        [1, 'is-disabled']
                    ]
                ])
                Z([3, 'animated'])
                Z([3, '动态素材'])
                Z(z[169])
                Z(z[170])
                Z([3, '基础精灵图'])
                Z([3, 'chooseImportImage'])
                Z([3, 'import-upload-card'])
                Z([3, 'base'])
                Z([
                    [7],
                    [3, 'importBasePath']
                ])
                Z([3, 'import-preview'])
                Z(z[18])
                Z(z[19])
                Z(z[467])
                Z(z[247])
                Z([3, '点击上传基础精灵图'])
                Z([
                    [2, '==='],
                    [
                        [7],
                        [3, 'importMode']
                    ],
                    [1, 'animated']
                ])
                Z(z[169])
                Z(z[170])
                Z([3, '动画精灵图'])
                Z(z[464])
                Z(z[465])
                Z([3, 'animate'])
                Z([
                    [7],
                    [3, 'importAnimatePath']
                ])
                Z(z[468])
                Z(z[18])
                Z(z[19])
                Z(z[481])
                Z(z[247])
                Z([3, '点击上传横向动画精灵图'])
                Z([3, 'import-frame-row'])
                Z(z[247])
                Z([3, '动画帧数'])
                Z([3, 'onImportFrameInput'])
                Z([3, 'number'])
                Z([
                    [7],
                    [3, 'importFrameCount']
                ])
                Z([3, 'text-hint import-tip'])
                Z([a, [3, '\n          '],
                    [
                        [2, '?:'],
                        [
                            [2, '==='],
                            [
                                [7],
                                [3, 'importMode']
                            ],
                            [1, 'animated']
                        ],
                        [1, '动态素材需要基础图和横向排列的动画图，帧数会按尺寸自动推断。'],
                        [1, '导入后会保存在本地收藏中。请尽量使用符合精灵图规格的图片，例如 700x840。']
                    ],
                    [3, '\n        ']
                ])
                Z([3, 'action-row import-actions'])
                Z([3, 'resetImportForm'])
                Z([3, '重置'])
                Z([3, 'confirmImportAsset'])
                Z([
                    [2, '?:'],
                    [
                        [7],
                        [3, 'importSaving']
                    ],
                    [1, '导入中...'],
                    [1, '导入']
                ])
                Z(z[130])
                Z([3, 'height:24rpx;'])
                Z([a, [3, 'custom-toast '],
                    [
                        [2, '?:'],
                        [
                            [7],
                            [3, 'showToast']
                        ],
                        [1, 'show'],
                        [1, '']
                    ]
                ])
                Z([
                    [2, '==='],
                    [
                        [7],
                        [3, 'toastType']
                    ],
                    [1, 'loading']
                ])
                Z([3, 'toast-spinner'])
                Z([a, [
                    [7],
                    [3, 'toastMessage']
                ]])
            })(__WXML_GLOBAL__.ops_cached.$gwx_XC_0_4);
            return __WXML_GLOBAL__.ops_cached.$gwx_XC_0_4
        }
        __WXML_GLOBAL__.ops_set.$gwx_XC_0 = z;
        __WXML_GLOBAL__.ops_init.$gwx_XC_0 = true;
        var x = ['./components/item-thumb/item-thumb.wxml', './components/pixel-ui/pixel-button/index.wxml', './components/pixel-ui/pixel-panel/index.wxml', './pages/outfit/outfit.wxml', './catalog-body.wxml'];
        d_[x[0]] = {}
        var m0 = function(e, s, r, gg) {
            var z = gz$gwx_XC_0_1()
            var bCF = _n('view')
            _rz(z, bCF, 'class', 0, e, s, gg)
            var oDF = _v()
            _(bCF, oDF)
            if (_oz(z, 1, e, s, gg)) {
                oDF.wxVkey = 1
                var fGF = _mz(z, 'image', ['lazyLoad', -1, 'class', 2, 'mode', 1, 'referrerPolicy', 2, 'src', 3], [], e, s, gg)
                _(oDF, fGF)
            } else if (_oz(z, 6, e, s, gg)) {
                oDF.wxVkey = 2
                var cHF = _mz(z, 'view', ['class', 7, 'style', 1], [], e, s, gg)
                var hIF = _v()
                _(cHF, hIF)
                var oJF = function(oLF, cKF, lMF, gg) {
                    var tOF = _mz(z, 'view', ['class', 11, 'style', 1], [], oLF, cKF, gg)
                    var ePF = _mz(z, 'image', ['class', 13, 'mode', 1, 'referrerPolicy', 2, 'src', 3, 'style', 4], [], oLF, cKF, gg)
                    _(tOF, ePF)
                    _(lMF, tOF)
                    return lMF
                }
                hIF.wxXCkey = 2
                _2z(z, 9, oJF, e, s, gg, hIF, 'item', 'index', 'index')
                _(oDF, cHF)
            } else if (_oz(z, 18, e, s, gg)) {
                oDF.wxVkey = 3
                var bQF = _mz(z, 'view', ['class', 19, 'style', 1], [], e, s, gg)
                var oRF = _v()
                _(bQF, oRF)
                var xSF = function(fUF, oTF, cVF, gg) {
                    var oXF = _mz(z, 'view', ['class', 23, 'style', 1], [], fUF, oTF, gg)
                    _(cVF, oXF)
                    return cVF
                }
                oRF.wxXCkey = 2
                _2z(z, 21, xSF, e, s, gg, oRF, 'item', 'index', 'index')
                _(oDF, bQF)
            }
            var xEF = _v()
            _(bCF, xEF)
            if (_oz(z, 25, e, s, gg)) {
                xEF.wxVkey = 1
                var cYF = _n('view')
                _rz(z, cYF, 'class', 26, e, s, gg)
                var oZF = _mz(z, 'image', ['class', 27, 'mode', 1, 'src', 2], [], e, s, gg)
                _(cYF, oZF)
                _(xEF, cYF)
            }
            var oFF = _v()
            _(bCF, oFF)
            if (_oz(z, 30, e, s, gg)) {
                oFF.wxVkey = 1
                var l1F = _n('view')
                _rz(z, l1F, 'class', 31, e, s, gg)
                _(oFF, l1F)
            }
            oDF.wxXCkey = 1
            xEF.wxXCkey = 1
            oFF.wxXCkey = 1
            _(r, bCF)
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
        var m1 = function(e, s, r, gg) {
            var z = gz$gwx_XC_0_2()
            var t3F = _mz(z, 'button', ['bindtap', 0, 'class', 1, 'disabled', 1, 'hoverClass', 2, 'style', 3], [], e, s, gg)
            var e4F = _v()
            _(t3F, e4F)
            if (_oz(z, 5, e, s, gg)) {
                e4F.wxVkey = 1
                var o6F = _n('view')
                _rz(z, o6F, 'class', 6, e, s, gg)
                _(e4F, o6F)
            }
            var x7F = _n('slot')
            _(t3F, x7F)
            var b5F = _v()
            _(t3F, b5F)
            if (_oz(z, 7, e, s, gg)) {
                b5F.wxVkey = 1
                var o8F = _n('text')
                _rz(z, o8F, 'class', 8, e, s, gg)
                var f9F = _oz(z, 9, e, s, gg)
                _(o8F, f9F)
                _(b5F, o8F)
            }
            e4F.wxXCkey = 1
            b5F.wxXCkey = 1
            _(r, t3F)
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
            var z = gz$gwx_XC_0_3()
            var hAG = _mz(z, 'view', ['class', 0, 'style', 1], [], e, s, gg)
            var oBG = _n('slot')
            _(hAG, oBG)
            _(r, hAG)
            return r
        }
        e_[x[2]] = {
            f: m2,
            j: [],
            i: [],
            ti: [],
            ic: []
        }
        d_[x[3]] = {}
        var m3 = function(e, s, r, gg) {
            var z = gz$gwx_XC_0_4()
            var oDG = _mz(z, 'view', ['class', 0, 'style', 1], [], e, s, gg)
            var tGG = _mz(z, 'view', ['class', 2, 'style', 1], [], e, s, gg)
            var eHG = _mz(z, 'view', ['class', 4, 'id', 1, 'style', 2], [], e, s, gg)
            var bIG = _v()
            _(eHG, bIG)
            if (_oz(z, 7, e, s, gg)) {
                bIG.wxVkey = 1
                var xKG = _mz(z, 'view', ['class', 8, 'id', 1], [], e, s, gg)
                var fMG = _mz(z, 'view', ['class', 10, 'style', 1], [], e, s, gg)
                var cNG = _v()
                _(fMG, cNG)
                var hOG = function(cQG, oPG, oRG, gg) {
                    var aTG = _mz(z, 'view', ['class', 14, 'style', 1], [], cQG, oPG, gg)
                    _(oRG, aTG)
                    return oRG
                }
                cNG.wxXCkey = 2
                _2z(z, 12, hOG, e, s, gg, cNG, 'item', 'index', 'index')
                _(xKG, fMG)
                var oLG = _v()
                _(xKG, oLG)
                if (_oz(z, 16, e, s, gg)) {
                    oLG.wxVkey = 1
                    var tUG = _mz(z, 'image', ['class', 17, 'mode', 1, 'referrerPolicy', 2, 'src', 3], [], e, s, gg)
                    _(oLG, tUG)
                }
                oLG.wxXCkey = 1
                _(bIG, xKG)
            }
            var eVG = _mz(z, 'canvas', ['class', 21, 'id', 1, 'type', 2], [], e, s, gg)
            _(eHG, eVG)
            var bWG = _mz(z, 'view', ['catchtap', 24, 'class', 1], [], e, s, gg)
            var oXG = _mz(z, 'view', ['ariaLabel', 26, 'catchtap', 1, 'class', 2], [], e, s, gg)
            var xYG = _mz(z, 't-icon', ['color', 29, 'name', 1, 'size', 2], [], e, s, gg)
            _(oXG, xYG)
            _(bWG, oXG)
            var oZG = _mz(z, 'view', ['ariaLabel', 32, 'catchtap', 1, 'class', 2], [], e, s, gg)
            var f1G = _mz(z, 't-icon', ['color', 35, 'name', 1, 'size', 2], [], e, s, gg)
            _(oZG, f1G)
            _(bWG, oZG)
            _(eHG, bWG)
            var oJG = _v()
            _(eHG, oJG)
            if (_oz(z, 38, e, s, gg)) {
                oJG.wxVkey = 1
                var c2G = _mz(z, 'view', ['catchtap', 39, 'class', 1], [], e, s, gg)
                var h3G = _mz(z, 'view', ['ariaLabel', 41, 'catchtap', 1, 'class', 2], [], e, s, gg)
                var o4G = _mz(z, 't-icon', ['color', 44, 'name', 1, 'size', 2], [], e, s, gg)
                _(h3G, o4G)
                _(c2G, h3G)
                var c5G = _mz(z, 'view', ['ariaLabel', 47, 'catchtap', 1, 'class', 2], [], e, s, gg)
                var o6G = _mz(z, 't-icon', ['color', 50, 'name', 1, 'size', 2], [], e, s, gg)
                _(c5G, o6G)
                _(c2G, c5G)
                _(oJG, c2G)
            }
            bIG.wxXCkey = 1
            oJG.wxXCkey = 1
            oJG.wxXCkey = 3
            _(tGG, eHG)
            var l7G = _n('view')
            _rz(z, l7G, 'class', 53, e, s, gg)
            var a8G = _n('view')
            _rz(z, a8G, 'class', 54, e, s, gg)
            var t9G = _n('view')
            _rz(z, t9G, 'class', 55, e, s, gg)
            var e0G = _mz(z, 'view', ['bindtap', 56, 'class', 1, 'data-gender', 2], [], e, s, gg)
            var bAH = _oz(z, 59, e, s, gg)
            _(e0G, bAH)
            _(t9G, e0G)
            var oBH = _mz(z, 'view', ['bindtap', 60, 'class', 1, 'data-gender', 2], [], e, s, gg)
            var xCH = _oz(z, 63, e, s, gg)
            _(oBH, xCH)
            _(t9G, oBH)
            _(a8G, t9G)
            var oDH = _n('view')
            _rz(z, oDH, 'class', 64, e, s, gg)
            var fEH = _mz(z, 'view', ['catchtap', 65, 'class', 1], [], e, s, gg)
            var cFH = _oz(z, 67, e, s, gg)
            _(fEH, cFH)
            _(oDH, fEH)
            var hGH = _mz(z, 'view', ['catchtap', 68, 'class', 1], [], e, s, gg)
            var oHH = _oz(z, 70, e, s, gg)
            _(hGH, oHH)
            _(oDH, hGH)
            _(a8G, oDH)
            _(l7G, a8G)
            _(tGG, l7G)
            var cIH = _mz(z, 'view', ['class', 71, 'style', 1], [], e, s, gg)
            var oJH = e_[x[3]].j
            _ic(x[4], e_, x[3], e, s, cIH, gg);
            oJH.pop()
            _(tGG, cIH)
            _(oDG, tGG)
            var lKH = _mz(z, 'pixel-sheet', ['bind:close', 73, 'height', 1, 'show', 2, 'title', 3], [], e, s, gg)
            var aLH = _n('view')
            _rz(z, aLH, 'class', 77, e, s, gg)
            var tMH = _n('view')
            _rz(z, tMH, 'class', 78, e, s, gg)
            var eNH = _mz(z, 'pixel-button', ['bind:tap', 79, 'size', 1, 'text', 2], [], e, s, gg)
            _(tMH, eNH)
            _(aLH, tMH)
            var bOH = _mz(z, 'scroll-view', ['scrollY', -1, 'class', 82], [], e, s, gg)
            var oPH = _v()
            _(bOH, oPH)
            if (_oz(z, 83, e, s, gg)) {
                oPH.wxVkey = 1
                var xQH = _n('view')
                _rz(z, xQH, 'class', 84, e, s, gg)
                var oRH = _oz(z, 85, e, s, gg)
                _(xQH, oRH)
                _(oPH, xQH)
            }
            var fSH = _v()
            _(bOH, fSH)
            var cTH = function(oVH, hUH, cWH, gg) {
                var lYH = _n('view')
                _rz(z, lYH, 'class', 88, oVH, hUH, gg)
                var aZH = _n('view')
                _rz(z, aZH, 'class', 89, oVH, hUH, gg)
                var t1H = _n('text')
                _rz(z, t1H, 'class', 90, oVH, hUH, gg)
                var e2H = _oz(z, 91, oVH, hUH, gg)
                _(t1H, e2H)
                _(aZH, t1H)
                var b3H = _n('text')
                _rz(z, b3H, 'class', 92, oVH, hUH, gg)
                var o4H = _oz(z, 93, oVH, hUH, gg)
                _(b3H, o4H)
                _(aZH, b3H)
                _(lYH, aZH)
                var x5H = _mz(z, 'view', ['bindtap', 94, 'class', 1, 'data-category', 2], [], oVH, hUH, gg)
                var o6H = _oz(z, 97, oVH, hUH, gg)
                _(x5H, o6H)
                _(lYH, x5H)
                _(cWH, lYH)
                return cWH
            }
            fSH.wxXCkey = 2
            _2z(z, 86, cTH, e, s, gg, fSH, 'item', 'index', 'category')
            oPH.wxXCkey = 1
            _(aLH, bOH)
            _(lKH, aLH)
            _(oDG, lKH)
            var f7H = _mz(z, 'pixel-sheet', ['bind:close', 98, 'height', 1, 'show', 2, 'title', 3], [], e, s, gg)
            var c8H = _n('view')
            _rz(z, c8H, 'class', 102, e, s, gg)
            var o0H = _n('view')
            _rz(z, o0H, 'class', 103, e, s, gg)
            var oBI = _mz(z, 'pixel-button', ['bind:tap', 104, 'size', 1, 'text', 2], [], e, s, gg)
            _(o0H, oBI)
            var cAI = _v()
            _(o0H, cAI)
            if (_oz(z, 107, e, s, gg)) {
                cAI.wxVkey = 1
                var lCI = _mz(z, 'pixel-button', ['bind:tap', 108, 'size', 1, 'text', 2], [], e, s, gg)
                _(cAI, lCI)
            }
            cAI.wxXCkey = 1
            cAI.wxXCkey = 3
            _(c8H, o0H)
            var aDI = _mz(z, 'scroll-view', ['scrollX', -1, 'class', 111], [], e, s, gg)
            var tEI = _mz(z, 'view', ['bindtap', 112, 'class', 1, 'data-folder', 2], [], e, s, gg)
            var eFI = _oz(z, 115, e, s, gg)
            _(tEI, eFI)
            _(aDI, tEI)
            var bGI = _v()
            _(aDI, bGI)
            var oHI = function(oJI, xII, fKI, gg) {
                var hMI = _mz(z, 'view', ['bindtap', 118, 'class', 1, 'data-folder', 2], [], oJI, xII, gg)
                var oNI = _oz(z, 121, oJI, xII, gg)
                _(hMI, oNI)
                _(fKI, hMI)
                return fKI
            }
            bGI.wxXCkey = 2
            _2z(z, 116, oHI, e, s, gg, bGI, 'item', 'index', '*this')
            _(c8H, aDI)
            var h9H = _v()
            _(c8H, h9H)
            if (_oz(z, 122, e, s, gg)) {
                h9H.wxVkey = 1
                var cOI = _n('view')
                _rz(z, cOI, 'class', 123, e, s, gg)
                var oPI = _mz(z, 'pixel-input', ['bind:input', 124, 'placeholder', 1, 'value', 2], [], e, s, gg)
                _(cOI, oPI)
                var lQI = _mz(z, 'pixel-button', ['bind:tap', 127, 'size', 1, 'text', 2, 'variant', 3], [], e, s, gg)
                _(cOI, lQI)
                _(h9H, cOI)
            }
            var aRI = _n('view')
            _rz(z, aRI, 'class', 131, e, s, gg)
            var tSI = _mz(z, 'pixel-input', ['bind:input', 132, 'placeholder', 1, 'value', 2], [], e, s, gg)
            _(aRI, tSI)
            var eTI = _mz(z, 'pixel-button', ['bind:tap', 135, 'size', 1, 'text', 2, 'variant', 3], [], e, s, gg)
            _(aRI, eTI)
            _(c8H, aRI)
            var bUI = _mz(z, 'scroll-view', ['scrollY', -1, 'class', 139], [], e, s, gg)
            var oVI = _v()
            _(bUI, oVI)
            if (_oz(z, 140, e, s, gg)) {
                oVI.wxVkey = 1
                var xWI = _n('view')
                _rz(z, xWI, 'class', 141, e, s, gg)
                var oXI = _oz(z, 142, e, s, gg)
                _(xWI, oXI)
                _(oVI, xWI)
            }
            var fYI = _v()
            _(bUI, fYI)
            var cZI = function(o2I, h1I, c3I, gg) {
                var l5I = _n('view')
                _rz(z, l5I, 'class', 145, o2I, h1I, gg)
                var a6I = _mz(z, 'view', ['bindtap', 146, 'class', 1, 'data-id', 2], [], o2I, h1I, gg)
                var t7I = _n('view')
                _rz(z, t7I, 'class', 149, o2I, h1I, gg)
                var e8I = _oz(z, 150, o2I, h1I, gg)
                _(t7I, e8I)
                _(a6I, t7I)
                var b9I = _n('view')
                _rz(z, b9I, 'class', 151, o2I, h1I, gg)
                var o0I = _oz(z, 152, o2I, h1I, gg)
                _(b9I, o0I)
                _(a6I, b9I)
                _(l5I, a6I)
                var xAJ = _n('view')
                _rz(z, xAJ, 'class', 153, o2I, h1I, gg)
                var oBJ = _mz(z, 'view', ['catchtap', 154, 'class', 1, 'data-id', 2], [], o2I, h1I, gg)
                var fCJ = _oz(z, 157, o2I, h1I, gg)
                _(oBJ, fCJ)
                _(xAJ, oBJ)
                var cDJ = _mz(z, 'view', ['catchtap', 158, 'class', 1, 'data-id', 2], [], o2I, h1I, gg)
                var hEJ = _oz(z, 161, o2I, h1I, gg)
                _(cDJ, hEJ)
                _(xAJ, cDJ)
                _(l5I, xAJ)
                _(c3I, l5I)
                return c3I
            }
            fYI.wxXCkey = 2
            _2z(z, 143, cZI, e, s, gg, fYI, 'item', 'index', 'id')
            oVI.wxXCkey = 1
            _(c8H, bUI)
            h9H.wxXCkey = 1
            h9H.wxXCkey = 3
            _(f7H, c8H)
            _(oDG, f7H)
            var oFJ = _mz(z, 'pixel-sheet', ['bind:close', 162, 'height', 1, 'show', 2, 'title', 3], [], e, s, gg)
            var cGJ = _n('view')
            _rz(z, cGJ, 'class', 166, e, s, gg)
            var oHJ = _mz(z, 'scroll-view', ['scrollY', -1, 'class', 167, 'style', 1], [], e, s, gg)
            var lIJ = _n('view')
            _rz(z, lIJ, 'class', 169, e, s, gg)
            var aJJ = _n('text')
            _rz(z, aJJ, 'class', 170, e, s, gg)
            var tKJ = _oz(z, 171, e, s, gg)
            _(aJJ, tKJ)
            _(lIJ, aJJ)
            var eLJ = _n('view')
            _rz(z, eLJ, 'class', 172, e, s, gg)
            var bMJ = _mz(z, 'view', ['bindtap', 173, 'class', 1, 'data-gender', 2], [], e, s, gg)
            var oNJ = _oz(z, 176, e, s, gg)
            _(bMJ, oNJ)
            _(eLJ, bMJ)
            var xOJ = _mz(z, 'view', ['bindtap', 177, 'class', 1, 'data-gender', 2], [], e, s, gg)
            var oPJ = _oz(z, 180, e, s, gg)
            _(xOJ, oPJ)
            _(eLJ, xOJ)
            _(lIJ, eLJ)
            _(oHJ, lIJ)
            var fQJ = _n('view')
            _rz(z, fQJ, 'class', 181, e, s, gg)
            var cRJ = _n('text')
            _rz(z, cRJ, 'class', 182, e, s, gg)
            var hSJ = _oz(z, 183, e, s, gg)
            _(cRJ, hSJ)
            _(fQJ, cRJ)
            var oTJ = _n('view')
            _rz(z, oTJ, 'class', 184, e, s, gg)
            var cUJ = _mz(z, 'view', ['bindtap', 185, 'class', 1, 'data-color', 2], [], e, s, gg)
            _(oTJ, cUJ)
            var oVJ = _mz(z, 'view', ['bindtap', 188, 'class', 1, 'data-color', 2], [], e, s, gg)
            _(oTJ, oVJ)
            var lWJ = _mz(z, 'view', ['bindtap', 191, 'class', 1, 'data-color', 2], [], e, s, gg)
            _(oTJ, lWJ)
            var aXJ = _mz(z, 'view', ['bindtap', 194, 'class', 1, 'data-color', 2], [], e, s, gg)
            _(oTJ, aXJ)
            _(fQJ, oTJ)
            _(oHJ, fQJ)
            var tYJ = _n('view')
            _rz(z, tYJ, 'class', 197, e, s, gg)
            var eZJ = _n('text')
            _rz(z, eZJ, 'class', 198, e, s, gg)
            var b1J = _oz(z, 199, e, s, gg)
            _(eZJ, b1J)
            _(tYJ, eZJ)
            var o2J = _mz(z, 'view', ['class', 200, 'style', 1], [], e, s, gg)
            var x3J = _mz(z, 'view', ['bindtap', 202, 'class', 1, 'data-part', 2], [], e, s, gg)
            var o4J = _oz(z, 205, e, s, gg)
            _(x3J, o4J)
            _(o2J, x3J)
            var f5J = _mz(z, 'view', ['bindtap', 206, 'class', 1, 'data-part', 2], [], e, s, gg)
            var c6J = _oz(z, 209, e, s, gg)
            _(f5J, c6J)
            _(o2J, f5J)
            var h7J = _mz(z, 'view', ['bindtap', 210, 'class', 1, 'data-part', 2], [], e, s, gg)
            var o8J = _oz(z, 213, e, s, gg)
            _(h7J, o8J)
            _(o2J, h7J)
            _(tYJ, o2J)
            var c9J = _mz(z, 'view', ['class', 214, 'style', 1], [], e, s, gg)
            var o0J = _mz(z, 'view', ['bindtap', 216, 'class', 1, 'data-template', 2], [], e, s, gg)
            var lAK = _oz(z, 219, e, s, gg)
            _(o0J, lAK)
            _(c9J, o0J)
            var aBK = _mz(z, 'view', ['bindtap', 220, 'class', 1, 'data-template', 2], [], e, s, gg)
            var tCK = _oz(z, 223, e, s, gg)
            _(aBK, tCK)
            _(c9J, aBK)
            _(tYJ, c9J)
            var eDK = _n('text')
            _rz(z, eDK, 'class', 224, e, s, gg)
            var bEK = _oz(z, 225, e, s, gg)
            _(eDK, bEK)
            _(tYJ, eDK)
            var oFK = _n('view')
            _rz(z, oFK, 'class', 226, e, s, gg)
            var xGK = _mz(z, 'view', ['bindtap', 227, 'class', 1, 'data-mode', 2], [], e, s, gg)
            var oHK = _oz(z, 230, e, s, gg)
            _(xGK, oHK)
            _(oFK, xGK)
            var fIK = _mz(z, 'view', ['bindtap', 231, 'class', 1, 'data-mode', 2], [], e, s, gg)
            var cJK = _oz(z, 234, e, s, gg)
            _(fIK, cJK)
            _(oFK, fIK)
            _(tYJ, oFK)
            _(oHJ, tYJ)
            var hKK = _n('view')
            _rz(z, hKK, 'class', 235, e, s, gg)
            var oLK = _n('text')
            _rz(z, oLK, 'class', 236, e, s, gg)
            var cMK = _oz(z, 237, e, s, gg)
            _(oLK, cMK)
            _(hKK, oLK)
            var oNK = _n('view')
            _rz(z, oNK, 'class', 238, e, s, gg)
            var lOK = _mz(z, 'view', ['bindtap', 239, 'class', 1, 'data-quality', 2], [], e, s, gg)
            var aPK = _oz(z, 242, e, s, gg)
            _(lOK, aPK)
            _(oNK, lOK)
            var tQK = _mz(z, 'view', ['bindtap', 243, 'class', 1, 'data-quality', 2], [], e, s, gg)
            var eRK = _oz(z, 246, e, s, gg)
            _(tQK, eRK)
            _(oNK, tQK)
            _(hKK, oNK)
            var bSK = _n('text')
            _rz(z, bSK, 'class', 247, e, s, gg)
            var oTK = _oz(z, 248, e, s, gg)
            _(bSK, oTK)
            _(hKK, bSK)
            _(oHJ, hKK)
            var xUK = _n('view')
            _rz(z, xUK, 'class', 249, e, s, gg)
            var oVK = _n('text')
            _rz(z, oVK, 'class', 250, e, s, gg)
            var fWK = _oz(z, 251, e, s, gg)
            _(oVK, fWK)
            _(xUK, oVK)
            var cXK = _mz(z, 'pixel-button', ['block', -1, 'bind:tap', 252, 'text', 1, 'variant', 2], [], e, s, gg)
            _(xUK, cXK)
            _(oHJ, xUK)
            var hYK = _n('view')
            _rz(z, hYK, 'style', 255, e, s, gg)
            _(oHJ, hYK)
            _(cGJ, oHJ)
            _(oFJ, cGJ)
            _(oDG, oFJ)
            var oZK = _mz(z, 'pixel-sheet', ['bind:close', 256, 'height', 1, 'show', 2, 'title', 3], [], e, s, gg)
            var c1K = _n('view')
            _rz(z, c1K, 'class', 260, e, s, gg)
            var o2K = _n('view')
            _rz(z, o2K, 'class', 261, e, s, gg)
            var l3K = _mz(z, 'view', ['bindtap', 262, 'class', 1, 'data-tab', 2], [], e, s, gg)
            var a4K = _oz(z, 265, e, s, gg)
            _(l3K, a4K)
            _(o2K, l3K)
            var t5K = _mz(z, 'view', ['bindtap', 266, 'class', 1, 'data-tab', 2], [], e, s, gg)
            var e6K = _oz(z, 269, e, s, gg)
            _(t5K, e6K)
            _(o2K, t5K)
            var b7K = _mz(z, 'view', ['bindtap', 270, 'class', 1, 'data-tab', 2], [], e, s, gg)
            var o8K = _oz(z, 273, e, s, gg)
            _(b7K, o8K)
            _(o2K, b7K)
            _(c1K, o2K)
            var x9K = _mz(z, 'scroll-view', ['scrollY', -1, 'class', 274, 'style', 1], [], e, s, gg)
            var o0K = _v()
            _(x9K, o0K)
            if (_oz(z, 276, e, s, gg)) {
                o0K.wxVkey = 1
                var hCL = _n('view')
                _rz(z, hCL, 'class', 277, e, s, gg)
                var cEL = _n('view')
                _rz(z, cEL, 'class', 278, e, s, gg)
                var oFL = _oz(z, 279, e, s, gg)
                _(cEL, oFL)
                _(hCL, cEL)
                var lGL = _n('view')
                _rz(z, lGL, 'class', 280, e, s, gg)
                var aHL = _mz(z, 'view', ['bindtap', 281, 'class', 1, 'data-item', 2], [], e, s, gg)
                var tIL = _n('text')
                _rz(z, tIL, 'class', 284, e, s, gg)
                var eJL = _oz(z, 285, e, s, gg)
                _(tIL, eJL)
                _(aHL, tIL)
                _(lGL, aHL)
                var bKL = _v()
                _(lGL, bKL)
                var oLL = function(oNL, xML, fOL, gg) {
                    var hQL = _mz(z, 'view', ['bindtap', 288, 'class', 1, 'data-item', 2], [], oNL, xML, gg)
                    var oRL = _mz(z, 'item-thumb', ['class', 291, 'gender', 1, 'name', 2, 'quality', 3, 'renderHints', 4, 'scale', 5, 'type', 6], [], oNL, xML, gg)
                    _(hQL, oRL)
                    _(fOL, hQL)
                    return fOL
                }
                bKL.wxXCkey = 4
                _2z(z, 286, oLL, e, s, gg, bKL, 'item', 'index', 'fileName')
                _(hCL, lGL)
                var oDL = _v()
                _(hCL, oDL)
                if (_oz(z, 298, e, s, gg)) {
                    oDL.wxVkey = 1
                    var cSL = _n('view')
                    _rz(z, cSL, 'class', 299, e, s, gg)
                    var oTL = _mz(z, 'view', ['bindtap', 300, 'class', 1], [], e, s, gg)
                    var lUL = _oz(z, 302, e, s, gg)
                    _(oTL, lUL)
                    _(cSL, oTL)
                    var aVL = _n('text')
                    _rz(z, aVL, 'class', 303, e, s, gg)
                    var tWL = _oz(z, 304, e, s, gg)
                    _(aVL, tWL)
                    _(cSL, aVL)
                    var eXL = _mz(z, 'view', ['bindtap', 305, 'class', 1], [], e, s, gg)
                    var bYL = _oz(z, 307, e, s, gg)
                    _(eXL, bYL)
                    _(cSL, eXL)
                    _(oDL, cSL)
                }
                oDL.wxXCkey = 1
                _(o0K, hCL)
            }
            var fAL = _v()
            _(x9K, fAL)
            if (_oz(z, 308, e, s, gg)) {
                fAL.wxVkey = 1
                var oZL = _n('view')
                _rz(z, oZL, 'class', 309, e, s, gg)
                var x1L = _n('view')
                _rz(z, x1L, 'class', 310, e, s, gg)
                var o2L = _n('text')
                _rz(z, o2L, 'class', 311, e, s, gg)
                var f3L = _oz(z, 312, e, s, gg)
                _(o2L, f3L)
                _(x1L, o2L)
                var c4L = _n('text')
                _rz(z, c4L, 'class', 313, e, s, gg)
                var h5L = _oz(z, 314, e, s, gg)
                _(c4L, h5L)
                _(x1L, c4L)
                _(oZL, x1L)
                var o6L = _n('view')
                _rz(z, o6L, 'class', 315, e, s, gg)
                var c7L = _v()
                _(o6L, c7L)
                var o8L = function(a0L, l9L, tAM, gg) {
                    var bCM = _mz(z, 'view', ['bindtap', 318, 'class', 1, 'data-val', 2], [], a0L, l9L, gg)
                    var oDM = _oz(z, 321, a0L, l9L, gg)
                    _(bCM, oDM)
                    _(tAM, bCM)
                    return tAM
                }
                c7L.wxXCkey = 2
                _2z(z, 316, o8L, e, s, gg, c7L, 'item', 'index', 'val')
                _(oZL, o6L)
                _(fAL, oZL)
            }
            var cBL = _v()
            _(x9K, cBL)
            if (_oz(z, 322, e, s, gg)) {
                cBL.wxVkey = 1
                var xEM = _n('view')
                _rz(z, xEM, 'class', 323, e, s, gg)
                var oFM = _n('view')
                _rz(z, oFM, 'class', 324, e, s, gg)
                var fGM = _n('text')
                _rz(z, fGM, 'class', 325, e, s, gg)
                var cHM = _oz(z, 326, e, s, gg)
                _(fGM, cHM)
                _(oFM, fGM)
                var hIM = _n('text')
                _rz(z, hIM, 'class', 327, e, s, gg)
                var oJM = _oz(z, 328, e, s, gg)
                _(hIM, oJM)
                _(oFM, hIM)
                _(xEM, oFM)
                var cKM = _n('view')
                _rz(z, cKM, 'class', 329, e, s, gg)
                var oLM = _v()
                _(cKM, oLM)
                var lMM = function(tOM, aNM, ePM, gg) {
                    var oRM = _mz(z, 'view', ['bindtap', 332, 'class', 1, 'data-val', 2], [], tOM, aNM, gg)
                    var xSM = _oz(z, 335, tOM, aNM, gg)
                    _(oRM, xSM)
                    _(ePM, oRM)
                    return ePM
                }
                oLM.wxXCkey = 2
                _2z(z, 330, lMM, e, s, gg, oLM, 'item', 'index', 'val')
                _(xEM, cKM)
                _(cBL, xEM)
            }
            var oTM = _n('view')
            _rz(z, oTM, 'style', 336, e, s, gg)
            _(x9K, oTM)
            o0K.wxXCkey = 1
            o0K.wxXCkey = 3
            fAL.wxXCkey = 1
            cBL.wxXCkey = 1
            _(c1K, x9K)
            _(oZK, c1K)
            _(oDG, oZK)
            var fUM = _mz(z, 'pixel-sheet', ['bind:close', 337, 'height', 1, 'show', 2, 'title', 3], [], e, s, gg)
            var cVM = _n('view')
            _rz(z, cVM, 'class', 341, e, s, gg)
            var hWM = _n('view')
            _rz(z, hWM, 'class', 342, e, s, gg)
            var cYM = _n('view')
            _rz(z, cYM, 'class', 343, e, s, gg)
            var oZM = _n('text')
            _rz(z, oZM, 'class', 344, e, s, gg)
            var l1M = _oz(z, 345, e, s, gg)
            _(oZM, l1M)
            _(cYM, oZM)
            var a2M = _n('view')
            _rz(z, a2M, 'class', 346, e, s, gg)
            var t3M = _mz(z, 'view', ['bindtap', 347, 'class', 1, 'data-region', 2], [], e, s, gg)
            var e4M = _oz(z, 350, e, s, gg)
            _(t3M, e4M)
            _(a2M, t3M)
            var b5M = _mz(z, 'view', ['bindtap', 351, 'class', 1, 'data-region', 2], [], e, s, gg)
            var o6M = _oz(z, 354, e, s, gg)
            _(b5M, o6M)
            _(a2M, b5M)
            var x7M = _mz(z, 'view', ['bindtap', 355, 'class', 1, 'data-region', 2], [], e, s, gg)
            var o8M = _oz(z, 358, e, s, gg)
            _(x7M, o8M)
            _(a2M, x7M)
            var f9M = _mz(z, 'view', ['bindtap', 359, 'class', 1, 'data-region', 2], [], e, s, gg)
            var c0M = _oz(z, 362, e, s, gg)
            _(f9M, c0M)
            _(a2M, f9M)
            _(cYM, a2M)
            _(hWM, cYM)
            var oXM = _v()
            _(hWM, oXM)
            if (_oz(z, 363, e, s, gg)) {
                oXM.wxVkey = 1
                var hAN = _n('view')
                _rz(z, hAN, 'class', 364, e, s, gg)
                var oBN = _mz(z, 'view', ['bindtap', 365, 'class', 1], [], e, s, gg)
                var cCN = _n('view')
                _rz(z, cCN, 'class', 367, e, s, gg)
                var oDN = _v()
                _(cCN, oDN)
                if (_oz(z, 368, e, s, gg)) {
                    oDN.wxVkey = 1
                    var lEN = _n('view')
                    _rz(z, lEN, 'class', 369, e, s, gg)
                    var aFN = _oz(z, 370, e, s, gg)
                    _(lEN, aFN)
                    _(oDN, lEN)
                }
                oDN.wxXCkey = 1
                _(oBN, cCN)
                var tGN = _n('text')
                _rz(z, tGN, 'class', 371, e, s, gg)
                var eHN = _oz(z, 372, e, s, gg)
                _(tGN, eHN)
                _(oBN, tGN)
                _(hAN, oBN)
                _(oXM, hAN)
            }
            var bIN = _n('view')
            _rz(z, bIN, 'class', 373, e, s, gg)
            var oJN = _mz(z, 'view', ['bindtap', 374, 'class', 1], [], e, s, gg)
            var xKN = _oz(z, 376, e, s, gg)
            _(oJN, xKN)
            _(bIN, oJN)
            _(hWM, bIN)
            oXM.wxXCkey = 1
            _(cVM, hWM)
            _(fUM, cVM)
            _(oDG, fUM)
            var lEG = _v()
            _(oDG, lEG)
            if (_oz(z, 377, e, s, gg)) {
                lEG.wxVkey = 1
                var oLN = _mz(z, 'view', ['catchtouchmove', 378, 'class', 1], [], e, s, gg)
                var fMN = _mz(z, 'view', ['catchtap', 380, 'class', 1], [], e, s, gg)
                _(oLN, fMN)
                var cNN = _mz(z, 'view', ['catchtap', 382, 'class', 1], [], e, s, gg)
                var hON = _n('view')
                _rz(z, hON, 'class', 384, e, s, gg)
                var oPN = _n('text')
                _rz(z, oPN, 'class', 385, e, s, gg)
                var cQN = _oz(z, 386, e, s, gg)
                _(oPN, cQN)
                _(hON, oPN)
                var oRN = _mz(z, 'view', ['catchtap', 387, 'class', 1], [], e, s, gg)
                var lSN = _oz(z, 389, e, s, gg)
                _(oRN, lSN)
                _(hON, oRN)
                _(cNN, hON)
                var aTN = _mz(z, 'pixel-input', ['bind:confirm', 390, 'bind:input', 1, 'confirmType', 2, 'maxlength', 3, 'placeholder', 4, 'value', 5], [], e, s, gg)
                _(cNN, aTN)
                var tUN = _n('view')
                _rz(z, tUN, 'class', 396, e, s, gg)
                var eVN = _n('view')
                _rz(z, eVN, 'class', 397, e, s, gg)
                var bWN = _mz(z, 'pixel-button', ['block', -1, 'bind:tap', 398, 'text', 1], [], e, s, gg)
                _(eVN, bWN)
                _(tUN, eVN)
                var oXN = _n('view')
                _rz(z, oXN, 'class', 400, e, s, gg)
                var xYN = _mz(z, 'pixel-button', ['block', -1, 'bind:tap', 401, 'text', 1, 'variant', 2], [], e, s, gg)
                _(oXN, xYN)
                _(tUN, oXN)
                _(cNN, tUN)
                _(oLN, cNN)
                _(lEG, oLN)
            }
            var aFG = _v()
            _(oDG, aFG)
            if (_oz(z, 404, e, s, gg)) {
                aFG.wxVkey = 1
                var oZN = _mz(z, 'view', ['catchtouchmove', 405, 'class', 1], [], e, s, gg)
                var f1N = _mz(z, 'view', ['catchtap', 407, 'class', 1], [], e, s, gg)
                _(oZN, f1N)
                var c2N = _mz(z, 'view', ['catchtap', 409, 'class', 1], [], e, s, gg)
                var h3N = _n('view')
                _rz(z, h3N, 'class', 411, e, s, gg)
                var o4N = _n('text')
                _rz(z, o4N, 'class', 412, e, s, gg)
                var c5N = _oz(z, 413, e, s, gg)
                _(o4N, c5N)
                _(h3N, o4N)
                _(c2N, h3N)
                var o6N = _n('view')
                _rz(z, o6N, 'class', 414, e, s, gg)
                var l7N = _oz(z, 415, e, s, gg)
                _(o6N, l7N)
                _(c2N, o6N)
                var a8N = _n('text')
                _rz(z, a8N, 'class', 416, e, s, gg)
                var t9N = _oz(z, 417, e, s, gg)
                _(a8N, t9N)
                _(c2N, a8N)
                var e0N = _n('view')
                _rz(z, e0N, 'class', 418, e, s, gg)
                var bAO = _n('view')
                _rz(z, bAO, 'class', 419, e, s, gg)
                var oBO = _mz(z, 'pixel-button', ['block', -1, 'bind:tap', 420, 'text', 1], [], e, s, gg)
                _(bAO, oBO)
                _(e0N, bAO)
                var xCO = _n('view')
                _rz(z, xCO, 'class', 422, e, s, gg)
                var oDO = _mz(z, 'pixel-button', ['block', -1, 'bind:tap', 423, 'text', 1, 'variant', 2], [], e, s, gg)
                _(xCO, oDO)
                _(e0N, xCO)
                _(c2N, e0N)
                _(oZN, c2N)
                _(aFG, oZN)
            }
            var fEO = _mz(z, 'pixel-sheet', ['bind:close', 426, 'height', 1, 'show', 2, 'title', 3], [], e, s, gg)
            var cFO = _n('view')
            _rz(z, cFO, 'class', 430, e, s, gg)
            var hGO = _mz(z, 'scroll-view', ['scrollY', -1, 'class', 431, 'style', 1], [], e, s, gg)
            var cIO = _n('view')
            _rz(z, cIO, 'class', 433, e, s, gg)
            var oJO = _n('text')
            _rz(z, oJO, 'class', 434, e, s, gg)
            var lKO = _oz(z, 435, e, s, gg)
            _(oJO, lKO)
            _(cIO, oJO)
            var aLO = _n('view')
            _rz(z, aLO, 'class', 436, e, s, gg)
            var tMO = _v()
            _(aLO, tMO)
            var eNO = function(oPO, bOO, xQO, gg) {
                var fSO = _mz(z, 'view', ['bindtap', 439, 'class', 1, 'data-id', 2], [], oPO, bOO, gg)
                var cTO = _oz(z, 442, oPO, bOO, gg)
                _(fSO, cTO)
                _(xQO, fSO)
                return xQO
            }
            tMO.wxXCkey = 2
            _2z(z, 437, eNO, e, s, gg, tMO, 'item', 'index', 'id')
            _(cIO, aLO)
            _(hGO, cIO)
            var hUO = _n('view')
            _rz(z, hUO, 'class', 443, e, s, gg)
            var oVO = _n('text')
            _rz(z, oVO, 'class', 444, e, s, gg)
            var cWO = _oz(z, 445, e, s, gg)
            _(oVO, cWO)
            _(hUO, oVO)
            var oXO = _mz(z, 'pixel-input', ['bind:input', 446, 'placeholder', 1, 'value', 2], [], e, s, gg)
            _(hUO, oXO)
            _(hGO, hUO)
            var lYO = _n('view')
            _rz(z, lYO, 'class', 449, e, s, gg)
            var aZO = _n('text')
            _rz(z, aZO, 'class', 450, e, s, gg)
            var t1O = _oz(z, 451, e, s, gg)
            _(aZO, t1O)
            _(lYO, aZO)
            var e2O = _n('view')
            _rz(z, e2O, 'class', 452, e, s, gg)
            var b3O = _mz(z, 'view', ['bindtap', 453, 'class', 1, 'data-mode', 2], [], e, s, gg)
            var o4O = _oz(z, 456, e, s, gg)
            _(b3O, o4O)
            _(e2O, b3O)
            var x5O = _mz(z, 'view', ['bindtap', 457, 'class', 1, 'data-mode', 2], [], e, s, gg)
            var o6O = _oz(z, 460, e, s, gg)
            _(x5O, o6O)
            _(e2O, x5O)
            _(lYO, e2O)
            _(hGO, lYO)
            var f7O = _n('view')
            _rz(z, f7O, 'class', 461, e, s, gg)
            var c8O = _n('text')
            _rz(z, c8O, 'class', 462, e, s, gg)
            var h9O = _oz(z, 463, e, s, gg)
            _(c8O, h9O)
            _(f7O, c8O)
            var o0O = _mz(z, 'view', ['bindtap', 464, 'class', 1, 'data-target', 2], [], e, s, gg)
            var cAP = _v()
            _(o0O, cAP)
            if (_oz(z, 467, e, s, gg)) {
                cAP.wxVkey = 1
                var oBP = _mz(z, 'image', ['class', 468, 'mode', 1, 'referrerPolicy', 2, 'src', 3], [], e, s, gg)
                _(cAP, oBP)
            } else {
                cAP.wxVkey = 2
                var lCP = _n('text')
                _rz(z, lCP, 'class', 472, e, s, gg)
                var aDP = _oz(z, 473, e, s, gg)
                _(lCP, aDP)
                _(cAP, lCP)
            }
            cAP.wxXCkey = 1
            _(f7O, o0O)
            _(hGO, f7O)
            var oHO = _v()
            _(hGO, oHO)
            if (_oz(z, 474, e, s, gg)) {
                oHO.wxVkey = 1
                var tEP = _n('view')
                _rz(z, tEP, 'class', 475, e, s, gg)
                var eFP = _n('text')
                _rz(z, eFP, 'class', 476, e, s, gg)
                var bGP = _oz(z, 477, e, s, gg)
                _(eFP, bGP)
                _(tEP, eFP)
                var oHP = _mz(z, 'view', ['bindtap', 478, 'class', 1, 'data-target', 2], [], e, s, gg)
                var xIP = _v()
                _(oHP, xIP)
                if (_oz(z, 481, e, s, gg)) {
                    xIP.wxVkey = 1
                    var oJP = _mz(z, 'image', ['class', 482, 'mode', 1, 'referrerPolicy', 2, 'src', 3], [], e, s, gg)
                    _(xIP, oJP)
                } else {
                    xIP.wxVkey = 2
                    var fKP = _n('text')
                    _rz(z, fKP, 'class', 486, e, s, gg)
                    var cLP = _oz(z, 487, e, s, gg)
                    _(fKP, cLP)
                    _(xIP, fKP)
                }
                xIP.wxXCkey = 1
                _(tEP, oHP)
                var hMP = _n('view')
                _rz(z, hMP, 'class', 488, e, s, gg)
                var oNP = _n('text')
                _rz(z, oNP, 'class', 489, e, s, gg)
                var cOP = _oz(z, 490, e, s, gg)
                _(oNP, cOP)
                _(hMP, oNP)
                var oPP = _mz(z, 'pixel-input', ['bind:input', 491, 'type', 1, 'value', 2], [], e, s, gg)
                _(hMP, oPP)
                _(tEP, hMP)
                _(oHO, tEP)
            }
            var lQP = _n('text')
            _rz(z, lQP, 'class', 494, e, s, gg)
            var aRP = _oz(z, 495, e, s, gg)
            _(lQP, aRP)
            _(hGO, lQP)
            var tSP = _n('view')
            _rz(z, tSP, 'class', 496, e, s, gg)
            var eTP = _mz(z, 'pixel-button', ['bind:tap', 497, 'text', 1], [], e, s, gg)
            _(tSP, eTP)
            var bUP = _mz(z, 'pixel-button', ['bind:tap', 499, 'text', 1, 'variant', 2], [], e, s, gg)
            _(tSP, bUP)
            _(hGO, tSP)
            var oVP = _n('view')
            _rz(z, oVP, 'style', 502, e, s, gg)
            _(hGO, oVP)
            oHO.wxXCkey = 1
            oHO.wxXCkey = 3
            _(cFO, hGO)
            _(fEO, cFO)
            _(oDG, fEO)
            var xWP = _n('view')
            _rz(z, xWP, 'class', 503, e, s, gg)
            var oXP = _v()
            _(xWP, oXP)
            if (_oz(z, 504, e, s, gg)) {
                oXP.wxVkey = 1
                var fYP = _n('view')
                _rz(z, fYP, 'class', 505, e, s, gg)
                _(oXP, fYP)
            }
            var cZP = _n('text')
            var h1P = _oz(z, 506, e, s, gg)
            _(cZP, h1P)
            _(xWP, cZP)
            oXP.wxXCkey = 1
            _(oDG, xWP)
            lEG.wxXCkey = 1
            lEG.wxXCkey = 3
            aFG.wxXCkey = 1
            aFG.wxXCkey = 3
            _(r, oDG)
            return r
        }
        e_[x[3]] = {
            f: m3,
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
                g = "$gwx_XC_0";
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
if (__vd_version_info__.delayedGwx || false) $gwx_XC_0();
if (__vd_version_info__.delayedGwx) __wxAppCode__['components/item-thumb/item-thumb.wxml'] = [$gwx_XC_0, './components/item-thumb/item-thumb.wxml'];
else __wxAppCode__['components/item-thumb/item-thumb.wxml'] = $gwx_XC_0('./components/item-thumb/item-thumb.wxml');
if (__vd_version_info__.delayedGwx) __wxAppCode__['components/pixel-ui/pixel-button/index.wxml'] = [$gwx_XC_0, './components/pixel-ui/pixel-button/index.wxml'];
else __wxAppCode__['components/pixel-ui/pixel-button/index.wxml'] = $gwx_XC_0('./components/pixel-ui/pixel-button/index.wxml');
if (__vd_version_info__.delayedGwx) __wxAppCode__['components/pixel-ui/pixel-panel/index.wxml'] = [$gwx_XC_0, './components/pixel-ui/pixel-panel/index.wxml'];
else __wxAppCode__['components/pixel-ui/pixel-panel/index.wxml'] = $gwx_XC_0('./components/pixel-ui/pixel-panel/index.wxml');
if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/outfit/outfit.wxml'] = [$gwx_XC_0, './pages/outfit/outfit.wxml'];
else __wxAppCode__['pages/outfit/outfit.wxml'] = $gwx_XC_0('./pages/outfit/outfit.wxml');

var noCss = typeof __vd_version_info__ !== 'undefined' && __vd_version_info__.noCss === true;
if (!noCss) {
    __wxAppCode__['components/item-thumb/item-thumb.wxss'] = setCssToHead([".", [1], "thumb-container{-webkit-align-items:center;align-items:center;background:transparent;display:-webkit-flex;display:flex;height:100%;-webkit-justify-content:center;justify-content:center;overflow:hidden;pointer-events:none;position:relative;width:100%}\n.", [1], "thumb-img{display:block;height:100%;image-rendering:pixelated;image-rendering:crisp-edges;width:100%}\n.", [1], "thumb-scaler{height:240px;image-rendering:-moz-crisp-edges;image-rendering:-webkit-optimize-contrast;image-rendering:pixelated;image-rendering:crisp-edges;left:50%;margin-left:-120px;margin-top:-120px;top:50%;-webkit-transform:translateZ(0);transform:translateZ(0);-webkit-transform-origin:center center;transform-origin:center center;width:240px}\n.", [1], "thumb-clip,.", [1], "thumb-scaler{pointer-events:none;position:absolute}\n.", [1], "thumb-clip{overflow:hidden}\n.", [1], "thumb-sheet{display:block;image-rendering:pixelated;image-rendering:crisp-edges;position:absolute}\n.", [1], "thumb-layer{background-repeat:no-repeat;image-rendering:-moz-crisp-edges;image-rendering:-webkit-optimize-contrast;image-rendering:pixelated;image-rendering:crisp-edges;position:absolute}\n.", [1], "thumb-container.", [1], "quality-game .", [1], "thumb-layer,.", [1], "thumb-container.", [1], "quality-game .", [1], "thumb-scaler{image-rendering:auto}\n.", [1], "loading-spinner{-webkit-animation:spin 1s linear infinite;animation:spin 1s linear infinite;border:", [0, 4], " solid rgba(0,0,0,.1);border-radius:50%;border-top-color:#333;height:", [0, 40], ";pointer-events:none;width:", [0, 40], ";z-index:10}\n.", [1], "prop-icon{-webkit-align-items:center;align-items:center;display:-webkit-flex;display:flex;height:", [0, 24], ";-webkit-justify-content:center;justify-content:center;left:0;padding:", [0, 2], ";position:absolute;top:0;width:", [0, 24], ";z-index:5}\n.", [1], "prop-img{height:", [0, 20], ";width:", [0, 20], "}\n@media (prefers-color-scheme:dark){.", [1], "loading-spinner{border-color:#e0e0e0 hsla(0,0%,100%,.1) hsla(0,0%,100%,.1)}\n}@-webkit-keyframes spin{from{-webkit-transform:rotate(0deg);transform:rotate(0deg)}\nto{-webkit-transform:rotate(1turn);transform:rotate(1turn)}\n}@keyframes spin{from{-webkit-transform:rotate(0deg);transform:rotate(0deg)}\nto{-webkit-transform:rotate(1turn);transform:rotate(1turn)}\n}", ], undefined, {
        path: "./components/item-thumb/item-thumb.wxss"
    });
    __wxAppCode__['components/pixel-ui/pixel-button/index.wxss'] = setCssToHead([".", [1], "outfits-pixel-btn,.", [1], "pixel-button{-webkit-align-items:center;align-items:center;background:var(--outfits-btn);border:", [0, 1], " solid rgba(26,15,10,.28);border-radius:var(--outfits-radius-md);box-shadow:0 ", [0, 10], " ", [0, 18], " rgba(50,28,19,.14),inset 0 ", [0, 1], " 0 hsla(0,0%,100%,.1);color:var(--outfits-btn-text);display:-webkit-inline-flex;display:inline-flex;font-size:", [0, 26], ";font-weight:600;gap:", [0, 8], ";-webkit-justify-content:center;justify-content:center;line-height:1.2;margin:0;min-height:", [0, 72], ";padding:0 ", [0, 24], "}\n.", [1], "pixel-button::after{border:none}\n.", [1], "pixel-button-hover{-webkit-filter:brightness(1.03);filter:brightness(1.03)}\n.", [1], "pixel-button.", [1], "variant-accent{background:var(--outfits-accent);box-shadow:0 ", [0, 12], " ", [0, 20], " rgba(119,73,41,.18),inset 0 ", [0, 1], " 0 hsla(0,0%,100%,.18);color:var(--outfits-accent-text)}\n.", [1], "pixel-button.", [1], "variant-ghost{background:transparent;border-color:transparent;box-shadow:none;color:var(--outfits-shell)}\n@media (prefers-color-scheme:dark){.", [1], "pixel-button.", [1], "variant-ghost{color:var(--outfits-btn-text)}\n}.", [1], "pixel-button.", [1], "size-sm{font-size:", [0, 22], ";min-height:", [0, 56], ";padding:0 ", [0, 18], "}\n.", [1], "pixel-button.", [1], "size-lg{font-size:", [0, 28], ";min-height:", [0, 88], ";padding:0 ", [0, 32], "}\n.", [1], "pixel-button.", [1], "is-block{width:100%}\n.", [1], "pixel-button.", [1], "is-round{border-radius:var(--outfits-radius-pill)}\n.", [1], "pixel-button.", [1], "is-icon-only{min-width:", [0, 72], ";padding:0;width:", [0, 72], "}\n.", [1], "pixel-button.", [1], "is-icon-only.", [1], "size-sm{min-height:", [0, 64], ";min-width:", [0, 64], ";width:", [0, 64], "}\n.", [1], "pixel-button.", [1], "is-disabled{opacity:.55}\n.", [1], "pixel-button__spinner{-webkit-animation:pixel-spin .8s linear infinite;animation:pixel-spin .8s linear infinite;border:", [0, 3], " solid rgba(26,15,10,.2);border-radius:50%;border-top-color:initial;height:", [0, 24], ";width:", [0, 24], "}\n@-webkit-keyframes pixel-spin{to{-webkit-transform:rotate(1turn);transform:rotate(1turn)}\n}@keyframes pixel-spin{to{-webkit-transform:rotate(1turn);transform:rotate(1turn)}\n}", ], undefined, {
        path: "./components/pixel-ui/pixel-button/index.wxss"
    });
    __wxAppCode__['components/pixel-ui/pixel-panel/index.wxss'] = setCssToHead([".", [1], "outfits-pixel-panel,.", [1], "pixel-panel{background:linear-gradient(180deg,hsla(43,82%,89%,.8),hsla(32,67%,87%,.7));border:", [0, 1], " solid var(--outfits-border);border-radius:var(--outfits-radius-md);box-shadow:0 ", [0, 16], " ", [0, 30], " rgba(68,39,26,.08),var(--outfits-inset);box-sizing:border-box}\n@media (prefers-color-scheme:dark){.", [1], "outfits-pixel-panel,.", [1], "pixel-panel{background:linear-gradient(180deg,rgba(45,27,20,.78),rgba(31,18,13,.7))}\n}", ], undefined, {
        path: "./components/pixel-ui/pixel-panel/index.wxss"
    });
    __wxAppCode__['pages/outfit/outfit.wxss'] = setCssToHead([
        [2, "./pages/outfit/outfit.wxss"]
    ], "Some selectors are not allowed in component wxss, including tag name selectors, ID selectors, and attribute selectors.(./pages/outfit/outfit.wxss:1:26187)", {
        path: "./pages/outfit/outfit.wxss"
    });
}