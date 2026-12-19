// English Together – lezioni di grammatica del percorso
// #id|livello|icona|titolo italiano|titolo farsi  (il livello vero viene da curriculum.js; 9 = aggiunta dopo, così i vecchi salvataggi restano validi)
// X|spiegazione italiano|spiegazione farsi      !|attenzione italiano|attenzione farsi
// T|etichetta (+ - ? oppure testo)|forma|esempio
// U|quando si usa (it)|(fa)|esempio inglese|traduzione it|traduzione fa      K|parole spia
// Q|frase con ___|opzioni separate da ; (la prima è giusta) oppure =risposta/altra|perché (italiano)|perché (farsi)
const GRAMMAR_SRC = `
#be|0|🧱|To be: la frase positiva|فعل to be: جمله مثبت
X|To be significa «essere». Cambia con la persona: I am, you/we/they are, he/she/it is. Quando si parla si accorcia: I'm, you're, he's. In inglese la persona si dice sempre: non «Is happy», ma He is happy.|فعل to be یعنی «بودن». با شخص تغییر می‌کند: I am، you/we/they are، he/she/it is. در گفتار کوتاه می‌شود: I'm، you're، he's. در انگلیسی فاعل همیشه گفته می‌شود: He is happy.
T|I|am ('m)|I am happy.
T|you / we / they|are ('re)|We are fine.
T|he / she / it|is ('s)|She is sad.
!|Anche caldo e freddo si dicono con to be: I'm cold (ho freddo).|گرما و سرما هم با to be گفته می‌شود: I'm cold (سردم است).
Q|We ___ happy.|are;is;am;be|Con we (noi) si usa are.|با we از are استفاده می‌شود.
Q|I ___ fine, thank you.|am;is;are;be|Con I (io) si usa am.|با I از am استفاده می‌شود.
Q|She ___ sad.|is;are;am;be|Con she (lei) si usa is.|با she از is استفاده می‌شود.
Q|You ___ great!|are;is;am;be|Con you (tu, voi) si usa are.|با you از are استفاده می‌شود.
Q|He ___ nice.|is;are;am;be|Con he (lui) si usa is.|با he از is استفاده می‌شود.
Q|They ___ beautiful.|=are|Con they (loro) si usa are.|با they از are استفاده می‌شود.
#ps|0|🔁|Present simple: la frase positiva|حال ساده: جمله مثبت
X|Il present simple si usa per quello che fai di solito e per le cose sempre vere. Con I, you, we, they il verbo non cambia: I work. Con he, she, it si aggiunge la -s: she works.|حال ساده برای کارهای همیشگی و چیزهایی است که همیشه درست‌اند. با I، you، we، they فعل تغییر نمی‌کند: I work. با he، she، it به فعل ‎-s اضافه می‌شود: she works.
U|Quello che fai di solito|کارهایی که معمولاً انجام می‌دهی|I study English.|Studio inglese.|انگلیسی می‌خوانم.
U|Cose sempre vere|چیزهایی که همیشه درست‌اند|They live in Germany.|Vivono in Germania.|آن‌ها در آلمان زندگی می‌کنند.
U|Gusti: like e love|سلیقه‌ها: like و love|I love my phone. She likes English.|Adoro il mio telefono. A lei piace l'inglese.|عاشق تلفنم هستم. او انگلیسی دوست دارد.
T|I / you / we / they|verbo|We work in Spain.
T|he / she / it|verbo + -s|She works in Spain.
T|go, study|goes, studies|He studies in Rome.
!|Non si mette to be insieme a un altro verbo: I work (non «I am work»).|فعل to be با فعل دیگر نمی‌آید: I work (نه «I am work»).
Q|My friend ___ in Milan.|lives;live;living;is live|My friend = he/she: il verbo prende la -s.|My friend یعنی he/she: فعل ‎-s می‌گیرد.
Q|I ___ my phone.|love;loves;am love;loving|Con I il verbo non cambia: love.|با I فعل تغییر نمی‌کند: love.
Q|We ___ English.|study;studies;studying;are study|Con we il verbo non cambia: study.|با we فعل تغییر نمی‌کند: study.
Q|She ___ in London.|works;work;is work;working|Con she: works.|با she: works.
Q|They ___ Italy.|like;likes;are like;liking|Con they il verbo non cambia: like.|با they فعل تغییر نمی‌کند: like.
Q|He ___ (go) to Rome.|=goes|I verbi in -o, -ch, -sh, -s, -x prendono -es: goes.|فعل‌هایی که به o، ch، sh، s، x ختم می‌شوند ‎-es می‌گیرند: goes.
#can|0|💪|Can: la frase positiva|Can: جمله مثبت
X|Can significa «saper fare» o «potere». È uguale per tutte le persone (niente -s) e il verbo che segue non ha to: She can swim.|can یعنی «بلد بودن» یا «توانستن». برای همه یکسان است (بدون ‎-s) و فعل بعدش to ندارد: She can swim.
U|Saper fare qualcosa|بلد بودن کاری|I can swim.|So nuotare.|شنا بلدم.
U|Potere, essere possibile|توانستن، ممکن بودن|We can go out today.|Oggi possiamo uscire.|امروز می‌توانیم بیرون برویم.
T|tutte le persone|can + verbo|She can play football.
!|Mai la -s e mai to: He can swim (non «He cans», non «can to swim»).|هیچ‌وقت ‎-s یا to نمی‌گیرد: He can swim.
Q|She ___ play the guitar.|can;cans;can to;is can|Can non prende mai la -s.|can هیچ‌وقت ‎-s نمی‌گیرد.
Q|I can ___ English and Italian.|speak;to speak;speaking;speaks|Dopo can il verbo è senza to.|بعد از can فعل بدون to می‌آید.
Q|He can ___ the guitar.|play;plays;to play;playing|Dopo can il verbo è senza -s.|بعد از can فعل بدون ‎-s می‌آید.
Q|My children ___ ski.|can;cans;are can;do can|Uguale per tutti: can.|برای همه یکسان: can.
Q|We can ___ out on Saturday.|go;goes;to go;going|Dopo can: go.|بعد از can: go.
Q|I ___ cook and I can draw.|=can|So cucinare: I can cook.|آشپزی بلدم: I can cook.
#there|0|📍|There is / there are: la frase positiva|There is / there are: جمله مثبت
X|There is = c'è, con una cosa sola. There are = ci sono, con più cose. Prima di una cosa sola si mette a (a door), oppure an se la parola inizia con un suono vocale (an umbrella).|There is برای یک چیز و There are برای چند چیز است. قبل از یک چیز a می‌آید (a door) و اگر کلمه با صدای مصوت شروع شود an (an umbrella).
T|una cosa|There is a / an + nome|There is a garden.
T|più cose|There are + numero + nome|There are three rooms.
T|a / an|an + a, e, i, o, u|There is an orange wall.
!|In inglese anche la professione vuole a / an: She is a teacher.|در انگلیسی شغل هم a / an می‌گیرد: She is a teacher.
Q|There ___ two bedrooms.|are;is;be;has|Due camere: there are.|دو اتاق: there are.
Q|There ___ a window in the kitchen.|is;are;have;be|Una finestra: there is.|یک پنجره: there is.
Q|I have ___ umbrella.|an;a;two;are|Umbrella inizia con un suono vocale: an.|umbrella با صدای مصوت شروع می‌شود: an.
Q|There ___ four people in the garden.|are;is;has;have|Quattro persone: there are.|چهار نفر: there are.
Q|She is ___ teacher.|a;an;two;are|Davanti a una professione: a / an.|قبل از شغل: a / an.
Q|There ___ a ball in my room.|=is/'s|Una palla: there is.|یک توپ: there is.
#pc|1|⏳|Present continuous: la frase positiva|حال استمراری: جمله مثبت
X|Il present continuous dice quello che succede adesso, mentre parli: I'm eating (sto mangiando). Si forma con am / is / are + verbo in -ing.|حال استمراری می‌گوید الان، موقع حرف زدن، چه اتفاقی در جریان است: I'm eating (دارم می‌خورم). با am / is / are + فعل با ‎-ing ساخته می‌شود.
U|Un'azione in corso proprio adesso|کاری که همین الان در جریان است|I'm writing a letter now.|Sto scrivendo una lettera proprio adesso.|همین الان دارم نامه می‌نویسم.
U|Una situazione di questo periodo, diversa dal solito|موقعیت این روزها که با همیشه فرق دارد|He's working at home this week.|Questa settimana lavora da casa.|این هفته در خانه کار می‌کند.
K|now, at the moment, today, this week
T|I|am + verbo-ing|I'm working now.
T|you / we / they|are + verbo-ing|They are sitting on the sofa.
T|he / she / it|is + verbo-ing|She is wearing a hat.
!|La e finale cade: write → writing. Se il verbo è corto, la consonante finale raddoppia: run → running, sit → sitting.|حرف e آخر می‌افتد: write → writing. در فعل‌های کوتاه حرف آخر دوتایی می‌شود: run → running، sit → sitting.
Q|The baby ___ now.|is sleeping;sleeps;sleeping;are sleeping|Succede adesso: is + -ing.|الان در جریان است: is + ing.
Q|I ___ for the bus.|am waiting;waiting;is waiting;am wait|Con I: am + -ing.|با I: am + ing.
Q|They ___ English.|are studying;is studying;studying;are study|Con they: are + -ing.|با they: are + ing.
Q|She is ___ a letter.|writing;writeing;write;writes|La e finale cade: write → writing.|حرف e آخر می‌افتد: write → writing.
Q|My mother is ___ a red dress.|wearing;wears;wear;wore|Dopo is serve il verbo in -ing.|بعد از is فعل با ing لازم است.
Q|She is ___ (run) in the park.|=running|Run diventa running: la consonante finale raddoppia.|run می‌شود running: حرف آخر دوتایی می‌شود.
#was|1|🕰️|Was e were: il passato di to be|was و were: گذشته to be
X|Il passato di to be è was con I, he, she, it e were con you, we, they. I was = ero, sono stato. Si usa anche per c'era e c'erano: there was, there were.|گذشته to be با I، he، she، it می‌شود was و با you، we، they می‌شود were. برای «بود / وجود داشت» هم: there was، there were.
K|yesterday, last week, two years ago
T|I / he / she / it|was|I was tired yesterday.
T|you / we / they|were|We were at home last night.
T|c'era / c'erano|there was / there were|There were ten people.
!|Ago va dopo il tempo: two years ago (due anni fa).|کلمه ago بعد از زمان می‌آید: two years ago (دو سال پیش).
Q|I ___ at home yesterday.|was;were;am;be|Passato con I: was.|گذشته با I: was.
Q|We ___ very happy last week.|were;was;are;is|Passato con we: were.|گذشته با we: were.
Q|The train ___ full.|was;were;are;be|The train = it: was.|قطار یعنی it: was.
Q|My parents ___ in Spain last summer.|were;was;are;is|Parents è plurale: were.|parents جمع است: were.
Q|There ___ a big dog in the garden.|was;were;are;have|C'era una cosa sola: there was.|یک چیز بود: there was.
Q|She ___ in London two years ago.|=was|Con she: was.|با she: was.
#past|1|📜|Past simple: i verbi con -ed|گذشته ساده: فعل‌های با ed
X|Il past simple racconta quello che è successo ed è finito. Con molti verbi si aggiunge -ed, uguale per tutte le persone: I worked, she worked, they worked.|گذشته ساده کاری را می‌گوید که اتفاق افتاده و تمام شده. به خیلی از فعل‌ها ‎-ed اضافه می‌شود و برای همه شخص‌ها یکی است: I worked، she worked، they worked.
K|yesterday, last night, last week, three days ago
T|tutte le persone|verbo + -ed|She worked yesterday.
T|finisce in -e|+ -d: live → lived|We lived in Rome.
T|finisce in -y|study → studied, cry → cried|He studied English.
T|verbo corto|stop → stopped|The car stopped.
!|La -ed si legge in tre modi: worked (t), lived (d), started (id).|پایان ‎-ed سه جور خوانده می‌شود: worked (ت)، lived (د)، started (اید).
Q|She ___ in a bank last year.|worked;works;work;is working|Last year = passato finito: worked.|last year یعنی گذشته تمام‌شده: worked.
Q|We ___ a film last night.|watched;watch;watches;watching|Passato: watched.|گذشته: watched.
Q|He ___ English at school.|studied;studyed;studying;study|La y diventa i: studied.|حرف y به i تبدیل می‌شود: studied.
Q|The train ___ at six yesterday.|arrived;arrives;arriveed;arrive|Finisce in -e, si aggiunge solo -d: arrived.|به e ختم می‌شود، فقط d اضافه می‌شود: arrived.
Q|The car ___ at the traffic lights.|stopped;stoped;stopping;stop|Verbo corto: la p raddoppia.|فعل کوتاه: p دوتایی می‌شود.
Q|I ___ (cook) dinner yesterday.|=cooked|Yesterday: verbo + -ed.|yesterday: فعل + ed.
#goingto|1|🎯|Going to: i progetti|going to: برنامه‌ها
X|Be going to + verbo si usa per quello che hai già deciso di fare: I'm going to call my parents. Si usa anche quando vedi che una cosa sta per succedere: Look at the time! We're going to be late.|be going to + فعل برای کاری است که از قبل تصمیم گرفته‌ای: I'm going to call my parents. وقتی هم که می‌بینی چیزی دارد اتفاق می‌افتد: We're going to be late.
K|tonight, tomorrow, next week, soon
T|I|am going to + verbo|I'm going to study tonight.
T|you / we / they|are going to + verbo|They're going to buy a house.
T|he / she / it|is going to + verbo|She's going to call you later.
!|Dopo to il verbo è base: going to buy (non «going to buying»).|بعد از to فعل ساده می‌آید: going to buy.
Q|We ___ see my parents next week.|are going to;is going to;going to;go to|Con we: are going to.|با we: are going to.
Q|I'm going ___ a new car.|to buy;buy;buying;to buying|Going to + verbo base.|going to + فعل ساده.
Q|Look at the time! We ___ be late.|are going to;going to;is going to;do going to|Vedo che succede: are going to.|می‌بینم که دارد اتفاق می‌افتد: are going to.
Q|She is going to ___ a teacher.|become;becomes;became;becoming|Dopo to il verbo è base.|بعد از to فعل ساده می‌آید.
Q|My brother ___ move to London.|is going to;are going to;going to;goes to|Con he: is going to.|با he: is going to.
Q|I'm going to ___ (sell) my old car.|=sell|Dopo to il verbo è base: sell.|بعد از to فعل ساده: sell.
#some|1|🧺|Some e any|some و any
X|Some e any vogliono dire «un po' di, qualche, dei». Some si usa nelle frasi positive: I have some bread. Any si usa nelle negative e nelle domande: I don't have any bread. Do you have any bread?|some و any یعنی «مقداری، چند تا». some در جمله مثبت: I have some bread. any در جمله منفی و سؤال: I don't have any bread. Do you have any bread?
T|+|some + cosa|There are some eggs.
T|-|not … any + cosa|There isn't any milk.
T|?|any + cosa…?|Are there any apples?
!|Quando offri o chiedi qualcosa con gentilezza usa some anche nella domanda: Would you like some tea?|وقتی چیزی تعارف می‌کنی یا مؤدبانه می‌خواهی، در سؤال هم some می‌آید: Would you like some tea?
Q|Do you have ___ milk?|any;some;a;an|Nelle domande si usa any.|در سؤال any می‌آید.
Q|I have ___ bread at home.|some;any;a;an|Frase positiva: some.|جمله مثبت: some.
Q|There aren't ___ eggs.|any;some;a;no|Frase negativa: any.|جمله منفی: any.
Q|I'd like ___ water, please.|some;any;a;an|Richiesta gentile: some.|درخواست مؤدبانه: some.
Q|Would you like ___ coffee?|some;any;an;many|Quando offri qualcosa: some.|وقتی چیزی تعارف می‌کنی: some.
Q|We don't have ___ sugar.|=any|Frase negativa: any.|جمله منفی: any.
#pp|2|✅|Present perfect: le esperienze (ever, never)|حال کامل: تجربه‌ها (ever، never)
X|Il present perfect parla di quello che hai fatto nella vita, senza dire quando. Si forma con have/has + participio passato. Con i verbi regolari il participio finisce in -ed (visited), gli altri si imparano a memoria (see → seen, go → been).|حال کامل درباره کارهایی است که در زندگی کرده‌ای، بدون گفتن زمان. ساختار: have/has + اسم مفعول. اسم مفعول فعل‌های باقاعده ‎-ed دارد (visited) و بقیه را باید حفظ کرد (see → seen، go → been).
U|Chiedere se è mai successo: ever|پرسیدن اینکه آیا تا حالا اتفاق افتاده: ever|Have you ever been to London?|Sei mai stato a Londra?|تا حالا لندن رفته‌ای؟
U|Dire che non è mai successo: never|گفتن اینکه هیچ وقت اتفاق نیفتاده: never|I've never eaten sushi.|Non ho mai mangiato il sushi.|تا حالا سوشی نخورده‌ام.
K|ever, never, before, once, twice, many times
T|+|I/you/we/they have visited · he/she has visited|She has visited ten countries.
T|-|haven't / hasn't + participio|I haven't seen this film.
T|?|Have you ever…? · Has he ever…?|Have you ever been to Iran?
!|Been si usa per dire che sei andato e tornato: I've been to Paris.|been یعنی رفته‌ای و برگشته‌ای: I've been to Paris.
Q|___ you ever been to London?|Have;Did;Are;Has|Esperienza di vita: Have you ever + participio.|تجربه زندگی: Have you ever + اسم مفعول.
Q|She ___ visited Rome twice.|has;have;is;was|Con she: has + participio.|با she: has + اسم مفعول.
Q|I have never ___ sushi.|eaten;ate;eat;eating|Dopo have serve il participio: eat → eaten.|بعد از have اسم مفعول لازم است: eat → eaten.
Q|We ___ seen this film.|haven't;hasn't;didn't;don't|Con we: haven't + participio.|با we: haven't + اسم مفعول.
Q|Has he ever ___ a horse?|ridden;rode;ride;riding|Ride è irregolare: ride, rode, ridden.|ride بی‌قاعده است: ride، rode، ridden.
Q|They have ___ (be) to Spain many times.|=been|Il participio di be è been.|اسم مفعول be می‌شود been.
#forsince|2|📅|Da quanto tempo? For e since|چند وقت است؟ for و since
X|Se una cosa è iniziata nel passato e continua ancora, in inglese serve il present perfect, dove in italiano usiamo il presente: I've lived here for two years (vivo qui da due anni). For + durata (for two years), since + punto di partenza (since 2015).|اگر کاری در گذشته شروع شده و هنوز ادامه دارد، حال کامل به کار می‌رود: I've lived here for two years (دو سال است اینجا زندگی می‌کنم). for + مدت زمان (for two years)، since + نقطه شروع (since 2015).
K|for two years, for a long time, since 2015, since Monday, since I was a child, How long…?
T|for|have/has + participio + for + durata|I've lived here for two years.
T|since|have/has + participio + since + inizio|She's been ill since Monday.
T|?|How long have you + participio…?|How long have you known him?
!|Non si usa il presente: I've known her for ten years (non «I know her for ten years»).|حال ساده به کار نمی‌رود: I've known her for ten years (نه «I know her for ten years»).
Q|I've lived here ___ 2018.|since;for;from;ago|2018 è il punto di partenza: since.|2018 نقطه شروع است: since.
Q|They have been married ___ ten years.|for;since;during;ago|Dieci anni è una durata: for.|ده سال مدت زمان است: for.
Q|How long ___ you known Ali?|have;did;are;do|Dura ancora: How long have you + participio?|هنوز ادامه دارد: How long have you + اسم مفعول?
Q|She ___ in Paris since she was a child.|has lived;lived;lives;is living|Dura ancora oggi, con since: present perfect.|هنوز ادامه دارد، با since: حال کامل.
Q|I haven't seen him ___ last week.|since;for;ago;from|Last week è il punto di partenza: since.|last week نقطه شروع است: since.
Q|We ___ (have) this car for years.|=have had/'ve had|Have + participio di have: have had.|have + اسم مفعول have: have had.
#pastcont|2|🎞️|Past continuous: cosa stavi facendo|گذشته استمراری: داشتی چه کار می‌کردی
X|Il past continuous descrive un'azione in corso in un momento del passato: At eight I was having dinner. Si forma con was/were + verbo in -ing.|گذشته استمراری کاری را نشان می‌دهد که در لحظه‌ای از گذشته در جریان بوده: At eight I was having dinner. ساختار: was/were + فعل با ing.
U|Cosa succedeva in un momento preciso|در یک لحظه مشخص چه خبر بود|At eight yesterday I was reading.|Ieri alle otto stavo leggendo.|دیروز ساعت هشت داشتم کتاب می‌خواندم.
K|at eight yesterday, at that moment, all evening, this morning at ten
T|+|I/he/she was working · we/you/they were working|I was sleeping at midnight.
T|-|wasn't / weren't + verbo in -ing|She wasn't listening.
T|?|Was he working? · Were you working?|What were you doing at nine?
Q|At ten last night I ___ a book.|was reading;were reading;am reading;was read|Con I: was + -ing.|با I: was + ing.
Q|What ___ you doing at ten last night?|were;was;did;are|Con you: were + -ing.|با you: were + ing.
Q|They ___ TV, they were playing cards.|weren't watching;wasn't watching;didn't watching;not watching|Con they: weren't + -ing.|با they: weren't + ing.
Q|It ___ raining this morning at seven.|was;were;did;is|Con it: was + -ing.|با it: was + ing.
Q|Was she ___ when you saw her?|sleeping;slept;sleep;sleeps|Was + verbo in -ing.|was + فعل با ing.
Q|At seven o'clock I was ___ (cook) dinner.|=cooking|Past continuous: was + cooking.|گذشته استمراری: was + cooking.
#future|2|🚦|Quale futuro? Will, going to, I'm meeting|کدام آینده؟ will، going to، I'm meeting
X|Ci sono tre modi di parlare del futuro. Will: decido adesso, o lo penso. Going to: l'ho già deciso. Present continuous: è già organizzato, con un giorno o un'ora: I'm meeting Anna at six.|سه راه برای حرف زدن از آینده هست. will: همین الان تصمیم می‌گیرم یا فکر می‌کنم. going to: از قبل تصمیم گرفته‌ام. حال استمراری: هماهنگ شده، با روز یا ساعت: I'm meeting Anna at six.
U|Decido adesso, mentre parlo|همین الان، موقع حرف زدن، تصمیم می‌گیرم|I'm thirsty. — I'll get you some water.|Ho sete. — Ti prendo un po' d'acqua.|تشنه‌ام. — برایت آب می‌آورم.
U|Ho già deciso|از قبل تصمیم گرفته‌ام|I'm going to buy a new computer.|Ho deciso di comprare un computer nuovo.|تصمیم گرفته‌ام یک کامپیوتر نو بخرم.
U|È già fissato: giorno, ora, biglietto|قطعی شده: روز، ساعت، بلیت|We're flying to London on Friday.|Venerdì voliamo a Londra (abbiamo già i biglietti).|جمعه به لندن پرواز می‌کنیم (بلیت داریم).
T|decido adesso|will|I'll open the door!
T|già deciso|going to|I'm going to learn the guitar.
T|già organizzato|am / is / are + -ing|She's seeing the dentist on Monday.
!|Per gli orari di treni, film e lezioni si usa il presente: The film starts at nine.|برای ساعت قطار، فیلم و کلاس از حال ساده استفاده می‌شود: The film starts at nine.
Q|"I'm cold." — "___ the window."|I'll close;I'm closing;I closed;I close|Decido adesso: will.|همین الان تصمیم می‌گیرم: will.
Q|We ___ dinner with Tom tomorrow at eight. We have a table.|are having;will have;have;had|È già organizzato: present continuous.|هماهنگ شده: حال استمراری.
Q|Why do you have a map of Spain? — I ___ travel there in May.|'m going to;'ll;am;going to|L'ho già deciso: going to.|از قبل تصمیم گرفته‌ام: going to.
Q|I think our team ___ tomorrow.|will win;is winning;wins;won|Lo penso: will.|فکر می‌کنم: will.
Q|The train ___ at nine every day.|leaves;is leaving;will leaving;leave|Un orario: present simple.|ساعت رسمی: حال ساده.
Q|What are you ___ (do) on Saturday?|=doing|Programma già fissato: are you doing.|برنامه قطعی: are you doing.
#cond1|2|🌦️|Primo condizionale: if + presente, will|شرطی نوع اول: if + حال، will
X|Il primo condizionale parla di situazioni possibili nel futuro: If + present simple, will + verbo. If it rains, I'll stay at home. Dopo if NON si usa will.|شرطی نوع اول برای موقعیت‌های ممکن در آینده است: If + حال ساده، will + فعل. بعد از if از will استفاده نمی‌کنیم.
U|Condizionale zero (if + presente, presente): fatti sempre veri, leggi naturali|شرطی صفر (if + حال، حال): حقایق همیشگی|If you heat ice, it melts.|Se scaldi il ghiaccio, si scioglie.|اگر یخ را گرم کنی، آب می‌شود.
U|Primo condizionale (if + presente, will): possibilità reali nel futuro|شرطی نوع اول (if + حال، will): احتمال واقعی در آینده|If it rains, we'll cancel the trip.|Se piove, annulleremo la gita.|اگر باران بیاید، سفر را لغو می‌کنیم.
U|La parte con if può stare anche alla fine, senza virgola|قسمت if می‌تواند آخر جمله هم بیاید، بدون ویرگول|I'll call you if I'm late.|Ti chiamo se faccio tardi.|اگر دیر کنم به تو زنگ می‌زنم.
T|+|If + present, will + verbo|If you study, you'll pass.
T|-|If + present, won't + verbo|If we don't hurry, we'll miss the train.
T|?|What will you do if…?|What will you do if it rains?
Q|If it ___ tomorrow, we'll stay at home.|rains;will rain;rained;raining|Dopo if si usa il present simple, non will.|بعد از if حال ساده می‌آید، نه will.
Q|If you study hard, you ___ the exam.|will pass;pass;passed;would pass|Nella seconda parte: will + verbo.|در قسمت دوم: will + فعل.
Q|If she ___ the bus, she'll be late.|misses;will miss;miss;missed|If + present simple (she → misses).|If + حال ساده (she → misses).
Q|We won't go out if you ___ tired.|are;will be;were;be|Anche quando if è a metà frase, dopo if va il presente.|حتی وقتی if وسط جمله است، بعدش حال ساده می‌آید.
Q|What will you do if you ___ the job?|don't get;won't get;didn't get;not get|Negazione dopo if: don't + verbo.|منفی بعد از if: don't + فعل.
Q|If I see him, I ___ tell him.|=will|Conseguenza futura: will.|نتیجه در آینده: will.
#modals|2|⚖️|Must, have to: obblighi e divieti|must و have to: اجبار و ممنوعیت
X|Must e have to vogliono dire «dovere». Must è un obbligo che sente chi parla, have to è un obbligo che viene da fuori (lavoro, regole). Al negativo cambiano: mustn't = è vietato, don't have to = non è necessario.|must و have to یعنی «باید». must اجباری است که گوینده حس می‌کند و have to اجباری است که از بیرون می‌آید (کار، قانون). در حالت منفی فرق دارند: mustn't = ممنوع است، don't have to = لازم نیست.
U|Obbligo che sente chi parla: must|اجباری که گوینده حس می‌کند: must|I must call my mum.|Devo chiamare mia mamma.|باید به مادرم زنگ بزنم.
U|Obbligo che viene da fuori: have to|اجباری که از بیرون می‌آید: have to|I have to work tomorrow.|Domani devo lavorare.|فردا باید کار کنم.
U|Vietato: mustn't. Non necessario: don't have to|ممنوع: mustn't. لازم نیست: don't have to|You mustn't smoke here. You don't have to come.|Qui è vietato fumare. Non sei obbligato a venire.|اینجا نباید سیگار بکشی. لازم نیست بیایی.
T|must|must / mustn't + verbo base|You mustn't smoke here.
T|have to|have to / has to + verbo base|She has to get up early.
T|have to (-)|don't / doesn't have to + verbo base|You don't have to come.
T|have to (?)|Do you / Does he have to + verbo base?|Do you have to work today?
!|Must non ha il passato: si usa had to. Yesterday I had to work.|must گذشته ندارد: had to به کار می‌رود. Yesterday I had to work.
Q|You ___ smoke in the hospital. It's forbidden.|mustn't;don't have to;mustn't to;haven't to|Vietato: mustn't.|ممنوع: mustn't.
Q|Tomorrow is Sunday, so I ___ get up early.|don't have to;mustn't;haven't;not must|Non è necessario: don't have to.|لازم نیست: don't have to.
Q|In my job I ___ wear a uniform.|have to;must to;should to;has to|Regola esterna; con I: have to.|قانون بیرونی؛ با I: have to.
Q|She ___ work on Saturdays.|has to;have to;must to;haves to|Con she: has to.|با she: has to.
Q|Last week we ___ wait for two hours.|had to;must;have to;must to|Al passato: had to.|در گذشته: had to.
Q|___ you have to get up early tomorrow?|=Do|Domanda con have to: Do you have to…?|سؤال با have to: Do you have to…?
#pastperf|3|⏮️|Past perfect: prima di un'altra azione passata|گذشته کامل: قبل از کار دیگری در گذشته
X|Il past perfect indica un'azione avvenuta PRIMA di un'altra azione passata: When I arrived, the film had started. Si forma con had + participio passato, uguale per tutte le persone.|گذشته کامل کاری را نشان می‌دهد که قبل از یک کار دیگر در گذشته انجام شده. ساختار: had + اسم مفعول، برای همه فاعل‌ها یکسان.
U|Il «passato del passato»: un'azione avvenuta prima di un'altra azione passata|«گذشته گذشته»: کاری که قبل از کار دیگری در گذشته اتفاق افتاده|When I arrived, the train had left.|Quando sono arrivato, il treno era già partito.|وقتی رسیدم، قطار رفته بود.
U|Nel racconto, per tornare a qualcosa successo prima|در تعریف کردن، برای برگشتن به چیزی که قبل‌تر اتفاق افتاده|She was nervous because she had never flown before.|Era nervosa perché non aveva mai preso l'aereo.|مضطرب بود چون قبلاً هرگز با هواپیما سفر نکرده بود.
K|by the time, already, just, never, before, after, until then
T|+|I/he/they had + participio|She had already left when I called.
T|-|I hadn't + participio|I hadn't eaten before the meeting.
T|?|Had you + participio…?|Had you met him before?
Q|When we arrived, the train had already ___.|left;leave;leaving;lefted|Had + participio: leave → left.|had + اسم مفعول: leave → left.
Q|I ___ never seen the sea before that trip.|had;have;was;did|Prima di un momento passato (quel viaggio): had + participio.|قبل از یک زمان در گذشته: had + اسم مفعول.
Q|She was sad because she ___ her job.|had lost;has lost;loses;was losing|Ha perso il lavoro prima di essere triste: past perfect.|کارش را قبل از ناراحت شدن از دست داده: گذشته کامل.
Q|By the time I got home, everyone ___ to bed.|had gone;has gone;goes;go|By the time + passato: l'altra azione è avvenuta prima, had gone.|by the time + گذشته: کار دیگر قبلاً انجام شده، had gone.
Q|___ you finished your homework before the film started?|Had;Have;Did;Were|Domanda al past perfect: Had + soggetto + participio?|سؤال گذشته کامل: Had + فاعل + اسم مفعول?
Q|They were hungry because they ___ eaten all day.|=hadn't/had not|Negazione: hadn't + participio.|منفی: hadn't + اسم مفعول.
#cond2|3|💭|Secondo condizionale: situazioni immaginarie|شرطی نوع دوم: موقعیت‌های خیالی
X|Il secondo condizionale parla di situazioni immaginarie o poco probabili: If + past simple, would + verbo. If I had more money, I would travel. Con to be si usa spesso were: If I were you…|شرطی نوع دوم برای موقعیت‌های خیالی یا کم‌احتمال است: If + گذشته ساده، would + فعل. با to be اغلب were به کار می‌رود: If I were you…
U|Situazioni immaginarie o poco probabili nel presente o nel futuro|موقعیت‌های خیالی یا کم‌احتمال در حال یا آینده|If I won the lottery, I would travel the world.|Se vincessi alla lotteria, girerei il mondo.|اگر لاتاری می‌بردم، دور دنیا سفر می‌کردم.
U|Per dare consigli: If I were you…|برای توصیه کردن: If I were you…|If I were you, I would accept.|Se fossi in te, accetterei.|اگر جای تو بودم، قبول می‌کردم.
T|+|If + past simple, would + verbo|If I won the lottery, I'd buy a house.
T|-|If + past, wouldn't + verbo|If I lived there, I wouldn't need a car.
T|?|What would you do if…?|What would you do if you were rich?
Q|If I ___ more time, I would learn the guitar.|had;have;would have;will have|Situazione immaginaria: if + past simple.|موقعیت خیالی: if + گذشته ساده.
Q|If she lived closer, we ___ see her more often.|would;will;did;are|Conseguenza immaginaria: would + verbo.|نتیجه خیالی: would + فعل.
Q|If I ___ you, I would accept the job.|were;am;be;will be|Per dare consigli: If I were you.|برای نصیحت: If I were you.
Q|What would you do if you ___ a million euros?|found;find;will find;would find|Dopo if: past simple, non would.|بعد از if گذشته ساده می‌آید، نه would.
Q|I wouldn't do that if I ___ you.|were;am;would be;will be|If I were you, anche a metà frase.|If I were you، حتی وسط جمله.
Q|If it were cheaper, I ___ buy it.|=would|Would + verbo base.|would + فعل ساده.
#passive|2|🏗️|Il passivo al presente: is made|مجهول در زمان حال: is made
X|Il passivo si usa quando conta l'azione e non chi la fa: English is spoken here (qui si parla inglese). Si forma con am/is/are + participio. Se vuoi dire chi lo fa, usa by.|مجهول وقتی به کار می‌رود که خود کار مهم است، نه انجام‌دهنده: English is spoken here (اینجا انگلیسی صحبت می‌شود). ساختار: am/is/are + اسم مفعول. انجام‌دهنده با by می‌آید.
T|+|is / are + participio|These shoes are made in Italy.
T|-|isn't / aren't + participio|Meat isn't sold here.
T|?|Is / Are + soggetto + participio?|Where is it made?
T|by + persona|is / are + participio + by|The office is cleaned by Tom.
!|L'italiano usa spesso «si»: Qui si vende il pane → Bread is sold here.|در فارسی معمولاً «می‌شود» می‌گوییم: اینجا نان فروخته می‌شود → Bread is sold here.
Q|English ___ all over the world.|is spoken;speaks;is speaking;spoken|Is + participio: speak → spoken.|is + اسم مفعول: speak → spoken.
Q|These shoes ___ in Italy.|are made;is made;make;are make|Shoes è plurale: are + participio.|shoes جمع است: are + اسم مفعول.
Q|The rooms are cleaned ___ my uncle.|by;from;of;with|Chi fa l'azione: by.|انجام‌دهنده: by.
Q|Rice ___ in this area.|isn't grown;doesn't grown;isn't grow;aren't grown|Negativa: isn't + participio.|منفی: isn't + اسم مفعول.
Q|___ breakfast served in the room?|Is;Does;Are;Do|Breakfast è singolare: Is.|breakfast مفرد است: Is.
Q|Stamps ___ (sell) here.|=are sold|Plurale: are + sold.|جمع: are + sold.
#ppc|4|⌛|Present perfect continuous: da quanto tempo|حال کامل استمراری: از چه مدت
X|Il present perfect continuous sottolinea la durata di un'azione iniziata nel passato e ancora in corso, o appena finita con effetti visibili: I've been waiting for an hour. Si forma con have/has been + -ing.|حال کامل استمراری روی مدت کاری تأکید دارد که در گذشته شروع شده و هنوز ادامه دارد، یا تازه تمام شده و اثرش پیداست. ساختار: have/has been + ing.
U|Sottolineare quanto dura un'azione che continua ancora|تأکید بر مدت کاری که هنوز ادامه دارد|I've been studying for three hours.|Studio da tre ore (e sto ancora studiando).|سه ساعت است که دارم درس می‌خوانم.
U|Azione appena finita che ha lasciato un effetto visibile|کاری که تازه تمام شده و اثرش دیده می‌شود|You look tired. Have you been running?|Sembri stanco. Hai corso?|خسته به نظر می‌رسی. داشتی می‌دویدی؟
K|for, since, how long?, all day, all morning, the whole week, recently
T|+|I have been working · she has been working|I've been learning English for two years.
T|-|I haven't been + -ing|She hasn't been feeling well.
T|?|How long have you been + -ing?|How long have you been waiting?
!|Se conti cose finite usa il present perfect semplice: I've written three emails.|اگر کارهای تمام‌شده را می‌شماری از حال کامل ساده استفاده کن: I've written three emails.
Q|I ___ for you for an hour!|have been waiting;am waiting;wait;was waiting|Durata fino a ora: have been + -ing.|مدت تا الان: have been + ing.
Q|She's tired because she ___ all day.|has been working;is working;works;have been working|Effetto visibile di un'attività lunga; con she: has been + -ing.|اثر یک کار طولانی؛ با she: has been + ing.
Q|How long have you been ___ English?|studying;study;studied;to study|Have been + verbo in -ing.|have been + فعل با ing.
Q|It ___ raining since this morning.|has been;have been;is;was being|It: has been + -ing.|با it: has been + ing.
Q|I ___ three emails this morning.|have written;have been writing;am writing;write|Con un numero di cose finite si usa il present perfect semplice.|وقتی تعداد کارهای تمام‌شده مهم است، حال کامل ساده.
Q|We have been ___ (live) here since 2019.|=living|Have been + living.|have been + living.
#futperf|4|🚀|Future continuous e future perfect|آینده استمراری و آینده کامل
X|Future continuous (will be + -ing): azione in corso in un momento futuro: This time tomorrow I'll be flying. Future perfect (will have + participio): azione finita prima di un momento futuro: By June I'll have finished.|آینده استمراری (will be + ing): کاری که در لحظه‌ای از آینده در جریان است. آینده کامل (will have + اسم مفعول): کاری که تا زمانی در آینده تمام شده است.
U|Future continuous: azione in corso in un momento preciso del futuro|آینده استمراری: کاری در جریان در لحظه‌ای مشخص در آینده|This time tomorrow I'll be flying to London.|Domani a quest'ora starò volando verso Londra.|فردا همین موقع در حال پرواز به لندن خواهم بود.
U|Future perfect: azione che sarà già finita entro un momento futuro|آینده کامل: کاری که تا لحظه‌ای در آینده تمام شده خواهد بود|By 5 pm I will have finished the report.|Entro le 5 avrò finito la relazione.|تا ساعت ۵ گزارش را تمام کرده‌ام.
K|this time tomorrow, at 5 next Monday, by Friday, by next month, by the time
T|Future cont.|will be + -ing|At nine tomorrow I'll be working.
T|Future perfect|will have + participio|By 2030 she'll have graduated.
T|?|Will you be…? · Will you have…?|Will you have finished by Friday?
Q|This time next week I ___ on a beach.|will be lying;will lie;lie;am lie|Azione in corso in un momento futuro: will be + -ing.|کاری در جریان در لحظه‌ای از آینده: will be + ing.
Q|By the end of the year, we ___ the house.|will have sold;will sell;sell;will be sell|Finita prima di un momento futuro (by): will have + participio.|تا زمانی در آینده تمام می‌شود (by): will have + اسم مفعول.
Q|Don't call at eight, we ___ dinner.|'ll be having;'ll have had;have;had|In corso alle otto: will be + -ing.|ساعت هشت در جریان است: will be + ing.
Q|By the time you arrive, I ___ cooking.|will have finished;will finish;finish;am finishing|By the time + presente: future perfect.|by the time + حال: آینده کامل.
Q|Will you have ___ the report by Monday?|finished;finish;finishing;to finish|Will have + participio.|will have + اسم مفعول.
Q|Tomorrow at ten I will be ___ (drive) to Rome.|=driving|Will be + driving.|will be + driving.
#cond3|4|🔙|Terzo condizionale: il passato che non è successo|شرطی نوع سوم: گذشته‌ای که اتفاق نیفتاد
X|Il terzo condizionale parla di un passato immaginario, cioè cose che non sono successe: If + past perfect, would have + participio. If I had studied, I would have passed (ma non ho studiato).|شرطی نوع سوم درباره گذشته خیالی است، یعنی چیزی که اتفاق نیفتاده: If + گذشته کامل، would have + اسم مفعول.
U|Rimpianti o critiche su un passato che non si può più cambiare|حسرت یا انتقاد درباره گذشته‌ای که دیگر قابل تغییر نیست|If you had studied, you would have passed.|Se avessi studiato, saresti stato promosso.|اگر درس خوانده بودی، قبول می‌شدی.
T|+|If + had + participio, would have + participio|If I'd known, I would have come.
T|-|If + hadn't…, wouldn't have…|If it hadn't rained, we wouldn't have stayed in.
T|?|What would you have done if…?|What would you have done if you'd lost?
Q|If I ___ earlier, I wouldn't have missed the train.|had left;left;would leave;have left|Passato immaginario: if + had + participio.|گذشته خیالی: if + had + اسم مفعول.
Q|If you had told me, I ___ helped you.|would have;would;will have;had|Conseguenza: would have + participio.|نتیجه: would have + اسم مفعول.
Q|She would have passed if she ___ harder.|had studied;studied;would study;has studied|Dopo if: past perfect.|بعد از if: گذشته کامل.
Q|If it ___ rained, we would have gone to the beach.|hadn't;didn't;wouldn't;haven't|Negazione: hadn't + participio.|منفی: hadn't + اسم مفعول.
Q|What would you have ___ in my place?|done;did;do;doing|Would have + participio (do → done).|would have + اسم مفعول (do → done).
Q|If I had known, I would have ___ (call) you.|=called|Would have + called.|would have + called.
#wish|4|🌠|Wish e if only: desideri e rimpianti|Wish و if only: آرزو و حسرت
X|Wish esprime un desiderio o un rimpianto. Presente: wish + past simple (I wish I had a car: vorrei averla, ma non ce l'ho). Passato: wish + past perfect (I wish I had studied: rimpiango di non aver studiato). Lamentela sugli altri: wish + would.|wish برای آرزو یا حسرت است. حال: wish + گذشته ساده (کاش ماشین داشتم). گذشته: wish + گذشته کامل (کاش درس خوانده بودم). گله از دیگران: wish + would.
T|Presente|wish + past simple|I wish I lived by the sea.
T|Passato|wish + past perfect|I wish I hadn't said that.
T|Lamentela|wish + would|I wish you would stop shouting.
Q|I wish I ___ taller.|were;am;will be;have been|Desiderio sul presente: wish + past (con be: were).|آرزو درباره حال: wish + گذشته (با be از were).
Q|I wish I ___ to the party last night.|had gone;went;would go;have gone|Rimpianto sul passato: wish + past perfect.|حسرت درباره گذشته: wish + گذشته کامل.
Q|I wish you ___ stop interrupting me!|would;will;did;had|Lamentela sul comportamento di qualcuno: wish + would.|گله از رفتار کسی: wish + would.
Q|If only I ___ more money now!|had;have;would have;had had|If only = I wish; sul presente: past simple.|If only مثل I wish است؛ درباره حال: گذشته ساده.
Q|She wishes she ___ that dress. It was a waste of money.|hadn't bought;didn't buy;wouldn't buy;doesn't buy|Rimpianto per il passato: hadn't + participio.|حسرت گذشته: hadn't + اسم مفعول.
Q|I wish I ___ (can) speak Persian.|=could|Can al passato diventa could.|گذشته can می‌شود could.
#deduce|4|🔍|Deduzioni: must, might, can't (have)|استنتاج: must، might، can't (have)
X|Per fare deduzioni: must = sono quasi sicuro che sì; might/could = forse; can't = sono quasi sicuro che no. Sul passato: must/might/can't + have + participio (She must have left).|برای استنتاج: must = تقریباً مطمئنم که بله؛ might/could = شاید؛ can't = تقریباً مطمئنم که نه. برای گذشته: must/might/can't + have + اسم مفعول.
U|Must / can't sul presente: sono quasi sicuro che sì / che no|must / can't درباره حال: تقریباً مطمئنم که بله / که نه|He must be tired. That can't be true.|Deve essere stanco. Non può essere vero.|حتماً خسته است. این نمی‌تواند درست باشد.
U|Might / could: forse|might / could: شاید|It might rain later.|Più tardi potrebbe piovere.|شاید بعداً باران بیاید.
U|Sul passato: must / might / can't + have + participio|درباره گذشته: must / might / can't + have + اسم مفعول|She's late: she must have missed the train.|È in ritardo: deve aver perso il treno.|دیر کرده: حتماً به قطار نرسیده.
U|Should have / could have + participio: critica o occasione persa|should have / could have + اسم مفعول: انتقاد یا فرصت از دست رفته|You should have checked. We could have won.|Avresti dovuto controllare. Avremmo potuto vincere.|باید بررسی می‌کردی. می‌توانستیم ببریم.
T|Presente|must / might / can't + verbo|He must be tired.
T|Passato|must / might / can't + have + participio|They can't have seen us.
T|Forse|might / could (have)|She might have missed the bus.
Q|The lights are on. They ___ be at home.|must;can't;mustn't;should to|Sono quasi sicuro che sì: must.|تقریباً مطمئنم که بله: must.
Q|He ___ be Italian. He doesn't speak a word of Italian.|can't;must;mustn't;couldn't to|Sono sicuro che non è vero: can't.|مطمئنم که درست نیست: can't.
Q|She isn't answering. She ___ have gone out.|might;can't;mustn't;should|Possibilità sul passato: might have + participio.|احتمال در گذشته: might have + اسم مفعول.
Q|You ___ have been tired after that long flight.|must;can't;might not;shouldn't|Deduzione logica sicura sul passato: must have.|استنتاج مطمئن درباره گذشته: must have.
Q|They can't have ___ the email. I sent it to the wrong address.|received;receive;receiving;to receive|Can't have + participio.|can't have + اسم مفعول.
Q|I can't find my keys. I must have ___ (leave) them at work.|=left|Must have + participio (leave → left).|must have + اسم مفعول (leave → left).
#ppcont|5|🕯️|Past perfect continuous|گذشته کامل استمراری
X|Il past perfect continuous indica la durata di un'azione fino a un momento del passato: I had been waiting for an hour when she arrived. Si forma con had been + -ing.|گذشته کامل استمراری مدت کاری را تا لحظه‌ای در گذشته نشان می‌دهد. ساختار: had been + ing.
U|Quanto è durata un'azione prima di un altro fatto passato|مدت کاری تا قبل از یک اتفاق دیگر در گذشته|We had been driving for four hours before we stopped.|Guidavamo da quattro ore prima di fermarci.|چهار ساعت بود که رانندگی می‌کردیم تا اینکه ایستادیم.
U|La causa di una situazione passata|علت یک موقعیت در گذشته|His eyes were red: he had been crying.|Aveva gli occhi rossi: aveva pianto.|چشم‌هایش قرمز بود: گریه کرده بود.
K|for, since, how long?, all day, before, when
T|+|had been + -ing|They had been driving for hours.
T|-|hadn't been + -ing|He hadn't been sleeping well.
T|?|How long had you been + -ing?|How long had you been living there?
Q|I ___ for two hours when the bus finally came.|had been waiting;have been waiting;was waited;am waiting|Durata fino a un momento passato: had been + -ing.|مدت تا لحظه‌ای در گذشته: had been + ing.
Q|Her eyes were red. She ___ crying.|had been;has been;was been;is|Causa di uno stato passato: had been + -ing.|علت یک حالت در گذشته: had been + ing.
Q|How long had they been ___ before they got married?|dating;date;dated;to date|Had been + -ing.|had been + ing.
Q|We were exhausted because we ___ all night.|had been dancing;have been dancing;are dancing;were dance|Attività lunga prima di un momento passato.|کار طولانی قبل از لحظه‌ای در گذشته.
Q|He ___ been feeling well for weeks before he saw a doctor.|hadn't;hasn't;didn't;wasn't|Negazione: hadn't been + -ing.|منفی: hadn't been + ing.
Q|She had been ___ (work) there for ten years when she quit.|=working|Had been + working.|had been + working.
#mixed|5|🔀|Condizionali misti|شرطی‌های ترکیبی
X|I condizionali misti uniscono tempi diversi. Passato → presente: If I had taken that job, I would be rich now. Presente → passato: If I weren't so shy, I would have spoken to her.|شرطی‌های ترکیبی زمان‌های مختلف را ترکیب می‌کنند. گذشته → حال: If I had taken that job, I would be rich now. حال → گذشته: If I weren't so shy, I would have spoken to her.
T|Passato → ora|If + had + participio, would + verbo|If I'd slept, I wouldn't be tired now.
T|Sempre → passato|If + past, would have + participio|If she were braver, she'd have said yes.
Q|If I had studied medicine, I ___ a doctor now.|would be;would have been;will be;am|Condizione passata, risultato adesso (now): would + verbo.|شرط گذشته، نتیجه الان: would + فعل.
Q|If she ___ so shy in general, she would have spoken to him at the party.|weren't;isn't;won't be;doesn't|Carattere generale (è timida): past simple.|ویژگی کلی (خجالتی است): گذشته ساده.
Q|If we hadn't missed the flight, we ___ in Paris right now.|would be;would have been;are;will be|Right now = risultato presente: would be.|right now = نتیجه حال: would be.
Q|I would have helped you if I ___ always so busy.|weren't;am not;won't be;don't be|Stato abituale: past simple (weren't).|حالت همیشگی: گذشته ساده (weren't).
Q|If he ___ the lottery last year, he wouldn't be working here today.|had won;won;wins;would win|Fatto passato (last year): had + participio.|رویداد گذشته (last year): had + اسم مفعول.
Q|If I had listened to you, I ___ (not be) in this mess now.|=wouldn't be/would not be|Risultato presente: wouldn't be.|نتیجه حال: wouldn't be.
#inversion|5|🔄|Inversione: not only, never, hardly|جابه‌جایی: not only، never، hardly
X|Dopo espressioni negative a inizio frase (Not only, Never, Rarely, Hardly… when, No sooner… than) si invertono soggetto e ausiliare come in una domanda: Never have I seen such a mess. È uno stile formale o enfatico.|وقتی عبارت‌های منفی مثل Not only، Never، Rarely، Hardly در ابتدای جمله بیایند، فاعل و فعل کمکی مثل سؤال جابه‌جا می‌شوند: Never have I seen… این سبک رسمی یا تأکیدی است.
T|Not only|Not only + ausiliare + soggetto|Not only did he lie, he also stole.
T|Never / Rarely|Never + have/do + soggetto|Rarely do we eat out.
T|Hardly / No sooner|Hardly had + soggetto + participio when…|No sooner had I sat down than it rang.
Q|Never ___ such a beautiful place.|have I seen;I have seen;I saw;seen I have|Never a inizio frase: inversione, have I seen.|Never در ابتدا: جابه‌جایی، have I seen.
Q|Not only ___ late, but she also forgot the keys.|was she;she was;she has;did she was|Not only + ausiliare + soggetto.|Not only + فعل کمکی + فاعل.
Q|Rarely ___ out during the week.|do we go;we go;we do go;go we|Con il present simple serve do: Rarely do we go.|با حال ساده do لازم است: Rarely do we go.
Q|No sooner had I arrived ___ it started to rain.|than;when;that;then|No sooner… than (Hardly… when).|No sooner… than (Hardly… when).
Q|Hardly had we sat down ___ the phone rang.|when;than;that;so|Hardly… when.|Hardly… when.
Q|Not only ___ he forget my birthday, he also forgot our anniversary.|=did|Past simple nell'inversione: did + soggetto + verbo base.|گذشته ساده در جابه‌جایی: did + فاعل + فعل ساده.
#rather|5|🤔|Had better, would rather, it's time|Had better، would rather، it's time
X|Had better + verbo = faresti meglio (consiglio forte): You'd better hurry. Would rather + verbo = preferirei: I'd rather stay. Would rather + persona + past = preferirei che qualcuno…: I'd rather you didn't smoke. It's (high) time + past = è ora che: It's time we went.|had better + فعل = بهتر است (توصیه قوی). would rather + فعل = ترجیح می‌دهم. would rather + شخص + گذشته = ترجیح می‌دهم کسی… . It's time + گذشته = وقتش است که…
T|had better|had ('d) better + verbo|You'd better take an umbrella.
T|would rather|would rather + verbo · + persona + past|I'd rather you came tomorrow.
T|it's time|it's (high) time + soggetto + past|It's time you went to bed.
Q|It's late. We'd better ___ now.|go;to go;going;went|Had better + verbo base, senza to.|had better + فعل ساده بدون to.
Q|I'd rather ___ at home tonight.|stay;to stay;staying;stayed|Would rather + verbo base (per sé stessi).|would rather + فعل ساده (برای خود).
Q|I'd rather you ___ tell anyone.|didn't;don't;won't;not|Would rather + altra persona + past simple.|would rather + شخص دیگر + گذشته ساده.
Q|It's high time you ___ a job.|found;find;will find;have found|It's time + soggetto + past simple.|It's time + فاعل + گذشته ساده.
Q|You ___ not be late again, or you'll lose your job.|had better;would rather;should to;must to|Avvertimento forte: had better (not).|هشدار قوی: had better (not).
Q|I'd rather walk ___ take the bus.|=than|Would rather X than Y.|would rather X than Y.
#condinv|6|🎩|Condizionali formali: should, had, were|شرطی رسمی: should، had، were
X|Nello stile formale si può togliere if e invertire: Should you need help (= If you need help), Had I known (= If I had known), Were I in your position (= If I were…).|در سبک رسمی می‌توان if را حذف کرد و جابه‌جا کرد: Should you need help (= If you need help)، Had I known (= If I had known)، Were I… (= If I were…).
T|1° cond.|Should + soggetto + verbo|Should you have questions, call us.
T|2° cond.|Were + soggetto…|Were I rich, I'd travel the world.
T|3° cond.|Had + soggetto + participio|Had we left earlier, we'd have arrived.
Q|___ you need any help, please let me know.|Should;Would;Had;Were|Formale per If you need: Should you need.|رسمی به جای If you need: Should you need.
Q|___ I known about the problem, I would have acted.|Had;Should;Were;Did|If I had known diventa Had I known.|If I had known می‌شود Had I known.
Q|___ I in your position, I would resign.|Were;Was;Had;Should|If I were diventa Were I.|If I were می‌شود Were I.
Q|Had she ___ the truth, she would never have agreed.|known;knew;know;been knowing|Had + soggetto + participio.|Had + فاعل + اسم مفعول.
Q|Should the flight ___ delayed, we will inform you.|be;is;been;being|Should + soggetto + verbo base.|Should + فاعل + فعل ساده.
Q|Had it not ___ for your help, I would have failed.|=been|Had it not been for = se non fosse stato per.|Had it not been for = اگر به خاطر … نبود.
#cleft|6|✨|Frasi enfatiche: it was… who, what I need is…|جمله‌های تأکیدی: it was… who، what I need is…
X|Le frasi enfatiche (cleft sentences) mettono in risalto una parte della frase: It was Anna who called (non un'altra persona). What I need is a holiday. All I want is…|جمله‌های شکافته بخشی از جمله را برجسته می‌کنند: It was Anna who called. What I need is a holiday. All I want is…
T|It is/was…|It + be + parte in risalto + who/that…|It was my brother who broke it.
T|What…|What + soggetto + verbo + is/was…|What I love is the silence.
T|All…|All + soggetto + verbo + is…|All I need is some sleep.
Q|It was my sister ___ told me the news.|who;which;what;whom|Persona in risalto: It was … who.|برجسته کردن شخص: It was … who.
Q|___ I really need is a long holiday.|What;That;Which;It|What + frase + is…|What + جمله + is…
Q|It was in 2010 ___ we first met.|that;what;which;who|Con un tempo o un luogo in risalto si usa that.|برای برجسته کردن زمان یا مکان از that استفاده می‌شود.
Q|What annoys me ___ his attitude.|is;are;it is;does|What… + is.|What… + is.
Q|All I want ___ to sleep.|is;are;be;it's|All I want is…|All I want is…
Q|It ___ John, not Mark, who broke the window.|=was|Al passato: It was … who.|گذشته: It was … who.
#reporting|6|📰|Passivo impersonale: he is said to…|مجهول غیرشخصی: he is said to…
X|Per riportare opinioni in modo impersonale: It is said that he is rich = He is said to be rich. Allo stesso modo: believed, thought, known, reported. Per il passato: to have + participio (He is said to have left).|برای نقل نظرها به‌صورت غیرشخصی: It is said that he is rich = He is said to be rich. همین‌طور با believed، thought، known، reported. برای گذشته: to have + اسم مفعول.
T|It…|It is said / believed that…|It is believed that the painting is fake.
T|Soggetto…|soggetto + is said to + verbo|The painting is believed to be fake.
T|Passato|is said to have + participio|He is thought to have left the country.
Q|He is said ___ very rich.|to be;being;be;that he is|Be said + to + verbo base.|be said + to + فعل ساده.
Q|It ___ that the company will close.|is reported;reports;is reporting;reported|Forma impersonale: It is reported that…|ساختار غیرشخصی: It is reported that…
Q|The thief is believed ___ the country last night.|to have left;to leave;leaving;to be leaving|Azione passata: to have + participio.|کار گذشته: to have + اسم مفعول.
Q|She is known ___ an excellent pianist.|to be;being;be;as be|Be known to be.|be known to be.
Q|The castle is thought ___ built in the 12th century.|to have been;to be;having been;to have|Passivo nel passato: to have been + participio.|مجهول در گذشته: to have been + اسم مفعول.
Q|It is ___ that more than a thousand people attended.|=estimated/believed/thought/said/reported/known|It is estimated (believed, thought…) that…|It is estimated (believed، thought…) that…
#participle|6|🧵|Frasi con participio: having done, given…|عبارت‌های وصفی: having done، given…
X|Le frasi con participio accorciano il discorso: Having finished work, I went home (= dopo aver finito). Walking home, I met Tom (= mentre camminavo). Given the situation (= considerata la situazione). Il soggetto deve essere lo stesso della frase principale.|عبارت‌های وصفی جمله را کوتاه می‌کنند: Having finished work, I went home (= بعد از تمام کردن). Walking home, I met Tom (= وقتی راه می‌رفتم). Given the situation (= با توجه به وضعیت). فاعل باید با جمله اصلی یکی باشد.
T|-ing|verbo in -ing (= mentre / perché)|Feeling tired, she went to bed.
T|Having|Having + participio (= dopo aver…)|Having eaten, we left.
T|Participio|participio passato (= passivo)|Built in 1900, the house needs repairs.
Q|___ finished my homework, I went out.|Having;Have;Had;To have|Dopo aver finito: Having + participio.|بعد از تمام کردن: Having + اسم مفعول.
Q|___ the circumstances, we did our best.|Given;Giving;Gave;To give|Given = considerato, date le circostanze.|Given = با توجه به.
Q|___ in 1890, the bridge is still in use.|Built;Building;Having built;Build|Il ponte è stato costruito (passivo): participio passato.|پل ساخته شده (مجهول): اسم مفعول.
Q|___ down the street, I saw an old friend.|Walking;Walked;Having walked;Walk|Mentre camminavo: -ing.|وقتی راه می‌رفتم: ing.
Q|Not ___ what to say, she remained silent.|knowing;known;know;to know|Perché non sapeva: Not knowing.|چون نمی‌دانست: Not knowing.
Q|___ (tire) after the trip, we went straight to bed.|=tired|Uno stato (eravamo stanchi): participio passato, Tired after the trip…|یک حالت (خسته بودیم): اسم مفعول، Tired after the trip…
#poss|0|👜|Possessivi: my, your, his, her e 's|صفت‌های ملکی: my، your، his، her و 's
X|Per dire di chi è una cosa si mette il possessivo prima del nome: my (mio), your (tuo, vostro), his (di lui), her (di lei), its (di una cosa), our (nostro), their (loro). Non cambia con la cosa posseduta: my mother, my father. Per le persone si usa anche 's: Anna's car (la macchina di Anna).|برای گفتن اینکه چیزی مال کیست، صفت ملکی قبل از اسم می‌آید: my (مال من)، your (مال تو، شما)، his (مال او، مرد)، her (مال او، زن)، its (مال یک چیز)، our (مال ما)، their (مال آن‌ها). با خود چیز تغییر نمی‌کند: my mother، my father. برای آدم‌ها از 's هم استفاده می‌شود: Anna's car (ماشینِ آنا).
T|I → my · you → your|my / your + nome|This is my bag.
T|he → his · she → her|his / her + nome|Her phone is nice.
T|we → our · they → their|our / their + nome|Their baby is beautiful.
T|'s|nome + 's|This is Anna's key.
!|His e her dipendono da chi possiede, non dalla cosa: Marco e sua madre = Marco and his mother.|his و her به صاحب بستگی دارد، نه به خود چیز: مارکو و مادرش = Marco and his mother.
Q|Anna is happy with ___ bag.|her;his;their;your|La borsa è di Anna (lei): her.|کیف مال آناست (زن): her.
Q|Marco and ___ baby are fine.|his;her;its;their|Il bambino è di Marco (lui): his.|نوزاد مال مارکوست (مرد): his.
Q|We are happy with ___ desk.|our;we;us;their|Di noi: our.|مال ما: our.
Q|Excuse me, is this ___ phone?|your;you;you're;yours|Prima del nome: your.|قبل از اسم: your.
Q|This is ___ pen.|Tom's;Toms;Tom;Tom is|La penna di Tom: Tom's pen.|خودکارِ تام: Tom's pen.
Q|They are happy with ___ clock.|=their|Di loro: their.|مال آن‌ها: their.
#have|0|🎒|Have / has: la frase positiva|Have / has: جمله مثبت
X|Have significa «avere». Con he, she, it diventa has. Si usa per la famiglia, le cose e anche per mangiare: have breakfast = fare colazione.|have یعنی «داشتن». با he، she، it می‌شود has. برای خانواده، وسایل و حتی غذا خوردن به کار می‌رود: have breakfast = صبحانه خوردن.
T|I / you / we / they|have|I have two sons.
T|he / she / it|has|She has a brother.
!|Con he, she, it non si dice «haves»: si dice has.|با he، she، it نمی‌گوییم «haves»: می‌گوییم has.
Q|My friend ___ a beautiful name.|has;have;haves;having|My friend = he/she: has.|My friend یعنی he/she: has.
Q|I ___ two good friends.|have;has;am;having|Con I: have.|با I: have.
Q|We ___ breakfast at eight.|have;has;are;do|Fare colazione = have breakfast.|صبحانه خوردن = have breakfast.
Q|Her parents ___ three children.|have;has;are;haves|Her parents = they: have.|Her parents یعنی they: have.
Q|My brother ___ a wife and a son.|has;have;is;haves|My brother = he: has.|My brother یعنی he: has.
Q|She ___ a nice family.|=has|Con she: has.|با she: has.
#plural|0|🍎|Plurali e this, that, these, those|جمع و this، that، these، those
X|Il plurale si fa di solito con -s (book → books). Le parole in -s, -sh, -ch, -x prendono -es (box → boxes), quelle in consonante + y fanno -ies (city → cities). Alcuni plurali sono irregolari: man → men, woman → women, child → children, foot → feet, tooth → teeth. Per indicare: this (questo, vicino) e that (quello, lontano); al plurale these e those.|جمع معمولاً با ‎-s ساخته می‌شود (book → books). کلمه‌هایی که به s، sh، ch، x ختم می‌شوند ‎-es می‌گیرند (box → boxes)، و صامت + y می‌شود ‎-ies (city → cities). بعضی جمع‌ها بی‌قاعده‌اند: man → men، woman → women، child → children، foot → feet، tooth → teeth. برای اشاره: this (این، نزدیک) و that (آن، دور)؛ در جمع these و those.
T|+s|pen → pens|I have two pens.
T|+es / -ies|box → boxes · baby → babies|We have three boxes.
T|irregolari|man → men · child → children|The children are happy.
T|this / these|vicino|These glasses are beautiful.
T|that / those|lontano|Those bottles are green.
Q|I have two ___.|brothers;brother;brotheres;brother's|Plurale regolare: + s.|جمع باقاعده: ‎+ s.
Q|I have three ___.|boxes;boxs;box;boxies|Box finisce in -x: boxes.|box به x ختم می‌شود: boxes.
Q|How many ___ do you have?|children;childs;childrens;child|Plurale irregolare: child → children.|جمع بی‌قاعده: child → children.
Q|___ pens are green.|These;This;That;Them|Plurale e vicino: these.|جمع و نزدیک: these.
Q|What colour is ___ bag?|that;these;those;they|Singolare e lontano: that.|مفرد و دور: that.
Q|I work with two ___. (woman)|=women|Woman → women (irregolare).|woman → women (بی‌قاعده).
#qw|0|❓|Fare domande: what, where, who, how|سؤال کردن: what، where، who، how
X|Le parole delle domande vanno all'inizio: what (cosa), where (dove), who (chi), when (quando), why (perché), how (come), how old (quanti anni), how much / how many (quanto / quanti). Con to be il verbo va prima del soggetto (Where is…?); con gli altri verbi si usa do/does (Where do you live?).|کلمه‌های پرسشی اول جمله می‌آیند: what (چه)، where (کجا)، who (چه کسی)، when (کی)، why (چرا)، how (چطور)، how old (چند سال)، how much / how many (چقدر / چند تا). با to be فعل قبل از فاعل می‌آید (Where is…?)؛ با فعل‌های دیگر از do/does استفاده می‌شود (Where do you live?).
T|con to be|parola domanda + is/are + soggetto|Where is your teacher?
T|con altri verbi|parola domanda + do/does + soggetto + verbo|What do you do?
T|how|how old · how much · how many|How many hours do you work?
Q|___ do you want? — I want a pen.|What;Who;Where;How|La risposta è una cosa: What.|جواب یک چیز است: What.
Q|___ do you live? — In Rome.|Where;When;Who;What|La risposta è un luogo: Where.|جواب یک مکان است: Where.
Q|___ do you love? — I love Anna.|Who;Where;When;Why|La risposta è una persona: Who.|جواب یک آدم است: Who.
Q|___ do you get up? — At seven.|When;Where;Who;What|La risposta è un'ora: When.|جواب یک ساعت است: When.
Q|Where ___ she work?|does;do;is;are|Con she e un verbo normale: does.|با she و فعل معمولی: does.
Q|How many hours ___ they sleep?|=do|Con they e un verbo normale: do.|با they و فعل معمولی: do.
#prep|0|📦|Dove si trova: in, on, under, next to|کجاست: in، on، under، next to
X|Le preposizioni di luogo dicono dove si trova qualcosa: in (dentro), on (sopra, appoggiato), under (sotto), next to (accanto a), behind (dietro), in front of (davanti a), between (tra). Con città e paesi si usa in (in Rome); per un punto preciso at (at the station, at home).|حرف‌های اضافه مکان می‌گویند چیزی کجاست: in (داخل)، on (روی)، under (زیر)، next to (کنار)، behind (پشت)، in front of (جلوی)، between (بین). با شهر و کشور in (in Rome)؛ برای یک نقطه مشخص at (at the station، at home).
T|in · on · under|dentro · sopra · sotto|The keys are on the table.
T|next to · behind · in front of|accanto · dietro · davanti|The chair is next to the desk.
T|between · at|tra · in un punto|I'm at home now.
Q|The ball is ___ the bed. (sotto)|under;on;in;at|Sotto: under.|زیر: under.
Q|My phone is ___ my bag.|in;on;at;between|Dentro la borsa: in.|داخل کیف: in.
Q|The letter is ___ the table.|on;in;under;at|Appoggiato sopra: on.|روی میز: on.
Q|The lamp is ___ the bed and the window.|between;next;behind;under|Tra due cose: between.|بین دو چیز: between.
Q|She lives ___ Milan.|in;at;on;to|Con le città: in.|با شهرها: in.
Q|I'm ___ home now.|=at|At home = a casa.|at home = در خانه.
#imper|0|👉|Imperativo e let's|امری و let's
X|Per dare istruzioni si usa il verbo base senza soggetto: Open the window. Sit down. Per il negativo si mette don't davanti: Don't run! Per proporre di fare qualcosa insieme si usa let's + verbo: Let's go! Per essere gentili si aggiunge please.|برای دستور یا راهنمایی از فعل ساده بدون فاعل استفاده می‌شود: Open the window. Sit down. برای منفی don't جلویش می‌آید: Don't run! برای پیشنهاد کاری با هم let's + فعل: Let's go! برای مؤدب بودن please اضافه می‌شود.
T|+|verbo base|Come home at six.
T|-|don't + verbo|Don't go to bed!
T|let's|let's + verbo|Let's go out!
Q|___ your homework, please.|Do;Does;Doing;To do|Imperativo: verbo base.|امری: فعل ساده.
Q|___ sad! I love you.|Don't be;Not be;Don't;No be|Negativo: don't + verbo.|منفی: don't + فعل.
Q|Let's ___ breakfast!|have;having;to have;has|Dopo let's il verbo è base.|بعد از let's فعل ساده می‌آید.
Q|___ go shopping! — Great!|Let's;Let;Lets;We|Proposta insieme: Let's.|پیشنهاد با هم: Let's.
Q|Please ___ back at nine o'clock.|come;comes;coming;to come|Imperativo gentile: please + verbo base.|امری مؤدبانه: please + فعل ساده.
Q|___ go out! It's cold.|=Don't|Divieto: Don't.|منع کردن: Don't.
#freq|1|🔄|Quanto spesso: always, usually, never|چند وقت یک بار: always، usually، never
X|Queste parole dicono quanto spesso fai qualcosa: always (sempre), usually (di solito), often (spesso), sometimes (a volte), never (mai). Vanno prima del verbo: I often cook. Con to be vanno dopo: She is always tired.|این کلمه‌ها می‌گویند چند وقت یک بار کاری را انجام می‌دهی: always (همیشه)، usually (معمولاً)، often (اغلب)، sometimes (گاهی)، never (هرگز). قبل از فعل می‌آیند: I often cook. با to be بعد از آن می‌آیند: She is always tired.
K|always, usually, often, sometimes, never
T|altri verbi|persona + always + verbo|I usually get up at seven.
T|to be|am / is / are + always|He is never at home.
T|?|Do / Are + persona + always…?|Are you always busy?
!|Never è già negativo: I never eat meat (non «I don't never eat»).|never خودش منفی است: I never eat meat.
Q|I ___ coffee in the morning.|always drink;drink always;am always drink;always drinks|L'avverbio va prima del verbo.|قید قبل از فعل می‌آید.
Q|She ___ tired in the evening.|is always;always is;always;does always|Con to be l'avverbio va dopo: is always.|با to be قید بعد از آن می‌آید: is always.
Q|I ___ eat meat. I don't like it.|never;don't never;always;usually|Mai: never, che è già negativo.|هرگز: never که خودش منفی است.
Q|My father often ___ dinner.|cooks;cook;is cook;cooking|Con he il verbo prende sempre la -s: often cooks.|با he فعل همیشه ‎-s می‌گیرد: often cooks.
Q|We ___ hungry at one o'clock.|are usually;usually are;usually;do usually|Con to be l'avverbio va dopo: are usually.|با to be قید بعد از آن می‌آید: are usually.
Q|My brother is ___ hungry. He eats all day!|=always|Sempre: always, dopo to be.|همیشه: always، بعد از to be.
#time|1|🗓️|In, on, at con il tempo|in، on، at برای زمان
X|Con il tempo: at per le ore e i momenti precisi (at 8 o'clock, at night, at the weekend), on per i giorni e le date (on Monday, on 5 May, on my birthday), in per mesi, stagioni, anni e parti della giornata (in July, in summer, in 2020, in the morning).|برای زمان: at با ساعت و لحظه‌های مشخص (at 8 o'clock، at night، at the weekend)، on با روزها و تاریخ‌ها (on Monday، on 5 May، on my birthday)، in با ماه، فصل، سال و بخش‌های روز (in July، in summer، in 2020، in the morning).
T|at|ore e momenti|I get up at nine.
T|on|giorni e date|I work on Mondays.
T|in|mesi, stagioni, anni|My birthday is in August.
Q|I have breakfast ___ eight o'clock.|at;in;on;to|Con le ore: at.|با ساعت: at.
Q|My birthday is ___ March.|in;on;at;to|Con i mesi: in.|با ماه: in.
Q|I don't work ___ Saturday.|on;in;at;to|Con i giorni: on.|با روزها: on.
Q|I study ___ the evening.|in;on;at;to|In the morning / afternoon / evening.|in the morning / afternoon / evening.
Q|It's cold ___ January.|in;on;at;to|Con i mesi: in.|با ماه: in.
Q|They sleep in the day and work ___ night.|=at|At night: da ricordare.|at night: باید یادت بماند.
#comp|1|📏|Confrontare: older than|مقایسه: older than
X|Per confrontare due persone o cose, agli aggettivi corti si aggiunge -er, poi than (di, che): My brother is older than me. The train is faster than the bus.|برای مقایسه دو نفر یا دو چیز، به صفت‌های کوتاه ‎-er اضافه می‌شود و بعد than می‌آید: My brother is older than me. The train is faster than the bus.
T|corti|-er + than|She is taller than you.
T|una vocale + una consonante|big → bigger, hot → hotter|Rome is bigger than Milan.
T|finisce in -y|noisy → noisier, happy → happier|My street is noisier than your street.
!|Non si mette more davanti agli aggettivi corti: older (non «more old»).|قبل از صفت‌های کوتاه more نمی‌آید: older (نه «more old»).
Q|Rome is ___ than Milan.|bigger;more big;biger;big|Corto, con la g doppia: bigger.|کوتاه، با g دوتایی: bigger.
Q|A plane is ___ than a train.|faster;fast;more fast;faster that|Aggettivo corto: faster.|صفت کوتاه: faster.
Q|My house is older ___ your house.|than;that;of;as|Dopo il confronto: than.|بعد از مقایسه: than.
Q|This room is ___ than my room.|noisier;noisyer;more noisy that;noisy|La y diventa i: noisier.|حرف y به i تبدیل می‌شود: noisier.
Q|Today is ___ than yesterday.|colder;more cold;cold;coldder|Aggettivo corto: colder.|صفت کوتاه: colder.
Q|My sister is ___ (young) than me.|=younger|Young → younger.|young → younger.
#obj|1|👥|Pronomi complemento: me, him, her, us, them|ضمیرهای مفعولی: me، him، her، us، them
X|Dopo un verbo o una preposizione il pronome cambia: I → me, he → him, she → her, we → us, they → them; you e it restano uguali. Call me! I love her. Come with us.|بعد از فعل یا حرف اضافه، ضمیر عوض می‌شود: I → me، he → him، she → her، we → us، they → them؛ you و it همان می‌مانند. Call me! I love her. Come with us.
T|soggetto|I · he · she · we · they|She loves him.
T|complemento|me · him · her · us · them|He loves me.
T|dopo una preposizione|with me · for them · to us|My sister lives with us.
Q|My parents love ___.|me;I;my;mine|Dopo il verbo: me.|بعد از فعل: me.
Q|I like Sara. I work with ___.|her;she;hers;him|Sara = lei → her.|سارا = او (زن) → her.
Q|I like these glasses. I want ___!|them;they;it;their|Gli occhiali (plurale) → them.|عینک (در انگلیسی جمع) → them.
Q|My grandparents are great. I love ___.|them;they;their;us|Loro come complemento: them.|آن‌ها در نقش مفعول: them.
Q|We go out at eight. Come with ___!|us;we;our;ours|Noi dopo with: us.|ما بعد از with: us.
Q|Marco is nice. I like ___.|=him|Marco = lui → him.|مارکو = او (مرد) → him.
#too|2|🎚️|Too e enough|too و enough
X|Too + aggettivo = troppo, e c'è un problema: It's too cold. Enough = abbastanza: va dopo l'aggettivo (big enough) ma prima del nome (enough money). Con i nomi: too much (non si contano) e too many (si contano).|too + صفت یعنی «بیش از حد» و مشکلی هست: It's too cold. enough یعنی «کافی»: بعد از صفت (big enough) ولی قبل از اسم (enough money). با اسم‌ها: too much (ناشمردنی) و too many (شمردنی).
T|troppo|too + aggettivo|This coffee is too hot.
T|abbastanza|aggettivo + enough|He isn't tall enough.
T|abbastanza + nome|enough + nome|We don't have enough chairs.
T|troppo + nome|too much / too many + nome|There are too many cars.
!|Very = molto, ma va bene. Too = troppo, non va bene: very hot, too hot.|very یعنی خیلی، ولی مشکلی نیست. too یعنی بیش از حد: very hot، too hot.
Q|I can't drink this tea. It's ___ hot.|too;enough;too much;too many|C'è un problema: too + aggettivo.|مشکلی هست: too + صفت.
Q|She isn't old ___ to drive.|enough;too;very;much|Dopo l'aggettivo: old enough.|بعد از صفت: old enough.
Q|We don't have ___ time.|enough;too;too many;very|Prima del nome: enough time.|قبل از اسم: enough time.
Q|There are ___ people on this bus.|too many;too much;enough of;too|Le persone si contano: too many.|آدم‌ها شمردنی‌اند: too many.
Q|Don't put ___ sugar in my coffee.|too much;too many;too;enough of|Lo zucchero non si conta: too much.|شکر ناشمردنی است: too much.
Q|Is the room big ___ for four people?|=enough|Dopo l'aggettivo: big enough.|بعد از صفت: big enough.
#rel|2|🔗|Who, which, that: unire due frasi|who، which، that: وصل کردن دو جمله
X|Who, which e that uniscono due frasi e spiegano di chi o di cosa parli, come «che» in italiano. Who per le persone, which per le cose, that per tutti e due. I have a friend who lives in Rome.|who، which و that دو جمله را به هم وصل می‌کنند و می‌گویند درباره چه کسی یا چه چیزی حرف می‌زنی، مثل «که» در فارسی. who برای آدم‌ها، which برای چیزها و that برای هر دو. I have a friend who lives in Rome.
T|persone|who / that|She's the woman who helped me.
T|cose|which / that|This is the phone which I bought.
T|si può togliere|(that) + soggetto + verbo|The film we saw was great.
!|Non ripetere il soggetto: the man who lives here (non «the man who he lives here»).|فاعل را تکرار نکن: the man who lives here (نه «the man who he lives here»).
Q|The man ___ lives next door is a doctor.|who;which;where;what|Una persona: who.|برای آدم: who.
Q|I lost the book ___ you gave me.|which;who;where;what|Una cosa: which (o that).|برای چیز: which (یا that).
Q|Do you know anyone ___ speaks Japanese?|who;which;where;whose|Una persona: who.|برای آدم: who.
Q|The film ___ we saw last night was great.|that;who;where;what|Una cosa: that (o which, o niente).|برای چیز: that (یا which، یا هیچ).
Q|The woman who ___ here is French.|works;she works;work;is work|Il soggetto è già who: non si ripete she.|who خودش فاعل است: she تکرار نمی‌شود.
Q|She's the girl ___ won the race.|=who/that|Una persona: who (o that).|برای آدم: who (یا that).
#gerinf|2|🧩|To + verbo: want to do. E -ing o to?|to + فعل: want to do. و ing یا to؟
X|Dopo want, need, decide, hope, plan, learn, forget, promise, would like si usa to + verbo: I want to travel. To + verbo dice anche lo scopo: I went out to buy bread (per comprare il pane). Like, love e start vanno bene con tutti e due.|بعد از want، need، decide، hope، plan، learn، forget، promise و would like شکل to + فعل می‌آید: I want to travel. to + فعل هدف را هم نشان می‌دهد: I went out to buy bread (برای خریدن نان). like، love و start با هر دو درست‌اند.
K|want, need, decide, hope, plan, learn, agree, forget, promise, would like
T|dopo il verbo|want · decide · hope + to + verbo base|We decided to stay at home.
T|lo scopo|to + verbo base|He went out to buy milk.
T|negativa|not to + verbo base|She promised not to be late.
T|tell / ask|tell + persona + to + verbo base|He told me to wait.
!|Per lo scopo non si dice «for buy»: I came to see you.|برای هدف «for buy» نمی‌گوییم: I came to see you.
Q|We want ___ a new car.|to buy;buying;buy;bought|Dopo want: to + verbo.|بعد از want: to + فعل.
Q|She decided ___ her job.|to leave;leaving;leave;left|Dopo decide: to + verbo.|بعد از decide: to + فعل.
Q|I went to the shop ___ some bread.|to buy;for buy;buying;for buying|Scopo: to + verbo.|هدف: to + فعل.
Q|He promised ___ late.|not to be;to not being;not be;don't be|Negativa: not to + verbo.|منفی: not to + فعل.
Q|I enjoy ___, but today I want to rest.|running;to run;run;ran|Enjoy vuole -ing, want vuole to.|enjoy با ing و want با to می‌آید.
Q|They hope ___ (see) you soon.|=to see|Dopo hope: to + verbo.|بعد از hope: to + فعل.
#tags|3|🏷️|Question tags: isn't it?, don't you?|سؤال‌های تأییدی: isn't it?، don't you?
X|Le question tags sono piccole domande alla fine della frase per chiedere conferma, come «vero?» o «no?». Se la frase è affermativa la tag è negativa (It's cold, isn't it?); se è negativa la tag è affermativa (You don't smoke, do you?). Si usa lo stesso ausiliare della frase oppure do/does/did.|question tag سؤال کوتاهی آخر جمله است برای تأیید گرفتن، مثل «مگه نه؟». اگر جمله مثبت باشد tag منفی است (It's cold, isn't it?)؛ اگر منفی باشد tag مثبت است (You don't smoke, do you?). همان فعل کمکی جمله یا do/does/did به کار می‌رود.
T|+ → -|frase affermativa, tag negativa|You're Italian, aren't you?
T|- → +|frase negativa, tag affermativa|She can't swim, can she?
T|do / did|verbo normale → do/does/did|You live here, don't you?
Q|It's a lovely day, ___?|isn't it;is it;doesn't it;it isn't|Frase affermativa con is: isn't it?|جمله مثبت با is: isn't it?
Q|You don't like fish, ___?|do you;don't you;are you;like you|Frase negativa: tag affermativa.|جمله منفی: tag مثبت.
Q|She lives in London, ___?|doesn't she;isn't she;does she;don't she|Verbo normale al presente con she: doesn't she?|فعل معمولی با she: doesn't she?
Q|They went to the party, ___?|didn't they;don't they;weren't they;did they|Passato: didn't.|گذشته: didn't.
Q|You can drive, ___?|can't you;can you;don't you;aren't you|Con can: can't you?|با can: can't you?
Q|He wasn't at work yesterday, ___ he?|=was|Frase negativa con wasn't: was he?|جمله منفی با wasn't: was he?
#causative|4|🔧|Have something done: far fare qualcosa|Have something done: انجام دادن کار به دست دیگری
X|Si usa have (o get, più informale) + cosa + participio passato quando un altro fa un lavoro per noi: I had my hair cut (mi sono fatto tagliare i capelli). Si usa anche per cose spiacevoli che ci succedono: She had her bag stolen (le hanno rubato la borsa).|وقتی کس دیگری کاری را برای ما انجام می‌دهد از have (یا get، خودمانی‌تر) + چیز + اسم مفعول استفاده می‌شود: I had my hair cut (موهایم را کوتاه کردم، یعنی آرایشگر کوتاه کرد). برای اتفاق‌های ناخوشایند هم به کار می‌رود: She had her bag stolen (کیفش را دزدیدند).
T|presente|have + cosa + participio|We have the car washed every month.
T|passato|had + cosa + participio|I had my phone repaired yesterday.
T|get|get + cosa + participio|You should get your eyes tested.
Q|I'm going to ___ my hair cut tomorrow.|have;make;do;let|Far fare: have + cosa + participio.|انجام کار به دست دیگری: have + چیز + اسم مفعول.
Q|We had our kitchen ___ last year.|painted;paint;painting;to paint|Dopo la cosa: participio passato.|بعد از چیز: اسم مفعول.
Q|She ___ her passport stolen on holiday.|had;made;did;was|Cosa spiacevole successa: had … stolen.|اتفاق ناخوشایند: had … stolen.
Q|You should get your car ___ before the trip.|checked;check;checking;to check|Get + cosa + participio.|get + چیز + اسم مفعول.
Q|Where do you ___ your suits cleaned?|have;make;do;let|Have something done.|have something done.
Q|I need to get my watch ___ (repair).|=repaired|Participio passato: repaired.|اسم مفعول: repaired.
#would|9|🙏|Chiedere con gentilezza: would like e could|درخواست مؤدبانه: would like و could
X|Per chiedere qualcosa con gentilezza si dice I would like (vorrei), non «I want». Nel parlato si contrae: I'd like. Dopo può esserci una cosa (I'd like a coffee) oppure to + verbo (I'd like to pay). Per offrire si dice Would you like…? Per chiedere un favore o un permesso si usa Can…? oppure Could…?, che è più gentile.|برای درخواست مؤدبانه می‌گوییم I would like (می‌خواستم)، نه «I want». در گفتار کوتاه می‌شود: I'd like. بعدش یک چیز می‌آید (I'd like a coffee) یا to + فعل (I'd like to pay). برای تعارف کردن می‌گوییم Would you like…? برای خواهش یا اجازه Can…? یا Could…? به کار می‌رود که مؤدبانه‌تر است.
T|+|I would like = I'd like + cosa|I'd like a coffee, please.
T|to|I'd like to + verbo|I'd like to eat, please.
T|?|Would you like…?|Would you like a tea?
T|could|Could I…? · Could you + verbo…?|Could I have the bread, please?
!|Would e could sono uguali per tutte le persone: she would like, he could (mai la -s).|would و could برای همه فاعل‌ها یکسان‌اند: she would like، he could (هیچ وقت ‎-s نمی‌گیرند).
Q|I ___ a coffee, please.|would like;would likes;am like;liking|Richiesta gentile: I would like (vorrei).|درخواست مؤدبانه: I would like.
Q|___ you like a tea?|Would;Are;Can;Have|Per offrire qualcosa: Would you like…?|برای تعارف کردن: Would you like…?
Q|I'd like ___ breakfast now.|to have;have;having;has|Dopo I'd like il verbo vuole to: I'd like to have.|بعد از I'd like فعل با to می‌آید: to have.
Q|She ___ a sandwich.|would like;would likes;woulds like;is like|Would like non cambia con she.|would like با she تغییر نمی‌کند.
Q|___ you cook the fish, please?|Could;Would like;Are;Have|Per chiedere un favore con gentilezza: Could you…?|برای خواهش مؤدبانه: Could you…?
Q|I'd ___ the soup, please.|=like|I'd like = I would like.|I'd like همان I would like است.
#qbe|9|❓|Domande con to be: what, who, where, how|سؤال با to be: what، who، where، how
X|La parola della domanda va all'inizio, poi is/are, poi il soggetto: What is this? What chiede una cosa (cosa?), who una persona (chi?), where un luogo (dove?), when un momento (quando?), why il motivo (perché?), how il modo (come?).|کلمه پرسشی اول می‌آید، بعد is/are و بعد فاعل: What is this? با what درباره چیز (چه؟)، با who درباره آدم (چه کسی؟)، با where درباره مکان (کجا؟)، با when درباره زمان (کی؟)، با why درباره دلیل (چرا؟) و با how درباره چگونگی (چطور؟) می‌پرسیم.
T|what|cosa? · quale?|What is your name?
T|who|chi?|Who is that girl?
T|where|dove?|Where are my keys?
T|when · why|quando? · perché?|Why are they happy?
T|how|come? · how old = quanti anni?|How is your friend?
!|Nel parlato si contrae: What's, Who's, Where's, How's.|در گفتار کوتاه می‌شود: What's، Who's، Where's، How's.
Q|___ is this? — It's my phone.|What;Who;Where;When|La risposta è una cosa: What.|جواب یک چیز است: What.
Q|___ is that man? — He's my teacher.|Who;What;Where;How|La risposta è una persona: Who.|جواب یک آدم است: Who.
Q|___ are my glasses? — In your bag.|Where;When;Who;What|La risposta è un luogo: Where.|جواب یک مکان است: Where.
Q|___ are you? — I'm fine, thanks.|How;What;Where;When|Come stai?: How are you?|حالت چطور است؟ How are you?
Q|What ___ your name?|is;are;am;do|Name è singolare: is.|name مفرد است: is.
Q|Where ___ your friends?|=are|Friends è plurale: are.|friends جمع است: are.
#be_neg|9|🚫|To be: la frase negativa|فعل to be: جمله منفی
X|Per dire di no si mette not dopo am, is, are. Quando si parla si accorcia: I'm not, you aren't, he isn't.|برای منفی کردن، not بعد از am، is، are می‌آید. در گفتار کوتاه می‌شود: I'm not، you aren't، he isn't.
T|I|am not = 'm not|I'm not sad.
T|you / we / they|are not = aren't|They aren't happy.
T|he / she / it|is not = isn't|The baby isn't cold.
!|Con I c'è una sola forma corta: I'm not («I amn't» non esiste).|با I فقط یک شکل کوتاه هست: I'm not.
Q|He ___ sad. He's happy.|isn't;aren't;not;am not|Con he: is not = isn't.|با he: is not = isn't.
Q|I ___ cold. I'm hot.|'m not;isn't;aren't;not|Con I: I am not = I'm not.|با I: I am not = I'm not.
Q|They ___ bad people.|aren't;isn't;am not;not|Con they: are not = aren't.|با they: are not = aren't.
Q|The girl ___ happy.|isn't;aren't;am not;not|The girl = she, quindi isn't.|The girl یعنی she، پس isn't.
Q|We are ___ sad.|not;no;isn't;don't|Dopo are si mette not.|بعد از are کلمه not می‌آید.
Q|You ___ a bad person. You're great!|=aren't/are not/'re not|Con you: are not = aren't.|با you: are not = aren't.
#be_q|9|🙋|To be: la domanda|فعل to be: سؤال
X|Per fare una domanda si scambiano di posto la persona e il verbo: You are happy → Are you happy? Si può rispondere in breve: Yes, I am. / No, I'm not.|برای سؤال، جای فاعل و فعل عوض می‌شود: You are happy ← Are you happy? می‌توان کوتاه جواب داد: Yes, I am. / No, I'm not.
T|?|am / is / are + persona|Are you happy?
T|Risposta: sì|Yes, + persona + am / is / are|Yes, she is.
T|Risposta: no|No, + persona + 'm not / isn't / aren't|No, they aren't.
!|Nella risposta breve con yes il verbo non si accorcia: Yes, I am (non «Yes, I'm»).|در پاسخ کوتاه با yes فعل کوتاه نمی‌شود: Yes, I am.
Q|___ you cold?|Are;Is;Am;Be|Con you: Are you…?|با you: Are you…?
Q|___ she a nice person?|Is;Are;Am;Be|Con she: Is she…?|با she: Is she…?
Q|___ happy?|Are they;They are;They;Is they|Nella domanda il verbo va per primo: Are they…?|در سؤال فعل اول می‌آید: Are they…?
Q|Are you sad? — No, ___.|I'm not;I not;I isn't;not I|Risposta breve: No, I'm not.|پاسخ کوتاه: No, I'm not.
Q|Is he a good boy? — Yes, he ___.|is;are;'s;am|Risposta breve: Yes, he is.|پاسخ کوتاه: Yes, he is.
Q|___ the baby happy?|=Is|The baby = he/she: Is the baby…?|The baby یعنی he/she: Is the baby…?
#ps_neg|9|🙅|Present simple: la frase negativa|حال ساده: جمله منفی
X|Per dire di no si mette don't prima del verbo. Con he, she, it si usa doesn't, e il verbo perde la -s: she works → she doesn't work.|برای منفی کردن، don't قبل از فعل می‌آید. با he، she، it از doesn't استفاده می‌شود و فعل ‎-s را از دست می‌دهد: she works ← she doesn't work.
T|I / you / we / they|don't + verbo|I don't want this.
T|he / she / it|doesn't + verbo|He doesn't need it.
!|La -s si mette una volta sola: è già in doesn't. She doesn't like (non «doesn't likes»).|حرف ‎-s فقط یک بار می‌آید و در doesn't هست: She doesn't like.
Q|I ___ this box.|don't want;doesn't want;not want;am not want|Con I: don't + verbo.|با I: don't + فعل.
Q|She ___ a pen.|doesn't need;don't need;not needs;isn't need|Con she: doesn't + verbo.|با she: doesn't + فعل.
Q|He doesn't ___ in Rome.|live;lives;living;to live|Dopo doesn't il verbo è senza -s: live.|بعد از doesn't فعل بدون ‎-s است: live.
Q|They ___ at seven.|don't get up;doesn't get up;aren't get up;not get up|Con they: don't + verbo.|با they: don't + فعل.
Q|My friend ___ like his phone.|doesn't;don't;isn't;not|My friend = he/she: doesn't.|My friend یعنی he/she: doesn't.
Q|We ___ go out.|=don't/do not|Con we: don't.|با we: don't.
#ps_q|9|❔|Present simple: la domanda|حال ساده: سؤال
X|Per fare una domanda si mette Do all'inizio: Do you work? Con he, she, it si usa Does, e il verbo perde la -s: Does she work? Si risponde in breve: Yes, I do. / No, she doesn't.|برای سؤال، Do اول جمله می‌آید: Do you work? با he، she، it از Does استفاده می‌شود و فعل ‎-s ندارد: Does she work? پاسخ کوتاه: Yes, I do. / No, she doesn't.
T|I / you / we / they|Do + persona + verbo|Do you study English?
T|he / she / it|Does + persona + verbo|Does she live in Rome?
T|Risposta: sì|Yes, + persona + do / does|Yes, I do.
T|Risposta: no|No, + persona + don't / doesn't|No, he doesn't.
!|Dopo does il verbo è senza -s: Does he work? (non «Does he works?»).|بعد از does فعل بدون ‎-s است: Does he work?
Q|___ you live in Italy?|Do;Does;Are;Is|Con you: Do you…?|با you: Do you…?
Q|___ she study English?|Does;Do;Is;Are|Con she: Does she…?|با she: Does she…?
Q|Does he ___ in Rome?|work;works;working;to work|Dopo does il verbo è senza -s: work.|بعد از does فعل بدون ‎-s است: work.
Q|Do you like Spain? — Yes, I ___.|do;am;like;does|Risposta breve: Yes, I do.|پاسخ کوتاه: Yes, I do.
Q|Does she need a key? — No, she ___.|doesn't;isn't;don't;not|Risposta breve: No, she doesn't.|پاسخ کوتاه: No, she doesn't.
Q|___ your friends wake up at six?|=Do|Your friends = they: Do.|Your friends یعنی they: Do.
#cf_be|9|⚖️|A confronto: to be o un altro verbo?|مقایسه: to be یا یک فعل دیگر؟
X|In inglese ci sono due famiglie di verbi. Con to be (essere) non si usa mai do: Are you happy? I'm not happy. Con tutti gli altri si usa do/does: Do you work? I don't work. Chiediti: dico com'è o chi è qualcuno? Allora am/is/are. Uso un altro verbo (work, live, like)? Allora do/does.|در انگلیسی دو خانواده فعل داریم. با to be (بودن) هیچ‌وقت do نمی‌آید: Are you happy? I'm not happy. با همه فعل‌های دیگر do/does می‌آید: Do you work? I don't work. از خودت بپرس: می‌گویم کسی چطور است یا کیست؟ پس am/is/are. فعل دیگری هست (work، live، like)؟ پس do/does.
T|to be|am / is / are|Are you a student?
T|altri verbi|do / does + verbo|Do you study English?
T|to be|'m not / isn't / aren't|She isn't my teacher.
T|altri verbi|don't / doesn't + verbo|She doesn't work in Rome.
!|Mai tutti e due insieme: non «Are you work?», non «Do you are?».|هرگز هر دو با هم نمی‌آیند: نه «Are you work?» و نه «Do you are?».
Q|___ you happy?|Are;Do;Does;Is|Happy dice come sei: to be.|happy می‌گوید چطور هستی: to be.
Q|___ you live in Rome?|Do;Are;Does;Is|Live è un altro verbo: do.|live فعل دیگری است: do.
Q|She ___ my teacher.|isn't;doesn't;don't;not|Dico chi è: to be.|می‌گویم او کیست: to be.
Q|He ___ like his desk.|doesn't;isn't;aren't;don't|Like è un altro verbo: doesn't.|like فعل دیگری است: doesn't.
Q|Where ___ she work?|does;is;do;are|Work è un altro verbo: does.|work فعل دیگری است: does.
Q|Where ___ your teacher from?|=is|Essere di un posto: to be.|اهل جایی بودن: to be.
#have_q|9|🤲|Have: negativa e domanda|Have: منفی و سؤال
X|Have funziona come gli altri verbi: I don't have, she doesn't have, Do you have…? Dopo does e doesn't si torna a have.|have مثل فعل‌های دیگر است: I don't have، she doesn't have، Do you have…? بعد از does و doesn't دوباره have می‌آید.
T|-|don't have / doesn't have|We don't have time.
T|?|Do you have…? / Does she have…?|Do you have a pen?
T|quanti?|How many + nome + do you have?|How many children do you have?
!|Does he have a key? (non «Does he has»).|Does he have a key? (نه «Does he has»).
Q|___ you have a pen?|Do;Does;Are;Have|Con you: Do you have…?|با you: Do you have…?
Q|She doesn't ___ time.|have;has;having;to have|Dopo doesn't: have.|بعد از doesn't: have.
Q|I ___ a cousin.|don't have;doesn't have;am not have;not have|Con I: don't have.|با I: don't have.
Q|Does your uncle ___ children?|have;has;having;is|Dopo does: have.|بعد از does: have.
Q|How many aunts ___ you have?|do;does;are;have|Con you: do.|با you: do.
Q|___ your teacher have a phone?|=Does|Your teacher = he/she: Does.|Your teacher یعنی he/she: Does.
#there_q|9|🔎|There is / there are: negativa e domanda|There is / there are: منفی و سؤال
X|Per dire di no: there isn't (non c'è), there aren't (non ci sono). Per chiedere si scambiano le parole: Is there…? Are there…? Con più cose, nelle frasi negative e nelle domande, si usa any.|برای منفی: there isn't و there aren't. برای سؤال جای کلمه‌ها عوض می‌شود: Is there…? Are there…? با چند چیز، در جمله منفی و سؤال از any استفاده می‌شود.
T|-|There isn't a… / There aren't any…|There aren't any chairs.
T|?|Is there a…? / Are there any…?|Is there a shower?
T|quanti?|How many + nome + are there?|How many beds are there?
T|Risposta: sì|Yes, there is / there are|Yes, there is.
!|Nella risposta breve si ripete there: Yes, there is (non «Yes, it is»).|در پاسخ کوتاه there تکرار می‌شود: Yes, there is.
Q|___ there a sofa?|Is;Are;Has;Does|Una cosa sola: Is there…?|یک چیز: Is there…?
Q|___ there any lamps?|Are;Is;Do;Have|Più cose: Are there…?|چند چیز: Are there…?
Q|There ___ a garden.|isn't;aren't;doesn't;not|Una cosa sola: there isn't.|یک چیز: there isn't.
Q|There aren't ___ chairs in the kitchen.|any;a;no;an|Con più cose, nella negativa: any.|با چند چیز در منفی: any.
Q|How many rooms ___?|are there;there are;is there;there is|Nella domanda: are there?|در سؤال: are there?
Q|Is there a shower? — No, there ___.|=isn't/is not|Risposta breve: No, there isn't.|پاسخ کوتاه: No, there isn't.
#can_q|9|🤔|Can: negativa e domanda|Can: منفی و سؤال
X|Per dire di no: can't (cannot). Per chiedere si mette can all'inizio: Can you swim? Non serve do. Can you…? si usa anche per chiedere un favore.|برای منفی: can't (cannot). برای سؤال can اول جمله می‌آید: Can you swim? نیازی به do نیست. Can you…? برای خواهش هم به کار می‌رود.
T|-|can't + verbo|I can't ski today.
T|?|Can + persona + verbo|Can you play football?
T|Risposta: sì|Yes, + persona + can|Yes, I can.
T|Risposta: no|No, + persona + can't|No, he can't.
!|Con can non si usa do: Can you swim? (non «Do you can swim?»).|با can از do استفاده نمی‌شود: Can you swim?
Q|___ you cook today, please?|Can;Do;Are;Does|Per chiedere un favore: Can you…?|برای خواهش: Can you…?
Q|Sorry, I ___ come today.|can't;don't can;not can;am not can|Non posso: can't, senza do.|نمی‌توانم: can't، بدون do.
Q|My grandmother can't ___.|swim;swims;to swim;swimming|Dopo can't il verbo è senza to e senza -s.|بعد از can't فعل بدون to و ‎-s می‌آید.
Q|What ___ cook?|can you;you can;do you can;are you|Nella domanda: can + persona.|در سؤال: can + فاعل.
Q|Can they ride? — No, they ___.|can't;don't;aren't;not|Risposta breve: No, they can't.|پاسخ کوتاه: No, they can't.
Q|"Can he swim?" "Yes, he ___."|=can|Risposta breve: Yes, he can.|پاسخ کوتاه: Yes, he can.
#howoften|9|🗓️|Ogni quanto? How often, once a week|هر چند وقت؟ How often، once a week
X|Per chiedere «ogni quanto» si dice How often…? Si risponde con once (una volta), twice (due volte), three times (tre volte) + a day, a week, a month, oppure con every day. Queste parole vanno alla fine della frase.|برای پرسیدن «هر چند وقت» می‌گوییم How often…? جواب: once (یک بار)، twice (دو بار)، three times (سه بار) + a day، a week، a month یا every day. این کلمه‌ها آخر جمله می‌آیند.
T|?|How often + do / does + persona + verbo|How often do you cook?
T|1, 2, 3…|once / twice / three times + a week|I cook twice a week.
T|ogni|every + day / week / Monday|She gets up early every day.
!|«Una volta alla settimana» è once a week, senza preposizioni.|«هفته‌ای یک بار» می‌شود once a week، بدون حرف اضافه.
Q|___ do you see your parents? — Every Sunday.|How often;How much;How old;How many|Ogni quanto: How often.|هر چند وقت: How often.
Q|I go to the gym ___ a week: on Monday and on Friday.|twice;once;two;every|Due volte: twice.|دو بار: twice.
Q|How often ___ she call her mother?|does;do;is;are|Con she la domanda vuole does.|با she سؤال does می‌خواهد.
Q|We go to the museum ___ a year.|once;one;every;ever|Una volta all'anno: once a year.|سالی یک بار: once a year.
Q|He drinks coffee three ___ a day.|times;time;hours;every|Tre volte: three times.|سه بار: three times.
Q|I brush my teeth ___ day.|=every|Ogni giorno: every day.|هر روز: every day.
#pc_neg|9|🚫|Present continuous: la frase negativa|حال استمراری: جمله منفی
X|Per dire di no si mette not dopo am, is, are, come con to be: I'm not working, she isn't working, they aren't working. Il verbo in -ing non cambia.|برای منفی کردن، مثل to be، کلمه not بعد از am، is، are می‌آید: I'm not working، she isn't working. فعل با ‎-ing تغییر نمی‌کند.
T|I|'m not + verbo-ing|I'm not watching TV.
T|you / we / they|aren't + verbo-ing|We aren't working today.
T|he / she / it|isn't + verbo-ing|He isn't wearing a coat.
!|Qui non si usa don't: I'm not eating (non «I don't eating»).|اینجا don't به کار نمی‌رود: I'm not eating.
Q|I ___ TV, I'm cooking.|am not watching;don't watching;not watching;isn't watching|Con I: am not + -ing.|با I: am not + ing.
Q|She ___ today. She's sick.|isn't working;doesn't working;not working;aren't working|Con she: isn't + -ing.|با she: isn't + ing.
Q|They ___ in the garden.|aren't playing;isn't playing;don't playing;not playing|Con they: aren't + -ing.|با they: aren't + ing.
Q|The baby isn't ___ now.|sleeping;sleep;sleeps;to sleep|Dopo isn't serve il verbo in -ing.|بعد از isn't فعل با ing لازم است.
Q|We are ___ going to the park today.|not;don't;no;isn't|Dopo are si mette not.|بعد از are کلمه not می‌آید.
Q|He ___ wearing a hat today.|=isn't/is not/'s not|Con he: isn't.|با he: isn't.
#pc_q|9|❓|Present continuous: la domanda|حال استمراری: سؤال
X|Nella domanda am, is, are vanno prima della persona: You are working → Are you working? Le parole what, where, who, why vanno all'inizio: What are you doing?|در سؤال، am، is، are قبل از فاعل می‌آیند: You are working ← Are you working? کلمه‌های what، where، who، why اول جمله می‌آیند: What are you doing?
T|?|Are you / Is he + verbo-ing…?|Is she sleeping?
T|What, where…|What / Where + are you + verbo-ing…?|What are you doing?
T|Risposta: sì|Yes, I am. / Yes, he is.|Yes, they are.
T|Risposta: no|No, I'm not. / No, he isn't.|No, she isn't.
!|Con who la persona manca, quindi l'ordine non cambia: Who is singing?|با who فاعل مشخص نیست، پس ترتیب عوض نمی‌شود: Who is singing?
Q|What ___ you doing?|are;do;is;does|Con il verbo in -ing serve to be: are you.|با فعل ing باید to be بیاید: are you.
Q|___ he wearing a tie?|Is;Does;Are;Do|Con he: Is he + -ing.|با he: Is he + ing.
Q|Where ___ going?|are they;they are;do they;they|Nella domanda il verbo to be va prima: are they.|در سؤال to be اول می‌آید: are they.
Q|Are you working? — No, ___.|I'm not;I don't;I not;I isn't|Risposta breve con to be: No, I'm not.|پاسخ کوتاه با to be: No, I'm not.
Q|Who ___ at the door?|is knocking;does knocking;are knock;knocking|Who + is + -ing.|who + is + ing.
Q|What is she ___ (do)?|=doing|Serve il verbo in -ing: doing.|فعل با ing لازم است: doing.
#cf_pc|9|🆚|I work o I'm working?|I work یا I'm working؟
X|Present simple = di solito, sempre: I work in a bank. Present continuous = adesso, in questi giorni: I'm working at home today. Guarda le parole spia: every day e usually vogliono il simple, now e at the moment il continuous.|حال ساده = معمولاً، همیشه: I work in a bank. حال استمراری = الان، این روزها: I'm working at home today. به کلمه‌های راهنما نگاه کن: every day و usually حال ساده می‌خواهند، now و at the moment حال استمراری.
T|di solito|verbo / verbo + -s|She usually drinks tea.
T|adesso|am / is / are + verbo-ing|Now she is drinking coffee.
T|sempre così|like, love, want, need, have|I want a coffee now.
!|Like, love, want, need di solito non vanno in -ing: I want a tea (non «I'm wanting»).|فعل‌های like، love، want، need معمولاً ‎-ing نمی‌گیرند: I want a tea.
Q|I usually ___ at seven.|get up;am getting up;getting up;gets up|Usually = di solito: present simple.|usually یعنی معمولاً: حال ساده.
Q|Look! The cat ___ on the table.|is sleeping;sleeps;sleep;sleeping|Succede adesso: present continuous.|الان در جریان است: حال استمراری.
Q|She ___ English every day.|studies;is studying;study;studying|Every day: present simple, con la -s.|every day: حال ساده با s.
Q|I ___ a new phone.|need;am needing;needing;needs|Need di solito non va in -ing.|need معمولاً ing نمی‌گیرد.
Q|Dad ___ dinner at the moment.|is cooking;cooks;cook;cooking|At the moment = adesso: present continuous.|at the moment یعنی الان: حال استمراری.
Q|He always ___ (wear) black shoes.|=wears|Always: present simple, con la -s.|always: حال ساده با s.
#much|9|⚖️|Much, many, a lot of|much، many، a lot of
X|In inglese alcune cose si contano (one apple, two apples) e altre no (water, milk, money, time). Con quelle che si contano: many, a few. Con quelle che non si contano: much, a little. A lot of va bene con tutte.|در انگلیسی بعضی چیزها شمردنی‌اند (one apple، two apples) و بعضی نه (water، milk، money، time). با شمردنی‌ها: many، a few. با ناشمردنی‌ها: much، a little. a lot of با همه می‌آید.
T|si contano|many · a few|I have a few friends.
T|non si contano|much · a little|I don't have much time.
T|?|How many…? · How much…?|How much milk do you want?
T|+|a lot of + tutto|She has a lot of money.
!|Nelle frasi positive si usa quasi sempre a lot of: I have a lot of work (non «much work»).|در جمله مثبت تقریباً همیشه a lot of می‌آید: I have a lot of work.
Q|How ___ money do you have?|much;many;some;any|Money non si conta: How much.|money ناشمردنی است: How much.
Q|How ___ apples would you like?|many;much;any;little|Le mele si contano: How many.|سیب شمردنی است: How many.
Q|There are ___ people in the square.|a lot of;much;a little;any|Frase positiva con più persone: a lot of.|جمله مثبت با آدم‌های زیاد: a lot of.
Q|I don't have ___ time today.|much;many;a few;a lot|Time non si conta: much.|time ناشمردنی است: much.
Q|We have a ___ eggs, let's make a cake.|few;little;many;much|Le uova si contano: a few.|تخم‌مرغ شمردنی است: a few.
Q|How ___ sugar do you want?|=much|Lo zucchero non si conta: much.|شکر ناشمردنی است: much.
#was_q|9|❓|Was e were: negativa e domanda|was و were: منفی و سؤال
X|Funziona come il presente di to be. Negativa: wasn't, weren't. Domanda: was e were vanno prima della persona: Were you at home? Where was he?|مثل حال to be است. منفی: wasn't، weren't. سؤال: was و were قبل از فاعل می‌آیند: Were you at home? Where was he?
T|-|wasn't / weren't|They weren't at school.
T|?|Was he…? · Were you…?|Were you at the party?
T|Risposta: sì|Yes, I was. / Yes, they were.|Yes, she was.
T|Risposta: no|No, I wasn't. / No, they weren't.|No, we weren't.
!|«Sono nato» si dice I was born: Where were you born?|«به دنیا آمدم» می‌شود I was born: Where were you born?
Q|___ you at work yesterday?|Were;Was;Are;Do|Domanda al passato con you: Were you…?|سؤال گذشته با you: Were you…?
Q|The film ___ good. It was very bad!|wasn't;weren't;isn't;aren't|The film = it, al passato: wasn't.|film یعنی it، در گذشته: wasn't.
Q|Where ___ your brother last night?|was;were;is;does|Con he al passato: was.|با he در گذشته: was.
Q|Were they at home? — No, they ___.|weren't;wasn't;aren't;don't|Risposta breve con they: weren't.|پاسخ کوتاه با they: weren't.
Q|The restaurants ___ open yesterday.|weren't;wasn't;isn't;don't|Più ristoranti: weren't.|چند رستوران: weren't.
Q|How ___ the concert? — It was great!|=was|The concert = it: was.|کنسرت یعنی it: was.
#past_irr|9|🌀|Past simple: i verbi irregolari|گذشته ساده: فعل‌های بی‌قاعده
X|I verbi più usati non prendono -ed: hanno una forma tutta loro, uguale per tutte le persone. Go → went, have → had, see → saw. Si imparano a memoria, pochi alla volta.|پرکاربردترین فعل‌ها ‎-ed نمی‌گیرند و شکل خودشان را دارند که برای همه شخص‌ها یکی است: go → went، have → had، see → saw. باید کم‌کم حفظشان کرد.
T|go, come, meet|went, came, met|We went to Spain last year.
T|have, do, make|had, did, made|She made a cake yesterday.
T|take, give, get|took, gave, got|He gave me his number.
T|eat, drink, buy|ate, drank, bought|I bought a new shirt.
T|see, say, leave|saw, said, left|They left at nine.
!|Anche can ha il passato: could (sapevo, potevo). She could swim when she was four.|can هم گذشته دارد: could (می‌توانستم). She could swim.
Q|We ___ to the park last Sunday.|went;goed;go;gone|Go è irregolare: went.|go بی‌قاعده است: went.
Q|I ___ a great dinner yesterday.|had;haved;have;has|Have è irregolare: had.|have بی‌قاعده است: had.
Q|She ___ a new car last month.|bought;buyed;buys;buy|Buy è irregolare: bought.|buy بی‌قاعده است: bought.
Q|He ___ me a nice book.|gave;gived;give;giving|Give è irregolare: gave.|give بی‌قاعده است: gave.
Q|They ___ my sister at the party.|met;meeted;meets;meet|Meet è irregolare: met.|meet بی‌قاعده است: met.
Q|I ___ (make) a cake yesterday.|=made|Make è irregolare: made.|make بی‌قاعده است: made.
#past_neg|9|🚫|Past simple: la frase negativa|گذشته ساده: جمله منفی
X|Per dire di no si usa didn't + verbo base, uguale per tutte le persone. Il passato è già in didn't, quindi il verbo torna normale: I went → I didn't go.|برای منفی کردن didn't + فعل ساده می‌آید، برای همه شخص‌ها یکی. گذشته در خود didn't هست، پس فعل ساده می‌شود: I went ← I didn't go.
T|tutte le persone|didn't + verbo|She didn't travel last year.
T|went →|didn't go|We didn't go by plane.
T|to be|wasn't / weren't (senza did)|The hotel wasn't cheap.
!|Non si mette due volte il passato: I didn't see (non «I didn't saw»).|گذشته دو بار نمی‌آید: I didn't see (نه «I didn't saw»).
Q|We ___ the hotel. It wasn't nice.|didn't like;didn't liked;don't liked;not like|Didn't + verbo base.|didn't + فعل ساده.
Q|She didn't ___ her passport.|take;took;takes;taking|Dopo didn't il verbo è base: take.|بعد از didn't فعل ساده می‌آید: take.
Q|I ___ tired yesterday.|wasn't;didn't;didn't be;don't|Con to be non si usa did: wasn't.|با to be از did استفاده نمی‌شود: wasn't.
Q|They ___ to Rome by plane.|didn't go;didn't went;don't went;weren't go|Didn't + verbo base: didn't go.|didn't + فعل ساده: didn't go.
Q|He didn't ___ breakfast at the hotel.|have;had;has;having|Dopo didn't: have.|بعد از didn't: have.
Q|I ___ travel last summer.|=didn't/did not|Negativa al passato: didn't.|منفی در گذشته: didn't.
#past_q|9|❓|Past simple: la domanda|گذشته ساده: سؤال
X|La domanda si fa con did + persona + verbo base: You went → Did you go? Le parole what, where, when vanno all'inizio: Where did you go?|سؤال با did + فاعل + فعل ساده ساخته می‌شود: You went ← Did you go? کلمه‌های what، where، when اول می‌آیند: Where did you go?
T|?|Did + persona + verbo…?|Did you like the city?
T|What, where…|Where / When + did + persona + verbo…?|Where did they go?
T|Risposta: sì|Yes, I did.|Yes, she did.
T|Risposta: no|No, I didn't.|No, they didn't.
!|Con to be niente did: Were you at home? (non «Did you be»).|با to be از did استفاده نمی‌شود: Were you at home?
Q|___ you see the river?|Did;Do;Were;Was|Domanda al passato: Did.|سؤال گذشته: Did.
Q|Did he ___ the letter?|write;wrote;writes;writing|Dopo did il verbo è base: write.|بعد از did فعل ساده می‌آید: write.
Q|Where ___ last summer?|did you go;did you went;you went;were you go|Did + persona + verbo base.|did + فاعل + فعل ساده.
Q|Did you like the village? — Yes, I ___.|did;do;was;liked|Risposta breve: Yes, I did.|پاسخ کوتاه: Yes, I did.
Q|___ you at the lake yesterday?|Were;Did;Was;Do|Con to be non si usa did: Were you…?|با to be از did استفاده نمی‌شود: Were you…?
Q|When ___ they arrive?|=did|Domanda al passato: did.|سؤال گذشته: did.
#when|9|🔗|Unire due azioni: when, before, after, while, until|وصل کردن دو کار: when، before، after، while، until
X|Con queste parole unisci due azioni: when (quando), before (prima), after (dopo), while (mentre), until (fino a quando). Ognuna ha la sua persona e il suo verbo: I called her when I arrived.|با این کلمه‌ها دو کار را به هم وصل می‌کنی: when (وقتی)، before (قبل از)، after (بعد از)، while (در حالی که)، until (تا وقتی که). هر بخش فاعل و فعل خودش را دارد: I called her when I arrived.
T|when|quando|I was happy when I saw you.
T|before / after|prima / dopo|She had a coffee before she left.
T|while|mentre|I listen to music while I cook.
T|until|fino a quando|We waited until the bus arrived.
!|When, before e after possono anche cominciare la frase: When I was a child, I lived in Milan.|جمله می‌تواند با when، before یا after شروع شود: When I was a child, I lived in Milan.
Q|I was very happy ___ I saw my friend.|when;until;during;then|Nel momento in cui: when.|در لحظه‌ای که: when.
Q|Wash your hands ___ you eat.|before;after;until;then|Prima di mangiare: before.|قبل از غذا: before.
Q|We waited ___ the train arrived.|until;while;before;during|Fino a quando: until.|تا وقتی که: until.
Q|My brother sings ___ he cooks.|while;until;during;then|Due azioni insieme: while.|دو کار همزمان: while.
Q|I went to bed ___ I finished my homework.|after;before;while;until|Prima i compiti, poi il letto: after.|اول تکلیف، بعد خواب: after.
Q|___ I was a child, I lived in a village.|=When|Quando ero bambino: when.|وقتی بچه بودم: when.
#move|9|🧭|Da qui a lì: to, across, along, through|از اینجا به آنجا: to، across، along، through
X|Queste parole dicono come ti muovi. To = verso un posto, from = da un posto, across = da un lato all'altro, along = lungo, through = attraverso, dentro, around = intorno.|این کلمه‌ها می‌گویند چطور حرکت می‌کنی. to = به سمت جایی، from = از جایی، across = از یک طرف به طرف دیگر، along = در امتداد، through = از میان، around = دور.
T|to / from|verso / da|We drove from Rome to Milan.
T|across|da un lato all'altro|Walk across the bridge.
T|along|lungo|They walked along the river.
T|through / around|attraverso / intorno|We ran through the forest.
!|Con home non si mette to: go home. Con here e there nemmeno: come here.|با home کلمه to نمی‌آید: go home. با here و there هم همین‌طور: come here.
Q|Let's walk ___ the bridge to the other side.|across;along;around;from|Da un lato all'altro: across.|از یک طرف به طرف دیگر: across.
Q|We walked ___ the beach for an hour.|along;through;across from;at|Lungo la spiaggia: along.|در امتداد ساحل: along.
Q|I go ___ work by bus.|to;in;at;from|Verso un posto: go to.|به سمت جایی: go to.
Q|The train goes ___ the mountain.|through;along to;on;at|Ci passa dentro: through.|از داخلش رد می‌شود: through.
Q|She went ___ at six.|home;to home;at home;in home|Con home non si mette to.|با home کلمه to نمی‌آید.
Q|He drove ___ Rome to Naples.|=from|Da… a…: from… to….|از … به …: from … to ….
#goingto_q|9|❓|Going to: negativa e domanda|going to: منفی و سؤال
X|Cambia solo to be. Negativa: I'm not going to, he isn't going to, they aren't going to. Domanda: Are you going to…? What are you going to do?|فقط to be تغییر می‌کند. منفی: I'm not going to، he isn't going to، they aren't going to. سؤال: Are you going to…? What are you going to do?
T|-|am not / isn't / aren't going to|We aren't going to stay here.
T|?|Are you / Is he going to + verbo…?|Are you going to learn Spanish?
T|What, when…|What + are you going to + verbo…?|What are you going to do tonight?
T|Risposta|Yes, I am. / No, I'm not.|Yes, she is.
!|Nella domanda non si usa do: Are you going to come? (non «Do you going to»).|در سؤال از do استفاده نمی‌شود: Are you going to come?
Q|___ she going to call you?|Is;Does;Are;Do|Domanda: Is she going to…?|سؤال: Is she going to…?
Q|They ___ going to stay at a hotel. They have friends there.|aren't;isn't;don't;not|Con they: aren't going to.|با they: aren't going to.
Q|What ___ going to eat?|are you;do you;you are;you|To be va prima della persona: are you.|to be قبل از فاعل می‌آید: are you.
Q|I'm ___ going to go abroad this year.|not;don't;no;isn't|Dopo I'm si mette not.|بعد از I'm کلمه not می‌آید.
Q|Are you going to learn French? — Yes, I ___.|am;do;'m;going|Risposta breve: Yes, I am.|پاسخ کوتاه: Yes, I am.
Q|What are you going to ___ (do) tonight?|=do|Going to + verbo base: do.|going to + فعل ساده: do.
#whatlike|9|🌤️|Com'è? What is it like?|چطور است؟ What is it like?
X|Per chiedere com'è una cosa o una persona si dice What is … like? Qui like non vuol dire «piacere», ma «come». Per il tempo si usa sempre it: It's cold, it's raining, it rained.|برای پرسیدن اینکه چیزی یا کسی چطور است می‌گوییم What is … like? اینجا like یعنی «مثل»، نه «دوست داشتن». برای هوا همیشه it می‌آید: It's cold، it's raining، it rained.
T|com'è?|What is / What's + … like?|What's the weather like today?
T|com'era?|What was + … like?|What was the hotel like?
T|il tempo|it + verbo|It snowed last night.
!|What is she like? (che tipo è?) non è What does she like? (che cosa le piace?).|What is she like? (چه جور آدمی است؟) با What does she like? (چه دوست دارد؟) فرق دارد.
Q|What ___ the weather like today?|is;does;has;do|Com'è il tempo: What is … like?|هوا چطور است: What is … like?
Q|What was the island ___?|like;likes;how;as|Com'era: What was … like?|چطور بود: What was … like?
Q|Look! ___ snowing.|It's;Is;There's;He's|Per il tempo serve sempre it.|برای هوا همیشه it لازم است.
Q|What ___ she like? — Music and books.|does;is;was;has|Che cosa le piace: What does she like?|چه دوست دارد: What does she like?
Q|What is your teacher like? — ___|He's nice.;He likes tea.;He's reading.;Yes, he is.|Rispondi com'è: He's nice.|بگو چطور است: He's nice.
Q|What's your city ___?|=like|Com'è la tua città: What's … like?|شهرت چطور است: What's … like?
#comp_more|9|➕|Confrontare: more important, better, worse|مقایسه: more important، better، worse
X|Gli aggettivi lunghi non cambiano: si mette more davanti e than dopo: more difficult than. Good e bad sono irregolari: good → better, bad → worse. Per dire «meno»: less + aggettivo.|صفت‌های بلند تغییر نمی‌کنند: قبلشان more و بعدشان than می‌آید: more difficult than. صفت‌های good و bad بی‌قاعده‌اند: good → better، bad → worse. برای «کمتر»: less + صفت.
T|lunghi|more + aggettivo + than|French is more difficult than Spanish.
T|good / bad|better than / worse than|This film is better than that one.
T|meno|less + aggettivo + than|This road is less dangerous.
!|Per dire «uguale a»: as … as. She is as tall as me.|برای «به اندازه»: as … as. She is as tall as me.
Q|This book is ___ than that one.|more difficult;difficulter;most difficult;more difficulter|Aggettivo lungo: more difficult.|صفت بلند: more difficult.
Q|Today I feel ___ than yesterday. I'm not sick now.|better;gooder;more good;best|Good → better.|good → better.
Q|The weather is ___ than last week. It's raining!|worse;badder;more bad;worst|Bad → worse.|bad → worse.
Q|My family is ___ important than money.|more;most;much;many|Aggettivo lungo: more important than.|صفت بلند: more important than.
Q|My bag is the same: it's ___ big as your bag.|as;more;than;so|Uguale: as big as.|به یک اندازه: as big as.
Q|Your car is good, but my car is ___ (good).|=better|Good → better.|good → better.
#sup|9|🏆|Il più di tutti: the oldest, the best|از همه بیشتر: the oldest، the best
X|Per dire «il più» tra tre o più: the + aggettivo corto + -est (the tallest) oppure the most + aggettivo lungo (the most beautiful). Irregolari: good → the best, bad → the worst.|برای «ترین» بین سه چیز یا بیشتر: the + صفت کوتاه + ‎-est (the tallest) یا the most + صفت بلند (the most beautiful). بی‌قاعده: good → the best، bad → the worst.
T|corti|the + -est|It is the oldest house in the street.
T|lunghi|the most + aggettivo|She is the most important person here.
T|good / bad|the best / the worst|This is the best pizza in town.
!|Due cose: bigger than. Tre o più: the biggest. E si dice in the world, in the class (non «of the world»).|دو چیز: bigger than. سه چیز یا بیشتر: the biggest. و می‌گوییم in the world، in the class.
Q|She is ___ student in the school.|the best;better;the goodest;best|Good → the best.|good → the best.
Q|It is the ___ mountain in Italy.|highest;higher;most high;high|Corto: the highest.|کوتاه: the highest.
Q|This is ___ beautiful beach on the island.|the most;more;most;the more|Lungo: the most beautiful.|بلند: the most beautiful.
Q|That was the ___ film of the year. I hated it!|worst;worse;baddest;bad|Bad → the worst.|bad → the worst.
Q|Who is the ___ in your family?|youngest;younger;most young;young|Corto: the youngest.|کوتاه: the youngest.
Q|My grandfather is the ___ (old) person in the village.|=oldest|Old → the oldest.|old → the oldest.
#links|9|🧷|Unire le frasi: because, so, but, or, if|وصل کردن جمله‌ها: because، so، but، or، if
X|Con queste parole fai frasi più lunghe: because (perché, il motivo), so (quindi, il risultato), but (ma), or (oppure), if (se). Perché nella domanda è why, nella risposta è because.|با این کلمه‌ها جمله‌های بلندتر می‌سازی: because (چون، دلیل)، so (پس، نتیجه)، but (اما)، or (یا)، if (اگر). «چرا» در سؤال why است و در جواب because.
T|because|il motivo|I'm tired because I worked a lot.
T|so|il risultato|It was late, so we went home.
T|but / or|ma / oppure|I like tea, but I don't like coffee.
T|if|se|Call me if you need help.
!|Because e so dicono la stessa cosa al contrario: I was sick, so I stayed at home = I stayed at home because I was sick.|because و so یک چیز را از دو طرف می‌گویند: I was sick, so I stayed at home = I stayed at home because I was sick.
Q|I stayed at home ___ I was sick.|because;so;but;or|Dopo arriva il motivo: because.|بعدش دلیل می‌آید: because.
Q|It's cold, ___ I'm wearing a coat.|so;because;or;if|Dopo arriva il risultato: so.|بعدش نتیجه می‌آید: so.
Q|The hotel was nice, ___ it was noisy.|but;so;because;or|Due cose opposte: but.|دو چیز متضاد: but.
Q|Would you like tea ___ coffee?|or;but;so;because|Una scelta: or.|یک انتخاب: or.
Q|You can ask me ___ you don't understand.|if;or;so;but|Se non capisci: if.|اگر نمی‌فهمی: if.
Q|Why are you happy? — ___ it's my birthday!|=Because|Why nella domanda, because nella risposta.|why در سؤال، because در جواب.
#will|9|🔮|Will: il futuro deciso adesso|will: آینده‌ای که همین الان تصمیم می‌گیری
X|Will + verbo si usa per quello che decidi in questo momento (The phone is ringing: I'll answer), per le promesse (I'll help you) e per quello che pensi del futuro (I think she'll win). È uguale per tutte le persone.|will + فعل برای تصمیم همین لحظه (I'll answer)، برای قول (I'll help you) و برای چیزی که درباره آینده فکر می‌کنی (I think she'll win) به کار می‌رود. برای همه شخص‌ها یکی است.
K|I think, maybe, I'm sure, tomorrow, one day
T|tutte le persone|will + verbo|She will be a good manager.
T|forma corta|'ll + verbo|I'll call you later.
T|opinione|I think + persona + will|I think it'll rain tomorrow.
!|Dopo will il verbo è base e senza to: I will go (non «I will to go»).|بعد از will فعل ساده و بدون to می‌آید: I will go.
Q|The phone! — OK, I ___ answer it.|'ll;'m;do;going to|Decido adesso: I'll.|همین الان تصمیم می‌گیرم: I'll.
Q|I think she ___ a great boss.|will be;will is;will being;is be|Will + verbo base: will be.|will + فعل ساده: will be.
Q|Don't worry, I ___ you.|will help;will helping;will to help;helped|Una promessa: will + verbo base.|قول: will + فعل ساده.
Q|Maybe he ___ a new job next year.|will find;finds will;will finds;will found|Will è uguale per tutti: will find.|will برای همه یکی است: will find.
Q|This box is too big for me. — I ___ it for you!|'ll carry;carrying;'m carry;carries|Decido adesso di aiutare: I'll carry.|الان تصمیم می‌گیرم کمک کنم: I'll carry.
Q|I'm tired. I think I ___ go to bed.|=will/'ll|Decido adesso: will.|همین الان تصمیم می‌گیرم: will.
#will_q|9|❓|Will: negativa e domanda|will: منفی و سؤال
X|La negativa di will è won't (will not): I won't be late. Nella domanda will va prima della persona: Will you come? Will you help me? è anche un modo per chiedere un favore.|منفی will می‌شود won't (will not): I won't be late. در سؤال will قبل از فاعل می‌آید: Will you come? جمله Will you help me? برای خواهش هم به کار می‌رود.
T|-|won't + verbo|I won't forget your birthday.
T|?|Will + persona + verbo…?|Will they win?
T|What, when…|When + will + persona + verbo…?|When will you be at home?
T|Risposta|Yes, I will. / No, I won't.|No, she won't.
!|Attenzione al suono: won't (non farò) e want (voglio) sono diversi.|به صدا دقت کن: won't (نخواهم) و want (می‌خواهم) فرق دارند.
Q|Don't worry, I ___ tell your boss.|won't;don't will;am not;willn't|Promessa negativa: won't.|قول منفی: won't.
Q|___ you help me with this bag?|Will;Are;Do will;Going|Chiedo un favore: Will you…?|خواهش می‌کنم: Will you…?
Q|When ___ the match start?|will;is;won't be;does will|When + will + persona + verbo.|when + will + فاعل + فعل.
Q|Will your team win? — No, it ___.|won't;don't;will;isn't|Risposta breve: No, it won't.|پاسخ کوتاه: No, it won't.
Q|What ___ after the game?|will they do;they will do;will do they;they do will|Will va prima della persona.|will قبل از فاعل می‌آید.
Q|It's late. He is in bed. He ___ come tonight.|=won't/will not|Negativa di will: won't.|منفی will: won't.
#someone|9|👥|Everyone, someone, anyone, nobody|everyone، someone، anyone، nobody
X|Con le persone si usa -one o -body, con le cose -thing. Every- = tutti, tutto; some- = qualcuno, qualcosa; any- = nelle domande e nelle negative; no- = nessuno, niente.|برای آدم‌ها ‎-one یا ‎-body و برای چیزها ‎-thing می‌آید. every- = همه؛ some- = کسی، چیزی؛ any- = در سؤال و منفی؛ no- = هیچ‌کس، هیچ چیز.
T|tutti / tutto|everyone / everything|Everyone is here.
T|+|someone / something|Someone is at the door.
T|- e ?|anyone / anything|I don't know anyone here.
T|nessuno / niente|nobody / nothing|Nobody knows her name.
!|Il verbo è sempre al singolare: Everyone is happy. E nobody e nothing sono già negativi: Nobody came (non «Nobody didn't come»).|فعل همیشه مفرد است: Everyone is happy. کلمه‌های nobody و nothing خودشان منفی‌اند: Nobody came.
Q|___ is at the door. Can you open it?|Someone;Anyone;Something;Everything|Una persona, frase positiva: someone.|یک آدم، جمله مثبت: someone.
Q|Everyone ___ happy today.|is;are;be;have|Everyone vuole il singolare: is.|everyone فعل مفرد می‌خواهد: is.
Q|There is ___ in the box. It's empty.|nothing;anything;nobody;something|La scatola è vuota: nothing.|جعبه خالی است: nothing.
Q|I don't know ___ in this city.|anyone;nobody;someone;everything|Frase negativa, persone: anyone.|جمله منفی، آدم‌ها: anyone.
Q|Do you want ___ to eat?|something;someone;nothing;everyone|Una cosa, e la sto offrendo: something.|یک چیز، و دارم تعارف می‌کنم: something.
Q|___ lives in this house. It is empty.|=Nobody/No one|Nessuno: nobody.|هیچ‌کس: nobody.
#times|9|🎓|Passato, presente o futuro?|گذشته، حال یا آینده؟
X|Adesso hai tutti i tempi dell'A2. Per scegliere, chiediti prima quando succede: è finito (past), succede di solito (present simple), succede adesso (present continuous) o deve ancora succedere (futuro)?|حالا همه زمان‌های A2 را داری. برای انتخاب، اول بپرس کی اتفاق می‌افتد: تمام شده (گذشته)، معمولاً (حال ساده)، همین الان (حال استمراری) یا هنوز نشده (آینده)؟
T|finito|-ed / verbo irregolare|Yesterday I worked at home.
T|di solito|verbo / verbo + -s|I work in an office.
T|adesso|am / is / are + -ing|I'm working now.
T|futuro|will / going to|I'm going to work tomorrow.
!|Le parole spia aiutano: yesterday e ago (passato), usually e every (di solito), now (adesso), tomorrow e next (futuro).|کلمه‌های راهنما کمک می‌کنند: yesterday و ago (گذشته)، usually و every (معمولاً)، now (الان)، tomorrow و next (آینده).
Q|I ___ my grandmother last Sunday.|called;call;am calling;will call|Last Sunday: è finito, passato.|last Sunday: تمام شده، گذشته.
Q|She ___ to work by bus every day.|goes;went;is going;going|Every day: di solito, present simple.|every day: معمولاً، حال ساده.
Q|Be quiet! Dad ___.|is sleeping;sleeps;slept;sleep|Succede adesso: present continuous.|الان در جریان است: حال استمراری.
Q|We ___ to Spain next summer.|are going to travel;travelled;travel;travels|Next summer: futuro.|next summer: آینده.
Q|When ___ you arrive? — Two hours ago.|did;do;are;will|La risposta è al passato: did.|جواب در گذشته است: did.
Q|He ___ (buy) this car three years ago.|=bought|Ago: passato di buy, bought.|ago: گذشته buy می‌شود bought.
#pp_just|2|⚡|Present perfect con just, already e yet|حال کامل با just، already و yet
X|Con il present perfect diciamo anche se una cosa è fatta oppure no. Just = appena, already = già: stanno tra have e il participio. Yet va in fondo: nelle domande vuol dire «già», nelle frasi negative «ancora».|با حال کامل می‌گوییم کاری انجام شده یا نه. just = همین الان و already = قبلاً، بین have و اسم مفعول می‌آیند. yet آخر جمله می‌آید: در سؤال یعنی «تا حالا» و در جمله منفی یعنی «هنوز».
K|just, already, yet
T|just|have just + participio|I've just finished.
T|already|have already + participio|She has already eaten.
T|yet (-)|haven't + participio + yet|We haven't decided yet.
T|yet (?)|Have you + participio + yet?|Have you eaten yet?
!|In americano si sente spesso anche il passato semplice: I already ate.|در انگلیسی آمریکایی گذشته ساده هم زیاد شنیده می‌شود: I already ate.
Q|I've ___ finished my lunch. I'm not hungry.|just;yet;ever;ago|Appena: just, prima del participio.|همین الان: just، قبل از اسم مفعول.
Q|Have you done the shopping ___?|yet;already not;just;never|Nelle domande, in fondo: yet.|در سؤال، آخر جمله: yet.
Q|She hasn't called ___.|yet;already;just;ever|Frase negativa: yet in fondo (ancora).|جمله منفی: yet آخر جمله (هنوز).
Q|We've ___ seen this film. Let's watch another one.|already;yet;ever;ago|Già: already.|قبلاً: already.
Q|The train has just ___.|left;leave;leaving;leaves|Have/has + participio: leave → left.|have/has + اسم مفعول: leave → left.
Q|They haven't ___ (arrive) yet.|=arrived|Haven't + participio: arrived.|haven't + اسم مفعول: arrived.
#pp_past|2|⚔️|Present perfect o past simple?|حال کامل یا گذشته ساده؟
X|Se dici quando è successo (yesterday, last week, in 2015, two days ago) usa il past simple. Se non dici quando, o conta il risultato adesso, usa il present perfect.|اگر زمان کار را می‌گویی (yesterday، last week، in 2015، two days ago) گذشته ساده به کار ببر. اگر زمان را نمی‌گویی یا نتیجه‌اش الان مهم است، حال کامل به کار ببر.
U|Momento finito: past simple|زمان تمام‌شده: گذشته ساده|I lost my keys yesterday.|Ieri ho perso le chiavi.|دیروز کلیدهایم را گم کردم.
U|Conta il risultato adesso: present perfect|نتیجه الان مهم است: حال کامل|I've lost my keys. I can't open the door.|Ho perso le chiavi. Non posso aprire la porta.|کلیدهایم را گم کرده‌ام. نمی‌توانم در را باز کنم.
K|yesterday, last week, ago, in 2015, when · ever, never, just, already, yet
T|quando? sì|verbo al passato|I saw that film last week.
T|quando? no|have / has + participio|I've seen that film.
T|When…?|When did you…?|When did you buy it?
!|Con When…? si chiede un momento preciso: When did you arrive? (non «When have you arrived?»).|با When…? زمان مشخص را می‌پرسیم: When did you arrive? (نه «When have you arrived?»).
Q|I ___ him last summer.|met;have met;meet;have meet|Last summer è un momento finito: past simple.|last summer زمان تمام‌شده است: گذشته ساده.
Q|When ___ you arrive?|did;have;are;do|Con when: past simple, did.|با when: گذشته ساده، did.
Q|I can't get in. I ___ my keys!|have lost;lose;am losing;was losing|Conta il risultato adesso: present perfect.|نتیجه الان مهم است: حال کامل.
Q|We ___ to Greece in 2018.|went;have gone;have been;go|In 2018: momento preciso, past simple.|in 2018: زمان مشخص، گذشته ساده.
Q|She ___ that book twice. She loves it.|has read;reads now;have read;is reading|Non dice quando: present perfect.|زمان را نمی‌گوید: حال کامل.
Q|They ___ (move) here two years ago.|=moved|Con ago: past simple.|با ago: گذشته ساده.
#pastcont_when|2|🎬|Past continuous e past simple: when, while|گذشته استمراری و گذشته ساده: when، while
X|Per raccontare si usano insieme: il past continuous per l'azione lunga, già in corso, il past simple per il fatto breve che arriva in mezzo. I was cooking when the phone rang. While va di solito con l'azione lunga, when con il fatto breve.|برای تعریف کردن با هم به کار می‌روند: گذشته استمراری برای کار طولانی که در جریان است و گذشته ساده برای اتفاق کوتاهی که وسط آن می‌افتد. I was cooking when the phone rang. معمولاً while با کار طولانی و when با اتفاق کوتاه می‌آید.
U|Un fatto breve interrompe un'azione lunga|یک اتفاق کوتاه کار طولانی را قطع می‌کند|I was walking home when it started to rain.|Stavo tornando a casa quando ha cominciato a piovere.|داشتم به خانه می‌رفتم که باران گرفت.
U|Due azioni lunghe nello stesso momento|دو کار طولانی هم‌زمان|I was cooking while she was working.|Io cucinavo mentre lei lavorava.|من آشپزی می‌کردم و او کار می‌کرد.
K|when, while, suddenly
T|when + fatto breve|was / were + -ing + when + passato|I was sleeping when you called.
T|while + azione lunga|While + was / were + -ing, passato|While I was cooking, he arrived.
T|while (due azioni)|was / were + -ing + while + was / were + -ing|I was reading while he was cooking.
!|Se le azioni sono una dopo l'altra, si usa sempre il past simple: When he arrived, we ate.|اگر کارها پشت سر هم باشند، هر دو گذشته ساده می‌آیند: When he arrived, we ate.
Q|I ___ a shower when the phone rang.|was having;had;have;were having|Azione lunga interrotta: was + -ing.|کار طولانی که قطع شده: was + ing.
Q|While we were walking, it ___ to rain.|started;was starting;starts;start|Fatto breve: past simple.|اتفاق کوتاه: گذشته ساده.
Q|She ___ her arm while she was playing tennis.|broke;was breaking;breaks;broken|Fatto breve: past simple, broke.|اتفاق کوتاه: گذشته ساده، broke.
Q|What were you doing when I ___ you?|called;was calling;call;calling|Fatto breve: called.|اتفاق کوتاه: called.
Q|___ I was studying, my brother was playing music.|While;During;Since;For|Due azioni lunghe insieme: while.|دو کار طولانی هم‌زمان: while.
Q|They were driving home when they ___ (see) the accident.|=saw|Fatto breve: see → saw.|اتفاق کوتاه: see → saw.
#should|2|💡|Should: dare un consiglio|should: توصیه کردن
X|Should vuol dire «dovresti»: si usa per dare un consiglio o dire cosa è giusto. È uguale per tutte le persone e dopo va il verbo base, senza to: You should rest.|should برای توصیه یا گفتن کار درست است. برای همه شخص‌ها یکی است و بعدش فعل ساده بدون to می‌آید: You should rest.
T|+|should + verbo base|You should see a doctor.
T|-|shouldn't + verbo base|You shouldn't smoke.
T|?|Should I / he / we + verbo base?|What should I do?
!|Non si aggiunge -s e non si mette to: He should go (non «He shoulds to go»).|نه ‎-s می‌گیرد و نه to: He should go (نه «He shoulds to go»).
Q|You look tired. You ___ go to bed early.|should;should to;shoulds;are should|Consiglio: should + verbo base.|توصیه: should + فعل ساده.
Q|He ___ eat so much sugar.|shouldn't;don't should;shouldn't to;not should|Consiglio negativo: shouldn't + verbo.|توصیه منفی: shouldn't + فعل.
Q|What ___ I wear to the party?|should;am should;do should;should to|Domanda: should + soggetto + verbo.|سؤال: should + فاعل + فعل.
Q|She should ___ to her teacher.|talk;talks;to talk;talking|Dopo should: verbo base.|بعد از should: فعل ساده.
Q|___ we call the police?|Should;Do should;Shall to;Are should|Domanda: should all'inizio.|سؤال: should اول جمله می‌آید.
Q|It's late. You ___ (should / not) drive.|=shouldn't/should not|Consiglio negativo: shouldn't.|توصیه منفی: shouldn't.
#passive_past|2|🏛️|Il passivo al passato: was made|مجهول در زمان گذشته: was made
X|Per un'azione finita cambia solo il verbo essere: was/were + participio. This house was built in 1920. The letters were sent yesterday.|برای کار تمام‌شده فقط فعل to be عوض می‌شود: was/were + اسم مفعول. This house was built in 1920. The letters were sent yesterday.
T|+|was / were + participio|The bridge was built in 1900.
T|-|wasn't / weren't + participio|We weren't invited.
T|?|Was / Were + soggetto + participio?|When was it built?
T|adesso → prima|is made → was made|My bike was stolen last night.
!|Con born si usa sempre il passivo: I was born in 1990.|با born همیشه مجهول می‌آید: I was born in 1990.
Q|This house ___ in 1920.|was built;built;is build;was build|Passato: was + participio (build → built).|گذشته: was + اسم مفعول (build → built).
Q|My bike was stolen ___ two boys.|by;from;of;with|Chi fa l'azione: by.|انجام‌دهنده: by.
Q|When ___ the telephone invented?|was;did;is;were|Domanda: was + soggetto + participio.|سؤال: was + فاعل + اسم مفعول.
Q|We ___ to the wedding.|weren't invited;didn't invited;weren't invite;wasn't invited|Con we: weren't + participio.|با we: weren't + اسم مفعول.
Q|The window ___ by a ball.|was broken;broke;was broke;were broken|Was + participio: break → broken.|was + اسم مفعول: break → broken.
Q|The letters ___ (send) yesterday.|=were sent|Passato, plurale: were + sent.|گذشته، جمع: were + sent.
#ger|2|🎨|Verbo in -ing: enjoy doing|فعل با ing: enjoy doing
X|Quando un verbo fa da nome, in inglese prende -ing: Reading is fun (leggere è divertente). Si usa -ing dopo enjoy, finish, stop, mind, suggest, can't stand, e sempre dopo una preposizione: good at singing, thanks for helping.|وقتی فعل مثل اسم به کار می‌رود، ‎-ing می‌گیرد: Reading is fun. بعد از enjoy، finish، stop، mind، suggest، can't stand و همیشه بعد از حرف اضافه ‎-ing می‌آید: good at singing، thanks for helping.
K|enjoy, finish, stop, mind, suggest, avoid, can't stand · good at, interested in, tired of, before, after
T|soggetto|verbo in -ing + is|Swimming is good for you.
T|dopo il verbo|enjoy · finish · mind + -ing|I enjoy reading in bed.
T|dopo una preposizione|at · in · of · for + -ing|She is good at singing.
!|Anche in look forward to il verbo prende -ing, perché qui to è una preposizione: I look forward to seeing you.|در look forward to هم فعل ‎-ing می‌گیرد، چون to اینجا حرف اضافه است: I look forward to seeing you.
Q|I enjoy ___ in the mountains.|walking;to walk;walk;walked|Dopo enjoy: -ing.|بعد از enjoy: ing.
Q|Have you finished ___ the report?|writing;to write;write;wrote|Dopo finish: -ing.|بعد از finish: ing.
Q|Thanks for ___ me!|helping;to help;help;helped|Dopo una preposizione: -ing.|بعد از حرف اضافه: ing.
Q|___ too much coffee is bad for you.|Drinking;Drink;Drank;Drunk|Il verbo fa da soggetto: -ing.|فعل نقش فاعل دارد: ing.
Q|He's very good at ___ stories.|telling;tell;to tell;told|Dopo at: -ing.|بعد از at: ing.
Q|I'm looking forward to ___ you.|=seeing|Look forward to + -ing.|look forward to + ing.
#might|2|🤷|Might: forse succede|might: شاید بشود
X|Might vuol dire «forse, potrebbe»: non sei sicuro. È uguale per tutte le persone e dopo va il verbo base: It might rain (potrebbe piovere). May si usa allo stesso modo ed è un po' più formale.|might یعنی «شاید»: مطمئن نیستی. برای همه شخص‌ها یکی است و بعدش فعل ساده می‌آید: It might rain (شاید باران بیاید). may هم همین‌طور به کار می‌رود و کمی رسمی‌تر است.
T|+|might + verbo base|She might be at home.
T|-|might not + verbo base|We might not go out tonight.
T|sicuro → forse|will → might|I might call you later.
!|Se sei sicuro usa will, se non lo sei usa might: I'll come / I might come.|اگر مطمئنی will و اگر مطمئن نیستی might بگو: I'll come / I might come.
Q|Take an umbrella. It ___ rain.|might;mights;might to;is might|Forse: might + verbo base.|شاید: might + فعل ساده.
Q|She might ___ late.|be;is;to be;being|Dopo might: verbo base, be.|بعد از might: فعل ساده، be.
Q|I ___ come tomorrow. I'm not sure.|might not;don't might;might don't;not might|Negativa: might not + verbo.|منفی: might not + فعل.
Q|He ___ know the answer. Ask him!|might;might to;mights;may to|Uguale per tutti: might.|برای همه یکی است: might.
Q|We're not sure, but we ___ a new car.|might buy;might to buy;might buying;might bought|Might + verbo base.|might + فعل ساده.
Q|Where's Tom? I don't know. He ___ (might / be) in the garden.|=might be|Forse: might be.|شاید: might be.
#rel2|2|📍|Where e whose: il posto e il possesso|where و whose: مکان و مالکیت
X|Per un posto usa where (dove): the town where I was born. Per dire di chi è qualcosa usa whose (il cui, la cui): I have a friend whose brother is a pilot. Dopo whose va subito la cosa posseduta, senza the.|برای مکان where بگو: the town where I was born. برای مالکیت whose بگو: I have a friend whose brother is a pilot. بعد از whose بلافاصله چیزِ متعلق می‌آید، بدون the.
T|un posto|where + soggetto + verbo|That's the restaurant where we met.
T|di chi è|whose + nome|She's the girl whose car is red.
T|ripasso|who · which / that|This is the man who helped me.
!|Whose (di chi) e who's (who is) si leggono uguale ma sono diversi.|whose (مالِ چه کسی) و who's (who is) یکسان خوانده می‌شوند ولی فرق دارند.
Q|This is the café ___ we had our first date.|where;which;who;what|Un luogo: where.|برای مکان: where.
Q|I have a friend ___ brother is a pilot.|whose;who;which;who's|Possesso: whose.|مالکیت: whose.
Q|That's the house ___ I was born.|where;which;who;whose|Un luogo: where.|برای مکان: where.
Q|The man ___ car was stolen called the police.|whose;who;which;where|La macchina dell'uomo: whose car.|ماشینِ آن مرد: whose car.
Q|She's the teacher ___ helped me.|who;whose;where;which|Una persona che fa l'azione: who.|آدمی که کار را انجام می‌دهد: who.
Q|Is this the hotel ___ you stayed?|=where|Un luogo: where.|برای مکان: where.
#cf_b1|2|🧠|Tutti i tempi del B1 insieme|همه زمان‌های B1 با هم
X|Adesso hai tutti i tempi del B1. Per scegliere, chiediti: quando è successo? È finito in un momento preciso (past simple), era in corso (past continuous), conta o continua ancora adesso (present perfect), o succederà a una condizione (if + presente, will)?|حالا همه زمان‌های B1 را داری. برای انتخاب بپرس: کی اتفاق افتاد؟ در زمان مشخصی تمام شده (گذشته ساده)، در جریان بوده (گذشته استمراری)، هنوز مهم است یا ادامه دارد (حال کامل)، یا با یک شرط اتفاق می‌افتد (if + حال، will)؟
T|finito|verbo al passato|I met her in 2015.
T|era in corso|was / were + -ing|I was working when she called.
T|fino a adesso|have / has + participio|I've known her for years.
T|a una condizione|If + presente, will|If I see her, I'll tell her.
T|conta l'azione|is / was + participio|The house was built in 1920.
!|Le parole spia aiutano: ago e yesterday (past simple), while (past continuous), since, for, just e yet (present perfect).|کلمه‌های راهنما کمک می‌کنند: ago و yesterday (گذشته ساده)، while (گذشته استمراری)، since، for، just و yet (حال کامل).
Q|I ___ my wallet yesterday.|lost;have lost;was losing;lose|Yesterday: past simple.|yesterday: گذشته ساده.
Q|While I ___, someone knocked.|was sleeping;have slept;slept yet;am sleeping|While e azione in corso: was sleeping.|while و کار در جریان: was sleeping.
Q|She ___ here since 2019.|has worked;works;worked;is working|Con since: present perfect.|با since: حال کامل.
Q|If you ___ me, I'll help you.|call;will call;called;have call|Dopo if: presente.|بعد از if: حال ساده.
Q|This bridge ___ in 1890.|was built;built;has built;is building|Conta l'azione, al passato: was built.|خود کار مهم است، در گذشته: was built.
Q|I haven't ___ (finish) yet.|=finished|Haven't + participio: finished.|haven't + اسم مفعول: finished.
#art_a|9|☝️|A e an: uno, una|a و an: یک
X|A vuol dire «un, uno, una» e si mette davanti al nome di una persona o di una cosa sola: a man, a girl. Non cambia tra maschile e femminile. Davanti a un suono di vocale diventa an: an apple.|a یعنی «یک» و قبل از اسم یک آدم یا یک چیز می‌آید: a man، a girl. برای مرد و زن یکی است. قبل از صدای مصوت به an تبدیل می‌شود: an apple.
T|a|a + nome|She is a girl.
T|a + aggettivo|a + aggettivo + nome|He is a good man.
T|an|an + a, e, i, o, u|It's an apple.
!|Con più persone o cose non si usa a: They are good people.|برای چند نفر یا چند چیز a نمی‌آید: They are good people.
Q|She is ___ woman.|a;an;one the;are|Una persona sola: a.|یک نفر: a.
Q|He is ___ good boy.|a;an;is;am|Good comincia con una consonante: a good boy.|good با صامت شروع می‌شود: a good boy.
Q|It's ___ apple.|an;a;am;are|Apple comincia con una vocale: an.|apple با مصوت شروع می‌شود: an.
Q|They are ___ people.|nice;a nice;an nice;a|Sono più persone: niente a.|چند نفرند: a نمی‌آید.
Q|You are a ___!|nice person;person nice;nice people;people|A + aggettivo + persona, una sola.|a + صفت + یک نفر.
Q|I'm ___ happy person.|=a|Una persona sola: a.|یک نفر: a.
#art_the|9|👉|The: il, lo, la, i, gli, le|the: همان که می‌شناسی
X|The vuol dire «il, lo, la, i, gli, le»: si usa quando chi ascolta sa di quale persona o cosa parli. A è uno qualsiasi, the è proprio quello. Non cambia mai: the man, the girl, the people.|the وقتی می‌آید که شنونده می‌داند درباره کدام آدم یا چیز حرف می‌زنی. a یعنی «یکی، هر کدام» و the یعنی «همان یکی». هیچ وقت عوض نمی‌شود: the man، the girl، the people. در فارسی گاهی می‌گوییم «مرده، دختره».
T|la prima volta|a + nome|He is a man.
T|quando sai quale|the + nome|The man is happy.
T|anche con più persone|the + nome|The people are nice.
!|Con i nomi propri non si usa the: Anna is happy (non «The Anna»).|قبل از اسم آدم‌ها the نمی‌آید: Anna is happy (نه «The Anna»).
Q|He is a boy. ___ boy is sad.|The;A;An;One|Adesso sai quale ragazzo: the.|حالا می‌دانی کدام پسر: the.
Q|___ people are nice.|The;A;An;It|Più persone, e sai quali: the.|چند نفر که می‌شناسی: the.
Q|She is ___ good person.|a;the;an;are|Una persona tra tante: a.|یکی از میان خیلی‌ها: a.
Q|___ is beautiful.|Anna;The Anna;An Anna;A Anna|Con i nomi propri niente articolo.|قبل از اسم آدم‌ها چیزی نمی‌آید.
Q|She is a baby. ___ is happy.|The baby;A baby;An baby;Baby|Parli proprio di lei: the baby.|درباره همان نوزاد حرف می‌زنی: the baby.
Q|He is a nice man. ___ man is fine.|=The|Sai già quale uomo: the.|می‌دانی کدام مرد: the.
#art_zero|9|🚫|Quando non si usa the: I like cats|کی the نمی‌آید: I like cats
X|Quando parli di una cosa in generale, in inglese non si mette nessun articolo, anche se in italiano c'è: I like cats (mi piacciono i gatti), I love music. The torna quando parli di cose precise: The cats in the garden are black.|وقتی درباره چیزی به‌طور کلی حرف می‌زنی، هیچ حرف تعریفی نمی‌آید: I like cats (از گربه‌ها خوشم می‌آید)، I love music. وقتی درباره چیزهای مشخص حرف می‌زنی the می‌آید: The cats in the garden are black.
T|in generale|nome al plurale|I like cats.
T|cose che non si contano|nome|I love music.
T|cose precise|the + nome|The cats in the garden are black.
T|senza articolo|home · work · school · Italy|I go to school by bus.
!|Anche con i paesi e i pasti di solito non c'è the: in Italy, at breakfast.|قبل از اسم کشورها و وعده‌های غذا هم معمولاً the نمی‌آید: in Italy، at breakfast.
Q|I love ___.|dogs;the dogs all;a dogs;an dogs|In generale: niente articolo.|به‌طور کلی: بدون حرف تعریف.
Q|___ dog in the garden is white.|The;A the;An;Dogs|È proprio quel cane: the.|همان سگ: the.
Q|She lives in ___.|Italy;the Italy;a Italy;an Italy|Con i paesi niente the.|قبل از اسم کشور the نمی‌آید.
Q|There is ___ elephant at the zoo.|an;a;the a;is|Uno, davanti a vocale: an.|یکی، قبل از مصوت: an.
Q|We go to ___ by bike.|school;a the school;an school;schools the|Go to school: senza articolo.|go to school: بدون حرف تعریف.
Q|I have ___ cat. The cat is black.|=a|La prima volta: a.|بار اول: a.
#eding|2|🎭|Bored o boring? Aggettivi in -ed e -ing|bored یا boring؟ صفت‌های ‎-ed و ‎-ing
X|Alcuni aggettivi hanno due forme. Con -ed dici come si sente una persona: I'm bored (sono annoiato). Con -ing dici com'è la cosa che provoca quella sensazione: The film is boring (il film è noioso).|بعضی صفت‌ها دو شکل دارند. با ‎-ed می‌گویی کسی چه حسی دارد: I'm bored (حوصله‌ام سر رفته). با ‎-ing می‌گویی چیزی که آن حس را ایجاد می‌کند چطور است: The film is boring (فیلم خسته‌کننده است).
T|come mi sento|-ed|I'm bored.
T|com'è la cosa|-ing|This book is boring.
T|tutti e due|interested · interesting|I'm interested in that interesting story.
!|I'm boring vuol dire «sono una persona noiosa»: attento!|I'm boring یعنی «من آدم خسته‌کننده‌ای هستم»: مواظب باش!
Q|The lesson was ___. I fell asleep.|boring;bored;bore;bores|Com'è la lezione: -ing.|درس چطور بود: ing.
Q|I'm really ___ in history.|interested;interesting;interest;interests|Come mi sento io: -ed.|من چه حسی دارم: ed.
Q|We were ___ when we heard the news.|surprised;surprising;surprise;surprises|Come ci sentivamo: -ed.|چه حسی داشتیم: ed.
Q|It was a very ___ day. I need a bed!|tiring;tired;tires;tire|Com'era la giornata: -ing.|روز چطور بود: ing.
Q|The kids are ___ about the party.|excited;exciting;excites;excite|Come si sentono: -ed.|چه حسی دارند: ed.
Q|That noise is very ___ (annoy).|=annoying|Com'è il rumore: -ing.|صدا چطور است: ing.
#timecl|3|⏳|When, as soon as, until + presente: il futuro|when، as soon as و until + حال: آینده
X|Quando parli del futuro, dopo when, as soon as, before, after e until si usa il presente, non will: I'll call you when I arrive (ti chiamerò quando arriverò). In italiano usiamo il futuro due volte, in inglese una sola.|وقتی درباره آینده حرف می‌زنی، بعد از when، as soon as، before، after و until زمان حال می‌آید، نه will: I'll call you when I arrive (وقتی برسم به تو زنگ می‌زنم).
T|quando|will … when + presente|I'll call you when I arrive.
T|appena|will … as soon as + presente|I'll tell you as soon as I know.
T|finché non|will … until + presente|We'll wait until the rain stops.
T|prima / dopo|will … before / after + presente|I'll eat before I go out.
!|Will va solo nell'altra parte della frase: When I get home, I'll have a shower.|will فقط در قسمت دیگر جمله می‌آید: When I get home, I'll have a shower.
Q|I'll call you when I ___ home.|get;will get;got;am get|Dopo when, parlando del futuro: presente.|بعد از when درباره آینده: حال ساده.
Q|As soon as she ___, we'll eat.|arrives;will arrive;arrive;arrived|As soon as + presente, con la -s.|as soon as + حال ساده، با s.
Q|We ___ here until you come back.|will wait;waited;wait yet;waits|Nell'altra parte c'è will.|در قسمت دیگر will می‌آید.
Q|Turn off the light before you ___ to bed.|go;will go;went;going|Before + presente.|before + حال ساده.
Q|I'll help you after I ___ my coffee.|finish;will finish;finishing;am finish|After + presente.|after + حال ساده.
Q|When it ___ (stop) raining, we'll go out.|=stops|When + presente: stops.|when + حال ساده: stops.
#ableto|3|💪|Be able to: riuscire, essere in grado|be able to: توانستن
X|Can ha solo il presente e could per il passato. Per tutti gli altri tempi si usa be able to: I'll be able to help you tomorrow (domani potrò aiutarti). Vuol dire «essere in grado, riuscire, potere».|can فقط شکل حال دارد و could برای گذشته است. برای زمان‌های دیگر be able to می‌آید: I'll be able to help you tomorrow (فردا می‌توانم کمکت کنم).
T|presente|am / is / are able to + verbo|She's able to walk again.
T|futuro|will be able to + verbo|I'll be able to come on Friday.
T|passato|was / were able to + verbo|We were able to find a taxi.
T|fino a adesso|have / has been able to + verbo|I haven't been able to sleep.
!|Will e can non stanno mai insieme: I'll be able to come (non «I will can come»).|will و can هیچ وقت کنار هم نمی‌آیند: I'll be able to come (نه «I will can come»).
Q|I ___ come to your party next week.|will be able to;will can;can to;am able|Futuro: will be able to.|آینده: will be able to.
Q|She hasn't ___ to find her keys.|been able;be able;can;could|Con hasn't: been able to.|با hasn't: been able to.
Q|We were ___ to buy the last tickets.|able;can;could;be able|Were able to + verbo.|were able to + فعل.
Q|He isn't able ___ the box.|to lift;lift;lifting;lifts|Able vuole to + verbo.|بعد از able می‌آید to + فعل.
Q|___ you be able to help me tomorrow?|Will;Are;Can;Do|Domanda al futuro: will you be able to…?|سؤال آینده: will you be able to…؟
Q|I'm sorry, I won't be ___ to come.|=able|Won't be able to: non potrò.|won't be able to: نمی‌توانم.
#purpose|3|🎯|Per fare cosa? To, in order to, so that|برای چه؟ to، in order to، so that
X|Per dire lo scopo di un'azione si usa to + verbo: I went out to buy milk (sono uscito per comprare il latte). In order to è più formale. So that è seguito da una frase con il soggetto: I'll write it down so that I don't forget.|برای گفتن هدف یک کار to + فعل می‌آید: I went out to buy milk (بیرون رفتم تا شیر بخرم). in order to رسمی‌تر است. بعد از so that یک جمله با فاعل می‌آید: I'll write it down so that I don't forget.
T|scopo|to + verbo|She's saving money to buy a car.
T|più formale|in order to + verbo|We met in order to discuss the plan.
T|con il soggetto|so that + soggetto + can / could…|Speak slowly so that I can understand.
T|con un nome|for + nome|I went to the shop for some bread.
!|For non va mai davanti al verbo: I came to help (non «for help you»).|for هیچ وقت قبل از فعل نمی‌آید: I came to help (نه «for help you»).
Q|I went to the station ___ my sister.|to meet;for meet;for to meet;meeting|Scopo: to + verbo.|هدف: to + فعل.
Q|He turned on the light ___ he could read.|so that;to;for;in order to|C'è un soggetto (he): so that.|فاعل (he) هست: so that.
Q|She's studying hard ___ pass the exam.|in order to;so that;for;because|Davanti al verbo: in order to.|قبل از فعل: in order to.
Q|We stopped ___ a coffee.|for;to;so that;in order to|Davanti a un nome: for.|قبل از اسم: for.
Q|Write it down so that you ___ forget.|don't;not;to not;no|So that + soggetto + verbo: you don't.|so that + فاعل + فعل: you don't.
Q|I'm calling ___ ask you something.|=to/in order to|Scopo: to + verbo.|هدف: to + فعل.
#indq|3|🙏|Domande gentili: Could you tell me where…?|سؤال مؤدبانه: Could you tell me where…؟
X|Per chiedere in modo più gentile si comincia con Could you tell me…? o Do you know…? Dopo, l'ordine è quello di una frase normale: Could you tell me where the bank is? (non «where is the bank»).|برای سؤال مؤدبانه‌تر با Could you tell me…؟ یا Do you know…؟ شروع می‌کنیم. بعد از آن ترتیب کلمه‌ها مثل جمله معمولی است: Could you tell me where the bank is? (نه «where is the bank»).
T|con to be|where / what / who + soggetto + is|Do you know where the station is?
T|con un altro verbo|when / how… + soggetto + verbo|Could you tell me when it opens?
T|sì o no|if + soggetto + verbo|Do you know if she's at home?
!|Do, does e did spariscono: Where does he live? diventa Do you know where he lives?|do، does و did حذف می‌شوند: Where does he live? می‌شود Do you know where he lives?
Q|Could you tell me where ___?|the bank is;is the bank;the bank;does the bank|Prima il soggetto, poi is.|اول فاعل، بعد is.
Q|Do you know what time the shop ___?|opens;does open;open;is open the|Does sparisce e torna la -s: opens.|does حذف می‌شود و s برمی‌گردد: opens.
Q|Do you know ___ he's married?|if;that he;does;what|Domanda da sì o no: if.|سؤال بله یا خیر: if.
Q|Could you tell me how much ___?|it costs;does it cost;costs it;is it cost|Ordine normale: it costs.|ترتیب معمولی: it costs.
Q|Do you know why she ___?|left;did leave;did she leave;leaving|Did sparisce: she left.|did حذف می‌شود: she left.
Q|Could you tell ___ where the lift is?|=me|Could you tell me…?|Could you tell me…؟
#usedto|3|🕰️|Used to: com'era una volta|used to: قبلاً چطور بود
X|Used to + verbo parla di qualcosa che succedeva spesso, o che era vero, nel passato e adesso non lo è più: I used to smoke (una volta fumavo, adesso no). In italiano usiamo l'imperfetto.|used to + فعل درباره کاری است که قبلاً زیاد اتفاق می‌افتاد یا درست بود و حالا دیگر نیست: I used to smoke (قبلاً سیگار می‌کشیدم، حالا نه).
T|+|used to + verbo|I used to live in Naples.
T|-|didn't use to + verbo|She didn't use to like coffee.
T|?|Did … use to + verbo?|Did you use to play football?
T|c'era|there used to be|There used to be a park here.
!|Con did si scrive use, senza la d: Did you use to…? I didn't use to…|با did می‌نویسیم use، بدون d: Did you use to…? I didn't use to…
Q|When I was a child, I ___ play in the street.|used to;use to;was used to;used|Abitudine passata finita: used to + verbo.|عادت تمام‌شده در گذشته: used to + فعل.
Q|He used to ___ a lot, but he stopped.|smoke;smoking;smoked;smokes|Dopo used to il verbo è base.|بعد از used to فعل ساده می‌آید.
Q|Did you ___ to have long hair?|use;used;using;uses|Nella domanda con did si scrive use (senza -d).|در سؤال با did می‌نویسیم use (بدون d).
Q|I ___ like vegetables, but now I love them.|didn't use to;used not;don't use to;wasn't used to|Negazione: didn't use to.|منفی: didn't use to.
Q|There ___ to be a cinema here.|used;use;was used;uses|Uno stato del passato: there used to be.|حالت گذشته: there used to be.
Q|My grandfather used to ___ (walk) to work.|=walk|Used to + verbo base.|used to + فعل ساده.
#usedto2|3|🌱|Get used to, be used to: abituarsi|get used to و be used to: عادت کردن
X|Be used to vuol dire «essere abituato a», get used to «abituarsi a». Dopo c'è un nome o un verbo in -ing: I'm used to getting up early. Non confonderli con used to + verbo, che parla del passato.|be used to یعنی «عادت داشتن به» و get used to یعنی «عادت کردن به». بعد از آن‌ها اسم یا فعل با ing می‌آید: I'm used to getting up early. با used to + فعل که درباره گذشته است اشتباه نکن.
T|sono abituato|am / is / are used to + -ing|I'm used to driving in the snow.
T|mi sto abituando|am getting used to + -ing|She's getting used to living alone.
T|con un nome|used to + nome|I'm not used to the cold.
T|una volta (passato)|used to + verbo|I used to live in Naples.
!|I used to drive = una volta guidavo. I'm used to driving = sono abituato a guidare.|I used to drive یعنی قبلاً رانندگی می‌کردم. I'm used to driving یعنی به رانندگی عادت دارم.
Q|I'm used to ___ early.|getting up;get up;got up;gets up|Be used to + -ing.|be used to + ing.
Q|She's getting used ___ alone.|to living;to live;living;live|Get used to + -ing.|get used to + ing.
Q|I ___ live in Rome, but I moved.|used to;am used to;get used to;was used|Una volta, adesso no: used to + verbo.|قبلاً، حالا نه: used to + فعل.
Q|He isn't used to ___.|the cold;be cold;cold is;is cold|Used to + nome.|used to + اسم.
Q|Don't worry, you'll ___ used to it.|get;be get;used;getting|Ti abituerai: you'll get used to it.|عادت می‌کنی: you'll get used to it.
Q|We're used to ___ (eat) late.|=eating|Be used to + -ing: eating.|be used to + ing: eating.
#pastperf_cf|3|🧭|Quale è successo prima? Had done o did|کدام اول بود؟ had done یا did
X|In un racconto al passato, il past simple manda avanti la storia e il past perfect torna a quello che era successo prima. When I arrived, she left: sono arrivato, poi è andata via. When I arrived, she had left: non c'era già più.|در تعریف یک داستان، گذشته ساده داستان را جلو می‌برد و گذشته کامل به چیزی برمی‌گردد که قبل‌تر اتفاق افتاده بود. When I arrived, she left: رسیدم، بعد او رفت. When I arrived, she had left: قبلاً رفته بود.
T|uno dopo l'altro|past simple + past simple|When he came in, I stood up.
T|successo prima|had + participio|When he came in, I had finished.
T|il motivo|because + had + participio|I was tired because I had slept badly.
!|Se before o after dicono già l'ordine, basta il past simple: She called me before she left.|اگر before یا after ترتیب را نشان بدهد، گذشته ساده کافی است: She called me before she left.
Q|I was hungry because I ___ lunch.|hadn't had;haven't had;don't have;didn't had|Prima di avere fame: hadn't had.|قبل از گرسنه شدن: hadn't had.
Q|She opened the door and ___ in.|came;had come;has come;comes|Uno dopo l'altro: past simple.|یکی بعد از دیگری: گذشته ساده.
Q|The film ___ when we got there, so we missed the start.|had begun;begins;has begun;begin|Era già cominciato: had begun.|قبلاً شروع شده بود: had begun.
Q|He was happy because he ___ a new job.|had found;has found;finds;find|Prima di essere felice: had found.|قبل از خوشحال شدن: had found.
Q|We had dinner and then we ___ a film.|watched;had watched;have watched;watch|Poi, dopo: past simple.|بعد از آن: گذشته ساده.
Q|When I got home, they had already ___ (eat).|=eaten|Had already + participio: eaten.|had already + اسم مفعول: eaten.
#letmake|3|🫱|Make, let, want: far fare, lasciar fare, volere che|make، let، want: وادار کردن، اجازه دادن، خواستن
X|Make e let vogliono la persona e il verbo senza to: She made me laugh (mi ha fatto ridere), He let me go (mi ha lasciato andare). Want, ask, tell e help vogliono la persona e to + verbo: I want you to come (voglio che tu venga).|بعد از make و let شخص و فعل بدون to می‌آید: She made me laugh (مرا خنداند)، He let me go (گذاشت بروم). بعد از want، ask و tell شخص و to + فعل می‌آید: I want you to come (می‌خواهم بیایی).
T|far fare|make + persona + verbo|This song makes me cry.
T|lasciar fare|let + persona + verbo|My parents let me go out.
T|volere che|want + persona + to + verbo|I want you to listen.
T|chiedere, dire di|ask / tell + persona + to + verbo|She asked me to help her.
!|«Voglio che tu» non si traduce con that: I want you to stay (non «I want that you stay»).|«می‌خواهم که تو» با that ترجمه نمی‌شود: I want you to stay (نه «I want that you stay»).
Q|My mum made me ___ my room.|clean;to clean;cleaning;cleaned|Make + persona + verbo senza to.|make + شخص + فعل بدون to.
Q|I want you ___ happy.|to be;be;are;that you are|Want + persona + to + verbo.|want + شخص + to + فعل.
Q|She doesn't let her kids ___ coffee.|drink;to drink;drinking;drinks|Let + persona + verbo senza to.|let + شخص + فعل بدون to.
Q|He asked me ___ for him.|to wait;wait;waiting;that I wait|Ask + persona + to + verbo.|ask + شخص + to + فعل.
Q|That film ___ me laugh.|made;did;let to;wanted|Far ridere: make, al passato made.|خنداندن: make، گذشته‌اش made.
Q|Please let me ___ (go).|=go|Let me + verbo senza to.|let me + فعل بدون to.
#sosuch|3|😮|So e such: così… che|so و such: آن‌قدر… که
X|So va davanti a un aggettivo da solo: It was so cold. Such va davanti a un nome, anche con l'aggettivo: It was such a cold day. Con that dici la conseguenza: I was so tired that I fell asleep (così stanco che mi sono addormentato).|so قبل از صفت تنها می‌آید: It was so cold. such قبل از اسم می‌آید، حتی اگر صفت هم باشد: It was such a cold day. با that نتیجه را می‌گویی: I was so tired that I fell asleep (آن‌قدر خسته بودم که خوابم برد).
T|aggettivo o avverbio|so + aggettivo|You're so kind!
T|nome singolare|such a / an + aggettivo + nome|It's such a nice house!
T|plurale o non contabile|such + aggettivo + nome|They're such nice people!
T|conseguenza|so / such … that|It was so hot that we swam.
!|Con much e many si usa so: so much noise, so many people.|با much و many از so استفاده می‌شود: so much noise، so many people.
Q|The film was ___ boring that I left.|so;such;such a;too much|Solo aggettivo: so.|فقط صفت: so.
Q|It was ___ beautiful day!|such a;so;so a;such|Aggettivo + nome singolare: such a.|صفت + اسم مفرد: such a.
Q|They're ___ good friends!|such;so;such a;so a|Nome plurale: such.|اسم جمع: such.
Q|I was so tired ___ I went to bed at eight.|that;than;so;because|So … that: la conseguenza.|so … that: نتیجه.
Q|There were ___ many people!|so;such;such a;very|Con many: so.|با many: so.
Q|She's ___ a nice person!|=such|Con a + aggettivo + nome: such.|با a + صفت + اسم: such.
#cond12|3|⚖️|A confronto: if I have o if I had?|مقایسه: if I have یا if I had؟
X|Se una cosa è possibile e può succedere davvero: If I have time, I'll call you (se ho tempo ti chiamo). Se è solo immaginata o improbabile: If I had time, I'd call you (se avessi tempo ti chiamerei, ma non ne ho).|اگر چیزی ممکن است و واقعاً شاید اتفاق بیفتد: If I have time, I'll call you. اگر فقط خیالی یا بعید است: If I had time, I'd call you (اگر وقت داشتم به تو زنگ می‌زدم، ولی ندارم).
T|possibile|If + presente, will + verbo|If it rains, we'll stay in.
T|immaginario|If + past simple, would + verbo|If I were rich, I'd travel.
T|consiglio|If I were you, I'd…|If I were you, I'd wait.
!|Non mescolarli: presente con will, passato con would.|قاطی نکن: حال با will، گذشته با would.
Q|If I see Tom tomorrow, I ___ him.|'ll tell;'d tell;told;tell to|Possibile: presente + will.|ممکن: حال + will.
Q|If I ___ a bird, I'd fly to you.|were;am;will be;be|Immaginario: past simple, were.|خیالی: گذشته، were.
Q|If it ___ tomorrow, we'll stay at home.|rains;rained;will rain;would rain|Può succedere davvero: rains.|واقعاً ممکن است: rains.
Q|I'd buy that house if it ___ cheaper.|were;is;will be;would be|Con would: past, were.|با would: گذشته، were.
Q|What ___ you do if you saw a lion?|would;will;do;did|Immaginario: would.|خیالی: would.
Q|If you don't hurry, we ___ miss the bus.|=will/'ll|Possibile: will.|ممکن: will.
#contrast|3|🔀|Although, despite, however: anche se|although، despite، however: با اینکه
X|Servono a unire due idee in contrasto. Dopo although (anche se) c'è una frase con soggetto e verbo. Dopo despite (nonostante) c'è un nome o un verbo in -ing. However (tuttavia) comincia una frase nuova ed è seguito dalla virgola.|برای وصل کردن دو فکر متضاد به کار می‌روند. بعد از although (با اینکه) جمله با فاعل و فعل می‌آید. بعد از despite (با وجود) اسم یا فعل با ing می‌آید. however (با این حال) جمله تازه‌ای را شروع می‌کند و بعدش ویرگول می‌آید.
T|anche se|although + soggetto + verbo|Although it was late, we went out.
T|nonostante|despite + nome / -ing|Despite the rain, we went out.
T|tuttavia|However, + frase|It's small. However, it's nice.
!|Non si dice «despite of»: despite the cold.|نمی‌گوییم «despite of»: despite the cold.
Q|___ it was cold, he went swimming.|Although;Despite;However;But|C'è soggetto e verbo: although.|فاعل و فعل هست: although.
Q|___ the noise, I slept well.|Despite;Although;However;Because|C'è solo un nome: despite.|فقط اسم هست: despite.
Q|I like this coat. ___, it's too expensive.|However;Although;Despite;So|Frase nuova con la virgola: however.|جمله تازه با ویرگول: however.
Q|Despite ___ tired, she finished the work.|being;she was;was;be|Despite + -ing.|despite + ing.
Q|We went out although it ___.|was raining;the rain;raining;to rain|Although + soggetto + verbo.|although + فاعل + فعل.
Q|___ the traffic, we arrived on time.|=Despite|Davanti a un nome: despite.|قبل از اسم: despite.
#passive_more|3|🧰|Il passivo con altri tempi: has been, will be, can be|مجهول در زمان‌های دیگر: has been، will be، can be
X|Il passivo funziona con tutti i tempi: cambia solo il verbo be. It is done, it was done, it has been done, it will be done, it can be done. Il participio resta sempre uguale.|مجهول در همه زمان‌ها کار می‌کند: فقط فعل be عوض می‌شود. It is done، it was done، it has been done، it will be done، it can be done. اسم مفعول همیشه همان است.
T|è stato fatto|has / have been + participio|My car has been stolen.
T|sarà fatto|will be + participio|The winner will be announced tomorrow.
T|può essere fatto|can be + participio|This can be recycled.
T|deve essere fatto|must be + participio|The form must be signed.
!|Dopo will, can e must c'è sempre be: it will be finished (non «it will finished»).|بعد از will، can و must همیشه be می‌آید: it will be finished (نه «it will finished»).
Q|The road ___ closed since Monday.|has been;is been;has;will|Con since: has been + participio.|با since: has been + اسم مفعول.
Q|The results will ___ tomorrow.|be announced;announced;been announced;announce|Will be + participio.|will be + اسم مفعول.
Q|This water can't ___.|be drunk;drunk;drink;been drunk|Can't be + participio.|can't be + اسم مفعول.
Q|My bike has been ___!|stolen;stole;steal;stealing|Has been + participio: stolen.|has been + اسم مفعول: stolen.
Q|The door must ___ locked at night.|be;been;is;to be|Must be + participio.|must be + اسم مفعول.
Q|The letter has ___ sent.|=been|Has been sent: è stata mandata.|has been sent: فرستاده شده است.
#fewlittle|3|🤏|A few, few, a little, little|a few، few، a little، little
X|Con le cose che si contano: a few (alcuni, qualche) e few (pochi, non abbastanza). Con quelle che non si contano: a little (un po' di) e little (poco). Con a il senso è positivo, senza a è negativo.|برای چیزهای قابل شمارش: a few (چند تا) و few (کم، ناکافی). برای چیزهای غیرقابل شمارش: a little (کمی) و little (خیلی کم). با a معنی مثبت است و بدون a منفی.
T|alcuni|a few + plurale|I have a few friends here.
T|pochi|few + plurale|Few people know this.
T|un po' di|a little + nome|There's a little milk.
T|poco|little + nome|We have little time.
!|Nel parlato, al posto di few e little si dice spesso not many e not much.|در گفتار به جای few و little اغلب می‌گویند not many و not much.
Q|I'll be ready in ___ minutes.|a few;a little;little;much|Minutes si conta: a few.|minutes قابل شمارش است: a few.
Q|There's ___ milk in the fridge, enough for two.|a little;a few;few;many|Milk non si conta: a little.|milk قابل شمارش نیست: a little.
Q|He's lonely. He has ___ friends.|few;little;a little;much|Pochi, senso negativo: few.|کم، معنی منفی: few.
Q|Hurry! We have very ___ time.|little;few;a few;many|Poco, non si conta: little.|کم، غیرقابل شمارش: little.
Q|Can I ask you ___ questions?|a few;a little;little;much|Alcune domande: a few.|چند سؤال: a few.
Q|I speak a ___ Spanish.|=little|Un po' di: a little.|کمی: a little.
#reported|3|🗨️|Riferire cosa ha detto qualcuno: he said that…|نقل حرف دیگران: he said that…
X|Quando racconti cosa ha detto qualcuno, il verbo di solito fa un passo indietro: am → was, live → lived, will → would, can → could, have done → had done. «I'm tired» → She said (that) she was tired.|وقتی حرف کسی را نقل می‌کنی، فعل معمولاً یک قدم به گذشته می‌رود: am → was، live → lived، will → would، can → could، have done → had done. «I'm tired» ← She said (that) she was tired.
T|"I am…"|he said he was…|He said he was busy.
T|"I work…"|she said she worked…|She said she worked there.
T|"I will / can…"|he said he would / could…|He said he would call.
T|"I lost / I have lost…"|she said she had lost…|She said she had lost her keys.
!|Dopo tell c'è sempre la persona, dopo say no: He told me, he said (non «he said me»).|بعد از tell همیشه شخص می‌آید و بعد از say نه: He told me، he said (نه «he said me»).
Q|"I'm hungry." → She said she ___ hungry.|was;is;were;has been|Am/is diventa was.|am/is تبدیل به was می‌شود.
Q|"I will help you." → He said he ___ help me.|would;will;can;did|Will diventa would.|will تبدیل به would می‌شود.
Q|She ___ me that she was leaving.|told;said;asked;spoke|Con la persona (me) si usa tell: told.|با مفعول شخصی (me) از tell استفاده می‌شود.
Q|He ___ that he was tired.|said;told;asked;talked|Senza la persona si usa said.|بدون مفعول شخصی از said استفاده می‌شود.
Q|"I can swim." → He said he ___ swim.|could;can;would can;was|Can diventa could.|can تبدیل به could می‌شود.
Q|"I have finished." → She said she ___ finished.|=had|Have diventa had.|have تبدیل به had می‌شود.
#reported_q|3|❔|Riferire una domanda: she asked me where…|نقل یک سؤال: she asked me where…
X|Quando riferisci una domanda, l'ordine torna quello di una frase normale e il verbo fa un passo indietro: «Where do you live?» → She asked me where I lived. Se la domanda è da sì o no, si usa if: He asked if I was tired.|وقتی سؤالی را نقل می‌کنی، ترتیب کلمه‌ها مثل جمله معمولی می‌شود و فعل یک قدم به گذشته می‌رود: «Where do you live?» ← She asked me where I lived. برای سؤال بله یا خیر if می‌آید: He asked if I was tired.
T|"Where is…?"|asked where … was|He asked where the bank was.
T|"Where do you…?"|asked where I + passato|She asked where I worked.
T|"Do you…?"|asked if I + passato|They asked if I smoked.
T|un ordine|told me to + verbo|She told me to wait.
!|Niente do e niente punto di domanda: He asked what I wanted.|نه do می‌آید و نه علامت سؤال: He asked what I wanted.
Q|"Where do you live?" → She asked me where I ___.|lived;live;did live;do live|Ordine normale e un passo indietro: I lived.|ترتیب معمولی و یک قدم به گذشته: I lived.
Q|"Are you tired?" → He asked me ___ I was tired.|if;that;what;do|Domanda da sì o no: if.|سؤال بله یا خیر: if.
Q|"What time is it?" → She asked what time ___.|it was;was it;is it;did it|Prima il soggetto: it was.|اول فاعل: it was.
Q|"Sit down!" → He told me ___ down.|to sit;sit;sitting;that sit|Un ordine: told me to + verbo.|دستور: told me to + فعل.
Q|"Can you drive?" → They asked if I ___ drive.|could;can;do;am|Can diventa could.|can تبدیل به could می‌شود.
Q|"Do you like jazz?" → He asked ___ I liked jazz.|=if/whether|Domande sì/no indirette: asked if (o whether).|سؤال بله/خیر غیرمستقیم: asked if.
#cf_b1p|3|🧠|Le strutture del B1+ insieme|ساختارهای B1+ با هم
X|Per scegliere, chiediti cosa vuoi dire: com'era una volta (used to), cosa era successo prima (had done), una situazione immaginaria (if + passato, would), le parole di un altro (he said he was) o qualcosa che è stato fatto (has been done).|برای انتخاب بپرس چه می‌خواهی بگویی: قبلاً چطور بود (used to)، چه چیزی قبل‌تر اتفاق افتاده بود (had done)، موقعیتی خیالی (if + گذشته، would)، حرف کس دیگر (he said he was) یا کاری که انجام شده (has been done).
T|com'era una volta|used to + verbo|I used to live here.
T|successo prima|had + participio|She had already left.
T|immaginario|If + past simple, would|If I had wings, I'd fly.
T|parole di un altro|said + passato|He said he was busy.
T|è stato fatto|has been + participio|The car has been sold.
!|Dopo when e as soon as, parlando del futuro, resta il presente: I'll call you when I arrive.|بعد از when و as soon as درباره آینده، زمان حال می‌ماند: I'll call you when I arrive.
Q|If I ___ more money, I'd buy a boat.|had;have;will have;would have|Immaginario: if + passato.|خیالی: if + گذشته.
Q|She said she ___ come, but she didn't.|would;will;can;is|Parole riferite: will diventa would.|نقل قول: will تبدیل به would می‌شود.
Q|I ___ play tennis, but now I prefer yoga.|used to;am used to;use to;was used|Una volta, adesso no: used to.|قبلاً، حالا نه: used to.
Q|When we got to the cinema, the film ___.|had started;has started;starts;start|Era successo prima: had started.|قبلاً اتفاق افتاده بود: had started.
Q|The match has been ___.|cancelled;cancel;cancelling;to cancel|Has been + participio.|has been + اسم مفعول.
Q|I'll text you as soon as I ___ (get) there.|=get|As soon as + presente.|as soon as + حال ساده.
`;
const GRAMMAR = [];
GRAMMAR_SRC.trim().split('\n').forEach(line => {
  const [k, ...f] = line.split('|');
  if (k[0] === '#') return GRAMMAR.push({ id: k.slice(1), lv: +f[0], icon: f[1], it: f[2], fa: f[3], x: null, tip: null, tb: [], qs: [] });
  const g = GRAMMAR[GRAMMAR.length - 1];
  if (k === 'X') g.x = { it: f[0], fa: f[1] };
  else if (k === 'U') (g.uses = g.uses || []).push({ it: f[0], fa: f[1], en: f[2], tit: f[3], tfa: f[4] });
  else if (k === 'K') g.keys = f[0];
  else if (k === '!') g.tip = { it: f[0], fa: f[1] };
  else if (k === 'T') g.tb.push(f);
  else if (k === 'Q') g.qs.push({ q: f[0], opts: f[1][0] === '=' ? null : f[1].split(';'), ans: f[1][0] === '=' ? f[1].slice(1).split('/') : null, why: { it: f[2], fa: f[3] } });
});
// traduzione delle frasi d'esempio delle tabelle (inglese|italiano|farsi|spagnolo|francese): si vede dopo aver costruito la frase
const TB_TX = new Map(), TB_TX_SRC = `
I am happy.|Sono felice.|من خوشحالم.|Estoy feliz.|Je suis content(e).
We are fine.|Stiamo bene.|ما خوبیم.|Estamos bien.|Nous allons bien.
She is sad.|Lei è triste.|او غمگین است.|Ella está triste.|Elle est triste.
We work in Spain.|Lavoriamo in Spagna.|ما در اسپانیا کار می‌کنیم.|Trabajamos en España.|Nous travaillons en Espagne.
She works in Spain.|Lei lavora in Spagna.|او در اسپانیا کار می‌کند.|Ella trabaja en España.|Elle travaille en Espagne.
He studies in Rome.|Lui studia a Roma.|او در رم درس می‌خواند.|Él estudia en Roma.|Il étudie à Rome.
She can play football.|Lei sa giocare a calcio.|او می‌تواند فوتبال بازی کند.|Ella sabe jugar al fútbol.|Elle sait jouer au football.
There is a garden.|C'è un giardino.|یک باغ هست.|Hay un jardín.|Il y a un jardin.
There are three rooms.|Ci sono tre stanze.|سه اتاق هست.|Hay tres habitaciones.|Il y a trois pièces.
There is an orange wall.|C'è un muro arancione.|یک دیوار نارنجی هست.|Hay una pared naranja.|Il y a un mur orange.
I'm working now.|Adesso sto lavorando.|من الان دارم کار می‌کنم.|Ahora estoy trabajando.|Je suis en train de travailler.
They are sitting on the sofa.|Sono seduti sul divano.|آن‌ها روی مبل نشسته‌اند.|Están sentados en el sofá.|Ils sont assis sur le canapé.
She is wearing a hat.|Lei porta un cappello.|او کلاه به سر دارد.|Ella lleva un sombrero.|Elle porte un chapeau.
I was tired yesterday.|Ieri ero stanco.|دیروز خسته بودم.|Ayer estaba cansado.|Hier, j'étais fatigué.
We were at home last night.|Ieri sera eravamo a casa.|دیشب خانه بودیم.|Anoche estábamos en casa.|Hier soir, nous étions à la maison.
There were ten people.|C'erano dieci persone.|ده نفر بودند.|Había diez personas.|Il y avait dix personnes.
She worked yesterday.|Ieri lei ha lavorato.|او دیروز کار کرد.|Ella trabajó ayer.|Elle a travaillé hier.
We lived in Rome.|Abitavamo a Roma.|ما در رم زندگی می‌کردیم.|Vivíamos en Roma.|Nous habitions à Rome.
He studied English.|Lui ha studiato inglese.|او انگلیسی خواند.|Él estudió inglés.|Il a étudié l'anglais.
The car stopped.|La macchina si è fermata.|ماشین ایستاد.|El coche se paró.|La voiture s'est arrêtée.
I'm going to study tonight.|Stasera studierò.|امشب می‌خواهم درس بخوانم.|Esta noche voy a estudiar.|Ce soir, je vais étudier.
They're going to buy a house.|Compreranno una casa.|آن‌ها می‌خواهند یک خانه بخرند.|Van a comprar una casa.|Ils vont acheter une maison.
She's going to call you later.|Lei ti chiamerà più tardi.|او بعداً به تو زنگ می‌زند.|Ella te va a llamar más tarde.|Elle va t'appeler plus tard.
There are some eggs.|Ci sono delle uova.|چند تا تخم‌مرغ هست.|Hay algunos huevos.|Il y a des œufs.
There isn't any milk.|Non c'è latte.|هیچ شیری نیست.|No hay leche.|Il n'y a pas de lait.
Are there any apples?|Ci sono delle mele?|سیب هست؟|¿Hay manzanas?|Est-ce qu'il y a des pommes ?
She has visited ten countries.|Lei ha visitato dieci paesi.|او از ده کشور دیدن کرده است.|Ella ha visitado diez países.|Elle a visité dix pays.
I haven't seen this film.|Non ho visto questo film.|من این فیلم را ندیده‌ام.|No he visto esta película.|Je n'ai pas vu ce film.
Have you ever been to Iran?|Sei mai stato in Iran?|تا حالا ایران رفته‌ای؟|¿Has estado alguna vez en Irán?|Es-tu déjà allé en Iran ?
I've lived here for two years.|Abito qui da due anni.|دو سال است که اینجا زندگی می‌کنم.|Vivo aquí desde hace dos años.|J'habite ici depuis deux ans.
She's been ill since Monday.|Lei è malata da lunedì.|او از دوشنبه مریض است.|Ella está enferma desde el lunes.|Elle est malade depuis lundi.
How long have you known him?|Da quanto tempo lo conosci?|چند وقت است که او را می‌شناسی؟|¿Cuánto hace que lo conoces?|Depuis combien de temps le connais-tu ?
I was sleeping at midnight.|A mezzanotte stavo dormendo.|نیمه‌شب خواب بودم.|A medianoche estaba durmiendo.|À minuit, je dormais.
She wasn't listening.|Lei non stava ascoltando.|او گوش نمی‌داد.|Ella no estaba escuchando.|Elle n'écoutait pas.
What were you doing at nine?|Cosa stavi facendo alle nove?|ساعت نه داشتی چه کار می‌کردی؟|¿Qué estabas haciendo a las nueve?|Que faisais-tu à neuf heures ?
I'll open the door!|Apro io la porta!|من در را باز می‌کنم!|¡Yo abro la puerta!|Je vais ouvrir la porte !
I'm going to learn the guitar.|Imparerò a suonare la chitarra.|می‌خواهم گیتار یاد بگیرم.|Voy a aprender a tocar la guitarra.|Je vais apprendre la guitare.
She's seeing the dentist on Monday.|Lunedì lei va dal dentista.|او دوشنبه پیش دندان‌پزشک می‌رود.|El lunes ella va al dentista.|Lundi, elle va chez le dentiste.
If you study, you'll pass.|Se studi, passerai l'esame.|اگر درس بخوانی، قبول می‌شوی.|Si estudias, aprobarás.|Si tu étudies, tu réussiras.
If we don't hurry, we'll miss the train.|Se non ci sbrighiamo, perderemo il treno.|اگر عجله نکنیم، به قطار نمی‌رسیم.|Si no nos damos prisa, perderemos el tren.|Si nous ne nous dépêchons pas, nous raterons le train.
What will you do if it rains?|Cosa farai se piove?|اگر باران ببارد چه کار می‌کنی؟|¿Qué harás si llueve?|Que feras-tu s'il pleut ?
You mustn't smoke here.|Qui è vietato fumare.|اینجا نباید سیگار بکشی.|Aquí no se puede fumar.|Il est interdit de fumer ici.
She has to get up early.|Lei deve alzarsi presto.|او باید زود بیدار شود.|Ella tiene que levantarse temprano.|Elle doit se lever tôt.
You don't have to come.|Non sei obbligato a venire.|مجبور نیستی بیایی.|No tienes que venir.|Tu n'es pas obligé de venir.
Do you have to work today?|Oggi devi lavorare?|امروز باید کار کنی؟|¿Tienes que trabajar hoy?|Dois-tu travailler aujourd'hui ?
She had already left when I called.|Quando ho chiamato, lei era già andata via.|وقتی زنگ زدم، او قبلاً رفته بود.|Ella ya se había ido cuando llamé.|Elle était déjà partie quand j'ai appelé.
I hadn't eaten before the meeting.|Non avevo mangiato prima della riunione.|قبل از جلسه غذا نخورده بودم.|No había comido antes de la reunión.|Je n'avais pas mangé avant la réunion.
Had you met him before?|L'avevi già incontrato prima?|قبلاً او را دیده بودی؟|¿Lo habías conocido antes?|L'avais-tu déjà rencontré avant ?
If I won the lottery, I'd buy a house.|Se vincessi alla lotteria, comprerei una casa.|اگر در لاتاری برنده می‌شدم، یک خانه می‌خریدم.|Si ganara la lotería, compraría una casa.|Si je gagnais à la loterie, j'achèterais une maison.
If I lived there, I wouldn't need a car.|Se abitassi lì, non avrei bisogno della macchina.|اگر آنجا زندگی می‌کردم، به ماشین نیاز نداشتم.|Si viviera allí, no necesitaría coche.|Si j'habitais là-bas, je n'aurais pas besoin de voiture.
What would you do if you were rich?|Cosa faresti se fossi ricco?|اگر پولدار بودی چه کار می‌کردی؟|¿Qué harías si fueras rico?|Que ferais-tu si tu étais riche ?
These shoes are made in Italy.|Queste scarpe sono fatte in Italia.|این کفش‌ها در ایتالیا ساخته می‌شوند.|Estos zapatos se fabrican en Italia.|Ces chaussures sont fabriquées en Italie.
Meat isn't sold here.|Qui non si vende carne.|اینجا گوشت فروخته نمی‌شود.|Aquí no se vende carne.|On ne vend pas de viande ici.
Where is it made?|Dove viene prodotto?|کجا ساخته می‌شود؟|¿Dónde se fabrica?|Où est-ce fabriqué ?
The office is cleaned by Tom.|L'ufficio viene pulito da Tom.|دفتر را تام تمیز می‌کند.|La oficina la limpia Tom.|Le bureau est nettoyé par Tom.
I've been learning English for two years.|Studio inglese da due anni.|دو سال است که دارم انگلیسی یاد می‌گیرم.|Llevo dos años aprendiendo inglés.|J'apprends l'anglais depuis deux ans.
She hasn't been feeling well.|Ultimamente lei non si sente bene.|او این روزها حالش خوب نیست.|Últimamente ella no se encuentra bien.|Elle ne se sent pas bien ces derniers temps.
How long have you been waiting?|Da quanto tempo aspetti?|چند وقت است که منتظری؟|¿Cuánto tiempo llevas esperando?|Depuis combien de temps attends-tu ?
At nine tomorrow I'll be working.|Domani alle nove starò lavorando.|فردا ساعت نه مشغول کار خواهم بود.|Mañana a las nueve estaré trabajando.|Demain à neuf heures, je serai en train de travailler.
By 2030 she'll have graduated.|Entro il 2030 lei si sarà laureata.|او تا سال ۲۰۳۰ فارغ‌التحصیل شده است.|Para 2030 ella se habrá graduado.|D'ici 2030, elle aura obtenu son diplôme.
Will you have finished by Friday?|Avrai finito entro venerdì?|تا جمعه تمام کرده‌ای؟|¿Habrás terminado para el viernes?|Auras-tu fini d'ici vendredi ?
If I'd known, I would have come.|Se l'avessi saputo, sarei venuto.|اگر می‌دانستم، می‌آمدم.|Si lo hubiera sabido, habría venido.|Si j'avais su, je serais venu.
If it hadn't rained, we wouldn't have stayed in.|Se non avesse piovuto, non saremmo rimasti in casa.|اگر باران نباریده بود، خانه نمی‌ماندیم.|Si no hubiera llovido, no nos habríamos quedado en casa.|S'il n'avait pas plu, nous ne serions pas restés à la maison.
What would you have done if you'd lost?|Cosa avresti fatto se avessi perso?|اگر باخته بودی چه کار می‌کردی؟|¿Qué habrías hecho si hubieras perdido?|Qu'aurais-tu fait si tu avais perdu ?
I wish I lived by the sea.|Vorrei tanto vivere vicino al mare.|کاش کنار دریا زندگی می‌کردم.|Ojalá viviera junto al mar.|J'aimerais tant habiter au bord de la mer.
I wish I hadn't said that.|Vorrei non averlo detto.|کاش آن حرف را نزده بودم.|Ojalá no hubiera dicho eso.|Je regrette d'avoir dit ça.
I wish you would stop shouting.|Vorrei che smettessi di urlare.|کاش دیگر داد نمی‌زدی.|Ojalá dejaras de gritar.|J'aimerais que tu arrêtes de crier.
He must be tired.|Lui dev'essere stanco.|او حتماً خسته است.|Él debe de estar cansado.|Il doit être fatigué.
They can't have seen us.|Non possono averci visto.|امکان ندارد ما را دیده باشند.|No pueden habernos visto.|Ils n'ont pas pu nous voir.
She might have missed the bus.|Forse lei ha perso l'autobus.|شاید او به اتوبوس نرسیده باشد.|Puede que ella haya perdido el autobús.|Elle a peut-être raté le bus.
They had been driving for hours.|Guidavano da ore.|ساعت‌ها بود که رانندگی می‌کردند.|Llevaban horas conduciendo.|Ils conduisaient depuis des heures.
He hadn't been sleeping well.|In quel periodo lui non dormiva bene.|او مدتی بود که خوب نمی‌خوابید.|Él llevaba un tiempo sin dormir bien.|Il ne dormait pas bien depuis un moment.
How long had you been living there?|Da quanto tempo abitavi lì?|چند وقت بود که آنجا زندگی می‌کردی؟|¿Cuánto tiempo llevabas viviendo allí?|Depuis combien de temps habitais-tu là-bas ?
If I'd slept, I wouldn't be tired now.|Se avessi dormito, adesso non sarei stanco.|اگر خوابیده بودم، الان خسته نبودم.|Si hubiera dormido, ahora no estaría cansado.|Si j'avais dormi, je ne serais pas fatigué maintenant.
If she were braver, she'd have said yes.|Se lei fosse più coraggiosa, avrebbe detto di sì.|اگر او شجاع‌تر بود، بله گفته بود.|Si ella fuera más valiente, habría dicho que sí.|Si elle était plus courageuse, elle aurait dit oui.
Not only did he lie, he also stole.|Non solo ha mentito, ha anche rubato.|او نه تنها دروغ گفت، بلکه دزدی هم کرد.|No solo mintió, también robó.|Non seulement il a menti, mais il a aussi volé.
Rarely do we eat out.|Raramente mangiamo fuori.|به‌ندرت بیرون غذا می‌خوریم.|Rara vez comemos fuera.|Nous mangeons rarement au restaurant.
No sooner had I sat down than it rang.|Mi ero appena seduto che è squillato.|تازه نشسته بودم که زنگ خورد.|Apenas me había sentado cuando sonó.|À peine m'étais-je assis que ça a sonné.
You'd better take an umbrella.|Faresti meglio a prendere un ombrello.|بهتر است یک چتر برداری.|Más vale que lleves un paraguas.|Tu ferais mieux de prendre un parapluie.
I'd rather you came tomorrow.|Preferirei che tu venissi domani.|ترجیح می‌دهم فردا بیایی.|Preferiría que vinieras mañana.|Je préférerais que tu viennes demain.
It's time you went to bed.|È ora che tu vada a letto.|وقتش است که بروی بخوابی.|Ya es hora de que te vayas a la cama.|Il est temps que tu ailles au lit.
Should you have questions, call us.|Se doveste avere domande, chiamateci.|اگر سؤالی داشتید، با ما تماس بگیرید.|Si tiene alguna pregunta, llámenos.|Si vous avez des questions, appelez-nous.
Were I rich, I'd travel the world.|Se fossi ricco, girerei il mondo.|اگر پولدار بودم، دور دنیا سفر می‌کردم.|Si fuera rico, viajaría por el mundo.|Si j'étais riche, je parcourrais le monde.
Had we left earlier, we'd have arrived.|Se fossimo partiti prima, saremmo arrivati.|اگر زودتر راه افتاده بودیم، رسیده بودیم.|Si hubiéramos salido antes, habríamos llegado.|Si nous étions partis plus tôt, nous serions arrivés.
It was my brother who broke it.|È stato mio fratello a romperlo.|برادرم بود که آن را شکست.|Fue mi hermano quien lo rompió.|C'est mon frère qui l'a cassé.
What I love is the silence.|Quello che amo è il silenzio.|چیزی که دوست دارم سکوت است.|Lo que me encanta es el silencio.|Ce que j'aime, c'est le silence.
All I need is some sleep.|Ho solo bisogno di dormire un po'.|تنها چیزی که لازم دارم کمی خواب است.|Lo único que necesito es dormir un poco.|Tout ce qu'il me faut, c'est un peu de sommeil.
It is believed that the painting is fake.|Si ritiene che il quadro sia falso.|عقیده بر این است که این تابلو تقلبی است.|Se cree que el cuadro es falso.|On pense que le tableau est un faux.
The painting is believed to be fake.|Il quadro è ritenuto falso.|تصور می‌شود این تابلو تقلبی باشد.|Se considera que el cuadro es falso.|Le tableau est considéré comme un faux.
He is thought to have left the country.|Si pensa che lui abbia lasciato il paese.|گمان می‌رود او کشور را ترک کرده باشد.|Se cree que él ha salido del país.|On pense qu'il a quitté le pays.
Feeling tired, she went to bed.|Sentendosi stanca, lei andò a letto.|چون احساس خستگی می‌کرد، رفت بخوابد.|Como se sentía cansada, se fue a la cama.|Se sentant fatiguée, elle est allée se coucher.
Having eaten, we left.|Dopo aver mangiato, siamo andati via.|بعد از غذا خوردن، رفتیم.|Después de comer, nos fuimos.|Après avoir mangé, nous sommes partis.
Built in 1900, the house needs repairs.|Costruita nel 1900, la casa ha bisogno di lavori.|این خانه که در سال ۱۹۰۰ ساخته شده، به تعمیر نیاز دارد.|Construida en 1900, la casa necesita reparaciones.|Construite en 1900, la maison a besoin de travaux.
This is my bag.|Questa è la mia borsa.|این کیف من است.|Este es mi bolso.|C'est mon sac.
Her phone is nice.|Il telefono di lei è bello.|گوشی او قشنگ است.|El teléfono de ella es bonito.|Son téléphone (à elle) est joli.
Their baby is beautiful.|Il loro bambino è bellissimo.|بچه‌ی آن‌ها خوشگل است.|Su bebé es precioso.|Leur bébé est magnifique.
This is Anna's key.|Questa è la chiave di Anna.|این کلید آنا است.|Esta es la llave de Anna.|C'est la clé d'Anna.
I have two sons.|Ho due figli maschi.|من دو پسر دارم.|Tengo dos hijos varones.|J'ai deux fils.
She has a brother.|Lei ha un fratello.|او یک برادر دارد.|Ella tiene un hermano.|Elle a un frère.
I have two pens.|Ho due penne.|من دو خودکار دارم.|Tengo dos bolígrafos.|J'ai deux stylos.
We have three boxes.|Abbiamo tre scatole.|ما سه جعبه داریم.|Tenemos tres cajas.|Nous avons trois boîtes.
The children are happy.|I bambini sono felici.|بچه‌ها خوشحال‌اند.|Los niños están felices.|Les enfants sont heureux.
These glasses are beautiful.|Questi bicchieri sono belli.|این لیوان‌ها قشنگ‌اند.|Estos vasos son bonitos.|Ces verres sont beaux.
Those bottles are green.|Quelle bottiglie sono verdi.|آن بطری‌ها سبزند.|Esas botellas son verdes.|Ces bouteilles-là sont vertes.
Where is your teacher?|Dov'è il tuo insegnante?|معلمت کجاست؟|¿Dónde está tu profesor?|Où est ton professeur ?
What do you do?|Che lavoro fai?|شغلت چیست؟|¿A qué te dedicas?|Que fais-tu dans la vie ?
How many hours do you work?|Quante ore lavori?|چند ساعت کار می‌کنی؟|¿Cuántas horas trabajas?|Combien d'heures travailles-tu ?
The keys are on the table.|Le chiavi sono sul tavolo.|کلیدها روی میز هستند.|Las llaves están en la mesa.|Les clés sont sur la table.
The chair is next to the desk.|La sedia è accanto alla scrivania.|صندلی کنار میز تحریر است.|La silla está al lado del escritorio.|La chaise est à côté du bureau.
I'm at home now.|Adesso sono a casa.|من الان خانه‌ام.|Ahora estoy en casa.|Je suis à la maison maintenant.
Come home at six.|Vieni a casa alle sei.|ساعت شش بیا خانه.|Ven a casa a las seis.|Rentre à la maison à six heures.
Don't go to bed!|Non andare a letto!|نرو بخوابی!|¡No te vayas a la cama!|Ne va pas au lit !
Let's go out!|Usciamo!|بیا برویم بیرون!|¡Salgamos!|Sortons !
I usually get up at seven.|Di solito mi alzo alle sette.|من معمولاً ساعت هفت بیدار می‌شوم.|Normalmente me levanto a las siete.|D'habitude, je me lève à sept heures.
He is never at home.|Lui non è mai a casa.|او هیچ‌وقت خانه نیست.|Él nunca está en casa.|Il n'est jamais à la maison.
Are you always busy?|Sei sempre occupato?|همیشه سرت شلوغ است؟|¿Siempre estás ocupado?|Es-tu toujours occupé ?
I get up at nine.|Mi alzo alle nove.|من ساعت نه بیدار می‌شوم.|Me levanto a las nueve.|Je me lève à neuf heures.
I work on Mondays.|Il lunedì lavoro.|من دوشنبه‌ها کار می‌کنم.|Trabajo los lunes.|Je travaille le lundi.
My birthday is in August.|Il mio compleanno è ad agosto.|تولد من در ماه اوت است.|Mi cumpleaños es en agosto.|Mon anniversaire est en août.
She is taller than you.|Lei è più alta di te.|او از تو قدبلندتر است.|Ella es más alta que tú.|Elle est plus grande que toi.
Rome is bigger than Milan.|Roma è più grande di Milano.|رم از میلان بزرگ‌تر است.|Roma es más grande que Milán.|Rome est plus grande que Milan.
My street is noisier than your street.|La mia strada è più rumorosa della tua.|خیابان من از خیابان تو پرسروصداتر است.|Mi calle es más ruidosa que la tuya.|Ma rue est plus bruyante que la tienne.
She loves him.|Lei ama lui.|او آن مرد را دوست دارد.|Ella lo ama.|Elle l'aime.
He loves me.|Lui ama me.|او مرا دوست دارد.|Él me ama.|Il m'aime.
My sister lives with us.|Mia sorella vive con noi.|خواهرم با ما زندگی می‌کند.|Mi hermana vive con nosotros.|Ma sœur vit avec nous.
This coffee is too hot.|Questo caffè è troppo caldo.|این قهوه بیش از حد داغ است.|Este café está demasiado caliente.|Ce café est trop chaud.
He isn't tall enough.|Lui non è abbastanza alto.|او به اندازه‌ی کافی قدبلند نیست.|Él no es lo bastante alto.|Il n'est pas assez grand.
We don't have enough chairs.|Non abbiamo abbastanza sedie.|به اندازه‌ی کافی صندلی نداریم.|No tenemos suficientes sillas.|Nous n'avons pas assez de chaises.
There are too many cars.|Ci sono troppe macchine.|ماشین بیش از حد زیاد است.|Hay demasiados coches.|Il y a trop de voitures.
She's the woman who helped me.|È la donna che mi ha aiutato.|او زنی است که به من کمک کرد.|Es la mujer que me ayudó.|C'est la femme qui m'a aidé.
This is the phone which I bought.|Questo è il telefono che ho comprato.|این گوشی‌ای است که خریدم.|Este es el teléfono que compré.|C'est le téléphone que j'ai acheté.
The film we saw was great.|Il film che abbiamo visto era bellissimo.|فیلمی که دیدیم عالی بود.|La película que vimos fue genial.|Le film que nous avons vu était génial.
We decided to stay at home.|Abbiamo deciso di restare a casa.|تصمیم گرفتیم خانه بمانیم.|Decidimos quedarnos en casa.|Nous avons décidé de rester à la maison.
He went out to buy milk.|Lui è uscito a comprare il latte.|او بیرون رفت تا شیر بخرد.|Él salió a comprar leche.|Il est sorti acheter du lait.
She promised not to be late.|Lei ha promesso di non fare tardi.|او قول داد دیر نکند.|Ella prometió no llegar tarde.|Elle a promis de ne pas être en retard.
He told me to wait.|Lui mi ha detto di aspettare.|او به من گفت صبر کنم.|Él me dijo que esperara.|Il m'a dit d'attendre.
You're Italian, aren't you?|Sei italiano, vero?|تو ایتالیایی هستی، مگر نه؟|Eres italiano, ¿verdad?|Tu es italien, n'est-ce pas ?
She can't swim, can she?|Lei non sa nuotare, vero?|او شنا بلد نیست، نه؟|Ella no sabe nadar, ¿verdad?|Elle ne sait pas nager, si ?
You live here, don't you?|Abiti qui, vero?|تو اینجا زندگی می‌کنی، مگر نه؟|Vives aquí, ¿verdad?|Tu habites ici, n'est-ce pas ?
We have the car washed every month.|Facciamo lavare la macchina ogni mese.|هر ماه ماشین را می‌دهیم بشویند.|Llevamos el coche a lavar todos los meses.|Nous faisons laver la voiture chaque mois.
I had my phone repaired yesterday.|Ieri ho fatto riparare il telefono.|دیروز گوشی‌ام را دادم تعمیر کنند.|Ayer me arreglaron el teléfono.|Hier, j'ai fait réparer mon téléphone.
You should get your eyes tested.|Dovresti farti controllare la vista.|باید بدهی چشم‌هایت را معاینه کنند.|Deberías hacerte revisar la vista.|Tu devrais te faire contrôler la vue.
I'd like a coffee, please.|Vorrei un caffè, per favore.|یک قهوه می‌خواستم، لطفاً.|Quisiera un café, por favor.|Je voudrais un café, s'il vous plaît.
I'd like to eat, please.|Vorrei mangiare, per favore.|می‌خواستم غذا بخورم، لطفاً.|Quisiera comer, por favor.|Je voudrais manger, s'il vous plaît.
Would you like a tea?|Vuoi un tè?|چای میل داری؟|¿Quieres un té?|Voudrais-tu un thé ?
Could I have the bread, please?|Potrei avere il pane, per favore?|می‌شود نان را به من بدهید، لطفاً؟|¿Me puede dar el pan, por favor?|Puis-je avoir le pain, s'il vous plaît ?
What is your name?|Come ti chiami?|اسمت چیست؟|¿Cómo te llamas?|Comment t'appelles-tu ?
Who is that girl?|Chi è quella ragazza?|آن دختر کیست؟|¿Quién es esa chica?|Qui est cette fille ?
Where are my keys?|Dove sono le mie chiavi?|کلیدهایم کجا هستند؟|¿Dónde están mis llaves?|Où sont mes clés ?
Why are they happy?|Perché sono felici?|چرا خوشحال‌اند؟|¿Por qué están felices?|Pourquoi sont-ils heureux ?
How is your friend?|Come sta il tuo amico?|دوستت چطور است؟|¿Cómo está tu amigo?|Comment va ton ami ?
I'm not sad.|Non sono triste.|من غمگین نیستم.|No estoy triste.|Je ne suis pas triste.
They aren't happy.|Loro non sono felici.|آن‌ها خوشحال نیستند.|Ellos no están felices.|Ils ne sont pas heureux.
The baby isn't cold.|Il bambino non ha freddo.|بچه سردش نیست.|El bebé no tiene frío.|Le bébé n'a pas froid.
Are you happy?|Sei felice?|خوشحالی؟|¿Estás feliz?|Es-tu heureux ?
Yes, she is.|Sì (lei).|بله، هست.|Sí (ella).|Oui (elle).
No, they aren't.|No (loro).|نه، نیستند.|No (ellos).|Non (ils / elles).
I don't want this.|Non voglio questo.|من این را نمی‌خواهم.|No quiero esto.|Je ne veux pas ça.
He doesn't need it.|Lui non ne ha bisogno.|او به آن نیاز ندارد.|Él no lo necesita.|Il n'en a pas besoin.
Do you study English?|Studi inglese?|انگلیسی می‌خوانی؟|¿Estudias inglés?|Étudies-tu l'anglais ?
Does she live in Rome?|Lei abita a Roma?|او در رم زندگی می‌کند؟|¿Ella vive en Roma?|Habite-t-elle à Rome ?
Yes, I do.|Sì (io).|بله (من).|Sí (yo).|Oui (moi).
No, he doesn't.|No (lui).|نه (او).|No (él).|Non (lui).
Are you a student?|Sei uno studente?|دانشجو هستی؟|¿Eres estudiante?|Es-tu étudiant ?
She isn't my teacher.|Lei non è la mia insegnante.|او معلم من نیست.|Ella no es mi profesora.|Elle n'est pas ma professeure.
She doesn't work in Rome.|Lei non lavora a Roma.|او در رم کار نمی‌کند.|Ella no trabaja en Roma.|Elle ne travaille pas à Rome.
We don't have time.|Non abbiamo tempo.|ما وقت نداریم.|No tenemos tiempo.|Nous n'avons pas le temps.
Do you have a pen?|Hai una penna?|خودکار داری؟|¿Tienes un bolígrafo?|As-tu un stylo ?
How many children do you have?|Quanti figli hai?|چند تا بچه داری؟|¿Cuántos hijos tienes?|Combien d'enfants as-tu ?
There aren't any chairs.|Non ci sono sedie.|هیچ صندلی‌ای نیست.|No hay sillas.|Il n'y a pas de chaises.
Is there a shower?|C'è una doccia?|دوش هست؟|¿Hay una ducha?|Y a-t-il une douche ?
How many beds are there?|Quanti letti ci sono?|چند تا تخت هست؟|¿Cuántas camas hay?|Combien de lits y a-t-il ?
Yes, there is.|Sì, c'è.|بله، هست.|Sí, hay.|Oui, il y en a.
I can't ski today.|Oggi non posso sciare.|امروز نمی‌توانم اسکی کنم.|Hoy no puedo esquiar.|Je ne peux pas skier aujourd'hui.
Can you play football?|Sai giocare a calcio?|می‌توانی فوتبال بازی کنی؟|¿Sabes jugar al fútbol?|Sais-tu jouer au football ?
Yes, I can.|Sì, so farlo.|بله، می‌توانم.|Sí, sé hacerlo.|Oui, je sais le faire.
No, he can't.|No, lui non sa farlo.|نه، او نمی‌تواند.|No, él no sabe hacerlo.|Non, il ne sait pas le faire.
How often do you cook?|Ogni quanto cucini?|هر چند وقت یک بار آشپزی می‌کنی؟|¿Con qué frecuencia cocinas?|Tu cuisines tous les combien ?
I cook twice a week.|Cucino due volte alla settimana.|هفته‌ای دو بار آشپزی می‌کنم.|Cocino dos veces por semana.|Je cuisine deux fois par semaine.
She gets up early every day.|Lei si alza presto ogni giorno.|او هر روز زود بیدار می‌شود.|Ella se levanta temprano todos los días.|Elle se lève tôt tous les jours.
I'm not watching TV.|Non sto guardando la TV.|من تلویزیون نگاه نمی‌کنم.|No estoy viendo la tele.|Je ne suis pas en train de regarder la télé.
We aren't working today.|Oggi non lavoriamo.|ما امروز کار نمی‌کنیم.|Hoy no trabajamos.|Nous ne travaillons pas aujourd'hui.
He isn't wearing a coat.|Lui non indossa il cappotto.|او پالتو نپوشیده است.|Él no lleva abrigo.|Il ne porte pas de manteau.
Is she sleeping?|Lei sta dormendo?|او خواب است؟|¿Ella está durmiendo?|Est-ce qu'elle dort ?
What are you doing?|Cosa stai facendo?|داری چه کار می‌کنی؟|¿Qué estás haciendo?|Qu'est-ce que tu fais ?
Yes, they are.|Sì (loro).|بله (آن‌ها).|Sí (ellos).|Oui (ils / elles).
No, she isn't.|No (lei).|نه (او).|No (ella).|Non (elle).
She usually drinks tea.|Di solito lei beve tè.|او معمولاً چای می‌نوشد.|Ella normalmente bebe té.|D'habitude, elle boit du thé.
Now she is drinking coffee.|Adesso lei sta bevendo un caffè.|او الان دارد قهوه می‌نوشد.|Ahora ella está bebiendo café.|Maintenant, elle boit du café.
I want a coffee now.|Adesso voglio un caffè.|الان یک قهوه می‌خواهم.|Ahora quiero un café.|Je veux un café maintenant.
I have a few friends.|Ho alcuni amici.|من چند دوست دارم.|Tengo algunos amigos.|J'ai quelques amis.
I don't have much time.|Non ho molto tempo.|وقت زیادی ندارم.|No tengo mucho tiempo.|Je n'ai pas beaucoup de temps.
How much milk do you want?|Quanto latte vuoi?|چقدر شیر می‌خواهی؟|¿Cuánta leche quieres?|Combien de lait veux-tu ?
She has a lot of money.|Lei ha molti soldi.|او پول زیادی دارد.|Ella tiene mucho dinero.|Elle a beaucoup d'argent.
They weren't at school.|Loro non erano a scuola.|آن‌ها مدرسه نبودند.|Ellos no estaban en la escuela.|Ils n'étaient pas à l'école.
Were you at the party?|Eri alla festa?|در مهمانی بودی؟|¿Estabas en la fiesta?|Étais-tu à la fête ?
Yes, she was.|Sì (lei, al passato).|بله، بود.|Sí (ella, en pasado).|Oui (elle, au passé).
No, we weren't.|No (noi, al passato).|نه، نبودیم.|No (nosotros, en pasado).|Non (nous, au passé).
We went to Spain last year.|L'anno scorso siamo andati in Spagna.|پارسال به اسپانیا رفتیم.|El año pasado fuimos a España.|L'année dernière, nous sommes allés en Espagne.
She made a cake yesterday.|Ieri lei ha fatto una torta.|او دیروز کیک درست کرد.|Ayer ella hizo una tarta.|Hier, elle a fait un gâteau.
He gave me his number.|Lui mi ha dato il suo numero.|او شماره‌اش را به من داد.|Él me dio su número.|Il m'a donné son numéro.
I bought a new shirt.|Ho comprato una camicia nuova.|یک پیراهن نو خریدم.|Compré una camisa nueva.|J'ai acheté une nouvelle chemise.
They left at nine.|Sono partiti alle nove.|آن‌ها ساعت نه رفتند.|Se fueron a las nueve.|Ils sont partis à neuf heures.
She didn't travel last year.|L'anno scorso lei non ha viaggiato.|او پارسال سفر نکرد.|Ella no viajó el año pasado.|Elle n'a pas voyagé l'année dernière.
We didn't go by plane.|Non siamo andati in aereo.|با هواپیما نرفتیم.|No fuimos en avión.|Nous n'y sommes pas allés en avion.
The hotel wasn't cheap.|L'hotel non era economico.|هتل ارزان نبود.|El hotel no era barato.|L'hôtel n'était pas bon marché.
Did you like the city?|Ti è piaciuta la città?|از شهر خوشت آمد؟|¿Te gustó la ciudad?|As-tu aimé la ville ?
Where did they go?|Dove sono andati?|آن‌ها کجا رفتند؟|¿Adónde fueron?|Où sont-ils allés ?
Yes, she did.|Sì (lei, al passato).|بله (او، در گذشته).|Sí (ella, en pasado).|Oui (elle, au passé).
No, they didn't.|No (loro, al passato).|نه (آن‌ها، در گذشته).|No (ellos, en pasado).|Non (ils / elles, au passé).
I was happy when I saw you.|Ero felice quando ti ho visto.|وقتی تو را دیدم خوشحال شدم.|Me alegré cuando te vi.|J'étais heureux quand je t'ai vu.
She had a coffee before she left.|Lei ha preso un caffè prima di andare via.|او قبل از رفتن یک قهوه خورد.|Ella se tomó un café antes de irse.|Elle a pris un café avant de partir.
I listen to music while I cook.|Ascolto la musica mentre cucino.|وقتی آشپزی می‌کنم موسیقی گوش می‌دهم.|Escucho música mientras cocino.|J'écoute de la musique pendant que je cuisine.
We waited until the bus arrived.|Abbiamo aspettato finché non è arrivato l'autobus.|صبر کردیم تا اتوبوس رسید.|Esperamos hasta que llegó el autobús.|Nous avons attendu jusqu'à ce que le bus arrive.
We drove from Rome to Milan.|Siamo andati in macchina da Roma a Milano.|با ماشین از رم به میلان رفتیم.|Fuimos en coche de Roma a Milán.|Nous sommes allés en voiture de Rome à Milan.
Walk across the bridge.|Attraversa il ponte a piedi.|پیاده از روی پل رد شو.|Cruza el puente a pie.|Traverse le pont à pied.
They walked along the river.|Hanno camminato lungo il fiume.|آن‌ها در امتداد رودخانه قدم زدند.|Caminaron a lo largo del río.|Ils ont marché le long de la rivière.
We ran through the forest.|Abbiamo corso attraverso la foresta.|از میان جنگل دویدیم.|Corrimos por el bosque.|Nous avons couru à travers la forêt.
We aren't going to stay here.|Non resteremo qui.|ما قرار نیست اینجا بمانیم.|No vamos a quedarnos aquí.|Nous n'allons pas rester ici.
Are you going to learn Spanish?|Imparerai lo spagnolo?|می‌خواهی اسپانیایی یاد بگیری؟|¿Vas a aprender español?|Vas-tu apprendre l'espagnol ?
What are you going to do tonight?|Cosa farai stasera?|امشب می‌خواهی چه کار کنی؟|¿Qué vas a hacer esta noche?|Que vas-tu faire ce soir ?
What's the weather like today?|Che tempo fa oggi?|امروز هوا چطور است؟|¿Qué tiempo hace hoy?|Quel temps fait-il aujourd'hui ?
What was the hotel like?|Com'era l'hotel?|هتل چطور بود؟|¿Cómo era el hotel?|Comment était l'hôtel ?
It snowed last night.|Ieri notte ha nevicato.|دیشب برف بارید.|Anoche nevó.|Il a neigé la nuit dernière.
French is more difficult than Spanish.|Il francese è più difficile dello spagnolo.|فرانسوی از اسپانیایی سخت‌تر است.|El francés es más difícil que el español.|Le français est plus difficile que l'espagnol.
This film is better than that one.|Questo film è migliore di quello.|این فیلم از آن یکی بهتر است.|Esta película es mejor que aquella.|Ce film est meilleur que celui-là.
This road is less dangerous.|Questa strada è meno pericolosa.|این جاده کم‌خطرتر است.|Esta carretera es menos peligrosa.|Cette route est moins dangereuse.
It is the oldest house in the street.|È la casa più vecchia della strada.|این قدیمی‌ترین خانه‌ی خیابان است.|Es la casa más antigua de la calle.|C'est la plus vieille maison de la rue.
She is the most important person here.|Lei è la persona più importante qui.|او مهم‌ترین فرد اینجاست.|Ella es la persona más importante aquí.|C'est la personne la plus importante ici.
This is the best pizza in town.|Questa è la pizza migliore della città.|این بهترین پیتزای شهر است.|Esta es la mejor pizza de la ciudad.|C'est la meilleure pizza de la ville.
I'm tired because I worked a lot.|Sono stanco perché ho lavorato molto.|خسته‌ام چون زیاد کار کردم.|Estoy cansado porque trabajé mucho.|Je suis fatigué parce que j'ai beaucoup travaillé.
It was late, so we went home.|Era tardi, quindi siamo andati a casa.|دیر بود، برای همین رفتیم خانه.|Era tarde, así que nos fuimos a casa.|Il était tard, alors nous sommes rentrés à la maison.
I like tea, but I don't like coffee.|Mi piace il tè, ma non mi piace il caffè.|چای دوست دارم ولی قهوه دوست ندارم.|Me gusta el té, pero no me gusta el café.|J'aime le thé, mais je n'aime pas le café.
Call me if you need help.|Chiamami se hai bisogno di aiuto.|اگر کمک خواستی به من زنگ بزن.|Llámame si necesitas ayuda.|Appelle-moi si tu as besoin d'aide.
She will be a good manager.|Lei sarà una brava manager.|او مدیر خوبی خواهد شد.|Ella será una buena gerente.|Elle sera une bonne responsable.
I'll call you later.|Ti chiamo più tardi.|بعداً به تو زنگ می‌زنم.|Te llamo más tarde.|Je t'appellerai plus tard.
I think it'll rain tomorrow.|Penso che domani pioverà.|فکر می‌کنم فردا باران ببارد.|Creo que mañana lloverá.|Je pense qu'il pleuvra demain.
I won't forget your birthday.|Non dimenticherò il tuo compleanno.|تولدت را فراموش نمی‌کنم.|No olvidaré tu cumpleaños.|Je n'oublierai pas ton anniversaire.
Will they win?|Vinceranno?|آن‌ها برنده می‌شوند؟|¿Ganarán?|Vont-ils gagner ?
When will you be at home?|Quando sarai a casa?|کی خانه خواهی بود؟|¿Cuándo estarás en casa?|Quand seras-tu à la maison ?
No, she won't.|No (lei, al futuro).|نه (او، در آینده).|No (ella, en futuro).|Non (elle, au futur).
Everyone is here.|Sono tutti qui.|همه اینجا هستند.|Todos están aquí.|Tout le monde est là.
Someone is at the door.|C'è qualcuno alla porta.|کسی دم در است.|Hay alguien en la puerta.|Il y a quelqu'un à la porte.
I don't know anyone here.|Non conosco nessuno qui.|اینجا کسی را نمی‌شناسم.|No conozco a nadie aquí.|Je ne connais personne ici.
Nobody knows her name.|Nessuno sa il nome di lei.|هیچ‌کس اسم او را نمی‌داند.|Nadie sabe el nombre de ella.|Personne ne connaît son nom (à elle).
Yesterday I worked at home.|Ieri ho lavorato a casa.|دیروز در خانه کار کردم.|Ayer trabajé en casa.|Hier, j'ai travaillé à la maison.
I work in an office.|Lavoro in un ufficio.|من در یک دفتر کار می‌کنم.|Trabajo en una oficina.|Je travaille dans un bureau.
I'm going to work tomorrow.|Domani lavorerò.|فردا می‌خواهم کار کنم.|Mañana voy a trabajar.|Je vais travailler demain.
I've just finished.|Ho appena finito.|همین الان تمام کردم.|Acabo de terminar.|Je viens de finir.
She has already eaten.|Lei ha già mangiato.|او قبلاً غذا خورده است.|Ella ya ha comido.|Elle a déjà mangé.
We haven't decided yet.|Non abbiamo ancora deciso.|هنوز تصمیم نگرفته‌ایم.|Todavía no hemos decidido.|Nous n'avons pas encore décidé.
Have you eaten yet?|Hai già mangiato?|غذا خورده‌ای؟|¿Ya has comido?|As-tu déjà mangé ?
I saw that film last week.|Ho visto quel film la settimana scorsa.|آن فیلم را هفته‌ی پیش دیدم.|Vi esa película la semana pasada.|J'ai vu ce film la semaine dernière.
I've seen that film.|Quel film l'ho visto.|آن فیلم را دیده‌ام.|He visto esa película.|J'ai déjà vu ce film.
When did you buy it?|Quando l'hai comprato?|کی آن را خریدی؟|¿Cuándo lo compraste?|Quand l'as-tu acheté ?
I was sleeping when you called.|Stavo dormendo quando hai chiamato.|وقتی زنگ زدی خواب بودم.|Estaba durmiendo cuando llamaste.|Je dormais quand tu as appelé.
While I was cooking, he arrived.|Mentre cucinavo, lui è arrivato.|وقتی داشتم آشپزی می‌کردم، او رسید.|Mientras yo cocinaba, él llegó.|Pendant que je cuisinais, il est arrivé.
I was reading while he was cooking.|Io leggevo mentre lui cucinava.|من می‌خواندم و او آشپزی می‌کرد.|Yo leía mientras él cocinaba.|Je lisais pendant qu'il cuisinait.
You should see a doctor.|Dovresti andare dal medico.|بهتر است پیش دکتر بروی.|Deberías ir al médico.|Tu devrais voir un médecin.
You shouldn't smoke.|Non dovresti fumare.|بهتر است سیگار نکشی.|No deberías fumar.|Tu ne devrais pas fumer.
What should I do?|Cosa dovrei fare?|چه کار باید بکنم؟|¿Qué debería hacer?|Que devrais-je faire ?
The bridge was built in 1900.|Il ponte è stato costruito nel 1900.|پل در سال ۱۹۰۰ ساخته شد.|El puente se construyó en 1900.|Le pont a été construit en 1900.
We weren't invited.|Non siamo stati invitati.|ما دعوت نشدیم.|No nos invitaron.|Nous n'avons pas été invités.
When was it built?|Quando è stato costruito?|کی ساخته شد؟|¿Cuándo se construyó?|Quand a-t-il été construit ?
My bike was stolen last night.|Ieri notte mi hanno rubato la bici.|دیشب دوچرخه‌ام دزدیده شد.|Anoche me robaron la bici.|On m'a volé mon vélo la nuit dernière.
Swimming is good for you.|Nuotare ti fa bene.|شنا برایت خوب است.|Nadar es bueno para la salud.|Nager est bon pour la santé.
I enjoy reading in bed.|Mi piace leggere a letto.|از کتاب خواندن در تخت لذت می‌برم.|Me gusta leer en la cama.|J'aime lire au lit.
She is good at singing.|Lei è brava a cantare.|او در آواز خواندن خوب است.|A ella se le da bien cantar.|Elle est douée pour le chant.
She might be at home.|Forse lei è a casa.|شاید او خانه باشد.|Puede que ella esté en casa.|Elle est peut-être à la maison.
We might not go out tonight.|Forse stasera non usciamo.|شاید امشب بیرون نرویم.|Puede que no salgamos esta noche.|Nous ne sortirons peut-être pas ce soir.
I might call you later.|Forse ti chiamo più tardi.|شاید بعداً به تو زنگ بزنم.|Puede que te llame más tarde.|Je t'appellerai peut-être plus tard.
That's the restaurant where we met.|Quello è il ristorante dove ci siamo conosciuti.|آن رستورانی است که در آن آشنا شدیم.|Ese es el restaurante donde nos conocimos.|C'est le restaurant où nous nous sommes rencontrés.
She's the girl whose car is red.|È la ragazza con la macchina rossa.|او دختری است که ماشینش قرمز است.|Es la chica cuyo coche es rojo.|C'est la fille dont la voiture est rouge.
This is the man who helped me.|Questo è l'uomo che mi ha aiutato.|این مردی است که به من کمک کرد.|Este es el hombre que me ayudó.|C'est l'homme qui m'a aidé.
I met her in 2015.|L'ho conosciuta nel 2015.|در سال ۲۰۱۵ با او آشنا شدم.|La conocí en 2015.|Je l'ai rencontrée en 2015.
I was working when she called.|Stavo lavorando quando lei ha chiamato.|وقتی او زنگ زد داشتم کار می‌کردم.|Estaba trabajando cuando ella llamó.|Je travaillais quand elle a appelé.
I've known her for years.|La conosco da anni.|سال‌هاست که او را می‌شناسم.|La conozco desde hace años.|Je la connais depuis des années.
If I see her, I'll tell her.|Se la vedo, glielo dico.|اگر او را ببینم، به او می‌گویم.|Si la veo, se lo diré.|Si je la vois, je le lui dirai.
The house was built in 1920.|La casa è stata costruita nel 1920.|خانه در سال ۱۹۲۰ ساخته شد.|La casa se construyó en 1920.|La maison a été construite en 1920.
She is a girl.|Lei è una ragazza.|او یک دختر است.|Ella es una chica.|C'est une fille.
He is a good man.|Lui è un brav'uomo.|او مرد خوبی است.|Él es un buen hombre.|C'est un homme bien.
It's an apple.|È una mela.|این یک سیب است.|Es una manzana.|C'est une pomme.
He is a man.|Lui è un uomo.|او یک مرد است.|Él es un hombre.|C'est un homme.
The man is happy.|L'uomo è felice.|آن مرد خوشحال است.|El hombre está feliz.|L'homme est heureux.
The people are nice.|Le persone sono simpatiche.|آن آدم‌ها مهربان‌اند.|La gente es simpática.|Les gens sont sympathiques.
I like cats.|Mi piacciono i gatti.|من گربه دوست دارم.|Me gustan los gatos.|J'aime les chats.
I love music.|Amo la musica.|من عاشق موسیقی‌ام.|Me encanta la música.|J'adore la musique.
The cats in the garden are black.|I gatti in giardino sono neri.|گربه‌های توی باغ سیاه‌اند.|Los gatos del jardín son negros.|Les chats dans le jardin sont noirs.
I go to school by bus.|Vado a scuola in autobus.|من با اتوبوس به مدرسه می‌روم.|Voy a la escuela en autobús.|Je vais à l'école en bus.
This book is boring.|Questo libro è noioso.|این کتاب خسته‌کننده است.|Este libro es aburrido.|Ce livre est ennuyeux.
I'm interested in that interesting story.|Mi interessa quella storia interessante.|من به آن داستان جالب علاقه دارم.|Me interesa esa historia interesante.|Je m'intéresse à cette histoire intéressante.
I'll call you when I arrive.|Ti chiamo quando arrivo.|وقتی برسم به تو زنگ می‌زنم.|Te llamaré cuando llegue.|Je t'appellerai quand j'arriverai.
I'll tell you as soon as I know.|Te lo dico appena lo so.|به محض اینکه بدانم به تو می‌گویم.|Te lo diré en cuanto lo sepa.|Je te le dirai dès que je le saurai.
We'll wait until the rain stops.|Aspetteremo finché non smette di piovere.|صبر می‌کنیم تا باران بند بیاید.|Esperaremos hasta que deje de llover.|Nous attendrons que la pluie s'arrête.
I'll eat before I go out.|Mangerò prima di uscire.|قبل از بیرون رفتن غذا می‌خورم.|Comeré antes de salir.|Je mangerai avant de sortir.
She's able to walk again.|Lei riesce di nuovo a camminare.|او دوباره می‌تواند راه برود.|Ella puede volver a caminar.|Elle peut de nouveau marcher.
I'll be able to come on Friday.|Potrò venire venerdì.|جمعه می‌توانم بیایم.|Podré venir el viernes.|Je pourrai venir vendredi.
We were able to find a taxi.|Siamo riusciti a trovare un taxi.|توانستیم یک تاکسی پیدا کنیم.|Pudimos encontrar un taxi.|Nous avons réussi à trouver un taxi.
I haven't been able to sleep.|Non sono riuscito a dormire.|نتوانسته‌ام بخوابم.|No he podido dormir.|Je n'ai pas réussi à dormir.
She's saving money to buy a car.|Lei risparmia per comprare una macchina.|او پول پس‌انداز می‌کند تا ماشین بخرد.|Ella está ahorrando para comprar un coche.|Elle économise pour acheter une voiture.
We met in order to discuss the plan.|Ci siamo incontrati per discutere il progetto.|دیدار کردیم تا درباره‌ی برنامه صحبت کنیم.|Nos reunimos para hablar del plan.|Nous nous sommes réunis pour discuter du projet.
Speak slowly so that I can understand.|Parla lentamente, così posso capire.|آهسته صحبت کن تا بتوانم بفهمم.|Habla despacio para que pueda entender.|Parle lentement pour que je puisse comprendre.
I went to the shop for some bread.|Sono andato al negozio a prendere del pane.|برای خرید نان به مغازه رفتم.|Fui a la tienda a por pan.|Je suis allé au magasin chercher du pain.
Do you know where the station is?|Sai dov'è la stazione?|می‌دانی ایستگاه کجاست؟|¿Sabes dónde está la estación?|Sais-tu où est la gare ?
Could you tell me when it opens?|Potresti dirmi quando apre?|می‌شود به من بگویی کی باز می‌شود؟|¿Podrías decirme cuándo abre?|Pourrais-tu me dire quand ça ouvre ?
Do you know if she's at home?|Sai se lei è a casa?|می‌دانی او خانه است یا نه؟|¿Sabes si ella está en casa?|Sais-tu si elle est à la maison ?
I used to live in Naples.|Una volta abitavo a Napoli.|قبلاً در ناپل زندگی می‌کردم.|Antes vivía en Nápoles.|Avant, j'habitais à Naples.
She didn't use to like coffee.|Una volta a lei non piaceva il caffè.|او قبلاً قهوه دوست نداشت.|Antes a ella no le gustaba el café.|Avant, elle n'aimait pas le café.
Did you use to play football?|Una volta giocavi a calcio?|قبلاً فوتبال بازی می‌کردی؟|¿Antes jugabas al fútbol?|Est-ce que tu jouais au football avant ?
There used to be a park here.|Una volta qui c'era un parco.|قبلاً اینجا یک پارک بود.|Antes aquí había un parque.|Avant, il y avait un parc ici.
I'm used to driving in the snow.|Sono abituato a guidare con la neve.|به رانندگی در برف عادت دارم.|Estoy acostumbrado a conducir con nieve.|J'ai l'habitude de conduire sur la neige.
She's getting used to living alone.|Lei si sta abituando a vivere da sola.|او دارد به تنها زندگی کردن عادت می‌کند.|Ella se está acostumbrando a vivir sola.|Elle s'habitue à vivre seule.
I'm not used to the cold.|Non sono abituato al freddo.|به سرما عادت ندارم.|No estoy acostumbrado al frío.|Je ne suis pas habitué au froid.
When he came in, I stood up.|Quando lui è entrato, mi sono alzato in piedi.|وقتی او وارد شد، بلند شدم.|Cuando él entró, me puse de pie.|Quand il est entré, je me suis levé.
When he came in, I had finished.|Quando lui è entrato, avevo finito.|وقتی او وارد شد، کارم تمام شده بود.|Cuando él entró, yo había terminado.|Quand il est entré, j'avais fini.
I was tired because I had slept badly.|Ero stanco perché avevo dormito male.|خسته بودم چون بد خوابیده بودم.|Estaba cansado porque había dormido mal.|J'étais fatigué parce que j'avais mal dormi.
This song makes me cry.|Questa canzone mi fa piangere.|این آهنگ مرا به گریه می‌اندازد.|Esta canción me hace llorar.|Cette chanson me fait pleurer.
My parents let me go out.|I miei genitori mi lasciano uscire.|پدر و مادرم اجازه می‌دهند بیرون بروم.|Mis padres me dejan salir.|Mes parents me laissent sortir.
I want you to listen.|Voglio che tu ascolti.|می‌خواهم گوش کنی.|Quiero que escuches.|Je veux que tu écoutes.
She asked me to help her.|Lei mi ha chiesto di aiutarla.|او از من خواست کمکش کنم.|Ella me pidió que la ayudara.|Elle m'a demandé de l'aider.
You're so kind!|Sei così gentile!|تو خیلی مهربانی!|¡Eres tan amable!|Tu es si gentil !
It's such a nice house!|È una casa così bella!|چه خانه‌ی قشنگی است!|¡Es una casa tan bonita!|C'est une si jolie maison !
They're such nice people!|Sono persone così simpatiche!|چه آدم‌های خوبی هستند!|¡Son gente tan simpática!|Ce sont des gens si sympathiques !
It was so hot that we swam.|Faceva così caldo che abbiamo fatto il bagno.|آن‌قدر گرم بود که شنا کردیم.|Hacía tanto calor que nos bañamos.|Il faisait si chaud que nous nous sommes baignés.
If it rains, we'll stay in.|Se piove, resteremo in casa.|اگر باران ببارد، خانه می‌مانیم.|Si llueve, nos quedaremos en casa.|S'il pleut, nous resterons à la maison.
If I were rich, I'd travel.|Se fossi ricco, viaggerei.|اگر پولدار بودم، سفر می‌کردم.|Si fuera rico, viajaría.|Si j'étais riche, je voyagerais.
If I were you, I'd wait.|Se fossi in te, aspetterei.|اگر جای تو بودم، صبر می‌کردم.|Yo en tu lugar esperaría.|À ta place, j'attendrais.
Although it was late, we went out.|Anche se era tardi, siamo usciti.|با اینکه دیر بود، بیرون رفتیم.|Aunque era tarde, salimos.|Bien qu'il soit tard, nous sommes sortis.
Despite the rain, we went out.|Nonostante la pioggia, siamo usciti.|با وجود باران، بیرون رفتیم.|A pesar de la lluvia, salimos.|Malgré la pluie, nous sommes sortis.
It's small. However, it's nice.|È piccolo. Però è carino.|کوچک است. با این حال قشنگ است.|Es pequeño. Sin embargo, es bonito.|C'est petit. Cependant, c'est joli.
My car has been stolen.|Mi hanno rubato la macchina.|ماشینم دزدیده شده است.|Me han robado el coche.|On m'a volé ma voiture.
The winner will be announced tomorrow.|Il vincitore sarà annunciato domani.|برنده فردا اعلام خواهد شد.|El ganador se anunciará mañana.|Le gagnant sera annoncé demain.
This can be recycled.|Questo si può riciclare.|این را می‌توان بازیافت کرد.|Esto se puede reciclar.|Ceci peut être recyclé.
The form must be signed.|Il modulo deve essere firmato.|فرم باید امضا شود.|El formulario debe firmarse.|Le formulaire doit être signé.
I have a few friends here.|Ho qualche amico qui.|من اینجا چند دوست دارم.|Tengo algunos amigos aquí.|J'ai quelques amis ici.
Few people know this.|Poche persone lo sanno.|افراد کمی این را می‌دانند.|Poca gente lo sabe.|Peu de gens le savent.
There's a little milk.|C'è un po' di latte.|کمی شیر هست.|Hay un poco de leche.|Il y a un peu de lait.
We have little time.|Abbiamo poco tempo.|وقت کمی داریم.|Tenemos poco tiempo.|Nous avons peu de temps.
He said he was busy.|Lui ha detto che era occupato.|او گفت که سرش شلوغ است.|Él dijo que estaba ocupado.|Il a dit qu'il était occupé.
She said she worked there.|Lei ha detto che lavorava lì.|او گفت که آنجا کار می‌کند.|Ella dijo que trabajaba allí.|Elle a dit qu'elle travaillait là-bas.
He said he would call.|Lui ha detto che avrebbe chiamato.|او گفت که زنگ خواهد زد.|Él dijo que llamaría.|Il a dit qu'il appellerait.
She said she had lost her keys.|Lei ha detto che aveva perso le chiavi.|او گفت که کلیدهایش را گم کرده است.|Ella dijo que había perdido las llaves.|Elle a dit qu'elle avait perdu ses clés.
He asked where the bank was.|Lui ha chiesto dov'era la banca.|او پرسید بانک کجاست.|Él preguntó dónde estaba el banco.|Il a demandé où était la banque.
She asked where I worked.|Lei ha chiesto dove lavoravo.|او پرسید کجا کار می‌کنم.|Ella preguntó dónde trabajaba yo.|Elle a demandé où je travaillais.
They asked if I smoked.|Hanno chiesto se fumavo.|آن‌ها پرسیدند سیگار می‌کشم یا نه.|Preguntaron si yo fumaba.|Ils ont demandé si je fumais.
She told me to wait.|Lei mi ha detto di aspettare.|او به من گفت صبر کنم.|Ella me dijo que esperara.|Elle m'a dit d'attendre.
I used to live here.|Una volta abitavo qui.|قبلاً اینجا زندگی می‌کردم.|Antes vivía aquí.|Avant, j'habitais ici.
She had already left.|Lei era già andata via.|او قبلاً رفته بود.|Ella ya se había ido.|Elle était déjà partie.
If I had wings, I'd fly.|Se avessi le ali, volerei.|اگر بال داشتم، پرواز می‌کردم.|Si tuviera alas, volaría.|Si j'avais des ailes, je volerais.
The car has been sold.|La macchina è stata venduta.|ماشین فروخته شده است.|El coche se ha vendido.|La voiture a été vendue.
`;
{
  const m = new Map(TB_TX_SRC.trim().split('\n').map(l => { const [en, it, fa, es, fr] = l.trim().split('|'); return [en, { it, fa, es, fr }]; }));
  GRAMMAR.forEach(g => g.tb.forEach(r => { if (m.has(r[2])) TB_TX.set(r, m.get(r[2])); }));
}
