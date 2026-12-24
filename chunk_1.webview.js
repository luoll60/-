$gwx_XC_1 = function(_, _v, _n, _p, _s, _wp, _wl, $gwn, $gwl, $gwh, wh, $gstack, $gwrt, gra, grb, TestTest, wfor, _ca, _da, _r, _rz, _o, _oz, _1, _1z, _2, _2z, _m, _mz, nv_getDate, nv_getRegExp, nv_console, nv_parseInt, nv_parseFloat, nv_isNaN, nv_isFinite, nv_decodeURI, nv_decodeURIComponent, nv_encodeURI, nv_encodeURIComponent, $gdc, nv_JSON, _af, _gv, _ai, _grp, _gd, _gapi, $ixc, _ic, _w, _ev, _tsd) {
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
        var z = __WXML_GLOBAL__.ops_set.$gwx_XC_1 || [];

        function gz$gwx_XC_1_1() {
            if (__WXML_GLOBAL__.ops_cached.$gwx_XC_1_1) return __WXML_GLOBAL__.ops_cached.$gwx_XC_1_1
            __WXML_GLOBAL__.ops_cached.$gwx_XC_1_1 = [];
            (function(z) {
                var a = 11;

                function Z(ops) {
                    z.push(ops)
                }
                Z([a, [3, 'pixel-input-wrap outfits-pixel-input '],
                    [
                        [7],
                        [3, 'customClass']
                    ]
                ])
                Z([
                    [7],
                    [3, 'customStyle']
                ])
                Z([3, 'prefix'])
                Z([3, 'onBlur'])
                Z([3, 'onConfirm'])
                Z([3, 'onFocus'])
                Z([3, 'onInput'])
                Z([3, 'pixel-input__field'])
                Z([
                    [7],
                    [3, 'confirmType']
                ])
                Z([
                    [7],
                    [3, 'disabled']
                ])
                Z([
                    [7],
                    [3, 'maxlength']
                ])
                Z([
                    [7],
                    [3, 'password']
                ])
                Z([
                    [7],
                    [3, 'placeholder']
                ])
                Z([3, 'pixel-input__placeholder'])
                Z([
                    [7],
                    [3, 'type']
                ])
                Z([
                    [7],
                    [3, 'value']
                ])
                Z([
                    [2, '&&'],
                    [
                        [7],
                        [3, 'clearable']
                    ],
                    [
                        [7],
                        [3, 'value']
                    ]
                ])
                Z([3, 'onClear'])
                Z([3, 'pixel-input__clear'])
                Z([3, '×'])
                Z([3, 'suffix'])
            })(__WXML_GLOBAL__.ops_cached.$gwx_XC_1_1);
            return __WXML_GLOBAL__.ops_cached.$gwx_XC_1_1
        }

        function gz$gwx_XC_1_2() {
            if (__WXML_GLOBAL__.ops_cached.$gwx_XC_1_2) return __WXML_GLOBAL__.ops_cached.$gwx_XC_1_2
            __WXML_GLOBAL__.ops_cached.$gwx_XC_1_2 = [];
            (function(z) {
                var a = 11;

                function Z(ops) {
                    z.push(ops)
                }
                Z([a, [3, 'pixel-sheet-root '],
                    [
                        [2, '?:'],
                        [
                            [7],
                            [3, 'show']
                        ],
                        [1, 'is-open'],
                        [1, '']
                    ],
                    [3, ' '],
                    [
                        [7],
                        [3, 'customClass']
                    ]
                ])
                Z([
                    [2, '&&'],
                    [
                        [7],
                        [3, 'show']
                    ],
                    [
                        [7],
                        [3, 'overlay']
                    ]
                ])
                Z([3, 'onMaskTap'])
                Z([a, [3, 'pixel-sheet__mask '],
                    [
                        [2, '?:'],
                        [
                            [7],
                            [3, 'maskCloseable']
                        ],
                        [1, 'is-live'],
                        [1, 'is-armed']
                    ]
                ])
                Z([a, [3, 'opacity:'],
                    [
                        [7],
                        [3, 'maskOpacity']
                    ],
                    [3, ';']
                ])
                Z([3, 'noop'])
                Z(z[5])
                Z([a, [3, 'pixel-sheet outfits-pixel-sheet height-'],
                    [
                        [7],
                        [3, 'height']
                    ], z[0][3],
                    [
                        [2, '?:'],
                        [
                            [7],
                            [3, 'round']
                        ],
                        [1, 'is-round'],
                        [1, '']
                    ], z[0][3], z[0][2]
                ])
                Z([
                    [7],
                    [3, 'customStyle']
                ])
                Z([
                    [7],
                    [3, 'showHandle']
                ])
                Z([3, 'pixel-sheet__handle'])
                Z([
                    [2, '||'],
                    [
                        [7],
                        [3, 'title']
                    ],
                    [
                        [7],
                        [3, 'showClose']
                    ]
                ])
                Z([3, 'pixel-sheet__header'])
                Z([3, 'pixel-sheet__title'])
                Z([a, [
                    [7],
                    [3, 'title']
                ]])
                Z([
                    [7],
                    [3, 'showClose']
                ])
                Z([3, 'onClose'])
                Z([3, 'pixel-sheet__close'])
                Z([3, '×'])
                Z([3, 'pixel-sheet__body'])
            })(__WXML_GLOBAL__.ops_cached.$gwx_XC_1_2);
            return __WXML_GLOBAL__.ops_cached.$gwx_XC_1_2
        }
        __WXML_GLOBAL__.ops_set.$gwx_XC_1 = z;
        __WXML_GLOBAL__.ops_init.$gwx_XC_1 = true;
        var x = ['./components/pixel-ui/pixel-input/index.wxml', './components/pixel-ui/pixel-sheet/index.wxml'];
        d_[x[0]] = {}
        var m0 = function(e, s, r, gg) {
            var z = gz$gwx_XC_1_1()
            var c3P = _mz(z, 'view', ['class', 0, 'style', 1], [], e, s, gg)
            var l5P = _n('slot')
            _rz(z, l5P, 'name', 2, e, s, gg)
            _(c3P, l5P)
            var a6P = _mz(z, 'input', ['bindblur', 3, 'bindconfirm', 1, 'bindfocus', 2, 'bindinput', 3, 'class', 4, 'confirmType', 5, 'disabled', 6, 'maxlength', 7, 'password', 8, 'placeholder', 9, 'placeholderClass', 10, 'type', 11, 'value', 12], [], e, s, gg)
            _(c3P, a6P)
            var o4P = _v()
            _(c3P, o4P)
            if (_oz(z, 16, e, s, gg)) {
                o4P.wxVkey = 1
                var t7P = _mz(z, 'view', ['catchtap', 17, 'class', 1], [], e, s, gg)
                var e8P = _oz(z, 19, e, s, gg)
                _(t7P, e8P)
                _(o4P, t7P)
            }
            var b9P = _n('slot')
            _rz(z, b9P, 'name', 20, e, s, gg)
            _(c3P, b9P)
            o4P.wxXCkey = 1
            _(r, c3P)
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
            var z = gz$gwx_XC_1_2()
            var xAQ = _n('view')
            _rz(z, xAQ, 'class', 0, e, s, gg)
            var oBQ = _v()
            _(xAQ, oBQ)
            if (_oz(z, 1, e, s, gg)) {
                oBQ.wxVkey = 1
                var fCQ = _mz(z, 'view', ['catchtap', 2, 'class', 1, 'style', 2], [], e, s, gg)
                _(oBQ, fCQ)
            }
            var cDQ = _mz(z, 'view', ['catchtap', 5, 'catchtouchmove', 1, 'class', 2, 'style', 3], [], e, s, gg)
            var hEQ = _v()
            _(cDQ, hEQ)
            if (_oz(z, 9, e, s, gg)) {
                hEQ.wxVkey = 1
                var cGQ = _n('view')
                _rz(z, cGQ, 'class', 10, e, s, gg)
                _(hEQ, cGQ)
            }
            var oFQ = _v()
            _(cDQ, oFQ)
            if (_oz(z, 11, e, s, gg)) {
                oFQ.wxVkey = 1
                var oHQ = _n('view')
                _rz(z, oHQ, 'class', 12, e, s, gg)
                var aJQ = _n('text')
                _rz(z, aJQ, 'class', 13, e, s, gg)
                var tKQ = _oz(z, 14, e, s, gg)
                _(aJQ, tKQ)
                _(oHQ, aJQ)
                var lIQ = _v()
                _(oHQ, lIQ)
                if (_oz(z, 15, e, s, gg)) {
                    lIQ.wxVkey = 1
                    var eLQ = _mz(z, 'view', ['catchtap', 16, 'class', 1], [], e, s, gg)
                    var bMQ = _oz(z, 18, e, s, gg)
                    _(eLQ, bMQ)
                    _(lIQ, eLQ)
                }
                lIQ.wxXCkey = 1
                _(oFQ, oHQ)
            }
            var oNQ = _n('view')
            _rz(z, oNQ, 'class', 19, e, s, gg)
            var xOQ = _n('slot')
            _(oNQ, xOQ)
            _(cDQ, oNQ)
            hEQ.wxXCkey = 1
            oFQ.wxXCkey = 1
            _(xAQ, cDQ)
            oBQ.wxXCkey = 1
            _(r, xAQ)
            return r
        }
        e_[x[1]] = {
            f: m1,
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
                g = "$gwx_XC_1";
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
if (__vd_version_info__.delayedGwx || false) $gwx_XC_1();
if (__vd_version_info__.delayedGwx) __wxAppCode__['components/pixel-ui/pixel-input/index.wxml'] = [$gwx_XC_1, './components/pixel-ui/pixel-input/index.wxml'];
else __wxAppCode__['components/pixel-ui/pixel-input/index.wxml'] = $gwx_XC_1('./components/pixel-ui/pixel-input/index.wxml');
if (__vd_version_info__.delayedGwx) __wxAppCode__['components/pixel-ui/pixel-sheet/index.wxml'] = [$gwx_XC_1, './components/pixel-ui/pixel-sheet/index.wxml'];
else __wxAppCode__['components/pixel-ui/pixel-sheet/index.wxml'] = $gwx_XC_1('./components/pixel-ui/pixel-sheet/index.wxml');

var noCss = typeof __vd_version_info__ !== 'undefined' && __vd_version_info__.noCss === true;
if (!noCss) {
    __wxAppCode__['components/pixel-ui/pixel-input/index.wxss'] = setCssToHead([".", [1], "outfits-pixel-input,.", [1], "pixel-input-wrap{-webkit-align-items:center;align-items:center;background:var(--outfits-panel-strong);border:", [0, 1], " solid var(--outfits-border);border-radius:var(--outfits-radius-md);box-shadow:inset 0 ", [0, 1], " 0 hsla(0,0%,100%,.18);box-sizing:border-box;display:-webkit-flex;display:flex;gap:", [0, 12], ";min-height:", [0, 72], ";padding:0 ", [0, 20], "}\n.", [1], "pixel-input__field{color:var(--outfits-text);-webkit-flex:1;flex:1;font-size:", [0, 26], ";height:", [0, 72], ";min-width:0}\n.", [1], "pixel-input__placeholder{color:var(--outfits-muted);opacity:.86}\n.", [1], "pixel-input__clear{background:rgba(74,46,34,.08);border-radius:50%;color:var(--outfits-muted);font-size:", [0, 28], ";height:", [0, 36], ";line-height:", [0, 34], ";text-align:center;width:", [0, 36], "}\n", ], undefined, {
        path: "./components/pixel-ui/pixel-input/index.wxss"
    });
    __wxAppCode__['components/pixel-ui/pixel-sheet/index.wxss'] = setCssToHead([".", [1], "pixel-sheet-root{position:fixed;top:0;z-index:1000}\n.", [1], "pixel-sheet-root,.", [1], "pixel-sheet__mask{bottom:0;left:0;pointer-events:none;right:0}\n.", [1], "pixel-sheet__mask{background:rgba(20,12,9,.38);opacity:0;position:absolute;top:26vh;transition:opacity .2s ease}\n.", [1], "pixel-sheet__mask.", [1], "is-armed,.", [1], "pixel-sheet__mask.", [1], "is-live{opacity:1;pointer-events:auto}\n.", [1], "pixel-sheet{background:#faedcd;border:", [0, 1], " solid rgba(26,15,10,.18);border-bottom:none;bottom:0;box-shadow:0 ", [0, -16], " ", [0, 40], " rgba(68,39,26,.22);box-sizing:border-box;color:#2d1b14;display:-webkit-flex;display:flex;-webkit-flex-direction:column;flex-direction:column;left:0;padding-bottom:calc(", [0, 16], " + env(safe-area-inset-bottom));pointer-events:none;position:absolute;right:0;-webkit-transform:translate3d(0,110%,0);transform:translate3d(0,110%,0);transition:-webkit-transform .24s ease;transition:transform .24s ease;transition:transform .24s ease,-webkit-transform .24s ease;z-index:2}\n.", [1], "pixel-sheet.", [1], "is-open{pointer-events:auto;-webkit-transform:translate3d(0,0,0);transform:translate3d(0,0,0)}\n.", [1], "pixel-sheet.", [1], "is-round{border-top-left-radius:", [0, 36], ";border-top-right-radius:", [0, 36], "}\n.", [1], "pixel-sheet.", [1], "height-half{height:55vh}\n.", [1], "pixel-sheet.", [1], "height-catalog{height:68vh}\n.", [1], "pixel-sheet.", [1], "height-tall{height:78vh}\n.", [1], "pixel-sheet.", [1], "height-auto{max-height:80vh}\n.", [1], "pixel-sheet__handle{background:rgba(74,46,34,.2);border-radius:", [0, 999], ";-webkit-flex-shrink:0;flex-shrink:0;height:", [0, 8], ";margin:", [0, 14], " auto ", [0, 8], ";width:", [0, 72], "}\n.", [1], "pixel-sheet__header{-webkit-align-items:center;align-items:center;display:-webkit-flex;display:flex;-webkit-flex-shrink:0;flex-shrink:0;-webkit-justify-content:space-between;justify-content:space-between;padding:", [0, 8], " ", [0, 28], " ", [0, 16], "}\n.", [1], "pixel-sheet__title{color:#2d1b14;font-size:", [0, 30], ";font-weight:700}\n.", [1], "pixel-sheet__close{background:rgba(74,46,34,.08);border-radius:50%;color:#7a5842;font-size:", [0, 36], ";height:", [0, 56], ";line-height:", [0, 52], ";text-align:center;width:", [0, 56], "}\n.", [1], "pixel-sheet__body{display:-webkit-flex;display:flex;-webkit-flex:1;flex:1;-webkit-flex-direction:column;flex-direction:column;min-height:0;overflow:hidden}\n@media (prefers-color-scheme:dark){.", [1], "pixel-sheet{background:#2d1b14;border-color:hsla(30,53%,64%,.35)}\n.", [1], "pixel-sheet,.", [1], "pixel-sheet__title{color:#faedcd}\n.", [1], "pixel-sheet__close{background:hsla(30,53%,64%,.12);color:#d4a373}\n}", ], undefined, {
        path: "./components/pixel-ui/pixel-sheet/index.wxss"
    });
}