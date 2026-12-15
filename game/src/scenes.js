// scenes.js — 7 riso-poster scenes, each with 7 big, fair differences.
// Object: [type, x, y, size, color]. Panel space is 560 x 400.
// Diff: {kind, i, c, f, add, to, label} — applied only to the right panel.
const O = (type, x, y, s, c) => ({ type, x, y, s, c });
export const SCENES = [
  { name: "1 VOLCANO LAB", sky: "#ff7a1a", ground: "#2b1055", hill: "#7b2d8b",
    objs: [O("sun",70,64,42,"#ffe600"),O("cloud",210,58,40,"#fff3e0"),O("cloud",450,52,34,"#fff3e0"),
      O("volcano",270,235,150,"#5b2a86"),O("mountain",90,250,80,"#3d1a63"),O("mountain",470,255,86,"#3d1a63"),
      O("tent",110,330,52,"#00c2a8"),O("tent",430,335,48,"#ff2e88"),O("flag",270,92,36,"#00e5ff"),
      O("rock",180,350,30,"#b388ff"),O("rock",360,355,26,"#b388ff"),O("star",150,120,20,"#ffffff"),
      O("star",400,115,18,"#ffffff"),O("balloon",505,140,34,"#00e5ff"),O("crate",60,355,36,"#ffd54f"),
      O("lamp",505,320,40,"#ffe600"),O("pine",165,300,44,"#00c853"),O("pine",385,295,40,"#00c853")],
    diffs: [{kind:"recolor",i:0,c:"#ff2e88",label:"sun turns pink"},{kind:"remove",i:9,label:"rock gone"},
      {kind:"resize",i:13,f:1.7,label:"balloon grows"},{kind:"recolor",i:6,c:"#ffe600",label:"tent turns yellow"},
      {kind:"add",add:O("comet",350,70,44,"#ffffff"),label:"comet appears"},{kind:"remove",i:11,label:"star gone"},
      {kind:"swap",i:15,to:"crown",label:"lamp becomes crown"}] },
  { name: "2 ROBOT REPAIR BAY", sky: "#073b4c", ground: "#118ab2", hill: "#0a5c7a",
    objs: [O("robot",280,215,120,"#ffd166"),O("gear",90,90,52,"#ef476f"),O("gear",470,85,44,"#06d6a0"),
      O("lamp",70,300,48,"#ffe600"),O("lamp",495,300,48,"#ffe600"),O("crate",140,345,44,"#ff7a1a"),
      O("crate",420,345,44,"#ff2e88"),O("star",185,70,20,"#ffffff"),O("star",380,65,18,"#ffffff"),
      O("key",150,185,44,"#00e5ff"),O("key",415,185,44,"#b388ff"),O("barrel",215,350,38,"#06d6a0"),
      O("barrel",350,350,38,"#ef476f"),O("bell",280,62,38,"#ffd166"),O("cloud",110,150,30,"#caf0f8"),
      O("cloud",455,150,30,"#caf0f8"),O("egg",280,345,34,"#ffffff"),O("crown",90,215,36,"#ffd166")],
    diffs: [{kind:"recolor",i:0,c:"#06d6a0",label:"robot turns mint"},{kind:"remove",i:1,label:"gear gone"},
      {kind:"resize",i:13,f:1.8,label:"bell grows"},{kind:"add",add:O("balloon",500,215,38,"#ff2e88"),label:"balloon appears"},
      {kind:"recolor",i:5,c:"#00e5ff",label:"crate turns cyan"},{kind:"remove",i:16,label:"egg gone"},
      {kind:"swap",i:17,to:"umbrella",label:"crown becomes umbrella"}] },
  { name: "3 BATHYSCAPHE DEEP", sky: "#001d4d", ground: "#003566", hill: "#00509d",
    objs: [O("sub",280,150,110,"#ffd60a"),O("whale",120,275,86,"#4cc9f0"),O("fish",450,250,52,"#ff2e88"),
      O("fish",90,120,40,"#06d6a0"),O("fish",480,110,36,"#ff7a1a"),O("bubble",180,80,24,"#caf0f8"),
      O("bubble",390,70,20,"#caf0f8"),O("bubble",500,190,18,"#caf0f8"),O("seaweed",60,340,56,"#00c853"),
      O("seaweed",505,340,56,"#00c853"),O("star",280,330,44,"#ff7a1a"),O("rock",170,360,36,"#7209b7"),
      O("rock",400,360,32,"#7209b7"),O("anchor",280,275,44,"#e0e0e0"),O("crown",450,345,38,"#ffd60a"),
      O("key",110,200,36,"#ffd60a"),O("egg",340,320,30,"#ffffff"),O("lamp",60,210,36,"#ffe600")],
    diffs: [{kind:"recolor",i:0,c:"#ff2e88",label:"sub turns pink"},{kind:"remove",i:2,label:"fish gone"},
      {kind:"resize",i:1,f:0.55,label:"whale shrinks"},{kind:"add",add:O("turtle",180,210,54,"#06d6a0"),label:"turtle appears"},
      {kind:"recolor",i:10,c:"#00e5ff",label:"starfish turns cyan"},{kind:"remove",i:14,label:"crown gone"},
      {kind:"swap",i:13,to:"bell",label:"anchor becomes bell"}] },
  { name: "4 MOON CHEESE MINE", sky: "#12002f", ground: "#3a0ca3", hill: "#560bad",
    objs: [O("moon",90,75,52,"#ffe600"),O("planet",465,80,58,"#ff2e88"),O("rocket",280,190,110,"#f1fa8c"),
      O("cheese",120,320,64,"#ffd60a"),O("cheese",445,325,58,"#ffd60a"),O("crystal",200,340,48,"#00e5ff"),
      O("crystal",365,340,44,"#b388ff"),O("star",200,65,20,"#ffffff"),O("star",355,55,18,"#ffffff"),
      O("star",90,175,16,"#ffffff"),O("flag",280,300,42,"#ff2e88"),O("crate",60,250,40,"#ff7a1a"),
      O("crate",500,245,40,"#06d6a0"),O("comet",150,130,42,"#ffffff"),O("egg",280,360,32,"#ffffff"),
      O("lamp",170,245,38,"#ffe600"),O("lamp",395,245,38,"#ffe600"),O("crown",465,180,36,"#ffd60a")],
    diffs: [{kind:"recolor",i:1,c:"#06d6a0",label:"planet turns mint"},{kind:"remove",i:3,label:"cheese gone"},
      {kind:"resize",i:0,f:1.6,label:"moon grows"},{kind:"add",add:O("satellite",370,140,50,"#e0e0e0"),label:"satellite appears"},
      {kind:"recolor",i:10,c:"#00e5ff",label:"flag turns cyan"},{kind:"remove",i:7,label:"star gone"},
      {kind:"swap",i:14,to:"balloon",label:"egg becomes balloon"}] },
  { name: "5 ICEBREAKER ARCTIC", sky: "#90e0ef", ground: "#ffffff", hill: "#caf0f8",
    objs: [O("ship",280,240,130,"#ef233c"),O("sun",75,65,40,"#ff7a1a"),O("cloud",250,55,38,"#ffffff"),
      O("cloud",460,60,34,"#ffffff"),O("iceberg",90,270,80,"#48cae4"),O("iceberg",475,275,74,"#48cae4"),
      O("penguin",130,345,44,"#212529"),O("penguin",430,345,44,"#212529"),O("snowman",210,340,52,"#ffffff"),
      O("snowman",355,340,48,"#ffffff"),O("flag",280,105,38,"#ffd60a"),O("pine",60,180,46,"#007f5f"),
      O("pine",505,180,46,"#007f5f"),O("star",160,110,18,"#ffffff"),O("crate",280,355,40,"#ff7a1a"),
      O("lamp",170,250,36,"#ffe600"),O("lamp",395,250,36,"#ffe600"),O("balloon",380,120,34,"#ff2e88")],
    diffs: [{kind:"recolor",i:0,c:"#7209b7",label:"ship turns purple"},{kind:"remove",i:6,label:"penguin gone"},
      {kind:"resize",i:1,f:1.7,label:"sun grows"},{kind:"add",add:O("whale",280,335,70,"#4361ee"),label:"whale appears"},
      {kind:"recolor",i:10,c:"#06d6a0",label:"flag turns mint"},{kind:"remove",i:13,label:"star gone"},
      {kind:"swap",i:8,to:"tent",label:"snowman becomes tent"}] },
  { name: "6 PYRAMID RADIO", sky: "#ff006e", ground: "#ffbe0b", hill: "#fb5607",
    objs: [O("pyramid",200,250,150,"#ffd60a"),O("pyramid",430,275,105,"#ff9e00"),O("sun",80,70,44,"#ffffff"),
      O("tower",490,190,90,"#3a0ca3"),O("cactus",70,320,58,"#06d6a0"),O("cactus",360,335,50,"#06d6a0"),
      O("camel",280,345,64,"#8338ec"),O("cloud",230,60,36,"#ffffff"),O("cloud",390,95,30,"#ffffff"),
      O("star",150,120,18,"#ffffff"),O("flag",200,118,36,"#00e5ff"),O("crate",120,360,38,"#ef233c"),
      O("barrel",500,350,38,"#4361ee"),O("balloon",320,140,36,"#00e5ff"),O("egg",70,215,32,"#ffffff"),
      O("lamp",455,320,36,"#ffe600"),O("key",150,300,36,"#ffffff"),O("crown",490,80,36,"#ffd60a")],
    diffs: [{kind:"recolor",i:0,c:"#06d6a0",label:"pyramid turns mint"},{kind:"remove",i:4,label:"cactus gone"},
      {kind:"resize",i:13,f:1.8,label:"balloon grows"},{kind:"add",add:O("comet",120,165,44,"#ffffff"),label:"comet appears"},
      {kind:"recolor",i:6,c:"#ef233c",label:"camel turns red"},{kind:"remove",i:9,label:"star gone"},
      {kind:"swap",i:17,to:"bell",label:"crown becomes bell"}] },
  { name: "7 HAUNTED LIBRARY", sky: "#240046", ground: "#5a189a", hill: "#3c096c",
    objs: [O("book",110,300,80,"#ef233c"),O("book",280,310,92,"#ffd60a"),O("book",450,300,80,"#06d6a0"),
      O("ghost",280,130,84,"#ffffff"),O("candle",80,150,52,"#ff7a1a"),O("candle",485,150,52,"#ff7a1a"),
      O("moon",90,65,40,"#ffe600"),O("star",470,60,22,"#ffffff"),O("key",170,180,44,"#ffd60a"),
      O("key",395,180,44,"#00e5ff"),O("crown",280,245,40,"#ffd60a"),O("lamp",60,360,40,"#ffe600"),
      O("lamp",505,360,40,"#ffe600"),O("egg",185,360,32,"#ffffff"),O("egg",380,360,32,"#ff2e88"),
      O("bell",170,80,36,"#ffd60a"),O("cloud",390,75,32,"#9d4edd"),O("umbrella",280,360,48,"#ff2e88")],
    diffs: [{kind:"recolor",i:3,c:"#00e5ff",label:"ghost turns cyan"},{kind:"remove",i:0,label:"red book gone"},
      {kind:"resize",i:6,f:1.7,label:"moon grows"},{kind:"add",add:O("balloon",120,220,38,"#ff2e88"),label:"balloon appears"},
      {kind:"recolor",i:1,c:"#4361ee",label:"book turns blue"},{kind:"remove",i:7,label:"star gone"},
      {kind:"swap",i:17,to:"tent",label:"umbrella becomes tent"}] },
];
export function rightPanelObjects(scene) {
  const objs = scene.objs.map((o) => ({ ...o }));
  const spots = scene.diffs.map((d) => {
    if (d.kind === "add") { objs.push({ ...d.add }); return { x: d.add.x, y: d.add.y, r: Math.max(34, d.add.s * 0.62), label: d.label }; }
    const o = objs[d.i];
    const spot = { x: o.x, y: o.y, r: Math.max(34, o.s * 0.62), label: d.label };
    if (d.kind === "remove") o.gone = true;
    if (d.kind === "recolor") o.c = d.c;
    if (d.kind === "resize") { o.s = Math.round(o.s * d.f); spot.r = Math.max(38, o.s * 0.62); }
    if (d.kind === "swap") o.type = d.to;
    return spot;
  });
  return { objs: objs.filter((o) => !o.gone), spots };
}
