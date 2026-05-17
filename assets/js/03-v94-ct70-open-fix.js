// Big Easy Minis V97 Modular JS: extracted from inline script #3.
function openCT70Center(){
  if(typeof go === 'function'){
    go('ct70id');
  } else {
    document.querySelectorAll('.screen').forEach(function(s){s.classList.add('hide');});
    var el=document.getElementById('ct70id');
    if(el){el.classList.remove('hide'); window.scrollTo(0,0);}
  }
}
