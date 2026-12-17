// English Together – letture del percorso: una per unità, alla fine dell'unità
// =id|livello|titolo dell'unità (come in curriculum.js)|icona|titolo inglese
// E testo inglese (britannico: l'americano lo fa l'app) · I italiano · F farsi
// ? domanda|risposta giusta|sbagliata|sbagliata
// > domanda per te|compito in italiano|compito in farsi|esempio di risposta
const READINGS_SRC = `
=r_hello|0|Saluti e cortesia|👋|At the café
E "Good morning, Tom!" "Good morning, Anna! How are you?" "I'm fine, thank you. And you?" "I'm cold, but I'm happy. A coffee, please." "Here you are." "Thank you very much!" "You're welcome. Have a nice day!" "You too. Goodbye!"
I "Buongiorno, Tom!" "Buongiorno, Anna! Come stai?" "Bene, grazie. E tu?" "Ho freddo, ma sono contento. Un caffè, per favore." "Ecco a te." "Grazie mille!" "Prego. Buona giornata!" "Anche a te. Arrivederci!"
F «صبح بخیر، تام!» «صبح بخیر، آنا! حالت چطور است؟» «خوبم، ممنون. تو چطوری؟» «سردم است، اما خوشحالم. یک قهوه، لطفاً.» «بفرما.» «خیلی ممنون!» «خواهش می‌کنم. روز خوبی داشته باشی!» «تو هم همین‌طور. خداحافظ!»
? Is Anna sad?|No, she is fine.|Yes, she is sad.|Yes, she is very sad.
? Is Tom happy?|Yes, he is happy.|No, he is sad.|No, he isn't happy.
? Is it night?|No, it's morning.|Yes, it's night.|Yes, it's a bad night.
> Good morning! How are you?|Rispondi al saluto e di' come stai.|جواب سلام را بده و بگو حالت چطور است.|Good morning! I'm fine, thank you. And you?
=r_me|0|I numeri|🙋|My new friend
E This is Maria. She is from Spain, but now she is in London. She is twenty-five. She is a student. Her brother Carlos is a doctor. He is from Spain too. Maria and Carlos are very nice.
I Questa è Maria. È spagnola, ma adesso è a Londra. Ha venticinque anni. È una studentessa. Suo fratello Carlos è un medico. Anche lui è spagnolo. Maria e Carlos sono molto simpatici.
F این ماریا است. او اهل اسپانیا است، اما الان در لندن است. او بیست‌وپنج سال دارد. او دانشجو است. برادرش کارلوس پزشک است. او هم اهل اسپانیا است. ماریا و کارلوس خیلی خوب هستند.
? Where is Maria from?|Spain|England|Italy
? What is Carlos's job?|He is a doctor.|He is a student.|He is a teacher.
? How old is Maria?|Twenty-five|Fifteen|Thirty-five
> Who are you? Say your name, where you are from and how old you are.|Presentati: nome, provenienza ed età.|خودت را معرفی کن: اسم، اهل کجا و چند سال.|My name is Hasti. I'm from Iran and I'm thirty.
=r_whose|0|Fare domande|🎒|Whose bag is it?
E "Is this your bag, Leo?" "No, Anna, it isn't my bag. This is my bag. That's Sam's bag." "And these keys? Are they your keys?" "Yes, they're my keys. Thank you!" "And whose phone is this?" "It's my phone, Leo. It's a great phone!"
I "È tua questa borsa, Leo?" "No, Anna, non è la mia borsa. La mia borsa è questa. Quella è la borsa di Sam." "E queste chiavi? Sono tue?" "Sì, sono le mie chiavi. Grazie!" "E di chi è questo telefono?" "È il mio telefono, Leo. È un telefono fantastico!"
F «لئو، این کیف توست؟» «نه آنا، کیف من نیست. کیف من این است. آن کیف سم است.» «و این کلیدها؟ مال تو هستند؟» «بله، کلیدهای من هستند. ممنون!» «و این گوشی مال کیست؟» «گوشی من است، لئو. گوشی خیلی خوبی است!»
? Whose bag is that?|Sam's|Leo's|Anna's
? Whose keys are they?|Leo's|Sam's|Anna's
? Whose is the phone?|Anna's|Leo's|Sam's
> What is in your bag today?|Di' cosa c'è nella tua borsa oggi.|بگو امروز چه چیزهایی در کیفت هست.|My phone, my keys and my pen are in my bag.
=r_numbers|0|I numeri|🔢|A phone number
E "What's your phone number, Ben?" "It's 0-7-4-6, 3-8-2, 9-1-5." "Sorry, again, please?" "Of course: 0746 382 915." "Thanks! And how old are you?" "I'm nineteen. And you?" "I'm twenty-two."
I "Qual è il tuo numero di telefono, Ben?" "È 0-7-4-6, 3-8-2, 9-1-5." "Scusa, di nuovo, per favore?" "Certo: 0746 382 915." "Grazie! E quanti anni hai?" "Ho diciannove anni. E tu?" "Io ne ho ventidue."
F «شماره تلفنت چند است، بن؟» «۰۷۴۶، ۳۸۲، ۹۱۵.» «ببخشید، دوباره، لطفاً؟» «البته: ۰۷۴۶ ۳۸۲ ۹۱۵.» «ممنون! چند سالت است؟» «نوزده سال. تو چطور؟» «من بیست‌ودو سال دارم.»
? How old is Ben?|Nineteen|Twenty-two|Nine
? What are the last three numbers?|915|382|746
? How old is the girl?|Twenty-two|Nineteen|Twelve
> How old are you? And how old is your best friend?|Di' quanti anni hai tu e quanti ne ha il tuo migliore amico o la tua migliore amica.|بگو خودت چند سال داری و بهترین دوستت چند سال دارد.|I'm thirty and my best friend is twenty-eight.
=r_family|0|La famiglia|👨‍👩‍👧|My family
E I have a small family. My mum is a teacher and my dad is a cook. I have one sister. Her name is Sara and she has two children, a boy and a girl. My grandparents live in London. We have a dog too. His name is Max.
I Ho una famiglia piccola. Mia mamma è un'insegnante e mio papà è un cuoco. Ho una sorella. Si chiama Sara e ha due figli, un maschio e una femmina. I miei nonni abitano a Londra. Abbiamo anche un cane. Si chiama Max.
F من خانوادهٔ کوچکی دارم. مادرم معلم است و پدرم آشپز. یک خواهر دارم. اسمش سارا است و دو بچه دارد، یک پسر و یک دختر. پدربزرگ و مادربزرگم در لندن زندگی می‌کنند. یک سگ هم داریم. اسمش مکس است.
? What is the dad's job?|He is a cook.|He is a teacher.|He is a doctor.
? How many children does Sara have?|Two|One|Three
? Who is Max?|The dog|The brother|The grandfather
> How many people are in your family?|Parla della tua famiglia.|دربارهٔ خانواده‌ات بگو.|I have a big family. I have two brothers and my parents live in Tehran.
=r_questions|0|Domande sulla vita di ogni giorno|❓|Questions for a new friend
E Lucy meets Omar at a party. "Where are you from, Omar?" "I'm from Egypt." "What do you do?" "I'm an engineer." "Why are you in London?" "For work. And you? Where do you live?" "I live near here, in a small flat." "How do you know Kate?" "We work together."
I Lucy conosce Omar a una festa. "Di dove sei, Omar?" "Sono egiziano." "Che lavoro fai?" "Sono ingegnere." "Perché sei a Londra?" "Per lavoro. E tu? Dove abiti?" "Abito qui vicino, in un piccolo appartamento." "Come conosci Kate?" "Lavoriamo insieme."
F لوسی در یک مهمانی با عمر آشنا می‌شود. «اهل کجایی، عمر؟» «اهل مصر هستم.» «چه کار می‌کنی؟» «مهندس هستم.» «چرا در لندن هستی؟» «برای کار. تو چطور؟ کجا زندگی می‌کنی؟» «همین نزدیکی، در یک آپارتمان کوچک.» «کیت را از کجا می‌شناسی؟» «با هم کار می‌کنیم.»
? Where is Omar from?|Egypt|London|Italy
? Why is Omar in London?|For work|For a holiday|For his family
? How does Lucy know Kate?|They work together.|They are sisters.|They live together.
> Ask two questions about my life.|Fammi due domande sulla mia vita.|دو سؤال دربارهٔ زندگی‌ام از من بپرس.|Where do you live? What do you do?
=r_objects|0|Colori e oggetti|🎨|In my room
E My room is small. I have a desk, a chair and a lamp. The desk is brown and the lamp is yellow. I have three pens: a red pen, a blue pen and a green pen. These two books are new, but this bag is old. It is black, and I love it.
I La mia stanza è piccola. Ho una scrivania, una sedia e una lampada. La scrivania è marrone e la lampada è gialla. Ho tre penne: una penna rossa, una penna blu e una penna verde. Questi due libri sono nuovi, ma questa borsa è vecchia. È nera e la adoro.
F اتاقم کوچک است. یک میز تحریر، یک صندلی و یک چراغ دارم. میز قهوه‌ای و چراغ زرد است. سه خودکار دارم: یک خودکار قرمز، یک خودکار آبی و یک خودکار سبز. این دو کتاب نو هستند، اما این کیف قدیمی است. مشکی است و خیلی دوستش دارم.
? How many pens are in the room?|Three|Two|Four
? What colour is the lamp?|Yellow|Green|Black
? What is old?|The bag|The books|The pens
> What do you have in your bag? Say the colours too.|Di' cosa hai nella borsa, con i colori.|بگو در کیفت چه چیزهایی داری، با رنگ‌هایشان.|I have a black phone, a red wallet and two blue pens.
=r_house|0|La casa|🏠|Our new flat
E We have a new flat. It is on the third floor. There is a big living room with a sofa and a TV. The kitchen is small, but it has a window. There are two bedrooms and one bathroom. There isn't a garden, but there is a nice balcony.
I Abbiamo un appartamento nuovo. È al terzo piano. C'è un grande soggiorno con un divano e una TV. La cucina è piccola, ma ha una finestra. Ci sono due camere da letto e un bagno. Non c'è un giardino, ma c'è un bel balcone.
F ما یک آپارتمان جدید داریم. در طبقهٔ سوم است. یک اتاق نشیمن بزرگ با یک مبل و یک تلویزیون دارد. آشپزخانه کوچک است، اما پنجره دارد. دو اتاق خواب و یک حمام دارد. باغ ندارد، اما یک بالکن قشنگ دارد.
? What floor is the flat on?|The third floor|The first floor|The second floor
? How many bedrooms are there?|Two|One|Three
? What is there instead of a garden?|A balcony|A garage|A big kitchen
> Describe your home.|Descrivi la tua casa.|خانه‌ات را توصیف کن.|I live in a small flat. There is a kitchen, a living room and one bedroom.
=r_calendar|0|Il calendario|📅|A busy week
E On Monday I have an English lesson. On Wednesday I go to the gym. My birthday is on Friday, the twelfth of May! On Saturday we have a party at home, and on Sunday we visit my grandparents. My favourite month is May, because it is spring.
I Lunedì ho una lezione di inglese. Mercoledì vado in palestra. Venerdì, il dodici maggio, è il mio compleanno! Sabato facciamo una festa a casa e domenica andiamo a trovare i miei nonni. Il mio mese preferito è maggio, perché è primavera.
F دوشنبه کلاس انگلیسی دارم. چهارشنبه به باشگاه می‌روم. جمعه، دوازدهم مه، تولدم است! شنبه در خانه مهمانی داریم و یکشنبه به دیدن پدربزرگ و مادربزرگم می‌رویم. ماه مورد علاقه‌ام مه است، چون بهار است.
? When is the birthday?|On Friday|On Monday|On Sunday
? What happens on Saturday?|A party at home|An English lesson|The gym
? Why is May the favourite month?|Because it is spring|Because it is hot|Because of the holidays
> When is your birthday, and what do you do on that day?|Di' quando è il tuo compleanno e cosa fai quel giorno.|بگو تولدت کی است و آن روز چه می‌کنی.|My birthday is on the third of March. I have dinner with my family.
=r_day|0|La mia giornata|⏰|A day in Paul's life
E Paul gets up at seven o'clock. He has a shower and has breakfast. He goes to work by bus at eight. He works in a bank. He has lunch at one. He comes home at six, cooks dinner and watches TV. He goes to bed at eleven.
I Paul si alza alle sette. Si fa una doccia e fa colazione. Va al lavoro in autobus alle otto. Lavora in una banca. Pranza all'una. Torna a casa alle sei, cucina la cena e guarda la TV. Va a letto alle undici.
F پل ساعت هفت بیدار می‌شود. دوش می‌گیرد و صبحانه می‌خورد. ساعت هشت با اتوبوس سر کار می‌رود. در یک بانک کار می‌کند. ساعت یک ناهار می‌خورد. ساعت شش به خانه برمی‌گردد، شام می‌پزد و تلویزیون تماشا می‌کند. ساعت یازده می‌خوابد.
? How does Paul go to work?|By bus|By car|On foot
? Where does Paul work?|In a bank|In a school|In a shop
? What time does he go to bed?|At eleven|At ten|At twelve
> What do you do every morning?|Racconta cosa fai ogni mattina.|بگو هر روز صبح چه کار می‌کنی.|I get up at seven, I have breakfast and I go to work.
=r_food|0|Mangiare e bere|🍽️|Lunch with Nina
E Nina is hungry. She opens the fridge. There are three eggs, a tomato and a bottle of milk. There isn't a sandwich, so she makes an omelette with the tomato and eats an apple. Then she drinks a cup of tea with honey. Nina loves tea, but she doesn't like coffee.
I Nina ha fame. Apre il frigo. Ci sono tre uova, un pomodoro e una bottiglia di latte. Non c'è un panino, quindi fa una frittata con il pomodoro e mangia una mela. Poi beve una tazza di tè con il miele. Nina adora il tè, ma non le piace il caffè.
F نینا گرسنه است. یخچال را باز می‌کند. سه تخم‌مرغ، یک گوجه‌فرنگی و یک بطری شیر هست. ساندویچ نیست، پس یک املت با گوجه‌فرنگی درست می‌کند و یک سیب می‌خورد. بعد یک فنجان چای با عسل می‌نوشد. نینا عاشق چای است، اما قهوه دوست ندارد.
? What isn't there in the fridge?|A sandwich|A tomato|Milk
? What does Nina make?|An omelette|A cake|A salad
? What doesn't Nina like?|Coffee|Tea|Honey
> What do you eat for breakfast?|Di' cosa mangi a colazione.|بگو صبحانه چه می‌خوری.|I eat bread and cheese and I drink tea.
=r_body|0|Il corpo e l'aspetto|🧍|Who is it?
E My best friend is tall and thin. He has short black hair and big brown eyes. He has a beard. He wears glasses. He has a big smile and small ears. He is very friendly. Today his back hurts, because he plays football a lot.
I Il mio migliore amico è alto e magro. Ha i capelli neri corti e grandi occhi marroni. Ha la barba. Porta gli occhiali. Ha un grande sorriso e le orecchie piccole. È molto simpatico. Oggi gli fa male la schiena, perché gioca molto a calcio.
F بهترین دوستم قدبلند و لاغر است. موهای مشکی کوتاه و چشم‌های قهوه‌ای درشت دارد. ریش دارد. عینک می‌زند. لبخند بزرگ و گوش‌های کوچک دارد. خیلی مهربان است. امروز کمرش درد می‌کند، چون زیاد فوتبال بازی می‌کند.
? What colour is his hair?|Black|Brown|Blonde
? What does he wear?|Glasses|A hat|A tie
? Why does his back hurt?|He plays football a lot.|He works a lot.|He sleeps badly.
> Describe a person you love: hair, eyes, height.|Descrivi una persona a cui vuoi bene: capelli, occhi, altezza.|کسی را که دوستش داری توصیف کن: مو، چشم، قد.|She has long dark hair and brown eyes. She is not very tall.
=r_can|0|Cosa sai fare|💪|What can you do?
E My little brother Jack is eight. He can swim and he can ride a bike, but he can't ski. He can play the guitar a little. He can't cook, but he can make a sandwich! I can speak three languages, but I can't sing. My voice is terrible!
I Il mio fratellino Jack ha otto anni. Sa nuotare e sa andare in bici, ma non sa sciare. Sa suonare un po' la chitarra. Non sa cucinare, ma sa fare un panino! Io so parlare tre lingue, ma non so cantare. La mia voce è terribile!
F برادر کوچکم جک هشت سال دارد. بلد است شنا کند و دوچرخه‌سواری کند، اما اسکی بلد نیست. کمی گیتار می‌زند. آشپزی بلد نیست، اما می‌تواند ساندویچ درست کند! من سه زبان صحبت می‌کنم، اما آواز خواندن بلد نیستم. صدایم افتضاح است!
? What can't Jack do?|Ski|Swim|Ride a bike
? What can Jack make?|A sandwich|A cake|Dinner
? What can't the writer do?|Sing|Speak languages|Swim
> Say two things you can do and one thing you can't do.|Di' due cose che sai fare e una che non sai fare.|بگو دو کاری که بلدی و یک کاری که بلد نیستی.|I can cook and I can drive, but I can't swim.
=r_clothes|0|Vestiti e tempo|🧥|What to wear
E Today it is cold and windy. It is rainy too. Emma wears a warm jumper, jeans and boots. She puts on a scarf and a coat and takes an umbrella. Tomorrow it is sunny and hot, so she can wear a dress and sunglasses.
I Oggi fa freddo e c'è vento. Piove anche. Emma indossa un maglione caldo, i jeans e gli stivali. Mette una sciarpa e un cappotto e prende un ombrello. Domani c'è il sole e fa caldo, quindi può mettere un vestito e gli occhiali da sole.
F امروز هوا سرد و باد است. باران هم می‌بارد. اِما یک ژاکت گرم، شلوار جین و چکمه می‌پوشد. شال‌گردن و پالتو می‌پوشد و چتر برمی‌دارد. فردا آفتابی و گرم است، پس می‌تواند پیراهن بپوشد و عینک آفتابی بزند.
? What is the weather like today?|Cold, windy and rainy|Hot and sunny|Snowy
? What does Emma take?|An umbrella|Sunglasses|A hat
? What can she wear tomorrow?|A dress|A coat|Boots
> What clothes do you wear in winter?|Di' che vestiti porti in inverno.|بگو در زمستان چه لباس‌هایی می‌پوشی.|In winter I wear jeans, a warm jumper and boots.
=r_town|0|In città|🏙️|Excuse me, where is…?
E "Excuse me, where is the post office?" "Go straight on and turn left at the traffic lights. The post office is next to the bank, opposite the bakery." "Is it far?" "No, it's about five minutes on foot." "Thank you!" "No problem. There is a bus stop on the corner too."
I "Mi scusi, dov'è l'ufficio postale?" "Vada dritto e giri a sinistra al semaforo. L'ufficio postale è accanto alla banca, di fronte alla panetteria." "È lontano?" "No, sono circa cinque minuti a piedi." "Grazie!" "Di niente. C'è anche una fermata dell'autobus all'angolo."
F «ببخشید، ادارهٔ پست کجاست؟» «مستقیم بروید و سر چراغ راهنمایی به چپ بپیچید. ادارهٔ پست کنار بانک است، روبه‌روی نانوایی.» «دور است؟» «نه، حدود پنج دقیقه پیاده.» «ممنون!» «خواهش می‌کنم. سر نبش یک ایستگاه اتوبوس هم هست.»
? Where is the post office?|Next to the bank|Next to the bakery|On the corner
? Where do you turn left?|At the traffic lights|At the bank|At the bus stop
? How far is it?|Five minutes on foot|Fifteen minutes by bus|Very far
> How do I get from your home to a shop near you?|Spiegami come arrivare da casa tua a un negozio vicino.|توضیح بده چطور از خانه‌ات به یک مغازهٔ نزدیک بروم.|Go out, turn right and the shop is on the corner.
=r_animals|0|Gli animali|🐘|At the zoo
E On Sunday we go to the zoo. The children love the monkeys, because they are funny. The elephants are very big and the lions sleep all day. My daughter doesn't like snakes, but she loves the penguins. My son wants a tiger at home. No way!
I Domenica andiamo allo zoo. I bambini adorano le scimmie, perché sono buffe. Gli elefanti sono molto grandi e i leoni dormono tutto il giorno. A mia figlia non piacciono i serpenti, ma adora i pinguini. Mio figlio vuole una tigre a casa. Neanche per sogno!
F یکشنبه به باغ‌وحش می‌رویم. بچه‌ها عاشق میمون‌ها هستند، چون بامزه‌اند. فیل‌ها خیلی بزرگ‌اند و شیرها تمام روز می‌خوابند. دخترم مار دوست ندارد، اما عاشق پنگوئن‌هاست. پسرم یک ببر در خانه می‌خواهد. امکان ندارد!
? Why do the children love the monkeys?|They are funny.|They are big.|They sleep.
? What does the daughter love?|The penguins|The snakes|The lions
? What does the son want at home?|A tiger|A monkey|A dog
> What is your favourite animal, and why?|Di' qual è il tuo animale preferito e perché.|بگو حیوان مورد علاقه‌ات چیست و چرا.|My favourite animal is the cat because it is soft and quiet.
=r_mood|1|Come ti senti|😴|Always tired
E Marco is a teacher. He gets up at six. He is always tired in the evening. On Monday he is often stressed: he works ten hours! He never goes out on Monday. On Friday he is usually happy and relaxed. He sometimes has dinner with his friends. On Sunday he is free, and he gets up at ten o'clock!
I Marco è un insegnante. Si alza alle sei. La sera è sempre stanco. Il lunedì è spesso stressato: lavora dieci ore! Il lunedì non esce mai. Il venerdì di solito è felice e rilassato. A volte cena con i suoi amici. La domenica è libero e si alza alle dieci!
F مارکو معلم است. ساعت شش بیدار می‌شود. عصرها همیشه خسته است. دوشنبه‌ها اغلب استرس دارد: ده ساعت کار می‌کند! دوشنبه‌ها هیچ وقت بیرون نمی‌رود. جمعه‌ها معمولاً خوشحال و آرام است. گاهی با دوستانش شام می‌خورد. یکشنبه‌ها آزاد است و ساعت ده بیدار می‌شود!
? Why is Marco stressed on Monday?|He works ten hours.|He is sick.|He doesn't like his friends.
? How is he on Friday?|Happy and relaxed|Sad|Angry
? When is he free?|On Sunday|On Monday|On Friday
> When are you usually tired?|Di' quando sei di solito stanco e perché.|بگو معمولاً کی خسته‌ای و چرا.|I'm usually tired in the evening. I get up at six.
=r_now|1|Adesso o di solito?|📞|On the phone
E "Hi, Anna! What are you doing?" "Hi, Tom! I'm making the bed. And you?" "I'm walking in the park with my dog." "But you usually work on Thursday!" "Yes, but today I'm free. Are the children at home?" "Yes. Sara is doing her homework and Leo is looking for his shoes. He always looks for his shoes!"
I "Ciao Anna! Cosa stai facendo?" "Ciao Tom! Sto rifacendo il letto. E tu?" "Sto passeggiando nel parco con il mio cane." "Ma di solito il giovedì lavori!" "Sì, ma oggi sono libero. I bambini sono a casa?" "Sì. Sara sta facendo i compiti e Leo sta cercando le sue scarpe. Cerca sempre le sue scarpe!"
F «سلام آنا! داری چه کار می‌کنی؟» «سلام تام! دارم تخت را مرتب می‌کنم. تو چی؟» «دارم با سگم در پارک قدم می‌زنم.» «ولی تو معمولاً پنجشنبه‌ها کار می‌کنی!» «بله، ولی امروز آزادم. بچه‌ها خانه‌اند؟» «بله. سارا دارد تکلیفش را انجام می‌دهد و لئو دنبال کفش‌هایش می‌گردد. همیشه دنبال کفش‌هایش می‌گردد!»
? What is Tom doing?|Walking in the park|Working|Making the bed
? What does Tom usually do on Thursday?|He works.|He sleeps.|He goes to the park.
? What is Leo looking for?|His shoes|His dog|His homework
> What are the people in your house doing now?|Di' cosa stanno facendo le persone a casa tua.|بگو آدم‌های خانه‌ات الان چه کار می‌کنند.|My wife is reading and my son is playing.
=r_market|1|Spesa e soldi|🧺|At the market
E Maria is at the market. She needs some fruit and some vegetables. "How much are the apples?" "Two euros a kilo." "Great, a kilo of apples, please. Do you have any strawberries?" "I'm sorry, there aren't any today, but we have a lot of grapes." "OK, some grapes too. How much is it?" "Five euros, please." "I only have a fifty euro note." "No problem, I have a lot of change!"
I Maria è al mercato. Le servono della frutta e delle verdure. "Quanto costano le mele?" "Due euro al chilo." "Benissimo, un chilo di mele, per favore. Ha delle fragole?" "Mi dispiace, oggi non ce ne sono, ma abbiamo molta uva." "OK, anche un po' d'uva. Quant'è?" "Cinque euro, per favore." "Ho solo una banconota da cinquanta." "Nessun problema, ho molti spiccioli!"
F ماریا در بازار است. کمی میوه و سبزی لازم دارد. «سیب چند است؟» «کیلویی دو یورو.» «عالی، یک کیلو سیب لطفاً. توت‌فرنگی دارید؟» «متأسفم، امروز نداریم، ولی انگور زیاد داریم.» «باشه، کمی هم انگور. چند می‌شود؟» «پنج یورو، لطفاً.» «فقط یک اسکناس پنجاه یورویی دارم.» «مشکلی نیست، پول خرد زیاد دارم!»
? How much is a kilo of apples?|Two euros|Five euros|Fifty euros
? What is there a lot of today?|Grapes|Strawberries|Eggs
? What does Maria have?|A fifty euro note|A lot of change|A credit card
> What do you usually buy at the market?|Di' cosa compri di solito al mercato o al supermercato.|بگو معمولاً از بازار یا سوپرمارکت چه می‌خری.|I usually buy some fruit, a lot of vegetables and some bread.
=r_party|1|Che cosa è successo|🎉|A birthday party
E Yesterday was Leo's birthday. His parents invited ten children to their house. The party started at four o'clock. The children played in the garden and danced in the living room. Leo's grandmother cooked a big pizza, and everybody loved it. At six they opened the presents and Leo smiled all the time. The party finished at seven. His parents cleaned the house and then they watched TV. They were very tired!
I Ieri era il compleanno di Leo. I suoi genitori hanno invitato dieci bambini a casa loro. La festa è cominciata alle quattro. I bambini hanno giocato in giardino e ballato in salotto. La nonna di Leo ha cucinato una grande pizza ed è piaciuta a tutti. Alle sei hanno aperto i regali e Leo ha sorriso tutto il tempo. La festa è finita alle sette. I suoi genitori hanno pulito la casa e poi hanno guardato la TV. Erano stanchissimi!
F دیروز تولد لئو بود. پدر و مادرش ده بچه را به خانه‌شان دعوت کردند. مهمانی ساعت چهار شروع شد. بچه‌ها در باغ بازی کردند و در اتاق نشیمن رقصیدند. مادربزرگ لئو یک پیتزای بزرگ پخت و همه دوستش داشتند. ساعت شش هدیه‌ها را باز کردند و لئو تمام مدت لبخند می‌زد. مهمانی ساعت هفت تمام شد. پدر و مادرش خانه را تمیز کردند و بعد تلویزیون تماشا کردند. خیلی خسته بودند!
? When was the party?|Yesterday|Last week|A month ago
? Who cooked the pizza?|Leo's grandmother|Leo's father|The children
? What happened at six?|They opened the presents.|The party started.|They cleaned the house.
> What happened at your last birthday?|Racconta il tuo ultimo compleanno.|درباره آخرین تولدت بگو.|I invited my friends and we danced a lot.
=r_child|1|Prima, dopo, quando|👧|When I was a child
E When I was a child, I lived in a small house near a forest. Before school I fed the cat. After lunch I met my friends and we played until dinner. My brother played outside while I did my homework. One day we built a little house in a tree. When my mother saw it, she laughed. After two weeks it fell, but we were happy. Now I live in the city, but I often think about that tree.
I Da bambina vivevo in una casetta vicino a un bosco. Prima della scuola davo da mangiare al gatto. Dopo pranzo incontravo i miei amici e giocavamo fino a cena. Mio fratello giocava fuori mentre io facevo i compiti. Un giorno abbiamo costruito una casetta su un albero. Quando mia madre l'ha vista, ha riso. Dopo due settimane è caduta, ma eravamo felici. Adesso vivo in città, ma penso spesso a quell'albero.
F وقتی بچه بودم در خانه‌ای کوچک نزدیک جنگل زندگی می‌کردم. قبل از مدرسه به گربه غذا می‌دادم. بعد از ناهار دوستانم را می‌دیدم و تا شام بازی می‌کردیم. برادرم بیرون بازی می‌کرد در حالی که من تکلیفم را انجام می‌دادم. یک روز خانه کوچکی روی درخت ساختیم. وقتی مادرم آن را دید، خندید. بعد از دو هفته افتاد، ولی ما خوشحال بودیم. حالا در شهر زندگی می‌کنم، ولی اغلب به آن درخت فکر می‌کنم.
? Where was the house?|Near a forest|Near the sea|In the city
? What did they build?|A little house in a tree|A boat|A bridge
? When did the writer meet the friends?|After lunch|Before school|After dinner
> What did you do after school when you were a child?|Racconta cosa facevi dopo la scuola da bambino.|بگو وقتی بچه بودی بعد از مدرسه چه کار می‌کردی.|When I was a child, I played football after school.
=r_two|1|Confrontare|👭|Two sisters
E Sara and Nina are sisters, but they are very different. Sara is older and taller than Nina. Nina's hair is longer than Sara's hair. Sara is quieter: she likes books and museums. Nina is noisier, and she likes parties and music. For Sara, work is more important than money. For Nina, friends are more important than work. But they have the same smile, and they are better together!
I Sara e Nina sono sorelle, ma sono molto diverse. Sara è più grande e più alta di Nina. I capelli di Nina sono più lunghi di quelli di Sara. Sara è più tranquilla: le piacciono i libri e i musei. Nina è più rumorosa e le piacciono le feste e la musica. Per Sara il lavoro è più importante dei soldi. Per Nina gli amici sono più importanti del lavoro. Ma hanno lo stesso sorriso, e insieme stanno meglio!
F سارا و نینا خواهرند، ولی خیلی با هم فرق دارند. سارا از نینا بزرگ‌تر و قدبلندتر است. موهای نینا از موهای سارا بلندتر است. سارا آرام‌تر است: کتاب و موزه دوست دارد. نینا پرسروصداتر است و مهمانی و موسیقی دوست دارد. برای سارا کار از پول مهم‌تر است. برای نینا دوستان از کار مهم‌ترند. ولی لبخندشان یکی است و با هم بهترند!
? Who is taller?|Sara|Nina|They are the same.
? What is more important for Nina?|Friends|Work|Money
? What is the same?|Their smile|Their hair|Their job
> Are you different from your brother, your sister or your best friend?|Confrontati con un fratello, una sorella o un amico.|خودت را با برادر، خواهر یا دوستت مقایسه کن.|Yes, I am. I'm taller than my brother, but he is stronger than me.
=r_flat|1|Troppo o abbastanza|🏢|Looking for a flat
E Ali and Maria are looking for a new flat. Yesterday they saw three. The first flat was lovely, but it was too small: there weren't enough rooms for the children. The second was big enough, but there were too many cars in the street and it was too noisy. The third was quiet, clean and very bright. It was also the cheapest! "Is it warm enough in winter?" asked Maria. "Yes, it is," said the man. They are very happy now.
I Ali e Maria cercano un appartamento nuovo. Ieri ne hanno visti tre. Il primo era bellissimo, ma era troppo piccolo: non c'erano abbastanza stanze per i bambini. Il secondo era abbastanza grande, ma c'erano troppe macchine in strada ed era troppo rumoroso. Il terzo era tranquillo, pulito e molto luminoso. Era anche il più economico! "È abbastanza caldo d'inverno?" ha chiesto Maria. "Sì", ha detto l'uomo. Adesso sono molto felici.
F علی و ماریا دنبال یک آپارتمان جدید هستند. دیروز سه تا دیدند. اولی خیلی قشنگ بود، ولی زیادی کوچک بود: اتاق کافی برای بچه‌ها نداشت. دومی به اندازه کافی بزرگ بود، ولی ماشین‌های زیادی در خیابان بود و خیلی پرسروصدا بود. سومی آرام، تمیز و خیلی روشن بود. ارزان‌ترین هم بود! ماریا پرسید: «زمستان‌ها به اندازه کافی گرم است؟» مرد گفت: «بله». حالا خیلی خوشحال‌اند.
? What was the problem with the first flat?|It was too small.|It was too noisy.|It was too cold.
? What was in the street near the second flat?|Too many cars|A quiet park|A school
? Which flat was the cheapest?|The third|The first|The second
> What is your home like? Is it big enough?|Descrivi casa tua: è abbastanza grande?|خانه‌ات را توصیف کن: به اندازه کافی بزرگ است؟|My flat is bright, but the kitchen is too small.
=r_job|1|Il lavoro|💼|The first day
E Tomorrow will be Sam's first day in a new company. He thinks it will be difficult, because he doesn't know the people there. "Don't worry," says his wife. "They will like you. I'll make you a good breakfast and I'll drive you to the office." "What about lunch?" "You'll have lunch with your manager. She'll help you." Sam smiles. "You're right. I'll be fine. And tomorrow evening I'll tell you everything!"
I Domani sarà il primo giorno di Sam in una nuova azienda. Pensa che sarà difficile, perché non conosce le persone lì. "Non preoccuparti", dice sua moglie. "Gli piacerai. Ti preparerò una buona colazione e ti accompagnerò in ufficio." "E per il pranzo?" "Pranzerai con la tua responsabile. Ti aiuterà lei." Sam sorride. "Hai ragione. Andrà tutto bene. E domani sera ti racconterò tutto!"
F فردا اولین روز سم در یک شرکت جدید خواهد بود. فکر می‌کند سخت خواهد بود، چون آدم‌های آنجا را نمی‌شناسد. همسرش می‌گوید: «نگران نباش. از تو خوششان خواهد آمد. برایت یک صبحانه خوب درست می‌کنم و تو را با ماشین به دفتر می‌برم.» «ناهار چی؟» «با مدیرت ناهار می‌خوری. او کمکت می‌کند.» سم لبخند می‌زند. «حق با توست. خوب پیش می‌رود. و فردا شب همه چیز را برایت تعریف می‌کنم!»
? Why does Sam think it will be difficult?|He doesn't know the people.|The office is too far.|He doesn't like the job.
? Who will help Sam?|His manager|His wife|The doctor
? How is he going to go to the office?|By car|By bus|On foot
> Tell me about your life in ten years.|Di' come pensi che sarà la tua vita tra dieci anni.|بگو فکر می‌کنی ده سال دیگر زندگی‌ات چطور خواهد بود.|I think I'll have a good job and I'll live near the sea.
=r_team|1|Sport e tempo libero|🏀|The last match
E "Will you come to the basketball match on Saturday?" asks Nina. "It's the last one." "Yes, I will," says Tom. "What time will it start?" "At six. Our team will be great, but it won't be easy. The other players are very tall!" "Will Marco play?" "No, he won't. He has a bad knee. But he'll be there and he'll shout a lot!" "Good. I won't be late. And after the match I'll buy you a pizza!"
I "Vieni alla partita di basket sabato?" chiede Nina. "È l'ultima." "Sì", dice Tom. "A che ora comincia?" "Alle sei. La nostra squadra sarà fortissima, ma non sarà facile. Gli altri giocatori sono molto alti!" "Marco gioca?" "No, ha male a un ginocchio. Ma ci sarà e griderà un sacco!" "Bene. Non farò tardi. E dopo la partita ti offro una pizza!"
F نینا می‌پرسد: «شنبه به مسابقه بسکتبال می‌آیی؟ آخرین بازی است.» تام می‌گوید: «بله، می‌آیم. ساعت چند شروع می‌شود؟» «ساعت شش. تیم ما عالی خواهد بود، ولی آسان نخواهد بود. بازیکن‌های دیگر خیلی قدبلندند!» «مارکو بازی می‌کند؟» «نه. زانویش درد می‌کند. ولی آنجا خواهد بود و حسابی داد می‌زند!» «خوب است. دیر نمی‌کنم. و بعد از مسابقه برایت پیتزا می‌خرم!»
? What time will the match start?|At six|At seven|At four
? Why won't Marco play?|He has a bad knee.|He is too short.|He is late.
? What will Tom do after the match?|Buy a pizza|Go home early|Play tennis
> What will you do in your free time this week?|Di' cosa farai nel tempo libero questa settimana.|بگو این هفته در وقت آزادت چه کار می‌کنی.|Maybe I'll play tennis with my friend.
=r_lost|1|Tutti, qualcuno, niente|🔑|Where are my keys?
E Last Friday I finished work late. When I arrived home, I looked for my keys, but there was nothing in my bag. I knocked, but nobody answered. I asked everyone in the building, but nobody had my keys. I was cold and I had a big problem. Then someone called me. It was the waiter from the cafe near my office. "I found something on your table," he said. Everything was fine!
I Venerdì scorso ho finito di lavorare tardi. Quando sono arrivato a casa ho cercato le chiavi, ma nella borsa non c'era niente. Ho bussato, ma non ha risposto nessuno. Ho chiesto a tutti nel palazzo, ma nessuno aveva le mie chiavi. Avevo freddo e un grosso problema. Poi qualcuno mi ha chiamato. Era il cameriere del bar vicino al mio ufficio. "Ho trovato qualcosa sul tuo tavolo", ha detto. Tutto a posto!
F جمعه پیش دیر کارم تمام شد. وقتی به خانه رسیدم دنبال کلیدهایم گشتم، ولی در کیفم هیچ چیز نبود. در زدم، ولی هیچ‌کس جواب نداد. از همه در ساختمان پرسیدم، ولی کلیدهای من پیش هیچ‌کس نبود. سردم بود و مشکل بزرگی داشتم. بعد کسی به من زنگ زد. پیشخدمت کافه نزدیک دفترم بود. گفت: «چیزی روی میزت پیدا کردم». همه چیز درست شد!
? What was the problem?|The keys weren't in the bag.|The bag was too big.|The office was closed.
? Who answered the door?|Nobody|The waiter|Everyone
? Where were the keys?|At the cafe|At home|In the car
> Did you ever look for something important? Where was it?|Racconta di quando hai cercato una cosa importante.|بگو کی دنبال چیز مهمی گشتی و کجا بود.|Last month I looked for my passport everywhere. It was under the bed!
=r_letter|1|Ieri, oggi e domani|💌|A message from London
E Hi Sara! I'm writing from London. I arrived two weeks ago, and I love it here. I live in a small room near the river and I study English every morning. At first it was difficult, because everyone spoke too fast, but now I understand more. Yesterday I met a nice girl from Spain and we went to a concert. It was the best night of my holiday! At the moment I'm sitting in a cafe, and it's raining, of course. Next month I'm going to look for a job. Will you come and visit me? Love, Leo
I Ciao Sara! Ti scrivo da Londra. Sono arrivato due settimane fa e qui mi piace tantissimo. Vivo in una piccola stanza vicino al fiume e studio inglese ogni mattina. All'inizio era difficile, perché tutti parlavano troppo in fretta, ma adesso capisco di più. Ieri ho conosciuto una ragazza simpatica, spagnola, e siamo andati a un concerto. È stata la sera più bella della mia vacanza! In questo momento sono seduto in un bar, e naturalmente piove. Il mese prossimo cercherò un lavoro. Vieni a trovarmi? Un abbraccio, Leo
F سلام سارا! از لندن برایت می‌نویسم. دو هفته پیش رسیدم و اینجا را خیلی دوست دارم. در اتاق کوچکی نزدیک رودخانه زندگی می‌کنم و هر روز صبح انگلیسی می‌خوانم. اول سخت بود، چون همه خیلی تند حرف می‌زدند، ولی حالا بیشتر می‌فهمم. دیروز با یک دختر مهربان اسپانیایی آشنا شدم و به کنسرت رفتیم. بهترین شب سفرم بود! الان در یک کافه نشسته‌ام و البته باران می‌آید. ماه آینده می‌خواهم دنبال کار بگردم. به دیدنم می‌آیی؟ با عشق، لئو
? When did Leo arrive in London?|Two weeks ago|Yesterday|A month ago
? What is he doing now?|Sitting in a cafe|Looking for a job|Studying at school
? What is he going to do next month?|Look for a job|Go home|Learn Spanish
> Write to a friend: what did you do yesterday, what are you doing now, what are you going to do tomorrow?|Racconta a un amico ieri, adesso e domani.|برای دوستت از دیروز، الان و فردا بگو.|Yesterday I worked at home. Now I'm studying English, and tomorrow I'm going to see my sister.
=r_feel|1|Come ti senti|🤒|Not a good day
E Mark isn't at work today. He has a headache and a bad cough, and he is very tired. At the moment he is sitting on the sofa and he is drinking tea with lemon. His wife is making hot soup for him. The children are playing in the bedroom, because their dad needs a quiet room. Get well soon, Mark!
I Oggi Mark non è al lavoro. Ha mal di testa e una brutta tosse, ed è molto stanco. In questo momento è seduto sul divano e sta bevendo un tè con il limone. Sua moglie gli sta preparando una zuppa calda. I bambini stanno giocando in camera, perché il loro papà ha bisogno di una stanza tranquilla. Guarisci presto, Mark!
F مارک امروز سر کار نیست. سردرد و سرفهٔ بدی دارد و خیلی خسته است. الان روی مبل نشسته و دارد چای با لیمو می‌نوشد. همسرش دارد برایش سوپ داغ درست می‌کند. بچه‌ها در اتاق خواب بازی می‌کنند، چون پدرشان به یک اتاق آرام نیاز دارد. زود خوب شو، مارک!
? What is wrong with Mark?|He has a headache and a cough.|He is hungry.|He is sad.
? What does Mark need?|A quiet room|A cake|A coffee
? Where are the children?|In the bedroom|In the garden|In the kitchen
> How do you feel today, and why?|Di' come ti senti oggi e perché.|بگو امروز چه حسی داری و چرا.|I feel a bit tired today because I'm working a lot this week.
=r_actions|1|Le azioni di ogni giorno|🧹|Saturday jobs
E Every Saturday morning our family cleans the house. My dad does the shopping and my mum irons the clothes. My sister feeds the cat and waters the plants. I make the beds and take out the rubbish. In the afternoon we are free, so we go to the park together.
I Ogni sabato mattina la nostra famiglia pulisce la casa. Mio papà fa la spesa e mia mamma stira i vestiti. Mia sorella dà da mangiare al gatto e annaffia le piante. Io rifaccio i letti e porto fuori la spazzatura. Il pomeriggio siamo liberi, quindi andiamo al parco insieme.
F هر شنبه صبح خانوادهٔ ما خانه را تمیز می‌کند. پدرم خرید خانه را انجام می‌دهد و مادرم لباس‌ها را اتو می‌کند. خواهرم به گربه غذا می‌دهد و به گیاهان آب می‌دهد. من تخت‌ها را مرتب می‌کنم و زباله را بیرون می‌برم. بعدازظهر آزادیم، پس با هم به پارک می‌رویم.
? Who does the shopping?|The dad|The mum|The sister
? What does the writer do?|Makes the beds and takes out the rubbish|Irons the clothes|Feeds the cat
? What do they do in the afternoon?|Go to the park|Watch TV|Go shopping
> Which jobs do you do at home?|Di' quali lavori di casa fai tu.|بگو چه کارهایی در خانه انجام می‌دهی.|I cook and I do the washing-up.
=r_often|1|Quanto spesso|🔁|Healthy habits
E Lisa is very healthy. She always has breakfast and she never drinks fizzy drinks. She goes to the gym twice a week and she usually walks to work. She sometimes eats chocolate, but only on Sundays. She hardly ever watches TV. She reads a book every evening before bed.
I Lisa è molto sana. Fa sempre colazione e non beve mai bibite gassate. Va in palestra due volte alla settimana e di solito va al lavoro a piedi. A volte mangia cioccolato, ma solo la domenica. Non guarda quasi mai la TV. Legge un libro ogni sera prima di dormire.
F لیزا خیلی سالم زندگی می‌کند. همیشه صبحانه می‌خورد و هیچ‌وقت نوشابهٔ گازدار نمی‌نوشد. هفته‌ای دو بار به باشگاه می‌رود و معمولاً پیاده سر کار می‌رود. گاهی شکلات می‌خورد، اما فقط یکشنبه‌ها. تقریباً هیچ‌وقت تلویزیون تماشا نمی‌کند. هر شب قبل از خواب کتاب می‌خواند.
? How often does Lisa go to the gym?|Twice a week|Every day|Once a month
? When does she eat chocolate?|On Sundays|Every evening|Never
? What does she do before bed?|She reads a book.|She watches TV.|She goes to the gym.
> How often do you do sport or exercise?|Di' quanto spesso fai sport o movimento.|بگو هر چند وقت یک بار ورزش می‌کنی.|I go for a walk three times a week, but I never go to the gym.
=r_past|1|Ieri, oggi e domani|🗓️|Last weekend and next weekend
E Last weekend was great. On Saturday I met my friends in town and we went to a new restaurant. On Sunday it rained, so I stayed at home and watched a film. Next weekend I'm going to visit my parents. We are going to have a big lunch, because it is my dad's birthday.
I Lo scorso fine settimana è stato fantastico. Sabato ho incontrato i miei amici in centro e siamo andati in un ristorante nuovo. Domenica pioveva, quindi sono rimasto a casa e ho guardato un film. Il prossimo fine settimana andrò a trovare i miei genitori. Faremo un grande pranzo, perché è il compleanno di mio papà.
F آخر هفتهٔ گذشته عالی بود. شنبه دوستانم را در شهر دیدم و به یک رستوران جدید رفتیم. یکشنبه باران آمد، پس در خانه ماندم و فیلم تماشا کردم. آخر هفتهٔ آینده قرار است به دیدن پدر و مادرم بروم. قرار است یک ناهار مفصل بخوریم، چون تولد پدرم است.
? What did the writer do on Saturday?|Went to a restaurant with friends|Watched a film|Visited the parents
? Why did they stay at home on Sunday?|It rained.|They were ill.|They were tired.
? What is the writer going to do next weekend?|Visit the parents|Go to a party with friends|Go to the sea
> What did you do yesterday, and what are you going to do tomorrow?|Racconta cosa hai fatto ieri e cosa farai domani.|بگو دیروز چه کردی و فردا قرار است چه کنی.|Yesterday I worked and cooked dinner. Tomorrow I'm going to see a friend.
=r_restaurant|1|Al ristorante|🍝|A table for two
E Sam and Julia went to an Italian restaurant for their anniversary. The waiter gave them a table near the window. Julia ordered fish with vegetables and Sam had a pizza. The food was tasty, but the pizza was a bit salty. For dessert they shared a chocolate cake. Sam paid the bill and left a tip.
I Sam e Julia sono andati in un ristorante italiano per il loro anniversario. Il cameriere ha dato loro un tavolo vicino alla finestra. Julia ha ordinato pesce con verdure e Sam ha preso una pizza. Il cibo era gustoso, ma la pizza era un po' salata. Come dolce hanno diviso una torta al cioccolato. Sam ha pagato il conto e ha lasciato la mancia.
F سم و جولیا برای سالگرد ازدواجشان به یک رستوران ایتالیایی رفتند. پیشخدمت به آن‌ها میزی کنار پنجره داد. جولیا ماهی با سبزیجات سفارش داد و سم پیتزا خورد. غذا خوش‌مزه بود، اما پیتزا کمی شور بود. برای دسر یک کیک شکلاتی را با هم خوردند. سم صورت‌حساب را پرداخت و انعام گذاشت.
? Why were they at the restaurant?|For their anniversary|For a birthday|For work
? What was the problem with the pizza?|It was a bit salty.|It was cold.|It was small.
? Who paid the bill?|Sam|Julia|The waiter
> What do you usually order at a restaurant?|Di' cosa ordini di solito al ristorante.|بگو معمولاً در رستوران چه سفارش می‌دهی.|I usually order grilled chicken with salad and a lemonade.
=r_shopping|1|Spesa e soldi|🛒|A good deal
E I needed new shoes, so I went to the shopping centre. There was a sale and everything was twenty per cent off. I found a nice pair of black shoes. They were sixty euros, but with the discount I paid only forty-eight. I paid by card and kept the receipt, just in case.
I Avevo bisogno di scarpe nuove, quindi sono andato al centro commerciale. C'erano i saldi e tutto era scontato del venti per cento. Ho trovato un bel paio di scarpe nere. Costavano sessanta euro, ma con lo sconto ho pagato solo quarantotto. Ho pagato con la carta e ho tenuto lo scontrino, per sicurezza.
F کفش نو لازم داشتم، پس به مرکز خرید رفتم. حراج بود و همه چیز بیست درصد تخفیف داشت. یک جفت کفش مشکی قشنگ پیدا کردم. شصت یورو بود، اما با تخفیف فقط چهل‌وهشت یورو پرداختم. با کارت پرداخت کردم و رسید را نگه داشتم، محض احتیاط.
? How much was the discount?|Twenty per cent|Ten per cent|Fifty per cent
? How much were the shoes in the end?|Forty-eight euros|Sixty euros|Forty euros
? What was in the shopping centre?|A sale|A party|A concert
> Tell me about your last shopping. How much was it?|Racconta una cosa che hai comprato e quanto costava.|بگو چه چیزی خریدی و چقدر قیمت داشت.|Last week I bought a book. It was fifteen euros.
=r_travel|1|Viaggiare e muoversi|✈️|A trip to Scotland
E Last summer we travelled to Scotland. We flew to Edinburgh and then we rented a car. We drove north through green hills and along beautiful lakes. We stayed in small hotels and ate a lot of fish. The weather was cool and it rained a lot, but the landscape was amazing.
I L'estate scorsa siamo andati in Scozia. Abbiamo preso l'aereo per Edimburgo e poi abbiamo noleggiato un'auto. Abbiamo guidato verso nord attraverso verdi colline e lungo bellissimi laghi. Abbiamo dormito in piccoli hotel e mangiato molto pesce. Il tempo era fresco e ha piovuto molto, ma il paesaggio era stupendo.
F تابستان گذشته به اسکاتلند سفر کردیم. با هواپیما به ادینبورو رفتیم و بعد یک ماشین کرایه کردیم. از میان تپه‌های سبز و در امتداد دریاچه‌های زیبا به سمت شمال رانندگی کردیم. در هتل‌های کوچک ماندیم و ماهی زیادی خوردیم. هوا خنک بود و باران زیادی بارید، اما منظره فوق‌العاده بود.
? How did they travel around Scotland?|By car|By train|By bike
? Where did they stay?|In small hotels|In a tent|With friends
? What was the weather like?|Cool and rainy|Hot and sunny|Very cold and snowy
> Tell me about a trip you remember.|Racconta un viaggio che ricordi.|دربارهٔ سفری که به یاد داری بگو.|Two years ago I went to Shiraz with my family. We visited gardens and ate a lot.
=r_weather|1|Il meteo|⛈️|A strange day
E The morning was sunny and warm, so we went to the beach. At about two o'clock big grey clouds came. Then we heard thunder and saw lightning over the sea. We ran to the car. It rained very hard for an hour. When the rain stopped, there was a beautiful rainbow.
I La mattina era soleggiata e calda, quindi siamo andati in spiaggia. Verso le due sono arrivate grandi nuvole grigie. Poi abbiamo sentito i tuoni e visto i fulmini sul mare. Siamo corsi alla macchina. Ha piovuto fortissimo per un'ora. Quando la pioggia è finita, c'era un bellissimo arcobaleno.
F صبح آفتابی و گرم بود، پس به ساحل رفتیم. حدود ساعت دو ابرهای خاکستری بزرگی آمدند. بعد صدای رعد شنیدیم و برق را بالای دریا دیدیم. به سمت ماشین دویدیم. یک ساعت باران خیلی شدیدی بارید. وقتی باران بند آمد، یک رنگین‌کمان زیبا بود.
? What was the weather like in the morning?|Sunny and warm|Rainy|Foggy
? Where did they go when the storm came?|To the car|Into the sea|To a café
? What did they see at the end?|A rainbow|Snow|Fog
> What is the weather like where you live in summer and in winter?|Descrivi il tempo dove vivi d'estate e d'inverno.|بگو هوای جایی که زندگی می‌کنی در تابستان و زمستان چطور است.|In summer it is very hot and dry. In winter it is cold and sometimes it snows.
=r_compare|1|Descrivere e confrontare|⚖️|City or village?
E I grew up in a small village, but now I live in a big city. The city is more exciting than the village, and there are more shops and restaurants. But it is also noisier and more expensive. The village is quieter, the air is cleaner and people are friendlier. I think the best place is a small town by the sea!
I Sono cresciuto in un piccolo paese, ma ora vivo in una grande città. La città è più emozionante del paese e ci sono più negozi e ristoranti. Ma è anche più rumorosa e più cara. Il paese è più tranquillo, l'aria è più pulita e la gente è più cordiale. Secondo me il posto migliore è una cittadina sul mare!
F من در یک روستای کوچک بزرگ شدم، اما الان در یک شهر بزرگ زندگی می‌کنم. شهر از روستا هیجان‌انگیزتر است و مغازه‌ها و رستوران‌های بیشتری دارد. اما پرسروصداتر و گران‌تر هم هست. روستا آرام‌تر است، هوایش تمیزتر است و مردمش مهربان‌ترند. به نظرم بهترین جا یک شهر کوچک کنار دریاست!
? What is better about the city?|It is more exciting.|It is quieter.|It is cheaper.
? What is better about the village?|The air is cleaner.|There are more shops.|It is more exciting.
? What is the best place for the writer?|A small town by the sea|A big city|A village in the mountains
> Compare two places you know. Which is better for you?|Confronta due posti che conosci. Quale è meglio per te?|دو جایی را که می‌شناسی مقایسه کن. کدام برایت بهتر است؟|Tehran is bigger than Shiraz, but Shiraz is quieter and more beautiful.
=r_talk|1|Parlare e capirsi|💬|Learning a language
E Nadia is learning Italian. She has a lesson every Tuesday. Her teacher speaks slowly, but on the phone Nadia doesn't always understand people. She writes new words in a notebook and looks up the meaning in the dictionary. She also chats with an Italian friend online. Her accent is not perfect, but people understand her.
I Nadia sta imparando l'italiano. Ha una lezione ogni martedì. La sua insegnante parla piano, ma al telefono Nadia non sempre capisce le persone. Scrive le parole nuove su un quaderno e ne cerca il significato nel dizionario. Chatta anche online con un'amica italiana. Il suo accento non è perfetto, ma la gente la capisce.
F نادیا دارد ایتالیایی یاد می‌گیرد. هر سه‌شنبه کلاس دارد. معلمش آهسته صحبت می‌کند، اما نادیا پشت تلفن همیشه حرف مردم را نمی‌فهمد. کلمه‌های جدید را در دفتری می‌نویسد و معنی‌شان را در فرهنگ لغت پیدا می‌کند. با یک دوست ایتالیایی هم آنلاین گپ می‌زند. لهجه‌اش کامل نیست، اما مردم حرفش را می‌فهمند.
? When does Nadia have her lesson?|On Tuesday|On Monday|Every day
? What is difficult for her?|Understanding people on the phone|Writing words|Reading
? How does she practise?|She chats with an Italian friend.|She watches films.|She travels to Italy.
> How do you practise English, and what is difficult for you?|Di' come ti eserciti con l'inglese e cosa trovi difficile.|بگو چطور انگلیسی تمرین می‌کنی و چه چیزی برایت سخت است.|I use this app every day. Listening is difficult for me because people speak fast.
=r_plans|1|Lavoro, tempo libero e progetti|🎸|A new job and a new hobby
E Ali is a nurse. He works in a big hospital and he often works at night. He loves his job, but it is very tiring. In his free time he plays the guitar in a small band. Next month the band is going to play at a festival. Ali is excited, but a bit nervous too.
I Ali è un infermiere. Lavora in un grande ospedale e lavora spesso di notte. Ama il suo lavoro, ma è molto stancante. Nel tempo libero suona la chitarra in un piccolo gruppo. Il mese prossimo il gruppo suonerà a un festival. Ali è emozionato, ma anche un po' nervoso.
F علی پرستار است. در یک بیمارستان بزرگ کار می‌کند و اغلب شب‌ها کار می‌کند. کارش را دوست دارد، اما خیلی خسته‌کننده است. در اوقات فراغتش در یک گروه کوچک گیتار می‌زند. ماه آینده گروه قرار است در یک جشنواره بنوازد. علی هیجان‌زده است، اما کمی هم مضطرب.
? What is Ali's job?|He is a nurse.|He is a musician.|He is a doctor.
? When does he often work?|At night|In the morning|At weekends
? What is going to happen next month?|The band is going to play at a festival.|Ali is going to change job.|Ali is going on holiday.
> What is your job or your dream job, and what do you do in your free time?|Parla del tuo lavoro (o del lavoro dei sogni) e del tuo tempo libero.|از کارت (یا کار رؤیایی‌ات) و اوقات فراغتت بگو.|I'm a teacher. In my free time I like reading and walking in the park.
=r_trip|2|Viaggi ed esperienze|🧳|A trip that went wrong
E Have you ever had a terrible holiday? Last year Marco and his girlfriend booked a cheap hostel in Lisbon. When they arrived, the airline lost their luggage. The hostel was noisy and the shower didn't work. But they decided to stay positive. They bought some clothes, went sightseeing and watched the sunset by the river. In the end, it became one of their best trips.
I Ti è mai capitata una vacanza terribile? L'anno scorso Marco e la sua ragazza hanno prenotato un ostello economico a Lisbona. Quando sono arrivati, la compagnia aerea ha perso i loro bagagli. L'ostello era rumoroso e la doccia non funzionava. Ma hanno deciso di restare positivi. Hanno comprato dei vestiti, hanno fatto un giro turistico e hanno guardato il tramonto sul fiume. Alla fine è diventato uno dei loro viaggi migliori.
F آیا تا حالا تعطیلات افتضاحی داشته‌ای؟ پارسال مارکو و دوست‌دخترش یک مسافرخانهٔ ارزان در لیسبون رزرو کردند. وقتی رسیدند، شرکت هواپیمایی چمدان‌هایشان را گم کرد. مسافرخانه پرسروصدا بود و دوش کار نمی‌کرد. اما تصمیم گرفتند مثبت بمانند. چند لباس خریدند، به گشت و گذار رفتند و غروب آفتاب را کنار رودخانه تماشا کردند. در آخر، یکی از بهترین سفرهایشان شد.
? What happened when they arrived?|The airline lost their luggage.|The hostel was closed.|They missed their train.
? What was wrong with the hostel?|It was noisy and the shower didn't work.|It was expensive.|It was far from the centre.
? How did the trip end?|It became one of their best trips.|They went home early.|They changed hotel.
> Have you ever had a problem on a trip? What happened?|Ti è mai successo un problema in viaggio? Cos'è successo?|تا حالا در سفر مشکلی برایت پیش آمده؟ چه شد؟|Yes, once I missed my train, and I waited three hours at the station.
=r_buy|2|Fare acquisti|🛍️|Online or in a shop?
E These days many people buy almost everything online. It's quick, delivery is often free and you can compare prices easily. However, you can't try clothes on, and sending things back can be annoying. Some people still prefer shops because they like touching things before they buy them and asking a shop assistant for advice. What about you?
I Oggigiorno molte persone comprano quasi tutto online. È veloce, la consegna spesso è gratuita e si possono confrontare i prezzi facilmente. Però non puoi provare i vestiti e rimandare indietro le cose può essere fastidioso. Alcune persone preferiscono ancora i negozi perché amano toccare le cose prima di comprarle e chiedere consiglio a un commesso. E tu?
F این روزها خیلی‌ها تقریباً همه چیز را آنلاین می‌خرند. سریع است، ارسال اغلب رایگان است و می‌شود قیمت‌ها را راحت مقایسه کرد. اما نمی‌توانی لباس‌ها را پرو کنی و پس فرستادن اجناس می‌تواند آزاردهنده باشد. بعضی‌ها هنوز مغازه را ترجیح می‌دهند چون دوست دارند قبل از خرید به اجناس دست بزنند و از فروشنده مشورت بگیرند. تو چطور؟
? Which is an advantage of buying online?|You can compare prices easily.|You can try clothes on.|You can talk to a shop assistant.
? What can be annoying online?|Sending things back|Paying|Finding products
? Why do some people prefer shops?|They like touching things before buying.|Shops are cheaper.|Shops are faster.
> Do you prefer shopping online or in shops? Why?|Preferisci comprare online o nei negozi? Perché?|خرید آنلاین را ترجیح می‌دهی یا از مغازه؟ چرا؟|I prefer shops for clothes because I want to try them on, but I buy books online.
=r_firstday|2|Emozioni e carattere|🏫|The first day
E Sam has had a new job since Monday. On the first day he was nervous and a bit scared. He arrived early, but nobody was there, and he felt lonely. Then a cheerful woman came in and gave him a coffee. "Don't be shy," she said. "I was anxious on my first day too!" She was kind and patient, and after an hour Sam was calm. He has been there for four days now, and he's already proud of his work.
I Sam ha un nuovo lavoro da lunedì. Il primo giorno era agitato e un po' spaventato. È arrivato presto, ma non c'era nessuno e si è sentito solo. Poi è entrata una donna allegra e gli ha dato un caffè. «Non essere timido», ha detto. «Anch'io ero in ansia il mio primo giorno!» È stata gentile e paziente, e dopo un'ora Sam era calmo. Ormai è lì da quattro giorni ed è già orgoglioso del suo lavoro.
F سام از دوشنبه کار جدیدی دارد. روز اول مضطرب و کمی ترسیده بود. زود رسید، ولی کسی آنجا نبود و احساس تنهایی کرد. بعد زنی سرحال وارد شد و به او یک قهوه داد. گفت: «خجالتی نباش. من هم روز اولم نگران بودم!» مهربان و صبور بود و بعد از یک ساعت سام آرام شد. حالا چهار روز است آنجاست و از همین حالا به کارش افتخار می‌کند.
? How did Sam feel on the first day?|Nervous and a bit scared|Bored|Angry
? What did the woman give him?|A coffee|A book|A phone
? How long has he been there?|For four days|For a month|Since yesterday
> How did you feel on your first day at work or at school?|Come ti sei sentito il primo giorno di lavoro o di scuola?|روز اول کار یا مدرسه چه حسی داشتی؟|I was nervous, but the other people were kind and friendly.
=r_people|2|Emozioni e carattere|🙂|Two very different sisters
E My two sisters are completely different. Leila is sociable and talkative: she loves parties and makes friends everywhere. Mina is quieter and more creative. She loves painting at home and she doesn't like going out. Leila is sometimes a bit moody, while Mina is very easy-going. They argue sometimes, but they are each other's best friends.
I Le mie due sorelle sono completamente diverse. Leila è socievole e chiacchierona: adora le feste e fa amicizia ovunque. Mina è più tranquilla e più creativa. Adora dipingere a casa e non le piace uscire. Leila a volte è un po' lunatica, mentre Mina è molto tranquilla. A volte litigano, ma sono l'una la migliore amica dell'altra.
F دو خواهرم کاملاً با هم فرق دارند. لیلا اجتماعی و پرحرف است: عاشق مهمانی است و همه جا دوست پیدا می‌کند. مینا آرام‌تر و خلاق‌تر است. عاشق نقاشی کردن در خانه است و بیرون رفتن را دوست ندارد. لیلا گاهی کمی دمدمی‌مزاج است، در حالی که مینا خیلی راحت است. گاهی بحثشان می‌شود، اما بهترین دوست همدیگرند.
? Who loves parties?|Leila|Mina|Both sisters
? What does Mina like doing?|Painting at home|Going to parties|Talking a lot
? Who is sometimes moody?|Leila|Mina|The writer
> Describe the character of someone in your family.|Descrivi il carattere di qualcuno della tua famiglia.|شخصیت یکی از اعضای خانواده‌ات را توصیف کن.|My brother is very funny and generous, but he is a bit lazy.
=r_health|2|La salute|🩺|At the doctor's
E Last week Sara had a sore throat and a fever, so she went to the doctor. The doctor asked about her symptoms and checked her temperature. "It's just a virus," he said. "You don't need antibiotics. You should rest, drink plenty of water and take these pills if the pain gets worse." After four days she recovered completely.
I La settimana scorsa Sara aveva mal di gola e febbre, quindi è andata dal medico. Il medico le ha chiesto dei sintomi e le ha misurato la febbre. "È solo un virus," ha detto. "Non ti servono antibiotici. Dovresti riposare, bere molta acqua e prendere queste pillole se il dolore peggiora." Dopo quattro giorni è guarita completamente.
F هفتهٔ گذشته سارا گلودرد و تب داشت، پس پیش دکتر رفت. دکتر دربارهٔ علائمش پرسید و دمایش را اندازه گرفت. گفت: «فقط یک ویروس است. آنتی‌بیوتیک لازم نداری. باید استراحت کنی، زیاد آب بنوشی و اگر درد بدتر شد این قرص‌ها را بخوری.» بعد از چهار روز کاملاً خوب شد.
? What were Sara's symptoms?|A sore throat and a fever|A headache and a cough|A broken arm
? What did the doctor say?|She didn't need antibiotics.|She needed an operation.|She had to stay in hospital.
? When should she take the pills?|If the pain gets worse|Every morning|Before dinner
> What do you do when you have a cold?|Cosa fai quando hai il raffreddore?|وقتی سرما می‌خوری چه کار می‌کنی؟|When I have a cold, I stay at home, drink hot tea with honey and sleep a lot.
=r_free|2|Tempo libero e passioni|♟️|A new hobby
E Two years ago Reza started playing chess online because he was bored. Now he plays every evening and has joined a local club. He enjoys learning new strategies and he's looking forward to his first competition next month. "Chess has taught me to be patient," he says. "And I've made a lot of new friends."
I Due anni fa Reza ha iniziato a giocare a scacchi online perché si annoiava. Ora gioca ogni sera e si è iscritto a un circolo della sua zona. Gli piace imparare nuove strategie e non vede l'ora della sua prima gara il mese prossimo. "Gli scacchi mi hanno insegnato a essere paziente," dice. "E ho fatto tanti nuovi amici."
F دو سال پیش رضا چون حوصله‌اش سر رفته بود، شروع به بازی شطرنج آنلاین کرد. حالا هر شب بازی می‌کند و عضو یک باشگاه محلی شده است. از یاد گرفتن راهبردهای جدید لذت می‌برد و منتظر اولین مسابقه‌اش در ماه آینده است. می‌گوید: «شطرنج به من صبور بودن را یاد داده. و دوستان جدید زیادی پیدا کرده‌ام.»
? Why did Reza start playing chess?|He was bored.|His father taught him.|For school
? What is happening next month?|His first competition|A trip abroad|A new job
? What has chess taught him?|To be patient|To be fast|To be competitive
> What hobby would you like to start, and why?|Quale hobby vorresti iniziare e perché?|دوست داری چه سرگرمی‌ای را شروع کنی و چرا؟|I'd like to start yoga because I want to relax after work.
=r_work|2|Studio e lavoro|🎓|From university to work
E After she graduated, Elena applied for more than twenty jobs. She had a few interviews, but nobody offered her a job. So she decided to do a short training course in marketing. A month later a small company hired her part-time. She's learning a lot, and if she works hard, she'll probably get a full-time contract next year.
I Dopo la laurea Elena ha fatto domanda per più di venti lavori. Ha fatto qualche colloquio, ma nessuno le ha offerto un lavoro. Così ha deciso di fare un breve corso di formazione in marketing. Un mese dopo una piccola azienda l'ha assunta part-time. Sta imparando molto e, se lavora sodo, probabilmente avrà un contratto a tempo pieno l'anno prossimo.
F النا بعد از فارغ‌التحصیلی برای بیش از بیست شغل درخواست داد. چند مصاحبه داشت، اما هیچ‌کس به او کار پیشنهاد نداد. پس تصمیم گرفت یک دورهٔ آموزشی کوتاه در بازاریابی بگذراند. یک ماه بعد یک شرکت کوچک او را به صورت پاره‌وقت استخدام کرد. دارد خیلی چیزها یاد می‌گیرد و اگر سخت کار کند، احتمالاً سال آینده قرارداد تمام‌وقت می‌گیرد.
? How many jobs did Elena apply for?|More than twenty|Five|Two
? What did she do after the interviews?|A training course|A master's degree|A trip
? What will probably happen next year?|She'll get a full-time contract.|She'll change company.|She'll go back to university.
> What did you study, or what would you like to study?|Cosa hai studiato o cosa ti piacerebbe studiare?|چه خوانده‌ای یا دوست داری چه بخوانی؟|I studied architecture at university, but now I'd like to study design.
=r_home|2|Casa e relazioni|💑|Living together
E When Anna and Tom moved in together, they learned to share everything. Tom loves cooking, so he makes dinner, while Anna does the washing and takes care of the plants. At first they argued about small things, like the heating and the dishwasher. Now they have a simple rule: if something bothers you, say it kindly and immediately.
I Quando Anna e Tom sono andati a vivere insieme, hanno imparato a condividere tutto. Tom adora cucinare, quindi prepara la cena, mentre Anna fa il bucato e si prende cura delle piante. All'inizio litigavano per piccole cose, come il riscaldamento e la lavastoviglie. Ora hanno una regola semplice: se qualcosa ti dà fastidio, dillo con gentilezza e subito.
F وقتی آنا و تام با هم زندگی مشترک را شروع کردند، یاد گرفتند همه چیز را تقسیم کنند. تام عاشق آشپزی است، پس شام درست می‌کند، در حالی که آنا لباس‌ها را می‌شوید و به گیاهان رسیدگی می‌کند. اول سر چیزهای کوچکی مثل شوفاژ و ماشین ظرفشویی بحثشان می‌شد. حالا یک قانون ساده دارند: اگر چیزی اذیتت می‌کند، با مهربانی و فوراً بگو.
? Who makes dinner?|Tom|Anna|They take turns.
? What did they argue about at first?|Small things like the heating|Money|Their families
? What is their rule?|Say what bothers you kindly and immediately.|Never argue.|Do everything together.
> How do you share the jobs at home with the people you live with?|Come dividete i lavori di casa con chi vive con te?|کارهای خانه را با کسانی که با تو زندگی می‌کنند چطور تقسیم می‌کنید؟|My partner cooks and I clean the kitchen. We do the shopping together.
=r_wallet|2|Problemi e soluzioni|👛|The lost wallet
E Last Friday Maya found a wallet which was full of money. She was waiting for the bus when she saw it on the ground. There was no phone number in it, but there was a card from a small library that she knew. She went there and talked to the man who was working at the desk. He called the owner, an old woman who lived alone. "You're the first person who has helped me this week," she told Maya.
I Venerdì scorso Maya ha trovato un portafoglio che era pieno di soldi. Stava aspettando l'autobus quando l'ha visto per terra. Dentro non c'era un numero di telefono, ma c'era la tessera di una piccola biblioteca che lei conosceva. Ci è andata e ha parlato con l'uomo che lavorava al banco. Lui ha chiamato la proprietaria, una donna anziana che viveva da sola. «Sei la prima persona che mi ha aiutato questa settimana», ha detto a Maya.
F جمعه گذشته مایا کیف پولی پیدا کرد که پر از پول بود. منتظر اتوبوس بود که آن را روی زمین دید. شماره تلفنی داخلش نبود، ولی کارت کتابخانه کوچکی در آن بود که مایا می‌شناخت. به آنجا رفت و با مردی که پشت میز کار می‌کرد حرف زد. او به صاحب کیف زنگ زد، زن سالمندی که تنها زندگی می‌کرد. او به مایا گفت: «تو اولین کسی هستی که این هفته به من کمک کرده است.»
? What was Maya doing when she saw the wallet?|She was waiting for the bus.|She was going to the library.|She was talking to a woman.
? What did she find in the wallet?|A card from a library|A phone number|A letter
? Who did the man call?|The owner of the wallet|The police|Maya's mother
> Have you ever lost or found something important? What happened?|Hai mai perso o trovato qualcosa di importante? Cos'è successo?|تا حالا چیز مهمی گم یا پیدا کرده‌ای؟ چه شد؟|Yes, I lost my passport last year, but I found it under my bed two days later.
=r_decide|2|Problemi e decisioni|🤔|A difficult choice
E Daniel got two job offers in the same week. The first one was in his city, with a good salary but boring tasks. The second was abroad: more interesting, but less money and far from his family. He made a list of pros and cons and talked to his friends. In the end he chose the job abroad. "If I don't try now, I'll regret it," he said.
I Daniel ha ricevuto due offerte di lavoro nella stessa settimana. La prima era nella sua città, con un buono stipendio ma compiti noiosi. La seconda era all'estero: più interessante, ma meno soldi e lontano dalla sua famiglia. Ha fatto una lista di pro e contro e ha parlato con i suoi amici. Alla fine ha scelto il lavoro all'estero. "Se non ci provo adesso, me ne pentirò," ha detto.
F دنیل در یک هفته دو پیشنهاد کاری گرفت. اولی در شهر خودش بود، با حقوق خوب اما کارهای خسته‌کننده. دومی خارج از کشور بود: جالب‌تر، اما با پول کمتر و دور از خانواده‌اش. فهرستی از مزایا و معایب نوشت و با دوستانش صحبت کرد. در آخر کار خارج از کشور را انتخاب کرد. گفت: «اگر الان امتحان نکنم، پشیمان می‌شوم.»
? What was the problem with the first job?|The tasks were boring.|The salary was low.|It was far away.
? How did Daniel decide?|He made a list of pros and cons.|He asked his boss.|He tossed a coin.
? Which job did he choose?|The job abroad|The job in his city|Neither
> Tell me about a difficult decision you made.|Racconta una decisione difficile che hai preso.|دربارهٔ یک تصمیم سختی که گرفتی بگو.|I decided to move to another city for work. It was hard, but now I'm happy.
=r_tech|2|La tecnologia|📱|Too much phone?
E Kate checks her phone about a hundred times a day. Last month she noticed that she was always tired and couldn't concentrate. So she tried an experiment: she turned off all notifications and left her smartphone in the kitchen at night. After two weeks she was sleeping better and reading more. Now she uses her phone, but her phone doesn't use her.
I Kate controlla il telefono circa cento volte al giorno. Il mese scorso si è accorta che era sempre stanca e non riusciva a concentrarsi. Così ha provato un esperimento: ha disattivato tutte le notifiche e la notte lasciava lo smartphone in cucina. Dopo due settimane dormiva meglio e leggeva di più. Ora è lei a usare il telefono, non il telefono a usare lei.
F کیت روزی حدود صد بار گوشی‌اش را چک می‌کند. ماه پیش متوجه شد که همیشه خسته است و نمی‌تواند تمرکز کند. پس یک آزمایش کرد: همهٔ اعلان‌ها را خاموش کرد و شب‌ها گوشی هوشمندش را در آشپزخانه گذاشت. بعد از دو هفته بهتر می‌خوابید و بیشتر کتاب می‌خواند. حالا او از گوشی‌اش استفاده می‌کند، نه گوشی از او.
? What problem did Kate notice?|She was always tired.|Her phone was broken.|She had no friends.
? What did she do at night?|She left her phone in the kitchen.|She turned off the wifi.|She read on her phone.
? What happened after two weeks?|She was sleeping better.|She bought a new phone.|She deleted all her apps.
> How much do you use your phone, and for what?|Quanto usi il telefono e per cosa?|چقدر از گوشی‌ات استفاده می‌کنی و برای چه؟|I use my phone a lot, mostly for messages, music and this app.
=r_world|2|Ambiente e società|🌍|Small changes, big difference
E In our neighbourhood a group of volunteers started a simple project: every Saturday they collect rubbish in the park. At first there were only five people, but now more than fifty come. They also teach children how to recycle and they've planted thirty trees. "We can't solve global warming alone," says one volunteer, "but we can make our street a better place."
I Nel nostro quartiere un gruppo di volontari ha iniziato un progetto semplice: ogni sabato raccolgono la spazzatura nel parco. All'inizio erano solo in cinque, ma ora vengono più di cinquanta persone. Insegnano anche ai bambini a riciclare e hanno piantato trenta alberi. "Non possiamo risolvere il riscaldamento globale da soli," dice un volontario, "ma possiamo rendere la nostra strada un posto migliore."
F در محلهٔ ما گروهی از داوطلبان یک طرح ساده را شروع کردند: هر شنبه زباله‌های پارک را جمع می‌کنند. اول فقط پنج نفر بودند، اما حالا بیش از پنجاه نفر می‌آیند. به بچه‌ها هم بازیافت یاد می‌دهند و سی درخت کاشته‌اند. یکی از داوطلبان می‌گوید: «ما به تنهایی نمی‌توانیم گرمایش زمین را حل کنیم، اما می‌توانیم خیابانمان را جای بهتری کنیم.»
? What do the volunteers do every Saturday?|Collect rubbish in the park|Plant flowers|Clean the river
? How many people come now?|More than fifty|Five|Thirty
? What have they planted?|Thirty trees|Fifty flowers|A garden
> What do you do to help the environment?|Cosa fai tu per aiutare l'ambiente?|تو برای کمک به محیط زیست چه کار می‌کنی؟|I recycle plastic and paper, and I try to walk instead of taking the car.
=r_launch|3|Progetti e obiettivi|🚀|A small shop online
E Nina had a small soap shop in Bristol, but few customers came in. She decided to sell online in order to find new clients. First she took part in a short course, then she came up with a simple strategy: one new product every month. The first attempt was difficult and she didn't make a profit. After a year, however, sales were three times higher. "I'll open a second branch as soon as I can," she says.
I Nina aveva un piccolo negozio di saponi a Bristol, ma entravano pochi clienti. Ha deciso di vendere online per trovare nuovi clienti. Prima ha partecipato a un breve corso, poi le è venuta in mente una strategia semplice: un prodotto nuovo ogni mese. Il primo tentativo è stato difficile e non ha guadagnato niente. Dopo un anno, però, le vendite erano tre volte più alte. «Aprirò una seconda filiale appena potrò», dice.
F نینا در بریستول مغازه کوچک صابون داشت، ولی مشتری‌های کمی می‌آمدند. تصمیم گرفت اینترنتی بفروشد تا مشتری‌های تازه پیدا کند. اول در یک دوره کوتاه شرکت کرد، بعد استراتژی ساده‌ای به ذهنش رسید: هر ماه یک محصول تازه. تلاش اول سخت بود و سودی نکرد. ولی بعد از یک سال فروش سه برابر شده بود. می‌گوید: «به محض اینکه بتوانم شعبه دوم را باز می‌کنم.»
? Why did Nina start selling online?|To find new clients|To close her shop|To learn English
? What was her strategy?|One new product every month|Lower prices|A bigger shop
? What will she do as soon as she can?|Open a second branch|Take a holiday|Sell the company
> What would you like to sell in a shop of your own? Why?|Cosa ti piacerebbe vendere in un negozio tuo? Perché?|دوست داری در مغازه خودت چه بفروشی؟ چرا؟|I'd like to sell bread, because I love baking and people always need it.
=r_date|3|Carattere ed emozioni|🌧️|Such a bad day
E It was such a bad day that I still remember it. I had a job interview at nine, but I was so nervous that I hadn't slept. I got on the wrong bus, and it was raining so hard that my shoes were full of water. I arrived exhausted and twenty minutes late. The manager looked at me and smiled. "I had such a terrible morning too," she said. "My dog ate my breakfast!" We laughed, I relaxed, and I got the job.
I È stata una giornata così brutta che me la ricordo ancora. Avevo un colloquio di lavoro alle nove, ma ero così nervoso che non avevo dormito. Ho preso l'autobus sbagliato, e pioveva così forte che avevo le scarpe piene d'acqua. Sono arrivato esausto e con venti minuti di ritardo. La direttrice mi ha guardato e ha sorriso. «Anch'io ho avuto una mattinata terribile», ha detto. «Il cane mi ha mangiato la colazione!» Abbiamo riso, mi sono rilassato e ho avuto il lavoro.
F آن‌قدر روز بدی بود که هنوز یادم هست. ساعت نه مصاحبه کاری داشتم، ولی آن‌قدر مضطرب بودم که نخوابیده بودم. سوار اتوبوس اشتباهی شدم و باران آن‌قدر شدید بود که کفش‌هایم پر از آب شد. خسته و با بیست دقیقه تأخیر رسیدم. مدیر به من نگاه کرد و لبخند زد. گفت: «من هم صبح وحشتناکی داشتم. سگم صبحانه‌ام را خورد!» خندیدیم، آرام شدم و کار را گرفتم.
? Why hadn't the writer slept?|He was nervous.|He was ill.|The dog was noisy.
? What was the weather like?|It was raining hard.|It was snowing.|It was sunny.
? How did the story end?|He got the job.|He went home.|He lost his shoes.
> Tell me about a very bad or a very good day.|Racconta una giornata molto brutta o molto bella.|درباره یک روز خیلی بد یا خیلی خوب تعریف کن.|It was such a good day! We went to the sea and I was so happy that I didn't want to go home.
=r_abroad|3|Discutere e convincere|🌐|Moving abroad: pros and cons
E Many young people dream of living abroad. There are obviously many advantages: you learn a language properly, you meet various people and you see the world from a new perspective. However, it isn't necessarily easy. Although you can call home every day, you miss your family, and even simple things can be difficult. Despite these problems, most people say that it was a positive experience. Overall, the pros are stronger than the cons.
I Molti giovani sognano di vivere all'estero. I vantaggi sono ovviamente tanti: impari bene una lingua, conosci persone diverse e vedi il mondo da una nuova prospettiva. Tuttavia non è necessariamente facile. Anche se puoi chiamare casa ogni giorno, la famiglia ti manca, e anche le cose semplici possono essere difficili. Nonostante questi problemi, la maggior parte delle persone dice che è stata un'esperienza positiva. Nel complesso, i pro sono più forti dei contro.
F بسیاری از جوان‌ها رؤیای زندگی در خارج را دارند. واضح است که مزایای زیادی دارد: زبان را درست یاد می‌گیری، با آدم‌های مختلف آشنا می‌شوی و دنیا را از دیدگاه تازه‌ای می‌بینی. با این حال لزوماً آسان نیست. با اینکه می‌توانی هر روز به خانه زنگ بزنی، دلت برای خانواده تنگ می‌شود و حتی کارهای ساده هم ممکن است سخت باشد. با وجود این مشکلات، بیشتر مردم می‌گویند تجربه مثبتی بوده است. در کل، مزایا از معایب قوی‌ترند.
? What is one advantage of living abroad?|You learn a language properly.|You work less.|You see your family more.
? What can be difficult?|Even simple things|Calling home|Finding friends at home
? What is the writer's opinion overall?|The pros are stronger.|The cons are stronger.|It's always easy.
> Would you like to live abroad? Give one pro and one con.|Ti piacerebbe vivere all'estero? Di' un pro e un contro.|دوست داری در خارج زندگی کنی؟ یک مزیت و یک عیب بگو.|Yes, because I could learn a new language. However, I would miss my friends.
=r_street|3|Vivere insieme|🏘️|The street library
E A few years ago, there was very little to do in our street. Few people knew their neighbours. Then Mrs Grant put a small box of spare books outside her door with a note: "Take one, leave one." In a few weeks the box was full, and people started to stop and talk. Now the local community has a garden and a little café too. It didn't cost much money: just a little time and one good idea.
I Qualche anno fa nella nostra via c'era pochissimo da fare. Poche persone conoscevano i vicini. Poi la signora Grant ha messo davanti alla porta una piccola scatola di libri in più con un biglietto: «Prendine uno, lasciane uno». In poche settimane la scatola era piena e la gente ha cominciato a fermarsi a parlare. Adesso la comunità locale ha anche un giardino e un piccolo bar. Non è costato molto: solo un po' di tempo e una buona idea.
F چند سال پیش در خیابان ما کار زیادی برای انجام دادن نبود. آدم‌های کمی همسایه‌هایشان را می‌شناختند. بعد خانم گرانت جعبه کوچکی از کتاب‌های اضافه‌اش را با یک یادداشت جلوی در گذاشت: «یکی بردار، یکی بگذار.» در چند هفته جعبه پر شد و مردم شروع کردند به ایستادن و حرف زدن. حالا محله یک باغ و یک کافه کوچک هم دارد. پول زیادی لازم نداشت: فقط کمی وقت و یک فکر خوب.
? What was the problem in the street?|Few people knew their neighbours.|There was too much noise.|The houses were expensive.
? What did Mrs Grant put outside her door?|A box of books|A table|A bike
? What does the community have now?|A garden and a café|A school|A cinema
> What could people do to make your street better?|Cosa si potrebbe fare per migliorare la tua via?|برای بهتر شدن خیابان شما چه کاری می‌شود کرد؟|We could plant a few trees and have a small party every summer.
=r_office|3|Al lavoro|💼|The four-day week
E A software company in Manchester decided to try a four-day working week for six months. Staff worked the same hours as before, but they had Fridays off. The results surprised everyone: productivity went up by ten per cent, fewer people were off sick and clients were just as happy. The manager was sceptical at first. "Now I can't imagine going back," she says.
I Un'azienda di software di Manchester ha deciso di provare per sei mesi una settimana lavorativa di quattro giorni. Il personale lavorava lo stesso numero di ore di prima, ma aveva il venerdì libero. I risultati hanno sorpreso tutti: la produttività è salita del dieci per cento, meno persone si sono messe in malattia e i clienti erano soddisfatti come prima. All'inizio la direttrice era scettica. "Ora non riesco a immaginare di tornare indietro," dice.
F یک شرکت نرم‌افزاری در منچستر تصمیم گرفت شش ماه هفتهٔ کاری چهار روزه را امتحان کند. کارکنان همان ساعت‌های قبل را کار می‌کردند، اما جمعه‌ها تعطیل بودند. نتایج همه را غافلگیر کرد: بهره‌وری ده درصد بالا رفت، افراد کمتری مرخصی استعلاجی گرفتند و مشتری‌ها هم به همان اندازه راضی بودند. مدیر اول بدبین بود. او می‌گوید: «حالا نمی‌توانم تصور کنم که برگردیم.»
? How long did the experiment last?|Six months|One year|Four weeks
? What happened to productivity?|It went up by ten per cent.|It went down.|It stayed the same.
? How did the manager feel at first?|Sceptical|Excited|Angry
> Would you like a four-day working week? Why or why not?|Ti piacerebbe una settimana lavorativa di quattro giorni? Perché?|دوست داری هفتهٔ کاری چهار روزه داشته باشی؟ چرا؟|Yes! I want more time for my family, and I work better when I'm not tired.
=r_phone|3|Al telefono|📞|A message for Mr Patel
E "Good morning, Green Design, Lucy speaking. How can I help?" "Hello, could I speak to Mr Patel, please?" "I'm afraid he's in a meeting at the moment. Would you like to leave a message?" "Yes, please. This is Ken Hall from City Bank. Could you ask him to call me back this afternoon? My number is 0161 496 0731." "Of course, Mr Hall. I'll give him the message."
I "Buongiorno, Green Design, sono Lucy. Come posso aiutarla?" "Salve, potrei parlare con il signor Patel, per favore?" "Mi dispiace, al momento è in riunione. Vuole lasciare un messaggio?" "Sì, grazie. Sono Ken Hall della City Bank. Potrebbe chiedergli di richiamarmi oggi pomeriggio? Il mio numero è 0161 496 0731." "Certo, signor Hall. Gli darò il messaggio."
F «صبح بخیر، گرین دیزاین، لوسی هستم. چطور می‌توانم کمکتان کنم؟» «سلام، می‌توانم با آقای پاتل صحبت کنم؟» «متأسفانه الان در جلسه است. می‌خواهید پیغام بگذارید؟» «بله، لطفاً. کن هال از سیتی بانک هستم. می‌شود از ایشان بخواهید امروز بعدازظهر با من تماس بگیرند؟ شماره‌ام ۰۱۶۱ ۴۹۶ ۰۷۳۱ است.» «حتماً، آقای هال. پیغامتان را به ایشان می‌دهم.»
? Why can't Mr Patel answer?|He's in a meeting.|He's on holiday.|He's ill.
? Where does Ken Hall work?|At City Bank|At Green Design|At a hospital
? What does Ken want?|Mr Patel to call him back|To book a meeting|To speak to Lucy's boss
> You call a shop, but the person you need isn't there. What do you say?|Chiami un negozio, ma la persona che cerchi non c'è. Cosa dici?|به یک مغازه زنگ می‌زنی، اما کسی که می‌خواهی نیست. چه می‌گویی؟|Could I leave a message, please? Could you ask her to call me back tomorrow?
=r_then|3|Ieri e oggi|🕰️|When I was a child
E When my grandmother was young, she used to walk three kilometres to school every day. There was no television in the village, so in the evenings the family used to sit together and tell stories. She had never seen the sea before she got married. Nowadays she has a smartphone and video calls me every Sunday. "Life was harder back then," she says, "but people had more time for each other."
I Quando mia nonna era giovane, ogni giorno andava a scuola a piedi per tre chilometri. Nel paese non c'era la televisione, quindi la sera la famiglia si sedeva insieme a raccontare storie. Prima di sposarsi non aveva mai visto il mare. Oggigiorno ha uno smartphone e mi fa una videochiamata ogni domenica. "A quei tempi la vita era più dura," dice, "ma la gente aveva più tempo gli uni per gli altri."
F وقتی مادربزرگم جوان بود، هر روز سه کیلومتر پیاده تا مدرسه می‌رفت. در روستا تلویزیون نبود، پس شب‌ها خانواده دور هم می‌نشستند و قصه تعریف می‌کردند. قبل از ازدواج هرگز دریا را ندیده بود. امروزه گوشی هوشمند دارد و هر یکشنبه با من تماس تصویری می‌گیرد. می‌گوید: «آن موقع زندگی سخت‌تر بود، اما مردم برای همدیگر وقت بیشتری داشتند.»
? How did the grandmother go to school?|She walked three kilometres.|By bus|Her father drove her.
? What did the family do in the evenings?|They told stories.|They watched TV.|They went out.
? When did she see the sea for the first time?|After she got married|As a child|Last year
> What did you use to do when you were a child?|Cosa facevi di solito quando eri bambino/a?|وقتی بچه بودی معمولاً چه کار می‌کردی؟|When I was a child, I used to play in the street with my cousins every evening.
=r_love|3|Relazioni e sentimenti|💌|How we met
E Hasan and Clara met by chance at a train station in Vienna. Her train was three hours late and she was trying to understand the announcements in German. He offered to help, and they ended up having coffee together while they waited. They kept in touch for months, writing long messages every day. Two years later they got married, and they still go back to that station on their anniversary.
I Hasan e Clara si sono conosciuti per caso in una stazione di Vienna. Il treno di lei aveva tre ore di ritardo e lei cercava di capire gli annunci in tedesco. Lui si è offerto di aiutarla e alla fine hanno preso un caffè insieme mentre aspettavano. Sono rimasti in contatto per mesi, scrivendosi lunghi messaggi ogni giorno. Due anni dopo si sono sposati, e ancora tornano in quella stazione per il loro anniversario.
F حسن و کلارا به طور اتفاقی در ایستگاه قطاری در وین با هم آشنا شدند. قطار کلارا سه ساعت تأخیر داشت و او سعی می‌کرد اعلان‌ها را به آلمانی بفهمد. حسن پیشنهاد کمک داد و در آخر در حالی که منتظر بودند با هم قهوه خوردند. ماه‌ها با هم در تماس ماندند و هر روز پیام‌های طولانی می‌نوشتند. دو سال بعد ازدواج کردند و هنوز هم در سالگردشان به آن ایستگاه برمی‌گردند.
? Why was Clara at the station for a long time?|Her train was very late.|She was waiting for Hasan.|She worked there.
? How did they keep in touch?|They wrote long messages.|They met every week.|They called every night.
? What do they do on their anniversary?|They go back to the station.|They travel to Italy.|They have a big party.
> How did you meet your partner or your best friend?|Come hai conosciuto il tuo partner o il tuo migliore amico?|با همسر یا بهترین دوستت چطور آشنا شدی؟|We met at university. We were in the same class and we started studying together.
=r_opinion|3|Opinioni|🗣️|Should children have phones?
E Many parents wonder when they should give their children a smartphone. Some think it's useful: children can call home and feel safe. Others believe phones are bad for concentration and sleep. In my opinion, it depends on the child. If I were a parent, I'd give my child a simple phone at eleven and a smartphone at fourteen, with clear rules. On the other hand, rules only work if parents follow them too!
I Molti genitori si chiedono quando dovrebbero dare uno smartphone ai figli. Alcuni pensano che sia utile: i bambini possono chiamare a casa e sentirsi al sicuro. Altri credono che i telefoni facciano male alla concentrazione e al sonno. Secondo me dipende dal bambino. Se fossi un genitore, darei a mio figlio un telefono semplice a undici anni e uno smartphone a quattordici, con regole chiare. D'altra parte, le regole funzionano solo se anche i genitori le rispettano!
F خیلی از والدین از خودشان می‌پرسند کی باید به بچه‌هایشان گوشی هوشمند بدهند. بعضی فکر می‌کنند مفید است: بچه‌ها می‌توانند به خانه زنگ بزنند و احساس امنیت کنند. بعضی دیگر معتقدند گوشی برای تمرکز و خواب بد است. به نظر من بستگی به بچه دارد. اگر پدر یا مادر بودم، در یازده سالگی یک گوشی ساده و در چهارده سالگی یک گوشی هوشمند با قوانین روشن به بچه‌ام می‌دادم. از طرف دیگر، قوانین فقط وقتی کار می‌کنند که والدین هم رعایتشان کنند!
? Why do some parents think phones are useful?|Children can call home and feel safe.|Children can study better.|Children sleep better.
? When would the writer give a smartphone?|At fourteen|At eleven|At eighteen
? What is the writer's final point?|Parents must follow the rules too.|Phones should be banned.|Children should decide alone.
> At what age should children have a smartphone? Give your opinion.|A che età i bambini dovrebbero avere uno smartphone? Di' la tua opinione.|بچه‌ها از چه سنی باید گوشی هوشمند داشته باشند؟ نظرت را بگو.|In my opinion, fifteen is a good age, because younger children need to play outside.
=r_trouble|3|Problemi e soluzioni|🆘|Locked out
E Last night I came home late and realised I had left my keys at the office. It was raining and my phone battery was almost dead. I knocked on my neighbour's door, but nobody answered. In the end I called a locksmith from a café nearby. He arrived an hour later and charged me eighty euros. Since then I've left a spare key with my sister.
I Ieri sera sono tornato a casa tardi e mi sono reso conto di aver lasciato le chiavi in ufficio. Pioveva e la batteria del telefono era quasi scarica. Ho bussato alla porta del vicino, ma nessuno ha risposto. Alla fine ho chiamato un fabbro da un bar lì vicino. È arrivato un'ora dopo e mi ha fatto pagare ottanta euro. Da allora ho lasciato una chiave di riserva a mia sorella.
F دیشب دیر به خانه آمدم و فهمیدم کلیدهایم را در دفتر جا گذاشته‌ام. باران می‌آمد و باتری گوشی‌ام تقریباً تمام شده بود. در خانهٔ همسایه را زدم، اما کسی جواب نداد. در آخر از یک کافهٔ نزدیک به یک قفل‌ساز زنگ زدم. یک ساعت بعد آمد و هشتاد یورو گرفت. از آن موقع یک کلید یدکی پیش خواهرم گذاشته‌ام.
? Where were the keys?|At the office|In the car|At the neighbour's
? Who helped in the end?|A locksmith|The neighbour|The sister
? What has the writer done since then?|Left a spare key with his sister|Changed the lock|Bought a new phone
> Tell me about a small problem you had and how you solved it.|Racconta un piccolo problema che hai avuto e come l'hai risolto.|دربارهٔ یک مشکل کوچک که داشتی و چطور حلش کردی بگو.|Once my car didn't start, so I called a friend and he took me to work.
=r_news|3|Notizie e racconti|📰|Lost dog travels 60 kilometres home
E A dog that had been lost for three weeks was found outside its old home yesterday. Bella, a small brown dog, had run away during a storm while her family was on holiday. According to the police, she had walked more than sixty kilometres. Her owners were told the news by a neighbour. "We couldn't believe it," said her owner. "She was tired and hungry, but she was fine."
I Un cane che era scomparso da tre settimane è stato ritrovato ieri davanti alla sua vecchia casa. Bella, una piccola cagnolina marrone, era scappata durante un temporale mentre la sua famiglia era in vacanza. Secondo la polizia, aveva camminato per più di sessanta chilometri. I proprietari hanno saputo la notizia da un vicino. "Non potevamo crederci," ha detto la proprietaria. "Era stanca e affamata, ma stava bene."
F سگی که سه هفته گم شده بود، دیروز جلوی خانهٔ قدیمی‌اش پیدا شد. بلا، یک سگ کوچک قهوه‌ای، در طول یک طوفان در حالی که خانواده‌اش در تعطیلات بودند فرار کرده بود. به گفتهٔ پلیس، او بیش از شصت کیلومتر راه رفته بود. صاحبانش خبر را از یک همسایه شنیدند. صاحبش گفت: «باورمان نمی‌شد. خسته و گرسنه بود، اما حالش خوب بود.»
? How long had Bella been lost?|Three weeks|Three days|Sixty days
? When did she run away?|During a storm|At night|During a walk
? Who told the family?|A neighbour|The police|A journalist
> Tell me a piece of news you heard recently.|Raccontami una notizia che hai sentito di recente.|خبری را که اخیراً شنیدی تعریف کن.|I read that a new metro line was opened in my city last week.
=r_goals|4|Obiettivi e lavoro|🎯|By the time I'm forty
E I've been working in the same company for eight years, and lately I've been feeling stuck. So I've started planning. By the end of this year I'll have finished my online course in project management. By next summer I'll have saved enough money to take three months off. And by the time I'm forty, I hope I'll be running my own small business. Ambitious? Maybe. But it's better to try and fail than never to try at all.
I Lavoro nella stessa azienda da otto anni e ultimamente mi sento bloccato. Così ho iniziato a pianificare. Entro la fine di quest'anno avrò finito il mio corso online di project management. Entro la prossima estate avrò messo da parte abbastanza soldi per prendermi tre mesi di pausa. E per quando avrò quarant'anni, spero di gestire una mia piccola attività. Ambizioso? Forse. Ma è meglio provare e fallire che non provarci mai.
F هشت سال است که در یک شرکت کار می‌کنم و اخیراً احساس می‌کنم درجا می‌زنم. پس شروع به برنامه‌ریزی کرده‌ام. تا آخر امسال دورهٔ آنلاین مدیریت پروژه‌ام را تمام کرده‌ام. تا تابستان آینده آن‌قدر پول پس‌انداز کرده‌ام که سه ماه مرخصی بگیرم. و تا وقتی چهل ساله شوم، امیدوارم کسب‌وکار کوچک خودم را اداره کنم. بلندپروازانه است؟ شاید. اما بهتر است امتحان کنی و شکست بخوری تا اینکه هرگز امتحان نکنی.
? How long has the writer been working in the company?|Eight years|Forty years|Three months
? What will he have done by the end of the year?|Finished an online course|Opened a business|Taken three months off
? What is his attitude?|He thinks it's better to try, even if he fails.|He wants to stay in his job.|He's afraid of change.
> Where do you see yourself in five years?|Dove ti vedi tra cinque anni?|پنج سال دیگر خودت را کجا می‌بینی؟|In five years I'll have finished my studies and I hope I'll be living abroad.
=r_bonds|4|Emozioni e rapporti|💖|Long-distance love
E For two years Sina and Laura lived in different countries. They used to say that the hardest part wasn't the distance but the time difference: when one was waking up, the other was going to bed. They found small ways to stay close: watching the same film at the same time, cooking the same recipe, sending voice messages instead of texts. "It taught us to really listen to each other," Laura says.
I Per due anni Sina e Laura hanno vissuto in paesi diversi. Dicevano che la parte più difficile non era la distanza ma il fuso orario: quando uno si svegliava, l'altra andava a letto. Hanno trovato piccoli modi per restare vicini: guardare lo stesso film nello stesso momento, cucinare la stessa ricetta, mandarsi messaggi vocali invece che scritti. "Ci ha insegnato ad ascoltarci davvero," dice Laura.
F سینا و لورا دو سال در دو کشور مختلف زندگی کردند. می‌گفتند سخت‌ترین بخش فاصله نبود بلکه اختلاف ساعت بود: وقتی یکی بیدار می‌شد، دیگری می‌خوابید. راه‌های کوچکی برای نزدیک ماندن پیدا کردند: تماشای یک فیلم در یک زمان، پختن یک دستور غذا، فرستادن پیام صوتی به جای پیام متنی. لورا می‌گوید: «به ما یاد داد واقعاً به حرف همدیگر گوش بدهیم.»
? What was the hardest part for them?|The time difference|The cost of flights|Their families
? How did they stay close?|They did the same things at the same time.|They met every month.|They called every hour.
? What did the experience teach them?|To really listen to each other|To travel more|To be patient with money
> What small things make a relationship stronger, in your opinion?|Secondo te, quali piccole cose rendono più forte una relazione?|به نظرت چه چیزهای کوچکی یک رابطه را قوی‌تر می‌کند؟|I think listening, saying thank you and spending time together without phones.
=r_persuade|4|Discutere e convincere|🧠|Should homework be banned?
E Some schools have decided to stop giving homework to children under twelve. Supporters argue that children need time to play, rest and be with their families. Furthermore, studies suggest that homework does little to improve results at primary school. On the other hand, many parents believe homework teaches responsibility. To some extent, both sides are right: perhaps the answer is less homework, but better homework.
I Alcune scuole hanno deciso di smettere di dare i compiti ai bambini sotto i dodici anni. I sostenitori sostengono che i bambini hanno bisogno di tempo per giocare, riposare e stare con la famiglia. Inoltre, gli studi suggeriscono che alle elementari i compiti servono poco a migliorare i risultati. D'altra parte, molti genitori credono che i compiti insegnino la responsabilità. In una certa misura, entrambe le parti hanno ragione: forse la risposta è meno compiti, ma compiti migliori.
F بعضی مدرسه‌ها تصمیم گرفته‌اند به بچه‌های زیر دوازده سال تکلیف ندهند. طرفداران استدلال می‌کنند که بچه‌ها به وقت برای بازی، استراحت و بودن با خانواده نیاز دارند. علاوه بر این، پژوهش‌ها نشان می‌دهند که تکلیف در دبستان کمک چندانی به بهتر شدن نتایج نمی‌کند. از طرف دیگر، بسیاری از والدین معتقدند تکلیف مسئولیت‌پذیری یاد می‌دهد. تا حدی هر دو طرف درست می‌گویند: شاید پاسخ، تکلیف کمتر اما بهتر باشد.
? What do supporters of the ban say?|Children need time to play and rest.|Homework is too easy.|Teachers are too busy.
? What do many parents believe?|Homework teaches responsibility.|Homework should be longer.|Schools should close earlier.
? What is the writer's conclusion?|Less homework, but better homework|No homework at all|More homework
> Give one argument for and one against homework.|Dai un argomento a favore e uno contro i compiti.|یک دلیل موافق و یک دلیل مخالف تکلیف بگو.|On the one hand, homework helps you practise. On the other hand, children need free time.
=r_conflict|4|Conflitti e problemi|⚖️|The noisy neighbours
E For months, the Rossis argued with their new neighbours about noise. The music started at midnight and didn't stop until three. They left notes, complained to the landlord and even threatened to call the police. Then one day Mrs Rossi knocked on the door with a cake. She discovered that the young man worked night shifts and had no idea the walls were so thin. If she had talked to him earlier, months of stress could have been avoided.
I Per mesi i Rossi hanno litigato con i nuovi vicini per il rumore. La musica iniziava a mezzanotte e non finiva fino alle tre. Avevano lasciato biglietti, si erano lamentati con il padrone di casa e avevano persino minacciato di chiamare la polizia. Poi un giorno la signora Rossi ha bussato alla porta con una torta. Ha scoperto che il ragazzo faceva i turni di notte e non aveva idea che i muri fossero così sottili. Se gli avesse parlato prima, si sarebbero potuti evitare mesi di stress.
F خانوادهٔ روسی ماه‌ها با همسایه‌های جدیدشان سر سروصدا دعوا داشتند. موسیقی نیمه‌شب شروع می‌شد و تا ساعت سه قطع نمی‌شد. یادداشت گذاشتند، به صاحب‌خانه شکایت کردند و حتی تهدید کردند که به پلیس زنگ می‌زنند. بعد یک روز خانم روسی با یک کیک در خانه‌شان را زد. فهمید که مرد جوان شیفت شب کار می‌کند و اصلاً نمی‌دانست دیوارها این‌قدر نازک‌اند. اگر زودتر با او صحبت کرده بود، می‌شد از ماه‌ها استرس جلوگیری کرد.
? When did the music usually start?|At midnight|At ten|In the afternoon
? What did Mrs Rossi bring?|A cake|A letter from the police|Flowers
? What is the lesson of the story?|Talking earlier could have avoided the stress.|You should always call the police.|You should move house.
> How do you usually solve a problem with someone?|Come risolvi di solito un problema con qualcuno?|معمولاً مشکل با کسی را چطور حل می‌کنی؟|I try to talk calmly and listen to the other person before I decide anything.
=r_change|4|Cambiamenti e vita|🌱|Starting again
E At forty-five, Farid decided to leave his secure job in a bank and retrain as a nurse. His friends thought he was crazy. The course was hard and he had to study alongside people half his age. But he says it was the best decision of his life. "I wish I had done it earlier," he admits. "Money matters, but feeling useful matters more." He now works in a children's hospital and has never been happier.
I A quarantacinque anni Farid ha deciso di lasciare il suo lavoro sicuro in banca e riqualificarsi come infermiere. I suoi amici pensavano che fosse pazzo. Il corso era difficile e ha dovuto studiare accanto a persone che avevano la metà dei suoi anni. Ma dice che è stata la decisione migliore della sua vita. "Vorrei averlo fatto prima," ammette. "I soldi contano, ma sentirsi utili conta di più." Ora lavora in un ospedale pediatrico e non è mai stato così felice.
F فرید در چهل‌وپنج سالگی تصمیم گرفت کار امنش در بانک را رها کند و برای پرستار شدن دوباره آموزش ببیند. دوستانش فکر می‌کردند دیوانه شده است. دوره سخت بود و مجبور بود کنار کسانی درس بخواند که نصف سن او را داشتند. اما می‌گوید بهترین تصمیم زندگی‌اش بود. اعتراف می‌کند: «کاش زودتر این کار را کرده بودم. پول مهم است، اما احساس مفید بودن مهم‌تر است.» حالا در یک بیمارستان کودکان کار می‌کند و هرگز این‌قدر خوشحال نبوده است.
? What was Farid's old job?|He worked in a bank.|He was a teacher.|He was a doctor.
? What did his friends think?|That he was crazy|That it was a great idea|That he was too young
? What does Farid wish?|That he had done it earlier|That he had stayed at the bank|That he had more money
> Is there something you wish you had done differently?|C'è qualcosa che vorresti aver fatto diversamente?|چیزی هست که کاش جور دیگری انجامش داده بودی؟|I wish I had started learning English earlier, when I was at school.
=r_character|5|Carattere e modi di fare|🧩|Introverts at work
E For a long time, offices were designed for outgoing people: open spaces, endless meetings, team-building days. Yet roughly a third of us are introverts, who recharge by being alone rather than with others. Being introverted isn't the same as being shy; many introverts are confident speakers. They simply prefer deep conversations to small talk, and they often do their best thinking in silence. If companies had understood this earlier, they might have kept some of their most thoughtful employees.
I Per molto tempo gli uffici sono stati progettati per le persone estroverse: open space, riunioni infinite, giornate di team building. Eppure circa un terzo di noi è introverso, cioè si ricarica stando da solo piuttosto che con gli altri. Essere introversi non è la stessa cosa che essere timidi; molti introversi parlano in pubblico con sicurezza. Semplicemente preferiscono le conversazioni profonde alle chiacchiere di circostanza, e spesso pensano meglio nel silenzio. Se le aziende l'avessero capito prima, avrebbero potuto tenersi alcuni dei loro dipendenti più riflessivi.
F مدت‌ها دفترهای کار برای آدم‌های برون‌گرا طراحی می‌شدند: فضاهای باز، جلسه‌های بی‌پایان، روزهای تیم‌سازی. با این حال حدود یک‌سوم ما درون‌گرا هستیم، یعنی با تنها بودن انرژی می‌گیریم نه با بودن کنار دیگران. درون‌گرا بودن با خجالتی بودن یکی نیست؛ بسیاری از درون‌گراها با اعتمادبه‌نفس صحبت می‌کنند. فقط گفت‌وگوی عمیق را به گپ‌های معمولی ترجیح می‌دهند و اغلب در سکوت بهتر فکر می‌کنند. اگر شرکت‌ها زودتر این را فهمیده بودند، شاید بعضی از متفکرترین کارمندانشان را از دست نمی‌دادند.
? How do introverts recharge?|By being alone|By meeting people|By working more
? According to the text, introverts are…|not necessarily shy.|always shy.|bad speakers.
? What do introverts prefer?|Deep conversations|Small talk|Big meetings
> Are you more of an introvert or an extrovert? Give an example.|Sei più introverso o estroverso? Fai un esempio.|بیشتر درون‌گرا هستی یا برون‌گرا؟ مثال بزن.|I'm more of an introvert: after a party I need a quiet evening at home to recharge.
=r_feelings|5|Emozioni forti|🌊|The day I nearly gave up
E I was exhausted. After three failed attempts at my driving test, I was absolutely devastated and ready to give up. My instructor, however, refused to let me. "You don't fail because you can't drive," she said, "you fail because you panic." We spent the next month practising breathing as much as driving. On the fourth attempt I was still nervous, but no longer overwhelmed. When the examiner said "Congratulations", I was so ecstatic that I hugged him.
I Ero sfinito. Dopo tre tentativi falliti all'esame di guida, ero completamente distrutto e pronto a mollare. La mia istruttrice, però, si è rifiutata di lasciarmelo fare. "Non vieni bocciato perché non sai guidare," mi ha detto, "vieni bocciato perché ti fai prendere dal panico." Il mese successivo abbiamo esercitato la respirazione tanto quanto la guida. Al quarto tentativo ero ancora nervoso, ma non più sopraffatto. Quando l'esaminatore ha detto "Congratulazioni", ero così euforico che l'ho abbracciato.
F خسته و از پا افتاده بودم. بعد از سه بار رد شدن در امتحان رانندگی، کاملاً داغان بودم و آماده بودم که دست بکشم. اما مربی‌ام اجازه نداد. گفت: «تو رد نمی‌شوی چون رانندگی بلد نیستی، رد می‌شوی چون وحشت می‌کنی.» ماه بعد را به همان اندازه که رانندگی تمرین کردیم، تنفس هم تمرین کردیم. بار چهارم هنوز مضطرب بودم، اما دیگر غرق نشده بودم. وقتی ممتحن گفت «تبریک می‌گویم»، آن‌قدر خوشحال بودم که بغلش کردم.
? Why did the writer fail the test, according to the instructor?|Because he panicked|Because he couldn't drive|Because the examiner was strict
? What did they practise?|Breathing as well as driving|Only parking|The theory test
? How did he react when he passed?|He hugged the examiner.|He cried.|He called his mother.
> Describe a moment when you felt really proud or really frustrated.|Descrivi un momento in cui ti sei sentito davvero orgoglioso o davvero frustrato.|لحظه‌ای را توصیف کن که واقعاً احساس غرور یا ناامیدی کردی.|I felt really proud when I passed my university exam after months of studying.
=r_talking|5|Rapporti e comunicazione|🤝|The art of listening
E Most of us don't listen to understand; we listen to reply. While the other person is still talking, we are already preparing our answer, or waiting for a chance to tell our own story. Good listeners do something different: they ask questions, they let silences happen, and they resist the urge to give advice nobody asked for. It sounds simple, but people who feel truly heard tend to open up, and that is how friendships deepen.
I La maggior parte di noi non ascolta per capire; ascolta per rispondere. Mentre l'altra persona sta ancora parlando, stiamo già preparando la nostra risposta o aspettiamo l'occasione per raccontare la nostra storia. I buoni ascoltatori fanno qualcosa di diverso: fanno domande, lasciano che ci siano silenzi e resistono alla tentazione di dare consigli che nessuno ha chiesto. Sembra semplice, ma le persone che si sentono davvero ascoltate tendono ad aprirsi, ed è così che le amicizie si approfondiscono.
F بیشتر ما گوش نمی‌دهیم تا بفهمیم؛ گوش می‌دهیم تا جواب بدهیم. وقتی طرف مقابل هنوز حرف می‌زند، ما داریم جوابمان را آماده می‌کنیم یا منتظریم فرصتی پیدا کنیم تا داستان خودمان را تعریف کنیم. شنوندگان خوب کار دیگری می‌کنند: سؤال می‌پرسند، اجازه می‌دهند سکوت پیش بیاید و در برابر وسوسهٔ نصیحتی که کسی نخواسته مقاومت می‌کنند. ساده به نظر می‌رسد، اما کسانی که احساس کنند واقعاً شنیده شده‌اند معمولاً درد دل می‌کنند، و این‌طوری دوستی‌ها عمیق‌تر می‌شوند.
? According to the text, most people listen in order to…|reply|understand|learn
? What do good listeners avoid?|Giving advice nobody asked for|Asking questions|Silences
? What happens when people feel heard?|They tend to open up.|They stop talking.|They give more advice.
> What makes someone a good friend, in your view?|Secondo te, cosa rende qualcuno un buon amico?|به نظرت چه چیزی کسی را دوست خوبی می‌کند؟|A good friend listens without judging and is there when you really need them.
=r_challenge|5|Sfide e risultati|🏔️|Failure as a teacher
E Behind almost every success story there is a long list of setbacks. The inventor of a famous vacuum cleaner built over five thousand prototypes before one finally worked. What separates people who achieve their goals from those who don't is rarely talent alone; it is the willingness to persevere when progress seems invisible. Rather than asking "Why did I fail?", it may be more useful to ask "What did this teach me?"
I Dietro quasi ogni storia di successo c'è una lunga lista di battute d'arresto. L'inventore di un famoso aspirapolvere ha costruito più di cinquemila prototipi prima che uno finalmente funzionasse. Ciò che separa chi raggiunge i propri obiettivi da chi non ci riesce raramente è solo il talento; è la disponibilità a perseverare quando i progressi sembrano invisibili. Invece di chiedersi "Perché ho fallito?", può essere più utile chiedersi "Cosa mi ha insegnato questo?"
F پشت تقریباً هر داستان موفقیتی فهرست بلندی از شکست‌های موقت هست. مخترع یک جاروبرقی معروف بیش از پنج هزار نمونهٔ اولیه ساخت تا بالاخره یکی کار کرد. چیزی که کسانی را که به هدفشان می‌رسند از بقیه جدا می‌کند به‌ندرت فقط استعداد است؛ آمادگی برای پشتکار است وقتی پیشرفت به چشم نمی‌آید. به جای اینکه بپرسیم «چرا شکست خوردم؟»، شاید مفیدتر باشد بپرسیم «این به من چه یاد داد؟»
? How many prototypes did the inventor build?|Over five thousand|Fifty|Five hundred
? What separates successful people, according to the text?|The willingness to persevere|Talent alone|Luck
? What question does the writer suggest?|What did this teach me?|Why did I fail?|Who is to blame?
> Tell me about something you achieved after many attempts.|Raccontami qualcosa che hai ottenuto dopo molti tentativi.|دربارهٔ چیزی بگو که بعد از تلاش‌های زیاد به دستش آوردی.|It took me three years to find a job I really like, but I never gave up.
=r_attitude|6|Carattere e atteggiamenti|🎭|The quiet cost of cynicism
E Cynicism often passes for intelligence. The colleague who dismisses every new idea as naive can seem shrewder than the one who gets enthusiastic. Yet research suggests that cynical people tend to earn less, trust fewer people and, perhaps unsurprisingly, report lower wellbeing. Not only do they miss opportunities, but they also discourage those around them. A healthy scepticism, questioning claims rather than people, is valuable; reflexive cynicism is merely complacency in disguise.
I Il cinismo spesso passa per intelligenza. Il collega che liquida ogni nuova idea come ingenua può sembrare più acuto di quello che si entusiasma. Eppure le ricerche suggeriscono che le persone ciniche tendono a guadagnare meno, a fidarsi di meno persone e, forse non a caso, a dichiarare un benessere inferiore. Non solo perdono opportunità, ma scoraggiano anche chi sta loro intorno. Un sano scetticismo, che mette in dubbio le affermazioni piuttosto che le persone, è prezioso; il cinismo riflesso è solo compiacimento travestito.
F بدبینی اغلب به جای هوشمندی گرفته می‌شود. همکاری که هر ایدهٔ تازه‌ای را ساده‌لوحانه می‌داند ممکن است زیرک‌تر از کسی به نظر برسد که مشتاق می‌شود. با این حال پژوهش‌ها نشان می‌دهند که آدم‌های بدبین معمولاً درآمد کمتری دارند، به افراد کمتری اعتماد می‌کنند و، شاید طبیعتاً، رضایت کمتری از زندگی گزارش می‌کنند. نه تنها فرصت‌ها را از دست می‌دهند، بلکه اطرافیانشان را هم دلسرد می‌کنند. شک‌ورزی سالم، یعنی زیر سؤال بردن ادعاها نه آدم‌ها، ارزشمند است؛ بدبینی خودکار فقط از خود راضی بودنی در لباس مبدل است.
? What does research suggest about cynical people?|They tend to earn less.|They are more intelligent.|They are more successful.
? What is the difference between scepticism and cynicism?|Scepticism questions claims, not people.|They are the same thing.|Cynicism is healthier.
? How does the writer describe reflexive cynicism?|As complacency in disguise|As a sign of wisdom|As a useful habit
> Do you tend to be optimistic or sceptical about new ideas? Why?|Tendi a essere ottimista o scettico verso le idee nuove? Perché?|معمولاً نسبت به ایده‌های تازه خوش‌بینی یا شکاک؟ چرا؟|I'm usually optimistic, although I like to check the facts before I get too excited.
=r_speech|6|Discorso e giudizio|⚖️|Why we believe what we believe
E It is tempting to assume that we form our opinions by weighing the evidence. In reality, we often decide first and justify later. Psychologists call this motivated reasoning: we find compelling any argument that supports what we already believe, and dubious any argument that contradicts it. The most articulate people are not immune; if anything, they are better at constructing plausible justifications. Conceding that we might be wrong is uncomfortable, but it is the only way to think clearly.
I Si è tentati di pensare che ci formiamo le opinioni soppesando le prove. In realtà spesso prima decidiamo e poi giustifichiamo. Gli psicologi lo chiamano ragionamento motivato: troviamo convincente qualsiasi argomento che sostenga ciò in cui crediamo già, e discutibile qualsiasi argomento che lo contraddica. Le persone più brave a esprimersi non ne sono immuni; anzi, sono più abili a costruire giustificazioni plausibili. Ammettere che potremmo sbagliarci è scomodo, ma è l'unico modo per pensare con chiarezza.
F وسوسه‌انگیز است که فکر کنیم نظرهایمان را با سنجیدن شواهد می‌سازیم. در واقع اغلب اول تصمیم می‌گیریم و بعد توجیه می‌کنیم. روان‌شناسان این را استدلال جهت‌دار می‌نامند: هر استدلالی را که از باور فعلی‌مان حمایت کند قانع‌کننده و هر استدلالی را که آن را نقض کند مشکوک می‌دانیم. خوش‌بیان‌ترین آدم‌ها هم مصون نیستند؛ حتی در ساختن توجیه‌های باورپذیر ماهرترند. پذیرفتن اینکه ممکن است اشتباه کنیم ناخوشایند است، اما تنها راه درست فکر کردن است.
? What is motivated reasoning?|Deciding first and justifying later|Weighing all the evidence|Changing your mind easily
? What is true about articulate people?|They are better at building justifications.|They are immune to it.|They always think clearly.
? What is the only way to think clearly, according to the text?|Conceding that we might be wrong|Reading more news|Trusting experts
> Tell me about a time you changed your mind about something important.|Racconta una volta in cui hai cambiato idea su qualcosa di importante.|دربارهٔ زمانی بگو که نظرت را دربارهٔ چیز مهمی عوض کردی.|I used to think that working from home was lazy, but after trying it I realised I was more productive.
=r_causes|6|Problemi, cause ed effetti|🌍|The four-minute shower
E When Cape Town came close to running out of water in 2018, the city faced an unprecedented crisis. Officials warned that taps might be turned off for millions of people. What followed was remarkable: residents cut their water use by more than half, taking four-minute showers and reusing water from washing machines. The crisis was eventually alleviated by rain, but its repercussions lasted. It showed that, faced with an inevitable threat, people can change their habits far faster than experts predict.
I Quando nel 2018 Città del Capo è arrivata vicina a rimanere senz'acqua, la città ha affrontato una crisi senza precedenti. Le autorità avvertivano che i rubinetti avrebbero potuto essere chiusi per milioni di persone. Quello che è seguito è stato notevole: gli abitanti hanno ridotto il consumo d'acqua di oltre la metà, facendo docce di quattro minuti e riutilizzando l'acqua delle lavatrici. Alla fine la crisi è stata alleviata dalla pioggia, ma le sue ripercussioni sono durate. Ha dimostrato che, di fronte a una minaccia inevitabile, le persone possono cambiare le proprie abitudini molto più in fretta di quanto prevedano gli esperti.
F وقتی در سال ۲۰۱۸ کیپ‌تاون نزدیک بود آبش تمام شود، شهر با بحرانی بی‌سابقه روبه‌رو شد. مسئولان هشدار دادند که ممکن است شیرهای آب برای میلیون‌ها نفر بسته شود. آنچه بعد اتفاق افتاد قابل توجه بود: ساکنان مصرف آب را بیش از نصف کم کردند، چهار دقیقه دوش گرفتند و آب ماشین لباسشویی را دوباره استفاده کردند. سرانجام باران بحران را کاهش داد، اما پیامدهایش ماند. نشان داد که مردم در برابر تهدیدی اجتناب‌ناپذیر می‌توانند خیلی سریع‌تر از پیش‌بینی کارشناسان عادت‌هایشان را تغییر دهند.
? What was the crisis in Cape Town?|The city nearly ran out of water.|There was a flood.|There was no electricity.
? How much did residents cut their water use?|By more than half|By ten per cent|By a quarter
? What did the crisis show?|People can change habits faster than expected.|Experts are always right.|Rain solves every problem.
> What is a problem in your city, and what could people do about it?|Qual è un problema della tua città e cosa potrebbe fare la gente?|یک مشکل شهرت چیست و مردم برای آن چه کاری می‌توانند بکنند؟|Air pollution is a big problem in Tehran. People could use public transport more often.
`;
const READINGS = READINGS_SRC.trim().split('\n=').map(b => {
  const ls = b.replace(/^=/, '').split('\n'), [id, lv, unit, icon, title] = ls[0].split('|');
  const r = { id, lv: +lv, unit, icon, title, en: '', it: '', fa: '', qs: [], ask: null };
  ls.slice(1).forEach(l => {
    const c = l[0], v = l.slice(2).trim();
    if (c === 'E') r.en = v; else if (c === 'I') r.it = v; else if (c === 'F') r.fa = v;
    else if (c === '?') { const [q, ...opts] = v.split('|'); r.qs.push({ q, opts }); }
    else if (c === '>') { const [q, it, fa, model] = v.split('|'); r.ask = { q, it, fa, model }; }
  });
  return r;
});
