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
(function(){
  var S=window.Capacitor&&window.Capacitor.Plugins&&window.Capacitor.Plugins.IqSpeak;
  if(!S||window.speechSynthesis) return; /* keep the browser's own voice when it has one */
  window.SpeechSynthesisUtterance=function(t){this.text=String(t);this.lang='en-US';this.rate=1;this.onend=null;this.onerror=null};
  window.speechSynthesis={
    speaking:false,pending:false,paused:false,onvoiceschanged:null,
    speak:function(u){
      S.speak({text:u.text,rate:u.rate}).then(function(){
        setTimeout(function(){if(u.onend)u.onend({})},400+u.text.length*70);
      },function(e){if(u.onerror)u.onerror(e)});
    },
    cancel:function(){S.stop().catch(function(){})},
    pause:function(){},resume:function(){},getVoices:function(){return []},
    addEventListener:function(){},removeEventListener:function(){}
  };
})();
