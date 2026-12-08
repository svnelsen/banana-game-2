"use strict";

window.bananaCurriculum = (() => {
  const words = text => text.trim().split(/\s+/);
  const fields = (...items) => items.map(words);
  const rounds = [
    null,
    {
      title:"Magic Transformation O_E", note:"Разбуди букву O", type:"transform", vowel:"o",
      pairs:[["hop","hope"],["not","note"],["rob","robe"],["rod","rode"]]
    },
    {
      title:"Banana Hunt O_E", note:"Найди слово на слух", type:"hunt", theme:"O_E",
      fields:fields("hop hope not note", "rob robe rod rode home nose", "rose bone rope cone stone hole joke hot pot")
    },
    {
      title:"Magic Transformation U_E", note:"Разбуди букву U", type:"transform", vowel:"u", magicU:true,
      pairs:[["cub","cube"],["cut","cute"],["tub","tube"]]
    },
    {
      title:"Banana Hunt U_E", note:"Найди слово на слух", type:"hunt", theme:"U_E",
      fields:fields("cub cube cut cute", "tub tube mule tune sun run", "rule flute rude June fuse cube mud nut fun")
    },
    {title:"Meet the OO Twins", note:"Познакомься с близнецами OO", type:"twins"},
    {
      title:"Banana Hunt OO", note:"Слушай оба звука OO", type:"hunt", theme:"OO",
      fields:fields("moon food book look", "pool boot cook foot good zoo", "spoon room cool wood took hood soon book food")
    },
    {
      title:"Super Banana Hunt", note:"Испытание за золотой банан", type:"hunt", theme:"Magic E · OO", golden:true,
      fields:fields("hop hope cub cube cap cape kit kite nose", "moon book cute note food foot rope cook flute",
        "stone wood rule spoon good shine snake swim pond")
    },
    {
      title:"Sound Hunt", note:"Найди все слова со звуком", type:"sound", theme:"Magic E · OO",
      sounds:["o-short","o-long","u-short","u-long","oo-long","oo-short"],
      fields:fields("hop hope not note hot home pot pool rope", "hope hop note not bone book rose run room",
        "cub cube cut cute sun soon mud moon mule", "cube cub cute cut mule moon fuse food foot",
        "moon book food foot pool look flute cute good", "book boot look pool cook cool wood food moon"),
      targets:fields("hop not hot pot", "hope note bone rose", "cub cut sun mud", "cube cute mule fuse",
        "moon food pool flute", "book look cook wood")
    },
    {
      title:"Catch the Magic E", note:"Добавь, убери или оставь E", type:"catch",
      items:[["hop","hope"],["rob","robe"],["cub","cube"],["tub","tube"],
        ["note","not"],["rode","rod"],["cute","cut"],["hope","hop"],
        ["home","home"],["hot","hot"],["mule","mule"],["sun","sun"]]
    },
    {
      title:"Read & Check", note:"Сначала прочитай сам", type:"read",
      fields:fields("home nose stone rope hole joke", "cube cute mule flute rule rude", "spoon book wood moon foot pool")
    },
    {
      title:"Reading Pyramids", note:"Прочитай пирамидки", type:"pyramids",
      lines:[
        ["He","He has","He has a","He has a red","He has a red cube."],
        ["She","She has","She has a","She has a big","She has a big book."],
        ["I","I can","I can look","I can look at","I can look at the","I can look at the moon."],
        ["The","The dog","The dog has","The dog has a","The dog has a bone."],
        ["He","He can","He can cook","He can cook fish."],
        ["I","I can","I can swim","I can swim in","I can swim in the","I can swim in the pool."]
      ]
    },
    {title:"Interactive Worksheet", note:"Реши задания и сохрани лист", type:"sheet"}
  ];
  const magicU = [
    {sound:"u-long", examples:words("cube cute mule fuse")},
    {sound:"oo-long", examples:words("rule flute rude June")}
  ];
  const twins = [
    {sound:"oo-long", name:"Long OO", guided:fields("m oo n","f oo d","p oo l"), examples:words("zoo boot spoon room")},
    {sound:"oo-short", name:"Short OO", guided:fields("b oo k","l oo k","c oo k"), examples:words("foot good wood took")}
  ];
  const key = text => text.toLowerCase().replace(/[^a-z]/g,"");
  return {rounds, words, magicU, twins, key};
})();
