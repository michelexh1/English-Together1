// English Together – livello A1 "Primi passi"
// parole: inglese | italiano | farsi | esempio — frasi: inglese | italiano | farsi
const A1_CATS = [{ id: 'first', icon: '👋', name: 'Primi passi', lv: 0 }];
const A1_WORDS = `
hello|ciao, salve|سلام|Hello, my name is Sara.
goodbye|arrivederci|خداحافظ|Goodbye, see you tomorrow!
please|per favore|لطفاً|A coffee, please.
thank you|grazie|متشکرم، ممنون|Thank you for the gift.
sorry|scusa, mi dispiace|ببخشید، متأسفم|Sorry, I'm late.
yes|sì|بله، آره|Yes, I like it.
no|no|نخیر|No, thank you.
excuse me|mi scusi|ببخشید (برای صدا زدن)|Excuse me, where is the station?
welcome|benvenuto|خوش آمدی|Welcome to our house!
OK|va bene|باشه|OK, let's go.
I|io|من|I am Italian.
you|tu, voi|تو، شما|Are you tired?
he|lui|او (مرد)|He is my brother.
she|lei|او (زن)|She is a teacher.
we|noi|ما|We live in Rome.
they|loro|آن‌ها|They are at home.
my|mio, mia|مال من|This is my bag.
your|tuo, tua|مال تو|Is this your phone?
his|suo (di lui)|مال او (مرد)|His name is Ali.
her|suo (di lei)|مال او (زن)|Her car is red.
our|nostro|مال ما|Our flat is small.
this|questo|این|This is my friend.
that|quello|آن|That house is very big.
these|questi|این‌ها|These shoes are new.
those|quelli|آن‌ها (اشاره به دور)|Those apples are good.
be|essere|بودن|I want to be a doctor.
have|avere|داشتن|I have a sister.
can|potere, sapere (fare)|توانستن|I can swim.
go to bed|andare a letto|به رختخواب رفتن|I go to bed at eleven.
take a shower|fare la doccia|دوش گرفتن|I take a shower every morning.
brush your teeth|lavarsi i denti|مسواک زدن|Brush your teeth before bed.
repeat|ripetere|تکرار کردن|Can you repeat, please?
spell|fare lo spelling|هجی کردن|How do you spell your name?
count|contare|شمردن|Can you count to ten in English?
draw|disegnare|نقاشی کشیدن|My son likes to draw animals.
jump|saltare|پریدن|The cat can jump very high.
cut|tagliare|بریدن|Cut the bread, please.
show|mostrare|نشان دادن|Show me your photos.
go out|uscire|بیرون رفتن|We go out on Saturday night.
come back|tornare|برگشتن|Come back soon!
zero|zero|صفر|My phone number starts with zero.
one|uno|یک|I have one brother.
two|due|دو|Two coffees, please.
three|tre|سه|We have three children.
four|quattro|چهار|The table has four chairs.
five|cinque|پنج|I work five days a week.
six|sei|شش|I get up at six.
seven|sette|هفت|A week has seven days.
eight|otto|هشت|The shop opens at eight.
nine|nove|عدد نُه|The film starts at nine.
ten|dieci|ده|It costs ten euros.
eleven|undici|یازده|My son is eleven.
twelve|dodici|دوازده|A year has twelve months.
fifteen|quindici|پانزده|Wait fifteen minutes, please.
twenty|venti|بیست|She is twenty years old.
thirty|trenta|سی|April has thirty days.
fifty|cinquanta|پنجاه|My father is fifty.
hundred|cento|صد|It costs a hundred euros.
thousand|mille|هزار|A thousand people live in this village.
first|primo|اول|This is my first time in London.
second|secondo|دوم|Take the second street on the left.
third|terzo|سوم|We live on the third floor.
half|metà, mezzo|نصف، نیم|Half a kilo of apples, please.
red|rosso|قرمز|I love your red dress.
blue|blu, azzurro|آبی|The sky is blue today.
green|verde|سبز|Green is my favourite colour.
yellow|giallo|زرد|Bananas are yellow.
black|nero|سیاه، مشکی|I have a black cat.
white|bianco|سفید|Snow is white.
brown|marrone|قهوه‌ای|He has brown eyes.
pink|rosa (colore)|صورتی|She has a pink bag.
orange|arancione, arancia|نارنجی، پرتقال|I'd like an orange juice.
grey|grigio|خاکستری|The sky is grey this morning.
colour|colore|رنگ|What colour is your car?
Monday|lunedì|دوشنبه|I start work on Monday.
Tuesday|martedì|سه‌شنبه|See you on Tuesday.
Wednesday|mercoledì|چهارشنبه|We have an English lesson on Wednesday.
Thursday|giovedì|پنج‌شنبه|The museum is closed on Thursday.
Friday|venerdì|جمعه|Friday is my favourite day.
Saturday|sabato|شنبه|We go to the market on Saturday.
Sunday|domenica|یکشنبه|On Sunday we sleep late.
January|gennaio|ژانویه|My birthday is in January.
February|febbraio|فوریه|February is a short month.
March|marzo|مارس|Spring starts in March.
April|aprile|آوریل|April has thirty days.
May|maggio|مه (ماه)|We go on holiday in May.
June|giugno|ژوئن|School finishes in June.
July|luglio|ژوئیه|It's very hot in July.
August|agosto|اوت|Many shops close in August.
September|settembre|سپتامبر|School starts in September.
October|ottobre|اکتبر|It often rains in October.
November|novembre|نوامبر|November is cold and grey.
December|dicembre|دسامبر|Christmas is in December.
spring|primavera|بهار|Flowers grow in spring.
summer|estate|تابستان|We go to the beach in summer.
autumn|autunno|پاییز|Leaves fall in autumn.
winter|inverno|زمستان|It's cold in winter.
date|data|تاریخ|What's the date today?
o'clock|in punto (ore)|ساعت (سر ساعت)|It's three o'clock.
quarter|quarto|ربع|It's a quarter past five.
grandmother|nonna|مادربزرگ|My grandmother makes great cakes.
grandfather|nonno|پدربزرگ|My grandfather is ninety.
uncle|zio|عمو، دایی|My uncle lives in Milan.
aunt|zia|عمه، خاله|My aunt has two dogs.
cousin|cugino, cugina|پسرعمو، دخترخاله، …|My cousin is my best friend.
boy|ragazzo, bambino|پسر|The boy is playing football.
girl|ragazza, bambina|دختر|The girl has long hair.
teacher|insegnante|معلم|My teacher is very kind.
student|studente|دانش‌آموز، دانشجو|I am a student.
face|viso|صورت|Wash your face.
nose|naso|بینی|My nose is cold.
mouth|bocca|دهان|Open your mouth, please.
ear|orecchio|گوش|My ear hurts.
arm|braccio|بازو|He broke his arm.
leg|gamba|ساق پا|My leg hurts after running.
foot|piede|پا، کف پا|My foot is cold.
tooth|dente|دندان|I have a bad tooth.
finger|dito|انگشت|I cut my finger.
body|corpo|بدن|Sport is good for your body.
banana|banana|موز|I eat a banana every morning.
tomato|pomodoro|گوجه‌فرنگی|I need tomatoes for the sauce.
potato|patata|سیب‌زمینی|Do you like potatoes?
soup|zuppa|سوپ|This soup is very hot.
juice|succo|آبمیوه|A glass of juice, please.
wine|vino|شراب|Red wine or white wine?
beer|birra|آبجو|Two beers, please.
cake|torta|کیک|I made a cake for your birthday.
pizza|pizza|پیتزا|Let's order a pizza tonight.
pasta|pasta|ماکارونی، پاستا|Italians eat a lot of pasta.
salad|insalata|سالاد|A green salad, please.
sandwich|panino|ساندویچ|I have a sandwich for lunch.
butter|burro|کره|Bread and butter, please.
ice cream|gelato|بستنی|Let's have an ice cream.
chocolate|cioccolato|شکلات|I love dark chocolate.
fork|forchetta|چنگال|I need a fork, please.
knife|coltello|چاقو|This knife is very sharp.
spoon|cucchiaio|قاشق|Can I have a spoon?
bottle|bottiglia|بطری|A bottle of water, please.
kilo|chilo|کیلو|A kilo of apples, please.
sofa|divano|مبل، کاناپه|The cat sleeps on the sofa.
lamp|lampada|چراغ|Turn on the lamp, please.
television|televisione|تلویزیون|We watch television in the evening.
fridge|frigorifero|یخچال|The milk is in the fridge.
shower|doccia|دوش (حمام)|The shower is broken.
toilet|bagno, WC|توالت، دستشویی|Where is the toilet, please?
stairs|scale|پله‌ها|Take the stairs, the lift is broken.
flat|appartamento|آپارتمان|Our flat has two bedrooms.
box|scatola|جعبه|Put the books in the box.
clock|orologio (da muro)|ساعت دیواری|The clock in the kitchen is slow.
pen|penna|خودکار|Can I use your pen?
paper|carta|کاغذ|I need a piece of paper.
desk|scrivania|میز تحریر|My computer is on the desk.
trousers|pantaloni|شلوار|These trousers are too long.
jeans|jeans|شلوار جین|I usually wear jeans.
skirt|gonna|دامن|She has a red skirt.
T-shirt|maglietta|تی‌شرت|It's hot: wear a T-shirt.
hat|cappello|کلاه|Take a hat, it's sunny.
jacket|giacca|کاپشن، کت|Take your jacket, it's cold.
socks|calzini|جوراب|I need new socks.
glasses|occhiali|عینک|I can't read without my glasses.
supermarket|supermercato|سوپرمارکت|I go to the supermarket on Saturday.
restaurant|ristorante|رستوران|Let's go to a restaurant tonight.
museum|museo|موزه|The museum is closed on Monday.
church|chiesa|کلیسا|There is an old church in the square.
square|piazza|میدان|Let's meet in the main square.
pharmacy|farmacia|داروخانه|Is there a pharmacy near here?
cinema|cinema|سینما|Let's go to the cinema on Friday.
library|biblioteca|کتابخانه|I study in the library.
nice|carino, simpatico|خوب، دوست‌داشتنی|Your sister is very nice.
funny|divertente, buffo|بامزه|My brother is very funny.
kind|gentile|مهربان|She is very kind to everyone.
fat|grasso|چاق|My cat is very fat.
thin|magro|لاغر|He is tall and thin.
strong|forte|قوی|My father is very strong.
great|fantastico|عالی|That's a great idea!
fine|bene (stare bene)|خوب (حال)|I'm fine, thanks.
wet|bagnato|خیس|My shoes are wet.
dry|asciutto|خشک|Is my shirt dry?
heavy|pesante|سنگین|This bag is very heavy.
expensive|caro (prezzo)|گران|This hotel is too expensive.
sunny|soleggiato|آفتابی|It's sunny today.
cloudy|nuvoloso|ابری|It's cloudy and grey.
windy|ventoso|بادی، طوفانی|It's very windy today.
rainy|piovoso|بارانی|I don't like rainy days.
bird|uccello|پرنده|A bird is singing in the garden.
horse|cavallo|اسب|Can you ride a horse?
cow|mucca|گاو|The cow is eating grass.
mouse|topo|موش|There is a mouse in the kitchen!
rabbit|coniglio|خرگوش|My daughter has a white rabbit.
what|cosa, che cosa|چه، چی|What is your name?
who|chi|چه کسی|Who is that man?
how much|quanto (costa)|چقدر|How much is this?
how many|quanti|چند تا|How many brothers do you have?
how old|quanti anni|چند سال|How old are you?
in|in, dentro|در، داخل|The keys are in my bag.
on|su, sopra|روی|The book is on the table.
under|sotto|زیر|The cat is under the bed.
next to|accanto a|کنار|The bank is next to the station.
behind|dietro|پشت|The garden is behind the house.
in front of|davanti a|جلوی|I'll wait in front of the cinema.
between|tra, fra|بین|The shop is between the bank and the bar.
from|da (provenienza)|از|I am from Italy.
to|a, verso|به|I go to work by bus.
at|a (ora, luogo)|در (زمان یا مکان)|See you at seven.
and|e|و|Tea and milk, please.
there is|c'è|هست، وجود دارد|There is a bank near here.
there are|ci sono|هستند، وجود دارند|There are two beds in the room.
Italy|Italia|ایتالیا|I live in Italy.
Iran|Iran|ایران|She is from Iran.
Italian|italiano|ایتالیایی|I speak Italian.
Persian|persiano (farsi)|فارسی|She speaks Persian.
English|inglese|انگلیسی|We are learning English together.
`;
const A1_PHRASES = `
Hi, how are you?|Ciao, come stai?|سلام، حالت چطوره؟
I'm fine, thank you. And you?|Sto bene, grazie. E tu?|خوبم، ممنون. تو چطوری؟
What's your name?|Come ti chiami?|اسمت چیه؟
My name is Anna.|Mi chiamo Anna.|اسم من آنا است.
Nice to meet you.|Piacere di conoscerti.|از آشنایی‌ات خوشحالم.
Where are you from?|Di dove sei?|اهل کجایی؟
I'm from Italy.|Vengo dall'Italia.|من اهل ایتالیا هستم.
I'm from Iran.|Vengo dall'Iran.|من اهل ایران هستم.
How old are you?|Quanti anni hai?|چند سالته؟
I'm twenty-eight years old.|Ho ventotto anni.|بیست و هشت سالمه.
Do you speak English?|Parli inglese?|انگلیسی صحبت می‌کنی؟
I speak a little English.|Parlo un po' di inglese.|کمی انگلیسی صحبت می‌کنم.
I don't understand.|Non capisco.|نمی‌فهمم.
Can you speak slowly, please?|Puoi parlare più lentamente, per favore?|میشه لطفاً آهسته‌تر صحبت کنی؟
What does this mean?|Cosa significa questo?|این یعنی چی؟
How do you say this in English?|Come si dice questo in inglese?|این به انگلیسی چی میشه؟
Good morning!|Buongiorno!|صبح بخیر!
Good night!|Buonanotte!|شب بخیر!
See you later!|A dopo!|بعداً می‌بینمت!
Have a nice day!|Buona giornata!|روز خوبی داشته باشی!
What time is it?|Che ore sono?|ساعت چنده؟
It's ten o'clock.|Sono le dieci.|ساعت ده است.
How much is it?|Quanto costa?|قیمتش چنده؟
I would like a coffee, please.|Vorrei un caffè, per favore.|یک قهوه می‌خواهم، لطفاً.
Where is the toilet?|Dov'è il bagno?|دستشویی کجاست؟
I'm hungry.|Ho fame.|گرسنه‌ام.
I'm cold.|Ho freddo.|سردمه.
I love you.|Ti amo.|دوستت دارم.
Happy birthday!|Buon compleanno!|تولدت مبارک!
What day is it today?|Che giorno è oggi?|امروز چه روزیه؟
Today is Monday.|Oggi è lunedì.|امروز دوشنبه است.
I have two brothers.|Ho due fratelli.|دو تا برادر دارم.
I live in Rome.|Abito a Roma.|در رم زندگی می‌کنم.
I work in an office.|Lavoro in un ufficio.|در یک اداره کار می‌کنم.
I like music.|Mi piace la musica.|موسیقی دوست دارم.
I don't like coffee.|Non mi piace il caffè.|قهوه دوست ندارم.
Can you help me, please?|Puoi aiutarmi, per favore?|میشه لطفاً کمکم کنی؟
Let's go!|Andiamo!|بریم!
Wait a minute.|Aspetta un attimo.|یک لحظه صبر کن.
Excuse me, where is the bus stop?|Scusi, dov'è la fermata dell'autobus?|ببخشید، ایستگاه اتوبوس کجاست؟
`;
