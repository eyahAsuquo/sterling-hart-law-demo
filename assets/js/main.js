document.addEventListener("DOMContentLoaded",function(){
var toggle=document.getElementById("navToggle"),nav=document.getElementById("mainNav"),header=document.querySelector(".site-header");
if(toggle&&nav){toggle.addEventListener("click",function(){var open=nav.classList.toggle("open");toggle.setAttribute("aria-expanded",open);if(header)header.classList.toggle("menu-open",open)})}
function onScroll(){if(header)header.classList.toggle("scrolled",window.scrollY>40)}
window.addEventListener("scroll",onScroll,{passive:true});onScroll();
var io=new IntersectionObserver(function(es){es.forEach(function(e,i){if(e.isIntersecting){setTimeout(function(){e.target.classList.add("in")},(i%4)*80);io.unobserve(e.target)}})},{threshold:.12});
document.querySelectorAll(".reveal").forEach(function(el){io.observe(el)});
var cio=new IntersectionObserver(function(es){es.forEach(function(e){if(!e.isIntersecting)return;cio.unobserve(e.target);
var end=+e.target.dataset.count,start=performance.now();
function tick(now){var p=Math.min((now-start)/1600,1);e.target.textContent=Math.round(end*p).toLocaleString()+(p===1?"+":"");if(p<1)requestAnimationFrame(tick)}
requestAnimationFrame(tick)})},{threshold:.4});
document.querySelectorAll("[data-count]").forEach(function(el){cio.observe(el)});
var form=document.getElementById("consultForm");
if(form){form.addEventListener("submit",function(e){e.preventDefault();
document.getElementById("formNote").textContent="Thank you. Your consultation request has been received. We will reply within one business day.";
form.reset()})}
});
