import React, { useState, useEffect, useMemo, useRef } from "react";
import {
  Search, SlidersHorizontal, Plus, ChevronLeft, Star, X, Pencil, Trash2,
  Camera, Image as ImageIcon, Check, Settings2, Layers, RotateCcw,
  ChevronDown, BookOpen, BarChart3, LayoutGrid, List, Wallet, Trophy, User,
  Heart, Bookmark, Tag, Calendar,
} from "lucide-react";

/* =========================================================================
   ชั้นหนังสือของฉัน — Reading Portfolio (demo)
   ========================================================================= */

const CSS = `
@import url('https://fonts.googleapis.com/css2?family=Trirong:wght@400;500;600;700&family=Bai+Jamjuree:wght@400;500;600;700&display=swap');

:root{
  --paper:#F2ECE0; --surface:#FCFAF4; --surface2:#F6F0E4;
  --ink:#2B2724; --ink-soft:#74695C; --ink-faint:#A99D8C;
  --line:#E3D8C5; --line-soft:#EDE5D6;
  --accent:#BB4D2A; --accent-deep:#8c3417;
  --gold:#D8A33C; --gold-empty:#D5CAB4;
  --manga:#BB4D2A; --novel:#2F6E7A; --general:#6E7B4F;
  --queue:#6B6FB0; --reading:#2F6E7A; --finished:#4F7D4A; --dropped:#9A8E7E;
  --shadow:0 8px 24px -12px rgba(60,40,20,.35);
}
*{box-sizing:border-box;-webkit-tap-highlight-color:transparent}
html,body,#root{margin:0;padding:0}
.bp-root{
  --maxw:520px;
  font-family:'Bai Jamjuree',sans-serif; color:var(--ink);
  background:
    radial-gradient(120% 60% at 50% -10%, #F7F1E6 0%, rgba(247,241,230,0) 60%),
    var(--paper);
  min-height:100vh; max-width:var(--maxw); margin:0 auto; position:relative;
  padding-bottom:140px; overflow-x:hidden;
}
@media(min-width:760px){.bp-root{--maxw:780px}}
@media(min-width:1080px){.bp-root{--maxw:1040px}}
.bp-serif{font-family:'Trirong',serif}

/* ---- header ---- */
.bp-head{position:sticky;top:0;z-index:30;background:rgba(242,236,224,.86);
  backdrop-filter:blur(10px);border-bottom:1px solid var(--line);padding:14px 16px 10px}
.bp-head-row{display:flex;align-items:center;justify-content:space-between;gap:10px}
.bp-brand{font-family:'Trirong',serif;font-weight:700;font-size:23px;letter-spacing:.2px;line-height:1}
.bp-brand small{display:block;font-family:'Bai Jamjuree';font-weight:500;font-size:10.5px;
  letter-spacing:2.5px;text-transform:uppercase;color:var(--accent);margin-top:3px}
.bp-iconbtn{width:40px;height:40px;border-radius:13px;border:1px solid var(--line);
  background:var(--surface);display:flex;align-items:center;justify-content:center;color:var(--ink);
  cursor:pointer;transition:.15s;flex:none}
.bp-iconbtn:active{transform:scale(.92);background:var(--surface2)}

.bp-stats{display:flex;gap:14px;align-items:baseline;margin-top:12px;flex-wrap:wrap}
.bp-stat-big{font-family:'Trirong',serif;font-weight:600;font-size:15px}
.bp-stat-big b{font-size:20px}
.bp-typecount{font-size:12px;color:var(--ink-soft);display:flex;gap:5px;align-items:center}
.bp-dot{width:8px;height:8px;border-radius:50%;display:inline-block}

/* ---- search row ---- */
.bp-srow{display:flex;gap:8px;margin-top:12px}
.bp-search{flex:1;display:flex;align-items:center;gap:8px;background:var(--surface);
  border:1px solid var(--line);border-radius:13px;padding:0 12px;height:44px}
.bp-search input{border:0;background:transparent;outline:0;font-family:'Bai Jamjuree';
  font-size:15px;width:100%;color:var(--ink)}
.bp-search input::placeholder{color:var(--ink-faint)}
.bp-filterbtn{height:44px;padding:0 14px;border-radius:13px;border:1px solid var(--line);
  background:var(--surface);display:flex;align-items:center;gap:7px;font-family:'Bai Jamjuree';
  font-weight:500;font-size:14px;color:var(--ink);cursor:pointer;position:relative;flex:none}
.bp-filterbtn.on{background:var(--accent);border-color:var(--accent);color:#fff}
.bp-fcount{position:absolute;top:-7px;right:-7px;background:var(--accent-deep);color:#fff;
  font-size:11px;font-weight:600;min-width:19px;height:19px;border-radius:10px;
  display:flex;align-items:center;justify-content:center;padding:0 5px;border:2px solid var(--paper)}

/* ---- content ---- */
.bp-body{padding:18px 16px 0}
.bp-section{margin-bottom:26px}
.bp-sec-head{display:flex;align-items:center;gap:9px;margin-bottom:13px}
.bp-sec-bar{width:4px;height:18px;border-radius:3px}
.bp-sec-title{font-family:'Trirong',serif;font-weight:600;font-size:18px}
.bp-sec-n{font-size:12px;color:var(--ink-faint);margin-left:2px}
.bp-seemore{display:inline-flex;align-items:center;gap:6px;cursor:pointer;
  background:linear-gradient(180deg,var(--surface),var(--surface2));border:1px solid var(--line);
  border-radius:20px;padding:5px 11px 5px 12px;font-family:'Bai Jamjuree';font-weight:600;font-size:12.5px;
  color:var(--accent);transition:.15s;box-shadow:0 2px 6px -4px rgba(140,52,23,.4)}
.bp-seemore:active{transform:scale(.94)}
.bp-seemore .bp-seemore-n{font-size:11px;color:var(--ink-soft);font-weight:600;
  background:var(--paper);border-radius:10px;padding:1px 7px}
.bp-seemore svg{transition:transform .22s}

.bp-grid{display:grid;gap:16px 12px}

.bp-card{cursor:pointer;display:flex;flex-direction:column;gap:7px;animation:bpUp .4s both}
.bp-cover-wrap{position:relative}
.bp-cover{position:relative;width:100%;aspect-ratio:2/2.95;border-radius:9px;overflow:hidden;
  box-shadow:var(--shadow);border:1px solid rgba(0,0,0,.06);transition:transform .18s}
.bp-card:active .bp-cover{transform:translateY(-2px) scale(.985)}
.bp-cover img{width:100%;height:100%;object-fit:cover;display:block}
.bp-cover-ph{width:100%;height:100%;display:flex;align-items:center;justify-content:center;
  padding:10px;text-align:center}
.bp-cover-ph span{font-family:'Trirong',serif;font-weight:600;color:rgba(255,255,255,.96);
  font-size:13px;line-height:1.32;text-shadow:0 1px 6px rgba(0,0,0,.3)}
.bp-cover-ph::after{content:"";position:absolute;inset:0;
  background:radial-gradient(80% 50% at 30% 12%, rgba(255,255,255,.22), rgba(255,255,255,0) 60%)}

/* series stacked look */
.bp-stack::before,.bp-stack::after{content:"";position:absolute;inset:0;border-radius:9px;
  background:var(--surface2);border:1px solid rgba(0,0,0,.06);box-shadow:var(--shadow)}
.bp-stack::before{transform:translate(7px,7px);z-index:-2;filter:brightness(.93)}
.bp-stack::after{transform:translate(3.5px,3.5px);z-index:-1;filter:brightness(.97)}
.bp-stack{z-index:1}
.bp-vbadge{position:absolute;top:7px;left:7px;background:rgba(43,39,36,.82);color:#fff;
  font-size:10.5px;font-weight:600;padding:3px 8px;border-radius:20px;backdrop-filter:blur(4px);
  display:flex;align-items:center;gap:4px}
.bp-status-pill{position:absolute;bottom:7px;right:7px;font-size:10px;font-weight:600;
  padding:3px 8px;border-radius:20px;color:#fff;letter-spacing:.2px}

.bp-card-title{font-family:'Bai Jamjuree';font-weight:600;font-size:12.5px;line-height:1.28;
  color:var(--ink);display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden}
.bp-card-meta{display:flex;align-items:center;gap:6px}
.bp-typechip{font-size:9.5px;font-weight:600;padding:1.5px 7px;border-radius:20px;
  color:#fff;letter-spacing:.3px;flex:none}
.bp-card-score{display:flex;align-items:center;gap:4px;margin-top:1px}
.bp-card-score .bp-num{font-size:11px;color:var(--ink-soft);font-weight:600}

/* stars */
.bp-stars{display:inline-flex;gap:1.5px;line-height:0}
.bp-star{position:relative;display:inline-block;line-height:0}
.bp-star-fg{position:absolute;top:0;left:0;height:100%;overflow:hidden;line-height:0}

/* ---- buttons ---- */
.bp-btn{border:0;border-radius:13px;font-family:'Bai Jamjuree';font-weight:600;font-size:15px;
  padding:13px 16px;cursor:pointer;transition:.15s;display:flex;align-items:center;justify-content:center;gap:8px}
.bp-btn:active{transform:scale(.97)}
.bp-btn-primary{background:var(--accent);color:#fff}
.bp-btn-ghost{background:var(--surface);color:var(--ink);border:1px solid var(--line)}
.bp-btn-danger{background:#fff;color:#b23b22;border:1px solid #e9c4ba}
.bp-fab-wrap{position:fixed;left:0;right:0;bottom:0;z-index:44;max-width:var(--maxw);margin:0 auto;
  padding:0 16px 80px;display:flex;justify-content:center;pointer-events:none}
.bp-fab-wrap>button{pointer-events:auto}
@media(min-width:560px){.bp-fab-wrap{justify-content:flex-end;padding:0 24px 82px}}
.bp-fab{background:var(--accent);color:#fff;border:0;border-radius:18px;height:54px;padding:0 26px;
  display:flex;align-items:center;gap:9px;font-family:'Bai Jamjuree';font-weight:600;font-size:15.5px;
  box-shadow:0 14px 30px -10px rgba(140,52,23,.6);cursor:pointer;transition:transform .15s}
.bp-fab:active{transform:scale(.96)}

/* ---- full screen views ---- */
.bp-screen{position:fixed;inset:0;z-index:50;background:var(--paper);max-width:520px;margin:0 auto;
  overflow-y:auto;animation:bpSlide .26s ease both;padding-bottom:40px}
.bp-screen-head{position:sticky;top:0;z-index:5;background:rgba(242,236,224,.9);backdrop-filter:blur(10px);
  border-bottom:1px solid var(--line);padding:12px 14px;display:flex;align-items:center;gap:10px}
.bp-back{display:flex;align-items:center;gap:3px;background:none;border:0;font-family:'Bai Jamjuree';
  font-weight:500;font-size:15px;color:var(--ink);cursor:pointer;padding:6px 4px;margin-left:-4px}
.bp-screen-title{font-family:'Trirong',serif;font-weight:600;font-size:17px;flex:1;
  white-space:nowrap;overflow:hidden;text-overflow:ellipsis}

/* ---- form ---- */
.bp-form{padding:18px 16px}
.bp-field{margin-bottom:20px}
.bp-label{display:block;font-weight:600;font-size:13px;color:var(--ink);margin-bottom:8px}
.bp-label .bp-req{color:var(--accent)}
.bp-sub{font-weight:400;font-size:11.5px;color:var(--ink-faint);margin-left:6px}
.bp-input,.bp-textarea,.bp-select{width:100%;border:1px solid var(--line);background:var(--surface);
  border-radius:12px;padding:12px 13px;font-family:'Bai Jamjuree';font-size:15px;color:var(--ink);outline:0;transition:.15s}
.bp-input:focus,.bp-textarea:focus,.bp-select:focus{border-color:var(--accent);background:#fff}
.bp-textarea{min-height:66px;resize:vertical;line-height:1.5}
.bp-select{appearance:none;background-image:none}
.bp-selwrap{position:relative}
.bp-selwrap svg{position:absolute;right:12px;top:50%;transform:translateY(-50%);pointer-events:none;color:var(--ink-soft)}

/* segmented */
.bp-seg{display:flex;background:var(--surface2);border:1px solid var(--line);border-radius:13px;padding:4px;gap:4px}
.bp-seg button{flex:1;border:0;background:transparent;font-family:'Bai Jamjuree';font-weight:600;
  font-size:13.5px;padding:9px 4px;border-radius:9px;color:var(--ink-soft);cursor:pointer;transition:.15s}
.bp-seg button.on{background:#fff;color:var(--ink);box-shadow:0 2px 6px -2px rgba(0,0,0,.18)}
.bp-seg.type button.on[data-t="manga"]{color:var(--manga)}
.bp-seg.type button.on[data-t="novel"]{color:var(--novel)}
.bp-seg.type button.on[data-t="general"]{color:var(--general)}

/* genre chips */
.bp-chips{display:flex;flex-wrap:wrap;gap:8px}
.bp-chip{border:1px solid var(--line);background:var(--surface);border-radius:20px;
  padding:7px 13px;font-family:'Bai Jamjuree';font-size:13px;font-weight:500;color:var(--ink-soft);
  cursor:pointer;transition:.12s;display:flex;align-items:center;gap:5px}
.bp-chip:active{transform:scale(.95)}
.bp-chip.on{background:var(--accent);border-color:var(--accent);color:#fff;font-weight:600}
.bp-chip-add{border-style:dashed;color:var(--accent);border-color:var(--accent)}

/* cover picker */
.bp-coverpick{display:flex;gap:14px;align-items:flex-start}
.bp-coverprev{width:96px;aspect-ratio:2/2.95;border-radius:11px;overflow:hidden;flex:none;
  border:1px solid var(--line);background:var(--surface2);position:relative}
.bp-coverprev img{width:100%;height:100%;object-fit:cover}
.bp-coverprev .bp-cover-ph span{font-size:11px}
.bp-cover-actions{display:flex;flex-direction:column;gap:8px;flex:1;padding-top:2px}
.bp-cover-rm{font-size:12.5px;color:#b23b22;background:none;border:0;cursor:pointer;text-align:left;padding:2px 0;font-family:'Bai Jamjuree';font-weight:500}

/* aspect scoring block (form) */
.bp-aspect{background:var(--surface);border:1px solid var(--line-soft);border-radius:14px;
  padding:14px;margin-bottom:12px}
.bp-aspect-head{display:flex;justify-content:space-between;align-items:flex-start;gap:10px;margin-bottom:10px}
.bp-aspect-name{font-weight:600;font-size:14px}
.bp-aspect-th{font-size:11.5px;color:var(--ink-faint);font-weight:400;margin-top:1px}
.bp-starinput{display:flex;align-items:center;gap:10px;margin-bottom:9px;flex-wrap:wrap}
.bp-starcells{display:flex;gap:3px}
.bp-starcell{position:relative;width:30px;height:30px;cursor:pointer}
.bp-half{position:absolute;top:0;width:50%;height:100%;border:0;background:transparent;cursor:pointer;padding:0;z-index:2}
.bp-half.left{left:0}.bp-half.right{right:0}
.bp-scorenum{font-weight:700;font-size:14px;color:var(--ink);min-width:42px}
.bp-clear{font-size:11px;color:var(--ink-faint);background:none;border:0;cursor:pointer;font-family:'Bai Jamjuree';text-decoration:underline}
.bp-scorefield{display:flex;align-items:center;gap:14px;margin-bottom:11px;flex-wrap:wrap}
.bp-scorenum-wrap{display:flex;align-items:center;gap:7px}
.bp-scoreinput{width:80px;text-align:center;border:1px solid var(--line);background:#fff;border-radius:12px;
  padding:9px 8px;font-family:'Trirong',serif;font-weight:700;font-size:21px;color:var(--ink);outline:0;transition:.15s}
.bp-scoreinput:focus{border-color:var(--accent);box-shadow:0 0 0 3px rgba(187,77,42,.12)}
.bp-scoreinput::placeholder{color:var(--ink-faint);font-weight:500}
.bp-scoremax{font-size:13px;color:var(--ink-faint);font-weight:500}

/* ---- detail ---- */
.bp-detail-top{display:flex;gap:16px;padding:20px 16px 8px}
.bp-detail-cover{width:120px;aspect-ratio:2/2.95;border-radius:11px;overflow:hidden;flex:none;
  box-shadow:var(--shadow);border:1px solid rgba(0,0,0,.07)}
.bp-detail-cover img{width:100%;height:100%;object-fit:cover}
.bp-detail-info{flex:1;min-width:0;display:flex;flex-direction:column}
.bp-detail-title{font-family:'Trirong',serif;font-weight:700;font-size:22px;line-height:1.18;margin-bottom:8px}
.bp-detail-series{font-size:12.5px;color:var(--ink-soft);margin-bottom:10px}
.bp-detail-series b{color:var(--accent);font-weight:600}
.bp-meta-line{display:flex;flex-wrap:wrap;gap:7px;margin-top:auto}
.bp-meta-tag{font-size:11.5px;color:var(--ink-soft);background:var(--surface);border:1px solid var(--line);
  border-radius:9px;padding:5px 9px;display:flex;align-items:center;gap:5px}

.bp-overall{margin:16px 16px 6px;background:linear-gradient(135deg,#fff,var(--surface2));
  border:1px solid var(--line);border-radius:16px;padding:16px 18px;display:flex;align-items:center;justify-content:space-between}
.bp-overall-l .bp-ol-label{font-size:12px;color:var(--ink-soft);font-weight:500;margin-bottom:5px}
.bp-overall-l .bp-ol-num{font-family:'Trirong',serif;font-weight:700;font-size:30px;line-height:1}
.bp-overall-l .bp-ol-num small{font-size:15px;color:var(--ink-faint);font-weight:500}

.bp-block-title{font-family:'Trirong',serif;font-weight:600;font-size:16px;margin:22px 16px 10px;
  display:flex;align-items:center;gap:8px}
.bp-detail-aspect{margin:0 16px 10px;background:var(--surface);border:1px solid var(--line-soft);
  border-radius:14px;padding:14px}
.bp-da-head{display:flex;justify-content:space-between;align-items:center;gap:10px;margin-bottom:8px}
.bp-da-name{font-weight:600;font-size:14px}.bp-da-th{font-size:11.5px;color:var(--ink-faint);margin-top:1px}
.bp-da-score{display:flex;align-items:center;gap:7px}.bp-da-score .bp-num{font-weight:700;font-size:14px}
.bp-da-comment{font-size:13.5px;color:var(--ink-soft);line-height:1.55;border-left:3px solid var(--line);
  padding-left:11px;margin-top:8px;font-style:italic}
.bp-da-empty{font-size:12.5px;color:var(--ink-faint);margin-top:4px}
.bp-detail-genres{margin:6px 16px 0}
.bp-note-card{margin:0 16px;background:linear-gradient(135deg,#fff,var(--surface2));border:1px solid var(--line);
  border-radius:14px;padding:14px 16px;font-size:14px;line-height:1.62;color:var(--ink);white-space:pre-wrap}
.bp-detail-actions{display:flex;gap:10px;margin:26px 16px 10px}
.bp-detail-actions .bp-btn{flex:1}

/* series view rows */
.bp-vol-row{display:flex;align-items:center;gap:13px;padding:12px 16px;border-bottom:1px solid var(--line-soft);cursor:pointer}
.bp-vol-row:active{background:var(--surface2)}
.bp-vol-thumb{width:46px;aspect-ratio:2/2.9;border-radius:7px;overflow:hidden;flex:none;
  box-shadow:0 4px 10px -6px rgba(0,0,0,.4);border:1px solid rgba(0,0,0,.06)}
.bp-vol-thumb img{width:100%;height:100%;object-fit:cover}
.bp-vol-thumb .bp-cover-ph span{font-size:8.5px}
.bp-vol-mid{flex:1;min-width:0}
.bp-vol-no{font-weight:600;font-size:14px}
.bp-vol-sub{font-size:11.5px;color:var(--ink-faint);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.bp-vol-right{text-align:right}

/* ---- sheet ---- */
.bp-backdrop{position:fixed;inset:0;background:rgba(40,30,20,.4);z-index:60;animation:bpFade .2s both}
.bp-sheet{position:fixed;left:0;right:0;bottom:0;z-index:61;max-width:520px;margin:0 auto;
  background:var(--paper);border-radius:22px 22px 0 0;max-height:90vh;overflow-y:auto;
  animation:bpSheet .3s cubic-bezier(.2,.8,.2,1) both;box-shadow:0 -10px 40px -10px rgba(0,0,0,.4)}
.bp-sheet-grip{width:40px;height:4px;border-radius:3px;background:var(--line);margin:10px auto 4px}
.bp-sheet-head{display:flex;align-items:center;justify-content:space-between;padding:6px 18px 14px;
  position:sticky;top:0;background:var(--paper);z-index:2;border-bottom:1px solid var(--line-soft)}
.bp-sheet-title{font-family:'Trirong',serif;font-weight:600;font-size:18px}
.bp-sheet-body{padding:16px 18px 24px}
.bp-sheet-foot{position:sticky;bottom:0;background:var(--paper);border-top:1px solid var(--line);
  padding:12px 18px;display:flex;gap:10px}
.bp-sheet-foot .bp-btn{flex:1}

.bp-range{display:flex;align-items:center;gap:10px}
.bp-range input{flex:1}
.bp-range span{color:var(--ink-faint);font-size:13px}
.bp-preset{display:flex;gap:7px;flex-wrap:wrap;margin-top:9px}
.bp-mini{font-size:12px;font-weight:500;border:1px solid var(--line);background:var(--surface);
  border-radius:9px;padding:6px 10px;cursor:pointer;color:var(--ink-soft);font-family:'Bai Jamjuree'}
.bp-mini.on{background:var(--accent);color:#fff;border-color:var(--accent)}

/* weight rows */
.bp-wrow{margin-bottom:16px}
.bp-wrow-head{display:flex;justify-content:space-between;align-items:baseline;margin-bottom:7px}
.bp-wrow-name{font-weight:600;font-size:13.5px}.bp-wrow-th{font-size:11px;color:var(--ink-faint)}
.bp-wpct{font-weight:700;font-size:13px;color:var(--accent)}
input[type=range]{-webkit-appearance:none;appearance:none;height:6px;border-radius:4px;
  background:var(--line);outline:0}
input[type=range]::-webkit-slider-thumb{-webkit-appearance:none;width:20px;height:20px;border-radius:50%;
  background:var(--accent);cursor:pointer;border:3px solid #fff;box-shadow:0 1px 4px rgba(0,0,0,.25)}

/* empty */
.bp-empty{text-align:center;padding:60px 30px;color:var(--ink-faint)}
.bp-empty svg{margin-bottom:14px;opacity:.5}
.bp-empty .bp-e-title{font-family:'Trirong',serif;font-size:18px;color:var(--ink-soft);margin-bottom:6px}
.bp-empty .bp-e-sub{font-size:13.5px;line-height:1.5}

.bp-note{font-size:12px;color:var(--accent);margin-top:6px}

@keyframes bpUp{from{opacity:0;transform:translateY(10px)}to{opacity:1;transform:none}}
@keyframes bpSlide{from{opacity:0;transform:translateX(22px)}to{opacity:1;transform:none}}
@keyframes bpSheet{from{transform:translateY(100%)}to{transform:none}}
@keyframes bpFade{from{opacity:0}to{opacity:1}}

/* ---- bottom nav ---- */
.bp-nav{position:fixed;left:0;right:0;bottom:0;z-index:46;max-width:var(--maxw);margin:0 auto;
  background:rgba(252,250,244,.96);backdrop-filter:blur(12px);border-top:1px solid var(--line);
  display:flex;padding:7px 8px calc(7px + env(safe-area-inset-bottom,0px))}
.bp-navbtn{flex:1;display:flex;flex-direction:column;align-items:center;gap:2px;background:none;border:0;
  cursor:pointer;color:var(--ink-faint);font-family:'Bai Jamjuree';font-weight:600;font-size:11px;padding:5px 0;transition:.15s}
.bp-navbtn.on{color:var(--accent)}
.bp-navbtn:active{transform:scale(.9)}
.bp-navdot{width:5px;height:5px;border-radius:50%;background:var(--accent);opacity:0;margin-top:1px}
.bp-navbtn.on .bp-navdot{opacity:1}

/* ---- tool row (group/view toggles) ---- */
.bp-toolrow{display:flex;align-items:center;gap:8px;margin-top:12px}
.bp-segmini{display:flex;background:var(--surface2);border:1px solid var(--line);border-radius:11px;padding:3px;gap:3px}
.bp-segmini button{border:0;background:transparent;font-family:'Bai Jamjuree';font-weight:600;font-size:12.5px;
  padding:7px 11px;border-radius:8px;color:var(--ink-soft);cursor:pointer;display:flex;align-items:center;gap:5px;transition:.15s;white-space:nowrap}
.bp-segmini button.on{background:#fff;color:var(--accent);box-shadow:0 2px 5px -2px rgba(0,0,0,.2)}
.bp-viewtoggle{margin-left:auto;display:flex;gap:3px;background:var(--surface2);border:1px solid var(--line);border-radius:11px;padding:3px;flex:none}
.bp-viewtoggle button{width:34px;height:32px;border:0;background:transparent;border-radius:8px;display:flex;align-items:center;justify-content:center;color:var(--ink-soft);cursor:pointer}
.bp-viewtoggle button.on{background:#fff;color:var(--accent);box-shadow:0 2px 5px -2px rgba(0,0,0,.2)}

/* ---- list view rows ---- */
.bp-list{display:flex;flex-direction:column;gap:10px}
.bp-row{display:flex;gap:13px;align-items:center;background:var(--surface);border:1px solid var(--line-soft);
  border-radius:14px;padding:10px;cursor:pointer;transition:.15s;animation:bpUp .4s both}
.bp-row:active{transform:scale(.99);background:var(--surface2)}
.bp-row-cover{width:50px;flex:none;position:relative}
.bp-row-cover .bp-cover{aspect-ratio:2/2.9;border-radius:7px;box-shadow:0 4px 10px -7px rgba(0,0,0,.5)}
.bp-row-cover .bp-cover-ph span{font-size:8.5px}
.bp-row-stack::before{content:"";position:absolute;inset:0;border-radius:7px;background:var(--surface2);
  border:1px solid rgba(0,0,0,.06);transform:translate(3px,3px);z-index:-1}
.bp-row-mid{flex:1;min-width:0}
.bp-row-title{font-family:'Bai Jamjuree';font-weight:600;font-size:14px;line-height:1.3;color:var(--ink);
  display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden}
.bp-row-author{font-size:11px;color:var(--ink-faint);margin-top:2px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.bp-row-sub{display:flex;align-items:center;gap:7px;margin-top:5px;flex-wrap:wrap}
.bp-row-right{text-align:right;flex:none;display:flex;flex-direction:column;align-items:flex-end;gap:3px}
.bp-row-price{font-size:11px;color:var(--ink-faint)}

/* ---- simple header (wishlist/stats) ---- */
.bp-simple-head{position:sticky;top:0;z-index:30;background:rgba(242,236,224,.86);backdrop-filter:blur(10px);
  border-bottom:1px solid var(--line);padding:16px}
.bp-simple-title{font-family:'Trirong',serif;font-weight:700;font-size:23px;line-height:1}
.bp-simple-sub{font-size:12.5px;color:var(--ink-soft);margin-top:5px}

/* ---- wishlist ---- */
.bp-wl-target{font-size:12px;color:var(--general);font-weight:700}
.bp-wl-actions{display:flex;gap:8px;margin-top:7px}
.bp-wl-buy{font-size:12px;font-weight:600;color:#fff;background:var(--general);border:0;border-radius:9px;
  padding:6px 11px;cursor:pointer;font-family:'Bai Jamjuree';display:flex;align-items:center;gap:5px}
.bp-wl-buy:active{transform:scale(.96)}

/* ---- stats ---- */
.bp-stats-wrap{padding:18px 16px}
.bp-statcards{display:grid;grid-template-columns:repeat(2,1fr);gap:12px;margin-bottom:8px}
@media(min-width:560px){.bp-statcards{grid-template-columns:repeat(4,1fr)}}
.bp-statcard{background:linear-gradient(140deg,#fff,var(--surface2));border:1px solid var(--line);border-radius:16px;padding:15px 16px}
.bp-sc-num{font-family:'Trirong',serif;font-weight:700;font-size:27px;line-height:1;color:var(--ink)}
.bp-sc-num small{font-size:14px;color:var(--ink-faint);font-weight:500}
.bp-sc-label{font-size:12px;color:var(--ink-soft);margin-top:6px;font-weight:500}
.bp-stat-section{margin-top:26px}
.bp-stat-h{font-family:'Trirong',serif;font-weight:600;font-size:16px;margin-bottom:13px;display:flex;align-items:center;gap:8px}
.bp-bar-row{display:flex;align-items:center;gap:10px;margin-bottom:9px}
.bp-bar-label{font-size:12.5px;color:var(--ink);width:108px;flex:none;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.bp-bar-track{flex:1;height:18px;background:var(--surface2);border-radius:9px;overflow:hidden;border:1px solid var(--line-soft)}
.bp-bar-fill{height:100%;border-radius:9px;transition:width .6s ease}
.bp-bar-val{font-size:11.5px;font-weight:600;color:var(--ink-soft);width:58px;flex:none;text-align:right}
.bp-toprow{display:flex;align-items:center;gap:11px;padding:9px 0;border-bottom:1px solid var(--line-soft)}
.bp-toprank{font-family:'Trirong',serif;font-weight:700;font-size:17px;color:var(--accent);width:22px;flex:none;text-align:center}
.bp-topcover{width:36px;flex:none}
.bp-topcover .bp-cover{aspect-ratio:2/2.9;border-radius:5px;box-shadow:0 3px 7px -5px rgba(0,0,0,.5)}
.bp-topcover .bp-cover-ph span{font-size:7px}

/* ====================================================================
   REFINEMENT + SPRING PASS  (elegant polish · bouncy interactions)
   ==================================================================== */
:root{
  --spring:cubic-bezier(.34,1.56,.64,1);
  --spring-soft:cubic-bezier(.4,1.3,.5,1);
  --ease:cubic-bezier(.4,0,.2,1);
  --shadow:0 14px 34px -16px rgba(60,40,20,.42);
  --shadow-sm:0 5px 16px -9px rgba(60,40,20,.34);
}

/* spacing so FAB floats cleanly above the bottom nav */
.bp-root{padding-bottom:160px}
.bp-fab-wrap{z-index:47;padding-bottom:calc(80px + env(safe-area-inset-bottom,0px))}
@media(min-width:560px){.bp-fab-wrap{padding-bottom:calc(80px + env(safe-area-inset-bottom,0px))}}

/* --- date field: stop the value overlapping the calendar icon --- */
.bp-input[type=date]{-webkit-appearance:none;appearance:none;position:relative;min-height:48px;
  padding-right:42px;line-height:1.2;color:var(--ink)}
.bp-input[type=date]::-webkit-date-and-time-value{text-align:left;margin:0}
.bp-input[type=date]::-webkit-calendar-picker-indicator{position:absolute;right:13px;top:50%;
  transform:translateY(-50%);opacity:.5;cursor:pointer}
.bp-input[type=date]::-webkit-inner-spin-button,
.bp-input[type=number]::-webkit-inner-spin-button,
.bp-input[type=number]::-webkit-outer-spin-button{-webkit-appearance:none;margin:0}

/* --- status control: 4 options wrap to a tidy 2×2 instead of crowding --- */
.bp-seg{flex-wrap:wrap}
.bp-seg button{flex:1 1 calc(50% - 4px);min-width:0;white-space:nowrap;padding:10px 6px;font-size:12.5px;
  transition:transform .28s var(--spring),background .2s,color .2s,box-shadow .25s}
.bp-seg button.on{box-shadow:var(--shadow-sm)}
.bp-seg button:active{transform:scale(.93)}
.bp-seg.type button{flex:1 1 0}
@media(min-width:430px){.bp-seg button{flex:1 1 0}}

/* --- elegance: deeper, softer shadows + crisper covers --- */
.bp-cover{box-shadow:0 12px 26px -16px rgba(35,22,8,.6)}
.bp-card-title{letter-spacing:.1px}
.bp-statcard{box-shadow:var(--shadow-sm)}
.bp-sheet{box-shadow:0 -18px 50px -24px rgba(40,25,10,.5)}
.bp-head{box-shadow:0 1px 0 rgba(255,255,255,.55) inset,0 6px 18px -18px rgba(40,25,10,.6)}
.bp-simple-head{box-shadow:0 1px 0 rgba(255,255,255,.55) inset}

/* --- bouncy press + entrance on everything tappable --- */
.bp-card{animation:bpPop .5s var(--spring) both}
.bp-card .bp-cover{transition:transform .38s var(--spring),box-shadow .35s var(--ease)}
.bp-card:active .bp-cover{transform:translateY(-1px) scale(.955)}
.bp-row{animation:bpPop .45s var(--spring) both;transition:transform .3s var(--spring),background .18s}
.bp-row:active{transform:scale(.975)}
.bp-fab{animation:bpFabIn .58s var(--spring) both;box-shadow:0 16px 32px -10px rgba(140,52,23,.62);
  transition:transform .35s var(--spring),box-shadow .3s var(--ease)}
.bp-fab:active{transform:scale(.9)}
.bp-navbtn{transition:color .2s,transform .3s var(--spring)}
.bp-navbtn:active{transform:scale(.82)}
.bp-navbtn.on svg{animation:bpPop .5s var(--spring)}
.bp-navdot{transition:opacity .25s var(--spring),transform .3s var(--spring)}
.bp-navbtn.on .bp-navdot{animation:bpPop .5s var(--spring)}
.bp-chip{transition:transform .25s var(--spring),background .2s,color .2s,border-color .2s}
.bp-chip:active{transform:scale(.9)}
.bp-chip.on{animation:bpPop .34s var(--spring)}
.bp-segmini button,.bp-viewtoggle button{transition:transform .25s var(--spring),background .2s,color .2s,box-shadow .2s}
.bp-segmini button:active,.bp-viewtoggle button:active{transform:scale(.9)}
.bp-segmini button.on,.bp-viewtoggle button.on{animation:bpPop .4s var(--spring)}
.bp-btn{transition:transform .25s var(--spring),filter .2s,background .2s}
.bp-btn:active{transform:scale(.95)}
.bp-iconbtn,.bp-filterbtn,.bp-seemore,.bp-mini,.bp-wl-buy{transition:transform .24s var(--spring),background .2s}
.bp-iconbtn:active,.bp-filterbtn:active,.bp-seemore:active,.bp-mini:active,.bp-wl-buy:active{transform:scale(.9)}
.bp-statcard{animation:bpPop .52s var(--spring) both;transition:transform .35s var(--spring)}
.bp-toprow{transition:transform .2s var(--spring)}
.bp-toprow:active{transform:scale(.985)}
.bp-bar-fill{transition:width .75s var(--spring)}

/* --- springy surface entrances --- */
.bp-sheet{animation:bpSheetSpring .52s var(--spring) both}

@keyframes bpPop{0%{opacity:0;transform:scale(.86) translateY(8px)}
  62%{opacity:1;transform:scale(1.035) translateY(0)}100%{opacity:1;transform:scale(1)}}
@keyframes bpFabIn{0%{opacity:0;transform:translateY(28px) scale(.7)}
  70%{opacity:1;transform:translateY(-4px) scale(1.05)}100%{transform:none}}
@keyframes bpSheetSpring{0%{transform:translateY(100%)}82%{transform:translateY(-7px)}100%{transform:none}}

/* --- refined field heights + custom date field + money field --- */
.bp-input,.bp-select{min-height:48px}
.bp-datefield{position:relative;display:flex;align-items:center;gap:9px;width:100%;min-height:48px;
  border:1px solid var(--line);background:var(--surface);border-radius:12px;padding:0 14px;
  transition:transform .2s var(--spring),border-color .15s,background .15s,box-shadow .15s}
.bp-datefield:focus-within{border-color:var(--accent);background:#fff;box-shadow:0 0 0 3px rgba(187,77,42,.12)}
.bp-datefield:active{transform:scale(.99)}
.bp-df-ic{color:var(--ink-soft);flex:none}
.bp-df-text{font-family:'Bai Jamjuree';font-size:15px;color:var(--ink);font-weight:500}
.bp-df-text.ph{color:var(--ink-faint);font-weight:400}
.bp-df-input{position:absolute;inset:0;width:100%;height:100%;opacity:0;border:0;cursor:pointer;background:transparent;font-size:16px}
.bp-df-input::-webkit-calendar-picker-indicator{position:absolute;inset:0;width:100%;height:100%;margin:0;opacity:0;cursor:pointer}
.bp-moneyfield{position:relative}
.bp-money-cur{position:absolute;left:14px;top:50%;transform:translateY(-50%);color:var(--ink-soft);font-weight:700;font-size:15px;pointer-events:none}
.bp-money-input{padding-left:30px}

/* --- a touch more elegance + bounce --- */
.bp-input:focus,.bp-textarea:focus{box-shadow:0 0 0 3px rgba(187,77,42,.12)}
.bp-seg button.on{animation:bpPop .42s var(--spring)}
.bp-typechip{transition:transform .22s var(--spring)}
.bp-overall{box-shadow:var(--shadow-sm)}
.bp-aspect{transition:transform .25s var(--spring),box-shadow .25s var(--ease)}
.bp-aspect:focus-within{box-shadow:var(--shadow-sm)}

/* ====================================================================
   SMOOTH PASS · refine the warm-cream finish (same palette, more polish)
   ==================================================================== */
:root{
  --shadow-xs:0 2px 8px -5px rgba(70,45,20,.3);
  --line-warm:rgba(120,80,40,.12);
}
.bp-root{
  -webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;text-rendering:optimizeLegibility;
  background:
    radial-gradient(130% 70% at 50% -12%, #F8F2E7 0%, rgba(248,242,231,0) 58%),
    radial-gradient(85% 55% at 100% 102%, rgba(187,77,42,.045) 0%, rgba(187,77,42,0) 60%),
    var(--paper);
}
.bp-serif,.bp-sec-title,.bp-detail-title,.bp-simple-title,.bp-stat-h,.bp-ol-num,.bp-e-title{letter-spacing:.2px}

/* masthead: crisper brand + soft warm hairline + gentle depth */
.bp-brand{font-weight:700;font-size:24px;letter-spacing:.3px}
.bp-brand small{letter-spacing:3px;font-size:10px;opacity:.92}
.bp-head{border-bottom-color:var(--line-warm);
  box-shadow:0 1px 0 rgba(255,255,255,.6) inset,0 10px 24px -22px rgba(60,40,20,.7)}

/* covers + cards: warmer hairline, softer crisp shadow, unified radius */
.bp-cover{border:1px solid var(--line-warm);border-radius:10px;
  box-shadow:0 14px 30px -18px rgba(45,28,10,.55),0 2px 6px -4px rgba(45,28,10,.28)}
.bp-card-title{letter-spacing:.1px;line-height:1.34}

/* fields: barely-there paper gradient + smoother focus */
.bp-input,.bp-textarea,.bp-select,.bp-search,.bp-datefield{background:linear-gradient(180deg,#FDFBF6,var(--surface))}
.bp-input:focus,.bp-textarea:focus,.bp-select:focus,.bp-search:focus-within,.bp-datefield:focus-within{background:#fff}

/* segmented / pills / chips: softer, more refined surfaces */
.bp-seg,.bp-segmini,.bp-viewtoggle{background:linear-gradient(180deg,var(--surface2),#F1EAD9);border-color:var(--line-warm)}
.bp-seemore{box-shadow:var(--shadow-xs)}
.bp-status-pill,.bp-meta-tag,.bp-typechip{letter-spacing:.2px}

/* FAB: subtle vertical sheen */
.bp-fab{background:linear-gradient(180deg,#C4542E,var(--accent))}

/* unify soft warm hairlines + dividers */
.bp-statcard,.bp-aspect,.bp-note-card,.bp-row,.bp-overall{border-color:var(--line-warm)}
.bp-toprow{border-bottom-color:var(--line-warm)}
.bp-sec-bar{border-radius:4px;opacity:.92}

/* section header: push see-more to the right, never let it overlap the title */
.bp-toolrow{margin-bottom:4px}
.bp-sec-head{flex-wrap:wrap;row-gap:8px}
.bp-sec-title,.bp-sec-n{flex-shrink:0}
.bp-seemore{margin-left:auto;flex:none}

/* circular + FAB (right side, above nav) */
.bp-fab-round{position:fixed;right:18px;bottom:calc(76px + env(safe-area-inset-bottom,0px));z-index:47;
  width:58px;height:58px;border-radius:50%;border:0;cursor:pointer;
  background:linear-gradient(180deg,#C4542E,var(--accent));color:#fff;
  display:flex;align-items:center;justify-content:center;
  box-shadow:0 14px 26px -8px rgba(140,52,23,.62),0 3px 8px -3px rgba(0,0,0,.32);
  transition:transform .3s var(--spring),box-shadow .3s var(--ease);animation:bpFabIn .5s var(--spring)}
.bp-fab-round:active{transform:scale(.9)}
.bp-fab-round:hover{filter:brightness(1.05)}
@media(min-width:560px){.bp-fab-round{right:max(18px, calc(50% - var(--maxw)/2 + 22px))}}

/* save status chip */
.bp-savechip{position:fixed;top:calc(8px + env(safe-area-inset-top,0px));left:50%;z-index:70;
  display:flex;align-items:center;gap:5px;font-size:12px;font-weight:600;font-family:'Bai Jamjuree';
  padding:6px 13px;border-radius:999px;background:rgba(40,28,16,.86);color:#F2ECE0;
  -webkit-backdrop-filter:blur(8px);backdrop-filter:blur(8px);box-shadow:var(--shadow-sm);
  animation:bpChipIn .3s var(--spring)}
.bp-savechip.saved{background:rgba(46,110,80,.94)}
.bp-savechip.synced{background:rgba(46,110,80,.94)}
.bp-savechip.offline{background:#9a6a1e}
.bp-savechip.error{background:#9b2f1c}
@keyframes bpChipIn{0%{opacity:0;transform:translate(-50%,-8px)}100%{opacity:1;transform:translate(-50%,0)}}

/* tick / checkbox row (series toggle) */
.bp-checkrow{display:flex;align-items:center;gap:10px;cursor:pointer;user-select:none;padding:2px 0;position:relative}
.bp-checkrow input{position:absolute;opacity:0;width:0;height:0}
.bp-checkbox{width:24px;height:24px;border-radius:7px;border:1.6px solid var(--line);background:var(--surface);
  display:flex;align-items:center;justify-content:center;color:#fff;flex:none;transition:transform .2s var(--spring),background .15s,border-color .15s}
.bp-checkrow input:checked + .bp-checkbox{background:var(--accent);border-color:var(--accent);transform:scale(1.05)}
.bp-check-label{font-size:14.5px;font-weight:600;color:var(--ink)}

/* reading goal card */
.bp-goal{background:linear-gradient(180deg,#fff,var(--surface2));border:1px solid var(--line-warm);border-radius:16px;padding:15px 16px;margin-bottom:16px;box-shadow:var(--shadow-sm)}
.bp-goal-head{display:flex;align-items:center;justify-content:space-between;margin-bottom:12px}
.bp-goal-edit{display:flex;align-items:center;gap:5px;font-size:12.5px;font-weight:600;font-family:'Bai Jamjuree';color:var(--accent);background:rgba(187,77,42,.09);border:0;border-radius:999px;padding:6px 12px;cursor:pointer}
.bp-goal-edit-row{display:flex;gap:12px}
.bp-goal-edit-row label{flex:1;font-size:12.5px;color:var(--ink-soft);font-weight:600;display:flex;flex-direction:column;gap:6px}
.bp-goal-empty{font-size:13px;color:var(--ink-faint);line-height:1.5}
.bp-goalbar{margin-bottom:11px}
.bp-goalbar:last-child{margin-bottom:0}
.bp-goalbar-top{display:flex;justify-content:space-between;font-size:13px;font-weight:600;color:var(--ink);margin-bottom:6px}
.bp-goalbar-n{color:var(--ink-soft)}
`;

