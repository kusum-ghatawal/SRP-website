// Products, sizes, offers and sample orders. Change shop content here.
const SIZES=[['Single','72 × 36 in',72,36,1],['Double','72 × 48 in',72,48,1.32],['Queen','78 × 60 in',78,60,1.75],['King','78 × 72 in',78,72,2.05]];
const FEEL=['','Very soft','Soft','Medium','Firm','Very firm'];
const LAYERS={cover:['Quilted cotton cover','Soft to touch, zips off for cleaning','#fbf6f0'],gel:['Cooling gel foam','Lets warm air move away from you','#9cc7d8'],memory:['Memory foam','Moulds slowly around shoulders and hips','#b9a3cf'],latex:['Pinhole latex','Springs back fast and breathes through the holes','#f2d58c'],springs:['Pocket springs','Each coil moves alone, so your partner sleeps on','#efe9f0'],soft:['Soft comfort foam','Takes the edge off the firm core','#e9cfd0'],firm:['High-density foam','Keeps your hips from sinking','#8d7a9c'],hr:['Soft high-resilience foam','Adapts to your body for gentle support','#d9739f'],bonded:['Fibre-bonded foam','A dense rebonded core that gives firm back support','#a89f97'],softquilt:['Soft foam quilt','Adds cushioning on the lower side','#5f8ac8'],softy:['Softy foam','Extra soft foam that cushions your body','#f4f3f0'],ss:['Soft foam','Takes the edge off the firm base','#d8dbe3'],pu:['PU foam','Light, soft foam all the way through','#e8dfc4'],base:['Support base','A flat, stable foundation','#6b5a78']};
// Models shown in the 3D slider at the top of the home page.
const SLIDES=['latex-plus','orthosofty','magesto','memory-plus','cool-gel','softline'];
// A product can also carry: photos (real pictures, shown first in the gallery), brand (printed on the 3D label),
// rates (exact [price, MRP] per size, one row per thickness), step (inches between thicknesses),
// square (its photos are square),
// talls (every height it comes in, when there are more than two), euro3 (which of those is a Eurotop), war (warranty years),
// print (fabric patterns for the 3D top and border, see PRINT in viewer.js), label (3D label: text, background, colour),
// feelText and info (its own words for a layer), why (rows for the Features section: photo number or 3D view, title, text).
const PRODUCTS=[
// SRP models. Sizes, prices, materials: SRP catalogue. Warranty years: SRP posters. Stock and the feel score are samples.
{id:'orthosofty',name:'Orthosofty',type:'Orthopaedic',need:'Back support',inch:4,talls:[4,5,6],euro3:2,feel:4,off:0,stock:10,war:10,square:1,layers:['cover','ss','bonded'],line:'Firm bonded foam with a softer foam on top, in a heavy knitted cover.',q:'onion',s:.13,c:['#2f2d32','#c69a6a','#2f2d32'],print:['dash','dash'],label:['ORTHOSOFTY','#c79f6e','#241a14'],
 photos:[['img/srp-orthosofty-1.webp','In a bedroom'],['img/srp-orthosofty-2.webp','Details']],
 rates:[[[8125],[10835],[13545],[16250]],[[9345],[12460],[15575],[18690]],[[10698],[14264],[17830],[21395]]],
 info:{cover:['Heavy knitted cover','Dark fabric with a gold stitch pattern','#4a464d']}},
{id:'latex-plus',name:'Latex Plus',type:'Latex',need:'Back support',inch:6,feel:4,feelText:'Medium firm',off:0,stock:10,war:10,square:1,layers:['cover','latex','hr','bonded'],line:'Latex on top for bounce, high-resilience foam and a bonded foam base below.',q:'hex',s:.115,c:['#b98552','#b9753a','#3b434b'],print:['hex','dots'],label:['LATEX PLUS','#f4f1ec','#1d3b78'],
 photos:[['img/srp-latex-plus-1.webp','In a bedroom'],['img/srp-latex-plus-2.webp','Details']],
 rates:[[[20990],[27987],[34985],[41980]],[[25052],[32403],[41755],[50104]]],
 info:{cover:['500 gsm knitted cover','Hexagon quilting, with anti-skid fabric underneath','#59626b'],latex:['Natural latex','Springs back fast and lets air through','#f3ead6'],hr:['High-resilience foam','Extra support that keeps its shape','#6ea8e6'],bonded:['Bonded foam base','A strong base for firm support','#c9b9a6']}},
{id:'cool-gel',name:'Cool Gel',type:'Memory foam',need:'Cooler sleep',inch:6,feel:3,off:0,stock:10,war:15,square:1,layers:['cover','gel','hr','bonded'],line:'A cool gel foam layer over high-resilience foam, for warm nights.',q:'diamond',s:.12,c:['#efe7d8','#ffffff','#f1eadc'],print:['geo','geo'],label:['SRP  COOL GEL','#e9ecf2','#14306a'],
 photos:[['img/srp-cool-gel-1.webp','In a bedroom'],['img/srp-cool-gel-2.webp','Details']],
 rates:[[[14220],[18960],[23700],[28440]],[[18281],[24374],[30468],[36562]]],
 info:{cover:['500 gsm knitted cover','Light, quilted and breathable','#efe7d8'],hr:['High-resilience foam, 40D','Extra support that keeps its shape','#d9d3ea'],bonded:['Bonded foam base','A strong base for firm support','#c9b9a6']}},
{id:'memory-plus',name:'Memory Plus',type:'Memory foam',need:'Pressure relief',inch:6,feel:3,off:0,stock:10,war:10,square:1,layers:['cover','memory','hr','bonded'],line:'Memory foam that settles around you, over a supportive foam core.',q:'square',s:.2,c:['#dc9f36','#c98a45','#e3a944'],label:['MEMORY PLUS','#c9a677','#33211a'],
 photos:[['img/srp-memory-plus-1.webp','In a bedroom'],['img/srp-memory-plus-2.webp','Details']],
 rates:[[[15573],[20764],[25955],[31146]],[[20767],[27690],[34611],[41535]]],
 info:{cover:['Quilted fabric cover','Soft mustard fabric in a square quilt','#e3a944'],hr:['High-resilience foam','Extra support that keeps its shape','#d9d3ea'],bonded:['Bonded foam base','A strong base for firm support','#c9b9a6']}},
{id:'magesto',name:'Magesto',type:'Foam',need:'Pressure relief',inch:5,step:1,feel:2,off:0,stock:10,war:10,square:1,layers:['cover','softy','hr','bonded'],line:'A plush Softy foam top over high-resilience and bonded foam.',q:'onion',s:.16,c:['#f3f1ec','#ffffff','#f3f1ec'],print:['magesto','magesto'],label:['SRP  MAGESTO','#fbfaf7','#14306a'],
 photos:[['img/srp-magesto-1.webp','In a bedroom'],['img/srp-magesto-2.webp','Details']],
 rates:[[[10157],[13542],[16928],[20313]],[[11510],[15347],[19185],[23020]]],
 info:{cover:['Heavy knitted cover','White, blue and beige wave pattern','#dfe9ee'],hr:['High-resilience foam','Extra support that keeps its shape','#9a73c4'],bonded:['Bonded foam base','A strong base for firm support','#d98a5e']}},
{id:'softline',name:'Softline',type:'Foam',need:'Everyday value',inch:4,step:1,feel:2,off:0,stock:10,war:10,square:1,layers:['cover','pu'],line:'A light, soft foam mattress for everyday use.',q:'zigzag',s:.13,c:['#4c4b50','#a9abb0','#85848b'],print:['stripe','lattice'],label:['SOFTLINE','#b4b6ba','#2b2b2e'],
 photos:[['img/srp-softline-1.webp','In a bedroom'],['img/srp-softline-2.webp','Details']],
 rates:[[[5823],[7764],[9705],[11646]],[[7313],[9750],[12188],[14625]]],
 info:{cover:['Knitted fabric cover','Quilted grey fabric that lets air through','#85848b']}},
{id:'kurlon-duorest',square:1,brand:'kurlon',name:'Kurlon Duorest Essential',type:'Orthopaedic',need:'Back support',inch:5,step:1,feel:4,feelText:'Firm or medium soft',price:10908,off:8,stock:10,layers:['cover','hr','bonded','softquilt'],line:'Firm on one side and medium soft on the other. Flip it to suit you.',q:'wave',c:['#3f6db5','#1b2350','#8fb6e0'],
 photos:[['img/kurlon-duorest-1.webp','In a bedroom'],['img/kurlon-duorest-2.webp','Its four layers'],['img/kurlon-duorest-3.webp','Features'],['img/kurlon-duorest-4.webp','Back support']],
 rates:[[[10908,11856],[14546,15811],[19699,21412],[23627,25682]],[[13089,14227],[17455,18973],[23638,25694],[28353,30818]]],
 info:{cover:['Cosy soft quilt','A quilted top that feels plush','#8fb6e0']},
 why:[[3,'Ortho3D support','Made to keep your back supported while you lie on your side or back.'],[1,'Four layers','A soft quilt, high-resilience foam, a firm fibre-bonded core and a second quilt underneath.'],[2,'Two sides, two feels','Use the firm side or flip it for medium soft. The fabric is breathable and it has a 10 year warranty.']]}];
