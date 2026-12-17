// English Together – «Metti insieme»: dopo ogni regola, frasi che uniscono il tempo appena spiegato, le parole già viste e le domande (what, who, where, when, why, how)
// A|domanda (può mancare)|compito in italiano|compito in farsi|parole che servono (gruppi con ;, alternative con /)|esempio = «Ora tocca a te», frase propria
// *id = domande del riepilogo: frase con ___|giusta;sbagliate|perché in italiano|perché in farsi
// #id (usato in curriculum.js con X|id), poi inglese|italiano|farsi. Solo parole e regole già incontrate: lo verifica controlli/ordine.js
const PRACTICE_SRC = `
#be
I'm happy.|Sono felice.|خوشحالم.
She is beautiful.|Lei è bella.|او زیباست.
We are fine, thanks.|Noi stiamo bene, grazie.|ما خوبیم، ممنون.
They are nice.|Loro sono simpatici.|آن‌ها مهربان هستند.
You are great!|Sei fantastico!|تو عالی هستی!
He is sad.|Lui è triste.|او ناراحت است.
A|How are you?|Rispondi dicendo come stai.|بگو حالت چطور است.|I'm/I am|I'm fine, thank you.
A|Tom is happy. And Anna?|Di' com'è Anna: felice, triste, simpatica…|بگو آنا چطور است: خوشحال، ناراحت، مهربان…|she is/she's/Anna is|She is happy.
#be_neg
The baby isn't sad.|Il bambino non è triste.|نوزاد ناراحت نیست.
I'm not cold.|Non ho freddo.|سردم نیست.
They aren't bad people.|Loro non sono persone cattive.|آن‌ها آدم‌های بدی نیستند.
She isn't a girl, she is a woman.|Non è una ragazza, è una donna.|او دختر نیست، زن است.
We aren't happy.|Noi non siamo felici.|ما خوشحال نیستیم.
He isn't a bad boy.|Non è un cattivo ragazzo.|او پسر بدی نیست.
A|You are sad.|Non è vero! Rispondi che non sei triste.|درست نیست! بگو که ناراحت نیستی.|I'm not/I am not|No, I'm not sad. I'm happy!
A|Tom is a girl.|Correggi: Tom non è una ragazza.|اصلاح کن: تام دختر نیست.|isn't/is not/he's not|Tom isn't a girl. He's a boy.
#be_q
Are you happy?|Sei felice?|خوشحالی؟
Is she a nice person?|Lei è una persona simpatica?|او آدم مهربانی است؟
Are they good kids?|Sono bravi bambini?|آن‌ها بچه‌های خوبی هستند؟
Is he sad?|Lui è triste?|او ناراحت است؟
Are you cold? Yes, I am.|Hai freddo? Sì.|سردت است؟ بله.
Is the lady nice? No, she isn't.|La signora è simpatica? No.|آن خانم مهربان است؟ نه.
A|Are you happy?|Rispondi di sì o di no con la risposta breve.|با پاسخ کوتاه بگو بله یا نه.|yes/no;I am/I'm not|Yes, I am.
A||Chiedi a un'amica se ha freddo.|از دوستت بپرس سردش است یا نه.|are you;cold|Are you cold?
#poss
This is my phone.|Questo è il mio telefono.|این تلفن من است.
Is this your key?|Questa è la tua chiave?|این کلید توست؟
Her bag is beautiful.|La sua borsa è bella. (di lei)|کیفش قشنگ است. (مال آن زن)
These aren't my glasses.|Questi non sono i miei occhiali.|این عینک من نیست.
That isn't his pen.|Quella non è la sua penna. (di lui)|آن خودکار او نیست. (مال آن مرد)
Our desk is nice.|La nostra scrivania è bella.|میز ما قشنگ است.
A|Is this your phone?|Rispondi: sì o no.|جواب بده: بله یا نه.|yes/no|Yes, it is. It's my phone.
A|This is Tom's bag.|Correggi: la borsa è di Anna.|اصلاح کن: کیف مال آناست.|Anna's/her|No, it's Anna's bag.
#who
My friend is Italian.|Il mio amico è italiano.|دوستم ایتالیایی است.
Is she your teacher?|Lei è la tua insegnante?|او معلم توست؟
They aren't French.|Loro non sono francesi.|آن‌ها فرانسوی نیستند.
Her name is Sara.|Lei si chiama Sara.|اسمش سارا است.
This student is English.|Questo studente è inglese.|این دانشجو انگلیسی است.
His girlfriend is Spanish.|La sua ragazza è spagnola. (di lui)|دوست‌دخترش اسپانیایی است.
A|Are you Italian?|Rispondi e di' di che nazionalità sei.|جواب بده و بگو اهل کدام کشوری.|yes/no;I'm/I am|Yes, I am. I'm Italian.
A||Parla di un tuo amico: nome e nazionalità.|درباره یک دوستت بگو: اسم و ملیت.|my friend/his name/her name/he is/she is/he's/she's|My friend is Sara. She is Persian.
#qbe
What is this?|Cos'è questo?|این چیست؟
Who is that man?|Chi è quell'uomo?|آن مرد کیست؟
Where is my phone?|Dov'è il mio telefono?|تلفنم کجاست؟
Why are you sad?|Perché sei triste?|چرا ناراحتی؟
How is your friend?|Come sta il tuo amico?|حال دوستت چطور است؟
Who are those people?|Chi sono quelle persone?|آن آدم‌ها کی هستند؟
A|Where are you from?|Rispondi dicendo da dove vieni.|بگو اهل کجایی.|from|I'm from Italy.
A||Chiedi a una persona come si chiama.|از کسی اسمش را بپرس.|what;name|What's your name?
#num
How old is your teacher?|Quanti anni ha la tua insegnante?|معلمت چند سالش است؟
She is thirty.|Lei ha trent'anni.|سی سالش است.
How much is this bag?|Quanto costa questa borsa?|این کیف چند است؟
It's fifteen euros.|Costa quindici euro.|پانزده یورو است.
What is your phone number?|Qual è il tuo numero di telefono?|شماره تلفنت چند است؟
Those boys are eleven.|Quei ragazzi hanno undici anni.|آن پسرها یازده ساله‌اند.
A|How old are you?|Di' quanti anni hai.|بگو چند سالت است.|I'm/I am|I'm thirty.
A||Chiedi quanto costa la borsa.|بپرس کیف چند است.|how much|How much is the bag?
#ps
I work in Rome.|Io lavoro a Roma.|من در رم کار می‌کنم.
She studies English.|Lei studia inglese.|او انگلیسی می‌خواند.
They live in Germany.|Loro vivono in Germania.|آن‌ها در آلمان زندگی می‌کنند.
My friend likes Italy.|Al mio amico piace l'Italia.|دوستم ایتالیا را دوست دارد.
He loves his phone.|Lui adora il suo telefono.|او عاشق تلفنش است.
My teacher comes from England.|La mia insegnante viene dall'Inghilterra.|معلمم اهل انگلستان است.
A|I live in London. And you?|Di' dove vivi.|بگو کجا زندگی می‌کنی.|I live|I live in Rome.
A||Di' una cosa che piace a un tuo amico.|بگو دوستت چه چیزی را دوست دارد.|likes/loves|My friend likes English.
#ps_neg
I don't get up at seven.|Non mi alzo alle sette.|ساعت هفت بیدار نمی‌شوم.
She doesn't live in Italy.|Lei non vive in Italia.|او در ایتالیا زندگی نمی‌کند.
We don't want this box.|Noi non vogliamo questa scatola.|ما این جعبه را نمی‌خواهیم.
He doesn't like his phone.|A lui non piace il suo telefono.|او تلفنش را دوست ندارد.
They don't go out.|Loro non escono.|آن‌ها بیرون نمی‌روند.
My friend doesn't need a pen.|Al mio amico non serve una penna.|دوستم خودکار لازم ندارد.
A||Di' una cosa che non ti piace.|بگو چه چیزی را دوست نداری.|I don't/I do not|I don't like my desk.
A||Di' una cosa che un tuo amico non fa.|بگو دوستت چه کاری نمی‌کند.|doesn't/does not|My friend doesn't study English.
#ps_q
Do you study English?|Studi inglese?|انگلیسی می‌خوانی؟
Does she work in Rome?|Lei lavora a Roma?|او در رم کار می‌کند؟
Do they need these keys?|A loro servono queste chiavi?|آن‌ها این کلیدها را لازم دارند؟
Does your friend need a pen?|Al tuo amico serve una penna?|دوستت خودکار لازم دارد؟
Do you wake up at six? Yes, I do.|Ti svegli alle sei? Sì.|ساعت شش بیدار می‌شوی؟ بله.
Does he like Italy? No, he doesn't.|A lui piace l'Italia? No.|او ایتالیا را دوست دارد؟ نه.
A|Do you live in Italy?|Rispondi e di' dove vivi.|جواب بده و بگو کجا زندگی می‌کنی.|yes/no|Yes, I do. I live in Rome.
A||Chiedi a un amico se lavora.|از دوستت بپرس کار می‌کند یا نه.|do you work|Do you work?
#qw
What do you want?|Cosa vuoi?|چه می‌خواهی؟
When do you get up?|Quando ti alzi?|کی بیدار می‌شوی؟
Where does he work?|Dove lavora lui?|او کجا کار می‌کند؟
Why does she study English?|Perché lei studia inglese?|چرا او انگلیسی می‌خواند؟
How do you go to work?|Come vai al lavoro?|چطور سر کار می‌روی؟
What time do you go to bed?|A che ora vai a letto?|ساعت چند می‌خوابی؟
A|What time do you get up?|Di' a che ora ti alzi.|بگو ساعت چند بیدار می‌شوی.|at|I get up at seven o'clock.
A||Chiedi a una persona dove abita.|از کسی بپرس کجا زندگی می‌کند.|where;do you;live|Where do you live?
#have
She has a beautiful name.|Lei ha un bel nome.|او اسم قشنگی دارد.
He has two phones.|Lui ha due telefoni.|او دو تلفن دارد.
I have a brother.|Io ho un fratello.|من یک برادر دارم.
My parents have two daughters.|I miei genitori hanno due figlie.|پدر و مادرم دو دختر دارند.
We have three children.|Noi abbiamo tre figli.|ما سه بچه داریم.
My sister has a good husband.|Mia sorella ha un bravo marito.|خواهرم شوهر خوبی دارد.
A|I have two brothers. And you?|Parla dei tuoi fratelli, delle tue sorelle o dei tuoi figli.|درباره خواهر و برادر یا بچه‌هایت بگو.|I have/I've/I don't have|I have a sister.
A||Di' una cosa che ha un tuo amico.|بگو دوستت چه چیزی دارد.|has|My friend has two phones.
#have_q
Do you have a pen?|Hai una penna?|خودکار داری؟
We don't have time.|Non abbiamo tempo.|وقت نداریم.
Does your friend have children?|Il tuo amico ha figli?|دوستت بچه دارد؟
My aunt doesn't have a husband.|Mia zia non ha un marito.|عمه‌ام شوهر ندارد.
How many cousins do you have?|Quanti cugini hai?|چند پسرعمو و دخترعمو داری؟
Does he have a key? No, he doesn't.|Lui ha una chiave? No.|او کلید دارد؟ نه.
A|Do you have children?|Rispondi: sì o no.|جواب بده: بله یا نه.|yes/no|Yes, I do. I have a son.
A||Chiedi a una persona quanti fratelli ha.|از کسی بپرس چند برادر دارد.|how many;do you have|How many brothers do you have?
#plural
These pencils are red.|Queste matite sono rosse.|این مدادها قرمز هستند.
Those boxes are green.|Quelle scatole sono verdi.|آن جعبه‌ها سبز هستند.
The children have three toys.|I bambini hanno tre giocattoli.|بچه‌ها سه اسباب‌بازی دارند.
What colour are your glasses?|Di che colore sono i tuoi occhiali?|عینکت چه رنگی است؟
How many umbrellas do you have?|Quanti ombrelli hai?|چند چتر داری؟
Why does she have two wallets?|Perché lei ha due portafogli?|چرا او دو کیف پول دارد؟
A|What colour is your phone?|Di' di che colore è il tuo telefono.|بگو تلفنت چه رنگی است.|red/blue/green/yellow/black/white/brown/pink/orange/grey/purple/silver|It's black.
A|How many pens do you have?|Rispondi con un numero.|با یک عدد جواب بده.|I have/I don't have/I've|I have three pens.
#imper
Listen to your teacher.|Ascolta la tua insegnante.|به معلمت گوش کن.
Write your name, please.|Scrivi il tuo nome, per favore.|اسمت را بنویس، لطفاً.
Don't drink that!|Non bere quello!|آن را ننوش!
Let's dance!|Balliamo!|بیا برقصیم!
Speak English, please.|Parla inglese, per favore.|انگلیسی حرف بزن، لطفاً.
Don't go to bed now.|Non andare a letto adesso.|الان نخواب.
A||Proponi a un amico di uscire insieme.|به دوستت پیشنهاد بده با هم بیرون بروید.|let's|Let's go out!
A||Di' a un bambino di non giocare adesso.|به یک بچه بگو الان بازی نکند.|don't/do not;play|Don't play now, please.
#obj
My mother loves us.|Mia madre ci ama.|مادرم ما را دوست دارد.
Where is Tom? I need him.|Dov'è Tom? Ho bisogno di lui.|تام کجاست؟ به او احتیاج دارم.
My sister lives with me.|Mia sorella vive con me.|خواهرم با من زندگی می‌کند.
Who is she? I like her.|Chi è lei? Mi piace.|او کیست؟ از او خوشم می‌آید.
Show me your phone, please.|Mostrami il tuo telefono, per favore.|تلفنت را به من نشان بده، لطفاً.
Why does he want them?|Perché lui li vuole?|چرا او آن‌ها را می‌خواهد؟
A|Do you like your teacher?|Rispondi usando him o her.|با him یا her جواب بده.|him/her|Yes, I like her.
A||Chiedi a qualcuno di ascoltarti.|از کسی بخواه به تو گوش کند.|listen to me|Listen to me, please.
#there
There is a clock in the bedroom.|C'è un orologio in camera da letto.|در اتاق خواب یک ساعت هست.
There are two bathrooms in the flat.|Ci sono due bagni nell'appartamento.|در آپارتمان دو حمام هست.
There is a garden.|C'è un giardino.|یک باغچه هست.
There are four windows in the kitchen.|Ci sono quattro finestre in cucina.|در آشپزخانه چهار پنجره هست.
There is an umbrella in the bathroom.|C'è un ombrello in bagno.|در حمام یک چتر هست.
There are three rooms in my house.|Ci sono tre stanze in casa mia.|در خانه من سه اتاق هست.
A|What is in your bedroom?|Di' una cosa che c'è nella tua camera.|بگو در اتاق خوابت چه هست.|there is/there's/there are|There is a desk in my bedroom.
A||Di' quante stanze ci sono in casa tua.|بگو در خانه‌ات چند اتاق هست.|there are/there is/there's|There are four rooms in my house.
#there_q
Is there a garden? Yes, there is.|C'è un giardino? Sì.|باغچه هست؟ بله.
There isn't a television in my room.|Non c'è un televisore in camera mia.|در اتاقم تلویزیون نیست.
Are there two bathrooms in your house?|Ci sono due bagni in casa tua?|در خانه‌ات دو حمام هست؟
How many chairs are there?|Quante sedie ci sono?|چند صندلی هست؟
There aren't any stairs.|Non ci sono scale.|پله‌ای نیست.
Is there a shower in this bathroom?|C'è una doccia in questo bagno?|در این حمام دوش هست؟
A|Is there a garden in your house?|Rispondi con la risposta breve.|با پاسخ کوتاه جواب بده.|yes/no;there is/there isn't|No, there isn't.
A||Chiedi se c'è un bagno.|بپرس حمام هست یا نه.|is there|Is there a bathroom?
#prep
The bag is under the bed.|La borsa è sotto il letto.|کیف زیر تخت است.
The mirror is next to the door.|Lo specchio è accanto alla porta.|آینه کنار در است.
What is behind the sofa?|Cosa c'è dietro il divano?|پشت مبل چیست؟
Where are my glasses? They're on the table.|Dove sono i miei occhiali? Sono sul tavolo.|عینکم کجاست؟ روی میز است.
The garage is in front of the house.|Il garage è davanti alla casa.|گاراژ جلوی خانه است.
Who is at the door?|Chi è alla porta?|کی دم در است؟
A|Where is your phone?|Di' dov'è il tuo telefono adesso.|بگو تلفنت الان کجاست.|on/in/under/next to/behind/between/at/opposite/above|It's on the table.
A|Where is your bed?|Di' dov'è il tuo letto.|بگو تختت کجاست.|on/in/under/next to/behind/between/at/opposite/above|It's next to the window.
#time
When is your birthday?|Quand'è il tuo compleanno?|تولدت کی است؟
My birthday is in October.|Il mio compleanno è a ottobre.|تولدم در ماه اکتبر است.
What do you do on Sundays?|Cosa fai la domenica?|یکشنبه‌ها چه کار می‌کنی؟
We don't work on Saturday.|Noi non lavoriamo il sabato.|ما شنبه کار نمی‌کنیم.
He gets up at six in the morning.|Lui si alza alle sei del mattino.|او ساعت شش صبح بیدار می‌شود.
Why do they work at night?|Perché loro lavorano di notte?|چرا آن‌ها شب‌ها کار می‌کنند؟
A|When is your birthday?|Di' il mese del tuo compleanno.|ماه تولدت را بگو.|in/on|My birthday is in May.
A|What do you do on Sunday?|Di' una cosa che fai la domenica.|بگو یکشنبه چه کار می‌کنی.|I|I sleep and I watch TV.
#can
I can swim.|So nuotare.|شنا بلدم.
My sister can play the guitar.|Mia sorella sa suonare la chitarra.|خواهرم گیتار زدن بلد است.
They can speak English and Persian.|Loro sanno parlare inglese e persiano.|آن‌ها می‌توانند انگلیسی و فارسی حرف بزنند.
We can go out on Sunday.|Possiamo uscire domenica.|یکشنبه می‌توانیم بیرون برویم.
Tom can draw and paint.|Tom sa disegnare e dipingere.|تام طراحی و نقاشی بلد است.
The children can count.|I bambini sanno contare.|بچه‌ها شمردن بلدند.
A||Di' una cosa che sai fare bene.|بگو چه کاری را خوب بلدی.|I can|I can cook.
A||Di' una cosa che sa fare qualcuno della tua famiglia.|بگو یکی از خانواده‌ات چه کاری بلد است.|can|My brother can play football.
#can_q
Can your sister swim?|Tua sorella sa nuotare?|خواهرت شنا بلد است؟
I can't ski.|Non so sciare.|اسکی بلد نیستم.
What can you cook?|Cosa sai cucinare?|چه غذایی بلدی بپزی؟
He can't come today.|Lui oggi non può venire.|او امروز نمی‌تواند بیاید.
Can you play football? Yes, I can.|Sai giocare a calcio? Sì.|فوتبال بلدی؟ بله.
Why can't you sleep?|Perché non riesci a dormire?|چرا نمی‌توانی بخوابی؟
A|Can you swim?|Rispondi con la risposta breve.|با پاسخ کوتاه جواب بده.|yes/no;I can/I can't|Yes, I can.
A||Chiedi a un amico di venire a casa tua domani.|از دوستت بخواه فردا به خانه‌ات بیاید.|can you;come|Can you come to my house tomorrow?
#would
Would you like a sandwich?|Vuoi un panino?|ساندویچ میل داری؟
What would you like?|Cosa vorresti?|چه میل داری؟
I'd like a coffee with milk, please.|Vorrei un caffè con latte, per favore.|یک قهوه با شیر می‌خواهم، لطفاً.
Could I have the salt, please?|Potrei avere il sale, per favore?|ممکن است نمک را به من بدهید؟
She would like fish and salad.|Lei vorrebbe pesce e insalata.|او ماهی و سالاد می‌خواهد.
Who would like pizza?|Chi vorrebbe della pizza?|کی پیتزا می‌خواهد؟
A|Would you like a coffee?|Rispondi con gentilezza.|مؤدبانه جواب بده.|yes/no;please/thank/thanks|Yes, please.
A||Sei al bar: ordina qualcosa da bere.|در کافه‌ای: یک نوشیدنی سفارش بده.|I'd like/I would like/could I have/can I have|I'd like a tea, please.
#table
There are four plates on the table.|Ci sono quattro piatti sul tavolo.|روی میز چهار بشقاب هست.
Could I have a spoon, please?|Potrei avere un cucchiaio, per favore?|ممکن است یک قاشق به من بدهید؟
What do you eat for breakfast?|Cosa mangi a colazione?|برای صبحانه چه می‌خوری؟
My dad doesn't eat onions.|Mio papà non mangia le cipolle.|پدرم پیاز نمی‌خورد.
How many apples are there?|Quante mele ci sono?|چند سیب هست؟
Let's have lunch in the garden.|Pranziamo in giardino.|بیا ناهار را در باغچه بخوریم.
A|What do you eat for breakfast?|Di' cosa mangi a colazione.|بگو برای صبحانه چه می‌خوری.|I|I eat bread and butter.
A||Chiedi un bicchiere d'acqua con gentilezza.|مؤدبانه یک لیوان آب بخواه.|water|Could I have a glass of water, please?
#body
She has blue eyes.|Lei ha gli occhi azzurri.|او چشم‌های آبی دارد.
My father is tall and he has a beard.|Mio padre è alto e ha la barba.|پدرم قدبلند است و ریش دارد.
What colour is your hair?|Di che colore sono i tuoi capelli?|موهایت چه رنگی است؟
His hands are cold.|Le sue mani sono fredde. (di lui)|دست‌هایش سرد است.
How tall is your brother?|Quanto è alto tuo fratello?|قد برادرت چقدر است؟
Can you see with one eye?|Riesci a vedere con un occhio solo?|می‌توانی با یک چشم ببینی؟
A|What colour are your eyes?|Di' di che colore sono i tuoi occhi.|بگو چشم‌هایت چه رنگی است.|blue/green/brown/black/grey|My eyes are brown.
A||Descrivi una persona della tua famiglia.|یکی از خانواده‌ات را توصیف کن.|is/has/he's/she's|My mother is tall and she has long hair.
#dress
What's the weather like today?|Che tempo fa oggi?|امروز هوا چطور است؟
It's cold. Do you have a coat?|Fa freddo. Hai un cappotto?|هوا سرد است. پالتو داری؟
Where are my black shoes?|Dove sono le mie scarpe nere?|کفش‌های مشکی‌ام کجاست؟
How much are these jeans?|Quanto costano questi jeans?|این شلوار جین چند است؟
I'd like a red scarf.|Vorrei una sciarpa rossa.|یک شال قرمز می‌خواهم.
It isn't windy today.|Oggi non c'è vento.|امروز باد نمی‌آید.
A|What's the weather like today?|Di' che tempo fa oggi.|بگو امروز هوا چطور است.|it's/it is/it isn't|It's sunny and hot.
A||Sei in un negozio: chiedi una giacca.|در مغازه‌ای: یک کت بخواه.|jacket|I'd like a jacket, please.
#town
Where is the museum? It's next to the park.|Dov'è il museo? È accanto al parco.|موزه کجاست؟ کنار پارک است.
How do you go to school?|Come vai a scuola?|چطور به مدرسه می‌روی؟
I go to school by bus.|Vado a scuola in autobus.|با اتوبوس به مدرسه می‌روم.
There are two pharmacies in this street.|Ci sono due farmacie in questa via.|در این خیابان دو داروخانه هست.
Which bus goes to the station?|Quale autobus va alla stazione?|کدام اتوبوس به ایستگاه می‌رود؟
Can we go to the zoo on Sunday?|Possiamo andare allo zoo domenica?|می‌توانیم یکشنبه به باغ‌وحش برویم؟
A|How do you go to work?|Di' come vai al lavoro o a scuola.|بگو چطور سر کار یا مدرسه می‌روی.|by/I|I go to work by car.
A||Chiedi dov'è la stazione.|بپرس ایستگاه کجاست.|where;station|Excuse me, where is the station?
#zoo
There are three birds in the garden.|Ci sono tre uccelli in giardino.|در باغچه سه پرنده هست.
What animals do you like?|Che animali ti piacciono?|چه حیوان‌هایی دوست داری؟
Can elephants jump?|Gli elefanti sanno saltare?|فیل‌ها می‌توانند بپرند؟
My dog sleeps under the table.|Il mio cane dorme sotto il tavolo.|سگم زیر میز می‌خوابد.
How old is your cat?|Quanti anni ha il tuo gatto?|گربه‌ات چند سالش است؟
Monkeys like bananas.|Alle scimmie piacciono le banane.|میمون‌ها موز دوست دارند.
A|What animals do you like?|Di' quali animali ti piacciono.|بگو چه حیوان‌هایی دوست داری.|I like/I love|I like cats and horses.
A|Do you have a pet?|Rispondi e descrivi il tuo animale, se ne hai uno.|جواب بده و اگر حیوان خانگی داری توصیفش کن.|yes/no|Yes, I do. I have a small black cat.
*z1
She is ___ nice lady.|a;an;the a;is|Una persona sola: a.|یک نفر: a.
He is a man. ___ man is happy.|The;A;An;He|Sai già quale uomo: the.|می‌دانی کدام مرد: the.
I ___ happy.|am;is;are;my|Con I (io): am.|با I از am استفاده می‌شود.
___ is Tom's bag.|This;These;They;Those|Una cosa sola: this.|یک چیز: this.
Anna is nice. ___ bag is beautiful.|Her;She;His;She's|Prima del nome: her (di lei).|قبل از اسم: her (مال او، زن).
Tom isn't sad. ___ happy.|He's;His;He;Is|Serve persona + verbo: he's = he is.|فاعل + فعل لازم است: he's = he is.
___ they good people?|Are;Is;Am;Their|Domanda con they: Are.|سؤال با they: Are.
We ___ cold. We're hot!|aren't;isn't;not;our|Con we: aren't.|با we: aren't.
*z2
___ is your teacher? — In London.|Where;Who;What;How|La risposta è un luogo: where.|جواب یک مکان است: where.
___ is that girl? — She's my friend.|Who;What;Where;When|La risposta è una persona: who.|جواب یک آدم است: who.
He ___ twenty years old.|is;am;are;his|L'età si dice con to be: he is twenty.|سن با to be گفته می‌شود: he is twenty.
How ___ is this phone? — It's fifty euros.|much;many;old;are|Per il prezzo: how much.|برای قیمت: how much.
They ___ Spanish. They're French.|aren't;isn't;not;their|Con they: aren't.|با they: aren't.
What are ___ names?|your;you;you're;yours|Prima del nome: your.|قبل از اسم: your.
*z3
She ___ a teacher.|is;has;does;works|Dico chi è: to be.|می‌گویم او کیست: to be.
She ___ two brothers.|has;is;have;does|Avere: has.|داشتن: has.
___ you work in Rome?|Do;Are;Does;Have|Work è un altro verbo: do.|work فعل دیگری است: do.
___ your mother happy?|Is;Does;Do;Has|Happy vuole to be: is.|happy با to be می‌آید: is.
My father ___ like his phone.|doesn't;isn't;don't;hasn't|Con he e like: doesn't.|با he و like: doesn't.
How old ___ your sister?|is;has;does;are|L'età si dice con to be.|سن با to be گفته می‌شود.
*z4
___ a garden in your house?|Is there;There is;Has it;Does there|Domanda con una cosa: Is there…?|سؤال با یک چیز: Is there…?
My flat ___ two bathrooms.|has;is;there are;have|L'appartamento «ha»: has.|آپارتمان «دارد»: has.
___ two sofas in the room.|There are;There is;They have;Are|Ci sono: there are.|هستند: there are.
Those ___ are my friends.|women;woman;womans;womens|Those è plurale: women.|those جمع است: women.
That's Tom. I work with ___.|him;he;his;her|Dopo with: him.|بعد از with: him.
___ run in the house, please!|Don't;Doesn't;Not;Aren't|Un divieto: don't + verbo.|منع کردن: don't + فعل.
*z5
I ___ swim, but I can't ski.|can;am;have;is|So nuotare: can.|شنا بلدم: can.
My birthday is ___ June.|in;on;at;to|Con i mesi: in.|با ماه: in.
I don't work ___ Sunday.|on;in;at;to|Con i giorni: on.|با روزها: on.
___ she speak Persian? — Yes, she can.|Can;Does;Is;Do|La risposta ha can: la domanda anche.|جواب can دارد، پس سؤال هم همین‌طور.
___ she speak Persian? — Yes, she does.|Does;Can;Is;Do|La risposta ha does: la domanda anche.|جواب does دارد، پس سؤال هم همین‌طور.
The lamp is ___ the sofa and the door.|between;at;under;in|Tra due cose: between.|بین دو چیز: between.
*z6
___ you like a cup of tea now?|Would;Do;Are;Can|Offri qualcosa adesso: Would you like…?|الان چیزی تعارف می‌کنی: Would you like…?
___ you like tea? — Yes, I love it.|Do;Would;Are;Can|Chiedi un gusto in generale: Do you like…?|سلیقه کلی را می‌پرسی: Do you like…?
Her hair ___ long and black.|is;are;has;have|Hair in inglese è singolare: is.|hair در انگلیسی مفرد است: is.
He ___ brown eyes.|has;is;have;does|Avere gli occhi…: has.|چشم … داشتن: has.
There aren't ___ eggs.|any;a;an;no|Negativa con più cose: any.|منفی با چند چیز: any.
Could I ___ the bread, please?|have;has;to have;having|Dopo could il verbo è base.|بعد از could فعل ساده می‌آید.
*z7
I love ___.|animals;the animals all;an animals;a animals|In generale: niente articolo.|به‌طور کلی: بدون حرف تعریف.
There is ___ orange on the table.|an;a;the a;one the|Davanti a vocale: an.|قبل از مصوت: an.
Where ___ you live?|do;are;does;is|Live vuole do.|live با do می‌آید.
Where ___ you from?|are;do;does;is|Essere di un posto: are.|اهل جایی بودن: are.
There ___ three horses in the park.|are;is;have;has|Tre cavalli: there are.|سه اسب: there are.
My cat ___ milk.|doesn't drink;don't drink;isn't drink;doesn't drinks|My cat = it: doesn't + verbo base.|My cat یعنی it: doesn't + فعل ساده.
It ___ cold today.|is;has;does;makes|Il tempo si dice con it is: it is cold.|هوا با it is گفته می‌شود: it is cold.
___ these shoes? — Fifty euros.|How much are;How many are;How much is;How old are|Il prezzo, con più cose: How much are…?|قیمت چند چیز: How much are…?
#freq
I'm always tired on Monday.|Il lunedì sono sempre stanco.|دوشنبه‌ها همیشه خسته‌ام.
She often cooks in the evening.|Lei cucina spesso la sera.|او اغلب عصرها آشپزی می‌کند.
We never watch TV in the morning.|La mattina non guardiamo mai la TV.|ما صبح‌ها هیچ وقت تلویزیون نمی‌بینیم.
Are you usually busy on Friday?|Di solito sei occupato il venerdì?|معمولاً جمعه‌ها سرت شلوغ است؟
My brother is sometimes angry.|Mio fratello a volte è arrabbiato.|برادرم گاهی عصبانی است.
He never drinks milk.|Lui non beve mai latte.|او هیچ وقت شیر نمی‌نوشد.
A|What do you usually have for breakfast?|Di' cosa mangi di solito a colazione.|بگو معمولاً صبحانه چه می‌خوری.|usually/always/often/sometimes/never|I usually have bread and coffee.
A||Di' una cosa che non fai mai.|بگو چه کاری را هیچ وقت انجام نمی‌دهی.|never|I never drink wine.
#howoften
How often do you go to the gym?|Ogni quanto vai in palestra?|هر چند وقت به باشگاه می‌روی؟
I go to the gym twice a week.|Vado in palestra due volte alla settimana.|هفته‌ای دو بار به باشگاه می‌روم.
She calls her mother every day.|Lei chiama sua madre ogni giorno.|او هر روز به مادرش زنگ می‌زند.
How often does he cook?|Ogni quanto cucina lui?|او هر چند وقت آشپزی می‌کند؟
We eat fish once a week.|Mangiamo pesce una volta alla settimana.|هفته‌ای یک بار ماهی می‌خوریم.
The baby sleeps three times a day.|Il bambino dorme tre volte al giorno.|نوزاد روزی سه بار می‌خوابد.
A|How often do you eat pizza?|Di' ogni quanto mangi la pizza.|بگو هر چند وقت پیتزا می‌خوری.|once/twice/times/every/never/often/sometimes/always/usually|I eat pizza once a week.
A||Chiedi a un'amica ogni quanto va al supermercato.|از دوستت بپرس هر چند وقت به سوپرمارکت می‌رود.|how often;do you|How often do you go to the supermarket?
#pc
I'm looking for my keys.|Sto cercando le mie chiavi.|دارم دنبال کلیدهایم می‌گردم.
She is wearing a red dress.|Lei indossa un vestito rosso.|او یک پیراهن قرمز پوشیده است.
The children are playing in the garden.|I bambini stanno giocando in giardino.|بچه‌ها دارند در باغ بازی می‌کنند.
My father is cooking dinner now.|Mio padre sta cucinando la cena adesso.|پدرم الان دارد شام می‌پزد.
They are waiting for the bus.|Loro stanno aspettando l'autobus.|آن‌ها منتظر اتوبوس هستند.
He is sitting next to his wife.|Lui è seduto accanto a sua moglie.|او کنار همسرش نشسته است.
A||Di' cosa stai facendo adesso.|بگو الان داری چه کار می‌کنی.|I'm/I am;studying/sitting/reading/writing/working/learning/eating/drinking/waiting/listening/speaking/playing/using/looking/walking/holding/cooking|I'm studying English.
A||Di' cosa indossi in questo momento.|بگو الان چه پوشیده‌ای.|I'm wearing/I am wearing|I'm wearing a blue shirt and jeans.
#pc_neg
I'm not working today.|Oggi non lavoro.|امروز کار نمی‌کنم.
She isn't wearing a coat.|Lei non indossa il cappotto.|او پالتو نپوشیده است.
They aren't studying now.|Loro adesso non stanno studiando.|آن‌ها الان درس نمی‌خوانند.
He isn't using his phone.|Lui non sta usando il suo telefono.|او از تلفنش استفاده نمی‌کند.
We aren't staying at home today.|Oggi non restiamo a casa.|ما امروز در خانه نمی‌مانیم.
The baby isn't sleeping, he's eating.|Il bambino non sta dormendo, sta mangiando.|نوزاد نخوابیده، دارد غذا می‌خورد.
A|You are watching TV.|Non è vero! Di' che non stai guardando la TV.|درست نیست! بگو که تلویزیون نمی‌بینی.|I'm not/I am not;watching|No, I'm not watching TV. I'm studying.
A||Di' una cosa che un tuo amico non sta facendo adesso.|بگو دوستت الان چه کاری نمی‌کند.|isn't/is not/he's not/she's not|My friend isn't sleeping now.
#pc_q
What are you doing?|Che cosa stai facendo?|داری چه کار می‌کنی؟
Are you looking for your wallet?|Stai cercando il tuo portafoglio?|داری دنبال کیف پولت می‌گردی؟
Where is she going?|Dove sta andando lei?|او کجا دارد می‌رود؟
Who is knocking at the door?|Chi sta bussando alla porta?|کی دارد در می‌زند؟
Why are they running?|Perché stanno correndo?|چرا دارند می‌دوند؟
Is he helping his mother? Yes, he is.|Lui sta aiutando sua madre? Sì.|او دارد به مادرش کمک می‌کند؟ بله.
A|Are you working now?|Rispondi e di' cosa stai facendo.|جواب بده و بگو داری چه کار می‌کنی.|yes/no;I'm/I am|No, I'm not. I'm studying English.
A||Sei al telefono: chiedi a un amico cosa sta facendo.|پای تلفن از دوستت بپرس دارد چه کار می‌کند.|what;are you;doing|What are you doing?
#cf_pc
I usually walk to work, but today I'm driving.|Di solito vado al lavoro a piedi, ma oggi vado in macchina.|معمولاً پیاده سر کار می‌روم، ولی امروز با ماشین می‌روم.
She speaks French and English.|Lei parla francese e inglese.|او فرانسوی و انگلیسی حرف می‌زند.
He is speaking on the phone now.|Lui adesso sta parlando al telefono.|او الان دارد با تلفن حرف می‌زند.
Do you wear glasses every day?|Porti gli occhiali ogni giorno?|هر روز عینک می‌زنی؟
Are you wearing my jacket?|Stai indossando la mia giacca?|ژاکت مرا پوشیده‌ای؟
I want a sandwich, I'm hungry.|Voglio un panino, ho fame.|ساندویچ می‌خواهم، گرسنه‌ام.
A|What do you usually do in the evening?|Di' cosa fai di solito la sera.|بگو معمولاً عصرها چه کار می‌کنی.|usually/always/often/sometimes/I|I usually have dinner and read a book.
A||Di' una cosa che fai ogni giorno e una che stai facendo adesso.|یک کار هر روزت و یک کار همین الانت را بگو.|every day/always/usually;now/at the moment/I'm/I am|I work every day, but now I'm studying English.
#some
There is some milk in the bottle.|C'è un po' di latte nella bottiglia.|کمی شیر در بطری هست.
I don't want any sugar.|Non voglio zucchero.|شکر نمی‌خواهم.
Do you have any fruit?|Hai della frutta?|میوه داری؟
Would you like some soup?|Vuoi un po' di zuppa?|کمی سوپ میل داری؟
There aren't any spoons on the table.|Non ci sono cucchiai sul tavolo.|روی میز هیچ قاشقی نیست.
The waiter is putting some bread on the table.|Il cameriere sta mettendo del pane sul tavolo.|پیشخدمت دارد کمی نان روی میز می‌گذارد.
A|What is there in your kitchen?|Di' una cosa che c'è e una che non c'è.|بگو چه چیزی هست و چه چیزی نیست.|some;any|There is some cheese, but there isn't any milk.
A||Offri del tè a un ospite.|به مهمان چای تعارف کن.|would you like;tea|Would you like some tea?
#much
How much money do you need?|Di quanti soldi hai bisogno?|چقدر پول لازم داری؟
How many eggs do we have?|Quante uova abbiamo?|چند تخم‌مرغ داریم؟
She buys a lot of clothes.|Lei compra molti vestiti.|او لباس‌های زیادی می‌خرد.
We don't have much time today.|Oggi non abbiamo molto tempo.|امروز وقت زیادی نداریم.
There aren't many shops in this street.|Non ci sono molti negozi in questa via.|در این خیابان مغازه‌های زیادی نیست.
I only need a few eggs.|Mi serve solo qualche uovo.|فقط چند تخم‌مرغ لازم دارم.
A|How many brothers and sisters do you have?|Rispondi con un numero.|با یک عدد جواب بده.|I have/I've got/I don't have/I haven't|I have two brothers and a sister.
A||Al mercato: chiedi quanto costano le mele.|در بازار بپرس قیمت سیب چقدر است.|how much;apples|How much are the apples?
#was
I was very tired yesterday.|Ieri ero molto stanco.|دیروز خیلی خسته بودم.
They were at the restaurant last night.|Ieri sera loro erano al ristorante.|آن‌ها دیشب در رستوران بودند.
The bus was full this morning.|Stamattina l'autobus era pieno.|امروز صبح اتوبوس پر بود.
She was a student two years ago.|Due anni fa lei era una studentessa.|او دو سال پیش دانشجو بود.
There were a lot of people in the park.|C'erano molte persone nel parco.|آدم‌های زیادی در پارک بودند.
We were hungry, but the restaurant was full.|Avevamo fame, ma il ristorante era pieno.|گرسنه بودیم، ولی رستوران پر بود.
A||Di' dov'eri ieri sera.|بگو دیشب کجا بودی.|I was|I was at home with my family.
A||Di' com'eri da bambino: alto, felice, timido…|بگو در کودکی چطور بودی: قدبلند، خوشحال…|I was|I was small and very happy.
#was_q
Where were you last night?|Dov'eri ieri sera?|دیشب کجا بودی؟
Was the film good?|Il film era bello?|فیلم خوب بود؟
They weren't at the party.|Loro non erano alla festa.|آن‌ها در مهمانی نبودند.
The theatre wasn't full.|Il teatro non era pieno.|تئاتر پر نبود.
Who was at the door?|Chi era alla porta?|کی پشت در بود؟
Why were you sad yesterday?|Perché ieri eri triste?|چرا دیروز ناراحت بودی؟
A|Where were you yesterday afternoon?|Di' dov'eri ieri pomeriggio.|بگو دیروز بعدازظهر کجا بودی.|I was/we were|I was at work.
A||Chiedi a un amico se il concerto era bello.|از دوستت بپرس کنسرت خوب بود یا نه.|was;concert|Was the concert good?
#past
We watched a game last night.|Ieri sera abbiamo guardato una partita.|دیشب یک مسابقه تماشا کردیم.
She arrived at the station at nine.|Lei è arrivata alla stazione alle nove.|او ساعت نه به ایستگاه رسید.
I finished my homework an hour ago.|Ho finito i compiti un'ora fa.|یک ساعت پیش تکلیفم را تمام کردم.
We talked for an hour.|Abbiamo parlato per un'ora.|یک ساعت حرف زدیم.
He cooked dinner and washed the plates.|Lui ha cucinato la cena e ha lavato i piatti.|او شام پخت و بشقاب‌ها را شست.
They lived in Spain for a year.|Loro hanno vissuto in Spagna per un anno.|آن‌ها یک سال در اسپانیا زندگی کردند.
A||Di' una cosa che hai guardato o cucinato ieri.|بگو دیروز چه چیزی تماشا کردی یا پختی.|watched/cooked|Yesterday I cooked some pasta.
A||Racconta una cosa che hai finito la settimana scorsa.|بگو هفته پیش چه چیزی را تمام کردی.|finished|I finished my book last week.
#past_irr
We went to the museum last Sunday.|Domenica scorsa siamo andati al museo.|یکشنبه پیش به موزه رفتیم.
I met my friends at the cafe.|Ho incontrato i miei amici al bar.|دوستانم را در کافه دیدم.
She made a cake for my birthday.|Lei ha fatto una torta per il mio compleanno.|او برای تولدم کیک درست کرد.
He took a taxi to the station.|Lui ha preso un taxi per la stazione.|او با تاکسی به ایستگاه رفت.
My parents gave me a camera.|I miei genitori mi hanno regalato una macchina fotografica.|پدر و مادرم به من یک دوربین هدیه دادند.
They left early and came home.|Sono andati via presto e sono tornati a casa.|زود رفتند و به خانه برگشتند.
A||Di' dove sei andato la settimana scorsa.|بگو هفته پیش کجا رفتی.|went|Last week I went to the supermarket.
A||Di' cosa hai mangiato o bevuto ieri.|بگو دیروز چه خوردی یا نوشیدی.|ate/drank/had|Yesterday I ate rice and chicken.
#past_neg
We didn't take the plane.|Non abbiamo preso l'aereo.|با هواپیما نرفتیم.
I didn't find my passport.|Non ho trovato il mio passaporto.|گذرنامه‌ام را پیدا نکردم.
She didn't like the hotel.|A lei non è piaciuto l'hotel.|او هتل را دوست نداشت.
They didn't travel last summer.|L'estate scorsa loro non hanno viaggiato.|آن‌ها تابستان پیش سفر نکردند.
He didn't say goodbye.|Lui non ha salutato.|او خداحافظی نکرد.
The flight wasn't late.|Il volo non era in ritardo.|پرواز تأخیر نداشت.
A||Di' una cosa che ieri non hai fatto.|بگو دیروز چه کاری نکردی.|didn't/did not|I didn't watch TV yesterday.
A|You went to London last week.|Non è vero! Rispondi che non ci sei andato.|درست نیست! بگو که نرفتی.|didn't go/did not go|No, I didn't go to London. I stayed at home.
#past_q
Where did you go last summer?|Dove sei andato l'estate scorsa?|تابستان پیش کجا رفتی؟
Did you see the lake?|Hai visto il lago?|دریاچه را دیدی؟
What did she say?|Che cosa ha detto lei?|او چه گفت؟
When did they arrive in the village?|Quando sono arrivati nel paese?|کی به روستا رسیدند؟
Why did he sell his car?|Perché lui ha venduto la macchina?|چرا او ماشینش را فروخت؟
Did you like the city? Yes, I did.|Ti è piaciuta la città? Sì.|از شهر خوشت آمد؟ بله.
A|What did you do yesterday?|Racconta due cose che hai fatto ieri.|دو کاری را که دیروز کردی بگو.|I|I worked and then I went to the gym.
A||Chiedi a un amico dove è andato sabato.|از دوستت بپرس شنبه کجا رفت.|where;did you;go|Where did you go on Saturday?
#when
I was in bed when you called.|Ero a letto quando hai chiamato.|وقتی زنگ زدی در تخت بودم.
She brushes her teeth before she goes to bed.|Lei si lava i denti prima di andare a letto.|او قبل از خواب مسواک می‌زند.
We went home after the film finished.|Siamo andati a casa dopo che il film è finito.|بعد از تمام شدن فیلم به خانه رفتیم.
I read a book while the baby sleeps.|Leggo un libro mentre il bambino dorme.|وقتی نوزاد خواب است کتاب می‌خوانم.
I waited until the shop opened.|Ho aspettato finché il negozio ha aperto.|تا وقتی مغازه باز شد صبر کردم.
When I was ten, I lived in a village.|Quando avevo dieci anni vivevo in un paese.|وقتی ده سالم بود در روستا زندگی می‌کردم.
A||Di' cosa fai prima di andare a letto.|بگو قبل از خواب چه کار می‌کنی.|before|I read a book before I go to bed.
A||Comincia con «When I was a child» e racconta una cosa di te.|با «When I was a child» شروع کن و چیزی از خودت بگو.|when I was|When I was a child, I had a black cat.
#move
Go across the bridge and turn right.|Attraversa il ponte e gira a destra.|از پل رد شو و به راست بپیچ.
We walked along the river.|Abbiamo camminato lungo il fiume.|در امتداد رودخانه قدم زدیم.
The train went through the mountain.|Il treno è passato attraverso la montagna.|قطار از میان کوه گذشت.
They travelled around the island.|Hanno viaggiato intorno all'isola.|دور جزیره سفر کردند.
How did you get home from the station?|Come sei tornato a casa dalla stazione?|از ایستگاه چطور به خانه رفتی؟
Come here and sit with me.|Vieni qui e siediti con me.|بیا اینجا و کنار من بنشین.
A||Di' come vai da casa al lavoro o a scuola.|بگو از خانه چطور سر کار یا مدرسه می‌روی.|to/by/walk|I go from my house to work by bus.
A||Indica la strada: attraversa il ponte e vai dritto.|راه را نشان بده: از پل رد شو و مستقیم برو.|across;straight|Go across the bridge and go straight.
#trip
Is the hospital far from here?|L'ospedale è lontano da qui?|بیمارستان از اینجا دور است؟
My office is near the station.|Il mio ufficio è vicino alla stazione.|دفترم نزدیک ایستگاه است.
Did you go there by motorbike?|Ci sei andato in moto?|با موتور به آنجا رفتی؟
How much was your ticket?|Quanto costava il tuo biglietto?|بلیتت چند بود؟
They live in the south of the country.|Loro vivono nel sud del paese.|آن‌ها در جنوب کشور زندگی می‌کنند.
The children are waiting outside.|I bambini stanno aspettando fuori.|بچه‌ها بیرون منتظرند.
A|How do you go to work?|Di' con che mezzo vai al lavoro o a scuola.|بگو با چه وسیله‌ای سر کار یا مدرسه می‌روی.|by/walk/drive|I go to work by bike.
A||Chiedi se la farmacia è lontana.|بپرس داروخانه دور است یا نه.|is;pharmacy;far|Is the pharmacy far from here?
#goingto
I'm going to buy a bike next week.|La prossima settimana comprerò una bici.|هفته آینده می‌خواهم دوچرخه بخرم.
She's going to meet us later.|Lei ci incontrerà più tardi.|او بعداً ما را می‌بیند.
They're going to sell their house.|Loro venderanno la loro casa.|آن‌ها می‌خواهند خانه‌شان را بفروشند.
We're going to have dinner with friends tonight.|Stasera ceneremo con degli amici.|امشب می‌خواهیم با دوستان شام بخوریم.
He's going to start a new school soon.|Lui comincerà presto una nuova scuola.|او به‌زودی مدرسه جدیدی را شروع می‌کند.
It's late, she's going to be angry.|È tardi, lei si arrabbierà.|دیر است، او عصبانی خواهد شد.
A||Di' cosa farai domani.|بگو فردا می‌خواهی چه کار کنی.|going to|Tomorrow I'm going to cook for my friends.
A||Di' una cosa che hai deciso di comprare.|بگو تصمیم گرفته‌ای چه چیزی بخری.|going to;buy|I'm going to buy a new phone.
#goingto_q
What are you going to do tonight?|Che cosa farai stasera?|امشب می‌خواهی چه کار کنی؟
Are they going to live abroad?|Vivranno all'estero?|می‌خواهند خارج از کشور زندگی کنند؟
I'm not going to drive in the city.|Non guiderò in città.|نمی‌خواهم در شهر رانندگی کنم.
She isn't going to come with us.|Lei non verrà con noi.|او با ما نمی‌آید.
Where are you going to stay?|Dove alloggerai?|کجا می‌خواهی بمانی؟
Is he going to teach English?|Lui insegnerà inglese?|او می‌خواهد انگلیسی درس بدهد؟
A|What are you going to do this weekend?|Di' cosa farai questo fine settimana.|بگو این آخر هفته می‌خواهی چه کار کنی.|going to|I'm going to see my parents.
A||Chiedi a un'amica cosa mangerà stasera.|از دوستت بپرس امشب می‌خواهد چه بخورد.|what;are you going to;eat/have/cook|What are you going to eat tonight?
#whatlike
What's the weather like in London?|Com'è il tempo a Londra?|هوای لندن چطور است؟
What was the hotel like?|Com'era l'hotel?|هتل چطور بود؟
It's going to rain tonight.|Stasera pioverà.|امشب باران می‌آید.
It snowed a lot last winter.|L'inverno scorso ha nevicato molto.|زمستان پیش خیلی برف آمد.
What is your brother like? He's nice.|Che tipo è tuo fratello? È simpatico.|برادرت چه جور آدمی است؟ مهربان است.
There was a lot of wind yesterday.|Ieri c'era molto vento.|دیروز خیلی باد می‌آمد.
A|What's the weather like today?|Descrivi il tempo di oggi.|هوای امروز را توصیف کن.|it's/it is/sunny/cloudy/rainy/raining|It's sunny, but it's cold.
A||Chiedi a un amico com'è la sua città.|از دوستت بپرس شهرش چطور است.|what;your city/your town;like|What is your city like?
#sky
There was fog this morning.|Stamattina c'era la nebbia.|امروز صبح مه بود.
Did you hear the thunder last night?|Hai sentito i tuoni stanotte?|دیشب صدای رعد را شنیدی؟
We saw a rainbow after the rain.|Abbiamo visto un arcobaleno dopo la pioggia.|بعد از باران یک رنگین‌کمان دیدیم.
It's freezing outside. Put on your coat!|Fuori si gela. Mettiti il cappotto!|بیرون یخبندان است. پالتویت را بپوش!
How often does it snow here?|Ogni quanto nevica qui?|اینجا چند وقت یک بار برف می‌آید؟
It was warm when we arrived.|Faceva caldo quando siamo arrivati.|وقتی رسیدیم هوا گرم بود.
A||Di' che tempo faceva ieri.|بگو دیروز هوا چطور بود.|was/rained/snowed|It was cloudy and it rained in the evening.
A|What do you do when it rains?|Di' cosa fai quando piove.|بگو وقتی باران می‌آید چه کار می‌کنی.|I|When it rains, I stay at home and watch a film.
#comp
My car is older than your car.|La mia macchina è più vecchia della tua.|ماشین من از ماشین تو قدیمی‌تر است.
Is your sister taller than you?|Tua sorella è più alta di te?|خواهرت از تو قدبلندتر است؟
The train was faster than the bus.|Il treno era più veloce dell'autobus.|قطار از اتوبوس سریع‌تر بود.
This shop is cheaper than the supermarket.|Questo negozio è più economico del supermercato.|این مغازه از سوپرمارکت ارزان‌تر است.
Our new flat is bigger and quieter.|Il nostro nuovo appartamento è più grande e più tranquillo.|آپارتمان جدیدمان بزرگ‌تر و آرام‌تر است.
He is richer, but he isn't happier.|Lui è più ricco, ma non è più felice.|او پولدارتر است، ولی خوشحال‌تر نیست.
A||Confronta te e una persona della tua famiglia: alto, giovane, vecchio…|خودت را با یکی از اعضای خانواده‌ات مقایسه کن: قدبلند، جوان، پیر…|than;taller/younger/older/shorter/bigger/smaller/happier|I'm taller than my mother.
A||Di' perché il treno ti piace più dell'autobus.|بگو چرا قطار از اتوبوس بهتر است.|faster/quieter/cheaper/cleaner/bigger/nicer|The train is faster and quieter than the bus.
#comp_more
This book is more difficult than that one.|Questo libro è più difficile di quello.|این کتاب از آن یکی سخت‌تر است.
Is French more important than Spanish?|Il francese è più importante dello spagnolo?|فرانسوی از اسپانیایی مهم‌تر است؟
I feel better today.|Oggi mi sento meglio.|امروز حالم بهتر است.
The food was worse than last year.|Il cibo era peggio dell'anno scorso.|غذا از پارسال بدتر بود.
My phone is as old as your phone.|Il mio telefono è vecchio come il tuo.|تلفن من به اندازه تلفن تو قدیمی است.
The sea is more beautiful in the morning.|Il mare è più bello la mattina.|دریا صبح‌ها زیباتر است.
A|Which is better, the sea or the mountains?|Di' cosa è meglio per te.|بگو کدام برایت بهتر است.|better/more/prefer|The sea is better than the mountains.
A||Confronta due cose usando «more» e «than».|دو چیز را با «more» و «than» مقایسه کن.|more;than|English is more important than French for me.
#sup
Who is the youngest in your family?|Chi è il più giovane della tua famiglia?|کوچک‌ترین عضو خانواده‌ات کیست؟
This is the best restaurant in town.|Questo è il miglior ristorante della città.|این بهترین رستوران شهر است.
It was the worst day of the year.|È stato il giorno peggiore dell'anno.|بدترین روز سال بود.
She bought the most beautiful dress in the shop.|Lei ha comprato il vestito più bello del negozio.|او زیباترین لباس مغازه را خرید.
What is the highest mountain in Iran?|Qual è la montagna più alta dell'Iran?|بلندترین کوه ایران کدام است؟
My grandmother is the oldest woman in the village.|Mia nonna è la donna più anziana del paese.|مادربزرگم پیرترین زن روستاست.
A|What is the best film of all time for you?|Di' qual è il film più bello per te.|بگو به نظرت بهترین فیلم کدام است.|the best/best film|The best film for me is Titanic.
A||Di' chi è la persona più alta della tua famiglia.|بگو قدبلندترین فرد خانواده‌ات کیست.|tallest|My brother is the tallest in my family.
#too
This soup is too salty.|Questa zuppa è troppo salata.|این سوپ خیلی شور است.
The room isn't big enough.|La stanza non è abbastanza grande.|اتاق به اندازه کافی بزرگ نیست.
There are too many people here.|Ci sono troppe persone qui.|اینجا آدم‌های زیادی هست.
Is the music too loud?|La musica è troppo alta?|صدای موسیقی زیاد بلند است؟
Do we have enough chairs?|Abbiamo abbastanza sedie?|به اندازه کافی صندلی داریم؟
I ate too much cake.|Ho mangiato troppa torta.|زیادی کیک خوردم.
A||Di' perché non compri una macchina nuova: è troppo…|بگو چرا ماشین نو نمی‌خری: زیادی … است.|too|A new car is too big for my garage.
A|Is your kitchen big enough?|Rispondi usando «enough» o «too».|با «enough» یا «too» جواب بده.|enough/too|No, it isn't. It's too small.
#links
I'm tired because I worked all day.|Sono stanco perché ho lavorato tutto il giorno.|خسته‌ام چون تمام روز کار کردم.
It was cold, so we stayed inside.|Faceva freddo, quindi siamo rimasti dentro.|هوا سرد بود، پس داخل ماندیم.
I called her, but she didn't answer.|L'ho chiamata, ma lei non ha risposto.|به او زنگ زدم، ولی جواب نداد.
Would you like to walk or take the bus?|Vuoi andare a piedi o prendere l'autobus?|می‌خواهی پیاده بروی یا با اتوبوس؟
Help me if you can.|Aiutami, se puoi.|اگر می‌توانی کمکم کن.
Maybe he's late because there was a long queue.|Forse è in ritardo perché c'era una lunga coda.|شاید دیر کرده چون صف طولانی بود.
A|Why are you learning English?|Di' perché studi l'inglese.|بگو چرا انگلیسی یاد می‌گیری.|because|I'm learning English because I want to travel.
A||Finisci la frase: «It's raining, so…»|جمله را کامل کن: «It's raining, so…»|so|It's raining, so I'm going to stay at home.
#will
I'll call you after the meeting.|Ti chiamo dopo la riunione.|بعد از جلسه به تو زنگ می‌زنم.
She will be a great boss.|Lei sarà un ottimo capo.|او رئیس خیلی خوبی خواهد شد.
Wait, I'll open the door for you.|Aspetta, ti apro la porta.|صبر کن، در را برایت باز می‌کنم.
I think he'll find a better job.|Penso che lui troverà un lavoro migliore.|فکر می‌کنم او کار بهتری پیدا می‌کند.
Maybe we will work together one day.|Forse un giorno lavoreremo insieme.|شاید یک روز با هم کار کنیم.
Don't worry, I'll help you with the computer.|Non preoccuparti, ti aiuto io con il computer.|نگران نباش، با کامپیوتر کمکت می‌کنم.
A|The phone is ringing!|Di' che rispondi tu.|بگو تو جواب می‌دهی.|I'll/I will|I'll answer it!
A||Di' cosa pensi che farai tra dieci anni. Comincia con «I think».|بگو فکر می‌کنی ده سال دیگر چه کار می‌کنی. با «I think» شروع کن.|I think;I'll/I will|I think I'll have a big house.
#will_q
Will you come to the game with me?|Vieni con me alla partita?|با من به مسابقه می‌آیی؟
I won't forget your birthday.|Non dimenticherò il tuo compleanno.|تولدت را فراموش نمی‌کنم.
When will you finish?|Quando finirai?|کی تمام می‌کنی؟
They won't play tennis in the rain.|Non giocheranno a tennis sotto la pioggia.|آن‌ها زیر باران تنیس بازی نمی‌کنند.
Will it be cold in the mountains?|Farà freddo in montagna?|در کوه هوا سرد خواهد بود؟
Who will win? I don't know.|Chi vincerà? Non lo so.|کی می‌برد؟ نمی‌دانم.
A|Will you help me with my homework?|Rispondi di sì o di no con la risposta breve.|با پاسخ کوتاه بگو بله یا نه.|yes/no;I will/I won't|Yes, I will.
A||Chiedi a un amico quando sarà a casa.|از دوستت بپرس کی خانه خواهد بود.|when;will you;home|When will you be at home?
#future
I'm seeing the doctor on Thursday.|Giovedì vado dal medico.|پنجشنبه پیش دکتر می‌روم.
We're going to watch a video.|Guarderemo un video.|می‌خواهیم یک ویدیو ببینیم.
I think the concert will be great.|Penso che il concerto sarà bellissimo.|فکر می‌کنم کنسرت عالی خواهد بود.
What time does the film start?|A che ora comincia il film?|فیلم ساعت چند شروع می‌شود؟
Are you meeting Sara tonight?|Stasera incontri Sara?|امشب سارا را می‌بینی؟
I'm hungry. I'll make a sandwich.|Ho fame. Mi faccio un panino.|گرسنه‌ام. یک ساندویچ درست می‌کنم.
A|What are you doing on Saturday?|Racconta un impegno già fissato.|یک قرار قطعی را بگو.|I'm/I am/we're/we are|I'm having lunch with my sister.
A|I'm thirsty!|Offriti di prendere dell'acqua.|پیشنهاد بده آب بیاوری.|I'll/I will|I'll get you some water.
#someone
Someone is calling you.|Qualcuno ti sta chiamando.|کسی دارد به تو زنگ می‌زند.
Everyone liked the concert.|Il concerto è piaciuto a tutti.|همه از کنسرت خوششان آمد.
I didn't see anyone in the street.|Non ho visto nessuno per strada.|هیچ‌کس را در خیابان ندیدم.
There is nothing in this box.|Non c'è niente in questa scatola.|در این جعبه هیچ چیز نیست.
Did you buy something for your mother?|Hai comprato qualcosa per tua madre?|برای مادرت چیزی خریدی؟
Nobody knows his address.|Nessuno sa il suo indirizzo.|هیچ‌کس آدرسش را نمی‌داند.
A|Is everyone in your family Italian?|Rispondi di sì o di no e aggiungi una cosa.|بله یا نه بگو و یک چیز اضافه کن.|yes/no|No, my wife is Persian.
A||Chiedi a un ospite se vuole qualcosa da bere.|از مهمان بپرس چیزی برای نوشیدن می‌خواهد.|something/anything;drink|Would you like something to drink?
#times
I usually work at home, but yesterday I went to the office.|Di solito lavoro a casa, ma ieri sono andato in ufficio.|معمولاً در خانه کار می‌کنم، ولی دیروز به دفتر رفتم.
She is studying now because she has a test tomorrow.|Adesso lei studia perché domani ha un test.|او الان درس می‌خواند چون فردا امتحان دارد.
When I was a child, I didn't like fish.|Da bambino non mi piaceva il pesce.|وقتی بچه بودم ماهی دوست نداشتم.
What are you going to do after the lesson?|Che cosa farai dopo la lezione?|بعد از کلاس می‌خواهی چه کار کنی؟
He lives in Rome, but next year he's going to move to London.|Lui vive a Roma, ma l'anno prossimo si trasferirà a Londra.|او در رم زندگی می‌کند، ولی سال آینده به لندن می‌رود.
I think it will be the best day of the year.|Penso che sarà il giorno più bello dell'anno.|فکر می‌کنم بهترین روز سال خواهد بود.
A||Racconta una cosa di ieri e una di domani.|یک چیز از دیروز و یک چیز از فردا بگو.|yesterday;tomorrow|Yesterday I was at home. Tomorrow I'm going to see my friends.
A||Di' com'era la tua vita dieci anni fa e com'è adesso.|بگو زندگی‌ات ده سال پیش چطور بود و حالا چطور است.|ago/was;now/today|Ten years ago I was a student. Now I work in an office.
*z8
She ___ tired in the evening.|is always;always is;always;does always|Con to be l'avverbio va dopo.|با to be قید بعد از آن می‌آید.
We ___ the house every Saturday.|clean;are cleaning;cleans;cleaning|Every Saturday: di solito, present simple.|every Saturday: معمولاً، حال ساده.
Look! The cat ___ my milk.|is drinking;drinks;drink;drinking|Look! = succede adesso: is + -ing.|کلمه Look یعنی الان در جریان است: is + ing.
He ___ wearing a tie today.|isn't;doesn't;don't;not|Con il verbo in -ing la negativa è isn't.|با فعل ing منفی می‌شود isn't.
He ___ wear a tie at work.|doesn't;isn't;don't;not|Con il verbo base la negativa è doesn't.|با فعل ساده منفی می‌شود doesn't.
I call my mother twice ___ week.|a;the;in;for|Due volte alla settimana: twice a week.|هفته‌ای دو بار: twice a week.
*z9
What ___ you doing? — I'm cooking.|are;do;is;does|Doing vuole to be: are you.|doing با to be می‌آید: are you.
What ___ you do in the evening? — I read.|do;are;does;is|Di solito: do + verbo base.|معمولاً: do + فعل ساده.
I usually drink tea, but today I ___ coffee.|am drinking;drink;drinks;drinking|Today, diverso dal solito: present continuous.|امروز، متفاوت با همیشه: حال استمراری.
There isn't ___ bread.|any;some;a;many|Negativa: any.|منفی: any.
How ___ tickets do you want?|many;much;any;some|I biglietti si contano: how many.|بلیت شمردنی است: how many.
I ___ a new jacket. This one is old.|need;am needing;needing;needs|Need di solito non va in -ing.|need معمولاً ing نمی‌گیرد.
*z10
We ___ at the cinema last night.|were;was;did;are|Essere al passato con we: were.|بودن در گذشته با we: were.
He ___ to the cinema last night.|went;goes;was;going|Andare al passato: went.|رفتن در گذشته: went.
She ___ dinner an hour ago.|finished;finishes;is finishing;finish|Ago = passato: finished.|ago یعنی گذشته: finished.
___ the restaurant good?|Was;Were;Did;Does|Good vuole to be: was.|good با to be می‌آید: was.
I ___ my friends every Sunday.|meet;met;meets;am meeting|Every Sunday: di solito, present simple.|every Sunday: معمولاً، حال ساده.
I ___ my friends last Sunday.|met;meet;meeted;meets|Last Sunday: passato di meet, met.|last Sunday: گذشته meet می‌شود met.
*z11
___ you at home last night?|Were;Did;Was;Do|At home vuole to be: Were you…?|at home با to be می‌آید: Were you…?
___ you stay at home last night?|Did;Were;Was;Do|Stay è un altro verbo: Did you…?|stay فعل دیگری است: Did you…?
She ___ happy with the hotel.|wasn't;didn't;weren't;doesn't|Happy vuole to be: wasn't.|happy با to be می‌آید: wasn't.
She ___ like the hotel.|didn't;wasn't;weren't;isn't|Con like: didn't + verbo base.|با like: didn't + فعل ساده.
I had a dog ___ I was a child.|when;until;during;then|Quando ero bambino: when.|وقتی بچه بودم: when.
Where ___ you buy that map?|did;were;was;are|Buy: did + persona + verbo base.|buy: did + فاعل + فعل ساده.
*z12
Tomorrow we ___ see the museum.|are going to;went to;are;did|Tomorrow e già deciso: going to.|tomorrow و تصمیم گرفته‌شده: going to.
Yesterday we ___ the museum.|saw;see;are going to see;seeing|Yesterday: passato.|yesterday: گذشته.
___ she going to come?|Is;Does;Did;Will|Going to vuole to be: Is she…?|going to با to be می‌آید: Is she…?
What's the weather ___ today?|like;likes;how;is|Com'è il tempo: What's … like?|هوا چطور است: What's … like?
We walked ___ the river for an hour.|along;at;between;until|Lungo il fiume: along.|در امتداد رودخانه: along.
Look! It ___.|is snowing;snows;snowed;snow|Succede adesso: is snowing.|الان در جریان است: is snowing.
*z13
My brother is ___ than me.|taller;tallest;tall;more tall|Due persone: taller than.|دو نفر: taller than.
My brother is ___ in the family.|the tallest;taller;tallest than;more tall|Tra tutti: the tallest.|بین همه: the tallest.
This book is ___ than that one.|more difficult;difficulter;most difficult;the difficult|Aggettivo lungo: more difficult.|صفت بلند: more difficult.
This coffee is ___ hot. I can't drink it.|too;enough;too much;more|C'è un problema: too hot.|مشکلی هست: too hot.
The flat was ___ big, and we loved it.|very;too;enough;much|Nessun problema, ci piaceva: very.|مشکلی نیست، دوستش داشتیم: very.
He is the ___ student in the class.|best;better;good;goodest|Il migliore: the best.|بهترین: the best.
*z14
I didn't go out ___ it was cold.|because;so;but;or|Il motivo: because.|دلیل: because.
It was cold, ___ I didn't go out.|so;because;if;or|Il risultato: so.|نتیجه: so.
Don't worry, I ___ you.|'ll help;helped;'m helping;helping|Una promessa: will.|قول: will.
He ___ in this office two years ago.|worked;works;will work;is working|Ago: passato.|ago: گذشته.
___ you help me, please?|Will;Are;Did;Were|Chiedi un favore: Will you…?|خواهش می‌کنی: Will you…?
They ___ come tomorrow. They are sick.|won't;didn't;don't;aren't|Domani no: won't.|فردا نه: won't.
*z15
I ___ my dentist on Monday at ten.|am seeing;saw;sees;seeing|Appuntamento già fissato: present continuous.|قرار قطعی: حال استمراری.
Nobody ___ the answer.|knows;know;don't know;doesn't know|Nobody è singolare e già negativo: knows.|nobody مفرد و خودش منفی است: knows.
She ___ her keys yesterday.|forgot;forgets;will forget;is forgetting|Yesterday: passato di forget, forgot.|yesterday: گذشته forget می‌شود forgot.
I think it ___ tomorrow.|will rain;rained;rains;raining|I think + domani: will.|I think و فردا: will.
Dad ___ the newspaper every morning.|reads;is reading;are reading;reading|Every morning: di solito, present simple.|every morning: معمولاً، حال ساده.
Please be quiet, the baby ___.|is sleeping;sleeps;slept;will sleep|Succede adesso: present continuous.|الان در جریان است: حال استمراری.
#pp
Have you ever been to Iran?|Sei mai stato in Iran?|تا حالا به ایران رفته‌ای؟
I've never flown before.|Non ho mai volato prima.|تا حالا پرواز نکرده‌ام.
She has read this book twice.|Ha letto questo libro due volte.|این کتاب را دو بار خوانده است.
We've never eaten Persian food.|Non abbiamo mai mangiato cibo persiano.|تا حالا غذای ایرانی نخورده‌ایم.
Has he ever played tennis?|Lui ha mai giocato a tennis?|تا حالا تنیس بازی کرده است؟
They haven't seen the sea.|Non hanno visto il mare.|دریا را ندیده‌اند.
A|Have you ever been to Rome?|Rispondi: sì o no, con una frase intera.|جواب بده: بله یا نه، با جمله کامل.|have/haven't/I've|Yes, I have been to Rome twice.
A||Di' una cosa che non hai mai fatto.|کاری را بگو که هیچ وقت نکرده‌ای.|never;have/I've|I've never driven a bus.
#forsince
I've lived here since 2015.|Vivo qui dal 2015.|از سال ۲۰۱۵ اینجا زندگی می‌کنم.
She has known him for ten years.|Lo conosce da dieci anni.|ده سال است که او را می‌شناسد.
How long have you been in London?|Da quanto tempo sei a Londra?|چند وقت است که در لندنی؟
We haven't seen them for months.|Non li vediamo da mesi.|ماه‌هاست که آن‌ها را ندیده‌ایم.
He hasn't called since Monday.|Non chiama da lunedì.|از دوشنبه زنگ نزده است.
I've had this bag since I was at school.|Ho questa borsa da quando andavo a scuola.|این کیف را از زمان مدرسه دارم.
A|How long have you lived in your city?|Rispondi con for o since.|با for یا since جواب بده.|for/since;have/I've|I've lived in my city for ten years.
A|How long have you known your best friend?|Rispondi con for o since.|با for یا since جواب بده.|for/since;have/I've|I've known her since 2012.
#rel
The woman who lives next door is very kind.|La donna che abita accanto è molto gentile.|زنی که همسایه ماست خیلی مهربان است.
This is the book that I told you about.|Questo è il libro di cui ti ho parlato.|این همان کتابی است که درباره‌اش به تو گفتم.
Do you know anyone who speaks Persian?|Conosci qualcuno che parla persiano?|کسی را می‌شناسی که فارسی حرف بزند؟
I like people who are honest.|Mi piacciono le persone sincere.|از آدم‌های صادق خوشم می‌آید.
The bus which goes to the center is late.|L'autobus che va in centro è in ritardo.|اتوبوسی که به مرکز شهر می‌رود دیر کرده است.
The food we ate was delicious.|Il cibo che abbiamo mangiato era delizioso.|غذایی که خوردیم خوشمزه بود.
A||Descrivi un amico: «I have a friend who…».|یک دوست را توصیف کن: «I have a friend who…».|who/that|I have a friend who speaks four languages.
A|What kind of people do you like?|Di' che tipo di persone ti piacciono.|بگو از چه جور آدم‌هایی خوشت می‌آید.|who/that|I like people who are funny and kind.
#modals
I have to take this medicine twice a day.|Devo prendere questa medicina due volte al giorno.|باید این دارو را روزی دو بار بخورم.
You mustn't smoke in the hospital.|In ospedale è vietato fumare.|در بیمارستان نباید سیگار بکشی.
She has to get up at six.|Lei deve alzarsi alle sei.|او باید ساعت شش بیدار شود.
You don't have to pay now.|Non è necessario pagare adesso.|لازم نیست الان پول بدهی.
Do I have to come with you?|Devo venire con te?|باید با تو بیایم؟
We had to wait for an hour.|Abbiamo dovuto aspettare un'ora.|مجبور شدیم یک ساعت صبر کنیم.
A|What do you have to do tomorrow?|Di' una cosa che devi fare domani.|کاری را بگو که فردا باید بکنی.|have to/must|Tomorrow I have to go to the dentist.
A||Di' una cosa che la domenica non sei obbligato a fare.|کاری را بگو که یکشنبه‌ها لازم نیست بکنی.|don't have to|On Sundays I don't have to get up early.
#cond1
If it rains, we'll take a taxi.|Se piove, prenderemo un taxi.|اگر باران بیاید، تاکسی می‌گیریم.
What will you do if you miss the train?|Cosa farai se perdi il treno?|اگر به قطار نرسی چه می‌کنی؟
You'll be tired if you don't rest.|Sarai stanco se non ti riposi.|اگر استراحت نکنی خسته می‌شوی.
If you feel ill, stay at home.|Se ti senti male, resta a casa.|اگر حالت خوب نیست، خانه بمان.
I won't go if you don't come.|Non andrò se non vieni.|اگر تو نیایی، من نمی‌روم.
If she calls, I'll tell her.|Se lei chiama, glielo dirò.|اگر زنگ بزند، به او می‌گویم.
A|What will you do if it rains tomorrow?|Di' cosa farai se domani piove.|بگو اگر فردا باران بیاید چه می‌کنی.|if;will/I'll/won't|If it rains tomorrow, I'll stay at home.
A|What will you do if you have free time this weekend?|Di' cosa farai se hai tempo libero.|بگو اگر وقت آزاد داشته باشی چه می‌کنی.|if;will/I'll|If I have free time, I'll see my friends.
#gerinf
She wants to learn to dance.|Vuole imparare a ballare.|می‌خواهد رقصیدن یاد بگیرد.
We decided to stay at home.|Abbiamo deciso di restare a casa.|تصمیم گرفتیم خانه بمانیم.
I called to say hello.|Ho chiamato per salutarti.|زنگ زدم تا سلام کنم.
Don't forget to close the door.|Non dimenticare di chiudere la porta.|یادت نرود در را ببندی.
He promised not to be late.|Ha promesso di non fare tardi.|قول داد دیر نکند.
She told me to wait here.|Mi ha detto di aspettare qui.|به من گفت اینجا منتظر بمانم.
A|What do you want to do this weekend?|Di' cosa vuoi fare nel fine settimana.|بگو آخر هفته می‌خواهی چه کار کنی.|want to/would like to/I'd like to|I want to visit my parents.
A|Why are you learning English?|Di' per quale scopo impari l'inglese.|بگو برای چه هدفی انگلیسی یاد می‌گیری.|to|I'm learning English to travel more.
#passive
English is spoken here.|Qui si parla inglese.|اینجا انگلیسی صحبت می‌شود.
Where are these shoes made?|Dove sono fatte queste scarpe?|این کفش‌ها کجا ساخته می‌شوند؟
Breakfast is served at eight.|La colazione è servita alle otto.|صبحانه ساعت هشت سرو می‌شود.
The rooms are cleaned every day.|Le camere vengono pulite ogni giorno.|اتاق‌ها هر روز تمیز می‌شوند.
Fish isn't sold in this shop.|In questo negozio non si vende il pesce.|در این مغازه ماهی فروخته نمی‌شود.
These cakes are made by my aunt.|Questi dolci sono fatti da mia zia.|این کیک‌ها را عمه‌ام درست می‌کند.
A|What is made in your country?|Di' una cosa che si fa nel tuo paese.|چیزی را بگو که در کشورت ساخته می‌شود.|is made/are made|Good cheese is made in my country.
A|Which languages are spoken in your family?|Di' quali lingue si parlano nella tua famiglia.|بگو در خانواده‌ات به چه زبان‌هایی صحبت می‌شود.|is spoken/are spoken|Italian and English are spoken in my family.
#pastcont
What were you doing at eight last night?|Cosa stavi facendo ieri sera alle otto?|دیشب ساعت هشت داشتی چه کار می‌کردی؟
I was washing my hair.|Mi stavo lavando i capelli.|داشتم موهایم را می‌شستم.
They weren't listening to the teacher.|Non stavano ascoltando l'insegnante.|به حرف معلم گوش نمی‌دادند.
Why was she crying?|Perché piangeva?|چرا داشت گریه می‌کرد؟
It was snowing this morning.|Stamattina nevicava.|امروز صبح برف می‌بارید.
We were having dinner at nine.|Alle nove stavamo cenando.|ساعت نه داشتیم شام می‌خوردیم.
A|What were you doing at ten last night?|Di' cosa stavi facendo ieri sera alle dieci.|بگو دیشب ساعت ده داشتی چه کار می‌کردی.|was;-ing|At ten last night I was watching TV.
A|What were you doing at seven this morning?|Di' cosa stavi facendo stamattina alle sette.|بگو امروز صبح ساعت هفت داشتی چه کار می‌کردی.|was;-ing|At seven I was having breakfast.
#usedto
I used to live near the sea.|Una volta vivevo vicino al mare.|قبلاً نزدیک دریا زندگی می‌کردم.
Where did you use to work?|Dove lavoravi prima?|قبلاً کجا کار می‌کردی؟
She didn't use to drink coffee.|Prima non beveva caffè.|قبلاً قهوه نمی‌خورد.
We used to write letters.|Una volta scrivevamo lettere.|قبلاً نامه می‌نوشتیم.
A|What did you use to do as a child?|Di' una cosa che facevi da bambino.|بگو در کودکی چه کار می‌کردی.|I used to|I used to play in the garden every day.
A||Di' che una volta non ti piaceva il caffè.|بگو قبلاً قهوه دوست نداشتی.|didn't use to;coffee|I didn't use to like coffee.
#pastperf
The train had already left when I arrived.|Il treno era già partito quando sono arrivato.|وقتی رسیدم قطار رفته بود.
I had never seen snow before.|Non avevo mai visto la neve prima.|تا آن موقع برف ندیده بودم.
She was sad because she had lost her ring.|Era triste perché aveva perso l'anello.|ناراحت بود چون انگشترش را گم کرده بود.
Had you met him before the party?|Lo avevi conosciuto prima della festa?|قبل از مهمانی او را دیده بودی؟
I couldn't get in because I had forgotten the keys.|Non potevo entrare perché avevo dimenticato le chiavi.|نمی‌توانستم وارد شوم چون کلیدها را فراموش کرده بودم.
A|Why were you sad?|Di' che eri triste perché avevi perso il telefono.|بگو ناراحت بودی چون گوشی‌ات را گم کرده بودی.|had lost;phone|I was sad because I had lost my phone.
A||Di' che il treno era già partito.|بگو قطار قبلاً رفته بود.|train;had already left/had left|The train had already left.
#cond2
If I were you, I would call her.|Se fossi in te, la chiamerei.|اگر جای تو بودم، به او زنگ می‌زدم.
What would you do if you won a lot of money?|Cosa faresti se vincessi molti soldi?|اگر پول زیادی می‌بردی چه می‌کردی؟
If we had a car, we could go to the lake.|Se avessimo una macchina, potremmo andare al lago.|اگر ماشین داشتیم، می‌توانستیم به دریاچه برویم.
I wouldn't say that if I were you.|Al posto tuo non lo direi.|اگر جای تو بودم این را نمی‌گفتم.
Where would you live if you could choose?|Dove vivresti se potessi scegliere?|اگر می‌توانستی انتخاب کنی، کجا زندگی می‌کردی؟
A|What would you do if you were rich?|Di' cosa faresti se fossi ricco.|بگو اگر پولدار بودی چه می‌کردی.|I'd/I would|If I were rich, I'd travel around the world.
A||Di' a un amico: al posto tuo aspetterei.|به دوستت بگو: اگر جای تو بودم صبر می‌کردم.|if I were you;wait|If I were you, I'd wait.
#reported
He told me he didn't like his job.|Mi ha detto che non gli piaceva il suo lavoro.|به من گفت کارش را دوست ندارد.
My boss said we could go home.|Il mio capo ha detto che potevamo andare a casa.|رئیسم گفت می‌توانیم به خانه برویم.
She said she was leaving.|Ha detto che stava andando via.|گفت دارد می‌رود.
He said he was tired.|Ha detto che era stanco.|گفت خسته است.
She told me she would call later.|Mi ha detto che avrebbe chiamato più tardi.|به من گفت بعداً زنگ می‌زند.
They said they had lost the match.|Hanno detto che avevano perso la partita.|گفتند مسابقه را باخته‌اند.
A||Racconta che Anna ha detto che era malata.|تعریف کن که آنا گفت مریض است.|said/told;was|Anna said she was ill.
A||Racconta che Tom ti ha detto che non poteva venire.|تعریف کن که تام به تو گفت نمی‌تواند بیاید.|told me;couldn't/could not|Tom told me he couldn't come.
#tags
It's a beautiful day, isn't it?|È una bella giornata, vero?|روز قشنگی است، نه؟
You speak Persian, don't you?|Parli persiano, vero?|فارسی حرف می‌زنی، نه؟
She didn't call, did she?|Non ha chiamato, vero?|زنگ نزد، مگر نه؟
They can swim, can't they?|Sanno nuotare, no?|شنا بلدند، مگر نه؟
You won't forget, will you?|Non te ne dimenticherai, vero?|فراموش نمی‌کنی، نه؟
A||Di' che fa freddo e chiedi conferma.|بگو سرد است و تأیید بخواه.|cold;isn't it|It's cold, isn't it?
A||Di' a qualcuno che parla inglese e chiedi conferma.|به کسی بگو انگلیسی حرف می‌زند و تأیید بخواه.|English;don't you|You speak English, don't you?
#ppc
How long have you been studying English?|Da quanto tempo studi inglese?|چند وقت است انگلیسی می‌خوانی؟
It's been raining all day.|È tutto il giorno che piove.|تمام روز دارد باران می‌آید.
She's been working here for two years.|Lavora qui da due anni.|دو سال است اینجا کار می‌کند.
What have you been doing?|Cosa hai fatto in questo periodo?|این مدت چه کار می‌کردی؟
We haven't been sleeping well.|Ultimamente non dormiamo bene.|این مدت خوب نمی‌خوابیم.
#futperf
By Friday I'll have finished the report.|Entro venerdì avrò finito la relazione.|تا جمعه گزارش را تمام کرده‌ام.
This time tomorrow we'll be flying to Rome.|Domani a quest'ora saremo in volo per Roma.|فردا همین موقع در راه رم پرواز می‌کنیم.
Will you have eaten by eight?|Avrai già mangiato per le otto?|تا ساعت هشت غذا خورده‌ای؟
Don't call at nine: I'll be working.|Non chiamare alle nove: starò lavorando.|ساعت نه زنگ نزن: دارم کار می‌کنم.
What will you be doing next summer?|Cosa farai la prossima estate?|تابستان آینده مشغول چه کاری خواهی بود؟
#wish
I wish I had more time.|Vorrei avere più tempo.|کاش وقت بیشتری داشتم.
I wish I could stay longer.|Vorrei poter restare di più.|کاش می‌توانستم بیشتر بمانم.
She wishes she lived closer to her family.|Vorrebbe vivere più vicino alla sua famiglia.|آرزو دارد نزدیک‌تر به خانواده‌اش زندگی کند.
If only it were true!|Magari fosse vero!|کاش حقیقت داشت!
I wish I hadn't said that.|Vorrei non averlo detto.|کاش آن را نگفته بودم.
#deduce
She must have forgotten the meeting.|Deve aver dimenticato la riunione.|حتماً جلسه را فراموش کرده است.
They can't have left already.|Non possono essere già partiti.|امکان ندارد به این زودی رفته باشند.
He might have missed the bus.|Potrebbe aver perso l'autobus.|شاید به اتوبوس نرسیده باشد.
You should have told me.|Avresti dovuto dirmelo.|باید به من می‌گفتی.
Who could have taken my keys?|Chi potrebbe aver preso le mie chiavi?|چه کسی ممکن است کلیدهایم را برداشته باشد؟
#cond3
If I had known, I would have helped you.|Se l'avessi saputo, ti avrei aiutato.|اگر می‌دانستم، کمکت می‌کردم.
If we had left earlier, we wouldn't have missed the train.|Se fossimo partiti prima, non avremmo perso il treno.|اگر زودتر راه افتاده بودیم، قطار را از دست نمی‌دادیم.
What would you have done?|Tu cosa avresti fatto?|تو بودی چه می‌کردی؟
She would have come if you had invited her.|Sarebbe venuta se l'avessi invitata.|اگر دعوتش کرده بودی می‌آمد.
If he had studied, he would have passed the exam.|Se avesse studiato, avrebbe superato l'esame.|اگر درس خوانده بود، در امتحان قبول می‌شد.
#causative
I'm having my hair cut tomorrow.|Domani mi taglio i capelli dal parrucchiere.|فردا می‌روم موهایم را کوتاه کنند.
Where did you have your car repaired?|Dove hai fatto riparare la macchina?|ماشینت را کجا دادی تعمیر کنند؟
She had her phone fixed last week.|La settimana scorsa ha fatto aggiustare il telefono.|هفته پیش تلفنش را داد درست کنند.
We need to get the windows cleaned.|Dobbiamo far pulire le finestre.|باید بدهیم پنجره‌ها را تمیز کنند.
How often do you have your eyes tested?|Ogni quanto ti fai controllare la vista?|چند وقت یک بار چشم‌هایت را معاینه می‌کنند؟
#ppcont
She was tired because she had been working all night.|Era stanca perché aveva lavorato tutta la notte.|خسته بود چون تمام شب کار کرده بود.
How long had you been waiting when he arrived?|Da quanto aspettavi quando è arrivato?|وقتی رسید چه مدت منتظر بودی؟
It had been raining, so the streets were wet.|Aveva piovuto, quindi le strade erano bagnate.|باران آمده بود، برای همین خیابان‌ها خیس بودند.
I had been looking for a job for months.|Cercavo lavoro da mesi.|ماه‌ها بود که دنبال کار می‌گشتم.
What had they been talking about?|Di cosa avevano parlato?|درباره چه حرف می‌زدند؟
#rather
I'd rather stay at home tonight.|Stasera preferirei restare a casa.|امشب ترجیح می‌دهم خانه بمانم.
You'd better take an umbrella.|Faresti meglio a prendere l'ombrello.|بهتر است چتر برداری.
Would you rather eat in or go out?|Preferisci mangiare a casa o uscire?|ترجیح می‌دهی خانه غذا بخوریم یا بیرون برویم؟
It's high time we left.|È proprio ora di andare.|دیگر وقتش است که برویم.
I'd rather you didn't tell anyone.|Preferirei che non lo dicessi a nessuno.|ترجیح می‌دهم به کسی نگویی.
#mixed
If I had studied harder, I would have a better job now.|Se avessi studiato di più, ora avrei un lavoro migliore.|اگر بیشتر درس خوانده بودم، الان کار بهتری داشتم.
If she weren't so shy, she would have spoken to him.|Se non fosse così timida, gli avrebbe parlato.|اگر این‌قدر خجالتی نبود، با او حرف زده بود.
If we had bought that house, we would live near the sea now.|Se avessimo comprato quella casa, ora vivremmo vicino al mare.|اگر آن خانه را خریده بودیم، الان نزدیک دریا زندگی می‌کردیم.
You wouldn't be tired if you had gone to bed earlier.|Non saresti stanco se fossi andato a letto prima.|اگر زودتر خوابیده بودی، خسته نبودی.
Where would you be now if you had stayed?|Dove saresti adesso se fossi rimasto?|اگر مانده بودی، الان کجا بودی؟
#inversion
Never have I seen such a beautiful place.|Non ho mai visto un posto così bello.|هرگز جایی به این زیبایی ندیده‌ام.
Not only is she kind, but she is also very funny.|Non solo è gentile, ma è anche molto divertente.|نه تنها مهربان است، بلکه خیلی هم بامزه است.
Rarely do we have time to talk.|Raramente abbiamo tempo per parlare.|به‌ندرت وقت حرف زدن داریم.
No sooner had I arrived than the phone rang.|Ero appena arrivato che squillò il telefono.|تازه رسیده بودم که تلفن زنگ زد.
Only then did I understand.|Solo allora ho capito.|فقط آن وقت بود که فهمیدم.
#condinv
Should you need any help, call me.|Se dovesse servirti aiuto, chiamami.|اگر به کمک نیاز داشتی، زنگ بزن.
Had I known, I would have stayed.|Se l'avessi saputo, sarei rimasto.|اگر می‌دانستم، می‌ماندم.
Were I you, I would accept the offer.|Se fossi in te, accetterei l'offerta.|اگر جای تو بودم، پیشنهاد را می‌پذیرفتم.
Should it rain, we'll eat inside.|Se dovesse piovere, mangeremo dentro.|اگر باران بیاید، داخل غذا می‌خوریم.
Had we left earlier, we would have arrived on time.|Se fossimo partiti prima, saremmo arrivati in orario.|اگر زودتر راه افتاده بودیم، به‌موقع می‌رسیدیم.
#cleft
What I need is a holiday.|Quello che mi serve è una vacanza.|چیزی که لازم دارم یک تعطیلات است.
It was Anna who called you.|È stata Anna a chiamarti.|آنا بود که به تو زنگ زد.
What I like about him is his patience.|Quello che mi piace di lui è la pazienza.|چیزی که در او دوست دارم صبرش است.
It's the noise that bothers me.|È il rumore che mi dà fastidio.|این سروصداست که اذیتم می‌کند.
Why is it that you never call?|Com'è che non chiami mai?|چرا این‌طور است که هیچ وقت زنگ نمی‌زنی؟
#reporting
He is said to be very rich.|Si dice che sia molto ricco.|می‌گویند خیلی پولدار است.
It is believed that the thief left the country.|Si crede che il ladro abbia lasciato il paese.|گمان می‌رود که دزد کشور را ترک کرده باشد.
The company is expected to grow.|Ci si aspetta che l'azienda cresca.|انتظار می‌رود شرکت رشد کند.
They are thought to live abroad.|Si pensa che vivano all'estero.|گمان می‌رود خارج از کشور زندگی می‌کنند.
The bridge is known to be dangerous.|Si sa che il ponte è pericoloso.|همه می‌دانند که این پل خطرناک است.
#participle
Walking home, I met an old friend.|Tornando a casa, ho incontrato un vecchio amico.|در راه خانه، یک دوست قدیمی را دیدم.
Having finished the work, she went out.|Finito il lavoro, è uscita.|بعد از تمام کردن کار، بیرون رفت.
Not knowing what to say, he smiled.|Non sapendo cosa dire, ha sorriso.|چون نمی‌دانست چه بگوید، لبخند زد.
Built in 1900, the hotel is still beautiful.|Costruito nel 1900, l'hotel è ancora bello.|این هتل که در سال ۱۹۰۰ ساخته شده هنوز زیباست.
Feeling tired, I went to bed early.|Sentendomi stanco, sono andato a letto presto.|چون خسته بودم، زود خوابیدم.
#pp_just
I've just woken up.|Mi sono appena svegliato.|تازه از خواب بیدار شده‌ام.
She has already paid the bill.|Ha già pagato il conto.|صورت‌حساب را پرداخت کرده است.
Have you done your homework yet?|Hai già fatto i compiti?|تکالیفت را انجام داده‌ای؟
We haven't had lunch yet.|Non abbiamo ancora pranzato.|هنوز ناهار نخورده‌ایم.
The film has just started.|Il film è appena iniziato.|فیلم تازه شروع شده است.
He hasn't called me yet.|Non mi ha ancora chiamato.|هنوز به من زنگ نزده است.
A|What have you already done today?|Di' una cosa che oggi hai già fatto.|کاری را بگو که امروز انجام داده‌ای.|already;have/I've|I've already had breakfast.
A||Di' una cosa che non hai ancora fatto.|کاری را بگو که هنوز نکرده‌ای.|yet;haven't/have not|I haven't cleaned my room yet.
#pp_past
I've lost my keys. I lost them this morning.|Ho perso le chiavi. Le ho perse stamattina.|کلیدهایم را گم کرده‌ام. امروز صبح گمشان کردم.
When did you buy that coat?|Quando hai comprato quel cappotto?|آن پالتو را کی خریدی؟
She has been to Paris. She went there in May.|È stata a Parigi. Ci è andata a maggio.|او به پاریس رفته است. در ماه مه آنجا رفت.
We saw that film two weeks ago.|Abbiamo visto quel film due settimane fa.|آن فیلم را دو هفته پیش دیدیم.
I've never met your brother.|Non ho mai conosciuto tuo fratello.|تا حالا برادرت را ندیده‌ام.
They sold the car last month.|Hanno venduto la macchina il mese scorso.|ماه پیش ماشین را فروختند.
A|Have you ever lost something? When?|Di' che hai perso qualcosa e quando è successo.|بگو چیزی گم کرده‌ای و کی بود.|lost|Yes, I lost my phone last summer.
A||Di' una cosa che hai comprato la settimana scorsa.|چیزی را بگو که هفته پیش خریدی.|bought|I bought a new bag last week.
#pastcont_when
I was cooking when you called.|Stavo cucinando quando hai chiamato.|وقتی زنگ زدی داشتم آشپزی می‌کردم.
It was raining when we left.|Pioveva quando siamo usciti.|وقتی رفتیم باران می‌آمد.
While she was driving, she saw a fox.|Mentre guidava, ha visto una volpe.|وقتی داشت رانندگی می‌کرد، یک روباه دید.
He broke his leg while he was playing football.|Si è rotto una gamba mentre giocava a calcio.|وقتی داشت فوتبال بازی می‌کرد پایش شکست.
What were you doing when the train arrived?|Cosa stavi facendo quando è arrivato il treno?|وقتی قطار رسید داشتی چه کار می‌کردی؟
I was reading while the children were sleeping.|Io leggevo mentre i bambini dormivano.|من کتاب می‌خواندم و بچه‌ها خواب بودند.
A||Racconta: stavi camminando quando hai visto qualcosa o qualcuno.|تعریف کن: داشتی راه می‌رفتی که چیزی یا کسی را دیدی.|was walking;saw|I was walking in the park when I saw my teacher.
A||Di' cosa stavi facendo quando qualcuno ti ha chiamato.|بگو وقتی کسی به تو زنگ زد داشتی چه کار می‌کردی.|was;called|I was cooking when my mum called.
#should
You should see a doctor.|Dovresti andare dal medico.|باید پیش دکتر بروی.
What should I do?|Cosa dovrei fare?|چه کار باید بکنم؟
You shouldn't work so much.|Non dovresti lavorare così tanto.|نباید این‌قدر کار کنی.
She should drink more water.|Lei dovrebbe bere più acqua.|او باید آب بیشتری بنوشد.
Should we wait for him?|Dovremmo aspettarlo?|باید منتظرش بمانیم؟
They should sleep more.|Dovrebbero dormire di più.|باید بیشتر بخوابند.
A|I have a headache.|Dai un consiglio con should.|با should توصیه کن.|should/shouldn't|You should drink some water and rest.
A|My friend is always tired.|Dai un consiglio per questa persona.|برای این آدم توصیه‌ای بکن.|should/shouldn't|He should go to bed early.
#passive_past
This house was built in 1950.|Questa casa è stata costruita nel 1950.|این خانه در سال ۱۹۵۰ ساخته شد.
When was the letter sent?|Quando è stata spedita la lettera?|نامه کی فرستاده شد؟
The meeting was cancelled.|La riunione è stata annullata.|جلسه لغو شد.
My phone was stolen on the bus.|Mi è stato rubato il telefono sull'autobus.|گوشی‌ام در اتوبوس دزدیده شد.
We weren't invited to the party.|Non siamo stati invitati alla festa.|به مهمانی دعوت نشدیم.
Those photos were taken by my sister.|Quelle foto sono state fatte da mia sorella.|آن عکس‌ها را خواهرم گرفت.
A|Where were you born?|Di' dove o quando sei nato.|بگو کجا یا کی به دنیا آمدی.|was born|I was born in Italy.
A|When was your house built?|Di' quando è stata costruita la tua casa, anche più o meno.|بگو خانه‌ات کی ساخته شد، حتی تقریبی.|was built|My house was built in 1980.
#ger
I enjoy cooking for my friends.|Mi piace cucinare per i miei amici.|از آشپزی برای دوستانم لذت می‌برم.
Do you mind opening the window?|Ti dispiace aprire la finestra?|می‌شود لطفاً پنجره را باز کنی؟
He stopped smoking last year.|Ha smesso di fumare l'anno scorso.|پارسال سیگار را ترک کرد.
Swimming is good for your back.|Nuotare fa bene alla schiena.|شنا برای کمر خوب است.
She's good at telling stories.|È brava a raccontare storie.|در قصه گفتن خوب است.
Have you finished eating?|Hai finito di mangiare?|غذا خوردنت تمام شد؟
A|What do you enjoy doing at the weekend?|Di' cosa ti piace fare nel fine settimana.|بگو آخر هفته از چه کاری لذت می‌بری.|enjoy;-ing|I enjoy walking in the park.
A|What are you good at?|Di' in cosa sei bravo.|بگو در چه کاری خوب هستی.|good at;-ing|I'm good at cooking.
#might
She might be ill.|Potrebbe essere malata.|شاید مریض باشد.
It might snow tonight.|Stanotte potrebbe nevicare.|امشب شاید برف ببارد.
We might not have time.|Potremmo non avere tempo.|شاید وقت نداشته باشیم.
I might go to Spain next year.|Forse l'anno prossimo vado in Spagna.|شاید سال آینده به اسپانیا بروم.
They might be at the station.|Potrebbero essere alla stazione.|شاید در ایستگاه باشند.
You might need a coat.|Potresti aver bisogno di un cappotto.|شاید پالتو لازم داشته باشی.
A|What are you doing this evening?|Non sei sicuro: rispondi con might.|مطمئن نیستی: با might جواب بده.|might|I might go to the cinema.
A|Your friend is late. Why?|Di' un motivo possibile con might.|با might یک دلیل ممکن بگو.|might|He might be on the bus.
#rel2
The restaurant where we met is closed now.|Il ristorante dove ci siamo conosciuti adesso è chiuso.|رستورانی که در آن آشنا شدیم الان بسته است.
I know a man whose son is a pilot.|Conosco un uomo il cui figlio è pilota.|مردی را می‌شناسم که پسرش خلبان است.
This is the town where I was born.|Questa è la città dove sono nato.|این شهری است که در آن به دنیا آمدم.
She's the girl whose dog ran away.|È la ragazza a cui è scappato il cane.|او دختری است که سگش فرار کرد.
That's the school where my mother works.|Quella è la scuola dove lavora mia madre.|آن مدرسه‌ای است که مادرم در آن کار می‌کند.
The people whose house was sold moved to Spain.|Le persone la cui casa è stata venduta si sono trasferite in Spagna.|کسانی که خانه‌شان فروخته شد به اسپانیا رفتند.
A||Parla di un posto che ti piace: «I know a place where…».|درباره جایی که دوست داری بگو: «I know a place where…».|where|I know a place where you can eat very well.
A||Parla di qualcuno con whose: «I have a friend whose…».|با whose درباره کسی بگو: «I have a friend whose…».|whose|I have a friend whose mother is a doctor.
#cf_b1
I've worked here since I left school.|Lavoro qui da quando ho finito la scuola.|از وقتی مدرسه را تمام کردم اینجا کار می‌کنم.
If you haven't eaten yet, I'll cook something.|Se non hai ancora mangiato, cucinerò qualcosa.|اگر هنوز غذا نخورده‌ای، چیزی می‌پزم.
The man who was sitting next to me was asleep.|L'uomo che era seduto accanto a me dormiva.|مردی که کنارم نشسته بود خواب بود.
My car was stolen while I was shopping.|Mi hanno rubato la macchina mentre facevo spese.|وقتی داشتم خرید می‌کردم ماشینم دزدیده شد.
You should call her. She might be worried.|Dovresti chiamarla. Potrebbe essere preoccupata.|باید به او زنگ بزنی. شاید نگران باشد.
We decided to leave because we had to work.|Abbiamo deciso di andare via perché dovevamo lavorare.|تصمیم گرفتیم برویم چون باید کار می‌کردیم.
A||Racconta una cosa che ti è successa mentre facevi altro.|چیزی را تعریف کن که وقتی مشغول کار دیگری بودی برایت اتفاق افتاد.|while/when;was/were|I was waiting for the bus when I met an old friend.
A|What have you learned this year?|Di' una cosa che hai imparato o fatto quest'anno.|چیزی را بگو که امسال یاد گرفته‌ای یا انجام داده‌ای.|have/I've|This year I've learned a lot of English words.
*z16
The film was really ___.|boring;bored;bore;bores|Com'è il film: -ing.|فیلم چطور بود: ing.
I ___ in this flat since March.|have lived;live;lived;am living|Con since e ancora adesso: present perfect.|با since و ادامه تا الان: حال کامل.
We ___ to the museum last Saturday.|went;have gone;have been;go|Last Saturday: past simple.|last Saturday: گذشته ساده.
She ___ her ticket yet.|hasn't bought;didn't bought;doesn't buy;hasn't buy|Con yet: hasn't + participio.|با yet: hasn't + اسم مفعول.
He has known her ___ a long time.|for;since;ago;from|Durata: for.|مدت زمان: for.
Have you ever ___ a camel?|ridden;rode;ride;riding|Have + participio: ridden.|have + اسم مفعول: ridden.
Mum ___ every morning before work.|runs;has run;is running;ran just|Di solito: present simple.|معمولاً: حال ساده.
When ___ you start this course?|did;have;are;do|When e momento finito: did.|when و زمان تمام‌شده: did.
Look! The bus ___.|is coming;comes;has come yet;came|Succede adesso: present continuous.|الان در جریان است: حال استمراری.
*z17
I ___ dinner when the lights went off.|was cooking;cooked;have cooked;am cooking|Azione in corso interrotta: was cooking.|کار در جریان که قطع شد: was cooking.
You ___ touch that. It's hot!|mustn't;don't have to;mustn't to;haven't to|È vietato o pericoloso: mustn't.|ممنوع یا خطرناک: mustn't.
If he ___ late, we'll start without him.|is;will be;was;be|Dopo if: presente.|بعد از if: حال ساده.
The windows ___ every Friday.|are cleaned;is cleaned;clean;are clean by|Plurale, passivo al presente: are cleaned.|جمع، مجهول حال: are cleaned.
This photo ___ in 1975.|was taken;took;is taken;has taken|Passivo al passato: was taken.|مجهول گذشته: was taken.
You ___ wear a tie. It isn't necessary.|don't have to;mustn't;must;have to|Non è necessario: don't have to.|لازم نیست: don't have to.
We ___ each other since 2010.|have known;know;knew;are knowing|Con since: present perfect.|با since: حال کامل.
She ___ asleep while she was reading.|fell;was falling;has fallen;falls|Fatto breve: past simple, fell.|اتفاق کوتاه: گذشته ساده، fell.
*z18
He's thinking about ___ a new job.|finding;find;to find;found|Dopo una preposizione: -ing.|بعد از حرف اضافه: ing.
We decided ___ the train.|to take;taking;take;took|Dopo decide: to + verbo.|بعد از decide: to + فعل.
The woman ___ called you is my boss.|who;which;where;whose|Una persona: who.|برای آدم: who.
I'm not sure, but she ___ be French.|might;will;might to;is|Non sei sicuro: might.|مطمئن نیستی: might.
I finished ___ the book last night.|reading;to read;read;reads|Dopo finish: -ing.|بعد از finish: ing.
It's a film ___ won a big prize.|that;who;where;what|Una cosa: that.|برای چیز: that.
If you ask her, she ___ you.|will help;helps yesterday;helped;help|If + presente, will.|if + حال، will.
They ___ to us since Christmas.|haven't written;don't write;didn't write;aren't writing|Con since: present perfect.|با since: حال کامل.
*z19
That's the beach ___ we met.|where;which;who;whose|Un luogo: where.|برای مکان: where.
I know a girl ___ father is an actor.|whose;who;which;where|Possesso: whose.|مالکیت: whose.
The castle ___ in 1400.|was built;built;is built;has built|Passivo al passato: was built.|مجهول گذشته: was built.
While they ___, the thief came in.|were sleeping;slept yet;have slept;are sleeping|Azione in corso: were sleeping.|کار در جریان: were sleeping.
I ___ eaten here before. It's my first time.|have never;never have;didn't;am never|Esperienza: have never + participio.|تجربه: have never + اسم مفعول.
Take some water. You ___ be thirsty later.|might;might to;are;must to|Forse: might.|شاید: might.
I'd like ___ to the beach.|to go;going;go;went|Would like + to + verbo.|would like + to + فعل.
We ___ go home now. It's very late.|should;should to;are should;shoulds|Consiglio: should.|توصیه: should.
#art_a
She is a good person.|Lei è una brava persona.|او آدم خوبی است.
He is a nice boy.|Lui è un ragazzo simpatico.|او پسر مهربانی است.
You are a great kid!|Sei un bambino fantastico!|تو بچه فوق‌العاده‌ای هستی!
I'm a happy man.|Sono un uomo felice.|من مرد خوشحالی هستم.
She is a beautiful baby.|È una bella bambina.|او نوزاد زیبایی است.
They are nice people.|Sono persone simpatiche.|آن‌ها آدم‌های مهربانی هستند.
A||Di' che Anna è una brava persona.|بگو آنا آدم خوبی است.|a;good|Anna is a good person.
A||Di' che Tom è un ragazzo simpatico.|بگو تام پسر مهربانی است.|a;boy|Tom is a nice boy.
#art_the
The man is happy.|L'uomo è felice.|آن مرد خوشحال است.
The people are nice.|Le persone sono simpatiche.|آن آدم‌ها مهربان هستند.
The lady is beautiful.|La signora è bella.|آن خانم زیباست.
He is a boy. The boy is sad.|È un ragazzo. Il ragazzo è triste.|او یک پسر است. آن پسر ناراحت است.
The kids are fine.|I bambini stanno bene.|بچه‌ها خوبند.
She is a nice woman. The woman is cold.|È una donna simpatica. La donna ha freddo.|او زن مهربانی است. آن زن سردش است.
A||Di' che il bambino piccolo è felice.|بگو نوزاد خوشحال است.|the baby|The baby is happy.
A||Di' che la signora è simpatica.|بگو آن خانم مهربان است.|the lady/the woman|The lady is nice.
#art_zero
I like birds.|Mi piacciono gli uccelli.|از پرنده‌ها خوشم می‌آید.
The dog is in the garden.|Il cane è in giardino.|سگ در باغ است.
We don't eat meat.|Noi non mangiamo la carne.|ما گوشت نمی‌خوریم.
Do children like animals?|Ai bambini piacciono gli animali?|بچه‌ها حیوانات را دوست دارند؟
There is an elephant at the zoo.|C'è un elefante allo zoo.|در باغ وحش یک فیل هست.
My sister goes to school by bus.|Mia sorella va a scuola in autobus.|خواهرم با اتوبوس به مدرسه می‌رود.
A|Which animals do you like?|Di' quali animali ti piacciono, in generale.|بگو به‌طور کلی از چه حیواناتی خوشت می‌آید.|I like/I love|I like cats and horses.
A||Di' che in giardino c'è un gatto.|بگو در باغ یک گربه هست.|a cat;garden|There is a cat in the garden.
#eding
I'm bored. This film is boring.|Sono annoiato. Questo film è noioso.|حوصله‌ام سر رفته. این فیلم خسته‌کننده است.
We were very tired after that tiring day.|Eravamo molto stanchi dopo quella giornata faticosa.|بعد از آن روز خسته‌کننده خیلی خسته بودیم.
She was surprised because the news was surprising.|Era sorpresa perché la notizia era sorprendente.|تعجب کرد چون خبر تعجب‌آور بود.
Are you interested in music?|Ti interessa la musica?|به موسیقی علاقه داری؟
It's an exciting game and the kids are excited.|È una partita emozionante e i bambini sono entusiasti.|بازی هیجان‌انگیزی است و بچه‌ها هیجان‌زده‌اند.
He has told me an interesting story.|Mi ha raccontato una storia interessante.|داستان جالبی برایم تعریف کرده است.
A|What are you interested in?|Di' che cosa ti interessa.|بگو به چه چیزی علاقه داری.|interested in|I'm interested in history.
A||Di' una cosa che trovi noiosa.|چیزی را بگو که به نظرت خسته‌کننده است.|boring|I think football is boring.
#timecl
I'll call you when I get home.|Ti chiamerò quando arrivo a casa.|وقتی به خانه برسم به تو زنگ می‌زنم.
As soon as it stops raining, we'll go out.|Appena smette di piovere usciremo.|به محض اینکه باران بند بیاید بیرون می‌رویم.
We'll wait here until you come back.|Aspetteremo qui finché non torni.|تا وقتی برگردی اینجا صبر می‌کنیم.
Will you feed the cat before you leave?|Darai da mangiare al gatto prima di partire?|قبل از رفتن به گربه غذا می‌دهی؟
After I finish this book, I'll lend it to you.|Dopo aver finito questo libro te lo presterò.|بعد از تمام کردن این کتاب آن را به تو قرض می‌دهم.
She'll be happy when she sees you.|Sarà felice quando ti vedrà.|وقتی تو را ببیند خوشحال می‌شود.
A|What will you do when you get home today?|Di' cosa farai quando arriverai a casa.|بگو وقتی به خانه برسی چه می‌کنی.|when I get;I'll/will|When I get home, I'll have a shower.
A||Di' a un amico che lo chiamerai appena sarai pronto.|به دوستت بگو به محض آماده شدن به او زنگ می‌زنی.|as soon as;call|I'll call you as soon as I'm ready.
#ableto
I'll be able to help you tomorrow.|Domani potrò aiutarti.|فردا می‌توانم کمکت کنم.
We were able to find a cheap hotel.|Siamo riusciti a trovare un hotel economico.|توانستیم هتل ارزانی پیدا کنیم.
She hasn't been able to sleep this week.|Questa settimana non è riuscita a dormire.|این هفته نتوانسته بخوابد.
Will you be able to come on Sunday?|Potrai venire domenica?|یکشنبه می‌توانی بیایی؟
He won't be able to drive for a month.|Non potrà guidare per un mese.|یک ماه نمی‌تواند رانندگی کند.
I'd like to be able to speak Persian.|Vorrei saper parlare persiano.|دوست دارم بتوانم فارسی حرف بزنم.
A||Di' che sabato non potrai venire.|بگو شنبه نمی‌توانی بیایی.|won't be able to|I won't be able to come on Saturday.
A|What would you like to be able to do?|Di' una cosa che vorresti saper fare.|بگو دوست داری چه کاری بلد باشی.|be able to|I'd like to be able to play the piano.
#purpose
I went out to buy some milk.|Sono uscito per comprare del latte.|بیرون رفتم تا شیر بخرم.
She's saving money to visit her sister.|Risparmia per andare a trovare sua sorella.|پول پس‌انداز می‌کند تا به دیدن خواهرش برود.
Speak slowly so that I can understand you.|Parla lentamente, così ti capisco.|آهسته حرف بزن تا بفهمم.
We left early in order to avoid the traffic.|Siamo partiti presto per evitare il traffico.|زود راه افتادیم تا به ترافیک نخوریم.
He moved closer so that he could hear.|Si è avvicinato per poter sentire.|نزدیک‌تر آمد تا بتواند بشنود.
Did you come here to study?|Sei venuto qui per studiare?|برای درس خواندن به اینجا آمدی؟
A|Why are you learning English?|Di' perché impari l'inglese, usando to.|با to بگو چرا انگلیسی یاد می‌گیری.|to|I'm learning English to find a better job.
A||Chiedi a qualcuno di parlare lentamente, così capisci.|از کسی بخواه آهسته حرف بزند تا بفهمی.|slowly;so that|Please speak slowly so that I can understand.
#indq
Could you tell me where the toilet is?|Può dirmi dov'è il bagno?|می‌شود بگویید دستشویی کجاست؟
Do you know what time the bank opens?|Sai a che ora apre la banca?|می‌دانی بانک چه ساعتی باز می‌شود؟
Do you know if there's a pharmacy near here?|Sai se c'è una farmacia qui vicino?|می‌دانی این نزدیکی داروخانه هست؟
Could you tell me how much this costs?|Può dirmi quanto costa questo?|می‌شود بگویید این چند است؟
I don't know where she lives.|Non so dove abita.|نمی‌دانم کجا زندگی می‌کند.
Can you tell me why you're late?|Puoi dirmi perché sei in ritardo?|می‌شود بگویی چرا دیر کردی؟
A||Chiedi con gentilezza dov'è la stazione.|مؤدبانه بپرس ایستگاه کجاست.|where the station is|Could you tell me where the station is, please?
A||Chiedi a che ora parte il treno, cominciando con Do you know.|با Do you know بپرس قطار چه ساعتی حرکت می‌کند.|do you know;train leaves|Do you know what time the train leaves?
#usedto2
I'm used to working at night.|Sono abituato a lavorare di notte.|به شب کار کردن عادت دارم.
She's getting used to her new school.|Si sta abituando alla nuova scuola.|دارد به مدرسه جدیدش عادت می‌کند.
We aren't used to this cold weather.|Non siamo abituati a questo freddo.|به این هوای سرد عادت نداریم.
Are you used to living alone?|Sei abituato a vivere da solo?|به تنها زندگی کردن عادت داری؟
I'll never get used to getting up at five!|Non mi abituerò mai ad alzarmi alle cinque!|هیچ وقت به ساعت پنج بیدار شدن عادت نمی‌کنم!
He used to eat meat, but now he's used to vegetables.|Una volta mangiava carne, ma ora è abituato alle verdure.|قبلاً گوشت می‌خورد، ولی حالا به سبزیجات عادت دارد.
A|What are you used to doing every morning?|Di' una cosa che sei abituato a fare la mattina.|بگو صبح‌ها به چه کاری عادت داری.|used to|I'm used to having coffee at seven.
A||Di' che ti stai abituando al nuovo lavoro.|بگو داری به کار جدیدت عادت می‌کنی.|getting used to;job|I'm getting used to my new job.
#pastperf_cf
When we got to the station, the train had left.|Quando siamo arrivati in stazione il treno era partito.|وقتی به ایستگاه رسیدیم قطار رفته بود.
He opened the window and looked outside.|Ha aperto la finestra e ha guardato fuori.|پنجره را باز کرد و بیرون را نگاه کرد.
I wasn't hungry because I had already eaten.|Non avevo fame perché avevo già mangiato.|گرسنه نبودم چون قبلاً غذا خورده بودم.
She told me what had happened.|Mi ha raccontato cosa era successo.|برایم تعریف کرد چه اتفاقی افتاده بود.
She turned off the light and went to bed.|Ha spento la luce ed è andata a letto.|چراغ را خاموش کرد و به رختخواب رفت.
He failed because he hadn't studied.|Non ha passato l'esame perché non aveva studiato.|رد شد چون درس نخوانده بود.
A|Why were you tired yesterday?|Di' che eri stanco perché avevi dormito male.|بگو خسته بودی چون بد خوابیده بودی.|because;had slept/hadn't slept|I was tired because I had slept badly.
A||Di' che quando sei arrivato, loro avevano già mangiato.|بگو وقتی رسیدی آن‌ها قبلاً غذا خورده بودند.|when;had/they'd;eaten|When I arrived, they had already eaten.
#letmake
You always make me laugh.|Mi fai sempre ridere.|همیشه مرا می‌خندانی.
My parents didn't let me have a dog.|I miei genitori non mi lasciavano avere un cane.|پدر و مادرم نمی‌گذاشتند سگ داشته باشم.
I want you to come with me.|Voglio che tu venga con me.|می‌خواهم با من بیایی.
She asked me to close the door.|Mi ha chiesto di chiudere la porta.|از من خواست در را ببندم.
Let me help you with that box.|Lascia che ti aiuti con quella scatola.|بگذار با آن جعبه کمکت کنم.
What makes you happy?|Cosa ti rende felice?|چه چیزی خوشحالت می‌کند؟
A|What makes you laugh?|Di' che cosa ti fa ridere.|بگو چه چیزی تو را می‌خنداند.|makes me/make me|My dog makes me laugh.
A||Di' a un amico che vuoi che resti.|به دوستت بگو می‌خواهی بماند.|want you to|I want you to stay.
#sosuch
It's so hot today!|Fa così caldo oggi!|امروز چقدر گرم است!
She's such a nice person!|È una persona così gentile!|چه آدم مهربانی است!
I was so tired that I fell asleep on the sofa.|Ero così stanco che mi sono addormentato sul divano.|آن‌قدر خسته بودم که روی مبل خوابم برد.
It was such a good book that I finished it in a day.|Era un libro così bello che l'ho finito in un giorno.|آن‌قدر کتاب خوبی بود که یک‌روزه تمامش کردم.
There were so many people that we couldn't get in.|C'era così tanta gente che non siamo riusciti a entrare.|آن‌قدر شلوغ بود که نتوانستیم وارد شویم.
Why are you so late?|Perché sei così in ritardo?|چرا این‌قدر دیر کردی؟
A||Di' che è una casa così bella!|بگو چه خانه قشنگی است!|such a;house|It's such a beautiful house!
A|How was your day?|Di' che eri così stanco che sei andato a letto presto.|بگو آن‌قدر خسته بودی که زود خوابیدی.|so;that|I was so tired that I went to bed early.
#cond12
If I have time tonight, I'll cook.|Se stasera ho tempo, cucino.|اگر امشب وقت داشته باشم آشپزی می‌کنم.
If I had more time, I'd cook every day.|Se avessi più tempo cucinerei ogni giorno.|اگر وقت بیشتری داشتم هر روز آشپزی می‌کردم.
If she calls, tell her I'm out.|Se chiama, dille che sono fuori.|اگر زنگ زد بگو بیرونم.
I'd help you if I could.|Ti aiuterei se potessi.|اگر می‌توانستم کمکت می‌کردم.
Will you be angry if I'm late?|Ti arrabbierai se faccio tardi?|اگر دیر کنم عصبانی می‌شوی؟
What would you say if you met him?|Cosa diresti se lo incontrassi?|اگر او را می‌دیدی چه می‌گفتی؟
A|What will you do if it rains on Sunday?|Di' cosa farai se domenica piove.|بگو اگر یکشنبه باران ببارد چه می‌کنی.|I'll/I will/we'll|If it rains, I'll stay at home.
A|Where would you go if you could fly?|Di' dove andresti se potessi volare.|بگو اگر می‌توانستی پرواز کنی کجا می‌رفتی.|I'd/I would|I'd fly to my family in Iran.
#contrast
Although it was raining, we went for a walk.|Anche se pioveva, siamo andati a fare una passeggiata.|با اینکه باران می‌آمد، قدم زدیم.
Despite the cold, the kids are playing outside.|Nonostante il freddo, i bambini giocano fuori.|با وجود سرما، بچه‌ها بیرون بازی می‌کنند.
I like the flat. However, it's far from work.|L'appartamento mi piace. Tuttavia è lontano dal lavoro.|از آپارتمان خوشم می‌آید. با این حال از محل کار دور است.
He didn't say anything although he was angry.|Non ha detto niente anche se era arrabbiato.|با اینکه عصبانی بود چیزی نگفت.
Despite being very rich, she lives in a small house.|Nonostante sia molto ricca, vive in una casa piccola.|با اینکه خیلی پولدار است، در خانه کوچکی زندگی می‌کند.
Despite our problems, we're happy.|Nonostante i nostri problemi, siamo felici.|با وجود مشکلاتمان خوشحالیم.
A||Di' che sei uscito nonostante la pioggia.|بگو با وجود باران بیرون رفتی.|despite the rain|I went out despite the rain.
A||Di' che lavori anche se sei stanco.|بگو با اینکه خسته‌ای کار می‌کنی.|although|I'm working although I'm tired.
#passive_more
My phone has been stolen!|Mi hanno rubato il telefono!|گوشی‌ام را دزدیده‌اند!
The new school will be opened in May.|La nuova scuola sarà aperta a maggio.|مدرسه جدید در ماه مه باز می‌شود.
This can't be washed at sixty degrees.|Questo non si può lavare a sessanta gradi.|این را نمی‌شود در شصت درجه شست.
Both windows have been closed.|Tutte e due le finestre sono state chiuse.|هر دو پنجره بسته شده‌اند.
The form must be signed here.|Il modulo deve essere firmato qui.|فرم باید اینجا امضا شود.
Has the problem been solved?|Il problema è stato risolto?|مشکل حل شده است؟
A||Di' che la riunione è stata cancellata.|بگو جلسه لغو شده است.|meeting;has been|The meeting has been cancelled.
A||Di' che il lavoro sarà finito domani.|بگو کار فردا تمام می‌شود.|will be;tomorrow|The work will be finished tomorrow.
#fewlittle
I'll be back in a few minutes.|Torno tra qualche minuto.|چند دقیقه دیگر برمی‌گردم.
There's a little soup left.|È rimasta un po' di zuppa.|کمی سوپ مانده است.
Few people speak this language.|Poche persone parlano questa lingua.|آدم‌های کمی به این زبان حرف می‌زنند.
We have very little money this month.|Questo mese abbiamo pochissimi soldi.|این ماه پول خیلی کمی داریم.
Would you like a little more cake?|Vuoi ancora un po' di torta?|کمی دیگر کیک می‌خواهی؟
I've got a few of her books.|Ho alcuni dei suoi libri.|چند تا از کتاب‌هایش را دارم.
A|How many people do you know here?|Di' che conosci qualche persona.|بگو چند نفر را می‌شناسی.|a few|I know a few people here.
A|Do you speak Spanish?|Di' che parli un po' di spagnolo.|بگو کمی اسپانیایی بلدی.|a little|Yes, I speak a little Spanish.
#reported_q
She asked me where I worked.|Mi ha chiesto dove lavoravo.|از من پرسید کجا کار می‌کنم.
He asked if I was married.|Ha chiesto se ero sposato.|پرسید آیا ازدواج کرده‌ام.
They asked me how old I was.|Mi hanno chiesto quanti anni avevo.|از من پرسیدند چند سال دارم.
The doctor told me to rest.|Il medico mi ha detto di riposare.|دکتر به من گفت استراحت کنم.
I asked her what she wanted.|Le ho chiesto cosa voleva.|از او پرسیدم چه می‌خواهد.
She told us not to worry.|Ci ha detto di non preoccuparci.|به ما گفت نگران نباشیم.
A||Racconta che ti hanno chiesto il tuo nome (what my name…).|تعریف کن که اسمت را پرسیدند (what my name…).|asked;my name was|They asked me what my name was.
A||Racconta che il medico ti ha detto di bere più acqua.|تعریف کن که دکتر به تو گفت آب بیشتری بنوشی.|told me to;water|The doctor told me to drink more water.
#cf_b1p
I used to be shy, but I've changed.|Una volta ero timido, ma sono cambiato.|قبلاً خجالتی بودم، ولی عوض شده‌ام.
She said she had never been to Italy.|Ha detto che non era mai stata in Italia.|گفت هیچ وقت به ایتالیا نرفته است.
If I were you, I'd tell him the truth.|Se fossi in te gli direi la verità.|اگر جای تو بودم حقیقت را به او می‌گفتم.
As soon as I finish, I'll help you.|Appena finisco ti aiuto.|به محض اینکه تمام کنم کمکت می‌کنم.
The tickets have already been sold.|I biglietti sono già stati venduti.|بلیت‌ها قبلاً فروخته شده‌اند.
It was such a long trip that we slept all day.|È stato un viaggio così lungo che abbiamo dormito tutto il giorno.|سفر آن‌قدر طولانی بود که تمام روز خوابیدیم.
A|What did you use to like when you were ten?|Di' cosa ti piaceva a dieci anni.|بگو در ده سالگی چه چیزی دوست داشتی.|used to|I used to like cartoons.
A|What would you change in your life if you could?|Di' cosa cambieresti nella tua vita.|بگو در زندگی‌ات چه چیزی را عوض می‌کردی.|I'd/I would|I'd work less and travel more.
*z20
I'll call you as soon as I ___ home.|get;will get;got;getting|As soon as + presente.|as soon as + حال ساده.
He won't ___ come tomorrow.|be able to;can;able to;could|Futuro: be able to.|آینده: be able to.
I opened the window ___ some air.|to get;for get;so that;for to get|Scopo: to + verbo.|هدف: to + فعل.
Could you tell me where ___?|the lift is;is the lift;does the lift;the lift|Ordine normale: the lift is.|ترتیب معمولی: the lift is.
We sat near the window so that we ___ see the sea.|could;to;for;in order|So that + soggetto + verbo.|so that + فاعل + فعل.
We'll wait ___ the bus comes.|until;so that;for;to|Finché non: until.|تا وقتی که: until.
Do you know what time it ___?|starts;does start;start;is start|Does sparisce: it starts.|does حذف می‌شود: it starts.
I'm reading a book ___ by a doctor.|written;wrote;writing;write|Scritto da: written.|نوشته‌شده توسط: written.
*z21
There ___ to be a shop here.|used;use;was used;uses|C'era una volta: there used to be.|قبلاً بود: there used to be.
She's used to ___ alone.|living;live;lived;lives|Be used to + -ing.|be used to + ing.
I was late because I ___ the bus.|had missed;have missed;miss;am missing|Successo prima: had missed.|قبل‌تر اتفاق افتاده: had missed.
My boss made me ___ late.|work;to work;working;worked|Make + persona + verbo.|make + شخص + فعل.
I want you ___ careful.|to be;be;being;that you are|Want + persona + to + verbo.|want + شخص + to + فعل.
Let me ___ you something.|show;to show;showing;showed|Let + persona + verbo.|let + شخص + فعل.
When he called, I ___ dinner, so I wasn't hungry.|had already had;already have;have already;am already having|Era già successo: had had.|قبلاً اتفاق افتاده بود: had had.
Did you ___ to live in Rome?|use;used;using;uses|Con did: use.|با did: use.
*z22
It was ___ good food that we ate everything.|such;so;such a;so a|Food non si conta: such.|food غیرقابل شمارش است: such.
If I ___ the answer, I'd tell you.|knew;know;will know;would know|Immaginario: passato.|خیالی: گذشته.
If it's sunny tomorrow, we ___ to the beach.|'ll go;'d go;went;goes|Possibile: will.|ممکن: will.
___ the rain, the match started.|Despite;Although;However;Because|Davanti a un nome: despite.|قبل از اسم: despite.
He was ___ tired that he couldn't talk.|so;such;such a;too much|Solo aggettivo: so.|فقط صفت: so.
I'd take the train if I ___ you.|were;am;will be;be|If I were you.|If I were you.
___ she's young, she knows a lot.|Although;Despite;However;So|Soggetto e verbo: although.|فاعل و فعل: although.
You should ___ a doctor.|see;to see;seeing;saw|Should + verbo.|should + فعل.
*z23
The work will ___ finished on Friday.|be;been;is;being|Will be + participio.|will be + اسم مفعول.
I have ___ questions for you.|a few;a little;little;much|Si contano: a few.|قابل شمارش: a few.
She said she ___ tired.|was;is;be;has|Un passo indietro: was.|یک قدم به گذشته: was.
He asked me where I ___.|worked;do work;did work;work do|Ordine normale: I worked.|ترتیب معمولی: I worked.
She ___ us to wait.|told;said;spoke;talked|Con la persona: told.|با شخص: told.
There's very ___ water in the bottle.|little;few;a few;many|Non si conta: little.|غیرقابل شمارش: little.
You're from Italy, ___?|aren't you;are you;don't you;isn't it|Frase affermativa con are: aren't you?|جمله مثبت با are: aren't you?
My car has ___ repaired.|been;be;was;being|Has been + participio.|has been + اسم مفعول.
`;
const PRACTICE = {}, ASKS = {}, RECAP = {};
{ let id = '', z = false; PRACTICE_SRC.trim().split('\n').forEach(l => {
  if (l[0] === '#' || l[0] === '*') { id = l.slice(1); z = l[0] === '*'; if (z) RECAP[id] = []; else { PRACTICE[id] = []; ASKS[id] = []; } return; }
  const f = l.split('|');
  if (z) RECAP[id].push({ q: f[0], opts: f[1].split(';'), ans: null, why: { it: f[2], fa: f[3] } });
  else if (f[0] === 'A') ASKS[id].push({ q: f[1], it: f[2], fa: f[3], keys: f[4].split(';').map(x => x.split('/')), model: f[5] });
  else PRACTICE[id].push({ en: f[0], it: f[1], fa: f[2] });
}); }
