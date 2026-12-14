// English Together – domande del test d'ingresso (8 per livello)
// skill: grammar | vocab | reading | listen | write
// opts: la prima è quella giusta (vengono mescolate) — ans: risposte accettate per le domande da scrivere
const TEST_BANK = [
  // ---------- A1 ----------
  { lv: 0, skill: 'grammar', q: 'She ___ a teacher.', opts: ['is', 'are', 'am', 'be'] },
  { lv: 0, skill: 'grammar', q: 'I ___ two sisters and one brother.', opts: ['have', 'has', 'am', 'having'] },
  { lv: 0, skill: 'grammar', q: 'Where ___ you from?', ans: ['are'], hint: 'a__' },
  { lv: 0, skill: 'vocab', q: 'Monday, Tuesday, ___, Thursday.', opts: ['Wednesday', 'Sunday', 'Friday', 'Saturday'] },
  { lv: 0, skill: 'vocab', q: 'I\'m going to the ___ to buy some medicine.', opts: ['pharmacy', 'library', 'cinema', 'church'] },
  { lv: 0, skill: 'reading', text: 'Hi! I\'m Marco. I\'m 25 and I live in Milan with my sister. I work in a shop near the station.', q: 'Who does Marco live with?', opts: ['His sister', 'His parents', 'Alone', 'His wife'] },
  { lv: 0, skill: 'listen', say: 'My phone number is three, seven, five, two.', q: 'What is the number?', opts: ['3752', '3572', '7352', '3725'] },
  { lv: 0, skill: 'write', q: 'Two plus two is ___.', ans: ['four'], hint: 'f___' },
  // ---------- A2 ----------
  { lv: 1, skill: 'grammar', q: 'She ___ to work by bus every day.', opts: ['goes', 'go', 'going', 'is go'] },
  { lv: 1, skill: 'grammar', q: 'I ___ my keys yesterday, so I couldn\'t get in.', opts: ['lost', 'lose', 'have lose', 'losing'] },
  { lv: 1, skill: 'grammar', q: 'There aren\'t ___ eggs left in the fridge.', ans: ['any'], hint: 'a__' },
  { lv: 1, skill: 'vocab', q: 'I\'m really ___ — I haven\'t eaten anything since breakfast.', opts: ['hungry', 'angry', 'lonely', 'thirsty'] },
  { lv: 1, skill: 'vocab', q: 'Can you ___ me the salt, please?', opts: ['pass', 'borrow', 'take off', 'lend up'] },
  { lv: 1, skill: 'reading', text: 'Tom usually takes the bus to work. Today it is raining heavily, so his wife is driving him to the office.', q: 'How is Tom getting to work today?', opts: ['By car', 'By bus', 'On foot', 'By bike'] },
  { lv: 1, skill: 'listen', say: 'The museum opens at half past nine and closes at five o\'clock.', q: 'What time does the museum open?', opts: ['9:30', '9:00', '5:00', '5:30'] },
  { lv: 1, skill: 'write', q: 'I was born ___ 1995.', ans: ['in'], hint: 'i_' },
  // ---------- B1 ----------
  { lv: 2, skill: 'grammar', q: 'If it rains tomorrow, we ___ at home.', opts: ['will stay', 'would stay', 'stayed', 'are stay'] },
  { lv: 2, skill: 'grammar', q: 'I\'ve lived in this flat ___ ten years.', opts: ['for', 'since', 'from', 'during'] },
  { lv: 2, skill: 'grammar', q: 'That\'s the woman ___ car was stolen last week.', ans: ['whose'], hint: 'w____' },
  { lv: 2, skill: 'vocab', q: 'My sister is very ___: she always makes practical, reasonable decisions.', opts: ['sensible', 'sensitive', 'nervous', 'eventual'] },
  { lv: 2, skill: 'vocab', q: 'Could you ___ my cat while I\'m on holiday?', opts: ['look after', 'look for', 'look up', 'look into'] },
  { lv: 2, skill: 'reading', text: 'Anna wanted the red jacket, but it was too expensive, so she bought a cheaper blue one. A week later she went back to the shop, but the red one had been sold.', q: 'Which jacket does Anna have?', opts: ['The blue one', 'The red one', 'Both jackets', 'Neither jacket'] },
  { lv: 2, skill: 'listen', say: 'I\'m afraid I can\'t come tonight. I\'ve got to finish a report for my boss by tomorrow morning.', q: 'Why can\'t the speaker come?', opts: ['They have work to finish', 'They feel ill', 'They are scared', 'Their boss is coming'] },
  { lv: 2, skill: 'write', q: 'We\'re really looking forward ___ seeing you next week.', ans: ['to'], hint: 't_' },
  // ---------- B1+ ----------
  { lv: 3, skill: 'grammar', q: 'By the time we got to the cinema, the film ___.', opts: ['had already started', 'has already started', 'already starts', 'was already start'] },
  { lv: 3, skill: 'grammar', q: 'He asked me where ___.', opts: ['I lived', 'did I live', 'do I live', 'I do live'] },
  { lv: 3, skill: 'grammar', q: 'If I ___ more free time, I would learn the piano.', ans: ['had'], hint: 'h__' },
  { lv: 3, skill: 'vocab', q: 'We had a terrible ___ about money and didn\'t speak to each other for two days.', opts: ['argument', 'discussion', 'agreement', 'topic'] },
  { lv: 3, skill: 'vocab', q: 'Sorry, we\'ve ___ milk. Could you buy some on your way home?', opts: ['run out of', 'run into', 'run away from', 'run over'] },
  { lv: 3, skill: 'reading', text: 'Although the hotel was only two minutes from the beach, the rooms were tiny and the staff were rather unfriendly. We certainly wouldn\'t stay there again.', q: 'What did the writer think of the hotel overall?', opts: ['Mostly negative', 'Very positive', 'The location was bad', 'The staff were helpful'] },
  { lv: 3, skill: 'listen', say: 'Actually, the meeting has been moved to Thursday, so you don\'t need to come in on Wednesday after all.', q: 'What has happened to the meeting?', opts: ['It is now on Thursday', 'It has been cancelled', 'It is still on Wednesday', 'It happens every day'] },
  { lv: 3, skill: 'write', q: 'She ___ have left already — her coat isn\'t here any more.', ans: ['must'], hint: 'm___' },
  // ---------- B2 ----------
  { lv: 4, skill: 'grammar', q: 'I wish I ___ to the party last night — everyone says it was great.', opts: ['had gone', 'went', 'would go', 'have gone'] },
  { lv: 4, skill: 'grammar', q: 'The bridge ___ when the storm hit, so it was closed.', opts: ['was being repaired', 'was repairing', 'has repaired', 'is repaired'] },
  { lv: 4, skill: 'grammar', q: 'It\'s getting late. It\'s high time we ___ home.', ans: ['went'], hint: 'w___' },
  { lv: 4, skill: 'vocab', q: 'The match was ___ because of the heavy snow.', opts: ['called off', 'called up', 'called back', 'called for'] },
  { lv: 4, skill: 'vocab', q: 'I\'ll ___ the conference, but I may arrive a little late.', opts: ['attend', 'assist', 'frequent', 'expect'] },
  { lv: 4, skill: 'reading', text: 'The new law, which comes into force next month, will require all restaurants to show calorie information on their menus. Critics argue it will hurt small businesses, while supporters claim it will improve public health.', q: 'What do the critics believe?', opts: ['It will harm small businesses', 'It will improve public health', 'It started last month', 'Restaurants already do this'] },
  { lv: 4, skill: 'listen', say: 'Had I known about the traffic, I would have left the house much earlier.', q: 'What does the speaker mean?', opts: ['They didn\'t know about the traffic and left late', 'They knew about the traffic', 'They left very early', 'There was no traffic'] },
  { lv: 4, skill: 'write', q: 'Despite ___ exhausted, she kept on working until midnight.', ans: ['being', 'feeling'], hint: 'b____' },
  // ---------- B2+ ----------
  { lv: 5, skill: 'grammar', q: 'Not only ___ late, but he also forgot the tickets.', opts: ['was he', 'he was', 'he has been', 'did he be'] },
  { lv: 5, skill: 'grammar', q: 'I\'d rather you ___ smoke in the house, if you don\'t mind.', opts: ['didn\'t', 'don\'t', 'won\'t', 'not'] },
  { lv: 5, skill: 'grammar', q: 'The project, ___ was supposed to take a month, ended up taking a year.', ans: ['which'], hint: 'w____' },
  { lv: 5, skill: 'vocab', q: 'His story just doesn\'t ___ up — I think he\'s hiding something.', opts: ['add', 'make', 'put', 'take'] },
  { lv: 5, skill: 'vocab', q: 'She\'s very ___: she always says exactly what she thinks, even if it upsets people.', opts: ['outspoken', 'outgoing', 'outstanding', 'outdated'] },
  { lv: 5, skill: 'reading', text: 'While remote work offers flexibility, many employees report feeling isolated, and some companies have noticed a decline in spontaneous collaboration. As a result, hybrid arrangements are fast becoming the norm.', q: 'Why are hybrid arrangements becoming common?', opts: ['To balance flexibility with collaboration', 'Because remote work has been banned', 'Because employees want to be more isolated', 'Because offices have become cheaper'] },
  { lv: 5, skill: 'listen', say: 'I would have helped you move if you\'d told me — but you never even mentioned it.', q: 'What do we learn from this?', opts: ['The speaker didn\'t know about the move', 'The speaker helped with the move', 'The speaker refused to help', 'The speaker was told about the move'] },
  { lv: 5, skill: 'write', q: 'Hardly ___ I sat down when the phone started ringing.', ans: ['had'], hint: 'h__' },
  // ---------- C1 ----------
  { lv: 6, skill: 'grammar', q: '___ the circumstances, I think we made the right decision.', opts: ['Given', 'Giving', 'Gave', 'To give'] },
  { lv: 6, skill: 'grammar', q: 'Little ___ that his life was about to change for ever.', opts: ['did he know', 'he knew', 'he did know', 'knew he'] },
  { lv: 6, skill: 'grammar', q: 'Should you ___ any further questions, please do not hesitate to contact us.', ans: ['have'], hint: 'h___' },
  { lv: 6, skill: 'vocab', q: 'The talks reached a ___, with neither side willing to compromise.', opts: ['deadlock', 'deadline', 'breakthrough', 'landslide'] },
  { lv: 6, skill: 'vocab', q: 'She\'s so ___ that she checks every single detail three times.', opts: ['meticulous', 'reckless', 'gullible', 'lenient'] },
  { lv: 6, skill: 'reading', text: 'The author\'s argument, though compelling at first glance, rests on a number of assumptions that are never fully examined; consequently, her conclusions seem considerably less robust than she suggests.', q: 'What is the reviewer\'s opinion?', opts: ['The argument is weaker than it first appears', 'The argument is completely convincing', 'The assumptions are carefully examined', 'The conclusions are too modest'] },
  { lv: 6, skill: 'listen', say: 'It\'s not that I don\'t appreciate the offer; it\'s just that the timing couldn\'t be worse.', q: 'How does the speaker feel?', opts: ['Grateful, but it comes at a bad moment', 'Uninterested in the offer', 'Happy that the timing is perfect', 'Ready to accept immediately'] },
  { lv: 6, skill: 'write', q: 'The plan was abandoned ___ to a lack of funding.', ans: ['due', 'owing'], hint: 'd__' },
];
// spiegazioni delle risposte, nello stesso ordine delle domande: italiano | farsi
const TEST_WHY = `
Con he/she/it il verbo to be è is.|با he/she/it فعل to be می‌شود is.
Con I si usa have (has solo con he/she/it).|با I از have استفاده می‌شود (has فقط با he/she/it).
Domanda con to be: Where are you from?|سؤال با to be: Where are you from?
L'ordine dei giorni: Monday, Tuesday, Wednesday, Thursday.|ترتیب روزها: Monday، Tuesday، Wednesday، Thursday.
Le medicine si comprano in farmacia: pharmacy. Library è la biblioteca (falso amico!).|دارو را از داروخانه می‌خرند: pharmacy. library یعنی کتابخانه.
Il testo dice: I live in Milan with my sister.|متن می‌گوید: I live in Milan with my sister.
I numeri detti erano three, seven, five, two: 3752.|عددها three، seven، five، two بودند: 3752.
Two plus two is four (2 + 2 = 4).|Two plus two is four (۲ + ۲ = ۴).
Abitudine (every day) con she: present simple con -es, goes.|عادت (every day) با she: حال ساده با ‎-es، goes.
Yesterday = passato finito: past simple, lose → lost.|yesterday = گذشته تمام‌شده: گذشته ساده، lose → lost.
Frase negativa al plurale: any.|جمله منفی جمع: any.
Non ho mangiato niente: ho fame, hungry. Angry significa arrabbiato.|چیزی نخورده‌ام: گرسنه‌ام، hungry. angry یعنی عصبانی.
A tavola si dice pass me the salt (passami il sale).|سر میز می‌گویند pass me the salt.
Oggi piove e la moglie lo accompagna in macchina: by car.|امروز باران می‌آید و همسرش او را با ماشین می‌برد: by car.
Half past nine = le nove e mezza, 9:30.|half past nine یعنی نه و نیم، 9:30.
Con gli anni si usa in: in 1995.|با سال از in استفاده می‌شود: in 1995.
Primo condizionale: if + presente, will + verbo.|شرطی نوع اول: if + حال، will + فعل.
Dieci anni è una durata: for. Since vuole un punto di partenza (since 2015).|ده سال مدت است: for. since نقطه شروع می‌خواهد.
Whose = di cui / il cui: la macchina della donna.|whose = مال چه کسی / که … اش.
Sensible = assennato, ragionevole. Sensitive = sensibile (falso amico).|sensible یعنی عاقل و منطقی. sensitive یعنی حساس.
Look after = prendersi cura di. Look for = cercare.|look after یعنی مراقبت کردن. look for یعنی دنبال چیزی گشتن.
La rossa era cara, ha comprato quella blu; poi la rossa è stata venduta.|قرمز گران بود و آبی را خرید؛ بعد قرمز فروخته شد.
Deve finire un report per il capo: ha del lavoro da finire.|باید گزارشی برای رئیسش تمام کند: کار دارد.
Look forward to + -ing: il to è una preposizione.|look forward to + ing: این to حرف اضافه است.
Il film era iniziato prima del nostro arrivo: past perfect.|فیلم قبل از رسیدن ما شروع شده بود: گذشته کامل.
Domanda indiretta: niente inversione e tempo al passato, where I lived.|سؤال غیرمستقیم: بدون جابه‌جایی و با زمان گذشته، where I lived.
Secondo condizionale: if + past simple, would + verbo.|شرطی نوع دوم: if + گذشته ساده، would + فعل.
Argument = litigio. Discussion = conversazione; topic = argomento (falso amico).|argument یعنی دعوا. topic یعنی موضوع.
Run out of = finire una scorta (non c'è più latte).|run out of یعنی تمام شدن چیزی (شیر تمام شده).
Camere piccole e personale scortese, non ci tornerebbe: giudizio negativo.|اتاق‌های کوچک و کارکنان بداخلاق، دیگر برنمی‌گردد: نظر منفی.
La riunione è stata spostata a giovedì (moved to Thursday).|جلسه به پنج‌شنبه منتقل شده (moved to Thursday).
Must have + participio = deduzione quasi certa sul passato.|must have + اسم مفعول = استنتاج تقریباً قطعی درباره گذشته.
Rimpianto sul passato: wish + past perfect.|حسرت درباره گذشته: wish + گذشته کامل.
Il ponte era in riparazione (passivo continuo): was being repaired.|پل در حال تعمیر بود (مجهول استمراری): was being repaired.
It's high time + soggetto + past simple.|It's high time + فاعل + گذشته ساده.
Call off = annullare (la partita è stata annullata).|call off یعنی لغو کردن.
Attend = partecipare a. Assist = aiutare (falso amico).|attend یعنی شرکت کردن. assist یعنی کمک کردن.
I critici dicono che danneggerà le piccole imprese.|منتقدان می‌گویند به کسب‌وکارهای کوچک آسیب می‌زند.
Had I known = if I had known: non sapeva del traffico ed è partito tardi.|Had I known یعنی if I had known: از ترافیک خبر نداشت و دیر راه افتاد.
Despite + -ing: despite being (o feeling) exhausted.|despite + ing: despite being exhausted.
Not only a inizio frase vuole l'inversione: was he.|Not only در ابتدای جمله جابه‌جایی می‌خواهد: was he.
Would rather + altra persona + past simple: didn't.|would rather + شخص دیگر + گذشته ساده: didn't.
Relativa non restrittiva (tra virgole) su una cosa: which (mai that).|جمله وصفی بین دو ویرگول برای چیز: which.
Doesn't add up = non torna, non ha senso.|doesn't add up یعنی جور درنمی‌آید.
Outspoken = schietto, dice ciò che pensa. Outgoing = estroverso.|outspoken یعنی رک. outgoing یعنی برون‌گرا.
Uniscono flessibilità e collaborazione spontanea.|انعطاف و همکاری را با هم ترکیب می‌کنند.
Ti avrei aiutato se me l'avessi detto: non sapeva del trasloco.|اگر گفته بودی کمک می‌کردم: از اسباب‌کشی خبر نداشت.
Hardly had + soggetto + participio… when.|Hardly had + فاعل + اسم مفعول… when.
Given = considerate (le circostanze).|given یعنی با توجه به.
Little a inizio frase vuole l'inversione: did he know.|Little در ابتدای جمله جابه‌جایی می‌خواهد: did he know.
Should you have = if you have (stile formale).|Should you have یعنی if you have (رسمی).
Deadlock = stallo. Deadline = scadenza.|deadlock یعنی بن‌بست. deadline یعنی مهلت.
Meticulous = meticoloso, attento a ogni dettaglio.|meticulous یعنی بسیار دقیق.
Convincente a prima vista, ma meno solido di quanto sembri.|در نگاه اول قانع‌کننده، ولی ضعیف‌تر از آنچه به نظر می‌رسد.
Apprezza l'offerta, ma il momento non potrebbe essere peggiore.|از پیشنهاد ممنون است، ولی زمانش بدترین زمان ممکن است.
Due to (o owing to) = a causa di.|due to یعنی به دلیل.
`.trim().split('\n').map(l => { const [it, fa] = l.split('|'); return { it, fa }; });
TEST_BANK.forEach((q, i) => q.why = TEST_WHY[i]);
// domande in più (dicembre 2026): ogni test ne pesca a caso, così non sono sempre le stesse
TEST_BANK.push(...[
  {"lv": 0, "skill": "grammar", "q": "They ___ from Spain.", "opts": ["are", "is", "am", "be"], "why": {"it": "Con they si usa are.", "fa": "با they از are استفاده می‌شود."}},
  {"lv": 0, "skill": "grammar", "q": "___ your brother like football?", "opts": ["Does", "Do", "Is", "Are"], "why": {"it": "Domanda al present simple con he (your brother): Does.", "fa": "سؤال حال ساده با he (your brother): Does."}},
  {"lv": 0, "skill": "grammar", "q": "This is my friend. ___ name is Paul.", "opts": ["His", "He", "Him", "He's"], "why": {"it": "Aggettivo possessivo di he: his.", "fa": "صفت ملکی he: his."}},
  {"lv": 0, "skill": "grammar", "q": "Which sentence is correct?", "opts": ["She doesn't like milk.", "She don't like milk.", "She not like milk.", "She doesn't likes milk."], "why": {"it": "Con she: doesn't + verbo base, senza -s.", "fa": "با she: doesn't + فعل ساده، بدون ‎-s."}},
  {"lv": 0, "skill": "grammar", "q": "There ___ three cats in the garden.", "ans": ["are"], "hint": "a__", "why": {"it": "Più cose: there are.", "fa": "چند چیز: there are."}},
  {"lv": 0, "skill": "vocab", "q": "My father's mother is my ___.", "opts": ["grandmother", "aunt", "sister", "cousin"], "why": {"it": "La madre di tuo padre è la nonna: grandmother.", "fa": "مادرِ پدر می‌شود مادربزرگ: grandmother."}},
  {"lv": 0, "skill": "vocab", "q": "What does \"cheap\" mean?", "opts": ["not expensive", "very big", "very old", "not clean"], "why": {"it": "Cheap = economico, che costa poco.", "fa": "cheap یعنی ارزان."}},
  {"lv": 0, "skill": "reading", "text": "Lucy gets up at seven. She has breakfast and goes to school by bike. She finishes school at three.", "q": "How does Lucy go to school?", "opts": ["By bike", "By bus", "On foot", "By car"], "why": {"it": "Il testo dice: goes to school by bike.", "fa": "متن می‌گوید: goes to school by bike."}},
  {"lv": 0, "skill": "reading", "text": "The shop is open from Monday to Saturday. On Sunday it is closed.", "q": "When is the shop closed?", "opts": ["On Sunday", "On Monday", "On Saturday", "Every day"], "why": {"it": "Il testo dice: On Sunday it is closed.", "fa": "متن می‌گوید: On Sunday it is closed."}},
  {"lv": 0, "skill": "listen", "say": "I'd like a coffee and two sandwiches, please.", "q": "What does the person want?", "opts": ["A coffee and two sandwiches", "Two coffees and a sandwich", "A tea and two sandwiches", "Two coffees"], "why": {"it": "Ha detto: a coffee and two sandwiches.", "fa": "گفت: a coffee and two sandwiches."}},
  {"lv": 0, "skill": "listen", "say": "It's very cold today. Take your coat!", "q": "What is the weather like?", "opts": ["Cold", "Hot", "Rainy", "Windy"], "why": {"it": "Ha detto: It's very cold today.", "fa": "گفت: It's very cold today."}},
  {"lv": 0, "skill": "write", "q": "The opposite of \"big\" is ___.", "ans": ["small", "little"], "hint": "s____", "why": {"it": "Il contrario di big è small.", "fa": "متضاد big می‌شود small."}},
  {"lv": 1, "skill": "grammar", "q": "I ___ TV when you called me.", "opts": ["was watching", "watched", "am watching", "watch"], "why": {"it": "Azione in corso interrotta da un'altra: past continuous.", "fa": "کار در جریان که با کار دیگری قطع شد: گذشته استمراری."}},
  {"lv": 1, "skill": "grammar", "q": "This bag is ___ than that one.", "opts": ["heavier", "more heavy", "heavyer", "the heaviest"], "why": {"it": "Aggettivo corto in -y: heavy → heavier.", "fa": "صفت کوتاه با ‎-y: heavy → heavier."}},
  {"lv": 1, "skill": "grammar", "q": "We ___ to the cinema tonight. We've got the tickets.", "opts": ["are going", "go", "went", "goes"], "why": {"it": "Programma già organizzato: present continuous.", "fa": "برنامه از قبل هماهنگ‌شده: حال استمراری."}},
  {"lv": 1, "skill": "grammar", "q": "Which sentence is correct?", "opts": ["Did you see the match yesterday?", "Did you saw the match yesterday?", "You did see the match yesterday?", "Saw you the match yesterday?"], "why": {"it": "Dopo did il verbo resta base: Did you see…?", "fa": "بعد از did فعل ساده می‌ماند: Did you see…?"}},
  {"lv": 1, "skill": "grammar", "q": "How ___ money do you need?", "ans": ["much"], "hint": "m___", "why": {"it": "Money non è numerabile: how much.", "fa": "money غیرقابل شمارش است: how much."}},
  {"lv": 1, "skill": "vocab", "q": "I can't find my keys. Can you help me ___ for them?", "opts": ["look", "see", "watch", "find"], "why": {"it": "Cercare = look for.", "fa": "دنبال چیزی گشتن = look for."}},
  {"lv": 1, "skill": "vocab", "q": "What does \"borrow\" mean?", "opts": ["take something and give it back later", "give something as a present", "buy something cheap", "lose something"], "why": {"it": "Borrow = prendere in prestito.", "fa": "borrow یعنی قرض گرفتن."}},
  {"lv": 1, "skill": "reading", "text": "Dear Sam, thanks for the invitation! I'd love to come to your party, but I'm working on Saturday until eight. I'll come after that. Jenny", "q": "What will Jenny do?", "opts": ["Arrive late at the party", "Not go to the party", "Arrive early", "Work all night"], "why": {"it": "Dice che lavora fino alle otto e verrà dopo.", "fa": "می‌گوید تا ساعت هشت کار می‌کند و بعد می‌آید."}},
  {"lv": 1, "skill": "reading", "text": "The 10:15 train to London is cancelled. Passengers can take the 10:45 train from platform 3.", "q": "What should passengers do?", "opts": ["Take the 10:45 train", "Wait for the 10:15 train", "Go to platform 10", "Take a bus"], "why": {"it": "Il treno delle 10:15 è cancellato: si prende quello delle 10:45.", "fa": "قطار ۱۰:۱۵ لغو شده: باید قطار ۱۰:۴۵ را گرفت."}},
  {"lv": 1, "skill": "listen", "say": "Turn left at the bank, and the post office is on your right, next to the bakery.", "q": "Where is the post office?", "opts": ["Next to the bakery", "Next to the bank", "On the left", "Opposite the bakery"], "why": {"it": "Ha detto: next to the bakery.", "fa": "گفت: next to the bakery."}},
  {"lv": 1, "skill": "listen", "say": "Sorry, I'm going to be late. The traffic is terrible this morning.", "q": "Why will the speaker be late?", "opts": ["Because of the traffic", "Because they woke up late", "Because the bus didn't come", "Because they're ill"], "why": {"it": "Ha detto: The traffic is terrible.", "fa": "گفت: The traffic is terrible."}},
  {"lv": 1, "skill": "write", "q": "I've never ___ to Japan, but I'd love to go.", "ans": ["been"], "hint": "b___", "why": {"it": "Esperienza: have been to (essere stato in un posto).", "fa": "تجربه: have been to (جایی رفته بودن)."}},
  {"lv": 2, "skill": "grammar", "q": "You ___ wear a helmet. It's the law.", "opts": ["have to", "don't have to", "shouldn't", "might"], "why": {"it": "Obbligo che viene da una regola: have to.", "fa": "اجباری که از قانون می‌آید: have to."}},
  {"lv": 2, "skill": "grammar", "q": "This house ___ in 1890.", "opts": ["was built", "built", "has build", "is building"], "why": {"it": "Passivo al passato: was + participio.", "fa": "مجهول گذشته: was + اسم مفعول."}},
  {"lv": 2, "skill": "grammar", "q": "She said she ___ tired.", "opts": ["was", "is being", "were", "has"], "why": {"it": "Discorso indiretto: is → was.", "fa": "نقل قول غیرمستقیم: is → was."}},
  {"lv": 2, "skill": "grammar", "q": "Which sentence is correct?", "opts": ["I'm used to getting up early.", "I'm used to get up early.", "I use to getting up early.", "I'm using to get up early."], "why": {"it": "Be used to + -ing = essere abituati.", "fa": "be used to + ing یعنی عادت داشتن."}},
  {"lv": 2, "skill": "grammar", "q": "I've been waiting ___ two o'clock.", "ans": ["since"], "hint": "s____", "why": {"it": "Punto di partenza (le due): since.", "fa": "نقطه شروع (ساعت دو): since."}},
  {"lv": 2, "skill": "vocab", "q": "The film was so ___ that I fell asleep.", "opts": ["boring", "bored", "interested", "exciting"], "why": {"it": "Boring = noioso (la cosa). Bored = annoiato (la persona).", "fa": "boring یعنی خسته‌کننده (چیز). bored یعنی حوصله‌سررفته (آدم)."}},
  {"lv": 2, "skill": "vocab", "q": "What does \"put off\" a meeting mean?", "opts": ["move it to a later time", "cancel it forever", "start it early", "organise it"], "why": {"it": "Put off = rimandare.", "fa": "put off یعنی عقب انداختن."}},
  {"lv": 2, "skill": "reading", "text": "Most people think that cats sleep a lot because they are lazy. In fact, sleeping helps them save energy for hunting, which needs short bursts of great effort.", "q": "Why do cats sleep a lot, according to the text?", "opts": ["To save energy for hunting", "Because they are lazy", "Because they are often ill", "Because they hunt at night"], "why": {"it": "Il testo dice che dormire li aiuta a risparmiare energia per cacciare.", "fa": "متن می‌گوید خوابیدن به آن‌ها کمک می‌کند انرژی برای شکار ذخیره کنند."}},
  {"lv": 2, "skill": "reading", "text": "Free guided tours of the castle run every hour from 10 am. Booking is not necessary, but groups of more than ten people should call in advance.", "q": "Who needs to call before visiting?", "opts": ["Large groups", "Everyone", "Nobody", "People who want a guide"], "why": {"it": "Solo i gruppi di più di dieci persone devono chiamare.", "fa": "فقط گروه‌های بیش از ده نفر باید زنگ بزنند."}},
  {"lv": 2, "skill": "listen", "say": "I used to play tennis every weekend, but since I hurt my knee I've taken up swimming instead.", "q": "What sport does the speaker do now?", "opts": ["Swimming", "Tennis", "Running", "Nothing"], "why": {"it": "Ha detto: I've taken up swimming instead.", "fa": "گفت: I've taken up swimming instead."}},
  {"lv": 2, "skill": "listen", "say": "If you don't hurry up, we'll miss the beginning of the film.", "q": "What does the speaker want?", "opts": ["The other person to be quicker", "To watch another film", "To stay at home", "To arrive late"], "why": {"it": "Hurry up = sbrigati, altrimenti perdiamo l'inizio.", "fa": "hurry up یعنی عجله کن، وگرنه شروع فیلم را از دست می‌دهیم."}},
  {"lv": 2, "skill": "write", "q": "He's the man ___ helped me when my car broke down.", "ans": ["who", "that"], "hint": "w__", "why": {"it": "Pronome relativo per persone: who (o that).", "fa": "ضمیر موصولی برای آدم‌ها: who (یا that)."}},
  {"lv": 3, "skill": "grammar", "q": "I'd better go now, ___ I'll miss my train.", "opts": ["otherwise", "unless", "although", "however"], "why": {"it": "Otherwise = altrimenti.", "fa": "otherwise یعنی وگرنه."}},
  {"lv": 3, "skill": "grammar", "q": "The report ___ by Friday, so don't worry.", "opts": ["will be finished", "will finish", "is finishing", "finishes"], "why": {"it": "Passivo al futuro: will be + participio.", "fa": "مجهول آینده: will be + اسم مفعول."}},
  {"lv": 3, "skill": "grammar", "q": "She asked me if I ___ help her the next day.", "opts": ["could", "can", "will", "may"], "why": {"it": "Discorso indiretto: can → could.", "fa": "نقل قول غیرمستقیم: can → could."}},
  {"lv": 3, "skill": "grammar", "q": "Which sentence is correct?", "opts": ["I've been working here for three years.", "I'm working here for three years.", "I work here since three years.", "I've been working here since three years."], "why": {"it": "Durata fino a oggi: present perfect continuous + for.", "fa": "مدت تا امروز: حال کامل استمراری + for."}},
  {"lv": 3, "skill": "grammar", "q": "If I ___ known you were ill, I would have visited you.", "ans": ["had"], "hint": "h__", "why": {"it": "Terzo condizionale: if + past perfect.", "fa": "شرطی نوع سوم: if + گذشته کامل."}},
  {"lv": 3, "skill": "vocab", "q": "I'm not sure what to do. Can I ask for your ___?", "opts": ["advice", "advise", "suggest", "opinions of"], "why": {"it": "Advice è il nome (consiglio), advise è il verbo.", "fa": "advice اسم است (توصیه)، advise فعل."}},
  {"lv": 3, "skill": "vocab", "q": "What does \"get over\" something mean?", "opts": ["recover from it", "jump on it", "forget it quickly", "understand it"], "why": {"it": "Get over = superare (una malattia, una delusione).", "fa": "get over یعنی کنار آمدن یا بهبود یافتن."}},
  {"lv": 3, "skill": "reading", "text": "Our new app helps you plan meals for the week. It suggests recipes based on what is already in your fridge, which means less food is thrown away.", "q": "What is the main advantage of the app?", "opts": ["It reduces food waste", "It delivers food", "It makes food cheaper", "It teaches cooking"], "why": {"it": "Dice che si butta via meno cibo.", "fa": "می‌گوید غذای کمتری دور ریخته می‌شود."}},
  {"lv": 3, "skill": "reading", "text": "I'd been looking forward to the concert for months, so I was really disappointed when the band cancelled at the last minute because the singer had lost her voice.", "q": "Why was the concert cancelled?", "opts": ["The singer was unable to sing", "Not enough tickets were sold", "The writer was ill", "The weather was bad"], "why": {"it": "La cantante aveva perso la voce.", "fa": "خواننده صدایش را از دست داده بود."}},
  {"lv": 3, "skill": "listen", "say": "You don't need to bring anything. We've got plenty of food, but if you want, you could bring something to drink.", "q": "What can the guest bring?", "opts": ["Something to drink", "Some food", "Nothing at all", "A dessert"], "why": {"it": "Ha detto: you could bring something to drink.", "fa": "گفت: you could bring something to drink."}},
  {"lv": 3, "skill": "listen", "say": "I wish I hadn't bought this phone. The battery hardly lasts half a day.", "q": "How does the speaker feel about the phone?", "opts": ["They regret buying it", "They love it", "They want another one like it", "They haven't bought it yet"], "why": {"it": "I wish I hadn't = vorrei non averlo fatto: rimpianto.", "fa": "I wish I hadn't یعنی کاش نکرده بودم: پشیمانی."}},
  {"lv": 3, "skill": "write", "q": "It's no use ___ about it now. It's too late.", "ans": ["worrying", "complaining", "crying"], "hint": "w_______", "why": {"it": "It's no use + -ing = è inutile fare qualcosa.", "fa": "It's no use + ing یعنی فایده ندارد."}},
  {"lv": 4, "skill": "grammar", "q": "By the end of next year, I ___ here for a decade.", "opts": ["will have worked", "will work", "am working", "have worked"], "why": {"it": "Future perfect: azione completata entro un momento futuro.", "fa": "آینده کامل: کاری که تا لحظه‌ای در آینده کامل می‌شود."}},
  {"lv": 4, "skill": "grammar", "q": "He must ___ the bus: he's usually on time.", "opts": ["have missed", "miss", "missed", "be missing"], "why": {"it": "Deduzione sul passato: must have + participio.", "fa": "استنتاج درباره گذشته: must have + اسم مفعول."}},
  {"lv": 4, "skill": "grammar", "q": "___ the rain, we went for a walk.", "opts": ["Despite", "Although", "However", "Even"], "why": {"it": "Despite + nome (the rain). Although vuole una frase intera.", "fa": "despite + اسم. although یک جمله کامل می‌خواهد."}},
  {"lv": 4, "skill": "grammar", "q": "Which sentence is correct?", "opts": ["I'm not used to working at night.", "I didn't use to working at night.", "I'm not use to work at night.", "I'm not used to work at night."], "why": {"it": "Be used to + -ing: I'm not used to working.", "fa": "be used to + ing: I'm not used to working."}},
  {"lv": 4, "skill": "grammar", "q": "You ___ have told me! I would have helped you.", "ans": ["should"], "hint": "s_____", "why": {"it": "Should have = avresti dovuto (rimprovero).", "fa": "should have یعنی باید ... می‌کردی (سرزنش)."}},
  {"lv": 4, "skill": "vocab", "q": "The company had to ___ 200 workers because of the crisis.", "opts": ["lay off", "lay down", "lay out", "lay in"], "why": {"it": "Lay off = licenziare per mancanza di lavoro.", "fa": "lay off یعنی تعدیل کردن کارکنان."}},
  {"lv": 4, "skill": "vocab", "q": "What does \"reluctant\" mean?", "opts": ["not wanting to do something", "very happy", "extremely tired", "well prepared"], "why": {"it": "Reluctant = riluttante, poco disposto.", "fa": "reluctant یعنی بی‌میل."}},
  {"lv": 4, "skill": "reading", "text": "Contrary to popular belief, multitasking rarely saves time. Studies show that switching between tasks reduces concentration and increases the number of mistakes people make.", "q": "What do the studies show?", "opts": ["Multitasking leads to more mistakes", "Multitasking saves time", "People concentrate better when switching tasks", "Most people never multitask"], "why": {"it": "Il testo dice che passare da un compito all'altro aumenta gli errori.", "fa": "متن می‌گوید جابه‌جا شدن بین کارها اشتباه‌ها را بیشتر می‌کند."}},
  {"lv": 4, "skill": "reading", "text": "The museum will remain closed for refurbishment until further notice. Season ticket holders will have their membership extended accordingly.", "q": "What will happen to season tickets?", "opts": ["They will be extended", "They will be cancelled", "They will be refunded immediately", "Nothing will change"], "why": {"it": "La durata dell'abbonamento verrà prolungata.", "fa": "اعتبار کارت فصلی تمدید می‌شود."}},
  {"lv": 4, "skill": "listen", "say": "I'm not saying the plan is bad, but we'd need far more money than we've got to make it work.", "q": "What is the speaker's problem with the plan?", "opts": ["It is too expensive", "It is a bad idea", "It is too slow", "It is too simple"], "why": {"it": "Servirebbero molti più soldi di quelli che hanno.", "fa": "پول خیلی بیشتری از آنچه دارند لازم است."}},
  {"lv": 4, "skill": "listen", "say": "Had it not been for your help, I'd never have finished on time.", "q": "What does the speaker mean?", "opts": ["Your help made it possible to finish on time", "I finished late", "I didn't need your help", "You didn't help me"], "why": {"it": "Had it not been for = se non fosse stato per: grazie al tuo aiuto ho finito.", "fa": "had it not been for یعنی اگر نبود: به لطف کمک تو تمام کردم."}},
  {"lv": 4, "skill": "write", "q": "She apologised ___ being late.", "ans": ["for"], "hint": "f__", "why": {"it": "Apologise for + -ing.", "fa": "apologise for + ing."}},
  {"lv": 5, "skill": "grammar", "q": "No sooner ___ arrived than it started to rain.", "opts": ["had we", "we had", "did we", "we have"], "why": {"it": "No sooner + inversione con il past perfect.", "fa": "no sooner + جابه‌جایی با گذشته کامل."}},
  {"lv": 5, "skill": "grammar", "q": "It's essential that every student ___ the form.", "opts": ["complete", "completes", "completed", "will complete"], "why": {"it": "Dopo it's essential that si usa il verbo base (congiuntivo).", "fa": "بعد از it's essential that از فعل ساده استفاده می‌شود."}},
  {"lv": 5, "skill": "grammar", "q": "If I hadn't missed the flight, I ___ in Rome now.", "opts": ["would be", "would have been", "will be", "am"], "why": {"it": "Condizionale misto: passato → presente.", "fa": "شرطی ترکیبی: گذشته → حال."}},
  {"lv": 5, "skill": "grammar", "q": "Which sentence is correct?", "opts": ["He is said to be very rich.", "He is said being very rich.", "He says to be very rich.", "It is said him to be very rich."], "why": {"it": "Passivo impersonale: He is said to be…", "fa": "مجهول غیرشخصی: He is said to be…"}},
  {"lv": 5, "skill": "grammar", "q": "I'd rather you ___ tell anyone about it.", "ans": ["didn't"], "hint": "d_____", "why": {"it": "Would rather + persona + past: I'd rather you didn't.", "fa": "would rather + شخص + گذشته: I'd rather you didn't."}},
  {"lv": 5, "skill": "vocab", "q": "The new manager has ___ a lot of changes since she arrived.", "opts": ["brought about", "brought up", "brought in for", "brought off"], "why": {"it": "Bring about = causare, provocare.", "fa": "bring about یعنی باعث شدن."}},
  {"lv": 5, "skill": "vocab", "q": "What does \"take something for granted\" mean?", "opts": ["not appreciate it because it's always there", "borrow it", "refuse it politely", "give it as a gift"], "why": {"it": "Dare per scontato.", "fa": "چیزی را بدیهی فرض کردن و قدرش را ندانستن."}},
  {"lv": 5, "skill": "reading", "text": "The council's decision to close the town centre to cars was initially met with fierce opposition from shopkeepers. Two years on, however, the number of shoppers has risen by 30% and most have changed their minds.", "q": "How do most shopkeepers feel now?", "opts": ["They support the decision", "They still oppose it", "They have closed their shops", "They have no opinion"], "why": {"it": "La maggior parte ha cambiato idea dopo l'aumento dei clienti.", "fa": "بیشتر آن‌ها نظرشان عوض شده است."}},
  {"lv": 5, "skill": "reading", "text": "Whereas earlier generations tended to stay with one employer for decades, today's workers change jobs frequently, often in search of better pay or a healthier work-life balance.", "q": "What is the main difference described?", "opts": ["People now change jobs more often", "People now earn less", "Earlier generations worked less", "Employers prefer older workers"], "why": {"it": "Oggi si cambia lavoro più spesso.", "fa": "امروز مردم بیشتر شغل عوض می‌کنند."}},
  {"lv": 5, "skill": "listen", "say": "Frankly, I'd have thought someone with his experience would have known better.", "q": "What does the speaker think?", "opts": ["He should have acted more wisely", "He has no experience", "He acted very wisely", "He knows a lot about the topic"], "why": {"it": "Would have known better = avrebbe dovuto comportarsi con più giudizio.", "fa": "would have known better یعنی باید عاقلانه‌تر رفتار می‌کرد."}},
  {"lv": 5, "skill": "listen", "say": "We were going to go hiking, but in the end we called it off because of the forecast.", "q": "What happened?", "opts": ["They cancelled the hike", "They went hiking", "They moved it to the next day", "The forecast was good"], "why": {"it": "Call off = annullare.", "fa": "call off یعنی لغو کردن."}},
  {"lv": 5, "skill": "write", "q": "Under no circumstances ___ you open this door.", "ans": ["should", "must"], "hint": "s_____", "why": {"it": "Under no circumstances + inversione: should you.", "fa": "under no circumstances + جابه‌جایی: should you."}},
  {"lv": 6, "skill": "grammar", "q": "___ he arrived earlier, he would have met the director.", "opts": ["Had", "If", "Should", "Were"], "why": {"it": "Inversione formale: Had he arrived = If he had arrived.", "fa": "جابه‌جایی رسمی: Had he arrived = If he had arrived."}},
  {"lv": 6, "skill": "grammar", "q": "It was only when I got home ___ I realised I'd lost my wallet.", "opts": ["that", "when", "which", "what"], "why": {"it": "Frase enfatica: It was only when… that…", "fa": "جمله تأکیدی: It was only when… that…"}},
  {"lv": 6, "skill": "grammar", "q": "___ finished the report, she sent it to her manager.", "opts": ["Having", "Had", "To have", "Being"], "why": {"it": "Having + participio = dopo aver…", "fa": "having + اسم مفعول یعنی بعد از اینکه…"}},
  {"lv": 6, "skill": "grammar", "q": "Which sentence is correct?", "opts": ["Were I in your position, I would resign.", "Was I in your position, I would resign.", "If I were in your position, I resign.", "Were I in your position, I will resign."], "why": {"it": "Inversione formale: Were I… = If I were…", "fa": "جابه‌جایی رسمی: Were I… = If I were…"}},
  {"lv": 6, "skill": "grammar", "q": "So difficult ___ the exam that only a few students passed.", "ans": ["was"], "hint": "w__", "why": {"it": "So + aggettivo a inizio frase vuole l'inversione: So difficult was the exam…", "fa": "so + صفت در ابتدای جمله جابه‌جایی می‌خواهد."}},
  {"lv": 6, "skill": "vocab", "q": "His explanation was so ___ that nobody could follow it.", "opts": ["convoluted", "concise", "straightforward", "lucid"], "why": {"it": "Convoluted = contorto, complicato.", "fa": "convoluted یعنی پیچیده و درهم."}},
  {"lv": 6, "skill": "vocab", "q": "What does \"pay lip service to\" an idea mean?", "opts": ["say you support it without really acting on it", "criticise it openly", "pay for it", "explain it clearly"], "why": {"it": "Appoggiare a parole ma non nei fatti.", "fa": "فقط در حرف حمایت کردن، نه در عمل."}},
  {"lv": 6, "skill": "reading", "text": "Supporters of the four-day week claim it boosts productivity, yet the evidence remains largely anecdotal, drawn from small-scale trials in sectors where output is notoriously difficult to measure.", "q": "What is the writer's view of the evidence?", "opts": ["It is not yet convincing", "It clearly proves the claim", "It comes from large studies", "It shows productivity falls"], "why": {"it": "Le prove sono aneddotiche e poco solide.", "fa": "شواهد بیشتر نقل‌قولی است و هنوز قانع‌کننده نیست."}},
  {"lv": 6, "skill": "reading", "text": "Far from being a passing fad, the revival of vinyl records reflects a broader desire among younger listeners for tangible, collectable objects in an increasingly digital world.", "q": "According to the text, why are vinyl records popular again?", "opts": ["People want physical objects", "It is just a short trend", "They sound better than digital music", "They are cheaper"], "why": {"it": "Riflette il desiderio di oggetti fisici, non è una moda passeggera.", "fa": "نشان‌دهنده تمایل به اشیای فیزیکی است، نه یک مد زودگذر."}},
  {"lv": 6, "skill": "listen", "say": "I'm all for innovation, but rushing this out before it's been properly tested strikes me as asking for trouble.", "q": "What is the speaker's opinion?", "opts": ["Launching it too early is risky", "Innovation is a bad thing", "It has been tested enough", "It should be launched now"], "why": {"it": "Asking for trouble = andare in cerca di guai: è rischioso.", "fa": "asking for trouble یعنی دنبال دردسر گشتن: پرخطر است."}},
  {"lv": 6, "skill": "listen", "say": "Needless to say, the figures we were given bore little resemblance to the actual costs.", "q": "What does the speaker mean?", "opts": ["The real costs were very different", "The figures were accurate", "Costs were lower than expected", "They weren't given any figures"], "why": {"it": "Bore little resemblance = erano molto diversi.", "fa": "bore little resemblance یعنی خیلی متفاوت بود."}},
  {"lv": 6, "skill": "write", "q": "She has a real ___ for languages: she speaks six of them.", "ans": ["flair", "gift", "talent"], "hint": "f____", "why": {"it": "Have a flair (o gift, talent) for = avere un talento per.", "fa": "have a flair for یعنی استعداد داشتن برای."}}
]);

