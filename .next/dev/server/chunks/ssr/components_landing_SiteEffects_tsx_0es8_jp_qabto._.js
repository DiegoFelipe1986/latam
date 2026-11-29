module.exports = [
"[project]/components/landing/SiteEffects.tsx [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "SiteEffects",
    ()=>SiteEffects
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react.js [app-ssr] (ecmascript)");
"use client";
;
function SiteEffects() {
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useEffect"])(()=>{
        const header = document.querySelector(".site-header");
        const navLinks = document.querySelectorAll('.nav .nav-link[href^="#"]');
        const sectionIds = [
            "inicio",
            "innovacion",
            "soluciones",
            "resultados"
        ];
        function headerOffset() {
            return (header ? header.offsetHeight : 80) + 16;
        }
        function getDocTop(el) {
            return window.scrollY + el.getBoundingClientRect().top;
        }
        function scrollTargetY(el) {
            return Math.max(0, getDocTop(el) - headerOffset());
        }
        function updateHeaderOffsetVar() {
            document.documentElement.style.setProperty("--header-offset", `${headerOffset()}px`);
        }
        function updateNavActive() {
            const marker = window.scrollY + headerOffset();
            let currentId = sectionIds[0];
            sectionIds.forEach((id)=>{
                const el = document.getElementById(id);
                if (el && marker >= getDocTop(el)) currentId = id;
            });
            navLinks.forEach((link)=>{
                const id = link.getAttribute("href")?.slice(1);
                const active = id === currentId;
                link.classList.toggle("is-active", active);
                if (active) link.setAttribute("aria-current", "page");
                else link.removeAttribute("aria-current");
            });
            header?.classList.toggle("is-scrolled", window.scrollY > 8);
        }
        function smoothScrollTo(el) {
            window.scrollTo({
                top: scrollTargetY(el),
                behavior: "smooth"
            });
        }
        function onAnchorClick(event) {
            const link = event.target?.closest('a[href^="#"]');
            if (!link || link.getAttribute("href") === "#") return;
            const id = link.getAttribute("href")?.slice(1);
            if (!id) return;
            const target = document.getElementById(id);
            if (!target) return;
            event.preventDefault();
            smoothScrollTo(target);
            if (link.classList.contains("nav-link")) {
                navLinks.forEach((l)=>{
                    const active = l === link;
                    l.classList.toggle("is-active", active);
                    if (active) l.setAttribute("aria-current", "page");
                    else l.removeAttribute("aria-current");
                });
            }
            requestAnimationFrame(updateNavActive);
        }
        let navFrame = false;
        function onScrollNav() {
            if (!navFrame) {
                navFrame = true;
                requestAnimationFrame(()=>{
                    updateNavActive();
                    navFrame = false;
                });
            }
        }
        const hero = document.querySelector(".hero");
        const heroBg = document.querySelector("[data-parallax-bg]");
        const heroCopy = document.querySelector("[data-parallax-copy]");
        const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        const narrowMq = window.matchMedia("(max-width: 800px)");
        function heroTick() {
            if (!heroBg) return;
            if (reduceMotion || narrowMq.matches) {
                heroBg.style.transform = "";
                if (heroCopy) heroCopy.style.transform = "";
                return;
            }
            const y = window.scrollY;
            const limit = hero?.offsetHeight ?? 0;
            if (y > limit * 1.2) return;
            heroBg.style.transform = `translate3d(0, ${y * 0.38}px, 0) scale(1.06)`;
            if (heroCopy) {
                heroCopy.style.transform = `translate3d(0, ${y * -0.06}px, 0)`;
            }
        }
        const contactSection = document.querySelector(".contact");
        const contactBg = document.querySelector("[data-contact-parallax-bg]");
        const contactCopy = document.querySelector("[data-contact-parallax-copy]");
        function contactTick() {
            if (!contactBg || !contactSection) return;
            if (reduceMotion || narrowMq.matches) {
                contactBg.style.transform = "";
                if (contactCopy) contactCopy.style.transform = "";
                return;
            }
            const rect = contactSection.getBoundingClientRect();
            const vh = window.innerHeight;
            if (rect.bottom < 0 || rect.top > vh * 1.15) return;
            const rel = window.scrollY - contactSection.offsetTop + vh * 0.22;
            contactBg.style.transform = `translate3d(0, ${rel * 0.26}px, 0) scale(1.07)`;
            if (contactCopy) {
                contactCopy.style.transform = `translate3d(0, ${rel * -0.05}px, 0)`;
            }
        }
        let parallaxFrame = false;
        function onScrollParallax() {
            if (!parallaxFrame) {
                parallaxFrame = true;
                requestAnimationFrame(()=>{
                    heroTick();
                    contactTick();
                    parallaxFrame = false;
                });
            }
        }
        function onResize() {
            updateHeaderOffsetVar();
            updateNavActive();
            heroTick();
            contactTick();
        }
        document.addEventListener("click", onAnchorClick);
        window.addEventListener("scroll", onScrollNav, {
            passive: true
        });
        window.addEventListener("scroll", onScrollParallax, {
            passive: true
        });
        window.addEventListener("resize", onResize);
        updateHeaderOffsetVar();
        updateNavActive();
        heroTick();
        contactTick();
        return ()=>{
            document.removeEventListener("click", onAnchorClick);
            window.removeEventListener("scroll", onScrollNav);
            window.removeEventListener("scroll", onScrollParallax);
            window.removeEventListener("resize", onResize);
        };
    }, []);
    return null;
}
}),
];

//# sourceMappingURL=components_landing_SiteEffects_tsx_0es8_jp_qabto._.js.map