// English Together – contenuti aggiuntivi
// parole: inglese | italiano | farsi | esempio — frasi: categoria | inglese | italiano | farsi
const MORE_CATS = [{ id: 'home', icon: '🏡', name: 'Casa e famiglia', lv: 0 }, { id: 'fun', icon: '🎬', name: 'Tempo libero', lv: 1 }, { id: 'opinions', icon: '🗣️', name: 'Opinioni', lv: 2 }];
const MORE_WORDS = [
`
house|casa|خانه|They live in a big house.
home|casa (la propria)|خانه، منزل|I'm going home now.
room|stanza, camera|اتاق|My room is small but nice.
kitchen|cucina|آشپزخانه|We eat in the kitchen.
bedroom|camera da letto|اتاق خواب|The bedroom is upstairs.
bathroom|bagno|حمام، دستشویی|Where is the bathroom?
garden|giardino|باغچه، باغ|We have a small garden.
door|porta|در|Please close the door.
window|finestra|پنجره|Can you open the window?
floor|pavimento / piano|کف / طبقه|The keys are on the floor.
wall|muro, parete|دیوار|There is a clock on the wall.
table|tavolo|میز|Dinner is on the table.
chair|sedia|صندلی|Take a chair and sit down.
bed|letto|تخت|I go to bed at eleven.
key|chiave|کلید|I can't find my key.
family|famiglia|خانواده|My family is very big.
parents|genitori|والدین|My parents live in Rome.
mother|madre|مادر|My mother is a teacher.
father|padre|پدر|My father loves football.
brother|fratello|برادر|My brother is older than me.
sister|sorella|خواهر|Her sister lives in London.
husband|marito|شوهر|Her husband is very kind.
wife|moglie|همسر (زن)|His wife works in a bank.
child|bambino, figlio|بچه، کودک|The child is sleeping.
children|bambini, figli|بچه‌ها|They have two children.
son|figlio|پسر (فرزند)|Their son is five years old.
daughter|figlia|دختر (فرزند)|My daughter likes painting.
friend|amico|دوست|She is my best friend.
boyfriend|fidanzato|دوست پسر|Her boyfriend is from Spain.
girlfriend|fidanzata|دوست دختر|My girlfriend speaks three languages.
people|persone|مردم، آدم‌ها|There are many people here.
man|uomo|مرد|That man is my uncle.
woman|donna|زن|The woman at the desk is very helpful.
baby|neonato|نوزاد|The baby is crying.
name|nome|اسم، نام|What's your name?
age|età|سن|What age is your sister?
birthday|compleanno|تولد|Happy birthday!
food|cibo|غذا|The food here is great.
water|acqua|آب|Can I have some water, please?
bread|pane|نان|We need some bread.
milk|latte|شیر|I drink milk every morning.
coffee|caffè|قهوه|Do you want a coffee?
tea|tè|چای|I prefer tea with lemon.
meat|carne|گوشت|I don't eat meat.
fish|pesce|ماهی|We had fish for dinner.
chicken|pollo|مرغ|The chicken is delicious.
rice|riso|برنج|Rice is very popular in Iran.
egg|uovo|تخم‌مرغ|I'd like an egg for breakfast.
fruit|frutta|میوه|Eat more fruit.
apple|mela|سیب|An apple a day keeps the doctor away.
vegetables|verdure|سبزیجات|Vegetables are good for you.
cheese|formaggio|پنیر|Italian cheese is the best.
sugar|zucchero|شکر|No sugar, thanks.
salt|sale|نمک|Can you pass the salt?
breakfast|colazione|صبحانه|What do you have for breakfast?
lunch|pranzo|ناهار|Let's have lunch together.
dinner|cena|شام|Dinner is ready!
meal|pasto|وعده غذایی|That was a great meal.
glass|bicchiere / vetro|لیوان / شیشه|A glass of water, please.
cup|tazza|فنجان|Would you like a cup of tea?
plate|piatto|بشقاب|Put the plate on the table.
cook|cucinare|آشپزی کردن|I love to cook for my friends.
eat|mangiare|خوردن|Let's eat something.
drink|bere|نوشیدن|You should drink more water.
buy|comprare|خریدن|I want to buy a new phone.
sell|vendere|فروختن|They sell fresh bread.
shop|negozio|مغازه|The shop closes at eight.
money|soldi|پول|I don't have much money.
price|prezzo|قیمت|What's the price of this?
cost|costare|قیمت داشتن|How much does it cost?
clothes|vestiti|لباس‌ها|I need new clothes.
shirt|camicia|پیراهن|That's a nice shirt.
shoes|scarpe|کفش|These shoes are too small.
dress|vestito (da donna)|پیراهن زنانه|She wore a red dress.
coat|cappotto|کت، پالتو|Take your coat, it's cold.
bag|borsa|کیف|My bag is very heavy.
size|taglia, misura|سایز، اندازه|What size are you?
city|città|شهر|Milan is a big city.
town|cittadina|شهرک، شهر کوچک|I grew up in a small town.
village|villaggio, paese|روستا|My grandparents live in a village.
country|paese, nazione / campagna|کشور / روستا|Which country are you from?
street|strada, via|خیابان|I live on this street.
road|strada|جاده، خیابان|The road is closed.
bridge|ponte|پل|Let's walk across the bridge.
station|stazione|ایستگاه|The station is near here.
airport|aeroporto|فرودگاه|We need to be at the airport by six.
hotel|albergo|هتل|Our hotel is near the beach.
hospital|ospedale|بیمارستان|He's in hospital.
school|scuola|مدرسه|The children are at school.
office|ufficio|دفتر کار|I work in an office.
bank|banca|بانک|The bank opens at nine.
park|parco|پارک|Let's go to the park.
beach|spiaggia|ساحل|We spent the day at the beach.
sea|mare|دریا|The sea is beautiful today.
mountain|montagna|کوه|We climbed a mountain.
river|fiume|رودخانه|The river is very long.
car|macchina|ماشین|My car is red.
bus|autobus|اتوبوس|I take the bus to work.
train|treno|قطار|The train is late again.
plane|aereo|هواپیما|The plane leaves at noon.
bike|bicicletta|دوچرخه|I go to work by bike.
ticket|biglietto|بلیت|I bought two tickets.
map|mappa|نقشه|Do you have a map?
left|sinistra|چپ|Turn left at the corner.
right|destra / giusto|راست / درست|Turn right after the bank.
straight|dritto|مستقیم|Go straight on.
near|vicino|نزدیک|Is there a bank near here?
far|lontano|دور|Is it far from here?
here|qui|اینجا|Come here, please.
there|lì|آنجا|Put it over there.
inside|dentro|داخل|Let's go inside.
outside|fuori|بیرون|The children are playing outside.
upstairs|al piano di sopra|طبقه بالا|My office is upstairs.
day|giorno|روز|Have a nice day!
week|settimana|هفته|I'll see you next week.
month|mese|ماه|We're moving next month.
year|anno|سال|Happy new year!
today|oggi|امروز|What are you doing today?
tomorrow|domani|فردا|See you tomorrow.
yesterday|ieri|دیروز|I saw her yesterday.
morning|mattina|صبح|Good morning!
afternoon|pomeriggio|بعد از ظهر|I'm free this afternoon.
evening|sera|عصر، شب|We met in the evening.
night|notte|شب|Good night!
weekend|fine settimana|آخر هفته|What did you do at the weekend?
hour|ora|ساعت (مدت)|The film is two hours long.
minute|minuto|دقیقه|Wait a minute!
time|tempo / ora / volta|زمان / بار|What time is it?
soon|presto, a breve|به زودی|See you soon!
now|adesso|الان|I'm busy now.
later|più tardi|بعداً|Call me later.
always|sempre|همیشه|She's always happy.
again|di nuovo|دوباره|Can you say that again?
also|anche|همچنین|I also speak French.
too|anche / troppo|هم / خیلی زیاد|It's too hot today.
very|molto|خیلی|Thank you very much.
really|davvero|واقعاً|I really like it.
only|solo|فقط|I only have five euros.
just|appena / solo|تازه / فقط|I've just arrived.
big|grande|بزرگ|That's a big dog.
small|piccolo|کوچک|The room is very small.
long|lungo|بلند، طولانی|It's a long story.
short|corto, basso|کوتاه|My hair is short.
tall|alto|قدبلند|He's very tall.
old|vecchio|پیر، قدیمی|This is an old building.
young|giovane|جوان|She's too young to drive.
new|nuovo|نو، جدید|I like your new car.
good|buono, bravo|خوب|That's a good idea.
bad|cattivo, brutto|بد|The weather is bad today.
better|meglio, migliore|بهتر|I feel better today.
best|il migliore|بهترین|You are my best friend.
beautiful|bello|زیبا|What a beautiful day!
ugly|brutto|زشت|That building is ugly.
happy|felice|خوشحال|I'm so happy for you.
sad|triste|غمگین|Why are you sad?
hot|caldo|داغ، گرم|It's very hot today.
cold|freddo|سرد|The water is cold.
warm|caldo, tiepido|گرم|Wear something warm.
fast|veloce|سریع|He drives too fast.
slow|lento|کند، آهسته|The internet is slow today.
rich|ricco|ثروتمند|He's rich but not happy.
poor|povero|فقیر|Many people are poor.
full|pieno|پر|The bus is full.
empty|vuoto|خالی|The fridge is empty.
clean|pulito|تمیز|The kitchen is clean.
dirty|sporco|کثیف|Your shoes are dirty.
open|aperto / aprire|باز / باز کردن|Is the shop open?
closed|chiuso|بسته|The museum is closed on Mondays.
difficult|difficile|سخت، دشوار|This exercise is difficult.
important|importante|مهم|This is very important.
different|diverso|متفاوت|We are very different.
same|stesso|همان، یکسان|We have the same phone.
favourite|preferito|مورد علاقه|What's your favourite film?
delicious|delizioso|خوشمزه|This cake is delicious.
dangerous|pericoloso|خطرناک|It's dangerous to swim here.
safe|sicuro|امن|Is this area safe at night?
sick|malato|بیمار|I feel sick.
healthy|sano|سالم|She eats healthy food.
head|testa|سر|I have a headache, my head hurts.
hand|mano|دست|Give me your hand.
eye|occhio|چشم|She has blue eyes, and her left eye is bigger.
hair|capelli|مو|She has long hair.
back|schiena / indietro|کمر / عقب|My back hurts.
doctor|medico|پزشک، دکتر|You should see a doctor.
go|andare|رفتن|Let's go!
come|venire|آمدن|Come with me.
see|vedere|دیدن|I can't see anything.
look|guardare|نگاه کردن|Look at this!
watch|guardare (tv, film)|تماشا کردن|We watch a film every Friday.
listen|ascoltare|گوش دادن|Listen to me, please.
hear|sentire|شنیدن|Can you hear me?
speak|parlare (una lingua)|صحبت کردن|Do you speak English?
talk|parlare, chiacchierare|حرف زدن|We need to talk.
say|dire|گفتن|What did you say?
tell|raccontare, dire a|گفتن به، تعریف کردن|Tell me the truth.
read|leggere|خواندن|I read before bed.
write|scrivere|نوشتن|Write your name here.
know|sapere, conoscere|دانستن، شناختن|I don't know.
think|pensare|فکر کردن|I think you're right.
want|volere|خواستن|I want to go home.
need|avere bisogno|نیاز داشتن|I need help.
like|piacere|دوست داشتن|I like chocolate.
love|amare|عاشق بودن، دوست داشتن|I love you.
hate|odiare|متنفر بودن|I hate waiting.
feel|sentirsi|احساس کردن|How do you feel?
give|dare|دادن|Give me a minute.
get|ottenere, prendere|گرفتن، به دست آوردن|Where can I get a taxi?
make|fare, creare|ساختن، درست کردن|Let's make a cake.
do|fare|انجام دادن|What do you do?
work|lavorare|کار کردن|I work from home.
study|studiare|درس خواندن|I study English every day.
play|giocare / suonare|بازی کردن / نواختن|Do you play the guitar?
sleep|dormire|خوابیدن|I didn't sleep well.
live|vivere, abitare|زندگی کردن|Where do you live?
stay|restare|ماندن|Stay here, I'll be back.
walk|camminare|راه رفتن|I walk to work.
run|correre|دویدن|I run every morning.
drive|guidare|رانندگی کردن|Can you drive?
travel|viaggiare|سفر کردن|I love to travel.
fly|volare|پرواز کردن|We fly to Tehran tomorrow.
swim|nuotare|شنا کردن|Can you swim?
dance|ballare|رقصیدن|Let's dance!
sing|cantare|آواز خواندن|She loves to sing.
open the window|aprire la finestra|پنجره را باز کردن|Can you open the window, please?
close|chiudere|بستن|Close your eyes.
start|iniziare|شروع کردن|The film starts at nine.
finish|finire|تمام کردن|I need to finish this today.
stop|fermare, smettere|متوقف کردن، دست کشیدن|Stop talking, please.
help|aiutare|کمک کردن|Can you help me?
call|chiamare|زنگ زدن، صدا زدن|I'll call you later.
send|mandare|فرستادن|Send me a message.
find|trovare|پیدا کردن|I can't find my phone.
win|vincere|بردن|We won the match!
use|usare|استفاده کردن|Can I use your phone?
put|mettere|گذاشتن|Put it on the table.
sit|sedersi|نشستن|Please sit down.
stand|stare in piedi|ایستادن|Stand up, please.
wear|indossare|پوشیدن|What should I wear?
wash|lavare|شستن|Wash your hands.
clean the house|pulire la casa|خانه را تمیز کردن|I clean the house on Saturdays.
smile|sorridere|لبخند زدن|You have a beautiful smile.
laugh|ridere|خندیدن|He always makes me laugh.
cry|piangere|گریه کردن|Don't cry.
kiss|bacio, baciare|بوسه، بوسیدن|Give me a kiss.
agree|essere d'accordo|موافق بودن|I agree with you.
believe|credere|باور کردن|I don't believe it!
happen|succedere|اتفاق افتادن|What happened?
move|muovere, traslocare|حرکت کردن، اسباب‌کشی کردن|We move to a new flat next month.
weather forecast|previsioni del tempo|پیش‌بینی هوا|The weather forecast says rain.
rain|pioggia, piovere|باران|I love the sound of rain.
snow|neve|برف|Look, it's snow!
sun|sole|خورشید|The sun is shining.
wind|vento|باد|The wind is very strong.
sky|cielo|آسمان|The sky is blue.
dog|cane|سگ|I have a dog.
cat|gatto|گربه|The cat is sleeping.
animal|animale|حیوان|What's your favourite animal?
phone|telefono|تلفن|My phone is dead.
computer|computer|کامپیوتر|I work on the computer all day.
message|messaggio|پیام|I got your message.
picture|foto, quadro|عکس، تصویر|Can I take a picture?
music|musica|موسیقی|What music do you like?
film|film|فیلم|Let's watch a film.
book a table|prenotare un tavolo|میز رزرو کردن|Let's book a table for two.
game|gioco, partita|بازی|Do you want to play a game?
party|festa|مهمانی|Are you coming to the party?
gift|regalo|هدیه|Thank you for the gift.
question|domanda|سؤال|Can I ask a question?
problem|problema|مشکل|No problem!
idea|idea|ایده، فکر|That's a great idea.
word|parola|کلمه|What does this word mean?
language|lingua|زبان|English is an international language.
story|storia|داستان|Tell me a story.
thing|cosa|چیز|I have many things to do.
place|posto, luogo|جا، مکان|This is my favourite place.
way|modo / strada|راه / روش|Is this the way to the station?
life|vita|زندگی|Life is beautiful.
world|mondo|دنیا، جهان|I want to travel around the world.
everyone|tutti|همه|Everyone is here.
someone|qualcuno|کسی|Someone is at the door.
nothing|niente|هیچ چیز|There's nothing in the fridge.
something|qualcosa|چیزی|I want to tell you something.
everything|tutto|همه چیز|Everything is fine.
nobody|nessuno|هیچ کس|Nobody knows the answer.
many|molti|خیلی (قابل شمارش)|I have many friends.
much|molto|خیلی (غیرقابل شمارش)|Thank you so much.
a lot of|tanto, molti|مقدار زیادی|She has a lot of books.
few|pochi|تعداد کمی|Few people came.
little|poco / piccolo|کمی / کوچک|I speak a little English.
every|ogni|هر|I run every day.
before|prima|قبل از|Wash your hands before dinner.
after|dopo|بعد از|Let's meet after work.
during|durante|در طول|Don't talk during the film.
with|con|با|Come with me.
without|senza|بدون|I can't live without coffee.
about|riguardo a / circa|درباره / حدود|What is the film about?
but|ma|اما|I like it, but it's expensive.
or|o|یا|Tea or coffee?
if|se|اگر|Call me if you need help.
when|quando|وقتی، کی|When is your birthday?
where|dove|کجا|Where are you?
why|perché (domanda)|چرا|Why are you laughing?
how|come|چطور|How are you?
which|quale|کدام|Which one do you want?
`,
`
accept|accettare|پذیرفتن|I accept your apology.
accident|incidente|تصادف، حادثه|There was an accident on the motorway.
add|aggiungere|اضافه کردن|Add some salt.
advertise|pubblicizzare|تبلیغ کردن|They advertise on TV.
allow|permettere|اجازه دادن|My parents didn't allow me to go.
alone|da solo|تنها|I live alone.
amount|quantità|مقدار|A small amount of sugar.
ancient|antico|باستانی|Rome is an ancient city.
announce|annunciare|اعلام کردن|They will announce the winner tonight.
anxious|ansioso|مضطرب|I feel anxious before exams.
apartment|appartamento|آپارتمان|Our apartment is on the third floor.
appear|apparire, sembrare|ظاهر شدن، به نظر رسیدن|A message will appear on the screen.
area|zona|منطقه|This area is very quiet.
arrange|organizzare|ترتیب دادن|Let's arrange a meeting.
attend|frequentare, partecipare|شرکت کردن، حضور یافتن|I attend English classes.
attractive|attraente|جذاب|She's very attractive.
average|medio, media|متوسط، میانگین|He's of average height.
background|sfondo, provenienza|پیشینه، پس‌زمینه|We come from different backgrounds.
basic|di base|پایه‌ای، ساده|I have basic computer skills.
believe in|credere in|اعتقاد داشتن به|I believe in you.
boring|noioso|خسته‌کننده|The film was boring.
brain|cervello|مغز|Use your brain!
break|rompere / pausa|شکستن / استراحت|Let's take a break.
breath|respiro|نفس|Take a deep breath.
calm|calmo|آرام|Stay calm.
celebrate|festeggiare|جشن گرفتن|Let's celebrate!
chance|possibilità, occasione|شانس، فرصت|Give me a chance.
cheerful|allegro|شاد، سرحال|She's always cheerful.
choice|scelta|انتخاب|You made the right choice.
climate|clima|آب و هوا، اقلیم|The climate is changing.
comfortable|comodo|راحت|This sofa is very comfortable.
common|comune|رایج، مشترک|It's a common mistake.
compare|confrontare|مقایسه کردن|Don't compare yourself to others.
competition|gara, concorrenza|مسابقه، رقابت|She won the competition.
condition|condizione|شرط، وضعیت|The car is in good condition.
connect|collegare|وصل کردن|Connect the phone to the computer.
continue|continuare|ادامه دادن|Please continue.
conversation|conversazione|گفتگو|We had a long conversation.
correct|corretto, correggere|درست / تصحیح کردن|That's correct!
couple|coppia|زوج|They're a lovely couple.
create|creare|ایجاد کردن|She creates beautiful things.
culture|cultura|فرهنگ|I love Persian culture.
customer|cliente|مشتری|The customer is always right.
damage|danno, danneggiare|آسیب، خسارت|The storm caused a lot of damage.
dark|buio, scuro|تاریک|It gets dark early in winter.
decide|decidere|تصمیم گرفتن|I can't decide.
decision|decisione|تصمیم|It was a difficult decision.
deep|profondo|عمیق|The lake is very deep.
degree|laurea / grado|مدرک دانشگاهی / درجه|She has a degree in law.
describe|descrivere|توصیف کردن|Can you describe him?
design|progettare, design|طراحی|I love the design of this room.
destroy|distruggere|نابود کردن|The fire destroyed the house.
develop|sviluppare|توسعه دادن، رشد کردن|We need to develop new skills.
difference|differenza|تفاوت|What's the difference?
direction|direzione|جهت، مسیر|We went in the wrong direction.
discover|scoprire|کشف کردن|I discovered a great restaurant.
discuss|discutere|بحث کردن، گفتگو کردن|Let's discuss it tomorrow.
disease|malattia|بیماری|It's a rare disease.
divorced|divorziato|طلاق گرفته|My parents are divorced.
download|scaricare|دانلود کردن|Download the app.
dream|sogno, sognare|رویا، خواب دیدن|I had a strange dream.
duty|dovere|وظیفه|It's my duty to help.
earn|guadagnare|درآمد داشتن|How much do you earn?
education|istruzione|آموزش، تحصیلات|Education is very important.
effort|sforzo|تلاش|Thank you for your effort.
elderly|anziano|سالمند|We should help elderly people.
emotion|emozione|احساس|She doesn't show her emotions.
employee|dipendente|کارمند|The company has fifty employees.
energy|energia|انرژی|I have no energy today.
environment|ambiente|محیط زیست، محیط|We must protect the environment.
equipment|attrezzatura|تجهیزات|The gym has new equipment.
especially|specialmente|مخصوصاً|I love fruit, especially apples.
event|evento|رویداد|It was a great event.
exactly|esattamente|دقیقاً|That's exactly what I mean.
exam|esame|امتحان|I passed the exam!
excited|emozionato, entusiasta|هیجان‌زده|I'm so excited about the trip.
exciting|emozionante|هیجان‌انگیز|What an exciting game!
exercise|esercizio, fare esercizio|ورزش، تمرین|I exercise three times a week.
experience|esperienza|تجربه|It was an amazing experience.
explore|esplorare|کاوش کردن|Let's explore the city.
famous|famoso|مشهور|He's a famous actor.
fashion|moda|مد|She works in fashion.
fear|paura|ترس|I have a fear of flying.
feeling|sensazione, sentimento|احساس|I have a good feeling about this.
fill|riempire|پر کردن|Fill the glass with water.
final|finale|نهایی|This is my final answer.
fit|stare bene (di misura) / in forma|اندازه بودن / رو فرم|These jeans don't fit me.
fix|riparare|تعمیر کردن|Can you fix my bike?
flat|appartamento / piatto|آپارتمان / صاف|I share a flat with two friends.
follow|seguire|دنبال کردن|Follow me.
foreign|straniero|خارجی|I love learning foreign languages.
forgive|perdonare|بخشیدن|Please forgive me.
fridge|frigorifero|یخچال|Put the milk in the fridge.
friendly|amichevole, simpatico|صمیمی، مهربان|The people here are very friendly.
frightening|spaventoso|ترسناک|It was a frightening experience.
fun|divertimento, divertente|سرگرمی، خوش|Have fun!
funny|divertente, buffo|خنده‌دار|He's really funny.
future|futuro|آینده|What are your plans for the future?
generous|generoso|سخاوتمند|She's very generous.
goal|obiettivo / gol|هدف / گل|What's your goal this year?
government|governo|دولت|The government made a new law.
guess|indovinare|حدس زدن|Guess what happened!
guest|ospite|مهمان|We have guests tonight.
habit|abitudine|عادت|Smoking is a bad habit.
heavy|pesante|سنگین|This box is heavy.
hide|nascondere|پنهان کردن|Where did you hide the gift?
history|storia (materia)|تاریخ|I love history.
honest|onesto|صادق|Be honest with me.
hurt|fare male, ferire|درد کردن، آسیب زدن|My leg hurts.
ill|malato|بیمار|She's been ill all week.
imagine|immaginare|تصور کردن|Imagine living by the sea.
include|includere|شامل شدن|Breakfast is included.
information|informazioni|اطلاعات|I need more information.
injured|ferito|مجروح|Two people were injured.
interested|interessato|علاقه‌مند|I'm interested in art.
interesting|interessante|جالب|That's an interesting idea.
invite|invitare|دعوت کردن|We invited them to dinner.
jealous|geloso|حسود|Don't be jealous.
join|unirsi, iscriversi|پیوستن، عضو شدن|Do you want to join us?
joke|barzelletta, scherzo|شوخی، جوک|It was just a joke.
keep|tenere, continuare|نگه داشتن|Keep the change.
kind|gentile / tipo|مهربان / نوع|That's very kind of you.
knowledge|conoscenza|دانش|Knowledge is power.
law|legge|قانون|It's against the law.
lazy|pigro|تنبل|Don't be lazy!
lie|mentire, bugia / sdraiarsi|دروغ گفتن / دراز کشیدن|Don't lie to me.
light|luce / leggero|نور / سبک|Turn on the light.
lonely|solo (che si sente solo)|تنها، دلتنگ|I feel lonely without you.
luck|fortuna|شانس|Good luck!
lucky|fortunato|خوش‌شانس|You're so lucky!
married|sposato|متاهل|Are you married?
marry|sposare|ازدواج کردن|Will you marry me?
mean|significare / cattivo|معنی دادن / بدجنس|What does it mean?
medicine|medicina|دارو|Take this medicine twice a day.
memory|memoria, ricordo|حافظه، خاطره|I have a terrible memory.
mind|mente / dispiacere|ذهن / اهمیت دادن|Do you mind if I sit here?
modern|moderno|مدرن|It's a modern building.
mood|umore|حال، روحیه|I'm in a good mood today.
nature|natura|طبیعت|I love being in nature.
necessary|necessario|ضروری|Is it necessary?
noise|rumore|سر و صدا|Stop making noise!
normal|normale|عادی|It's normal to feel nervous.
offer|offrire, offerta|پیشنهاد دادن، پیشنهاد|Thanks for the offer.
order|ordinare, ordine|سفارش دادن، سفارش|Are you ready to order?
organise|organizzare|سازماندهی کردن|She organised the party.
pain|dolore|درد|I have a pain in my back.
pass|superare / passare|قبول شدن / رد کردن|I hope I pass the test.
patient|paziente|صبور / بیمار|Be patient.
perfect|perfetto|کامل، عالی|Your English is perfect!
permission|permesso|اجازه|You need permission to enter.
personality|personalità|شخصیت|She has a great personality.
plan|piano, pianificare|برنامه، برنامه‌ریزی کردن|What's the plan?
pleased|contento|خوشنود|I'm pleased to meet you.
polite|educato|مؤدب|Be polite to your teacher.
popular|popolare|محبوب|This song is very popular.
possible|possibile|ممکن|Is it possible?
practise|esercitarsi|تمرین کردن|I practise English every day.
prefer|preferire|ترجیح دادن|I prefer tea.
prepare|preparare|آماده کردن|I need to prepare dinner.
present|regalo / presente|هدیه / حال|This present is for you.
pressure|pressione|فشار|I work well under pressure.
probably|probabilmente|احتمالاً|It will probably rain.
promise|promettere, promessa|قول دادن، قول|I promise I'll call you.
protect|proteggere|محافظت کردن|Wear a hat to protect your face.
public|pubblico|عمومی|Use public transport.
quality|qualità|کیفیت|The quality is excellent.
quite|piuttosto|نسبتاً|It's quite cold today.
rather|piuttosto|ترجیحاً، نسبتاً|I'd rather stay home.
reach|raggiungere|رسیدن به|We reached the top.
reason|motivo|دلیل|What's the reason?
receive|ricevere|دریافت کردن|Did you receive my email?
recently|recentemente|اخیراً|I've been busy recently.
recipe|ricetta|دستور پخت|Can I have the recipe?
recommend|consigliare|توصیه کردن|Can you recommend a good restaurant?
relationship|relazione|رابطه|We have a great relationship.
relax|rilassarsi|استراحت کردن|Sit down and relax.
repeat|ripetere|تکرار کردن|Can you repeat that, please?
reply|rispondere|پاسخ دادن|Please reply to my message.
rest|riposo, riposare|استراحت|You need some rest.
result|risultato|نتیجه|The results are good.
return|ritornare, restituire|برگشتن، پس دادن|When do you return?
rude|maleducato|بی‌ادب|Don't be rude.
rule|regola|قانون، قاعده|Those are the rules.
safety|sicurezza|ایمنی|Safety first!
salary|stipendio|حقوق|The salary is good.
scared|spaventato|ترسیده|I'm scared of spiders.
search|cercare, ricerca|جستجو کردن|I searched everywhere.
secret|segreto|راز|Can you keep a secret?
serious|serio|جدی|Are you serious?
shy|timido|خجالتی|He's very shy.
silly|sciocco|احمقانه|Don't be silly.
similar|simile|مشابه|Our ideas are similar.
simple|semplice|ساده|It's very simple.
situation|situazione|موقعیت|It's a difficult situation.
smell|odore, annusare|بو، بو کردن|It smells good!
solve|risolvere|حل کردن|We solved the problem.
special|speciale|ویژه، خاص|Today is a special day.
spicy|piccante|تند|I love spicy food.
strange|strano|عجیب|That's strange.
stress|stress|استرس|Too much stress is bad for you.
strong|forte|قوی|He's very strong.
successful|di successo|موفق|She's a successful businesswoman.
surprise|sorpresa|سورپرایز، تعجب|What a nice surprise!
surprised|sorpreso|متعجب|I was surprised to see him.
taste|sapore, assaggiare|مزه، چشیدن|It tastes great.
terrible|terribile|وحشتناک|The food was terrible.
thick|spesso|ضخیم|The walls are very thick.
thin|sottile, magro|نازک، لاغر|She's tall and thin.
throw|lanciare, buttare|پرتاب کردن|Don't throw it away.
tidy|ordinato, riordinare|مرتب|Your room is very tidy.
tip|mancia / consiglio|انعام / نکته|Here's a tip for you.
traffic|traffico|ترافیک|There's a lot of traffic today.
trip|viaggio, gita|سفر|How was your trip?
trouble|guaio, difficoltà|دردسر، مشکل|I'm in trouble.
trust|fidarsi, fiducia|اعتماد کردن، اعتماد|I trust you.
truth|verità|حقیقت|Tell me the truth.
useful|utile|مفید|This app is very useful.
useless|inutile|بی‌فایده|This old phone is useless.
visit|visitare, visita|دیدن کردن، بازدید|Come and visit us.
voice|voce|صدا|She has a beautiful voice.
warn|avvertire|هشدار دادن|I warned you!
waste|sprecare, spreco|هدر دادن|Don't waste time.
weak|debole|ضعیف|I feel weak today.
wedding|matrimonio (cerimonia)|عروسی|We're going to a wedding.
weight|peso|وزن|I've lost some weight.
wonderful|meraviglioso|فوق‌العاده|What a wonderful idea!
worse|peggio, peggiore|بدتر|The weather is getting worse.
worst|il peggiore|بدترین|It was the worst day of my life.
`,
`
ability|capacità|توانایی|She has the ability to stay calm.
absolutely|assolutamente|کاملاً|You're absolutely right.
access|accesso|دسترسی|I don't have access to the file.
according to|secondo|بر اساس، طبق|According to the news, it will rain.
account|conto, account|حساب|I opened a bank account.
achievement|risultato, traguardo|دستاورد|Learning English is a great achievement.
admire|ammirare|تحسین کردن|I admire your courage.
advantage|vantaggio|مزیت|What are the advantages of living abroad?
afterwards|dopo, in seguito|بعداً، پس از آن|We had dinner and afterwards we went for a walk.
aim|obiettivo, mirare|هدف، قصد داشتن|Our aim is to finish by Friday.
alternative|alternativa|جایگزین|Is there an alternative?
amazed|stupito|شگفت‌زده|I was amazed by the view.
announcement|annuncio|اعلامیه|Listen to the announcement.
apparent|evidente|آشکار|For no apparent reason.
appreciate|apprezzare|قدردانی کردن|I really appreciate your help.
argument|litigio / argomento|دعوا / استدلال|We had an argument last night.
arrangement|accordo, sistemazione|ترتیب، قرار|We have a special arrangement.
attitude|atteggiamento|نگرش|She has a positive attitude.
attract|attirare|جذب کردن|The city attracts many tourists.
audience|pubblico|تماشاگران، مخاطبان|The audience loved the show.
author|autore|نویسنده|Who is the author of this book?
behaviour|comportamento|رفتار|His behaviour was strange.
belief|convinzione, credenza|باور، عقیده|It's a common belief.
beyond|oltre|فراتر از|It's beyond my control.
brief|breve|کوتاه، مختصر|Keep it brief.
budget|budget, bilancio|بودجه|We're on a tight budget.
calculate|calcolare|محاسبه کردن|Let me calculate the total.
capable|capace|توانا|She's capable of great things.
cause|causa, causare|علت، باعث شدن|What caused the problem?
certain|certo|مطمئن، معین|Are you certain?
character|carattere, personaggio|شخصیت|She has a strong character.
charge|addebitare, carica|هزینه گرفتن، شارژ|They charge ten euros for delivery.
cheat on|tradire|خیانت کردن|He would never cheat on her.
claim back|farsi rimborsare|پس گرفتن|You can claim back the tax.
community|comunità|جامعه، اجتماع|We have a strong community here.
compromise|compromesso|سازش، مصالحه|Every relationship needs compromise.
confused|confuso|گیج|I'm a bit confused.
connection|collegamento, legame|ارتباط|We have a special connection.
consequence|conseguenza|پیامد|Every choice has consequences.
contact|contatto, contattare|تماس، تماس گرفتن|Keep in contact!
contain|contenere|شامل بودن|This drink contains sugar.
contract|contratto|قرارداد|Read the contract carefully.
contribute|contribuire|کمک کردن، سهم داشتن|Everyone contributed to the gift.
control|controllo, controllare|کنترل|Stay in control.
convenient|comodo, conveniente|مناسب، راحت|Is Monday convenient for you?
cope|farcela|کنار آمدن|I can't cope anymore.
count on|contare su|روی کسی حساب کردن|You can count on me.
courage|coraggio|شجاعت|It takes courage to say sorry.
crazy|pazzo|دیوانه|You're crazy!
crowd|folla|جمعیت|There was a huge crowd.
curious|curioso|کنجکاو|I'm curious about your culture.
dare|osare|جرأت کردن|How dare you!
deliver|consegnare|تحویل دادن|They deliver pizza until midnight.
demand|richiesta, esigere|تقاضا، خواستن|There's a high demand for nurses.
depend on|dipendere da|بستگی داشتن به|It depends on the weather.
depressed|depresso|افسرده|She felt depressed after the news.
determined|determinato|مصمم|I'm determined to learn English.
disagree|non essere d'accordo|مخالف بودن|I disagree with you.
disappear|scomparire|ناپدید شدن|My keys disappeared.
disappointing|deludente|ناامیدکننده|The result was disappointing.
distance|distanza|فاصله|A long-distance relationship is hard.
disturb|disturbare|مزاحم شدن|Sorry to disturb you.
doubt|dubbio, dubitare|شک، شک داشتن|I doubt it.
drop|far cadere, calo|انداختن، افتادن|I dropped my phone.
economy|economia|اقتصاد|The economy is growing.
effect|effetto|اثر|It had a positive effect.
effective|efficace|مؤثر|This method is very effective.
emergency|emergenza|اورژانس، وضعیت اضطراری|Call me in an emergency.
employ|assumere, impiegare|استخدام کردن|The company employs 200 people.
engaged|fidanzato (ufficialmente)|نامزد|We got engaged last year.
entertainment|intrattenimento|سرگرمی|What do you do for entertainment?
entire|intero|تمام، کل|I spent the entire day in bed.
escape|fuggire|فرار کردن|They escaped through the window.
exchange|scambio, scambiare|تبادل، عوض کردن|Let's exchange numbers.
excuse|scusa|بهانه|That's not an excuse.
exhausted|esausto|خسته و کوفته|I'm exhausted after the trip.
experiment|esperimento|آزمایش|It was just an experiment.
expert|esperto|متخصص|She's an expert in marketing.
express|esprimere|بیان کردن|It's hard to express my feelings in English.
extremely|estremamente|فوق‌العاده، بی‌نهایت|It's extremely hot today.
fault|colpa|تقصیر|It's not your fault.
fear of|paura di|ترس از|My fear of flying is getting better.
fee|tariffa, quota|هزینه، کارمزد|There's a small fee.
flexible|flessibile|انعطاف‌پذیر|My hours are flexible.
focus|concentrarsi|تمرکز کردن|I can't focus today.
force|costringere, forza|مجبور کردن، نیرو|Don't force yourself.
former|ex, precedente|سابق|He's my former boss.
fortunately|fortunatamente|خوشبختانه|Fortunately, nobody was hurt.
freedom|libertà|آزادی|I love the freedom of travelling.
frustrated|frustrato|کلافه، ناکام|I get frustrated when I can't find the words.
gain|guadagnare, ottenere|به دست آوردن|I gained a lot of experience.
generation|generazione|نسل|My generation grew up with the internet.
get used to|abituarsi a|عادت کردن به|I can't get used to the cold.
gradually|gradualmente|به تدریج|Your English will improve gradually.
guilty|colpevole|مقصر، گناهکار|I feel guilty about it.
harm|danno, nuocere|آسیب|It won't do any harm.
hate it when|odiare quando|متنفر بودن وقتی|I hate it when you're late.
ignore|ignorare|نادیده گرفتن|Don't ignore me.
immediately|immediatamente|فوراً|Call me immediately.
impatient|impaziente|بی‌حوصله، بی‌صبر|Don't be so impatient.
impression|impressione|برداشت|She made a good impression.
independent|indipendente|مستقل|She's very independent.
influence|influenza, influenzare|تأثیر، تحت تأثیر قرار دادن|My mother had a big influence on me.
intend|intendere, avere intenzione|قصد داشتن|I intend to finish it today.
introduce|presentare|معرفی کردن|Let me introduce my girlfriend.
invent|inventare|اختراع کردن|Who invented the phone?
involve|coinvolgere, comportare|درگیر کردن، شامل شدن|The job involves a lot of travel.
judge|giudicare|قضاوت کردن|Don't judge people too quickly.
lack|mancanza|کمبود|There's a lack of money.
lead|guidare, condurre|هدایت کردن|She will lead the team.
limit|limite|حد، محدودیت|There's a time limit.
local|locale|محلی|Let's try the local food.
loyal|leale|وفادار|Dogs are very loyal.
mad|arrabbiato / pazzo|عصبانی / دیوانه|Are you mad at me?
manage to|riuscire a|موفق شدن به|I managed to finish on time.
mature|maturo|بالغ، پخته|She's very mature for her age.
mood swings|sbalzi d'umore|نوسانات خلقی|Stress gives me mood swings.
nearly|quasi|تقریباً|I nearly forgot!
necessarily|necessariamente|لزوماً|That's not necessarily true.
notice|notare, avviso|متوجه شدن، اطلاعیه|Did you notice anything strange?
obviously|ovviamente|مسلماً|Obviously, I said yes.
occasionally|ogni tanto|گاهی اوقات|I occasionally eat meat.
offend|offendere|دلخور کردن|I didn't mean to offend you.
opinion|opinione|نظر|In my opinion, it's too expensive.
originally|originariamente|در اصل|I'm originally from Iran.
patience|pazienza|صبر|Learning a language takes patience.
perform|esibirsi, eseguire|اجرا کردن|The band performed live.
permanent|permanente|دائمی|Is it a permanent job?
pleasure|piacere|لذت|It's a pleasure to meet you.
positive|positivo|مثبت|Stay positive!
predict|prevedere|پیش‌بینی کردن|Nobody can predict the future.
pretty|piuttosto / carino|نسبتاً / زیبا|It's pretty cold today.
previous|precedente|قبلی|My previous job was boring.
private|privato|خصوصی|This is a private conversation.
process|processo|فرایند|Learning is a slow process.
produce|produrre|تولید کردن|Italy produces great wine.
progress|progresso|پیشرفت|You're making great progress.
properly|correttamente|به درستی|I didn't sleep properly.
purpose|scopo|هدف|What's the purpose of your visit?
quit|lasciare, smettere|ترک کردن|He quit his job.
raise|alzare, aumento|بالا بردن، افزایش|Raise your hand.
rarely|raramente|به ندرت|I rarely watch TV.
react|reagire|واکنش نشان دادن|How did she react?
recognise|riconoscere|شناختن|I didn't recognise you!
reduce|ridurre|کاهش دادن|We need to reduce costs.
refuse|rifiutare|رد کردن|He refused to help.
regret|rimpiangere, rimpianto|پشیمان بودن|I don't regret anything.
relief|sollievo|آسودگی|What a relief!
remove|rimuovere|برداشتن، حذف کردن|Please remove your shoes.
replace|sostituire|جایگزین کردن|I need to replace my phone.
research|ricerca|تحقیق|I did some research online.
respect|rispetto, rispettare|احترام، احترام گذاشتن|I respect your decision.
responsible|responsabile|مسئول|Who is responsible for this?
reveal|rivelare|فاش کردن|She revealed her secret.
risk|rischio|ریسک، خطر|It's not worth the risk.
romantic|romantico|رمانتیک|What a romantic evening!
satisfied|soddisfatto|راضی|Are you satisfied with the result?
scary|spaventoso|ترسناک|That film was really scary.
separate|separato, separare|جدا|We have separate rooms.
shocked|scioccato|شوکه|I was shocked by the news.
sight|vista|منظره، دید|What a beautiful sight!
signal|segnale|سیگنال|There's no signal here.
silence|silenzio|سکوت|I need silence to study.
solution|soluzione|راه‌حل|There's always a solution.
source|fonte|منبع|What's the source of this news?
spare|libero, di scorta|اضافی، آزاد|What do you do in your spare time?
specific|specifico|خاص، مشخص|Can you be more specific?
stand for|significare (sigla)|مخفف بودن|What does EU stand for?
store|negozio / conservare|فروشگاه / ذخیره کردن|Store it in a cool place.
strict|severo|سخت‌گیر|My father was very strict.
suddenly|improvvisamente|ناگهان|Suddenly, the lights went out.
suitable|adatto|مناسب|This film isn't suitable for children.
support|sostegno, sostenere|حمایت، حمایت کردن|Thank you for your support.
suppose|supporre|فرض کردن|I suppose you're right.
surface|superficie|سطح|Clean the surface with a cloth.
surround|circondare|احاطه کردن|The house is surrounded by trees.
survive|sopravvivere|زنده ماندن|We survived the storm.
take off|decollare / togliere|بلند شدن (هواپیما) / درآوردن|The plane takes off at six.
temporary|temporaneo|موقت|It's only a temporary job.
tend to|tendere a|تمایل داشتن به|I tend to eat too much.
threat|minaccia|تهدید|Climate change is a real threat.
tidy up|mettere in ordine|مرتب کردن|Please tidy up your room.
totally|totalmente|کاملاً|I totally agree.
tradition|tradizione|سنت|Nowruz is a beautiful tradition.
translate|tradurre|ترجمه کردن|Can you translate this for me?
treat|trattare / offrire|رفتار کردن / مهمان کردن|Dinner is my treat.
trend|tendenza|روند، مد|It's the latest trend.
unfortunately|purtroppo|متأسفانه|Unfortunately, I can't come.
unique|unico|منحصر به فرد|Everyone is unique.
urgent|urgente|فوری|It's urgent!
value|valore|ارزش|Family is my most important value.
various|vari|گوناگون|There are various options.
victim|vittima|قربانی|He was the victim of a crime.
view|vista / opinione|منظره / دیدگاه|The view from here is amazing.
violent|violento|خشن|It's a very violent film.
wealthy|benestante|ثروتمند|They're a wealthy family.
wise|saggio|عاقل، خردمند|That was a wise decision.
wonder|chiedersi|از خود پرسیدن|I wonder why she left.
`,
`
abandon|abbandonare|رها کردن|They had to abandon the car.
accurate|preciso|دقیق|The forecast was accurate.
accuse|accusare|متهم کردن|Don't accuse me of lying.
adapt|adattarsi|سازگار شدن|It took me a while to adapt to the new country.
address an issue|affrontare un problema|به مسئله‌ای پرداختن|We need to address an issue with the schedule.
affordable|accessibile (di prezzo)|مقرون به صرفه|We found an affordable flat.
aggressive|aggressivo|پرخاشگر|The dog was aggressive.
anticipate|prevedere|پیش‌بینی کردن|We didn't anticipate so many people.
anxiety|ansia|اضطراب|She suffers from anxiety.
appeal|attrarre, appello|جذابیت داشتن، درخواست|The idea doesn't appeal to me.
appropriate|appropriato|مناسب|That's not appropriate.
approve|approvare|تأیید کردن|My parents don't approve.
assess|valutare|ارزیابی کردن|We need to assess the situation.
assign|assegnare|واگذار کردن|The teacher will assign the tasks.
assistance|assistenza|کمک|Do you need any assistance?
associate|associare|مرتبط دانستن|I associate this song with summer.
assure|assicurare|اطمینان دادن|I assure you it's true.
authority|autorità|اختیار، مقام|She has the authority to decide.
bother to|prendersi la briga di|به خودش زحمت دادن|He didn't bother to call.
boundary|confine, limite|مرز، حد|It's important to set boundaries.
brilliant|geniale, splendido|عالی، درخشان|What a brilliant idea!
capacity|capacità|ظرفیت|The stadium has a capacity of 50,000.
cautious|cauto|محتاط|Be cautious with strangers.
circumstances|circostanze|شرایط|Under the circumstances, it's fine.
cliché|luogo comune|کلیشه|It's a cliché, but it's true.
collapse|crollare|فرو ریختن|The bridge collapsed.
colleague|collega|همکار|My colleague is from Spain.
commit|impegnarsi / commettere|متعهد شدن / مرتکب شدن|I'm not ready to commit.
competent|competente|شایسته، کاردان|She's a very competent manager.
complicated|complicato|پیچیده|It's complicated.
concentrate|concentrarsi|تمرکز کردن|I can't concentrate with this noise.
conclusion|conclusione|نتیجه‌گیری|What's your conclusion?
conduct|condurre|انجام دادن، هدایت کردن|They conducted a survey.
confess|confessare|اعتراف کردن|I have to confess something.
conflict|conflitto|درگیری، تعارض|There's a conflict between them.
confront|affrontare|روبرو شدن با|You need to confront the problem.
conscious|consapevole|آگاه|I'm conscious of my mistakes.
considerable|considerevole|قابل توجه|It costs a considerable amount.
constant|costante|مداوم|The constant noise drives me crazy.
contrast|contrasto|تضاد|What a contrast!
controversial|controverso|بحث‌برانگیز|It's a controversial topic.
convinced|convinto|متقاعد|I'm convinced she's right.
cooperate|collaborare|همکاری کردن|We need to cooperate.
criticise|criticare|انتقاد کردن|Don't criticise him in public.
crucially|soprattutto, in modo decisivo|به طور حیاتی|Crucially, the plan worked.
deceive|ingannare|فریب دادن|He tried to deceive us.
dedicate|dedicare|وقف کردن|She dedicated her life to music.
defend|difendere|دفاع کردن|He defended his friend.
definitely|sicuramente|قطعاً|I'll definitely come.
deliberately|deliberatamente|عمداً|He did it deliberately.
deny|negare|انکار کردن|He denied everything.
deprive|privare|محروم کردن|Don't deprive yourself of sleep.
desperate|disperato|ناامید، مستأصل|I was desperate for a coffee.
determine|determinare|تعیین کردن|We need to determine the cause.
devote|dedicare|اختصاص دادن|I devote an hour a day to English.
dilemma|dilemma|دوراهی، معضل|I'm facing a dilemma.
disaster|disastro|فاجعه|The party was a disaster.
distract|distrarre|حواس را پرت کردن|Don't distract me.
diverse|diverso, vario|متنوع|London is a very diverse city.
dominate|dominare|تسلط داشتن|He dominates every conversation.
eliminate|eliminare|حذف کردن|We must eliminate the risk.
embrace|abbracciare|در آغوش گرفتن، پذیرفتن|Embrace the change.
emerge|emergere|ظاهر شدن|New problems emerged.
empathy|empatia|همدلی|She shows great empathy.
enormous|enorme|عظیم|They live in an enormous house.
enthusiastic|entusiasta|مشتاق|She's very enthusiastic about the project.
essential|essenziale|ضروری|Water is essential for life.
evaluate|valutare|ارزیابی کردن|We will evaluate the results.
exaggerate|esagerare|اغراق کردن|Don't exaggerate!
exception|eccezione|استثنا|There's always an exception.
exhausting|estenuante|خسته‌کننده|The trip was exhausting.
expand|espandere|گسترش دادن|The company wants to expand.
explicit|esplicito|صریح|The instructions were explicit.
exposure|esposizione|قرار گرفتن در معرض|Exposure to English every day helps.
facilities|strutture, servizi|امکانات|The hotel has great facilities.
fascinating|affascinante|جذاب، شگفت‌انگیز|What a fascinating story!
flourish|fiorire, prosperare|شکوفا شدن|Their business is flourishing.
forbid|proibire|ممنوع کردن|Smoking is forbidden here, they forbid it.
fragile|fragile|شکننده|Be careful, it's fragile.
frankly|francamente|راستش را بخواهی|Frankly, I don't care.
fulfil|realizzare, soddisfare|تحقق بخشیدن|She fulfilled her dream.
fundamental|fondamentale|بنیادی|It's a fundamental right.
genuine|genuino, autentico|واقعی، اصل|She showed genuine interest.
grateful for|grato per|سپاسگزار برای|I'm grateful for everything.
guarantee|garanzia, garantire|ضمانت، تضمین کردن|I can't guarantee it.
hostile|ostile|خصمانه|The atmosphere was hostile.
identical|identico|یکسان|They're identical twins.
illegal|illegale|غیرقانونی|It's illegal to park here.
implement|attuare|اجرا کردن|We need to implement the plan.
imply|implicare, sottintendere|به طور ضمنی گفتن|What are you trying to imply?
impose|imporre|تحمیل کردن|Don't impose your ideas on others.
impressive|impressionante|چشمگیر|Your progress is impressive.
inconvenient|scomodo|نامناسب|Is this an inconvenient time?
indicate|indicare|نشان دادن|The results indicate a problem.
inevitably|inevitabilmente|ناگزیر|Inevitably, we were late.
initial|iniziale|اولیه|My initial reaction was surprise.
innocent|innocente|بی‌گناه|He's innocent!
intense|intenso|شدید|The pain was intense.
interrupt|interrompere|حرف کسی را قطع کردن|Sorry to interrupt.
investigate|indagare|تحقیق کردن|The police are investigating.
justify|giustificare|توجیه کردن|You can't justify that.
maintain|mantenere|حفظ کردن|It's hard to maintain a long-distance relationship.
mature enough|abbastanza maturo|به اندازه کافی پخته|Are you mature enough for this?
miserable|infelice|بدبخت، غمگین|I felt miserable all day.
modest|modesto|فروتن|She's very modest about her success.
motivate|motivare|انگیزه دادن|What motivates you?
neglect|trascurare|غفلت کردن|Don't neglect your health.
occur|accadere|رخ دادن|When did the accident occur?
odd|strano / dispari|عجیب / فرد|That's odd.
offensive|offensivo|توهین‌آمیز|That joke was offensive.
optimistic|ottimista|خوش‌بین|I'm optimistic about the future.
participate|partecipare|شرکت کردن|Everyone should participate.
passionate|appassionato|پرشور|She's passionate about cooking.
pessimistic|pessimista|بدبین|Don't be so pessimistic.
precise|preciso|دقیق|Can you be more precise?
priority|priorità|اولویت|Your health is the priority.
profound|profondo|عمیق|It had a profound effect on me.
prohibit|vietare|ممنوع کردن|Laws prohibit smoking in restaurants.
promote|promuovere|ترویج کردن، ارتقا دادن|She was promoted last month, they promote people fast.
prospect|prospettiva|چشم‌انداز|The prospect of moving abroad excites me.
provoke|provocare|تحریک کردن|Don't provoke him.
reassure|rassicurare|اطمینان خاطر دادن|She tried to reassure me.
reckon|ritenere, pensare|فکر کردن (عامیانه)|I reckon it'll rain.
reflect|riflettere|بازتاب دادن، فکر کردن|Take time to reflect.
relevant|pertinente|مرتبط|That's not relevant.
remarkable|notevole|قابل توجه|She made remarkable progress.
resent|risentirsi per|کینه به دل گرفتن|I resent being treated like a child.
resolve|risolvere|حل کردن|We resolved the conflict.
restore|ripristinare|بازگرداندن|They restored the old house.
restrict|limitare|محدود کردن|They restrict the number of visitors.
retire|andare in pensione|بازنشسته شدن|My father retired last year.
ridiculous|ridicolo|مسخره|That's ridiculous!
rival|rivale|رقیب|They're old rivals.
sacrifice|sacrificio|فداکاری|Love requires sacrifice.
severe|grave, severo|شدید|The damage was severe.
significant|significativo|قابل توجه|There's a significant difference.
sincere|sincero|صادق، صمیمی|Please accept my sincere apologies.
sophisticated|sofisticato|پیچیده، پیشرفته|It's a sophisticated system.
spoil|viziare, rovinare|لوس کردن، خراب کردن|Don't spoil the surprise.
stable|stabile|پایدار|She has a stable job.
stimulate|stimolare|تحریک کردن، برانگیختن|Reading stimulates the brain.
substantial|sostanzioso|قابل توجه|We had a substantial meal.
sufficient|sufficiente|کافی|We have sufficient time.
summarise|riassumere|خلاصه کردن|Can you summarise the article?
suspect|sospettare, sospettato|مشکوک بودن، مظنون|I suspect he's lying.
sympathetic|comprensivo|دلسوز، همدل|She was very sympathetic.
tempting|allettante|وسوسه‌انگیز|That cake looks tempting.
tension|tensione|تنش|There's tension between them.
tolerate|tollerare|تحمل کردن|I can't tolerate rudeness.
tremendous|tremendo, enorme|فوق‌العاده|You've made tremendous progress.
unbearable|insopportabile|غیرقابل تحمل|The heat was unbearable.
unexpected|inaspettato|غیرمنتظره|It was an unexpected gift.
upcoming|imminente, prossimo|آینده، پیش رو|Are you ready for the upcoming exam?
valid|valido|معتبر|Your ticket isn't valid.
vulnerable|vulnerabile|آسیب‌پذیر|I felt vulnerable.
widespread|diffuso|گسترده|It's a widespread problem.
`,
`
acquire|acquisire|کسب کردن|She acquired a taste for coffee.
adequate|adeguato|کافی، مناسب|The salary is adequate.
advocate|sostenere, sostenitore|حامی، طرفداری کردن|She advocates for equal rights.
alleviate|alleviare|تسکین دادن|This will alleviate the pain.
allocate|assegnare, stanziare|اختصاص دادن|We need to allocate more time.
apprehensive|in apprensione|نگران، دلواپس|I'm a bit apprehensive about the interview.
arbitrary|arbitrario|دلبخواهی|The rules seem arbitrary.
articulate|che si esprime bene|خوش‌بیان|She's very articulate.
assertive|assertivo, deciso|قاطع|You need to be more assertive.
attentive|attento, premuroso|مراقب، با توجه|He's a very attentive partner.
backfire|ritorcersi contro|نتیجه معکوس دادن|The plan backfired.
bear with me|abbi pazienza un attimo|کمی صبر کن|Bear with me, I'm almost done.
blatant|palese|آشکار، وقیحانه|It was a blatant lie.
blurt out|lasciarsi sfuggire|بی‌اختیار گفتن|She blurted out the secret.
bounce back|riprendersi|دوباره سرپا شدن|He always bounces back.
breakthrough|svolta|پیشرفت بزرگ|It was a major breakthrough.
call off|annullare|لغو کردن|They called off the wedding.
catch up|recuperare, aggiornarsi|جبران کردن، گپ زدن|Let's catch up over coffee.
chip in|contribuire (con soldi)|سهم دادن|Let's all chip in for the gift.
clumsy|goffo, maldestro|دست و پا چلفتی|I'm so clumsy!
coherent|coerente|منسجم|Give me a coherent answer.
compassion|compassione|شفقت، دلسوزی|Show some compassion.
compelled|costretto|مجبور|I felt compelled to help.
comprehensive|completo, esauriente|جامع|It's a comprehensive guide.
concede|ammettere, concedere|پذیرفتن، واگذار کردن|I concede that you're right.
condescending|condiscendente|از بالا به پایین نگاه کردن|Don't be so condescending.
constraint|vincolo|محدودیت|We have time constraints.
contempt|disprezzo|تحقیر|She looked at him with contempt.
crave|desiderare ardentemente|هوس کردن|I crave chocolate.
dazzling|abbagliante|خیره‌کننده|She had a dazzling smile.
deteriorate|peggiorare|بدتر شدن|His health deteriorated.
diligent|diligente|کوشا|She's a diligent student.
dodge|schivare|طفره رفتن، جاخالی دادن|He dodged the question.
drift apart|allontanarsi (affettivamente)|از هم دور شدن|We drifted apart after school.
eccentric|eccentrico|عجیب و غریب|My uncle is a bit eccentric.
emerge from|uscire da|بیرون آمدن از|She emerged from the meeting smiling.
enhance|migliorare, valorizzare|بهبود بخشیدن|Music can enhance your mood.
exhilarating|esaltante|نشاط‌آور|The ride was exhilarating.
fall out|litigare, rompere|قهر کردن|They fell out over money.
fed up|stufo|به ستوه آمده|I'm fed up with this weather.
fend for yourself|cavartela da solo|از پس خود برآمدن|At eighteen you have to fend for yourself.
flaky|inaffidabile|بدقول|He's so flaky, he always cancels.
fluent|fluente|روان|She's fluent in four languages.
foresee|prevedere|پیش‌بینی کردن|Nobody could foresee the crisis.
frantic|frenetico|دیوانه‌وار، پرتلاطم|It's been a frantic week.
gullible|credulone|زودباور|Don't be so gullible.
hassle|seccatura|دردسر|It's such a hassle.
hold back|trattenersi|جلوی خود را گرفتن|Don't hold back, tell me.
humble|umile|فروتن|He's humble despite his success.
impulsive|impulsivo|تکانشی|I'm too impulsive with money.
indulge|concedersi|زیاده‌روی کردن، به خود رسیدن|Let's indulge in some cake.
inspire|ispirare|الهام بخشیدن|You inspire me.
intimidating|intimidatorio|ترسناک، رعب‌آور|The interview was intimidating.
irrelevant|irrilevante|نامربوط|That's irrelevant.
lay off|licenziare|اخراج کردن (تعدیل)|The company laid off 100 workers.
let down|deludere|ناامید کردن|Don't let me down.
look into|esaminare|بررسی کردن|I'll look into it.
make up for|compensare|جبران کردن|Let me make up for it.
mediocre|mediocre|متوسط، معمولی|The food was mediocre.
mischievous|birichino|شیطون|He has a mischievous smile.
nag|assillare|غر زدن|Stop nagging me!
nostalgic|nostalgico|نوستالژیک، دلتنگ گذشته|This song makes me nostalgic.
obstacle|ostacolo|مانع|We overcame every obstacle.
on purpose|apposta|عمداً|You did it on purpose!
opt for|optare per|انتخاب کردن|We opted for the train.
outgoing|estroverso|برون‌گرا|She's very outgoing.
overlook|trascurare, non notare|نادیده گرفتن|Don't overlook the details.
patronising|paternalistico|تحقیرآمیز|His tone was patronising.
petty|meschino|پیش پا افتاده، کوچک|Don't be petty.
pick up on|cogliere|متوجه شدن|She picked up on my mood.
point of view|punto di vista|دیدگاه|From my point of view, it's fine.
put up with|sopportare|تحمل کردن|I can't put up with the noise.
reassuring|rassicurante|اطمینان‌بخش|Her voice was reassuring.
reconcile|riconciliare|آشتی دادن|They reconciled after years.
relentless|implacabile|بی‌امان|The rain was relentless.
rule out|escludere|رد کردن، کنار گذاشتن|We can't rule out the possibility.
savvy|esperto, sveglio|زرنگ، وارد|She's very tech-savvy.
self-conscious|insicuro, imbarazzato|معذب، خودآگاه|I feel self-conscious when I speak English.
sort out|sistemare, risolvere|حل و فصل کردن|Let's sort out this problem.
speak up|parlare apertamente / più forte|بلندتر حرف زدن، حرف دل را زدن|Speak up, I can't hear you.
spot on|azzeccato|کاملاً درست|Your answer was spot on.
stand out|distinguersi|متمایز بودن|Her red dress stood out, she always stands out.
steer clear of|stare alla larga da|دوری کردن از|Steer clear of that area at night.
take after|assomigliare a (un parente)|شبیه بودن به|She takes after her mother.
tempt|tentare|وسوسه کردن|Don't tempt me!
thoughtful|premuroso|با ملاحظه|What a thoughtful gift!
turn out|rivelarsi|معلوم شدن|It turned out well, things often turn out fine.
unwilling|riluttante|بی‌میل|He was unwilling to help.
uplifting|che tira su il morale|روحیه‌بخش|It's an uplifting story.
vent|sfogarsi|درد دل کردن|I just need to vent.
wind down|rilassarsi|آرام شدن|I read to wind down.
wrap up|concludere|جمع کردن، تمام کردن|Let's wrap up the meeting.
`,
`
acumen|acume|زیرکی|She has great business acumen.
adamant|irremovibile|سرسخت، قاطع|He was adamant that he was right.
admonish|ammonire|سرزنش کردن|The teacher admonished the students.
affluent|benestante|مرفه|They live in an affluent area.
alienate|alienare, allontanare|بیگانه کردن|Don't alienate your friends.
ambivalent|ambivalente|دودل|I feel ambivalent about moving.
amicable|amichevole|دوستانه|They had an amicable divorce.
apathy|apatia|بی‌تفاوتی|There's a lot of apathy among voters.
arduous|arduo|طاقت‌فرسا|It was an arduous journey.
astute|astuto|زیرک|That was an astute observation.
audacious|audace|جسورانه|It was an audacious plan.
benevolent|benevolo|خیرخواه|He's a benevolent leader.
cajole|convincere con lusinghe|با زبان خوش راضی کردن|She cajoled him into coming.
capricious|capriccioso|دمدمی مزاج|The weather is capricious.
circumvent|aggirare|دور زدن|They found a way to circumvent the rules.
cogent|convincente|قانع‌کننده|She made a cogent argument.
commendable|lodevole|قابل تقدیر|Your effort is commendable.
conundrum|rompicapo|معما|It's a real conundrum.
cumbersome|ingombrante|دست و پاگیر|The process is cumbersome.
dauntless|intrepido|بی‌باک|She was dauntless in the face of danger.
debilitating|debilitante|ناتوان‌کننده|It's a debilitating illness.
deference|deferenza|احترام|They treated him with deference.
deplete|esaurire|تهی کردن|We depleted our savings.
despondent|abbattuto|دلسرد|He was despondent after losing.
diligence|diligenza|پشتکار|Success requires diligence.
disparity|disparità|نابرابری|There's a huge disparity in wages.
dissuade|dissuadere|منصرف کردن|I tried to dissuade her.
ebullient|esuberante|سرزنده|She was in an ebullient mood.
egregious|eclatante|فاحش|It was an egregious error.
elated|euforico|بسیار شاد|We were elated by the news.
embellish|abbellire, ricamare|آراستن، شاخ و برگ دادن|He tends to embellish his stories.
empathetic|empatico|همدل|She's very empathetic.
ephemeral|effimero|زودگذر|Fame is ephemeral.
equanimity|serenità|آرامش|She accepted the news with equanimity.
erratic|irregolare|نامنظم|His behaviour was erratic.
exasperated|esasperato|کلافه|I was exasperated by the delays.
exemplary|esemplare|نمونه|Her work is exemplary.
fastidious|pignolo|وسواسی|He's fastidious about cleanliness.
fickle|volubile|بی‌ثبات|Fans can be fickle.
forthright|schietto|رک|She's very forthright.
galvanise|spronare|برانگیختن|The speech galvanised the team.
gregarious|socievole|اجتماعی|He's gregarious and loves parties.
hackneyed|trito, banale|کلیشه‌ای|It's a hackneyed phrase.
haphazard|casuale, disordinato|بی‌نظم|The planning was haphazard.
idiosyncrasy|peculiarità|ویژگی خاص|Everyone has their idiosyncrasies.
impeccable|impeccabile|بی‌نقص|Her English is impeccable.
imperative|imperativo, essenziale|ضروری|It's imperative that we act now.
incessant|incessante|بی‌وقفه|The incessant noise kept me awake.
indignant|indignato|خشمگین (از بی‌عدالتی)|She was indignant at the accusation.
ingenious|ingegnoso|مبتکرانه|What an ingenious idea!
innate|innato|ذاتی|She has an innate talent for music.
insatiable|insaziabile|سیری‌ناپذیر|He has an insatiable curiosity.
jeopardise|mettere a rischio|به خطر انداختن|Don't jeopardise your future.
lethargic|letargico, fiacco|بی‌حال|I feel lethargic today.
listless|svogliato|بی‌رمق|He seemed listless.
lucid|lucido|روشن، واضح|She gave a lucid explanation.
magnanimous|magnanimo|بزرگوار|He was magnanimous in victory.
meander|vagare, serpeggiare|پیچ و تاب خوردن|The river meanders through the valley.
mitigate|mitigare|کاهش دادن|We must mitigate the risks.
mollify|placare|آرام کردن|He tried to mollify her.
myriad|miriade|بی‌شمار|There are a myriad of options.
nebulous|vago|مبهم|His plans are nebulous.
obstinate|ostinato|لجباز|He's too obstinate to apologise.
ostentatious|ostentato|پرزرق و برق|Their house is ostentatious.
palpable|palpabile|محسوس|The tension was palpable.
paramount|di primaria importanza|بسیار مهم|Safety is paramount.
pensive|pensieroso|متفکر|She looked pensive.
perfunctory|superficiale, sbrigativo|سرسری|He gave a perfunctory nod.
poignant|toccante|تأثیرگذار|It was a poignant moment.
pragmatic|pragmatico|عمل‌گرا|We need a pragmatic solution.
precarious|precario|ناپایدار|Their situation is precarious.
prudent|prudente|محتاط، عاقلانه|It would be prudent to wait.
quaint|pittoresco|دلنشین و قدیمی|What a quaint little village!
rapport|intesa|تفاهم|We have a great rapport.
reticent|reticente|کم‌حرف|She's reticent about her past.
sanguine|ottimista|خوش‌بین|He's sanguine about the future.
serendipity|serendipità|خوش‌اقبالی تصادفی|Meeting you was pure serendipity.
solace|conforto|تسلی|She found solace in music.
succinct|succinto|موجز|Keep your answer succinct.
tangible|tangibile|ملموس|We need tangible results.
trepidation|trepidazione|دلهره|I waited with trepidation.
ubiquitous|onnipresente|همه‌جا حاضر|Smartphones are ubiquitous.
vindicate|dare ragione, scagionare|تبرئه کردن|The results vindicated her decision.
wistful|malinconico|حسرت‌آمیز|She gave a wistful smile.
`,
];
const MORE_PHRASES = `
daily|What are you doing this weekend?|Cosa fai questo fine settimana?|این آخر هفته چه کار می‌کنی؟
daily|I'm running a bit late.|Sono un po' in ritardo.|کمی دیر کرده‌ام.
daily|Can you give me a hand?|Mi dai una mano?|می‌توانی کمکم کنی؟
daily|I didn't sleep well last night.|Non ho dormito bene stanotte.|دیشب خوب نخوابیدم.
daily|I'll be right back.|Torno subito.|الان برمی‌گردم.
daily|What time do you finish work?|A che ora finisci di lavorare?|ساعت چند کارت تمام می‌شود؟
daily|I'm on my way.|Sto arrivando.|در راهم.
daily|Do you need anything from the shop?|Ti serve qualcosa dal negozio?|از مغازه چیزی لازم داری؟
daily|I forgot my keys at home.|Ho dimenticato le chiavi a casa.|کلیدهایم را در خانه جا گذاشتم.
daily|It's my turn.|Tocca a me.|نوبت من است.
daily|Never mind.|Non importa.|مهم نیست.
daily|I'm looking forward to it.|Non vedo l'ora.|بی‌صبرانه منتظرش هستم.
daily|How was your day?|Com'è andata la giornata?|روزت چطور بود؟
daily|I'm starving!|Sto morendo di fame!|از گرسنگی دارم می‌میرم!
home|Who's going to do the dishes?|Chi lava i piatti?|کی ظرف‌ها را می‌شوید؟
home|Can you take out the rubbish?|Puoi portare fuori la spazzatura?|می‌توانی زباله‌ها را بیرون ببری؟
home|The washing machine is broken.|La lavatrice è rotta.|ماشین لباسشویی خراب است.
home|What do you want for dinner?|Cosa vuoi per cena?|برای شام چه می‌خواهی؟
home|I'll cook tonight.|Stasera cucino io.|امشب من آشپزی می‌کنم.
home|We've run out of milk.|Abbiamo finito il latte.|شیرمان تمام شده.
home|Turn the music down, please.|Abbassa la musica, per favore.|لطفاً صدای موسیقی را کم کن.
home|My parents are coming to visit.|I miei genitori vengono a trovarci.|پدر و مادرم برای دیدن ما می‌آیند.
home|I'm going to have a shower.|Vado a farmi la doccia.|می‌روم دوش بگیرم.
home|Have you seen my phone?|Hai visto il mio telefono?|گوشی‌ام را ندیده‌ای؟
home|Let's stay in tonight.|Stasera restiamo a casa.|امشب خانه بمانیم.
home|It's freezing in here.|Si gela qui dentro.|اینجا خیلی سرد است.
home|Can you turn on the heating?|Puoi accendere il riscaldamento?|می‌توانی شوفاژ را روشن کنی؟
home|Dinner's ready!|La cena è pronta!|شام حاضر است!
home|Make yourself at home.|Fai come se fossi a casa tua.|راحت باش، خانه خودت است.
home|My brother is older than me.|Mio fratello è più grande di me.|برادرم از من بزرگ‌تر است.
home|We have a big family.|Abbiamo una famiglia numerosa.|ما خانواده بزرگی داریم.
home|I miss my family.|Mi manca la mia famiglia.|دلم برای خانواده‌ام تنگ شده.
travel|I'd like a window seat.|Vorrei un posto vicino al finestrino.|یک صندلی کنار پنجره می‌خواهم.
travel|Our flight has been delayed.|Il nostro volo è in ritardo.|پرواز ما تأخیر دارد.
travel|Where can I buy a ticket?|Dove posso comprare un biglietto?|کجا می‌توانم بلیت بخرم؟
travel|How long does it take to get there?|Quanto ci vuole per arrivare?|رسیدن به آنجا چقدر طول می‌کشد؟
travel|I've lost my passport.|Ho perso il passaporto.|گذرنامه‌ام را گم کرده‌ام.
travel|Is there a bus to the city centre?|C'è un autobus per il centro?|اتوبوسی به مرکز شهر هست؟
travel|We'd like to check out, please.|Vorremmo lasciare la camera, per favore.|لطفاً می‌خواهیم تسویه کنیم.
travel|The room is too noisy.|La camera è troppo rumorosa.|اتاق خیلی پرسر و صداست.
travel|Can you recommend a good restaurant nearby?|Può consigliarci un buon ristorante qui vicino?|می‌توانید رستوران خوبی در این نزدیکی پیشنهاد کنید؟
travel|I'm here on holiday.|Sono qui in vacanza.|برای تعطیلات اینجا هستم.
travel|What's the best way to get to the airport?|Qual è il modo migliore per arrivare all'aeroporto?|بهترین راه رسیدن به فرودگاه چیست؟
food|Could we have the menu, please?|Possiamo avere il menù, per favore?|می‌شود منو را بیاورید؟
food|Is this dish spicy?|Questo piatto è piccante?|این غذا تند است؟
food|Can I pay by card?|Posso pagare con la carta?|می‌توانم با کارت پرداخت کنم؟
food|We'd like to split the bill.|Vorremmo dividere il conto.|می‌خواهیم صورت‌حساب را تقسیم کنیم.
food|This isn't what I ordered.|Non è quello che ho ordinato.|این چیزی نیست که سفارش دادم.
food|Could I have some more water?|Potrei avere ancora un po' d'acqua?|می‌شود کمی آب بیشتر بیاورید؟
food|It was delicious, thank you.|Era delizioso, grazie.|خیلی خوشمزه بود، ممنون.
food|I'm vegetarian.|Sono vegetariano.|من گیاه‌خوار هستم.
food|What do you recommend?|Cosa ci consiglia?|چه چیزی پیشنهاد می‌کنید؟
food|Can I have it to take away?|Posso averlo da portare via?|می‌شود بیرون‌بر باشد؟
shop|Can I get a refund?|Posso avere un rimborso?|می‌توانم پولم را پس بگیرم؟
shop|It's too expensive for me.|È troppo caro per me.|برای من خیلی گران است.
shop|Do you have it in another colour?|Ce l'ha in un altro colore?|این را در رنگ دیگری دارید؟
fun|Do you fancy going to the cinema?|Ti va di andare al cinema?|دوست داری سینما برویم؟
fun|What kind of music do you like?|Che tipo di musica ti piace?|چه نوع موسیقی‌ای دوست داری؟
fun|Let's go for a walk.|Andiamo a fare una passeggiata.|بیا برویم قدم بزنیم.
fun|I'm really into photography.|Mi appassiona la fotografia.|خیلی به عکاسی علاقه دارم.
fun|Have you seen the new series?|Hai visto la nuova serie?|سریال جدید را دیده‌ای؟
fun|I go to the gym three times a week.|Vado in palestra tre volte a settimana.|هفته‌ای سه بار باشگاه می‌روم.
fun|What do you do in your free time?|Cosa fai nel tempo libero?|در اوقات فراغت چه کار می‌کنی؟
fun|Let's have a picnic in the park.|Facciamo un picnic al parco.|بیا در پارک پیک‌نیک کنیم.
fun|I'm not a big fan of horror films.|Non amo molto i film horror.|طرفدار فیلم ترسناک نیستم.
fun|Who's coming to the party?|Chi viene alla festa?|چه کسی به مهمانی می‌آید؟
fun|That was so much fun!|È stato divertentissimo!|خیلی خوش گذشت!
fun|Shall we play a game?|Facciamo un gioco?|یک بازی کنیم؟
fun|I've always wanted to learn to dance.|Ho sempre voluto imparare a ballare.|همیشه می‌خواستم رقص یاد بگیرم.
fun|The concert was amazing.|Il concerto è stato fantastico.|کنسرت فوق‌العاده بود.
fun|Let's watch something funny.|Guardiamo qualcosa di divertente.|بیا یک چیز خنده‌دار ببینیم.
work|I have a meeting at ten.|Ho una riunione alle dieci.|ساعت ده جلسه دارم.
work|Could you send me the file?|Potresti mandarmi il file?|می‌شود فایل را برایم بفرستی؟
work|I'm working from home today.|Oggi lavoro da casa.|امروز از خانه کار می‌کنم.
work|I've got a job interview tomorrow.|Domani ho un colloquio di lavoro.|فردا مصاحبه کاری دارم.
work|I'm swamped with work.|Sono sommerso dal lavoro.|سرم خیلی شلوغ است.
work|Let's discuss it after lunch.|Parliamone dopo pranzo.|بعد از ناهار درباره‌اش صحبت کنیم.
work|My boss gave me a pay rise.|Il mio capo mi ha dato un aumento.|رئیسم حقوقم را افزایش داد.
work|I need a day off.|Ho bisogno di un giorno libero.|به یک روز مرخصی نیاز دارم.
work|Can we reschedule the meeting?|Possiamo spostare la riunione?|می‌توانیم جلسه را جابه‌جا کنیم؟
work|I'll get back to you by Friday.|Ti faccio sapere entro venerdì.|تا جمعه به شما خبر می‌دهم.
health|I don't feel very well.|Non mi sento molto bene.|حالم خیلی خوب نیست.
health|I have a terrible headache.|Ho un mal di testa terribile.|سردرد شدیدی دارم.
health|I think I've got a cold.|Credo di avere il raffreddore.|فکر کنم سرما خورده‌ام.
health|I've hurt my ankle.|Mi sono fatto male alla caviglia.|مچ پایم آسیب دیده.
health|Get well soon!|Guarisci presto!|زود خوب شو!
love|I miss you so much.|Mi manchi tantissimo.|خیلی دلم برایت تنگ شده.
love|I can't wait to see you.|Non vedo l'ora di vederti.|بی‌صبرانه منتظر دیدنت هستم.
love|I'm proud of you.|Sono fiero di te.|به تو افتخار می‌کنم.
love|You make me so happy.|Mi rendi così felice.|تو خیلی خوشحالم می‌کنی.
love|Sorry, I didn't mean to hurt you.|Scusa, non volevo ferirti.|ببخشید، نمی‌خواستم ناراحتت کنم.
love|Let's talk about it calmly.|Parliamone con calma.|بیا آرام درباره‌اش حرف بزنیم.
love|I feel so lucky to have you.|Mi sento fortunato ad averti.|خیلی خوش‌شانسم که تو را دارم.
love|What would you like to do for our anniversary?|Cosa ti piacerebbe fare per il nostro anniversario?|برای سالگردمان دوست داری چه کار کنیم؟
love|You look beautiful today.|Sei bellissima oggi.|امروز خیلی زیبا شده‌ای.
love|I'll always be there for you.|Ci sarò sempre per te.|همیشه کنارت هستم.
love|Thank you for being so patient with me.|Grazie per essere così paziente con me.|ممنون که این‌قدر با من صبوری.
love|I'm sorry, it was my fault.|Scusa, è stata colpa mia.|ببخشید، تقصیر من بود.
love|Let's make up.|Facciamo pace.|بیا آشتی کنیم.
opinions|In my opinion, it's a great idea.|Secondo me è un'ottima idea.|به نظر من ایده خیلی خوبی است.
opinions|I see your point, but I disagree.|Capisco il tuo punto di vista, ma non sono d'accordo.|منظورت را می‌فهمم، اما موافق نیستم.
opinions|That's a good point.|Hai ragione su questo.|نکته خوبی است.
opinions|I'm not sure about that.|Non ne sono sicuro.|درباره‌اش مطمئن نیستم.
opinions|It depends on the situation.|Dipende dalla situazione.|بستگی به موقعیت دارد.
opinions|I totally agree with you.|Sono completamente d'accordo con te.|کاملاً با تو موافقم.
opinions|What do you think about it?|Cosa ne pensi?|نظرت درباره‌اش چیست؟
opinions|On the one hand it's cheap, on the other hand it's far.|Da un lato è economico, dall'altro è lontano.|از یک طرف ارزان است، از طرف دیگر دور است.
opinions|I've changed my mind.|Ho cambiato idea.|نظرم عوض شد.
opinions|It's not worth it.|Non ne vale la pena.|ارزشش را ندارد.
opinions|As far as I know, the shop is closed.|Per quanto ne so, il negozio è chiuso.|تا جایی که می‌دانم، مغازه بسته است.
opinions|You have a point.|Non hai tutti i torti.|حق داری.
opinions|I'd rather not talk about it.|Preferirei non parlarne.|ترجیح می‌دهم درباره‌اش حرف نزنم.
opinions|It makes sense.|Ha senso.|منطقی است.
opinions|That doesn't make any sense.|Non ha nessun senso.|اصلاً منطقی نیست.
phone|Can I call you back later?|Posso richiamarti più tardi?|می‌توانم بعداً به تو زنگ بزنم؟
phone|The line is really bad.|La linea è pessima.|خط خیلی بد است.
phone|My battery is about to die.|Il telefono si sta per scaricare.|باتری‌ام دارد تمام می‌شود.
phone|Send me a message when you arrive.|Mandami un messaggio quando arrivi.|وقتی رسیدی پیام بده.
phone|Sorry, I missed your call.|Scusa, non ho sentito la chiamata.|ببخشید، تماست را از دست دادم.
idioms|We're in the same boat.|Siamo sulla stessa barca.|ما در یک قایق هستیم.
idioms|Every cloud has a silver lining.|Non tutto il male vien per nuocere.|در ناامیدی بسی امید است.
advanced|I'll take it with a pinch of salt.|Lo prendo con le pinze.|با احتیاط قبولش می‌کنم.
advanced|By and large, it went well.|Nel complesso, è andata bene.|روی هم رفته، خوب پیش رفت.
`;
// storie: ogni passo ha la battuta dell'altra persona (con traduzione), la risposta giusta e due sbagliate
const STORIES = [
  { id: 'cafe', icon: '☕', title: 'Al bar', lv: 0, steps: [
    { npc: 'Hi! What can I get you?', it: 'Ciao! Cosa ti porto?', fa: 'سلام! چه چیزی برایتان بیاورم؟', ok: 'A cappuccino, please.', no: ["I'm fine, thank you.", "It's ten o'clock."] },
    { npc: 'Sure. Small, medium or large?', it: 'Certo. Piccolo, medio o grande?', fa: 'حتماً. کوچک، متوسط یا بزرگ؟', ok: 'Medium, please.', no: ['Yes, I do.', 'On Tuesday.'] },
    { npc: 'Is that for here or to take away?', it: 'Lo prendi qui o da portare via?', fa: 'اینجا میل می‌کنید یا بیرون‌بر؟', ok: 'For here, thanks.', no: ['Very much.', "I'm from Italy."] },
    { npc: 'Would you like anything to eat?', it: 'Vuoi qualcosa da mangiare?', fa: 'چیزی برای خوردن میل دارید؟', ok: 'A croissant, please.', no: ['I like it a lot.', "No, it's not mine."] },
    { npc: "That's six euros fifty.", it: 'Sono sei euro e cinquanta.', fa: 'می‌شود شش یورو و پنجاه سنت.', ok: 'Here you are. Can I pay by card?', no: ['Nice to meet you.', 'See you yesterday.'] },
  ] },
  { id: 'hotel', icon: '🏨', title: 'In albergo', lv: 0, steps: [
    { npc: 'Good evening. How can I help you?', it: 'Buonasera. Come posso aiutarla?', fa: 'عصر بخیر. چطور می‌توانم کمکتان کنم؟', ok: 'Hi, I have a reservation.', no: ['I help you too.', "It's a beautiful evening."] },
    { npc: 'What name is it under?', it: 'A che nome è?', fa: 'به چه نامی است؟', ok: "It's under Rossi.", no: ['Under the table.', 'It was yesterday.'] },
    { npc: "Thank you. You're in room 214, on the second floor.", it: 'Grazie. Siete nella camera 214, al secondo piano.', fa: 'ممنون. اتاق شما ۲۱۴، طبقه دوم است.', ok: 'Great. What time is breakfast?', no: ['I prefer the first floor of pizza.', "No, I'm not hungry."] },
    { npc: 'Breakfast is from seven to ten.', it: 'La colazione è dalle sette alle dieci.', fa: 'صبحانه از ساعت هفت تا ده است.', ok: 'Perfect. Is there Wi-Fi in the room?', no: ['Seven is my favourite colour.', 'I woke up at ten.'] },
    { npc: "Yes, the password is on your key card. Enjoy your stay!", it: 'Sì, la password è sulla chiave magnetica. Buon soggiorno!', fa: 'بله، رمز روی کارت کلید است. اقامت خوبی داشته باشید!', ok: 'Thank you very much!', no: ['You too, enjoy my stay!', "I don't have a password."] },
  ] },
  { id: 'directions', icon: '🗺️', title: 'Chiedere indicazioni', lv: 0, steps: [
    { npc: 'You look lost. Can I help?', it: 'Sembri perso. Posso aiutarti?', fa: 'به نظر گم شده‌ای. کمک می‌خواهی؟', ok: "Yes, please. I'm looking for the station.", no: ['No, I look very well.', 'I lost the match.'] },
    { npc: 'The train station or the bus station?', it: 'La stazione dei treni o degli autobus?', fa: 'ایستگاه قطار یا ایستگاه اتوبوس؟', ok: 'The train station.', no: ['Both are blue.', 'Yes, please.'] },
    { npc: 'Go straight on and turn left at the traffic lights.', it: 'Vai dritto e gira a sinistra al semaforo.', fa: 'مستقیم برو و سر چراغ راهنمایی به چپ بپیچ.', ok: 'Left at the traffic lights. Is it far?', no: ['I turn left every morning.', 'The lights are on.'] },
    { npc: "No, it's about a ten-minute walk.", it: 'No, sono circa dieci minuti a piedi.', fa: 'نه، حدود ده دقیقه پیاده‌روی است.', ok: 'Great, I can walk then.', no: ["I'm ten years old.", 'I walked yesterday.'] },
    { npc: 'You can also take the number 5 bus.', it: 'Puoi anche prendere l\'autobus numero 5.', fa: 'می‌توانی اتوبوس شماره ۵ را هم سوار شوی.', ok: 'Thanks a lot for your help!', no: ['Five is too many.', 'No, I take the number.'] },
  ] },
  { id: 'friends', icon: '🍕', title: 'Una cena tra amici', lv: 1, steps: [
    { npc: "Hey, come in! I'm so glad you could make it.", it: 'Ciao, entra! Sono così contento che tu sia riuscito a venire.', fa: 'سلام، بیا تو! خیلی خوشحالم که توانستی بیایی.', ok: 'Thanks for inviting me! I brought some dessert.', no: ['I made it with flour.', 'No, I can\'t come in.'] },
    { npc: "Oh, you shouldn't have! Can I get you a drink?", it: 'Oh, non dovevi! Ti porto qualcosa da bere?', fa: 'وای، زحمت کشیدی! نوشیدنی میل داری؟', ok: "I'd love some juice, thanks.", no: ['I should have it.', "Yes, I'm a drink."] },
    { npc: 'So, how did you two meet?', it: 'Allora, come vi siete conosciuti voi due?', fa: 'خب، شما دو نفر چطور با هم آشنا شدید؟', ok: 'We met at a language exchange.', no: ['We meet every day at six.', 'Two people, I think.'] },
    { npc: "That's so sweet! Do you speak English together?", it: 'Che carino! Parlate inglese tra di voi?', fa: 'چه قشنگ! با هم انگلیسی صحبت می‌کنید؟', ok: "Yes, it's the language we have in common.", no: ['Yes, it tastes sweet.', 'No, we speak together.'] },
    { npc: 'Dinner is ready. I hope you like spicy food!', it: 'La cena è pronta. Spero che ti piaccia il piccante!', fa: 'شام آماده است. امیدوارم غذای تند دوست داشته باشی!', ok: 'I love it! It smells amazing.', no: ["I'm ready, are you dinner?", 'I hope so too, I am spicy.'] },
  ] },
  { id: 'doctor', icon: '🩺', title: 'Dal medico', lv: 1, steps: [
    { npc: "Hello, what seems to be the problem?", it: 'Buongiorno, qual è il problema?', fa: 'سلام، مشکل چیست؟', ok: "I've had a sore throat for three days.", no: ['The problem is very nice.', 'I seem well, thank you.'] },
    { npc: 'Do you have a fever as well?', it: 'Ha anche la febbre?', fa: 'تب هم دارید؟', ok: 'Yes, a little, especially at night.', no: ['Yes, I have a fever of coffee.', 'No, I have it as well.'] },
    { npc: 'Are you taking any medicine at the moment?', it: 'Sta prendendo qualche medicina al momento?', fa: 'در حال حاضر دارویی مصرف می‌کنید؟', ok: 'Just some painkillers.', no: ["I'm taking the bus.", 'At the moment it is noon.'] },
    { npc: "OK. It's probably just a virus. Drink plenty of water and rest.", it: 'Ok. Probabilmente è solo un virus. Beva molta acqua e riposi.', fa: 'باشه. احتمالاً فقط یک ویروس است. زیاد آب بنوشید و استراحت کنید.', ok: 'Should I stay home from work?', no: ['I drink plenty of virus.', 'OK, I will run a marathon.'] },
    { npc: 'Yes, take two days off. Come back if you feel worse.', it: 'Sì, si prenda due giorni. Torni se si sente peggio.', fa: 'بله، دو روز مرخصی بگیرید. اگر حالتان بدتر شد برگردید.', ok: 'I will. Thank you, doctor.', no: ['I feel two days.', 'Worse is better.'] },
  ] },
  { id: 'shop', icon: '🛍️', title: 'Cambiare un acquisto', lv: 1, steps: [
    { npc: 'Hi there, can I help you with anything?', it: 'Salve, posso aiutarla?', fa: 'سلام، کمکی از دستم برمی‌آید؟', ok: "Yes, I'd like to return this jumper.", no: ['I can help you too.', 'Anything is fine.'] },
    { npc: "Sure. What's wrong with it?", it: 'Certo. Che problema ha?', fa: 'حتماً. مشکلش چیست؟', ok: "It's too small for me.", no: ['Nothing, I love wrong things.', 'It was right yesterday.'] },
    { npc: 'Do you have the receipt?', it: 'Ha lo scontrino?', fa: 'رسید را دارید؟', ok: "Yes, here it is.", no: ['I received it.', 'No, I have a recipe.'] },
    { npc: 'Would you like a refund or a different size?', it: 'Preferisce un rimborso o un\'altra taglia?', fa: 'پولتان را پس می‌خواهید یا سایز دیگری؟', ok: "A bigger size, if you have one.", no: ['Yes, please.', 'A refund size.'] },
    { npc: "Here's a large. The fitting rooms are over there.", it: 'Ecco una L. I camerini sono laggiù.', fa: 'این سایز بزرگ است. اتاق پرو آن طرف است.', ok: "Great, I'll try it on.", no: ['I fit over there.', 'The room is large, thanks.'] },
  ] },
  { id: 'interview', icon: '💼', title: 'Colloquio di lavoro', lv: 2, steps: [
    { npc: 'Thanks for coming in. Could you tell me a bit about yourself?', it: 'Grazie di essere venuto. Può parlarmi un po\' di sé?', fa: 'ممنون که آمدید. می‌شود کمی درباره خودتان بگویید؟', ok: "Of course. I've worked in sales for five years.", no: ["Yes, I'm a bit.", 'I came in by car.'] },
    { npc: 'Why do you want to work for us?', it: 'Perché vuole lavorare per noi?', fa: 'چرا می‌خواهید برای ما کار کنید؟', ok: "I really admire your company's values.", no: ['Because I work for us.', "I don't want to, actually."] },
    { npc: "What's your biggest strength?", it: 'Qual è il suo punto di forza principale?', fa: 'بزرگ‌ترین نقطه قوت شما چیست؟', ok: "I'm good at solving problems under pressure.", no: ['I can lift 50 kilos.', 'My biggest strength is weak.'] },
    { npc: 'And a weakness?', it: 'E un punto debole?', fa: 'و یک نقطه ضعف؟', ok: "Sometimes I take on too much, but I'm learning to delegate.", no: ["I don't have any weekends.", 'Yes, a weakness.'] },
    { npc: 'Do you have any questions for us?', it: 'Ha qualche domanda per noi?', fa: 'سؤالی از ما دارید؟', ok: 'Yes, what would a typical day look like?', no: ['No, I have answers.', 'What is your name, again?'] },
  ] },
];

