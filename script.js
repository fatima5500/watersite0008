
document.addEventListener('DOMContentLoaded',function(){
 var t=document.querySelector('.nav-toggle'),n=document.querySelector('nav.main-nav');
 if(t&&n){t.addEventListener('click',function(){n.classList.toggle('open');t.setAttribute('aria-expanded',n.classList.contains('open'));});}
 document.querySelectorAll('.drop>button').forEach(function(b){
  b.addEventListener('click',function(e){if(window.innerWidth<=760){e.preventDefault();b.parentElement.classList.toggle('open');}});
 });
 var s=document.getElementById('faq-search');
 if(s){s.addEventListener('input',function(){var q=s.value.toLowerCase();
  document.querySelectorAll('.faq-item').forEach(function(it){it.style.display=it.textContent.toLowerCase().indexOf(q)>-1?'':'none';});
  document.querySelectorAll('.faq-cat').forEach(function(c){var any=false;c.querySelectorAll('.faq-item').forEach(function(it){if(it.style.display!=='none')any=true;});c.style.display=any?'':'none';});
 });}
});
