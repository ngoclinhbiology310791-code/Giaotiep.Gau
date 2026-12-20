"use strict";
/* Gấu Trắng Bắc Cực — bản béo mũm mĩm (2026-12-21, theo yêu cầu của Linh:
   "làm lại hình gấu trắng cho béo mũm mĩm và đẹp hơn").
   Vẫn là bạn gấu của Gấu Trắng Học Tiếng Anh — tai nghe xanh mòng két, khăn đỏ
   đan, má hồng, ngồi trên tảng băng — nhưng nay má phúng phính tràn ra hai bên,
   thân hình quả lê với bụng phệ mềm màu kem, tai nhỏ xíu, tay chân ngắn mũm và
   hai bàn chân hồng chìa ra phía trước như gấu bông ngồi.
   SVG thuần vẽ bằng mã: gradient, bóng đổ mềm, mũi đan khăn, ánh sáng trên
   tai nghe. Không ảnh ngoài, không CDN, chạy offline.

   API giữ nguyên: gauTrang(pose, size) với viewBox 0 0 200 228 như cũ, nên
   bố cục của app không tốn thêm đất — gấu béo hơn trong đúng khung cũ.
   Tư thế cũ: "hello" chào vẫy tay · "listen" lắng nghe · "wow" ngạc nhiên
              "party" ăn mừng · (tên lạ / không truyền gì khác) ngồi yên ôm bụng
   Tư thế mới: "cheer" cổ vũ giơ nắm tay · "sleep" ngủ · "think" suy nghĩ     */
