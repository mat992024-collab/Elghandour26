window.MENU_UPGRADE_CONFIG={
  client:"elghandour-honey",
  name:"عسل الغندور",
  instapay:"01223595381",
  vodafone:"",
  hideVodafone:true,
  freeDeliveryThreshold:0,
  announcement:"أهلاً بكم في عسل الغندور — اطلبوا الآن واستمتعوا بعسل طبيعي أصلي"
};
(function(){function clean(){try{var re=/عروض|كومبو|offers|combo/i;document.querySelectorAll('.mu-section').forEach(function(s){if(/عروض|كومبو/.test(s.textContent))s.remove();});document.querySelectorAll('h1,h2,h3,h4,h5').forEach(function(h){if(re.test(h.textContent)){var sec=h.closest('section');if(sec)sec.remove();else{h.style.display='none';var n=h.nextElementSibling;while(n&&n.tagName==='ARTICLE'){n.style.display='none';n=n.nextElementSibling;}}}});document.querySelectorAll('button,a').forEach(function(b){if(re.test(b.textContent)&&b.textContent.length<40)b.remove();});}catch(e){}}function start(){clean();try{new MutationObserver(clean).observe(document.body,{childList:true,subtree:true});}catch(e){}setInterval(clean,600);}if(document.body)start();else document.addEventListener('DOMContentLoaded',start);})();
(function(){function clean3(){try{var re=/الأكثر طلب/;document.querySelectorAll('.mu-section').forEach(function(s){var h=s.querySelector('h1,h2,h3');if(h&&re.test(h.textContent.trim()))s.remove();});document.querySelectorAll('h1,h2,h3,h4').forEach(function(h){if(h.textContent.trim().length<30&&re.test(h.textContent.trim())){var sec=h.closest('section');if(sec){sec.remove();}else{h.style.display='none';var n=h.nextElementSibling;while(n){if(/^H[1-4]$/.test(n.tagName))break;n.style.display='none';n=n.nextElementSibling;}}}});}catch(e){}}function s3(){clean3();try{new MutationObserver(clean3).observe(document.body,{childList:true,subtree:true});}catch(e){}setInterval(clean3,600);}if(document.body)s3();else document.addEventListener('DOMContentLoaded',s3);})();
