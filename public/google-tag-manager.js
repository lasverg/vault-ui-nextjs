(function(){
  try {
    var s = document.currentScript;
    var gtmId = s && s.dataset ? s.dataset.id : undefined;
    if (!gtmId) return;
    (function(w,d,t,l,i){
      w[l]=w[l]||[];
      w[l].push({'gtm.start': new Date().getTime(), event:'gtm.js'});
      var f=d.getElementsByTagName(t)[0],
          j=d.createElement(t),
          dl=l!='dataLayer'?'&l='+l:'';
      j.async=true;
      j.src='https://www.googletagmanager.com/gtm.js?id='+i+dl;
      f.parentNode.insertBefore(j,f);
    })(window,document,'script','dataLayer', gtmId);
  } catch (e) {
    void e;
  }
})();
