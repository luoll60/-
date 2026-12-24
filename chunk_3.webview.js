$gwx_XC_3 = function(_, _v, _n, _p, _s, _wp, _wl, $gwn, $gwl, $gwh, wh, $gstack, $gwrt, gra, grb, TestTest, wfor, _ca, _da, _r, _rz, _o, _oz, _1, _1z, _2, _2z, _m, _mz, nv_getDate, nv_getRegExp, nv_console, nv_parseInt, nv_parseFloat, nv_isNaN, nv_isFinite, nv_decodeURI, nv_decodeURIComponent, nv_encodeURI, nv_encodeURIComponent, $gdc, nv_JSON, _af, _gv, _ai, _grp, _gd, _gapi, $ixc, _ic, _w, _ev, _tsd) {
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
        var z = __WXML_GLOBAL__.ops_set.$gwx_XC_3 || [];

        function gz$gwx_XC_3_1() {
            if (__WXML_GLOBAL__.ops_cached.$gwx_XC_3_1) return __WXML_GLOBAL__.ops_cached.$gwx_XC_3_1
            __WXML_GLOBAL__.ops_cached.$gwx_XC_3_1 = [];
            (function(z) {
                var a = 11;

                function Z(ops) {
                    z.push(ops)
                }
                Z([3, 'account-page'])
                Z([3, 'pixel-grid'])
                Z([3, 'account-header'])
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
                Z([3, '账户中心'])
                Z([3, 'header-subtitle'])
                Z([3, 'PICATOWN ACCOUNT'])
                Z([3, 'account-scroll'])
                Z([1, false])
                Z([3, 'account-content'])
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
                        [1, 20]
                    ], z[3][7]
                ])
                Z([
                    [7],
                    [3, 'loading']
                ])
                Z([3, 'status-card loading-card'])
                Z([3, 'loading-orb'])
                Z([3, '正在验证当前微信身份…'])
                Z([
                    [2, '&&'],
                    [
                        [7],
                        [3, 'errorMessage']
                    ],
                    [
                        [2, '!'],
                        [
                            [7],
                            [3, 'account']
                        ]
                    ]
                ])
                Z([3, 'status-card error-card'])
                Z([3, 'error-circle'])
                Z([3, '54rpx'])
                Z([3, 'error-title'])
                Z([3, '账户暂时不可用'])
                Z([3, 'error-message'])
                Z([a, [
                    [7],
                    [3, 'errorMessage']
                ]])
                Z([3, 'refreshAccount'])
                Z([3, 'primary-button'])
                Z([3, '重新连接'])
                Z([3, 'identity-card'])
                Z([3, 'identity-icon'])
                Z([3, 'user-circle'])
                Z([3, '62rpx'])
                Z([3, 'identity-main'])
                Z([3, 'identity-label'])
                Z([3, '微信身份已验证'])
                Z([3, 'identity-code'])
                Z([3, '登录或注册社区账户时会自动绑定'])
                Z([a, [3, 'binding-badge '],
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
                    [1, '社区账户已关联'],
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
                Z([3, 'status-card bound-card'])
                Z([3, 'card-eyebrow'])
                Z([3, 'UNIFIED ACCOUNT'])
                Z([3, 'bound-heading'])
                Z([3, 'bound-check'])
                Z([3, 'check'])
                Z([3, '34rpx'])
                Z([3, 'card-title'])
                Z([3, '社区账户已关联'])
                Z([3, 'card-desc'])
                Z([3, '登录或注册时已与当前微信身份自动绑定。'])
                Z([3, 'oauth-profile'])
                Z([3, 'oauth-name'])
                Z([a, [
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
                ]])
                Z([3, 'oauth-username'])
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
                Z(z[30])
                Z([3, 'secondary-button'])
                Z([3, 'refresh'])
                Z([3, '30rpx'])
                Z([a, [
                    [2, '?:'],
                    [
                        [7],
                        [3, 'refreshing']
                    ],
                    [1, '正在刷新'],
                    [1, '刷新状态']
                ]])
                Z([3, 'status-card bind-card'])
                Z(z[46])
                Z([3, 'COMMUNITY ACCOUNT'])
                Z(z[52])
                Z([3, '登录或注册社区账户'])
                Z(z[54])
                Z([3, '完成后会立即绑定当前微信身份，无需验证码或二次关联。'])
                Z([3, 'account-mode-tabs'])
                Z([3, 'switchAccountMode'])
                Z([a, [3, 'account-mode-tab '],
                    [
                        [2, '?:'],
                        [
                            [2, '==='],
                            [
                                [7],
                                [3, 'accountMode']
                            ],
                            [1, 'login']
                        ],
                        [1, 'is-active'],
                        [1, '']
                    ]
                ])
                Z([3, 'login'])
                Z([3, '登录'])
                Z(z[74])
                Z([a, z[75][1],
                    [
                        [2, '?:'],
                        [
                            [2, '==='],
                            [
                                [7],
                                [3, 'accountMode']
                            ],
                            [1, 'register']
                        ],
                        [1, 'is-active'],
                        [1, '']
                    ]
                ])
                Z([3, 'register'])
                Z([3, '注册'])
                Z([
                    [2, '==='],
                    [
                        [7],
                        [3, 'accountMode']
                    ],
                    [1, 'login']
                ])
                Z([3, 'register-form'])
                Z([3, 'onLoginEmailInput'])
                Z([3, 'register-input'])
                Z([3, '120'])
                Z([3, '社区账户邮箱'])
                Z([3, 'text'])
                Z([
                    [7],
                    [3, 'loginEmail']
                ])
                Z([3, 'onLoginPasswordInput'])
                Z(z[85])
                Z([3, '72'])
                Z([3, '社区账户密码'])
                Z([
                    [7],
                    [3, 'loginPassword']
                ])
                Z([3, 'loginCommunityAccount'])
                Z([a, [3, 'primary-button '],
                    [
                        [2, '?:'],
                        [
                            [7],
                            [3, 'authenticating']
                        ],
                        [1, 'is-disabled'],
                        [1, '']
                    ]
                ])
                Z(z[76])
                Z([3, '32rpx'])
                Z([a, [
                    [2, '?:'],
                    [
                        [7],
                        [3, 'authenticating']
                    ],
                    [1, '正在登录并绑定…'],
                    [1, '登录并绑定当前微信']
                ]])
                Z(z[83])
                Z([3, 'onRegisterDisplayNameInput'])
                Z(z[85])
                Z([3, '40'])
                Z([3, '社区昵称（2-40 个字符）'])
                Z([
                    [7],
                    [3, 'registerDisplayName']
                ])
                Z([3, 'onRegisterUsernameInput'])
                Z(z[85])
                Z([3, '24'])
                Z([3, '用户名（3-24 位字母/数字）'])
                Z([
                    [7],
                    [3, 'registerUsername']
                ])
                Z([3, 'onRegisterEmailInput'])
                Z(z[85])
                Z(z[86])
                Z([3, '登录邮箱'])
                Z(z[88])
                Z([
                    [7],
                    [3, 'registerEmail']
                ])
                Z([3, 'onRegisterPasswordInput'])
                Z(z[85])
                Z(z[92])
                Z([3, '登录密码（至少 8 位）'])
                Z([
                    [7],
                    [3, 'registerPassword']
                ])
                Z([3, 'registerCommunityAccount'])
                Z([a, z[96][1],
                    [
                        [2, '?:'],
                        [
                            [7],
                            [3, 'registering']
                        ],
                        [1, 'is-disabled'],
                        [1, '']
                    ]
                ])
                Z([3, 'user-add'])
                Z(z[98])
                Z([a, [
                    [2, '?:'],
                    [
                        [7],
                        [3, 'registering']
                    ],
                    [1, '正在注册并绑定…'],
                    [1, '注册并绑定当前微信']
                ]])
                Z(z[30])
                Z(z[62])
                Z(z[63])
                Z(z[64])
                Z([a, [
                    [2, '?:'],
                    [
                        [7],
                        [3, 'refreshing']
                    ],
                    [1, '正在刷新'],
                    [1, '刷新账户状态']
                ]])
                Z([
                    [7],
                    [3, 'errorMessage']
                ])
                Z([3, 'inline-error'])
                Z([a, z[29][1]])
                Z([3, 'privacy-note'])
                Z([3, 'lock-on'])
                Z(z[98])
                Z([3, '不获取手机号；登录密码只会提交给统一账户服务加密存储，小程序本地不会保存密码。'])
            })(__WXML_GLOBAL__.ops_cached.$gwx_XC_3_1);
            return __WXML_GLOBAL__.ops_cached.$gwx_XC_3_1
        }
        __WXML_GLOBAL__.ops_set.$gwx_XC_3 = z;
        __WXML_GLOBAL__.ops_init.$gwx_XC_3 = true;
        var x = ['./pages/account/account.wxml'];
        d_[x[0]] = {}
        var m0 = function(e, s, r, gg) {
            var z = gz$gwx_XC_3_1()
            var aXQ = _n('view')
            _rz(z, aXQ, 'class', 0, e, s, gg)
            var tYQ = _n('view')
            _rz(z, tYQ, 'class', 1, e, s, gg)
            _(aXQ, tYQ)
            var eZQ = _mz(z, 'view', ['class', 2, 'style', 1], [], e, s, gg)
            var b1Q = _mz(z, 'view', ['ariaLabel', 4, 'bindtap', 1, 'class', 2], [], e, s, gg)
            var o2Q = _mz(z, 't-icon', ['name', 7, 'size', 1], [], e, s, gg)
            _(b1Q, o2Q)
            _(eZQ, b1Q)
            var x3Q = _n('view')
            _rz(z, x3Q, 'class', 9, e, s, gg)
            var o4Q = _n('text')
            _rz(z, o4Q, 'class', 10, e, s, gg)
            var f5Q = _oz(z, 11, e, s, gg)
            _(o4Q, f5Q)
            _(x3Q, o4Q)
            var c6Q = _n('text')
            _rz(z, c6Q, 'class', 12, e, s, gg)
            var h7Q = _oz(z, 13, e, s, gg)
            _(c6Q, h7Q)
            _(x3Q, c6Q)
            _(eZQ, x3Q)
            _(aXQ, eZQ)
            var o8Q = _mz(z, 'scroll-view', ['enhanced', -1, 'scrollY', -1, 'class', 14, 'showScrollbar', 1], [], e, s, gg)
            var c9Q = _mz(z, 'view', ['class', 16, 'style', 1], [], e, s, gg)
            var o0Q = _v()
            _(c9Q, o0Q)
            if (_oz(z, 18, e, s, gg)) {
                o0Q.wxVkey = 1
                var lAR = _n('view')
                _rz(z, lAR, 'class', 19, e, s, gg)
                var aBR = _n('view')
                _rz(z, aBR, 'class', 20, e, s, gg)
                _(lAR, aBR)
                var tCR = _n('text')
                var eDR = _oz(z, 21, e, s, gg)
                _(tCR, eDR)
                _(lAR, tCR)
                _(o0Q, lAR)
            } else if (_oz(z, 22, e, s, gg)) {
                o0Q.wxVkey = 2
                var bER = _n('view')
                _rz(z, bER, 'class', 23, e, s, gg)
                var oFR = _mz(z, 't-icon', ['name', 24, 'size', 1], [], e, s, gg)
                _(bER, oFR)
                var xGR = _n('text')
                _rz(z, xGR, 'class', 26, e, s, gg)
                var oHR = _oz(z, 27, e, s, gg)
                _(xGR, oHR)
                _(bER, xGR)
                var fIR = _n('text')
                _rz(z, fIR, 'class', 28, e, s, gg)
                var cJR = _oz(z, 29, e, s, gg)
                _(fIR, cJR)
                _(bER, fIR)
                var hKR = _mz(z, 'view', ['bindtap', 30, 'class', 1], [], e, s, gg)
                var oLR = _oz(z, 32, e, s, gg)
                _(hKR, oLR)
                _(bER, hKR)
                _(o0Q, bER)
            } else {
                o0Q.wxVkey = 3
                var lOR = _n('view')
                _rz(z, lOR, 'class', 33, e, s, gg)
                var aPR = _n('view')
                _rz(z, aPR, 'class', 34, e, s, gg)
                var tQR = _mz(z, 't-icon', ['name', 35, 'size', 1], [], e, s, gg)
                _(aPR, tQR)
                _(lOR, aPR)
                var eRR = _n('view')
                _rz(z, eRR, 'class', 37, e, s, gg)
                var bSR = _n('text')
                _rz(z, bSR, 'class', 38, e, s, gg)
                var oTR = _oz(z, 39, e, s, gg)
                _(bSR, oTR)
                _(eRR, bSR)
                var xUR = _n('text')
                _rz(z, xUR, 'class', 40, e, s, gg)
                var oVR = _oz(z, 41, e, s, gg)
                _(xUR, oVR)
                _(eRR, xUR)
                _(lOR, eRR)
                var fWR = _n('view')
                _rz(z, fWR, 'class', 42, e, s, gg)
                var cXR = _oz(z, 43, e, s, gg)
                _(fWR, cXR)
                _(lOR, fWR)
                _(o0Q, lOR)
                var cMR = _v()
                _(o0Q, cMR)
                if (_oz(z, 44, e, s, gg)) {
                    cMR.wxVkey = 1
                    var hYR = _n('view')
                    _rz(z, hYR, 'class', 45, e, s, gg)
                    var oZR = _n('view')
                    _rz(z, oZR, 'class', 46, e, s, gg)
                    var c1R = _oz(z, 47, e, s, gg)
                    _(oZR, c1R)
                    _(hYR, oZR)
                    var o2R = _n('view')
                    _rz(z, o2R, 'class', 48, e, s, gg)
                    var l3R = _n('view')
                    _rz(z, l3R, 'class', 49, e, s, gg)
                    var a4R = _mz(z, 't-icon', ['name', 50, 'size', 1], [], e, s, gg)
                    _(l3R, a4R)
                    _(o2R, l3R)
                    var t5R = _n('view')
                    var e6R = _n('text')
                    _rz(z, e6R, 'class', 52, e, s, gg)
                    var b7R = _oz(z, 53, e, s, gg)
                    _(e6R, b7R)
                    _(t5R, e6R)
                    var o8R = _n('text')
                    _rz(z, o8R, 'class', 54, e, s, gg)
                    var x9R = _oz(z, 55, e, s, gg)
                    _(o8R, x9R)
                    _(t5R, o8R)
                    _(o2R, t5R)
                    _(hYR, o2R)
                    var o0R = _n('view')
                    _rz(z, o0R, 'class', 56, e, s, gg)
                    var fAS = _n('text')
                    _rz(z, fAS, 'class', 57, e, s, gg)
                    var cBS = _oz(z, 58, e, s, gg)
                    _(fAS, cBS)
                    _(o0R, fAS)
                    var hCS = _n('text')
                    _rz(z, hCS, 'class', 59, e, s, gg)
                    var oDS = _oz(z, 60, e, s, gg)
                    _(hCS, oDS)
                    _(o0R, hCS)
                    _(hYR, o0R)
                    var cES = _mz(z, 'view', ['bindtap', 61, 'class', 1], [], e, s, gg)
                    var oFS = _mz(z, 't-icon', ['name', 63, 'size', 1], [], e, s, gg)
                    _(cES, oFS)
                    var lGS = _n('text')
                    var aHS = _oz(z, 65, e, s, gg)
                    _(lGS, aHS)
                    _(cES, lGS)
                    _(hYR, cES)
                    _(cMR, hYR)
                } else {
                    cMR.wxVkey = 2
                    var tIS = _n('view')
                    _rz(z, tIS, 'class', 66, e, s, gg)
                    var bKS = _n('view')
                    _rz(z, bKS, 'class', 67, e, s, gg)
                    var oLS = _oz(z, 68, e, s, gg)
                    _(bKS, oLS)
                    _(tIS, bKS)
                    var xMS = _n('text')
                    _rz(z, xMS, 'class', 69, e, s, gg)
                    var oNS = _oz(z, 70, e, s, gg)
                    _(xMS, oNS)
                    _(tIS, xMS)
                    var fOS = _n('text')
                    _rz(z, fOS, 'class', 71, e, s, gg)
                    var cPS = _oz(z, 72, e, s, gg)
                    _(fOS, cPS)
                    _(tIS, fOS)
                    var hQS = _n('view')
                    _rz(z, hQS, 'class', 73, e, s, gg)
                    var oRS = _mz(z, 'view', ['bindtap', 74, 'class', 1, 'data-mode', 2], [], e, s, gg)
                    var cSS = _oz(z, 77, e, s, gg)
                    _(oRS, cSS)
                    _(hQS, oRS)
                    var oTS = _mz(z, 'view', ['bindtap', 78, 'class', 1, 'data-mode', 2], [], e, s, gg)
                    var lUS = _oz(z, 81, e, s, gg)
                    _(oTS, lUS)
                    _(hQS, oTS)
                    _(tIS, hQS)
                    var eJS = _v()
                    _(tIS, eJS)
                    if (_oz(z, 82, e, s, gg)) {
                        eJS.wxVkey = 1
                        var aVS = _n('view')
                        _rz(z, aVS, 'class', 83, e, s, gg)
                        var tWS = _mz(z, 'input', ['bindinput', 84, 'class', 1, 'maxlength', 2, 'placeholder', 3, 'type', 4, 'value', 5], [], e, s, gg)
                        _(aVS, tWS)
                        var eXS = _mz(z, 'input', ['password', -1, 'bindinput', 90, 'class', 1, 'maxlength', 2, 'placeholder', 3, 'value', 4], [], e, s, gg)
                        _(aVS, eXS)
                        _(eJS, aVS)
                        var bYS = _mz(z, 'view', ['bindtap', 95, 'class', 1], [], e, s, gg)
                        var oZS = _mz(z, 't-icon', ['name', 97, 'size', 1], [], e, s, gg)
                        _(bYS, oZS)
                        var x1S = _n('text')
                        var o2S = _oz(z, 99, e, s, gg)
                        _(x1S, o2S)
                        _(bYS, x1S)
                        _(eJS, bYS)
                    } else {
                        eJS.wxVkey = 2
                        var f3S = _n('view')
                        _rz(z, f3S, 'class', 100, e, s, gg)
                        var c4S = _mz(z, 'input', ['bindinput', 101, 'class', 1, 'maxlength', 2, 'placeholder', 3, 'value', 4], [], e, s, gg)
                        _(f3S, c4S)
                        var h5S = _mz(z, 'input', ['bindinput', 106, 'class', 1, 'maxlength', 2, 'placeholder', 3, 'value', 4], [], e, s, gg)
                        _(f3S, h5S)
                        var o6S = _mz(z, 'input', ['bindinput', 111, 'class', 1, 'maxlength', 2, 'placeholder', 3, 'type', 4, 'value', 5], [], e, s, gg)
                        _(f3S, o6S)
                        var c7S = _mz(z, 'input', ['password', -1, 'bindinput', 117, 'class', 1, 'maxlength', 2, 'placeholder', 3, 'value', 4], [], e, s, gg)
                        _(f3S, c7S)
                        _(eJS, f3S)
                        var o8S = _mz(z, 'view', ['bindtap', 122, 'class', 1], [], e, s, gg)
                        var l9S = _mz(z, 't-icon', ['name', 124, 'size', 1], [], e, s, gg)
                        _(o8S, l9S)
                        var a0S = _n('text')
                        var tAT = _oz(z, 126, e, s, gg)
                        _(a0S, tAT)
                        _(o8S, a0S)
                        _(eJS, o8S)
                    }
                    var eBT = _mz(z, 'view', ['bindtap', 127, 'class', 1], [], e, s, gg)
                    var bCT = _mz(z, 't-icon', ['name', 129, 'size', 1], [], e, s, gg)
                    _(eBT, bCT)
                    var oDT = _n('text')
                    var xET = _oz(z, 131, e, s, gg)
                    _(oDT, xET)
                    _(eBT, oDT)
                    _(tIS, eBT)
                    eJS.wxXCkey = 1
                    eJS.wxXCkey = 3
                    eJS.wxXCkey = 3
                    _(cMR, tIS)
                }
                var oNR = _v()
                _(o0Q, oNR)
                if (_oz(z, 132, e, s, gg)) {
                    oNR.wxVkey = 1
                    var oFT = _n('view')
                    _rz(z, oFT, 'class', 133, e, s, gg)
                    var fGT = _oz(z, 134, e, s, gg)
                    _(oFT, fGT)
                    _(oNR, oFT)
                }
                var cHT = _n('view')
                _rz(z, cHT, 'class', 135, e, s, gg)
                var hIT = _mz(z, 't-icon', ['name', 136, 'size', 1], [], e, s, gg)
                _(cHT, hIT)
                var oJT = _n('text')
                var cKT = _oz(z, 138, e, s, gg)
                _(oJT, cKT)
                _(cHT, oJT)
                _(o0Q, cHT)
                cMR.wxXCkey = 1
                cMR.wxXCkey = 3
                cMR.wxXCkey = 3
                oNR.wxXCkey = 1
            }
            o0Q.wxXCkey = 1
            o0Q.wxXCkey = 3
            o0Q.wxXCkey = 3
            _(o8Q, c9Q)
            _(aXQ, o8Q)
            _(r, aXQ)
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
                g = "$gwx_XC_3";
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
if (__vd_version_info__.delayedGwx || false) $gwx_XC_3();
if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/account/account.wxml'] = [$gwx_XC_3, './pages/account/account.wxml'];
else __wxAppCode__['pages/account/account.wxml'] = $gwx_XC_3('./pages/account/account.wxml');

var noCss = typeof __vd_version_info__ !== 'undefined' && __vd_version_info__.noCss === true;
if (!noCss) {
    __wxAppCode__['pages/account/account.wxss'] = setCssToHead(["body{background:#f7efe6;height:100%}\n.", [1], "account-page{background:radial-gradient(circle at 86% 6%,hsla(30,53%,64%,.2),transparent 34%),linear-gradient(180deg,#fbf5ee,#f3e6d8);color:#39261d;height:100vh;overflow:hidden;position:relative}\n.", [1], "pixel-grid{background-image:linear-gradient(rgba(123,87,63,.06) ", [0, 1], ",transparent 0),linear-gradient(90deg,rgba(123,87,63,.06) ", [0, 1], ",transparent 0);background-size:", [0, 32], " ", [0, 32], ";inset:0;opacity:.36;pointer-events:none;position:absolute}\n.", [1], "account-header{-webkit-backdrop-filter:blur(", [0, 20], ");backdrop-filter:blur(", [0, 20], ");background:hsla(32,62%,96%,.9);border-bottom:", [0, 2], " solid rgba(122,88,66,.14);box-sizing:initial;gap:", [0, 16], ";left:0;padding-left:", [0, 24], ";position:fixed;right:0;top:0;z-index:10}\n.", [1], "account-header,.", [1], "header-back{-webkit-align-items:center;align-items:center;display:-webkit-flex;display:flex}\n.", [1], "header-back{background:hsla(0,0%,100%,.68);border:", [0, 2], " solid rgba(122,88,66,.18);border-radius:", [0, 18], ";height:", [0, 62], ";-webkit-justify-content:center;justify-content:center;width:", [0, 62], "}\n.", [1], "header-copy{display:-webkit-flex;display:flex;-webkit-flex-direction:column;flex-direction:column}\n.", [1], "header-title{font-size:", [0, 30], ";font-weight:900}\n.", [1], "header-subtitle{color:#92735f;font-size:", [0, 16], ";font-weight:800;letter-spacing:", [0, 2], ";margin-top:", [0, 2], "}\n.", [1], "account-scroll{height:100%;position:relative;z-index:1}\n.", [1], "account-content{box-sizing:border-box;min-height:100%;padding-bottom:calc(", [0, 54], " + env(safe-area-inset-bottom));padding-left:", [0, 28], ";padding-right:", [0, 28], "}\n.", [1], "identity-card,.", [1], "privacy-note,.", [1], "status-card{background:rgba(255,253,249,.9);border:", [0, 2], " solid rgba(122,88,66,.2);border-radius:", [0, 28], ";box-shadow:0 ", [0, 10], " 0 rgba(74,46,34,.08)}\n.", [1], "identity-card{padding:", [0, 24], "}\n.", [1], "bound-check,.", [1], "identity-card,.", [1], "identity-icon{-webkit-align-items:center;align-items:center;display:-webkit-flex;display:flex}\n.", [1], "bound-check,.", [1], "identity-icon{background:#e6b97f;color:#654432;-webkit-flex:none;flex:none;-webkit-justify-content:center;justify-content:center}\n.", [1], "identity-icon{border-radius:", [0, 26], ";height:", [0, 92], ";width:", [0, 92], "}\n.", [1], "identity-main{display:-webkit-flex;display:flex;-webkit-flex:1;flex:1;-webkit-flex-direction:column;flex-direction:column;margin-left:", [0, 20], ";min-width:0}\n.", [1], "identity-label{font-size:", [0, 26], ";font-weight:900}\n.", [1], "identity-code{color:#8f6f5a;font-family:monospace;font-size:", [0, 22], ";letter-spacing:", [0, 1], ";margin-top:", [0, 7], "}\n.", [1], "binding-badge{background:#f0dfcc;border-radius:", [0, 999], ";color:#76543e;-webkit-flex:none;flex:none;font-size:", [0, 20], ";font-weight:800;padding:", [0, 9], " ", [0, 14], "}\n.", [1], "binding-badge.", [1], "is-bound{background:#dff1e4;color:#285c3a}\n.", [1], "status-card{margin-top:", [0, 24], ";padding:", [0, 30], "}\n.", [1], "error-card,.", [1], "loading-card{-webkit-align-items:center;align-items:center;color:#806552;display:-webkit-flex;display:flex;-webkit-flex-direction:column;flex-direction:column;gap:", [0, 18], ";-webkit-justify-content:center;justify-content:center;min-height:", [0, 320], ";text-align:center}\n.", [1], "loading-orb{-webkit-animation:account-spin .9s linear infinite;animation:account-spin .9s linear infinite;border:", [0, 7], " solid rgba(184,92,56,.18);border-radius:50%;border-top-color:#b85c38;height:", [0, 54], ";width:", [0, 54], "}\n@-webkit-keyframes account-spin{to{-webkit-transform:rotate(1turn);transform:rotate(1turn)}\n}@keyframes account-spin{to{-webkit-transform:rotate(1turn);transform:rotate(1turn)}\n}.", [1], "error-card{color:#8f3a1d}\n.", [1], "error-title{font-size:", [0, 30], ";font-weight:900}\n.", [1], "error-message{color:#846657;font-size:", [0, 23], ";line-height:1.5}\n.", [1], "card-eyebrow{color:#9a735b;font-size:", [0, 18], ";font-weight:900;letter-spacing:", [0, 3], "}\n.", [1], "card-title{font-size:", [0, 32], ";font-weight:900}\n.", [1], "card-desc,.", [1], "card-title{display:block;margin-top:", [0, 12], "}\n.", [1], "card-desc{color:#806957;font-size:", [0, 23], ";line-height:1.6}\n.", [1], "bound-heading{-webkit-align-items:center;align-items:center;display:-webkit-flex;display:flex;gap:", [0, 18], ";margin-top:", [0, 16], "}\n.", [1], "bound-heading .", [1], "card-desc,.", [1], "bound-heading .", [1], "card-title{margin-top:0}\n.", [1], "bound-check{background:#dcefe2;border-radius:", [0, 18], ";color:#275f39;height:", [0, 62], ";width:", [0, 62], "}\n.", [1], "oauth-profile{background:#f3e7d8;border-radius:", [0, 20], ";display:-webkit-flex;display:flex;-webkit-flex-direction:column;flex-direction:column;margin-top:", [0, 24], ";padding:", [0, 22], "}\n.", [1], "oauth-name{font-size:", [0, 28], ";font-weight:900}\n.", [1], "oauth-username{color:#8f6f5a;font-size:", [0, 22], ";margin-top:", [0, 5], "}\n.", [1], "copy-button,.", [1], "primary-button,.", [1], "secondary-button{-webkit-align-items:center;align-items:center;border-radius:", [0, 22], ";display:-webkit-flex;display:flex;font-size:", [0, 25], ";font-weight:900;gap:", [0, 10], ";-webkit-justify-content:center;justify-content:center;min-height:", [0, 82], "}\n.", [1], "primary-button{background:#b85c38;box-shadow:0 ", [0, 7], " 0 #8f4228;color:#fff;margin-top:", [0, 28], "}\n.", [1], "primary-button.", [1], "is-disabled{opacity:.55}\n.", [1], "register-form{-webkit-flex-direction:column;flex-direction:column;gap:", [0, 14], "}\n.", [1], "account-mode-tabs,.", [1], "register-form{display:-webkit-flex;display:flex;margin-top:", [0, 24], "}\n.", [1], "account-mode-tabs{background:rgba(122,88,66,.09);border-radius:", [0, 20], ";gap:", [0, 8], ";padding:", [0, 7], "}\n.", [1], "account-mode-tab{-webkit-align-items:center;align-items:center;border-radius:", [0, 15], ";color:#806957;display:-webkit-flex;display:flex;-webkit-flex:1;flex:1;font-size:", [0, 24], ";font-weight:900;-webkit-justify-content:center;justify-content:center;min-height:", [0, 64], "}\n.", [1], "account-mode-tab.", [1], "is-active{background:#b85c38;box-shadow:0 ", [0, 4], " 0 #8f4228;color:#fff}\n.", [1], "register-input{background:#fffaf4;border:", [0, 2], " solid rgba(122,88,66,.2);border-radius:", [0, 20], ";box-sizing:border-box;color:#39261d;font-size:", [0, 24], ";height:", [0, 82], ";padding:0 ", [0, 22], ";width:100%}\n.", [1], "bind-divider{-webkit-align-items:center;align-items:center;color:#98735c;display:-webkit-flex;display:flex;font-size:", [0, 21], ";gap:", [0, 18], ";margin-top:", [0, 36], "}\n.", [1], "bind-divider::after,.", [1], "bind-divider::before{background:rgba(122,88,66,.2);content:\x22\x22;-webkit-flex:1;flex:1;height:", [0, 1], "}\n.", [1], "secondary-button{background:#f8ede1;border:", [0, 2], " solid rgba(122,88,66,.2);color:#664736;margin-top:", [0, 18], "}\n.", [1], "binding-code-panel{-webkit-align-items:center;align-items:center;background:#fff8f0;border:", [0, 3], " dashed rgba(184,92,56,.42);border-radius:", [0, 24], ";display:-webkit-flex;display:flex;-webkit-flex-direction:column;flex-direction:column;margin-top:", [0, 26], ";padding:", [0, 26], "}\n.", [1], "binding-code{color:#8f4228;font-family:monospace;font-size:", [0, 42], ";font-weight:900;letter-spacing:", [0, 3], "}\n.", [1], "binding-expiry{color:#98735c;font-size:", [0, 21], ";margin-top:", [0, 8], "}\n.", [1], "copy-button{background:#b85c38;color:#fff;margin-top:", [0, 20], ";min-height:", [0, 66], ";padding:0 ", [0, 24], "}\n.", [1], "auth-url-card{-webkit-align-items:center;align-items:center;background:hsla(32,55%,87%,.54);border:", [0, 2], " solid rgba(122,88,66,.18);border-radius:", [0, 20], ";color:#775441;display:-webkit-flex;display:flex;gap:", [0, 16], ";-webkit-justify-content:space-between;justify-content:space-between;margin-top:", [0, 24], ";padding:", [0, 20], "}\n.", [1], "auth-url-card \x3e wx-view{display:-webkit-flex;display:flex;-webkit-flex-direction:column;flex-direction:column;min-width:0}\n.", [1], "auth-url-label{font-size:", [0, 20], ";font-weight:800}\n.", [1], "auth-url{font-size:", [0, 20], ";margin-top:", [0, 6], ";overflow:hidden;text-overflow:ellipsis;white-space:nowrap}\n.", [1], "step-list{display:-webkit-flex;display:flex;-webkit-flex-direction:column;flex-direction:column;gap:", [0, 14], ";margin-top:", [0, 24], "}\n.", [1], "step-item{color:#735745;font-size:", [0, 22], ";gap:", [0, 14], "}\n.", [1], "step-item,.", [1], "step-item \x3e wx-text{-webkit-align-items:center;align-items:center;display:-webkit-flex;display:flex}\n.", [1], "step-item \x3e wx-text{background:#e6b97f;border-radius:", [0, 13], ";color:#70492f;-webkit-flex:none;flex:none;font-weight:900;height:", [0, 42], ";-webkit-justify-content:center;justify-content:center;width:", [0, 42], "}\n.", [1], "inline-error{background:#fff1ec;border:", [0, 2], " solid #efc4b5;border-radius:", [0, 18], ";color:#8f3a1d;font-size:", [0, 22], ";margin-top:", [0, 20], ";padding:", [0, 18], " ", [0, 20], "}\n.", [1], "privacy-note{-webkit-align-items:flex-start;align-items:flex-start;color:#755b49;display:-webkit-flex;display:flex;font-size:", [0, 21], ";gap:", [0, 14], ";line-height:1.55;margin-top:", [0, 24], ";padding:", [0, 22], "}\n@media (prefers-color-scheme:dark){body{background:#21140f}\n.", [1], "account-page{background:radial-gradient(circle at 86% 6%,hsla(30,53%,64%,.13),transparent 34%),linear-gradient(180deg,#2a1912,#1f130e);color:#f3e5d7}\n.", [1], "account-header{background:rgba(36,22,16,.9)}\n.", [1], "identity-card,.", [1], "privacy-note,.", [1], "status-card{background:rgba(54,34,25,.94)}\n.", [1], "auth-url-card,.", [1], "header-back,.", [1], "secondary-button{background:rgba(91,60,43,.46)}\n.", [1], "card-desc,.", [1], "error-message,.", [1], "privacy-note,.", [1], "step-item{color:#c7ab98}\n.", [1], "binding-code-panel{background:rgba(81,47,32,.5)}\n.", [1], "oauth-profile,.", [1], "register-input{background:rgba(91,60,43,.46)}\n.", [1], "register-input{border-color:hsla(34,67%,70%,.22);color:#f3e5d7}\n}@media (prefers-reduced-motion:reduce){.", [1], "loading-orb{-webkit-animation:none;animation:none}\n}", ], "Some selectors are not allowed in component wxss, including tag name selectors, ID selectors, and attribute selectors.(./pages/account/account.wxss:1:7610)", {
        path: "./pages/account/account.wxss"
    });
}