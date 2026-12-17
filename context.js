// English Together – dal B1 in su le parole nuove arrivano dentro gli esercizi, senza elenco prima.
// #id (usato in curriculum.js con C|id), poi una riga per parola: inglese|italiano|farsi
// {parola} = la parola nuova; {forma usata=parola del dizionario} se nella frase è coniugata o al plurale
// #r1, #r2… (usati con M|id) = parole già imparate che tornano in frasi nuove: qui una frase può avere più {parole}
// [giusta;sbagliata;sbagliata] = la forma da scegliere, con la regola appena spiegata
const CONTEXT_SRC = `
#v1
I've never [been;be;went] on a train {journey} at night.|Non ho mai fatto un viaggio in treno di notte.|تا حالا سفر شبانه با قطار نرفته‌ام.
Have you ever [taken;took;take] a {trip} with your friends?|Hai mai fatto un viaggio con i tuoi amici?|تا حالا با دوستانت به سفر رفته‌ای؟
We have {[visited;visit;visiting]=visit} three countries in Europe.|Abbiamo visitato tre paesi in Europa.|ما از سه کشور در اروپا دیدن کرده‌ایم.
She has {explored=explore} every street in the old town.|Ha esplorato ogni strada del centro storico.|او همه خیابان‌های شهر قدیمی را گشته است.
Have you ever [tried;try;trying] {foreign} food?|Hai mai provato il cibo straniero?|تا حالا غذای خارجی امتحان کرده‌ای؟
I've never [met;meet;meeted] a {famous} person.|Non ho mai incontrato una persona famosa.|تا حالا آدم معروفی را ندیده‌ام.
He [has seen;have seen;has saw] many {ancient} cities in Iran.|Ha visto molte città antiche in Iran.|او شهرهای باستانی زیادی در ایران دیده است.
We've never [had;has;having] so many {guests=guest} at home.|Non abbiamo mai avuto così tanti ospiti a casa.|تا حالا این‌قدر مهمان در خانه نداشته‌ایم.
#v2
It's the best {experience} I've ever [had;have;has].|È la migliore esperienza che abbia mai avuto.|بهترین تجربه‌ای است که تا حالا داشته‌ام.
She loves {nature}, but she has never [slept;sleep;sleeped] in a tent.|Ama la natura, ma non ha mai dormito in tenda.|عاشق طبیعت است، ولی هیچ وقت در چادر نخوابیده است.
I [have read;has read;have readed] a lot about Persian {culture}.|Ho letto molto sulla cultura persiana.|درباره فرهنگ ایران زیاد خوانده‌ام.
Have you ever [studied;study;studying] the {history} of your city?|Hai mai studiato la storia della tua città?|تا حالا تاریخ شهرت را خوانده‌ای؟
The children have never [seen;saw;see] a real {castle}.|I bambini non hanno mai visto un castello vero.|بچه‌ها تا حالا قلعه واقعی ندیده‌اند.
Has she ever [been;went;be] inside the royal {palace}?|È mai stata dentro il palazzo reale?|تا حالا داخل کاخ سلطنتی رفته است؟
We've [taken;took;take] hundreds of photos of this {monument}.|Abbiamo fatto centinaia di foto a questo monumento.|صدها عکس از این بنای تاریخی گرفته‌ایم.
I've never [done;did;do] a {tour} with a guide.|Non ho mai fatto una visita con una guida.|تا حالا با راهنما به تور نرفته‌ام.
#v3
I've already {[arranged;arrange;arranging]=arrange} everything for the weekend.|Ho già organizzato tutto per il fine settimana.|همه چیز را برای آخر هفته هماهنگ کرده‌ام.
Have you [made;make;making] the {booking} yet?|Hai già fatto la prenotazione?|هنوز رزرو نکرده‌ای؟
The last {available} room has just [gone;went;go].|L'ultima camera disponibile è appena andata via.|آخرین اتاق خالی همین الان رفت.
We haven't [found;find;finded] any {accommodation} yet.|Non abbiamo ancora trovato un alloggio.|هنوز جایی برای اقامت پیدا نکرده‌ایم.
They've already [stayed;stay;staying] in this {hostel}.|Hanno già dormito in questo ostello.|آن‌ها قبلاً در این هاستل مانده‌اند.
Have you {[checked;check;checking] in=check in} yet?|Hai già fatto il check-in?|هنوز پذیرش نشده‌ای؟
Our neighbours have already {[checked;check;checking] out=check out}.|I nostri vicini di camera hanno già lasciato l'hotel.|همسایه‌های ما اتاقشان را تحویل داده‌اند.
She has just {[returned;return;returning]=return} from Greece.|È appena tornata dalla Grecia.|او تازه از یونان برگشته است.
#v4
Our {luggage} [hasn't arrived;haven't arrived;hasn't arrive] yet.|I nostri bagagli non sono ancora arrivati.|چمدان‌هایمان هنوز نرسیده‌اند.
I've already [packed;pack;packing] my {backpack}.|Ho già preparato lo zaino.|کوله‌پشتی‌ام را بسته‌ام.
They've just [changed;change;changing] our {departure} time.|Hanno appena cambiato l'orario della nostra partenza.|همین الان ساعت حرکت ما را عوض کردند.
Have you [checked;check;checking] the {arrival} time yet?|Hai già controllato l'orario di arrivo?|ساعت رسیدن را هنوز نگاه نکرده‌ای؟
The plane has just {[landed;land;landing]=land}.|L'aereo è appena atterrato.|هواپیما همین الان فرود آمد.
We haven't [gone;went;go] through {customs} yet.|Non abbiamo ancora passato la dogana.|هنوز از گمرک رد نشده‌ایم.
He [has;have;is] already got his {visa}.|Ha già ottenuto il visto.|ویزایش را گرفته است.
Have you [changed;change;changing] money into the local {currency} yet?|Hai già cambiato i soldi nella valuta locale?|پولت را به ارز محلی تبدیل کرده‌ای؟
We've just [crossed;cross;crossing] the {border}.|Abbiamo appena attraversato il confine.|همین الان از مرز رد شدیم.
#v5
The {traffic} [has;have;is] already got worse.|Il traffico è già peggiorato.|ترافیک از همین حالا بدتر شده است.
The bus is {crowded} because ten people have just [got;get;getting] on.|L'autobus è affollato perché sono appena salite dieci persone.|اتوبوس شلوغ است چون همین الان ده نفر سوار شدند.
I haven't [been;went;be] to this {area} yet.|Non sono ancora stato in questa zona.|هنوز به این منطقه نرفته‌ام.
We've already [walked;walk;walking] in the wrong {direction}.|Abbiamo già camminato nella direzione sbagliata.|قبلاً در جهت اشتباه راه رفته‌ایم.
Have they [chosen;chose;choose] a {destination} yet?|Hanno già scelto una destinazione?|هنوز مقصدی انتخاب نکرده‌اند؟
I've just [come;came;comes] back from the {capital}.|Sono appena tornato dalla capitale.|تازه از پایتخت برگشته‌ام.
She's already [bought;buy;buyed] ten {souvenirs=souvenir}.|Ha già comprato dieci souvenir.|او از همین حالا ده سوغاتی خریده است.
We haven't [done;did;do] any {sightseeing} yet.|Non abbiamo ancora visto la città da turisti.|هنوز جاهای دیدنی را نگشته‌ایم.
#v6
Have you ever [driven;drove;drive] along the {coast}?|Hai mai guidato lungo la costa?|تا حالا در امتداد ساحل رانندگی کرده‌ای؟
They've just [moved;move;moving] to the {countryside}.|Si sono appena trasferiti in campagna.|تازه به روستا نقل مکان کرده‌اند.
I've never [seen;saw;see] a {landscape} like this.|Non ho mai visto un paesaggio così.|تا حالا منظره‌ای مثل این ندیده‌ام.
The snow [has;have;is] already covered the {valley}.|La neve ha già coperto la valle.|برف دره را پوشانده است.
We haven't [reached;reach;reaching] the {waterfall} yet.|Non siamo ancora arrivati alla cascata.|هنوز به آبشار نرسیده‌ایم.
The {sunset} has just [started;start;starting]. Look!|Il tramonto è appena iniziato. Guarda!|غروب همین الان شروع شد. نگاه کن!
The {climate} has [changed;change;changing] a lot.|Il clima è cambiato molto.|آب و هوا خیلی تغییر کرده است.
We [haven't;hasn't;didn't] done enough for the {environment}.|Non abbiamo fatto abbastanza per l'ambiente.|برای محیط زیست به اندازه کافی کاری نکرده‌ایم.
#b1
That jacket was {expensive}, but I [bought;have bought;buy] it yesterday.|Quella giacca era costosa, ma l'ho comprata ieri.|آن ژاکت گران بود، ولی دیروز خریدمش.
We couldn't {afford} a holiday last year.|L'anno scorso non potevamo permetterci una vacanza.|پارسال پول سفر نداشتیم.
I {[spent;have spent;spend]=spend} all my money last Saturday.|Sabato scorso ho speso tutti i miei soldi.|شنبه گذشته همه پولم را خرج کردم.
She has already {[saved;save;saving]=save} a thousand euros.|Ha già risparmiato mille euro.|او تا حالا هزار یورو پس‌انداز کرده است.
The museum [was;has been;is] really {worth} a visit last summer.|Il museo l'estate scorsa valeva davvero una visita.|موزه تابستان گذشته واقعاً ارزش دیدن داشت.
He [paid;has paid;pays] a large {amount} of money two years ago.|Due anni fa ha pagato una grossa somma di denaro.|دو سال پیش مبلغ زیادی پول داد.
The shop has [had;have;having] a lot of {customers=customer} today.|Oggi il negozio ha avuto molti clienti.|مغازه امروز مشتری‌های زیادی داشته است.
They {[offered;have offered;offer]=offer} me a discount yesterday.|Ieri mi hanno offerto uno sconto.|دیروز به من تخفیف پیشنهاد کردند.
#b2
I {[ordered;have ordered;order]=order} a book last week, but it hasn't arrived yet.|La settimana scorsa ho ordinato un libro, ma non è ancora arrivato.|هفته پیش یک کتاب سفارش دادم، ولی هنوز نرسیده است.
I tried the dress yesterday, but it [didn't;hasn't;doesn't] {fit} me.|Ieri ho provato il vestito, ma non mi stava.|دیروز پیراهن را پوشیدم، ولی اندازه‌ام نبود.
{Fashion=fashion} [has changed;have changed;has change] a lot.|La moda è cambiata molto.|مد خیلی عوض شده است.
I've never [seen;saw;see] shoes of this {quality}.|Non ho mai visto scarpe di questa qualità.|تا حالا کفشی با این کیفیت ندیده‌ام.
We [left;have left;leave] the waiter a good {tip} last night.|Ieri sera abbiamo lasciato una buona mancia al cameriere.|دیشب به گارسون انعام خوبی دادیم.
You've {[wasted;waste;wasting]=waste} a lot of money on that phone!|Hai sprecato un sacco di soldi per quel telefono!|برای آن گوشی کلی پول هدر داده‌ای!
We {[rented;have rented;rent]=rent} a car in 2019.|Nel 2019 abbiamo noleggiato un'auto.|سال ۲۰۱۹ یک ماشین اجاره کردیم.
He {[borrowed;has borrowed;borrows]=borrow} my umbrella last Monday.|Lunedì scorso ha preso in prestito il mio ombrello.|دوشنبه گذشته چترم را قرض گرفت.
#b3
My sister {[lent;has lent;lend]=lend} me fifty euros yesterday.|Ieri mia sorella mi ha prestato cinquanta euro.|خواهرم دیروز پنجاه یورو به من قرض داد.
My grandfather {[owned;has owned;own]=own} a small shop when he was young.|Mio nonno possedeva un piccolo negozio quando era giovane.|پدربزرگم وقتی جوان بود یک مغازه کوچک داشت.
Oh no, we've {[run;ran;running] out of=run out of} coffee!|Oh no, abbiamo finito il caffè!|وای نه، قهوه‌مان تمام شده!
This bag has [been;was;be] very {useful}.|Questa borsa è stata molto utile.|این کیف خیلی به درد خورده است.
I [bought;have bought;buy] a {useless} gift last Christmas.|A Natale scorso ho comprato un regalo inutile.|کریسمس گذشته یک هدیه بی‌فایده خریدم.
I've never [tried;try;trying] this {brand} of coffee.|Non ho mai provato questa marca di caffè.|تا حالا این مارک قهوه را امتحان نکرده‌ام.
The {cashier} [gave;has given;gives] me the wrong change an hour ago.|Un'ora fa la cassiera mi ha dato il resto sbagliato.|یک ساعت پیش صندوق‌دار بقیه پولم را اشتباه داد.
The {delivery} [hasn't;didn't;isn't] arrived yet.|La consegna non è ancora arrivata.|بسته هنوز نرسیده است.
#b4
She [was;has been;is] in the {fitting room} ten minutes ago.|Dieci minuti fa era nel camerino.|ده دقیقه پیش در اتاق پرو بود.
[Did you read;Have you read;Do you read] the {label} before you washed it?|Hai letto l'etichetta prima di lavarlo?|قبل از شستنش برچسبش را خواندی؟
They've just [given;gave;give] me a {refund}.|Mi hanno appena dato un rimborso.|همین الان پولم را پس دادند.
I [found;have found;find] this {second-hand} bike last month.|Ho trovato questa bici usata il mese scorso.|این دوچرخه دست دوم را ماه پیش پیدا کردم.
They've just [opened;open;opening] a new {shopping centre}.|Hanno appena aperto un nuovo centro commerciale.|تازه یک مرکز خرید جدید باز کرده‌اند.
I've already {[tried;try;trying] on=try on} three jackets.|Ho già provato tre giacche.|تا حالا سه ژاکت پرو کرده‌ام.
The shop assistant {[wrapped;has wrapped;wraps]=wrap} the gift yesterday.|Ieri la commessa ha incartato il regalo.|فروشنده دیروز هدیه را کادو کرد.
It's the best {purchase} I've ever [made;make;making].|È il miglior acquisto che abbia mai fatto.|بهترین خریدی است که تا حالا کرده‌ام.
#e1
He has hidden his {emotions=emotion} [for;since;ago] years.|Nasconde le sue emozioni da anni.|سال‌هاست احساساتش را پنهان کرده است.
I've had this strange {feeling} [since;for;ago] this morning.|Ho questa strana sensazione da stamattina.|از امروز صبح این حس عجیب را دارم.
She [has been;have been;was] in a bad {mood} since Monday.|È di cattivo umore da lunedì.|از دوشنبه بدخلق است.
I've had a {fear} of dogs [since;for;from] I was a child.|Ho paura dei cani da quando ero bambino.|از بچگی از سگ می‌ترسم.
We've always [been;was;be] {proud} of you.|Siamo sempre stati orgogliosi di te.|همیشه به تو افتخار کرده‌ایم.
He's been {nervous} [for;since;ago] two days because he has an exam.|È agitato da due giorni perché ha un esame.|دو روز است مضطرب است چون امتحان دارد.
My mum has been {anxious} [since;for;ago] last night.|Mia mamma è in ansia da ieri sera.|مامانم از دیشب نگران است.
I've never [felt;feel;feeled] so {embarrassed}.|Non mi sono mai sentito così imbarazzato.|هیچ وقت این‌قدر خجالت نکشیده بودم.
#e2
They've been {disappointed} [since;for;ago] the match.|Sono delusi dalla fine della partita.|از وقت مسابقه ناامید هستند.
The cat has been {frightened} [since;for;ago] the storm.|Il gatto è spaventato da quando c'è stato il temporale.|گربه از زمان طوفان ترسیده است.
I've been {scared} of the dark [for;since;ago] many years.|Ho paura del buio da molti anni.|سال‌هاست از تاریکی می‌ترسم.
I was {surprised} when he [arrived;has arrived;arrives].|Sono rimasto sorpreso quando è arrivato.|وقتی رسید تعجب کردم.
The kids have been {excited} [for;since;ago] a week.|I bambini sono entusiasti da una settimana.|بچه‌ها یک هفته است که هیجان‌زده‌اند.
She was {pleased} with the gift we [gave;have given;give] her.|È stata contenta del regalo che le abbiamo fatto.|از هدیه‌ای که به او دادیم خوشحال شد.
I've been {grateful} to them [since;for;ago] 2020.|Sono grato a loro dal 2020.|از سال ۲۰۲۰ قدردانشان هستم.
My brother [has been;have been;is] {jealous} of me for years.|Mio fratello è geloso di me da anni.|برادرم سال‌هاست به من حسودی می‌کند.
#e3
She has felt {lonely} [since;for;ago] her friend moved away.|Si sente sola da quando la sua amica si è trasferita.|از وقتی دوستش رفته احساس تنهایی می‌کند.
The baby has been {calm} [for;since;ago] an hour.|Il bambino è calmo da un'ora.|بچه یک ساعت است که آرام است.
He hasn't been {cheerful} [since;for;ago] last week.|Non è allegro dalla settimana scorsa.|از هفته پیش سرحال نبوده است.
I've felt more {confident} [since;for;ago] I started this course.|Mi sento più sicuro di me da quando ho iniziato questo corso.|از وقتی این دوره را شروع کردم اعتماد به نفسم بیشتر شده است.
You've always [been;were;be] {brave}.|Sei sempre stato coraggioso.|تو همیشه شجاع بوده‌ای.
He's been {shy} [since;for;ago] he was a boy.|È timido da quando era bambino.|از بچگی خجالتی است.
Our neighbours have been {friendly} [since;for;from] the first day.|I nostri vicini sono cordiali dal primo giorno.|همسایه‌هایمان از روز اول خوش‌برخورد بوده‌اند.
She [has been;have been;is] {kind} to me for a long time.|È gentile con me da molto tempo.|مدت زیادی است که با من مهربان است.
#e4
I've always [found;find;finding] him very {attractive}.|L'ho sempre trovato molto attraente.|همیشه او را خیلی جذاب دیده‌ام.
We've been {honest} with each other [since;for;ago] the beginning.|Siamo onesti l'uno con l'altra dall'inizio.|از اول با هم روراست بوده‌ایم.
The students [have been;has been;was] {polite} since the first lesson.|Gli studenti sono educati dalla prima lezione.|دانش‌آموزان از درس اول مؤدب بوده‌اند.
That man was {rude} to me two days [ago;for;since].|Quell'uomo è stato maleducato con me due giorni fa.|آن مرد دو روز پیش با من بی‌ادب بود.
My grandparents have always [been;was;be] {generous}.|I miei nonni sono sempre stati generosi.|پدربزرگ و مادربزرگم همیشه سخاوتمند بوده‌اند.
He's been {lazy} [since;for;ago] the end of the summer.|È pigro dalla fine dell'estate.|از آخر تابستان تنبل شده است.
Thank you, you've [been;were;be] very {patient}.|Grazie, sei stato molto paziente.|ممنون، خیلی صبور بودی.
She hasn't been {serious} about her studies [for;since;ago] months.|Non prende sul serio gli studi da mesi.|ماه‌هاست درسش را جدی نگرفته است.
#e5
We've told {silly} stories [since;for;ago] dinner.|Raccontiamo storie sciocche dall'ora di cena.|از وقت شام داستان‌های خنده‌دار و احمقانه گفته‌ایم.
I haven't seen a {funny} film [for;since;ago] ages.|Non vedo un film divertente da un sacco di tempo.|مدت‌هاست فیلم خنده‌داری ندیده‌ام.
His {personality} hasn't [changed;change;changing] since school.|La sua personalità non è cambiata dai tempi della scuola.|شخصیتش از زمان مدرسه عوض نشده است.
The children have {[behaved;behave;behaving]=behave} well all day.|I bambini si sono comportati bene tutto il giorno.|بچه‌ها تمام روز خوب رفتار کرده‌اند.
That {annoying} noise [has been;have been;is] there since yesterday.|Quel rumore fastidioso c'è da ieri.|آن صدای آزاردهنده از دیروز هست.
His job has been {boring} [for;since;ago] a long time.|Il suo lavoro è noioso da molto tempo.|کارش مدت‌هاست خسته‌کننده است.
It's the most {exciting} week [since;for;ago] the summer.|È la settimana più emozionante dall'estate.|هیجان‌انگیزترین هفته از تابستان تا حالاست.
I [saw;have seen;see] a {frightening} film last night.|Ieri sera ho visto un film spaventoso.|دیشب یک فیلم ترسناک دیدم.
#e6
He has told us {interesting} stories [since;for;ago] he arrived.|Ci racconta storie interessanti da quando è arrivato.|از وقتی رسیده برایمان داستان‌های جالب گفته است.
I've been {interested} in art [since;for;ago] 2018.|Mi interesso d'arte dal 2018.|از سال ۲۰۱۸ به هنر علاقه دارم.
The car [has made;have made;has make] a {weird} noise for days.|L'auto fa un rumore strano da giorni.|چند روز است ماشین صدای عجیبی می‌دهد.
A {strange} man [called;has called;calls] you an hour ago.|Un'ora fa ti ha chiamato un uomo strano.|یک ساعت پیش مردی عجیب به تو زنگ زد.
We've had {terrible} weather [since;for;ago] Friday.|Abbiamo un tempo terribile da venerdì.|از جمعه هوا افتضاح بوده است.
They've had a {wonderful} life together [for;since;ago] thirty years.|Hanno una vita meravigliosa insieme da trent'anni.|سی سال است زندگی فوق‌العاده‌ای با هم دارند.
I've been {tired of} this job [for;since;ago] months.|Sono stufo di questo lavoro da mesi.|ماه‌هاست از این کار خسته شده‌ام.
She has been {ambitious} [since;for;ago] she was at school.|È ambiziosa da quando andava a scuola.|از وقت مدرسه بلندپرواز بوده است.
#e7
He has become {arrogant} [since;for;ago] he got that job.|È diventato arrogante da quando ha avuto quel lavoro.|از وقتی آن کار را گرفته مغرور شده است.
She has had a {creative} job [for;since;ago] five years.|Fa un lavoro creativo da cinque anni.|پنج سال است کار خلاقانه‌ای دارد.
My boss has always [been;was;be] {easy-going}.|Il mio capo è sempre stato alla mano.|رئیسم همیشه راحت و خوش‌برخورد بوده است.
I haven't felt {energetic} [for;since;ago] weeks.|Non mi sento energico da settimane.|هفته‌هاست احساس پرانرژی بودن ندارم.
The staff at the hotel [were;have been;are] very {helpful} last week.|La settimana scorsa il personale dell'hotel è stato molto disponibile.|هفته پیش کارکنان هتل خیلی کمک‌رسان بودند.
He's been {moody} [since;for;ago] this morning.|È lunatico da stamattina.|از امروز صبح دمدمی مزاج است.
How long has he [been;was;be] so {selfish}?|Da quanto tempo è così egoista?|چند وقت است این‌قدر خودخواه است؟
She's been more {sociable} [since;for;ago] she changed school.|È più socievole da quando ha cambiato scuola.|از وقتی مدرسه‌اش را عوض کرده اجتماعی‌تر شده است.
#e8
My aunt has been {talkative} [since;for;ago] breakfast.|Mia zia chiacchiera da colazione.|عمه‌ام از صبحانه تا حالا پرحرف شده است.
We were {delighted} when you [called;have called;call].|Siamo stati felicissimi quando hai chiamato.|وقتی زنگ زدی خیلی خوشحال شدیم.
Dad has been {furious} [for;since;ago] two hours.|Papà è furioso da due ore.|بابا دو ساعت است که عصبانی است.
I've been {terrified} of spiders [for;since;ago] my whole life.|Sono terrorizzato dai ragni da tutta la vita.|تمام عمرم از عنکبوت وحشت داشته‌ام.
They were {thrilled} when they [won;have won;win] the game.|Erano entusiasti quando hanno vinto la partita.|وقتی بازی را بردند از خوشحالی هیجان‌زده بودند.
I've felt {ashamed} [since;for;ago] I said that.|Mi vergogno da quando ho detto quella cosa.|از وقتی آن حرف را زدم خجالت می‌کشم.
She has been {annoyed} with me [since;for;ago] Tuesday.|È infastidita con me da martedì.|از سه‌شنبه از دستم ناراحت است.
I [have been;has been;am] {hopeful} since the doctor called.|Sono fiducioso da quando ha chiamato il dottore.|از وقتی دکتر زنگ زده امیدوارم.
#h1
At nine we [were cleaning;was cleaning;were clean] the {apartment}.|Alle nove stavamo pulendo l'appartamento.|ساعت نه داشتیم آپارتمان را تمیز می‌کردیم.
I was sitting in a {comfortable} chair and [reading;read;reads].|Ero seduto su una sedia comoda e leggevo.|روی یک صندلی راحت نشسته بودم و کتاب می‌خواندم.
They [were moving;was moving;were move] the {furniture} this morning.|Stamattina stavano spostando i mobili.|امروز صبح داشتند وسایل خانه را جابه‌جا می‌کردند.
What were you [looking;look;looked] for in the {fridge} at midnight?|Cosa cercavi nel frigo a mezzanotte?|نصف شب در یخچال دنبال چه می‌گشتی؟
Our {neighbour} [was singing;were singing;was sing] at two in the morning.|Alle due di notte il nostro vicino cantava.|ساعت دو نصف شب همسایه‌مان داشت آواز می‌خواند.
She [was;were;did] {tidying=tidy} her bedroom at ten.|Alle dieci stava riordinando la sua camera.|ساعت ده داشت اتاقش را مرتب می‌کرد.
Dad [was;were;did] {fixing=fix} the door yesterday afternoon.|Ieri pomeriggio papà stava riparando la porta.|دیروز بعدازظهر بابا داشت در را تعمیر می‌کرد.
The kids [weren't;wasn't;didn't] making any {noise}.|I bambini non facevano nessun rumore.|بچه‌ها هیچ سروصدایی نمی‌کردند.
#h2
The {washing machine} [was;were;did] making a strange noise.|La lavatrice faceva un rumore strano.|ماشین لباسشویی صدای عجیبی می‌داد.
I was [putting;put;puts] the plates in the {dishwasher}.|Stavo mettendo i piatti nella lavastoviglie.|داشتم بشقاب‌ها را در ماشین ظرفشویی می‌گذاشتم.
It was cold and the {heating} [wasn't;weren't;didn't] working.|Faceva freddo e il riscaldamento non funzionava.|هوا سرد بود و شوفاژ کار نمی‌کرد.
Was the {landlord} [waiting;wait;waited] for you at six?|Il padrone di casa ti aspettava alle sei?|صاحبخانه ساعت شش منتظرت بود؟
They [were building;was building;were build] a school in our {neighbourhood} last year.|L'anno scorso stavano costruendo una scuola nel nostro quartiere.|پارسال داشتند در محله ما مدرسه می‌ساختند.
At eight my parents were [talking;talk;talked] {downstairs}.|Alle otto i miei genitori parlavano al piano di sotto.|ساعت هشت پدر و مادرم طبقه پایین حرف می‌زدند.
Sam [was;were;did] cooking dinner in the {microwave} again.|Sam stava di nuovo preparando la cena al microonde.|سام باز داشت با مایکروویو شام درست می‌کرد.
The {kettle} was on, and we [were waiting;was waiting;were wait] for our tea.|Il bollitore era acceso e aspettavamo il nostro tè.|کتری روشن بود و منتظر چای‌مان بودیم.
My husband [was;were;did] changing the {light bulb} in the kitchen.|Mio marito stava cambiando la lampadina in cucina.|شوهرم داشت لامپ آشپزخانه را عوض می‌کرد.
#h3
A cat [was sleeping;were sleeping;was sleep] behind the {curtain}.|Un gatto dormiva dietro la tenda.|گربه‌ای پشت پرده خوابیده بود.
The children were [playing;play;played] on the {carpet}.|I bambini giocavano sul tappeto.|بچه‌ها روی فرش بازی می‌کردند.
I [was putting;were putting;was put] my books on the {shelf}.|Stavo mettendo i miei libri sulla mensola.|داشتم کتاب‌هایم را روی قفسه می‌گذاشتم.
Why [were;was;did] you opening my {drawer}?|Perché stavi aprendo il mio cassetto?|چرا داشتی کشوی مرا باز می‌کردی؟
The {light} was on because he [was studying;were studying;was study].|La luce era accesa perché stava studiando.|چراغ روشن بود چون داشت درس می‌خواند.
It was getting {dark} and we [were walking;was walking;were walk] home.|Si faceva buio e noi camminavamo verso casa.|هوا داشت تاریک می‌شد و ما به سمت خانه می‌رفتیم.
Careful! You [were;was;did] {breaking=break} the chair!|Attento! Stavi rompendo la sedia!|مواظب باش! داشتی صندلی را می‌شکستی!
The rain [was;were;did] {damaging=damage} the roof.|La pioggia stava danneggiando il tetto.|باران داشت به سقف آسیب می‌زد.
She [was;were;did] {keeping=keep} all the old photos in a box.|Teneva tutte le vecchie foto in una scatola.|همه عکس‌های قدیمی را در یک جعبه نگه می‌داشت.
#h4
I was reading the {recipe} when you [came;were coming;come] in.|Stavo leggendo la ricetta quando sei entrato.|داشتم دستور غذا را می‌خواندم که آمدی تو.
We [were watching;was watching;watch] TV when we noticed the {smell}.|Guardavamo la TV quando abbiamo sentito l'odore.|داشتیم تلویزیون می‌دیدیم که متوجه بو شدیم.
I was {tasting=taste} the soup when the phone [rang;was ringing;rings].|Stavo assaggiando la zuppa quando è squillato il telefono.|داشتم سوپ را می‌چشیدم که تلفن زنگ زد.
While he [was eating;were eating;eats] the {spicy} fish, he started to cry.|Mentre mangiava il pesce piccante, ha cominciato a piangere.|وقتی داشت ماهی تند را می‌خورد، اشکش درآمد.
I was {adding=add} the salt when I [saw;was seeing;see] your message.|Stavo aggiungendo il sale quando ho visto il tuo messaggio.|داشتم نمک اضافه می‌کردم که پیامت را دیدم.
She [was;were;did] {filling=fill} the bottles while I was cutting the bread.|Lei riempiva le bottiglie mentre io tagliavo il pane.|او بطری‌ها را پر می‌کرد و من نان می‌بریدم.
While I was buying the {ingredients}, I [met;was meeting;meet] an old friend.|Mentre compravo gli ingredienti, ho incontrato un vecchio amico.|وقتی داشتم مواد لازم را می‌خریدم، یک دوست قدیمی را دیدم.
We were making pizza when we [finished;were finishing;finish] the {flour}.|Stavamo facendo la pizza quando abbiamo finito la farina.|داشتیم پیتزا درست می‌کردیم که آرد تمام شد.
He was washing the {pan} when he [broke;was breaking;breaks] a glass.|Stava lavando la padella quando ha rotto un bicchiere.|داشت ماهیتابه را می‌شست که یک لیوان شکست.
#h5
I was {baking=bake} bread when my parents [arrived;were arriving;arrive].|Stavo cuocendo il pane quando sono arrivati i miei genitori.|داشتم نان می‌پختم که پدر و مادرم رسیدند.
While the water was {boiling=boil}, she [made;was made;makes] the sauce.|Mentre l'acqua bolliva, lei ha fatto la salsa.|وقتی آب داشت می‌جوشید، او سس درست کرد.
I was {chopping=chop} an onion when I [cut;was cutting;cuts] my finger.|Stavo tagliando una cipolla quando mi sono tagliato un dito.|داشتم پیاز خرد می‌کردم که انگشتم را بریدم.
He [was;were;did] {frying=fry} the potatoes while I was setting the table.|Lui friggeva le patate mentre io apparecchiavo.|او سیب‌زمینی سرخ می‌کرد و من میز را می‌چیدم.
While I was {mixing=mix} the eggs, the light [went;was going;goes] off.|Mentre mescolavo le uova, è andata via la luce.|وقتی داشتم تخم‌مرغ‌ها را هم می‌زدم، برق رفت.
She was {peeling=peel} an apple when the baby [started;was starting;starts] to cry.|Sbucciava una mela quando il bimbo ha iniziato a piangere.|داشت سیب پوست می‌کند که بچه شروع به گریه کرد.
They were {roasting=roast} a chicken when we [got;were getting;get] home.|Arrostivano un pollo quando siamo arrivati a casa.|وقتی به خانه رسیدیم داشتند مرغ بریان می‌کردند.
The boys [were;was;did] {throwing=throw} a ball when they broke the window.|I ragazzi lanciavano una palla quando hanno rotto la finestra.|پسرها داشتند توپ پرت می‌کردند که پنجره را شکستند.
I was {hiding=hide} your gift when you [opened;were opening;open] the door!|Stavo nascondendo il tuo regalo quando hai aperto la porta!|داشتم هدیه‌ات را قایم می‌کردم که در را باز کردی!
#h6
The {couple} was dancing when the music [stopped;was stopping;stops].|La coppia ballava quando la musica si è fermata.|زن و شوهر داشتند می‌رقصیدند که موسیقی قطع شد.
We were already {married} when we [moved;were moving;move] here.|Eravamo già sposati quando ci siamo trasferiti qui.|وقتی به اینجا آمدیم ازدواج کرده بودیم.
She decided to {marry} him while she [was living;were living;lives] in Paris.|Ha deciso di sposarlo mentre viveva a Parigi.|وقتی در پاریس زندگی می‌کرد تصمیم گرفت با او ازدواج کند.
My parents have been {divorced} [since;for;when] 2010.|I miei genitori sono divorziati dal 2010.|پدر و مادرم از سال ۲۰۱۰ از هم جدا شده‌اند.
I was {single} when I [met;was meeting;meet] Anna.|Ero single quando ho conosciuto Anna.|وقتی با آنا آشنا شدم مجرد بودم.
He was cooking while his {partner} [was working;were working;works].|Lui cucinava mentre la sua compagna lavorava.|او آشپزی می‌کرد و شریک زندگی‌اش کار می‌کرد.
Their {relationship} has [been;was;be] wonderful since the first day.|La loro relazione è meravigliosa dal primo giorno.|رابطه‌شان از روز اول عالی بوده است.
While all the {relatives} [were eating;was eating;eat], the baby fell asleep.|Mentre tutti i parenti mangiavano, il bimbo si è addormentato.|وقتی همه فامیل داشتند غذا می‌خوردند، بچه خوابش برد.
I was helping an {elderly} man when the bus [left;was leaving;leaves].|Stavo aiutando un uomo anziano quando l'autobus è partito.|داشتم به مرد سالمندی کمک می‌کردم که اتوبوس رفت.
#h7
They {got married=get married} while they [were living;was living;live] abroad.|Si sono sposati mentre vivevano all'estero.|وقتی خارج زندگی می‌کردند ازدواج کردند.
We {fell in love=fall in love} while we [were studying;was studying;study] together.|Ci siamo innamorati mentre studiavamo insieme.|وقتی با هم درس می‌خواندیم عاشق هم شدیم.
The {bride} was smiling when she [came;was coming;comes] in.|La sposa sorrideva quando è entrata.|عروس وقتی وارد شد لبخند می‌زد.
It [was raining;were raining;rains] when they left for their {honeymoon}.|Pioveva quando sono partiti per la luna di miele.|وقتی به ماه عسل رفتند باران می‌بارید.
He was buying flowers for their {anniversary} when I [saw;was seeing;see] him.|Comprava i fiori per il loro anniversario quando l'ho visto.|وقتی دیدمش داشت برای سالگرد ازدواجشان گل می‌خرید.
My {best friend} called while I [was having;were having;have] a shower.|Il mio migliore amico ha chiamato mentre facevo la doccia.|وقتی داشتم دوش می‌گرفتم بهترین دوستم زنگ زد.
We [have;has;are] always {got along=get along} well.|Siamo sempre andati d'accordo.|ما همیشه با هم خوب کنار آمده‌ایم.
They [were;was;did] {arguing=argue} when the neighbours knocked.|Litigavano quando hanno bussato i vicini.|داشتند دعوا می‌کردند که همسایه‌ها در زدند.
She [was;were;did] {complaining=complain} about the food when the waiter came.|Si lamentava del cibo quando è arrivato il cameriere.|داشت از غذا شکایت می‌کرد که گارسون آمد.
#h8
I've already {[forgiven;forgave;forgive]=forgive} you.|Ti ho già perdonato.|من تو را بخشیده‌ام.
I've always {[trusted;trust;trusting]=trust} my sister.|Mi sono sempre fidato di mia sorella.|همیشه به خواهرم اعتماد داشته‌ام.
He [was;were;did] {lying=lie} when he said that.|Mentiva quando ha detto quella cosa.|وقتی آن را گفت دروغ می‌گفت.
She told me the {truth} while we [were walking;was walking;walk].|Mi ha detto la verità mentre camminavamo.|وقتی قدم می‌زدیم حقیقت را به من گفت.
I heard a {voice} while I [was sleeping;were sleeping;sleep].|Ho sentito una voce mentre dormivo.|وقتی خواب بودم صدایی شنیدم.
We took this photo while we [were having;was having;have] lunch by the sea. It's a nice {memory}.|Abbiamo fatto questa foto mentre pranzavamo al mare. È un bel ricordo.|این عکس را وقتی کنار دریا ناهار می‌خوردیم گرفتیم. خاطره قشنگی است.
#h9
My mum has always {[believed;believe;believing] in=believe in} me.|Mia mamma ha sempre creduto in me.|مامانم همیشه به من باور داشته است.
The kids [were;was;did] {looking forward to=look forward to} the party.|I bambini non vedevano l'ora della festa.|بچه‌ها بی‌صبرانه منتظر مهمانی بودند.
He [was listening;were listening;listen] to music, but I didn't {mind}.|Ascoltava la musica, ma non mi dispiaceva.|داشت موسیقی گوش می‌داد، ولی من ناراحت نمی‌شدم.
The noise [was;were;did] {bothering=bother} me while I was working.|Il rumore mi disturbava mentre lavoravo.|وقتی کار می‌کردم سروصدا اذیتم می‌کرد.
She {reminded=remind} me about the party while we [were having;was having;have] coffee.|Mi ha ricordato della festa mentre prendevamo un caffè.|وقتی قهوه می‌خوردیم مهمانی را یادم انداخت.
I've [had;have;having] this bad {habit} since I was a child.|Ho questa cattiva abitudine da quando ero bambino.|این عادت بد را از بچگی دارم.
#s1
You're {ill}. You [should stay;should to stay;should staying] in bed.|Sei malato. Dovresti restare a letto.|مریضی. باید در رختخواب بمانی.
You [should;shoulds;should to] tell the doctor about the {pain} in your back.|Dovresti dire al medico del dolore alla schiena.|باید درد کمرت را به دکتر بگویی.
Your knee {hurts=hurt}. You [shouldn't;don't should;not should] run today.|Ti fa male il ginocchio. Oggi non dovresti correre.|زانویت درد می‌کند. امروز نباید بدوی.
[Should I take;Do I should take;Should I to take] this {medicine} before dinner?|Dovrei prendere questa medicina prima di cena?|این دارو را قبل از شام بخورم؟
He looks tired. He [should;shoulds;should to] {rest} a little.|Sembra stanco. Dovrebbe riposare un po'.|خسته به نظر می‌رسد. باید کمی استراحت کند.
You [shouldn't worry;shouldn't to worry;don't should worry]. Just {relax}.|Non dovresti preoccuparti. Rilassati.|نباید نگران باشی. فقط آرام باش.
You [should;should to;shoulds] {exercise} three times a week.|Dovresti fare esercizio tre volte a settimana.|باید هفته‌ای سه بار ورزش کنی.
Too much {stress} is bad. She [should work;should works;should working] less.|Troppo stress fa male. Dovrebbe lavorare di meno.|استرس زیاد بد است. باید کمتر کار کند.
What [should I eat;I should eat;should I to eat] on this {diet}?|Cosa dovrei mangiare con questa dieta?|در این رژیم چه باید بخورم؟
#s2
You [should;should to;shoulds] take a deep {breath} before you speak.|Dovresti fare un respiro profondo prima di parlare.|باید قبل از حرف زدن نفس عمیق بکشی.
You [should;should to;shoulds] {breathe} slowly when you're nervous.|Dovresti respirare lentamente quando sei agitato.|وقتی مضطربی باید آرام نفس بکشی.
We [should sleep;should sleeping;should to sleep] eight hours. It's good for the {brain}.|Dovremmo dormire otto ore. Fa bene al cervello.|باید هشت ساعت بخوابیم. برای مغز خوب است.
[Should he lose;Does he should lose;Should he loses] some {weight}?|Dovrebbe perdere un po' di peso?|آیا باید کمی وزن کم کند؟
He lifts boxes every day, so he's very {strong}.|Solleva scatole ogni giorno, quindi è molto forte.|هر روز جعبه بلند می‌کند، برای همین خیلی قوی است.
He's still {weak}. He [shouldn't go;shouldn't goes;shouldn't to go] to work.|È ancora debole. Non dovrebbe andare al lavoro.|هنوز ضعیف است. نباید سر کار برود.
You're too {thin}! You [should eat;should eating;should to eat] more.|Sei troppo magro! Dovresti mangiare di più.|خیلی لاغری! باید بیشتر غذا بخوری.
This box is {heavy}. You [shouldn't carry;don't should carry;shouldn't carrying] it alone.|Questa scatola è pesante. Non dovresti portarla da solo.|این جعبه سنگین است. نباید تنها حملش کنی.
This book is very {thick}. You [should start;should starting;should to start] now!|Questo libro è molto spesso. Dovresti iniziare adesso!|این کتاب خیلی قطور است. باید همین الان شروع کنی!
#s3
The doctor [has to;have to;has] study this new {disease}.|Il medico deve studiare questa nuova malattia.|دکتر باید این بیماری جدید را بررسی کند.
After her {illness}, she [has to;have to;must to] eat well.|Dopo la malattia, deve mangiare bene.|بعد از بیماری‌اش باید خوب غذا بخورد.
It's just a {virus}. You [don't have to;mustn't;haven't] stay in hospital.|È solo un virus. Non è necessario restare in ospedale.|فقط یک ویروس است. لازم نیست در بیمارستان بمانی.
You [must tell;must to tell;must telling] me every {symptom}.|Devi dirmi ogni sintomo.|باید همه علائم را به من بگویی.
You [mustn't;don't must;mustn't to] {sneeze} on the food!|È vietato starnutire sul cibo!|نباید روی غذا عطسه کنی!
I have a {sore throat}, so I [have to;has to;must to] drink hot tea.|Ho mal di gola, quindi devo bere tè caldo.|گلودرد دارم، پس باید چای داغ بخورم.
How many {pills=pill} [do I have to;have I to;must I to] take?|Quante pillole devo prendere?|چند تا قرص باید بخورم؟
You [don't have to;mustn't;haven't to] have a {prescription} for this.|Per questo non è necessaria la ricetta.|برای این لازم نیست نسخه داشته باشی.
She's {allergic} to nuts. She [mustn't;doesn't have to;don't must] eat this cake.|È allergica alle noci. Non deve mangiare questa torta, è pericoloso.|به آجیل حساسیت دارد. نباید این کیک را بخورد، خطرناک است.
#s4
You [must drive;must to drive;must driving] slowly. There was an {accident} here.|Devi guidare piano. Qui c'è stato un incidente.|باید آهسته رانندگی کنی. اینجا تصادف شده است.
Two people are {injured}. We [have to;has to;must to] help them.|Due persone sono ferite. Dobbiamo aiutarle.|دو نفر زخمی شده‌اند. باید کمکشان کنیم.
With that {injury}, he [mustn't;mustn't to;don't must] play football.|Con quell'infortunio non deve giocare a calcio.|با آن آسیب‌دیدگی نباید فوتبال بازی کند.
He can't stand up. You [must call;must to call;must calls] an {ambulance}!|Non riesce ad alzarsi. Devi chiamare un'ambulanza!|نمی‌تواند بلند شود. باید آمبولانس خبر کنی!
The nurse [has to;have to;must to] take some {blood} for a test.|L'infermiera deve prelevare un po' di sangue per un esame.|پرستار باید برای آزمایش کمی خون بگیرد.
He has broken a {bone}, so he [has to;have to;must to] rest.|Si è rotto un osso, quindi deve riposare.|استخوانش شکسته، پس باید استراحت کند.
You [don't have to;mustn't;haven't to] keep the {bandage} on at night.|Di notte non è necessario tenere la benda.|لازم نیست شب‌ها باند را نگه داری.
Did she [have to;has to;must] have an {operation}?|Ha dovuto fare un'operazione?|مجبور شد عمل جراحی کند؟
#s5
The cut will {heal} quickly if you [keep;will keep;kept] it clean.|Il taglio guarirà in fretta se lo tieni pulito.|اگر زخم را تمیز نگه داری زود خوب می‌شود.
If he rests, he [will;does;is] {recover} in a week.|Se si riposa, si riprenderà in una settimana.|اگر استراحت کند، یک هفته‌ای خوب می‌شود.
If doctors [find;will find;found] a {cure}, they will save many people.|Se i medici trovano una cura, salveranno molte persone.|اگر پزشکان درمانی پیدا کنند، جان خیلی‌ها را نجات می‌دهند.
If the {treatment} [works;will work;worked], she'll go home on Friday.|Se la cura funziona, venerdì tornerà a casa.|اگر درمان جواب بدهد، جمعه به خانه می‌رود.
I'll {take care of} the kids if you [want;will want;wanted] to rest.|Mi occupo io dei bambini se vuoi riposare.|اگر بخواهی استراحت کنی، من مراقب بچه‌ها هستم.
If you go away, who [will;does;is] {look after} the dog?|Se vai via, chi si prenderà cura del cane?|اگر بروی، چه کسی از سگ نگهداری می‌کند؟
If you [work;will work;worked] under too much {pressure}, you'll get ill.|Se lavori sotto troppa pressione, ti ammalerai.|اگر زیر فشار زیاد کار کنی، مریض می‌شوی.
#w1
Every {employee} [is given;is give;gives] a computer.|A ogni dipendente viene dato un computer.|به هر کارمند یک کامپیوتر داده می‌شود.
Our {salary} [is paid;is pay;are paid] on the first of the month.|Il nostro stipendio viene pagato il primo del mese.|حقوق ما اول ماه پرداخت می‌شود.
She {[earns;is earned;is earn]=earn} more than me.|Lei guadagna più di me.|او بیشتر از من درآمد دارد.
The {staff} [are trained;are train;trains] every year.|Il personale viene formato ogni anno.|کارکنان هر سال آموزش می‌بینند.
{Uniforms=uniform} [are worn;is worn;are wear] by all the nurses.|Le uniformi sono indossate da tutte le infermiere.|همه پرستارها یونیفرم می‌پوشند.
This {department} [is called;is call;calls] "Human Resources".|Questo reparto si chiama «Risorse umane».|این بخش «منابع انسانی» نام دارد.
The {training} [is done;is do;are done] online.|La formazione si fa online.|آموزش به‌صورت آنلاین انجام می‌شود.
The night {shift} [is done;is doing;does] by two nurses.|Il turno di notte viene fatto da due infermiere.|شیفت شب را دو پرستار انجام می‌دهند.
The course [is paid;is pay;pays] for by my {employer}.|Il corso è pagato dal mio datore di lavoro.|هزینه دوره را کارفرمایم می‌پردازد.
#w2
{Full-time=full-time} jobs [aren't;isn't;don't] offered here.|Qui non vengono offerti lavori a tempo pieno.|اینجا کار تمام‌وقت ارائه نمی‌شود.
Students [are often given;is often given;are often give] {part-time} jobs.|Agli studenti vengono spesso dati lavori part-time.|به دانشجوها اغلب کار پاره‌وقت می‌دهند.
{Unemployed=unemployed} people [are helped;is helped;are help] by this office.|I disoccupati sono aiutati da questo ufficio.|این اداره به افراد بیکار کمک می‌کند.
Every {task} [is written;is write;are written] on the board.|Ogni compito è scritto sulla lavagna.|هر کار روی تخته نوشته می‌شود.
It's my {duty} to open the office. It [is opened;is open by;opens by] at eight.|È mio dovere aprire l'ufficio. Viene aperto alle otto.|وظیفه من باز کردن دفتر است. ساعت هشت باز می‌شود.
Computer {skills=skill} [are needed;is needed;are need] for this job.|Per questo lavoro servono competenze informatiche.|برای این کار مهارت کامپیوتر لازم است.
If you {apply for} this job, you [will get;got;getting] an answer in a week.|Se fai domanda per questo lavoro, avrai una risposta in una settimana.|اگر برای این کار درخواست بدهی، یک هفته‌ای جواب می‌گیری.
Every {application} [is checked;is check;checks] by two people.|Ogni candidatura viene controllata da due persone.|هر درخواست را دو نفر بررسی می‌کنند.
#w3
Every {candidate} [is asked;is ask;asks] the same questions.|A ogni candidato vengono fatte le stesse domande.|از هر داوطلب سؤال‌های یکسانی پرسیده می‌شود.
The {interview} [is held;is hold;holds] in English.|Il colloquio si tiene in inglese.|مصاحبه به انگلیسی برگزار می‌شود.
You [should make;should to make;should making] an {appointment} with the manager.|Dovresti prendere un appuntamento con il direttore.|باید از مدیر وقت بگیری.
A {certificate} [is given;is give;are given] to all the students.|A tutti gli studenti viene dato un certificato.|به همه دانشجوها گواهی داده می‌شود.
What {qualifications=qualification} [are needed;is needed;are need]?|Quali titoli di studio servono?|چه مدارکی لازم است؟
She [has had;have had;has have] a long {career} in fashion.|Ha avuto una lunga carriera nella moda.|او سابقه کاری طولانی در مد داشته است.
It's a great {opportunity}. You [should take;should to take;should taking] it.|È una grande opportunità. Dovresti coglierla.|فرصت عالی‌ای است. باید از آن استفاده کنی.
If they give me a {chance}, I [won't;don't;didn't] waste it.|Se mi danno una possibilità, non la sprecherò.|اگر به من فرصتی بدهند، هدرش نمی‌دهم.
#w4
This {university} [was built;is built;was build] in 1850.|Questa università è stata costruita nel 1850.|این دانشگاه در سال ۱۸۵۰ ساخته شد.
He [was given;gave;was give] his {degree} last summer.|La scorsa estate gli è stata data la laurea.|تابستان گذشته مدرکش به او داده شد.
When she {graduated=graduate}, a party [was organised;were organised;was organise].|Quando si è laureata, è stata organizzata una festa.|وقتی فارغ‌التحصیل شد، جشنی برگزار شد.
The {lecture} [was cancelled;were cancelled;was cancel] yesterday.|Ieri la lezione è stata annullata.|درس دانشگاه دیروز لغو شد.
My {notes} [were stolen;was stolen;were steal] with my bag.|I miei appunti sono stati rubati con la borsa.|جزوه‌هایم همراه کیفم دزدیده شد.
The {subject} [was chosen;was choose;were chosen] by the teacher.|L'argomento è stato scelto dall'insegnante.|موضوع را معلم انتخاب کرد.
When [was;were;did] the last {exam} held?|Quando si è tenuto l'ultimo esame?|آخرین امتحان کی برگزار شد؟
Free {education} [wasn't;weren't;didn't] offered at that time.|A quel tempo l'istruzione gratuita non veniva offerta.|آن زمان آموزش رایگان ارائه نمی‌شد.
#w5
{Maths=maths} [was;were;did] taught by Mrs Brown.|La matematica era insegnata dalla signora Brown.|ریاضی را خانم براون درس می‌داد.
We [were shown;was shown;were show] a film about {science}.|Ci è stato mostrato un film di scienze.|به ما فیلمی درباره علوم نشان دادند.
The {geography} books [were left;was left;were leave] at home.|I libri di geografia sono stati lasciati a casa.|کتاب‌های جغرافی در خانه جا ماندند.
The {art} room [was painted;were painted;was paint] by the students.|L'aula di arte è stata dipinta dagli studenti.|کلاس هنر را دانش‌آموزان رنگ زدند.
His {knowledge} of history [has;have;is] always surprised me.|La sua conoscenza della storia mi ha sempre sorpreso.|دانش او درباره تاریخ همیشه مرا شگفت‌زده کرده است.
If you study, you [will;did;have] {pass} the test.|Se studi, supererai il test.|اگر درس بخوانی، در آزمون قبول می‌شوی.
If he [doesn't;won't;didn't] work harder, he'll {fail}.|Se non si impegna di più, verrà bocciato.|اگر بیشتر تلاش نکند، رد می‌شود.
The {results=result} [were sent;was sent;were send] by email.|I risultati sono stati mandati via email.|نتیجه‌ها با ایمیل فرستاده شد.
#w6
My {goal} is to speak English well, so I [have to;has to;must to] study.|Il mio obiettivo è parlare bene inglese, quindi devo studiare.|هدفم این است که خوب انگلیسی حرف بزنم، پس باید درس بخوانم.
A lot of {effort} [was made;were made;was make] by the whole team.|È stato fatto un grande sforzo da tutta la squadra.|کل تیم تلاش زیادی کرد.
She has {[achieved;achieve;achieving]=achieve} a lot this year.|Quest'anno ha ottenuto molto.|امسال به چیزهای زیادی رسیده است.
If you work hard, you [will;are;have] {succeed}.|Se lavori sodo, avrai successo.|اگر سخت کار کنی، موفق می‌شوی.
The company [was sold;were sold;was sell] and became very {successful}.|L'azienda è stata venduta ed è diventata di grande successo.|شرکت فروخته شد و خیلی موفق شد.
I [didn't;wasn't;haven't] {manage} to finish the work yesterday.|Ieri non sono riuscito a finire il lavoro.|دیروز نتوانستم کار را تمام کنم.
My English has {[improved;improve;improving]=improve} since last year.|Il mio inglese è migliorato dall'anno scorso.|انگلیسی‌ام از پارسال بهتر شده است.
This app [was;were;did] {developed=develop} by two friends.|Questa app è stata sviluppata da due amici.|این برنامه را دو دوست ساختند.
It was a big {challenge}, but the work [was finished;were finished;was finish] on time.|È stata una grande sfida, ma il lavoro è stato finito in tempo.|چالش بزرگی بود، ولی کار به‌موقع تمام شد.
#w7
The {plan} [was changed;were changed;was change] at the last minute.|Il piano è stato cambiato all'ultimo minuto.|برنامه در آخرین لحظه عوض شد.
The party [was;were;did] {organised=organise} by my colleagues.|La festa è stata organizzata dai miei colleghi.|مهمانی را همکارانم ترتیب دادند.
Lunch [was;were;did] {prepared=prepare} by my father.|Il pranzo è stato preparato da mio padre.|ناهار را پدرم آماده کرد.
You [should think;should to think;should thinking] about your {future}.|Dovresti pensare al tuo futuro.|باید به آینده‌ات فکر کنی.
Have you {[decided;decide;deciding]=decide} yet?|Hai già deciso?|هنوز تصمیم نگرفته‌ای؟
The {decision} [was made;were made;was make] by the boss.|La decisione è stata presa dal capo.|تصمیم را رئیس گرفت.
We had no {choice}: the road [was closed;were closed;was close].|Non avevamo scelta: la strada era chiusa.|چاره‌ای نداشتیم: جاده بسته بود.
If it's {possible}, I [will;did;have] come at six.|Se è possibile, verrò alle sei.|اگر ممکن باشد، ساعت شش می‌آیم.
If she feels better, she [will;did;has] {probably} come with us.|Se si sente meglio, probabilmente verrà con noi.|اگر حالش بهتر باشد، احتمالاً با ما می‌آید.
He has {[promised;promise;promising]=promise} me the truth.|Mi ha promesso la verità.|قول داده به من حقیقت را بگوید.
#t1
[Learning;Learn;Learned] English is {fun}!|Imparare l'inglese è divertente!|یادگیری انگلیسی سرگرم‌کننده است!
We go {[hiking;hike;to hike]=hiking} every Sunday.|Facciamo escursioni ogni domenica.|هر یکشنبه به کوهپیمایی می‌رویم.
My dad enjoys {gardening}, but he can't stand [cooking;cook;cooks].|A mio padre piace il giardinaggio, ma non sopporta cucinare.|پدرم از باغبانی لذت می‌برد، ولی از آشپزی بدش می‌آید.
He enjoys {[collecting;to collect;collect]=collect} old coins.|Gli piace collezionare vecchie monete.|از جمع کردن سکه‌های قدیمی لذت می‌برد.
She's very good at [playing;play;to play] {chess}.|È molto brava a giocare a scacchi.|او در شطرنج خیلی خوب است.
I suggest [playing;to play;plays] a {board game}.|Propongo di fare un gioco da tavolo.|پیشنهاد می‌کنم یک بازی رومیزی بکنیم.
He's thinking about [going;go;to go] {sailing} this summer.|Sta pensando di andare in barca a vela quest'estate.|به این فکر می‌کند که این تابستان به قایقرانی برود.
I feel relaxed after [doing;do;to do] {yoga}.|Mi sento rilassato dopo aver fatto yoga.|بعد از یوگا احساس آرامش می‌کنم.
#t2
He's interested in [learning;learn;to learn] {photography}.|Gli interessa imparare la fotografia.|به یادگیری عکاسی علاقه دارد.
She stopped [playing;play;played] her {instrument} years ago.|Ha smesso di suonare il suo strumento anni fa.|سال‌ها پیش نواختن سازش را کنار گذاشت.
I enjoy [singing;sing;to sing], but I never remember the {lyrics}.|Mi piace cantare, ma non ricordo mai le parole.|از آواز خواندن لذت می‌برم، ولی متن ترانه‌ها هیچ وقت یادم نمی‌ماند.
Have you finished [watching;to watch;watch] that {series}?|Hai finito di guardare quella serie?|دیدن آن سریال را تمام کردی؟
I don't mind [waiting;to wait;wait] a week for the next {episode}.|Non mi dispiace aspettare una settimana per il prossimo episodio.|برایم مهم نیست یک هفته منتظر قسمت بعدی بمانم.
We enjoyed [watching;to watch;watch] the {documentary} about Iran.|Ci è piaciuto guardare il documentario sull'Iran.|از دیدن مستند درباره ایران لذت بردیم.
The kids never get tired of [watching;watch;to watch] {cartoons=cartoon}.|I bambini non si stancano mai di guardare i cartoni.|بچه‌ها هیچ وقت از دیدن کارتون خسته نمی‌شوند.
Grandma spends hours [doing;to do;do] a {puzzle}.|La nonna passa ore a fare un puzzle.|مادربزرگ ساعت‌ها پازل درست می‌کند.
#t3
You need [to;for;of] {practise} every day.|Devi esercitarti ogni giorno.|باید هر روز تمرین کنی.
I'd like {[to join;joining;join]=join} a dance club.|Vorrei iscrivermi a un club di ballo.|دوست دارم عضو یک باشگاه رقص شوم.
She hopes [to;for;at] {attend} the course in September.|Spera di frequentare il corso a settembre.|امیدوار است سپتامبر در دوره شرکت کند.
We decided {[to celebrate;celebrating;celebrate]=celebrate} at home.|Abbiamo deciso di festeggiare a casa.|تصمیم گرفتیم در خانه جشن بگیریم.
I forgot [to;at;for] {invite} Sara!|Ho dimenticato di invitare Sara!|یادم رفت سارا را دعوت کنم!
They want [to have;having;have] a small {wedding}.|Vogliono fare un matrimonio piccolo.|می‌خواهند عروسی کوچکی بگیرند.
We plan [to organise;organising;organise] an {event} in June.|Abbiamo in programma di organizzare un evento a giugno.|قصد داریم در ژوئن یک مراسم برگزار کنیم.
He trained hard [to win;winning;win] the {competition}.|Si è allenato duramente per vincere la gara.|برای بردن مسابقه سخت تمرین کرد.
#t4
My {dream} is [to live;live;lives] by the sea.|Il mio sogno è vivere vicino al mare.|رؤیای من زندگی کنار دریاست.
Can you {imagine} [living;to live;live] without your phone?|Riesci a immaginare di vivere senza telefono?|می‌توانی زندگی بدون گوشی را تصور کنی؟
I {prefer} [reading;read;reads] to watching TV.|Preferisco leggere che guardare la TV.|کتاب خواندن را به تلویزیون دیدن ترجیح می‌دهم.
She wants {[to create;creating;create]=create} her own music.|Vuole creare la sua musica.|می‌خواهد موسیقی خودش را بسازد.
He hopes {[to design;designing;design]=design} houses one day.|Spera un giorno di progettare case.|امیدوار است روزی خانه طراحی کند.
Don't forget {[to download;downloading;download]=download} the map.|Non dimenticare di scaricare la mappa.|یادت نرود نقشه را دانلود کنی.
This singer wants [to be;being;be] {popular}.|Questo cantante vuole essere popolare.|این خواننده می‌خواهد محبوب باشد.
It's a {secret}. Promise not [to tell;telling;tell] anyone.|È un segreto. Prometti di non dirlo a nessuno.|این یک راز است. قول بده به کسی نگویی.
#t5
We're planning [to organise;organising;organise] a {surprise} for Mum.|Stiamo progettando di organizzare una sorpresa per la mamma.|قصد داریم برای مامان یک سورپرایز ترتیب دهیم.
She went out [to buy;buying;buy] a {present} for Leo.|È uscita per comprare un regalo a Leo.|بیرون رفت تا برای لئو هدیه بخرد.
You need a bit of {luck} [to win;winning;win] this game.|Serve un po' di fortuna per vincere questo gioco.|برای بردن این بازی کمی شانس لازم است.
I'm {lucky} [to have;having;have] a friend like you.|Sono fortunato ad avere un amico come te.|خوش‌شانسم که دوستی مثل تو دارم.
He wanted [to tell;telling;tell] a {joke}, but nobody laughed.|Voleva raccontare una barzelletta, ma nessuno ha riso.|می‌خواست جوک بگوید، ولی هیچ‌کس نخندید.
I'm looking forward to [reading;read;reads] your new {novel}.|Non vedo l'ora di leggere il tuo nuovo romanzo.|بی‌صبرانه منتظر خواندن رمان جدیدت هستم.
He learned [to write;writing;write] {poems=poem} at school.|A scuola ha imparato a scrivere poesie.|در مدرسه شعر گفتن را یاد گرفت.
Do you want [to watch;watching;watch] a {comedy} tonight?|Vuoi guardare una commedia stasera?|می‌خواهی امشب یک فیلم کمدی ببینیم؟
#t6
Would you like [to see;seeing;see] the new {exhibition}?|Ti piacerebbe vedere la nuova mostra?|دوست داری نمایشگاه جدید را ببینی؟
We agreed [to meet;meeting;meet] in front of the {gallery}.|Ci siamo accordati di incontrarci davanti alla galleria.|قرار گذاشتیم جلوی گالری همدیگر را ببینیم.
She's afraid of [singing;to singing;sing] on {stage}.|Ha paura di cantare sul palco.|از آواز خواندن روی صحنه می‌ترسد.
Please remember [to write;writing;write] down the {score}.|Per favore, ricordati di scrivere il punteggio.|لطفاً یادت باشد امتیاز را بنویسی.
He trains every day because he wants [to be;being;be] a {champion}.|Si allena ogni giorno perché vuole essere un campione.|هر روز تمرین می‌کند چون می‌خواهد قهرمان شود.
The {coach} told us [to run;running;run] faster.|L'allenatore ci ha detto di correre più veloce.|مربی به ما گفت تندتر بدویم.
The {fans=fan} kept [singing;to sing;sing] after the match.|I tifosi hanno continuato a cantare dopo la partita.|هواداران بعد از بازی به آواز خواندن ادامه دادند.
The {referee} decided [to stop;stopping;stop] the game.|L'arbitro ha deciso di fermare la partita.|داور تصمیم گرفت بازی را متوقف کند.
#p1
I know someone [who;which;where] can {solve} this problem.|Conosco qualcuno che può risolvere questo problema.|کسی را می‌شناسم که می‌تواند این مشکل را حل کند.
She's the one [who;which;where] {figured out=figure out} the password.|È lei quella che ha capito la password.|او کسی است که رمز را فهمید.
He's the man [who;which;where] {deals with=deal with} all our complaints.|È l'uomo che si occupa di tutti i nostri reclami.|او مردی است که به همه شکایت‌های ما رسیدگی می‌کند.
The friend [who;which;where] helped me was also in {trouble}.|L'amico che mi ha aiutato era anche lui nei guai.|دوستی که کمکم کرد خودش هم در دردسر بود.
This is the {mistake} [which;who;where] I always make.|Questo è l'errore che faccio sempre.|این اشتباهی است که همیشه می‌کنم.
Choose the word [which;who;where] is {correct}.|Scegli la parola che è corretta.|کلمه‌ای را که درست است انتخاب کن.
When I {realised=realise} the truth, I called the person [who;which;where] knew him best.|Quando mi sono reso conto della verità, ho chiamato la persona che lo conosceva meglio.|وقتی حقیقت را فهمیدم، به کسی که او را بهتر از همه می‌شناخت زنگ زدم.
Could you {repeat} the part [which;who;where] I didn't hear?|Potresti ripetere la parte che non ho sentito?|می‌شود قسمتی را که نشنیدم تکرار کنی؟
I found a website [that;who;where] has all the {information}.|Ho trovato un sito che ha tutte le informazioni.|وب‌سایتی پیدا کردم که همه اطلاعات را دارد.
#p2
There's one {rule} [that;who;where] everyone must follow.|C'è una regola che tutti devono seguire.|قانونی هست که همه باید رعایت کنند.
It's a {law} [which;who;where] protects children.|È una legge che protegge i bambini.|قانونی است که از کودکان محافظت می‌کند.
The {government} has helped people [who;which;where] lost their homes.|Il governo ha aiutato le persone che hanno perso la casa.|دولت به کسانی که خانه‌شان را از دست دادند کمک کرده است.
It's a {public} garden [which;who;whose] opens at eight.|È un giardino pubblico che apre alle otto.|باغی عمومی است که ساعت هشت باز می‌شود.
People [who;which;where] ride bikes should think about {safety}.|Le persone che vanno in bici dovrebbero pensare alla sicurezza.|کسانی که دوچرخه‌سواری می‌کنند باید به ایمنی فکر کنند.
You need {permission} to use the car [which;who;where] is outside.|Ti serve il permesso per usare l'auto che è fuori.|برای استفاده از ماشینی که بیرون است اجازه لازم داری.
They don't {allow} people [who;which;where] are under eighteen.|Non fanno entrare le persone che hanno meno di diciotto anni.|به کسانی که زیر هجده سال هستند اجازه نمی‌دهند.
The man [who;which;where] lives here {warned=warn} us about the dog.|L'uomo che vive qui ci ha avvertiti del cane.|مردی که اینجا زندگی می‌کند درباره سگ به ما هشدار داد.
#p3
This is something [that;who;where] can {prevent} accidents.|Questa è una cosa che può prevenire gli incidenti.|این چیزی است که می‌تواند از تصادف جلوگیری کند.
I {avoid} people [who;which;where] are always angry.|Evito le persone che sono sempre arrabbiate.|از آدم‌هایی که همیشه عصبانی‌اند دوری می‌کنم.
Wear a hat [that;who;where] {protects=protect} your head.|Metti un cappello che ti protegge la testa.|کلاهی بپوش که از سرت محافظت کند.
The storm [that;who;where] {destroyed=destroy} the bridge was terrible.|Il temporale che ha distrutto il ponte è stato terribile.|طوفانی که پل را ویران کرد وحشتناک بود.
She's a {careful} driver [who;which;where] has never had an accident.|È una guidatrice prudente che non ha mai avuto un incidente.|او راننده محتاطی است که هیچ وقت تصادف نکرده است.
He {accepted=accept} the job [which;who;where] they offered him.|Ha accettato il lavoro che gli hanno offerto.|کاری را که به او پیشنهاد کردند پذیرفت.
She {turned down=turn down} the job [which;who;where] I wanted!|Ha rifiutato il lavoro che volevo io!|کاری را که من می‌خواستم رد کرد!
I admire people [who;which;where] never {give up}.|Ammiro le persone che non si arrendono mai.|کسانی را که هیچ وقت تسلیم نمی‌شوند تحسین می‌کنم.
#p4
This is the road [which;who;where] {connects=connect} the two towns.|Questa è la strada che collega le due città.|این جاده‌ای است که دو شهر را به هم وصل می‌کند.
I want a ticket [that;who;where] {includes=include} breakfast.|Voglio un biglietto che include la colazione.|بلیتی می‌خواهم که صبحانه هم داشته باشد.
They're still {searching=search} for the boy [who;which;where] got lost.|Stanno ancora cercando il bambino che si è perso.|هنوز دنبال پسری می‌گردند که گم شد.
I {received=receive} an email [which;who;where] I didn't understand.|Ho ricevuto un'email che non ho capito.|ایمیلی دریافت کردم که متوجهش نشدم.
{Follow=follow} the signs [that;who;where] say "Exit".|Segui i cartelli che dicono «Uscita».|تابلوهایی را که رویشان «خروج» نوشته دنبال کن.
She's the first woman [who;which;where] {reached=reach} the top.|È la prima donna che ha raggiunto la cima.|او اولین زنی است که به قله رسید.
The gym has {equipment} [that;who;where] I can't use.|La palestra ha delle attrezzature che non so usare.|باشگاه تجهیزاتی دارد که بلد نیستم از آن‌ها استفاده کنم.
It's a {modern} house [which;who;whose] has big windows.|È una casa moderna che ha grandi finestre.|خانه مدرنی است که پنجره‌های بزرگ دارد.
#p5
I found a bag [which;who;where] {belongs=belong} to Anna.|Ho trovato una borsa che appartiene ad Anna.|کیفی پیدا کردم که مال آناست.
I don't like people [who;which;where] {pretend} to know everything.|Non mi piacciono le persone che fingono di sapere tutto.|از کسانی که وانمود می‌کنند همه چیز را می‌دانند خوشم نمی‌آید.
He's a man [who;which;where] {deserves=deserve} respect.|È un uomo che merita rispetto.|او مردی است که شایسته احترام است.
A woman [who;which;where] I didn't know {appeared=appear} at the door.|Alla porta è apparsa una donna che non conoscevo.|زنی که نمی‌شناختم جلوی در ظاهر شد.
We {discovered=discover} a café [that;who;whose] makes great cakes.|Abbiamo scoperto un bar che fa ottime torte.|کافه‌ای کشف کردیم که کیک‌های عالی درست می‌کند.
I bought a car [that;who;where] was in good {condition}.|Ho comprato un'auto che era in buone condizioni.|ماشینی خریدم که در وضعیت خوبی بود.
It was a {situation} [that;who;where] nobody understood.|Era una situazione che nessuno capiva.|موقعیتی بود که هیچ‌کس درکش نمی‌کرد.
#i1
{Guess=guess} who's coming! It [might be;might is;might to be] your brother.|Indovina chi arriva! Potrebbe essere tuo fratello.|حدس بزن چه کسی می‌آید! شاید برادرت باشد.
He [might;mights;might to] {suggest} a better idea.|Potrebbe suggerire un'idea migliore.|شاید ایده بهتری پیشنهاد بدهد.
The waiter [might;mights;might to] {recommend} the fish.|Il cameriere potrebbe consigliare il pesce.|شاید گارسون ماهی را پیشنهاد کند.
You [might not;don't might;might don't] {convince} her, but you should try.|Potresti non convincerla, ma dovresti provare.|شاید نتوانی قانعش کنی، ولی باید امتحان کنی.
The police [might ask;might asks;might to ask] you to {describe} the man.|La polizia potrebbe chiederti di descrivere l'uomo.|شاید پلیس از تو بخواهد آن مرد را توصیف کنی.
We [might;mights;might to] {discuss} it tomorrow.|Potremmo discuterne domani.|شاید فردا درباره‌اش بحث کنیم.
This {conversation} [might take;might takes;might to take] a long time.|Questa conversazione potrebbe richiedere molto tempo.|این گفت‌وگو شاید خیلی طول بکشد.
There [might be;might is;might to be] a good {reason} for this.|Potrebbe esserci un buon motivo per questo.|شاید دلیل خوبی برای این وجود داشته باشد.
The rain [might;mights;might to] {continue} all night.|La pioggia potrebbe continuare tutta la notte.|شاید باران تمام شب ادامه پیدا کند.
#i2
They [might;mights;might to] {announce} the winner tonight.|Potrebbero annunciare il vincitore stasera.|شاید امشب برنده را اعلام کنند.
We [might;mights;might to] {advertise} our shop online.|Potremmo pubblicizzare il nostro negozio online.|شاید مغازه‌مان را آنلاین تبلیغ کنیم.
He's busy, so he [might not;doesn't might;might not to] {reply} today.|È occupato, quindi potrebbe non rispondere oggi.|سرش شلوغ است، برای همین شاید امروز جواب ندهد.
If you {compare} the prices, you [might save;might saves;might to save] some money.|Se confronti i prezzi, potresti risparmiare un po' di soldi.|اگر قیمت‌ها را مقایسه کنی، شاید کمی پول پس‌انداز کنی.
You [might not see;might not sees;don't might see] the {difference}, but it's there.|Potresti non vedere la differenza, ma c'è.|شاید تفاوت را نبینی، ولی وجود دارد.
The two bags look {similar}, so you [might take;might takes;might taking] the wrong one.|Le due borse sembrano simili, quindi potresti prendere quella sbagliata.|دو کیف شبیه هم‌اند، برای همین شاید اشتباهی بردارى.
Be careful with "actually". It's a {common} mistake and you [might make;might makes;might to make] it too.|Attento ad «actually». È un errore comune e potresti farlo anche tu.|مواظب «actually» باش. اشتباه رایجی است و شاید تو هم بکنی.
The price of petrol [might;mights;might to] {increase} next month.|Il prezzo della benzina potrebbe aumentare il mese prossimo.|شاید ماه آینده قیمت بنزین بالا برود.
In winter the number of tourists [might;mights;might to] {decrease}.|In inverno il numero di turisti potrebbe diminuire.|در زمستان شاید تعداد گردشگران کم شود.
#i3
It's {normal} to feel nervous. You [might feel;might feels;might to feel] better soon.|È normale sentirsi agitati. Potresti sentirti meglio presto.|مضطرب بودن طبیعی است. شاید به‌زودی بهتر شوی.
I only have {basic} skills, so I [might need;might needs;might to need] some help.|Ho solo competenze di base, quindi potrei aver bisogno di aiuto.|فقط مهارت‌های پایه دارم، برای همین شاید کمک لازم داشته باشم.
There [might be;might is;might to be] a {simple} answer.|Potrebbe esserci una risposta semplice.|شاید جواب ساده‌ای وجود داشته باشد.
A coat [might not be;might not is;doesn't might be] {necessary} today.|Un cappotto potrebbe non essere necessario oggi.|شاید امروز پالتو لازم نباشد.
He's {average} now, but he [might become;might becomes;might to become] a champion.|Adesso è nella media, ma potrebbe diventare un campione.|الان متوسط است، ولی شاید قهرمان شود.
The water [might be;might is;might to be] {deep} here.|L'acqua potrebbe essere profonda qui.|شاید آب اینجا عمیق باشد.
This [might not be;might not is;doesn't might be] our {final} decision.|Questa potrebbe non essere la nostra decisione finale.|شاید این تصمیم نهایی ما نباشد.
It isn't {perfect}, but it [might work;might works;might to work].|Non è perfetto, ma potrebbe funzionare.|بی‌نقص نیست، ولی شاید جواب بدهد.
They [might have;might has;might to have] a {special} menu for children.|Potrebbero avere un menù speciale per bambini.|شاید منوی ویژه‌ای برای بچه‌ها داشته باشند.
#i4
I don't know {exactly}, but it [might cost;might costs;might to cost] a hundred euros.|Non lo so esattamente, ma potrebbe costare cento euro.|دقیقاً نمی‌دانم، ولی شاید صد یورو باشد.
It [might be;might is;might to be] cold, {especially} at night.|Potrebbe fare freddo, specialmente di notte.|شاید سرد باشد، مخصوصاً شب‌ها.
I haven't seen him {recently}. He [might be;might is;might to be] ill.|Non l'ho visto di recente. Potrebbe essere malato.|اخیراً ندیده‌امش. شاید مریض باشد.
Keep trying. You [might;mights;might to] {eventually} find a solution.|Continua a provare. Alla fine potresti trovare una soluzione.|به تلاش ادامه بده. شاید در نهایت راه‌حلی پیدا کنی.
We [might stay;might stays;might to stay] at home {instead}.|Potremmo restare a casa, invece.|شاید به جایش در خانه بمانیم.
{Although=although} it's sunny, it [might rain;might rains;might to rain] later.|Anche se c'è il sole, più tardi potrebbe piovere.|با اینکه آفتابی است، شاید بعداً باران ببارد.
The test [might be;might is;might to be] {quite} difficult.|Il test potrebbe essere piuttosto difficile.|آزمون شاید نسبتاً سخت باشد.
It's {rather} late. They [might be;might are;might to be] in bed.|È piuttosto tardi. Potrebbero essere a letto.|کمی دیر است. شاید در رختخواب باشند.
#i5
He hasn't called {yet}. He [might be;might is;might to be] busy.|Non ha ancora chiamato. Potrebbe essere occupato.|هنوز زنگ نزده است. شاید سرش شلوغ باشد.
If we wait, things [might get;might gets;might to get] {worse}.|Se aspettiamo, le cose potrebbero peggiorare.|اگر صبر کنیم، شاید اوضاع بدتر شود.
This [might be;might is;might to be] the {worst} coffee in town!|Questo potrebbe essere il peggior caffè della città!|شاید این بدترین قهوه شهر باشد!
You [might not be;might not are;don't might be] {aware} of the problem.|Potresti non essere consapevole del problema.|شاید از مشکل آگاه نباشی.
I [might not have;might not has;don't might have] the {energy} to go out tonight.|Potrei non avere l'energia per uscire stasera.|شاید امشب انرژی بیرون رفتن نداشته باشم.
People with different {backgrounds=background} [might have;might has;might to have] different ideas.|Persone con provenienze diverse potrebbero avere idee diverse.|آدم‌هایی با پیشینه‌های متفاوت شاید نظرهای متفاوتی داشته باشند.
This word [might;mights;might to] {mean} two different things.|Questa parola potrebbe significare due cose diverse.|این کلمه شاید دو معنی متفاوت داشته باشد.
She [might not want;might not wants;doesn't might want] to be {alone}.|Potrebbe non voler stare da sola.|شاید نخواهد تنها باشد.
#c1
I have a friend [whose;who;which] {smartphone} is always broken.|Ho un amico il cui smartphone è sempre rotto.|دوستی دارم که گوشی هوشمندش همیشه خراب است.
That's the café [where;which;who] I work on my {laptop}.|Quello è il bar dove lavoro al portatile.|آن کافه‌ای است که در آن با لپ‌تاپم کار می‌کنم.
The girl [whose;who;which] {tablet} was stolen is my cousin.|La ragazza a cui hanno rubato il tablet è mia cugina.|دختری که تبلتش دزدیده شد دخترخاله‌ام است.
This is the shop [where;which;who] they repaired my {screen}.|Questo è il negozio dove hanno riparato il mio schermo.|این مغازه‌ای است که صفحه گوشی‌ام را تعمیر کردند.
I know a man [whose;who;which] {keyboard} has Persian letters.|Conosco un uomo la cui tastiera ha le lettere persiane.|مردی را می‌شناسم که صفحه‌کلیدش حروف فارسی دارد.
Is there a place [where;which;who] I can charge my {battery}?|C'è un posto dove posso ricaricare la batteria?|جایی هست که بتوانم باتری‌ام را شارژ کنم؟
I can't remember the room [where;which;who] I left my {charger}.|Non ricordo la stanza dove ho lasciato il caricabatterie.|اتاقی را که شارژرم را در آن جا گذاشتم یادم نمی‌آید.
He's the boy [whose;who;which] {app} became famous.|È il ragazzo la cui app è diventata famosa.|او پسری است که برنامه‌اش معروف شد.
#c2
This is the page [where;which;who] you write your {password}.|Questa è la pagina dove scrivi la password.|این صفحه‌ای است که رمزت را در آن می‌نویسی.
{Click=click} on the box [where;who;whose] you see your name.|Clicca sulla casella dove vedi il tuo nome.|روی کادری که اسمت را در آن می‌بینی کلیک کن.
I {deleted=delete} the messages from a man [whose;who;which] name I didn't know.|Ho cancellato i messaggi di un uomo di cui non conoscevo il nome.|پیام‌های مردی را که اسمش را نمی‌دانستم پاک کردم.
Is this the website [where;who;whose] I can {upload} my photos?|È questo il sito dove posso caricare le mie foto?|این وب‌سایتی است که می‌توانم عکس‌هایم را در آن آپلود کنم؟
She knows someone [who;which;where] can {install} the program.|Conosce qualcuno che può installare il programma.|کسی را می‌شناسد که می‌تواند برنامه را نصب کند.
Go to the page [where;who;whose] you can {update} the app.|Vai alla pagina dove puoi aggiornare l'app.|به صفحه‌ای برو که می‌توانی برنامه را به‌روزرسانی کنی.
We need a hotel [where;which;who] the {wifi} works.|Ci serve un hotel dove il wi-fi funziona.|هتلی لازم داریم که وای‌فایش کار کند.
I'll send you the {link} to the school [where;which;who] I study.|Ti mando il link della scuola dove studio.|لینک مدرسه‌ای را که در آن درس می‌خوانم برایت می‌فرستم.
#c3
Open the {file} [which;who;whose] I sent you.|Apri il file che ti ho mandato.|فایلی را که برایت فرستادم باز کن.
This is the {folder} [where;which;who] I keep my photos.|Questa è la cartella dove tengo le mie foto.|این پوشه‌ای است که عکس‌هایم را در آن نگه می‌دارم.
Do you know a shop [where;which;who] I can {print} this?|Conosci un negozio dove posso stampare questo?|مغازه‌ای می‌شناسی که بتوانم این را چاپ کنم؟
The office [where;which;who] I work has a new {printer}.|L'ufficio dove lavoro ha una stampante nuova.|دفتری که در آن کار می‌کنم چاپگر جدیدی دارد.
I have a cousin [whose;who;which] job is to write for {social media}.|Ho un cugino il cui lavoro è scrivere per i social.|پسرخاله‌ای دارم که کارش نوشتن برای شبکه‌های اجتماعی است.
That's the bridge [where;which;who] we took a {selfie}.|Quello è il ponte dove ci siamo fatti un selfie.|آن پلی است که رویش سلفی گرفتیم.
I got a {notification} from a girl [whose;who;which] photo I liked.|Ho ricevuto una notifica da una ragazza di cui mi è piaciuta la foto.|از دختری که عکسش را پسندیدم اعلانی گرفتم.
#m1
{Pollution=pollution} [has become;have become;has became] a big problem since the 1990s.|L'inquinamento è diventato un grosso problema dagli anni '90.|آلودگی از دهه ۱۹۹۰ مشکل بزرگی شده است.
Glass and paper [are;is;have] {recycled=recycle} here every week.|Qui il vetro e la carta vengono riciclati ogni settimana.|اینجا شیشه و کاغذ هر هفته بازیافت می‌شوند.
If we stop using {plastic}, the sea [will be;was;has been] cleaner.|Se smettiamo di usare la plastica, il mare sarà più pulito.|اگر استفاده از پلاستیک را کنار بگذاریم، دریا تمیزتر می‌شود.
We were walking on the beach when we [found;were finding;find] a lot of {rubbish}.|Camminavamo sulla spiaggia quando abbiamo trovato molta spazzatura.|داشتیم در ساحل قدم می‌زدیم که کلی زباله پیدا کردیم.
Scientists [have studied;has studied;have study] {global warming} for many years.|Gli scienziati studiano il riscaldamento globale da molti anni.|دانشمندان سال‌هاست گرمایش زمین را مطالعه می‌کنند.
The school uses {solar} energy, [which;who;where] is free.|La scuola usa l'energia solare, che è gratuita.|مدرسه از انرژی خورشیدی استفاده می‌کند که رایگان است.
You [mustn't;don't have to;mustn't to] feed the {wildlife}. It's dangerous.|È vietato dare da mangiare agli animali selvatici. È pericoloso.|نباید به حیوانات وحشی غذا بدهی. خطرناک است.
We need [to protect;protecting;protect] {endangered} animals.|Dobbiamo proteggere gli animali in via d'estinzione.|باید از حیوانات در خطر انقراض محافظت کنیم.
#m2
The bridge [was destroyed;were destroyed;was destroy] by the {flood}.|Il ponte è stato distrutto dall'alluvione.|پل در سیل ویران شد.
I was sleeping when the {earthquake} [started;was starting;starts].|Stavo dormendo quando è iniziato il terremoto.|خواب بودم که زلزله شروع شد.
There [has been;have been;has be] less {crime} since last year.|C'è meno criminalità dall'anno scorso.|از پارسال جرم و جنایت کمتر شده است.
The {thief} [was caught;were caught;was catch] while he was running away.|Il ladro è stato preso mentre scappava.|دزد وقتی داشت فرار می‌کرد دستگیر شد.
If he steals again, he [will go;went;has gone] to {prison}.|Se ruba di nuovo, andrà in prigione.|اگر دوباره دزدی کند، به زندان می‌رود.
I enjoy [working;to work;work] as a {volunteer}.|Mi piace lavorare come volontario.|از کار کردن به‌عنوان داوطلب لذت می‌برم.
She works for a {charity} [that;who;where] helps old people.|Lavora per un'associazione benefica che aiuta gli anziani.|برای خیریه‌ای کار می‌کند که به سالمندان کمک می‌کند.
We should [help;to help;helping] {homeless} people in winter.|Dovremmo aiutare i senzatetto in inverno.|باید زمستان‌ها به بی‌خانمان‌ها کمک کنیم.
#m3
Have you ever {[voted;vote;voting]=vote}?|Hai mai votato?|تا حالا رأی داده‌ای؟
The {election} [was won;were won;was win] by a woman.|Le elezioni sono state vinte da una donna.|انتخابات را یک زن برد.
Everyone who works [has to;have to;must to] pay {tax}.|Chiunque lavora deve pagare le tasse.|هر کسی که کار می‌کند باید مالیات بدهد.
He's been an Italian {citizen} [since;for;ago] 2012.|È cittadino italiano dal 2012.|از سال ۲۰۱۲ شهروند ایتالیا است.
The {population} of this town [might;mights;might to] double in ten years.|La popolazione di questa città potrebbe raddoppiare in dieci anni.|جمعیت این شهر شاید تا ده سال دیگر دو برابر شود.
They want [to fight;fighting;fight] {poverty} all over the world.|Vogliono combattere la povertà in tutto il mondo.|می‌خواهند در سراسر دنیا با فقر مبارزه کنند.
#r1
We {explored=explore} the city on a bus {tour}.|Abbiamo esplorato la città con un tour in autobus.|با تور اتوبوسی شهر را گشتیم.
First we {checked in=check in}, then we went {sightseeing}.|Prima abbiamo fatto il check-in, poi siamo andati a visitare la città.|اول پذیرش شدیم، بعد به گشت‌وگذار در شهر رفتیم.
Last summer we {visited=visit} an {ancient} {castle}.|L'estate scorsa abbiamo visitato un antico castello.|تابستان گذشته از یک قلعه قدیمی دیدن کردیم.
The {journey} was long, but the {landscape} was beautiful.|Il viaggio è stato lungo, ma il paesaggio era bellissimo.|سفر طولانی بود، ولی منظره زیبا بود.
He has written a {famous} book about the {history} of this {palace}.|Ha scritto un libro famoso sulla storia di questo palazzo.|او کتاب معروفی درباره تاریخ این کاخ نوشته است.
Is there any {accommodation} {available} near the {coast}?|C'è qualche alloggio disponibile vicino alla costa?|نزدیک ساحل جای اقامت خالی هست؟
The {hostel} was {crowded}, so we [found;have found;find] a hotel.|L'ostello era affollato, quindi abbiamo trovato un hotel.|هاستل شلوغ بود، برای همین یک هتل پیدا کردیم.
I put my {luggage} in the taxi and carried my {backpack}.|Ho messo i bagagli nel taxi e ho portato lo zaino.|چمدانم را در تاکسی گذاشتم و کوله‌پشتی‌ام را خودم برداشتم.
The {traffic} in the {capital} is very bad in the morning.|Il traffico nella capitale è pessimo la mattina.|ترافیک پایتخت صبح‌ها خیلی بد است.
I didn't need a {visa} at the {border} last year.|L'anno scorso alla frontiera non mi serviva il visto.|پارسال در مرز به ویزا احتیاج نداشتم.
#r2
Our {guests=guest} have already {checked out=check out}.|I nostri ospiti hanno già lasciato la camera.|مهمان‌های ما اتاق را تحویل داده‌اند.
I love {foreign} languages and {cultures=culture}.|Amo le lingue e le culture straniere.|عاشق زبان‌ها و فرهنگ‌های خارجی‌ام.
Have you ever seen the {sunset} in this {valley}?|Hai mai visto il tramonto in questa valle?|تا حالا غروب را در این دره دیده‌ای؟
It was a great {experience}: we [slept;have slept;sleep] near a {waterfall}.|È stata una grande esperienza: abbiamo dormito vicino a una cascata.|تجربه فوق‌العاده‌ای بود: نزدیک یک آبشار خوابیدیم.
The plane {landed=land} late and we waited an hour at {customs}.|L'aereo è atterrato in ritardo e abbiamo aspettato un'ora alla dogana.|هواپیما دیر فرود آمد و یک ساعت در گمرک منتظر ماندیم.
She has {arranged=arrange} the {trip}, but she hasn't made a {booking} yet.|Ha organizzato la gita, ma non ha ancora fatto la prenotazione.|سفر را برنامه‌ریزی کرده، ولی هنوز رزرو نکرده است.
Check the {arrival} and {departure} times of your train.|Controlla gli orari di arrivo e di partenza del tuo treno.|ساعت رسیدن و حرکت قطارت را نگاه کن.
What {currency} do they use at your {destination}?|Che valuta usano nella tua destinazione?|در مقصد تو از چه ارزی استفاده می‌کنند؟
We drove in the wrong {direction} and got lost in the {countryside}.|Abbiamo guidato nella direzione sbagliata e ci siamo persi in campagna.|در جهت اشتباه رانندگی کردیم و در روستا گم شدیم.
There's a {souvenir} shop in front of the {monument}.|C'è un negozio di souvenir davanti al monumento.|جلوی بنای تاریخی یک مغازه سوغاتی هست.
#r3
She has {run out of} money because she loves {fashion}.|Ha finito i soldi perché ama la moda.|پولش تمام شده چون عاشق مد است.
Do you {own} this car, or is it your father's?|Questa macchina è tua o di tuo padre?|این ماشین مال خودت است یا مال پدرت؟
This jacket is {useful}, but it's too {expensive}.|Questa giacca è utile, ma è troppo costosa.|این ژاکت به درد می‌خورد، ولی خیلی گران است.
I've {saved=save} some money, so I can {afford} a new bike.|Ho risparmiato un po' di soldi, quindi posso permettermi una bici nuova.|کمی پول پس‌انداز کرده‌ام، پس می‌توانم دوچرخه نو بخرم.
Two {customers=customer} have {ordered=order} the same coat.|Due clienti hanno ordinato lo stesso cappotto.|دو مشتری همان پالتو را سفارش داده‌اند.
I {tried on=try on} the dress in the {fitting room}, but it didn't {fit}.|Ho provato il vestito in camerino, ma non mi stava.|پیراهن را در اتاق پرو پوشیدم، ولی اندازه‌ام نبود.
The shop has {offered=offer} me a {refund}.|Il negozio mi ha offerto un rimborso.|مغازه پیشنهاد کرده پولم را پس بدهد.
I {borrowed=borrow} a book and I haven't {returned=return} it yet.|Ho preso in prestito un libro e non l'ho ancora restituito.|کتابی قرض گرفتم و هنوز پسش نداده‌ام.
The {label} says the {quality} is very good.|L'etichetta dice che la qualità è ottima.|روی برچسب نوشته کیفیتش خیلی خوب است.
We {spent=spend} a huge {amount} of money at the {shopping centre}.|Abbiamo speso un'enorme quantità di soldi al centro commerciale.|در مرکز خرید پول خیلی زیادی خرج کردیم.
#r4
The kids were {excited}, but the dog was {frightened}.|I bambini erano entusiasti, ma il cane era spaventato.|بچه‌ها هیجان‌زده بودند، ولی سگ ترسیده بود.
He's {attractive} and {interesting}, but too {serious}.|È attraente e interessante, ma troppo serio.|جذاب و جالب است، ولی زیادی جدی است.
Everybody knows this {emotion}: {fear}.|Tutti conoscono questa emozione: la paura.|همه این احساس را می‌شناسند: ترس.
I was {surprised} and {pleased} when she called me.|Ero sorpreso e contento quando mi ha chiamato.|وقتی به من زنگ زد تعجب کردم و خوشحال شدم.
The {cashier} was {kind} and {wrapped=wrap} my gift.|La cassiera è stata gentile e ha incartato il mio regalo.|صندوق‌دار مهربان بود و هدیه‌ام را کادو کرد.
My brother has {lent=lend} me his {second-hand} car.|Mio fratello mi ha prestato la sua auto usata.|برادرم ماشین دست دومش را به من قرض داده است.
It's a {waste} of money. That machine is {useless}.|È uno spreco di soldi. Quella macchina è inutile.|پول هدر دادن است. آن دستگاه بی‌فایده است.
She's {proud} of her first {purchase}: a house!|È orgogliosa del suo primo acquisto: una casa!|به اولین خریدش افتخار می‌کند: یک خانه!
The {rent} isn't {worth} the price.|L'affitto non vale il prezzo.|اجاره‌اش به قیمتش نمی‌ارزد.
I was {nervous} because the {delivery} [was;has been;is] late.|Ero agitato perché la consegna era in ritardo.|مضطرب بودم چون بسته دیر کرده بود.
They've been {disappointed} with that {brand} for years.|Sono delusi da quella marca da anni.|سال‌هاست از آن مارک ناامید شده‌اند.
We left a {tip} because the waiter was {cheerful} and {polite}.|Abbiamo lasciato una mancia perché il cameriere era allegro ed educato.|انعام گذاشتیم چون گارسون سرحال و مؤدب بود.
Her {mood} changes quickly, but she never hides her {feelings=feeling}.|Il suo umore cambia in fretta, ma non nasconde mai i suoi sentimenti.|حالش زود عوض می‌شود، ولی هیچ وقت احساساتش را پنهان نمی‌کند.
#r5
She's {ambitious} and she's {interested} in history.|È ambiziosa e si interessa di storia.|جاه‌طلب است و به تاریخ علاقه دارد.
My sister has a great {personality}: she's {creative} and {easy-going}.|Mia sorella ha una bella personalità: è creativa e tranquilla.|خواهرم شخصیت خیلی خوبی دارد: خلاق و راحت است.
The children are always {energetic} in the morning.|I bambini sono sempre pieni di energia la mattina.|بچه‌ها صبح‌ها همیشه پرانرژی‌اند.
The kids were {scared}, but they stayed {calm}.|I bambini erano spaventati, ma sono rimasti calmi.|بچه‌ها ترسیده بودند، ولی آرام ماندند.
He's {shy} and he often feels {lonely}.|È timido e spesso si sente solo.|خجالتی است و اغلب احساس تنهایی می‌کند.
She has been {anxious} since she heard the news. Be {patient} with her.|È in ansia da quando ha sentito la notizia. Sii paziente con lei.|از وقتی خبر را شنیده نگران است. با او صبور باش.
I was {embarrassed} because I was {rude} to a {friendly} man.|Ero imbarazzato perché sono stato maleducato con un uomo cordiale.|خجالت‌زده بودم چون با مردی خوش‌برخورد بی‌ادبی کردم.
He isn't {lazy}. He just hasn't found an {interesting} job yet.|Non è pigro. È solo che non ha ancora trovato un lavoro interessante.|تنبل نیست. فقط هنوز کار جالبی پیدا نکرده است.
He was {honest} and {brave}: he told us everything.|È stato sincero e coraggioso: ci ha detto tutto.|صادق و شجاع بود: همه چیز را به ما گفت.
My uncle is {generous}: he has {offered=offer} us his house.|Mio zio è generoso: ci ha offerto la sua casa.|عمویم سخاوتمند است: خانه‌اش را به ما پیشنهاد کرده است.
I'm {grateful} for this {wonderful} present.|Sono grato per questo regalo meraviglioso.|برای این هدیه فوق‌العاده ممنونم.
The film was {frightening}, not {boring}!|Il film era spaventoso, non noioso!|فیلم ترسناک بود، نه خسته‌کننده!
She was {jealous} of her sister for a long time. Now she's {confident}.|È stata gelosa di sua sorella per molto tempo. Adesso è sicura di sé.|مدت زیادی به خواهرش حسودی می‌کرد. حالا اعتماد به نفس دارد.
#r6
We were {terrified} because the house was moving.|Eravamo terrorizzati perché la casa si muoveva.|وحشت کرده بودیم چون خانه تکان می‌خورد.
She's {thrilled} with her new job, and I'm {hopeful} too.|È entusiasta del suo nuovo lavoro, e anch'io sono fiducioso.|از کار جدیدش خیلی هیجان‌زده است و من هم امیدوارم.
He was {annoyed} because I was late.|Era infastidito perché ero in ritardo.|دلخور بود چون دیر کرده بودم.
Those children are {silly}, but they {behave} well at school.|Quei bambini sono sciocchi, ma a scuola si comportano bene.|آن بچه‌ها شیطنت می‌کنند، ولی در مدرسه خوب رفتار می‌کنند.
Our new {neighbour} is {talkative} and {sociable}.|Il nostro nuovo vicino è chiacchierone e socievole.|همسایه جدیدمان پرحرف و اجتماعی است.
I was {tired of} that {annoying} {noise}.|Ero stufo di quel rumore fastidioso.|از آن صدای آزاردهنده خسته شده بودم.
He's clever and {funny}, but sometimes he's {arrogant}.|È intelligente e divertente, ma a volte è arrogante.|باهوش و بامزه است، ولی گاهی مغرور می‌شود.
She was {furious} because they [were making;was making;were make] a {terrible} noise.|Era furiosa perché facevano un rumore terribile.|عصبانی بود چون سروصدای وحشتناکی می‌کردند.
My boss is {moody}, but my colleagues are {helpful}.|Il mio capo è lunatico, ma i miei colleghi sono disponibili.|رئیسم دمدمی مزاج است، ولی همکارانم کمک می‌کنند.
There was a {strange} {light} behind the {curtain}.|C'era una luce strana dietro la tenda.|نور عجیبی پشت پرده بود.
I was {ashamed} because I was {selfish} with my friends.|Mi vergognavo perché ero stato egoista con i miei amici.|خجالت می‌کشیدم چون با دوستانم خودخواه بودم.
We're {delighted} with our new {apartment}. It's an {exciting} time!|Siamo felicissimi del nostro nuovo appartamento. È un momento emozionante!|از آپارتمان جدیدمان خیلی خوشحالیم. دوران هیجان‌انگیزی است!
#r7
He was putting the {furniture} in the living room when he {broke=break} a {shelf}.|Stava mettendo i mobili in soggiorno quando ha rotto una mensola.|داشت وسایل را در اتاق نشیمن می‌گذاشت که یک قفسه شکست.
The {landlord} has {fixed=fix} the {heating}.|Il padrone di casa ha riparato il riscaldamento.|صاحبخانه شوفاژ را تعمیر کرده است.
I was looking for a {light bulb} in the {drawer}.|Cercavo una lampadina nel cassetto.|در کشو دنبال لامپ می‌گشتم.
It was {dark} {downstairs} and something {weird} was moving.|Era buio al piano di sotto e qualcosa di strano si muoveva.|طبقه پایین تاریک بود و چیز عجیبی تکان می‌خورد.
The {washing machine} and the {dishwasher} are both broken.|La lavatrice e la lavastoviglie sono tutte e due rotte.|ماشین لباسشویی و ظرفشویی هر دو خراب‌اند.
Put the soup in the {microwave} and {keep} the milk in the {fridge}.|Metti la zuppa nel microonde e tieni il latte nel frigo.|سوپ را در مایکروویو بگذار و شیر را در یخچال نگه دار.
The water {damaged=damage} our {comfortable} sofa and the {carpet}.|L'acqua ha danneggiato il nostro comodo divano e il tappeto.|آب به مبل راحت و فرش ما آسیب زد.
Their flat is always {tidy}, but the {neighbourhood} is noisy.|Il loro appartamento è sempre ordinato, ma il quartiere è rumoroso.|خانه‌شان همیشه مرتب است، ولی محله شلوغ است.
The {kettle} was {boiling=boil} when the {relatives} arrived.|Il bollitore bolliva quando sono arrivati i parenti.|کتری داشت می‌جوشید که فامیل رسیدند.
#r8
Her {partner} is a cook in a big hotel.|Il suo compagno fa il cuoco in un grande hotel.|شریک زندگی‌اش در هتلی بزرگ آشپز است.
I love you. Will you {marry} me?|Ti amo. Mi vuoi sposare?|دوستت دارم. با من ازدواج می‌کنی؟
{Chop=chop} the onions and {fry} them in a {pan}.|Taglia le cipolle e friggile in una padella.|پیازها را خرد کن و در ماهیتابه سرخ کن.
{Mix=mix} the {flour} with the eggs and {add} some sugar.|Mescola la farina con le uova e aggiungi un po' di zucchero.|آرد را با تخم‌مرغ‌ها مخلوط کن و کمی شکر اضافه کن.
I've found all the {ingredients} for this {recipe}.|Ho trovato tutti gli ingredienti di questa ricetta.|همه مواد این دستور غذا را پیدا کرده‌ام.
Dad was {peeling=peel} the potatoes while Mum was {roasting=roast} the meat.|Papà sbucciava le patate mentre la mamma arrostiva la carne.|بابا سیب‌زمینی پوست می‌کند و مامان گوشت را کباب می‌کرد.
The bread you {baked=bake} {smells=smell} great!|Il pane che hai fatto ha un ottimo odore!|نانی که پختی بوی عالی‌ای دارد!
This soup is {spicy}, but I like the {taste}.|Questa zuppa è piccante, ma mi piace il sapore.|این سوپ تند است، ولی مزه‌اش را دوست دارم.
The {elderly} {couple} [have been;has been;are] {married} for fifty years.|La coppia di anziani è sposata da cinquant'anni.|آن زوج سالمند پنجاه سال است ازدواج کرده‌اند.
She was {hiding=hide} the {anniversary} gift when he came in.|Nascondeva il regalo di anniversario quando lui è entrato.|داشت هدیه سالگرد را قایم می‌کرد که او آمد تو.
{Fill=fill} this bottle and don't {throw} it away.|Riempi questa bottiglia e non buttarla via.|این بطری را پر کن و دور نینداز.
#r9
I don't {mind} the cold. My coat is {thick}.|Il freddo non mi dà fastidio. Il mio cappotto è spesso.|سرما اذیتم نمی‌کند. پالتویم ضخیم است.
My {best friend} is {single}, but her sister is {divorced}.|La mia migliore amica è single, ma sua sorella è divorziata.|بهترین دوستم مجرد است، ولی خواهرش طلاق گرفته است.
The {bride} and her {relatives} were dancing all evening.|La sposa e i suoi parenti hanno ballato tutta la sera.|عروس و فامیلش تمام شب می‌رقصیدند.
You should {forgive} him. He has told you the {truth}.|Dovresti perdonarlo. Ti ha detto la verità.|باید او را ببخشی. حقیقت را به تو گفته است.
Couples {argue} sometimes, but a good {relationship} needs {trust}.|Le coppie a volte litigano, ma una buona relazione ha bisogno di fiducia.|زوج‌ها گاهی دعوا می‌کنند، ولی رابطه خوب به اعتماد نیاز دارد.
They {fell in love=fall in love} in May and {got married=get married} in June.|Si sono innamorati a maggio e si sono sposati a giugno.|در ماه مه عاشق شدند و در ژوئن ازدواج کردند.
You shouldn't {complain} all the time. It's a bad {habit}.|Non dovresti lamentarti sempre. È una brutta abitudine.|نباید همیشه شکایت کنی. عادت بدی است.
Sorry to {bother} you. Could you {remind} me of your name?|Scusi se la disturbo. Può ricordarmi il suo nome?|ببخشید مزاحم می‌شوم. می‌شود اسمتان را یادم بیاورید؟
We all {get along=get along} well, and I {believe in} them.|Andiamo tutti d'accordo, e credo in loro.|همه با هم خوب کنار می‌آییم و من به آن‌ها باور دارم.
Her {voice} is beautiful. I never forget it: I have a good {memory}.|La sua voce è bellissima. Non la dimentico mai: ho una buona memoria.|صدایش زیباست. هیچ وقت فراموشش نمی‌کنم: حافظه خوبی دارم.
They're {looking forward to=look forward to} their {honeymoon}.|Non vedono l'ora della luna di miele.|بی‌صبرانه منتظر ماه عسلشان هستند.
#r10
He broke a {bone}, so I'm {looking after=look after} him.|Si è rotto un osso, quindi mi prendo cura di lui.|استخوانش شکسته، برای همین از او مراقبت می‌کنم.
If your back {hurts=hurt}, you [should;should to;shoulds] {rest}.|Se ti fa male la schiena, dovresti riposare.|اگر کمرت درد می‌کند، باید استراحت کنی.
He's {ill}, but the doctor says it's only a {virus}.|È malato, ma il dottore dice che è solo un virus.|مریض است، ولی دکتر می‌گوید فقط یک ویروس است.
Take these {pills=pill} for the {pain}. You need a {prescription}.|Prendi queste pillole per il dolore. Ti serve la ricetta.|این قرص‌ها را برای درد بخور. نسخه لازم داری.
Too much {stress} is bad for your {brain}. You have to {relax}.|Troppo stress fa male al cervello. Devi rilassarti.|استرس زیاد برای مغز بد است. باید آرام باشی.
If you {exercise} every day, you'll be {strong}.|Se fai esercizio ogni giorno, sarai forte.|اگر هر روز ورزش کنی، قوی می‌شوی.
I was very {weak} after the {operation}.|Ero molto debole dopo l'operazione.|بعد از عمل خیلی ضعیف بودم.
{Breathe=breathe} slowly. Don't {lie} to the doctor about your {weight}.|Respira lentamente. Non mentire al dottore sul tuo peso.|آرام نفس بکش. درباره وزنت به دکتر دروغ نگو.
The {ambulance} arrived ten minutes after the {accident}.|L'ambulanza è arrivata dieci minuti dopo l'incidente.|آمبولانس ده دقیقه بعد از تصادف رسید.
There was {blood} on the {bandage}, but the cut has {healed=heal} now.|C'era sangue sulla benda, ma ora il taglio è guarito.|روی باند خون بود، ولی حالا زخم خوب شده است.
My {diet} is simple: I don't eat {heavy} food in the evening.|La mia dieta è semplice: la sera non mangio cibo pesante.|رژیمم ساده است: شب غذای سنگین نمی‌خورم.
#r11
Two {employees=employee} were {injured} yesterday.|Ieri due dipendenti sono rimasti feriti.|دیروز دو کارمند زخمی شدند.
If you're {allergic} to this {medicine}, you'll {sneeze} a lot.|Se sei allergico a questa medicina, starnutirai molto.|اگر به این دارو حساسیت داشته باشی، زیاد عطسه می‌کنی.
The {treatment} is paid for by my {employer}.|La cura è pagata dal mio datore di lavoro.|هزینه درمان را کارفرمایم می‌دهد.
Is there a {cure} for this {disease}?|C'è una cura per questa malattia?|برای این بیماری درمانی هست؟
Who {takes care of=take care of} your dog when you work the night {shift}?|Chi si occupa del tuo cane quando fai il turno di notte?|وقتی شیفت شب هستی چه کسی از سگت مراقبت می‌کند؟
If the {staff} wear {thin} {uniforms=uniform}, they'll be cold.|Se il personale indossa uniformi sottili, avrà freddo.|اگر کارکنان یونیفرم نازک بپوشند، سردشان می‌شود.
He has {recovered=recover} from his {injury}, so he can work {full-time}.|Si è ripreso dall'infortunio, quindi può lavorare a tempo pieno.|از آسیب‌دیدگی‌اش خوب شده، پس می‌تواند تمام‌وقت کار کند.
My {salary} is low, and I {earn} less than the others in my {department}.|Il mio stipendio è basso e guadagno meno degli altri nel mio reparto.|حقوقم کم است و از بقیه در بخشم کمتر درآمد دارم.
A cough and a {sore throat} are common {symptoms=symptom} of this {illness}.|Tosse e mal di gola sono sintomi comuni di questa malattia.|سرفه و گلودرد علائم رایج این بیماری هستند.
I work under {pressure}, so I take a deep {breath} and start the next {task}.|Lavoro sotto pressione, quindi faccio un respiro profondo e inizio il prossimo compito.|زیر فشار کار می‌کنم، پس نفس عمیقی می‌کشم و کار بعدی را شروع می‌کنم.
#r12
This job is a great {opportunity} for her.|Questo lavoro è una grande opportunità per lei.|این کار فرصت بزرگی برای اوست.
The {candidates=candidate} were called for an {interview}.|I candidati sono stati chiamati per un colloquio.|داوطلبان برای مصاحبه فراخوانده شدند.
Have you {applied for=apply for} the {part-time} job?|Hai fatto domanda per il lavoro part-time?|برای کار پاره‌وقت درخواست داده‌ای؟
She has a {degree} in {science} and another {qualification} in {art}.|Ha una laurea in scienze e un altro titolo in arte.|مدرک علوم و یک مدرک دیگر در هنر دارد.
He {graduated=graduate} in May and found a job after his {training}.|Si è laureato a maggio e ha trovato lavoro dopo la formazione.|در ماه مه فارغ‌التحصیل شد و بعد از آموزش کار پیدا کرد.
If I {pass} the {maths} {exam}, we'll celebrate!|Se supero l'esame di matematica, festeggeremo!|اگر امتحان ریاضی را قبول شوم، جشن می‌گیریم!
{Geography=geography} was my favourite {subject} at school.|La geografia era la mia materia preferita a scuola.|جغرافی درس مورد علاقه‌ام در مدرسه بود.
My {notes} from the {lecture} [were lost;was lost;were lose] on the train.|I miei appunti della lezione sono andati persi sul treno.|جزوه‌های کلاسم در قطار گم شد.
A good {education} gives you {knowledge} and {skills=skill}.|Una buona istruzione ti dà conoscenze e competenze.|آموزش خوب به تو دانش و مهارت می‌دهد.
He's been {unemployed} for a year, but he has an {appointment} at the {university}.|È disoccupato da un anno, ma ha un appuntamento all'università.|یک سال است بیکار است، ولی در دانشگاه قرار ملاقات دارد.
It's your {duty} to keep the {certificate} and the {application} in this office.|È tuo dovere conservare il certificato e la domanda in questo ufficio.|وظیفه توست که گواهی و درخواست را در این دفتر نگه داری.
#r13
They {organised=organise} a party, but they haven't {decided=decide} the day yet.|Hanno organizzato una festa, ma non hanno ancora deciso il giorno.|مهمانی ترتیب دادند، ولی هنوز روزش را انتخاب نکرده‌اند.
I'm {developing=develop} a new idea for my company.|Sto sviluppando una nuova idea per la mia azienda.|دارم ایده تازه‌ای برای شرکتم پرورش می‌دهم.
If you {fail} once, don't worry. You'll {succeed}!|Se non ce la fai una volta, non preoccuparti. Ce la farai!|اگر یک بار شکست بخوری، نگران نباش. موفق می‌شوی!
She's a {successful} writer with a long {career}.|È una scrittrice di successo con una lunga carriera.|نویسنده موفقی با سابقه کاری طولانی است.
We've {prepared=prepare} everything, but the {result} was bad.|Abbiamo preparato tutto, ma il risultato è stato negativo.|همه چیز را آماده کرده‌ایم، ولی نتیجه بد بود.
I'll {probably} change my {plan} if it isn't {possible}.|Probabilmente cambierò il mio piano se non è possibile.|اگر ممکن نباشد، احتمالاً برنامه‌ام را عوض می‌کنم.
It was a difficult {decision}, but I'm sure I made the right {choice}.|È stata una decisione difficile, ma sono sicuro di aver fatto la scelta giusta.|تصمیم سختی بود، ولی مطمئنم انتخاب درستی کردم.
Learning an {instrument} is a {challenge}. It takes {effort}.|Imparare uno strumento è una sfida. Richiede impegno.|یاد گرفتن ساز چالش است. تلاش می‌خواهد.
He has {achieved=achieve} his {goal}: he's good at [playing;play;to play] {chess}.|Ha raggiunto il suo obiettivo: è bravo a giocare a scacchi.|به هدفش رسیده است: در شطرنج خوب است.
This job is a {chance} to {improve} your {photography}.|Questo lavoro è un'occasione per migliorare la tua fotografia.|این کار فرصتی برای بهتر کردن عکاسی توست.
Did you {manage} to finish the last {episode}?|Sei riuscito a finire l'ultimo episodio?|توانستی قسمت آخر را تمام کنی؟
#r14
He has {created=create} a beautiful garden.|Ha creato un bellissimo giardino.|باغ زیبایی درست کرده است.
I {prefer} {board games=board game} to {puzzles=puzzle}.|Preferisco i giochi da tavolo ai puzzle.|بازی رومیزی را به پازل ترجیح می‌دهم.
We want to {celebrate} the {wedding} in the garden.|Vogliamo festeggiare il matrimonio in giardino.|می‌خواهیم عروسی را در باغ جشن بگیریم.
He {collects=collect} old {cartoons=cartoon} and {documentaries=documentary}.|Colleziona vecchi cartoni e documentari.|کارتون‌ها و مستندهای قدیمی جمع می‌کند.
My mum enjoys {gardening}, and I enjoy doing {yoga}.|A mia mamma piace il giardinaggio e a me piace fare yoga.|مامانم از باغبانی لذت می‌برد و من از یوگا.
Do you want to {join} us? We're going {hiking}, not {sailing}.|Vuoi unirti a noi? Andiamo a fare un'escursione, non in barca a vela.|می‌خواهی با ما بیایی؟ به کوهپیمایی می‌رویم، نه قایقرانی.
She {dreams=dream} of [creating;create;to create] a {popular} {series}.|Sogna di creare una serie popolare.|رؤیایش ساختن یک سریال محبوب است.
They {invited=invite} me to the {event}, but I decided not to {attend}.|Mi hanno invitato all'evento, ma ho deciso di non partecipare.|به مراسم دعوتم کردند، ولی تصمیم گرفتم شرکت نکنم.
You have to {practise} a lot to win a {competition}.|Devi esercitarti molto per vincere una gara.|برای بردن مسابقه باید زیاد تمرین کنی.
I can't {imagine} that song without its {lyrics}.|Non riesco a immaginare quella canzone senza le parole.|نمی‌توانم آن آهنگ را بدون متنش تصور کنم.
I've {promised=promise} to {download} the photos of my {future} house.|Ho promesso di scaricare le foto della mia futura casa.|قول داده‌ام عکس‌های خانه آینده‌ام را دانلود کنم.
#r15
The {novel} is about a boy [who;which;where] has a {secret}.|Il romanzo parla di un ragazzo che ha un segreto.|رمان درباره پسری است که رازی دارد.
The {fans=fan} love the {champion} who always tells {jokes=joke}.|I tifosi amano il campione che racconta sempre barzellette.|هواداران عاشق قهرمانی هستند که همیشه جوک می‌گوید.
He gave me a {present} which was a real {surprise}.|Mi ha fatto un regalo che è stato una vera sorpresa.|هدیه‌ای به من داد که واقعاً غافلگیرکننده بود.
She wrote the {poem} that won the {competition}.|Ha scritto la poesia che ha vinto la gara.|شعری را نوشت که مسابقه را برد.
There's an {exhibition} at the {gallery} that I'd like to see.|C'è una mostra alla galleria che vorrei vedere.|در گالری نمایشگاهی هست که دوست دارم ببینم.
The {referee} who stopped the game made a {mistake}.|L'arbitro che ha fermato la partita ha fatto un errore.|داوری که بازی را متوقف کرد اشتباه کرد.
We were {lucky}: the {coach} knew the {score}.|Siamo stati fortunati: l'allenatore sapeva il punteggio.|خوش‌شانس بودیم: مربی امتیاز را می‌دانست.
I like a {comedy} that is full of {fun}.|Mi piace una commedia piena di divertimento.|کمدی‌ای را دوست دارم که پر از شادی باشد.
Good {luck}! Go on {stage} and {repeat} the words you know.|Buona fortuna! Sali sul palco e ripeti le parole che sai.|موفق باشی! روی صحنه برو و کلماتی را که بلدی تکرار کن.
He {designed=design} a machine that {solves=solve} this problem.|Ha progettato una macchina che risolve questo problema.|دستگاهی طراحی کرد که این مشکل را حل می‌کند.
#r16
The {government} wants a {law} that {protects=protect} {nature}.|Il governo vuole una legge che protegge la natura.|دولت قانونی می‌خواهد که از طبیعت محافظت کند.
I {realised=realise} that the {information} wasn't {correct}.|Mi sono reso conto che le informazioni non erano corrette.|فهمیدم که اطلاعات درست نبود.
She {figured out=figure out} a way to {avoid} the {traffic}.|Ha trovato un modo per evitare il traffico.|راهی پیدا کرد تا از ترافیک دوری کند.
They {warned=warn} us, but we didn't {follow} the {rules=rule}.|Ci hanno avvertiti, ma non abbiamo seguito le regole.|به ما هشدار دادند، ولی قوانین را رعایت نکردیم.
You don't {deserve} this. Don't {give up}!|Non ti meriti questo. Non arrenderti!|حقت این نیست. تسلیم نشو!
We {accepted=accept} the house because it was in good {condition}.|Abbiamo accettato la casa perché era in buone condizioni.|خانه را قبول کردیم چون وضعیت خوبی داشت.
I've {received=receive} {permission} to use the {equipment}.|Ho ricevuto il permesso di usare l'attrezzatura.|اجازه استفاده از تجهیزات را گرفته‌ام.
He's good at {dealing with=deal with} {trouble}.|È bravo a gestire i problemi.|در کنار آمدن با دردسر خوب است.
I've {searched=search} for hotels which {include} breakfast in the price.|Ho cercato hotel che includono la colazione nel prezzo.|دنبال هتل‌هایی گشته‌ام که صبحانه هم در قیمتشان هست.
She {pretended=pretend} to be {careful}, but she {destroyed=destroy} my bike.|Fingeva di essere prudente, ma ha distrutto la mia bici.|وانمود می‌کرد مراقب است، ولی دوچرخه‌ام را نابود کرد.
#r17
I {suggest} {discussing=discuss} it before the {final} exam.|Propongo di discuterne prima dell'esame finale.|پیشنهاد می‌کنم قبل از امتحان نهایی درباره‌اش حرف بزنیم.
Can you {describe} the {difference} between these two words?|Puoi descrivere la differenza tra queste due parole?|می‌توانی تفاوت این دو کلمه را توضیح دهی؟
They might {reach} the {public} beach before dark.|Potrebbero raggiungere la spiaggia pubblica prima che faccia buio.|شاید قبل از تاریکی به ساحل عمومی برسند.
He {turned down=turn down} the job for a {simple} {reason}: the pay.|Ha rifiutato il lavoro per un motivo semplice: la paga.|به یک دلیل ساده کار را رد کرد: حقوق.
The two islands are {connected=connect} by a {modern} bridge.|Le due isole sono collegate da un ponte moderno.|دو جزیره با یک پل مدرن به هم وصل شده‌اند.
We had a long {conversation}, but I didn't {convince} him.|Abbiamo fatto una lunga conversazione, ma non l'ho convinto.|گفت‌وگوی طولانی داشتیم، ولی قانعش نکردم.
The new rule might {prevent} accidents and {increase} {safety}.|La nuova regola potrebbe prevenire gli incidenti e aumentare la sicurezza.|قانون جدید شاید جلوی تصادف‌ها را بگیرد و ایمنی را بیشتر کند.
That umbrella {belongs=belong} to Leo. I {discovered=discover} his name inside.|Quell'ombrello appartiene a Leo. Ho scoperto il suo nome dentro.|آن چتر مال لئو است. اسمش را داخلش پیدا کردم.
They don't {allow} dogs, but they might {recommend} another hotel.|Non ammettono cani, ma potrebbero consigliare un altro hotel.|سگ راه نمی‌دهند، ولی شاید هتل دیگری پیشنهاد کنند.
{Guess=guess} who {appeared=appear} in this {situation}? My boss!|Indovina chi è apparso in questa situazione? Il mio capo!|حدس بزن در این موقعیت چه کسی پیدایش شد؟ رئیسم!
#r18
They {advertise} this phone everywhere, but it isn't {necessary}.|Pubblicizzano questo telefono dappertutto, ma non è necessario.|این گوشی را همه جا تبلیغ می‌کنند، ولی لازم نیست.
Take the stairs {instead}. It's good {especially} for your heart.|Prendi le scale, invece. Fa bene specialmente al cuore.|به جایش از پله برو. مخصوصاً برای قلب خوب است.
I've {recently} met a man who lives {alone} on an island.|Di recente ho conosciuto un uomo che vive da solo su un'isola.|به‌تازگی با مردی آشنا شدم که تنها در یک جزیره زندگی می‌کند.
{Although=although} she has {basic} English, she might {reply} to your email.|Anche se ha un inglese di base, potrebbe rispondere alla tua email.|با اینکه انگلیسی‌اش پایه است، شاید به ایمیلت جواب بدهد.
That's {exactly} the {special} gift I wanted.|È esattamente il regalo speciale che volevo.|دقیقاً همان هدیه ویژه‌ای است که می‌خواستم.
The weather is {quite} {normal} for April.|Il tempo è piuttosto normale per aprile.|هوا برای آوریل نسبتاً عادی است.
Your idea is {similar} to mine. Let's {compare} them.|La tua idea è simile alla mia. Confrontiamole.|ایده تو شبیه مال من است. بیا مقایسه‌شان کنیم.
He was {aware} of the risks, but he {continued=continue} to climb.|Era consapevole dei rischi, ma ha continuato a scalare.|از خطرها آگاه بود، ولی به بالا رفتن ادامه داد.
The {average} pool isn't very {deep}.|La piscina media non è molto profonda.|استخر معمولی خیلی عمیق نیست.
It was the {worst} day of my week, but {eventually} I solved everything.|È stato il giorno peggiore della settimana, ma alla fine ho risolto tutto.|بدترین روز هفته‌ام بود، ولی در نهایت همه چیز را حل کردم.
They've {announced=announce} a {perfect} plan to save {energy}.|Hanno annunciato un piano perfetto per risparmiare energia.|برنامه‌ای عالی برای صرفه‌جویی در انرژی اعلام کرده‌اند.
#r19
The app isn't ready {yet}. What does this message {mean}?|L'app non è ancora pronta. Cosa significa questo messaggio?|برنامه هنوز آماده نیست. این پیام یعنی چه؟
This photo is {worse} than the old one.|Questa foto è peggiore di quella vecchia.|این عکس از عکس قدیمی بدتر است.
My {smartphone} is old and the {screen} is broken.|Il mio smartphone è vecchio e lo schermo è rotto.|گوشی‌ام قدیمی است و صفحه‌اش شکسته.
If you don't {update} the {app}, it might stop working.|Se non aggiorni l'app, potrebbe smettere di funzionare.|اگر برنامه را به‌روز نکنی، شاید دیگر کار نکند.
I forgot the {password} of my {laptop}.|Ho dimenticato la password del mio portatile.|رمز لپ‌تاپم را فراموش کردم.
The {battery} is low. Have you seen my {charger}?|La batteria è scarica. Hai visto il mio caricabatterie?|باتری کم است. شارژرم را ندیده‌ای؟
Open the {link} and {click} on your name.|Apri il link e clicca sul tuo nome.|لینک را باز کن و روی اسمت کلیک کن.
He {printed=print} the {file} in the office where he works.|Ha stampato il file nell'ufficio dove lavora.|فایل را در دفتری که کار می‌کند چاپ کرد.
Don't {upload} that {selfie}! {Delete=delete} it, please.|Non caricare quel selfie! Cancellalo, per favore.|آن سلفی را آپلود نکن! لطفاً پاکش کن.
Is the {wifi} slow, or is my {tablet} too old?|Il wi-fi è lento, o il mio tablet è troppo vecchio?|وای‌فای کند است یا تبلتم خیلی قدیمی است؟
I've {installed=install} a new {keyboard} and a {printer}.|Ho installato una tastiera nuova e una stampante.|یک صفحه‌کلید جدید و یک چاپگر نصب کرده‌ام.
She turned off the {notifications=notification} from {social media}.|Ha disattivato le notifiche dei social.|اعلان‌های شبکه‌های اجتماعی را خاموش کرد.
Put the photos in a {folder}. The {background} is {rather} dark.|Metti le foto in una cartella. Lo sfondo è piuttosto scuro.|عکس‌ها را در یک پوشه بگذار. پس‌زمینه کمی تاریک است.
#r20
{Pollution=pollution} is bad for the {environment} and the {climate}.|L'inquinamento fa male all'ambiente e al clima.|آلودگی برای محیط زیست و آب و هوا بد است.
We {recycle} {plastic} and paper at school.|A scuola ricicliamo plastica e carta.|در مدرسه پلاستیک و کاغذ بازیافت می‌کنیم.
The {volunteers=volunteer} picked up the {rubbish} on the beach.|I volontari hanno raccolto la spazzatura sulla spiaggia.|داوطلبان زباله‌های ساحل را جمع کردند.
The {thief} spent five years in {prison}.|Il ladro ha passato cinque anni in prigione.|دزد پنج سال در زندان بود.
This {charity} gives food to {homeless} people.|Questa associazione dà da mangiare ai senzatetto.|این خیریه به بی‌خانمان‌ها غذا می‌دهد.
Many houses were destroyed by the {earthquake} and the {flood}.|Molte case sono state distrutte dal terremoto e dall'alluvione.|خانه‌های زیادی در زلزله و سیل ویران شدند.
Every {citizen} should {vote} in the next {election}.|Ogni cittadino dovrebbe votare alle prossime elezioni.|هر شهروند باید در انتخابات بعدی رأی بدهد.
{Solar=solar} energy might stop {global warming}.|L'energia solare potrebbe fermare il riscaldamento globale.|شاید انرژی خورشیدی گرمایش زمین را متوقف کند.
The {tax} helped to reduce {crime} and {poverty}.|La tassa ha aiutato a ridurre la criminalità e la povertà.|آن مالیات به کم شدن جرم و فقر کمک کرد.
The {population} of {endangered} animals has {decreased=decrease}.|La popolazione degli animali in via d'estinzione è diminuita.|جمعیت حیوانات در خطر انقراض کمتر شده است.
{Wildlife=wildlife} is {common} in this {area}.|La fauna selvatica è comune in questa zona.|حیات وحش در این منطقه فراوان است.
`;
const CONTEXT = {};
{ let id = ''; CONTEXT_SRC.trim().split('\n').forEach(l => {
  if (l[0] === '#') { id = l.slice(1); CONTEXT[id] = []; return; }
  const f = l.split('|'), ws = f[0].match(/\{[^{}]*\}/g) || [];
  ws.forEach((w, i) => { let k = -1; // più parole nella stessa frase = una domanda possibile per ognuna
    CONTEXT[id].push({ en: f[0].replace(/\{[^{}]*\}/g, x => ++k === i ? x : x.slice(1, -1).split('=')[0]), it: f[1], fa: f[2], src: f[0], head: w.slice(1, -1).split('=').pop() }); });
}); }
