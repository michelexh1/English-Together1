// English Together – contenuti
// Formato parole:  inglese | italiano | frase di esempio
// Formato frasi:   inglese | italiano

const LEVELS = [
  { code: 'A1',  name: 'Primi passi',     color: '#d97706' },
  { code: 'A2',  name: 'Le basi',         color: '#0e9f9a' },
  { code: 'B1',  name: 'Base solida',     color: '#22a06b' },
  { code: 'B1+', name: 'Vita quotidiana', color: '#1d7afc' },
  { code: 'B2',  name: 'Sciolto',         color: '#8f46d8' },
  { code: 'B2+', name: 'Naturale',        color: '#e2602a' },
  { code: 'C1',  name: 'Avanzato',        color: '#c9372c' },
];

const RAW_WORDS = [
// ---------------- A2 ----------------
`
already|già|I've already eaten.
almost|quasi|It's almost midnight.
enough|abbastanza|We don't have enough time.
early|presto, in anticipo|I wake up early every day.
late|tardi, in ritardo|Sorry I'm late.
busy|occupato, impegnato|I'm very busy today.
free|libero / gratis|Are you free tonight?
cheap|economico|This shirt was really cheap.
ready|pronto|Are you ready to go?
hungry|affamato|I'm so hungry!
thirsty|assetato|I'm thirsty, can I have some water?
tired|stanco|I'm tired after work.
bored|annoiato|I'm bored, let's go out.
worried|preoccupato|She looks worried.
angry|arrabbiato|Why are you angry with me?
upset|turbato, dispiaciuto|He was upset about the news.
sure|sicuro|Are you sure?
wrong|sbagliato|Sorry, wrong number.
easy|facile|This exercise is easy.
hard|difficile / duro|The test was really hard.
quiet|silenzioso, tranquillo|It's a quiet neighbourhood.
noisy|rumoroso|The street is very noisy.
lovely|delizioso, adorabile|What a lovely day!
ask|chiedere|Can I ask you a question?
answer|rispondere / risposta|Please answer the phone.
bring|portare (qui)|Can you bring some bread?
take|prendere, portare (via)|Take an umbrella with you.
carry|portare (in mano)|Can you carry this bag?
pay|pagare|Can I pay by card?
book|prenotare / libro|I want to book a table.
choose|scegliere|You can choose any colour.
forget|dimenticare|Don't forget your keys.
remember|ricordare|I can't remember his name.
hope|sperare|I hope you feel better.
wait|aspettare|Wait for me here.
try|provare|Try this cake, it's great.
learn|imparare|I want to learn English.
teach|insegnare|Can you teach me?
understand|capire|Sorry, I don't understand.
explain|spiegare|Can you explain that again?
meet|incontrare, conoscere|Let's meet at the station.
leave|partire, lasciare|What time do you leave work?
arrive|arrivare|The train will arrive at six.
get up|alzarsi|I get up at seven.
wake up|svegliarsi|I usually wake up early.
turn on|accendere|Turn on the light, please.
turn off|spegnere|Turn off your phone.
look for|cercare|I always look for my keys.
put on|indossare, mettere|Put on your coat, it's cold.
then|poi, allora|First we eat, then we go.
because|perché (risposta)|I'm late because of the traffic.
so|quindi, così|It was raining, so we stayed home.
maybe|forse|Maybe we can go tomorrow.
usually|di solito|I usually walk to work.
sometimes|a volte|Sometimes I cook dinner.
never|mai|I never drink coffee.
often|spesso|We often go to the cinema.
still|ancora (continuità)|Are you still at work?
together|insieme|Let's study together.
abroad|all'estero|She lives abroad.
bill|conto / bolletta|Can we have the bill?
change|resto / cambiare|Keep the change.
job|lavoro (impiego)|I love my new job.
holiday|vacanza|We need a holiday.
weather|tempo (meteo)|The weather is great today.
`,
// ---------------- B1 ----------------
`
achieve|raggiungere, ottenere|She worked hard to achieve her goals.
afford|permettersi|We can't afford a new car right now.
although|sebbene, anche se|Although it was raining, we went out.
annoying|fastidioso|That noise is really annoying.
apply for|fare domanda per|I want to apply for that job.
appointment|appuntamento (medico, ufficio)|I have a doctor's appointment at five.
argue|litigare, discutere|My neighbours argue every night.
available|disponibile|Is this room available tomorrow?
avoid|evitare|Try to avoid sugar after dinner.
aware|consapevole|Are you aware of the problem?
behave|comportarsi|The kids behave very well at school.
belong|appartenere|Does this bag belong to you?
borrow|prendere in prestito|Can I borrow your pen?
lend|prestare|Could you lend me ten euros?
bother|disturbare, dare fastidio|Sorry to bother you, but where is the station?
brave|coraggioso|It was brave of you to say that.
career|carriera|He wants a career in medicine.
careful|attento, prudente|Be careful, the floor is wet.
challenge|sfida|Learning a language is a big challenge.
complain|lamentarsi|Please don't complain about the weather.
confident|sicuro di sé|She feels confident before the exam.
convince|convincere|I couldn't convince him to come.
crowded|affollato|The bus was really crowded this morning.
deal with|occuparsi di, gestire|I'll deal with the problem tomorrow.
decrease|diminuire|Sales decrease every winter.
deserve|meritare|You deserve a holiday.
disappointed|deluso|I was disappointed with the film.
embarrassed|imbarazzato|I felt embarrassed when I fell.
eventually|alla fine, infine|Eventually, we found the hotel.
expensive|costoso|This restaurant is too expensive.
fail|fallire, essere bocciato|Don't worry if you fail the first time.
figure out|capire, risolvere|I can't figure out how this works.
frightened|spaventato|The child was frightened by the dog.
furniture|mobili|We bought new furniture for the living room.
get along|andare d'accordo|I get along well with my sister.
give up|arrendersi, smettere|Don't give up, you're almost there!
grateful|grato|I'm grateful for your help.
improve|migliorare|I want to improve my English.
increase|aumentare|They want to increase the price of tickets.
instead|invece|Let's stay home instead.
journey|viaggio (tragitto)|The journey took three hours.
look forward to|non vedere l'ora di|I look forward to seeing you.
look after|prendersi cura di|Can you look after my cat this weekend?
manage|riuscire, gestire|Did you manage to finish on time?
mistake|errore|Everyone makes a mistake sometimes.
neighbour|vicino di casa|Our neighbour is very friendly.
nervous|agitato, nervoso|I'm nervous about the interview.
opportunity|opportunità|This is a great opportunity for you.
own|possedere / proprio|Do you own a car?
pretend|fingere|Don't pretend you didn't hear me.
prevent|prevenire, impedire|Wash your hands to prevent illness.
proud|orgoglioso|I'm so proud of you.
realise|rendersi conto|I didn't realise it was so late.
remind|ricordare (a qualcuno)|Remind me to call my mum.
rent|affitto / affittare|The rent is due on Monday.
run out of|finire, restare senza|We often run out of milk.
save|risparmiare, salvare|I'm trying to save money.
skill|abilità, competenza|Communication is an important skill.
spend|spendere, trascorrere|We want to spend the weekend at the beach.
succeed|avere successo|If you practise, you will succeed.
suggest|suggerire|I suggest we leave early.
take care of|occuparsi di|She will take care of her grandmother.
tired of|stufo di|I'm tired of waiting.
turn down|rifiutare / abbassare|Please turn down the music.
weird|strano|That's a weird question.
worth|che vale la pena / valore|The museum is worth visiting.
yet|ancora (negativo), già (domanda)|Have you finished yet?
`,
// ---------------- B1+ ----------------
`
actually|in realtà|Actually, I prefer tea.
admit|ammettere|He didn't want to admit that he was wrong.
advice|consiglio|Can you give me some advice?
afraid|che ha paura / temo che|I'm afraid I can't come.
amazing|incredibile, fantastico|The view from the top was amazing.
anyway|comunque|Anyway, let's talk about something else.
apologise|scusarsi|You should apologise to her.
approach|avvicinarsi / approccio|We need a different approach.
assume|presumere, dare per scontato|I assume you've already eaten.
attempt|tentativo / tentare|This is my second attempt.
bargain|affare|Only ten euros? That's a bargain!
blame|incolpare|Don't blame me for your mistakes.
break up|lasciarsi (coppia)|Why did they break up?
bring up|tirare fuori un argomento / crescere|Don't bring up politics at dinner.
cancel|cancellare, annullare|We had to cancel our trip.
come up with|farsi venire in mente|Can you come up with a better idea?
commute|tragitto casa-lavoro|My commute takes an hour.
concern|preoccupazione|My main concern is the cost.
consider|considerare|Have you ever thought to consider moving abroad?
cope with|far fronte a|How do you cope with stress?
currently|attualmente|I'm currently looking for a job.
delay|ritardo / ritardare|There's a delay of twenty minutes.
efficient|efficiente|This system is very efficient.
encourage|incoraggiare|Parents should encourage their children.
enjoy|godersi, divertirsi|Enjoy your meal!
even though|anche se|Even though I was tired, I kept going.
expect|aspettarsi|I didn't expect to see you here.
fair|giusto, equo|That's not fair!
find out|scoprire|I want to find out the truth.
get rid of|sbarazzarsi di|I need to get rid of these old clothes.
handle|gestire|Can you handle this situation?
however|tuttavia|It's cheap. However, it's not very good.
in charge of|responsabile di|Who is in charge of this project?
insist|insistere|I insist, let me pay.
issue|problema, questione|We have an issue with the booking.
keep up with|stare al passo con|It's hard to keep up with the news.
likely|probabile|It's likely to rain tomorrow.
loose|largo, allentato|These trousers are too loose.
lose|perdere|Don't lose your keys again.
mention|menzionare|Did she mention the party?
miss|sentire la mancanza / perdere (treno)|I miss you so much.
otherwise|altrimenti|Hurry up, otherwise we'll be late.
overcome|superare|You can overcome your fear of flying.
point out|far notare|Let me point out a small mistake.
put off|rimandare|Stop trying to put off your homework.
reliable|affidabile|My car isn't very reliable.
rely on|contare su|You can rely on me.
require|richiedere|This job will require experience.
schedule|programma, orario|I have a busy schedule this week.
set up|organizzare, installare|Let's set up a meeting for Friday.
sensible|sensato, ragionevole|That's a sensible decision.
sensitive|sensibile|She's very sensitive to criticism.
share|condividere|Let's share a pizza.
show up|presentarsi, farsi vivo|He didn't show up to the meeting.
straight away|subito|I'll do it straight away.
struggle|faticare, lottare|I struggle to wake up early.
supposed to|dover (aspettativa)|We were supposed to meet at six.
take part in|partecipare a|I want to take part in a marathon.
tough|duro, difficile|It was a tough week.
used to|ero solito (passato)|I used to play football.
whether|se (alternativa)|I don't know whether to go or stay.
willing|disposto|Are you willing to help?
work out|risolvere / allenarsi|Everything will work out in the end.
`,
// ---------------- B2 ----------------
`
accomplish|portare a termine|We can accomplish a lot today.
acknowledge|riconoscere, ammettere|You need to acknowledge your mistake.
adjust|adattarsi, regolare|It took me a while to adjust to the new city.
apparently|a quanto pare|Apparently, the shop is closed today.
awkward|imbarazzante, scomodo|There was an awkward silence.
benefit|beneficio, vantaggio|Exercise has a real benefit for your mind.
bias|pregiudizio, parzialità|The article shows a clear bias.
burden|peso, fardello|I don't want to be a burden.
cheat|imbrogliare, tradire|Never cheat in an exam.
claim|affermare, sostenere|They claim they saw a ghost.
commitment|impegno|Marriage is a big commitment.
consistent|coerente, costante|Be consistent with your studying.
crucial|cruciale|This decision is crucial for our future.
deadline|scadenza|The deadline is next Friday.
debt|debito|They paid off all their debt.
demanding|impegnativo, esigente|My job is very demanding.
despite|nonostante|Despite the rain, we had fun.
drawback|svantaggio|The main drawback is the price.
eager|desideroso, impaziente|She's eager to start her new job.
emphasise|sottolineare, enfatizzare|I want to emphasise the importance of sleep.
ensure|assicurare, garantire|Please ensure the door is locked.
estimate|stima / stimare|Can you give me an estimate?
evidence|prova, prove|There is no evidence of that.
feature|caratteristica|This phone has a great feature for photos.
get over|superare, riprendersi da|It takes time to get over a break-up.
hang out|passare il tempo insieme|We usually hang out on Saturdays.
hesitate|esitare|Don't hesitate to call me.
in spite of|nonostante|In spite of everything, we stayed friends.
insight|intuizione, comprensione profonda|The book gave me new insight into history.
look up to|ammirare|I've always wanted to look up to my father.
make up|inventare / fare pace|They argued but decided to make up quickly.
mess|disordine, casino|Your room is a mess!
moreover|inoltre|It's cheap. Moreover, it's very good.
negotiate|negoziare, trattare|We tried to negotiate a better price.
obvious|ovvio|The answer is obvious.
outcome|risultato, esito|We're waiting for the outcome of the vote.
overwhelmed|sopraffatto|I feel overwhelmed by all this work.
persuade|persuadere|She tried to persuade me to try sushi.
pursue|perseguire, inseguire|He decided to pursue his dreams.
reluctant|riluttante|He was reluctant to leave.
resign|dimettersi|She wants to resign from her job.
rough|ruvido / difficile|I had a rough day.
run into|incontrare per caso|I didn't expect to run into an old friend.
seemingly|apparentemente|It was a seemingly simple question.
settle down|sistemarsi, mettere su famiglia|They want to settle down and have kids.
shortage|carenza|There's a shortage of doctors.
straightforward|semplice, diretto|The instructions are straightforward.
take for granted|dare per scontato|Don't take for granted the people you love.
thorough|accurato, minuzioso|The doctor did a thorough check.
thus|quindi, così|He was ill and thus couldn't come.
trustworthy|degno di fiducia|She's a trustworthy friend.
undergo|subire, sottoporsi a|He will undergo surgery next week.
unless|a meno che|I won't go unless you come with me.
vague|vago|His answer was very vague.
wander|vagare, girovagare|We love to wander around the old town.
witness|testimone / assistere a|Did anyone witness the accident?
worthwhile|utile, che vale la pena|Volunteering is a worthwhile experience.
`,
// ---------------- B2+ ----------------
`
abundant|abbondante|Fresh fruit is abundant in summer.
allegedly|presumibilmente|He allegedly stole the money.
backlash|reazione negativa|The decision caused a huge backlash.
bewildered|sconcertato|She looked bewildered by the question.
blunt|schietto, diretto|To be blunt, your idea won't work.
brag|vantarsi|He likes to brag about his car.
compelling|convincente, avvincente|She made a compelling argument.
comply with|conformarsi a, rispettare|All products must comply with the rules.
conceal|nascondere|He tried to conceal his anger.
cutting-edge|all'avanguardia|They use cutting-edge technology.
daunting|scoraggiante, intimidatorio|Moving abroad can be daunting.
dismiss|respingere, liquidare|Don't dismiss the idea so quickly.
dwell on|rimuginare su|Don't dwell on the past.
elusive|sfuggente|Success remained elusive for years.
endure|sopportare, resistere|They had to endure a long winter.
feasible|fattibile|Is this plan feasible?
fierce|feroce, accanito|There is fierce competition for the job.
flaw|difetto|Every plan has a flaw.
grasp|afferrare, comprendere|I can't grasp this concept.
grumpy|scontroso|He's always grumpy in the morning.
hindsight|senno di poi|In hindsight, I should have stayed.
ironically|ironicamente|Ironically, the fire station burned down.
keen on|appassionato di|I'm not very keen on horror films.
leverage|sfruttare / leva|We can leverage our experience.
meticulous|meticoloso|She is meticulous about details.
nuance|sfumatura|It's hard to translate every nuance.
outspoken|schietto, che dice ciò che pensa|She is outspoken about climate change.
pitfall|insidia, trappola|Avoid this common pitfall of beginners.
prone to|incline a|I'm prone to headaches.
quirky|eccentrico, originale|It's a quirky little café.
rewarding|gratificante|Teaching is a rewarding job.
scrutiny|esame attento|The plan is under scrutiny.
setback|battuta d'arresto|We had a small setback, but we're fine.
shallow|superficiale, poco profondo|The water is shallow here.
stubborn|testardo|My brother is so stubborn.
subtle|sottile, delicato|There's a subtle difference between the two.
tackle|affrontare|We need to tackle this problem now.
tedious|noioso, tedioso|Filling in forms is tedious.
thrive|prosperare|Plants thrive in this climate.
trigger|scatenare, innescare|Stress can trigger headaches.
unprecedented|senza precedenti|We live in unprecedented times.
upbeat|ottimista, allegro|She's always upbeat.
vivid|vivido|I have vivid memories of that day.
wary of|diffidente verso|Be wary of strangers online.
whereas|mentre (contrasto)|I like tea, whereas she prefers coffee.
wholesome|sano, genuino|It's a wholesome family film.
witty|arguto, spiritoso|He's very witty and charming.
yield|rendere, produrre / cedere|The investment will yield good results.
`,
// ---------------- C1 ----------------
`
ambiguous|ambiguo|The ending of the film is ambiguous.
aloof|distaccato, freddo|He seems aloof, but he's just shy.
bluntly|senza mezzi termini|Put bluntly, we're out of money.
candid|franco, sincero|Thank you for your candid feedback.
complacent|compiaciuto, adagiato|Don't get complacent after one success.
convoluted|contorto|The plot was too convoluted.
detrimental|dannoso|Smoking is detrimental to your health.
discrepancy|discrepanza|There's a discrepancy in the numbers.
eloquent|eloquente|She gave an eloquent speech.
exacerbate|aggravare|Stress can exacerbate the pain.
far-fetched|inverosimile|His story sounds far-fetched.
frugal|parsimonioso|They live a frugal life.
gloat|gongolare|Don't gloat when you win.
hamper|ostacolare|Bad weather can hamper the search.
inadvertently|inavvertitamente|I inadvertently deleted the file.
inevitable|inevitabile|Change is inevitable.
intricate|intricato|The carpet has an intricate pattern.
lenient|indulgente|The teacher was lenient with us.
mundane|banale, ordinario|I love the mundane moments of life.
nonchalant|disinvolto, indifferente|He was nonchalant about the news.
oblivious|ignaro|She was oblivious to the danger.
overrated|sopravvalutato|That restaurant is overrated.
pervasive|diffuso, pervasivo|Social media is pervasive in our lives.
plausible|plausibile|That's a plausible explanation.
procrastinate|procrastinare|I always procrastinate before exams.
resilient|resiliente|Children are surprisingly resilient.
scrupulous|scrupoloso|He is scrupulous about honesty.
skeptical|scettico|I'm skeptical about his promises.
spontaneous|spontaneo|We took a spontaneous trip to Paris.
staggering|sbalorditivo|The cost was staggering.
superficial|superficiale|Their friendship was superficial.
tenacious|tenace|She is tenacious and never gives up.
undermine|minare, indebolire|Don't undermine my authority.
unwind|rilassarsi|I unwind by reading a book.
versatile|versatile|This is a very versatile tool.
whimsical|stravagante, fantasioso|The book has a whimsical style.
zealous|zelante|He is a zealous supporter of the team.
cringe|provare imbarazzo|I cringe when I see my old photos.
on the fence|indeciso|I'm still on the fence about it.
the bottom line|il punto fondamentale|The bottom line is we need more money.
`,
];

