// ================= contenuti extra: verbi irregolari, errori tipici, coppie di suoni, dialoghi =================

// verbi irregolari: livello|base|passato|participio|italiano|farsi  (passato con "/" = più forme giuste)
const IRREGULAR = `
0|be|was/were|been|essere|بودن
0|have|had|had|avere|داشتن
0|do|did|done|fare|انجام دادن
0|go|went|gone|andare|رفتن
0|come|came|come|venire|آمدن
0|eat|ate|eaten|mangiare|خوردن
0|drink|drank|drunk|bere|نوشیدن
0|see|saw|seen|vedere|دیدن
0|get|got|got/gotten|ottenere, prendere|گرفتن
0|make|made|made|fare, preparare|ساختن، درست کردن
0|say|said|said|dire|گفتن
0|sleep|slept|slept|dormire|خوابیدن
0|buy|bought|bought|comprare|خریدن
0|read|read|read|leggere|خواندن
0|write|wrote|written|scrivere|نوشتن
0|give|gave|given|dare|دادن
0|take|took|taken|prendere|برداشتن، گرفتن
0|sit|sat|sat|sedersi|نشستن
0|run|ran|run|correre|دویدن
0|swim|swam|swum|nuotare|شنا کردن
1|begin|began|begun|cominciare|شروع کردن
1|bring|brought|brought|portare|آوردن
1|choose|chose|chosen|scegliere|انتخاب کردن
1|drive|drove|driven|guidare|رانندگی کردن
1|feel|felt|felt|sentire (emozioni)|احساس کردن
1|find|found|found|trovare|پیدا کردن
1|forget|forgot|forgotten|dimenticare|فراموش کردن
1|know|knew|known|sapere, conoscere|دانستن، شناختن
1|leave|left|left|partire, lasciare|ترک کردن، رفتن
1|lose|lost|lost|perdere|گم کردن، باختن
1|meet|met|met|incontrare|ملاقات کردن
1|pay|paid|paid|pagare|پرداختن
1|put|put|put|mettere|گذاشتن
1|send|sent|sent|mandare|فرستادن
1|sell|sold|sold|vendere|فروختن
1|speak|spoke|spoken|parlare|صحبت کردن
1|spend|spent|spent|spendere, passare (il tempo)|خرج کردن، گذراندن
1|tell|told|told|raccontare, dire|گفتن، تعریف کردن
1|think|thought|thought|pensare|فکر کردن
1|understand|understood|understood|capire|فهمیدن
1|wear|wore|worn|indossare|پوشیدن
1|win|won|won|vincere|بردن
1|fly|flew|flown|volare|پرواز کردن
1|break|broke|broken|rompere|شکستن
1|cost|cost|cost|costare|قیمت داشتن
1|hear|heard|heard|sentire (udire)|شنیدن
1|teach|taught|taught|insegnare|درس دادن
1|catch|caught|caught|prendere al volo|گرفتن (توپ، اتوبوس)
1|become|became|become|diventare|شدن
2|build|built|built|costruire|ساختن (بنا)
2|fall|fell|fallen|cadere|افتادن
2|grow|grew|grown|crescere|رشد کردن
2|hold|held|held|tenere in mano|نگه داشتن
2|keep|kept|kept|tenere, mantenere|نگه داشتن، حفظ کردن
2|lend|lent|lent|prestare|قرض دادن
2|let|let|let|lasciare, permettere|اجازه دادن
2|mean|meant|meant|significare, voler dire|معنی دادن
2|ride|rode|ridden|andare (in bici, a cavallo)|سوار شدن، راندن
2|ring|rang|rung|squillare, suonare|زنگ زدن
2|rise|rose|risen|salire, sorgere|بالا رفتن، طلوع کردن
2|shut|shut|shut|chiudere|بستن
2|sing|sang|sung|cantare|آواز خواندن
2|steal|stole|stolen|rubare|دزدیدن
2|throw|threw|thrown|lanciare|پرتاب کردن
2|wake|woke|woken|svegliarsi|بیدار شدن
2|draw|drew|drawn|disegnare|نقاشی کشیدن
2|hide|hid|hidden|nascondere|پنهان کردن
2|hurt|hurt|hurt|fare male|آسیب زدن، درد کردن
2|forgive|forgave|forgiven|perdonare|بخشیدن
2|fight|fought|fought|combattere, litigare|جنگیدن، دعوا کردن
2|shoot|shot|shot|sparare|شلیک کردن
2|feed|fed|fed|dare da mangiare|غذا دادن
3|bite|bit|bitten|mordere|گاز گرفتن
3|blow|blew|blown|soffiare|فوت کردن، وزیدن
3|dig|dug|dug|scavare|کندن
3|freeze|froze|frozen|congelare|یخ زدن
3|hang|hung|hung|appendere|آویزان کردن
3|lay|laid|laid|posare, apparecchiare|گذاشتن، پهن کردن
3|lie|lay|lain|stare sdraiato|دراز کشیدن
3|shake|shook|shaken|scuotere|تکان دادن
3|shine|shone|shone|splendere|درخشیدن
3|sink|sank|sunk|affondare|غرق شدن
3|spread|spread|spread|diffondere, spalmare|پخش کردن
3|stick|stuck|stuck|attaccare, incollare|چسباندن
3|swear|swore|sworn|giurare|قسم خوردن
3|tear|tore|torn|strappare|پاره کردن
3|bend|bent|bent|piegare|خم کردن
3|deal|dealt|dealt|occuparsi di|سروکار داشتن
4|bear|bore|borne|sopportare|تحمل کردن
4|bind|bound|bound|legare|بستن، مقید کردن
4|breed|bred|bred|allevare|پرورش دادن
4|cling|clung|clung|aggrapparsi|چسبیدن، آویختن
4|creep|crept|crept|strisciare, muoversi piano|خزیدن
4|flee|fled|fled|fuggire|فرار کردن
4|forbid|forbade|forbidden|proibire|ممنوع کردن
4|seek|sought|sought|cercare|جستجو کردن
4|sting|stung|stung|pungere|نیش زدن
4|strike|struck|struck|colpire|ضربه زدن
4|sweep|swept|swept|spazzare|جارو کردن
4|weep|wept|wept|piangere|گریستن
4|withdraw|withdrew|withdrawn|ritirare, prelevare|پس گرفتن، برداشت کردن
4|overcome|overcame|overcome|superare|غلبه کردن
5|undertake|undertook|undertaken|intraprendere|بر عهده گرفتن
5|foresee|foresaw|foreseen|prevedere|پیش‌بینی کردن
5|uphold|upheld|upheld|sostenere, confermare|حمایت کردن، تأیید کردن
5|mislead|misled|misled|fuorviare|گمراه کردن
5|spin|spun|spun|girare, filare|چرخیدن، ریسیدن
5|tread|trod|trodden|calpestare|پا گذاشتن
5|wring|wrung|wrung|strizzare|چلاندن
5|stride|strode|stridden|camminare a grandi passi|با گام‌های بلند رفتن
6|forsake|forsook|forsaken|abbandonare|رها کردن
6|forgo|forwent|forgone|rinunciare a|صرف‌نظر کردن
6|befall|befell|befallen|capitare (una disgrazia)|رخ دادن (برای کسی)
6|beset|beset|beset|assillare|گرفتار کردن
6|outdo|outdid|outdone|fare meglio di|پیشی گرفتن
6|withstand|withstood|withstood|resistere a|مقاومت کردن
`.trim().split('\n').map(l => { const [lv, base, past, pp, it, fa] = l.split('|'); return { lv: +lv, base, past, pp, it, fa, key: 'v:' + base }; });

