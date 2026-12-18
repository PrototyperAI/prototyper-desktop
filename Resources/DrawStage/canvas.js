// Prototyper Desktop's drawing stage, prebuilt. Not under the MIT licence: see LICENSE.md beside this file.
/*! three.js
The MIT License

Copyright © 2010-2026 three.js authors

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in
all copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN
THE SOFTWARE.
*/
(()=>{var BQ={black:{light:{stroke:"#09090B",text:"#09090B",fill:"#DEDEE0",sticky:"#DDDDE1",ink:"#404043",solid:"#09090B",on:"#FAFAFA"},dark:{stroke:"#FAFAFA",text:"#FAFAFA",fill:"#262628",sticky:"#2D2D30",ink:"#C1C1C5",solid:"#FAFAFA",on:"#09090B"}},gray:{light:{stroke:"#54545D",text:"#54545D",fill:"#E9E9EC",sticky:"#DDDDE1",ink:"#404043",solid:"#54545D",on:"#FAFAFA"},dark:{stroke:"#A1A1AA",text:"#A1A1AA",fill:"#1D1D1F",sticky:"#323235",ink:"#C8C8CB",solid:"#A1A1AA",on:"#09090B"}},"light-gray":{light:{stroke:"#919198",text:"#737379",fill:"#F3F3F6",sticky:"#EEEEF2",ink:"#4A4A4D",solid:"#919198",on:"#09090B"},dark:{stroke:"#62626A",text:"#787880",fill:"#141416",sticky:"#262629",ink:"#B8B8BB",solid:"#62626A",on:"#FAFAFA"}},white:{light:{stroke:"#FFFFFF",text:"#FFFFFF",fill:"#FFFFFF",sticky:"#FAFAFD",ink:"#505053",solid:"#FFFFFF",on:"#09090B"},dark:{stroke:"#FAFAFA",text:"#FAFAFA",fill:"#1F1F22",sticky:"#1F1F22",ink:"#B1B1B4",solid:"#1F1F22",on:"#FAFAFA"}},blue:{light:{stroke:"#018DFF",text:"#0074D3",fill:"#D5EAFF",sticky:"#B8DAFF",ink:"#003C73",solid:"#0074D3",on:"#FAFAFA"},dark:{stroke:"#018DFF",text:"#018DFF",fill:"#142A45",sticky:"#1A3B61",ink:"#B5D6FF",solid:"#0074D3",on:"#FAFAFA"}},cyan:{light:{stroke:"#00A399",text:"#00827A",fill:"#DEF7F3",sticky:"#C6F1EB",ink:"#00504B",solid:"#008179",on:"#FAFAFA"},dark:{stroke:"#1ED3C6",text:"#1ED3C6",fill:"#1A3937",sticky:"#23514E",ink:"#94FFF9",solid:"#1ED3C6",on:"#09090B"}},green:{light:{stroke:"#00A83F",text:"#008631",fill:"#DDF5DF",sticky:"#C4EDC8",ink:"#004F1A",solid:"#008631",on:"#FAFAFA"},dark:{stroke:"#34C759",text:"#34C759",fill:"#1A3721",sticky:"#244D2D",ink:"#77FF98",solid:"#34C759",on:"#09090B"}},yellow:{light:{stroke:"#AE8E00",text:"#8B7100",fill:"#FFF7DE",sticky:"#FFF1C6",ink:"#5C4A00",solid:"#AE8E00",on:"#09090B"},dark:{stroke:"#FFD32B",text:"#FFD32B",fill:"#42391D",sticky:"#4C4224",ink:"#FFDF81",solid:"#FFD32B",on:"#09090B"}},orange:{light:{stroke:"#E37322",text:"#BA5700",fill:"#FFE9DC",sticky:"#FFDAC3",ink:"#6E3000",solid:"#B95700",on:"#FAFAFA"},dark:{stroke:"#FF8C42",text:"#FF8C42",fill:"#432A1D",sticky:"#603B28",ink:"#FFDDCC",solid:"#FF8C42",on:"#09090B"}},red:{light:{stroke:"#EF4444",text:"#DB2E33",fill:"#FFDDD9",sticky:"#FFC5BF",ink:"#7A000E",solid:"#DB2E33",on:"#FAFAFA"},dark:{stroke:"#EF4444",text:"#EF4444",fill:"#411C1B",sticky:"#5C2726",ink:"#FFC0BC",solid:"#DB2E33",on:"#FAFAFA"}},violet:{light:{stroke:"#9553F9",text:"#8F4CF2",fill:"#E8DFFF",sticky:"#D8C9FF",ink:"#500098",solid:"#8E4BF1",on:"#FAFAFA"},dark:{stroke:"#9553F9",text:"#9553F9",fill:"#2A1E44",sticky:"#3C2A60",ink:"#D2C2FF",solid:"#8E4BF1",on:"#FAFAFA"}},indigo:{light:{stroke:"#7B77F0",text:"#6A64DB",fill:"#E2E4FE",sticky:"#CED2FD",ink:"#3D00B4",solid:"#6A64DB",on:"#FAFAFA"},dark:{stroke:"#7B77F0",text:"#7B77F0",fill:"#242541",sticky:"#33345D",ink:"#C9CDFF",solid:"#6A64DB",on:"#FAFAFA"}}};var IH={light:"#FBFBFB",dark:"#09090B"},EG={sans:"'IC Sans Runde', -apple-system, BlinkMacSystemFont, sans-serif",serif:"'IC Serif', 'New York', Georgia, serif",mono:"ui-monospace, 'SF Mono', Menlo, monospace",script:"'IC Draw', 'Bradley Hand', cursive"},MZ={s:2,m:3.5,l:5,xl:8},_H={s:1.25,m:2,l:3,xl:4},CH={none:0,s:8,m:16,l:28},NG={s:18,m:24,l:32,xl:32},DG={s:[24,34],m:[32,44],l:[48,64],xl:[48,64]},AH={s:[2,6,0.22],m:[6,16,0.28],l:[12,32,0.42]},PZ=12,LG=10,OG=(J)=>String(J).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;"),q0=(J)=>Math.round(J*100)/100;function zH(J,Q){if(/^#[0-9a-f]{6}$/i.test(J))return{stroke:J,text:J,fill:J+"26",sticky:J+"40",ink:"#09090B",solid:J,on:"#FFFFFF"};return(BQ[J]||BQ.indigo)[Q]}var TH=0;function qG(J,{s:Q,zoom:$,width:Z,height:G,dark:K,measure:W}){let H=K?"dark":"light",F=IH[H],Y=$,X=(N)=>N*Q,E=[],U=[],D=new Map,q=(N)=>`cv${N}${++TH}`;for(let N of J)D.set(N.id,{x:X(N.box[0]),y:X(N.box[1]),w:X(N.box[2]),h:X(N.box[3]),kind:N.kind,slide:N.slide?N.slide.scene+"/"+N.slide.n:""});function M(N,R,g,f,b="sans"){let x=[];for(let j of String(N).split(`
`)){if(!f){x.push(j);continue}let m="";for(let a of j.split(/\s+/).filter(Boolean)){let c=m?m+" "+a:a;if(m&&W(c,R,b,g)>f)x.push(m),m=a;else m=c}x.push(m)}return x}function L(N,R,g,f,b="sans",x=500){let j=Math.max(...String(N).split(/\s+/).map((a)=>W(a,R,b,x))),m=j>g?g/j:1;for(let a=0;a<12;a++){let c=R*m;if(M(N,c,x,g,b).length*c*1.3<=f||c<=7)break;m*=0.9}return Math.max(7,R*m)}function O(N,R,g,f,b,x,{anchor:j="start",weight:m=500,font:a="sans",halo:c=null}={}){return N.map((p,V)=>`<text x="${q0(R)}" y="${q0(g+V*b)}" text-anchor="${j}" dominant-baseline="central" font-family="${OG(EG[a]||EG.sans)}" font-size="${q0(f)}" font-weight="${m}" fill="${x}"`+(c?` stroke="${c}" stroke-width="${q0(f*0.18)}" stroke-linejoin="round" paint-order="stroke"`:"")+`>${OG(p)}</text>`).join("")}function z(N){let R=AH[N];if(!R)return"";let g=q("sh");return E.push(`<filter id="${g}" x="-30%" y="-30%" width="160%" height="170%"><feDropShadow dx="0" dy="${q0(R[0]*Y)}" stdDeviation="${q0(R[1]*Y/2)}" flood-color="${K?"#000000":"#18181B"}" flood-opacity="${K?Math.min(0.85,R[2]*2):R[2]}"/></filter>`),` filter="url(#${g})"`}function T(N,R,g){switch(N.fill){case"tint":return R.fill;case"solid":return R.solid;case"hatch":case"dots":{let f=q("pat"),b=10*Y,x=Math.max(1,g*0.5);return E.push(N.fill==="hatch"?`<pattern id="${f}" width="${q0(b)}" height="${q0(b)}" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><rect width="${q0(b)}" height="${q0(b)}" fill="${R.fill}"/><line x1="0" y1="0" x2="0" y2="${q0(b)}" stroke="${R.stroke}" stroke-opacity="0.5" stroke-width="${q0(x)}"/></pattern>`:`<pattern id="${f}" width="${q0(b)}" height="${q0(b)}" patternUnits="userSpaceOnUse"><rect width="${q0(b)}" height="${q0(b)}" fill="${R.fill}"/><circle cx="${q0(b/2)}" cy="${q0(b/2)}" r="${q0(x)}" fill="${R.stroke}" fill-opacity="0.55"/></pattern>`),`url(#${f})`}default:return"none"}}let P=(N,R)=>N==="dashed"?` stroke-dasharray="${q0(R*2.5)} ${q0(R*2.5)}"`:N==="dotted"?` stroke-dasharray="0 ${q0(R*2.5)}"`:"";function w(N,R,g){let f=N.x+N.w/2,b=N.y+N.h/2,x=R[0]-f,j=R[1]-b;if(!x&&!j)return[f,b];let m;if(N.kind==="ellipse"){let c=N.w/2,p=N.h/2;m=1/Math.sqrt(x*x/(c*c)+j*j/(p*p))}else m=Math.min(x?N.w/2/Math.abs(x):1/0,j?N.h/2/Math.abs(j):1/0);let a=Math.hypot(x,j);return[f+x*m+x/a*g,b+j*m+j/a*g]}function v(N){if(N.length<3)return N.map((g,f)=>`${f?"L":"M"}${q0(g[0])},${q0(g[1])}`).join(" ");let R=`M${q0(N[0][0])},${q0(N[0][1])}`;for(let g=0;g<N.length-1;g++){let f=N[g-1]||N[g],b=N[g],x=N[g+1],j=N[g+2]||x,m=[b[0]+(x[0]-f[0])/6,b[1]+(x[1]-f[1])/6],a=[x[0]-(j[0]-b[0])/6,x[1]-(j[1]-b[1])/6];R+=` C${q0(m[0])},${q0(m[1])} ${q0(a[0])},${q0(a[1])} ${q0(x[0])},${q0(x[1])}`}return R}function h(N,R,g,f,b){if(N==="none")return"";let x=Math.max(10*Y,5*f),j=0.42*x,[m,a]=g,c=-a,p=m,V=[R[0]-m*x,R[1]-a*x];if(N==="dot")return`<circle cx="${q0(R[0])}" cy="${q0(R[1])}" r="${q0(0.3*x)}" fill="${b}"/>`;let k=[V[0]+c*j,V[1]+p*j],A=[V[0]-c*j,V[1]-p*j];return N==="triangle"?`<path d="M${q0(k[0])},${q0(k[1])} L${q0(R[0])},${q0(R[1])} L${q0(A[0])},${q0(A[1])} Z" fill="${b}" stroke="${b}" stroke-width="${q0(f)}" stroke-linejoin="round"/>`:`<path d="M${q0(k[0])},${q0(k[1])} L${q0(R[0])},${q0(R[1])} L${q0(A[0])},${q0(A[1])}" fill="none" stroke="${b}" stroke-width="${q0(f)}" stroke-linecap="round" stroke-linejoin="round"/>`}for(let N of J){let R=N.style,g=zH(R.color,H),f="";switch(N.type){case"frame":{let[b,x,j,m]=[X(N.x),X(N.y),X(N.w),X(N.h)],a=R.color==="black"?K?"#3F3F46":"#D4D4D8":g.stroke;if(f=`<rect x="${q0(b)}" y="${q0(x)}" width="${q0(j)}" height="${q0(m)}" fill="${K?"#FAFAFA0A":"#09090B08"}" stroke="${a}" stroke-width="1"/>`,N.text)f+=O([N.text],b,x-8-PZ/2,PZ,PZ,K?"#A1A1AA":"#52525B",{weight:500});break}case"sticky":{let[b,x,j,m]=[X(N.x),X(N.y),X(N.w),X(N.h)],[a,c]=(DG[R.size]||DG.m).map((A)=>A*Y),p=12*Y,V=a,k=M(N.text,V,500,j-2*p,R.font);while(k.length*c*(V/a)>m-2*p&&V>a*0.5)V*=0.9,k=M(N.text,V,500,j-2*p,R.font);f=`<rect x="${q0(b)}" y="${q0(x)}" width="${q0(j)}" height="${q0(m)}" rx="${q0(3*Y)}" fill="${g.sticky}"${z(R.shadow==="none"?"s":R.shadow)}/>`+O(k,b+p,x+p+c*V/a/2,V,c*V/a,g.ink,{font:R.font});break}case"rectangle":case"ellipse":case"triangle":{let[b,x,j,m]=[X(N.x),X(N.y),X(N.w),X(N.h)],a=MZ[R.size]*Y,c=T(R,g,a),p=Math.min(CH[R.corner]*Y,j/2,m/2),V=` fill="${c}" stroke="${g.stroke}" stroke-width="${q0(a)}" stroke-linejoin="round" stroke-linecap="round"${P(R.dash,a)}`,k=N.type==="rectangle"?`<rect x="${q0(b)}" y="${q0(x)}" width="${q0(j)}" height="${q0(m)}" rx="${q0(p)}"${V}/>`:N.type==="ellipse"?`<ellipse cx="${q0(b+j/2)}" cy="${q0(x+m/2)}" rx="${q0(j/2)}" ry="${q0(m/2)}"${V}/>`:`<path d="M${q0(b+j/2)},${q0(x)} L${q0(b+j)},${q0(x+m)} L${q0(b)},${q0(x+m)} Z"${V}/>`;if(f=R.shadow!=="none"?`<g${z(R.shadow)}>${k}</g>`:k,N.text){let A=N.type==="ellipse"?[j*0.7,m*0.7]:N.type==="triangle"?[j*0.5,m*0.45]:[j*0.86,m*0.86],S=L(N.text,NG[R.size]*Y,A[0],A[1],R.font),l=S*1.3,$0=M(N.text,S,500,A[0],R.font),F0=N.type==="triangle"?x+m*0.62:x+m/2;f+=O($0,b+j/2,F0-($0.length-1)*l/2,S,l,R.fill==="solid"?g.on:g.text,{anchor:"middle",font:R.font})}break}case"text":{let b=N.fontSize*Y,x=0,j=1.32,m=500;if(!N.w){let k=(R.textAlign==="middle"?2*Math.min(X(N.x),Z-X(N.x)):R.textAlign==="end"?X(N.x):Z-X(N.x))-12;if(!R.textAlign||R.textAlign==="start"){let S=X(N.x),l=X(N.y),$0=l+b*1.3;for(let[F0,s]of D){if(F0===N.id||s.slide!==(N.slide?N.slide.scene+"/"+N.slide.n:"")||s.kind==="text"||s.kind==="arrow"||s.kind==="line")continue;if(s.x>S+4&&s.y<$0&&s.y+s.h>l)k=Math.min(k,s.x-S-12)}}let A=Math.max(...String(N.text).split(`
`).map((S)=>W(S,b,R.font,m)));if(k>20&&A>k){if(k/A>=0.75)b*=k/A;else b*=0.75,x=k;let S=Math.max(...String(N.text).split(/\s+/).map((l)=>W(l,b,R.font,m)));if(S>k)b=Math.max(9,b*k/S)}}let a=b*j,c=M(N.text,b,m,N.w?X(N.w):x,R.font),p=R.textAlign==="middle"?"middle":R.textAlign==="end"?"end":"start",V=p==="middle"&&N.w?X(N.x)+X(N.w)/2:p==="end"&&N.w?X(N.x)+X(N.w):X(N.x);f=O(c,V,X(N.y)+a/2,b,a,g.text,{anchor:p,weight:m,font:R.font,halo:F});break}case"arrow":{let b=_H[R.size]*Y,x=[X(N.p[0]),X(N.p[1])],j=[X(N.q[0]),X(N.q[1])],m=N.from&&D.get(N.from),a=N.to&&D.get(N.to);if(m)x=w(m,a?[a.x+a.w/2,a.y+a.h/2]:j,LG*Y);if(a)j=w(a,m?[m.x+m.w/2,m.y+m.h/2]:x,LG*Y);let c,p,V,k;if(N.elbow){let A=(x[0]+j[0])/2,S=[x,[A,x[1]],[A,j[1]],j];c=`M${q0(x[0])},${q0(x[1])} L${q0(A)},${q0(x[1])} L${q0(A)},${q0(j[1])} L${q0(j[0])},${q0(j[1])}`,p=[A,(x[1]+j[1])/2];let l=($0,F0)=>{let s=Math.hypot(F0[0]-$0[0],F0[1]-$0[1])||1;return[(F0[0]-$0[0])/s,(F0[1]-$0[1])/s]};if(V=l(S[2],S[3]),k=l(S[1],S[0]),Math.abs(j[0]-A)<1)V=l(S[1],S[3])}else{let A=Math.hypot(j[0]-x[0],j[1]-x[1])||1,S=[-(j[1]-x[1])/A,(j[0]-x[0])/A],l=N.bend*Q,$0=[(x[0]+j[0])/2+S[0]*l*2,(x[1]+j[1])/2+S[1]*l*2];c=l?`M${q0(x[0])},${q0(x[1])} Q${q0($0[0])},${q0($0[1])} ${q0(j[0])},${q0(j[1])}`:`M${q0(x[0])},${q0(x[1])} L${q0(j[0])},${q0(j[1])}`,p=[(x[0]+j[0])/2+S[0]*l,(x[1]+j[1])/2+S[1]*l];let F0=l?[j[0]-$0[0],j[1]-$0[1]]:[j[0]-x[0],j[1]-x[1]],s=Math.hypot(...F0)||1,r=l?[x[0]-$0[0],x[1]-$0[1]]:[x[0]-j[0],x[1]-j[1]],K0=Math.hypot(...r)||1;V=[F0[0]/s,F0[1]/s],k=[r[0]/K0,r[1]/K0]}if(f=`<path d="${c}" fill="none" stroke="${g.stroke}" stroke-width="${q0(b)}" stroke-linecap="round" stroke-linejoin="round"${P(R.dash,b)}/>`+h(N.end,j,V,b,g.stroke)+h(N.start,x,k,b,g.stroke),N.label){let A=NG[R.size]*Y*0.85,S=W(N.label,A,R.font,500),l=4*Y;f+=`<rect x="${q0(p[0]-S/2-l)}" y="${q0(p[1]-A*0.7)}" width="${q0(S+2*l)}" height="${q0(A*1.4)}" rx="${q0(4*Y)}" fill="${F}"/>`+O([N.label],p[0],p[1],A,A,g.text,{anchor:"middle",font:R.font})}break}case"line":{let b=MZ[R.size]*Y,x=N.points.map((m)=>[X(m[0]),X(m[1])]);f=`<path d="${N.curve?v(x):x.map((m,a)=>`${a?"L":"M"}${q0(m[0])},${q0(m[1])}`).join(" ")}" fill="none" stroke="${g.stroke}" stroke-width="${q0(b)}" stroke-linecap="round" stroke-linejoin="round"${P(R.dash,b)}/>`;break}case"path":{let b=MZ[R.size]*Y,x=N.points.map((j)=>[X(j[0]),X(j[1])]);f=`<path d="${v(x)}" fill="none" stroke="${g.stroke}" stroke-width="${q0(b)}" stroke-linecap="round" stroke-linejoin="round"/>`;break}}U.push(`<g data-mark="${N.id}">${f}</g>`)}return`<svg xmlns="http://www.w3.org/2000/svg" width="${Z}" height="${G}" viewBox="0 0 ${Z} ${G}" class="board"><defs>${E.join("")}</defs>${U.join("")}</svg>`}function RG(J,Q,{color:$,finite:Z,str:G,warnings:K,box:W,inSlide:H,elements:F}){return function(X,E,U,D,q={}){if(typeof X==="string"||X&&typeof X==="object"&&!Array.isArray(X)){q=typeof X==="string"?{title:X}:X;let{W:p,H:V}=J;U=Math.round(Math.min(p*0.84,V*0.84*1.6)),D=Math.round(Math.min(V*0.84,U/1.6)),X=Math.round((p-U)/2),E=Math.round((V-D)/2)}if(typeof q==="string")q={title:q};W(X,E,U,D,"scene");let M={layer:"scene",kind:"scene",x:X,y:E,w:U,h:D,title:q.title!=null?G(q.title):"",parts:[],timeline:[],steps:0},L=28,O=46,z=(p)=>p,T=1,P=!1,w=[0,1],v=0,h=0,N=(p,V)=>{if(p&&p.part!=null&&p.at)return p.at;if(!Array.isArray(p)||p.length<2||!isFinite(p[0])||!isFinite(p[1]))throw Error(`${V} must be [x, y]`);return[+p[0],+p[1]]},R=(p,V,k)=>$(p,V,`scene ${k}`),g=(p)=>{M.timeline.push({...p,group:h?h:++v})};function f(p,V){if(p.n=M.parts.length,p.id=`${M.id||"scene"}.${p.n}`,p.step=M.steps,M.parts.push(p),!p.hidden)g({kind:"show",part:p.n});return b(p,V)}function b(p,V){let k={part:p.n,at:V,become(A){if(!A||A.part==null)throw Error("become needs a part of this scene, like sc.plot(...)");let S=M.parts[A.part],l=M.timeline.findIndex(($0)=>$0.kind==="show"&&$0.part===S.n);if(l>=0)M.timeline.splice(l,1);return g({kind:"become",part:p.n,into:S.n}),A},fade(){return g({kind:"fade",part:p.n}),k},flash(A){return g({kind:"flash",part:p.n,color:R(A,"yellow","flash")}),k},shift(A){if(!Array.isArray(A)||A.length<2)throw Error("shift needs [dx, dy]");let S=z([0,0]),l=z([A[0],A[1]]);return g({kind:"move",part:p.n,dx:l[0]-S[0],dy:l[1]-S[1]}),k},along(A,S={}){if(!A||A.part==null||!M.parts[A.part].points)throw Error("along needs a curve: a plot, curve, line or arrow");let l=($0)=>$0==null||!isFinite($0)?null:z([$0,0])[0];return g({kind:"along",part:p.n,path:A.part,secs:Z(S.secs,2.5),back:S.back===!0,fromX:l(S.from),toX:l(S.to)}),k}};return Object.freeze(k)}function x(p,V,k,A=160){let S=[],l=[],$0=Math.max(U,D)*3;for(let F0=0;F0<=A;F0++){let s=V+(k-V)*(F0/A),r;try{r=p(s)}catch{r=null}let K0=r&&Array.isArray(r)&&isFinite(r[0])&&isFinite(r[1])?z([r[0],r[1]]):null,I0=l[l.length-1];if(!K0||Math.abs(K0[1]-D/2)>$0||I0&&Math.abs(K0[1]-I0[1])>D*0.8){if(l.length>1)S.push(l);l=K0&&Math.abs(K0[1]-D/2)<=$0?[K0]:[];continue}l.push(K0)}if(l.length>1)S.push(l);return S.map((F0)=>F0.map(([s,r])=>[Math.round(s*10)/10,Math.round(r*10)/10]))}let j=(p,V)=>({color:R(p.color,V,"color"),width:Z(p.width,3),dash:p.dash===!0||p.dash==="dashed"?"dashed":"solid",fill:p.fill?R(p.fill===!0?p.color:p.fill,"indigo","fill"):null}),m={id:null,axes(p={}){if(P)K.push("scene: axes were set twice; the second set wins for what follows");let V=p.x||[-5,5],k=p.y||[-3,3];if(!(V[1]>V[0])||!(k[1]>k[0]))throw Error("axes: x and y must be [low, high]");let A=M.title?40:L,S=[L,A,U-2*L,D-A-O-6],l=S[2]/(V[1]-V[0]),$0=S[3]/(k[1]-k[0]),F0=p.equal?Math.min(l,$0):null,s=F0??l,r=F0??$0,K0=S[0]+(S[2]-s*(V[1]-V[0]))/2,I0=S[1]+(S[3]-r*(k[1]-k[0]))/2;z=([d,t])=>[K0+(d-V[0])*s,I0+(k[1]-t)*r],T=s,P=!0,M.area=S.map((d)=>Math.round(d)),w=V.slice();let v0=(d,t)=>{let G0=(d[1]-d[0])/t,N0=10**Math.floor(Math.log10(G0));return[1,2,5,10].map((E0)=>E0*N0).find((E0)=>E0>=G0)},k0=(d,t)=>{let G0=[];for(let N0=Math.ceil(d[0]/t)*t;N0<=d[1]+0.000000001;N0+=t)G0.push(Math.round(N0*1e6)/1e6);return G0},a0=Z(p.step,v0(V,8)),Y0=Z(p.stepY??p.step,v0(k,6)),X0=Math.min(Math.max(0,V[0]),V[1]),L0=Math.min(Math.max(0,k[0]),k[1]),I={kind:"axes",grid:p.grid!==!1,x:[z([V[0],L0]),z([V[1],L0])],y:[z([X0,k[0]]),z([X0,k[1]])],ticksX:k0(V,a0).map((d)=>({at:z([d,L0]),v:d,line:[z([d,k[0]]),z([d,k[1]])]})),ticksY:k0(k,Y0).map((d)=>({at:z([X0,d]),v:d,line:[z([V[0],d]),z([V[1],d])]})),labels:p.labels!==!1,nameX:p.nameX??"x",nameY:p.nameY??"y"};return f(I,[X0,L0])},plot(p,V={}){if(typeof p!=="function")throw Error("plot needs a function, like x => x * x");if(!P)throw Error("plot needs axes first: sc.axes({x: [...], y: [...]})");let[k,A]=[Z(V.from,null),Z(V.to,null)],S=a(),l=x((F0)=>[F0,p(F0)],k??S[0],A??S[1]);if(!l.length)K.push("scene plot: the function has no points inside the axes");let $0={kind:"path",segs:l,points:l.flat(),style:j(V,"blue"),label:V.label!=null?G(V.label):null,hidden:V.hidden===!0};return f($0,null)},curve(p,V={}){if(typeof p!=="function")throw Error("curve needs a function of t that gives [x, y]");let k=V.t||[0,1],A=x(p,k[0],k[1],Z(V.samples,160)),S={kind:"path",segs:A,points:A.flat(),closed:V.closed===!0,style:j(V,"blue"),label:V.label!=null?G(V.label):null};return f(S,null)},line(p,V,k={}){let A=z(N(p,"line start")),S=z(N(V,"line end"));return f({kind:"path",segs:[[A,S]],points:[A,S],style:j(k,"black"),label:k.label!=null?G(k.label):null},null)},arrow(p,V,k={}){let A=z(N(p,"arrow start")),S=z(N(V,"arrow end"));return f({kind:"path",segs:[[A,S]],points:[A,S],head:!0,style:j(k,"indigo"),label:k.label!=null?G(k.label):null},N(V,"arrow end"))},tangent(p,V,k={}){if(typeof p!=="function")throw Error("tangent needs the function, like x => x * x");if(!P)throw Error("tangent needs axes first");let A=Z(k.length,3)/2,S=(s)=>{let K0=p(s),I0=(p(s+0.0001)-p(s-0.0001))/0.0002;if(!isFinite(K0)||!isFinite(I0))return null;let v0=z([s,K0]),k0=z([s+1,K0+I0]),a0=Math.hypot(k0[0]-v0[0],k0[1]-v0[1])||1,Y0=[(k0[0]-v0[0])/a0,(k0[1]-v0[1])/a0],X0=A*T;return[[v0[0]-Y0[0]*X0,v0[1]-Y0[1]*X0],[v0[0]+Y0[0]*X0,v0[1]+Y0[1]*X0],v0[0]]},l=S(V);if(!l)throw Error(`tangent: f(${V}) has no slope`);let $0=[];for(let s=0;s<=200;s++){let r=S(w[0]+(w[1]-w[0])*s/200);if(r)$0.push(r.map((K0)=>Array.isArray(K0)?K0.map((I0)=>Math.round(I0*10)/10):Math.round(K0*10)/10))}let F0=[l[0],l[1]];return f({kind:"path",segs:[F0],points:F0,style:j(k,"orange"),label:k.label!=null?G(k.label):null,follows:k.dot&&k.dot.part!=null?k.dot.part:null,frames:$0},null)},polygon(p,V={}){let k=p.map((A,S)=>z(N(A,`polygon point ${S}`)));if(k.length<3)throw Error("polygon needs at least 3 points");return f({kind:"path",segs:[[...k,k[0]]],points:[...k,k[0]],closed:!0,style:j({fill:!0,...V},"indigo")},null)},circle(p,V,k={}){let A=N(p,"circle centre"),S=x((l)=>[A[0]+V*Math.cos(l),A[1]+V*Math.sin(l)],0,Math.PI*2,96);return f({kind:"path",segs:S,points:S.flat(),closed:!0,style:j(k,"indigo")},A)},area(p,V,k,A={}){if(!P)throw Error("area needs axes first");let S=x((F0)=>[F0,p(F0)],V,k,80)[0]||[],l=[z([k,0]),z([V,0])],$0=[...S,...l];return f({kind:"path",segs:[[...$0,$0[0]]],points:$0,closed:!0,area:!0,style:j({fill:A.color||"blue",width:0,...A},"blue")},null)},dot(p,V={}){let k=N(p,"dot"),A=z(k);return f({kind:"dot",x:A[0],y:A[1],r:Z(V.r,6),style:{color:R(V.color,"red","dot")},label:V.label!=null?G(V.label):null},k)},tex(p,V,k={}){let A=N(p,"tex position"),S=z(A);return f({kind:"tex",x:S[0],y:S[1],tex:G(V),size:Z(k.size,30),anchor:["start","middle","end"].includes(k.anchor)?k.anchor:"middle",style:{color:R(k.color,"black","tex")},hidden:k.hidden===!0},A)},text(p,V,k={}){let A=N(p,"text position"),S=z(A);return f({kind:"text",x:S[0],y:S[1],text:G(V),size:Z(k.size,18),anchor:["start","middle","end"].includes(k.anchor)?k.anchor:"middle",style:{color:R(k.color,"black","text")}},A)},step(p="",V){if((()=>M.steps>0&&!M.slides?.[M.steps]&&!M.timeline.slice(M.lastStepAt||0).some((A)=>A.kind!=="step"&&A.kind!=="wait"))())K.push(`scene step ${M.steps} shows nothing: add text, a box, bars, a shape or a graph to it`);if(M.lastStepAt=M.timeline.length,M.steps+=1,g({kind:"step",n:M.steps,text:G(p)}),typeof V==="function"){let A={scene:M.id,n:M.steps,count:0};if(H(A,V),(M.slides||={})[M.steps]=A.count,!A.count)K.push(`scene step ${M.steps}: its slide drew nothing`)}},wait(p=1){g({kind:"wait",secs:Math.min(Z(p,1),10)})},together(p){if(typeof p!=="function")throw Error("together needs a function: sc.together(() => { ... })");if(h){p();return}h=++v;try{p()}finally{h=0}},shot(p,V={}){if(typeof p==="number"){let r=F[p];if(!r)throw Error(`shot(${p}): no element [${p}] in the latest get_app_state`);p=r}if(!Array.isArray(p)||p.length<4||p.some((r)=>!isFinite(r)))throw Error("shot needs [x, y, w, h] of the screen, in screenshot pixels");let[k,A,S,l]=p.map(Number);if(S<=4||l<=4)throw Error("shot: the piece of screen is too small");let $0=V.at;if(!Array.isArray($0)||$0.length<4||$0.some((r)=>!isFinite(r))){let r=U-80,K0=D-150,I0=Math.min(r/S,K0/l,3);$0=[(U-S*I0)/2,52+(K0-l*I0)/2,S*I0,l*I0]}let F0=[k-X,A-E,S,l],s=f({kind:"shot",src:[k,A,S,l],from:F0,at:$0.map(Number),round:V.corner!==!1},null);return Object.freeze({...s,x:$0[0],y:$0[1],w:$0[2],h:$0[3],cx:$0[0]+$0[2]/2,cy:$0[1]+$0[3]/2,map:(r)=>[$0[0]+(r[0]-k)*$0[2]/S,$0[1]+(r[1]-A)*$0[3]/l]})},box(p,V,k,A,S={}){let l,$0;return m.together(()=>{if(l=m.polygon([[p,V],[p+k,V],[p+k,V+A],[p,V+A]],{color:S.color||"indigo",fill:S.fill!==!1}),S.text!=null)$0=m.text([p+k/2,V+A/2],S.text,{size:S.size||16,color:S.textColor||"black"})}),Object.freeze({...l,label:$0,cx:p+k/2,cy:V+A/2,right:p+k,bottom:V+A})},bars(p,V,k,A,S,l={}){if(!Array.isArray(S)||!S.length)throw Error('bars needs a list like [{label: "US", value: 26}]');let $0=Z(l.max,Math.max(...S.map((k0)=>Z(k0.value,0))))||1,F0=k/S.length,s=Math.min(F0*0.72,110),r=1-s/F0,K0=26,I0=V+22,v0=A-K0-(I0-V);return S.map((k0,a0)=>{let Y0=Z(k0.value,0),X0=Math.max(2,v0*Y0/$0),L0=p+a0*F0+F0*r/2,I=V+A-K0,d;return m.together(()=>{d=m.polygon([[L0,I],[L0+s,I],[L0+s,I-X0],[L0,I-X0]],{color:k0.color||l.color||"blue",fill:!0}),m.text([L0+s/2,I+14],k0.label!=null?k0.label:"",{size:13,color:"gray"}),m.text([L0+s/2,I-X0-12],`${k0.value}${l.unit||""}`,{size:13})}),d})},toCard:(p)=>z(N(p,"toCard")),get unit(){return T}},a=()=>w,c=Q(M,[X,E,U,D],M.title);M.id=c.id;for(let p of M.parts)p.id=`${M.id}.${p.n}`;return Object.freeze(Object.assign(m,{id:c.id,w:U,h:D}))}}function VG(J,Q){let{W:$,H:Z,k:G}=Q,K=[],W=[],H=[],F=["black","gray","light-gray","white","blue","cyan","green","yellow","orange","red","violet","indigo"],Y=(V,k)=>typeof V==="number"&&isFinite(V)?V:k,X=(V)=>V==null?"":String(V),E=(V,k)=>{if(V&&typeof V==="object"&&!Array.isArray(V)&&"cx"in V)return[V.cx,V.cy];if(!Array.isArray(V)||V.length<2||!isFinite(V[0])||!isFinite(V[1]))throw Error(`${k} must be [x, y]`);return[+V[0],+V[1]]},U=(V,k,A,S,l)=>{for(let[$0,F0]of[["x",V],["y",k],["w",A],["h",S]])if(typeof F0!=="number"||!isFinite(F0))throw Error(`${l}: ${$0} must be a number`);if(A<=0||S<=0)throw Error(`${l}: width and height must be more than 0`)},D=(V,k,A)=>{if(V==null)return k;if(F.includes(V)||/^#[0-9a-f]{6}$/i.test(V))return V;return H.push(`${A}: unknown color "${V}", used ${k} (colors: ${F.join(", ")} or #RRGGBB)`),k},q=(V,k)=>{if(V[0]<-2||V[1]<-2||V[0]+V[2]>$+2||V[1]+V[3]>Z+2)H.push(`${k} runs off the window (${$} x ${Z})`)},M=0,L=0.07,O=null,z=(V,k)=>{let A=O;O=V;try{k()}finally{O=A}};function T(V,k,A){if(V.id="m"+((Q.lastId||0)+K.length+1),O&&V.layer!=="scene")V.slide={...O},O.count++;if(V.beat=M,M+=1,V.box=k.map((S)=>Math.round(S)),A!=null)V.name=X(A);return K.push(V),q(k,`${V.id} ${V.kind}${V.name?` "${V.name}"`:""}`),P(V)}function P(V){let[k,A,S,l]=V.box;return Object.freeze({id:V.id,x:k,y:A,w:S,h:l,cx:k+S/2,cy:A+l/2,top:[k+S/2,A],bottom:[k+S/2,A+l],left:[k,A+l/2],right:[k+S,A+l/2],center:[k+S/2,A+l/2]})}let w=(V,k,A)=>({color:D(V.color,A,k),size:["s","m","l","xl"].includes(V.size)?V.size:"m",dash:["solid","dashed","dotted","draw"].includes(V.dash)?V.dash:"solid",fill:["none","tint","solid","hatch","dots"].includes(V.fill)?V.fill:"none",corner:["none","s","m","l"].includes(V.corner)?V.corner:"m",shadow:["none","s","m","l"].includes(V.shadow)?V.shadow:"none",font:["sans","serif","mono","script"].includes(V.font)?V.font:"sans",textAlign:["start","middle","end"].includes(V.align)?V.align:void 0}),v=(V)=>(k,A,S,l,$0={})=>{if(typeof $0==="string")$0={text:$0};return U(k,A,S,l,V),T({layer:"board",kind:V,type:V,x:k,y:A,w:S,h:l,text:$0.text!=null?X($0.text):void 0,style:w($0,V,"indigo")},[k,A,S,l],$0.text)},h=[],N=new Map,R=(V,k)=>{let A=V&&typeof V==="object"?V.id:X(V);if(!Q.marks)throw Error(`${k} needs keep() as the program's first statement`);let S=N.get(A)||Q.marks.find((l)=>l.id===A);if(!S||h.includes(A))throw Error(`${k}: there is no mark "${A}" on screen (there are: ${Q.marks.map((l)=>l.id).join(", ")})`);if(S.slide)throw Error(`${k}: ${A} belongs to a scene's step; draw that scene again instead`);return S},g={W:$,H:Z,keep(){if(!Q.marks)throw Error("keep() must be the first statement")},mark(V){return P(R(V,"mark"))},erase(...V){for(let k of V.flat()){let A=R(k,"erase");h.push(A.id),N.delete(A.id)}},change(V,k={}){let A=R(V,"change");if(A.layer!=="board"&&A.layer!=="ui"&&A.layer!=="under")throw Error(`change: a ${A.kind} can't be changed; erase it and draw a new one`);let S=structuredClone(A),l=S.box;for(let r of["x","y","w","h"])if(k[r]!=null&&(typeof k[r]!=="number"||!isFinite(k[r])))throw Error(`change: ${r} must be a number`);let $0=k.x!=null?k.x-(S.x??l[0]):0,F0=k.y!=null?k.y-(S.y??l[1]):0;if(S.x!=null)S.x+=$0,S.y+=F0;if(S.points)S.points=S.points.map((r)=>[r[0]+$0,r[1]+F0]);if(S.p)S.p=[S.p[0]+$0,S.p[1]+F0],S.q=[S.q[0]+$0,S.q[1]+F0];for(let r of["w","h"])if(k[r]!=null){if(S[r]==null&&S.kind!=="text")throw Error(`change: a ${S.kind} has no ${r}`);if(k[r]<=0)throw Error(`change: ${r} must be more than 0`);if(S.kind!=="text"||r==="w")S[r]=k[r]}if(S.kind==="arrow"){if(k.from!=null)S.p=E(k.from,"arrow start"),S.from=k.from.id??null;if(k.to!=null)S.q=E(k.to,"arrow end"),S.to=k.to.id??null;if(k.bend!=null)S.bend=Y(k.bend,S.bend)}let s=k.text??k.name??k.label??k.title;if(s!=null){if(S.kind==="arrow")S.label=X(s);else if(S.layer==="board")S.text=X(s);S.name=X(s)}if(k.color!=null){if(S.style)S.style.color=D(k.color,S.style.color,S.kind);else if(S.tone)S.tone=D(k.color,S.tone,S.kind)}if(S.style){let r=w(k,S.kind,S.style.color);for(let K0 of["dash","fill","corner","shadow","font","size"])if(k[K0]!=null&&r[K0]===k[K0])S.style[K0]=r[K0]}return S.box=(S.p?f([S.p,S.q]):[l[0]+$0,l[1]+F0,k.w??l[2],k.h??l[3]]).map((r)=>Math.round(r)),S.beat=0,N.set(S.id,S),q(S.box,`${S.id} ${S.kind}`),P(S)},caption(V,k={}){let A=X(V).trim();if(!A)throw Error("caption needs words");let S=Math.min(15,Y(k.secs,0.8+A.split(/\s+/).length/2.6)),l=Math.min($-40,40+A.length*9),$0=44,F0=T({layer:"caption",kind:"caption",text:A,secs:S},[($-l)/2,Z-$0-24,l,$0]);return M+=S/L,K[K.length-1].resume=M,F0},highlight(V,k={}){let A=X(V).trim();if(!A)throw Error("highlight needs the words to find, as they appear on screen");if(A.length>400)throw Error("highlight: give a sentence or a phrase, not a whole passage");let S=["marker","box","underline"].includes(k.as)?k.as:"marker",l=T({layer:"live",kind:"highlight",find:A,as:S,color:D(k.color,S==="marker"?"yellow":"indigo"),note:X(k.note).trim(),nth:Math.max(0,Y(k.nth,0)|0)},[0,0,0,0],A.slice(0,40));return M+=6,l},reveal(V,k={}){let A=X(V).trim();if(!A)throw Error("reveal needs the words to scroll to, as they appear on screen");let S=T({layer:"live",kind:"reveal",find:A,nth:Math.max(0,Y(k.nth,0)|0)},[0,0,0,0],A.slice(0,40));return M+=10,S},frame(V,k,A,S,l="",$0={}){return U(V,k,A,S,"frame"),T({layer:"board",kind:"frame",type:"frame",x:V,y:k,w:A,h:S,text:X(l),style:w($0,"frame","black")},[V,k,A,S],l)},sticky(V,k,A,S={}){if(typeof S==="string")S={color:S};let l=Y(S.w,200/G),$0=Y(S.h,l);return U(V,k,l,$0,"sticky"),T({layer:"board",kind:"sticky",type:"sticky",x:V,y:k,w:l,h:$0,text:X(A),style:w(S,"sticky","yellow")},[V,k,l,$0],A)},rect:v("rectangle"),ellipse:v("ellipse"),triangle:v("triangle"),text(V,k,A,S={}){let l={s:32,m:48,l:64},$0=typeof S.size==="number"?S.size*G:l[S.size]??32,F0=Y(S.w,void 0),s=X(A).split(`
`),r=[F0??Math.max(...s.map((K0)=>K0.length))*$0*0.55/G,s.length*$0*1.35/G];return T({layer:"board",kind:"text",type:"text",x:V,y:k,w:F0,fontSize:$0,text:X(A),style:w(S,"text","black")},[V,k,r[0],r[1]],A)},arrow(V,k,A={}){if(typeof A==="string")A={label:A};let S=V&&V.id?V:null,l=k&&k.id?k:null,$0=E(V,"arrow start"),F0=E(k,"arrow end"),s=(r)=>["none","arrow","triangle","dot"].includes(r)?r:void 0;return T({layer:"board",kind:"arrow",type:"arrow",p:$0,q:F0,from:S&&S.id,to:l&&l.id,bend:Y(A.bend,0),elbow:A.elbow===!0,label:A.label!=null?X(A.label):void 0,start:s(A.start)??"none",end:s(A.end)??"arrow",style:w(A,"arrow","indigo")},f([$0,F0]),A.label)},line(V,k={}){let A=V.map((S,l)=>E(S,`line point ${l}`));if(A.length<2)throw Error("line needs at least 2 points");return T({layer:"board",kind:"line",type:"line",points:A,curve:k.curve===!0,style:w(k,"line","indigo")},f(A))},draw(V,k={}){let A=V.map((S,l)=>E(S,`draw point ${l}`));if(A.length<2)throw Error("draw needs at least 2 points");return T({layer:"board",kind:"draw",type:"path",points:A,style:w(k,"draw","indigo")},f(A))},select(V,k,A,S,l){return U(V,k,A,S,"select"),T({layer:"ui",kind:"select",x:V,y:k,w:A,h:S},[V,k,A,S],l)},hover(V,k,A,S,l){return U(V,k,A,S,"hover"),T({layer:"ui",kind:"hover",x:V,y:k,w:A,h:S},[V,k,A,S],l)},ring(V,k,A,S,l){return U(V,k,A,S,"ring"),T({layer:"ui",kind:"ring",x:V,y:k,w:A,h:S},[V,k,A,S],l)},cursor(V,k,A,S={}){return E([V,k],"cursor"),T({layer:"ui",kind:"cursor",x:V,y:k,tone:D(S.color,"indigo","cursor")},[V,k,1,1],A)},step(V,k,A){return E([V,k],"step"),T({layer:"ui",kind:"step",x:V,y:k,n:X(A)},[V-11/Q.s,k-11/Q.s,22/Q.s,22/Q.s],A)},pill(V,k,A,S={}){return E([V,k],"pill"),T({layer:"ui",kind:"pill",x:V,y:k,tone:D(S.color,"indigo","pill"),anchor:S.anchor==="middle"?"middle":"start"},[V,k,X(A).length*7/Q.s+16/Q.s,27/Q.s],A)},marquee(V,k,A,S){return U(V,k,A,S,"marquee"),T({layer:"ui",kind:"marquee",x:V,y:k,w:A,h:S},[V,k,A,S])},measure(V,k,A){let S=E(V,"measure start"),l=E(k,"measure end");return T({layer:"ui",kind:"measure",p:S,q:l},f([S,l]),A??`${Math.round(Math.hypot(l[0]-S[0],l[1]-S[1]))}`)},focus(V,k,A,S){return U(V,k,A,S,"focus"),T({layer:"under",kind:"focus",x:V,y:k,w:A,h:S},[V,k,A,S])},board(V,k,A,S,l={}){if(typeof l==="string")l={title:l};return U(V,k,A,S,"board"),T({layer:"under",kind:"board",x:V,y:k,w:A,h:S,grid:l.grid!==!1},[V,k,A,S],l.title)},figure(V,k,A,S,l={}){U(V,k,A,S,"figure");let $0={layer:"3d",kind:"figure",x:V,y:k,w:A,h:S,view:{tilt:Y(l.tilt,20),turn:Y(l.turn,30),spin:Y(l.spin,1),zoom:Y(l.zoom,1)},parts:[],labels:[]},F0=T($0,[V,k,A,S],l.title);return j($0,F0)},scene:null,range:(V,k,A=1)=>{let S=[];if(k===void 0)k=V,V=0;for(let l=V;A>0?l<k:l>k;l+=A)S.push(l);return S},lerp:(V,k,A)=>V+(k-V)*A,mid:(V,k)=>[(V[0]+k[0])/2,(V[1]+k[1])/2],dist:(V,k)=>Math.hypot(k[0]-V[0],k[1]-V[1]),polar:(V,k,A,S)=>[V+A*Math.cos(S*Math.PI/180),k+A*Math.sin(S*Math.PI/180)],PI:Math.PI,sin:Math.sin,cos:Math.cos,min:Math.min,max:Math.max,round:Math.round,abs:Math.abs,sqrt:Math.sqrt};function f(V){let k=V.map(($0)=>$0[0]),A=V.map(($0)=>$0[1]),S=Math.min(...k),l=Math.min(...A);return[S,l,Math.max(...k)-S,Math.max(...A)-l]}let b=["box","cylinder","cone","sphere","capsule","torus","tube","gear","lathe","extrude","pipe","arrow"],x=["matte","plastic","metal","glass","glow","steel","gold","brass","copper","wood","rubber"];function j(V){let k=(l,$0,F0)=>{if(l==null)return $0;if(typeof l==="number")return[l,l,l];if(!Array.isArray(l)||l.length!==3||l.some((s)=>typeof s!=="number"||!isFinite(s)))throw Error(`${F0} must be [x, y, z]`);return l.slice()},A=(l)=>($0={})=>{if(V.parts.length>=80)throw Error("a figure holds at most 80 parts");let F0={n:V.parts.length,kind:l,params:{},at:k($0.at,[0,0,0],`${l} at`),rot:k($0.rot,[0,0,0],`${l} rot`),scale:k($0.scale,[1,1,1],`${l} scale`),color:D($0.color,"indigo",l),mat:x.includes($0.mat)?$0.mat:$0.mat==null?"plastic":(H.push(`${l}: unknown mat "${$0.mat}" (use ${x.join(", ")})`),"plastic"),parent:$0.parent&&$0.parent.part!=null?$0.parent.part:null,motions:[]};for(let[r,K0]of Object.entries($0))if(!["at","rot","scale","color","mat","parent"].includes(r))F0.params[r]=K0;V.parts.push(F0);let s={part:F0.n,spin(r={}){return F0.motions.push({kind:"spin",axis:k(r.axis,[0,1,0],"spin axis"),period:Y(r.period,4)}),s},bob(r={}){return F0.motions.push({kind:"bob",amount:Y(r.amount,0.15),period:Y(r.period,2)}),s},pulse(r={}){return F0.motions.push({kind:"pulse",amount:Y(r.amount,0.08),period:Y(r.period,1.6)}),s},orbit(r={}){return F0.motions.push({kind:"orbit",center:k(r.center,[0,0,0],"orbit center"),period:Y(r.period,6)}),s},path(r,K0={}){return F0.motions.push({kind:"path",points:r.map((I0,v0)=>k(I0,null,`path point ${v0}`)),period:Y(K0.period,4)}),s}};return s},S={};for(let l of b)S[l]=A(l);return S.cyl=S.cylinder,S.label=(l,$0)=>{V.labels.push({at:k(l,[0,0,0],"label position"),text:X($0)})},S.view=(l={})=>{Object.assign(V.view,Object.fromEntries(Object.entries(l).filter(([,$0])=>typeof $0==="number")))},Object.freeze(S)}g.scene=RG(Q,T,{color:D,finite:Y,str:X,warnings:H,box:U,inSlide:z,elements:Q.elements||{}});let m=Object.keys(g),a=(V)=>Function(...m,`"use strict";
`+V),c;try{if(c=Q.partial?wH(J,a):a(J),!c)return{items:K,errors:W,warnings:H}}catch(V){return W.push(`syntax: ${V.message}`),{items:K,errors:W,warnings:H}}let p=49734321;Math.random=()=>{p=p+1831565813|0;let V=Math.imul(p^p>>>15,1|p);return V=V+Math.imul(V^V>>>7,61|V)^V,((V^V>>>14)>>>0)/4294967296};try{c(...m.map((V)=>g[V]))}catch(V){let k=SH(V);W.push(`${k?`line ${k}: `:""}${V&&V.message?V.message:String(V)}`)}return{items:K,errors:W,warnings:H,erased:h,changed:[...N.values()]}}function wH(J,Q){let $=0;for(let Z=J.length-1;Z>=0&&$<80;Z--){if(J[Z]!==`
`&&J[Z]!==";")continue;$++;try{return Q(J.slice(0,Z+1))}catch{}}return null}function SH(J){let Q=(()=>{try{Function(`"use strict";
throw new Error("x")`)()}catch(K){return K}})(),$=Q&&(Q.line??/<anonymous>:(\d+)/.exec(Q.stack||"")?.[1]),Z=J&&(J.line??/<anonymous>:(\d+)/.exec(J.stack||"")?.[1]);if($==null||Z==null)return null;let G=Number(Z)-Number($)+1;return G>=1?G:null}var MG='(()=>{function QP(O,M,{color:q,finite:K,str:X,warnings:u,box:p,inSlide:m,elements:PP}){return function(F,R,C,E,b={}){if(typeof F==="string"||F&&typeof F==="object"&&!Array.isArray(F)){b=typeof F==="string"?{title:F}:F;let{W:V,H:P}=O;C=Math.round(Math.min(V*0.84,P*0.84*1.6)),E=Math.round(Math.min(P*0.84,C/1.6)),F=Math.round((V-C)/2),R=Math.round((P-E)/2)}if(typeof b==="string")b={title:b};p(F,R,C,E,"scene");let B={layer:"scene",kind:"scene",x:F,y:R,w:C,h:E,title:b.title!=null?X(b.title):"",parts:[],timeline:[],steps:0},o=28,h=46,I=(V)=>V,N=1,w=!1,S=[0,1],r=0,y=0,z=(V,P)=>{if(V&&V.part!=null&&V.at)return V.at;if(!Array.isArray(V)||V.length<2||!isFinite(V[0])||!isFinite(V[1]))throw Error(`${P} must be [x, y]`);return[+V[0],+V[1]]},f=(V,P,G)=>q(V,P,`scene ${G}`),g=(V)=>{B.timeline.push({...V,group:y?y:++r})};function T(V,P){if(V.n=B.parts.length,V.id=`${B.id||"scene"}.${V.n}`,V.step=B.steps,B.parts.push(V),!V.hidden)g({kind:"show",part:V.n});return JP(V,P)}function JP(V,P){let G={part:V.n,at:P,become(L){if(!L||L.part==null)throw Error("become needs a part of this scene, like sc.plot(...)");let J=B.parts[L.part],Q=B.timeline.findIndex((Z)=>Z.kind==="show"&&Z.part===J.n);if(Q>=0)B.timeline.splice(Q,1);return g({kind:"become",part:V.n,into:J.n}),L},fade(){return g({kind:"fade",part:V.n}),G},flash(L){return g({kind:"flash",part:V.n,color:f(L,"yellow","flash")}),G},shift(L){if(!Array.isArray(L)||L.length<2)throw Error("shift needs [dx, dy]");let J=I([0,0]),Q=I([L[0],L[1]]);return g({kind:"move",part:V.n,dx:Q[0]-J[0],dy:Q[1]-J[1]}),G},along(L,J={}){if(!L||L.part==null||!B.parts[L.part].points)throw Error("along needs a curve: a plot, curve, line or arrow");let Q=(Z)=>Z==null||!isFinite(Z)?null:I([Z,0])[0];return g({kind:"along",part:V.n,path:L.part,secs:K(J.secs,2.5),back:J.back===!0,fromX:Q(J.from),toX:Q(J.to)}),G}};return Object.freeze(G)}function s(V,P,G,L=160){let J=[],Q=[],Z=Math.max(C,E)*3;for(let $=0;$<=L;$++){let j=P+(G-P)*($/L),_;try{_=V(j)}catch{_=null}let D=_&&Array.isArray(_)&&isFinite(_[0])&&isFinite(_[1])?I([_[0],_[1]]):null,Y=Q[Q.length-1];if(!D||Math.abs(D[1]-E/2)>Z||Y&&Math.abs(D[1]-Y[1])>E*0.8){if(Q.length>1)J.push(Q);Q=D&&Math.abs(D[1]-E/2)<=Z?[D]:[];continue}Q.push(D)}if(Q.length>1)J.push(Q);return J.map(($)=>$.map(([j,_])=>[Math.round(j*10)/10,Math.round(_*10)/10]))}let v=(V,P)=>({color:f(V.color,P,"color"),width:K(V.width,3),dash:V.dash===!0||V.dash==="dashed"?"dashed":"solid",fill:V.fill?f(V.fill===!0?V.color:V.fill,"indigo","fill"):null}),l={id:null,axes(V={}){if(w)u.push("scene: axes were set twice; the second set wins for what follows");let P=V.x||[-5,5],G=V.y||[-3,3];if(!(P[1]>P[0])||!(G[1]>G[0]))throw Error("axes: x and y must be [low, high]");let L=B.title?40:o,J=[o,L,C-2*o,E-L-h-6],Q=J[2]/(P[1]-P[0]),Z=J[3]/(G[1]-G[0]),$=V.equal?Math.min(Q,Z):null,j=$??Q,_=$??Z,D=J[0]+(J[2]-j*(P[1]-P[0]))/2,Y=J[1]+(J[3]-_*(G[1]-G[0]))/2;I=([U,n])=>[D+(U-P[0])*j,Y+(G[1]-n)*_],N=j,w=!0,B.area=J.map((U)=>Math.round(U)),S=P.slice();let H=(U,n)=>{let e=(U[1]-U[0])/n,t=10**Math.floor(Math.log10(e));return[1,2,5,10].map((LP)=>LP*t).find((LP)=>LP>=e)},W=(U,n)=>{let e=[];for(let t=Math.ceil(U[0]/n)*n;t<=U[1]+0.000000001;t+=n)e.push(Math.round(t*1e6)/1e6);return e},i=K(V.step,H(P,8)),d=K(V.stepY??V.step,H(G,6)),k=Math.min(Math.max(0,P[0]),P[1]),c=Math.min(Math.max(0,G[0]),G[1]),x={kind:"axes",grid:V.grid!==!1,x:[I([P[0],c]),I([P[1],c])],y:[I([k,G[0]]),I([k,G[1]])],ticksX:W(P,i).map((U)=>({at:I([U,c]),v:U,line:[I([U,G[0]]),I([U,G[1]])]})),ticksY:W(G,d).map((U)=>({at:I([k,U]),v:U,line:[I([P[0],U]),I([P[1],U])]})),labels:V.labels!==!1,nameX:V.nameX??"x",nameY:V.nameY??"y"};return T(x,[k,c])},plot(V,P={}){if(typeof V!=="function")throw Error("plot needs a function, like x => x * x");if(!w)throw Error("plot needs axes first: sc.axes({x: [...], y: [...]})");let[G,L]=[K(P.from,null),K(P.to,null)],J=GP(),Q=s(($)=>[$,V($)],G??J[0],L??J[1]);if(!Q.length)u.push("scene plot: the function has no points inside the axes");let Z={kind:"path",segs:Q,points:Q.flat(),style:v(P,"blue"),label:P.label!=null?X(P.label):null,hidden:P.hidden===!0};return T(Z,null)},curve(V,P={}){if(typeof V!=="function")throw Error("curve needs a function of t that gives [x, y]");let G=P.t||[0,1],L=s(V,G[0],G[1],K(P.samples,160)),J={kind:"path",segs:L,points:L.flat(),closed:P.closed===!0,style:v(P,"blue"),label:P.label!=null?X(P.label):null};return T(J,null)},line(V,P,G={}){let L=I(z(V,"line start")),J=I(z(P,"line end"));return T({kind:"path",segs:[[L,J]],points:[L,J],style:v(G,"black"),label:G.label!=null?X(G.label):null},null)},arrow(V,P,G={}){let L=I(z(V,"arrow start")),J=I(z(P,"arrow end"));return T({kind:"path",segs:[[L,J]],points:[L,J],head:!0,style:v(G,"indigo"),label:G.label!=null?X(G.label):null},z(P,"arrow end"))},tangent(V,P,G={}){if(typeof V!=="function")throw Error("tangent needs the function, like x => x * x");if(!w)throw Error("tangent needs axes first");let L=K(G.length,3)/2,J=(j)=>{let D=V(j),Y=(V(j+0.0001)-V(j-0.0001))/0.0002;if(!isFinite(D)||!isFinite(Y))return null;let H=I([j,D]),W=I([j+1,D+Y]),i=Math.hypot(W[0]-H[0],W[1]-H[1])||1,d=[(W[0]-H[0])/i,(W[1]-H[1])/i],k=L*N;return[[H[0]-d[0]*k,H[1]-d[1]*k],[H[0]+d[0]*k,H[1]+d[1]*k],H[0]]},Q=J(P);if(!Q)throw Error(`tangent: f(${P}) has no slope`);let Z=[];for(let j=0;j<=200;j++){let _=J(S[0]+(S[1]-S[0])*j/200);if(_)Z.push(_.map((D)=>Array.isArray(D)?D.map((Y)=>Math.round(Y*10)/10):Math.round(D*10)/10))}let $=[Q[0],Q[1]];return T({kind:"path",segs:[$],points:$,style:v(G,"orange"),label:G.label!=null?X(G.label):null,follows:G.dot&&G.dot.part!=null?G.dot.part:null,frames:Z},null)},polygon(V,P={}){let G=V.map((L,J)=>I(z(L,`polygon point ${J}`)));if(G.length<3)throw Error("polygon needs at least 3 points");return T({kind:"path",segs:[[...G,G[0]]],points:[...G,G[0]],closed:!0,style:v({fill:!0,...P},"indigo")},null)},circle(V,P,G={}){let L=z(V,"circle centre"),J=s((Q)=>[L[0]+P*Math.cos(Q),L[1]+P*Math.sin(Q)],0,Math.PI*2,96);return T({kind:"path",segs:J,points:J.flat(),closed:!0,style:v(G,"indigo")},L)},area(V,P,G,L={}){if(!w)throw Error("area needs axes first");let J=s(($)=>[$,V($)],P,G,80)[0]||[],Q=[I([G,0]),I([P,0])],Z=[...J,...Q];return T({kind:"path",segs:[[...Z,Z[0]]],points:Z,closed:!0,area:!0,style:v({fill:L.color||"blue",width:0,...L},"blue")},null)},dot(V,P={}){let G=z(V,"dot"),L=I(G);return T({kind:"dot",x:L[0],y:L[1],r:K(P.r,6),style:{color:f(P.color,"red","dot")},label:P.label!=null?X(P.label):null},G)},tex(V,P,G={}){let L=z(V,"tex position"),J=I(L);return T({kind:"tex",x:J[0],y:J[1],tex:X(P),size:K(G.size,30),anchor:["start","middle","end"].includes(G.anchor)?G.anchor:"middle",style:{color:f(G.color,"black","tex")},hidden:G.hidden===!0},L)},text(V,P,G={}){let L=z(V,"text position"),J=I(L);return T({kind:"text",x:J[0],y:J[1],text:X(P),size:K(G.size,18),anchor:["start","middle","end"].includes(G.anchor)?G.anchor:"middle",style:{color:f(G.color,"black","text")}},L)},step(V="",P){if((()=>B.steps>0&&!B.slides?.[B.steps]&&!B.timeline.slice(B.lastStepAt||0).some((L)=>L.kind!=="step"&&L.kind!=="wait"))())u.push(`scene step ${B.steps} shows nothing: add text, a box, bars, a shape or a graph to it`);if(B.lastStepAt=B.timeline.length,B.steps+=1,g({kind:"step",n:B.steps,text:X(V)}),typeof P==="function"){let L={scene:B.id,n:B.steps,count:0};if(m(L,P),(B.slides||={})[B.steps]=L.count,!L.count)u.push(`scene step ${B.steps}: its slide drew nothing`)}},wait(V=1){g({kind:"wait",secs:Math.min(K(V,1),10)})},together(V){if(typeof V!=="function")throw Error("together needs a function: sc.together(() => { ... })");if(y){V();return}y=++r;try{V()}finally{y=0}},shot(V,P={}){if(typeof V==="number"){let _=PP[V];if(!_)throw Error(`shot(${V}): no element [${V}] in the latest get_app_state`);V=_}if(!Array.isArray(V)||V.length<4||V.some((_)=>!isFinite(_)))throw Error("shot needs [x, y, w, h] of the screen, in screenshot pixels");let[G,L,J,Q]=V.map(Number);if(J<=4||Q<=4)throw Error("shot: the piece of screen is too small");let Z=P.at;if(!Array.isArray(Z)||Z.length<4||Z.some((_)=>!isFinite(_))){let _=C-80,D=E-150,Y=Math.min(_/J,D/Q,3);Z=[(C-J*Y)/2,52+(D-Q*Y)/2,J*Y,Q*Y]}let $=[G-F,L-R,J,Q],j=T({kind:"shot",src:[G,L,J,Q],from:$,at:Z.map(Number),round:P.corner!==!1},null);return Object.freeze({...j,x:Z[0],y:Z[1],w:Z[2],h:Z[3],cx:Z[0]+Z[2]/2,cy:Z[1]+Z[3]/2,map:(_)=>[Z[0]+(_[0]-G)*Z[2]/J,Z[1]+(_[1]-L)*Z[3]/Q]})},box(V,P,G,L,J={}){let Q,Z;return l.together(()=>{if(Q=l.polygon([[V,P],[V+G,P],[V+G,P+L],[V,P+L]],{color:J.color||"indigo",fill:J.fill!==!1}),J.text!=null)Z=l.text([V+G/2,P+L/2],J.text,{size:J.size||16,color:J.textColor||"black"})}),Object.freeze({...Q,label:Z,cx:V+G/2,cy:P+L/2,right:V+G,bottom:P+L})},bars(V,P,G,L,J,Q={}){if(!Array.isArray(J)||!J.length)throw Error(\'bars needs a list like [{label: "US", value: 26}]\');let Z=K(Q.max,Math.max(...J.map((W)=>K(W.value,0))))||1,$=G/J.length,j=Math.min($*0.72,110),_=1-j/$,D=26,Y=P+22,H=L-D-(Y-P);return J.map((W,i)=>{let d=K(W.value,0),k=Math.max(2,H*d/Z),c=V+i*$+$*_/2,x=P+L-D,U;return l.together(()=>{U=l.polygon([[c,x],[c+j,x],[c+j,x-k],[c,x-k]],{color:W.color||Q.color||"blue",fill:!0}),l.text([c+j/2,x+14],W.label!=null?W.label:"",{size:13,color:"gray"}),l.text([c+j/2,x-k-12],`${W.value}${Q.unit||""}`,{size:13})}),U})},toCard:(V)=>I(z(V,"toCard")),get unit(){return N}},GP=()=>S,a=M(B,[F,R,C,E],B.title);B.id=a.id;for(let V of B.parts)V.id=`${B.id}.${V.n}`;return Object.freeze(Object.assign(l,{id:a.id,w:C,h:E}))}}function VP(O,M){let{W:q,H:K,k:X}=M,u=[],p=[],m=[],PP=["black","gray","light-gray","white","blue","cyan","green","yellow","orange","red","violet","indigo"],A=(P,G)=>typeof P==="number"&&isFinite(P)?P:G,F=(P)=>P==null?"":String(P),R=(P,G)=>{if(P&&typeof P==="object"&&!Array.isArray(P)&&"cx"in P)return[P.cx,P.cy];if(!Array.isArray(P)||P.length<2||!isFinite(P[0])||!isFinite(P[1]))throw Error(`${G} must be [x, y]`);return[+P[0],+P[1]]},C=(P,G,L,J,Q)=>{for(let[Z,$]of[["x",P],["y",G],["w",L],["h",J]])if(typeof $!=="number"||!isFinite($))throw Error(`${Q}: ${Z} must be a number`);if(L<=0||J<=0)throw Error(`${Q}: width and height must be more than 0`)},E=(P,G,L)=>{if(P==null)return G;if(PP.includes(P)||/^#[0-9a-f]{6}$/i.test(P))return P;return m.push(`${L}: unknown color "${P}", used ${G} (colors: ${PP.join(", ")} or #RRGGBB)`),G},b=(P,G)=>{if(P[0]<-2||P[1]<-2||P[0]+P[2]>q+2||P[1]+P[3]>K+2)m.push(`${G} runs off the window (${q} x ${K})`)},B=0,o=0.07,h=null,I=(P,G)=>{let L=h;h=P;try{G()}finally{h=L}};function N(P,G,L){if(P.id="m"+((M.lastId||0)+u.length+1),h&&P.layer!=="scene")P.slide={...h},h.count++;if(P.beat=B,B+=1,P.box=G.map((J)=>Math.round(J)),L!=null)P.name=F(L);return u.push(P),b(G,`${P.id} ${P.kind}${P.name?` "${P.name}"`:""}`),w(P)}function w(P){let[G,L,J,Q]=P.box;return Object.freeze({id:P.id,x:G,y:L,w:J,h:Q,cx:G+J/2,cy:L+Q/2,top:[G+J/2,L],bottom:[G+J/2,L+Q],left:[G,L+Q/2],right:[G+J,L+Q/2],center:[G+J/2,L+Q/2]})}let S=(P,G,L)=>({color:E(P.color,L,G),size:["s","m","l","xl"].includes(P.size)?P.size:"m",dash:["solid","dashed","dotted","draw"].includes(P.dash)?P.dash:"solid",fill:["none","tint","solid","hatch","dots"].includes(P.fill)?P.fill:"none",corner:["none","s","m","l"].includes(P.corner)?P.corner:"m",shadow:["none","s","m","l"].includes(P.shadow)?P.shadow:"none",font:["sans","serif","mono","script"].includes(P.font)?P.font:"sans",textAlign:["start","middle","end"].includes(P.align)?P.align:void 0}),r=(P)=>(G,L,J,Q,Z={})=>{if(typeof Z==="string")Z={text:Z};return C(G,L,J,Q,P),N({layer:"board",kind:P,type:P,x:G,y:L,w:J,h:Q,text:Z.text!=null?F(Z.text):void 0,style:S(Z,P,"indigo")},[G,L,J,Q],Z.text)},y=[],z=new Map,f=(P,G)=>{let L=P&&typeof P==="object"?P.id:F(P);if(!M.marks)throw Error(`${G} needs keep() as the program\'s first statement`);let J=z.get(L)||M.marks.find((Q)=>Q.id===L);if(!J||y.includes(L))throw Error(`${G}: there is no mark "${L}" on screen (there are: ${M.marks.map((Q)=>Q.id).join(", ")})`);if(J.slide)throw Error(`${G}: ${L} belongs to a scene\'s step; draw that scene again instead`);return J},g={W:q,H:K,keep(){if(!M.marks)throw Error("keep() must be the first statement")},mark(P){return w(f(P,"mark"))},erase(...P){for(let G of P.flat()){let L=f(G,"erase");y.push(L.id),z.delete(L.id)}},change(P,G={}){let L=f(P,"change");if(L.layer!=="board"&&L.layer!=="ui"&&L.layer!=="under")throw Error(`change: a ${L.kind} can\'t be changed; erase it and draw a new one`);let J=structuredClone(L),Q=J.box;for(let _ of["x","y","w","h"])if(G[_]!=null&&(typeof G[_]!=="number"||!isFinite(G[_])))throw Error(`change: ${_} must be a number`);let Z=G.x!=null?G.x-(J.x??Q[0]):0,$=G.y!=null?G.y-(J.y??Q[1]):0;if(J.x!=null)J.x+=Z,J.y+=$;if(J.points)J.points=J.points.map((_)=>[_[0]+Z,_[1]+$]);if(J.p)J.p=[J.p[0]+Z,J.p[1]+$],J.q=[J.q[0]+Z,J.q[1]+$];for(let _ of["w","h"])if(G[_]!=null){if(J[_]==null&&J.kind!=="text")throw Error(`change: a ${J.kind} has no ${_}`);if(G[_]<=0)throw Error(`change: ${_} must be more than 0`);if(J.kind!=="text"||_==="w")J[_]=G[_]}if(J.kind==="arrow"){if(G.from!=null)J.p=R(G.from,"arrow start"),J.from=G.from.id??null;if(G.to!=null)J.q=R(G.to,"arrow end"),J.to=G.to.id??null;if(G.bend!=null)J.bend=A(G.bend,J.bend)}let j=G.text??G.name??G.label??G.title;if(j!=null){if(J.kind==="arrow")J.label=F(j);else if(J.layer==="board")J.text=F(j);J.name=F(j)}if(G.color!=null){if(J.style)J.style.color=E(G.color,J.style.color,J.kind);else if(J.tone)J.tone=E(G.color,J.tone,J.kind)}if(J.style){let _=S(G,J.kind,J.style.color);for(let D of["dash","fill","corner","shadow","font","size"])if(G[D]!=null&&_[D]===G[D])J.style[D]=_[D]}return J.box=(J.p?T([J.p,J.q]):[Q[0]+Z,Q[1]+$,G.w??Q[2],G.h??Q[3]]).map((_)=>Math.round(_)),J.beat=0,z.set(J.id,J),b(J.box,`${J.id} ${J.kind}`),w(J)},caption(P,G={}){let L=F(P).trim();if(!L)throw Error("caption needs words");let J=Math.min(15,A(G.secs,0.8+L.split(/\\s+/).length/2.6)),Q=Math.min(q-40,40+L.length*9),Z=44,$=N({layer:"caption",kind:"caption",text:L,secs:J},[(q-Q)/2,K-Z-24,Q,Z]);return B+=J/o,u[u.length-1].resume=B,$},highlight(P,G={}){let L=F(P).trim();if(!L)throw Error("highlight needs the words to find, as they appear on screen");if(L.length>400)throw Error("highlight: give a sentence or a phrase, not a whole passage");let J=["marker","box","underline"].includes(G.as)?G.as:"marker",Q=N({layer:"live",kind:"highlight",find:L,as:J,color:E(G.color,J==="marker"?"yellow":"indigo"),note:F(G.note).trim(),nth:Math.max(0,A(G.nth,0)|0)},[0,0,0,0],L.slice(0,40));return B+=6,Q},reveal(P,G={}){let L=F(P).trim();if(!L)throw Error("reveal needs the words to scroll to, as they appear on screen");let J=N({layer:"live",kind:"reveal",find:L,nth:Math.max(0,A(G.nth,0)|0)},[0,0,0,0],L.slice(0,40));return B+=10,J},frame(P,G,L,J,Q="",Z={}){return C(P,G,L,J,"frame"),N({layer:"board",kind:"frame",type:"frame",x:P,y:G,w:L,h:J,text:F(Q),style:S(Z,"frame","black")},[P,G,L,J],Q)},sticky(P,G,L,J={}){if(typeof J==="string")J={color:J};let Q=A(J.w,200/X),Z=A(J.h,Q);return C(P,G,Q,Z,"sticky"),N({layer:"board",kind:"sticky",type:"sticky",x:P,y:G,w:Q,h:Z,text:F(L),style:S(J,"sticky","yellow")},[P,G,Q,Z],L)},rect:r("rectangle"),ellipse:r("ellipse"),triangle:r("triangle"),text(P,G,L,J={}){let Q={s:32,m:48,l:64},Z=typeof J.size==="number"?J.size*X:Q[J.size]??32,$=A(J.w,void 0),j=F(L).split(`\n`),_=[$??Math.max(...j.map((D)=>D.length))*Z*0.55/X,j.length*Z*1.35/X];return N({layer:"board",kind:"text",type:"text",x:P,y:G,w:$,fontSize:Z,text:F(L),style:S(J,"text","black")},[P,G,_[0],_[1]],L)},arrow(P,G,L={}){if(typeof L==="string")L={label:L};let J=P&&P.id?P:null,Q=G&&G.id?G:null,Z=R(P,"arrow start"),$=R(G,"arrow end"),j=(_)=>["none","arrow","triangle","dot"].includes(_)?_:void 0;return N({layer:"board",kind:"arrow",type:"arrow",p:Z,q:$,from:J&&J.id,to:Q&&Q.id,bend:A(L.bend,0),elbow:L.elbow===!0,label:L.label!=null?F(L.label):void 0,start:j(L.start)??"none",end:j(L.end)??"arrow",style:S(L,"arrow","indigo")},T([Z,$]),L.label)},line(P,G={}){let L=P.map((J,Q)=>R(J,`line point ${Q}`));if(L.length<2)throw Error("line needs at least 2 points");return N({layer:"board",kind:"line",type:"line",points:L,curve:G.curve===!0,style:S(G,"line","indigo")},T(L))},draw(P,G={}){let L=P.map((J,Q)=>R(J,`draw point ${Q}`));if(L.length<2)throw Error("draw needs at least 2 points");return N({layer:"board",kind:"draw",type:"path",points:L,style:S(G,"draw","indigo")},T(L))},select(P,G,L,J,Q){return C(P,G,L,J,"select"),N({layer:"ui",kind:"select",x:P,y:G,w:L,h:J},[P,G,L,J],Q)},hover(P,G,L,J,Q){return C(P,G,L,J,"hover"),N({layer:"ui",kind:"hover",x:P,y:G,w:L,h:J},[P,G,L,J],Q)},ring(P,G,L,J,Q){return C(P,G,L,J,"ring"),N({layer:"ui",kind:"ring",x:P,y:G,w:L,h:J},[P,G,L,J],Q)},cursor(P,G,L,J={}){return R([P,G],"cursor"),N({layer:"ui",kind:"cursor",x:P,y:G,tone:E(J.color,"indigo","cursor")},[P,G,1,1],L)},step(P,G,L){return R([P,G],"step"),N({layer:"ui",kind:"step",x:P,y:G,n:F(L)},[P-11/M.s,G-11/M.s,22/M.s,22/M.s],L)},pill(P,G,L,J={}){return R([P,G],"pill"),N({layer:"ui",kind:"pill",x:P,y:G,tone:E(J.color,"indigo","pill"),anchor:J.anchor==="middle"?"middle":"start"},[P,G,F(L).length*7/M.s+16/M.s,27/M.s],L)},marquee(P,G,L,J){return C(P,G,L,J,"marquee"),N({layer:"ui",kind:"marquee",x:P,y:G,w:L,h:J},[P,G,L,J])},measure(P,G,L){let J=R(P,"measure start"),Q=R(G,"measure end");return N({layer:"ui",kind:"measure",p:J,q:Q},T([J,Q]),L??`${Math.round(Math.hypot(Q[0]-J[0],Q[1]-J[1]))}`)},focus(P,G,L,J){return C(P,G,L,J,"focus"),N({layer:"under",kind:"focus",x:P,y:G,w:L,h:J},[P,G,L,J])},board(P,G,L,J,Q={}){if(typeof Q==="string")Q={title:Q};return C(P,G,L,J,"board"),N({layer:"under",kind:"board",x:P,y:G,w:L,h:J,grid:Q.grid!==!1},[P,G,L,J],Q.title)},figure(P,G,L,J,Q={}){C(P,G,L,J,"figure");let Z={layer:"3d",kind:"figure",x:P,y:G,w:L,h:J,view:{tilt:A(Q.tilt,20),turn:A(Q.turn,30),spin:A(Q.spin,1),zoom:A(Q.zoom,1)},parts:[],labels:[]},$=N(Z,[P,G,L,J],Q.title);return v(Z,$)},scene:null,range:(P,G,L=1)=>{let J=[];if(G===void 0)G=P,P=0;for(let Q=P;L>0?Q<G:Q>G;Q+=L)J.push(Q);return J},lerp:(P,G,L)=>P+(G-P)*L,mid:(P,G)=>[(P[0]+G[0])/2,(P[1]+G[1])/2],dist:(P,G)=>Math.hypot(G[0]-P[0],G[1]-P[1]),polar:(P,G,L,J)=>[P+L*Math.cos(J*Math.PI/180),G+L*Math.sin(J*Math.PI/180)],PI:Math.PI,sin:Math.sin,cos:Math.cos,min:Math.min,max:Math.max,round:Math.round,abs:Math.abs,sqrt:Math.sqrt};function T(P){let G=P.map((Z)=>Z[0]),L=P.map((Z)=>Z[1]),J=Math.min(...G),Q=Math.min(...L);return[J,Q,Math.max(...G)-J,Math.max(...L)-Q]}let JP=["box","cylinder","cone","sphere","capsule","torus","tube","gear","lathe","extrude","pipe","arrow"],s=["matte","plastic","metal","glass","glow","steel","gold","brass","copper","wood","rubber"];function v(P){let G=(Q,Z,$)=>{if(Q==null)return Z;if(typeof Q==="number")return[Q,Q,Q];if(!Array.isArray(Q)||Q.length!==3||Q.some((j)=>typeof j!=="number"||!isFinite(j)))throw Error(`${$} must be [x, y, z]`);return Q.slice()},L=(Q)=>(Z={})=>{if(P.parts.length>=80)throw Error("a figure holds at most 80 parts");let $={n:P.parts.length,kind:Q,params:{},at:G(Z.at,[0,0,0],`${Q} at`),rot:G(Z.rot,[0,0,0],`${Q} rot`),scale:G(Z.scale,[1,1,1],`${Q} scale`),color:E(Z.color,"indigo",Q),mat:s.includes(Z.mat)?Z.mat:Z.mat==null?"plastic":(m.push(`${Q}: unknown mat "${Z.mat}" (use ${s.join(", ")})`),"plastic"),parent:Z.parent&&Z.parent.part!=null?Z.parent.part:null,motions:[]};for(let[_,D]of Object.entries(Z))if(!["at","rot","scale","color","mat","parent"].includes(_))$.params[_]=D;P.parts.push($);let j={part:$.n,spin(_={}){return $.motions.push({kind:"spin",axis:G(_.axis,[0,1,0],"spin axis"),period:A(_.period,4)}),j},bob(_={}){return $.motions.push({kind:"bob",amount:A(_.amount,0.15),period:A(_.period,2)}),j},pulse(_={}){return $.motions.push({kind:"pulse",amount:A(_.amount,0.08),period:A(_.period,1.6)}),j},orbit(_={}){return $.motions.push({kind:"orbit",center:G(_.center,[0,0,0],"orbit center"),period:A(_.period,6)}),j},path(_,D={}){return $.motions.push({kind:"path",points:_.map((Y,H)=>G(Y,null,`path point ${H}`)),period:A(D.period,4)}),j}};return j},J={};for(let Q of JP)J[Q]=L(Q);return J.cyl=J.cylinder,J.label=(Q,Z)=>{P.labels.push({at:G(Q,[0,0,0],"label position"),text:F(Z)})},J.view=(Q={})=>{Object.assign(P.view,Object.fromEntries(Object.entries(Q).filter(([,Z])=>typeof Z==="number")))},Object.freeze(J)}g.scene=QP(M,N,{color:E,finite:A,str:F,warnings:m,box:C,inSlide:I,elements:M.elements||{}});let l=Object.keys(g),GP=(P)=>Function(...l,`"use strict";\n`+P),a;try{if(a=M.partial?ZP(O,GP):GP(O),!a)return{items:u,errors:p,warnings:m}}catch(P){return p.push(`syntax: ${P.message}`),{items:u,errors:p,warnings:m}}let V=49734321;Math.random=()=>{V=V+1831565813|0;let P=Math.imul(V^V>>>15,1|V);return P=P+Math.imul(P^P>>>7,61|P)^P,((P^P>>>14)>>>0)/4294967296};try{a(...l.map((P)=>g[P]))}catch(P){let G=_P(P);p.push(`${G?`line ${G}: `:""}${P&&P.message?P.message:String(P)}`)}return{items:u,errors:p,warnings:m,erased:y,changed:[...z.values()]}}function ZP(O,M){let q=0;for(let K=O.length-1;K>=0&&q<80;K--){if(O[K]!==`\n`&&O[K]!==";")continue;q++;try{return M(O.slice(0,K+1))}catch{}}return null}function _P(O){let M=(()=>{try{Function(`"use strict";\nthrow new Error("x")`)()}catch(u){return u}})(),q=M&&(M.line??/<anonymous>:(\\d+)/.exec(M.stack||"")?.[1]),K=O&&(O.line??/<anonymous>:(\\d+)/.exec(O.stack||"")?.[1]);if(q==null||K==null)return null;let X=Number(K)-Number(q)+1;return X>=1?X:null}self.onmessage=(O)=>self.postMessage(VP(O.data.code,O.data.env));})();\n';var aG="186";var rG=0,aZ=1,tG=2;var k9=1,P8=2,u$=3,d$=0,hJ=1,DQ=2,LQ=0,I9=1,rZ=2,tZ=3,eZ=4,eG=5;var c$=100,JK=101,QK=102,$K=103,ZK=104,GK=200,KK=201,WK=202,HK=203,YK=204,FK=205,UK=206,XK=207,EK=208,NK=209,DK=210,LK=211,OK=212,qK=213,RK=214,VK=0,MK=1,PK=2,J6=3,BK=4,kK=5,IK=6,_K=7,CK=0,AK=1,zK=2,ZQ=0,Q6=1,$6=2,Z6=3,_9=4,G6=5,K6=6,W6=7;var n$=301,$$=302,B8=303,k8=304,C9=306,TK=1000,I8=1001,wK=1002,uQ=1003,SK=1004;var A9=1005;var lJ=1006,_8=1007;var Z$=1008;var GQ=1009,jK=1010,vK=1011,z9=1012,H6=1013,dQ=1014,wQ=1015,OQ=1016,Y6=1017,F6=1018,s$=1020,fK=35902,yK=35899,hK=1021,bK=1022,qQ=1023,G$=1026,K$=1027,xK=1028,U6=1029,W$=1030,X6=1031;var E6=1033,C8=33776,A8=33777,z8=33778,T8=33779,N6=35840,D6=35841,L6=35842,O6=35843,q6=36196,R6=37492,V6=37496,M6=37488,P6=37489,w8=37490,B6=37491,k6=37808,I6=37809,_6=37810,C6=37811,A6=37812,z6=37813,T6=37814,w6=37815,S6=37816,j6=37817,v6=37818,f6=37819,y6=37820,h6=37821,b6=36492,x6=36494,g6=36495,p6=36283,l6=36284,S8=36285,m6=36286;var u6=0,gK=1,H$="",j8="srgb",d6="srgb-linear",c6="linear",DJ="srgb";var pK=512,lK=513,mK=514,v8=515,uK=516,dK=517,f8=518,cK=519;var n6="300 es",s6=2000;function jH(J){for(let Q=J.length-1;Q>=0;--Q)if(J[Q]>=65535)return!0;return!1}function vH(J){return ArrayBuffer.isView(J)&&!(J instanceof DataView)}function R9(J){return document.createElementNS("http://www.w3.org/1999/xhtml",J)}function nK(){let J=R9("canvas");return J.style.display="block",J}var PG={},l$=null;function i6(...J){let Q="THREE."+J.shift();if(l$)l$("log",Q,...J);else console.log(Q,...J)}function sK(J){let Q=J[0];if(typeof Q==="string"&&Q.startsWith("TSL:")){let $=J[1];if($&&$.isStackTrace)J[0]+=" "+$.getLocation();else J[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return J}function c0(...J){J=sK(J);let Q="THREE."+J.shift();if(l$)l$("warn",Q,...J);else{let $=J[0];if($&&$.isStackTrace)console.warn($.getError(Q));else console.warn(Q,...J)}}function n0(...J){J=sK(J);let Q="THREE."+J.shift();if(l$)l$("error",Q,...J);else{let $=J[0];if($&&$.isStackTrace)console.error($.getError(Q));else console.error(Q,...J)}}function eQ(...J){let Q=J.join(" ");if(Q in PG)return;PG[Q]=!0,c0(...J)}function iK(J,Q,$){return new Promise(function(Z,G){function K(){switch(J.clientWaitSync(Q,J.SYNC_FLUSH_COMMANDS_BIT,0)){case J.WAIT_FAILED:G();break;case J.TIMEOUT_EXPIRED:setTimeout(K,$);break;default:Z()}}setTimeout(K,$)})}var oK={[0]:1,[2]:6,[4]:7,[3]:5,[1]:0,[6]:2,[7]:4,[5]:3};class SQ{addEventListener(J,Q){if(this._listeners===void 0)this._listeners={};let $=this._listeners;if($[J]===void 0)$[J]=[];if($[J].indexOf(Q)===-1)$[J].push(Q)}hasEventListener(J,Q){let $=this._listeners;if($===void 0)return!1;return $[J]!==void 0&&$[J].indexOf(Q)!==-1}removeEventListener(J,Q){let $=this._listeners;if($===void 0)return;let Z=$[J];if(Z!==void 0){let G=Z.indexOf(Q);if(G!==-1)Z.splice(G,1)}}dispatchEvent(J){let Q=this._listeners;if(Q===void 0)return;let $=Q[J.type];if($!==void 0){J.target=this;let Z=$.slice(0);for(let G=0,K=Z.length;G<K;G++)Z[G].call(this,J);J.target=null}}}var jJ=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var BZ=Math.PI/180,V8=180/Math.PI;function i$(){let J=Math.random()*4294967295|0,Q=Math.random()*4294967295|0,$=Math.random()*4294967295|0,Z=Math.random()*4294967295|0;return(jJ[J&255]+jJ[J>>8&255]+jJ[J>>16&255]+jJ[J>>24&255]+"-"+jJ[Q&255]+jJ[Q>>8&255]+"-"+jJ[Q>>16&15|64]+jJ[Q>>24&255]+"-"+jJ[$&63|128]+jJ[$>>8&255]+"-"+jJ[$>>16&255]+jJ[$>>24&255]+jJ[Z&255]+jJ[Z>>8&255]+jJ[Z>>16&255]+jJ[Z>>24&255]).toLowerCase()}function e0(J,Q,$){return Math.max(Q,Math.min($,J))}function fH(J,Q){return(J%Q+Q)%Q}function kZ(J,Q,$){return(1-$)*J+$*Q}function Y9(J,Q){switch(Q.constructor){case Float32Array:return J;case Uint32Array:return J/4294967295;case Uint16Array:return J/65535;case Uint8Array:case Uint8ClampedArray:return J/255;case Int32Array:return Math.max(J/2147483647,-1);case Int16Array:return Math.max(J/32767,-1);case Int8Array:return Math.max(J/127,-1);default:throw Error("THREE.MathUtils: Invalid component type.")}}function gJ(J,Q){switch(Q.constructor){case Float32Array:return J;case Uint32Array:return Math.round(J*4294967295);case Uint16Array:return Math.round(J*65535);case Uint8Array:case Uint8ClampedArray:return Math.round(J*255);case Int32Array:return Math.round(J*2147483647);case Int16Array:return Math.round(J*32767);case Int8Array:return Math.round(J*127);default:throw Error("THREE.MathUtils: Invalid component type.")}}class P0{static{P0.prototype.isVector2=!0}constructor(J=0,Q=0){this.x=J,this.y=Q}get width(){return this.x}set width(J){this.x=J}get height(){return this.y}set height(J){this.y=J}set(J,Q){return this.x=J,this.y=Q,this}setScalar(J){return this.x=J,this.y=J,this}setX(J){return this.x=J,this}setY(J){return this.y=J,this}setComponent(J,Q){switch(J){case 0:this.x=Q;break;case 1:this.y=Q;break;default:throw Error("THREE.Vector2: index is out of range: "+J)}return this}getComponent(J){switch(J){case 0:return this.x;case 1:return this.y;default:throw Error("THREE.Vector2: index is out of range: "+J)}}clone(){return new this.constructor(this.x,this.y)}copy(J){return this.x=J.x,this.y=J.y,this}add(J){return this.x+=J.x,this.y+=J.y,this}addScalar(J){return this.x+=J,this.y+=J,this}addVectors(J,Q){return this.x=J.x+Q.x,this.y=J.y+Q.y,this}addScaledVector(J,Q){return this.x+=J.x*Q,this.y+=J.y*Q,this}sub(J){return this.x-=J.x,this.y-=J.y,this}subScalar(J){return this.x-=J,this.y-=J,this}subVectors(J,Q){return this.x=J.x-Q.x,this.y=J.y-Q.y,this}multiply(J){return this.x*=J.x,this.y*=J.y,this}multiplyScalar(J){return this.x*=J,this.y*=J,this}divide(J){return this.x/=J.x,this.y/=J.y,this}divideScalar(J){return this.multiplyScalar(1/J)}applyMatrix3(J){let Q=this.x,$=this.y,Z=J.elements;return this.x=Z[0]*Q+Z[3]*$+Z[6],this.y=Z[1]*Q+Z[4]*$+Z[7],this}min(J){return this.x=Math.min(this.x,J.x),this.y=Math.min(this.y,J.y),this}max(J){return this.x=Math.max(this.x,J.x),this.y=Math.max(this.y,J.y),this}clamp(J,Q){return this.x=e0(this.x,J.x,Q.x),this.y=e0(this.y,J.y,Q.y),this}clampScalar(J,Q){return this.x=e0(this.x,J,Q),this.y=e0(this.y,J,Q),this}clampLength(J,Q){let $=this.length();return this.divideScalar($||1).multiplyScalar(e0($,J,Q))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(J){return this.x*J.x+this.y*J.y}cross(J){return this.x*J.y-this.y*J.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(J){let Q=Math.sqrt(this.lengthSq()*J.lengthSq());if(Q===0)return Math.PI/2;let $=this.dot(J)/Q;return Math.acos(e0($,-1,1))}distanceTo(J){return Math.sqrt(this.distanceToSquared(J))}distanceToSquared(J){let Q=this.x-J.x,$=this.y-J.y;return Q*Q+$*$}manhattanDistanceTo(J){return Math.abs(this.x-J.x)+Math.abs(this.y-J.y)}setLength(J){return this.normalize().multiplyScalar(J)}lerp(J,Q){return this.x+=(J.x-this.x)*Q,this.y+=(J.y-this.y)*Q,this}lerpVectors(J,Q,$){return this.x=J.x+(Q.x-J.x)*$,this.y=J.y+(Q.y-J.y)*$,this}equals(J){return J.x===this.x&&J.y===this.y}fromArray(J,Q=0){return this.x=J[Q],this.y=J[Q+1],this}toArray(J=[],Q=0){return J[Q]=this.x,J[Q+1]=this.y,J}fromBufferAttribute(J,Q){return this.x=J.getX(Q),this.y=J.getY(Q),this}rotateAround(J,Q){let $=Math.cos(Q),Z=Math.sin(Q),G=this.x-J.x,K=this.y-J.y;return this.x=G*$-K*Z+J.x,this.y=G*Z+K*$+J.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class KQ{constructor(J=0,Q=0,$=0,Z=1){this.isQuaternion=!0,this._x=J,this._y=Q,this._z=$,this._w=Z}static slerpFlat(J,Q,$,Z,G,K,W){let H=$[Z+0],F=$[Z+1],Y=$[Z+2],X=$[Z+3],E=G[K+0],U=G[K+1],D=G[K+2],q=G[K+3];if(X!==q||H!==E||F!==U||Y!==D){let M=H*E+F*U+Y*D+X*q;if(M<0)E=-E,U=-U,D=-D,q=-q,M=-M;let L=1-W;if(M<0.9995){let O=Math.acos(M),z=Math.sin(O);L=Math.sin(L*O)/z,W=Math.sin(W*O)/z,H=H*L+E*W,F=F*L+U*W,Y=Y*L+D*W,X=X*L+q*W}else{H=H*L+E*W,F=F*L+U*W,Y=Y*L+D*W,X=X*L+q*W;let O=1/Math.sqrt(H*H+F*F+Y*Y+X*X);H*=O,F*=O,Y*=O,X*=O}}J[Q]=H,J[Q+1]=F,J[Q+2]=Y,J[Q+3]=X}static multiplyQuaternionsFlat(J,Q,$,Z,G,K){let W=$[Z],H=$[Z+1],F=$[Z+2],Y=$[Z+3],X=G[K],E=G[K+1],U=G[K+2],D=G[K+3];return J[Q]=W*D+Y*X+H*U-F*E,J[Q+1]=H*D+Y*E+F*X-W*U,J[Q+2]=F*D+Y*U+W*E-H*X,J[Q+3]=Y*D-W*X-H*E-F*U,J}get x(){return this._x}set x(J){this._x=J,this._onChangeCallback()}get y(){return this._y}set y(J){this._y=J,this._onChangeCallback()}get z(){return this._z}set z(J){this._z=J,this._onChangeCallback()}get w(){return this._w}set w(J){this._w=J,this._onChangeCallback()}set(J,Q,$,Z){return this._x=J,this._y=Q,this._z=$,this._w=Z,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(J){return this._x=J.x,this._y=J.y,this._z=J.z,this._w=J.w,this._onChangeCallback(),this}setFromEuler(J,Q=!0){let{_x:$,_y:Z,_z:G,_order:K}=J,W=Math.cos,H=Math.sin,F=W($/2),Y=W(Z/2),X=W(G/2),E=H($/2),U=H(Z/2),D=H(G/2);switch(K){case"XYZ":this._x=E*Y*X+F*U*D,this._y=F*U*X-E*Y*D,this._z=F*Y*D+E*U*X,this._w=F*Y*X-E*U*D;break;case"YXZ":this._x=E*Y*X+F*U*D,this._y=F*U*X-E*Y*D,this._z=F*Y*D-E*U*X,this._w=F*Y*X+E*U*D;break;case"ZXY":this._x=E*Y*X-F*U*D,this._y=F*U*X+E*Y*D,this._z=F*Y*D+E*U*X,this._w=F*Y*X-E*U*D;break;case"ZYX":this._x=E*Y*X-F*U*D,this._y=F*U*X+E*Y*D,this._z=F*Y*D-E*U*X,this._w=F*Y*X+E*U*D;break;case"YZX":this._x=E*Y*X+F*U*D,this._y=F*U*X+E*Y*D,this._z=F*Y*D-E*U*X,this._w=F*Y*X-E*U*D;break;case"XZY":this._x=E*Y*X-F*U*D,this._y=F*U*X-E*Y*D,this._z=F*Y*D+E*U*X,this._w=F*Y*X+E*U*D;break;default:c0("Quaternion: .setFromEuler() encountered an unknown order: "+K)}if(Q===!0)this._onChangeCallback();return this}setFromAxisAngle(J,Q){let $=Q/2,Z=Math.sin($);return this._x=J.x*Z,this._y=J.y*Z,this._z=J.z*Z,this._w=Math.cos($),this._onChangeCallback(),this}setFromRotationMatrix(J){let Q=J.elements,$=Q[0],Z=Q[4],G=Q[8],K=Q[1],W=Q[5],H=Q[9],F=Q[2],Y=Q[6],X=Q[10],E=$+W+X;if(E>0){let U=0.5/Math.sqrt(E+1);this._w=0.25/U,this._x=(Y-H)*U,this._y=(G-F)*U,this._z=(K-Z)*U}else if($>W&&$>X){let U=2*Math.sqrt(1+$-W-X);this._w=(Y-H)/U,this._x=0.25*U,this._y=(Z+K)/U,this._z=(G+F)/U}else if(W>X){let U=2*Math.sqrt(1+W-$-X);this._w=(G-F)/U,this._x=(Z+K)/U,this._y=0.25*U,this._z=(H+Y)/U}else{let U=2*Math.sqrt(1+X-$-W);this._w=(K-Z)/U,this._x=(G+F)/U,this._y=(H+Y)/U,this._z=0.25*U}return this._onChangeCallback(),this}setFromUnitVectors(J,Q){let $=J.dot(Q)+1;if($<0.00000001)if($=0,Math.abs(J.x)>Math.abs(J.z))this._x=-J.y,this._y=J.x,this._z=0,this._w=$;else this._x=0,this._y=-J.z,this._z=J.y,this._w=$;else this._x=J.y*Q.z-J.z*Q.y,this._y=J.z*Q.x-J.x*Q.z,this._z=J.x*Q.y-J.y*Q.x,this._w=$;return this.normalize()}angleTo(J){return 2*Math.acos(Math.abs(e0(this.dot(J),-1,1)))}rotateTowards(J,Q){let $=this.angleTo(J);if($===0)return this;let Z=Math.min(1,Q/$);return this.slerp(J,Z),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(J){return this._x*J._x+this._y*J._y+this._z*J._z+this._w*J._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let J=this.length();if(J===0)this._x=0,this._y=0,this._z=0,this._w=1;else J=1/J,this._x=this._x*J,this._y=this._y*J,this._z=this._z*J,this._w=this._w*J;return this._onChangeCallback(),this}multiply(J){return this.multiplyQuaternions(this,J)}premultiply(J){return this.multiplyQuaternions(J,this)}multiplyQuaternions(J,Q){let{_x:$,_y:Z,_z:G,_w:K}=J,W=Q._x,H=Q._y,F=Q._z,Y=Q._w;return this._x=$*Y+K*W+Z*F-G*H,this._y=Z*Y+K*H+G*W-$*F,this._z=G*Y+K*F+$*H-Z*W,this._w=K*Y-$*W-Z*H-G*F,this._onChangeCallback(),this}slerp(J,Q){let{_x:$,_y:Z,_z:G,_w:K}=J,W=this.dot(J);if(W<0)$=-$,Z=-Z,G=-G,K=-K,W=-W;let H=1-Q;if(W<0.9995){let F=Math.acos(W),Y=Math.sin(F);H=Math.sin(H*F)/Y,Q=Math.sin(Q*F)/Y,this._x=this._x*H+$*Q,this._y=this._y*H+Z*Q,this._z=this._z*H+G*Q,this._w=this._w*H+K*Q,this._onChangeCallback()}else this._x=this._x*H+$*Q,this._y=this._y*H+Z*Q,this._z=this._z*H+G*Q,this._w=this._w*H+K*Q,this.normalize();return this}slerpQuaternions(J,Q,$){return this.copy(J).slerp(Q,$)}random(){let J=2*Math.PI*Math.random(),Q=2*Math.PI*Math.random(),$=Math.random(),Z=Math.sqrt(1-$),G=Math.sqrt($);return this.set(Z*Math.sin(J),Z*Math.cos(J),G*Math.sin(Q),G*Math.cos(Q))}equals(J){return J._x===this._x&&J._y===this._y&&J._z===this._z&&J._w===this._w}fromArray(J,Q=0){return this._x=J[Q],this._y=J[Q+1],this._z=J[Q+2],this._w=J[Q+3],this._onChangeCallback(),this}toArray(J=[],Q=0){return J[Q]=this._x,J[Q+1]=this._y,J[Q+2]=this._z,J[Q+3]=this._w,J}fromBufferAttribute(J,Q){return this._x=J.getX(Q),this._y=J.getY(Q),this._z=J.getZ(Q),this._w=J.getW(Q),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(J){return this._onChangeCallback=J,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class n{static{n.prototype.isVector3=!0}constructor(J=0,Q=0,$=0){this.x=J,this.y=Q,this.z=$}set(J,Q,$){if($===void 0)$=this.z;return this.x=J,this.y=Q,this.z=$,this}setScalar(J){return this.x=J,this.y=J,this.z=J,this}setX(J){return this.x=J,this}setY(J){return this.y=J,this}setZ(J){return this.z=J,this}setComponent(J,Q){switch(J){case 0:this.x=Q;break;case 1:this.y=Q;break;case 2:this.z=Q;break;default:throw Error("THREE.Vector3: index is out of range: "+J)}return this}getComponent(J){switch(J){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error("THREE.Vector3: index is out of range: "+J)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(J){return this.x=J.x,this.y=J.y,this.z=J.z,this}add(J){return this.x+=J.x,this.y+=J.y,this.z+=J.z,this}addScalar(J){return this.x+=J,this.y+=J,this.z+=J,this}addVectors(J,Q){return this.x=J.x+Q.x,this.y=J.y+Q.y,this.z=J.z+Q.z,this}addScaledVector(J,Q){return this.x+=J.x*Q,this.y+=J.y*Q,this.z+=J.z*Q,this}sub(J){return this.x-=J.x,this.y-=J.y,this.z-=J.z,this}subScalar(J){return this.x-=J,this.y-=J,this.z-=J,this}subVectors(J,Q){return this.x=J.x-Q.x,this.y=J.y-Q.y,this.z=J.z-Q.z,this}multiply(J){return this.x*=J.x,this.y*=J.y,this.z*=J.z,this}multiplyScalar(J){return this.x*=J,this.y*=J,this.z*=J,this}multiplyVectors(J,Q){return this.x=J.x*Q.x,this.y=J.y*Q.y,this.z=J.z*Q.z,this}applyEuler(J){return this.applyQuaternion(BG.setFromEuler(J))}applyAxisAngle(J,Q){return this.applyQuaternion(BG.setFromAxisAngle(J,Q))}applyMatrix3(J){let Q=this.x,$=this.y,Z=this.z,G=J.elements;return this.x=G[0]*Q+G[3]*$+G[6]*Z,this.y=G[1]*Q+G[4]*$+G[7]*Z,this.z=G[2]*Q+G[5]*$+G[8]*Z,this}applyNormalMatrix(J){return this.applyMatrix3(J).normalize()}applyMatrix4(J){let Q=this.x,$=this.y,Z=this.z,G=J.elements,K=1/(G[3]*Q+G[7]*$+G[11]*Z+G[15]);return this.x=(G[0]*Q+G[4]*$+G[8]*Z+G[12])*K,this.y=(G[1]*Q+G[5]*$+G[9]*Z+G[13])*K,this.z=(G[2]*Q+G[6]*$+G[10]*Z+G[14])*K,this}applyQuaternion(J){let Q=this.x,$=this.y,Z=this.z,G=J.x,K=J.y,W=J.z,H=J.w,F=2*(K*Z-W*$),Y=2*(W*Q-G*Z),X=2*(G*$-K*Q);return this.x=Q+H*F+K*X-W*Y,this.y=$+H*Y+W*F-G*X,this.z=Z+H*X+G*Y-K*F,this}project(J){return this.applyMatrix4(J.matrixWorldInverse).applyMatrix4(J.projectionMatrix)}unproject(J){return this.applyMatrix4(J.projectionMatrixInverse).applyMatrix4(J.matrixWorld)}transformDirection(J){let Q=this.x,$=this.y,Z=this.z,G=J.elements;return this.x=G[0]*Q+G[4]*$+G[8]*Z,this.y=G[1]*Q+G[5]*$+G[9]*Z,this.z=G[2]*Q+G[6]*$+G[10]*Z,this.normalize()}divide(J){return this.x/=J.x,this.y/=J.y,this.z/=J.z,this}divideScalar(J){return this.multiplyScalar(1/J)}min(J){return this.x=Math.min(this.x,J.x),this.y=Math.min(this.y,J.y),this.z=Math.min(this.z,J.z),this}max(J){return this.x=Math.max(this.x,J.x),this.y=Math.max(this.y,J.y),this.z=Math.max(this.z,J.z),this}clamp(J,Q){return this.x=e0(this.x,J.x,Q.x),this.y=e0(this.y,J.y,Q.y),this.z=e0(this.z,J.z,Q.z),this}clampScalar(J,Q){return this.x=e0(this.x,J,Q),this.y=e0(this.y,J,Q),this.z=e0(this.z,J,Q),this}clampLength(J,Q){let $=this.length();return this.divideScalar($||1).multiplyScalar(e0($,J,Q))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(J){return this.x*J.x+this.y*J.y+this.z*J.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(J){return this.normalize().multiplyScalar(J)}lerp(J,Q){return this.x+=(J.x-this.x)*Q,this.y+=(J.y-this.y)*Q,this.z+=(J.z-this.z)*Q,this}lerpVectors(J,Q,$){return this.x=J.x+(Q.x-J.x)*$,this.y=J.y+(Q.y-J.y)*$,this.z=J.z+(Q.z-J.z)*$,this}cross(J){return this.crossVectors(this,J)}crossVectors(J,Q){let{x:$,y:Z,z:G}=J,K=Q.x,W=Q.y,H=Q.z;return this.x=Z*H-G*W,this.y=G*K-$*H,this.z=$*W-Z*K,this}projectOnVector(J){let Q=J.lengthSq();if(Q===0)return this.set(0,0,0);let $=J.dot(this)/Q;return this.copy(J).multiplyScalar($)}projectOnPlane(J){return IZ.copy(this).projectOnVector(J),this.sub(IZ)}reflect(J){return this.sub(IZ.copy(J).multiplyScalar(2*this.dot(J)))}angleTo(J){let Q=Math.sqrt(this.lengthSq()*J.lengthSq());if(Q===0)return Math.PI/2;let $=this.dot(J)/Q;return Math.acos(e0($,-1,1))}distanceTo(J){return Math.sqrt(this.distanceToSquared(J))}distanceToSquared(J){let Q=this.x-J.x,$=this.y-J.y,Z=this.z-J.z;return Q*Q+$*$+Z*Z}manhattanDistanceTo(J){return Math.abs(this.x-J.x)+Math.abs(this.y-J.y)+Math.abs(this.z-J.z)}setFromSpherical(J){return this.setFromSphericalCoords(J.radius,J.phi,J.theta)}setFromSphericalCoords(J,Q,$){let Z=Math.sin(Q)*J;return this.x=Z*Math.sin($),this.y=Math.cos(Q)*J,this.z=Z*Math.cos($),this}setFromCylindrical(J){return this.setFromCylindricalCoords(J.radius,J.theta,J.y)}setFromCylindricalCoords(J,Q,$){return this.x=J*Math.sin(Q),this.y=$,this.z=J*Math.cos(Q),this}setFromMatrixPosition(J){let Q=J.elements;return this.x=Q[12],this.y=Q[13],this.z=Q[14],this}setFromMatrixScale(J){let Q=this.setFromMatrixColumn(J,0).length(),$=this.setFromMatrixColumn(J,1).length(),Z=this.setFromMatrixColumn(J,2).length();return this.x=Q,this.y=$,this.z=Z,this}setFromMatrixColumn(J,Q){return this.fromArray(J.elements,Q*4)}setFromMatrix3Column(J,Q){return this.fromArray(J.elements,Q*3)}setFromEuler(J){return this.x=J._x,this.y=J._y,this.z=J._z,this}setFromColor(J){return this.x=J.r,this.y=J.g,this.z=J.b,this}equals(J){return J.x===this.x&&J.y===this.y&&J.z===this.z}fromArray(J,Q=0){return this.x=J[Q],this.y=J[Q+1],this.z=J[Q+2],this}toArray(J=[],Q=0){return J[Q]=this.x,J[Q+1]=this.y,J[Q+2]=this.z,J}fromBufferAttribute(J,Q){return this.x=J.getX(Q),this.y=J.getY(Q),this.z=J.getZ(Q),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let J=Math.random()*Math.PI*2,Q=Math.random()*2-1,$=Math.sqrt(1-Q*Q);return this.x=$*Math.cos(J),this.y=Q,this.z=$*Math.sin(J),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}var IZ=new n,BG=new KQ;class s0{static{s0.prototype.isMatrix3=!0}constructor(J,Q,$,Z,G,K,W,H,F){if(this.elements=[1,0,0,0,1,0,0,0,1],J!==void 0)this.set(J,Q,$,Z,G,K,W,H,F)}set(J,Q,$,Z,G,K,W,H,F){let Y=this.elements;return Y[0]=J,Y[1]=Z,Y[2]=W,Y[3]=Q,Y[4]=G,Y[5]=H,Y[6]=$,Y[7]=K,Y[8]=F,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(J){let Q=this.elements,$=J.elements;return Q[0]=$[0],Q[1]=$[1],Q[2]=$[2],Q[3]=$[3],Q[4]=$[4],Q[5]=$[5],Q[6]=$[6],Q[7]=$[7],Q[8]=$[8],this}extractBasis(J,Q,$){return J.setFromMatrix3Column(this,0),Q.setFromMatrix3Column(this,1),$.setFromMatrix3Column(this,2),this}setFromMatrix4(J){let Q=J.elements;return this.set(Q[0],Q[4],Q[8],Q[1],Q[5],Q[9],Q[2],Q[6],Q[10]),this}multiply(J){return this.multiplyMatrices(this,J)}premultiply(J){return this.multiplyMatrices(J,this)}multiplyMatrices(J,Q){let $=J.elements,Z=Q.elements,G=this.elements,K=$[0],W=$[3],H=$[6],F=$[1],Y=$[4],X=$[7],E=$[2],U=$[5],D=$[8],q=Z[0],M=Z[3],L=Z[6],O=Z[1],z=Z[4],T=Z[7],P=Z[2],w=Z[5],v=Z[8];return G[0]=K*q+W*O+H*P,G[3]=K*M+W*z+H*w,G[6]=K*L+W*T+H*v,G[1]=F*q+Y*O+X*P,G[4]=F*M+Y*z+X*w,G[7]=F*L+Y*T+X*v,G[2]=E*q+U*O+D*P,G[5]=E*M+U*z+D*w,G[8]=E*L+U*T+D*v,this}multiplyScalar(J){let Q=this.elements;return Q[0]*=J,Q[3]*=J,Q[6]*=J,Q[1]*=J,Q[4]*=J,Q[7]*=J,Q[2]*=J,Q[5]*=J,Q[8]*=J,this}determinant(){let J=this.elements,Q=J[0],$=J[1],Z=J[2],G=J[3],K=J[4],W=J[5],H=J[6],F=J[7],Y=J[8];return Q*K*Y-Q*W*F-$*G*Y+$*W*H+Z*G*F-Z*K*H}invert(){let J=this.elements,Q=J[0],$=J[1],Z=J[2],G=J[3],K=J[4],W=J[5],H=J[6],F=J[7],Y=J[8],X=Y*K-W*F,E=W*H-Y*G,U=F*G-K*H,D=Q*X+$*E+Z*U;if(D===0)return this.set(0,0,0,0,0,0,0,0,0);let q=1/D;return J[0]=X*q,J[1]=(Z*F-Y*$)*q,J[2]=(W*$-Z*K)*q,J[3]=E*q,J[4]=(Y*Q-Z*H)*q,J[5]=(Z*G-W*Q)*q,J[6]=U*q,J[7]=($*H-F*Q)*q,J[8]=(K*Q-$*G)*q,this}transpose(){let J,Q=this.elements;return J=Q[1],Q[1]=Q[3],Q[3]=J,J=Q[2],Q[2]=Q[6],Q[6]=J,J=Q[5],Q[5]=Q[7],Q[7]=J,this}getNormalMatrix(J){return this.setFromMatrix4(J).invert().transpose()}transposeIntoArray(J){let Q=this.elements;return J[0]=Q[0],J[1]=Q[3],J[2]=Q[6],J[3]=Q[1],J[4]=Q[4],J[5]=Q[7],J[6]=Q[2],J[7]=Q[5],J[8]=Q[8],this}setUvTransform(J,Q,$,Z,G,K,W){let H=Math.cos(G),F=Math.sin(G);return this.set($*H,$*F,-$*(H*K+F*W)+K+J,-Z*F,Z*H,-Z*(-F*K+H*W)+W+Q,0,0,1),this}scale(J,Q){return eQ("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(_Z.makeScale(J,Q)),this}rotate(J){return eQ("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(_Z.makeRotation(-J)),this}translate(J,Q){return eQ("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(_Z.makeTranslation(J,Q)),this}makeTranslation(J,Q){if(J.isVector2)this.set(1,0,J.x,0,1,J.y,0,0,1);else this.set(1,0,J,0,1,Q,0,0,1);return this}makeRotation(J){let Q=Math.cos(J),$=Math.sin(J);return this.set(Q,-$,0,$,Q,0,0,0,1),this}makeScale(J,Q){return this.set(J,0,0,0,Q,0,0,0,1),this}equals(J){let Q=this.elements,$=J.elements;for(let Z=0;Z<9;Z++)if(Q[Z]!==$[Z])return!1;return!0}fromArray(J,Q=0){for(let $=0;$<9;$++)this.elements[$]=J[$+Q];return this}toArray(J=[],Q=0){let $=this.elements;return J[Q]=$[0],J[Q+1]=$[1],J[Q+2]=$[2],J[Q+3]=$[3],J[Q+4]=$[4],J[Q+5]=$[5],J[Q+6]=$[6],J[Q+7]=$[7],J[Q+8]=$[8],J}clone(){return new this.constructor().fromArray(this.elements)}}var _Z=new s0,kG=new s0().set(0.4123908,0.3575843,0.1804808,0.212639,0.7151687,0.0721923,0.0193308,0.1191948,0.9505322),IG=new s0().set(3.2409699,-1.5373832,-0.4986108,-0.9692436,1.8759675,0.0415551,0.0556301,-0.203977,1.0569715);function yH(){let J={enabled:!0,workingColorSpace:"srgb-linear",spaces:{},convert:function(G,K,W){if(this.enabled===!1||K===W||!K||!W)return G;if(this.spaces[K].transfer==="srgb")G.r=TQ(G.r),G.g=TQ(G.g),G.b=TQ(G.b);if(this.spaces[K].primaries!==this.spaces[W].primaries)G.applyMatrix3(this.spaces[K].toXYZ),G.applyMatrix3(this.spaces[W].fromXYZ);if(this.spaces[W].transfer==="srgb")G.r=p$(G.r),G.g=p$(G.g),G.b=p$(G.b);return G},workingToColorSpace:function(G,K){return this.convert(G,this.workingColorSpace,K)},colorSpaceToWorking:function(G,K){return this.convert(G,K,this.workingColorSpace)},getPrimaries:function(G){return this.spaces[G].primaries},getTransfer:function(G){if(G==="")return"linear";return this.spaces[G].transfer},getToneMappingMode:function(G){return this.spaces[G].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(G,K=this.workingColorSpace){return G.fromArray(this.spaces[K].luminanceCoefficients)},define:function(G){Object.assign(this.spaces,G)},_getMatrix:function(G,K,W){return G.copy(this.spaces[K].toXYZ).multiply(this.spaces[W].fromXYZ)},_getDrawingBufferColorSpace:function(G){return this.spaces[G].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(G=this.workingColorSpace){return this.spaces[G].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(G,K){return eQ("ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),J.workingToColorSpace(G,K)},toWorkingColorSpace:function(G,K){return eQ("ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),J.colorSpaceToWorking(G,K)}},Q=[0.64,0.33,0.3,0.6,0.15,0.06],$=[0.2126,0.7152,0.0722],Z=[0.3127,0.329];return J.define({["srgb-linear"]:{primaries:Q,whitePoint:Z,transfer:"linear",toXYZ:kG,fromXYZ:IG,luminanceCoefficients:$,workingColorSpaceConfig:{unpackColorSpace:"srgb"},outputColorSpaceConfig:{drawingBufferColorSpace:"srgb"}},["srgb"]:{primaries:Q,whitePoint:Z,transfer:"srgb",toXYZ:kG,fromXYZ:IG,luminanceCoefficients:$,outputColorSpaceConfig:{drawingBufferColorSpace:"srgb"}}}),J}var $J=yH();function TQ(J){return J<0.04045?J*0.0773993808:Math.pow(J*0.9478672986+0.0521327014,2.4)}function p$(J){return J<0.0031308?J*12.92:1.055*Math.pow(J,0.41666)-0.055}var C$;class o6{static getDataURL(J,Q="image/png"){if(/^data:/i.test(J.src))return J.src;if(typeof HTMLCanvasElement>"u")return J.src;let $;if(J instanceof HTMLCanvasElement)$=J;else{if(C$===void 0)C$=R9("canvas");C$.width=J.width,C$.height=J.height;let Z=C$.getContext("2d");if(J instanceof ImageData)Z.putImageData(J,0,0);else Z.drawImage(J,0,0,J.width,J.height);$=C$}return $.toDataURL(Q)}static sRGBToLinear(J){if(typeof HTMLImageElement<"u"&&J instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&J instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&J instanceof ImageBitmap){let Q=R9("canvas");Q.width=J.width,Q.height=J.height;let $=Q.getContext("2d");$.drawImage(J,0,0,J.width,J.height);let Z=$.getImageData(0,0,J.width,J.height),G=Z.data;for(let K=0;K<G.length;K++)G[K]=TQ(G[K]/255)*255;return $.putImageData(Z,0,0),Q}else if(J.data){let Q=J.data.slice(0);for(let $=0;$<Q.length;$++)if(Q instanceof Uint8Array||Q instanceof Uint8ClampedArray)Q[$]=Math.floor(TQ(Q[$]/255)*255);else Q[$]=TQ(Q[$]);return{data:Q,width:J.width,height:J.height}}else return c0("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),J}}var hH=0;class T9{constructor(J=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:hH++}),this.uuid=i$(),this.data=J,this.dataReady=!0,this.version=0}getSize(J){let Q=this.data;if(typeof HTMLVideoElement<"u"&&Q instanceof HTMLVideoElement)J.set(Q.videoWidth,Q.videoHeight,0);else if(typeof VideoFrame<"u"&&Q instanceof VideoFrame)J.set(Q.displayWidth,Q.displayHeight,0);else if(Q!==null)J.set(Q.width,Q.height,Q.depth||0);else J.set(0,0,0);return J}set needsUpdate(J){if(J===!0)this.version++}toJSON(J){let Q=J===void 0||typeof J==="string";if(!Q&&J.images[this.uuid]!==void 0)return J.images[this.uuid];let $={uuid:this.uuid,url:""},Z=this.data;if(Z!==null){let G;if(Array.isArray(Z)){G=[];for(let K=0,W=Z.length;K<W;K++)if(Z[K].isDataTexture)G.push(CZ(Z[K].image));else G.push(CZ(Z[K]))}else G=CZ(Z);$.url=G}if(!Q)J.images[this.uuid]=$;return $}}function CZ(J){if(typeof HTMLImageElement<"u"&&J instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&J instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&J instanceof ImageBitmap)return o6.getDataURL(J);else if(J.data)return{data:Array.from(J.data),width:J.width,height:J.height,type:J.data.constructor.name};else return c0("Texture: Unable to serialize Texture."),{}}var bH=0,AZ=new n;class yJ extends SQ{constructor(J=yJ.DEFAULT_IMAGE,Q=yJ.DEFAULT_MAPPING,$=1001,Z=1001,G=1006,K=1008,W=1023,H=1009,F=yJ.DEFAULT_ANISOTROPY,Y=""){super();this.isTexture=!0,Object.defineProperty(this,"id",{value:bH++}),this.uuid=i$(),this.name="",this.source=new T9(J),this.mipmaps=[],this.mapping=Q,this.channel=0,this.wrapS=$,this.wrapT=Z,this.magFilter=G,this.minFilter=K,this.anisotropy=F,this.format=W,this.internalFormat=null,this.type=H,this.offset=new P0(0,0),this.repeat=new P0(1,1),this.center=new P0(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new s0,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=Y,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=J&&J.depth&&J.depth>1?!0:!1,this.pmremVersion=0,this.normalized=!1}get width(){return this.source.getSize(AZ).x}get height(){return this.source.getSize(AZ).y}get depth(){return this.source.getSize(AZ).z}get image(){return this.source.data}set image(J){this.source.data=J}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(J,Q){this.updateRanges.push({start:J,count:Q})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(J){return this.name=J.name,this.source=J.source,this.mipmaps=J.mipmaps.slice(0),this.mapping=J.mapping,this.channel=J.channel,this.wrapS=J.wrapS,this.wrapT=J.wrapT,this.magFilter=J.magFilter,this.minFilter=J.minFilter,this.anisotropy=J.anisotropy,this.format=J.format,this.internalFormat=J.internalFormat,this.type=J.type,this.normalized=J.normalized,this.offset.copy(J.offset),this.repeat.copy(J.repeat),this.center.copy(J.center),this.rotation=J.rotation,this.matrixAutoUpdate=J.matrixAutoUpdate,this.matrix.copy(J.matrix),this.generateMipmaps=J.generateMipmaps,this.premultiplyAlpha=J.premultiplyAlpha,this.flipY=J.flipY,this.unpackAlignment=J.unpackAlignment,this.colorSpace=J.colorSpace,this.renderTarget=J.renderTarget,this.isRenderTargetTexture=J.isRenderTargetTexture,this.isArrayTexture=J.isArrayTexture,this.userData=JSON.parse(JSON.stringify(J.userData)),this.needsUpdate=!0,this}setValues(J){for(let Q in J){let $=J[Q];if($===void 0){c0(`Texture.setValues(): parameter '${Q}' has value of undefined.`);continue}let Z=this[Q];if(Z===void 0){c0(`Texture.setValues(): property '${Q}' does not exist.`);continue}if(Z&&$&&(Z.isVector2&&$.isVector2))Z.copy($);else if(Z&&$&&(Z.isVector3&&$.isVector3))Z.copy($);else if(Z&&$&&(Z.isMatrix3&&$.isMatrix3))Z.copy($);else this[Q]=$}}toJSON(J){let Q=J===void 0||typeof J==="string";if(!Q&&J.textures[this.uuid]!==void 0)return J.textures[this.uuid];let $={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(J).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};if(Object.keys(this.userData).length>0)$.userData=this.userData;if(!Q)J.textures[this.uuid]=$;return $}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(J){if(this.mapping!==300)return J;if(J.applyMatrix3(this.matrix),J.x<0||J.x>1)switch(this.wrapS){case 1000:J.x=J.x-Math.floor(J.x);break;case 1001:J.x=J.x<0?0:1;break;case 1002:if(Math.abs(Math.floor(J.x)%2)===1)J.x=Math.ceil(J.x)-J.x;else J.x=J.x-Math.floor(J.x);break}if(J.y<0||J.y>1)switch(this.wrapT){case 1000:J.y=J.y-Math.floor(J.y);break;case 1001:J.y=J.y<0?0:1;break;case 1002:if(Math.abs(Math.floor(J.y)%2)===1)J.y=Math.ceil(J.y)-J.y;else J.y=J.y-Math.floor(J.y);break}if(this.flipY)J.y=1-J.y;return J}set needsUpdate(J){if(J===!0)this.version++,this.source.needsUpdate=!0}set needsPMREMUpdate(J){if(J===!0)this.pmremVersion++}}yJ.DEFAULT_IMAGE=null;yJ.DEFAULT_MAPPING=300;yJ.DEFAULT_ANISOTROPY=1;class RJ{static{RJ.prototype.isVector4=!0}constructor(J=0,Q=0,$=0,Z=1){this.x=J,this.y=Q,this.z=$,this.w=Z}get width(){return this.z}set width(J){this.z=J}get height(){return this.w}set height(J){this.w=J}set(J,Q,$,Z){return this.x=J,this.y=Q,this.z=$,this.w=Z,this}setScalar(J){return this.x=J,this.y=J,this.z=J,this.w=J,this}setX(J){return this.x=J,this}setY(J){return this.y=J,this}setZ(J){return this.z=J,this}setW(J){return this.w=J,this}setComponent(J,Q){switch(J){case 0:this.x=Q;break;case 1:this.y=Q;break;case 2:this.z=Q;break;case 3:this.w=Q;break;default:throw Error("THREE.Vector4: index is out of range: "+J)}return this}getComponent(J){switch(J){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error("THREE.Vector4: index is out of range: "+J)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(J){return this.x=J.x,this.y=J.y,this.z=J.z,this.w=J.w!==void 0?J.w:1,this}add(J){return this.x+=J.x,this.y+=J.y,this.z+=J.z,this.w+=J.w,this}addScalar(J){return this.x+=J,this.y+=J,this.z+=J,this.w+=J,this}addVectors(J,Q){return this.x=J.x+Q.x,this.y=J.y+Q.y,this.z=J.z+Q.z,this.w=J.w+Q.w,this}addScaledVector(J,Q){return this.x+=J.x*Q,this.y+=J.y*Q,this.z+=J.z*Q,this.w+=J.w*Q,this}sub(J){return this.x-=J.x,this.y-=J.y,this.z-=J.z,this.w-=J.w,this}subScalar(J){return this.x-=J,this.y-=J,this.z-=J,this.w-=J,this}subVectors(J,Q){return this.x=J.x-Q.x,this.y=J.y-Q.y,this.z=J.z-Q.z,this.w=J.w-Q.w,this}multiply(J){return this.x*=J.x,this.y*=J.y,this.z*=J.z,this.w*=J.w,this}multiplyScalar(J){return this.x*=J,this.y*=J,this.z*=J,this.w*=J,this}applyMatrix4(J){let Q=this.x,$=this.y,Z=this.z,G=this.w,K=J.elements;return this.x=K[0]*Q+K[4]*$+K[8]*Z+K[12]*G,this.y=K[1]*Q+K[5]*$+K[9]*Z+K[13]*G,this.z=K[2]*Q+K[6]*$+K[10]*Z+K[14]*G,this.w=K[3]*Q+K[7]*$+K[11]*Z+K[15]*G,this}divide(J){return this.x/=J.x,this.y/=J.y,this.z/=J.z,this.w/=J.w,this}divideScalar(J){return this.multiplyScalar(1/J)}setAxisAngleFromQuaternion(J){this.w=2*Math.acos(J.w);let Q=Math.sqrt(1-J.w*J.w);if(Q<0.0001)this.x=1,this.y=0,this.z=0;else this.x=J.x/Q,this.y=J.y/Q,this.z=J.z/Q;return this}setAxisAngleFromRotationMatrix(J){let Q,$,Z,G,K=0.01,W=0.1,H=J.elements,F=H[0],Y=H[4],X=H[8],E=H[1],U=H[5],D=H[9],q=H[2],M=H[6],L=H[10];if(Math.abs(Y-E)<0.01&&Math.abs(X-q)<0.01&&Math.abs(D-M)<0.01){if(Math.abs(Y+E)<0.1&&Math.abs(X+q)<0.1&&Math.abs(D+M)<0.1&&Math.abs(F+U+L-3)<0.1)return this.set(1,0,0,0),this;Q=Math.PI;let z=(F+1)/2,T=(U+1)/2,P=(L+1)/2,w=(Y+E)/4,v=(X+q)/4,h=(D+M)/4;if(z>T&&z>P)if(z<0.01)$=0,Z=0.707106781,G=0.707106781;else $=Math.sqrt(z),Z=w/$,G=v/$;else if(T>P)if(T<0.01)$=0.707106781,Z=0,G=0.707106781;else Z=Math.sqrt(T),$=w/Z,G=h/Z;else if(P<0.01)$=0.707106781,Z=0.707106781,G=0;else G=Math.sqrt(P),$=v/G,Z=h/G;return this.set($,Z,G,Q),this}let O=Math.sqrt((M-D)*(M-D)+(X-q)*(X-q)+(E-Y)*(E-Y));if(Math.abs(O)<0.001)O=1;return this.x=(M-D)/O,this.y=(X-q)/O,this.z=(E-Y)/O,this.w=Math.acos((F+U+L-1)/2),this}setFromMatrixPosition(J){let Q=J.elements;return this.x=Q[12],this.y=Q[13],this.z=Q[14],this.w=Q[15],this}min(J){return this.x=Math.min(this.x,J.x),this.y=Math.min(this.y,J.y),this.z=Math.min(this.z,J.z),this.w=Math.min(this.w,J.w),this}max(J){return this.x=Math.max(this.x,J.x),this.y=Math.max(this.y,J.y),this.z=Math.max(this.z,J.z),this.w=Math.max(this.w,J.w),this}clamp(J,Q){return this.x=e0(this.x,J.x,Q.x),this.y=e0(this.y,J.y,Q.y),this.z=e0(this.z,J.z,Q.z),this.w=e0(this.w,J.w,Q.w),this}clampScalar(J,Q){return this.x=e0(this.x,J,Q),this.y=e0(this.y,J,Q),this.z=e0(this.z,J,Q),this.w=e0(this.w,J,Q),this}clampLength(J,Q){let $=this.length();return this.divideScalar($||1).multiplyScalar(e0($,J,Q))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(J){return this.x*J.x+this.y*J.y+this.z*J.z+this.w*J.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(J){return this.normalize().multiplyScalar(J)}lerp(J,Q){return this.x+=(J.x-this.x)*Q,this.y+=(J.y-this.y)*Q,this.z+=(J.z-this.z)*Q,this.w+=(J.w-this.w)*Q,this}lerpVectors(J,Q,$){return this.x=J.x+(Q.x-J.x)*$,this.y=J.y+(Q.y-J.y)*$,this.z=J.z+(Q.z-J.z)*$,this.w=J.w+(Q.w-J.w)*$,this}equals(J){return J.x===this.x&&J.y===this.y&&J.z===this.z&&J.w===this.w}fromArray(J,Q=0){return this.x=J[Q],this.y=J[Q+1],this.z=J[Q+2],this.w=J[Q+3],this}toArray(J=[],Q=0){return J[Q]=this.x,J[Q+1]=this.y,J[Q+2]=this.z,J[Q+3]=this.w,J}fromBufferAttribute(J,Q){return this.x=J.getX(Q),this.y=J.getY(Q),this.z=J.getZ(Q),this.w=J.getW(Q),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class a6 extends SQ{constructor(J=1,Q=1,$={}){super();$=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:1006,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},$),this.isRenderTarget=!0,this.width=J,this.height=Q,this.depth=$.depth,this.scissor=new RJ(0,0,J,Q),this.scissorTest=!1,this.viewport=new RJ(0,0,J,Q),this.textures=[];let Z={width:J,height:Q,depth:$.depth},G=new yJ(Z),K=$.count;for(let W=0;W<K;W++)this.textures[W]=G.clone(),this.textures[W].isRenderTargetTexture=!0,this.textures[W].renderTarget=this;this._setTextureOptions($),this.depthBuffer=$.depthBuffer,this.stencilBuffer=$.stencilBuffer,this.resolveColorBuffer=$.resolveColorBuffer,this.resolveDepthBuffer=$.resolveDepthBuffer,this.resolveStencilBuffer=$.resolveStencilBuffer,this.storeMultisampledColorBuffer=$.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=$.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=$.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=$.depthTexture,this.samples=$.samples,this.multiview=$.multiview,this.useArrayDepthTexture=$.useArrayDepthTexture}_setTextureOptions(J={}){let Q={minFilter:1006,generateMipmaps:!1,flipY:!1,internalFormat:null};if(J.mapping!==void 0)Q.mapping=J.mapping;if(J.wrapS!==void 0)Q.wrapS=J.wrapS;if(J.wrapT!==void 0)Q.wrapT=J.wrapT;if(J.wrapR!==void 0)Q.wrapR=J.wrapR;if(J.magFilter!==void 0)Q.magFilter=J.magFilter;if(J.minFilter!==void 0)Q.minFilter=J.minFilter;if(J.format!==void 0)Q.format=J.format;if(J.type!==void 0)Q.type=J.type;if(J.anisotropy!==void 0)Q.anisotropy=J.anisotropy;if(J.colorSpace!==void 0)Q.colorSpace=J.colorSpace;if(J.flipY!==void 0)Q.flipY=J.flipY;if(J.generateMipmaps!==void 0)Q.generateMipmaps=J.generateMipmaps;if(J.internalFormat!==void 0)Q.internalFormat=J.internalFormat;for(let $=0;$<this.textures.length;$++)this.textures[$].setValues(Q)}get texture(){return this.textures[0]}set texture(J){this.textures[0]=J}set depthTexture(J){if(this._depthTexture!==null&&this._depthTexture.renderTarget===this)this._depthTexture.renderTarget=null;if(J!==null&&J.renderTarget===null)J.renderTarget=this;this._depthTexture=J}get depthTexture(){return this._depthTexture}setSize(J,Q,$=1){if(this.width!==J||this.height!==Q||this.depth!==$){this.width=J,this.height=Q,this.depth=$;for(let Z=0,G=this.textures.length;Z<G;Z++)if(this.textures[Z].image.width=J,this.textures[Z].image.height=Q,this.textures[Z].image.depth=$,this.textures[Z].isData3DTexture!==!0)this.textures[Z].isArrayTexture=this.textures[Z].image.depth>1;this.dispose()}this.viewport.set(0,0,J,Q),this.scissor.set(0,0,J,Q)}clone(){return new this.constructor().copy(this)}copy(J){this.width=J.width,this.height=J.height,this.depth=J.depth,this.scissor.copy(J.scissor),this.scissorTest=J.scissorTest,this.viewport.copy(J.viewport),this.textures.length=0;for(let Q=0,$=J.textures.length;Q<$;Q++){this.textures[Q]=J.textures[Q].clone(),this.textures[Q].isRenderTargetTexture=!0,this.textures[Q].renderTarget=this;let Z=Object.assign({},J.textures[Q].image);this.textures[Q].source=new T9(Z)}if(this.depthBuffer=J.depthBuffer,this.stencilBuffer=J.stencilBuffer,this.resolveColorBuffer=J.resolveColorBuffer,this.resolveDepthBuffer=J.resolveDepthBuffer,this.resolveStencilBuffer=J.resolveStencilBuffer,this.storeMultisampledColorBuffer=J.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=J.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=J.storeMultisampledStencilBuffer,J.depthTexture!==null)if(J.depthTexture.renderTarget===J){let Q=J.depthTexture.clone();Q.renderTarget=null,this.depthTexture=Q}else this.depthTexture=J.depthTexture;return this.samples=J.samples,this.multiview=J.multiview,this.useArrayDepthTexture=J.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class cJ extends a6{constructor(J=1,Q=1,$={}){super(J,Q,$);this.isWebGLRenderTarget=!0}}class y8 extends yJ{constructor(J=null,Q=1,$=1,Z=1){super(null);this.isDataArrayTexture=!0,this.image={data:J,width:Q,height:$,depth:Z},this.magFilter=1003,this.minFilter=1003,this.wrapR=1001,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(J){return super.copy(J),this.wrapR=J.wrapR,this}addLayerUpdate(J){this.layerUpdates.add(J)}clearLayerUpdates(){this.layerUpdates.clear()}}class r6 extends yJ{constructor(J=null,Q=1,$=1,Z=1){super(null);this.isData3DTexture=!0,this.image={data:J,width:Q,height:$,depth:Z},this.magFilter=1003,this.minFilter=1003,this.wrapR=1001,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(J){return super.copy(J),this.wrapR=J.wrapR,this}}class EJ{static{EJ.prototype.isMatrix4=!0}constructor(J,Q,$,Z,G,K,W,H,F,Y,X,E,U,D,q,M){if(this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],J!==void 0)this.set(J,Q,$,Z,G,K,W,H,F,Y,X,E,U,D,q,M)}set(J,Q,$,Z,G,K,W,H,F,Y,X,E,U,D,q,M){let L=this.elements;return L[0]=J,L[4]=Q,L[8]=$,L[12]=Z,L[1]=G,L[5]=K,L[9]=W,L[13]=H,L[2]=F,L[6]=Y,L[10]=X,L[14]=E,L[3]=U,L[7]=D,L[11]=q,L[15]=M,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new EJ().fromArray(this.elements)}copy(J){let Q=this.elements,$=J.elements;return Q[0]=$[0],Q[1]=$[1],Q[2]=$[2],Q[3]=$[3],Q[4]=$[4],Q[5]=$[5],Q[6]=$[6],Q[7]=$[7],Q[8]=$[8],Q[9]=$[9],Q[10]=$[10],Q[11]=$[11],Q[12]=$[12],Q[13]=$[13],Q[14]=$[14],Q[15]=$[15],this}copyPosition(J){let Q=this.elements,$=J.elements;return Q[12]=$[12],Q[13]=$[13],Q[14]=$[14],this}setFromMatrix3(J){let Q=J.elements;return this.set(Q[0],Q[3],Q[6],0,Q[1],Q[4],Q[7],0,Q[2],Q[5],Q[8],0,0,0,0,1),this}extractBasis(J,Q,$){if(this.determinantAffine()===0)return J.set(1,0,0),Q.set(0,1,0),$.set(0,0,1),this;return J.setFromMatrixColumn(this,0),Q.setFromMatrixColumn(this,1),$.setFromMatrixColumn(this,2),this}makeBasis(J,Q,$){return this.set(J.x,Q.x,$.x,0,J.y,Q.y,$.y,0,J.z,Q.z,$.z,0,0,0,0,1),this}extractRotation(J){if(J.determinantAffine()===0)return this.identity();let Q=this.elements,$=J.elements,Z=1/A$.setFromMatrixColumn(J,0).length(),G=1/A$.setFromMatrixColumn(J,1).length(),K=1/A$.setFromMatrixColumn(J,2).length();return Q[0]=$[0]*Z,Q[1]=$[1]*Z,Q[2]=$[2]*Z,Q[3]=0,Q[4]=$[4]*G,Q[5]=$[5]*G,Q[6]=$[6]*G,Q[7]=0,Q[8]=$[8]*K,Q[9]=$[9]*K,Q[10]=$[10]*K,Q[11]=0,Q[12]=0,Q[13]=0,Q[14]=0,Q[15]=1,this}makeRotationFromEuler(J){let Q=this.elements,$=J.x,Z=J.y,G=J.z,K=Math.cos($),W=Math.sin($),H=Math.cos(Z),F=Math.sin(Z),Y=Math.cos(G),X=Math.sin(G);if(J.order==="XYZ"){let E=K*Y,U=K*X,D=W*Y,q=W*X;Q[0]=H*Y,Q[4]=-H*X,Q[8]=F,Q[1]=U+D*F,Q[5]=E-q*F,Q[9]=-W*H,Q[2]=q-E*F,Q[6]=D+U*F,Q[10]=K*H}else if(J.order==="YXZ"){let E=H*Y,U=H*X,D=F*Y,q=F*X;Q[0]=E+q*W,Q[4]=D*W-U,Q[8]=K*F,Q[1]=K*X,Q[5]=K*Y,Q[9]=-W,Q[2]=U*W-D,Q[6]=q+E*W,Q[10]=K*H}else if(J.order==="ZXY"){let E=H*Y,U=H*X,D=F*Y,q=F*X;Q[0]=E-q*W,Q[4]=-K*X,Q[8]=D+U*W,Q[1]=U+D*W,Q[5]=K*Y,Q[9]=q-E*W,Q[2]=-K*F,Q[6]=W,Q[10]=K*H}else if(J.order==="ZYX"){let E=K*Y,U=K*X,D=W*Y,q=W*X;Q[0]=H*Y,Q[4]=D*F-U,Q[8]=E*F+q,Q[1]=H*X,Q[5]=q*F+E,Q[9]=U*F-D,Q[2]=-F,Q[6]=W*H,Q[10]=K*H}else if(J.order==="YZX"){let E=K*H,U=K*F,D=W*H,q=W*F;Q[0]=H*Y,Q[4]=q-E*X,Q[8]=D*X+U,Q[1]=X,Q[5]=K*Y,Q[9]=-W*Y,Q[2]=-F*Y,Q[6]=U*X+D,Q[10]=E-q*X}else if(J.order==="XZY"){let E=K*H,U=K*F,D=W*H,q=W*F;Q[0]=H*Y,Q[4]=-X,Q[8]=F*Y,Q[1]=E*X+q,Q[5]=K*Y,Q[9]=U*X-D,Q[2]=D*X-U,Q[6]=W*Y,Q[10]=q*X+E}return Q[3]=0,Q[7]=0,Q[11]=0,Q[12]=0,Q[13]=0,Q[14]=0,Q[15]=1,this}makeRotationFromQuaternion(J){return this.compose(xH,J,gH)}lookAt(J,Q,$){let Z=this.elements;if(uJ.subVectors(J,Q),uJ.lengthSq()===0)uJ.z=1;if(uJ.normalize(),xQ.crossVectors($,uJ),xQ.lengthSq()===0){if(Math.abs($.z)===1)uJ.x+=0.0001;else uJ.z+=0.0001;uJ.normalize(),xQ.crossVectors($,uJ)}return xQ.normalize(),r9.crossVectors(uJ,xQ),Z[0]=xQ.x,Z[4]=r9.x,Z[8]=uJ.x,Z[1]=xQ.y,Z[5]=r9.y,Z[9]=uJ.y,Z[2]=xQ.z,Z[6]=r9.z,Z[10]=uJ.z,this}multiply(J){return this.multiplyMatrices(this,J)}premultiply(J){return this.multiplyMatrices(J,this)}multiplyMatrices(J,Q){let $=J.elements,Z=Q.elements,G=this.elements,K=$[0],W=$[4],H=$[8],F=$[12],Y=$[1],X=$[5],E=$[9],U=$[13],D=$[2],q=$[6],M=$[10],L=$[14],O=$[3],z=$[7],T=$[11],P=$[15],w=Z[0],v=Z[4],h=Z[8],N=Z[12],R=Z[1],g=Z[5],f=Z[9],b=Z[13],x=Z[2],j=Z[6],m=Z[10],a=Z[14],c=Z[3],p=Z[7],V=Z[11],k=Z[15];return G[0]=K*w+W*R+H*x+F*c,G[4]=K*v+W*g+H*j+F*p,G[8]=K*h+W*f+H*m+F*V,G[12]=K*N+W*b+H*a+F*k,G[1]=Y*w+X*R+E*x+U*c,G[5]=Y*v+X*g+E*j+U*p,G[9]=Y*h+X*f+E*m+U*V,G[13]=Y*N+X*b+E*a+U*k,G[2]=D*w+q*R+M*x+L*c,G[6]=D*v+q*g+M*j+L*p,G[10]=D*h+q*f+M*m+L*V,G[14]=D*N+q*b+M*a+L*k,G[3]=O*w+z*R+T*x+P*c,G[7]=O*v+z*g+T*j+P*p,G[11]=O*h+z*f+T*m+P*V,G[15]=O*N+z*b+T*a+P*k,this}multiplyScalar(J){let Q=this.elements;return Q[0]*=J,Q[4]*=J,Q[8]*=J,Q[12]*=J,Q[1]*=J,Q[5]*=J,Q[9]*=J,Q[13]*=J,Q[2]*=J,Q[6]*=J,Q[10]*=J,Q[14]*=J,Q[3]*=J,Q[7]*=J,Q[11]*=J,Q[15]*=J,this}determinant(){let J=this.elements,Q=J[0],$=J[4],Z=J[8],G=J[12],K=J[1],W=J[5],H=J[9],F=J[13],Y=J[2],X=J[6],E=J[10],U=J[14],D=J[3],q=J[7],M=J[11],L=J[15],O=H*U-F*E,z=W*U-F*X,T=W*E-H*X,P=K*U-F*Y,w=K*E-H*Y,v=K*X-W*Y;return Q*(q*O-M*z+L*T)-$*(D*O-M*P+L*w)+Z*(D*z-q*P+L*v)-G*(D*T-q*w+M*v)}determinantAffine(){let J=this.elements,Q=J[0],$=J[4],Z=J[8],G=J[1],K=J[5],W=J[9],H=J[2],F=J[6],Y=J[10];return Q*(K*Y-W*F)-$*(G*Y-W*H)+Z*(G*F-K*H)}transpose(){let J=this.elements,Q;return Q=J[1],J[1]=J[4],J[4]=Q,Q=J[2],J[2]=J[8],J[8]=Q,Q=J[6],J[6]=J[9],J[9]=Q,Q=J[3],J[3]=J[12],J[12]=Q,Q=J[7],J[7]=J[13],J[13]=Q,Q=J[11],J[11]=J[14],J[14]=Q,this}setPosition(J,Q,$){let Z=this.elements;if(J.isVector3)Z[12]=J.x,Z[13]=J.y,Z[14]=J.z;else Z[12]=J,Z[13]=Q,Z[14]=$;return this}invert(){let J=this.elements,Q=J[0],$=J[1],Z=J[2],G=J[3],K=J[4],W=J[5],H=J[6],F=J[7],Y=J[8],X=J[9],E=J[10],U=J[11],D=J[12],q=J[13],M=J[14],L=J[15],O=Q*W-$*K,z=Q*H-Z*K,T=Q*F-G*K,P=$*H-Z*W,w=$*F-G*W,v=Z*F-G*H,h=Y*q-X*D,N=Y*M-E*D,R=Y*L-U*D,g=X*M-E*q,f=X*L-U*q,b=E*L-U*M,x=O*b-z*f+T*g+P*R-w*N+v*h;if(x===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let j=1/x;return J[0]=(W*b-H*f+F*g)*j,J[1]=(Z*f-$*b-G*g)*j,J[2]=(q*v-M*w+L*P)*j,J[3]=(E*w-X*v-U*P)*j,J[4]=(H*R-K*b-F*N)*j,J[5]=(Q*b-Z*R+G*N)*j,J[6]=(M*T-D*v-L*z)*j,J[7]=(Y*v-E*T+U*z)*j,J[8]=(K*f-W*R+F*h)*j,J[9]=($*R-Q*f-G*h)*j,J[10]=(D*w-q*T+L*O)*j,J[11]=(X*T-Y*w-U*O)*j,J[12]=(W*N-K*g-H*h)*j,J[13]=(Q*g-$*N+Z*h)*j,J[14]=(q*z-D*P-M*O)*j,J[15]=(Y*P-X*z+E*O)*j,this}scale(J){let Q=this.elements,$=J.x,Z=J.y,G=J.z;return Q[0]*=$,Q[4]*=Z,Q[8]*=G,Q[1]*=$,Q[5]*=Z,Q[9]*=G,Q[2]*=$,Q[6]*=Z,Q[10]*=G,Q[3]*=$,Q[7]*=Z,Q[11]*=G,this}getMaxScaleOnAxis(){let J=this.elements,Q=J[0]*J[0]+J[1]*J[1]+J[2]*J[2],$=J[4]*J[4]+J[5]*J[5]+J[6]*J[6],Z=J[8]*J[8]+J[9]*J[9]+J[10]*J[10];return Math.sqrt(Math.max(Q,$,Z))}makeTranslation(J,Q,$){if(J.isVector3)this.set(1,0,0,J.x,0,1,0,J.y,0,0,1,J.z,0,0,0,1);else this.set(1,0,0,J,0,1,0,Q,0,0,1,$,0,0,0,1);return this}makeRotationX(J){let Q=Math.cos(J),$=Math.sin(J);return this.set(1,0,0,0,0,Q,-$,0,0,$,Q,0,0,0,0,1),this}makeRotationY(J){let Q=Math.cos(J),$=Math.sin(J);return this.set(Q,0,$,0,0,1,0,0,-$,0,Q,0,0,0,0,1),this}makeRotationZ(J){let Q=Math.cos(J),$=Math.sin(J);return this.set(Q,-$,0,0,$,Q,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(J,Q){let $=Math.cos(Q),Z=Math.sin(Q),G=1-$,K=J.x,W=J.y,H=J.z,F=G*K,Y=G*W;return this.set(F*K+$,F*W-Z*H,F*H+Z*W,0,F*W+Z*H,Y*W+$,Y*H-Z*K,0,F*H-Z*W,Y*H+Z*K,G*H*H+$,0,0,0,0,1),this}makeScale(J,Q,$){return this.set(J,0,0,0,0,Q,0,0,0,0,$,0,0,0,0,1),this}makeShear(J,Q,$,Z,G,K){return this.set(1,$,G,0,J,1,K,0,Q,Z,1,0,0,0,0,1),this}compose(J,Q,$){let Z=this.elements,G=Q._x,K=Q._y,W=Q._z,H=Q._w,F=G+G,Y=K+K,X=W+W,E=G*F,U=G*Y,D=G*X,q=K*Y,M=K*X,L=W*X,O=H*F,z=H*Y,T=H*X,P=$.x,w=$.y,v=$.z;return Z[0]=(1-(q+L))*P,Z[1]=(U+T)*P,Z[2]=(D-z)*P,Z[3]=0,Z[4]=(U-T)*w,Z[5]=(1-(E+L))*w,Z[6]=(M+O)*w,Z[7]=0,Z[8]=(D+z)*v,Z[9]=(M-O)*v,Z[10]=(1-(E+q))*v,Z[11]=0,Z[12]=J.x,Z[13]=J.y,Z[14]=J.z,Z[15]=1,this}decompose(J,Q,$){let Z=this.elements;J.x=Z[12],J.y=Z[13],J.z=Z[14];let G=this.determinantAffine();if(G===0)return $.set(1,1,1),Q.identity(),this;let K=A$.set(Z[0],Z[1],Z[2]).length(),W=A$.set(Z[4],Z[5],Z[6]).length(),H=A$.set(Z[8],Z[9],Z[10]).length();if(G<0)K=-K;JQ.copy(this);let F=1/K,Y=1/W,X=1/H;return JQ.elements[0]*=F,JQ.elements[1]*=F,JQ.elements[2]*=F,JQ.elements[4]*=Y,JQ.elements[5]*=Y,JQ.elements[6]*=Y,JQ.elements[8]*=X,JQ.elements[9]*=X,JQ.elements[10]*=X,Q.setFromRotationMatrix(JQ),$.x=K,$.y=W,$.z=H,this}makePerspective(J,Q,$,Z,G,K,W=2000,H=!1){let F=this.elements,Y=2*G/(Q-J),X=2*G/($-Z),E=(Q+J)/(Q-J),U=($+Z)/($-Z),D,q;if(H)D=G/(K-G),q=K*G/(K-G);else if(W===2000)D=-(K+G)/(K-G),q=-2*K*G/(K-G);else if(W===2001)D=-K/(K-G),q=-K*G/(K-G);else throw Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+W);return F[0]=Y,F[4]=0,F[8]=E,F[12]=0,F[1]=0,F[5]=X,F[9]=U,F[13]=0,F[2]=0,F[6]=0,F[10]=D,F[14]=q,F[3]=0,F[7]=0,F[11]=-1,F[15]=0,this}makeOrthographic(J,Q,$,Z,G,K,W=2000,H=!1){let F=this.elements,Y=2/(Q-J),X=2/($-Z),E=-(Q+J)/(Q-J),U=-($+Z)/($-Z),D,q;if(H)D=1/(K-G),q=K/(K-G);else if(W===2000)D=-2/(K-G),q=-(K+G)/(K-G);else if(W===2001)D=-1/(K-G),q=-G/(K-G);else throw Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+W);return F[0]=Y,F[4]=0,F[8]=0,F[12]=E,F[1]=0,F[5]=X,F[9]=0,F[13]=U,F[2]=0,F[6]=0,F[10]=D,F[14]=q,F[3]=0,F[7]=0,F[11]=0,F[15]=1,this}equals(J){let Q=this.elements,$=J.elements;for(let Z=0;Z<16;Z++)if(Q[Z]!==$[Z])return!1;return!0}fromArray(J,Q=0){for(let $=0;$<16;$++)this.elements[$]=J[$+Q];return this}toArray(J=[],Q=0){let $=this.elements;return J[Q]=$[0],J[Q+1]=$[1],J[Q+2]=$[2],J[Q+3]=$[3],J[Q+4]=$[4],J[Q+5]=$[5],J[Q+6]=$[6],J[Q+7]=$[7],J[Q+8]=$[8],J[Q+9]=$[9],J[Q+10]=$[10],J[Q+11]=$[11],J[Q+12]=$[12],J[Q+13]=$[13],J[Q+14]=$[14],J[Q+15]=$[15],J}}var A$=new n,JQ=new EJ,xH=new n(0,0,0),gH=new n(1,1,1),xQ=new n,r9=new n,uJ=new n,_G=new EJ,CG=new KQ;class NQ{constructor(J=0,Q=0,$=0,Z=NQ.DEFAULT_ORDER){this.isEuler=!0,this._x=J,this._y=Q,this._z=$,this._order=Z}get x(){return this._x}set x(J){this._x=J,this._onChangeCallback()}get y(){return this._y}set y(J){this._y=J,this._onChangeCallback()}get z(){return this._z}set z(J){this._z=J,this._onChangeCallback()}get order(){return this._order}set order(J){this._order=J,this._onChangeCallback()}set(J,Q,$,Z=this._order){return this._x=J,this._y=Q,this._z=$,this._order=Z,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(J){return this._x=J._x,this._y=J._y,this._z=J._z,this._order=J._order,this._onChangeCallback(),this}setFromRotationMatrix(J,Q=this._order,$=!0){let Z=J.elements,G=Z[0],K=Z[4],W=Z[8],H=Z[1],F=Z[5],Y=Z[9],X=Z[2],E=Z[6],U=Z[10];switch(Q){case"XYZ":if(this._y=Math.asin(e0(W,-1,1)),Math.abs(W)<0.9999999)this._x=Math.atan2(-Y,U),this._z=Math.atan2(-K,G);else this._x=Math.atan2(E,F),this._z=0;break;case"YXZ":if(this._x=Math.asin(-e0(Y,-1,1)),Math.abs(Y)<0.9999999)this._y=Math.atan2(W,U),this._z=Math.atan2(H,F);else this._y=Math.atan2(-X,G),this._z=0;break;case"ZXY":if(this._x=Math.asin(e0(E,-1,1)),Math.abs(E)<0.9999999)this._y=Math.atan2(-X,U),this._z=Math.atan2(-K,F);else this._y=0,this._z=Math.atan2(H,G);break;case"ZYX":if(this._y=Math.asin(-e0(X,-1,1)),Math.abs(X)<0.9999999)this._x=Math.atan2(E,U),this._z=Math.atan2(H,G);else this._x=0,this._z=Math.atan2(-K,F);break;case"YZX":if(this._z=Math.asin(e0(H,-1,1)),Math.abs(H)<0.9999999)this._x=Math.atan2(-Y,F),this._y=Math.atan2(-X,G);else this._x=0,this._y=Math.atan2(W,U);break;case"XZY":if(this._z=Math.asin(-e0(K,-1,1)),Math.abs(K)<0.9999999)this._x=Math.atan2(E,F),this._y=Math.atan2(W,G);else this._x=Math.atan2(-Y,U),this._y=0;break;default:c0("Euler: .setFromRotationMatrix() encountered an unknown order: "+Q)}if(this._order=Q,$===!0)this._onChangeCallback();return this}setFromQuaternion(J,Q,$){return _G.makeRotationFromQuaternion(J),this.setFromRotationMatrix(_G,Q,$)}setFromVector3(J,Q=this._order){return this.set(J.x,J.y,J.z,Q)}reorder(J){return CG.setFromEuler(this),this.setFromQuaternion(CG,J)}equals(J){return J._x===this._x&&J._y===this._y&&J._z===this._z&&J._order===this._order}fromArray(J){if(this._x=J[0],this._y=J[1],this._z=J[2],J[3]!==void 0)this._order=J[3];return this._onChangeCallback(),this}toArray(J=[],Q=0){return J[Q]=this._x,J[Q+1]=this._y,J[Q+2]=this._z,J[Q+3]=this._order,J}_onChange(J){return this._onChangeCallback=J,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}NQ.DEFAULT_ORDER="XYZ";class h8{constructor(){this.mask=1}set(J){this.mask=(1<<J|0)>>>0}enable(J){this.mask|=1<<J|0}enableAll(){this.mask=-1}toggle(J){this.mask^=1<<J|0}disable(J){this.mask&=~(1<<J|0)}disableAll(){this.mask=0}test(J){return(this.mask&J.mask)!==0}isEnabled(J){return(this.mask&(1<<J|0))!==0}}var pH=0,AG=new n,z$=new KQ,kQ=new EJ,t9=new n,F9=new n,lH=new n,mH=new KQ,zG=new n(1,0,0),TG=new n(0,1,0),wG=new n(0,0,1),SG={type:"added"},uH={type:"removed"},T$={type:"childadded",child:null},zZ={type:"childremoved",child:null};class CJ extends SQ{constructor(){super();this.isObject3D=!0,Object.defineProperty(this,"id",{value:pH++}),this.uuid=i$(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=CJ.DEFAULT_UP.clone();let J=new n,Q=new NQ,$=new KQ,Z=new n(1,1,1);function G(){$.setFromEuler(Q,!1)}function K(){Q.setFromQuaternion($,void 0,!1)}Q._onChange(G),$._onChange(K),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:J},rotation:{configurable:!0,enumerable:!0,value:Q},quaternion:{configurable:!0,enumerable:!0,value:$},scale:{configurable:!0,enumerable:!0,value:Z},modelViewMatrix:{value:new EJ},normalMatrix:{value:new s0}}),this.matrix=new EJ,this.matrixWorld=new EJ,this.matrixAutoUpdate=CJ.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=CJ.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new h8,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(J){if(this.matrixAutoUpdate)this.updateMatrix();this.matrix.premultiply(J),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(J){return this.quaternion.premultiply(J),this}setRotationFromAxisAngle(J,Q){this.quaternion.setFromAxisAngle(J,Q)}setRotationFromEuler(J){this.quaternion.setFromEuler(J,!0)}setRotationFromMatrix(J){this.quaternion.setFromRotationMatrix(J)}setRotationFromQuaternion(J){this.quaternion.copy(J)}rotateOnAxis(J,Q){return z$.setFromAxisAngle(J,Q),this.quaternion.multiply(z$),this}rotateOnWorldAxis(J,Q){return z$.setFromAxisAngle(J,Q),this.quaternion.premultiply(z$),this}rotateX(J){return this.rotateOnAxis(zG,J)}rotateY(J){return this.rotateOnAxis(TG,J)}rotateZ(J){return this.rotateOnAxis(wG,J)}translateOnAxis(J,Q){return AG.copy(J).applyQuaternion(this.quaternion),this.position.add(AG.multiplyScalar(Q)),this}translateX(J){return this.translateOnAxis(zG,J)}translateY(J){return this.translateOnAxis(TG,J)}translateZ(J){return this.translateOnAxis(wG,J)}localToWorld(J){return this.updateWorldMatrix(!0,!1),J.applyMatrix4(this.matrixWorld)}worldToLocal(J){return this.updateWorldMatrix(!0,!1),J.applyMatrix4(kQ.copy(this.matrixWorld).invert())}lookAt(J,Q,$){if(J.isVector3)t9.copy(J);else t9.set(J,Q,$);let Z=this.parent;if(this.updateWorldMatrix(!0,!1),F9.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight)kQ.lookAt(F9,t9,this.up);else kQ.lookAt(t9,F9,this.up);if(this.quaternion.setFromRotationMatrix(kQ),Z)kQ.extractRotation(Z.matrixWorld),z$.setFromRotationMatrix(kQ),this.quaternion.premultiply(z$.invert())}add(J){if(arguments.length>1){for(let Q=0;Q<arguments.length;Q++)this.add(arguments[Q]);return this}if(J===this)return n0("Object3D.add: object can't be added as a child of itself.",J),this;if(J&&J.isObject3D)J.removeFromParent(),J.parent=this,this.children.push(J),J.dispatchEvent(SG),T$.child=J,this.dispatchEvent(T$),T$.child=null;else n0("Object3D.add: object not an instance of THREE.Object3D.",J);return this}remove(J){if(arguments.length>1){for(let $=0;$<arguments.length;$++)this.remove(arguments[$]);return this}let Q=this.children.indexOf(J);if(Q!==-1)J.parent=null,this.children.splice(Q,1),J.dispatchEvent(uH),zZ.child=J,this.dispatchEvent(zZ),zZ.child=null;return this}removeFromParent(){let J=this.parent;if(J!==null)J.remove(this);return this}clear(){return this.remove(...this.children)}attach(J){if(this.updateWorldMatrix(!0,!1),kQ.copy(this.matrixWorld).invert(),J.parent!==null)J.parent.updateWorldMatrix(!0,!1),kQ.multiply(J.parent.matrixWorld);return J.applyMatrix4(kQ),J.removeFromParent(),J.parent=this,this.children.push(J),J.updateWorldMatrix(!1,!0),J.dispatchEvent(SG),T$.child=J,this.dispatchEvent(T$),T$.child=null,this}getObjectById(J){return this.getObjectByProperty("id",J)}getObjectByName(J){return this.getObjectByProperty("name",J)}getObjectByProperty(J,Q){if(this[J]===Q)return this;for(let $=0,Z=this.children.length;$<Z;$++){let K=this.children[$].getObjectByProperty(J,Q);if(K!==void 0)return K}return}getObjectsByProperty(J,Q,$=[]){if(this[J]===Q)$.push(this);let Z=this.children;for(let G=0,K=Z.length;G<K;G++)Z[G].getObjectsByProperty(J,Q,$);return $}getWorldPosition(J){return this.updateWorldMatrix(!0,!1),J.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(J){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(F9,J,lH),J}getWorldScale(J){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(F9,mH,J),J}getWorldDirection(J){this.updateWorldMatrix(!0,!1);let Q=this.matrixWorld.elements;return J.set(Q[8],Q[9],Q[10]).normalize()}raycast(){}intersectsFrustum(){}traverse(J){J(this);let Q=this.children;for(let $=0,Z=Q.length;$<Z;$++)Q[$].traverse(J)}traverseVisible(J){if(this.visible===!1)return;J(this);let Q=this.children;for(let $=0,Z=Q.length;$<Z;$++)Q[$].traverseVisible(J)}traverseAncestors(J){let Q=this.parent;if(Q!==null)J(Q),Q.traverseAncestors(J)}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let J=this.pivot;if(J!==null){let{x:Q,y:$,z:Z}=J,G=this.matrix.elements;G[12]+=Q-G[0]*Q-G[4]*$-G[8]*Z,G[13]+=$-G[1]*Q-G[5]*$-G[9]*Z,G[14]+=Z-G[2]*Q-G[6]*$-G[10]*Z}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(J){if(this.matrixAutoUpdate)this.updateMatrix();if(this.matrixWorldNeedsUpdate||J){if(this.matrixWorldAutoUpdate===!0)if(this.parent===null)this.matrixWorld.copy(this.matrix);else this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix);this.matrixWorldNeedsUpdate=!1,J=!0}let Q=this.children;for(let $=0,Z=Q.length;$<Z;$++)Q[$].updateMatrixWorld(J)}updateWorldMatrix(J,Q,$=!1){let Z=this.parent;if(J===!0&&Z!==null)Z.updateWorldMatrix(!0,!1);if(this.matrixAutoUpdate)this.updateMatrix();if(this.matrixWorldNeedsUpdate||$){if(this.matrixWorldAutoUpdate===!0)if(this.parent===null)this.matrixWorld.copy(this.matrix);else this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix);this.matrixWorldNeedsUpdate=!1,$=!0}if(Q===!0){let G=this.children;for(let K=0,W=G.length;K<W;K++)G[K].updateWorldMatrix(!1,!0,$)}}toJSON(J){let Q=J===void 0||typeof J==="string",$={};if(Q)J={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},$.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"};let Z={};if(Z.uuid=this.uuid,Z.type=this.type,Z.name=this.name,Z.castShadow=this.castShadow,Z.receiveShadow=this.receiveShadow,Z.visible=this.visible,Z.frustumCulled=this.frustumCulled,Z.renderOrder=this.renderOrder,Z.static=this.static,Z.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0)Z.userData=this.userData;if(Z.layers=this.layers.mask,Z.matrix=this.matrix.toArray(),Z.up=this.up.toArray(),this.pivot!==null)Z.pivot=this.pivot.toArray();if(this.morphTargetDictionary!==void 0)Z.morphTargetDictionary=Object.assign({},this.morphTargetDictionary);if(this.morphTargetInfluences!==void 0)Z.morphTargetInfluences=this.morphTargetInfluences.slice();if(this.isInstancedMesh){if(Z.type="InstancedMesh",Z.count=this.count,Z.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null)Z.instanceColor=this.instanceColor.toJSON()}if(this.isBatchedMesh){if(Z.type="BatchedMesh",Z.perObjectFrustumCulled=this.perObjectFrustumCulled,Z.sortObjects=this.sortObjects,Z.drawRanges=this._drawRanges,Z.reservedRanges=this._reservedRanges,Z.geometryInfo=this._geometryInfo.map((W)=>({...W,boundingBox:W.boundingBox?W.boundingBox.toJSON():void 0,boundingSphere:W.boundingSphere?W.boundingSphere.toJSON():void 0})),Z.instanceInfo=this._instanceInfo.map((W)=>({...W})),Z.availableInstanceIds=this._availableInstanceIds.slice(),Z.availableGeometryIds=this._availableGeometryIds.slice(),Z.nextIndexStart=this._nextIndexStart,Z.nextVertexStart=this._nextVertexStart,Z.geometryCount=this._geometryCount,Z.maxInstanceCount=this._maxInstanceCount,Z.maxVertexCount=this._maxVertexCount,Z.maxIndexCount=this._maxIndexCount,Z.geometryInitialized=this._geometryInitialized,Z.matricesTexture=this._matricesTexture.toJSON(J),Z.indirectTexture=this._indirectTexture.toJSON(J),this._colorsTexture!==null)Z.colorsTexture=this._colorsTexture.toJSON(J);if(this.boundingSphere!==null)Z.boundingSphere=this.boundingSphere.toJSON();if(this.boundingBox!==null)Z.boundingBox=this.boundingBox.toJSON()}function G(W,H){if(W[H.uuid]===void 0)W[H.uuid]=H.toJSON(J);return H.uuid}if(this.isScene){if(this.background){if(this.background.isColor)Z.background=this.background.toJSON();else if(this.background.isTexture)Z.background=this.background.toJSON(J).uuid}if(this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0)Z.environment=this.environment.toJSON(J).uuid}else if(this.isMesh||this.isLine||this.isPoints){Z.geometry=G(J.geometries,this.geometry);let W=this.geometry.parameters;if(W!==void 0&&W.shapes!==void 0){let H=W.shapes;if(Array.isArray(H))for(let F=0,Y=H.length;F<Y;F++){let X=H[F];G(J.shapes,X)}else G(J.shapes,H)}}if(this.isSkinnedMesh){if(Z.bindMode=this.bindMode,Z.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0)G(J.skeletons,this.skeleton),Z.skeleton=this.skeleton.uuid}if(this.material!==void 0)if(Array.isArray(this.material)){let W=[];for(let H=0,F=this.material.length;H<F;H++)W.push(G(J.materials,this.material[H]));Z.material=W}else Z.material=G(J.materials,this.material);if(this.children.length>0){Z.children=[];for(let W=0;W<this.children.length;W++)Z.children.push(this.children[W].toJSON(J).object)}if(this.animations.length>0){Z.animations=[];for(let W=0;W<this.animations.length;W++){let H=this.animations[W];Z.animations.push(G(J.animations,H))}}if(Q){let W=K(J.geometries),H=K(J.materials),F=K(J.textures),Y=K(J.images),X=K(J.shapes),E=K(J.skeletons),U=K(J.animations),D=K(J.nodes);if(W.length>0)$.geometries=W;if(H.length>0)$.materials=H;if(F.length>0)$.textures=F;if(Y.length>0)$.images=Y;if(X.length>0)$.shapes=X;if(E.length>0)$.skeletons=E;if(U.length>0)$.animations=U;if(D.length>0)$.nodes=D}return $.object=Z,$;function K(W){let H=[];for(let F in W){let Y=W[F];delete Y.metadata,H.push(Y)}return H}}clone(J){return new this.constructor().copy(this,J)}copy(J,Q=!0){if(this.name=J.name,this.up.copy(J.up),this.position.copy(J.position),this.rotation.order=J.rotation.order,this.quaternion.copy(J.quaternion),this.scale.copy(J.scale),this.pivot=J.pivot!==null?J.pivot.clone():null,this.matrix.copy(J.matrix),this.matrixWorld.copy(J.matrixWorld),this.matrixAutoUpdate=J.matrixAutoUpdate,this.matrixWorldAutoUpdate=J.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=J.matrixWorldNeedsUpdate,this.layers.mask=J.layers.mask,this.visible=J.visible,this.castShadow=J.castShadow,this.receiveShadow=J.receiveShadow,this.frustumCulled=J.frustumCulled,this.renderOrder=J.renderOrder,this.static=J.static,this.animations=J.animations.slice(),this.userData=JSON.parse(JSON.stringify(J.userData)),Q===!0)for(let $=0;$<J.children.length;$++){let Z=J.children[$];this.add(Z.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}}CJ.DEFAULT_UP=new n(0,1,0);CJ.DEFAULT_MATRIX_AUTO_UPDATE=!0;CJ.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;class zQ extends CJ{constructor(){super();this.isGroup=!0,this.type="Group"}}var dH={type:"move"};class w9{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){if(this._hand===null)this._hand=new zQ,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1};return this._hand}getTargetRaySpace(){if(this._targetRay===null)this._targetRay=new zQ,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new n,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new n;return this._targetRay}getGripSpace(){if(this._grip===null)this._grip=new zQ,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new n,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new n,this._grip.eventsEnabled=!1;return this._grip}dispatchEvent(J){if(this._targetRay!==null)this._targetRay.dispatchEvent(J);if(this._grip!==null)this._grip.dispatchEvent(J);if(this._hand!==null)this._hand.dispatchEvent(J);return this}connect(J){if(J&&J.hand){let Q=this._hand;if(Q)for(let $ of J.hand.values())this._getHandJoint(Q,$)}return this.dispatchEvent({type:"connected",data:J}),this}disconnect(J){if(this.dispatchEvent({type:"disconnected",data:J}),this._targetRay!==null)this._targetRay.visible=!1;if(this._grip!==null)this._grip.visible=!1;if(this._hand!==null)this._hand.visible=!1;return this}update(J,Q,$){let Z=null,G=null,K=null,W=this._targetRay,H=this._grip,F=this._hand;if(J&&Q.session.visibilityState!=="visible-blurred"){if(F&&J.hand){K=!0;for(let q of J.hand.values()){let M=Q.getJointPose(q,$),L=this._getHandJoint(F,q);if(M!==null)L.matrix.fromArray(M.transform.matrix),L.matrix.decompose(L.position,L.rotation,L.scale),L.matrixWorldNeedsUpdate=!0,L.jointRadius=M.radius;L.visible=M!==null}let Y=F.joints["index-finger-tip"],X=F.joints["thumb-tip"],E=Y.position.distanceTo(X.position),U=0.02,D=0.005;if(F.inputState.pinching&&E>U+D)F.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:J.handedness,target:this});else if(!F.inputState.pinching&&E<=U-D)F.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:J.handedness,target:this})}else if(H!==null&&J.gripSpace){if(G=Q.getPose(J.gripSpace,$),G!==null){if(H.matrix.fromArray(G.transform.matrix),H.matrix.decompose(H.position,H.rotation,H.scale),H.matrixWorldNeedsUpdate=!0,G.linearVelocity)H.hasLinearVelocity=!0,H.linearVelocity.copy(G.linearVelocity);else H.hasLinearVelocity=!1;if(G.angularVelocity)H.hasAngularVelocity=!0,H.angularVelocity.copy(G.angularVelocity);else H.hasAngularVelocity=!1;if(H.eventsEnabled)H.dispatchEvent({type:"gripUpdated",data:J,target:this})}}if(W!==null){if(Z=Q.getPose(J.targetRaySpace,$),Z===null&&G!==null)Z=G;if(Z!==null){if(W.matrix.fromArray(Z.transform.matrix),W.matrix.decompose(W.position,W.rotation,W.scale),W.matrixWorldNeedsUpdate=!0,Z.linearVelocity)W.hasLinearVelocity=!0,W.linearVelocity.copy(Z.linearVelocity);else W.hasLinearVelocity=!1;if(Z.angularVelocity)W.hasAngularVelocity=!0,W.angularVelocity.copy(Z.angularVelocity);else W.hasAngularVelocity=!1;this.dispatchEvent(dH)}}}if(W!==null)W.visible=Z!==null;if(H!==null)H.visible=G!==null;if(F!==null)F.visible=K!==null;return this}_getHandJoint(J,Q){if(J.joints[Q.jointName]===void 0){let $=new zQ;$.matrixAutoUpdate=!1,$.visible=!1,J.joints[Q.jointName]=$,J.add($)}return J.joints[Q.jointName]}}var aK={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},gQ={h:0,s:0,l:0},e9={h:0,s:0,l:0};function TZ(J,Q,$){if($<0)$+=1;if($>1)$-=1;if($<0.16666666666666666)return J+(Q-J)*6*$;if($<0.5)return Q;if($<0.6666666666666666)return J+(Q-J)*6*(0.6666666666666666-$);return J}class i0{constructor(J,Q,$){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(J,Q,$)}set(J,Q,$){if(Q===void 0&&$===void 0){let Z=J;if(Z&&Z.isColor)this.copy(Z);else if(typeof Z==="number")this.setHex(Z);else if(typeof Z==="string")this.setStyle(Z)}else this.setRGB(J,Q,$);return this}setScalar(J){return this.r=J,this.g=J,this.b=J,this}setHex(J,Q="srgb"){return J=Math.floor(J),this.r=(J>>16&255)/255,this.g=(J>>8&255)/255,this.b=(J&255)/255,$J.colorSpaceToWorking(this,Q),this}setRGB(J,Q,$,Z=$J.workingColorSpace){return this.r=J,this.g=Q,this.b=$,$J.colorSpaceToWorking(this,Z),this}setHSL(J,Q,$,Z=$J.workingColorSpace){if(J=fH(J,1),Q=e0(Q,0,1),$=e0($,0,1),Q===0)this.r=this.g=this.b=$;else{let G=$<=0.5?$*(1+Q):$+Q-$*Q,K=2*$-G;this.r=TZ(K,G,J+0.3333333333333333),this.g=TZ(K,G,J),this.b=TZ(K,G,J-0.3333333333333333)}return $J.colorSpaceToWorking(this,Z),this}setStyle(J,Q="srgb"){function $(G){if(G===void 0)return;if(parseFloat(G)<1)c0("Color: Alpha component of "+J+" will be ignored.")}let Z;if(Z=/^(\w+)\(([^\)]*)\)/.exec(J)){let G,K=Z[1],W=Z[2];switch(K){case"rgb":case"rgba":if(G=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(W))return $(G[4]),this.setRGB(Math.min(255,parseInt(G[1],10))/255,Math.min(255,parseInt(G[2],10))/255,Math.min(255,parseInt(G[3],10))/255,Q);if(G=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(W))return $(G[4]),this.setRGB(Math.min(100,parseInt(G[1],10))/100,Math.min(100,parseInt(G[2],10))/100,Math.min(100,parseInt(G[3],10))/100,Q);break;case"hsl":case"hsla":if(G=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(W))return $(G[4]),this.setHSL(parseFloat(G[1])/360,parseFloat(G[2])/100,parseFloat(G[3])/100,Q);break;default:c0("Color: Unknown color model "+J)}}else if(Z=/^\#([A-Fa-f\d]+)$/.exec(J)){let G=Z[1],K=G.length;if(K===3)return this.setRGB(parseInt(G.charAt(0),16)/15,parseInt(G.charAt(1),16)/15,parseInt(G.charAt(2),16)/15,Q);else if(K===6)return this.setHex(parseInt(G,16),Q);else c0("Color: Invalid hex color "+J)}else if(J&&J.length>0)return this.setColorName(J,Q);return this}setColorName(J,Q="srgb"){let $=aK[J.toLowerCase()];if($!==void 0)this.setHex($,Q);else c0("Color: Unknown color "+J);return this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(J){return this.r=J.r,this.g=J.g,this.b=J.b,this}copySRGBToLinear(J){return this.r=TQ(J.r),this.g=TQ(J.g),this.b=TQ(J.b),this}copyLinearToSRGB(J){return this.r=p$(J.r),this.g=p$(J.g),this.b=p$(J.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(J="srgb"){return $J.workingToColorSpace(vJ.copy(this),J),Math.round(e0(vJ.r*255,0,255))*65536+Math.round(e0(vJ.g*255,0,255))*256+Math.round(e0(vJ.b*255,0,255))}getHexString(J="srgb"){return("000000"+this.getHex(J).toString(16)).slice(-6)}getHSL(J,Q=$J.workingColorSpace){$J.workingToColorSpace(vJ.copy(this),Q);let{r:$,g:Z,b:G}=vJ,K=Math.max($,Z,G),W=Math.min($,Z,G),H,F,Y=(W+K)/2;if(W===K)H=0,F=0;else{let X=K-W;switch(F=Y<=0.5?X/(K+W):X/(2-K-W),K){case $:H=(Z-G)/X+(Z<G?6:0);break;case Z:H=(G-$)/X+2;break;case G:H=($-Z)/X+4;break}H/=6}return J.h=H,J.s=F,J.l=Y,J}getRGB(J,Q=$J.workingColorSpace){return $J.workingToColorSpace(vJ.copy(this),Q),J.r=vJ.r,J.g=vJ.g,J.b=vJ.b,J}getStyle(J="srgb"){$J.workingToColorSpace(vJ.copy(this),J);let{r:Q,g:$,b:Z}=vJ;if(J!=="srgb")return`color(${J} ${Q.toFixed(3)} ${$.toFixed(3)} ${Z.toFixed(3)})`;return`rgb(${Math.round(Q*255)},${Math.round($*255)},${Math.round(Z*255)})`}offsetHSL(J,Q,$){return this.getHSL(gQ),this.setHSL(gQ.h+J,gQ.s+Q,gQ.l+$)}add(J){return this.r+=J.r,this.g+=J.g,this.b+=J.b,this}addColors(J,Q){return this.r=J.r+Q.r,this.g=J.g+Q.g,this.b=J.b+Q.b,this}addScalar(J){return this.r+=J,this.g+=J,this.b+=J,this}sub(J){return this.r=Math.max(0,this.r-J.r),this.g=Math.max(0,this.g-J.g),this.b=Math.max(0,this.b-J.b),this}multiply(J){return this.r*=J.r,this.g*=J.g,this.b*=J.b,this}multiplyScalar(J){return this.r*=J,this.g*=J,this.b*=J,this}lerp(J,Q){return this.r+=(J.r-this.r)*Q,this.g+=(J.g-this.g)*Q,this.b+=(J.b-this.b)*Q,this}lerpColors(J,Q,$){return this.r=J.r+(Q.r-J.r)*$,this.g=J.g+(Q.g-J.g)*$,this.b=J.b+(Q.b-J.b)*$,this}lerpHSL(J,Q){this.getHSL(gQ),J.getHSL(e9);let $=kZ(gQ.h,e9.h,Q),Z=kZ(gQ.s,e9.s,Q),G=kZ(gQ.l,e9.l,Q);return this.setHSL($,Z,G),this}setFromVector3(J){return this.r=J.x,this.g=J.y,this.b=J.z,this}applyMatrix3(J){let Q=this.r,$=this.g,Z=this.b,G=J.elements;return this.r=G[0]*Q+G[3]*$+G[6]*Z,this.g=G[1]*Q+G[4]*$+G[7]*Z,this.b=G[2]*Q+G[5]*$+G[8]*Z,this}equals(J){return J.r===this.r&&J.g===this.g&&J.b===this.b}fromArray(J,Q=0){return this.r=J[Q],this.g=J[Q+1],this.b=J[Q+2],this}toArray(J=[],Q=0){return J[Q]=this.r,J[Q+1]=this.g,J[Q+2]=this.b,J}fromBufferAttribute(J,Q){return this.r=J.getX(Q),this.g=J.getY(Q),this.b=J.getZ(Q),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}var vJ=new i0;i0.NAMES=aK;class o$ extends CJ{constructor(){super();if(this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new NQ,this.environmentIntensity=1,this.environmentRotation=new NQ,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(J,Q){if(super.copy(J,Q),J.background!==null)this.background=J.background.clone();if(J.environment!==null)this.environment=J.environment.clone();if(J.fog!==null)this.fog=J.fog.clone();if(this.backgroundBlurriness=J.backgroundBlurriness,this.backgroundIntensity=J.backgroundIntensity,this.backgroundRotation.copy(J.backgroundRotation),this.environmentIntensity=J.environmentIntensity,this.environmentRotation.copy(J.environmentRotation),J.overrideMaterial!==null)this.overrideMaterial=J.overrideMaterial.clone();return this.matrixAutoUpdate=J.matrixAutoUpdate,this}toJSON(J){let Q=super.toJSON(J);if(this.fog!==null)Q.object.fog=this.fog.toJSON();return Q.object.backgroundBlurriness=this.backgroundBlurriness,Q.object.backgroundIntensity=this.backgroundIntensity,Q.object.backgroundRotation=this.backgroundRotation.toArray(),Q.object.environmentIntensity=this.environmentIntensity,Q.object.environmentRotation=this.environmentRotation.toArray(),Q}}var QQ=new n,IQ=new n,wZ=new n,_Q=new n,w$=new n,S$=new n,jG=new n,SZ=new n,jZ=new n,vZ=new n,fZ=new RJ,yZ=new RJ,hZ=new RJ;class oJ{constructor(J=new n,Q=new n,$=new n){this.a=J,this.b=Q,this.c=$}static getNormal(J,Q,$,Z){Z.subVectors($,Q),QQ.subVectors(J,Q),Z.cross(QQ);let G=Z.lengthSq();if(G>0)return Z.multiplyScalar(1/Math.sqrt(G));return Z.set(0,0,0)}static getBarycoord(J,Q,$,Z,G){QQ.subVectors(Z,Q),IQ.subVectors($,Q),wZ.subVectors(J,Q);let K=QQ.dot(QQ),W=QQ.dot(IQ),H=QQ.dot(wZ),F=IQ.dot(IQ),Y=IQ.dot(wZ),X=K*F-W*W;if(X===0)return G.set(0,0,0),null;let E=1/X,U=(F*H-W*Y)*E,D=(K*Y-W*H)*E;return G.set(1-U-D,D,U)}static containsPoint(J,Q,$,Z){if(this.getBarycoord(J,Q,$,Z,_Q)===null)return!1;return _Q.x>=0&&_Q.y>=0&&_Q.x+_Q.y<=1}static getInterpolation(J,Q,$,Z,G,K,W,H){if(this.getBarycoord(J,Q,$,Z,_Q)===null){if(H.x=0,H.y=0,"z"in H)H.z=0;if("w"in H)H.w=0;return null}return H.setScalar(0),H.addScaledVector(G,_Q.x),H.addScaledVector(K,_Q.y),H.addScaledVector(W,_Q.z),H}static getInterpolatedAttribute(J,Q,$,Z,G,K){return fZ.setScalar(0),yZ.setScalar(0),hZ.setScalar(0),fZ.fromBufferAttribute(J,Q),yZ.fromBufferAttribute(J,$),hZ.fromBufferAttribute(J,Z),K.setScalar(0),K.addScaledVector(fZ,G.x),K.addScaledVector(yZ,G.y),K.addScaledVector(hZ,G.z),K}static isFrontFacing(J,Q,$,Z){return QQ.subVectors($,Q),IQ.subVectors(J,Q),QQ.cross(IQ).dot(Z)<0}set(J,Q,$){return this.a.copy(J),this.b.copy(Q),this.c.copy($),this}setFromPointsAndIndices(J,Q,$,Z){return this.a.copy(J[Q]),this.b.copy(J[$]),this.c.copy(J[Z]),this}setFromAttributeAndIndices(J,Q,$,Z){return this.a.fromBufferAttribute(J,Q),this.b.fromBufferAttribute(J,$),this.c.fromBufferAttribute(J,Z),this}clone(){return new this.constructor().copy(this)}copy(J){return this.a.copy(J.a),this.b.copy(J.b),this.c.copy(J.c),this}getArea(){return QQ.subVectors(this.c,this.b),IQ.subVectors(this.a,this.b),QQ.cross(IQ).length()*0.5}getMidpoint(J){return J.addVectors(this.a,this.b).add(this.c).multiplyScalar(0.3333333333333333)}getNormal(J){return oJ.getNormal(this.a,this.b,this.c,J)}getPlane(J){return J.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(J,Q){return oJ.getBarycoord(J,this.a,this.b,this.c,Q)}getInterpolation(J,Q,$,Z,G){return oJ.getInterpolation(J,this.a,this.b,this.c,Q,$,Z,G)}containsPoint(J){return oJ.containsPoint(J,this.a,this.b,this.c)}isFrontFacing(J){return oJ.isFrontFacing(this.a,this.b,this.c,J)}intersectsBox(J){return J.intersectsTriangle(this)}closestPointToPoint(J,Q){let $=this.a,Z=this.b,G=this.c,K,W;w$.subVectors(Z,$),S$.subVectors(G,$),SZ.subVectors(J,$);let H=w$.dot(SZ),F=S$.dot(SZ);if(H<=0&&F<=0)return Q.copy($);jZ.subVectors(J,Z);let Y=w$.dot(jZ),X=S$.dot(jZ);if(Y>=0&&X<=Y)return Q.copy(Z);let E=H*X-Y*F;if(E<=0&&H>=0&&Y<=0)return K=H/(H-Y),Q.copy($).addScaledVector(w$,K);vZ.subVectors(J,G);let U=w$.dot(vZ),D=S$.dot(vZ);if(D>=0&&U<=D)return Q.copy(G);let q=U*F-H*D;if(q<=0&&F>=0&&D<=0)return W=F/(F-D),Q.copy($).addScaledVector(S$,W);let M=Y*D-U*X;if(M<=0&&X-Y>=0&&U-D>=0)return jG.subVectors(G,Z),W=(X-Y)/(X-Y+(U-D)),Q.copy(Z).addScaledVector(jG,W);let L=1/(M+q+E);return K=q*L,W=E*L,Q.copy($).addScaledVector(w$,K).addScaledVector(S$,W)}equals(J){return J.a.equals(this.a)&&J.b.equals(this.b)&&J.c.equals(this.c)}}class WQ{constructor(J=new n(1/0,1/0,1/0),Q=new n(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=J,this.max=Q}set(J,Q){return this.min.copy(J),this.max.copy(Q),this}setFromArray(J){this.makeEmpty();for(let Q=0,$=J.length;Q<$;Q+=3)this.expandByPoint($Q.fromArray(J,Q));return this}setFromBufferAttribute(J){this.makeEmpty();for(let Q=0,$=J.count;Q<$;Q++)this.expandByPoint($Q.fromBufferAttribute(J,Q));return this}setFromPoints(J){this.makeEmpty();for(let Q=0,$=J.length;Q<$;Q++)this.expandByPoint(J[Q]);return this}setFromCenterAndSize(J,Q){let $=$Q.copy(Q).multiplyScalar(0.5);return this.min.copy(J).sub($),this.max.copy(J).add($),this}setFromObject(J,Q=!1){return this.makeEmpty(),this.expandByObject(J,Q)}clone(){return new this.constructor().copy(this)}copy(J){return this.min.copy(J.min),this.max.copy(J.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(J){return this.isEmpty()?J.set(0,0,0):J.addVectors(this.min,this.max).multiplyScalar(0.5)}getSize(J){return this.isEmpty()?J.set(0,0,0):J.subVectors(this.max,this.min)}expandByPoint(J){return this.min.min(J),this.max.max(J),this}expandByVector(J){return this.min.sub(J),this.max.add(J),this}expandByScalar(J){return this.min.addScalar(-J),this.max.addScalar(J),this}expandByObject(J,Q=!1){J.updateWorldMatrix(!1,!1);let $=J.geometry;if($!==void 0){let G=$.getAttribute("position");if(Q===!0&&G!==void 0&&J.isInstancedMesh!==!0)for(let K=0,W=G.count;K<W;K++){if(J.isMesh===!0)J.getVertexPosition(K,$Q);else $Q.fromBufferAttribute(G,K);$Q.applyMatrix4(J.matrixWorld),this.expandByPoint($Q)}else{if(J.boundingBox!==void 0){if(J.boundingBox===null)J.computeBoundingBox();J8.copy(J.boundingBox)}else{if($.boundingBox===null)$.computeBoundingBox();J8.copy($.boundingBox)}J8.applyMatrix4(J.matrixWorld),this.union(J8)}}let Z=J.children;for(let G=0,K=Z.length;G<K;G++)this.expandByObject(Z[G],Q);return this}containsPoint(J){return J.x>=this.min.x&&J.x<=this.max.x&&J.y>=this.min.y&&J.y<=this.max.y&&J.z>=this.min.z&&J.z<=this.max.z}containsBox(J){return this.min.x<=J.min.x&&J.max.x<=this.max.x&&this.min.y<=J.min.y&&J.max.y<=this.max.y&&this.min.z<=J.min.z&&J.max.z<=this.max.z}getParameter(J,Q){return Q.set((J.x-this.min.x)/(this.max.x-this.min.x),(J.y-this.min.y)/(this.max.y-this.min.y),(J.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(J){return J.max.x>=this.min.x&&J.min.x<=this.max.x&&J.max.y>=this.min.y&&J.min.y<=this.max.y&&J.max.z>=this.min.z&&J.min.z<=this.max.z}intersectsSphere(J){return this.clampPoint(J.center,$Q),$Q.distanceToSquared(J.center)<=J.radius*J.radius}intersectsPlane(J){let Q,$;if(J.normal.x>0)Q=J.normal.x*this.min.x,$=J.normal.x*this.max.x;else Q=J.normal.x*this.max.x,$=J.normal.x*this.min.x;if(J.normal.y>0)Q+=J.normal.y*this.min.y,$+=J.normal.y*this.max.y;else Q+=J.normal.y*this.max.y,$+=J.normal.y*this.min.y;if(J.normal.z>0)Q+=J.normal.z*this.min.z,$+=J.normal.z*this.max.z;else Q+=J.normal.z*this.max.z,$+=J.normal.z*this.min.z;return Q<=-J.constant&&$>=-J.constant}intersectsTriangle(J){if(this.isEmpty())return!1;this.getCenter(U9),Q8.subVectors(this.max,U9),j$.subVectors(J.a,U9),v$.subVectors(J.b,U9),f$.subVectors(J.c,U9),pQ.subVectors(v$,j$),lQ.subVectors(f$,v$),iQ.subVectors(j$,f$);let Q=[0,-pQ.z,pQ.y,0,-lQ.z,lQ.y,0,-iQ.z,iQ.y,pQ.z,0,-pQ.x,lQ.z,0,-lQ.x,iQ.z,0,-iQ.x,-pQ.y,pQ.x,0,-lQ.y,lQ.x,0,-iQ.y,iQ.x,0];if(!bZ(Q,j$,v$,f$,Q8))return!1;if(Q=[1,0,0,0,1,0,0,0,1],!bZ(Q,j$,v$,f$,Q8))return!1;return $8.crossVectors(pQ,lQ),Q=[$8.x,$8.y,$8.z],bZ(Q,j$,v$,f$,Q8)}clampPoint(J,Q){return Q.copy(J).clamp(this.min,this.max)}distanceToPoint(J){return this.clampPoint(J,$Q).distanceTo(J)}getBoundingSphere(J){if(this.isEmpty())J.makeEmpty();else this.getCenter(J.center),J.radius=this.getSize($Q).length()*0.5;return J}intersect(J){if(this.min.max(J.min),this.max.min(J.max),this.isEmpty())this.makeEmpty();return this}union(J){return this.min.min(J.min),this.max.max(J.max),this}applyMatrix4(J){if(this.isEmpty())return this;return CQ[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(J),CQ[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(J),CQ[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(J),CQ[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(J),CQ[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(J),CQ[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(J),CQ[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(J),CQ[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(J),this.setFromPoints(CQ),this}translate(J){return this.min.add(J),this.max.add(J),this}equals(J){return J.min.equals(this.min)&&J.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(J){return this.min.fromArray(J.min),this.max.fromArray(J.max),this}}var CQ=[new n,new n,new n,new n,new n,new n,new n,new n],$Q=new n,J8=new WQ,j$=new n,v$=new n,f$=new n,pQ=new n,lQ=new n,iQ=new n,U9=new n,Q8=new n,$8=new n,oQ=new n;function bZ(J,Q,$,Z,G){for(let K=0,W=J.length-3;K<=W;K+=3){oQ.fromArray(J,K);let H=G.x*Math.abs(oQ.x)+G.y*Math.abs(oQ.y)+G.z*Math.abs(oQ.z),F=Q.dot(oQ),Y=$.dot(oQ),X=Z.dot(oQ);if(Math.max(-Math.max(F,Y,X),Math.min(F,Y,X))>H)return!1}return!0}var _J=new n,Z8=new P0,cH=0;class pJ extends SQ{constructor(J,Q,$=!1){super();if(Array.isArray(J))throw TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:cH++}),this.name="",this.array=J,this.itemSize=Q,this.count=J!==void 0?J.length/Q:0,this.normalized=$,this.usage=35044,this.updateRanges=[],this.gpuType=1015,this.version=0}onUploadCallback(){}set needsUpdate(J){if(J===!0)this.version++}setUsage(J){return this.usage=J,this}addUpdateRange(J,Q){this.updateRanges.push({start:J,count:Q})}clearUpdateRanges(){this.updateRanges.length=0}copy(J){return this.name=J.name,this.array=new J.array.constructor(J.array),this.itemSize=J.itemSize,this.count=J.count,this.normalized=J.normalized,this.usage=J.usage,this.gpuType=J.gpuType,this}copyAt(J,Q,$){J*=this.itemSize,$*=Q.itemSize;for(let Z=0,G=this.itemSize;Z<G;Z++)this.array[J+Z]=Q.array[$+Z];return this}copyArray(J){return this.array.set(J),this}applyMatrix3(J){if(this.itemSize===2)for(let Q=0,$=this.count;Q<$;Q++)Z8.fromBufferAttribute(this,Q),Z8.applyMatrix3(J),this.setXY(Q,Z8.x,Z8.y);else if(this.itemSize===3)for(let Q=0,$=this.count;Q<$;Q++)_J.fromBufferAttribute(this,Q),_J.applyMatrix3(J),this.setXYZ(Q,_J.x,_J.y,_J.z);return this}applyMatrix4(J){for(let Q=0,$=this.count;Q<$;Q++)_J.fromBufferAttribute(this,Q),_J.applyMatrix4(J),this.setXYZ(Q,_J.x,_J.y,_J.z);return this}applyNormalMatrix(J){for(let Q=0,$=this.count;Q<$;Q++)_J.fromBufferAttribute(this,Q),_J.applyNormalMatrix(J),this.setXYZ(Q,_J.x,_J.y,_J.z);return this}transformDirection(J){for(let Q=0,$=this.count;Q<$;Q++)_J.fromBufferAttribute(this,Q),_J.transformDirection(J),this.setXYZ(Q,_J.x,_J.y,_J.z);return this}set(J,Q=0){return this.array.set(J,Q),this}getComponent(J,Q){let $=this.array[J*this.itemSize+Q];if(this.normalized)$=Y9($,this.array);return $}setComponent(J,Q,$){if(this.normalized)$=gJ($,this.array);return this.array[J*this.itemSize+Q]=$,this}getX(J){let Q=this.array[J*this.itemSize];if(this.normalized)Q=Y9(Q,this.array);return Q}setX(J,Q){if(this.normalized)Q=gJ(Q,this.array);return this.array[J*this.itemSize]=Q,this}getY(J){let Q=this.array[J*this.itemSize+1];if(this.normalized)Q=Y9(Q,this.array);return Q}setY(J,Q){if(this.normalized)Q=gJ(Q,this.array);return this.array[J*this.itemSize+1]=Q,this}getZ(J){let Q=this.array[J*this.itemSize+2];if(this.normalized)Q=Y9(Q,this.array);return Q}setZ(J,Q){if(this.normalized)Q=gJ(Q,this.array);return this.array[J*this.itemSize+2]=Q,this}getW(J){let Q=this.array[J*this.itemSize+3];if(this.normalized)Q=Y9(Q,this.array);return Q}setW(J,Q){if(this.normalized)Q=gJ(Q,this.array);return this.array[J*this.itemSize+3]=Q,this}setXY(J,Q,$){if(J*=this.itemSize,this.normalized)Q=gJ(Q,this.array),$=gJ($,this.array);return this.array[J+0]=Q,this.array[J+1]=$,this}setXYZ(J,Q,$,Z){if(J*=this.itemSize,this.normalized)Q=gJ(Q,this.array),$=gJ($,this.array),Z=gJ(Z,this.array);return this.array[J+0]=Q,this.array[J+1]=$,this.array[J+2]=Z,this}setXYZW(J,Q,$,Z,G){if(J*=this.itemSize,this.normalized)Q=gJ(Q,this.array),$=gJ($,this.array),Z=gJ(Z,this.array),G=gJ(G,this.array);return this.array[J+0]=Q,this.array[J+1]=$,this.array[J+2]=Z,this.array[J+3]=G,this}onUpload(J){return this.onUploadCallback=J,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let J={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return J.name=this.name,J.usage=this.usage,J.gpuType=this.gpuType,J}dispose(){this.dispatchEvent({type:"dispose"})}}class b8 extends pJ{constructor(J,Q,$){super(new Uint16Array(J),Q,$)}}class x8 extends pJ{constructor(J,Q,$){super(new Uint32Array(J),Q,$)}}class WJ extends pJ{constructor(J,Q,$){super(new Float32Array(J),Q,$)}}var nH=new WQ,X9=new n,xZ=new n;class jQ{constructor(J=new n,Q=-1){this.isSphere=!0,this.center=J,this.radius=Q}set(J,Q){return this.center.copy(J),this.radius=Q,this}setFromPoints(J,Q){let $=this.center;if(Q!==void 0)$.copy(Q);else nH.setFromPoints(J).getCenter($);let Z=0;for(let G=0,K=J.length;G<K;G++)Z=Math.max(Z,$.distanceToSquared(J[G]));return this.radius=Math.sqrt(Z),this}copy(J){return this.center.copy(J.center),this.radius=J.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(J){return J.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(J){return J.distanceTo(this.center)-this.radius}intersectsSphere(J){let Q=this.radius+J.radius;return J.center.distanceToSquared(this.center)<=Q*Q}intersectsBox(J){return J.intersectsSphere(this)}intersectsPlane(J){return Math.abs(J.distanceToPoint(this.center))<=this.radius}clampPoint(J,Q){let $=this.center.distanceToSquared(J);if(Q.copy(J),$>this.radius*this.radius)Q.sub(this.center).normalize(),Q.multiplyScalar(this.radius).add(this.center);return Q}getBoundingBox(J){if(this.isEmpty())return J.makeEmpty(),J;return J.set(this.center,this.center),J.expandByScalar(this.radius),J}applyMatrix4(J){return this.center.applyMatrix4(J),this.radius=this.radius*J.getMaxScaleOnAxis(),this}translate(J){return this.center.add(J),this}expandByPoint(J){if(this.isEmpty())return this.center.copy(J),this.radius=0,this;X9.subVectors(J,this.center);let Q=X9.lengthSq();if(Q>this.radius*this.radius){let $=Math.sqrt(Q),Z=($-this.radius)*0.5;this.center.addScaledVector(X9,Z/$),this.radius+=Z}return this}union(J){if(J.isEmpty())return this;if(this.isEmpty())return this.copy(J),this;if(this.center.equals(J.center)===!0)this.radius=Math.max(this.radius,J.radius);else xZ.subVectors(J.center,this.center).setLength(J.radius),this.expandByPoint(X9.copy(J.center).add(xZ)),this.expandByPoint(X9.copy(J.center).sub(xZ));return this}equals(J){return J.center.equals(this.center)&&J.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(J){return this.radius=J.radius,this.center.fromArray(J.center),this}}var sH=0,iJ=new EJ,gZ=new CJ,y$=new n,dJ=new WQ,E9=new WQ,wJ=new n;class AJ extends SQ{constructor(){super();this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:sH++}),this.uuid=i$(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(J){if(Array.isArray(J))this.index=new((jH(J))?x8:b8)(J,1);else this.index=J;return this}setIndirect(J,Q=0){return this.indirect=J,this.indirectOffset=Q,this}getIndirect(){return this.indirect}getAttribute(J){return this.attributes[J]}setAttribute(J,Q){return this.attributes[J]=Q,this}deleteAttribute(J){return delete this.attributes[J],this}hasAttribute(J){return this.attributes[J]!==void 0}addGroup(J,Q,$=0){this.groups.push({start:J,count:Q,materialIndex:$})}clearGroups(){this.groups=[]}setDrawRange(J,Q){this.drawRange.start=J,this.drawRange.count=Q}applyMatrix4(J){let Q=this.attributes.position;if(Q!==void 0)Q.applyMatrix4(J),Q.needsUpdate=!0;let $=this.attributes.normal;if($!==void 0){let G=new s0().getNormalMatrix(J);$.applyNormalMatrix(G),$.needsUpdate=!0}let Z=this.attributes.tangent;if(Z!==void 0)Z.transformDirection(J),Z.needsUpdate=!0;if(this.boundingBox!==null)this.computeBoundingBox();if(this.boundingSphere!==null)this.computeBoundingSphere();return this._transformed=!0,this}applyQuaternion(J){return iJ.makeRotationFromQuaternion(J),this.applyMatrix4(iJ),this}rotateX(J){return iJ.makeRotationX(J),this.applyMatrix4(iJ),this}rotateY(J){return iJ.makeRotationY(J),this.applyMatrix4(iJ),this}rotateZ(J){return iJ.makeRotationZ(J),this.applyMatrix4(iJ),this}translate(J,Q,$){return iJ.makeTranslation(J,Q,$),this.applyMatrix4(iJ),this}scale(J,Q,$){return iJ.makeScale(J,Q,$),this.applyMatrix4(iJ),this}lookAt(J){return gZ.lookAt(J),gZ.updateMatrix(),this.applyMatrix4(gZ.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(y$).negate(),this.translate(y$.x,y$.y,y$.z),this}setFromPoints(J){let Q=this.getAttribute("position");if(Q===void 0){let $=[];for(let Z=0,G=J.length;Z<G;Z++){let K=J[Z];$.push(K.x,K.y,K.z||0)}this.setAttribute("position",new WJ($,3))}else{let $=Math.min(J.length,Q.count);for(let Z=0;Z<$;Z++){let G=J[Z];Q.setXYZ(Z,G.x,G.y,G.z||0)}if(J.length>Q.count)c0("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.");Q.needsUpdate=!0}return this}computeBoundingBox(){if(this.boundingBox===null)this.boundingBox=new WQ;let J=this.attributes.position,Q=this.morphAttributes.position;if(J&&J.isGLBufferAttribute){n0("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new n(-1/0,-1/0,-1/0),new n(1/0,1/0,1/0));return}if(J!==void 0){if(this.boundingBox.setFromBufferAttribute(J),Q)for(let $=0,Z=Q.length;$<Z;$++){let G=Q[$];if(dJ.setFromBufferAttribute(G),this.morphTargetsRelative)wJ.addVectors(this.boundingBox.min,dJ.min),this.boundingBox.expandByPoint(wJ),wJ.addVectors(this.boundingBox.max,dJ.max),this.boundingBox.expandByPoint(wJ);else this.boundingBox.expandByPoint(dJ.min),this.boundingBox.expandByPoint(dJ.max)}}else this.boundingBox.makeEmpty();if(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))n0('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){if(this.boundingSphere===null)this.boundingSphere=new jQ;let J=this.attributes.position,Q=this.morphAttributes.position;if(J&&J.isGLBufferAttribute){n0("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new n,1/0);return}if(J){let $=this.boundingSphere.center;if(dJ.setFromBufferAttribute(J),Q)for(let G=0,K=Q.length;G<K;G++){let W=Q[G];if(E9.setFromBufferAttribute(W),this.morphTargetsRelative)wJ.addVectors(dJ.min,E9.min),dJ.expandByPoint(wJ),wJ.addVectors(dJ.max,E9.max),dJ.expandByPoint(wJ);else dJ.expandByPoint(E9.min),dJ.expandByPoint(E9.max)}dJ.getCenter($);let Z=0;for(let G=0,K=J.count;G<K;G++)wJ.fromBufferAttribute(J,G),Z=Math.max(Z,$.distanceToSquared(wJ));if(Q)for(let G=0,K=Q.length;G<K;G++){let W=Q[G],H=this.morphTargetsRelative;for(let F=0,Y=W.count;F<Y;F++){if(wJ.fromBufferAttribute(W,F),H)y$.fromBufferAttribute(J,F),wJ.add(y$);Z=Math.max(Z,$.distanceToSquared(wJ))}}if(this.boundingSphere.radius=Math.sqrt(Z),isNaN(this.boundingSphere.radius))n0('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let J=this.index,Q=this.attributes;if(J===null||Q.position===void 0||Q.normal===void 0||Q.uv===void 0){n0("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let{position:$,normal:Z,uv:G}=Q,K=this.getAttribute("tangent");if(K===void 0||K.count!==$.count)K=new pJ(new Float32Array(4*$.count),4),this.setAttribute("tangent",K);let W=[],H=[];for(let h=0;h<$.count;h++)W[h]=new n,H[h]=new n;let F=new n,Y=new n,X=new n,E=new P0,U=new P0,D=new P0,q=new n,M=new n;function L(h,N,R){F.fromBufferAttribute($,h),Y.fromBufferAttribute($,N),X.fromBufferAttribute($,R),E.fromBufferAttribute(G,h),U.fromBufferAttribute(G,N),D.fromBufferAttribute(G,R),Y.sub(F),X.sub(F),U.sub(E),D.sub(E);let g=1/(U.x*D.y-D.x*U.y);if(!isFinite(g))return;q.copy(Y).multiplyScalar(D.y).addScaledVector(X,-U.y).multiplyScalar(g),M.copy(X).multiplyScalar(U.x).addScaledVector(Y,-D.x).multiplyScalar(g),W[h].add(q),W[N].add(q),W[R].add(q),H[h].add(M),H[N].add(M),H[R].add(M)}let O=this.groups;if(O.length===0)O=[{start:0,count:J.count}];for(let h=0,N=O.length;h<N;++h){let R=O[h],g=R.start,f=R.count;for(let b=g,x=g+f;b<x;b+=3)L(J.getX(b+0),J.getX(b+1),J.getX(b+2))}let z=new n,T=new n,P=new n,w=new n;function v(h){P.fromBufferAttribute(Z,h),w.copy(P);let N=W[h];z.copy(N),z.sub(P.multiplyScalar(P.dot(N))).normalize(),T.crossVectors(w,N);let g=T.dot(H[h])<0?-1:1;K.setXYZW(h,z.x,z.y,z.z,g)}for(let h=0,N=O.length;h<N;++h){let R=O[h],g=R.start,f=R.count;for(let b=g,x=g+f;b<x;b+=3)v(J.getX(b+0)),v(J.getX(b+1)),v(J.getX(b+2))}this._transformed=!0}computeVertexNormals(){let J=this.index,Q=this.getAttribute("position");if(Q!==void 0){let $=this.getAttribute("normal");if($===void 0||$.count!==Q.count)$=new pJ(new Float32Array(Q.count*3),3),this.setAttribute("normal",$);else for(let E=0,U=$.count;E<U;E++)$.setXYZ(E,0,0,0);let Z=new n,G=new n,K=new n,W=new n,H=new n,F=new n,Y=new n,X=new n;if(J)for(let E=0,U=J.count;E<U;E+=3){let D=J.getX(E+0),q=J.getX(E+1),M=J.getX(E+2);Z.fromBufferAttribute(Q,D),G.fromBufferAttribute(Q,q),K.fromBufferAttribute(Q,M),Y.subVectors(K,G),X.subVectors(Z,G),Y.cross(X),W.fromBufferAttribute($,D),H.fromBufferAttribute($,q),F.fromBufferAttribute($,M),W.add(Y),H.add(Y),F.add(Y),$.setXYZ(D,W.x,W.y,W.z),$.setXYZ(q,H.x,H.y,H.z),$.setXYZ(M,F.x,F.y,F.z)}else for(let E=0,U=Q.count;E<U;E+=3)Z.fromBufferAttribute(Q,E+0),G.fromBufferAttribute(Q,E+1),K.fromBufferAttribute(Q,E+2),Y.subVectors(K,G),X.subVectors(Z,G),Y.cross(X),$.setXYZ(E+0,Y.x,Y.y,Y.z),$.setXYZ(E+1,Y.x,Y.y,Y.z),$.setXYZ(E+2,Y.x,Y.y,Y.z);this.normalizeNormals(),$.needsUpdate=!0}}normalizeNormals(){let J=this.attributes.normal;for(let Q=0,$=J.count;Q<$;Q++)wJ.fromBufferAttribute(J,Q),wJ.normalize(),J.setXYZ(Q,wJ.x,wJ.y,wJ.z)}toNonIndexed(){function J(W,H){let{array:F,itemSize:Y,normalized:X}=W,E=new F.constructor(H.length*Y),U=0,D=0;for(let q=0,M=H.length;q<M;q++){if(W.isInterleavedBufferAttribute)U=H[q]*W.data.stride+W.offset;else U=H[q]*Y;for(let L=0;L<Y;L++)E[D++]=F[U++]}return new pJ(E,Y,X)}if(this.index===null)return c0("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let Q=new AJ,$=this.index.array,Z=this.attributes;for(let W in Z){let H=Z[W],F=J(H,$);Q.setAttribute(W,F)}let G=this.morphAttributes;for(let W in G){let H=[],F=G[W];for(let Y=0,X=F.length;Y<X;Y++){let E=F[Y],U=J(E,$);H.push(U)}Q.morphAttributes[W]=H}Q.morphTargetsRelative=this.morphTargetsRelative;let K=this.groups;for(let W=0,H=K.length;W<H;W++){let F=K[W];Q.addGroup(F.start,F.count,F.materialIndex)}return Q}toJSON(){let J={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(J.uuid=this.uuid,J.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,J.name=this.name,Object.keys(this.userData).length>0)J.userData=this.userData;if(this.parameters!==void 0&&this._transformed!==!0){let H=this.parameters;for(let F in H)if(H[F]!==void 0)J[F]=H[F];return J}J.data={attributes:{}};let Q=this.index;if(Q!==null)J.data.index={type:Q.array.constructor.name,array:Array.prototype.slice.call(Q.array)};let $=this.attributes;for(let H in $){let F=$[H];J.data.attributes[H]=F.toJSON(J.data)}let Z={},G=!1;for(let H in this.morphAttributes){let F=this.morphAttributes[H],Y=[];for(let X=0,E=F.length;X<E;X++){let U=F[X];Y.push(U.toJSON(J.data))}if(Y.length>0)Z[H]=Y,G=!0}if(G)J.data.morphAttributes=Z,J.data.morphTargetsRelative=this.morphTargetsRelative;let K=this.groups;if(K.length>0)J.data.groups=JSON.parse(JSON.stringify(K));let W=this.boundingSphere;if(W!==null)J.data.boundingSphere=W.toJSON();return J}clone(){return new this.constructor().copy(this)}copy(J){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let Q={};this.name=J.name;let $=J.index;if($!==null)this.setIndex($.clone());let Z=J.attributes;for(let F in Z){let Y=Z[F];this.setAttribute(F,Y.clone(Q))}let G=J.morphAttributes;for(let F in G){let Y=[],X=G[F];for(let E=0,U=X.length;E<U;E++)Y.push(X[E].clone(Q));this.morphAttributes[F]=Y}this.morphTargetsRelative=J.morphTargetsRelative;let K=J.groups;for(let F=0,Y=K.length;F<Y;F++){let X=K[F];this.addGroup(X.start,X.count,X.materialIndex)}let W=J.boundingBox;if(W!==null)this.boundingBox=W.clone();let H=J.boundingSphere;if(H!==null)this.boundingSphere=H.clone();return this.drawRange.start=J.drawRange.start,this.drawRange.count=J.drawRange.count,this.userData=J.userData,this._transformed=J._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}var pZ=new n,iH=new n,oH=new s0;class EQ{constructor(J=new n(1,0,0),Q=0){this.isPlane=!0,this.normal=J,this.constant=Q}set(J,Q){return this.normal.copy(J),this.constant=Q,this}setComponents(J,Q,$,Z){return this.normal.set(J,Q,$),this.constant=Z,this}setFromNormalAndCoplanarPoint(J,Q){return this.normal.copy(J),this.constant=-Q.dot(this.normal),this}setFromCoplanarPoints(J,Q,$){let Z=pZ.subVectors($,Q).cross(iH.subVectors(J,Q)).normalize();return this.setFromNormalAndCoplanarPoint(Z,J),this}copy(J){return this.normal.copy(J.normal),this.constant=J.constant,this}normalize(){let J=1/this.normal.length();return this.normal.multiplyScalar(J),this.constant*=J,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(J){return this.normal.dot(J)+this.constant}distanceToSphere(J){return this.distanceToPoint(J.center)-J.radius}projectPoint(J,Q){return Q.copy(J).addScaledVector(this.normal,-this.distanceToPoint(J))}intersectLine(J,Q,$=!0){let Z=J.delta(pZ),G=this.normal.dot(Z);if(G===0){if(this.distanceToPoint(J.start)===0)return Q.copy(J.start);return null}let K=-(J.start.dot(this.normal)+this.constant)/G;if($===!0&&(K<0||K>1))return null;return Q.copy(J.start).addScaledVector(Z,K)}intersectsLine(J){let Q=this.distanceToPoint(J.start),$=this.distanceToPoint(J.end);return Q<0&&$>0||$<0&&Q>0}intersectsBox(J){return J.intersectsPlane(this)}intersectsSphere(J){return J.intersectsPlane(this)}coplanarPoint(J){return J.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(J,Q){let $=Q||oH.getNormalMatrix(J),Z=this.coplanarPoint(pZ).applyMatrix4(J),G=this.normal.applyMatrix3($).normalize();return this.constant=-Z.dot(G),this}translate(J){return this.constant-=J.dot(this.normal),this}equals(J){return J.normal.equals(this.normal)&&J.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(J){return this.normal.fromArray(J.normal),this.constant=J.constant,this}}var aH=0;class vQ extends SQ{constructor(){super();this.isMaterial=!0,Object.defineProperty(this,"id",{value:aH++}),this.uuid=i$(),this.name="",this.type="Material",this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new i0(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=7680,this.stencilZFail=7680,this.stencilZPass=7680,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(J){if(this._alphaTest>0!==J>0)this.version++;this._alphaTest=J}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(J){if(J===void 0)return;for(let Q in J){let $=J[Q];if($===void 0){c0(`Material: parameter '${Q}' has value of undefined.`);continue}let Z=this[Q];if(Z===void 0){c0(`Material: '${Q}' is not a property of THREE.${this.type}.`);continue}if(Z&&Z.isColor)Z.set($);else if(Z&&Z.isVector2&&($&&$.isVector2)||Z&&Z.isEuler&&($&&$.isEuler)||Z&&Z.isVector3&&($&&$.isVector3))Z.copy($);else this[Q]=$}}toJSON(J){let Q=J===void 0||typeof J==="string";if(Q)J={textures:{},images:{}};let $={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};if($.uuid=this.uuid,$.type=this.type,$.blending=this.blending,$.side=this.side,$.shadowSide=this.shadowSide,$.vertexColors=this.vertexColors,$.opacity=this.opacity,$.transparent=this.transparent,$.blendSrc=this.blendSrc,$.blendDst=this.blendDst,$.blendEquation=this.blendEquation,$.blendSrcAlpha=this.blendSrcAlpha,$.blendDstAlpha=this.blendDstAlpha,$.blendEquationAlpha=this.blendEquationAlpha,$.blendColor=this.blendColor.getHex(),$.blendAlpha=this.blendAlpha,$.depthFunc=this.depthFunc,$.depthTest=this.depthTest,$.depthWrite=this.depthWrite,$.colorWrite=this.colorWrite,$.clipIntersection=this.clipIntersection,$.clipShadows=this.clipShadows,$.stencilWriteMask=this.stencilWriteMask,$.stencilFunc=this.stencilFunc,$.stencilRef=this.stencilRef,$.stencilFuncMask=this.stencilFuncMask,$.stencilFail=this.stencilFail,$.stencilZFail=this.stencilZFail,$.stencilZPass=this.stencilZPass,$.stencilWrite=this.stencilWrite,$.polygonOffset=this.polygonOffset,$.polygonOffsetFactor=this.polygonOffsetFactor,$.polygonOffsetUnits=this.polygonOffsetUnits,$.dithering=this.dithering,$.alphaTest=this.alphaTest,$.alphaHash=this.alphaHash,$.alphaToCoverage=this.alphaToCoverage,$.premultipliedAlpha=this.premultipliedAlpha,$.forceSinglePass=this.forceSinglePass,$.allowOverride=this.allowOverride,$.visible=this.visible,$.toneMapped=this.toneMapped,$.name=this.name,this.color&&this.color.isColor)$.color=this.color.getHex();if(this.roughness!==void 0)$.roughness=this.roughness;if(this.metalness!==void 0)$.metalness=this.metalness;if(this.sheen!==void 0)$.sheen=this.sheen;if(this.sheenColor&&this.sheenColor.isColor)$.sheenColor=this.sheenColor.getHex();if(this.sheenRoughness!==void 0)$.sheenRoughness=this.sheenRoughness;if(this.emissive&&this.emissive.isColor)$.emissive=this.emissive.getHex();if(this.emissiveIntensity!==void 0)$.emissiveIntensity=this.emissiveIntensity;if(this.specular&&this.specular.isColor)$.specular=this.specular.getHex();if(this.specularIntensity!==void 0)$.specularIntensity=this.specularIntensity;if(this.specularColor&&this.specularColor.isColor)$.specularColor=this.specularColor.getHex();if(this.shininess!==void 0)$.shininess=this.shininess;if(this.clearcoat!==void 0)$.clearcoat=this.clearcoat;if(this.clearcoatRoughness!==void 0)$.clearcoatRoughness=this.clearcoatRoughness;if(this.clearcoatMap&&this.clearcoatMap.isTexture)$.clearcoatMap=this.clearcoatMap.toJSON(J).uuid;if(this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture)$.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(J).uuid;if(this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture)$.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(J).uuid,$.clearcoatNormalScale=this.clearcoatNormalScale.toArray();if(this.sheenColorMap&&this.sheenColorMap.isTexture)$.sheenColorMap=this.sheenColorMap.toJSON(J).uuid;if(this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture)$.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(J).uuid;if(this.dispersion!==void 0)$.dispersion=this.dispersion;if(this.retroreflectivity!==void 0)$.retroreflectivity=this.retroreflectivity;if(this.iridescence!==void 0)$.iridescence=this.iridescence;if(this.iridescenceIOR!==void 0)$.iridescenceIOR=this.iridescenceIOR;if(this.iridescenceThicknessRange!==void 0)$.iridescenceThicknessRange=this.iridescenceThicknessRange;if(this.iridescenceMap&&this.iridescenceMap.isTexture)$.iridescenceMap=this.iridescenceMap.toJSON(J).uuid;if(this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture)$.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(J).uuid;if(this.anisotropy!==void 0)$.anisotropy=this.anisotropy;if(this.anisotropyRotation!==void 0)$.anisotropyRotation=this.anisotropyRotation;if(this.anisotropyMap&&this.anisotropyMap.isTexture)$.anisotropyMap=this.anisotropyMap.toJSON(J).uuid;if(this.map&&this.map.isTexture)$.map=this.map.toJSON(J).uuid;if(this.matcap&&this.matcap.isTexture)$.matcap=this.matcap.toJSON(J).uuid;if(this.alphaMap&&this.alphaMap.isTexture)$.alphaMap=this.alphaMap.toJSON(J).uuid;if(this.lightMap&&this.lightMap.isTexture)$.lightMap=this.lightMap.toJSON(J).uuid,$.lightMapIntensity=this.lightMapIntensity;if(this.aoMap&&this.aoMap.isTexture)$.aoMap=this.aoMap.toJSON(J).uuid,$.aoMapIntensity=this.aoMapIntensity;if(this.bumpMap&&this.bumpMap.isTexture)$.bumpMap=this.bumpMap.toJSON(J).uuid,$.bumpScale=this.bumpScale;if(this.normalMap&&this.normalMap.isTexture)$.normalMap=this.normalMap.toJSON(J).uuid,$.normalMapType=this.normalMapType,$.normalScale=this.normalScale.toArray();if(this.displacementMap&&this.displacementMap.isTexture)$.displacementMap=this.displacementMap.toJSON(J).uuid,$.displacementScale=this.displacementScale,$.displacementBias=this.displacementBias;if(this.roughnessMap&&this.roughnessMap.isTexture)$.roughnessMap=this.roughnessMap.toJSON(J).uuid;if(this.metalnessMap&&this.metalnessMap.isTexture)$.metalnessMap=this.metalnessMap.toJSON(J).uuid;if(this.emissiveMap&&this.emissiveMap.isTexture)$.emissiveMap=this.emissiveMap.toJSON(J).uuid;if(this.specularMap&&this.specularMap.isTexture)$.specularMap=this.specularMap.toJSON(J).uuid;if(this.specularIntensityMap&&this.specularIntensityMap.isTexture)$.specularIntensityMap=this.specularIntensityMap.toJSON(J).uuid;if(this.specularColorMap&&this.specularColorMap.isTexture)$.specularColorMap=this.specularColorMap.toJSON(J).uuid;if(this.envMap&&this.envMap.isTexture){if($.envMap=this.envMap.toJSON(J).uuid,this.combine!==void 0)$.combine=this.combine}if(this.envMapRotation!==void 0)$.envMapRotation=this.envMapRotation.toArray();if(this.envMapIntensity!==void 0)$.envMapIntensity=this.envMapIntensity;if(this.reflectivity!==void 0)$.reflectivity=this.reflectivity;if(this.refractionRatio!==void 0)$.refractionRatio=this.refractionRatio;if(this.gradientMap&&this.gradientMap.isTexture)$.gradientMap=this.gradientMap.toJSON(J).uuid;if(this.transmission!==void 0)$.transmission=this.transmission;if(this.transmissionMap&&this.transmissionMap.isTexture)$.transmissionMap=this.transmissionMap.toJSON(J).uuid;if(this.thickness!==void 0)$.thickness=this.thickness;if(this.thicknessMap&&this.thicknessMap.isTexture)$.thicknessMap=this.thicknessMap.toJSON(J).uuid;if(this.attenuationDistance!==void 0)$.attenuationDistance=this.attenuationDistance;if(this.attenuationColor!==void 0)$.attenuationColor=this.attenuationColor.getHex();if(this.size!==void 0)$.size=this.size;if(this.sizeAttenuation!==void 0)$.sizeAttenuation=this.sizeAttenuation;if(Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0)$.clippingPlanes=this.clippingPlanes.map((G)=>G.toJSON());if(this.rotation!==void 0)$.rotation=this.rotation;if(this.depthPacking!==void 0)$.depthPacking=this.depthPacking;if(this.linewidth!==void 0)$.linewidth=this.linewidth;if(this.linecap!==void 0)$.linecap=this.linecap;if(this.linejoin!==void 0)$.linejoin=this.linejoin;if(this.dashSize!==void 0)$.dashSize=this.dashSize;if(this.gapSize!==void 0)$.gapSize=this.gapSize;if(this.scale!==void 0)$.scale=this.scale;if(this.wireframe!==void 0)$.wireframe=this.wireframe;if(this.wireframeLinewidth!==void 0)$.wireframeLinewidth=this.wireframeLinewidth;if(this.wireframeLinecap!==void 0)$.wireframeLinecap=this.wireframeLinecap;if(this.wireframeLinejoin!==void 0)$.wireframeLinejoin=this.wireframeLinejoin;if(this.flatShading!==void 0)$.flatShading=this.flatShading;if(this.fog!==void 0)$.fog=this.fog;if(Object.keys(this.userData).length>0)$.userData=this.userData;function Z(G){let K=[];for(let W in G){let H=G[W];delete H.metadata,K.push(H)}return K}if(Q){let G=Z(J.textures),K=Z(J.images);if(G.length>0)$.textures=G;if(K.length>0)$.images=K}return $}fromJSON(J,Q){if(J.uuid!==void 0)this.uuid=J.uuid;if(J.name!==void 0)this.name=J.name;if(J.color!==void 0&&this.color!==void 0)this.color.setHex(J.color);if(J.roughness!==void 0)this.roughness=J.roughness;if(J.metalness!==void 0)this.metalness=J.metalness;if(J.sheen!==void 0)this.sheen=J.sheen;if(J.sheenColor!==void 0)this.sheenColor=new i0().setHex(J.sheenColor);if(J.sheenRoughness!==void 0)this.sheenRoughness=J.sheenRoughness;if(J.emissive!==void 0&&this.emissive!==void 0)this.emissive.setHex(J.emissive);if(J.specular!==void 0&&this.specular!==void 0)this.specular.setHex(J.specular);if(J.specularIntensity!==void 0)this.specularIntensity=J.specularIntensity;if(J.specularColor!==void 0&&this.specularColor!==void 0)this.specularColor.setHex(J.specularColor);if(J.shininess!==void 0)this.shininess=J.shininess;if(J.clearcoat!==void 0)this.clearcoat=J.clearcoat;if(J.clearcoatRoughness!==void 0)this.clearcoatRoughness=J.clearcoatRoughness;if(J.dispersion!==void 0)this.dispersion=J.dispersion;if(J.retroreflectivity!==void 0)this.retroreflectivity=J.retroreflectivity;if(J.iridescence!==void 0)this.iridescence=J.iridescence;if(J.iridescenceIOR!==void 0)this.iridescenceIOR=J.iridescenceIOR;if(J.iridescenceThicknessRange!==void 0)this.iridescenceThicknessRange=J.iridescenceThicknessRange;if(J.transmission!==void 0)this.transmission=J.transmission;if(J.thickness!==void 0)this.thickness=J.thickness;if(J.attenuationDistance!==void 0)this.attenuationDistance=J.attenuationDistance;if(J.attenuationColor!==void 0&&this.attenuationColor!==void 0)this.attenuationColor.setHex(J.attenuationColor);if(J.anisotropy!==void 0)this.anisotropy=J.anisotropy;if(J.anisotropyRotation!==void 0)this.anisotropyRotation=J.anisotropyRotation;if(J.fog!==void 0)this.fog=J.fog;if(J.flatShading!==void 0)this.flatShading=J.flatShading;if(J.blending!==void 0)this.blending=J.blending;if(J.combine!==void 0)this.combine=J.combine;if(J.side!==void 0)this.side=J.side;if(J.shadowSide!==void 0)this.shadowSide=J.shadowSide;if(J.opacity!==void 0)this.opacity=J.opacity;if(J.transparent!==void 0)this.transparent=J.transparent;if(J.alphaTest!==void 0)this.alphaTest=J.alphaTest;if(J.alphaHash!==void 0)this.alphaHash=J.alphaHash;if(J.depthFunc!==void 0)this.depthFunc=J.depthFunc;if(J.depthTest!==void 0)this.depthTest=J.depthTest;if(J.depthWrite!==void 0)this.depthWrite=J.depthWrite;if(J.colorWrite!==void 0)this.colorWrite=J.colorWrite;if(J.clippingPlanes!==void 0)this.clippingPlanes=J.clippingPlanes.map(($)=>new EQ().fromJSON($));if(J.clipIntersection!==void 0)this.clipIntersection=J.clipIntersection;if(J.clipShadows!==void 0)this.clipShadows=J.clipShadows;if(J.depthPacking!==void 0)this.depthPacking=J.depthPacking;if(J.blendSrc!==void 0)this.blendSrc=J.blendSrc;if(J.blendDst!==void 0)this.blendDst=J.blendDst;if(J.blendEquation!==void 0)this.blendEquation=J.blendEquation;if(J.blendSrcAlpha!==void 0)this.blendSrcAlpha=J.blendSrcAlpha;if(J.blendDstAlpha!==void 0)this.blendDstAlpha=J.blendDstAlpha;if(J.blendEquationAlpha!==void 0)this.blendEquationAlpha=J.blendEquationAlpha;if(J.blendColor!==void 0&&this.blendColor!==void 0)this.blendColor.setHex(J.blendColor);if(J.blendAlpha!==void 0)this.blendAlpha=J.blendAlpha;if(J.stencilWriteMask!==void 0)this.stencilWriteMask=J.stencilWriteMask;if(J.stencilFunc!==void 0)this.stencilFunc=J.stencilFunc;if(J.stencilRef!==void 0)this.stencilRef=J.stencilRef;if(J.stencilFuncMask!==void 0)this.stencilFuncMask=J.stencilFuncMask;if(J.stencilFail!==void 0)this.stencilFail=J.stencilFail;if(J.stencilZFail!==void 0)this.stencilZFail=J.stencilZFail;if(J.stencilZPass!==void 0)this.stencilZPass=J.stencilZPass;if(J.stencilWrite!==void 0)this.stencilWrite=J.stencilWrite;if(J.wireframe!==void 0)this.wireframe=J.wireframe;if(J.wireframeLinewidth!==void 0)this.wireframeLinewidth=J.wireframeLinewidth;if(J.wireframeLinecap!==void 0)this.wireframeLinecap=J.wireframeLinecap;if(J.wireframeLinejoin!==void 0)this.wireframeLinejoin=J.wireframeLinejoin;if(J.rotation!==void 0)this.rotation=J.rotation;if(J.linewidth!==void 0)this.linewidth=J.linewidth;if(J.linecap!==void 0)this.linecap=J.linecap;if(J.linejoin!==void 0)this.linejoin=J.linejoin;if(J.dashSize!==void 0)this.dashSize=J.dashSize;if(J.gapSize!==void 0)this.gapSize=J.gapSize;if(J.scale!==void 0)this.scale=J.scale;if(J.polygonOffset!==void 0)this.polygonOffset=J.polygonOffset;if(J.polygonOffsetFactor!==void 0)this.polygonOffsetFactor=J.polygonOffsetFactor;if(J.polygonOffsetUnits!==void 0)this.polygonOffsetUnits=J.polygonOffsetUnits;if(J.dithering!==void 0)this.dithering=J.dithering;if(J.alphaToCoverage!==void 0)this.alphaToCoverage=J.alphaToCoverage;if(J.premultipliedAlpha!==void 0)this.premultipliedAlpha=J.premultipliedAlpha;if(J.forceSinglePass!==void 0)this.forceSinglePass=J.forceSinglePass;if(J.allowOverride!==void 0)this.allowOverride=J.allowOverride;if(J.visible!==void 0)this.visible=J.visible;if(J.toneMapped!==void 0)this.toneMapped=J.toneMapped;if(J.userData!==void 0)this.userData=J.userData;if(J.vertexColors!==void 0)if(typeof J.vertexColors==="number")this.vertexColors=J.vertexColors>0;else this.vertexColors=J.vertexColors;if(J.size!==void 0)this.size=J.size;if(J.sizeAttenuation!==void 0)this.sizeAttenuation=J.sizeAttenuation;if(J.map!==void 0)this.map=Q[J.map]||null;if(J.matcap!==void 0)this.matcap=Q[J.matcap]||null;if(J.alphaMap!==void 0)this.alphaMap=Q[J.alphaMap]||null;if(J.bumpMap!==void 0)this.bumpMap=Q[J.bumpMap]||null;if(J.bumpScale!==void 0)this.bumpScale=J.bumpScale;if(J.normalMap!==void 0)this.normalMap=Q[J.normalMap]||null;if(J.normalMapType!==void 0)this.normalMapType=J.normalMapType;if(J.normalScale!==void 0){let $=J.normalScale;if(Array.isArray($)===!1)$=[$,$];this.normalScale=new P0().fromArray($)}if(J.displacementMap!==void 0)this.displacementMap=Q[J.displacementMap]||null;if(J.displacementScale!==void 0)this.displacementScale=J.displacementScale;if(J.displacementBias!==void 0)this.displacementBias=J.displacementBias;if(J.roughnessMap!==void 0)this.roughnessMap=Q[J.roughnessMap]||null;if(J.metalnessMap!==void 0)this.metalnessMap=Q[J.metalnessMap]||null;if(J.emissiveMap!==void 0)this.emissiveMap=Q[J.emissiveMap]||null;if(J.emissiveIntensity!==void 0)this.emissiveIntensity=J.emissiveIntensity;if(J.specularMap!==void 0)this.specularMap=Q[J.specularMap]||null;if(J.specularIntensityMap!==void 0)this.specularIntensityMap=Q[J.specularIntensityMap]||null;if(J.specularColorMap!==void 0)this.specularColorMap=Q[J.specularColorMap]||null;if(J.envMap!==void 0)this.envMap=Q[J.envMap]||null;if(J.envMapRotation!==void 0)this.envMapRotation.fromArray(J.envMapRotation);if(J.envMapIntensity!==void 0)this.envMapIntensity=J.envMapIntensity;if(J.reflectivity!==void 0)this.reflectivity=J.reflectivity;if(J.refractionRatio!==void 0)this.refractionRatio=J.refractionRatio;if(J.lightMap!==void 0)this.lightMap=Q[J.lightMap]||null;if(J.lightMapIntensity!==void 0)this.lightMapIntensity=J.lightMapIntensity;if(J.aoMap!==void 0)this.aoMap=Q[J.aoMap]||null;if(J.aoMapIntensity!==void 0)this.aoMapIntensity=J.aoMapIntensity;if(J.gradientMap!==void 0)this.gradientMap=Q[J.gradientMap]||null;if(J.clearcoatMap!==void 0)this.clearcoatMap=Q[J.clearcoatMap]||null;if(J.clearcoatRoughnessMap!==void 0)this.clearcoatRoughnessMap=Q[J.clearcoatRoughnessMap]||null;if(J.clearcoatNormalMap!==void 0)this.clearcoatNormalMap=Q[J.clearcoatNormalMap]||null;if(J.clearcoatNormalScale!==void 0)this.clearcoatNormalScale=new P0().fromArray(J.clearcoatNormalScale);if(J.iridescenceMap!==void 0)this.iridescenceMap=Q[J.iridescenceMap]||null;if(J.iridescenceThicknessMap!==void 0)this.iridescenceThicknessMap=Q[J.iridescenceThicknessMap]||null;if(J.transmissionMap!==void 0)this.transmissionMap=Q[J.transmissionMap]||null;if(J.thicknessMap!==void 0)this.thicknessMap=Q[J.thicknessMap]||null;if(J.anisotropyMap!==void 0)this.anisotropyMap=Q[J.anisotropyMap]||null;if(J.sheenColorMap!==void 0)this.sheenColorMap=Q[J.sheenColorMap]||null;if(J.sheenRoughnessMap!==void 0)this.sheenRoughnessMap=Q[J.sheenRoughnessMap]||null;return this}clone(){return new this.constructor().copy(this)}copy(J){this.name=J.name,this.blending=J.blending,this.side=J.side,this.vertexColors=J.vertexColors,this.opacity=J.opacity,this.transparent=J.transparent,this.blendSrc=J.blendSrc,this.blendDst=J.blendDst,this.blendEquation=J.blendEquation,this.blendSrcAlpha=J.blendSrcAlpha,this.blendDstAlpha=J.blendDstAlpha,this.blendEquationAlpha=J.blendEquationAlpha,this.blendColor.copy(J.blendColor),this.blendAlpha=J.blendAlpha,this.depthFunc=J.depthFunc,this.depthTest=J.depthTest,this.depthWrite=J.depthWrite,this.stencilWriteMask=J.stencilWriteMask,this.stencilFunc=J.stencilFunc,this.stencilRef=J.stencilRef,this.stencilFuncMask=J.stencilFuncMask,this.stencilFail=J.stencilFail,this.stencilZFail=J.stencilZFail,this.stencilZPass=J.stencilZPass,this.stencilWrite=J.stencilWrite;let Q=J.clippingPlanes,$=null;if(Q!==null){let Z=Q.length;$=Array(Z);for(let G=0;G!==Z;++G)$[G]=Q[G].clone()}return this.clippingPlanes=$,this.clipIntersection=J.clipIntersection,this.clipShadows=J.clipShadows,this.shadowSide=J.shadowSide,this.colorWrite=J.colorWrite,this.precision=J.precision,this.polygonOffset=J.polygonOffset,this.polygonOffsetFactor=J.polygonOffsetFactor,this.polygonOffsetUnits=J.polygonOffsetUnits,this.dithering=J.dithering,this.alphaTest=J.alphaTest,this.alphaHash=J.alphaHash,this.alphaToCoverage=J.alphaToCoverage,this.premultipliedAlpha=J.premultipliedAlpha,this.forceSinglePass=J.forceSinglePass,this.allowOverride=J.allowOverride,this.visible=J.visible,this.toneMapped=J.toneMapped,this.userData=JSON.parse(JSON.stringify(J.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(J){if(J===!0)this.version++}}var AQ=new n,lZ=new n,G8=new n,K8=new n;class t6{constructor(J=new n,Q=new n(0,0,-1)){this.origin=J,this.direction=Q}set(J,Q){return this.origin.copy(J),this.direction.copy(Q),this}copy(J){return this.origin.copy(J.origin),this.direction.copy(J.direction),this}at(J,Q){return Q.copy(this.origin).addScaledVector(this.direction,J)}lookAt(J){return this.direction.copy(J).sub(this.origin).normalize(),this}recast(J){return this.origin.copy(this.at(J,AQ)),this}closestPointToPoint(J,Q){Q.subVectors(J,this.origin);let $=Q.dot(this.direction);if($<0)return Q.copy(this.origin);return Q.copy(this.origin).addScaledVector(this.direction,$)}distanceToPoint(J){return Math.sqrt(this.distanceSqToPoint(J))}distanceSqToPoint(J){let Q=AQ.subVectors(J,this.origin).dot(this.direction);if(Q<0)return this.origin.distanceToSquared(J);return AQ.copy(this.origin).addScaledVector(this.direction,Q),AQ.distanceToSquared(J)}distanceSqToSegment(J,Q,$,Z){lZ.copy(J).add(Q).multiplyScalar(0.5),G8.copy(Q).sub(J).normalize(),K8.copy(this.origin).sub(lZ);let G=J.distanceTo(Q)*0.5,K=-this.direction.dot(G8),W=K8.dot(this.direction),H=-K8.dot(G8),F=K8.lengthSq(),Y=Math.abs(1-K*K),X,E,U,D;if(Y>0)if(X=K*H-W,E=K*W-H,D=G*Y,X>=0)if(E>=-D)if(E<=D){let q=1/Y;X*=q,E*=q,U=X*(X+K*E+2*W)+E*(K*X+E+2*H)+F}else E=G,X=Math.max(0,-(K*E+W)),U=-X*X+E*(E+2*H)+F;else E=-G,X=Math.max(0,-(K*E+W)),U=-X*X+E*(E+2*H)+F;else if(E<=-D)X=Math.max(0,-(-K*G+W)),E=X>0?-G:Math.min(Math.max(-G,-H),G),U=-X*X+E*(E+2*H)+F;else if(E<=D)X=0,E=Math.min(Math.max(-G,-H),G),U=E*(E+2*H)+F;else X=Math.max(0,-(K*G+W)),E=X>0?G:Math.min(Math.max(-G,-H),G),U=-X*X+E*(E+2*H)+F;else E=K>0?-G:G,X=Math.max(0,-(K*E+W)),U=-X*X+E*(E+2*H)+F;if($)$.copy(this.origin).addScaledVector(this.direction,X);if(Z)Z.copy(lZ).addScaledVector(G8,E);return U}intersectSphere(J,Q){if(J.radius<0)return null;AQ.subVectors(J.center,this.origin);let $=AQ.dot(this.direction),Z=AQ.dot(AQ)-$*$,G=J.radius*J.radius;if(Z>G)return null;let K=Math.sqrt(G-Z),W=$-K,H=$+K;if(H<0)return null;if(W<0)return this.at(H,Q);return this.at(W,Q)}intersectsSphere(J){if(J.radius<0)return!1;return this.distanceSqToPoint(J.center)<=J.radius*J.radius}distanceToPlane(J){let Q=J.normal.dot(this.direction);if(Q===0){if(J.distanceToPoint(this.origin)===0)return 0;return null}let $=-(this.origin.dot(J.normal)+J.constant)/Q;return $>=0?$:null}intersectPlane(J,Q){let $=this.distanceToPlane(J);if($===null)return null;return this.at($,Q)}intersectsPlane(J){let Q=J.distanceToPoint(this.origin);if(Q===0)return!0;if(J.normal.dot(this.direction)*Q<0)return!0;return!1}intersectBox(J,Q){let $,Z,G,K,W,H,F=1/this.direction.x,Y=1/this.direction.y,X=1/this.direction.z,E=this.origin;if(F>=0)$=(J.min.x-E.x)*F,Z=(J.max.x-E.x)*F;else $=(J.max.x-E.x)*F,Z=(J.min.x-E.x)*F;if(Y>=0)G=(J.min.y-E.y)*Y,K=(J.max.y-E.y)*Y;else G=(J.max.y-E.y)*Y,K=(J.min.y-E.y)*Y;if($>K||G>Z)return null;if(G>$||isNaN($))$=G;if(K<Z||isNaN(Z))Z=K;if(X>=0)W=(J.min.z-E.z)*X,H=(J.max.z-E.z)*X;else W=(J.max.z-E.z)*X,H=(J.min.z-E.z)*X;if($>H||W>Z)return null;if(W>$||$!==$)$=W;if(H<Z||Z!==Z)Z=H;if(Z<0)return null;return this.at($>=0?$:Z,Q)}intersectsBox(J){return this.intersectBox(J,AQ)!==null}intersectTriangle(J,Q,$,Z,G){let K=this.origin,W=this.direction,H=W.x,F=W.y,Y=W.z,X=J.x-K.x,E=J.y-K.y,U=J.z-K.z,D=Q.x-K.x,q=Q.y-K.y,M=Q.z-K.z,L=$.x-K.x,O=$.y-K.y,z=$.z-K.z,T=Math.abs(H),P=Math.abs(F),w=Math.abs(Y),v,h,N,R,g,f,b,x,j,m,a,c;if(T>=P&&T>=w)if(N=H,f=X,j=D,c=L,H>=0)v=F,h=Y,R=E,g=U,b=q,x=M,m=O,a=z;else v=Y,h=F,R=U,g=E,b=M,x=q,m=z,a=O;else if(P>=w)if(N=F,f=E,j=q,c=O,F>=0)v=Y,h=H,R=U,g=X,b=M,x=D,m=z,a=L;else v=H,h=Y,R=X,g=U,b=D,x=M,m=L,a=z;else if(N=Y,f=U,j=M,c=z,Y>=0)v=H,h=F,R=X,g=E,b=D,x=q,m=L,a=O;else v=F,h=H,R=E,g=X,b=q,x=D,m=O,a=L;if(N===0)return null;let p=v/N,V=h/N,k=1/N,A=R-p*f,S=g-V*f,l=b-p*j,$0=x-V*j,F0=m-p*c,s=a-V*c,r=F0*$0-s*l,K0=A*s-S*F0,I0=l*S-$0*A;if(Z){if(r<0||K0<0||I0<0)return null}else if((r<0||K0<0||I0<0)&&(r>0||K0>0||I0>0))return null;let v0=r+K0+I0;if(v0===0)return null;let k0=k*(r*f+K0*j+I0*c);if(v0>0?k0<0:k0>0)return null;return this.at(k0/v0,G)}applyMatrix4(J){return this.origin.applyMatrix4(J),this.direction.transformDirection(J),this}equals(J){return J.origin.equals(this.origin)&&J.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class g8 extends vQ{constructor(J){super();this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new i0(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new NQ,this.combine=0,this.reflectivity=1,this.refractionRatio=0.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(J)}copy(J){return super.copy(J),this.color.copy(J.color),this.map=J.map,this.lightMap=J.lightMap,this.lightMapIntensity=J.lightMapIntensity,this.aoMap=J.aoMap,this.aoMapIntensity=J.aoMapIntensity,this.specularMap=J.specularMap,this.alphaMap=J.alphaMap,this.envMap=J.envMap,this.envMapRotation.copy(J.envMapRotation),this.combine=J.combine,this.reflectivity=J.reflectivity,this.refractionRatio=J.refractionRatio,this.wireframe=J.wireframe,this.wireframeLinewidth=J.wireframeLinewidth,this.wireframeLinecap=J.wireframeLinecap,this.wireframeLinejoin=J.wireframeLinejoin,this.fog=J.fog,this}}var vG=new EJ,aQ=new t6,W8=new jQ,fG=new n,H8=new n,Y8=new n,F8=new n,mZ=new n,U8=new n,yG=new n,X8=new n;class VJ extends CJ{constructor(J=new AJ,Q=new g8){super();this.isMesh=!0,this.type="Mesh",this.geometry=J,this.material=Q,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(J,Q){if(super.copy(J,Q),J.morphTargetInfluences!==void 0)this.morphTargetInfluences=J.morphTargetInfluences.slice();if(J.morphTargetDictionary!==void 0)this.morphTargetDictionary=Object.assign({},J.morphTargetDictionary);return this.material=Array.isArray(J.material)?J.material.slice():J.material,this.geometry=J.geometry,this}updateMorphTargets(){let Q=this.geometry.morphAttributes,$=Object.keys(Q);if($.length>0){let Z=Q[$[0]];if(Z!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let G=0,K=Z.length;G<K;G++){let W=Z[G].name||String(G);this.morphTargetInfluences.push(0),this.morphTargetDictionary[W]=G}}}}getVertexPosition(J,Q){let $=this.geometry,Z=$.attributes.position,G=$.morphAttributes.position,K=$.morphTargetsRelative;Q.fromBufferAttribute(Z,J);let W=this.morphTargetInfluences;if(G&&W){U8.set(0,0,0);for(let H=0,F=G.length;H<F;H++){let Y=W[H],X=G[H];if(Y===0)continue;if(mZ.fromBufferAttribute(X,J),K)U8.addScaledVector(mZ,Y);else U8.addScaledVector(mZ.sub(Q),Y)}Q.add(U8)}return Q}intersectsFrustum(J){return J.intersectsObject(this)}raycast(J,Q){let $=this.geometry,Z=this.material,G=this.matrixWorld;if(Z===void 0)return;if($.boundingSphere===null)$.computeBoundingSphere();if(W8.copy($.boundingSphere),W8.applyMatrix4(G),aQ.copy(J.ray).recast(J.near),W8.containsPoint(aQ.origin)===!1){if(aQ.intersectSphere(W8,fG)===null)return;if(aQ.origin.distanceToSquared(fG)>(J.far-J.near)**2)return}if(vG.copy(G).invert(),aQ.copy(J.ray).applyMatrix4(vG),$.boundingBox!==null){if(aQ.intersectsBox($.boundingBox)===!1)return}this._computeIntersections(J,Q,aQ)}_computeIntersections(J,Q,$){let Z,G=this.geometry,K=this.material,W=G.index,H=G.attributes.position,F=G.attributes.uv,Y=G.attributes.uv1,X=G.attributes.normal,E=G.groups,U=G.drawRange;if(W!==null)if(Array.isArray(K))for(let D=0,q=E.length;D<q;D++){let M=E[D],L=K[M.materialIndex],O=Math.max(M.start,U.start),z=Math.min(W.count,Math.min(M.start+M.count,U.start+U.count));for(let T=O,P=z;T<P;T+=3){let w=W.getX(T),v=W.getX(T+1),h=W.getX(T+2);if(Z=E8(this,L,J,$,F,Y,X,w,v,h),Z)Z.faceIndex=Math.floor(T/3),Z.face.materialIndex=M.materialIndex,Q.push(Z)}}else{let D=Math.max(0,U.start),q=Math.min(W.count,U.start+U.count);for(let M=D,L=q;M<L;M+=3){let O=W.getX(M),z=W.getX(M+1),T=W.getX(M+2);if(Z=E8(this,K,J,$,F,Y,X,O,z,T),Z)Z.faceIndex=Math.floor(M/3),Q.push(Z)}}else if(H!==void 0)if(Array.isArray(K))for(let D=0,q=E.length;D<q;D++){let M=E[D],L=K[M.materialIndex],O=Math.max(M.start,U.start),z=Math.min(H.count,Math.min(M.start+M.count,U.start+U.count));for(let T=O,P=z;T<P;T+=3){let w=T,v=T+1,h=T+2;if(Z=E8(this,L,J,$,F,Y,X,w,v,h),Z)Z.faceIndex=Math.floor(T/3),Z.face.materialIndex=M.materialIndex,Q.push(Z)}}else{let D=Math.max(0,U.start),q=Math.min(H.count,U.start+U.count);for(let M=D,L=q;M<L;M+=3){let O=M,z=M+1,T=M+2;if(Z=E8(this,K,J,$,F,Y,X,O,z,T),Z)Z.faceIndex=Math.floor(M/3),Q.push(Z)}}}}function rH(J,Q,$,Z,G,K,W,H){let F;if(Q.side===1)F=Z.intersectTriangle(W,K,G,!0,H);else F=Z.intersectTriangle(G,K,W,Q.side===0,H);if(F===null)return null;X8.copy(H),X8.applyMatrix4(J.matrixWorld);let Y=$.ray.origin.distanceTo(X8);if(Y<$.near||Y>$.far)return null;return{distance:Y,point:X8.clone(),object:J}}function E8(J,Q,$,Z,G,K,W,H,F,Y){J.getVertexPosition(H,H8),J.getVertexPosition(F,Y8),J.getVertexPosition(Y,F8);let X=rH(J,Q,$,Z,H8,Y8,F8,yG);if(X){let E=new n;if(oJ.getBarycoord(yG,H8,Y8,F8,E),G)X.uv=oJ.getInterpolatedAttribute(G,H,F,Y,E,new P0);if(K)X.uv1=oJ.getInterpolatedAttribute(K,H,F,Y,E,new P0);if(W){if(X.normal=oJ.getInterpolatedAttribute(W,H,F,Y,E,new n),X.normal.dot(Z.direction)>0)X.normal.multiplyScalar(-1)}let U={a:H,b:F,c:Y,normal:new n,materialIndex:0};oJ.getNormal(H8,Y8,F8,U.normal),X.face=U,X.barycoord=E}return X}class p8 extends yJ{constructor(J=null,Q=1,$=1,Z,G,K,W,H,F=1003,Y=1003,X,E){super(null,K,W,H,F,Y,Z,G,X,E);this.isDataTexture=!0,this.image={data:J,width:Q,height:$},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class V9 extends pJ{constructor(J,Q,$,Z=1){super(J,Q,$);this.isInstancedBufferAttribute=!0,this.meshPerAttribute=Z}copy(J){return super.copy(J),this.meshPerAttribute=J.meshPerAttribute,this}toJSON(){let J=super.toJSON();return J.meshPerAttribute=this.meshPerAttribute,J.isInstancedBufferAttribute=!0,J}}var h$=new EJ,hG=new EJ,N8=[],bG=new WQ,tH=new EJ,N9=new VJ,D9=new jQ;class l8 extends VJ{constructor(J,Q,$){super(J,Q);this.isInstancedMesh=!0,this.instanceMatrix=new V9(new Float32Array($*16),16),this.instanceColor=null,this.morphTexture=null,this.count=$,this.boundingBox=null,this.boundingSphere=null;for(let Z=0;Z<$;Z++)this.setMatrixAt(Z,tH)}computeBoundingBox(){let J=this.geometry,Q=this.count;if(this.boundingBox===null)this.boundingBox=new WQ;if(J.boundingBox===null)J.computeBoundingBox();this.boundingBox.makeEmpty();for(let $=0;$<Q;$++)this.getMatrixAt($,h$),bG.copy(J.boundingBox).applyMatrix4(h$),this.boundingBox.union(bG)}computeBoundingSphere(){let J=this.geometry,Q=this.count;if(this.boundingSphere===null)this.boundingSphere=new jQ;if(J.boundingSphere===null)J.computeBoundingSphere();this.boundingSphere.makeEmpty();for(let $=0;$<Q;$++)this.getMatrixAt($,h$),D9.copy(J.boundingSphere).applyMatrix4(h$),this.boundingSphere.union(D9)}copy(J,Q){if(super.copy(J,Q),this.instanceMatrix.copy(J.instanceMatrix),J.morphTexture!==null)this.morphTexture=J.morphTexture.clone();if(J.instanceColor!==null)this.instanceColor=J.instanceColor.clone();if(this.count=J.count,J.boundingBox!==null)this.boundingBox=J.boundingBox.clone();if(J.boundingSphere!==null)this.boundingSphere=J.boundingSphere.clone();return this}getColorAt(J,Q){if(this.instanceColor===null)return Q.setRGB(1,1,1);else return Q.fromArray(this.instanceColor.array,J*3)}getMatrixAt(J,Q){return Q.fromArray(this.instanceMatrix.array,J*16)}getMorphAt(J,Q){let $=Q.morphTargetInfluences,Z=this.morphTexture.source.data.data,G=$.length+1,K=J*G+1;for(let W=0;W<$.length;W++)$[W]=Z[K+W]}raycast(J,Q){let $=this.matrixWorld,Z=this.count;if(N9.geometry=this.geometry,N9.material=this.material,N9.material===void 0)return;if(this.boundingSphere===null)this.computeBoundingSphere();if(D9.copy(this.boundingSphere),D9.applyMatrix4($),J.ray.intersectsSphere(D9)===!1)return;for(let G=0;G<Z;G++){this.getMatrixAt(G,h$),hG.multiplyMatrices($,h$),N9.matrixWorld=hG,N9.raycast(J,N8);for(let K=0,W=N8.length;K<W;K++){let H=N8[K];H.instanceId=G,H.object=this,Q.push(H)}N8.length=0}}setColorAt(J,Q){if(this.instanceColor===null)this.instanceColor=new V9(new Float32Array(this.instanceMatrix.count*3).fill(1),3);return Q.toArray(this.instanceColor.array,J*3),this}setMatrixAt(J,Q){return Q.toArray(this.instanceMatrix.array,J*16),this}setMorphAt(J,Q){let $=Q.morphTargetInfluences,Z=$.length+1;if(this.morphTexture===null)this.morphTexture=new p8(new Float32Array(Z*this.count),Z,this.count,1028,1015);let G=this.morphTexture.source.data.data,K=0;for(let F=0;F<$.length;F++)K+=$[F];let W=this.geometry.morphTargetsRelative?1:1-K,H=Z*J;return G[H]=W,G.set($,H+1),this}updateMorphTargets(){}dispose(){if(super.dispose(),this.morphTexture!==null)this.morphTexture.dispose(),this.morphTexture=null}}var rQ=new jQ,eH=new P0(0.5,0.5),D8=new n;class S9{constructor(J=new EQ,Q=new EQ,$=new EQ,Z=new EQ,G=new EQ,K=new EQ){this.planes=[J,Q,$,Z,G,K]}set(J,Q,$,Z,G,K){let W=this.planes;return W[0].copy(J),W[1].copy(Q),W[2].copy($),W[3].copy(Z),W[4].copy(G),W[5].copy(K),this}copy(J){let Q=this.planes;for(let $=0;$<6;$++)Q[$].copy(J.planes[$]);return this}setFromProjectionMatrix(J,Q=2000,$=!1){let Z=this.planes,G=J.elements,K=G[0],W=G[1],H=G[2],F=G[3],Y=G[4],X=G[5],E=G[6],U=G[7],D=G[8],q=G[9],M=G[10],L=G[11],O=G[12],z=G[13],T=G[14],P=G[15];if(Z[0].setComponents(F-K,U-Y,L-D,P-O).normalize(),Z[1].setComponents(F+K,U+Y,L+D,P+O).normalize(),Z[2].setComponents(F+W,U+X,L+q,P+z).normalize(),Z[3].setComponents(F-W,U-X,L-q,P-z).normalize(),$)Z[4].setComponents(H,E,M,T).normalize(),Z[5].setComponents(F-H,U-E,L-M,P-T).normalize();else if(Z[4].setComponents(F-H,U-E,L-M,P-T).normalize(),Q===2000)Z[5].setComponents(F+H,U+E,L+M,P+T).normalize();else if(Q===2001)Z[5].setComponents(H,E,M,T).normalize();else throw Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+Q);return this}intersectsObject(J){if(J.boundingSphere!==void 0){if(J.boundingSphere===null)J.computeBoundingSphere();rQ.copy(J.boundingSphere).applyMatrix4(J.matrixWorld)}else{let Q=J.geometry;if(Q.boundingSphere===null)Q.computeBoundingSphere();rQ.copy(Q.boundingSphere).applyMatrix4(J.matrixWorld)}return this.intersectsSphere(rQ)}intersectsSprite(J){rQ.center.set(0,0,0);let Q=eH.distanceTo(J.center);return rQ.radius=0.7071067811865476+Q,rQ.applyMatrix4(J.matrixWorld),this.intersectsSphere(rQ)}intersectsSphere(J){let Q=this.planes,$=J.center,Z=-J.radius;for(let G=0;G<6;G++)if(Q[G].distanceToPoint($)<Z)return!1;return!0}intersectsBox(J){let Q=this.planes;for(let $=0;$<6;$++){let Z=Q[$];if(D8.x=Z.normal.x>0?J.max.x:J.min.x,D8.y=Z.normal.y>0?J.max.y:J.min.y,D8.z=Z.normal.z>0?J.max.z:J.min.z,Z.distanceToPoint(D8)<0)return!1}return!0}containsPoint(J){let Q=this.planes;for(let $=0;$<6;$++)if(Q[$].distanceToPoint(J)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class m8 extends yJ{constructor(J=[],Q=301,$,Z,G,K,W,H,F,Y){super(J,Q,$,Z,G,K,W,H,F,Y);this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(J){this.image=J}}class Y$ extends yJ{constructor(J,Q,$=1014,Z,G,K,W=1003,H=1003,F,Y=1026,X=1){if(Y!==1026&&Y!==1027)throw Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let E={width:J,height:Q,depth:X};super(E,Z,G,K,W,H,Y,$,F);this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(J){return super.copy(J),this.source=new T9(Object.assign({},J.image)),this.compareFunction=J.compareFunction,this}toJSON(J){let Q=super.toJSON(J);return Q.compareFunction=this.compareFunction,Q}}class e6 extends Y${constructor(J,Q=1014,$=301,Z,G,K=1003,W=1003,H,F=1026){let Y={width:J,height:J,depth:1},X=[Y,Y,Y,Y,Y,Y];super(J,J,Q,$,Z,G,K,W,H,F);this.image=X,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(J){this.image=J}}class u8 extends yJ{constructor(J=null){super();this.sourceTexture=J,this.isExternalTexture=!0}copy(J){return super.copy(J),this.sourceTexture=J.sourceTexture,this}}class HQ extends AJ{constructor(J=1,Q=1,$=1,Z=1,G=1,K=1){super();this.type="BoxGeometry",this.parameters={width:J,height:Q,depth:$,widthSegments:Z,heightSegments:G,depthSegments:K};let W=this;Z=Math.floor(Z),G=Math.floor(G),K=Math.floor(K);let H=[],F=[],Y=[],X=[],E=0,U=0;D("z","y","x",-1,-1,$,Q,J,K,G,0),D("z","y","x",1,-1,$,Q,-J,K,G,1),D("x","z","y",1,1,J,$,Q,Z,K,2),D("x","z","y",1,-1,J,$,-Q,Z,K,3),D("x","y","z",1,-1,J,Q,$,Z,G,4),D("x","y","z",-1,-1,J,Q,-$,Z,G,5),this.setIndex(H),this.setAttribute("position",new WJ(F,3)),this.setAttribute("normal",new WJ(Y,3)),this.setAttribute("uv",new WJ(X,2));function D(q,M,L,O,z,T,P,w,v,h,N){let R=T/v,g=P/h,f=T/2,b=P/2,x=w/2,j=v+1,m=h+1,a=0,c=0,p=new n;for(let V=0;V<m;V++){let k=V*g-b;for(let A=0;A<j;A++){let S=A*R-f;p[q]=S*O,p[M]=k*z,p[L]=x,F.push(p.x,p.y,p.z),p[q]=0,p[M]=0,p[L]=w>0?1:-1,Y.push(p.x,p.y,p.z),X.push(A/v),X.push(1-V/h),a+=1}}for(let V=0;V<h;V++)for(let k=0;k<v;k++){let A=E+k+j*V,S=E+k+j*(V+1),l=E+(k+1)+j*(V+1),$0=E+(k+1)+j*V;H.push(A,S,$0),H.push(S,l,$0),c+=6}W.addGroup(U,c,N),U+=c,E+=a}}copy(J){return super.copy(J),this.parameters=Object.assign({},J.parameters),this}static fromJSON(J){return new HQ(J.width,J.height,J.depth,J.widthSegments,J.heightSegments,J.depthSegments)}}class j9 extends AJ{constructor(J=1,Q=1,$=4,Z=8,G=1){super();this.type="CapsuleGeometry",this.parameters={radius:J,height:Q,capSegments:$,radialSegments:Z,heightSegments:G},Q=Math.max(0,Q),$=Math.max(1,Math.floor($)),Z=Math.max(3,Math.floor(Z)),G=Math.max(1,Math.floor(G));let K=[],W=[],H=[],F=[],Y=Q/2,X=Math.PI/2*J,E=Q,U=2*X+E,D=$*2+G,q=Z+1,M=new n,L=new n;for(let O=0;O<=D;O++){let z=0,T=0,P=0,w=0;if(O<=$){let N=O/$,R=N*Math.PI/2;T=-Y-J*Math.cos(R),P=J*Math.sin(R),w=-J*Math.cos(R),z=N*X}else if(O<=$+G){let N=(O-$)/G;T=-Y+N*Q,P=J,w=0,z=X+N*E}else{let N=(O-$-G)/$,R=N*Math.PI/2;T=Y+J*Math.sin(R),P=J*Math.cos(R),w=J*Math.sin(R),z=X+E+N*X}let v=Math.max(0,Math.min(1,z/U)),h=0;if(O===0)h=0.5/Z;else if(O===D)h=-0.5/Z;for(let N=0;N<=Z;N++){let R=N/Z,g=R*Math.PI*2,f=Math.sin(g),b=Math.cos(g);L.x=-P*b,L.y=T,L.z=P*f,W.push(L.x,L.y,L.z),M.set(-P*b,w,P*f),M.normalize(),H.push(M.x,M.y,M.z),F.push(R+h,v)}if(O>0){let N=(O-1)*q;for(let R=0;R<Z;R++){let g=N+R,f=N+R+1,b=O*q+R,x=O*q+R+1;K.push(g,f,b),K.push(f,x,b)}}}this.setIndex(K),this.setAttribute("position",new WJ(W,3)),this.setAttribute("normal",new WJ(H,3)),this.setAttribute("uv",new WJ(F,2))}copy(J){return super.copy(J),this.parameters=Object.assign({},J.parameters),this}static fromJSON(J){return new j9(J.radius,J.height,J.capSegments,J.radialSegments,J.heightSegments)}}class a$ extends AJ{constructor(J=1,Q=1,$=1,Z=32,G=1,K=!1,W=0,H=Math.PI*2){super();this.type="CylinderGeometry",this.parameters={radiusTop:J,radiusBottom:Q,height:$,radialSegments:Z,heightSegments:G,openEnded:K,thetaStart:W,thetaLength:H};let F=this;Z=Math.floor(Z),G=Math.floor(G);let Y=[],X=[],E=[],U=[],D=0,q=[],M=$/2,L=0;if(O(),K===!1){if(J>0)z(!0);if(Q>0)z(!1)}this.setIndex(Y),this.setAttribute("position",new WJ(X,3)),this.setAttribute("normal",new WJ(E,3)),this.setAttribute("uv",new WJ(U,2));function O(){let T=new n,P=new n,w=0,v=(Q-J)/$;for(let h=0;h<=G;h++){let N=[],R=h/G,g=R*(Q-J)+J;for(let f=0;f<=Z;f++){let b=f/Z,x=b*H+W,j=Math.sin(x),m=Math.cos(x);P.x=g*j,P.y=-R*$+M,P.z=g*m,X.push(P.x,P.y,P.z),T.set(j,v,m).normalize(),E.push(T.x,T.y,T.z),U.push(b,1-R),N.push(D++)}q.push(N)}for(let h=0;h<Z;h++)for(let N=0;N<G;N++){let R=q[N][h],g=q[N+1][h],f=q[N+1][h+1],b=q[N][h+1];if(J>0||N!==0)Y.push(R,g,b),w+=3;if(Q>0||N!==G-1)Y.push(g,f,b),w+=3}F.addGroup(L,w,0),L+=w}function z(T){let P=D,w=new P0,v=new n,h=0,N=T===!0?J:Q,R=T===!0?1:-1;for(let f=1;f<=Z;f++)X.push(0,M*R,0),E.push(0,R,0),U.push(0.5,0.5),D++;let g=D;for(let f=0;f<=Z;f++){let x=f/Z*H+W,j=Math.cos(x),m=Math.sin(x);v.x=N*m,v.y=M*R,v.z=N*j,X.push(v.x,v.y,v.z),E.push(0,R,0),w.x=j*0.5+0.5,w.y=m*0.5*R+0.5,U.push(w.x,w.y),D++}for(let f=0;f<Z;f++){let b=P+f,x=g+f;if(T===!0)Y.push(x,x+1,b);else Y.push(x+1,x,b);h+=3}F.addGroup(L,h,T===!0?1:2),L+=h}}copy(J){return super.copy(J),this.parameters=Object.assign({},J.parameters),this}static fromJSON(J){return new a$(J.radiusTop,J.radiusBottom,J.height,J.radialSegments,J.heightSegments,J.openEnded,J.thetaStart,J.thetaLength)}}class r$ extends a${constructor(J=1,Q=1,$=32,Z=1,G=!1,K=0,W=Math.PI*2){super(0,J,Q,$,Z,G,K,W);this.type="ConeGeometry",this.parameters={radius:J,height:Q,radialSegments:$,heightSegments:Z,openEnded:G,thetaStart:K,thetaLength:W}}static fromJSON(J){return new r$(J.radius,J.height,J.radialSegments,J.heightSegments,J.openEnded,J.thetaStart,J.thetaLength)}}class aJ{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){c0("Curve: .getPoint() not implemented.")}getPointAt(J,Q){let $=this.getUtoTmapping(J);return this.getPoint($,Q)}getPoints(J=5){let Q=[];for(let $=0;$<=J;$++)Q.push(this.getPoint($/J));return Q}getSpacedPoints(J=5){let Q=[];for(let $=0;$<=J;$++)Q.push(this.getPointAt($/J));return Q}getLength(){let J=this.getLengths();return J[J.length-1]}getLengths(J=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===J+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let Q=[],$,Z=this.getPoint(0),G=0;Q.push(0);for(let K=1;K<=J;K++)$=this.getPoint(K/J),G+=$.distanceTo(Z),Q.push(G),Z=$;return this.cacheArcLengths=Q,Q}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(J,Q=null){let $=this.getLengths(),Z=0,G=$.length,K;if(Q)K=Q;else K=J*$[G-1];let W=0,H=G-1,F;while(W<=H)if(Z=Math.floor(W+(H-W)/2),F=$[Z]-K,F<0)W=Z+1;else if(F>0)H=Z-1;else{H=Z;break}if(Z=H,$[Z]===K)return Z/(G-1);let Y=$[Z],E=$[Z+1]-Y,U=(K-Y)/E;return(Z+U)/(G-1)}getTangent(J,Q){let Z=J-0.0001,G=J+0.0001;if(Z<0)Z=0;if(G>1)G=1;let K=this.getPoint(Z),W=this.getPoint(G),H=Q||(K.isVector2?new P0:new n);return H.copy(W).sub(K).normalize(),H}getTangentAt(J,Q){let $=this.getUtoTmapping(J);return this.getTangent($,Q)}computeFrenetFrames(J,Q=!1){let $=new n,Z=[],G=[],K=[],W=new n,H=new EJ;for(let U=0;U<=J;U++){let D=U/J;Z[U]=this.getTangentAt(D,new n)}G[0]=new n,K[0]=new n;let F=Number.MAX_VALUE,Y=Math.abs(Z[0].x),X=Math.abs(Z[0].y),E=Math.abs(Z[0].z);if(Y<=F)F=Y,$.set(1,0,0);if(X<=F)F=X,$.set(0,1,0);if(E<=F)$.set(0,0,1);W.crossVectors(Z[0],$).normalize(),G[0].crossVectors(Z[0],W),K[0].crossVectors(Z[0],G[0]);for(let U=1;U<=J;U++){if(G[U]=G[U-1].clone(),K[U]=K[U-1].clone(),W.crossVectors(Z[U-1],Z[U]),W.length()>Number.EPSILON){W.normalize();let D=Math.acos(e0(Z[U-1].dot(Z[U]),-1,1));G[U].applyMatrix4(H.makeRotationAxis(W,D))}K[U].crossVectors(Z[U],G[U])}if(Q===!0){let U=Math.acos(e0(G[0].dot(G[J]),-1,1));if(U/=J,Z[0].dot(W.crossVectors(G[0],G[J]))>0)U=-U;for(let D=1;D<=J;D++)G[D].applyMatrix4(H.makeRotationAxis(Z[D],U*D)),K[D].crossVectors(Z[D],G[D])}return{tangents:Z,normals:G,binormals:K}}clone(){return new this.constructor().copy(this)}copy(J){return this.arcLengthDivisions=J.arcLengthDivisions,this}toJSON(){let J={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return J.arcLengthDivisions=this.arcLengthDivisions,J.type=this.type,J}fromJSON(J){return this.arcLengthDivisions=J.arcLengthDivisions,this}}class v9 extends aJ{constructor(J=0,Q=0,$=1,Z=1,G=0,K=Math.PI*2,W=!1,H=0){super();this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=J,this.aY=Q,this.xRadius=$,this.yRadius=Z,this.aStartAngle=G,this.aEndAngle=K,this.aClockwise=W,this.aRotation=H}getPoint(J,Q=new P0){let $=Q,Z=Math.PI*2,G=this.aEndAngle-this.aStartAngle,K=Math.abs(G)<Number.EPSILON;while(G<0)G+=Z;while(G>Z)G-=Z;if(G<Number.EPSILON)if(K)G=0;else G=Z;if(this.aClockwise===!0&&!K)if(G===Z)G=-Z;else G=G-Z;let W=this.aStartAngle+J*G,H=this.aX+this.xRadius*Math.cos(W),F=this.aY+this.yRadius*Math.sin(W);if(this.aRotation!==0){let Y=Math.cos(this.aRotation),X=Math.sin(this.aRotation),E=H-this.aX,U=F-this.aY;H=E*Y-U*X+this.aX,F=E*X+U*Y+this.aY}return $.set(H,F)}copy(J){return super.copy(J),this.aX=J.aX,this.aY=J.aY,this.xRadius=J.xRadius,this.yRadius=J.yRadius,this.aStartAngle=J.aStartAngle,this.aEndAngle=J.aEndAngle,this.aClockwise=J.aClockwise,this.aRotation=J.aRotation,this}toJSON(){let J=super.toJSON();return J.aX=this.aX,J.aY=this.aY,J.xRadius=this.xRadius,J.yRadius=this.yRadius,J.aStartAngle=this.aStartAngle,J.aEndAngle=this.aEndAngle,J.aClockwise=this.aClockwise,J.aRotation=this.aRotation,J}fromJSON(J){return super.fromJSON(J),this.aX=J.aX,this.aY=J.aY,this.xRadius=J.xRadius,this.yRadius=J.yRadius,this.aStartAngle=J.aStartAngle,this.aEndAngle=J.aEndAngle,this.aClockwise=J.aClockwise,this.aRotation=J.aRotation,this}}class J7 extends v9{constructor(J,Q,$,Z,G,K){super(J,Q,$,$,Z,G,K);this.isArcCurve=!0,this.type="ArcCurve"}}function Q7(){let J=0,Q=0,$=0,Z=0;function G(K,W,H,F){J=K,Q=H,$=-3*K+3*W-2*H-F,Z=2*K-2*W+H+F}return{initCatmullRom:function(K,W,H,F,Y){G(W,H,Y*(H-K),Y*(F-W))},initNonuniformCatmullRom:function(K,W,H,F,Y,X,E){let U=(W-K)/Y-(H-K)/(Y+X)+(H-W)/X,D=(H-W)/X-(F-W)/(X+E)+(F-H)/E;U*=X,D*=X,G(W,H,U,D)},calc:function(K){let W=K*K,H=W*K;return J+Q*K+$*W+Z*H}}}var xG=new n,gG=new n,uZ=new Q7,dZ=new Q7,cZ=new Q7;class f9 extends aJ{constructor(J=[],Q=!1,$="centripetal",Z=0.5){super();this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=J,this.closed=Q,this.curveType=$,this.tension=Z}getPoint(J,Q=new n){let $=Q,Z=this.points,G=Z.length,K=(G-(this.closed?0:1))*J,W=Math.floor(K),H=K-W;if(this.closed)W+=W>0?0:(Math.floor(Math.abs(W)/G)+1)*G;else if(H===0&&W===G-1)W=G-2,H=1;let F,Y;if(this.closed||W>0)F=Z[(W-1)%G];else gG.subVectors(Z[0],Z[1]).add(Z[0]),F=gG;let X=Z[W%G],E=Z[(W+1)%G];if(this.closed||W+2<G)Y=Z[(W+2)%G];else xG.subVectors(Z[G-1],Z[G-2]).add(Z[G-1]),Y=xG;if(this.curveType==="centripetal"||this.curveType==="chordal"){let U=this.curveType==="chordal"?0.5:0.25,D=Math.pow(F.distanceToSquared(X),U),q=Math.pow(X.distanceToSquared(E),U),M=Math.pow(E.distanceToSquared(Y),U);if(q<0.0001)q=1;if(D<0.0001)D=q;if(M<0.0001)M=q;uZ.initNonuniformCatmullRom(F.x,X.x,E.x,Y.x,D,q,M),dZ.initNonuniformCatmullRom(F.y,X.y,E.y,Y.y,D,q,M),cZ.initNonuniformCatmullRom(F.z,X.z,E.z,Y.z,D,q,M)}else if(this.curveType==="catmullrom")uZ.initCatmullRom(F.x,X.x,E.x,Y.x,this.tension),dZ.initCatmullRom(F.y,X.y,E.y,Y.y,this.tension),cZ.initCatmullRom(F.z,X.z,E.z,Y.z,this.tension);return $.set(uZ.calc(H),dZ.calc(H),cZ.calc(H)),$}copy(J){super.copy(J),this.points=[];for(let Q=0,$=J.points.length;Q<$;Q++){let Z=J.points[Q];this.points.push(Z.clone())}return this.closed=J.closed,this.curveType=J.curveType,this.tension=J.tension,this}toJSON(){let J=super.toJSON();J.points=[];for(let Q=0,$=this.points.length;Q<$;Q++){let Z=this.points[Q];J.points.push(Z.toArray())}return J.closed=this.closed,J.curveType=this.curveType,J.tension=this.tension,J}fromJSON(J){super.fromJSON(J),this.points=[];for(let Q=0,$=J.points.length;Q<$;Q++){let Z=J.points[Q];this.points.push(new n().fromArray(Z))}return this.closed=J.closed,this.curveType=J.curveType,this.tension=J.tension,this}}function pG(J,Q,$,Z,G){let K=(Z-Q)*0.5,W=(G-$)*0.5,H=J*J,F=J*H;return(2*$-2*Z+K+W)*F+(-3*$+3*Z-2*K-W)*H+K*J+$}function JY(J,Q){let $=1-J;return $*$*Q}function QY(J,Q){return 2*(1-J)*J*Q}function $Y(J,Q){return J*J*Q}function O9(J,Q,$,Z){return JY(J,Q)+QY(J,$)+$Y(J,Z)}function ZY(J,Q){let $=1-J;return $*$*$*Q}function GY(J,Q){let $=1-J;return 3*$*$*J*Q}function KY(J,Q){return 3*(1-J)*J*J*Q}function WY(J,Q){return J*J*J*Q}function q9(J,Q,$,Z,G){return ZY(J,Q)+GY(J,$)+KY(J,Z)+WY(J,G)}class d8 extends aJ{constructor(J=new P0,Q=new P0,$=new P0,Z=new P0){super();this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=J,this.v1=Q,this.v2=$,this.v3=Z}getPoint(J,Q=new P0){let $=Q,Z=this.v0,G=this.v1,K=this.v2,W=this.v3;return $.set(q9(J,Z.x,G.x,K.x,W.x),q9(J,Z.y,G.y,K.y,W.y)),$}copy(J){return super.copy(J),this.v0.copy(J.v0),this.v1.copy(J.v1),this.v2.copy(J.v2),this.v3.copy(J.v3),this}toJSON(){let J=super.toJSON();return J.v0=this.v0.toArray(),J.v1=this.v1.toArray(),J.v2=this.v2.toArray(),J.v3=this.v3.toArray(),J}fromJSON(J){return super.fromJSON(J),this.v0.fromArray(J.v0),this.v1.fromArray(J.v1),this.v2.fromArray(J.v2),this.v3.fromArray(J.v3),this}}class $7 extends aJ{constructor(J=new n,Q=new n,$=new n,Z=new n){super();this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=J,this.v1=Q,this.v2=$,this.v3=Z}getPoint(J,Q=new n){let $=Q,Z=this.v0,G=this.v1,K=this.v2,W=this.v3;return $.set(q9(J,Z.x,G.x,K.x,W.x),q9(J,Z.y,G.y,K.y,W.y),q9(J,Z.z,G.z,K.z,W.z)),$}copy(J){return super.copy(J),this.v0.copy(J.v0),this.v1.copy(J.v1),this.v2.copy(J.v2),this.v3.copy(J.v3),this}toJSON(){let J=super.toJSON();return J.v0=this.v0.toArray(),J.v1=this.v1.toArray(),J.v2=this.v2.toArray(),J.v3=this.v3.toArray(),J}fromJSON(J){return super.fromJSON(J),this.v0.fromArray(J.v0),this.v1.fromArray(J.v1),this.v2.fromArray(J.v2),this.v3.fromArray(J.v3),this}}class c8 extends aJ{constructor(J=new P0,Q=new P0){super();this.isLineCurve=!0,this.type="LineCurve",this.v1=J,this.v2=Q}getPoint(J,Q=new P0){let $=Q;if(J===1)$.copy(this.v2);else $.copy(this.v2).sub(this.v1),$.multiplyScalar(J).add(this.v1);return $}getPointAt(J,Q){return this.getPoint(J,Q)}getTangent(J,Q=new P0){return Q.subVectors(this.v2,this.v1).normalize()}getTangentAt(J,Q){return this.getTangent(J,Q)}copy(J){return super.copy(J),this.v1.copy(J.v1),this.v2.copy(J.v2),this}toJSON(){let J=super.toJSON();return J.v1=this.v1.toArray(),J.v2=this.v2.toArray(),J}fromJSON(J){return super.fromJSON(J),this.v1.fromArray(J.v1),this.v2.fromArray(J.v2),this}}class Z7 extends aJ{constructor(J=new n,Q=new n){super();this.isLineCurve3=!0,this.type="LineCurve3",this.v1=J,this.v2=Q}getPoint(J,Q=new n){let $=Q;if(J===1)$.copy(this.v2);else $.copy(this.v2).sub(this.v1),$.multiplyScalar(J).add(this.v1);return $}getPointAt(J,Q){return this.getPoint(J,Q)}getTangent(J,Q=new n){return Q.subVectors(this.v2,this.v1).normalize()}getTangentAt(J,Q){return this.getTangent(J,Q)}copy(J){return super.copy(J),this.v1.copy(J.v1),this.v2.copy(J.v2),this}toJSON(){let J=super.toJSON();return J.v1=this.v1.toArray(),J.v2=this.v2.toArray(),J}fromJSON(J){return super.fromJSON(J),this.v1.fromArray(J.v1),this.v2.fromArray(J.v2),this}}class n8 extends aJ{constructor(J=new P0,Q=new P0,$=new P0){super();this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=J,this.v1=Q,this.v2=$}getPoint(J,Q=new P0){let $=Q,Z=this.v0,G=this.v1,K=this.v2;return $.set(O9(J,Z.x,G.x,K.x),O9(J,Z.y,G.y,K.y)),$}copy(J){return super.copy(J),this.v0.copy(J.v0),this.v1.copy(J.v1),this.v2.copy(J.v2),this}toJSON(){let J=super.toJSON();return J.v0=this.v0.toArray(),J.v1=this.v1.toArray(),J.v2=this.v2.toArray(),J}fromJSON(J){return super.fromJSON(J),this.v0.fromArray(J.v0),this.v1.fromArray(J.v1),this.v2.fromArray(J.v2),this}}class s8 extends aJ{constructor(J=new n,Q=new n,$=new n){super();this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=J,this.v1=Q,this.v2=$}getPoint(J,Q=new n){let $=Q,Z=this.v0,G=this.v1,K=this.v2;return $.set(O9(J,Z.x,G.x,K.x),O9(J,Z.y,G.y,K.y),O9(J,Z.z,G.z,K.z)),$}copy(J){return super.copy(J),this.v0.copy(J.v0),this.v1.copy(J.v1),this.v2.copy(J.v2),this}toJSON(){let J=super.toJSON();return J.v0=this.v0.toArray(),J.v1=this.v1.toArray(),J.v2=this.v2.toArray(),J}fromJSON(J){return super.fromJSON(J),this.v0.fromArray(J.v0),this.v1.fromArray(J.v1),this.v2.fromArray(J.v2),this}}class i8 extends aJ{constructor(J=[]){super();this.isSplineCurve=!0,this.type="SplineCurve",this.points=J}getPoint(J,Q=new P0){let $=Q,Z=this.points,G=(Z.length-1)*J,K=Math.floor(G),W=G-K,H=Z[K===0?K:K-1],F=Z[K],Y=Z[K>Z.length-2?Z.length-1:K+1],X=Z[K>Z.length-3?Z.length-1:K+2];return $.set(pG(W,H.x,F.x,Y.x,X.x),pG(W,H.y,F.y,Y.y,X.y)),$}copy(J){super.copy(J),this.points=[];for(let Q=0,$=J.points.length;Q<$;Q++){let Z=J.points[Q];this.points.push(Z.clone())}return this}toJSON(){let J=super.toJSON();J.points=[];for(let Q=0,$=this.points.length;Q<$;Q++){let Z=this.points[Q];J.points.push(Z.toArray())}return J}fromJSON(J){super.fromJSON(J),this.points=[];for(let Q=0,$=J.points.length;Q<$;Q++){let Z=J.points[Q];this.points.push(new P0().fromArray(Z))}return this}}var M8=Object.freeze({__proto__:null,ArcCurve:J7,CatmullRomCurve3:f9,CubicBezierCurve:d8,CubicBezierCurve3:$7,EllipseCurve:v9,LineCurve:c8,LineCurve3:Z7,QuadraticBezierCurve:n8,QuadraticBezierCurve3:s8,SplineCurve:i8});class G7 extends aJ{constructor(){super();this.type="CurvePath",this.curves=[],this.autoClose=!1}add(J){this.curves.push(J)}closePath(){let J=this.curves[0].getPoint(0),Q=this.curves[this.curves.length-1].getPoint(1);if(!J.equals(Q)){let $=J.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new M8[$](Q,J))}return this}getPoint(J,Q){let $=J*this.getLength(),Z=this.getCurveLengths(),G=0;while(G<Z.length){if(Z[G]>=$){let K=Z[G]-$,W=this.curves[G],H=W.getLength(),F=H===0?0:1-K/H;return W.getPointAt(F,Q)}G++}return null}getLength(){let J=this.getCurveLengths();return J[J.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let J=[],Q=0;for(let $=0,Z=this.curves.length;$<Z;$++)Q+=this.curves[$].getLength(),J.push(Q);return this.cacheLengths=J,J}getSpacedPoints(J=40){let Q=[];for(let $=0;$<=J;$++)Q.push(this.getPoint($/J));if(this.autoClose)Q.push(Q[0]);return Q}getPoints(J=12){let Q=[],$;for(let Z=0,G=this.curves;Z<G.length;Z++){let K=G[Z],W=K.isEllipseCurve?J*2:K.isLineCurve||K.isLineCurve3?1:K.isSplineCurve?J*K.points.length:J,H=K.getPoints(W);for(let F=0;F<H.length;F++){let Y=H[F];if($&&$.equals(Y))continue;Q.push(Y),$=Y}}if(this.autoClose&&Q.length>1&&!Q[Q.length-1].equals(Q[0]))Q.push(Q[0]);return Q}copy(J){super.copy(J),this.curves=[];for(let Q=0,$=J.curves.length;Q<$;Q++){let Z=J.curves[Q];this.curves.push(Z.clone())}return this.autoClose=J.autoClose,this}toJSON(){let J=super.toJSON();J.autoClose=this.autoClose,J.curves=[];for(let Q=0,$=this.curves.length;Q<$;Q++){let Z=this.curves[Q];J.curves.push(Z.toJSON())}return J}fromJSON(J){super.fromJSON(J),this.autoClose=J.autoClose,this.curves=[];for(let Q=0,$=J.curves.length;Q<$;Q++){let Z=J.curves[Q];this.curves.push(new M8[Z.type]().fromJSON(Z))}return this}}class J$ extends G7{constructor(J){super();if(this.type="Path",this.currentPoint=new P0,J)this.setFromPoints(J)}setFromPoints(J){this.moveTo(J[0].x,J[0].y);for(let Q=1,$=J.length;Q<$;Q++)this.lineTo(J[Q].x,J[Q].y);return this}moveTo(J,Q){return this.currentPoint.set(J,Q),this}lineTo(J,Q){let $=new c8(this.currentPoint.clone(),new P0(J,Q));return this.curves.push($),this.currentPoint.set(J,Q),this}quadraticCurveTo(J,Q,$,Z){let G=new n8(this.currentPoint.clone(),new P0(J,Q),new P0($,Z));return this.curves.push(G),this.currentPoint.set($,Z),this}bezierCurveTo(J,Q,$,Z,G,K){let W=new d8(this.currentPoint.clone(),new P0(J,Q),new P0($,Z),new P0(G,K));return this.curves.push(W),this.currentPoint.set(G,K),this}splineThru(J){let Q=[this.currentPoint.clone()].concat(J),$=new i8(Q);return this.curves.push($),this.currentPoint.copy(J[J.length-1]),this}arc(J,Q,$,Z,G,K){let W=this.currentPoint.x,H=this.currentPoint.y;return this.absarc(J+W,Q+H,$,Z,G,K),this}absarc(J,Q,$,Z,G,K){return this.absellipse(J,Q,$,$,Z,G,K),this}ellipse(J,Q,$,Z,G,K,W,H){let F=this.currentPoint.x,Y=this.currentPoint.y;return this.absellipse(J+F,Q+Y,$,Z,G,K,W,H),this}absellipse(J,Q,$,Z,G,K,W,H){let F=new v9(J,Q,$,Z,G,K,W,H);if(this.curves.length>0){let X=F.getPoint(0);if(!X.equals(this.currentPoint))this.lineTo(X.x,X.y)}this.curves.push(F);let Y=F.getPoint(1);return this.currentPoint.copy(Y),this}copy(J){return super.copy(J),this.currentPoint.copy(J.currentPoint),this}toJSON(){let J=super.toJSON();return J.currentPoint=this.currentPoint.toArray(),J}fromJSON(J){return super.fromJSON(J),this.currentPoint.fromArray(J.currentPoint),this}}class F$ extends J${constructor(J){super(J);this.uuid=i$(),this.type="Shape",this.holes=[]}getPointsHoles(J){let Q=[];for(let $=0,Z=this.holes.length;$<Z;$++)Q[$]=this.holes[$].getPoints(J);return Q}extractPoints(J){return{shape:this.getPoints(J),holes:this.getPointsHoles(J)}}copy(J){super.copy(J),this.holes=[];for(let Q=0,$=J.holes.length;Q<$;Q++){let Z=J.holes[Q];this.holes.push(Z.clone())}return this}toJSON(){let J=super.toJSON();J.uuid=this.uuid,J.holes=[];for(let Q=0,$=this.holes.length;Q<$;Q++){let Z=this.holes[Q];J.holes.push(Z.toJSON())}return J}fromJSON(J){super.fromJSON(J),this.uuid=J.uuid,this.holes=[];for(let Q=0,$=J.holes.length;Q<$;Q++){let Z=J.holes[Q];this.holes.push(new J$().fromJSON(Z))}return this}}function HY(J,Q,$=2){let Z=Q&&Q.length,G=Z?Q[0]*$:J.length,K=rK(J,0,G,$,!0),W=[];if(!K||K.next===K.prev)return W;let H,F,Y;if(Z)K=EY(J,Q,K,$);if(J.length>80*$){H=J[0],F=J[1];let X=H,E=F;for(let U=$;U<G;U+=$){let D=J[U],q=J[U+1];if(D<H)H=D;if(q<F)F=q;if(D>X)X=D;if(q>E)E=q}Y=Math.max(X-H,E-F),Y=Y!==0?32767/Y:0}return M9(K,W,$,H,F,Y,0),W}function rK(J,Q,$,Z,G){let K;if(G===kY(J,Q,$,Z)>0)for(let W=Q;W<$;W+=Z)K=lG(W/Z|0,J[W],J[W+1],K);else for(let W=$-Z;W>=Q;W-=Z)K=lG(W/Z|0,J[W],J[W+1],K);if(K&&m$(K,K.next))B9(K),K=K.next;return K}function Q$(J,Q){if(!J)return J;if(!Q)Q=J;let $=J,Z;do if(Z=!1,!$.steiner&&(m$($,$.next)||PJ($.prev,$,$.next)===0)){if(B9($),$=Q=$.prev,$===$.next)break;Z=!0}else $=$.next;while(Z||$!==Q);return Q}function M9(J,Q,$,Z,G,K,W){if(!J)return;if(!W&&K)qY(J,Z,G,K);let H=J;while(J.prev!==J.next){let{prev:F,next:Y}=J;if(K?FY(J,Z,G,K):YY(J)){Q.push(F.i,J.i,Y.i),B9(J),J=Y.next,H=Y.next;continue}if(J=Y,J===H){if(!W)M9(Q$(J),Q,$,Z,G,K,1);else if(W===1)J=UY(Q$(J),Q),M9(J,Q,$,Z,G,K,2);else if(W===2)XY(J,Q,$,Z,G,K);break}}}function YY(J){let Q=J.prev,$=J,Z=J.next;if(PJ(Q,$,Z)>=0)return!1;let G=Q.x,K=$.x,W=Z.x,H=Q.y,F=$.y,Y=Z.y,X=Math.min(G,K,W),E=Math.min(H,F,Y),U=Math.max(G,K,W),D=Math.max(H,F,Y),q=Z.next;while(q!==Q){if(q.x>=X&&q.x<=U&&q.y>=E&&q.y<=D&&L9(G,H,K,F,W,Y,q.x,q.y)&&PJ(q.prev,q,q.next)>=0)return!1;q=q.next}return!0}function FY(J,Q,$,Z){let G=J.prev,K=J,W=J.next;if(PJ(G,K,W)>=0)return!1;let H=G.x,F=K.x,Y=W.x,X=G.y,E=K.y,U=W.y,D=Math.min(H,F,Y),q=Math.min(X,E,U),M=Math.max(H,F,Y),L=Math.max(X,E,U),O=iZ(D,q,Q,$,Z),z=iZ(M,L,Q,$,Z),T=J.prevZ,P=J.nextZ;while(T&&T.z>=O&&P&&P.z<=z){if(T.x>=D&&T.x<=M&&T.y>=q&&T.y<=L&&T!==G&&T!==W&&L9(H,X,F,E,Y,U,T.x,T.y)&&PJ(T.prev,T,T.next)>=0)return!1;if(T=T.prevZ,P.x>=D&&P.x<=M&&P.y>=q&&P.y<=L&&P!==G&&P!==W&&L9(H,X,F,E,Y,U,P.x,P.y)&&PJ(P.prev,P,P.next)>=0)return!1;P=P.nextZ}while(T&&T.z>=O){if(T.x>=D&&T.x<=M&&T.y>=q&&T.y<=L&&T!==G&&T!==W&&L9(H,X,F,E,Y,U,T.x,T.y)&&PJ(T.prev,T,T.next)>=0)return!1;T=T.prevZ}while(P&&P.z<=z){if(P.x>=D&&P.x<=M&&P.y>=q&&P.y<=L&&P!==G&&P!==W&&L9(H,X,F,E,Y,U,P.x,P.y)&&PJ(P.prev,P,P.next)>=0)return!1;P=P.nextZ}return!0}function UY(J,Q){let $=J;do{let Z=$.prev,G=$.next.next;if(!m$(Z,G)&&eK(Z,$,$.next,G)&&P9(Z,G)&&P9(G,Z))Q.push(Z.i,$.i,G.i),B9($),B9($.next),$=J=G;$=$.next}while($!==J);return Q$($)}function XY(J,Q,$,Z,G,K){let W=J;do{let H=W.next.next;while(H!==W.prev){if(W.i!==H.i&&MY(W,H)){let F=JW(W,H);W=Q$(W,W.next),F=Q$(F,F.next),M9(W,Q,$,Z,G,K,0),M9(F,Q,$,Z,G,K,0);return}H=H.next}W=W.next}while(W!==J)}function EY(J,Q,$,Z){let G=[];for(let K=0,W=Q.length;K<W;K++){let H=Q[K]*Z,F=K<W-1?Q[K+1]*Z:J.length,Y=rK(J,H,F,Z,!1);if(Y===Y.next)Y.steiner=!0;G.push(VY(Y))}G.sort(NY);for(let K=0;K<G.length;K++)$=DY(G[K],$);return $}function NY(J,Q){let $=J.x-Q.x;if($===0){if($=J.y-Q.y,$===0){let Z=(J.next.y-J.y)/(J.next.x-J.x),G=(Q.next.y-Q.y)/(Q.next.x-Q.x);$=Z-G}}return $}function DY(J,Q){let $=LY(J,Q);if(!$)return Q;let Z=JW($,J);return Q$(Z,Z.next),Q$($,$.next)}function LY(J,Q){let $=Q,Z=J.x,G=J.y,K=-1/0,W;if(m$(J,$))return $;do{if(m$(J,$.next))return $.next;else if(G<=$.y&&G>=$.next.y&&$.next.y!==$.y){let E=$.x+(G-$.y)*($.next.x-$.x)/($.next.y-$.y);if(E<=Z&&E>K){if(K=E,W=$.x<$.next.x?$:$.next,E===Z)return W}}$=$.next}while($!==Q);if(!W)return null;let H=W,F=W.x,Y=W.y,X=1/0;$=W;do{if(Z>=$.x&&$.x>=F&&Z!==$.x&&tK(G<Y?Z:K,G,F,Y,G<Y?K:Z,G,$.x,$.y)){let E=Math.abs(G-$.y)/(Z-$.x);if(P9($,J)&&(E<X||E===X&&($.x>W.x||$.x===W.x&&OY(W,$))))W=$,X=E}$=$.next}while($!==H);return W}function OY(J,Q){return PJ(J.prev,J,Q.prev)<0&&PJ(Q.next,J,J.next)<0}function qY(J,Q,$,Z){let G=J;do{if(G.z===0)G.z=iZ(G.x,G.y,Q,$,Z);G.prevZ=G.prev,G.nextZ=G.next,G=G.next}while(G!==J);G.prevZ.nextZ=null,G.prevZ=null,RY(G)}function RY(J){let Q,$=1;do{let Z=J,G;J=null;let K=null;Q=0;while(Z){Q++;let W=Z,H=0;for(let Y=0;Y<$;Y++)if(H++,W=W.nextZ,!W)break;let F=$;while(H>0||F>0&&W){if(H!==0&&(F===0||!W||Z.z<=W.z))G=Z,Z=Z.nextZ,H--;else G=W,W=W.nextZ,F--;if(K)K.nextZ=G;else J=G;G.prevZ=K,K=G}Z=W}K.nextZ=null,$*=2}while(Q>1);return J}function iZ(J,Q,$,Z,G){return J=(J-$)*G|0,Q=(Q-Z)*G|0,J=(J|J<<8)&16711935,J=(J|J<<4)&252645135,J=(J|J<<2)&858993459,J=(J|J<<1)&1431655765,Q=(Q|Q<<8)&16711935,Q=(Q|Q<<4)&252645135,Q=(Q|Q<<2)&858993459,Q=(Q|Q<<1)&1431655765,J|Q<<1}function VY(J){let Q=J,$=J;do{if(Q.x<$.x||Q.x===$.x&&Q.y<$.y)$=Q;Q=Q.next}while(Q!==J);return $}function tK(J,Q,$,Z,G,K,W,H){return(G-W)*(Q-H)>=(J-W)*(K-H)&&(J-W)*(Z-H)>=($-W)*(Q-H)&&($-W)*(K-H)>=(G-W)*(Z-H)}function L9(J,Q,$,Z,G,K,W,H){return!(J===W&&Q===H)&&tK(J,Q,$,Z,G,K,W,H)}function MY(J,Q){return J.next.i!==Q.i&&J.prev.i!==Q.i&&!PY(J,Q)&&(P9(J,Q)&&P9(Q,J)&&BY(J,Q)&&(PJ(J.prev,J,Q.prev)||PJ(J,Q.prev,Q))||m$(J,Q)&&PJ(J.prev,J,J.next)>0&&PJ(Q.prev,Q,Q.next)>0)}function PJ(J,Q,$){return(Q.y-J.y)*($.x-Q.x)-(Q.x-J.x)*($.y-Q.y)}function m$(J,Q){return J.x===Q.x&&J.y===Q.y}function eK(J,Q,$,Z){let G=O8(PJ(J,Q,$)),K=O8(PJ(J,Q,Z)),W=O8(PJ($,Z,J)),H=O8(PJ($,Z,Q));if(G!==K&&W!==H)return!0;if(G===0&&L8(J,$,Q))return!0;if(K===0&&L8(J,Z,Q))return!0;if(W===0&&L8($,J,Z))return!0;if(H===0&&L8($,Q,Z))return!0;return!1}function L8(J,Q,$){return Q.x<=Math.max(J.x,$.x)&&Q.x>=Math.min(J.x,$.x)&&Q.y<=Math.max(J.y,$.y)&&Q.y>=Math.min(J.y,$.y)}function O8(J){return J>0?1:J<0?-1:0}function PY(J,Q){let $=J;do{if($.i!==J.i&&$.next.i!==J.i&&$.i!==Q.i&&$.next.i!==Q.i&&eK($,$.next,J,Q))return!0;$=$.next}while($!==J);return!1}function P9(J,Q){return PJ(J.prev,J,J.next)<0?PJ(J,Q,J.next)>=0&&PJ(J,J.prev,Q)>=0:PJ(J,Q,J.prev)<0||PJ(J,J.next,Q)<0}function BY(J,Q){let $=J,Z=!1,G=(J.x+Q.x)/2,K=(J.y+Q.y)/2;do{if($.y>K!==$.next.y>K&&$.next.y!==$.y&&G<($.next.x-$.x)*(K-$.y)/($.next.y-$.y)+$.x)Z=!Z;$=$.next}while($!==J);return Z}function JW(J,Q){let $=oZ(J.i,J.x,J.y),Z=oZ(Q.i,Q.x,Q.y),G=J.next,K=Q.prev;return J.next=Q,Q.prev=J,$.next=G,G.prev=$,Z.next=$,$.prev=Z,K.next=Z,Z.prev=K,Z}function lG(J,Q,$,Z){let G=oZ(J,Q,$);if(!Z)G.prev=G,G.next=G;else G.next=Z.next,G.prev=Z,Z.next.prev=G,Z.next=G;return G}function B9(J){if(J.next.prev=J.prev,J.prev.next=J.next,J.prevZ)J.prevZ.nextZ=J.nextZ;if(J.nextZ)J.nextZ.prevZ=J.prevZ}function oZ(J,Q,$){return{i:J,x:Q,y:$,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function kY(J,Q,$,Z){let G=0;for(let K=Q,W=$-Z;K<$;K+=Z)G+=(J[W]-J[K])*(J[K+1]+J[W+1]),W=K;return G}class QW{static triangulate(J,Q,$=2){return HY(J,Q,$)}}class tQ{static area(J){let Q=J.length,$=0;for(let Z=Q-1,G=0;G<Q;Z=G++)$+=J[Z].x*J[G].y-J[G].x*J[Z].y;return $*0.5}static isClockWise(J){return tQ.area(J)<0}static triangulateShape(J,Q){let $=[],Z=[],G=[];mG(J),uG($,J);let K=J.length;Q.forEach(mG);for(let H=0;H<Q.length;H++)Z.push(K),K+=Q[H].length,uG($,Q[H]);let W=QW.triangulate($,Z);for(let H=0;H<W.length;H+=3)G.push(W.slice(H,H+3));return G}}function mG(J){let Q=J.length;if(Q>2&&J[Q-1].equals(J[0]))J.pop()}function uG(J,Q){for(let $=0;$<Q.length;$++)J.push(Q[$].x),J.push(Q[$].y)}class U$ extends AJ{constructor(J=new F$([new P0(0.5,0.5),new P0(-0.5,0.5),new P0(-0.5,-0.5),new P0(0.5,-0.5)]),Q={}){super();this.type="ExtrudeGeometry",this.parameters={shapes:J,options:Q},J=Array.isArray(J)?J:[J];let $=this,Z=[],G=[];for(let W=0,H=J.length;W<H;W++){let F=J[W];K(F)}this.setAttribute("position",new WJ(Z,3)),this.setAttribute("uv",new WJ(G,2)),this.computeVertexNormals();function K(W){let H=[],F=Q.curveSegments!==void 0?Q.curveSegments:12,Y=Q.steps!==void 0?Q.steps:1,X=Q.depth!==void 0?Q.depth:1,E=Q.bevelEnabled!==void 0?Q.bevelEnabled:!0,U=Q.bevelThickness!==void 0?Q.bevelThickness:0.2,D=Q.bevelSize!==void 0?Q.bevelSize:U-0.1,q=Q.bevelOffset!==void 0?Q.bevelOffset:0,M=Q.bevelSegments!==void 0?Q.bevelSegments:3,L=Q.extrudePath,O=Q.UVGenerator!==void 0?Q.UVGenerator:IY,z,T=!1,P,w,v,h;if(L){z=L.getSpacedPoints(Y),T=!0,E=!1;let Y0=L.isCatmullRomCurve3?L.closed:!1;P=L.computeFrenetFrames(Y,Y0),w=new n,v=new n,h=new n}if(!E)M=0,U=0,D=0,q=0;let N=W.extractPoints(F),R=N.shape,g=N.holes;if(!tQ.isClockWise(R)){R=R.reverse();for(let Y0=0,X0=g.length;Y0<X0;Y0++){let L0=g[Y0];if(tQ.isClockWise(L0))g[Y0]=L0.reverse()}}function b(Y0){let I=Y0[0];for(let d=1;d<=Y0.length;d++){let t=d%Y0.length,G0=Y0[t],N0=G0.x-I.x,E0=G0.y-I.y,y=N0*N0+E0*E0,b0=Math.max(Math.abs(G0.x),Math.abs(G0.y),Math.abs(I.x),Math.abs(I.y)),M0=0.000000000000000000010000000000000001*b0*b0;if(y<=M0){Y0.splice(t,1),d--;continue}I=G0}}b(R),g.forEach(b);let x=g.length,j=R;for(let Y0=0;Y0<x;Y0++){let X0=g[Y0];R=R.concat(X0)}function m(Y0,X0,L0){if(!X0)n0("ExtrudeGeometry: vec does not exist");return Y0.clone().addScaledVector(X0,L0)}let a=R.length;function c(Y0,X0,L0){let I,d,t,G0=Y0.x-X0.x,N0=Y0.y-X0.y,E0=L0.x-Y0.x,y=L0.y-Y0.y,b0=G0*G0+N0*N0,M0=G0*y-N0*E0;if(Math.abs(M0)>Number.EPSILON){let j0=Math.sqrt(b0),C=Math.sqrt(E0*E0+y*y),B=X0.x-N0/j0,u=X0.y+G0/j0,Q0=L0.x-y/C,D0=L0.y+E0/C,R0=((Q0-B)*y-(D0-u)*E0)/(G0*y-N0*E0);I=B+G0*R0-Y0.x,d=u+N0*R0-Y0.y;let B0=I*I+d*d;if(B0<=2)return new P0(I,d);else t=Math.sqrt(B0/2)}else{let j0=!1;if(G0>Number.EPSILON){if(E0>Number.EPSILON)j0=!0}else if(G0<-Number.EPSILON){if(E0<-Number.EPSILON)j0=!0}else if(Math.sign(N0)===Math.sign(y))j0=!0;if(j0)I=-N0,d=G0,t=Math.sqrt(b0);else I=G0,d=N0,t=Math.sqrt(b0/2)}return new P0(I/t,d/t)}let p=[];for(let Y0=0,X0=j.length,L0=X0-1,I=Y0+1;Y0<X0;Y0++,L0++,I++){if(L0===X0)L0=0;if(I===X0)I=0;p[Y0]=c(j[Y0],j[L0],j[I])}let V=[],k,A=p.concat();for(let Y0=0,X0=x;Y0<X0;Y0++){let L0=g[Y0];k=[];for(let I=0,d=L0.length,t=d-1,G0=I+1;I<d;I++,t++,G0++){if(t===d)t=0;if(G0===d)G0=0;k[I]=c(L0[I],L0[t],L0[G0])}V.push(k),A=A.concat(k)}let S;if(M===0)S=tQ.triangulateShape(j,g);else{let Y0=[],X0=[];for(let L0=0;L0<M;L0++){let I=L0/M,d=U*Math.cos(I*Math.PI/2),t=D*Math.sin(I*Math.PI/2)+q;for(let G0=0,N0=j.length;G0<N0;G0++){let E0=m(j[G0],p[G0],t);if(K0(E0.x,E0.y,-d),I===0)Y0.push(E0)}for(let G0=0,N0=x;G0<N0;G0++){let E0=g[G0];k=V[G0];let y=[];for(let b0=0,M0=E0.length;b0<M0;b0++){let j0=m(E0[b0],k[b0],t);if(K0(j0.x,j0.y,-d),I===0)y.push(j0)}if(I===0)X0.push(y)}}S=tQ.triangulateShape(Y0,X0)}let l=S.length,$0=D+q;for(let Y0=0;Y0<a;Y0++){let X0=E?m(R[Y0],A[Y0],$0):R[Y0];if(!T)K0(X0.x,X0.y,0);else v.copy(P.normals[0]).multiplyScalar(X0.x),w.copy(P.binormals[0]).multiplyScalar(X0.y),h.copy(z[0]).add(v).add(w),K0(h.x,h.y,h.z)}for(let Y0=1;Y0<=Y;Y0++)for(let X0=0;X0<a;X0++){let L0=E?m(R[X0],A[X0],$0):R[X0];if(!T)K0(L0.x,L0.y,X/Y*Y0);else v.copy(P.normals[Y0]).multiplyScalar(L0.x),w.copy(P.binormals[Y0]).multiplyScalar(L0.y),h.copy(z[Y0]).add(v).add(w),K0(h.x,h.y,h.z)}for(let Y0=M-1;Y0>=0;Y0--){let X0=Y0/M,L0=U*Math.cos(X0*Math.PI/2),I=D*Math.sin(X0*Math.PI/2)+q;for(let d=0,t=j.length;d<t;d++){let G0=m(j[d],p[d],I);K0(G0.x,G0.y,X+L0)}for(let d=0,t=g.length;d<t;d++){let G0=g[d];k=V[d];for(let N0=0,E0=G0.length;N0<E0;N0++){let y=m(G0[N0],k[N0],I);if(!T)K0(y.x,y.y,X+L0);else K0(y.x,y.y+z[Y-1].y,z[Y-1].x+L0)}}}F0(),s();function F0(){let Y0=Z.length/3;if(E){let X0=0,L0=a*X0;for(let I=0;I<l;I++){let d=S[I];I0(d[2]+L0,d[1]+L0,d[0]+L0)}X0=Y+M*2,L0=a*X0;for(let I=0;I<l;I++){let d=S[I];I0(d[0]+L0,d[1]+L0,d[2]+L0)}}else{for(let X0=0;X0<l;X0++){let L0=S[X0];I0(L0[2],L0[1],L0[0])}for(let X0=0;X0<l;X0++){let L0=S[X0];I0(L0[0]+a*Y,L0[1]+a*Y,L0[2]+a*Y)}}$.addGroup(Y0,Z.length/3-Y0,0)}function s(){let Y0=Z.length/3,X0=0;r(j,X0),X0+=j.length;for(let L0=0,I=g.length;L0<I;L0++){let d=g[L0];r(d,X0),X0+=d.length}$.addGroup(Y0,Z.length/3-Y0,1)}function r(Y0,X0){let L0=Y0.length;while(--L0>=0){let I=L0,d=L0-1;if(d<0)d=Y0.length-1;for(let t=0,G0=Y+M*2;t<G0;t++){let N0=a*t,E0=a*(t+1),y=X0+I+N0,b0=X0+d+N0,M0=X0+d+E0,j0=X0+I+E0;v0(y,b0,M0,j0)}}}function K0(Y0,X0,L0){H.push(Y0),H.push(X0),H.push(L0)}function I0(Y0,X0,L0){k0(Y0),k0(X0),k0(L0);let I=Z.length/3,d=O.generateTopUV($,Z,I-3,I-2,I-1);a0(d[0]),a0(d[1]),a0(d[2])}function v0(Y0,X0,L0,I){k0(Y0),k0(X0),k0(I),k0(X0),k0(L0),k0(I);let d=Z.length/3,t=O.generateSideWallUV($,Z,d-6,d-3,d-2,d-1);a0(t[0]),a0(t[1]),a0(t[3]),a0(t[1]),a0(t[2]),a0(t[3])}function k0(Y0){Z.push(H[Y0*3+0]),Z.push(H[Y0*3+1]),Z.push(H[Y0*3+2])}function a0(Y0){G.push(Y0.x),G.push(Y0.y)}}}copy(J){return super.copy(J),this.parameters=Object.assign({},J.parameters),this}toJSON(){let J=super.toJSON(),Q=this.parameters.shapes,$=this.parameters.options;return _Y(Q,$,J)}static fromJSON(J,Q){let $=[];for(let G=0,K=J.shapes.length;G<K;G++){let W=Q[J.shapes[G]];$.push(W)}let Z=J.options.extrudePath;if(Z!==void 0)J.options.extrudePath=new M8[Z.type]().fromJSON(Z);return new U$($,J.options)}}var IY={generateTopUV:function(J,Q,$,Z,G){let K=Q[$*3],W=Q[$*3+1],H=Q[Z*3],F=Q[Z*3+1],Y=Q[G*3],X=Q[G*3+1];return[new P0(K,W),new P0(H,F),new P0(Y,X)]},generateSideWallUV:function(J,Q,$,Z,G,K){let W=Q[$*3],H=Q[$*3+1],F=Q[$*3+2],Y=Q[Z*3],X=Q[Z*3+1],E=Q[Z*3+2],U=Q[G*3],D=Q[G*3+1],q=Q[G*3+2],M=Q[K*3],L=Q[K*3+1],O=Q[K*3+2];if(Math.abs(H-X)<Math.abs(W-Y))return[new P0(W,1-F),new P0(Y,1-E),new P0(U,1-q),new P0(M,1-O)];else return[new P0(H,1-F),new P0(X,1-E),new P0(D,1-q),new P0(L,1-O)]}};function _Y(J,Q,$){if($.shapes=[],Array.isArray(J))for(let Z=0,G=J.length;Z<G;Z++){let K=J[Z];$.shapes.push(K.uuid)}else $.shapes.push(J.uuid);if($.options=Object.assign({},Q),Q.extrudePath!==void 0)$.options.extrudePath=Q.extrudePath.toJSON();return $}class t$ extends AJ{constructor(J=[new P0(0,-0.5),new P0(0.5,0),new P0(0,0.5)],Q=12,$=0,Z=Math.PI*2){super();this.type="LatheGeometry",this.parameters={points:J,segments:Q,phiStart:$,phiLength:Z},Q=Math.floor(Q),Z=e0(Z,0,Math.PI*2);let G=[],K=[],W=[],H=[],F=[],Y=1/Q,X=new n,E=new P0,U=new n,D=new n,q=new n,M=0,L=0;for(let O=0;O<=J.length-1;O++)switch(O){case 0:M=J[O+1].x-J[O].x,L=J[O+1].y-J[O].y,U.x=L*1,U.y=-M,U.z=L*0,q.copy(U),U.normalize(),H.push(U.x,U.y,U.z);break;case J.length-1:H.push(q.x,q.y,q.z);break;default:M=J[O+1].x-J[O].x,L=J[O+1].y-J[O].y,U.x=L*1,U.y=-M,U.z=L*0,D.copy(U),U.x+=q.x,U.y+=q.y,U.z+=q.z,U.normalize(),H.push(U.x,U.y,U.z),q.copy(D)}for(let O=0;O<=Q;O++){let z=$+O*Y*Z,T=Math.sin(z),P=Math.cos(z);for(let w=0;w<=J.length-1;w++){X.x=J[w].x*T,X.y=J[w].y,X.z=J[w].x*P,K.push(X.x,X.y,X.z),E.x=O/Q,E.y=w/(J.length-1),W.push(E.x,E.y);let v=H[3*w+0]*T,h=H[3*w+1],N=H[3*w+0]*P;F.push(v,h,N)}}for(let O=0;O<Q;O++)for(let z=0;z<J.length-1;z++){let T=z+O*J.length,P=T,w=T+J.length,v=T+J.length+1,h=T+1;G.push(P,w,h),G.push(v,h,w)}this.setIndex(G),this.setAttribute("position",new WJ(K,3)),this.setAttribute("uv",new WJ(W,2)),this.setAttribute("normal",new WJ(F,3))}copy(J){return super.copy(J),this.parameters=Object.assign({},J.parameters),this}static fromJSON(J){return new t$(J.points,J.segments,J.phiStart,J.phiLength)}}class X$ extends AJ{constructor(J=1,Q=1,$=1,Z=1){super();this.type="PlaneGeometry",this.parameters={width:J,height:Q,widthSegments:$,heightSegments:Z};let G=J/2,K=Q/2,W=Math.floor($),H=Math.floor(Z),F=W+1,Y=H+1,X=J/W,E=Q/H,U=[],D=[],q=[],M=[];for(let L=0;L<Y;L++){let O=L*E-K;for(let z=0;z<F;z++){let T=z*X-G;D.push(T,-O,0),q.push(0,0,1),M.push(z/W),M.push(1-L/H)}}for(let L=0;L<H;L++)for(let O=0;O<W;O++){let z=O+F*L,T=O+F*(L+1),P=O+1+F*(L+1),w=O+1+F*L;U.push(z,T,w),U.push(T,P,w)}this.setIndex(U),this.setAttribute("position",new WJ(D,3)),this.setAttribute("normal",new WJ(q,3)),this.setAttribute("uv",new WJ(M,2))}copy(J){return super.copy(J),this.parameters=Object.assign({},J.parameters),this}static fromJSON(J){return new X$(J.width,J.height,J.widthSegments,J.heightSegments)}}class y9 extends AJ{constructor(J=1,Q=32,$=16,Z=0,G=Math.PI*2,K=0,W=Math.PI){super();this.type="SphereGeometry",this.parameters={radius:J,widthSegments:Q,heightSegments:$,phiStart:Z,phiLength:G,thetaStart:K,thetaLength:W},Q=Math.max(3,Math.floor(Q)),$=Math.max(2,Math.floor($));let H=Math.min(K+W,Math.PI),F=0,Y=[],X=new n,E=new n,U=[],D=[],q=[],M=[];for(let L=0;L<=$;L++){let O=[],z=L/$,T=K+z*W,P=J*Math.cos(T),w=Math.sqrt(J*J-P*P),v=0;if(L===0&&K===0)v=0.5/Q;else if(L===$&&H===Math.PI)v=-0.5/Q;for(let h=0;h<=Q;h++){let N=h/Q,R=Z+N*G;X.x=-w*Math.cos(R),X.y=P,X.z=w*Math.sin(R),D.push(X.x,X.y,X.z),E.copy(X).normalize(),q.push(E.x,E.y,E.z),M.push(N+v,1-z),O.push(F++)}Y.push(O)}for(let L=0;L<$;L++)for(let O=0;O<Q;O++){let z=Y[L][O+1],T=Y[L][O],P=Y[L+1][O],w=Y[L+1][O+1];if(L!==0||K>0)U.push(z,T,w);if(L!==$-1||H<Math.PI)U.push(T,P,w)}this.setIndex(U),this.setAttribute("position",new WJ(D,3)),this.setAttribute("normal",new WJ(q,3)),this.setAttribute("uv",new WJ(M,2))}copy(J){return super.copy(J),this.parameters=Object.assign({},J.parameters),this}static fromJSON(J){return new y9(J.radius,J.widthSegments,J.heightSegments,J.phiStart,J.phiLength,J.thetaStart,J.thetaLength)}}class h9 extends AJ{constructor(J=1,Q=0.4,$=12,Z=48,G=Math.PI*2,K=0,W=Math.PI*2){super();this.type="TorusGeometry",this.parameters={radius:J,tube:Q,radialSegments:$,tubularSegments:Z,arc:G,thetaStart:K,thetaLength:W},$=Math.floor($),Z=Math.floor(Z);let H=[],F=[],Y=[],X=[],E=new n,U=new n,D=new n;for(let q=0;q<=$;q++){let M=K+q/$*W;for(let L=0;L<=Z;L++){let O=L/Z*G;U.x=(J+Q*Math.cos(M))*Math.cos(O),U.y=(J+Q*Math.cos(M))*Math.sin(O),U.z=Q*Math.sin(M),F.push(U.x,U.y,U.z),E.x=J*Math.cos(O),E.y=J*Math.sin(O),D.subVectors(U,E).normalize(),Y.push(D.x,D.y,D.z),X.push(L/Z),X.push(q/$)}}for(let q=1;q<=$;q++)for(let M=1;M<=Z;M++){let L=(Z+1)*q+M-1,O=(Z+1)*(q-1)+M-1,z=(Z+1)*(q-1)+M,T=(Z+1)*q+M;H.push(L,O,T),H.push(O,z,T)}this.setIndex(H),this.setAttribute("position",new WJ(F,3)),this.setAttribute("normal",new WJ(Y,3)),this.setAttribute("uv",new WJ(X,2))}copy(J){return super.copy(J),this.parameters=Object.assign({},J.parameters),this}static fromJSON(J){return new h9(J.radius,J.tube,J.radialSegments,J.tubularSegments,J.arc,J.thetaStart,J.thetaLength)}}class b9 extends AJ{constructor(J=new s8(new n(-1,-1,0),new n(-1,1,0),new n(1,1,0)),Q=64,$=1,Z=8,G=!1){super();this.type="TubeGeometry",this.parameters={path:J,tubularSegments:Q,radius:$,radialSegments:Z,closed:G};let K=J.computeFrenetFrames(Q,G);this.tangents=K.tangents,this.normals=K.normals,this.binormals=K.binormals;let W=new n,H=new n,F=new P0,Y=new n,X=[],E=[],U=[],D=[];q(),this.setIndex(D),this.setAttribute("position",new WJ(X,3)),this.setAttribute("normal",new WJ(E,3)),this.setAttribute("uv",new WJ(U,2));function q(){for(let z=0;z<Q;z++)M(z);M(G===!1?Q:0),O(),L()}function M(z){Y=J.getPointAt(z/Q,Y);let T=K.normals[z],P=K.binormals[z];for(let w=0;w<=Z;w++){let v=w/Z*Math.PI*2,h=Math.sin(v),N=-Math.cos(v);H.x=N*T.x+h*P.x,H.y=N*T.y+h*P.y,H.z=N*T.z+h*P.z,H.normalize(),E.push(H.x,H.y,H.z),W.x=Y.x+$*H.x,W.y=Y.y+$*H.y,W.z=Y.z+$*H.z,X.push(W.x,W.y,W.z)}}function L(){for(let z=1;z<=Q;z++)for(let T=1;T<=Z;T++){let P=(Z+1)*(z-1)+(T-1),w=(Z+1)*z+(T-1),v=(Z+1)*z+T,h=(Z+1)*(z-1)+T;D.push(P,w,h),D.push(w,v,h)}}function O(){for(let z=0;z<=Q;z++)for(let T=0;T<=Z;T++)F.x=z/Q,F.y=T/Z,U.push(F.x,F.y)}}copy(J){return super.copy(J),this.parameters=Object.assign({},J.parameters),this}toJSON(){let J=super.toJSON();return J.path=this.parameters.path.toJSON(),J}static fromJSON(J){return new b9(new M8[J.path.type]().fromJSON(J.path),J.tubularSegments,J.radius,J.radialSegments,J.closed)}}class o8 extends vQ{constructor(J){super();this.isShadowMaterial=!0,this.type="ShadowMaterial",this.color=new i0(0),this.transparent=!0,this.fog=!0,this.setValues(J)}copy(J){return super.copy(J),this.color.copy(J.color),this.fog=J.fog,this}}function E$(J){let Q={};for(let $ in J){Q[$]={};for(let Z in J[$]){let G=J[$][Z];if(dG(G))if(G.isRenderTargetTexture)c0("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),Q[$][Z]=null;else Q[$][Z]=G.clone();else if(Array.isArray(G))if(dG(G[0])){let K=[];for(let W=0,H=G.length;W<H;W++)K[W]=G[W].clone();Q[$][Z]=K}else Q[$][Z]=G.slice();else Q[$][Z]=G}}return Q}function bJ(J){let Q={};for(let $=0;$<J.length;$++){let Z=E$(J[$]);for(let G in Z)Q[G]=Z[G]}return Q}function dG(J){return J&&(J.isColor||J.isMatrix3||J.isMatrix4||J.isVector2||J.isVector3||J.isVector4||J.isTexture||J.isQuaternion)}function CY(J){let Q=[];for(let $=0;$<J.length;$++)Q.push(J[$].clone());return Q}function K7(J){let Q=J.getRenderTarget();if(Q===null)return J.outputColorSpace;if(Q.isXRRenderTarget===!0)return Q.texture.colorSpace;return $J.workingColorSpace}var $W={clone:E$,merge:bJ},AY=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,zY=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class rJ extends vQ{constructor(J){super();if(this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=AY,this.fragmentShader=zY,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,J!==void 0)this.setValues(J)}copy(J){return super.copy(J),this.fragmentShader=J.fragmentShader,this.vertexShader=J.vertexShader,this.uniforms=E$(J.uniforms),this.uniformsGroups=CY(J.uniformsGroups),this.defines=Object.assign({},J.defines),this.wireframe=J.wireframe,this.wireframeLinewidth=J.wireframeLinewidth,this.fog=J.fog,this.lights=J.lights,this.clipping=J.clipping,this.extensions=Object.assign({},J.extensions),this.glslVersion=J.glslVersion,this.defaultAttributeValues=Object.assign({},J.defaultAttributeValues),this.index0AttributeName=J.index0AttributeName,this.uniformsNeedUpdate=J.uniformsNeedUpdate,this}toJSON(J){let Q=super.toJSON(J);Q.glslVersion=this.glslVersion,Q.uniforms={};for(let Z in this.uniforms){let K=this.uniforms[Z].value;if(K&&K.isTexture)Q.uniforms[Z]={type:"t",value:K.toJSON(J).uuid};else if(K&&K.isColor)Q.uniforms[Z]={type:"c",value:K.getHex()};else if(K&&K.isVector2)Q.uniforms[Z]={type:"v2",value:K.toArray()};else if(K&&K.isVector3)Q.uniforms[Z]={type:"v3",value:K.toArray()};else if(K&&K.isVector4)Q.uniforms[Z]={type:"v4",value:K.toArray()};else if(K&&K.isMatrix3)Q.uniforms[Z]={type:"m3",value:K.toArray()};else if(K&&K.isMatrix4)Q.uniforms[Z]={type:"m4",value:K.toArray()};else Q.uniforms[Z]={value:K}}if(Object.keys(this.defines).length>0)Q.defines=this.defines;Q.vertexShader=this.vertexShader,Q.fragmentShader=this.fragmentShader,Q.lights=this.lights,Q.clipping=this.clipping;let $={};for(let Z in this.extensions)if(this.extensions[Z]===!0)$[Z]=!0;if(Object.keys($).length>0)Q.extensions=$;return Q}fromJSON(J,Q){if(super.fromJSON(J,Q),J.uniforms!==void 0)for(let $ in J.uniforms){let Z=J.uniforms[$];switch(this.uniforms[$]={},Z.type){case"t":this.uniforms[$].value=Q[Z.value]||null;break;case"c":this.uniforms[$].value=new i0().setHex(Z.value);break;case"v2":this.uniforms[$].value=new P0().fromArray(Z.value);break;case"v3":this.uniforms[$].value=new n().fromArray(Z.value);break;case"v4":this.uniforms[$].value=new RJ().fromArray(Z.value);break;case"m3":this.uniforms[$].value=new s0().fromArray(Z.value);break;case"m4":this.uniforms[$].value=new EJ().fromArray(Z.value);break;default:this.uniforms[$].value=Z.value}}if(J.defines!==void 0)this.defines=J.defines;if(J.vertexShader!==void 0)this.vertexShader=J.vertexShader;if(J.fragmentShader!==void 0)this.fragmentShader=J.fragmentShader;if(J.glslVersion!==void 0)this.glslVersion=J.glslVersion;if(J.extensions!==void 0)for(let $ in J.extensions)this.extensions[$]=J.extensions[$];if(J.lights!==void 0)this.lights=J.lights;if(J.clipping!==void 0)this.clipping=J.clipping;return this}}class W7 extends rJ{constructor(J){super(J);this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class e$ extends vQ{constructor(J){super();this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new i0(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new i0(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new P0(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new NQ,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(J)}copy(J){return super.copy(J),this.defines={STANDARD:""},this.color.copy(J.color),this.roughness=J.roughness,this.metalness=J.metalness,this.map=J.map,this.lightMap=J.lightMap,this.lightMapIntensity=J.lightMapIntensity,this.aoMap=J.aoMap,this.aoMapIntensity=J.aoMapIntensity,this.emissive.copy(J.emissive),this.emissiveMap=J.emissiveMap,this.emissiveIntensity=J.emissiveIntensity,this.bumpMap=J.bumpMap,this.bumpScale=J.bumpScale,this.normalMap=J.normalMap,this.normalMapType=J.normalMapType,this.normalScale.copy(J.normalScale),this.displacementMap=J.displacementMap,this.displacementScale=J.displacementScale,this.displacementBias=J.displacementBias,this.roughnessMap=J.roughnessMap,this.metalnessMap=J.metalnessMap,this.alphaMap=J.alphaMap,this.envMap=J.envMap,this.envMapRotation.copy(J.envMapRotation),this.envMapIntensity=J.envMapIntensity,this.wireframe=J.wireframe,this.wireframeLinewidth=J.wireframeLinewidth,this.wireframeLinecap=J.wireframeLinecap,this.wireframeLinejoin=J.wireframeLinejoin,this.flatShading=J.flatShading,this.fog=J.fog,this}}class cQ extends e${constructor(J){super();this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new P0(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return e0(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(Q){this.ior=(1+0.4*Q)/(1-0.4*Q)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new i0(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new i0(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new i0(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(J)}get anisotropy(){return this._anisotropy}set anisotropy(J){if(this._anisotropy>0!==J>0)this.version++;this._anisotropy=J}get clearcoat(){return this._clearcoat}set clearcoat(J){if(this._clearcoat>0!==J>0)this.version++;this._clearcoat=J}get iridescence(){return this._iridescence}set iridescence(J){if(this._iridescence>0!==J>0)this.version++;this._iridescence=J}get dispersion(){return this._dispersion}set dispersion(J){if(this._dispersion>0!==J>0)this.version++;this._dispersion=J}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(J){if(this._retroreflectivity>0!==J>0)this.version++;this._retroreflectivity=J}get sheen(){return this._sheen}set sheen(J){if(this._sheen>0!==J>0)this.version++;this._sheen=J}get transmission(){return this._transmission}set transmission(J){if(this._transmission>0!==J>0)this.version++;this._transmission=J}copy(J){return super.copy(J),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=J.anisotropy,this.anisotropyRotation=J.anisotropyRotation,this.anisotropyMap=J.anisotropyMap,this.clearcoat=J.clearcoat,this.clearcoatMap=J.clearcoatMap,this.clearcoatRoughness=J.clearcoatRoughness,this.clearcoatRoughnessMap=J.clearcoatRoughnessMap,this.clearcoatNormalMap=J.clearcoatNormalMap,this.clearcoatNormalScale.copy(J.clearcoatNormalScale),this.dispersion=J.dispersion,this.ior=J.ior,this.iridescence=J.iridescence,this.iridescenceMap=J.iridescenceMap,this.iridescenceIOR=J.iridescenceIOR,this.iridescenceThicknessRange=[...J.iridescenceThicknessRange],this.iridescenceThicknessMap=J.iridescenceThicknessMap,this.retroreflectivity=J.retroreflectivity,this.sheen=J.sheen,this.sheenColor.copy(J.sheenColor),this.sheenColorMap=J.sheenColorMap,this.sheenRoughness=J.sheenRoughness,this.sheenRoughnessMap=J.sheenRoughnessMap,this.transmission=J.transmission,this.transmissionMap=J.transmissionMap,this.thickness=J.thickness,this.thicknessMap=J.thicknessMap,this.attenuationDistance=J.attenuationDistance,this.attenuationColor.copy(J.attenuationColor),this.specularIntensity=J.specularIntensity,this.specularIntensityMap=J.specularIntensityMap,this.specularColor.copy(J.specularColor),this.specularColorMap=J.specularColorMap,this}}class a8 extends vQ{constructor(J){super();this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new i0(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new i0(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new P0(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new NQ,this.combine=0,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=0.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(J)}copy(J){return super.copy(J),this.color.copy(J.color),this.map=J.map,this.lightMap=J.lightMap,this.lightMapIntensity=J.lightMapIntensity,this.aoMap=J.aoMap,this.aoMapIntensity=J.aoMapIntensity,this.emissive.copy(J.emissive),this.emissiveMap=J.emissiveMap,this.emissiveIntensity=J.emissiveIntensity,this.bumpMap=J.bumpMap,this.bumpScale=J.bumpScale,this.normalMap=J.normalMap,this.normalMapType=J.normalMapType,this.normalScale.copy(J.normalScale),this.displacementMap=J.displacementMap,this.displacementScale=J.displacementScale,this.displacementBias=J.displacementBias,this.specularMap=J.specularMap,this.alphaMap=J.alphaMap,this.envMap=J.envMap,this.envMapRotation.copy(J.envMapRotation),this.combine=J.combine,this.reflectivity=J.reflectivity,this.envMapIntensity=J.envMapIntensity,this.refractionRatio=J.refractionRatio,this.wireframe=J.wireframe,this.wireframeLinewidth=J.wireframeLinewidth,this.wireframeLinecap=J.wireframeLinecap,this.wireframeLinejoin=J.wireframeLinejoin,this.flatShading=J.flatShading,this.fog=J.fog,this}}class H7 extends vQ{constructor(J){super();this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=3200,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(J)}copy(J){return super.copy(J),this.depthPacking=J.depthPacking,this.map=J.map,this.alphaMap=J.alphaMap,this.displacementMap=J.displacementMap,this.displacementScale=J.displacementScale,this.displacementBias=J.displacementBias,this.wireframe=J.wireframe,this.wireframeLinewidth=J.wireframeLinewidth,this}}class Y7 extends vQ{constructor(J){super();this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(J)}copy(J){return super.copy(J),this.map=J.map,this.alphaMap=J.alphaMap,this.displacementMap=J.displacementMap,this.displacementScale=J.displacementScale,this.displacementBias=J.displacementBias,this}}function b$(J,Q){if(!J||J.constructor===Q)return J;if(typeof Q.BYTES_PER_ELEMENT==="number")return new Q(J);return Array.prototype.slice.call(J)}function nZ(J){return J!==void 0&&J.inTangents!==void 0&&J.outTangents!==void 0}class N${constructor(J,Q,$,Z){this.parameterPositions=J,this._cachedIndex=0,this.resultBuffer=Z!==void 0?Z:new Q.constructor($),this.sampleValues=Q,this.valueSize=$,this.settings=null,this.DefaultSettings_={}}evaluate(J){let Q=this.parameterPositions,$=this._cachedIndex,Z=Q[$],G=Q[$-1];$:{J:{let K;Q:{Z:if(!(J<Z)){for(let W=$+2;;){if(Z===void 0){if(J<G)break Z;return $=Q.length,this._cachedIndex=$,this.copySampleValue_($-1)}if($===W)break;if(G=Z,Z=Q[++$],J<Z)break J}K=Q.length;break Q}if(!(J>=G)){let W=Q[1];if(J<W)$=2,G=W;for(let H=$-2;;){if(G===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if($===H)break;if(Z=G,G=Q[--$-1],J>=G)break J}K=$,$=0;break Q}break $}while($<K){let W=$+K>>>1;if(J<Q[W])K=W;else $=W+1}if(Z=Q[$],G=Q[$-1],G===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(Z===void 0)return $=Q.length,this._cachedIndex=$,this.copySampleValue_($-1)}this._cachedIndex=$,this.intervalChanged_($,G,Z)}return this.interpolate_($,G,J,Z)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(J){let Q=this.resultBuffer,$=this.sampleValues,Z=this.valueSize,G=J*Z;for(let K=0;K!==Z;++K)Q[K]=$[G+K];return Q}interpolate_(){throw Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}}class F7 extends N${constructor(J,Q,$,Z){super(J,Q,$,Z);this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:2400,endingEnd:2400}}intervalChanged_(J,Q,$){let Z=this.parameterPositions,G=J-2,K=J+1,W=Z[G],H=Z[K];if(W===void 0)switch(this.getSettings_().endingStart){case 2401:G=J,W=2*Q-$;break;case 2402:G=Z.length-2,W=Q+Z[G]-Z[G+1];break;default:G=J,W=$}if(H===void 0)switch(this.getSettings_().endingEnd){case 2401:K=J,H=2*$-Q;break;case 2402:K=1,H=$+Z[1]-Z[0];break;default:K=J-1,H=Q}let F=($-Q)*0.5,Y=this.valueSize;this._weightPrev=F/(Q-W),this._weightNext=F/(H-$),this._offsetPrev=G*Y,this._offsetNext=K*Y}interpolate_(J,Q,$,Z){let G=this.resultBuffer,K=this.sampleValues,W=this.valueSize,H=J*W,F=H-W,Y=this._offsetPrev,X=this._offsetNext,E=this._weightPrev,U=this._weightNext,D=($-Q)/(Z-Q),q=D*D,M=q*D,L=-E*M+2*E*q-E*D,O=(1+E)*M+(-1.5-2*E)*q+(-0.5+E)*D+1,z=(-1-U)*M+(1.5+U)*q+0.5*D,T=U*M-U*q;for(let P=0;P!==W;++P)G[P]=L*K[Y+P]+O*K[F+P]+z*K[H+P]+T*K[X+P];return G}}class U7 extends N${constructor(J,Q,$,Z){super(J,Q,$,Z)}interpolate_(J,Q,$,Z){let G=this.resultBuffer,K=this.sampleValues,W=this.valueSize,H=J*W,F=H-W,Y=($-Q)/(Z-Q),X=1-Y;for(let E=0;E!==W;++E)G[E]=K[F+E]*X+K[H+E]*Y;return G}}class X7 extends N${constructor(J,Q,$,Z){super(J,Q,$,Z)}interpolate_(J){return this.copySampleValue_(J-1)}}class E7 extends N${interpolate_(J,Q,$,Z){let G=this.resultBuffer,K=this.sampleValues,W=this.valueSize,H=J*W,F=H-W,Y=this.inTangents,X=this.outTangents;if(!Y||!X){let D=($-Q)/(Z-Q),q=1-D;for(let M=0;M!==W;++M)G[M]=K[F+M]*q+K[H+M]*D;return G}let E=W*2,U=J-1;for(let D=0;D!==W;++D){let q=K[F+D],M=K[H+D],L=U*E+D*2,O=X[L],z=X[L+1],T=J*E+D*2,P=Y[T],w=Y[T+1],v=wY($,Q,O,P,Z);G[D]=ZW(v,q,z,w,M)}return G}}function ZW(J,Q,$,Z,G){let K=1-J;return K*K*K*Q+3*K*K*J*$+3*K*J*J*Z+J*J*J*G}function TY(J,Q,$,Z,G){let K=1-J;return 3*K*K*($-Q)+6*K*J*(Z-$)+3*J*J*(G-Z)}function wY(J,Q,$,Z,G){let K=(J-Q)/(G-Q);for(let W=0;W<8;W++){let H=ZW(K,Q,$,Z,G)-J;if(Math.abs(H)<0.0000000001)break;let F=TY(K,Q,$,Z,G);if(Math.abs(F)<0.0000000001)break;K=Math.max(0,Math.min(1,K-H/F))}return K}class tJ{constructor(J,Q,$,Z){if(J===void 0)throw Error("THREE.KeyframeTrack: track name is undefined");if(Q===void 0||Q.length===0)throw Error("THREE.KeyframeTrack: no keyframes in track named "+J);this.name=J,this.times=b$(Q,this.TimeBufferType),this.values=b$($,this.ValueBufferType),this.setInterpolation(Z||this.DefaultInterpolation)}static toJSON(J){let Q=J.constructor,$;if(Q.toJSON!==this.toJSON)$=Q.toJSON(J);else{$={name:J.name,times:b$(J.times,Array),values:b$(J.values,Array)};let Z=J.getInterpolation();if(Z!==J.DefaultInterpolation)$.interpolation=Z;if(nZ(J.settings))$.settings={inTangents:b$(J.settings.inTangents,Array),outTangents:b$(J.settings.outTangents,Array)}}return $.type=J.ValueTypeName,$}InterpolantFactoryMethodDiscrete(J){return new X7(this.times,this.values,this.getValueSize(),J)}InterpolantFactoryMethodLinear(J){return new U7(this.times,this.values,this.getValueSize(),J)}InterpolantFactoryMethodSmooth(J){return new F7(this.times,this.values,this.getValueSize(),J)}InterpolantFactoryMethodBezier(J){let Q=new E7(this.times,this.values,this.getValueSize(),J);if(this.settings)Q.inTangents=this.settings.inTangents,Q.outTangents=this.settings.outTangents;return Q}setInterpolation(J){let Q;switch(J){case 2300:Q=this.InterpolantFactoryMethodDiscrete;break;case 2301:Q=this.InterpolantFactoryMethodLinear;break;case 2302:Q=this.InterpolantFactoryMethodSmooth;break;case 2303:Q=this.InterpolantFactoryMethodBezier;break}if(Q===void 0){let $="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(J!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error($);return c0("KeyframeTrack:",$),this}return this.createInterpolant=Q,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return 2300;case this.InterpolantFactoryMethodLinear:return 2301;case this.InterpolantFactoryMethodSmooth:return 2302;case this.InterpolantFactoryMethodBezier:return 2303}}getValueSize(){return this.values.length/this.times.length}shift(J){if(J!==0){let Q=this.times;for(let $=0,Z=Q.length;$!==Z;++$)Q[$]+=J}return this}scale(J){if(J!==1){let Q=this.times;for(let $=0,Z=Q.length;$!==Z;++$)Q[$]*=J;if(nZ(this.settings))cG(this.settings.inTangents,J),cG(this.settings.outTangents,J)}return this}trim(J,Q){let $=this.times,Z=$.length,G=0,K=Z-1;while(G!==Z&&$[G]<J)++G;while(K!==-1&&$[K]>Q)--K;if(++K,G!==0||K!==Z){if(G>=K)K=Math.max(K,1),G=K-1;let W=this.getValueSize();this.times=$.slice(G,K),this.values=this.values.slice(G*W,K*W)}return this}validate(){let J=!0,Q=this.getValueSize();if(Q-Math.floor(Q)!==0)n0("KeyframeTrack: Invalid value size in track.",this),J=!1;let $=this.times,Z=this.values,G=$.length;if(G===0)n0("KeyframeTrack: Track is empty.",this),J=!1;let K=null;for(let W=0;W!==G;W++){let H=$[W];if(typeof H==="number"&&isNaN(H)){n0("KeyframeTrack: Time is not a valid number.",this,W,H),J=!1;break}if(K!==null&&K>H){n0("KeyframeTrack: Out of order keys.",this,W,H,K),J=!1;break}K=H}if(Z!==void 0){if(vH(Z))for(let W=0,H=Z.length;W!==H;++W){let F=Z[W];if(isNaN(F)){n0("KeyframeTrack: Value is not a valid number.",this,W,F),J=!1;break}}}return J}optimize(){let J=this.times.slice(),Q=this.values.slice(),$=this.getValueSize(),Z=this.getInterpolation()===2302,G=J.length-1,K=1;for(let W=1;W<G;++W){let H=!1,F=J[W],Y=J[W+1];if(F!==Y&&(W!==1||F!==J[0]))if(!Z){let X=W*$,E=X-$,U=X+$;for(let D=0;D!==$;++D){let q=Q[X+D];if(q!==Q[E+D]||q!==Q[U+D]){H=!0;break}}}else H=!0;if(H){if(W!==K){J[K]=J[W];let X=W*$,E=K*$;for(let U=0;U!==$;++U)Q[E+U]=Q[X+U]}++K}}if(G>0){J[K]=J[G];for(let W=G*$,H=K*$,F=0;F!==$;++F)Q[H+F]=Q[W+F];++K}if(K!==J.length)this.times=J.slice(0,K),this.values=Q.slice(0,K*$);else this.times=J,this.values=Q;return this}clone(){let J=this.times.slice(),Q=this.values.slice(),Z=new this.constructor(this.name,J,Q);if(Z.createInterpolant=this.createInterpolant,nZ(this.settings))Z.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()};return Z}}function cG(J,Q){for(let $=0,Z=J.length;$!==Z;$+=2)J[$]*=Q}tJ.prototype.ValueTypeName="";tJ.prototype.TimeBufferType=Float32Array;tJ.prototype.ValueBufferType=Float32Array;tJ.prototype.DefaultInterpolation=2301;class D$ extends tJ{constructor(J,Q,$){super(J,Q,$)}}D$.prototype.ValueTypeName="bool";D$.prototype.ValueBufferType=Array;D$.prototype.DefaultInterpolation=2300;D$.prototype.InterpolantFactoryMethodLinear=void 0;D$.prototype.InterpolantFactoryMethodSmooth=void 0;class N7 extends tJ{constructor(J,Q,$,Z){super(J,Q,$,Z)}}N7.prototype.ValueTypeName="color";class D7 extends tJ{constructor(J,Q,$,Z){super(J,Q,$,Z)}}D7.prototype.ValueTypeName="number";class L7 extends N${constructor(J,Q,$,Z){super(J,Q,$,Z)}interpolate_(J,Q,$,Z){let G=this.resultBuffer,K=this.sampleValues,W=this.valueSize,H=($-Q)/(Z-Q),F=J*W;for(let Y=F+W;F!==Y;F+=4)KQ.slerpFlat(G,0,K,F-W,K,F,H);return G}}class r8 extends tJ{constructor(J,Q,$,Z){super(J,Q,$,Z)}InterpolantFactoryMethodLinear(J){return new L7(this.times,this.values,this.getValueSize(),J)}}r8.prototype.ValueTypeName="quaternion";r8.prototype.InterpolantFactoryMethodSmooth=void 0;class L$ extends tJ{constructor(J,Q,$){super(J,Q,$)}}L$.prototype.ValueTypeName="string";L$.prototype.ValueBufferType=Array;L$.prototype.DefaultInterpolation=2300;L$.prototype.InterpolantFactoryMethodLinear=void 0;L$.prototype.InterpolantFactoryMethodSmooth=void 0;class O7 extends tJ{constructor(J,Q,$,Z){super(J,Q,$,Z)}}O7.prototype.ValueTypeName="vector";class q7{constructor(J,Q,$){let Z=this,G=!1,K=0,W=0,H=void 0,F=[];this.onStart=void 0,this.onLoad=J,this.onProgress=Q,this.onError=$,this._abortController=null,this.itemStart=function(Y){if(W++,G===!1){if(Z.onStart!==void 0)Z.onStart(Y,K,W)}G=!0},this.itemEnd=function(Y){if(K++,Z.onProgress!==void 0)Z.onProgress(Y,K,W);if(K===W){if(G=!1,Z.onLoad!==void 0)Z.onLoad()}},this.itemError=function(Y){if(Z.onError!==void 0)Z.onError(Y)},this.resolveURL=function(Y){if(Y=Y.normalize("NFC"),H)return H(Y);return Y},this.setURLModifier=function(Y){return H=Y,this},this.addHandler=function(Y,X){return F.push(Y,X),this},this.removeHandler=function(Y){let X=F.indexOf(Y);if(X!==-1)F.splice(X,2);return this},this.getHandler=function(Y){for(let X=0,E=F.length;X<E;X+=2){let U=F[X],D=F[X+1];if(U.global)U.lastIndex=0;if(U.test(Y))return D}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){if(!this._abortController)this._abortController=new AbortController;return this._abortController}}var GW=new q7;class R7{constructor(J){if(this.manager=J!==void 0?J:GW,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(J,Q){let $=this;return new Promise(function(Z,G){$.load(J,Z,Q,G)})}parse(){}setCrossOrigin(J){return this.crossOrigin=J,this}setWithCredentials(J){return this.withCredentials=J,this}setPath(J){return this.path=J,this}setResourcePath(J){return this.resourcePath=J,this}setRequestHeader(J){return this.requestHeader=J,this}abort(){return this}}R7.DEFAULT_MATERIAL_NAME="__DEFAULT";class x9 extends CJ{constructor(J,Q=1){super();this.isLight=!0,this.type="Light",this.color=new i0(J),this.intensity=Q}copy(J,Q){return super.copy(J,Q),this.color.copy(J.color),this.intensity=J.intensity,this}toJSON(J){let Q=super.toJSON(J);return Q.object.color=this.color.getHex(),Q.object.intensity=this.intensity,Q}}class t8 extends x9{constructor(J,Q,$){super(J,$);this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(CJ.DEFAULT_UP),this.updateMatrix(),this.groundColor=new i0(Q)}copy(J,Q){return super.copy(J,Q),this.groundColor.copy(J.groundColor),this}toJSON(J){let Q=super.toJSON(J);return Q.object.groundColor=this.groundColor.getHex(),Q}}var sZ=new EJ,nG=new n,sG=new n;class e8{constructor(J){this.camera=J,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new P0(512,512),this.mapType=1009,this.map=null,this.mapPass=null,this.matrix=new EJ,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new S9,this._frameExtents=new P0(1,1),this._viewportCount=1,this._viewports=[new RJ(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(J){let Q=this.camera;nG.setFromMatrixPosition(J.matrixWorld),Q.position.copy(nG),sG.setFromMatrixPosition(J.target.matrixWorld),Q.lookAt(sG),Q.updateMatrixWorld(),this._updateMatrix(Q,this.matrix,this._frustum)}_updateMatrix(J,Q,$,Z){sZ.multiplyMatrices(J.projectionMatrix,J.matrixWorldInverse),$.setFromProjectionMatrix(sZ,J.coordinateSystem,J.reversedDepth);let G=this._frameExtents,K=Z?Z.z/G.x:1,W=Z?Z.w/G.y:1,H=Z?Z.x/G.x:0,F=Z?Z.y/G.y:0;if(J.coordinateSystem===2001||J.reversedDepth)Q.set(0.5*K,0,0,0.5*K+H,0,0.5*W,0,0.5*W+F,0,0,1,0,0,0,0,1);else Q.set(0.5*K,0,0,0.5*K+H,0,0.5*W,0,0.5*W+F,0,0,0.5,0.5,0,0,0,1);Q.multiply(sZ)}getViewport(J){return this._viewports[J]}getFrameExtents(){return this._frameExtents}dispose(){if(this.map)this.map.dispose();if(this.mapPass)this.mapPass.dispose()}copy(J){return this.camera=J.camera.clone(),this.intensity=J.intensity,this.bias=J.bias,this.radius=J.radius,this.autoUpdate=J.autoUpdate,this.needsUpdate=J.needsUpdate,this.normalBias=J.normalBias,this.blurSamples=J.blurSamples,this.mapSize.copy(J.mapSize),this.biasNode=J.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let J={};return J.intensity=this.intensity,J.bias=this.bias,J.normalBias=this.normalBias,J.radius=this.radius,J.blurSamples=this.blurSamples,J.mapSize=this.mapSize.toArray(),J.camera=this.camera.toJSON(!1).object,delete J.camera.matrix,J}}var q8=new n,R8=new KQ,XQ=new n;class JZ extends CJ{constructor(){super();this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new EJ,this.projectionMatrix=new EJ,this.projectionMatrixInverse=new EJ,this.coordinateSystem=2000,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(J,Q){return super.copy(J,Q),this.matrixWorldInverse.copy(J.matrixWorldInverse),this.projectionMatrix.copy(J.projectionMatrix),this.projectionMatrixInverse.copy(J.projectionMatrixInverse),this.coordinateSystem=J.coordinateSystem,this}getWorldDirection(J){return super.getWorldDirection(J).negate()}updateMatrixWorld(J){if(super.updateMatrixWorld(J),this.matrixWorld.decompose(q8,R8,XQ),XQ.x===1&&XQ.y===1&&XQ.z===1)this.matrixWorldInverse.copy(this.matrixWorld).invert();else this.matrixWorldInverse.compose(q8,R8,XQ.set(1,1,1)).invert()}updateWorldMatrix(J,Q,$=!1){if(super.updateWorldMatrix(J,Q,$),this.matrixWorld.decompose(q8,R8,XQ),XQ.x===1&&XQ.y===1&&XQ.z===1)this.matrixWorldInverse.copy(this.matrixWorld).invert();else this.matrixWorldInverse.compose(q8,R8,XQ.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}}var mQ=new n,iG=new P0,oG=new P0;class fJ extends JZ{constructor(J=50,Q=1,$=0.1,Z=2000){super();this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=J,this.zoom=1,this.near=$,this.far=Z,this.focus=10,this.aspect=Q,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(J,Q){return super.copy(J,Q),this.fov=J.fov,this.zoom=J.zoom,this.near=J.near,this.far=J.far,this.focus=J.focus,this.aspect=J.aspect,this.view=J.view===null?null:Object.assign({},J.view),this.filmGauge=J.filmGauge,this.filmOffset=J.filmOffset,this}setFocalLength(J){let Q=0.5*this.getFilmHeight()/J;this.fov=V8*2*Math.atan(Q),this.updateProjectionMatrix()}getFocalLength(){let J=Math.tan(BZ*0.5*this.fov);return 0.5*this.getFilmHeight()/J}getEffectiveFOV(){return V8*2*Math.atan(Math.tan(BZ*0.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(J,Q,$){mQ.set(-1,-1,0.5).applyMatrix4(this.projectionMatrixInverse),Q.set(mQ.x,mQ.y).multiplyScalar(-J/mQ.z),mQ.set(1,1,0.5).applyMatrix4(this.projectionMatrixInverse),$.set(mQ.x,mQ.y).multiplyScalar(-J/mQ.z)}getViewSize(J,Q){return this.getViewBounds(J,iG,oG),Q.subVectors(oG,iG)}setViewOffset(J,Q,$,Z,G,K){if(this.aspect=J/Q,this.view===null)this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1};this.view.enabled=!0,this.view.fullWidth=J,this.view.fullHeight=Q,this.view.offsetX=$,this.view.offsetY=Z,this.view.width=G,this.view.height=K,this.updateProjectionMatrix()}clearViewOffset(){if(this.view!==null)this.view.enabled=!1;this.updateProjectionMatrix()}updateProjectionMatrix(){let J=this.near,Q=J*Math.tan(BZ*0.5*this.fov)/this.zoom,$=2*Q,Z=this.aspect*$,G=-0.5*Z,K=this.view;if(this.view!==null&&this.view.enabled){let{fullWidth:H,fullHeight:F}=K;G+=K.offsetX*Z/H,Q-=K.offsetY*$/F,Z*=K.width/H,$*=K.height/F}let W=this.filmOffset;if(W!==0)G+=J*W/this.getFilmWidth();this.projectionMatrix.makePerspective(G,G+Z,Q,Q-$,J,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(J){let Q=super.toJSON(J);if(Q.object.fov=this.fov,Q.object.zoom=this.zoom,Q.object.near=this.near,Q.object.far=this.far,Q.object.focus=this.focus,Q.object.aspect=this.aspect,this.view!==null)Q.object.view=Object.assign({},this.view);return Q.object.filmGauge=this.filmGauge,Q.object.filmOffset=this.filmOffset,Q}}class KW extends e8{constructor(){super(new fJ(90,1,0.5,500));this.isPointLightShadow=!0}}class QZ extends x9{constructor(J,Q,$=0,Z=2){super(J,Q);this.isPointLight=!0,this.type="PointLight",this.distance=$,this.decay=Z,this.shadow=new KW}get power(){return this.intensity*4*Math.PI}set power(J){this.intensity=J/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(J,Q){return super.copy(J,Q),this.distance=J.distance,this.decay=J.decay,this.shadow=J.shadow.clone(),this}toJSON(J){let Q=super.toJSON(J);return Q.object.distance=this.distance,Q.object.decay=this.decay,Q.object.shadow=this.shadow.toJSON(),Q}}class g9 extends JZ{constructor(J=-1,Q=1,$=1,Z=-1,G=0.1,K=2000){super();this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=J,this.right=Q,this.top=$,this.bottom=Z,this.near=G,this.far=K,this.updateProjectionMatrix()}copy(J,Q){return super.copy(J,Q),this.left=J.left,this.right=J.right,this.top=J.top,this.bottom=J.bottom,this.near=J.near,this.far=J.far,this.zoom=J.zoom,this.view=J.view===null?null:Object.assign({},J.view),this}setViewOffset(J,Q,$,Z,G,K){if(this.view===null)this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1};this.view.enabled=!0,this.view.fullWidth=J,this.view.fullHeight=Q,this.view.offsetX=$,this.view.offsetY=Z,this.view.width=G,this.view.height=K,this.updateProjectionMatrix()}clearViewOffset(){if(this.view!==null)this.view.enabled=!1;this.updateProjectionMatrix()}updateProjectionMatrix(){let J=(this.right-this.left)/(2*this.zoom),Q=(this.top-this.bottom)/(2*this.zoom),$=(this.right+this.left)/2,Z=(this.top+this.bottom)/2,G=$-J,K=$+J,W=Z+Q,H=Z-Q;if(this.view!==null&&this.view.enabled){let F=(this.right-this.left)/this.view.fullWidth/this.zoom,Y=(this.top-this.bottom)/this.view.fullHeight/this.zoom;G+=F*this.view.offsetX,K=G+F*this.view.width,W-=Y*this.view.offsetY,H=W-Y*this.view.height}this.projectionMatrix.makeOrthographic(G,K,W,H,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(J){let Q=super.toJSON(J);if(Q.object.zoom=this.zoom,Q.object.left=this.left,Q.object.right=this.right,Q.object.top=this.top,Q.object.bottom=this.bottom,Q.object.near=this.near,Q.object.far=this.far,this.view!==null)Q.object.view=Object.assign({},this.view);return Q}}class WW extends e8{constructor(){super(new g9(-5,5,5,-5,0.5,500));this.isDirectionalLightShadow=!0}}class $Z extends x9{constructor(J,Q){super(J,Q);this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(CJ.DEFAULT_UP),this.updateMatrix(),this.target=new CJ,this.shadow=new WW}dispose(){super.dispose(),this.shadow.dispose()}copy(J){return super.copy(J),this.target=J.target.clone(),this.shadow=J.shadow.clone(),this}toJSON(J){let Q=super.toJSON(J);return Q.object.shadow=this.shadow.toJSON(),Q.object.target=this.target.uuid,Q}}var x$=-90,g$=1;class V7 extends CJ{constructor(J,Q,$){super();this.type="CubeCamera",this.renderTarget=$,this.coordinateSystem=null,this.activeMipmapLevel=0;let Z=new fJ(x$,g$,J,Q);Z.layers=this.layers,this.add(Z);let G=new fJ(x$,g$,J,Q);G.layers=this.layers,this.add(G);let K=new fJ(x$,g$,J,Q);K.layers=this.layers,this.add(K);let W=new fJ(x$,g$,J,Q);W.layers=this.layers,this.add(W);let H=new fJ(x$,g$,J,Q);H.layers=this.layers,this.add(H);let F=new fJ(x$,g$,J,Q);F.layers=this.layers,this.add(F)}updateCoordinateSystem(){let J=this.coordinateSystem,Q=this.children.concat(),[$,Z,G,K,W,H]=Q;for(let F of Q)this.remove(F);if(J===2000)$.up.set(0,1,0),$.lookAt(1,0,0),Z.up.set(0,1,0),Z.lookAt(-1,0,0),G.up.set(0,0,-1),G.lookAt(0,1,0),K.up.set(0,0,1),K.lookAt(0,-1,0),W.up.set(0,1,0),W.lookAt(0,0,1),H.up.set(0,1,0),H.lookAt(0,0,-1);else if(J===2001)$.up.set(0,-1,0),$.lookAt(-1,0,0),Z.up.set(0,-1,0),Z.lookAt(1,0,0),G.up.set(0,0,1),G.lookAt(0,1,0),K.up.set(0,0,-1),K.lookAt(0,-1,0),W.up.set(0,-1,0),W.lookAt(0,0,1),H.up.set(0,-1,0),H.lookAt(0,0,-1);else throw Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+J);for(let F of Q)this.add(F),F.updateMatrixWorld()}update(J,Q){if(this.parent===null)this.updateMatrixWorld();let{renderTarget:$,activeMipmapLevel:Z}=this;if(this.coordinateSystem!==J.coordinateSystem)this.coordinateSystem=J.coordinateSystem,this.updateCoordinateSystem();let[G,K,W,H,F,Y]=this.children,X=J.getRenderTarget(),E=J.getActiveCubeFace(),U=J.getActiveMipmapLevel(),D=J.xr.enabled;J.xr.enabled=!1;let q=$.texture.generateMipmaps;$.texture.generateMipmaps=!1;let M=!1;if(J.isWebGLRenderer===!0)M=J.state.buffers.depth.getReversed();else M=J.reversedDepthBuffer;if(J.setRenderTarget($,0,Z),M&&J.autoClear===!1)J.clearDepth();if(J.render(Q,G),J.setRenderTarget($,1,Z),M&&J.autoClear===!1)J.clearDepth();if(J.render(Q,K),J.setRenderTarget($,2,Z),M&&J.autoClear===!1)J.clearDepth();if(J.render(Q,W),J.setRenderTarget($,3,Z),M&&J.autoClear===!1)J.clearDepth();if(J.render(Q,H),J.setRenderTarget($,4,Z),M&&J.autoClear===!1)J.clearDepth();if(J.render(Q,F),$.texture.generateMipmaps=q,J.setRenderTarget($,5,Z),M&&J.autoClear===!1)J.clearDepth();J.render(Q,Y),J.setRenderTarget(X,E,U),J.xr.enabled=D,$.texture.needsPMREMUpdate=!0}}class M7 extends fJ{constructor(J=[]){super();this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=J}}var P7="\\[\\]\\.:\\/",SY=new RegExp("["+P7+"]","g"),B7="[^"+P7+"]",jY="[^"+P7.replace("\\.","")+"]",vY=/((?:WC+[\/:])*)/.source.replace("WC",B7),fY=/(WCOD+)?/.source.replace("WCOD",jY),yY=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",B7),hY=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",B7),bY=new RegExp("^"+vY+fY+yY+hY+"$"),xY=["material","materials","bones","map"];class HW{constructor(J,Q,$){let Z=$||UJ.parseTrackName(Q);this._targetGroup=J,this._bindings=J.subscribe_(Q,Z)}getValue(J,Q){this.bind();let $=this._targetGroup.nCachedObjects_,Z=this._bindings[$];if(Z!==void 0)Z.getValue(J,Q)}setValue(J,Q){let $=this._bindings;for(let Z=this._targetGroup.nCachedObjects_,G=$.length;Z!==G;++Z)$[Z].setValue(J,Q)}bind(){let J=this._bindings;for(let Q=this._targetGroup.nCachedObjects_,$=J.length;Q!==$;++Q)J[Q].bind()}unbind(){let J=this._bindings;for(let Q=this._targetGroup.nCachedObjects_,$=J.length;Q!==$;++Q)J[Q].unbind()}}class UJ{constructor(J,Q,$){this.path=Q,this.parsedPath=$||UJ.parseTrackName(Q),this.node=UJ.findNode(J,this.parsedPath.nodeName),this.rootNode=J,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(J,Q,$){if(!(J&&J.isAnimationObjectGroup))return new UJ(J,Q,$);else return new UJ.Composite(J,Q,$)}static sanitizeNodeName(J){return J.replace(/\s/g,"_").replace(SY,"")}static parseTrackName(J){let Q=bY.exec(J);if(Q===null)throw Error("THREE.PropertyBinding: Cannot parse trackName: "+J);let $={nodeName:Q[2],objectName:Q[3],objectIndex:Q[4],propertyName:Q[5],propertyIndex:Q[6]},Z=$.nodeName&&$.nodeName.lastIndexOf(".");if(Z!==void 0&&Z!==-1){let G=$.nodeName.substring(Z+1);if(xY.indexOf(G)!==-1)$.nodeName=$.nodeName.substring(0,Z),$.objectName=G}if($.propertyName===null||$.propertyName.length===0)throw Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+J);return $}static findNode(J,Q){if(Q===void 0||Q===""||Q==="."||Q===-1||Q===J.name||Q===J.uuid)return J;if(J.skeleton){let $=J.skeleton.getBoneByName(Q);if($!==void 0)return $}if(J.children){let $=function(G){for(let K=0;K<G.length;K++){let W=G[K];if(W.name===Q||W.uuid===Q)return W;let H=$(W.children);if(H)return H}return null},Z=$(J.children);if(Z)return Z}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(J,Q){J[Q]=this.targetObject[this.propertyName]}_getValue_array(J,Q){let $=this.resolvedProperty;for(let Z=0,G=$.length;Z!==G;++Z)J[Q++]=$[Z]}_getValue_arrayElement(J,Q){J[Q]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(J,Q){this.resolvedProperty.toArray(J,Q)}_setValue_direct(J,Q){this.targetObject[this.propertyName]=J[Q]}_setValue_direct_setNeedsUpdate(J,Q){this.targetObject[this.propertyName]=J[Q],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(J,Q){this.targetObject[this.propertyName]=J[Q],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(J,Q){let $=this.resolvedProperty;for(let Z=0,G=$.length;Z!==G;++Z)$[Z]=J[Q++]}_setValue_array_setNeedsUpdate(J,Q){let $=this.resolvedProperty;for(let Z=0,G=$.length;Z!==G;++Z)$[Z]=J[Q++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(J,Q){let $=this.resolvedProperty;for(let Z=0,G=$.length;Z!==G;++Z)$[Z]=J[Q++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(J,Q){this.resolvedProperty[this.propertyIndex]=J[Q]}_setValue_arrayElement_setNeedsUpdate(J,Q){this.resolvedProperty[this.propertyIndex]=J[Q],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(J,Q){this.resolvedProperty[this.propertyIndex]=J[Q],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(J,Q){this.resolvedProperty.fromArray(J,Q)}_setValue_fromArray_setNeedsUpdate(J,Q){this.resolvedProperty.fromArray(J,Q),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(J,Q){this.resolvedProperty.fromArray(J,Q),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(J,Q){this.bind(),this.getValue(J,Q)}_setValue_unbound(J,Q){this.bind(),this.setValue(J,Q)}bind(){let J=this.node,Q=this.parsedPath,$=Q.objectName,Z=Q.propertyName,G=Q.propertyIndex;if(!J)J=UJ.findNode(this.rootNode,Q.nodeName),this.node=J;if(this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!J){c0("PropertyBinding: No target node found for track: "+this.path+".");return}if($){let F=Q.objectIndex;switch($){case"materials":if(!J.material){n0("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!J.material.materials){n0("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}J=J.material.materials;break;case"bones":if(!J.skeleton){n0("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}J=J.skeleton.bones;for(let Y=0;Y<J.length;Y++)if(J[Y].name===F){F=Y;break}break;case"map":if("map"in J){J=J.map;break}if(!J.material){n0("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!J.material.map){n0("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}J=J.material.map;break;default:if(J[$]===void 0){n0("PropertyBinding: Can not bind to objectName of node undefined.",this);return}J=J[$]}if(F!==void 0){if(J[F]===void 0){n0("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,J);return}J=J[F]}}let K=J[Z];if(K===void 0){let F=Q.nodeName;n0("PropertyBinding: Trying to update property for track: "+F+"."+Z+" but it wasn't found.",J);return}let W=this.Versioning.None;if(this.targetObject=J,J.isMaterial===!0)W=this.Versioning.NeedsUpdate;else if(J.isObject3D===!0)W=this.Versioning.MatrixWorldNeedsUpdate;let H=this.BindingType.Direct;if(G!==void 0){if(Z==="morphTargetInfluences"){if(!J.geometry){n0("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!J.geometry.morphAttributes){n0("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}if(J.morphTargetDictionary[G]!==void 0)G=J.morphTargetDictionary[G]}H=this.BindingType.ArrayElement,this.resolvedProperty=K,this.propertyIndex=G}else if(K.fromArray!==void 0&&K.toArray!==void 0)H=this.BindingType.HasFromToArray,this.resolvedProperty=K;else if(Array.isArray(K))H=this.BindingType.EntireArray,this.resolvedProperty=K;else this.propertyName=Z;this.getValue=this.GetterByBindingType[H],this.setValue=this.SetterByBindingTypeAndVersioning[H][W]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}}UJ.Composite=HW;UJ.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};UJ.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};UJ.prototype.GetterByBindingType=[UJ.prototype._getValue_direct,UJ.prototype._getValue_array,UJ.prototype._getValue_arrayElement,UJ.prototype._getValue_toArray];UJ.prototype.SetterByBindingTypeAndVersioning=[[UJ.prototype._setValue_direct,UJ.prototype._setValue_direct_setNeedsUpdate,UJ.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[UJ.prototype._setValue_array,UJ.prototype._setValue_array_setNeedsUpdate,UJ.prototype._setValue_array_setMatrixWorldNeedsUpdate],[UJ.prototype._setValue_arrayElement,UJ.prototype._setValue_arrayElement_setNeedsUpdate,UJ.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[UJ.prototype._setValue_fromArray,UJ.prototype._setValue_fromArray_setNeedsUpdate,UJ.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var _E=new Float32Array(1);class k7{static{k7.prototype.isMatrix2=!0}constructor(J,Q,$,Z){if(this.elements=[1,0,0,1],J!==void 0)this.set(J,Q,$,Z)}identity(){return this.set(1,0,0,1),this}fromArray(J,Q=0){for(let $=0;$<4;$++)this.elements[$]=J[$+Q];return this}set(J,Q,$,Z){let G=this.elements;return G[0]=J,G[2]=Q,G[1]=$,G[3]=Z,this}}function I7(J,Q,$,Z){let G=gY(Z);switch($){case 1021:return J*Q;case 1028:return J*Q/G.components*G.byteLength;case 1029:return J*Q/G.components*G.byteLength;case 1030:return J*Q*2/G.components*G.byteLength;case 1031:return J*Q*2/G.components*G.byteLength;case 1022:return J*Q*3/G.components*G.byteLength;case 1023:return J*Q*4/G.components*G.byteLength;case 1033:return J*Q*4/G.components*G.byteLength;case 33776:case 33777:return Math.floor((J+3)/4)*Math.floor((Q+3)/4)*8;case 33778:case 33779:return Math.floor((J+3)/4)*Math.floor((Q+3)/4)*16;case 35841:case 35843:return Math.max(J,16)*Math.max(Q,8)/4;case 35840:case 35842:return Math.max(J,8)*Math.max(Q,8)/2;case 36196:case 37492:case 37488:case 37489:return Math.floor((J+3)/4)*Math.floor((Q+3)/4)*8;case 37496:case 37490:case 37491:return Math.floor((J+3)/4)*Math.floor((Q+3)/4)*16;case 37808:return Math.floor((J+3)/4)*Math.floor((Q+3)/4)*16;case 37809:return Math.floor((J+4)/5)*Math.floor((Q+3)/4)*16;case 37810:return Math.floor((J+4)/5)*Math.floor((Q+4)/5)*16;case 37811:return Math.floor((J+5)/6)*Math.floor((Q+4)/5)*16;case 37812:return Math.floor((J+5)/6)*Math.floor((Q+5)/6)*16;case 37813:return Math.floor((J+7)/8)*Math.floor((Q+4)/5)*16;case 37814:return Math.floor((J+7)/8)*Math.floor((Q+5)/6)*16;case 37815:return Math.floor((J+7)/8)*Math.floor((Q+7)/8)*16;case 37816:return Math.floor((J+9)/10)*Math.floor((Q+4)/5)*16;case 37817:return Math.floor((J+9)/10)*Math.floor((Q+5)/6)*16;case 37818:return Math.floor((J+9)/10)*Math.floor((Q+7)/8)*16;case 37819:return Math.floor((J+9)/10)*Math.floor((Q+9)/10)*16;case 37820:return Math.floor((J+11)/12)*Math.floor((Q+9)/10)*16;case 37821:return Math.floor((J+11)/12)*Math.floor((Q+11)/12)*16;case 36492:case 36494:case 36495:return Math.ceil(J/4)*Math.ceil(Q/4)*16;case 36283:case 36284:return Math.ceil(J/4)*Math.ceil(Q/4)*8;case 36285:case 36286:return Math.ceil(J/4)*Math.ceil(Q/4)*16}throw Error(`Unable to determine texture byte length for ${$} format.`)}function gY(J){switch(J){case 1009:case 1010:return{byteLength:1,components:1};case 1012:case 1011:case 1016:return{byteLength:2,components:1};case 1017:case 1018:return{byteLength:2,components:4};case 1014:case 1013:case 1015:return{byteLength:4,components:1};case 35902:case 35899:return{byteLength:4,components:3}}throw Error(`THREE.TextureUtils: Unknown texture type ${J}.`)}if(typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"186"}}));if(typeof window<"u")if(window.__THREE__)c0("WARNING: Multiple instances of Three.js being imported.");else window.__THREE__="186";function TW(){let J=null,Q=!1,$=null,Z=null;function G(K,W){Z=J.requestAnimationFrame(G),$(K,W)}return{start:function(){if(Q===!0)return;if($===null)return;if(J===null)return;Z=J.requestAnimationFrame(G),Q=!0},stop:function(){if(J!==null)J.cancelAnimationFrame(Z);Q=!1},setAnimationLoop:function(K){$=K},setContext:function(K){J=K}}}function cY(J){let Q=new WeakMap;function $(H,F){let{array:Y,usage:X}=H,E=Y.byteLength,U=J.createBuffer();J.bindBuffer(F,U),J.bufferData(F,Y,X),H.onUploadCallback();let D;if(Y instanceof Float32Array)D=J.FLOAT;else if(typeof Float16Array<"u"&&Y instanceof Float16Array)D=J.HALF_FLOAT;else if(Y instanceof Uint16Array)if(H.isFloat16BufferAttribute)D=J.HALF_FLOAT;else D=J.UNSIGNED_SHORT;else if(Y instanceof Int16Array)D=J.SHORT;else if(Y instanceof Uint32Array)D=J.UNSIGNED_INT;else if(Y instanceof Int32Array)D=J.INT;else if(Y instanceof Int8Array)D=J.BYTE;else if(Y instanceof Uint8Array)D=J.UNSIGNED_BYTE;else if(Y instanceof Uint8ClampedArray)D=J.UNSIGNED_BYTE;else throw Error("THREE.WebGLAttributes: Unsupported buffer data format: "+Y);return{buffer:U,type:D,bytesPerElement:Y.BYTES_PER_ELEMENT,version:H.version,size:E}}function Z(H,F,Y){let{array:X,updateRanges:E}=F;if(J.bindBuffer(Y,H),E.length===0)J.bufferSubData(Y,0,X);else{E.sort((D,q)=>D.start-q.start);let U=0;for(let D=1;D<E.length;D++){let q=E[U],M=E[D];if(M.start<=q.start+q.count+1)q.count=Math.max(q.count,M.start+M.count-q.start);else++U,E[U]=M}E.length=U+1;for(let D=0,q=E.length;D<q;D++){let M=E[D];J.bufferSubData(Y,M.start*X.BYTES_PER_ELEMENT,X,M.start,M.count)}F.clearUpdateRanges()}F.onUploadCallback()}function G(H){if(H.isInterleavedBufferAttribute)H=H.data;return Q.get(H)}function K(H){if(H.isInterleavedBufferAttribute)H=H.data;let F=Q.get(H);if(F)J.deleteBuffer(F.buffer),Q.delete(H)}function W(H,F){if(H.isInterleavedBufferAttribute)H=H.data;if(H.isGLBufferAttribute){let X=Q.get(H);if(!X||X.version<H.version)Q.set(H,{buffer:H.buffer,type:H.type,bytesPerElement:H.elementSize,version:H.version});return}let Y=Q.get(H);if(Y===void 0)Q.set(H,$(H,F));else if(Y.version<H.version){if(Y.size!==H.array.byteLength)throw Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");Z(Y.buffer,H,F),Y.version=H.version}}return{get:G,remove:K,update:W}}var nY=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,sY=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,iY=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,oY=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,aY=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,rY=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,tY=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,eY=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,JF=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,QF=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,$F=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,ZF=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,GF=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,KF=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,WF=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,HF=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,YF=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,FF=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,UF=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,XF=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,EF=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,NF=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,DF=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,LF=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,OF=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,qF=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
#endif`,RF=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,VF=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,MF=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,PF=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,BF="gl_FragColor = linearToOutputTexel( gl_FragColor );",kF=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,IF=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,_F=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
#endif`,CF=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,AF=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,zF=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,TF=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,wF=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,SF=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,jF=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,vF=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,fF=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,yF=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,hF=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,bF=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif
#include <lightprobes_pars_fragment>`,xF=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureCubeUV( envMap, envMapRotation * retroVec, roughness );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_CUBE_UV
					vec3 bentNormal = cross( bitangent, viewDir );
					bentNormal = normalize( cross( bentNormal, bitangent ) );
					bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
					return getIBLRetroRadiance( viewDir, bentNormal, roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,gF=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,pF=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,lF=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,mF=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,uF=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,dF=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		return 0.5 / max( gv + gl, EPSILON );
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = texture2D( ltc_1, uvClearcoat );
			vec4 t2Clearcoat = texture2D( ltc_2, uvClearcoat );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness ) * RECIPROCAL_PI;
 	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	vec3 indirectSpecular = radiance * singleScattering;
	indirectSpecular += multiScattering * cosineWeightedIrradiance;
	vec3 indirectDiffuse = diffuse * cosineWeightedIrradiance;
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
		indirectDiffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
	reflectedLight.indirectDiffuse += indirectDiffuse;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,cF=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = texture2D( dfgLUT, vec2( material.roughness, dotNVms ) ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#ifdef USE_LIGHT_PROBES_GRID
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		irradiance += getLightProbeGridIrradiance( probeWorldPos, probeWorldNormal );
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,nF=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_CUBE_UV )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,sF=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,iF=`#ifdef USE_LIGHT_PROBES_GRID
uniform highp sampler3D probesSH;
uniform vec3 probesMin;
uniform vec3 probesMax;
uniform vec3 probesResolution;
vec3 getLightProbeGridIrradiance( vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 resMinusOne = res - 1.0;
	vec3 probeSpacing = gridRange / resMinusOne;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.0, 1.0 );
	uvw = uvw * resMinusOne / res + 0.5 / res;
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = texture( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ) );
	vec4 s1 = texture( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ) );
	vec4 s2 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s3 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s4 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s5 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s6 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ) );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,oF=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,aF=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,rF=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,tF=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,eF=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,JU=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,QU=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,$U=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,ZU=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,GU=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,KU=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,WU=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,HU=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,YU=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,FU=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,UU=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#ifdef DOUBLE_SIDED
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,XU=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,EU=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,NU=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,DU=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,LU=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,OU=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,qU=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,RU=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,VU=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,MU=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,PU=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,BU=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,kU=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,IU=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,_U=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,CU=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,AU=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,zU=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			shadowCoord.z += shadowBias;
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				float radius = shadowRadius * texelSize.x;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = texture2D( shadowMap, shadowCoord.xy ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = texture2D( shadowMap, shadowCoord.xy ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float dp = ( shadowCameraNear * ( shadowCameraFar - viewSpaceZ ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
				dp -= shadowBias;
			#else
				float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
				dp += shadowBias;
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			vec2 sample0 = vogelDiskSample( 0, 5, phi );
			vec2 sample1 = vogelDiskSample( 1, 5, phi );
			vec2 sample2 = vogelDiskSample( 2, 5, phi );
			vec2 sample3 = vogelDiskSample( 3, 5, phi );
			vec2 sample4 = vogelDiskSample( 4, 5, phi );
			shadow = (
				texture( shadowMap, vec4( bd3D + ( tangent * sample0.x + bitangent * sample0.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample1.x + bitangent * sample1.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample2.x + bitangent * sample2.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample3.x + bitangent * sample3.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample4.x + bitangent * sample4.y ) * texelSize, dp ) )
			) * 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureCube( shadowMap, bd3D ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,TU=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,wU=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,SU=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,jU=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,vU=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,fU=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,yU=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,hU=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,bU=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,xU=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,gU=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,pU=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,lU=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,mU=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,uU=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,dU=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,cU=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,nU=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,sU=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,iU=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,oU=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,aU=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,rU=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,tU=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,eU=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,JX=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,QX=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,$X=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,ZX=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,GX=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,KX=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,WX=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,HX=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,YX=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,FX=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,UX=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,XX=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,EX=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,NX=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,DX=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,LX=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,OX=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,qX=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,RX=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,VX=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,MX=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,PX=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,BX=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,kX=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,IX=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,_X=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,t0={alphahash_fragment:nY,alphahash_pars_fragment:sY,alphamap_fragment:iY,alphamap_pars_fragment:oY,alphatest_fragment:aY,alphatest_pars_fragment:rY,aomap_fragment:tY,aomap_pars_fragment:eY,batching_pars_vertex:JF,batching_vertex:QF,begin_vertex:$F,beginnormal_vertex:ZF,bsdfs:GF,iridescence_fragment:KF,bumpmap_pars_fragment:WF,clipping_planes_fragment:HF,clipping_planes_pars_fragment:YF,clipping_planes_pars_vertex:FF,clipping_planes_vertex:UF,color_fragment:XF,color_pars_fragment:EF,color_pars_vertex:NF,color_vertex:DF,common:LF,cube_uv_reflection_fragment:OF,defaultnormal_vertex:qF,displacementmap_pars_vertex:RF,displacementmap_vertex:VF,emissivemap_fragment:MF,emissivemap_pars_fragment:PF,colorspace_fragment:BF,colorspace_pars_fragment:kF,envmap_fragment:IF,envmap_common_pars_fragment:_F,envmap_pars_fragment:CF,envmap_pars_vertex:AF,envmap_physical_pars_fragment:xF,envmap_vertex:zF,fog_vertex:TF,fog_pars_vertex:wF,fog_fragment:SF,fog_pars_fragment:jF,gradientmap_pars_fragment:vF,lightmap_pars_fragment:fF,lights_lambert_fragment:yF,lights_lambert_pars_fragment:hF,lights_pars_begin:bF,lights_toon_fragment:gF,lights_toon_pars_fragment:pF,lights_phong_fragment:lF,lights_phong_pars_fragment:mF,lights_physical_fragment:uF,lights_physical_pars_fragment:dF,lights_fragment_begin:cF,lights_fragment_maps:nF,lights_fragment_end:sF,lightprobes_pars_fragment:iF,logdepthbuf_fragment:oF,logdepthbuf_pars_fragment:aF,logdepthbuf_pars_vertex:rF,logdepthbuf_vertex:tF,map_fragment:eF,map_pars_fragment:JU,map_particle_fragment:QU,map_particle_pars_fragment:$U,metalnessmap_fragment:ZU,metalnessmap_pars_fragment:GU,morphinstance_vertex:KU,morphcolor_vertex:WU,morphnormal_vertex:HU,morphtarget_pars_vertex:YU,morphtarget_vertex:FU,normal_fragment_begin:UU,normal_fragment_maps:XU,normal_pars_fragment:EU,normal_pars_vertex:NU,normal_vertex:DU,normalmap_pars_fragment:LU,clearcoat_normal_fragment_begin:OU,clearcoat_normal_fragment_maps:qU,clearcoat_pars_fragment:RU,iridescence_pars_fragment:VU,opaque_fragment:MU,packing:PU,premultiplied_alpha_fragment:BU,project_vertex:kU,dithering_fragment:IU,dithering_pars_fragment:_U,roughnessmap_fragment:CU,roughnessmap_pars_fragment:AU,shadowmap_pars_fragment:zU,shadowmap_pars_vertex:TU,shadowmap_vertex:wU,shadowmask_pars_fragment:SU,skinbase_vertex:jU,skinning_pars_vertex:vU,skinning_vertex:fU,skinnormal_vertex:yU,specularmap_fragment:hU,specularmap_pars_fragment:bU,tonemapping_fragment:xU,tonemapping_pars_fragment:gU,transmission_fragment:pU,transmission_pars_fragment:lU,uv_pars_fragment:mU,uv_pars_vertex:uU,uv_vertex:dU,worldpos_vertex:cU,background_vert:nU,background_frag:sU,backgroundCube_vert:iU,backgroundCube_frag:oU,cube_vert:aU,cube_frag:rU,depth_vert:tU,depth_frag:eU,distance_vert:JX,distance_frag:QX,equirect_vert:$X,equirect_frag:ZX,linedashed_vert:GX,linedashed_frag:KX,meshbasic_vert:WX,meshbasic_frag:HX,meshlambert_vert:YX,meshlambert_frag:FX,meshmatcap_vert:UX,meshmatcap_frag:XX,meshnormal_vert:EX,meshnormal_frag:NX,meshphong_vert:DX,meshphong_frag:LX,meshphysical_vert:OX,meshphysical_frag:qX,meshtoon_vert:RX,meshtoon_frag:VX,points_vert:MX,points_frag:PX,shadow_vert:BX,shadow_frag:kX,sprite_vert:IX,sprite_frag:_X},z0={common:{diffuse:{value:new i0(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new s0},alphaMap:{value:null},alphaMapTransform:{value:new s0},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new s0}},envmap:{envMap:{value:null},envMapRotation:{value:new s0},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:0.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new s0}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new s0}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new s0},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new s0},normalScale:{value:new P0(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new s0},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new s0}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new s0}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new s0}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:0.00025},fogNear:{value:1},fogFar:{value:2000},fogColor:{value:new i0(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:null},probesMin:{value:new n},probesMax:{value:new n},probesResolution:{value:new n}},points:{diffuse:{value:new i0(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new s0},alphaTest:{value:0},uvTransform:{value:new s0}},sprite:{diffuse:{value:new i0(16777215)},opacity:{value:1},center:{value:new P0(0.5,0.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new s0},alphaMap:{value:null},alphaMapTransform:{value:new s0},alphaTest:{value:0}}},VQ={basic:{uniforms:bJ([z0.common,z0.specularmap,z0.envmap,z0.aomap,z0.lightmap,z0.fog]),vertexShader:t0.meshbasic_vert,fragmentShader:t0.meshbasic_frag},lambert:{uniforms:bJ([z0.common,z0.specularmap,z0.envmap,z0.aomap,z0.lightmap,z0.emissivemap,z0.bumpmap,z0.normalmap,z0.displacementmap,z0.fog,z0.lights,{emissive:{value:new i0(0)},envMapIntensity:{value:1}}]),vertexShader:t0.meshlambert_vert,fragmentShader:t0.meshlambert_frag},phong:{uniforms:bJ([z0.common,z0.specularmap,z0.envmap,z0.aomap,z0.lightmap,z0.emissivemap,z0.bumpmap,z0.normalmap,z0.displacementmap,z0.fog,z0.lights,{emissive:{value:new i0(0)},specular:{value:new i0(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:t0.meshphong_vert,fragmentShader:t0.meshphong_frag},standard:{uniforms:bJ([z0.common,z0.envmap,z0.aomap,z0.lightmap,z0.emissivemap,z0.bumpmap,z0.normalmap,z0.displacementmap,z0.roughnessmap,z0.metalnessmap,z0.fog,z0.lights,{emissive:{value:new i0(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:t0.meshphysical_vert,fragmentShader:t0.meshphysical_frag},toon:{uniforms:bJ([z0.common,z0.aomap,z0.lightmap,z0.emissivemap,z0.bumpmap,z0.normalmap,z0.displacementmap,z0.gradientmap,z0.fog,z0.lights,{emissive:{value:new i0(0)}}]),vertexShader:t0.meshtoon_vert,fragmentShader:t0.meshtoon_frag},matcap:{uniforms:bJ([z0.common,z0.bumpmap,z0.normalmap,z0.displacementmap,z0.fog,{matcap:{value:null}}]),vertexShader:t0.meshmatcap_vert,fragmentShader:t0.meshmatcap_frag},points:{uniforms:bJ([z0.points,z0.fog]),vertexShader:t0.points_vert,fragmentShader:t0.points_frag},dashed:{uniforms:bJ([z0.common,z0.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:t0.linedashed_vert,fragmentShader:t0.linedashed_frag},depth:{uniforms:bJ([z0.common,z0.displacementmap]),vertexShader:t0.depth_vert,fragmentShader:t0.depth_frag},normal:{uniforms:bJ([z0.common,z0.bumpmap,z0.normalmap,z0.displacementmap,{opacity:{value:1}}]),vertexShader:t0.meshnormal_vert,fragmentShader:t0.meshnormal_frag},sprite:{uniforms:bJ([z0.sprite,z0.fog]),vertexShader:t0.sprite_vert,fragmentShader:t0.sprite_frag},background:{uniforms:{uvTransform:{value:new s0},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:t0.background_vert,fragmentShader:t0.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new s0}},vertexShader:t0.backgroundCube_vert,fragmentShader:t0.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:t0.cube_vert,fragmentShader:t0.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:t0.equirect_vert,fragmentShader:t0.equirect_frag},distance:{uniforms:bJ([z0.common,z0.displacementmap,{referencePosition:{value:new n},nearDistance:{value:1},farDistance:{value:1000}}]),vertexShader:t0.distance_vert,fragmentShader:t0.distance_frag},shadow:{uniforms:bJ([z0.lights,z0.fog,{color:{value:new i0(0)},opacity:{value:1}}]),vertexShader:t0.shadow_vert,fragmentShader:t0.shadow_frag}};VQ.physical={uniforms:bJ([VQ.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new s0},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new s0},clearcoatNormalScale:{value:new P0(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new s0},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new s0},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new s0},sheen:{value:0},sheenColor:{value:new i0(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new s0},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new s0},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new s0},transmissionSamplerSize:{value:new P0},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new s0},attenuationDistance:{value:0},attenuationColor:{value:new i0(0)},specularColor:{value:new i0(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new s0},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new s0},anisotropyVector:{value:new P0},anisotropyMap:{value:null},anisotropyMapTransform:{value:new s0}}]),vertexShader:t0.meshphysical_vert,fragmentShader:t0.meshphysical_frag};var ZZ={r:0,b:0,g:0},CX=new EJ,wW=new s0;wW.set(-1,0,0,0,1,0,0,0,1);function AX(J,Q,$,Z,G,K){let W=new i0(0),H=G===!0?0:1,F,Y,X=null,E=0,U=null;function D(z){let T=z.isScene===!0?z.background:null;if(T&&T.isTexture){let P=z.backgroundBlurriness>0;T=Q.get(T,P)}return T}function q(z){let T=!1,P=D(z);if(P===null)L(W,H);else if(P&&P.isColor)L(P,1),T=!0;let w=J.xr.getEnvironmentBlendMode();if(w==="additive")$.buffers.color.setClear(0,0,0,1,K);else if(w==="alpha-blend")$.buffers.color.setClear(0,0,0,0,K);if(J.autoClear||T)$.buffers.depth.setTest(!0),$.buffers.depth.setMask(!0),$.buffers.color.setMask(!0),J.clear(J.autoClearColor,J.autoClearDepth,J.autoClearStencil)}function M(z,T){let P=D(T);if(P&&(P.isCubeTexture||P.mapping===C9)){if(Y===void 0)Y=new VJ(new HQ(1,1,1),new rJ({name:"BackgroundCubeMaterial",uniforms:E$(VQ.backgroundCube.uniforms),vertexShader:VQ.backgroundCube.vertexShader,fragmentShader:VQ.backgroundCube.fragmentShader,side:hJ,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),Y.geometry.deleteAttribute("normal"),Y.geometry.deleteAttribute("uv"),Y.onBeforeRender=function(w,v,h){this.matrixWorld.copyPosition(h.matrixWorld)},Object.defineProperty(Y.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),Z.update(Y);if(Y.material.uniforms.envMap.value=P,Y.material.uniforms.backgroundBlurriness.value=T.backgroundBlurriness,Y.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,Y.material.uniforms.backgroundRotation.value.setFromMatrix4(CX.makeRotationFromEuler(T.backgroundRotation)).transpose(),P.isCubeTexture&&P.isRenderTargetTexture===!1)Y.material.uniforms.backgroundRotation.value.premultiply(wW);if(Y.material.toneMapped=$J.getTransfer(P.colorSpace)!==DJ,X!==P||E!==P.version||U!==J.toneMapping)Y.material.needsUpdate=!0,X=P,E=P.version,U=J.toneMapping;Y.layers.enableAll(),z.unshift(Y,Y.geometry,Y.material,0,0,null)}else if(P&&P.isTexture){if(F===void 0)F=new VJ(new X$(2,2),new rJ({name:"BackgroundMaterial",uniforms:E$(VQ.background.uniforms),vertexShader:VQ.background.vertexShader,fragmentShader:VQ.background.fragmentShader,side:d$,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),F.geometry.deleteAttribute("normal"),Object.defineProperty(F.material,"map",{get:function(){return this.uniforms.t2D.value}}),Z.update(F);if(F.material.uniforms.t2D.value=P,F.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,F.material.toneMapped=$J.getTransfer(P.colorSpace)!==DJ,P.matrixAutoUpdate===!0)P.updateMatrix();if(F.material.uniforms.uvTransform.value.copy(P.matrix),X!==P||E!==P.version||U!==J.toneMapping)F.material.needsUpdate=!0,X=P,E=P.version,U=J.toneMapping;F.layers.enableAll(),z.unshift(F,F.geometry,F.material,0,0,null)}}function L(z,T){z.getRGB(ZZ,K7(J)),$.buffers.color.setClear(ZZ.r,ZZ.g,ZZ.b,T,K)}function O(){if(Y!==void 0)Y.geometry.dispose(),Y.material.dispose(),Y=void 0;if(F!==void 0)F.geometry.dispose(),F.material.dispose(),F=void 0}return{getClearColor:function(){return W},setClearColor:function(z,T=1){W.set(z),H=T,L(W,H)},getClearAlpha:function(){return H},setClearAlpha:function(z){H=z,L(W,H)},render:q,addToRenderList:M,dispose:O}}function zX(J,Q){let $=J.getParameter(J.MAX_VERTEX_ATTRIBS),Z={},G=U(null),K=G,W=!1;function H(f,b,x,j,m){let a=!1,c=E(f,j,x,b);if(K!==c)K=c,Y(K.object);if(a=D(f,j,x,m),a)q(f,j,x,m);if(m!==null)Q.update(m,J.ELEMENT_ARRAY_BUFFER);if(a||W){if(W=!1,P(f,b,x,j),m!==null)J.bindBuffer(J.ELEMENT_ARRAY_BUFFER,Q.get(m).buffer)}}function F(){return J.createVertexArray()}function Y(f){return J.bindVertexArray(f)}function X(f){return J.deleteVertexArray(f)}function E(f,b,x,j){let m=j.wireframe===!0,a=Z[b.id];if(a===void 0)a={},Z[b.id]=a;let c=f.isInstancedMesh===!0?f.id:0,p=a[c];if(p===void 0)p={},a[c]=p;let V=p[x.id];if(V===void 0)V={},p[x.id]=V;let k=V[m];if(k===void 0)k=U(F()),V[m]=k;return k}function U(f){let b=[],x=[],j=[];for(let m=0;m<$;m++)b[m]=0,x[m]=0,j[m]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:b,enabledAttributes:x,attributeDivisors:j,object:f,attributes:{},index:null}}function D(f,b,x,j){let m=K.attributes,a=b.attributes,c=0,p=x.getAttributes();for(let V in p)if(p[V].location>=0){let A=m[V],S=a[V];if(S===void 0){if(V==="instanceMatrix"&&f.instanceMatrix)S=f.instanceMatrix;if(V==="instanceColor"&&f.instanceColor)S=f.instanceColor}if(A===void 0)return!0;if(A.attribute!==S)return!0;if(S&&A.data!==S.data)return!0;c++}if(K.attributesNum!==c)return!0;if(K.index!==j)return!0;return!1}function q(f,b,x,j){let m={},a=b.attributes,c=0,p=x.getAttributes();for(let V in p)if(p[V].location>=0){let A=a[V];if(A===void 0){if(V==="instanceMatrix"&&f.instanceMatrix)A=f.instanceMatrix;if(V==="instanceColor"&&f.instanceColor)A=f.instanceColor}let S={};if(S.attribute=A,A&&A.data)S.data=A.data;m[V]=S,c++}K.attributes=m,K.attributesNum=c,K.index=j}function M(){let f=K.newAttributes;for(let b=0,x=f.length;b<x;b++)f[b]=0}function L(f){O(f,0)}function O(f,b){let{newAttributes:x,enabledAttributes:j,attributeDivisors:m}=K;if(x[f]=1,j[f]===0)J.enableVertexAttribArray(f),j[f]=1;if(m[f]!==b)J.vertexAttribDivisor(f,b),m[f]=b}function z(){let{newAttributes:f,enabledAttributes:b}=K;for(let x=0,j=b.length;x<j;x++)if(b[x]!==f[x])J.disableVertexAttribArray(x),b[x]=0}function T(f,b,x,j,m,a,c){if(c===!0)J.vertexAttribIPointer(f,b,x,m,a);else J.vertexAttribPointer(f,b,x,j,m,a)}function P(f,b,x,j){M();let m=j.attributes,a=x.getAttributes(),c=b.defaultAttributeValues;for(let p in a){let V=a[p];if(V.location>=0){let k=m[p];if(k===void 0){if(p==="instanceMatrix"&&f.instanceMatrix)k=f.instanceMatrix;if(p==="instanceColor"&&f.instanceColor)k=f.instanceColor}if(k!==void 0){let{normalized:A,itemSize:S}=k,l=Q.get(k);if(l===void 0)continue;let{buffer:$0,type:F0,bytesPerElement:s}=l,r=F0===J.INT||F0===J.UNSIGNED_INT||k.gpuType===H6;if(k.isInterleavedBufferAttribute){let K0=k.data,I0=K0.stride,v0=k.offset;if(K0.isInstancedInterleavedBuffer){for(let k0=0;k0<V.locationSize;k0++)O(V.location+k0,K0.meshPerAttribute);if(f.isInstancedMesh!==!0&&j._maxInstanceCount===void 0)j._maxInstanceCount=K0.meshPerAttribute*K0.count}else for(let k0=0;k0<V.locationSize;k0++)L(V.location+k0);J.bindBuffer(J.ARRAY_BUFFER,$0);for(let k0=0;k0<V.locationSize;k0++)T(V.location+k0,S/V.locationSize,F0,A,I0*s,(v0+S/V.locationSize*k0)*s,r)}else{if(k.isInstancedBufferAttribute){for(let K0=0;K0<V.locationSize;K0++)O(V.location+K0,k.meshPerAttribute);if(f.isInstancedMesh!==!0&&j._maxInstanceCount===void 0)j._maxInstanceCount=k.meshPerAttribute*k.count}else for(let K0=0;K0<V.locationSize;K0++)L(V.location+K0);J.bindBuffer(J.ARRAY_BUFFER,$0);for(let K0=0;K0<V.locationSize;K0++)T(V.location+K0,S/V.locationSize,F0,A,S*s,S/V.locationSize*K0*s,r)}}else if(c!==void 0){let A=c[p];if(A!==void 0)switch(A.length){case 2:J.vertexAttrib2fv(V.location,A);break;case 3:J.vertexAttrib3fv(V.location,A);break;case 4:J.vertexAttrib4fv(V.location,A);break;default:J.vertexAttrib1fv(V.location,A)}}}}z()}function w(){R();for(let f in Z){let b=Z[f];for(let x in b){let j=b[x];for(let m in j){let a=j[m];for(let c in a)X(a[c].object),delete a[c];delete j[m]}}delete Z[f]}}function v(f){if(Z[f.id]===void 0)return;let b=Z[f.id];for(let x in b){let j=b[x];for(let m in j){let a=j[m];for(let c in a)X(a[c].object),delete a[c];delete j[m]}}delete Z[f.id]}function h(f){for(let b in Z){let x=Z[b];for(let j in x){let m=x[j];if(m[f.id]===void 0)continue;let a=m[f.id];for(let c in a)X(a[c].object),delete a[c];delete m[f.id]}}}function N(f){for(let b in Z){let x=Z[b],j=f.isInstancedMesh===!0?f.id:0,m=x[j];if(m===void 0)continue;for(let a in m){let c=m[a];for(let p in c)X(c[p].object),delete c[p];delete m[a]}if(delete x[j],Object.keys(x).length===0)delete Z[b]}}function R(){if(g(),W=!0,K===G)return;K=G,Y(K.object)}function g(){G.geometry=null,G.program=null,G.wireframe=!1}return{setup:H,reset:R,resetDefaultState:g,dispose:w,releaseStatesOfGeometry:v,releaseStatesOfObject:N,releaseStatesOfProgram:h,initAttributes:M,enableAttribute:L,disableUnusedAttributes:z}}function TX(J,Q,$){let Z;function G(F){Z=F}function K(F,Y){J.drawArrays(Z,F,Y),$.update(Y,Z,1)}function W(F,Y,X){if(X===0)return;J.drawArraysInstanced(Z,F,Y,X),$.update(Y,Z,X)}function H(F,Y,X){if(X===0)return;Q.get("WEBGL_multi_draw").multiDrawArraysWEBGL(Z,F,0,Y,0,X);let U=0;for(let D=0;D<X;D++)U+=Y[D];$.update(U,Z,1)}this.setMode=G,this.render=K,this.renderInstances=W,this.renderMultiDraw=H}function wX(J,Q,$,Z){let G;function K(){if(G!==void 0)return G;if(Q.has("EXT_texture_filter_anisotropic")===!0){let h=Q.get("EXT_texture_filter_anisotropic");G=J.getParameter(h.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else G=0;return G}function W(h){if(h!==qQ&&Z.convert(h)!==J.getParameter(J.IMPLEMENTATION_COLOR_READ_FORMAT))return!1;return!0}function H(h){let N=h===OQ&&(Q.has("EXT_color_buffer_half_float")||Q.has("EXT_color_buffer_float"));if(h!==GQ&&h!==wQ&&!N&&Z.convert(h)!==J.getParameter(J.IMPLEMENTATION_COLOR_READ_TYPE))return!1;return!0}function F(h){if(h==="highp"){if(J.getShaderPrecisionFormat(J.VERTEX_SHADER,J.HIGH_FLOAT).precision>0&&J.getShaderPrecisionFormat(J.FRAGMENT_SHADER,J.HIGH_FLOAT).precision>0)return"highp";h="mediump"}if(h==="mediump"){if(J.getShaderPrecisionFormat(J.VERTEX_SHADER,J.MEDIUM_FLOAT).precision>0&&J.getShaderPrecisionFormat(J.FRAGMENT_SHADER,J.MEDIUM_FLOAT).precision>0)return"mediump"}return"lowp"}let Y=$.precision!==void 0?$.precision:"highp",X=F(Y);if(X!==Y)c0("WebGLRenderer:",Y,"not supported, using",X,"instead."),Y=X;let E=$.logarithmicDepthBuffer===!0,U=$.reversedDepthBuffer===!0&&Q.has("EXT_clip_control");if($.reversedDepthBuffer===!0&&U===!1)c0("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.");let D=J.getParameter(J.MAX_TEXTURE_IMAGE_UNITS),q=J.getParameter(J.MAX_VERTEX_TEXTURE_IMAGE_UNITS),M=J.getParameter(J.MAX_TEXTURE_SIZE),L=J.getParameter(J.MAX_CUBE_MAP_TEXTURE_SIZE),O=J.getParameter(J.MAX_VERTEX_ATTRIBS),z=J.getParameter(J.MAX_VERTEX_UNIFORM_VECTORS),T=J.getParameter(J.MAX_VARYING_VECTORS),P=J.getParameter(J.MAX_FRAGMENT_UNIFORM_VECTORS),w=J.getParameter(J.MAX_SAMPLES),v=J.getParameter(J.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:K,getMaxPrecision:F,textureFormatReadable:W,textureTypeReadable:H,precision:Y,logarithmicDepthBuffer:E,reversedDepthBuffer:U,maxTextures:D,maxVertexTextures:q,maxTextureSize:M,maxCubemapSize:L,maxAttributes:O,maxVertexUniforms:z,maxVaryings:T,maxFragmentUniforms:P,maxSamples:w,samples:v}}function SX(J){let Q=this,$=null,Z=0,G=!1,K=!1,W=new EQ,H=new s0,F={value:null,needsUpdate:!1};this.uniform=F,this.numPlanes=0,this.numIntersection=0,this.init=function(E,U){let D=E.length!==0||U||Z!==0||G;return G=U,Z=E.length,D},this.beginShadows=function(){K=!0,X(null)},this.endShadows=function(){K=!1},this.setGlobalState=function(E,U){$=X(E,U,0)},this.setState=function(E,U,D){let{clippingPlanes:q,clipIntersection:M,clipShadows:L}=E,O=J.get(E);if(!G||q===null||q.length===0||K&&!L)if(K)X(null);else Y();else{let z=K?0:Z,T=z*4,P=O.clippingState||null;F.value=P,P=X(q,U,T,D);for(let w=0;w!==T;++w)P[w]=$[w];O.clippingState=P,this.numIntersection=M?this.numPlanes:0,this.numPlanes+=z}};function Y(){if(F.value!==$)F.value=$,F.needsUpdate=Z>0;Q.numPlanes=Z,Q.numIntersection=0}function X(E,U,D,q){let M=E!==null?E.length:0,L=null;if(M!==0){if(L=F.value,q!==!0||L===null){let O=D+M*4,z=U.matrixWorldInverse;if(H.getNormalMatrix(z),L===null||L.length<O)L=new Float32Array(O);for(let T=0,P=D;T!==M;++T,P+=4)W.copy(E[T]).applyMatrix4(z,H),W.normal.toArray(L,P),L[P+3]=W.constant}F.value=L,F.needsUpdate=!0}return Q.numPlanes=M,Q.numIntersection=0,L}}var Q9=4,jX=6,vX=20,fX=256,p9=new g9,YW=new i0,_7=null,C7=0,A7=0,z7=!1,yX=new n,O$=new n;class d9{constructor(J){this._renderer=J,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._sizeLods=[],this._lodMeshes=[],this._backgroundBox=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null}fromScene(J,Q=0,$=0.1,Z=100,G={}){let{size:K=256,position:W=yX}=G;_7=this._renderer.getRenderTarget(),C7=this._renderer.getActiveCubeFace(),A7=this._renderer.getActiveMipmapLevel(),z7=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(K);let H=this._allocateTargets();if(H.depthBuffer=!0,this._sceneToCubeUV(J,$,Z,H,W),Q>0)this._blur(H,0,0,Q);return this._applyPMREM(H),this._cleanup(H),H}fromEquirectangular(J,Q=null){return this._fromTexture(J,Q)}fromCubemap(J,Q=null){return this._fromTexture(J,Q)}compileCubemapShader(){if(this._cubemapMaterial===null)this._cubemapMaterial=XW(),this._compileMaterial(this._cubemapMaterial)}compileEquirectangularShader(){if(this._equirectMaterial===null)this._equirectMaterial=UW(),this._compileMaterial(this._equirectMaterial)}dispose(){if(this._dispose(),this._cubemapMaterial!==null)this._cubemapMaterial.dispose();if(this._equirectMaterial!==null)this._equirectMaterial.dispose();if(this._backgroundBox!==null)this._backgroundBox.geometry.dispose(),this._backgroundBox.material.dispose()}_setSize(J){this._lodMax=Math.floor(Math.log2(J)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){if(this._blurMaterial!==null)this._blurMaterial.dispose();if(this._ggxMaterial!==null)this._ggxMaterial.dispose();if(this._pingPongRenderTarget!==null)this._pingPongRenderTarget.dispose();for(let J=0;J<this._lodMeshes.length;J++)this._lodMeshes[J].geometry.dispose()}_cleanup(J){this._renderer.setRenderTarget(_7,C7,A7),this._renderer.xr.enabled=z7,J.scissorTest=!1,J9(J,0,0,J.width,J.height)}_fromTexture(J,Q){if(J.mapping===n$||J.mapping===$$)this._setSize(J.image.length===0?16:J.image[0].width||J.image[0].image.width);else this._setSize(J.image.width/4);_7=this._renderer.getRenderTarget(),C7=this._renderer.getActiveCubeFace(),A7=this._renderer.getActiveMipmapLevel(),z7=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let $=Q||this._allocateTargets();return this._textureToCubeUV(J,$),this._applyPMREM($),this._cleanup($),$}_allocateTargets(){let J=3*Math.max(this._cubeSize,112),Q=4*this._cubeSize,$={magFilter:lJ,minFilter:lJ,generateMipmaps:!1,type:OQ,format:qQ,colorSpace:d6,depthBuffer:!1},Z=FW(J,Q,$);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==J||this._pingPongRenderTarget.height!==Q){if(this._pingPongRenderTarget!==null)this._dispose();this._pingPongRenderTarget=FW(J,Q,$);let{_lodMax:G}=this;({lodMeshes:this._lodMeshes,sizeLods:this._sizeLods}=hX(G)),this._blurMaterial=xX(G,J,Q),this._ggxMaterial=bX(G,J,Q)}return Z}_compileMaterial(J){let Q=new VJ(new AJ,J);this._renderer.compile(Q,p9)}_sceneToCubeUV(J,Q,$,Z,G){let H=new fJ(90,1,Q,$),F=[1,-1,1,1,1,1],Y=[1,1,1,-1,-1,-1],X=this._renderer,E=X.autoClear,U=X.toneMapping;if(X.getClearColor(YW),X.toneMapping=ZQ,X.autoClear=!1,X.state.buffers.depth.getReversed())X.setRenderTarget(Z),X.clearDepth(),X.setRenderTarget(null);if(this._backgroundBox===null)this._backgroundBox=new VJ(new HQ,new g8({name:"PMREM.Background",side:hJ,depthWrite:!1,depthTest:!1}));let q=this._backgroundBox,M=q.material,L=!1,O=J.background;if(O){if(O.isColor)M.color.copy(O),J.background=null,L=!0}else M.color.copy(YW),L=!0;for(let z=0;z<6;z++){let T=z%3;if(T===0)H.up.set(0,F[z],0),H.position.set(G.x,G.y,G.z),H.lookAt(G.x+Y[z],G.y,G.z);else if(T===1)H.up.set(0,0,F[z]),H.position.set(G.x,G.y,G.z),H.lookAt(G.x,G.y+Y[z],G.z);else H.up.set(0,F[z],0),H.position.set(G.x,G.y,G.z),H.lookAt(G.x,G.y,G.z+Y[z]);let P=this._cubeSize;if(J9(Z,T*P,z>2?P:0,P,P),X.setRenderTarget(Z),L)X.render(q,H);X.render(J,H)}X.toneMapping=U,X.autoClear=E,J.background=O}_textureToCubeUV(J,Q){let $=this._renderer,Z=J.mapping===n$||J.mapping===$$;if(Z){if(this._cubemapMaterial===null)this._cubemapMaterial=XW();this._cubemapMaterial.uniforms.flipEnvMap.value=J.isRenderTargetTexture===!1?-1:1}else if(this._equirectMaterial===null)this._equirectMaterial=UW();let G=Z?this._cubemapMaterial:this._equirectMaterial,K=this._lodMeshes[0];K.material=G;let W=G.uniforms;W.envMap.value=J;let H=this._cubeSize;J9(Q,0,0,3*H,2*H),$.setRenderTarget(Q),$.render(K,p9)}_applyPMREM(J){let Q=this._renderer,$=Q.autoClear;Q.autoClear=!1;let Z=this._lodMeshes.length;for(let G=1;G<Z;G++)this._applyGGXFilter(J,G-1,G);Q.autoClear=$}_applyGGXFilter(J,Q,$){let Z=this._renderer,G=this._pingPongRenderTarget,K=this._ggxMaterial,W=this._lodMeshes[$];W.material=K;let H=K.uniforms,F=$/(this._lodMeshes.length-1),Y=Q/(this._lodMeshes.length-1),X=Math.sqrt(F*F-Y*Y),E=F*1.25,U=X*E,{_lodMax:D}=this,q=this._sizeLods[$],M=3*q*($>D-Q9?$-D+Q9:0),L=4*(this._cubeSize-q);H.envMap.value=J.texture,H.roughness.value=U,H.mipInt.value=D-Q,J9(G,M,L,3*q,2*q),Z.setRenderTarget(G),Z.render(W,p9),H.envMap.value=G.texture,H.roughness.value=0,H.mipInt.value=D-$,J9(J,M,L,3*q,2*q),Z.setRenderTarget(J),Z.render(W,p9)}_blur(J,Q,$,Z){let G=this._pingPongRenderTarget,K=Math.min(Z,Math.PI)/Math.SQRT2;this._blurPass(J,G,Q,$,K),this._blurPass(G,J,$,$,K)}_blurPass(J,Q,$,Z,G){let K=this._renderer,W=this._blurMaterial,H=this._lodMeshes[Z];H.material=W;let F=W.uniforms;F.envMap.value=J.texture,F.sigma.value=G,F.mipInt.value=this._lodMax-$;let Y=this._sizeLods[Z],X=3*Y*(Z>this._lodMax-Q9?Z-this._lodMax+Q9:0),E=4*(this._cubeSize-Y);J9(Q,X,E,3*Y,2*Y),K.setRenderTarget(Q),K.render(H,p9)}}function hX(J){let Q=[],$=[],Z=J,G=J-Q9+1+jX;for(let K=0;K<G;K++){let W=Math.pow(2,Z);Q.push(W);let H=1/(W-2),F=-H,Y=1+H,X=[F,F,Y,F,Y,Y,F,F,Y,Y,F,Y],E=6,U=6,D=3,q=new Float32Array(D*U*E),M=new Float32Array(D*U*E);for(let O=0;O<E;O++){let z=O%3*2/3-1,T=O>2?0:-1,P=[z,T,0,z+0.6666666666666666,T,0,z+0.6666666666666666,T+1,0,z,T,0,z+0.6666666666666666,T+1,0,z,T+1,0];q.set(P,D*U*O);for(let w=0;w<U;w++){let v=X[w*2]*2-1,h=X[w*2+1]*2-1;if(O===0)O$.set(1,h,v);else if(O===1)O$.set(-v,1,-h);else if(O===2)O$.set(-v,h,1);else if(O===3)O$.set(-1,h,-v);else if(O===4)O$.set(-v,-1,h);else O$.set(v,h,-1);O$.toArray(M,(O*U+w)*D)}}let L=new AJ;if(L.setAttribute("position",new pJ(q,D)),L.setAttribute("outputDirection",new pJ(M,D)),$.push(new VJ(L,null)),Z>Q9)Z--}return{lodMeshes:$,sizeLods:Q}}function FW(J,Q,$){let Z=new cJ(J,Q,$);return Z.texture.mapping=C9,Z.texture.name="PMREM.cubeUv",Z.scissorTest=!0,Z}function J9(J,Q,$,Z,G){J.viewport.set(Q,$,Z,G),J.scissor.set(Q,$,Z,G)}function bX(J,Q,$){return new rJ({name:"PMREMGGXConvolution",defines:{GGX_SAMPLES:fX,CUBEUV_TEXEL_WIDTH:1/Q,CUBEUV_TEXEL_HEIGHT:1/$,CUBEUV_MAX_MIP:`${J}.0`},uniforms:{envMap:{value:null},roughness:{value:0},mipInt:{value:0}},vertexShader:KZ(),fragmentShader:`

			precision highp float;
			precision highp int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform float roughness;
			uniform float mipInt;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			#define PI 3.14159265359

			// Van der Corput radical inverse
			float radicalInverse_VdC(uint bits) {
				bits = (bits << 16u) | (bits >> 16u);
				bits = ((bits & 0x55555555u) << 1u) | ((bits & 0xAAAAAAAAu) >> 1u);
				bits = ((bits & 0x33333333u) << 2u) | ((bits & 0xCCCCCCCCu) >> 2u);
				bits = ((bits & 0x0F0F0F0Fu) << 4u) | ((bits & 0xF0F0F0F0u) >> 4u);
				bits = ((bits & 0x00FF00FFu) << 8u) | ((bits & 0xFF00FF00u) >> 8u);
				return float(bits) * 2.3283064365386963e-10; // / 0x100000000
			}

			// Hammersley sequence
			vec2 hammersley(uint i, uint N) {
				return vec2(float(i) / float(N), radicalInverse_VdC(i));
			}

			// GGX VNDF importance sampling (Eric Heitz 2018)
			// "Sampling the GGX Distribution of Visible Normals"
			// https://jcgt.org/published/0007/04/01/
			vec3 importanceSampleGGX_VNDF(vec2 Xi, vec3 V, float roughness) {
				float alpha = roughness * roughness;

				// Section 4.1: Orthonormal basis
				vec3 T1 = vec3(1.0, 0.0, 0.0);
				vec3 T2 = cross(V, T1);

				// Section 4.2: Parameterization of projected area
				float r = sqrt(Xi.x);
				float phi = 2.0 * PI * Xi.y;
				float t1 = r * cos(phi);
				float t2 = r * sin(phi);
				float s = 0.5 * (1.0 + V.z);
				t2 = (1.0 - s) * sqrt(1.0 - t1 * t1) + s * t2;

				// Section 4.3: Reprojection onto hemisphere
				vec3 Nh = t1 * T1 + t2 * T2 + sqrt(max(0.0, 1.0 - t1 * t1 - t2 * t2)) * V;

				// Section 3.4: Transform back to ellipsoid configuration
				return normalize(vec3(alpha * Nh.x, alpha * Nh.y, max(0.0, Nh.z)));
			}

			void main() {
				vec3 N = normalize(vOutputDirection);
				vec3 V = N; // Assume view direction equals normal for pre-filtering

				vec3 prefilteredColor = vec3(0.0);
				float totalWeight = 0.0;

				// For very low roughness, just sample the environment directly
				if (roughness < 0.001) {
					gl_FragColor = vec4(bilinearCubeUV(envMap, N, mipInt), 1.0);
					return;
				}

				// Tangent space basis for VNDF sampling
				vec3 up = abs(N.z) < 0.999 ? vec3(0.0, 0.0, 1.0) : vec3(1.0, 0.0, 0.0);
				vec3 tangent = normalize(cross(up, N));
				vec3 bitangent = cross(N, tangent);

				for(uint i = 0u; i < uint(GGX_SAMPLES); i++) {
					vec2 Xi = hammersley(i, uint(GGX_SAMPLES));

					// For PMREM, V = N, so in tangent space V is always (0, 0, 1)
					vec3 H_tangent = importanceSampleGGX_VNDF(Xi, vec3(0.0, 0.0, 1.0), roughness);

					// Transform H back to world space
					vec3 H = normalize(tangent * H_tangent.x + bitangent * H_tangent.y + N * H_tangent.z);
					vec3 L = normalize(2.0 * dot(V, H) * H - V);

					float NdotL = max(dot(N, L), 0.0);

					if(NdotL > 0.0) {
						// Sample environment at fixed mip level
						// VNDF importance sampling handles the distribution filtering
						vec3 sampleColor = bilinearCubeUV(envMap, L, mipInt);

						// Weight by NdotL for the split-sum approximation
						// VNDF PDF naturally accounts for the visible microfacet distribution
						prefilteredColor += sampleColor * NdotL;
						totalWeight += NdotL;
					}
				}

				if (totalWeight > 0.0) {
					prefilteredColor = prefilteredColor / totalWeight;
				}

				gl_FragColor = vec4(prefilteredColor, 1.0);
			}
		`,blending:LQ,depthTest:!1,depthWrite:!1})}function xX(J,Q,$){return new rJ({name:"SphericalGaussianBlur",defines:{SAMPLES:vX,CUBEUV_TEXEL_WIDTH:1/Q,CUBEUV_TEXEL_HEIGHT:1/$,CUBEUV_MAX_MIP:`${J}.0`},uniforms:{envMap:{value:null},sigma:{value:0},mipInt:{value:0}},vertexShader:KZ(),fragmentShader:`

			precision highp float;
			precision highp int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform float sigma;
			uniform float mipInt;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			#define PI 3.14159265359
			#define GOLDEN_ANGLE 2.39996322973

			void main() {

				if ( sigma == 0.0 ) {

					gl_FragColor = vec4( bilinearCubeUV( envMap, vOutputDirection, mipInt ), 1.0 );
					return;

				}

				vec3 outputDirection = normalize( vOutputDirection );

				vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
				vec3 tangent = normalize( cross( up, outputDirection ) );
				vec3 bitangent = cross( outputDirection, tangent );

				// Truncate the kernel at three standard deviations or at the antipode.
				float thetaMax = min( 3.0 * sigma, PI );
				float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

				vec3 accumColor = vec3( 0.0 );
				float accumWeight = 0.0;

				for ( int i = 0; i < SAMPLES; i ++ ) {

					// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
					float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
					float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
					float phi = float( i ) * GOLDEN_ANGLE;

					vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
					vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

					// Correct the planar sample density to solid angle.
					float weight = sin( theta ) / theta;

					accumColor += weight * bilinearCubeUV( envMap, sampleDirection, mipInt );
					accumWeight += weight;

				}

				gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

			}
		`,blending:LQ,depthTest:!1,depthWrite:!1})}function UW(){return new rJ({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:KZ(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:LQ,depthTest:!1,depthWrite:!1})}function XW(){return new rJ({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:KZ(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:LQ,depthTest:!1,depthWrite:!1})}function KZ(){return`

		precision mediump float;
		precision mediump int;

		attribute vec3 outputDirection;

		varying vec3 vOutputDirection;

		void main() {

			vOutputDirection = outputDirection;
			gl_Position = vec4( position, 1.0 );

		}
	`}class v7 extends cJ{constructor(J=1,Q={}){super(J,J,Q);this.isWebGLCubeRenderTarget=!0;let $={width:J,height:J,depth:1},Z=[$,$,$,$,$,$];this.texture=new m8(Z),this._setTextureOptions(Q),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(J,Q){this.texture.type=Q.type,this.texture.colorSpace=Q.colorSpace,this.texture.generateMipmaps=Q.generateMipmaps,this.texture.minFilter=Q.minFilter,this.texture.magFilter=Q.magFilter;let $={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},Z=new HQ(5,5,5),G=new rJ({name:"CubemapFromEquirect",uniforms:E$($.uniforms),vertexShader:$.vertexShader,fragmentShader:$.fragmentShader,side:hJ,blending:LQ});G.uniforms.tEquirect.value=Q;let K=new VJ(Z,G),W=Q.minFilter;if(Q.minFilter===Z$)Q.minFilter=lJ;return new V7(1,10,this).update(J,K),Q.minFilter=W,K.geometry.dispose(),K.material.dispose(),this}clear(J,Q=!0,$=!0,Z=!0){let G=J.getRenderTarget();for(let K=0;K<6;K++)J.setRenderTarget(this,K),J.clear(Q,$,Z);J.setRenderTarget(G)}}function gX(J){let Q=new WeakMap,$=new WeakMap,Z=null;function G(U,D=!1){if(U===null||U===void 0)return null;if(D)return W(U);return K(U)}function K(U){if(U&&U.isTexture){let D=U.mapping;if(D===B8||D===k8)if(Q.has(U)){let q=Q.get(U).texture;return H(q,U.mapping)}else{let q=U.image;if(q&&q.height>0){let M=new v7(q.height);return M.fromEquirectangularTexture(J,U),Q.set(U,M),U.addEventListener("dispose",Y),H(M.texture,U.mapping)}else return null}}return U}function W(U){if(U&&U.isTexture){let D=U.mapping,q=D===B8||D===k8,M=D===n$||D===$$;if(q||M){let L=$.get(U),O=L!==void 0?L.texture.pmremVersion:0;if(U.isRenderTargetTexture&&U.pmremVersion!==O){if(Z===null)Z=new d9(J);return L=q?Z.fromEquirectangular(U,L):Z.fromCubemap(U,L),L.texture.pmremVersion=U.pmremVersion,$.set(U,L),L.texture}else if(L!==void 0)return L.texture;else{let z=U.image;if(q&&z&&z.height>0||M&&z&&F(z)){if(Z===null)Z=new d9(J);return L=q?Z.fromEquirectangular(U):Z.fromCubemap(U),L.texture.pmremVersion=U.pmremVersion,$.set(U,L),U.addEventListener("dispose",X),L.texture}else return null}}}return U}function H(U,D){if(D===B8)U.mapping=n$;else if(D===k8)U.mapping=$$;return U}function F(U){let D=0,q=6;for(let M=0;M<q;M++)if(U[M]!==void 0)D++;return D===q}function Y(U){let D=U.target;D.removeEventListener("dispose",Y);let q=Q.get(D);if(q!==void 0)Q.delete(D),q.dispose()}function X(U){let D=U.target;D.removeEventListener("dispose",X);let q=$.get(D);if(q!==void 0)$.delete(D),q.dispose()}function E(){if(Q=new WeakMap,$=new WeakMap,Z!==null)Z.dispose(),Z=null}return{get:G,dispose:E}}function pX(J){let Q={};function $(Z){if(Q[Z]!==void 0)return Q[Z];let G=J.getExtension(Z);return Q[Z]=G,G}return{has:function(Z){return $(Z)!==null},init:function(){$("EXT_color_buffer_float"),$("WEBGL_clip_cull_distance"),$("OES_texture_float_linear"),$("EXT_color_buffer_half_float"),$("WEBGL_multisampled_render_to_texture"),$("WEBGL_render_shared_exponent")},get:function(Z){let G=$(Z);if(G===null)eQ("WebGLRenderer: "+Z+" extension not supported.");return G}}}function lX(J,Q,$,Z){let G={},K=new WeakMap;function W(E){let U=E.target;if(U.index!==null)Q.remove(U.index);for(let q in U.attributes)Q.remove(U.attributes[q]);U.removeEventListener("dispose",W),delete G[U.id];let D=K.get(U);if(D)Q.remove(D),K.delete(U);if(Z.releaseStatesOfGeometry(U),U.isInstancedBufferGeometry===!0)delete U._maxInstanceCount;$.memory.geometries--}function H(E,U){if(G[U.id]===!0)return U;return U.addEventListener("dispose",W),G[U.id]=!0,$.memory.geometries++,U}function F(E){let U=E.attributes;for(let D in U)Q.update(U[D],J.ARRAY_BUFFER)}function Y(E){let U=[],D=E.index,q=E.attributes.position,M=0;if(q===void 0)return;if(D!==null){let z=D.array;M=D.version;for(let T=0,P=z.length;T<P;T+=3){let w=z[T+0],v=z[T+1],h=z[T+2];U.push(w,v,v,h,h,w)}}else{let z=q.array;M=q.version;for(let T=0,P=z.length/3-1;T<P;T+=3){let w=T+0,v=T+1,h=T+2;U.push(w,v,v,h,h,w)}}let L=new(q.count>=65535?x8:b8)(U,1);L.version=M;let O=K.get(E);if(O)Q.remove(O);K.set(E,L)}function X(E){let U=K.get(E);if(U){let D=E.index;if(D!==null){if(U.version<D.version)Y(E)}}else Y(E);return K.get(E)}return{get:H,update:F,getWireframeAttribute:X}}function mX(J,Q,$){let Z;function G(E){Z=E}let K,W;function H(E){K=E.type,W=E.bytesPerElement}function F(E,U){J.drawElements(Z,U,K,E*W),$.update(U,Z,1)}function Y(E,U,D){if(D===0)return;J.drawElementsInstanced(Z,U,K,E*W,D),$.update(U,Z,D)}function X(E,U,D){if(D===0)return;Q.get("WEBGL_multi_draw").multiDrawElementsWEBGL(Z,U,0,K,E,0,D);let M=0;for(let L=0;L<D;L++)M+=U[L];$.update(M,Z,1)}this.setMode=G,this.setIndex=H,this.render=F,this.renderInstances=Y,this.renderMultiDraw=X}function uX(J){let Q={geometries:0,textures:0},$={frame:0,calls:0,triangles:0,points:0,lines:0};function Z(K,W,H){switch($.calls++,W){case J.TRIANGLES:$.triangles+=H*(K/3);break;case J.LINES:$.lines+=H*(K/2);break;case J.LINE_STRIP:$.lines+=H*(K-1);break;case J.LINE_LOOP:$.lines+=H*K;break;case J.POINTS:$.points+=H*K;break;default:n0("WebGLInfo: Unknown draw mode:",W);break}}function G(){$.calls=0,$.triangles=0,$.points=0,$.lines=0}return{memory:Q,render:$,programs:null,autoReset:!0,reset:G,update:Z}}function dX(J,Q,$){let Z=new WeakMap,G=new RJ;function K(W,H,F){let Y=W.morphTargetInfluences,X=H.morphAttributes.position||H.morphAttributes.normal||H.morphAttributes.color,E=X!==void 0?X.length:0,U=Z.get(H);if(U===void 0||U.count!==E){let R=function(){h.dispose(),Z.delete(H),H.removeEventListener("dispose",R)};if(U!==void 0)U.texture.dispose();let D=H.morphAttributes.position!==void 0,q=H.morphAttributes.normal!==void 0,M=H.morphAttributes.color!==void 0,L=H.morphAttributes.position||[],O=H.morphAttributes.normal||[],z=H.morphAttributes.color||[],T=0;if(D===!0)T=1;if(q===!0)T=2;if(M===!0)T=3;let P=H.attributes.position.count*T,w=1;if(P>Q.maxTextureSize)w=Math.ceil(P/Q.maxTextureSize),P=Q.maxTextureSize;let v=new Float32Array(P*w*4*E),h=new y8(v,P,w,E);h.type=wQ,h.needsUpdate=!0;let N=T*4;for(let g=0;g<E;g++){let f=L[g],b=O[g],x=z[g],j=P*w*4*g;for(let m=0;m<f.count;m++){let a=m*N;if(D===!0)G.fromBufferAttribute(f,m),v[j+a+0]=G.x,v[j+a+1]=G.y,v[j+a+2]=G.z,v[j+a+3]=0;if(q===!0)G.fromBufferAttribute(b,m),v[j+a+4]=G.x,v[j+a+5]=G.y,v[j+a+6]=G.z,v[j+a+7]=0;if(M===!0)G.fromBufferAttribute(x,m),v[j+a+8]=G.x,v[j+a+9]=G.y,v[j+a+10]=G.z,v[j+a+11]=x.itemSize===4?G.w:1}}U={count:E,texture:h,size:new P0(P,w)},Z.set(H,U),H.addEventListener("dispose",R)}if(W.isInstancedMesh===!0&&W.morphTexture!==null)F.getUniforms().setValue(J,"morphTexture",W.morphTexture,$);else{let D=0;for(let M=0;M<Y.length;M++)D+=Y[M];let q=H.morphTargetsRelative?1:1-D;F.getUniforms().setValue(J,"morphTargetBaseInfluence",q),F.getUniforms().setValue(J,"morphTargetInfluences",Y)}F.getUniforms().setValue(J,"morphTargetsTexture",U.texture,$),F.getUniforms().setValue(J,"morphTargetsTextureSize",U.size)}return{update:K}}function cX(J,Q,$,Z,G){let K=new WeakMap;function W(Y){let X=G.render.frame,E=Y.geometry,U=Q.get(Y,E);if(K.get(U)!==X)Q.update(U),K.set(U,X);if(Y.isInstancedMesh){if(Y.hasEventListener("dispose",F)===!1)Y.addEventListener("dispose",F);if(K.get(Y)!==X){if($.update(Y.instanceMatrix,J.ARRAY_BUFFER),Y.instanceColor!==null)$.update(Y.instanceColor,J.ARRAY_BUFFER);K.set(Y,X)}}if(Y.isSkinnedMesh){let D=Y.skeleton;if(K.get(D)!==X)D.update(),K.set(D,X)}return U}function H(){K=new WeakMap}function F(Y){let X=Y.target;if(X.removeEventListener("dispose",F),Z.releaseStatesOfObject(X),$.remove(X.instanceMatrix),X.instanceColor!==null)$.remove(X.instanceColor)}return{update:W,dispose:H}}var nX={[Q6]:"LINEAR_TONE_MAPPING",[$6]:"REINHARD_TONE_MAPPING",[Z6]:"CINEON_TONE_MAPPING",[_9]:"ACES_FILMIC_TONE_MAPPING",[K6]:"AGX_TONE_MAPPING",[W6]:"NEUTRAL_TONE_MAPPING",[G6]:"CUSTOM_TONE_MAPPING"};function sX(J,Q,$,Z,G,K){let W=new cJ(Q,$,{type:J,depthBuffer:G,stencilBuffer:K,samples:Z?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),H=null,F=null,Y=new AJ;Y.setAttribute("position",new WJ([-1,3,0,-1,-1,0,3,-1,0],3)),Y.setAttribute("uv",new WJ([0,2,0,0,2,0],2));let X=new W7({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),E=new VJ(Y,X),U=new g9(-1,1,1,-1,0,1),D=null,q=null,M=!1,L,O=null,z=[],T=!1;this.setSize=function(P,w){if(W.setSize(P,w),H!==null)H.setSize(P,w);if(F!==null)F.setSize(P,w);for(let v=0;v<z.length;v++){let h=z[v];if(h.setSize)h.setSize(P,w)}},this.setEffects=function(P){z=P,T=z.length>0&&z[0].isRenderPass===!0;let{width:w,height:v}=W;if(z.length>0&&H===null)H=new cJ(w,v,{type:OQ,depthBuffer:!1,stencilBuffer:!1}),F=new cJ(w,v,{type:OQ,depthBuffer:!1,stencilBuffer:!1});for(let h=0;h<z.length;h++){let N=z[h];if(N.setSize)N.setSize(w,v)}},this.begin=function(P,w){if(M)return!1;if(P.toneMapping===ZQ&&z.length===0)return!1;if(O=w,w!==null){let{width:v,height:h}=w;if(W.width!==v||W.height!==h)this.setSize(v,h)}if(T===!1)P.setRenderTarget(W);return L=P.toneMapping,P.toneMapping=ZQ,!0},this.hasRenderPass=function(){return T},this.end=function(P,w){P.toneMapping=L,M=!0;let v=W,h=H;for(let N=0;N<z.length;N++){let R=z[N];if(R.enabled===!1)continue;if(R.render(P,h,v,w),R.needsSwap!==!1)v=h,h=h===H?F:H}if(D!==P.outputColorSpace||q!==P.toneMapping){if(D=P.outputColorSpace,q=P.toneMapping,X.defines={},$J.getTransfer(D)===DJ)X.defines.SRGB_TRANSFER="";let N=nX[q];if(N)X.defines[N]="";X.needsUpdate=!0}X.uniforms.tDiffuse.value=v.texture,P.setRenderTarget(O),P.render(E,U),O=null,M=!1},this.isCompositing=function(){return M},this.dispose=function(){if(W.dispose(),H!==null)H.dispose();if(F!==null)F.dispose();Y.dispose(),X.dispose()}}var SW=new yJ,S7=new Y$(1,1),jW=new y8,vW=new r6,fW=new m8,EW=[],NW=[],DW=new Float32Array(16),LW=new Float32Array(9),OW=new Float32Array(4);function $9(J,Q,$){let Z=J[0];if(Z<=0||Z>0)return J;let G=Q*$,K=EW[G];if(K===void 0)K=new Float32Array(G),EW[G]=K;if(Q!==0){Z.toArray(K,0);for(let W=1,H=0;W!==Q;++W)H+=$,J[W].toArray(K,H)}return K}function zJ(J,Q){if(J.length!==Q.length)return!1;for(let $=0,Z=J.length;$<Z;$++)if(J[$]!==Q[$])return!1;return!0}function TJ(J,Q){for(let $=0,Z=Q.length;$<Z;$++)J[$]=Q[$]}function WZ(J,Q){let $=NW[Q];if($===void 0)$=new Int32Array(Q),NW[Q]=$;for(let Z=0;Z!==Q;++Z)$[Z]=J.allocateTextureUnit();return $}function iX(J,Q){let $=this.cache;if($[0]===Q)return;J.uniform1f(this.addr,Q),$[0]=Q}function oX(J,Q){let $=this.cache;if(Q.x!==void 0){if($[0]!==Q.x||$[1]!==Q.y)J.uniform2f(this.addr,Q.x,Q.y),$[0]=Q.x,$[1]=Q.y}else{if(zJ($,Q))return;J.uniform2fv(this.addr,Q),TJ($,Q)}}function aX(J,Q){let $=this.cache;if(Q.x!==void 0){if($[0]!==Q.x||$[1]!==Q.y||$[2]!==Q.z)J.uniform3f(this.addr,Q.x,Q.y,Q.z),$[0]=Q.x,$[1]=Q.y,$[2]=Q.z}else if(Q.r!==void 0){if($[0]!==Q.r||$[1]!==Q.g||$[2]!==Q.b)J.uniform3f(this.addr,Q.r,Q.g,Q.b),$[0]=Q.r,$[1]=Q.g,$[2]=Q.b}else{if(zJ($,Q))return;J.uniform3fv(this.addr,Q),TJ($,Q)}}function rX(J,Q){let $=this.cache;if(Q.x!==void 0){if($[0]!==Q.x||$[1]!==Q.y||$[2]!==Q.z||$[3]!==Q.w)J.uniform4f(this.addr,Q.x,Q.y,Q.z,Q.w),$[0]=Q.x,$[1]=Q.y,$[2]=Q.z,$[3]=Q.w}else{if(zJ($,Q))return;J.uniform4fv(this.addr,Q),TJ($,Q)}}function tX(J,Q){let $=this.cache,Z=Q.elements;if(Z===void 0){if(zJ($,Q))return;J.uniformMatrix2fv(this.addr,!1,Q),TJ($,Q)}else{if(zJ($,Z))return;OW.set(Z),J.uniformMatrix2fv(this.addr,!1,OW),TJ($,Z)}}function eX(J,Q){let $=this.cache,Z=Q.elements;if(Z===void 0){if(zJ($,Q))return;J.uniformMatrix3fv(this.addr,!1,Q),TJ($,Q)}else{if(zJ($,Z))return;LW.set(Z),J.uniformMatrix3fv(this.addr,!1,LW),TJ($,Z)}}function J1(J,Q){let $=this.cache,Z=Q.elements;if(Z===void 0){if(zJ($,Q))return;J.uniformMatrix4fv(this.addr,!1,Q),TJ($,Q)}else{if(zJ($,Z))return;DW.set(Z),J.uniformMatrix4fv(this.addr,!1,DW),TJ($,Z)}}function Q1(J,Q){let $=this.cache;if($[0]===Q)return;J.uniform1i(this.addr,Q),$[0]=Q}function $1(J,Q){let $=this.cache;if(Q.x!==void 0){if($[0]!==Q.x||$[1]!==Q.y)J.uniform2i(this.addr,Q.x,Q.y),$[0]=Q.x,$[1]=Q.y}else{if(zJ($,Q))return;J.uniform2iv(this.addr,Q),TJ($,Q)}}function Z1(J,Q){let $=this.cache;if(Q.x!==void 0){if($[0]!==Q.x||$[1]!==Q.y||$[2]!==Q.z)J.uniform3i(this.addr,Q.x,Q.y,Q.z),$[0]=Q.x,$[1]=Q.y,$[2]=Q.z}else{if(zJ($,Q))return;J.uniform3iv(this.addr,Q),TJ($,Q)}}function G1(J,Q){let $=this.cache;if(Q.x!==void 0){if($[0]!==Q.x||$[1]!==Q.y||$[2]!==Q.z||$[3]!==Q.w)J.uniform4i(this.addr,Q.x,Q.y,Q.z,Q.w),$[0]=Q.x,$[1]=Q.y,$[2]=Q.z,$[3]=Q.w}else{if(zJ($,Q))return;J.uniform4iv(this.addr,Q),TJ($,Q)}}function K1(J,Q){let $=this.cache;if($[0]===Q)return;J.uniform1ui(this.addr,Q),$[0]=Q}function W1(J,Q){let $=this.cache;if(Q.x!==void 0){if($[0]!==Q.x||$[1]!==Q.y)J.uniform2ui(this.addr,Q.x,Q.y),$[0]=Q.x,$[1]=Q.y}else{if(zJ($,Q))return;J.uniform2uiv(this.addr,Q),TJ($,Q)}}function H1(J,Q){let $=this.cache;if(Q.x!==void 0){if($[0]!==Q.x||$[1]!==Q.y||$[2]!==Q.z)J.uniform3ui(this.addr,Q.x,Q.y,Q.z),$[0]=Q.x,$[1]=Q.y,$[2]=Q.z}else{if(zJ($,Q))return;J.uniform3uiv(this.addr,Q),TJ($,Q)}}function Y1(J,Q){let $=this.cache;if(Q.x!==void 0){if($[0]!==Q.x||$[1]!==Q.y||$[2]!==Q.z||$[3]!==Q.w)J.uniform4ui(this.addr,Q.x,Q.y,Q.z,Q.w),$[0]=Q.x,$[1]=Q.y,$[2]=Q.z,$[3]=Q.w}else{if(zJ($,Q))return;J.uniform4uiv(this.addr,Q),TJ($,Q)}}function F1(J,Q,$){let Z=this.cache,G=$.allocateTextureUnit();if(Z[0]!==G)J.uniform1i(this.addr,G),Z[0]=G;let K;if(this.type===J.SAMPLER_2D_SHADOW)S7.compareFunction=$.isReversedDepthBuffer()?f8:v8,K=S7;else K=SW;$.setTexture2D(Q||K,G)}function U1(J,Q,$){let Z=this.cache,G=$.allocateTextureUnit();if(Z[0]!==G)J.uniform1i(this.addr,G),Z[0]=G;$.setTexture3D(Q||vW,G)}function X1(J,Q,$){let Z=this.cache,G=$.allocateTextureUnit();if(Z[0]!==G)J.uniform1i(this.addr,G),Z[0]=G;$.setTextureCube(Q||fW,G)}function E1(J,Q,$){let Z=this.cache,G=$.allocateTextureUnit();if(Z[0]!==G)J.uniform1i(this.addr,G),Z[0]=G;$.setTexture2DArray(Q||jW,G)}function N1(J){switch(J){case 5126:return iX;case 35664:return oX;case 35665:return aX;case 35666:return rX;case 35674:return tX;case 35675:return eX;case 35676:return J1;case 5124:case 35670:return Q1;case 35667:case 35671:return $1;case 35668:case 35672:return Z1;case 35669:case 35673:return G1;case 5125:return K1;case 36294:return W1;case 36295:return H1;case 36296:return Y1;case 35678:case 36198:case 36298:case 36306:case 35682:return F1;case 35679:case 36299:case 36307:return U1;case 35680:case 36300:case 36308:case 36293:return X1;case 36289:case 36303:case 36311:case 36292:return E1}}function D1(J,Q){J.uniform1fv(this.addr,Q)}function L1(J,Q){let $=$9(Q,this.size,2);J.uniform2fv(this.addr,$)}function O1(J,Q){let $=$9(Q,this.size,3);J.uniform3fv(this.addr,$)}function q1(J,Q){let $=$9(Q,this.size,4);J.uniform4fv(this.addr,$)}function R1(J,Q){let $=$9(Q,this.size,4);J.uniformMatrix2fv(this.addr,!1,$)}function V1(J,Q){let $=$9(Q,this.size,9);J.uniformMatrix3fv(this.addr,!1,$)}function M1(J,Q){let $=$9(Q,this.size,16);J.uniformMatrix4fv(this.addr,!1,$)}function P1(J,Q){J.uniform1iv(this.addr,Q)}function B1(J,Q){J.uniform2iv(this.addr,Q)}function k1(J,Q){J.uniform3iv(this.addr,Q)}function I1(J,Q){J.uniform4iv(this.addr,Q)}function _1(J,Q){J.uniform1uiv(this.addr,Q)}function C1(J,Q){J.uniform2uiv(this.addr,Q)}function A1(J,Q){J.uniform3uiv(this.addr,Q)}function z1(J,Q){J.uniform4uiv(this.addr,Q)}function T1(J,Q,$){let Z=this.cache,G=Q.length,K=WZ($,G);if(!zJ(Z,K))J.uniform1iv(this.addr,K),TJ(Z,K);let W;if(this.type===J.SAMPLER_2D_SHADOW)W=S7;else W=SW;for(let H=0;H!==G;++H)$.setTexture2D(Q[H]||W,K[H])}function w1(J,Q,$){let Z=this.cache,G=Q.length,K=WZ($,G);if(!zJ(Z,K))J.uniform1iv(this.addr,K),TJ(Z,K);for(let W=0;W!==G;++W)$.setTexture3D(Q[W]||vW,K[W])}function S1(J,Q,$){let Z=this.cache,G=Q.length,K=WZ($,G);if(!zJ(Z,K))J.uniform1iv(this.addr,K),TJ(Z,K);for(let W=0;W!==G;++W)$.setTextureCube(Q[W]||fW,K[W])}function j1(J,Q,$){let Z=this.cache,G=Q.length,K=WZ($,G);if(!zJ(Z,K))J.uniform1iv(this.addr,K),TJ(Z,K);for(let W=0;W!==G;++W)$.setTexture2DArray(Q[W]||jW,K[W])}function v1(J){switch(J){case 5126:return D1;case 35664:return L1;case 35665:return O1;case 35666:return q1;case 35674:return R1;case 35675:return V1;case 35676:return M1;case 5124:case 35670:return P1;case 35667:case 35671:return B1;case 35668:case 35672:return k1;case 35669:case 35673:return I1;case 5125:return _1;case 36294:return C1;case 36295:return A1;case 36296:return z1;case 35678:case 36198:case 36298:case 36306:case 35682:return T1;case 35679:case 36299:case 36307:return w1;case 35680:case 36300:case 36308:case 36293:return S1;case 36289:case 36303:case 36311:case 36292:return j1}}class yW{constructor(J,Q,$){this.id=J,this.addr=$,this.cache=[],this.type=Q.type,this.setValue=N1(Q.type)}}class hW{constructor(J,Q,$){this.id=J,this.addr=$,this.cache=[],this.type=Q.type,this.size=Q.size,this.setValue=v1(Q.type)}}class bW{constructor(J){this.id=J,this.seq=[],this.map={}}setValue(J,Q,$){let Z=this.seq;for(let G=0,K=Z.length;G!==K;++G){let W=Z[G];W.setValue(J,Q[W.id],$)}}}var T7=/(\w+)(\])?(\[|\.)?/g;function qW(J,Q){J.seq.push(Q),J.map[Q.id]=Q}function f1(J,Q,$){let Z=J.name,G=Z.length;T7.lastIndex=0;while(!0){let K=T7.exec(Z),W=T7.lastIndex,H=K[1],F=K[2]==="]",Y=K[3];if(F)H=H|0;if(Y===void 0||Y==="["&&W+2===G){qW($,Y===void 0?new yW(H,J,Q):new hW(H,J,Q));break}else{let E=$.map[H];if(E===void 0)E=new bW(H),qW($,E);$=E}}}class u9{constructor(J,Q){this.seq=[],this.map={};let $=J.getProgramParameter(Q,J.ACTIVE_UNIFORMS);for(let K=0;K<$;++K){let W=J.getActiveUniform(Q,K),H=J.getUniformLocation(Q,W.name);f1(W,H,this)}let Z=[],G=[];for(let K of this.seq)if(K.type===J.SAMPLER_2D_SHADOW||K.type===J.SAMPLER_CUBE_SHADOW||K.type===J.SAMPLER_2D_ARRAY_SHADOW)Z.push(K);else G.push(K);if(Z.length>0)this.seq=Z.concat(G)}setValue(J,Q,$,Z){let G=this.map[Q];if(G!==void 0)G.setValue(J,$,Z)}setOptional(J,Q,$){let Z=Q[$];if(Z!==void 0)this.setValue(J,$,Z)}static upload(J,Q,$,Z){for(let G=0,K=Q.length;G!==K;++G){let W=Q[G],H=$[W.id];if(H.needsUpdate!==!1)W.setValue(J,H.value,Z)}}static seqWithValue(J,Q){let $=[];for(let Z=0,G=J.length;Z!==G;++Z){let K=J[Z];if(K.id in Q)$.push(K)}return $}}function RW(J,Q,$){let Z=J.createShader(Q);return J.shaderSource(Z,$),J.compileShader(Z),Z}var y1=37297,h1=0;function b1(J,Q){let $=J.split(`
`),Z=[],G=Math.max(Q-6,0),K=Math.min(Q+6,$.length);for(let W=G;W<K;W++){let H=W+1;Z.push(`${H===Q?">":" "} ${H}: ${$[W]}`)}return Z.join(`
`)}var VW=new s0;function x1(J){$J._getMatrix(VW,$J.workingColorSpace,J);let Q=`mat3( ${VW.elements.map(($)=>$.toFixed(4))} )`;switch($J.getTransfer(J)){case c6:return[Q,"LinearTransferOETF"];case DJ:return[Q,"sRGBTransferOETF"];default:return c0("WebGLProgram: Unsupported color space: ",J),[Q,"LinearTransferOETF"]}}function MW(J,Q,$){let Z=J.getShaderParameter(Q,J.COMPILE_STATUS),K=(J.getShaderInfoLog(Q)||"").trim();if(Z&&K==="")return"";let W=/ERROR: 0:(\d+)/.exec(K);if(W){let H=parseInt(W[1]);return $.toUpperCase()+`

`+K+`

`+b1(J.getShaderSource(Q),H)}else return K}function g1(J,Q){let $=x1(Q);return[`vec4 ${J}( vec4 value ) {`,`	return ${$[1]}( vec4( value.rgb * ${$[0]}, value.a ) );`,"}"].join(`
`)}var p1={[Q6]:"Linear",[$6]:"Reinhard",[Z6]:"Cineon",[_9]:"ACESFilmic",[K6]:"AgX",[W6]:"Neutral",[G6]:"Custom"};function l1(J,Q){let $=p1[Q];if($===void 0)return c0("WebGLProgram: Unsupported toneMapping:",Q),"vec3 "+J+"( vec3 color ) { return LinearToneMapping( color ); }";return"vec3 "+J+"( vec3 color ) { return "+$+"ToneMapping( color ); }"}var GZ=new n;function m1(){$J.getLuminanceCoefficients(GZ);let J=GZ.x.toFixed(4),Q=GZ.y.toFixed(4),$=GZ.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${J}, ${Q}, ${$} );`,"\treturn dot( weights, rgb );","}"].join(`
`)}function u1(J){return[J.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",J.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(m9).join(`
`)}function d1(J){let Q=[];for(let $ in J){let Z=J[$];if(Z===!1)continue;Q.push("#define "+$+" "+Z)}return Q.join(`
`)}function c1(J,Q){let $={},Z=J.getProgramParameter(Q,J.ACTIVE_ATTRIBUTES);for(let G=0;G<Z;G++){let K=J.getActiveAttrib(Q,G),W=K.name,H=1;if(K.type===J.FLOAT_MAT2)H=2;if(K.type===J.FLOAT_MAT3)H=3;if(K.type===J.FLOAT_MAT4)H=4;$[W]={type:K.type,location:J.getAttribLocation(Q,W),locationSize:H}}return $}function m9(J){return J!==""}function PW(J,Q){let $=Q.numSpotLightShadows+Q.numSpotLightMaps-Q.numSpotLightShadowsWithMaps;return J.replace(/NUM_SUN_LIGHTS/g,Q.numSunLights).replace(/NUM_DIR_LIGHTS/g,Q.numDirLights).replace(/NUM_SPOT_LIGHTS/g,Q.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,Q.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,$).replace(/NUM_RECT_AREA_LIGHTS/g,Q.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,Q.numPointLights).replace(/NUM_HEMI_LIGHTS/g,Q.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,Q.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,Q.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,Q.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,Q.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,Q.numPointLightShadows)}function BW(J,Q){return J.replace(/NUM_CLIPPING_PLANES/g,Q.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,Q.numClippingPlanes-Q.numClipIntersection)}var n1=/^[ \t]*#include +<([\w\d./]+)>/gm;function j7(J){return J.replace(n1,i1)}var s1=new Map;function i1(J,Q){let $=t0[Q];if($===void 0){let Z=s1.get(Q);if(Z!==void 0)$=t0[Z],c0('WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',Q,Z);else throw Error("THREE.WebGLProgram: Can not resolve #include <"+Q+">")}return j7($)}var o1=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function kW(J){return J.replace(o1,a1)}function a1(J,Q,$,Z){let G="";for(let K=parseInt(Q);K<parseInt($);K++)G+=Z.replace(/\[\s*i\s*\]/g,"[ "+K+" ]").replace(/UNROLLED_LOOP_INDEX/g,K);return G}function IW(J){let Q=`precision ${J.precision} float;
	precision ${J.precision} int;
	precision ${J.precision} sampler2D;
	precision ${J.precision} samplerCube;
	precision ${J.precision} sampler3D;
	precision ${J.precision} sampler2DArray;
	precision ${J.precision} sampler2DShadow;
	precision ${J.precision} samplerCubeShadow;
	precision ${J.precision} sampler2DArrayShadow;
	precision ${J.precision} isampler2D;
	precision ${J.precision} isampler3D;
	precision ${J.precision} isamplerCube;
	precision ${J.precision} isampler2DArray;
	precision ${J.precision} usampler2D;
	precision ${J.precision} usampler3D;
	precision ${J.precision} usamplerCube;
	precision ${J.precision} usampler2DArray;
	`;if(J.precision==="highp")Q+=`
#define HIGH_PRECISION`;else if(J.precision==="mediump")Q+=`
#define MEDIUM_PRECISION`;else if(J.precision==="lowp")Q+=`
#define LOW_PRECISION`;return Q}var r1={[k9]:"SHADOWMAP_TYPE_PCF",[u$]:"SHADOWMAP_TYPE_VSM"};function t1(J){return r1[J.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var e1={[n$]:"ENVMAP_TYPE_CUBE",[$$]:"ENVMAP_TYPE_CUBE",[C9]:"ENVMAP_TYPE_CUBE_UV"};function J5(J){if(J.envMap===!1)return"ENVMAP_TYPE_CUBE";return e1[J.envMapMode]||"ENVMAP_TYPE_CUBE"}var Q5={[$$]:"ENVMAP_MODE_REFRACTION"};function $5(J){if(J.envMap===!1)return"ENVMAP_MODE_REFLECTION";return Q5[J.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Z5={[CK]:"ENVMAP_BLENDING_MULTIPLY",[AK]:"ENVMAP_BLENDING_MIX",[zK]:"ENVMAP_BLENDING_ADD"};function G5(J){if(J.envMap===!1)return"ENVMAP_BLENDING_NONE";return Z5[J.combine]||"ENVMAP_BLENDING_NONE"}function K5(J){let Q=J.envMapCubeUVHeight;if(Q===null)return null;let $=Math.log2(Q)-2,Z=1/Q;return{texelWidth:1/(3*Math.max(Math.pow(2,$),112)),texelHeight:Z,maxMip:$}}function W5(J,Q,$,Z){let G=J.getContext(),K=$.defines,W=$.vertexShader,H=$.fragmentShader,F=t1($),Y=J5($),X=$5($),E=G5($),U=K5($),D=u1($),q=d1(K),M=G.createProgram(),L,O,z=$.glslVersion?"#version "+$.glslVersion+`
`:"";if($.isRawShaderMaterial){if(L=["#define SHADER_TYPE "+$.shaderType,"#define SHADER_NAME "+$.shaderName,q].filter(m9).join(`
`),L.length>0)L+=`
`;if(O=["#define SHADER_TYPE "+$.shaderType,"#define SHADER_NAME "+$.shaderName,q].filter(m9).join(`
`),O.length>0)O+=`
`}else L=[IW($),"#define SHADER_TYPE "+$.shaderType,"#define SHADER_NAME "+$.shaderName,q,$.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",$.batching?"#define USE_BATCHING":"",$.batchingColor?"#define USE_BATCHING_COLOR":"",$.instancing?"#define USE_INSTANCING":"",$.instancingColor?"#define USE_INSTANCING_COLOR":"",$.instancingMorph?"#define USE_INSTANCING_MORPH":"",$.useFog&&$.fog?"#define USE_FOG":"",$.useFog&&$.fogExp2?"#define FOG_EXP2":"",$.map?"#define USE_MAP":"",$.envMap?"#define USE_ENVMAP":"",$.envMap?"#define "+X:"",$.lightMap?"#define USE_LIGHTMAP":"",$.aoMap?"#define USE_AOMAP":"",$.bumpMap?"#define USE_BUMPMAP":"",$.normalMap?"#define USE_NORMALMAP":"",$.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",$.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",$.displacementMap?"#define USE_DISPLACEMENTMAP":"",$.emissiveMap?"#define USE_EMISSIVEMAP":"",$.anisotropy?"#define USE_ANISOTROPY":"",$.anisotropyMap?"#define USE_ANISOTROPYMAP":"",$.clearcoatMap?"#define USE_CLEARCOATMAP":"",$.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",$.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",$.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",$.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",$.specularMap?"#define USE_SPECULARMAP":"",$.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",$.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",$.roughnessMap?"#define USE_ROUGHNESSMAP":"",$.metalnessMap?"#define USE_METALNESSMAP":"",$.alphaMap?"#define USE_ALPHAMAP":"",$.alphaHash?"#define USE_ALPHAHASH":"",$.transmission?"#define USE_TRANSMISSION":"",$.transmissionMap?"#define USE_TRANSMISSIONMAP":"",$.thicknessMap?"#define USE_THICKNESSMAP":"",$.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",$.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",$.mapUv?"#define MAP_UV "+$.mapUv:"",$.alphaMapUv?"#define ALPHAMAP_UV "+$.alphaMapUv:"",$.lightMapUv?"#define LIGHTMAP_UV "+$.lightMapUv:"",$.aoMapUv?"#define AOMAP_UV "+$.aoMapUv:"",$.emissiveMapUv?"#define EMISSIVEMAP_UV "+$.emissiveMapUv:"",$.bumpMapUv?"#define BUMPMAP_UV "+$.bumpMapUv:"",$.normalMapUv?"#define NORMALMAP_UV "+$.normalMapUv:"",$.displacementMapUv?"#define DISPLACEMENTMAP_UV "+$.displacementMapUv:"",$.metalnessMapUv?"#define METALNESSMAP_UV "+$.metalnessMapUv:"",$.roughnessMapUv?"#define ROUGHNESSMAP_UV "+$.roughnessMapUv:"",$.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+$.anisotropyMapUv:"",$.clearcoatMapUv?"#define CLEARCOATMAP_UV "+$.clearcoatMapUv:"",$.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+$.clearcoatNormalMapUv:"",$.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+$.clearcoatRoughnessMapUv:"",$.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+$.iridescenceMapUv:"",$.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+$.iridescenceThicknessMapUv:"",$.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+$.sheenColorMapUv:"",$.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+$.sheenRoughnessMapUv:"",$.specularMapUv?"#define SPECULARMAP_UV "+$.specularMapUv:"",$.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+$.specularColorMapUv:"",$.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+$.specularIntensityMapUv:"",$.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+$.transmissionMapUv:"",$.thicknessMapUv?"#define THICKNESSMAP_UV "+$.thicknessMapUv:"",$.vertexTangents&&$.flatShading===!1?"#define USE_TANGENT":"",$.vertexNormals?"#define HAS_NORMAL":"",$.vertexColors?"#define USE_COLOR":"",$.vertexAlphas?"#define USE_COLOR_ALPHA":"",$.vertexUv1s?"#define USE_UV1":"",$.vertexUv2s?"#define USE_UV2":"",$.vertexUv3s?"#define USE_UV3":"",$.pointsUvs?"#define USE_POINTS_UV":"",$.flatShading?"#define FLAT_SHADED":"",$.skinning?"#define USE_SKINNING":"",$.morphTargets?"#define USE_MORPHTARGETS":"",$.morphNormals&&$.flatShading===!1?"#define USE_MORPHNORMALS":"",$.morphColors?"#define USE_MORPHCOLORS":"",$.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+$.morphTextureStride:"",$.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+$.morphTargetsCount:"",$.doubleSided?"#define DOUBLE_SIDED":"",$.flipSided?"#define FLIP_SIDED":"",$.shadowMapEnabled?"#define USE_SHADOWMAP":"",$.shadowMapEnabled?"#define "+F:"",$.sizeAttenuation?"#define USE_SIZEATTENUATION":"",$.numLightProbes>0?"#define USE_LIGHT_PROBES":"",$.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",$.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","\tattribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","\tattribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","\tuniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","\tattribute vec2 uv1;","#endif","#ifdef USE_UV2","\tattribute vec2 uv2;","#endif","#ifdef USE_UV3","\tattribute vec2 uv3;","#endif","#ifdef USE_TANGENT","\tattribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","\tattribute vec4 color;","#elif defined( USE_COLOR )","\tattribute vec3 color;","#endif","#ifdef USE_SKINNING","\tattribute vec4 skinIndex;","\tattribute vec4 skinWeight;","#endif",`
`].filter(m9).join(`
`),O=[IW($),"#define SHADER_TYPE "+$.shaderType,"#define SHADER_NAME "+$.shaderName,q,$.useFog&&$.fog?"#define USE_FOG":"",$.useFog&&$.fogExp2?"#define FOG_EXP2":"",$.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",$.map?"#define USE_MAP":"",$.matcap?"#define USE_MATCAP":"",$.envMap?"#define USE_ENVMAP":"",$.envMap?"#define "+Y:"",$.envMap?"#define "+X:"",$.envMap?"#define "+E:"",U?"#define CUBEUV_TEXEL_WIDTH "+U.texelWidth:"",U?"#define CUBEUV_TEXEL_HEIGHT "+U.texelHeight:"",U?"#define CUBEUV_MAX_MIP "+U.maxMip+".0":"",$.lightMap?"#define USE_LIGHTMAP":"",$.aoMap?"#define USE_AOMAP":"",$.bumpMap?"#define USE_BUMPMAP":"",$.normalMap?"#define USE_NORMALMAP":"",$.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",$.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",$.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",$.emissiveMap?"#define USE_EMISSIVEMAP":"",$.anisotropy?"#define USE_ANISOTROPY":"",$.anisotropyMap?"#define USE_ANISOTROPYMAP":"",$.clearcoat?"#define USE_CLEARCOAT":"",$.clearcoatMap?"#define USE_CLEARCOATMAP":"",$.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",$.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",$.dispersion?"#define USE_DISPERSION":"",$.retroreflection?"#define USE_RETROREFLECTION":"",$.iridescence?"#define USE_IRIDESCENCE":"",$.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",$.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",$.specularMap?"#define USE_SPECULARMAP":"",$.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",$.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",$.roughnessMap?"#define USE_ROUGHNESSMAP":"",$.metalnessMap?"#define USE_METALNESSMAP":"",$.alphaMap?"#define USE_ALPHAMAP":"",$.alphaTest?"#define USE_ALPHATEST":"",$.alphaHash?"#define USE_ALPHAHASH":"",$.sheen?"#define USE_SHEEN":"",$.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",$.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",$.transmission?"#define USE_TRANSMISSION":"",$.transmissionMap?"#define USE_TRANSMISSIONMAP":"",$.thicknessMap?"#define USE_THICKNESSMAP":"",$.vertexTangents&&$.flatShading===!1?"#define USE_TANGENT":"",$.vertexColors||$.instancingColor?"#define USE_COLOR":"",$.vertexAlphas||$.batchingColor?"#define USE_COLOR_ALPHA":"",$.vertexUv1s?"#define USE_UV1":"",$.vertexUv2s?"#define USE_UV2":"",$.vertexUv3s?"#define USE_UV3":"",$.pointsUvs?"#define USE_POINTS_UV":"",$.gradientMap?"#define USE_GRADIENTMAP":"",$.flatShading?"#define FLAT_SHADED":"",$.doubleSided?"#define DOUBLE_SIDED":"",$.flipSided?"#define FLIP_SIDED":"",$.shadowMapEnabled?"#define USE_SHADOWMAP":"",$.shadowMapEnabled?"#define "+F:"",$.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",$.numLightProbes>0?"#define USE_LIGHT_PROBES":"",$.numLightProbeGrids>0?"#define USE_LIGHT_PROBES_GRID":"",$.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",$.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",$.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",$.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",$.toneMapping!==ZQ?"#define TONE_MAPPING":"",$.toneMapping!==ZQ?t0.tonemapping_pars_fragment:"",$.toneMapping!==ZQ?l1("toneMapping",$.toneMapping):"",$.dithering?"#define DITHERING":"",$.opaque?"#define OPAQUE":"",t0.colorspace_pars_fragment,g1("linearToOutputTexel",$.outputColorSpace),m1(),$.useDepthPacking?"#define DEPTH_PACKING "+$.depthPacking:"",`
`].filter(m9).join(`
`);if(W=j7(W),W=PW(W,$),W=BW(W,$),H=j7(H),H=PW(H,$),H=BW(H,$),W=kW(W),H=kW(H),$.isRawShaderMaterial!==!0)z=`#version 300 es
`,L=[D,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+L,O=["#define varying in",$.glslVersion===n6?"":"layout(location = 0) out highp vec4 pc_fragColor;",$.glslVersion===n6?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+O;let T=z+L+W,P=z+O+H,w=RW(G,G.VERTEX_SHADER,T),v=RW(G,G.FRAGMENT_SHADER,P);if(G.attachShader(M,w),G.attachShader(M,v),$.index0AttributeName!==void 0)G.bindAttribLocation(M,0,$.index0AttributeName);else if($.hasPositionAttribute===!0)G.bindAttribLocation(M,0,"position");G.linkProgram(M);function h(f){if(J.debug.checkShaderErrors){let b=G.getProgramInfoLog(M)||"",x=G.getShaderInfoLog(w)||"",j=G.getShaderInfoLog(v)||"",m=b.trim(),a=x.trim(),c=j.trim(),p=!0,V=!0;if(G.getProgramParameter(M,G.LINK_STATUS)===!1)if(p=!1,typeof J.debug.onShaderError==="function")J.debug.onShaderError(G,M,w,v);else{let k=MW(G,w,"vertex"),A=MW(G,v,"fragment");n0("WebGLProgram: Shader Error "+G.getError()+" - VALIDATE_STATUS "+G.getProgramParameter(M,G.VALIDATE_STATUS)+`

Material Name: `+f.name+`
Material Type: `+f.type+`

Program Info Log: `+m+`
`+k+`
`+A)}else if(m!=="")c0("WebGLProgram: Program Info Log:",m);else if(a===""||c==="")V=!1;if(V)f.diagnostics={runnable:p,programLog:m,vertexShader:{log:a,prefix:L},fragmentShader:{log:c,prefix:O}}}G.deleteShader(w),G.deleteShader(v),N=new u9(G,M),R=c1(G,M)}let N;this.getUniforms=function(){if(N===void 0)h(this);return N};let R;this.getAttributes=function(){if(R===void 0)h(this);return R};let g=$.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){if(g===!1)g=G.getProgramParameter(M,y1);return g},this.destroy=function(){Z.releaseStatesOfProgram(this),G.deleteProgram(M),this.program=void 0},this.type=$.shaderType,this.name=$.shaderName,this.id=h1++,this.cacheKey=Q,this.usedTimes=1,this.program=M,this.vertexShader=w,this.fragmentShader=v,this}var H5=0;class xW{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(J,Q,$){let Z=this._getShaderCacheForMaterial(J);if(Z.has(Q)===!1)Z.add(Q),Q.usedTimes++;if(Z.has($)===!1)Z.add($),$.usedTimes++;return this}remove(J){let Q=this.materialCache.get(J);for(let $ of Q)if($.usedTimes--,$.usedTimes===0)this.shaderCache.delete($.code);return this.materialCache.delete(J),this}getVertexShaderStage(J){return this._getShaderStage(J.vertexShader)}getFragmentShaderStage(J){return this._getShaderStage(J.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(J){let Q=this.materialCache,$=Q.get(J);if($===void 0)$=new Set,Q.set(J,$);return $}_getShaderStage(J){let Q=this.shaderCache,$=Q.get(J);if($===void 0)$=new gW(J),Q.set(J,$);return $}}class gW{constructor(J){this.id=H5++,this.code=J,this.usedTimes=0}}function Y5(J){return J===W$||J===w8||J===S8}function F5(J,Q,$,Z,G,K){let W=new h8,H=new xW,F=new Set,Y=[],X=new Map,E=Z.logarithmicDepthBuffer,U=Z.precision,D={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function q(N){if(F.add(N),N===0)return"uv";return`uv${N}`}function M(N,R,g,f,b,x){let j=f.fog,m=b.geometry,a=N.isMeshStandardMaterial||N.isMeshLambertMaterial||N.isMeshPhongMaterial?f.environment:null,c=N.isMeshStandardMaterial||N.isMeshLambertMaterial&&!N.envMap||N.isMeshPhongMaterial&&!N.envMap,p=Q.get(N.envMap||a,c),V=!!p&&p.mapping===C9?p.image.height:null,k=D[N.type];if(N.precision!==null){if(U=Z.getMaxPrecision(N.precision),U!==N.precision)c0("WebGLProgram.getParameters:",N.precision,"not supported, using",U,"instead.")}let A=m.morphAttributes.position||m.morphAttributes.normal||m.morphAttributes.color,S=A!==void 0?A.length:0,l=0;if(m.morphAttributes.position!==void 0)l=1;if(m.morphAttributes.normal!==void 0)l=2;if(m.morphAttributes.color!==void 0)l=3;let $0,F0,s,r;if(k){let LJ=VQ[k];$0=LJ.vertexShader,F0=LJ.fragmentShader}else{$0=N.vertexShader,F0=N.fragmentShader;let LJ=H.getVertexShaderStage(N),YJ=H.getFragmentShaderStage(N);H.update(N,LJ,YJ),s=LJ.id,r=YJ.id}let K0=J.getRenderTarget(),I0=J.state.buffers.depth.getReversed(),v0=b.isInstancedMesh===!0,k0=b.isBatchedMesh===!0,a0=!!N.map,Y0=!!N.matcap,X0=!!p,L0=!!N.aoMap,I=!!N.lightMap,d=!!N.bumpMap&&N.wireframe===!1,t=!!N.normalMap,G0=!!N.displacementMap,N0=!!N.emissiveMap,E0=!!N.metalnessMap,y=!!N.roughnessMap,b0=N.anisotropy>0,M0=N.clearcoat>0,j0=N.dispersion>0,C=N.retroreflectivity>0,B=N.iridescence>0,u=N.sheen>0,Q0=N.transmission>0,D0=b0&&!!N.anisotropyMap,R0=M0&&!!N.clearcoatMap,B0=M0&&!!N.clearcoatNormalMap,W0=M0&&!!N.clearcoatRoughnessMap,U0=B&&!!N.iridescenceMap,f0=B&&!!N.iridescenceThicknessMap,m0=u&&!!N.sheenColorMap,A0=u&&!!N.sheenRoughnessMap,V0=!!N.specularMap,u0=!!N.specularColorMap,d0=!!N.specularIntensityMap,KJ=Q0&&!!N.transmissionMap,o=Q0&&!!N.thicknessMap,_0=!!N.gradientMap,H0=!!N.alphaMap,C0=N.alphaTest>0,y0=!!N.alphaHash,O0=!!N.extensions,T0=ZQ;if(N.toneMapped){if(K0===null||K0.isXRRenderTarget===!0)T0=J.toneMapping}let o0={shaderID:k,shaderType:N.type,shaderName:N.name,vertexShader:$0,fragmentShader:F0,defines:N.defines,customVertexShaderID:s,customFragmentShaderID:r,isRawShaderMaterial:N.isRawShaderMaterial===!0,glslVersion:N.glslVersion,precision:U,batching:k0,batchingColor:k0&&b._colorsTexture!==null,instancing:v0,instancingColor:v0&&b.instanceColor!==null,instancingMorph:v0&&b.morphTexture!==null,outputColorSpace:K0===null?J.outputColorSpace:K0.isXRRenderTarget===!0?K0.texture.colorSpace:$J.workingColorSpace,alphaToCoverage:!!N.alphaToCoverage,map:a0,matcap:Y0,envMap:X0,envMapMode:X0&&p.mapping,envMapCubeUVHeight:V,aoMap:L0,lightMap:I,bumpMap:d,normalMap:t,displacementMap:G0,emissiveMap:N0,normalMapObjectSpace:t&&N.normalMapType===gK,normalMapTangentSpace:t&&N.normalMapType===u6,packedNormalMap:t&&N.normalMapType===u6&&Y5(N.normalMap.format),metalnessMap:E0,roughnessMap:y,anisotropy:b0,anisotropyMap:D0,clearcoat:M0,clearcoatMap:R0,clearcoatNormalMap:B0,clearcoatRoughnessMap:W0,dispersion:j0,retroreflection:C,iridescence:B,iridescenceMap:U0,iridescenceThicknessMap:f0,sheen:u,sheenColorMap:m0,sheenRoughnessMap:A0,specularMap:V0,specularColorMap:u0,specularIntensityMap:d0,transmission:Q0,transmissionMap:KJ,thicknessMap:o,gradientMap:_0,opaque:N.transparent===!1&&N.blending===I9&&N.alphaToCoverage===!1,alphaMap:H0,alphaTest:C0,alphaHash:y0,combine:N.combine,mapUv:a0&&q(N.map.channel),aoMapUv:L0&&q(N.aoMap.channel),lightMapUv:I&&q(N.lightMap.channel),bumpMapUv:d&&q(N.bumpMap.channel),normalMapUv:t&&q(N.normalMap.channel),displacementMapUv:G0&&q(N.displacementMap.channel),emissiveMapUv:N0&&q(N.emissiveMap.channel),metalnessMapUv:E0&&q(N.metalnessMap.channel),roughnessMapUv:y&&q(N.roughnessMap.channel),anisotropyMapUv:D0&&q(N.anisotropyMap.channel),clearcoatMapUv:R0&&q(N.clearcoatMap.channel),clearcoatNormalMapUv:B0&&q(N.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:W0&&q(N.clearcoatRoughnessMap.channel),iridescenceMapUv:U0&&q(N.iridescenceMap.channel),iridescenceThicknessMapUv:f0&&q(N.iridescenceThicknessMap.channel),sheenColorMapUv:m0&&q(N.sheenColorMap.channel),sheenRoughnessMapUv:A0&&q(N.sheenRoughnessMap.channel),specularMapUv:V0&&q(N.specularMap.channel),specularColorMapUv:u0&&q(N.specularColorMap.channel),specularIntensityMapUv:d0&&q(N.specularIntensityMap.channel),transmissionMapUv:KJ&&q(N.transmissionMap.channel),thicknessMapUv:o&&q(N.thicknessMap.channel),alphaMapUv:H0&&q(N.alphaMap.channel),vertexTangents:!!m.attributes.tangent&&(t||b0),vertexNormals:!!m.attributes.normal,vertexColors:N.vertexColors,vertexAlphas:N.vertexColors===!0&&!!m.attributes.color&&m.attributes.color.itemSize===4,pointsUvs:b.isPoints===!0&&!!m.attributes.uv&&(a0||H0),fog:!!j,useFog:N.fog===!0,fogExp2:!!j&&j.isFogExp2,flatShading:N.wireframe===!1&&(N.flatShading===!0||m.attributes.normal===void 0&&t===!1&&(N.isMeshLambertMaterial||N.isMeshPhongMaterial||N.isMeshStandardMaterial||N.isMeshPhysicalMaterial)),sizeAttenuation:N.sizeAttenuation===!0,logarithmicDepthBuffer:E,reversedDepthBuffer:I0,skinning:b.isSkinnedMesh===!0,hasPositionAttribute:m.attributes.position!==void 0,morphTargets:m.morphAttributes.position!==void 0,morphNormals:m.morphAttributes.normal!==void 0,morphColors:m.morphAttributes.color!==void 0,morphTargetsCount:S,morphTextureStride:l,numSunLights:R.sun.length,numDirLights:R.directional.length,numPointLights:R.point.length,numSpotLights:R.spot.length,numSpotLightMaps:R.spotLightMap.length,numRectAreaLights:R.rectArea.length,numHemiLights:R.hemi.length,numSunLightShadows:R.sunShadowMap.length,numDirLightShadows:R.directionalShadowMap.length,numPointLightShadows:R.pointShadowMap.length,numSpotLightShadows:R.spotShadowMap.length,numSpotLightShadowsWithMaps:R.numSpotLightShadowsWithMaps,numLightProbes:R.numLightProbes,numLightProbeGrids:x.length,numClippingPlanes:K.numPlanes,numClipIntersection:K.numIntersection,dithering:N.dithering,shadowMapEnabled:J.shadowMap.enabled&&g.length>0,shadowMapType:J.shadowMap.type,toneMapping:T0,decodeVideoTexture:a0&&N.map.isVideoTexture===!0&&$J.getTransfer(N.map.colorSpace)===DJ,decodeVideoTextureEmissive:N0&&N.emissiveMap.isVideoTexture===!0&&$J.getTransfer(N.emissiveMap.colorSpace)===DJ,premultipliedAlpha:N.premultipliedAlpha,doubleSided:N.side===DQ,flipSided:N.side===hJ,useDepthPacking:N.depthPacking>=0,depthPacking:N.depthPacking||0,index0AttributeName:N.index0AttributeName,extensionClipCullDistance:O0&&N.extensions.clipCullDistance===!0&&$.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(O0&&N.extensions.multiDraw===!0||k0)&&$.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:$.has("KHR_parallel_shader_compile"),customProgramCacheKey:N.customProgramCacheKey()};return o0.vertexUv1s=F.has(1),o0.vertexUv2s=F.has(2),o0.vertexUv3s=F.has(3),F.clear(),o0}function L(N){let R=[];if(N.shaderID)R.push(N.shaderID);else R.push(N.customVertexShaderID),R.push(N.customFragmentShaderID);if(N.defines!==void 0)for(let g in N.defines)R.push(g),R.push(N.defines[g]);if(N.isRawShaderMaterial===!1)O(R,N),z(R,N),R.push(J.outputColorSpace);return R.push(N.customProgramCacheKey),R.join()}function O(N,R){N.push(R.precision),N.push(R.outputColorSpace),N.push(R.envMapMode),N.push(R.envMapCubeUVHeight),N.push(R.mapUv),N.push(R.alphaMapUv),N.push(R.lightMapUv),N.push(R.aoMapUv),N.push(R.bumpMapUv),N.push(R.normalMapUv),N.push(R.displacementMapUv),N.push(R.emissiveMapUv),N.push(R.metalnessMapUv),N.push(R.roughnessMapUv),N.push(R.anisotropyMapUv),N.push(R.clearcoatMapUv),N.push(R.clearcoatNormalMapUv),N.push(R.clearcoatRoughnessMapUv),N.push(R.iridescenceMapUv),N.push(R.iridescenceThicknessMapUv),N.push(R.sheenColorMapUv),N.push(R.sheenRoughnessMapUv),N.push(R.specularMapUv),N.push(R.specularColorMapUv),N.push(R.specularIntensityMapUv),N.push(R.transmissionMapUv),N.push(R.thicknessMapUv),N.push(R.combine),N.push(R.fogExp2),N.push(R.sizeAttenuation),N.push(R.morphTargetsCount),N.push(R.morphAttributeCount),N.push(R.numSunLights),N.push(R.numDirLights),N.push(R.numPointLights),N.push(R.numSpotLights),N.push(R.numSpotLightMaps),N.push(R.numHemiLights),N.push(R.numRectAreaLights),N.push(R.numSunLightShadows),N.push(R.numDirLightShadows),N.push(R.numPointLightShadows),N.push(R.numSpotLightShadows),N.push(R.numSpotLightShadowsWithMaps),N.push(R.numLightProbes),N.push(R.shadowMapType),N.push(R.toneMapping),N.push(R.numClippingPlanes),N.push(R.numClipIntersection),N.push(R.depthPacking)}function z(N,R){if(W.disableAll(),R.instancing)W.enable(0);if(R.instancingColor)W.enable(1);if(R.instancingMorph)W.enable(2);if(R.matcap)W.enable(3);if(R.envMap)W.enable(4);if(R.normalMapObjectSpace)W.enable(5);if(R.normalMapTangentSpace)W.enable(6);if(R.clearcoat)W.enable(7);if(R.iridescence)W.enable(8);if(R.alphaTest)W.enable(9);if(R.vertexColors)W.enable(10);if(R.vertexAlphas)W.enable(11);if(R.vertexUv1s)W.enable(12);if(R.vertexUv2s)W.enable(13);if(R.vertexUv3s)W.enable(14);if(R.vertexTangents)W.enable(15);if(R.anisotropy)W.enable(16);if(R.alphaHash)W.enable(17);if(R.batching)W.enable(18);if(R.dispersion)W.enable(19);if(R.retroreflection)W.enable(24);if(R.batchingColor)W.enable(20);if(R.gradientMap)W.enable(21);if(R.packedNormalMap)W.enable(22);if(R.vertexNormals)W.enable(23);if(N.push(W.mask),W.disableAll(),R.fog)W.enable(0);if(R.useFog)W.enable(1);if(R.flatShading)W.enable(2);if(R.logarithmicDepthBuffer)W.enable(3);if(R.reversedDepthBuffer)W.enable(4);if(R.skinning)W.enable(5);if(R.morphTargets)W.enable(6);if(R.morphNormals)W.enable(7);if(R.morphColors)W.enable(8);if(R.premultipliedAlpha)W.enable(9);if(R.shadowMapEnabled)W.enable(10);if(R.doubleSided)W.enable(11);if(R.flipSided)W.enable(12);if(R.useDepthPacking)W.enable(13);if(R.dithering)W.enable(14);if(R.transmission)W.enable(15);if(R.sheen)W.enable(16);if(R.opaque)W.enable(17);if(R.pointsUvs)W.enable(18);if(R.decodeVideoTexture)W.enable(19);if(R.decodeVideoTextureEmissive)W.enable(20);if(R.alphaToCoverage)W.enable(21);if(R.numLightProbeGrids>0)W.enable(22);if(R.hasPositionAttribute)W.enable(23);N.push(W.mask)}function T(N){let R=D[N.type],g;if(R){let f=VQ[R];g=$W.clone(f.uniforms)}else g=N.uniforms;return g}function P(N,R){let g=X.get(R);if(g!==void 0)++g.usedTimes;else g=new W5(J,R,N,G),Y.push(g),X.set(R,g);return g}function w(N){if(--N.usedTimes===0){let R=Y.indexOf(N);Y[R]=Y[Y.length-1],Y.pop(),X.delete(N.cacheKey),N.destroy()}}function v(N){H.remove(N)}function h(){H.dispose()}return{getParameters:M,getProgramCacheKey:L,getUniforms:T,acquireProgram:P,releaseProgram:w,releaseShaderCache:v,programs:Y,dispose:h}}function U5(){let J=new WeakMap;function Q(W){return J.has(W)}function $(W){let H=J.get(W);if(H===void 0)H={},J.set(W,H);return H}function Z(W){J.delete(W)}function G(W,H,F){J.get(W)[H]=F}function K(){J=new WeakMap}return{has:Q,get:$,remove:Z,update:G,dispose:K}}function X5(J,Q){if(J.groupOrder!==Q.groupOrder)return J.groupOrder-Q.groupOrder;else if(J.renderOrder!==Q.renderOrder)return J.renderOrder-Q.renderOrder;else if(J.material.id!==Q.material.id)return J.material.id-Q.material.id;else if(J.materialVariant!==Q.materialVariant)return J.materialVariant-Q.materialVariant;else if(J.z!==Q.z)return J.z-Q.z;else return J.id-Q.id}function _W(J,Q){if(J.groupOrder!==Q.groupOrder)return J.groupOrder-Q.groupOrder;else if(J.renderOrder!==Q.renderOrder)return J.renderOrder-Q.renderOrder;else if(J.z!==Q.z)return Q.z-J.z;else return J.id-Q.id}function CW(){let J=[],Q=0,$=[],Z=[],G=[];function K(){Q=0,$.length=0,Z.length=0,G.length=0}function W(U){let D=0;if(U.isInstancedMesh)D+=2;if(U.isSkinnedMesh)D+=1;return D}function H(U,D,q,M,L,O){let z=J[Q];if(z===void 0)z={id:U.id,object:U,geometry:D,material:q,materialVariant:W(U),groupOrder:M,renderOrder:U.renderOrder,z:L,group:O},J[Q]=z;else z.id=U.id,z.object=U,z.geometry=D,z.material=q,z.materialVariant=W(U),z.groupOrder=M,z.renderOrder=U.renderOrder,z.z=L,z.group=O;return Q++,z}function F(U,D,q,M,L,O,z){if(z.reversedDepth===!0)L=-L;let T=H(U,D,q,M,L,O);if(q.transmission>0)Z.push(T);else if(q.transparent===!0)G.push(T);else $.push(T)}function Y(U,D,q,M,L,O){let z=H(U,D,q,M,L,O);if(q.transmission>0)Z.unshift(z);else if(q.transparent===!0)G.unshift(z);else $.unshift(z)}function X(U,D){if($.length>1)$.sort(U||X5);if(Z.length>1)Z.sort(D||_W);if(G.length>1)G.sort(D||_W)}function E(){for(let U=Q,D=J.length;U<D;U++){let q=J[U];if(q.id===null)break;q.id=null,q.object=null,q.geometry=null,q.material=null,q.group=null}}return{opaque:$,transmissive:Z,transparent:G,init:K,push:F,unshift:Y,finish:E,sort:X}}function E5(){let J=new WeakMap;function Q(Z,G){let K=J.get(Z),W;if(K===void 0)W=new CW,J.set(Z,[W]);else if(G>=K.length)W=new CW,K.push(W);else W=K[G];return W}function $(){J=new WeakMap}return{get:Q,dispose:$}}function N5(){let J={};return{get:function(Q){if(J[Q.id]!==void 0)return J[Q.id];let $;switch(Q.type){case"SunLight":case"DirectionalLight":$={direction:new n,color:new i0};break;case"SpotLight":$={position:new n,direction:new n,color:new i0,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":$={position:new n,color:new i0,distance:0,decay:0};break;case"HemisphereLight":$={direction:new n,skyColor:new i0,groundColor:new i0};break;case"RectAreaLight":$={color:new i0,position:new n,halfWidth:new n,halfHeight:new n};break}return J[Q.id]=$,$}}}function D5(){let J={};return{get:function(Q){if(J[Q.id]!==void 0)return J[Q.id];let $;switch(Q.type){case"SunLight":case"DirectionalLight":$={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new P0};break;case"SpotLight":$={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new P0};break;case"PointLight":$={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new P0,shadowCameraNear:1,shadowCameraFar:1000};break}return J[Q.id]=$,$}}}var L5=0;function O5(J,Q){return(Q.castShadow?2:0)-(J.castShadow?2:0)+(Q.map?1:0)-(J.map?1:0)}function q5(J){let Q=new N5,$=D5(),Z={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let Y=0;Y<9;Y++)Z.probe.push(new n);let G=new n,K=new EJ,W=new EJ;function H(Y){let X=0,E=0,U=0;for(let b=0;b<9;b++)Z.probe[b].set(0,0,0);let D=0,q=0,M=0,L=0,O=0,z=0,T=0,P=0,w=0,v=0,h=0,N=0,R=0,g=0;Y.sort(O5);for(let b=0,x=Y.length;b<x;b++){let j=Y[b],m=j.color,a=j.intensity,c=j.distance,p=null;if(j.shadow&&j.shadow.map)if(j.shadow.map.texture.format===W$)p=j.shadow.map.texture;else p=j.shadow.map.depthTexture||j.shadow.map.texture;if(j.isAmbientLight)X+=m.r*a,E+=m.g*a,U+=m.b*a;else if(j.isLightProbe){for(let V=0;V<9;V++)Z.probe[V].addScaledVector(j.sh.coefficients[V],a);g++}else if(j.isSunLight){let V=Q.get(j);if(V.color.copy(j.color).multiplyScalar(j.intensity),j.castShadow){let k=j.shadow,A=$.get(j);A.shadowIntensity=k.intensity,A.shadowBias=k.bias,A.shadowNormalBias=k.normalBias,A.shadowRadius=k.radius,A.shadowMapSize.copy(k.mapSize).multiply(k.getFrameExtents()),Z.sunShadow[q]=A,Z.sunShadowMap[q]=p;let S=k.getViewportCount();for(let l=0;l<S;l++)Z.sunShadowMatrix[M+l]=k.getMatrix(l),Z.sunShadowCascade[M+l]=k._cascadeData[l];M+=S,q++}Z.sun[D]=V,D++}else if(j.isDirectionalLight){let V=Q.get(j);if(V.color.copy(j.color).multiplyScalar(j.intensity),j.castShadow){let k=j.shadow,A=$.get(j);A.shadowIntensity=k.intensity,A.shadowBias=k.bias,A.shadowNormalBias=k.normalBias,A.shadowRadius=k.radius,A.shadowMapSize=k.mapSize,Z.directionalShadow[L]=A,Z.directionalShadowMap[L]=p,Z.directionalShadowMatrix[L]=j.shadow.matrix,w++}Z.directional[L]=V,L++}else if(j.isSpotLight){let V=Q.get(j);V.position.setFromMatrixPosition(j.matrixWorld),V.color.copy(m).multiplyScalar(a),V.distance=c,V.coneCos=Math.cos(j.angle),V.penumbraCos=Math.cos(j.angle*(1-j.penumbra)),V.decay=j.decay,Z.spot[z]=V;let k=j.shadow;if(j.map){if(Z.spotLightMap[N]=j.map,N++,k.updateMatrices(j),j.castShadow)R++}if(Z.spotLightMatrix[z]=k.matrix,j.castShadow){let A=$.get(j);A.shadowIntensity=k.intensity,A.shadowBias=k.bias,A.shadowNormalBias=k.normalBias,A.shadowRadius=k.radius,A.shadowMapSize=k.mapSize,Z.spotShadow[z]=A,Z.spotShadowMap[z]=p,h++}z++}else if(j.isRectAreaLight){let V=Q.get(j);V.color.copy(m).multiplyScalar(a),V.halfWidth.set(j.width*0.5,0,0),V.halfHeight.set(0,j.height*0.5,0),Z.rectArea[T]=V,T++}else if(j.isPointLight){let V=Q.get(j);if(V.color.copy(j.color).multiplyScalar(j.intensity),V.distance=j.distance,V.decay=j.decay,j.castShadow){let k=j.shadow,A=$.get(j);A.shadowIntensity=k.intensity,A.shadowBias=k.bias,A.shadowNormalBias=k.normalBias,A.shadowRadius=k.radius,A.shadowMapSize=k.mapSize,A.shadowCameraNear=k.camera.near,A.shadowCameraFar=k.camera.far,Z.pointShadow[O]=A,Z.pointShadowMap[O]=p,Z.pointShadowMatrix[O]=j.shadow.matrix,v++}Z.point[O]=V,O++}else if(j.isHemisphereLight){let V=Q.get(j);V.skyColor.copy(j.color).multiplyScalar(a),V.groundColor.copy(j.groundColor).multiplyScalar(a),Z.hemi[P]=V,P++}}if(T>0)if(J.has("OES_texture_float_linear")===!0)Z.rectAreaLTC1=z0.LTC_FLOAT_1,Z.rectAreaLTC2=z0.LTC_FLOAT_2;else Z.rectAreaLTC1=z0.LTC_HALF_1,Z.rectAreaLTC2=z0.LTC_HALF_2;Z.ambient[0]=X,Z.ambient[1]=E,Z.ambient[2]=U;let f=Z.hash;if(f.sunLength!==D||f.directionalLength!==L||f.pointLength!==O||f.spotLength!==z||f.rectAreaLength!==T||f.hemiLength!==P||f.numSunShadows!==q||f.numDirectionalShadows!==w||f.numPointShadows!==v||f.numSpotShadows!==h||f.numSpotMaps!==N||f.numLightProbes!==g)Z.sun.length=D,Z.directional.length=L,Z.spot.length=z,Z.rectArea.length=T,Z.point.length=O,Z.hemi.length=P,Z.sunShadow.length=q,Z.sunShadowMap.length=q,Z.sunShadowMatrix.length=M,Z.sunShadowCascade.length=M,Z.directionalShadow.length=w,Z.directionalShadowMap.length=w,Z.directionalShadowMatrix.length=w,Z.pointShadow.length=v,Z.pointShadowMap.length=v,Z.pointShadowMatrix.length=v,Z.spotShadow.length=h,Z.spotShadowMap.length=h,Z.spotLightMatrix.length=h+N-R,Z.spotLightMap.length=N,Z.numSpotLightShadowsWithMaps=R,Z.numLightProbes=g,f.sunLength=D,f.directionalLength=L,f.pointLength=O,f.spotLength=z,f.rectAreaLength=T,f.hemiLength=P,f.numSunShadows=q,f.numDirectionalShadows=w,f.numPointShadows=v,f.numSpotShadows=h,f.numSpotMaps=N,f.numLightProbes=g,Z.version=L5++}function F(Y,X){let E=0,U=0,D=0,q=0,M=0,L=0,O=X.matrixWorldInverse;for(let z=0,T=Y.length;z<T;z++){let P=Y[z];if(P.isSunLight){let w=Z.sun[E];w.direction.setFromMatrixPosition(P.matrixWorld),w.direction.transformDirection(O),E++}else if(P.isDirectionalLight){let w=Z.directional[U];w.direction.setFromMatrixPosition(P.matrixWorld),G.setFromMatrixPosition(P.target.matrixWorld),w.direction.sub(G),w.direction.transformDirection(O),U++}else if(P.isSpotLight){let w=Z.spot[q];w.position.setFromMatrixPosition(P.matrixWorld),w.position.applyMatrix4(O),w.direction.setFromMatrixPosition(P.matrixWorld),G.setFromMatrixPosition(P.target.matrixWorld),w.direction.sub(G),w.direction.transformDirection(O),q++}else if(P.isRectAreaLight){let w=Z.rectArea[M];w.position.setFromMatrixPosition(P.matrixWorld),w.position.applyMatrix4(O),W.identity(),K.copy(P.matrixWorld),K.premultiply(O),W.extractRotation(K),w.halfWidth.set(P.width*0.5,0,0),w.halfHeight.set(0,P.height*0.5,0),w.halfWidth.applyMatrix4(W),w.halfHeight.applyMatrix4(W),M++}else if(P.isPointLight){let w=Z.point[D];w.position.setFromMatrixPosition(P.matrixWorld),w.position.applyMatrix4(O),D++}else if(P.isHemisphereLight){let w=Z.hemi[L];w.direction.setFromMatrixPosition(P.matrixWorld),w.direction.transformDirection(O),L++}}}return{setup:H,setupView:F,state:Z}}function AW(J){let Q=new q5(J),$=[],Z=[],G=[];function K(U){E.camera=U,$.length=0,Z.length=0,G.length=0}function W(U){$.push(U)}function H(U){Z.push(U)}function F(U){G.push(U)}function Y(){Q.setup($)}function X(U){Q.setupView($,U)}let E={lightsArray:$,shadowsArray:Z,lightProbeGridArray:G,camera:null,lights:Q,transmissionRenderTarget:{},textureUnits:0};return{init:K,state:E,setupLights:Y,setupLightsView:X,pushLight:W,pushShadow:H,pushLightProbeGrid:F}}function R5(J){let Q=new WeakMap;function $(G,K=0){let W=Q.get(G),H;if(W===void 0)H=new AW(J),Q.set(G,[H]);else if(K>=W.length)H=new AW(J),W.push(H);else H=W[K];return H}function Z(){Q=new WeakMap}return{get:$,dispose:Z}}var V5=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,M5=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,P5=[new n(1,0,0),new n(-1,0,0),new n(0,1,0),new n(0,-1,0),new n(0,0,1),new n(0,0,-1)],B5=[new n(0,-1,0),new n(0,-1,0),new n(0,0,1),new n(0,0,-1),new n(0,-1,0),new n(0,-1,0)],zW=new EJ,l9=new n,w7=new n;function k5(J,Q,$){let Z=new S9,G=new P0,K=new P0,W=new RJ,H=new H7,F=new Y7,Y={},X=$.maxTextureSize,E={[d$]:hJ,[hJ]:d$,[DQ]:DQ},U=new rJ({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new P0},radius:{value:4}},vertexShader:V5,fragmentShader:M5}),D=U.clone();D.defines.HORIZONTAL_PASS=1;let q=new AJ;q.setAttribute("position",new pJ(new Float32Array([-1,-1,0.5,3,-1,0.5,-1,3,0.5]),3));let M=new VJ(q,U),L=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=k9;let O=this.type;this.render=function(v,h,N){if(L.enabled===!1)return;if(L.autoUpdate===!1&&L.needsUpdate===!1)return;if(v.length===0)return;if(this.type===P8)c0("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=k9;let R=J.getRenderTarget(),g=J.getActiveCubeFace(),f=J.getActiveMipmapLevel(),b=J.state;if(b.setBlending(LQ),b.buffers.depth.getReversed()===!0)b.buffers.color.setClear(0,0,0,0);else b.buffers.color.setClear(1,1,1,1);b.buffers.depth.setTest(!0),b.setScissorTest(!1);let x=O!==this.type;if(x)h.traverse(function(j){if(j.material)if(Array.isArray(j.material))j.material.forEach((m)=>m.needsUpdate=!0);else j.material.needsUpdate=!0});for(let j=0,m=v.length;j<m;j++){let a=v[j],c=a.shadow;if(c===void 0){c0("WebGLShadowMap:",a,"has no shadow.");continue}if(c.autoUpdate===!1&&c.needsUpdate===!1)continue;G.copy(c.mapSize);let p=c.getFrameExtents();if(G.multiply(p),K.copy(c.mapSize),G.x>X||G.y>X){if(G.x>X)K.x=Math.floor(X/p.x),G.x=K.x*p.x,c.mapSize.x=K.x;if(G.y>X)K.y=Math.floor(X/p.y),G.y=K.y*p.y,c.mapSize.y=K.y}let V=J.state.buffers.depth.getReversed();if(c.camera._reversedDepth=V,c.map===null||x===!0){if(c.map!==null){if(c.map.depthTexture!==null)c.map.depthTexture.dispose(),c.map.depthTexture=null;c.map.dispose()}if(this.type===u$){if(a.isPointLight){c0("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}c.map=new cJ(G.x,G.y,{format:W$,type:OQ,minFilter:lJ,magFilter:lJ,generateMipmaps:!1}),c.map.texture.name=a.name+".shadowMap",c.map.depthTexture=new Y$(G.x,G.y,wQ),c.map.depthTexture.name=a.name+".shadowMapDepth",c.map.depthTexture.format=G$,c.map.depthTexture.compareFunction=null,c.map.depthTexture.minFilter=uQ,c.map.depthTexture.magFilter=uQ}else{if(a.isPointLight)c.map=new v7(G.x),c.map.depthTexture=new e6(G.x,dQ);else c.map=new cJ(G.x,G.y),c.map.depthTexture=new Y$(G.x,G.y,dQ);if(c.map.depthTexture.name=a.name+".shadowMap",c.map.depthTexture.format=G$,this.type===k9)c.map.depthTexture.compareFunction=V?f8:v8,c.map.depthTexture.minFilter=lJ,c.map.depthTexture.magFilter=lJ;else c.map.depthTexture.compareFunction=null,c.map.depthTexture.minFilter=uQ,c.map.depthTexture.magFilter=uQ}c.camera.updateProjectionMatrix()}if(c.map.isWebGLCubeRenderTarget!==!0&&(c.map.width!==G.x||c.map.height!==G.y))c.map.setSize(G.x,G.y);let k=c.map.isWebGLCubeRenderTarget?6:c.getViewportCount();if(a.isPointLight!==!0)c.updateMatrices(a,N);for(let A=0;A<k;A++){let S=c.getCamera(A);if(a.isPointLight){let{camera:l,matrix:$0}=c,F0=a.distance||l.far;if(F0!==l.far)l.far=F0,l.updateProjectionMatrix();l9.setFromMatrixPosition(a.matrixWorld),l.position.copy(l9),w7.copy(l.position),w7.add(P5[A]),l.up.copy(B5[A]),l.lookAt(w7),l.updateMatrixWorld(),$0.makeTranslation(-l9.x,-l9.y,-l9.z),zW.multiplyMatrices(l.projectionMatrix,l.matrixWorldInverse),c._frustum.setFromProjectionMatrix(zW,l.coordinateSystem,l.reversedDepth)}if(c.map.isWebGLCubeRenderTarget)J.setRenderTarget(c.map,A),J.clear();else{if(A===0)J.setRenderTarget(c.map),J.clear();let l=c.getViewport(A);W.set(K.x*l.x,K.y*l.y,K.x*l.z,K.y*l.w),b.viewport(W)}Z=c.getFrustum(A),P(h,N,S,a,this.type)}if(c.isPointLightShadow!==!0&&this.type===u$)z(c,N);c.needsUpdate=!1}O=this.type,L.needsUpdate=!1,J.setRenderTarget(R,g,f)};function z(v,h){let N=Q.update(M);if(U.defines.VSM_SAMPLES!==v.blurSamples)U.defines.VSM_SAMPLES=v.blurSamples,D.defines.VSM_SAMPLES=v.blurSamples,U.needsUpdate=!0,D.needsUpdate=!0;if(v.mapPass===null)v.mapPass=new cJ(G.x,G.y,{format:W$,type:OQ});else if(v.mapPass.width!==v.map.width||v.mapPass.height!==v.map.height)v.mapPass.setSize(v.map.width,v.map.height);U.uniforms.shadow_pass.value=v.map.depthTexture,U.uniforms.resolution.value.set(v.map.width,v.map.height),U.uniforms.radius.value=v.radius,J.setRenderTarget(v.mapPass),J.clear(),J.renderBufferDirect(h,null,N,U,M,null),D.uniforms.shadow_pass.value=v.mapPass.texture,D.uniforms.resolution.value.set(v.map.width,v.map.height),D.uniforms.radius.value=v.radius,J.setRenderTarget(v.map),J.clear(),J.renderBufferDirect(h,null,N,D,M,null)}function T(v,h,N,R){let g=null,f=N.isPointLight===!0?v.customDistanceMaterial:v.customDepthMaterial;if(f!==void 0)g=f;else if(g=N.isPointLight===!0?F:H,J.localClippingEnabled&&h.clipShadows===!0&&Array.isArray(h.clippingPlanes)&&h.clippingPlanes.length!==0||h.displacementMap&&h.displacementScale!==0||h.alphaMap&&h.alphaTest>0||h.map&&h.alphaTest>0||h.alphaToCoverage===!0){let b=g.uuid,x=h.uuid,j=Y[b];if(j===void 0)j={},Y[b]=j;let m=j[x];if(m===void 0)m=g.clone(),j[x]=m,h.addEventListener("dispose",w);g=m}if(g.visible=h.visible,g.wireframe=h.wireframe,R===u$)g.side=h.shadowSide!==null?h.shadowSide:h.side;else g.side=h.shadowSide!==null?h.shadowSide:E[h.side];if(g.alphaMap=h.alphaMap,g.alphaTest=h.alphaToCoverage===!0?0.5:h.alphaTest,g.map=h.map,g.clipShadows=h.clipShadows,g.clippingPlanes=h.clippingPlanes,g.clipIntersection=h.clipIntersection,g.displacementMap=h.displacementMap,g.displacementScale=h.displacementScale,g.displacementBias=h.displacementBias,g.wireframeLinewidth=h.wireframeLinewidth,g.linewidth=h.linewidth,N.isPointLight===!0&&g.isMeshDistanceMaterial===!0){let b=J.properties.get(g);b.light=N}return g}function P(v,h,N,R,g){if(v.visible===!1)return;if(v.layers.test(h.layers)&&(v.isMesh||v.isLine||v.isPoints)){if((v.castShadow||v.receiveShadow&&g===u$)&&(!v.frustumCulled||v.intersectsFrustum(Z))){v.modelViewMatrix.multiplyMatrices(N.matrixWorldInverse,v.matrixWorld);let x=Q.update(v),j=v.material;if(Array.isArray(j)){let m=x.groups;for(let a=0,c=m.length;a<c;a++){let p=m[a],V=j[p.materialIndex];if(V&&V.visible){let k=T(v,V,R,g);v.onBeforeShadow(J,v,h,N,x,k,p),J.renderBufferDirect(N,null,x,k,v,p),v.onAfterShadow(J,v,h,N,x,k,p)}}}else if(j.visible){let m=T(v,j,R,g);v.onBeforeShadow(J,v,h,N,x,m,null),J.renderBufferDirect(N,null,x,m,v,null),v.onAfterShadow(J,v,h,N,x,m,null)}}}let b=v.children;for(let x=0,j=b.length;x<j;x++)P(b[x],h,N,R,g)}function w(v){v.target.removeEventListener("dispose",w);for(let N in Y){let R=Y[N],g=v.target.uuid;if(g in R)R[g].dispose(),delete R[g]}}}function I5(J,Q){function $(){let o=!1,_0=new RJ,H0=null,C0=new RJ(0,0,0,0);return{setMask:function(y0){if(H0!==y0&&!o)J.colorMask(y0,y0,y0,y0),H0=y0},setLocked:function(y0){o=y0},setClear:function(y0,O0,T0,o0,LJ){if(LJ===!0)y0*=o0,O0*=o0,T0*=o0;if(_0.set(y0,O0,T0,o0),C0.equals(_0)===!1)J.clearColor(y0,O0,T0,o0),C0.copy(_0)},reset:function(){o=!1,H0=null,C0.set(-1,0,0,0)}}}function Z(){let o=!1,_0=!1,H0=null,C0=null,y0=null;return{setReversed:function(O0){if(_0!==O0){let T0=Q.get("EXT_clip_control");if(O0)T0.clipControlEXT(T0.LOWER_LEFT_EXT,T0.ZERO_TO_ONE_EXT);else T0.clipControlEXT(T0.LOWER_LEFT_EXT,T0.NEGATIVE_ONE_TO_ONE_EXT);_0=O0;let o0=y0;y0=null,this.setClear(o0)}},getReversed:function(){return _0},setTest:function(O0){if(O0)K0(J.DEPTH_TEST);else I0(J.DEPTH_TEST)},setMask:function(O0){if(H0!==O0&&!o)J.depthMask(O0),H0=O0},setFunc:function(O0){if(_0)O0=oK[O0];if(C0!==O0){switch(O0){case VK:J.depthFunc(J.NEVER);break;case MK:J.depthFunc(J.ALWAYS);break;case PK:J.depthFunc(J.LESS);break;case J6:J.depthFunc(J.LEQUAL);break;case BK:J.depthFunc(J.EQUAL);break;case kK:J.depthFunc(J.GEQUAL);break;case IK:J.depthFunc(J.GREATER);break;case _K:J.depthFunc(J.NOTEQUAL);break;default:J.depthFunc(J.LEQUAL)}C0=O0}},setLocked:function(O0){o=O0},setClear:function(O0){if(y0!==O0){if(y0=O0,_0)O0=1-O0;J.clearDepth(O0)}},reset:function(){o=!1,H0=null,C0=null,y0=null,_0=!1}}}function G(){let o=!1,_0=null,H0=null,C0=null,y0=null,O0=null,T0=null,o0=null,LJ=null;return{setTest:function(YJ){if(!o)if(YJ)K0(J.STENCIL_TEST);else I0(J.STENCIL_TEST)},setMask:function(YJ){if(_0!==YJ&&!o)J.stencilMask(YJ),_0=YJ},setFunc:function(YJ,FQ,PQ){if(H0!==YJ||C0!==FQ||y0!==PQ)J.stencilFunc(YJ,FQ,PQ),H0=YJ,C0=FQ,y0=PQ},setOp:function(YJ,FQ,PQ){if(O0!==YJ||T0!==FQ||o0!==PQ)J.stencilOp(YJ,FQ,PQ),O0=YJ,T0=FQ,o0=PQ},setLocked:function(YJ){o=YJ},setClear:function(YJ){if(LJ!==YJ)J.clearStencil(YJ),LJ=YJ},reset:function(){o=!1,_0=null,H0=null,C0=null,y0=null,O0=null,T0=null,o0=null,LJ=null}}}let K=new $,W=new Z,H=new G,F=new WeakMap,Y=new WeakMap,X={},E={},U={},D=new WeakMap,q=[],M=null,L=!1,O=null,z=null,T=null,P=null,w=null,v=null,h=null,N=new i0(0,0,0),R=0,g=!1,f=null,b=null,x=null,j=null,m=null,a=J.getParameter(J.MAX_COMBINED_TEXTURE_IMAGE_UNITS),c=!1,p=0,V=J.getParameter(J.VERSION);if(V.indexOf("WebGL")!==-1)p=parseFloat(/^WebGL (\d)/.exec(V)[1]),c=p>=1;else if(V.indexOf("OpenGL ES")!==-1)p=parseFloat(/^OpenGL ES (\d)/.exec(V)[1]),c=p>=2;let k=null,A={},S=J.getParameter(J.SCISSOR_BOX),l=J.getParameter(J.VIEWPORT),$0=new RJ().fromArray(S),F0=new RJ().fromArray(l);function s(o,_0,H0,C0){let y0=new Uint8Array(4),O0=J.createTexture();J.bindTexture(o,O0),J.texParameteri(o,J.TEXTURE_MIN_FILTER,J.NEAREST),J.texParameteri(o,J.TEXTURE_MAG_FILTER,J.NEAREST);for(let T0=0;T0<H0;T0++)if(o===J.TEXTURE_3D||o===J.TEXTURE_2D_ARRAY)J.texImage3D(_0,0,J.RGBA,1,1,C0,0,J.RGBA,J.UNSIGNED_BYTE,y0);else J.texImage2D(_0+T0,0,J.RGBA,1,1,0,J.RGBA,J.UNSIGNED_BYTE,y0);return O0}let r={};r[J.TEXTURE_2D]=s(J.TEXTURE_2D,J.TEXTURE_2D,1),r[J.TEXTURE_CUBE_MAP]=s(J.TEXTURE_CUBE_MAP,J.TEXTURE_CUBE_MAP_POSITIVE_X,6),r[J.TEXTURE_2D_ARRAY]=s(J.TEXTURE_2D_ARRAY,J.TEXTURE_2D_ARRAY,1,1),r[J.TEXTURE_3D]=s(J.TEXTURE_3D,J.TEXTURE_3D,1,1),K.setClear(0,0,0,1),W.setClear(1),H.setClear(0),K0(J.DEPTH_TEST),W.setFunc(J6),d(!1),t(aZ),K0(J.CULL_FACE),L0(LQ);function K0(o){if(X[o]!==!0)J.enable(o),X[o]=!0}function I0(o){if(X[o]!==!1)J.disable(o),X[o]=!1}function v0(o,_0){if(U[o]!==_0){if(J.bindFramebuffer(o,_0),U[o]=_0,o===J.DRAW_FRAMEBUFFER)U[J.FRAMEBUFFER]=_0;if(o===J.FRAMEBUFFER)U[J.DRAW_FRAMEBUFFER]=_0;return!0}return!1}function k0(o,_0){let H0=q,C0=!1;if(o){if(H0=D.get(_0),H0===void 0)H0=[],D.set(_0,H0);let y0=o.textures;if(H0.length!==y0.length||H0[0]!==J.COLOR_ATTACHMENT0){for(let O0=0,T0=y0.length;O0<T0;O0++)H0[O0]=J.COLOR_ATTACHMENT0+O0;H0.length=y0.length,C0=!0}}else if(H0[0]!==J.BACK)H0[0]=J.BACK,C0=!0;if(C0)J.drawBuffers(H0)}function a0(o){if(M!==o)return J.useProgram(o),M=o,!0;return!1}let Y0={[c$]:J.FUNC_ADD,[JK]:J.FUNC_SUBTRACT,[QK]:J.FUNC_REVERSE_SUBTRACT};Y0[$K]=J.MIN,Y0[ZK]=J.MAX;let X0={[GK]:J.ZERO,[KK]:J.ONE,[WK]:J.SRC_COLOR,[YK]:J.SRC_ALPHA,[DK]:J.SRC_ALPHA_SATURATE,[EK]:J.DST_COLOR,[UK]:J.DST_ALPHA,[HK]:J.ONE_MINUS_SRC_COLOR,[FK]:J.ONE_MINUS_SRC_ALPHA,[NK]:J.ONE_MINUS_DST_COLOR,[XK]:J.ONE_MINUS_DST_ALPHA,[LK]:J.CONSTANT_COLOR,[OK]:J.ONE_MINUS_CONSTANT_COLOR,[qK]:J.CONSTANT_ALPHA,[RK]:J.ONE_MINUS_CONSTANT_ALPHA};function L0(o,_0,H0,C0,y0,O0,T0,o0,LJ,YJ){if(o===LQ){if(L===!0)I0(J.BLEND),L=!1;return}if(L===!1)K0(J.BLEND),L=!0;if(o!==eG){if(o!==O||YJ!==g){if(z!==c$||w!==c$)J.blendEquation(J.FUNC_ADD),z=c$,w=c$;if(YJ)switch(o){case I9:J.blendFuncSeparate(J.ONE,J.ONE_MINUS_SRC_ALPHA,J.ONE,J.ONE_MINUS_SRC_ALPHA);break;case rZ:J.blendFunc(J.ONE,J.ONE);break;case tZ:J.blendFuncSeparate(J.ZERO,J.ONE_MINUS_SRC_COLOR,J.ZERO,J.ONE);break;case eZ:J.blendFuncSeparate(J.DST_COLOR,J.ONE_MINUS_SRC_ALPHA,J.ZERO,J.ONE);break;default:n0("WebGLState: Invalid blending: ",o);break}else switch(o){case I9:J.blendFuncSeparate(J.SRC_ALPHA,J.ONE_MINUS_SRC_ALPHA,J.ONE,J.ONE_MINUS_SRC_ALPHA);break;case rZ:J.blendFuncSeparate(J.SRC_ALPHA,J.ONE,J.ONE,J.ONE);break;case tZ:n0("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case eZ:n0("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:n0("WebGLState: Invalid blending: ",o);break}T=null,P=null,v=null,h=null,N.set(0,0,0),R=0,O=o,g=YJ}return}if(y0=y0||_0,O0=O0||H0,T0=T0||C0,_0!==z||y0!==w)J.blendEquationSeparate(Y0[_0],Y0[y0]),z=_0,w=y0;if(H0!==T||C0!==P||O0!==v||T0!==h)J.blendFuncSeparate(X0[H0],X0[C0],X0[O0],X0[T0]),T=H0,P=C0,v=O0,h=T0;if(o0.equals(N)===!1||LJ!==R)J.blendColor(o0.r,o0.g,o0.b,LJ),N.copy(o0),R=LJ;O=o,g=!1}function I(o,_0){o.side===DQ?I0(J.CULL_FACE):K0(J.CULL_FACE);let H0=o.side===hJ;if(_0)H0=!H0;d(H0),o.blending===I9&&o.transparent===!1?L0(LQ):L0(o.blending,o.blendEquation,o.blendSrc,o.blendDst,o.blendEquationAlpha,o.blendSrcAlpha,o.blendDstAlpha,o.blendColor,o.blendAlpha,o.premultipliedAlpha),W.setFunc(o.depthFunc),W.setTest(o.depthTest),W.setMask(o.depthWrite),K.setMask(o.colorWrite);let C0=o.stencilWrite;if(H.setTest(C0),C0)H.setMask(o.stencilWriteMask),H.setFunc(o.stencilFunc,o.stencilRef,o.stencilFuncMask),H.setOp(o.stencilFail,o.stencilZFail,o.stencilZPass);N0(o.polygonOffset,o.polygonOffsetFactor,o.polygonOffsetUnits),o.alphaToCoverage===!0?K0(J.SAMPLE_ALPHA_TO_COVERAGE):I0(J.SAMPLE_ALPHA_TO_COVERAGE)}function d(o){if(f!==o){if(o)J.frontFace(J.CW);else J.frontFace(J.CCW);f=o}}function t(o){if(o!==rG){if(K0(J.CULL_FACE),o!==b)if(o===aZ)J.cullFace(J.BACK);else if(o===tG)J.cullFace(J.FRONT);else J.cullFace(J.FRONT_AND_BACK)}else I0(J.CULL_FACE);b=o}function G0(o){if(o!==x){if(c)J.lineWidth(o);x=o}}function N0(o,_0,H0){if(o){if(K0(J.POLYGON_OFFSET_FILL),j!==_0||m!==H0){if(j=_0,m=H0,W.getReversed())_0=-_0;J.polygonOffset(_0,H0)}}else I0(J.POLYGON_OFFSET_FILL)}function E0(o){if(o)K0(J.SCISSOR_TEST);else I0(J.SCISSOR_TEST)}function y(o){if(o===void 0)o=J.TEXTURE0+a-1;if(k!==o)J.activeTexture(o),k=o}function b0(o,_0,H0){if(H0===void 0)if(k===null)H0=J.TEXTURE0+a-1;else H0=k;let C0=A[H0];if(C0===void 0)C0={type:void 0,texture:void 0},A[H0]=C0;if(C0.type!==o||C0.texture!==_0){if(k!==H0)J.activeTexture(H0),k=H0;J.bindTexture(o,_0||r[o]),C0.type=o,C0.texture=_0}}function M0(){let o=A[k];if(o!==void 0&&o.type!==void 0)J.bindTexture(o.type,null),o.type=void 0,o.texture=void 0}function j0(){try{J.compressedTexImage2D(...arguments)}catch(o){n0("WebGLState:",o)}}function C(){try{J.compressedTexImage3D(...arguments)}catch(o){n0("WebGLState:",o)}}function B(){try{J.texSubImage2D(...arguments)}catch(o){n0("WebGLState:",o)}}function u(){try{J.texSubImage3D(...arguments)}catch(o){n0("WebGLState:",o)}}function Q0(){try{J.compressedTexSubImage2D(...arguments)}catch(o){n0("WebGLState:",o)}}function D0(){try{J.compressedTexSubImage3D(...arguments)}catch(o){n0("WebGLState:",o)}}function R0(){try{J.texStorage2D(...arguments)}catch(o){n0("WebGLState:",o)}}function B0(){try{J.texStorage3D(...arguments)}catch(o){n0("WebGLState:",o)}}function W0(){try{J.texImage2D(...arguments)}catch(o){n0("WebGLState:",o)}}function U0(){try{J.texImage3D(...arguments)}catch(o){n0("WebGLState:",o)}}function f0(o){if(E[o]!==void 0)return E[o];else return J.getParameter(o)}function m0(o,_0){if(E[o]!==_0)J.pixelStorei(o,_0),E[o]=_0}function A0(o){if($0.equals(o)===!1)J.scissor(o.x,o.y,o.z,o.w),$0.copy(o)}function V0(o){if(F0.equals(o)===!1)J.viewport(o.x,o.y,o.z,o.w),F0.copy(o)}function u0(o,_0){let H0=Y.get(_0);if(H0===void 0)H0=new WeakMap,Y.set(_0,H0);let C0=H0.get(o);if(C0===void 0)C0=J.getUniformBlockIndex(_0,o.name),H0.set(o,C0)}function d0(o,_0){let C0=Y.get(_0).get(o);if(F.get(_0)!==C0)J.uniformBlockBinding(_0,C0,o.__bindingPointIndex),F.set(_0,C0)}function KJ(){J.disable(J.BLEND),J.disable(J.CULL_FACE),J.disable(J.DEPTH_TEST),J.disable(J.POLYGON_OFFSET_FILL),J.disable(J.SCISSOR_TEST),J.disable(J.STENCIL_TEST),J.disable(J.SAMPLE_ALPHA_TO_COVERAGE),J.blendEquation(J.FUNC_ADD),J.blendFunc(J.ONE,J.ZERO),J.blendFuncSeparate(J.ONE,J.ZERO,J.ONE,J.ZERO),J.blendColor(0,0,0,0),J.colorMask(!0,!0,!0,!0),J.clearColor(0,0,0,0),J.depthMask(!0),J.depthFunc(J.LESS),W.setReversed(!1),J.clearDepth(1),J.stencilMask(4294967295),J.stencilFunc(J.ALWAYS,0,4294967295),J.stencilOp(J.KEEP,J.KEEP,J.KEEP),J.clearStencil(0),J.cullFace(J.BACK),J.frontFace(J.CCW),J.polygonOffset(0,0),J.activeTexture(J.TEXTURE0),J.bindFramebuffer(J.FRAMEBUFFER,null),J.bindFramebuffer(J.DRAW_FRAMEBUFFER,null),J.bindFramebuffer(J.READ_FRAMEBUFFER,null),J.useProgram(null),J.lineWidth(1),J.scissor(0,0,J.canvas.width,J.canvas.height),J.viewport(0,0,J.canvas.width,J.canvas.height),J.pixelStorei(J.PACK_ALIGNMENT,4),J.pixelStorei(J.UNPACK_ALIGNMENT,4),J.pixelStorei(J.UNPACK_FLIP_Y_WEBGL,!1),J.pixelStorei(J.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),J.pixelStorei(J.UNPACK_COLORSPACE_CONVERSION_WEBGL,J.BROWSER_DEFAULT_WEBGL),J.pixelStorei(J.PACK_ROW_LENGTH,0),J.pixelStorei(J.PACK_SKIP_PIXELS,0),J.pixelStorei(J.PACK_SKIP_ROWS,0),J.pixelStorei(J.UNPACK_ROW_LENGTH,0),J.pixelStorei(J.UNPACK_IMAGE_HEIGHT,0),J.pixelStorei(J.UNPACK_SKIP_PIXELS,0),J.pixelStorei(J.UNPACK_SKIP_ROWS,0),J.pixelStorei(J.UNPACK_SKIP_IMAGES,0),X={},E={},k=null,A={},U={},D=new WeakMap,q=[],M=null,L=!1,O=null,z=null,T=null,P=null,w=null,v=null,h=null,N=new i0(0,0,0),R=0,g=!1,f=null,b=null,x=null,j=null,m=null,$0.set(0,0,J.canvas.width,J.canvas.height),F0.set(0,0,J.canvas.width,J.canvas.height),K.reset(),W.reset(),H.reset()}return{buffers:{color:K,depth:W,stencil:H},enable:K0,disable:I0,bindFramebuffer:v0,drawBuffers:k0,useProgram:a0,setBlending:L0,setMaterial:I,setFlipSided:d,setCullFace:t,setLineWidth:G0,setPolygonOffset:N0,setScissorTest:E0,activeTexture:y,bindTexture:b0,unbindTexture:M0,compressedTexImage2D:j0,compressedTexImage3D:C,texImage2D:W0,texImage3D:U0,pixelStorei:m0,getParameter:f0,updateUBOMapping:u0,uniformBlockBinding:d0,texStorage2D:R0,texStorage3D:B0,texSubImage2D:B,texSubImage3D:u,compressedTexSubImage2D:Q0,compressedTexSubImage3D:D0,scissor:A0,viewport:V0,reset:KJ}}function _5(J,Q,$,Z,G,K,W){let H=Q.has("WEBGL_multisampled_render_to_texture")?Q.get("WEBGL_multisampled_render_to_texture"):null,F=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),Y=new P0,X=new WeakMap,E=new Set,U,D=new WeakMap,q=!1;try{q=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch(C){}function M(C,B){return q?new OffscreenCanvas(C,B):R9("canvas")}function L(C,B,u){let Q0=1,D0=j0(C);if(D0.width>u||D0.height>u)Q0=u/Math.max(D0.width,D0.height);if(Q0<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){let R0=Math.floor(Q0*D0.width),B0=Math.floor(Q0*D0.height);if(U===void 0)U=M(R0,B0);let W0=B?M(R0,B0):U;return W0.width=R0,W0.height=B0,W0.getContext("2d").drawImage(C,0,0,R0,B0),c0("WebGLRenderer: Texture has been resized from ("+D0.width+"x"+D0.height+") to ("+R0+"x"+B0+")."),W0}else{if("data"in C)c0("WebGLRenderer: Image in DataTexture is too big ("+D0.width+"x"+D0.height+").");return C}return C}function O(C){return C.generateMipmaps}function z(C){J.generateMipmap(C)}function T(C){if(C.isWebGLCubeRenderTarget)return J.TEXTURE_CUBE_MAP;if(C.isWebGL3DRenderTarget)return J.TEXTURE_3D;if(C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture)return J.TEXTURE_2D_ARRAY;return J.TEXTURE_2D}function P(C,B,u,Q0,D0,R0=!1){if(C!==null){if(J[C]!==void 0)return J[C];c0("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let B0;if(Q0){if(B0=Q.get("EXT_texture_norm16"),!B0)c0("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension")}let W0=B;if(B===J.RED){if(u===J.FLOAT)W0=J.R32F;if(u===J.HALF_FLOAT)W0=J.R16F;if(u===J.UNSIGNED_BYTE)W0=J.R8;if(u===J.UNSIGNED_SHORT&&B0)W0=B0.R16_EXT;if(u===J.SHORT&&B0)W0=B0.R16_SNORM_EXT}if(B===J.RED_INTEGER){if(u===J.UNSIGNED_BYTE)W0=J.R8UI;if(u===J.UNSIGNED_SHORT)W0=J.R16UI;if(u===J.UNSIGNED_INT)W0=J.R32UI;if(u===J.BYTE)W0=J.R8I;if(u===J.SHORT)W0=J.R16I;if(u===J.INT)W0=J.R32I}if(B===J.RG){if(u===J.FLOAT)W0=J.RG32F;if(u===J.HALF_FLOAT)W0=J.RG16F;if(u===J.UNSIGNED_BYTE)W0=J.RG8;if(u===J.UNSIGNED_SHORT&&B0)W0=B0.RG16_EXT;if(u===J.SHORT&&B0)W0=B0.RG16_SNORM_EXT}if(B===J.RG_INTEGER){if(u===J.UNSIGNED_BYTE)W0=J.RG8UI;if(u===J.UNSIGNED_SHORT)W0=J.RG16UI;if(u===J.UNSIGNED_INT)W0=J.RG32UI;if(u===J.BYTE)W0=J.RG8I;if(u===J.SHORT)W0=J.RG16I;if(u===J.INT)W0=J.RG32I}if(B===J.RGB_INTEGER){if(u===J.UNSIGNED_BYTE)W0=J.RGB8UI;if(u===J.UNSIGNED_SHORT)W0=J.RGB16UI;if(u===J.UNSIGNED_INT)W0=J.RGB32UI;if(u===J.BYTE)W0=J.RGB8I;if(u===J.SHORT)W0=J.RGB16I;if(u===J.INT)W0=J.RGB32I}if(B===J.RGBA_INTEGER){if(u===J.UNSIGNED_BYTE)W0=J.RGBA8UI;if(u===J.UNSIGNED_SHORT)W0=J.RGBA16UI;if(u===J.UNSIGNED_INT)W0=J.RGBA32UI;if(u===J.BYTE)W0=J.RGBA8I;if(u===J.SHORT)W0=J.RGBA16I;if(u===J.INT)W0=J.RGBA32I}if(B===J.RGB){if(u===J.UNSIGNED_SHORT&&B0)W0=B0.RGB16_EXT;if(u===J.SHORT&&B0)W0=B0.RGB16_SNORM_EXT;if(u===J.UNSIGNED_INT_5_9_9_9_REV)W0=J.RGB9_E5;if(u===J.UNSIGNED_INT_10F_11F_11F_REV)W0=J.R11F_G11F_B10F}if(B===J.RGBA){let U0=R0?c6:$J.getTransfer(D0);if(u===J.FLOAT)W0=J.RGBA32F;if(u===J.HALF_FLOAT)W0=J.RGBA16F;if(u===J.UNSIGNED_BYTE)W0=U0===DJ?J.SRGB8_ALPHA8:J.RGBA8;if(u===J.UNSIGNED_SHORT&&B0)W0=B0.RGBA16_EXT;if(u===J.SHORT&&B0)W0=B0.RGBA16_SNORM_EXT;if(u===J.UNSIGNED_SHORT_4_4_4_4)W0=J.RGBA4;if(u===J.UNSIGNED_SHORT_5_5_5_1)W0=J.RGB5_A1}if(W0===J.R16F||W0===J.R32F||W0===J.RG16F||W0===J.RG32F||W0===J.RGBA16F||W0===J.RGBA32F)Q.get("EXT_color_buffer_float");return W0}function w(C,B){let u;if(C){if(B===null||B===dQ||B===s$)u=J.DEPTH24_STENCIL8;else if(B===wQ)u=J.DEPTH32F_STENCIL8;else if(B===z9)u=J.DEPTH24_STENCIL8,c0("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")}else if(B===null||B===dQ||B===s$)u=J.DEPTH_COMPONENT24;else if(B===wQ)u=J.DEPTH_COMPONENT32F;else if(B===z9)u=J.DEPTH_COMPONENT16;return u}function v(C,B){if(O(C)===!0||C.isFramebufferTexture&&C.minFilter!==uQ&&C.minFilter!==lJ)return Math.log2(Math.max(B.width,B.height))+1;else if(C.mipmaps!==void 0&&C.mipmaps.length>0)return C.mipmaps.length;else if(C.isCompressedTexture&&Array.isArray(C.image))return B.mipmaps.length;else return 1}function h(C){let B=C.target;if(B.removeEventListener("dispose",h),R(B),B.isVideoTexture)X.delete(B);if(B.isHTMLTexture)E.delete(B)}function N(C){let B=C.target;B.removeEventListener("dispose",N),f(B)}function R(C){let B=Z.get(C);if(B.__webglInit===void 0)return;let u=C.source,Q0=D.get(u);if(Q0){let D0=Q0[B.__cacheKey];if(D0.usedTimes--,D0.usedTimes===0)g(C);if(Object.keys(Q0).length===0)D.delete(u)}Z.remove(C)}function g(C){let B=Z.get(C);J.deleteTexture(B.__webglTexture);let u=C.source,Q0=D.get(u);delete Q0[B.__cacheKey],W.memory.textures--}function f(C){let B=Z.get(C);if(C.depthTexture)C.depthTexture.dispose(),Z.remove(C.depthTexture);if(C.isWebGLCubeRenderTarget)for(let Q0=0;Q0<6;Q0++){if(Array.isArray(B.__webglFramebuffer[Q0]))for(let D0=0;D0<B.__webglFramebuffer[Q0].length;D0++)J.deleteFramebuffer(B.__webglFramebuffer[Q0][D0]);else J.deleteFramebuffer(B.__webglFramebuffer[Q0]);if(B.__webglDepthbuffer)J.deleteRenderbuffer(B.__webglDepthbuffer[Q0])}else{if(Array.isArray(B.__webglFramebuffer))for(let Q0=0;Q0<B.__webglFramebuffer.length;Q0++)J.deleteFramebuffer(B.__webglFramebuffer[Q0]);else J.deleteFramebuffer(B.__webglFramebuffer);if(B.__webglDepthbuffer)J.deleteRenderbuffer(B.__webglDepthbuffer);if(B.__webglMultisampledFramebuffer)J.deleteFramebuffer(B.__webglMultisampledFramebuffer);if(B.__webglColorRenderbuffer){for(let Q0=0;Q0<B.__webglColorRenderbuffer.length;Q0++)if(B.__webglColorRenderbuffer[Q0])J.deleteRenderbuffer(B.__webglColorRenderbuffer[Q0])}if(B.__webglDepthRenderbuffer)J.deleteRenderbuffer(B.__webglDepthRenderbuffer)}let u=C.textures;for(let Q0=0,D0=u.length;Q0<D0;Q0++){let R0=Z.get(u[Q0]);if(R0.__webglTexture)J.deleteTexture(R0.__webglTexture),W.memory.textures--;Z.remove(u[Q0])}Z.remove(C)}let b=0;function x(){b=0}function j(){return b}function m(C){b=C}function a(){let C=b;if(C>=G.maxTextures)c0("WebGLTextures: Trying to use "+(C+1)+" texture units while this GPU supports only "+G.maxTextures);return b+=1,C}function c(C){let B=[];return B.push(C.wrapS),B.push(C.wrapT),B.push(C.wrapR||0),B.push(C.magFilter),B.push(C.minFilter),B.push(C.anisotropy),B.push(C.internalFormat),B.push(C.format),B.push(C.type),B.push(C.generateMipmaps),B.push(C.premultiplyAlpha),B.push(C.flipY),B.push(C.unpackAlignment),B.push(C.colorSpace),B.join()}function p(C,B){let u=Z.get(C);if(C.isVideoTexture)b0(C);if(C.isRenderTargetTexture===!1&&C.isExternalTexture!==!0&&C.version>0&&u.__version!==C.version){let Q0=C.image;if(Q0===null)c0("WebGLRenderer: Texture marked for update but no image data found.");else if(Q0.complete===!1)c0("WebGLRenderer: Texture marked for update but image is incomplete");else{I0(u,C,B);return}}else if(C.isExternalTexture)u.__webglTexture=C.sourceTexture?C.sourceTexture:null;$.bindTexture(J.TEXTURE_2D,u.__webglTexture,J.TEXTURE0+B)}function V(C,B){let u=Z.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&u.__version!==C.version){I0(u,C,B);return}else if(C.isExternalTexture)u.__webglTexture=C.sourceTexture?C.sourceTexture:null;$.bindTexture(J.TEXTURE_2D_ARRAY,u.__webglTexture,J.TEXTURE0+B)}function k(C,B){let u=Z.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&u.__version!==C.version){I0(u,C,B);return}$.bindTexture(J.TEXTURE_3D,u.__webglTexture,J.TEXTURE0+B)}function A(C,B){let u=Z.get(C);if(C.isCubeDepthTexture!==!0&&C.version>0&&u.__version!==C.version){v0(u,C,B);return}$.bindTexture(J.TEXTURE_CUBE_MAP,u.__webglTexture,J.TEXTURE0+B)}let S={[TK]:J.REPEAT,[I8]:J.CLAMP_TO_EDGE,[wK]:J.MIRRORED_REPEAT},l={[uQ]:J.NEAREST,[SK]:J.NEAREST_MIPMAP_NEAREST,[A9]:J.NEAREST_MIPMAP_LINEAR,[lJ]:J.LINEAR,[_8]:J.LINEAR_MIPMAP_NEAREST,[Z$]:J.LINEAR_MIPMAP_LINEAR},$0={[pK]:J.NEVER,[cK]:J.ALWAYS,[lK]:J.LESS,[v8]:J.LEQUAL,[mK]:J.EQUAL,[f8]:J.GEQUAL,[uK]:J.GREATER,[dK]:J.NOTEQUAL};function F0(C,B){if(B.type===wQ&&Q.has("OES_texture_float_linear")===!1&&(B.magFilter===lJ||B.magFilter===_8||B.magFilter===A9||B.magFilter===Z$||B.minFilter===lJ||B.minFilter===_8||B.minFilter===A9||B.minFilter===Z$))c0("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device.");if(J.texParameteri(C,J.TEXTURE_WRAP_S,S[B.wrapS]),J.texParameteri(C,J.TEXTURE_WRAP_T,S[B.wrapT]),C===J.TEXTURE_3D||C===J.TEXTURE_2D_ARRAY)J.texParameteri(C,J.TEXTURE_WRAP_R,S[B.wrapR]);if(J.texParameteri(C,J.TEXTURE_MAG_FILTER,l[B.magFilter]),J.texParameteri(C,J.TEXTURE_MIN_FILTER,l[B.minFilter]),B.compareFunction)J.texParameteri(C,J.TEXTURE_COMPARE_MODE,J.COMPARE_REF_TO_TEXTURE),J.texParameteri(C,J.TEXTURE_COMPARE_FUNC,$0[B.compareFunction]);if(Q.has("EXT_texture_filter_anisotropic")===!0){if(B.magFilter===uQ)return;if(B.minFilter!==A9&&B.minFilter!==Z$)return;if(B.type===wQ&&Q.has("OES_texture_float_linear")===!1)return;if(B.anisotropy>1||Z.get(B).__currentAnisotropy){let u=Q.get("EXT_texture_filter_anisotropic");J.texParameterf(C,u.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(B.anisotropy,G.getMaxAnisotropy())),Z.get(B).__currentAnisotropy=B.anisotropy}}}function s(C,B){let u=!1;if(C.__webglInit===void 0)C.__webglInit=!0,B.addEventListener("dispose",h);let Q0=B.source,D0=D.get(Q0);if(D0===void 0)D0={},D.set(Q0,D0);let R0=c(B);if(R0!==C.__cacheKey){if(D0[R0]===void 0)D0[R0]={texture:J.createTexture(),usedTimes:0},W.memory.textures++,u=!0;D0[R0].usedTimes++;let B0=D0[C.__cacheKey];if(B0!==void 0){if(D0[C.__cacheKey].usedTimes--,B0.usedTimes===0)g(B)}C.__cacheKey=R0,C.__webglTexture=D0[R0].texture}return u}function r(C,B,u){return Math.floor(Math.floor(C/u)/B)}function K0(C,B,u,Q0){let R0=C.updateRanges;if(R0.length===0)$.texSubImage2D(J.TEXTURE_2D,0,0,0,B.width,B.height,u,Q0,B.data);else{R0.sort((m0,A0)=>m0.start-A0.start);let B0=0;for(let m0=1;m0<R0.length;m0++){let A0=R0[B0],V0=R0[m0],u0=A0.start+A0.count,d0=r(V0.start,B.width,4),KJ=r(A0.start,B.width,4);if(V0.start<=u0+1&&d0===KJ&&r(V0.start+V0.count-1,B.width,4)===d0)A0.count=Math.max(A0.count,V0.start+V0.count-A0.start);else++B0,R0[B0]=V0}R0.length=B0+1;let W0=$.getParameter(J.UNPACK_ROW_LENGTH),U0=$.getParameter(J.UNPACK_SKIP_PIXELS),f0=$.getParameter(J.UNPACK_SKIP_ROWS);$.pixelStorei(J.UNPACK_ROW_LENGTH,B.width);for(let m0=0,A0=R0.length;m0<A0;m0++){let V0=R0[m0],u0=Math.floor(V0.start/4),d0=Math.ceil(V0.count/4),KJ=u0%B.width,o=Math.floor(u0/B.width),_0=d0,H0=1;$.pixelStorei(J.UNPACK_SKIP_PIXELS,KJ),$.pixelStorei(J.UNPACK_SKIP_ROWS,o),$.texSubImage2D(J.TEXTURE_2D,0,KJ,o,_0,1,u,Q0,B.data)}C.clearUpdateRanges(),$.pixelStorei(J.UNPACK_ROW_LENGTH,W0),$.pixelStorei(J.UNPACK_SKIP_PIXELS,U0),$.pixelStorei(J.UNPACK_SKIP_ROWS,f0)}}function I0(C,B,u){let Q0=J.TEXTURE_2D;if(B.isDataArrayTexture||B.isCompressedArrayTexture)Q0=J.TEXTURE_2D_ARRAY;if(B.isData3DTexture)Q0=J.TEXTURE_3D;let D0=s(C,B),R0=B.source;$.bindTexture(Q0,C.__webglTexture,J.TEXTURE0+u);let B0=Z.get(R0);if(R0.version!==B0.__version||D0===!0){if($.activeTexture(J.TEXTURE0+u),(typeof ImageBitmap<"u"&&B.image instanceof ImageBitmap)===!1){let H0=$J.getPrimaries($J.workingColorSpace),C0=B.colorSpace===H$?null:$J.getPrimaries(B.colorSpace),y0=B.colorSpace===H$||H0===C0?J.NONE:J.BROWSER_DEFAULT_WEBGL;$.pixelStorei(J.UNPACK_FLIP_Y_WEBGL,B.flipY),$.pixelStorei(J.UNPACK_PREMULTIPLY_ALPHA_WEBGL,B.premultiplyAlpha),$.pixelStorei(J.UNPACK_COLORSPACE_CONVERSION_WEBGL,y0)}$.pixelStorei(J.UNPACK_ALIGNMENT,B.unpackAlignment);let U0=L(B.image,!1,G.maxTextureSize);U0=M0(B,U0);let f0=K.convert(B.format,B.colorSpace),m0=K.convert(B.type),A0=P(B.internalFormat,f0,m0,B.normalized,B.colorSpace,B.isVideoTexture);F0(Q0,B);let V0,u0=B.mipmaps,d0=B.isVideoTexture!==!0,KJ=B0.__version===void 0||D0===!0,o=R0.dataReady,_0=v(B,U0);if(B.isDepthTexture){if(A0=w(B.format===K$,B.type),KJ)if(d0)$.texStorage2D(J.TEXTURE_2D,1,A0,U0.width,U0.height);else $.texImage2D(J.TEXTURE_2D,0,A0,U0.width,U0.height,0,f0,m0,null)}else if(B.isDataTexture)if(u0.length>0){if(d0&&KJ)$.texStorage2D(J.TEXTURE_2D,_0,A0,u0[0].width,u0[0].height);for(let H0=0,C0=u0.length;H0<C0;H0++)if(V0=u0[H0],d0){if(o)$.texSubImage2D(J.TEXTURE_2D,H0,0,0,V0.width,V0.height,f0,m0,V0.data)}else $.texImage2D(J.TEXTURE_2D,H0,A0,V0.width,V0.height,0,f0,m0,V0.data);B.generateMipmaps=!1}else if(d0){if(KJ)$.texStorage2D(J.TEXTURE_2D,_0,A0,U0.width,U0.height);if(o)K0(B,U0,f0,m0)}else $.texImage2D(J.TEXTURE_2D,0,A0,U0.width,U0.height,0,f0,m0,U0.data);else if(B.isCompressedTexture)if(B.isCompressedArrayTexture){if(d0&&KJ)$.texStorage3D(J.TEXTURE_2D_ARRAY,_0,A0,u0[0].width,u0[0].height,U0.depth);for(let H0=0,C0=u0.length;H0<C0;H0++)if(V0=u0[H0],B.format!==qQ)if(f0!==null)if(d0){if(o)if(B.layerUpdates.size>0){let y0=I7(V0.width,V0.height,B.format,B.type);for(let O0 of B.layerUpdates){let T0=V0.data.subarray(O0*y0/V0.data.BYTES_PER_ELEMENT,(O0+1)*y0/V0.data.BYTES_PER_ELEMENT);$.compressedTexSubImage3D(J.TEXTURE_2D_ARRAY,H0,0,0,O0,V0.width,V0.height,1,f0,T0)}}else $.compressedTexSubImage3D(J.TEXTURE_2D_ARRAY,H0,0,0,0,V0.width,V0.height,U0.depth,f0,V0.data)}else $.compressedTexImage3D(J.TEXTURE_2D_ARRAY,H0,A0,V0.width,V0.height,U0.depth,0,V0.data,0,0);else c0("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else if(d0){if(o)$.texSubImage3D(J.TEXTURE_2D_ARRAY,H0,0,0,0,V0.width,V0.height,U0.depth,f0,m0,V0.data)}else $.texImage3D(J.TEXTURE_2D_ARRAY,H0,A0,V0.width,V0.height,U0.depth,0,f0,m0,V0.data);if(B.layerUpdates.size>0)B.clearLayerUpdates()}else{if(d0&&KJ)$.texStorage2D(J.TEXTURE_2D,_0,A0,u0[0].width,u0[0].height);for(let H0=0,C0=u0.length;H0<C0;H0++)if(V0=u0[H0],B.format!==qQ)if(f0!==null)if(d0){if(o)$.compressedTexSubImage2D(J.TEXTURE_2D,H0,0,0,V0.width,V0.height,f0,V0.data)}else $.compressedTexImage2D(J.TEXTURE_2D,H0,A0,V0.width,V0.height,0,V0.data);else c0("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else if(d0){if(o)$.texSubImage2D(J.TEXTURE_2D,H0,0,0,V0.width,V0.height,f0,m0,V0.data)}else $.texImage2D(J.TEXTURE_2D,H0,A0,V0.width,V0.height,0,f0,m0,V0.data)}else if(B.isDataArrayTexture)if(d0){if(KJ)$.texStorage3D(J.TEXTURE_2D_ARRAY,_0,A0,U0.width,U0.height,U0.depth);if(o)if(B.layerUpdates.size>0){let H0=I7(U0.width,U0.height,B.format,B.type);for(let C0 of B.layerUpdates){let y0=U0.data.subarray(C0*H0/U0.data.BYTES_PER_ELEMENT,(C0+1)*H0/U0.data.BYTES_PER_ELEMENT);$.texSubImage3D(J.TEXTURE_2D_ARRAY,0,0,0,C0,U0.width,U0.height,1,f0,m0,y0)}B.clearLayerUpdates()}else $.texSubImage3D(J.TEXTURE_2D_ARRAY,0,0,0,0,U0.width,U0.height,U0.depth,f0,m0,U0.data)}else $.texImage3D(J.TEXTURE_2D_ARRAY,0,A0,U0.width,U0.height,U0.depth,0,f0,m0,U0.data);else if(B.isData3DTexture)if(d0){if(KJ)$.texStorage3D(J.TEXTURE_3D,_0,A0,U0.width,U0.height,U0.depth);if(o)$.texSubImage3D(J.TEXTURE_3D,0,0,0,0,U0.width,U0.height,U0.depth,f0,m0,U0.data)}else $.texImage3D(J.TEXTURE_3D,0,A0,U0.width,U0.height,U0.depth,0,f0,m0,U0.data);else if(B.isFramebufferTexture){if(KJ)if(d0)$.texStorage2D(J.TEXTURE_2D,_0,A0,U0.width,U0.height);else{let{width:H0,height:C0}=U0;for(let y0=0;y0<_0;y0++)$.texImage2D(J.TEXTURE_2D,y0,A0,H0,C0,0,f0,m0,null),H0>>=1,C0>>=1}}else if(B.isHTMLTexture){if("texElementImage2D"in J){let H0=J.canvas;if(!H0.hasAttribute("layoutsubtree"))H0.setAttribute("layoutsubtree","true");if(U0.parentNode!==H0){H0.appendChild(U0),E.add(B),H0.onpaint=(C0)=>{let y0=C0.changedElements;for(let O0 of E)if(y0.includes(O0.image))O0.needsUpdate=!0},H0.requestPaint();return}if(J.texElementImage2D.length===3)J.texElementImage2D(J.TEXTURE_2D,J.RGBA8,U0);else{let{RGBA:y0,RGBA:O0,UNSIGNED_BYTE:T0}=J;J.texElementImage2D(J.TEXTURE_2D,0,y0,O0,T0,U0)}J.texParameteri(J.TEXTURE_2D,J.TEXTURE_MIN_FILTER,J.LINEAR),J.texParameteri(J.TEXTURE_2D,J.TEXTURE_WRAP_S,J.CLAMP_TO_EDGE),J.texParameteri(J.TEXTURE_2D,J.TEXTURE_WRAP_T,J.CLAMP_TO_EDGE)}}else if(u0.length>0){if(d0&&KJ){let H0=j0(u0[0]);$.texStorage2D(J.TEXTURE_2D,_0,A0,H0.width,H0.height)}for(let H0=0,C0=u0.length;H0<C0;H0++)if(V0=u0[H0],d0){if(o)$.texSubImage2D(J.TEXTURE_2D,H0,0,0,f0,m0,V0)}else $.texImage2D(J.TEXTURE_2D,H0,A0,f0,m0,V0);B.generateMipmaps=!1}else if(d0){if(KJ){let H0=j0(U0);$.texStorage2D(J.TEXTURE_2D,_0,A0,H0.width,H0.height)}if(o)$.texSubImage2D(J.TEXTURE_2D,0,0,0,f0,m0,U0)}else $.texImage2D(J.TEXTURE_2D,0,A0,f0,m0,U0);if(O(B))z(Q0);if(B0.__version=R0.version,B.onUpdate)B.onUpdate(B)}C.__version=B.version}function v0(C,B,u){if(B.image.length!==6)return;let Q0=s(C,B),D0=B.source;$.bindTexture(J.TEXTURE_CUBE_MAP,C.__webglTexture,J.TEXTURE0+u);let R0=Z.get(D0);if(D0.version!==R0.__version||Q0===!0){$.activeTexture(J.TEXTURE0+u);let B0=$J.getPrimaries($J.workingColorSpace),W0=B.colorSpace===H$?null:$J.getPrimaries(B.colorSpace),U0=B.colorSpace===H$||B0===W0?J.NONE:J.BROWSER_DEFAULT_WEBGL;$.pixelStorei(J.UNPACK_FLIP_Y_WEBGL,B.flipY),$.pixelStorei(J.UNPACK_PREMULTIPLY_ALPHA_WEBGL,B.premultiplyAlpha),$.pixelStorei(J.UNPACK_ALIGNMENT,B.unpackAlignment),$.pixelStorei(J.UNPACK_COLORSPACE_CONVERSION_WEBGL,U0);let f0=B.isCompressedTexture||B.image[0].isCompressedTexture,m0=B.image[0]&&B.image[0].isDataTexture,A0=[];for(let O0=0;O0<6;O0++){if(!f0&&!m0)A0[O0]=L(B.image[O0],!0,G.maxCubemapSize);else A0[O0]=m0?B.image[O0].image:B.image[O0];A0[O0]=M0(B,A0[O0])}let V0=A0[0],u0=K.convert(B.format,B.colorSpace),d0=K.convert(B.type),KJ=P(B.internalFormat,u0,d0,B.normalized,B.colorSpace),o=B.isVideoTexture!==!0,_0=R0.__version===void 0||Q0===!0,H0=D0.dataReady,C0=v(B,V0);F0(J.TEXTURE_CUBE_MAP,B);let y0;if(f0){if(o&&_0)$.texStorage2D(J.TEXTURE_CUBE_MAP,C0,KJ,V0.width,V0.height);for(let O0=0;O0<6;O0++){y0=A0[O0].mipmaps;for(let T0=0;T0<y0.length;T0++){let o0=y0[T0];if(B.format!==qQ)if(u0!==null)if(o){if(H0)$.compressedTexSubImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+O0,T0,0,0,o0.width,o0.height,u0,o0.data)}else $.compressedTexImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+O0,T0,KJ,o0.width,o0.height,0,o0.data);else c0("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()");else if(o){if(H0)$.texSubImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+O0,T0,0,0,o0.width,o0.height,u0,d0,o0.data)}else $.texImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+O0,T0,KJ,o0.width,o0.height,0,u0,d0,o0.data)}}}else{if(y0=B.mipmaps,o&&_0){if(y0.length>0)C0++;let O0=j0(A0[0]);$.texStorage2D(J.TEXTURE_CUBE_MAP,C0,KJ,O0.width,O0.height)}for(let O0=0;O0<6;O0++)if(m0){if(o){if(H0)$.texSubImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+O0,0,0,0,A0[O0].width,A0[O0].height,u0,d0,A0[O0].data)}else $.texImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+O0,0,KJ,A0[O0].width,A0[O0].height,0,u0,d0,A0[O0].data);for(let T0=0;T0<y0.length;T0++){let LJ=y0[T0].image[O0].image;if(o){if(H0)$.texSubImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+O0,T0+1,0,0,LJ.width,LJ.height,u0,d0,LJ.data)}else $.texImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+O0,T0+1,KJ,LJ.width,LJ.height,0,u0,d0,LJ.data)}}else{if(o){if(H0)$.texSubImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+O0,0,0,0,u0,d0,A0[O0])}else $.texImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+O0,0,KJ,u0,d0,A0[O0]);for(let T0=0;T0<y0.length;T0++){let o0=y0[T0];if(o){if(H0)$.texSubImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+O0,T0+1,0,0,u0,d0,o0.image[O0])}else $.texImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+O0,T0+1,KJ,u0,d0,o0.image[O0])}}}if(O(B))z(J.TEXTURE_CUBE_MAP);if(R0.__version=D0.version,B.onUpdate)B.onUpdate(B)}C.__version=B.version}function k0(C,B,u,Q0,D0,R0){let B0=K.convert(u.format,u.colorSpace),W0=K.convert(u.type),U0=P(u.internalFormat,B0,W0,u.normalized,u.colorSpace),f0=Z.get(B),m0=Z.get(u);if(m0.__renderTarget=B,!f0.__hasExternalTextures){let A0=Math.max(1,B.width>>R0),V0=Math.max(1,B.height>>R0);if(D0===J.TEXTURE_3D||D0===J.TEXTURE_2D_ARRAY)$.texImage3D(D0,R0,U0,A0,V0,B.depth,0,B0,W0,null);else $.texImage2D(D0,R0,U0,A0,V0,0,B0,W0,null)}if($.bindFramebuffer(J.FRAMEBUFFER,C),y(B))H.framebufferTexture2DMultisampleEXT(J.FRAMEBUFFER,Q0,D0,m0.__webglTexture,0,E0(B));else if(D0===J.TEXTURE_2D||D0>=J.TEXTURE_CUBE_MAP_POSITIVE_X&&D0<=J.TEXTURE_CUBE_MAP_NEGATIVE_Z)J.framebufferTexture2D(J.FRAMEBUFFER,Q0,D0,m0.__webglTexture,R0);$.bindFramebuffer(J.FRAMEBUFFER,null)}function a0(C,B,u){if(J.bindRenderbuffer(J.RENDERBUFFER,C),B.depthBuffer){let Q0=B.depthTexture,D0=Q0&&Q0.isDepthTexture?Q0.type:null,R0=w(B.stencilBuffer,D0),B0=B.stencilBuffer?J.DEPTH_STENCIL_ATTACHMENT:J.DEPTH_ATTACHMENT;if(y(B))H.renderbufferStorageMultisampleEXT(J.RENDERBUFFER,E0(B),R0,B.width,B.height);else if(u)J.renderbufferStorageMultisample(J.RENDERBUFFER,E0(B),R0,B.width,B.height);else J.renderbufferStorage(J.RENDERBUFFER,R0,B.width,B.height);J.framebufferRenderbuffer(J.FRAMEBUFFER,B0,J.RENDERBUFFER,C)}else{let Q0=B.textures;for(let D0=0;D0<Q0.length;D0++){let R0=Q0[D0],B0=K.convert(R0.format,R0.colorSpace),W0=K.convert(R0.type),U0=P(R0.internalFormat,B0,W0,R0.normalized,R0.colorSpace);if(y(B))H.renderbufferStorageMultisampleEXT(J.RENDERBUFFER,E0(B),U0,B.width,B.height);else if(u)J.renderbufferStorageMultisample(J.RENDERBUFFER,E0(B),U0,B.width,B.height);else J.renderbufferStorage(J.RENDERBUFFER,U0,B.width,B.height)}}J.bindRenderbuffer(J.RENDERBUFFER,null)}function Y0(C,B,u){let Q0=B.isWebGLCubeRenderTarget===!0;if($.bindFramebuffer(J.FRAMEBUFFER,C),!(B.depthTexture&&B.depthTexture.isDepthTexture))throw Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let D0=Z.get(B.depthTexture);if(D0.__renderTarget=B,!D0.__webglTexture||B.depthTexture.image.width!==B.width||B.depthTexture.image.height!==B.height)B.depthTexture.image.width=B.width,B.depthTexture.image.height=B.height,B.depthTexture.needsUpdate=!0;if(Q0){if(D0.__webglInit===void 0)D0.__webglInit=!0,B.depthTexture.addEventListener("dispose",h);if(D0.__webglTexture===void 0){D0.__webglTexture=J.createTexture(),$.bindTexture(J.TEXTURE_CUBE_MAP,D0.__webglTexture),F0(J.TEXTURE_CUBE_MAP,B.depthTexture);let f0=K.convert(B.depthTexture.format),m0=K.convert(B.depthTexture.type),A0;if(B.depthTexture.format===G$)A0=J.DEPTH_COMPONENT24;else if(B.depthTexture.format===K$)A0=J.DEPTH24_STENCIL8;for(let V0=0;V0<6;V0++)J.texImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+V0,0,A0,B.width,B.height,0,f0,m0,null)}}else p(B.depthTexture,0);let R0=D0.__webglTexture,B0=E0(B),W0=Q0?J.TEXTURE_CUBE_MAP_POSITIVE_X+u:J.TEXTURE_2D,U0=B.depthTexture.format===K$?J.DEPTH_STENCIL_ATTACHMENT:J.DEPTH_ATTACHMENT;if(B.depthTexture.format===G$)if(y(B))H.framebufferTexture2DMultisampleEXT(J.FRAMEBUFFER,U0,W0,R0,0,B0);else J.framebufferTexture2D(J.FRAMEBUFFER,U0,W0,R0,0);else if(B.depthTexture.format===K$)if(y(B))H.framebufferTexture2DMultisampleEXT(J.FRAMEBUFFER,U0,W0,R0,0,B0);else J.framebufferTexture2D(J.FRAMEBUFFER,U0,W0,R0,0);else throw Error("THREE.WebGLTextures: Unknown depthTexture format.")}function X0(C){let B=Z.get(C),u=C.isWebGLCubeRenderTarget===!0;if(B.__boundDepthTexture!==C.depthTexture){let Q0=C.depthTexture;if(B.__depthDisposeCallback)B.__depthDisposeCallback();if(Q0){let D0=()=>{delete B.__boundDepthTexture,delete B.__depthDisposeCallback,Q0.removeEventListener("dispose",D0)};Q0.addEventListener("dispose",D0),B.__depthDisposeCallback=D0}B.__boundDepthTexture=Q0}if(C.depthTexture&&!B.__autoAllocateDepthBuffer)if(u)for(let Q0=0;Q0<6;Q0++)Y0(B.__webglFramebuffer[Q0],C,Q0);else{let Q0=C.texture.mipmaps;if(Q0&&Q0.length>0)Y0(B.__webglFramebuffer[0],C,0);else Y0(B.__webglFramebuffer,C,0)}else if(u){B.__webglDepthbuffer=[];for(let Q0=0;Q0<6;Q0++)if($.bindFramebuffer(J.FRAMEBUFFER,B.__webglFramebuffer[Q0]),B.__webglDepthbuffer[Q0]===void 0)B.__webglDepthbuffer[Q0]=J.createRenderbuffer(),a0(B.__webglDepthbuffer[Q0],C,!1);else{let D0=C.stencilBuffer?J.DEPTH_STENCIL_ATTACHMENT:J.DEPTH_ATTACHMENT,R0=B.__webglDepthbuffer[Q0];J.bindRenderbuffer(J.RENDERBUFFER,R0),J.framebufferRenderbuffer(J.FRAMEBUFFER,D0,J.RENDERBUFFER,R0)}}else{let Q0=C.texture.mipmaps;if(Q0&&Q0.length>0)$.bindFramebuffer(J.FRAMEBUFFER,B.__webglFramebuffer[0]);else $.bindFramebuffer(J.FRAMEBUFFER,B.__webglFramebuffer);if(B.__webglDepthbuffer===void 0)B.__webglDepthbuffer=J.createRenderbuffer(),a0(B.__webglDepthbuffer,C,!1);else{let D0=C.stencilBuffer?J.DEPTH_STENCIL_ATTACHMENT:J.DEPTH_ATTACHMENT,R0=B.__webglDepthbuffer;J.bindRenderbuffer(J.RENDERBUFFER,R0),J.framebufferRenderbuffer(J.FRAMEBUFFER,D0,J.RENDERBUFFER,R0)}}$.bindFramebuffer(J.FRAMEBUFFER,null)}function L0(C,B,u){let Q0=Z.get(C);if(B!==void 0)k0(Q0.__webglFramebuffer,C,C.texture,J.COLOR_ATTACHMENT0,J.TEXTURE_2D,0);if(u!==void 0)X0(C)}function I(C){let B=C.texture,u=Z.get(C),Q0=Z.get(B);C.addEventListener("dispose",N);let D0=C.textures,R0=C.isWebGLCubeRenderTarget===!0,B0=D0.length>1;if(!B0){if(Q0.__webglTexture===void 0)Q0.__webglTexture=J.createTexture();Q0.__version=B.version,W.memory.textures++}if(R0){u.__webglFramebuffer=[];for(let W0=0;W0<6;W0++)if(B.mipmaps&&B.mipmaps.length>0){u.__webglFramebuffer[W0]=[];for(let U0=0;U0<B.mipmaps.length;U0++)u.__webglFramebuffer[W0][U0]=J.createFramebuffer()}else u.__webglFramebuffer[W0]=J.createFramebuffer()}else{if(B.mipmaps&&B.mipmaps.length>0){u.__webglFramebuffer=[];for(let W0=0;W0<B.mipmaps.length;W0++)u.__webglFramebuffer[W0]=J.createFramebuffer()}else u.__webglFramebuffer=J.createFramebuffer();if(B0)for(let W0=0,U0=D0.length;W0<U0;W0++){let f0=Z.get(D0[W0]);if(f0.__webglTexture===void 0)f0.__webglTexture=J.createTexture(),W.memory.textures++}if(C.samples>0&&y(C)===!1){u.__webglMultisampledFramebuffer=J.createFramebuffer(),u.__webglColorRenderbuffer=[],$.bindFramebuffer(J.FRAMEBUFFER,u.__webglMultisampledFramebuffer);for(let W0=0;W0<D0.length;W0++){let U0=D0[W0];u.__webglColorRenderbuffer[W0]=J.createRenderbuffer(),J.bindRenderbuffer(J.RENDERBUFFER,u.__webglColorRenderbuffer[W0]);let f0=K.convert(U0.format,U0.colorSpace),m0=K.convert(U0.type),A0=P(U0.internalFormat,f0,m0,U0.normalized,U0.colorSpace,C.isXRRenderTarget===!0),V0=E0(C);J.renderbufferStorageMultisample(J.RENDERBUFFER,V0,A0,C.width,C.height),J.framebufferRenderbuffer(J.FRAMEBUFFER,J.COLOR_ATTACHMENT0+W0,J.RENDERBUFFER,u.__webglColorRenderbuffer[W0])}if(J.bindRenderbuffer(J.RENDERBUFFER,null),C.depthBuffer)u.__webglDepthRenderbuffer=J.createRenderbuffer(),a0(u.__webglDepthRenderbuffer,C,!0);$.bindFramebuffer(J.FRAMEBUFFER,null)}}if(R0){$.bindTexture(J.TEXTURE_CUBE_MAP,Q0.__webglTexture),F0(J.TEXTURE_CUBE_MAP,B);for(let W0=0;W0<6;W0++)if(B.mipmaps&&B.mipmaps.length>0)for(let U0=0;U0<B.mipmaps.length;U0++)k0(u.__webglFramebuffer[W0][U0],C,B,J.COLOR_ATTACHMENT0,J.TEXTURE_CUBE_MAP_POSITIVE_X+W0,U0);else k0(u.__webglFramebuffer[W0],C,B,J.COLOR_ATTACHMENT0,J.TEXTURE_CUBE_MAP_POSITIVE_X+W0,0);if(O(B))z(J.TEXTURE_CUBE_MAP);$.unbindTexture()}else if(B0){for(let W0=0,U0=D0.length;W0<U0;W0++){let f0=D0[W0],m0=Z.get(f0),A0=J.TEXTURE_2D;if(C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)A0=C.isWebGL3DRenderTarget?J.TEXTURE_3D:J.TEXTURE_2D_ARRAY;if($.bindTexture(A0,m0.__webglTexture),F0(A0,f0),k0(u.__webglFramebuffer,C,f0,J.COLOR_ATTACHMENT0+W0,A0,0),O(f0))z(A0)}$.unbindTexture()}else{let W0=J.TEXTURE_2D;if(C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)W0=C.isWebGL3DRenderTarget?J.TEXTURE_3D:J.TEXTURE_2D_ARRAY;if($.bindTexture(W0,Q0.__webglTexture),F0(W0,B),B.mipmaps&&B.mipmaps.length>0)for(let U0=0;U0<B.mipmaps.length;U0++)k0(u.__webglFramebuffer[U0],C,B,J.COLOR_ATTACHMENT0,W0,U0);else k0(u.__webglFramebuffer,C,B,J.COLOR_ATTACHMENT0,W0,0);if(O(B))z(W0);$.unbindTexture()}if(C.depthBuffer)X0(C)}function d(C){let B=C.textures;for(let u=0,Q0=B.length;u<Q0;u++){let D0=B[u];if(O(D0)){let R0=T(C),B0=Z.get(D0).__webglTexture;$.bindTexture(R0,B0),z(R0),$.unbindTexture()}}}let t=[],G0=[];function N0(C){if(C.samples>0){if(y(C)===!1){let{textures:B,width:u,height:Q0}=C,D0=J.COLOR_BUFFER_BIT,R0=C.stencilBuffer?J.DEPTH_STENCIL_ATTACHMENT:J.DEPTH_ATTACHMENT,B0=Z.get(C),W0=B.length>1;if(W0)for(let f0=0;f0<B.length;f0++)$.bindFramebuffer(J.FRAMEBUFFER,B0.__webglMultisampledFramebuffer),J.framebufferRenderbuffer(J.FRAMEBUFFER,J.COLOR_ATTACHMENT0+f0,J.RENDERBUFFER,null),$.bindFramebuffer(J.FRAMEBUFFER,B0.__webglFramebuffer),J.framebufferTexture2D(J.DRAW_FRAMEBUFFER,J.COLOR_ATTACHMENT0+f0,J.TEXTURE_2D,null,0);$.bindFramebuffer(J.READ_FRAMEBUFFER,B0.__webglMultisampledFramebuffer);let U0=C.texture.mipmaps;if(U0&&U0.length>0)$.bindFramebuffer(J.DRAW_FRAMEBUFFER,B0.__webglFramebuffer[0]);else $.bindFramebuffer(J.DRAW_FRAMEBUFFER,B0.__webglFramebuffer);for(let f0=0;f0<B.length;f0++){if(C.resolveDepthBuffer){if(C.depthBuffer)D0|=J.DEPTH_BUFFER_BIT;if(C.stencilBuffer&&C.resolveStencilBuffer)D0|=J.STENCIL_BUFFER_BIT}if(W0){J.framebufferRenderbuffer(J.READ_FRAMEBUFFER,J.COLOR_ATTACHMENT0,J.RENDERBUFFER,B0.__webglColorRenderbuffer[f0]);let m0=Z.get(B[f0]).__webglTexture;J.framebufferTexture2D(J.DRAW_FRAMEBUFFER,J.COLOR_ATTACHMENT0,J.TEXTURE_2D,m0,0)}if(J.blitFramebuffer(0,0,u,Q0,0,0,u,Q0,D0,J.NEAREST),F===!0){if(t.length=0,G0.length=0,t.push(J.COLOR_ATTACHMENT0+f0),C.depthBuffer&&C.storeMultisampledDepthBuffer===!1)t.push(R0),G0.push(R0),J.invalidateFramebuffer(J.DRAW_FRAMEBUFFER,G0);J.invalidateFramebuffer(J.READ_FRAMEBUFFER,t)}}if($.bindFramebuffer(J.READ_FRAMEBUFFER,null),$.bindFramebuffer(J.DRAW_FRAMEBUFFER,null),W0)for(let f0=0;f0<B.length;f0++){$.bindFramebuffer(J.FRAMEBUFFER,B0.__webglMultisampledFramebuffer),J.framebufferRenderbuffer(J.FRAMEBUFFER,J.COLOR_ATTACHMENT0+f0,J.RENDERBUFFER,B0.__webglColorRenderbuffer[f0]);let m0=Z.get(B[f0]).__webglTexture;$.bindFramebuffer(J.FRAMEBUFFER,B0.__webglFramebuffer),J.framebufferTexture2D(J.DRAW_FRAMEBUFFER,J.COLOR_ATTACHMENT0+f0,J.TEXTURE_2D,m0,0)}$.bindFramebuffer(J.DRAW_FRAMEBUFFER,B0.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&F){let B=C.stencilBuffer?J.DEPTH_STENCIL_ATTACHMENT:J.DEPTH_ATTACHMENT;J.invalidateFramebuffer(J.DRAW_FRAMEBUFFER,[B])}}}function E0(C){return Math.min(G.maxSamples,C.samples)}function y(C){let B=Z.get(C);return C.samples>0&&Q.has("WEBGL_multisampled_render_to_texture")===!0&&B.__useRenderToTexture!==!1}function b0(C){let B=W.render.frame;if(X.get(C)!==B)X.set(C,B),C.update()}function M0(C,B){let{colorSpace:u,format:Q0,type:D0}=C;if(C.isCompressedTexture===!0||C.isVideoTexture===!0)return B;if(u!==d6&&u!==H$)if($J.getTransfer(u)===DJ){if(Q0!==qQ||D0!==GQ)c0("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.")}else n0("WebGLTextures: Unsupported texture color space:",u);return B}function j0(C){if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement)Y.width=C.naturalWidth||C.width,Y.height=C.naturalHeight||C.height;else if(typeof VideoFrame<"u"&&C instanceof VideoFrame)Y.width=C.displayWidth,Y.height=C.displayHeight;else Y.width=C.width,Y.height=C.height;return Y}this.allocateTextureUnit=a,this.resetTextureUnits=x,this.getTextureUnits=j,this.setTextureUnits=m,this.setTexture2D=p,this.setTexture2DArray=V,this.setTexture3D=k,this.setTextureCube=A,this.rebindTextures=L0,this.setupRenderTarget=I,this.updateRenderTargetMipmap=d,this.updateMultisampleRenderTarget=N0,this.setupDepthRenderbuffer=X0,this.setupFrameBufferTexture=k0,this.useMultisampledRTT=y,this.isReversedDepthBuffer=function(){return $.buffers.depth.getReversed()}}function C5(J,Q){function $(Z,G=H$){let K,W=$J.getTransfer(G);if(Z===GQ)return J.UNSIGNED_BYTE;if(Z===Y6)return J.UNSIGNED_SHORT_4_4_4_4;if(Z===F6)return J.UNSIGNED_SHORT_5_5_5_1;if(Z===fK)return J.UNSIGNED_INT_5_9_9_9_REV;if(Z===yK)return J.UNSIGNED_INT_10F_11F_11F_REV;if(Z===jK)return J.BYTE;if(Z===vK)return J.SHORT;if(Z===z9)return J.UNSIGNED_SHORT;if(Z===H6)return J.INT;if(Z===dQ)return J.UNSIGNED_INT;if(Z===wQ)return J.FLOAT;if(Z===OQ)return J.HALF_FLOAT;if(Z===hK)return J.ALPHA;if(Z===bK)return J.RGB;if(Z===qQ)return J.RGBA;if(Z===G$)return J.DEPTH_COMPONENT;if(Z===K$)return J.DEPTH_STENCIL;if(Z===xK)return J.RED;if(Z===U6)return J.RED_INTEGER;if(Z===W$)return J.RG;if(Z===X6)return J.RG_INTEGER;if(Z===E6)return J.RGBA_INTEGER;if(Z===C8||Z===A8||Z===z8||Z===T8)if(W===DJ)if(K=Q.get("WEBGL_compressed_texture_s3tc_srgb"),K!==null){if(Z===C8)return K.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(Z===A8)return K.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(Z===z8)return K.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(Z===T8)return K.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(K=Q.get("WEBGL_compressed_texture_s3tc"),K!==null){if(Z===C8)return K.COMPRESSED_RGB_S3TC_DXT1_EXT;if(Z===A8)return K.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(Z===z8)return K.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(Z===T8)return K.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(Z===N6||Z===D6||Z===L6||Z===O6)if(K=Q.get("WEBGL_compressed_texture_pvrtc"),K!==null){if(Z===N6)return K.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(Z===D6)return K.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(Z===L6)return K.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(Z===O6)return K.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(Z===q6||Z===R6||Z===V6||Z===M6||Z===P6||Z===w8||Z===B6)if(K=Q.get("WEBGL_compressed_texture_etc"),K!==null){if(Z===q6||Z===R6)return W===DJ?K.COMPRESSED_SRGB8_ETC2:K.COMPRESSED_RGB8_ETC2;if(Z===V6)return W===DJ?K.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:K.COMPRESSED_RGBA8_ETC2_EAC;if(Z===M6)return K.COMPRESSED_R11_EAC;if(Z===P6)return K.COMPRESSED_SIGNED_R11_EAC;if(Z===w8)return K.COMPRESSED_RG11_EAC;if(Z===B6)return K.COMPRESSED_SIGNED_RG11_EAC}else return null;if(Z===k6||Z===I6||Z===_6||Z===C6||Z===A6||Z===z6||Z===T6||Z===w6||Z===S6||Z===j6||Z===v6||Z===f6||Z===y6||Z===h6)if(K=Q.get("WEBGL_compressed_texture_astc"),K!==null){if(Z===k6)return W===DJ?K.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:K.COMPRESSED_RGBA_ASTC_4x4_KHR;if(Z===I6)return W===DJ?K.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:K.COMPRESSED_RGBA_ASTC_5x4_KHR;if(Z===_6)return W===DJ?K.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:K.COMPRESSED_RGBA_ASTC_5x5_KHR;if(Z===C6)return W===DJ?K.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:K.COMPRESSED_RGBA_ASTC_6x5_KHR;if(Z===A6)return W===DJ?K.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:K.COMPRESSED_RGBA_ASTC_6x6_KHR;if(Z===z6)return W===DJ?K.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:K.COMPRESSED_RGBA_ASTC_8x5_KHR;if(Z===T6)return W===DJ?K.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:K.COMPRESSED_RGBA_ASTC_8x6_KHR;if(Z===w6)return W===DJ?K.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:K.COMPRESSED_RGBA_ASTC_8x8_KHR;if(Z===S6)return W===DJ?K.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:K.COMPRESSED_RGBA_ASTC_10x5_KHR;if(Z===j6)return W===DJ?K.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:K.COMPRESSED_RGBA_ASTC_10x6_KHR;if(Z===v6)return W===DJ?K.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:K.COMPRESSED_RGBA_ASTC_10x8_KHR;if(Z===f6)return W===DJ?K.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:K.COMPRESSED_RGBA_ASTC_10x10_KHR;if(Z===y6)return W===DJ?K.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:K.COMPRESSED_RGBA_ASTC_12x10_KHR;if(Z===h6)return W===DJ?K.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:K.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(Z===b6||Z===x6||Z===g6)if(K=Q.get("EXT_texture_compression_bptc"),K!==null){if(Z===b6)return W===DJ?K.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:K.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(Z===x6)return K.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(Z===g6)return K.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(Z===p6||Z===l6||Z===S8||Z===m6)if(K=Q.get("EXT_texture_compression_rgtc"),K!==null){if(Z===p6)return K.COMPRESSED_RED_RGTC1_EXT;if(Z===l6)return K.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(Z===S8)return K.COMPRESSED_RED_GREEN_RGTC2_EXT;if(Z===m6)return K.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;if(Z===s$)return J.UNSIGNED_INT_24_8;return J[Z]!==void 0?J[Z]:null}return{convert:$}}var A5=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,z5=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`;class pW{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(J,Q){if(this.texture===null){let $=new u8(J.texture);if(J.depthNear!==Q.depthNear||J.depthFar!==Q.depthFar)this.depthNear=J.depthNear,this.depthFar=J.depthFar;this.texture=$}}getMesh(J){if(this.texture!==null){if(this.mesh===null){let Q=J.cameras[0].viewport,$=new rJ({vertexShader:A5,fragmentShader:z5,uniforms:{depthColor:{value:this.texture},depthWidth:{value:Q.z},depthHeight:{value:Q.w}}});this.mesh=new VJ(new X$(20,20),$)}}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class lW extends SQ{constructor(J,Q){super();let $=this,Z=null,G=1,K=null,W="local-floor",H=1,F=null,Y=null,X=null,E=null,U=null,D=null,q=typeof XRWebGLBinding<"u",M=new pW,L={},O=Q.getContextAttributes(),z=null,T=null,P=[],w=[],v=new P0,h=null,N=null,R=new fJ;R.viewport=new RJ;let g=new fJ;g.viewport=new RJ;let f=[R,g],b=new M7,x=null,j=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(s){let r=P[s];if(r===void 0)r=new w9,P[s]=r;return r.getTargetRaySpace()},this.getControllerGrip=function(s){let r=P[s];if(r===void 0)r=new w9,P[s]=r;return r.getGripSpace()},this.getHand=function(s){let r=P[s];if(r===void 0)r=new w9,P[s]=r;return r.getHandSpace()};function m(s){let r=w.indexOf(s.inputSource);if(r===-1)return;let K0=P[r];if(K0!==void 0)K0.update(s.inputSource,s.frame,F||K),K0.dispatchEvent({type:s.type,data:s.inputSource})}function a(){Z.removeEventListener("select",m),Z.removeEventListener("selectstart",m),Z.removeEventListener("selectend",m),Z.removeEventListener("squeeze",m),Z.removeEventListener("squeezestart",m),Z.removeEventListener("squeezeend",m),Z.removeEventListener("end",a),Z.removeEventListener("inputsourceschange",c);for(let s=0;s<P.length;s++){let r=w[s];if(r===null)continue;w[s]=null,P[s].disconnect(r)}x=null,j=null,M.reset();for(let s in L)delete L[s];if(J.setRenderTarget(z),U=null,E=null,X=null,Z=null,T=null,F0.stop(),$.isPresenting=!1,J.setPixelRatio(h),J.setSize(v.width,v.height,!1),N!==null){let s=N.camera;s.fov=N.fov,s.zoom=N.zoom,s.updateProjectionMatrix(),N=null}$.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(s){if(G=s,$.isPresenting===!0)c0("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(s){if(W=s,$.isPresenting===!0)c0("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return F||K},this.setReferenceSpace=function(s){F=s},this.getBaseLayer=function(){return E!==null?E:U},this.getBinding=function(){if(X===null&&q)X=new XRWebGLBinding(Z,Q);return X},this.getFrame=function(){return D},this.getSession=function(){return Z},this.setSession=async function(s){if(Z=s,Z!==null){if(z=J.getRenderTarget(),Z.addEventListener("select",m),Z.addEventListener("selectstart",m),Z.addEventListener("selectend",m),Z.addEventListener("squeeze",m),Z.addEventListener("squeezestart",m),Z.addEventListener("squeezeend",m),Z.addEventListener("end",a),Z.addEventListener("inputsourceschange",c),O.xrCompatible!==!0)await Q.makeXRCompatible();if(h=J.getPixelRatio(),J.getSize(v),!(q&&("createProjectionLayer"in XRWebGLBinding.prototype))){let K0={antialias:O.antialias,alpha:!0,depth:O.depth,stencil:O.stencil,framebufferScaleFactor:G};U=new XRWebGLLayer(Z,Q,K0),Z.updateRenderState({baseLayer:U}),J.setPixelRatio(1),J.setSize(U.framebufferWidth,U.framebufferHeight,!1),T=new cJ(U.framebufferWidth,U.framebufferHeight,{format:qQ,type:GQ,colorSpace:J.outputColorSpace,stencilBuffer:O.stencil,resolveDepthBuffer:U.ignoreDepthValues===!1,resolveStencilBuffer:U.ignoreDepthValues===!1,storeMultisampledDepthBuffer:U.ignoreDepthValues===!1,storeMultisampledStencilBuffer:U.ignoreDepthValues===!1})}else{let K0=null,I0=null,v0=null;if(O.depth)v0=O.stencil?Q.DEPTH24_STENCIL8:Q.DEPTH_COMPONENT24,K0=O.stencil?K$:G$,I0=O.stencil?s$:dQ;let k0={colorFormat:Q.RGBA8,depthFormat:v0,scaleFactor:G};X=this.getBinding(),E=X.createProjectionLayer(k0),Z.updateRenderState({layers:[E]}),J.setPixelRatio(1),J.setSize(E.textureWidth,E.textureHeight,!1),T=new cJ(E.textureWidth,E.textureHeight,{format:qQ,type:GQ,depthTexture:new Y$(E.textureWidth,E.textureHeight,I0,void 0,void 0,void 0,void 0,void 0,void 0,K0),stencilBuffer:O.stencil,colorSpace:J.outputColorSpace,samples:O.antialias?4:0,resolveDepthBuffer:E.ignoreDepthValues===!1,resolveStencilBuffer:E.ignoreDepthValues===!1,storeMultisampledDepthBuffer:E.ignoreDepthValues===!1,storeMultisampledStencilBuffer:E.ignoreDepthValues===!1})}T.isXRRenderTarget=!0,this.setFoveation(H),F=null,K=await Z.requestReferenceSpace(W),F0.setContext(Z),F0.start(),$.isPresenting=!0,$.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(Z!==null)return Z.environmentBlendMode},this.getDepthTexture=function(){return M.getDepthTexture()};function c(s){for(let r=0;r<s.removed.length;r++){let K0=s.removed[r],I0=w.indexOf(K0);if(I0>=0)w[I0]=null,P[I0].disconnect(K0)}for(let r=0;r<s.added.length;r++){let K0=s.added[r],I0=w.indexOf(K0);if(I0===-1){for(let k0=0;k0<P.length;k0++)if(k0>=w.length){w.push(K0),I0=k0;break}else if(w[k0]===null){w[k0]=K0,I0=k0;break}if(I0===-1)break}let v0=P[I0];if(v0)v0.connect(K0)}}let p=new n,V=new n;function k(s,r,K0){p.setFromMatrixPosition(r.matrixWorld),V.setFromMatrixPosition(K0.matrixWorld);let I0=p.distanceTo(V),v0=r.projectionMatrix.elements,k0=K0.projectionMatrix.elements,a0=v0[14]/(v0[10]-1),Y0=v0[14]/(v0[10]+1),X0=(v0[9]+1)/v0[5],L0=(v0[9]-1)/v0[5],I=(v0[8]-1)/v0[0],d=(k0[8]+1)/k0[0],t=a0*I,G0=a0*d,N0=I0/(-I+d),E0=N0*-I;if(r.matrixWorld.decompose(s.position,s.quaternion,s.scale),s.translateX(E0),s.translateZ(N0),s.matrixWorld.compose(s.position,s.quaternion,s.scale),s.matrixWorldInverse.copy(s.matrixWorld).invert(),v0[10]===-1)s.projectionMatrix.copy(r.projectionMatrix),s.projectionMatrixInverse.copy(r.projectionMatrixInverse);else{let y=a0+N0,b0=Y0+N0,M0=t-E0,j0=G0+(I0-E0),C=X0*Y0/b0*y,B=L0*Y0/b0*y;s.projectionMatrix.makePerspective(M0,j0,C,B,y,b0),s.projectionMatrixInverse.copy(s.projectionMatrix).invert()}}function A(s,r){if(r===null)s.matrixWorld.copy(s.matrix);else s.matrixWorld.multiplyMatrices(r.matrixWorld,s.matrix);s.matrixWorldInverse.copy(s.matrixWorld).invert()}this.updateCamera=function(s){if(Z===null)return;let{near:r,far:K0}=s;if(M.texture!==null){if(M.depthNear>0)r=M.depthNear;if(M.depthFar>0)K0=M.depthFar}if(b.near=g.near=R.near=r,b.far=g.far=R.far=K0,x!==b.near||j!==b.far)Z.updateRenderState({depthNear:b.near,depthFar:b.far}),x=b.near,j=b.far;b.layers.mask=s.layers.mask|6,R.layers.mask=b.layers.mask&-5,g.layers.mask=b.layers.mask&-3;let I0=s.parent,v0=b.cameras;A(b,I0);for(let k0=0;k0<v0.length;k0++)A(v0[k0],I0);if(v0.length===2)k(b,R,g);else b.projectionMatrix.copy(R.projectionMatrix);if(N===null&&s.isPerspectiveCamera)N={camera:s,fov:s.fov,zoom:s.zoom};S(s,b,I0)};function S(s,r,K0){if(K0===null)s.matrix.copy(r.matrixWorld);else s.matrix.copy(K0.matrixWorld),s.matrix.invert(),s.matrix.multiply(r.matrixWorld);if(s.matrix.decompose(s.position,s.quaternion,s.scale),s.updateMatrixWorld(!0),s.projectionMatrix.copy(r.projectionMatrix),s.projectionMatrixInverse.copy(r.projectionMatrixInverse),s.isPerspectiveCamera)s.fov=V8*2*Math.atan(1/s.projectionMatrix.elements[5]),s.zoom=1}this.getCamera=function(){return b},this.getFoveation=function(){if(E===null&&U===null)return;return H},this.setFoveation=function(s){if(H=s,E!==null)E.fixedFoveation=s;if(U!==null&&U.fixedFoveation!==void 0)U.fixedFoveation=s},this.hasDepthSensing=function(){return M.texture!==null},this.getDepthSensingMesh=function(){return M.getMesh(b)},this.getCameraTexture=function(s){return L[s]};let l=null;function $0(s,r){if(Y=r.getViewerPose(F||K),D=r,Y!==null){let K0=Y.views;if(U!==null)J.setRenderTargetFramebuffer(T,U.framebuffer),J.setRenderTarget(T);let I0=!1;if(K0.length!==b.cameras.length)b.cameras.length=0,I0=!0;for(let Y0=0;Y0<K0.length;Y0++){let X0=K0[Y0],L0=null;if(U!==null)L0=U.getViewport(X0);else{let d=X.getViewSubImage(E,X0);if(L0=d.viewport,Y0===0)J.setRenderTargetTextures(T,d.colorTexture,d.depthStencilTexture),J.setRenderTarget(T)}let I=f[Y0];if(I===void 0)I=new fJ,I.layers.enable(Y0),I.viewport=new RJ,f[Y0]=I;if(I.matrix.fromArray(X0.transform.matrix),I.matrix.decompose(I.position,I.quaternion,I.scale),I.projectionMatrix.fromArray(X0.projectionMatrix),I.projectionMatrixInverse.copy(I.projectionMatrix).invert(),I.viewport.set(L0.x,L0.y,L0.width,L0.height),Y0===0)b.matrix.copy(I.matrix),b.matrix.decompose(b.position,b.quaternion,b.scale);if(I0===!0)b.cameras.push(I)}let v0=Z.enabledFeatures;if(v0&&v0.includes("depth-sensing")&&Z.depthUsage=="gpu-optimized"&&q){X=$.getBinding();let Y0=X.getDepthInformation(K0[0]);if(Y0&&Y0.isValid&&Y0.texture)M.init(Y0,Z.renderState)}if(v0&&v0.includes("camera-access")&&q){J.state.unbindTexture(),X=$.getBinding();for(let Y0=0;Y0<K0.length;Y0++){let X0=K0[Y0].camera;if(X0){let L0=L[X0];if(!L0)L0=new u8,L[X0]=L0;let I=X.getCameraImage(X0);L0.sourceTexture=I}}}}for(let K0=0;K0<P.length;K0++){let I0=w[K0],v0=P[K0];if(I0!==null&&v0!==void 0)v0.update(I0,r,F||K)}if(l)l(s,r);if(r.detectedPlanes)$.dispatchEvent({type:"planesdetected",data:r});D=null}let F0=new TW;F0.setAnimationLoop($0),this.setAnimationLoop=function(s){l=s},this.dispose=function(){}}}var T5=new EJ,mW=new s0;mW.set(-1,0,0,0,1,0,0,0,1);function w5(J,Q){function $(L,O){if(L.matrixAutoUpdate===!0)L.updateMatrix();O.value.copy(L.matrix)}function Z(L,O){if(O.color.getRGB(L.fogColor.value,K7(J)),O.isFog)L.fogNear.value=O.near,L.fogFar.value=O.far;else if(O.isFogExp2)L.fogDensity.value=O.density}function G(L,O,z,T,P){if(O.isNodeMaterial)O.uniformsNeedUpdate=!1;else if(O.isMeshBasicMaterial)K(L,O);else if(O.isMeshLambertMaterial){if(K(L,O),O.envMap)L.envMapIntensity.value=O.envMapIntensity}else if(O.isMeshToonMaterial)K(L,O),E(L,O);else if(O.isMeshPhongMaterial){if(K(L,O),X(L,O),O.envMap)L.envMapIntensity.value=O.envMapIntensity}else if(O.isMeshStandardMaterial){if(K(L,O),U(L,O),O.isMeshPhysicalMaterial)D(L,O,P)}else if(O.isMeshMatcapMaterial)K(L,O),q(L,O);else if(O.isMeshDepthMaterial)K(L,O);else if(O.isMeshDistanceMaterial)K(L,O),M(L,O);else if(O.isMeshNormalMaterial)K(L,O);else if(O.isLineBasicMaterial){if(W(L,O),O.isLineDashedMaterial)H(L,O)}else if(O.isPointsMaterial)F(L,O,z,T);else if(O.isSpriteMaterial)Y(L,O);else if(O.isShadowMaterial)L.color.value.copy(O.color),L.opacity.value=O.opacity;else if(O.isShaderMaterial)O.uniformsNeedUpdate=!1}function K(L,O){if(L.opacity.value=O.opacity,O.color)L.diffuse.value.copy(O.color);if(O.emissive)L.emissive.value.copy(O.emissive).multiplyScalar(O.emissiveIntensity);if(O.map)L.map.value=O.map,$(O.map,L.mapTransform);if(O.alphaMap)L.alphaMap.value=O.alphaMap,$(O.alphaMap,L.alphaMapTransform);if(O.bumpMap){if(L.bumpMap.value=O.bumpMap,$(O.bumpMap,L.bumpMapTransform),L.bumpScale.value=O.bumpScale,O.side===hJ)L.bumpScale.value*=-1}if(O.normalMap){if(L.normalMap.value=O.normalMap,$(O.normalMap,L.normalMapTransform),L.normalScale.value.copy(O.normalScale),O.side===hJ)L.normalScale.value.negate()}if(O.displacementMap)L.displacementMap.value=O.displacementMap,$(O.displacementMap,L.displacementMapTransform),L.displacementScale.value=O.displacementScale,L.displacementBias.value=O.displacementBias;if(O.emissiveMap)L.emissiveMap.value=O.emissiveMap,$(O.emissiveMap,L.emissiveMapTransform);if(O.specularMap)L.specularMap.value=O.specularMap,$(O.specularMap,L.specularMapTransform);if(O.alphaTest>0)L.alphaTest.value=O.alphaTest;let z=Q.get(O),T=z.envMap,P=z.envMapRotation;if(T){if(L.envMap.value=T,L.envMapRotation.value.setFromMatrix4(T5.makeRotationFromEuler(P)).transpose(),T.isCubeTexture&&T.isRenderTargetTexture===!1)L.envMapRotation.value.premultiply(mW);L.reflectivity.value=O.reflectivity,L.ior.value=O.ior,L.refractionRatio.value=O.refractionRatio}if(O.lightMap)L.lightMap.value=O.lightMap,L.lightMapIntensity.value=O.lightMapIntensity,$(O.lightMap,L.lightMapTransform);if(O.aoMap)L.aoMap.value=O.aoMap,L.aoMapIntensity.value=O.aoMapIntensity,$(O.aoMap,L.aoMapTransform)}function W(L,O){if(L.diffuse.value.copy(O.color),L.opacity.value=O.opacity,O.map)L.map.value=O.map,$(O.map,L.mapTransform)}function H(L,O){L.dashSize.value=O.dashSize,L.totalSize.value=O.dashSize+O.gapSize,L.scale.value=O.scale}function F(L,O,z,T){if(L.diffuse.value.copy(O.color),L.opacity.value=O.opacity,L.size.value=O.size*z,L.scale.value=T*0.5,O.map)L.map.value=O.map,$(O.map,L.uvTransform);if(O.alphaMap)L.alphaMap.value=O.alphaMap,$(O.alphaMap,L.alphaMapTransform);if(O.alphaTest>0)L.alphaTest.value=O.alphaTest}function Y(L,O){if(L.diffuse.value.copy(O.color),L.opacity.value=O.opacity,L.rotation.value=O.rotation,O.map)L.map.value=O.map,$(O.map,L.mapTransform);if(O.alphaMap)L.alphaMap.value=O.alphaMap,$(O.alphaMap,L.alphaMapTransform);if(O.alphaTest>0)L.alphaTest.value=O.alphaTest}function X(L,O){L.specular.value.copy(O.specular),L.shininess.value=Math.max(O.shininess,0.0001)}function E(L,O){if(O.gradientMap)L.gradientMap.value=O.gradientMap}function U(L,O){if(L.metalness.value=O.metalness,O.metalnessMap)L.metalnessMap.value=O.metalnessMap,$(O.metalnessMap,L.metalnessMapTransform);if(L.roughness.value=O.roughness,O.roughnessMap)L.roughnessMap.value=O.roughnessMap,$(O.roughnessMap,L.roughnessMapTransform);if(O.envMap)L.envMapIntensity.value=O.envMapIntensity}function D(L,O,z){if(L.ior.value=O.ior,O.sheen>0){if(L.sheenColor.value.copy(O.sheenColor).multiplyScalar(O.sheen),L.sheenRoughness.value=O.sheenRoughness,O.sheenColorMap)L.sheenColorMap.value=O.sheenColorMap,$(O.sheenColorMap,L.sheenColorMapTransform);if(O.sheenRoughnessMap)L.sheenRoughnessMap.value=O.sheenRoughnessMap,$(O.sheenRoughnessMap,L.sheenRoughnessMapTransform)}if(O.clearcoat>0){if(L.clearcoat.value=O.clearcoat,L.clearcoatRoughness.value=O.clearcoatRoughness,O.clearcoatMap)L.clearcoatMap.value=O.clearcoatMap,$(O.clearcoatMap,L.clearcoatMapTransform);if(O.clearcoatRoughnessMap)L.clearcoatRoughnessMap.value=O.clearcoatRoughnessMap,$(O.clearcoatRoughnessMap,L.clearcoatRoughnessMapTransform);if(O.clearcoatNormalMap){if(L.clearcoatNormalMap.value=O.clearcoatNormalMap,$(O.clearcoatNormalMap,L.clearcoatNormalMapTransform),L.clearcoatNormalScale.value.copy(O.clearcoatNormalScale),O.side===hJ)L.clearcoatNormalScale.value.negate()}}if(O.dispersion>0)L.dispersion.value=O.dispersion;if(O.retroreflectivity>0)L.retroreflectivity.value=O.retroreflectivity;if(O.iridescence>0){if(L.iridescence.value=O.iridescence,L.iridescenceIOR.value=O.iridescenceIOR,L.iridescenceThicknessMinimum.value=O.iridescenceThicknessRange[0],L.iridescenceThicknessMaximum.value=O.iridescenceThicknessRange[1],O.iridescenceMap)L.iridescenceMap.value=O.iridescenceMap,$(O.iridescenceMap,L.iridescenceMapTransform);if(O.iridescenceThicknessMap)L.iridescenceThicknessMap.value=O.iridescenceThicknessMap,$(O.iridescenceThicknessMap,L.iridescenceThicknessMapTransform)}if(O.transmission>0){if(L.transmission.value=O.transmission,L.transmissionSamplerMap.value=z.texture,L.transmissionSamplerSize.value.set(z.width,z.height),O.transmissionMap)L.transmissionMap.value=O.transmissionMap,$(O.transmissionMap,L.transmissionMapTransform);if(L.thickness.value=O.thickness,O.thicknessMap)L.thicknessMap.value=O.thicknessMap,$(O.thicknessMap,L.thicknessMapTransform);L.attenuationDistance.value=O.attenuationDistance,L.attenuationColor.value.copy(O.attenuationColor)}if(O.anisotropy>0){if(L.anisotropyVector.value.set(O.anisotropy*Math.cos(O.anisotropyRotation),O.anisotropy*Math.sin(O.anisotropyRotation)),O.anisotropyMap)L.anisotropyMap.value=O.anisotropyMap,$(O.anisotropyMap,L.anisotropyMapTransform)}if(L.specularIntensity.value=O.specularIntensity,L.specularColor.value.copy(O.specularColor),O.specularColorMap)L.specularColorMap.value=O.specularColorMap,$(O.specularColorMap,L.specularColorMapTransform);if(O.specularIntensityMap)L.specularIntensityMap.value=O.specularIntensityMap,$(O.specularIntensityMap,L.specularIntensityMapTransform)}function q(L,O){if(O.matcap)L.matcap.value=O.matcap}function M(L,O){let z=Q.get(O).light;L.referencePosition.value.setFromMatrixPosition(z.matrixWorld),L.nearDistance.value=z.shadow.camera.near,L.farDistance.value=z.shadow.camera.far}return{refreshFogUniforms:Z,refreshMaterialUniforms:G}}function S5(J,Q,$,Z){let G={},K={},W=[],H=J.getParameter(J.MAX_UNIFORM_BUFFER_BINDINGS);function F(P,w){let v=w.program;Z.uniformBlockBinding(P,v)}function Y(P,w){let v=G[P.id];if(v===void 0)L(P),v=X(P),G[P.id]=v,P.addEventListener("dispose",z);let h=w.program;Z.updateUBOMapping(P,h);let N=Q.render.frame;if(K[P.id]!==N)U(P),K[P.id]=N}function X(P){let w=E();P.__bindingPointIndex=w;let v=J.createBuffer(),h=P.__size,N=P.usage;return J.bindBuffer(J.UNIFORM_BUFFER,v),J.bufferData(J.UNIFORM_BUFFER,h,N),J.bindBuffer(J.UNIFORM_BUFFER,null),J.bindBufferBase(J.UNIFORM_BUFFER,w,v),v}function E(){for(let P=0;P<H;P++)if(W.indexOf(P)===-1)return W.push(P),P;return n0("WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function U(P){let w=G[P.id],v=P.uniforms,h=P.__cache;J.bindBuffer(J.UNIFORM_BUFFER,w);for(let N=0,R=v.length;N<R;N++){let g=v[N];if(Array.isArray(g))for(let f=0,b=g.length;f<b;f++)D(g[f],N,f,h);else D(g,N,0,h)}J.bindBuffer(J.UNIFORM_BUFFER,null)}function D(P,w,v,h){if(M(P,w,v,h)===!0){let{__offset:N,value:R}=P;if(Array.isArray(R)){let g=0;for(let f=0;f<R.length;f++){let b=R[f],x=O(b);if(q(b,P.__data,g),typeof b!=="number"&&typeof b!=="boolean"&&!b.isMatrix3&&!ArrayBuffer.isView(b))g+=x.storage/Float32Array.BYTES_PER_ELEMENT}}else q(R,P.__data,0);J.bufferSubData(J.UNIFORM_BUFFER,N,P.__data)}}function q(P,w,v){if(typeof P==="number"||typeof P==="boolean")w[0]=P;else if(P.isMatrix3)w[0]=P.elements[0],w[1]=P.elements[1],w[2]=P.elements[2],w[3]=0,w[4]=P.elements[3],w[5]=P.elements[4],w[6]=P.elements[5],w[7]=0,w[8]=P.elements[6],w[9]=P.elements[7],w[10]=P.elements[8],w[11]=0;else if(ArrayBuffer.isView(P))w.set(new P.constructor(P.buffer,P.byteOffset,w.length));else P.toArray(w,v)}function M(P,w,v,h){let N=P.value,R=w+"_"+v;if(h[R]===void 0){if(typeof N==="number"||typeof N==="boolean")h[R]=N;else if(ArrayBuffer.isView(N))h[R]=N.slice();else h[R]=N.clone();return!0}else{let g=h[R];if(typeof N==="number"||typeof N==="boolean"){if(g!==N)return h[R]=N,!0}else if(ArrayBuffer.isView(N))return!0;else if(g.equals(N)===!1)return g.copy(N),!0}return!1}function L(P){let w=P.uniforms,v=0,h=16;for(let R=0,g=w.length;R<g;R++){let f=Array.isArray(w[R])?w[R]:[w[R]];for(let b=0,x=f.length;b<x;b++){let j=f[b],m=Array.isArray(j.value)?j.value:[j.value];for(let a=0,c=m.length;a<c;a++){let p=m[a],V=O(p),k=v%h,A=k%V.boundary,S=k+A;if(v+=A,S!==0&&h-S<V.storage)v+=h-S;j.__data=new Float32Array(V.storage/Float32Array.BYTES_PER_ELEMENT),j.__offset=v,v+=V.storage}}}let N=v%h;if(N>0)v+=h-N;return P.__size=v,P.__cache={},this}function O(P){let w={boundary:0,storage:0};if(typeof P==="number"||typeof P==="boolean")w.boundary=4,w.storage=4;else if(P.isVector2)w.boundary=8,w.storage=8;else if(P.isVector3||P.isColor)w.boundary=16,w.storage=12;else if(P.isVector4)w.boundary=16,w.storage=16;else if(P.isMatrix3)w.boundary=48,w.storage=48;else if(P.isMatrix4)w.boundary=64,w.storage=64;else if(P.isTexture)c0("WebGLRenderer: Texture samplers can not be part of an uniforms group.");else if(ArrayBuffer.isView(P))w.boundary=16,w.storage=P.byteLength;else c0("WebGLRenderer: Unsupported uniform value type.",P);return w}function z(P){let w=P.target;w.removeEventListener("dispose",z);let v=W.indexOf(w.__bindingPointIndex);W.splice(v,1),J.deleteBuffer(G[w.id]),delete G[w.id],delete K[w.id]}function T(){for(let P in G)J.deleteBuffer(G[P]);W=[],G={},K={}}return{bind:F,update:Y,dispose:T}}var j5=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),RQ=null;function v5(){if(RQ===null)RQ=new p8(j5,16,16,W$,OQ),RQ.name="DFG_LUT",RQ.minFilter=lJ,RQ.magFilter=lJ,RQ.wrapS=I8,RQ.wrapT=I8,RQ.generateMipmaps=!1,RQ.needsUpdate=!0;return RQ}class f7{constructor(J={}){let{canvas:Q=nK(),context:$=null,depth:Z=!0,stencil:G=!1,alpha:K=!1,antialias:W=!1,premultipliedAlpha:H=!0,preserveDrawingBuffer:F=!1,powerPreference:Y="default",failIfMajorPerformanceCaveat:X=!1,reversedDepthBuffer:E=!1,outputBufferType:U=GQ}=J;this.isWebGLRenderer=!0;let D;if($!==null){if(typeof WebGLRenderingContext<"u"&&$ instanceof WebGLRenderingContext)throw Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");D=$.getContextAttributes().alpha}else D=K;let q=U,M=new Set([E6,X6,U6]),L=new Set([GQ,dQ,z9,s$,Y6,F6]),O=new Uint32Array(4),z=new Int32Array(4),T=new n,P=null,w=null,v=[],h=[],N=null;this.domElement=Q,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ZQ,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let R=this,g=!1,f=null,b=null,x=null,j=null;this._outputColorSpace=j8;let m=0,a=0,c=null,p=-1,V=null,k=new RJ,A=new RJ,S=null,l=new i0(0),$0=0,F0=Q.width,s=Q.height,r=1,K0=null,I0=null,v0=new RJ(0,0,F0,s),k0=new RJ(0,0,F0,s),a0=!1,Y0=new S9,X0=!1,L0=!1,I=new EJ,d=new n,t=new RJ,G0={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},N0=!1;function E0(){return c===null?r:1}let y=$;function b0(_,i){return Q.getContext(_,i)}let M0,j0,C,B,u,Q0,D0,R0,B0,W0,U0,f0,m0,A0,V0,u0,d0,KJ,o,_0,H0,C0,y0;try{let _={alpha:!0,depth:Z,stencil:G,antialias:W,premultipliedAlpha:H,preserveDrawingBuffer:F,powerPreference:Y,failIfMajorPerformanceCaveat:X};if("setAttribute"in Q)Q.setAttribute("data-engine",`three.js r${aG}`);if(Q.addEventListener("webglcontextlost",o0,!1),Q.addEventListener("webglcontextrestored",LJ,!1),Q.addEventListener("webglcontextcreationerror",YJ,!1),y===null){if(y=b0("webgl2",_),y===null)if(b0("webgl2"))throw Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.");else throw Error("THREE.WebGLRenderer: Error creating WebGL context.")}O0()}catch(_){throw Q.removeEventListener("webglcontextlost",o0,!1),Q.removeEventListener("webglcontextrestored",LJ,!1),Q.removeEventListener("webglcontextcreationerror",YJ,!1),n0("WebGLRenderer: "+_.message),_}function O0(){if(M0=new pX(y),M0.init(),H0=new C5(y,M0),j0=new wX(y,M0,J,H0),C=new I5(y,M0),j0.reversedDepthBuffer&&E)C.buffers.depth.setReversed(!0);b=y.createFramebuffer(),x=y.createFramebuffer(),j=y.createFramebuffer(),B=new uX(y),u=new U5,Q0=new _5(y,M0,C,u,j0,H0,B),D0=new gX(R),R0=new cY(y),C0=new zX(y,R0),B0=new lX(y,R0,B,C0),W0=new cX(y,B0,R0,C0,B),KJ=new dX(y,j0,Q0),V0=new SX(u),U0=new F5(R,D0,M0,j0,C0,V0),f0=new w5(R,u),m0=new E5,A0=new R5(M0),d0=new AX(R,D0,C,W0,D,H),u0=new k5(R,W0,j0),y0=new S5(y,B,j0,C),o=new TX(y,M0,B),_0=new mX(y,M0,B),B.programs=U0.programs,R.capabilities=j0,R.extensions=M0,R.properties=u,R.renderLists=m0,R.shadowMap=u0,R.state=C,R.info=B}if(q!==GQ)N=new sX(q,Q.width,Q.height,W,Z,G);let T0=new lW(R,y);this.xr=T0,this.getContext=function(){return y},this.getContextAttributes=function(){return y.getContextAttributes()},this.forceContextLoss=function(){let _=M0.get("WEBGL_lose_context");if(_)_.loseContext()},this.forceContextRestore=function(){let _=M0.get("WEBGL_lose_context");if(_)_.restoreContext()},this.getPixelRatio=function(){return r},this.setPixelRatio=function(_){if(_===void 0)return;r=_,this.setSize(F0,s,!1)},this.getSize=function(_){return _.set(F0,s)},this.setSize=function(_,i,Z0=!0){if(T0.isPresenting){c0("WebGLRenderer: Can't change size while VR device is presenting.");return}if(F0=_,s=i,Q.width=Math.floor(_*r),Q.height=Math.floor(i*r),Z0===!0)Q.style.width=_+"px",Q.style.height=i+"px";if(N!==null)N.setSize(Q.width,Q.height);this.setViewport(0,0,_,i)},this.getDrawingBufferSize=function(_){return _.set(F0*r,s*r).floor()},this.setDrawingBufferSize=function(_,i,Z0){F0=_,s=i,r=Z0,Q.width=Math.floor(_*Z0),Q.height=Math.floor(i*Z0),this.setViewport(0,0,_,i)},this.setEffects=function(_){if(q===GQ){n0("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(_){for(let i=0;i<_.length;i++)if(_[i].isOutputPass===!0){c0("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}N.setEffects(_||[])},this.getCurrentViewport=function(_){return _.copy(k)},this.getViewport=function(_){return _.copy(v0)},this.setViewport=function(_,i,Z0,e){if(_.isVector4)v0.set(_.x,_.y,_.z,_.w);else v0.set(_,i,Z0,e);C.viewport(k.copy(v0).multiplyScalar(r).round())},this.getScissor=function(_){return _.copy(k0)},this.setScissor=function(_,i,Z0,e){if(_.isVector4)k0.set(_.x,_.y,_.z,_.w);else k0.set(_,i,Z0,e);C.scissor(A.copy(k0).multiplyScalar(r).round())},this.getScissorTest=function(){return a0},this.setScissorTest=function(_){C.setScissorTest(a0=_)},this.setOpaqueSort=function(_){K0=_},this.setTransparentSort=function(_){I0=_},this.getClearColor=function(_){return _.copy(d0.getClearColor())},this.setClearColor=function(){d0.setClearColor(...arguments)},this.getClearAlpha=function(){return d0.getClearAlpha()},this.setClearAlpha=function(){d0.setClearAlpha(...arguments)},this.clear=function(_=!0,i=!0,Z0=!0){let e=0;if(_){let J0=!1;if(c!==null){let S0=c.texture.format;J0=M.has(S0)}if(J0){let S0=c.texture.type,x0=L.has(S0),w0=d0.getClearColor(),g0=d0.getClearAlpha(),l0=w0.r,r0=w0.g,QJ=w0.b;if(x0)O[0]=l0,O[1]=r0,O[2]=QJ,O[3]=g0,y.clearBufferuiv(y.COLOR,0,O);else z[0]=l0,z[1]=r0,z[2]=QJ,z[3]=g0,y.clearBufferiv(y.COLOR,0,z)}else e|=y.COLOR_BUFFER_BIT}if(i)e|=y.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0);if(Z0)e|=y.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295);if(e!==0)y.clear(e)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(_){_.setRenderer(this),f=_},this.dispose=function(){Q.removeEventListener("webglcontextlost",o0,!1),Q.removeEventListener("webglcontextrestored",LJ,!1),Q.removeEventListener("webglcontextcreationerror",YJ,!1),d0.dispose(),m0.dispose(),A0.dispose(),u.dispose(),D0.dispose(),W0.dispose(),C0.dispose(),y0.dispose(),U0.dispose(),T0.dispose(),T0.removeEventListener("sessionstart",ZG),T0.removeEventListener("sessionend",GG),sQ.stop()};function o0(_){_.preventDefault(),i6("WebGLRenderer: Context Lost."),g=!0}function LJ(){i6("WebGLRenderer: Context Restored."),g=!1;let _=B.autoReset,i=u0.enabled,Z0=u0.autoUpdate,e=u0.needsUpdate,J0=u0.type;O0(),B.autoReset=_,u0.enabled=i,u0.autoUpdate=Z0,u0.needsUpdate=e,u0.type=J0}function YJ(_){n0("WebGLRenderer: A WebGL context could not be created. Reason: ",_.statusMessage)}function FQ(_){let i=_.target;i.removeEventListener("dispose",FQ),PQ(i)}function PQ(_){RH(_),u.remove(_)}function RH(_){let i=u.get(_).programs;if(i!==void 0){if(i.forEach(function(Z0){U0.releaseProgram(Z0)}),_.isShaderMaterial)U0.releaseShaderCache(_)}}this.renderBufferDirect=function(_,i,Z0,e,J0,S0){if(i===null)i=G0;let x0=J0.isMesh&&J0.matrixWorld.determinantAffine()<0,w0=PH(_,i,Z0,e,J0);C.setMaterial(e,x0);let g0=Z0.index,l0=1;if(e.wireframe===!0){if(g0=B0.getWireframeAttribute(Z0),g0===void 0)return;l0=2}let r0=Z0.drawRange,QJ=Z0.attributes.position,p0=r0.start*l0,FJ=(r0.start+r0.count)*l0;if(S0!==null)p0=Math.max(p0,S0.start*l0),FJ=Math.min(FJ,(S0.start+S0.count)*l0);if(g0!==null)p0=Math.max(p0,0),FJ=Math.min(FJ,g0.count);else if(QJ!==void 0&&QJ!==null)p0=Math.max(p0,0),FJ=Math.min(FJ,QJ.count);let IJ=FJ-p0;if(IJ<0||IJ===1/0)return;C0.setup(J0,e,w0,Z0,g0);let qJ,NJ=o;if(g0!==null)qJ=R0.get(g0),NJ=_0,NJ.setIndex(qJ);if(J0.isMesh)if(e.wireframe===!0)C.setLineWidth(e.wireframeLinewidth*E0()),NJ.setMode(y.LINES);else NJ.setMode(y.TRIANGLES);else if(J0.isLine){let SJ=e.linewidth;if(SJ===void 0)SJ=1;if(C.setLineWidth(SJ*E0()),J0.isLineSegments)NJ.setMode(y.LINES);else if(J0.isLineLoop)NJ.setMode(y.LINE_LOOP);else NJ.setMode(y.LINE_STRIP)}else if(J0.isPoints)NJ.setMode(y.POINTS);else if(J0.isSprite)NJ.setMode(y.TRIANGLES);if(J0.isBatchedMesh)if(!M0.get("WEBGL_multi_draw")){let{_multiDrawStarts:SJ,_multiDrawCounts:h0,_multiDrawCount:xJ}=J0,GJ=g0?R0.get(g0).bytesPerElement:1,sJ=u.get(e).currentProgram.getUniforms();for(let UQ=0;UQ<xJ;UQ++)sJ.setValue(y,"_gl_DrawID",UQ),NJ.render(SJ[UQ]/GJ,h0[UQ])}else NJ.renderMultiDraw(J0._multiDrawStarts,J0._multiDrawCounts,J0._multiDrawCount);else if(J0.isInstancedMesh)NJ.renderInstances(p0,IJ,J0.count);else if(Z0.isInstancedBufferGeometry){let SJ=Z0._maxInstanceCount!==void 0?Z0._maxInstanceCount:1/0,h0=Math.min(Z0.instanceCount,SJ);NJ.renderInstances(p0,IJ,h0)}else NJ.render(p0,IJ)};function $G(_,i,Z0,e){if(f!==null&&_.isNodeMaterial)f.setObject(e,_);if(X0===!0)V0.setState(_,Z0,!1);if(_.transparent===!0&&_.side===DQ&&_.forceSinglePass===!1)_.side=hJ,_.needsUpdate=!0,a9(_,i,e),_.side=d$,_.needsUpdate=!0,a9(_,i,e),_.side=DQ;else a9(_,i,e)}this.compile=function(_,i,Z0=null){if(Z0===null)Z0=_;if(f!==null)f.renderStart(_,i,Z0);if(w=A0.get(Z0),w.init(i),h.push(w),Z0.traverseVisible(function(J0){if(J0.isLight&&J0.layers.test(i.layers)){if(w.pushLight(J0),J0.castShadow)w.pushShadow(J0)}}),_!==Z0)_.traverseVisible(function(J0){if(J0.isLight&&J0.layers.test(i.layers)){if(w.pushLight(J0),J0.castShadow)w.pushShadow(J0)}});if(w.setupLights(),f!==null)f.updateLights(w.state.lightsArray);if(L0=this.localClippingEnabled,X0=V0.init(this.clippingPlanes,L0),X0===!0)V0.setGlobalState(this.clippingPlanes,i);if(f!==null)u0.render(w.state.shadowsArray,Z0,i);let e=new Set;if(_.traverse(function(J0){if(!(J0.isMesh||J0.isPoints||J0.isLine||J0.isSprite))return;let S0=J0.material;if(S0)if(Array.isArray(S0))for(let x0=0;x0<S0.length;x0++){let w0=S0[x0];$G(w0,Z0,i,J0),e.add(w0)}else $G(S0,Z0,i,J0),e.add(S0)}),w=h.pop(),f!==null)f.renderEnd();return e},this.compileAsync=function(_,i,Z0=null){let e=this.compile(_,i,Z0);return new Promise((J0)=>{function S0(){if(e.forEach(function(x0){let g0=u.get(x0).currentProgram;if(g0===void 0||g0.isReady())e.delete(x0)}),e.size===0){J0(_);return}setTimeout(S0,10)}if(M0.get("KHR_parallel_shader_compile")!==null)S0();else setTimeout(S0,10)})};let RZ=null;function VH(_){if(RZ)RZ(_)}function ZG(){sQ.stop()}function GG(){sQ.start()}let sQ=new TW;if(sQ.setAnimationLoop(VH),typeof self<"u")sQ.setContext(self);this.setAnimationLoop=function(_){RZ=_,T0.setAnimationLoop(_),_===null?sQ.stop():sQ.start()},T0.addEventListener("sessionstart",ZG),T0.addEventListener("sessionend",GG),this.render=function(_,i){if(i!==void 0&&i.isCamera!==!0){n0("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(g===!0)return;if(f!==null)f.renderStart(_,i);let Z0=T0.enabled===!0&&T0.isPresenting===!0,e=N!==null&&(c===null||Z0)&&N.begin(R,c);if(_.matrixWorldAutoUpdate===!0)_.updateMatrixWorld();if(i.parent===null&&i.matrixWorldAutoUpdate===!0)i.updateMatrixWorld();if(T0.enabled===!0&&T0.isPresenting===!0&&(N===null||N.isCompositing()===!1)){if(T0.cameraAutoUpdate===!0)T0.updateCamera(i);i=T0.getCamera()}if(_.isScene===!0)_.onBeforeRender(R,_,i,c);if(w=A0.get(_,h.length),w.init(i),w.state.textureUnits=Q0.getTextureUnits(),h.push(w),I.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),Y0.setFromProjectionMatrix(I,s6,i.reversedDepth),L0=this.localClippingEnabled,X0=V0.init(this.clippingPlanes,L0),P=m0.get(_,v.length),P.init(),v.push(P),T0.enabled===!0&&T0.isPresenting===!0){let x0=R.xr.getDepthSensingMesh();if(x0!==null)VZ(x0,i,-1/0,R.sortObjects)}if(VZ(_,i,0,R.sortObjects),P.finish(),f!==null)f.updateLights(w.state.lightsArray);if(R.sortObjects===!0)P.sort(K0,I0);if(N0=T0.enabled===!1||T0.isPresenting===!1||T0.hasDepthSensing()===!1,N0)d0.addToRenderList(P,_);if(this.info.render.frame++,this.info.autoReset===!0)this.info.reset();if(X0===!0)V0.beginShadows();let J0=w.state.shadowsArray;if(u0.render(J0,_,i),X0===!0)V0.endShadows();if((e&&N.hasRenderPass())===!1){let{opaque:x0,transmissive:w0}=P;if(w.setupLights(),i.isArrayCamera){let g0=i.cameras;if(w0.length>0)for(let l0=0,r0=g0.length;l0<r0;l0++){let QJ=g0[l0];WG(x0,w0,_,QJ)}if(N0)d0.render(_);for(let l0=0,r0=g0.length;l0<r0;l0++){let QJ=g0[l0];KG(P,_,QJ,QJ.viewport)}}else{if(w0.length>0)WG(x0,w0,_,i);if(N0)d0.render(_);KG(P,_,i)}}if(c!==null&&a===0)Q0.updateMultisampleRenderTarget(c),Q0.updateRenderTargetMipmap(c);if(e)N.end(R);if(_.isScene===!0)_.onAfterRender(R,_,i);if(C0.resetDefaultState(),p=-1,V=null,h.pop(),h.length>0){if(w=h[h.length-1],Q0.setTextureUnits(w.state.textureUnits),X0===!0)V0.setGlobalState(R.clippingPlanes,w.state.camera)}else w=null;if(v.pop(),v.length>0)P=v[v.length-1];else P=null;if(f!==null)f.renderEnd()};function VZ(_,i,Z0,e){if(_.visible===!1)return;if(_.layers.test(i.layers)){if(_.isGroup)Z0=_.renderOrder;else if(_.isLOD){if(_.autoUpdate===!0)_.update(i)}else if(_.isLightProbeGrid)w.pushLightProbeGrid(_);else if(_.isLight){if(w.pushLight(_),_.castShadow)w.pushShadow(_)}else if(_.isSprite){if(!_.frustumCulled||_.intersectsFrustum(Y0)){if(e)t.setFromMatrixPosition(_.matrixWorld).applyMatrix4(I);let x0=W0.update(_),w0=_.material;if(w0.visible)P.push(_,x0,w0,Z0,t.z,null,i)}}else if(_.isMesh||_.isLine||_.isPoints){if(!_.frustumCulled||_.intersectsFrustum(Y0)){let x0=W0.update(_),w0=_.material;if(e){if(_.boundingSphere!==void 0){if(_.boundingSphere===null)_.computeBoundingSphere();t.copy(_.boundingSphere.center)}else{if(x0.boundingSphere===null)x0.computeBoundingSphere();t.copy(x0.boundingSphere.center)}t.applyMatrix4(_.matrixWorld).applyMatrix4(I)}if(Array.isArray(w0)){let g0=x0.groups;for(let l0=0,r0=g0.length;l0<r0;l0++){let QJ=g0[l0],p0=w0[QJ.materialIndex];if(p0&&p0.visible)P.push(_,x0,p0,Z0,t.z,QJ,i)}}else if(w0.visible)P.push(_,x0,w0,Z0,t.z,null,i)}}}let S0=_.children;for(let x0=0,w0=S0.length;x0<w0;x0++)VZ(S0[x0],i,Z0,e)}function KG(_,i,Z0,e){let{opaque:J0,transmissive:S0,transparent:x0}=_;if(w.setupLightsView(Z0),X0===!0)V0.setGlobalState(R.clippingPlanes,Z0);if(e)C.viewport(k.copy(e));if(J0.length>0)o9(J0,i,Z0);if(S0.length>0)o9(S0,i,Z0);if(x0.length>0)o9(x0,i,Z0);C.buffers.depth.setTest(!0),C.buffers.depth.setMask(!0),C.buffers.color.setMask(!0),C.setPolygonOffset(!1)}function WG(_,i,Z0,e){if((Z0.isScene===!0?Z0.overrideMaterial:null)!==null)return;if(w.state.transmissionRenderTarget[e.id]===void 0){let p0=M0.has("EXT_color_buffer_half_float")||M0.has("EXT_color_buffer_float");w.state.transmissionRenderTarget[e.id]=new cJ(1,1,{generateMipmaps:!0,type:p0?OQ:GQ,minFilter:Z$,samples:Math.max(4,j0.samples),stencilBuffer:G,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:$J.workingColorSpace})}let S0=w.state.transmissionRenderTarget[e.id],x0=e.viewport||k;S0.setSize(x0.z*R.transmissionResolutionScale,x0.w*R.transmissionResolutionScale);let w0=R.getRenderTarget(),g0=R.getActiveCubeFace(),l0=R.getActiveMipmapLevel();if(R.setRenderTarget(S0),R.getClearColor(l),$0=R.getClearAlpha(),$0<1)R.setClearColor(16777215,0.5);if(R.clear(),N0)d0.render(Z0);let r0=R.toneMapping;R.toneMapping=ZQ;let QJ=e.viewport;if(e.viewport!==void 0)e.viewport=void 0;if(w.setupLightsView(e),X0===!0)V0.setGlobalState(R.clippingPlanes,e);if(o9(_,Z0,e),Q0.updateMultisampleRenderTarget(S0),Q0.updateRenderTargetMipmap(S0),M0.has("WEBGL_multisampled_render_to_texture")===!1){let p0=!1;for(let FJ=0,IJ=i.length;FJ<IJ;FJ++){let qJ=i[FJ],{object:NJ,geometry:SJ,material:h0,group:xJ}=qJ;if(h0.side===DQ&&NJ.layers.test(e.layers)){let GJ=h0.side;h0.side=hJ,h0.needsUpdate=!0,HG(NJ,Z0,e,SJ,h0,xJ),h0.side=GJ,h0.needsUpdate=!0,p0=!0}}if(p0===!0)Q0.updateMultisampleRenderTarget(S0),Q0.updateRenderTargetMipmap(S0)}if(R.setRenderTarget(w0,g0,l0),R.setClearColor(l,$0),QJ!==void 0)e.viewport=QJ;R.toneMapping=r0}function o9(_,i,Z0){let e=i.isScene===!0?i.overrideMaterial:null;for(let J0=0,S0=_.length;J0<S0;J0++){let x0=_[J0],{object:w0,geometry:g0,group:l0}=x0,r0=x0.material;if(r0.allowOverride===!0&&e!==null)r0=e;if(w0.layers.test(Z0.layers))HG(w0,i,Z0,g0,r0,l0)}}function HG(_,i,Z0,e,J0,S0){if(f!==null&&J0.isNodeMaterial)f.setObject(_,J0);if(_.onBeforeRender(R,i,Z0,e,J0,S0),_.modelViewMatrix.multiplyMatrices(Z0.matrixWorldInverse,_.matrixWorld),_.normalMatrix.getNormalMatrix(_.modelViewMatrix),J0.onBeforeRender(R,i,Z0,e,_,S0),J0.transparent===!0&&J0.side===DQ&&J0.forceSinglePass===!1)J0.side=hJ,J0.needsUpdate=!0,R.renderBufferDirect(Z0,i,e,J0,_,S0),J0.side=d$,J0.needsUpdate=!0,R.renderBufferDirect(Z0,i,e,J0,_,S0),J0.side=DQ;else R.renderBufferDirect(Z0,i,e,J0,_,S0);_.onAfterRender(R,i,Z0,e,J0,S0)}function a9(_,i,Z0){if(i.isScene!==!0)i=G0;let e=u.get(_),J0=w.state.lights,S0=w.state.shadowsArray,x0=J0.state.version,w0=U0.getParameters(_,J0.state,S0,i,Z0,w.state.lightProbeGridArray),g0=U0.getProgramCacheKey(w0),l0=e.programs;e.environment=_.isMeshStandardMaterial||_.isMeshLambertMaterial||_.isMeshPhongMaterial?i.environment:null,e.fog=i.fog;let r0=_.isMeshStandardMaterial||_.isMeshLambertMaterial&&!_.envMap||_.isMeshPhongMaterial&&!_.envMap;if(e.envMap=D0.get(_.envMap||e.environment,r0),e.envMapRotation=e.environment!==null&&_.envMap===null?i.environmentRotation:_.envMapRotation,l0===void 0)_.addEventListener("dispose",FQ),l0=new Map,e.programs=l0;let QJ=l0.get(g0);if(QJ!==void 0){if(e.currentProgram===QJ&&e.lightsStateVersion===x0)return FG(_,w0),QJ}else{if(w0.uniforms=U0.getUniforms(_),f!==null&&_.isNodeMaterial)f.build(_,Z0,w0);_.onBeforeCompile(w0,R),QJ=U0.acquireProgram(w0,g0),l0.set(g0,QJ),e.uniforms=w0.uniforms}let p0=e.uniforms;if(!_.isShaderMaterial&&!_.isRawShaderMaterial||_.clipping===!0)p0.clippingPlanes=V0.uniform;if(FG(_,w0),e.needsLights=kH(_),e.lightsStateVersion=x0,e.needsLights)p0.ambientLightColor.value=J0.state.ambient,p0.lightProbe.value=J0.state.probe,p0.sunLights.value=J0.state.sun,p0.sunLightShadows.value=J0.state.sunShadow,p0.directionalLights.value=J0.state.directional,p0.directionalLightShadows.value=J0.state.directionalShadow,p0.spotLights.value=J0.state.spot,p0.spotLightShadows.value=J0.state.spotShadow,p0.rectAreaLights.value=J0.state.rectArea,p0.ltc_1.value=J0.state.rectAreaLTC1,p0.ltc_2.value=J0.state.rectAreaLTC2,p0.pointLights.value=J0.state.point,p0.pointLightShadows.value=J0.state.pointShadow,p0.hemisphereLights.value=J0.state.hemi,p0.sunShadowMatrix.value=J0.state.sunShadowMatrix,p0.sunShadowCascade.value=J0.state.sunShadowCascade,p0.directionalShadowMatrix.value=J0.state.directionalShadowMatrix,p0.spotLightMatrix.value=J0.state.spotLightMatrix,p0.spotLightMap.value=J0.state.spotLightMap,p0.pointShadowMatrix.value=J0.state.pointShadowMatrix;return e.lightProbeGrid=w.state.lightProbeGridArray.length>0,e.currentProgram=QJ,e.uniformsList=null,QJ}function YG(_){if(_.uniformsList===null){let i=_.currentProgram.getUniforms();_.uniformsList=u9.seqWithValue(i.seq,_.uniforms)}return _.uniformsList}function FG(_,i){let Z0=u.get(_);Z0.outputColorSpace=i.outputColorSpace,Z0.batching=i.batching,Z0.batchingColor=i.batchingColor,Z0.instancing=i.instancing,Z0.instancingColor=i.instancingColor,Z0.instancingMorph=i.instancingMorph,Z0.skinning=i.skinning,Z0.morphTargets=i.morphTargets,Z0.morphNormals=i.morphNormals,Z0.morphColors=i.morphColors,Z0.morphTargetsCount=i.morphTargetsCount,Z0.numClippingPlanes=i.numClippingPlanes,Z0.numIntersection=i.numClipIntersection,Z0.vertexAlphas=i.vertexAlphas,Z0.vertexTangents=i.vertexTangents,Z0.toneMapping=i.toneMapping}function MH(_,i){if(_.length===0)return null;if(_.length===1)return _[0].texture!==null?_[0]:null;T.setFromMatrixPosition(i.matrixWorld);for(let Z0=0,e=_.length;Z0<e;Z0++){let J0=_[Z0];if(J0.texture!==null&&J0.boundingBox.containsPoint(T))return J0}return null}function PH(_,i,Z0,e,J0){if(i.isScene!==!0)i=G0;Q0.resetTextureUnits();let S0=i.fog,x0=e.isMeshStandardMaterial||e.isMeshLambertMaterial||e.isMeshPhongMaterial?i.environment:null,w0=c===null?R.outputColorSpace:c.isXRRenderTarget===!0?c.texture.colorSpace:$J.workingColorSpace,g0=e.isMeshStandardMaterial||e.isMeshLambertMaterial&&!e.envMap||e.isMeshPhongMaterial&&!e.envMap,l0=D0.get(e.envMap||x0,g0),r0=e.vertexColors===!0&&!!Z0.attributes.color&&Z0.attributes.color.itemSize===4,QJ=!!Z0.attributes.tangent&&(!!e.normalMap||e.anisotropy>0),p0=!!Z0.morphAttributes.position,FJ=!!Z0.morphAttributes.normal,IJ=!!Z0.morphAttributes.color,qJ=ZQ;if(e.toneMapped){if(c===null||c.isXRRenderTarget===!0)qJ=R.toneMapping}let NJ=Z0.morphAttributes.position||Z0.morphAttributes.normal||Z0.morphAttributes.color,SJ=NJ!==void 0?NJ.length:0,h0=u.get(e),xJ=w.state.lights;if(X0===!0){if(L0===!0||_!==V){let OJ=_===V&&e.id===p;V0.setState(e,_,OJ)}}let GJ=!1;if(e.version===h0.__version){if(h0.needsLights&&h0.lightsStateVersion!==xJ.state.version)GJ=!0;else if(h0.outputColorSpace!==w0)GJ=!0;else if(J0.isBatchedMesh&&h0.batching===!1)GJ=!0;else if(!J0.isBatchedMesh&&h0.batching===!0)GJ=!0;else if(J0.isBatchedMesh&&h0.batchingColor===!0&&J0._colorsTexture===null)GJ=!0;else if(J0.isBatchedMesh&&h0.batchingColor===!1&&J0._colorsTexture!==null)GJ=!0;else if(J0.isInstancedMesh&&h0.instancing===!1)GJ=!0;else if(!J0.isInstancedMesh&&h0.instancing===!0)GJ=!0;else if(J0.isSkinnedMesh&&h0.skinning===!1)GJ=!0;else if(!J0.isSkinnedMesh&&h0.skinning===!0)GJ=!0;else if(J0.isInstancedMesh&&h0.instancingColor===!0&&J0.instanceColor===null)GJ=!0;else if(J0.isInstancedMesh&&h0.instancingColor===!1&&J0.instanceColor!==null)GJ=!0;else if(J0.isInstancedMesh&&h0.instancingMorph===!0&&J0.morphTexture===null)GJ=!0;else if(J0.isInstancedMesh&&h0.instancingMorph===!1&&J0.morphTexture!==null)GJ=!0;else if(h0.envMap!==l0)GJ=!0;else if(e.fog===!0&&h0.fog!==S0)GJ=!0;else if(h0.numClippingPlanes!==void 0&&(h0.numClippingPlanes!==V0.numPlanes||h0.numIntersection!==V0.numIntersection))GJ=!0;else if(h0.vertexAlphas!==r0)GJ=!0;else if(h0.vertexTangents!==QJ)GJ=!0;else if(h0.morphTargets!==p0)GJ=!0;else if(h0.morphNormals!==FJ)GJ=!0;else if(h0.morphColors!==IJ)GJ=!0;else if(h0.toneMapping!==qJ)GJ=!0;else if(h0.morphTargetsCount!==SJ)GJ=!0;else if(!!h0.lightProbeGrid!==w.state.lightProbeGridArray.length>0)GJ=!0}else GJ=!0,h0.__version=e.version;let sJ=h0.currentProgram;if(GJ===!0){if(sJ=a9(e,i,J0),f&&e.isNodeMaterial)f.onUpdateProgram(e,sJ,h0)}let UQ=!1,yQ=!1,I$=!1,XJ=sJ.getUniforms(),BJ=h0.uniforms;if(C.useProgram(sJ.program))UQ=!0,yQ=!0,I$=!0;if(e.id!==p)p=e.id,yQ=!0;if(h0.needsLights){let OJ=MH(w.state.lightProbeGridArray,J0);if(h0.lightProbeGrid!==OJ)h0.lightProbeGrid=OJ,yQ=!0}if(UQ||V!==_){if(C.buffers.depth.getReversed()&&_.reversedDepth!==!0)_._reversedDepth=!0,_.updateProjectionMatrix();XJ.setValue(y,"projectionMatrix",_.projectionMatrix),XJ.setValue(y,"viewMatrix",_.matrixWorldInverse);let bQ=XJ.map.cameraPosition;if(bQ!==void 0)bQ.setValue(y,d.setFromMatrixPosition(_.matrixWorld));if(j0.logarithmicDepthBuffer)XJ.setValue(y,"logDepthBufFC",2/(Math.log(_.far+1)/Math.LN2));if(e.isMeshPhongMaterial||e.isMeshToonMaterial||e.isMeshLambertMaterial||e.isMeshBasicMaterial||e.isMeshStandardMaterial||e.isShaderMaterial)XJ.setValue(y,"isOrthographic",_.isOrthographicCamera===!0);if(V!==_)V=_,yQ=!0,I$=!0}if(h0.needsLights){if(xJ.state.sunShadowMap.length>0)XJ.setValue(y,"sunShadowMap",xJ.state.sunShadowMap,Q0);if(xJ.state.directionalShadowMap.length>0)XJ.setValue(y,"directionalShadowMap",xJ.state.directionalShadowMap,Q0);if(xJ.state.spotShadowMap.length>0)XJ.setValue(y,"spotShadowMap",xJ.state.spotShadowMap,Q0);if(xJ.state.pointShadowMap.length>0)XJ.setValue(y,"pointShadowMap",xJ.state.pointShadowMap,Q0)}if(J0.isSkinnedMesh){XJ.setOptional(y,J0,"bindMatrix"),XJ.setOptional(y,J0,"bindMatrixInverse");let OJ=J0.skeleton;if(OJ){if(OJ.boneTexture===null)OJ.computeBoneTexture();XJ.setValue(y,"boneTexture",OJ.boneTexture,Q0)}}if(J0.isBatchedMesh){if(XJ.setOptional(y,J0,"batchingTexture"),XJ.setValue(y,"batchingTexture",J0._matricesTexture,Q0),XJ.setOptional(y,J0,"batchingIdTexture"),XJ.setValue(y,"batchingIdTexture",J0._indirectTexture,Q0),XJ.setOptional(y,J0,"batchingColorTexture"),J0._colorsTexture!==null)XJ.setValue(y,"batchingColorTexture",J0._colorsTexture,Q0)}let hQ=Z0.morphAttributes;if(hQ.position!==void 0||hQ.normal!==void 0||hQ.color!==void 0)KJ.update(J0,Z0,sJ);if(yQ||h0.receiveShadow!==J0.receiveShadow)h0.receiveShadow=J0.receiveShadow,XJ.setValue(y,"receiveShadow",J0.receiveShadow);if((e.isMeshStandardMaterial||e.isMeshLambertMaterial||e.isMeshPhongMaterial)&&e.envMap===null&&i.environment!==null)BJ.envMapIntensity.value=i.environmentIntensity;if(BJ.dfgLUT!==void 0)BJ.dfgLUT.value=v5();if(yQ){if(XJ.setValue(y,"toneMappingExposure",R.toneMappingExposure),h0.needsLights)BH(BJ,I$);if(S0&&e.fog===!0)f0.refreshFogUniforms(BJ,S0);if(f0.refreshMaterialUniforms(BJ,e,r,s,w.state.transmissionRenderTarget[_.id]),h0.needsLights&&h0.lightProbeGrid){let OJ=h0.lightProbeGrid;BJ.probesSH.value=OJ.texture,BJ.probesMin.value.copy(OJ.boundingBox.min),BJ.probesMax.value.copy(OJ.boundingBox.max),BJ.probesResolution.value.copy(OJ.resolution)}u9.upload(y,YG(h0),BJ,Q0)}if(e.isShaderMaterial&&e.uniformsNeedUpdate===!0)u9.upload(y,YG(h0),BJ,Q0),e.uniformsNeedUpdate=!1;if(e.isSpriteMaterial)XJ.setValue(y,"center",J0.center);if(XJ.setValue(y,"modelViewMatrix",J0.modelViewMatrix),XJ.setValue(y,"normalMatrix",J0.normalMatrix),XJ.setValue(y,"modelMatrix",J0.matrixWorld),e.uniformsGroups!==void 0){let OJ=e.uniformsGroups;for(let bQ=0,_$=OJ.length;bQ<_$;bQ++){let XG=OJ[bQ];y0.update(XG,sJ),y0.bind(XG,sJ)}}return sJ}function BH(_,i){_.ambientLightColor.needsUpdate=i,_.lightProbe.needsUpdate=i,_.sunLights.needsUpdate=i,_.sunLightShadows.needsUpdate=i,_.directionalLights.needsUpdate=i,_.directionalLightShadows.needsUpdate=i,_.pointLights.needsUpdate=i,_.pointLightShadows.needsUpdate=i,_.spotLights.needsUpdate=i,_.spotLightShadows.needsUpdate=i,_.rectAreaLights.needsUpdate=i,_.hemisphereLights.needsUpdate=i}function kH(_){return _.isMeshLambertMaterial||_.isMeshToonMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isShadowMaterial||_.isShaderMaterial&&_.lights===!0}this.getActiveCubeFace=function(){return m},this.getActiveMipmapLevel=function(){return a},this.getRenderTarget=function(){return c},this.setRenderTargetTextures=function(_,i,Z0){let e=u.get(_);if(e.__autoAllocateDepthBuffer=_.resolveDepthBuffer===!1,e.__autoAllocateDepthBuffer===!1)e.__useRenderToTexture=!1;u.get(_.texture).__webglTexture=i,u.get(_.depthTexture).__webglTexture=e.__autoAllocateDepthBuffer?void 0:Z0,e.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(_,i){let Z0=u.get(_);Z0.__webglFramebuffer=i,Z0.__useDefaultFramebuffer=i===void 0},this.setRenderTarget=function(_,i=0,Z0=0){c=_,m=i,a=Z0;let e=null,J0=!1,S0=!1;if(_){let w0=u.get(_);if(w0.__useDefaultFramebuffer!==void 0){C.bindFramebuffer(y.FRAMEBUFFER,w0.__webglFramebuffer),k.copy(_.viewport),A.copy(_.scissor),S=_.scissorTest,C.viewport(k),C.scissor(A),C.setScissorTest(S),p=-1;return}else if(w0.__webglFramebuffer===void 0)Q0.setupRenderTarget(_);else if(w0.__hasExternalTextures)Q0.rebindTextures(_,u.get(_.texture).__webglTexture,u.get(_.depthTexture).__webglTexture);else if(_.depthBuffer){let r0=_.depthTexture;if(w0.__boundDepthTexture!==r0){if(r0!==null&&u.has(r0)&&(_.width!==r0.image.width||_.height!==r0.image.height))throw Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Q0.setupDepthRenderbuffer(_)}}let g0=_.texture;if(g0.isData3DTexture||g0.isDataArrayTexture||g0.isCompressedArrayTexture)S0=!0;let l0=u.get(_).__webglFramebuffer;if(_.isWebGLCubeRenderTarget){if(Array.isArray(l0[i]))e=l0[i][Z0];else e=l0[i];J0=!0}else if(_.samples>0&&Q0.useMultisampledRTT(_)===!1)e=u.get(_).__webglMultisampledFramebuffer;else if(Array.isArray(l0))e=l0[Z0];else e=l0;k.copy(_.viewport),A.copy(_.scissor),S=_.scissorTest}else k.copy(v0).multiplyScalar(r).floor(),A.copy(k0).multiplyScalar(r).floor(),S=a0;if(Z0!==0)e=b;if(C.bindFramebuffer(y.FRAMEBUFFER,e))C.drawBuffers(_,e);if(C.viewport(k),C.scissor(A),C.setScissorTest(S),J0){let w0=u.get(_.texture);y.framebufferTexture2D(y.FRAMEBUFFER,y.COLOR_ATTACHMENT0,y.TEXTURE_CUBE_MAP_POSITIVE_X+i,w0.__webglTexture,Z0)}else if(S0){let w0=i;for(let g0=0;g0<_.textures.length;g0++){let l0=u.get(_.textures[g0]);y.framebufferTextureLayer(y.FRAMEBUFFER,y.COLOR_ATTACHMENT0+g0,l0.__webglTexture,Z0,w0)}}else if(_!==null&&Z0!==0){let w0=u.get(_.texture);y.framebufferTexture2D(y.FRAMEBUFFER,y.COLOR_ATTACHMENT0,y.TEXTURE_2D,w0.__webglTexture,Z0)}p=-1};function UG(_){let i=u.get(_);if(i.__readFormat!==_.format||i.__readType!==_.type)i.__readFormat=_.format,i.__readType=_.type,i.__formatReadable=j0.textureFormatReadable(_.format),i.__typeReadable=j0.textureTypeReadable(_.type);return i}if(this.readRenderTargetPixels=function(_,i,Z0,e,J0,S0,x0,w0=0){if(!(_&&_.isWebGLRenderTarget)){n0("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let g0=u.get(_).__webglFramebuffer;if(_.isWebGLCubeRenderTarget&&x0!==void 0)g0=g0[x0];if(g0){C.bindFramebuffer(y.FRAMEBUFFER,g0);try{let l0=_.textures[w0],r0=l0.format,QJ=l0.type;if(_.textures.length>1)y.readBuffer(y.COLOR_ATTACHMENT0+w0);let p0=UG(l0);if(p0.__formatReadable===!1){n0("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(p0.__typeReadable===!1){n0("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}if(i>=0&&i<=_.width-e&&(Z0>=0&&Z0<=_.height-J0))y.readPixels(i,Z0,e,J0,H0.convert(r0),H0.convert(QJ),S0)}finally{let l0=c!==null?u.get(c).__webglFramebuffer:null;C.bindFramebuffer(y.FRAMEBUFFER,l0)}}},this.readRenderTargetPixelsAsync=async function(_,i,Z0,e,J0,S0,x0,w0=0){if(!(_&&_.isWebGLRenderTarget))throw Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let g0=u.get(_).__webglFramebuffer;if(_.isWebGLCubeRenderTarget&&x0!==void 0)g0=g0[x0];if(g0)if(i>=0&&i<=_.width-e&&(Z0>=0&&Z0<=_.height-J0)){C.bindFramebuffer(y.FRAMEBUFFER,g0);let l0=_.textures[w0],r0=l0.format,QJ=l0.type;if(_.textures.length>1)y.readBuffer(y.COLOR_ATTACHMENT0+w0);let p0=UG(l0);if(p0.__formatReadable===!1)throw Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(p0.__typeReadable===!1)throw Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let FJ=y.createBuffer();y.bindBuffer(y.PIXEL_PACK_BUFFER,FJ),y.bufferData(y.PIXEL_PACK_BUFFER,S0.byteLength,y.STREAM_READ),y.readPixels(i,Z0,e,J0,H0.convert(r0),H0.convert(QJ),0),y.bindBuffer(y.PIXEL_PACK_BUFFER,null);let IJ=c!==null?u.get(c).__webglFramebuffer:null;C.bindFramebuffer(y.FRAMEBUFFER,IJ);let qJ=y.fenceSync(y.SYNC_GPU_COMMANDS_COMPLETE,0);return y.flush(),await iK(y,qJ,4),y.bindBuffer(y.PIXEL_PACK_BUFFER,FJ),y.getBufferSubData(y.PIXEL_PACK_BUFFER,0,S0),y.bindBuffer(y.PIXEL_PACK_BUFFER,null),y.deleteBuffer(FJ),y.deleteSync(qJ),S0}else throw Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(_,i=null,Z0=0){let e=Math.pow(2,-Z0),J0=Math.floor(_.image.width*e),S0=Math.floor(_.image.height*e),x0=i!==null?i.x:0,w0=i!==null?i.y:0;Q0.setTexture2D(_,0),y.copyTexSubImage2D(y.TEXTURE_2D,Z0,0,0,x0,w0,J0,S0),C.unbindTexture()},this.copyTextureToTexture=function(_,i,Z0=null,e=null,J0=0,S0=0){let x0,w0,g0,l0,r0,QJ,p0,FJ,IJ,qJ=_.isCompressedTexture?_.mipmaps[S0]:_.image;if(Z0!==null)x0=Z0.max.x-Z0.min.x,w0=Z0.max.y-Z0.min.y,g0=Z0.isBox3?Z0.max.z-Z0.min.z:1,l0=Z0.min.x,r0=Z0.min.y,QJ=Z0.isBox3?Z0.min.z:0;else{let BJ=Math.pow(2,-J0);if(x0=Math.floor(qJ.width*BJ),w0=Math.floor(qJ.height*BJ),_.isDataArrayTexture)g0=qJ.depth;else if(_.isData3DTexture)g0=Math.floor(qJ.depth*BJ);else g0=1;l0=0,r0=0,QJ=0}if(e!==null)p0=e.x,FJ=e.y,IJ=e.z;else p0=0,FJ=0,IJ=0;let NJ=H0.convert(i.format),SJ=H0.convert(i.type),h0;if(i.isData3DTexture)Q0.setTexture3D(i,0),h0=y.TEXTURE_3D;else if(i.isDataArrayTexture||i.isCompressedArrayTexture)Q0.setTexture2DArray(i,0),h0=y.TEXTURE_2D_ARRAY;else Q0.setTexture2D(i,0),h0=y.TEXTURE_2D;C.activeTexture(y.TEXTURE0),C.pixelStorei(y.UNPACK_FLIP_Y_WEBGL,i.flipY),C.pixelStorei(y.UNPACK_PREMULTIPLY_ALPHA_WEBGL,i.premultiplyAlpha),C.pixelStorei(y.UNPACK_ALIGNMENT,i.unpackAlignment);let xJ=C.getParameter(y.UNPACK_ROW_LENGTH),GJ=C.getParameter(y.UNPACK_IMAGE_HEIGHT),sJ=C.getParameter(y.UNPACK_SKIP_PIXELS),UQ=C.getParameter(y.UNPACK_SKIP_ROWS),yQ=C.getParameter(y.UNPACK_SKIP_IMAGES);C.pixelStorei(y.UNPACK_ROW_LENGTH,qJ.width),C.pixelStorei(y.UNPACK_IMAGE_HEIGHT,qJ.height),C.pixelStorei(y.UNPACK_SKIP_PIXELS,l0),C.pixelStorei(y.UNPACK_SKIP_ROWS,r0),C.pixelStorei(y.UNPACK_SKIP_IMAGES,QJ);let I$=_.isDataArrayTexture||_.isData3DTexture,XJ=i.isDataArrayTexture||i.isData3DTexture;if(_.isDepthTexture){let BJ=u.get(_),hQ=u.get(i),OJ=u.get(BJ.__renderTarget),bQ=u.get(hQ.__renderTarget);C.bindFramebuffer(y.READ_FRAMEBUFFER,OJ.__webglFramebuffer),C.bindFramebuffer(y.DRAW_FRAMEBUFFER,bQ.__webglFramebuffer);for(let _$=0;_$<g0;_$++){if(I$)y.framebufferTextureLayer(y.READ_FRAMEBUFFER,y.COLOR_ATTACHMENT0,u.get(_).__webglTexture,J0,QJ+_$),y.framebufferTextureLayer(y.DRAW_FRAMEBUFFER,y.COLOR_ATTACHMENT0,u.get(i).__webglTexture,S0,IJ+_$);y.blitFramebuffer(l0,r0,x0,w0,p0,FJ,x0,w0,y.DEPTH_BUFFER_BIT,y.NEAREST)}C.bindFramebuffer(y.READ_FRAMEBUFFER,null),C.bindFramebuffer(y.DRAW_FRAMEBUFFER,null)}else if(J0!==0||_.isRenderTargetTexture||u.has(_)){let BJ=u.get(_),hQ=u.get(i);C.bindFramebuffer(y.READ_FRAMEBUFFER,x),C.bindFramebuffer(y.DRAW_FRAMEBUFFER,j);for(let OJ=0;OJ<g0;OJ++){if(I$)y.framebufferTextureLayer(y.READ_FRAMEBUFFER,y.COLOR_ATTACHMENT0,BJ.__webglTexture,J0,QJ+OJ);else y.framebufferTexture2D(y.READ_FRAMEBUFFER,y.COLOR_ATTACHMENT0,y.TEXTURE_2D,BJ.__webglTexture,J0);if(XJ)y.framebufferTextureLayer(y.DRAW_FRAMEBUFFER,y.COLOR_ATTACHMENT0,hQ.__webglTexture,S0,IJ+OJ);else y.framebufferTexture2D(y.DRAW_FRAMEBUFFER,y.COLOR_ATTACHMENT0,y.TEXTURE_2D,hQ.__webglTexture,S0);if(J0!==0)y.blitFramebuffer(l0,r0,x0,w0,p0,FJ,x0,w0,y.COLOR_BUFFER_BIT,y.NEAREST);else if(XJ)y.copyTexSubImage3D(h0,S0,p0,FJ,IJ+OJ,l0,r0,x0,w0);else y.copyTexSubImage2D(h0,S0,p0,FJ,l0,r0,x0,w0)}C.bindFramebuffer(y.READ_FRAMEBUFFER,null),C.bindFramebuffer(y.DRAW_FRAMEBUFFER,null)}else if(XJ)if(_.isDataTexture||_.isData3DTexture)y.texSubImage3D(h0,S0,p0,FJ,IJ,x0,w0,g0,NJ,SJ,qJ.data);else if(i.isCompressedArrayTexture)y.compressedTexSubImage3D(h0,S0,p0,FJ,IJ,x0,w0,g0,NJ,qJ.data);else y.texSubImage3D(h0,S0,p0,FJ,IJ,x0,w0,g0,NJ,SJ,qJ);else if(_.isDataTexture)y.texSubImage2D(y.TEXTURE_2D,S0,p0,FJ,x0,w0,NJ,SJ,qJ.data);else if(_.isCompressedTexture)y.compressedTexSubImage2D(y.TEXTURE_2D,S0,p0,FJ,qJ.width,qJ.height,NJ,qJ.data);else y.texSubImage2D(y.TEXTURE_2D,S0,p0,FJ,x0,w0,NJ,SJ,qJ);if(C.pixelStorei(y.UNPACK_ROW_LENGTH,xJ),C.pixelStorei(y.UNPACK_IMAGE_HEIGHT,GJ),C.pixelStorei(y.UNPACK_SKIP_PIXELS,sJ),C.pixelStorei(y.UNPACK_SKIP_ROWS,UQ),C.pixelStorei(y.UNPACK_SKIP_IMAGES,yQ),S0===0&&i.generateMipmaps)y.generateMipmap(h0);C.unbindTexture()},this.initRenderTarget=function(_){if(u.get(_).__webglFramebuffer===void 0)Q0.setupRenderTarget(_)},this.initTexture=function(_){if(_.isCubeTexture)Q0.setTextureCube(_,0);else if(_.isData3DTexture)Q0.setTexture3D(_,0);else if(_.isDataArrayTexture||_.isCompressedArrayTexture)Q0.setTexture2DArray(_,0);else Q0.setTexture2D(_,0);C.unbindTexture()},this.resetState=function(){m=0,a=0,c=null,C.reset(),C0.reset()},typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return s6}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(J){this._outputColorSpace=J;let Q=this.getContext();Q.drawingBufferColorSpace=$J._getDrawingBufferColorSpace(J),Q.unpackColorSpace=$J._getUnpackColorSpace()}}class y7 extends o${constructor(){super();this.name="RoomEnvironment",this.position.y=-3.5;let J=new HQ;J.deleteAttribute("uv");let Q=new e$({side:hJ}),$=new e$,Z=new QZ(16777215,900,28,2);Z.position.set(0.418,16.199,0.3),this.add(Z);let G=new VJ(J,Q);G.position.set(-0.757,13.219,0.717),G.scale.set(31.713,28.305,28.591),this.add(G);let K=new l8(J,$,6),W=new CJ;W.position.set(-10.906,2.009,1.846),W.rotation.set(0,-0.195,0),W.scale.set(2.328,7.905,4.651),W.updateMatrix(),K.setMatrixAt(0,W.matrix),W.position.set(-5.607,-0.754,-0.758),W.rotation.set(0,0.994,0),W.scale.set(1.97,1.534,3.955),W.updateMatrix(),K.setMatrixAt(1,W.matrix),W.position.set(6.167,0.857,7.803),W.rotation.set(0,0.561,0),W.scale.set(3.927,6.285,3.687),W.updateMatrix(),K.setMatrixAt(2,W.matrix),W.position.set(-2.017,0.018,6.124),W.rotation.set(0,0.333,0),W.scale.set(2.002,4.566,2.064),W.updateMatrix(),K.setMatrixAt(3,W.matrix),W.position.set(2.291,-0.756,-2.621),W.rotation.set(0,-0.286,0),W.scale.set(1.546,1.552,1.496),W.updateMatrix(),K.setMatrixAt(4,W.matrix),W.position.set(-2.193,-0.369,-5.547),W.rotation.set(0,0.516,0),W.scale.set(3.875,3.487,2.986),W.updateMatrix(),K.setMatrixAt(5,W.matrix),this.add(K);let H=new VJ(J,Z9(50));H.position.set(-16.116,14.37,8.208),H.scale.set(0.1,2.428,2.739),this.add(H);let F=new VJ(J,Z9(50));F.position.set(-16.109,18.021,-8.207),F.scale.set(0.1,2.425,2.751),this.add(F);let Y=new VJ(J,Z9(17));Y.position.set(14.904,12.198,-1.832),Y.scale.set(0.15,4.265,6.331),this.add(Y);let X=new VJ(J,Z9(43));X.position.set(-0.462,8.89,14.52),X.scale.set(4.38,5.441,0.088),this.add(X);let E=new VJ(J,Z9(20));E.position.set(3.235,11.486,-12.541),E.scale.set(2.5,2,0.1),this.add(E);let U=new VJ(J,Z9(100));U.position.set(0,20,0),U.scale.set(1,0.1,1),this.add(U)}dispose(){let J=new Set;this.traverse((Q)=>{if(Q.isMesh)J.add(Q.geometry),J.add(Q.material)});for(let Q of J)Q.dispose()}}function Z9(J){return new a8({color:0,emissive:16777215,emissiveIntensity:J})}function dW(J,Q=!1){let $=J[0].index!==null,Z=new Set(Object.keys(J[0].attributes)),G=new Set(Object.keys(J[0].morphAttributes)),K={},W={},H=J[0].morphTargetsRelative,F=new AJ,Y=0;for(let X=0;X<J.length;++X){let E=J[X],U=0;if($!==(E.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+X+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let D in E.attributes){if(!Z.has(D))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+X+'. All geometries must have compatible attributes; make sure "'+D+'" attribute exists among all geometries, or in none of them.'),null;if(K[D]===void 0)K[D]=[];K[D].push(E.attributes[D]),U++}if(U!==Z.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+X+". Make sure all geometries have the same number of attributes."),null;if(H!==E.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+X+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let D in E.morphAttributes){if(!G.has(D))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+X+".  .morphAttributes must be consistent throughout all geometries."),null;if(W[D]===void 0)W[D]=[];W[D].push(E.morphAttributes[D])}if(Q){let D;if($)D=E.index.count;else if(E.attributes.position!==void 0)D=E.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+X+". The geometry must have either an index or a position attribute"),null;F.addGroup(Y,D,X),Y+=D}}if($){let X=0,E=[];for(let U=0;U<J.length;++U){let D=J[U].index;for(let q=0;q<D.count;++q)E.push(D.getX(q)+X);X+=J[U].attributes.position.count}F.setIndex(E)}for(let X in K){let E=uW(K[X]);if(!E)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+X+" attribute."),null;F.setAttribute(X,E)}for(let X in W){let E=W[X][0].length;if(E===0)continue;F.morphAttributes=F.morphAttributes||{},F.morphAttributes[X]=[];for(let U=0;U<E;++U){let D=[];for(let M=0;M<W[X].length;++M)D.push(W[X][M][U]);let q=uW(D);if(!q)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+X+" morphAttribute."),null;F.morphAttributes[X].push(q)}}return F}function uW(J){let Q,$,Z,G=-1,K=0;for(let Y=0;Y<J.length;++Y){let X=J[Y];if(Q===void 0)Q=X.array.constructor;if(Q!==X.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if($===void 0)$=X.itemSize;if($!==X.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(Z===void 0)Z=X.normalized;if(Z!==X.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(G===-1)G=X.gpuType;if(G!==X.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;K+=X.count*$}let W=new Q(K),H=new pJ(W,$,Z),F=0;for(let Y=0;Y<J.length;++Y){let X=J[Y];if(X.isInterleavedBufferAttribute){let E=F/$;for(let U=0,D=X.count;U<D;U++)for(let q=0;q<$;q++){let M=X.getComponent(U,q);H.setComponent(U+E,q,M)}}else W.set(X.array,F);F+=X.count*$}if(G!==void 0)H.gpuType=G;return H}var G9=Math.PI/180,q$=(J,Q)=>typeof J==="number"&&isFinite(J)?J:Q,kJ=(J,Q)=>Math.max(0.001,q$(J,Q));function y5(J,Q,$,Z){let G=Math.max(4,Math.round(J)),K=new F$,W=G*16;for(let H=0;H<=W;H++){let F=H/W*Math.PI*2,Y=F/(Math.PI*2)*G%1,X=Y<0.15?Y/0.15:Y<0.45?1:Y<0.6?1-(Y-0.45)/0.15:0,E=Q-$+$*X;H===0?K.moveTo(E*Math.cos(F),E*Math.sin(F)):K.lineTo(E*Math.cos(F),E*Math.sin(F))}if(Z>0){let H=new J$;H.absarc(0,0,Z,0,Math.PI*2,!0),K.holes.push(H)}return K}function cW(J,Q){let $=new f9(J.map((Z)=>new n(...Z)),!1,"catmullrom",0.2);return new b9($,Math.max(24,J.length*16),Q,20,!1)}var h5={box:(J)=>{let[Q,$,Z]=["w","h","d"].map((Y,X)=>kJ(J.size?.[X]??J[Y],1)),G=Math.min(q$(J.radius,0),Q/2,$/2,Z/2);if(G<=0)return new HQ(Q,$,Z);let K=new F$,W=Q/2-G,H=$/2-G;K.absarc(W,H,G,0,Math.PI/2),K.absarc(-W,H,G,Math.PI/2,Math.PI),K.absarc(-W,-H,G,Math.PI,1.5*Math.PI),K.absarc(W,-H,G,1.5*Math.PI,2*Math.PI);let F=new U$(K,{depth:Math.max(0.001,Z-2*G),bevelEnabled:!0,bevelThickness:G,bevelSize:0,bevelSegments:6,curveSegments:8});return F.translate(0,0,-(Z-2*G)/2),F},cylinder:(J)=>new a$(q$(J.top,kJ(J.r,0.5)),kJ(J.r,0.5),kJ(J.h,1),64,1,J.open===!0),cone:(J)=>new r$(kJ(J.r,0.5),kJ(J.h,1),64),sphere:(J)=>new y9(kJ(J.r,0.5),48,32),capsule:(J)=>new j9(kJ(J.r,0.3),Math.max(0,kJ(J.h,1)-2*kJ(J.r,0.3)),12,32),torus:(J)=>new h9(kJ(J.r,1),kJ(J.tube,0.25),32,96).rotateX(Math.PI/2),tube:(J)=>{let Q=kJ(J.r,0.5),$=Math.min(q$(J.inner,Q*0.7),Q*0.98),Z=kJ(J.h,1),G=new J$().moveTo($,-Z/2).lineTo(Q,-Z/2).lineTo(Q,Z/2).lineTo($,Z/2).lineTo($,-Z/2);return new t$(G.getPoints(),64)},gear:(J)=>{let Q=kJ(J.r,1),$=kJ(J.w,0.3),Z=new U$(y5(q$(J.teeth,12),Q,q$(J.tooth,Q*0.18),Math.max(0,q$(J.hole,0))),{depth:$,bevelEnabled:!0,bevelThickness:$*0.08,bevelSize:$*0.06,bevelSegments:2,curveSegments:4});return Z.translate(0,0,-$/2),Z.rotateX(Math.PI/2)},lathe:(J)=>new t$((J.profile||[[0,0],[0.5,0],[0.5,1],[0,1]]).map((Q)=>new P0(Math.max(0,+Q[0]||0),+Q[1]||0)),64),extrude:(J)=>{let Q=J.outline||J.points||[[-0.5,-0.5],[0.5,-0.5],[0.5,0.5],[-0.5,0.5]],$=new F$(Q.map((K)=>new P0(+K[0]||0,+K[1]||0))),Z=kJ(J.depth,0.2);return new U$($,{depth:Z,bevelEnabled:!0,bevelThickness:Z*0.1,bevelSize:Z*0.08,bevelSegments:3}).translate(0,0,-Z/2)},pipe:(J)=>cW((J.points||[[0,0,0],[0,1,0]]).filter(Array.isArray),kJ(J.r,0.08)),arrow:(J)=>{let Q=(J.points||[[0,0,0],[0,1,0]]).filter(Array.isArray).map((X)=>new n(...X)),$=kJ(J.r,0.06),Z=kJ(J.headLen,$*5),G=kJ(J.headR,$*2.6),K=Q.at(-1),W=K.clone().sub(Q.at(-2)).normalize(),H=K.clone().addScaledVector(W,-Z),F=cW([...Q.slice(0,-1),H].map((X)=>X.toArray()),$),Y=new r$(G,Z,32).translate(0,Z/2,0);return Y.applyQuaternion(new KQ().setFromUnitVectors(new n(0,1,0),W)),Y.translate(H.x,H.y,H.z),dW([F.toNonIndexed(),Y.toNonIndexed()])}};function b5(J,Q,$,Z){let G=$[J],K=G?G[Z?"dark":"light"][J==="white"||J==="light-gray"?"fill":"stroke"]:/^#/.test(J)?J:"#7B77F0",W={steel:["#B8BEC8","metal"],gold:["#E8B54A","metal"],brass:["#D2A84E","metal"],copper:["#D08A5C","metal"],wood:["#B9895A","matte"],rubber:["#2B2B30","matte"]}[Q],H=new i0(W?W[0]:K);switch(W?W[1]:Q){case"metal":return new cQ({color:H,metalness:1,roughness:0.28,envMapIntensity:1.1});case"matte":return new cQ({color:H,roughness:0.85,metalness:0});case"glass":return new cQ({color:H,roughness:0.05,metalness:0,transmission:0.92,thickness:0.4,ior:1.45,transparent:!0});case"glow":return new cQ({color:H,emissive:H,emissiveIntensity:1.4,roughness:0.4});default:return new cQ({color:H,roughness:0.32,metalness:0,clearcoat:0.6,clearcoatRoughness:0.25})}}var x5=(J)=>{let Q=0,$=1,Z;for(let K=0;K<20;K++){let W=(Q+$)/2;Z=3*(1-W)*(1-W)*W*0.32+3*(1-W)*W*W*0+W*W*W,Z<J?Q=W:$=W}let G=(Q+$)/2;return 3*(1-G)*(1-G)*G*0.72+3*(1-G)*G*G*1+G*G*G};class h7{constructor(J,Q,$){this.warnings=[],this.node=J;let Z=J.clientWidth||Q.w,G=J.clientHeight||Q.h,K=new f7({antialias:!0,alpha:!0,preserveDrawingBuffer:!0});K.setPixelRatio(Math.min(2,window.devicePixelRatio||1)),K.setSize(Z,G),K.setClearColor(0,0),K.outputColorSpace=j8,K.toneMapping=_9,K.toneMappingExposure=1.05,K.shadowMap.enabled=!0,K.shadowMap.type=P8,J.appendChild(K.domElement),this.renderer=K;let W=new o$,H=new d9(K);W.environment=H.fromScene(new y7,0.04).texture,H.dispose();let F=new $Z(16777215,1.6);F.castShadow=!0,F.shadow.mapSize.set(1024,1024),F.shadow.radius=6,W.add(F,new t8(16777215,8947882,0.5)),this.scene=W;let Y=[];for(let L of Q.parts){let O;try{O=h5[L.kind](L.params)}catch(P){this.warnings.push(`part ${L.n} ${L.kind}: ${P.message}`),O=new HQ(0.2,0.2,0.2)}let z=new VJ(O,b5(L.color,L.mat,$.palette,$.dark));z.castShadow=!0,z.receiveShadow=!0;let T=new zQ;T.position.set(...L.at),T.rotation.set(L.rot[0]*G9,L.rot[1]*G9,L.rot[2]*G9),T.scale.set(...L.scale),T.add(z),T.userData={base:{at:L.at.slice(),rot:T.rotation.clone(),scale:T.scale.clone()},motions:L.motions},Y.push({holder:T,mesh:z,parent:L.parent})}let X=new zQ;for(let L of Y)(L.parent!=null&&Y[L.parent]&&Y[L.parent]!==L?Y[L.parent].holder:X).add(L.holder);W.add(X),this.parts=Y,X.updateMatrixWorld(!0);let E=new WQ().setFromObject(X);if(E.isEmpty())E.set(new n(-1,-1,-1),new n(1,1,1));let U=E.getBoundingSphere(new jQ);this.center=U.center.clone(),this.radius=Math.max(0.3,U.radius)/Math.max(0.2,Q.view.zoom);let D=new VJ(new X$(this.radius*8,this.radius*8),new o8({opacity:$.dark?0.35:0.16}));D.rotation.x=-Math.PI/2,D.position.y=E.min.y-0.001,D.receiveShadow=!0,W.add(D),F.position.set(this.center.x+this.radius*1.5,this.center.y+this.radius*3,this.center.z+this.radius*2),F.target.position.copy(this.center),W.add(F.target);let q=F.shadow.camera;q.left=q.bottom=-this.radius*2,q.right=q.top=this.radius*2,q.far=this.radius*10,q.updateProjectionMatrix(),this.camera=new fJ(32,Z/G,0.01,1000),this.dist=this.radius/Math.sin(32*G9/2)*(Z<G?G/Z:1)*1.08,this.view=Q.view,this.labels=Q.labels.map((L)=>{let O=document.createElement("div");return O.className="figure-label",O.textContent=L.text,O.style.background=$.pill("indigo"),J.appendChild(O),{el:O,at:new n(...L.at)}}),this.motion=$.motion,this.start=performance.now()+$.delay*1000,this.w=Z,this.h=G;let M=()=>{if(this.disposed)return;this.frame(performance.now()),this.raf=requestAnimationFrame(M)};M()}frame(J){let Q=Math.max(0,(J-this.start)/1000),$=(this.view.turn+(this.motion?Q*360*this.view.spin/24:0))*G9,Z=this.view.tilt*G9;this.camera.position.set(this.center.x+Math.sin($)*Math.cos(Z)*this.dist,this.center.y+Math.sin(Z)*this.dist,this.center.z+Math.cos($)*Math.cos(Z)*this.dist),this.camera.lookAt(this.center),this.parts.forEach(({holder:G,mesh:K},W)=>{let H=this.motion?x5(Math.min(1,Math.max(0,(Q-W*0.06)/0.45))):1;if(K.scale.setScalar(Math.max(0.001,0.6+0.4*H)),K.visible=H>0,K.material.opacity=H,K.material.transparent=H<1||K.material.transmission>0,this.motion)this.move(G,Q)}),this.renderer.render(this.scene,this.camera);for(let G of this.labels){let K=G.at.clone().project(this.camera);G.el.style.transform=`translate(${(K.x+1)/2*this.w}px, ${(1-K.y)/2*this.h}px) translate(-50%, -100%)`,G.el.style.opacity=Q>this.parts.length*0.06+0.3||!this.motion?1:0}}move(J,Q){let{base:$,motions:Z}=J.userData;J.position.set(...$.at),J.rotation.copy($.rot),J.scale.copy($.scale);for(let G of Z){let K=Q/G.period*Math.PI*2;if(G.kind==="spin")J.rotateOnAxis(new n(...G.axis).normalize(),K);else if(G.kind==="bob")J.position.y+=Math.sin(K)*G.amount;else if(G.kind==="pulse")J.scale.multiplyScalar(1+Math.sin(K)*G.amount);else if(G.kind==="orbit"){let W=Math.hypot($.at[0]-G.center[0],$.at[2]-G.center[2]),H=Math.atan2($.at[2]-G.center[2],$.at[0]-G.center[0]);J.position.x=G.center[0]+Math.cos(H+K)*W,J.position.z=G.center[2]+Math.sin(H+K)*W}else if(G.kind==="path"&&G.points.length>1){let W=Q/G.period%1*(G.points.length-1),H=Math.floor(W),F=W-H,Y=G.points[H],X=G.points[Math.min(H+1,G.points.length-1)];J.position.set(Y[0]+(X[0]-Y[0])*F,Y[1]+(X[1]-Y[1])*F,Y[2]+(X[2]-Y[2])*F)}}}dispose(){this.disposed=!0,cancelAnimationFrame(this.raf),this.scene.traverse((J)=>{if(J.geometry)J.geometry.dispose();if(J.material)J.material.dispose()}),this.renderer.dispose(),this.node.remove()}}var b7=(J,Q,$=4)=>J[0]<Q[0]+Q[2]+$&&J[0]+J[2]+$>Q[0]&&J[1]<Q[1]+Q[3]+$&&J[1]+J[3]+$>Q[1],R$=(J,Q,$)=>[J[0]+Q,J[1]+$,J[2],J[3]];function x7(J){try{let Q=J.getBBox();if(!Q.width&&!Q.height)return null;let $=J.__moved||[0,0];return[Q.x+$[0],Q.y+$[1],Q.width,Q.height]}catch{return null}}function g7(J,Q){if(!Q||Q.tagName.toLowerCase()!=="text"&&!Q.querySelector?.("text"))return J;let $=Math.min(J[3]*0.18,6);return[J[0],J[1]+$,J[2],Math.max(1,J[3]-2*$)]}function g5(J,Q,$){let Z=J.__wrap;if(!Z){if(Z=document.createElementNS("http://www.w3.org/2000/svg","g"),J.dataset?.mark||J.getAttribute?.("data-mark")){while(J.firstChild)Z.appendChild(J.firstChild);J.appendChild(Z)}else J.parentNode.insertBefore(Z,J),Z.appendChild(J);J.__wrap=Z}let G=J.__moved||[0,0];J.__moved=[G[0]+Q,G[1]+$],Z.setAttribute("transform",`translate(${J.__moved[0].toFixed(1)} ${J.__moved[1].toFixed(1)})`)}var p5=(()=>{let J=[];for(let $=6;$<=180;$+=6)for(let Z=0;Z<16;Z++){let G=Z/16*Math.PI*2;J.push([Math.round(Math.cos(G)*$),Math.round(Math.sin(G)*$)])}let Q=([$,Z])=>Math.hypot($*1.25,Z);return J.sort(($,Z)=>Q($)-Q(Z))})();function nW(J,Q,$,Z,G=null){let K=new Map(Q.map((q)=>[q.id,q])),W=(q)=>[...J.querySelectorAll(`[data-mark="${q}"]`)],H=[],F=[],Y=[];for(let q of Q){let M=W(q.id);if(!M.length)continue;let L=q.box?q.box.map((O)=>O*$):null;if(q.layer==="ui")if(q.kind==="pill"||q.kind==="step")for(let O of M)H.push({node:O,owner:q.kind==="step"?null:null,name:q.name||q.kind,id:q.id});else{if(L&&["select","hover","ring"].includes(q.kind))F.push({box:L,id:q.id,target:!0});for(let O of M)for(let z of O.querySelectorAll("[data-label]"))H.push({node:z,owner:L,name:q.name||q.kind,id:q.id})}else if(q.layer==="board"&&q.kind==="text")for(let O of M)H.push({node:O,owner:null,name:(q.name||"").slice(0,24),id:q.id});else if(q.layer==="ui"&&q.kind==="cursor");if(q.layer==="ui"&&q.kind==="cursor"&&L)F.push({box:[L[0]-2,L[1]-2,20,24],id:q.id});if(q.layer==="board"&&["rectangle","ellipse","triangle","sticky","frame"].includes(q.kind)&&L)Y.push({box:L,id:q.id});if(q.layer==="board"&&q.name&&["rectangle","ellipse","triangle","sticky"].includes(q.kind))for(let O of M)for(let z of O.querySelectorAll("text")){let T=x7(z);if(T)F.push({box:g7(T,z),id:q.id})}else if(q.layer==="board"&&q.kind==="arrow"&&q.label)for(let O of M)for(let z of O.querySelectorAll("text")){let T=x7(z);if(T)F.push({box:g7(T,z),id:q.id})}else if(q.layer==="3d"&&L)F.push({box:L,id:q.id})}let X=[],E=[],U=[],D=(q)=>q[0]>=2&&q[1]>=2&&q[0]+q[2]<=Z[0]-2&&q[1]+q[3]<=Z[1]-2;for(let q of H){let M=x7(q.node);if(!M)continue;let L=g7(M,q.node);if(G&&!G.has(q.id)){U.push({box:L,id:q.id});continue}let O=(v,h)=>v[0]>=h[0]&&v[1]>=h[1]&&v[0]+v[2]<=h[0]+h[2]&&v[1]+v[3]<=h[1]+h[3],z=(v)=>Y.some((h)=>h.id!==q.id&&b7(v,h.box,0)&&!O(v,h.box)),T=(v,h)=>!U.some((N)=>b7(h,N.box))&&!F.some((N)=>N.id!==q.id&&b7(h,N.box,2))&&!z(h)&&D(v),P=T(M,L)?[0,0]:null;if(!P&&q.owner){let v=q.owner,[h,N]=[M[2],M[3]],R=M[0],g=M[1];P=[[v[0]+v[2]/2-h/2,v[1]+v[3]+6],[v[0]+v[2]/2-h/2,v[1]-N-6],[v[0]+v[2]+8,v[1]+v[3]/2-N/2],[v[0]-h-8,v[1]+v[3]/2-N/2]].map(([b,x])=>[b-R,x-g]).find(([b,x])=>T(R$(M,b,x),R$(L,b,x)))||null}if(!P)P=p5.find(([v,h])=>T(R$(M,v,h),R$(L,v,h)))||null;if(!P){let v=Math.max(2-M[0],Math.min(0,Z[0]-2-M[0]-M[2])),h=Math.max(2-M[1],Math.min(0,Z[1]-2-M[1]-M[3]));P=[v,h],E.push(q.name)}if(P[0]||P[1]){if(g5(q.node,P[0],P[1]),!E.includes(q.name))X.push(q.name)}let w=R$(L,P[0],P[1]);if(U.push({box:w,id:q.id}),q.owner&&l5(R$(M,P[0],P[1]),q.owner)>14&&(Math.abs(P[0])>26||Math.abs(P[1])>26))m5(q.node,R$(M,P[0],P[1]),q.owner)}return{moved:X,crowded:E}}function l5(J,Q){let $=Math.max(0,Q[0]-(J[0]+J[2]),J[0]-(Q[0]+Q[2])),Z=Math.max(0,Q[1]-(J[1]+J[3]),J[1]-(Q[1]+Q[3]));return Math.hypot($,Z)}function m5(J,Q,$){let Z=[Q[0]+Q[2]/2,Q[1]+Q[3]/2],G=(Y,X,E)=>Math.max(X,Math.min(E,Y)),K=[G(Z[0],$[0],$[0]+$[2]),G(Z[1],$[1],$[1]+$[3])],W=[G(K[0],Q[0],Q[0]+Q[2]),G(K[1],Q[1],Q[1]+Q[3])],H=document.createElementNS("http://www.w3.org/2000/svg","path");H.setAttribute("d",`M${W[0].toFixed(1)},${W[1].toFixed(1)} L${K[0].toFixed(1)},${K[1].toFixed(1)}`),H.setAttribute("stroke","#018DFF"),H.setAttribute("stroke-width","1"),H.setAttribute("stroke-dasharray","2 3"),H.setAttribute("fill","none"),H.setAttribute("opacity","0.8");let F=J.__wrap?.parentNode||J.parentNode;F.insertBefore(H,F.firstChild)}var sW={alpha:"α",beta:"β",gamma:"γ",delta:"δ",epsilon:"ε",varepsilon:"ε",zeta:"ζ",eta:"η",theta:"θ",vartheta:"ϑ",iota:"ι",kappa:"κ",lambda:"λ",mu:"μ",nu:"ν",xi:"ξ",pi:"π",rho:"ρ",sigma:"σ",tau:"τ",upsilon:"υ",phi:"φ",varphi:"φ",chi:"χ",psi:"ψ",omega:"ω",Gamma:"Γ",Delta:"Δ",Theta:"Θ",Lambda:"Λ",Xi:"Ξ",Pi:"Π",Sigma:"Σ",Phi:"Φ",Psi:"Ψ",Omega:"Ω"},p7={cdot:"·",times:"×",div:"÷",pm:"±",mp:"∓",le:"≤",leq:"≤",ge:"≥",geq:"≥",ne:"≠",neq:"≠",approx:"≈",equiv:"≡",sim:"∼",propto:"∝",to:"→",rightarrow:"→",leftarrow:"←",Rightarrow:"⇒",Leftrightarrow:"⇔",mapsto:"↦",infty:"∞",partial:"∂",nabla:"∇",in:"∈",notin:"∉",subset:"⊂",cup:"∪",cap:"∩",forall:"∀",exists:"∃",ldots:"…",cdots:"⋯",dots:"…",circ:"∘",degree:"°",prime:"′",ell:"ℓ",hbar:"ℏ",emptyset:"∅",lbrace:"{",rbrace:"}",langle:"⟨",rangle:"⟩",mid:"|",neg:"¬",land:"∧",lor:"∨"},iW={sum:"∑",prod:"∏",int:"∫",oint:"∮",iint:"∬"},u5=["sin","cos","tan","cot","sec","csc","arcsin","arccos","arctan","sinh","cosh","tanh","log","ln","exp","lim","max","min","det","dim","mod","gcd","deg","arg"],oW=new Set("=<>≤≥≠≈≡∼∝→←⇒⇔↦∈∉⊂".split("")),aW=new Set("+-−±∓×÷·∘∪∩∧∨".split("")),HZ={",":0.17,":":0.22,";":0.28,quad:1,qquad:2," ":0.25,"!":-0.17},d5=new Set(["(",")","[","]","|","‖","{","}","⟨","⟩","."]);function c5(J){let Q=0,$=()=>J[Q],Z=()=>{let E="";while(Q<J.length&&/[A-Za-z]/.test(J[Q]))E+=J[Q++];return E},G=()=>{while(J[Q]===" "||J[Q]===`
`||J[Q]==="\t")Q++};function K(){if(G(),$()==="{"){Q++;let E=X("}");return Q++,E}return F()}function W(){if(G(),$()!=="[")return null;Q++;let E=X("]");return Q++,E}function H(){if(G(),J[Q]==="\\"){Q++;let E=Z()||J[Q++];return p7[E]??({"{":"{","}":"}","|":"‖"}[E]??E)}return J[Q++]}function F(){G();let E=J[Q];if(E==null)return null;if(E==="{"){Q++;let U=X("}");return Q++,U}if(E==="\\"){Q++;let U=Z();if(!U){let D=J[Q++];return D in HZ?{t:"space",em:HZ[D]}:{t:"atom",ch:D,kind:"ord"}}if(U==="frac"||U==="dfrac"||U==="tfrac")return{t:"frac",num:K(),den:K()};if(U==="sqrt"){let D=W();return{t:"sqrt",body:K(),index:D}}if(U==="text"||U==="mathrm"||U==="textrm"||U==="operatorname")return{t:"word",text:Y(),upright:!0};if(U==="mathbf"||U==="bm"||U==="boldsymbol")return{t:"style",bold:!0,body:K()};if(U==="vec"||U==="hat"||U==="bar"||U==="overline"||U==="tilde"||U==="dot")return{t:"accent",accent:U,body:K()};if(U==="left"){let D=H(),q=X("\\right");Q+=6;let M=H();return{t:"fenced",open:D,close:M,body:q}}if(U==="right")return null;if(U in HZ)return{t:"space",em:HZ[U]};if(sW[U])return{t:"atom",ch:sW[U],kind:/[A-Z]/.test(U[0])?"upright":"ord"};if(iW[U])return{t:"big",ch:iW[U],limitsBelow:U==="sum"||U==="prod"};if(u5.includes(U))return{t:"word",text:U,upright:!0,op:!0};if(p7[U]){let D=p7[U];return{t:"atom",ch:D,kind:oW.has(D)?"rel":aW.has(D)?"bin":"upright"}}return{t:"word",text:U,upright:!0}}if(Q++,E==="}"||E==="]")return null;if(E==="-")return{t:"atom",ch:"−",kind:"bin"};if(E==="'")return{t:"atom",ch:"′",kind:"upright"};if(/[A-Za-z]/.test(E))return{t:"atom",ch:E,kind:"ord"};if(/[0-9.]/.test(E)){let U=E;while(/[0-9.]/.test(J[Q]??""))U+=J[Q++];return{t:"word",text:U,upright:!0,number:!0}}if(oW.has(E))return{t:"atom",ch:E,kind:"rel"};if(aW.has(E))return{t:"atom",ch:E,kind:"bin"};if(E===",")return{t:"atom",ch:",",kind:"punct"};return{t:"atom",ch:E,kind:"upright"}}function Y(){if(G(),$()!=="{")return F()?.text??"";Q++;let E=1,U="";while(Q<J.length){let D=J[Q++];if(D==="{")E++;if(D==="}"&&--E===0)break;U+=D}return U}function X(E){let U=[];while(Q<J.length){if(G(),E&&J.startsWith(E,Q))break;if(J[Q]==="^"||J[Q]==="_"){let M=J[Q++],L=U.length&&U[U.length-1].t!=="space"?U.pop():{t:"group",items:[]},O=L.t==="scripts"?L:{t:"scripts",base:L,sup:null,sub:null};O[M==="^"?"sup":"sub"]=K(),U.push(O);continue}let D=Q,q=F();if(q)U.push(q);else if(Q===D)Q++}return{t:"group",items:U}}return X(null)}function u7(J,Q,$){let Z=c5(String(J));return eJ(Z,Q,{measure:$,depth:0})}var n5=0.74,s5=0.24,l7=0.27;function m7(J,Q,$,Z={}){return{w:$.measure(J,Q,Z),a:n5*Q,d:s5*Q,pieces:[{t:"g",ch:J,x:0,y:0,size:Q,italic:!!Z.italic,bold:!!Z.bold}],italicCorrection:Z.italic?Q*0.06:0}}function rW(J){let Q=0,$=0,Z=0,G=[];for(let K of J){for(let W of K.pieces)G.push(YZ(W,Q,0));Q+=K.w,$=Math.max($,K.a),Z=Math.max(Z,K.d)}return{w:Q,a:$,d:Z,pieces:G}}function YZ(J,Q,$){if(J.t==="path")return{...J,dx:(J.dx||0)+Q,dy:(J.dy||0)+$};return{...J,x:J.x+Q,y:J.y+$}}function fQ(J,Q,$){return J.pieces.map((Z)=>YZ(Z,Q,$))}function eJ(J,Q,$){if(!J)return{w:0,a:0,d:0,pieces:[]};let Z=$.bold;switch(J.t){case"group":{let G=[],K=null;return J.items.forEach((W,H)=>{let F=W.t==="atom"?W.kind:W.t==="word"&&W.op?"op":"ord",Y=H===0||K&&(K==="bin"||K==="rel"||K==="open");if(F==="rel")G.push(MQ(0.28*Q));if(F==="bin"&&!Y)G.push(MQ(0.22*Q));if(G.push(eJ(W,Q,$)),F==="rel")G.push(MQ(0.28*Q));if(F==="bin"&&!Y)G.push(MQ(0.22*Q));if(F==="punct")G.push(MQ(0.17*Q));if(F==="op")G.push(MQ(0.12*Q));K=W.t==="atom"&&(W.ch==="("||W.ch==="[")?"open":F}),rW(G)}case"atom":{let G=J.kind==="ord"&&/[A-Za-zα-ωϑϕ]/.test(J.ch)&&!Z;return m7(J.ch,Q,$,{italic:G,bold:Z})}case"word":return m7(J.text,Q,$,{italic:!1,bold:Z});case"space":return MQ(J.em*Q);case"style":return eJ(J.body,Q,{...$,bold:J.bold});case"scripts":{let G=eJ(J.base,Q,$),K=J.base.t==="big",W=Math.max(Q*0.7,7),H=J.sup?eJ(J.sup,W,{...$,depth:$.depth+1}):null,F=J.sub?eJ(J.sub,W,{...$,depth:$.depth+1}):null;if(K&&J.base.limitsBelow){let L=Math.max(G.w,H?.w??0,F?.w??0),O=fQ(G,(L-G.w)/2,0),z=G.a,T=G.d;if(H){let P=-(G.a+0.12*Q+H.d);O.push(...fQ(H,(L-H.w)/2,P)),z=-P+H.a}if(F){let P=G.d+0.1*Q+F.a;O.push(...fQ(F,(L-F.w)/2,P)),T=P+F.d}return{w:L,a:z,d:T,pieces:O}}let Y=Math.max(G.a-0.35*Q,0.42*Q),X=Math.max(G.d*0.5,0.2*Q);if(H&&F)Y=Math.max(Y,0.45*Q),X=Math.max(X,0.28*Q);let E=(G.italicCorrection||0)+0.04*Q,U=[...G.pieces],D=G.w,q=G.a,M=G.d;if(H)U.push(...fQ(H,G.w+E,-Y)),D=Math.max(D,G.w+E+H.w),q=Math.max(q,Y+H.a);if(F)U.push(...fQ(F,G.w+0.02*Q,X)),D=Math.max(D,G.w+0.02*Q+F.w),M=Math.max(M,X+F.d);return{w:D+0.04*Q,a:q,d:M,pieces:U}}case"frac":{let G=$.depth>0?Math.max(Q*0.78,8):Q*0.9,K={...$,depth:$.depth+1},W=eJ(J.num,G,K),H=eJ(J.den,G,K),F=0.12*Q,Y=Math.max(1,0.06*Q),X=Math.max(W.w,H.w)+2*F,E=l7*Q,U=0.16*Q,D=-(E+Y/2+U+W.d),q=-E+Y/2+U+H.a,M=[...fQ(W,(X-W.w)/2,D),...fQ(H,(X-H.w)/2,q),{t:"rule",x:0.04*Q,y:-E-Y/2,w:X-0.08*Q,h:Y}];return{w:X+0.08*Q,a:-D+W.a,d:q+H.d,pieces:M.map((L)=>YZ(L,0.04*Q,0))}}case"sqrt":{let G=eJ(J.body,Q,$),K=Math.max(1,0.06*Q),W=G.a+0.14*Q,H=G.d+0.02*Q,F=0.55*Q,Y=W+H,E=[{t:"path",d:`M ${0.05*Q} ${-Y*0.42+H} L ${0.18*Q} ${-Y*0.5+H} L ${0.36*Q} ${H} L ${F} ${-W} L ${F+G.w+0.1*Q} ${-W}`,width:K,dx:0,dy:0},...fQ(G,F+0.05*Q,0)];if(J.index){let U=eJ(J.index,Math.max(Q*0.55,7),$);E.push(...fQ(U,0.02*Q,-Y*0.5+H-U.d-0.05*Q))}return{w:F+G.w+0.16*Q,a:W+K,d:H,pieces:E}}case"accent":{let G=eJ(J.body,Q,$),K=-(G.a+0.08*Q),W=Math.max(1,0.055*Q),H=0.06*Q,F=G.w-0.02*Q,Y=G.w/2+0.05*Q,X;if(J.accent==="vec")X=`M ${H} ${K} L ${F} ${K} M ${F-0.16*Q} ${K-0.1*Q} L ${F} ${K} L ${F-0.16*Q} ${K+0.1*Q}`;else if(J.accent==="hat")X=`M ${Y-0.18*Q} ${K+0.05*Q} L ${Y} ${K-0.12*Q} L ${Y+0.18*Q} ${K+0.05*Q}`;else if(J.accent==="tilde")X=`M ${Y-0.2*Q} ${K} Q ${Y-0.1*Q} ${K-0.12*Q} ${Y} ${K} T ${Y+0.2*Q} ${K}`;else if(J.accent==="dot")X=`M ${Y} ${K-0.02*Q} L ${Y+0.01*Q} ${K}`;else X=`M ${H} ${K} L ${F} ${K}`;return{w:G.w,a:G.a+0.24*Q,d:G.d,pieces:[...G.pieces,{t:"path",d:X,width:J.accent==="dot"?0.12*Q:W,dx:0,dy:0}]}}case"fenced":{let G=eJ(J.body,Q,$),K=l7*Q,W=Math.max(G.a-K,G.d+K,0.6*Q)+0.08*Q,H=tW(J.open,W,K,Q,!1),F=tW(J.close,W,K,Q,!0);return rW([H,MQ(0.06*Q),G,MQ(0.06*Q),F])}case"big":{let G=m7(J.ch,Q*1.45,$,{}),K=(G.a-G.d)/2-l7*Q;return{w:G.w+0.1*Q,a:G.a-K,d:G.d+K,pieces:G.pieces.map((W)=>YZ(W,0.05*Q,K))}}default:return{w:0,a:0,d:0,pieces:[]}}}function MQ(J){return{w:J,a:0,d:0,pieces:[]}}function tW(J,Q,$,Z,G){if(J==="."||!d5.has(J))return J==="."?MQ(0):{w:0,a:0,d:0,pieces:[]};let K=Math.max(1,0.06*Z),W=-$-Q,H=-$+Q,F=H-W,Y=J==="|"||J==="‖"?0.25*Z:0.4*Z,X=G?0.05*Z:Y-0.05*Z,E=G?Y-0.08*Z:0.08*Z,U;switch(J){case"(":case")":U=`M ${X} ${W} Q ${E-(X-E)*0.25} ${W+F/2} ${X} ${H}`;break;case"[":case"]":U=`M ${X} ${W} L ${E} ${W} L ${E} ${H} L ${X} ${H}`;break;case"{":case"}":{let D=W+F/2,q=G?E+0.06*Z:E-0.06*Z;U=`M ${X} ${W} Q ${E} ${W} ${E} ${W+F*0.2} L ${E} ${D-F*0.08} Q ${E} ${D} ${q} ${D} Q ${E} ${D} ${E} ${D+F*0.08} L ${E} ${H-F*0.2} Q ${E} ${H} ${X} ${H}`;break}case"⟨":case"⟩":U=`M ${X} ${W} L ${E} ${W+F/2} L ${X} ${H}`;break;case"‖":U=`M ${Y*0.3} ${W} L ${Y*0.3} ${H} M ${Y*0.7} ${W} L ${Y*0.7} ${H}`;break;default:U=`M ${Y/2} ${W} L ${Y/2} ${H}`}return{w:Y,a:-W,d:H,pieces:[{t:"path",d:U,width:K,dx:0,dy:0}]}}function eW(J,Q){let $=new Set,Z=J.pieces.map((G,K)=>[G,K]).filter(([G])=>G.t==="g");return Q.pieces.map((G)=>{if(G.t!=="g")return-1;let K=-1,W=1/0;for(let[H,F]of Z){if($.has(F)||H.ch!==G.ch||H.italic!==G.italic)continue;let Y=Math.abs(H.x-G.x)+Math.abs(H.y-G.y)*2+Math.abs(H.size-G.size)*3;if(Y<W)K=F,W=Y}if(K>=0)$.add(K);return K})}var i5="http://www.w3.org/2000/svg",d7="'STIX Two Text', 'STIX Two Math', 'Times New Roman', serif",o5=2.6,V$=(J)=>J<0.5?4*J*J*J:1-(-2*J+2)**3/2,JH=(J)=>1-(1-J)**3,FZ=document.createElement("canvas").getContext("2d");function QH(J,Q,$={}){return FZ.font=`${$.italic?"italic ":""}${$.bold?700:400} ${Q}px ${d7}`,FZ.measureText(J).width}var ZJ=(J,Q={})=>{let $=document.createElementNS(i5,J);for(let[Z,G]of Object.entries(Q))if(G!=null)$.setAttribute(Z,G);return $};function ZH(J,Q){let{s:$,dark:Z,palette:G,motion:K,sans:W}=Q,H=Z?"dark":"light",F=(I,d="stroke")=>/^#/.test(I)?I:G[I]?.[H]?.[d]??G.indigo[H][d],Y=F("black","text"),X=F("gray","text"),E=Z?"rgba(250,250,250,0.08)":"rgba(9,9,11,0.07)",U=document.createElement("div");U.className="scene",Object.assign(U.style,{left:J.x*$+"px",top:J.y*$+"px",width:J.w*$+"px",height:J.h*$+"px"});let D=ZJ("svg",{width:J.w*$,height:J.h*$,viewBox:`0 0 ${J.w} ${J.h}`});if(D.style.overflow="visible",U.appendChild(D),D.appendChild(ZJ("rect",{x:0.5,y:0.5,width:J.w-1,height:J.h-1,rx:12/$,fill:Z?"#09090B":"#FBFBFB",stroke:Z?"rgba(250,250,250,0.10)":"rgba(9,9,11,0.08)"})),J.title){let I=ZJ("text",{x:22,y:30,fill:Y,"font-family":W,"font-size":16,"font-weight":600});I.textContent=J.title,D.appendChild(I)}let q=ZJ("g");D.appendChild(q);let M=null;function L(){if(M||!J.area)return;M=`sc${Math.random().toString(36).slice(2,8)}`;let I=ZJ("clipPath",{id:M});I.appendChild(ZJ("rect",{x:J.area[0]-4,y:J.area[1]-4,width:J.area[2]+8,height:J.area[3]+8})),D.appendChild(I)}L();let O=J.h-24,z=ZJ("text",{x:J.w/2,y:O,"text-anchor":"middle","dominant-baseline":"central",fill:X,"font-family":W,"font-size":15});D.appendChild(z);let T=ZJ("g");D.appendChild(T);let P=0;function w(){T.replaceChildren();for(let I=0;I<J.steps;I++)T.appendChild(ZJ("circle",{cx:J.w-22-(J.steps-1-I)*11,cy:24,r:3,fill:I<P?F("indigo","stroke"):E}));T.style.display=J.steps<=1?"none":""}w();let v=[];function h(I){for(let d of I){let t={...d,g:ZJ("g"),dx:0,dy:0};v.push(t),t.g.style.opacity="0",q.appendChild(t.g),x(t)}}h(J.parts);function N(I){return I.map((d)=>"M"+d.map((t)=>`${t[0]} ${t[1]}`).join("L")).join(" ")}function R(I,d,t,G0,N0){let E0=[];for(let y of d.pieces){let b0;if(y.t==="g")b0=ZJ("text",{x:t+y.x,y:G0+y.y,fill:N0,"font-family":d7,"font-size":y.size,"font-style":y.italic?"italic":null,"font-weight":y.bold?700:null}),b0.textContent=y.ch;else if(y.t==="rule")b0=ZJ("rect",{x:t+y.x,y:G0+y.y,width:y.w,height:y.h,fill:N0});else b0=ZJ("path",{d:y.d,transform:`translate(${t+(y.dx||0)} ${G0+(y.dy||0)})`,fill:"none",stroke:N0,"stroke-width":y.width,"stroke-linecap":"round","stroke-linejoin":"round"});b0.piece=y,b0.base=[t,G0],I.appendChild(b0),E0.push(b0)}return E0}function g(I){let d=u7(I.tex,I.size,QH),t=I.anchor==="middle"?I.x-d.w/2:I.anchor==="end"?I.x-d.w:I.x,G0=I.y+(d.a-d.d)/2;return{layout:d,x:t,y:G0}}function f(I,d,t){if(!I.label)return;let G0=u7(I.label,22,QH),[N0,E0,y]=d;I.labelG=ZJ("g"),R(I.labelG,G0,y==="left"?N0-G0.w-14:N0+10,E0-8,t),I.g.appendChild(I.labelG)}function b(I){let d=J.area||[16,40,J.w-32,J.h-90],t=(E0)=>E0[0]>d[0]+10&&E0[0]<d[0]+d[2]-90&&E0[1]>d[1]+30&&E0[1]<d[1]+d[3]-10,G0=I.length-1;while(G0>0&&!t(I[G0]))G0--;let N0=I[Math.max(0,Math.floor(G0*0.96))];return[N0[0],N0[1]-4,N0[0]>d[0]+d[2]/2?"left":"right"]}function x(I){if(I.kind==="axes"){let d=ZJ("g",{stroke:E,"stroke-width":1});if(I.grid)for(let j0 of[...I.ticksX,...I.ticksY])d.appendChild(ZJ("line",{x1:j0.line[0][0],y1:j0.line[0][1],x2:j0.line[1][0],y2:j0.line[1][1]}));I.grid=d;let t=X;I.lines=[I.x,I.y].map(([j0,C])=>ZJ("path",{d:`M${j0[0]} ${j0[1]}L${C[0]} ${C[1]}`,stroke:t,"stroke-width":1.6,fill:"none"}));let G0=ZJ("g",{fill:t}),[N0,E0]=I.x,[y,b0]=I.y;G0.appendChild(ZJ("path",{d:`M${E0[0]+6} ${E0[1]}l-9 -4.5v9z`})),G0.appendChild(ZJ("path",{d:`M${b0[0]} ${b0[1]-6}l-4.5 9h9z`}));let M0=ZJ("g",{fill:X,"font-family":d7,"font-size":13});if(I.labels){for(let B of I.ticksX)if(B.v!==0){M0.appendChild(ZJ("line",{x1:B.at[0],y1:B.at[1]-4,x2:B.at[0],y2:B.at[1]+4,stroke:t}));let u=ZJ("text",{x:B.at[0],y:B.at[1]+18,"text-anchor":"middle"});u.textContent=$H(B.v),M0.appendChild(u)}for(let B of I.ticksY)if(B.v!==0){M0.appendChild(ZJ("line",{x1:B.at[0]-4,y1:B.at[1],x2:B.at[0]+4,y2:B.at[1],stroke:t}));let u=ZJ("text",{x:B.at[0]-9,y:B.at[1]+4,"text-anchor":"end"});u.textContent=$H(B.v),M0.appendChild(u)}let j0=ZJ("text",{x:E0[0]+4,y:E0[1]-10,"font-style":"italic","font-size":17,fill:X});j0.textContent=I.nameX,M0.appendChild(j0);let C=ZJ("text",{x:b0[0]+10,y:b0[1]+4,"font-style":"italic","font-size":17,fill:X});C.textContent=I.nameY,M0.appendChild(C)}I.marks=M0,I.g.append(d,...I.lines,G0,M0),I.heads=G0;return}if(I.kind==="path"){let d=F(I.style.color),t=I.style.fill?F(I.style.fill,"stroke"):"none";if(I.path=ZJ("path",{d:N(I.segs),fill:t,"fill-opacity":I.style.fill?I.area?0.22:0.16:null,stroke:I.style.width>0?d:"none","stroke-width":I.style.width,"stroke-linecap":"round","stroke-linejoin":"round","stroke-dasharray":I.style.dash==="dashed"?"8 7":null}),M&&!I.head)I.path.setAttribute("clip-path",`url(#${M})`);if(I.g.appendChild(I.path),I.head&&I.points.length>=2){let[G0,N0]=I.points.slice(-2),E0=Math.atan2(N0[1]-G0[1],N0[0]-G0[0])*180/Math.PI;I.headEl=ZJ("path",{d:"M0 0l-13 -6.5v13z",fill:d,transform:`translate(${N0[0]} ${N0[1]}) rotate(${E0})`}),I.g.appendChild(I.headEl)}if(I.points.length)f(I,b(I.points),d);return}if(I.kind==="dot"){let d=F(I.style.color);I.dot=ZJ("circle",{cx:I.x,cy:I.y,r:I.r,fill:d,stroke:Z?"#09090B":"#FBFBFB","stroke-width":2}),I.g.appendChild(I.dot),f(I,[I.x,I.y],d);return}if(I.kind==="tex"){let{layout:d,x:t,y:G0}=g(I);I.layout=d,I.ox=t,I.oy=G0,I.nodes=R(I.g,d,t,G0,F(I.style.color,"text"));return}if(I.kind==="shot"){let[d,t,G0,N0]=I.src;if(I.frame=ZJ("svg",{viewBox:`${d} ${t} ${G0} ${N0}`,preserveAspectRatio:"none"}),Q.shot)I.frame.appendChild(ZJ("image",{href:Q.shot,x:0,y:0,width:Q.W,height:Q.H,preserveAspectRatio:"none"}));else I.frame.appendChild(ZJ("rect",{x:d,y:t,width:G0,height:N0,fill:E}));I.border=ZJ("rect",{fill:"none",stroke:Z?"rgba(250,250,250,0.18)":"rgba(9,9,11,0.14)","stroke-width":1,rx:I.round?6:0}),I.place=(E0)=>{for(let y of[I.frame,I.border])y.setAttribute("x",E0[0]),y.setAttribute("y",E0[1]),y.setAttribute("width",Math.max(1,E0[2])),y.setAttribute("height",Math.max(1,E0[3]))},I.place(I.at),I.g.appendChild(I.frame),I.g.appendChild(I.border)}if(I.kind==="text"){let d=ZJ("text",{x:I.x,y:I.y,"text-anchor":I.anchor,"dominant-baseline":"central",fill:F(I.style.color,"text"),"font-family":W,"font-size":I.size});d.textContent=I.text,I.g.appendChild(d)}}let j=!1,m=new Set,a=K;function c(I,d){if(!a||j||I<=0)return d(1),Promise.resolve();return new Promise((t)=>{let G0=performance.now(),N0=(E0)=>{if(j){d(1),t();return}let y=Math.min(1,(E0-G0)/(I*1000));if(d(y),y<1)requestAnimationFrame(N0);else t()};requestAnimationFrame(N0)})}let p=(I)=>!a||j?Promise.resolve():new Promise((d)=>{let t=setTimeout(()=>{m.delete(t),d()},I*1000);m.add(t)});function V(I,d){let t=0;try{t=I.getTotalLength()}catch{t=0}if(!t)return c(d,(N0)=>{I.style.opacity=String(N0)});let G0=I.getAttribute("stroke-dasharray");return I.style.strokeDasharray=`${t} ${t}`,c(d,(N0)=>{I.style.strokeDashoffset=String(t*(1-V$(N0)))}).then(()=>{I.style.strokeDasharray=G0?G0.replace(" ",","):"",I.style.strokeDashoffset=""})}async function k(I){if(I.g.style.opacity="1",I.kind==="axes"){I.grid.style.opacity="0",I.heads.style.opacity="0",I.marks.style.opacity="0",await Promise.all([c(0.5,(d)=>{I.grid.style.opacity=String(d)}),...I.lines.map((d)=>V(d,0.7))]),await c(0.35,(d)=>{I.heads.style.opacity=String(d),I.marks.style.opacity=String(d)});return}if(I.kind==="path"){let d=I.points.reduce((t,G0,N0)=>t+(N0?Math.hypot(G0[0]-I.points[N0-1][0],G0[1]-I.points[N0-1][1]):0),0);if(I.headEl)I.headEl.style.opacity="0";if(I.labelG)I.labelG.style.opacity="0";if(I.area||I.style.width===0)await c(0.6,(t)=>{I.path.style.opacity=String(t)});else{let t=I.path.getAttribute("fill-opacity");if(I.style.fill)I.path.setAttribute("fill-opacity","0");if(await V(I.path,Math.min(2.2,0.5+d/700)),I.style.fill)await c(0.35,(G0)=>I.path.setAttribute("fill-opacity",String(+t*G0)))}if(I.headEl)await c(0.15,(t)=>{I.headEl.style.opacity=String(t)});if(I.labelG)await A(I.labelG,0.35);return}if(I.kind==="dot"){if(I.labelG)I.labelG.style.opacity="0";if(await c(0.3,(d)=>I.dot.setAttribute("r",String(I.r*JH(d)*(1+0.25*Math.sin(Math.PI*d))))),I.labelG)await A(I.labelG,0.3);return}if(I.kind==="shot"){let{from:d,at:t}=I;I.place(d),I.g.style.opacity="0",await c(0.25,(G0)=>{I.g.style.opacity=String(G0)}),await c(1,(G0)=>{let N0=V$(G0);I.place(d.map((E0,y)=>E0+(t[y]-E0)*N0))});return}if(I.kind==="tex"){let d=I.nodes;d.forEach((G0)=>{G0.style.opacity="0"});let t=Math.min(0.06,0.9/Math.max(1,d.length));await Promise.all(d.map((G0,N0)=>p(N0*t).then(()=>A(G0,0.3))));return}await A(I.g,0.4)}function A(I,d){return c(d,(t)=>{let G0=JH(t);I.style.opacity=String(G0),I.style.transform=`translateY(${(1-G0)*6}px)`}).then(()=>{I.style.transform=""})}function S(I,d){if(I.length<2)return Array(d).fill(I[0]||[0,0]);let t=[0];for(let y=1;y<I.length;y++)t.push(t[y-1]+Math.hypot(I[y][0]-I[y-1][0],I[y][1]-I[y-1][1]));let G0=t[t.length-1]||1,N0=[],E0=1;for(let y=0;y<d;y++){let b0=y/(d-1)*G0;while(E0<t.length-1&&t[E0]<b0)E0++;let M0=t[E0]-t[E0-1]||1,j0=(b0-t[E0-1])/M0;N0.push([I[E0-1][0]+(I[E0][0]-I[E0-1][0])*j0,I[E0-1][1]+(I[E0][1]-I[E0-1][1])*j0])}return N0}async function l(I,d){if(d.g.style.opacity="1",I.kind==="path"&&d.kind==="path"){let G0=S(I.points,180),N0=S(d.points,180);if(d.g.style.visibility="hidden",I.labelG)c(0.4,(b0)=>{I.labelG.style.opacity=String(1-b0)});let E0=F(I.style.color),y=F(d.style.color);if(await c(1.2,(b0)=>{let M0=V$(b0);if(I.path.setAttribute("d","M"+G0.map((j0,C)=>`${j0[0]+(N0[C][0]-j0[0])*M0} ${j0[1]+(N0[C][1]-j0[1])*M0}`).join("L")),I.path.setAttribute("stroke",M0<0.5?E0:y),I.headEl)I.headEl.style.opacity="0"}),I.g.style.opacity="0",d.g.style.visibility="",d.labelG)d.labelG.style.opacity="0",await A(d.labelG,0.3);return}if(I.kind==="tex"&&d.kind==="tex"){let G0=eW(I.layout,d.layout),N0=new Set(G0.filter((M0)=>M0>=0));d.nodes.forEach((M0)=>{M0.style.opacity="0"});let E0=[];G0.forEach((M0,j0)=>{let C=d.nodes[j0];if(M0<0)return;let B=I.nodes[M0],u=+B.getAttribute("x"),Q0=+B.getAttribute("y"),D0=+B.getAttribute("font-size"),R0=+C.getAttribute("x"),B0=+C.getAttribute("y"),W0=+C.getAttribute("font-size");E0.push({src:B,sx:u,sy:Q0,ss:D0,tx:R0,ty:B0,ts:W0,target:C})});let y=I.nodes.filter((M0,j0)=>!N0.has(j0)),b0=d.nodes.filter((M0,j0)=>G0[j0]<0);await c(1.2,(M0)=>{let j0=V$(M0);for(let C of E0)C.src.setAttribute("x",String(C.sx+(C.tx-C.sx)*j0)),C.src.setAttribute("y",String(C.sy+(C.ty-C.sy)*j0)),C.src.setAttribute("font-size",String(C.ss+(C.ts-C.ss)*j0));for(let C of y)C.style.opacity=String(1-Math.min(1,M0*2));for(let C of b0)C.style.opacity=String(Math.max(0,M0*2-1))}),d.nodes.forEach((M0)=>{M0.style.opacity="1"}),I.g.style.opacity="0";return}await c(0.8,(G0)=>{I.g.style.opacity=String(1-G0),d.g.style.opacity=String(G0)})}async function $0(I,d){let t=F(d),G0=I.kind==="tex"?I.nodes:I.kind==="dot"?[I.dot]:I.kind==="path"?[I.path]:[I.g],N0=G0.map((M0)=>[M0.getAttribute("fill"),M0.getAttribute("stroke"),M0.getAttribute("stroke-width")]),E0=I.g.getBBox?.(),y=E0?E0.x+E0.width/2:0,b0=E0?E0.y+E0.height/2:0;await c(0.9,(M0)=>{let j0=Math.sin(Math.PI*M0);I.g.setAttribute("transform",`translate(${I.dx} ${I.dy}) translate(${y} ${b0}) scale(${1+0.12*j0}) translate(${-y} ${-b0})`),G0.forEach((C,B)=>{let u=j0>0.15;if(N0[B][1]&&N0[B][1]!=="none")C.setAttribute("stroke",u?t:N0[B][1]),C.setAttribute("stroke-width",String(+N0[B][2]*(1+0.6*j0)));else if(N0[B][0]&&N0[B][0]!=="none")C.setAttribute("fill",u?t:N0[B][0])})}),I.g.setAttribute("transform",`translate(${I.dx} ${I.dy})`)}async function F0(I,d,t){let{dx:G0,dy:N0}=I;await c(0.9,(E0)=>{let y=V$(E0);I.dx=G0+d*y,I.dy=N0+t*y,I.g.setAttribute("transform",`translate(${I.dx} ${I.dy})`)})}async function s(I,d,t,G0,N0,E0){let y=S(d.points,240),b0=v.filter((C)=>C.follows===I.n&&C.frames);if(N0!=null||E0!=null){let C=(Q0)=>y.reduce((D0,R0,B0)=>Math.abs(R0[0]-Q0)<Math.abs(y[D0][0]-Q0)?B0:D0,0),B=N0!=null?C(N0):0,u=E0!=null?C(E0):y.length-1;y=B<=u?y.slice(B,u+1):y.slice(u,B+1).reverse()}let[M0,j0]=I.kind==="dot"?[I.x,I.y]:[0,0];await c(t,(C)=>{let B=G0?1-V$(C):V$(C),u=y[Math.min(y.length-1,Math.round(B*(y.length-1)))];I.dx=u[0]-M0+d.dx,I.dy=u[1]-j0+d.dy,I.g.setAttribute("transform",`translate(${I.dx} ${I.dy})`);for(let Q0 of b0){let D0=u[0]+d.dx,R0=Q0.frames[0];for(let B0 of Q0.frames)if(Math.abs(B0[2]-D0)<Math.abs(R0[2]-D0))R0=B0;Q0.path.setAttribute("d",`M${R0[0][0]} ${R0[0][1]}L${R0[1][0]} ${R0[1][1]}`),Q0.points=[R0[0],R0[1]]}})}function r(I){z.replaceChildren();let d=J.w-60,t=15,G0=[I],N0=(E0,y)=>{return FZ.font=`400 ${y}px ${W}`,FZ.measureText(E0).width<=d};if(!N0(I,t)){let E0=I.split(/\s+/);for(t=15;t>=11;t--){G0=[];let y="";for(let b0 of E0){let M0=y?y+" "+b0:b0;if(y&&!N0(M0,t))G0.push(y),y=b0;else y=M0}if(G0.push(y),G0.length<=2)break}}z.setAttribute("font-size",t),G0.forEach((E0,y)=>{let b0=ZJ("tspan",{x:J.w/2,dy:y===0?`${-(G0.length-1)*0.6}em`:"1.2em"});b0.textContent=E0,z.appendChild(b0)})}function K0(I,d){return P=d,[...T.children].forEach((t,G0)=>t.setAttribute("fill",G0<d?F("indigo","stroke"):E)),c(0.25,(t)=>{z.style.opacity=String(1-t)}).then(()=>{return r(I),c(0.3,(t)=>{z.style.opacity=String(t)})})}let I0=[...J.timeline],v0=J.open===!0,k0=null,a0=()=>{let I=k0;k0=null,I?.()};async function Y0(){if(a&&Q.begin)await Q.begin;if(a)await p(Q.delay||0);let I=performance.now(),d=0,t=null;for(let G0=0;;){if(G0>=I0.length){if(!v0||j)break;await new Promise((y)=>{k0=y});continue}let N0=I0[G0].group,E0=[];while(G0<I0.length&&I0[G0].group===N0)E0.push(I0[G0++]);if(E0[0].kind==="step"){if(a&&t)await t;let y=(performance.now()-I)/1000,b0=Q.voiced?0.6:d;if(a&&b0>y)await p(b0-y);let M0=E0[0];Q.onStep?.(M0.n),t=a&&M0.text?Q.narrate?.(M0.text):null,I=performance.now(),d=M0.text?M0.text.split(/\s+/).length/o5+0.8:0,await K0(M0.text,M0.n);continue}await Promise.all(E0.map(X0))}if(a&&t)await t}function X0(I){let d=v[I.part];switch(I.kind){case"show":return k(d);case"become":return l(d,v[I.into]);case"fade":return c(0.5,(t)=>{d.g.style.opacity=String(1-t)});case"flash":return $0(d,I.color);case"move":return F0(d,I.dx,I.dy);case"along":return s(d,v[I.path],I.secs,I.back,I.fromX,I.toX);case"wait":return p(I.secs);default:return Promise.resolve()}}let L0=Y0();return{node:U,done:L0,extend(I,d,t){J={...J,area:I.area,steps:I.steps},L(),w(),h(I.parts.slice(v.length)),I0.push(...d),v0=t,a0()},finish(){j=!0,m.forEach(clearTimeout),a0()},dispose(){j=!0,m.forEach(clearTimeout),a0(),U.remove()}}}function $H(J){return Math.abs(J)>=1000||Math.abs(J)<0.01&&J!==0?J.toExponential(0):String(+J.toFixed(2)).replace("-","−")}var HJ={selection:"#018DFF",ground:{light:"#FBFBFB",dark:"#09090B"},ink:{light:"#09090B",dark:"#FAFAFA"},dots:{light:"rgba(9,9,11,0.12)",dark:"rgba(250,250,250,0.08)"},border:{light:"rgba(9,9,11,0.08)",dark:"rgba(250,250,250,0.10)"},brush:{light:["hsla(0,0%,56%,0.102)","hsla(0,0%,56%,0.251)"],dark:["hsla(0,0%,71%,0.051)","hsla(0,0%,71%,0.251)"]},sans:"'IC Sans', 'Inter', -apple-system, BlinkMacSystemFont, sans-serif",runde:"'IC Sans Runde', -apple-system, BlinkMacSystemFont, sans-serif",mono:"ui-monospace, 'SF Mono', Menlo, monospace",easeIn:"cubic-bezier(0.32, 0.72, 0, 1)",easeState:"cubic-bezier(0.4, 0, 0.2, 1)",zoom:0.6,beat:0.07},a5=(J)=>BQ[J];function n9(J,Q){if(/^#/.test(J))return n7(J);let $=a5(J);return n7($?$[Q?"dark":"light"].solid:HJ.selection)}function n7(J){let[Q,$,Z]=[1,3,5].map((K)=>parseInt(J.slice(K,K+2),16)/255),G=()=>[Q,$,Z].map((K)=>K<=0.03928?K/12.92:((K+0.055)/1.055)**2.4).reduce((K,W,H)=>K+W*[0.2126,0.7152,0.0722][H],0);for(let K=0;K<20&&1.05/(G()+0.05)<4.5;K++)Q*=0.93,$*=0.93,Z*=0.93;return"#"+[Q,$,Z].map((K)=>Math.round(K*255).toString(16).padStart(2,"0")).join("")}var nQ=(J)=>String(J).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;"),W9=()=>matchMedia("(prefers-reduced-motion: reduce)").matches,H9=document.createElement("canvas").getContext("2d"),GH={sans:HJ.runde,serif:"'IC Serif', Georgia, serif",mono:HJ.mono,draw:"'IC Draw', cursive",script:"'IC Draw', cursive"};function UH(J,Q,$,Z=400){return H9.font=`${Z} ${Q}px ${GH[$]||GH.sans}`,H9.measureText(J).width}var c7=null;function t7(J,Q,$=1500){try{c7=c7||URL.createObjectURL(new Blob([MG],{type:"text/javascript"}));let Z=new Worker(c7);return new Promise((G)=>{let K=setTimeout(()=>{Z.terminate(),G({items:[],errors:[`the program ran longer than ${$/1000} s and was stopped (an endless loop?)`],warnings:[]})},$);Z.onmessage=(W)=>{clearTimeout(K),Z.terminate(),G(W.data)},Z.onerror=(W)=>{clearTimeout(K),Z.terminate(),W.preventDefault(),G({items:[],errors:[W.message||"the program failed"],warnings:[]})},Z.postMessage({code:J,env:Q})})}catch{return Promise.resolve(VG(J,Q))}}var k$=()=>document.getElementById("stage"),B$=[],s7=[],JJ=null,KH=[],r5=0,XZ=new Map,XH=()=>!!window.webkit?.messageHandlers?.canopy;function EH(J){if(!XH())return K9(J.split(/\s+/).length/2.6+0.6);let Q=++r5;return new Promise(($)=>{let Z=setTimeout(()=>e7(Q),(J.split(/\s+/).length/1.4+8)*1000);XZ.set(Q,()=>{clearTimeout(Z),$()}),window.webkit.messageHandlers.canopy.postMessage({narrate:J,id:Q})})}function e7(J){let Q=XZ.get(J);if(Q)XZ.delete(J),Q()}function t5(J){e7(J)}var K9=(J)=>new Promise((Q)=>setTimeout(Q,J*1000)),EZ=0;function NZ(){for(let J of KH)clearTimeout(J);KH=[];for(let J of[...XZ.keys()])e7(J);EZ=-1,MJ?.wake(),MJ=null;for(let J of B$)J.dispose();B$=[];for(let J of s7)J.dispose();s7=[],JJ=null,mJ={dx:0,dy:0,region:null,lost:!1},k$().replaceChildren()}var MJ=null;async function e5(J){if(W9())return"waiting";let Q=MJ,$=await t7(J.code,JG(J,!0));if(Q!==MJ)return"over";if($.errors.length)return MJ?"playing":"waiting";if(MJ&&MJ.number===J.number)return s9(MJ,$.items,J,!1),"playing";let Z=$.items.filter((K)=>K.layer==="caption");if(!(Z.length>1||!Z.length&&$.items.some((K)=>K.layer==="scene"&&K.steps>1)))return"waiting";if(!J.go)return"ready";if(NZ(),J.shift)LZ(J.shift);return MJ=DZ(J),s9(MJ,$.items,J,!1),"playing"}async function JE(J){if(J.keep)return QE(J);let Q=MJ&&MJ.number===J.number?MJ:null;if(!Q)NZ(),Q=MJ=DZ(J);if(J.shift)LZ(J.shift);let $=await t7(J.code,JG(J,!1));if(MJ!==Q)return JSON.stringify({errors:[],warnings:["it was closed before it was finished"],marks:0,state:""});if(!s9(Q,$.items,J,!0)){if(NZ(),J.shift)LZ(J.shift);Q=MJ=DZ(J),s9(Q,$.items,J,!0)}return NH(Q,$,$.items,$.items)}function NH(J,Q,$,Z){let G=$.some((H)=>H.layer==="caption"||H.layer==="scene"&&H.timeline.some((F)=>F.kind==="step"&&F.text)),K=$.filter((H)=>H.layer==="live").length,W=0;if(G&&J.motion||K)W=Math.max(...$.map((H)=>H.layer==="scene"?H.beat*HJ.beat+qH(H):0),J.caps.reduce((H,F)=>H+F.secs,J.caps.length?J.caps[0].beat*HJ.beat:0),0)+K*1.2,Promise.all(J.playing).catch(()=>{}).then(()=>{if(MJ===J)window.webkit?.messageHandlers?.canopy?.postMessage({played:J.number})});return JSON.stringify({errors:[...Q.errors,...J.errors],warnings:[...Q.warnings,...J.warnings],marks:Z.length,state:r7(Z,J.W,J.H),...W?{plays:Math.round(W)}:{}})}async function QE(J){let Q=MJ,$=(E)=>JSON.stringify({errors:[E],warnings:[],marks:0,state:JJ?r7(JJ.items,J.w,J.h):""});if(!Q||!JJ?.items.length)return $("keep(): there is no drawing on screen any more; draw all of it again, without keep()");if(Q.W!==J.w||Q.H!==J.h||Q.width!==J.width||Q.height!==J.height)return $("keep(): the window changed size since that drawing; draw all of it again, without keep()");let Z=JJ.items.filter((E)=>E.layer!=="caption").map(({timeline:E,parts:U,...D})=>D),G=await t7(J.code,{...JG(J,!1),marks:Z,lastId:Q.lastId});if(MJ!==Q||!JJ)return JSON.stringify({errors:[],warnings:["it was closed before it was finished"],marks:0,state:""});if(G.errors.length&&!G.items.length&&!G.erased?.length&&!G.changed?.length)return JSON.stringify({errors:G.errors,warnings:G.warnings,marks:0,state:r7(JJ.items,Q.W,Q.H)});let K=new Set;for(let E of G.erased||[])for(let U of JJ.cards.find((D)=>D.id===E)?.marks||[E])K.add(U);for(let E of JJ.items)if(E.layer==="caption")K.add(E.id);let W=new Map((G.changed||[]).filter((E)=>!K.has(E.id)).map((E)=>[E.id,E]));for(let E of JJ.items){if(E.kind!=="arrow"||E.slide||K.has(E.id))continue;let U=W.get(E.from),D=W.get(E.to);if(!U&&!D)continue;let q={...W.get(E.id)||E,beat:0},M=(z)=>[z.box[0]+z.box[2]/2,z.box[1]+z.box[3]/2];if(U&&q.from===U.id)q.p=M(U);if(D&&q.to===D.id)q.q=M(D);let[L,O]=[0,1].map((z)=>Math.min(q.p[z],q.q[z]));q.box=[L,O,Math.abs(q.p[0]-q.q[0]),Math.abs(q.p[1]-q.q[1])].map((z)=>Math.round(z)),W.set(E.id,q)}let H=new Map([...W.keys()].map((E)=>[E,[...a7(E)]]));for(let E of H.values())for(let U of E)U.removeAttribute("data-mark");for(let E of K)qZ(E);for(let E of Q.el.querySelectorAll("[data-mark]"))if(E.style.animationPlayState==="paused")E.style.animationPlayState="running";i9();let F=MJ=DZ(J,Q);F.kept=JJ.items.filter((E)=>!K.has(E.id)&&!W.has(E.id));let Y=F.el.getBoundingClientRect();for(let E of F.layers.ui.querySelectorAll("[data-label]")){let U=E.closest("[data-mark]")?.dataset.mark;if(K.has(U)||W.has(U))continue;let D=E.getBoundingClientRect();F.placed.push([D.left-Y.left,D.top-Y.top,D.width,D.height])}for(let E of W.values())E.beat=0;let X=[...W.values(),...G.items];s9(F,X,J,!0);for(let[E,U]of H){let D=[...a7(E)];for(let q of D)q.style.animation="none";if(D.length===U.length)U.forEach((q,M)=>q.replaceWith(D[M]));else for(let q of U)q.remove()}return NH(F,G,G.items,[...F.kept,...X])}function JG(J,Q){let $=J.width/J.w;return{W:J.w,H:J.h,k:$/HJ.zoom,s:$,elements:J.elements||{},partial:Q}}function DZ(J,Q){EZ=J.number||0;let $=k$();$.style.width=J.width+"px",$.style.height=J.height+"px";let Z=Q?Q.layers:{};if(!Q)for(let W of["under","board","figures","scenes","slides","captions","live","ui"])Z[W]=document.createElement("div"),$.appendChild(Z[W]);if(!Q)for(let W of["under","live","ui"])Z[W]=Z[W].appendChild(NE(J.width,J.height));Z.live.classList.add("live");let G=[];G.crowded=[],G.size=[J.width,J.height];let K=[];return{number:EZ,W:J.w,H:J.h,s:J.width/J.w,width:J.width,height:J.height,dark:J.dark===!0,mode:J.dark===!0?"dark":"light",motion:!W9(),shot:null,el:$,layers:Z,placed:G,kept:[],lastId:Q?Q.lastId:0,items:[],caps:[],capNodes:[],segNodes:[],built:new Map,gone:new Set,scenes:new Map,slideShown:new Map,begins:[],errors:[],warnings:[],missed:[],playing:[],said:0,final:!1,started:performance.now(),loop:null,wake(){for(let W of K.splice(0))W()},changed(){return new Promise((W)=>K.push(W))}}}var M$=(J,Q)=>{let $=0;for(let Z of J.caps)if(Q>Z.beat)$++;return $},i7=(J,Q)=>J.final||Q<J.caps.length,UZ=(J)=>MJ===J;function s9(J,Q,$,Z){let G=new Map(Q.map((N)=>[N.id,N]));for(let[N,R]of J.built){let g=G.get(N);if(!g||g.kind!==R.kind||g.beat!==R.beat)return!1}let{s:K,dark:W,mode:H,motion:F,layers:Y}=J;if($.shot)J.shot=$.shot;J.items=Q;for(let N of Q)J.lastId=Math.max(J.lastId,+N.id.slice(1));J.final=Z,J.caps=Q.filter((N)=>N.layer==="caption").sort((N,R)=>N.beat-R.beat);let X=(N)=>Math.max(0,...N.timeline.filter((R)=>R.kind==="step").map((R)=>R.group)),E=(N)=>i7(J,M$(J,N.beat))||!J.caps.length&&N.steps>1,U=Z?null:Q.filter((N)=>N.layer==="scene"&&E(N)).pop(),D=(N)=>{if(N.slide){let R=Q.find((g)=>g.id===N.slide.scene);return!!R&&E(R)&&(Z||N.slide.n<R.steps)}if(N.layer==="scene")return E(N);if(N.layer==="caption")return!0;return i7(J,M$(J,N.beat))||!!U&&N.beat<U.beat},q=Q.filter((N)=>!J.built.has(N.id)&&!J.gone.has(N.id)&&D(N)),M=new Set(q.map((N)=>N.id));for(let N of q)J.built.set(N.id,{kind:N.kind,beat:N.beat,size:N.kind==="figure"?N.parts.length+N.labels.length:0});let L=(N,R,g="settle")=>{if(!F||!N)return;let f=M$(J,R),b=f?J.caps[f-1].resume:0;if(N.style.animation=`${g} ${g==="appear"?0.2:0.32}s ${g==="appear"?HJ.easeState:HJ.easeIn} ${(Math.max(0,R-b)*HJ.beat).toFixed(2)}s both`,f)N.style.animationPlayState="paused",(J.segNodes[f-1]||=[]).push(N)};for(let N of q.filter((R)=>R.layer==="under")){let R=N.kind==="focus"?qE(N,K,J,H):OE(N,K,H);R.dataset.mark=N.id,Y.under.appendChild(R),L(R,N.beat,N.kind==="focus"?"appear":"settle")}let O=(N,R,g=[])=>{let f=document.createElement("div");f.className="layer",f.innerHTML=qG([...g,...N],{s:K,zoom:HJ.zoom,width:J.width,height:J.height,dark:W,measure:UH});for(let x of g)for(let j of f.querySelectorAll(`[data-mark="${x.id}"]`))j.remove();let b=new Map(N.map((x)=>[x.id,x.beat]));for(let x of f.querySelectorAll("[data-mark]"))L(x,b.get(x.dataset.mark)??0);return R.appendChild(f),f},z=q.filter((N)=>N.layer==="board"&&!N.slide);if(z.length)O(z,Y.board,[...J.kept,...Q.filter((N)=>J.built.has(N.id)&&!M.has(N.id))].filter((N)=>N.layer==="board"&&!N.slide));let T=(N,R)=>{let g=document.createElement("div");g.className="figure",g.dataset.mark=N.id,Object.assign(g.style,{left:N.x*K+"px",top:N.y*K+"px",width:N.w*K+"px",height:N.h*K+"px"}),Y.figures.appendChild(g);try{let f=new h7(g,N,{dark:W,palette:BQ,motion:F&&R>=0,delay:Math.max(0,R),pill:(b)=>n9(b,W),font:HJ.sans});B$.push(f),g.figure=f;for(let b of f.warnings)J.warnings.push(`${N.id} figure: ${b}`)}catch(f){J.errors.push(`${N.id} figure: ${f.message}`)}return g},P=(performance.now()-J.started)/1000;for(let N of q.filter((R)=>R.layer==="3d"))L(T(N,Math.max(0,N.beat*HJ.beat-P)),N.beat);for(let N of Q.filter((R)=>R.layer==="3d"&&!M.has(R.id)&&J.built.has(R.id)&&!J.gone.has(R.id))){let R=J.built.get(N.id),g=N.parts.length+N.labels.length;if(R.size===g)continue;R.size=g;let f=Y.figures.querySelector(`[data-mark="${N.id}"]`),b=T(N,-1);if(!f)continue;b.style.animation=f.style.animation,b.style.animationPlayState=f.style.animationPlayState;for(let x of J.segNodes)if(x?.includes(f))x[x.indexOf(f)]=b;B$=B$.filter((x)=>x!==f.figure),f.figure?.dispose(),f.remove()}let w=new Map;for(let N of q)if(N.layer==="board"&&N.slide){let R=N.slide.scene+"/"+N.slide.n;if(!w.has(R))w.set(R,[]);w.get(R).push(N)}for(let N of w.values()){let R=O(N,Y.slides),g=Q.find((F0)=>F0.id===N[0].slide.scene);if(!g)continue;let f=[],b=[];for(let F0 of R.querySelectorAll("[data-mark]"))try{let s=F0.getBBox();if(s.width||s.height)f.push(s.x/K,(s.x+s.width)/K),b.push(s.y/K,(s.y+s.height)/K)}catch{}if(!f.length)f=N.flatMap((F0)=>[F0.box[0],F0.box[0]+F0.box[2]]),b=N.flatMap((F0)=>[F0.box[1],F0.box[1]+F0.box[3]]);let x=Math.min(...f),j=Math.min(...b),m=Math.max(...f)-x,a=Math.max(...b)-j,[c,p,V,k]=g.box,A=[c+48,p+64,V-96,k-64-96],S=Math.min(1.6,A[2]/Math.max(1,m),A[3]/Math.max(1,a)),l=A[0]+(A[2]-m*S)/2-x*S,$0=A[1]+(A[3]-a*S)/2-j*S;R.style.transformOrigin="0 0",R.style.transform=`translate(${(l*K).toFixed(1)}px, ${($0*K).toFixed(1)}px) scale(${S.toFixed(3)})`}for(let N of q.filter((R)=>R.layer==="ui")){let R=DE(N,K,H,W,J.placed,J.warnings);R.dataset.mark=N.id,Y.ui.appendChild(R),L(R,N.beat,N.kind==="select"||N.kind==="hover"||N.kind==="marquee"?"appear":"settle")}if(q.length){let N=nW(J.el,[...J.kept,...Q.filter((R)=>J.built.has(R.id))].filter((R)=>!R.slide),K,[J.width,J.height],M);if(N.moved.length)J.warnings.push(`moved ${N.moved.length} label(s) so nothing overlaps: ${N.moved.map((R)=>`"${R}"`).join(", ")}. Leave more room next time, or drop some words`);for(let R of N.crowded)J.warnings.push(`no free room for "${R}" near where you put it: move it, shorten it or drop it`)}for(let N of q)if(N.slide)for(let R of J.el.querySelectorAll(`[data-mark="${N.id}"]`))R.style.animation="none",R.style.visibility="hidden";for(let N of q.filter((R)=>R.layer==="caption")){let R=document.createElement("div");R.className="caption",R.dataset.mark=N.id,R.textContent=N.text,R.style.left=J.width/2+"px",R.style.bottom="28px",R.style.opacity=F?"0":"1",Y.captions.appendChild(R),J.capNodes[J.caps.indexOf(N)]=R}let v=[];for(let N of Q){if(N.layer==="caption")v.push(N.text);if(N.layer==="scene"){for(let R of N.timeline)if(R.kind==="step"&&R.text)v.push(R.text)}}if(F&&v.length>J.said)window.webkit?.messageHandlers?.canopy?.postMessage({voice:"prepare",lines:v.slice(J.said)}),J.said=v.length;for(let N of Q.filter((R)=>R.layer==="scene"&&J.built.has(R.id)&&!J.gone.has(R.id))){let R=Z?1/0:X(N),g=J.scenes.get(N.id);if(g){if(g.open){let x=N.timeline.filter((j)=>j.group>g.upTo&&j.group<R);if(x.length||Z)g.sc.extend(N,x,!Z),g.upTo=Math.max(g.upTo,...x.map((j)=>j.group)),g.open=!Z}continue}let f=M$(J,N.beat),b=N.timeline.filter((x)=>x.group<R);try{let x=ZH({...N,timeline:b,open:!Z},{s:K,dark:W,palette:BQ,motion:F,sans:HJ.runde,begin:f?new Promise((j)=>{(J.begins[f-1]||=[]).push(j)}):null,delay:(N.beat-(f?J.caps[f-1].resume:0))*HJ.beat,narrate:(j)=>EH(j),voiced:XH(),get shot(){return J.shot},W:J.W,H:J.H,onStep:(j)=>ZE(J,N.id,j)});J.playing.push(x.done),x.node.dataset.mark=N.id,x.node.figure=x,Y.scenes.appendChild(x.node),L(x.node,N.beat),s7.push(x),J.scenes.set(N.id,{sc:x,upTo:Math.max(0,...b.map((j)=>j.group)),open:!Z})}catch(x){J.errors.push(`${N.id} scene: ${x.message}`)}}let h=[...J.kept,...Q.filter((N)=>J.built.has(N.id))].filter((N)=>!J.gone.has(N.id));if(JJ={items:h,s:K,cards:YE(h,K),closing:null},QG(!1),!J.loop)J.loop=$E(J),J.playing.push(J.loop);return J.wake(),!0}async function $E(J){let{s:Q,mode:$,motion:Z,layers:G}=J,K=async(Y)=>{while(UZ(J)&&!Y())await J.changed();return UZ(J)},W=(Y)=>J.items.filter((X)=>X.layer==="live"&&M$(J,X.beat)===Y).sort((X,E)=>X.beat-E.beat),H=(Y)=>{for(let X of[...J.kept,...J.items]){if(X.layer==="caption"||X.layer==="scene"||X.slide||X.kind==="board"||X.kind==="figure"||X.kind==="sticky")continue;if(J.kept.includes(X)||M$(J,X.beat)<Y)qZ(X.id)}},F=async(Y,X)=>{let E=0,U=[];while(E<Y.length&&Y[E].kind==="highlight")U.push(Y[E++]);await Promise.all(U.map((D)=>HH(D,Q,G.live,$,J.missed,J.number))),await X;for(;E<Y.length;E++){if(!UZ(J))return;let D=Y[E];if(D.kind==="reveal"){if(H(M$(J,D.beat)+1),await K9(0.25),!await DH(D.find,{center:!0,nth:D.nth}))J.missed.push(D.find);await K9(0.3)}else await HH(D,Q,G.live,$,J.missed,J.number)}};if(!await K(()=>i7(J,0)))return;if(!Z&&!J.items.some((Y)=>Y.layer==="live"))return;if(await F(W(0),Promise.resolve()),J.caps.length)await K9(Math.max(0,J.caps[0].beat*HJ.beat-0.2));for(let Y=0;;Y++){if(!await K(()=>J.final||J.caps.length>Y+1))return;if(Y>=J.caps.length)break;if(Y)J.capNodes[Y-1].style.opacity="0";J.capNodes[Y].style.opacity="1";for(let D of J.segNodes[Y]||[])D.style.animationPlayState="running";for(let D of J.begins[Y]||[])D();let X=J.caps[Y],E=J.caps[Y+1],U=((E?E.beat:X.resume+8)-X.resume)*HJ.beat;await F(W(Y+1),Promise.all([EH(X.text),K9(Math.max(0.8,U))]))}if(J.missed.length&&UZ(J))window.webkit?.messageHandlers?.canopy?.postMessage({missed:J.missed,number:J.number})}function WH(J,Q,$){return J.items.filter((G)=>G.slide&&G.slide.scene===Q&&G.slide.n===$).map((G)=>G.id).flatMap((G)=>[...J.el.querySelectorAll(`[data-mark="${G}"]`)])}function ZE(J,Q,$){let Z=J.slideShown.get(Q);if(Z===$)return;let G=WH(J,Q,$);if(Z!=null&&G.length)for(let K of WH(J,Q,Z))K.style.transition="opacity 0.25s ease",K.style.opacity="0",setTimeout(()=>{K.style.visibility="hidden"},260);if(!G.length)return;J.slideShown.set(Q,$),G.forEach((K,W)=>{K.style.visibility="visible",K.style.opacity="",K.style.transition="",K.style.animation=J.motion?`settle 0.32s ${HJ.easeIn} ${(W*HJ.beat).toFixed(2)}s both`:"none"})}var GE=0,o7=new Map;function DH(J,{center:Q=!1,nth:$=0}={}){let Z=window.webkit?.messageHandlers?.canopy;if(!Z)return Promise.resolve(null);let G=++GE;return new Promise((K)=>{let W=setTimeout(()=>LH(G,null),8000);o7.set(G,(H)=>{clearTimeout(W),K(H)}),Z.postMessage({locate:J,id:G,center:Q,nth:$})})}function LH(J,Q){let $=o7.get(J);if($)o7.delete(J),$(Q&&Q.rects&&Q.rects.length?Q:null)}var KE={light:{marker:"rgba(253, 224, 71, 0.55)"},dark:{marker:"rgba(250, 204, 21, 0.38)"}};async function HH(J,Q,$,Z,G,K){let W=await DH(J.find,{nth:J.nth});if(EZ!==K)return;if(!W){G.push(J.find);return}let H="http://www.w3.org/2000/svg",F=document.createElementNS(H,"g");F.dataset.mark=J.id,F.dataset.bx=mJ.dx,F.dataset.by=mJ.dy;let Y=(U,D)=>/^#/.test(U)?U:(BQ[U]||BQ.indigo)[Z][D],X=Y(J.color,"stroke"),E=W.rects.map((U)=>U.map((D)=>D*Q));if(E.forEach((U,D)=>{let[q,M,L,O]=U,T;if(J.as==="marker")T=document.createElementNS(H,"rect"),Object.entries({x:q-2,y:M-1,width:L+4,height:O+2,rx:3,fill:J.color==="yellow"?KE[Z].marker:Y(J.color,"fill")}).forEach(([P,w])=>T.setAttribute(P,w)),T.style.mixBlendMode=Z==="dark"?"screen":"multiply";else if(J.as==="underline")T=document.createElementNS(H,"path"),T.setAttribute("d",`M${q},${M+O+2} L${q+L},${M+O+2}`),Object.entries({stroke:X,"stroke-width":2.5,"stroke-linecap":"round",fill:"none"}).forEach(([P,w])=>T.setAttribute(P,w));else T=document.createElementNS(H,"rect"),Object.entries({x:q-5,y:M-4,width:L+10,height:O+8,rx:5,fill:"none",stroke:X,"stroke-width":2}).forEach(([P,w])=>T.setAttribute(P,w));T.style.transformBox="fill-box",T.style.transformOrigin="left center",T.style.animation=W9()?"none":`sweep 0.32s ${HJ.easeIn} ${(D*0.18).toFixed(2)}s both`,F.appendChild(T)}),$.appendChild(F),J.note){let U=Math.min(...E.map((L)=>L[1])),D=Math.min(...E.map((L)=>L[0])),q=Math.max(...E.map((L)=>L[1]+L[3])),M=document.createElement("div");M.className="hl-note",M.dataset.mark=J.id,M.dataset.bx=mJ.dx,M.dataset.by=mJ.dy,M.textContent=J.note,M.style.left=Math.max(8,D)+"px",M.style.top=(U>44?U-34:q+8)+"px",M.style.background=X,k$().appendChild(M)}QG(!1),await K9(0.35+E.length*0.18)}var mJ={dx:0,dy:0,region:null,lost:!1};function LZ(J){let Q=Array.isArray(J.region)&&J.region.length===4?J.region.map(Number):null;mJ={dx:+J.dx||0,dy:+J.dy||0,region:Q,lost:J.lost===!0}}function WE(J){return LZ(J||{}),QG(!0),!0}var HE=(J,Q)=>!Q.has(J.id)&&J.layer!=="caption"&&J.layer!=="scene"&&!J.slide&&J.kind!=="board"&&J.kind!=="figure"&&J.kind!=="sticky";function QG(J){let Q=MJ,$=Q?Q.s:JJ?.s;if(!$)return;let Z=new Map([...Q?[...Q.kept,...Q.items]:[],...JJ?JJ.items:[]].map((F)=>[F.id,F])),G=new Set(JJ?JJ.cards.flatMap((F)=>F.marks):[]),K=mJ.region,W=24,H=(F,Y)=>!K||F>=K[0]-W&&Y>=K[1]-W&&F<=K[0]+K[2]+W&&Y<=K[1]+K[3]+W;for(let F of k$().querySelectorAll("[data-mark]")){let Y=Z.get(F.dataset.mark);if(!Y||!HE(Y,G))continue;let X=Y.layer==="live",E=Y.box?Y.box[0]+Y.box[2]/2:0,U=Y.box?Y.box[1]+Y.box[3]/2:0,D=X||!Y.box||H(E,U)||H(E+mJ.dx,U+mJ.dy),q=D?mJ.dx-(+F.dataset.bx||0):0,M=D?mJ.dy-(+F.dataset.by||0):0;F.style.transition=J&&!W9()?"translate 0.18s ease-out":"",F.style.translate=q||M?`${(q*$).toFixed(1)}px ${(M*$).toFixed(1)}px`:"";let L=D&&!X&&(mJ.lost||Y.box&&K&&!H(E+mJ.dx,U+mJ.dy));F.style.visibility=L?"hidden":""}}function YE(J,Q){let $=(G,K)=>G[0]>=K[0]-2&&G[1]>=K[1]-2&&G[0]+G[2]<=K[0]+K[2]+2&&G[1]+G[3]<=K[1]+K[3]+2,Z=[];for(let G of J)if(G.kind==="board"||G.kind==="figure"||G.kind==="scene")Z.push({id:G.id,box:G.box,marks:[G.id,...J.filter((K)=>K.slide&&K.slide.scene===G.id).map((K)=>K.id)]});for(let G of J){if(G.kind==="board"||G.kind==="figure"||G.kind==="scene"||G.kind==="caption"||G.slide||G.layer==="ui"||G.layer==="live"||G.kind==="focus")continue;let K=Z.find((W)=>J.find((H)=>H.id===W.id).kind==="board"&&$(G.box,W.box));if(K)K.marks.push(G.id);else if(G.kind==="sticky")Z.push({id:G.id,box:G.box,marks:[G.id]})}for(let G of Z)G.rect=G.box.map((K)=>K*Q);return Z}var a7=(J)=>k$().querySelectorAll(`[data-mark="${J}"]`);function qZ(J){for(let Q of a7(J)){if(!Q.isConnected)continue;Q.style.animation=W9()?"none":"leave 0.22s cubic-bezier(0.895, 0.03, 0.685, 0.22) both",setTimeout(()=>{Q.figure?.dispose(),Q.remove(),B$=B$.filter(($)=>$!==Q.figure)},W9()?0:240)}}function FE(){if(!JJ)return 0;let J=new Set(JJ.cards.flatMap((Q)=>Q.marks));for(let Q of JJ.items)if(!J.has(Q.id))qZ(Q.id);for(let Q of JJ.items)if(!J.has(Q.id))MJ?.gone.add(Q.id);return JJ.items=JJ.items.filter((Q)=>J.has(Q.id)),JJ.cards.length}function OH(J){if(!JJ)return 0;let Q=JJ.cards.find(($)=>$.id===J);if(!Q)return JJ.cards.length;for(let $ of Q.marks)qZ($),MJ?.gone.add($);return JJ.cards=JJ.cards.filter(($)=>$!==Q),JJ.items=JJ.items.filter(($)=>!Q.marks.includes($.id)),i9(),JJ.cards.length}var nJ=null,OZ=null;function UE(J,Q){if(!JJ||!JJ.cards.length)return i9(),"none";let $=(G)=>J>=G[0]&&Q>=G[1]&&J<=G[0]+G[2]&&Q<=G[1]+G[3];if(nJ&&OZ&&$(nJ.hit))return"close";let Z=[...JJ.cards].reverse().find((G)=>$([G.rect[0]-14,G.rect[1]-14,G.rect[2]+28,G.rect[3]+28]));if(!Z)return i9(),"none";if(OZ!==Z.id)XE(Z);return $(nJ.hit)?"close":"card"}function XE(J){i9(!0);let[Q,$,Z]=J.rect,G=Math.min(Q+Z,JJ.s?k$().clientWidth-12:Q+Z),K=Math.max(12,$);nJ=document.createElement("button"),nJ.className="card-close",nJ.setAttribute("aria-label","Close"),nJ.innerHTML='<svg width="10" height="10" viewBox="0 0 10 10"><path d="M2 2L8 8M8 2L2 8" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/></svg>',Object.assign(nJ.style,{left:G-11+"px",top:K-11+"px"}),nJ.hit=[G-14,K-14,28,28],nJ.onclick=()=>{let W=OH(J.id);window.webkit?.messageHandlers?.canopy?.postMessage({cardsLeft:W})},OZ=J.id,k$().appendChild(nJ)}function i9(){nJ?.remove(),nJ=null,OZ=null}function EE(){return JJ?JJ.cards.length:0}function NE(J,Q){let $=document.createElementNS("http://www.w3.org/2000/svg","svg");return $.setAttribute("width",J),$.setAttribute("height",Q),$.setAttribute("viewBox",`0 0 ${J} ${Q}`),$.classList.add("layer"),$}function YQ(J){let Q=document.createElementNS("http://www.w3.org/2000/svg","g");return Q.innerHTML=J,Q}function P$(J,Q,$,Z,{anchor:G="start",size:K=12,below:W=!1}={}){let H=Math.ceil(UH($,K,"sans",500))+16,F=K+10,Y=G==="middle"?J-H/2:J,X=W?Q:Q-F/2;return{w:H,h:F,left:Y,top:X,markup:`<g data-label="1"><rect x="${Y}" y="${X}" width="${H}" height="${F}" rx="${F/2}" fill="${Z}"/><text x="${Y+H/2}" y="${X+F/2}" text-anchor="middle" dominant-baseline="central" fill="#FFFFFF" font-family="${nQ(HJ.sans)}" font-size="${K}" font-weight="500">${nQ($)}</text></g>`}}function YH(J,Q,$,Z,G,K,W,H={}){let F=[[Q+Z/2,$+G+8,"middle"],[Q+Z/2,$-8-22,"middle"],[Q+Z+8,$+G/2-11,"start"],[Q-8,$+G/2-11,"end"]];for(let[X,E,U]of F){let D=P$(X,E,J,K,{anchor:U==="end"?"start":U,below:!0,...H});if(U==="end")D.left-=D.w,D.markup=P$(X-D.w,E,J,K,{below:!0,...H}).markup;let q=[D.left,D.top,D.w,D.h];if(!W.some((M)=>q[0]<M[0]+M[2]+4&&q[0]+q[2]+4>M[0]&&q[1]<M[1]+M[3]+4&&q[1]+q[3]+4>M[1]))return W.push(q),D.markup}let Y=P$(F[0][0],F[0][1],J,K,{anchor:"middle",below:!0,...H});return W.push([Y.left,Y.top,Y.w,Y.h]),W.crowded?.push(J),Y.markup}var c9=(J,Q)=>Q.some(($)=>J[0]<$[0]+$[2]+4&&J[0]+J[2]+4>$[0]&&J[1]<$[1]+$[3]+4&&J[1]+J[3]+4>$[1]);function DE(J,Q,$,Z,G,K){let W=(Y)=>Y*Q,H=HJ.selection,F=HJ.ground[$];switch(J.kind){case"select":{let[Y,X,E,U]=[W(J.x),W(J.y),W(J.w),W(J.h)],D=[[Y,X],[Y+E,X],[Y+E,X+U],[Y,X+U]].map(([M,L])=>`<circle cx="${M}" cy="${L}" r="4" fill="${F}" stroke="${H}" stroke-width="1.5"/>`).join(""),q="";if(J.name){H9.font=`600 12px ${HJ.sans}`;let M=Math.ceil(H9.measureText(J.name).width)+12,L=X+U+8;if(c9([Y+E/2-M/2,L,M,22],G))L=X-30;if(c9([Y+E/2-M/2,L,M,22],G))G.crowded.push(J.name);q=FH(J.name,Y+E/2,L,H),G.push([Y+E/2-M/2,L,M,22])}return YQ(`<rect x="${Y}" y="${X}" width="${E}" height="${U}" fill="none" stroke="${H}" stroke-width="1.5"/>${D}${q}`)}case"hover":{let[Y,X,E,U]=[W(J.x)-3,W(J.y)-3,W(J.w)+6,W(J.h)+6];return YQ(`<rect x="${Y}" y="${X}" width="${E}" height="${U}" rx="8" fill="none" stroke="${H}" stroke-width="2"/>`+(J.name?YH(J.name,Y,X,E,U,n7(H),G):""))}case"ring":{let Y=n9("indigo",Z),[E,U,D,q]=[W(J.x)-10,W(J.y)-10,W(J.w)+20,W(J.h)+20];return YQ(`<rect x="${E}" y="${U}" width="${D}" height="${q}" rx="12" fill="${Y}" fill-opacity="0.08" stroke="${Y}" stroke-width="1.5"/>`+(J.name?YH(J.name,E,U,D,q,Y,G):""))}case"cursor":{let[Y,X]=[W(J.x),W(J.y)],E=n9(J.tone,Z),U=`<g transform="translate(${Y-2.75} ${X-1.8}) scale(0.9167)" filter="url(#cursorShadow)"><path d="M3 2.5 L3 19.5 L7.6 15.2 L10.4 21.4 L13.4 20.1 L10.7 14 L17 14 Z" fill="${E}" stroke="#FFFFFF" stroke-width="1.5" stroke-linejoin="round"/></g>`,D='<defs><filter id="cursorShadow" x="-50%" y="-50%" width="200%" height="200%"><feDropShadow dx="0" dy="1" stdDeviation="0.75" flood-color="#09090B" flood-opacity="0.18"/></filter></defs>',q="";if(J.name){let M=[[Y+14,X+16],[Y+14,X-30],null,null],L;for(let O of M){if(L=O?P$(O[0],O[1],J.name,E,{size:13,below:!0}):null,!L){let T=P$(0,0,J.name,E,{size:13,below:!0});L=P$(Y-6-T.w,M.indexOf(O)===2?X+16:X-30,J.name,E,{size:13,below:!0})}if(L.left>=2&&L.top>=2&&L.left+L.w<=G.size[0]-2&&L.top+L.h<=G.size[1]-2&&!c9([L.left,L.top,L.w,L.h],G))break}if(c9([L.left,L.top,L.w,L.h],G))G.crowded.push(J.name);q=L.markup,G.push([L.left,L.top,L.w,L.h])}return YQ('<defs><filter id="cursorShadow" x="-50%" y="-50%" width="200%" height="200%"><feDropShadow dx="0" dy="1" stdDeviation="0.75" flood-color="#09090B" flood-opacity="0.18"/></filter></defs>'+U+q)}case"step":{let[Y,X]=[W(J.x),W(J.y)],E=n9("indigo",Z);return YQ(`<circle cx="${Y}" cy="${X}" r="11" fill="${E}" stroke="${F}" stroke-width="2"/><text x="${Y}" y="${X}" text-anchor="middle" dominant-baseline="central" fill="#FFFFFF" font-family="${nQ(HJ.sans)}" font-size="12" font-weight="600">${nQ(J.name)}</text>`)}case"pill":{let Y=P$(W(J.x),W(J.y),J.name,n9(J.tone,Z),{anchor:J.anchor,below:!0,size:13});return G.push([Y.left,Y.top,Y.w,Y.h]),YQ(Y.markup)}case"marquee":{let[Y,X]=HJ.brush[$];return YQ(`<rect x="${W(J.x)}" y="${W(J.y)}" width="${W(J.w)}" height="${W(J.h)}" fill="${Y}" stroke="${X}" stroke-width="1"/>`)}case"measure":{let[Y,X,E,U]=[W(J.p[0]),W(J.p[1]),W(J.q[0]),W(J.q[1])],D=Math.atan2(U-X,E-Y),q=-Math.sin(D)*4,M=Math.cos(D)*4,L=[[Y,X],[E,U]].map(([z,T])=>`<line x1="${z-q}" y1="${T-M}" x2="${z+q}" y2="${T+M}" stroke="${H}" stroke-width="1"/>`).join(""),O=[(Y+E)/2-30,(X+U)/2-11,60,22];if(c9(O,G))G.crowded.push(J.name);return G.push(O),YQ(`<line x1="${Y}" y1="${X}" x2="${E}" y2="${U}" stroke="${H}" stroke-width="1"/>${L}${FH(J.name,(Y+E)/2,(X+U)/2-11,H,!0)}`)}}return K.push(`${J.id}: nothing to draw for ${J.kind}`),YQ("")}function FH(J,Q,$,Z,G=!1){let K=G?11:12,W=G?HJ.mono:HJ.sans;H9.font=`600 ${K}px ${W}`;let H=Math.ceil(H9.measureText(J).width)+12,F=22;return`<g data-label="1"><rect x="${Q-H/2}" y="${$}" width="${H}" height="${F}" rx="4" fill="${Z}"/><text x="${Q}" y="${$+F/2}" text-anchor="middle" dominant-baseline="central" fill="#FFFFFF" font-family="${nQ(W)}" font-size="${K}" font-weight="600">${nQ(J)}</text></g>`}var LE=0;function OE(J,Q,$){let[Z,G,K,W]=[J.x*Q,J.y*Q,J.w*Q,J.h*Q],H=`dots${++LE}`,F=20*HJ.zoom,Y=J.name?`<text x="${Z+2}" y="${G-8}" fill="${$==="dark"?"#A1A1AA":"#71717A"}" font-family="${nQ(HJ.sans)}" font-size="12" font-weight="500">${nQ(J.name)}</text>`:"";return YQ(`<defs><pattern id="${H}" x="${Z}" y="${G}" width="${F}" height="${F}" patternUnits="userSpaceOnUse"><circle cx="${F/2}" cy="${F/2}" r="1" fill="${HJ.dots[$]}"/></pattern><filter id="${H}s" x="-20%" y="-20%" width="140%" height="140%"><feDropShadow dx="0" dy="2" stdDeviation="3" flood-color="#000" flood-opacity="0.06"/><feDropShadow dx="0" dy="4" stdDeviation="21" flood-color="#000" flood-opacity="0.08"/></filter></defs><rect x="${Z}" y="${G}" width="${K}" height="${W}" rx="12" fill="${HJ.ground[$]}" filter="url(#${H}s)"/>`+(J.grid?`<rect x="${Z}" y="${G}" width="${K}" height="${W}" rx="12" fill="url(#${H})"/>`:"")+`<rect x="${Z+0.5}" y="${G+0.5}" width="${K-1}" height="${W-1}" rx="11.5" fill="none" stroke="${HJ.border[$]}"/>`+Y)}function qE(J,Q,$){let[Z,G,K,W]=[J.x*Q,J.y*Q,J.w*Q,J.h*Q];return YQ(`<path fill-rule="evenodd" fill="rgba(9,9,11,0.32)" d="M0 0H${$.width}V${$.height}H0Z M${Z+12} ${G}H${Z+K-12}A12 12 0 0 1 ${Z+K} ${G+12}V${G+W-12}A12 12 0 0 1 ${Z+K-12} ${G+W}H${Z+12}A12 12 0 0 1 ${Z} ${G+W-12}V${G+12}A12 12 0 0 1 ${Z+12} ${G}Z"/>`)}function r7(J,Q,$){let Z=(K)=>{let W=K[0]+K[2]/2,H=K[1]+K[3]/2,F=H<$/3?"top":H>2*$/3?"bottom":"",Y=W<Q/3?"left":W>2*Q/3?"right":"";return[F,Y].filter(Boolean).join("-")||"middle"},G=[`Window ${Q} x ${$} (x right, y down).`];for(let K of J){let W=`${K.id} ${K.kind}${K.name?` "${K.name}"`:""}, ${Z(K.box)} [${K.box.join(",")}]`;if(K.layer==="live")W=`${K.id} ${K.kind} "${K.find.slice(0,60)}": found on the page when its turn comes`;if(K.kind==="scene")W+=`: ${K.steps} step(s), ${K.parts.length} parts, about ${Math.round(qH(K))} s to play (${[...new Set(K.parts.map((H)=>H.kind))].join(", ")})`;if(K.kind==="figure")W+=`: ${K.parts.length} parts (${K.parts.map((H)=>H.kind+(H.motions.length?"+"+H.motions.map((F)=>F.kind).join("+"):"")).join(", ")})${K.labels.length?`, ${K.labels.length} labels`:""}`;G.push(W)}return G.join(`
`)}function qH(J){let Q=0;for(let $ of J.timeline)if($.kind==="step")Q+=Math.max(1.5,($.text?$.text.split(/\s+/).length/2.6:0)+0.8);else if($.kind==="wait"||$.kind==="along")Q+=$.secs;else Q+=$.kind==="show"?0.8:1;return Q}window.canopyStage={draw:JE,draft:e5,clear:NZ,dropPointing:FE,closeCard:OH,pointer:UE,cards:EE,spoken:t5,located:LH,follow:WE};})();