/* ----------------------- constants ----------------------- */
const TYPE_LABEL = { manga: "มังงะ", novel: "นิยาย", general: "หนังสือทั่วไป" };
const TYPE_ORDER = ["manga", "novel", "general"];
const TYPE_COLOR = { manga: "var(--manga)", novel: "var(--novel)", general: "var(--general)" };
const STATUS_LABEL = { queue: "อยู่ในคิว", reading: "กำลังอ่าน", finished: "อ่านจบแล้ว", dropped: "ดรอป" };
const STATUS_COLOR = { queue: "var(--queue)", reading: "var(--reading)", finished: "var(--finished)", dropped: "var(--dropped)" };
const STATUS_ORDER = ["queue", "reading", "finished", "dropped"];

const ASPECTS = {
  general: [
    { key: "readability", en: "Readability", th: "ความอ่านง่าย" },
    { key: "actionability", en: "Actionability", th: "นำไปใช้ได้จริง" },
    { key: "originality", en: "Originality", th: "ความแปลกใหม่" },
    { key: "structure", en: "Structure", th: "การเรียบเรียง" },
    { key: "credibility", en: "Credibility", th: "ความน่าเชื่อถือ" },
  ],
  manga: [
    { key: "artQuality", en: "Art Quality", th: "คุณภาพงานภาพ" },
    { key: "artStyle", en: "Art Style & Identity", th: "เอกลักษณ์ลายเส้น" },
    { key: "story", en: "Story & Plot", th: "เนื้อเรื่องและพล็อต" },
    { key: "character", en: "Character Development", th: "มิติของตัวละคร" },
    { key: "pacing", en: "Pacing & Paneling", th: "จังหวะและการแบ่งช่อง" },
    { key: "entertainment", en: "Entertainment Value", th: "อารมณ์ร่วมและความสนุก" },
  ],
  novel: [
    { key: "plot", en: "Plot & Storyline", th: "พล็อตและเนื้อเรื่อง" },
    { key: "character", en: "Character Development", th: "มิติของตัวละคร" },
    { key: "world", en: "World-Building & Setting", th: "การสร้างฉากและบรรยากาศ" },
    { key: "prose", en: "Writing Style & Prose", th: "สำนวนภาษาและการบรรยาย" },
    { key: "emotion", en: "Emotional Impact & Theme", th: "อารมณ์ร่วมและแก่นเรื่อง" },
  ],
};

