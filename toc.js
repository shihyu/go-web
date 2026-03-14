// Populate the sidebar
//
// This is a script, and not included directly in the page, to control the total size of the book.
// The TOC contains an entry for each page, so if each page includes a copy of the TOC,
// the total size of the page becomes O(n**2).
class MDBookSidebarScrollbox extends HTMLElement {
    constructor() {
        super();
    }
    connectedCallback() {
        this.innerHTML = '<ol class="chapter"><li class="chapter-item expanded "><a href="introduction.html"><strong aria-hidden="true">1.</strong> 導讀</a></li><li class="chapter-item expanded "><a href="part-1.html"><strong aria-hidden="true">2.</strong> Part I. 基礎與環境</a></li><li><ol class="section"><li class="chapter-item expanded "><a href="day-01.html"><strong aria-hidden="true">2.1.</strong> Day1 | 萬事起頭難</a></li><li class="chapter-item expanded "><a href="day-02.html"><strong aria-hidden="true">2.2.</strong> Day2 | Golang 介紹與環境設定</a></li><li class="chapter-item expanded "><a href="day-03.html"><strong aria-hidden="true">2.3.</strong> Day3 | Web 基礎原理介紹</a></li><li class="chapter-item expanded "><a href="day-04.html"><strong aria-hidden="true">2.4.</strong> Day4 | 無痛使用 Golang 打造屬於自己的網頁</a></li><li class="chapter-item expanded "><a href="day-05.html"><strong aria-hidden="true">2.5.</strong> Day5 | Gin - 好用的 web framework</a></li></ol></li><li class="chapter-item expanded "><a href="part-2.html"><strong aria-hidden="true">3.</strong> Part II. Web、資料庫與設定</a></li><li><ol class="section"><li class="chapter-item expanded "><a href="day-06.html"><strong aria-hidden="true">3.1.</strong> Day6 | 透過 golang 實作一個簡單的登入功能</a></li><li class="chapter-item expanded "><a href="day-07.html"><strong aria-hidden="true">3.2.</strong> Day7 | 使用 GoLang 與資料庫進行互動</a></li><li class="chapter-item expanded "><a href="day-08.html"><strong aria-hidden="true">3.3.</strong> Day8 | 使用 ORM 與資料庫進行互動</a></li><li class="chapter-item expanded "><a href="day-09.html"><strong aria-hidden="true">3.4.</strong> Day9 | 輕鬆管理程式的設定檔</a></li><li class="chapter-item expanded "><a href="day-10.html"><strong aria-hidden="true">3.5.</strong> Day10 | 讓我們的 Go 更國際化 - i18n 的應用</a></li></ol></li><li class="chapter-item expanded "><a href="part-3.html"><strong aria-hidden="true">4.</strong> Part III. API、架構與後端基礎</a></li><li><ol class="section"><li class="chapter-item expanded "><a href="day-11.html"><strong aria-hidden="true">4.1.</strong> Day11 | 淺談 REST</a></li><li class="chapter-item expanded "><a href="day-12.html"><strong aria-hidden="true">4.2.</strong> Day12 | 當需求遇到 Clean Architecture</a></li><li class="chapter-item expanded "><a href="day-13.html"><strong aria-hidden="true">4.3.</strong> Day13 | log 輸出的重要性</a></li><li class="chapter-item expanded "><a href="day-14.html"><strong aria-hidden="true">4.4.</strong> Day14 | 透過 golang 實作一個簡單的使用者管理 API（一）</a></li><li class="chapter-item expanded "><a href="day-15.html"><strong aria-hidden="true">4.5.</strong> Day15 | 透過 golang 實作一個簡單的使用者管理 API（二）</a></li><li class="chapter-item expanded "><a href="day-16.html"><strong aria-hidden="true">4.6.</strong> Day 16 | MongoDB - 好用的 NoSQL 資料庫</a></li><li class="chapter-item expanded "><a href="day-17.html"><strong aria-hidden="true">4.7.</strong> Day 17 | 使用 golang 與 MongoDB 互動</a></li></ol></li><li class="chapter-item expanded "><a href="part-4.html"><strong aria-hidden="true">5.</strong> Part IV. 即時通訊與聊天室實作</a></li><li><ol class="section"><li class="chapter-item expanded "><a href="day-18.html"><strong aria-hidden="true">5.1.</strong> Day18 | WebSocket - 神奇的雙向溝通協定</a></li><li class="chapter-item expanded "><a href="day-19.html"><strong aria-hidden="true">5.2.</strong> Day19 | 製作一個公開匿名聊天室 - 前端篇</a></li><li class="chapter-item expanded "><a href="day-20.html"><strong aria-hidden="true">5.3.</strong> Day20 | 製作一個公開匿名聊天室 - 後端篇</a></li><li class="chapter-item expanded "><a href="day-21.html"><strong aria-hidden="true">5.4.</strong> Day21 | 淺談 redis</a></li><li class="chapter-item expanded "><a href="day-22.html"><strong aria-hidden="true">5.5.</strong> Day22 | 結合 Redis 實作隨機一對一匿名聊天室</a></li></ol></li><li class="chapter-item expanded "><a href="part-5.html"><strong aria-hidden="true">6.</strong> Part V. 測試、容器與 CI/CD</a></li><li><ol class="section"><li class="chapter-item expanded "><a href="day-23.html"><strong aria-hidden="true">6.1.</strong> Day 23 | 自己測一下程式好嗎？淺入單元測試（一）</a></li><li class="chapter-item expanded "><a href="day-24.html"><strong aria-hidden="true">6.2.</strong> Day 24 | 自己測一下程式好嗎？淺入單元測試（二）</a></li><li class="chapter-item expanded "><a href="day-25.html"><strong aria-hidden="true">6.3.</strong> Day 25 | 使用 Docker 封裝與運行 Go 程式（一）</a></li><li class="chapter-item expanded "><a href="day-26.html"><strong aria-hidden="true">6.4.</strong> Day26 | 使用 Docker 封裝與運行 Go 程式（二）</a></li><li class="chapter-item expanded "><a href="day-27.html"><strong aria-hidden="true">6.5.</strong> Day 27 | CI/CD 的導入 - 概念篇</a></li><li class="chapter-item expanded "><a href="day-28.html"><strong aria-hidden="true">6.6.</strong> Day28 | CI/CD 的導入 - 環境篇</a></li><li class="chapter-item expanded "><a href="day-29.html"><strong aria-hidden="true">6.7.</strong> Day29 | CI/CD 的導入 - 設定篇</a></li><li class="chapter-item expanded "><a href="day-30.html"><strong aria-hidden="true">6.8.</strong> Day30 | CI/CD 的導入 - 應用篇</a></li></ol></li></ol>';
        // Set the current, active page, and reveal it if it's hidden
        let current_page = document.location.href.toString().split("#")[0].split("?")[0];
        if (current_page.endsWith("/")) {
            current_page += "index.html";
        }
        var links = Array.prototype.slice.call(this.querySelectorAll("a"));
        var l = links.length;
        for (var i = 0; i < l; ++i) {
            var link = links[i];
            var href = link.getAttribute("href");
            if (href && !href.startsWith("#") && !/^(?:[a-z+]+:)?\/\//.test(href)) {
                link.href = path_to_root + href;
            }
            // The "index" page is supposed to alias the first chapter in the book.
            if (link.href === current_page || (i === 0 && path_to_root === "" && current_page.endsWith("/index.html"))) {
                link.classList.add("active");
                var parent = link.parentElement;
                if (parent && parent.classList.contains("chapter-item")) {
                    parent.classList.add("expanded");
                }
                while (parent) {
                    if (parent.tagName === "LI" && parent.previousElementSibling) {
                        if (parent.previousElementSibling.classList.contains("chapter-item")) {
                            parent.previousElementSibling.classList.add("expanded");
                        }
                    }
                    parent = parent.parentElement;
                }
            }
        }
        // Track and set sidebar scroll position
        this.addEventListener('click', function(e) {
            if (e.target.tagName === 'A') {
                sessionStorage.setItem('sidebar-scroll', this.scrollTop);
            }
        }, { passive: true });
        var sidebarScrollTop = sessionStorage.getItem('sidebar-scroll');
        sessionStorage.removeItem('sidebar-scroll');
        if (sidebarScrollTop) {
            // preserve sidebar scroll position when navigating via links within sidebar
            this.scrollTop = sidebarScrollTop;
        } else {
            // scroll sidebar to current active section when navigating via "next/previous chapter" buttons
            var activeSection = document.querySelector('#sidebar .active');
            if (activeSection) {
                activeSection.scrollIntoView({ block: 'center' });
            }
        }
        // Toggle buttons
        var sidebarAnchorToggles = document.querySelectorAll('#sidebar a.toggle');
        function toggleSection(ev) {
            ev.currentTarget.parentElement.classList.toggle('expanded');
        }
        Array.from(sidebarAnchorToggles).forEach(function (el) {
            el.addEventListener('click', toggleSection);
        });
    }
}
window.customElements.define("mdbook-sidebar-scrollbox", MDBookSidebarScrollbox);
