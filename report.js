'use strict';
const $=s=>document.querySelector(s), $$=s=>Array.from(document.querySelectorAll(s));
const escapeText=t=>String(t).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
const field=(key,t,tag='span')=>'<'+tag+' data-key="'+key+'">'+escapeText(t)+'</'+tag+'>';
const ext=(link,label)=>'<a class="ext" rel="noreferrer" target="_blank" href="'+link+'">'+label+'</a>';
const html=renderMarket()+'<section id="ala">'+field('part-02','ALA 官网改版','h2')+
 pointList('ala-subtitle','ALA 官网改版副文案',[],[],'添加副文案')+
 overview()+renderBoards()+demoPanel()+'</section>'+renderEnlargement();
$('#report').innerHTML=html;
