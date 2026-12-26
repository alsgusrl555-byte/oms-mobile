// ==UserScript==
// @name         OMS 모바일 주문
// @namespace    oms-mobile
// @version      1.8.1
// @description  OMS 주문 사이트를 휴대폰에서 보기 편한 화면으로 바꿉니다. 주문 처리는 원래 사이트 기능을 그대로 사용합니다.
// @match        https://oms.starvision.co.kr/store*
// @run-at       document-end
// @grant        none
// @updateURL    https://raw.githubusercontent.com/alsgusrl555-byte/oms-mobile/main/oms-mobile.user.js
// @downloadURL  https://raw.githubusercontent.com/alsgusrl555-byte/oms-mobile/main/oms-mobile.user.js
// @noframes
// ==/UserScript==

(function () {
'use strict';
if (/^\/store\/login/.test(location.pathname)) return; // 로그인 화면은 원래도 휴대폰에 맞는다.
if (window.__omsMobile || Math.min(window.innerWidth, screen.width) > 820) return;
window.__omsMobile = true;
const $ = (s, r) => (r || document).querySelector(s);
const $$ = (s, r) => Array.from((r || document).querySelectorAll(s));
const el = (tag, cls, text) => {
const n = document.createElement(tag);
if (cls) n.className = cls;
if (text != null) n.textContent = text;
return n;
};
const num = (s) => parseInt(String(s || '').replace(/[^\d-]/g, ''), 10) || 0;
const root = document.documentElement;
root.classList.add('omsm');
const CSS = `
.omsm,.omsm body{min-width:0 !important;width:100% !important;background:#f4f5f7 !important;-webkit-text-size-adjust:100%}
.omsm{overflow-x:hidden}
.omsm body{overflow:visible !important;padding:52px 0 24px !important;margin:0 !important;box-sizing:border-box}
.omsm body.omsm-order{padding-bottom:96px !important}
.omsm *,.omsm *::before,.omsm *::after{box-sizing:border-box}
.omsm button,.omsm a,.omsm select,.omsm input{touch-action:manipulation}
.omsm input:not([type=checkbox]):not([type=radio]),.omsm select,.omsm textarea{font-size:16px !important;max-width:100%}
.omsm img{max-width:100%}
.omsm header.top_nav,.omsm .breadcrumbs,.omsm .scroll_container{display:none !important}
.omsm-head{position:fixed;top:0;left:0;right:0;height:52px;z-index:900;display:flex;align-items:center;background:#fff;border-bottom:1px solid #e3e5e8}
.omsm-head button,.omsm-head a{width:52px;height:52px;border:0;background:none;font-size:22px;color:#222;display:flex;align-items:center;justify-content:center;text-decoration:none}
.omsm-head b{flex:1;text-align:center;font-size:16px;color:#111;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.omsm-dim{position:fixed;inset:0;z-index:950;background:rgba(0,0,0,.45);display:none}
.omsm-menu{position:fixed;top:0;bottom:0;left:0;width:82%;max-width:320px;z-index:951;background:#fff;overflow-y:auto;padding:16px 16px 40px;transform:translateX(-105%);visibility:hidden;transition:transform .18s,visibility .18s}
.omsm-menuopen .omsm-dim{display:block}
.omsm-menuopen .omsm-menu{transform:none;visibility:visible}
.omsm-menu .who{font-weight:700;font-size:16px;padding:6px 0 12px}
.omsm-menu h5{margin:14px 0 4px;font-size:13px;color:#7a808a;font-weight:600}
.omsm-menu a,.omsm-menu button{display:block;width:100%;text-align:left;padding:12px 10px;font-size:16px;color:#111;background:#f6f7f9;border:0;border-radius:8px;margin-bottom:6px;text-decoration:none}
.omsm-menu .out{margin-top:20px;color:#c0392b}
.omsm .container,.omsm .main_container,.omsm .toolbar,.omsm .item_group,.omsm .board_top,.omsm .board_container,.omsm .list_group,.omsm .box_group,.omsm .widget,.omsm .board_s,.omsm .footer_link,.omsm .join_box,.omsm .join_con,.omsm .dt_toolbar,.omsm .inner_title,.omsm .col_txt_main,.omsm .form-co,.omsm .pagination,.omsm .item_align{width:auto !important;min-width:0 !important;max-width:100% !important;float:none !important;margin-left:0 !important;margin-right:0 !important}
.omsm body > .container{padding:10px 8px 0 !important}
.omsm body > .container .container{padding:0 !important}
.omsm .item_group{height:auto !important;overflow:visible !important}
.omsm footer{width:auto !important;min-width:0 !important;height:auto !important;padding:16px 12px !important;overflow:hidden}
.omsm footer *{max-width:100% !important;min-width:0 !important}
.omsm body.omsm-order footer{display:none !important}
.omsm .box_group .box{display:flex !important;align-items:center;justify-content:space-between;float:none !important;width:100% !important;height:auto !important;margin:0 0 10px !important;padding:0 16px !important;min-height:68px;background:#fff;border:1px solid #dfe2e6;border-radius:12px}
.omsm .box_group .box > div{width:auto !important;height:auto !important;min-height:0 !important;border:0 !important;background:none !important;padding:0 !important;margin:0 !important;float:none !important;line-height:1.3 !important}
.omsm .box_group .box_thumbnail span{font-size:17px !important;font-weight:700;position:static !important;display:block !important;height:auto !important;margin:0 !important;padding:0 !important;line-height:1.3 !important}
.omsm .box_group .box_title{display:flex !important;gap:6px}
.omsm .box_group .box_title h4{float:none !important;width:auto !important;margin:0 !important;padding:0 !important;font-size:14px !important;color:#0f7fb8 !important}
.omsm .order_div_title{width:auto !important;height:auto !important;border-radius:10px;padding:10px 12px !important;line-height:1.6;word-break:keep-all}
.omsm .board_top form,.omsm .board_s{height:auto !important}
.omsm .board_top .sch_group{float:none !important;display:flex !important;flex-wrap:wrap;align-items:center;gap:6px;width:100% !important;margin:0 0 6px !important;padding:0 !important}
.omsm .board_top .sch_group .form-control{flex:1 1 110px;width:auto !important;min-width:0;height:44px !important;margin:0 !important;border-radius:8px}
.omsm .board_top select{float:none !important;width:100% !important;height:44px !important;margin:0 0 6px !important;border-radius:8px}
.omsm .board_top .btn_control{height:44px !important;min-width:64px;margin:0 !important;border-radius:8px}
.omsm .xls_btn{float:none !important;height:40px !important;margin:0 0 6px !important}
.omsm .card-list{padding:0 !important;margin:0 !important;width:auto !important}
.omsm .card-list > li{float:none !important;width:100% !important;height:auto !important;margin:0 0 10px !important}
.omsm .card-list .card-box{width:100% !important;height:auto !important;min-height:0 !important;border-radius:12px;overflow:hidden}
.omsm .card-list .card-type{width:auto !important;display:block;float:none !important}
.omsm .omsm-scroll{display:block;width:100% !important;overflow-x:auto;-webkit-overflow-scrolling:touch}
.omsm .board_container{max-height:none !important;overflow:visible !important}
.omsm table.omsm-cards,.omsm table.omsm-cards > tbody,.omsm table.omsm-cards > tfoot{display:block !important;width:100% !important;border:0 !important}
.omsm table.omsm-cards > thead,.omsm table.omsm-cards > colgroup{display:none !important}
.omsm table.omsm-cards > * > tr{display:grid !important;grid-template-columns:minmax(0,1fr) minmax(0,1fr);column-gap:16px;height:auto !important;background:#fff;border:1px solid #dfe2e6;border-radius:12px;padding:8px 12px;margin:0 0 10px}
.omsm table.omsm-cards > * > tr > *{display:flex !important;justify-content:space-between;align-items:center;gap:14px;width:auto !important;height:auto !important;min-height:30px;padding:3px 0 !important;border:0 !important;background:none !important;text-align:right !important;font-size:14px !important;line-height:1.4 !important;white-space:normal !important;word-break:break-word;position:static !important}
.omsm table.omsm-cards td[data-l]::before{content:attr(data-l);flex:none;color:#7a808a;font-size:13px}
.omsm table.omsm-cards td[data-l="품목명"],.omsm table.omsm-cards td[data-l="상품명"]{grid-column:1 / -1;order:-1;font-size:16px !important;font-weight:700}
.omsm table.omsm-cards td[data-l="주문번호"],.omsm table.omsm-cards td[data-l="비고"],.omsm table.omsm-cards td[data-l^="고객명"],.omsm table.omsm-cards td[colspan]{grid-column:1 / -1}
.omsm table.omsm-cards td.omsm-empty{display:none !important}
.omsm .toolbar_table,.omsm .toolbar_table tbody{display:block !important;width:100% !important;border:0 !important}
.omsm .toolbar_table colgroup{display:none}
.omsm .toolbar_table tbody{display:grid !important;grid-template-columns:auto minmax(0,1fr) auto minmax(0,1fr);gap:6px;align-items:center}
.omsm .toolbar_table tr{display:contents !important}
.omsm .toolbar_table th,.omsm .toolbar_table td{display:block !important;width:auto !important;height:auto !important;padding:0 !important;border:0 !important;background:none !important;font-size:13px !important;white-space:nowrap}
.omsm .toolbar_table tr:first-child th:first-child{display:none !important}
.omsm .toolbar_table tr:first-child td:nth-child(2){grid-column:1 / -1}
.omsm .toolbar_table .tool_control,.omsm .toolbar_table .tool_select{width:100% !important;height:44px !important;border:1px solid #cfd4da !important;border-radius:10px;background-color:#fff;padding:0 10px !important}
.omsm .toolbar_table tr:not(:first-child),.omsm .toolbar_table tr:first-child > :nth-child(n+3){display:none !important}
.omsm .toolbar_group .sch_group,.omsm #formSrch{display:flex !important;gap:6px;width:100% !important;float:none !important;margin:0 !important;padding:0 !important}
.omsm #formSrch{margin:8px 0 !important}
.omsm #formSrch button{flex:1;text-align:center !important;order:2;float:none !important;min-width:0 !important;width:auto !important;height:44px !important;line-height:1 !important;margin:0 !important;padding:0 6px !important;border-radius:10px;font-size:14px !important}
.omsm #formSrch button i{position:static !important;float:none !important;margin-right:5px}
.omsm #formSrch #btnSrch{order:3;flex:1.4}
.omsm #formSrch #btnCancelOrder{order:1}
.omsm #formSrch #btnCheckCart,.omsm #formSrch .btnOrder{display:none !important}
.omsm #formSrch .omsm-inqty{flex:1.3;order:2;min-width:0;height:44px !important;margin:0 !important;padding:0 8px !important;border:1px solid #cfd4da;border-radius:10px;background:#fff;color:#222}
.omsm #formSrch .omsm-inqty.on{border:2px solid #0f7fb8;color:#0f7fb8;font-weight:700}
.omsm-chips{display:flex;gap:6px;overflow-x:auto;padding:2px 0 8px;-webkit-overflow-scrolling:touch;scrollbar-width:none}
.omsm-chips::-webkit-scrollbar{display:none}
.omsm-chips button{flex:none;height:38px;padding:0 14px;border:1px solid #cfd4da;border-radius:19px;background:#fff;color:#222;font-size:14px}
.omsm-chips button.on{background:#111;border-color:#111;color:#fff}
.omsm-chips button.sub{color:#0f7fb8;border-style:dashed}
.omsm-chips.edit button.fav{border-color:#c0392b;color:#c0392b}
.omsm-tabs{position:sticky;top:52px;z-index:40;background:#f4f5f7;padding-top:8px}
.omsm .stv_group_title{display:grid !important;grid-template-columns:repeat(12,minmax(0,1fr));gap:5px;align-items:stretch;width:100% !important;height:auto !important;min-height:0 !important;margin:0 0 10px !important;padding:8px !important;background:#fff !important;border:1px solid #dfe2e6 !important;border-radius:12px;outline:0 !important;float:none !important;scroll-margin-top:112px}
.omsm .stv_group_title > img{grid-column:span 2;width:100% !important;height:auto !important;max-height:52px;object-fit:contain;margin:0 !important;float:none !important}
.omsm .stv_group_title > .title{grid-column:span 7;align-items:flex-start !important;box-shadow:none !important;width:auto !important;height:auto !important;float:none !important;padding:0 !important;margin:0 !important;border:0 !important}
.omsm .stv_group_title > .title h4{font-size:16px !important;line-height:1.3 !important;margin:0 !important;white-space:normal !important;width:auto !important}
.omsm .stv_group_title > .title .omsm-price{font-size:13px;color:#7a808a}
.omsm .stv_group_title > h5{grid-column:span 3;position:static !important;width:auto !important;height:40px !important;line-height:40px !important;margin:0 !important;padding:0 !important;text-align:center !important;font-size:13px !important;background:#eef1f4 !important;color:#222 !important;border:0 !important;border-radius:8px;float:none !important}
.omsm .stv_group_title > h5.dp_none{display:none !important}
.omsm .stv_group_title > .clear_fix,.omsm .stv_group_title > hr{display:none !important}
.omsm .stv_group_title > .unit_gp{grid-column:1 / -1;order:1;justify-content:flex-start !important;display:flex !important;flex-wrap:wrap;gap:4px 12px;width:auto !important;height:auto !important;float:none !important;padding:0 !important;margin:0 !important;border:0 !important}
.omsm .stv_group_title > .unit_gp .unit{display:flex !important;flex-direction:row !important;gap:4px;align-items:center;width:auto !important;height:auto !important;float:none !important;padding:0 !important;margin:0 !important;border:0 !important}
.omsm .stv_group_title > .unit_gp .unit *{font-size:12px !important;margin:0 !important;padding:0 !important;width:auto !important;line-height:1.4 !important}
.omsm .stv_group_title > .unit_gp .unit h6{color:#7a808a}
.omsm .stv_group_title > .unit_gp .unit.omsm-hide{display:none !important}
.omsm .stv_group_title.omsm-gon{border:3px solid #0f7fb8 !important;background:#e3f2fb !important;box-shadow:0 3px 12px rgba(15,127,184,.4) !important;overflow:hidden}
.omsm .stv_group_title.omsm-gon::before{content:'';grid-row:1 / 3;grid-column:1 / -1;margin:-8px -8px 0;background:#0f7fb8}
.omsm .stv_group_title.omsm-gon > img{grid-row:1;grid-column:1 / 3;border-radius:6px;background:#fff}
.omsm .stv_group_title.omsm-gon > .title{grid-row:1;grid-column:3 / 10;background:none !important}
.omsm .stv_group_title.omsm-gon > h5{grid-row:1;grid-column:10 / 13;background:#fff !important;color:#0a5f8b !important}
.omsm .stv_group_title.omsm-gon > .unit_gp{grid-row:2;align-items:center;padding-bottom:8px !important;background:none !important}
.omsm .stv_group_title.omsm-gon > .title h4,.omsm .stv_group_title.omsm-gon > .title .omsm-price,.omsm .stv_group_title.omsm-gon > .unit_gp .unit *{color:#fff !important}
.omsm .stv_group_title.omsm-gon > .unit_gp .unit.omsm-cartu{order:-1;padding:4px 12px !important;border-radius:16px;background:#1fa55b !important}
.omsm .stv_group_title.omsm-gon > .unit_gp .unit.omsm-cartu *{font-size:16px !important;font-weight:700 !important}
.omsm .stv_group_title.omsm-gon > .unit_gp .unit.omsm-cartu h6{display:none}
.omsm .stv_group_title.omsm-gon > .unit_gp .unit.omsm-cartu h4::before{content:'✓ '}
.omsm .stv_group_title.omsm-gon > .unit_gp .unit.omsm-cartu h4::after{content:'개 담음'}
.omsm-tabs button.has{background:#e3f2fb;border:2px solid #0f7fb8;color:#0a5f8b;font-weight:700}
.omsm-tabs button.has.on{background:#0f7fb8;color:#fff}
.omsm .sub_item_gp{position:relative;grid-column:span 3;order:2;min-width:0;flex-direction:column !important;flex-wrap:nowrap !important;align-items:stretch !important;justify-content:flex-start !important;width:auto !important;height:auto !important;min-height:0 !important;float:none !important;margin:0 !important;padding:5px 3px !important;border:1px solid #dfe2e6 !important;border-radius:10px;background:#fafbfc !important}
.omsm .sub_item_gp.omsm-has{background:#0f7fb8 !important;border-color:#0a5f8b !important;box-shadow:0 2px 6px rgba(15,127,184,.45)}
.omsm .sub_item_gp.omsm-has .title,.omsm .sub_item_gp.omsm-has .unit_gp{background:none !important}
.omsm .sub_item_gp.omsm-has .unit_gp .unit[data-k] h4{color:#fff !important}
.omsm .sub_item_gp.omsm-has .omsm-qty input{color:#0a5f8b !important;font-size:19px !important}
.omsm .sub_item_gp.omsm-has::after{content:'✓';position:absolute;top:-6px;right:-4px;width:20px;height:20px;border-radius:50%;background:#1fa55b;color:#fff;font-size:13px;font-weight:700;line-height:20px;text-align:center}
.omsm .sub_item_gp.omsm-pop{animation:omsm-pop .35s ease-out}
@keyframes omsm-pop{40%{transform:scale(1.12)}
100%{transform:none}
}
@media (prefers-reduced-motion:reduce){.omsm .sub_item_gp.omsm-pop{animation:none}
}
.omsm .omsm-pre{margin:3px 0 0;padding:2px 0;border-radius:5px;background:#ffe3c2;color:#8a4300;font-size:11px;font-weight:700;line-height:1.3;text-align:center}
.omsm .omsm-pre.ev{background:#eadcf8;color:#5b2a8c}
.omsm .omsm-gpre{display:inline-block;margin-top:3px;padding:2px 7px;border-radius:5px;background:#ffe3c2;color:#8a4300;font-size:12px;font-weight:700}
.omsm-saved{position:fixed;left:8px;right:8px;bottom:calc(80px + env(safe-area-inset-bottom));z-index:1100;padding:13px 14px;border-radius:12px;background:#1fa55b;color:#fff;font-size:16px;font-weight:700;text-align:center;box-shadow:0 4px 14px rgba(0,0,0,.25);pointer-events:none}
.omsm-panel{position:fixed;inset:0;z-index:1200;background:#f4f5f7;overflow-y:auto;padding:60px 10px 30px}
.omsm-panel .top{position:fixed;top:0;left:0;right:0;height:52px;display:flex;align-items:center;background:#fff;border-bottom:1px solid #e3e5e8;padding-left:14px}
.omsm-panel .top b{flex:1;font-size:17px;color:#111}
.omsm-panel .top button{height:52px;padding:0 14px;border:0;background:none;font-size:15px;color:#0f7fb8}
.omsm-panel h4{margin:16px 4px 6px;font-size:15px;color:#111}
.omsm-panel p{margin:6px 4px;font-size:13px;color:#666d76;line-height:1.5}
.omsm-panel .row{display:flex;align-items:center;gap:10px;padding:10px 12px;margin-bottom:6px;background:#fff;border:1px solid #dfe2e6;border-radius:10px}
.omsm-panel .row div{flex:1;min-width:0;font-size:15px;color:#111}
.omsm-panel .row small{display:block;margin-top:2px;font-size:12px;color:#666d76}
.omsm-panel .row b{font-size:17px;white-space:nowrap;color:#111}
.omsm-pd button{font-family:inherit}
.omsm-pd .top button:disabled{color:#9aa1a9}
.omsm-pd .dates,.omsm-pd .find{display:flex;align-items:center;gap:6px;margin-bottom:8px}
.omsm-pd .dates input,.omsm-pd .find input,.omsm-pd .find select{flex:1 1 0;min-width:0;width:100%;height:44px;margin:0;padding:0 8px;border:1px solid #cfd4da;border-radius:10px;background:#fff;color:#111;-webkit-appearance:none;appearance:none}
.omsm-pd .period{position:sticky;top:-8px;z-index:2;margin:0 -10px 8px;padding:8px 10px 0;background:#f4f5f7;border-bottom:1px solid #e3e5e8}
.omsm-pd .find input{flex:1.5 1 0}
.omsm-pd .dates input{font-size:14px !important}
.omsm-pd .dates button{flex:none;height:44px;padding:0 14px;border:0;border-radius:10px;background:#111;color:#fff;font-size:14px}
.omsm-pd .dates button:disabled{background:#b8c0c8}
.omsm-pd p.warn{padding:10px 12px;border-radius:10px;background:#fdecea;color:#a3281a}
.omsm-pd .start{margin:6px 0 10px;padding:12px;border:2px solid #f0a500;border-radius:12px;background:#fff8e8;color:#111;font-size:15px}
.omsm-pd .start .dates{margin:0}
.omsm-pd .start .dates button{padding:0 10px}
.omsm-pd .day{margin-bottom:8px;background:#fff;border:1px solid #dfe2e6;border-radius:12px;overflow:hidden}
.omsm-pd .dh,.omsm-pd .gh,.omsm-pd .ship{display:flex;align-items:center;gap:8px;padding-right:8px}
.omsm-pd .gh{background:#eef1f4;border-top:1px solid #dfe2e6}
.omsm-pd .ship{min-height:50px;padding-left:14px;border-top:1px solid #edeff2;background:#f3f9fd;font-size:14px;color:#0a5f8b}
.omsm-pd .ship span{flex:1;min-width:0}
.omsm-pd .fold{flex:1;min-width:0;min-height:52px;display:flex;align-items:center;gap:8px;padding:6px 4px 6px 12px;border:0;background:none;color:#111;text-align:left;font-size:15px}
.omsm-pd .dh .fold{font-size:16px;font-weight:700}
.omsm-pd .fold .ti{flex:1;min-width:0;word-break:break-word}
.omsm-pd .fold .ct{flex:none;font-size:13px;font-weight:700;color:#8a4300}
.omsm-pd .fold .ct.ok{color:#1b7a45}
.omsm-pd .all{flex:none;min-width:58px;height:40px;padding:0 10px;border:0;border-radius:9px;background:#0f7fb8;color:#fff;font-size:14px;font-weight:700}
.omsm-pd .all.off{border:1px solid #cfd4da;background:#fff;color:#555c65}
.omsm-pd .item{display:flex;align-items:center;gap:9px;width:100%;min-height:58px;padding:7px 12px;border:0;border-top:1px solid #edeff2;background:#fff;color:#111;text-align:left}
.omsm-pd .item.on{background:#e9f7ef}
.omsm-pd .item .box{flex:none;width:28px;height:28px;border:2px solid #9aa1a9;border-radius:8px;background:#fff;color:#fff;font-size:18px;font-weight:700;line-height:24px;text-align:center}
.omsm-pd .item.on .box{border-color:#1fa55b;background:#1fa55b}
.omsm-pd .item .txt{flex:1;min-width:0}
.omsm-pd .item .nm{display:block;font-size:15px;line-height:1.3;word-break:break-word}
.omsm-pd .item .sub{display:block;margin-top:3px;font-size:12px;line-height:1.5;color:#666d76}
.omsm-pd .item .st{display:inline-block;margin-right:3px;padding:0 6px;border-radius:5px;background:#e8ebee;color:#444b54;font-style:normal}
.omsm-pd .item .st.shipped{background:#d9edf8;color:#0a5f8b}
.omsm-pd .item .st.partial,.omsm-pd .item .st.saved{background:#ffe3c2;color:#8a4300}
.omsm-pd .item .st.ev{background:#eadcf8;color:#5b2a8c}
.omsm-pd .item .dose{flex:none;max-width:92px;font-size:17px;text-align:right}
.omsm-pd .item .qt{flex:none;min-width:36px;font-size:15px;color:#0a5f8b;text-align:right}
.omsm-pd .more{width:100%;height:48px;margin-top:8px;border:1px solid #cfd4da;border-radius:10px;background:#fff;color:#111;font-size:15px}
.omsm-quickbtn{display:block;width:100%;height:52px;margin:8px 0 0;border:0;border-radius:12px;background:#0f7fb8;color:#fff;font-size:18px;font-weight:700}
.omsm-q{padding:52px 8px calc(84px + env(safe-area-inset-bottom))}
.omsm-q button{font-family:inherit}
.omsm-q .top{padding-left:8px;z-index:3}
.omsm-q .locs{flex:1;display:flex;gap:5px}
.omsm-q .locs button{flex:1;height:38px;padding:0;border-radius:9px;background:#eef1f4;color:#444b54;font-size:15px;font-weight:700}
.omsm-q .locs button.on{background:#111;color:#fff}
.omsm-q .nav{position:sticky;top:0;z-index:2;margin:0 -8px;padding:7px 8px 0;background:#f4f5f7}
.omsm-q .nav .omsm-chips{position:relative;padding-bottom:6px}
.omsm-q .nav .cos button{height:32px;padding:0 11px;border-radius:8px;font-size:13px}
.omsm-q .kinds{display:flex;gap:5px;padding-bottom:7px}
.omsm-q .kinds button{flex:1;min-width:0;height:42px;padding:0 2px;border:1px solid #cfd4da;border-radius:10px;background:#fff;color:#111;font-size:15px;font-weight:700;white-space:nowrap}
.omsm-q .kinds button.none{border-color:#c0392b;color:#c0392b}
.omsm-q .wide.sub{border:1px solid #cfd4da;background:#fff;color:#111;font-size:15px;font-weight:400}
.omsm-q .checks{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:6px;margin-bottom:8px}
.omsm-q .chk{display:flex;align-items:center;gap:8px;min-height:54px;padding:6px 8px;border:1px solid #cfd4da;border-radius:10px;background:#fff;color:#111;font-size:14px;line-height:1.25;text-align:left}
.omsm-q .chk .no{flex:none;width:26px;height:26px;border:2px solid #b8c0c8;border-radius:50%;font-size:13px;font-weight:700;font-style:normal;line-height:22px;text-align:center}
.omsm-q .chk .t{flex:1;min-width:0;overflow-wrap:anywhere}
.omsm-q .chk small,.omsm-q .ask small{display:block;margin-top:2px;color:#6a717b;font-size:12px}
.omsm-q .chk.on{border-color:#0f7fb8;background:#e3f2fb;font-weight:700}
.omsm-q .chk.on .no{border-color:#0f7fb8;background:#0f7fb8;color:#fff}
.omsm-q .sec{display:flex;align-items:center;justify-content:space-between;min-height:40px;margin:10px 2px 6px}
.omsm-q .sec b{font-size:18px;color:#1b7a45}
.omsm-q .sec button{height:38px;padding:0 12px;border:1px solid #cfd4da;border-radius:9px;background:#fff;color:#111;font-size:14px}
.omsm-q .ask{display:flex;align-items:center;gap:5px;margin-bottom:6px;padding:6px 8px;border:1px solid #cfd4da;border-radius:10px;background:#fff}
.omsm-q .ask div{flex:1;min-width:0;color:#111;font-size:14px;line-height:1.25;overflow-wrap:anywhere}
.omsm-q .ask button{flex:none;width:46px;height:42px;padding:0;border:1px solid #1b7a45;border-radius:9px;background:#fff;color:#1b7a45;font-size:14px;font-weight:700}
.omsm-q .ask button.x{width:34px;border-color:#cfd4da;color:#a3281a}
.omsm-q .nav .prods button.plus{min-width:46px;border-style:dashed;color:#0f7fb8;font-size:18px;font-weight:700}
.omsm-q .kinds button.on{background:#1b7a45;border-color:#1b7a45;color:#fff}
.omsm-q .nav .prods{position:relative;display:flex;flex-wrap:wrap;gap:5px;max-height:132px;padding-bottom:7px;overflow-y:auto}
.omsm-q .nav .prods button{max-width:100%;min-height:38px;padding:4px 11px;border:1px solid #cfd4da;border-radius:10px;background:#fff;color:#111;font-size:14px}
.omsm-q .nav .prods button.on{background:#0f7fb8;border-color:#0f7fb8;color:#fff;font-weight:700}
.omsm-q .nav .prods button.has:not(.on){background:#e3f2fb;border:2px solid #0f7fb8;color:#0a5f8b;font-weight:700}
.omsm-q h3{margin:6px 2px 7px;font-size:17px;color:#111}
.omsm-q h4{margin:12px 2px 6px}
.omsm-q p.warn{padding:10px 12px;border-radius:10px;background:#fdecea;color:#a3281a;font-size:14px}
.omsm-q .grid{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:5px}
.omsm-q .cell{display:flex;height:58px;border:1px solid #cfd4da;border-radius:10px;background:#fff;overflow:hidden}
.omsm-q .cell .main{flex:1;min-width:0;display:flex;flex-direction:column;align-items:center;justify-content:center;padding:0;border:0;background:none;color:#111;line-height:1.15}
.omsm-q .cell .main:active{background:rgba(15,127,184,.25)}
.omsm-q .cell .sph{font-size:18px;font-weight:700}
.omsm-q .cell .n{font-size:16px}
.omsm-q .cell .n:empty,.omsm-q .cell .tag:empty{display:none}
.omsm-q .cell .tag{max-width:100%;padding:0 4px;border-radius:4px;background:#ffe3c2;color:#8a4300;font-size:11px;font-weight:700;font-style:normal;white-space:nowrap;overflow:hidden}
.omsm-q .cell .minus{display:none;flex:none;width:29px;padding:0;border:0;background:#0a5f8b;color:#fff;font-size:16px;font-weight:700}
.omsm-q .cell.has{border-color:#0a5f8b;background:#0f7fb8}
.omsm-q .cell.has .minus{display:block}
.omsm-q .cell.has .main{color:#fff}
.omsm-q .cell.has .sph{font-size:14px}
.omsm-q .cell.wait{outline:2px solid #f0a500;outline-offset:-2px}
.omsm-q .cell.out{background:#e8ebee}
.omsm-q .cell.out:not(.has) .main{color:#8b929b}
.omsm-q .cell.out .tag{background:none;color:#a3281a}
.omsm-q > .omsm-bar{z-index:3;padding:9px 8px calc(9px + env(safe-area-inset-bottom))}
.omsm-q > .omsm-bar .sum{flex:1;min-width:0;padding:0 4px;background:#1b7a45;font-size:15px}
.omsm-q > .omsm-bar .step{padding:0 15px;background:#111}
.omsm-q > .omsm-bar button:disabled{background:#b8c0c8}
.omsm-q .stuck{position:fixed;left:8px;right:8px;bottom:calc(170px + env(safe-area-inset-bottom));z-index:4;display:flex;align-items:center;gap:10px;padding:12px;border-radius:12px;background:#a3281a;color:#fff;font-size:14px}
.omsm-q .stuck span{flex:1}
.omsm-q .stuck button{flex:none;height:42px;padding:0 12px;border:0;border-radius:9px;background:#fff;color:#a3281a;font-weight:700}
.omsm-q .find{display:flex;gap:6px;margin-bottom:8px}
.omsm-q .find input{flex:1;min-width:0;height:46px;padding:0 12px;border:1px solid #cfd4da;border-radius:10px;background:#fff;color:#111}
.omsm-q .find button{flex:none;height:46px;padding:0 16px;border:0;border-radius:10px;background:#111;color:#fff;font-size:15px}
.omsm-q .share .find button{flex:1;padding:0 6px}
.omsm-q .find button:disabled{background:#b8c0c8}
.omsm-q .row .kind{-webkit-appearance:auto !important;appearance:auto !important;flex:none;width:88px;height:42px;padding:0 4px;border:1px solid #cfd4da;border-radius:9px;background:#fff;color:#111;font-size:14px}
.omsm-q .find select{flex:1;min-width:0;height:46px;padding:0 10px;border:1px solid #cfd4da;border-radius:10px;background:#fff;color:#111}
.omsm-q .mini{flex:none;width:42px;height:42px;padding:0;border:1px solid #cfd4da;border-radius:9px;background:#fff;color:#111;font-size:15px}
.omsm-q .mini:disabled{opacity:.3}
.omsm-q .add{flex:none;height:42px;padding:0 12px;border:0;border-radius:9px;background:#0f7fb8;color:#fff;font-size:14px;font-weight:700}
.omsm-q .add.on{background:#dff3e6;color:#1b6b3c}
.omsm-q .wide{width:100%;height:50px;margin-top:8px;border:0;border-radius:12px;background:#0f7fb8;color:#fff;font-size:16px;font-weight:700}
.omsm-q textarea{display:block;width:100%;height:150px;margin-bottom:8px;padding:10px;border:1px solid #cfd4da;border-radius:10px;background:#fff;color:#111}
.omsm-undo{position:fixed;left:8px;right:8px;bottom:calc(14px + env(safe-area-inset-bottom));z-index:1300;display:flex;align-items:center;gap:10px;padding:10px 10px 10px 14px;border-radius:12px;background:#1b6b3c;color:#fff;font-size:15px;box-shadow:0 4px 14px rgba(0,0,0,.3)}
.omsm-undo span{flex:1;min-width:0}
.omsm-undo button{flex:none;height:42px;padding:0 14px;border:0;border-radius:9px;background:#fff;color:#1b6b3c;font-size:15px;font-weight:700}
.omsm .sub_item_gp.omsm-out{opacity:.5}
.omsm .sub_item_gp.omsm-busy{outline:2px solid #f0a500}
.omsm .sub_item_gp > .title{display:none !important}
.omsm .sub_item_gp.omsm-note > .title{display:block !important;width:auto !important;height:auto !important;float:none !important;padding:0 !important;border:0 !important;text-align:center}
.omsm .sub_item_gp.omsm-note > .title h4{display:none !important}
.omsm .sub_item_gp.omsm-note > .title h6{font-size:11px !important;margin:0 !important;color:#c0392b}
.omsm .sub_item_gp > .unit_gp{display:block !important;width:auto !important;height:auto !important;float:none !important;padding:0 !important;margin:0 !important;border:0 !important}
.omsm .sub_item_gp .unit{display:none !important;float:none !important;width:auto !important;height:auto !important;padding:0 !important;margin:0 !important;border:0 !important;text-align:center}
.omsm .sub_item_gp .unit[data-k=sph],.omsm .sub_item_gp .unit[data-k=cyl],.omsm .sub_item_gp .unit[data-k=axis],.omsm .sub_item_gp .unit[data-k=stock]{display:block !important}
.omsm .sub_item_gp .unit h6{display:none !important}
.omsm .sub_item_gp .unit h4{margin:0 !important;padding:0 !important;width:auto !important;text-align:center !important;line-height:1.3 !important}
.omsm .sub_item_gp .unit[data-k=sph] h4{font-size:18px !important;font-weight:700 !important;color:#111 !important}
.omsm .sub_item_gp .unit[data-k=cyl] h4,.omsm .sub_item_gp .unit[data-k=axis] h4{font-size:12px !important;color:#0f7fb8 !important}
.omsm .sub_item_gp .unit[data-k=stock] h4{font-size:11px !important;color:#7a808a !important;font-weight:400 !important}
.omsm .sub_item_gp .unit[data-k=stock] h4::before{content:'재고 '}
.omsm .sub_item_gp .unit[data-k=cyl] h4::before{content:'난시 '}
.omsm .sub_item_gp .unit[data-k=axis] h4::before{content:'축 '}
.omsm .sub_item_gp .unit.omsm-hide{display:none !important}
.omsm .sub_item_gp .qty_2{display:none !important}
.omsm .sub_item_gp .qty_2.omsm-qty{display:flex !important;flex-wrap:wrap !important;width:auto !important;height:auto !important;float:none !important;margin:4px 0 0 !important;padding:0 !important;border:0 !important;position:static !important}
.omsm .omsm-qty button{flex:1 1 0;position:static !important;float:none !important;min-width:0 !important;width:auto !important;height:42px !important;margin:0 !important;padding:0 !important;border:1px solid #cfd4da !important;background:#fff !important;color:#111 !important;font-size:15px}
.omsm .omsm-qty button.down{border-radius:0 0 0 8px !important}
.omsm .omsm-qty button.up{border-radius:0 0 8px 0 !important;background:#111 !important;color:#fff !important;border-color:#111 !important}
.omsm .omsm-qty button.up i{color:#fff !important}
.omsm .omsm-qty button:disabled{pointer-events:none}
.omsm .omsm-qty input{order:-1;flex:0 0 100%;min-width:0 !important;width:100% !important;height:32px !important;margin:0 !important;padding:0 !important;border:1px solid #cfd4da !important;border-width:1px 1px 0 !important;border-radius:8px 8px 0 0 !important;text-align:center !important;font-weight:700;float:none !important;background:#fff !important;outline:0 !important}
.omsm div.sub_item_gp:not(.omsm-has):hover{background-color:#fafbfc !important}
.omsm div.sub_item_gp:hover :not(.up):not(.up *):not(.down):not(.down *):not(.delete):not(.delete *){background-color:transparent !important}
.omsm div.sub_item_gp:hover .orderQty2:not(.up):not(.up *):not(.down):not(.down *):not(.delete):not(.delete *){background-color:#fff !important}
.omsm div.sub_item_gp:hover .omsm-pre:not(.up):not(.up *):not(.down):not(.down *):not(.delete):not(.delete *){background-color:#ffe3c2 !important}
.omsm div.sub_item_gp:hover .omsm-pre.ev:not(.up):not(.up *):not(.down):not(.down *):not(.delete):not(.delete *){background-color:#eadcf8 !important}
.omsm #btnShowMore{height:48px !important;border-radius:10px;font-size:15px !important}
.omsm-bar{position:fixed;left:0;right:0;bottom:0;z-index:800;display:flex;align-items:center;gap:8px;padding:10px 14px calc(10px + env(safe-area-inset-bottom));background:#fff;border-top:1px solid #dfe2e6}
.omsm-bar span{flex:1;font-size:15px;color:#222}
.omsm-bar span b{font-size:20px;color:#0f7fb8}
.omsm-bar button{height:50px;padding:0 16px;border:0;border-radius:12px;background:#0f7fb8;color:#fff;font-size:16px;font-weight:700}
.omsm-bar button:disabled{background:#b8c0c8}
.omsm-bar button.pre{padding:0 12px;background:#ffe3c2;color:#8a4300;font-size:14px}
.omsm-toast{position:fixed;left:16px;right:16px;bottom:100px;z-index:99999;padding:12px 14px;border-radius:10px;background:rgba(20,20,20,.92);color:#fff;font-size:14px;text-align:center}
.omsm .modal__overlay{padding:0 !important}
.omsm .modal__container_pos{width:100% !important}
.omsm .modal__container{position:fixed !important;inset:0 !important;width:100% !important;max-width:none !important;height:100% !important;max-height:none !important;margin:0 !important;padding:12px !important;transform:none !important;border-radius:0 !important;overflow-y:auto !important}
.omsm .modal__container .container{width:auto !important}
.omsm #modalCart{position:relative;z-index:1000}
.omsm #modalCart .modal__container{display:flex;flex-wrap:wrap;align-content:flex-start;gap:8px;padding-bottom:80px !important}
.omsm #modalCart .modal__container > .dt_toolbar,.omsm #modalCart .modal__container > .item_group{flex:0 0 100%}
.omsm #modalCart .modal__container > hr{display:none}
.omsm #modalCart .modal_overflow{height:auto !important;overflow:visible !important}
.omsm #modalCart .item_align{display:none}
.omsm #modalCart .close_times{float:right;width:44px;height:44px}
.omsm #modalCart .modal_btn{position:fixed;bottom:calc(10px + env(safe-area-inset-bottom));float:none !important;height:50px !important;margin:0 !important;border-radius:12px;font-size:16px !important;z-index:2}
.omsm #modalCart #btnCloseModalCart{left:12px;width:calc(35% - 16px) !important}
.omsm #modalCart .btnOrder{right:12px;width:calc(65% - 12px) !important}
.omsm #divItemListModal .sub_item_gp.omsm-has{box-shadow:none}
.omsm #divItemListModal .sub_item_gp.omsm-has::after{display:none}
.omsm #divItemListModal .sub_item_gp.omsm-has .unit_gp .unit[data-k=sph] h4{color:#111 !important}
.omsm #divItemListModal .sub_item_gp.omsm-has .unit_gp .unit[data-k=stock] h4{color:#7a808a !important}
.omsm #divItemListModal{margin:0 !important}
.omsm #divItemListModal .stv_title{width:auto !important;height:auto !important;min-height:0 !important;float:none !important;margin:0 0 8px !important;padding:10px !important;border:1px solid #dfe2e6 !important;border-radius:12px;background:#fff !important}
.omsm #divItemListModal .stv_title > img{display:none !important}
.omsm #divItemListModal .sub_item_gp{display:grid !important;grid-template-columns:minmax(0,1fr) 150px;gap:8px;align-items:center;border:0 !important;background:none !important;padding:0 !important}
.omsm #divItemListModal .sub_item_gp > .title{display:block !important;width:auto !important;height:auto !important;float:none !important;padding:0 !important;border:0 !important;text-align:left}
.omsm #divItemListModal .sub_item_gp > .title h4{display:block !important;font-size:15px !important;margin:0 !important;white-space:normal !important}
`;
const style = el('style');
style.id = 'omsm-style';
style.textContent = CSS;
document.head.appendChild(style);
let toastTimer;
function toast(msg) {
$$('.omsm-toast').forEach((n) => n.remove());
const t = el('div', 'omsm-toast', msg);
document.body.appendChild(t);
clearTimeout(toastTimer);
toastTimer = setTimeout(() => t.remove(), 3500);
}
function buildHeader() {
const nav = $('header.top_nav');
if (!nav) return; // 로그인 화면
const head = el('div', 'omsm-head');
const open = el('button', '', '☰');
open.type = 'button';
open.setAttribute('aria-label', '메뉴');
const cur = $('.breadcrumbs .current');
const title = el('b', '', cur ? cur.textContent.replace(/긴급\s*:.*$/, '').replace(/\s+/g, ' ').trim() : '홈');
const home = el('a', '', '⌂');
home.href = '/store';
home.setAttribute('aria-label', '홈');
head.append(open, title, home);
const dim = el('div', 'omsm-dim');
const menu = el('div', 'omsm-menu');
const who = $('.top_members li a', nav);
if (who) menu.append(el('div', 'who', who.textContent.trim()));
$$('nav ul.main > li', nav).forEach((li) => {
const h = $('a > span', li);
if (h) menu.append(el('h5', '', h.textContent.trim()));
$$('ul.sub a', li).forEach((a) => {
const x = el('a', '', a.textContent.trim());
x.href = a.getAttribute('href');
menu.append(x);
});
});
const pb = el('button', '', '주문 내역 · 도착 체크');
pb.type = 'button';
pb.addEventListener('click', () => { root.classList.remove('omsm-menuopen'); openPre(); });
$('.who', menu) ? $('.who', menu).after(pb) : menu.prepend(pb);
menu.append(el('h5', '', '내 정보'));
const my = el('a', '', 'My page');
my.href = '/store/user/info';
menu.append(my);
const logout = $('.top_members a[onclick*="logout"]', nav);
if (logout) {
const b = el('button', 'out', '로그아웃');
b.type = 'button';
b.addEventListener('click', () => { if (confirm('로그아웃할까요?')) logout.click(); });
menu.append(b);
}
open.addEventListener('click', () => root.classList.add('omsm-menuopen'));
dim.addEventListener('click', () => root.classList.remove('omsm-menuopen'));
document.body.append(head, dim, menu);
}
function enhanceTables() {
$$('table').forEach((t) => {
if (t.closest('.toolbar, .real_grid_main, .ui-datepicker, .omsm-menu')) return;
const heads = t.tHead && t.tHead.rows.length === 1 ? Array.from(t.tHead.rows[0].cells) : null;
const simple = heads && heads.length >= 5 && heads.every((h) => h.colSpan === 1);
if (!simple) {
if (!t.classList.contains('omsm-scroll') && t.scrollWidth > window.innerWidth) t.classList.add('omsm-scroll');
return;
}
t.classList.add('omsm-cards');
const labels = heads.map((h) => h.textContent.replace(/\s+/g, ' ').trim());
Array.from(t.rows).forEach((r) => {
if (r.parentNode === t.tHead || r.dataset.omsm) return;
r.dataset.omsm = '1';
let col = 0;
Array.from(r.cells).forEach((c) => {
if (c.colSpan === 1 && labels[col]) c.dataset.l = labels[col];
col += c.colSpan;
if (!c.id && !c.children.length && !c.textContent.trim()) c.classList.add('omsm-empty');
});
});
});
}
const KEYS = { '구면도수': 'sph', '난시도수': 'cyl', 'AXIS(축)': 'axis', '주문가능수량': 'stock' };
function enhanceItems() {
$$('.sub_item_gp').forEach((it) => {
const input = $('input.orderQty2', it);
if (!it.dataset.omsm) {
it.dataset.omsm = '1';
$$('.unit', it).forEach((u) => {
const h = $('h6', u);
const k = h && KEYS[h.textContent.trim()];
if (!k) return;
u.dataset.k = k;
const v = ($('h4', u) || u).textContent.trim();
if (k !== 'sph' && (v === '-' || v === '')) u.classList.add('omsm-hide');
});
if ($$('.title h6', it).some((h) => h.textContent.trim())) it.classList.add('omsm-note');
if (it.dataset.canordqt && it.dataset.canordqt !== '-' && num(it.dataset.canordqt) <= 0) it.classList.add('omsm-out');
if (input) {
input.closest('.qty_2').classList.add('omsm-qty');
input.setAttribute('inputmode', 'numeric');
}
}
it.classList.toggle('omsm-has', num(it.dataset.cartqt) > 0);
});
$$('.stv_group_title').forEach((g) => {
g.classList.toggle('omsm-gon', num(g.dataset.sumcartqt) > 0);
if (g.dataset.omsm) return;
g.dataset.omsm = '1';
$$(':scope > .unit_gp .unit', g).forEach((u) => {
const v = $('h4', u);
const label = $('h6', u);
if ($('.cart_group_qt', u)) { u.classList.add('omsm-cartu'); return; }
if ((v && /^-?$/.test(v.textContent.trim())) || (label && label.textContent.trim() === 'OEM')) u.classList.add('omsm-hide');
});
const prices = $$('.sub_item_gp', g).map((x) => num(x.dataset.um)).filter(Boolean);
const title = $(':scope > .title', g);
if (prices.length && title) {
const lo = Math.min(...prices);
const hi = Math.max(...prices);
title.append(el('div', 'omsm-price', lo.toLocaleString() + '원' + (hi > lo ? ' ~ ' + hi.toLocaleString() + '원' : '')));
}
});
}
const swalOpen = () => !!$('.sweet-alert.visible, .sweet-alert.showSweetAlert');
const queue = [];
let waitStart = 0;
let pumping = false;
function clearQueue(msg) {
queue.length = 0;
pumping = false;
$$('.omsm-busy').forEach((n) => n.classList.remove('omsm-busy'));
if (msg) toast(msg);
}
function pump() {
if (!queue.length) { clearQueue(); return; }
if (swalOpen()) { clearQueue('안내창이 떠서 남은 입력을 멈췄어요. 수량을 확인해 주세요.'); return; }
const b = queue[0];
if (!b.isConnected) { clearQueue('목록이 바뀌어 남은 입력을 멈췄어요. 수량을 확인해 주세요.'); return; }
if (!b.disabled) {
queue.shift();
waitStart = Date.now();
b.click();
} else if (Date.now() - waitStart > 10000) {
clearQueue('저장이 늦어지고 있어요. 새로고침한 뒤 수량을 확인해 주세요.');
return;
}
setTimeout(pump, 40);
}
const watching = new Map();
let savedTimer;
function savedMsg(it, qty) {
$$('.omsm-saved').forEach((n) => n.remove());
const name = ($('.itemNm', it) || it).textContent.trim();
const p = $('.unit[data-k=sph] h4', it);
const label = name + (p ? '  ' + p.textContent.trim() : '');
const m = el('div', 'omsm-saved', qty > 0 ? '✓ ' + label + '  ' + qty + '개 담았어요' : label + '  담은 수량을 비웠어요');
m.setAttribute('role', 'status');
document.body.append(m);
clearTimeout(savedTimer);
savedTimer = setTimeout(() => m.remove(), 1800);
if (navigator.vibrate) navigator.vibrate(qty > 0 ? 40 : 20);
it.classList.remove('omsm-pop');
void it.offsetWidth;
it.classList.add('omsm-pop');
}
function watchSave(it, before) {
const w = watching.get(it);
if (w) { w.t = Date.now(); return; }
const s = { t: Date.now() };
watching.set(it, s);
const input = $('input.orderQty2', it);
const up = $('button.up', it);
const tick = () => {
if (!it.isConnected || swalOpen()) { watching.delete(it); return; }
if (Date.now() - s.t > 10000) { watching.delete(it); toast('저장이 확인되지 않았어요. 새로고침한 뒤 수량을 확인해 주세요.'); return; }
if (up.disabled || queue.some((b) => it.contains(b))) { setTimeout(tick, 60); return; }
watching.delete(it);
const now = num(input.value);
if (now !== before) savedMsg(it, now);
};
setTimeout(tick, 60);
}
function bindQueue() {
document.addEventListener('click', (e) => {
const b = e.target.closest && e.target.closest('.omsm-qty button');
const it = b && b.closest('.sub_item_gp');
if (it) watchSave(it, num($('input.orderQty2', it).value));
}, true);
let typed = 0;
document.addEventListener('focusin', (e) => {
if (e.target.matches && e.target.matches('input.orderQty2')) typed = num(e.target.value);
});
document.addEventListener('focusout', (e) => {
if (!e.target.matches || !e.target.matches('input.orderQty2')) return;
const it = e.target.closest('.sub_item_gp');
if (it && num(e.target.value) !== typed) watchSave(it, typed);
}, true);
document.addEventListener('click', (e) => {
const box = e.target.closest && e.target.closest('.omsm-qty');
if (!box || e.target.closest('button, input')) return;
const b = $$('button.up, button.down', box).find((x) => {
const r = x.getBoundingClientRect();
return e.clientX >= r.left && e.clientX <= r.right && e.clientY >= r.top && e.clientY <= r.bottom;
});
if (!b || !b.disabled || b.classList.contains('must_disabled')) return;
queue.push(b);
box.closest('.sub_item_gp').classList.add('omsm-busy');
if (!pumping) { pumping = true; waitStart = Date.now(); pump(); }
});
document.addEventListener('focusin', (e) => {
if (e.target.matches && e.target.matches('input.orderQty2')) setTimeout(() => e.target.select(), 30);
});
}
function whenIdle(btn, fn, started) {
started = started || Date.now();
if (!queue.length && !btn.disabled) { fn(); return; }
if (Date.now() - started > 10000) { toast('수량 저장이 끝나지 않았어요. 새로고침한 뒤 확인해 주세요.'); return; }
setTimeout(() => whenIdle(btn, fn, started), 60);
}
const MAX_DAYS = 60;
const PRE_KEY = 'omsm-pre2';
const ARR_KEY = 'omsm-arrived';
let pre = null;
let preBtn = null;
let preErr = '';
let arr = {};
let arrVer = 0;
const ymd = (d) => d.getFullYear() + '/' + String(d.getMonth() + 1).padStart(2, '0') + '/' + String(d.getDate()).padStart(2, '0');
const ago = (n) => { const d = new Date(); d.setDate(d.getDate() - n); return ymd(d); };
const dash = (s) => s.replace(/\//g, '-');
const slash = (s) => s.replace(/-/g, '/');
const dayName = (s) => { const d = new Date(s); return s.slice(5) + ' (' + '일월화수목금토'[d.getDay()] + ')'; };
const sum = (list) => list.reduce((a, o) => a + o.qt, 0);
const squash = (s) => String(s || '').toLowerCase().replace(/\s+/g, '');
function readArr() {
let raw = null;
try { raw = localStorage.getItem(ARR_KEY); } catch (e) { return {}; }
if (!raw) return {};
try {
const v = JSON.parse(raw);
if (v && typeof v === 'object' && !Array.isArray(v)) return v;
} catch (e) {  }
try { localStorage.setItem(ARR_KEY + '-bad', raw); } catch (e) {  }
return {};
}
function writeArr(next) {
const old = ago(120);
Object.keys(next).forEach((k) => { if (next[k] < old) delete next[k]; });
try { localStorage.setItem(ARR_KEY, JSON.stringify(next)); } catch (e) { return false; }
arr = next;
arrVer += 1;
return true;
}
const isArr = (o) => Object.prototype.hasOwnProperty.call(arr, o.k);
function markArr(list, on) {
const next = readArr(); // 다른 탭에서 체크한 것도 잃지 않는다.
list.forEach((o) => { if (on) next[o.k] = o.dt; else delete next[o.k]; });
if (writeArr(next)) return true;
toast('도착 체크를 저장하지 못했어요. 브라우저 저장 공간이나 사생활 보호 모드를 확인해 주세요.');
return false;
}
arr = readArr();
window.addEventListener('storage', (e) => { if (e.key === ARR_KEY) { arr = readArr(); arrVer += 1; paintPre(); } });
const STATES = { saved: '저장 · 미확정', confirmed: '확정 · 출고요청', partial: '일부 출하', shipped: '출하완료', unknown: '출고 전' };
function stateOf(o, stat) {
const s = (o.st || '').replace(/\s+/g, '');
if (/취소|삭제|반려/.test(s)) return 'canceled';
if (/부분출하|일부출하/.test(s) || (o.sq > 0 && o.sq < o.qt)) return 'partial';
if (/출하완료|출고완료|배송완료/.test(s) || o.sq > 0) return 'shipped';
if (s || o.ship) return 'confirmed';
if (stat === 'OMSORD0110') return 'saved';
return stat === 'OMSORD0120' ? 'confirmed' : 'unknown';
}
function scopeOf(o) {
const t = o.type.replace(/\s+/g, '').toUpperCase();
if (/^(면세)?유상샘플$/.test(t)) return 'sample';
if (/구성품|소모품/.test(t) || /\d+(?:\.\d+)?\s*ml\b|쇼핑백|봉투|비닐|(?:^|[\s(])POP\b|\bPOP\.|_\d+\s*EA\b|\d+\s*개입|케이스|세척|식염수|보존액|렌즈액|용액|클리너|리무버|핀셋|집게|거울|파우치|스티커|사은품|증정품|전단|홍보물|포스터/i.test(o.nm)) return 'parts';
return /N-OEM|NON-OEM|N_OEM/.test(t) ? 'noem' : 'oem';
}
const companyOf = (o) => o.co || '제조사 없음';
const shipStamp = (v) => {
const d = String(v || '').replace(/\D/g, '');
if (d.length < 8) return '';
return d.slice(0, 4) + '/' + d.slice(4, 6) + '/' + d.slice(6, 8) + (d.length >= 12 ? ' ' + d.slice(8, 10) + ':' + d.slice(10, 12) : '');
};
async function fetchOrders(ev, from, to) {
const base = ev ? '/store/event/order/status/by/orddt/' : '/store/order/status/by/orddt/';
const qs = new URLSearchParams({ srchItemNm: '', srchPrincipalpartnNm: '', srchStartDt: from, srchEndDt: to, srchOrdDiv: '' });
const res = await fetch(base + 'list?' + qs, { credentials: 'same-origin' });
if (!res.ok || /\/(login|error)/.test(new URL(res.url).pathname)) throw new Error('list');
const doc = new DOMParser().parseFromString(await res.text(), 'text/html');
if (!$('#formStatus', doc)) throw new Error('page');
const trs = $$('tr[name="itemTr"]', doc);
if (!trs.length) return [];
const heads = $$('thead th, thead td', trs[0].closest('table')).map((h) => h.textContent.replace(/\s+/g, ''));
const at = (t) => heads.indexOf(t);
const col = { dt: at('주문일'), type: at('주문구분'), nm: at('품목명'), sph: at('구면'), cyl: at('난시'), axis: at('축'), co: at('제조사'), qt: at('수량'), memo: at('비고') };
if (Object.values(col).some((i) => i < 0)) throw new Error('columns');
const ship = new Map();
const headers = { 'Content-Type': 'application/x-www-form-urlencoded; charset=UTF-8' };
const token = $('meta[name="_csrf"]', doc) || $('meta[name="_csrf"]');
const name = $('meta[name="_csrf_header"]', doc) || $('meta[name="_csrf_header"]');
if (token && name) headers[name.content] = token.content;
const nos = Array.from(new Set(trs.map((r) => r.dataset.ordno)));
for (let i = 0; i < nos.length; i += 100) {
const r = await fetch(base + 'ship/qt/list', { method: 'POST', credentials: 'same-origin', headers, body: new URLSearchParams({ ordNoList: nos.slice(i, i + 100).join(',') }) });
const j = await r.json();
if (!r.ok || j.result !== true || !Array.isArray(j.object)) throw new Error('ship');
j.object.forEach((v) => ship.set(v.omsOrdNo + '_' + v.omsOrdSq, v));
}
const out = [];
trs.forEach((r) => {
const c = (k) => r.cells[col[k]].textContent.replace(/\s+/g, ' ').trim();
const v = ship.get(r.dataset.key) || {};
const o = { k: (ev ? 'E:' : '') + r.dataset.key, cd: r.cells[col.nm].title.trim(), nm: c('nm'), sph: c('sph'), cyl: c('cyl'), axis: c('axis'), co: c('co'), type: c('type'), qt: num(c('qt')), dt: c('dt'), st: String(v.ordStCdNm || '').trim(), ship: shipStamp(v.shipDt), sq: num(v.shipQt) };
if (!r.dataset.key || !/^\d{4}\/\d{2}\/\d{2}$/.test(o.dt)) throw new Error('row');
o.s = stateOf(o, r.dataset.ordprgrsstat);
if (o.qt <= 0 || o.s === 'canceled') return;
const mark = c('memo').match(/^§(\S*)/);
if (mark) {
const n = mark[1] === '' ? o.qt : /^\d+$/.test(mark[1]) ? parseInt(mark[1], 10) : 0;
o.ev = n > 0 && n <= o.qt ? n : -1; // -1: 표시가 잘못되어 확인 필요
}
o.scope = scopeOf(o);
out.push(o);
});
return out;
}
let preJob = null;
function loadPre(force) {
if (preJob) return preJob;
preJob = loadPreNow(force).finally(() => { preJob = null; });
return preJob;
}
async function loadPreNow(force) {
const from = ago(MAX_DAYS - 1);
const to = ago(0);
const who = (($('.top_members li a') || {}).textContent || '').trim();
if (!pre) {
try {
const c = JSON.parse(sessionStorage.getItem(PRE_KEY));
if (c && c.who === who && c.from === from && c.to === to) { pre = c; paintPre(); }
} catch (e) {  }
}
if (!force && pre && Date.now() - pre.at < 10 * 60 * 1000) return;
try {
const rows = await fetchOrders(false, from, to);
let warn = '';
let events = [];
try { events = await fetchOrders(true, from, to); } catch (e) { warn = '행사 주문은 불러오지 못해서 아래 수량에서 빠져 있어요.'; }
pre = { at: Date.now(), who, from, to, warn, rows: rows.concat(events) };
preErr = '';
try { sessionStorage.setItem(PRE_KEY, JSON.stringify(pre)); } catch (e) { try { sessionStorage.removeItem(PRE_KEY); } catch (e2) {  } }
} catch (e) {
preErr = '주문 내역을 불러오지 못했어요. 로그인 상태를 확인하고 새로고침을 눌러 주세요.';
}
}
const pageKind = /^\/store\/event\//.test(location.pathname) ? 'event' : /^\/store\/order\/item\/set\/(25|706)(\/|$)/.test(location.pathname) ? 'sample' : 'order';
const kindOf = (o) => (o.scope === 'sample' ? 'sample' : o.k.startsWith('E:') ? 'event' : 'order');
let waitMap = new Map();
let waitStamp = '';
let waitTotal = 0;
function paintPre() {
if (preBtn) preBtn.textContent = !pre ? (preErr ? '선주문 !' : '선주문 …') : '선주문 ' + waitTotal + (preErr ? ' !' : '');
if (!pre) return;
const stamp = pre.at + ':' + arrVer;
if (stamp !== waitStamp) {
waitStamp = stamp;
waitMap = new Map();
waitTotal = 0;
pre.rows.forEach((o) => {
if (isArr(o) || kindOf(o) !== pageKind) return;
const w = waitMap.get(o.cd) || { n: 0, ev: 0, bad: false };
w.n += o.qt;
if (o.ev > 0) w.ev += o.ev;
if (o.ev < 0) w.bad = true;
waitMap.set(o.cd, w);
waitTotal += o.qt;
});
if (preBtn) preBtn.textContent = '선주문 ' + waitTotal + (preErr ? ' !' : '');
}
$$('.sub_item_gp').forEach((it) => {
if (it.dataset.pre === stamp) return;
it.dataset.pre = stamp;
$$('.omsm-pre', it).forEach((n) => n.remove());
const w = waitMap.get(it.dataset.cd);
if (!w) return;
if (w.bad) it.append(el('div', 'omsm-pre', '선주문 ' + w.n), el('div', 'omsm-pre ev', '행사 확인'));
else {
if (w.n > w.ev) it.append(el('div', 'omsm-pre', '선주문 ' + (w.n - w.ev)));
if (w.ev) it.append(el('div', 'omsm-pre ev', '행사용 ' + w.ev));
}
});
$$('.stv_group_title').forEach((g) => {
if (g.dataset.pre === stamp) return;
g.dataset.pre = stamp;
$$('.omsm-gpre', g).forEach((n) => n.remove());
const n = $$('.sub_item_gp', g).reduce((a, it) => a + (waitMap.get(it.dataset.cd) || { n: 0 }).n, 0);
const title = $(':scope > .title', g);
if (n && title) title.append(el('div', 'omsm-gpre', '선주문 ' + n + '개'));
});
}
const SCOPES = [['all', '전체'], ['oem', 'OEM'], ['noem', 'N-OEM'], ['parts', '구성품·소모품'], ['sample', '유상샘플']];
const FILTERS = [['wait', '안 온 것만'], ['all', '모두 보기'], ['shipped', '출하완료 · 안 옴'], ['partial', '일부 출하 · 안 옴'], ['confirmed', '출고요청 · 안 옴'], ['saved', '저장 · 미확정'], ['done', '도착한 것']];
const PERIODS = [[1, '오늘'], [3, '3일'], [7, '7일'], [14, '14일'], [30, '30일'], [MAX_DAYS, '60일 전체']];
let range = null; // 주문 내역에서 고른 기간(주문일 기준). null이면 60일 전체
function openPre() {
$$('.omsm-panel').forEach((n) => n.remove());
const btn = (cls, text, fn) => { const b = el('button', cls, text); b.type = 'button'; b.addEventListener('click', fn); return b; };
const p = el('div', 'omsm-panel omsm-pd');
p.setAttribute('role', 'dialog');
p.setAttribute('aria-label', '주문 내역');
const top = el('div', 'top');
const re = btn('', '새로고침', () => load(true));
top.append(el('b', '', '주문 내역'), re, btn('', '닫기', () => { p.remove(); $$('.omsm-undo').forEach((n) => n.remove()); }));
const period = el('div', 'period');
const quick = el('div', 'omsm-chips');
const dates = el('div', 'dates');
const setRange = (a, b) => {
const lo = ago(MAX_DAYS - 1);
const hi = ago(0);
a = a && a > lo ? a : lo;
b = b && b < hi ? b : hi;
range = a === lo && b === hi ? null : { from: a, to: b };
p.scrollTop = 0;
reset();
};
const dateBox = (label) => { const i = el('input'); i.type = 'date'; i.setAttribute('aria-label', label); i.min = dash(ago(MAX_DAYS - 1)); i.max = dash(ago(0)); return i; };
const from = dateBox('주문일 시작');
const to = dateBox('주문일 끝');
from.addEventListener('change', () => { const a = slash(from.value); const b = slash(to.value); setRange(a, b && b < a ? a : b); });
to.addEventListener('change', () => { const a = slash(from.value); const b = slash(to.value); setRange(b && a > b ? b : a, b); });
dates.append(from, el('span', '', '~'), to);
period.append(quick, dates);
const find = el('div', 'find');
const q = el('input');
q.type = 'search';
q.placeholder = '품목 · 회사 · 도수 · 주문번호';
q.setAttribute('aria-label', '주문 품목 검색');
const flt = el('select');
flt.setAttribute('aria-label', '보기');
FILTERS.forEach(([v, t]) => flt.append(new Option(t, v)));
find.append(q, flt);
const tabsRow = el('div', 'omsm-chips');
const info = el('div');
const body = el('div');
p.append(top, period, find, tabsRow, info, body);
document.body.append(p);
let scope = 'all';
let limit = 100;
const flipped = new Set(); // 기본 상태에서 직접 접거나 펼친 날짜·회사
const keep = new Set();   // 방금 체크해서 조건에서 벗어났지만 자리를 지키는 품목
const reset = () => { keep.clear(); limit = 100; draw(); };
let typing;
q.addEventListener('input', () => { clearTimeout(typing); typing = setTimeout(reset, 200); });
flt.addEventListener('change', reset);
const inScope = (o, s) => (s === 'all' ? o.scope !== 'sample' : o.scope === s);
const passes = (o) => {
if (keep.has(o.k)) return true;
const f = flt.value;
if (f === 'all') return true;
if (f === 'done') return isArr(o);
return !isArr(o) && (f === 'wait' || o.s === f);
};
const dose = (o) => [o.sph, o.cyl, o.axis].filter((v) => v && v !== '-').join(' / ');
const text = (o) => [o.nm, o.co, o.sph, o.cyl, o.axis, o.k, o.type, o.st, STATES[o.s], o.dt, dash(o.dt), o.ship].map(squash).join('\n');
const byDose = (a, b) => a.nm.localeCompare(b.nm, 'ko') || Math.abs(parseFloat(a.sph) || 0) - Math.abs(parseFloat(b.sph) || 0) || a.cyl.localeCompare(b.cyl) || num(a.axis) - num(b.axis);
const groupBy = (list, f) => list.reduce((m, o) => { const k = f(o); if (m.has(k)) m.get(k).push(o); else m.set(k, [o]); return m; }, new Map());
const waiting = (list) => list.filter((o) => !isArr(o));
const complete = (o) => o.s === 'shipped' && !!o.ship && o.sq === o.qt;
let undoTimer;
function change(list, on, label) {
const target = list.filter((o) => isArr(o) !== on);
if (!target.length || !markArr(target, on)) { draw(); return; }
target.forEach((o) => keep.add(o.k));
draw();
paintPre();
$$('.omsm-undo').forEach((n) => n.remove());
const u = el('div', 'omsm-undo');
u.setAttribute('role', 'status');
u.append(el('span', '', label + ' ' + sum(target) + '개 ' + (on ? '도착 처리했어요' : '안 온 것으로 바꿨어요')), btn('', '되돌리기', () => {
u.remove();
if (markArr(target, !on)) { draw(); paintPre(); }
}));
document.body.append(u);
clearTimeout(undoTimer);
undoTimer = setTimeout(() => u.remove(), 8000);
}
function itemRow(o, full) {
const on = isArr(o);
const row = btn('item' + (on ? ' on' : ''), null, () => change([o], !isArr(o), o.nm + ' ' + dose(o)));
row.setAttribute('role', 'checkbox');
row.setAttribute('aria-checked', String(on));
const d = el('span', 'txt');
const line = el('span', 'nm', o.nm);
const sub = el('span', 'sub');
const label = o.s === 'confirmed' && o.st ? o.st : STATES[o.s];
sub.append(el('i', 'st ' + o.s, label), (o.s === 'partial' ? ' ' + o.sq + '/' + o.qt + '개' : '') + (o.ship ? ' ' + o.ship.slice(5) + ' 출고' : '') + (full ? ' · ' + o.dt.slice(5) + ' 주문 · ' + o.co : ''));
if (o.k.startsWith('E:')) sub.append(el('i', 'st ev', '행사 주문'));
if (o.ev) sub.append(el('i', 'st ev', o.ev > 0 ? '행사용 ' + o.ev : '행사 표시 확인'));
d.append(line, sub);
row.append(el('span', 'box', on ? '✓' : ''), d, el('b', 'dose', dose(o) || '-'), el('b', 'qt', o.qt + '개'));
return row;
}
function head(cls, key, title, list, isOpen, action) {
const h = el('div', cls);
const w = sum(waiting(list));
const t = btn('fold', null, () => { if (flipped.has(key)) flipped.delete(key); else flipped.add(key); draw(); });
t.setAttribute('aria-expanded', String(isOpen));
t.append(el('span', 'ar', isOpen ? '▾' : '▸'), el('span', 'ti', title), el('span', 'ct' + (w ? '' : ' ok'), w ? '안 옴 ' + w + '개' + (w < sum(list) ? ' / ' + sum(list) : '') : '✓ 모두 도착'));
h.append(t, btn('all' + (w ? '' : ' off'), w ? '도착' : '해제', () => action(w > 0)));
return h;
}
function draw() {
const y = p.scrollTop;
info.textContent = '';
body.textContent = '';
tabsRow.textContent = '';
if (preErr) info.append(el('p', 'warn', preErr + (pre ? ' 아래는 이전에 불러온 내용이에요.' : '')));
if (!pre) return;
const lo = range ? range.from : ago(MAX_DAYS - 1);
const hi = range ? range.to : ago(0);
from.value = dash(lo);
to.value = dash(hi);
const left = quick.scrollLeft;
quick.textContent = '';
PERIODS.forEach(([n, name]) => quick.append(btn(lo === ago(n - 1) && hi === ago(0) ? 'on' : '', name, () => setRange(ago(n - 1), ago(0)))));
quick.scrollLeft = left;
const base = range ? pre.rows.filter((o) => o.dt >= lo && o.dt <= hi) : pre.rows;
if (pre.warn) info.append(el('p', 'warn', pre.warn));
SCOPES.forEach(([id, name]) => {
const n = sum(waiting(base.filter((o) => inScope(o, id))));
tabsRow.append(btn(scope === id ? 'on' : '', name + ' ' + n.toLocaleString(), () => { scope = id; reset(); }));
});
const rows = base.filter((o) => inScope(o, scope));
const at = new Date(pre.at);
const time = at.getHours() + '시 ' + String(at.getMinutes()).padStart(2, '0') + '분에 불러옴';
info.append(el('p', '', (range ? (lo === hi ? dayName(lo) : dayName(lo) + ' ~ ' + dayName(hi)) + ' 주문 · ' : '') + '안 옴 ' + sum(waiting(rows)).toLocaleString() + '개 · 전체 ' + sum(rows).toLocaleString() + '개 · ' + time));
const first = !Object.keys(arr).length;
const bulk = () => {
const s = el('div', 'start');
const d = el('input');
d.type = 'date';
d.value = dash(ago(3));
d.max = dash(ago(0));
d.setAttribute('aria-label', '이 날까지 출고된 주문');
const line = el('div', 'dates');
line.append(d, btn('', '까지 출고된 것 도착 처리', () => {
if (!d.value) return;
const list = waiting(pre.rows.filter((o) => inScope(o, scope) && complete(o) && o.ship.slice(0, 10) <= slash(d.value)));
if (!list.length) { toast('그날까지 출고된 주문이 없어요.'); return; }
if (confirm(d.value + '까지 출고된 ' + sum(list).toLocaleString() + '개를 모두 도착 처리할까요?')) change(list, true, '지난 주문');
}));
s.append(el('b', '', first ? '처음이면 이미 받은 주문부터 정리해 주세요' : '지난 주문 한 번에 정리'), el('p', '', first ? '처음에는 지난 주문이 모두 "안 옴"으로 나와요. 이미 받은 날짜를 골라 한 번에 정리할 수 있어요.' : '고른 날까지 출고된 주문을 모두 도착 처리해요.'), line);
return s;
};
if (first && !range && rows.length) info.append(bulk());
const words = q.value.trim().split(/\s+/).map(squash).filter(Boolean);
const shown = rows.filter((o) => passes(o) && (!words.length || words.every((w) => text(o).includes(w))));
if (!shown.length) { body.append(el('p', '', words.length ? '찾는 주문이 없어요.' : range ? '이 기간에는 해당하는 주문이 없어요.' : '해당하는 주문이 없어요.')); return; }
if (words.length) {
body.append(el('p', '', '검색 결과 ' + shown.length + '줄 · ' + sum(shown) + '개'));
shown.sort((a, b) => b.dt.localeCompare(a.dt) || byDose(a, b)).slice(0, limit).forEach((o) => body.append(itemRow(o, true)));
if (shown.length > limit) body.append(btn('more', '더 보기', () => { limit += 100; draw(); }));
} else {
const allBy = groupBy(rows, (o) => o.dt);
Array.from(groupBy(shown, (o) => o.dt)).sort((a, b) => b[0].localeCompare(a[0])).forEach(([dt, dayShown]) => {
const dayAll = allBy.get(dt);
const card = el('div', 'day');
const dayOpen = dayAll.some((o) => !isArr(o) || keep.has(o.k)) !== flipped.has(dt);
card.append(head('dh', dt, dayName(dt), dayAll, dayOpen, (on) => {
const list = dayAll.filter((o) => isArr(o) !== on);
if (confirm(dayName(dt) + ' 주문 ' + sum(list) + '개를 모두 ' + (on ? '도착 처리할까요?' : '안 온 것으로 바꿀까요?'))) change(list, on, dayName(dt));
}));
body.append(card);
if (!dayOpen) return;
const coAll = groupBy(dayAll, companyOf);
Array.from(groupBy(dayShown, companyOf)).sort((a, b) => a[0].localeCompare(b[0], 'ko')).forEach(([co, coShown]) => {
const list = coAll.get(co);
const key = dt + '|' + co;
card.append(head('gh', key, co, list, flipped.has(key), (on) => change(list, on, dt.slice(5) + ' ' + co)));
if (!flipped.has(key)) return;
Array.from(groupBy(list.filter(complete), (o) => o.ship)).sort((a, b) => a[0].localeCompare(b[0])).forEach(([ship, box]) => {
const w = sum(waiting(box));
const r = el('div', 'ship');
r.append(el('span', '', '🚚 ' + ship.slice(5) + ' 출고 · ' + sum(box) + '개' + (w && w < sum(box) ? ' (안 옴 ' + w + ')' : '')), btn('all' + (w ? '' : ' off'), w ? '이 묶음 도착' : '해제', () => change(box, w > 0, ship.slice(5) + ' 출고분')));
card.append(r);
});
coShown.sort(byDose).forEach((o) => card.append(itemRow(o, false)));
});
});
if (!first && !range && flt.value === 'wait') body.append(bulk());
}
p.scrollTop = y;
}
async function load(force) {
re.disabled = true;
re.textContent = '조회 중…';
if (!pre) { info.textContent = ''; info.append(el('p', '', '주문 내역을 불러오는 중이에요…')); }
if (preJob) await preJob;
await loadPre(force);
re.disabled = false;
re.textContent = '새로고침';
if (force) keep.clear();
paintPre();
if (p.isConnected) draw();
}
if (pre) draw();
load(false);
}
const QDIV = (location.pathname.match(/^\/store\/order\/item\/set\/(10|15)(\/|$)/) || [])[1];
const QKEY = 'omsm-quick';
const LOCS = ['지상', '지하', '중앙'];
const DIVNAME = { 10: 'OEM', 15: 'N-OEM' };
const FRESH = 5 * 60 * 1000;
const oneLine = (s) => String(s || '').replace(/\s+/g, ' ').trim();
const PACKS = ['10P', '20P', '2P'];
const NONE = '미정'; // 아직 탭을 고르지 않은 제품. 1.6.0에서 넘어온 것만 해당한다.
const KINDS = PACKS.concat(NONE);
const nameKind = (nm) => { const m = nm.match(/\((\d+)\s*P\)/i); return m && PACKS.includes(+m[1] + 'P') ? +m[1] + 'P' : ''; };
const packOf = (x) => x.kind;
const coOf = (x) => x.co || '회사 모름';
const keepKind = (x, k) => { x.kind = k === '한달용' ? '2P' : KINDS.includes(k) ? k : k ? NONE : nameKind(x.nm) || NONE; return x; };
function readQuick() {
const out = { loc: LOCS[0], lists: {}, cos: {} };
let v = null;
try { v = JSON.parse(localStorage.getItem(QKEY)); } catch (e) {  }
LOCS.forEach((l) => {
const a = v && v.lists && Array.isArray(v.lists[l]) ? v.lists[l] : [];
out.lists[l] = a.filter((p) => p && typeof p.nm === 'string' && p.nm && DIVNAME[p.div]).map((p) => keepKind({ nm: p.nm, co: String(p.co || ''), div: String(p.div) }, p.kind));
});
LOCS.forEach((l) => { out.cos[l] = v && v.cos && Array.isArray(v.cos[l]) ? v.cos[l].filter((c) => typeof c === 'string' && c) : []; });
if (v && LOCS.includes(v.loc)) out.loc = v.loc;
return out;
}
function writeQuick(v) {
try { localStorage.setItem(QKEY, JSON.stringify(v)); return true; } catch (e) { toast('설정을 저장하지 못했어요. 브라우저 저장 공간을 확인해 주세요.'); return false; }
}
function quickText(v) {
return ['[OMS 빠른주문 설정]'].concat(LOCS.filter((l) => v.lists[l].length).flatMap((l) => ['#' + l].concat(v.cos[l].length ? '@회사순서 | ' + v.cos[l].join(' | ') : [], v.lists[l].map((p) => p.nm + ' | ' + p.co + ' | ' + DIVNAME[p.div] + ' | ' + p.kind)))).join('\n');
}
function parseQuick(text) {
const lists = {};
const cos = {};
let cur = null;
if (!text.includes('[OMS 빠른주문 설정]')) return null;
text.slice(text.indexOf('[OMS 빠른주문 설정]')).split(/\r?\n/).slice(1).forEach((raw) => {
const line = oneLine(raw);
if (line[0] === '#') { cur = LOCS.includes(line.slice(1).trim()) ? line.slice(1).trim() : null; if (cur && !lists[cur]) lists[cur] = []; return; }
const f = line.split('|').map((x) => x.trim());
if (f[0] === '@회사순서') { if (cur) cos[cur] = Array.from(new Set(f.slice(1).filter(Boolean).map((c) => c.slice(0, 40)))); return; }
const div = Object.keys(DIVNAME).find((k) => DIVNAME[k] === f[2]);
if (cur && (f.length === 3 || f.length === 4) && f[0] && div && !lists[cur].some((p) => p.nm === f[0] && p.div === div)) lists[cur].push(keepKind({ nm: f[0].slice(0, 100), co: f[1].slice(0, 40), div }, f[3]));
});
return Object.values(lists).some((l) => l.length) ? { lists, cos } : null;
}
async function sitePost(url, data) {
const headers = { 'Content-Type': 'application/x-www-form-urlencoded; charset=UTF-8', 'X-Requested-With': 'XMLHttpRequest' };
const token = $('meta[name="_csrf"]');
const name = $('meta[name="_csrf_header"]');
if (token && name) headers[name.content] = token.content;
const res = await fetch(url, { method: 'POST', credentials: 'same-origin', headers, body: new URLSearchParams(data || {}) });
if (!res.ok || /\/(login|error)/.test(new URL(res.url).pathname)) throw new Error('net');
return res;
}
async function findGroups(text) {
const res = await sitePost('/store/order/item/group/list', { srchTxt: text, srchBucket: '', srchCycleCd: '', srchOemCd: '', srchSphCd: '', srchCylCd: '', srchAxisCd: '', srchColorCd: '', srchInQtyCd: '', srchPrincipalpartnCd: '', ordNo: ($('#itemSetOrdNo') || {}).value || '', nextOffset: '0', nextFetch: '11' });
const doc = new DOMParser().parseFromString(await res.text(), 'text/html');
return $$('.stv_group_title', doc).map((node) => {
const maker = $$(':scope > .unit_gp .unit', node).find((u) => oneLine(($('h6', u) || {}).textContent) === '제조사');
return { node, nm: oneLine($('.title h4', node).textContent), co: maker ? oneLine($('h4', maker).textContent) : '' };
});
}
const Q = { nodes: new Map(), jobs: new Map(), cur: null, co: null, kind: '', changed: false, tiles: [], last: null, stuck: false };
let quickBox = null;
let quickBack = false; // 담은 품목 창을 닫으면 빠른 주문으로 돌아온다.
const siteBusy = () => { const c = $('#btnCheckCart'); return queue.length > 0 || !!(c && c.disabled); };
function clearNodes() { Q.nodes.clear(); Q.jobs.clear(); Q.tiles = []; if (quickBox) quickBox.remove(); quickBox = null; }
function loadProduct(p, ahead) {
const have = Q.nodes.get(p.nm);
if (have && have.node.isConnected && (Date.now() - have.at < FRESH || siteBusy())) return Promise.resolve(have.node);
if (Q.jobs.has(p.nm)) return Q.jobs.get(p.nm);
if (have) { have.node.remove(); Q.nodes.delete(p.nm); }
const jobs = Q.jobs;
const job = (async () => {
if (!ahead) {
const ss = await (await sitePost('/store/order/check/valid/ss')).json();
if (!ss.result) { const e = new Error('session'); e.msg = oneLine((ss.msgTitle || '') + ' ' + (ss.msgText || '')); throw e; }
}
const g = (await findGroups(p.nm)).find((x) => x.nm === p.nm);
if (!g) throw new Error('none');
if (!jobs.has(p.nm)) throw new Error('old'); // 그 사이 화면을 닫음
$$('img', g.node).forEach((n) => n.remove());
if (!quickBox) { quickBox = el('div'); quickBox.id = 'omsmQuick'; quickBox.style.display = 'none'; $('#divItemList').append(quickBox); }
const node = document.adoptNode(g.node);
quickBox.append(node);
enhanceItems();
Q.nodes.set(p.nm, { node, at: Date.now() });
return node;
})().finally(() => { if (jobs.get(p.nm) === job) jobs.delete(p.nm); });
jobs.set(p.nm, job);
return job;
}
let syncQuick = () => {};
function openQuick() {
$$('.omsm-panel').forEach((n) => n.remove());
const btn = (cls, text, fn) => { const b = el('button', cls, text); b.type = 'button'; b.addEventListener('click', fn); return b; };
const cart = $('#btnCheckCart');
let conf = readQuick();
let setup = false;
const p = el('div', 'omsm-panel omsm-q');
p.setAttribute('role', 'dialog');
p.setAttribute('aria-label', '빠른 주문');
const top = el('div', 'top');
const locs = el('div', 'locs');
const setBtn = btn('', '설정', () => { if (setup) finish(); else openSetup('co'); });
top.append(locs, setBtn, btn('', '닫기', close));
const nav = el('div', 'nav');
const body = el('div', 'body');
const bar = el('div', 'omsm-bar');
const sbar = el('div', 'omsm-bar');
p.append(top, nav, body, bar, sbar);
document.body.append(p);
const prev = btn('step', '◀', () => step(-1));
prev.setAttribute('aria-label', '이전 제품');
const next = btn('step', '다음 ▶', () => step(1));
const total = btn('sum', '', () => whenIdle(cart, () => {
p.remove();
clearNodes();
cart.click();
const m = $('#modalCart');
quickBack = !!m && !m.classList.contains('modal_dp_none');
if (!quickBack) openQuick();
}));
bar.append(prev, total, next);
const mine = () => conf.lists[conf.loc].filter((x) => x.div === QDIV);
const coRank = (x) => { const i = conf.cos[conf.loc].indexOf(coOf(x)); return i < 0 ? 999 : i; };
const cmpCo = (a, b) => coRank(a) - coRank(b) || (a.co || '힣').localeCompare(b.co || '힣', 'ko');
const cmpKind = (a, b) => KINDS.indexOf(packOf(a)) - KINDS.indexOf(packOf(b));
const sorted = (f, g) => mine().map((x, i) => [x, i]).sort((m, n) => f(m[0], n[0]) || g(m[0], n[0]) || m[1] - n[1]).map((x) => x[0]);
const byCo = () => sorted(cmpCo, cmpKind);
const seq = () => (Q.co ? byCo() : sorted(cmpKind, cmpCo));
const inCo = () => seq().filter((x) => !Q.co || coOf(x) === Q.co);
const shown = () => inCo().filter((x) => packOf(x) === Q.kind);
const cosOf = () => Array.from(new Set(byCo().map(coOf)));
const kindsOf = () => KINDS.filter((k) => inCo().some((x) => packOf(x) === k));
function settle() {
const cos = cosOf();
if (Q.co === null || (Q.co && !cos.includes(Q.co))) Q.co = cos[0] || null;
const kinds = kindsOf();
if (!kinds.includes(Q.kind)) Q.kind = kinds[0] || '';
const list = shown();
Q.cur = list.find((x) => x.nm === (Q.cur || {}).nm) || list[0] || null;
}
const label = (x) => (nameKind(x.nm) === Q.kind ? x.nm.replace(/\s*\(\d+\s*P\)/i, '') : x.nm);
const save = () => writeQuick(conf);
function close() {
whenIdle(cart, () => {
p.remove();
syncQuick = () => {};
clearNodes();
if (!Q.changed) return;
Q.changed = false;
const g = $('#divItemList .item_group');
if (g) g.textContent = '';
$('#btnSrch').click();
});
}
function step(d) {
const list = seq();
const i = list.findIndex((x) => x.nm === (Q.cur || {}).nm);
const x = i < 0 ? null : list[i + d];
if (!x) return;
if (Q.co) Q.co = coOf(x);
Q.kind = packOf(x);
select(x);
}
function drawNav() {
locs.textContent = '';
LOCS.forEach((l) => locs.append(btn(conf.loc === l ? 'on' : '', l, () => { if (conf.loc === l) return; conf.loc = l; save(); Q.co = null; Q.cur = null; draw(); })));
setBtn.textContent = setup ? '완료' : '설정';
nav.textContent = '';
bar.style.display = setup ? 'none' : '';
sbar.style.display = setup ? '' : 'none';
if (setup) return;
const cos = cosOf();
const r1 = el('div', 'omsm-chips cos');
cos.concat(cos.length > 1 ? [''] : []).forEach((c) => r1.append(btn(Q.co === c ? 'on' : '', c || '전체', () => { Q.co = c; draw(); })));
const rk = el('div', 'kinds');
kindsOf().forEach((k) => rk.append(btn(Q.kind === k ? 'on' : '', k, () => { Q.kind = k; draw(); })));
const r2 = el('div', 'prods');
shown().forEach((x) => {
const have = Q.nodes.get(x.nm);
const n = have ? num(have.node.dataset.sumcartqt) : 0;
const b = btn(Q.cur && Q.cur.nm === x.nm ? 'on' : '', label(x) + (n ? ' · ' + n : ''), () => select(x));
b.classList.toggle('has', n > 0);
b.dataset.nm = x.nm;
b.dataset.t = label(x);
r2.append(b);
});
if (!cos.length) return;
const plus = btn('plus', '＋', () => openSetup('items', Q.co || coOf(Q.cur)));
plus.setAttribute('aria-label', '제품 넣고 빼기');
r2.append(plus);
nav.append(r1, rk, r2);
$$('.on', nav).forEach((b) => { b.parentNode.scrollLeft = b.offsetLeft - 60; b.parentNode.scrollTop = b.offsetTop - 40; });
}
async function select(x) {
Q.cur = x;
Q.tiles = [];
drawNav();
body.textContent = '';
p.scrollTop = 0;
const ready = Q.nodes.has(x.nm);
if (!ready) body.append(el('h3', '', x.nm), el('p', '', '불러오는 중이에요…'));
syncQuick();
let node;
try { node = await loadProduct(x, false); } catch (e) {
if (Q.cur !== x || !p.isConnected || e.message === 'old') return;
body.textContent = '';
body.append(el('h3', '', x.nm));
if (e.message === 'session') {
body.append(el('p', 'warn', (e.msg || '주문 화면이 끊겼어요.') + ' 다른 휴대폰이나 PC에서 주문 화면을 열면 이쪽이 끊겨요.'), btn('wide', '주문등록으로 가기', () => { location.href = '/store/order/main'; }));
} else if (e.message === 'none') body.append(el('p', 'warn', '이 이름의 제품을 찾지 못했어요. 단종됐거나 이름이 바뀌었을 수 있어요. 설정에서 다시 등록해 주세요.'));
else body.append(el('p', 'warn', '제품을 불러오지 못했어요. 인터넷 연결을 확인해 주세요.'), btn('wide', '다시 불러오기', () => select(x)));
return;
}
if (Q.cur !== x || !p.isConnected || setup) return;
board(x, node);
const list = seq();
const i = list.findIndex((y) => y.nm === x.nm);
for (const y of [list[i + 1], list[i - 1], list[i + 2]]) {
if (!y || Q.cur !== x || !p.isConnected) continue;
try { await loadProduct(y, true); } catch (e) {  }
}
}
function board(x, node) {
body.textContent = '';
Q.tiles = [];
body.append(el('h3', '', x.nm));
const parts = new Map();
$$('.sub_item_gp', node).forEach((it) => {
const v = (k) => { const h = $('.unit[data-k=' + k + '] h4', it); const t = h ? oneLine(h.textContent) : ''; return t === '-' ? '' : t; };
const key = [v('cyl') && '난시 ' + v('cyl'), v('axis') && '축 ' + v('axis')].filter(Boolean).join(' · ');
if (!parts.has(key)) parts.set(key, []);
parts.get(key).push({ it, sph: v('sph') || oneLine(($('.itemNm', it) || {}).textContent) });
});
parts.forEach((items, key) => {
if (key) body.append(el('h4', '', key));
const grid = el('div', 'grid');
items.forEach(({ it, sph }) => {
const up = $('button.up', it);
const down = $('button.down', it);
const input = $('input.orderQty2', it);
if (!up || !down || !input) return;
const stock = it.dataset.canordqt;
const out = up.classList.contains('must_disabled') || (!!stock && stock !== '-' && num(stock) <= 0);
const cell = el('div', 'cell' + (out ? ' out' : ''));
const t = { it, up, down, input, cell, qt: el('b', 'n'), tag: el('i', 'tag'), key: '' };
t.minus = btn('minus', '－', () => tap(t, -1));
t.minus.setAttribute('aria-label', sph + ' 1개 빼기');
t.main = btn('main', null, () => tap(t, 1));
t.main.disabled = out;
t.main.append(el('span', 'sph', sph), t.qt, t.tag);
t.stock = out ? '품절' : stock && stock !== '-' && num(stock) <= 20 ? '재고 ' + num(stock) : '';
cell.append(t.minus, t.main);
grid.append(cell);
Q.tiles.push(t);
});
body.append(grid);
});
if (!Q.tiles.length) body.append(el('p', 'warn', '주문할 수 있는 도수가 없어요.'));
syncQuick();
}
function qtyOf(t) {
const base = num(t.input.value);
if ((parseFloat(t.it.dataset.unitqt) || 0) > 1 || (parseFloat(t.it.dataset.minqt) || 0) > 1) return base;
return Math.max(0, queue.reduce((a, b) => a + (b === t.up ? 1 : b === t.down ? -1 : 0), base));
}
function tap(t, d) {
if (Q.stuck || swalOpen() || !t.it.isConnected || (d < 0 && qtyOf(t) <= 0)) return;
const b = d > 0 ? t.up : t.down;
if (b.classList.contains('must_disabled')) return;
Q.changed = true;
Q.last = t.it;
if (!queue.length && !b.disabled) b.click();
else {
queue.push(b);
if (!pumping) { pumping = true; waitStart = Date.now(); pump(); }
}
syncQuick();
watch();
}
let timer = null;
let since = 0;
let len = 0;
function watch() {
if (timer) return;
since = Date.now();
timer = setInterval(() => {
if (queue.length !== len) { len = queue.length; since = Date.now(); }
const busy = siteBusy();
Q.stuck = busy && Date.now() - since > 10000;
syncQuick();
if (!busy || !p.isConnected) { clearInterval(timer); timer = null; Q.stuck = false; syncQuick(); }
}, 80);
}
syncQuick = () => {
if (!p.isConnected || setup) return;
const busy = siteBusy();
Q.tiles.forEach((t) => {
const n = qtyOf(t);
const w = waitMap.get(t.it.dataset.cd);
const wait = busy && (t.it === Q.last || queue.includes(t.up) || queue.includes(t.down));
const tag = [t.stock, w ? '선' + w.n : ''].filter(Boolean).join(' ');
const key = n + '|' + wait + '|' + tag;
if (key === t.key) return;
t.key = key;
t.cell.classList.toggle('has', n > 0);
t.cell.classList.toggle('wait', wait);
t.qt.textContent = n > 0 ? n + '개' : '';
t.tag.textContent = tag;
t.main.setAttribute('aria-label', $('.sph', t.main).textContent + ' 1개 추가' + (n ? ', 지금 ' + n + '개' : '') + (w ? ', 선주문 ' + w.n + '개' : ''));
});
$$('.prods button', nav).forEach((b) => {
const have = Q.nodes.get(b.dataset.nm);
if (!have) return;
const n = num(have.node.dataset.sumcartqt);
const text = b.dataset.t + (n ? ' · ' + n : '');
if (b.textContent !== text) { b.textContent = text; b.classList.toggle('has', n > 0); }
});
const n = num(($('#totalQty') || {}).textContent);
const text = '담음 ' + n.toLocaleString() + '개 ' + (busy ? '저장 중…' : '확인');
if (total.textContent !== text) total.textContent = text;
total.disabled = n < 1;
const list = seq();
const i = list.findIndex((x) => x.nm === (Q.cur || {}).nm);
prev.disabled = i <= 0;
next.disabled = i < 0 || i >= list.length - 1;
const warn = $('.stuck', p);
if (Q.stuck && !warn) {
const s = el('div', 'stuck');
s.append(el('span', '', '저장이 확인되지 않아요. 새로고침한 뒤 담은 수량을 확인해 주세요.'), btn('', '새로고침', () => location.reload()));
p.append(s);
} else if (!Q.stuck && warn) warn.remove();
};
let addText = '';
let found = null;
let tab = PACKS[0];
let view = 'co'; // co 회사 고르기, items 제품 체크, more 순서·공유
let sCo = '';
function openSetup(v, co) { setup = true; go(v, co); }
function go(v, co) {
view = v;
if (co) sCo = co;
addText = '';
found = null;
draw();
}
function finish() {
setup = false;
if (Q.co !== '' && view === 'items' && cosOf().includes(sCo)) { if (Q.co !== sCo) Q.cur = null; Q.co = sCo; }
draw();
}
function recent() {
const m = new Map();
const type = '판매주문_' + DIVNAME[QDIV];
(pre ? pre.rows : []).forEach((o) => {
if (o.type !== type || o.k.startsWith('E:')) return;
const c = m.get(o.nm) || { nm: o.nm, co: o.co, n: 0 };
c.n += o.qt;
m.set(o.nm, c);
});
return Array.from(m.values()).sort((a, b) => b.n - a.n);
}
function drawSetup() {
const y = p.scrollTop;
body.textContent = '';
sbar.textContent = '';
const list = conf.lists[conf.loc];
const old = (nm) => list.find((x) => x.nm === nm && x.div === QDIV);
const inTab = (k) => mine().filter((x) => packOf(x) === k);
const again = () => { save(); drawSetup(); };
const goods = recent();
const coList = Array.from(new Set(goods.map(coOf).concat(cosOf())));
const cos = cosOf();
function put(c, k) {
const o = old(c.nm);
if (o) { o.kind = k; return; }
conf.cos[conf.loc] = Array.from(new Set(conf.cos[conf.loc].concat(cosOf(), coOf(c))));
list.push({ nm: c.nm, co: c.co, div: QDIV, kind: k });
}
const drop = (nm) => { const o = old(nm); if (o) list.splice(list.indexOf(o), 1); };
function tile(c, showCo) {
const o = old(c.nm);
const no = o ? mine().filter((x) => x.co === o.co && packOf(x) === packOf(o)).indexOf(o) + 1 : 0;
const b = btn('chk' + (o ? ' on' : ''), null, () => { if (o) drop(c.nm); else put(c, nameKind(c.nm)); again(); });
b.setAttribute('aria-pressed', String(!!o));
const t = el('span', 't', c.nm);
if (showCo) t.append(el('small', '', coOf(c) + (o ? ' · ' + packOf(o) : '')));
b.append(el('i', 'no', no ? String(no) : ''), t);
return b;
}
function askRow(c, showCo) {
const row = el('div', 'ask');
const t = el('div', '', c.nm);
if (showCo) t.append(el('small', '', coOf(c)));
row.append(t);
PACKS.forEach((k) => { const b = btn('', k, () => { put(c, k); again(); }); b.setAttribute('aria-label', c.nm + ' ' + k + '에 넣기'); row.append(b); });
if (old(c.nm)) { const x = btn('x', '✕', () => { drop(c.nm); again(); }); x.setAttribute('aria-label', c.nm + ' 빼기'); row.append(x); }
return row;
}
const asks = (c) => { const o = old(c.nm); return o ? packOf(o) === NONE : !nameKind(c.nm); };
function findPart() {
body.append(el('h3', '', '목록에 없는 제품 찾기'));
const f = el('div', 'find');
const q = el('input');
q.type = 'search';
q.placeholder = '제품 이름';
q.value = addText;
const run = async () => {
addText = q.value.trim();
found = null;
if (!addText) { drawSetup(); return; }
const word = addText;
b.disabled = true;
b.textContent = '찾는 중';
let got = null;
try { got = (await findGroups(word)).map((g) => ({ nm: g.nm, co: g.co })); } catch (e) { toast('찾지 못했어요. 인터넷 연결을 확인해 주세요.'); }
if (!p.isConnected || !setup || addText !== word) return;
found = got;
drawSetup();
};
q.addEventListener('keydown', (e) => { if (e.key === 'Enter') run(); });
const b = btn('', '찾기', run);
f.append(q, b);
body.append(f);
if (!found) return;
body.append(el('p', '', found.length ? found.length >= 10 ? '앞의 10개만 나와요. 안 보이면 이름을 더 자세히 적어 주세요.' : found.length + '개 찾았어요.' : '찾는 제품이 없어요.'));
const g = el('div', 'checks');
found.filter((c) => !asks(c)).forEach((c) => g.append(tile(c, true)));
body.append(g);
found.filter(asks).forEach((c) => body.append(askRow(c, true)));
}
function waiting() {
if (pre) return;
body.append(el('p', preErr ? 'warn' : '', preErr || '최근 주문한 제품을 불러오는 중이에요…'));
if (preErr) body.append(btn('wide', '다시 불러오기', () => { loadPre(true).then(() => { if (p.isConnected && setup) drawSetup(); }); drawSetup(); }));
}
if (view === 'co') {
body.append(el('h3', '', conf.loc + ' · 회사를 눌러 주세요'), el('p', '', '서랍에 있는 순서대로 누르고 제품을 체크해요. 처음 체크한 순서가 회사 순서가 돼요.'));
waiting();
const g = el('div', 'checks');
coList.forEach((c) => {
const n = mine().filter((x) => coOf(x) === c).length;
const none = inTab(NONE).filter((x) => coOf(x) === c).length;
const b = btn('chk' + (n ? ' on' : ''), null, () => go('items', c));
const t = el('span', 't', c);
t.append(el('small', '', (n ? n + '개 체크함' : '아직 없음') + (none ? ' · 미정 ' + none : '')));
b.append(el('i', 'no', n ? String(cos.indexOf(c) + 1) : ''), t);
g.append(b);
});
body.append(g);
findPart();
body.append(btn('wide sub', '더보기 · 순서 바꾸기, 설정 보내기·받기', () => go('more')));
sbar.append(btn('sum', '완료', finish));
} else if (view === 'items') {
const all = goods.filter((c) => coOf(c) === sCo);
mine().forEach((x) => { if (coOf(x) === sCo && !all.some((c) => c.nm === x.nm)) all.push({ nm: x.nm, co: x.co }); });
body.append(el('h3', '', conf.loc + ' · ' + sCo), el('p', '', '서랍에 있는 제품을 순서대로 눌러 주세요. 번호 순서대로 나와요.'));
waiting();
PACKS.forEach((k) => {
const part = all.filter((c) => !asks(c) && (old(c.nm) ? packOf(old(c.nm)) : nameKind(c.nm)) === k);
if (!part.length) return;
const rest = part.filter((c) => !old(c.nm));
const h = el('div', 'sec');
h.append(el('b', '', k), btn('', rest.length ? '모두 체크' : '모두 빼기', () => {
if (rest.length) rest.forEach((c) => put(c, k));
else if (confirm(sCo + ' ' + k + ' 제품 ' + part.length + '개를 모두 뺄까요?')) part.forEach((c) => drop(c.nm));
again();
}));
const g = el('div', 'checks');
part.forEach((c) => g.append(tile(c)));
body.append(h, g);
});
const ask = all.filter(asks);
if (ask.length) {
const h = el('div', 'sec');
h.append(el('b', '', '어디에 넣을까요?'));
body.append(h, el('p', '', '이름에 10P·20P·2P가 없는 제품이에요. 서랍에 있으면 넣을 탭을 눌러 주세요.'));
ask.forEach((c) => body.append(askRow(c)));
}
findPart();
const nextCo = coList[coList.indexOf(sCo) + 1];
sbar.append(btn('step', '회사 목록', () => go('co')), nextCo ? btn('sum', '다음 · ' + nextCo + ' ▶', () => go('items', nextCo)) : btn('sum', '완료', finish));
} else {
morePart();
sharePart();
sbar.append(btn('sum', '돌아가기', () => go('co')));
}
p.scrollTop = y;
function morePart() {
if (tab === NONE && !inTab(NONE).length) tab = PACKS[0];
if (!mine().length) return;
if (cos.length > 1) {
body.append(el('h3', '', conf.loc + ' · 회사 순서'));
cos.forEach((c, i) => {
const move = (d) => {
const full = conf.cos[conf.loc].concat(cos.filter((o) => !conf.cos[conf.loc].includes(o)));
const a = full.indexOf(c);
const b = full.indexOf(cos[i + d]);
[full[a], full[b]] = [full[b], full[a]];
conf.cos[conf.loc] = full;
again();
};
const row = el('div', 'row');
const up = btn('mini', '▲', () => move(-1));
const down = btn('mini', '▼', () => move(1));
up.disabled = i === 0;
down.disabled = i === cos.length - 1;
up.setAttribute('aria-label', c + ' 앞으로');
down.setAttribute('aria-label', c + ' 뒤로');
row.append(el('div', '', (i + 1) + '. ' + c), up, down);
body.append(row);
});
}
body.append(el('h3', '', conf.loc + ' · 제품 순서와 탭'));
const tabRow = el('div', 'kinds');
PACKS.concat(inTab(NONE).length ? NONE : []).forEach((k) => {
const b = btn(tab === k ? 'on' : '', k + ' ' + inTab(k).length, () => { tab = k; drawSetup(); });
if (k === NONE) b.classList.add('none');
tabRow.append(b);
});
body.append(tabRow);
let head = '';
byCo().filter((x) => packOf(x) === tab).forEach((x) => {
const h = coOf(x);
if (h !== head) { head = h; body.append(el('h4', '', h)); }
const row = el('div', 'row');
const ks = el('select', 'kind');
ks.setAttribute('aria-label', x.nm + ' 탭');
(tab === NONE ? KINDS : PACKS).forEach((k) => ks.append(new Option(k, k)));
ks.value = packOf(x);
ks.addEventListener('change', () => { keepKind(x, ks.value); again(); });
const same = mine().filter((o) => o.co === x.co && packOf(o) === packOf(x));
const up = btn('mini', '▲', () => {
const a = list.indexOf(same[same.indexOf(x) - 1]);
list.splice(list.indexOf(x), 1);
list.splice(a, 0, x);
again();
});
up.disabled = same.indexOf(x) === 0;
up.setAttribute('aria-label', x.nm + ' 위로');
row.append(el('div', '', x.nm), ks, up);
body.append(row);
});
}
function sharePart() {
body.append(el('h3', '', '다른 쌤과 설정 나누기'), el('p', '', '한 명이 설정한 뒤 보내면, 받은 쌤은 그 글을 복사해서 "설정 받기"에 붙여넣으면 돼요. 나중에 목록을 바꾸면 다시 보내야 해요.'));
const share = el('div', 'share');
const area = el('textarea');
area.setAttribute('aria-label', '설정 글');
const tools = el('div', 'find');
const send = btn('', '설정 보내기', () => {
area.value = quickText(conf);
area.readOnly = true;
tools.textContent = '';
if (navigator.share) tools.append(btn('', '카톡 등으로 보내기', () => { navigator.share({ text: area.value }).catch((e) => { if (e.name !== 'AbortError') toast('보내기를 열지 못했어요. 복사를 눌러 주세요.'); }); }));
tools.append(btn('', '복사', async () => {
try { await navigator.clipboard.writeText(area.value); toast('복사했어요. 카카오톡에 붙여넣어 주세요.'); } catch (e) { area.focus(); area.select(); toast('글을 길게 눌러 직접 복사해 주세요.'); }
}));
share.append(area, tools);
});
send.disabled = !LOCS.some((l) => conf.lists[l].length);
const take = btn('', '설정 받기', () => {
area.value = '';
area.readOnly = false;
area.placeholder = '받은 글 전체를 여기에 붙여넣어 주세요';
tools.textContent = '';
tools.append(btn('', '적용', () => {
const got = parseQuick(area.value);
if (!got) { toast('빠른주문 설정 글이 아니에요. "[OMS 빠른주문 설정]"부터 끝까지 복사해 주세요.'); return; }
const names = Object.keys(got.lists).filter((l) => got.lists[l].length);
if (!confirm(names.map((l) => l + ' ' + got.lists[l].length + '개').join(', ') + '를 받을까요?\n이 휴대폰의 ' + names.join('·') + ' 목록은 받은 것으로 바뀌어요.')) return;
const next = readQuick();
names.forEach((l) => { next.lists[l] = got.lists[l]; next.cos[l] = got.cos[l] || []; });
if (!writeQuick(next)) return;
conf = next;
Q.cur = null;
Q.co = null;
setup = false;
draw();
toast('설정을 받았어요.');
}));
share.append(area, tools);
});
const two = el('div', 'find');
two.append(send, take);
share.append(two);
body.append(share);
}
}
function draw() {
Q.tiles = [];
settle();
drawNav();
if (setup) {
p.scrollTop = 0;
drawSetup();
if (!pre) loadPre(false).then(() => { if (p.isConnected && setup) drawSetup(); });
return;
}
if (Q.cur) { select(Q.cur); return; }
body.textContent = '';
body.append(el('h3', '', conf.loc + '에 등록한 제품이 없어요'), el('p', '', '자주 주문하는 제품을 한 번만 등록하면 검색 없이 바로 주문할 수 있어요. 다른 쌤이 보낸 설정도 여기서 받을 수 있어요.'), btn('wide', '제품 등록하기', () => openSetup('co')), btn('wide sub', '다른 쌤 설정 받기', () => openSetup('more')));
syncQuick();
}
draw();
}
const FAV = 'omsm-fav';
function loadFav() {
try {
const v = JSON.parse(localStorage.getItem(FAV));
if (Array.isArray(v)) return v;
} catch (e) {  }
return ['비비링', '글로이티어', '클래시'];
}
function saveFav(v) { try { localStorage.setItem(FAV, JSON.stringify(v)); } catch (e) {  } }
let tabs;
function search(text) {
$('#srchTxt').value = text;
whenIdle($('#btnSrch'), () => $('#btnSrch').click());
}
function buildFav() {
const row = el('div', 'omsm-chips');
const render = () => {
row.textContent = '';
loadFav().forEach((name) => {
const b = el('button', 'fav', row.classList.contains('edit') ? name + ' ✕' : name);
b.type = 'button';
b.addEventListener('click', () => {
if (row.classList.contains('edit')) { saveFav(loadFav().filter((x) => x !== name)); render(); } else search(name);
});
row.append(b);
});
const add = el('button', 'sub', '＋ 검색어 추가');
add.type = 'button';
add.addEventListener('click', () => {
const t = $('#srchTxt').value.trim();
if (!t) { toast('상품명을 먼저 입력한 뒤 눌러 주세요.'); return; }
const list = loadFav();
if (!list.includes(t)) saveFav(list.concat(t));
render();
});
const edit = el('button', 'sub', row.classList.contains('edit') ? '완료' : '편집');
edit.type = 'button';
edit.addEventListener('click', () => { row.classList.toggle('edit'); render(); });
row.append(add, edit);
};
render();
return row;
}
const isOpen = (g) => { const s = $('.sub_item_gp', g); return !!s && !s.classList.contains('dp_none_important'); };
const toggle = (g) => { const t = $(':scope > .title', g); if (t) t.click(); };
function showGroup(g) {
$$('#divItemList .item_group .stv_group_title').forEach((x) => { if (x !== g && isOpen(x)) toggle(x); });
if (!isOpen(g)) toggle(g);
g.scrollIntoView({ block: 'start' });
renderTabs();
}
let tabKey = '';
function renderTabs() {
if (!tabs) return;
const groups = $$('#divItemList .item_group .stv_group_title');
const key = groups.map((g) => g.dataset.itemgroupcd + isOpen(g) + g.dataset.sumcartqt).join('|');
if (key === tabKey) return;
tabKey = key;
const left = tabs.scrollLeft;
tabs.textContent = '';
groups.forEach((g) => {
const n = num(g.dataset.sumcartqt);
const b = el('button', isOpen(g) ? 'on' : '', $('.title h4', g).textContent.trim() + (n ? ' · ' + n : ''));
b.type = 'button';
b.classList.toggle('has', n > 0);
b.addEventListener('click', () => showGroup(g));
tabs.append(b);
});
tabs.scrollLeft = left;
}
function buildOrder() {
const list = $('#divItemList');
const form = $('#formSrch');
if (!list || !form || !$('#srchTxt')) return;
document.body.classList.add('omsm-order');
$('#srchTxt').setAttribute('enterkeyhint', 'search');
const qtySel = $('select[name="srchInQtyCd"]');
if (qtySel) {
const q = el('select', 'omsm-inqty');
q.setAttribute('aria-label', '입수량');
Array.from(qtySel.options).forEach((o) => q.append(new Option(o.value ? o.text.trim() : '입수량 전체', o.value)));
q.value = qtySel.value;
q.classList.toggle('on', !!q.value);
q.addEventListener('change', () => {
qtySel.value = q.value;
q.classList.toggle('on', !!q.value);
whenIdle($('#btnSrch'), () => $('#btnSrch').click());
});
form.append(q);
}
form.after(buildFav());
if (QDIV && $('#btnCheckCart')) {
const qb = el('button', 'omsm-quickbtn', '⚡ 빠른 주문');
qb.type = 'button';
qb.addEventListener('click', () => whenIdle($('#btnCheckCart'), openQuick));
form.before(qb);
}
form.parentNode.style.setProperty('flex-direction', 'column');
tabs = el('div', 'omsm-chips omsm-tabs');
list.before(tabs);
const cart = $('#btnCheckCart');
if (cart) {
const bar = el('div', 'omsm-bar');
const label = el('span');
const count = el('b', '', '0');
label.append('담음 ', count, '개');
const go = el('button', '', '주문 확인');
go.type = 'button';
go.addEventListener('click', () => whenIdle(cart, () => cart.click()));
preBtn = el('button', 'pre', '선주문 …');
preBtn.type = 'button';
preBtn.addEventListener('click', openPre);
bar.append(label, preBtn, go);
loadPre(false).then(paintPre);
document.body.append(bar);
const total = $('#totalQty');
const sync = () => { const n = num(total && total.textContent); count.textContent = n.toLocaleString(); go.disabled = n < 1; };
sync();
if (total) new MutationObserver(sync).observe(total, { childList: true, characterData: true, subtree: true });
}
bindQueue();
}
let lastFirst = null;
function refresh() {
enhanceTables();
enhanceItems();
paintPre();
syncQuick();
if (quickBack && $('#modalCart').classList.contains('modal_dp_none')) { quickBack = false; Q.changed = true; openQuick(); }
if (!tabs) return;
const groups = $$('#divItemList .item_group .stv_group_title');
if (groups[0] !== lastFirst) {
lastFirst = groups[0];
if (groups.length === 1 && !isOpen(groups[0])) toggle(groups[0]);
}
renderTabs();
}
buildHeader();
buildOrder();
refresh();
let scheduled = false;
new MutationObserver(() => {
if (scheduled) return;
scheduled = true;
setTimeout(() => { scheduled = false; refresh(); }, 60);
}).observe(document.body, { childList: true, subtree: true, attributes: true, attributeFilter: ['data-cartqt', 'data-sumcartqt', 'class'] });
})();