const PHRASE_CATS = [
  { id: 'daily', icon: '☀️', name: 'Conversazione quotidiana', lv: 0, items: `
How's it going?|Come va?
What have you been up to?|Cosa hai fatto di bello ultimamente?
Long time no see!|Quanto tempo!
I'm doing great, thanks.|Sto benissimo, grazie.
Nice to meet you.|Piacere di conoscerti.
What do you do for a living?|Che lavoro fai?
Sorry, I didn't catch that.|Scusa, non ho capito bene.
Could you say that again?|Puoi ripetere?
What do you mean?|Cosa intendi?
No worries.|Nessun problema.
It's up to you.|Decidi tu.
I'm not sure.|Non ne sono sicuro.
That makes sense.|Ha senso.
See you later!|Ci vediamo dopo!
Have a good one!|Buona giornata!
Let me think about it.|Fammici pensare.
` },
  { id: 'travel', icon: '✈️', name: 'Viaggio e hotel', lv: 1, items: `
Where is the nearest station?|Dov'è la stazione più vicina?
How do I get to the city centre?|Come arrivo in centro?
I'd like to check in, please.|Vorrei fare il check-in, per favore.
I have a reservation under the name Rossi.|Ho una prenotazione a nome Rossi.
What time is check-out?|A che ora è il check-out?
Is breakfast included?|La colazione è inclusa?
How much is a ticket to London?|Quanto costa un biglietto per Londra?
My flight has been delayed.|Il mio volo è in ritardo.
I've lost my luggage.|Ho perso il bagaglio.
Can you recommend a good place to eat?|Mi consiglia un buon posto dove mangiare?
Is it within walking distance?|Ci si arriva a piedi?
Could you take a photo of us?|Potrebbe farci una foto?
` },
  { id: 'food', icon: '🍝', name: 'Ristorante e bar', lv: 0, items: `
A table for two, please.|Un tavolo per due, per favore.
Can I see the menu, please?|Posso vedere il menù?
What would you recommend?|Cosa ci consiglia?
I'll have the chicken, please.|Prendo il pollo, per favore.
Could we have some water?|Potremmo avere dell'acqua?
I'm allergic to nuts.|Sono allergico alla frutta secca.
Can we have the bill, please?|Il conto, per favore.
Can we pay separately?|Possiamo pagare separatamente?
Is service included?|Il servizio è incluso?
This is delicious!|È buonissimo!
To take away, please.|Da portare via, per favore.
Keep the change.|Tenga il resto.
` },
  { id: 'shop', icon: '🛍️', name: 'Shopping', lv: 1, items: `
I'm just looking, thanks.|Sto solo guardando, grazie.
Do you have this in a smaller size?|Ce l'ha in una taglia più piccola?
Can I try it on?|Posso provarlo?
Where are the fitting rooms?|Dove sono i camerini?
How much does this cost?|Quanto costa questo?
Do you take cards?|Accettate carte?
Is it on sale?|È in saldo?
Could I get a receipt?|Potrei avere lo scontrino?
I'd like to return this.|Vorrei restituire questo.
It doesn't fit me.|Non mi sta bene (di taglia).
` },
  { id: 'work', icon: '💼', name: 'Lavoro e ufficio', lv: 2, items: `
I'll get back to you.|Ti faccio sapere.
Let's schedule a meeting.|Fissiamo una riunione.
Could you send me the details?|Potresti mandarmi i dettagli?
I'm working on it.|Ci sto lavorando.
Let's keep in touch.|Restiamo in contatto.
Sorry for the late reply.|Scusa per il ritardo nella risposta.
I'm running late.|Sono in ritardo.
Can we go over this again?|Possiamo rivedere questo punto?
What's the deadline?|Qual è la scadenza?
I'll take care of it.|Me ne occupo io.
That works for me.|Per me va bene.
Let's call it a day.|Per oggi basta così.
` },
  { id: 'phone', icon: '📞', name: 'Al telefono', lv: 2, items: `
Hello, this is Marco speaking.|Pronto, sono Marco.
Could I speak to Anna, please?|Potrei parlare con Anna?
Hold on a second.|Attenda un attimo.
Sorry, you're breaking up.|Scusa, la linea è disturbata.
Can I call you back?|Posso richiamarti?
I'll put you through.|Le passo la chiamata.
Could you speak a bit slower?|Potrebbe parlare più lentamente?
Can I leave a message?|Posso lasciare un messaggio?
` },
  { id: 'health', icon: '🏥', name: 'Salute ed emergenze', lv: 1, items: `
I don't feel well.|Non mi sento bene.
I need to see a doctor.|Ho bisogno di un medico.
It hurts here.|Mi fa male qui.
I've got a headache.|Ho mal di testa.
Call an ambulance!|Chiamate un'ambulanza!
Where is the nearest pharmacy?|Dov'è la farmacia più vicina?
I've been feeling sick since yesterday.|Mi sento male da ieri.
Do I need a prescription?|Serve la ricetta?
Help!|Aiuto!
Someone stole my wallet.|Qualcuno mi ha rubato il portafoglio.
` },
  { id: 'love', icon: '❤️', name: 'Coppia ed emozioni', lv: 3, items: `
I'm crazy about you.|Sono pazzo di te.
I can't stop thinking about you.|Non riesco a smettere di pensarti.
You mean the world to me.|Sei tutto per me.
I'm so happy for you!|Sono così felice per te!
I'm sorry, it's my fault.|Scusa, è colpa mia.
Let's talk about it.|Parliamone.
I didn't mean to upset you.|Non volevo farti stare male.
I've got your back.|Sono dalla tua parte.
That's so sweet of you.|Che carino da parte tua.
I'm fed up with this.|Ne ho le scatole piene.
I'm over the moon!|Sono al settimo cielo!
Take your time.|Fai con calma.
` },
  { id: 'idioms', icon: '🎩', name: 'Modi di dire', lv: 4, items: `
It's a piece of cake.|È facilissimo.
Break a leg!|In bocca al lupo!
It's raining cats and dogs.|Piove a catinelle.
I'm feeling under the weather.|Non mi sento in forma.
Let's play it by ear.|Vediamo come va, improvvisiamo.
It costs an arm and a leg.|Costa un occhio della testa.
Better late than never.|Meglio tardi che mai.
Don't beat around the bush.|Non girarci intorno.
Once in a blue moon.|Una volta ogni morte di papa.
You hit the nail on the head.|Hai colto nel segno.
Speak of the devil!|Parli del diavolo! (Lupus in fabula)
The ball is in your court.|La palla passa a te.
I'll keep my fingers crossed.|Incrocio le dita.
It's not my cup of tea.|Non fa per me.
` },
  { id: 'advanced', icon: '🎓', name: 'Espressioni avanzate', lv: 5, items: `
To be honest, I don't like it.|A dire il vero, non mi piace.
As far as I'm concerned, it's fine.|Per quanto mi riguarda, va bene.
It goes without saying.|Va da sé.
That's beside the point.|Non è questo il punto.
I couldn't agree more.|Sono completamente d'accordo.
I see where you're coming from.|Capisco il tuo punto di vista.
Let's not jump to conclusions.|Non saltiamo a conclusioni.
It's easier said than done.|È più facile a dirsi che a farsi.
On second thought, let's stay in.|Ripensandoci, restiamo a casa.
I'll bear that in mind.|Lo terrò a mente.
` },
];
