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
                Z([3, '返回'])
                Z([3, 'goBack'])
                Z([3, 'header-back'])
                Z([3, 'chevron-left'])
                Z([3, '38rpx'])
                Z([3, 'account-content'])
                Z([a, [3, 'padding-top:'],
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
                    ],
                    [3, 'px;']
                ])
                Z([
                    [7],
                    [3, 'loading']
                ])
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
                Z([3, 'error-circle'])
                Z([3, '54rpx'])
                Z([3, 'user-circle'])
                Z([3, '62rpx'])
                Z([
                    [6],
                    [
                        [7],
                        [3, 'account']
                    ],
                    [3, 'isOAuthBound']
                ])
                Z([3, 'status-card bound-card'])
                Z([3, 'check'])
                Z([3, '34rpx'])
                Z([3, 'refreshAccount'])
                Z([3, 'secondary-button'])
                Z([3, 'refresh'])
                Z([3, '30rpx'])
                Z([3, 'status-card bind-card'])
                Z([
                    [2, '==='],
                    [
                        [7],
                        [3, 'accountMode']
                    ],
                    [1, 'login']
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
                Z([3, 'login'])
                Z([3, '32rpx'])
                Z([3, 'registerCommunityAccount'])
                Z([a, z[25][1],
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
                Z(z[27])
                Z(z[18])
                Z(z[19])
                Z(z[20])
                Z(z[21])
                Z([
                    [7],
                    [3, 'errorMessage']
                ])
                Z([3, 'lock-on'])
                Z(z[27])
            })(__WXML_GLOBAL__.ops_cached.$gwx_XC_3_1);
            return __WXML_GLOBAL__.ops_cached.$gwx_XC_3_1
        }
        __WXML_GLOBAL__.ops_set.$gwx_XC_3 = z;
        __WXML_GLOBAL__.ops_init.$gwx_XC_3 = true;
        var x = ['./pages/account/account.wxml'];
        d_[x[0]] = {}
        var m0 = function(e, s, r, gg) {
            var z = gz$gwx_XC_3_1()
            var oZE = _n('view')
            _rz(z, oZE, 'class', 0, e, s, gg)
            var x1E = _mz(z, 'view', ['ariaLabel', 1, 'bindtap', 1, 'class', 2], [], e, s, gg)
            var o2E = _mz(z, 't-icon', ['name', 4, 'size', 1], [], e, s, gg)
            _(x1E, o2E)
            _(oZE, x1E)
            var f3E = _mz(z, 'view', ['class', 6, 'style', 1], [], e, s, gg)
            var c4E = _v()
            _(f3E, c4E)
            if (_oz(z, 8, e, s, gg)) {
                c4E.wxVkey = 1
            } else if (_oz(z, 9, e, s, gg)) {
                c4E.wxVkey = 2
                var h5E = _mz(z, 't-icon', ['name', 10, 'size', 1], [], e, s, gg)
                _(c4E, h5E)
            } else {
                c4E.wxVkey = 3
                var o8E = _mz(z, 't-icon', ['name', 12, 'size', 1], [], e, s, gg)
                _(c4E, o8E)
                var o6E = _v()
                _(c4E, o6E)
                if (_oz(z, 14, e, s, gg)) {
                    o6E.wxVkey = 1
                    var l9E = _n('view')
                    _rz(z, l9E, 'class', 15, e, s, gg)
                    var a0E = _mz(z, 't-icon', ['name', 16, 'size', 1], [], e, s, gg)
                    _(l9E, a0E)
                    var tAF = _mz(z, 'view', ['bindtap', 18, 'class', 1], [], e, s, gg)
                    var eBF = _mz(z, 't-icon', ['name', 20, 'size', 1], [], e, s, gg)
                    _(tAF, eBF)
                    _(l9E, tAF)
                    _(o6E, l9E)
                } else {
                    o6E.wxVkey = 2
                    var bCF = _n('view')
                    _rz(z, bCF, 'class', 22, e, s, gg)
                    var oDF = _v()
                    _(bCF, oDF)
                    if (_oz(z, 23, e, s, gg)) {
                        oDF.wxVkey = 1
                        var xEF = _mz(z, 'view', ['bindtap', 24, 'class', 1], [], e, s, gg)
                        var oFF = _mz(z, 't-icon', ['name', 26, 'size', 1], [], e, s, gg)
                        _(xEF, oFF)
                        _(oDF, xEF)
                    } else {
                        oDF.wxVkey = 2
                        var fGF = _mz(z, 'view', ['bindtap', 28, 'class', 1], [], e, s, gg)
                        var cHF = _mz(z, 't-icon', ['name', 30, 'size', 1], [], e, s, gg)
                        _(fGF, cHF)
                        _(oDF, fGF)
                    }
                    var hIF = _mz(z, 'view', ['bindtap', 32, 'class', 1], [], e, s, gg)
                    var oJF = _mz(z, 't-icon', ['name', 34, 'size', 1], [], e, s, gg)
                    _(hIF, oJF)
                    _(bCF, hIF)
                    oDF.wxXCkey = 1
                    oDF.wxXCkey = 3
                    oDF.wxXCkey = 3
                    _(o6E, bCF)
                }
                var c7E = _v()
                _(c4E, c7E)
                if (_oz(z, 36, e, s, gg)) {
                    c7E.wxVkey = 1
                }
                var cKF = _mz(z, 't-icon', ['name', 37, 'size', 1], [], e, s, gg)
                _(c4E, cKF)
                o6E.wxXCkey = 1
                o6E.wxXCkey = 3
                o6E.wxXCkey = 3
                c7E.wxXCkey = 1
            }
            c4E.wxXCkey = 1
            c4E.wxXCkey = 3
            c4E.wxXCkey = 3
            _(oZE, f3E)
            _(r, oZE)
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
if (__vd_version_info__.delayedGwx || false) $gwx_XC_3();
if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/account/account.wxml'] = [$gwx_XC_3, './pages/account/account.wxml'];
else __wxAppCode__['pages/account/account.wxml'] = $gwx_XC_3('./pages/account/account.wxml');;
__wxRoute = "pages/account/account";
__wxRouteBegin = true;
__wxAppCurrentFile__ = "pages/account/account.js";
define("pages/account/account.js", function(require, module, exports, window, document, frames, self, location, navigator, localStorage, history, Caches, screen, alert, confirm, prompt, XMLHttpRequest, WebSocket, Reporter, webkit, WeixinJSCore) {
    "use strict";
    var t = require("../../@babel/runtime/helpers/regeneratorRuntime"),
        e = require("../../@babel/runtime/helpers/asyncToGenerator"),
        a = require("../../68EE835125E27CEC0E88EB5631452453.js");
    Page({
        data: {
            loading: !0,
            refreshing: !1,
            accountMode: "login",
            authenticating: !1,
            loginEmail: "",
            loginPassword: "",
            registering: !1,
            registerDisplayName: "",
            registerUsername: "",
            registerEmail: "",
            registerPassword: "",
            errorMessage: "",
            account: null,
            accountCode: "",
            barTop: 0,
            barHeight: 44,
            headerRight: 112
        },
        onLoad: function() {
            this.initLayout(), this.loadAccount(!1).catch((function() {}))
        },
        onShow: function() {
            this.data.loading || this.loadAccount(!0).catch((function() {}))
        },
        onPullDownRefresh: function() {
            this.loadAccount(!0).catch((function() {})).finally((function() {
                return wx.stopPullDownRefresh()
            }))
        },
        initLayout: function() {
            try {
                var t = wx.getWindowInfo ? wx.getWindowInfo() : wx.getSystemInfoSync(),
                    e = wx.getMenuButtonBoundingClientRect && wx.getMenuButtonBoundingClientRect(),
                    a = t.statusBarHeight || 0,
                    n = e && e.height ? e.height : 32,
                    r = e && e.top ? e.top : a + 6,
                    i = n + 2 * Math.max(4, r - a),
                    o = e && "number" == typeof e.left ? Math.max(104, t.windowWidth - e.left + 12) : 112;
                this.setData({
                    barTop: a,
                    barHeight: i,
                    headerRight: o
                })
            } catch (t) {
                console.warn("[account] layout init failed", t)
            }
        },
        loadAccount: function(n) {
            var r = this;
            return e(t().mark((function i() {
                return t().wrap((function(i) {
                    for (;;) switch (i.prev = i.next) {
                        case 0:
                            if (!r.accountRequest) {
                                i.next = 1;
                                break
                            }
                            return i.abrupt("return", r.accountRequest);
                        case 1:
                            return r.setData({
                                loading: !r.data.account,
                                refreshing: Boolean(r.data.account),
                                errorMessage: ""
                            }), r.accountRequest = e(t().mark((function e() {
                                var i, o, s;
                                return t().wrap((function(t) {
                                    for (;;) switch (t.prev = t.next) {
                                        case 0:
                                            return t.prev = 0, t.next = 1, (0, a.ensureMiniProgramAccount)({
                                                force: n
                                            });
                                        case 1:
                                            return i = t.sent, o = i && i.id ? i.id.slice(-8).toUpperCase() : "", r.setData({
                                                account: i,
                                                accountCode: o,
                                                loading: !1,
                                                refreshing: !1
                                            }), t.abrupt("return", i);
                                        case 2:
                                            throw t.prev = 2, s = t.catch(0), console.error("[account] load failed", s), r.setData({
                                                loading: !1,
                                                refreshing: !1,
                                                errorMessage: s.message || "账户加载失败，请稍后重试"
                                            }), s;
                                        case 3:
                                            return t.prev = 3, r.accountRequest = null, t.finish(3);
                                        case 4:
                                        case "end":
                                            return t.stop()
                                    }
                                }), e, null, [
                                    [0, 2, 3, 4]
                                ])
                            })))(), i.abrupt("return", r.accountRequest);
                        case 2:
                        case "end":
                            return i.stop()
                    }
                }), i)
            })))()
        },
        refreshAccount: function() {
            this.loadAccount(!0).then((function() {
                wx.showToast({
                    title: "账户状态已刷新",
                    icon: "none"
                })
            })).catch((function() {}))
        },
        switchAccountMode: function(t) {
            var e = "register" === t.currentTarget.dataset.mode ? "register" : "login";
            this.setData({
                accountMode: e,
                errorMessage: ""
            })
        },
        onLoginEmailInput: function(t) {
            this.setData({
                loginEmail: t.detail.value
            })
        },
        onLoginPasswordInput: function(t) {
            this.setData({
                loginPassword: t.detail.value
            })
        },
        loginCommunityAccount: function() {
            var n = this;
            return e(t().mark((function e() {
                var r, i, o;
                return t().wrap((function(t) {
                    for (;;) switch (t.prev = t.next) {
                        case 0:
                            if (!(n.data.authenticating || n.data.account && n.data.account.isOAuthBound)) {
                                t.next = 1;
                                break
                            }
                            return t.abrupt("return");
                        case 1:
                            if (r = {
                                    email: String(n.data.loginEmail || "").trim(),
                                    password: String(n.data.loginPassword || "")
                                }, /^\S+@\S+\.\S+$/.test(r.email) && r.password) {
                                t.next = 2;
                                break
                            }
                            return wx.showToast({
                                title: "请输入社区账户邮箱和密码",
                                icon: "none"
                            }), t.abrupt("return");
                        case 2:
                            return n.setData({
                                authenticating: !0,
                                errorMessage: ""
                            }), wx.showLoading({
                                title: "正在登录并绑定微信",
                                mask: !0
                            }), t.prev = 3, t.next = 4, (0, a.loginMiniProgramCommunityAccount)(r);
                        case 4:
                            i = t.sent, n.setData({
                                account: i,
                                authenticating: !1,
                                loginPassword: ""
                            }), wx.hideLoading(), wx.showModal({
                                title: "登录成功",
                                content: "社区账户已与当前微信身份自动绑定，现在可以直接上传搭配到工坊。",
                                showCancel: !1
                            }), t.next = 6;
                            break;
                        case 5:
                            t.prev = 5, o = t.catch(3), console.error("[account] community login failed", o), wx.hideLoading(), n.setData({
                                authenticating: !1,
                                errorMessage: o.message || "社区账户登录失败"
                            });
                        case 6:
                        case "end":
                            return t.stop()
                    }
                }), e, null, [
                    [3, 5]
                ])
            })))()
        },
        onRegisterDisplayNameInput: function(t) {
            this.setData({
                registerDisplayName: t.detail.value
            })
        },
        onRegisterUsernameInput: function(t) {
            this.setData({
                registerUsername: t.detail.value
            })
        },
        onRegisterEmailInput: function(t) {
            this.setData({
                registerEmail: t.detail.value
            })
        },
        onRegisterPasswordInput: function(t) {
            this.setData({
                registerPassword: t.detail.value
            })
        },
        registerCommunityAccount: function() {
            var n = this;
            return e(t().mark((function e() {
                var r, i, o;
                return t().wrap((function(t) {
                    for (;;) switch (t.prev = t.next) {
                        case 0:
                            if (!(n.data.registering || n.data.account && n.data.account.isOAuthBound)) {
                                t.next = 1;
                                break
                            }
                            return t.abrupt("return");
                        case 1:
                            if (!((r = {
                                    displayName: String(n.data.registerDisplayName || "").trim(),
                                    username: String(n.data.registerUsername || "").trim(),
                                    email: String(n.data.registerEmail || "").trim(),
                                    password: String(n.data.registerPassword || "")
                                }).displayName.length < 2)) {
                                t.next = 2;
                                break
                            }
                            return wx.showToast({
                                title: "昵称至少需要 2 个字符",
                                icon: "none"
                            }), t.abrupt("return");
                        case 2:
                            if (/^[a-z0-9_-]{3,24}$/i.test(r.username)) {
                                t.next = 3;
                                break
                            }
                            return wx.showToast({
                                title: "用户名格式不正确",
                                icon: "none"
                            }), t.abrupt("return");
                        case 3:
                            if (/^\S+@\S+\.\S+$/.test(r.email) && !(r.password.length < 8)) {
                                t.next = 4;
                                break
                            }
                            return wx.showToast({
                                title: "请填写有效邮箱和至少 8 位密码",
                                icon: "none"
                            }), t.abrupt("return");
                        case 4:
                            return n.setData({
                                registering: !0,
                                errorMessage: ""
                            }), wx.showLoading({
                                title: "正在创建社区账户",
                                mask: !0
                            }), t.prev = 5, t.next = 6, (0, a.registerMiniProgramCommunityAccount)(r);
                        case 6:
                            i = t.sent, n.setData({
                                account: i,
                                registering: !1,
                                registerPassword: ""
                            }), wx.hideLoading(), wx.showModal({
                                title: "创建成功",
                                content: "社区账户已创建并与当前小程序自动关联，现在可以直接上传搭配到工坊。",
                                showCancel: !1
                            }), t.next = 8;
                            break;
                        case 7:
                            t.prev = 7, o = t.catch(5), console.error("[account] community registration failed", o), wx.hideLoading(), n.setData({
                                registering: !1,
                                accountMode: "email_taken" === o.code ? "login" : n.data.accountMode,
                                loginEmail: "email_taken" === o.code ? r.email : n.data.loginEmail,
                                errorMessage: o.message || "社区账户创建失败"
                            });
                        case 8:
                        case "end":
                            return t.stop()
                    }
                }), e, null, [
                    [5, 7]
                ])
            })))()
        },
        goBack: function() {
            getCurrentPages().length > 1 ? wx.navigateBack() : wx.switchTab({
                url: "/pages/index/index"
            })
        }
    });
}, {
    isPage: true,
    isComponent: true,
    currentFile: 'pages/account/account.js'
});
require("pages/account/account.js");