// errori tipici: frase giusta|frase sbagliata|perché (nella lingua di chi li fa)
const PITFALLS = {
  it: `
I am 30 years old.|I have 30 years.|L'età si dice con to be: I am 30 (years old).
I'm hungry.|I have hunger.|Fame, sete, freddo e caldo si dicono con to be: I'm hungry, I'm thirsty, I'm cold.
I agree with you.|I am agree with you.|Agree è già un verbo: non serve am.
People are very friendly here.|People is very friendly here.|People è plurale: people are.
Can you give me some information?|Can you give me some informations?|Information non è numerabile: niente -s e niente an.
She gave me some good advice.|She gave me some good advices.|Advice non è numerabile: some advice, a piece of advice.
My hair is long.|My hairs are long.|Hair (i capelli) non è numerabile: my hair is.
I have lived here for three years.|I live here since three years.|Azione iniziata nel passato e ancora vera: present perfect. Con una durata si usa for.
I've been waiting for an hour.|I'm waiting since an hour.|Azione in corso da un'ora: present perfect continuous + for.
Can you explain it to me?|Can you explain me this?|Explain vuole to: explain something to someone.
Let's take a photo!|Let's make a photo!|Le foto si «prendono»: take a photo.
Tell me the truth.|Say me the truth.|Say non regge direttamente la persona: tell me, oppure say to me.
Life is beautiful.|The life is beautiful.|Con i concetti generali non si usa the: life, love, money, people.
It depends on the weather.|It depends from the weather.|Depend vuole on, non from.
She is married to a doctor.|She is married with a doctor.|Si dice married to.
We discussed the problem.|We discussed about the problem.|Discuss non vuole about.
I'm going home.|I'm going to home.|Con home non si usa to: go home, come home.
What is it called in English?|How is it called in English?|Si chiede What is it called? (non How).
I didn't go out yesterday.|I didn't went out yesterday.|Dopo did il verbo resta alla forma base.
He doesn't like coffee.|He don't like coffee.|Con he/she/it si usa doesn't.
This one is better.|This one is more better.|Better è già comparativo: niente more.
Most people like music.|The most of people like music.|La maggior parte delle persone = most people (senza the e senza of).
I saw him yesterday.|I have seen him yesterday.|Con un momento passato preciso (yesterday, last week) si usa il past simple.
Actually, I don't like it.|Eventually, I don't like it.|Eventually significa «alla fine». «In realtà» si dice actually.
I study at the library.|I study at the bookshop.|Biblioteca = library. La libreria (negozio) è bookshop: library è un falso amico!
She cries easily: she's very sensitive.|She cries easily: she's very sensible.|Sensibile = sensitive. Sensible significa assennato, ragionevole.
Can I borrow your pen?|Can I lend your pen?|Borrow = prendere in prestito; lend = dare in prestito.
I'll wait for you.|I'll wait you.|Wait vuole for: wait for someone.
I'm looking forward to seeing you.|I'm looking forward to see you.|Dopo look forward to si usa la forma in -ing.
I'll call you when I arrive.|I'll call you when I will arrive.|Dopo when (e if) riferito al futuro si usa il presente.
She's good at cooking.|She's good in cooking.|Bravo in qualcosa = good at.
I've known her for years.|I know her since years.|Da anni = for years, con il present perfect.
`.trim().split('\n'),
  fa: `
I have a car.|I have car.|اسم مفرد قابل شمارش تنها نمی‌آید: a car. فارسی حرف تعریف ندارد ولی انگلیسی دارد.
The sun is very hot today.|Sun is very hot today.|برای چیزی که فقط یکی است the می‌آید: the sun, the moon.
My sister is a doctor. She works in a hospital.|My sister is a doctor. He works in a hospital.|برای زن she و برای مرد he؛ در فارسی هر دو «او» است.
I have two books.|I have two book.|بعد از عدد بیشتر از یک، اسم جمع می‌شود: two books.
He has three children.|He has three childs.|child جمع بی‌قاعده دارد: children.
I go to school every day.|I to school go every day.|ترتیب جمله: فاعل + فعل + مفعول. فعل آخر جمله نمی‌آید.
Do you like tea?|You like tea?|برای سؤال، do یا does اول جمله می‌آید و فقط لحن صدا کافی نیست.
Where is she from?|Where she is from?|در سؤال، فعل is قبل از فاعل می‌آید.
What does this word mean?|What means this word?|سؤال با does ساخته می‌شود: What does … mean?
I didn't see anybody.|I didn't see nobody.|در انگلیسی یک منفی کافی است: didn't + anybody.
I agree with you.|I am agree with you.|agree خودش فعل است و am نمی‌خواهد.
I know the answer.|I am knowing the answer.|فعل‌های حالتی مثل know و like و want استمراری نمی‌شوند.
Turn off the light, please.|Close the light, please.|برای چراغ و تلویزیون turn on و turn off می‌گوییم.
I'm interested in music.|I'm interesting in music.|interested یعنی علاقه‌مند (حس من)؛ interesting یعنی جالب.
The film was boring, so I was bored.|The film was bored, so I was boring.|‎-ing برای چیزی است که حس ایجاد می‌کند و ‎-ed برای حسی که آدم دارد.
He is married to Sara.|He is married with Sara.|در انگلیسی married to می‌گوییم، نه with.
I have lived here for five years.|I am living here for five years.|برای کاری که از گذشته تا الان ادامه دارد: have lived + for.
She doesn't speak English.|She don't speak English.|با he/she/it از doesn't استفاده می‌شود.
I go to work by bus.|I go to work with bus.|برای وسیله نقلیه by می‌گوییم: by bus, by car.
He said that he was tired.|He said that I am tired.|در نقل قول غیرمستقیم ضمیر و زمان عوض می‌شود: he was.
It is cold today.|Is cold today.|جمله انگلیسی فاعل لازم دارد؛ برای هوا it می‌گوییم.
I'll see you on Monday.|I'll see you in Monday.|برای روزهای هفته on می‌آید: on Monday.
I study in the evening.|I study at evening.|in the morning و in the evening، ولی at night.
I'm listening to music.|I'm listening music.|listen همیشه با to می‌آید.
Can you help me?|Can you help to me?|help مفعول را مستقیم می‌گیرد، بدون to.
I want to go home.|I want go home.|بعد از want فعل با to می‌آید.
My father is older than me.|My father is more old than me.|صفت‌های کوتاه با ‎-er مقایسه می‌شوند: older.
This is the best restaurant in the city.|This is the best restaurant of the city.|بعد از صفت عالی برای مکان in می‌آید.
I went to the doctor yesterday.|I go to the doctor yesterday.|با yesterday فعل گذشته می‌آید: went.
I do my homework every evening.|I make my homework every evening.|homework با do می‌آید، نه make.
I took a lot of photos.|I got a lot of photos.|«عکس گرفتن» در انگلیسی take a photo است.
I'm afraid of dogs.|I'm afraid from dogs.|در فارسی «از» می‌گوییم ولی در انگلیسی afraid of.
`.trim().split('\n'),
};

