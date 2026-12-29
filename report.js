'use strict';
const $=s=>document.querySelector(s), $$=s=>Array.from(document.querySelectorAll(s));
const escapeText=t=>String(t).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
const field=(key,t,tag='span')=>'<'+tag+' data-key="'+key+'">'+escapeText(t)+'</'+tag+'>';
const ext=(link,label)=>'<a class="ext" rel="noreferrer" target="_blank" href="'+link+'">'+label+'</a>';
const chapter=(n,name,date)=>'<div class="row chapter"><b>'+field('part-'+n,name)+'</b><small>'+field('date-'+n,date)+'</small></div>';
const html=renderMarket()+'<section id="ala">'+field('part-02','ALA 官网改版','h2')+
 overview()+renderBoards()+demoPanel()+'</section>'+renderEnlargement();
$('#report').innerHTML=html;
