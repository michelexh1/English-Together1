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
Where ___ you live?|do;are;does;is|Live vuole do.|live با do می‌آید.
Where ___ you from?|are;do;does;is|Essere di un posto: are.|اهل جایی بودن: are.
There ___ three horses in the park.|are;is;have;has|Tre cavalli: there are.|سه اسب: there are.
My cat ___ milk.|doesn't drink;don't drink;isn't drink;doesn't drinks|My cat = it: doesn't + verbo base.|My cat یعنی it: doesn't + فعل ساده.
It ___ cold today.|is;has;does;makes|Il tempo si dice con it is: it is cold.|هوا با it is گفته می‌شود: it is cold.
___ these shoes? — Fifty euros.|How much are;How many are;How much is;How old are|Il prezzo, con più cose: How much are…?|قیمت چند چیز: How much are…?
#pc
I'm studying English now.|Adesso sto studiando inglese.|الان دارم انگلیسی می‌خوانم.
Where are you going?|Dove stai andando?|کجا داری می‌روی؟
Who is singing?|Chi sta cantando?|کی دارد آواز می‌خواند؟
She isn't working today, she's sick.|Oggi non lavora, è malata.|امروز کار نمی‌کند، مریض است.
My parents are eating in the kitchen.|I miei genitori stanno mangiando in cucina.|پدر و مادرم دارند در آشپزخانه غذا می‌خورند.
Why are they running?|Perché stanno correndo?|چرا دارند می‌دوند؟
#freq
How often do you wash your hair?|Ogni quanto ti lavi i capelli?|چند وقت یک بار موهایت را می‌شویی؟
I always make the bed in the morning.|La mattina rifaccio sempre il letto.|صبح‌ها همیشه تخت را مرتب می‌کنم.
He never closes the door.|Non chiude mai la porta.|او هیچ وقت در را نمی‌بندد.
Do you usually drive to work?|Di solito vai al lavoro in macchina?|معمولاً با ماشین سر کار می‌روی؟
We sometimes walk in the park.|A volte passeggiamo nel parco.|گاهی در پارک قدم می‌زنیم.
Why are you always late?|Perché sei sempre in ritardo?|چرا همیشه دیر می‌کنی؟
#was
Where were you yesterday?|Dov'eri ieri?|دیروز کجا بودی؟
I was at home with my family.|Ero a casa con la mia famiglia.|با خانواده‌ام در خانه بودم.
Was your mother angry?|Tua madre era arrabbiata?|مادرت عصبانی بود؟
They weren't ready.|Non erano pronti.|آماده نبودند.
Why was he so sad?|Perché era così triste?|چرا این‌قدر ناراحت بود؟
The weather was beautiful.|Il tempo era bellissimo.|هوا عالی بود.
#past
What did you do yesterday?|Cosa hai fatto ieri?|دیروز چه کار کردی؟
We went to the museum last week.|La settimana scorsa siamo andati al museo.|هفته پیش به موزه رفتیم.
She didn't go to work.|Non è andata al lavoro.|سر کار نرفت.
Who did you meet?|Chi hai incontrato?|کی را دیدی؟
When did they arrive?|Quando sono arrivati?|کی رسیدند؟
He made dinner for us last night.|Ieri sera ha preparato la cena per noi.|دیشب برای ما شام درست کرد.
#goingto
What are you going to cook tonight?|Cosa cucini stasera?|امشب می‌خواهی چه بپزی؟
I'm going to clean the house tomorrow.|Domani pulirò la casa.|فردا می‌خواهم خانه را تمیز کنم.
She isn't going to come with us.|Non ha intenzione di venire con noi.|او قصد ندارد با ما بیاید.
When are you going to call him?|Quando hai intenzione di chiamarlo?|کی می‌خواهی به او زنگ بزنی؟
Are they going to build a house?|Hanno intenzione di costruire una casa?|می‌خواهند خانه بسازند؟
It's going to be a beautiful day.|Sarà una bella giornata.|روز قشنگی خواهد بود.
#some
How much money do you have?|Quanti soldi hai?|چقدر پول داری؟
How many tickets do we need?|Quanti biglietti ci servono?|چند بلیت لازم داریم؟
There isn't any milk.|Non c'è latte.|شیر نداریم.
I need some eggs and some bread.|Mi servono delle uova e del pane.|کمی تخم‌مرغ و نان لازم دارم.
Are there any shops in this street?|Ci sono negozi in questa via?|در این خیابان مغازه‌ای هست؟
Why did you buy so many apples?|Perché hai comprato così tante mele?|چرا این همه سیب خریدی؟
#trip
How did you travel to London?|Come hai viaggiato fino a Londra?|چطور به لندن سفر کردی؟
We stayed in a small hotel near the beach.|Siamo stati in un piccolo hotel vicino alla spiaggia.|در هتل کوچکی نزدیک ساحل ماندیم.
Is the airport far from here?|L'aeroporto è lontano da qui?|فرودگاه از اینجا دور است؟
They are flying to Spain next week.|La settimana prossima volano in Spagna.|هفته آینده به اسپانیا پرواز می‌کنند.
Why did you take the train?|Perché hai preso il treno?|چرا با قطار رفتی؟
Where did you buy this map?|Dove hai comprato questa mappa?|این نقشه را کجا خریدی؟
#sky
Is it going to snow tomorrow?|Domani nevicherà?|فردا برف می‌آید؟
It rained a lot last week.|La settimana scorsa ha piovuto molto.|هفته پیش خیلی باران آمد.
What was the weather like in Iran?|Che tempo faceva in Iran?|هوا در ایران چطور بود؟
It's raining. Take your umbrella!|Piove. Prendi l'ombrello!|باران می‌آید. چترت را بردار!
There was fog this morning.|Stamattina c'era la nebbia.|امروز صبح مه بود.
How often does it snow here?|Ogni quanto nevica qui?|اینجا چند وقت یک بار برف می‌آید؟
#comp
Your house is bigger than my house.|La tua casa è più grande della mia.|خانه تو از خانه من بزرگ‌تر است.
This book is more difficult than that one.|Questo libro è più difficile di quello.|این کتاب از آن یکی سخت‌تر است.
Who is the youngest in your family?|Chi è il più giovane della tua famiglia?|کوچک‌ترین عضو خانواده‌ات کیست؟
Which is the best restaurant in town?|Qual è il miglior ristorante della città?|بهترین رستوران شهر کدام است؟
My car is older than your car.|La mia macchina è più vecchia della tua.|ماشین من از ماشین تو قدیمی‌تر است.
Why is Monday the worst day?|Perché il lunedì è il giorno peggiore?|چرا دوشنبه بدترین روز است؟
#too
This soup is too salty.|Questa zuppa è troppo salata.|این سوپ خیلی شور است.
The room isn't big enough.|La stanza non è abbastanza grande.|اتاق به اندازه کافی بزرگ نیست.
There are too many people here.|Ci sono troppe persone qui.|اینجا آدم‌های زیادی هست.
Is the music too loud?|La musica è troppo alta?|صدای موسیقی زیاد بلند است؟
It's too late, let's go home.|È troppo tardi, andiamo a casa.|خیلی دیر است، برویم خانه.
Why don't we have enough money?|Perché non abbiamo abbastanza soldi?|چرا پول کافی نداریم؟
#future
What will you do tomorrow?|Cosa farai domani?|فردا چه کار خواهی کرد؟
I'll help you with your bags.|Ti aiuto con le borse.|در بردن کیف‌هایت کمکت می‌کنم.
She won't be late.|Non farà tardi.|دیر نخواهد کرد.
Will they win the match?|Vinceranno la partita?|مسابقه را می‌برند؟
When will you finish?|Quando finirai?|کی تمام می‌کنی؟
I think it will rain on Sunday.|Penso che domenica pioverà.|فکر می‌کنم یکشنبه باران بیاید.
#pp
Have you ever visited Iran?|Hai mai visitato l'Iran?|تا حالا به ایران سفر کرده‌ای؟
I've never flown before.|Non ho mai volato prima.|تا حالا پرواز نکرده‌ام.
She has already arranged the trip.|Ha già organizzato il viaggio.|او سفر را از قبل هماهنگ کرده است.
Where have you been?|Dove sei stato?|کجا بوده‌ای؟
We haven't booked the hotel yet.|Non abbiamo ancora prenotato l'hotel.|هنوز هتل را رزرو نکرده‌ایم.
#forsince
I've lived here since 2015.|Vivo qui dal 2015.|از سال ۲۰۱۵ اینجا زندگی می‌کنم.
She has known him for ten years.|Lo conosce da dieci anni.|ده سال است که او را می‌شناسد.
How long have you been in London?|Da quanto tempo sei a Londra?|چند وقت است که در لندنی؟
We haven't seen them for months.|Non li vediamo da mesi.|ماه‌هاست که آن‌ها را ندیده‌ایم.
He hasn't called since Monday.|Non chiama da lunedì.|از دوشنبه زنگ نزده است.
#rel
The woman who lives next door is very kind.|La donna che abita accanto è molto gentile.|زنی که همسایه ماست خیلی مهربان است.
This is the book that I told you about.|Questo è il libro di cui ti ho parlato.|این همان کتابی است که درباره‌اش به تو گفتم.
Do you know anyone who speaks Persian?|Conosci qualcuno che parla persiano?|کسی را می‌شناسی که فارسی حرف بزند؟
The restaurant where we met is closed now.|Il ristorante dove ci siamo conosciuti adesso è chiuso.|رستورانی که در آن آشنا شدیم الان بسته است.
I like people who are honest.|Mi piacciono le persone sincere.|از آدم‌های صادق خوشم می‌آید.
#modals
You should see a doctor.|Dovresti andare dal medico.|باید پیش دکتر بروی.
What should I do?|Cosa dovrei fare?|چه کار باید بکنم؟
I have to take this medicine twice a day.|Devo prendere questa medicina due volte al giorno.|باید این دارو را روزی دو بار بخورم.
You mustn't smoke in the hospital.|In ospedale è vietato fumare.|در بیمارستان نباید سیگار بکشی.
She might be ill.|Potrebbe essere malata.|شاید مریض باشد.
#cond1
If it rains, we'll take a taxi.|Se piove, prenderemo un taxi.|اگر باران بیاید، تاکسی می‌گیریم.
What will you do if you miss the train?|Cosa farai se perdi il treno?|اگر به قطار نرسی چه می‌کنی؟
You'll be tired if you don't rest.|Sarai stanco se non ti riposi.|اگر استراحت نکنی خسته می‌شوی.
If you feel ill, stay at home.|Se ti senti male, resta a casa.|اگر حالت خوب نیست، خانه بمان.
I won't go if you don't come.|Non andrò se non vieni.|اگر تو نیایی، من نمی‌روم.
#gerinf
I enjoy cooking for my friends.|Mi piace cucinare per i miei amici.|از آشپزی برای دوستانم لذت می‌برم.
She wants to learn to dance.|Vuole imparare a ballare.|می‌خواهد رقصیدن یاد بگیرد.
We decided to stay at home.|Abbiamo deciso di restare a casa.|تصمیم گرفتیم خانه بمانیم.
Do you mind opening the window?|Ti dispiace aprire la finestra?|می‌شود لطفاً پنجره را باز کنی؟
He stopped smoking last year.|Ha smesso di fumare l'anno scorso.|پارسال سیگار را ترک کرد.
#passive
This house was built in 1950.|Questa casa è stata costruita nel 1950.|این خانه در سال ۱۹۵۰ ساخته شد.
English is spoken here.|Qui si parla inglese.|اینجا انگلیسی صحبت می‌شود.
When was the letter sent?|Quando è stata spedita la lettera?|نامه کی فرستاده شد؟
The meeting was cancelled.|La riunione è stata annullata.|جلسه لغو شد.
Where are these shoes made?|Dove sono fatte queste scarpe?|این کفش‌ها کجا ساخته می‌شوند؟
#pastcont
What were you doing at eight last night?|Cosa stavi facendo ieri sera alle otto?|دیشب ساعت هشت داشتی چه کار می‌کردی؟
I was cooking when you called.|Stavo cucinando quando hai chiamato.|وقتی زنگ زدی داشتم آشپزی می‌کردم.
They weren't listening to the teacher.|Non stavano ascoltando l'insegnante.|به حرف معلم گوش نمی‌دادند.
It was raining when we left.|Pioveva quando siamo usciti.|وقتی رفتیم باران می‌آمد.
Why was she crying?|Perché piangeva?|چرا داشت گریه می‌کرد؟
#usedto
I used to live near the sea.|Una volta vivevo vicino al mare.|قبلاً نزدیک دریا زندگی می‌کردم.
Where did you use to work?|Dove lavoravi prima?|قبلاً کجا کار می‌کردی؟
She didn't use to drink coffee.|Prima non beveva caffè.|قبلاً قهوه نمی‌خورد.
We used to write letters.|Una volta scrivevamo lettere.|قبلاً نامه می‌نوشتیم.
I'm used to getting up early now.|Ormai sono abituato ad alzarmi presto.|دیگر به زود بیدار شدن عادت کرده‌ام.
#pastperf
The train had already left when I arrived.|Il treno era già partito quando sono arrivato.|وقتی رسیدم قطار رفته بود.
I had never seen snow before.|Non avevo mai visto la neve prima.|تا آن موقع برف ندیده بودم.
She was sad because she had lost her ring.|Era triste perché aveva perso l'anello.|ناراحت بود چون انگشترش را گم کرده بود.
Had you met him before the party?|Lo avevi conosciuto prima della festa?|قبل از مهمانی او را دیده بودی؟
I couldn't get in because I had forgotten the keys.|Non potevo entrare perché avevo dimenticato le chiavi.|نمی‌توانستم وارد شوم چون کلیدها را فراموش کرده بودم.
#cond2
If I were you, I would call her.|Se fossi in te, la chiamerei.|اگر جای تو بودم، به او زنگ می‌زدم.
What would you do if you won a lot of money?|Cosa faresti se vincessi molti soldi?|اگر پول زیادی می‌بردی چه می‌کردی؟
If we had a car, we could go to the lake.|Se avessimo una macchina, potremmo andare al lago.|اگر ماشین داشتیم، می‌توانستیم به دریاچه برویم.
I wouldn't say that if I were you.|Al posto tuo non lo direi.|اگر جای تو بودم این را نمی‌گفتم.
Where would you live if you could choose?|Dove vivresti se potessi scegliere?|اگر می‌توانستی انتخاب کنی، کجا زندگی می‌کردی؟
#reported
He told me he didn't like his job.|Mi ha detto che non gli piaceva il suo lavoro.|به من گفت کارش را دوست ندارد.
They asked me where I worked.|Mi hanno chiesto dove lavoravo.|از من پرسیدند کجا کار می‌کنم.
My boss said we could go home.|Il mio capo ha detto che potevamo andare a casa.|رئیسم گفت می‌توانیم به خانه برویم.
She said she was leaving.|Ha detto che stava andando via.|گفت دارد می‌رود.
He asked if I was married.|Ha chiesto se ero sposato.|پرسید آیا ازدواج کرده‌ام.
#tags
It's a beautiful day, isn't it?|È una bella giornata, vero?|روز قشنگی است، نه؟
You speak Persian, don't you?|Parli persiano, vero?|فارسی حرف می‌زنی، نه؟
She didn't call, did she?|Non ha chiamato, vero?|زنگ نزد، مگر نه؟
They can swim, can't they?|Sanno nuotare, no?|شنا بلدند، مگر نه؟
You won't forget, will you?|Non te ne dimenticherai, vero?|فراموش نمی‌کنی، نه؟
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
`;
const PRACTICE = {}, ASKS = {}, RECAP = {};
{ let id = '', z = false; PRACTICE_SRC.trim().split('\n').forEach(l => {
  if (l[0] === '#' || l[0] === '*') { id = l.slice(1); z = l[0] === '*'; if (z) RECAP[id] = []; else { PRACTICE[id] = []; ASKS[id] = []; } return; }
  const f = l.split('|');
  if (z) RECAP[id].push({ q: f[0], opts: f[1].split(';'), ans: null, why: { it: f[2], fa: f[3] } });
  else if (f[0] === 'A') ASKS[id].push({ q: f[1], it: f[2], fa: f[3], keys: f[4].split(';').map(x => x.split('/')), model: f[5] });
  else PRACTICE[id].push({ en: f[0], it: f[1], fa: f[2] });
}); }