const FICTION = [
  "แอ็กชัน/ต่อสู้", "ผจญภัย", "แฟนตาซี", "ไซไฟ", "สืบสวน", "ลึกลับ/ระทึกขวัญ",
  "สยองขวัญ", "ดราม่า", "โรแมนซ์", "คอเมดี", "สไลซ์ออฟไลฟ์", "จิตวิทยา",
  "อิเซไก/ต่างโลก", "ย้อนยุค/อิงประวัติศาสตร์", "กีฬา", "ดนตรี", "โรงเรียน/วัยรุ่น",
  "เหนือธรรมชาติ", "เอาชีวิตรอด", "อาชญากรรม", "สงคราม/การทหาร", "การเมือง",
  "ครอบครัว", "ทำอาหาร", "โศกนาฏกรรม", "ฮาเร็ม", "วาย/ยูริ",
];
const GENRES = {
  manga: [...FICTION, "โชเน็น", "โชโจ", "เซย์เน็น", "โจเซย์", "เมคา"],
  novel: [...FICTION, "ไลท์โนเวล", "วรรณกรรม"],
  general: [
    "พัฒนาตัวเอง", "จิตวิทยา", "ปรัชญา", "การเงิน/การลงทุน", "ธุรกิจ/การบริหาร",
    "เศรษฐศาสตร์", "วิทยาศาสตร์", "เทคโนโลยี", "ประวัติศาสตร์", "ชีวประวัติ/บันทึก",
    "สุขภาพ/การแพทย์", "ทำอาหาร", "ศิลปะ/ดีไซน์", "ท่องเที่ยว", "ศาสนา/จิตวิญญาณ",
    "สังคม/การเมือง", "การศึกษา/การเรียนรู้", "ภาษา", "ความสัมพันธ์/การสื่อสาร",
    "ความรู้ทั่วไป", "สารคดี", "คู่มือ/How-to", "ความคิดสร้างสรรค์",
  ],
};

const COVER_GRADS = {
  manga: [["#C75B38", "#7e3217"], ["#B24B3A", "#6f2c2c"], ["#C26A2E", "#7a3d12"]],
  novel: [["#2F6E7A", "#173d44"], ["#3a6b86", "#1d3a52"], ["#2b7c6e", "#16463c"]],
  general: [["#6E7B4F", "#3f4a2a"], ["#7a7340", "#473f1f"], ["#5c6f57", "#33402f"]],
};

/* ----------------------- helpers ----------------------- */
const uid = (p = "b") => p + "_" + Date.now().toString(36) + Math.random().toString(36).slice(2, 6);
const today = () => new Date().toISOString().slice(0, 10);
function hash(s) { let h = 0; for (let i = 0; i < (s || "").length; i++) h = (h * 31 + s.charCodeAt(i)) | 0; return Math.abs(h); }
function fmtDate(d) {
  if (!d) return "";
  try { return new Date(d).toLocaleDateString("th-TH", { day: "numeric", month: "short", year: "numeric" }); }
  catch { return d; }
}
function defaultWeights() {
  const w = {};
  for (const t of TYPE_ORDER) { w[t] = {}; for (const a of ASPECTS[t]) w[t][a.key] = 1; }
  return w;
}
function overallScore(book, weights) {
  const asp = ASPECTS[book.type] || [];
  const w = (weights && weights[book.type]) || {};
  let sum = 0, ws = 0;
  for (const a of asp) {
    const s = book.scores ? book.scores[a.key] : null;
    if (s != null && s > 0) { const ww = w[a.key] != null ? w[a.key] : 1; sum += s * ww; ws += ww; }
  }
  return ws > 0 ? sum / ws : null;
}
function fileToDataURL(file, maxW = 680) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => {
      const img = new window.Image();
      img.onload = () => {
        const scale = Math.min(1, maxW / img.width);
        const w = Math.round(img.width * scale), h = Math.round(img.height * scale);
        const c = document.createElement("canvas"); c.width = w; c.height = h;
        c.getContext("2d").drawImage(img, 0, 0, w, h);
        try { resolve(c.toDataURL("image/jpeg", 0.82)); } catch { resolve(reader.result); }
      };
      img.onerror = () => resolve(reader.result);
      img.src = reader.result;
    };
    reader.onerror = reject; reader.readAsDataURL(file);
  });
}

/* ----------------------- storage (IndexedDB — roomy + reliable for cover images) ----------------------- */
const KEY = "bookport_v3";
const DB_NAME = "bookport_db", STORE = "kv";
function idbOpen() {
  return new Promise((resolve, reject) => {
    try {
      const req = indexedDB.open(DB_NAME, 1);
      req.onupgradeneeded = () => { if (!req.result.objectStoreNames.contains(STORE)) req.result.createObjectStore(STORE); };
      req.onsuccess = () => resolve(req.result);
      req.onerror = () => reject(req.error);
    } catch (e) { reject(e); }
  });
}
function idbGet(key) {
  return idbOpen().then((db) => new Promise((resolve, reject) => {
    const r = db.transaction(STORE, "readonly").objectStore(STORE).get(key);
    r.onsuccess = () => resolve(r.result); r.onerror = () => reject(r.error);
  }));
}
function idbSet(key, val) {
  return idbOpen().then((db) => new Promise((resolve, reject) => {
    const tx = db.transaction(STORE, "readwrite");
    tx.objectStore(STORE).put(val, key);
    tx.oncomplete = () => resolve(true); tx.onerror = () => reject(tx.error); tx.onabort = () => reject(tx.error);
  }));
}
async function loadData() {
  try { const v = await idbGet(KEY); if (v != null) return v; } catch (e) {}
  // migrate from older localStorage / artifact storage if present
  try { if (typeof localStorage !== "undefined") { const s = localStorage.getItem(KEY); if (s != null) return JSON.parse(s); } } catch (e) {}
  try { if (typeof window !== "undefined" && window.storage) { const r = await window.storage.get(KEY); if (r && r.value) return JSON.parse(r.value); } } catch (e) {}
  return null;
}
async function persist(data) {
  try { await idbSet(KEY, data); return true; } catch (e) {}
  try { if (typeof localStorage !== "undefined") { localStorage.setItem(KEY, JSON.stringify(data)); return true; } } catch (e) {}
  try { if (typeof window !== "undefined" && window.storage) { await window.storage.set(KEY, JSON.stringify(data)); return true; } } catch (e) {}
  return false;
}

/* ----------------------- seed ----------------------- */
// deterministic, varied per-aspect scores (6.0–9.5 w/ decimals) so the demo looks curated
function genScores(type, key) {
  const asp = ASPECTS[type] || [];
  const h = hash(key);
  const s = {};
  asp.forEach((a, i) => {
    const f = ((h >> (i * 4)) & 0xff) / 255; // 0..1
    s[a.key] = Math.round((6 + f * 3.5) * 10) / 10; // 6.0..9.5
  });
  return s;
}

const AUTHORS = {
  "วันพีซ": "Eiichiro Oda", "GRAND BLUE": "Kenji Inoue · Kimitake Yoshioka",
  "Shangri-La Frontier": "Katarina · Ryosuke Fuji", "เหนือความฝันบนฟลอร์เต้นรำ": "Tomo Takeuchi",
  "โทโมดาจิเกม": "Mikoto Yamaguchi · Yuki Sato", "ตำรับปริศนาหมอยาแห่งวังหลัง": "Natsu Hyuuga",
  "เกิดใหม่เป็นสไลม์": "Fuse · Mitz Vah", "OVERLORD": "Kugane Maruyama · so-bin",
  "All You Need Is Kill": "H. Sakurazaka · Takeshi Obata", "RADIATION HOUSE": "T. Yokomaku · Taishi Mori",
  "คินดะอิจิ 37 คดีปริศนา": "Seimaru Amagi · Fumiya Sato", "อลิซในแดนมรณะ RETRY": "Haro Aso",
  "มุมมองนักอ่านผู้รอบรู้": "Sing-Shong", "นักสืบตายแล้ว": "Nigojuu",
  "Fourth Wing โฟร์ทวิง": "Rebecca Yarros", "คดียาตกรรมในบ้านสิบเหลี่ยม": "Yukito Ayatsuji",
  "คดีฆาตกรรมบนเกาะโกะคุมง": "Seishi Yokomizo", "คดีฆาตกรรมในหอคอยกระจก": "Mikito Chinen",
  "THE MAN WHO SOLVED THE MARKET": "Gregory Zuckerman", "Measure What Matters (OKRs)": "John Doerr",
  "How to Be Better at (Almost) Everything": "Pat Flynn", "ไดโกะ อัจฉริยะเรียนเก่งแห่งญี่ปุ่น": "DaiGo",
  "เพราะชีวิตดีได้กว่าที่เป็น (Atomic Habits)": "James Clear", "เซเปียนส์ ประวัติย่อมนุษยชาติ": "Yuval Noah Harari",
  "คิด เร็วและช้า (Thinking, Fast and Slow)": "Daniel Kahneman", "จิตวิทยาว่าด้วยเงิน (Psychology of Money)": "Morgan Housel",
};

const WISHLIST_DEFS = [
  { title: "WORLD TRIGGER", type: "manga", author: "Daisuke Ashihara", targetPrice: 75,
    genres: ["ไซไฟ", "แอ็กชัน/ต่อสู้", "โชเน็น"], note: "รอลดราคาตอนออกชุดใหญ่" },
  { title: "BLUE LOCK โล่ขังแข้ง", type: "manga", author: "M. Kaneshiro · Yusuke Nomura", targetPrice: 69,
    genres: ["กีฬา", "แอ็กชัน/ต่อสู้", "โชเน็น"], note: "" },
  { title: "Re:ZERO รีเซตชีวิตฝ่าวิกฤตต่างโลก", type: "novel", author: "Tappei Nagatsuki", targetPrice: 325,
    genres: ["อิเซไก/ต่างโลก", "แฟนตาซี", "ดราม่า", "ไลท์โนเวล"], note: "อยากอ่านหลังดูอนิเมะจบ" },
  { title: "Range คนเก่งสไตล์เป็ดที่โลกต้องการ", type: "general", author: "David Epstein", targetPrice: 355,
    genres: ["พัฒนาตัวเอง", "จิตวิทยา", "การศึกษา/การเรียนรู้"], note: "" },
];

const SERIES_DEFS = [
  { id: "s_op", title: "วันพีซ", type: "manga", price: 75, status: "reading",
    genres: ["แอ็กชัน/ต่อสู้", "ผจญภัย", "แฟนตาซี", "คอเมดี", "โชเน็น"], vols: [100, 101, 102],
    comments: { entertainment: "ยังสนุกและอลังการไม่ตกแม้ผ่านมาร้อยกว่าเล่ม" },
    note: "อ่านมาตั้งแต่เด็ก ยังเป็นการ์ตูนในดวงใจตลอดกาล อาร์คล่าสุดปูทางเข้าสู่ช่วงท้ายเรื่องได้ลุ้นมาก" },
  { id: "s_gb", title: "GRAND BLUE", type: "manga", price: 69, status: "reading",
    genres: ["คอเมดี", "สไลซ์ออฟไลฟ์", "เซย์เน็น"], vols: [19, 20, 21],
    comments: { entertainment: "ตลกจนต้องกลั้นหัวเราะเวลาอ่านบนรถ" } },
  { id: "s_slf", title: "Shangri-La Frontier", type: "manga", price: 79,
    genres: ["อิเซไก/ต่างโลก", "แอ็กชัน/ต่อสู้", "แฟนตาซี", "โชเน็น"], vols: [10, 11, 12] },
  { id: "s_ball", title: "เหนือความฝันบนฟลอร์เต้นรำ", type: "manga", price: 75,
    genres: ["กีฬา", "ดราม่า", "โรแมนซ์"], vols: [8, 9],
    comments: { artStyle: "ลายเส้นถ่ายทอดการเคลื่อนไหวของการเต้นได้สวยมาก" } },
  { id: "s_tomo", title: "โทโมดาจิเกม", type: "manga", price: 69,
    genres: ["จิตวิทยา", "ลึกลับ/ระทึกขวัญ", "ดราม่า"], vols: [20, 21] },
  { id: "s_apo", title: "ตำรับปริศนาหมอยาแห่งวังหลัง", type: "novel", price: 295, status: "reading",
    genres: ["สืบสวน", "ย้อนยุค/อิงประวัติศาสตร์", "ดราม่า", "ไลท์โนเวล"], vols: [11, 12],
    comments: { plot: "ผูกปมไขคดีในวังหลวงได้เพลินมาก" } },
  { id: "s_slime", title: "เกิดใหม่เป็นสไลม์", type: "novel", price: 315,
    genres: ["อิเซไก/ต่างโลก", "แฟนตาซี", "แอ็กชัน/ต่อสู้", "ไลท์โนเวล"], vols: [20, 21] },
  { id: "s_over", title: "OVERLORD", type: "novel", price: 295, status: "reading",
    genres: ["อิเซไก/ต่างโลก", "แฟนตาซี", "แอ็กชัน/ต่อสู้", "ไลท์โนเวล"], vols: [11, 12],
    comments: { world: "สร้างโลกและระบบเวทมนตร์ได้ละเอียดมาก" } },
  { id: "s_high", title: "ไฮเลนด์วิตช์", type: "novel", price: 285,
    genres: ["แฟนตาซี", "ลึกลับ/ระทึกขวัญ", "วรรณกรรม"], vols: [1, 2, 3] },
];

