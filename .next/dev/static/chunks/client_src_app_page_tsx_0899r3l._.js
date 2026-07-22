(globalThis["TURBOPACK"] || (globalThis["TURBOPACK"] = [])).push([typeof document === "object" ? document.currentScript : undefined,
"[project]/client/src/app/page.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>HomePage
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$compiler$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/compiler-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/client/app-dir/link.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$render$2f$components$2f$motion$2f$proxy$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/framer-motion/dist/es/render/components/motion/proxy.mjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2d$icons$2f$fi$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/react-icons/fi/index.mjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$client$2f$src$2f$lib$2f$api$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/client/src/lib/api.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$tanstack$2f$react$2d$query$2f$build$2f$modern$2f$useQuery$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/@tanstack/react-query/build/modern/useQuery.js [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
"use client";
;
;
;
;
;
;
;
// Animation variants
const fadeIn = {
    initial: {
        opacity: 0,
        y: 30
    },
    animate: {
        opacity: 1,
        y: 0
    },
    transition: {
        duration: 0.6
    }
};
const stagger = {
    animate: {
        transition: {
            staggerChildren: 0.1
        }
    }
};
function HomePage() {
    _s();
    const $ = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$compiler$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["c"])(71);
    if ($[0] !== "42cebb8ce379aff703f3e71409b622faf67c8b10c7cfcb5c28b275b14ce71383") {
        for(let $i = 0; $i < 71; $i += 1){
            $[$i] = Symbol.for("react.memo_cache_sentinel");
        }
        $[0] = "42cebb8ce379aff703f3e71409b622faf67c8b10c7cfcb5c28b275b14ce71383";
    }
    let t0;
    if ($[1] === Symbol.for("react.memo_cache_sentinel")) {
        t0 = {
            events: 0,
            users: 0,
            bookings: 0,
            creators: 0
        };
        $[1] = t0;
    } else {
        t0 = $[1];
    }
    const [stats, setStats] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(t0);
    let t1;
    if ($[2] === Symbol.for("react.memo_cache_sentinel")) {
        t1 = {
            queryKey: [
                "events-home"
            ],
            queryFn: _temp
        };
        $[2] = t1;
    } else {
        t1 = $[2];
    }
    const { data: eventsData } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$tanstack$2f$react$2d$query$2f$build$2f$modern$2f$useQuery$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useQuery"])(t1);
    let t2;
    let t3;
    if ($[3] === Symbol.for("react.memo_cache_sentinel")) {
        t2 = ({
            "HomePage[useEffect()]": ()=>{
                const timer = setTimeout({
                    "HomePage[useEffect() > setTimeout()]": ()=>{
                        setStats({
                            events: 250,
                            users: 5000,
                            bookings: 15000,
                            creators: 120
                        });
                    }
                }["HomePage[useEffect() > setTimeout()]"], 500);
                return ()=>clearTimeout(timer);
            }
        })["HomePage[useEffect()]"];
        t3 = [];
        $[3] = t2;
        $[4] = t3;
    } else {
        t2 = $[3];
        t3 = $[4];
    }
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])(t2, t3);
    let t4;
    if ($[5] === Symbol.for("react.memo_cache_sentinel")) {
        t4 = [
            {
                icon: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2d$icons$2f$fi$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["FiZap"],
                title: "AI-Powered Discovery",
                description: "Smart recommendations powered by advanced AI to find events you'll love."
            },
            {
                icon: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2d$icons$2f$fi$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["FiShield"],
                title: "Secure Booking",
                description: "Safe and secure payment processing with Stripe integration."
            },
            {
                icon: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2d$icons$2f$fi$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["FiTrendingUp"],
                title: "Real-Time Analytics",
                description: "Track event performance with detailed analytics and insights."
            },
            {
                icon: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2d$icons$2f$fi$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["FiCalendar"],
                title: "Easy Management",
                description: "Create, manage, and promote your events with powerful tools."
            }
        ];
        $[5] = t4;
    } else {
        t4 = $[5];
    }
    const features = t4;
    let t5;
    let t6;
    let t7;
    if ($[6] === Symbol.for("react.memo_cache_sentinel")) {
        t5 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "absolute inset-0 bg-gradient-to-br from-primary/20 via-background to-secondary/20"
        }, void 0, false, {
            fileName: "[project]/client/src/app/page.tsx",
            lineNumber: 120,
            columnNumber: 10
        }, this);
        t6 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-primary/10 via-transparent to-transparent"
        }, void 0, false, {
            fileName: "[project]/client/src/app/page.tsx",
            lineNumber: 121,
            columnNumber: 10
        }, this);
        t7 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "absolute top-20 left-10 w-72 h-72 bg-primary/20 rounded-full blur-[100px] animate-pulse"
        }, void 0, false, {
            fileName: "[project]/client/src/app/page.tsx",
            lineNumber: 122,
            columnNumber: 10
        }, this);
        $[6] = t5;
        $[7] = t6;
        $[8] = t7;
    } else {
        t5 = $[6];
        t6 = $[7];
        t7 = $[8];
    }
    let t8;
    if ($[9] === Symbol.for("react.memo_cache_sentinel")) {
        t8 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "absolute bottom-20 right-10 w-96 h-96 bg-secondary/20 rounded-full blur-[120px] animate-pulse",
            style: {
                animationDelay: "2s"
            }
        }, void 0, false, {
            fileName: "[project]/client/src/app/page.tsx",
            lineNumber: 133,
            columnNumber: 10
        }, this);
        $[9] = t8;
    } else {
        t8 = $[9];
    }
    let t10;
    let t11;
    let t9;
    if ($[10] === Symbol.for("react.memo_cache_sentinel")) {
        t9 = {
            opacity: 0,
            y: 20
        };
        t10 = {
            opacity: 1,
            y: 0
        };
        t11 = {
            duration: 0.8
        };
        $[10] = t10;
        $[11] = t11;
        $[12] = t9;
    } else {
        t10 = $[10];
        t11 = $[11];
        t9 = $[12];
    }
    let t12;
    if ($[13] === Symbol.for("react.memo_cache_sentinel")) {
        t12 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-primary/10 border border-primary/20 text-sm text-primary mb-6",
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2d$icons$2f$fi$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["FiZap"], {
                    size: 14
                }, void 0, false, {
                    fileName: "[project]/client/src/app/page.tsx",
                    lineNumber: 165,
                    columnNumber: 149
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                    children: "AI-Powered Event Platform"
                }, void 0, false, {
                    fileName: "[project]/client/src/app/page.tsx",
                    lineNumber: 165,
                    columnNumber: 168
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/client/src/app/page.tsx",
            lineNumber: 165,
            columnNumber: 11
        }, this);
        $[13] = t12;
    } else {
        t12 = $[13];
    }
    let t13;
    let t14;
    if ($[14] === Symbol.for("react.memo_cache_sentinel")) {
        t13 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h1", {
            className: "text-4xl sm:text-5xl md:text-7xl font-bold leading-tight mb-6",
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                    className: "bg-gradient-to-r from-primary via-secondary to-accent bg-clip-text text-transparent",
                    children: "Discover & Create"
                }, void 0, false, {
                    fileName: "[project]/client/src/app/page.tsx",
                    lineNumber: 173,
                    columnNumber: 89
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("br", {}, void 0, false, {
                    fileName: "[project]/client/src/app/page.tsx",
                    lineNumber: 173,
                    columnNumber: 219
                }, this),
                "Amazing Events"
            ]
        }, void 0, true, {
            fileName: "[project]/client/src/app/page.tsx",
            lineNumber: 173,
            columnNumber: 11
        }, this);
        t14 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
            className: "max-w-2xl mx-auto text-lg sm:text-xl text-muted-foreground mb-8",
            children: "The AI-powered platform where creators showcase events and attendees discover unforgettable experiences."
        }, void 0, false, {
            fileName: "[project]/client/src/app/page.tsx",
            lineNumber: 174,
            columnNumber: 11
        }, this);
        $[14] = t13;
        $[15] = t14;
    } else {
        t13 = $[14];
        t14 = $[15];
    }
    let t15;
    if ($[16] === Symbol.for("react.memo_cache_sentinel")) {
        t15 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$render$2f$components$2f$motion$2f$proxy$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["motion"].div, {
            initial: t9,
            animate: t10,
            transition: t11,
            children: [
                t12,
                t13,
                t14,
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "flex flex-col sm:flex-row items-center justify-center gap-4",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                            href: "/events",
                            className: "px-8 py-3.5 bg-primary hover:bg-primary/90 text-white rounded-xl font-medium transition-all hover:shadow-lg hover:shadow-primary/30 flex items-center gap-2 group",
                            children: [
                                "Explore Events",
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2d$icons$2f$fi$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["FiArrowRight"], {
                                    className: "group-hover:translate-x-1 transition-transform"
                                }, void 0, false, {
                                    fileName: "[project]/client/src/app/page.tsx",
                                    lineNumber: 183,
                                    columnNumber: 368
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/client/src/app/page.tsx",
                            lineNumber: 183,
                            columnNumber: 159
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                            href: "/register",
                            className: "px-8 py-3.5 bg-card border border-border hover:border-primary/50 text-foreground rounded-xl font-medium transition-all hover:shadow-lg",
                            children: "Get Started Free"
                        }, void 0, false, {
                            fileName: "[project]/client/src/app/page.tsx",
                            lineNumber: 183,
                            columnNumber: 450
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/client/src/app/page.tsx",
                    lineNumber: 183,
                    columnNumber: 82
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/client/src/app/page.tsx",
            lineNumber: 183,
            columnNumber: 11
        }, this);
        $[16] = t15;
    } else {
        t15 = $[16];
    }
    let t16;
    let t17;
    let t18;
    if ($[17] === Symbol.for("react.memo_cache_sentinel")) {
        t16 = {
            opacity: 0,
            y: 30
        };
        t17 = {
            opacity: 1,
            y: 0
        };
        t18 = {
            duration: 0.8,
            delay: 0.3
        };
        $[17] = t16;
        $[18] = t17;
        $[19] = t18;
    } else {
        t16 = $[17];
        t17 = $[18];
        t18 = $[19];
    }
    let t19;
    if ($[20] !== stats.events) {
        t19 = stats.events.toLocaleString();
        $[20] = stats.events;
        $[21] = t19;
    } else {
        t19 = $[21];
    }
    let t20;
    if ($[22] !== t19) {
        t20 = {
            value: t19,
            label: "Events",
            icon: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2d$icons$2f$fi$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["FiCalendar"]
        };
        $[22] = t19;
        $[23] = t20;
    } else {
        t20 = $[23];
    }
    let t21;
    if ($[24] !== stats.users) {
        t21 = stats.users.toLocaleString();
        $[24] = stats.users;
        $[25] = t21;
    } else {
        t21 = $[25];
    }
    let t22;
    if ($[26] !== t21) {
        t22 = {
            value: t21,
            label: "Users",
            icon: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2d$icons$2f$fi$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["FiUsers"]
        };
        $[26] = t21;
        $[27] = t22;
    } else {
        t22 = $[27];
    }
    let t23;
    if ($[28] !== stats.bookings) {
        t23 = stats.bookings.toLocaleString();
        $[28] = stats.bookings;
        $[29] = t23;
    } else {
        t23 = $[29];
    }
    let t24;
    if ($[30] !== t23) {
        t24 = {
            value: t23,
            label: "Bookings",
            icon: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2d$icons$2f$fi$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["FiStar"]
        };
        $[30] = t23;
        $[31] = t24;
    } else {
        t24 = $[31];
    }
    let t25;
    if ($[32] !== stats.creators) {
        t25 = stats.creators.toLocaleString();
        $[32] = stats.creators;
        $[33] = t25;
    } else {
        t25 = $[33];
    }
    let t26;
    if ($[34] !== t25) {
        t26 = {
            value: t25,
            label: "Creators",
            icon: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2d$icons$2f$fi$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["FiTrendingUp"]
        };
        $[34] = t25;
        $[35] = t26;
    } else {
        t26 = $[35];
    }
    let t27;
    if ($[36] !== t20 || $[37] !== t22 || $[38] !== t24 || $[39] !== t26) {
        t27 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
            className: "relative min-h-[70vh] flex items-center justify-center overflow-hidden",
            children: [
                t5,
                t6,
                t7,
                t8,
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center",
                    children: [
                        t15,
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$render$2f$components$2f$motion$2f$proxy$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["motion"].div, {
                            initial: t16,
                            animate: t17,
                            transition: t18,
                            className: "grid grid-cols-2 md:grid-cols-4 gap-6 mt-16 max-w-3xl mx-auto",
                            children: [
                                t20,
                                t22,
                                t24,
                                t26
                            ].map(_HomePageAnonymous)
                        }, void 0, false, {
                            fileName: "[project]/client/src/app/page.tsx",
                            lineNumber: 294,
                            columnNumber: 206
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/client/src/app/page.tsx",
                    lineNumber: 294,
                    columnNumber: 119
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/client/src/app/page.tsx",
            lineNumber: 294,
            columnNumber: 11
        }, this);
        $[36] = t20;
        $[37] = t22;
        $[38] = t24;
        $[39] = t26;
        $[40] = t27;
    } else {
        t27 = $[40];
    }
    let t28;
    if ($[41] === Symbol.for("react.memo_cache_sentinel")) {
        t28 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$render$2f$components$2f$motion$2f$proxy$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["motion"].div, {
            ...fadeIn,
            className: "text-center mb-12",
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                    className: "text-3xl sm:text-4xl font-bold mb-4",
                    children: "Why Choose TelantFlow?"
                }, void 0, false, {
                    fileName: "[project]/client/src/app/page.tsx",
                    lineNumber: 305,
                    columnNumber: 65
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                    className: "text-muted-foreground max-w-2xl mx-auto",
                    children: "We combine cutting-edge AI technology with a seamless user experience to revolutionize event management."
                }, void 0, false, {
                    fileName: "[project]/client/src/app/page.tsx",
                    lineNumber: 305,
                    columnNumber: 144
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/client/src/app/page.tsx",
            lineNumber: 305,
            columnNumber: 11
        }, this);
        $[41] = t28;
    } else {
        t28 = $[41];
    }
    let t29;
    if ($[42] === Symbol.for("react.memo_cache_sentinel")) {
        t29 = {
            once: true
        };
        $[42] = t29;
    } else {
        t29 = $[42];
    }
    let t30;
    if ($[43] === Symbol.for("react.memo_cache_sentinel")) {
        t30 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
            className: "py-20 relative",
            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "max-w-7xl mx-auto px-4 sm:px-6 lg:px-8",
                children: [
                    t28,
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$render$2f$components$2f$motion$2f$proxy$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["motion"].div, {
                        variants: stagger,
                        initial: "initial",
                        whileInView: "animate",
                        viewport: t29,
                        className: "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6",
                        children: features.map(_HomePageFeaturesMap)
                    }, void 0, false, {
                        fileName: "[project]/client/src/app/page.tsx",
                        lineNumber: 321,
                        columnNumber: 108
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/client/src/app/page.tsx",
                lineNumber: 321,
                columnNumber: 47
            }, this)
        }, void 0, false, {
            fileName: "[project]/client/src/app/page.tsx",
            lineNumber: 321,
            columnNumber: 11
        }, this);
        $[43] = t30;
    } else {
        t30 = $[43];
    }
    let t31;
    if ($[44] === Symbol.for("react.memo_cache_sentinel")) {
        t31 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$render$2f$components$2f$motion$2f$proxy$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["motion"].div, {
            ...fadeIn,
            className: "text-center mb-12",
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                    className: "text-3xl sm:text-4xl font-bold mb-4",
                    children: "Explore by Category"
                }, void 0, false, {
                    fileName: "[project]/client/src/app/page.tsx",
                    lineNumber: 328,
                    columnNumber: 65
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                    className: "text-muted-foreground max-w-2xl mx-auto",
                    children: "Find your perfect event from our diverse categories."
                }, void 0, false, {
                    fileName: "[project]/client/src/app/page.tsx",
                    lineNumber: 328,
                    columnNumber: 141
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/client/src/app/page.tsx",
            lineNumber: 328,
            columnNumber: 11
        }, this);
        $[44] = t31;
    } else {
        t31 = $[44];
    }
    let t32;
    if ($[45] === Symbol.for("react.memo_cache_sentinel")) {
        t32 = {
            once: true
        };
        $[45] = t32;
    } else {
        t32 = $[45];
    }
    let t33;
    if ($[46] === Symbol.for("react.memo_cache_sentinel")) {
        t33 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
            className: "py-20 bg-muted/50",
            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "max-w-7xl mx-auto px-4 sm:px-6 lg:px-8",
                children: [
                    t31,
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$render$2f$components$2f$motion$2f$proxy$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["motion"].div, {
                        variants: stagger,
                        initial: "initial",
                        whileInView: "animate",
                        viewport: t32,
                        className: "grid grid-cols-2 md:grid-cols-4 gap-4",
                        children: [
                            {
                                name: "Music & Concerts",
                                color: "from-primary to-purple-600",
                                count: "45+"
                            },
                            {
                                name: "Tech & Innovation",
                                color: "from-secondary to-teal-600",
                                count: "38+"
                            },
                            {
                                name: "Arts & Culture",
                                color: "from-accent to-amber-600",
                                count: "52+"
                            },
                            {
                                name: "Sports & Fitness",
                                color: "from-primary to-indigo-600",
                                count: "27+"
                            },
                            {
                                name: "Business & Networking",
                                color: "from-secondary to-emerald-600",
                                count: "33+"
                            },
                            {
                                name: "Food & Drink",
                                color: "from-accent to-orange-600",
                                count: "41+"
                            },
                            {
                                name: "Education & Workshops",
                                color: "from-primary to-violet-600",
                                count: "29+"
                            },
                            {
                                name: "Entertainment",
                                color: "from-secondary to-cyan-600",
                                count: "36+"
                            }
                        ].map(_HomePageAnonymous2)
                    }, void 0, false, {
                        fileName: "[project]/client/src/app/page.tsx",
                        lineNumber: 344,
                        columnNumber: 111
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/client/src/app/page.tsx",
                lineNumber: 344,
                columnNumber: 50
            }, this)
        }, void 0, false, {
            fileName: "[project]/client/src/app/page.tsx",
            lineNumber: 344,
            columnNumber: 11
        }, this);
        $[46] = t33;
    } else {
        t33 = $[46];
    }
    let t34;
    if ($[47] === Symbol.for("react.memo_cache_sentinel")) {
        t34 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                    className: "text-3xl sm:text-4xl font-bold",
                    children: "Upcoming Events"
                }, void 0, false, {
                    fileName: "[project]/client/src/app/page.tsx",
                    lineNumber: 383,
                    columnNumber: 16
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                    className: "text-muted-foreground mt-2",
                    children: "Don't miss out on these amazing experiences."
                }, void 0, false, {
                    fileName: "[project]/client/src/app/page.tsx",
                    lineNumber: 383,
                    columnNumber: 83
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/client/src/app/page.tsx",
            lineNumber: 383,
            columnNumber: 11
        }, this);
        $[47] = t34;
    } else {
        t34 = $[47];
    }
    let t35;
    if ($[48] === Symbol.for("react.memo_cache_sentinel")) {
        t35 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "flex items-center justify-between mb-12",
            children: [
                t34,
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                    href: "/events",
                    className: "hidden sm:flex items-center gap-2 text-primary hover:text-primary/80 font-medium",
                    children: [
                        "View All ",
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2d$icons$2f$fi$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["FiArrowRight"], {}, void 0, false, {
                            fileName: "[project]/client/src/app/page.tsx",
                            lineNumber: 390,
                            columnNumber: 196
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/client/src/app/page.tsx",
                    lineNumber: 390,
                    columnNumber: 73
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/client/src/app/page.tsx",
            lineNumber: 390,
            columnNumber: 11
        }, this);
        $[48] = t35;
    } else {
        t35 = $[48];
    }
    let t36;
    if ($[49] !== eventsData?.data?.events) {
        t36 = (eventsData?.data?.events || []).length > 0 ? eventsData?.data?.events.map(_HomePageAnonymous3) : [
            ...Array(4)
        ].map(_HomePageAnonymous4);
        $[49] = eventsData?.data?.events;
        $[50] = t36;
    } else {
        t36 = $[50];
    }
    let t37;
    if ($[51] !== t36) {
        t37 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6",
            children: t36
        }, void 0, false, {
            fileName: "[project]/client/src/app/page.tsx",
            lineNumber: 405,
            columnNumber: 11
        }, this);
        $[51] = t36;
        $[52] = t37;
    } else {
        t37 = $[52];
    }
    let t38;
    if ($[53] === Symbol.for("react.memo_cache_sentinel")) {
        t38 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "text-center mt-8 sm:hidden",
            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                href: "/events",
                className: "inline-flex items-center gap-2 text-primary font-medium",
                children: [
                    "View All Events ",
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2d$icons$2f$fi$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["FiArrowRight"], {}, void 0, false, {
                        fileName: "[project]/client/src/app/page.tsx",
                        lineNumber: 413,
                        columnNumber: 160
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/client/src/app/page.tsx",
                lineNumber: 413,
                columnNumber: 55
            }, this)
        }, void 0, false, {
            fileName: "[project]/client/src/app/page.tsx",
            lineNumber: 413,
            columnNumber: 11
        }, this);
        $[53] = t38;
    } else {
        t38 = $[53];
    }
    let t39;
    if ($[54] !== t37) {
        t39 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
            className: "py-20",
            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "max-w-7xl mx-auto px-4 sm:px-6 lg:px-8",
                children: [
                    t35,
                    t37,
                    t38
                ]
            }, void 0, true, {
                fileName: "[project]/client/src/app/page.tsx",
                lineNumber: 420,
                columnNumber: 38
            }, this)
        }, void 0, false, {
            fileName: "[project]/client/src/app/page.tsx",
            lineNumber: 420,
            columnNumber: 11
        }, this);
        $[54] = t37;
        $[55] = t39;
    } else {
        t39 = $[55];
    }
    let t40;
    if ($[56] === Symbol.for("react.memo_cache_sentinel")) {
        t40 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$render$2f$components$2f$motion$2f$proxy$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["motion"].div, {
            ...fadeIn,
            className: "text-center mb-12",
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                    className: "text-3xl sm:text-4xl font-bold mb-4",
                    children: "What Our Users Say"
                }, void 0, false, {
                    fileName: "[project]/client/src/app/page.tsx",
                    lineNumber: 428,
                    columnNumber: 65
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                    className: "text-muted-foreground max-w-2xl mx-auto",
                    children: "Hear from creators and attendees who love TelantFlow."
                }, void 0, false, {
                    fileName: "[project]/client/src/app/page.tsx",
                    lineNumber: 428,
                    columnNumber: 140
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/client/src/app/page.tsx",
            lineNumber: 428,
            columnNumber: 11
        }, this);
        $[56] = t40;
    } else {
        t40 = $[56];
    }
    let t41;
    if ($[57] === Symbol.for("react.memo_cache_sentinel")) {
        t41 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
            className: "py-20 bg-muted/50",
            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "max-w-7xl mx-auto px-4 sm:px-6 lg:px-8",
                children: [
                    t40,
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "grid grid-cols-1 md:grid-cols-3 gap-6",
                        children: [
                            {
                                name: "Sarah Johnson",
                                role: "Event Creator",
                                text: "TelantFlow transformed how I manage events. The AI recommendations helped me reach the right audience!"
                            },
                            {
                                name: "Mike Chen",
                                role: "Attendee",
                                text: "Finding events I love has never been easier. The smart matching is incredible."
                            },
                            {
                                name: "Emma Williams",
                                role: "Creator",
                                text: "The analytics and AI tools save me hours every week. Absolutely game-changing platform."
                            }
                        ].map(_HomePageAnonymous5)
                    }, void 0, false, {
                        fileName: "[project]/client/src/app/page.tsx",
                        lineNumber: 435,
                        columnNumber: 111
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/client/src/app/page.tsx",
                lineNumber: 435,
                columnNumber: 50
            }, this)
        }, void 0, false, {
            fileName: "[project]/client/src/app/page.tsx",
            lineNumber: 435,
            columnNumber: 11
        }, this);
        $[57] = t41;
    } else {
        t41 = $[57];
    }
    let t42;
    let t43;
    if ($[58] === Symbol.for("react.memo_cache_sentinel")) {
        t42 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "absolute top-0 right-0 w-64 h-64 bg-primary/10 rounded-full blur-[80px]"
        }, void 0, false, {
            fileName: "[project]/client/src/app/page.tsx",
            lineNumber: 455,
            columnNumber: 11
        }, this);
        t43 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "absolute bottom-0 left-0 w-64 h-64 bg-secondary/10 rounded-full blur-[80px]"
        }, void 0, false, {
            fileName: "[project]/client/src/app/page.tsx",
            lineNumber: 456,
            columnNumber: 11
        }, this);
        $[58] = t42;
        $[59] = t43;
    } else {
        t42 = $[58];
        t43 = $[59];
    }
    let t44;
    let t45;
    if ($[60] === Symbol.for("react.memo_cache_sentinel")) {
        t44 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
            className: "text-3xl font-bold mb-4",
            children: "Stay in the Loop"
        }, void 0, false, {
            fileName: "[project]/client/src/app/page.tsx",
            lineNumber: 466,
            columnNumber: 11
        }, this);
        t45 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
            className: "text-muted-foreground mb-6",
            children: "Get notified about new events, exclusive deals, and platform updates."
        }, void 0, false, {
            fileName: "[project]/client/src/app/page.tsx",
            lineNumber: 467,
            columnNumber: 11
        }, this);
        $[60] = t44;
        $[61] = t45;
    } else {
        t44 = $[60];
        t45 = $[61];
    }
    let t46;
    if ($[62] === Symbol.for("react.memo_cache_sentinel")) {
        t46 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
            className: "py-20",
            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "max-w-7xl mx-auto px-4 sm:px-6 lg:px-8",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "relative overflow-hidden rounded-3xl bg-gradient-to-br from-primary/10 via-background to-secondary/10 border border-border p-8 md:p-12 text-center",
                    children: [
                        t42,
                        t43,
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "relative z-10 max-w-xl mx-auto",
                            children: [
                                t44,
                                t45,
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "flex flex-col sm:flex-row gap-3 max-w-md mx-auto",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                            type: "email",
                                            placeholder: "Enter your email",
                                            className: "flex-1 px-4 py-3 rounded-xl bg-card border border-border focus:border-primary focus:outline-none transition-all"
                                        }, void 0, false, {
                                            fileName: "[project]/client/src/app/page.tsx",
                                            lineNumber: 476,
                                            columnNumber: 392
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                            className: "px-6 py-3 bg-primary hover:bg-primary/90 text-white rounded-xl font-medium transition-all",
                                            children: "Subscribe"
                                        }, void 0, false, {
                                            fileName: "[project]/client/src/app/page.tsx",
                                            lineNumber: 476,
                                            columnNumber: 569
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/client/src/app/page.tsx",
                                    lineNumber: 476,
                                    columnNumber: 326
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/client/src/app/page.tsx",
                            lineNumber: 476,
                            columnNumber: 268
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/client/src/app/page.tsx",
                    lineNumber: 476,
                    columnNumber: 94
                }, this)
            }, void 0, false, {
                fileName: "[project]/client/src/app/page.tsx",
                lineNumber: 476,
                columnNumber: 38
            }, this)
        }, void 0, false, {
            fileName: "[project]/client/src/app/page.tsx",
            lineNumber: 476,
            columnNumber: 11
        }, this);
        $[62] = t46;
    } else {
        t46 = $[62];
    }
    let t47;
    if ($[63] === Symbol.for("react.memo_cache_sentinel")) {
        t47 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
            className: "text-3xl font-bold text-center mb-12",
            children: "Frequently Asked Questions"
        }, void 0, false, {
            fileName: "[project]/client/src/app/page.tsx",
            lineNumber: 483,
            columnNumber: 11
        }, this);
        $[63] = t47;
    } else {
        t47 = $[63];
    }
    let t48;
    if ($[64] === Symbol.for("react.memo_cache_sentinel")) {
        t48 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
            className: "py-20 bg-muted/50",
            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "max-w-3xl mx-auto px-4 sm:px-6 lg:px-8",
                children: [
                    t47,
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "space-y-4",
                        children: [
                            {
                                q: "How does TelantFlow work?",
                                a: "TelantFlow connects event creators with attendees using AI-powered recommendations. Creators can list events, manage bookings, and gain insights while attendees discover personalized event recommendations."
                            },
                            {
                                q: "Is it free to join?",
                                a: "Yes! Signing up as an attendee is completely free. Creators can start with a free plan and upgrade for advanced features."
                            },
                            {
                                q: "How do payments work?",
                                a: "We use Stripe for secure payment processing. Attendees pay securely through our platform, and creators receive payouts automatically."
                            },
                            {
                                q: "Can I get a refund?",
                                a: "Refund policies vary by event. Please check the specific event's refund policy before booking. Contact the event creator for any refund requests."
                            }
                        ].map(_HomePageAnonymous6)
                    }, void 0, false, {
                        fileName: "[project]/client/src/app/page.tsx",
                        lineNumber: 490,
                        columnNumber: 111
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/client/src/app/page.tsx",
                lineNumber: 490,
                columnNumber: 50
            }, this)
        }, void 0, false, {
            fileName: "[project]/client/src/app/page.tsx",
            lineNumber: 490,
            columnNumber: 11
        }, this);
        $[64] = t48;
    } else {
        t48 = $[64];
    }
    let t49;
    let t50;
    if ($[65] === Symbol.for("react.memo_cache_sentinel")) {
        t49 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
            className: "text-3xl sm:text-4xl font-bold mb-4",
            children: "Ready to Get Started?"
        }, void 0, false, {
            fileName: "[project]/client/src/app/page.tsx",
            lineNumber: 510,
            columnNumber: 11
        }, this);
        t50 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
            className: "text-muted-foreground max-w-xl mx-auto mb-8",
            children: "Join thousands of creators and attendees on the most innovative event platform."
        }, void 0, false, {
            fileName: "[project]/client/src/app/page.tsx",
            lineNumber: 511,
            columnNumber: 11
        }, this);
        $[65] = t49;
        $[66] = t50;
    } else {
        t49 = $[65];
        t50 = $[66];
    }
    let t51;
    if ($[67] === Symbol.for("react.memo_cache_sentinel")) {
        t51 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
            className: "py-20",
            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center",
                children: [
                    t49,
                    t50,
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "flex flex-col sm:flex-row items-center justify-center gap-4",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                                href: "/register",
                                className: "px-8 py-3.5 bg-primary hover:bg-primary/90 text-white rounded-xl font-medium transition-all hover:shadow-lg hover:shadow-primary/30",
                                children: "Create Account"
                            }, void 0, false, {
                                fileName: "[project]/client/src/app/page.tsx",
                                lineNumber: 520,
                                columnNumber: 193
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                                href: "/events",
                                className: "px-8 py-3.5 bg-card border border-border hover:border-primary/50 text-foreground rounded-xl font-medium transition-all",
                                children: "Browse Events"
                            }, void 0, false, {
                                fileName: "[project]/client/src/app/page.tsx",
                                lineNumber: 520,
                                columnNumber: 381
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/client/src/app/page.tsx",
                        lineNumber: 520,
                        columnNumber: 116
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/client/src/app/page.tsx",
                lineNumber: 520,
                columnNumber: 38
            }, this)
        }, void 0, false, {
            fileName: "[project]/client/src/app/page.tsx",
            lineNumber: 520,
            columnNumber: 11
        }, this);
        $[67] = t51;
    } else {
        t51 = $[67];
    }
    let t52;
    if ($[68] !== t27 || $[69] !== t39) {
        t52 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "overflow-hidden",
            children: [
                t27,
                t30,
                t33,
                t39,
                t41,
                t46,
                t48,
                t51
            ]
        }, void 0, true, {
            fileName: "[project]/client/src/app/page.tsx",
            lineNumber: 527,
            columnNumber: 11
        }, this);
        $[68] = t27;
        $[69] = t39;
        $[70] = t52;
    } else {
        t52 = $[70];
    }
    return t52;
}
_s(HomePage, "I0wLxeigcKf9R0B7THlgZuosIU4=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$tanstack$2f$react$2d$query$2f$build$2f$modern$2f$useQuery$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useQuery"]
    ];
});
_c = HomePage;
function _HomePageAnonymous6(faq, i_1) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("details", {
        className: "group p-4 rounded-xl bg-card border border-border open:border-primary/30 transition-all",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("summary", {
                className: "font-medium cursor-pointer flex items-center justify-between",
                children: [
                    faq.q,
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        className: "text-primary group-open:rotate-180 transition-transform",
                        children: "▼"
                    }, void 0, false, {
                        fileName: "[project]/client/src/app/page.tsx",
                        lineNumber: 537,
                        columnNumber: 218
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/client/src/app/page.tsx",
                lineNumber: 537,
                columnNumber: 129
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                className: "mt-3 text-sm text-muted-foreground",
                children: faq.a
            }, void 0, false, {
                fileName: "[project]/client/src/app/page.tsx",
                lineNumber: 537,
                columnNumber: 310
            }, this)
        ]
    }, i_1, true, {
        fileName: "[project]/client/src/app/page.tsx",
        lineNumber: 537,
        columnNumber: 10
    }, this);
}
function _HomePageAnonymous5(t) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$render$2f$components$2f$motion$2f$proxy$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["motion"].div, {
        variants: fadeIn,
        className: "p-6 rounded-2xl bg-card border border-border",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "flex items-center gap-3 mb-4",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "w-10 h-10 rounded-full bg-gradient-to-br from-primary to-secondary flex items-center justify-center text-white font-bold text-sm",
                        children: t.name.split(" ").map(_HomePageAnonymousAnonymous).join("")
                    }, void 0, false, {
                        fileName: "[project]/client/src/app/page.tsx",
                        lineNumber: 540,
                        columnNumber: 156
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                className: "font-medium text-sm",
                                children: t.name
                            }, void 0, false, {
                                fileName: "[project]/client/src/app/page.tsx",
                                lineNumber: 540,
                                columnNumber: 374
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                className: "text-xs text-muted-foreground",
                                children: t.role
                            }, void 0, false, {
                                fileName: "[project]/client/src/app/page.tsx",
                                lineNumber: 540,
                                columnNumber: 421
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/client/src/app/page.tsx",
                        lineNumber: 540,
                        columnNumber: 369
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/client/src/app/page.tsx",
                lineNumber: 540,
                columnNumber: 110
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                className: "text-sm text-muted-foreground",
                children: t.text
            }, void 0, false, {
                fileName: "[project]/client/src/app/page.tsx",
                lineNumber: 540,
                columnNumber: 490
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "flex gap-1 mt-3",
                children: [
                    ...Array(5)
                ].map(_HomePageAnonymousAnonymous2)
            }, void 0, false, {
                fileName: "[project]/client/src/app/page.tsx",
                lineNumber: 540,
                columnNumber: 547
            }, this)
        ]
    }, t.name, true, {
        fileName: "[project]/client/src/app/page.tsx",
        lineNumber: 540,
        columnNumber: 10
    }, this);
}
function _HomePageAnonymousAnonymous2(__0, i_0) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2d$icons$2f$fi$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["FiStar"], {
        size: 14,
        className: "text-accent fill-current"
    }, i_0, false, {
        fileName: "[project]/client/src/app/page.tsx",
        lineNumber: 543,
        columnNumber: 10
    }, this);
}
function _HomePageAnonymousAnonymous(n) {
    return n[0];
}
function _HomePageAnonymous4(_, i) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(SkeletonCard, {}, i, false, {
        fileName: "[project]/client/src/app/page.tsx",
        lineNumber: 549,
        columnNumber: 10
    }, this);
}
function _HomePageAnonymous3(event) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(EventCard, {
        event: event
    }, event._id, false, {
        fileName: "[project]/client/src/app/page.tsx",
        lineNumber: 552,
        columnNumber: 10
    }, this);
}
function _HomePageAnonymous2(cat) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$render$2f$components$2f$motion$2f$proxy$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["motion"].div, {
        variants: fadeIn,
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
            href: `/events?category=${cat.name}`,
            className: "block p-6 rounded-xl bg-gradient-to-br ${cat.color} text-white hover:scale-105 transition-transform",
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                    className: "font-semibold",
                    children: cat.name
                }, void 0, false, {
                    fileName: "[project]/client/src/app/page.tsx",
                    lineNumber: 555,
                    columnNumber: 211
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                    className: "text-sm text-white/70 mt-1",
                    children: [
                        cat.count,
                        " events"
                    ]
                }, void 0, true, {
                    fileName: "[project]/client/src/app/page.tsx",
                    lineNumber: 555,
                    columnNumber: 256
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/client/src/app/page.tsx",
            lineNumber: 555,
            columnNumber: 55
        }, this)
    }, cat.name, false, {
        fileName: "[project]/client/src/app/page.tsx",
        lineNumber: 555,
        columnNumber: 10
    }, this);
}
function _HomePageFeaturesMap(feature) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$render$2f$components$2f$motion$2f$proxy$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["motion"].div, {
        variants: fadeIn,
        className: "p-6 rounded-2xl bg-card border border-border hover:border-primary/30 transition-all hover:shadow-lg hover:shadow-primary/5 group",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-all",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(feature.icon, {
                    className: "text-primary",
                    size: 24
                }, void 0, false, {
                    fileName: "[project]/client/src/app/page.tsx",
                    lineNumber: 558,
                    columnNumber: 332
                }, this)
            }, void 0, false, {
                fileName: "[project]/client/src/app/page.tsx",
                lineNumber: 558,
                columnNumber: 201
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                className: "font-semibold mb-2",
                children: feature.title
            }, void 0, false, {
                fileName: "[project]/client/src/app/page.tsx",
                lineNumber: 558,
                columnNumber: 389
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                className: "text-sm text-muted-foreground",
                children: feature.description
            }, void 0, false, {
                fileName: "[project]/client/src/app/page.tsx",
                lineNumber: 558,
                columnNumber: 444
            }, this)
        ]
    }, feature.title, true, {
        fileName: "[project]/client/src/app/page.tsx",
        lineNumber: 558,
        columnNumber: 10
    }, this);
}
function _HomePageAnonymous(stat) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "p-4 rounded-xl bg-card/50 border border-border backdrop-blur-sm",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(stat.icon, {
                className: "text-primary mb-2 mx-auto",
                size: 20
            }, void 0, false, {
                fileName: "[project]/client/src/app/page.tsx",
                lineNumber: 561,
                columnNumber: 108
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "text-2xl font-bold",
                children: stat.value
            }, void 0, false, {
                fileName: "[project]/client/src/app/page.tsx",
                lineNumber: 561,
                columnNumber: 169
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "text-xs text-muted-foreground",
                children: stat.label
            }, void 0, false, {
                fileName: "[project]/client/src/app/page.tsx",
                lineNumber: 561,
                columnNumber: 223
            }, this)
        ]
    }, stat.label, true, {
        fileName: "[project]/client/src/app/page.tsx",
        lineNumber: 561,
        columnNumber: 10
    }, this);
}
function _temp() {
    return __TURBOPACK__imported__module__$5b$project$5d2f$client$2f$src$2f$lib$2f$api$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["eventsAPI"].getAll({
        limit: "4",
        sort: "date_asc"
    });
}
function EventCard(t0) {
    const $ = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$compiler$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["c"])(40);
    if ($[0] !== "42cebb8ce379aff703f3e71409b622faf67c8b10c7cfcb5c28b275b14ce71383") {
        for(let $i = 0; $i < 40; $i += 1){
            $[$i] = Symbol.for("react.memo_cache_sentinel");
        }
        $[0] = "42cebb8ce379aff703f3e71409b622faf67c8b10c7cfcb5c28b275b14ce71383";
    }
    const { event } = t0;
    const t1 = `/events/${event._id}`;
    let t2;
    if ($[1] !== event.images || $[2] !== event.title) {
        t2 = event.images?.[0] ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("img", {
            src: event.images[0],
            alt: event.title,
            className: "w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        }, void 0, false, {
            fileName: "[project]/client/src/app/page.tsx",
            lineNumber: 583,
            columnNumber: 30
        }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "w-full h-full flex items-center justify-center text-muted-foreground",
            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2d$icons$2f$fi$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["FiCalendar"], {
                size: 40
            }, void 0, false, {
                fileName: "[project]/client/src/app/page.tsx",
                lineNumber: 583,
                columnNumber: 261
            }, this)
        }, void 0, false, {
            fileName: "[project]/client/src/app/page.tsx",
            lineNumber: 583,
            columnNumber: 175
        }, this);
        $[1] = event.images;
        $[2] = event.title;
        $[3] = t2;
    } else {
        t2 = $[3];
    }
    const t3 = event.price || "Free";
    let t4;
    if ($[4] !== t3) {
        t4 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "absolute top-2 right-2 px-2 py-1 rounded-lg bg-background/80 backdrop-blur-sm text-xs font-medium",
            children: [
                "$",
                t3
            ]
        }, void 0, true, {
            fileName: "[project]/client/src/app/page.tsx",
            lineNumber: 593,
            columnNumber: 10
        }, this);
        $[4] = t3;
        $[5] = t4;
    } else {
        t4 = $[5];
    }
    let t5;
    if ($[6] !== t2 || $[7] !== t4) {
        t5 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "aspect-[16/9] bg-muted relative overflow-hidden",
            children: [
                t2,
                t4
            ]
        }, void 0, true, {
            fileName: "[project]/client/src/app/page.tsx",
            lineNumber: 601,
            columnNumber: 10
        }, this);
        $[6] = t2;
        $[7] = t4;
        $[8] = t5;
    } else {
        t5 = $[8];
    }
    let t6;
    if ($[9] !== event.category) {
        t6 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
            className: "text-xs px-2 py-0.5 rounded-full bg-primary/10 text-primary",
            children: event.category
        }, void 0, false, {
            fileName: "[project]/client/src/app/page.tsx",
            lineNumber: 610,
            columnNumber: 10
        }, this);
        $[9] = event.category;
        $[10] = t6;
    } else {
        t6 = $[10];
    }
    let t7;
    if ($[11] !== event.date) {
        t7 = new Date(event.date).toLocaleDateString();
        $[11] = event.date;
        $[12] = t7;
    } else {
        t7 = $[12];
    }
    let t8;
    if ($[13] !== t7) {
        t8 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
            className: "text-xs text-muted-foreground",
            children: t7
        }, void 0, false, {
            fileName: "[project]/client/src/app/page.tsx",
            lineNumber: 626,
            columnNumber: 10
        }, this);
        $[13] = t7;
        $[14] = t8;
    } else {
        t8 = $[14];
    }
    let t9;
    if ($[15] !== t6 || $[16] !== t8) {
        t9 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "flex items-center gap-2 mb-2",
            children: [
                t6,
                t8
            ]
        }, void 0, true, {
            fileName: "[project]/client/src/app/page.tsx",
            lineNumber: 634,
            columnNumber: 10
        }, this);
        $[15] = t6;
        $[16] = t8;
        $[17] = t9;
    } else {
        t9 = $[17];
    }
    let t10;
    if ($[18] !== event.title) {
        t10 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
            className: "font-semibold mb-1 line-clamp-1 group-hover:text-primary transition-colors",
            children: event.title
        }, void 0, false, {
            fileName: "[project]/client/src/app/page.tsx",
            lineNumber: 643,
            columnNumber: 11
        }, this);
        $[18] = event.title;
        $[19] = t10;
    } else {
        t10 = $[19];
    }
    let t11;
    if ($[20] !== event.shortDescription) {
        t11 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
            className: "text-sm text-muted-foreground line-clamp-2 mb-3",
            children: event.shortDescription
        }, void 0, false, {
            fileName: "[project]/client/src/app/page.tsx",
            lineNumber: 651,
            columnNumber: 11
        }, this);
        $[20] = event.shortDescription;
        $[21] = t11;
    } else {
        t11 = $[21];
    }
    let t12;
    if ($[22] !== event.location) {
        t12 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
            className: "text-xs text-muted-foreground",
            children: event.location
        }, void 0, false, {
            fileName: "[project]/client/src/app/page.tsx",
            lineNumber: 659,
            columnNumber: 11
        }, this);
        $[22] = event.location;
        $[23] = t12;
    } else {
        t12 = $[23];
    }
    let t13;
    if ($[24] !== event.rating) {
        t13 = event.rating > 0 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
            className: "flex items-center gap-1 text-xs text-accent",
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2d$icons$2f$fi$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["FiStar"], {
                    size: 12,
                    className: "fill-current"
                }, void 0, false, {
                    fileName: "[project]/client/src/app/page.tsx",
                    lineNumber: 667,
                    columnNumber: 93
                }, this),
                " ",
                event.rating
            ]
        }, void 0, true, {
            fileName: "[project]/client/src/app/page.tsx",
            lineNumber: 667,
            columnNumber: 31
        }, this);
        $[24] = event.rating;
        $[25] = t13;
    } else {
        t13 = $[25];
    }
    let t14;
    if ($[26] !== t12 || $[27] !== t13) {
        t14 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "flex items-center justify-between",
            children: [
                t12,
                t13
            ]
        }, void 0, true, {
            fileName: "[project]/client/src/app/page.tsx",
            lineNumber: 675,
            columnNumber: 11
        }, this);
        $[26] = t12;
        $[27] = t13;
        $[28] = t14;
    } else {
        t14 = $[28];
    }
    let t15;
    if ($[29] !== t10 || $[30] !== t11 || $[31] !== t14 || $[32] !== t9) {
        t15 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "p-4",
            children: [
                t9,
                t10,
                t11,
                t14
            ]
        }, void 0, true, {
            fileName: "[project]/client/src/app/page.tsx",
            lineNumber: 684,
            columnNumber: 11
        }, this);
        $[29] = t10;
        $[30] = t11;
        $[31] = t14;
        $[32] = t9;
        $[33] = t15;
    } else {
        t15 = $[33];
    }
    let t16;
    if ($[34] !== t15 || $[35] !== t5) {
        t16 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "rounded-2xl bg-card border border-border overflow-hidden hover:border-primary/30 transition-all hover:shadow-lg hover:-translate-y-1 duration-300",
            children: [
                t5,
                t15
            ]
        }, void 0, true, {
            fileName: "[project]/client/src/app/page.tsx",
            lineNumber: 695,
            columnNumber: 11
        }, this);
        $[34] = t15;
        $[35] = t5;
        $[36] = t16;
    } else {
        t16 = $[36];
    }
    let t17;
    if ($[37] !== t1 || $[38] !== t16) {
        t17 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
            href: t1,
            className: "group",
            children: t16
        }, void 0, false, {
            fileName: "[project]/client/src/app/page.tsx",
            lineNumber: 704,
            columnNumber: 11
        }, this);
        $[37] = t1;
        $[38] = t16;
        $[39] = t17;
    } else {
        t17 = $[39];
    }
    return t17;
}
_c1 = EventCard;
function SkeletonCard() {
    const $ = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$compiler$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["c"])(3);
    if ($[0] !== "42cebb8ce379aff703f3e71409b622faf67c8b10c7cfcb5c28b275b14ce71383") {
        for(let $i = 0; $i < 3; $i += 1){
            $[$i] = Symbol.for("react.memo_cache_sentinel");
        }
        $[0] = "42cebb8ce379aff703f3e71409b622faf67c8b10c7cfcb5c28b275b14ce71383";
    }
    let t0;
    if ($[1] === Symbol.for("react.memo_cache_sentinel")) {
        t0 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "aspect-[16/9] bg-muted"
        }, void 0, false, {
            fileName: "[project]/client/src/app/page.tsx",
            lineNumber: 723,
            columnNumber: 10
        }, this);
        $[1] = t0;
    } else {
        t0 = $[1];
    }
    let t1;
    if ($[2] === Symbol.for("react.memo_cache_sentinel")) {
        t1 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "rounded-2xl bg-card border border-border overflow-hidden animate-pulse",
            children: [
                t0,
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "p-4 space-y-3",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "h-4 bg-muted rounded w-1/3"
                        }, void 0, false, {
                            fileName: "[project]/client/src/app/page.tsx",
                            lineNumber: 730,
                            columnNumber: 133
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "h-5 bg-muted rounded w-3/4"
                        }, void 0, false, {
                            fileName: "[project]/client/src/app/page.tsx",
                            lineNumber: 730,
                            columnNumber: 179
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "h-4 bg-muted rounded w-full"
                        }, void 0, false, {
                            fileName: "[project]/client/src/app/page.tsx",
                            lineNumber: 730,
                            columnNumber: 225
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "h-4 bg-muted rounded w-1/2"
                        }, void 0, false, {
                            fileName: "[project]/client/src/app/page.tsx",
                            lineNumber: 730,
                            columnNumber: 272
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/client/src/app/page.tsx",
                    lineNumber: 730,
                    columnNumber: 102
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/client/src/app/page.tsx",
            lineNumber: 730,
            columnNumber: 10
        }, this);
        $[2] = t1;
    } else {
        t1 = $[2];
    }
    return t1;
}
_c2 = SkeletonCard;
var _c, _c1, _c2;
__turbopack_context__.k.register(_c, "HomePage");
__turbopack_context__.k.register(_c1, "EventCard");
__turbopack_context__.k.register(_c2, "SkeletonCard");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
]);

//# sourceMappingURL=client_src_app_page_tsx_0899r3l._.js.map