// coppie di suoni: suono|parola A|parola B
const MINPAIRS = `
i|ship|sheep
i|sit|seat
i|live|leave
i|fill|feel
i|hit|heat
i|chip|cheap
i|still|steal
h|hair|air
h|heat|eat
h|hill|ill
h|hand|and
h|hear|ear
h|hate|eight
th|think|sink
th|three|tree
th|thank|tank
th|they|day
th|mouth|mouse
th|thin|tin
vw|vest|west
vw|vine|wine
vw|vet|wet
ae|bad|bed
ae|man|men
ae|sad|said
ae|pan|pen
u|full|fool
u|pull|pool
uh|cat|cut
uh|cap|cup
uh|hat|hut
uh|ran|run
er|walk|work
er|born|burn
er|ward|word
`.trim().split('\n').map(l => { const [s, a, b] = l.split('|'); return { s, a, b }; });
const SOUND_TIPS = {
  i: { it: 'La i corta (ship) è breve e rilassata, quasi una «e» chiusa. La ii lunga (sheep) è tesa e allungata, come sorridere.', fa: 'i کوتاه (ship) کوتاه و شل است. ee بلند (sheep) کشیده است، مثل لبخند زدن.' },
  h: { it: 'L\'h inglese si sente: è un soffio leggero, come quando appanni un vetro. Senza h la parola cambia (hair → air).', fa: 'h انگلیسی شنیده می‌شود: یک نفس آرام مثل «ه» فارسی. بدون آن کلمه عوض می‌شود.' },
  th: { it: 'Per il th metti la punta della lingua tra i denti e soffia: non è né s né t.', fa: 'برای th نوک زبان را بین دندان‌ها بگذار و فوت کن: نه «س» است نه «ت».' },
  vw: { it: 'V: denti superiori sul labbro inferiore. W: labbra arrotondate come per dire «u», senza toccare i denti.', fa: 'v: دندان‌های بالا روی لب پایین. w: لب‌ها گرد مثل «او»، بدون تماس دندان. w مثل «و» فارسی نیست!' },
  ae: { it: 'La a di bad è molto aperta, a metà tra a ed e. La e di bed è una e normale.', fa: 'a در bad خیلی باز است، بین «آ» و «اِ». e در bed یک «اِ» معمولی است.' },
  u: { it: 'La u corta (full) è breve e rilassata. La uu lunga (fool) è allungata, con le labbra spinte in avanti.', fa: 'u کوتاه (full) کوتاه است. oo بلند (fool) کشیده است و لب‌ها جلو می‌آیند.' },
  uh: { it: 'Cat ha la a apertissima; cut ha un suono breve e neutro, simile a una «a» rapida e chiusa.', fa: 'cat یک «اَ» خیلی باز دارد؛ cut صدایی کوتاه و خنثی شبیه «آ» کوتاه دارد.' },
  er: { it: 'Walk ha una «o» lunga e aperta. Work ha un suono lungo tra e e ö, senza la o.', fa: 'walk یک «اُ» بلند دارد. work صدایی بلند بین «اِ» و «اُ» دارد، بدون «اُ» واضح.' },
};