const SINGLE_DEFS = [
  // ---- manga ----
  { title: "All You Need Is Kill", type: "manga", vol: 1, price: 120, status: "finished",
    genres: ["ไซไฟ", "แอ็กชัน/ต่อสู้", "ดราม่า", "เซย์เน็น"],
    comments: { artQuality: "ลายเส้นของทาเคชิ โอบาตะ ละเอียดและทรงพลังมาก" },
    note: "เวอร์ชันมังงะเล่าได้กระชับและดาร์กกว่าหนัง Edge of Tomorrow จบในเล่มเดียวแบบไม่มีน้ำ" },
  { title: "เจ้าสาวนักดาบกับราชาคนเถื่อน", type: "manga", vol: 1, price: 69, status: "reading",
    genres: ["แฟนตาซี", "โรแมนซ์", "ย้อนยุค/อิงประวัติศาสตร์", "โชโจ"] },
  { title: "RADIATION HOUSE", type: "manga", vol: 1, price: 85, status: "reading",
    genres: ["ดราม่า", "สไลซ์ออฟไลฟ์", "เซย์เน็น"] },
  { title: "คินดะอิจิ 37 คดีปริศนา", type: "manga", vol: 1, price: 75, status: "finished",
    genres: ["สืบสวน", "ลึกลับ/ระทึกขวัญ"] },
  { title: "อลิซในแดนมรณะ RETRY", type: "manga", vol: 2, price: 95, status: "finished",
    genres: ["เอาชีวิตรอด", "ลึกลับ/ระทึกขวัญ", "ไซไฟ"] },
  { title: "มุมมองนักอ่านผู้รอบรู้", type: "manga", vol: 1, price: 89, status: "reading",
    genres: ["แอ็กชัน/ต่อสู้", "แฟนตาซี", "เอาชีวิตรอด"] },
  { title: "สิงห์อมควัน หักเหลี่ยมมาเฟีย", type: "manga", vol: 1, price: 79, status: "dropped",
    genres: ["อาชญากรรม", "ดราม่า", "เซย์เน็น"] },
  // ---- novel ----
  { title: "นักสืบตายแล้ว", type: "novel", vol: 1, price: 265, status: "finished",
    genres: ["สืบสวน", "คอเมดี", "ไลท์โนเวล"],
    comments: { plot: "เปิดเรื่องด้วยปริศนาที่ลากยาวได้อย่างมีเสน่ห์" } },
  { title: "Fourth Wing โฟร์ทวิง", type: "novel", vol: 1, price: 420, status: "reading",
    genres: ["แฟนตาซี", "โรแมนซ์", "แอ็กชัน/ต่อสู้"] },
  { title: "คดียาตกรรมในบ้านสิบเหลี่ยม", type: "novel", vol: null, price: 350, status: "finished",
    genres: ["สืบสวน", "ลึกลับ/ระทึกขวัญ", "วรรณกรรม"],
    comments: { plot: "หักมุมระดับตำนาน ประโยคเดียวเปลี่ยนทั้งเล่ม" } },
  { title: "คดีฆาตกรรมบนเกาะโกะคุมง", type: "novel", vol: null, price: 340, status: "finished",
    genres: ["สืบสวน", "ลึกลับ/ระทึกขวัญ", "ย้อนยุค/อิงประวัติศาสตร์"] },
  { title: "คดีฆาตกรรมในหอคอยกระจก", type: "novel", vol: null, price: 355, status: "reading",
    genres: ["สืบสวน", "ลึกลับ/ระทึกขวัญ"] },
  { title: "สกิลสุดพิสดารกับมีอาวุธในต่างโลก", type: "novel", vol: 11, price: 285, status: "reading",
    genres: ["อิเซไก/ต่างโลก", "แฟนตาซี", "คอเมดี", "ไลท์โนเวล"] },
  { title: "การปฏิวัติเวทมนตร์ของเจ้าหญิงผู้เพียบพร้อม", type: "novel", vol: 1, price: 275, status: "finished",
    genres: ["แฟนตาซี", "โรแมนซ์", "วาย/ยูริ", "ไลท์โนเวล"] },
  { title: "จอมมารเกิดใหม่ในวิทยาลัยผู้พิทักษ์", type: "novel", vol: 10, price: 295, status: "reading",
    genres: ["แฟนตาซี", "แอ็กชัน/ต่อสู้", "อิเซไก/ต่างโลก", "ไลท์โนเวล"] },
  { title: "แม่มดกับหมาล่าเนื้อ", type: "novel", vol: 1, price: 285, status: "finished",
    genres: ["แฟนตาซี", "แอ็กชัน/ต่อสู้", "ดราม่า", "ไลท์โนเวล"] },
  // ---- general ----
  { title: "THE MAN WHO SOLVED THE MARKET", type: "general", price: 380, status: "finished",
    genres: ["การเงิน/การลงทุน", "ชีวประวัติ/บันทึก", "ธุรกิจ/การบริหาร"],
    comments: { originality: "เล่าเบื้องหลัง Renaissance ที่ไม่เคยเปิดเผยที่ไหน" } },
  { title: "Measure What Matters (OKRs)", type: "general", price: 325, status: "finished",
    genres: ["ธุรกิจ/การบริหาร", "พัฒนาตัวเอง", "การศึกษา/การเรียนรู้"] },
  { title: "How to Be Better at (Almost) Everything", type: "general", price: 295, status: "finished",
    genres: ["พัฒนาตัวเอง", "ความคิดสร้างสรรค์"] },
  { title: "ไดโกะ อัจฉริยะเรียนเก่งแห่งญี่ปุ่น", type: "general", price: 255, status: "reading",
    genres: ["พัฒนาตัวเอง", "การศึกษา/การเรียนรู้", "จิตวิทยา"] },
  { title: "เพราะชีวิตดีได้กว่าที่เป็น (Atomic Habits)", type: "general", price: 295, status: "finished",
    genres: ["พัฒนาตัวเอง", "จิตวิทยา"],
    comments: { actionability: "ระบบสร้างนิสัยทีละ 1% เอาไปใช้ได้จริงทันที" },
    note: "เล่มที่หยิบกลับมาอ่านซ้ำบ่อยที่สุด ทุกครั้งที่อ่านได้ไอเดียปรับระบบชีวิตใหม่ ๆ เสมอ" },
  { title: "เซเปียนส์ ประวัติย่อมนุษยชาติ", type: "general", price: 395, status: "finished",
    genres: ["ประวัติศาสตร์", "วิทยาศาสตร์", "สังคม/การเมือง"] },
  { title: "คิด เร็วและช้า (Thinking, Fast and Slow)", type: "general", price: 385, status: "reading",
    genres: ["จิตวิทยา", "เศรษฐศาสตร์", "วิทยาศาสตร์"] },
  { title: "จิตวิทยาว่าด้วยเงิน (Psychology of Money)", type: "general", price: 295, status: "finished",
    genres: ["การเงิน/การลงทุน", "จิตวิทยา", "พัฒนาตัวเอง"] },
];

function seedData() {
  const series = [], books = [], wishlist = [];
  const t0 = Date.now();
  let idx = 0;
  // bias: finished 40% / reading 25% / queue 25% / dropped 10%
  const statusFor = (h) => { const m = h % 20; return m < 8 ? "finished" : m < 13 ? "reading" : m < 18 ? "queue" : "dropped"; };
  const dateFor = (h) => {
    const mo = (h % 12) + 1, da = (h % 27) + 1, yr = 2024 + (h % 2);
    return `${yr}-${String(mo).padStart(2, "0")}-${String(da).padStart(2, "0")}`;
  };
  for (const s of SERIES_DEFS) {
    series.push({ id: s.id, title: s.title, type: s.type });
    for (const v of s.vols) {
      const key = s.title + "#" + v, h = hash(key);
      books.push({
        id: uid(), createdAt: t0 - idx++ * 36e5, title: s.title, type: s.type, seriesId: s.id, volume: v,
        author: AUTHORS[s.title] || "", cover: null, genres: s.genres, scores: genScores(s.type, key),
        comments: s.comments && v === s.vols[0] ? s.comments : {},
        note: s.note && v === s.vols[0] ? s.note : "",
        status: s.status || statusFor(h), price: s.price, date: dateFor(h),
      });
    }
  }
  for (const b of SINGLE_DEFS) {
    const key = b.title, h = hash(key);
    books.push({
      id: uid(), createdAt: t0 - idx++ * 36e5, title: b.title, type: b.type, seriesId: "",
      volume: b.vol == null ? null : b.vol, author: AUTHORS[b.title] || "", cover: null, genres: b.genres || [],
      scores: genScores(b.type, key), comments: b.comments || {}, note: b.note || "",
      status: b.status || statusFor(h), price: b.price == null ? "" : b.price, date: dateFor(h),
    });
  }
  let widx = 0;
  for (const w of WISHLIST_DEFS) {
    wishlist.push({ id: uid("w"), createdAt: t0 - widx++ * 36e5, title: w.title, type: w.type,
      author: w.author || "", cover: null, genres: w.genres || [], targetPrice: w.targetPrice == null ? "" : w.targetPrice, note: w.note || "" });
  }
  return { books, series, wishlist };
}

/* ----------------------- small UI components ----------------------- */
function StarMeter({ value, size = 14 }) {
  const stars = [0, 1, 2, 3, 4];
  return (
    <span className="bp-stars" aria-label={`${value}/10`}>
      {stars.map((i) => {
        const frac = Math.max(0, Math.min(1, value / 2 - i));
        return (
          <span className="bp-star" key={i} style={{ width: size, height: size }}>
            <Star size={size} color="var(--gold-empty)" fill="var(--gold-empty)" strokeWidth={1} />
            <span className="bp-star-fg" style={{ width: `${frac * 100}%` }}>
              <Star size={size} color="var(--gold)" fill="var(--gold)" strokeWidth={1} />
            </span>
          </span>
        );
      })}
    </span>
  );
}

function ScoreField({ value, onChange }) {
  const [text, setText] = useState(value == null ? "" : String(value));
  useEffect(() => { setText(value == null ? "" : String(value)); }, [value]);
  const commit = (raw) => {
    let r = raw.replace(",", ".").replace(/[^0-9.]/g, "");
    const parts = r.split(".");
    if (parts.length > 2) r = parts[0] + "." + parts.slice(1).join("");
    setText(r);
    if (r.trim() === "") { onChange(null); return; }
    let n = parseFloat(r);
    if (isNaN(n)) return;
    if (n < 0) n = 0; if (n > 10) n = 10;
    onChange(n);
  };
  const v = value == null ? 0 : value;
  return (
    <div className="bp-scorefield">
      <div className="bp-scorenum-wrap">
        <input className="bp-scoreinput" type="text" inputMode="decimal" placeholder="—"
          value={text} onChange={(e) => commit(e.target.value)} />
        <span className="bp-scoremax">/ 10</span>
      </div>
      <StarMeter value={v} size={22} />
      {value != null && <button className="bp-clear" onClick={() => { setText(""); onChange(null); }}>ล้าง</button>}
    </div>
  );
}

function DateField({ value, onChange }) {
  return (
    <div className="bp-datefield">
      <Calendar size={17} className="bp-df-ic" />
      <span className={`bp-df-text ${value ? "" : "ph"}`}>{value ? fmtDate(value) : "เลือกวันที่"}</span>
      <input className="bp-df-input" type="date" value={value || ""} onChange={(e) => onChange(e.target.value)} aria-label="เลือกวันที่" />
    </div>
  );
}

function Cover({ book, className = "", children }) {
  if (book.cover) {
    return <div className={`bp-cover ${className}`}>{children}<img src={book.cover} alt={book.title} /></div>;
  }
  const grads = COVER_GRADS[book.type] || COVER_GRADS.general;
  const g = grads[hash(book.title + (book.volume || "")) % grads.length];
  return (
    <div className={`bp-cover ${className}`} style={{ background: `linear-gradient(150deg, ${g[0]}, ${g[1]})` }}>
      {children}
      <div className="bp-cover-ph"><span>{book.title}{book.volume ? ` ${book.volume}` : ""}</span></div>
    </div>
  );
}

/* responsive column count based on container width */
function useColumns(ref, { min = 104, gap = 12, max = 7 } = {}) {
  const [cols, setCols] = useState(3);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const calc = () => {
      const w = el.clientWidth || 0;
      if (!w) return;
      const c = Math.max(2, Math.min(max, Math.floor((w + gap) / (min + gap))));
      setCols(c);
    };
    calc();
    let ro;
    try { ro = new ResizeObserver(calc); ro.observe(el); } catch (e) {}
    window.addEventListener("resize", calc);
    return () => { if (ro) ro.disconnect(); window.removeEventListener("resize", calc); };
  }, [ref]);
  return cols;
}

