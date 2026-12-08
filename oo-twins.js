"use strict";

window.bananaTwins = (() => {
  const {twins,magicU:magicUExamples,key} = window.bananaCurriculum;
  const arrows=window.ooArrows;

  function figure(sound) {
    const root=document.createElement("span");
    root.className="oo-figure "+(sound==="oo-long"?"oo-long":"oo-short");
    root.setAttribute("aria-hidden","true");
    const pair=document.createDocumentFragment();
    for(let i=0;i<2;i++){
      const letter=document.createElement("span");
      letter.className="oo-letter";
      letter.textContent="o";
      const eyes=document.createElement("i");
      eyes.className="oo-eyes";
      letter.append(eyes);
      pair.append(letter);
    }
    root.append(arrows.badge(sound,pair));
    return root;
  }

  function picture(context,name,x,y,size){
    const c=context;
    c.save();
    c.translate(x,y);
    c.scale(size/100,size/100);
    const draw=(fill,path,stroke="#31514b",width=3)=>{
      c.beginPath();path(c);
      if(fill){c.fillStyle=fill;c.fill();}
      c.lineJoin="round";c.lineCap="round";c.strokeStyle=stroke;c.lineWidth=width;c.stroke();
    };
    const polygon=(fill,points)=>draw(fill,p=>{
      p.moveTo(...points[0]);points.slice(1).forEach(point=>p.lineTo(...point));p.closePath();
    });
    const oval=(fill,px,py,rx,ry)=>draw(fill,p=>p.ellipse(px,py,rx,ry,0,0,Math.PI*2));
    const line=(paint,stroke="#31514b",width=3)=>draw(null,paint,stroke,width);
    if(name==="bone"){
      c.translate(49,50);c.rotate(-.53);
      draw("#ffe2a1",p=>{
        p.moveTo(-26,-8);p.bezierCurveTo(-40,-31,-54,-6,-37,0);
        p.bezierCurveTo(-54,8,-40,30,-26,9);p.lineTo(26,9);
        p.bezierCurveTo(40,30,54,8,37,0);p.bezierCurveTo(54,-6,40,-31,26,-8);p.closePath();
      });
      line(p=>{p.moveTo(-20,-2);p.lineTo(18,-2);},"#fff5ce",4);
    }else if(name==="cube"){
      polygon("#a387ed",[[16,32],[50,15],[84,31],[51,51]]);
      polygon("#7754c0",[[51,51],[84,31],[84,68],[51,87]]);
      polygon("#d3b4ff",[[16,32],[51,51],[51,87],[16,68]]);
      line(p=>{p.moveTo(25,39);p.lineTo(43,49);},"#f5e1ff");
    }else if(name==="moon"){
      oval("#fadc78",50,50,33,33);
      oval("#ffe9a1",40,38,7,5);oval("#ffe9a1",63,63,8,6);
      oval("#ffe9a1",38,65,4,4);
      line(p=>{p.moveTo(83,18);p.lineTo(83,30);p.moveTo(77,24);p.lineTo(89,24);},"#8c62c6");
    }else if(name==="book"){
      polygon("#9b73e3",[[10,31],[49,40],[90,28],[90,73],[51,87],[10,75]]);
      draw("#fff4d1",p=>{p.moveTo(15,27);p.quadraticCurveTo(32,23,50,38);p.quadraticCurveTo(70,23,85,25);
        p.lineTo(85,68);p.quadraticCurveTo(65,64,50,80);p.quadraticCurveTo(34,66,15,71);p.closePath();});
      line(p=>{p.moveTo(50,40);p.lineTo(50,79);});
      for(const row of [0,8,16]) line(p=>{p.moveTo(22,39+row);p.lineTo(41,47+row);p.moveTo(59,46+row);p.lineTo(78,37+row);},"#bc9dc9",2);
    }else if(name==="pool"){
      oval("#72c4e7",50,58,40,25);
      line(p=>{p.moveTo(25,60);p.quadraticCurveTo(37,49,47,59);p.quadraticCurveTo(60,70,75,55);},"#e7fcff",4);
      line(p=>{p.moveTo(69,45);p.lineTo(69,32);p.quadraticCurveTo(66,22,61,31);p.moveTo(80,48);p.lineTo(80,31);p.quadraticCurveTo(77,20,73,28);p.moveTo(69,36);p.lineTo(80,36);},"#777aba",3);
    }else if(name==="food"){
      oval("#f6e1bb",50,61,39,22);
      oval("#8dd185",40,55,14,9);oval("#f29364",61,53,13,9);
      oval("#ffd86b",53,66,14,8);
    }else if(name==="look"){
      draw("#eff7ff",p=>{p.moveTo(8,51);p.quadraticCurveTo(50,12,92,51);p.quadraticCurveTo(50,90,8,51);p.closePath();});
      oval("#75b9df",53,51,13,15);oval("#345569",56,50,5,7);
    }else if(name==="cook"){
      draw("#fff5d8",p=>{p.moveTo(28,78);p.lineTo(25,49);p.bezierCurveTo(6,42,18,18,34,22);
        p.bezierCurveTo(38,7,63,7,68,22);p.bezierCurveTo(86,19,96,44,74,50);p.lineTo(72,78);p.closePath();});
      line(p=>{p.moveTo(28,65);p.lineTo(73,65);},"#b48dc4");
    }
    c.restore();
  }

  function examples(api,ui,group,highlight) {
    const {make,button,english}=ui;
    const list=make("div","","oo-examples");
    for(const word of group){
      let cue;
      const card=english(button("",()=>api.run(()=>arrows.play(api.play,key(word),cue,{whole:true})),"letter-tile example-word"));
      const match=highlight.exec(word);
      if(window.ooPhonemes[key(word)]) cue=arrows.word(card,word,true);
      else if(match){
        card.append(word.slice(0,match.index),make("strong",match[0]),word.slice(match.index+match[0].length));
        if(highlight.source==="u" && word.endsWith("e")){
          card.lastChild.textContent=card.lastChild.textContent.slice(0,-1);
          card.append(make("strong","e"));
        }
      }else card.textContent=word;
      list.append(card);
    }
    return list;
  }

  function magicU(api,ui) {
    const {make,button}=ui;
    const panel=make("div","","oo-panel");
    panel.append(make("h2","Two Magic U Sounds"));
    const groups=make("div","","oo-groups");
    for(const [index,entry] of magicUExamples.entries()){
      const column=make("section","","oo-group "+(index?"oo-short":"oo-long"));
      const play=button("Слушать голос "+(index+1),()=>api.run(()=>api.play(entry.sound)),"listen");
      column.append(play,examples(api,ui,entry.examples,/u/i));
      groups.append(column);
    }
    panel.append(groups,button("Завершить",()=>api.result("У гласной U два волшебных голоса!"),"action"));
    api.body.replaceChildren(panel);
    api.say("Прочитай слова сам и нажми для проверки. У проснувшейся U два голоса.");
  }

  async function blend(api,units,tiles,sound) {
    for(const [index,unit] of units.entries()){
      if(!api.alive())return;
      const clip=unit==="oo"?sound:unit==="c"?"k":unit;
      await arrows.play(api.play,clip,tiles[index].querySelector(".oo-badge"),{onPlaying:()=>tiles[index].classList.add("lit")});
      tiles[index].classList.remove("lit");
    }
  }

  function mount(api,ui) {
    const {make,button,english}=ui;
    const panel=make("div","","oo-panel");
    api.body.replaceChildren(panel);
    const figures=make("div","","oo-groups twins-intro");
    for(const entry of twins){
      const tile=button("",()=>api.run(async()=>{
        await arrows.play(api.play,entry.sound,tile.querySelector(".oo-badge"));
      }),"oo-group oo-character");
      tile.append(figure(entry.sound),make("strong",entry.name));
      figures.append(tile);
    }
    panel.append(figures,button("Читать вместе",startGuided,"action"));
    api.say("Две буквы o вместе обозначают один звук. Нажми на каждого близнеца.");

    function startGuided(){
      const guided=twins.flatMap(entry=>entry.guided.map(units=>({units,sound:entry.sound})));
      let step=0;
      function show(){
        const {units,sound}=guided[step];
        const word=units.join("");
        const row=make("div","","letter-row guided-row");
        const image=make("canvas","","guided-art");
        image.width=120;image.height=120;image.hidden=true;
        const tiles=units.map(unit=>{
          const tile=english(make("span",unit,"letter-tile"+(unit==="oo"?" digraph "+sound:"")));
          if(unit==="oo")tile.replaceChildren(arrows.badge(sound,"oo"));
          return tile;
        });
        row.append(...tiles);
        const next=button(step===guided.length-1?"Читать самому":"Дальше",()=>{
          if(++step===guided.length) independent();
          else show();
        },"action");
        next.hidden=true;
        const listen=button("Слушать",()=>api.run(async()=>{
          await blend(api,units,tiles,sound);
          if(!api.alive())return;
          await arrows.play(api.play,word,row.querySelector(".oo-badge"),{whole:true,onPlaying:()=>row.classList.add("whole-lit")});
          row.classList.remove("whole-lit");
          if(!api.alive())return;
          picture(image.getContext("2d"),word,10,10,100);
          image.hidden=false;
          next.hidden=false;
        }),"listen");
        panel.replaceChildren(make("p",(step+1)+" / "+guided.length,"lesson"),row,image,listen,next);
        api.say("Послушай звуки по порядку. OO звучит как один звук.");
      }
      show();
    }
    function independent(){
      const groups=make("div","","oo-groups");
      for(const entry of twins){
        const group=make("section","","oo-group "+entry.sound);
        group.append(make("h2",entry.name),examples(api,ui,entry.examples,/oo/i));
        groups.append(group);
      }
      panel.replaceChildren(groups,button("Завершить",()=>api.result("Ты познакомился с близнецами OO!"),"action"));
      api.say("Сначала прочитай слово сам, потом нажми и послушай. OO может звучать по-разному.");
    }
  }
  return {figure,picture,magicU,mount};
})();
