"use strict";
/* Gấu Trắng Bắc Cực — cùng nhân vật với Gấu Trắng Học Tiếng Anh:
   tai nghe xanh mòng két, khăn đỏ đan, má hồng, ngồi trên băng.
   Vẽ SVG để đổi tư thế được mà không cần tải ảnh: chào / lắng nghe / ngạc nhiên / ăn mừng. */
function gauTrang(pose, size){
  pose = pose || "hello";
  var mouth = pose==="wow" ? '<ellipse cx="100" cy="118" rx="9" ry="12" fill="#5a2d2d"/><ellipse cx="100" cy="123" rx="5" ry="5" fill="#e77"/>'
    : pose==="listen" ? '<path d="M92 116 q8 6 16 0" stroke="#263238" stroke-width="3.5" fill="none" stroke-linecap="round"/>'
    : '<path d="M100 108 v6 M100 114 q-12 10 -20 2 M100 114 q12 10 20 2" stroke="#263238" stroke-width="3.5" fill="none" stroke-linecap="round"/>';
  var eyes = pose==="wow"
    ? '<circle cx="74" cy="92" r="10" fill="#1b2430"/><circle cx="126" cy="92" r="10" fill="#1b2430"/><circle cx="77" cy="88" r="3.5" fill="#fff"/><circle cx="129" cy="88" r="3.5" fill="#fff"/>'
    : pose==="party"
    ? '<path d="M63 94 q11 -12 22 0 M115 94 q11 -12 22 0" stroke="#1b2430" stroke-width="5" fill="none" stroke-linecap="round"/>'
    : '<circle cx="74" cy="93" r="8.5" fill="#1b2430"/><circle cx="126" cy="93" r="8.5" fill="#1b2430"/><circle cx="77" cy="89" r="3" fill="#fff"/><circle cx="129" cy="89" r="3" fill="#fff"/><circle cx="71" cy="97" r="1.6" fill="#fff"/><circle cx="123" cy="97" r="1.6" fill="#fff"/>';
  var brows = pose==="wow" ? '<path d="M62 74 q12 -8 24 -2 M114 72 q12 -6 24 2" stroke="#263238" stroke-width="4" fill="none" stroke-linecap="round"/>'
    : '<path d="M64 78 q10 -5 20 -1 M116 77 q10 -4 20 1" stroke="#263238" stroke-width="4" fill="none" stroke-linecap="round"/>';
  var arms = "";
  if(pose==="hello") arms='<g class="gau-wave"><ellipse cx="172" cy="98" rx="15" ry="30" fill="#fff" stroke="#263238" stroke-width="4" transform="rotate(28 172 98)"/><circle cx="183" cy="72" r="6" fill="#f4c7c3"/></g><ellipse cx="30" cy="168" rx="14" ry="27" fill="#fff" stroke="#263238" stroke-width="4" transform="rotate(18 30 168)"/>';
  else if(pose==="listen") arms='<ellipse cx="176" cy="86" rx="14" ry="26" fill="#fff" stroke="#263238" stroke-width="4" transform="rotate(-32 176 86)"/><ellipse cx="30" cy="168" rx="14" ry="27" fill="#fff" stroke="#263238" stroke-width="4" transform="rotate(18 30 168)"/><g stroke="#2f9df4" stroke-width="4" fill="none" stroke-linecap="round"><path d="M186 40 q10 12 0 26"/><path d="M196 30 q16 18 0 40"/></g>';
  else if(pose==="wow") arms='<ellipse cx="24" cy="130" rx="14" ry="27" fill="#fff" stroke="#263238" stroke-width="4" transform="rotate(42 24 130)"/><ellipse cx="176" cy="130" rx="14" ry="27" fill="#fff" stroke="#263238" stroke-width="4" transform="rotate(-42 176 130)"/><text x="172" y="36" font-size="30" font-weight="900" fill="#ff8a3d">?</text>';
  else if(pose==="party") arms='<ellipse cx="22" cy="96" rx="14" ry="29" fill="#fff" stroke="#263238" stroke-width="4" transform="rotate(35 22 96)"/><ellipse cx="178" cy="96" rx="14" ry="29" fill="#fff" stroke="#263238" stroke-width="4" transform="rotate(-35 178 96)"/><g><circle cx="16" cy="40" r="4" fill="#ff6b9d"/><circle cx="188" cy="52" r="4" fill="#ffc531"/><rect x="34" y="18" width="8" height="4" rx="2" fill="#34c759" transform="rotate(30 38 20)"/><rect x="162" y="14" width="8" height="4" rx="2" fill="#2f9df4" transform="rotate(-25 166 16)"/></g>';
  else arms='<ellipse cx="30" cy="168" rx="14" ry="27" fill="#fff" stroke="#263238" stroke-width="4" transform="rotate(18 30 168)"/><ellipse cx="170" cy="168" rx="14" ry="27" fill="#fff" stroke="#263238" stroke-width="4" transform="rotate(-18 170 168)"/>';
  return '<svg class="gau-svg" viewBox="0 0 200 228" '+(size?'width="'+size+'" height="'+Math.round(size*1.14)+'"':'')+' role="img" aria-label="Gấu Trắng Bắc Cực đeo tai nghe và khăn đỏ">'
  +'<ellipse cx="100" cy="214" rx="82" ry="12" fill="#bfe6f7"/><path d="M28 210 l18-8 22 5 20-7 24 6 22-5 20 7 18 2-8 10H38z" fill="#e3f4fd" stroke="#9fd0ea" stroke-width="3"/>'
  +'<circle cx="46" cy="48" r="21" fill="#fff" stroke="#263238" stroke-width="4"/><circle cx="154" cy="48" r="21" fill="#fff" stroke="#263238" stroke-width="4"/>'
  +'<circle cx="46" cy="50" r="10" fill="#f4c7c3"/><circle cx="154" cy="50" r="10" fill="#f4c7c3"/>'
  +'<ellipse cx="100" cy="172" rx="58" ry="46" fill="#fff" stroke="#263238" stroke-width="4"/>'
  +'<ellipse cx="100" cy="180" rx="34" ry="32" fill="#f2f8fc"/>'
  +'<ellipse cx="62" cy="208" rx="20" ry="11" fill="#fff" stroke="#263238" stroke-width="4"/><ellipse cx="138" cy="208" rx="20" ry="11" fill="#fff" stroke="#263238" stroke-width="4"/>'
  +arms
  +'<ellipse cx="100" cy="92" rx="63" ry="57" fill="#fff" stroke="#263238" stroke-width="4"/>'
  +'<path d="M88 38 q4-14 12-16 q2 8 6 10 q6-8 12-8 q-2 12-8 16z" fill="#fff" stroke="#263238" stroke-width="3.5"/>'
  // tai nghe xanh mòng két
  +'<path d="M40 82 a62 62 0 0 1 120 0" fill="none" stroke="#0e7d8c" stroke-width="11" stroke-linecap="round"/>'
  +'<rect x="24" y="74" width="26" height="46" rx="13" fill="#14a3b5" stroke="#0b5f6b" stroke-width="4"/><rect x="150" y="74" width="26" height="46" rx="13" fill="#14a3b5" stroke="#0b5f6b" stroke-width="4"/>'
  +'<rect x="31" y="84" width="12" height="26" rx="6" fill="#0e7d8c"/><rect x="157" y="84" width="12" height="26" rx="6" fill="#0e7d8c"/>'
  +(pose==="listen"?'<path d="M163 118 q4 22 -22 26" fill="none" stroke="#0b5f6b" stroke-width="5" stroke-linecap="round"/><circle cx="138" cy="144" r="7" fill="#263238"/>':'')
  +brows+eyes
  +'<ellipse cx="58" cy="110" rx="10" ry="6" fill="#f9b8b0" opacity=".85"/><ellipse cx="142" cy="110" rx="10" ry="6" fill="#f9b8b0" opacity=".85"/>'
  +'<ellipse cx="100" cy="108" rx="24" ry="17" fill="#f2f8fc"/>'
  +'<ellipse cx="100" cy="102" rx="10" ry="7" fill="#1b2430"/><ellipse cx="96" cy="99" rx="3" ry="2" fill="#5b6b7d"/>'
  +mouth
  // khăn đỏ đan
  +'<path d="M42 138 q58 20 116 0 l4 22 q-62 20 -124 0z" fill="#d94f3d" stroke="#8f2b1f" stroke-width="4"/>'
  +'<path d="M58 144 v16 M76 148 v16 M94 150 v16 M112 150 v16 M130 148 v16 M146 144 v14" stroke="#b23a2b" stroke-width="3.5" stroke-linecap="round"/>'
  +'<path d="M138 158 l22 8-6 34-20-6z" fill="#d94f3d" stroke="#8f2b1f" stroke-width="4"/><path d="M140 194 l-2 10 M148 197 l0 10" stroke="#8f2b1f" stroke-width="3.5" stroke-linecap="round"/>'
  +'</svg>';
}
window.gauTrang = gauTrang;
