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
                Z([3, 'noop'])
                Z(z[2])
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
                Z([
                    [7],
                    [3, 'showClose']
                ])
            })(__WXML_GLOBAL__.ops_cached.$gwx_XC_1_2);
            return __WXML_GLOBAL__.ops_cached.$gwx_XC_1_2
        }
        __WXML_GLOBAL__.ops_set.$gwx_XC_1 = z;
        __WXML_GLOBAL__.ops_init.$gwx_XC_1 = true;
        var x = ['./components/pixel-ui/pixel-input/index.wxml', './components/pixel-ui/pixel-sheet/index.wxml'];
        d_[x[0]] = {}
        var m0 = function(e, s, r, gg) {
            var z = gz$gwx_XC_1_1()
            var tIE = _mz(z, 'view', ['class', 0, 'style', 1], [], e, s, gg)
            var bKE = _n('slot')
            _rz(z, bKE, 'name', 2, e, s, gg)
            _(tIE, bKE)
            var eJE = _v()
            _(tIE, eJE)
            if (_oz(z, 3, e, s, gg)) {
                eJE.wxVkey = 1
            }
            var oLE = _n('slot')
            _rz(z, oLE, 'name', 4, e, s, gg)
            _(tIE, oLE)
            eJE.wxXCkey = 1
            _(r, tIE)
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
            var oNE = _n('view')
            _rz(z, oNE, 'class', 0, e, s, gg)
            var fOE = _v()
            _(oNE, fOE)
            if (_oz(z, 1, e, s, gg)) {
                fOE.wxVkey = 1
            }
            var cPE = _mz(z, 'view', ['catchtap', 2, 'catchtouchmove', 1, 'class', 2, 'style', 3], [], e, s, gg)
            var hQE = _v()
            _(cPE, hQE)
            if (_oz(z, 6, e, s, gg)) {
                hQE.wxVkey = 1
            }
            var oRE = _v()
            _(cPE, oRE)
            if (_oz(z, 7, e, s, gg)) {
                oRE.wxVkey = 1
                var cSE = _v()
                _(oRE, cSE)
                if (_oz(z, 8, e, s, gg)) {
                    cSE.wxVkey = 1
                }
                cSE.wxXCkey = 1
            }
            var oTE = _n('slot')
            _(cPE, oTE)
            hQE.wxXCkey = 1
            oRE.wxXCkey = 1
            _(oNE, cPE)
            fOE.wxXCkey = 1
            _(r, oNE)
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
if (__vd_version_info__.delayedGwx || false) $gwx_XC_1();
if (__vd_version_info__.delayedGwx) __wxAppCode__['components/pixel-ui/pixel-input/index.wxml'] = [$gwx_XC_1, './components/pixel-ui/pixel-input/index.wxml'];
else __wxAppCode__['components/pixel-ui/pixel-input/index.wxml'] = $gwx_XC_1('./components/pixel-ui/pixel-input/index.wxml');
if (__vd_version_info__.delayedGwx) __wxAppCode__['components/pixel-ui/pixel-sheet/index.wxml'] = [$gwx_XC_1, './components/pixel-ui/pixel-sheet/index.wxml'];
else __wxAppCode__['components/pixel-ui/pixel-sheet/index.wxml'] = $gwx_XC_1('./components/pixel-ui/pixel-sheet/index.wxml');;
__wxRoute = "components/pixel-ui/pixel-input/index";
__wxRouteBegin = true;
__wxAppCurrentFile__ = "components/pixel-ui/pixel-input/index.js";
define("components/pixel-ui/pixel-input/index.js", function(require, module, exports, window, document, frames, self, location, navigator, localStorage, history, Caches, screen, alert, confirm, prompt, XMLHttpRequest, WebSocket, Reporter, webkit, WeixinJSCore) {
    "use strict";
    Component({
        options: {
            multipleSlots: !0,
            styleIsolation: "apply-shared"
        },
        properties: {
            value: {
                type: String,
                value: ""
            },
            placeholder: {
                type: String,
                value: ""
            },
            type: {
                type: String,
                value: "text"
            },
            password: {
                type: Boolean,
                value: !1
            },
            confirmType: {
                type: String,
                value: "done"
            },
            disabled: {
                type: Boolean,
                value: !1
            },
            clearable: {
                type: Boolean,
                value: !0
            },
            maxlength: {
                type: Number,
                value: 140
            },
            customClass: {
                type: String,
                value: ""
            },
            customStyle: {
                type: String,
                value: ""
            }
        },
        methods: {
            onInput: function(e) {
                var t = e.detail.value;
                this.setData({
                    value: t
                }), this.triggerEvent("input", {
                    value: t
                }), this.triggerEvent("change", {
                    value: t
                })
            },
            onConfirm: function(e) {
                this.triggerEvent("confirm", {
                    value: e.detail.value
                })
            },
            onFocus: function(e) {
                this.triggerEvent("focus", e.detail || {})
            },
            onBlur: function(e) {
                this.triggerEvent("blur", e.detail || {})
            },
            onClear: function() {
                this.setData({
                    value: ""
                }), this.triggerEvent("input", {
                    value: ""
                }), this.triggerEvent("change", {
                    value: ""
                }), this.triggerEvent("clear", {
                    value: ""
                })
            }
        }
    });
}, {
    isPage: false,
    isComponent: true,
    currentFile: 'components/pixel-ui/pixel-input/index.js'
});
require("components/pixel-ui/pixel-input/index.js");;
__wxRoute = "components/pixel-ui/pixel-sheet/index";
__wxRouteBegin = true;
__wxAppCurrentFile__ = "components/pixel-ui/pixel-sheet/index.js";
define("components/pixel-ui/pixel-sheet/index.js", function(require, module, exports, window, document, frames, self, location, navigator, localStorage, history, Caches, screen, alert, confirm, prompt, XMLHttpRequest, WebSocket, Reporter, webkit, WeixinJSCore) {
    "use strict";
    Component({
        options: {
            multipleSlots: !0,
            styleIsolation: "apply-shared"
        },
        properties: {
            show: {
                type: Boolean,
                value: !1
            },
            title: {
                type: String,
                value: ""
            },
            height: {
                type: String,
                value: "catalog"
            },
            overlay: {
                type: Boolean,
                value: !0
            },
            maskOpacity: {
                type: Number,
                value: 1
            },
            showHandle: {
                type: Boolean,
                value: !0
            },
            showClose: {
                type: Boolean,
                value: !0
            },
            closeOnMask: {
                type: Boolean,
                value: !0
            },
            round: {
                type: Boolean,
                value: !0
            },
            lockScroll: {
                type: Boolean,
                value: !0
            },
            customClass: {
                type: String,
                value: ""
            },
            customStyle: {
                type: String,
                value: ""
            }
        },
        data: {
            maskCloseable: !1
        },
        observers: {
            show: function(e) {
                var t = this;
                this._maskTimer && (clearTimeout(this._maskTimer), this._maskTimer = null), e ? (this.setData({
                    maskCloseable: !1
                }), this._maskTimer = setTimeout((function() {
                    t.setData({
                        maskCloseable: !0
                    }), t._maskTimer = null
                }), 320)) : this.setData({
                    maskCloseable: !1
                })
            }
        },
        detached: function() {
            this._maskTimer && (clearTimeout(this._maskTimer), this._maskTimer = null)
        },
        methods: {
            noop: function() {},
            onMaskTap: function() {
                this.data.closeOnMask && this.data.maskCloseable && this.triggerEvent("close")
            },
            onClose: function() {
                this.triggerEvent("close")
            }
        }
    });
}, {
    isPage: false,
    isComponent: true,
    currentFile: 'components/pixel-ui/pixel-sheet/index.js'
});
require("components/pixel-ui/pixel-sheet/index.js");