/* ----------------------- main app ----------------------- */
export default function App({ cloudPull, cloudPush, onSignOut, accountEmail } = {}) {
  const [loaded, setLoaded] = useState(false);
  const [books, setBooks] = useState([]);
  const [series, setSeries] = useState([]);
  const [wishlist, setWishlist] = useState([]);
  const [weights, setWeights] = useState(defaultWeights());
  const [customGenres, setCustomGenres] = useState({ manga: [], novel: [], general: [] });

  const [tab, setTab] = useState("library"); // library | wishlist | stats
  const [groupBy, setGroupBy] = useState("type"); // type | status
  const [viewMode, setViewMode] = useState("grid"); // grid | list
  const [goals, setGoals] = useState({ yearTarget: 0, monthTarget: 0 });
  const [saveState, setSaveState] = useState("idle"); // idle | saving | saved | error

  const [view, setView] = useState("library"); // library | detail | series | form | wlform
  const [selId, setSelId] = useState(null);
  const [selSeries, setSelSeries] = useState(null);
  const [formMode, setFormMode] = useState("add");
  const [draft, setDraft] = useState(null);
  const [wlDraft, setWlDraft] = useState(null);
  const [wlMode, setWlMode] = useState("add");

  const [search, setSearch] = useState("");
  const [showFilter, setShowFilter] = useState(false);
  const [showWeights, setShowWeights] = useState(false);
  const [filters, setFilters] = useState(emptyFilters());

  const bodyRef = useRef(null);
  const cols = useColumns(bodyRef);
  const [expanded, setExpanded] = useState({});

  function emptyFilters() {
    return { type: "all", statuses: [], genres: [], dateFrom: "", dateTo: "",
      priceMin: "", priceMax: "", overallMin: "", overallMax: "", aspect: {}, sort: "recent" };
  }

  function applyData(d) {
    if (!d || !d.books) return false;
    setBooks(d.books); setSeries(d.series || []); setWishlist(d.wishlist || []);
    setWeights(d.weights || defaultWeights());
    setCustomGenres(d.customGenres || { manga: [], novel: [], general: [] });
    if (d.groupBy) setGroupBy(d.groupBy);
    if (d.viewMode) setViewMode(d.viewMode);
    if (d.goals) setGoals({ yearTarget: d.goals.yearTarget || 0, monthTarget: d.goals.monthTarget || 0 });
    return true;
  }

  useEffect(() => {
    (async () => {
      const local = await loadData();
      let chosen = local;
      if (cloudPull) {
        try {
          const cloud = await cloudPull();
          if (cloud && cloud.data && cloud.data.books) {
            const cT = new Date(cloud.updated_at || 0).getTime();
            const lT = local && local._updatedAt ? new Date(local._updatedAt).getTime() : 0;
            if (!local || cT >= lT) chosen = cloud.data;
          } else if (local && local.books && cloudPush) {
            // cloud empty → seed it from this device
            cloudPush(local);
          }
        } catch (e) {}
      }
      if (!applyData(chosen)) {
        const s = seedData(); setBooks(s.books); setSeries(s.series); setWishlist(s.wishlist || []);
      }
      setLoaded(true);
    })();
  }, []);
  useEffect(() => {
    if (!loaded) return;
    let cancelled = false;
    setSaveState("saving");
    const data = { books, series, wishlist, weights, customGenres, groupBy, viewMode, goals, _updatedAt: new Date().toISOString() };
    const t = setTimeout(async () => {
      const okLocal = await persist(data);
      let okCloud = true;
      if (cloudPush) { try { okCloud = await cloudPush(data); } catch (e) { okCloud = false; } }
      if (!cancelled) setSaveState(!okLocal ? "error" : cloudPush ? (okCloud ? "synced" : "offline") : "saved");
    }, 600);
    return () => { cancelled = true; clearTimeout(t); };
  }, [books, series, wishlist, weights, customGenres, groupBy, viewMode, goals, loaded]);
  useEffect(() => {
    if (saveState !== "saved" && saveState !== "synced") return;
    const t = setTimeout(() => setSaveState("idle"), 1600);
    return () => clearTimeout(t);
  }, [saveState]);

  const byId = useMemo(() => { const m = {}; books.forEach((b) => (m[b.id] = b)); return m; }, [books]);
  const seriesById = useMemo(() => { const m = {}; series.forEach((s) => (m[s.id] = s)); return m; }, [series]);

  /* ---- filter logic ---- */
  const isFilterOn = useMemo(() => {
    const f = filters;
    return f.type !== "all" || f.statuses.length || f.genres.length || f.dateFrom || f.dateTo ||
      f.priceMin || f.priceMax || f.overallMin || f.overallMax ||
      Object.values(f.aspect).some((x) => x && (x.min || x.max));
  }, [filters]);
  const filterCount = useMemo(() => {
    const f = filters; let n = 0;
    if (f.type !== "all") n++; if (f.statuses.length) n++; if (f.genres.length) n++;
    if (f.dateFrom || f.dateTo) n++; if (f.priceMin || f.priceMax) n++;
    if (f.overallMin || f.overallMax) n++;
    if (Object.values(f.aspect).some((x) => x && (x.min || x.max))) n++;
    return n;
  }, [filters]);

  function matchBook(b) {
    const f = filters;
    if (search.trim()) {
      const q = search.trim().toLowerCase();
      const sName = b.seriesId && seriesById[b.seriesId] ? seriesById[b.seriesId].title.toLowerCase() : "";
      const au = (b.author || "").toLowerCase();
      if (!b.title.toLowerCase().includes(q) && !sName.includes(q) && !au.includes(q)) return false;
    }
    if (f.type !== "all" && b.type !== f.type) return false;
    if (f.statuses.length && !f.statuses.includes(b.status)) return false;
    if (f.genres.length && !f.genres.some((g) => (b.genres || []).includes(g))) return false;
    if (f.dateFrom && (!b.date || b.date < f.dateFrom)) return false;
    if (f.dateTo && (!b.date || b.date > f.dateTo)) return false;
    const price = b.price === "" || b.price == null ? null : Number(b.price);
    if (f.priceMin !== "" && (price == null || price < Number(f.priceMin))) return false;
    if (f.priceMax !== "" && (price == null || price > Number(f.priceMax))) return false;
    const ov = overallScore(b, weights);
    if (f.overallMin !== "" && (ov == null || ov < Number(f.overallMin))) return false;
    if (f.overallMax !== "" && (ov == null || ov > Number(f.overallMax))) return false;
    for (const [k, rng] of Object.entries(f.aspect)) {
      if (!rng) continue;
      const s = b.scores ? b.scores[k] : null;
      if (rng.min !== "" && rng.min != null && (s == null || s < Number(rng.min))) return false;
      if (rng.max !== "" && rng.max != null && (s == null || s > Number(rng.max))) return false;
    }
    return true;
  }

  const sortFn = (a, b) => {
    switch (filters.sort) {
      case "title": return a.title.localeCompare(b.title, "th");
      case "scoreDesc": return (overallScore(b, weights) || -1) - (overallScore(a, weights) || -1);
      case "scoreAsc": return (overallScore(a, weights) || 99) - (overallScore(b, weights) || 99);
      case "priceDesc": return (Number(b.price) || 0) - (Number(a.price) || 0);
      case "priceAsc": return (Number(a.price) || 0) - (Number(b.price) || 0);
      default: return (b.createdAt || 0) - (a.createdAt || 0);
    }
  };

  const filteredBooks = useMemo(() => books.filter(matchBook).sort(sortFn),
    // eslint-disable-next-line
    [books, search, filters, weights, seriesById]);

  /* ---- grouped by type (series stacked) ---- */
  const groupedByType = useMemo(() => {
    const out = {};
    for (const t of TYPE_ORDER) {
      const list = books.filter((b) => b.type === t);
      if (!list.length) continue;
      const seenSeries = {};
      const items = [];
      for (const b of list) {
        if (b.seriesId && seriesById[b.seriesId]) {
          if (seenSeries[b.seriesId]) continue;
          seenSeries[b.seriesId] = true;
          const vols = list.filter((x) => x.seriesId === b.seriesId).sort((x, y) => (x.volume || 0) - (y.volume || 0));
          items.push({ kind: "series", id: b.seriesId, series: seriesById[b.seriesId], vols, sortKey: Math.max(...vols.map((v) => v.createdAt || 0)) });
        } else {
          items.push({ kind: "book", id: b.id, book: b, sortKey: b.createdAt || 0 });
        }
      }
      items.sort((a, b) => b.sortKey - a.sortKey);
      out[t] = items;
    }
    return out;
  }, [books, seriesById]);

  /* ---- grouped by status (individual volumes) ---- */
  const groupedByStatus = useMemo(() => {
    const out = {};
    for (const st of STATUS_ORDER) {
      const list = books.filter((b) => b.status === st).sort((a, b) => (b.createdAt || 0) - (a.createdAt || 0));
      if (list.length) out[st] = list.map((b) => ({ kind: "book", id: b.id, book: b }));
    }
    return out;
  }, [books]);

  const counts = useMemo(() => {
    const c = { total: books.length };
    for (const t of TYPE_ORDER) c[t] = books.filter((b) => b.type === t).length;
    for (const st of STATUS_ORDER) c[st] = books.filter((b) => b.status === st).length;
    return c;
  }, [books]);

  function seriesAvg(vols) {
    const arr = vols.map((v) => overallScore(v, weights)).filter((x) => x != null);
    if (!arr.length) return null;
    return arr.reduce((a, b) => a + b, 0) / arr.length;
  }

  const labelFor = (b) => {
    if (b.seriesId && seriesById[b.seriesId]) return `${seriesById[b.seriesId].title} เล่ม ${b.volume || "-"}`;
    return b.title + (b.volume ? ` เล่ม ${b.volume}` : "");
  };

  /* ---- navigation ---- */
  const openDetail = (id) => { setSelId(id); setView("detail"); };
  const openSeries = (id) => { setSelSeries(id); setView("series"); };
  const goLibrary = () => { setView("library"); setSelId(null); setSelSeries(null); };

  function openAdd(preset) {
    setFormMode("add");
    setDraft({ id: null, title: "", cover: null, type: "manga", author: "", inSeries: false, seriesId: "", newSeries: "", volume: "",
      genres: [], scores: {}, comments: {}, note: "", status: "reading", date: today(), price: "", ...preset });
    setView("form");
  }
  function openEdit(b) {
    setFormMode("edit");
    setDraft({ id: b.id, title: b.title, cover: b.cover, type: b.type, author: b.author || "", inSeries: !!b.seriesId, seriesId: b.seriesId || "",
      newSeries: "", volume: b.volume || "", genres: [...(b.genres || [])], scores: { ...b.scores },
      comments: { ...b.comments }, note: b.note || "", status: b.status, date: b.date || today(), price: b.price ?? "" });
    setView("form");
  }

  function saveDraft() {
    if (!draft.title.trim()) return;
    let seriesId = "";
    let nextSeries = series;
    if (draft.inSeries) {
      seriesId = draft.seriesId;
      if (draft.newSeries.trim()) {
        const sid = uid("s");
        nextSeries = [...series, { id: sid, title: draft.newSeries.trim(), type: draft.type }];
        seriesId = sid;
      }
    }
    const rec = {
      title: draft.title.trim(), cover: draft.cover, type: draft.type, author: draft.author || "",
      seriesId: seriesId || "", volume: seriesId && draft.volume !== "" ? Number(draft.volume) : null,
      genres: draft.genres, scores: draft.scores, comments: draft.comments, note: draft.note || "",
      status: draft.status, date: draft.date, price: draft.price === "" ? "" : Number(draft.price),
    };
    if (nextSeries !== series) setSeries(nextSeries);
    if (formMode === "edit" && draft.id) {
      setBooks((bs) => bs.map((b) => (b.id === draft.id ? { ...b, ...rec } : b)));
      setSelId(draft.id); setView("detail");
    } else {
      const nb = { id: uid(), createdAt: Date.now(), ...rec };
      setBooks((bs) => [nb, ...bs]);
      if (seriesId) { setSelSeries(seriesId); setView("series"); }
      else { setSelId(nb.id); setView("detail"); }
    }
  }

  function deleteBook(id) {
    const b = byId[id];
    setBooks((bs) => {
      const next = bs.filter((x) => x.id !== id);
      if (b && b.seriesId) {
        const still = next.some((x) => x.seriesId === b.seriesId);
        if (!still) setSeries((ss) => ss.filter((s) => s.id !== b.seriesId));
      }
      return next;
    });
    goLibrary();
  }

  function deleteSeries(seriesId, mode) {
    if (mode === "all") {
      setBooks((bs) => bs.filter((x) => x.seriesId !== seriesId));
    } else {
      // detach: keep the books but remove them from the series (become singles)
      setBooks((bs) => bs.map((x) => (x.seriesId === seriesId ? { ...x, seriesId: "", volume: null } : x)));
    }
    setSeries((ss) => ss.filter((s) => s.id !== seriesId));
    goLibrary();
  }

  /* ---- wishlist handlers ---- */
  function openWlAdd() {
    setWlMode("add");
    setWlDraft({ id: null, title: "", cover: null, type: "manga", author: "", genres: [], targetPrice: "", note: "" });
    setView("wlform");
  }
  function openWlEdit(w) {
    setWlMode("edit");
    setWlDraft({ id: w.id, title: w.title, cover: w.cover, type: w.type, author: w.author || "",
      genres: [...(w.genres || [])], targetPrice: w.targetPrice ?? "", note: w.note || "" });
    setView("wlform");
  }
  function saveWlDraft() {
    if (!wlDraft.title.trim()) return;
    const rec = { title: wlDraft.title.trim(), cover: wlDraft.cover, type: wlDraft.type, author: wlDraft.author || "",
      genres: wlDraft.genres, targetPrice: wlDraft.targetPrice === "" ? "" : Number(wlDraft.targetPrice), note: wlDraft.note || "" };
    if (wlMode === "edit" && wlDraft.id) {
      setWishlist((ws) => ws.map((w) => (w.id === wlDraft.id ? { ...w, ...rec } : w)));
    } else {
      setWishlist((ws) => [{ id: uid("w"), createdAt: Date.now(), ...rec }, ...ws]);
    }
    setView("library"); setTab("wishlist");
  }
  function deleteWl(id) { setWishlist((ws) => ws.filter((w) => w.id !== id)); }
  function buyWl(w) {
    // move a wishlist item into the owned library as a queued book
    const nb = {
      id: uid(), createdAt: Date.now(), title: w.title, cover: w.cover, type: w.type, author: w.author || "",
      seriesId: "", volume: null, genres: [...(w.genres || [])], scores: {}, comments: {}, note: "",
      status: "queue", date: today(), price: w.targetPrice === "" || w.targetPrice == null ? "" : Number(w.targetPrice),
    };
    setBooks((bs) => [nb, ...bs]);
    setWishlist((ws) => ws.filter((x) => x.id !== w.id));
    setTab("library"); setSelId(nb.id); setView("detail");
  }

  if (!loaded) {
    return (
      <div className="bp-root">
        <style dangerouslySetInnerHTML={{ __html: CSS }} />
        <div className="bp-empty" style={{ paddingTop: 120 }}>
          <BookOpen size={40} /><div className="bp-e-title">กำลังเปิดชั้นหนังสือ…</div>
        </div>
      </div>
    );
  }

  return (
    <div className="bp-root">
      <style dangerouslySetInnerHTML={{ __html: CSS }} />

      {saveState !== "idle" && (
        <div className={`bp-savechip ${saveState}`}>
          {(saveState === "saved" || saveState === "synced") && <Check size={13} />}
          {saveState === "saving" ? "กำลังบันทึก…"
            : saveState === "saved" ? "บันทึกแล้ว"
            : saveState === "synced" ? "ซิงก์ขึ้นคลาวด์แล้ว"
            : saveState === "offline" ? "บันทึกในเครื่องแล้ว · รอซิงก์เมื่อออนไลน์"
            : "บันทึกไม่สำเร็จ — พื้นที่อาจเต็ม"}
        </div>
      )}

      {tab === "library" && (
      <>
      {/* ===== HEADER ===== */}
      <div className="bp-head">
        <div className="bp-head-row">
          <div className="bp-brand">ชั้นหนังสือของฉัน<small>Reading Portfolio</small></div>
          <button className="bp-iconbtn" onClick={() => setShowWeights(true)} aria-label="ตั้งค่าน้ำหนักคะแนน">
            <Settings2 size={20} />
          </button>
        </div>
        <div className="bp-stats">
          <span className="bp-stat-big"><b>{counts.total}</b> เล่ม</span>
          {TYPE_ORDER.filter((t) => counts[t]).map((t) => (
            <span className="bp-typecount" key={t}>
              <span className="bp-dot" style={{ background: TYPE_COLOR[t] }} />
              {TYPE_LABEL[t]} {counts[t]}
            </span>
          ))}
        </div>
        <div className="bp-srow">
          <div className="bp-search">
            <Search size={18} color="var(--ink-faint)" />
            <input placeholder="ค้นหาด้วยชื่อหนังสือ…" value={search} onChange={(e) => setSearch(e.target.value)} />
            {search ? <X size={18} color="var(--ink-faint)" onClick={() => setSearch("")} style={{ cursor: "pointer" }} /> : null}
          </div>
          <button className={`bp-filterbtn ${isFilterOn ? "on" : ""}`} onClick={() => setShowFilter(true)}>
            <SlidersHorizontal size={17} /> กรอง
            {filterCount ? <span className="bp-fcount">{filterCount}</span> : null}
          </button>
        </div>
      </div>

      {/* ===== BODY ===== */}
      <div className="bp-body">
        <div ref={bodyRef}>
          {!(search.trim() || isFilterOn) && (
            <div className="bp-toolrow">
              <div className="bp-segmini">
                <button className={groupBy === "type" ? "on" : ""} onClick={() => setGroupBy("type")}><Layers size={14} /> ตามประเภท</button>
                <button className={groupBy === "status" ? "on" : ""} onClick={() => setGroupBy("status")}><Bookmark size={14} /> ตามสถานะ</button>
              </div>
              <div className="bp-viewtoggle">
                <button className={viewMode === "grid" ? "on" : ""} onClick={() => setViewMode("grid")} aria-label="แบบกริด"><LayoutGrid size={17} /></button>
                <button className={viewMode === "list" ? "on" : ""} onClick={() => setViewMode("list")} aria-label="แบบลิสต์"><List size={17} /></button>
              </div>
            </div>
          )}
          {(search.trim() || isFilterOn) ? (
            <FilteredView books={filteredBooks} weights={weights} seriesById={seriesById}
              onOpen={openDetail} count={filteredBooks.length} cols={cols} viewMode={viewMode} labelFor={labelFor} />
          ) : (
            (groupBy === "type" ? TYPE_ORDER : STATUS_ORDER)
              .filter((k) => (groupBy === "type" ? groupedByType : groupedByStatus)[k])
              .map((k) => {
                const src = groupBy === "type" ? groupedByType : groupedByStatus;
                const items = src[k];
                const color = groupBy === "type" ? TYPE_COLOR[k] : STATUS_COLOR[k];
                const title = groupBy === "type" ? TYPE_LABEL[k] : STATUS_LABEL[k];
                const limit = viewMode === "list" ? 6 : cols * 2;
                const ekey = groupBy + ":" + k;
                const isExp = !!expanded[ekey];
                const hasMore = items.length > limit;
                const shown = isExp ? items : items.slice(0, limit);
                return (
                  <div className="bp-section" key={k}>
                    <div className="bp-sec-head">
                      <span className="bp-sec-bar" style={{ background: color }} />
                      <span className="bp-sec-title">{title}</span>
                      <span className="bp-sec-n">{items.length} เล่ม</span>
                      {hasMore && (
                        <button className="bp-seemore" onClick={() => setExpanded((e) => ({ ...e, [ekey]: !e[ekey] }))}>
                          {isExp ? "แสดงน้อยลง" : "ดูเพิ่มเติม"}
                          {!isExp && <span className="bp-seemore-n">อีก {items.length - limit}</span>}
                          <ChevronDown size={15} style={{ transform: isExp ? "rotate(180deg)" : "none" }} />
                        </button>
                      )}
                    </div>
                    {viewMode === "grid" ? (
                      <div className="bp-grid" style={{ gridTemplateColumns: `repeat(${cols}, 1fr)` }}>
                        {shown.map((it) => it.kind === "series"
                          ? <SeriesCard key={it.id} series={it.series} vols={it.vols} avg={seriesAvg(it.vols)} onClick={() => openSeries(it.id)} />
                          : <BookCard key={it.id} book={it.book} weights={weights} onClick={() => openDetail(it.id)} label={labelFor(it.book)} />)}
                      </div>
                    ) : (
                      <div className="bp-list">
                        {shown.map((it) => it.kind === "series"
                          ? <SeriesRow key={it.id} series={it.series} vols={it.vols} avg={seriesAvg(it.vols)} onClick={() => openSeries(it.id)} />
                          : <BookRow key={it.id} book={it.book} weights={weights} onClick={() => openDetail(it.id)} label={labelFor(it.book)} />)}
                      </div>
                    )}
                  </div>
                );
              })
          )}
          {!books.length && (
            <div className="bp-empty">
              <BookOpen size={44} />
              <div className="bp-e-title">ชั้นหนังสือยังว่างอยู่</div>
              <div className="bp-e-sub">กดปุ่ม “เพิ่มหนังสือ” ด้านล่าง<br />เพื่อบันทึกเล่มแรกของคุณ</div>
            </div>
          )}
        </div>
      </div>
      </>
      )}

      {/* ===== WISHLIST TAB ===== */}
      {tab === "wishlist" && (
        <WishlistView wishlist={wishlist} onEdit={openWlEdit} onBuy={buyWl} onDelete={deleteWl} />
      )}

      {/* ===== STATS TAB ===== */}
      {tab === "stats" && (
        <StatsView books={books} weights={weights} seriesById={seriesById} onOpen={openDetail} goals={goals} setGoals={setGoals} />
      )}

      {view === "library" && tab !== "stats" && (
        <button className="bp-fab-round" onClick={() => (tab === "wishlist" ? openWlAdd() : openAdd())}
          aria-label={tab === "wishlist" ? "เพิ่มเล่มที่อยากอ่าน" : "เพิ่มหนังสือ"}
          title={tab === "wishlist" ? "เพิ่มเล่มที่อยากอ่าน" : "เพิ่มหนังสือ"}>
          <Plus size={28} />
        </button>
      )}

      {/* ===== BOTTOM NAV ===== */}
      {view === "library" && (
        <div className="bp-nav">
          <button className={`bp-navbtn ${tab === "library" ? "on" : ""}`} onClick={() => setTab("library")}>
            <BookOpen size={20} /> ชั้นหนังสือ<span className="bp-navdot" />
          </button>
          <button className={`bp-navbtn ${tab === "wishlist" ? "on" : ""}`} onClick={() => setTab("wishlist")}>
            <Heart size={20} /> อยากอ่าน<span className="bp-navdot" />
          </button>
          <button className={`bp-navbtn ${tab === "stats" ? "on" : ""}`} onClick={() => setTab("stats")}>
            <BarChart3 size={20} /> สถิติ<span className="bp-navdot" />
          </button>
        </div>
      )}

      {/* ===== DETAIL ===== */}
      {view === "detail" && byId[selId] && (
        <DetailScreen book={byId[selId]} weights={weights} seriesById={seriesById}
          onBack={goLibrary} onEdit={() => openEdit(byId[selId])} onDelete={() => deleteBook(selId)} />
      )}

      {/* ===== SERIES ===== */}
      {view === "series" && seriesById[selSeries] && (
        <SeriesScreen series={seriesById[selSeries]}
          vols={books.filter((b) => b.seriesId === selSeries).sort((a, b) => (a.volume || 0) - (b.volume || 0))}
          weights={weights} avg={seriesAvg(books.filter((b) => b.seriesId === selSeries))}
          onBack={goLibrary} onOpen={openDetail}
          onAddVol={() => {
            const vols = books.filter((b) => b.seriesId === selSeries);
            const next = vols.length ? Math.max(...vols.map((v) => v.volume || 0)) + 1 : 1;
            const s = seriesById[selSeries];
            openAdd({ type: s.type, inSeries: true, seriesId: selSeries, volume: String(next), title: s.title });
          }}
          onDelete={(mode) => deleteSeries(selSeries, mode)} />
      )}

      {/* ===== FORM ===== */}
      {view === "form" && draft && (
        <FormScreen draft={draft} setDraft={setDraft} mode={formMode} series={series}
          customGenres={customGenres} setCustomGenres={setCustomGenres}
          onCancel={() => (formMode === "edit" && draft.id ? (setSelId(draft.id), setView("detail")) : goLibrary())}
          onSave={saveDraft} />
      )}

      {/* ===== WISHLIST FORM ===== */}
      {view === "wlform" && wlDraft && (
        <WlFormScreen wlDraft={wlDraft} setWlDraft={setWlDraft} mode={wlMode}
          customGenres={customGenres} setCustomGenres={setCustomGenres}
          onCancel={() => { setView("library"); setTab("wishlist"); }} onSave={saveWlDraft} />
      )}

      {/* ===== FILTER SHEET ===== */}
      {showFilter && (
        <FilterSheet filters={filters} setFilters={setFilters}
          onClose={() => setShowFilter(false)} onClear={() => setFilters(emptyFilters())} />
      )}

      {/* ===== WEIGHTS SHEET ===== */}
      {showWeights && (
        <WeightSheet weights={weights} setWeights={setWeights}
          onClose={() => setShowWeights(false)} onReset={() => setWeights(defaultWeights())}
          onLoadSample={() => { const s = seedData(); setBooks(s.books); setSeries(s.series); setWishlist(s.wishlist || []); setExpanded({}); }}
          onClearAll={() => { setBooks([]); setSeries([]); setWishlist([]); setExpanded({}); }}
          accountEmail={accountEmail} onSignOut={onSignOut} />
      )}
    </div>
  );
}