var __gauUid = 0;
function gauTrang(pose, size){
  pose = pose || "hello";
  if(["hello","listen","wow","party","cheer","sleep","think"].indexOf(pose) < 0) pose = "idle";
  var u = "gau" + (++__gauUid) + "-";   /* mỗi bạn gấu một bộ id gradient riêng */
  var OUT = "#42536e";                  /* nét viền xanh xám mềm, không đen cứng */

  /* ---- hình khối chính -------------------------------------------------- */
  /* Đầu: hẹp ở trán, phình to nhất ở hai má thấp, cằm ngắn chìm vào khăn. */
  var headD = "M100 25 C129 25 150 42 155 68 C157 79 163 89 164 102"
            + " C165 123 148 136 124 141 C108 144 92 144 76 141"
            + " C52 136 35 123 36 102 C37 89 43 79 45 68 C50 42 71 25 100 25 Z";
  /* Thân quả lê: vai thu sau khăn, hông và bụng tràn ra, đáy bẹt vì đang ngồi. */
  var bodyD = "M100 110 C66 110 40 126 30 154 C21 180 31 204 60 211"
            + " C80 216 120 216 140 211 C169 204 179 180 170 154"
            + " C160 126 134 110 100 110 Z";
  var scarfD = "M37 122 C58 136 142 136 163 122 C169 132 167 145 155 152"
             + " C128 164 72 164 45 152 C33 145 31 132 37 122 Z";
  var tailD  = "M134 140 L160 133 C166 150 166 168 161 185 L136 179"
             + " C132 166 132 152 134 140 Z";

  function defs(){
    return '<defs>'
    + '<radialGradient id="'+u+'fur" cx="42%" cy="30%" r="78%">'
    +   '<stop offset="0%" stop-color="#ffffff"/><stop offset="52%" stop-color="#f3f8fc"/>'
    +   '<stop offset="84%" stop-color="#d9e5f1"/><stop offset="100%" stop-color="#bfd3e7"/></radialGradient>'
    + '<radialGradient id="'+u+'body" cx="46%" cy="18%" r="85%">'
    +   '<stop offset="0%" stop-color="#ffffff"/><stop offset="48%" stop-color="#eef5fa"/>'
    +   '<stop offset="82%" stop-color="#d3e1ef"/><stop offset="100%" stop-color="#b4cade"/></radialGradient>'
    + '<radialGradient id="'+u+'belly" cx="50%" cy="30%" r="75%">'
    +   '<stop offset="0%" stop-color="#fffbf2"/><stop offset="62%" stop-color="#fdf0dc"/>'
    +   '<stop offset="100%" stop-color="#f2d9b8"/></radialGradient>'
    + '<radialGradient id="'+u+'blush" cx="50%" cy="50%" r="50%">'
    +   '<stop offset="0%" stop-color="#ff9d9d" stop-opacity=".85"/>'
    +   '<stop offset="55%" stop-color="#ffb3ab" stop-opacity=".5"/>'
    +   '<stop offset="100%" stop-color="#ffc4bc" stop-opacity="0"/></radialGradient>'
    + '<linearGradient id="'+u+'teal" x1="0" y1="0" x2="1" y2="1">'
    +   '<stop offset="0%" stop-color="#35c8c4"/><stop offset="48%" stop-color="#149cae"/>'
    +   '<stop offset="100%" stop-color="#0a6d85"/></linearGradient>'
    + '<linearGradient id="'+u+'teald" x1="0" y1="0" x2="0" y2="1">'
    +   '<stop offset="0%" stop-color="#0e7d92"/><stop offset="100%" stop-color="#084e63"/></linearGradient>'
    + '<linearGradient id="'+u+'red" x1="0" y1="0" x2="0" y2="1">'
    +   '<stop offset="0%" stop-color="#f47a62"/><stop offset="45%" stop-color="#e1503c"/>'
    +   '<stop offset="100%" stop-color="#b73427"/></linearGradient>'
    + '<linearGradient id="'+u+'ice" x1="0" y1="0" x2="0" y2="1">'
    +   '<stop offset="0%" stop-color="#f2fbff"/><stop offset="100%" stop-color="#b9e0f4"/></linearGradient>'
    + '<linearGradient id="'+u+'icef" x1="0" y1="0" x2="0" y2="1">'
    +   '<stop offset="0%" stop-color="#a5d3ec"/><stop offset="100%" stop-color="#6fadd4"/></linearGradient>'
    + '<radialGradient id="'+u+'nose" cx="38%" cy="28%" r="80%">'
    +   '<stop offset="0%" stop-color="#5c6a82"/><stop offset="55%" stop-color="#323d52"/>'
    +   '<stop offset="100%" stop-color="#1e2635"/></radialGradient>'
    + '<clipPath id="'+u+'scarfclip"><path d="'+scarfD+'"/></clipPath>'
    + '<clipPath id="'+u+'tailclip"><path d="'+tailD+'"/></clipPath>'
    + '<clipPath id="'+u+'headclip"><path d="'+headD+'"/></clipPath>'
    + '<clipPath id="'+u+'bodyclip"><path d="'+bodyD+'"/></clipPath>'
    + '</defs>';
  }

  /* Mũi đan: hàng chữ V so le nhau, một lớp tối và một lớp sáng lệch nửa nhịp
     để sợi len trông nổi lên chứ không phải họa tiết in phẳng. */
  function knit(x0, x1, y0, y1, w, h){
    var dark = "", lite = "", row = 0, x, y;
    for(y = y0; y < y1; y += h, row++){
      var off = (row % 2) * (w / 2);
      for(x = x0 - w + off; x < x1 + w; x += w){
        dark += "M" + x + " " + y + " l" + (w/2) + " " + (h*0.82) + " l" + (w/2) + " " + (-h*0.82) + " ";
        lite += "M" + x + " " + (y+1.6) + " l" + (w/2) + " " + (h*0.82) + " l" + (w/2) + " " + (-h*0.82) + " ";
      }
    }
    return '<path d="'+lite+'" fill="none" stroke="#ff9a80" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" opacity=".45"/>'
         + '<path d="'+dark+'" fill="none" stroke="#93271b" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" opacity=".42"/>';
  }

  /* ---- tảng băng -------------------------------------------------------- */
  function ice(){
    return '<ellipse cx="100" cy="216" rx="90" ry="10" fill="#5b93b8" opacity=".28"/>'
    + '<path d="M12 203 C12 196 30 190 58 187 L74 192 L96 186 L122 191 L146 187'
    + ' C172 190 188 196 188 203 L180 218 C160 224 128 226 100 226 C72 226 40 224 20 218 Z"'
    + ' fill="url(#'+u+'icef)" stroke="#5f9cc4" stroke-width="3" stroke-linejoin="round"/>'
    + '<path d="M12 203 C12 196 30 190 58 187 L74 192 L96 186 L122 191 L146 187'
    + ' C172 190 188 196 188 203 C188 210 148 215 100 215 C52 215 12 210 12 203 Z"'
    + ' fill="url(#'+u+'ice)" stroke="#7db4d6" stroke-width="3" stroke-linejoin="round"/>'
    + '<path d="M40 216 l6 6 M86 219 l4 5 M150 217 l-6 6" stroke="#8fc0de" stroke-width="3" stroke-linecap="round"/>'
    + '<path d="M26 200 q6-3 12 0 M164 198 q6-3 11 1" stroke="#ffffff" stroke-width="3.5" fill="none" stroke-linecap="round" opacity=".9"/>'
    /* bóng của gấu đổ trên mặt băng */
    + '<ellipse cx="100" cy="207" rx="72" ry="9" fill="#6fa8c9" opacity=".38"/>';
  }

  /* ---- tay chân --------------------------------------------------------- */
  /* Một cánh tay ngắn mũm: viên nang lông, bóng ở mép trong. */
  function arm(cx, cy, rx, ry, rot, cls){
    return '<g'+(cls?' class="'+cls+'"':'')+' transform="rotate('+rot+' '+cx+' '+cy+')">'
      + '<ellipse cx="'+cx+'" cy="'+cy+'" rx="'+rx+'" ry="'+ry+'" fill="url(#'+u+'body)" stroke="'+OUT+'" stroke-width="3.5"/>'
      + '<path d="M'+(cx-rx+4)+' '+(cy-ry+10)+' q-3 '+(ry)+' 2 '+(ry*1.5)+'" fill="none" stroke="#ffffff" stroke-width="4" stroke-linecap="round" opacity=".8"/>'
      + '</g>';
  }
  /* Lòng bàn tay hồng khi gấu chìa tay ra: đệm lớn + ba ngón. */
  function pad(cx, cy, s, rot){
    return '<g transform="rotate('+(rot||0)+' '+cx+' '+cy+')">'
      + '<ellipse cx="'+cx+'" cy="'+(cy+3*s)+'" rx="'+(7*s)+'" ry="'+(5.6*s)+'" fill="#f6a8a0"/>'
      + '<circle cx="'+(cx-7.5*s)+'" cy="'+(cy-4.5*s)+'" r="'+(3*s)+'" fill="#f6a8a0"/>'
      + '<circle cx="'+cx+'" cy="'+(cy-7*s)+'" r="'+(3.3*s)+'" fill="#f6a8a0"/>'
      + '<circle cx="'+(cx+7.5*s)+'" cy="'+(cy-4.5*s)+'" r="'+(3*s)+'" fill="#f6a8a0"/>'
      + '</g>';
  }
  function foot(cx, rot, flip){
    return '<g transform="rotate('+rot+' '+cx+' 203)">'
      + '<ellipse cx="'+cx+'" cy="203" rx="22.5" ry="14.5" fill="url(#'+u+'body)" stroke="'+OUT+'" stroke-width="3.5"/>'
      + '<ellipse cx="'+(cx+1*flip)+'" cy="206" rx="11.5" ry="7.4" fill="#f7b3aa"/>'
      + '<circle cx="'+(cx-11*flip)+'" cy="196.5" r="3.8" fill="#f7b3aa"/>'
      + '<circle cx="'+(cx-1*flip)+'" cy="194.5" r="4.2" fill="#f7b3aa"/>'
      + '<circle cx="'+(cx+9*flip)+'" cy="195.5" r="3.8" fill="#f7b3aa"/>'
      + '</g>';
  }

  /* Tay giơ lên nằm sau đầu và thân; tay buông/ôm bụng nằm trước thân. */
  /* Tay giơ cao: cánh tay nấp sau đầu, còn bàn tay tròn xoe với đệm hồng
     phải vượt hẳn lên trên chụp tai nghe thì bé mới thấy gấu đang vẫy. */
  function upArm(f){  /* f=1 tay trái của người xem, f=-1 tay phải */
    var ax = 100 - 76*f, px = 100 - 82*f;
    return arm(ax, 72, 12.5, 22, f*26)
      + '<circle cx="'+px+'" cy="50" r="16.5" fill="url(#'+u+'fur)" stroke="'+OUT+'" stroke-width="3.5"/>'
      + pad(px, 50, 1.12, f*14);
  }
  var armsBack = "", armsFront = "", pawsFront = "";
  if(pose === "hello"){
    armsBack = '<g class="gau-wave">' + upArm(-1) + '</g>';
    armsFront = arm(37, 172, 13.5, 23, 24);
  } else if(pose === "party"){
    armsBack = upArm(1) + upArm(-1);
  } else if(pose === "cheer"){
    armsBack = arm(176, 70, 12.5, 22, -24)
             + '<circle cx="182" cy="48" r="16.5" fill="url(#'+u+'fur)" stroke="'+OUT+'" stroke-width="3.5"/>'
             + '<path d="M171 42 q6 6 12 2 M182 37 q6 5 11 1" fill="none" stroke="'+OUT+'" stroke-width="2.6" stroke-linecap="round" opacity=".6"/>';
    armsFront = arm(54, 180, 13.5, 25, -42);   /* tay kia vỗ bụng */
  } else if(pose === "listen"){
    armsBack = arm(178, 130, 13.5, 30, -12);
    armsFront = arm(37, 172, 13.5, 23, 24);
    /* bàn tay áp vào chụp tai nghe, như đang nghe cho rõ */
    /* cần micro vẽ ở lớp trước cùng, không thì khăn đỏ che mất */
    pawsFront = '<path d="M164 112 C170 130 156 140 136 138" fill="none" stroke="#084e63" stroke-width="6.5" stroke-linecap="round"/>'
              + '<path d="M164 112 C170 130 156 140 136 138" fill="none" stroke="#149cae" stroke-width="3" stroke-linecap="round"/>'
              + '<ellipse cx="129" cy="138" rx="11" ry="8" fill="#33405a" stroke="#1e2635" stroke-width="2.5" transform="rotate(-8 129 138)"/>'
              + '<circle cx="126" cy="138" r="3.2" fill="#ff7a6b"/>'
              + '<ellipse cx="170" cy="102" rx="13" ry="17" fill="url(#'+u+'fur)" stroke="'+OUT+'" stroke-width="3.5" transform="rotate(-14 170 102)"/>'
              + '<path d="M163 90 q-2 8 1 15" fill="none" stroke="'+OUT+'" stroke-width="2.4" stroke-linecap="round" opacity=".45"/>';
  } else if(pose === "wow"){
    armsFront = arm(36, 150, 13, 28, -12) + arm(164, 150, 13, 28, 12);
    /* hai tay ôm má — má càng phúng phính hơn */
    pawsFront = '<ellipse cx="45" cy="108" rx="13" ry="17" fill="url(#'+u+'fur)" stroke="'+OUT+'" stroke-width="3.5" transform="rotate(18 45 108)"/>'
              + '<ellipse cx="155" cy="108" rx="13" ry="17" fill="url(#'+u+'fur)" stroke="'+OUT+'" stroke-width="3.5" transform="rotate(-18 155 108)"/>'
              + '<path d="M40 96 q-1 7 2 13 M160 96 q1 7-2 13" fill="none" stroke="'+OUT+'" stroke-width="2.4" stroke-linecap="round" opacity=".45"/>';
  } else if(pose === "think"){
    armsFront = arm(37, 172, 13.5, 23, 24) + arm(158, 160, 13, 27, 30);
    pawsFront = '<ellipse cx="133" cy="119" rx="12" ry="14.5" fill="url(#'+u+'fur)" stroke="'+OUT+'" stroke-width="3.5" transform="rotate(-24 133 119)"/>'
              + '<path d="M128 109 q-1 7 2 12" fill="none" stroke="'+OUT+'" stroke-width="2.4" stroke-linecap="round" opacity=".45"/>';
  } else if(pose === "sleep"){
    /* hai tay ôm trọn cái bụng phệ */
    armsFront = arm(57, 182, 13.5, 26, -52) + arm(143, 182, 13.5, 26, 52);
  } else { /* idle: hai tay đặt hờ trên bụng */
    armsFront = arm(54, 180, 13.5, 25, -42) + arm(146, 180, 13.5, 25, 42);
  }

  /* ---- khuôn mặt -------------------------------------------------------- */
  function eye(cx, cy, big, dx, dy){
    var rx = big ? 10.4 : 9.2, ry = big ? 12.4 : 11.4;
    dx = dx || 0; dy = dy || 0;
    return '<ellipse cx="'+(cx+dx)+'" cy="'+(cy+dy)+'" rx="'+rx+'" ry="'+ry+'" fill="#26314a"/>'
      + '<ellipse cx="'+(cx+dx)+'" cy="'+(cy+dy+ry*0.45)+'" rx="'+(rx*0.72)+'" ry="'+(ry*0.5)+'" fill="#3d5a7a" opacity=".8"/>'
      + '<circle cx="'+(cx+dx+3.2)+'" cy="'+(cy+dy-4.2)+'" r="3.6" fill="#ffffff"/>'
      + '<circle cx="'+(cx+dx-3.4)+'" cy="'+(cy+dy+3.6)+'" r="1.9" fill="#ffffff" opacity=".95"/>'
      + '<circle cx="'+(cx+dx+4.6)+'" cy="'+(cy+dy+1.4)+'" r="1.2" fill="#bfe6ff"/>';
  }
  var brows, eyes, mouth, extra = "";
  var brow = function(d){ return '<path d="'+d+'" fill="none" stroke="#5a6b88" stroke-width="4" stroke-linecap="round"/>'; };
  var line = function(d,w){ return '<path d="'+d+'" fill="none" stroke="#33405a" stroke-width="'+(w||3.6)+'" stroke-linecap="round" stroke-linejoin="round"/>'; };

  if(pose === "wow"){
    brows = brow("M60 66 q11-8 23-4") + brow("M117 62 q12-4 23 4");
    eyes = eye(72, 88, true) + eye(128, 88, true);
    mouth = '<ellipse cx="100" cy="117" rx="8.5" ry="10.5" fill="#6e3038"/>'
          + '<ellipse cx="100" cy="122" rx="5" ry="5" fill="#f08a8a"/>';
  } else if(pose === "party"){
    brows = brow("M61 68 q11-7 22-3") + brow("M117 65 q11-4 22 3");
    eyes = line("M60 90 q12-14 24 0", 5.5) + line("M116 90 q12-14 24 0", 5.5);
    mouth = '<path d="M82 110 q18 24 36 0 q-3 18-18 18 q-15 0-18-18 Z" fill="#6e3038"/>'
          + '<path d="M90 124 q10-7 20 0 q-2 6-10 6 q-8 0-10-6 Z" fill="#f08a8a"/>';
  } else if(pose === "sleep"){
    brows = brow("M62 74 q10-4 20-1") + brow("M118 73 q10-3 20 1");
    eyes = line("M61 88 q11 9 22 0", 5) + line("M117 88 q11 9 22 0", 5);
    mouth = '<ellipse cx="100" cy="115" rx="5" ry="6" fill="#6e3038"/>';
    /* bong bóng mũi phập phồng */
    extra = '<circle cx="113" cy="112" r="7" fill="#cdeaf8" opacity=".8" stroke="#8fc6e4" stroke-width="2"/>'
          + '<circle cx="110.5" cy="109.5" r="2.2" fill="#ffffff" opacity=".95"/>';
  } else if(pose === "think"){
    brows = brow("M61 70 q11-6 22-2") + brow("M116 64 q12-6 23 0");
    eyes = eye(72, 88, false, 4, -3) + eye(128, 88, false, 4, -3);
    mouth = line("M92 116 q8-4 16 0", 3.6);
  } else if(pose === "listen"){
    brows = brow("M62 70 q10-6 21-2") + brow("M117 68 q11-4 21 2");
    eyes = eye(72, 88, false, 3, 0) + eye(128, 88, false, 3, 0);
    mouth = '<path d="M90 112 q10 9 20 0 q-2 11-10 11 q-8 0-10-11 Z" fill="#6e3038"/>'
          + '<path d="M94 120 q6-4 12 0 q-1 4-6 4 q-5 0-6-4 Z" fill="#f08a8a"/>';
  } else if(pose === "cheer"){
    brows = brow("M60 66 q11 0 22 6") + brow("M140 66 q-11 0-22 6");
    eyes = eye(72, 90, true) + eye(128, 90, true);
    mouth = '<path d="M83 110 q17 22 34 0 q-3 17-17 17 q-14 0-17-17 Z" fill="#6e3038"/>'
          + '<path d="M91 123 q9-6 18 0 q-2 6-9 6 q-7 0-9-6 Z" fill="#f08a8a"/>';
  } else if(pose === "hello"){
    brows = brow("M62 70 q10-6 21-2") + brow("M117 68 q11-4 21 2");
    eyes = eye(72, 88, false) + eye(128, 88, false);
    mouth = '<path d="M86 111 q14 17 28 0 q-2 14-14 14 q-12 0-14-14 Z" fill="#6e3038"/>'
          + '<path d="M92 121 q8-5 16 0 q-2 5-8 5 q-6 0-8-5 Z" fill="#f08a8a"/>';
  } else {
    brows = brow("M62 70 q10-6 21-2") + brow("M117 68 q11-4 21 2");
    eyes = eye(72, 88, false) + eye(128, 88, false);
    /* miệng chữ ω kinh điển của gấu bông */
    mouth = line("M100 106 v5 M100 111 q-3 9-12 8 q-7-1-8-7 M100 111 q3 9 12 8 q7-1 8-7", 3.6);
  }

  /* Đầu nghiêng nhẹ cho có hồn: nghe thì ghé tai, ngủ thì gật gù. */
  var tilt = pose === "sleep" ? 5 : pose === "listen" ? -4 : pose === "think" ? 3 : 0;

  function head(){
    var s = '<g transform="rotate('+tilt+' 100 134)">';
    /* tai nhỏ xíu, lấp ló sau gọng tai nghe */
    [48, 152].forEach(function(cx){
      s += '<circle cx="'+cx+'" cy="31" r="16.5" fill="url(#'+u+'fur)" stroke="'+OUT+'" stroke-width="3.5"/>'
         + '<circle cx="'+cx+'" cy="33" r="8.5" fill="#f4b8b0"/>'
         + '<circle cx="'+cx+'" cy="35" r="5" fill="#e99a94" opacity=".8"/>';
    });
    s += '<path d="'+headD+'" fill="url(#'+u+'fur)" stroke="'+OUT+'" stroke-width="3.5" stroke-linejoin="round"/>';
    /* bóng và ánh sáng trên lông */
    s += '<g clip-path="url(#'+u+'headclip)">'
      +  '<path d="M164 60 C150 78 152 112 138 142 L170 142 L170 50 Z" fill="#a9c2da" opacity=".35"/>'
      +  '<path d="M36 84 C42 108 40 126 50 142 L30 142 L30 76 Z" fill="#a9c2da" opacity=".22"/>'
      +  '<ellipse cx="76" cy="46" rx="34" ry="18" fill="#ffffff" opacity=".85"/>'
      +  '<ellipse cx="100" cy="140" rx="46" ry="12" fill="#9db8d2" opacity=".3"/>'
      /* vài sợi lông má */
      +  '<path d="M44 116 q6 3 7 9 M156 116 q-6 3-7 9" fill="none" stroke="#b8cbdf" stroke-width="3" stroke-linecap="round"/>'
      +  '</g>';
    /* má hồng to, tan dần, nằm thấp trên hai má phúng phính */
    s += '<ellipse cx="57" cy="107" rx="17" ry="11" fill="url(#'+u+'blush)"/>'
       + '<ellipse cx="143" cy="107" rx="17" ry="11" fill="url(#'+u+'blush)"/>'
       + '<path d="M50 104 l5 3 M58 102 l5 3 M137 102 l5 3 M145 104 l5 3" stroke="#f28d8d" stroke-width="2.2" stroke-linecap="round" opacity=".65"/>';
    /* mõm kem rộng */
    s += '<ellipse cx="100" cy="108" rx="29" ry="20" fill="#fff4e4"/>'
       + '<ellipse cx="100" cy="108" rx="29" ry="20" fill="none" stroke="#ecd9bf" stroke-width="2" opacity=".8"/>'
       + brows + eyes
       + '<path d="M84 99 C84 92 92 88 100 88 C108 88 116 92 116 99 C116 106 108 110 100 110 C92 110 84 106 84 99 Z" fill="url(#'+u+'nose)"/>'
       + '<ellipse cx="93" cy="94" rx="5.5" ry="3" fill="#ffffff" opacity=".75" transform="rotate(-18 93 94)"/>'
       + mouth + extra;
    /* ---- tai nghe xanh mòng két ---- */
    s += '<path d="M40 84 C40 40 66 15 100 15 C134 15 160 40 160 84" fill="none" stroke="#084e63" stroke-width="14" stroke-linecap="round"/>'
       + '<path d="M40 84 C40 40 66 15 100 15 C134 15 160 40 160 84" fill="none" stroke="url(#'+u+'teal)" stroke-width="10" stroke-linecap="round"/>'
       + '<path d="M52 48 C62 28 80 19 98 18" fill="none" stroke="#a8ecec" stroke-width="3.5" stroke-linecap="round" opacity=".9"/>';
    [1, -1].forEach(function(f){
      var cx = 100 - 62*f;   /* f=1: chụp trái x=38 · f=-1: chụp phải x=162 */
      s += '<g transform="rotate('+(f*4)+' '+cx+' 90)">'
        +  '<rect x="'+(cx-15)+'" y="59" width="30" height="55" rx="15" fill="url(#'+u+'teal)" stroke="#084e63" stroke-width="3.5"/>'
        +  '<rect x="'+(cx-15+ (f>0?17:2))+'" y="64" width="11" height="45" rx="5.5" fill="url(#'+u+'teald)"/>'
        +  '<ellipse cx="'+(cx-4*f)+'" cy="86.5" rx="9" ry="17" fill="#0d7f95"/>'
        +  '<ellipse cx="'+(cx-4*f)+'" cy="86.5" rx="9" ry="17" fill="none" stroke="#0a6276" stroke-width="2.5"/>'
        /* bông tuyết trên chụp tai — dấu hiệu riêng của bạn gấu này */
        +  '<g stroke="#c9f2f0" stroke-width="2.4" stroke-linecap="round">'
        +  '<path d="M'+(cx-4*f)+' 77.5 v18 M'+(cx-4*f-7)+' 82 l14 9 M'+(cx-4*f+7)+' 82 l-14 9"/></g>'
        +  '<path d="M'+(cx-10*f)+' 66 q-3 10-2 20" fill="none" stroke="#a8ecec" stroke-width="3.5" stroke-linecap="round" opacity=".85"/>'
        +  '</g>';
    });
    /* chỏm lông dựng trên đỉnh đầu, trước gọng tai nghe */
    s += '<path d="M85 31 C81 21 84 12 91 8 C92 14 95 17 99 19 C100 11 105 5 112 5'
       + ' C113 11 115 15 119 17 C123 12 129 11 133 14 C130 23 122 30 112 32'
       + ' C103 28 93 28 85 31 Z" fill="#ffffff" stroke="'+OUT+'" stroke-width="3.2" stroke-linejoin="round"/>';
    s += '</g>';
    return s;
  }

  /* ---- hiệu ứng quanh gấu ----------------------------------------------- */
  function star(cx, cy, r, fill){
    var d = "";
    for(var i = 0; i < 10; i++){
      var a = -Math.PI/2 + i*Math.PI/5, rr = i % 2 ? r*0.46 : r;
      d += (i ? "L" : "M") + (cx + rr*Math.cos(a)).toFixed(1) + " " + (cy + rr*Math.sin(a)).toFixed(1);
    }
    return '<path d="'+d+'Z" fill="'+fill+'" stroke="#d9930d" stroke-width="2" stroke-linejoin="round"/>';
  }
  var fx = "";
  if(pose === "hello"){
    fx = '<g fill="none" stroke="#ffc531" stroke-width="4" stroke-linecap="round">'
       + '<path d="M158 22 q8-6 16-4 M150 36 q5-8 12-11"/></g>' + star(22, 34, 8, "#ffd23f");
  } else if(pose === "listen"){
    fx = '<g fill="none" stroke="#1aa3b8" stroke-width="4.5" stroke-linecap="round">'
       + '<path d="M180 30 q11 12 0 26"/><path d="M189 20 q17 20 0 42" opacity=".55"/></g>'
       + '<circle cx="174" cy="43" r="4" fill="#ffc531"/>';
  } else if(pose === "wow"){
    fx = star(24, 40, 10, "#ffd23f") + star(180, 30, 8, "#ffd23f")
       + '<text x="168" y="66" font-size="34" font-weight="900" fill="#ff8a3d" stroke="#d96a1e" stroke-width="1">?</text>'
       + '<circle cx="16" cy="72" r="4" fill="#5ec8e6"/><circle cx="190" cy="96" r="4" fill="#ff8fb5"/>';
  } else if(pose === "party"){
    var cols = ["#ff6b9d","#ffc531","#34c759","#2f9df4","#ff8a3d","#9b7bff"];
    var bits = [[18,34,0],[44,16,1],[78,8,2],[122,8,3],[156,16,4],[184,36,5],
                [8,64,3],[194,66,1],[30,8,4],[172,8,0],[100,4,0],[60,24,5],[142,24,2]];
    fx = bits.map(function(b, i){
      return i % 3 === 2
        ? '<circle cx="'+b[0]+'" cy="'+b[1]+'" r="4.4" fill="'+cols[b[2]]+'"/>'
        : '<rect x="'+(b[0]-6)+'" y="'+(b[1]-3)+'" width="12" height="5.5" rx="2.7" fill="'+cols[b[2]]+'" transform="rotate('+((i*47)%140-70)+' '+b[0]+' '+b[1]+')"/>';
    }).join("") + star(100, 20, 9, "#ffd23f");
  } else if(pose === "cheer"){
    fx = star(24, 44, 13, "#ffd23f") + star(48, 18, 8, "#ffe07a")
       + '<g stroke="#ffc531" stroke-width="4" stroke-linecap="round">'
       + '<path d="M150 26 l-6-10 M170 18 v-12 M188 28 l7-9"/></g>'
       + '<circle cx="14" cy="84" r="4" fill="#5ec8e6"/>';
  } else if(pose === "sleep"){
    fx = '<path d="M34 18 a17 17 0 1 0 12 28 a13.5 13.5 0 1 1-12-28 Z" fill="#ffd23f" stroke="#d9930d" stroke-width="2.5" stroke-linejoin="round"/>'
       + '<g font-family="Verdana, sans-serif" font-weight="900" fill="#5b8fd6">'
       + '<text x="154" y="58" font-size="20">z</text>'
       + '<text x="166" y="40" font-size="27">z</text>'
       + '<text x="174" y="18" font-size="34" fill="#3f74c4">Z</text></g>'
       + star(66, 16, 6, "#ffe07a");
  } else if(pose === "think"){
    fx = '<g fill="#ffffff" stroke="#b9d2e8" stroke-width="3">'
       + '<circle cx="156" cy="52" r="5"/><circle cx="168" cy="38" r="8"/>'
       + '<ellipse cx="176" cy="18" rx="20" ry="14"/></g>'
       + '<text x="168" y="27" font-size="22" font-weight="900" fill="#ff8a3d">?</text>';
  }

  return '<svg class="gau-svg" viewBox="0 0 200 228" '
    + (size ? 'width="'+size+'" height="'+Math.round(size*1.14)+'" ' : '')
    + 'role="img" aria-label="Gấu Trắng Bắc Cực béo mũm mĩm đeo tai nghe và khăn đỏ">'
    + defs() + ice() + armsBack
    /* thân */
    + '<path d="'+bodyD+'" fill="url(#'+u+'body)" stroke="'+OUT+'" stroke-width="3.5" stroke-linejoin="round"/>'
    + '<g clip-path="url(#'+u+'bodyclip)">'
    +   '<path d="M172 130 C158 156 160 192 146 216 L176 216 L176 124 Z" fill="#a9c2da" opacity=".35"/>'
    +   '<path d="M28 140 C36 170 34 196 44 216 L22 216 L22 134 Z" fill="#a9c2da" opacity=".2"/>'
    + '</g>'
    /* bụng phệ màu kem, có rốn */
    + '<ellipse cx="100" cy="184" rx="48" ry="33" fill="url(#'+u+'belly)"/>'
    + '<ellipse cx="100" cy="184" rx="48" ry="33" fill="none" stroke="#e8cfaa" stroke-width="2.5" opacity=".9"/>'
    + '<path d="M96 196 q4 4 8 0" fill="none" stroke="#d9b98d" stroke-width="2.6" stroke-linecap="round"/>'
    /* bóng khăn đổ xuống bụng */
    + '<ellipse cx="100" cy="159" rx="52" ry="9" fill="#8aa6c2" opacity=".28"/>'
    + foot(53, -13, 1) + foot(147, 13, -1)
    + armsFront
    + head()
    /* đuôi khăn buông trên bụng, rồi vòng khăn quấn cổ */
    + '<g>'
    +   '<path d="'+tailD+'" fill="url(#'+u+'red)" stroke="#8f2b1f" stroke-width="3.5" stroke-linejoin="round"/>'
    +   '<g clip-path="url(#'+u+'tailclip)">' + knit(128, 170, 128, 190, 11, 9)
    +     '<path d="M157 130 C163 150 163 170 159 188 L170 188 L170 128 Z" fill="#7e2015" opacity=".3"/></g>'
    +   '<g stroke="#8f2b1f" stroke-width="3.4" stroke-linecap="round">'
    +     '<path d="M140 180 l-2 11 M148 182 l-1 11 M156 184 l1 11 M161 185 l3 10"/></g>'
    +   '<g stroke="#e1503c" stroke-width="2" stroke-linecap="round">'
    +     '<path d="M140 180 l-2 11 M148 182 l-1 11 M156 184 l1 11 M161 185 l3 10"/></g>'
    + '</g>'
    + '<path d="'+scarfD+'" fill="url(#'+u+'red)" stroke="#8f2b1f" stroke-width="3.5" stroke-linejoin="round"/>'
    + '<g clip-path="url(#'+u+'scarfclip)">' + knit(28, 172, 116, 168, 12, 9.5)
    +   '<ellipse cx="100" cy="120" rx="72" ry="11" fill="#7e2015" opacity=".32"/>'
    +   '<path d="M30 160 C70 170 130 170 170 160 L170 172 L30 172 Z" fill="#7e2015" opacity=".28"/>'
    + '</g>'
    + '<path d="M37 122 C58 136 142 136 163 122" fill="none" stroke="#ff9a80" stroke-width="3" stroke-linecap="round" opacity=".8"/>'
    + pawsFront + fx
    + '</svg>';
}
window.gauTrang = gauTrang;
