/* Preguntas calculadas al momento: no se agotan */
window.generar=function(n){
 const az=(a,b)=>a+Math.floor(Math.random()*(b-a+1)),ip=x=>[24,16,8,0].map(s=>(x>>>s)&255).join('.');
 const mk=(t,q,ok,mal,w)=>{const o=[String(ok)];for(const m of mal.map(String))if(o.length<4&&!o.includes(m))o.push(m);let k=1;while(o.length<4){const c=String(Number(ok)+k++);if(!o.includes(c))o.push(c)}return{t,q,o,w}};
 const F=[
 ()=>{const p=az(19,30),h=2**(32-p)-2;return mk('IV.7',`¿Cuántos hosts utilizables tiene una red /${p}?`,h,[h+2,h+1,(h+2)*2-2,(h+2)/2-2],`2^(32−${p}) − 2.`)},
 ()=>{const p=az(25,29),s=2**(32-p),x=az(1,254),b=Math.floor(x/s)*s,r='192.168.'+az(0,255)+'.';return mk('IV.7',`¿Cuál es la dirección de red de ${r}${x}/${p}?`,r+b,[r+(b+s-1),r+(b+1),r+(b>=s?b-s:b+s),r+x],`Bloques de ${s}.`)},
 ()=>{const p=az(25,29),s=2**(32-p),x=az(1,254),b=Math.floor(x/s)*s,r='10.0.'+az(0,255)+'.';return mk('IV.7',`¿Cuál es la dirección de difusión de ${r}${x}/${p}?`,r+(b+s-1),[r+(b+s-2),r+b,r+(b+s),r+255],`Última del bloque de ${s}.`)},
 ()=>{const p=az(17,30),m=(0xffffffff<<(32-p))>>>0;return mk('IV.7',`¿Qué máscara corresponde a /${p}?`,ip(m),[p-1,p+1,p-2,p+2].map(i=>ip((0xffffffff<<(32-i))>>>0)),`${p} bits a uno.`)},
 ()=>{const x=az(33,255);return mk('II.1',`El binario ${x.toString(2)} en decimal es:`,x,[x+1,x-2,x+4],'Suma de potencias de 2.')},
 ()=>{const x=az(26,255),h=v=>v.toString(16).toUpperCase();return mk('II.1',`El decimal ${x} en hexadecimal es:`,h(x),[h(x+1),h(x-1),h(x+16)],`${x} en base 16.`)},
 ()=>{const d=az(4,8),t=az(2,8),r=[[0,d,'n'],[5,d-1,'n − 1'],[6,d-2,'n − 2']][az(0,2)];return mk('IV.2',`Capacidad útil de un RAID ${r[0]} con ${d} discos de ${t} TB:`,r[1]*t+' TB',[d,d-1,d-2,d/2].map(k=>k*t+' TB'),`(${r[2]}) × ${t} TB.`)}
 ];
 const out=[],vistos=new Set();let i=az(0,F.length-1),g=0;
 while(out.length<n&&g++<n*20){const q=F[i++%F.length]();if(!vistos.has(q.q)){vistos.add(q.q);out.push(q)}}
 return out;
};
