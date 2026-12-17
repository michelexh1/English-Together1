// English Together – il percorso: livelli divisi in unità, ogni riga è una lezione, in ordine di apprendimento
// @n = livello (0 = A1) · U|icona|titolo italiano|titolo farsi · W|parole (separate da virgola) · P|frasi (separate da ;) · G|id della grammatica
// X|id = «Metti insieme»: frasi di practice.js che uniscono la regola appena spiegata, le parole già viste e le domande
// V|id = mini-verifica di fine unità · Z|id = riepilogo delle ultime 3 unità (domande *id di practice.js + tutto il resto)
// struttura di un'unità (per ora A1 e A2): parole, una regola sola, esercizi, altre parole, regola, esercizi, lettura, mini-verifica
// regole: prima le parole che servono, poi la grammatica che le usa, poi le frasi dell'argomento.
// Nessuna frase, lettura, dialogo o storia può usare una regola spiegata più avanti: lo verifica controlli/ordine.js
const CURRICULUM_SRC = `
@0
U|👋|Saluti e cortesia|سلام و ادب
W|hello,goodbye,please,thank you,sorry,yes,no,excuse me,welcome,OK
W|hi,bye,thanks,Mr,Mrs
W|I,you,he,she,it,we,they,be
W|good,bad,nice,great,fine,beautiful,happy,sad,hot,cold
G|be
X|be
P|Hi, how are you?;I'm fine, thank you. And you?;Good morning!;Good night!;Have a nice day!;Nice to meet you.;See you later!
V|saluti
U|🧑|Le persone|آدم‌ها
W|man,woman,boy,girl,people,baby,person,lady,kid
G|be_neg
X|be_neg
G|be_q
X|be_q
R|r_hello
V|persone
U|👜|Di chi è?|مال کیست؟
W|box,clock,pen,paper,desk,bottle,key,bag,phone,glasses
W|my,your,his,her,our,this,that,these,those,its,their,whose
G|poss
X|poss
V|poss
Z|z1
U|🙋|Io, tu e gli altri|من، تو و دیگران
W|name,teacher,student,friend,boyfriend,girlfriend
W|Italy,Italian,Iran,Persian,France,French,Spain,Spanish
W|England,English,Germany,German,America,American,China,Chinese
X|who
V|altri
U|❓|Fare domande|سؤال کردن
W|what,who,where,when,why,how,which,how much,how many,how old,age,birthday
G|qbe
P|What's your name?;My name is Anna.;Where are you from?;I'm from Italy.;I'm from Iran.
X|qbe
R|r_whose
V|domande
U|🔢|I numeri|عددها
W|zero,one,two,three,four,five,six,seven,eight,nine,ten
W|eleven,twelve,thirteen,fourteen,fifteen,sixteen,seventeen,eighteen,nineteen,twenty
W|thirty,forty,fifty,sixty,seventy,eighty,ninety,hundred,thousand,million
W|number,first,second,third,half
P|Where is the restroom?;How much is it?;How old are you?;I'm twenty-eight years old.
X|num
R|r_me
R|r_numbers
V|numeri
Z|z2
U|🌅|Cosa fai ogni giorno|هر روز چه کار می‌کنی
W|go,come,eat,drink,sleep,work,study,live,like,love
G|ps
X|ps
W|want,need,get up,wake up,go to bed,take a shower,brush your teeth,go out,come back
G|ps_neg
X|ps_neg
G|ps_q
X|ps_q
V|giorno
U|⏰|Che ore sono?|ساعت چند است؟
W|now,time,hour,minute,o'clock,quarter
P|What time is it?;It's ten o'clock.;I work in an office.;I live in Rome.
W|get dressed,have breakfast,go to work,come home,do homework,watch TV,go shopping
G|qw
X|qw
P|What does this mean?;How do you say this in English?;Do you speak English?;I speak a little English.;I don't understand.
G|cf_be
D|meet
R|r_questions
V|ore
U|👨‍👩‍👧|La famiglia|خانواده
W|family,parents,mother,father,brother,sister,husband,wife,child,children,son,daughter
G|have
X|have
W|have,grandmother,grandfather,uncle,aunt,cousin
W|mum,dad,grandparents,grandchild,nephew,niece,pet
G|have_q
X|have_q
P|I have two brothers.;We have a big family.;I miss my family.;I love you.
R|r_family
V|famiglia
Z|z3
U|🎨|Colori e oggetti|رنگ‌ها و وسایل
W|red,blue,green,yellow,black,white,brown,pink,orange,gray,color
G|plural
W|purple,silver,umbrella,wallet,camera,letter,card,toy,ball,pencil,notebook
X|plural
R|r_objects
V|colori
U|🤝|Fare cose insieme|کارهایی با هم
W|read,write,speak,listen,dance,sing,play
G|imper
X|imper
W|run,cook,spell,count,draw,jump,cut,show
G|obj
X|obj
P|I like music.;I don't like coffee.;Let's go!;Wait a minute.
R|r_day
V|insieme
U|🏠|La casa|خانه
W|house,home,flat,room,kitchen,bedroom,bathroom,garden,door,window,floor,wall
G|there
X|there
W|table,chair,bed,sofa,lamp,television,shower,toilet,stairs,there is,there are
G|there_q
X|there_q
V|casa
Z|z4
U|📍|Dove sono le cose|وسایل کجا هستند
W|in,on,under,next to,behind,in front of,between,at
G|prep
W|living room,oven,cupboard,mirror,armchair,balcony,roof,garage,towel,pillow,above,opposite
X|prep
R|r_house
V|dove
U|📅|Il calendario|تقویم
W|Monday,Tuesday,Wednesday,Thursday,Friday,Saturday,Sunday,today,tomorrow,weekend,week
W|January,February,March,April,May,June,July,August,September,October,November,December
W|morning,afternoon,evening,night,calendar,Christmas,New Year,season
G|time
P|What day is it today?;Today is Monday.;Happy birthday!
W|spring,summer,fall,winter,month,year,date,day
X|time
R|r_calendar
V|calendario
U|💪|Cosa sai fare|چه کارهایی بلدی
W|can,swim,ride,climb,paint,ski,play the guitar,play football
G|can
X|can
G|can_q
X|can_q
R|r_can
V|sai
Z|z5
U|🍎|Mangiare e bere|خوردن و نوشیدن
W|food,water,bread,milk,coffee,tea,juice,wine,beer,sugar,salt
W|meat,fish,chicken,rice,egg,cheese,butter,pasta,pizza,soup,salad,sandwich
G|would
X|would
D|cafe
V|cibo
U|🍽️|A tavola|سر میز غذا
W|breakfast,lunch,dinner,fork,knife,spoon,glass,cup,plate,kilo
W|fruit,apple,banana,vegetables,tomato,potato,cake,ice cream,chocolate
P|I'm hungry.;I'm cold.;I would like a coffee, please.;Dinner's ready!;What do you want for dinner?
W|lemon,strawberry,grapes,pear,onion,carrot,garlic
W|pepper,oil,yoghurt,honey,biscuit,sweets,sauce
X|table
R|r_food
V|tavola
U|🧍|Il corpo e l'aspetto|بدن و ظاهر
W|body,head,face,eye,nose,mouth,ear,tooth,hair,arm,hand,finger
W|leg,foot,back,big,small,tall,short,long,old,young,new,fat
W|neck,shoulder,knee,stomach,heart,skin,beard,blonde,curly,cute
X|body
R|r_body
V|corpo
Z|z6
U|👕|Vestiti e tempo|لباس و هوا
W|clothes,shirt,T-shirt,pants,jeans,skirt,dress,jacket,coat,hat,socks,shoes
W|weather,sunny,cloudy,rainy,windy,wet,dry
W|jumper,shorts,boots,scarf,gloves,belt,tie
W|pyjamas,sunglasses,cool,foggy,storm,cloud,temperature
X|dress
R|r_clothes
V|vestiti
U|🏙️|In città|در شهر
W|street,square,supermarket,restaurant,pharmacy,museum,church,library,movie theater,park,bank,school
W|car,bus,train,station,from,to,and
P|Can you speak slowly, please?;Can you help me, please?;Excuse me, where is the bus stop?
W|post office,police station,bakery,bookshop,cafe,zoo,swimming pool,gym
W|bus stop,taxi,underground,car park,traffic lights,corner,building
X|town
R|r_town
V|citta
U|🐾|Gli animali|حیوانات
W|dog,cat,animal,bird,horse,cow,mouse,rabbit
W|sheep,pig,duck,lion,tiger,elephant,monkey,bear,snake,spider,bee,butterfly
X|zoo
R|r_animals
V|animali
Z|z7

@1
U|🙂|Come ti senti|چه حسی داری
W|hungry,thirsty,tired,bored,worried,angry,busy,ready
W|always,usually,often,sometimes,never,normally
G|freq
X|freq
W|sick,healthy,headache,toothache,cough,flu,fever
W|relaxed,glad,sleepy,stressed,unhappy,upset,free
P|No worries.;Long time no see!;Have a good one!
R|r_mood
V|senti
U|🔁|Quanto spesso|چند وقت یک بار
W|every,once,twice,ever,early,late,again,still
W|but,because,so,or,maybe
G|howoften
X|howoften
W|do the shopping,make the bed,clean the house,wash,iron,feed,water the plants,walk,drive,call
R|r_often
R|r_actions
V|spesso
U|⏳|Cosa succede adesso|الان چه خبر است
W|wear,carry,hold,sit,stand,wait,look for,at the moment
G|pc
X|pc
W|put,put on,turn on,turn off,open the window,close,use,stay
G|pc_neg
X|pc_neg
R|r_feel
V|adesso
Z|z8
U|🆚|Adesso o di solito?|الان یا معمولاً؟
W|help,find,knock,push,pull,lock,pick up,hurry
G|pc_q
X|pc_q
P|I'm doing great, thanks.;How's it going?;I'm starving!;I'm on my way.;Can you give me a hand?;It's my turn.
W|already,almost,just,only
G|cf_pc
X|cf_pc
R|r_now
V|solito
U|🍽️|Al ristorante|در رستوران
W|waiter,waitress,meal,menu,dessert,dish,bowl,slice
G|some
X|some
W|delicious,tasty,sweet,salty,sour,fried,vegetarian
P|A table for two, please.;Can I see the menu, please?;Could we have the menu, please?;What do you recommend?;What would you recommend?;I'm vegetarian.
P|I'm allergic to nuts.;Could we have some water?;Could I have some more water?;Is this dish spicy?;This is delicious!;To go, please.;Can I have it to go?
S|cafe
V|ristorante
U|🛍️|Spesa e soldi|خرید و پول
W|sell,buy,shop,market,money,price,cost,cheap,size
W|many,much,a lot of,few,little,enough
G|much
X|much
W|pay,bill,change,cash,coin,credit card,euro,dollar
W|discount,sale,receipt,queue
P|Can we have the check, please?;Can we pay separately?;We'd like to split the check.;Is service included?;Can I pay by card?;Keep the change.
R|r_market
V|spesa
Z|z9
U|🕰️|Dov'eri ieri?|دیروز کجا بودی؟
W|last,yesterday,ago,full,empty,book,book a table
G|was
X|was
W|game,party,movie,concert,festival,theatre,match
G|was_q
X|was_q
D|rest
V|ieri
U|📜|Che cosa è successo|چه اتفاقی افتاد
W|finish,start,stop,move,arrive,happen,talk,ask,answer
G|past
X|past
W|look,watch,try,laugh,cry,smile,kiss,hate,hope
P|This isn't what I ordered.;It was delicious, thank you.;How was your day?
R|r_party
V|successo
U|📖|Raccontare|تعریف کردن
W|meet,leave,take,give,get,make,do,bring
G|past_irr
X|past_irr
W|hear,see,say,tell,think,know,feel,forget,send
R|r_restaurant
R|r_shopping
V|raccontare
Z|z10
U|✈️|In viaggio|در سفر
W|travel,fly,plane,flight,airport,passport,suitcase,hotel
G|past_neg
X|past_neg
W|tourist,guide,map,island,beach,sea,boat,ship
P|I didn't sleep well last night.;I forgot my keys at home.;I'm running a bit late.
S|hotel
D|airport
V|viaggio
U|🏔️|Città e natura|شهر و طبیعت
W|town,city,village,country,mountain,river,lake,hill
G|past_q
X|past_q
W|forest,field,desert,bridge,road
R|r_travel
V|natura
U|🔗|Prima, dopo, quando|قبل، بعد، وقتی
W|before,after,during,until,while,then
G|when
X|when
W|become,begin,build,catch,grow,let,steal,fight
R|r_child
V|quando
Z|z11
U|🗺️|Muoversi in città|رفت‌وآمد در شهر
W|left,right,straight,near,far,here,there
W|across,along,through,around,with,without,together
G|move
X|move
W|inside,outside,upstairs,north,south,east,west
W|bike,motorbike,petrol station,seat,ticket,hospital,office
X|trip
S|directions
V|strade
U|🎯|I tuoi progetti|برنامه‌های تو
W|soon,later,next,tonight,the day after tomorrow
G|goingto
X|goingto
W|learn,teach,choose,abroad,vacation,place
G|goingto_q
X|goingto_q
P|I'm going to have a shower.;Who's going to do the dishes?;Let's stay in tonight.
R|r_past
V|progetti
U|☁️|Il meteo|هوا
W|weather forecast,rain,snow,sun,wind,sky
G|whatlike
X|whatlike
W|lightning,thunder,rainbow,freezing,fog,warm
X|sky
R|r_weather
V|meteo
Z|z12
U|⚖️|Confrontare|مقایسه کردن
W|fast,slow,rich,poor,large,high,low,quiet,noisy
G|comp
X|comp
W|easy,hard,difficult,important,different,same,dangerous,safe,better
G|comp_more
X|comp_more
R|r_two
V|confronti
U|🏆|Il migliore|بهترین
W|best,favorite,lovely,fantastic,excellent,horrible,awful,ugly
G|sup
X|sup
W|huge,tiny,wide,narrow,soft,loud,bright,round
R|r_compare
V|migliore
U|🎚️|Troppo o abbastanza|زیادی یا کافی
W|too,very,really,also,clean,dirty,fresh,quick
G|too
X|too
W|clever,stupid,wrong,sure,open,closed
P|Make yourself at home.;It's freezing in here.;Turn the music down, please.;My brother is older than me.
R|r_flat
V|troppo
Z|z13
U|💬|Parlare e capirsi|حرف زدن و فهمیدن
W|if,about,language,word
G|links
X|links
W|understand,remember,explain,believe,agree
W|shout,whisper,chat,email,address,accent,sentence
W|meaning,dictionary,lesson,class,test,course
P|Sorry, I didn't catch that.;Could you say that again?;What do you mean?;I'm not sure.;That makes sense.;Let me think about it.;It's up to you.;Never mind.
R|r_talk
V|parlare
U|💼|Il lavoro|کار
W|job,company,factory,boss,manager,meeting,computer
G|will
X|will
W|doctor,nurse,dentist,engineer,lawyer,mechanic
W|farmer,pilot,driver,writer,police officer,shop assistant
P|What do you do for a living?;What time do you finish work?;I'll be right back.;I'll cook tonight.;I'll have the chicken, please.
R|r_job
V|lavoro
U|⚽|Sport e tempo libero|ورزش و اوقات فراغت
W|sport,tennis,basketball,hobby,team,player,win
G|will_q
X|will_q
W|cycling,fishing,camping
R|r_team
V|sport
Z|z14
U|📰|Notizie, musica e internet|خبر، موسیقی و اینترنت
W|newspaper,magazine,programme,video,internet,website,online,message,picture
G|future
X|future
W|music,song,singer,band,actor,actress,artist
P|What are you doing this weekend?;My parents are coming to visit.;I'm looking forward to it.
R|r_plans
V|media
U|🙋|Tutti, qualcuno, niente|همه، کسی، هیچ چیز
W|everyone,someone,nobody,everything,something,nothing
G|someone
X|someone
W|question,problem,thing,gift
P|Can you take out the trash?;The washing machine is broken.;Can you turn on the heating?;Do you need anything from the shop?
R|r_lost
V|tutti
U|🎓|Ieri, oggi e domani|دیروز، امروز و فردا
W|life,world,way,idea,story
G|times
X|times
R|r_letter
V|tempi
Z|z15

@2
U|✈️|Viaggi ed esperienze|سفر و تجربه‌ها
W|journey,trip,visit,explore,foreign,traffic,crowded,available,arrange,return,guest
W|ancient,famous,history,culture,nature,climate,environment,area,direction,experience
W|accommodation,backpack,booking,border,capital,coast,countryside,departure,arrival,destination
W|hostel,landscape,luggage,monument,castle,palace,souvenir,sightseeing,tour,valley
W|waterfall,sunset,check in,check out,land,customs,visa,currency
G|pp
X|pp
G|forsince
X|forsince
P|Where is the nearest station?;How do I get to the city center?;Is there a bus to the city center?;What's the best way to get to the airport?;How long does it take to get there?;Is it within walking distance?;Where can I buy a ticket?;How much is a ticket to London?
P|I'd like to check in, please.;I have a reservation under the name Rossi.;What time is check-out?;We'd like to check out, please.;Is breakfast included?;The room is too noisy.;I'm here on vacation.;Could you take a photo of us?
P|I've lost my luggage.;I've lost my passport.;Have you seen my phone?;We've run out of milk.;Can you recommend a good place to eat?;Can you recommend a good restaurant nearby?
D|hotel
R|r_trip
U|🛍️|Fare acquisti|خرید کردن
W|expensive,afford,spend,save,worth,amount,customer,offer,order,fit
W|fashion,quality,tip,waste,rent,borrow,lend,own,run out of,useful,useless
W|brand,cashier,delivery,fitting room,label,refund,second-hand,shopping centre,try on,wrap,purchase
P|I'm just looking, thanks.;Do you have this in a smaller size?;Do you have it in another color?;Can I try it on?;Where are the fitting rooms?;It doesn't fit me.;Is it on sale?
P|How much does this cost?;It's too expensive for me.;Do you take cards?;Could I get a receipt?;I'd like to return this.;Can I get a refund?
S|shop
R|r_buy
U|😊|Emozioni e carattere|احساسات و شخصیت
W|emotion,feeling,mood,fear,proud,nervous,anxious,embarrassed,disappointed,frightened,scared
W|surprised,excited,pleased,grateful,jealous,lonely,calm,cheerful,confident,brave,shy
W|attractive,honest,polite,rude,generous,friendly,kind,lazy,patient,serious,silly,funny,personality
W|annoying,boring,exciting,frightening,interesting,interested,weird,strange,terrible,wonderful,tired of,behave
W|ambitious,arrogant,creative,easy-going,energetic,helpful,moody,selfish,sociable
W|talkative,delighted,furious,terrified,thrilled,ashamed,annoyed,hopeful
G|rel
X|rel
R|r_people
U|🏥|La salute|سلامتی
W|disease,ill,pain,hurt,injured,medicine,accident,breath,brain,exercise
W|weight,stress,pressure,rest,relax,take care of,look after,heavy,thick,thin,strong,weak
W|ambulance,bandage,blood,bone,cure,diet,heal,illness,injury,operation
W|pill,prescription,recover,sneeze,sore throat,symptom,treatment,virus,allergic,breathe
G|modals
X|modals
G|cond1
X|cond1
P|I don't feel well.;I don't feel very well.;I need to see a doctor.;It hurts here.;I've got a headache.;I have a terrible headache.;I think I've got a cold.;I've hurt my ankle.
P|Do I need a prescription?;Where is the nearest pharmacy?;Get well soon!;Help!;Call an ambulance!;Someone stole my wallet.
S|doctor
D|doctor
R|r_health
U|🎬|Tempo libero e passioni|اوقات فراغت و علاقه‌ها
W|fun,joke,celebrate,event,competition,wedding,invite,join,attend,practice
W|dream,imagine,prefer,popular,download,design,create,secret,surprise,present,luck,lucky
W|board game,chess,collect,documentary,episode,exhibition,gallery,gardening,hiking
W|instrument,lyrics,photography,puzzle,sailing,series,stage,score,champion
W|coach,fan,referee,yoga,novel,poem,comedy,cartoon
G|gerinf
X|gerinf
P|Do you feel like going to the movies?;What kind of music do you like?;What do you do in your free time?;I'm really into photography.;I'm not a big fan of horror movies.;I've always wanted to learn to dance.;I go to the gym three times a week.;Have you seen the new series?
P|Let's go for a walk.;Let's have a picnic in the park.;Let's watch something funny.;Shall we play a game?;Who's coming to the party?;That was so much fun!;The concert was amazing.
R|r_free
U|💼|Studio e lavoro|درس و کار
W|career,apply for,appointment,skill,education,degree,exam,knowledge,employee,salary,earn,duty
W|goal,effort,achieve,succeed,successful,fail,manage,improve,develop,challenge,opportunity,chance
W|plan,organize,prepare,pass,result,future,decide,decision,choice,possible,probably,promise
W|application,candidate,certificate,department,employer,full-time,part-time,graduate,interview,lecture,notes,qualification
W|shift,staff,subject,task,training,uniform,unemployed,university,maths,science,geography,art
G|passive
X|passive
P|My flight has been delayed.;Our flight has been delayed.;I'd like a window seat.
R|r_work
U|🏡|Casa e relazioni|خانه و رابطه‌ها
W|apartment,comfortable,furniture,fridge,neighbor,tidy,fix,break,damage,light,dark,noise
W|recipe,smell,taste,spicy,add,fill,throw,hide,keep
W|couple,married,marry,divorced,relationship,elderly,get along,argue,complain,forgive,trust,lie,truth
W|believe in,look forward to,mind,bother,remind,memory,habit,voice
W|washing machine,dishwasher,heating,landlord,neighbourhood,downstairs,microwave,kettle,light bulb,curtain,carpet
W|shelf,drawer,anniversary,best friend,bride,honeymoon,single,partner,relatives,get married,fall in love
W|bake,boil,chop,fry,mix,peel,roast,ingredients,flour,pan
G|pastcont
X|pastcont
S|friends
R|r_home
U|🧩|Problemi e decisioni|مشکل‌ها و تصمیم‌ها
W|realize,figure out,guess,suggest,recommend,convince,describe,discuss,compare,conversation
W|announce,advertise,reply,repeat,information,reason,warn,allow,permission,prevent,avoid,protect
W|accept,turn down,give up,deal with,solve,situation,condition,rule,law,government,public,safety
W|trouble,mistake,correct,deserve,pretend,belong,follow,continue,reach,receive,search,include
W|connect,appear,discover,destroy,increase,decrease,difference,similar,common,normal,modern,basic
W|simple,necessary,average,deep,final,exactly,especially,recently,eventually,instead,although,quite
W|rather,yet,worse,worst,aware,careful,energy,equipment,background,mean,alone,special,perfect
R|r_decide
U|📱|La tecnologia|فناوری
W|battery,charger,screen,keyboard,laptop,tablet,smartphone,app,password,click,delete,upload
W|install,update,file,folder,wifi,print,printer,link,social media,selfie,notification
R|r_tech
U|🌍|Ambiente e società|محیط زیست و جامعه
W|pollution,recycle,plastic,rubbish,global warming,solar,wildlife,endangered,flood,earthquake,crime
W|thief,prison,vote,election,tax,citizen,population,poverty,charity,volunteer,homeless
R|r_world

@3
U|💼|Al lavoro|سر کار
W|commute,schedule,set up,in charge of,cancel,delay,put off,show up,straight away,immediately,urgent
W|budget,fee,charge,account,contract,employ,quit,raise,deliver,demand
W|efficient,reliable,flexible,responsible,capable,ability,expert,require,process,progress,produce,achievement
W|aim,purpose,focus,intend,manage to,attempt,work out,come up with,keep up with,take part in
W|client,conference,deal,invoice,launch,objective,presentation,profit,promotion,proposal
W|recruit,report,sales,strategy,target,workload,freelance,entrepreneur,headquarters,branch
P|I'll get back to you.;I'll get back to you by Friday.;Let's schedule a meeting.;I have a meeting at ten.;Can we reschedule the meeting?;Let's discuss it after lunch.;What's the deadline?
P|Could you send me the details?;Could you send me the file?;I'm working on it.;I'll take care of it.;That works for me.;Can we go over this again?;Sorry for the late reply.;I'm running late.
P|I'm working from home today.;I've got a job interview tomorrow.;My boss gave me a pay rise.;I need a day off.;Let's call it a day.;Let's keep in touch.
S|interview
R|r_office
U|📞|Al telefono|پشت تلفن
P|Hello, this is Marco speaking.;Could I speak to Anna, please?;Hold on a second.;I'll put you through.;Can I leave a message?;Could you speak a bit slower?
P|Sorry, you're breaking up.;The line is really bad.;Can I call you back?;Can I call you back later?;My battery is about to die.;Send me a message when you arrive.;Sorry, I missed your call.
R|r_phone
U|🕰️|Ieri e oggi|گذشته و امروز
W|used to,get used to,former,previous,originally,generation,tradition,afterwards,gradually,suddenly
W|nearly,rarely,occasionally,currently,temporary,permanent,miss,lose,disappear,drop,find out,notice,recognize
W|childhood,teenager,century,decade,ancestors,invention,nowadays,in the past,back then
G|usedto
X|usedto
G|pastperf
X|pastperf
R|r_then
U|💞|Relazioni e sentimenti|رابطه‌ها و احساسات
W|break up,cheat on,engaged,romantic,loyal,respect,admire,appreciate,count on,rely on,support,encourage
W|share,compromise,apologize,excuse,blame,fault,guilty,regret,offend,disturb,ignore,treat
W|behavior,character,attitude,mature,independent,sensitive,sensible,wise,strict,fair,impatient,patience,courage
W|afraid,fear of,amazed,amazing,shocked,confused,depressed,frustrated,exhausted,curious,determined
W|crazy,mad,mood swings,hate it when,relief,pleasure,satisfied,scary,disappointing,willing,dare,enjoy
W|affection,betray,bond,crush,envy,flirt,gossip
W|heartbroken,jealousy,make friends,upbringing,sibling,in-laws,acquaintance
R|r_love
U|🗣️|Opinioni|نظرها
W|opinion,view,belief,argument,disagree,doubt,suppose,assume,consider,expect,admit,insist,wonder
W|mention,point out,bring up,judge,predict,likely,certain,apparent,obviously,absolutely,actually,anyway,advice
W|however,otherwise,whether,even though,fortunately,unfortunately,necessarily,totally,extremely,pretty,properly,according to
W|advantage,alternative,consequence,effect,effective,positive,impression,influence,convenient,suitable,specific,various,unique,entire,brief,value
W|debate,perspective,prejudice,stereotype,pros and cons,overall,in general,surely,honestly,basically,in fact,on the other hand
G|cond2
X|cond2
P|In my opinion, it's a great idea.;What do you think about it?;I totally agree with you.;That's a good point.;You have a point.;I see your point, but I disagree.;I'm not sure about that.;It depends on the situation.
P|On the one hand it's cheap, on the other hand it's far.;I've changed my mind.;It's not worth it.;As far as I know, the shop is closed.;It makes sense.;That doesn't make any sense.
R|r_opinion
U|🆘|Problemi e soluzioni|مشکل‌ها و راه‌حل‌ها
W|issue,concern,risk,threat,emergency,escape,survive,victim,violent,harm,lack,limit
W|cope,cope with,overcome,struggle,handle,solution,get rid of,remove,replace,reduce,refuse,react
W|tough,loose,supposed to,tend to,depend on,cause,control,force,lead,involve,contain,surround
W|separate,distance,access,freedom,exchange,claim back,bargain,calculate,spare,store,tidy up,take off
W|stand for,approach,beyond,surface,private,local,community,economy,wealthy,trend
W|complaint,repair,rescue,stuck,alarm,burglar,panic,warning,flat tyre
R|r_trouble
U|📰|Notizie e racconti|خبرها و روایت‌ها
W|announcement,audience,author,entertainment,express,reveal,signal,source,sight,silence
W|translate,invent,introduce,perform,research,experiment,crowd,attract,contact,connection,contribute,gain,arrangement
W|headline,article,journalist,reporter,broadcast,the news,rumour,scandal,celebrity,politician
W|president,prime minister,campaign,survey,statistics,arrest,trial,court,murder
G|reported
X|reported
G|tags
X|tags
R|r_news

@4
U|🎯|Obiettivi e lavoro|هدف‌ها و کار
W|accomplish,commitment,deadline,demanding,pursue,resign,retire,negotiate,priority,implement,assign,assess
W|evaluate,maintain,conduct,capacity,competent,colleague,cooperate,participate,dedicate,devote,motivate,fulfill
W|ensure,guarantee,facilities,expand,promote,prospect,upcoming,outcome,feature,benefit,drawback,burden
W|debt,estimate,worthwhile,straightforward,thorough,precise,accurate,affordable,inconvenient,assistance
W|ambition,consultant,expertise,initiative,leadership,mentor,milestone,networking
W|productivity,resignation,teamwork,workforce,workplace,work-life balance,burnout
G|ppc
X|ppc
P|I've been feeling sick since yesterday.;What have you been up to?;I'm swamped with work.
G|futperf
X|futperf
D|job
R|r_goals
U|💖|Emozioni e rapporti|احساسات و رابطه‌ها
W|overwhelmed,anxiety,eager,reluctant,hesitate,awkward,miserable,desperate,enthusiastic,passionate
W|optimistic,pessimistic,exhausting,intense,unbearable,tempting,fascinating,impressive,remarkable,tremendous,brilliant
W|resent,empathy,sympathetic,sincere,genuine,modest,vulnerable,fragile,grateful for,trustworthy,look up to
W|settle down,hang out,make up,get over,run into,take for granted,embrace,spoil,reassure,sacrifice
W|devoted,heartwarming,insecure,loyalty,overjoyed,self-esteem,supportive,clingy
W|possessive,compatible,cherish,adore,long-distance,soulmate,apologetic
G|wish
X|wish
P|I'm crazy about you.;I can't stop thinking about you.;You mean the world to me.;I miss you so much.;I can't wait to see you.;You make me so happy.;I feel so lucky to have you.;You look beautiful today.
P|I'm so happy for you!;I'm proud of you.;I'm over the moon!;I've got your back.;I'll always be there for you.;That's so sweet of you.;Thank you for being so patient with me.;What would you like to do for our anniversary?
P|I'm sorry, it's my fault.;I'm sorry, it was my fault.;Sorry, I didn't mean to hurt you.;I didn't mean to upset you.;Let's talk about it.;Let's talk about it calmly.;Let's make up.;Take your time.;I'm fed up with this.
R|r_bonds
U|🗣️|Discutere e convincere|بحث کردن و قانع کردن
W|acknowledge,emphasize,claim,evidence,insight,persuade,convinced,criticize,justify,deny,confess,imply
W|indicate,reflect,summarize,conclusion,contrast,controversial,explicit,frankly,definitely,apparently,seemingly,reckon
W|moreover,thus,despite,in spite of,unless,crucial,crucially,essential,fundamental,significant,substantial,considerable
W|sufficient,relevant,appropriate,valid,vague,obvious,odd,ridiculous,cliché,bias,exaggerate,approve
W|debatable,nonetheless,nevertheless,furthermore,in addition,consequently,therefore,on the contrary
W|to some extent,reasonable,rational,biased,subjective,logical,misleading
R|r_persuade
U|⚔️|Conflitti e problemi|درگیری‌ها و مشکل‌ها
W|conflict,confront,tension,dilemma,disaster,collapse,accuse,cheat,deceive,provoke,offensive,hostile
W|aggressive,illegal,prohibit,forbid,restrict,impose,authority,boundary,rival,suspect,witness,investigate
W|innocent,severe,deprive,neglect,abandon,eliminate,tolerate,resolve,restore,address an issue,mess,rough
W|shortage,defend,commit,cautious,deliberately,distract,interrupt,concentrate,bother to,mature enough
W|bully,corruption,discrimination,dispute,inequality,injustice,racism,violence,war,peace,refugee
G|deduce
X|deduce
G|cond3
X|cond3
D|shop
R|r_conflict
U|🌱|Cambiamenti e vita|تغییرها و زندگی
W|adapt,adjust,undergo,emerge,flourish,stable,constant,consistent,widespread,diverse,identical,exception
W|circumstances,exposure,stimulate,determine,dominate,occur,inevitably,initial,unexpected,sophisticated,profound,complicated
W|enormous,wander,conscious,associate,appeal,anticipate,assure
W|adulthood,lifestyle,mortgage,motivation,routine,transition,relocate
W|emigrate,retirement,life expectancy,independence,inherit,legacy
G|causative
X|causative
R|r_change

@5
U|🧠|Carattere e modi di fare|شخصیت و رفتار
W|blunt,outspoken,stubborn,grumpy,quirky,witty,upbeat,meticulous,diligent,assertive,attentive,articulate
W|humble,impulsive,clumsy,eccentric,flaky,gullible,mischievous,outgoing,petty,savvy,self-conscious,thoughtful
W|condescending,patronizing,unwilling,keen on,wary of,prone to,brag,nag,crave,indulge,tempt,take after
W|conscientious,down-to-earth,indecisive,narrow-minded,open-minded
G|ppcont
X|ppcont
P|It's a piece of cake.;Break a leg!;It's raining cats and dogs.;I'm feeling under the weather.;Let's play it by ear.;It costs an arm and a leg.;Better late than never.;Don't beat around the bush.
R|r_character
U|😵|Emozioni forti|احساسات قوی
W|bewildered,apprehensive,frantic,fed up,nostalgic,compassion,contempt,compelled,dazzling,exhilarating,uplifting,reassuring
W|intimidating,daunting,tedious,rewarding,wholesome,vivid,abundant,mediocre,irrelevant,shallow,subtle,nuance
W|devastated,ecstatic,humiliated,petrified,resentful,restless,heartfelt
G|rather
X|rather
P|Once in a blue moon.;You hit the nail on the head.;Speak of the devil!;The ball is in your court.;I'll keep my fingers crossed.;It's not my cup of tea.;We're in the same boat.;Every cloud has a silver lining.;I'd rather not talk about it.
R|r_feelings
U|🤝|Rapporti e comunicazione|رابطه و ارتباط
W|vent,speak up,blurt out,bear with me,point of view,concede,dismiss,advocate,backlash,scrutiny,allegedly,ironically
W|fall out,drift apart,reconcile,let down,put up with,make up for,chip in,catch up,hold back,stand out,pick up on,spot on
W|backstab,confide in,get on well,open up,small talk,tactful
G|mixed
X|mixed
R|r_talking
U|🧗|Sfide e risultati|چالش‌ها و نتیجه‌ها
W|tackle,thrive,endure,setback,pitfall,obstacle,hassle,constraint,breakthrough,bounce back,backfire,trigger
W|feasible,elusive,unprecedented,cutting-edge,compelling,comprehensive,coherent,adequate,fluent,hindsight,flaw,leverage
W|acquire,allocate,alleviate,enhance,deteriorate,yield,comply with,conceal,dodge,grasp,foresee,overlook
W|rule out,sort out,look into,opt for,call off,lay off,wrap up,wind down,fend for yourself,steer clear of,emerge from,dwell on
W|on purpose,relentless,fierce,blatant,arbitrary,whereas,inspire,turn out
W|accomplishment,determination,endurance,persevere,willpower,pay off
G|inversion
X|inversion
R|r_challenge

@6
U|🎭|Carattere e atteggiamenti|شخصیت و نگرش‌ها
W|aloof,candid,complacent,nonchalant,oblivious,scrupulous,skeptical,spontaneous,tenacious,versatile,whimsical,zealous
W|adamant,affluent,ambivalent,amicable,astute,audacious,benevolent,capricious,dauntless,empathetic,erratic,fastidious
W|fickle,forthright,gregarious,ingenious,lethargic,listless,magnanimous,obstinate,ostentatious,pensive,pragmatic,prudent
W|reticent,sanguine,wistful,despondent,ebullient,elated,exasperated,indignant,resilient,frugal,eloquent,lucid
W|cynical,earnest,idealistic,temperamental,unassuming,vindictive
G|condinv
X|condinv
P|To be honest, I don't like it.;As far as I'm concerned, it's fine.;I couldn't agree more.;I see where you're coming from.;That's beside the point.;It goes without saying.
R|r_attitude
U|💬|Discorso e giudizio|گفتار و قضاوت
W|ambiguous,bluntly,convoluted,far-fetched,plausible,cogent,succinct,hackneyed,overrated,superficial,exemplary,commendable
W|impeccable,egregious,perfunctory,poignant,palpable,tangible,nebulous,quaint,mundane,intricate,cumbersome,arduous
W|on the fence,the bottom line,cringe,gloat,admonish,cajole,dissuade,mollify,vindicate,embellish,alienate,rapport,contradict,dubious,refute,verdict
G|cleft
X|cleft
G|reporting
X|reporting
P|Let's not jump to conclusions.;It's easier said than done.;On second thought, let's stay in.;I'll bear that in mind.;I'll take it with a pinch of salt.;By and large, it went well.
R|r_speech
U|🌍|Problemi, cause ed effetti|مسائل، علت‌ها و پیامدها
W|detrimental,discrepancy,exacerbate,hamper,inadvertently,inevitable,pervasive,staggering,undermine,unwind,procrastinate,lenient
W|acumen,apathy,circumvent,conundrum,debilitating,deference,deplete,diligence,disparity,ephemeral,equanimity,galvanize
W|haphazard,idiosyncrasy,imperative,incessant,innate,insatiable,jeopardize,meander
W|mitigate,myriad,paramount,precarious,serendipity,solace,trepidation,ubiquitous
W|aftermath,precipitate,ramification,repercussion,sustainable
G|participle
X|participle
R|r_causes
`;
// parole che arrivano prima della regola usata nel loro esempio: la frase di esempio compare solo dopo quella regola
const EX_AFTER = {
  qbe: 'excuse me,sad,lady,key,whose,name,what,who,where,when,why,how much,how old,age',
  be_q: 'you',
  poss: 'nice,desk,bag,phone,glasses,my,your,his,her,our,this,its,their',
  imper: 'box,go,come,eat,come back,minute,umbrella,notebook,write,dance',
  ps: 'pen,paper,drink,sleep,work,study,like,love',
  ps_q: 'which,live',
  have_q: 'how many,pet',
  time: 'go out,watch TV,go shopping,television,Monday,Wednesday,Thursday,Saturday,Sunday,January,March,May,June,July,August,September,October,December,evening',
  have: 'have breakfast,children',
  obj: 'listen,show',
  can_q: 'count,swim,ride',
  can: 'jump,can,play the guitar',
  there: 'wall',
  would: 'egg',
  freq: 'always,usually,often,sometimes,never',
  howoften: 'once,twice',
  past_irr: 'last,yesterday,ago,few,theatre',
  too: 'too',
  usedto: 'used to,get used to',
  was: 'meal,cheap',
  past_q: 'say',
  when: 'while',
  future: 'tonight,the day after tomorrow,dentist',
};
