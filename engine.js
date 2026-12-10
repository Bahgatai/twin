// توأم مبرمج (scripted) - مش موديل ذكاء اصطناعي حي. بيمشي على أسئلة التأهيل ويحجز معاينة.
(function(){
  const DEFAULT_Q = ["تشتري ولا بتدور على إيجار؟","في أنهي منطقة؟","ميزانيتك تقريبًا كام؟","إمتى ناوي تتحرك؟"];
  const KEYS = ["intent","area","budget","timing"];
  function newConv(cfg){ return {id:"c"+Date.now().toString(36)+Math.random().toString(36).slice(2,5), started:Date.now(), msgs:[], answers:{}, step:0, state:"qualify", booking:null, name:null}; }
  function qs(cfg){ return (cfg.questions&&cfg.questions.length)?cfg.questions:DEFAULT_Q; }
  function greet(cfg){
    const n=cfg.name||"المكتب";
    return "أهلاً بيك! أنا التوأم الرقمي لـ"+n+" ("+(cfg.activity||"وكيل عقاري")+"). هسألك كام سؤال سريع عشان أفهم طلبك وأحجزلك معاينة.\n\n"+qs(cfg)[0];
  }
  const SLOTS=["بكرة 5 مساءً","بعد بكرة 12 ظهرًا","الخميس 6 مساءً"];
  function reply(cfg, conv, text){
    const t=text.trim(), Q=qs(cfg);
    if(conv.state==="qualify"){
      conv.answers[Q[conv.step]]=t; conv.step++;
      if(conv.step<Q.length) return ack(conv.step)+Q[conv.step];
      conv.state="slot";
      return "تمام، سجلت طلبك. أقرب مواعيد معاينة متاحة:\n1) "+SLOTS[0]+"\n2) "+SLOTS[1]+"\n3) "+SLOTS[2]+"\nاكتب رقم الموعد اللي يناسبك.";
    }
    if(conv.state==="slot"){
      const m=t.match(/[1-3١-٣]/); const i=m?"123١٢٣".indexOf(m[0])%3:-1;
      if(i<0) return "اكتب 1 أو 2 أو 3 عشان أثبت الموعد.";
      conv.booking=SLOTS[i]; conv.state="name";
      return "حلو. موعد "+SLOTS[i]+". اسمك ورقم موبايلك إيه؟";
    }
    if(conv.state==="name"){
      conv.name=t; conv.state="done";
      return "سجلت طلب المعاينة ("+conv.booking+") كجزء من الديمو. في النسخة الفعلية صاحب المكتب هو اللي بيأكد معاك. شكرًا ليك!";
    }
    return "سجلت طلبك وصاحب المكتب هيرد عليك قريب. لو عندك سؤال تاني اكتبه وهوصله له.";
  }
  function ack(i){ return ["تمام. ","حلو. ","ماشي. "][i%3]; }
  window.TwinEngine={newConv,greet,reply};
})();
