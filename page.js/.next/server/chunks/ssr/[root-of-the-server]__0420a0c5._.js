module.exports = {

"[project]/.next-internal/server/app/doctors/page/actions.js [app-rsc] (server actions loader, ecmascript)": ((__turbopack_context__) => {

var { m: module, e: exports } = __turbopack_context__;
{
}}),
"[project]/app/favicon.ico.mjs { IMAGE => \"[project]/app/favicon.ico (static in ecmascript)\" } [app-rsc] (structured image object, ecmascript, Next.js Server Component)": ((__turbopack_context__) => {

__turbopack_context__.n(__turbopack_context__.i("[project]/app/favicon.ico.mjs { IMAGE => \"[project]/app/favicon.ico (static in ecmascript)\" } [app-rsc] (structured image object, ecmascript)"));
}),
"[project]/app/layout.tsx [app-rsc] (ecmascript, Next.js Server Component)": ((__turbopack_context__) => {

__turbopack_context__.n(__turbopack_context__.i("[project]/app/layout.tsx [app-rsc] (ecmascript)"));
}),
"[project]/app/doctors/page.tsx [app-rsc] (ecmascript)": ((__turbopack_context__) => {
"use strict";

// app/doctors/page.tsx
__turbopack_context__.s({
    "default": ()=>DoctorsPage
});
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/rsc/react-jsx-dev-runtime.js [app-rsc] (ecmascript)");
;
const styles = {
    page: {
        maxWidth: "1200px",
        margin: "0 auto",
        padding: "28px 16px",
        fontFamily: "'Comic Sans MS', 'Comic Sans', cursive, sans-serif"
    },
    heading: {
        textAlign: "center",
        fontSize: "2.2rem",
        fontWeight: 800,
        color: "#d63384",
        marginBottom: "10px"
    },
    sub: {
        textAlign: "center",
        color: "#6b7280",
        marginBottom: "26px",
        fontSize: "0.98rem"
    },
    card: {
        background: "#ffffff",
        borderRadius: "16px",
        padding: "18px",
        textAlign: "center",
        boxShadow: "0 8px 22px rgba(0,0,0,0.08)"
    },
    avatarWrap: {
        width: "150px",
        height: "150px",
        margin: "0 auto",
        borderRadius: "50%",
        overflow: "hidden",
        border: "4px solid #ff69b4",
        background: "#ffe4ef"
    },
    avatar: {
        width: "100%",
        height: "100%",
        objectFit: "cover",
        display: "block"
    },
    name: {
        marginTop: "12px",
        fontSize: "1.2rem",
        fontWeight: 800,
        color: "#111827"
    },
    specialty: {
        marginTop: "6px",
        color: "#d63384",
        fontWeight: 700,
        fontSize: "0.98rem"
    },
    degrees: {
        marginTop: "4px",
        color: "#374151",
        fontSize: "0.92rem"
    },
    note: {
        marginTop: "10px",
        color: "#4b5563",
        fontSize: "0.95rem",
        lineHeight: 1.6
    }
};
// Put doctors in the exact order you want shown:
// 1) Uma Maheswar Rao  2) Venkata Lakshmi  3) Teja Vadlamani  4) Nagasree  5) Sree Vidya
const doctors = [
    {
        name: "Dr. B. N. Uma Maheswar Rao",
        specialtyLine: "General & Laparoscopic Surgeon",
        degrees: "MS (General Surgery) — Retired Professor, Gandhi Hospital",
        image: "/doctors/uma-maheswar-rao.jpg",
        note: "Experienced surgeon focused on safe, evidence-based care and faster recovery with compassionate follow-up."
    },
    {
        name: "Dr. K. Venkata Lakshmi",
        specialtyLine: "Gynaecologist • Infertility • Laparoscopic Specialist",
        degrees: "MD, DGO, DCH",
        image: "/doctors/venkata-lakshmi.jpg",
        note: "Comprehensive women’s health including pregnancy care, infertility management, and advanced laparoscopic procedures."
    },
    {
        name: "Dr. Teja Vadlamani",
        specialtyLine: "Brain & Spine Surgeon — OP Consultations Only",
        degrees: "MBBS, DNB (Neurosurgery), DMOS (Delhi), HIPM (Germany), FNES (Jabalpur)",
        image: "/doctors/teja-vadlamani.jpg",
        note: "Advanced training in spine endoscopy. Surgeries, if required, are performed at a partner hospital under his supervision."
    },
    {
        name: "Dr. B. M. G. S. Nagasree",
        specialtyLine: "Gynaecologist & Infertility Specialist",
        degrees: "MS, OBH",
        image: "/doctors/nagasree.jpg",
        note: "Dedicated to women’s reproductive health with expertise in infertility evaluation, management, and high-risk obstetrics."
    },
    {
        name: "Dr. B. Sree Vidya",
        specialtyLine: "Gynaecologist • Maternal & Fetal Medicine",
        degrees: "MS, OBH, FMB",
        image: "/doctors/sree-vidya.jpg",
        note: "Specializes in maternal and fetal medicine, delivering advanced prenatal care for the best outcomes for mother and baby."
    }
];
// Helper component for a single doctor card
function DoctorCard({ d }) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        style: styles.card,
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                style: styles.avatarWrap,
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("img", {
                    src: d.image,
                    alt: d.name,
                    style: styles.avatar
                }, void 0, false, {
                    fileName: "[project]/app/doctors/page.tsx",
                    lineNumber: 129,
                    columnNumber: 9
                }, this)
            }, void 0, false, {
                fileName: "[project]/app/doctors/page.tsx",
                lineNumber: 128,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                style: styles.name,
                children: d.name
            }, void 0, false, {
                fileName: "[project]/app/doctors/page.tsx",
                lineNumber: 131,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                style: styles.specialty,
                children: d.specialtyLine
            }, void 0, false, {
                fileName: "[project]/app/doctors/page.tsx",
                lineNumber: 132,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                style: styles.degrees,
                children: d.degrees
            }, void 0, false, {
                fileName: "[project]/app/doctors/page.tsx",
                lineNumber: 133,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                style: styles.note,
                children: d.note
            }, void 0, false, {
                fileName: "[project]/app/doctors/page.tsx",
                lineNumber: 134,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/app/doctors/page.tsx",
        lineNumber: 127,
        columnNumber: 5
    }, this);
}
function DoctorsPage() {
    // EXACT layout: top row (3), bottom row (2)
    const topRow = doctors.slice(0, 3); // Uma, Venkata, Teja
    const bottomRow = doctors.slice(3, 5); // Nagasree, Sree Vidya
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        style: styles.page,
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("h1", {
                style: styles.heading,
                children: "Our Doctors"
            }, void 0, false, {
                fileName: "[project]/app/doctors/page.tsx",
                lineNumber: 146,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                style: styles.sub,
                children: "Meet our experienced and compassionate team of specialists."
            }, void 0, false, {
                fileName: "[project]/app/doctors/page.tsx",
                lineNumber: 147,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "row-3",
                children: topRow.map((d)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(DoctorCard, {
                        d: d
                    }, d.name, false, {
                        fileName: "[project]/app/doctors/page.tsx",
                        lineNumber: 152,
                        columnNumber: 11
                    }, this))
            }, void 0, false, {
                fileName: "[project]/app/doctors/page.tsx",
                lineNumber: 150,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "row-2",
                children: bottomRow.map((d)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(DoctorCard, {
                        d: d
                    }, d.name, false, {
                        fileName: "[project]/app/doctors/page.tsx",
                        lineNumber: 159,
                        columnNumber: 11
                    }, this))
            }, void 0, false, {
                fileName: "[project]/app/doctors/page.tsx",
                lineNumber: 157,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("style", {
                children: `
        .row-3 {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 22px;
          align-items: stretch;
        }
        .row-2 {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 22px;
          margin-top: 22px;
          align-items: stretch;
        }
        /* Responsiveness while preserving the intended grouping */
        @media (max-width: 1000px) {
          .row-3 { grid-template-columns: repeat(2, 1fr); }
          .row-2 { grid-template-columns: 1fr; }
        }
        @media (max-width: 640px) {
          .row-3 { grid-template-columns: 1fr; }
        }
      `
            }, void 0, false, {
                fileName: "[project]/app/doctors/page.tsx",
                lineNumber: 164,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/app/doctors/page.tsx",
        lineNumber: 145,
        columnNumber: 5
    }, this);
}
}),
"[project]/app/doctors/page.tsx [app-rsc] (ecmascript, Next.js Server Component)": ((__turbopack_context__) => {

__turbopack_context__.n(__turbopack_context__.i("[project]/app/doctors/page.tsx [app-rsc] (ecmascript)"));
}),
"[externals]/next/dist/shared/lib/no-fallback-error.external.js [external] (next/dist/shared/lib/no-fallback-error.external.js, cjs)": ((__turbopack_context__) => {

var { m: module, e: exports } = __turbopack_context__;
{
const mod = __turbopack_context__.x("next/dist/shared/lib/no-fallback-error.external.js", () => require("next/dist/shared/lib/no-fallback-error.external.js"));

module.exports = mod;
}}),

};

//# sourceMappingURL=%5Broot-of-the-server%5D__0420a0c5._.js.map