/* ----------------------- cards ----------------------- */
function BookCard({ book, weights, onClick, label }) {
  const ov = overallScore(book, weights);
  return (
    <div className="bp-card" onClick={onClick}>
      <div className="bp-cover-wrap">
        <Cover book={book}>
          {book.status && <span className="bp-status-pill" style={{ background: STATUS_COLOR[book.status] }}>{STATUS_LABEL[book.status]}</span>}
        </Cover>
      </div>
      <div className="bp-card-title">{label || (book.title + (book.volume ? ` เล่ม ${book.volume}` : ""))}</div>
      <div className="bp-card-meta">
        <span className="bp-typechip" style={{ background: TYPE_COLOR[book.type] }}>{TYPE_LABEL[book.type]}</span>
      </div>
      <div className="bp-card-score">
        {ov != null ? <><StarMeter value={ov} size={13} /><span className="bp-num">{ov.toFixed(1)}</span></>
          : <span className="bp-num" style={{ color: "var(--ink-faint)" }}>ยังไม่ให้คะแนน</span>}
      </div>
    </div>
  );
}

function SeriesCard({ series, vols, avg, onClick }) {
  const front = vols[0] || { title: series.title, type: series.type };
  return (
    <div className="bp-card" onClick={onClick}>
      <div className="bp-cover-wrap">
        <Cover book={front} className="bp-stack">
          <span className="bp-vbadge"><Layers size={11} /> {vols.length} เล่ม</span>
        </Cover>
      </div>
      <div className="bp-card-title">{series.title}</div>
      <div className="bp-card-meta">
        <span className="bp-typechip" style={{ background: TYPE_COLOR[series.type] }}>{TYPE_LABEL[series.type]}</span>
        <span style={{ fontSize: 10.5, color: "var(--ink-faint)" }}>ชุด</span>
      </div>
      <div className="bp-card-score">
        {avg != null ? <><StarMeter value={avg} size={13} /><span className="bp-num">{avg.toFixed(1)} เฉลี่ย</span></>
          : <span className="bp-num" style={{ color: "var(--ink-faint)" }}>ยังไม่ให้คะแนน</span>}
      </div>
    </div>
  );
}

function FilteredView({ books, weights, seriesById, onOpen, count, cols, viewMode, labelFor }) {
  if (!count) return (
    <div className="bp-empty">
      <Search size={42} />
      <div className="bp-e-title">ไม่พบหนังสือที่ตรงเงื่อนไข</div>
      <div className="bp-e-sub">ลองปรับคำค้นหาหรือตัวกรองดูนะครับ</div>
    </div>
  );
  const mkLabel = (b) => {
    if (labelFor) return labelFor(b);
    const sName = b.seriesId && seriesById[b.seriesId] ? seriesById[b.seriesId].title : null;
    return sName ? `${sName} เล่ม ${b.volume || "-"}` : b.title;
  };
  return (
    <div className="bp-section">
      <div className="bp-sec-head">
        <span className="bp-sec-bar" style={{ background: "var(--accent)" }} />
        <span className="bp-sec-title">ผลการค้นหา</span>
        <span className="bp-sec-n">{count} เล่ม</span>
      </div>
      {viewMode === "list" ? (
        <div className="bp-list">
          {books.map((b) => <BookRow key={b.id} book={b} weights={weights} onClick={() => onOpen(b.id)} label={mkLabel(b)} />)}
        </div>
      ) : (
        <div className="bp-grid" style={{ gridTemplateColumns: `repeat(${cols || 3}, 1fr)` }}>
          {books.map((b) => <BookCard key={b.id} book={b} weights={weights} onClick={() => onOpen(b.id)} label={mkLabel(b)} />)}
        </div>
      )}
    </div>
  );
}

/* ----------------------- detail ----------------------- */
function DetailScreen({ book, weights, seriesById, onBack, onEdit, onDelete }) {
  const [confirm, setConfirm] = useState(false);
  const asp = ASPECTS[book.type] || [];
  const ov = overallScore(book, weights);
  const sName = book.seriesId && seriesById[book.seriesId] ? seriesById[book.seriesId].title : null;
  return (
    <div className="bp-screen">
      <div className="bp-screen-head">
        <button className="bp-back" onClick={onBack}><ChevronLeft size={22} /> ชั้นหนังสือ</button>
      </div>

      <div className="bp-detail-top">
        <Cover book={book} className="bp-detail-cover" />
        <div className="bp-detail-info">
          <div className="bp-detail-title">{book.title}</div>
          {book.author && <div className="bp-detail-series" style={{ marginBottom: sName ? 4 : 10 }}>โดย {book.author}</div>}
          {sName && <div className="bp-detail-series">ชุด <b>{sName}</b>{book.volume ? ` · เล่ม ${book.volume}` : ""}</div>}
          <div className="bp-meta-line">
            <span className="bp-meta-tag" style={{ color: "#fff", background: TYPE_COLOR[book.type], border: "0" }}>{TYPE_LABEL[book.type]}</span>
            <span className="bp-meta-tag" style={{ color: "#fff", background: STATUS_COLOR[book.status], border: "0" }}>{STATUS_LABEL[book.status]}</span>
            {book.date && <span className="bp-meta-tag">{fmtDate(book.date)}</span>}
            {book.price !== "" && book.price != null && <span className="bp-meta-tag">{book.price} บาท</span>}
          </div>
        </div>
      </div>

      <div className="bp-overall">
        <div className="bp-overall-l">
          <div className="bp-ol-label">คะแนนรวม (เฉลี่ยถ่วงน้ำหนัก)</div>
          <div className="bp-ol-num">{ov != null ? <>{ov.toFixed(1)}<small> / 10</small></> : <small>ยังไม่ให้คะแนน</small>}</div>
        </div>
        {ov != null && <StarMeter value={ov} size={26} />}
      </div>

      {(book.genres && book.genres.length > 0) && (
        <div className="bp-detail-genres">
          <div className="bp-chips">{book.genres.map((g) => <span key={g} className="bp-chip on" style={{ pointerEvents: "none" }}>{g}</span>)}</div>
        </div>
      )}

      {book.note ? (
        <>
          <div className="bp-block-title"><BookOpen size={16} color="var(--accent)" /> คอมเมนต์</div>
          <div className="bp-note-card">{book.note}</div>
        </>
      ) : null}

      <div className="bp-block-title"><Star size={17} color="var(--accent)" /> คะแนนรายด้าน</div>
      {asp.map((a) => {
        const s = book.scores ? book.scores[a.key] : null;
        const c = book.comments ? book.comments[a.key] : null;
        return (
          <div className="bp-detail-aspect" key={a.key}>
            <div className="bp-da-head">
              <div><div className="bp-da-name">{a.en}</div><div className="bp-da-th">{a.th}</div></div>
              <div className="bp-da-score">
                {s != null ? <><StarMeter value={s} size={15} /><span className="bp-num">{s}/10</span></>
                  : <span className="bp-da-empty">—</span>}
              </div>
            </div>
            {c ? <div className="bp-da-comment">“{c}”</div> : <div className="bp-da-empty">ไม่มีรีวิว</div>}
          </div>
        );
      })}

      <div className="bp-detail-actions">
        <button className="bp-btn bp-btn-ghost" onClick={onEdit}><Pencil size={17} /> แก้ไข</button>
        <button className="bp-btn bp-btn-danger" onClick={() => setConfirm(true)}><Trash2 size={17} /> ลบ</button>
      </div>

      {confirm && (
        <>
          <div className="bp-backdrop" onClick={() => setConfirm(false)} />
          <div className="bp-sheet" style={{ borderRadius: 18, bottom: "auto", top: "30%", left: 16, right: 16, maxWidth: 420 }}>
            <div className="bp-sheet-body" style={{ textAlign: "center" }}>
              <div className="bp-serif" style={{ fontSize: 19, fontWeight: 600, marginBottom: 8 }}>ลบหนังสือเล่มนี้?</div>
              <div style={{ fontSize: 13.5, color: "var(--ink-soft)", marginBottom: 18 }}>“{book.title}{book.volume ? ` เล่ม ${book.volume}` : ""}” จะถูกลบถาวร</div>
              <div style={{ display: "flex", gap: 10 }}>
                <button className="bp-btn bp-btn-ghost" style={{ flex: 1 }} onClick={() => setConfirm(false)}>ยกเลิก</button>
                <button className="bp-btn" style={{ flex: 1, background: "#b23b22", color: "#fff" }} onClick={onDelete}>ลบ</button>
              </div>
            </div>
          </div>
        </>
      )}
    </div>
  );
}

/* ----------------------- series screen ----------------------- */
function SeriesScreen({ series, vols, weights, avg, onBack, onOpen, onAddVol, onDelete }) {
  const [confirmDel, setConfirmDel] = useState(false);
  return (
    <div className="bp-screen">
      <div className="bp-screen-head">
        <button className="bp-back" onClick={onBack}><ChevronLeft size={22} /> ชั้นหนังสือ</button>
      </div>
      <div className="bp-detail-top">
        <Cover book={vols[0] || { title: series.title, type: series.type }} className="bp-detail-cover bp-stack" />
        <div className="bp-detail-info">
          <div className="bp-detail-title">{series.title}</div>
          <div className="bp-detail-series"><b>ชุด</b> · {vols.length} เล่ม</div>
          <div className="bp-meta-line">
            <span className="bp-meta-tag" style={{ color: "#fff", background: TYPE_COLOR[series.type], border: 0 }}>{TYPE_LABEL[series.type]}</span>
            {avg != null && <span className="bp-meta-tag">เฉลี่ย {avg.toFixed(1)}/10</span>}
          </div>
        </div>
      </div>

      <div className="bp-overall">
        <div className="bp-overall-l">
          <div className="bp-ol-label">คะแนนเฉลี่ยของทั้งชุด</div>
          <div className="bp-ol-num">{avg != null ? <>{avg.toFixed(1)}<small> / 10</small></> : <small>ยังไม่ให้คะแนน</small>}</div>
        </div>
        {avg != null && <StarMeter value={avg} size={26} />}
      </div>

      <div className="bp-block-title"><Layers size={17} color="var(--accent)" /> เล่มในชุดนี้</div>
      <div>
        {vols.map((b) => {
          const ov = overallScore(b, weights);
          return (
            <div className="bp-vol-row" key={b.id} onClick={() => onOpen(b.id)}>
              <div className="bp-vol-thumb"><Cover book={b} /></div>
              <div className="bp-vol-mid">
                <div className="bp-vol-no">เล่ม {b.volume || "-"}</div>
                <div className="bp-vol-sub">
                  <span style={{ color: STATUS_COLOR[b.status], fontWeight: 600 }}>{STATUS_LABEL[b.status]}</span>
                  {b.price !== "" && b.price != null ? ` · ${b.price} บาท` : ""}
                </div>
              </div>
              <div className="bp-vol-right">
                {ov != null ? <><StarMeter value={ov} size={13} /><div className="bp-num" style={{ fontSize: 11, color: "var(--ink-soft)", fontWeight: 600 }}>{ov.toFixed(1)}</div></>
                  : <span style={{ fontSize: 11, color: "var(--ink-faint)" }}>—</span>}
              </div>
            </div>
          );
        })}
      </div>
      <div style={{ padding: "18px 16px", display: "flex", flexDirection: "column", gap: 10 }}>
        <button className="bp-btn bp-btn-ghost" style={{ width: "100%" }} onClick={onAddVol}><Plus size={18} /> เพิ่มเล่มในชุดนี้</button>
        <button className="bp-btn" style={{ width: "100%", color: "#b23b22", background: "rgba(178,59,34,.08)" }} onClick={() => setConfirmDel(true)}>
          <Trash2 size={17} /> ลบชุดนี้
        </button>
      </div>

      {confirmDel && (
        <>
          <div className="bp-backdrop" style={{ zIndex: 62 }} onClick={() => setConfirmDel(false)} />
          <div className="bp-sheet" style={{ zIndex: 63, borderRadius: 18, bottom: "auto", top: "26%", left: 16, right: 16, maxWidth: 420 }}>
            <div className="bp-sheet-body">
              <div className="bp-serif" style={{ fontSize: 19, fontWeight: 600, marginBottom: 6, textAlign: "center" }}>ลบชุด “{series.title}”</div>
              <div style={{ fontSize: 13.5, color: "var(--ink-soft)", marginBottom: 18, textAlign: "center" }}>ชุดนี้มี {vols.length} เล่ม · เลือกวิธีลบ</div>
              <button className="bp-btn" style={{ width: "100%", background: "#b23b22", color: "#fff", marginBottom: 10 }} onClick={() => onDelete("all")}>
                <Trash2 size={16} /> ลบทั้งชุด (รวม {vols.length} เล่ม)
              </button>
              <button className="bp-btn bp-btn-ghost" style={{ width: "100%", marginBottom: 10 }} onClick={() => onDelete("detach")}>
                นำเล่มออกจากชุด (เก็บเล่มไว้เป็นเล่มเดี่ยว)
              </button>
              <button className="bp-btn bp-btn-ghost" style={{ width: "100%", border: 0 }} onClick={() => setConfirmDel(false)}>ยกเลิก</button>
            </div>
          </div>
        </>
      )}
    </div>
  );
}

/* ----------------------- form ----------------------- */
function FormScreen({ draft, setDraft, mode, series, customGenres, setCustomGenres, onCancel, onSave }) {
  const fileRef = useRef(null);
  const [busy, setBusy] = useState(false);
  const [touched, setTouched] = useState(false);
  const set = (patch) => setDraft((d) => ({ ...d, ...patch }));
  const asp = ASPECTS[draft.type] || [];
  const allGenres = [...(GENRES[draft.type] || []), ...((customGenres && customGenres[draft.type]) || [])];
  const seriesOptions = series.filter((s) => s.type === draft.type);
  const [newGenre, setNewGenre] = useState("");

  function changeType(t) {
    if (t === draft.type) return;
    set({ type: t, genres: [], scores: {}, comments: {}, seriesId: "", newSeries: "", volume: "" });
  }
  async function onFile(e) {
    const f = e.target.files && e.target.files[0];
    if (!f) return;
    setBusy(true);
    try { const url = await fileToDataURL(f); set({ cover: url }); } catch {}
    setBusy(false); e.target.value = "";
  }
  function toggleGenre(g) {
    set({ genres: draft.genres.includes(g) ? draft.genres.filter((x) => x !== g) : [...draft.genres, g] });
  }
  function addCustomGenre() {
    const g = newGenre.trim(); if (!g) return;
    if (!allGenres.includes(g)) setCustomGenres((c) => ({ ...c, [draft.type]: [...(c[draft.type] || []), g] }));
    if (!draft.genres.includes(g)) set({ genres: [...draft.genres, g] });
    setNewGenre("");
  }

  return (
    <div className="bp-screen">
      <div className="bp-screen-head">
        <button className="bp-back" onClick={onCancel}><X size={21} /> ยกเลิก</button>
        <div className="bp-screen-title">{mode === "edit" ? "แก้ไขหนังสือ" : "เพิ่มหนังสือ"}</div>
        <button className="bp-btn bp-btn-primary" style={{ padding: "9px 16px", fontSize: 14 }}
          onClick={() => { setTouched(true); onSave(); }}><Check size={17} /> บันทึก</button>
      </div>

      <div className="bp-form">
        {/* cover */}
        <div className="bp-field">
          <label className="bp-label">ปกหนังสือ <span className="bp-sub">ถ่ายรูปหรือเลือกจากคลังภาพ</span></label>
          <div className="bp-coverpick">
            <div className="bp-coverprev"><Cover book={draft} /></div>
            <div className="bp-cover-actions">
              <button className="bp-btn bp-btn-ghost" style={{ fontSize: 14, padding: "11px 14px" }}
                onClick={() => fileRef.current && fileRef.current.click()}>
                {busy ? "กำลังโหลด…" : <><Camera size={17} /> {draft.cover ? "เปลี่ยนรูปปก" : "เพิ่มรูปปก"}</>}
              </button>
              <span style={{ fontSize: 11.5, color: "var(--ink-faint)", lineHeight: 1.4 }}>
                <ImageIcon size={12} style={{ verticalAlign: "-2px" }} /> ถ้าไม่ใส่รูป จะใช้ปกสีอัตโนมัติพร้อมชื่อเรื่อง
              </span>
              {draft.cover && <button className="bp-cover-rm" onClick={() => set({ cover: null })}>ลบรูปปก</button>}
              <input ref={fileRef} type="file" accept="image/*" style={{ display: "none" }} onChange={onFile} />
            </div>
          </div>
        </div>

        {/* title */}
        <div className="bp-field">
          <label className="bp-label">ชื่อหนังสือ <span className="bp-req">*</span></label>
          <input className="bp-input" placeholder="เช่น วันพีซ, Overlord เล่ม 12" value={draft.title}
            onChange={(e) => set({ title: e.target.value })} />
          {touched && !draft.title.trim() && <div className="bp-note">กรุณาใส่ชื่อหนังสือ</div>}
        </div>

        {/* author */}
        <div className="bp-field">
          <label className="bp-label">ผู้แต่ง / นักวาด <span className="bp-sub">ไม่บังคับ</span></label>
          <input className="bp-input" placeholder="เช่น Eiichiro Oda หรือ เรื่อง X · ภาพ Y" value={draft.author || ""}
            onChange={(e) => set({ author: e.target.value })} />
        </div>

        {/* type */}
        <div className="bp-field">
          <label className="bp-label">ประเภท</label>
          <div className="bp-seg type">
            {TYPE_ORDER.map((t) => (
              <button key={t} data-t={t} className={draft.type === t ? "on" : ""} onClick={() => changeType(t)}>{TYPE_LABEL[t]}</button>
            ))}
          </div>
        </div>

        {/* series — optional, revealed by a tick */}
        <div className="bp-field">
          <label className="bp-checkrow">
            <input type="checkbox" checked={!!draft.inSeries}
              onChange={(e) => set(e.target.checked ? { inSeries: true } : { inSeries: false, seriesId: "", newSeries: "", volume: "" })} />
            <span className="bp-checkbox">{draft.inSeries && <Check size={14} />}</span>
            <span className="bp-check-label">เล่มนี้อยู่ในชุด / ซีรีส์ <span className="bp-sub">(มีหลายเล่ม)</span></span>
          </label>
          {draft.inSeries && (
            <div style={{ marginTop: 12 }}>
              <div className="bp-selwrap" style={{ marginBottom: 10 }}>
                <select className="bp-select" value={draft.newSeries ? "__new" : draft.seriesId}
                  onChange={(e) => {
                    if (e.target.value === "__new") set({ seriesId: "", newSeries: " " });
                    else set({ seriesId: e.target.value, newSeries: "" });
                  }}>
                  <option value="">— เลือกชุด —</option>
                  {seriesOptions.map((s) => <option key={s.id} value={s.id}>{s.title}</option>)}
                  <option value="__new">+ สร้างชุดใหม่…</option>
                </select>
                <ChevronDown size={18} />
              </div>
              {(draft.newSeries !== "") && (
                <input className="bp-input" placeholder="ชื่อชุดใหม่ เช่น วันพีซ" value={draft.newSeries}
                  onChange={(e) => set({ newSeries: e.target.value })} style={{ marginBottom: 10 }} autoFocus />
              )}
              {(draft.seriesId || draft.newSeries.trim()) && (
                <input className="bp-input" type="number" inputMode="numeric" placeholder="เล่มที่ (เช่น 1, 2, 12)"
                  value={draft.volume} onChange={(e) => set({ volume: e.target.value })} />
              )}
            </div>
          )}
        </div>

        {/* status / date / price */}
        <div className="bp-field">
          <label className="bp-label">สถานะการอ่าน</label>
          <div className="bp-seg">
            {Object.keys(STATUS_LABEL).map((s) => (
              <button key={s} className={draft.status === s ? "on" : ""} onClick={() => set({ status: s })}>{STATUS_LABEL[s]}</button>
            ))}
          </div>
        </div>
        <div style={{ display: "flex", gap: 12 }}>
          <div className="bp-field" style={{ flex: 1 }}>
            <label className="bp-label">วันที่</label>
            <DateField value={draft.date} onChange={(v) => set({ date: v })} />
          </div>
          <div className="bp-field" style={{ flex: 1 }}>
            <label className="bp-label">ราคา <span className="bp-sub">บาท</span></label>
            <div className="bp-moneyfield">
              <span className="bp-money-cur">฿</span>
              <input className="bp-input bp-money-input" type="number" inputMode="numeric" placeholder="0" value={draft.price}
                onChange={(e) => set({ price: e.target.value })} />
            </div>
          </div>
        </div>

        {/* genres */}
        <div className="bp-field">
          <label className="bp-label">แนวหนังสือ <span className="bp-sub">เลือกได้หลายแนว</span></label>
          <div className="bp-chips">
            {allGenres.map((g) => (
              <button key={g} className={`bp-chip ${draft.genres.includes(g) ? "on" : ""}`} onClick={() => toggleGenre(g)}>
                {draft.genres.includes(g) && <Check size={13} />}{g}
              </button>
            ))}
          </div>
          <div style={{ display: "flex", gap: 8, marginTop: 11 }}>
            <input className="bp-input" placeholder="เพิ่มแนวเอง…" value={newGenre}
              onChange={(e) => setNewGenre(e.target.value)}
              onKeyDown={(e) => { if (e.key === "Enter") addCustomGenre(); }} style={{ flex: 1 }} />
            <button className="bp-btn bp-btn-ghost" style={{ padding: "0 16px" }} onClick={addCustomGenre}><Plus size={18} /></button>
          </div>
        </div>

        {/* overall comment */}
        <div className="bp-field">
          <label className="bp-label">คอมเมนต์ของเล่มนี้ <span className="bp-sub">ความเห็นโดยรวม · ไม่บังคับ</span></label>
          <textarea className="bp-textarea" placeholder="สรุปสั้น ๆ ว่าเล่มนี้เป็นยังไง ชอบ/ไม่ชอบตรงไหน หรืออยากบอกอะไรกับตัวเองในอนาคต…"
            value={draft.note || ""} onChange={(e) => set({ note: e.target.value })} style={{ minHeight: 88 }} />
        </div>

        {/* scores */}
        <div className="bp-field">
          <label className="bp-label">ให้คะแนนรายด้าน <span className="bp-sub">ใส่เป็นตัวเลขเต็ม 10 ใส่ทศนิยมได้ (เช่น 8.5) แล้วจะแปลงเป็นดาว · เขียนรีวิวได้</span></label>
          {asp.map((a) => (
            <div className="bp-aspect" key={a.key}>
              <div className="bp-aspect-head">
                <div><div className="bp-aspect-name">{a.en}</div><div className="bp-aspect-th">{a.th}</div></div>
              </div>
              <ScoreField value={draft.scores[a.key] ?? null} onChange={(v) => set({ scores: { ...draft.scores, [a.key]: v } })} />
              <textarea className="bp-textarea" placeholder={`รีวิว / เหตุผลที่ให้คะแนนด้าน${a.th}…`}
                value={draft.comments[a.key] || ""} onChange={(e) => set({ comments: { ...draft.comments, [a.key]: e.target.value } })} />
            </div>
          ))}
        </div>

        <button className="bp-btn bp-btn-primary" style={{ width: "100%", marginBottom: 30 }}
          onClick={() => { setTouched(true); onSave(); }}><Check size={18} /> บันทึกหนังสือ</button>
      </div>
    </div>
  );
}

