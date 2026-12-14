// English Together – parole aggiunte per completare il corso
// #livello|titolo dell'unità (italiano, come in curriculum.js) — poi: inglese | italiano | farsi | esempio
// l'inglese è britannico: la versione americana la fa l'app (biscuit → cookie, jumper → sweater…)
const PLUS_WORDS = `
#0|Saluti e cortesia
hi|ciao|سلام|Hi, I'm Tom.
bye|ciao (per salutare)|خداحافظ، بای|Bye, see you tomorrow!
thanks|grazie|مرسی|Thanks for your help.
Mr|signor|آقای|Good morning, Mr Brown.
Mrs|signora|خانم|Mrs Smith is our teacher.
#0|Io, tu e gli altri
it|esso, essa (una cosa)|آن (برای چیزها)|It is a small house.
person|persona|شخص، آدم|She is a very nice person.
lady|signora|خانم|Who is that lady?
kid|bambino, ragazzino|بچه|The kids are in the garden.
France|Francia|فرانسه|Paris is in France.
French|francese|فرانسوی|I speak a little French.
Spain|Spagna|اسپانیا|We go to Spain in summer.
Spanish|spagnolo|اسپانیایی|My friend is Spanish.
Germany|Germania|آلمان|Berlin is in Germany.
German|tedesco|آلمانی|Is he German?
England|Inghilterra|انگلستان|London is in England.
America|America|آمریکا|My cousin lives in America.
American|americano|آمریکایی|She is American.
China|Cina|چین|China is a very big country.
Chinese|cinese|چینی|Chinese food is delicious.
#0|Di chi è?
its|suo (di una cosa)|مال آن (برای چیزها)|The dog is eating its food.
their|loro (possessivo)|مال آن‌ها|Their son is ten.
whose|di chi|مال چه کسی|Whose bag is this?
#0|I numeri
thirteen|tredici|سیزده|My son is thirteen.
fourteen|quattordici|چهارده|There are fourteen students.
sixteen|sedici|شانزده|She is sixteen years old.
seventeen|diciassette|هفده|I have seventeen messages.
eighteen|diciotto|هجده|He is eighteen today.
nineteen|diciannove|نوزده|The bus number is nineteen.
forty|quaranta|چهل|My father is forty.
sixty|sessanta|شصت|An hour has sixty minutes.
seventy|settanta|هفتاد|My grandmother is seventy.
eighty|ottanta|هشتاد|It costs eighty euros.
ninety|novanta|نود|He is ninety years old.
million|milione|میلیون|A million people live here.
number|numero|عدد، شماره|What is your phone number?
#0|La famiglia
mum|mamma|مامان|My mum is a doctor.
dad|papà|بابا|My dad cooks every Sunday.
grandparents|nonni|پدربزرگ و مادربزرگ|My grandparents live in Shiraz.
grandchild|nipote (di nonni)|نوه|They have one grandchild.
nephew|nipote (maschio, di zii)|برادرزاده، خواهرزاده (پسر)|My nephew is five.
niece|nipote (femmina, di zii)|برادرزاده، خواهرزاده (دختر)|My niece loves cats.
pet|animale domestico|حیوان خانگی|Do you have a pet?
#0|Colori e oggetti
purple|viola|بنفش|She has a purple dress.
silver|argento|نقره‌ای|I have a silver car.
umbrella|ombrello|چتر|Take an umbrella, it's raining.
wallet|portafoglio|کیف پول|My wallet is in my bag.
camera|macchina fotografica|دوربین|This camera is new.
letter|lettera|نامه|I have a letter for you.
card|carta, biglietto|کارت|Here is my card.
toy|giocattolo|اسباب‌بازی|The children have a lot of toys.
ball|palla|توپ|The ball is under the car.
pencil|matita|مداد|Can I use your pencil?
notebook|quaderno|دفتر|Write it in your notebook.
#0|La casa
living room|soggiorno|اتاق نشیمن|We watch TV in the living room.
oven|forno|فر|The cake is in the oven.
cupboard|armadietto, credenza|کمد|The cups are in the cupboard.
mirror|specchio|آینه|There is a mirror in the bathroom.
armchair|poltrona|مبل تک‌نفره|My grandfather sleeps in his armchair.
balcony|balcone|بالکن|We have breakfast on the balcony.
roof|tetto|سقف، پشت‌بام|The cat is on the roof.
garage|garage|پارکینگ خانه، گاراژ|The car is in the garage.
towel|asciugamano|حوله|Can I have a clean towel?
pillow|cuscino|بالش|This pillow is very soft.
above|sopra (più in alto)|بالای|The picture is above the sofa.
opposite|di fronte a|روبه‌روی|The bank is opposite the station.
#0|Il calendario
calendar|calendario|تقویم|Look at the calendar.
Christmas|Natale|کریسمس|We visit my family at Christmas.
New Year|Capodanno, anno nuovo|سال نو|Happy New Year!
season|stagione|فصل|Spring is my favourite season.
#0|La mia giornata
get dressed|vestirsi|لباس پوشیدن|I get dressed after breakfast.
have breakfast|fare colazione|صبحانه خوردن|We have breakfast at seven.
go to work|andare al lavoro|سر کار رفتن|I go to work by bus.
come home|tornare a casa|به خانه برگشتن|She comes home at six.
do homework|fare i compiti|تکلیف انجام دادن|I do homework after school.
watch TV|guardare la TV|تلویزیون تماشا کردن|We watch TV in the evening.
go shopping|fare spese|خرید رفتن|Let's go shopping on Saturday.
#0|Mangiare e bere
lemon|limone|لیمو|Tea with lemon, please.
strawberry|fragola|توت‌فرنگی|I love strawberry ice cream.
grapes|uva|انگور|These grapes are sweet.
pear|pera|گلابی|Do you want a pear?
onion|cipolla|پیاز|Cut the onion, please.
carrot|carota|هویج|Rabbits like carrots.
garlic|aglio|سیر|This sauce has a lot of garlic.
pepper|pepe, peperone|فلفل|Salt and pepper, please.
oil|olio|روغن|Italian olive oil is very good.
yoghurt|yogurt|ماست|I eat yoghurt for breakfast.
honey|miele|عسل|I put honey in my tea.
biscuit|biscotto|بیسکویت|Do you want a biscuit with your coffee?
sweets|caramelle, dolciumi|شیرینی، آب‌نبات|Children love sweets.
sauce|salsa, sugo|سس|The pasta sauce is ready.
#0|Il corpo e l'aspetto
neck|collo|گردن|My neck hurts.
shoulder|spalla|شانه|He has a bag on his shoulder.
knee|ginocchio|زانو|I fell and hurt my knee.
stomach|stomaco, pancia|معده، شکم|My stomach hurts.
heart|cuore|قلب|My heart is beating fast.
skin|pelle|پوست|She has very soft skin.
beard|barba|ریش|My father has a grey beard.
blonde|biondo|بور، بلوند|She has long blonde hair.
curly|riccio|فرفری|He has curly hair.
cute|carino, tenero|بامزه، ناز|What a cute baby!
#0|Cosa sai fare
ride|andare (in bici, a cavallo)|سوار شدن، راندن|Can you ride a bike?
climb|arrampicarsi, salire|بالا رفتن|Children love climbing trees.
paint|dipingere|نقاشی کردن (با رنگ)|She paints beautiful pictures.
ski|sciare|اسکی کردن|We ski in winter.
play the guitar|suonare la chitarra|گیتار زدن|My brother can play the guitar.
play football|giocare a calcio|فوتبال بازی کردن|They play football on Sundays.
#0|Vestiti e tempo
jumper|maglione|ژاکت، پلیور|Put on a jumper, it's cold.
shorts|pantaloncini|شلوارک|I wear shorts in summer.
boots|stivali|چکمه|My boots are wet.
scarf|sciarpa|شال‌گردن|This scarf is very warm.
gloves|guanti|دستکش|Where are my gloves?
belt|cintura|کمربند|This belt is too long.
tie|cravatta|کراوات|He wears a tie to work.
pyjamas|pigiama|لباس خواب|The kids are in their pyjamas.
sunglasses|occhiali da sole|عینک آفتابی|Don't forget your sunglasses.
cool|fresco|خنک|It's cool this evening.
foggy|nebbioso|مه‌آلود|It's very foggy this morning.
storm|temporale, tempesta|طوفان|There is a storm tonight.
cloud|nuvola|ابر|There isn't a cloud in the sky.
temperature|temperatura|دما|The temperature is twenty degrees.
#0|In città
post office|ufficio postale|اداره پست|Where is the post office?
police station|stazione di polizia|کلانتری|The police station is next to the bank.
bakery|panetteria|نانوایی|I buy bread at the bakery.
bookshop|libreria|کتاب‌فروشی|There is a new bookshop in town.
cafe|bar, caffè|کافه|Let's meet at the cafe.
zoo|zoo|باغ‌وحش|The children love the zoo.
swimming pool|piscina|استخر|The hotel has a swimming pool.
gym|palestra|باشگاه ورزشی|I go to the gym after work.
bus stop|fermata dell'autobus|ایستگاه اتوبوس|The bus stop is near my house.
taxi|taxi|تاکسی|Let's take a taxi.
underground|metropolitana|مترو|I go to work by underground.
car park|parcheggio|پارکینگ|The car park is full.
traffic lights|semaforo|چراغ راهنمایی|Turn left at the traffic lights.
corner|angolo|گوشه، نبش|The shop is on the corner.
building|edificio|ساختمان|That building is very old.
#0|Gli animali
sheep|pecora|گوسفند|There are sheep in the field.
pig|maiale|خوک|The pig is very big.
duck|anatra|اردک|Look at the ducks on the lake.
lion|leone|شیر (حیوان)|The lion is sleeping.
tiger|tigre|ببر|Tigers are beautiful animals.
elephant|elefante|فیل|Elephants are very big.
monkey|scimmia|میمون|The monkey is eating a banana.
bear|orso|خرس|There are bears in the forest.
snake|serpente|مار|I'm afraid of snakes.
spider|ragno|عنکبوت|There's a spider in the bath!
bee|ape|زنبور عسل|Bees make honey.
butterfly|farfalla|پروانه|What a beautiful butterfly!
#1|Come ti senti
glad|contento|خوشحال|I'm glad you're here.
sleepy|assonnato|خواب‌آلود|I'm sleepy, I'm going to bed.
relaxed|rilassato|آرام، ریلکس|I feel relaxed on holiday.
stressed|stressato|تحت فشار، استرسی|He's stressed about work.
unhappy|infelice, scontento|ناراحت، ناخشنود|Why are you unhappy?
headache|mal di testa|سردرد|I have a headache.
toothache|mal di denti|دندان‌درد|I've got toothache.
cough|tosse|سرفه|She has a bad cough.
flu|influenza|آنفولانزا|I can't come, I have the flu.
fever|febbre|تب|The baby has a fever.
#1|Le azioni di ogni giorno
make the bed|rifare il letto|تخت را مرتب کردن|I make the bed every morning.
do the shopping|fare la spesa|خرید خانه کردن|I do the shopping on Fridays.
iron|stirare|اتو کردن|Can you iron my shirt?
feed|dare da mangiare|غذا دادن|Don't forget to feed the cat.
water the plants|annaffiare le piante|به گیاهان آب دادن|Can you water the plants?
hurry|sbrigarsi|عجله کردن|Hurry up, we're late!
knock|bussare|در زدن|Someone is knocking at the door.
push|spingere|هل دادن|Push the door to open it.
pull|tirare|کشیدن|Pull, don't push!
lock|chiudere a chiave|قفل کردن|Did you lock the door?
pick up|raccogliere, andare a prendere|برداشتن، دنبال کسی رفتن|I pick up the kids at four.
hold|tenere (in mano)|نگه داشتن|Can you hold my bag?
#1|Quanto spesso
once|una volta|یک بار|I go to the gym once a week.
twice|due volte|دو بار|We eat fish twice a week.
ever|mai (nelle domande)|تا حالا، هیچ‌وقت|Do you ever cook?
normally|normalmente|معمولاً|I normally walk to work.
#1|Ieri, oggi e domani
ago|fa (tempo)|پیش، قبل|I met him two years ago.
last|scorso, ultimo|گذشته، آخرین|I saw her last week.
next|prossimo|بعدی، آینده|See you next week!
tonight|stasera|امشب|What are you doing tonight?
until|fino a|تا|The shop is open until eight.
while|mentre|در حالی که|I read while I wait.
at the moment|in questo momento|در حال حاضر|She's busy at the moment.
the day after tomorrow|dopodomani|پس‌فردا|I'm leaving the day after tomorrow.
become|diventare|شدن|She wants to become a doctor.
begin|cominciare|شروع کردن|The film begins at nine.
build|costruire|ساختن|They want to build a new school.
catch|prendere, afferrare|گرفتن|I catch the bus at eight.
grow|crescere, coltivare|رشد کردن، کاشتن|My children are growing fast.
let|lasciare, permettere|اجازه دادن|Let me help you.
steal|rubare|دزدیدن|Someone tried to steal my bike.
fight|litigare, combattere|دعوا کردن، جنگیدن|The children fight all the time.
#1|Al ristorante
menu|menù|منو|Can I see the menu?
waiter|cameriere|پیشخدمت (مرد)|The waiter is very kind.
waitress|cameriera|پیشخدمت (زن)|Ask the waitress for the bill.
dessert|dolce, dessert|دسر|What's for dessert?
dish|piatto (pietanza)|غذا، بشقاب|This is my favourite dish.
tasty|gustoso|خوش‌مزه|The soup is very tasty.
sweet|dolce|شیرین|This cake is too sweet.
salty|salato|شور|The pasta is a bit salty.
sour|aspro, acido|ترش|Lemons are sour.
fried|fritto|سرخ‌کرده|I don't eat fried food.
slice|fetta|برش، تکه|Can I have a slice of cake?
bowl|ciotola, scodella|کاسه|A bowl of soup, please.
vegetarian|vegetariano|گیاه‌خوار|Is this dish vegetarian?
#1|Spesa e soldi
cash|contanti|پول نقد|Can I pay in cash?
coin|moneta|سکه|I need some coins for the machine.
credit card|carta di credito|کارت اعتباری|Do you accept credit cards?
discount|sconto|تخفیف|Is there a discount for students?
sale|saldi, vendita|حراج، فروش|Everything is in the sale.
receipt|scontrino, ricevuta|رسید|Keep the receipt.
market|mercato|بازار|We buy fruit at the market.
queue|coda, fila|صف|There's a long queue at the bank.
euro|euro|یورو|It costs ten euros.
dollar|dollaro|دلار|How many dollars do you need?
#1|Viaggiare e muoversi
suitcase|valigia|چمدان|My suitcase is very heavy.
passport|passaporto|گذرنامه|Don't forget your passport.
flight|volo|پرواز|The flight is at six.
tourist|turista|گردشگر|The city is full of tourists.
guide|guida|راهنما|Our guide speaks English.
island|isola|جزیره|Sicily is a big island.
lake|lago|دریاچه|We swam in the lake.
forest|bosco, foresta|جنگل|Let's walk in the forest.
desert|deserto|بیابان|It's very hot in the desert.
hill|collina|تپه|The house is on a hill.
field|campo|مزرعه، دشت|The children play in the field.
boat|barca|قایق|We went to the island by boat.
ship|nave|کشتی|The ship leaves at noon.
motorbike|moto|موتورسیکلت|He goes to work by motorbike.
north|nord|شمال|Milan is in the north of Italy.
south|sud|جنوب|We live in the south.
east|est|شرق|The sun rises in the east.
west|ovest|غرب|The sun sets in the west.
across|attraverso (da una parte all'altra)|آن طرف، از عرض|Walk across the bridge.
along|lungo|در امتداد|We walked along the river.
through|attraverso (dentro)|از میان|The train goes through a tunnel.
around|intorno, in giro|دور، اطراف|Let's walk around the city.
petrol station|distributore di benzina|پمپ بنزین|Stop at the next petrol station.
seat|posto (a sedere)|صندلی، جا|Is this seat free?
#1|Il meteo
thunder|tuono|رعد|I'm afraid of thunder.
lightning|fulmine, lampo|برق آسمان|Did you see the lightning?
rainbow|arcobaleno|رنگین‌کمان|Look, a rainbow!
freezing|gelido|یخ‌زده، خیلی سرد|It's freezing outside.
fog|nebbia|مه|The fog is very thick today.
#1|Descrivere e confrontare
large|grande|بزرگ|Can I have a large coffee?
huge|enorme|خیلی بزرگ، عظیم|Their house is huge.
tiny|minuscolo|خیلی کوچک|The kitchen is tiny.
wide|largo|پهن، عریض|The river is very wide.
narrow|stretto|باریک|The streets are narrow.
soft|morbido|نرم|This bed is very soft.
loud|forte (di suono)|بلند (صدا)|The music is too loud.
bright|luminoso, brillante|روشن، درخشان|The room is very bright.
round|rotondo|گرد|We have a round table.
high|alto (cose)|بلند، مرتفع|The mountain is very high.
low|basso|پایین، کم|The prices are low.
fresh|fresco (cibo)|تازه|The bread is fresh.
clever|intelligente|باهوش|She is a very clever girl.
stupid|stupido|احمقانه، احمق|That was a stupid mistake.
horrible|orribile|وحشتناک|The weather is horrible.
fantastic|fantastico|فوق‌العاده|We had a fantastic time.
excellent|eccellente|عالی|Your English is excellent.
awful|terribile, pessimo|افتضاح|The food was awful.
quick|veloce, rapido|سریع|Can I ask you a quick question?
#1|Parlare e capirsi
shout|gridare|داد زدن|Don't shout, I can hear you.
whisper|sussurrare|پچ‌پچ کردن|She whispered in my ear.
chat|chiacchierare|گپ زدن|We chat on the phone every day.
email|email|ایمیل|I'll send you an email.
address|indirizzo|آدرس، نشانی|What's your address?
accent|accento|لهجه|He has a strong accent.
sentence|frase|جمله|Write a sentence with this word.
meaning|significato|معنی|What's the meaning of this word?
dictionary|dizionario|فرهنگ لغت|Look it up in the dictionary.
lesson|lezione|درس|The lesson starts at nine.
class|classe, lezione|کلاس|There are twenty students in my class.
test|prova, verifica|آزمون|We have a test tomorrow.
course|corso|دوره|I'm doing an English course.
#1|Lavoro, tempo libero e progetti
hobby|hobby|سرگرمی|What are your hobbies?
sport|sport|ورزش|I love sport.
tennis|tennis|تنیس|Do you play tennis?
basketball|pallacanestro|بسکتبال|He's good at basketball.
cycling|ciclismo, andare in bici|دوچرخه‌سواری|Cycling is good for you.
fishing|pesca|ماهیگیری|My dad loves fishing.
camping|campeggio|کمپ زدن|We go camping every summer.
concert|concerto|کنسرت|We have tickets for the concert.
festival|festival|جشنواره|There's a music festival this weekend.
theatre|teatro|تئاتر|We went to the theatre last night.
team|squadra|تیم|Which team do you support?
match|partita|مسابقه|The match starts at eight.
player|giocatore|بازیکن|He's a famous football player.
band|gruppo musicale|گروه موسیقی|What's your favourite band?
song|canzone|آهنگ|I love this song.
singer|cantante|خواننده|She's a great singer.
actor|attore|بازیگر (مرد)|He's a famous actor.
actress|attrice|بازیگر (زن)|Who is your favourite actress?
artist|artista|هنرمند|My sister is an artist.
newspaper|giornale|روزنامه|My father reads the newspaper every day.
magazine|rivista|مجله|I bought a magazine at the station.
programme|programma|برنامه|What's your favourite TV programme?
video|video|ویدیو|Send me the video!
internet|internet|اینترنت|The internet is very slow today.
website|sito web|وب‌سایت|Look at their website.
online|online, in rete|آنلاین|I buy a lot of things online.
nurse|infermiere|پرستار|My sister is a nurse.
driver|autista|راننده|The bus driver is very kind.
farmer|contadino, agricoltore|کشاورز|My grandfather was a farmer.
police officer|poliziotto|مأمور پلیس|Ask a police officer.
engineer|ingegnere|مهندس|She works as an engineer.
lawyer|avvocato|وکیل|You should talk to a lawyer.
shop assistant|commesso|فروشنده|The shop assistant was very helpful.
manager|direttore, responsabile|مدیر|I want to speak to the manager.
boss|capo|رئیس|My boss is very nice.
mechanic|meccanico|مکانیک|The mechanic fixed my car.
dentist|dentista|دندان‌پزشک|I'm going to the dentist tomorrow.
pilot|pilota|خلبان|He wants to be a pilot.
writer|scrittore|نویسنده|She's a famous writer.
factory|fabbrica|کارخانه|He works in a factory.
company|azienda|شرکت|I work for a big company.
meeting|riunione|جلسه|I have a meeting at ten.
#2|Viaggi ed esperienze
accommodation|alloggio|محل اقامت|The price includes accommodation.
backpack|zaino|کوله‌پشتی|I travel with a small backpack.
booking|prenotazione|رزرو|I have a booking for two nights.
border|confine, frontiera|مرز|We crossed the border at night.
capital|capitale|پایتخت|Tehran is the capital of Iran.
coast|costa|ساحل|We drove along the coast.
countryside|campagna|حومه، روستا|I love walking in the countryside.
departure|partenza|حرکت، عزیمت|The departure time is 10:15.
arrival|arrivo|ورود، رسیدن|Check the arrival time of the train.
destination|destinazione|مقصد|Rome is a popular destination.
hostel|ostello|مسافرخانه، خوابگاه|We stayed in a cheap hostel.
landscape|paesaggio|منظره، چشم‌انداز|The landscape here is amazing.
luggage|bagaglio|چمدان‌ها، بار سفر|How much luggage do you have?
monument|monumento|بنای تاریخی|The Colosseum is a famous monument.
castle|castello|قلعه|We visited an old castle.
palace|palazzo reale|کاخ|The palace is open to visitors.
souvenir|souvenir, ricordo|سوغاتی|I bought a souvenir for my mum.
sightseeing|giro turistico|گشت و گذار، دیدن جاهای دیدنی|We went sightseeing in Florence.
tour|giro, visita guidata|تور، گشت|We took a tour of the old town.
valley|valle|دره|The village is in a green valley.
waterfall|cascata|آبشار|There's a beautiful waterfall near here.
sunset|tramonto|غروب آفتاب|Let's watch the sunset on the beach.
check in|fare il check-in|پذیرش گرفتن، چک‌این کردن|We can check in at two o'clock.
check out|lasciare la camera|تحویل دادن اتاق، چک‌اوت کردن|We have to check out by eleven.
land|atterrare|فرود آمدن|The plane will land in ten minutes.
customs|dogana|گمرک|We waited an hour at customs.
visa|visto|ویزا، روادید|Do I need a visa for Canada?
currency|valuta, moneta|واحد پول|What's the local currency?
#2|Fare acquisti
brand|marca|برند، مارک|What brand is your phone?
cashier|cassiere|صندوق‌دار|Pay the cashier, please.
delivery|consegna|تحویل، ارسال|Delivery is free.
fitting room|camerino|اتاق پرو|Where's the fitting room?
label|etichetta|برچسب|Read the label before you buy it.
refund|rimborso|بازپرداخت پول|I'd like a refund, please.
second-hand|usato, di seconda mano|دست دوم|I bought a second-hand car.
shopping centre|centro commerciale|مرکز خرید|Let's meet at the shopping centre.
try on|provare (un vestito)|پرو کردن|Can I try on these shoes?
wrap|incartare|کادو کردن، پیچیدن|Could you wrap it? It's a gift.
purchase|acquisto|خرید|Keep the receipt of your purchase.
#2|Emozioni e carattere
ambitious|ambizioso|جاه‌طلب، بلندپرواز|She's very ambitious.
arrogant|arrogante|مغرور، از خود راضی|He's clever but arrogant.
creative|creativo|خلاق|My sister is very creative.
easy-going|tranquillo, alla mano|راحت، سهل‌گیر|My dad is very easy-going.
energetic|energico|پرانرژی|The kids are so energetic!
helpful|disponibile, utile|کمک‌کننده، مفید|Thanks, you've been very helpful.
moody|lunatico|دمدمی‌مزاج|He's a bit moody in the morning.
selfish|egoista|خودخواه|Don't be so selfish!
sociable|socievole|اجتماعی، معاشرتی|She's very sociable and has lots of friends.
talkative|chiacchierone|پرحرف|My grandmother is very talkative.
delighted|felicissimo|بسیار خوشحال|I'm delighted to meet you.
furious|furioso|خیلی عصبانی|My boss was furious.
terrified|terrorizzato|وحشت‌زده|I'm terrified of spiders.
thrilled|entusiasta, emozionato|بسیار هیجان‌زده|We were thrilled with the news.
ashamed|vergognarsi, che si vergogna|شرمنده|I'm ashamed of what I said.
annoyed|infastidito|کلافه، دلخور|She was annoyed with me.
hopeful|fiducioso|امیدوار|I'm hopeful about the future.
#2|La salute
ambulance|ambulanza|آمبولانس|Call an ambulance!
bandage|benda|باند، بانداژ|The nurse put a bandage on my arm.
blood|sangue|خون|They took some blood for a test.
bone|osso|استخوان|He broke a bone in his foot.
cure|cura, guarire|درمان، معالجه|There's no cure for the common cold.
diet|dieta, alimentazione|رژیم غذایی|A healthy diet is important.
heal|guarire|خوب شدن، التیام یافتن|The cut will heal in a few days.
illness|malattia|بیماری|She's recovering from a long illness.
injury|ferita, infortunio|آسیب، جراحت|He has a knee injury.
operation|operazione|عمل جراحی|My grandfather needs an operation.
pill|pillola|قرص|Take one pill after each meal.
prescription|ricetta medica|نسخه|You need a prescription for this medicine.
recover|riprendersi, guarire|بهبود یافتن|She recovered quickly.
sneeze|starnutire|عطسه کردن|I can't stop sneezing.
sore throat|mal di gola|گلودرد|I have a sore throat.
symptom|sintomo|نشانه، علامت بیماری|What are your symptoms?
treatment|cura, trattamento|درمان|The treatment worked well.
virus|virus|ویروس|It's just a virus, rest for a few days.
allergic|allergico|حساسیت‌دار|I'm allergic to cats.
breathe|respirare|نفس کشیدن|Breathe slowly and relax.
#2|Tempo libero e passioni
board game|gioco da tavolo|بازی رومیزی|Let's play a board game.
chess|scacchi|شطرنج|Do you play chess?
collect|collezionare, raccogliere|جمع‌آوری کردن|He collects old coins.
documentary|documentario|مستند|I watched a documentary about whales.
episode|episodio|قسمت|I watched three episodes last night.
exhibition|mostra|نمایشگاه|There's a photo exhibition at the museum.
gallery|galleria|گالری|The gallery is free on Sundays.
gardening|giardinaggio|باغبانی|My mum loves gardening.
hiking|escursionismo|کوه‌پیمایی، پیاده‌روی در طبیعت|We go hiking in the mountains.
instrument|strumento musicale|ساز|Do you play an instrument?
lyrics|testo (di una canzone)|متن ترانه|I don't understand the lyrics.
photography|fotografia|عکاسی|Photography is my hobby.
puzzle|puzzle, rompicapo|پازل، معما|The kids are doing a puzzle.
sailing|vela|قایقرانی بادبانی|We go sailing every summer.
series|serie|سریال|Have you seen this series?
stage|palco|صحنه|The band came on stage at nine.
score|punteggio, segnare|امتیاز، امتیاز گرفتن|What's the score?
champion|campione|قهرمان|She's the world champion.
coach|allenatore|مربی|The coach is very strict.
fan|tifoso, fan|طرفدار|I'm a big fan of this band.
referee|arbitro|داور|The referee stopped the game.
yoga|yoga|یوگا|I do yoga twice a week.
novel|romanzo|رمان|I'm reading a great novel.
poem|poesia|شعر|Hafez wrote beautiful poems.
comedy|commedia|کمدی|Let's watch a comedy tonight.
cartoon|cartone animato|کارتون|The kids are watching cartoons.
#2|Studio e lavoro
application|domanda (di lavoro), candidatura|درخواست|I sent my application yesterday.
candidate|candidato|داوطلب، نامزد|There are five candidates for the job.
certificate|certificato|گواهی‌نامه|You'll get a certificate at the end.
department|reparto, ufficio|بخش، دپارتمان|She works in the sales department.
employer|datore di lavoro|کارفرما|My employer pays for the course.
full-time|a tempo pieno|تمام‌وقت|I have a full-time job.
part-time|part-time|پاره‌وقت|She works part-time.
graduate|laurearsi|فارغ‌التحصیل شدن|He graduated last year.
interview|colloquio, intervista|مصاحبه|I have a job interview on Monday.
lecture|lezione (all'università)|سخنرانی، کلاس دانشگاه|The lecture starts at ten.
notes|appunti|یادداشت‌ها|Can I copy your notes?
qualification|titolo di studio, qualifica|مدرک، صلاحیت|What qualifications do you need?
shift|turno|شیفت کاری|I work the night shift.
staff|personale|کارکنان|The staff are very friendly.
subject|materia, argomento|درس، موضوع|What's your favourite subject?
task|compito, incarico|کار، وظیفه|I have a lot of tasks today.
training|formazione, allenamento|آموزش، تمرین|The company offers free training.
uniform|uniforme, divisa|لباس فرم|Nurses wear a uniform.
unemployed|disoccupato|بیکار|He's been unemployed for months.
university|università|دانشگاه|She studies at the university of Tehran.
maths|matematica|ریاضی|I was bad at maths at school.
science|scienze|علوم|Science is my favourite subject.
geography|geografia|جغرافیا|We have a geography test.
art|arte|هنر|She studies art in Florence.
#2|Casa e relazioni
washing machine|lavatrice|ماشین لباسشویی|The washing machine is broken.
dishwasher|lavastoviglie|ماشین ظرفشویی|Put the plates in the dishwasher.
heating|riscaldamento|سیستم گرمایش|Turn on the heating, it's cold.
landlord|padrone di casa|صاحب‌خانه|Our landlord is very nice.
neighbourhood|quartiere|محله|It's a quiet neighbourhood.
downstairs|al piano di sotto|طبقه پایین|The kitchen is downstairs.
microwave|microonde|مایکروویو|Heat it in the microwave.
kettle|bollitore|کتری|Put the kettle on, please.
light bulb|lampadina|لامپ|We need a new light bulb.
curtain|tenda|پرده|Close the curtains, please.
carpet|tappeto, moquette|فرش|We bought a Persian carpet.
shelf|mensola, scaffale|قفسه|The books are on the shelf.
drawer|cassetto|کشو|The keys are in the top drawer.
anniversary|anniversario|سالگرد|Happy anniversary, my love!
best friend|migliore amico|بهترین دوست|She's my best friend.
bride|sposa|عروس|The bride looked beautiful.
honeymoon|luna di miele|ماه عسل|We went to Greece on our honeymoon.
single|single, celibe/nubile|مجرد|Are you married or single?
partner|partner, compagno|همسر، شریک زندگی|I live with my partner.
relatives|parenti|خویشاوندان|All my relatives came to the wedding.
get married|sposarsi|ازدواج کردن|They want to get married in June.
fall in love|innamorarsi|عاشق شدن|It's easy to fall in love in Paris.
bake|cuocere al forno|پختن در فر|I'm baking a cake.
boil|bollire|جوشاندن|Boil the water for the pasta.
chop|tagliare a pezzi|خرد کردن|Chop the onions.
fry|friggere|سرخ کردن|Fry the eggs in a little oil.
mix|mescolare|مخلوط کردن|Mix the flour and the eggs.
peel|sbucciare|پوست کندن|Peel the potatoes.
roast|arrostire|کباب کردن، برشته کردن|We roast a chicken on Sundays.
ingredients|ingredienti|مواد لازم|What are the ingredients?
flour|farina|آرد|We need flour and sugar.
pan|padella|ماهیتابه|Heat the oil in a pan.
#2|La tecnologia
battery|batteria|باتری|My battery is almost dead.
charger|caricabatterie|شارژر|Can I borrow your charger?
screen|schermo|صفحه نمایش|The screen is broken.
keyboard|tastiera|صفحه‌کلید|This keyboard is very quiet.
laptop|computer portatile|لپ‌تاپ|I work on my laptop.
tablet|tablet|تبلت|The kids watch cartoons on the tablet.
smartphone|smartphone|گوشی هوشمند|Everyone has a smartphone now.
app|app, applicazione|برنامه، اپ|Download this app, it's free.
password|password|رمز عبور|I forgot my password.
click|cliccare|کلیک کردن|Click on the link.
delete|cancellare|پاک کردن|Don't delete the photos!
upload|caricare (online)|بارگذاری کردن|I uploaded the video.
install|installare|نصب کردن|Install the new version.
update|aggiornare, aggiornamento|به‌روزرسانی کردن|You need to update the app.
file|file, documento|فایل|Send me the file.
folder|cartella|پوشه|Save it in this folder.
wifi|wi-fi|وای‌فای|What's the wifi password?
print|stampare|چاپ کردن|Can you print this for me?
printer|stampante|چاپگر|The printer isn't working.
link|link, collegamento|لینک|I'll send you the link.
social media|social|شبکه‌های اجتماعی|She spends hours on social media.
selfie|selfie|سلفی|Let's take a selfie!
notification|notifica|اعلان|Turn off the notifications.
#2|Ambiente e società
pollution|inquinamento|آلودگی|Air pollution is a big problem in cities.
recycle|riciclare|بازیافت کردن|We recycle paper and glass.
plastic|plastica|پلاستیک|Don't use plastic bags.
rubbish|spazzatura|زباله|Take out the rubbish, please.
global warming|riscaldamento globale|گرمایش زمین|Global warming is changing our climate.
solar|solare|خورشیدی|We have solar panels on the roof.
wildlife|fauna selvatica|حیات وحش|We must protect wildlife.
endangered|in via d'estinzione|در خطر انقراض|Tigers are an endangered species.
flood|alluvione, inondazione|سیل|The flood destroyed many houses.
earthquake|terremoto|زلزله|There was an earthquake last night.
crime|crimine, criminalità|جرم، جنایت|Crime is falling in the city.
thief|ladro|دزد|The police caught the thief.
prison|prigione|زندان|He spent two years in prison.
vote|votare|رأی دادن|Did you vote in the election?
election|elezioni|انتخابات|The election is next month.
tax|tassa|مالیات|We pay a lot of tax.
citizen|cittadino|شهروند|She's an Italian citizen.
population|popolazione|جمعیت|What's the population of Iran?
poverty|povertà|فقر|Many people live in poverty.
charity|beneficenza, ente benefico|خیریه|She works for a charity.
volunteer|volontario|داوطلب|We need volunteers for the event.
homeless|senzatetto|بی‌خانمان|He helps homeless people.
#3|Al lavoro
client|cliente|مشتری، موکل|I'm meeting a client at three.
conference|conferenza, convegno|همایش، کنفرانس|She's speaking at a conference.
deal|accordo, affare|معامله، قرارداد|We closed the deal yesterday.
invoice|fattura|فاکتور، صورت‌حساب|I'll send you the invoice.
launch|lanciare (un prodotto)|راه‌اندازی کردن، عرضه کردن|They launched a new product.
objective|obiettivo|هدف|What's the main objective of the project?
presentation|presentazione|ارائه، پرزنتیشن|I have to give a presentation.
profit|profitto, guadagno|سود|The company made a big profit.
promotion|promozione|ترفیع|She got a promotion last month.
proposal|proposta|پیشنهاد، طرح|Let's discuss your proposal.
recruit|assumere, reclutare|استخدام کردن|We're recruiting new staff.
report|relazione, rapporto|گزارش|I have to finish this report.
sales|vendite|فروش|Sales went up this year.
strategy|strategia|راهبرد، استراتژی|We need a new strategy.
target|obiettivo, traguardo|هدف، نشانه|We reached our sales target.
workload|carico di lavoro|حجم کار|My workload is huge this week.
freelance|freelance, libero professionista|آزادکار|She works as a freelance designer.
entrepreneur|imprenditore|کارآفرین|He's a young entrepreneur.
headquarters|sede centrale|دفتر مرکزی|Our headquarters are in Milan.
branch|filiale|شعبه|The bank has a branch near here.
#3|Ieri e oggi
childhood|infanzia|کودکی|I had a happy childhood.
teenager|adolescente|نوجوان|When I was a teenager, I loved rock music.
century|secolo|قرن|The house was built in the 18th century.
decade|decennio|دهه|Prices have doubled in a decade.
ancestors|antenati|نیاکان|My ancestors came from Isfahan.
invention|invenzione|اختراع|The phone was a great invention.
nowadays|oggigiorno|امروزه|Nowadays everyone works online.
in the past|in passato|در گذشته|In the past people wrote letters.
back then|a quei tempi|آن موقع، آن زمان|Back then we didn't have phones.
#3|Relazioni e sentimenti
affection|affetto|محبت|She shows her affection with hugs.
betray|tradire|خیانت کردن|He betrayed my trust.
bond|legame|پیوند، رابطه|They have a strong bond.
crush|cotta|علاقه ناگهانی، کراش|I had a crush on my teacher.
envy|invidia, invidiare|حسادت، حسادت کردن|I envy your patience.
flirt|flirtare|لاس زدن، دلبری کردن|He was flirting with the waitress.
gossip|pettegolezzo, spettegolare|غیبت، شایعه|Don't listen to gossip.
heartbroken|col cuore spezzato|دل‌شکسته|She was heartbroken when he left.
jealousy|gelosia|حسادت|Jealousy can ruin a relationship.
make friends|fare amicizia|دوست پیدا کردن|It's easy to make friends here.
upbringing|educazione (in famiglia)|تربیت|She had a strict upbringing.
sibling|fratello o sorella|خواهر یا برادر|Do you have any siblings?
in-laws|suoceri, parenti acquisiti|خانواده همسر|We're having dinner with my in-laws.
acquaintance|conoscente|آشنا|He's not a friend, just an acquaintance.
#3|Opinioni
debate|dibattito, discutere|بحث، مناظره|There's a big debate about this.
perspective|prospettiva, punto di vista|دیدگاه|Try to see it from my perspective.
prejudice|pregiudizio|پیش‌داوری، تعصب|We must fight prejudice.
stereotype|stereotipo|کلیشه، قالب ذهنی|That's just a stereotype.
pros and cons|pro e contro|مزایا و معایب|Let's look at the pros and cons.
overall|nel complesso|در کل|Overall, it was a good trip.
in general|in generale|به طور کلی|In general, I agree with you.
surely|sicuramente, di certo|مطمئناً|Surely you don't believe him!
honestly|onestamente, sinceramente|راستش، صادقانه|Honestly, I don't know.
basically|in pratica, fondamentalmente|اساساً، در واقع|Basically, we need more time.
in fact|infatti, in realtà|در واقع|In fact, I've never been there.
on the other hand|d'altra parte|از طرف دیگر|It's cheap. On the other hand, it's far.
#3|Problemi e soluzioni
complaint|reclamo, lamentela|شکایت|I'd like to make a complaint.
repair|riparare|تعمیر کردن|They repaired the roof.
rescue|salvare, soccorso|نجات دادن|The firefighters rescued the cat.
stuck|bloccato|گیر افتاده|I'm stuck in traffic.
alarm|allarme, sveglia|زنگ خطر، هشدار|The fire alarm went off.
burglar|ladro (in casa)|سارق|A burglar broke into our house.
panic|panico, farsi prendere dal panico|وحشت کردن|Don't panic, stay calm.
warning|avvertimento|هشدار|There's a storm warning.
flat tyre|gomma a terra|پنچری لاستیک|We had a flat tyre on the motorway.
#3|Notizie e racconti
headline|titolo (di giornale)|تیتر|Did you see the headlines today?
article|articolo|مقاله|I read an interesting article.
journalist|giornalista|روزنامه‌نگار|She's a journalist for the BBC.
reporter|reporter, cronista|خبرنگار|The reporter asked a lot of questions.
broadcast|trasmettere|پخش کردن|The match will be broadcast live.
the news|il telegiornale, le notizie|اخبار|I watch the news every evening.
rumour|voce (di corridoio)|شایعه|It's just a rumour.
scandal|scandalo|رسوایی|The scandal was in every newspaper.
celebrity|celebrità|آدم مشهور|She's a TV celebrity.
politician|politico|سیاستمدار|Politicians often make promises.
president|presidente|رئیس‌جمهور|The president gave a speech.
prime minister|primo ministro|نخست‌وزیر|The prime minister visited the city.
campaign|campagna|کارزار، کمپین|The election campaign started today.
survey|sondaggio|نظرسنجی|A survey shows that people are happier.
statistics|statistiche|آمار|The statistics are worrying.
arrest|arrestare|دستگیر کردن|The police arrested two men.
trial|processo|محاکمه|The trial will start next week.
court|tribunale|دادگاه|He has to go to court.
murder|omicidio|قتل|The murder shocked the town.
#4|Obiettivi e lavoro
ambition|ambizione|جاه‌طلبی، آرزوی بزرگ|Her ambition is to open her own business.
consultant|consulente|مشاور|We hired a consultant.
expertise|competenza|تخصص|We need your expertise.
initiative|iniziativa|ابتکار عمل|She took the initiative.
leadership|leadership, guida|رهبری|He showed great leadership.
mentor|mentore|راهنما، مربی|My first boss was a great mentor.
milestone|traguardo, tappa importante|نقطه عطف|This is a milestone for our company.
networking|fare rete, contatti professionali|شبکه‌سازی|Networking is important in this job.
productivity|produttività|بهره‌وری|Working from home increased our productivity.
resignation|dimissioni|استعفا|He handed in his resignation.
teamwork|lavoro di squadra|کار گروهی|Teamwork is the key to success.
workforce|forza lavoro|نیروی کار|Women are half of the workforce.
workplace|luogo di lavoro|محل کار|We want a safe workplace.
work-life balance|equilibrio vita-lavoro|تعادل کار و زندگی|I'm trying to find a better work-life balance.
burnout|esaurimento da lavoro|فرسودگی شغلی|Too much stress can lead to burnout.
#4|Emozioni e rapporti
devoted|devoto, dedicato|فداکار، وفادار|He's a devoted father.
heartwarming|commovente, che scalda il cuore|دلگرم‌کننده|What a heartwarming story!
insecure|insicuro|ناامن، بی‌اعتمادبه‌نفس|She feels insecure about her English.
loyalty|lealtà|وفاداری|I value loyalty in a friend.
overjoyed|felicissimo|بی‌نهایت خوشحال|We were overjoyed when the baby was born.
self-esteem|autostima|عزت نفس|Sport can improve your self-esteem.
supportive|che ti sostiene, di supporto|حامی|My family is very supportive.
clingy|appiccicoso (in una relazione)|وابسته، چسبنده|He's a bit clingy.
possessive|possessivo|انحصارطلب|She's very possessive of her boyfriend.
compatible|compatibile|سازگار|We're very compatible.
cherish|avere caro, custodire|گرامی داشتن|I cherish every moment with you.
adore|adorare|عاشق بودن، پرستیدن|I adore this song.
long-distance|a distanza|راه دور|A long-distance relationship isn't easy.
soulmate|anima gemella|نیمه گمشده، جفت روحی|I think I've found my soulmate.
apologetic|dispiaciuto, che si scusa|عذرخواه|He was very apologetic.
#4|Discutere e convincere
debatable|discutibile|قابل بحث|Whether it works is debatable.
nonetheless|tuttavia, ciononostante|با این حال|It was hard; nonetheless, we finished.
nevertheless|tuttavia, nondimeno|با وجود این|It was raining. Nevertheless, we went out.
furthermore|inoltre|علاوه بر این|Furthermore, it's very cheap.
in addition|inoltre, in aggiunta|به‌علاوه|In addition, the hotel has a gym.
consequently|di conseguenza|در نتیجه|He missed the bus and consequently was late.
therefore|quindi, perciò|بنابراین|It's late; therefore, we should go.
on the contrary|al contrario|برعکس|It's not boring. On the contrary, it's fun.
to some extent|in una certa misura|تا حدی|I agree with you to some extent.
reasonable|ragionevole|منطقی، معقول|That's a reasonable price.
rational|razionale|عقلانی|Let's try to be rational.
biased|di parte|جانب‌دارانه، مغرضانه|The article is very biased.
subjective|soggettivo|ذهنی، شخصی|Taste is subjective.
logical|logico|منطقی|It's the logical choice.
misleading|fuorviante|گمراه‌کننده|The advert is misleading.
#4|Conflitti e problemi
bully|bullo, fare il bullo|قلدر، زورگویی کردن|He was bullied at school.
corruption|corruzione|فساد|Corruption is a serious problem.
discrimination|discriminazione|تبعیض|Discrimination at work is illegal.
dispute|disputa, controversia|اختلاف، منازعه|There's a dispute between the neighbours.
inequality|disuguaglianza|نابرابری|Inequality is growing.
injustice|ingiustizia|بی‌عدالتی|They fought against injustice.
racism|razzismo|نژادپرستی|There is no place for racism here.
violence|violenza|خشونت|Violence is never the answer.
war|guerra|جنگ|Nobody wants a war.
peace|pace|صلح|We all want peace.
refugee|rifugiato|پناهنده|They welcomed many refugees.
#4|Cambiamenti e vita
adulthood|età adulta|بزرگسالی|The move to adulthood isn't easy.
lifestyle|stile di vita|سبک زندگی|She has a healthy lifestyle.
mortgage|mutuo|وام مسکن|We pay a big mortgage.
motivation|motivazione|انگیزه|I've lost my motivation.
routine|routine|روال روزانه|I need a new routine.
transition|transizione, passaggio|گذار، تغییر|The transition to a new job was hard.
relocate|trasferirsi|نقل مکان کردن|The company is relocating to Rome.
emigrate|emigrare|مهاجرت کردن|They emigrated to Canada.
retirement|pensione|بازنشستگی|He's enjoying his retirement.
life expectancy|aspettativa di vita|امید به زندگی|Life expectancy is rising.
independence|indipendenza|استقلال|Moving out gave me independence.
inherit|ereditare|ارث بردن|She inherited a house from her aunt.
legacy|eredità, lascito|میراث|His music is his legacy.
#5|Carattere e modi di fare
conscientious|coscienzioso|وظیفه‌شناس|She's a conscientious student.
down-to-earth|con i piedi per terra|واقع‌بین، خاکی|He's rich but very down-to-earth.
indecisive|indeciso|دودل، مردد|I'm so indecisive about clothes.
narrow-minded|di mentalità chiusa|کوته‌فکر|Don't be so narrow-minded.
open-minded|di mentalità aperta|روشن‌فکر، پذیرا|My grandparents are very open-minded.
#5|Emozioni forti
devastated|distrutto, sconvolto|ویران، داغان|She was devastated by the news.
ecstatic|euforico|سرمست، غرق شادی|They were ecstatic about the baby.
humiliated|umiliato|تحقیرشده|I felt humiliated.
petrified|pietrificato dalla paura|خشکش‌زده از ترس|I was petrified of the dark.
resentful|risentito|کینه‌دار، رنجیده|He's still resentful about it.
restless|irrequieto|بی‌قرار|I feel restless today.
heartfelt|sincero, sentito|صمیمانه، از ته دل|Please accept my heartfelt thanks.
#5|Rapporti e comunicazione
backstab|pugnalare alle spalle|از پشت خنجر زدن|I never thought she'd backstab me.
confide in|confidarsi con|درد دل کردن با|I confide in my sister.
get on well|andare d'accordo|با هم خوب کنار آمدن|I get on well with my in-laws.
open up|aprirsi (con qualcuno)|درد دل کردن، باز شدن|It took him time to open up.
small talk|chiacchiere di circostanza|گپ معمولی|I'm not good at small talk.
tactful|pieno di tatto|بامراعات، باملاحظه|Try to be more tactful.
#5|Sfide e risultati
accomplishment|risultato, conquista|دستاورد|Finishing the marathon was a big accomplishment.
determination|determinazione|اراده، عزم|Her determination is amazing.
endurance|resistenza|استقامت|Running needs endurance.
persevere|perseverare|پشتکار داشتن|If you persevere, you'll succeed.
willpower|forza di volontà|اراده|You need willpower to stop smoking.
pay off|ripagare, dare frutti|نتیجه دادن|All your hard work will pay off.
#6|Carattere e atteggiamenti
cynical|cinico|بدبین|She's become very cynical about politics.
earnest|serio, sincero|جدی، صادق|She's an earnest young woman.
idealistic|idealista|آرمان‌گرا|Young people are often idealistic.
temperamental|lunatico, capriccioso|دمدمی، بدقلق|The old car is a bit temperamental.
unassuming|modesto, senza pretese|فروتن، بی‌ادعا|She's talented but unassuming.
vindictive|vendicativo|کینه‌جو|Don't be so vindictive.
#6|Discorso e giudizio
contradict|contraddire|نقض کردن، ضد حرف کسی حرف زدن|Don't contradict me in public.
dubious|dubbio, discutibile|مشکوک|That sounds a bit dubious.
refute|confutare|رد کردن|He refuted the accusations.
verdict|verdetto|حکم، رأی|What's your verdict on the film?
#6|Problemi, cause ed effetti
aftermath|conseguenze, periodo successivo|پیامد، عواقب|In the aftermath of the war, life was hard.
precipitate|provocare, accelerare|تسریع کردن، باعث شدن|The crisis precipitated his resignation.
ramification|ripercussione|پیامد، انشعاب|Think about the ramifications.
repercussion|ripercussione|پیامد ناخوشایند|The decision had serious repercussions.
sustainable|sostenibile|پایدار|We need sustainable energy.
`;
