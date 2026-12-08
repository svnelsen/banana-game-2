"use strict";

window.bananaWorksheet = (() => {
  const key="meridian-banana-game-2-worksheet";
  const addWords={hop:"hope",cub:"cube",not:"note",cut:"cute"};
  const sortWords={moon:"long",book:"short",food:"long",foot:"short",pool:"long",good:"short",wood:"short",spoon:"long"};
  const pictures={bone:"Кость",cube:"Куб",moon:"Луна",book:"Книга"};
  const sentences=["He has a red cube.","She has a big book.","The dog has a bone.","I can swim in the pool."];
  function line(c,color,width,paint){
    c.beginPath();paint(c);c.lineWidth=width;c.lineCap="round";c.lineJoin="round";c.strokeStyle=color;c.stroke();
  }
  const picture=window.bananaTwins.picture;

  function mount(api, ui){
    const {body,say,context,run,play}=api;
    const {make,button,english}=ui;
    const draft={name:"",added:{},sorted:{},matched:{},read:{},order:context.shuffle(Object.keys(pictures)),checked:false};
    try {
      const old=JSON.parse(localStorage.getItem(key)||"null");
      if(old)Object.assign(draft,old);
    } catch {}
    let sortPick="", matchPick="";
    const wrapper=make("div","","worksheet");
    const nav=make("div","","choices");
    body.replaceChildren(wrapper,nav);
    let connectionObserver, exportUrl;
    api.onDispose(()=>{
      connectionObserver?.disconnect();
      if(exportUrl) URL.revokeObjectURL(exportUrl);
    });
    function save(){
      try{localStorage.setItem(key,JSON.stringify(draft));}catch{}
    }
    function grades(){
      return [
        Object.keys(addWords).filter(w=>draft.added[w]).length,
        Object.keys(sortWords).filter(w=>draft.sorted[w]===sortWords[w]).length,
        Object.keys(pictures).filter(w=>draft.matched[w]===w).length
      ];
    }
    function edit(){
      draft.checked=false;
      save();
      draw();
    }
    function group(title){
      const section=make("section","","paper-section");
      section.append(make("h2",title));
      wrapper.append(section);
      return section;
    }
    function speaker(label, clip){
      const control=button("🔊",()=>run(()=>play(clip)),"sheet-speaker");
      control.setAttribute("aria-label","Послушать "+label);
      return control;
    }

    function sortChip(w){
      const chosen=draft.sorted[w];
      const tile=english(button(w,()=>run(async()=>{
        sortPick=w;
        wrapper.querySelectorAll(".sort-word").forEach(node=>{
          node.classList.toggle("selected",node.dataset.word===w);
        });
        await window.ooArrows.play(play,w,draft.checked?cue:null,{whole:true});
      }),"answer-chip sort-word"+(sortPick===w?" selected":"")+(draft.checked&&chosen===sortWords[w]?" checked":"")));
      tile.dataset.word=w;
      const cue=window.ooArrows.word(tile,w,draft.checked);
      return tile;
    }

    function assignHouse(id){
      if(!sortPick){say("Сначала выбери слово.");return;}
      const w=sortPick;
      const old=wrapper.querySelector('.sort-word[data-word="'+w+'"]');
      const before=old.getBoundingClientRect();
      draft.sorted[w]=id;
      sortPick="";
      edit();
      const next=wrapper.querySelector('.sort-word[data-word="'+w+'"]');
      const after=next.getBoundingClientRect();
      if(!context.reduced()){
        next.animate([{translate:(before.left-after.left)+"px "+(before.top-after.top)+"px",scale:".91"},
          {translate:"0 0",scale:"1"}],{duration:320,easing:"cubic-bezier(.15,.55,.3,1.04)"});
      }
      if(document.activeElement===document.body)next.focus({preventScroll:true});
    }

    function addLinks(board,names,scenes){
      const canvas=make("canvas","","match-lines");
      canvas.setAttribute("aria-hidden","true");
      board.append(canvas);
      const colors=["#8250b1","#248079","#ac6232","#4a69ad"];
      function render(){
        const area=board.getBoundingClientRect();
        if(!area.width)return;
        const ratio=Math.min(2,window.devicePixelRatio||1);
        canvas.width=Math.round(area.width*ratio);canvas.height=Math.round(area.height*ratio);
        const ctx=canvas.getContext("2d");ctx.scale(ratio,ratio);
        for(const [i,w] of Object.keys(pictures).entries()){
          const picked=draft.matched[w];
          if(!picked)continue;
          const a=names.children[i].getBoundingClientRect();
          const b=scenes.children[draft.order.indexOf(picked)].getBoundingClientRect();
          const x=a.left+a.width/2-area.left, y=a.bottom-area.top;
          const xx=b.left+b.width/2-area.left, yy=b.top-area.top;
          line(ctx,colors[i],3,p=>{p.moveTo(x,y);p.bezierCurveTo(x,y+(yy-y)*.54,xx,yy-(yy-y)*.54,xx,yy);});
        }
      }
      connectionObserver=new ResizeObserver(render);
      connectionObserver.observe(board);
      render();
    }

    function draw(){
      connectionObserver?.disconnect();
      wrapper.replaceChildren();
      const name=make("label","Имя ребёнка ");
      const input=make("input");
      input.type="text";
      input.maxLength=46;
      input.value=draft.name;
      input.oninput=()=>{draft.name=input.value;save();};
      name.append(input);
      wrapper.append(name);
      const add=group("1. Добавь волшебную E и прочитай новые слова.");
      const row=make("div","","sheet-items");
      for(const w of Object.keys(addWords)){
        const active=!!draft.added[w];
        const pair=make("div","","sheet-word-tools");
        const control=english(button(active?addWords[w]:w+" + e",()=>run(async()=>{
          draft.added[w]=!draft.added[w];
          edit();
          const next=wrapper.querySelector('[data-transform="'+w+'"]');
          if(!context.reduced())next.animate([{scale:".91"},{scale:"1.09"},{scale:"1"}],{duration:320});
        }),"answer-chip"+(active?" checked":"")));
        control.dataset.transform=w;
        control.setAttribute("aria-label",active?"Убрать E из "+addWords[w]:"Добавить E к "+w);
        pair.append(speaker("исходное слово "+w,w),control);
        if(active)pair.append(speaker("новое слово "+addWords[w],addWords[w]));
        row.append(pair);
      }
      add.append(row);

      const sort=group("2. Прочти слово, послушай его и определи, какой звук обозначает OO.");
      const tokens=make("div","","sheet-items sort-tray");
      for(const w of Object.keys(sortWords)){
        if(!draft.sorted[w])tokens.append(sortChip(w));
      }
      const houses=make("div","","sort-houses");
      for(const [id,title] of [["long","Long OO"],["short","Short OO"]]){
        const house=make("div","","sort-house "+id);
        const place=button(title,()=>assignHouse(id),"house "+id);
        const face=window.bananaTwins.figure("oo-"+id);
        const interior=make("div","","house-interior");
        for(const w of Object.keys(sortWords))if(draft.sorted[w]===id)interior.append(sortChip(w));
        const audio=speaker(title,"oo-"+id);
        audio.onclick=()=>run(()=>window.ooArrows.play(play,"oo-"+id,face.querySelector(".oo-badge")));
        house.append(face,place,audio,interior);
        house.addEventListener("click",event=>{if(!event.target.closest("button"))assignHouse(id);});
        houses.append(house);
      }
      sort.append(tokens,houses);

      const match=group("3. Прочитай слова и соедини с картинками.");
      const board=make("div","","match-board");
      const names=make("div","","match-row");
      const scenes=make("div","","match-row");
      const order=draft.order;
      for(const w of Object.keys(pictures)){
        names.append(english(button(w,()=>run(async()=>{
          matchPick=w;
          draw();
          await play(w);
        }),"answer-chip"+(matchPick===w?" selected":"")+(draft.checked&&draft.matched[w]===w?" checked":""))));
      }
      for(const [i,w] of order.entries()){
        const ctl=button("",()=>{
          if(!matchPick){
            if(draft.checked||draft.matched[w]===w)void run(()=>play(w));
            else say("Сначала выбери слово и найди его картинку.");
            return;
          }
          for(const claimed of Object.keys(draft.matched)) if(draft.matched[claimed]===w) delete draft.matched[claimed];
          draft.matched[matchPick]=w;
          matchPick="";
          edit();
        },"choice-art");
        ctl.setAttribute("aria-label","Картинка "+(i+1)+": "+pictures[w]);
        const canvas=make("canvas");
        canvas.width=100;canvas.height=100;
        canvas.setAttribute("aria-hidden","true");
        picture(canvas.getContext("2d"),w,0,0,100);
        ctl.append(canvas);
        scenes.append(ctl);
      }
      board.append(names,scenes);
      match.append(board);
      addLinks(board,names,scenes);

      const read=group("4. Прочитай предложения самостоятельно. Послушай, как они звучат, и отметь прочитанные предложения галочкой.");
      for(const [i,sentence] of sentences.entries()){
        const row=make("div","","sheet-sentence");
        const label=make("label","","sheet-check");
        const box=make("input");
        box.type="checkbox";
        box.checked=!!draft.read[i];
        box.onchange=()=>{draft.read[i]=box.checked;save();};
        label.append(box,english(make("span",sentence)));
        row.append(label,speaker("предложение "+(i+1),["pyramid-01","pyramid-02","pyramid-04","pyramid-06"][i]));
        read.append(row);
      }
      if(draft.checked){
        const score=grades();
        wrapper.append(make("p","Проверено: "+score[0]+"/4 · "+score[1]+"/8 · "+score[2]+"/4","affirm"));
      }
    }

    function exportSheet(){
      const canvas=document.createElement("canvas");
      canvas.width=1600;
      canvas.height=1840;
      const c=canvas.getContext("2d");
      c.fillStyle="#fff7db";c.fillRect(0,0,1600,1840);
      c.fillStyle="#154635";c.fillRect(0,0,1600,190);
      function print(text,x,y,size,color="#173c32",weight=700,maxWidth=1470){
        c.fillStyle=color;c.font=weight+" "+size+"px system-ui";c.fillText(text,x,y,maxWidth);
      }
      function panel(y,h,title){
        c.fillStyle="#fffdf1";c.fillRect(65,y,1470,h);
        print(title,97,y+64,37,"#633f99",750);
      }
      const score=grades();
      print("MERIDIAN READING",90,70,37,"#ffdf67");
      print("Banana Game 2",90,144,61,"#fff9e4");
      print("Имя: "+(draft.name.trim()||"—"),84,259,42);
      panel(300,215,"1. Добавь волшебную E");
      Object.keys(addWords).forEach((w,i)=>print(w+" → "+(draft.added[w]?addWords[w]:"—"),102+i*338,431,42));
      print("Результат: "+score[0]+" / 4",100,484,30);
      panel(540,335,"2. Где живёт слово?");
      for(const [index,id] of ["long","short"].entries()){
        const x=102+index*695;
        c.fillStyle=id==="short"?"#ffc78d":"#b9ebff";
        c.fillRect(x,650,650,112);
        print(id==="short"?"Домик Short OO":"Домик Long OO",x+18,688,31);
        const placed=Object.keys(sortWords).filter(w=>draft.sorted[w]===id);
        print(placed.join(" · ")||"—",x+18,741,31,"#173c32",700,612);
      }
      const unsorted=Object.keys(sortWords).filter(w=>!draft.sorted[w]);
      if(unsorted.length) print("Без домика: "+unsorted.join(" · "),100,808,25);
      print("Результат: "+score[1]+" / 8",100,841,30);
      panel(900,382,"3. Соедини слова с картинками");
      draft.order.forEach((w,i)=>{
        picture(c,w,105+i*340,963,126);
      });
      Object.keys(pictures).forEach((w,i)=>{
        const pick=draft.order.indexOf(draft.matched[w]);
        const x=163+i*340,xx=163+pick*340;
        if(pick>=0)line(c,["#8250b1","#248079","#ac6232","#4a69ad"][i],6,p=>{p.moveTo(x,1162);p.bezierCurveTo(x,1118,xx,1136,xx,1093);});
        print(w,112+i*340,1204,38);
      });
      print("Результат: "+score[2]+" / 4",100,1252,30);
      panel(1310,390,"4. Отметки самостоятельного чтения");
      sentences.forEach((sentence,i)=>print((draft.read[i]?"✓":"□")+"  "+sentence,110,1444+i*62,42));
      print("Meridian School · Reading Marathon",85,1780,31,"#633f99");
      canvas.toBlob(blob=>{
        if(!blob || !api.alive())return;
        const url=URL.createObjectURL(blob);
        const link=make("a");
        link.href=url;
        link.download="Meridian-Banana-Game-2.png";
        link.textContent="Открыть PNG";
        link.target="_blank";
        link.rel="noopener";
        link.className="quiet";
        const previous=nav.querySelector("a");
        if(previous){URL.revokeObjectURL(previous.href);previous.remove();}
        nav.append(link);
        link.click();
      },"image/png");
    }
    nav.append(button("Проверить задания",()=>{
      draft.checked=true;
      save();
      draw();
      if(grades().reduce((a,b)=>a+b,0)===16)context.complete();
      say("Отметки чтения — твой собственный отчёт.");
    }),button("Сохранить PNG",exportSheet,"action"));
    draw();
  }
  return {mount, key};
})();
