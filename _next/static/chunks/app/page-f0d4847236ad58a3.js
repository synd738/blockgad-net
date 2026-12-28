(self.webpackChunk_N_E = self.webpackChunk_N_E || []).push([[1931], {
    52681: function(e, t, s) {
        Promise.resolve().then(s.t.bind(s, 38173, 23)),
        Promise.resolve().then(s.bind(s, 14904)),
        Promise.resolve().then(s.t.bind(s, 2881, 23)),
        Promise.resolve().then(s.t.bind(s, 9177, 23)),
        Promise.resolve().then(s.bind(s, 42955)),
        Promise.resolve().then(s.bind(s, 29409)),
        Promise.resolve().then(s.bind(s, 28289)),
        Promise.resolve().then(s.t.bind(s, 26766, 23)),
        Promise.resolve().then(s.bind(s, 96343)),
        Promise.resolve().then(s.bind(s, 79336)),
        Promise.resolve().then(s.bind(s, 64846)),
        Promise.resolve().then(s.bind(s, 39332)),
        Promise.resolve().then(s.bind(s, 36730)),
        Promise.resolve().then(s.bind(s, 18174)),
        Promise.resolve().then(s.bind(s, 43570)),
        Promise.resolve().then(s.bind(s, 90062)),
        Promise.resolve().then(s.bind(s, 65477)),
        Promise.resolve().then(s.t.bind(s, 26143, 23)),
        Promise.resolve().then(s.t.bind(s, 72232, 23)),
        Promise.resolve().then(s.bind(s, 9411)),
        Promise.resolve().then(s.t.bind(s, 35234, 23)),
        Promise.resolve().then(s.bind(s, 87452)),
        Promise.resolve().then(s.bind(s, 43377)),
        Promise.resolve().then(s.bind(s, 30021)),
        Promise.resolve().then(s.bind(s, 15858)),
        Promise.resolve().then(s.bind(s, 81079)),
        Promise.resolve().then(s.bind(s, 51733)),
        Promise.resolve().then(s.bind(s, 70499)),
        Promise.resolve().then(s.t.bind(s, 58538, 23)),
        Promise.resolve().then(s.bind(s, 43615)),
        Promise.resolve().then(s.bind(s, 47984)),
        Promise.resolve().then(s.bind(s, 45419)),
        Promise.resolve().then(s.t.bind(s, 14629, 23)),
        Promise.resolve().then(s.t.bind(s, 18803, 23)),
        Promise.resolve().then(s.t.bind(s, 16305, 23)),
        Promise.resolve().then(s.bind(s, 21360)),
        Promise.resolve().then(s.bind(s, 87580)),
        Promise.resolve().then(s.bind(s, 84395))
    },
    39053: function(e, t, s) {
        (e.exports = s(45240)).tz.load(s(46564))
    },
    45240: function(e, t, s) {
        var i, a, n;
        n = function(e) {
            "use strict";
            void 0 === e.version && e.default && (e = e.default);
            var t, s, i = {}, a = {}, n = {}, l = {}, r = {};
            e && "string" == typeof e.version || A("Moment Timezone requires Moment.js. See https://momentjs.com/timezone/docs/#/use-it/browser/");
            var o = e.version.split(".")
              , c = +o[0]
              , d = +o[1];
            function u(e) {
                return e > 96 ? e - 87 : e > 64 ? e - 29 : e - 48
            }
            function m(e) {
                var t, s = 0, i = e.split("."), a = i[0], n = i[1] || "", l = 1, r = 0, o = 1;
                for (45 === e.charCodeAt(0) && (s = 1,
                o = -1); s < a.length; s++)
                    r = 60 * r + (t = u(a.charCodeAt(s)));
                for (s = 0; s < n.length; s++)
                    l /= 60,
                    r += (t = u(n.charCodeAt(s))) * l;
                return r * o
            }
            function h(e) {
                for (var t = 0; t < e.length; t++)
                    e[t] = m(e[t])
            }
            function g(e, t) {
                var s, i = [];
                for (s = 0; s < t.length; s++)
                    i[s] = e[t[s]];
                return i
            }
            function p(e) {
                var t = e.split("|")
                  , s = t[2].split(" ")
                  , i = t[3].split("")
                  , a = t[4].split(" ");
                return h(s),
                h(i),
                h(a),
                function(e, t) {
                    for (var s = 0; s < t; s++)
                        e[s] = Math.round((e[s - 1] || 0) + 6e4 * e[s]);
                    e[t - 1] = 1 / 0
                }(a, i.length),
                {
                    name: t[0],
                    abbrs: g(t[1].split(" "), i),
                    offsets: g(s, i),
                    untils: a,
                    population: 0 | t[5]
                }
            }
            function _(e) {
                e && this._set(p(e))
            }
            function f(e, t) {
                this.name = e,
                this.zones = t
            }
            function b(e) {
                var t = e.toTimeString()
                  , s = t.match(/\([a-z ]+\)/i);
                "GMT" === (s = s && s[0] ? (s = s[0].match(/[A-Z]/g)) ? s.join("") : void 0 : (s = t.match(/[A-Z]{3,5}/g)) ? s[0] : void 0) && (s = void 0),
                this.at = +e,
                this.abbr = s,
                this.offset = e.getTimezoneOffset()
            }
            function v(e) {
                this.zone = e,
                this.offsetScore = 0,
                this.abbrScore = 0
            }
            function x(e, t) {
                return e.offsetScore !== t.offsetScore ? e.offsetScore - t.offsetScore : e.abbrScore !== t.abbrScore ? e.abbrScore - t.abbrScore : e.zone.population !== t.zone.population ? t.zone.population - e.zone.population : t.zone.name.localeCompare(e.zone.name)
            }
            function y(e) {
                return (e || "").toLowerCase().replace(/\//g, "_")
            }
            function w(e) {
                var t, s, a, n;
                for ("string" == typeof e && (e = [e]),
                t = 0; t < e.length; t++)
                    i[n = y(s = (a = e[t].split("|"))[0])] = e[t],
                    l[n] = s,
                    function(e, t) {
                        var s, i;
                        for (h(t),
                        s = 0; s < t.length; s++)
                            r[i = t[s]] = r[i] || {},
                            r[i][e] = !0
                    }(n, a[2].split(" "))
            }
            function k(e, t) {
                var s, n = i[e = y(e)];
                return n instanceof _ ? n : "string" == typeof n ? (n = new _(n),
                i[e] = n,
                n) : a[e] && t !== k && (s = k(a[e], k)) ? ((n = i[e] = new _)._set(s),
                n.name = l[e],
                n) : null
            }
            function j(e) {
                var t, s, i, n;
                for ("string" == typeof e && (e = [e]),
                t = 0; t < e.length; t++)
                    i = y((s = e[t].split("|"))[0]),
                    n = y(s[1]),
                    a[i] = n,
                    l[i] = s[0],
                    a[n] = i,
                    l[n] = s[1]
            }
            function N(e) {
                var t = "X" === e._f || "x" === e._f;
                return !!(e._a && void 0 === e._tzm && !t)
            }
            function A(e) {
                "undefined" != typeof console && "function" == typeof console.error && console.error(e)
            }
            function B(t) {
                var s, i = Array.prototype.slice.call(arguments, 0, -1), a = arguments[arguments.length - 1], n = e.utc.apply(null, i);
                return !e.isMoment(t) && N(n) && (s = k(a)) && n.add(s.parse(n), "minutes"),
                n.tz(a),
                n
            }
            (c < 2 || 2 === c && d < 6) && A("Moment Timezone requires Moment.js >= 2.6.0. You are using Moment.js " + e.version + ". See momentjs.com"),
            _.prototype = {
                _set: function(e) {
                    this.name = e.name,
                    this.abbrs = e.abbrs,
                    this.untils = e.untils,
                    this.offsets = e.offsets,
                    this.population = e.population
                },
                _index: function(e) {
                    var t;
                    if ((t = function(e, t) {
                        var s, i = t.length;
                        if (e < t[0])
                            return 0;
                        if (i > 1 && t[i - 1] === 1 / 0 && e >= t[i - 2])
                            return i - 1;
                        if (e >= t[i - 1])
                            return -1;
                        for (var a = 0, n = i - 1; n - a > 1; )
                            t[s = Math.floor((a + n) / 2)] <= e ? a = s : n = s;
                        return n
                    }(+e, this.untils)) >= 0)
                        return t
                },
                countries: function() {
                    var e = this.name;
                    return Object.keys(n).filter(function(t) {
                        return -1 !== n[t].zones.indexOf(e)
                    })
                },
                parse: function(e) {
                    var t, s, i, a, n = +e, l = this.offsets, r = this.untils, o = r.length - 1;
                    for (a = 0; a < o; a++)
                        if (t = l[a],
                        s = l[a + 1],
                        i = l[a ? a - 1 : a],
                        t < s && B.moveAmbiguousForward ? t = s : t > i && B.moveInvalidForward && (t = i),
                        n < r[a] - 6e4 * t)
                            return l[a];
                    return l[o]
                },
                abbr: function(e) {
                    return this.abbrs[this._index(e)]
                },
                offset: function(e) {
                    return A("zone.offset has been deprecated in favor of zone.utcOffset"),
                    this.offsets[this._index(e)]
                },
                utcOffset: function(e) {
                    return this.offsets[this._index(e)]
                }
            },
            v.prototype.scoreOffsetAt = function(e) {
                this.offsetScore += Math.abs(this.zone.utcOffset(e.at) - e.offset),
                this.zone.abbr(e.at).replace(/[^A-Z]/g, "") !== e.abbr && this.abbrScore++
            }
            ,
            B.version = "0.5.46",
            B.dataVersion = "",
            B._zones = i,
            B._links = a,
            B._names = l,
            B._countries = n,
            B.add = w,
            B.link = j,
            B.load = function(e) {
                w(e.zones),
                j(e.links),
                function(e) {
                    var t, s, i, a;
                    if (e && e.length)
                        for (t = 0; t < e.length; t++)
                            s = (a = e[t].split("|"))[0].toUpperCase(),
                            i = a[1].split(" "),
                            n[s] = new f(s,i)
                }(e.countries),
                B.dataVersion = e.version
            }
            ,
            B.zone = k,
            B.zoneExists = function e(t) {
                return e.didShowError || (e.didShowError = !0,
                A("moment.tz.zoneExists('" + t + "') has been deprecated in favor of !moment.tz.zone('" + t + "')")),
                !!k(t)
            }
            ,
            B.guess = function(e) {
                return (!s || e) && (s = function() {
                    try {
                        var e = Intl.DateTimeFormat().resolvedOptions().timeZone;
                        if (e && e.length > 3) {
                            var t = l[y(e)];
                            if (t)
                                return t;
                            A("Moment Timezone found " + e + " from the Intl api, but did not have that data loaded.")
                        }
                    } catch (e) {}
                    var s, i, a, n = function() {
                        var e, t, s, i, a = new Date().getFullYear() - 2, n = new b(new Date(a,0,1)), l = n.offset, r = [n];
                        for (i = 1; i < 48; i++)
                            (s = new Date(a,i,1).getTimezoneOffset()) !== l && (r.push(e = function(e, t) {
                                for (var s, i; i = ((t.at - e.at) / 12e4 | 0) * 6e4; )
                                    (s = new b(new Date(e.at + i))).offset === e.offset ? e = s : t = s;
                                return e
                            }(n, t = new b(new Date(a,i,1)))),
                            r.push(new b(new Date(e.at + 6e4))),
                            n = t,
                            l = s);
                        for (i = 0; i < 4; i++)
                            r.push(new b(new Date(a + i,0,1))),
                            r.push(new b(new Date(a + i,6,1)));
                        return r
                    }(), o = n.length, c = function(e) {
                        var t, s, i, a, n = e.length, o = {}, c = [], d = {};
                        for (t = 0; t < n; t++)
                            if (i = e[t].offset,
                            !d.hasOwnProperty(i)) {
                                for (s in a = r[i] || {})
                                    a.hasOwnProperty(s) && (o[s] = !0);
                                d[i] = !0
                            }
                        for (t in o)
                            o.hasOwnProperty(t) && c.push(l[t]);
                        return c
                    }(n), d = [];
                    for (i = 0; i < c.length; i++) {
                        for (a = 0,
                        s = new v(k(c[i]),o); a < o; a++)
                            s.scoreOffsetAt(n[a]);
                        d.push(s)
                    }
                    return d.sort(x),
                    d.length > 0 ? d[0].zone.name : void 0
                }()),
                s
            }
            ,
            B.names = function() {
                var e, t = [];
                for (e in l)
                    l.hasOwnProperty(e) && (i[e] || i[a[e]]) && l[e] && t.push(l[e]);
                return t.sort()
            }
            ,
            B.Zone = _,
            B.unpack = p,
            B.unpackBase60 = m,
            B.needsOffset = N,
            B.moveInvalidForward = !0,
            B.moveAmbiguousForward = !1,
            B.countries = function() {
                return Object.keys(n)
            }
            ,
            B.zonesForCountry = function(e, t) {
                if (!(e = n[e.toUpperCase()] || null))
                    return null;
                var s = e.zones.sort();
                return t ? s.map(function(e) {
                    var t = k(e);
                    return {
                        name: e,
                        offset: t.utcOffset(new Date)
                    }
                }) : s
            }
            ;
            var D = e.fn;
            function C(e) {
                return function() {
                    return this._z ? this._z.abbr(this) : e.call(this)
                }
            }
            function Z(e) {
                return function() {
                    return this._z = null,
                    e.apply(this, arguments)
                }
            }
            e.tz = B,
            e.defaultZone = null,
            e.updateOffset = function(t, s) {
                var i, a = e.defaultZone;
                if (void 0 === t._z && (a && N(t) && !t._isUTC && t.isValid() && (t._d = e.utc(t._a)._d,
                t.utc().add(a.parse(t), "minutes")),
                t._z = a),
                t._z) {
                    if (16 > Math.abs(i = t._z.utcOffset(t)) && (i /= 60),
                    void 0 !== t.utcOffset) {
                        var n = t._z;
                        t.utcOffset(-i, s),
                        t._z = n
                    } else
                        t.zone(i, s)
                }
            }
            ,
            D.tz = function(t, s) {
                if (t) {
                    if ("string" != typeof t)
                        throw Error("Time zone name must be a string, got " + t + " [" + typeof t + "]");
                    return this._z = k(t),
                    this._z ? e.updateOffset(this, s) : A("Moment Timezone has no data for " + t + ". See http://momentjs.com/timezone/docs/#/data-loading/."),
                    this
                }
                if (this._z)
                    return this._z.name
            }
            ,
            D.zoneName = C(D.zoneName),
            D.zoneAbbr = C(D.zoneAbbr),
            D.utc = Z(D.utc),
            D.local = Z(D.local),
            D.utcOffset = (t = D.utcOffset,
            function() {
                return arguments.length > 0 && (this._z = null),
                t.apply(this, arguments)
            }
            ),
            e.tz.setDefault = function(t) {
                return (c < 2 || 2 === c && d < 9) && A("Moment Timezone setDefault() requires Moment.js >= 2.9.0. You are using Moment.js " + e.version + "."),
                e.defaultZone = t ? k(t) : null,
                e
            }
            ;
            var S = e.momentProperties;
            return "[object Array]" === Object.prototype.toString.call(S) ? (S.push("_z"),
            S.push("_a")) : S && (S._z = null),
            e
        }
        ,
        e.exports ? e.exports = n(s(19212)) : (i = [s(19212)],
        void 0 === (a = n.apply(t, i)) || (e.exports = a))
    },
    87138: function(e, t, s) {
        "use strict";
        s.d(t, {
            default: function() {
                return a.a
            }
        });
        var i = s(231)
          , a = s.n(i)
    },
    7291: function(e, t, s) {
        "use strict";
        s.d(t, {
            Z: function() {
                return r
            }
        });
        var i = s(57437)
          , a = s(2265)
          , n = s(762);
        let l = {
            "get-notified": {
                headerTitle: "Get Notified",
                image: "/images/casino/get-notified-banner.png",
                title: (0,
                i.jsxs)(i.Fragment, {
                    children: ["Casino goes ", (0,
                    i.jsx)("span", {
                        style: {
                            color: "#00FF77"
                        },
                        children: "live"
                    }), " May 15th"]
                }),
                description: null,
                showDateBox: !1,
                dateLabel: "",
                dateValue: ""
            },
            "blockdag-originals": {
                headerTitle: "BlockDAG Originals",
                image: "/images/casino/originals-banner.png",
                title: "BlockDAG Originals Coming May 15th",
                description: "Dice, Keno, Limbo, Mines, Plinko and Blackjack — all provably fair, built on-chain. Get notified when they go live.",
                showDateBox: !0,
                dateLabel: "Games Launch",
                dateValue: "May 15th, 2026"
            },
            "crash-games": {
                headerTitle: "Crash Games",
                image: "/images/casino/crash-banner.png",
                title: "When will you cash out?",
                description: "Zombie Carnival, Gold Train, Gorilla Mayhem and more crash games launch May 15th. Provably fair, every outcome verifiable on-chain.",
                showDateBox: !0,
                dateLabel: "Crash Games Launch",
                dateValue: "May 15th, 2026"
            },
            "live-casino": {
                headerTitle: "Live Casino",
                image: "/images/casino/live-banner.png",
                title: "Real Dealers Go Live May 15th",
                description: "Evolution and Pragmatic Play live tables Blackjack, Roulette, Baccarat and Game Shows. Real-time, real stakes, on-chain.",
                showDateBox: !0,
                dateLabel: "Live Casino Launch",
                dateValue: "May 15th, 2026"
            },
            "slot-games": {
                headerTitle: "Slot Games",
                image: "/images/casino/slot-banner.png",
                title: "Slots Arriving May 15th",
                description: "Pragmatic Play, PG Soft, Hacksaw Gaming and more. Get notified first — early registrants receive an exclusive welcome bonus.",
                showDateBox: !0,
                dateLabel: "Slots Launch",
                dateValue: "May 15th, 2026"
            },
            sports: {
                headerTitle: "Sports Betting",
                image: "/images/casino/sports-banner.png",
                title: "Sports Live Now — Betting Opens May 15th",
                description: "Browse matches and odds now. Placing bets activates once our sportsbook licence is confirmed — football, basketball, tennis and 30+ more sports.",
                showDateBox: !0,
                dateLabel: "Betting Opens",
                dateValue: "May 15th, 2026"
            }
        };
        function r(e) {
            let {show: t, onClose: s, variant: i, ctLondon: r="2026-05-14 18:00", dateLabel: o, dateValue: c} = e
              , d = l[i];
            return null != o || d.dateLabel,
            null != c || d.dateValue,
            (0,
            a.useEffect)( () => {
                t && ((0,
                n.bb)(),
                s())
            }
            , [t]),
            null
        }
    },
    64846: function(e, t, s) {
        "use strict";
        s.d(t, {
            default: function() {
                return c
            }
        });
        var i = s(57437)
          , a = s(66648)
          , n = s(16700)
          , l = s(42625)
          , r = s(36730);
        let o = [{
            title: "Casino",
            image: "/images/home/cards/casino-banner.webp",
            mobileImage: "/images/home/cards/casino-banner-mobile.webp",
            variant: "get-notified"
        }, {
            title: "Sports",
            image: "/images/home/cards/sports-banner.webp",
            mobileImage: "/images/home/cards/sports-banner-mobile.webp",
            variant: "sports"
        }];
        function c() {
            let {notify: e} = (0,
            r.$)();
            return (0,
            i.jsx)("section", {
                children: (0,
                i.jsx)(l.Z, {
                    children: (0,
                    i.jsx)("div", {
                        className: "grid grid-cols-2 gap-3 md:gap-4",
                        children: o.map(t => (0,
                        i.jsxs)("button", {
                            type: "button",
                            onClick: () => e(t.variant),
                            className: "relative group text-left w-full rounded-s-16 overflow-hidden",
                            children: [(0,
                            i.jsx)(a.default, {
                                src: t.image,
                                alt: t.title,
                                width: 572,
                                height: 110,
                                className: "w-full h-auto hidden md:block"
                            }), (0,
                            i.jsx)(a.default, {
                                src: t.mobileImage,
                                alt: t.title,
                                width: 179,
                                height: 100,
                                className: "w-full h-auto block md:hidden"
                            }), (0,
                            i.jsx)("h5", {
                                className: n.BD + " uppercase absolute left-s-8 top-s-8 text-[#000A1E] md:text-[#030D43] md:top-1/2 md:left-s-40 md:-translate-y-1/2 text-s-24 md:text-s-44 font-extrabold group-hover:scale-110 transition-all duration-300 md:pt-s-8",
                                children: t.title
                            })]
                        }, t.title))
                    })
                })
            })
        }
    },
    39332: function(e, t, s) {
        "use strict";
        s.d(t, {
            default: function() {
                return b
            }
        });
        var i = s(57437)
          , a = s(2265)
          , n = s(66648)
          , l = s(53267)
          , r = s(5540)
          , o = s(44839)
          , c = s(16700)
          , d = s(78002);
        let u = [{
            name: "BLOCKDAG ORIGINALS",
            slug: "blockdag-originals",
            gameCount: 7
        }, {
            name: "TRENDING SLOTS",
            slug: "trending-slots",
            gameCount: 7
        }, {
            name: "New Releases",
            slug: "new-releases",
            gameCount: 7
        }, {
            name: "LIVE CASINO",
            slug: "live-casino",
            gameCount: 7
        }, {
            name: "Crash Games",
            slug: "crash-games",
            gameCount: 7
        }]
          , m = {
            "blockdag-originals": [{
                id: "bdag-orig-1",
                slug: "blockdag-blackjack",
                name: "BlockDAG Blackjack",
                imageUrl: "/mocks/games/originals-1.webp"
            }, {
                id: "bdag-orig-2",
                slug: "blockdag-blackjack-classic",
                name: "BlockDAG Blackjack Classic",
                imageUrl: "/mocks/games/originals-2.webp"
            }, {
                id: "bdag-orig-3",
                slug: "blockdag-blackjack-pro",
                name: "BlockDAG Blackjack Pro",
                imageUrl: "/mocks/games/originals-3.webp"
            }, {
                id: "bdag-orig-4",
                slug: "blockdag-blackjack-vip",
                name: "BlockDAG Blackjack VIP",
                imageUrl: "/mocks/games/originals-4.webp"
            }, {
                id: "bdag-orig-5",
                slug: "blockdag-blackjack-turbo",
                name: "BlockDAG Blackjack Turbo",
                imageUrl: "/mocks/games/originals-5.webp"
            }, {
                id: "bdag-orig-6",
                slug: "blockdag-blackjack-live",
                name: "BlockDAG Blackjack Live",
                imageUrl: "/mocks/games/originals-6.webp"
            }, {
                id: "bdag-orig-7",
                slug: "blockdag-blackjack-elite",
                name: "BlockDAG Blackjack Elite",
                imageUrl: "/mocks/games/originals-7.webp"
            }],
            "trending-slots": [{
                id: "trend-slot-1",
                slug: "blockdag-slot-fortune",
                name: "BlockDAG Fortune Slot",
                imageUrl: "/mocks/games/slot-1.webp"
            }, {
                id: "trend-slot-2",
                slug: "blockdag-slot-golden",
                name: "BlockDAG Golden Reels",
                imageUrl: "/mocks/games/slot-2.webp"
            }, {
                id: "trend-slot-3",
                slug: "blockdag-slot-mega",
                name: "BlockDAG Mega Spin",
                imageUrl: "/mocks/games/slot-3.webp"
            }, {
                id: "trend-slot-4",
                slug: "blockdag-slot-wildfire",
                name: "BlockDAG Wildfire",
                imageUrl: "/mocks/games/slot-4.webp"
            }, {
                id: "trend-slot-5",
                slug: "blockdag-slot-crypto",
                name: "BlockDAG Crypto Rush",
                imageUrl: "/mocks/games/slot-5.webp"
            }, {
                id: "trend-slot-6",
                slug: "blockdag-slot-diamond",
                name: "BlockDAG Diamond Strike",
                imageUrl: "/mocks/games/slot-6.webp"
            }, {
                id: "trend-slot-7",
                slug: "blockdag-slot-neon",
                name: "BlockDAG Neon Spin",
                imageUrl: "/mocks/games/slot-7.webp"
            }],
            "new-releases": [{
                id: "new-1",
                slug: "blockdag-new-1",
                name: "BlockDAG Nova Blast",
                imageUrl: "/mocks/games/new-1.webp"
            }, {
                id: "new-2",
                slug: "blockdag-new-2",
                name: "BlockDAG Star Rush",
                imageUrl: "/mocks/games/new-2.webp"
            }, {
                id: "new-3",
                slug: "blockdag-new-3",
                name: "BlockDAG Neon Fever",
                imageUrl: "/mocks/games/new-3.webp"
            }, {
                id: "new-4",
                slug: "blockdag-new-4",
                name: "BlockDAG Chain Breaker",
                imageUrl: "/mocks/games/new-4.webp"
            }, {
                id: "new-5",
                slug: "blockdag-new-5",
                name: "BlockDAG Pixel Vault",
                imageUrl: "/mocks/games/new-5.webp"
            }, {
                id: "new-6",
                slug: "blockdag-new-6",
                name: "BlockDAG Lunar Edge",
                imageUrl: "/mocks/games/new-6.webp"
            }, {
                id: "new-7",
                slug: "blockdag-new-7",
                name: "BlockDAG Solar Surge",
                imageUrl: "/mocks/games/new-7.webp"
            }],
            "live-casino": [{
                id: "live-1",
                slug: "blockdag-live-1",
                name: "BlockDAG Live Roulette",
                imageUrl: "/mocks/games/live-1.webp"
            }, {
                id: "live-2",
                slug: "blockdag-live-2",
                name: "BlockDAG Live Baccarat",
                imageUrl: "/mocks/games/live-2.webp"
            }, {
                id: "live-3",
                slug: "blockdag-live-3",
                name: "BlockDAG Live Poker",
                imageUrl: "/mocks/games/live-3.webp"
            }, {
                id: "live-4",
                slug: "blockdag-live-4",
                name: "BlockDAG Live Dragon Tiger",
                imageUrl: "/mocks/games/live-4.webp"
            }, {
                id: "live-5",
                slug: "blockdag-live-5",
                name: "BlockDAG Live Sic Bo",
                imageUrl: "/mocks/games/live-5.webp"
            }, {
                id: "live-6",
                slug: "blockdag-live-6",
                name: "BlockDAG Live Game Show",
                imageUrl: "/mocks/games/live-6.webp"
            }, {
                id: "live-7",
                slug: "blockdag-live-7",
                name: "BlockDAG Live Craps",
                imageUrl: "/mocks/games/live-7.webp"
            }],
            "crash-games": [{
                id: "crash-1",
                slug: "blockdag-crash-1",
                name: "BlockDAG Crash",
                imageUrl: "/mocks/games/crash-1.webp"
            }, {
                id: "crash-2",
                slug: "blockdag-crash-2",
                name: "BlockDAG Aviator",
                imageUrl: "/mocks/games/crash-2.webp"
            }, {
                id: "crash-3",
                slug: "blockdag-crash-3",
                name: "BlockDAG Rocket Blast",
                imageUrl: "/mocks/games/crash-3.webp"
            }, {
                id: "crash-4",
                slug: "blockdag-crash-4",
                name: "BlockDAG Moon Shot",
                imageUrl: "/mocks/games/crash-4.webp"
            }, {
                id: "crash-5",
                slug: "blockdag-crash-5",
                name: "BlockDAG Hash Crash",
                imageUrl: "/mocks/games/crash-5.webp"
            }, {
                id: "crash-6",
                slug: "blockdag-crash-6",
                name: "BlockDAG Hyperdrive",
                imageUrl: "/mocks/games/crash-6.webp"
            }, {
                id: "crash-7",
                slug: "blockdag-crash-7",
                name: "BlockDAG Warp Speed",
                imageUrl: "/mocks/games/crash-7.webp"
            }]
        };
        var h = s(42625)
          , g = s(36730);
        s(43034);
        var p = s(18573);
        let _ = {
            "blockdag-originals": "blockdag-originals",
            "trending-slots": "slot-games",
            "new-releases": "get-notified",
            "live-casino": "live-casino",
            "crash-games": "crash-games"
        };
        function f(e) {
            var t, s;
            let {category: u, games: m} = e
              , h = (0,
            a.useRef)(null)
              , [f,b] = (0,
            a.useState)(!0)
              , [v,x] = (0,
            a.useState)(!1)
              , y = (0,
            d.Z)()
              , w = (null !== (t = null == y ? void 0 : y.width) && void 0 !== t ? t : 0) <= 991
              , {notify: k} = (0,
            g.$)()
              , j = null !== (s = _[u.slug]) && void 0 !== s ? s : "get-notified";
            return (0,
            i.jsxs)("div", {
                className: "mb-4 w-full last:mb-0 md:mb-3",
                children: [(0,
                i.jsxs)("div", {
                    className: "mb-3 flex w-full items-center justify-between gap-2",
                    children: [(0,
                    i.jsx)("span", {
                        className: (0,
                        o.Z)(c.BD, "flex flex-1 items-center gap-2 pt-2 font-bold tracking-tight uppercase text-white text-xl md:text-2xl"),
                        children: u.name
                    }), (0,
                    i.jsxs)("div", {
                        className: "flex gap-1",
                        children: [(0,
                        i.jsx)("button", {
                            type: "button",
                            onClick: () => k(j),
                            className: "flex h-[28px] min-w-max items-center justify-center rounded-[6px] bg-white/10 px-3 text-xs text-white hover:bg-white/20 transition-colors",
                            children: "View all"
                        }), (0,
                        i.jsx)("button", {
                            onClick: () => {
                                var e;
                                return null === (e = h.current) || void 0 === e ? void 0 : e.swiper.slidePrev()
                            }
                            ,
                            className: (0,
                            o.Z)("flex h-[28px] w-[28px] items-center justify-center rounded-[6px] bg-white/10 transition-opacity hover:bg-white/20", f && "opacity-30"),
                            children: (0,
                            i.jsx)(p.Z.Chevron, {
                                width: 16,
                                height: 16,
                                className: "rotate-90 text-white"
                            })
                        }), (0,
                        i.jsx)("button", {
                            onClick: () => {
                                var e;
                                return null === (e = h.current) || void 0 === e ? void 0 : e.swiper.slideNext()
                            }
                            ,
                            className: (0,
                            o.Z)("flex h-[28px] w-[28px] items-center justify-center rounded-[6px] bg-white/10 transition-opacity hover:bg-white/20", v && "opacity-30"),
                            children: (0,
                            i.jsx)(p.Z.Chevron, {
                                width: 16,
                                height: 16,
                                className: "-rotate-90 text-white"
                            })
                        })]
                    })]
                }), (0,
                i.jsx)(l.tq, {
                    ref: h,
                    pagination: !1,
                    navigation: !1,
                    speed: 300,
                    modules: [r.Rv, r.Gk],
                    freeMode: {
                        enabled: !0,
                        momentum: !0,
                        momentumRatio: .6,
                        momentumBounce: !0,
                        momentumBounceRatio: .8
                    },
                    mousewheel: {
                        forceToAxis: !0,
                        sensitivity: 1,
                        releaseOnEdges: !0
                    },
                    breakpoints: {
                        0: {
                            slidesPerView: 3
                        },
                        992: {
                            slidesPerView: 6
                        }
                    },
                    spaceBetween: w ? 7 : 12,
                    onSlideChange: e => {
                        b(e.isBeginning);
                        let t = "number" == typeof e.params.slidesPerView ? e.params.slidesPerView : 1;
                        x(e.activeIndex >= e.slides.length - Math.ceil(t))
                    }
                    ,
                    loop: !1,
                    className: "py-3",
                    children: m.map( (e, t) => (0,
                    i.jsx)(l.o5, {
                        className: "aspect-[193/255] w-full rounded-xl cursor-pointer transition-transform duration-300 hover:-translate-y-1",
                        children: (0,
                        i.jsx)("button", {
                            type: "button",
                            onClick: () => k(j),
                            className: "block h-full w-full overflow-hidden rounded-xl",
                            children: (0,
                            i.jsx)(n.default, {
                                src: e.imageUrl,
                                alt: e.name,
                                width: 193,
                                height: 255,
                                className: "h-full w-full object-cover",
                                loading: 0 === t ? "eager" : "lazy"
                            })
                        })
                    }, e.id))
                })]
            })
        }
        function b() {
            return (0,
            i.jsx)(h.Z, {
                children: u.map(e => {
                    var t;
                    let s = null !== (t = m[e.slug]) && void 0 !== t ? t : [];
                    return (0,
                    i.jsx)(f, {
                        category: e,
                        games: s
                    }, e.slug)
                }
                )
            })
        }
    },
    36730: function(e, t, s) {
        "use strict";
        s.d(t, {
            $: function() {
                return r
            },
            default: function() {
                return o
            }
        });
        var i = s(57437)
          , a = s(2265)
          , n = s(7291);
        let l = (0,
        a.createContext)(null);
        function r() {
            let e = (0,
            a.useContext)(l);
            if (!e)
                throw Error("useHomeNotify must be used inside HomeNotifyProvider");
            return e
        }
        function o(e) {
            let {children: t} = e
              , [s,r] = (0,
            a.useState)(!1)
              , [o,c] = (0,
            a.useState)("get-notified");
            return (0,
            i.jsxs)(l.Provider, {
                value: {
                    notify: e => {
                        c(e),
                        r(!0)
                    }
                },
                children: [t, (0,
                i.jsx)(n.Z, {
                    show: s,
                    onClose: () => r(!1),
                    variant: o
                })]
            })
        }
    },
    18174: function(e, t, s) {
        "use strict";
        s.d(t, {
            default: function() {
                return p
            }
        });
        var i = s(57437)
          , a = s(66648)
          , n = s(53267)
          , l = s(5540)
          , r = s(44839)
          , o = s(2265)
          , c = s(78002)
          , d = s(16700)
          , u = s(42625);
        s(43034),
        s(17322);
        let m = Array.from({
            length: 47
        }, (e, t) => "/providers/1-".concat(t, ".png"))
          , h = Array.from({
            length: Math.ceil(m.length / 15)
        }, (e, t) => m.slice(15 * t, (t + 1) * 15))
          , g = e => {
            let {count: t} = e;
            return (0,
            i.jsx)("div", {
                className: "grid grid-cols-3 md:grid-cols-8 gap-x-4 gap-y-6",
                children: Array.from({
                    length: t
                }).map( (e, t) => (0,
                i.jsx)("div", {
                    className: "aspect-[123/56] w-full overflow-hidden rounded-md bg-white/5 animate-pulse"
                }, t))
            })
        }
        ;
        function p() {
            var e;
            let t = (0,
            c.Z)()
              , s = (null !== (e = null == t ? void 0 : t.width) && void 0 !== e ? e : 0) <= 991
              , [p,_] = (0,
            o.useState)(!1);
            return ((0,
            o.useEffect)( () => {
                _(!0)
            }
            , []),
            p) ? s ? (0,
            i.jsx)(u.Z, {
                children: (0,
                i.jsx)(n.tq, {
                    modules: [l.tl],
                    pagination: {
                        clickable: !0
                    },
                    spaceBetween: 12,
                    slidesPerView: 1,
                    className: (0,
                    r.Z)("homeProviderListSwiper", "[&_.swiper-pagination]:!bottom-4", "[&_.swiper-pagination-bullet]:!h-1 [&_.swiper-pagination-bullet]:!w-8", "[&_.swiper-pagination-bullet]:!mx-0", "[&_.swiper-pagination-bullet]:!rounded-none", "[&_.swiper-pagination-bullet]:!bg-white/20", "[&_.swiper-pagination-bullet]:!opacity-100", "[&_.swiper-pagination-bullet-active]:!bg-white"),
                    children: h.map( (e, t) => (0,
                    i.jsx)(n.o5, {
                        children: (0,
                        i.jsxs)("div", {
                            className: "rounded-2xl pb-12",
                            children: [(0,
                            i.jsx)("h2", {
                                className: (0,
                                r.Z)(d.BD, "mb-5 text-center text-lg font-bold tracking-[0.2em] text-white/90 uppercase"),
                                children: "Providers"
                            }), (0,
                            i.jsx)("div", {
                                className: "grid grid-cols-3 gap-x-4 gap-y-6",
                                children: e.map( (e, s) => (0,
                                i.jsx)("div", {
                                    className: "flex items-center justify-center",
                                    children: (0,
                                    i.jsx)(a.default, {
                                        src: e,
                                        alt: "Provider ".concat(15 * t + s + 1),
                                        width: 96,
                                        height: 44,
                                        className: "h-auto max-h-full w-auto max-w-full object-contain"
                                    })
                                }, e))
                            })]
                        })
                    }, t))
                })
            }) : (0,
            i.jsx)(u.Z, {
                children: (0,
                i.jsxs)("div", {
                    className: "rounded-2xl p-6 md:p-8",
                    children: [(0,
                    i.jsx)("h2", {
                        className: (0,
                        r.Z)(d.BD, "mb-6 text-center text-lg font-bold tracking-[0.2em] text-white/90 uppercase"),
                        children: "Providers"
                    }), (0,
                    i.jsx)("div", {
                        className: "grid grid-cols-3 md:grid-cols-8 gap-x-4 gap-y-6",
                        children: m.map( (e, t) => (0,
                        i.jsx)("div", {
                            className: "flex items-center justify-center",
                            children: (0,
                            i.jsx)(a.default, {
                                src: e,
                                alt: "Provider ".concat(t + 1),
                                width: 96,
                                height: 44,
                                className: "h-auto max-h-full w-auto max-w-full object-contain"
                            })
                        }, e))
                    })]
                })
            }) : (0,
            i.jsx)(u.Z, {
                children: (0,
                i.jsxs)("div", {
                    className: "rounded-2xl bg-[#0B1F33] p-6 md:p-8",
                    children: [(0,
                    i.jsx)("div", {
                        className: "mx-auto mb-6 h-4 w-24 rounded bg-white/10 animate-pulse"
                    }), (0,
                    i.jsx)(g, {
                        count: s ? 15 : 24
                    })]
                })
            })
        }
    },
    43570: function(e, t, s) {
        "use strict";
        s.d(t, {
            default: function() {
                return p
            }
        });
        var i = s(57437)
          , a = s(66648)
          , n = s(53267)
          , l = s(5540)
          , r = s(44839)
          , o = s(2265)
          , c = s(78002)
          , d = s(16700);
        let u = [{
            title: "Football",
            slug: "/sports/soccer-1",
            img: "/mocks/sports/sports-1-n.webp"
        }, {
            title: "Basketball",
            slug: "/sports/basketball-2",
            img: "/mocks/sports/sports-2-n.webp"
        }, {
            title: "Volleyball",
            slug: "/sports/volleyball-23",
            img: "/mocks/sports/sports-3-n.webp"
        }, {
            title: "Baseball",
            slug: "/sports/baseball-3",
            img: "/mocks/sports/sports-4-n.webp"
        }, {
            title: "American Football",
            slug: "/sports/american-football-16",
            img: "/mocks/sports/sports-5-n.webp"
        }, {
            title: "Tennis",
            slug: "/sports/tennis-5",
            img: "/mocks/sports/sports-6-n.webp"
        }, {
            title: "Handball",
            slug: "/sports/handball-6",
            img: "/mocks/sports/sports-7-n.webp"
        }, {
            title: "Table Tennis",
            slug: "/sports/table-tennis-20",
            img: "/mocks/sports/sports-8-n.webp"
        }];
        var m = s(42625)
          , h = s(18573)
          , g = s(36730);
        function p() {
            var e;
            let {notify: t} = (0,
            g.$)()
              , s = (0,
            c.Z)()
              , p = (null !== (e = null == s ? void 0 : s.width) && void 0 !== e ? e : 0) <= 991
              , _ = (0,
            o.useRef)(null)
              , [f,b] = (0,
            o.useState)(!1)
              , [v,x] = (0,
            o.useState)(!0)
              , [y,w] = (0,
            o.useState)(!1);
            return (0,
            o.useEffect)( () => {
                b(!0)
            }
            , []),
            (0,
            i.jsx)(m.Z, {
                children: (0,
                i.jsxs)("div", {
                    className: "mb-4 last:mb-0 md:mb-3",
                    children: [(0,
                    i.jsxs)("div", {
                        className: "mb-3 flex flex-wrap items-center justify-between gap-2",
                        children: [(0,
                        i.jsx)("h2", {
                            className: (0,
                            r.Z)(d.BD, "flex flex-1 items-center gap-2 pt-2 font-bold tracking-tight uppercase text-white text-xl md:text-2xl"),
                            children: "Sports Bets"
                        }), p && (0,
                        i.jsx)("div", {
                            className: "flex items-center justify-between gap-4",
                            children: (0,
                            i.jsxs)("div", {
                                className: "flex gap-1",
                                children: [(0,
                                i.jsx)("button", {
                                    type: "button",
                                    onClick: () => t("sports"),
                                    className: "flex h-[28px] min-w-max items-center justify-center rounded-[6px] bg-white/10 px-3 text-xs text-white hover:bg-white/20 transition-colors",
                                    children: "View all"
                                }), (0,
                                i.jsx)("button", {
                                    onClick: () => {
                                        var e;
                                        return null === (e = _.current) || void 0 === e ? void 0 : e.swiper.slidePrev()
                                    }
                                    ,
                                    className: (0,
                                    r.Z)("flex h-[28px] w-[28px] items-center justify-center rounded-[6px] bg-white/10 transition-opacity hover:bg-white/20", v && "opacity-30"),
                                    children: (0,
                                    i.jsx)(h.Z.Chevron, {
                                        width: 16,
                                        height: 16,
                                        className: "rotate-90 text-white"
                                    })
                                }), (0,
                                i.jsx)("button", {
                                    onClick: () => {
                                        var e;
                                        return null === (e = _.current) || void 0 === e ? void 0 : e.swiper.slideNext()
                                    }
                                    ,
                                    className: (0,
                                    r.Z)("flex h-[28px] w-[28px] items-center justify-center rounded-[6px] bg-white/10 transition-opacity hover:bg-white/20", y && "opacity-30"),
                                    children: (0,
                                    i.jsx)(h.Z.Chevron, {
                                        width: 16,
                                        height: 16,
                                        className: "-rotate-90 text-white"
                                    })
                                })]
                            })
                        })]
                    }), f ? (0,
                    i.jsx)(n.tq, {
                        ref: _,
                        pagination: !1,
                        navigation: !1,
                        speed: 300,
                        modules: [l.Rv, l.Gk],
                        freeMode: {
                            enabled: !0,
                            momentum: !0,
                            momentumRatio: .6,
                            momentumBounce: !0,
                            momentumBounceRatio: .8
                        },
                        mousewheel: {
                            forceToAxis: !0,
                            sensitivity: 1,
                            releaseOnEdges: !0
                        },
                        breakpoints: {
                            0: {
                                slidesPerView: 3
                            },
                            992: {
                                slidesPerView: 8
                            }
                        },
                        spaceBetween: p ? 4 : 12,
                        onSlideChange: e => {
                            x(e.isBeginning);
                            let t = "number" == typeof e.params.slidesPerView ? e.params.slidesPerView : 1;
                            w(e.activeIndex >= e.slides.length - Math.ceil(t))
                        }
                        ,
                        loop: !1,
                        className: "py-4",
                        children: u.map( (e, s) => (0,
                        i.jsx)(n.o5, {
                            className: "w-full cursor-pointer overflow-hidden rounded-xl transition-transform duration-300 hover:-translate-y-1",
                            children: (0,
                            i.jsx)("button", {
                                type: "button",
                                onClick: () => t("sports"),
                                className: "block h-full w-full",
                                children: (0,
                                i.jsx)(a.default, {
                                    src: e.img,
                                    alt: e.title,
                                    width: 149,
                                    height: 146,
                                    className: "h-full w-full",
                                    unoptimized: !0
                                })
                            })
                        }, s))
                    }) : (0,
                    i.jsx)("div", {
                        className: "grid grid-cols-3 md:grid-cols-8 gap-3 py-4",
                        children: Array.from({
                            length: p ? 6 : 8
                        }).map( (e, t) => (0,
                        i.jsx)("div", {
                            className: "aspect-square w-full cursor-pointer overflow-hidden rounded-xl bg-white/5 animate-pulse"
                        }, t))
                    })]
                })
            })
        }
        s(43034)
    },
    42955: function(e, t, s) {
        "use strict";
        s.d(t, {
            default: function() {
                return h
            }
        });
        var i = s(57437)
          , a = s(32913)
          , n = s(45814)
          , l = s.n(n)
          , r = s(42625)
          , o = s(44839)
          , c = s(87580)
          , d = s(66648)
          , u = s(16700)
          , m = s(70499);
        function h(e) {
            let {} = e;
            return (0,
            i.jsx)(a.Z, {
                className: (0,
                o.Z)(l().hero),
                children: (0,
                i.jsxs)(r.Z, {
                    className: (0,
                    o.Z)(l().container),
                    children: [(0,
                    i.jsx)("div", {
                        className: l().top,
                        children: (0,
                        i.jsx)("div", {
                            className: (0,
                            o.Z)(l().content),
                            children: (0,
                            i.jsx)("div", {
                                className: (0,
                                o.Z)(l().texts),
                                children: (0,
                                i.jsxs)(c.default, {
                                    component: "h1",
                                    className: (0,
                                    o.Z)(l().title),
                                    children: ["the Numbers Don’t Lie", (0,
                                    i.jsx)("br", {}), "BlockDAG is rewriting the rules of crypto"]
                                })
                            })
                        })
                    }), (0,
                    i.jsx)("div", {
                        className: l().links,
                        children: (0,
                        i.jsx)("div", {
                            className: l().list,
                            children: [{
                                icon: "/images/key-stats/stat1.svg",
                                title: "312,000+",
                                subtitle: "Holders and Counting",
                                desc: "Growing by 1,000+ daily"
                            }, {
                                icon: "/images/key-stats/stat3.svg",
                                title: "19,000",
                                subtitle: "Miners",
                                desc: "(X10/X30/X100) being shipped & scaling to 2,000/week"
                            }, {
                                icon: "/images/key-stats/stat4.svg",
                                title: "3M+",
                                subtitle: "Users on the X1 App",
                                desc: "Mining BDAG daily"
                            }, {
                                icon: "/images/key-stats/stat5.svg",
                                title: "325,000+",
                                subtitle: "A community across 130+ countries",
                                desc: "Mining BDAG daily"
                            }].map( (e, t) => (0,
                            i.jsx)("div", {
                                className: l().listItem,
                                children: (0,
                                i.jsxs)("div", {
                                    children: [(0,
                                    i.jsx)(d.default, {
                                        src: e.icon,
                                        width: 44,
                                        height: 44,
                                        className: l().icon,
                                        alt: "external"
                                    }), (0,
                                    i.jsx)("h3", {
                                        className: (0,
                                        o.Z)(l().title, u.BD),
                                        children: e.title
                                    }), (0,
                                    i.jsx)("h4", {
                                        className: l().subtitle,
                                        children: e.subtitle
                                    }), (0,
                                    i.jsx)("p", {
                                        className: l().desc,
                                        children: e.desc
                                    })]
                                })
                            }, t))
                        })
                    }), (0,
                    i.jsx)(m.default, {
                        className: l().button,
                        href: "/key-stats",
                        children: "See Details"
                    })]
                })
            })
        }
    },
    29409: function(e, t, s) {
        "use strict";
        s.d(t, {
            default: function() {
                return p
            }
        });
        var i = s(57437)
          , a = s(32913)
          , n = s(42625)
          , l = s(58350)
          , r = s(18573)
          , o = s(47391)
          , c = s.n(o)
          , d = s(2265);
        let u = [{
            q: "How long is the aftersale lasting for?",
            a: "The current BDAG aftersale is scheduled to run until May 7, which also aligns with the planned BlockDAG Casino launch and the transition into the next phase of ecosystem activation. Remaining allocations are limited and the aftersale is expected to close once the final available supply is exhausted."
        }, {
            q: "How does the new vesting system work after Batch 5?",
            a: "Batch 1 to Batch 5 were transitional allocation phases used to distribute the initial circulating supply and move users onto the live vesting infrastructure. Once Batch 5 is completed, the vesting contract becomes the primary allocation system going forward, with distributions handled directly through the smart contract according to the active vesting schedule rather than through additional manual batch releases."
        }, {
            q: "Why was compression applied to allocations?",
            a: "Compression was implemented to protect the long-term tokenomics and prevent excessive dilution entering the live market during the early launch phase. The adjustment applied to purchased allocations during the rollout period and was designed to balance circulating supply, liquidity depth, exchange conditions, and ecosystem sustainability while the network transitioned into open trading."
        }, {
            q: "What utility currently exists inside the BlockDAG ecosystem?",
            a: "The ecosystem now includes the live Layer-1 mainnet, staking, transfers, explorer infrastructure, exchange trading, smart contracts, mining products, NFT marketplace development, bridge integrations, DEX infrastructure, and the upcoming casino and Super App ecosystem. The focus is now shifting from launch delivery into ecosystem utilization and transaction activity."
        }, {
            q: "When is the BDAG Casino going live?",
            a: "The BlockDAG Casino (BETA) is scheduled to go live on 7 May 2026. The casino is designed to create continuous transactional activity around BDAG through gameplay, wagering, rewards, and ecosystem participation. Rather than operating as a standalone platform, it functions as an additional utility layer within the broader ecosystem, driving ongoing demand, wallet activity, and user engagement across the network."
        }, {
            q: "Why are smart wallet claims different from earlier claims?",
            a: "Smart wallets required a new vesting contract architecture because many passkey-based wallets cannot sign or export keys in the same way as traditional wallets. Batch 3 introduced upgraded smart-wallet-compatible claiming infrastructure designed specifically to support these newer wallet systems safely."
        }, {
            q: "What is the long-term goal of BlockDAG?",
            a: "The long-term objective is to build a scalable Layer-1 infrastructure ecosystem powered by real utility, including payments, gaming, DeFi, staking, trading, lending, mining, and consumer applications through the upcoming Super App. The focus is on creating sustained network activity and adoption rather than relying purely on speculation."
        }, {
            q: "Which exchanges is BDAG currently live and trading on?",
            a: "BDAG is now live across more than ten exchanges, including LBank, Coinstore, and BitMart, with additional exchange integrations and listings continuing to roll out as liquidity and ecosystem expansion progress."
        }, {
            q: "When are the physical miners being delivered?",
            a: "Shipping continues progressively across X10, X30, and X100 units as manufacturing, customs clearance, and deployment batches are completed. Users will receive tracking and delivery updates directly as their shipment enters the active fulfillment stage."
        }, {
            q: "Which wallets are compatible with BDAG?",
            a: "BDAG is compatible with major EVM and WalletConnect-supported self-custody wallets, including MetaMask, Trust Wallet, Bitget Wallet, Plus Wallet, Coinbase Wallet, and other WalletConnect-compatible wallets. Users should always use self-custody wallets and not exchange deposit addresses when claiming or interacting with the BDAG network."
        }];
        function m(e) {
            let t;
            let s = /([^\s]+)-\((https?:\/\/[^\s)]+)\)/g
              , a = []
              , n = 0;
            for (; null !== (t = s.exec(e)); )
                t.index > n && a.push(e.slice(n, t.index)),
                a.push((0,
                i.jsx)("a", {
                    href: t[2],
                    target: "_blank",
                    rel: "noopener noreferrer",
                    children: t[1]
                }, t.index)),
                n = t.index + t[0].length;
            return n < e.length && a.push(e.slice(n)),
            a.length > 0 ? a : e
        }
        function h(e) {
            let t = e.split(/(\n+)/);
            return (0,
            i.jsx)("p", {
                children: t.map( (e, t) => {
                    if (e.match(/^\n+$/)) {
                        let s = e.length;
                        return (0,
                        i.jsx)(d.Fragment, {
                            children: Array.from({
                                length: s
                            }).map( (e, t) => (0,
                            i.jsx)("br", {}, t))
                        }, t)
                    }
                    return (0,
                    i.jsx)(d.Fragment, {
                        children: m(e)
                    }, t)
                }
                )
            })
        }
        function g(e) {
            let {q: t, a: s, f: a, a2: n, isOpen: l, onClick: o} = e
              , u = (0,
            d.useRef)(null)
              , [g,p] = (0,
            d.useState)(0);
            return (0,
            d.useEffect)( () => {
                u.current && (l ? p(u.current.scrollHeight) : p(0))
            }
            , [l]),
            (0,
            i.jsxs)("div", {
                className: "".concat(c().accordionItem, " ").concat(l ? c().active : ""),
                children: [(0,
                i.jsxs)("button", {
                    className: c().accordionHeader,
                    onClick: o,
                    children: [(0,
                    i.jsx)("span", {
                        className: c().question,
                        children: t
                    }), (0,
                    i.jsx)("span", {
                        className: c().iconWrapper,
                        children: l ? (0,
                        i.jsx)(r.Z.Minus, {
                            className: c().icon
                        }) : (0,
                        i.jsx)(r.Z.Plus, {
                            className: c().icon
                        })
                    })]
                }), (0,
                i.jsx)("div", {
                    className: c().accordionContent,
                    style: {
                        height: g
                    },
                    ref: u,
                    children: (0,
                    i.jsxs)("div", {
                        className: c().answerWrapper,
                        children: [s && h(s), a && a.length > 0 && (0,
                        i.jsx)("ul", {
                            children: a.map( (e, t) => (0,
                            i.jsx)("li", {
                                children: m(e)
                            }, t))
                        }), n && h(n)]
                    })
                })]
            })
        }
        function p() {
            let[e,t] = (0,
            d.useState)(-1)
              , s = s => {
                t(e === s ? -1 : s)
            }
            ;
            return (0,
            i.jsx)(a.Z, {
                className: c().mainFaqs,
                children: (0,
                i.jsxs)(n.Z, {
                    className: c().container,
                    children: [(0,
                    i.jsx)(l.Z, {
                        align: "left",
                        subtitle: "FAQS",
                        title: "Answers For Common Questions"
                    }), (0,
                    i.jsx)("div", {
                        className: c().faqsArea,
                        children: u.map( (t, a) => (0,
                        i.jsx)(g, {
                            q: t.q,
                            a: t.a,
                            f: t.f,
                            a2: t.a2,
                            isOpen: e === a,
                            onClick: () => s(a)
                        }, a))
                    })]
                })
            })
        }
    },
    79336: function(e, t, s) {
        "use strict";
        s.d(t, {
            default: function() {
                return G
            }
        });
        var i = s(57437)
          , a = s(33375)
          , n = s.n(a)
          , l = s(32913)
          , r = s(2265)
          , o = s(44839)
          , c = s(44630)
          , d = s(42625)
          , u = s(18573)
          , m = s(79124)
          , h = s(47984)
          , g = s(16463)
          , p = s(5540)
          , _ = s(53267)
          , f = s(87580)
          , b = s(13259)
          , v = s(47062)
          , x = s.n(v)
          , y = s(16700)
          , w = s(70499)
          , k = s(87737)
          , j = s.n(k);
        function N(e) {
            let {innerPage: t, dark: s} = e;
            return (0,
            i.jsxs)("div", {
                className: (0,
                o.Z)(j().presalelogos, t && j().innerPage, s && j().dark),
                children: [(0,
                i.jsx)("div", {
                    children: (0,
                    i.jsx)(h.default, {
                        hero: !0,
                        className: j().iconCry,
                        src: "/icons/bdag.svg",
                        alt: "BlockDAG",
                        width: 20,
                        height: 20
                    })
                }), (0,
                i.jsx)("div", {
                    children: (0,
                    i.jsx)(h.default, {
                        hero: !0,
                        className: j().iconCry,
                        src: "/icons/eth.svg",
                        alt: "eth",
                        width: 20,
                        height: 20
                    })
                }), (0,
                i.jsx)("div", {
                    children: (0,
                    i.jsx)(h.default, {
                        hero: !0,
                        className: j().iconCry,
                        src: "/icons/usdt.svg",
                        alt: "eth",
                        width: 20,
                        height: 20
                    })
                }), (0,
                i.jsx)("div", {
                    children: (0,
                    i.jsx)(h.default, {
                        hero: !0,
                        className: j().iconCry,
                        src: "/icons/bnb.svg",
                        alt: "eth",
                        width: 20,
                        height: 20
                    })
                }), (0,
                i.jsx)("div", {
                    children: (0,
                    i.jsx)(h.default, {
                        hero: !0,
                        className: j().iconVisa,
                        src: "/icons/visa.svg",
                        alt: "eth",
                        width: 0,
                        height: 0
                    })
                }), (0,
                i.jsx)("div", {
                    children: (0,
                    i.jsx)(h.default, {
                        hero: !0,
                        className: j().iconMastercard,
                        src: "/icons/mastercard.svg",
                        alt: "eth",
                        width: 0,
                        height: 0
                    })
                }), (0,
                i.jsx)("div", {
                    children: (0,
                    i.jsx)(h.default, {
                        hero: !0,
                        className: j().iconPays,
                        src: "/icons/gpay.svg",
                        alt: "eth",
                        width: 0,
                        height: 0
                    })
                }), (0,
                i.jsx)("div", {
                    children: (0,
                    i.jsx)(h.default, {
                        hero: !0,
                        className: j().iconPays,
                        src: "/icons/applepay.svg",
                        alt: "eth",
                        width: 0,
                        height: 0
                    })
                }), s && (0,
                i.jsx)(w.default, {
                    className: j().button,
                    href: b.YJ,
                    target: "_blank",
                    color: "primary",
                    children: (0,
                    i.jsxs)("span", {
                        children: ["Buy ", (0,
                        i.jsx)("span", {
                            className: "d-md",
                            children: " Now"
                        })]
                    })
                })]
            })
        }
        function A(e) {
            let {active: t} = e;
            return (0,
            i.jsxs)(i.Fragment, {
                children: [(0,
                i.jsxs)("div", {
                    className: (0,
                    o.Z)(x().presaleislive, t && x().active),
                    children: [(0,
                    i.jsxs)("p", {
                        className: (0,
                        o.Z)(x().presale, y.BD),
                        children: ["CASINO IS ", (0,
                        i.jsx)("span", {
                            children: "LIVE"
                        })]
                    }), (0,
                    i.jsx)("div", {
                        className: x().logos,
                        children: (0,
                        i.jsx)(N, {})
                    }), (0,
                    i.jsx)(w.default, {
                        className: x().button,
                        href: b.YJ,
                        target: "_blank",
                        color: "primary",
                        children: (0,
                        i.jsx)("span", {
<<<<<<< HEAD
                            children: "Live Swap "
=======
                            children: "Buy Now "
>>>>>>> origin/main
                        })
                    })]
                }), (0,
                i.jsxs)("div", {
                    className: (0,
                    o.Z)(x().presaleislivesec, !t && x().active),
                    children: [(0,
                    i.jsxs)("p", {
                        className: (0,
                        o.Z)(x().presale, y.BD),
                        children: ["Presale is ", (0,
                        i.jsx)("span", {
                            children: "Live"
                        })]
                    }), (0,
                    i.jsx)(N, {
                        dark: !0
                    })]
                })]
            })
        }
        var B = s(39053)
          , D = s.n(B)
          , C = s(21365)
          , Z = s.n(C)
          , S = e => {
            let {className: t, ctLondon: s} = e
              , a = D().tz(s || "2025-01-31 18:00", "Europe/London")
              , n = () => {
                let e = D()()
                  , t = a.diff(e, "seconds");
                return t <= 0 ? null : {
                    days: Math.floor(t / 86400),
                    hours: Math.floor(t / 3600 % 24),
                    minutes: Math.floor(t / 60 % 60),
                    seconds: t % 60
                }
            }
              , [l,c] = (0,
            r.useState)(n())
              , [d,u] = (0,
            r.useState)(!1);
            if ((0,
            r.useEffect)( () => {
                u(!0)
            }
            , []),
            (0,
            r.useEffect)( () => {
                if (!d || !l)
                    return;
                let e = setInterval( () => {
                    c(n())
                }
                , 1e3);
                return () => clearInterval(e)
            }
            , [d, l]),
            !l || !d)
                return (0,
                i.jsx)("div", {
                    className: (0,
                    o.Z)(Z().countArea, t, y.BD)
                });
            let {days: m, hours: h, minutes: g, seconds: p} = l;
            return (0,
            i.jsx)("div", {
                className: (0,
                o.Z)(Z().countArea, t, y.BD),
                children: (0,
                i.jsxs)("div", {
                    className: Z().counter,
                    children: [(0,
                    i.jsx)("div", {
                        className: Z().box,
                        style: {
                            "--percent": "".concat(100 * Math.min(m / 30, 1), "%")
                        },
                        children: (0,
                        i.jsx)("div", {
                            className: Z().numbers,
                            children: (0,
                            i.jsx)("span", {
                                children: m < 10 ? "0".concat(m) : m
                            })
                        })
                    }), (0,
                    i.jsx)("div", {
                        className: Z().box,
                        style: {
                            "--percent": "".concat(h / 24 * 100, "%")
                        },
                        children: (0,
                        i.jsx)("div", {
                            className: Z().numbers,
                            children: (0,
                            i.jsx)("span", {
                                children: h < 10 ? "0".concat(h) : h
                            })
                        })
                    }), (0,
                    i.jsx)("div", {
                        className: Z().box,
                        style: {
                            "--percent": "".concat(g / 60 * 100, "%")
                        },
                        children: (0,
                        i.jsx)("div", {
                            className: Z().numbers,
                            children: (0,
                            i.jsx)("span", {
                                children: g < 10 ? "0".concat(g) : g
                            })
                        })
                    }), (0,
                    i.jsx)("div", {
                        className: Z().box,
                        style: {
                            "--percent": "".concat(p / 60 * 100, "%")
                        },
                        children: (0,
                        i.jsx)("div", {
                            className: Z().numbers,
                            children: (0,
                            i.jsx)("span", {
                                children: p < 10 ? "0".concat(p) : p
                            })
                        })
                    })]
                })
            })
        }
        ;
        function G(e) {
            let {} = e
              , t = (0,
            c.Z)()
              , s = (0,
            g.useRouter)()
              , [a,v] = (0,
            r.useState)(0)
              , x = (0,
            m.Z)()
              , y = (0,
            r.useRef)(null)
              , [w] = (0,
            r.useState)(!1)
              , k = [{
                img: "/images/home/0306-banner.webp",
                mobileImg: "/images/home/0306-banner-mobile.webp",
                href: "".concat(b.YJ),
                desc: void 0,
                wide: void 0,
                sliderDuration: 4e3,
                video: void 0,
                content: (0,
                i.jsx)(i.Fragment, {
                    children: (0,
                    i.jsx)("div", {
                        className: n().banner0306,
                        children: (0,
                        i.jsxs)("div", {
                            className: n().bannerContent,
                            children: [(0,
                            i.jsx)(f.default, {
                                size: "xl",
                                className: (0,
                                o.Z)(n().title),
                                children: "BlockDAG"
                            }), (0,
                            i.jsx)(f.default, {
                                size: "xl",
                                className: (0,
                                o.Z)(n().title2),
                                children: "LEGACY SALE"
                            }), (0,
                            i.jsxs)(f.default, {
                                size: "xl",
                                className: (0,
                                o.Z)(n().title3),
                                children: ["SELL YOUR COINS FOR ", (0,
                                i.jsx)("b", {
                                    children: "$0.10"
                                })]
                            }), (0,
                            i.jsx)("div", {
                                className: n().title4wrapper,
                                children: (0,
                                i.jsxs)(f.default, {
                                    size: "xl",
                                    className: (0,
                                    o.Z)(n().title4),
                                    children: ["BUY FOR $", b.jW]
                                })
                            }), (0,
                            i.jsxs)(f.default, {
                                size: "xl",
                                className: (0,
                                o.Z)(n().title5),
                                children: ["LIMITED TIME ", (0,
                                i.jsx)("span", {
                                    children: "ONLY\xa0"
                                })]
                            }), (0,
                            i.jsx)("div", {
                                className: n().countdown,
                                children: (0,
                                i.jsx)(S, {
                                    ctLondon: "2026-06-16 18:00"
                                })
                            })]
                        })
                    })
                }),
                imgClass: n().bannerImageElfa,
                position: "start"
            }, {
                img: "/images/home/2605-banner-3.webp",
                mobileImg: "/images/home/2605-banner-3-mobile.webp",
                href: "".concat(b.YJ),
                desc: void 0,
                wide: void 0,
                sliderDuration: 4e3,
                video: void 0,
                content: (0,
                i.jsx)(i.Fragment, {
                    children: (0,
                    i.jsx)("div", {
                        className: n().banner26053,
                        children: (0,
                        i.jsxs)("div", {
                            className: n().bannerContent,
                            children: [(0,
                            i.jsx)(f.default, {
                                size: "xl",
                                className: (0,
                                o.Z)(n().title),
                                children: "BUY ON LIVE SWAP"
                            }), (0,
                            i.jsx)(f.default, {
                                size: "xl",
                                className: (0,
                                o.Z)(n().title2),
                                children: "DIRECT COINS"
                            }), (0,
                            i.jsx)("div", {
                                className: n().title4wrapper,
                                children: (0,
                                i.jsx)(f.default, {
                                    size: "xl",
                                    className: (0,
                                    o.Z)(n().title4),
                                    children: "30% BETTER VALUE"
                                })
                            }), (0,
                            i.jsx)(f.default, {
                                size: "xl",
                                className: (0,
                                o.Z)(n().title3),
                                children: "THAN CMC PRICE"
                            })]
                        })
                    })
                }),
                imgClass: n().bannerImageElfa,
                position: "start"
            }];
            return (0,
            i.jsx)(l.Z, {
                color: "white",
                className: (0,
                o.Z)(n().hero),
                children: (0,
                i.jsxs)("div", {
                    className: (0,
                    o.Z)(n().heroWrapper, t < 250 ? n().sticky : n().absolute),
                    children: [(0,
                    i.jsx)("div", {
                        className: n().slideWrapper,
                        children: (0,
                        i.jsx)(_.tq, {
                            id: "heroSwiper",
                            ref: y,
                            className: n().swiper,
                            modules: [p.s5, p.tl, p.W_, p.pt, p.lI],
                            effect: "coverflow",
                            autoplay: {
                                delay: 4e3,
                                disableOnInteraction: !1
                            },
                            loop: !0,
                            breakpoints: {
                                320: {
                                    slidesPerView: 1,
                                    spaceBetween: 0
                                },
                                992: {
                                    slidesPerView: 1,
                                    spaceBetween: 0
                                }
                            },
                            slidesPerView: "auto",
                            onSlideChange: e => {
                                v(e.realIndex)
                            }
                            ,
                            pagination: {
                                clickable: !0
                            },
                            children: k.map( (e, t) => (0,
                            i.jsxs)(_.o5, {
                                onClick: () => {
                                    (null == e ? void 0 : e.href) && s.push(null == e ? void 0 : e.href)
                                }
                                ,
                                className: n().swiperSlide,
                                children: [(0,
                                i.jsxs)("div", {
                                    className: (0,
                                    o.Z)(n().img, w && n().videoActive, (null == e ? void 0 : e.position) && n()[e.position]),
                                    children: [0 == t ? (0,
                                    i.jsx)(i.Fragment, {
                                        children: e.mobileImg ? (0,
                                        i.jsxs)(i.Fragment, {
                                            children: [(0,
                                            i.jsx)(h.default, {
                                                hero: !0,
                                                className: (0,
                                                o.Z)("d-md", e.imgClass),
                                                priority: !1,
                                                src: e.img,
                                                alt: "BlockDAG",
                                                width: 1440,
                                                height: 1080
                                            }), (0,
                                            i.jsx)(h.default, {
                                                hero: !0,
                                                className: (0,
                                                o.Z)("d-sm", e.imgClass),
                                                priority: !0,
                                                src: e.mobileImg,
                                                alt: "BlockDAG",
                                                width: 455,
                                                height: 823
                                            })]
                                        }) : (0,
                                        i.jsx)(h.default, {
                                            hero: !0,
                                            className: (0,
                                            o.Z)(e.imgClass),
                                            priority: !0,
                                            src: e.img,
                                            alt: "BlockDAG",
                                            width: 1440,
                                            height: 1080
                                        })
                                    }) : (x || 0 !== a) && (0,
                                    i.jsx)(i.Fragment, {
                                        children: e.mobileImg ? (0,
                                        i.jsxs)(i.Fragment, {
                                            children: [(0,
                                            i.jsx)(h.default, {
                                                hero: !0,
                                                className: (0,
                                                o.Z)("d-md", e.imgClass),
                                                priority: !1,
                                                src: e.img,
                                                alt: "BlockDAG",
                                                width: 1440,
                                                height: 1080
                                            }), (0,
                                            i.jsx)(h.default, {
                                                hero: !0,
                                                className: (0,
                                                o.Z)("d-sm", e.imgClass),
                                                priority: !1,
                                                src: e.mobileImg,
                                                alt: "BlockDAG",
                                                width: 1440,
                                                height: 1080
                                            })]
                                        }) : (0,
                                        i.jsx)(h.default, {
                                            hero: !0,
                                            className: (0,
                                            o.Z)(e.imgClass),
                                            priority: !1,
                                            src: e.img,
                                            alt: "BlockDAG",
                                            width: 1440,
                                            height: 1080
                                        })
                                    }), e.video && t == a && (0,
                                    i.jsx)("div", {
                                        className: (0,
                                        o.Z)(n().video, w && n().videoActive),
                                        children: e.video
                                    })]
                                }), (0,
                                i.jsx)("div", {
                                    className: (0,
                                    o.Z)(n().content, w && n().videoActive),
                                    children: (0,
                                    i.jsx)(d.Z, {
                                        size: (null == e ? void 0 : e.wide) ? "lg" : void 0,
                                        className: n().container,
                                        children: (0,
                                        i.jsx)("div", {
                                            className: n().mainContent,
                                            children: e.content
                                        })
                                    })
                                })]
                            }, t))
                        })
                    }), k.length > 1 && (0,
                    i.jsxs)("div", {
                        className: n().swiperNavigation,
                        children: [(0,
                        i.jsx)("button", {
                            className: n().prev,
                            onClick: () => {
                                if (y.current) {
                                    var e;
                                    null === (e = y.current) || void 0 === e || e.swiper.slidePrev()
                                }
                            }
                            ,
                            children: (0,
                            i.jsx)(u.Z.Chevron, {})
                        }), (0,
                        i.jsx)("button", {
                            className: n().next,
                            onClick: () => {
                                if (y.current) {
                                    var e;
                                    null === (e = y.current) || void 0 === e || e.swiper.slideNext()
                                }
                            }
                            ,
                            children: (0,
                            i.jsx)(u.Z.Chevron, {})
                        })]
                    }), (0,
                    i.jsx)(A, {
                        active: !0
                    })]
                })
            })
        }
    },
    90062: function(e, t, s) {
        "use strict";
        s.d(t, {
            default: function() {
                return D
            }
        });
        var i = s(57437)
          , a = s(32913)
          , n = s(16631)
          , l = s.n(n)
          , r = s(42625)
          , o = s(87580)
          , c = s(21360)
          , d = s(87138)
          , u = s(5540)
          , m = s(53267)
          , h = s(2265)
          , g = s(44630)
          , p = s(44839)
          , _ = s(81079)
          , f = s(66648);
        let b = [{
            title: "telegram",
            img: "/images/connect/telegram.svg",
            slug: "https://t.me/blockDAGnetworkOfficial",
            width: 32,
            height: 32
        }, {
            title: "x",
            img: "/images/connect/x.svg",
            slug: "https://twitter.com/blockdagnetwork",
            width: 33,
            height: 30
        }, {
            title: "discord",
            img: "/images/connect/discord.svg",
            slug: "https://discord.gg/Q7BxghMVyu",
            width: 142,
            height: 36
        }, {
            title: "youtube",
            img: "/images/connect/youtube.svg",
            slug: "https://www.youtube.com/@BlockDAGofficial",
            width: 112,
            height: 25
        }, {
            title: "facebook",
            img: "/images/connect/facebook.svg",
            slug: "https://www.facebook.com/profile.php?id=61557699651392&mibextid=LQQJ4d",
            width: 119,
            height: 23
        }, {
            title: "instagram",
            img: "/images/connect/instagram.svg",
            slug: "https://www.instagram.com/blockdagnetwork",
            width: 116,
            height: 39
        }, {
            title: "medium",
            img: "/images/connect/medium.svg",
            slug: "https://medium.com/@BlockDAGNetwork1",
            width: 162,
            height: 32
        }, {
            title: "linkedin",
            img: "/images/connect/linkedin.svg",
            slug: "https://www.linkedin.com/company/blockdag-network",
            width: 100,
            height: 25
        }];
        var v = s(15110)
          , x = s(70499)
          , y = s(50573)
          , w = s.n(y)
          , k = s(93728)
          , j = s(762)
          , N = s(13259)
          , A = s(38472);
        function B() {
            var e;
            let[t,s] = (0,
            h.useState)()
              , [a,n] = (0,
            h.useState)(!1)
              , [l,r] = (0,
            h.useState)([]);
            return (0,
            i.jsxs)("form", {
                className: w().newsletterTool,
                onSubmit: e => {
                    if (e.preventDefault(),
                    n(!0),
                    (null == t ? void 0 : t.email) || r(e => [...e, "email"]),
                    !(null == t ? void 0 : t.email)) {
                        k.Z.error("Fill the required fields!"),
                        n(!1);
                        return
                    }
                    if (!j.HN.test(t.email)) {
                        r(e => [...e, "email"]),
                        k.Z.error("Email is not valid format!"),
                        n(!1);
                        return
                    }
                    let i = {
                        type: "newsletter",
                        source: "website",
                        email: null == t ? void 0 : t.email
                    };
                    A.Z.post("".concat(N.XI, "/leads/createLead"), i, N.ob).then(e => {
                        201 == e.status ? (k.Z.success("Successfully subscribed to the BlockDAG newsletter!"),
                        setTimeout( () => {
                            n(!1),
                            s({})
                        }
                        , 3e3)) : (k.Z.error("Something went wrong!"),
                        n(!1))
                    }
                    ).catch(e => {
                        var t, s, i, a;
                        (null === (s = e.response) || void 0 === s ? void 0 : null === (t = s.data) || void 0 === t ? void 0 : t.message) && (k.Z.error(null === (a = e.response) || void 0 === a ? void 0 : null === (i = a.data) || void 0 === i ? void 0 : i.message),
                        n(!1))
                    }
                    )
                }
                ,
                children: [(0,
                i.jsxs)("div", {
                    className: w().subscribe,
                    children: [(0,
                    i.jsx)(v.Z, {
                        className: w().inputTool,
                        light: !0,
                        error: null == l ? void 0 : null === (e = l.includes) || void 0 === e ? void 0 : e.call(l, "email"),
                        onChange: e => {
                            let {name: t, value: i} = e.target;
                            s(e => ({
                                ...e,
                                [t]: i || ""
                            })),
                            r(e => e.filter(e => e !== t))
                        }
                        ,
                        name: "email",
                        type: "email",
                        inputMode: "email",
                        placeholder: "Enter your email address",
                        value: (null == t ? void 0 : t.email) || ""
                    }), (0,
                    i.jsxs)("div", {
                        className: w().privacyText,
                        children: ["We value your privacy.", " ", (0,
                        i.jsx)(d.default, {
                            className: w().learnMore,
                            target: "_blank",
                            href: "/privacy",
                            children: "Learn more."
                        })]
                    })]
                }), (0,
                i.jsx)(x.default, {
                    className: w().subscribeButton,
                    disabled: a,
                    type: "submit",
                    children: "Subscribe"
                })]
            })
        }
        function D(e) {
            let {color: t, desc: s, newsletter: n} = e
              , [v,x] = (0,
            h.useState)(!1)
              , y = (0,
            g.Z)();
            return (0,
            h.useEffect)( () => {
                y > 2e3 && x(!0)
            }
            , [y]),
            (0,
            i.jsx)(a.Z, {
                id: "connect",
                color: t || "white",
                className: l().join,
                children: (0,
                i.jsxs)(r.Z, {
                    className: l().container,
                    children: [(0,
                    i.jsxs)("div", {
                        className: l().texts,
                        children: [(0,
                        i.jsx)(o.default, {
                            animate: !0,
                            direction: "right",
                            className: l().title,
                            children: "Join The Fastest Growing Community"
                        }), n ? (0,
                        i.jsxs)("div", {
                            className: l().newsletter,
                            children: [(0,
                            i.jsx)(c.default, {
                                animate: !0,
                                direction: "left",
                                className: l().desc,
                                size: "xl",
                                children: s || "Whether you're an investor, developer, or industry partner, there's a place for you in the BlockDAG ecosystem."
                            }), n && (0,
                            i.jsx)(B, {})]
                        }) : (0,
                        i.jsx)(c.default, {
                            animate: !0,
                            direction: "left",
                            className: l().desc,
                            size: "xl",
                            children: s || "Whether you're an investor, developer, or industry partner, there's a place for you in the BlockDAG ecosystem."
                        })]
                    }), (0,
                    i.jsxs)("div", {
                        className: l().connect,
                        children: [(0,
                        i.jsxs)(c.default, {
                            animate: !0,
                            direction: "right",
                            className: l().desc,
                            size: "xl",
                            children: ["Connect with us", " "]
                        }), (0,
                        i.jsx)("div", {
                            className: l().list,
                            children: b.map( (e, t) => (0,
                            i.jsx)(d.default, {
                                className: l().item,
                                href: e.slug,
                                target: "_blank",
                                rel: "noopener noreferrer",
                                children: (0,
                                i.jsx)(_.default, {
                                    direction: "top",
                                    start: 90 - 3 * t,
                                    end: 70 - 3 * t,
                                    children: (0,
                                    i.jsx)(f.default, {
                                        src: e.img,
                                        alt: e.title,
                                        width: 0,
                                        height: 0
                                    })
                                })
                            }, t))
                        })]
                    }), (0,
                    i.jsxs)("div", {
                        className: l().reviews,
                        children: [(0,
                        i.jsxs)(c.default, {
                            animate: !0,
                            direction: "right",
                            start: 60,
                            end: 40,
                            className: l().desc,
                            size: "xl",
                            children: ["Watch the reviews", " "]
                        }), (0,
                        i.jsx)(m.tq, {
                            id: "updatesSwiper",
                            className: (0,
                            p.Z)(l().swiper),
                            modules: [u.tl, u.s5],
                            breakpoints: {
                                320: {
                                    slidesPerView: 1,
                                    spaceBetween: 0
                                },
                                992: {
                                    slidesPerView: 2,
                                    spaceBetween: 40
                                }
                            },
                            slidesPerView: "auto",
                            pagination: {
                                clickable: !0
                            },
                            children: [{
                                embedId: "79bOYopQ7LE"
                            }, {
                                embedId: "bZ0jYulJEIU"
                            }, {
                                embedId: "dhAxWXXun18"
                            }, {
                                embedId: "83Was9f2V6I"
                            }].map( (e, t) => (0,
                            i.jsx)(m.o5, {
                                children: (0,
                                i.jsx)(_.default, {
                                    direction: 0 == t ? "right" : "left",
                                    directionMobile: "left",
                                    ease: "sine.out",
                                    start: 60,
                                    end: 40,
                                    className: l().videoArea,
                                    children: v && (0,
                                    i.jsx)("iframe", {
                                        width: "845",
                                        height: "480",
                                        src: "https://www.youtube.com/embed/".concat(e.embedId),
                                        title: "DON'T MISS OUT ON THE BLOCKDAG PRESALE!!\uD83D\uDD25 THIS ONE'S ON OUR UP NEXT RADAR TO MOON IN 2024!!",
                                        frameBorder: "0",
                                        allow: "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share",
                                        referrerPolicy: "strict-origin-when-cross-origin",
                                        allowFullScreen: !0
                                    })
                                })
                            }, t))
                        })]
                    })]
                })
            })
        }
    },
    65477: function(e, t, s) {
        "use strict";
        s.d(t, {
            default: function() {
                return f
            }
        });
        var i = s(57437)
          , a = s(2265)
          , n = s(44839)
          , l = s(81079)
          , r = s(80941)
          , o = s.n(r)
          , c = s(64488)
          , d = s.n(c);
        function u(e) {
            let {children: t, className: s, id: a, large: n, ...l} = e;
            return (0,
            i.jsx)("div", {
                ...l,
                id: a || "",
                className: "".concat(d().container, " ").concat(s || "", " ").concat(n ? d().large : ""),
                children: t
            })
        }
        var m = s(5540)
          , h = s(53267)
          , g = s(66648)
          , p = s(16700);
        let _ = [{
            date: "Late April — Core Systems",
            description: "Smart wallet claims move into final execution, enabling on-chain wallet activation and distribution readiness. Nodes, RPCs, and BDAGScan are fully synchronized for stable throughput, tracking, and network performance.",
            status: "completed"
        }, {
            date: "Early May — Casino + Exchanges I",
            description: "Casino goes live as the first demand engine, driving BDAG usage through deposits, gameplay, and rewards. 2–3 exchanges integrate with coordinated liquidity to expand access and maintain tight execution.",
            status: "completed"
        }, {
            date: "Mid May — Claims + Lending",
            description: "Batch 5 claims accelerate onboarding and increase active wallet participation. Lending and borrowing deploy, unlocking liquidity while introducing supply compression and yield mechanics.",
            status: "completed"
        }, {
            date: "Late May — dApps + Contracts",
            description: "The dApp dashboard launches, enabling token creation, contracts, and escrow via EscrowHubs. Activity scales across DAGTech dApps platform, increasing deployments and on-chain usage.",
            status: "completed"
        }, {
            date: "Week One June — Turbo Token Launch",
            description: "Turbo launches as the first officially integrated ecosystem token on BlockDAG, deployed directly on-chain and available through the native swap platform.",
            status: "completed"
        }, {
            date: "Week One June — BDUSD Stablecoin Beta Launch",
            description: "The BDUSD Stablecoin Beta launches on BlockDAG mainnet, allowing users to lock BDAG as collateral and mint BDUSD directly on-chain",
            status: "completed"
        }, {
            date: "Early June — Buyback & Burn Program",
            description: "Launches the Buyback Program, providing an ecosystem-driven mechanism to acquire BDAG from eligible participants and permanently remove a portion of tokens from circulation through on-chain burns.",
            status: "completed"
        }, {
            date: "Early June — DEX + Exchanges II",
            description: "DEX activates with BDAG pairs, enabling AMMs, swaps, and on-chain liquidity. More exchanges onboard in phases, strengthening routing and daily volume.",
            status: "upcoming"
        }, {
            date: "Mid June — Super App + Staking",
            description: "Super App rollout begins, unifying mining, wallet, swaps, and staking. Staking expands via BlockDAG Staking Dashboard, increasing lock-up and supply pressure."
        }, {
            date: "Late June — Miners + NFTs",
            description: "Physical miners scale network power and decentralized validation. NFT activity grows via Zelf NFT Marketplace, driving asset creation and trading."
        }, {
            date: "Ongoing — Scale + Demand",
            description: "Casino expands with new mechanics, compounding demand and BDAG velocity. Exchange rollout and ecosystem growth continue in structured phases, scaling liquidity and on-chain activity."
        }];
        function f(e) {
            let {} = e
              , t = _.findIndex(e => "Early June — DEX + Exchanges II" === e.date)
              , [s,r] = (0,
            a.useState)(t);
            return (0,
            i.jsx)("section", {
                className: o().keydates,
                children: (0,
                i.jsxs)(u, {
                    id: "keydates",
                    className: o().container,
                    large: !1,
                    children: [(0,
                    i.jsx)(l.default, {
                        direction: "left",
                        className: o().title,
                        component: "div",
                        children: (0,
                        i.jsx)("h2", {
                            className: p.BD,
                            children: "KEY DATES"
                        })
                    }), (0,
                    i.jsx)("div", {
                        className: o().timeline,
                        children: (0,
                        i.jsx)(h.tq, {
                            className: o().swiper,
                            modules: [m.tl, m.s5],
                            spaceBetween: 16,
                            slidesPerView: 1.2,
                            initialSlide: t,
                            centeredSlides: !0,
                            onSlideChange: e => r(e.activeIndex),
                            breakpoints: {
                                1024: {
                                    slidesPerView: 3.2
                                }
                            },
                            children: _.map( (e, t) => (0,
                            i.jsx)(h.o5, {
                                children: (0,
                                i.jsxs)("div", {
                                    className: (0,
                                    n.Z)(o().card, t === s && o().cardActive, e.highlight && o().cardHighlight, "completed" === e.status && o().cardCompleted),
                                    children: [(0,
                                    i.jsx)("span", {
                                        className: o().date,
                                        children: e.date
                                    }), "completed" === e.status && (0,
                                    i.jsx)(g.default, {
                                        src: "green" === e.completedColor ? "/icons/tick-2-green.svg" : "/icons/tick-2.svg",
                                        alt: "status",
                                        width: 32,
                                        height: 32,
                                        className: o().statusIcon
                                    }), "upcoming" === e.status && (0,
                                    i.jsx)(g.default, {
                                        src: "/inprogress-icon.svg",
                                        alt: "status",
                                        width: 32,
                                        height: 32,
                                        className: o().statusIcon
                                    }), (0,
                                    i.jsx)("p", {
                                        className: o().description,
                                        children: e.description
                                    })]
                                })
                            }, e.date))
                        })
                    }), (0,
                    i.jsx)("div", {
                        className: o().paginationTrack,
                        "aria-hidden": !0,
                        children: (0,
                        i.jsx)("div", {
                            className: o().paginationFill,
                            style: {
                                width: "".concat(100 / _.length, "%"),
                                transform: "translateX(".concat(100 * s, "%)")
                            }
                        })
                    })]
                })
            })
        }
    },
    9411: function(e, t, s) {
        "use strict";
        s.d(t, {
            default: function() {
                return p
            }
        });
        var i = s(57437)
          , a = s(32913)
          , n = s(9750)
          , l = s.n(n)
          , r = s(42625)
          , o = s(21360)
          , c = s(70499)
          , d = s(13259)
          , u = s(47984)
          , m = s(81079)
          , h = s(44630)
          , g = s(2265);
        function p(e) {
            let {} = e
              , t = (0,
            h.Z)()
              , [s,n] = (0,
            g.useState)(!1);
            return (0,
            g.useEffect)( () => {
                t > 200 && n(!0)
            }
            , [t]),
            (0,
            i.jsx)(a.Z, {
                color: "dark",
                className: l().raised,
                children: (0,
                i.jsxs)(r.Z, {
                    className: l().container,
                    children: [(0,
                    i.jsxs)("div", {
                        className: l().texts,
                        children: [(0,
                        i.jsx)(o.default, {
                            component: "h3",
                            start: 70,
                            end: 30,
                            ease: "back.in",
                            animate: !1,
                            direction: "left",
                            size: "xl",
                            className: "text-center font-bold",
                            children: "Ground-Breaking Crypto Casino 2026"
                        }), (0,
                        i.jsx)(o.default, {
                            direction: "left",
                            start: 70,
                            end: 30,
                            ease: "back.in",
                            animate: !1,
                            size: "lg",
                            className: "text-center",
                            children: "Join the BlockDAG Crypto Casino 2026, engage with the project, and see your contribution grow to new heights."
                        })]
                    }), (0,
                    i.jsxs)("div", {
                        className: "flex justify-center gap-4",
                        children: [(0,
                        i.jsx)(c.default, {
                            animate: !1,
                            start: 80,
                            end: 15,
                            rotateY: 80,
                            ease: "expo.out",
                            direction: "right",
                            href: d.YJ,
                            color: "primary",
                            children: "Join Presale"
                        }), (0,
                        i.jsx)(c.default, {
                            animate: !1,
                            direction: "left",
                            start: 80,
                            rotateY: -80,
                            end: 15,
                            ease: "expo.out",
                            href: d.zA,
                            color: "transparent-dark",
                            children: "How to Buy?"
                        })]
                    }), (0,
                    i.jsx)(m.default, {
                        animate: !1,
                        translateY: -300,
                        opacity: 1,
                        start: 60,
                        end: 0,
                        ease: "back.out",
                        className: l().gifArea,
                        children: s && (0,
                        i.jsx)(u.default, {
                            src: "/3d.gif",
                            width: 400,
                            height: 375,
                            alt: "BlockDAG"
                        })
                    })]
                })
            })
        }
    },
    87452: function(e, t, s) {
        "use strict";
        s.d(t, {
            default: function() {
                return _
            }
        });
        var i = s(57437)
          , a = s(32913)
          , n = s(44327)
          , l = s.n(n)
          , r = s(42625)
          , o = s(58350)
          , c = s(87580)
          , d = s(47984)
          , u = s(44839)
          , m = s(21360)
          , h = s(70499)
          , g = s(87138)
          , p = s(18573);
        function _(e) {
            let {} = e
              , t = [{
                icon: "/cube.webp",
                iconStyle: {
                    rotate: "-33deg",
                    width: "calc(var(--1) * 55)"
                },
                completed: !0,
                title: (0,
                i.jsx)(i.Fragment, {
                    children: "Internal Audit"
                }),
                desc: (0,
                i.jsx)(i.Fragment, {
                    children: "Our in-house team conducted an exhaustive review using advanced code analysis tools, extensive unit tests, and integration tests to identify and address potential vulnerabilities."
                })
            }, {
                icon: "/images/security/halborn-black.svg",
                iconStyle: {
                    width: "calc(var(--1) * 160)"
                },
                completed: !0,
                title: (0,
                i.jsx)(i.Fragment, {
                    children: "External Audit 1: Halborn "
                }),
                href: "https://www.halborn.com/audits/blockdag/treasury-vesting",
                desc: (0,
                i.jsx)(i.Fragment, {
                    children: "We partnered with Halborn, a renowned security firm, to provide an independent assessment. Their review validated our internal findings and helped fortify our security measures."
                })
            }, {
                icon: "/images/security/certik-black.svg",
                iconStyle: {
                    width: "calc(var(--1) * 174)"
                },
                completed: !0,
                title: (0,
                i.jsx)(i.Fragment, {
                    children: "External Audit 2: Certik "
                }),
                href: "/blockdag-certik-security-audit.pdf",
                desc: (0,
                i.jsx)(i.Fragment, {
                    children: "We are currently collaborating with Certik for an additional layer of scrutiny to further enhance our smart contract security."
                })
            }];
            return (0,
            i.jsx)(a.Z, {
                color: "white",
                className: l().section,
                children: (0,
                i.jsx)(r.Z, {
                    classic: !0,
                    children: (0,
                    i.jsxs)("div", {
                        className: l().content,
                        children: [(0,
                        i.jsx)(o.Z, {
                            bg: "light",
                            align: "center",
                            alignMobile: "center",
                            title: "Fortifying Blockchain Security at Every Layer",
                            desc: (0,
                            i.jsx)(i.Fragment, {
                                children: "BlockDAG places security at the heart of innovation, implementing rigorous audits, community-driven bug bounty programs, and advanced cryptographic solutions. Discover how our proactive approach ensures a secure, transparent, and resilient blockchain ecosystem."
                            })
                        }), (0,
                        i.jsx)("div", {
                            className: l().boxes,
                            children: t.map( (e, t) => (0,
                            i.jsxs)("div", {
                                className: l().box,
                                children: [(0,
                                i.jsx)("div", {
                                    className: l().top,
                                    children: (0,
                                    i.jsx)("div", {
                                        className: l().icon,
                                        style: e.iconStyle,
                                        children: e.href ? (0,
                                        i.jsx)(i.Fragment, {
                                            children: (0,
                                            i.jsxs)("div", {
                                                className: l().linkBox,
                                                children: [(0,
                                                i.jsxs)(g.default, {
                                                    href: e.href,
                                                    target: "_blank",
                                                    rel: "noreferrer",
                                                    children: [(0,
                                                    i.jsx)(d.default, {
                                                        src: e.icon,
                                                        alt: "Icon"
                                                    }), (0,
                                                    i.jsx)(p.Z.ExternalLink, {})]
                                                }), (0,
                                                i.jsx)("span", {
                                                    className: l().link,
                                                    children: "Click on above logo to read"
                                                })]
                                            })
                                        }) : (0,
                                        i.jsx)(d.default, {
                                            src: e.icon,
                                            alt: "Icon"
                                        })
                                    })
                                }), (0,
                                i.jsxs)("div", {
                                    className: l().texts,
                                    children: [(0,
                                    i.jsx)(c.default, {
                                        family: "primary",
                                        size: "xs",
                                        children: e.title
                                    }), (0,
                                    i.jsx)("div", {
                                        className: (0,
                                        u.Z)(e.completed ? l().completed : l().uncompleted),
                                        children: e.completed ? "Completed" : "In Progress"
                                    }), (0,
                                    i.jsx)(m.default, {
                                        className: l().desc,
                                        children: e.desc
                                    })]
                                })]
                            }, t))
                        }), (0,
                        i.jsx)(h.default, {
                            className: l().button,
                            href: "/security",
                            children: "Explore Our Security Commitment"
                        })]
                    })
                })
            })
        }
    },
    30021: function(e, t, s) {
        "use strict";
        s.d(t, {
            default: function() {
                return p
            }
        });
        var i = s(57437)
          , a = s(2265)
          , n = s(32913)
          , l = s(42625)
          , r = s(81079)
          , o = s(19076)
          , c = s.n(o)
          , d = s(66648)
          , u = s(18573)
          , m = s(16700);
        let h = [{
            title: "LBank",
            src: "/images/home/logos/lbank.webp",
            href: "https://www.lbank.com/"
        }, {
            title: "XT",
            src: "/images/home/logos/xt.webp",
            href: "https://www.xt.com/en"
        }, {
            title: "Coinstore",
            src: "/images/home/logos/coinstore.webp",
            href: "https://www.coinstore.com/"
        }, {
            title: "BitMart",
            src: "/images/home/logos/bitmart.webp",
            href: "https://www.bitmart.com/en-GB"
        }, {
            title: "WEEX",
            src: "/images/home/logos/weex.webp",
            href: "https://www.weex.com/"
        }, {
            title: "CoinMarketCap",
            src: "/images/home/logos/coinmarketcap.webp",
            href: "https://coinmarketcap.com/"
        }, {
            title: "BTCC",
            src: "/images/home/logos/btcc.webp",
            href: "https://www.btcc.com/"
        }, {
            title: "BTSE",
            src: "/images/home/logos/btse.webp",
            href: "https://www.btse.com/"
        }, {
            title: "BiFinance",
            src: "/images/home/logos/bifinance.webp",
            href: "https://www.bifinance.com/"
        }, {
            title: "Biconomy",
            src: "/images/home/logos/biconomy.webp",
            href: "https://www.biconomy.com/"
        }, {
            title: "P2B",
            src: "/images/home/logos/p2b.webp",
            href: "https://p2pb2b.com/"
        }]
          , g = [{
            name: "BlockDAG Mainnet Team",
            address: "0x35E7f8f1031B2Bf364A88fdE7FDDA80FCe8C3bBe",
            amount: "1,500,000,000"
        }, {
            name: "BlockDAG Mainnet MM Liquidity",
            address: "0x4938DF5b0eaF8130CA128e480812c2cc5c70b6c4",
            amount: "4,500,000,000"
        }, {
            name: "BlockDAG Mainnet Treasury",
            address: "0x14143445822f03796A7301B0cE5b437d3070474D",
            amount: "19,000,000,000"
        }, {
            name: "BlockDAG Mainnet Special",
            address: "0xd8A5D6Df7F3A1d57CDC9661f4a8132E9206B00D5",
            amount: "50,000,000,000"
        }, {
            name: "BlockDAG Mainnet Staking Rewards",
            address: "0xF417719986a694a71C3Ac3095c103802846c3fF4",
            amount: "25,000,000,000"
        }, {
            name: "Vesting Contract 1",
            address: "0xc99D6778be60F095F2f24283771fFeAd94ebD53d",
            slug: "https://bdagscan.com/contractOverview/0xc99D6778be60F095F2f24283771fFeAd94ebD53d"
        }, {
            name: "Vesting Contract 2",
            address: "0xc413AF6162635D2bA9175D236Fc3c2D0DE8787Fe",
            slug: "https://bdagscan.com/contractOverview/0xc413AF6162635D2bA9175D236Fc3c2D0DE8787Fe"
        }, {
            name: "Vesting Contract 3, 4 & 5",
            address: "0x04dCF6A45e169020eD4Ae78A3B627c5AADa35355",
            slug: "https://bdagscan.com/contractOverview/0x04dCF6A45e169020eD4Ae78A3B627c5AADa35355"
        }];
        function p() {
            let[e,t] = (0,
            a.useState)(!1)
              , s = (0,
            a.useRef)(null)
              , o = (0,
            a.useCallback)(e => {
                navigator.clipboard.writeText(e).then( () => {
                    s.current && clearTimeout(s.current),
                    t(!0),
                    s.current = setTimeout( () => t(!1), 1e3)
                }
                )
            }
            , []);
            return (0,
            i.jsxs)(i.Fragment, {
                children: [e && (0,
                i.jsx)("div", {
                    className: c().toast,
                    children: "✓ Address copied to clipboard"
                }), (0,
                i.jsx)(n.Z, {
                    className: c().treasury,
                    children: (0,
                    i.jsxs)(l.Z, {
                        className: c().container,
                        children: [(0,
                        i.jsxs)("div", {
                            className: c().header,
                            children: [(0,
                            i.jsx)(r.default, {
                                direction: "left",
                                className: c().title,
                                component: "div",
                                children: (0,
                                i.jsx)("h2", {
                                    className: m.BD,
                                    children: "BlockDAG Mainnet Treasury & Allocation Transparency"
                                })
                            }), (0,
                            i.jsx)(r.default, {
                                direction: "left",
                                className: c().subtitle,
                                component: "p",
                                children: "Full Transparency. On-Chain. Verifiable."
                            }), (0,
                            i.jsx)(r.default, {
                                direction: "left",
                                className: c().description,
                                component: "p",
                                children: "The wallet addresses listed below represent the official BlockDAG mainnet allocations across treasury, team, liquidity, staking rewards, and protocol reserves. Publishing these addresses ensures that all core allocations are publicly visible and verifiable on-chain. Every balance and transaction can be independently reviewed through the BlockDAG Explorer, allowing the community to confirm supply structure and allocation integrity in real time. Transparency at this level is fundamental to long-term trust, and it reflects our commitment to operating the network with clear and accountable token governance. No hidden wallets. No undisclosed allocations. No off-book supply. Just full-powered BlockDAG. This is what accountable infrastructure looks like."
                            })]
                        }), (0,
                        i.jsx)("div", {
                            className: c().logos,
                            children: h.map( (e, t) => (0,
                            i.jsx)(r.default, {
                                direction: "left",
                                className: c().logo,
                                children: (0,
                                i.jsx)("a", {
                                    target: "_blank",
                                    rel: "noopener noreferrer",
                                    children: (0,
                                    i.jsx)(d.default, {
                                        src: e.src,
                                        alt: e.title,
                                        width: 100,
                                        height: 30
                                    })
                                })
                            }, t))
                        }), (0,
                        i.jsx)(r.default, {
                            direction: "bottom",
                            className: c().tableWrapper,
                            children: (0,
                            i.jsx)("table", {
                                className: c().table,
                                children: (0,
                                i.jsx)("tbody", {
                                    children: g.map( (e, t) => (0,
                                    i.jsxs)("tr", {
                                        children: [(0,
                                        i.jsx)("td", {
                                            className: c().nameCell,
                                            children: e.name
                                        }), (0,
                                        i.jsx)("td", {
                                            className: "".concat(c().addressCell, " ").concat(c().copyable),
                                            onClick: () => o(e.address),
                                            title: "Click to copy",
                                            children: e.address
                                        }), (0,
                                        i.jsx)("td", {
                                            className: c().amountCell,
                                            children: e.amount ? e.amount : (0,
                                            i.jsxs)("a", {
                                                href: e.slug,
                                                target: "_blank",
                                                rel: "noopener noreferrer",
                                                children: ["View on Explorer ", (0,
                                                i.jsx)(u.Z.ExternalLink, {}), " "]
                                            })
                                        })]
                                    }, t))
                                })
                            })
                        }), (0,
                        i.jsx)("div", {
                            className: c().cardsWrapper,
                            children: g.map( (e, t) => (0,
                            i.jsxs)(r.default, {
                                direction: "bottom",
                                className: c().card,
                                children: [(0,
                                i.jsx)("div", {
                                    className: c().cardName,
                                    children: e.name
                                }), (0,
                                i.jsx)("div", {
                                    className: "".concat(c().cardAddress, " ").concat(c().copyable),
                                    onClick: () => o(e.address),
                                    title: "Click to copy",
                                    children: e.address
                                }), (0,
                                i.jsx)("div", {
                                    className: c().cardAmount,
                                    children: e.amount ? e.amount : (0,
                                    i.jsxs)("a", {
                                        href: e.slug,
                                        target: "_blank",
                                        rel: "noopener noreferrer",
                                        children: ["View on Explorer ", (0,
                                        i.jsx)(u.Z.ExternalLink, {}), " "]
                                    })
                                })]
                            }, t))
                        })]
                    })
                })]
            })
        }
    },
    81079: function(e, t, s) {
        "use strict";
        s.r(t),
        s.d(t, {
            default: function() {
                return d
            }
        });
        var i = s(57437)
          , a = s(2265)
          , n = s(44839)
          , l = s(16609)
          , r = s(49582)
          , o = s(78002)
          , c = s(16463);
        function d(e) {
            let {children: t, component: s="div", className: d, direction: u, directionMobile: m=u, translateY: h=0, translateX: g=0, duration: p=.8, rotateX: _=0, rotateY: f=0, ease: b="back.out", opacity: v=0, animate: x=!0, start: y=80, end: w=60, ...k} = e
              , j = (0,
            a.useRef)(null)
              , {useGSAP: N, activatedGsap: A} = (0,
            l.Z)()
              , B = (0,
            o.Z)()
              , D = (0,
            c.usePathname)();
            return N( () => {
                if ("/" == D && A && x && j.current && (null == B ? void 0 : B.width)) {
                    let e, t;
                    (null == B ? void 0 : B.width) < 992 ? (g = "right" == m ? -200 : "left" == m ? 200 : g,
                    h = "top" == m ? 200 : "bottom" == m ? -200 : h) : (h = "top" == u ? 200 : "bottom" == u ? -200 : h,
                    g = "right" == u ? -200 : "left" == u ? 200 : g);
                    let s = r.ZP.timeline({
                        scrollTrigger: {
                            trigger: j.current,
                            start: "top ".concat((null == B ? void 0 : B.width) < 992 ? y - 10 : y, "%"),
                            end: "top ".concat((null == B ? void 0 : B.width) < 992 ? w - 15 : w - 10, "%"),
                            scrub: 1,
                            markers: !1
                        }
                    });
                    return e = (null == B ? void 0 : B.width) > 1440 ? g : (null == B ? void 0 : B.width) < 992 ? (null == B ? void 0 : B.width) / 500 * g : (null == B ? void 0 : B.width) / 1440 * g,
                    t = (null == B ? void 0 : B.width) > 1440 ? h : (null == B ? void 0 : B.width) < 992 ? (null == B ? void 0 : B.width) / 500 * h : (null == B ? void 0 : B.width) / 1440 * h,
                    s.from(j.current, {
                        translateY: t,
                        translateX: e,
                        rotateX: _,
                        rotateY: f,
                        opacity: v,
                        duration: p,
                        ease: b
                    }).to(j.current, {
                        translateY: 0,
                        rotateX: 0,
                        rotateY: 0,
                        translateX: 0,
                        opacity: 1
                    }),
                    () => s.kill()
                }
            }
            , [A, D]),
            (0,
            i.jsx)(s, {
                ...k,
                ref: j,
                className: (0,
                n.Z)(d),
                children: t
            })
        }
    },
    15110: function(e, t, s) {
        "use strict";
        s.d(t, {
            Z: function() {
                return c
            }
        });
        var i = s(57437)
          , a = s(44839)
          , n = s(41885)
          , l = s.n(n)
          , r = s(21360)
          , o = s(47984);
        function c(e) {
            let {label: t, error: s, errorDesc: n, success: c, successDesc: d, icon: u, iconPosition: m="right", customLabelPosition: h="right", customLabelTriggerInput: g, customLabel: p, infoDesc: _, light: f, className: b, ...v} = e;
            return (0,
            i.jsxs)("div", {
                className: (0,
                a.Z)(l().input, f && l().light, s && l().error, c && l().success, b),
                children: [t && (0,
                i.jsx)("label", {
                    className: l().label,
                    htmlFor: null == v ? void 0 : v.id,
                    children: t
                }), (0,
                i.jsxs)("div", {
                    className: (0,
                    a.Z)(l().controller, f && l().light, s && l().error, c && l().success, u && l()[m]),
                    children: [(0,
                    i.jsx)("input", {
                        ...v
                    }), (u && "left" == m || p && "left" == m) && (0,
                    i.jsxs)("div", {
                        className: l().left,
                        children: [u && "left" == m && (0,
                        i.jsx)(o.default, {
                            className: (0,
                            a.Z)(l().icon),
                            hero: !0,
                            src: u,
                            alt: (null == v ? void 0 : v.name) || "BlockDAG"
                        }), p && "left" == h && (0,
                        i.jsx)("label", {
                            className: (0,
                            a.Z)(l().customLabel),
                            htmlFor: g ? null == v ? void 0 : v.id : void 0,
                            children: p
                        })]
                    }), (u && "right" == m || p && "right" == m) && (0,
                    i.jsxs)("div", {
                        className: l().right,
                        children: [u && "right" == m && (0,
                        i.jsx)(o.default, {
                            className: (0,
                            a.Z)(l().icon),
                            hero: !0,
                            src: u,
                            alt: (null == v ? void 0 : v.name) || "BlockDAG"
                        }), p && "right" == h && (0,
                        i.jsx)("label", {
                            className: (0,
                            a.Z)(l().customLabel),
                            htmlFor: g ? null == v ? void 0 : v.id : void 0,
                            children: p
                        })]
                    })]
                }), _ && (0,
                i.jsx)(r.default, {
                    size: "sm",
                    className: (0,
                    a.Z)(l().infoDesc, "text-[#3E4D6C] text-left"),
                    children: _
                }), s && n && (0,
                i.jsx)(r.default, {
                    size: "sm",
                    className: (0,
                    a.Z)(l().infoDesc, "text-error-400 text-left"),
                    children: n
                }), c && d && (0,
                i.jsx)(r.default, {
                    size: "sm",
                    className: (0,
                    a.Z)(l().infoDesc, "text-info-400 text-left"),
                    children: d
                })]
            })
        }
    },
    58350: function(e, t, s) {
        "use strict";
        s.d(t, {
            Z: function() {
                return d
            }
        });
        var i = s(57437)
          , a = s(44839)
          , n = s(21360)
          , l = s(87580)
          , r = s(84395)
          , o = s(18803)
          , c = s.n(o);
        function d(e) {
            let {subtitle: t, subtitleColor: s, title: o, bigdesc: d, titleBottomContent: u, largedesc: m, desc: h, subtitleComponent: g, titleComponent: p, align: _="center", alignMobile: f=_, bg: b="dark", animate: v=!0, direction: x="right", maxWidth: y, className: w, largedescClass: k, bigdescClass: j, descClass: N} = e;
            return (0,
            i.jsxs)("div", {
                className: (0,
                a.Z)(c().heading, c()[_], _ !== f && c()["sm-".concat(f)], y && c().max, w && w),
                children: [t && (0,
                i.jsx)(r.default, {
                    color: s || ("light" == b ? "dark" : "primary" == b ? "light" : "primary"),
                    component: g,
                    animate: v,
                    direction: x,
                    className: c().subtitle,
                    children: t
                }), o && (0,
                i.jsx)(l.default, {
                    animate: v,
                    direction: x,
                    component: p,
                    className: c().title,
                    children: o
                }), u && u, m && (0,
                i.jsx)(n.default, {
                    animate: v,
                    direction: x,
                    className: (0,
                    a.Z)(c().bigdesc, c().largedesc, c()[b], k),
                    size: "xl",
                    children: m
                }), d && (0,
                i.jsx)(n.default, {
                    animate: v,
                    direction: x,
                    className: (0,
                    a.Z)(c().bigdesc, c()[b], j),
                    size: "lg",
                    children: d
                }), h && (0,
                i.jsx)(n.default, {
                    animate: v,
                    direction: x,
                    className: (0,
                    a.Z)(c().desc, c()[b], N),
                    children: h
                })]
            })
        }
    },
    93728: function(e, t) {
        "use strict";
        let s = 0
          , i = (e, t, i) => {
            let a = new CustomEvent("add-toast",{
                detail: {
                    id: s++,
                    message: e,
                    status: t,
                    duration: i
                }
            });
            window.dispatchEvent(a)
        }
        ;
        t.Z = {
            success: function(e) {
                let t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 3e3;
                return i(e, "success", t)
            },
            error: function(e) {
                let t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 3e3;
                return i(e, "error", t)
            },
            info: function(e) {
                let t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 3e3;
                return i(e, "info", t)
            }
        }
    },
    17322: function() {},
    43034: function() {},
    2881: function(e) {
        e.exports = {
            bdagExchanges: "style_bdagExchanges___lNeE",
            wrapper: "style_wrapper__9ipBv",
            content: "style_content__4Anya",
            title: "style_title__TIwqw",
            desc: "style_desc__s3Thm",
            exchangeGrid: "style_exchangeGrid__cQedd",
            column: "style_column__0KQcv",
            scrollUp: "style_scrollUp__JDtul",
            scrollDown: "style_scrollDown__MRyyW",
            card: "style_card__iCp1M",
            logo: "style_logo__7wTVH"
        }
    },
    9177: function(e) {
        e.exports = {
            buildersWanted: "style_buildersWanted__byz5X",
            header: "style_header__zFwCe",
            title: "style_title__c0ExL",
            desc: "style_desc__JWSBa",
            grid: "style_grid__hU_Nr",
            card: "style_card__o_fuJ",
            cardTitle: "style_cardTitle__uAZlK",
            cardDesc: "style_cardDesc__bvYc3"
        }
    },
    45814: function(e) {
        e.exports = {
            hero: "style_hero__DC06C",
            container: "style_container__Mu_up",
            top: "style_top__sEJTl",
            content: "style_content__g5c4q",
            texts: "style_texts__gvpIe",
            subtitle: "style_subtitle__KV5FV",
            title: "style_title__LjqJZ",
            bigdesc: "style_bigdesc__ZBWVQ",
            desc: "style_desc__n_V27",
            links: "style_links__UXONI",
            linksTitle: "style_linksTitle__nW6TI",
            list: "style_list__WA9zz",
            listItem: "style_listItem__LiMrd",
            icon: "style_icon__pqwtr",
            button: "style_button__TVXG1"
        }
    },
    47391: function(e) {
        e.exports = {
            mainFaqs: "style_mainFaqs__4YGOd",
            container: "style_container__s_uNY",
            faqsArea: "style_faqsArea__L4__5",
            accordionItem: "style_accordionItem__1EzvW",
            accordionHeader: "style_accordionHeader__r_iXx",
            question: "style_question__5Y6_t",
            iconWrapper: "style_iconWrapper___NQfP",
            icon: "style_icon__Lb8np",
            accordionContent: "style_accordionContent__xCXMm",
            answerWrapper: "style_answerWrapper___QaIA",
            active: "style_active__FRxUA"
        }
    },
    33375: function(e) {
        e.exports = {
            banner0406: "style_banner0406__Kxtl9",
            bannerContent: "style_bannerContent__ewT_W",
            title: "style_title__IQRSo",
            title2: "style_title2__4Bjcy",
            title4wrapper: "style_title4wrapper__8yB9E",
            title4: "style_title4__QCevU",
            title5: "style_title5__CHbJO",
            countdown: "style_countdown__tOTWs",
            bannerImage: "style_bannerImage__p0qwR",
            banner0306: "style_banner0306__sB8ej",
            title3: "style_title3__jzu_w",
            banner2605: "style_banner2605__DbsBV",
            banner26052: "style_banner26052__qVlFD",
            banner26053: "style_banner26053__2mRZc",
            hero: "style_hero__tXKZW",
            swiperNavigation: "style_swiperNavigation__wcA5S",
            prev: "style_prev__PzhgM",
            next: "style_next__6O0jS",
            swiper: "style_swiper__H0FOs",
            content: "style_content__6JEzh",
            container: "style_container__wsYVP",
            mainContent: "style_mainContent__Q57El",
            xCenter: "style_xCenter__vx6Tq",
            yCenter: "style_yCenter__KPfZs",
            yBottom: "style_yBottom__A6p_g",
            btns: "style_btns__WQlab",
            slideWrapper: "style_slideWrapper__yAG8Q",
            partners: "style_partners__EntuL",
            partnerShip: "style_partnerShip__Cd4mL",
            partnerLogos: "style_partnerLogos__Aor41",
            partnerLogoDivider: "style_partnerLogoDivider__Y4yNs",
            seawolvesLogo: "style_seawolvesLogo__JEeID",
            img: "style_img__Yeqei",
            videoActive: "style_videoActive__PkdgK",
            video: "style_video__BxuzB",
            center: "style_center__H1nYx",
            left: "style_left__K2LsV",
            right: "style_right__NON5M",
            active: "style_active__Q0pNl",
            slideContent: "style_slideContent__YIk_b",
            pagination: "style_pagination__dkJvy"
        }
    },
    16631: function(e) {
        e.exports = {
            join: "style_join__DEfIw",
            container: "style_container__rMn5A",
            desc: "style_desc__5J5SS",
            texts: "style_texts__y1_vj",
            newsletter: "style_newsletter__lbqiC",
            connect: "style_connect__fVHH_",
            list: "style_list__mRsUl",
            item: "style_item__TGrOR",
            reviews: "style_reviews__VnQ80",
            swiper: "style_swiper__gOyWu",
            videoArea: "style_videoArea__Tj1P5"
        }
    },
    80941: function(e) {
        e.exports = {
            keydates: "style_keydates__NSOrI",
            container: "style_container__CwUAv",
            timeline: "style_timeline__zUuXy",
            title: "style_title__U6J7j",
            swiper: "style_swiper__Q45at",
            card: "style_card__bs7zo",
            date: "style_date__IIY04",
            status: "style_status__8Dm57",
            statusIcon: "style_statusIcon__uKd7B",
            statusCompleted: "style_statusCompleted__dnJA6",
            description: "style_description__Wexi8",
            cardActive: "style_cardActive__XZH7a",
            cardHighlight: "style_cardHighlight__06I2r",
            paginationTrack: "style_paginationTrack__UBwY0",
            paginationFill: "style_paginationFill__GqMp2"
        }
    },
    26143: function(e) {
        e.exports = {
            keynotes: "style_keynotes__Rf_rY",
            container: "style_container__uWpT3",
            top: "style_top__CKIne",
            grid: "style_grid__C3svw",
            item: "style_item__uzrvS",
            title: "style_title__b_tG7",
            desc: "style_desc__zAuh4",
            imgWrapper: "style_imgWrapper__AkTxi"
        }
    },
    72232: function(e) {
        e.exports = {
            media: "style_media__MGgKx",
            container: "style_container___31qm",
            texts: "style_texts__SO8nV",
            title: "style_title__YSHJi",
            desc: "style_desc__4fuYc",
            logos: "style_logos__IXOX0",
            logo: "style_logo___etC_"
        }
    },
    9750: function(e) {
        e.exports = {
            raised: "style_raised__0BywU",
            container: "style_container__tnLJL",
            title: "style_title__hlH4X",
            first: "style_first__jDNmp",
            second: "style_second__Rg8Bw",
            texts: "style_texts__orDoC",
            gifArea: "style_gifArea__MF5c3"
        }
    },
    35234: function(e) {
        e.exports = {
            referral: "style_referral__12bcr",
            container: "style_container__G_s23",
            content: "style_content__vyR4y",
            texts: "style_texts__IyA0i",
            link: "style_link__EO0_k",
            imageWrapper: "style_imageWrapper__NlyFA",
            image: "style_image__LHCHQ"
        }
    },
    44327: function(e) {
        e.exports = {
            section: "style_section__bXXSC",
            content: "style_content__OiZm_",
            boxes: "style_boxes__Eilcm",
            box: "style_box__C9_KI",
            top: "style_top__IKdL0",
            icon: "style_icon___eDAP",
            linkBox: "style_linkBox__G8WTe",
            link: "style_link__wazwM",
            texts: "style_texts__az91B",
            completed: "style_completed__5ohz6",
            uncompleted: "style_uncompleted__GcZ7I",
            button: "style_button__Mhj2F"
        }
    },
    19076: function(e) {
        e.exports = {
            treasury: "style_treasury__tg4i1",
            container: "style_container__f8K4j",
            header: "style_header__0Hacd",
            title: "style_title__Xoou9",
            subtitle: "style_subtitle__AnMOH",
            description: "style_description__mski3",
            tableWrapper: "style_tableWrapper__qZ0os",
            table: "style_table__4PkXO",
            nameCell: "style_nameCell__5Ox5V",
            addressCell: "style_addressCell__zwyO7",
            amountCell: "style_amountCell___jt0l",
            cardsWrapper: "style_cardsWrapper__LAkBV",
            card: "style_card__7nZp4",
            cardName: "style_cardName__jcJKm",
            cardAddress: "style_cardAddress__EaKO9",
            cardAmount: "style_cardAmount__CQFiE",
            copyable: "style_copyable__c_699",
            toast: "style_toast__4nShq",
            slideDown: "style_slideDown__85dkC",
            logos: "style_logos__sIAto"
        }
    },
    16305: function(e) {
        e.exports = {
            utilityDrives: "style_utilityDrives__HWvpZ",
            header: "style_header__HmItH",
            title: "style_title__3U1q2",
            desc: "style_desc__np6ns",
            grid: "style_grid__Cu_cu",
            card: "style_card__7iWCV",
            cardContent: "style_cardContent__o1oka",
            cardTitle: "style_cardTitle__Jc_p1",
            features: "style_features__7a36H",
            highlight: "style_highlight__PfGlu",
            status: "style_status__y5xtz",
            dot: "style_dot__Zqm0G",
            pulse: "style_pulse__H3_Ei",
            cardImage: "style_cardImage__pWtPo",
            image: "style_image__VMCHW"
        }
    },
    50573: function(e) {
        e.exports = {
            newsletterTool: "NewsletterTool_newsletterTool__tacB8",
            subscribe: "NewsletterTool_subscribe__gvHec",
            inputTool: "NewsletterTool_inputTool__iaxyR",
            subscribeButton: "NewsletterTool_subscribeButton__LoeLe",
            privacyText: "NewsletterTool_privacyText__R7ATd",
            learnMore: "NewsletterTool_learnMore__JpzSK"
        }
    },
    64488: function(e) {
        e.exports = {
            container: "Container_container__U_kAa",
            large: "Container_large__0TuM2"
        }
    },
    21365: function(e) {
        e.exports = {
            countArea: "style_countArea__BbysK",
            counter: "style_counter__qTi_L",
            box: "style_box__9FPhV",
            box100: "style_box100__O3_7r",
            numbers: "style_numbers__FXsFe",
            numbers100: "style_numbers100__9GtqA",
            digit: "style_digit__mS8IW",
            text: "style_text__ZEEpB"
        }
    },
    41885: function(e) {
        e.exports = {
            input: "style_input__d5JsO",
            controller: "style_controller__nvybk",
            light: "style_light__z0G2T",
            error: "style_error__PziOt",
            success: "style_success__0Z81G",
            right: "style_right__R6XjJ",
            left: "style_left__ZkaCL",
            icon: "style_icon__6CHXb",
            customLabel: "style_customLabel__FJRk4",
            infoDesc: "style_infoDesc__MIj8g"
        }
    },
    47062: function(e) {
        e.exports = {
            presaleislive: "style_presaleislive__eIxJ1",
            button: "style_button__29T4g",
            active: "style_active__loAw8",
            logos: "style_logos__QPJFB",
            presale: "style_presale__5KDjs",
            presaleislivesec: "style_presaleislivesec___JlEo"
        }
    },
    87737: function(e) {
        e.exports = {
            presalelogos: "style_presalelogos__CFR1I",
            button: "style_button__YBwt4",
            iconCry: "style_iconCry__lsg1O",
            iconVisa: "style_iconVisa__VZ7By",
            iconMastercard: "style_iconMastercard__Zg_Hl",
            iconPays: "style_iconPays__LDOl7",
            innerPage: "style_innerPage__18LE2",
            dark: "style_dark__t6fFo",
            preLogoAnimation: "style_preLogoAnimation__sAK_B"
        }
    }
}, function(e) {
    e.O(0, [7284, 3519, 8609, 1899, 5358, 1400, 4531, 922, 7326, 6990, 1268, 8173, 231, 493, 3106, 8048, 8573, 1324, 2971, 7023, 1744], function() {
        return e(e.s = 52681)
    }),
    _N_E = e.O()
}
]);
