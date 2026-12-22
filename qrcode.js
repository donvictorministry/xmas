/* DV Christmas Card - qrcode.js: inline QR code generator, no library */
function dvQR(txt){
 var bytes=[],u=unescape(encodeURIComponent(txt)),i,j,k;for(i=0;i<u.length;i++)bytes.push(u.charCodeAt(i));
 var ECC=[0,10,16,26,18,24,16,18,22,22,26],NB=[0,1,1,1,2,2,4,4,4,5,5];
 function raw(v){var r=(16*v+128)*v+64;if(v>=2){var a=Math.floor(v/7)+2;r-=(25*a-10)*a-55;if(v>=7)r-=36}return r}
 var ver=1;for(;ver<=10;ver++){if(4+(ver<10?8:16)+8*bytes.length<=(Math.floor(raw(ver)/8)-ECC[ver]*NB[ver])*8)break}
 if(ver>10)return null;
 var cap=Math.floor(raw(ver)/8)-ECC[ver]*NB[ver],bits=[];
 function put(val,len){for(var q=len-1;q>=0;q--)bits.push((val>>>q)&1)}
 put(4,4);put(bytes.length,ver<10?8:16);bytes.forEach(function(b){put(b,8)});
 put(0,Math.min(4,cap*8-bits.length));while(bits.length%8)bits.push(0);
 for(var pad=0xEC;bits.length<cap*8;pad^=0xEC^0x11)put(pad,8);
 var data=[];for(i=0;i<bits.length;i+=8){var b=0;for(j=0;j<8;j++)b=(b<<1)|bits[i+j];data.push(b)}
 var nb=NB[ver],el=ECC[ver],rc=Math.floor(raw(ver)/8),ns=nb-rc%nb,sl=Math.floor(rc/nb);
 function mul(x,y){var z=0;for(var q=7;q>=0;q--){z=(z<<1)^((z>>>7)*0x11D);z^=((y>>>q)&1)*x}return z}
 var div=[];for(i=0;i<el;i++)div.push(0);div[el-1]=1;var root=1;
 for(i=0;i<el;i++){for(j=0;j<el;j++){div[j]=mul(div[j],root);if(j+1<el)div[j]^=div[j+1]}root=mul(root,2)}
 var blocks=[];k=0;
 for(i=0;i<nb;i++){var dat=data.slice(k,k+sl-el+(i<ns?0:1));k+=dat.length;var rem=[];for(j=0;j<el;j++)rem.push(0);
  for(var di=0;di<dat.length;di++){var f=dat[di]^rem.shift();rem.push(0);for(var q=0;q<el;q++)rem[q]^=mul(div[q],f)}
  if(i<ns)dat.push(0);blocks.push(dat.concat(rem))}
 var all=[];for(i=0;i<blocks[0].length;i++)for(j=0;j<nb;j++){if(i!==sl-el||j>=ns)all.push(blocks[j][i])}
 var n=ver*4+17,M=[],F=[];for(i=0;i<n;i++){M.push(new Array(n).fill(false));F.push(new Array(n).fill(false))}
 function sf(x,y,d){M[y][x]=d;F[y][x]=true}
 for(i=0;i<n;i++){sf(6,i,i%2===0);sf(i,6,i%2===0)}
 function fp(x,y){for(var dy=-4;dy<=4;dy++)for(var dx=-4;dx<=4;dx++){var d=Math.max(Math.abs(dx),Math.abs(dy)),xx=x+dx,yy=y+dy;if(xx>=0&&xx<n&&yy>=0&&yy<n)sf(xx,yy,d!==2&&d!==4)}}
 fp(3,3);fp(n-4,3);fp(3,n-4);
 if(ver>1){var na=Math.floor(ver/7)+2,st=Math.ceil((ver*4+4)/(na*2-2))*2,al=[6];for(var ps=n-7;al.length<na;ps-=st)al.splice(1,0,ps);
  for(i=0;i<na;i++)for(j=0;j<na;j++){if((i===0&&j===0)||(i===0&&j===na-1)||(i===na-1&&j===0))continue;
   for(var dy=-2;dy<=2;dy++)for(var dx=-2;dx<=2;dx++)sf(al[i]+dx,al[j]+dy,Math.max(Math.abs(dx),Math.abs(dy))!==1)}}
 function fb(mask){var r=mask;for(var q=0;q<10;q++)r=(r<<1)^((r>>>9)*0x537);var bb=((mask<<10)|r)^0x5412;function g(q){return((bb>>>q)&1)!==0}
  for(q=0;q<=5;q++)sf(8,q,g(q));sf(8,7,g(6));sf(8,8,g(7));sf(7,8,g(8));for(q=9;q<15;q++)sf(14-q,8,g(q));
  for(q=0;q<8;q++)sf(n-1-q,8,g(q));for(q=8;q<15;q++)sf(8,n-15+q,g(q));sf(8,n-8,true)}
 fb(0);
 if(ver>=7){var r2=ver;for(i=0;i<12;i++)r2=(r2<<1)^((r2>>>11)*0x1F25);var vb=(ver<<12)|r2;
  for(i=0;i<18;i++){var bt=((vb>>>i)&1)!==0,a=n-11+i%3,c=Math.floor(i/3);sf(a,c,bt);sf(c,a,bt)}}
 var idx=0;
 for(var right=n-1;right>=1;right-=2){if(right===6)right=5;
  for(var vert=0;vert<n;vert++)for(j=0;j<2;j++){var x=right-j,up=((right+1)&2)===0,y=up?n-1-vert:vert;
   if(!F[y][x]&&idx<all.length*8){M[y][x]=((all[idx>>>3]>>>(7-(idx&7)))&1)!==0;idx++}}}
 function am(m){for(var y=0;y<n;y++)for(var x=0;x<n;x++){var iv;
  switch(m){case 0:iv=(x+y)%2===0;break;case 1:iv=y%2===0;break;case 2:iv=x%3===0;break;case 3:iv=(x+y)%3===0;break;
   case 4:iv=(Math.floor(x/3)+Math.floor(y/2))%2===0;break;case 5:iv=x*y%2+x*y%3===0;break;case 6:iv=(x*y%2+x*y%3)%2===0;break;default:iv=((x+y)%2+x*y%3)%2===0}
  if(!F[y][x]&&iv)M[y][x]=!M[y][x]}}
 function pen(){var s=0,d=0,x,y,run,c;
  for(y=0;y<n;y++){run=1;for(x=1;x<n;x++){if(M[y][x]===M[y][x-1])run++;else{if(run>=5)s+=run-2;run=1}}if(run>=5)s+=run-2}
  for(x=0;x<n;x++){run=1;for(y=1;y<n;y++){if(M[y][x]===M[y-1][x])run++;else{if(run>=5)s+=run-2;run=1}}if(run>=5)s+=run-2}
  for(y=0;y<n-1;y++)for(x=0;x<n-1;x++){c=M[y][x];if(c===M[y][x+1]&&c===M[y+1][x]&&c===M[y+1][x+1])s+=3}
  for(y=0;y<n;y++)for(x=0;x<n;x++)if(M[y][x])d++;
  return s+Math.floor(Math.abs(d*20-n*n*10)/(n*n))*10}
 var best=0,bp=1e9;for(var m=0;m<8;m++){am(m);fb(m);var pp=pen();if(pp<bp){bp=pp;best=m}am(m)}
 am(best);fb(best);
 return{n:n,g:function(x,y){return M[y][x]}}}
function dvQRSvg(txt){var q=dvQR(txt);if(!q)return '';var d='',n=q.n,x,y;
 for(y=0;y<n;y++)for(x=0;x<n;x++)if(q.g(x,y))d+='M'+(x+4)+' '+(y+4)+'h1v1h-1z';
 return '<svg viewBox="0 0 '+(n+8)+' '+(n+8)+'" shape-rendering="crispEdges" role="img" aria-label="QR code with account details"><rect width="100%" height="100%" fill="#fff"/><path d="'+d+'" fill="#000"/></svg>'}
