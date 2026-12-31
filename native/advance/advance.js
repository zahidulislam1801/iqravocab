(function(){
  var C=window.Capacitor, F=C&&C.Plugins&&C.Plugins.IqFeel;
  if(!F) return;
  var last='';
  function bars(){
    var els=[document.body,document.documentElement];
    for(var i=0;i<els.length;i++){
      var m=getComputedStyle(els[i]).backgroundColor.match(/[\d.]+/g);
      if(m&&(m.length<4||+m[3]===1)){
        var key=m.slice(0,3).join(',');
        if(key!==last){last=key;F.bars({r:+m[0],g:+m[1],b:+m[2]}).catch(function(){last=''})}
        return;
      }
    }
  }
  function later(){setTimeout(bars,350)}
  new MutationObserver(later).observe(document.documentElement,{attributes:true,attributeFilter:['data-theme','data-pal','class']});
  addEventListener('load',later); later();
  document.addEventListener('click',function(e){
    if(e.isTrusted&&e.target.closest&&e.target.closest('button,[role=button],.btn')) F.tick().catch(function(){});
  },true);
})();
(function(){
  var P=window.Capacitor&&window.Capacitor.Plugins&&window.Capacitor.Plugins.IqPrint;
  if(!P) return;
  var busy=false;
  window.print=function(){
    if(busy) return; busy=true;
    function done(){busy=false;dispatchEvent(new Event('afterprint'))}
    dispatchEvent(new Event('beforeprint'));
    P.print().then(done,done);
  };
})();