// dialoghi da recitare: #id|livello|icona|titolo it|titolo fa  poi  battuta|compito it|compito fa|risposta modello|parole chiave (gruppi separati da ; alternative da /)
const DIALOGS = (function () {
  const src = `
#cafe|0|☕|Al bar|در کافه
Hi! What can I get you?|Ordina un caffè grande.|یک قهوه بزرگ سفارش بده.|Can I have a large coffee, please?|coffee;large/big
Sure. To have here or to take away?|Di' che è da portare via.|بگو که می‌خواهی با خودت ببری.|To take away, please.|take away/takeaway/to go
Anything else?|Chiedi anche un croissant.|یک کروسان هم بخواه.|And a croissant, please.|croissant
That's five pounds twenty.|Chiedi se puoi pagare con la carta.|بپرس که می‌توانی با کارت پرداخت کنی.|Can I pay by card?|pay;card
Of course. Have a nice day!|Ringrazia e saluta.|تشکر کن و خداحافظی کن.|Thank you, you too! Bye!|thank/thanks/cheers
#meet|0|👋|Piacere di conoscerti|خوشبختم
Hello! What's your name?|Di' come ti chiami.|اسمت را بگو.|My name is Leri.|name/i'm/i am/call me
Nice to meet you. Where are you from?|Di' da dove vieni.|بگو اهل کجایی.|I'm from Iran.|from
Oh, nice! What do you do?|Di' che lavoro fai (per esempio: sono un insegnante).|بگو چه کاره‌ای (مثلاً: معلم هستم).|I'm a teacher.|i'm/i am/i work/my job
Do you like it here?|Di' che ti piace molto.|بگو که خیلی دوستش داری.|Yes, I like it very much.|like/love
Great! See you later.|Saluta.|خداحافظی کن.|Bye! See you later.|bye/see you/goodbye
#rest|1|🍝|Al ristorante|در رستوران
Good evening. Do you have a reservation?|Di' che hai prenotato un tavolo per due a nome Rossi.|بگو یک میز برای دو نفر به اسم Rossi رزرو کرده‌ای.|Yes, a table for two under the name Rossi.|two/2;rossi
Perfect, follow me. Are you ready to order?|Chiedi ancora qualche minuto.|چند دقیقه دیگر وقت بخواه.|Could we have a few more minutes, please?|minute/moment/more time
Of course. So, what would you like?|Ordina la zuppa e un'insalata.|سوپ و یک سالاد سفارش بده.|I'd like the soup and a salad, please.|soup;salad
Would you like something to drink?|Chiedi una bottiglia d'acqua naturale.|یک بطری آب معمولی (بدون گاز) بخواه.|A bottle of still water, please.|water
How was everything?|Di' che era tutto delizioso e chiedi il conto.|بگو همه چیز خوشمزه بود و صورت‌حساب را بخواه.|It was delicious. Can we have the bill, please?|delicious/great/lovely/good/fantastic;bill/check
#airport|1|✈️|In aeroporto|در فرودگاه
Good morning. Can I see your passport, please?|Porgi il passaporto dicendo «Ecco a lei».|گذرنامه را بده و بگو «بفرمایید».|Here you are.|here
Are you checking in any bags?|Di' che hai una valigia.|بگو یک چمدان داری.|Yes, one suitcase.|one/a/1;suitcase/bag
Would you like a window or an aisle seat?|Chiedi il posto vicino al finestrino.|صندلی کنار پنجره بخواه.|A window seat, please.|window
Here's your boarding pass. Boarding is at gate 12.|Chiedi a che ora inizia l'imbarco.|بپرس سوار شدن چه ساعتی شروع می‌شود.|What time does boarding start?|what time/when
At ten fifteen. Have a good flight!|Ringrazia.|تشکر کن.|Thank you very much!|thank/thanks
#doctor|2|🩺|Dal medico|پیش دکتر
Hello, what seems to be the problem?|Di' che hai mal di testa da tre giorni.|بگو سه روز است سردرد داری.|I've had a headache for three days.|headache;three/3
Do you have a temperature?|Di' che ieri sera avevi un po' di febbre.|بگو دیشب کمی تب داشتی.|I had a bit of a temperature last night.|temperature/fever;last night/yesterday
Are you taking any medicine?|Di' che hai preso solo un paracetamolo.|بگو فقط یک پاراستامول خورده‌ای.|I've only taken a paracetamol.|paracetamol
Are you allergic to anything?|Di' che sei allergico alla penicillina.|بگو به پنی‌سیلین حساسیت داری.|I'm allergic to penicillin.|allergic;penicillin
OK. Rest and drink plenty of water. Come back if it gets worse.|Chiedi se devi restare a casa dal lavoro.|بپرس که آیا باید از سر کار در خانه بمانی.|Should I stay at home from work?|stay;work
#hotel|2|🏨|Prenotare un hotel al telefono|رزرو هتل تلفنی
Good afternoon, Hotel Bellview. How can I help you?|Di' che vuoi prenotare una camera doppia.|بگو می‌خواهی یک اتاق دو نفره رزرو کنی.|I'd like to book a double room, please.|book/reserve;double
For which dates?|Dal 10 al 13 maggio.|از دهم تا سیزدهم ماه مه.|From the 10th to the 13th of May.|10/tenth;13/thirteenth;may
We have a room with a sea view for 120 euros a night.|Chiedi se la colazione è inclusa.|بپرس که صبحانه شامل قیمت است یا نه.|Is breakfast included?|breakfast;include
Yes, it is. Can I have your name, please?|Di' che il cognome è Rossi.|بگو فامیلی‌ات Rossi است.|It's Rossi.|rossi
Thank you. Is there anything else?|Chiedi se c'è un parcheggio.|بپرس که پارکینگ دارد یا نه.|Do you have parking?|park
#job|4|💼|Colloquio di lavoro|مصاحبه کاری
Tell me a little about yourself.|Di' che lavori nel marketing da cinque anni.|بگو پنج سال است در بازاریابی کار می‌کنی.|I've been working in marketing for five years.|marketing;five/5
Why do you want to leave your current job?|Di' che cerchi nuove sfide.|بگو دنبال چالش‌های تازه هستی.|I'm looking for new challenges.|challeng
What's your greatest strength?|Di' che sei bravo a lavorare in squadra.|بگو در کار گروهی خوب هستی.|I'm good at working in a team.|good at/great at/strong;team
And what about a weakness?|Di' che a volte sei troppo perfezionista.|بگو گاهی بیش از حد کمال‌گرا هستی.|Sometimes I'm too much of a perfectionist.|perfectionist
Do you have any questions for us?|Chiedi quando prenderanno una decisione.|بپرس کی تصمیم می‌گیرند.|When will you make a decision?|when;decision/decide/know/hear
#shop|4|🛍️|Un reclamo in negozio|شکایت در فروشگاه
Hi, how can I help you?|Di' che vuoi restituire queste scarpe.|بگو می‌خواهی این کفش‌ها را پس بدهی.|I'd like to return these shoes.|return/bring back/give back/take back;shoes
What's the problem with them?|Di' che si sono rotte dopo una sola settimana.|بگو بعد از فقط یک هفته خراب شدند.|They broke after just one week.|broke/broken/fell apart/damaged/fall apart;week
Do you have the receipt?|Di' di sì, ed eccolo.|بگو بله، بفرمایید.|Yes, here it is.|yes/here
We can offer you a voucher.|Di' che preferiresti un rimborso.|بگو ترجیح می‌دهی پولت را پس بگیری.|I'd rather have a refund, please.|refund/money back
Let me check with my manager.|Chiedi quanto tempo ci vorrà.|بپرس چقدر طول می‌کشد.|How long will it take?|how long
`;
  const out = []; let cur = null;
  src.trim().split('\n').forEach(l => {
    if (l[0] === '#') { const [id, lv, icon, it, fa] = l.slice(1).split('|'); cur = { id, lv: +lv, icon, it, fa, steps: [] }; out.push(cur); }
    else { const [npc, ti, tf, model, keys] = l.split('|'); cur.steps.push({ npc, task: { it: ti, fa: tf }, model, keys: keys.split(';').map(g => g.split('/')) }); }
  });
  return out;
})();

