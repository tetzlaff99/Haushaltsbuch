// Bereiche mit Stichwörtern und das Auslesen von Bon-Text (Lidl, REWE und andere).
// Ein "!" vor einem Stichwort heißt: hat Vorrang, z. B. "Joghurt Erdbeere" ist Joghurt.
(function (root) {
const GRUPPEN = {
'Obst': {
  'Bananen': 'banane,bananen',
  'Äpfel & Birnen': 'apfel,birne,birnen,elstar,braeburn,gala,boskoop,jonagold,pink lady,granny smith',
  'Beeren & Trauben': 'erdbeer,himbeer,heidelbeer,blaubeer,brombeer,johannisbeer,beeren,trauben,weintrauben,cranberry,preiselbeer',
  'Zitrusfrüchte': 'orange,orangen,zitrone,zitronen,limette,limetten,mandarine,mandarinen,clementine,clementinen,grapefruit,pomelo,satsuma',
  'Exotisches & Melonen': 'mango,kiwi,ananas,papaya,maracuja,granatapfel,melone,wassermelone,physalis,litschi,feige,kaki,kokosnuss,drachenfrucht',
  'Steinobst': 'pfirsich,nektarine,aprikose,pflaume,zwetschge,kirsche,kirschen',
},
'Gemüse': {
  'Tomaten, Gurke & Paprika': 'tomate,tomaten,rispentomate,cherrytomate,cherryrispe,romatomate,gurke,gurken,salatgurke,paprika,spitzpaprika',
  'Salat & Blattgemüse': 'salat,kopfsalat,eisbergsalat,eisberg,rucola,feldsalat,romana,spinat,mangold,chicoree,salatherzen,salatmix',
  'Kartoffeln': 'kartoffel,kartoffeln,speisekartoffel,susskartoffel,drillinge',
  'Kohl & Wurzelgemüse': 'mohre,mohren,karotte,karotten,brokkoli,broccoli,blumenkohl,kohlrabi,weisskohl,rotkohl,spitzkohl,wirsing,grunkohl,rosenkohl,chinakohl,pak choi,sellerie,rote bete,pastinake,radieschen,rettich,suppengrun,fenchel,spargel',
  'Zwiebeln & Knoblauch': 'zwiebel,zwiebeln,knoblauch,lauch,porree,fruhlingszwiebel,lauchzwiebel,schalotte,ingwer',
  'Pilze': 'champignon,pilze,pfifferling,austernpilz,krauterseitling,shiitake',
  'Zucchini, Kürbis & anderes': 'zucchini,aubergine,kurbis,hokkaido,avocado,mais frisch,zuckerschoten,bohnen frisch,artischocke',
  'Frische Kräuter': 'basilikum,petersilie,schnittlauch,koriander,rosmarin,thymian,minze,dill,krauter',
},
'Fleisch & Wurst': {
  'Geflügel': 'hahn,hahnchen,hahnch,hahnchenbrust,brustfilet,brustfil,hahnchenschenkel,!chicken,pute,puten,putenbrust,huhn,huhner,ente,geflugel,truthahn',
  'Hackfleisch': '!hackfleisch,!hack,rinderhack,schweinehack,mett,thuringer mett,gehacktes',
  'Rind': 'rind,rinder,rindersteak,steak,huftsteak,rumpsteak,entrecote,gulasch,roastbeef,rouladen,tafelspitz,beef',
  'Schwein': 'schwein,schweine,schnitzel,kotelett,nackensteak,kassler,spare ribs,schweinefilet,krustenbraten,bauchfleisch',
  'Aufschnitt & Schinken': 'salami,schinken,aufschnitt,mortadella,lyoner,fleischwurst,leberwurst,teewurst,wurst,kochschinken,serrano,prosciutto,bacon,speck,schinkenwurfel,cabanossi,landjager,chorizo,bierschinken,putenbrustaufschnitt,jagdwurst,sulze,mettwurst,minisalami,bifi',
  'Bratwurst & Würstchen': 'bratwurst,wurstchen,wiener,bockwurst,rostbratwurst,currywurst,nurnberger,frankfurter,knacker,grillwurst,cevapcici,frikadelle,frikadellen,bulette',
},
'Fisch': {
  'Frischer & geräucherter Fisch': 'lachs,raucherlachs,forelle,makrele,kabeljau,seelachs,dorade,zander,fischfilet,fisch,matjes,rotbarsch,scholle',
  'Fischkonserven': 'thunfisch,sardinen,hering,heringsfilet,bismarckhering,rollmops,sardellen',
  'Garnelen & Meeresfrüchte': 'garnele,garnelen,shrimps,scampi,meeresfruchte,surimi,krabben,muscheln',
},
'Milch, Käse & Eier': {
  'Milch': 'milch,vollmilch,frischmilch,h milch,hmilch,h-milch,buttermilch,weidemilch,kondensmilch,kefir,ayran',
  'Milchalternativen': '!haferdrink,!hafermilch,!mandeldrink,!mandelmilch,!sojadrink,!sojamilch,!oatly,barista hafer,hafer drink,reisdrink,sojade,alpro',
  'Joghurt & Skyr': '!joghurt,!jogurt,!yoghurt,!joghurts,!skyr,fruchtjoghurt,joghurt griech,actimel,activia',
  'Quark & Frischkäse': '!quark,speisequark,magerquark,frischkase,philadelphia,exquisa,huttenkase,kornigerfrischkase,korniger frischkase,ricotta,mascarpone,almette,bresso',
  'Käse': 'kase,gouda,emmentaler,mozzarella,feta,hirtenkase,parmesan,grana padano,camembert,brie,cheddar,edamer,tilsiter,butterkase,bergkase,maasdamer,reibekase,pizzakase,gruyere,halloumi,grillkase,schmelzkase,babybel,leerdammer,weichkase,schnittkase,pecorino,gorgonzola,raclette',
  'Butter & Margarine': 'butter,margarine,kerrygold,rama,latta,krauterbutter,streichfett,streichzart',
  'Sahne & Schmand': 'sahne,schlagsahne,schmand,creme fraiche,saure sahne,cremefine,kochsahne,kochcreme',
  'Eier': 'eier,ei,freilandeier,bodenhaltung,freiland,bio eier',
},
'Brot & Backwaren': {
  'Brot': 'brot,vollkornbrot,toast,toastbrot,sandwichtoast,!toastbrotchen,roggenbrot,mischbrot,kruste,knackebrot,ciabatta,baguette,fladenbrot,pumpernickel,zwieback,brotlaib,buttertoast,eiweissbrot',
  'Brötchen & Brezeln': 'brotchen,semmel,semmeln,brezel,brezeln,laugenstange,laugen,aufbackbrotchen,burger buns,buns,hotdogbrotchen,kaisersemmel,weltmeister,bagel,laugenecke,stange',
  'Wraps & Teig': 'wrap,wraps,tortilla,pizzateig,blatterteig,flammkuchenteig,hefeteig,strudelteig,pita',
  'Kuchen & süßes Gebäck': '!kuchen,croissant,!donut,berliner,krapfen,muffin,franzbrotchen,plunder,schnecke,streusel,stollen,torte,waffeln,zimtschnecke,brioche,milchbrotchen,pfannkuchen,apfeltasche,schokobrotchen,rosinenbrotchen,quarkballchen',
},
'Vorräte & Kochen': {
  'Nudeln': 'nudel,nudeln,spaghetti,penne,fusilli,tagliatelle,farfalle,lasagneplatten,gnocchi,spatzle,barilla,rigatoni,linguine,makkaroni,pasta',
  'Reis, Couscous & Hülsenfrüchte': 'reis,basmati,basmatireis,jasminreis,risotto,couscous,bulgur,quinoa,linsen,rote linsen,kichererbsen,polenta',
  'Gemüse- & Obstkonserven': 'dosentomaten,gehackte tomaten,tomaten gehackt,tomaten stuckig,tomaten geschalt,passata,passierte tomaten,tomaten passiert,tomatenmark,mais,erbsen,bohnen,kidneybohnen,kidney,sauerkraut,gewurzgurken,cornichons,oliven,!apfelmus,rotkohl glas,ananas dose,pfirsich dose,jalapenos,getrocknete tomaten,baked beans',
  'Soßen & Dips': '!sauce,!sosse,!ketchup,!mayonnaise,!mayo,senf,!pesto,sojasauce,tabasco,sriracha,!hummus,!dip,!dressing,remoulade,aioli,tzatziki,zaziki,guacamole,bolognese,meerrettich,miracel',
  'Öl & Essig': 'olivenol,rapsol,sonnenblumenol,ol,speiseol,bratol,essig,balsamico,kokosol,sesamol',
  'Gewürze, Salz & Brühe': 'salz,pfeffer,gewurz,paprikapulver,paprika edelsuss,curry,currypulver,oregano,zimt,bruhe,gemusebruhe,maggi,zimt,muskat,chili,chiliflocken,kreuzkummel,vanillezucker,krauter provence,fondor,gewurzmischung',
  'Backzutaten & Zucker': 'mehl,weizenmehl,zucker,puderzucker,backpulver,hefe,trockenhefe,speisestarke,starke,vanille,paniermehl,semmelbrosel,kakao,backkakao,kuvertüre,kuvertuere,backaroma,natron,sussstoff,gelatine,puddingpulver,kokosraspel,sirup',
  'Müsli & Frühstück': '!musli,!muesli,haferflocken,!cornflakes,!granola,!porridge,flakes,!cerealien,knusper',
  'Aufstriche & Honig': 'nutella,honig,!marmelade,!konfiture,!fruchtaufstrich,nuss nougat,!nussnougat,!erdnussbutter,!erdnussmus,aufstrich,!brotaufstrich,mandelmus',
  'Asia & international': 'kokosmilch,ramen,sushi,reispapier,glasnudeln,mie nudeln,misopaste,currypaste,taco,nori',
},
'Fertiges & Tiefkühl': {
  'Pizza & Flammkuchen': '!pizza,!flammkuchen,!pizzabaguette,!steinofenpizza,ristorante,wagner,piccolinis',
  'Fertiggerichte & Suppen': '!lasagne,!ravioli,!tortellini,!suppe,!eintopf,fertiggericht,!maultaschen,terrine,yum yum,!instant nudeln,milchreis herzhaft,!nudelsalat,!kartoffelsalat,!fleischsalat,!krautsalat,!eiersalat,sandwich,!bowl,burger,doner,gyros,mikrowelle,schlemmerfilet,kartoffelpuree,kloesse,klosse,knodel,puffer,reibekuchen,rosti,maggi fix,knorr fix',
  'TK-Gemüse, -Obst & Fisch': 'tk gemuse,rahmspinat,blattspinat,tk beeren,tk himbeeren,buttergemuse,pfannengemuse,kaisergemuse,tk erbsen,!fischstabchen,iglo,tk',
  'Pommes & Snacks': '!pommes,wedges,kroketten,!nuggets,fruhlingsrollen,chicken wings,mozzarella sticks,fries',
  'Fleischersatz & Tofu': '!tofu,!veggie,!vegan,!vegetarisch,!rugenwalder,seitan,falafel,like meat,beyond,!vegane,!vemondo,!soja schnetzel',
},
'Süßes': {
  'Schokolade & Riegel': 'schokolade,schoko,milka,ritter sport,lindt,ferrero,kinder,kinderriegel,kinder riegel,snickers,mars,twix,bounty,kitkat,toblerone,pralinen,duplo,hanuta,riegel,knoppers,schokobons,merci,rocher,raffaello,nougat,marzipan,smarties,celebrations,toffifee,choceur,dominosteine,schokonuss,m m',
  'Fruchtgummi & Bonbons': 'haribo,!fruchtgummi,bonbon,bonbons,gummi,katjes,trolli,lakritz,kaugummi,tic tac,nimm2,nimm 2,weingummi,lutscher,marshmallow,mentos,maoam,skittles,goldbaren,campino,pfefferminz',
  'Kekse & Waffeln': '!keks,!kekse,!cookie,!cookies,leibniz,oreo,waffel,!butterkeks,prinzenrolle,lebkuchen,spekulatius,manner,gebackmischung,loacker,spritzgeback,geback,russisch brot,sondey',
  'Eis': '!eis,!eiscreme,!speiseeis,!stieleis,magnum,ben jerry,ben jerrys,cornetto,langnese,haagen dazs,!wassereis,gelatelli,sorbet,!vanilleeis,!eisbecher,eiswaffeln',
  'Pudding & Desserts': '!pudding,!dessert,!milchreis,!griessbrei,monte,!tiramisu,!mousse,panna cotta,gotterspeise,paradiescreme,milchschnitte,fruchtzwerge,grutze,sahnepudding',
},
'Salziges': {
  'Chips & Flips': '!chips,!kartoffelchips,!tortillachips,pringles,!flips,!erdnussflips,nachos,doritos,funny frisch,funnyfrisch,crunchips,lays,chio,pom bar,lorenz,!linsenchips,snack day,snackday',
  'Cracker & Salzgebäck': '!cracker,salzstangen,salzgeback,!salzbrezeln,tuc,grissini,laugengeback,!reiswaffeln,!maiswaffeln,crostini,!popcorn,saltletts,ultje mix,knabber,kasegeback',
  'Nüsse & Trockenfrüchte': 'nuss,nusse,erdnusse,erdnuss,cashew,cashewkerne,mandeln,walnuss,walnusse,walnusskerne,haselnuss,haselnusse,pistazien,studentenfutter,rosinen,datteln,trockenobst,kerne,kurbiskerne,sonnenblumenkerne,pinienkerne,nussmix,ultje,alesto',
},
'Getränke': {
  'Wasser': 'wasser,mineralwasser,mineralw,sprudel,volvic,gerolsteiner,vio,saskia,vilsa,adelholzener,naturell,still,medium,tafelwasser',
  'Säfte & Smoothies': '!saft,!orangensaft,!apfelsaft,!multivitaminsaft,!multivitamin,!smoothie,!nektar,!direktsaft,hohes c,granini,innocent,!traubensaft,!osaft,amecke,valensina',
  'Limo & Cola': '!cola,coca cola,!pepsi,!fanta,!sprite,!limo,!limonade,!mezzo,!spezi,schweppes,tonic,!bionade,!schorle,!apfelschorle,!eistee,!ice tea,fritz,ginger ale,freeway,!paulaner spezi,fuze tea,lipton,durstloscher,capri sun,bitter lemon,punica,mio mio',
  'Energydrinks': '!energy,red bull,redbull,monster,rockstar,!energydrink,effect,!iso,powerade,booster,gonrgy',
  'Kaffee': '!kaffee,espresso,!kaffeebohnen,!kaffeepads,pads,jacobs,dallmayr,lavazza,!cappuccino,nescafe,crema,tchibo,!kaffeekapseln,kapseln,bellarom,!latte macchiato,caffe latte,!eiskaffee',
  'Tee & Kakaogetränke': '!tee,krautertee,grutee,gruner tee,pfefferminztee,kamillentee,fruchtetee,schwarztee,teekanne,messmer,!trinkschokolade,kaba,nesquik,matcha',
},
'Alkohol': {
  'Bier': '!bier,pils,pilsener,weizenbier,weissbier,!radler,becks,krombacher,warsteiner,bitburger,veltins,jever,hefeweizen,augustiner,tegernseer,haake,flensburger,holsten,astra,lager,perlenbacher,corona,desperados,helles,grevensteiner,paulaner',
  'Wein & Sekt': '!wein,rotwein,weisswein,rose,riesling,merlot,chardonnay,sekt,prosecco,grauburgunder,primitivo,sauvignon,dornfelder,cabernet,!gluhwein,secco,champagner,cremant,hugo,aperol,lillet,rotkappchen,shiraz,tempranillo',
  'Spirituosen': 'wodka,vodka,gin,rum,whisky,whiskey,likor,korn,jagermeister,tequila,schnaps,ouzo,baileys,obstler,berliner luft,cognac,grappa',
},
'Drogerie': {
  'Körperpflege': 'shampoo,duschgel,dusche,seife,deo,deospray,creme hand,handcreme,zahnpasta,zahncreme,zahnburste,mundspulung,zahnseide,rasier,rasierer,rasierschaum,bodylotion,nivea,axe,haargel,sonnencreme,wattepads,wattestabchen,spulung,gesichtscreme,lippenpflege,labello,cien,isana,balea',
  'Papier & Hygiene': 'toilettenpapier,klopapier,toipa,kuchenrolle,kuchentucher,taschentucher,tempo,zewa,feuchttucher,kosmetiktucher,servietten,binden,tampons,kondome,feuchtes toilettenpapier,floralys',
  'Gesundheit': 'pflaster,ibuprofen,paracetamol,vitamin,magnesium,nasenspray,hustenbonbon,brausetabletten,tabletten',
},
'Haushalt': {
  'Putzen & Waschen': 'waschmittel,weichspuler,spulmittel,spulmaschinentabs,tabs,reiniger,badreiniger,wc reiniger,glasreiniger,allzweckreiniger,schwamm,putztuch,putzlappen,entkalker,somat,finish,persil,ariel,lenor,frosch,w5,klarspuler,wc ente,wc stein,fit',
  'Folie, Beutel & Küchenbedarf': 'mullbeutel,mullsacke,gefrierbeutel,frischhaltefolie,alufolie,backpapier,butterbrotpapier,kaffeefilter,filtertuten,zahnstocher,toppits,aromata',
  'Tragetaschen': 'tragetasche,tute,papiertragetasche,tasche,einkaufstasche,permanenttasche,obstbeutel,mehrwegbeutel,obstnetz',
  'Batterien, Kerzen & Kleines': 'batterie,batterien,kerze,kerzen,teelichter,feuerzeug,gluhbirne,led,streichholzer,grillkohle,anzunder,geschenkpapier,briefmarken,zeitung,zeitschrift,karte geburtstag',
  'Pflanzen & Blumen': 'blumen,blumenstrauss,rosen,tulpen,orchidee,topfpflanze,blumenerde,strauss,pflanze',
  'Küche & Textilien': 'pfanne,topf,handtuch,geschirrtuch,schussel,vorratsdose,frischhaltedose',
},
'Tierbedarf': { 'Tierfutter & Zubehör': 'katzenfutter,hundefutter,whiskas,felix,katzenstreu,sheba,pedigree,leckerli,coshida,orlando,vogelfutter,frolic,cesar' },
'Rauchen': { 'Tabak & Zigaretten': 'zigaretten,tabak,marlboro,lucky strike,camel,vape,elfbar,liquid,blattchen,pall mall,gauloises,drehtabak,winston,iqos,heets,terea' },
'Pfand & Rabatte': { 'Pfand': '!pfand,!leergut,!einwegpfand,!mehrwegpfand,!pfandruckgabe,!pfandwert', 'Rabatte & Coupons': '!rabatt,!preisvorteil,!coupon,!nachlass,!gutschein,!rabattaktion,!preisnachlass' },
'Nicht vom Haushaltsgeld': {
  'Kleidung & Schuhe': 'socken,shirt,tshirt,hose,jacke,pullover,hoodie,unterwasche,boxershorts,schuhe,sneaker,hausschuhe,mutze,handschuhe,esmara,livergy,jeans,schlafanzug',
  'Möbel & Deko': 'regal,stuhl,tisch,schrank,sofa,matratze,bettwasche,teppich,lampe,vase,bilderrahmen,livarno,kissen,vorhang',
  'Technik & Werkzeug': 'parkside,silvercrest,ladekabel,usb,kopfhorer,akkuschrauber,bohrer,werkzeug,druckerpatrone',
  'Freizeit, Karten & Geschenke': 'spielzeug,lego,rakete,raketen,feuerwerk,boller,silvester,topps,panini,sammelkarten,buch,geschenkkarte,brettspiel,crivit',
},
'Sonstiges': { 'Sonstiges': '' },
};
const REST = 'Nicht zugeordnet';
// ä, ae und a werden gleich behandelt, weil Bons und Texterkennung das mischen
const norm = s => String(s ?? '').toLowerCase().replace(/ä|æ/g, 'a').replace(/ö/g, 'o').replace(/ü/g, 'u').replace(/ß/g, 'ss').normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/ae/g, 'a').replace(/oe/g, 'o').replace(/ue/g, 'u').replace(/[^a-z0-9]+/g, ' ').trim();
const W = [], M = [], GRUPPE = {};
const FLAV = new Set(['Obst', 'Gemüse']), FS = new Set(['Nüsse & Trockenfrüchte', 'Gewürze, Salz & Brühe']);
for (const [g, subs] of Object.entries(GRUPPEN)) for (const [k, list] of Object.entries(subs)) {
  GRUPPE[k] = g;
  for (let w of list.split(',')) { if (!w) continue; const strong = w[0] === '!'; w = norm(w); (w.includes(' ') ? M : W).push({ w, k, p: strong ? 3 : FLAV.has(g) || FS.has(k) ? 1 : 2 }); }
}
function kategorie(name) {
  const s = norm(name), words = s.split(' '); if (!s) return null;
  let best = null; const pad = ' ' + s + ' ';
  for (const x of M) if (pad.includes(' ' + x.w + ' ') && (!best || x.w.length > best.w.length)) best = x;
  if (best) return best.k;
  words.forEach((t, i) => {
    let b = null;
    for (const x of W) {
      let end; if (x.w === t) end = 99; else if (x.w.length < 4) continue; else { const at = t.lastIndexOf(x.w); if (at < 0) { if (t.length >= 5 && x.w.length >= 7 && x.w.startsWith(t)) end = 0; else continue; } else end = at + x.w.length; }
      if (!b || end > b.end || (end === b.end && x.w.length > b.w.length)) b = { ...x, end };
    }
    if (b && (!best || b.p > best.p || (b.p === best.p && b.w.length > best.w.length))) best = b;
  });
  return best && best.k;
}
function lev(a, b, max) {
  if (Math.abs(a.length - b.length) > max) return 9; let p = Array.from({ length: b.length + 1 }, (_, i) => i);
  for (let i = 1; i <= a.length; i++) { const q = [i]; for (let j = 1; j <= b.length; j++) q[j] = Math.min(p[j] + 1, q[j - 1] + 1, p[j - 1] + (a[i - 1] !== b[j - 1])); p = q; } return p[b.length];
}
// Gelerntes suchen, kleine Lesefehler werden verziehen
function gelernt(lex, raw) { const s = norm(raw); if (Object.hasOwn(lex, s)) return lex[s]; const m = s.length >= 12 ? 2 : s.length >= 6 ? 1 : 0; if (m) for (const k of Object.keys(lex)) if (k.replace(/\D/g, '') === s.replace(/\D/g, '') && lev(k, s, m) <= m) return lex[k]; return null; }

const AM = /(^|[\s:€])([-−–—]\s?)?(\d{1,4})\s?[.,]\s?(\d{2})\s?([-−–—])?\s*(?:€|EUR)?\s*(?:[ABCDEW8]{1,2}|[1-4])?\s*[*'`´.,|_:;°"”]*\s*$/i;
const amount = t => { const m = AM.exec(t); if (!m) return null; const c = +m[3] * 100 + +m[4]; return { c: m[2] || m[5] ? -c : c, name: t.slice(0, m.index).trim() }; };
const SHOPS = [['REWE', /rewe/i], ['Lidl', /l[il1]d[l1i]\b/i], ['ALDI', /\baldi\b/i], ['EDEKA', /edeka|e\s?center/i], ['Kaufland', /kaufland/i], ['PENNY', /\bpenny\b/i], ['Netto', /netto marken|netto-online|\bnetto\s*(city|filiale)/i], ['dm', /dm[- ]drogerie/i], ['Rossmann', /rossmann/i], ['famila', /famila/i], ['Combi', /\bcombi\b/i], ['NORMA', /\bnorma\b/i], ['nahkauf', /nahkauf/i], ['Aral', /\baral\b/i], ['Shell', /\bshell\b/i], ['Esso', /\besso\b/i], ['JET', /\bjet\b/i], ['TotalEnergies', /totalenergies|total tank/i], ['Star', /star tankstelle|orlen/i], ['HEM', /\bhem\b/i], ['Raiffeisen', /raiffeisen/i], ['Avia', /\bavia\b/i], ['Classic', /classic tank/i]];
const EXTRA = [['IKEA', /\bikea\b/i, 'Möbel'], ['JYSK', /\bjysk\b/i, 'Möbel'], ['POCO', /\bpoco\b/i, 'Möbel'], ['Höffner', /h[oö]ffner/i, 'Möbel'], ['H&M', /\bh\s?&\s?m\b/i, 'Kleidung'], ['C&A', /\bc\s?&\s?a\b/i, 'Kleidung'], ['ZARA', /\bzara\b/i, 'Kleidung'], ['Primark', /primark/i, 'Kleidung'], ['KiK', /\bkik\b/i, 'Kleidung'], ['TAKKO', /takko/i, 'Kleidung'], ['Peek & Cloppenburg', /cloppenburg/i, 'Kleidung'], ['Zalando', /zalando/i, 'Kleidung'], ['Deichmann', /deichmann/i, 'Schuhe'], ['MediaMarkt', /media\s?markt/i, 'Technik'], ['Saturn', /\bsaturn\b/i, 'Technik'], ['OBI', /\bobi\b/i, 'Baumarkt'], ['BAUHAUS', /\bbauhaus\b/i, 'Baumarkt'], ['HORNBACH', /hornbach/i, 'Baumarkt'], ['toom', /\btoom\b/i, 'Baumarkt']];
const TANK = new Set(['Aral', 'Shell', 'Esso', 'JET', 'TotalEnergies', 'Star', 'HEM', 'Raiffeisen', 'Avia', 'Classic']);
const SUM = /^\W*(s[uo0]mm[e3a]|zu\s*zah|gesamt|total\b|end(betrag|summe)|rechnungsbetrag|zahlbetrag|betrag\b)/i;
const SKIP = /zwischensumme|mwst|mw5t|steuer|\bust\b|bon-?\s?nr|beleg|tel\.|telefon|\buid\b|karte\b.*\d{4}|ec-?cash|geg\.|gegeben|r[uü]ckgeld|bar\s*$|kartenzahlung|payback|gespart|ersparnis|filiale|terminal|girocard|mastercard|visa|pro\s*(kg|l)\b|punkte|guthaben|preis\s*pro/i;
const QTY = /^\W*[\dOIl.,]+\s*(st[ükc]*k?|stk|kg|g|x|l)\b.*(x|×|\*|eur\s*\/|€\s*\/)|\d\s*(kg|stk)\s*[x×*]|(eur|€)\s*\/\s*(kg|stk|st)|^\W*handeingabe/i;

function parse(lines, heute) {
  const L = lines.map(l => typeof l === 'string' ? { t: l } : l).filter(l => l.t && l.t.trim()).map(l => ({ ...l, t: l.t.replace(/\s+/g, ' ').trim() }));
  const all = L.map(l => l.t).join('\n'), out = { laden: '', datum: null, summe: null, liter: null, topf: 'haushalt', posten: [] };
  out.laden = (SHOPS.find(([, r]) => r.test(L.slice(0, 12).map(l => l.t).join('\n'))) || SHOPS.find(([, r]) => r.test(all)) || [''])[0];
  if (!out.laden) { const x = EXTRA.find(([, r]) => r.test(all)); if (x) { out.laden = x[0]; out.art = x[2]; out.topf = 'sonstiges'; } else if (/\brechnung(s?-?\s?(nr|nummer|datum|betrag))?\b|zahlungsziel|zahlbar bis/i.test(all)) out.topf = 'rechnung'; }
  const dates = []; for (const l of L) for (const m of l.t.matchAll(/(?<![\d.,])(\d{1,2})\s?[.,]\s?(\d{1,2})\s?[.,]\s?(20\d\d|\d\d)(?!\d)/g)) { const y = m[3].length === 2 ? 2000 + +m[3] : +m[3], s = `${y}-${m[2].padStart(2, '0')}-${m[1].padStart(2, '0')}`; if (+m[1] && +m[1] < 32 && +m[2] && +m[2] < 13 && y > 2019 && s <= heute) dates.push({ s, p: /datum|\d\d\s?:\s?\d\d/i.test(l.t) ? 1 : 0 }); }
  if (!dates.length) for (const m of all.matchAll(/(20\d\d)-(\d\d)-(\d\d)/g)) if (m[0] <= heute) dates.push({ s: m[0], p: 0 });
  dates.sort((a, b) => b.p - a.p); out.datum = dates[0]?.s || null;
  // Summe
  let end = L.length;
  for (let i = 0; i < L.length; i++) if (SUM.test(L[i].t) && !/zwischen/i.test(L[i].t)) { const a = amount(L[i].t) || (L[i + 1] && /^[^a-z]*(eur)?[^a-z]*$/i.test(L[i + 1].t) ? amount(L[i + 1].t) : null); if (end === L.length) end = i; if (a) { out.summe = a.c; break; } }
  // Tanken
  const lit = all.match(/(\d{1,3})\s?[.,]\s?(\d{2,3})\s*(?:l|ltr|liter)\b(?!\s*\/)/i) || all.match(/(?:menge|liter|volumen)\D{0,12}(\d{1,3})[.,](\d{2,3})/i);
  if ((/\b(super|diesel|kraftstoff|e10|autogas|zapfs|s[aä]ule)/i.test(all) && lit) || TANK.has(out.laden)) {
    out.topf = 'tanken'; if (lit) out.liter = parseFloat(lit[1] + '.' + lit[2]);
    if (out.summe == null) { const v = L.map(l => amount(l.t)?.c || 0); out.summe = Math.max(...v, 0) || null; } return out;
  }
  // Posten stehen zwischen der Zeile "EUR" und der Summe
  if (out.topf !== 'haushalt') { if (out.summe == null) out.summe = Math.max(...L.map(l => amount(l.t)?.c || 0), 0) || null; if (!out.laden) out.laden = (L.find(l => /\p{L}{3}/u.test(l.t)) || { t: '' }).t.slice(0, 40); return out; }
  let from = L.findIndex((l, i) => i < Math.min(end, 18) && /^\W*(eur|€|euro)\W*$/i.test(l.t)) + 1;
  const P = [], names = [], prices = [];
  for (const l of L.slice(from, end)) {
    if (QTY.test(l.t) || SKIP.test(l.t)) continue;
    const a = amount(l.t), clean = s => s.replace(/\d+[.,]\s?\d{2}\s*(€|EUR)?\s*[x×*]\s*\d+\s*$/i, '').replace(/\s\d+\s*[x×*]\s*$/i, '').replace(/^[^\p{L}\d]+|[\s.,:;|_*'"~=—-]+$/gu, '').trim();
    if (!a) { const n = clean(l.t); if (/\p{L}{3}/u.test(n)) names.push({ r: n, l }); continue; }
    const n = clean(a.name);
    if (!/\p{L}.*\p{L}/u.test(n)) { prices.push(a.c); continue; }
    const s = norm(n); let c = a.c; if (/rabatt|preisvorteil|coupon|nachlass|leergut|pfandruck/.test(s)) c = -Math.abs(c);
    P.push({ r: n, c, l });
  }
  // Eingefügter Text hat Namen und Preise manchmal in getrennten Blöcken
  if (P.length < 2 && names.length > 1) for (const l of L.slice(end)) { if (SKIP.test(l.t)) continue; const a = amount(l.t); if (a && !/\p{L}{4}/u.test(a.name)) prices.push(a.c); }
  if (P.length < 2 && names.length > 1 && prices.length >= names.length) { if (prices.length > names.length) out.summe = prices[names.length]; names.forEach((x, i) => P.push({ r: x.r, c: prices[i], l: x.l })); }
  if (end === L.length && out.summe == null && P.length) out.ohneSumme = true;
  out.posten = P;
  if (!out.laden) out.laden = (L.find(l => /\p{L}{3}/u.test(l.t)) || { t: '' }).t.slice(0, 40);
  if (!P.length) { out.topf = 'sonstiges'; if (out.summe == null) out.summe = Math.max(...L.map(l => amount(l.t)?.c || 0), 0) || null; }
  return out;
}
// Überlappung zweier Fotos desselben Bons entfernen
function join(a, b) { const s = l => norm(l.t).replace(/ /g, ''), ok = (x, y) => { x = s(x); y = s(y); const m = Math.max(1, Math.floor(Math.max(x.length, y.length) / 5)); return x && y && lev(x, y, m) <= m; };
  for (let k = Math.min(14, a.length, b.length); k > 1; k--) { let hit = 0; for (let i = 0; i < k; i++) hit += ok(a[a.length - k + i], b[i]) ? 1 : 0; if (hit >= Math.max(2, k * .75)) return [...a, ...b.slice(k)]; } return [...a, ...b]; }
// Vorschlag für jeden Posten: gelernt, erkannt oder offen
function zuordnen(r, lex) { let prev = null; return r.posten.map(p => { const g = gelernt(lex, p.r), auto = kategorie(p.r); let k = g ? g.k : auto; if (!g && k === 'Rabatte & Coupons' && prev && r.laden === 'Lidl') k = prev; const o = { r: p.r, n: g ? g.n : p.r, c: p.c, k: k || REST, offen: !k, l: p.l }; if (k && p.c > 0 && k !== 'Pfand') prev = k; return o; }); }
root.Bon = { GRUPPEN, GRUPPE, REST, norm, kategorie, gelernt, parse, join, zuordnen };
})(typeof window === 'undefined' ? module.exports : window);
