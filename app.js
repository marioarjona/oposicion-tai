/* Barra común y progreso guardado en este navegador */
const T={
 get(k,d){try{return JSON.parse(localStorage.getItem('tai-'+k))??d}catch(e){return d}},
 set(k,v){try{localStorage.setItem('tai-'+k,JSON.stringify(v))}catch(e){}},
 dia(n=0){const d=new Date();d.setDate(d.getDate()+n);return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0')},
 esc(s){return String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]))},
 mezcla(a){a=[...a];for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a},
 num(n){return n.toFixed(2).replace('.',',')},
 /* repaso espaciado: cada acierto aleja el siguiente repaso, cada fallo lo trae a hoy */
 ESPERA:[0,1,3,7,14,30]
};
{
const here=location.pathname.split('/').pop()||'index.html';
const P=[['temario.html','Temario'],['examen.html','Tests'],['redes.html','Redes'],['plan.html','Plan']];
const b=document.createElement('div');b.className='barra';
b.innerHTML='<nav class="in" aria-label="Secciones"><a class="m" href="index.html">Oposición TAI</a>'+P.map(([h,t])=>`<a href="${h}"${h===here?' aria-current="page"':''}>${t}</a>`).join('')+'</nav>';
document.body.prepend(b);
}