// frasi dolci del giorno: inglese|italiano|farsi
const SWEET = `
I can't stop thinking about you.|Non riesco a smettere di pensarti.|نمی‌توانم به تو فکر نکنم.
I miss you so much.|Mi manchi tantissimo.|خیلی دلم برایت تنگ شده.
You make me so happy.|Mi rendi così felice.|تو مرا خیلی خوشحال می‌کنی.
You are my favourite person.|Sei la mia persona preferita.|تو آدم مورد علاقه منی.
I'm so lucky to have you.|Sono così fortunato ad averti.|خیلی خوش‌شانسم که تو را دارم.
You mean the world to me.|Sei tutto per me.|تو همه دنیای منی.
I love you more every day.|Ti amo ogni giorno di più.|هر روز بیشتر از قبل دوستت دارم.
You light up my life.|Illumini la mia vita.|تو زندگی‌ام را روشن می‌کنی.
I'm always here for you.|Io ci sono sempre per te.|من همیشه کنارت هستم.
You're my best friend.|Sei la mia migliore amica.|تو بهترین دوست منی.
I can't wait to see you.|Non vedo l'ora di vederti.|برای دیدنت لحظه‌شماری می‌کنم.
You always make me smile.|Mi fai sempre sorridere.|تو همیشه مرا به لبخند می‌آوری.
Every moment with you is special.|Ogni momento con te è speciale.|هر لحظه با تو خاص است.
You're the best thing that ever happened to me.|Sei la cosa più bella che mi sia mai capitata.|تو بهترین اتفاق زندگی منی.
I feel at home when I'm with you.|Mi sento a casa quando sono con te.|وقتی با تو هستم احساس می‌کنم در خانه‌ام.
You have the most beautiful smile.|Hai il sorriso più bello del mondo.|تو زیباترین لبخند دنیا را داری.
I'm proud of you.|Sono fiero di te.|به تو افتخار می‌کنم.
Thank you for being you.|Grazie di essere come sei.|ممنون که خودت هستی.
You're always on my mind.|Sei sempre nei miei pensieri.|همیشه در فکر منی.
My heart is yours.|Il mio cuore è tuo.|قلبم مال توست.
I fall in love with you all over again.|Mi innamoro di te ogni volta di nuovo.|هر بار دوباره عاشقت می‌شوم.
You make every day better.|Rendi ogni giornata migliore.|تو هر روز را بهتر می‌کنی.
I love the way you laugh.|Adoro come ridi.|عاشق خندیدنت هستم.
Being with you is my favourite place.|Stare con te è il mio posto preferito.|کنار تو بودن جای محبوب من است.
You're the reason I smile.|Sei il motivo per cui sorrido.|تو دلیل لبخند منی.
I want to grow old with you.|Voglio invecchiare con te.|می‌خواهم با تو پیر شوم.
You complete me.|Mi completi.|تو مرا کامل می‌کنی.
I believe in you.|Credo in te.|به تو ایمان دارم.
You're my sunshine.|Sei il mio raggio di sole.|تو آفتاب منی.
Sending you a big hug.|Ti mando un grande abbraccio.|یک بغل بزرگ برایت می‌فرستم.
I'm thinking of you right now.|Ti sto pensando proprio adesso.|همین الان دارم به تو فکر می‌کنم.
You make my heart beat faster.|Mi fai battere il cuore più forte.|تو قلبم را تندتر می‌زنی.
With you, everything is easier.|Con te tutto è più facile.|با تو همه چیز آسان‌تر است.
You're the love of my life.|Sei l'amore della mia vita.|تو عشق زندگی منی.
I'll always choose you.|Sceglierò sempre te.|همیشه تو را انتخاب می‌کنم.
Good morning, my love!|Buongiorno, amore mio!|صبح بخیر عشق من!
Sweet dreams, darling.|Sogni d'oro, tesoro.|خواب‌های خوش، عزیزم.
You're so special to me.|Sei così speciale per me.|تو برای من خیلی خاصی.
I love spending time with you.|Adoro passare il tempo con te.|عاشق وقت گذراندن با تو هستم.
You're beautiful inside and out.|Sei bella dentro e fuori.|تو از درون و بیرون زیبایی.
Distance means nothing when someone means everything.|La distanza non conta quando qualcuno è tutto.|وقتی کسی همه چیز است، فاصله معنایی ندارد.
I'm counting the days until I see you.|Conto i giorni che mancano per vederti.|روزها را تا دیدنت می‌شمارم.
You make me want to be a better person.|Mi fai venire voglia di essere una persona migliore.|تو باعث می‌شوی بخواهم آدم بهتری باشم.
I love our little moments together.|Adoro i nostri piccoli momenti insieme.|عاشق لحظه‌های کوچک با هم بودنمان هستم.
You are my happy place.|Sei il mio posto felice.|تو جای شاد منی.
Life is sweeter with you.|La vita è più dolce con te.|زندگی با تو شیرین‌تر است.
I'll love you forever.|Ti amerò per sempre.|برای همیشه دوستت خواهم داشت.
You're worth every effort.|Vali ogni sforzo.|تو ارزش هر تلاشی را داری.
Let's learn together, step by step.|Impariamo insieme, passo dopo passo.|بیا با هم یاد بگیریم، قدم به قدم.
You're doing great, keep going!|Stai andando alla grande, continua così!|عالی پیش می‌روی، ادامه بده!
I can't imagine my life without you.|Non riesco a immaginare la mia vita senza di te.|نمی‌توانم زندگی‌ام را بدون تو تصور کنم.
You're my everything.|Sei il mio tutto.|تو همه چیز منی.
Thinking of you makes my day.|Pensarti mi rende felice la giornata.|فکر کردن به تو روزم را می‌سازد.
I love you to the moon and back.|Ti amo fino alla luna e ritorno.|تا ماه و برگشت دوستت دارم.
You're my favourite hello and my hardest goodbye.|Sei il mio saluto preferito e l'addio più difficile.|تو محبوب‌ترین سلام و سخت‌ترین خداحافظی منی.
Together is my favourite place to be.|Insieme è il mio posto preferito.|با هم بودن جای محبوب من است.
You stole my heart.|Mi hai rubato il cuore.|دلم را دزدیدی.
Every love song reminds me of you.|Ogni canzone d'amore mi ricorda te.|هر آهنگ عاشقانه مرا یاد تو می‌اندازد.
I'm yours, always.|Sono tuo, per sempre.|من همیشه مال توام.
You're my dream come true.|Sei il mio sogno diventato realtà.|تو رؤیای به حقیقت پیوسته منی.
`.trim().split('\n').map(l => { const [en, it, fa] = l.split('|'); return { en, it, fa }; });