/* ----------------------- filter sheet ----------------------- */
function FilterSheet({ filters, setFilters, onClose, onClear }) {
  const set = (patch) => setFilters((f) => ({ ...f, ...patch }));
  const toggleStatus = (s) => set({ statuses: filters.statuses.includes(s) ? filters.statuses.filter((x) => x !== s) : [...filters.statuses, s] });
  const toggleGenre = (g) => set({ genres: filters.genres.includes(g) ? filters.genres.filter((x) => x !== g) : [...filters.genres, g] });
  const genrePool = filters.type === "all"
    ? [...new Set([...GENRES.manga, ...GENRES.novel, ...GENRES.general])]
    : GENRES[filters.type];
  const asp = filters.type !== "all" ? ASPECTS[filters.type] : null;
  const setAspect = (k, side, v) => set({ aspect: { ...filters.aspect, [k]: { ...(filters.aspect[k] || {}), [side]: v } } });

  const SORTS = [
    ["recent", "ล่าสุด"], ["title", "ชื่อ ก-ฮ"], ["scoreDesc", "คะแนนสูง→ต่ำ"],
    ["scoreAsc", "คะแนนต่ำ→สูง"], ["priceDesc", "ราคาสูง→ต่ำ"], ["priceAsc", "ราคาต่ำ→สูง"],
  ];

  return (
    <>
      <div className="bp-backdrop" onClick={onClose} />
      <div className="bp-sheet">
        <div className="bp-sheet-grip" />
        <div className="bp-sheet-head">
          <div className="bp-sheet-title">กรอง & เรียงลำดับ</div>
          <button className="bp-iconbtn" style={{ width: 34, height: 34 }} onClick={onClose}><X size={18} /></button>
        </div>
        <div className="bp-sheet-body">
          {/* sort */}
          <div className="bp-field">
            <label className="bp-label">เรียงลำดับ</label>
            <div className="bp-chips">
              {SORTS.map(([k, l]) => <button key={k} className={`bp-mini ${filters.sort === k ? "on" : ""}`} onClick={() => set({ sort: k })}>{l}</button>)}
            </div>
          </div>
          {/* type */}
          <div className="bp-field">
            <label className="bp-label">ประเภท</label>
            <div className="bp-seg type">
              <button className={filters.type === "all" ? "on" : ""} onClick={() => set({ type: "all", aspect: {} })}>ทั้งหมด</button>
              {TYPE_ORDER.map((t) => <button key={t} data-t={t} className={filters.type === t ? "on" : ""} onClick={() => set({ type: t, aspect: {} })}>{TYPE_LABEL[t]}</button>)}
            </div>
          </div>
          {/* status */}
          <div className="bp-field">
            <label className="bp-label">สถานะ</label>
            <div className="bp-chips">
              {Object.keys(STATUS_LABEL).map((s) => <button key={s} className={`bp-chip ${filters.statuses.includes(s) ? "on" : ""}`} onClick={() => toggleStatus(s)}>{STATUS_LABEL[s]}</button>)}
            </div>
          </div>
          {/* overall score */}
          <div className="bp-field">
            <label className="bp-label">คะแนนรวม <span className="bp-sub">0–10</span></label>
            <div className="bp-range">
              <input className="bp-input" type="number" placeholder="ต่ำสุด" value={filters.overallMin} onChange={(e) => set({ overallMin: e.target.value })} />
              <span>ถึง</span>
              <input className="bp-input" type="number" placeholder="สูงสุด" value={filters.overallMax} onChange={(e) => set({ overallMax: e.target.value })} />
            </div>
          </div>
          {/* per aspect */}
          {asp && (
            <div className="bp-field">
              <label className="bp-label">คะแนนรายด้าน <span className="bp-sub">เช่น ภาพสูง เนื้อเรื่องต่ำ</span></label>
              {asp.map((a) => (
                <div key={a.key} style={{ marginBottom: 10 }}>
                  <div style={{ fontSize: 12.5, fontWeight: 600, marginBottom: 6 }}>{a.en} <span style={{ color: "var(--ink-faint)", fontWeight: 400, fontSize: 11 }}>{a.th}</span></div>
                  <div className="bp-range">
                    <input className="bp-input" type="number" placeholder="ต่ำสุด" value={(filters.aspect[a.key] || {}).min || ""} onChange={(e) => setAspect(a.key, "min", e.target.value)} />
                    <span>ถึง</span>
                    <input className="bp-input" type="number" placeholder="สูงสุด" value={(filters.aspect[a.key] || {}).max || ""} onChange={(e) => setAspect(a.key, "max", e.target.value)} />
                  </div>
                </div>
              ))}
            </div>
          )}
          {/* price */}
          <div className="bp-field">
            <label className="bp-label">ราคา <span className="bp-sub">บาท</span></label>
            <div className="bp-range">
              <input className="bp-input" type="number" placeholder="ต่ำสุด" value={filters.priceMin} onChange={(e) => set({ priceMin: e.target.value })} />
              <span>ถึง</span>
              <input className="bp-input" type="number" placeholder="สูงสุด" value={filters.priceMax} onChange={(e) => set({ priceMax: e.target.value })} />
            </div>
            <div className="bp-preset">
              {[[0, 100], [100, 200], [200, 350], [350, 99999]].map(([a, b], i) => (
                <button key={i} className="bp-mini" onClick={() => set({ priceMin: String(a), priceMax: b === 99999 ? "" : String(b) })}>
                  {b === 99999 ? "350+ บาท" : `${a}-${b} บาท`}
                </button>
              ))}
            </div>
          </div>
          {/* date */}
          <div className="bp-field">
            <label className="bp-label">ช่วงวันที่</label>
            <div className="bp-range">
              <input className="bp-input" type="date" value={filters.dateFrom} onChange={(e) => set({ dateFrom: e.target.value })} />
              <span>ถึง</span>
              <input className="bp-input" type="date" value={filters.dateTo} onChange={(e) => set({ dateTo: e.target.value })} />
            </div>
          </div>
          {/* genres */}
          <div className="bp-field">
            <label className="bp-label">แนวหนังสือ <span className="bp-sub">มีแนวใดแนวหนึ่งก็เจอ</span></label>
            <div className="bp-chips">
              {genrePool.map((g) => <button key={g} className={`bp-chip ${filters.genres.includes(g) ? "on" : ""}`} onClick={() => toggleGenre(g)}>{g}</button>)}
            </div>
          </div>
        </div>
        <div className="bp-sheet-foot">
          <button className="bp-btn bp-btn-ghost" onClick={onClear}><RotateCcw size={16} /> ล้างตัวกรอง</button>
          <button className="bp-btn bp-btn-primary" onClick={onClose}>ดูผลลัพธ์</button>
        </div>
      </div>
    </>
  );
}

/* ----------------------- weights sheet ----------------------- */
function WeightSheet({ weights, setWeights, onClose, onReset, onLoadSample, onClearAll, accountEmail, onSignOut }) {
  const [type, setType] = useState("manga");
  const [confirmAct, setConfirmAct] = useState(null);
  const asp = ASPECTS[type];
  const tw = weights[type] || {};
  const total = asp.reduce((s, a) => s + (tw[a.key] != null ? tw[a.key] : 1), 0) || 1;
  const setW = (k, v) => setWeights((w) => ({ ...w, [type]: { ...(w[type] || {}), [k]: v } }));
  return (
    <>
      <div className="bp-backdrop" onClick={onClose} />
      <div className="bp-sheet">
        <div className="bp-sheet-grip" />
        <div className="bp-sheet-head">
          <div className="bp-sheet-title">น้ำหนักคะแนนแต่ละด้าน</div>
          <button className="bp-iconbtn" style={{ width: 34, height: 34 }} onClick={onClose}><X size={18} /></button>
        </div>
        <div className="bp-sheet-body">
          <p style={{ fontSize: 13, color: "var(--ink-soft)", lineHeight: 1.55, margin: "0 0 16px" }}>
            ปรับว่าด้านไหนสำคัญกว่ากันในการคิด “คะแนนรวม” ค่าเริ่มต้นคือเท่ากันทุกด้าน
            ตัวเลข % คือสัดส่วนที่ด้านนั้นมีผลต่อคะแนนรวม
          </p>
          <div className="bp-seg type" style={{ marginBottom: 18 }}>
            {TYPE_ORDER.map((t) => <button key={t} data-t={t} className={type === t ? "on" : ""} onClick={() => setType(t)}>{TYPE_LABEL[t]}</button>)}
          </div>
          {asp.map((a) => {
            const val = tw[a.key] != null ? tw[a.key] : 1;
            const pct = Math.round((val / total) * 100);
            return (
              <div className="bp-wrow" key={a.key}>
                <div className="bp-wrow-head">
                  <div><span className="bp-wrow-name">{a.en}</span> <span className="bp-wrow-th">{a.th}</span></div>
                  <span className="bp-wpct">{pct}%</span>
                </div>
                <input type="range" min="0" max="5" step="0.5" value={val} style={{ width: "100%" }}
                  onChange={(e) => setW(a.key, Number(e.target.value))} />
              </div>
            );
          })}
          <div style={{ borderTop: "1px solid var(--line)", marginTop: 6, paddingTop: 18 }}>
            <label className="bp-label">ข้อมูลตัวอย่าง <span className="bp-sub">สำหรับลองใช้งานชั้นหนังสือ</span></label>
            <div style={{ display: "flex", gap: 10 }}>
              <button className="bp-btn bp-btn-ghost" style={{ flex: 1, fontSize: 13.5, padding: "11px 12px" }} onClick={() => setConfirmAct("load")}><RotateCcw size={15} /> โหลดชุดตัวอย่าง</button>
              <button className="bp-btn bp-btn-danger" style={{ flex: 1, fontSize: 13.5, padding: "11px 12px" }} onClick={() => setConfirmAct("clear")}><Trash2 size={15} /> ล้างทั้งหมด</button>
            </div>
            <div style={{ fontSize: 11.5, color: "var(--ink-faint)", marginTop: 8, lineHeight: 1.45 }}>
              “โหลดชุดตัวอย่าง” จะเขียนทับด้วยรายการตัวอย่างหลายสิบเล่มจากหลายชุด เพื่อดูว่าระบบจัดชั้นทำงานได้
            </div>
          </div>
          {(accountEmail || onSignOut) && (
            <div style={{ borderTop: "1px solid var(--line)", marginTop: 18, paddingTop: 18 }}>
              <label className="bp-label">บัญชี <span className="bp-sub">ซิงก์ข้อมูลข้ามอุปกรณ์</span></label>
              {accountEmail && (
                <div style={{ display: "flex", alignItems: "center", gap: 9, fontSize: 13.5, color: "var(--ink)", marginBottom: 12 }}>
                  <User size={16} color="var(--accent)" /><span style={{ wordBreak: "break-all" }}>{accountEmail}</span>
                </div>
              )}
              {onSignOut && (
                <button className="bp-btn bp-btn-ghost" style={{ width: "100%" }} onClick={onSignOut}>ออกจากระบบ</button>
              )}
            </div>
          )}
        </div>
        <div className="bp-sheet-foot">
          <button className="bp-btn bp-btn-ghost" onClick={onReset}><RotateCcw size={16} /> รีเซ็ตให้เท่ากัน</button>
          <button className="bp-btn bp-btn-primary" onClick={onClose}>เสร็จสิ้น</button>
        </div>
      </div>
      {confirmAct && (
        <>
          <div className="bp-backdrop" style={{ zIndex: 62 }} onClick={() => setConfirmAct(null)} />
          <div className="bp-sheet" style={{ zIndex: 63, borderRadius: 18, bottom: "auto", top: "32%", left: 16, right: 16, maxWidth: 420 }}>
            <div className="bp-sheet-body" style={{ textAlign: "center" }}>
              <div className="bp-serif" style={{ fontSize: 19, fontWeight: 600, marginBottom: 8 }}>
                {confirmAct === "load" ? "โหลดชุดตัวอย่าง?" : "ล้างหนังสือทั้งหมด?"}
              </div>
              <div style={{ fontSize: 13.5, color: "var(--ink-soft)", marginBottom: 18 }}>
                {confirmAct === "load" ? "รายการปัจจุบันจะถูกแทนที่ด้วยชุดตัวอย่าง" : "หนังสือทั้งหมดจะถูกลบออกจากชั้น"}
              </div>
              <div style={{ display: "flex", gap: 10 }}>
                <button className="bp-btn bp-btn-ghost" style={{ flex: 1 }} onClick={() => setConfirmAct(null)}>ยกเลิก</button>
                <button className="bp-btn" style={{ flex: 1, background: confirmAct === "load" ? "var(--accent)" : "#b23b22", color: "#fff" }}
                  onClick={() => { confirmAct === "load" ? onLoadSample() : onClearAll(); setConfirmAct(null); onClose(); }}>ยืนยัน</button>
              </div>
            </div>
          </div>
        </>
      )}
    </>
  );
}

/* ----------------------- list rows ----------------------- */
function BookRow({ book, weights, onClick, label }) {
  const ov = overallScore(book, weights);
  return (
    <div className="bp-row" onClick={onClick}>
      <div className="bp-row-cover"><Cover book={book} /></div>
      <div className="bp-row-mid">
        <div className="bp-row-title">{label || (book.title + (book.volume ? ` เล่ม ${book.volume}` : ""))}</div>
        {book.author && <div className="bp-row-author">{book.author}</div>}
        <div className="bp-row-sub">
          <span className="bp-typechip" style={{ background: TYPE_COLOR[book.type] }}>{TYPE_LABEL[book.type]}</span>
          <span style={{ fontSize: 11, fontWeight: 600, color: STATUS_COLOR[book.status] }}>{STATUS_LABEL[book.status]}</span>
        </div>
      </div>
      <div className="bp-row-right">
        {ov != null
          ? <span style={{ display: "flex", alignItems: "center", gap: 5 }}><StarMeter value={ov} size={12} /><span className="bp-num" style={{ fontWeight: 700, fontSize: 12 }}>{ov.toFixed(1)}</span></span>
          : <span className="bp-num" style={{ color: "var(--ink-faint)" }}>—</span>}
        {book.price !== "" && book.price != null && <span className="bp-row-price">{book.price} บาท</span>}
      </div>
    </div>
  );
}