// Sold on request: these have no price yet, so the button opens the query form.
const EXTRAS=[
{id:'mattress-protector',name:'Mattress Protector',line:'A fitted waterproof cover that keeps spills and stains off your mattress.',photos:[['img/srp-protector-1.webp','On a bed'],['img/srp-protector-2.webp','Details']],points:['Waterproof layer against spills and stains','Elastic all round, so it stays fitted','Soft, breathable fabric','Machine washable and quick to dry']},
{id:'memory-pillow',name:'Memory Pillow',line:'A contoured memory foam pillow that supports your neck.',photos:[['img/srp-pillow-1.webp','In use'],['img/srp-pillow-2.webp','Details']],points:['100% memory foam','Contoured shape for the neck','Breathable fabric cover','Keeps its shape']}];
const COUPONS=[{code:'NEEND10',kind:'pct',value:10,min:0,on:true},{code:'FIRST500',kind:'flat',value:500,min:10000,on:true}];
const STEPS=['Placed','Packed','Shipped','Out for delivery','Delivered'];
const CITIES=['Delhi','Mumbai','Bengaluru','Hyderabad','Pune','Jaipur','Lucknow','Kochi'];
// One line for each "Good for" value, used on the product page.
const WHY={'Back support':'Dense foam under the hips and lower back, so the middle of the bed does not dip.','Pressure relief':'The top layers give way at the shoulders and hips, where side sleepers press hardest.','Cooler sleep':'The upper layers let warm air move away instead of holding it against you.','Everyday value':'A simple three-layer build that keeps the weight and the price down.'};
const SUPPLY=['Finished mattresses','Foam or latex','Springs','Fabric and covers','Pillows and bedding','Delivery and installation'];
// Choices in the dealership form and the query form.
const DEALER={shop:['Yes, my own','Yes, on rent','Not yet'],trade:['Mattress shop','Furniture shop','Home furnishing shop','Other business','Starting new'],start:['Within a month','In 1 to 3 months','Later']};
const TOPICS=['Choosing a mattress','Price or offer','My order','Return or warranty','Bulk or hotel order','Something else'];
const VSTEP={new:'New',approved:'Approved',declined:'Declined',answered:'Answered'};
const FAQ=[['How do I choose a size?','Measure the inside of the bed frame, length first and then width. If you fall between two sizes, take the smaller one.'],['What if I do not like it?','You can sleep on it at home for 100 nights and ask for a pickup and refund. This is a sample policy for the demo.'],['Will an orthopaedic mattress fix back pain?','No mattress treats back pain. A firmer surface feels more supportive to some people. See a doctor if pain continues.'],['How is it delivered?','We bring it to your home. Delivery is free.']];
