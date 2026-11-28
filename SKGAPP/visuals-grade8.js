(function () {
  'use strict';
  window.MATH_VISUAL_GRADES = window.MATH_VISUAL_GRADES || {};
  const green = '#16766a', pale = '#dceee3', gold = '#e4ac62', blue = '#829ebe', ink = '#213c44';
  const attr = value => String(value).replace(/[&<>"']/g, ch => ({ '&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;', "'":'&#39;' }[ch]));
  const text = (x, y, s, size = 16, color = ink, anchor = 'middle') => window.MathFormat.svgText(x, y, s, String(s).includes('/') ? Math.max(20, size) : size, color, anchor);
  const line = (x, y, a, b, color = green, dash = false) => `<line x1="${x}" y1="${y}" x2="${a}" y2="${b}" stroke="${color}" stroke-width="2.5"${dash ? ' stroke-dasharray="5 4"' : ''}/>`;
  const rect = (x, y, w, h, fill = pale) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${fill}" stroke="${green}" stroke-width="2"/>`;
  const poly = (points, fill = pale) => `<polygon points="${points}" fill="${fill}" stroke="${green}" stroke-width="2.5"/>`;
  const circle = (x, y, r, fill = gold) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${fill}" stroke="${green}" stroke-width="2"/>`;
  const panel = (title, body, caption) => ({ title, body, caption });
  const arrow = (x, y, a, b) => line(x,y,a,b) + poly(`${a},${b} ${a-7},${b-4} ${a-7},${b+4}`,green);
  function tiles(title, labels, caption) {
    const w = 260 / labels.length;
    return panel(title, labels.map((s,i)=>rect(50+i*w,55,w,80,i%2?gold:pale)+text(50+(i+0.5)*w,100,s)).join('') + text(180,166,'Cùng phần biến → gộp hệ số'),caption);
  }
  function area(title, a, b, c, d, caption) {
    const samples = { a: 3, b: 2, x: 3, t: 3 };
    const value = label => {
      const result = samples[label] ?? Number(label);
      if (!Number.isFinite(result) || result <= 0) throw new Error(`Unsupported area-model length: ${label}`);
      return result;
    };
    const [av,bv,cv,dv] = [a,b,c,d].map(value);
    const scale = 140 / Math.max(av+bv,cv+dv);
    const [w1,w2,h1,h2] = [av,bv,cv,dv].map(n=>n*scale);
    const x = 180-(w1+w2)/2, y = 35;
    const left = x+w1/2, right = x+w1+w2/2, top = y+h1/2, bottom = y+h1+h2/2;
    return panel(title, rect(x,y,w1,h1)+rect(x+w1,y,w2,h1,gold)+rect(x,y+h1,w1,h2,blue)+rect(x+w1,y+h1,w2,h2,gold)+
      text(left,23,a)+text(right,23,b)+text(x-20,top+5,c)+text(x-20,bottom+5,d)+
      text(left,top+5,`${a}·${c}`)+text(right,top+5,`${b}·${c}`)+text(left,bottom+5,`${a}·${d}`)+text(right,bottom+5,`${b}·${d}`),caption);
  }
  function bars(title, values, labels, caption, unit = '') {
    const max = Math.max(...values), scale = 100/max;
    return panel(title,line(45,170,320,170,ink)+line(45,170,45,35,ink)+text(28,174,'0',14)+
      values.map((v,i)=>{ const step=240/values.length,x=60+i*step,w=Math.min(50,step-25),h=v*scale;return rect(x,170-h,w,h,i%2?gold:pale)+text(x+w/2,160-h,String(Math.round(v*100)/100).replace('.',','),14)+text(x+w/2,193,labels[i],14);}).join('')+text(48,23,unit,14,ink,'start'),caption);
  }
  function graph(title, a, b, caption, second) {
    const X=x=>150+30*x,Y=y=>130-20*y;
    let body='';
    for(let x=-3;x<=5;x++)body+=line(X(x),30,X(x),190,pale);
    for(let y=-3;y<=5;y++)body+=line(60,Y(y),310,Y(y),pale);
    body+=line(50,Y(0),320,Y(0),ink)+line(X(0),195,X(0),20,ink)+text(327,135,'x')+text(150,15,'y')+text(162,146,'O',14);
    [-2,-1,1,2,3,4,5].forEach(x=>body+=text(X(x),147,String(x),14));
    [-2,-1,1,2,3,4,5].forEach(y=>body+=text(137,Y(y)+5,String(y),14,ink,'end'));
    function plot(aa,bb,color) {
      const pts=[];
      for(let x=-3;x<=5;x+=0.02){const y=aa*x+bb;if(y>=-3&&y<=5)pts.push(`${X(x).toFixed(1)},${Y(y).toFixed(1)}`);}
      return `<polyline points="${pts.join(' ')}" fill="none" stroke="${color}" stroke-width="3"/>`;
    }
    body+=plot(a,b,green);
    if(second)body+=plot(second[0],second[1],blue);
    const x0=0,y0=b,x1=1,y1=a+b;
    if(y0>=-3&&y0<=5)body+=circle(X(x0),Y(y0),3,green);
    if(y1>=-3&&y1<=5)body+=circle(X(x1),Y(y1),3,green);
    return panel(title,body,caption);
  }
  function quad(type, title, caption) {
    const pts = type==='trap'?[[100,50],[250,50],[300,160],[50,160]]:
      type==='rhomb'?[[180,45],[295,100],[180,155],[65,100]]:
      type==='square'?[[122.5,35],[237.5,35],[237.5,150],[122.5,150]]:
      type==='para'?[[100,45],[290,45],[250,160],[60,160]]:
      type==='plain'?[[80,50],[255,35],[290,150],[60,165]]:[[75,45],[285,45],[285,160],[75,160]];
    let body=poly(pts.map(p=>p.join(',')).join(' '));
    pts.forEach((p,i)=>body+=text(p[0]+(p[0]<180?-13:13),p[1]+(i<2?-12:20),'ABCD'[i]));
    body+=line(...pts[0],...pts[2],blue,true)+line(...pts[1],...pts[3],blue,true);
    if(['rect','square'].includes(type)){
      pts.forEach((p,i)=>{const sx=i===0||i===3?1:-1,sy=i<2?1:-1;body+=line(p[0]+sx*12,p[1],p[0]+sx*12,p[1]+sy*12)+line(p[0]+sx*12,p[1]+sy*12,p[0],p[1]+sy*12);});
    }
    if(type==='rhomb')body+=line(180,100,192,100)+line(192,100,192,112)+line(192,112,180,112);
    if(type==='trap')body+=text(180,193,'AB ∥ CD; ∠A = ∠B',16);
    if(type==='para')body+=text(180,193,'AB ∥ CD; AD ∥ BC',16);
    if(type==='rect')body+=text(180,193,'AC = BD; OA = OC',16);
    if(type==='rhomb')body+=text(180,197,'AB = BC = CD = DA',16);
    if(type==='square')body+=text(180,197,'4 cạnh bằng; 4 góc vuông',16);
    if(type==='plain')body+=text(180,197,'Hai tam giác: 180° + 180°',16);
    return panel(title,body,caption);
  }
  function triangle(mode, title, caption) {
    let body=poly('180,30 65,145 295,145')+text(180,22,'A')+text(48,161,'B')+text(313,161,'C');
    if(mode==='bisector'){
      // AB = AC in this illustration, so the internal bisector meets the midpoint.
      body+=line(180,30,180,145,gold)+text(180,161,'D')+
        `<path d="M166 47 Q180 62 194 47 M171 53 Q180 62 189 53" fill="none" stroke="${gold}" stroke-width="2"/>`+
        text(102,103,'AB')+text(258,103,'AC')+text(180,196,'BD/DC = AB/AC',16);
    }else{
      const k=mode==='mid'?0.5:1/3, dx=180+(65-180)*k,ex=180+(295-180)*k,y=30+115*k;
      body+=line(dx,y,ex,y,gold)+text(dx-17,y,'D')+text(ex+17,y,'E')+
        text(180,160,mode==='mid'?'AD = DB; AE = EC':'DE ∥ BC',16);
      if(mode==='mid')body+=text(180,196,'DE = BC/2',14);
      else body+=text(180,196,'AD/AB = AE/AC',14);
    }
    return panel(title,body,caption);
  }
  function similar(title, caption, right = false) {
    const small='35,160 35,100 115,160';
    const large='175,160 175,40 335,160';
    let body=poly(small)+poly(large,gold)+text(80,174,'3 : 4 : 5',16)+text(245,174,'6 : 8 : 10',16)+text(180,202,'Cạnh tương ứng cùng tỉ lệ',16);
    // Labels show ratios, not lengths to scale; right triangles have exact 3:4:5 shapes.
    if(right)body+=line(35,148,47,148)+line(47,148,47,160)+line(175,148,187,148)+line(187,148,187,160);
    return panel(title,body,caption);
  }
  function rightTriangle(title, caption, labels=['6','8','10']) {
    return panel(title,poly('95,165 95,45 255,165')+line(95,153,107,153)+line(107,153,107,165)+
      text(73,108,labels[0])+text(175,189,labels[1])+text(193,93,labels[2])+text(180,207,'Góc vuông → c² = a² + b²',14),caption);
  }
  function dice(title, selected, caption) {
    const faces=[1,2,3,4,5,6];
    return panel(title,faces.map((n,i)=>{const x=45+(i%3)*95,y=35+Math.floor(i/3)*75;return rect(x,y,65,55,selected.includes(n)?gold:pale)+text(x+32,y+35,String(n),20);}).join('')+text(180,194,'6 mặt đồng khả năng',16),caption);
  }
  function probability(title, m, n, caption) {
    return panel(title,rect(50,70,260,65)+rect(50,70,260*m/n,65,gold)+text(180,47,`${m} thuận lợi / ${n} kết quả`)+text(180,168,`Tỉ lệ = ${m}/${n}`),caption);
  }
  function fraction(title, numerator, denominator, caption) {
    return panel(title,rect(50,45,260,110)+text(180,78,numerator,20)+line(75,95,285,95,ink)+text(180,125,denominator,20)+text(180,190,'Mẫu ban đầu phải khác 0',16),caption);
  }
  function balance(title, left, right, caption) {
    return panel(title,poly('180,100 158,168 202,168',blue)+line(60,72,300,72)+line(90,72,90,105)+line(270,72,270,105)+
      rect(40,105,100,38)+rect(220,105,100,38,gold)+text(90,130,left,17)+text(270,130,right,17)+text(180,197,'Cùng phép toán ở hai vế',16),caption);
  }
  function cube(title, caption) {
    return panel(title,poly('105,70 215,70 215,170 105,170')+poly('105,70 150,35 260,35 215,70',gold)+poly('215,70 260,35 260,135 215,170',blue)+
      text(160,130,'(a + b)³',20)+line(160,35,160,170,gold,true)+text(180,197,'Nhân ba lần cùng một tổng',16),caption);
  }
  function twoCubes(title, sign, caption) {
    return panel(title,rect(40,70,90,90)+poly('40,70 65,45 155,45 130,70',gold)+poly('130,70 155,45 155,135 130,160',blue)+text(85,122,'a³',24)+rect(235,100,55,55)+poly('235,100 253,82 308,82 290,100',gold)+poly('290,100 308,82 308,137 290,155',blue)+text(262,135,'b³',20)+text(190,122,sign,24)+text(180,190,`Thể tích a³ ${sign} b³`,18),caption);
  }
  function pyramid(square, title, caption) {
    const base=square?'80,135 180,170 280,135 180,100':'75,155 285,155 180,105';
    const vertex=[180,30],corners=square?[[80,135],[180,170],[280,135],[180,100]]:[[75,155],[285,155],[180,105]];
    let body=poly(base,blue);
    corners.forEach(p=>body+=line(...vertex,...p));
    const foot=square?135:138.33;
    body+=line(180,30,180,foot,gold,true)+text(194,88,'h')+text(180,20,'S')+
      line(180,foot,192,foot)+line(192,foot,192,foot-12)+line(192,foot-12,180,foot-12)+text(180,195,'h vuông góc mặt đáy',16);
    return panel(title,body,caption);
  }
  function net(square, title, caption) {
    if(square)return panel(title,rect(145,75,70,70)+poly('145,75 215,75 180,22',gold)+poly('215,75 215,145 268,110',gold)+poly('145,145 215,145 180,198',gold)+poly('145,75 145,145 92,110',gold)+line(215,110,268,110)+line(215,103,222,103)+line(222,103,222,110)+text(180,117,'a²')+text(244,103,'d',14),caption);
    return panel(title,poly('140,90 220,90 180,159.28')+poly('140,90 220,90 180,20.72',gold)+poly('140,90 180,159.28 100,159.28',gold)+poly('220,90 180,159.28 260,159.28',gold)+line(180,20.72,180,90)+line(180,82,188,82)+line(188,82,188,90)+text(195,67,'d',14)+text(180,123,'đáy')+text(180,191,'3 mặt bên bằng nhau',16),caption);
  }
  function dissection(title, caption) {
    return panel(title,poly('30,45 100,45 100,85 140,85 140,155 30,155')+rect(100,45,40,40,gold)+text(120,72,'b²',14)+text(75,122,'a² − b²',14)+
      arrow(145,130,170,130)+rect(180,45,150,70)+line(290,45,290,115,gold)+text(235,29,'a')+text(310,29,'b')+text(255,143,'Cao = a − b',14)+
      text(180,199,'a² − b² = (a − b)(a + b)',16),caption);
  }
  function monomialProduct(title, caption) {
    return panel(title,rect(90,45,180,120)+text(180,30,'3x')+text(69,110,'2x')+text(180,111,'6x²',24)+text(180,188,'Hệ số nhân; số mũ cộng',16),caption);
  }
  function scatter(title, caption) {
    let body=line(55,165,305,165,ink)+line(55,165,55,30,ink)+text(180,197,'Mỗi x → đúng một y',16)+text(310,169,'x')+text(55,20,'y');
    [[85,135,'(−2; 4)'],[145,165,'(0; 0)'],[235,80,'(3; 9)']].forEach(p=>body+=circle(p[0],p[1],5,green));
    // This is a mapping diagram, intentionally not a coordinate-scale parabola.
    body=rect(40,45,90,120)+rect(230,45,90,120,gold)+[-2,0,3].map((x,i)=>text(85,73+i*36,String(x))+arrow(135,68+i*36,220,68+i*36)+text(275,73+i*36,String(x*x))).join('')+text(85,27,'x')+text(275,27,'x²');
    return panel(title,body,caption);
  }
  const V = {
    1:()=>[monomialProduct('Tích đơn thức','Diện tích 3x × 2x = 6x² khi x > 0; quy tắc đại số đúng với mọi x.'),tiles('Gộp đồng dạng',['7a²b','−4a²b','a²b'],'Các hệ số 7 − 4 + 1 cho 4a²b.')],
    2:()=>[tiles('Các hạng tử',['3x²','2xy','−x²'],'Chỉ hai ô x² gộp với nhau.'),area('Đa thức từ diện tích','x','2','x','1','Với x > 0, diện tích là x² + 3x + 2; bậc 2.')],
    3:()=>[tiles('Cộng hệ số',['2x²','x²'],'Hai hạng tử cho 3x².'),balance('Dấu trừ trước ngoặc','P − Q','P + (−Q)','Đổi dấu mọi hạng tử của Q, không chỉ hạng tử đầu.')],
    4:()=>[area('Bảng tích','x','2','x','3','Bốn ô cho x² + 5x + 6; mô hình độ dài dùng x > 0.'),monomialProduct('Nhân phân phối','Một đơn thức nhân từng hạng tử của đa thức.')],
    5:()=>[panel('Diện tích : chiều rộng',rect(65,45,230,90)+line(190,45,190,135,gold)+text(127,98,'12x³y')+text(241,98,'8x²y²')+text(180,25,'3x + 2y')+text(180,178,'Chiều rộng 4x²y',16),'Mô hình dương: (12x³y + 8x²y²) : 4x²y = 3x + 2y.'),fraction('Chia từng hạng tử','12x³y − 8x²y²','4x²y','Thương là 3x − 2y; mỗi hạng tử phải chia hết.')],
    6:()=>[dissection('Hiệu hai bình phương','Hình minh họa a > b > 0; công thức đại số đúng với mọi a, b.'),area('Bình phương tổng','a','b','a','b','Bốn ô cho a² + 2ab + b² khi a, b > 0.')],
    7:()=>[cube('Lập phương tổng','Hệ số khai triển là 1, 3, 3, 1; mô hình khối dùng a, b > 0.'),panel('Tổng và hiệu',cube('','','').body.replace('(a + b)³','(a − b)³'),'Thay b bằng −b: a³ − 3a²b + 3ab² − b³; độ dài a − b cần a > b > 0.')],
    8:()=>[twoCubes('Tổng hai khối lập phương','+','Hai khối riêng biệt; a³ + b³ = (a + b)(a² − ab + b²).'),twoCubes('Hiệu hai thể tích','−','Hiệu thể tích hai khối: a³ − b³ = (a − b)(a² + ab + b²), a > b > 0 trong mô hình.')],
    9:()=>[panel('Đặt nhân tử chung',rect(65,45,230,90)+line(185,45,185,135,gold)+text(125,98,'6x²')+text(240,98,'9xy')+text(180,180,'3x(2x + 3y)',20),'Diện tích chung chiều rộng 3x với x, y > 0; đại số đúng với mọi x, y.'),dissection('Phân tích bằng hằng đẳng thức','Nhận ra bình phương trước khi tách nhân tử.')],
    10:()=>[quad('plain','Tứ giác và đường chéo','Một đường chéo chia tứ giác lồi thành hai tam giác.'),quad('plain','Tổng bốn góc','75° + 110° + 95° + 80° = 360°.')],
    11:()=>[quad('trap','Hai đáy song song','Đánh dấu điều kiện hình thang cân bằng hai góc kề đáy bằng nhau.'),quad('trap','Đường chéo bằng nhau','Hình thang cân có AC = BD, AD = BC.')],
    12:()=>[quad('para','Cạnh đối song song','Hai cặp cạnh đối song song xác định hình bình hành.'),quad('para','Đường chéo chia đôi','Gọi O là giao điểm: OA = OC, OB = OD.')],
    13:()=>[quad('rect','Bốn góc vuông','Kí hiệu vuông nằm ở cả bốn đỉnh.'),quad('rect','Đường chéo chữ nhật','AC = BD và hai đường chéo chia đôi nhau.')],
    14:()=>[quad('rhomb','Hình thoi','Hai đường chéo vuông góc; bốn cạnh bằng nhau.'),quad('square','Hình vuông','Vừa là hình thoi vừa là hình chữ nhật.')],
    15:()=>[triangle('thales','Đoạn song song','D, E nằm trên AB, AC; DE song song BC.'),triangle('thales','Định lí đảo','AD/DB = AE/EC ⇒ DE song song BC, với D, E trong cạnh.')],
    16:()=>[triangle('mid','Hai trung điểm','D, E là trung điểm nên DE song song BC và DE = BC/2.'),triangle('mid','Suy ra trung điểm','Qua trung điểm D, đường song song BC cắt AC tại trung điểm E.')],
    17:()=>[triangle('bisector','Phân giác trong','Cung vàng đánh dấu ∠BAD = ∠DAC; ở hình cân này BD = DC.'),bars('Chia cạnh theo tỉ lệ',[4,6],['BD','DC'],'Ví dụ AB/AC = 6/9 = 2/3, BC = 10 nên BD = 4, DC = 6.','độ dài')],
    18:()=>[bars('Số liệu đếm',[2,4,3],['A','B','C'],'Số sách là dữ liệu số rời rạc.','sách'),panel('Dữ liệu đo',line(55,110,310,110)+[0,1,2,3,4,5].map(i=>line(60+i*45,100,60+i*45,120)+text(60+i*45,145,String(i))).join('')+circle(60+2.5*45,110,5,green)+text(180,58,'2,5 phút'),'Thời gian đo có thể nhận giá trị không nguyên; ghi cả đơn vị.')],
    19:()=>[bars('Biểu đồ cột',[12,18,15],['T1','T2','T3'],'Cột cùng thang đo cho phép so sánh số sách.','sách'),panel('Một phần của tổng',circle(180,100,70,pale)+`<path d="M180 100 L180 30 A70 70 0 0 1 250 100 Z" fill="${gold}" stroke="${green}" stroke-width="2"/>`+text(219,73,'25%',16)+text(180,192,'25% × 360° = 90°'),'Quạt 90° tương ứng một phần tư tổng; các phần phải cùng một tổng.')],
    20:()=>[bars('So sánh theo thời gian',[8,12,16],['Ngày 1','Ngày 2','Ngày 3'],'Trung bình 12; cần đọc đúng đơn vị.','vé'),bars('Mức tăng',[20,25],['Trước','Sau'],'Tăng 5 người so với gốc 20, tức 25%.','người')],
    21:()=>[fraction('Cấu trúc phân thức','x + 1','x − 3','Phân thức xác định khi x khác 3.'),panel('Giá trị bị loại',line(55,110,310,110)+[1,2,3,4,5].map((n,i)=>text(70+i*55,143,String(n))+line(70+i*55,103,70+i*55,117)).join('')+`<circle cx="180" cy="110" r="6" fill="white" stroke="${gold}" stroke-width="3"/>`+text(180,63,'x ≠ 3'),'Vòng tròn rỗng chỉ giá trị không được thay vào mẫu.')],
    22:()=>[fraction('Rút gọn có điều kiện','(x − 2)(x + 2)','x − 2','Bỏ nhân tử x − 2 khi x khác 2; kết quả x + 2 vẫn giữ điều kiện.'),area('Tử đã phân tích','x','1','x','1','Nhìn toàn bộ tử thành tích trước khi rút gọn; không bỏ riêng số hạng.')],
    23:()=>[panel('Cộng cùng mẫu',rect(45,60,270,70)+rect(45,60,270*5/7,70,gold)+[1,2,3,4,5,6].map(i=>line(45+i*270/7,60,45+i*270/7,130)).join('')+text(180,40,'2/7 + 3/7')+text(180,170,'5/7'),'Các phần bằng nhau minh họa giữ mẫu và cộng tử.'),fraction('Trừ cả tử','(x + 2) − 3','x − 1','Kết quả 1 nhưng x = 1 vẫn bị loại.')],
    24:()=>[panel('Nhân qua phần diện tích',rect(60,35,240,120)+rect(60,35,160,90,gold)+line(140,35,140,155)+line(220,35,220,155)+[65,95,125].map(y=>line(60,y,300,y)).join('')+text(180,193,'2/3 × 3/4 = 1/2'),'Phần vàng chiếm 6 trong 12 ô. Quy tắc nhân tử với tử, mẫu với mẫu áp dụng cho phân thức trên miền xác định.'),fraction('Chia cho phân thức','2 × x','x × (x − 1)','(2/x) : ((x − 1)/x) = 2/(x − 1), x khác 0 và 1.')],
    25:()=>[balance('Phương trình','4x − 12','0','Cộng 12 vào cả hai vế được 4x = 12.'),balance('Chia cùng số','4x','12','Chia cả hai vế cho 4 khác 0 được x = 3.')],
    26:()=>[bars('Hai hộp bút',[15,23],['Hộp 1','Hộp 2'],'Hai hộp tổng 38, chênh 8; lập x + (x + 8) = 38.','bút'),panel('Thời gian',rect(50,75,208,55)+rect(258,75,52,55,gold)+text(154,109,'Đi 2 giờ')+text(285,109,'Nghỉ',14)+text(180,178,'2 + 0,5 = 2,5 giờ'),'Tỉ lệ đoạn thời gian 2 : 0,5; đi 45 km/h được 90 km.')],
    27:()=>[scatter('Quan hệ hàm số','Mỗi x có một x²; x = −2 cho y = 4 và x = 3 cho y = 9.'),graph('Tọa độ trên đồ thị',1,0,'Trục x ngang, y dọc; điểm (1; 1) thuộc y = x.')],
    28:()=>[graph('Vẽ qua hai điểm',2,-1,'Đường y = 2x − 1 qua (0; −1) và (1; 1).'),graph('Kiểm tra điểm',-1,3,'Đường y = −x + 3 qua (0; 3), (3; 0), (1; 2).')],
    29:()=>[graph('Hệ số góc dương',2,0,'Tăng x thêm 1 làm y tăng 2: a = 2.'),graph('Cùng hệ số góc',-1,1,'Hai đường y = −x + 1 và y = −x + 3 có cùng a, khác b.',[-1,3])],
    30:()=>[dice('Kết quả thuận lợi',[1,2],'Các mặt 1, 2 thuận lợi cho biến cố nhỏ hơn 3.'),panel('Hai đồng xu',rect(40,45,110,50)+rect(210,45,110,50,gold)+rect(40,125,110,50,gold)+rect(210,125,110,50)+text(95,77,'NN')+text(265,77,'NS')+text(95,157,'SN')+text(265,157,'SS'),'NS và SN là hai kết quả thuận lợi cho đúng một ngửa.')],
    31:()=>[dice('Đếm mặt chẵn',[2,4,6],'Ba mặt thuận lợi trong sáu mặt đồng khả năng: P = 1/2.'),probability('Rút đều một thẻ',2,5,'Thẻ 4 và 5 thuận lợi cho số lớn hơn 3 trong bộ 1 đến 5.')],
    32:()=>[probability('Tần suất thực nghiệm',46,80,'46 lần ngửa trên 80 lần thử: 46/80 = 0,575.'),bars('So sánh xác suất',[15,100/6],['Thực nghiệm','Lí thuyết'],'18/120 = 15%; lí thuyết 1/6 ≈ 16,67%; sai khác không nhất thiết là bất thường.','%')],
    33:()=>[similar('Cặp tam giác đồng dạng','Các góc tương ứng bằng; cạnh tương ứng có cùng tỉ số.'),rightTriangle('Tam giác lớn gấp đôi','Cặp 3, 4, 5 và 6, 8, 10 có tỉ số nhỏ/lớn 1/2.')],
    34:()=>[similar('Ba cạnh tỉ lệ','Hình chỉ gợi hình dạng; số ghi là tỉ số cạnh: 3/6 = 4/8 = 5/10.'),triangle('thales','Hai góc bằng nhau','DE song song BC làm các góc tương ứng bằng nhau, suy ra ADE đồng dạng ABC.')],
    35:()=>[rightTriangle('Pythagore','Tam giác vuông cạnh 6, 8, 10: 6² + 8² = 10².'),panel('Diện tích bình phương',rect(55,45,60,60)+rect(135,25,80,80,gold)+rect(235,5,100,100,blue)+text(85,81,'36')+text(175,71,'64')+text(285,61,'100')+text(180,180,'36 + 64 = 100'),'Các hình vuông có cạnh 6, 8, 10 cùng tỉ lệ; tổng diện tích hai hình nhỏ bằng hình lớn.')],
    36:()=>[similar('Hai tam giác vuông','Góc vuông đã đánh dấu; hai cạnh góc vuông tương ứng tỉ lệ.',true),rightTriangle('Huyền và một cạnh','Cạnh huyền 10 và cạnh góc vuông 6 xác định cạnh còn lại 8.')],
    37:()=>[panel('Phóng hình chữ nhật',rect(35,70,80,50)+rect(175,45,120,75,gold)+text(75,145,'8 × 5')+text(235,145,'12 × 7,5')+text(180,192,'Tỉ số hai chiều = 1,5'),'Giữ cùng tỉ số ở chiều dài và rộng để hai hình đồng dạng.'),panel('Diện tích đổi theo k²',rect(45,65,60,60)+rect(180,35,120,120,gold)+text(75,101,'16')+text(240,101,'64')+text(180,192,'Cạnh × 2 → diện tích × 4'),'Hai hình vuông có tỉ số cạnh 2 nên tỉ số diện tích 4.')],
    38:()=>[pyramid(false,'Chóp tam giác đều','Đáy tam giác đều, các cạnh bên bằng nhau; h là đường cao.'),net(false,'Hình khai triển','Ba tam giác cân bên bằng nhau nối với đáy tam giác đều; S xung quanh = pd.')],
    39:()=>[pyramid(true,'Chóp tứ giác đều','Đáy hình vuông, các cạnh bên bằng nhau; V = a²h/3.'),net(true,'Bốn mặt bên','Bốn tam giác cân bằng nhau; trung đoạn d là chiều cao mặt bên, không phải h.')]
  };
  const activities = {
    1: [
      ()=>[bars('Lãi được nhập vốn',[2000,2100,2205],['Đầu','Năm 1','Năm 2'],'Đơn vị nghìn đồng; lãi 5% mỗi năm và không rút tiền.','nghìn đồng'),bars('Vốn và tiền sau 3 kì',[1000,1331],['Vốn','Sau 3 kì'],'Lãi kép 10% mỗi kì: 1000 × 1,1³ = 1331 nghìn đồng.','nghìn đồng')],
      ()=>[area('Khai triển bằng bảng','t','3','t','2','Bảng tích minh họa tổng dương; đổi dấu 2 để khai triển (t + 3)(t − 2).'),V[9]()[1]],
      ()=>[quad('rect','Dựng điều kiện vuông','Dùng êke và hai cặp đường song song để dựng hình chữ nhật.'),quad('para','Dựng song song','Dựng qua mỗi đỉnh một đường song song với cạnh đối.')],
      ()=>[bars('Nhiệt độ giả lập',[18,24,27],['T1','T2','T3'],'Bộ số giả lập có nhiệt độ trung bình 23 °C, biên độ 9 °C.','°C'),bars('Lượng mưa giả lập',[40,80,120],['T1','T2','T3'],'Tổng ba tháng 240 mm; tháng 3 chiếm 50%.','mm')]
    ],
    2: [
      ()=>[bars('Chi phí in',[10,40,70],['0 trang','15 trang','30 trang'],'T = 2x + 10 nghìn đồng; khoản cố định 10, mỗi trang 2.','nghìn đồng'),graph('Mô hình bậc nhất',1,1,'Minh họa T = x + 1; phần thực tế chỉ lấy x không âm. Chi phí in dùng T = 2x + 10.')],
      ()=>[triangle('thales','Các tia nắng song song','Cọc và cây vuông góc mặt đất phẳng; hai tam giác tạo bởi bóng đồng dạng.'),rightTriangle('Đo khoảng cách','Đường đi vuông góc 9 và 12 m cho khoảng cách thẳng 15 m.',['9','12','15'])],
      ()=>[fraction('Giữ điều kiện ban đầu','(x − 3)(x + 3)','x − 3','Rút gọn còn x + 3 nhưng vẫn loại x = 3.'),graph('Giao hai đường thẳng',-1,3,'y = −x + 3 và y = x + 1 cắt nhau tại (1; 2).',[1,1])],
      ()=>[probability('Mô hình túi bóng',3,5,'Ba xanh, hai vàng, rút đều rồi trả lại: P(xanh) = 3/5.'),probability('Bảng thử 50 lần',28,50,'Xanh xuất hiện 28 lần: tần suất 0,56; khác lí thuyết 0,6.')]
    ]
  };
  const reviews = {
    'g8-v1-c1':[1,4], 'g8-v1-c2':[6,9], 'g8-v1-c3':[12,14], 'g8-v1-c4':[15,17], 'g8-v1-c5':[19,20],
    'g8-v2-c1':[22,24], 'g8-v2-c2':[25,28], 'g8-v2-c3':[30,32], 'g8-v2-c4':[34,35], 'g8-v2-c5':[38,39], 'g8-v2-c7':[25,35]
  };
  function render(p) {
    const html=window.MathFormat.html;
    return `<figure class="visual-panel"><h3>${html(p.title)}</h3><svg role="img" aria-label="${attr(p.title + '. ' + p.caption)}" viewBox="0 0 360 210" style="display:block;width:100%;height:auto;max-height:230px" xmlns="http://www.w3.org/2000/svg">${p.body}</svg><figcaption>${html(p.caption)}</figcaption></figure>`;
  }
  function pair(lesson, chapter) {
    if(lesson.kind==='activity'){
      const match=/^g8-v([12])-c6-activity-(\d+)$/.exec(lesson.id);
      if(!match)throw new Error('Unknown grade-eight activity: '+lesson.id);
      return activities[Number(match[1])][Number(match[2])-1]();
    }
    if(lesson.kind==='lesson')return V[lesson.number]();
    const position=chapter.lessons.findIndex(l=>l.id===lesson.id);
    let start=0;
    if(lesson.title==='Luyện tập chung'){
      for(let i=position-1;i>=0;i--)if(chapter.lessons[i].kind==='review'){start=i+1;break;}
    }
    const actual=chapter.lessons.slice(start,position).filter(l=>l.number!==null).map(l=>l.number);
    const subjects=actual.length?actual:(reviews[chapter.id] || [25,35]);
    return [V[subjects[0]]()[0],V[subjects[subjects.length-1]]()[1]];
  }
  window.MATH_VISUAL_GRADES[8] = {
    lesson(lesson, chapter) {
      const panels=pair(lesson,chapter);
      return `<div class="visual-board">${panels.map(render).join('')}</div>`;
    },
    chapter(chapter) {
      const first=chapter.lessons[0];
      const panels=first.kind==='activity'?pair(first,chapter):V[(reviews[chapter.id] || [first.number || 25])[0]]();
      const p=panels[0];
      return `<svg role="img" aria-label="${attr(chapter.title + ': ' + p.caption)}" viewBox="0 0 360 210" style="width:100%;height:auto;max-height:230px" xmlns="http://www.w3.org/2000/svg">${p.body}</svg>`;
    }
  };
})();