function SeriesRow({ series, vols, avg, onClick }) {
  const front = vols[0] || { title: series.title, type: series.type };
  return (
    <div className="bp-row" onClick={onClick}>
      <div className="bp-row-cover bp-row-stack"><Cover book={front} /></div>
      <div className="bp-row-mid">
        <div className="bp-row-title">{series.title}</div>
        <div className="bp-row-author">ชุด · {vols.length} เล่ม</div>
        <div className="bp-row-sub">
          <span className="bp-typechip" style={{ background: TYPE_COLOR[series.type] }}>{TYPE_LABEL[series.type]}</span>
        </div>
      </div>
      <div className="bp-row-right">
        {avg != null
          ? <span style={{ display: "flex", alignItems: "center", gap: 5 }}><StarMeter value={avg} size={12} /><span className="bp-num" style={{ fontWeight: 700, fontSize: 12 }}>{avg.toFixed(1)}</span></span>
          : <span className="bp-num" style={{ color: "var(--ink-faint)" }}>—</span>}
        <span className="bp-row-price">เฉลี่ย</span>
      </div>
    </div>
  );
}

/* ----------------------- wishlist ----------------------- */
function WishRow({ w, onEdit, onBuy, onDelete }) {
  return (
    <div className="bp-row" style={{ alignItems: "flex-start" }}>
      <div className="bp-row-cover" onClick={() => onEdit(w)}><Cover book={w} /></div>
      <div className="bp-row-mid">
        <div className="bp-row-title" onClick={() => onEdit(w)}>{w.title}</div>
        {w.author && <div className="bp-row-author">{w.author}</div>}
        <div className="bp-row-sub">
          <span className="bp-typechip" style={{ background: TYPE_COLOR[w.type] }}>{TYPE_LABEL[w.type]}</span>
          {w.targetPrice !== "" && w.targetPrice != null && <span className="bp-wl-target">~{w.targetPrice} บาท</span>}
        </div>
        {w.note && <div style={{ fontSize: 12.5, color: "var(--ink-soft)", marginTop: 6, lineHeight: 1.5 }}>{w.note}</div>}
        <div className="bp-wl-actions">
          <button className="bp-wl-buy" onClick={() => onBuy(w)}><Check size={13} /> ซื้อแล้ว · เข้าชั้น</button>
          <button className="bp-mini" onClick={() => onEdit(w)}>แก้ไข</button>
          <button className="bp-mini" style={{ color: "#b23b22" }} onClick={() => onDelete(w.id)}>ลบ</button>
        </div>
      </div>
    </div>
  );
}

function WishlistView({ wishlist, onEdit, onBuy, onDelete }) {
  return (
    <>
      <div className="bp-simple-head">
        <div className="bp-simple-title">อยากอ่าน</div>
        <div className="bp-simple-sub">{wishlist.length} เล่มที่อยากได้ · เก็บไว้เผื่อซื้อ แล้วกด “เข้าชั้น” เมื่อซื้อแล้ว</div>
      </div>
      <div className="bp-body">
        {wishlist.length ? (
          <div className="bp-list">{wishlist.map((w) => <WishRow key={w.id} w={w} onEdit={onEdit} onBuy={onBuy} onDelete={onDelete} />)}</div>
        ) : (
          <div className="bp-empty">
            <Heart size={44} />
            <div className="bp-e-title">ยังไม่มีรายการอยากอ่าน</div>
            <div className="bp-e-sub">กดปุ่ม “เพิ่มเล่มที่อยากอ่าน” ด้านล่าง<br />เพื่อเก็บเล่มที่สนใจไว้ก่อน</div>
          </div>
        )}
      </div>
    </>
  );
}

/* ----------------------- stats ----------------------- */
function GoalBar({ label, done, target }) {
  const pct = target > 0 ? Math.min(100, (done / target) * 100) : 0;
  const hit = target > 0 && done >= target;
  return (
    <div className="bp-goalbar">
      <div className="bp-goalbar-top"><span>{label}</span><span className="bp-goalbar-n">{done}/{target} เล่ม{hit ? " ✓" : ""}</span></div>
      <div className="bp-bar-track" style={{ height: 9 }}><div className="bp-bar-fill" style={{ width: `${Math.max(3, pct)}%`, background: hit ? "#4F8A5B" : "var(--accent)" }} /></div>
    </div>
  );
}

function StatBar({ label, pct, valText, color }) {
  return (
    <div className="bp-bar-row">
      <span className="bp-bar-label">{label}</span>
      <div className="bp-bar-track"><div className="bp-bar-fill" style={{ width: `${Math.max(2, pct)}%`, background: color }} /></div>
      <span className="bp-bar-val">{valText}</span>
    </div>
  );
}

function StatsView({ books, weights, seriesById, onOpen, goals, setGoals }) {
  const [editGoal, setEditGoal] = useState(false);
  const [gy, setGy] = useState(String(goals.yearTarget || ""));
  const [gm, setGm] = useState(String(goals.monthTarget || ""));
  useEffect(() => { setGy(String(goals.yearTarget || "")); setGm(String(goals.monthTarget || "")); }, [goals]);
  const now = new Date(); const yr = now.getFullYear(), mo = now.getMonth();
  const finishedThisYear = books.filter((b) => b.status === "finished" && b.date && new Date(b.date).getFullYear() === yr).length;
  const finishedThisMonth = books.filter((b) => b.status === "finished" && b.date && new Date(b.date).getFullYear() === yr && new Date(b.date).getMonth() === mo).length;
  function saveGoals() { setGoals({ yearTarget: Math.max(0, parseInt(gy, 10) || 0), monthTarget: Math.max(0, parseInt(gm, 10) || 0) }); setEditGoal(false); }

  const total = books.length;
  const finished = books.filter((b) => b.status === "finished").length;
  const priced = books.filter((b) => b.price !== "" && b.price != null).map((b) => Number(b.price));
  const spentTotal = priced.reduce((a, b) => a + b, 0);
  const scored = books.map((b) => overallScore(b, weights)).filter((x) => x != null);
  const avgAll = scored.length ? scored.reduce((a, b) => a + b, 0) / scored.length : null;

  const typeCounts = TYPE_ORDER.map((t) => ({ k: t, n: books.filter((b) => b.type === t).length })).filter((x) => x.n);
  const maxType = Math.max(1, ...typeCounts.map((x) => x.n));
  const statusCounts = STATUS_ORDER.map((s) => ({ k: s, n: books.filter((b) => b.status === s).length })).filter((x) => x.n);
  const maxStatus = Math.max(1, ...statusCounts.map((x) => x.n));
  const avgType = TYPE_ORDER.map((t) => {
    const arr = books.filter((b) => b.type === t).map((b) => overallScore(b, weights)).filter((x) => x != null);
    return { k: t, avg: arr.length ? arr.reduce((a, b) => a + b, 0) / arr.length : null };
  }).filter((x) => x.avg != null);
  const spendType = TYPE_ORDER.map((t) => ({ k: t, sum: books.filter((b) => b.type === t && b.price !== "" && b.price != null).reduce((a, b) => a + Number(b.price), 0) })).filter((x) => x.sum > 0);
  const maxSpend = Math.max(1, ...spendType.map((x) => x.sum));
  const gmap = {};
  books.forEach((b) => (b.genres || []).forEach((g) => { gmap[g] = (gmap[g] || 0) + 1; }));
  const topGenres = Object.entries(gmap).sort((a, b) => b[1] - a[1]).slice(0, 6);
  const maxGenre = Math.max(1, ...topGenres.map((x) => x[1]));
  const topRated = books.map((b) => ({ b, ov: overallScore(b, weights) })).filter((x) => x.ov != null).sort((a, b) => b.ov - a.ov).slice(0, 5);

  const baht = (n) => n.toLocaleString("th-TH");

  if (!total) return (
    <>
      <div className="bp-simple-head"><div className="bp-simple-title">สถิติ</div><div className="bp-simple-sub">ภาพรวมการอ่านและค่าใช้จ่าย</div></div>
      <div className="bp-empty"><BarChart3 size={44} /><div className="bp-e-title">ยังไม่มีข้อมูล</div><div className="bp-e-sub">เพิ่มหนังสือเข้าชั้นก่อน<br />แล้วสถิติจะแสดงที่นี่</div></div>
    </>
  );
  return (
    <>
      <div className="bp-simple-head"><div className="bp-simple-title">สถิติ</div><div className="bp-simple-sub">ภาพรวมการอ่านและค่าใช้จ่าย</div></div>
      <div className="bp-stats-wrap">
        <div className="bp-goal">
          <div className="bp-goal-head">
            <div className="bp-stat-h" style={{ margin: 0 }}><Trophy size={16} color="var(--accent)" /> เป้าหมายการอ่าน</div>
            <button className="bp-goal-edit" onClick={() => (editGoal ? saveGoals() : setEditGoal(true))}>
              {editGoal ? <><Check size={14} /> บันทึก</> : <><Pencil size={13} /> ตั้งเป้า</>}
            </button>
          </div>
          {editGoal ? (
            <div className="bp-goal-edit-row">
              <label>จบ/ปีนี้<input className="bp-input" type="number" inputMode="numeric" value={gy} onChange={(e) => setGy(e.target.value)} placeholder="เช่น 50" /></label>
              <label>จบ/เดือนนี้<input className="bp-input" type="number" inputMode="numeric" value={gm} onChange={(e) => setGm(e.target.value)} placeholder="เช่น 4" /></label>
            </div>
          ) : (goals.yearTarget || goals.monthTarget) ? (
            <>
              {goals.yearTarget > 0 && <GoalBar label={`ปีนี้ (${yr + 543})`} done={finishedThisYear} target={goals.yearTarget} />}
              {goals.monthTarget > 0 && <GoalBar label="เดือนนี้" done={finishedThisMonth} target={goals.monthTarget} />}
            </>
          ) : (
            <div className="bp-goal-empty">ยังไม่ได้ตั้งเป้า — กด “ตั้งเป้า” เพื่อกำหนดจำนวนเล่มที่อยากอ่านจบต่อปี/เดือน</div>
          )}
        </div>

        <div className="bp-statcards">
          <div className="bp-statcard"><div className="bp-sc-num">{total}</div><div className="bp-sc-label">เล่มในชั้น</div></div>
          <div className="bp-statcard"><div className="bp-sc-num">{finished}</div><div className="bp-sc-label">อ่านจบแล้ว</div></div>
          <div className="bp-statcard"><div className="bp-sc-num">{avgAll != null ? avgAll.toFixed(1) : "—"}<small>/10</small></div><div className="bp-sc-label">คะแนนเฉลี่ย</div></div>
          <div className="bp-statcard"><div className="bp-sc-num" style={{ fontSize: 22 }}>฿{baht(spentTotal)}</div><div className="bp-sc-label">ใช้จ่ายรวม</div></div>
        </div>

        <div className="bp-stat-section">
          <div className="bp-stat-h"><Bookmark size={16} color="var(--accent)" /> ตามสถานะ</div>
          {statusCounts.map(({ k, n }) => <StatBar key={k} label={STATUS_LABEL[k]} pct={(n / maxStatus) * 100} valText={`${n} เล่ม`} color={STATUS_COLOR[k]} />)}
        </div>

        <div className="bp-stat-section">
          <div className="bp-stat-h"><Layers size={16} color="var(--accent)" /> ตามประเภท</div>
          {typeCounts.map(({ k, n }) => <StatBar key={k} label={TYPE_LABEL[k]} pct={(n / maxType) * 100} valText={`${n} เล่ม`} color={TYPE_COLOR[k]} />)}
        </div>

        {avgType.length > 0 && (
          <div className="bp-stat-section">
            <div className="bp-stat-h"><Star size={16} color="var(--accent)" /> คะแนนเฉลี่ยตามประเภท</div>
            {avgType.map(({ k, avg }) => <StatBar key={k} label={TYPE_LABEL[k]} pct={(avg / 10) * 100} valText={`${avg.toFixed(1)}/10`} color={TYPE_COLOR[k]} />)}
          </div>
        )}

        {spendType.length > 0 && (
          <div className="bp-stat-section">
            <div className="bp-stat-h"><Wallet size={16} color="var(--accent)" /> ค่าใช้จ่ายตามประเภท</div>
            {spendType.map(({ k, sum }) => <StatBar key={k} label={TYPE_LABEL[k]} pct={(sum / maxSpend) * 100} valText={`฿${baht(sum)}`} color={TYPE_COLOR[k]} />)}
          </div>
        )}

        {topGenres.length > 0 && (
          <div className="bp-stat-section">
            <div className="bp-stat-h"><Tag size={16} color="var(--accent)" /> แนวที่มีเยอะสุด</div>
            {topGenres.map(([g, n]) => <StatBar key={g} label={g} pct={(n / maxGenre) * 100} valText={`${n}`} color="var(--accent)" />)}
          </div>
        )}

        {topRated.length > 0 && (
          <div className="bp-stat-section">
            <div className="bp-stat-h"><Trophy size={16} color="var(--accent)" /> คะแนนสูงสุด</div>
            {topRated.map(({ b, ov }, i) => (
              <div className="bp-toprow" key={b.id} style={{ cursor: "pointer" }} onClick={() => onOpen(b.id)}>
                <span className="bp-toprank">{i + 1}</span>
                <div className="bp-topcover"><Cover book={b} /></div>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ fontWeight: 600, fontSize: 13.5, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>
                    {b.seriesId && seriesById[b.seriesId] ? `${seriesById[b.seriesId].title} เล่ม ${b.volume || "-"}` : b.title}
                  </div>
                  <div style={{ fontSize: 11, color: "var(--ink-faint)" }}>{TYPE_LABEL[b.type]}{b.author ? ` · ${b.author}` : ""}</div>
                </div>
                <div style={{ display: "flex", alignItems: "center", gap: 6 }}><StarMeter value={ov} size={13} /><span style={{ fontWeight: 700, fontSize: 13 }}>{ov.toFixed(1)}</span></div>
              </div>
            ))}
          </div>
        )}
      </div>
    </>
  );
}

/* ----------------------- wishlist form ----------------------- */
function WlFormScreen({ wlDraft, setWlDraft, mode, customGenres, setCustomGenres, onCancel, onSave }) {
  const fileRef = useRef(null);
  const [busy, setBusy] = useState(false);
  const [touched, setTouched] = useState(false);
  const [newGenre, setNewGenre] = useState("");
  const set = (patch) => setWlDraft((d) => ({ ...d, ...patch }));
  const allGenres = [...(GENRES[wlDraft.type] || []), ...((customGenres && customGenres[wlDraft.type]) || [])];
  function changeType(t) { if (t === wlDraft.type) return; set({ type: t, genres: [] }); }
  async function onFile(e) { const f = e.target.files && e.target.files[0]; if (!f) return; setBusy(true); try { const u = await fileToDataURL(f); set({ cover: u }); } catch {} setBusy(false); e.target.value = ""; }
  function toggleGenre(g) { set({ genres: wlDraft.genres.includes(g) ? wlDraft.genres.filter((x) => x !== g) : [...wlDraft.genres, g] }); }
  function addCustomGenre() { const g = newGenre.trim(); if (!g) return; if (!allGenres.includes(g)) setCustomGenres((c) => ({ ...c, [wlDraft.type]: [...(c[wlDraft.type] || []), g] })); if (!wlDraft.genres.includes(g)) set({ genres: [...wlDraft.genres, g] }); setNewGenre(""); }
  return (
    <div className="bp-screen">
      <div className="bp-screen-head">
        <button className="bp-back" onClick={onCancel}><X size={21} /> ยกเลิก</button>
        <div className="bp-screen-title">{mode === "edit" ? "แก้ไขรายการอยากอ่าน" : "เพิ่มเล่มที่อยากอ่าน"}</div>
        <button className="bp-btn bp-btn-primary" style={{ padding: "9px 16px", fontSize: 14 }} onClick={() => { setTouched(true); onSave(); }}><Check size={17} /> บันทึก</button>
      </div>
      <div className="bp-form">
        <div className="bp-field">
          <label className="bp-label">ปก <span className="bp-sub">ไม่บังคับ</span></label>
          <div className="bp-coverpick">
            <div className="bp-coverprev"><Cover book={wlDraft} /></div>
            <div className="bp-cover-actions">
              <button className="bp-btn bp-btn-ghost" style={{ fontSize: 14, padding: "11px 14px" }} onClick={() => fileRef.current && fileRef.current.click()}>
                {busy ? "กำลังโหลด…" : <><Camera size={17} /> {wlDraft.cover ? "เปลี่ยนรูปปก" : "เพิ่มรูปปก"}</>}
              </button>
              {wlDraft.cover && <button className="bp-cover-rm" onClick={() => set({ cover: null })}>ลบรูปปก</button>}
              <input ref={fileRef} type="file" accept="image/*" style={{ display: "none" }} onChange={onFile} />
            </div>
          </div>
        </div>
        <div className="bp-field">
          <label className="bp-label">ชื่อหนังสือ <span className="bp-req">*</span></label>
          <input className="bp-input" placeholder="ชื่อเล่มที่อยากอ่าน" value={wlDraft.title} onChange={(e) => set({ title: e.target.value })} />
          {touched && !wlDraft.title.trim() && <div className="bp-note">กรุณาใส่ชื่อหนังสือ</div>}
        </div>
        <div className="bp-field">
          <label className="bp-label">ผู้แต่ง / นักวาด <span className="bp-sub">ไม่บังคับ</span></label>
          <input className="bp-input" placeholder="เช่น Daisuke Ashihara" value={wlDraft.author || ""} onChange={(e) => set({ author: e.target.value })} />
        </div>
        <div className="bp-field">
          <label className="bp-label">ประเภท</label>
          <div className="bp-seg type">
            {TYPE_ORDER.map((t) => <button key={t} data-t={t} className={wlDraft.type === t ? "on" : ""} onClick={() => changeType(t)}>{TYPE_LABEL[t]}</button>)}
          </div>
        </div>
        <div className="bp-field">
          <label className="bp-label">งบที่ตั้งไว้ <span className="bp-sub">บาท · ไม่บังคับ</span></label>
          <div className="bp-moneyfield">
            <span className="bp-money-cur">฿</span>
            <input className="bp-input bp-money-input" type="number" inputMode="numeric" placeholder="75" value={wlDraft.targetPrice} onChange={(e) => set({ targetPrice: e.target.value })} />
          </div>
        </div>
        <div className="bp-field">
          <label className="bp-label">แนวหนังสือ <span className="bp-sub">เลือกได้หลายแนว</span></label>
          <div className="bp-chips">
            {allGenres.map((g) => <button key={g} className={`bp-chip ${wlDraft.genres.includes(g) ? "on" : ""}`} onClick={() => toggleGenre(g)}>{wlDraft.genres.includes(g) && <Check size={13} />}{g}</button>)}
          </div>
          <div style={{ display: "flex", gap: 8, marginTop: 11 }}>
            <input className="bp-input" placeholder="เพิ่มแนวเอง…" value={newGenre} onChange={(e) => setNewGenre(e.target.value)} onKeyDown={(e) => { if (e.key === "Enter") addCustomGenre(); }} style={{ flex: 1 }} />
            <button className="bp-btn bp-btn-ghost" style={{ padding: "0 16px" }} onClick={addCustomGenre}><Plus size={18} /></button>
          </div>
        </div>
        <div className="bp-field">
          <label className="bp-label">โน้ต <span className="bp-sub">ทำไมถึงอยากอ่าน · ไม่บังคับ</span></label>
          <textarea className="bp-textarea" placeholder="เช่น เพื่อนแนะนำ, เห็นรีวิวดี, รอลดราคา…" value={wlDraft.note || ""} onChange={(e) => set({ note: e.target.value })} />
        </div>
        <button className="bp-btn bp-btn-primary" style={{ width: "100%", marginBottom: 30 }} onClick={() => { setTouched(true); onSave(); }}><Check size={18} /> บันทึก</button>
      </div>
    </div>
  );
}
