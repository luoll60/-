var __wxAppData = __wxAppData || {};
var __wxRoute = __wxRoute || "";
var __wxRouteBegin = __wxRouteBegin || "";
var __wxAppCode__ = __wxAppCode__ || {};
var global = global || {};
var __WXML_GLOBAL__ = __WXML_GLOBAL__ || {
    entrys: {},
    defines: {},
    modules: {},
    ops: [],
    wxs_nf_init: undefined,
    total_ops: 0
};
var __wxAppCurrentFile__ = __wxAppCurrentFile__ || "";
var Component = Component || function() {};
var definePlugin = definePlugin || function() {};
var requirePlugin = requirePlugin || function() {};
var Behavior = Behavior || function() {};
var __vd_version_info__ = __vd_version_info__ || {};
var __GWX_GLOBAL__ = __GWX_GLOBAL__ || {};

try {
    Object.assign(__wxConfig, {
        resolveAlias: {
            "@behaviors/*": "behaviors/*"
        }
    });
} catch (e) {
    console.error('resolveAlias is illegal', e);
}
if (typeof globalThis !== "object") {
    var globalThis = {}
}
var __webnode__;
(function() {
    "use strict";
    var e = {};
    (function() {
        e.d = function(r, n) {
            for (var t in n) {
                if (e.o(n, t) && !e.o(r, t)) {
                    Object.defineProperty(r, t, {
                        enumerable: true,
                        get: n[t]
                    })
                }
            }
        }
    })();
    (function() {
        e.o = function(e, r) {
            return Object.prototype.hasOwnProperty.call(e, r)
        }
    })();
    (function() {
        e.r = function(e) {
            if (typeof Symbol !== "undefined" && Symbol.toStringTag) {
                Object.defineProperty(e, Symbol.toStringTag, {
                    value: "Module"
                })
            }
            Object.defineProperty(e, "__esModule", {
                value: true
            })
        }
    })();
    var r = {};
    e.r(r);
    e.d(r, {
        define: function() {
            return c
        },
        require: function() {
            return O
        },
        requireOnce: function() {
            return S
        }
    });
    var n = globalThis;
    var t = 1;
    var i = 2;
    var o = {};
    var a = {};
    var u = 1;
    if (globalThis.wxModuleVersion) {
        var s = ~~globalThis.wxModuleVersion;
        globalThis.enableWxModule = u > s
    } else {
        globalThis.wxModuleVersion = u;
        globalThis.enableWxModule = true
    }
    var f = function() {
        return {
            __wxRoute: n.__wxRoute,
            __wxAppCurrentFile__: n.__wxAppCurrentFile__,
            __wxRouteBegin: n.__wxRouteBegin
        }
    };
    var l = function(e) {
        n.__wxRoute = e.__wxRoute;
        n.__wxAppCurrentFile__ = e.__wxAppCurrentFile__;
        n.__wxRouteBegin = e.__wxRouteBegin
    };

    function c(e, r) {
        var n;
        if ((n = o[e]) !== null && n !== void 0 && n.factory) {
            var i = o[e];
            var a = r.toString();
            if (!i.factoryString) {
                i.factoryString = i.factory.toString()
            }
            if (a !== i.factoryString) {
                o[e] = {
                    status: t,
                    factory: r,
                    factoryString: a
                }
            }
        } else {
            o[e] = {
                status: t,
                factory: r
            }
        }
    }
    var _ = function(e) {
        var r = e.match(/(.*)\/([^/]+)?$/);
        return !r || !r[1] ? "./" : r[1]
    };
    var v = function(e) {
        if (!e) {
            return undefined
        }
        if (m.subPackages) {
            for (var r = 0, n = m.subPackages.length; r < n; r++) {
                if (e.indexOf(m.subPackages[r].root) === 0) {
                    return m.subPackages[r]
                }
            }
        }
        return undefined
    };
    var d = function(e) {
        var r = [];
        var n = e.split("/");
        for (var t = 0, i = n.length; t < i; ++t) {
            var o = n[t];
            if (o === "" || o === ".") {
                continue
            }
            if (o === "..") {
                if (r.length === 0) {
                    r = null;
                    break
                }
                r.pop()
            } else if (t + 1 < i && n[t + 1] === "..") {
                t++
            } else {
                r.push(o)
            }
        }
        return r
    };
    var g = function(e) {
        var r = d(e + "/index.js").join("/");
        if (o[r]) return r;
        r = d(e).join("/");
        if (!/\.js$/.test(r)) r += ".js";
        if (o[r]) return r;
        return ""
    };
    var p = function(e, r, n) {
        var t = e;
        if (!/\.js$/.test(t)) t += ".js";
        if (typeof t === "string" && o[t]) return t;
        var i = d(r);
        if (!i) throw new Error("can not find module : " + n);
        var a = e.substring(i.join("/").length);
        var u;
        var s;
        while (i.length) {
            s = i.join("/") + "/miniprogram_npm" + a;
            u = g(s);
            if (u) break;
            i.pop()
        }
        if (!u) {
            a = a[0] === "/" ? a : "/" + a;
            s = "miniprogram_npm" + a;
            u = g(s)
        }
        return u || e
    };
    var b = ["wx0354ba48aadc0ab2", "wxfa43a4a7041a84de"];

    function h(e, r) {
        var n = e === "__APP__";
        if (e.slice(-1) !== "/") e += "/";
        if (m.platform === "devtools") {
            WeixinJSBridge.invoke("injectSubPackages", {
                subPackages: [e]
            }, r)
        } else {
            __appServiceSDK__.loadSubpackage({
                name: e,
                success() {
                    var t = m.subPackages.find((function(r) {
                        return r.root === e
                    }));
                    var i = Object.keys(t.plugins || {}).map((function(e) {
                        var r = t.plugins[e].provider;
                        var n = "__plugin__/" + r;
                        return {
                            plugin_id: r,
                            prefix_path: b.includes(r) ? null : n
                        }
                    }));
                    __subContextEngine__.injectEntryFile(n ? "" : e, i);
                    r()
                }
            })
        }
    }
    var w = function(e) {
        var r;
        var n = (r = m) === null || r === void 0 ? void 0 : r.subPackages;
        if (!n) n = [];
        for (var t = 0; t < n.length; ++t) {
            var i = n[t].root || "";
            if (i && i.slice(-1) !== "/") {
                i += "/"
            }
            if (e.slice(0, i.length) === i) {
                return i
            }
        }
        return "__APP__"
    };
    var x = false;
    var y = [];
    var j = function(e) {
        Object.keys(e).forEach((function(r) {
            var n = r;
            if (r.endsWith("*")) {
                n = n.slice(0, -1)
            }
            var t = e[r];
            if (e[r].endsWith("*")) {
                t = t.slice(0, -1)
            }
            y.push({
                key: n,
                value: t
            })
        }))
    };
    var m = Object.assign({}, __wxConfig);
    if (typeof __wxConfig.onReady === "function") {
        __wxConfig.onReady((function() {
            m = Object.assign({}, __wxConfig);
            if (typeof m.resolveAlias === "object") {
                x = !!Object.keys(m.resolveAlias).length;
                x && j(m.resolveAlias)
            }
        }))
    } else {
        if (typeof m.resolveAlias === "object") {
            x = !!Object.keys(m.resolveAlias).length;
            x && j(m.resolveAlias)
        }
    }
    var k = function(e) {
        var r = {
            key: ""
        };
        var n = false;
        y.forEach((function(t) {
            if (e.startsWith(t.key) && r.key.length < t.key.length) {
                r = t;
                n = true
            }
        }));
        if (!n) {
            return
        }
        var t = e.replace(r.key, r.value);
        if (t[0] === "/") {
            t = t.slice(1)
        }
        return t
    };
    var P = function(e) {
        var r = _(e);
        var n = function(n, t) {
            var i = r;
            if (typeof n !== "string") {
                throw new Error("require args must be a string")
            }
            var o;
            if (n === "/__wx__/private-api") {
                o = d(n).join("/")
            } else {
                if (x) {
                    o = k(n)
                }
                if (o !== undefined) {
                    i = "";
                    o = d(o).join("/")
                } else {
                    o = d(i + "/" + n).join("/")
                }
            }
            if (!o) throw new Error("can not find module : ".concat(o, ", require args is ").concat(n));
            try {
                var a = p(o, i, n);
                var u = function(e) {
                    return d(e)[0] === "functional-pages"
                };
                if (u(a) !== u(e)) {
                    Reporter.thirdErrorReport({
                        error: new Error('should not require across "functional-pages" folder'),
                        extend: 'at require("' + n + '") in ' + e
                    })
                }
                if (m.platform === "devtools" && m.subPackages && t === undefined) {
                    var s = v(a);
                    var f = v(e);
                    if (s && s !== f) {
                        console.warn('Requires "'.concat(n, '" from "').concat(e, '" without a callback may fail in production, since they are in different subPackages'))
                    }
                }
                return O(a, undefined, t, n)
            } catch (e) {
                throw e
            }
        };
        n.async = function(e) {
            return new Promise((function(r) {
                return n(e, r)
            }))
        };
        return n
    };

    function O(e, r, n) {
        var u = arguments.length > 3 && arguments[3] !== undefined ? arguments[3] : "";
        if (typeof r === "undefined") {
            r = true
        }
        if (typeof e !== "string") {
            throw new Error("require args must be a string")
        }
        var s = o[e];
        if (!s) {
            var c = e.indexOf("/") === -1 ? e + "/index.js" : e;
            c = "miniprogram_npm/" + c;
            if (!/\.js$/.test(c)) c += ".js";
            s = o[c]
        }
        if (!e.endsWith(".js")) e += ".js";
        if (!s && m.platform !== "devtools" && typeof __subContextEngine__ !== "undefined") {
            var _ = "/" + e.substr(0, e.length - 3) + ".appservice.js";
            var v = f();
            var d = __subContextEngine__.loadJsFiles([_], null, {
                waitResult: true
            });
            l(v);
            s = o[e];
            d && d(!!s)
        }
        if (typeof n === "function") {
            if (s) {
                setTimeout((function() {
                    return n(O(e))
                }))
            } else {
                var g = w(e);
                var p = f();
                h(g, (function() {
                    n(O(e));
                    l(p)
                }))
            }
            return
        }
        if (!s) {
            var b = "module '".concat(e, "' is not defined, require args is '").concat(u === "" ? e : u, "'");
            throw new Error(b)
        }
        var x = {
            exports: {}
        };
        var y = s.factory;
        if (!r || a[e]) {
            delete s.exports;
            s.status = t;
            a[e] = true;
            y && y(P(e), x, x.exports);
            return x.exports
        }
        if (s.status === t) {
            s.exports = x.exports;
            s.status = i;
            var j;
            try {
                y && (j = y(P(e), x, x.exports))
            } catch (e) {
                s.status = t;
                throw e
            }
            s.exports = x.exports !== undefined ? x.exports : j
        }
        return s.exports
    }

    function S(e) {
        return O(e, false)
    }
    n.__modules__ = o;
    __webnode__ = r
})();
if (globalThis.enableWxModule !== false) {
    var defineMiniProgramFile = define = __webnode__.define;
    var requireMiniProgramFile = require = __webnode__.require;
    requireOnce = __webnode__.requireOnce
} /*v0.5vv_20211229_syb_scopedata*/
global.__wcc_version__ = 'v0.5vv_20211229_syb_scopedata';
global.__wcc_version_info__ = {
    "customComponents": true,
    "fixZeroRpx": true,
    "propValueDeepCopy": false
};
var $gwxc
var $gaic = {}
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
                Z(z[9])
                Z([3, '42rpx'])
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
                Z([
                    [2, '==='],
                    [
                        [7],
                        [3, 'currentCategory']
                    ],
                    [1, 'save']
                ])
                Z([3, 'panel-content save-inline'])
                Z([
                    [7],
                    [3, 'currentFolder']
                ])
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
                Z(z[17])
                Z([3, '保存'])
                Z(z[19])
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
                Z(z[5])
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
                Z(z[5])
                Z([3, 'upload'])
                Z(z[36])
                Z([3, 'onSearchInput'])
                Z([3, 'search'])
                Z([3, 'search-input-pixel'])
                Z([3, 'width: 100%;'])
                Z([3, '搜索...'])
                Z([
                    [7],
                    [3, 'searchKey']
                ])
                Z(z[1])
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
                Z([
                    [7],
                    [3, 'item']
                ])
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
                Z(z[83])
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
                Z(z[66])
                Z(z[5])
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
                Z(z[97])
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
                Z(z[72])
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
                Z(z[74])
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
                Z(z[77])
                Z([
                    [6],
                    [
                        [7],
                        [3, 'dragGhostItem']
                    ],
                    [3, 'fileName']
                ])
                Z(z[79])
                Z([
                    [6],
                    [
                        [7],
                        [3, 'dragGhostItem']
                    ],
                    [3, 'renderHints']
                ])
                Z(z[81])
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
            var oB = _v()
            _(r, oB)
            var xC = function(fE, oD, cF, gg) {
                var oH = _mz(z, 'view', ['ariaLabel', 2, 'ariaRole', 1, 'bindtap', 2, 'class', 3, 'data-index', 4, 'hoverClass', 5], [], fE, oD, gg)
                var cI = _n('view')
                _rz(z, cI, 'class', 8, fE, oD, gg)
                var oJ = _v()
                _(cI, oJ)
                if (_oz(z, 9, fE, oD, gg)) {
                    oJ.wxVkey = 1
                    var lK = _mz(z, 't-icon', ['name', 10, 'size', 1], [], fE, oD, gg)
                    _(oJ, lK)
                } else {
                    oJ.wxVkey = 2
                }
                oJ.wxXCkey = 1
                oJ.wxXCkey = 3
                _(oH, cI)
                _(cF, oH)
                return cF
            }
            oB.wxXCkey = 4
            _2z(z, 0, xC, e, s, gg, oB, 'item', 'index', 'pagePath')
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
            try {} catch (err) {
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
            var eN = _n('view')
            _rz(z, eN, 'class', 0, e, s, gg)
            var bO = _v()
            _(eN, bO)
            if (_oz(z, 1, e, s, gg)) {
                bO.wxVkey = 1
                var xQ = _mz(z, 'view', ['bindtap', 2, 'class', 1, 'data-id', 2], [], e, s, gg)
                var oR = _mz(z, 't-icon', ['color', 5, 'name', 1, 'size', 2], [], e, s, gg)
                _(xQ, oR)
                _(bO, xQ)
            }
            var oP = _v()
            _(eN, oP)
            if (_oz(z, 8, e, s, gg)) {
                oP.wxVkey = 1
                var fS = _n('view')
                _rz(z, fS, 'class', 9, e, s, gg)
                var cT = _v()
                _(fS, cT)
                if (_oz(z, 10, e, s, gg)) {
                    cT.wxVkey = 1
                }
                var hU = _v()
                _(fS, hU)
                if (_oz(z, 11, e, s, gg)) {
                    hU.wxVkey = 1
                    var cW = _n('view')
                    _rz(z, cW, 'class', 12, e, s, gg)
                    var oX = _mz(z, 'pixel-input', ['bind:input', 13, 'placeholder', 1, 'value', 2], [], e, s, gg)
                    _(cW, oX)
                    var lY = _mz(z, 'pixel-button', ['bind:tap', 16, 'size', 1, 'text', 2, 'variant', 3], [], e, s, gg)
                    _(cW, lY)
                    _(hU, cW)
                }
                var aZ = _n('view')
                _rz(z, aZ, 'class', 20, e, s, gg)
                var t1 = _mz(z, 'pixel-input', ['bind:input', 21, 'placeholder', 1, 'value', 2], [], e, s, gg)
                _(aZ, t1)
                var e2 = _mz(z, 'pixel-button', ['bind:tap', 24, 'size', 1, 'text', 2, 'variant', 3], [], e, s, gg)
                _(aZ, e2)
                _(fS, aZ)
                var oV = _v()
                _(fS, oV)
                if (_oz(z, 28, e, s, gg)) {
                    oV.wxVkey = 1
                }
                cT.wxXCkey = 1
                hU.wxXCkey = 1
                hU.wxXCkey = 3
                oV.wxXCkey = 1
                _(oP, fS)
            } else {
                oP.wxVkey = 2
                var b3 = _n('view')
                _rz(z, b3, 'class', 29, e, s, gg)
                var f7 = _n('view')
                _rz(z, f7, 'class', 30, e, s, gg)
                var c8 = _mz(z, 'view', ['ariaLabel', 31, 'bindtap', 1, 'class', 2], [], e, s, gg)
                var h9 = _mz(z, 't-icon', ['color', 34, 'name', 1, 'size', 2], [], e, s, gg)
                _(c8, h9)
                _(f7, c8)
                var o0 = _mz(z, 'view', ['ariaLabel', 37, 'bindtap', 1, 'class', 2], [], e, s, gg)
                var cAB = _mz(z, 't-icon', ['color', 40, 'name', 1, 'size', 2], [], e, s, gg)
                _(o0, cAB)
                _(f7, o0)
                var oBB = _mz(z, 'pixel-input', ['bind:input', 43, 'confirmType', 1, 'customClass', 2, 'customStyle', 3, 'placeholder', 4, 'value', 5], [], e, s, gg)
                _(f7, oBB)
                _(b3, f7)
                var o4 = _v()
                _(b3, o4)
                if (_oz(z, 49, e, s, gg)) {
                    o4.wxVkey = 1
                }
                var lCB = _mz(z, 'scroll-view', ['bindtouchend', 50, 'bindtouchstart', 1, 'class', 2, 'id', 3, 'scrollTop', 4, 'scrollY', 5], [], e, s, gg)
                var bGB = _v()
                _(lCB, bGB)
                var oHB = function(oJB, xIB, fKB, gg) {
                    var hMB = _mz(z, 'view', ['bindlongpress', 58, 'bindtap', 1, 'bindtouchcancel', 2, 'bindtouchend', 3, 'bindtouchmove', 4, 'bindtouchstart', 5, 'class', 6, 'data-index', 7, 'data-item', 8], [], oJB, xIB, gg)
                    var oNB = _v()
                    _(hMB, oNB)
                    if (_oz(z, 67, oJB, xIB, gg)) {
                        oNB.wxVkey = 1
                    }
                    var cOB = _v()
                    _(hMB, cOB)
                    if (_oz(z, 68, oJB, xIB, gg)) {
                        cOB.wxVkey = 1
                    }
                    var oPB = _n('view')
                    _rz(z, oPB, 'class', 69, oJB, xIB, gg)
                    var tSB = _mz(z, 'item-thumb', ['animateImagePath', 70, 'animated', 1, 'class', 2, 'frameCount', 3, 'gender', 4, 'hasProp', 5, 'imagePath', 6, 'mode', 7, 'name', 8, 'quality', 9, 'renderHints', 10, 'scale', 11, 'type', 12], [], oJB, xIB, gg)
                    _(oPB, tSB)
                    var lQB = _v()
                    _(oPB, lQB)
                    if (_oz(z, 83, oJB, xIB, gg)) {
                        lQB.wxVkey = 1
                    }
                    var aRB = _v()
                    _(oPB, aRB)
                    if (_oz(z, 84, oJB, xIB, gg)) {
                        aRB.wxVkey = 1
                    }
                    var eTB = _mz(z, 'view', ['ariaLabel', 85, 'catchtap', 1, 'class', 2, 'data-item', 3], [], oJB, xIB, gg)
                    var bUB = _mz(z, 't-icon', ['color', 89, 'name', 1, 'size', 2], [], oJB, xIB, gg)
                    _(eTB, bUB)
                    _(oPB, eTB)
                    lQB.wxXCkey = 1
                    aRB.wxXCkey = 1
                    _(hMB, oPB)
                    oNB.wxXCkey = 1
                    cOB.wxXCkey = 1
                    _(fKB, hMB)
                    return fKB
                }
                bGB.wxXCkey = 4
                _2z(z, 56, oHB, e, s, gg, bGB, 'item', 'index', 'fileName')
                var aDB = _v()
                _(lCB, aDB)
                if (_oz(z, 92, e, s, gg)) {
                    aDB.wxVkey = 1
                }
                var tEB = _v()
                _(lCB, tEB)
                if (_oz(z, 93, e, s, gg)) {
                    tEB.wxVkey = 1
                }
                var eFB = _v()
                _(lCB, eFB)
                if (_oz(z, 94, e, s, gg)) {
                    eFB.wxVkey = 1
                }
                aDB.wxXCkey = 1
                tEB.wxXCkey = 1
                eFB.wxXCkey = 1
                _(b3, lCB)
                var x5 = _v()
                _(b3, x5)
                if (_oz(z, 95, e, s, gg)) {
                    x5.wxVkey = 1
                    var oVB = _n('view')
                    _rz(z, oVB, 'class', 96, e, s, gg)
                    var xWB = _v()
                    _(oVB, xWB)
                    if (_oz(z, 97, e, s, gg)) {
                        xWB.wxVkey = 1
                    }
                    var oXB = _v()
                    _(oVB, oXB)
                    if (_oz(z, 98, e, s, gg)) {
                        oXB.wxVkey = 1
                    }
                    xWB.wxXCkey = 1
                    oXB.wxXCkey = 1
                    _(x5, oVB)
                }
                var o6 = _v()
                _(b3, o6)
                if (_oz(z, 99, e, s, gg)) {
                    o6.wxVkey = 1
                    var fYB = _mz(z, 'item-thumb', ['animateImagePath', 100, 'animated', 1, 'class', 2, 'frameCount', 3, 'gender', 4, 'hasProp', 5, 'imagePath', 6, 'mode', 7, 'name', 8, 'quality', 9, 'renderHints', 10, 'scale', 11, 'type', 12], [], e, s, gg)
                    _(o6, fYB)
                }
                o4.wxXCkey = 1
                x5.wxXCkey = 1
                o6.wxXCkey = 1
                o6.wxXCkey = 3
                _(oP, b3)
            }
            bO.wxXCkey = 1
            bO.wxXCkey = 3
            oP.wxXCkey = 1
            oP.wxXCkey = 3
            oP.wxXCkey = 3
            _(r, eN)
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
if (__vd_version_info__.delayedGwx || true) $gwx();
if (__vd_version_info__.delayedGwx) __wxAppCode__['custom-tab-bar/index.wxml'] = [$gwx, './custom-tab-bar/index.wxml'];
else __wxAppCode__['custom-tab-bar/index.wxml'] = $gwx('./custom-tab-bar/index.wxml');
if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/index/index.skeleton.wxml'] = [$gwx, './pages/index/index.skeleton.wxml'];
else __wxAppCode__['pages/index/index.skeleton.wxml'] = $gwx('./pages/index/index.skeleton.wxml');
if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/outfit/catalog-body.wxml'] = [$gwx, './pages/outfit/catalog-body.wxml'];
else __wxAppCode__['pages/outfit/catalog-body.wxml'] = $gwx('./pages/outfit/catalog-body.wxml');;
__wxRoute = undefined;
__wxRouteBegin = undefined;
__wxAppCurrentFile__ = undefined;
define("0CA6819025E27CEC6AC0E997E9F52453.js", function(require, module, exports, window, document, frames, self, location, navigator, localStorage, history, Caches, screen, alert, confirm, prompt, XMLHttpRequest, WebSocket, Reporter, webkit, WeixinJSCore) {
    "use strict";
    require("@babel/runtime/helpers/Arrayincludes.js"), require("@babel/runtime/helpers/Arrayincludes.js"), require("@babel/runtime/helpers/Arrayincludes.js"), Object.defineProperty(exports, "__esModule", {
        value: !0
    }), exports.OutFitRenderer = void 0, require("@babel/runtime/helpers/Arrayincludes.js");
    var e = require("@babel/runtime/helpers/createForOfIteratorHelper.js"),
        t = require("@babel/runtime/helpers/objectSpread2.js"),
        a = require("@babel/runtime/helpers/regeneratorRuntime.js"),
        r = require("@babel/runtime/helpers/asyncToGenerator.js"),
        i = require("@babel/runtime/helpers/classCallCheck.js"),
        n = require("@babel/runtime/helpers/createClass.js"),
        s = require("69CA405725E27CEC0FAC28508F262453.js"),
        o = require("16DB9BC725E27CEC70BDF3C038462453.js"),
        c = require("740054B625E27CEC12663CB1B4262453.js"),
        h = require("D255150025E27CECB4337D077C062453.js"),
        u = require("F8DC33E325E27CEC9EBA5BE418162453.js"),
        f = require("B762D36725E27CECD104BB60E7D52453.js"),
        l = require("91E3F7C125E27CECF7859FC6A5852453.js");
    exports.OutFitRenderer = function() {
        return n((function e(t, a) {
            i(this, e), this.canvas = t, this.ctx = a, this.actor = new s.Actor, this.bgColor = "transparent", this.baseTemplate = "none", this.hidePartOption = "none", this.previewQuality = "hd", this.viewport = {
                dpr: 1,
                drawWidth: 144,
                drawHeight: 152,
                offsetX: 0,
                offsetY: 0,
                logicalWidth: 144,
                logicalHeight: 152
            }, this.bufferCanvas = null, this.bufferCtx = null, this.sharpCanvas = null, this.sharpCtx = null, this.sharpImageData = null, this.sharpXOffsets = null, this.isSharedBuffer = !1, this.previewUpdater = null, this.drawBatchDepth = 0, this.drawPending = !1, this.renderMode = "outfit", this.sceneActor = {
                x: 0,
                y: 0
            }, this.sceneActorOptions = {
                visible: !1,
                layer: "front",
                scale: 1,
                useFurnitureMask: !1
            }, this.furnitureImageCache = new Map, this.furnitureFrameCache = new Map, this.actorFrameCache = new WeakMap, this.furnitureLoadId = 0, this.furni = {
                code: null,
                config: null,
                image: null,
                state: {
                    x: 0,
                    y: 0,
                    dir: 3,
                    frame: 0
                }
            }, this.effect = {
                code: null,
                config: null,
                image: null,
                state: {
                    x: 0,
                    y: 0,
                    frame: 0
                }
            }
        }), [{
            key: "init",
            value: (x = r(a().mark((function e() {
                var t, r, i, n, s, o = this,
                    c = arguments;
                return a().wrap((function(e) {
                    for (;;) switch (e.prev = e.next) {
                        case 0:
                            return t = c.length > 0 && void 0 !== c[0] ? c[0] : "boy", this.actor.costumes.clear(), r = "girl" === t ? "f_base_base_actor" : "m_base_base_actor", e.prev = 1, e.next = 2, this.loadBaseCostume(t, r);
                        case 2:
                            i = e.sent, this.actor.equip(i), n = this.canvas.createImage(), this.boundarySrc = "/assets/base/boundary_".concat(t, ".png"), n._originSrc = this.boundarySrc, n._src = this.boundarySrc, n.src = this.boundarySrc, n.onload = function() {
                                o.boundaryImg = n, o.draw()
                            }, this.draw(), e.next = 4;
                            break;
                        case 3:
                            e.prev = 3, s = e.catch(1), console.error("Failed to load base skin", s);
                        case 4:
                        case "end":
                            return e.stop()
                    }
                }), e, this, [
                    [1, 3]
                ])
            }))), function() {
                return x.apply(this, arguments)
            })
        }, {
            key: "loadBaseCostume",
            value: (b = r(a().mark((function e(t, r) {
                var i, n, s, o, h, u;
                return a().wrap((function(e) {
                    for (;;) switch (e.prev = e.next) {
                        case 0:
                            return i = "girl" === t ? "girl" : "boy", e.prev = 1, e.next = 2, (0, f.loadOfficialBaseActorImages)(i, this.canvas);
                        case 2:
                            return n = e.sent, s = n.actorImage, o = n.bodyImage, h = n.legImage, e.abrupt("return", c.CostumeLoader.loadOfficialBaseActorFromImages(s, o, h, r, {
                                type: "base",
                                part: "base",
                                sex: "girl" === i ? 2 : 1
                            }));
                        case 3:
                            return e.prev = 3, u = e.catch(1), console.warn("Official base actor failed, falling back to legacy image", u), e.abrupt("return", c.CostumeLoader.load("/assets/base/actor.png", r, this.canvas, {
                                type: "base",
                                part: "base",
                                sex: "girl" === i ? 2 : 1
                            }));
                        case 4:
                        case "end":
                            return e.stop()
                    }
                }), e, this, [
                    [1, 3]
                ])
            }))), function(e, t) {
                return b.apply(this, arguments)
            })
        }, {
            key: "setRenderMode",
            value: function(e) {
                this.renderMode = e, this.draw()
            }
        }, {
            key: "setSceneActorPosition",
            value: function(e, t) {
                this.sceneActor.x === e && this.sceneActor.y === t || (this.sceneActor.x = e, this.sceneActor.y = t, this.draw())
            }
        }, {
            key: "setSceneActorOptions",
            value: function() {
                var e = this,
                    t = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
                Object.keys(t).some((function(a) {
                    return e.sceneActorOptions[a] !== t[a]
                })) && (Object.assign(this.sceneActorOptions, t), this.draw())
            }
        }, {
            key: "updateFurniState",
            value: function(e) {
                var t = this;
                Object.keys(e).some((function(a) {
                    return t.furni.state[a] !== e[a]
                })) && (Object.assign(this.furni.state, e), this.draw())
            }
        }, {
            key: "batchUpdates",
            value: function(e) {
                this.drawBatchDepth += 1;
                try {
                    return e()
                } finally {
                    this.drawBatchDepth -= 1, 0 === this.drawBatchDepth && this.drawPending && (this.drawPending = !1, this.draw())
                }
            }
        }, {
            key: "getFurniDimensions",
            value: function() {
                var e = this.getCurrentFurnitureFrame();
                return e && e.rect ? {
                    width: e.rect.w,
                    height: e.rect.h
                } : {
                    width: 0,
                    height: 0
                }
            }
        }, {
            key: "getCurrentFurnitureFrame",
            value: function() {
                return this.furni && this.furni.config ? (0, l.getFurnitureFrameSelection)(this.furni.config, this.furni.state.dir, this.furni.state.frame) : null
            }
        }, {
            key: "getFurniSceneLayout",
            value: function(e) {
                var t = this.getCurrentFurnitureFrame();
                if (!t || !t.rect) return null;
                var a = t.rect,
                    r = ("boolean" == typeof e ? e : this.sceneActorOptions.visible) ? 124 : 132,
                    i = (0, l.getFurnitureFrameBounds)(this.furni.config),
                    n = i.width || a.w,
                    s = i.height || a.h,
                    o = Math.min(4, r / n, 118 / s),
                    c = o >= 1 ? Math.max(1, Math.floor(o)) : Math.max(.75, o),
                    h = a.w * c,
                    u = a.h * c;
                return {
                    selection: t,
                    maskSelection: (0, l.getFurnitureMaskSelection)(this.furni.config, this.furni.state.dir, this.furni.state.frame),
                    scale: c,
                    width: h,
                    height: u,
                    x: Math.round((144 - h) / 2),
                    y: Math.round(144 - u - 14)
                }
            }
        }, {
            key: "updateEffectState",
            value: function(e) {
                Object.assign(this.effect.state, e), this.draw()
            }
        }, {
            key: "loadFurni",
            value: (y = r(a().mark((function e(r, i) {
                var n, s, o, c, h, u, d = this,
                    g = arguments;
                return a().wrap((function(e) {
                    for (;;) switch (e.prev = e.next) {
                        case 0:
                            return n = g.length > 2 && void 0 !== g[2] ? g[2] : null, console.log("[Renderer] loadFurni", r), s = ++this.furnitureLoadId, o = "official:".concat(r), e.prev = 1, (c = this.furnitureImageCache.get(o)) ? (this.furnitureImageCache.delete(o), this.furnitureImageCache.set(o, c)) : (c = (0, f.loadOfficialFurnitureImage)(r, this.canvas).then((function(e) {
                                if (!e || !e.images || !e.images.size) throw new Error("No official furniture frames: ".concat(r));
                                return e
                            })), this.furnitureImageCache.set(o, c), c.catch((function() {
                                return d.furnitureImageCache.delete(o)
                            })), this.furnitureImageCache.size > 48 && this.furnitureImageCache.delete(this.furnitureImageCache.keys().next().value)), e.next = 2, c;
                        case 2:
                            return h = e.sent, console.log("[Renderer] loadFurni img loaded", !!h), h && s === this.furnitureLoadId && (this.furni.code = r, this.furni.config = t(t({}, i), {}, {
                                _frameEntries: (0, l.buildOfficialFurnitureFrameEntries)(r, h.symbols, h.images)
                            }), this.furni.image = h, n && Object.assign(this.furni.state, n), this.furnitureFrameCache.clear(), this.draw()), e.abrupt("return", h);
                        case 3:
                            return e.prev = 3, u = e.catch(1), console.warn("Failed to load furni image", r, u), e.abrupt("return", null);
                        case 4:
                        case "end":
                            return e.stop()
                    }
                }), e, this, [
                    [1, 3]
                ])
            }))), function(e, t) {
                return y.apply(this, arguments)
            })
        }, {
            key: "loadEffect",
            value: (w = r(a().mark((function e(t, r) {
                var i, n, s;
                return a().wrap((function(e) {
                    for (;;) switch (e.prev = e.next) {
                        case 0:
                            return console.log("[Renderer] loadEffect", t), this.effect.code = t, this.effect.config = r, i = "https://img-base-eo.pktgf.top/effect/".concat(t, ".png"), e.prev = 1, e.next = 2, this._loadImage(i);
                        case 2:
                            n = e.sent, console.log("[Renderer] loadEffect img loaded", !!n), n && (this.effect.image = n, this.draw()), e.next = 4;
                            break;
                        case 3:
                            e.prev = 3, s = e.catch(1), console.warn("Failed to load effect image", t, s);
                        case 4:
                        case "end":
                            return e.stop()
                    }
                }), e, this, [
                    [1, 3]
                ])
            }))), function(e, t) {
                return w.apply(this, arguments)
            })
        }, {
            key: "_loadImage",
            value: (v = r(a().mark((function e(t, r) {
                return a().wrap((function(e) {
                    for (;;) switch (e.prev = e.next) {
                        case 0:
                            return e.prev = 0, e.next = 1, c.CostumeLoader.loadImage(t, r || this.canvas);
                        case 1:
                            return e.abrupt("return", e.sent);
                        case 2:
                            return e.prev = 2, e.catch(0), e.abrupt("return", null);
                        case 3:
                        case "end":
                            return e.stop()
                    }
                }), e, this, [
                    [0, 2]
                ])
            }))), function(e, t) {
                return v.apply(this, arguments)
            })
        }, {
            key: "updateAction",
            value: function(e) {
                this.actor.setAction(e), this.draw()
            }
        }, {
            key: "setActorDirection",
            value: function(e) {
                this.actor.direction !== e && (this.actor.direction = e, this.draw())
            }
        }, {
            key: "setActorBodyFrame",
            value: function(e) {
                var t = Number(e) || 0;
                this.actor.bodyActionFrameIndex !== t && (this.actor.bodyActionFrameIndex = t, this.draw())
            }
        }, {
            key: "updateFrames",
            value: function(e, t) {
                var a = void 0 === e ? this.actor.armActionFrameIndex : e,
                    r = void 0 === t ? this.actor.legActionFrameIndex : t;
                a === this.actor.armActionFrameIndex && r === this.actor.legActionFrameIndex || (this.actor.armActionFrameIndex = a, this.actor.legActionFrameIndex = r, this.draw())
            }
        }, {
            key: "updateBgColor",
            value: function(e) {
                this.bgColor = e, this.draw()
            }
        }, {
            key: "updateBaseTemplate",
            value: function(e) {
                this.baseTemplate = e, this.draw()
            }
        }, {
            key: "updateHidePart",
            value: function(e) {
                this.hidePartOption = e, this.draw()
            }
        }, {
            key: "setPreviewUpdater",
            value: function(e) {
                this.previewUpdater = e, this.previewUpdater && this.previewUpdater(this.getPreviewLayers())
            }
        }, {
            key: "setPreviewQuality",
            value: function(e) {
                this.previewQuality = "game" === e ? "game" : "hd", this.draw()
            }
        }, {
            key: "getPreviewFit",
            value: function(e, t, a, r, i) {
                return Math.min(e / a, t / r)
            }
        }, {
            key: "configurePreviewSmoothing",
            value: function(e) {
                var t = "game" === this.previewQuality;
                e.imageSmoothingEnabled = t, "webkitImageSmoothingEnabled" in e && (e.webkitImageSmoothingEnabled = t), "mozImageSmoothingEnabled" in e && (e.mozImageSmoothingEnabled = t), "imageSmoothingQuality" in e && (e.imageSmoothingQuality = t ? "high" : "low")
            }
        }, {
            key: "drawNearestNeighbor",
            value: function(e, t, a, r, i, n, s, o, c) {
                var h = Math.max(1, Math.round(s * c)),
                    u = Math.max(1, Math.round(o * c)),
                    f = Math.round(i * c),
                    l = Math.round(n * c);
                if (!this.sharpCanvas || this.sharpCanvas.width !== h || this.sharpCanvas.height !== u) {
                    this.sharpCanvas = wx.createOffscreenCanvas({
                        type: "2d",
                        width: h,
                        height: u
                    }), this.sharpCtx = this.sharpCanvas.getContext("2d", {
                        willReadFrequently: !0
                    }), this.sharpImageData = this.sharpCtx.createImageData(h, u), this.sharpXOffsets = new Int32Array(h);
                    for (var d = 0; d < h; d++) this.sharpXOffsets[d] = Math.min(a - 1, Math.floor(d * a / h))
                }
                for (var g = t.getImageData(0, 0, a, r).data, m = this.sharpImageData, p = new Uint32Array(g.buffer, g.byteOffset, g.byteLength / 4), v = new Uint32Array(m.data.buffer, m.data.byteOffset, m.data.byteLength / 4), w = this.sharpXOffsets, y = -1, b = -1, x = 0; x < u; x++) {
                    var C = Math.min(r - 1, Math.floor(x * r / u)),
                        I = x * h;
                    if (C !== y) {
                        for (var F = C * a, k = 0; k < h; k++) v[I + k] = p[F + w[k]];
                        y = C, b = I
                    } else v.copyWithin(I, b, b + h)
                }
                this.sharpCtx.putImageData(m, 0, 0), e.save(), e.setTransform(1, 0, 0, 1, 0, 0), e.drawImage(this.sharpCanvas, f, l), e.restore()
            }
        }, {
            key: "ensureBuffer",
            value: function(e, t) {
                this.bufferCanvas && this.bufferCanvas.width === e && this.bufferCanvas.height === t || (wx && "function" == typeof wx.createOffscreenCanvas ? (this.bufferCanvas = wx.createOffscreenCanvas({
                    type: "2d",
                    width: e,
                    height: t
                }), this.bufferCtx = this.bufferCanvas.getContext("2d", {
                    willReadFrequently: !0
                })) : this.canvas && "function" == typeof this.canvas.createOffscreenCanvas ? (this.bufferCanvas = this.canvas.createOffscreenCanvas(e, t), this.bufferCtx = this.bufferCanvas.getContext("2d", {
                    willReadFrequently: !0
                })) : (this.bufferCanvas = this.canvas, this.bufferCtx = this.ctx), this.isSharedBuffer = this.bufferCanvas === this.canvas)
            }
        }, {
            key: "getFurnitureFrameCanvas",
            value: function(e, t) {
                if (!e || !e.rect || !this.furni.image) return null;
                if (!Number.isInteger(t) || t < 1) return null;
                if ("undefined" == typeof wx || "function" != typeof wx.createOffscreenCanvas) return null;
                var a = e.rect,
                    r = "".concat(this.furni.code, "|").concat(e.key || e.className, "|").concat(t),
                    i = this.furnitureFrameCache.get(r);
                if (i) return this.furnitureFrameCache.delete(r), this.furnitureFrameCache.set(r, i), i;
                var n = wx.createOffscreenCanvas({
                        type: "2d",
                        width: a.w,
                        height: a.h
                    }),
                    s = n.getContext("2d", {
                        willReadFrequently: !0
                    });
                s.imageSmoothingEnabled = !1, s.drawImage(e.image || this.furni.image, a.x, a.y, a.w, a.h, 0, 0, a.w, a.h);
                var o = a.w * t,
                    c = a.h * t;
                if (1 === t) this.furnitureFrameCache.set(r, n);
                else {
                    for (var h = s.getImageData(0, 0, a.w, a.h), u = wx.createOffscreenCanvas({
                            type: "2d",
                            width: o,
                            height: c
                        }), f = u.getContext("2d"), l = f.createImageData(o, c), d = new Uint32Array(h.data.buffer, h.data.byteOffset, h.data.byteLength / 4), g = new Uint32Array(l.data.buffer, l.data.byteOffset, l.data.byteLength / 4), m = 0; m < a.h; m++) {
                        for (var p = m * a.w, v = m * t * o, w = 0; w < a.w; w++) {
                            var y = d[p + w],
                                b = v + w * t;
                            g.fill(y, b, b + t)
                        }
                        for (var x = 1; x < t; x++) {
                            var C = v + x * o;
                            g.copyWithin(C, v, v + o)
                        }
                    }
                    f.putImageData(l, 0, 0), this.furnitureFrameCache.set(r, u)
                }
                for (; this.furnitureFrameCache.size > 96;) this.furnitureFrameCache.delete(this.furnitureFrameCache.keys().next().value);
                return this.furnitureFrameCache.get(r) || null
            }
        }, {
            key: "getActorFrameCanvas",
            value: function(e, t) {
                if (!e || e.isEmpty || !Number.isInteger(t) || t < 1) return null;
                if ("undefined" == typeof wx || "function" != typeof wx.createOffscreenCanvas) return null;
                var a = e.image || e.canvas;
                if (!a) return null;
                var r = e.rect || {
                    x: 0,
                    y: 0,
                    w: e.width || a.width || 0,
                    h: e.height || a.height || 0
                };
                if (!r.w || !r.h) return null;
                var i = this.actorFrameCache.get(e);
                if (i || (i = new Map, this.actorFrameCache.set(e, i)), i.has(t)) return i.get(t);
                var n = wx.createOffscreenCanvas({
                        type: "2d",
                        width: r.w,
                        height: r.h
                    }),
                    s = n.getContext("2d", {
                        willReadFrequently: !0
                    });
                if (s.imageSmoothingEnabled = !1, s.drawImage(a, r.x || 0, r.y || 0, r.w, r.h, 0, 0, r.w, r.h), 1 === t) return i.set(t, n), n;
                for (var o = r.w * t, c = r.h * t, h = s.getImageData(0, 0, r.w, r.h), u = wx.createOffscreenCanvas({
                        type: "2d",
                        width: o,
                        height: c
                    }), f = u.getContext("2d"), l = f.createImageData(o, c), d = new Uint32Array(h.data.buffer, h.data.byteOffset, h.data.byteLength / 4), g = new Uint32Array(l.data.buffer, l.data.byteOffset, l.data.byteLength / 4), m = 0; m < r.h; m++) {
                    for (var p = m * r.w, v = m * t * o, w = 0; w < r.w; w++) {
                        var y = d[p + w],
                            b = v + w * t;
                        g.fill(y, b, b + t)
                    }
                    for (var x = 1; x < t; x++) {
                        var C = v + x * o;
                        g.copyWithin(C, v, v + o)
                    }
                }
                return f.putImageData(l, 0, 0), i.set(t, u), u
            }
        }, {
            key: "setViewport",
            value: function(e) {
                var t = e.dpr,
                    a = e.drawWidth,
                    r = e.drawHeight,
                    i = e.offsetX,
                    n = e.offsetY,
                    s = e.logicalWidth,
                    o = e.logicalHeight;
                this.viewport = {
                    dpr: t,
                    drawWidth: a,
                    drawHeight: r,
                    offsetX: i,
                    offsetY: n,
                    logicalWidth: s,
                    logicalHeight: o
                }, this.ensureBuffer(s, o), this.draw()
            }
        }, {
            key: "getFrameSource",
            value: function(e) {
                if (!e) return "";
                var t = [e.image && e.image._originSrc, e.image && e.image.src, e.image && e.image._src].filter(Boolean),
                    a = t.find((function(e) {
                        return "string" == typeof e && /^https?:\/\//i.test(e)
                    }));
                if (a) return a;
                var r = t.find((function(e) {
                    return "string" == typeof e && e.startsWith("/assets/")
                }));
                if (r) return r;
                var i = t.find((function(e) {
                    return "string" == typeof e && e.length > 0
                }));
                if (i) return i;
                if (e.canvas && e.canvas.toDataURL) try {
                    return e.canvas.toDataURL()
                } catch (e) {}
                return ""
            }
        }, {
            key: "buildLayer",
            value: function(e, t, a, r, i, n) {
                var s = this.getFrameSource(e);
                if (!s) return null;
                var o = e.rect || {},
                    c = o.w || e.width || r,
                    h = o.h || e.height || i,
                    u = o.x || 0,
                    f = o.y || 0,
                    l = !0 === e.isFlipped,
                    d = (c ? r / c : 1) * (l ? -1 : 1),
                    g = h ? i / h : 1,
                    m = l ? t + r : t;
                return {
                    style: "\n            width: ".concat(c, "px;\n            height: ").concat(h, "px;\n            background-image: url('").concat(s, "');\n            background-position: -").concat(u, "px -").concat(f, "px;\n            transform: scale(").concat(d, ", ").concat(g, ");\n            transform-origin: 0 0;\n            left: ").concat(m, "px;\n            top: ").concat(a, "px;\n            z-index: ").concat(n, ";\n        ").replace(/\s+/g, " ").trim()
                }
            }
        }, {
            key: "pushLayer",
            value: function(e, t, a, r, i, n, s) {
                var o = this;
                if (t && t.composedFrames && t.composedFrames.length > 0) {
                    var c = s;
                    return t.composedFrames.forEach((function(t) {
                        c = o.pushLayer(e, t, a, r, i, n, c)
                    })), c
                }
                var h = this.buildLayer(t, a, r, i, n, s);
                return h ? (e.push(h), s + 1) : s
            }
        }, {
            key: "getPreviewLayers",
            value: function() {
                var t, a = this,
                    r = [],
                    i = 0;
                if ("scene" === this.renderMode) {
                    var n = this.getFurniSceneLayout(),
                        s = n ? n.scale : this.sceneActorOptions.scale || 1;
                    if (function() {
                            if (n && a.furni.image) {
                                var e = n.selection;
                                i = a.pushLayer(r, {
                                    image: e.image || a.furni.image,
                                    rect: e.rect,
                                    width: e.rect.w,
                                    height: e.rect.h,
                                    isFlipped: e.mirrored
                                }, n.x, n.y, n.width, n.height, i)
                            }
                        }(), function() {
                            if (a.sceneActorOptions.visible) {
                                var t, n = a.sceneActor.x,
                                    o = a.sceneActor.y,
                                    c = a.actor.getRenderList(a.hidePartOption || "none"),
                                    h = e(c);
                                try {
                                    for (h.s(); !(t = h.n()).done;) {
                                        var u = t.value,
                                            f = u.frame;
                                        f && !f.isEmpty && (i = a.pushLayer(r, f, n + u.x * s, o + u.y * s, f.width * s, f.height * s, i))
                                    }
                                } catch (e) {
                                    h.e(e)
                                } finally {
                                    h.f()
                                }
                            }
                        }(), (t = n && n.maskSelection) && a.furni.image && a.sceneActorOptions.useFurnitureMask && (i = a.pushLayer(r, {
                            image: t.image || a.furni.image,
                            rect: t.rect,
                            width: t.rect.w,
                            height: t.rect.h,
                            isFlipped: t.mirrored
                        }, n.x, n.y, n.width, n.height, i)), this.effect && this.effect.image) {
                        var o = this.effect.config.totalStep || 1,
                            c = this.effect.state.frame % o,
                            u = this.effect.image.width / o,
                            f = this.effect.image.height,
                            l = c * u,
                            d = this.effect.state.x - u / 2,
                            g = this.effect.state.y - f / 2;
                        i = this.pushLayer(r, {
                            image: this.effect.image,
                            rect: {
                                x: l,
                                y: 0,
                                w: u,
                                h: f
                            },
                            width: u,
                            height: f
                        }, d, g, u, f, i)
                    }
                    return r
                }
                "frame" === this.baseTemplate && this.boundaryImg && (i = this.pushLayer(r, {
                    image: this.boundaryImg,
                    rect: {
                        x: 0,
                        y: 0,
                        w: 144,
                        h: 152
                    },
                    width: 144,
                    height: 152
                }, 0, 0, 144, 152, i));
                var m, p = this.hidePartOption || "none",
                    v = this.actor.getBigRenderList(p),
                    w = e(v);
                try {
                    for (w.s(); !(m = w.n()).done;) {
                        var y = m.value,
                            b = y.frame;
                        b && !b.isEmpty && (i = this.pushLayer(r, b, 1 + y.x, 1 + y.y, b.width, b.height, i))
                    }
                } catch (e) {
                    w.e(e)
                } finally {
                    w.f()
                }
                var x = h.SPRITE_UNIT.WIDTH,
                    C = h.SPRITE_UNIT.HEIGHT,
                    I = this.actor.direction;
                this.actor.direction = h.Direction.FRONT_RIGHT;
                var F, k = this.actor.getRenderList(p),
                    O = e(k);
                try {
                    for (O.s(); !(F = O.n()).done;) {
                        var A = F.value,
                            M = A.frame;
                        M && !M.isEmpty && (i = this.pushLayer(r, M, 104 + A.x, 30 + A.y, x, C, i))
                    }
                } catch (e) {
                    O.e(e)
                } finally {
                    O.f()
                }
                this.actor.direction = h.Direction.BACK_RIGHT;
                var S, _ = this.actor.getRenderList(p),
                    L = e(_);
                try {
                    for (L.s(); !(S = L.n()).done;) {
                        var T = S.value,
                            R = T.frame;
                        R && !R.isEmpty && (i = this.pushLayer(r, R, 104 + T.x, 92 + T.y, x, C, i))
                    }
                } catch (e) {
                    L.e(e)
                } finally {
                    L.f()
                }
                return this.actor.direction = I, r
            }
        }, {
            key: "equip",
            value: (p = r(a().mark((function r(i, n, s) {
                var o, h, u, l, d, g, m, p, v, w, y, b, x, C, I, F, k, O, A, M, S, _, L, T, R, B, U, P, H, E, N, q, D, G = arguments;
                return a().wrap((function(a) {
                    for (;;) switch (a.prev = a.next) {
                        case 0:
                            if (o = G.length > 3 && void 0 !== G[3] ? G[3] : {}, a.prev = 1, u = o.renderHints || null, l = t(t({}, u || {}), {}, {
                                    type: i,
                                    part: i,
                                    motionName: u && u.motionName || (o.animate && o.animate.isAnimated ? "autoplay" : void 0)
                                }), !u || "official" !== u.source || "face" !== i) {
                                a.next = 4;
                                break
                            }
                            return d = u.picCode || n.replace(/^[ufm]_/, "").replace(/\.png$/i, ""), g = "boy" === s ? "boy" : "girl", m = n.replace(/^u_/, "girl" === g ? "f_" : "m_"), a.next = 2, (0, f.loadOfficialFaceLookImages)(d, g, this.canvas);
                        case 2:
                            return p = a.sent, v = p.showImage, w = p.smallImage, a.next = 3, c.CostumeLoader.loadFaceCostumeFromImages(v, w, m, l);
                        case 3:
                            h = a.sent, a.next = 21;
                            break;
                        case 4:
                            if (!u || "official" !== u.source) {
                                a.next = 10;
                                break
                            }
                            return a.next = 5, (0, f.loadOfficialCostumeImages)(l, n, this.canvas);
                        case 5:
                            if (y = a.sent, b = y.baseImage, !(x = y.animateImage)) {
                                a.next = 7;
                                break
                            }
                            return a.next = 6, c.CostumeLoader.loadAnimatedFromImages(b, x, n, 0, l);
                        case 6:
                            h = a.sent, a.next = 9;
                            break;
                        case 7:
                            return a.next = 8, c.CostumeLoader.loadFromImage(b, n, l);
                        case 8:
                            h = a.sent;
                        case 9:
                            a.next = 21;
                            break;
                        case 10:
                            if (!o.imagePath) {
                                a.next = 15;
                                break
                            }
                            if (C = o.animateFrame || 0, !(o.animate && o.animate.isAnimated && o.animateImagePath)) {
                                a.next = 12;
                                break
                            }
                            return a.next = 11, c.CostumeLoader.loadAnimatedCostume(o.imagePath, o.animateImagePath, n, this.canvas, C, l);
                        case 11:
                            h = a.sent, a.next = 14;
                            break;
                        case 12:
                            return a.next = 13, c.CostumeLoader.load(o.imagePath, n, this.canvas, l);
                        case 13:
                            h = a.sent;
                        case 14:
                            a.next = 21;
                            break;
                        case 15:
                            if ("face" !== i) {
                                a.next = 17;
                                break
                            }
                            return I = "girl" === s ? "f_" : "m_", F = n.replace(/^u_/, I), k = c.CostumeLoader.getImageUrl("face", s, F), O = c.CostumeLoader.getImageUrl("face", s, n), a.next = 16, c.CostumeLoader.loadFaceCostume(k, O, F, this.canvas, l);
                        case 16:
                            h = a.sent, a.next = 21;
                            break;
                        case 17:
                            if (!o.animate || !o.animate.isAnimated) {
                                a.next = 19;
                                break
                            }
                            return A = n.replace(/_Animate\.png$/, ".png"), M = A.replace(".png", "_Animate.png"), S = c.CostumeLoader.getImageUrl(i, s, A), _ = c.CostumeLoader.getImageUrl(i, s, M), a.next = 18, c.CostumeLoader.loadAnimatedCostume(S, _, A, this.canvas, 0, l);
                        case 18:
                            h = a.sent, a.next = 21;
                            break;
                        case 19:
                            return L = c.CostumeLoader.getImageUrl(i, s, n), a.next = 20, c.CostumeLoader.load(L, n, this.canvas, l);
                        case 20:
                            h = a.sent;
                        case 21:
                            if (this.actor.equip(h), !o.transformation || !o.transformation.files) {
                                a.next = 31;
                                break
                            }
                            T = o.transformation.files, R = e(T), a.prev = 22, R.s();
                        case 23:
                            if ((B = R.n()).done) {
                                a.next = 28;
                                break
                            }
                            return U = B.value, P = c.CostumeLoader.inferMetaFromId(U), H = P.type, E = c.CostumeLoader.getImageUrl(H, s, U), a.prev = 24, a.next = 25, c.CostumeLoader.load(E, U, this.canvas);
                        case 25:
                            N = a.sent, this.actor.equip(N), a.next = 27;
                            break;
                        case 26:
                            a.prev = 26, a.catch(24), console.warn("Failed to auto equip trans file", U);
                        case 27:
                            a.next = 23;
                            break;
                        case 28:
                            a.next = 30;
                            break;
                        case 29:
                            a.prev = 29, q = a.catch(22), R.e(q);
                        case 30:
                            return a.prev = 30, R.f(), a.finish(30);
                        case 31:
                            this.draw(), a.next = 33;
                            break;
                        case 32:
                            a.prev = 32, D = a.catch(1), console.error(D), wx.showToast({
                                title: "Load Failed",
                                icon: "none"
                            });
                        case 33:
                            return a.prev = 33, a.finish(33);
                        case 34:
                        case "end":
                            return a.stop()
                    }
                }), r, this, [
                    [1, 32, 33, 34],
                    [22, 29, 30, 31],
                    [24, 26]
                ])
            }))), function(e, t, a) {
                return p.apply(this, arguments)
            })
        }, {
            key: "_renderContent",
            value: function(e) {
                var t = this,
                    a = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
                if ("scene" === this.renderMode) {
                    var r = this.getFurniSceneLayout(),
                        i = (r ? r.scale : this.sceneActorOptions.scale || 1) * a,
                        n = function(i) {
                            if (r && i && t.furni.image) {
                                var n = i.rect,
                                    s = r.x * a,
                                    o = r.y * a,
                                    c = r.width * a,
                                    h = r.height * a,
                                    u = t.getFurnitureFrameCanvas(i, r.scale);
                                if (i.mirrored) return e.save(), e.translate(s + c, o), e.scale(-1, 1), u ? e.drawImage(u, 0, 0, u.width, u.height, 0, 0, c, h) : e.drawImage(i.image || t.furni.image, n.x, n.y, n.w, n.h, 0, 0, c, h), void e.restore();
                                u ? e.drawImage(u, 0, 0, u.width, u.height, s, o, c, h) : e.drawImage(i.image || t.furni.image, n.x, n.y, n.w, n.h, s, o, c, h)
                            }
                        };
                    return n(r && r.selection),
                        function() {
                            if (t.sceneActorOptions.visible) {
                                e.save(), e.translate(t.sceneActor.x * a, t.sceneActor.y * a);
                                var n = r ? r.scale : t.sceneActorOptions.scale || 1;
                                o.ActorRenderer.draw(e, t.actor, 0, 0, t.hidePartOption || "none", i, (function(e) {
                                    return t.getActorFrameCanvas(e, n)
                                })), e.restore()
                            }
                        }(), void(t.sceneActorOptions.useFurnitureMask && n(r && r.maskSelection))
                }
                "frame" === this.baseTemplate && this.boundaryImg && e.drawImage(this.boundaryImg, 0, 0, 144 * a, 152 * a);
                var s = this.hidePartOption || "none",
                    c = function(e) {
                        return t.getActorFrameCanvas(e, 1)
                    };
                o.ActorRenderer.drawBig(e, this.actor, 1, 1, s, a, c);
                var u = this.actor.direction;
                this.actor.direction = h.Direction.FRONT_RIGHT, o.ActorRenderer.draw(e, this.actor, 104, 30, s, a, c);
                this.actor.direction = h.Direction.BACK_RIGHT, o.ActorRenderer.draw(e, this.actor, 104, 92, s, a, c), this.actor.direction = u
            }
        }, {
            key: "exportHighRes",
            value: (m = r(a().mark((function e() {
                var t, r, i, n, s, o, c, h, u, f, l, d, g, m, p, v, w, y, b, x, C, I, F, k, O, A, M = arguments;
                return a().wrap((function(e) {
                    for (;;) switch (e.prev = e.next) {
                        case 0:
                            if (t = M.length > 0 && void 0 !== M[0] ? M[0] : 10, r = M.length > 1 && void 0 !== M[1] ? M[1] : null, wx.createOffscreenCanvas) {
                                e.next = 1;
                                break
                            }
                            throw new Error("OffscreenCanvas not supported");
                        case 1:
                            for (i = 144, n = 152, s = wx.createOffscreenCanvas({
                                    type: "2d",
                                    width: i,
                                    height: n
                                }), o = s.getContext("2d", {
                                    willReadFrequently: !0
                                }), this.bgColor && "transparent" !== this.bgColor ? (o.fillStyle = this.bgColor, o.fillRect(0, 0, i, n)) : o.clearRect(0, 0, i, n), this._renderContent(o, 1), c = o.getImageData(0, 0, i, n), h = i * t, u = n * t, f = wx.createOffscreenCanvas({
                                    type: "2d",
                                    width: h,
                                    height: u
                                }), l = f.getContext("2d"), d = l.createImageData(h, u), g = new Uint32Array(c.data.buffer, c.data.byteOffset, c.data.byteLength / 4), m = new Uint32Array(d.data.buffer, d.data.byteOffset, d.data.byteLength / 4), p = 0; p < n; p++) {
                                for (v = p * i, w = p * t * h, y = 0; y < i; y++) b = g[v + y], x = w + y * t, m.fill(b, x, x + t);
                                for (C = 1; C < t; C++) I = w + C * h, m.copyWithin(I, w, w + h)
                            }
                            return l.putImageData(d, 0, 0), F = 0, k = 0, O = h, A = u, r && (F = r.x * t, k = r.y * t, O = r.w * t, A = r.h * t), e.abrupt("return", new Promise((function(e, t) {
                                wx.canvasToTempFilePath({
                                    x: F,
                                    y: k,
                                    width: O,
                                    height: A,
                                    destWidth: O,
                                    destHeight: A,
                                    canvas: f,
                                    fileType: "png",
                                    quality: 1,
                                    success: function(t) {
                                        return e(t.tempFilePath)
                                    },
                                    fail: t
                                })
                            })));
                        case 2:
                        case "end":
                            return e.stop()
                    }
                }), e, this)
            }))), function() {
                return m.apply(this, arguments)
            })
        }, {
            key: "_drawThumbLayer",
            value: function(e, t, a, r, i) {
                var n, s, o, c, h, f, l, d;
                if (t && t.width && t.height) {
                    var g = r + (null !== (n = a.destOffsetX) && void 0 !== n ? n : 0),
                        m = i + (null !== (s = a.destOffsetY) && void 0 !== s ? s : 0),
                        p = null !== (o = a.srcSize) && void 0 !== o ? o : u.THUMB_CONFIG.srcSize,
                        v = null !== (c = a.destSize) && void 0 !== c ? c : u.THUMB_CONFIG.drawSize,
                        w = null !== (h = a.sw) && void 0 !== h ? h : p,
                        y = null !== (f = a.sh) && void 0 !== f ? f : p,
                        b = null !== (l = a.dw) && void 0 !== l ? l : v,
                        x = null !== (d = a.dh) && void 0 !== d ? d : v,
                        C = Math.max(1, Math.floor(t.width / 700));
                    e.drawImage(t, a.sx * C, a.sy * C, w * C, y * C, g, m, b, x)
                }
            }
        }, {
            key: "_drawAnimatedLayer",
            value: function(e, t, a, r, i, n, s) {
                if (t && t.width && t.height) {
                    var o = u.THUMB_ANIMATED_OFFSETS[a] || u.THUMB_ANIMATED_OFFSETS.glas,
                        c = o.staticBaseX,
                        h = o.staticBaseY,
                        f = o.animateBaseX,
                        l = o.animateBaseY,
                        d = o.srcWidth,
                        g = o.srcHeight,
                        m = o.destOffsetX,
                        p = o.destOffsetY,
                        v = u.GLAS_ANIMATION ? u.GLAS_ANIMATION.frameWidth : 100,
                        w = r ? i * v + f : c,
                        y = r ? l : h,
                        b = n + m,
                        x = s + p,
                        C = u.THUMB_CONFIG.drawSize,
                        I = u.THUMB_CONFIG.drawSize;
                    e.drawImage(t, w, y, d, g, b, x, C, I)
                }
            }
        }, {
            key: "_drawItemThumbnail",
            value: (g = r(a().mark((function t(r, i, n, s, o) {
                var h, f, l, d, g, m, p, v, w, y, b, x, C, I, F, k, O, A, M, S, _, L, T, R, B;
                return a().wrap((function(t) {
                    for (;;) switch (t.prev = t.next) {
                        case 0:
                            return h = i.type, f = i.gender, l = i.name, d = i.animated, g = h, "mask" === h && (m = l.includes("bear"), p = l.includes("mask"), g = m ? "bear" : p ? "mask" : "bear"), v = l, ["glas", "hats", "mask"].includes(h) && d && (w = l.replace(/_Animate\.png$/, ".png"), v = w.replace(".png", "_Animate.png")), y = c.CostumeLoader.getImageUrl(g, f, v), t.next = 1, this._loadImage(y, s);
                        case 1:
                            if (b = t.sent, R = o) {
                                t.next = 3;
                                break
                            }
                            return t.next = 2, this._loadImage("/assets/base/face.png", s);
                        case 2:
                            R = t.sent;
                        case 3:
                            if (x = R, b || x) {
                                t.next = 4;
                                break
                            }
                            return t.abrupt("return");
                        case 4:
                            if (C = wx.createOffscreenCanvas({
                                    type: "2d",
                                    width: u.THUMB_CONFIG.canvasSize,
                                    height: u.THUMB_CONFIG.canvasSize
                                }), (I = C.getContext("2d")).imageSmoothingEnabled = !1, F = u.THUMB_TYPE_CONFIGS[h] || u.THUMB_TYPE_CONFIGS.default, k = u.THUMB_CONFIG.baseOffset, !F || !F.layers) {
                                t.next = 12;
                                break
                            }
                            O = e(F.layers), t.prev = 5, O.s();
                        case 6:
                            if ((A = O.n()).done) {
                                t.next = 9;
                                break
                            }
                            if (M = A.value, S = "face" === M.source ? x : b) {
                                t.next = 7;
                                break
                            }
                            return t.abrupt("continue", 8);
                        case 7:
                            this._drawThumbLayer(I, S, M, k.x, k.y);
                        case 8:
                            t.next = 6;
                            break;
                        case 9:
                            t.next = 11;
                            break;
                        case 10:
                            t.prev = 10, B = t.catch(5), O.e(B);
                        case 11:
                            return t.prev = 11, O.f(), t.finish(11);
                        case 12:
                            F && F.hasAnimatedLayer && b && this._drawAnimatedLayer(I, b, h, d || !1, 0, k.x, k.y), _ = Math.floor(.75 * u.THUMB_CONFIG.canvasSize), L = Math.floor((u.THUMB_CONFIG.canvasSize - _) / 2), T = Math.floor((u.THUMB_CONFIG.canvasSize - _) / 2) - 25, r.drawImage(C, L, T, _, _, 0, 0, n, n);
                        case 13:
                        case "end":
                            return t.stop()
                    }
                }), t, this, [
                    [5, 10, 11, 12]
                ])
            }))), function(e, t, a, r, i) {
                return g.apply(this, arguments)
            })
        }, {
            key: "exportCompositeHighRes",
            value: (d = r(a().mark((function e() {
                var t, r, i, n, s, o, c, h, u, f, l, d, g, m, p, v, w, y, b, x, C, I, F, k, O, A, M, S, _, L = arguments;
                return a().wrap((function(e) {
                    for (;;) switch (e.prev = e.next) {
                        case 0:
                            if (t = L.length > 0 && void 0 !== L[0] ? L[0] : 10, r = L.length > 1 && void 0 !== L[1] ? L[1] : [], i = L.length > 2 && void 0 !== L[2] ? L[2] : "transparent", wx.createOffscreenCanvas) {
                                e.next = 1;
                                break
                            }
                            throw new Error("OffscreenCanvas not supported");
                        case 1:
                            return n = 144, s = 152, o = wx.createOffscreenCanvas({
                                type: "2d",
                                width: n,
                                height: s
                            }), c = o.getContext("2d", {
                                willReadFrequently: !0
                            }), i && "transparent" !== i ? (c.fillStyle = i, c.fillRect(0, 0, n, s)) : c.clearRect(0, 0, n, s), this._renderContent(c, 1), h = n * t, u = s * t, f = t / 4, l = Math.max(4, Math.round(8 * f)), d = Math.max(10, Math.round(14 * f)), g = Math.max(12, Math.round(18 * f)), m = Math.floor(h / 4), v = (p = m - 2 * l) + g, w = r.length > 0 ? v : 0, y = w + u, b = wx.createOffscreenCanvas({
                                type: "2d",
                                width: h,
                                height: y
                            }), (x = b.getContext("2d")).imageSmoothingEnabled = !1, i && "transparent" !== i ? (x.fillStyle = i, x.fillRect(0, 0, b.width, b.height)) : x.clearRect(0, 0, b.width, b.height), C = l, I = l, e.next = 2, this._loadImage("/assets/base/face.png", null);
                        case 2:
                            F = e.sent, k = 0;
                        case 3:
                            if (!(k < r.length)) {
                                e.next = 6;
                                break
                            }
                            return O = r[k], x.save(), x.translate(C, I), e.next = 4, this._drawItemThumbnail(x, O, p, null, F);
                        case 4:
                            x.fillStyle = "black" === i || "transparent" === i ? "#ffffff" : "#000000", x.font = "".concat(d, "px sans-serif"), x.textAlign = "center", A = O.title || O.name || "", M = p + 10, S = A, x.measureText(S).width > M && (_ = Math.floor(M / d), S = A.substring(0, Math.max(_, 1)) + ".."), x.fillText(S, p / 2, p + Math.max(2, Math.round(.2 * d))), x.restore(), C += m;
                        case 5:
                            k++, e.next = 3;
                            break;
                        case 6:
                            return x.drawImage(o, 0, 0, n, s, 0, w, h, u), e.abrupt("return", new Promise((function(e, t) {
                                wx.canvasToTempFilePath({
                                    x: 0,
                                    y: 0,
                                    width: b.width,
                                    height: b.height,
                                    destWidth: b.width,
                                    destHeight: b.height,
                                    canvas: b,
                                    fileType: "png",
                                    quality: 1,
                                    success: function(t) {
                                        return e(t.tempFilePath)
                                    },
                                    fail: t
                                })
                            })));
                        case 7:
                        case "end":
                            return e.stop()
                    }
                }), e, this)
            }))), function() {
                return d.apply(this, arguments)
            })
        }, {
            key: "draw",
            value: function() {
                if (this.drawBatchDepth > 0) this.drawPending = !0;
                else if (this.ctx) {
                    var e = this.ctx,
                        t = this.canvas,
                        a = this.viewport,
                        r = a.dpr,
                        i = a.drawWidth,
                        n = a.drawHeight,
                        s = a.offsetX,
                        o = a.offsetY,
                        c = a.logicalWidth,
                        h = a.logicalHeight;
                    e.save(), e.setTransform(1, 0, 0, 1, 0, 0), e.clearRect(0, 0, t.width, t.height), this.bgColor && "transparent" !== this.bgColor && (e.fillStyle = this.bgColor, e.fillRect(0, 0, t.width, t.height)), e.restore(), this.ensureBuffer(c, h);
                    var u = this.bufferCtx;
                    if (u) {
                        if (this.isSharedBuffer) {
                            var f = this.getPreviewFit(i, n, c, h, r),
                                l = Math.round((i - c * f) / 2 * r) / r,
                                d = Math.round((n - h * f) / 2 * r) / r;
                            e.save(), e.setTransform(r * f, 0, 0, r * f, r * l, r * d), this.configurePreviewSmoothing(e), this._renderContent(e), e.restore()
                        } else {
                            u.save(), u.setTransform(1, 0, 0, 1, 0, 0), u.clearRect(0, 0, c, h), u.imageSmoothingEnabled = !1, this._renderContent(u), u.restore();
                            var g = this.getPreviewFit(i, n, c, h, r),
                                m = c * g,
                                p = h * g,
                                v = Math.round((s + (i - m) / 2) * r) / r,
                                w = Math.round((o + (n - p) / 2) * r) / r;
                            if ("hd" === this.previewQuality) try {
                                this.drawNearestNeighbor(e, u, c, h, v, w, m, p, r)
                            } catch (t) {
                                console.warn("[renderer] nearest-neighbor preview failed, using canvas scaling", t), e.save(), e.setTransform(r, 0, 0, r, 0, 0), this.configurePreviewSmoothing(e), e.drawImage(this.bufferCanvas, 0, 0, c, h, v, w, m, p), e.restore()
                            } else e.save(), e.setTransform(r, 0, 0, r, 0, 0), this.configurePreviewSmoothing(e), e.drawImage(this.bufferCanvas, 0, 0, c, h, v, w, m, p), e.restore()
                        }
                        this.previewUpdater && this.previewUpdater(this.getPreviewLayers())
                    }
                }
            }
        }]);
        var d, g, m, p, v, w, y, b, x
    }();
}, {
    isPage: false,
    isComponent: false,
    currentFile: '0CA6819025E27CEC6AC0E997E9F52453.js'
});;
__wxRoute = undefined;
__wxRouteBegin = undefined;
__wxAppCurrentFile__ = undefined;
define("16DB9BC725E27CEC70BDF3C038462453.js", function(require, module, exports, window, document, frames, self, location, navigator, localStorage, history, Caches, screen, alert, confirm, prompt, XMLHttpRequest, WebSocket, Reporter, webkit, WeixinJSCore) {
    "use strict";
    Object.defineProperty(exports, "__esModule", {
        value: !0
    }), exports.ActorRenderer = void 0;
    var e = require("@babel/runtime/helpers/objectSpread2.js"),
        r = require("@babel/runtime/helpers/createForOfIteratorHelper.js"),
        t = require("@babel/runtime/helpers/classCallCheck.js"),
        a = require("@babel/runtime/helpers/createClass.js"),
        n = require("D255150025E27CECB4337D077C062453.js");
    exports.ActorRenderer = function() {
        return a((function e() {
            t(this, e)
        }), [{
            key: "setSceneActorPosition",
            value: function(e, r) {
                this.sceneActor.x = e, this.sceneActor.y = r, this.draw()
            }
        }, {
            key: "setActorDirection",
            value: function(e) {
                this.actor.direction = e, this.draw()
            }
        }], [{
            key: "draw",
            value: function(e, t) {
                var a, n = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
                    i = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
                    o = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "none",
                    l = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 1,
                    s = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : null,
                    c = t.getRenderList(o),
                    d = r(c);
                try {
                    for (d.s(); !(a = d.n()).done;) {
                        var v = a.value;
                        this.drawItem(e, v, n, i, t.direction, l, s)
                    }
                } catch (e) {
                    d.e(e)
                } finally {
                    d.f()
                }
            }
        }, {
            key: "drawItem",
            value: function(t, a, i, o, l) {
                var s = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 1,
                    c = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : null,
                    d = a.frame,
                    v = a.x,
                    h = a.y;
                if (d.composedFrames && d.composedFrames.length > 0) {
                    var u, f = r(d.composedFrames);
                    try {
                        for (f.s(); !(u = f.n()).done;) {
                            var m = u.value;
                            this.drawItem(t, e(e({}, a), {}, {
                                frame: m
                            }), i, o, l, s, c)
                        }
                    } catch (e) {
                        f.e(e)
                    } finally {
                        f.f()
                    }
                } else {
                    var g = (i + v) * s,
                        I = (o + h) * s;
                    if (!d.isEmpty) {
                        var y = d.isFlipped,
                            p = c ? c(d, s) : null,
                            w = p || d.image || d.canvas,
                            T = p ? null : d.rect;
                        if (y) {
                            t.save();
                            var b = (d.rect ? d.rect.w : d.width) * s,
                                E = (d.rect ? d.rect.h : d.height || n.SPRITE_UNIT.HEIGHT, n.SPRITE_UNIT.WIDTH * s),
                                R = n.SPRITE_UNIT.HEIGHT * s;
                            t.translate(g + b, I), t.scale(-1, 1), T ? t.drawImage(w, T.x, T.y, T.w, T.h, 0, 0, E, R) : t.drawImage(w, 0, 0, E, R), t.restore()
                        } else {
                            var x = n.SPRITE_UNIT.WIDTH * s,
                                H = n.SPRITE_UNIT.HEIGHT * s;
                            T ? t.drawImage(w, T.x, T.y, T.w, T.h, g, I, x, H) : t.drawImage(w, g, I, x, H)
                        }
                    }
                }
            }
        }, {
            key: "drawBig",
            value: function(t, a) {
                var n, i = this,
                    o = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
                    l = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
                    s = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "none",
                    c = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 1,
                    d = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : null,
                    v = a.getBigRenderList(s),
                    h = r(v);
                try {
                    var u = function() {
                        var a = n.value;
                        if (a.frame.isEmpty) return 0;
                        var v = a.frame,
                            h = a.x,
                            u = a.y;
                        if (v.composedFrames && v.composedFrames.length > 0) {
                            var f, m = r(v.composedFrames);
                            try {
                                var g = function() {
                                    var r = f.value;
                                    i.drawBig(t, {
                                        getBigRenderList: function() {
                                            return [e(e({}, a), {}, {
                                                frame: r
                                            })]
                                        }
                                    }, o, l, s, c, d)
                                };
                                for (m.s(); !(f = m.n()).done;) g()
                            } catch (e) {
                                m.e(e)
                            } finally {
                                m.f()
                            }
                            return 0
                        }
                        var I = (o + h) * c,
                            y = (l + u) * c,
                            p = v.width * c,
                            w = v.height * c,
                            T = d ? d(v, c) : null,
                            b = T || v.image || v.canvas,
                            E = T ? null : v.rect;
                        E ? t.drawImage(b, E.x, E.y, E.w, E.h, I, y, p, w) : t.drawImage(b, I, y, p, w)
                    };
                    for (h.s(); !(n = h.n()).done;) u()
                } catch (e) {
                    h.e(e)
                } finally {
                    h.f()
                }
            }
        }])
    }();
}, {
    isPage: false,
    isComponent: false,
    currentFile: '16DB9BC725E27CEC70BDF3C038462453.js'
});;
__wxRoute = undefined;
__wxRouteBegin = undefined;
__wxAppCurrentFile__ = undefined;
define("1ABFE6E425E27CEC7CD98EE3F1752453.js", function(require, module, exports, window, document, frames, self, location, navigator, localStorage, history, Caches, screen, alert, confirm, prompt, XMLHttpRequest, WebSocket, Reporter, webkit, WeixinJSCore) {
    "use strict";
    Object.defineProperty(exports, "__esModule", {
        value: !0
    }), exports.dataManager = void 0;
    var e = require("@babel/runtime/helpers/createForOfIteratorHelper.js");
    require("@babel/runtime/helpers/Objectentries.js"), require("@babel/runtime/helpers/Arrayincludes.js");
    var t = require("@babel/runtime/helpers/typeof.js"),
        r = require("@babel/runtime/helpers/slicedToArray.js"),
        a = require("@babel/runtime/helpers/objectSpread2.js"),
        i = require("@babel/runtime/helpers/toConsumableArray.js"),
        s = require("@babel/runtime/helpers/regeneratorRuntime.js"),
        n = require("@babel/runtime/helpers/asyncToGenerator.js"),
        o = require("@babel/runtime/helpers/classCallCheck.js"),
        c = require("@babel/runtime/helpers/createClass.js"),
        l = require("5EEDC96725E27CEC388BA16046C52453.js"),
        u = require("B762D36725E27CECD104BB60E7D52453.js"),
        f = require("5DDE445625E27CEC3BB82C5112E52453.js"),
        h = require("7BFA003025E27CEC1D9C6837E0652453.js"),
        m = "pkt_cache_v3_",
        v = {
            clot: ["girl", "boy"],
            pant: ["girl", "boy"],
            bear: ["boy"],
            wing: ["all"],
            trans: ["all"],
            emotion: ["girl", "boy", "all"],
            face: ["girl", "boy", "all"]
        },
        p = function() {
            return c((function e() {
                o(this, e), this.memoryCache = {}, this.memoryCacheTimestamps = {}, this.memoryOnlyKeys = new Set, this.favorites = null, this.favoriteKeys = null, this._purgedOldPrefixes = !1, this.blacklistRequest = null
            }), [{
                key: "applyFavoriteList",
                value: function(e) {
                    var t = [],
                        r = new Set;
                    return (Array.isArray(e) ? e : []).forEach((function(e) {
                        var a = (0, h.normalizeFavoriteEntry)(e);
                        a && a.fileName && !r.has(a.fileName) && (r.add(a.fileName), t.push(a))
                    })), this.favorites = t, this.favoriteKeys = r, t
                }
            }, {
                key: "loadFavorites",
                value: function() {
                    if (!this.favorites) try {
                        var e = wx.getStorageSync("pkt_favorites_v1") || [];
                        this.applyFavoriteList(e)
                    } catch (e) {
                        this.applyFavoriteList([])
                    }
                }
            }, {
                key: "hydrateFavorites",
                value: (g = n(s().mark((function e() {
                    var t, r;
                    return s().wrap((function(e) {
                        for (;;) switch (e.prev = e.next) {
                            case 0:
                                return e.prev = 0, e.next = 1, (0, f.loadFavorites)();
                            case 1:
                                t = e.sent, this.applyFavoriteList(t || []), e.next = 3;
                                break;
                            case 2:
                                e.prev = 2, r = e.catch(0), this.favorites || this.applyFavoriteList([]), console.error("Hydrate favorites failed", r);
                            case 3:
                                return e.abrupt("return", this.favorites);
                            case 4:
                            case "end":
                                return e.stop()
                        }
                    }), e, this, [
                        [0, 2]
                    ])
                }))), function() {
                    return g.apply(this, arguments)
                })
            }, {
                key: "getFavoriteItems",
                value: function() {
                    return this.favorites || this.loadFavorites(), this.favorites.slice()
                }
            }, {
                key: "isFavorite",
                value: function(e) {
                    return this.favorites || this.loadFavorites(), !!(e && this.favoriteKeys && this.favoriteKeys.has(e))
                }
            }, {
                key: "toggleFavorite",
                value: function(e) {
                    this.favorites || this.loadFavorites();
                    var t = "string" == typeof e ? e : e && e.fileName;
                    if (!t) return !1;
                    if (this.favoriteKeys.has(t)) return this.favorites = this.favorites.filter((function(e) {
                        return e.fileName !== t
                    })), this.favoriteKeys.delete(t), this.saveFavorites(), !1;
                    var r = (0, h.buildFavoriteFromItem)("string" == typeof e ? {
                        fileName: t
                    } : e);
                    return !!r && (this.favorites = [r].concat(i(this.favorites)), this.favoriteKeys.add(t), this.saveFavorites(), !0)
                }
            }, {
                key: "addImportedAsset",
                value: function(e) {
                    this.favorites || this.loadFavorites();
                    var t = (0, h.normalizeFavoriteEntry)(a(a({}, e), {}, {
                        isImported: !0,
                        addedAt: e && e.addedAt ? e.addedAt : Date.now()
                    }));
                    return !(!t || !t.fileName) && (!this.favoriteKeys.has(t.fileName) && (this.favorites = [t].concat(i(this.favorites)), this.favoriteKeys.add(t.fileName), this.saveFavorites(), !0))
                }
            }, {
                key: "updateImportedAsset",
                value: function(e, t) {
                    this.favorites || this.loadFavorites();
                    var r = String(t || "").trim();
                    if (!e || !r) return !1;
                    var a = !1;
                    return this.favorites = this.favorites.map((function(t) {
                        return t.fileName === e && t.isImported ? (a = !0, Object.assign({}, t, {
                            name: r
                        })) : t
                    })), a && this.saveFavorites(), a
                }
            }, {
                key: "deleteImportedAsset",
                value: function(e) {
                    this.favorites || this.loadFavorites();
                    var t = this.favorites.find((function(t) {
                        return t.fileName === e
                    }));
                    return !!t && (this.favorites = this.favorites.filter((function(t) {
                        return t.fileName !== e
                    })), this.favoriteKeys.delete(e), t.isImported && ((0, h.removeCustomImage)(t.imageRelPath || t.imagePath), (0, h.removeCustomImage)(t.animateImageRelPath || t.animateImagePath)), this.saveFavorites(), !0)
                }
            }, {
                key: "replaceFavorites",
                value: function(e) {
                    return this.applyFavoriteList(e), this.saveFavorites(), this.favorites.slice()
                }
            }, {
                key: "saveFavorites",
                value: function() {
                    var e = Array.isArray(this.favorites) ? this.favorites : [];
                    (0, f.saveFavorites)(e).catch((function(e) {
                        console.error("Save favorites failed", e)
                    }))
                }
            }, {
                key: "get",
                value: function(e) {
                    var t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 864e5;
                    if (Object.prototype.hasOwnProperty.call(this.memoryCache, e)) {
                        var r = this.memoryCacheTimestamps[e] || 0;
                        if (Date.now() - r < t) return this.memoryCache[e];
                        delete this.memoryCache[e], delete this.memoryCacheTimestamps[e]
                    }
                    if (this.memoryOnlyKeys.has(e)) return null;
                    try {
                        var a = wx.getStorageSync(m + e);
                        if (a) {
                            if (Date.now() - a.timestamp < t) return this.memoryCache[e] = a.data, this.memoryCacheTimestamps[e] = a.timestamp, a.data;
                            wx.removeStorageSync(m + e)
                        }
                    } catch (t) {
                        console.warn("Cache Read Error", e, t)
                    }
                    return null
                }
            }, {
                key: "purgeLegacyCachePrefixes",
                value: function() {
                    if (!this._purgedOldPrefixes) {
                        this._purgedOldPrefixes = !0;
                        try {
                            var e = wx.getStorageInfoSync();
                            (e && e.keys || []).forEach((function(e) {
                                if (0 === e.indexOf("pkt_cache_v1_") || 0 === e.indexOf("pkt_cache_v2_")) try {
                                    wx.removeStorageSync(e)
                                } catch (e) {}
                            }))
                        } catch (e) {}
                    }
                }
            }, {
                key: "set",
                value: function(e, t) {
                    var r;
                    this.memoryCache[e] = t, this.memoryCacheTimestamps[e] = Date.now();
                    try {
                        if (r = {
                                data: t,
                                timestamp: Date.now()
                            }, JSON.stringify(r).length > 716800) return void this.memoryOnlyKeys.add(e)
                    } catch (t) {
                        return void this.memoryOnlyKeys.add(e)
                    }
                    try {
                        this.purgeLegacyCachePrefixes(), wx.setStorageSync(m + e, r), this.memoryOnlyKeys.delete(e)
                    } catch (t) {
                        this.memoryOnlyKeys.add(e);
                        try {
                            wx.removeStorageSync(m + e)
                        } catch (e) {}
                        this.purgeLegacyCachePrefixes(), console.warn("Cache Write skipped (memory only):", e, t && t.message ? t.message : t)
                    }
                }
            }, {
                key: "fetchCategoryItems",
                value: (k = n(s().mark((function e(t, a) {
                    var n, o, c, l, u, f, h, m;
                    return s().wrap((function(e) {
                        for (;;) switch (e.prev = e.next) {
                            case 0:
                                return e.next = 1, Promise.all([this.fetchRawItems(t, a), this.fetchRawItems(t, "all"), this.fetchBlacklist()]);
                            case 1:
                                return n = e.sent, o = r(n, 3), c = o[0], l = o[1], u = o[2], f = [].concat(i(l), i(c)), h = new Map, m = [], f.forEach((function(e) {
                                    e.fileName && e.fileName.includes("_Animate") ? m.push(e) : h.has(e.fileName) || h.set(e.fileName, e)
                                })), m.forEach((function(e) {
                                    var t = e.fileName.replace("_Animate", "");
                                    if (h.has(t)) {
                                        var r = h.get(t);
                                        r.animate || (r.animate = {}), r.animate.isAnimated = !0
                                    }
                                })), e.abrupt("return", this.applyBlacklist(Array.from(h.values()), u));
                            case 2:
                            case "end":
                                return e.stop()
                        }
                    }), e, this)
                }))), function(e, t) {
                    return k.apply(this, arguments)
                })
            }, {
                key: "fetchRawItems",
                value: (b = n(s().mark((function e(a, i) {
                    var n, o, c, l, u, f, h, m, p;
                    return s().wrap((function(e) {
                        for (;;) switch (e.prev = e.next) {
                            case 0:
                                if (!["love", "save"].includes(a)) {
                                    e.next = 1;
                                    break
                                }
                                return e.abrupt("return", []);
                            case 1:
                                if (!(n = v[a]) || n.includes(i)) {
                                    e.next = 2;
                                    break
                                }
                                return e.abrupt("return", []);
                            case 2:
                                if (o = "raw_".concat(a, "_").concat(i), !(c = this.get(o))) {
                                    e.next = 3;
                                    break
                                }
                                return e.abrupt("return", c);
                            case 3:
                                return e.next = 4, this.fetchOfficialRawItems(a, i);
                            case 4:
                                if (!((l = e.sent) && l.length > 0)) {
                                    e.next = 5;
                                    break
                                }
                                return this.set(o, l), e.abrupt("return", l);
                            case 5:
                                return u = "face" === a ? "emotion" : a, f = "https://img-base-eo.pktgf.top/name/".concat(a, "/").concat(i, "/name.json"), e.prev = 6, e.next = 7, new Promise((function(e) {
                                    wx.request({
                                        url: f,
                                        success: e,
                                        fail: e
                                    })
                                }));
                            case 7:
                                if (200 !== (h = e.sent).statusCode || !h.data || "object" !== t(h.data)) {
                                    e.next = 8;
                                    break
                                }
                                return m = Object.entries(h.data).map((function(e) {
                                    var s = r(e, 2),
                                        n = s[0],
                                        o = s[1],
                                        c = "string" == typeof o ? o : o.name || n,
                                        l = "object" === t(o) && o.animate ? o.animate : null,
                                        f = "object" === t(o) && o.transformation ? o.transformation : null,
                                        h = "object" === t(o) && Array.isArray(o.hideParts) ? o.hideParts : null;
                                    return {
                                        fileName: n,
                                        name: c,
                                        url: "https://img-base-eo.pktgf.top/img/".concat(u, "/").concat(i, "/").concat(n),
                                        animate: l,
                                        transformation: f,
                                        hideParts: h,
                                        category: a
                                    }
                                })), this.set(o, m), e.abrupt("return", m);
                            case 8:
                                e.next = 10;
                                break;
                            case 9:
                                e.prev = 9, p = e.catch(6), console.error("Fetch ".concat(a, "/").concat(i, " failed"), p);
                            case 10:
                                return e.abrupt("return", []);
                            case 11:
                            case "end":
                                return e.stop()
                        }
                    }), e, this, [
                        [6, 9]
                    ])
                }))), function(e, t) {
                    return b.apply(this, arguments)
                })
            }, {
                key: "fetchOfficialRawItems",
                value: (d = n(s().mark((function e(a, i) {
                    var n, o, c, u;
                    return s().wrap((function(e) {
                        for (;;) switch (e.prev = e.next) {
                            case 0:
                                return n = "face" === a ? "emotion" : a, e.prev = 1, e.next = 2, (0, l.fetchOfficialNameList)(n, i);
                            case 2:
                                if ((o = e.sent) && "object" === t(o)) {
                                    e.next = 3;
                                    break
                                }
                                return e.abrupt("return", []);
                            case 3:
                                return c = "face" === a ? "emotion" : a, e.abrupt("return", Object.entries(o).map((function(e) {
                                    var s = r(e, 2),
                                        n = s[0],
                                        o = s[1],
                                        l = o && "object" === t(o) ? o : {},
                                        u = "string" == typeof o ? o : l.name || n,
                                        f = l.animate || null,
                                        h = l.transformation || null,
                                        m = Array.isArray(l.hideParts) ? l.hideParts : null;
                                    return {
                                        fileName: n,
                                        name: u,
                                        url: "https://img-base-eo.pktgf.top/img/".concat(c, "/").concat(i, "/").concat(n),
                                        animate: f,
                                        transformation: h,
                                        hideParts: m,
                                        category: a,
                                        renderHints: l.renderHints || null
                                    }
                                })));
                            case 4:
                                return e.prev = 4, u = e.catch(1), console.warn("Official fetch ".concat(a, "/").concat(i, " failed, falling back"), u), e.abrupt("return", []);
                            case 5:
                            case "end":
                                return e.stop()
                        }
                    }), e, null, [
                        [1, 4]
                    ])
                }))), function(e, t) {
                    return d.apply(this, arguments)
                })
            }, {
                key: "fetchBlacklist",
                value: (y = n(s().mark((function e() {
                    var t = this;
                    return s().wrap((function(e) {
                        for (;;) switch (e.prev = e.next) {
                            case 0:
                                if (!this.blacklistRequest) {
                                    e.next = 1;
                                    break
                                }
                                return e.abrupt("return", this.blacklistRequest);
                            case 1:
                                return this.blacklistRequest = n(s().mark((function e() {
                                    var r, a, i, n, o;
                                    return s().wrap((function(e) {
                                        for (;;) switch (e.prev = e.next) {
                                            case 0:
                                                return r = null, e.prev = 1, e.next = 2, new Promise((function(e, t) {
                                                    wx.request({
                                                        url: "https://www.pktgf.top/api/outfits/blacklist",
                                                        method: "GET",
                                                        timeout: 8e3,
                                                        success: e,
                                                        fail: t
                                                    })
                                                }));
                                            case 2:
                                                if ((a = e.sent) && 200 === a.statusCode) {
                                                    e.next = 3;
                                                    break
                                                }
                                                throw new Error("HTTP ".concat(a ? a.statusCode : "unknown"));
                                            case 3:
                                                if (i = t.extractBlacklistFilenames(a.data)) {
                                                    e.next = 4;
                                                    break
                                                }
                                                throw new Error("Invalid blacklist response");
                                            case 4:
                                                return n = Array.from(new Set(i.map((function(e) {
                                                    return t.normalizeBlacklistFilename(e)
                                                })).filter(Boolean))), e.abrupt("return", n);
                                            case 5:
                                                return e.prev = 5, o = e.catch(1), r = o, console.warn("Fetch blacklist failed", r), e.abrupt("return", null);
                                            case 6:
                                            case "end":
                                                return e.stop()
                                        }
                                    }), e, null, [
                                        [1, 5]
                                    ])
                                })))(), e.prev = 2, e.next = 3, this.blacklistRequest;
                            case 3:
                                return e.abrupt("return", e.sent);
                            case 4:
                                return e.prev = 4, this.blacklistRequest = null, e.finish(4);
                            case 5:
                            case "end":
                                return e.stop()
                        }
                    }), e, this, [
                        [2, , 4, 5]
                    ])
                }))), function() {
                    return y.apply(this, arguments)
                })
            }, {
                key: "extractBlacklistFilenames",
                value: function(e) {
                    if (Array.isArray(e)) return e;
                    if (!e || "object" !== t(e)) return null;
                    var r = [e.filenames, e.blacklist, e.items, e.data && e.data.filenames, e.data && e.data.blacklist].find(Array.isArray);
                    if (r) return r;
                    var a = e.data && !Array.isArray(e.data) ? e.data : e;
                    if (a && "object" === t(a) && !Array.isArray(a)) {
                        var i = Object.keys(a);
                        if (i.length && i.every((function(e) {
                                return /\.(png|jpe?g|gif)$/i.test(e) || /^[fmu]_[a-z]+\d+$/i.test(e)
                            }))) return i
                    }
                    return null
                }
            }, {
                key: "normalizeBlacklistFilename",
                value: function(e) {
                    if (e && "object" === t(e) && (e = e.filename || e.fileName || e.path || ""), "string" != typeof e) return "";
                    var r = e.trim().replace(/\\/g, "/").split(/[?#]/, 1)[0];
                    return (r = r.slice(r.lastIndexOf("/") + 1).toLowerCase()) || ""
                }
            }, {
                key: "applyBlacklist",
                value: function(e, t) {
                    var r = this;
                    if (!Array.isArray(e)) return [];
                    if (!Array.isArray(t) || 0 === t.length) return e;
                    var a = new Set(t.map((function(e) {
                        return r.normalizeBlacklistFilename(e)
                    })).filter(Boolean));
                    return e.filter((function(e) {
                        var t = r.normalizeBlacklistFilename(String(e && e.fileName || "")),
                            i = t.replace(/\.[^.]+$/, "");
                        return !a.has(t) && !a.has(i)
                    }))
                }
            }, {
                key: "fetchPropMap",
                value: (p = n(s().mark((function e() {
                    return s().wrap((function(e) {
                        for (;;) switch (e.prev = e.next) {
                            case 0:
                                return e.abrupt("return", {});
                            case 1:
                            case "end":
                                return e.stop()
                        }
                    }), e)
                }))), function() {
                    return p.apply(this, arguments)
                })
            }, {
                key: "clearAll",
                value: function() {
                    this.memoryCache = {}, this.memoryCacheTimestamps = {}, this.memoryOnlyKeys = new Set, this.blacklistRequest = null;
                    try {
                        var t, r = wx.getStorageInfoSync().keys || [],
                            a = e(r);
                        try {
                            for (a.s(); !(t = a.n()).done;) {
                                var i = t.value;
                                if (0 === i.indexOf("pkt_cache_v1_") || 0 === i.indexOf("pkt_cache_v2_") || 0 === i.indexOf(m)) try {
                                    wx.removeStorageSync(i)
                                } catch (e) {}
                            }
                        } catch (e) {
                            a.e(e)
                        } finally {
                            a.f()
                        }(0, l.clearOfficialResourceCache)(), (0, u.clearOfficialZipCache)(), console.log("Cache cleared")
                    } catch (e) {
                        console.error("Clear cache failed", e)
                    }
                }
            }]);
            var p, y, d, b, k, g
        }();
    exports.dataManager = new p;
}, {
    isPage: false,
    isComponent: false,
    currentFile: '1ABFE6E425E27CEC7CD98EE3F1752453.js'
});;
__wxRoute = undefined;
__wxRouteBegin = undefined;
__wxAppCurrentFile__ = undefined;
define("341AD9D125E27CEC527CB1D6E7952453.js", function(require, module, exports, window, document, frames, self, location, navigator, localStorage, history, Caches, screen, alert, confirm, prompt, XMLHttpRequest, WebSocket, Reporter, webkit, WeixinJSCore) {
    "use strict";
    Object.defineProperty(exports, "__esModule", {
        value: !0
    }), exports.analyzeFurnitureInteraction = function(e, t) {
        var a = n(e && e.behaviour).map((function(e) {
                return e.type.toLowerCase()
            })),
            i = String(e && e.functionType || "").trim().toLowerCase(),
            l = String(e && e.Functions || ""),
            u = "static",
            s = "查看互动";
        a.includes("getequip") ? (u = "oneshot", s = "提起道具") : t <= 1 ? (u = "static", s = "显示人物") : 1 === e.animationMode || 3 === e.animationMode ? (u = "autoplay", s = "暂停动画") : "randomstate3" === i || "giftbox" === i || /^(随机|状态转换|计数|红绿灯)/.test(l) ? (u = "cycle", s = "切换状态") : a.some((function(e) {
            return ["open", "light", "upanddown"].includes(e)
        })) ? (u = "toggle", s = "开关切换") : a.includes("animate") || 2 === e.animationMode ? (u = "oneshot", s = "触发一次") : a.some((function(e) {
            return ["usefunction", "usetfunction"].includes(e)
        })) && (u = "cycle", s = "执行互动");
        return {
            mode: u,
            triggerLabel: s,
            description: r[u],
            actorEffect: o(e),
            startsPlaying: "autoplay" === u
        }
    }, exports.buildFurnitureDetailRows = function(e) {
        return e ? [{
            label: "价格",
            value: Number(e.dollar) > 0 ? "".concat(e.dollar, " 金币") : Number(e.coin) > 0 ? "".concat(e.coin, " 银币") : "未标注"
        }, {
            label: "交易",
            value: e.tradeable ? "可交易" : "不可交易"
        }, {
            label: "分类",
            value: e.categoryName || e.categoryId || "未分类"
        }] : []
    }, exports.getActorRootOffset = function(r, n) {
        if (!r) return {
            x: 0,
            y: 0
        };
        if ("bath" === r.action) return {
            x: 25,
            y: 40
        };
        var a = t[r.action] ? t[r.action].offset : "stand",
            o = e[a] || e.stand;
        return o[n] || o[1]
    }, exports.getFurnitureActorEffect = o, exports.getFurniturePlacementOptions = function(e, t, r, n) {
        return t && t.rooted ? function(e, t, r) {
            if (!e.length) return [];
            if (1 === e.length) return e[0];
            if (!Array.isArray(r) || r.length !== e.length) return e[0];
            var n = 5 === t ? 3 : 1 === t ? 7 : t,
                a = r.indexOf(n);
            return a >= 0 && e[a] ? e[a] : e[0]
        }(l(e && e.surfaceLoc), r, n) : []
    }, exports.mapFurnitureDirectionToActorDirection = function(e) {
        return 1 === e ? 0 : 3 === e ? 1 : 5 === e ? 2 : 7 === e ? 3 : 1
    }, exports.parseAnchorGroups = l, exports.parseFurnitureBehaviours = n, exports.resolveActorDirection = function(e, t, r, n) {
        if (!t) return r || 3;
        var a = 13518 !== Number(e && e.type) || "lie" !== t.action && "bath" !== t.action ? u(e, r, n) : null;
        if (null !== a) return a;
        if ("swim" === t.action) {
            return [14160, 14167, 14478, 14727, 14728, 14729, 14730].includes(Number(e && e.type)) && (r || t.direction) || 3
        }
        return r || t.direction || 3
    }, exports.resolveActorLayer = function(e, t) {
        return Number(e && e.otherOverMe) > 0 ? "behind" : Number(e && e.meOverOther) > 0 ? "front" : t ? t.layer : "front"
    }, exports.resolveFurnitureSurfaceDirection = u, require("@babel/runtime/helpers/Arrayincludes.js");
    var e = {
            stand: {
                1: {
                    x: 21,
                    y: 47
                },
                3: {
                    x: 19,
                    y: 47
                },
                5: {
                    x: 22,
                    y: 47
                },
                7: {
                    x: 18,
                    y: 48
                }
            },
            sit: {
                1: {
                    x: 22,
                    y: 45
                },
                3: {
                    x: 20,
                    y: 42
                },
                5: {
                    x: 19,
                    y: 43
                },
                7: {
                    x: 19,
                    y: 44
                }
            },
            lie: {
                1: {
                    x: 21,
                    y: 45
                },
                3: {
                    x: 21,
                    y: 44
                },
                5: {
                    x: 19,
                    y: 42
                },
                7: {
                    x: 21,
                    y: 43
                }
            }
        },
        t = {
            stand: {
                label: "站立",
                frame: {
                    body: 0,
                    arm: 0,
                    leg: 0
                },
                rooted: !0,
                layer: "front",
                offset: "stand"
            },
            sit: {
                label: "坐下",
                frame: {
                    body: 0,
                    arm: 0,
                    leg: 3
                },
                rooted: !0,
                layer: "front",
                offset: "sit"
            },
            lie: {
                label: "躺下",
                frame: {
                    body: 0,
                    arm: 0,
                    leg: 4
                },
                rooted: !0,
                layer: "behind",
                offset: "lie"
            },
            bath: {
                label: "泡澡",
                frame: {
                    body: 1,
                    arm: 0,
                    leg: 4
                },
                rooted: !0,
                layer: "behind",
                offset: "bath"
            },
            swim: {
                label: "游泳",
                frame: {
                    body: 0,
                    arm: 19,
                    leg: 5
                },
                rooted: !0,
                layer: "behind",
                offset: "stand"
            },
            open: {
                label: "开启动作",
                frame: {
                    body: 0,
                    arm: 9,
                    leg: 0
                },
                rooted: !1,
                layer: "front",
                offset: "stand"
            },
            look: {
                label: "查看",
                frame: {
                    body: 0,
                    arm: 0,
                    leg: 0
                },
                rooted: !0,
                layer: "front",
                offset: "stand"
            },
            hold: {
                label: "提物",
                frame: {
                    body: 0,
                    arm: 0,
                    leg: 0
                },
                rooted: !1,
                layer: "front",
                offset: "stand"
            },
            animate: {
                label: "联动动画",
                frame: {
                    body: 0,
                    arm: 0,
                    leg: 0
                },
                rooted: !0,
                layer: "front",
                offset: "stand"
            }
        },
        r = {
            static: "该家具没有连续帧变化，保留官方静态外观和人物联动。",
            autoplay: "该家具进入房间后会按官方规则自动循环播放。",
            toggle: "点击后会在开启和关闭状态之间切换。",
            cycle: "点击后会依次切换官方状态帧。",
            oneshot: "点击后会按官方顺序播放一轮动画。"
        };

    function n(e) {
        return e ? String(e).split("&").map((function(e) {
            return e.trim()
        })).filter(Boolean).map((function(e) {
            var t = e.split(/\s+/).filter(Boolean);
            return {
                type: t[0] || e,
                label: t[1] || t[0] || e,
                raw: e
            }
        })) : []
    }

    function a(e) {
        return e ? e.includes("躺") ? "lie" : e.includes("坐") ? "sit" : e.includes("游") ? "swim" : e.includes("泡") || e.includes("澡") ? "bath" : e.includes("看") || e.includes("查看") ? "look" : e.includes("开") || e.includes("启动") ? "open" : e.includes("站") ? "stand" : null : null
    }

    function o(e) {
        var r = n(e && e.behaviour)[0];
        if (!r) return null;
        var o = null;
        switch (String(r.type || "").toLowerCase()) {
            case "getequip":
                o = "hold";
                break;
            case "sit":
            case "sitaline":
                o = "sit";
                break;
            case "lie":
                o = "lie";
                break;
            case "bath":
            case "bath15858":
                o = "bath";
                break;
            case "swim":
                o = "swim";
                break;
            case "open":
            case "light":
                o = "open";
                break;
            case "transport":
            case "teleportdirect":
                o = "look";
                break;
            case "animate":
                o = a(r.label) || (e.surfaceLoc ? "animate" : null);
                break;
            default:
                o = a(r.label)
        }
        return o && t[o] ? {
            action: o,
            label: t[o].label,
            direction: Number(e.interactDir) || null,
            useSwimsuit: "bath" === o || "swim" === o,
            rooted: t[o].rooted,
            layer: t[o].layer,
            frame: t[o].frame
        } : null
    }

    function i(e) {
        var t = String(e || "").trim().match(/^(-?\d+)\s+(-?\d+)$/);
        if (!t) return null;
        var r = {
            x: Number.parseInt(t[1], 10),
            y: Number.parseInt(t[2], 10)
        };
        return 0 === r.x && 0 === r.y ? null : r
    }

    function l(e) {
        return e ? String(e).split("&").map((function(e) {
            return e.split("$").map(i).filter(Boolean)
        })).filter((function(e) {
            return e.length
        })) : []
    }

    function u(e, t, r) {
        var n, a = function(e) {
            return e ? String(e).split("&").map((function(e) {
                return e.split("$").map((function(e) {
                    return Number.parseInt(e, 10)
                })).filter((function(e) {
                    return [1, 3, 5, 7].includes(e)
                }))
            })).filter((function(e) {
                return e.length
            })) : []
        }(e && e.surfaceDir);
        if (!a.length) return null;
        var o = a[0] || [],
            i = a[1] || o,
            l = null !== (n = (7 === t || 1 === t ? i : o)[r]) && void 0 !== n ? n : null;
        return null === l ? null : 5 === t || 1 === t ? 8 - l : l
    }
}, {
    isPage: false,
    isComponent: false,
    currentFile: '341AD9D125E27CEC527CB1D6E7952453.js'
});;
__wxRoute = undefined;
__wxRouteBegin = undefined;
__wxAppCurrentFile__ = undefined;
define("426A41E625E27CEC240C29E11F452453.js", function(require, module, exports, window, document, frames, self, location, navigator, localStorage, history, Caches, screen, alert, confirm, prompt, XMLHttpRequest, WebSocket, Reporter, webkit, WeixinJSCore) {
    "use strict";
    Object.defineProperty(exports, "__esModule", {
        value: !0
    }), exports.createCanvasImage = function(e) {
        var r = e.createImage();
        try {
            r.referrerPolicy = "no-referrer"
        } catch (e) {}
        return r
    };
}, {
    isPage: false,
    isComponent: false,
    currentFile: '426A41E625E27CEC240C29E11F452453.js'
});;
__wxRoute = undefined;
__wxRouteBegin = undefined;
__wxAppCurrentFile__ = undefined;
define("5DDE445625E27CEC3BB82C5112E52453.js", function(require, module, exports, window, document, frames, self, location, navigator, localStorage, history, Caches, screen, alert, confirm, prompt, XMLHttpRequest, WebSocket, Reporter, webkit, WeixinJSCore) {
    "use strict";
    Object.defineProperty(exports, "__esModule", {
        value: !0
    }), exports.default = void 0, exports.getOutfitStorageKeys = function() {
        return r({}, n)
    }, exports.loadFavorites = o, exports.loadFolders = d, exports.loadSaveSlots = p, exports.loadThumbnailMode = y, exports.outfitStorage = void 0, exports.saveFavorites = i, exports.saveFolders = b, exports.saveSaveSlots = l, exports.saveThumbnailMode = w, exports.setOutfitStorageAdapter = s;
    var r = require("@babel/runtime/helpers/objectSpread2.js"),
        e = require("@babel/runtime/helpers/regeneratorRuntime.js"),
        t = require("@babel/runtime/helpers/asyncToGenerator.js"),
        n = {
            favorites: "pkt_favorites_v1",
            saveSlots: "pkt_outfit_slots_v1",
            folders: "pkt_outfit_folders_v1",
            thumbnailMode: "pkt_outfit_thumbnail_mode_v1"
        };
    var a = {get: function(r) {
            var n = arguments;
            return t(e().mark((function t() {
                var a, s, o;
                return e().wrap((function(e) {
                    for (;;) switch (e.prev = e.next) {
                        case 0:
                            return a = n.length > 1 && void 0 !== n[1] ? n[1] : null, e.prev = 1, s = wx.getStorageSync(r), e.abrupt("return", "" === s || void 0 === s ? a : s);
                        case 2:
                            return e.prev = 2, o = e.catch(1), console.error("[outfit-storage] get failed", r, o), e.abrupt("return", a);
                        case 3:
                        case "end":
                            return e.stop()
                    }
                }), t, null, [
                    [1, 2]
                ])
            })))()
        },
        set: function(r, n) {
            return t(e().mark((function t() {
                var a;
                return e().wrap((function(e) {
                    for (;;) switch (e.prev = e.next) {
                        case 0:
                            return e.prev = 0, wx.setStorageSync(r, n), e.abrupt("return", !0);
                        case 1:
                            return e.prev = 1, a = e.catch(0), console.error("[outfit-storage] set failed", r, a), e.abrupt("return", !1);
                        case 2:
                        case "end":
                            return e.stop()
                    }
                }), t, null, [
                    [0, 1]
                ])
            })))()
        },
        remove: function(r) {
            return t(e().mark((function t() {
                var n;
                return e().wrap((function(e) {
                    for (;;) switch (e.prev = e.next) {
                        case 0:
                            return e.prev = 0, wx.removeStorageSync(r), e.abrupt("return", !0);
                        case 1:
                            return e.prev = 1, n = e.catch(0), console.error("[outfit-storage] remove failed", r, n), e.abrupt("return", !1);
                        case 2:
                        case "end":
                            return e.stop()
                    }
                }), t, null, [
                    [0, 1]
                ])
            })))()
        }
    };

    function s(r) {
        if (!r || "function" != typeof r.get || "function" != typeof r.set) throw new Error("Invalid outfit storage adapter");
        a = r
    }

    function o() {
        return u.apply(this, arguments)
    }

    function u() {
        return (u = t(e().mark((function r() {
            var t, s;
            return e().wrap((function(r) {
                for (;;) switch (r.prev = r.next) {
                    case 0:
                        return r.next = 1, a.get(n.favorites, []);
                    case 1:
                        if (s = r.sent) {
                            r.next = 2;
                            break
                        }
                        s = [];
                    case 2:
                        return t = s, r.abrupt("return", Array.isArray(t) ? t : []);
                    case 3:
                    case "end":
                        return r.stop()
                }
            }), r)
        })))).apply(this, arguments)
    }

    function i(r) {
        return c.apply(this, arguments)
    }

    function c() {
        return (c = t(e().mark((function r(t) {
            return e().wrap((function(r) {
                for (;;) switch (r.prev = r.next) {
                    case 0:
                        return r.abrupt("return", a.set(n.favorites, Array.from(t || [])));
                    case 1:
                    case "end":
                        return r.stop()
                }
            }), r)
        })))).apply(this, arguments)
    }

    function p() {
        return f.apply(this, arguments)
    }

    function f() {
        return (f = t(e().mark((function r() {
            var t, s;
            return e().wrap((function(r) {
                for (;;) switch (r.prev = r.next) {
                    case 0:
                        return r.next = 1, a.get(n.saveSlots, []);
                    case 1:
                        if (s = r.sent) {
                            r.next = 2;
                            break
                        }
                        s = [];
                    case 2:
                        return t = s, r.abrupt("return", Array.isArray(t) ? t : []);
                    case 3:
                    case "end":
                        return r.stop()
                }
            }), r)
        })))).apply(this, arguments)
    }

    function l(r) {
        return v.apply(this, arguments)
    }

    function v() {
        return (v = t(e().mark((function r(t) {
            return e().wrap((function(r) {
                for (;;) switch (r.prev = r.next) {
                    case 0:
                        return r.abrupt("return", a.set(n.saveSlots, Array.isArray(t) ? t : []));
                    case 1:
                    case "end":
                        return r.stop()
                }
            }), r)
        })))).apply(this, arguments)
    }

    function d() {
        return h.apply(this, arguments)
    }

    function h() {
        return (h = t(e().mark((function r() {
            var t, s;
            return e().wrap((function(r) {
                for (;;) switch (r.prev = r.next) {
                    case 0:
                        return r.next = 1, a.get(n.folders, []);
                    case 1:
                        if (s = r.sent) {
                            r.next = 2;
                            break
                        }
                        s = [];
                    case 2:
                        return t = s, r.abrupt("return", Array.isArray(t) ? t : []);
                    case 3:
                    case "end":
                        return r.stop()
                }
            }), r)
        })))).apply(this, arguments)
    }

    function b(r) {
        return x.apply(this, arguments)
    }

    function x() {
        return (x = t(e().mark((function r(t) {
            return e().wrap((function(r) {
                for (;;) switch (r.prev = r.next) {
                    case 0:
                        return r.abrupt("return", a.set(n.folders, Array.isArray(t) ? t : []));
                    case 1:
                    case "end":
                        return r.stop()
                }
            }), r)
        })))).apply(this, arguments)
    }

    function y() {
        return m.apply(this, arguments)
    }

    function m() {
        return (m = t(e().mark((function r() {
            var t;
            return e().wrap((function(r) {
                for (;;) switch (r.prev = r.next) {
                    case 0:
                        return r.next = 1, a.get(n.thumbnailMode, "big");
                    case 1:
                        return t = r.sent, r.abrupt("return", "small" === t ? "small" : "big");
                    case 2:
                    case "end":
                        return r.stop()
                }
            }), r)
        })))).apply(this, arguments)
    }

    function w(r) {
        return g.apply(this, arguments)
    }

    function g() {
        return (g = t(e().mark((function r(t) {
            return e().wrap((function(r) {
                for (;;) switch (r.prev = r.next) {
                    case 0:
                        return r.abrupt("return", a.set(n.thumbnailMode, "small" === t ? "small" : "big"));
                    case 1:
                    case "end":
                        return r.stop()
                }
            }), r)
        })))).apply(this, arguments)
    }
    var S = exports.outfitStorage = {
        keys: n,
        setAdapter: s,
        loadFavorites: o,
        saveFavorites: i,
        loadSaveSlots: p,
        saveSaveSlots: l,
        loadFolders: d,
        saveFolders: b,
        loadThumbnailMode: y,
        saveThumbnailMode: w
    };
    exports.default = S;
}, {
    isPage: false,
    isComponent: false,
    currentFile: '5DDE445625E27CEC3BB82C5112E52453.js'
});;
__wxRoute = undefined;
__wxRouteBegin = undefined;
__wxAppCurrentFile__ = undefined;
define("5EEDC96725E27CEC388BA16046C52453.js", function(require, module, exports, window, document, frames, self, location, navigator, localStorage, history, Caches, screen, alert, confirm, prompt, XMLHttpRequest, WebSocket, Reporter, webkit, WeixinJSCore) {
    "use strict";
    Object.defineProperty(exports, "__esModule", {
        value: !0
    }), exports.clearOfficialResourceCache = function() {
        p = null, l = null, h = null, m = null, y = null, d = null, g = null, b = null, w = null, v = null, x = null, C = null, k = null
    }, exports.fetchOfficialFurniConfig = J, exports.fetchOfficialFurniMotionConfig = function() {
        return tr.apply(this, arguments)
    }, exports.fetchOfficialFurnitureCatalog = function() {
        return rr.apply(this, arguments)
    }, exports.fetchOfficialFurnitureNameCatalog = function() {
        return Y.apply(this, arguments)
    }, exports.fetchOfficialNameList = function(r, t) {
        return ur.apply(this, arguments)
    }, exports.fetchOfficialPetConfig = function() {
        return er.apply(this, arguments)
    }, exports.fetchOfficialPetEggConfig = function() {
        return nr.apply(this, arguments)
    }, exports.fetchOfficialPetMotionConfig = function() {
        return ar.apply(this, arguments)
    }, exports.getOfficialActorBaseResourceKey = cr, exports.getOfficialResourceList = H, exports.resolveOfficialActorBaseZipUrl = function() {
        return pr.apply(this, arguments)
    }, exports.resolveOfficialCostumeZipUrl = function(r, t) {
        return hr.apply(this, arguments)
    }, exports.resolveOfficialFaceLookZipUrl = function(r) {
        return lr.apply(this, arguments)
    }, exports.resolveOfficialFurnitureZipUrl = function(r) {
        return fr.apply(this, arguments)
    }, exports.resolveOfficialResourceUrl = U, require("@babel/runtime/helpers/Objectentries.js");
    var r = require("@babel/runtime/helpers/toConsumableArray.js"),
        t = require("@babel/runtime/helpers/slicedToArray.js"),
        e = require("@babel/runtime/helpers/regeneratorRuntime.js"),
        n = require("@babel/runtime/helpers/createForOfIteratorHelper.js"),
        a = require("@babel/runtime/helpers/asyncToGenerator.js"),
        i = require("@babel/runtime/helpers/objectSpread2.js"),
        o = "https://www.pktgf.top/api",
        u = "".concat(o, "/outfits/resource-list"),
        c = "".concat(o, "/official-resource"),
        s = {
            costumeConfig: "config/costumeConfig.json",
            propConfig: "config/propConfig.json",
            furniConfig: "config/furniConfig.json",
            decoConfig: "config/decoConfig.json",
            faceLookConfig: "config/faceLookConfig.json",
            petConfig: "config/petConfig.json",
            petEggConfig: "config/petEggConfig.json",
            petMotionConfig: "config/petMotionConfig.json",
            furniMotionConfig: "config/furniMotionConfig.json"
        },
        f = Array.from({
            length: 11
        }, (function(r, t) {
            return 100 + t
        })),
        p = null,
        l = null,
        h = null,
        m = null,
        y = null,
        d = null,
        g = null,
        b = null,
        w = null,
        v = null,
        x = null,
        C = null,
        k = null;

    function O(r) {
        return new Promise((function(t, e) {
            wx.request(i(i({}, r), {}, {
                success: t,
                fail: e
            }))
        }))
    }

    function S(r) {
        return F.apply(this, arguments)
    }

    function F() {
        return (F = a(e().mark((function r(t) {
            var n;
            return e().wrap((function(r) {
                for (;;) switch (r.prev = r.next) {
                    case 0:
                        return r.next = 1, O({
                            url: t,
                            method: "GET",
                            responseType: "text",
                            dataType: "text"
                        });
                    case 1:
                        if (!((n = r.sent).statusCode < 200 || n.statusCode >= 300)) {
                            r.next = 2;
                            break
                        }
                        throw new Error("Failed to fetch official resource: ".concat(t));
                    case 2:
                        return r.abrupt("return", "string" == typeof n.data ? n.data : String(n.data || ""));
                    case 3:
                    case "end":
                        return r.stop()
                }
            }), r)
        })))).apply(this, arguments)
    }

    function j(r) {
        return String(r || "").replace(/^\uFEFF/, "").replace(/^[^\[{]+/, "")
    }

    function M(r) {
        var t, e = new Map,
            a = n(String(r || "").split(/\r?\n/));
        try {
            for (a.s(); !(t = a.n()).done;) {
                var i = t.value.trim();
                if (i) {
                    var o = i.indexOf(",");
                    o <= 0 || e.set(i.slice(0, o), i.slice(o + 1))
                }
            }
        } catch (r) {
            a.e(r)
        } finally {
            a.f()
        }
        if (e.size < 100 || !e.has(s.costumeConfig) || !e.has(s.propConfig)) throw new Error("Official resource list response is invalid. entries=".concat(e.size));
        return e
    }

    function L(r) {
        return 1 === r || 2 === r ? r : 0
    }

    function E(r) {
        return "boy" === r ? 1 : "girl" === r ? 2 : null
    }

    function A(r) {
        var t = L(r);
        return 1 === t ? "boy" : 2 === t ? "girl" : "all"
    }

    function N(r, t) {
        return null === t ? 0 === r : r === t
    }

    function q(r) {
        return "".concat((t = r.sex, e = L(t), 1 === e ? "m" : 2 === e ? "f" : "u"), "_").concat(r.part).concat(String(r.serial).padStart(3, "0"));
        var t, e
    }

    function P(r) {
        var t = q(r);
        return "actorCostume/".concat(A(r.sex), "/").concat(t, ".zip")
    }

    function z(r) {
        return "face001_head".concat(String(r).padStart(3, "0"))
    }

    function T(r) {
        return "faceLook/".concat(r, ".zip")
    }

    function _(r, t) {
        return "emotion" === r || "all" === t ? "u" : "boy" === t ? "m" : "f"
    }

    function W(r) {
        var t = String(r).match(/^actor(\d+)\.zip$/i);
        return t ? parseInt(t[1], 10) : null
    }

    function H() {
        return R.apply(this, arguments)
    }

    function R() {
        return (R = a(e().mark((function r() {
            return e().wrap((function(r) {
                for (;;) switch (r.prev = r.next) {
                    case 0:
                        return p || (p = S(u).then((function(r) {
                            return M(r)
                        })).catch((function(r) {
                            throw p = null, r
                        }))), r.abrupt("return", p);
                    case 1:
                    case "end":
                        return r.stop()
                }
            }), r)
        })))).apply(this, arguments)
    }

    function U(r) {
        return B.apply(this, arguments)
    }

    function B() {
        return (B = a(e().mark((function r(t) {
            var n, a, i, o, u;
            return e().wrap((function(r) {
                for (;;) switch (r.prev = r.next) {
                    case 0:
                        return r.next = 1, H();
                    case 1:
                        if (n = r.sent, a = n.get(t)) {
                            r.next = 2;
                            break
                        }
                        throw new Error("Official resource not found in resource list: ".concat(t));
                    case 2:
                        if (!((i = t.lastIndexOf("/")) >= 0)) {
                            r.next = 3;
                            break
                        }
                        return o = t.slice(0, i + 1), u = t.slice(i + 1), r.abrupt("return", "".concat(c, "/release/res/").concat(o).concat(a, "_").concat(u));
                    case 3:
                        return r.abrupt("return", "".concat(c, "/release/res/").concat(a, "_").concat(t));
                    case 4:
                    case "end":
                        return r.stop()
                }
            }), r)
        })))).apply(this, arguments)
    }

    function I(r) {
        return K.apply(this, arguments)
    }

    function K() {
        return (K = a(e().mark((function r(t) {
            var n, a;
            return e().wrap((function(r) {
                for (;;) switch (r.prev = r.next) {
                    case 0:
                        return r.next = 1, U(t);
                    case 1:
                        return n = r.sent, r.next = 2, S(n);
                    case 2:
                        return a = r.sent, r.abrupt("return", JSON.parse(j(a)));
                    case 3:
                    case "end":
                        return r.stop()
                }
            }), r)
        })))).apply(this, arguments)
    }

    function Z() {
        return G.apply(this, arguments)
    }

    function G() {
        return (G = a(e().mark((function r() {
            return e().wrap((function(r) {
                for (;;) switch (r.prev = r.next) {
                    case 0:
                        return l || (l = I(s.costumeConfig).catch((function(r) {
                            throw l = null, r
                        }))), r.abrupt("return", l);
                    case 1:
                    case "end":
                        return r.stop()
                }
            }), r)
        })))).apply(this, arguments)
    }

    function $() {
        return D.apply(this, arguments)
    }

    function D() {
        return (D = a(e().mark((function r() {
            return e().wrap((function(r) {
                for (;;) switch (r.prev = r.next) {
                    case 0:
                        return h || (h = I(s.propConfig).then((function(r) {
                            var t, e = new Map,
                                a = n(r || []);
                            try {
                                for (a.s(); !(t = a.n()).done;) {
                                    var i = t.value;
                                    "number" == typeof i.type && e.set(i.type, i)
                                }
                            } catch (r) {
                                a.e(r)
                            } finally {
                                a.f()
                            }
                            return e
                        })).catch((function(r) {
                            throw h = null, r
                        }))), r.abrupt("return", h);
                    case 1:
                    case "end":
                        return r.stop()
                }
            }), r)
        })))).apply(this, arguments)
    }

    function J() {
        return Q.apply(this, arguments)
    }

    function Q() {
        return (Q = a(e().mark((function r() {
            return e().wrap((function(r) {
                for (;;) switch (r.prev = r.next) {
                    case 0:
                        return m || (m = I(s.furniConfig).catch((function(r) {
                            throw m = null, r
                        }))), r.abrupt("return", m);
                    case 1:
                    case "end":
                        return r.stop()
                }
            }), r)
        })))).apply(this, arguments)
    }

    function V() {
        return X.apply(this, arguments)
    }

    function X() {
        return (X = a(e().mark((function r() {
            return e().wrap((function(r) {
                for (;;) switch (r.prev = r.next) {
                    case 0:
                        return y || (y = I(s.decoConfig).catch((function(r) {
                            throw y = null, r
                        }))), r.abrupt("return", y);
                    case 1:
                    case "end":
                        return r.stop()
                }
            }), r)
        })))).apply(this, arguments)
    }

    function Y() {
        return (Y = a(e().mark((function n() {
            return e().wrap((function(e) {
                for (;;) switch (e.prev = e.next) {
                    case 0:
                        return d || (d = Promise.all([J(), V(), $()]).then((function(e) {
                            for (var n = t(e, 3), a = n[0], i = n[1], o = n[2], u = new Map, c = 0, s = [].concat(r(a || []), r(i || [])); c < s.length; c++) {
                                var f = s[c],
                                    p = String(f && f.code || "").trim().toLowerCase(),
                                    l = o.get(f && f.type),
                                    h = String(l && l.name || "").trim();
                                p && h && h.toLowerCase() !== p && u.set(p, h)
                            }
                            return u
                        })).catch((function(r) {
                            throw d = null, r
                        }))), e.abrupt("return", d);
                    case 1:
                    case "end":
                        return e.stop()
                }
            }), n)
        })))).apply(this, arguments)
    }

    function rr() {
        return (rr = a(e().mark((function r() {
            return e().wrap((function(r) {
                for (;;) switch (r.prev = r.next) {
                    case 0:
                        return g || (g = Promise.all([J(), $(), H()]).then((function(r) {
                            var e = t(r, 3),
                                n = e[0],
                                a = e[1],
                                o = e[2];
                            return (n || []).filter((function(r) {
                                var t = String(r && r.code || "").trim(),
                                    e = a.get(r && r.type);
                                if (!r || !t || !e || 1 !== e.classID) return !1;
                                var n = t.startsWith("door") ? "door" : t.startsWith("wall") ? "wall" : t.startsWith("tile") ? "floor" : "furni";
                                return o.has("".concat(n, "/").concat(t, ".zip"))
                            })).map((function(r) {
                                var t = a.get(r.type) || {};
                                return i(i({}, r), {}, {
                                    code: String(r.code).trim(),
                                    name: String(t.name || r.code).trim(),
                                    description: String(t.description || "").trim(),
                                    Functions: t.Functions || "",
                                    TFunctions: t.TFunctions || [],
                                    coin: t.coin,
                                    dollar: t.dollar,
                                    tradeable: !0 === t.tradeable || 1 === t.tradeable
                                })
                            }))
                        })).catch((function(r) {
                            throw g = null, r
                        }))), r.abrupt("return", g);
                    case 1:
                    case "end":
                        return r.stop()
                }
            }), r)
        })))).apply(this, arguments)
    }

    function tr() {
        return (tr = a(e().mark((function r() {
            return e().wrap((function(r) {
                for (;;) switch (r.prev = r.next) {
                    case 0:
                        return b || (b = I(s.furniMotionConfig).then((function(r) {
                            return Object.fromEntries(Object.entries(r || {}).map((function(r) {
                                var e = t(r, 2),
                                    n = e[0],
                                    a = e[1],
                                    i = Array.isArray(a && a.frames) ? a.frames : [];
                                return [String(n).toLowerCase(), {
                                    frames: i.map((function(r) {
                                        return {
                                            serial: Number(r && r.serial) || 0,
                                            duration: Math.max(80, Number(r && r.duration) || 200)
                                        }
                                    })).filter((function(r) {
                                        return r.serial > 0
                                    }))
                                }]
                            })).filter((function(r) {
                                return t(r, 2)[1].frames.length
                            })))
                        })).catch((function(r) {
                            throw b = null, r
                        }))), r.abrupt("return", b);
                    case 1:
                    case "end":
                        return r.stop()
                }
            }), r)
        })))).apply(this, arguments)
    }

    function er() {
        return (er = a(e().mark((function r() {
            return e().wrap((function(r) {
                for (;;) switch (r.prev = r.next) {
                    case 0:
                        return v || (v = I(s.petConfig).catch((function(r) {
                            throw v = null, r
                        }))), r.abrupt("return", v);
                    case 1:
                    case "end":
                        return r.stop()
                }
            }), r)
        })))).apply(this, arguments)
    }

    function nr() {
        return (nr = a(e().mark((function r() {
            return e().wrap((function(r) {
                for (;;) switch (r.prev = r.next) {
                    case 0:
                        return x || (x = I(s.petEggConfig).then((function(r) {
                            var t, e = new Map,
                                a = n(r || []);
                            try {
                                for (a.s(); !(t = a.n()).done;) {
                                    var i = t.value;
                                    "number" == typeof i.type && e.set(i.type, i)
                                }
                            } catch (r) {
                                a.e(r)
                            } finally {
                                a.f()
                            }
                            return e
                        })).catch((function(r) {
                            throw x = null, r
                        }))), r.abrupt("return", x);
                    case 1:
                    case "end":
                        return r.stop()
                }
            }), r)
        })))).apply(this, arguments)
    }

    function ar() {
        return (ar = a(e().mark((function r() {
            return e().wrap((function(r) {
                for (;;) switch (r.prev = r.next) {
                    case 0:
                        return C || (C = I(s.petMotionConfig).then((function(r) {
                            for (var e = {}, n = 0, a = Object.entries(r || {}); n < a.length; n++) {
                                var i = t(a[n], 2),
                                    o = i[0],
                                    u = i[1];
                                if (Array.isArray(u)) {
                                    var c = u.filter((function(r) {
                                        return r && Number.isFinite(r.frame) && r.frame > 0
                                    })).map((function(r) {
                                        return {
                                            frame: r.frame,
                                            duration: Number.isFinite(r.duration) ? r.duration : 0,
                                            direction: "number" == typeof r.direction ? r.direction : void 0,
                                            offset: "string" == typeof r.offset ? r.offset : void 0
                                        }
                                    }));
                                    c.length && (e[String(o).toLowerCase()] = c)
                                }
                            }
                            return e
                        })).catch((function(r) {
                            throw C = null, r
                        }))), r.abrupt("return", C);
                    case 1:
                    case "end":
                        return r.stop()
                }
            }), r)
        })))).apply(this, arguments)
    }

    function ir() {
        return or.apply(this, arguments)
    }

    function or() {
        return (or = a(e().mark((function r() {
            return e().wrap((function(r) {
                for (;;) switch (r.prev = r.next) {
                    case 0:
                        return w || (w = I(s.faceLookConfig).catch((function(r) {
                            throw w = null, r
                        }))), r.abrupt("return", w);
                    case 1:
                    case "end":
                        return r.stop()
                }
            }), r)
        })))).apply(this, arguments)
    }

    function ur() {
        return (ur = a(e().mark((function r(a, o) {
            var u, c, s, p, l, h, m, y, d, g, b, w, v, x, C, k, O, S, F, j, M, A, W, R, U, B, I, K, G, D, J, Q;
            return e().wrap((function(r) {
                for (;;) switch (r.prev = r.next) {
                    case 0:
                        if ("emotion" !== a && "face" !== a) {
                            r.next = 11;
                            break
                        }
                        return r.next = 1, Promise.all([H(), ir()]);
                    case 1:
                        u = r.sent, c = t(u, 2), s = c[0], p = c[1], l = {}, h = _(a, o), m = function(r, t) {
                            var e = z(r),
                                n = T(e);
                            if (s.has(n)) {
                                var a = "".concat(h, "_").concat(e, ".png");
                                l[a] || (l[a] = {
                                    name: t || e,
                                    hideBaseLayer: !1,
                                    renderHints: {
                                        source: "official",
                                        picCode: e,
                                        type: "face",
                                        part: "face",
                                        resourceKey: n
                                    }
                                })
                            }
                        }, y = n(p || []), r.prev = 2, y.s();
                    case 3:
                        if ((d = y.n()).done) {
                            r.next = 7;
                            break
                        }
                        if ("number" == typeof(g = d.value).type) {
                            r.next = 4;
                            break
                        }
                        return r.abrupt("continue", 6);
                    case 4:
                        if (!1 !== g.available && 0 !== g.available) {
                            r.next = 5;
                            break
                        }
                        return r.abrupt("continue", 6);
                    case 5:
                        m(g.type, (g.name || "").trim());
                    case 6:
                        r.next = 3;
                        break;
                    case 7:
                        r.next = 9;
                        break;
                    case 8:
                        r.prev = 8, J = r.catch(2), y.e(J);
                    case 9:
                        return r.prev = 9, y.f(), r.finish(9);
                    case 10:
                        b = n(f);
                        try {
                            for (b.s(); !(w = b.n()).done;) v = w.value, m(v, "head".concat(String(v).padStart(3, "0")))
                        } catch (r) {
                            b.e(r)
                        } finally {
                            b.f()
                        }
                        return r.abrupt("return", Object.keys(l).length > 0 ? l : null);
                    case 11:
                        return r.next = 12, Promise.all([H(), $(), Z()]);
                    case 12:
                        x = r.sent, C = t(x, 3), k = C[0], O = C[1], S = C[2], F = E(o), j = {}, M = n(S || []), r.prev = 13, M.s();
                    case 14:
                        if ((A = M.n()).done) {
                            r.next = 20;
                            break
                        }
                        if ((W = A.value) && "string" == typeof W.part && "number" == typeof W.serial) {
                            r.next = 15;
                            break
                        }
                        return r.abrupt("continue", 19);
                    case 15:
                        if (W.part === a) {
                            r.next = 16;
                            break
                        }
                        return r.abrupt("continue", 19);
                    case 16:
                        if (N(R = L(W.sex), F)) {
                            r.next = 17;
                            break
                        }
                        return r.abrupt("continue", 19);
                    case 17:
                        if (U = i(i({}, W), {}, {
                                sex: R
                            }), B = P(U), k.has(B)) {
                            r.next = 18;
                            break
                        }
                        return r.abrupt("continue", 19);
                    case 18:
                        I = q(U), K = "".concat(I, ".png"), G = O.get(W.type), D = G && G.name && G.name.trim() || I, j[K] = {
                            name: D,
                            hideBaseLayer: !1,
                            animate: W.motionName ? {
                                isAnimated: !0,
                                animateFrame: 0
                            } : void 0,
                            renderHints: {
                                source: "official",
                                coverHead: W.coverHead,
                                displaytemplate: W.displaytemplate,
                                motionName: W.motionName,
                                useMask: W.useMask,
                                serial: W.serial,
                                sex: R,
                                picCode: I,
                                type: a,
                                part: W.part,
                                resourceKey: B
                            }
                        };
                    case 19:
                        r.next = 14;
                        break;
                    case 20:
                        r.next = 22;
                        break;
                    case 21:
                        r.prev = 21, Q = r.catch(13), M.e(Q);
                    case 22:
                        return r.prev = 22, M.f(), r.finish(22);
                    case 23:
                        return r.abrupt("return", Object.keys(j).length > 0 ? j : null);
                    case 24:
                    case "end":
                        return r.stop()
                }
            }), r, null, [
                [2, 8, 9, 10],
                [13, 21, 22, 23]
            ])
        })))).apply(this, arguments)
    }

    function cr() {
        return sr.apply(this, arguments)
    }

    function sr() {
        return (sr = a(e().mark((function r() {
            return e().wrap((function(r) {
                for (;;) switch (r.prev = r.next) {
                    case 0:
                        return k || (k = H().then((function(r) {
                            var t, e = null,
                                a = -1,
                                i = n(r.keys());
                            try {
                                for (i.s(); !(t = i.n()).done;) {
                                    var o = t.value,
                                        u = W(o);
                                    null === u || u <= a || (a = u, e = o)
                                }
                            } catch (r) {
                                i.e(r)
                            } finally {
                                i.f()
                            }
                            if (!e) throw new Error("Official actor base resource not found");
                            return e
                        })).catch((function(r) {
                            throw k = null, r
                        }))), r.abrupt("return", k);
                    case 1:
                    case "end":
                        return r.stop()
                }
            }), r)
        })))).apply(this, arguments)
    }

    function fr() {
        return (fr = a(e().mark((function r(t) {
            var n, a;
            return e().wrap((function(r) {
                for (;;) switch (r.prev = r.next) {
                    case 0:
                        if (n = String(t || "").trim()) {
                            r.next = 1;
                            break
                        }
                        throw new Error("Furniture code is required");
                    case 1:
                        return a = n.startsWith("door") ? "door" : n.startsWith("wall") ? "wall" : n.startsWith("tile") ? "floor" : "furni", r.abrupt("return", U("".concat(a, "/").concat(n, ".zip")));
                    case 2:
                    case "end":
                        return r.stop()
                }
            }), r)
        })))).apply(this, arguments)
    }

    function pr() {
        return (pr = a(e().mark((function r() {
            var t;
            return e().wrap((function(r) {
                for (;;) switch (r.prev = r.next) {
                    case 0:
                        return t = U, r.next = 1, cr();
                    case 1:
                        return r.abrupt("return", t(r.sent));
                    case 2:
                    case "end":
                        return r.stop()
                }
            }), r)
        })))).apply(this, arguments)
    }

    function lr() {
        return (lr = a(e().mark((function r(t) {
            return e().wrap((function(r) {
                for (;;) switch (r.prev = r.next) {
                    case 0:
                        return r.abrupt("return", U(T(t)));
                    case 1:
                    case "end":
                        return r.stop()
                }
            }), r)
        })))).apply(this, arguments)
    }

    function hr() {
        return (hr = a(e().mark((function r(t, n) {
            var a, i;
            return e().wrap((function(r) {
                for (;;) switch (r.prev = r.next) {
                    case 0:
                        return a = t.picCode || String(n || "").replace(/\.png$/i, ""), i = t.resourceKey || "actorCostume/".concat(A(t.sex), "/").concat(a, ".zip"), r.abrupt("return", U(i));
                    case 1:
                    case "end":
                        return r.stop()
                }
            }), r)
        })))).apply(this, arguments)
    }
}, {
    isPage: false,
    isComponent: false,
    currentFile: '5EEDC96725E27CEC388BA16046C52453.js'
});;
__wxRoute = undefined;
__wxRouteBegin = undefined;
__wxAppCurrentFile__ = undefined;
define("5F5B789125E27CEC393D1096BB562453.js", function(require, module, exports, window, document, frames, self, location, navigator, localStorage, history, Caches, screen, alert, confirm, prompt, XMLHttpRequest, WebSocket, Reporter, webkit, WeixinJSCore) {
    "use strict";
    Object.defineProperty(exports, "__esModule", {
        value: !0
    }), exports.changeWhitePixelsToTransparentFrame = function(a) {
        if (!a || a.isEmpty) return a;
        var n = a.image || a.canvas;
        if (!n) return a;
        var i = a.rect || {
                x: 0,
                y: 0,
                w: a.width || n.width || 0,
                h: a.height || n.height || 0
            },
            h = a.width || i.w || 0,
            c = a.height || i.h || 0;
        if (!h || !c) return a;
        var s = t(h, c),
            o = r(s, {
                willReadFrequently: !0
            });
        if (!s || !o) return a;
        try {
            o.imageSmoothingEnabled = !1, o.clearRect(0, 0, h, c), a.rect ? o.drawImage(n, i.x, i.y, i.w, i.h, 0, 0, h, c) : o.drawImage(n, 0, 0, h, c);
            for (var u = o.getImageData(0, 0, h, c), l = u.data, g = !1, f = 0; f < l.length; f += 4) 255 === l[f] && 255 === l[f + 1] && 255 === l[f + 2] && 255 === l[f + 3] && (l[f + 3] = 0, g = !0);
            return g ? (o.putImageData(u, 0, 0), e(e({}, a), {}, {
                image: s,
                canvas: s,
                rect: null,
                width: h,
                height: c
            })) : a
        } catch (e) {
            return console.warn("Failed to change official white pixels to transparent", e), a
        }
    }, exports.createCanvas = t, exports.flipCanvasHorizontal = function(t) {
        return e(e({}, t), {}, {
            isFlipped: !0
        })
    }, exports.getCanvas2DContext = r, exports.sliceFrame = function(e, t, r, a, n, i) {
        if (!i) return {
            image: e,
            rect: {
                x: t,
                y: r,
                w: a,
                h: n
            },
            width: a,
            height: n,
            isEmpty: 0 === a || 0 === n
        };
        i.createOffscreenCanvas(a, n);
        return {
            image: e,
            rect: {
                x: t,
                y: r,
                w: a,
                h: n
            },
            width: a,
            height: n,
            isEmpty: 0 === a || 0 === n
        }
    };
    var e = require("@babel/runtime/helpers/objectSpread2.js");

    function t(e, t) {
        return wx.createOffscreenCanvas ? wx.createOffscreenCanvas({
            type: "2d",
            width: e,
            height: t
        }) : null
    }

    function r(e) {
        var t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        if (!e || !e.getContext) return null;
        try {
            return e.getContext("2d", t)
        } catch (t) {
            try {
                return e.getContext("2d")
            } catch (e) {
                return null
            }
        }
    }
}, {
    isPage: false,
    isComponent: false,
    currentFile: '5F5B789125E27CEC393D1096BB562453.js'
});;
__wxRoute = undefined;
__wxRouteBegin = undefined;
__wxAppCurrentFile__ = undefined;
define("68EE835125E27CEC0E88EB5631452453.js", function(require, module, exports, window, document, frames, self, location, navigator, localStorage, history, Caches, screen, alert, confirm, prompt, XMLHttpRequest, WebSocket, Reporter, webkit, WeixinJSCore) {
    "use strict";
    Object.defineProperty(exports, "__esModule", {
        value: !0
    }), exports.STORAGE_KEYS = exports.DEFAULT_AUTH_API_BASE = void 0, exports.createAccountVerificationCode = w, exports.default = void 0, exports.ensureMiniProgramAccount = v, exports.getCachedMiniProgramAccount = E, exports.getMiniProgramAccountToken = i, exports.loginMiniProgramCommunityAccount = A, exports.logoutMiniProgramAccount = _, exports.refreshMiniProgramAccount = x, exports.registerMiniProgramCommunityAccount = b;
    var t = require("@babel/runtime/helpers/regeneratorRuntime.js"),
        e = require("@babel/runtime/helpers/asyncToGenerator.js"),
        r = require("@babel/runtime/helpers/objectSpread2.js"),
        n = exports.DEFAULT_AUTH_API_BASE = "https://auth.pktgf.top",
        a = exports.STORAGE_KEYS = {
            token: "pkt_miniapp_account_token_v1",
            tokenExpiresAt: "pkt_miniapp_account_token_expires_at_v1",
            account: "pkt_miniapp_account_v1"
        },
        c = null;

    function o(t) {
        var e = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "";
        try {
            var r = wx.getStorageSync(t);
            return null == r ? e : r
        } catch (t) {
            return e
        }
    }

    function u() {
        return String(o(a.token)).trim()
    }

    function i() {
        return u()
    }

    function s(t) {
        wx.setStorageSync(a.token, t.token), wx.setStorageSync(a.tokenExpiresAt, t.expiresAt || ""), wx.setStorageSync(a.account, t.account || null)
    }

    function p(t) {
        wx.setStorageSync(a.account, t || null)
    }

    function f() {
        try {
            wx.removeStorageSync(a.token), wx.removeStorageSync(a.tokenExpiresAt), wx.removeStorageSync(a.account)
        } catch (t) {
            console.warn("[account] clear session failed", t)
        }
    }

    function l(t) {
        var e = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
            a = "".concat(n).concat(t),
            c = void 0 === e.token ? u() : e.token,
            o = r({
                "content-type": "application/json"
            }, e.header || {});
        return c && (o.Authorization = "Bearer ".concat(c)), new Promise((function(t, r) {
            wx.request({
                url: a,
                method: e.method || "GET",
                data: e.data,
                header: o,
                timeout: e.timeout || 12e3,
                success: function(e) {
                    var n = e.data || {};
                    if (e.statusCode >= 200 && e.statusCode < 300) t(n);
                    else {
                        var a = new Error(n.message || "账户服务请求失败");
                        a.code = n.error || "request_failed", a.statusCode = e.statusCode, r(a)
                    }
                },
                fail: function(t) {
                    var e = new Error(t.errMsg || "无法连接账户服务");
                    e.code = "network_error", e.requestUrl = a, r(e)
                }
            })
        }))
    }

    function m() {
        return h.apply(this, arguments)
    }

    function h() {
        return (h = e(t().mark((function r() {
            return t().wrap((function(r) {
                for (;;) switch (r.prev = r.next) {
                    case 0:
                        if (!c) {
                            r.next = 1;
                            break
                        }
                        return r.abrupt("return", c);
                    case 1:
                        return c = e(t().mark((function e() {
                            var r, n;
                            return t().wrap((function(t) {
                                for (;;) switch (t.prev = t.next) {
                                    case 0:
                                        return t.next = 1, new Promise((function(t, e) {
                                            wx.login({
                                                timeout: 1e4,
                                                success: function(r) {
                                                    r.code ? t(r.code) : e(new Error("微信登录未返回有效凭证"))
                                                },
                                                fail: function(t) {
                                                    e(new Error(t.errMsg || "微信登录失败"))
                                                }
                                            })
                                        }));
                                    case 1:
                                        return r = t.sent, t.next = 2, l("/api/miniapp/auth/login", {
                                            method: "POST",
                                            token: "",
                                            data: {
                                                code: r
                                            }
                                        });
                                    case 2:
                                        if ((n = t.sent).token && n.account) {
                                            t.next = 3;
                                            break
                                        }
                                        throw new Error("账户服务返回了无效登录结果");
                                    case 3:
                                        return s(n), t.abrupt("return", n.account);
                                    case 4:
                                    case "end":
                                        return t.stop()
                                }
                            }), e)
                        })))(), r.prev = 2, r.next = 3, c;
                    case 3:
                        return r.abrupt("return", r.sent);
                    case 4:
                        return r.prev = 4, c = null, r.finish(4);
                    case 5:
                    case "end":
                        return r.stop()
                }
            }), r, null, [
                [2, , 4, 5]
            ])
        })))).apply(this, arguments)
    }

    function x() {
        return d.apply(this, arguments)
    }

    function d() {
        return (d = e(t().mark((function e() {
            var r, n;
            return t().wrap((function(t) {
                for (;;) switch (t.prev = t.next) {
                    case 0:
                        if (u()) {
                            t.next = 1;
                            break
                        }
                        return t.abrupt("return", m());
                    case 1:
                        return t.prev = 1, t.next = 2, l("/api/miniapp/account");
                    case 2:
                        return p((r = t.sent).account), t.abrupt("return", r.account);
                    case 3:
                        if (t.prev = 3, 401 !== (n = t.catch(1)).statusCode) {
                            t.next = 4;
                            break
                        }
                        return f(), t.abrupt("return", m());
                    case 4:
                        throw n;
                    case 5:
                    case "end":
                        return t.stop()
                }
            }), e, null, [
                [1, 3]
            ])
        })))).apply(this, arguments)
    }

    function v() {
        return g.apply(this, arguments)
    }

    function g() {
        return g = e(t().mark((function e() {
            var r, n, c, i = arguments;
            return t().wrap((function(t) {
                for (;;) switch (t.prev = t.next) {
                    case 0:
                        if (!(i.length > 0 && void 0 !== i[0] ? i[0] : {}).force) {
                            t.next = 1;
                            break
                        }
                        return t.abrupt("return", x());
                    case 1:
                        if (r = u(), n = Number(new Date(o(a.tokenExpiresAt, 0))), c = o(a.account, null), !(r && n > Date.now() + 6e4) || !c) {
                            t.next = 2;
                            break
                        }
                        return t.abrupt("return", c);
                    case 2:
                        return t.abrupt("return", x());
                    case 3:
                    case "end":
                        return t.stop()
                }
            }), e)
        }))), g.apply(this, arguments)
    }

    function w() {
        return k.apply(this, arguments)
    }

    function k() {
        return (k = e(t().mark((function e() {
            var r;
            return t().wrap((function(t) {
                for (;;) switch (t.prev = t.next) {
                    case 0:
                        return t.prev = 0, t.next = 1, l("/api/miniapp/account/verification-code", {
                            method: "POST"
                        });
                    case 1:
                        return t.abrupt("return", t.sent);
                    case 2:
                        if (t.prev = 2, 401 === (r = t.catch(0)).statusCode) {
                            t.next = 3;
                            break
                        }
                        throw r;
                    case 3:
                        return f(), t.next = 4, m();
                    case 4:
                        return t.abrupt("return", l("/api/miniapp/account/verification-code", {
                            method: "POST"
                        }));
                    case 5:
                    case "end":
                        return t.stop()
                }
            }), e, null, [
                [0, 2]
            ])
        })))).apply(this, arguments)
    }

    function b(t) {
        return y.apply(this, arguments)
    }

    function y() {
        return y = e(t().mark((function r(n) {
            var a, c, o, u;
            return t().wrap((function(r) {
                for (;;) switch (r.prev = r.next) {
                    case 0:
                        return a = function() {
                            var r = e(t().mark((function e() {
                                return t().wrap((function(t) {
                                    for (;;) switch (t.prev = t.next) {
                                        case 0:
                                            return t.abrupt("return", l("/api/miniapp/account/register", {
                                                method: "POST",
                                                data: n
                                            }));
                                        case 1:
                                        case "end":
                                            return t.stop()
                                    }
                                }), e)
                            })));
                            return function() {
                                return r.apply(this, arguments)
                            }
                        }(), r.prev = 1, r.next = 2, a();
                    case 2:
                        return p((c = r.sent).account), r.abrupt("return", c.account);
                    case 3:
                        if (r.prev = 3, 401 === (u = r.catch(1)).statusCode) {
                            r.next = 4;
                            break
                        }
                        throw u;
                    case 4:
                        return f(), r.next = 5, m();
                    case 5:
                        return r.next = 6, a();
                    case 6:
                        return p((o = r.sent).account), r.abrupt("return", o.account);
                    case 7:
                    case "end":
                        return r.stop()
                }
            }), r, null, [
                [1, 3]
            ])
        }))), y.apply(this, arguments)
    }

    function A(t) {
        return S.apply(this, arguments)
    }

    function S() {
        return S = e(t().mark((function r(n) {
            var a, c, o, u;
            return t().wrap((function(r) {
                for (;;) switch (r.prev = r.next) {
                    case 0:
                        return a = function() {
                            var r = e(t().mark((function e() {
                                return t().wrap((function(t) {
                                    for (;;) switch (t.prev = t.next) {
                                        case 0:
                                            return t.abrupt("return", l("/api/miniapp/account/login", {
                                                method: "POST",
                                                data: n
                                            }));
                                        case 1:
                                        case "end":
                                            return t.stop()
                                    }
                                }), e)
                            })));
                            return function() {
                                return r.apply(this, arguments)
                            }
                        }(), r.prev = 1, r.next = 2, a();
                    case 2:
                        return p((c = r.sent).account), r.abrupt("return", c.account);
                    case 3:
                        if (r.prev = 3, 401 === (u = r.catch(1)).statusCode && "invalid_credentials" !== u.code) {
                            r.next = 4;
                            break
                        }
                        throw u;
                    case 4:
                        return f(), r.next = 5, m();
                    case 5:
                        return r.next = 6, a();
                    case 6:
                        return p((o = r.sent).account), r.abrupt("return", o.account);
                    case 7:
                    case "end":
                        return r.stop()
                }
            }), r, null, [
                [1, 3]
            ])
        }))), S.apply(this, arguments)
    }

    function _() {
        return P.apply(this, arguments)
    }

    function P() {
        return (P = e(t().mark((function e() {
            return t().wrap((function(t) {
                for (;;) switch (t.prev = t.next) {
                    case 0:
                        if (t.prev = 0, !u()) {
                            t.next = 1;
                            break
                        }
                        return t.next = 1, l("/api/miniapp/auth/logout", {
                            method: "POST"
                        });
                    case 1:
                        return t.prev = 1, f(), t.finish(1);
                    case 2:
                    case "end":
                        return t.stop()
                }
            }), e, null, [
                [0, , 1, 2]
            ])
        })))).apply(this, arguments)
    }

    function E() {
        return o(a.account, null)
    }
    exports.default = {
        createAccountVerificationCode: w,
        ensureMiniProgramAccount: v,
        getCachedMiniProgramAccount: E,
        getMiniProgramAccountToken: i,
        loginMiniProgramCommunityAccount: A,
        logoutMiniProgramAccount: _,
        registerMiniProgramCommunityAccount: b,
        refreshMiniProgramAccount: x
    };
}, {
    isPage: false,
    isComponent: false,
    currentFile: '68EE835125E27CEC0E88EB5631452453.js'
});;
__wxRoute = undefined;
__wxRouteBegin = undefined;
__wxAppCurrentFile__ = undefined;
define("69CA405725E27CEC0FAC28508F262453.js", function(require, module, exports, window, document, frames, self, location, navigator, localStorage, history, Caches, screen, alert, confirm, prompt, XMLHttpRequest, WebSocket, Reporter, webkit, WeixinJSCore) {
    "use strict";
    require("@babel/runtime/helpers/Arrayincludes.js"), require("@babel/runtime/helpers/Arrayincludes.js"), require("@babel/runtime/helpers/Arrayincludes.js"), require("@babel/runtime/helpers/Objectvalues.js"), Object.defineProperty(exports, "__esModule", {
        value: !0
    }), exports.Costume = exports.Actor = void 0, require("@babel/runtime/helpers/Arrayincludes.js"), require("@babel/runtime/helpers/Objectvalues.js");
    var e = require("@babel/runtime/helpers/classCallCheck.js"),
        t = require("@babel/runtime/helpers/createClass.js"),
        a = require("D255150025E27CECB4337D077C062453.js"),
        i = {
            WING: 10,
            BASE_HEAD: 20,
            GLAS: 30,
            HEAD_OVERLAY: 40,
            BODY: 50,
            LEG: 60,
            PANT: 70,
            CSET_LEG: 80,
            CLOT_BODY: 90,
            COAT_BODY: 100,
            CSET_BODY: 110,
            ARM: 120,
            CLOT_ARM: 130,
            COAT_ARM: 140,
            CSET_ARM: 150,
            HAT: 160,
            TRANS: 1e3
        },
        r = {
            BASE_HEAD: 10,
            BODY: 20,
            LEG: 30,
            PANT: 40,
            CSET_LEG: 50,
            CLOT_BODY: 60,
            COAT_BODY: 70,
            CSET_BODY: 80,
            ARM: 90,
            CLOT_ARM: 100,
            COAT_ARM: 110,
            CSET_ARM: 120,
            WING: 130,
            HEAD_OVERLAY: 140,
            HAT: 150,
            TRANS: 1e3
        },
        s = 10,
        o = 20,
        n = 30,
        l = 40,
        d = 50,
        u = 60,
        h = 70,
        m = 80,
        y = 90,
        c = 100,
        v = 110,
        g = 120,
        f = 130,
        B = 140,
        A = 150,
        p = 160,
        F = 1e3;
    exports.Costume = function() {
        return t((function t(a, i) {
            e(this, t), this.id = i.id, this.meta = a, this.data = i
        }), [{
            key: "getPart",
            value: function(e) {
                return this.data.parts[e]
            }
        }, {
            key: "isAnimated",
            value: function() {
                return Boolean(this.meta.motionName) || Object.values(this.data.parts || {}).some((function(e) {
                    return Boolean(e && e.bigFrames && e.bigFrames.length)
                }))
            }
        }])
    }(), exports.Actor = function() {
        return t((function t() {
            e(this, t), this.direction = a.Direction.FRONT_RIGHT, this.action = a.Action.STAND, this.glasFrame = 0, this.bodyActionFrameIndex = 0, this.armActionFrameIndex = 0, this.legActionFrameIndex = 0, this.costumes = new Map, this.motionFrames = new Map
        }), [{
            key: "setAction",
            value: function(e) {
                this.action = e, a.ACTION_FRAMES[e] && (this.armActionFrameIndex = a.ACTION_FRAMES[e].arm[0], this.legActionFrameIndex = a.ACTION_FRAMES[e].leg[0])
            }
        }, {
            key: "equip",
            value: function(e) {
                this.costumes.set(e.meta.type, e)
            }
        }, {
            key: "unequip",
            value: function(e) {
                this.costumes.delete(e)
            }
        }, {
            key: "getCostumes",
            value: function() {
                return Array.from(this.costumes.values())
            }
        }, {
            key: "hasAnimatedCostume",
            value: function() {
                return this.getCostumes().some((function(e) {
                    return ["glas", "hats", "mask", "cset"].includes(e.meta.type) && e.isAnimated()
                }))
            }
        }, {
            key: "hasCset",
            value: function() {
                return Boolean(this.costumes.get("cset"))
            }
        }, {
            key: "setMotionFrame",
            value: function(e, t) {
                this.motionFrames.set(e, Math.max(0, t))
            }
        }, {
            key: "clearMotionFrames",
            value: function() {
                this.motionFrames.clear()
            }
        }, {
            key: "getRenderList",
            value: function() {
                var e = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "none",
                    t = this.getSlots(),
                    s = t.trans;
                if (s && "body" !== e) {
                    var o = this.getTransFrame(s);
                    return o ? [{
                        layerId: this.isBackView() ? r.TRANS : i.TRANS,
                        frame: o,
                        x: 0,
                        y: 0
                    }] : []
                }
                var n = [],
                    l = this.isBackView(),
                    d = l ? r : i,
                    u = this.isHeadCovered(t),
                    h = this.bodyActionFrameIndex,
                    m = this.armActionFrameIndex,
                    y = this.legActionFrameIndex;
                if (!this.isHeadHidden(e) && this.shouldShowSmallBaseHead(t)) {
                    var c = this.getBaseHeadFrame(t, l);
                    c && n.push({
                        layerId: d.BASE_HEAD,
                        frame: c,
                        x: 0,
                        y: 0
                    })
                }
                if (!l && !this.isHeadHidden(e)) {
                    var v = this.getAccessoryFrame(t.glas, a.BodyPart.HEAD, !0);
                    v && n.push({
                        layerId: i.GLAS,
                        frame: v,
                        x: 0,
                        y: 0
                    })
                }
                if (!this.isHeadHidden(e)) {
                    var g = this.composeHeadOverlay(t);
                    g && n.push({
                        layerId: d.HEAD_OVERLAY,
                        frame: g,
                        x: 0,
                        y: 0
                    })
                }
                if (!this.isBodyHidden(e)) {
                    if (this.shouldShowSmallBaseBody(t)) {
                        var f = this.getDirectionalFrame(t.base, a.BodyPart.BODY, h);
                        f && n.push({
                            layerId: d.BODY,
                            frame: f,
                            x: 0,
                            y: 0
                        })
                    }
                    if (this.shouldShowSmallBaseLower(t)) {
                        var B = this.getDirectionalFrame(t.base, a.BodyPart.LEG, y);
                        B && n.push({
                            layerId: d.LEG,
                            frame: B,
                            x: 0,
                            y: 0
                        })
                    }
                    if (t.cset) {
                        var A = this.getDirectionalFrame(t.cset, a.BodyPart.LEG, y);
                        A && n.push({
                            layerId: d.CSET_LEG,
                            frame: A,
                            x: 0,
                            y: 0
                        })
                    } else {
                        var p = this.getDirectionalFrame(t.pant, a.BodyPart.LEG, y);
                        p && n.push({
                            layerId: d.PANT,
                            frame: p,
                            x: 0,
                            y: 0
                        })
                    }
                    if (t.cset) {
                        var F = this.getDirectionalFrame(t.cset, a.BodyPart.BODY, h);
                        F && n.push({
                            layerId: d.CSET_BODY,
                            frame: F,
                            x: 0,
                            y: 0
                        })
                    } else {
                        var H = this.getDirectionalFrame(t.clot, a.BodyPart.BODY, h);
                        H && n.push({
                            layerId: d.CLOT_BODY,
                            frame: H,
                            x: 0,
                            y: 0
                        });
                        var D = this.getDirectionalFrame(t.coat, a.BodyPart.BODY, h);
                        D && n.push({
                            layerId: d.COAT_BODY,
                            frame: D,
                            x: 0,
                            y: 0
                        })
                    }
                    if (this.shouldShowSmallBaseArms(t)) {
                        var I = this.getDirectionalFrame(t.base, a.BodyPart.ARM, m);
                        I && n.push({
                            layerId: d.ARM,
                            frame: I,
                            x: 0,
                            y: 0
                        })
                    }
                    if (t.cset) {
                        var k = this.getDirectionalFrame(t.cset, a.BodyPart.ARM, m);
                        k && n.push({
                            layerId: d.CSET_ARM,
                            frame: k,
                            x: 0,
                            y: 0
                        })
                    } else {
                        var P = this.getDirectionalFrame(t.clot, a.BodyPart.ARM, m);
                        P && n.push({
                            layerId: d.CLOT_ARM,
                            frame: P,
                            x: 0,
                            y: 0
                        });
                        var b = this.getDirectionalFrame(t.coat, a.BodyPart.ARM, m);
                        b && n.push({
                            layerId: d.COAT_ARM,
                            frame: b,
                            x: 0,
                            y: 0
                        })
                    }
                }
                if (!this.isBodyHidden(e)) {
                    var E = this.getDirectionalFrame(t.wing, a.BodyPart.WING, 0);
                    E && n.push({
                        layerId: d.WING,
                        frame: E,
                        x: 0,
                        y: 0
                    })
                }
                if (!this.isHeadHidden(e) && !u) {
                    var S = this.composeHatOverlay(t);
                    S && n.push({
                        layerId: d.HAT,
                        frame: S,
                        x: 0,
                        y: 0
                    })
                }
                return n.sort((function(e, t) {
                    return e.layerId - t.layerId
                }))
            }
        }, {
            key: "getBigRenderList",
            value: function() {
                var e = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "none",
                    t = this.getSlots(),
                    i = t.trans;
                if (i && "body" !== e) {
                    var r = this.getBigTransFrame(i);
                    return r ? [{
                        layerId: F,
                        frame: r,
                        x: 0,
                        y: 0
                    }] : []
                }
                var H = [],
                    D = this.isHeadCovered(t);
                if (!this.isHeadHidden(e)) {
                    var I, k, P = null === (I = t.hair) || void 0 === I || null === (k = I.getPart(a.BodyPart.HAIR)) || void 0 === k ? void 0 : k.bigBack;
                    P && !D && H.push({
                        layerId: s,
                        frame: P,
                        x: 0,
                        y: 0
                    })
                }
                if (!this.isBodyHidden(e)) {
                    var b, E, S = null === (b = t.wing) || void 0 === b || null === (E = b.getPart(a.BodyPart.WING)) || void 0 === E ? void 0 : E.big;
                    S && H.push({
                        layerId: o,
                        frame: S,
                        x: 0,
                        y: 0
                    })
                }
                if (!this.isBodyHidden(e)) {
                    var O, T, x, M, C = null === (O = t.base) || void 0 === O || null === (T = O.getPart(a.BodyPart.BODY)) || void 0 === T ? void 0 : T.big,
                        R = (null === (x = t.base) || void 0 === x || null === (M = x.getPart(a.BodyPart.LEG)) || void 0 === M ? void 0 : M.big) || C,
                        _ = this.shouldShowBaseTemplate(t.clot) && !t.cset,
                        w = this.shouldShowBaseTemplate(t.pant) && !t.cset;
                    C && _ && H.push({
                        layerId: n,
                        frame: C,
                        x: 0,
                        y: 0
                    }), R && w && H.push({
                        layerId: l,
                        frame: R,
                        x: 0,
                        y: 0
                    })
                }
                if (!this.isHeadHidden(e)) {
                    var L, Y, G, N, q = null === (L = t.base) || void 0 === L || null === (Y = L.getPart(a.BodyPart.HEAD)) || void 0 === Y ? void 0 : Y.big;
                    q && H.push({
                        layerId: d,
                        frame: q,
                        x: 0,
                        y: 0
                    });
                    var V = null === (G = t.face) || void 0 === G || null === (N = G.getPart(a.BodyPart.FACE)) || void 0 === N ? void 0 : N.big;
                    V && H.push({
                        layerId: u,
                        frame: V,
                        x: 0,
                        y: 0
                    })
                }
                if (!this.isBodyHidden(e) && !t.cset) {
                    var W, j, K, z, J, Q, U = null === (W = t.pant) || void 0 === W || null === (j = W.getPart(a.BodyPart.LEG)) || void 0 === j ? void 0 : j.big;
                    U && H.push({
                        layerId: h,
                        frame: U,
                        x: 0,
                        y: 0
                    });
                    var X = null === (K = t.clot) || void 0 === K || null === (z = K.getPart(a.BodyPart.BODY)) || void 0 === z ? void 0 : z.big;
                    X && H.push({
                        layerId: m,
                        frame: X,
                        x: 0,
                        y: 0
                    });
                    var Z = null === (J = t.coat) || void 0 === J || null === (Q = J.getPart(a.BodyPart.BODY)) || void 0 === Q ? void 0 : Q.big;
                    Z && H.push({
                        layerId: y,
                        frame: Z,
                        x: 0,
                        y: 0
                    })
                }
                if (!this.isHeadHidden(e)) {
                    var $, ee, te = null === ($ = t.bear) || void 0 === $ || null === (ee = $.getPart(a.BodyPart.EAR)) || void 0 === ee ? void 0 : ee.big;
                    te && H.push({
                        layerId: c,
                        frame: te,
                        x: 0,
                        y: 0
                    });
                    var ae = this.getAnimatedBigFrame(t.glas, a.BodyPart.HEAD, !0);
                    ae && H.push({
                        layerId: v,
                        frame: ae,
                        x: 0,
                        y: 0
                    })
                }
                if (!this.isBodyHidden(e) && t.cset) {
                    var ie = this.getAnimatedBigFrame(t.cset, a.BodyPart.BODY, !1);
                    ie && H.push({
                        layerId: g,
                        frame: ie,
                        x: 0,
                        y: 0
                    })
                }
                if (!this.isHeadHidden(e) && !D) {
                    var re, se, oe = null === (re = t.hair) || void 0 === re || null === (se = re.getPart(a.BodyPart.HAIR)) || void 0 === se ? void 0 : se.big;
                    oe && H.push({
                        layerId: f,
                        frame: oe,
                        x: 0,
                        y: 0
                    });
                    var ne = this.getAnimatedBigFrame(t.mask, a.BodyPart.MASK, !0);
                    ne && H.push({
                        layerId: B,
                        frame: ne,
                        x: 0,
                        y: 0
                    });
                    var le = this.getAnimatedBigFrame(t.hats, a.BodyPart.HEAD, !0);
                    le && H.push({
                        layerId: A,
                        frame: le,
                        x: 0,
                        y: 0
                    })
                }
                if (!this.isBodyHidden(e) && !t.cset) {
                    var de, ue, he = null === (de = t.wing) || void 0 === de || null === (ue = de.getPart(a.BodyPart.WING)) || void 0 === ue ? void 0 : ue.bigBack;
                    he && H.push({
                        layerId: p,
                        frame: he,
                        x: 0,
                        y: 0
                    })
                }
                return H.sort((function(e, t) {
                    return e.layerId - t.layerId
                }))
            }
        }, {
            key: "getSlots",
            value: function() {
                var e = {};
                return this.costumes.forEach((function(t, a) {
                    e[a] = t
                })), e
            }
        }, {
            key: "isBackView",
            value: function() {
                return this.direction === a.Direction.BACK_RIGHT || this.direction === a.Direction.LEFT
            }
        }, {
            key: "isHeadCovered",
            value: function(e) {
                var t, a;
                return Boolean((null === (t = e.cset) || void 0 === t ? void 0 : t.meta.coverHead) || (null === (a = e.hair) || void 0 === a ? void 0 : a.meta.coverHead))
            }
        }, {
            key: "shouldShowSmallBaseHead",
            value: function(e) {
                var t;
                return !0 !== (null === (t = e.cset) || void 0 === t ? void 0 : t.meta.coverHead)
            }
        }, {
            key: "shouldShowSmallBaseBody",
            value: function(e) {
                return !!e.cset || this.shouldShowBaseTemplate(e.clot)
            }
        }, {
            key: "shouldShowSmallBaseLower",
            value: function(e) {
                return !!e.cset || this.shouldShowBaseTemplate(e.pant)
            }
        }, {
            key: "shouldShowSmallBaseArms",
            value: function(e) {
                return !!e.cset || this.shouldShowBaseTemplate(e.clot)
            }
        }, {
            key: "getBaseHeadFrame",
            value: function(e, t) {
                if (!t) {
                    var i = this.getDirectionalFrame(e.face, a.BodyPart.FACE, 0);
                    if (i) return i
                }
                return this.getDirectionalFrame(e.base, a.BodyPart.HEAD, 0)
            }
        }, {
            key: "getAccessoryFrame",
            value: function(e, t, a) {
                if (e && (!a || !this.isBackView())) return this.getDirectionalFrame(e, t, this.getMotionFrame(e.meta.type))
            }
        }, {
            key: "composeHeadOverlay",
            value: function(e) {
                var t, i = [],
                    r = this.getDirectionalFrame(e.bear, a.BodyPart.EAR, 0);
                if (r && i.push(r), null !== (t = e.cset) && void 0 !== t && t.meta.coverHead) {
                    var s = this.getDirectionalFrame(e.cset, a.BodyPart.HEAD, 0);
                    return s && i.push(s), this.composeFrames(i, 40, 60)
                }
                var o = this.getDirectionalFrame(e.hair, a.BodyPart.HAIR, 0);
                o && i.push(o);
                var n = this.getDirectionalFrame(e.mask, a.BodyPart.MASK, 0);
                return n && i.push(n), this.composeFrames(i, 40, 60)
            }
        }, {
            key: "composeHatOverlay",
            value: function(e) {
                var t, i, r, s, o, n, l, d;
                if (e.hats || null !== (t = e.mask) && void 0 !== t && t.isAnimated()) {
                    var u = !this.isBackView(),
                        h = null !== (i = null === (r = e.hair) || void 0 === r ? void 0 : r.meta.serial) && void 0 !== i ? i : 0,
                        m = null !== (s = null === (o = e.hats) || void 0 === o ? void 0 : o.meta.serial) && void 0 !== s ? s : 0,
                        y = null !== (n = null === (l = e.mask) || void 0 === l ? void 0 : l.meta.serial) && void 0 !== n ? n : 0;
                    if (!(u && [302565, 302673].includes(m) || u && [303502, 303503].includes(y))) {
                        var c = [],
                            v = this.getHatMotionFrame(e.hats, h, u),
                            g = this.getDirectionalFrame(e.hats, a.BodyPart.HEAD, v);
                        if (g && c.push(g), null !== (d = e.mask) && void 0 !== d && d.isAnimated()) {
                            var f = this.getMaskMotionFrame(e.mask, h, u),
                                B = this.getDirectionalFrame(e.mask, a.BodyPart.MASK, f);
                            B && c.push(B)
                        }
                        return this.composeFrames(c, 40, 60)
                    }
                }
            }
        }, {
            key: "getAnimatedBigFrame",
            value: function(e, t, a) {
                if (e && (!a || !this.isBackView())) {
                    var i = e.getPart(t);
                    if (i) {
                        if (i.bigFrames && i.bigFrames.length > 0) {
                            var r = this.getMotionFrame(e.meta.type);
                            return i.bigFrames[r % i.bigFrames.length]
                        }
                        return i.big
                    }
                }
            }
        }, {
            key: "getDirectionalFrame",
            value: function(e, t, a) {
                if (e) {
                    var i = e.getPart(t);
                    if (i) {
                        var r = i.directions[this.direction];
                        if (r && 0 !== r.length) return r[a % r.length] || r[0]
                    }
                }
            }
        }, {
            key: "getMotionFrame",
            value: function(e) {
                var t;
                return null !== (t = this.motionFrames.get(e)) && void 0 !== t ? t : this.glasFrame
            }
        }, {
            key: "getHatMotionFrame",
            value: function(e, t, a) {
                if (null == e || !e.isAnimated()) return 0;
                var i = e.meta.serial;
                return a ? 0 : 302565 === i ? 301446 === t ? this.getMotionFrame("hats") : 0 : 302673 === i ? 301447 === t ? this.getMotionFrame("hats") : 0 : this.getMotionFrame("hats")
            }
        }, {
            key: "getMaskMotionFrame",
            value: function(e, t, a) {
                if (null == e || !e.isAnimated()) return 0;
                var i = e.meta.serial;
                return a ? 0 : 303502 === i ? 303500 === t ? this.getMotionFrame("mask") : 0 : 303503 === i ? 303501 === t ? this.getMotionFrame("mask") : 0 : this.getMotionFrame("mask")
            }
        }, {
            key: "getTransFrame",
            value: function(e) {
                return this.getDirectionalFrame(e, a.BodyPart.BODY, 0)
            }
        }, {
            key: "getBigTransFrame",
            value: function(e) {
                var t = e.getPart(a.BodyPart.BODY);
                if (t) return this.isBackView() && t.bigBack ? t.bigBack : t.big
            }
        }, {
            key: "composeFrames",
            value: function(e, t, a) {
                var i = e.filter((function(e) {
                    return e && !e.isEmpty
                }));
                if (0 !== i.length) return {
                    composedFrames: i,
                    width: t,
                    height: a,
                    isEmpty: !1
                }
            }
        }, {
            key: "isHeadHidden",
            value: function(e) {
                return "head" === e
            }
        }, {
            key: "isBodyHidden",
            value: function(e) {
                return "body" === e
            }
        }, {
            key: "shouldShowBaseTemplate",
            value: function(e) {
                return !e || !0 === e.meta.displaytemplate
            }
        }])
    }();
}, {
    isPage: false,
    isComponent: false,
    currentFile: '69CA405725E27CEC0FAC28508F262453.js'
});;
__wxRoute = undefined;
__wxRouteBegin = undefined;
__wxAppCurrentFile__ = undefined;
define("740054B625E27CEC12663CB1B4262453.js", function(require, module, exports, window, document, frames, self, location, navigator, localStorage, history, Caches, screen, alert, confirm, prompt, XMLHttpRequest, WebSocket, Reporter, webkit, WeixinJSCore) {
    "use strict";
    require("@babel/runtime/helpers/Arrayincludes.js"), Object.defineProperty(exports, "__esModule", {
        value: !0
    }), exports.CostumeLoader = void 0, require("@babel/runtime/helpers/Arrayincludes.js");
    var e = require("@babel/runtime/helpers/slicedToArray.js"),
        r = require("@babel/runtime/helpers/objectSpread2.js"),
        t = require("@babel/runtime/helpers/regeneratorRuntime.js"),
        a = require("@babel/runtime/helpers/asyncToGenerator.js"),
        n = require("@babel/runtime/helpers/classCallCheck.js"),
        i = require("@babel/runtime/helpers/createClass.js"),
        s = require("69CA405725E27CEC0FAC28508F262453.js"),
        c = require("E0C43A5225E27CEC86A2525579362453.js"),
        o = require("BE01A21225E27CECD867CA1524B52453.js"),
        u = require("426A41E625E27CEC240C29E11F452453.js"),
        p = require("5F5B789125E27CEC393D1096BB562453.js"),
        l = require("7BFA003025E27CEC1D9C6837E0652453.js"),
        h = "https://img-base-eo.pktgf.top";
    exports.CostumeLoader = function() {
        return i((function e() {
            n(this, e)
        }), null, [{
            key: "load",
            value: (x = a(t().mark((function e(r, n, i) {
                var p, f, m, d, g = this,
                    v = arguments;
                return t().wrap((function(e) {
                    for (;;) switch (e.prev = e.next) {
                        case 0:
                            if (p = v.length > 3 && void 0 !== v[3] ? v[3] : {}, i) {
                                e.next = 1;
                                break
                            }
                            throw new Error("Canvas instance required for loading images in Mini Program");
                        case 1:
                            return f = (0, l.isDirectAssetUrl)(r) ? r : h + "/" + r, m = f, e.prev = 2, e.next = 3, o.imageCache.getPath(f);
                        case 3:
                            m = e.sent, e.next = 5;
                            break;
                        case 4:
                            e.prev = 4, d = e.catch(2), console.error("Cache check failed", d);
                        case 5:
                            return e.abrupt("return", new Promise((function(e, r) {
                                var o = (0, u.createCanvasImage)(i);
                                o._originSrc = f, o._src = m, o.src = m;
                                var l = g.createMeta(n, p);
                                o.onload = a(t().mark((function a() {
                                    var u, h, m;
                                    return t().wrap((function(t) {
                                        for (;;) switch (t.prev = t.next) {
                                            case 0:
                                                if (t.prev = 0, "trans" !== l.type) {
                                                    t.next = 1;
                                                    break
                                                }
                                                return u = f.replace(".png", "_back.png"), g.loadTransCostume(f, u, n, i).then(e).catch(r), t.abrupt("return");
                                            case 1:
                                                return t.next = 2, c.SpriteParser.parse(o, l.type, n);
                                            case 2:
                                                h = t.sent, g.applyOfficialTransparency(h, p), e(new s.Costume(l, h)), t.next = 4;
                                                break;
                                            case 3:
                                                t.prev = 3, m = t.catch(0), r(m);
                                            case 4:
                                            case "end":
                                                return t.stop()
                                        }
                                    }), a, null, [
                                        [0, 3]
                                    ])
                                }))), o.onerror = function(e) {
                                    console.error("Image load error", m, e), r(new Error("Failed to load image: ".concat(m)))
                                }, o.src = m
                            })));
                        case 6:
                        case "end":
                            return e.stop()
                    }
                }), e, null, [
                    [2, 4]
                ])
            }))), function(e, r, t) {
                return x.apply(this, arguments)
            })
        }, {
            key: "loadFromImage",
            value: (w = a(t().mark((function e(r, a) {
                var n, i, o, u = arguments;
                return t().wrap((function(e) {
                    for (;;) switch (e.prev = e.next) {
                        case 0:
                            return n = u.length > 2 && void 0 !== u[2] ? u[2] : {}, i = this.createMeta(a, n), e.next = 1, c.SpriteParser.parse(r, i.type, a);
                        case 1:
                            return o = e.sent, this.applyOfficialTransparency(o, n), e.abrupt("return", new s.Costume(i, o));
                        case 2:
                        case "end":
                            return e.stop()
                    }
                }), e, this)
            }))), function(e, r) {
                return w.apply(this, arguments)
            })
        }, {
            key: "loadOfficialBaseActorFromImages",
            value: (b = a(t().mark((function e(a, n, i, o) {
                var u, p, l, h = arguments;
                return t().wrap((function(e) {
                    for (;;) switch (e.prev = e.next) {
                        case 0:
                            return u = h.length > 4 && void 0 !== h[4] ? h[4] : {}, p = this.createMeta(o, r({
                                type: "base",
                                part: "base"
                            }, u)), e.next = 1, c.SpriteParser.parse(a, "base", o);
                        case 1:
                            return (l = e.sent).parts.body && n && (l.parts.body.big = {
                                image: n,
                                rect: {
                                    x: 0,
                                    y: 0,
                                    w: n.width,
                                    h: n.height
                                },
                                width: n.width,
                                height: n.height,
                                isEmpty: !1
                            }), l.parts.leg && i && (l.parts.leg.big = {
                                image: i,
                                rect: {
                                    x: 0,
                                    y: 0,
                                    w: i.width,
                                    h: i.height
                                },
                                width: i.width,
                                height: i.height,
                                isEmpty: !1
                            }), this.applyOfficialTransparency(l, u), e.abrupt("return", new s.Costume(p, l));
                        case 2:
                        case "end":
                            return e.stop()
                    }
                }), e, this)
            }))), function(e, r, t, a) {
                return b.apply(this, arguments)
            })
        }, {
            key: "loadImage",
            value: (y = a(t().mark((function e(r, a) {
                var n, i;
                return t().wrap((function(e) {
                    for (;;) switch (e.prev = e.next) {
                        case 0:
                            return n = (0, l.isDirectAssetUrl)(r) ? r : h + "/" + r, e.next = 1, o.imageCache.getPath(n);
                        case 1:
                            return i = e.sent, e.abrupt("return", new Promise((function(e, t) {
                                var s = (0, u.createCanvasImage)(a);
                                s._originSrc = n, s._src = i, s.onload = function() {
                                    return e(s)
                                }, s.onerror = function() {
                                    return t(new Error("Failed to load ".concat(r)))
                                }, s.src = i
                            })));
                        case 2:
                        case "end":
                            return e.stop()
                    }
                }), e)
            }))), function(e, r) {
                return y.apply(this, arguments)
            })
        }, {
            key: "loadAnimatedCostume",
            value: (v = a(t().mark((function r(a, n, i, s) {
                var c, o, u, p, f, m, d, g, v, y = arguments;
                return t().wrap((function(r) {
                    for (;;) switch (r.prev = r.next) {
                        case 0:
                            return c = y.length > 4 && void 0 !== y[4] ? y[4] : 0, o = y.length > 5 && void 0 !== y[5] ? y[5] : {}, u = (0, l.isDirectAssetUrl)(a) ? a : h + "/" + a, p = (0, l.isDirectAssetUrl)(n) ? n : h + "/" + n, r.prev = 1, r.next = 2, Promise.all([this.loadImage(u, s), this.loadImage(p, s)]);
                        case 2:
                            return f = r.sent, m = e(f, 2), d = m[0], g = m[1], r.abrupt("return", this.loadAnimatedFromImages(d, g, i, c, o));
                        case 3:
                            throw r.prev = 3, v = r.catch(1), console.error("Failed load animated", v), v;
                        case 4:
                        case "end":
                            return r.stop()
                    }
                }), r, this, [
                    [1, 3]
                ])
            }))), function(e, r, t, a) {
                return v.apply(this, arguments)
            })
        }, {
            key: "loadAnimatedFromImages",
            value: (g = a(t().mark((function e(a, n, i) {
                var o, u, p, l, h, f, m, d, g, v, y, b, w = arguments;
                return t().wrap((function(e) {
                    for (;;) switch (e.prev = e.next) {
                        case 0:
                            if (o = w.length > 3 && void 0 !== w[3] ? w[3] : 0, u = w.length > 4 && void 0 !== w[4] ? w[4] : {}, p = this.createMeta(i, r({
                                    motionName: u.motionName || "autoplay"
                                }, u)), l = o > 0 ? o : this.deriveFrameCount(a, 40, "cset" === p.type ? 0 : 40), h = o > 0 ? o : this.deriveFrameCount(n, 100, 100), !["glas", "hats", "mask"].includes(p.type)) {
                                e.next = 2;
                                break
                            }
                            return e.next = 1, c.SpriteParser.parseAnimatedGlasSmall(a, p.type, i, l);
                        case 1:
                            f = e.sent, e.next = 4;
                            break;
                        case 2:
                            return e.next = 3, c.SpriteParser.parse(a, p.type, i);
                        case 3:
                            f = e.sent;
                        case 4:
                            return this.applyOfficialTransparency(f, u), m = i.replace(".png", "_Animate.png"), e.next = 5, c.SpriteParser.parseAnimateBig(n, p.type, m, h);
                        case 5:
                            for (v in d = e.sent, this.applyOfficialTransparency(d, u), g = {
                                    id: f.id,
                                    isLoaded: !0,
                                    parts: {}
                                }, f.parts) y = f.parts[v], b = d.parts[v], y && (g.parts[v] = r(r({}, y), {}, {
                                big: ("cset" === p.type ? y.big : null == b ? void 0 : b.big) || y.big,
                                bigFrames: (null == b ? void 0 : b.bigFrames) || y.bigFrames
                            }));
                            return e.abrupt("return", new s.Costume(p, g));
                        case 6:
                        case "end":
                            return e.stop()
                    }
                }), e, this)
            }))), function(e, r, t) {
                return g.apply(this, arguments)
            })
        }, {
            key: "loadFaceCostume",
            value: (d = a(t().mark((function r(a, n, i, s) {
                var c, o, u, p, l, f = arguments;
                return t().wrap((function(r) {
                    for (;;) switch (r.prev = r.next) {
                        case 0:
                            return c = f.length > 4 && void 0 !== f[4] ? f[4] : {}, r.prev = 1, r.next = 2, Promise.all([this.loadImage(a.startsWith("http") ? a : h + "/" + a, s), this.loadImage(n.startsWith("http") ? n : h + "/" + n, s)]);
                        case 2:
                            return o = r.sent, u = e(o, 2), p = u[0], l = u[1], r.abrupt("return", this.loadFaceCostumeFromImages(p, l, i, c));
                        case 3:
                            throw r.prev = 3, r.catch(1);
                        case 4:
                        case "end":
                            return r.stop()
                    }
                }), r, this, [
                    [1, 3]
                ])
            }))), function(e, r, t, a) {
                return d.apply(this, arguments)
            })
        }, {
            key: "loadFaceCostumeFromImages",
            value: (m = a(t().mark((function e(a, n, i) {
                var o, u, p, l, h, f, m, d, g = arguments;
                return t().wrap((function(e) {
                    for (;;) switch (e.prev = e.next) {
                        case 0:
                            return o = g.length > 3 && void 0 !== g[3] ? g[3] : {}, u = this.createMeta(i, o), e.next = 1, c.SpriteParser.parse(n, u.type, i);
                        case 1:
                            for (m in p = e.sent, this.applyOfficialTransparency(p, o), l = {
                                    image: a,
                                    rect: {
                                        x: 0,
                                        y: 0,
                                        w: a.width,
                                        h: a.height
                                    },
                                    width: a.width,
                                    height: a.height,
                                    isEmpty: !1
                                }, h = this.applyOfficialTransparencyToFrame(l, o), f = {
                                    id: p.id,
                                    isLoaded: !0,
                                    parts: {}
                                }, p.parts)(d = p.parts[m]) && (f.parts[m] = r(r({}, d), {}, {
                                big: h
                            }));
                            return e.abrupt("return", new s.Costume(u, f));
                        case 2:
                        case "end":
                            return e.stop()
                    }
                }), e, this)
            }))), function(e, r, t) {
                return m.apply(this, arguments)
            })
        }, {
            key: "loadTransCostume",
            value: (f = a(t().mark((function e(r, a, n, i) {
                var o, p, l, h, f, m, d = arguments;
                return t().wrap((function(e) {
                    for (;;) switch (e.prev = e.next) {
                        case 0:
                            return o = d.length > 4 && void 0 !== d[4] ? d[4] : {}, p = function(e) {
                                return new Promise((function(r, t) {
                                    var a = (0, u.createCanvasImage)(i);
                                    a._originSrc = e, a._src = e, a.onload = function() {
                                        return r(a)
                                    }, a.onerror = function() {
                                        return t()
                                    }, a.src = e
                                }))
                            }, e.next = 1, p(r);
                        case 1:
                            return l = e.sent, h = null, e.prev = 2, e.next = 3, p(a);
                        case 3:
                            h = e.sent, e.next = 5;
                            break;
                        case 4:
                            e.prev = 4, e.catch(2);
                        case 5:
                            return f = this.createMeta(n, o), e.next = 6, c.SpriteParser.parseTrans(l, h, n);
                        case 6:
                            return m = e.sent, this.applyOfficialTransparency(m, o), e.abrupt("return", new s.Costume(f, m));
                        case 7:
                        case "end":
                            return e.stop()
                    }
                }), e, this, [
                    [2, 4]
                ])
            }))), function(e, r, t, a) {
                return f.apply(this, arguments)
            })
        }, {
            key: "shouldApplyOfficialTransparency",
            value: function() {
                var e = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
                return e && "official" === e.source
            }
        }, {
            key: "applyOfficialTransparency",
            value: function(e) {
                var r = this,
                    t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
                if (this.shouldApplyOfficialTransparency(t) && e && e.parts) {
                    var a = function() {
                        var a = e.parts[n];
                        if (!a) return 1;
                        var i = a.big;
                        if (a.bigBack && (a.bigBack = r.applyOfficialTransparencyToFrame(a.bigBack, t)), a.bigFrames) {
                            var s = i ? a.bigFrames.findIndex((function(e) {
                                return e === i
                            })) : -1;
                            a.bigFrames = a.bigFrames.map((function(e) {
                                return r.applyOfficialTransparencyToFrame(e, t)
                            })), a.big = s >= 0 ? a.bigFrames[s] : r.applyOfficialTransparencyToFrame(i, t)
                        } else a.big && (a.big = r.applyOfficialTransparencyToFrame(a.big, t))
                    };
                    for (var n in e.parts) a()
                }
            }
        }, {
            key: "applyOfficialTransparencyToFrame",
            value: function(e) {
                var r = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
                return this.shouldApplyOfficialTransparency(r) ? (0, p.changeWhitePixelsToTransparentFrame)(e) : e
            }
        }, {
            key: "inferMetaFromId",
            value: function(e) {
                var r = e.replace(".png", "").replace("_Animate", "");
                if (r.startsWith("model_")) {
                    var t = r.substring(6),
                        a = t.startsWith("f"),
                        n = t.substring(1);
                    return {
                        type: n,
                        sex: a ? 2 : 1,
                        part: n,
                        serial: 0,
                        picCode: e
                    }
                }
                var i = r,
                    s = 0;
                r.startsWith("m_") ? (s = 1, i = r.substring(2)) : r.startsWith("f_") ? (s = 2, i = r.substring(2)) : r.startsWith("u_") && (s = 0, i = r.substring(2));
                var c = i.match(/^([a-z]+)/),
                    o = c ? c[1] : "unknown",
                    u = i.match(/(\d+)$/);
                return {
                    type: o,
                    sex: s,
                    part: o,
                    serial: u ? parseInt(u[1], 10) : 0,
                    picCode: e
                }
            }
        }, {
            key: "createMeta",
            value: function(e) {
                var t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
                return r(r({}, this.inferMetaFromId(e)), t)
            }
        }, {
            key: "deriveFrameCount",
            value: function(e, r, t) {
                var a = e.width || 0,
                    n = r > 0 ? Math.max(1, Math.floor(a / r)) : 0;
                if (n > 1) return n;
                var i = t > 0 ? Math.max(1, Math.floor(a / t)) : 0;
                return Math.max(n, i, 1)
            }
        }, {
            key: "getImageUrl",
            value: function(e, r, t) {
                var a = "face" === e ? "emotion" : e,
                    n = r;
                return t && t.startsWith("u_") && (n = "all"), "".concat(h, "/img/").concat(a, "/").concat(n, "/").concat(t)
            }
        }]);
        var f, m, d, g, v, y, b, w, x
    }();
}, {
    isPage: false,
    isComponent: false,
    currentFile: '740054B625E27CEC12663CB1B4262453.js'
});;
__wxRoute = undefined;
__wxRouteBegin = undefined;
__wxAppCurrentFile__ = undefined;
define("7BFA003025E27CEC1D9C6837E0652453.js", function(require, module, exports, window, document, frames, self, location, navigator, localStorage, history, Caches, screen, alert, confirm, prompt, XMLHttpRequest, WebSocket, Reporter, webkit, WeixinJSCore) {
    "use strict";
    Object.defineProperty(exports, "__esModule", {
        value: !0
    }), exports.IMPORT_CATEGORIES = exports.ANIMATED_IMPORT_SET = exports.ANIMATED_IMPORT_CATEGORIES = void 0, exports.buildFavoriteFromItem = function(e) {
        var t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        if (!e || !e.fileName) return null;
        var a = e.category || t.category || l(e.fileName),
            r = !(!e.animate || !e.animate.isAnimated);
        return {
            fileName: e.fileName,
            name: e.name || e.fileName,
            category: a,
            gender: e.gender || u(e.fileName, t.gender),
            addedAt: Date.now(),
            isImported: !!e.isImported,
            imageRelPath: e.imageRelPath || "",
            animateImageRelPath: e.animateImageRelPath || "",
            animated: r,
            animateFrame: Number(e.animateFrame) || 0,
            animate: e.animate || null,
            hideParts: e.hideParts || null,
            transformation: e.transformation || null,
            renderHints: e.renderHints || null
        }
    }, exports.ensureCustomOutfitDir = n, exports.extFromPath = function(e) {
        var t = String(e || "").toLowerCase().match(/\.(png|jpe?g|webp|gif)$/);
        return t ? t[0] : ".png"
    }, exports.favoriteToDisplayItem = function(e) {
        if (!e) return null;
        var t = o(e.imageRelPath || e.imagePath),
            a = o(e.animateImageRelPath || e.animateImagePath),
            r = !!(e.animated || e.animate && e.animate.isAnimated);
        return {
            fileName: e.fileName,
            name: e.name || e.fileName,
            category: e.category,
            gender: e.gender || u(e.fileName),
            isFavorite: !0,
            isImported: !!e.isImported,
            imageRelPath: e.imageRelPath || "",
            animateImageRelPath: e.animateImageRelPath || "",
            imagePath: t || "",
            animateImagePath: a || "",
            animate: e.animate || (r ? {
                isAnimated: !0
            } : null),
            animateFrame: e.animateFrame || 0,
            hideParts: e.hideParts || null,
            transformation: e.transformation || null,
            renderHints: e.renderHints || null
        }
    }, exports.getCustomOutfitDir = i, exports.inferAnimationFrameCount = function(e, t) {
        var a = Number(e) || 0,
            r = Number(t) || 0;
        if (a <= 0 || r <= 0) return 4;
        var i = r * (2 / 3);
        return Math.max(1, Math.min(60, Math.round(a / i)))
    }, exports.inferFavoriteCategory = l, exports.inferFavoriteGender = u, exports.isDirectAssetUrl = function(e) {
        return !(!e || "string" != typeof e) && (m(e) || e.startsWith("https://") || e.startsWith("http://") || e.startsWith("/"))
    }, exports.isLocalAssetPath = m, exports.matchesFavoriteCategory = function(e, t) {
        if (!t) return !0;
        var a = e && e.category;
        return "glas" === t ? "glas" === a || "bear" === a : a === t
    }, exports.normalizeFavoriteEntry = function(t) {
        if (!t) return null;
        if ("string" == typeof t) {
            var a = t;
            return {
                fileName: a,
                name: a,
                category: l(a),
                gender: u(a),
                addedAt: 0,
                isImported: 0 === a.indexOf("imported_")
            }
        }
        if ("object" !== e(t)) return null;
        var r = t.fileName || t.name || "";
        if (!r) return null;
        var i = !(!t.isImported && 0 !== r.indexOf("imported_"));
        return {
            fileName: r,
            name: t.title || t.name || r,
            category: t.category || t.type || l(r),
            gender: t.gender || u(r),
            addedAt: Number(t.addedAt) || 0,
            isImported: i,
            imageRelPath: t.imageRelPath || "",
            animateImageRelPath: t.animateImageRelPath || "",
            imagePath: t.imagePath || "",
            animateImagePath: t.animateImagePath || "",
            animated: !!(t.animated || t.animate && t.animate.isAnimated),
            animateFrame: Number(t.animateFrame) || 0,
            animate: t.animate || null,
            hideParts: Array.isArray(t.hideParts) ? t.hideParts : null,
            transformation: t.transformation || null,
            renderHints: t.renderHints || null
        }
    }, exports.persistTempImage = function(e, a) {
        return new Promise((function(r, m) {
            if (e && a) {
                n();
                var o = "".concat(i(), "/").concat(a),
                    l = function() {
                        return r(s(a))
                    };
                t.copyFile ? t.copyFile({
                    srcPath: e,
                    destPath: o,
                    success: l,
                    fail: m
                }) : t.saveFile({
                    tempFilePath: e,
                    filePath: o,
                    success: l,
                    fail: m
                })
            } else m(new Error("missing image path"))
        }))
    }, exports.removeCustomImage = function(e) {
        if (!e) return;
        var a = o(e);
        if (!a) return;
        try {
            t.unlinkSync(a)
        } catch (e) {}
    }, exports.resolveAssetPath = o, exports.toCustomRelPath = s;
    var e = require("@babel/runtime/helpers/typeof.js"),
        t = wx.getFileSystemManager(),
        a = "custom-outfits",
        r = (exports.IMPORT_CATEGORIES = [{
            id: "hair",
            name: "头发"
        }, {
            id: "clot",
            name: "衣服"
        }, {
            id: "pant",
            name: "裤子"
        }, {
            id: "coat",
            name: "外套"
        }, {
            id: "cset",
            name: "套装"
        }, {
            id: "glas",
            name: "眼镜"
        }, {
            id: "hats",
            name: "帽子"
        }, {
            id: "mask",
            name: "面具"
        }, {
            id: "bear",
            name: "手持"
        }, {
            id: "wing",
            name: "翅膀"
        }], exports.ANIMATED_IMPORT_CATEGORIES = ["glas", "hats", "mask", "cset"]);
    exports.ANIMATED_IMPORT_SET = new Set(r);

    function i() {
        return "".concat(wx.env.USER_DATA_PATH, "/").concat(a)
    }

    function n() {
        var e = i();
        try {
            t.accessSync(e)
        } catch (a) {
            try {
                t.mkdirSync(e, !0)
            } catch (e) {
                console.error("[custom-outfit] mkdir failed", e)
            }
        }
        return e
    }

    function m(e) {
        return !(!e || "string" != typeof e) && (e.startsWith("wxfile://") || e.startsWith("file://") || e.startsWith("http://usr/") || e.startsWith("http://tmp/") || "string" == typeof wx.env.USER_DATA_PATH && e.startsWith(wx.env.USER_DATA_PATH))
    }

    function s(e) {
        return "".concat(a, "/").concat(e)
    }

    function o(e) {
        if (!e) return "";
        var t = String(e);
        if (m(t) || t.startsWith("https://") || t.startsWith("http://")) return t;
        var r = t.replace(/^\/+/, ""),
            n = 0 === r.indexOf("".concat(a, "/")) ? r.slice(a.length + 1) : r.split("/").pop();
        return n ? "".concat(i(), "/").concat(n) : ""
    }

    function l(e) {
        var t = String(e || "").replace(/\.[^.]+$/, "").replace(/^imported_/, "").replace(/^[ufm]_/i, "").match(/^([a-z]+)/i);
        return t ? t[1].toLowerCase() : "hair"
    }

    function u(e) {
        var t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "",
            a = String(e || "");
        return a.startsWith("u_") || a.startsWith("imported_") ? "all" : a.startsWith("m_") ? "boy" : a.startsWith("f_") ? "girl" : t || ""
    }
}, {
    isPage: false,
    isComponent: false,
    currentFile: '7BFA003025E27CEC1D9C6837E0652453.js'
});;
__wxRoute = undefined;
__wxRouteBegin = undefined;
__wxAppCurrentFile__ = undefined;
define("8D288C0025E27CECEB4EE407F1A52453.js", function(require, module, exports, window, document, frames, self, location, navigator, localStorage, history, Caches, screen, alert, confirm, prompt, XMLHttpRequest, WebSocket, Reporter, webkit, WeixinJSCore) {
    "use strict";
    Object.defineProperty(exports, "__esModule", {
        value: !0
    }), exports.default = void 0;
    exports.default = "gulpErrorPlaceHolder";
}, {
    isPage: false,
    isComponent: false,
    currentFile: '8D288C0025E27CECEB4EE407F1A52453.js'
});;
__wxRoute = undefined;
__wxRouteBegin = undefined;
__wxAppCurrentFile__ = undefined;
define("91E3F7C125E27CECF7859FC6A5852453.js", function(require, module, exports, window, document, frames, self, location, navigator, localStorage, history, Caches, screen, alert, confirm, prompt, XMLHttpRequest, WebSocket, Reporter, webkit, WeixinJSCore) {
    "use strict";
    Object.defineProperty(exports, "__esModule", {
        value: !0
    }), exports.FURNITURE_CATEGORIES = void 0, exports.buildFurnitureCategories = function(e) {
        var i = Array.isArray(e) ? e : [],
            o = new Map;
        i.forEach((function(e) {
            e && e.categoryId && e.code && !o.has(e.categoryId) && o.set(e.categoryId, e.code)
        }));
        var u = new Set(n.map((function(e) {
                return e.id
            }))),
            a = n.filter((function(e) {
                return "all" === e.id || o.has(e.id)
            })).map((function(e) {
                return t(t({}, e), {}, {
                    iconCode: "all" === e.id ? i[0] && i[0].code || "" : o.get(e.id) || "",
                    iconSrc: ""
                })
            })),
            c = Array.from(o.keys()).filter((function(e) {
                return e && !u.has(e)
            })).sort().map((function(e) {
                return {
                    id: e,
                    name: e.toUpperCase(),
                    symbol: "•",
                    iconCode: o.get(e) || "",
                    iconSrc: ""
                }
            }));
        return [].concat(r(a), r(c))
    }, exports.buildFurnitureThumbStyle = d, exports.buildOfficialFurnitureFrameEntries = function(e, r, t) {
        return (r || []).map((function(r) {
            var n = String(r && r.className || ""),
                i = n.match(new RegExp("^".concat(e, "_(1|3|5|7)_(\\d+)(m?)$"), "i")),
                o = n.match(new RegExp("^".concat(e, "_(\\d+)$"), "i")),
                u = n.toLowerCase() === "".concat(e, "s").toLowerCase();
            if (!i && !o && !u) return null;
            var a = t && t.get(n);
            return a ? {
                key: n,
                className: n,
                image: a,
                rect: {
                    x: 0,
                    y: 0,
                    w: a.width || 0,
                    h: a.height || 0
                },
                direction: i ? Number.parseInt(i[1], 10) : 0,
                state: i ? Number.parseInt(i[2], 10) : o ? Number.parseInt(o[1], 10) : null,
                mask: Boolean(i && "m" === i[3]),
                thumbnail: u,
                mirrored: !1
            } : null
        })).filter((function(e) {
            return e && e.rect.w > 0 && e.rect.h > 0
        }))
    }, exports.compareFurniture = function(e, r, t) {
        var n = (e._sortValue || 0) - (r._sortValue || 0);
        return "oldest" === t ? n : -n
    }, exports.getFurnitureAssetFolder = u, exports.getFurnitureDirections = function(e) {
        var r = c(e);
        e && 2 === e.directionCount && (r.includes(3) && !r.includes(5) && r.push(5), r.includes(5) && !r.includes(3) && r.push(3));
        e && 4 === e.directionCount && (r.includes(3) && !r.includes(5) && r.push(5), r.includes(7) && !r.includes(1) && r.push(1));
        return r.length ? r.sort((function(e, r) {
            return o.indexOf(e) - o.indexOf(r)
        })) : [0]
    }, exports.getFurnitureFrameBounds = function(e) {
        return a(e).reduce((function(e, r) {
            var t = r && r.rect;
            return t ? {
                width: Math.max(e.width, Number(t.w) || 0),
                height: Math.max(e.height, Number(t.h) || 0)
            } : e
        }), {
            width: 0,
            height: 0
        })
    }, exports.getFurnitureFrameSelection = m, exports.getFurnitureMaskSelection = function(e, r) {
        var n = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
            i = m(e, r, n);
        if (!i || null === i.state) return null;
        var o = (e && e._frameEntries ? e._frameEntries : []).find((function(e) {
            return e.mask && e.direction === i.direction && e.state === i.state
        }));
        return o ? t(t({}, o), {}, {
            mirrored: i.mirrored
        }) : null
    }, exports.getFurnitureSourceDirections = c, exports.getFurnitureStateEntries = s, exports.getFurnitureThumbnailSelection = l, exports.normalizeOfficialFurnitureCatalog = function(r) {
        return (r || []).map((function(r) {
            var n, o = r && "object" === e(r) ? r : {},
                a = (n = o.code, String(n || "").replace(/\.png$/i, "")),
                c = function(e) {
                    var r = String(e || "").toLowerCase();
                    return r.startsWith("door") ? "door" : r.startsWith("wall") ? "wall" : r.startsWith("tile") ? "tile" : r.slice(0, 3)
                }(a),
                s = Number.parseInt((a.match(/\d+/) || ["0"])[0], 10) || 0;
            return t(t({}, o), {}, {
                code: a,
                categoryId: c,
                categoryName: i[c] || c.toUpperCase(),
                assetFolder: u(c),
                imageUrl: "",
                name: String(o.name || a).trim(),
                description: String(o.description || "").trim(),
                gridW: Number(o.gridW) || 1,
                gridH: Number(o.gridH) || 1,
                type: Number(o.type) || s,
                directionCount: Number(o.direction) || 1,
                tradeable: !0 === o.tradeable || 1 === o.tradeable,
                _sortValue: Number(o.type) || s,
                _frameEntries: Array.isArray(o._frameEntries) ? o._frameEntries : []
            })
        })).filter((function(e) {
            return e.code
        }))
    }, exports.toFurnitureGridItem = function(e, r) {
        return {
            code: e.code,
            name: e.name,
            categoryId: e.categoryId,
            description: e.description,
            active: e.code === r,
            thumbStyle: d(e),
            thumbSrc: ""
        }
    }, require("@babel/runtime/helpers/Arrayincludes.js");
    var e = require("@babel/runtime/helpers/typeof.js"),
        r = require("@babel/runtime/helpers/toConsumableArray.js"),
        t = require("@babel/runtime/helpers/objectSpread2.js"),
        n = exports.FURNITURE_CATEGORIES = [{
            id: "all",
            name: "全部",
            symbol: "▦"
        }, {
            id: "bat",
            name: "浴室",
            symbol: "♨"
        }, {
            id: "bed",
            name: "床",
            symbol: "▰"
        }, {
            id: "blo",
            name: "积木",
            symbol: "◆"
        }, {
            id: "cab",
            name: "柜子",
            symbol: "▥"
        }, {
            id: "cha",
            name: "椅子",
            symbol: "♧"
        }, {
            id: "dec",
            name: "装饰",
            symbol: "✦"
        }, {
            id: "door",
            name: "门",
            symbol: "▯"
        }, {
            id: "ele",
            name: "家电",
            symbol: "◉"
        }, {
            id: "kit",
            name: "厨房",
            symbol: "♨"
        }, {
            id: "lig",
            name: "灯具",
            symbol: "☀"
        }, {
            id: "lux",
            name: "奢侈品",
            symbol: "♢"
        }, {
            id: "pla",
            name: "植物",
            symbol: "♣"
        }, {
            id: "rug",
            name: "地毯",
            symbol: "▱"
        }, {
            id: "she",
            name: "架子",
            symbol: "≡"
        }, {
            id: "tab",
            name: "桌子",
            symbol: "▭"
        }, {
            id: "tel",
            name: "电话",
            symbol: "☎"
        }, {
            id: "tile",
            name: "地板",
            symbol: "▧"
        }, {
            id: "toy",
            name: "玩具",
            symbol: "★"
        }, {
            id: "wal",
            name: "墙饰",
            symbol: "▤"
        }, {
            id: "wall",
            name: "墙纸",
            symbol: "▨"
        }, {
            id: "win",
            name: "窗户",
            symbol: "▣"
        }],
        i = n.reduce((function(e, r) {
            return e[r.id] = r.name, e
        }), {}),
        o = [3, 5, 7, 1];

    function u(e) {
        return ["door", "wall", "tile"].includes(e) ? e : "furni"
    }

    function a(e) {
        return (e && e._frameEntries ? e._frameEntries : []).filter((function(e) {
            return !e.mask && !e.thumbnail && null !== e.state
        }))
    }

    function c(e) {
        return Array.from(new Set(a(e).map((function(e) {
            return e.direction
        })).filter((function(e) {
            return [1, 3, 5, 7].includes(e)
        })))).sort((function(e, r) {
            return o.indexOf(e) - o.indexOf(r)
        }))
    }

    function s(e, r) {
        var n = a(e);
        if (!n.length) {
            var i = (e && e._frameEntries ? e._frameEntries : []).find((function(e) {
                return e.thumbnail
            })) || (e && e._frameEntries ? e._frameEntries[0] : null);
            return i ? [t(t({}, i), {}, {
                mirrored: !1
            })] : []
        }
        if (0 === r || null == r) return n.filter((function(e) {
            return 0 === e.direction || null === e.direction
        })).sort((function(e, r) {
            return (e.state || 0) - (r.state || 0)
        })).map((function(e) {
            return t(t({}, e), {}, {
                mirrored: !1
            })
        }));
        var o = function(e, r) {
            var t = a(e);
            return t.some((function(e) {
                return e.direction === r
            })) ? {
                direction: r,
                mirrored: !1
            } : 5 === r && t.some((function(e) {
                return 3 === e.direction
            })) ? {
                direction: 3,
                mirrored: !0
            } : 3 === r && e && 2 === e.directionCount && t.some((function(e) {
                return 5 === e.direction
            })) ? {
                direction: 5,
                mirrored: !0
            } : 1 === r && t.some((function(e) {
                return 7 === e.direction
            })) ? {
                direction: 7,
                mirrored: !0
            } : {
                direction: t[0] ? t[0].direction : null,
                mirrored: !1
            }
        }(e, r);
        return n.filter((function(e) {
            return e.direction === o.direction
        })).sort((function(e, r) {
            return (e.state || 0) - (r.state || 0)
        })).map((function(e) {
            return t(t({}, e), {}, {
                mirrored: o.mirrored
            })
        }))
    }

    function m(e, r) {
        var t = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
            n = s(e, r);
        return n.length ? n[Math.max(0, Math.min(Number(t) || 0, n.length - 1))] : null
    }

    function l(e) {
        var r = e && e._frameEntries ? e._frameEntries : [];
        return r.find((function(e) {
            return e.thumbnail
        })) || m(e, 3, 0) || r.find((function(e) {
            return !e.mask
        })) || null
    }

    function d(e) {
        var r = l(e);
        if (!r || !r.rect) return "";
        var t = r.rect,
            n = t.x,
            i = t.y,
            o = t.w,
            u = t.h,
            a = Math.min(1.35, 56 / Math.max(o, u)),
            c = r.mirrored ? -a : a;
        return ["width:".concat(o, "px"), "height:".concat(u, "px"), "background-image:url('".concat(e.imageUrl, "')"), "background-position:-".concat(n, "px -").concat(i, "px"), "transform:scale(".concat(c, ",").concat(a, ")")].join(";")
    }
}, {
    isPage: false,
    isComponent: false,
    currentFile: '91E3F7C125E27CECF7859FC6A5852453.js'
});;
__wxRoute = undefined;
__wxRouteBegin = undefined;
__wxAppCurrentFile__ = undefined;
define("@babel/runtime/helpers/Arrayincludes.js", function(require, module, exports, window, document, frames, self, location, navigator, localStorage, history, Caches, screen, alert, confirm, prompt, XMLHttpRequest, WebSocket, Reporter, webkit, WeixinJSCore) {
    Array.prototype.includes || Object.defineProperty(Array.prototype, "includes", {
        value: function(r, e) {
            if (null == this) throw new TypeError('"this" is null or not defined');
            var t = Object(this),
                n = t.length >>> 0;
            if (0 == n) return !1;
            for (var i, o, a = 0 | e, u = Math.max(0 <= a ? a : n - Math.abs(a), 0); u < n;) {
                if ((i = t[u]) === (o = r) || "number" == typeof i && "number" == typeof o && isNaN(i) && isNaN(o)) return !0;
                u++
            }
            return !1
        }
    });
}, {
    isPage: false,
    isComponent: false,
    currentFile: '@babel/runtime/helpers/Arrayincludes.js'
});;
__wxRoute = undefined;
__wxRouteBegin = undefined;
__wxAppCurrentFile__ = undefined;
define("@babel/runtime/helpers/Objectentries.js", function(require, module, exports, window, document, frames, self, location, navigator, localStorage, history, Caches, screen, alert, confirm, prompt, XMLHttpRequest, WebSocket, Reporter, webkit, WeixinJSCore) {
    Object.entries || (Object.entries = function(e) {
        for (var r = Object.keys(e), t = r.length, n = new Array(t); t--;) n[t] = [r[t], e[r[t]]];
        return n
    });
}, {
    isPage: false,
    isComponent: false,
    currentFile: '@babel/runtime/helpers/Objectentries.js'
});;
__wxRoute = undefined;
__wxRouteBegin = undefined;
__wxAppCurrentFile__ = undefined;
define("@babel/runtime/helpers/Objectvalues.js", function(require, module, exports, window, document, frames, self, location, navigator, localStorage, history, Caches, screen, alert, confirm, prompt, XMLHttpRequest, WebSocket, Reporter, webkit, WeixinJSCore) {
    Object.values || (Object.values = function(e) {
        if (e !== Object(e)) throw new TypeError("Object.values called on a non-object");
        var t, r = [];
        for (t in e) Object.prototype.hasOwnProperty.call(e, t) && r.push(e[t]);
        return r
    });
}, {
    isPage: false,
    isComponent: false,
    currentFile: '@babel/runtime/helpers/Objectvalues.js'
});;
__wxRoute = undefined;
__wxRouteBegin = undefined;
__wxAppCurrentFile__ = undefined;
define("@babel/runtime/helpers/arrayLikeToArray.js", function(require, module, exports, window, document, frames, self, location, navigator, localStorage, history, Caches, screen, alert, confirm, prompt, XMLHttpRequest, WebSocket, Reporter, webkit, WeixinJSCore) {
    function _arrayLikeToArray(r, a) {
        (null == a || a > r.length) && (a = r.length);
        for (var e = 0, n = new Array(a); e < a; e++) n[e] = r[e];
        return n
    }
    module.exports = _arrayLikeToArray;
}, {
    isPage: false,
    isComponent: false,
    currentFile: '@babel/runtime/helpers/arrayLikeToArray.js'
});;
__wxRoute = undefined;
__wxRouteBegin = undefined;
__wxAppCurrentFile__ = undefined;
define("@babel/runtime/helpers/arrayWithHoles.js", function(require, module, exports, window, document, frames, self, location, navigator, localStorage, history, Caches, screen, alert, confirm, prompt, XMLHttpRequest, WebSocket, Reporter, webkit, WeixinJSCore) {
    function _arrayWithHoles(r) {
        if (Array.isArray(r)) return r
    }
    module.exports = _arrayWithHoles;
}, {
    isPage: false,
    isComponent: false,
    currentFile: '@babel/runtime/helpers/arrayWithHoles.js'
});;
__wxRoute = undefined;
__wxRouteBegin = undefined;
__wxAppCurrentFile__ = undefined;
define("@babel/runtime/helpers/arrayWithoutHoles.js", function(require, module, exports, window, document, frames, self, location, navigator, localStorage, history, Caches, screen, alert, confirm, prompt, XMLHttpRequest, WebSocket, Reporter, webkit, WeixinJSCore) {
    var arrayLikeToArray = require("./arrayLikeToArray");

    function _arrayWithoutHoles(r) {
        if (Array.isArray(r)) return arrayLikeToArray(r)
    }
    module.exports = _arrayWithoutHoles;
}, {
    isPage: false,
    isComponent: false,
    currentFile: '@babel/runtime/helpers/arrayWithoutHoles.js'
});;
__wxRoute = undefined;
__wxRouteBegin = undefined;
__wxAppCurrentFile__ = undefined;
define("@babel/runtime/helpers/assertThisInitialized.js", function(require, module, exports, window, document, frames, self, location, navigator, localStorage, history, Caches, screen, alert, confirm, prompt, XMLHttpRequest, WebSocket, Reporter, webkit, WeixinJSCore) {
    function _assertThisInitialized(e) {
        if (void 0 === e) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
        return e
    }
    module.exports = _assertThisInitialized;
}, {
    isPage: false,
    isComponent: false,
    currentFile: '@babel/runtime/helpers/assertThisInitialized.js'
});;
__wxRoute = undefined;
__wxRouteBegin = undefined;
__wxAppCurrentFile__ = undefined;
define("@babel/runtime/helpers/asyncToGenerator.js", function(require, module, exports, window, document, frames, self, location, navigator, localStorage, history, Caches, screen, alert, confirm, prompt, XMLHttpRequest, WebSocket, Reporter, webkit, WeixinJSCore) {
    function asyncGeneratorStep(n, e, r, t, o, a, c) {
        try {
            var i = n[a](c),
                u = i.value
        } catch (n) {
            return void r(n)
        }
        i.done ? e(u) : Promise.resolve(u).then(t, o)
    }

    function _asyncToGenerator(n) {
        return function() {
            var e = this,
                r = arguments;
            return new Promise((function(t, o) {
                var a = n.apply(e, r);

                function c(n) {
                    asyncGeneratorStep(a, t, o, c, i, "next", n)
                }

                function i(n) {
                    asyncGeneratorStep(a, t, o, c, i, "throw", n)
                }
                c(void 0)
            }))
        }
    }
    module.exports = _asyncToGenerator;
}, {
    isPage: false,
    isComponent: false,
    currentFile: '@babel/runtime/helpers/asyncToGenerator.js'
});;
__wxRoute = undefined;
__wxRouteBegin = undefined;
__wxAppCurrentFile__ = undefined;
define("@babel/runtime/helpers/classCallCheck.js", function(require, module, exports, window, document, frames, self, location, navigator, localStorage, history, Caches, screen, alert, confirm, prompt, XMLHttpRequest, WebSocket, Reporter, webkit, WeixinJSCore) {
    function _classCallCheck(a, l) {
        if (!(a instanceof l)) throw new TypeError("Cannot call a class as a function")
    }
    module.exports = _classCallCheck;
}, {
    isPage: false,
    isComponent: false,
    currentFile: '@babel/runtime/helpers/classCallCheck.js'
});;
__wxRoute = undefined;
__wxRouteBegin = undefined;
__wxAppCurrentFile__ = undefined;
define("@babel/runtime/helpers/createClass.js", function(require, module, exports, window, document, frames, self, location, navigator, localStorage, history, Caches, screen, alert, confirm, prompt, XMLHttpRequest, WebSocket, Reporter, webkit, WeixinJSCore) {
    var toPropertyKey = require("./toPropertyKey");

    function _defineProperties(e, r) {
        for (var t = 0; t < r.length; t++) {
            var o = r[t];
            o.enumerable = o.enumerable || !1, o.configurable = !0, "value" in o && (o.writable = !0), Object.defineProperty(e, toPropertyKey(o.key), o)
        }
    }

    function _createClass(e, r, t) {
        return r && _defineProperties(e.prototype, r), t && _defineProperties(e, t), Object.defineProperty(e, "prototype", {
            writable: !1
        }), e
    }
    module.exports = _createClass;
}, {
    isPage: false,
    isComponent: false,
    currentFile: '@babel/runtime/helpers/createClass.js'
});;
__wxRoute = undefined;
__wxRouteBegin = undefined;
__wxAppCurrentFile__ = undefined;
define("@babel/runtime/helpers/createForOfIteratorHelper.js", function(require, module, exports, window, document, frames, self, location, navigator, localStorage, history, Caches, screen, alert, confirm, prompt, XMLHttpRequest, WebSocket, Reporter, webkit, WeixinJSCore) {
    var unsupportedIterableToArray = require("./unsupportedIterableToArray");

    function _createForOfIteratorHelper(r, e) {
        var t = "undefined" != typeof Symbol && r[Symbol.iterator] || r["@@iterator"];
        if (!t) {
            if (Array.isArray(r) || (t = unsupportedIterableToArray(r)) || e && r && "number" == typeof r.length) {
                t && (r = t);
                var n = 0,
                    o = function() {};
                return {
                    s: o,
                    n: function() {
                        return n >= r.length ? {
                            done: !0
                        } : {
                            done: !1,
                            value: r[n++]
                        }
                    },
                    e: function(r) {
                        throw r
                    },
                    f: o
                }
            }
            throw new TypeError("Invalid attempt to iterate non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
        }
        var a, u = !0,
            i = !1;
        return {
            s: function() {
                t = t.call(r)
            },
            n: function() {
                var r = t.next();
                return u = r.done, r
            },
            e: function(r) {
                i = !0, a = r
            },
            f: function() {
                try {
                    u || null == t.return || t.return()
                } finally {
                    if (i) throw a
                }
            }
        }
    }
    module.exports = _createForOfIteratorHelper;
}, {
    isPage: false,
    isComponent: false,
    currentFile: '@babel/runtime/helpers/createForOfIteratorHelper.js'
});;
__wxRoute = undefined;
__wxRouteBegin = undefined;
__wxAppCurrentFile__ = undefined;
define("@babel/runtime/helpers/defineProperty.js", function(require, module, exports, window, document, frames, self, location, navigator, localStorage, history, Caches, screen, alert, confirm, prompt, XMLHttpRequest, WebSocket, Reporter, webkit, WeixinJSCore) {
    var toPropertyKey = require("./toPropertyKey");

    function _defineProperty(e, r, t) {
        return (r = toPropertyKey(r)) in e ? Object.defineProperty(e, r, {
            value: t,
            enumerable: !0,
            configurable: !0,
            writable: !0
        }) : e[r] = t, e
    }
    module.exports = _defineProperty;
}, {
    isPage: false,
    isComponent: false,
    currentFile: '@babel/runtime/helpers/defineProperty.js'
});;
__wxRoute = undefined;
__wxRouteBegin = undefined;
__wxAppCurrentFile__ = undefined;
define("@babel/runtime/helpers/getPrototypeOf.js", function(require, module, exports, window, document, frames, self, location, navigator, localStorage, history, Caches, screen, alert, confirm, prompt, XMLHttpRequest, WebSocket, Reporter, webkit, WeixinJSCore) {
    function _getPrototypeOf(t) {
        return module.exports = _getPrototypeOf = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function(t) {
            return t.__proto__ || Object.getPrototypeOf(t)
        }, _getPrototypeOf(t)
    }
    module.exports = _getPrototypeOf;
}, {
    isPage: false,
    isComponent: false,
    currentFile: '@babel/runtime/helpers/getPrototypeOf.js'
});;
__wxRoute = undefined;
__wxRouteBegin = undefined;
__wxAppCurrentFile__ = undefined;
define("@babel/runtime/helpers/inherits.js", function(require, module, exports, window, document, frames, self, location, navigator, localStorage, history, Caches, screen, alert, confirm, prompt, XMLHttpRequest, WebSocket, Reporter, webkit, WeixinJSCore) {
    var setPrototypeOf = require("./setPrototypeOf");

    function _inherits(e, t) {
        if ("function" != typeof t && null !== t) throw new TypeError("Super expression must either be null or a function");
        e.prototype = Object.create(t && t.prototype, {
            constructor: {
                value: e,
                writable: !0,
                configurable: !0
            }
        }), Object.defineProperty(e, "prototype", {
            writable: !1
        }), t && setPrototypeOf(e, t)
    }
    module.exports = _inherits;
}, {
    isPage: false,
    isComponent: false,
    currentFile: '@babel/runtime/helpers/inherits.js'
});;
__wxRoute = undefined;
__wxRouteBegin = undefined;
__wxAppCurrentFile__ = undefined;
define("@babel/runtime/helpers/interopRequireDefault.js", function(require, module, exports, window, document, frames, self, location, navigator, localStorage, history, Caches, screen, alert, confirm, prompt, XMLHttpRequest, WebSocket, Reporter, webkit, WeixinJSCore) {
    module.exports = function(e) {
        return e && e.__esModule ? e : {
            default: e
        }
    }, module.exports.__esModule = !0, module.exports.default = module.exports;

}, {
    isPage: false,
    isComponent: false,
    currentFile: '@babel/runtime/helpers/interopRequireDefault.js'
});;
__wxRoute = undefined;
__wxRouteBegin = undefined;
__wxAppCurrentFile__ = undefined;
define("@babel/runtime/helpers/iterableToArray.js", function(require, module, exports, window, document, frames, self, location, navigator, localStorage, history, Caches, screen, alert, confirm, prompt, XMLHttpRequest, WebSocket, Reporter, webkit, WeixinJSCore) {
    function _iterableToArray(r) {
        if ("undefined" != typeof Symbol && null != r[Symbol.iterator] || null != r["@@iterator"]) return Array.from(r)
    }
    module.exports = _iterableToArray;
}, {
    isPage: false,
    isComponent: false,
    currentFile: '@babel/runtime/helpers/iterableToArray.js'
});;
__wxRoute = undefined;
__wxRouteBegin = undefined;
__wxAppCurrentFile__ = undefined;
define("@babel/runtime/helpers/iterableToArrayLimit.js", function(require, module, exports, window, document, frames, self, location, navigator, localStorage, history, Caches, screen, alert, confirm, prompt, XMLHttpRequest, WebSocket, Reporter, webkit, WeixinJSCore) {
    function _iterableToArrayLimit(r, e) {
        var l = null == r ? null : "undefined" != typeof Symbol && r[Symbol.iterator] || r["@@iterator"];
        if (null != l) {
            var t, n, i, a, u = [],
                o = !0,
                f = !1;
            try {
                if (i = (l = l.call(r)).next, 0 === e) {
                    if (Object(l) !== l) return;
                    o = !1
                } else
                    for (; !(o = (t = i.call(l)).done) && (u.push(t.value), u.length !== e); o = !0);
            } catch (r) {
                f = !0, n = r
            } finally {
                try {
                    if (!o && null != l.return && (a = l.return(), Object(a) !== a)) return
                } finally {
                    if (f) throw n
                }
            }
            return u
        }
    }
    module.exports = _iterableToArrayLimit;
}, {
    isPage: false,
    isComponent: false,
    currentFile: '@babel/runtime/helpers/iterableToArrayLimit.js'
});;
__wxRoute = undefined;
__wxRouteBegin = undefined;
__wxAppCurrentFile__ = undefined;
define("@babel/runtime/helpers/nonIterableRest.js", function(require, module, exports, window, document, frames, self, location, navigator, localStorage, history, Caches, screen, alert, confirm, prompt, XMLHttpRequest, WebSocket, Reporter, webkit, WeixinJSCore) {
    function _nonIterableRest() {
        throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
    }
    module.exports = _nonIterableRest;
}, {
    isPage: false,
    isComponent: false,
    currentFile: '@babel/runtime/helpers/nonIterableRest.js'
});;
__wxRoute = undefined;
__wxRouteBegin = undefined;
__wxAppCurrentFile__ = undefined;
define("@babel/runtime/helpers/nonIterableSpread.js", function(require, module, exports, window, document, frames, self, location, navigator, localStorage, history, Caches, screen, alert, confirm, prompt, XMLHttpRequest, WebSocket, Reporter, webkit, WeixinJSCore) {
    function _nonIterableSpread() {
        throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
    }
    module.exports = _nonIterableSpread;
}, {
    isPage: false,
    isComponent: false,
    currentFile: '@babel/runtime/helpers/nonIterableSpread.js'
});;
__wxRoute = undefined;
__wxRouteBegin = undefined;
__wxAppCurrentFile__ = undefined;
define("@babel/runtime/helpers/objectSpread2.js", function(require, module, exports, window, document, frames, self, location, navigator, localStorage, history, Caches, screen, alert, confirm, prompt, XMLHttpRequest, WebSocket, Reporter, webkit, WeixinJSCore) {
    var defineProperty = require("./defineProperty");

    function ownKeys(e, r) {
        var t = Object.keys(e);
        if (Object.getOwnPropertySymbols) {
            var o = Object.getOwnPropertySymbols(e);
            r && (o = o.filter((function(r) {
                return Object.getOwnPropertyDescriptor(e, r).enumerable
            }))), t.push.apply(t, o)
        }
        return t
    }

    function _objectSpread2(e) {
        for (var r = 1; r < arguments.length; r++) {
            var t = null != arguments[r] ? arguments[r] : {};
            r % 2 ? ownKeys(Object(t), !0).forEach((function(r) {
                defineProperty(e, r, t[r])
            })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(t)) : ownKeys(Object(t)).forEach((function(r) {
                Object.defineProperty(e, r, Object.getOwnPropertyDescriptor(t, r))
            }))
        }
        return e
    }
    module.exports = _objectSpread2;
}, {
    isPage: false,
    isComponent: false,
    currentFile: '@babel/runtime/helpers/objectSpread2.js'
});;
__wxRoute = undefined;
__wxRouteBegin = undefined;
__wxAppCurrentFile__ = undefined;
define("@babel/runtime/helpers/possibleConstructorReturn.js", function(require, module, exports, window, document, frames, self, location, navigator, localStorage, history, Caches, screen, alert, confirm, prompt, XMLHttpRequest, WebSocket, Reporter, webkit, WeixinJSCore) {
    var _typeof = require("./typeof"),
        assertThisInitialized = require("./assertThisInitialized");

    function _possibleConstructorReturn(e, r) {
        if (r && ("object" === _typeof(r) || "function" == typeof r)) return r;
        if (void 0 !== r) throw new TypeError("Derived constructors may only return object or undefined");
        return assertThisInitialized(e)
    }
    module.exports = _possibleConstructorReturn;
}, {
    isPage: false,
    isComponent: false,
    currentFile: '@babel/runtime/helpers/possibleConstructorReturn.js'
});;
__wxRoute = undefined;
__wxRouteBegin = undefined;
__wxAppCurrentFile__ = undefined;
define("@babel/runtime/helpers/regeneratorRuntime.js", function(require, module, exports, window, document, frames, self, location, navigator, localStorage, history, Caches, screen, alert, confirm, prompt, XMLHttpRequest, WebSocket, Reporter, webkit, WeixinJSCore) {
    var t = require("./typeof");

    function r() {
        module.exports = r = function() {
            return e
        }, module.exports.__esModule = !0, module.exports.default = module.exports;
        var e = {},
            n = Object.prototype,
            o = n.hasOwnProperty,
            i = Object.defineProperty || function(t, r, e) {
                t[r] = e.value
            },
            a = "function" == typeof Symbol ? Symbol : {},
            c = a.iterator || "@@iterator",
            u = a.asyncIterator || "@@asyncIterator",
            l = a.toStringTag || "@@toStringTag";

        function h(t, r, e) {
            return Object.defineProperty(t, r, {
                value: e,
                enumerable: !0,
                configurable: !0,
                writable: !0
            }), t[r]
        }
        try {
            h({}, "")
        } catch (t) {
            h = function(t, r, e) {
                return t[r] = e
            }
        }

        function f(t, r, e, n) {
            var o = r && r.prototype instanceof d ? r : d,
                a = Object.create(o.prototype),
                c = new k(n || []);
            return i(a, "_invoke", {
                value: E(t, e, c)
            }), a
        }

        function s(t, r, e) {
            try {
                return {
                    type: "normal",
                    arg: t.call(r, e)
                }
            } catch (t) {
                return {
                    type: "throw",
                    arg: t
                }
            }
        }
        e.wrap = f;
        var p = {};

        function d() {}

        function v() {}

        function y() {}
        var g = {};
        h(g, c, (function() {
            return this
        }));
        var m = Object.getPrototypeOf,
            w = m && m(m(G([])));
        w && w !== n && o.call(w, c) && (g = w);
        var x = y.prototype = d.prototype = Object.create(g);

        function L(t) {
            ["next", "throw", "return"].forEach((function(r) {
                h(t, r, (function(t) {
                    return this._invoke(r, t)
                }))
            }))
        }

        function b(r, e) {
            function n(i, a, c, u) {
                var l = s(r[i], r, a);
                if ("throw" !== l.type) {
                    var h = l.arg,
                        f = h.value;
                    return f && "object" == t(f) && o.call(f, "__await") ? e.resolve(f.__await).then((function(t) {
                        n("next", t, c, u)
                    }), (function(t) {
                        n("throw", t, c, u)
                    })) : e.resolve(f).then((function(t) {
                        h.value = t, c(h)
                    }), (function(t) {
                        return n("throw", t, c, u)
                    }))
                }
                u(l.arg)
            }
            var a;
            i(this, "_invoke", {
                value: function(t, r) {
                    function o() {
                        return new e((function(e, o) {
                            n(t, r, e, o)
                        }))
                    }
                    return a = a ? a.then(o, o) : o()
                }
            })
        }

        function E(t, r, e) {
            var n = "suspendedStart";
            return function(o, i) {
                if ("executing" === n) throw new Error("Generator is already running");
                if ("completed" === n) {
                    if ("throw" === o) throw i;
                    return N()
                }
                for (e.method = o, e.arg = i;;) {
                    var a = e.delegate;
                    if (a) {
                        var c = _(a, e);
                        if (c) {
                            if (c === p) continue;
                            return c
                        }
                    }
                    if ("next" === e.method) e.sent = e._sent = e.arg;
                    else if ("throw" === e.method) {
                        if ("suspendedStart" === n) throw n = "completed", e.arg;
                        e.dispatchException(e.arg)
                    } else "return" === e.method && e.abrupt("return", e.arg);
                    n = "executing";
                    var u = s(t, r, e);
                    if ("normal" === u.type) {
                        if (n = e.done ? "completed" : "suspendedYield", u.arg === p) continue;
                        return {
                            value: u.arg,
                            done: e.done
                        }
                    }
                    "throw" === u.type && (n = "completed", e.method = "throw", e.arg = u.arg)
                }
            }
        }

        function _(t, r) {
            var e = r.method,
                n = t.iterator[e];
            if (void 0 === n) return r.delegate = null, "throw" === e && t.iterator.return && (r.method = "return", r.arg = void 0, _(t, r), "throw" === r.method) || "return" !== e && (r.method = "throw", r.arg = new TypeError("The iterator does not provide a '" + e + "' method")), p;
            var o = s(n, t.iterator, r.arg);
            if ("throw" === o.type) return r.method = "throw", r.arg = o.arg, r.delegate = null, p;
            var i = o.arg;
            return i ? i.done ? (r[t.resultName] = i.value, r.next = t.nextLoc, "return" !== r.method && (r.method = "next", r.arg = void 0), r.delegate = null, p) : i : (r.method = "throw", r.arg = new TypeError("iterator result is not an object"), r.delegate = null, p)
        }

        function O(t) {
            var r = {
                tryLoc: t[0]
            };
            1 in t && (r.catchLoc = t[1]), 2 in t && (r.finallyLoc = t[2], r.afterLoc = t[3]), this.tryEntries.push(r)
        }

        function j(t) {
            var r = t.completion || {};
            r.type = "normal", delete r.arg, t.completion = r
        }

        function k(t) {
            this.tryEntries = [{
                tryLoc: "root"
            }], t.forEach(O, this), this.reset(!0)
        }

        function G(t) {
            if (t) {
                var r = t[c];
                if (r) return r.call(t);
                if ("function" == typeof t.next) return t;
                if (!isNaN(t.length)) {
                    var e = -1,
                        n = function r() {
                            for (; ++e < t.length;)
                                if (o.call(t, e)) return r.value = t[e], r.done = !1, r;
                            return r.value = void 0, r.done = !0, r
                        };
                    return n.next = n
                }
            }
            return {
                next: N
            }
        }

        function N() {
            return {
                value: void 0,
                done: !0
            }
        }
        return v.prototype = y, i(x, "constructor", {
            value: y,
            configurable: !0
        }), i(y, "constructor", {
            value: v,
            configurable: !0
        }), v.displayName = h(y, l, "GeneratorFunction"), e.isGeneratorFunction = function(t) {
            var r = "function" == typeof t && t.constructor;
            return !!r && (r === v || "GeneratorFunction" === (r.displayName || r.name))
        }, e.mark = function(t) {
            return Object.setPrototypeOf ? Object.setPrototypeOf(t, y) : (t.__proto__ = y, h(t, l, "GeneratorFunction")), t.prototype = Object.create(x), t
        }, e.awrap = function(t) {
            return {
                __await: t
            }
        }, L(b.prototype), h(b.prototype, u, (function() {
            return this
        })), e.AsyncIterator = b, e.async = function(t, r, n, o, i) {
            void 0 === i && (i = Promise);
            var a = new b(f(t, r, n, o), i);
            return e.isGeneratorFunction(r) ? a : a.next().then((function(t) {
                return t.done ? t.value : a.next()
            }))
        }, L(x), h(x, l, "Generator"), h(x, c, (function() {
            return this
        })), h(x, "toString", (function() {
            return "[object Generator]"
        })), e.keys = function(t) {
            var r = Object(t),
                e = [];
            for (var n in r) e.push(n);
            return e.reverse(),
                function t() {
                    for (; e.length;) {
                        var n = e.pop();
                        if (n in r) return t.value = n, t.done = !1, t
                    }
                    return t.done = !0, t
                }
        }, e.values = G, k.prototype = {
            constructor: k,
            reset: function(t) {
                if (this.prev = 0, this.next = 0, this.sent = this._sent = void 0, this.done = !1, this.delegate = null, this.method = "next", this.arg = void 0, this.tryEntries.forEach(j), !t)
                    for (var r in this) "t" === r.charAt(0) && o.call(this, r) && !isNaN(+r.slice(1)) && (this[r] = void 0)
            },
            stop: function() {
                this.done = !0;
                var t = this.tryEntries[0].completion;
                if ("throw" === t.type) throw t.arg;
                return this.rval
            },
            dispatchException: function(t) {
                if (this.done) throw t;
                var r = this;

                function e(e, n) {
                    return a.type = "throw", a.arg = t, r.next = e, n && (r.method = "next", r.arg = void 0), !!n
                }
                for (var n = this.tryEntries.length - 1; n >= 0; --n) {
                    var i = this.tryEntries[n],
                        a = i.completion;
                    if ("root" === i.tryLoc) return e("end");
                    if (i.tryLoc <= this.prev) {
                        var c = o.call(i, "catchLoc"),
                            u = o.call(i, "finallyLoc");
                        if (c && u) {
                            if (this.prev < i.catchLoc) return e(i.catchLoc, !0);
                            if (this.prev < i.finallyLoc) return e(i.finallyLoc)
                        } else if (c) {
                            if (this.prev < i.catchLoc) return e(i.catchLoc, !0)
                        } else {
                            if (!u) throw new Error("try statement without catch or finally");
                            if (this.prev < i.finallyLoc) return e(i.finallyLoc)
                        }
                    }
                }
            },
            abrupt: function(t, r) {
                for (var e = this.tryEntries.length - 1; e >= 0; --e) {
                    var n = this.tryEntries[e];
                    if (n.tryLoc <= this.prev && o.call(n, "finallyLoc") && this.prev < n.finallyLoc) {
                        var i = n;
                        break
                    }
                }
                i && ("break" === t || "continue" === t) && i.tryLoc <= r && r <= i.finallyLoc && (i = null);
                var a = i ? i.completion : {};
                return a.type = t, a.arg = r, i ? (this.method = "next", this.next = i.finallyLoc, p) : this.complete(a)
            },
            complete: function(t, r) {
                if ("throw" === t.type) throw t.arg;
                return "break" === t.type || "continue" === t.type ? this.next = t.arg : "return" === t.type ? (this.rval = this.arg = t.arg, this.method = "return", this.next = "end") : "normal" === t.type && r && (this.next = r), p
            },
            finish: function(t) {
                for (var r = this.tryEntries.length - 1; r >= 0; --r) {
                    var e = this.tryEntries[r];
                    if (e.finallyLoc === t) return this.complete(e.completion, e.afterLoc), j(e), p
                }
            },
            catch: function(t) {
                for (var r = this.tryEntries.length - 1; r >= 0; --r) {
                    var e = this.tryEntries[r];
                    if (e.tryLoc === t) {
                        var n = e.completion;
                        if ("throw" === n.type) {
                            var o = n.arg;
                            j(e)
                        }
                        return o
                    }
                }
                throw new Error("illegal catch attempt")
            },
            delegateYield: function(t, r, e) {
                return this.delegate = {
                    iterator: G(t),
                    resultName: r,
                    nextLoc: e
                }, "next" === this.method && (this.arg = void 0), p
            }
        }, e
    }
    module.exports = r, module.exports.__esModule = !0, module.exports.default = module.exports;

}, {
    isPage: false,
    isComponent: false,
    currentFile: '@babel/runtime/helpers/regeneratorRuntime.js'
});;
__wxRoute = undefined;
__wxRouteBegin = undefined;
__wxAppCurrentFile__ = undefined;
define("@babel/runtime/helpers/setPrototypeOf.js", function(require, module, exports, window, document, frames, self, location, navigator, localStorage, history, Caches, screen, alert, confirm, prompt, XMLHttpRequest, WebSocket, Reporter, webkit, WeixinJSCore) {
    function _setPrototypeOf(t, e) {
        return module.exports = _setPrototypeOf = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function(t, e) {
            return t.__proto__ = e, t
        }, _setPrototypeOf(t, e)
    }
    module.exports = _setPrototypeOf;
}, {
    isPage: false,
    isComponent: false,
    currentFile: '@babel/runtime/helpers/setPrototypeOf.js'
});;
__wxRoute = undefined;
__wxRouteBegin = undefined;
__wxAppCurrentFile__ = undefined;
define("@babel/runtime/helpers/slicedToArray.js", function(require, module, exports, window, document, frames, self, location, navigator, localStorage, history, Caches, screen, alert, confirm, prompt, XMLHttpRequest, WebSocket, Reporter, webkit, WeixinJSCore) {
    var arrayWithHoles = require("./arrayWithHoles"),
        iterableToArrayLimit = require("./iterableToArrayLimit"),
        unsupportedIterableToArray = require("./unsupportedIterableToArray"),
        nonIterableRest = require("./nonIterableRest");

    function _slicedToArray(r, e) {
        return arrayWithHoles(r) || iterableToArrayLimit(r, e) || unsupportedIterableToArray(r, e) || nonIterableRest()
    }
    module.exports = _slicedToArray;
}, {
    isPage: false,
    isComponent: false,
    currentFile: '@babel/runtime/helpers/slicedToArray.js'
});;
__wxRoute = undefined;
__wxRouteBegin = undefined;
__wxAppCurrentFile__ = undefined;
define("@babel/runtime/helpers/toConsumableArray.js", function(require, module, exports, window, document, frames, self, location, navigator, localStorage, history, Caches, screen, alert, confirm, prompt, XMLHttpRequest, WebSocket, Reporter, webkit, WeixinJSCore) {
    var arrayWithoutHoles = require("./arrayWithoutHoles"),
        iterableToArray = require("./iterableToArray"),
        unsupportedIterableToArray = require("./unsupportedIterableToArray"),
        nonIterableSpread = require("./nonIterableSpread");

    function _toConsumableArray(r) {
        return arrayWithoutHoles(r) || iterableToArray(r) || unsupportedIterableToArray(r) || nonIterableSpread()
    }
    module.exports = _toConsumableArray;
}, {
    isPage: false,
    isComponent: false,
    currentFile: '@babel/runtime/helpers/toConsumableArray.js'
});;
__wxRoute = undefined;
__wxRouteBegin = undefined;
__wxAppCurrentFile__ = undefined;
define("@babel/runtime/helpers/toPrimitive.js", function(require, module, exports, window, document, frames, self, location, navigator, localStorage, history, Caches, screen, alert, confirm, prompt, XMLHttpRequest, WebSocket, Reporter, webkit, WeixinJSCore) {
    var _typeof = require("./typeof");

    function _toPrimitive(r, t) {
        if ("object" !== _typeof(r) || null === r) return r;
        var e = r[Symbol.toPrimitive];
        if (void 0 !== e) {
            var i = e.call(r, t || "default");
            if ("object" !== _typeof(i)) return i;
            throw new TypeError("@@toPrimitive must return a primitive value.")
        }
        return ("string" === t ? String : Number)(r)
    }
    module.exports = _toPrimitive;
}, {
    isPage: false,
    isComponent: false,
    currentFile: '@babel/runtime/helpers/toPrimitive.js'
});;
__wxRoute = undefined;
__wxRouteBegin = undefined;
__wxAppCurrentFile__ = undefined;
define("@babel/runtime/helpers/toPropertyKey.js", function(require, module, exports, window, document, frames, self, location, navigator, localStorage, history, Caches, screen, alert, confirm, prompt, XMLHttpRequest, WebSocket, Reporter, webkit, WeixinJSCore) {
    var _typeof = require("./typeof"),
        toPrimitive = require("./toPrimitive");

    function _toPropertyKey(r) {
        var t = toPrimitive(r, "string");
        return "symbol" === _typeof(t) ? t : String(t)
    }
    module.exports = _toPropertyKey;
}, {
    isPage: false,
    isComponent: false,
    currentFile: '@babel/runtime/helpers/toPropertyKey.js'
});;
__wxRoute = undefined;
__wxRouteBegin = undefined;
__wxAppCurrentFile__ = undefined;
define("@babel/runtime/helpers/typeof.js", function(require, module, exports, window, document, frames, self, location, navigator, localStorage, history, Caches, screen, alert, confirm, prompt, XMLHttpRequest, WebSocket, Reporter, webkit, WeixinJSCore) {
    function _typeof(o) {
        return module.exports = _typeof = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(o) {
            return typeof o
        } : function(o) {
            return o && "function" == typeof Symbol && o.constructor === Symbol && o !== Symbol.prototype ? "symbol" : typeof o
        }, _typeof(o)
    }
    module.exports = _typeof;
}, {
    isPage: false,
    isComponent: false,
    currentFile: '@babel/runtime/helpers/typeof.js'
});;
__wxRoute = undefined;
__wxRouteBegin = undefined;
__wxAppCurrentFile__ = undefined;
define("@babel/runtime/helpers/unsupportedIterableToArray.js", function(require, module, exports, window, document, frames, self, location, navigator, localStorage, history, Caches, screen, alert, confirm, prompt, XMLHttpRequest, WebSocket, Reporter, webkit, WeixinJSCore) {
    var arrayLikeToArray = require("./arrayLikeToArray");

    function _unsupportedIterableToArray(r, e) {
        if (r) {
            if ("string" == typeof r) return arrayLikeToArray(r, e);
            var t = Object.prototype.toString.call(r).slice(8, -1);
            return "Object" === t && r.constructor && (t = r.constructor.name), "Map" === t || "Set" === t ? Array.from(r) : "Arguments" === t || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(t) ? arrayLikeToArray(r, e) : void 0
        }
    }
    module.exports = _unsupportedIterableToArray;
}, {
    isPage: false,
    isComponent: false,
    currentFile: '@babel/runtime/helpers/unsupportedIterableToArray.js'
});;
__wxRoute = undefined;
__wxRouteBegin = undefined;
__wxAppCurrentFile__ = undefined;
define("AEFE2B3625E27CECC8984331BA662453.js", function(require, module, exports, window, document, frames, self, location, navigator, localStorage, history, Caches, screen, alert, confirm, prompt, XMLHttpRequest, WebSocket, Reporter, webkit, WeixinJSCore) {
    "use strict";
    Object.defineProperty(exports, "__esModule", {
        value: !0
    }), exports.WORKSHOP_API_BASE = void 0, exports.cacheWorkshopPost = R, exports.consumeWorkshopRefreshToken = W, exports.default = void 0, exports.fetchWorkshopPost = F, exports.fetchWorkshopPosts = C, exports.getCachedWorkshopPost = E, exports.markWorkshopRefreshNeeded = I, exports.publishWorkshopSlot = P, exports.resolveWorkshopPieceNames = k, exports.toggleWorkshopReaction = q;
    var e = require("@babel/runtime/helpers/regeneratorRuntime.js"),
        r = require("@babel/runtime/helpers/asyncToGenerator.js"),
        t = require("@babel/runtime/helpers/toConsumableArray.js"),
        n = require("@babel/runtime/helpers/slicedToArray.js");
    require("@babel/runtime/helpers/Objectentries.js");
    var a = require("@babel/runtime/helpers/typeof.js"),
        o = require("@babel/runtime/helpers/objectSpread2.js"),
        i = require("1ABFE6E425E27CEC7CD98EE3F1752453.js"),
        u = require("68EE835125E27CEC0E88EB5631452453.js"),
        c = require("5EEDC96725E27CEC388BA16046C52453.js"),
        s = exports.WORKSHOP_API_BASE = "https://auth.pktgf.top",
        l = "pkt_workshop_detail_v1",
        p = "pkt_workshop_refresh_v1",
        m = {
            face: "表情",
            hair: "发型",
            hats: "帽子",
            clot: "上衣",
            coat: "外套",
            pant: "下装",
            cset: "套装",
            glas: "眼镜",
            mask: "面饰",
            wing: "翅膀",
            item: "手持",
            bear: "手持"
        },
        f = {
            bat: "浴室",
            bed: "床",
            blo: "积木",
            cab: "柜子",
            cha: "椅子",
            dec: "装饰",
            door: "门",
            ele: "家电",
            kit: "厨房",
            lig: "灯具",
            lux: "奢侈品",
            pla: "植物",
            rug: "地毯",
            she: "架子",
            tab: "桌子",
            tel: "电话",
            tile: "地板",
            toy: "玩具",
            wal: "墙饰",
            wall: "墙纸",
            win: "窗户"
        },
        h = Object.keys(f).sort((function(e, r) {
            return r.length - e.length
        }));

    function d(e) {
        var r = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
            t = "".concat(s).concat(e),
            n = o({
                "content-type": "application/json"
            }, r.header || {});
        return new Promise((function(e, a) {
            wx.request({
                url: t,
                method: r.method || "GET",
                data: r.data,
                header: n,
                timeout: 15e3,
                success: function(r) {
                    var n = r.data || {};
                    if (r.statusCode >= 200 && r.statusCode < 300) e(n);
                    else {
                        var o = new Error(n.message || "工坊请求失败");
                        o.code = n.error || "workshop_request_failed", o.statusCode = r.statusCode, o.requestUrl = t, a(o)
                    }
                },
                fail: function(e) {
                    var r = new Error(e.errMsg || "无法连接工坊服务");
                    r.code = "network_error", r.requestUrl = t, a(r)
                }
            })
        }))
    }

    function g(e) {
        var r = new Date(e).getTime();
        if (!Number.isFinite(r)) return "";
        var t = Math.max(0, Date.now() - r),
            n = 6e4,
            a = 36e5,
            o = 24 * a;
        if (t < n) return "刚刚";
        if (t < a) return "".concat(Math.floor(t / n), " 分钟前");
        if (t < o) return "".concat(Math.floor(t / a), " 小时前");
        if (t < 7 * o) return "".concat(Math.floor(t / o), " 天前");
        var i = new Date(r);
        return "".concat(i.getFullYear(), ".").concat(String(i.getMonth() + 1).padStart(2, "0"), ".").concat(String(i.getDate()).padStart(2, "0"))
    }

    function b(e) {
        return /[\u3400-\u9fff]/.test(String(e || ""))
    }

    function y(e, r) {
        var t = String(e || "").trim().toLowerCase();
        if (f[t]) return t;
        var n = String(r || "").trim().replace(/^.*[\\/]/, "").replace(/\.png$/i, "").toLowerCase();
        return h.find((function(e) {
            return n.startsWith(e)
        })) || t
    }

    function v(e, r) {
        var t = String((arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "") || "").replace(/\s*×\s*\d+\s*$/, "").trim(),
            n = f[e] || t || "家具";
        return r > 1 ? "".concat(n, " ×").concat(r) : n
    }

    function w(e) {
        var r = (e && Array.isArray(e.placedFurniture) ? e.placedFurniture : []).map((function(e, r) {
            var t = String(e && e.filename || "").trim(),
                n = function(e) {
                    var r = function(e) {
                            if (null == e || "" === e) return null;
                            var r = Number(e);
                            return Number.isFinite(r) ? r : null
                        },
                        t = r(e && e.wallX),
                        n = r(e && e.wallY);
                    if (Number.isFinite(t) && Number.isFinite(n)) return {
                        x: t,
                        y: n
                    };
                    var a = r(e && e.freeX),
                        o = r(e && e.freeY);
                    if (Number.isFinite(a) && Number.isFinite(o)) return {
                        x: a + 20,
                        y: o
                    };
                    var i = r(e && e.gridX),
                        u = r(e && e.gridY);
                    return Number.isFinite(i) && Number.isFinite(u) ? {
                        x: 10 * (i - u) + 20,
                        y: 5 * (i + u)
                    } : null
                }(e);
            if (!t || !n) return null;
            var a = y(e && e.category, t);
            return {
                key: "".concat(a, ":").concat(t, ":").concat(r),
                pieceKey: "".concat(a, ":").concat(t),
                filename: t,
                x: n.x,
                y: n.y
            }
        })).filter(Boolean);
        if (!r.length) return [];
        var n = r.map((function(e) {
                return e.x
            })),
            a = r.map((function(e) {
                return e.y
            })),
            o = Math.min.apply(Math, t(n)),
            i = Math.max.apply(Math, t(n)),
            u = Math.min.apply(Math, t(a)),
            c = Math.max.apply(Math, t(a)),
            s = Math.max(100, i - o),
            l = Math.max(100, c - u),
            p = (u + c) / 2,
            m = (o + i) / 2 - s / 2 - Math.max(24, .06 * s),
            f = p - l / 2 - Math.max(24, .06 * l),
            h = s + Math.max(48, .12 * s),
            d = l + Math.max(48, .12 * l);
        return r.map((function(e) {
            var r = Math.max(3, Math.min(97, (e.x - m) / h * 100)),
                t = Math.max(3, Math.min(97, (e.y - f) / d * 100));
            return {
                key: e.key,
                pieceKey: e.pieceKey,
                filename: e.filename,
                style: "left:".concat(r.toFixed(2), "%;top:").concat(t.toFixed(2), "%;")
            }
        }))
    }

    function k(e) {
        return x.apply(this, arguments)
    }

    function x() {
        return x = r(e().mark((function t(n) {
            var a;
            return e().wrap((function(t) {
                for (;;) switch (t.prev = t.next) {
                    case 0:
                        if (n) {
                            t.next = 1;
                            break
                        }
                        return t.abrupt("return", n);
                    case 1:
                        if ("build" !== n.workType) {
                            t.next = 2;
                            break
                        }
                        return t.abrupt("return", S(n));
                    case 2:
                        if ("outfit" === n.workType && Array.isArray(n.pieces) && n.pieces.length) {
                            t.next = 3;
                            break
                        }
                        return t.abrupt("return", n);
                    case 3:
                        return t.next = 4, Promise.all(n.pieces.map(function() {
                            var t = r(e().mark((function r(t) {
                                var a, u, c, s, l, p;
                                return e().wrap((function(e) {
                                    for (;;) switch (e.prev = e.next) {
                                        case 0:
                                            if (!b(t.name)) {
                                                e.next = 1;
                                                break
                                            }
                                            return e.abrupt("return", t);
                                        case 1:
                                            return f = t.category, a = "item" === f ? "bear" : f, r = t.filename, m = n.gender, u = String(r).startsWith("u_") ? "all" : String(r).startsWith("m_") ? "boy" : String(r).startsWith("f_") ? "girl" : "boy" === m ? "boy" : "girl", e.prev = 2, e.next = 3, i.dataManager.fetchRawItems(a, u);
                                        case 3:
                                            return c = e.sent, s = c.find((function(e) {
                                                return e.fileName === t.filename
                                            })), l = String(s && s.name || "").trim(), e.abrupt("return", l ? o(o({}, t), {}, {
                                                name: l
                                            }) : t);
                                        case 4:
                                            return e.prev = 4, p = e.catch(2), console.warn("[workshop] piece name lookup failed", t.filename, p), e.abrupt("return", t);
                                        case 5:
                                        case "end":
                                            return e.stop()
                                    }
                                    var r, m, f
                                }), r, null, [
                                    [2, 4]
                                ])
                            })));
                            return function(e) {
                                return t.apply(this, arguments)
                            }
                        }()));
                    case 4:
                        return a = t.sent, t.abrupt("return", o(o({}, n), {}, {
                            pieces: a
                        }));
                    case 5:
                    case "end":
                        return t.stop()
                }
            }), t)
        }))), x.apply(this, arguments)
    }

    function S(e) {
        return M.apply(this, arguments)
    }

    function M() {
        return (M = r(e().mark((function r(t) {
            var n, a, i, u, s;
            return e().wrap((function(e) {
                for (;;) switch (e.prev = e.next) {
                    case 0:
                        return n = (Array.isArray(t.pieces) ? t.pieces : []).map((function(e) {
                            var r = y(e.category, e.filename),
                                t = Math.max(1, Number(e.count) || 1);
                            return o(o({}, e), {}, {
                                category: r,
                                label: v(r, t, e.label)
                            })
                        })), a = (Array.isArray(t.buildInfo) ? t.buildInfo : []).map((function(e) {
                            return o(o({}, e), {}, {
                                category: e.filename ? y(e.category, e.filename) : e.category
                            })
                        })), i = new Map, e.prev = 1, e.next = 2, (0, c.fetchOfficialFurnitureNameCatalog)();
                    case 2:
                        i = e.sent, e.next = 4;
                        break;
                    case 3:
                        e.prev = 3, s = e.catch(1), console.warn("[workshop] official build name lookup failed", s);
                    case 4:
                        return u = function(e, r, t) {
                            var n = String(r || "").trim().replace(/^.*[\\/]/, "").replace(/\.png$/i, "").toLowerCase(),
                                a = String(i.get(n) || "").trim();
                            if (b(a)) return a;
                            var o = String(t || "").trim();
                            if (b(o)) return o;
                            var u = f[e] || "建筑";
                            return n ? "".concat(u, "素材（").concat(n, "）") : "".concat(u, "素材")
                        }, e.abrupt("return", o(o({}, t), {}, {
                            pieces: n.map((function(e) {
                                return o(o({}, e), {}, {
                                    name: u(e.category, e.filename, e.name)
                                })
                            })),
                            buildInfo: a.map((function(e) {
                                return e.category && e.filename ? o(o({}, e), {}, {
                                    value: u(e.category, e.filename, e.value)
                                }) : e
                            }))
                        }));
                    case 5:
                    case "end":
                        return e.stop()
                }
            }), r, null, [
                [1, 3]
            ])
        })))).apply(this, arguments)
    }

    function A(e, r) {
        var t = Number(e && e.roomTypeId) || 0,
            n = String(e && e.wallFilename || ""),
            a = String(e && e.floorFilename || ""),
            o = String(e && e.doorFilename || "");
        return [{
            label: "房型",
            value: t ? "房型 ".concat(t) : "未记录"
        }, {
            label: "墙纸",
            value: n || "未设置",
            category: "wall",
            filename: n
        }, {
            label: "地板",
            value: a || "未设置",
            category: "tile",
            filename: a
        }, {
            label: "门",
            value: o || "未设置",
            category: "door",
            filename: o
        }, {
            label: "家具",
            value: "".concat(r, " 件")
        }]
    }

    function T(e) {
        if (!e || !e.workPayloadJson) return null;
        var r = e.workPayloadJson,
            t = String(e.author && (e.author.displayName || e.author.username) || "工坊用户"),
            i = {
                id: String(e.id || ""),
                slug: String(e.slug || ""),
                body: String(e.body || e.excerpt || ""),
                excerpt: String(e.excerpt || e.body || ""),
                authorName: t,
                authorInitial: t.slice(0, 1).toUpperCase(),
                likeCount: Number(e.likeCount) || 0,
                favoriteCount: Number(e.favoriteCount) || 0,
                liked: !0 === e.liked,
                favorited: !0 === e.favorited,
                publishedText: g(e.publishedAt)
            };
        if ("build" === e.category && "build" === r.type) {
            var u = r.snapshot && "object" === a(r.snapshot) ? r.snapshot : {},
                c = String(r.previewImage || ""),
                s = Array.isArray(u.placedFurniture) ? u.placedFurniture : [],
                l = function(e) {
                    var r = e && Array.isArray(e.placedFurniture) ? e.placedFurniture : [],
                        t = new Map;
                    return r.forEach((function(e) {
                        var r = String(e && e.filename || "").trim();
                        if (r) {
                            var n = y(e && e.category, r),
                                a = "".concat(n, ":").concat(r),
                                o = t.get(a);
                            o ? o.count += 1 : t.set(a, {
                                key: a,
                                category: n,
                                label: v(n, 1),
                                name: r,
                                filename: r,
                                count: 1
                            })
                        }
                    })), Array.from(t.values()).map((function(e) {
                        return o(o({}, e), {}, {
                            label: v(e.category, e.count, e.label)
                        })
                    }))
                }(u),
                p = Number(r.summary && r.summary.itemCount) || s.length,
                f = Number(r.summary && r.summary.roomTypeId) || Number(u.roomTypeId) || 0;
            return c ? o(o({}, i), {}, {
                workType: "build",
                isBuild: !0,
                title: String(e.title || r.sourceName || "未命名建筑"),
                previewImage: c,
                itemCount: p,
                itemCountLabel: "".concat(p, " 件家具"),
                detailCountText: "".concat(p, " 件家具"),
                workTypeText: "建筑",
                metaText: f ? "房型 ".concat(f) : "建筑作品",
                sectionTitle: "建筑素材",
                sectionCountText: "".concat(l.length, " 类"),
                roomTypeId: f,
                buildInfo: A(u, p),
                pieces: l,
                highlightMarkers: w(u)
            }) : null
        }
        if ("outfit" !== e.category || "outfit" !== r.type) return null;
        var h = r.slot && "object" === a(r.slot) ? r.slot : {},
            d = String(r.previewImage || h.previewImage || ""),
            b = function(e) {
                var r = e && e.wornItems && "object" === a(e.wornItems) ? e.wornItems : {},
                    t = e && e.wornItemMeta && "object" === a(e.wornItemMeta) ? e.wornItemMeta : {};
                return Object.entries(r).filter((function(e) {
                    var r = n(e, 2)[1];
                    return "string" == typeof r && r
                })).map((function(e) {
                    var r = n(e, 2),
                        o = r[0],
                        i = r[1],
                        u = t[o] && "object" === a(t[o]) ? t[o] : {},
                        c = String(u.name || "").trim();
                    return {
                        key: o,
                        category: o,
                        label: m[o] || o,
                        name: c && c !== i ? c : i,
                        filename: i
                    }
                }))
            }(h),
            k = "boy" === h.gender || "boy" === h.selectedGender ? "boy" : "girl",
            x = Number(r.summary && r.summary.itemCount) || b.length;
        return d ? o(o({}, i), {}, {
            workType: "outfit",
            isBuild: !1,
            title: String(e.title || r.sourceName || h.name || "未命名搭配"),
            previewImage: d,
            itemCount: x,
            itemCountLabel: "".concat(x, " 件"),
            detailCountText: "".concat(x, " 件搭配物品"),
            workTypeText: "搭配",
            metaText: "boy" === k ? "男生搭配" : "女生搭配",
            sectionTitle: "搭配内容",
            sectionCountText: "".concat(b.length, " 个部位"),
            gender: k,
            genderText: "boy" === k ? "男生搭配" : "女生搭配",
            buildInfo: [],
            pieces: b
        }) : null
    }

    function C() {
        return N.apply(this, arguments)
    }

    function N() {
        return N = r(e().mark((function r() {
            var t, n, a, o, i, c, s, l, p, m = arguments;
            return e().wrap((function(e) {
                for (;;) switch (e.prev = e.next) {
                    case 0:
                        return t = m.length > 0 && void 0 !== m[0] ? m[0] : {}, n = Math.max(1, Number(t.page) || 1), a = "hot" === t.sort ? "hot" : "latest", o = "outfit" === t.workType || "build" === t.workType ? t.workType : "all", i = String(t.refresh || "").trim(), c = i ? "&refresh=".concat(encodeURIComponent(i)) : "", s = (0, u.getMiniProgramAccountToken)(), e.next = 1, d("/api/miniapp/workshop?page=".concat(n, "&sort=").concat(a, "&type=").concat(o).concat(c), {
                            header: s ? {
                                Authorization: "Bearer ".concat(s)
                            } : {}
                        });
                    case 1:
                        return l = e.sent, p = Array.isArray(l.items) ? l.items.map(T).filter(Boolean) : [], e.abrupt("return", {
                            items: p,
                            page: Number(l.page) || n,
                            total: Number(l.total) || 0,
                            totalPages: Math.max(1, Number(l.totalPages) || 1)
                        });
                    case 2:
                    case "end":
                        return e.stop()
                }
            }), r)
        }))), N.apply(this, arguments)
    }

    function P(e, r) {
        return _.apply(this, arguments)
    }

    function _() {
        return (_ = r(e().mark((function r(t, n) {
            var a, o, i, c, s, l;
            return e().wrap((function(e) {
                for (;;) switch (e.prev = e.next) {
                    case 0:
                        if (a = String(n || "").trim()) {
                            e.next = 1;
                            break
                        }
                        throw (o = new Error("请输入搭配标题")).code = "invalid_title", o;
                    case 1:
                        return e.next = 2, (0, u.ensureMiniProgramAccount)();
                    case 2:
                        if ((i = e.sent) && i.isOAuthBound) {
                            e.next = 3;
                            break
                        }
                        throw (c = new Error("上传到工坊前请先绑定统一账户")).code = "account_not_bound", c;
                    case 3:
                        return s = function() {
                            var e = (0, u.getMiniProgramAccountToken)();
                            if (!e) {
                                var r = new Error("小程序登录状态已失效");
                                throw r.code = "invalid_session", r
                            }
                            return d("/api/miniapp/workshop", {
                                method: "POST",
                                data: {
                                    title: a.slice(0, 80),
                                    slot: t
                                },
                                header: {
                                    Authorization: "Bearer ".concat(e)
                                }
                            })
                        }, e.prev = 4, e.next = 5, s();
                    case 5:
                        return e.abrupt("return", e.sent);
                    case 6:
                        if (e.prev = 6, 401 === (l = e.catch(4)).statusCode) {
                            e.next = 7;
                            break
                        }
                        throw l;
                    case 7:
                        return e.next = 8, (0, u.ensureMiniProgramAccount)({
                            force: !0
                        });
                    case 8:
                        if ((i = e.sent) && i.isOAuthBound) {
                            e.next = 9;
                            break
                        }
                        throw l.code = "account_not_bound", l;
                    case 9:
                        return e.abrupt("return", s());
                    case 10:
                    case "end":
                        return e.stop()
                }
            }), r, null, [
                [4, 6]
            ])
        })))).apply(this, arguments)
    }

    function I() {
        try {
            wx.setStorageSync(p, String(Date.now()))
        } catch (e) {
            console.warn("[workshop] refresh marker failed", e)
        }
    }

    function W() {
        try {
            var e = String(wx.getStorageSync(p) || "");
            return e && wx.removeStorageSync(p), e
        } catch (e) {
            return ""
        }
    }

    function F(e) {
        return O.apply(this, arguments)
    }

    function O() {
        return (O = r(e().mark((function r(t) {
            var n, a, o;
            return e().wrap((function(e) {
                for (;;) switch (e.prev = e.next) {
                    case 0:
                        return n = (0, u.getMiniProgramAccountToken)(), e.next = 1, d("/api/miniapp/workshop/".concat(encodeURIComponent(t)), {
                            header: n ? {
                                Authorization: "Bearer ".concat(n)
                            } : {}
                        });
                    case 1:
                        if (a = e.sent, o = T(a.post)) {
                            e.next = 2;
                            break
                        }
                        throw new Error("该工坊作品暂时无法预览");
                    case 2:
                        return e.abrupt("return", o);
                    case 3:
                    case "end":
                        return e.stop()
                }
            }), r)
        })))).apply(this, arguments)
    }

    function q(e, r) {
        return B.apply(this, arguments)
    }

    function B() {
        return (B = r(e().mark((function r(t, n) {
            var a, o, i, c, s;
            return e().wrap((function(e) {
                for (;;) switch (e.prev = e.next) {
                    case 0:
                        return a = "favorite" === n ? "favorite" : "like", e.next = 1, (0, u.ensureMiniProgramAccount)();
                    case 1:
                        if ((o = e.sent) && o.isOAuthBound) {
                            e.next = 2;
                            break
                        }
                        throw (i = new Error("点赞或收藏前请先创建或绑定统一账户")).code = "account_not_bound", i;
                    case 2:
                        return c = function() {
                            var e = (0, u.getMiniProgramAccountToken)();
                            if (!e) {
                                var r = new Error("小程序登录状态已失效");
                                throw r.code = "invalid_session", r
                            }
                            return d("/api/miniapp/workshop/".concat(encodeURIComponent(t), "/reaction"), {
                                method: "POST",
                                data: {
                                    action: a
                                },
                                header: {
                                    Authorization: "Bearer ".concat(e)
                                }
                            })
                        }, e.prev = 3, e.next = 4, c();
                    case 4:
                        return e.abrupt("return", e.sent);
                    case 5:
                        if (e.prev = 5, 401 === (s = e.catch(3)).statusCode) {
                            e.next = 6;
                            break
                        }
                        throw s;
                    case 6:
                        return e.next = 7, (0, u.ensureMiniProgramAccount)({
                            force: !0
                        });
                    case 7:
                        if ((o = e.sent) && o.isOAuthBound) {
                            e.next = 8;
                            break
                        }
                        throw s.code = "account_not_bound", s;
                    case 8:
                        return e.abrupt("return", c());
                    case 9:
                    case "end":
                        return e.stop()
                }
            }), r, null, [
                [3, 5]
            ])
        })))).apply(this, arguments)
    }

    function R(e) {
        try {
            wx.setStorageSync(l, e || null)
        } catch (e) {
            console.warn("[workshop] detail cache failed", e)
        }
    }

    function E(e) {
        try {
            var r = wx.getStorageSync(l);
            return r && String(r.id) === String(e) ? r : null
        } catch (e) {
            return null
        }
    }
    exports.default = {
        cacheWorkshopPost: R,
        consumeWorkshopRefreshToken: W,
        fetchWorkshopPost: F,
        fetchWorkshopPosts: C,
        getCachedWorkshopPost: E,
        markWorkshopRefreshNeeded: I,
        publishWorkshopSlot: P,
        resolveWorkshopPieceNames: k,
        toggleWorkshopReaction: q
    };
}, {
    isPage: false,
    isComponent: false,
    currentFile: 'AEFE2B3625E27CECC8984331BA662453.js'
});;
__wxRoute = undefined;
__wxRouteBegin = undefined;
__wxAppCurrentFile__ = undefined;
define("B762D36725E27CECD104BB60E7D52453.js", function(require, module, exports, window, document, frames, self, location, navigator, localStorage, history, Caches, screen, alert, confirm, prompt, XMLHttpRequest, WebSocket, Reporter, webkit, WeixinJSCore) {
    "use strict";
    Object.defineProperty(exports, "__esModule", {
        value: !0
    }), exports.clearOfficialZipCache = function() {
        o.clear(), p.clear(), l.clear()
    }, exports.listOfficialZipSymbols = function(e) {
        return K.apply(this, arguments)
    }, exports.loadOfficialBaseActorImages = function(e, t) {
        return re.apply(this, arguments)
    }, exports.loadOfficialCostumeImages = function(e, t, r) {
        return te.apply(this, arguments)
    }, exports.loadOfficialFaceLookImages = function(e, t, r) {
        return ne.apply(this, arguments)
    }, exports.loadOfficialFurnitureImage = function(e, t) {
        return Y.apply(this, arguments)
    }, exports.loadOfficialZipSymbol = function(e, t, r) {
        return Q.apply(this, arguments)
    }, exports.resolveOfficialFurnitureThumbnailSource = function(e, t) {
        return ee.apply(this, arguments)
    }, exports.resolveOfficialZipSymbolSource = V;
    var e = require("@babel/runtime/helpers/slicedToArray.js"),
        t = require("@babel/runtime/helpers/regeneratorRuntime.js"),
        r = require("@babel/runtime/helpers/asyncToGenerator.js"),
        n = require("5EEDC96725E27CEC388BA16046C52453.js"),
        a = require("426A41E625E27CEC240C29E11F452453.js"),
        c = wx.getFileSystemManager(),
        s = "".concat(wx.env.USER_DATA_PATH, "/official_zip"),
        u = "".concat(s, "/zips"),
        i = "".concat(s, "/bundles"),
        o = new Map,
        p = new Map,
        f = 48,
        l = new Map;

    function h(e) {
        return String(e || "").replace(/\\/g, "/")
    }

    function d(e) {
        try {
            c.accessSync(e)
        } catch (t) {
            c.mkdirSync(e, !0)
        }
    }

    function m(e) {
        for (var t = 0, r = String(e || ""), n = 0; n < r.length; n += 1) t = (t << 5) - t + r.charCodeAt(n) | 0;
        var a = r.split("/").pop().split("?")[0].replace(/[^a-zA-Z0-9_.-]/g, "_");
        return "".concat(Math.abs(t), "_").concat(a || "bundle.zip")
    }

    function w(e) {
        try {
            return c.accessSync(e), !0
        } catch (e) {
            return !1
        }
    }

    function x(e) {
        if (w(e)) {
            var t = null;
            try {
                t = c.statSync(e)
            } catch (e) {
                return
            }
            if (t && t.isDirectory && t.isDirectory()) {
                var r = [];
                try {
                    r = c.readdirSync(e)
                } catch (e) {
                    r = []
                }
                r.forEach((function(t) {
                    return x("".concat(e, "/").concat(t))
                }));
                try {
                    c.rmdirSync(e)
                } catch (e) {}
            } else try {
                c.unlinkSync(e)
            } catch (e) {}
        }
    }

    function y(e) {
        var t = c.readFileSync(e, "utf8");
        return JSON.parse(String(t || "").replace(/^\uFEFF/, ""))
    }

    function b(e) {
        return new Promise((function(t, r) {
            wx.downloadFile({
                url: e,
                success: function(n) {
                    n.statusCode >= 200 && n.statusCode < 300 && n.tempFilePath ? t(n.tempFilePath) : r(new Error("Download failed: ".concat(n.statusCode, " ").concat(e)))
                },
                fail: r
            })
        }))
    }

    function v(e) {
        return new Promise((function(t, r) {
            wx.request({
                url: e,
                method: "GET",
                responseType: "arraybuffer",
                success: function(n) {
                    n.statusCode >= 200 && n.statusCode < 300 && n.data ? t(n.data) : r(new Error("Request failed: ".concat(n.statusCode, " ").concat(e)))
                },
                fail: r
            })
        }))
    }

    function g(e, t) {
        return k.apply(this, arguments)
    }

    function k() {
        return (k = r(t().mark((function e(r, n) {
            var a;
            return t().wrap((function(e) {
                for (;;) switch (e.prev = e.next) {
                    case 0:
                        return e.next = 1, v(r);
                    case 1:
                        return a = e.sent, c.writeFileSync(n, a), e.abrupt("return", n);
                    case 2:
                    case "end":
                        return e.stop()
                }
            }), e)
        })))).apply(this, arguments)
    }

    function C(e, t) {
        return new Promise((function(r, n) {
            c.unzip ? c.unzip({
                zipFilePath: e,
                targetPath: t,
                success: r,
                fail: n
            }) : n(new Error("FileSystemManager.unzip is not available"))
        }))
    }

    function S(e) {
        return F.apply(this, arguments)
    }

    function F() {
        return (F = r(t().mark((function e(r) {
            var n, a, o, p, f, l;
            return t().wrap((function(e) {
                for (;;) switch (e.prev = e.next) {
                    case 0:
                        if (d(s), d(u), d(i), n = m(r), a = "".concat(u, "/").concat(n), o = "".concat(i, "/").concat(n.replace(/\.zip$/i, "")), !w(p = "".concat(o, "/.ready")) || !w("".concat(o, "/data.json"))) {
                            e.next = 1;
                            break
                        }
                        return e.abrupt("return", o);
                    case 1:
                        return x(o), d(o), e.prev = 2, e.next = 3, b(r);
                    case 3:
                        return f = e.sent, e.next = 4, C(f, o);
                    case 4:
                        e.next = 7;
                        break;
                    case 5:
                        return e.prev = 5, e.catch(2), x(o), d(o), e.next = 6, g(r, a);
                    case 6:
                        return l = e.sent, e.next = 7, C(l, o);
                    case 7:
                        return c.writeFileSync(p, String(Date.now()), "utf8"), e.abrupt("return", o);
                    case 8:
                    case "end":
                        return e.stop()
                }
            }), e, null, [
                [2, 5]
            ])
        })))).apply(this, arguments)
    }

    function _(e) {
        return O.apply(this, arguments)
    }

    function O() {
        return (O = r(t().mark((function e(n) {
            var a;
            return t().wrap((function(e) {
                for (;;) switch (e.prev = e.next) {
                    case 0:
                        return (a = o.get(n)) || (a = r(t().mark((function e() {
                            var r, a, c;
                            return t().wrap((function(e) {
                                for (;;) switch (e.prev = e.next) {
                                    case 0:
                                        return e.next = 1, S(n);
                                    case 1:
                                        return r = e.sent, a = "".concat(r, "/data.json"), c = "".concat(r, "/atlas_map.json"), e.abrupt("return", {
                                            url: n,
                                            root: r,
                                            data: w(a) ? y(a) : null,
                                            atlasMap: w(c) ? y(c) : null,
                                            cropCache: new Map,
                                            alphaCache: new Map
                                        });
                                    case 2:
                                    case "end":
                                        return e.stop()
                                }
                            }), e)
                        })))().catch((function(e) {
                            throw o.delete(n), e
                        })), o.set(n, a)), e.abrupt("return", a);
                    case 1:
                    case "end":
                        return e.stop()
                }
            }), e)
        })))).apply(this, arguments)
    }

    function P(e) {
        return E.apply(this, arguments)
    }

    function E() {
        return (E = r(t().mark((function e(r) {
            var n;
            return t().wrap((function(e) {
                for (;;) switch (e.prev = e.next) {
                    case 0:
                        if (n = p.get(r)) p.delete(r), p.set(r, n);
                        else
                            for (n = _(r).catch((function(e) {
                                    throw p.delete(r), e
                                })), p.set(r, n); p.size > f;) p.delete(p.keys().next().value);
                        return e.abrupt("return", n);
                    case 1:
                    case "end":
                        return e.stop()
                }
            }), e)
        })))).apply(this, arguments)
    }

    function I(e, t) {
        return (e.data && e.data.symbols || []).find((function(e) {
            return e.path && e.className === t
        })) || null
    }

    function N(e) {
        return (e.data && e.data.symbols || []).find((function(e) {
            return e.path && 0 === e.type
        })) || null
    }

    function z(e, t) {
        return h("".concat(e.root, "/").concat(String(t || "").replace(/^\/+/, "")))
    }

    function M(e) {
        var t = wx.env && wx.env.USER_DATA_PATH;
        return function(e) {
            return "string" == typeof e && e.startsWith("http://usr/")
        }(e) || Boolean(t && "string" == typeof e && e.startsWith(t))
    }

    function T(e) {
        return new Promise((function(t, r) {
            c.readFile({
                filePath: e,
                encoding: "base64",
                success: function(e) {
                    return t(e.data)
                },
                fail: r
            })
        }))
    }

    function q(e) {
        return A.apply(this, arguments)
    }

    function A() {
        return (A = r(t().mark((function e(r) {
            var n, a;
            return t().wrap((function(e) {
                for (;;) switch (e.prev = e.next) {
                    case 0:
                        if (M(n = h(r))) {
                            e.next = 1;
                            break
                        }
                        return e.abrupt("return", n);
                    case 1:
                        if (!l.has(n)) {
                            e.next = 2;
                            break
                        }
                        return e.abrupt("return", l.get(n));
                    case 2:
                        return a = T(n).then((function(e) {
                            return "data:image/png;base64,".concat(e)
                        })).catch((function() {
                            return n
                        })), l.set(n, a), e.abrupt("return", a);
                    case 3:
                    case "end":
                        return e.stop()
                }
            }), e)
        })))).apply(this, arguments)
    }

    function R(e, t, r) {
        return U.apply(this, arguments)
    }

    function U() {
        return (U = r(t().mark((function e(r, n, c) {
            var s, u, i, o;
            return t().wrap((function(e) {
                for (;;) switch (e.prev = e.next) {
                    case 0:
                        return s = h(n), e.next = 1, q(s);
                    case 1:
                        return u = e.sent, i = function(e) {
                            return new Promise((function(t, n) {
                                if (r && r.createImage) {
                                    var u = (0, a.createCanvasImage)(r);
                                    u._originSrc = e, u._officialFilePath = s, u._officialSymbolPath = c || s, u._src = e, u.onload = function() {
                                        return t(u)
                                    }, u.onerror = function(e) {
                                        return n(new Error("Failed to load extracted image: ".concat(s)))
                                    }, u.src = e
                                } else n(new Error("Canvas instance required for official zip image loading"))
                            }))
                        }, e.prev = 2, e.next = 3, i(u);
                    case 3:
                        return e.abrupt("return", e.sent);
                    case 4:
                        if (e.prev = 4, o = e.catch(2), u === s) {
                            e.next = 5;
                            break
                        }
                        return e.abrupt("return", i(s));
                    case 5:
                        throw o;
                    case 6:
                    case "end":
                        return e.stop()
                }
            }), e, null, [
                [2, 4]
            ])
        })))).apply(this, arguments)
    }

    function Z(e, t, r, n) {
        return D.apply(this, arguments)
    }

    function D() {
        return (D = r(t().mark((function e(n, a, c, s) {
            var u, i;
            return t().wrap((function(e) {
                for (;;) switch (e.prev = e.next) {
                    case 0:
                        if (u = "".concat(a, ":").concat(c.atlas, ":").concat(c.x, ":").concat(c.y, ":").concat(c.w, ":").concat(c.h), !n.cropCache.has(u)) {
                            e.next = 1;
                            break
                        }
                        return e.abrupt("return", n.cropCache.get(u));
                    case 1:
                        return i = r(t().mark((function e() {
                            var r, a, u, i;
                            return t().wrap((function(e) {
                                for (;;) switch (e.prev = e.next) {
                                    case 0:
                                        if (wx.createOffscreenCanvas) {
                                            e.next = 1;
                                            break
                                        }
                                        throw new Error("OffscreenCanvas is not available for atlas crop");
                                    case 1:
                                        return r = z(n, c.atlas), e.next = 2, R(s, r, r);
                                    case 2:
                                        return a = e.sent, u = wx.createOffscreenCanvas({
                                            type: "2d",
                                            width: c.w,
                                            height: c.h
                                        }), (i = u.getContext("2d", {
                                            willReadFrequently: !0
                                        })).imageSmoothingEnabled = !1, i.drawImage(a, c.x, c.y, c.w, c.h, 0, 0, c.w, c.h), e.abrupt("return", new Promise((function(e, t) {
                                            wx.canvasToTempFilePath({
                                                x: 0,
                                                y: 0,
                                                width: c.w,
                                                height: c.h,
                                                destWidth: c.w,
                                                destHeight: c.h,
                                                canvas: u,
                                                fileType: "png",
                                                quality: 1,
                                                success: function(t) {
                                                    return e(h(t.tempFilePath))
                                                },
                                                fail: t
                                            })
                                        })));
                                    case 3:
                                    case "end":
                                        return e.stop()
                                }
                            }), e)
                        })))(), n.cropCache.set(u, i), e.abrupt("return", i);
                    case 2:
                    case "end":
                        return e.stop()
                }
            }), e)
        })))).apply(this, arguments)
    }

    function W(e, t, r) {
        return L.apply(this, arguments)
    }

    function L() {
        return (L = r(t().mark((function e(r, n, a) {
            var c, s;
            return t().wrap((function(e) {
                for (;;) switch (e.prev = e.next) {
                    case 0:
                        if (!w(c = z(r, n))) {
                            e.next = 1;
                            break
                        }
                        return e.abrupt("return", c);
                    case 1:
                        if (s = r.atlasMap && r.atlasMap[n]) {
                            e.next = 2;
                            break
                        }
                        return e.abrupt("return", null);
                    case 2:
                        return e.abrupt("return", Z(r, n, s, a));
                    case 3:
                    case "end":
                        return e.stop()
                }
            }), e)
        })))).apply(this, arguments)
    }

    function j(e, t, r, n) {
        return H.apply(this, arguments)
    }

    function H() {
        return (H = r(t().mark((function n(a, c, s, u) {
            var i, o;
            return t().wrap((function(n) {
                for (;;) switch (n.prev = n.next) {
                    case 0:
                        if (i = "".concat(c, ":").concat(s), !a.alphaCache.has(i)) {
                            n.next = 1;
                            break
                        }
                        return n.abrupt("return", a.alphaCache.get(i));
                    case 1:
                        return o = r(t().mark((function r() {
                            var n, a, i, o, p, f, l, d, m, w, x, y, b;
                            return t().wrap((function(t) {
                                for (;;) switch (t.prev = t.next) {
                                    case 0:
                                        if (wx.createOffscreenCanvas) {
                                            t.next = 1;
                                            break
                                        }
                                        return t.abrupt("return", c);
                                    case 1:
                                        return t.next = 2, Promise.all([R(u, c, c), R(u, s, s)]);
                                    case 2:
                                        if (n = t.sent, a = e(n, 2), i = a[0], o = a[1], p = i.width || 0, f = i.height || 0, p && f && o.width === p && o.height === f) {
                                            t.next = 3;
                                            break
                                        }
                                        return t.abrupt("return", c);
                                    case 3:
                                        for (l = wx.createOffscreenCanvas({
                                                type: "2d",
                                                width: p,
                                                height: f
                                            }), (d = l.getContext("2d", {
                                                willReadFrequently: !0
                                            })).imageSmoothingEnabled = !1, d.drawImage(i, 0, 0), m = d.getImageData(0, 0, p, f), w = wx.createOffscreenCanvas({
                                                type: "2d",
                                                width: p,
                                                height: f
                                            }), (x = w.getContext("2d", {
                                                willReadFrequently: !0
                                            })).imageSmoothingEnabled = !1, x.drawImage(o, 0, 0), y = x.getImageData(0, 0, p, f), b = 0; b < m.data.length; b += 4) m.data[b + 3] = y.data[b];
                                        return d.putImageData(m, 0, 0), t.abrupt("return", new Promise((function(e, t) {
                                            wx.canvasToTempFilePath({
                                                x: 0,
                                                y: 0,
                                                width: p,
                                                height: f,
                                                destWidth: p,
                                                destHeight: f,
                                                canvas: l,
                                                fileType: "png",
                                                quality: 1,
                                                success: function(t) {
                                                    return e(h(t.tempFilePath))
                                                },
                                                fail: t
                                            })
                                        })));
                                    case 4:
                                    case "end":
                                        return t.stop()
                                }
                            }), r)
                        })))(), a.alphaCache.set(i, o), n.abrupt("return", o);
                    case 2:
                    case "end":
                        return n.stop()
                }
            }), n)
        })))).apply(this, arguments)
    }

    function B(e, t, r, n) {
        return $.apply(this, arguments)
    }

    function $() {
        return ($ = r(t().mark((function e(r, n, a, c) {
            var s, u, i, o;
            return t().wrap((function(e) {
                for (;;) switch (e.prev = e.next) {
                    case 0:
                        if (s = n && n.path) {
                            e.next = 1;
                            break
                        }
                        throw new Error("No image symbol found in official zip for ".concat(a));
                    case 1:
                        return e.next = 2, W(r, s, c);
                    case 2:
                        if (u = e.sent) {
                            e.next = 3;
                            break
                        }
                        throw new Error("Missing extracted entry ".concat(s, " in official zip for ").concat(a));
                    case 3:
                        if (!n.alpha) {
                            e.next = 8;
                            break
                        }
                        return e.next = 4, W(r, n.alpha, c);
                    case 4:
                        if (!(i = e.sent)) {
                            e.next = 8;
                            break
                        }
                        return e.prev = 5, e.next = 6, j(r, u, i, c);
                    case 6:
                        u = e.sent, e.next = 8;
                        break;
                    case 7:
                        e.prev = 7, o = e.catch(5), console.warn("Failed to compose official alpha image, using color image", o);
                    case 8:
                        return e.abrupt("return", R(c, u, s));
                    case 9:
                    case "end":
                        return e.stop()
                }
            }), e, null, [
                [5, 7]
            ])
        })))).apply(this, arguments)
    }

    function G(e, t, r) {
        return J.apply(this, arguments)
    }

    function J() {
        return (J = r(t().mark((function e(r, n, a) {
            var c;
            return t().wrap((function(e) {
                for (;;) switch (e.prev = e.next) {
                    case 0:
                        return c = I(r, n), e.abrupt("return", B(r, c, "className: ".concat(n), a));
                    case 1:
                    case "end":
                        return e.stop()
                }
            }), e)
        })))).apply(this, arguments)
    }

    function K() {
        return (K = r(t().mark((function e(r) {
            var a, c;
            return t().wrap((function(e) {
                for (;;) switch (e.prev = e.next) {
                    case 0:
                        return e.next = 1, (0, n.resolveOfficialResourceUrl)(r);
                    case 1:
                        return a = e.sent, e.next = 2, _(a);
                    case 2:
                        return c = e.sent, e.abrupt("return", (c.data && c.data.symbols || []).filter((function(e) {
                            return e && e.path && e.className
                        })).map((function(e) {
                            return {
                                className: e.className,
                                path: e.path,
                                type: e.type
                            }
                        })));
                    case 3:
                    case "end":
                        return e.stop()
                }
            }), e)
        })))).apply(this, arguments)
    }

    function Q() {
        return (Q = r(t().mark((function e(r, a, c) {
            var s, u;
            return t().wrap((function(e) {
                for (;;) switch (e.prev = e.next) {
                    case 0:
                        return e.next = 1, (0, n.resolveOfficialResourceUrl)(r);
                    case 1:
                        return s = e.sent, e.next = 2, _(s);
                    case 2:
                        return u = e.sent, e.abrupt("return", G(u, a, c));
                    case 3:
                    case "end":
                        return e.stop()
                }
            }), e)
        })))).apply(this, arguments)
    }

    function V(e, t, r) {
        return X.apply(this, arguments)
    }

    function X() {
        return (X = r(t().mark((function e(r, a, c) {
            var s, u, i, o, p, f;
            return t().wrap((function(e) {
                for (;;) switch (e.prev = e.next) {
                    case 0:
                        return e.next = 1, (0, n.resolveOfficialResourceUrl)(r);
                    case 1:
                        return s = e.sent, e.next = 2, _(s);
                    case 2:
                        if (u = e.sent, (i = I(u, a)) && i.path) {
                            e.next = 3;
                            break
                        }
                        throw new Error("No image symbol found in official zip for className: ".concat(a));
                    case 3:
                        return e.next = 4, W(u, i.path, c);
                    case 4:
                        if (o = e.sent) {
                            e.next = 5;
                            break
                        }
                        throw new Error("Missing extracted entry ".concat(i.path, " in official zip for className: ").concat(a));
                    case 5:
                        if (!i.alpha || !c) {
                            e.next = 10;
                            break
                        }
                        return e.next = 6, W(u, i.alpha, c);
                    case 6:
                        if (!(p = e.sent)) {
                            e.next = 10;
                            break
                        }
                        return e.prev = 7, e.next = 8, j(u, o, p, c);
                    case 8:
                        o = e.sent, e.next = 10;
                        break;
                    case 9:
                        e.prev = 9, f = e.catch(7), console.warn("[official-zip] failed to compose symbol alpha", a, f);
                    case 10:
                        return e.abrupt("return", q(h(o)));
                    case 11:
                    case "end":
                        return e.stop()
                }
            }), e, null, [
                [7, 9]
            ])
        })))).apply(this, arguments)
    }

    function Y() {
        return Y = r(t().mark((function e(a, c) {
            var s, u, i, o;
            return t().wrap((function(e) {
                for (;;) switch (e.prev = e.next) {
                    case 0:
                        return e.next = 1, (0, n.resolveOfficialFurnitureZipUrl)(a);
                    case 1:
                        return s = e.sent, e.next = 2, P(s);
                    case 2:
                        return u = e.sent, i = (u.data && u.data.symbols || []).filter((function(e) {
                            return e && e.path && e.className
                        })), e.next = 3, Promise.all(i.map(function() {
                            var e = r(t().mark((function e(r) {
                                var n, s;
                                return t().wrap((function(e) {
                                    for (;;) switch (e.prev = e.next) {
                                        case 0:
                                            return n = r.className, e.next = 1, B(u, r, "furniture: ".concat(a, "/").concat(r.className), c);
                                        case 1:
                                            return s = e.sent, e.abrupt("return", [n, s]);
                                        case 2:
                                        case "end":
                                            return e.stop()
                                    }
                                }), e)
                            })));
                            return function(t) {
                                return e.apply(this, arguments)
                            }
                        }()));
                    case 3:
                        return o = e.sent, e.abrupt("return", {
                            images: new Map(o),
                            symbols: i
                        });
                    case 4:
                    case "end":
                        return e.stop()
                }
            }), e)
        }))), Y.apply(this, arguments)
    }

    function ee() {
        return (ee = r(t().mark((function e(r, a) {
            var c, s, u, i, o, p;
            return t().wrap((function(e) {
                for (;;) switch (e.prev = e.next) {
                    case 0:
                        return e.next = 1, (0, n.resolveOfficialFurnitureZipUrl)(r);
                    case 1:
                        return c = e.sent, e.next = 2, P(c);
                    case 2:
                        if (s = e.sent, u = (s.data && s.data.symbols || []).filter((function(e) {
                                return e && e.path && e.className
                            })), i = u.find((function(e) {
                                return e.className.toLowerCase() === "".concat(r, "s").toLowerCase()
                            })) || u.find((function(e) {
                                return new RegExp("^".concat(r, "_(3|7)_01$"), "i").test(e.className)
                            })) || u.find((function(e) {
                                return 0 === e.type
                            }))) {
                            e.next = 3;
                            break
                        }
                        throw new Error("No furniture thumbnail found: ".concat(r));
                    case 3:
                        return o = String(r || "").toLowerCase(), p = o.startsWith("door") ? "door" : o.startsWith("wall") ? "wall" : o.startsWith("tile") ? "floor" : "furni", e.abrupt("return", V("".concat(p, "/").concat(r, ".zip"), i.className, a));
                    case 4:
                    case "end":
                        return e.stop()
                }
            }), e)
        })))).apply(this, arguments)
    }

    function te() {
        return (te = r(t().mark((function e(r, a, c) {
            var s, u, i, o, p, f, l;
            return t().wrap((function(e) {
                for (;;) switch (e.prev = e.next) {
                    case 0:
                        return e.next = 1, (0, n.resolveOfficialCostumeZipUrl)(r, a);
                    case 1:
                        return s = e.sent, e.next = 2, _(s);
                    case 2:
                        return u = e.sent, i = r.picCode || String(a || "").replace(/\.png$/i, ""), o = I(u, i) || N(u), p = I(u, "".concat(i, "_Animate")), e.next = 3, B(u, o, "costume: ".concat(i), c);
                    case 3:
                        if (l = e.sent, f = {
                                baseImage: l
                            }, !p || !p.path) {
                            e.next = 5;
                            break
                        }
                        return e.next = 4, B(u, p, "costume animate: ".concat(i), c);
                    case 4:
                        f.animateImage = e.sent;
                    case 5:
                        return e.abrupt("return", f);
                    case 6:
                    case "end":
                        return e.stop()
                }
            }), e)
        })))).apply(this, arguments)
    }

    function re() {
        return (re = r(t().mark((function r(a, c) {
            var s, u, i, o, p, f, l, h, d;
            return t().wrap((function(t) {
                for (;;) switch (t.prev = t.next) {
                    case 0:
                        return t.next = 1, (0, n.resolveOfficialActorBaseZipUrl)();
                    case 1:
                        return s = t.sent, t.next = 2, _(s);
                    case 2:
                        return u = t.sent, i = "girl" === a ? "model_fbody" : "model_mbody", o = "girl" === a ? "model_fleg" : "model_mleg", t.next = 3, Promise.all([G(u, "actor", c), G(u, i, c), G(u, o, c)]);
                    case 3:
                        return p = t.sent, f = e(p, 3), l = f[0], h = f[1], d = f[2], t.abrupt("return", {
                            actorImage: l,
                            bodyImage: h,
                            legImage: d
                        });
                    case 4:
                    case "end":
                        return t.stop()
                }
            }), r)
        })))).apply(this, arguments)
    }

    function ne() {
        return (ne = r(t().mark((function r(a, c, s) {
            var u, i, o, p, f, l, h;
            return t().wrap((function(t) {
                for (;;) switch (t.prev = t.next) {
                    case 0:
                        return t.next = 1, (0, n.resolveOfficialFaceLookZipUrl)(a);
                    case 1:
                        return u = t.sent, t.next = 2, _(u);
                    case 2:
                        return i = t.sent, o = "".concat(a, "_").concat("boy" === c ? "m" : "f", "_show"), t.next = 3, Promise.all([G(i, "".concat(a, "_3_mini"), s), G(i, o, s)]);
                    case 3:
                        return p = t.sent, f = e(p, 2), l = f[0], h = f[1], t.abrupt("return", {
                            smallImage: l,
                            showImage: h
                        });
                    case 4:
                    case "end":
                        return t.stop()
                }
            }), r)
        })))).apply(this, arguments)
    }
}, {
    isPage: false,
    isComponent: false,
    currentFile: 'B762D36725E27CECD104BB60E7D52453.js'
});;
__wxRoute = undefined;
__wxRouteBegin = undefined;
__wxAppCurrentFile__ = undefined;
define("BE01A21225E27CECD867CA1524B52453.js", function(require, module, exports, window, document, frames, self, location, navigator, localStorage, history, Caches, screen, alert, confirm, prompt, XMLHttpRequest, WebSocket, Reporter, webkit, WeixinJSCore) {
    "use strict";
    Object.defineProperty(exports, "__esModule", {
        value: !0
    }), exports.imageCache = void 0;
    var e = require("@babel/runtime/helpers/regeneratorRuntime.js"),
        t = require("@babel/runtime/helpers/asyncToGenerator.js"),
        r = require("@babel/runtime/helpers/classCallCheck.js"),
        a = require("@babel/runtime/helpers/createClass.js"),
        n = wx.getFileSystemManager(),
        s = "".concat(wx.env.USER_DATA_PATH, "/pkt_images");

    function i() {
        try {
            n.accessSync(s)
        } catch (e) {
            try {
                n.mkdirSync(s, !0)
            } catch (e) {
                console.error("Failed to create cache dir", e)
            }
        }
    }
    i();
    var c = function() {
        return a((function e() {
            r(this, e)
        }), [{
            key: "normalizePath",
            value: function(e) {
                return e ? e.replace(/\\/g, "/") : e
            }
        }, {
            key: "getCachePath",
            value: function(e) {
                var t = String(e || "").replace(/^https?:\/\//i, "").split("?")[0].split("#")[0].replace(/[^a-zA-Z0-9_.-]/g, "_");
                return "".concat(s, "/").concat(t)
            }
        }, {
            key: "download",
            value: function(e) {
                return new Promise((function(t, r) {
                    wx.downloadFile({
                        url: e,
                        success: t,
                        fail: r
                    })
                }))
            }
        }, {
            key: "copyFile",
            value: function(e, t) {
                return new Promise((function(r, a) {
                    n.copyFile ? n.copyFile({
                        srcPath: e,
                        destPath: t,
                        success: r,
                        fail: a
                    }) : n.saveFile({
                        tempFilePath: e,
                        filePath: t,
                        success: r,
                        fail: a
                    })
                }))
            }
        }, {
            key: "isDevtoolsVirtualTempPath",
            value: function(e) {
                return "string" == typeof e && e.startsWith("http://tmp/")
            }
        }, {
            key: "isDevtoolsUserPath",
            value: function(e) {
                return "string" == typeof e && e.startsWith("http://usr/")
            }
        }, {
            key: "isLocalAssetPath",
            value: function(e) {
                return "string" == typeof e && (e.startsWith("wxfile://") || e.startsWith("file://") || e.startsWith("http://usr/") || e.startsWith("http://tmp/"))
            }
        }, {
            key: "getPath",
            value: (o = t(e().mark((function t(r) {
                var a;
                return e().wrap((function(e) {
                    for (;;) switch (e.prev = e.next) {
                        case 0:
                            if (r && !this.isLocalAssetPath(r) && r.startsWith("http")) {
                                e.next = 1;
                                break
                            }
                            return e.abrupt("return", this.normalizePath(r));
                        case 1:
                            if (a = this.getCachePath(r), i(), !this.isDevtoolsUserPath(a)) {
                                e.next = 2;
                                break
                            }
                            return e.abrupt("return", this.downloadTempPath(r));
                        case 2:
                            return e.prev = 2, n.accessSync(a), e.abrupt("return", this.normalizePath(a));
                        case 3:
                            return e.prev = 3, e.catch(2), e.abrupt("return", this.downloadAndCache(r, a));
                        case 4:
                        case "end":
                            return e.stop()
                    }
                }), t, this, [
                    [2, 3]
                ])
            }))), function(e) {
                return o.apply(this, arguments)
            })
        }, {
            key: "downloadTempPath",
            value: (u = t(e().mark((function t(r) {
                var a, n;
                return e().wrap((function(e) {
                    for (;;) switch (e.prev = e.next) {
                        case 0:
                            return e.prev = 0, e.next = 1, this.download(r);
                        case 1:
                            if (200 !== (a = e.sent).statusCode || !a.tempFilePath) {
                                e.next = 2;
                                break
                            }
                            return e.abrupt("return", this.normalizePath(a.tempFilePath));
                        case 2:
                            e.next = 4;
                            break;
                        case 3:
                            e.prev = 3, n = e.catch(0), console.error("Download failed", r, n);
                        case 4:
                            return e.abrupt("return", this.normalizePath(r));
                        case 5:
                        case "end":
                            return e.stop()
                    }
                }), t, this, [
                    [0, 3]
                ])
            }))), function(e) {
                return u.apply(this, arguments)
            })
        }, {
            key: "downloadAndCache",
            value: (c = t(e().mark((function t(r, a) {
                var n, s, i, c;
                return e().wrap((function(e) {
                    for (;;) switch (e.prev = e.next) {
                        case 0:
                            return e.prev = 0, e.next = 1, this.download(r);
                        case 1:
                            if (200 !== (n = e.sent).statusCode) {
                                e.next = 5;
                                break
                            }
                            if (s = n.tempFilePath, !this.isDevtoolsVirtualTempPath(s)) {
                                e.next = 2;
                                break
                            }
                            return e.abrupt("return", this.normalizePath(s));
                        case 2:
                            return e.prev = 2, e.next = 3, this.copyFile(s, a);
                        case 3:
                            return e.abrupt("return", this.normalizePath(a));
                        case 4:
                            return e.prev = 4, i = e.catch(2), console.warn("Persist image cache failed, using temp file", r, i), e.abrupt("return", this.normalizePath(s || r));
                        case 5:
                            e.next = 7;
                            break;
                        case 6:
                            e.prev = 6, c = e.catch(0), console.error("Download failed", r, c);
                        case 7:
                            return e.abrupt("return", this.normalizePath(r));
                        case 8:
                        case "end":
                            return e.stop()
                    }
                }), t, this, [
                    [0, 6],
                    [2, 4]
                ])
            }))), function(e, t) {
                return c.apply(this, arguments)
            })
        }]);
        var c, u, o
    }();
    exports.imageCache = new c;
}, {
    isPage: false,
    isComponent: false,
    currentFile: 'BE01A21225E27CECD867CA1524B52453.js'
});;
__wxRoute = undefined;
__wxRouteBegin = undefined;
__wxAppCurrentFile__ = undefined;
define("D111084325E27CECB7776044FAE52453.js", function(require, module, exports, window, document, frames, self, location, navigator, localStorage, history, Caches, screen, alert, confirm, prompt, XMLHttpRequest, WebSocket, Reporter, webkit, WeixinJSCore) {
    "use strict";
    Object.defineProperty(exports, "__esModule", {
        value: !0
    }), exports.PET_PAGE_SIZE = exports.PET_MOTION_LABELS = exports.PET_DIRECTIONS = void 0, exports.buildPetCatalog = l, exports.clearPetCaches = function() {
        u = null, s.clear(), i.clear(), p.clear()
    }, exports.fetchOfficialPetCatalog = function() {
        return g.apply(this, arguments)
    }, exports.fetchPetMotions = function() {
        return C.apply(this, arguments)
    }, exports.filterAndSortPetCatalog = function(e, t, r) {
        var n = String(t || "").trim().toLowerCase();
        return (e || []).filter((function(e) {
            return !n || e.name.toLowerCase().includes(n) || String(e.type).includes(n) || e.code.toLowerCase().includes(n)
        })).slice().sort((function(e, t) {
            return "oldest" === r ? e.type - t.type : t.type - e.type
        }))
    }, exports.findPetFrame = x, exports.findPetThumbnail = b, exports.loadPetImage = function(e, t, r, n, a) {
        return w.apply(this, arguments)
    }, exports.paginatePetCatalog = function(e, t) {
        var r = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : c,
            n = Math.max(1, Math.ceil(e.length / r)),
            a = Math.min(n, Math.max(1, Number(t) || 1)),
            o = (a - 1) * r;
        return {
            items: e.slice(o, o + r),
            currentPage: a,
            totalPages: n
        }
    }, exports.renderPetThumbnail = function(e, t, r) {
        return P.apply(this, arguments)
    }, exports.resolveMotionOffset = function(e, t) {
        if (!e || !e.offset) return {
            x: 0,
            y: 0
        };
        var r = e.offset,
            n = r.x,
            a = r.y;
        return e.directionAware ? 1 === t ? {
            x: n,
            y: -a
        } : 5 === t ? {
            x: -n,
            y: a
        } : 7 === t ? {
            x: -n,
            y: -a
        } : {
            x: n,
            y: a
        } : {
            x: n,
            y: a
        }
    };
    var e = require("@babel/runtime/helpers/regeneratorRuntime.js"),
        t = require("@babel/runtime/helpers/slicedToArray.js"),
        r = require("@babel/runtime/helpers/asyncToGenerator.js"),
        n = require("5EEDC96725E27CEC388BA16046C52453.js"),
        a = require("B762D36725E27CECD104BB60E7D52453.js"),
        c = exports.PET_PAGE_SIZE = 20,
        o = (exports.PET_DIRECTIONS = [{
            value: 1,
            label: "左后"
        }, {
            value: 3,
            label: "左前"
        }, {
            value: 5,
            label: "右前"
        }, {
            value: 7,
            label: "右后"
        }], exports.PET_MOTION_LABELS = {
            stand: "站立",
            walk: "行走",
            lie: "趴下",
            sleep: "睡觉",
            sit: "坐下",
            tongue: "吐舌",
            standlikeman: "直立",
            shout: "叫喊",
            opossum: "装死",
            pushup: "俯卧撑",
            dance: "跳舞",
            flip: "翻滚",
            attack: "攻击",
            hurt: "受伤"
        }),
        u = null,
        s = new Map,
        i = new Map,
        p = new Map;

    function f(e) {
        var t = String(e || "").trim().split(/[ ,]+/).map(Number);
        return Number.isFinite(t[0]) && Number.isFinite(t[1]) ? {
            x: t[0],
            y: t[1]
        } : null
    }

    function l(e, t, r) {
        return (e || []).flatMap((function(e) {
            var n = String(e.code || "").trim(),
                a = t.get(e.eggType),
                c = String(a && a.code || "").trim(),
                o = "pet/".concat(n, ".zip"),
                u = "egg/".concat(c, ".zip");
            return n && a && c && r.has(o) && r.has(u) ? [{
                type: e.type,
                code: n,
                name: String(e.name || n).trim(),
                eggType: e.eggType,
                eggCode: c,
                petResourceKey: o,
                eggResourceKey: u,
                baseLoc: f(e.baseLoc),
                eggBaseLoc: f(a.baseLoc),
                gridW: e.gridW || 1,
                gridH: e.gridH || 1
            }] : []
        })).sort((function(e, t) {
            return e.type - t.type
        }))
    }

    function g() {
        return (g = r(e().mark((function r() {
            return e().wrap((function(e) {
                for (;;) switch (e.prev = e.next) {
                    case 0:
                        return u || (u = Promise.all([(0, n.fetchOfficialPetConfig)(), (0, n.fetchOfficialPetEggConfig)(), (0, n.getOfficialResourceList)()]).then((function(e) {
                            var r = t(e, 3);
                            return l(r[0], r[1], r[2])
                        })).catch((function(e) {
                            throw u = null, e
                        }))), e.abrupt("return", u);
                    case 1:
                    case "end":
                        return e.stop()
                }
            }), r)
        })))).apply(this, arguments)
    }

    function d(e) {
        return s.has(e) || s.set(e, (0, a.listOfficialZipSymbols)(e)), s.get(e)
    }

    function m(e) {
        return 1 === e || 7 === e ? 7 : 3
    }

    function h(e, t, r, n) {
        var a = "".concat(t, "_").concat(String(r + 1).padStart(3, "0"), "_").concat(n).toLowerCase();
        return e.find((function(e) {
            return String(e.className || "").toLowerCase() === a
        })) || null
    }

    function x(e, t, r) {
        return y.apply(this, arguments)
    }

    function y() {
        return (y = r(e().mark((function t(r, n, a) {
            var c, o, u, s, i, p, f;
            return e().wrap((function(e) {
                for (;;) switch (e.prev = e.next) {
                    case 0:
                        return e.next = 1, d(r.petResourceKey);
                    case 1:
                        if (c = e.sent, o = m(n), u = h(c, r.code, a, o), s = 3 === o ? null : h(c, r.code, a, 3), i = h(c, r.code, 0, o) || h(c, r.code, 0, 3), p = u || s || i) {
                            e.next = 2;
                            break
                        }
                        return e.abrupt("return", null);
                    case 2:
                        return f = u ? 1 === n || 5 === n : s ? 5 === n || 7 === n : 1 === n || 5 === n, e.abrupt("return", {
                            className: p.className,
                            mirrored: f
                        });
                    case 3:
                    case "end":
                        return e.stop()
                }
            }), t)
        })))).apply(this, arguments)
    }

    function b(e, t) {
        return v.apply(this, arguments)
    }

    function v() {
        return (v = r(e().mark((function t(r, n) {
            var a, c, o, u;
            return e().wrap((function(e) {
                for (;;) switch (e.prev = e.next) {
                    case 0:
                        return a = "egg" === n ? r.eggResourceKey : r.petResourceKey, e.next = 1, d(a);
                    case 1:
                        if (c = e.sent, "egg" !== n) {
                            e.next = 2;
                            break
                        }
                        return o = c.find((function(e) {
                            return e.className.toLowerCase() === "".concat(r.eggCode, "s").toLowerCase()
                        })), u = c.filter((function(e) {
                            return new RegExp("^".concat(r.eggCode, "_3_\\d{2}$"), "i").test(e.className)
                        })).sort((function(e, t) {
                            return e.className.localeCompare(t.className, void 0, {
                                numeric: !0
                            })
                        }))[0], e.abrupt("return", o || u || null);
                    case 2:
                        return e.abrupt("return", c.find((function(e) {
                            return e.className === "".concat(r.code, "_001_3")
                        })) || c.find((function(e) {
                            return e.className.toLowerCase() === "".concat(r.code, "s").toLowerCase()
                        })) || null);
                    case 3:
                    case "end":
                        return e.stop()
                }
            }), t)
        })))).apply(this, arguments)
    }

    function w() {
        return (w = r(e().mark((function t(n, c, o, u, s) {
            var p, f;
            return e().wrap((function(t) {
                for (;;) switch (t.prev = t.next) {
                    case 0:
                        if (p = "".concat(n.type, ":").concat(c, ":").concat(o, ":").concat(u), !i.has(p)) {
                            t.next = 1;
                            break
                        }
                        return t.abrupt("return", i.get(p));
                    case 1:
                        return f = r(e().mark((function t() {
                            var r, i, p, f;
                            return e().wrap((function(e) {
                                for (;;) switch (e.prev = e.next) {
                                    case 0:
                                        if ("egg" !== c) {
                                            e.next = 2;
                                            break
                                        }
                                        return e.next = 1, b(n, "egg");
                                    case 1:
                                        f = e.sent, e.next = 4;
                                        break;
                                    case 2:
                                        return e.next = 3, x(n, o, u);
                                    case 3:
                                        f = e.sent;
                                    case 4:
                                        if (r = f) {
                                            e.next = 5;
                                            break
                                        }
                                        return e.abrupt("return", null);
                                    case 5:
                                        return i = "egg" === c ? n.eggResourceKey : n.petResourceKey, e.next = 6, (0, a.resolveOfficialZipSymbolSource)(i, r.className, s);
                                    case 6:
                                        return p = e.sent, e.abrupt("return", {
                                            src: p,
                                            mirrored: Boolean(r.mirrored)
                                        });
                                    case 7:
                                    case "end":
                                        return e.stop()
                                }
                            }), t)
                        })))().catch((function(e) {
                            throw i.delete(p), e
                        })), i.set(p, f), t.abrupt("return", f);
                    case 2:
                    case "end":
                        return t.stop()
                }
            }), t)
        })))).apply(this, arguments)
    }

    function P() {
        return (P = r(e().mark((function t(n, c, o) {
            var u, s;
            return e().wrap((function(t) {
                for (;;) switch (t.prev = t.next) {
                    case 0:
                        if (u = "".concat(n.type, ":").concat(c), !p.has(u)) {
                            t.next = 1;
                            break
                        }
                        return t.abrupt("return", p.get(u));
                    case 1:
                        return s = r(e().mark((function t() {
                            var r, u;
                            return e().wrap((function(e) {
                                for (;;) switch (e.prev = e.next) {
                                    case 0:
                                        return e.next = 1, b(n, c);
                                    case 1:
                                        if (r = e.sent) {
                                            e.next = 2;
                                            break
                                        }
                                        return e.abrupt("return", "");
                                    case 2:
                                        return u = "egg" === c ? n.eggResourceKey : n.petResourceKey, e.abrupt("return", (0, a.resolveOfficialZipSymbolSource)(u, r.className, o));
                                    case 3:
                                    case "end":
                                        return e.stop()
                                }
                            }), t)
                        })))().catch((function(e) {
                            throw p.delete(u), e
                        })), p.set(u, s), t.abrupt("return", s);
                    case 2:
                    case "end":
                        return t.stop()
                }
            }), t)
        })))).apply(this, arguments)
    }

    function C() {
        return (C = r(e().mark((function t() {
            var r, a;
            return e().wrap((function(e) {
                for (;;) switch (e.prev = e.next) {
                    case 0:
                        return e.next = 1, (0, n.fetchOfficialPetMotionConfig)();
                    case 1:
                        return r = e.sent, a = {}, Object.keys(r || {}).forEach((function(e) {
                            var t = !1,
                                n = r[e].map((function(e) {
                                    return "number" == typeof e.direction && (t = Boolean(e.direction)), {
                                        frameIndex: e.frame - 1,
                                        duration: Math.max(0, e.duration || 0),
                                        directionAware: t,
                                        offset: f(e.offset && e.offset.replace(",", " "))
                                    }
                                }));
                            n.length && (a[e] = {
                                key: e,
                                label: o[e] || "动作 ".concat(e),
                                steps: n
                            })
                        })), e.abrupt("return", a);
                    case 2:
                    case "end":
                        return e.stop()
                }
            }), t)
        })))).apply(this, arguments)
    }
}, {
    isPage: false,
    isComponent: false,
    currentFile: 'D111084325E27CECB7776044FAE52453.js'
});;
__wxRoute = undefined;
__wxRouteBegin = undefined;
__wxAppCurrentFile__ = undefined;
define("D255150025E27CECB4337D077C062453.js", function(require, module, exports, window, document, frames, self, location, navigator, localStorage, history, Caches, screen, alert, confirm, prompt, XMLHttpRequest, WebSocket, Reporter, webkit, WeixinJSCore) {
    "use strict";
    Object.defineProperty(exports, "__esModule", {
        value: !0
    }), exports.SPRITE_UNIT = exports.SPRITE_LAYOUT = exports.LayerId = exports.Direction = exports.COSTUME_PARTS = exports.COMPACT_ACTOR_LAYOUT = exports.BodyPart = exports.BIG_SPRITE_Y = exports.BIG_SPRITE_UNIT = exports.BIG_SPRITE_LAYOUT = exports.BIG_SPRITE_COLUMN_X = exports.BASE_LAYER_LAYOUT = exports.Action = exports.ACTION_FRAMES = void 0;
    var e = require("@babel/runtime/helpers/defineProperty.js"),
        t = exports.BodyPart = Object.freeze({
            HEAD: "head",
            EAR: "ear",
            WING: "wing",
            BODY: "body",
            ARM: "arm",
            LEG: "leg",
            HAIR: "hair",
            MASK: "mask",
            FACE: "face"
        }),
        r = (exports.Direction = Object.freeze({
            LEFT: 0,
            FRONT_RIGHT: 1,
            FRONT_LEFT: 2,
            BACK_RIGHT: 3
        }), exports.LayerId = Object.freeze({
            SHADOW: 0,
            BACK_HAIR: 5,
            WING: 6,
            HEAD: 8,
            FACE: 8.5,
            GLAS: 8.7,
            BODY: 10,
            LEG: 9.5,
            PANT: 18,
            CLOT_BODY: 20,
            COAT_BODY: 22,
            BEAR: 28,
            HAIR: 30,
            ARM: 35,
            CLOT_ARM: 36,
            COAT_ARM: 37,
            MASK: 40,
            HATS: 70,
            TRANS: 80
        }), exports.SPRITE_UNIT = {
            WIDTH: 40,
            HEIGHT: 60
        }, exports.SPRITE_LAYOUT = e(e(e(e(e(e(e(e(e({}, t.HEAD, {
            width: 40,
            height: 60,
            front: {
                x: 0,
                y: 0
            },
            back: {
                x: 0,
                y: 420
            },
            frames: 1
        }), t.EAR, {
            width: 40,
            height: 60,
            front: {
                x: 40,
                y: 0
            },
            back: {
                x: 40,
                y: 420
            },
            frames: 1
        }), t.MASK, {
            width: 40,
            height: 60,
            front: {
                x: 0,
                y: 0
            },
            back: {
                x: 0,
                y: 420
            },
            frames: 1
        }), t.WING, {
            width: 40,
            height: 60,
            front: {
                x: 0,
                y: 60
            },
            back: {
                x: 0,
                y: 480
            },
            frames: 10
        }), t.BODY, {
            width: 40,
            height: 60,
            front: {
                x: 0,
                y: 60
            },
            back: {
                x: 0,
                y: 480
            },
            frames: 2
        }), t.ARM, {
            width: 40,
            height: 60,
            front: {
                x: 0,
                y: 120
            },
            back: {
                x: 0,
                y: 540
            },
            frames: 24,
            layout: {
                rows: 2,
                framesPerRow1: 15,
                framesPerRow2: 9
            }
        }), t.LEG, {
            width: 40,
            height: 60,
            front: {
                x: 0,
                y: 300
            },
            back: {
                x: 0,
                y: 720
            },
            frames: 12
        }), t.HAIR, {
            width: 40,
            height: 60,
            front: {
                x: 0,
                y: 0
            },
            back: {
                x: 0,
                y: 420
            },
            frames: 2
        }), t.FACE, {
            width: 40,
            height: 60,
            front: {
                x: 0,
                y: 0
            },
            frames: 1
        }), exports.COMPACT_ACTOR_LAYOUT = {
            boy: {
                width: 320,
                height: 840
            },
            girl: {
                width: 320,
                height: 840,
                offsetY: 0
            }
        }, exports.BIG_SPRITE_UNIT = {
            WIDTH: 100,
            HEIGHT: 150
        }, exports.BASE_LAYER_LAYOUT = {
            boy: {
                x: 600,
                y: 150,
                width: 100,
                height: 150
            },
            girl: {
                x: 600,
                y: 450,
                width: 100,
                height: 150
            }
        }, exports.BIG_SPRITE_COLUMN_X = 600),
        A = exports.BIG_SPRITE_Y = {
            HEAD_FRONT: 0,
            HAIR_FRONT: 0,
            FACE: 0,
            MASK: 0,
            HEAD_BACK: 150,
            HAIR_BACK: 150,
            BOY_BODY: 150,
            COSTUME_BODY: 300,
            GIRL_HEAD: 300,
            WING: 300,
            GIRL_BODY: 450
        },
        o = (exports.BIG_SPRITE_LAYOUT = e(e(e(e(e(e(e({}, t.HEAD, {
            front: {
                x: r,
                y: A.HEAD_FRONT
            },
            back: {
                x: r,
                y: A.HEAD_BACK
            },
            width: 100,
            height: 150
        }), t.BODY, {
            front: {
                x: r,
                y: A.COSTUME_BODY
            },
            width: 100,
            height: 150
        }), t.LEG, {
            front: {
                x: r,
                y: A.COSTUME_BODY
            },
            width: 100,
            height: 150
        }), t.WING, {
            front: {
                x: r,
                y: A.WING
            },
            width: 100,
            height: 150
        }), t.MASK, {
            front: {
                x: r,
                y: A.MASK
            },
            width: 100,
            height: 150
        }), t.EAR, {
            front: {
                x: r,
                y: A.HEAD_FRONT
            },
            width: 100,
            height: 150
        }), t.FACE, {
            front: {
                x: 0,
                y: 0
            },
            width: 100,
            height: 150
        }), exports.Action = Object.freeze({
            STAND: "stand",
            WALK: "walk",
            SIT: "sit",
            WAVE: "wave",
            LIE: "lie",
            SPORT: "sport"
        }));
    exports.ACTION_FRAMES = e(e(e(e(e(e({}, o.STAND, {
        arm: [0],
        leg: [0]
    }), o.WALK, {
        leg: [1, 2, 3, 4, 5, 0],
        arm: [1, 2, 3, 4, 5, 0]
    }), o.SIT, {
        leg: [0],
        arm: [0]
    }), o.WAVE, {
        leg: [0],
        arm: [0]
    }), o.LIE, {
        leg: [0],
        arm: [0]
    }), o.SPORT, {
        leg: [0],
        arm: [0]
    }), exports.COSTUME_PARTS = {
        base: [t.HEAD, t.BODY, t.ARM, t.LEG],
        cset: [t.HEAD, t.BODY, t.ARM, t.LEG],
        trans: [t.HEAD, t.BODY, t.ARM, t.LEG],
        clot: [t.BODY, t.ARM],
        coat: [t.BODY, t.ARM],
        pant: [t.LEG],
        hair: [t.HAIR],
        hats: [t.HEAD],
        mask: [t.MASK],
        bear: [t.EAR],
        glas: [t.HEAD],
        wing: [t.WING],
        face: [t.FACE]
    };
}, {
    isPage: false,
    isComponent: false,
    currentFile: 'D255150025E27CECB4337D077C062453.js'
});;
__wxRoute = undefined;
__wxRouteBegin = undefined;
__wxAppCurrentFile__ = undefined;
define("E0C43A5225E27CEC86A2525579362453.js", function(require, module, exports, window, document, frames, self, location, navigator, localStorage, history, Caches, screen, alert, confirm, prompt, XMLHttpRequest, WebSocket, Reporter, webkit, WeixinJSCore) {
    "use strict";
    require("@babel/runtime/helpers/Arrayincludes.js"), require("@babel/runtime/helpers/Arrayincludes.js"), require("@babel/runtime/helpers/Arrayincludes.js"), require("@babel/runtime/helpers/Arrayincludes.js"), Object.defineProperty(exports, "__esModule", {
        value: !0
    }), exports.SpriteParser = void 0, require("@babel/runtime/helpers/Arrayincludes.js");
    var e = require("@babel/runtime/helpers/objectSpread2.js"),
        r = require("@babel/runtime/helpers/createForOfIteratorHelper.js"),
        t = require("@babel/runtime/helpers/regeneratorRuntime.js"),
        i = require("@babel/runtime/helpers/defineProperty.js"),
        a = require("@babel/runtime/helpers/asyncToGenerator.js"),
        s = require("@babel/runtime/helpers/classCallCheck.js"),
        n = require("@babel/runtime/helpers/createClass.js"),
        c = require("D255150025E27CECB4337D077C062453.js"),
        o = require("5F5B789125E27CEC393D1096BB562453.js");
    exports.SpriteParser = function() {
        return n((function e() {
            s(this, e)
        }), null, [{
            key: "parseTrans",
            value: (p = a(t().mark((function e(r, a, s) {
                var n, o, h, u, l, p = this;
                return t().wrap((function(e) {
                    for (;;) switch (e.prev = e.next) {
                        case 0:
                            return o = (n = function(e) {
                                var r = e.width,
                                    t = e.height;
                                return p.createFrame(e, 0, 0, r, t)
                            })(r), h = a ? n(a) : o, (u = {
                                directions: {}
                            }).directions[c.Direction.FRONT_RIGHT] = [o], u.directions[c.Direction.FRONT_LEFT] = this.flipFrames([o]), u.directions[c.Direction.BACK_RIGHT] = [h], u.directions[c.Direction.LEFT] = this.flipFrames([h]), u.big = o, a && (u.bigBack = h), l = {
                                id: s,
                                isLoaded: !0,
                                parts: i({}, c.BodyPart.BODY, u)
                            }, e.abrupt("return", l);
                        case 1:
                        case "end":
                            return e.stop()
                    }
                }), e, this)
            }))), function(e, r, t) {
                return p.apply(this, arguments)
            })
        }, {
            key: "parse",
            value: (l = a(t().mark((function i(a, s, n) {
                var o, h, u, l, p, d, f, b, m, T, y, _, F, I, R, g, v, A, P;
                return t().wrap((function(t) {
                    for (;;) switch (t.prev = t.next) {
                        case 0:
                            o = c.COSTUME_PARTS[s] || [], h = {
                                id: n,
                                isLoaded: !0,
                                parts: {}
                            }, u = r(o), t.prev = 1, u.s();
                        case 2:
                            if ((l = u.n()).done) {
                                t.next = 5;
                                break
                            }
                            if (p = l.value, d = c.SPRITE_LAYOUT[p], "cset" === s && p === c.BodyPart.BODY && d && (d = e(e({}, d), {}, {
                                    frames: 12
                                })), n.includes("base_actor") && (f = n.startsWith("f_") || n.includes("girl"), b = f ? c.COMPACT_ACTOR_LAYOUT.girl : c.COMPACT_ACTOR_LAYOUT.boy, (m = b[p]) && (T = m.y + (f && c.COMPACT_ACTOR_LAYOUT.girl.offsetY || 0), y = T + 420, p === c.BodyPart.HEAD ? d = {
                                    width: 40,
                                    height: 60,
                                    front: {
                                        x: 0,
                                        y: T
                                    },
                                    back: {
                                        x: 0,
                                        y: y
                                    },
                                    frames: 1
                                } : p === c.BodyPart.BODY ? d = {
                                    width: 40,
                                    height: 60,
                                    front: {
                                        x: 0,
                                        y: T
                                    },
                                    back: {
                                        x: 0,
                                        y: y
                                    },
                                    frames: 2
                                } : p === c.BodyPart.ARM ? d = {
                                    width: 40,
                                    height: 60,
                                    front: {
                                        x: 0,
                                        y: T
                                    },
                                    back: {
                                        x: 0,
                                        y: y
                                    },
                                    frames: 24
                                } : p === c.BodyPart.LEG && (d = {
                                    width: 40,
                                    height: 60,
                                    front: {
                                        x: 0,
                                        y: T
                                    },
                                    back: {
                                        x: 0,
                                        y: y
                                    },
                                    frames: 12
                                }))), d) {
                                t.next = 3;
                                break
                            }
                            return t.abrupt("continue", 4);
                        case 3:
                            _ = {
                                directions: {}
                            }, F = this.parseFrames(a, d.front, d.frames, d.width, d.height, d.layout), _.directions[c.Direction.FRONT_RIGHT] = F, _.directions[c.Direction.FRONT_LEFT] = this.flipFrames(F), d.back && (I = this.parseFrames(a, d.back, d.frames, d.width, d.height, d.layout), _.directions[c.Direction.BACK_RIGHT] = I, _.directions[c.Direction.LEFT] = this.flipFrames(I)), n.includes("base_actor") ? (R = n.startsWith("f_") || n.includes("girl"), p === c.BodyPart.BODY && (g = R ? {
                                x: 600,
                                y: 450,
                                width: 100,
                                height: 150
                            } : {
                                x: 600,
                                y: 150,
                                width: 100,
                                height: 150
                            }, _.big = this.createFrame(a, g.x, g.y, g.width, g.height)), p === c.BodyPart.HEAD && (v = R ? {
                                x: 600,
                                y: 300,
                                width: 100,
                                height: 150
                            } : {
                                x: 600,
                                y: 0,
                                width: 100,
                                height: 150
                            }, _.big = this.createFrame(a, v.x, v.y, v.width, v.height))) : ((A = c.BIG_SPRITE_LAYOUT[p]) || "hair" === s) && ("hair" === s ? (_.big = this.createFrame(a, c.BIG_SPRITE_COLUMN_X, c.BIG_SPRITE_Y.HAIR_FRONT, c.BIG_SPRITE_UNIT.WIDTH, c.BIG_SPRITE_UNIT.HEIGHT), _.bigBack = this.createFrame(a, c.BIG_SPRITE_COLUMN_X, c.BIG_SPRITE_Y.HAIR_BACK, c.BIG_SPRITE_UNIT.WIDTH, c.BIG_SPRITE_UNIT.HEIGHT)) : A && (_.big = this.createFrame(a, A.front.x, A.front.y, A.width, A.height), A.back && (_.bigBack = this.createFrame(a, A.back.x, A.back.y, A.width, A.height)))), h.parts[p] = _;
                        case 4:
                            t.next = 2;
                            break;
                        case 5:
                            t.next = 7;
                            break;
                        case 6:
                            t.prev = 6, P = t.catch(1), u.e(P);
                        case 7:
                            return t.prev = 7, u.f(), t.finish(7);
                        case 8:
                            return t.abrupt("return", h);
                        case 9:
                        case "end":
                            return t.stop()
                    }
                }), i, this, [
                    [1, 6, 7, 8]
                ])
            }))), function(e, r, t) {
                return l.apply(this, arguments)
            })
        }, {
            key: "parseFrames",
            value: function(e, r, t, i, a, s) {
                var n = [],
                    c = r.x,
                    o = r.y;
                if (s) {
                    for (var h = 0; h < s.framesPerRow1; h++) n.push(this.createFrame(e, c, o, i, a)), c += i;
                    c = 0, o += a;
                    for (var u = 0; u < s.framesPerRow2; u++) n.push(this.createFrame(e, c, o, i, a)), c += i
                } else
                    for (var l = 0; l < t; l++) n.push(this.createFrame(e, c, o, i, a)), c += i;
                return n
            }
        }, {
            key: "createFrame",
            value: function(e, r, t, i, a) {
                return (0, o.sliceFrame)(e, r, t, i, a)
            }
        }, {
            key: "flipFrames",
            value: function(e) {
                return e.map((function(e) {
                    return (0, o.flipCanvasHorizontal)(e)
                }))
            }
        }, {
            key: "parseAnimatedGlasSmall",
            value: (u = a(t().mark((function e(i, a, s) {
                var n, o, h, u, l, p, d, f, b, m, T = arguments;
                return t().wrap((function(e) {
                    for (;;) switch (e.prev = e.next) {
                        case 0:
                            n = T.length > 3 && void 0 !== T[3] ? T[3] : 4, o = c.COSTUME_PARTS[a] || [], h = {
                                id: s,
                                isLoaded: !0,
                                parts: {}
                            }, u = r(o);
                            try {
                                for (u.s(); !(l = u.n()).done;) {
                                    for (p = l.value, d = {
                                            directions: {}
                                        }, f = [], b = 0; b < n; b++) m = this.createFrame(i, 40 * b, 0, 40, 60), f.push(m);
                                    d.directions[c.Direction.FRONT_RIGHT] = f, d.directions[c.Direction.FRONT_LEFT] = this.flipFrames(f), d.directions[c.Direction.BACK_RIGHT] = f, d.directions[c.Direction.LEFT] = this.flipFrames(f), h.parts[p] = d
                                }
                            } catch (e) {
                                u.e(e)
                            } finally {
                                u.f()
                            }
                            return e.abrupt("return", h);
                        case 1:
                        case "end":
                            return e.stop()
                    }
                }), e, this)
            }))), function(e, r, t) {
                return u.apply(this, arguments)
            })
        }, {
            key: "parseAnimateBig",
            value: (h = a(t().mark((function e(i, a, s) {
                var n, o, h, u, l, p, d, f, b, m, T, y, _, F, I, R = arguments;
                return t().wrap((function(e) {
                    for (;;) switch (e.prev = e.next) {
                        case 0:
                            n = R.length > 3 && void 0 !== R[3] ? R[3] : 4, o = c.COSTUME_PARTS[a] || [], h = {
                                id: s,
                                isLoaded: !0,
                                parts: {}
                            }, u = i.width || 0, l = i.height || 0, p = Math.max(1, n || 1), d = Math.floor(u / p) || 100, f = l || 150, b = r(o);
                            try {
                                for (b.s(); !(m = b.n()).done;) {
                                    for (T = m.value, y = {
                                            directions: {}
                                        }, _ = [], F = 0; F < p; F++) I = this.createFrame(i, F * d, 0, d, f), _.push(I);
                                    y.big = _[0], y.bigFrames = _, h.parts[T] = y
                                }
                            } catch (e) {
                                b.e(e)
                            } finally {
                                b.f()
                            }
                            return e.abrupt("return", h);
                        case 1:
                        case "end":
                            return e.stop()
                    }
                }), e, this)
            }))), function(e, r, t) {
                return h.apply(this, arguments)
            })
        }]);
        var h, u, l, p
    }();
}, {
    isPage: false,
    isComponent: false,
    currentFile: 'E0C43A5225E27CEC86A2525579362453.js'
});;
__wxRoute = undefined;
__wxRouteBegin = undefined;
__wxAppCurrentFile__ = undefined;
define("F8DC33E325E27CEC9EBA5BE418162453.js", function(require, module, exports, window, document, frames, self, location, navigator, localStorage, history, Caches, screen, alert, confirm, prompt, XMLHttpRequest, WebSocket, Reporter, webkit, WeixinJSCore) {
    "use strict";
    Object.defineProperty(exports, "__esModule", {
        value: !0
    }), exports.THUMB_TYPE_CONFIGS = exports.THUMB_CONFIG = exports.THUMB_ANIMATED_OFFSETS = exports.GLAS_ANIMATION = void 0;
    exports.THUMB_CONFIG = {
        canvasSize: 240,
        drawSize: 240,
        srcSize: 100,
        baseOffset: {
            x: -15,
            y: -10
        }
    }, exports.GLAS_ANIMATION = {
        frameCount: 4,
        frameMs: 200,
        pauseMs: 2e3,
        frameWidth: 100,
        glamFrameWidth: 40
    }, exports.THUMB_TYPE_CONFIGS = {
        cset: {
            layers: [{
                source: "img",
                sx: 595,
                sy: 345
            }]
        },
        hair: {
            layers: [{
                source: "img",
                sx: 595,
                sy: 157
            }, {
                source: "face",
                sx: -20,
                sy: 0
            }, {
                source: "img",
                sx: 595,
                sy: 7
            }]
        },
        glas: {
            layers: [{
                source: "face",
                sx: -20,
                sy: 0
            }],
            hasAnimatedLayer: !0
        },
        coat: {
            layers: [{
                source: "img",
                sx: 595,
                sy: 345
            }]
        },
        clot: {
            layers: [{
                source: "img",
                sx: 595,
                sy: 345
            }]
        },
        pant: {
            layers: [{
                source: "img",
                sx: 595,
                sy: 365
            }]
        },
        bear: {
            layers: [{
                source: "face",
                sx: -20,
                sy: 0
            }, {
                source: "img",
                sx: 575,
                sy: 0
            }]
        },
        mask: {
            layers: [{
                source: "face",
                sx: -20,
                sy: 0
            }],
            hasAnimatedLayer: !0
        },
        hats: {
            layers: [{
                source: "face",
                sx: -20,
                sy: 0
            }],
            hasAnimatedLayer: !0
        },
        default: {
            layers: [{
                source: "img",
                sx: 595,
                sy: 330
            }]
        }
    }, exports.THUMB_ANIMATED_OFFSETS = {
        glas: {
            staticBaseX: 600,
            staticBaseY: 0,
            animateBaseX: 0,
            animateBaseY: 0,
            srcWidth: 100,
            srcHeight: 100,
            destOffsetX: 12,
            destOffsetY: -15
        },
        hats: {
            staticBaseX: 600,
            staticBaseY: 0,
            animateBaseX: 0,
            animateBaseY: 0,
            srcWidth: 100,
            srcHeight: 100,
            destOffsetX: 12,
            destOffsetY: -15
        },
        mask: {
            staticBaseX: 600,
            staticBaseY: 0,
            animateBaseX: 0,
            animateBaseY: 0,
            srcWidth: 100,
            srcHeight: 150,
            destOffsetX: 0,
            destOffsetY: 0
        }
    };
}, {
    isPage: false,
    isComponent: false,
    currentFile: 'F8DC33E325E27CEC9EBA5BE418162453.js'
});;
__wxRoute = undefined;
__wxRouteBegin = undefined;
__wxAppCurrentFile__ = undefined;
define("miniprogram_npm/tdesign-miniprogram/common/config.js", function(require, module, exports, window, document, frames, self, location, navigator, localStorage, history, Caches, screen, alert, confirm, prompt, XMLHttpRequest, WebSocket, Reporter, webkit, WeixinJSCore) {
    "use strict";
    Object.defineProperty(exports, "__esModule", {
        value: !0
    }), exports.prefix = exports.default = void 0;
    exports.default = {
        prefix: "t"
    }, exports.prefix = "t";
}, {
    isPage: false,
    isComponent: false,
    currentFile: 'miniprogram_npm/tdesign-miniprogram/common/config.js'
});;
__wxRoute = undefined;
__wxRouteBegin = undefined;
__wxAppCurrentFile__ = undefined;
define("miniprogram_npm/tdesign-miniprogram/common/src/control.js", function(require, module, exports, window, document, frames, self, location, navigator, localStorage, history, Caches, screen, alert, confirm, prompt, XMLHttpRequest, WebSocket, Reporter, webkit, WeixinJSCore) {
    "use strict";
    Object.defineProperty(exports, "__esModule", {
        value: !0
    }), exports.useControl = function() {
        var n = this,
            a = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
            r = Object.assign(Object.assign({}, t), a),
            u = r.valueKey,
            i = r.defaultValueKey,
            c = r.changeEventName,
            l = r.strict,
            o = this.properties || {},
            s = o[u],
            v = o[l ? i : u],
            f = !1;
        l && null != s && (f = !0);
        var g = function(t, a, r) {
            n.setData(Object.assign(e({}, "_".concat(u), t), a), r)
        };
        return {
            controlled: f,
            initValue: f ? s : v,
            set: g,
            get: function() {
                return n.data["_".concat(u)]
            },
            change: function(e, t, a) {
                n.triggerEvent(c, void 0 !== t ? t : e), f || ("function" == typeof a ? a() : g(e))
            }
        }
    };
    var e = require("../../../../@babel/runtime/helpers/defineProperty"),
        t = {
            valueKey: "value",
            defaultValueKey: "defaultValue",
            changeEventName: "change",
            strict: !0
        };
}, {
    isPage: false,
    isComponent: false,
    currentFile: 'miniprogram_npm/tdesign-miniprogram/common/src/control.js'
});;
__wxRoute = undefined;
__wxRouteBegin = undefined;
__wxAppCurrentFile__ = undefined;
define("miniprogram_npm/tdesign-miniprogram/common/src/flatTool.js", function(require, module, exports, window, document, frames, self, location, navigator, localStorage, history, Caches, screen, alert, confirm, prompt, XMLHttpRequest, WebSocket, Reporter, webkit, WeixinJSCore) {
    "use strict";
    Object.defineProperty(exports, "__esModule", {
        value: !0
    }), exports.toObject = exports.iterateInheritedPrototype = exports.getPrototypeOf = void 0;
    var t = require("../../common/validator"),
        e = exports.getPrototypeOf = function(t) {
            return Object.getPrototypeOf ? Object.getPrototypeOf(t) : t.__proto__
        },
        r = exports.iterateInheritedPrototype = function(t, r, o) {
            for (var n = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3], i = r.prototype || r, c = o.prototype || o; i && (n || i !== c) && !1 !== t(i) && i !== c;) i = e(i)
        };
    exports.toObject = function(e) {
        var o = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
            n = {};
        if (!(0, t.isObject)(e)) return n;
        var i = o.excludes || ["constructor"],
            c = o.enumerable,
            p = void 0 === c || c,
            a = o.configurable,
            f = void 0 === a ? 0 : a,
            s = o.writable,
            u = void 0 === s ? 0 : s,
            O = {};
        return 0 !== p && (O.enumerable = p), 0 !== f && (O.configurable = f), 0 !== u && (O.writable = u), r((function(t) {
            Object.getOwnPropertyNames(t).forEach((function(e) {
                if (!(i.indexOf(e) >= 0 || Object.prototype.hasOwnProperty.call(n, e))) {
                    var r = Object.getOwnPropertyDescriptor(t, e);
                    ["get", "set", "value"].forEach((function(t) {
                        if ("function" == typeof r[t]) {
                            var e = r[t];
                            r[t] = function() {
                                for (var t = arguments.length, r = new Array(t), n = 0; n < t; n++) r[n] = arguments[n];
                                return e.apply(Object.prototype.hasOwnProperty.call(o, "bindTo") ? o.bindTo : this, r)
                            }
                        }
                    })), Object.defineProperty(n, e, Object.assign(Object.assign({}, r), O))
                }
            }))
        }), e, o.till || Object, !1), n
    };
}, {
    isPage: false,
    isComponent: false,
    currentFile: 'miniprogram_npm/tdesign-miniprogram/common/src/flatTool.js'
});;
__wxRoute = undefined;
__wxRouteBegin = undefined;
__wxAppCurrentFile__ = undefined;
define("miniprogram_npm/tdesign-miniprogram/common/src/index.js", function(require, module, exports, window, document, frames, self, location, navigator, localStorage, history, Caches, screen, alert, confirm, prompt, XMLHttpRequest, WebSocket, Reporter, webkit, WeixinJSCore) {
    "use strict";
    Object.defineProperty(exports, "__esModule", {
        value: !0
    });
    var e = require("./superComponent");
    Object.keys(e).forEach((function(r) {
        "default" !== r && "__esModule" !== r && (r in exports && exports[r] === e[r] || Object.defineProperty(exports, r, {
            enumerable: !0,
            get: function() {
                return e[r]
            }
        }))
    }));
    var r = require("./flatTool");
    Object.keys(r).forEach((function(e) {
        "default" !== e && "__esModule" !== e && (e in exports && exports[e] === r[e] || Object.defineProperty(exports, e, {
            enumerable: !0,
            get: function() {
                return r[e]
            }
        }))
    }));
    var t = require("./instantiationDecorator");
    Object.keys(t).forEach((function(e) {
        "default" !== e && "__esModule" !== e && (e in exports && exports[e] === t[e] || Object.defineProperty(exports, e, {
            enumerable: !0,
            get: function() {
                return t[e]
            }
        }))
    }));
    var o = require("./control");
    Object.keys(o).forEach((function(e) {
        "default" !== e && "__esModule" !== e && (e in exports && exports[e] === o[e] || Object.defineProperty(exports, e, {
            enumerable: !0,
            get: function() {
                return o[e]
            }
        }))
    }));
}, {
    isPage: false,
    isComponent: false,
    currentFile: 'miniprogram_npm/tdesign-miniprogram/common/src/index.js'
});;
__wxRoute = undefined;
__wxRouteBegin = undefined;
__wxAppCurrentFile__ = undefined;
define("miniprogram_npm/tdesign-miniprogram/common/src/instantiationDecorator.js", function(require, module, exports, window, document, frames, self, location, navigator, localStorage, history, Caches, screen, alert, confirm, prompt, XMLHttpRequest, WebSocket, Reporter, webkit, WeixinJSCore) {
    "use strict";
    require("../../../../@babel/runtime/helpers/Arrayincludes"), Object.defineProperty(exports, "__esModule", {
        value: !0
    }), exports.wxComponent = exports.toComponent = void 0;
    var e = require("../../../../@babel/runtime/helpers/createClass"),
        t = require("../../../../@babel/runtime/helpers/classCallCheck"),
        r = require("../../../../@babel/runtime/helpers/possibleConstructorReturn"),
        n = require("../../../../@babel/runtime/helpers/getPrototypeOf"),
        i = require("../../../../@babel/runtime/helpers/inherits"),
        o = require("../../../../@babel/runtime/helpers/defineProperty");
    require("../../../../@babel/runtime/helpers/Arrayincludes");
    var a = require("../../../../@babel/runtime/helpers/toConsumableArray"),
        s = require("./flatTool"),
        l = require("../validator"),
        c = require("../version");
    var u = ["Created", "Attached", "Ready", "Moved", "Detached", "Error"].map((function(e) {
            return e.toLowerCase()
        })),
        p = ["properties", "data", "observers", "methods", "behaviors"].concat(a(u), ["relations", "externalClasses", "options", "lifetimes", "pageLifeTimes", "definitionFilter"]),
        f = exports.toComponent = function(e) {
            var t = e.relations,
                r = e.behaviors,
                n = void 0 === r ? [] : r,
                i = e.externalClasses,
                s = void 0 === i ? [] : i;
            e.properties && (Object.keys(e.properties).forEach((function(t) {
                var r = e.properties[t];
                (0, l.isPlainObject)(r) || (r = {
                    type: r
                }), e.properties[t] = r
            })), [{
                key: "ariaHidden",
                type: Boolean
            }, {
                key: "ariaRole",
                type: String
            }, {
                key: "ariaLabel",
                type: String
            }, {
                key: "ariaLabelledby",
                type: String
            }, {
                key: "ariaDescribedby",
                type: String
            }, {
                key: "ariaBusy",
                type: Boolean
            }].forEach((function(t) {
                var r = t.key,
                    n = t.type;
                e.properties[r] = {
                    type: n
                }
            })), e.properties.style = {
                type: String,
                value: ""
            }, e.properties.customStyle = {
                type: String,
                value: ""
            }), e.methods || (e.methods = {}), e.lifetimes || (e.lifetimes = {});
            var c = {};
            if (t) {
                var f = {};
                Object.keys(t).forEach((function(e) {
                    var r = t[e],
                        n = ["parent", "ancestor"].includes(r.type) ? "parent" : "children",
                        i = function(e, t) {
                            return Behavior({
                                created: function() {
                                    var r = this;
                                    Object.defineProperty(this, "$".concat(e), {get: function() {
                                            var n = r.getRelationNodes(t) || [];
                                            return "parent" === e ? n[0] : n
                                        }
                                    })
                                }
                            })
                        }(n, e);
                    f[n] = i
                })), n.push.apply(n, a(Object.keys(f).map((function(e) {
                    return f[e]
                }))))
            }
            if (e.behaviors = a(n), e.externalClasses = ["class"].concat(a(s)), Object.getOwnPropertyNames(e).forEach((function(t) {
                    var r = Object.getOwnPropertyDescriptor(e, t);
                    r && (u.indexOf(t) < 0 && "function" == typeof r.value ? (Object.defineProperty(e.methods, t, r), delete e[t]) : p.indexOf(t) < 0 ? c[t] = r : u.indexOf(t) >= 0 && (e.lifetimes[t] = e[t]))
                })), Object.keys(c).length) {
                var y = e.lifetimes.created,
                    d = e.lifetimes.attached,
                    h = e.controlledProps,
                    b = void 0 === h ? [] : h;
                e.lifetimes.created = function() {
                    for (var e = arguments.length, t = new Array(e), r = 0; r < e; r++) t[r] = arguments[r];
                    Object.defineProperties(this, c), y && y.apply(this, t)
                }, e.lifetimes.attached = function() {
                    for (var e = this, t = arguments.length, r = new Array(t), n = 0; n < t; n++) r[n] = arguments[n];
                    d && d.apply(this, r), b.forEach((function(t) {
                        var r = t.key,
                            n = "default".concat(r.replace(/^(\w)/, (function(e, t) {
                                return t.toUpperCase()
                            }))),
                            i = e.properties;
                        null == i[r] && (e._selfControlled = !0), null == i[r] && null != i[n] && e.setData(o({}, r, i[n]))
                    }))
                }, e.methods._trigger = function(e, t, r) {
                    var n = b.find((function(t) {
                        return t.event === e
                    }));
                    if (n) {
                        var i = n.key;
                        this._selfControlled && this.setData(o({}, i, t[i]))
                    }
                    this.triggerEvent(e, t, r)
                }
            }
            return e
        };
    exports.wxComponent = function() {
        return function(o) {
            var a = new(function(o) {
                function a() {
                    return t(this, a), e = this, o = arguments, i = n(i = a), r(e, function() {
                        if ("undefined" == typeof Reflect || !Reflect.construct) return !1;
                        if (Reflect.construct.sham) return !1;
                        if ("function" == typeof Proxy) return !0;
                        try {
                            return !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {})))
                        } catch (e) {
                            return !1
                        }
                    }() ? Reflect.construct(i, o || [], n(e).constructor) : i.apply(e, o));
                    var e, i, o
                }
                return i(a, o), e(a)
            }(o));
            a.options = a.options || {}, (0, c.canUseVirtualHost)() && (a.options.virtualHost = !0);
            var l = f((0, s.toObject)(a));
            Component(l)
        }
    };
}, {
    isPage: false,
    isComponent: false,
    currentFile: 'miniprogram_npm/tdesign-miniprogram/common/src/instantiationDecorator.js'
});;
__wxRoute = undefined;
__wxRouteBegin = undefined;
__wxAppCurrentFile__ = undefined;
define("miniprogram_npm/tdesign-miniprogram/common/src/superComponent.js", function(require, module, exports, window, document, frames, self, location, navigator, localStorage, history, Caches, screen, alert, confirm, prompt, XMLHttpRequest, WebSocket, Reporter, webkit, WeixinJSCore) {
    "use strict";
    Object.defineProperty(exports, "__esModule", {
        value: !0
    }), exports.SuperComponent = void 0;
    var e = require("../../../../@babel/runtime/helpers/createClass"),
        r = require("../../../../@babel/runtime/helpers/classCallCheck");
    exports.SuperComponent = e((function e() {
        r(this, e), this.app = getApp()
    }));
}, {
    isPage: false,
    isComponent: false,
    currentFile: 'miniprogram_npm/tdesign-miniprogram/common/src/superComponent.js'
});;
__wxRoute = undefined;
__wxRouteBegin = undefined;
__wxAppCurrentFile__ = undefined;
define("miniprogram_npm/tdesign-miniprogram/common/utils.js", function(require, module, exports, window, document, frames, self, location, navigator, localStorage, history, Caches, screen, alert, confirm, prompt, XMLHttpRequest, WebSocket, Reporter, webkit, WeixinJSCore) {
    "use strict";
    require("../../../@babel/runtime/helpers/Arrayincludes"), Object.defineProperty(exports, "__esModule", {
        value: !0
    }), exports.unitConvert = exports.uniqueFactory = exports.toCamel = exports.throttle = exports.systemInfo = exports.styles = exports.setIcon = exports.rpx2px = exports.nextTick = exports.isOverSize = exports.isIOS = exports.getTreeDepth = exports.getRect = exports.getInstance = exports.getCurrentPage = exports.getCharacterLength = exports.getAnimationFrame = exports.deviceInfo = exports.debounce = exports.classNames = exports.chunk = exports.calcIcon = exports.appBaseInfo = exports.addUnit = void 0;
    var e = require("../../../@babel/runtime/helpers/defineProperty");
    require("../../../@babel/runtime/helpers/Arrayincludes");
    var t = require("../../../@babel/runtime/helpers/toConsumableArray"),
        r = require("../../../@babel/runtime/helpers/typeof"),
        n = require("./config"),
        o = require("./validator"),
        a = require("./wechat"),
        i = exports.systemInfo = (0, a.getWindowInfo)(),
        c = (exports.appBaseInfo = (0, a.getAppBaseInfo)(), exports.deviceInfo = (0, a.getDeviceInfo)()),
        s = (exports.debounce = function(e) {
            var t, r = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 500;
            return function() {
                for (var n = this, o = arguments.length, a = new Array(o), i = 0; i < o; i++) a[i] = arguments[i];
                t && clearTimeout(t), t = setTimeout((function() {
                    e.apply(n, a)
                }), r)
            }
        }, exports.throttle = function(e) {
            var t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 100,
                r = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
                n = 0,
                o = null;
            return r || (r = {
                    leading: !0
                }),
                function() {
                    var a = Date.now();
                    n || r.leading || (n = a);
                    for (var i = arguments.length, c = new Array(i), s = 0; s < i; s++) c[s] = arguments[s];
                    t - (a - n) <= 0 && (o && (clearTimeout(o), o = null), n = a, e.apply(this, c))
                }
        }, exports.classNames = function() {
            for (var e = {}.hasOwnProperty, n = [], o = arguments.length, a = new Array(o), i = 0; i < o; i++) a[i] = arguments[i];
            return a.forEach((function(o) {
                if (o) {
                    var a = r(o);
                    if ("string" === a || "number" === a) n.push(o);
                    else if (Array.isArray(o) && o.length) {
                        var i = s.apply(void 0, t(o));
                        i && n.push(i)
                    } else if ("object" === a)
                        for (var c in o) e.call(o, c) && o[c] && n.push(c)
                }
            })), n.join(" ")
        }),
        u = (exports.styles = function(e) {
            return Object.keys(e).map((function(t) {
                return "".concat(t, ": ").concat(e[t])
            })).join("; ")
        }, exports.getAnimationFrame = function(e, t) {
            return e.createSelectorQuery().selectViewport().boundingClientRect().exec((function() {
                t()
            }))
        }, exports.getRect = function(e, t) {
            var r = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
            return new Promise((function(n, o) {
                e.createSelectorQuery()[r ? "selectAll" : "select"](t).boundingClientRect((function(e) {
                    e ? n(e) : o(e)
                })).exec()
            }))
        }, exports.getTreeDepth = function(e, t) {
            return e.reduce((function(e, r) {
                return r[null != t ? t : "children"] && r[null != t ? t : "children"].length > 0 ? Math.max(e, u(r[null != t ? t : "children"], t) + 1) : Math.max(e, 1)
            }), 0)
        });
    exports.isIOS = function() {
        var e;
        return !!((null === (e = null == c ? void 0 : c.system) || void 0 === e ? void 0 : e.toLowerCase().search("ios")) + 1)
    }, exports.addUnit = function(e) {
        if ((0, o.isDef)(e)) return e = String(e), (0, o.isNumber)(e) ? "".concat(e, "px") : e
    }, exports.getCharacterLength = function(e, t, r) {
        var n = String(null != t ? t : "");
        if (0 === n.length) return {
            length: 0,
            characters: ""
        };
        if ("maxcharacter" === e) {
            for (var o = 0, a = 0; a < n.length; a += 1) {
                var i;
                if (o + (i = n.charCodeAt(a) > 127 || 94 === n.charCodeAt(a) ? 2 : 1) > r) return {
                    length: o,
                    characters: n.slice(0, a)
                };
                o += i
            }
            return {
                length: o,
                characters: n
            }
        }
        if ("maxlength" === e) {
            var c = n.length > r ? r : n.length;
            return {
                length: c,
                characters: n.slice(0, c)
            }
        }
        return {
            length: n.length,
            characters: n
        }
    }, exports.chunk = function(e, t) {
        return Array.from({
            length: Math.ceil(e.length / t)
        }, (function(r, n) {
            return e.slice(n * t, n * t + t)
        }))
    }, exports.getInstance = function(e, t) {
        if (!e) {
            var r = getCurrentPages(),
                n = r[r.length - 1];
            e = n.$$basePage || n
        }
        return (e ? e.selectComponent(t) : null) || (console.warn("未找到组件,请检查selector是否正确"), null)
    }, exports.unitConvert = function(e) {
        var t;
        return "string" == typeof e ? e.includes("rpx") ? parseInt(e, 10) * (null !== (t = null == i ? void 0 : i.screenWidth) && void 0 !== t ? t : 750) / 750 : parseInt(e, 10) : null != e ? e : 0
    }, exports.setIcon = function(t, n, o) {
        return n ? "string" == typeof n ? e(e({}, "".concat(t, "Name"), n), "".concat(t, "Data"), {}) : "object" == r(n) ? e(e({}, "".concat(t, "Name"), ""), "".concat(t, "Data"), n) : e(e({}, "".concat(t, "Name"), o), "".concat(t, "Data"), {}) : e(e({}, "".concat(t, "Name"), ""), "".concat(t, "Data"), {})
    }, exports.toCamel = function(e) {
        return e.replace(/-(\w)/g, (function(e, t) {
            return t.toUpperCase()
        }))
    }, exports.getCurrentPage = function() {
        var e = getCurrentPages();
        return e[e.length - 1]
    }, exports.uniqueFactory = function(e) {
        var t = 0;
        return function() {
            var r = "".concat(n.prefix, "_").concat(e, "_").concat(t);
            return t += 1, r
        }
    }, exports.calcIcon = function(e, t) {
        return e && ((0, o.isBoolean)(e) && t || (0, o.isString)(e)) ? {
            name: (0, o.isBoolean)(e) ? t : e
        } : (0, o.isObject)(e) ? e : null
    }, exports.isOverSize = function(e, t) {
        var r;
        if (!t) return !1;
        var n = {
            B: 1,
            KB: 1e3,
            MB: 1e6,
            GB: 1e9
        };
        return e > ("number" == typeof t ? 1e3 * t : (null == t ? void 0 : t.size) * n[null !== (r = null == t ? void 0 : t.unit) && void 0 !== r ? r : "KB"])
    }, exports.rpx2px = function(e) {
        return Math.floor(i.windowWidth * e / 750)
    }, exports.nextTick = function() {
        return new Promise((function(e) {
            wx.nextTick((function() {
                e()
            }))
        }))
    };
}, {
    isPage: false,
    isComponent: false,
    currentFile: 'miniprogram_npm/tdesign-miniprogram/common/utils.js'
});;
__wxRoute = undefined;
__wxRouteBegin = undefined;
__wxAppCurrentFile__ = undefined;
define("miniprogram_npm/tdesign-miniprogram/common/validator.js", function(require, module, exports, window, document, frames, self, location, navigator, localStorage, history, Caches, screen, alert, confirm, prompt, XMLHttpRequest, WebSocket, Reporter, webkit, WeixinJSCore) {
    "use strict";
    Object.defineProperty(exports, "__esModule", {
        value: !0
    }), exports.isBoolean = function(t) {
        return "boolean" == typeof t
    }, exports.isDef = function(t) {
        return !n(t) && !e(t)
    }, exports.isFunction = function(t) {
        return "function" == typeof t
    }, exports.isNull = void 0, exports.isNumber = function(t) {
        return "number" == typeof t || /^-?\d+(\.\d+)?$/.test(t)
    }, exports.isObject = function(e) {
        var n = t(e);
        return null !== e && ("object" === n || "function" === n)
    }, exports.isPlainObject = function(e) {
        return null !== e && "object" == t(e) && "[object Object]" === Object.prototype.toString.call(e)
    }, exports.isUndefined = exports.isString = void 0;
    var t = require("../../../@babel/runtime/helpers/typeof");
    exports.isString = function(t) {
        return "string" == typeof t
    };
    var e = exports.isNull = function(t) {
            return null === t
        },
        n = exports.isUndefined = function(t) {
            return void 0 === t
        };
}, {
    isPage: false,
    isComponent: false,
    currentFile: 'miniprogram_npm/tdesign-miniprogram/common/validator.js'
});;
__wxRoute = undefined;
__wxRouteBegin = undefined;
__wxAppCurrentFile__ = undefined;
define("miniprogram_npm/tdesign-miniprogram/common/version.js", function(require, module, exports, window, document, frames, self, location, navigator, localStorage, history, Caches, screen, alert, confirm, prompt, XMLHttpRequest, WebSocket, Reporter, webkit, WeixinJSCore) {
    "use strict";
    Object.defineProperty(exports, "__esModule", {
        value: !0
    }), exports.canIUseFormFieldButton = function() {
        return n("2.10.3")
    }, exports.canUseProxyScrollView = function() {
        return n("2.19.2")
    }, exports.canUseVirtualHost = function() {
        return n("2.19.2")
    }, exports.compareVersion = t;
    var r, e = require("./wechat");

    function t(r, e) {
        r = r.split("."), e = e.split(".");
        for (var t = Math.max(r.length, e.length); r.length < t;) r.push("0");
        for (; e.length < t;) e.push("0");
        for (var n = 0; n < t; n += 1) {
            var o = parseInt(r[n], 10),
                s = parseInt(e[n], 10);
            if (o > s) return 1;
            if (o < s) return -1
        }
        return 0
    }

    function n(n) {
        return t((null == r && (r = (0, e.getAppBaseInfo)()), r).SDKVersion, n) >= 0
    }
}, {
    isPage: false,
    isComponent: false,
    currentFile: 'miniprogram_npm/tdesign-miniprogram/common/version.js'
});;
__wxRoute = undefined;
__wxRouteBegin = undefined;
__wxAppCurrentFile__ = undefined;
define("miniprogram_npm/tdesign-miniprogram/common/wechat.js", function(require, module, exports, window, document, frames, self, location, navigator, localStorage, history, Caches, screen, alert, confirm, prompt, XMLHttpRequest, WebSocket, Reporter, webkit, WeixinJSCore) {
    "use strict";
    Object.defineProperty(exports, "__esModule", {
        value: !0
    }), exports.getWindowInfo = exports.getObserver = exports.getDeviceInfo = exports.getAppBaseInfo = void 0;
    exports.getObserver = function(e, t) {
        return new Promise((function(n) {
            e.createIntersectionObserver(e).relativeToViewport().observe(t, (function(e) {
                n(e)
            }))
        }))
    }, exports.getWindowInfo = function() {
        return wx.getWindowInfo && wx.getWindowInfo() || wx.getSystemInfoSync()
    }, exports.getAppBaseInfo = function() {
        return wx.getAppBaseInfo && wx.getAppBaseInfo() || wx.getSystemInfoSync()
    }, exports.getDeviceInfo = function() {
        return wx.getDeviceInfo && wx.getDeviceInfo() || wx.getSystemInfoSync()
    };
}, {
    isPage: false,
    isComponent: false,
    currentFile: 'miniprogram_npm/tdesign-miniprogram/common/wechat.js'
});;
__wxRoute = undefined;
__wxRouteBegin = undefined;
__wxAppCurrentFile__ = undefined;
define("miniprogram_npm/tdesign-miniprogram/icon/props.js", function(require, module, exports, window, document, frames, self, location, navigator, localStorage, history, Caches, screen, alert, confirm, prompt, XMLHttpRequest, WebSocket, Reporter, webkit, WeixinJSCore) {
    "use strict";
    Object.defineProperty(exports, "__esModule", {
        value: !0
    }), exports.default = void 0;
    var e = {
        color: {
            type: String,
            value: ""
        },
        name: {
            type: String,
            value: "",
            required: !0
        },
        prefix: {
            type: String,
            value: ""
        },
        size: {
            type: null
        }
    };
    exports.default = e;
}, {
    isPage: false,
    isComponent: false,
    currentFile: 'miniprogram_npm/tdesign-miniprogram/icon/props.js'
});;
__wxRoute = undefined;
__wxRouteBegin = undefined;
__wxAppCurrentFile__ = undefined;
define("miniprogram_npm/tdesign-miniprogram/miniprogram_npm/tslib/index.js", function(require, module, exports, window, document, frames, self, location, navigator, localStorage, history, Caches, screen, alert, confirm, prompt, XMLHttpRequest, WebSocket, Reporter, webkit, WeixinJSCore) {
    "use strict";
    var e, t, r, n, o, i, a, c, u, f, s, l, p, y, d, b, h, v, w, _, m, j, g, O, P, S, E, x, T, I, R, k, D = require("../../../../@babel/runtime/helpers/typeof");
    ! function(e) {
        var t = "object" == ("undefined" == typeof global ? "undefined" : D(global)) ? global : "object" == ("undefined" == typeof self ? "undefined" : D(self)) ? self : "object" == D(this) ? this : {};

        function r(e, r) {
            return e !== t && ("function" == typeof Object.create ? Object.defineProperty(e, "__esModule", {
                    value: !0
                }) : e.__esModule = !0),
                function(t, n) {
                    return e[t] = r ? r(t, n) : n
                }
        }
        "function" == typeof define && define.amd ? define("tslib", ["exports"], (function(n) {
            e(r(t, r(n)))
        })) : "object" == ("undefined" == typeof module ? "undefined" : D(module)) && "object" == D(module.exports) ? e(r(t, r(module.exports))) : e(r(t))
    }((function(A) {
        var C = Object.setPrototypeOf || {
            __proto__: []
        }
        instanceof Array && function(e, t) {
            e.__proto__ = t
        } || function(e, t) {
            for (var r in t) Object.prototype.hasOwnProperty.call(t, r) && (e[r] = t[r])
        };
        e = function(e, t) {
            if ("function" != typeof t && null !== t) throw new TypeError("Class extends value " + String(t) + " is not a constructor or null");

            function r() {
                this.constructor = e
            }
            C(e, t), e.prototype = null === t ? Object.create(t) : (r.prototype = t.prototype, new r)
        }, t = Object.assign || function(e) {
            for (var t, r = 1, n = arguments.length; r < n; r++)
                for (var o in t = arguments[r]) Object.prototype.hasOwnProperty.call(t, o) && (e[o] = t[o]);
            return e
        }, r = function(e, t) {
            var r = {};
            for (var n in e) Object.prototype.hasOwnProperty.call(e, n) && t.indexOf(n) < 0 && (r[n] = e[n]);
            if (null != e && "function" == typeof Object.getOwnPropertySymbols) {
                var o = 0;
                for (n = Object.getOwnPropertySymbols(e); o < n.length; o++) t.indexOf(n[o]) < 0 && Object.prototype.propertyIsEnumerable.call(e, n[o]) && (r[n[o]] = e[n[o]])
            }
            return r
        }, n = function(e, t, r, n) {
            var o, i = arguments.length,
                a = i < 3 ? t : null === n ? n = Object.getOwnPropertyDescriptor(t, r) : n;
            if ("object" == ("undefined" == typeof Reflect ? "undefined" : D(Reflect)) && "function" == typeof Reflect.decorate) a = Reflect.decorate(e, t, r, n);
            else
                for (var c = e.length - 1; c >= 0; c--)(o = e[c]) && (a = (i < 3 ? o(a) : i > 3 ? o(t, r, a) : o(t, r)) || a);
            return i > 3 && a && Object.defineProperty(t, r, a), a
        }, o = function(e, t) {
            return function(r, n) {
                t(r, n, e)
            }
        }, i = function(e, t, r, n, o, i) {
            function a(e) {
                if (void 0 !== e && "function" != typeof e) throw new TypeError("Function expected");
                return e
            }
            for (var c, u = n.kind, f = "getter" === u ? "get" : "setter" === u ? "set" : "value", s = !t && e ? n.static ? e : e.prototype : null, l = t || (s ? Object.getOwnPropertyDescriptor(s, n.name) : {}), p = !1, y = r.length - 1; y >= 0; y--) {
                var d = {};
                for (var b in n) d[b] = "access" === b ? {} : n[b];
                for (var b in n.access) d.access[b] = n.access[b];
                d.addInitializer = function(e) {
                    if (p) throw new TypeError("Cannot add initializers after decoration has completed");
                    i.push(a(e || null))
                };
                var h = (0, r[y])("accessor" === u ? {get: l.get,
                    set: l.set
                } : l[f], d);
                if ("accessor" === u) {
                    if (void 0 === h) continue;
                    if (null === h || "object" != D(h)) throw new TypeError("Object expected");
                    (c = a(h.get)) && (l.get = c), (c = a(h.set)) && (l.set = c), (c = a(h.init)) && o.unshift(c)
                } else(c = a(h)) && ("field" === u ? o.unshift(c) : l[f] = c)
            }
            s && Object.defineProperty(s, n.name, l), p = !0
        }, a = function(e, t, r) {
            for (var n = arguments.length > 2, o = 0; o < t.length; o++) r = n ? t[o].call(e, r) : t[o].call(e);
            return n ? r : void 0
        }, c = function(e) {
            return "symbol" == D(e) ? e : "".concat(e)
        }, u = function(e, t, r) {
            return "symbol" == D(t) && (t = t.description ? "[".concat(t.description, "]") : ""), Object.defineProperty(e, "name", {
                configurable: !0,
                value: r ? "".concat(r, " ", t) : t
            })
        }, f = function(e, t) {
            if ("object" == ("undefined" == typeof Reflect ? "undefined" : D(Reflect)) && "function" == typeof Reflect.metadata) return Reflect.metadata(e, t)
        }, s = function(e, t, r, n) {
            return new(r || (r = Promise))((function(o, i) {
                function a(e) {
                    try {
                        u(n.next(e))
                    } catch (e) {
                        i(e)
                    }
                }

                function c(e) {
                    try {
                        u(n.throw(e))
                    } catch (e) {
                        i(e)
                    }
                }

                function u(e) {
                    var t;
                    e.done ? o(e.value) : (t = e.value, t instanceof r ? t : new r((function(e) {
                        e(t)
                    }))).then(a, c)
                }
                u((n = n.apply(e, t || [])).next())
            }))
        }, l = function(e, t) {
            var r, n, o, i = {
                    label: 0,
                    sent: function() {
                        if (1 & o[0]) throw o[1];
                        return o[1]
                    },
                    trys: [],
                    ops: []
                },
                a = Object.create(("function" == typeof Iterator ? Iterator : Object).prototype);
            return a.next = c(0), a.throw = c(1), a.return = c(2), "function" == typeof Symbol && (a[Symbol.iterator] = function() {
                return this
            }), a;

            function c(c) {
                return function(u) {
                    return function(c) {
                        if (r) throw new TypeError("Generator is already executing.");
                        for (; a && (a = 0, c[0] && (i = 0)), i;) try {
                            if (r = 1, n && (o = 2 & c[0] ? n.return : c[0] ? n.throw || ((o = n.return) && o.call(n), 0) : n.next) && !(o = o.call(n, c[1])).done) return o;
                            switch (n = 0, o && (c = [2 & c[0], o.value]), c[0]) {
                                case 0:
                                case 1:
                                    o = c;
                                    break;
                                case 4:
                                    return i.label++, {
                                        value: c[1],
                                        done: !1
                                    };
                                case 5:
                                    i.label++, n = c[1], c = [0];
                                    continue;
                                case 7:
                                    c = i.ops.pop(), i.trys.pop();
                                    continue;
                                default:
                                    if (!((o = (o = i.trys).length > 0 && o[o.length - 1]) || 6 !== c[0] && 2 !== c[0])) {
                                        i = 0;
                                        continue
                                    }
                                    if (3 === c[0] && (!o || c[1] > o[0] && c[1] < o[3])) {
                                        i.label = c[1];
                                        break
                                    }
                                    if (6 === c[0] && i.label < o[1]) {
                                        i.label = o[1], o = c;
                                        break
                                    }
                                    if (o && i.label < o[2]) {
                                        i.label = o[2], i.ops.push(c);
                                        break
                                    }
                                    o[2] && i.ops.pop(), i.trys.pop();
                                    continue
                            }
                            c = t.call(e, i)
                        } catch (e) {
                            c = [6, e], n = 0
                        } finally {
                            r = o = 0
                        }
                        if (5 & c[0]) throw c[1];
                        return {
                            value: c[0] ? c[1] : void 0,
                            done: !0
                        }
                    }([c, u])
                }
            }
        }, p = function(e, t) {
            for (var r in e) "default" === r || Object.prototype.hasOwnProperty.call(t, r) || T(t, e, r)
        }, T = Object.create ? function(e, t, r, n) {
            void 0 === n && (n = r);
            var o = Object.getOwnPropertyDescriptor(t, r);
            o && !("get" in o ? !t.__esModule : o.writable || o.configurable) || (o = {
                enumerable: !0,
                get: function() {
                    return t[r]
                }
            }), Object.defineProperty(e, n, o)
        } : function(e, t, r, n) {
            void 0 === n && (n = r), e[n] = t[r]
        }, y = function(e) {
            var t = "function" == typeof Symbol && Symbol.iterator,
                r = t && e[t],
                n = 0;
            if (r) return r.call(e);
            if (e && "number" == typeof e.length) return {
                next: function() {
                    return e && n >= e.length && (e = void 0), {
                        value: e && e[n++],
                        done: !e
                    }
                }
            };
            throw new TypeError(t ? "Object is not iterable." : "Symbol.iterator is not defined.")
        }, d = function(e, t) {
            var r = "function" == typeof Symbol && e[Symbol.iterator];
            if (!r) return e;
            var n, o, i = r.call(e),
                a = [];
            try {
                for (;
                    (void 0 === t || t-- > 0) && !(n = i.next()).done;) a.push(n.value)
            } catch (e) {
                o = {
                    error: e
                }
            } finally {
                try {
                    n && !n.done && (r = i.return) && r.call(i)
                } finally {
                    if (o) throw o.error
                }
            }
            return a
        }, b = function() {
            for (var e = [], t = 0; t < arguments.length; t++) e = e.concat(d(arguments[t]));
            return e
        }, h = function() {
            for (var e = 0, t = 0, r = arguments.length; t < r; t++) e += arguments[t].length;
            var n = Array(e),
                o = 0;
            for (t = 0; t < r; t++)
                for (var i = arguments[t], a = 0, c = i.length; a < c; a++, o++) n[o] = i[a];
            return n
        }, v = function(e, t, r) {
            if (r || 2 === arguments.length)
                for (var n, o = 0, i = t.length; o < i; o++) !n && o in t || (n || (n = Array.prototype.slice.call(t, 0, o)), n[o] = t[o]);
            return e.concat(n || Array.prototype.slice.call(t))
        }, w = function(e) {
            return this instanceof w ? (this.v = e, this) : new w(e)
        }, _ = function(e, t, r) {
            if (!Symbol.asyncIterator) throw new TypeError("Symbol.asyncIterator is not defined.");
            var n, o = r.apply(e, t || []),
                i = [];
            return n = Object.create(("function" == typeof AsyncIterator ? AsyncIterator : Object).prototype), a("next"), a("throw"), a("return", (function(e) {
                return function(t) {
                    return Promise.resolve(t).then(e, f)
                }
            })), n[Symbol.asyncIterator] = function() {
                return this
            }, n;

            function a(e, t) {
                o[e] && (n[e] = function(t) {
                    return new Promise((function(r, n) {
                        i.push([e, t, r, n]) > 1 || c(e, t)
                    }))
                }, t && (n[e] = t(n[e])))
            }

            function c(e, t) {
                try {
                    (r = o[e](t)).value instanceof w ? Promise.resolve(r.value.v).then(u, f) : s(i[0][2], r)
                } catch (e) {
                    s(i[0][3], e)
                }
                var r
            }

            function u(e) {
                c("next", e)
            }

            function f(e) {
                c("throw", e)
            }

            function s(e, t) {
                e(t), i.shift(), i.length && c(i[0][0], i[0][1])
            }
        }, m = function(e) {
            var t, r;
            return t = {}, n("next"), n("throw", (function(e) {
                throw e
            })), n("return"), t[Symbol.iterator] = function() {
                return this
            }, t;

            function n(n, o) {
                t[n] = e[n] ? function(t) {
                    return (r = !r) ? {
                        value: w(e[n](t)),
                        done: !1
                    } : o ? o(t) : t
                } : o
            }
        }, j = function(e) {
            if (!Symbol.asyncIterator) throw new TypeError("Symbol.asyncIterator is not defined.");
            var t, r = e[Symbol.asyncIterator];
            return r ? r.call(e) : (e = y(e), t = {}, n("next"), n("throw"), n("return"), t[Symbol.asyncIterator] = function() {
                return this
            }, t);

            function n(r) {
                t[r] = e[r] && function(t) {
                    return new Promise((function(n, o) {
                        ! function(e, t, r, n) {
                            Promise.resolve(n).then((function(t) {
                                e({
                                    value: t,
                                    done: r
                                })
                            }), t)
                        }(n, o, (t = e[r](t)).done, t.value)
                    }))
                }
            }
        }, g = function(e, t) {
            return Object.defineProperty ? Object.defineProperty(e, "raw", {
                value: t
            }) : e.raw = t, e
        };
        var F = Object.create ? function(e, t) {
                Object.defineProperty(e, "default", {
                    enumerable: !0,
                    value: t
                })
            } : function(e, t) {
                e.default = t
            },
            M = function(e) {
                return M = Object.getOwnPropertyNames || function(e) {
                    var t = [];
                    for (var r in e) Object.prototype.hasOwnProperty.call(e, r) && (t[t.length] = r);
                    return t
                }, M(e)
            };
        O = function(e) {
            if (e && e.__esModule) return e;
            var t = {};
            if (null != e)
                for (var r = M(e), n = 0; n < r.length; n++) "default" !== r[n] && T(t, e, r[n]);
            return F(t, e), t
        }, P = function(e) {
            return e && e.__esModule ? e : {
                default: e
            }
        }, S = function(e, t, r, n) {
            if ("a" === r && !n) throw new TypeError("Private accessor was defined without a getter");
            if ("function" == typeof t ? e !== t || !n : !t.has(e)) throw new TypeError("Cannot read private member from an object whose class did not declare it");
            return "m" === r ? n : "a" === r ? n.call(e) : n ? n.value : t.get(e)
        }, E = function(e, t, r, n, o) {
            if ("m" === n) throw new TypeError("Private method is not writable");
            if ("a" === n && !o) throw new TypeError("Private accessor was defined without a setter");
            if ("function" == typeof t ? e !== t || !o : !t.has(e)) throw new TypeError("Cannot write private member to an object whose class did not declare it");
            return "a" === n ? o.call(e, r) : o ? o.value = r : t.set(e, r), r
        }, x = function(e, t) {
            if (null === t || "object" != D(t) && "function" != typeof t) throw new TypeError("Cannot use 'in' operator on non-object");
            return "function" == typeof e ? t === e : e.has(t)
        }, I = function(e, t, r) {
            if (null != t) {
                if ("object" != D(t) && "function" != typeof t) throw new TypeError("Object expected.");
                var n, o;
                if (r) {
                    if (!Symbol.asyncDispose) throw new TypeError("Symbol.asyncDispose is not defined.");
                    n = t[Symbol.asyncDispose]
                }
                if (void 0 === n) {
                    if (!Symbol.dispose) throw new TypeError("Symbol.dispose is not defined.");
                    n = t[Symbol.dispose], r && (o = n)
                }
                if ("function" != typeof n) throw new TypeError("Object not disposable.");
                o && (n = function() {
                    try {
                        o.call(this)
                    } catch (e) {
                        return Promise.reject(e)
                    }
                }), e.stack.push({
                    value: t,
                    dispose: n,
                    async: r
                })
            } else r && e.stack.push({
                async: !0
            });
            return t
        };
        var z = "function" == typeof SuppressedError ? SuppressedError : function(e, t, r) {
            var n = new Error(r);
            return n.name = "SuppressedError", n.error = e, n.suppressed = t, n
        };
        R = function(e) {
            function t(t) {
                e.error = e.hasError ? new z(t, e.error, "An error was suppressed during disposal.") : t, e.hasError = !0
            }
            var r, n = 0;
            return function o() {
                for (; r = e.stack.pop();) try {
                    if (!r.async && 1 === n) return n = 0, e.stack.push(r), Promise.resolve().then(o);
                    if (r.dispose) {
                        var i = r.dispose.call(r.value);
                        if (r.async) return n |= 2, Promise.resolve(i).then(o, (function(e) {
                            return t(e), o()
                        }))
                    } else n |= 1
                } catch (e) {
                    t(e)
                }
                if (1 === n) return e.hasError ? Promise.reject(e.error) : Promise.resolve();
                if (e.hasError) throw e.error
            }()
        }, k = function(e, t) {
            return "string" == typeof e && /^\.\.?\//.test(e) ? e.replace(/\.(tsx)$|((?:\.d)?)((?:\.[^./]+?)?)\.([cm]?)ts$/i, (function(e, r, n, o, i) {
                return r ? t ? ".jsx" : ".js" : !n || o && i ? n + o + "." + i.toLowerCase() + "js" : e
            })) : e
        }, A("__extends", e), A("__assign", t), A("__rest", r), A("__decorate", n), A("__param", o), A("__esDecorate", i), A("__runInitializers", a), A("__propKey", c), A("__setFunctionName", u), A("__metadata", f), A("__awaiter", s), A("__generator", l), A("__exportStar", p), A("__createBinding", T), A("__values", y), A("__read", d), A("__spread", b), A("__spreadArrays", h), A("__spreadArray", v), A("__await", w), A("__asyncGenerator", _), A("__asyncDelegator", m), A("__asyncValues", j), A("__makeTemplateObject", g), A("__importStar", O), A("__importDefault", P), A("__classPrivateFieldGet", S), A("__classPrivateFieldSet", E), A("__classPrivateFieldIn", x), A("__addDisposableResource", I), A("__disposeResources", R), A("__rewriteRelativeImportExtension", k)
    }));
}, {
    isPage: false,
    isComponent: false,
    currentFile: 'miniprogram_npm/tdesign-miniprogram/miniprogram_npm/tslib/index.js'
});;
__wxRoute = undefined;
__wxRouteBegin = undefined;
__wxAppCurrentFile__ = undefined;
define("app.js", function(require, module, exports, window, document, frames, self, location, navigator, localStorage, history, Caches, screen, alert, confirm, prompt, XMLHttpRequest, WebSocket, Reporter, webkit, WeixinJSCore) {
    "use strict";
    var e = require("@babel/runtime/helpers/interopRequireDefault").default,
        o = require("@babel/runtime/helpers/objectSpread2"),
        t = e(require("8D288C0025E27CECEB4EE407F1A52453.js")),
        n = require("68EE835125E27CEC0E88EB5631452453.js");
    App({
        onShow: function() {
            "gulpErrorPlaceHolder" !== t.default && wx.redirectTo({
                url: "/pages/gulp-error/index?gulpError=".concat(t.default)
            }), this.checkOrientation()
        },
        onLaunch: function() {
            var e = this;
            console.log("App Launch"), this.accountReady = (0, n.ensureMiniProgramAccount)().catch((function(e) {
                return console.warn("[account] bootstrap failed", e), null
            })), wx.onWindowResize((function() {
                e.checkOrientation()
            })), setTimeout((function() {
                var e = wx.getFileSystemManager(),
                    o = "".concat(wx.env.USER_DATA_PATH, "/miniprogramLog"),
                    t = ["log1", "log2", "log3", "log4", "log5", "log6"];

                function n() {
                    t.forEach((function(t) {
                        var n = "".concat(o, "/").concat(t);
                        e.access({
                            path: n,
                            success: function() {
                                console.log("".concat(t, " exists"))
                            },
                            fail: function() {
                                console.log("".concat(t, " does not exist, creating it")), e.writeFile({
                                    filePath: n,
                                    data: "",
                                    success: function(e) {
                                        console.log("".concat(t, " created successfully"))
                                    },
                                    fail: function(e) {
                                        console.error("Failed to create ".concat(t), e)
                                    }
                                })
                            }
                        })
                    }))
                }
                e.access({
                    path: o,
                    success: function() {
                        console.log("Directory exists"), n()
                    },
                    fail: function() {
                        console.log("Directory does not exist, creating it"), e.mkdir({
                            dirPath: o,
                            success: function() {
                                console.log("Directory created successfully"), n()
                            },
                            fail: function(e) {
                                console.error("Failed to create directory", e)
                            }
                        })
                    }
                })
            }), 1e3)
        },
        checkOrientation: function() {
            try {
                var e = {};
                if (wx.getDeviceInfo) {
                    var t = wx.getDeviceInfo(),
                        n = wx.getWindowInfo(),
                        c = wx.getAppBaseInfo();
                    e = o(o(o({}, t), n), c)
                } else e = wx.getSystemInfoSync();
                var i = !1;
                if ("pad" === e.deviceType && (i = !0), !i && e.model && e.model.indexOf("iPad") > -1 && (i = !0), !i) {
                    var r = "android" === e.platform || "ios" === e.platform,
                        a = Math.min(e.screenWidth, e.screenHeight);
                    r && a >= 600 && (i = !0)
                }
                var l = e.windowHeight > e.windowWidth;
                i && l && wx.showToast({
                    title: "建议横屏使用以获得更好体验",
                    icon: "none",
                    duration: 3e3
                })
            } catch (e) {
                console.error("Check orientation failed:", e)
            }
        }
    });
}, {
    isPage: false,
    isComponent: false,
    currentFile: 'app.js'
});
require("app.js");;
__wxRoute = "custom-tab-bar/index";
__wxRouteBegin = true;
__wxAppCurrentFile__ = "custom-tab-bar/index.js";
define("custom-tab-bar/index.js", function(require, module, exports, window, document, frames, self, location, navigator, localStorage, history, Caches, screen, alert, confirm, prompt, XMLHttpRequest, WebSocket, Reporter, webkit, WeixinJSCore) {
    "use strict";
    Component({
        data: {
            selected: 0,
            list: [{
                pagePath: "/pages/index/index",
                text: "首页",
                iconPath: "/assets/imgs/icon/home.png"
            }, {
                pagePath: "/pages/workshop/workshop",
                text: "工坊",
                iconPath: "/assets/imgs/icon/workshop-furnace.png"
            }, {
                pagePath: "/pages/me/me",
                text: "我的",
                icon: "user-circle"
            }]
        },
        lifetimes: {
            attached: function() {
                this.syncSelected()
            }
        },
        pageLifetimes: {
            show: function() {
                this.syncSelected()
            }
        },
        methods: {
            syncSelected: function() {
                var t = getCurrentPages(),
                    e = t[t.length - 1];
                if (e) {
                    var a = "/".concat(e.route),
                        s = this.data.list.findIndex((function(t) {
                            return t.pagePath === a
                        }));
                    s >= 0 && s !== this.data.selected && this.setData({
                        selected: s
                    })
                }
            },
            switchTab: function(t) {
                var e = this,
                    a = Number(t.currentTarget.dataset.index),
                    s = this.data.list[a];
                if (s && a !== this.data.selected) {
                    var i = this.data.selected;
                    this.setData({
                        selected: a
                    }), wx.switchTab({
                        url: s.pagePath,
                        fail: function() {
                            return e.setData({
                                selected: i
                            })
                        }
                    })
                }
            }
        }
    });
}, {
    isPage: false,
    isComponent: true,
    currentFile: 'custom-tab-bar/index.js'
});
require("custom-tab-bar/index.js");