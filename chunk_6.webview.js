$gwx_XC_6 = function(_, _v, _n, _p, _s, _wp, _wl, $gwn, $gwl, $gwh, wh, $gstack, $gwrt, gra, grb, TestTest, wfor, _ca, _da, _r, _rz, _o, _oz, _1, _1z, _2, _2z, _m, _mz, nv_getDate, nv_getRegExp, nv_console, nv_parseInt, nv_parseFloat, nv_isNaN, nv_isFinite, nv_decodeURI, nv_decodeURIComponent, nv_encodeURI, nv_encodeURIComponent, $gdc, nv_JSON, _af, _gv, _ai, _grp, _gd, _gapi, $ixc, _ic, _w, _ev, _tsd) {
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
        var z = __WXML_GLOBAL__.ops_set.$gwx_XC_6 || [];

        function gz$gwx_XC_6_1() {
            if (__WXML_GLOBAL__.ops_cached.$gwx_XC_6_1) return __WXML_GLOBAL__.ops_cached.$gwx_XC_6_1
            __WXML_GLOBAL__.ops_cached.$gwx_XC_6_1 = [];
            (function(z) {
                var a = 11;

                function Z(ops) {
                    z.push(ops)
                }
                Z([3, 'me-page'])
                Z([3, 'pixel-grid'])
                Z([3, 'me-header'])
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
                Z([3, 'brand-mark'])
                Z([3, 'aspectFill'])
                Z([3, '/assets/imgs/base/ico.png'])
                Z([3, 'header-title'])
                Z([3, '我的'])
                Z([3, 'header-subtitle'])
                Z([3, 'MY WORKSHOP'])
                Z([3, 'me-scroll'])
                Z([1, false])
                Z([3, 'me-content'])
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
                Z([3, 'profile-card loading-card'])
                Z([3, 'loading-orb'])
                Z([3, '正在验证当前微信身份…'])
                Z([
                    [7],
                    [3, 'account']
                ])
                Z([3, 'profile-card'])
                Z([3, 'profile-top'])
                Z([3, 'profile-avatar'])
                Z([3, 'user-circle'])
                Z([3, '62rpx'])
                Z([3, 'profile-copy'])
                Z([3, 'profile-name'])
                Z([a, [
                    [2, '?:'],
                    [
                        [6],
                        [
                            [7],
                            [3, 'account']
                        ],
                        [3, 'isOAuthBound']
                    ],
                    [
                        [6],
                        [
                            [6],
                            [
                                [7],
                                [3, 'account']
                            ],
                            [3, 'oauthUser']
                        ],
                        [3, 'displayName']
                    ],
                    [1, '微信身份已验证']
                ]])
                Z([3, 'profile-code'])
                Z([a, [
                    [2, '?:'],
                    [
                        [6],
                        [
                            [7],
                            [3, 'account']
                        ],
                        [3, 'isOAuthBound']
                    ],
                    [
                        [2, '+'],
                        [1, '@'],
                        [
                            [6],
                            [
                                [6],
                                [
                                    [7],
                                    [3, 'account']
                                ],
                                [3, 'oauthUser']
                            ],
                            [3, 'username']
                        ]
                    ],
                    [1, '登录或注册社区账户即可自动绑定']
                ]])
                Z([a, [3, 'account-badge '],
                    [
                        [2, '?:'],
                        [
                            [6],
                            [
                                [7],
                                [3, 'account']
                            ],
                            [3, 'isOAuthBound']
                        ],
                        [1, 'is-bound'],
                        [1, '']
                    ]
                ])
                Z([a, [
                    [2, '?:'],
                    [
                        [6],
                        [
                            [7],
                            [3, 'account']
                        ],
                        [3, 'isOAuthBound']
                    ],
                    [1, '已绑定微信'],
                    [1, '待登录/注册']
                ]])
                Z([
                    [6],
                    [
                        [7],
                        [3, 'account']
                    ],
                    [3, 'isOAuthBound']
                ])
                Z([3, 'oauth-row'])
                Z([a, [3, '已关联 '],
                    [
                        [6],
                        [
                            [6],
                            [
                                [7],
                                [3, 'account']
                            ],
                            [3, 'oauthUser']
                        ],
                        [3, 'displayName']
                    ]
                ])
                Z([a, [3, '@'],
                    [
                        [6],
                        [
                            [6],
                            [
                                [7],
                                [3, 'account']
                            ],
                            [3, 'oauthUser']
                        ],
                        [3, 'username']
                    ]
                ])
                Z([3, 'openAccount'])
                Z([3, 'account-action'])
                Z([a, [
                    [2, '?:'],
                    [
                        [6],
                        [
                            [7],
                            [3, 'account']
                        ],
                        [3, 'isOAuthBound']
                    ],
                    [1, '查看账户详情'],
                    [1, '登录或注册社区账户']
                ]])
                Z([3, 'chevron-right'])
                Z([3, '30rpx'])
                Z([
                    [7],
                    [3, 'errorMessage']
                ])
                Z([3, 'profile-card error-card'])
                Z([3, 'error-circle'])
                Z([3, '48rpx'])
                Z([a, [
                    [7],
                    [3, 'errorMessage']
                ]])
                Z([3, 'retryAccount'])
                Z([3, 'retry-button'])
                Z([3, '重新连接'])
                Z([3, 'section-heading'])
                Z([3, '我的工具'])
                Z([3, 'PERSONAL TOOLS'])
                Z([3, 'menu-card'])
                Z([3, 'openOutfit'])
                Z([3, 'menu-item'])
                Z([3, 'menu-icon is-gold'])
                Z([3, 'bookmark'])
                Z([3, '36rpx'])
                Z([3, 'menu-copy'])
                Z([3, '我的搭配存档'])
                Z([3, '管理保存在本机的角色搭配'])
                Z(z[40])
                Z([3, '31rpx'])
                Z([3, 'menu-divider'])
                Z([3, 'openPets'])
                Z(z[55])
                Z([3, 'menu-icon is-rose'])
                Z([3, 'heart'])
                Z(z[58])
                Z(z[59])
                Z([3, '宠物图鉴'])
                Z([3, '查看宠物蛋、形态与动作'])
                Z(z[40])
                Z(z[63])
                Z(z[64])
                Z(z[37])
                Z(z[55])
                Z(z[56])
                Z([3, 'lock-on'])
                Z(z[58])
                Z(z[59])
                Z([3, '社区账户'])
                Z([3, '登录或注册时自动绑定当前微信身份'])
                Z(z[40])
                Z(z[63])
                Z([3, 'about-card'])
                Z(z[6])
                Z(z[7])
                Z([3, '皮卡堂工坊'])
                Z([3, '非官方工具，数据以官方为准'])
            })(__WXML_GLOBAL__.ops_cached.$gwx_XC_6_1);
            return __WXML_GLOBAL__.ops_cached.$gwx_XC_6_1
        }
        __WXML_GLOBAL__.ops_set.$gwx_XC_6 = z;
        __WXML_GLOBAL__.ops_init.$gwx_XC_6 = true;
        var x = ['./pages/me/me.wxml'];
        d_[x[0]] = {}
        var m0 = function(e, s, r, gg) {
            var z = gz$gwx_XC_6_1()
            var hU3 = _n('view')
            _rz(z, hU3, 'class', 0, e, s, gg)
            var oV3 = _n('view')
            _rz(z, oV3, 'class', 1, e, s, gg)
            _(hU3, oV3)
            var cW3 = _mz(z, 'view', ['class', 2, 'style', 1], [], e, s, gg)
            var oX3 = _n('view')
            _rz(z, oX3, 'class', 4, e, s, gg)
            var lY3 = _mz(z, 'image', ['class', 5, 'mode', 1, 'src', 2], [], e, s, gg)
            _(oX3, lY3)
            var aZ3 = _n('view')
            var t13 = _n('text')
            _rz(z, t13, 'class', 8, e, s, gg)
            var e23 = _oz(z, 9, e, s, gg)
            _(t13, e23)
            _(aZ3, t13)
            var b33 = _n('text')
            _rz(z, b33, 'class', 10, e, s, gg)
            var o43 = _oz(z, 11, e, s, gg)
            _(b33, o43)
            _(aZ3, b33)
            _(oX3, aZ3)
            _(cW3, oX3)
            _(hU3, cW3)
            var x53 = _mz(z, 'scroll-view', ['enhanced', -1, 'scrollY', -1, 'class', 12, 'showScrollbar', 1], [], e, s, gg)
            var o63 = _mz(z, 'view', ['class', 14, 'style', 1], [], e, s, gg)
            var f73 = _v()
            _(o63, f73)
            if (_oz(z, 16, e, s, gg)) {
                f73.wxVkey = 1
                var c83 = _n('view')
                _rz(z, c83, 'class', 17, e, s, gg)
                var h93 = _n('view')
                _rz(z, h93, 'class', 18, e, s, gg)
                _(c83, h93)
                var o03 = _n('text')
                var cA4 = _oz(z, 19, e, s, gg)
                _(o03, cA4)
                _(c83, o03)
                _(f73, c83)
            } else if (_oz(z, 20, e, s, gg)) {
                f73.wxVkey = 2
                var oB4 = _n('view')
                _rz(z, oB4, 'class', 21, e, s, gg)
                var aD4 = _n('view')
                _rz(z, aD4, 'class', 22, e, s, gg)
                var tE4 = _n('view')
                _rz(z, tE4, 'class', 23, e, s, gg)
                var eF4 = _mz(z, 't-icon', ['name', 24, 'size', 1], [], e, s, gg)
                _(tE4, eF4)
                _(aD4, tE4)
                var bG4 = _n('view')
                _rz(z, bG4, 'class', 26, e, s, gg)
                var oH4 = _n('text')
                _rz(z, oH4, 'class', 27, e, s, gg)
                var xI4 = _oz(z, 28, e, s, gg)
                _(oH4, xI4)
                _(bG4, oH4)
                var oJ4 = _n('text')
                _rz(z, oJ4, 'class', 29, e, s, gg)
                var fK4 = _oz(z, 30, e, s, gg)
                _(oJ4, fK4)
                _(bG4, oJ4)
                _(aD4, bG4)
                var cL4 = _n('view')
                _rz(z, cL4, 'class', 31, e, s, gg)
                var hM4 = _oz(z, 32, e, s, gg)
                _(cL4, hM4)
                _(aD4, cL4)
                _(oB4, aD4)
                var lC4 = _v()
                _(oB4, lC4)
                if (_oz(z, 33, e, s, gg)) {
                    lC4.wxVkey = 1
                    var oN4 = _n('view')
                    _rz(z, oN4, 'class', 34, e, s, gg)
                    var cO4 = _n('text')
                    var oP4 = _oz(z, 35, e, s, gg)
                    _(cO4, oP4)
                    _(oN4, cO4)
                    var lQ4 = _n('text')
                    var aR4 = _oz(z, 36, e, s, gg)
                    _(lQ4, aR4)
                    _(oN4, lQ4)
                    _(lC4, oN4)
                }
                var tS4 = _mz(z, 'view', ['bindtap', 37, 'class', 1], [], e, s, gg)
                var eT4 = _n('text')
                var bU4 = _oz(z, 39, e, s, gg)
                _(eT4, bU4)
                _(tS4, eT4)
                var oV4 = _mz(z, 't-icon', ['name', 40, 'size', 1], [], e, s, gg)
                _(tS4, oV4)
                _(oB4, tS4)
                lC4.wxXCkey = 1
                _(f73, oB4)
            } else if (_oz(z, 42, e, s, gg)) {
                f73.wxVkey = 3
                var xW4 = _n('view')
                _rz(z, xW4, 'class', 43, e, s, gg)
                var oX4 = _mz(z, 't-icon', ['name', 44, 'size', 1], [], e, s, gg)
                _(xW4, oX4)
                var fY4 = _n('text')
                var cZ4 = _oz(z, 46, e, s, gg)
                _(fY4, cZ4)
                _(xW4, fY4)
                var h14 = _mz(z, 'view', ['bindtap', 47, 'class', 1], [], e, s, gg)
                var o24 = _oz(z, 49, e, s, gg)
                _(h14, o24)
                _(xW4, h14)
                _(f73, xW4)
            }
            var c34 = _n('view')
            _rz(z, c34, 'class', 50, e, s, gg)
            var o44 = _n('text')
            var l54 = _oz(z, 51, e, s, gg)
            _(o44, l54)
            _(c34, o44)
            var a64 = _n('text')
            var t74 = _oz(z, 52, e, s, gg)
            _(a64, t74)
            _(c34, a64)
            _(o63, c34)
            var e84 = _n('view')
            _rz(z, e84, 'class', 53, e, s, gg)
            var b94 = _mz(z, 'view', ['bindtap', 54, 'class', 1], [], e, s, gg)
            var o04 = _n('view')
            _rz(z, o04, 'class', 56, e, s, gg)
            var xA5 = _mz(z, 't-icon', ['name', 57, 'size', 1], [], e, s, gg)
            _(o04, xA5)
            _(b94, o04)
            var oB5 = _n('view')
            _rz(z, oB5, 'class', 59, e, s, gg)
            var fC5 = _n('text')
            var cD5 = _oz(z, 60, e, s, gg)
            _(fC5, cD5)
            _(oB5, fC5)
            var hE5 = _n('text')
            var oF5 = _oz(z, 61, e, s, gg)
            _(hE5, oF5)
            _(oB5, hE5)
            _(b94, oB5)
            var cG5 = _mz(z, 't-icon', ['name', 62, 'size', 1], [], e, s, gg)
            _(b94, cG5)
            _(e84, b94)
            var oH5 = _n('view')
            _rz(z, oH5, 'class', 64, e, s, gg)
            _(e84, oH5)
            var lI5 = _mz(z, 'view', ['bindtap', 65, 'class', 1], [], e, s, gg)
            var aJ5 = _n('view')
            _rz(z, aJ5, 'class', 67, e, s, gg)
            var tK5 = _mz(z, 't-icon', ['name', 68, 'size', 1], [], e, s, gg)
            _(aJ5, tK5)
            _(lI5, aJ5)
            var eL5 = _n('view')
            _rz(z, eL5, 'class', 70, e, s, gg)
            var bM5 = _n('text')
            var oN5 = _oz(z, 71, e, s, gg)
            _(bM5, oN5)
            _(eL5, bM5)
            var xO5 = _n('text')
            var oP5 = _oz(z, 72, e, s, gg)
            _(xO5, oP5)
            _(eL5, xO5)
            _(lI5, eL5)
            var fQ5 = _mz(z, 't-icon', ['name', 73, 'size', 1], [], e, s, gg)
            _(lI5, fQ5)
            _(e84, lI5)
            var cR5 = _n('view')
            _rz(z, cR5, 'class', 75, e, s, gg)
            _(e84, cR5)
            var hS5 = _mz(z, 'view', ['bindtap', 76, 'class', 1], [], e, s, gg)
            var oT5 = _n('view')
            _rz(z, oT5, 'class', 78, e, s, gg)
            var cU5 = _mz(z, 't-icon', ['name', 79, 'size', 1], [], e, s, gg)
            _(oT5, cU5)
            _(hS5, oT5)
            var oV5 = _n('view')
            _rz(z, oV5, 'class', 81, e, s, gg)
            var lW5 = _n('text')
            var aX5 = _oz(z, 82, e, s, gg)
            _(lW5, aX5)
            _(oV5, lW5)
            var tY5 = _n('text')
            var eZ5 = _oz(z, 83, e, s, gg)
            _(tY5, eZ5)
            _(oV5, tY5)
            _(hS5, oV5)
            var b15 = _mz(z, 't-icon', ['name', 84, 'size', 1], [], e, s, gg)
            _(hS5, b15)
            _(e84, hS5)
            _(o63, e84)
            var o25 = _n('view')
            _rz(z, o25, 'class', 86, e, s, gg)
            var x35 = _mz(z, 'image', ['mode', 87, 'src', 1], [], e, s, gg)
            _(o25, x35)
            var o45 = _n('view')
            var f55 = _n('text')
            var c65 = _oz(z, 89, e, s, gg)
            _(f55, c65)
            _(o45, f55)
            var h75 = _n('text')
            var o85 = _oz(z, 90, e, s, gg)
            _(h75, o85)
            _(o45, h75)
            _(o25, o45)
            _(o63, o25)
            f73.wxXCkey = 1
            f73.wxXCkey = 3
            f73.wxXCkey = 3
            _(x53, o63)
            _(hU3, x53)
            _(r, hU3)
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
                g = "$gwx_XC_6";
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
if (__vd_version_info__.delayedGwx || false) $gwx_XC_6();
if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/me/me.wxml'] = [$gwx_XC_6, './pages/me/me.wxml'];
else __wxAppCode__['pages/me/me.wxml'] = $gwx_XC_6('./pages/me/me.wxml');

var noCss = typeof __vd_version_info__ !== 'undefined' && __vd_version_info__.noCss === true;
if (!noCss) {
    __wxAppCode__['pages/me/me.wxss'] = setCssToHead(["body{background:#f7efe6;height:100%}\n.", [1], "me-page{background:radial-gradient(circle at 88% 5%,hsla(30,53%,64%,.2),transparent 32%),linear-gradient(180deg,#fbf5ee,#f2e3d3);color:#39261d;height:100vh;overflow:hidden;position:relative}\n.", [1], "pixel-grid{background-image:linear-gradient(rgba(123,87,63,.06) ", [0, 1], ",transparent 0),linear-gradient(90deg,rgba(123,87,63,.06) ", [0, 1], ",transparent 0);background-size:", [0, 32], " ", [0, 32], ";inset:0;opacity:.34;pointer-events:none;position:absolute}\n.", [1], "me-header{-webkit-backdrop-filter:blur(", [0, 20], ");backdrop-filter:blur(", [0, 20], ");background:hsla(32,62%,96%,.92);border-bottom:", [0, 2], " solid rgba(122,88,66,.14);box-sizing:initial;left:0;padding-left:", [0, 26], ";position:fixed;right:0;top:0;z-index:20}\n.", [1], "brand-block,.", [1], "me-header{-webkit-align-items:center;align-items:center;display:-webkit-flex;display:flex}\n.", [1], "brand-block{gap:", [0, 15], "}\n.", [1], "brand-mark{border-radius:", [0, 18], ";height:", [0, 62], ";width:", [0, 62], "}\n.", [1], "brand-block \x3e wx-view{display:-webkit-flex;display:flex;-webkit-flex-direction:column;flex-direction:column}\n.", [1], "header-title{font-size:", [0, 30], ";font-weight:900}\n.", [1], "header-subtitle{color:#92735f;font-size:", [0, 15], ";font-weight:800;letter-spacing:", [0, 2], ";margin-top:", [0, 2], "}\n.", [1], "me-scroll{height:100%;position:relative;z-index:1}\n.", [1], "me-content{box-sizing:border-box;min-height:100%;padding-bottom:calc(", [0, 154], " + env(safe-area-inset-bottom));padding-left:", [0, 26], ";padding-right:", [0, 26], "}\n.", [1], "about-card,.", [1], "menu-card,.", [1], "profile-card{background:rgba(255,253,249,.94);border:", [0, 2], " solid rgba(122,88,66,.2);border-radius:", [0, 28], ";box-shadow:0 ", [0, 9], " 0 rgba(74,46,34,.08)}\n.", [1], "profile-card{padding:", [0, 27], "}\n.", [1], "profile-avatar,.", [1], "profile-top{-webkit-align-items:center;align-items:center;display:-webkit-flex;display:flex}\n.", [1], "profile-avatar{background:#e6b97f;border-radius:", [0, 26], ";color:#654432;-webkit-flex:none;flex:none;height:", [0, 92], ";-webkit-justify-content:center;justify-content:center;width:", [0, 92], "}\n.", [1], "profile-copy{display:-webkit-flex;display:flex;-webkit-flex:1;flex:1;-webkit-flex-direction:column;flex-direction:column;margin-left:", [0, 18], ";min-width:0}\n.", [1], "profile-name{font-size:", [0, 27], ";font-weight:900}\n.", [1], "profile-code{color:#8f6f5a;font-family:monospace;font-size:", [0, 21], ";letter-spacing:", [0, 1], ";margin-top:", [0, 7], "}\n.", [1], "account-badge{background:#f0dfcc;border-radius:", [0, 999], ";color:#76543e;-webkit-flex:none;flex:none;font-size:", [0, 19], ";font-weight:800;padding:", [0, 9], " ", [0, 13], "}\n.", [1], "account-badge.", [1], "is-bound{background:#dff1e4;color:#285c3a}\n.", [1], "oauth-row{background:#f3e7d8;border-radius:", [0, 17], ";color:#715443;display:-webkit-flex;display:flex;font-size:", [0, 21], ";gap:", [0, 15], ";-webkit-justify-content:space-between;justify-content:space-between;margin-top:", [0, 21], ";padding:", [0, 17], "}\n.", [1], "oauth-row wx-text:last-child{color:#98745e}\n.", [1], "account-action{border-top:", [0, 2], " solid rgba(122,88,66,.12);color:#9b4d30;font-size:", [0, 23], ";font-weight:900;-webkit-justify-content:space-between;justify-content:space-between;margin-top:", [0, 20], ";padding-top:", [0, 19], "}\n.", [1], "account-action,.", [1], "error-card,.", [1], "loading-card{-webkit-align-items:center;align-items:center;display:-webkit-flex;display:flex}\n.", [1], "error-card,.", [1], "loading-card{color:#806552;-webkit-flex-direction:column;flex-direction:column;gap:", [0, 16], ";-webkit-justify-content:center;justify-content:center;min-height:", [0, 260], ";text-align:center}\n.", [1], "loading-orb{-webkit-animation:spin .9s linear infinite;animation:spin .9s linear infinite;border:", [0, 7], " solid rgba(184,92,56,.18);border-radius:50%;border-top-color:#b85c38;height:", [0, 48], ";width:", [0, 48], "}\n@-webkit-keyframes spin{to{-webkit-transform:rotate(1turn);transform:rotate(1turn)}\n}@keyframes spin{to{-webkit-transform:rotate(1turn);transform:rotate(1turn)}\n}.", [1], "error-card{color:#8f3a1d}\n.", [1], "retry-button{background:#b85c38;border-radius:", [0, 16], ";color:#fff;font-size:", [0, 21], ";font-weight:900;padding:", [0, 13], " ", [0, 22], "}\n.", [1], "section-heading{-webkit-align-items:flex-end;align-items:flex-end;display:-webkit-flex;display:flex;-webkit-justify-content:space-between;justify-content:space-between;margin:", [0, 30], " ", [0, 5], " ", [0, 16], "}\n.", [1], "section-heading wx-text:first-child{font-size:", [0, 28], ";font-weight:900}\n.", [1], "section-heading wx-text:last-child{color:#9b806e;font-size:", [0, 16], ";font-weight:800;letter-spacing:", [0, 2], "}\n.", [1], "menu-card{overflow:hidden;padding:", [0, 4], " ", [0, 22], "}\n.", [1], "menu-item{min-height:", [0, 112], "}\n.", [1], "menu-icon,.", [1], "menu-item{-webkit-align-items:center;align-items:center;display:-webkit-flex;display:flex}\n.", [1], "menu-icon{border-radius:", [0, 21], ";color:#69462f;-webkit-flex:none;flex:none;height:", [0, 70], ";-webkit-justify-content:center;justify-content:center;width:", [0, 70], "}\n.", [1], "menu-icon.", [1], "is-gold{background:#e6b97f}\n.", [1], "menu-icon.", [1], "is-rose{background:#ecc0a9;color:#873f2b}\n.", [1], "menu-copy{display:-webkit-flex;display:flex;-webkit-flex:1;flex:1;-webkit-flex-direction:column;flex-direction:column;margin:0 ", [0, 17], ";min-width:0}\n.", [1], "menu-copy wx-text:first-child{font-size:", [0, 24], ";font-weight:900}\n.", [1], "menu-copy wx-text:last-child{color:#987a66;font-size:", [0, 19], ";margin-top:", [0, 5], "}\n.", [1], "menu-divider{background:rgba(122,88,66,.1);height:", [0, 2], ";margin-left:", [0, 87], "}\n.", [1], "about-card{-webkit-align-items:center;align-items:center;display:-webkit-flex;display:flex;gap:", [0, 16], ";margin-top:", [0, 25], ";padding:", [0, 21], "}\n.", [1], "about-card wx-image{border-radius:", [0, 17], ";height:", [0, 60], ";width:", [0, 60], "}\n.", [1], "about-card \x3e wx-view{display:-webkit-flex;display:flex;-webkit-flex-direction:column;flex-direction:column}\n.", [1], "about-card wx-text:first-child{font-size:", [0, 23], ";font-weight:900}\n.", [1], "about-card wx-text:last-child{color:#987a66;font-size:", [0, 18], ";margin-top:", [0, 4], "}\n@media (prefers-color-scheme:dark){body{background:#21140f}\n.", [1], "me-page{background:linear-gradient(180deg,#2a1912,#1f130e);color:#f3e5d7}\n.", [1], "me-header{background:rgba(36,22,16,.92)}\n.", [1], "about-card,.", [1], "menu-card,.", [1], "profile-card{background:rgba(54,34,25,.95)}\n.", [1], "oauth-row{background:rgba(91,60,43,.46)}\n.", [1], "about-card wx-text:last-child,.", [1], "menu-copy wx-text:last-child{color:#c7ab98}\n}@media (prefers-reduced-motion:reduce){.", [1], "loading-orb{-webkit-animation:none;animation:none}\n}", ], "Some selectors are not allowed in component wxss, including tag name selectors, ID selectors, and attribute selectors.(./pages/me/me.wxss:1:5459)", {
        path: "./pages/me/me.wxss"
    });
}