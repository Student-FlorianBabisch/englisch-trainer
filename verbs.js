// Erzeugt mit quellen/verben/build.py: Grundform|he, she, it|Vergangenheit|dritte Form|-ing|Deutsch|Stufe|u unregelmäßig, s selten mit -ing, i nur mit it
const VERBS=`
be|is|was|been|being|sein|1|us
have|has|had|had|having|haben|1|us
do|does|did|done|doing|tun, machen|1|u
go|goes|went|gone|going|gehen, fahren|1|u
get|gets|got|got/gotten|getting|bekommen, holen, werden|1|u
make|makes|made|made|making|machen|1|u
say|says|said|said|saying|sagen|1|u
know|knows|knew|known|knowing|wissen, kennen|2|us
think|thinks|thought|thought|thinking|denken, meinen|1|u
take|takes|took|taken|taking|nehmen, dauern|1|u
see|sees|saw|seen|seeing|sehen|1|us
come|comes|came|come|coming|kommen|1|u
want|wants|wanted|wanted|wanting|wollen|1|s
give|gives|gave|given|giving|geben, schenken|1|u
use|uses|used|used|using|benutzen, nutzen|2|
find|finds|found|found|finding|finden|1|u
tell|tells|told|told|telling|erzählen, sagen, mitteilen|3|u
ask|asks|asked|asked|asking|fragen, nachfragen, bitten|1|
work|works|worked|worked|working|arbeiten, wirken, funktionieren|1|
feel|feels|felt|felt|feeling|sich fühlen, fühlen, empfinden|1|u
try|tries|tried|tried|trying|versuchen, probieren|1|
leave|leaves|left|left|leaving|verlassen, abfahren|1|u
call|calls|called|called|calling|anrufen, rufen, nennen|1|
need|needs|needed|needed|needing|brauchen|1|s
eat|eats|ate|eaten|eating|essen, fressen, verzehren|1|u
drink|drinks|drank|drunk|drinking|trinken|1|u
sleep|sleeps|slept|slept|sleeping|schlafen|1|u
buy|buys|bought|bought|buying|kaufen, besorgen, einkaufen|1|u
like|likes|liked|liked|liking|mögen, gefallen|3|s
love|loves|loved|loved|loving|lieben|1|s
live|lives|lived|lived|living|leben, wohnen|1|
speak|speaks|spoke|spoken|speaking|sprechen, reden|1|u
talk|talks|talked|talked|talking|sich unterhalten, reden, sprechen|1|
play|plays|played|played|playing|spielen, vorspielen|1|
help|helps|helped|helped|helping|helfen|1|
pay|pays|paid|paid|paying|bezahlen, zahlen|1|u
read|reads|read|read|reading|lesen|1|u
write|writes|wrote|written|writing|schreiben|1|u
learn|learns|learned/learnt|learned/learnt|learning|lernen, erfahren|1|u
understand|understands|understood|understood|understanding|verstehen, begreifen, einsehen|1|us
meet|meets|met|met|meeting|sich treffen, treffen, begegnen|1|u
bring|brings|brought|brought|bringing|bringen, mitbringen|1|u
put|puts|put|put|putting|legen, stellen, setzen|1|u
start|starts|started|started|starting|anfangen, starten, antreten|2|
stop|stops|stopped|stopped|stopping|aufhören, aufhalten, anhalten|2|
open|opens|opened|opened|opening|öffnen, aufmachen, eröffnen|1|
close|closes|closed|closed|closing|schließen, zumachen|1|
cook|cooks|cooked|cooked|cooking|kochen|1|
drive|drives|drove|driven|driving|fahren|1|u
travel|travels|traveled/travelled|traveled/travelled|traveling/travelling|reisen, verreisen, fahren|2|
wait|waits|waited|waited|waiting|warten, abwarten|1|
look|looks|looked|looked|looking|schauen, aussehen|1|
hear|hears|heard|heard|hearing|hören|1|us
listen|listens|listened|listened|listening|zuhören, lauschen, hören|4|
watch|watches|watched|watched|watching|zusehen, sehen, schauen|4|
stay|stays|stayed|stayed|staying|bleiben|1|
stand|stands|stood|stood|standing|stehen, aushalten, ertragen|1|u
sit|sits|sat|sat|sitting|sitzen, sich setzen|1|u
run|runs|ran|run|running|laufen, rennen|1|u
walk|walks|walked|walked|walking|spazieren, gehen, laufen|4|
wash|washes|washed|washed|washing|sich waschen, waschen|1|
clean|cleans|cleaned|cleaned|cleaning|putzen, reinigen|1|
show|shows|showed|shown/showed|showing|zeigen, anzeigen, darstellen|1|u
turn|turns|turned|turned|turning|drehen, abbiegen|2|
move|moves|moved|moved|moving|sich bewegen, bewegen, umziehen|2|
send|sends|sent|sent|sending|schicken, senden, abschicken|2|u
lose|loses|lost|lost|losing|verlieren|1|u
forget|forgets|forgot|forgotten|forgetting|vergessen|1|us
remember|remembers|remembered|remembered|remembering|sich erinnern, sich merken, erinnern|1|s
break|breaks|broke|broken|breaking|zerbrechen, brechen, kaputtgehen|2|u
cut|cuts|cut|cut|cutting|schneiden, kappen|1|u
fall|falls|fell|fallen|falling|fallen, stürzen|1|u
fly|flies|flew|flown|flying|fliegen|2|u
swim|swims|swam|swum|swimming|schwimmen, baden|1|u
sing|sings|sang|sung|singing|singen, vorsingen|1|u
wear|wears|wore|worn|wearing|tragen, anziehen|1|u
win|wins|won|won|winning|gewinnen, siegen|1|u
choose|chooses|chose|chosen|choosing|wählen, aussuchen, auswählen|2|u
begin|begins|began|begun|beginning|beginnen, anfangen|1|u
teach|teaches|taught|taught|teaching|beibringen, lehren|4|u
catch|catches|caught|caught|catching|fangen, schnappen|2|u
build|builds|built|built|building|bauen|2|u
hold|holds|held|held|holding|halten, fassen, festhalten|1|u
keep|keeps|kept|kept|keeping|behalten, bewahren|2|u
spend|spends|spent|spent|spending|verbringen, ausgeben|2|u
become|becomes|became|become|becoming|werden|1|u
let|lets|let|let|letting|lassen|1|u
mean|means|meant|meant|meaning|meinen, bedeuten|1|us
believe|believes|believed|believed|believing|glauben|1|s
hope|hopes|hoped|hoped|hoping|hoffen|3|
happen|happens|happened|happened|happening|passieren, geschehen, vorkommen|2|i
change|changes|changed|changed|changing|sich umziehen, ändern, sich ändern|1|
visit|visits|visited|visited|visiting|besuchen, besichtigen|2|
study|studies|studied|studied|studying|studieren, lernen|3|
relax|relaxes|relaxed|relaxed|relaxing|entspannen, sich entspannen, sich ausruhen|1|
chill|chills|chilled|chilled|chilling|entspannen, sich entspannen, kühlen|1|
unwind|unwinds|unwound|unwound|unwinding|sich entspannen|1|u
chill out|chills out|chilled out|chilled out|chilling out|entspannen|1|
rest|rests|rested|rested|resting|sich ausruhen, ausruhen, entspannen|1|
loosen up|loosens up|loosened up|loosened up|loosening up|entspannen|1|
shoot|shoots|shot|shot|shooting|schießen|1|u
draw|draws|drew|drawn|drawing|zeichnen, malen, ziehen|1|u
sketch|sketches|sketched|sketched|sketching|zeichnen|1|
ride|rides|rode|ridden|riding|reiten, fahren|1|u
cross|crosses|crossed|crossed|crossing|überqueren|1|
go across|goes across|went across|gone across|going across|überqueren|1|u
cross over|crosses over|crossed over|crossed over|crossing over|überqueren|1|
walk across|walks across|walked across|walked across|walking across|überqueren|1|
thank|thanks|thanked|thanked|thanking|danken, sich bedanken|1|
say thank you|says thank you|said thank you|said thank you|saying thank you|sich bedanken, danken|1|u
improve|improves|improved|improved|improving|verbessern|1|
enhance|enhances|enhanced|enhanced|enhancing|verbessern|1|
get better|gets better|got better|got better/gotten better|getting better|verbessern|1|u
boil|boils|boiled|boiled|boiling|kochen|1|
brew|brews|brewed|brewed|brewing|kochen|1|
dine|dines|dined|dined|dining|essen|1|
listen to|listens to|listened to|listened to|listening to|hören|1|
inquire|inquires|inquired|inquired|inquiring|fragen, nachfragen|1|
answer|answers|answered|answered|answering|antworten|1|
assist|assists|assisted|assisted|assisting|helfen|1|
aid|aids|aided|aided|aiding|helfen|1|
help out|helps out|helped out|helped out|helping out|helfen|1|
purchase|purchases|purchased|purchased|purchasing|kaufen|1|
pay for|pays for|paid for|paid for|paying for|bezahlen|1|u
settle|settles|settled|settled|settling|sich niederlassen, begleichen|1|
open up|opens up|opened up|opened up|opening up|öffnen, aufmachen|1|
shut|shuts|shut|shut|shutting|schließen, zumachen|1|u
conclude|concludes|concluded|concluded|concluding|schließen, folgern|1|
hang on|hangs on|hung on|hung on|hanging on|warten|1|u
look for|looks for|looked for|looked for|looking for|suchen|1|
search|searches|searched|searched|searching|suchen|1|
search for|searches for|searched for|searched for|searching for|suchen|1|
seek|seeks|sought|sought|seeking|suchen|1|u
locate|locates|located|located|locating|finden|1|
recall|recalls|recalled|recalled|recalling|sich erinnern|1|
recollect|recollects|recollected|recollected|recollecting|sich erinnern|1|
float|floats|floated|floated|floating|schwimmen, treiben|1|
go swimming|goes swimming|went swimming|gone swimming|going swimming|schwimmen|1|u
dance|dances|danced|danced|dancing|tanzen|1|
laugh|laughs|laughed|laughed|laughing|lachen|1|
cry|cries|cried|cried|crying|weinen, heulen|1|
weep|weeps|wept|wept|weeping|weinen, schluchzen|1|u
brush|brushes|brushed|brushed|brushing|putzen|1|
polish|polishes|polished|polished|polishing|putzen|1|
fetch|fetches|fetched|fetched|fetching|holen, bringen|1|
commence|commences|commenced|commenced|commencing|beginnen|1|
get started|gets started|got started|got started/gotten started|getting started|beginnen|1|u
attempt|attempts|attempted|attempted|attempting|versuchen|1|
dream|dreams|dreamed/dreamt|dreamed/dreamt|dreaming|träumen|1|u
daydream|daydreams|daydreamed|daydreamed|daydreaming|träumen|1|
paint|paints|painted|painted|painting|malen, streichen|1|
have to|has to|had to|had to|having to|müssen|1|us
need to|needs to|needed to|needed to|needing to|müssen|1|s
meet up|meets up|met up|met up|meeting up|sich treffen|1|u
explain|explains|explained|explained|explaining|erklären, erläutern, begründen|1|
declare|declares|declared|declared|declaring|erklären|1|
decide|decides|decided|decided|deciding|sich entscheiden, entscheiden, beschließen|1|
make a decision|makes a decision|made a decision|made a decision|making a decision|sich entscheiden|1|u
apologize|apologizes|apologized|apologized|apologizing|sich entschuldigen|1|
say sorry|says sorry|said sorry|said sorry|saying sorry|sich entschuldigen|1|u
have a conversation|has a conversation|had a conversation|had a conversation|having a conversation|sich unterhalten|1|u
get lost|gets lost|got lost|got lost/gotten lost|getting lost|sich verfahren, sich verlaufen|1|u
hide|hides|hid|hidden|hiding|verstecken, sich verstecken, verbergen|1|u
imagine|imagines|imagined|imagined|imagining|sich vorstellen|1|
concentrate|concentrates|concentrated|concentrated|concentrating|sich konzentrieren, konzentrieren|1|
focus|focuses|focused|focused|focusing|sich konzentrieren, konzentrieren|1|
remain|remains|remained|remained|remaining|bleiben|1|
argue|argues|argued|argued|arguing|sich streiten, streiten|1|
quarrel|quarrels|quarreled/quarrelled|quarreled/quarrelled|quarreling/quarrelling|sich streiten, streiten|1|
receive|receives|received|received|receiving|erhalten, empfangen, bekommen|1|
get dressed|gets dressed|got dressed|got dressed/gotten dressed|getting dressed|sich anziehen|1|u
repeat|repeats|repeated|repeated|repeating|wiederholen|1|
have a wash|has a wash|had a wash|had a wash|having a wash|sich waschen|1|u
ride a horse|rides a horse|rode a horse|ridden a horse|riding a horse|reiten|1|u
place|places|placed|placed|placing|stellen, setzen, legen|1|
point|points|pointed|pointed|pointing|zeigen|1|
lose weight|loses weight|lost weight|lost weight|losing weight|abnehmen|1|u
decrease|decreases|decreased|decreased|decreasing|abnehmen, zurückgehen|1|
pick up|picks up|picked up|picked up|picking up|abholen, aufheben|1|
repair|repairs|repaired|repaired|repairing|reparieren|1|
say goodbye|says goodbye|said goodbye|said goodbye|saying goodbye|sich verabschieden|1|u
wake up|wakes up|woke up|woken up|waking up|aufwachen, erwachen|1|u
touch|touches|touched|touched|touching|anfassen, streifen|1|
get undressed|gets undressed|got undressed|got undressed/gotten undressed|getting undressed|sich ausziehen|1|u
undress|undresses|undressed|undressed|undressing|sich ausziehen|1|
wonder|wonders|wondered|wondered|wondering|sich fragen, sich wundern|1|
sit down|sits down|sat down|sat down|sitting down|sich setzen, sich hinsetzen|1|u
take a seat|takes a seat|took a seat|taken a seat|taking a seat|sich setzen|1|u
please|pleases|pleased|pleased|pleasing|gefallen|1|
manage|manages|managed|managed|managing|schaffen, leiten, auskommen|1|
make it|makes it|made it|made it|making it|schaffen|1|u
bring along|brings along|brought along|brought along|bringing along|mitbringen|1|u
die|dies|died|died|dying|sterben|1|
get hurt|gets hurt|got hurt|got hurt/gotten hurt|getting hurt|sich verletzen|1|u
dive|dives|dived|dived|diving|tauchen|1|
complain|complains|complained|complained|complaining|sich beschweren, klagen, meckern|1|
lie|lies|lay|lain|lying|liegen|1|u
lie|lies|lied|lied|lying|lügen|2|
pull|pulls|pulled|pulled|pulling|ziehen|1|
follow|follows|followed|followed|following|folgen, verfolgen, nachkommen|1|
dare|dares|dared|dared|daring|wagen, sich trauen|1|
lead|leads|led|led|leading|führen, leiten|1|u
guide|guides|guided|guided|guiding|führen|1|
have a rest|has a rest|had a rest|had a rest|having a rest|sich ausruhen|1|u
get used to|gets used to|got used to|got used to/gotten used to|getting used to|sich gewöhnen|1|u
undertake|undertakes|undertook|undertaken|undertaking|unternehmen|1|u
carry|carries|carried|carried|carrying|tragen|1|
name|names|named|named|naming|nennen, ernennen|1|
hurry|hurries|hurried|hurried|hurrying|sich beeilen|1|
hurry up|hurries up|hurried up|hurried up|hurrying up|sich beeilen|1|
get changed|gets changed|got changed|got changed/gotten changed|getting changed|sich umziehen|1|u
register|registers|registered|registered|registering|sich anmelden, anmelden|1|
sign up|signs up|signed up|signed up|signing up|sich anmelden, anmelden|1|
log in|logs in|logged in|logged in|logging in|sich anmelden|1|
fish|fishes|fished|fished|fishing|angeln|1|
go fishing|goes fishing|went fishing|gone fishing|going fishing|angeln|1|u
print|prints|printed|printed|printing|ausdrucken|1|
print out|prints out|printed out|printed out|printing out|ausdrucken|1|
ring|rings|rang|rung|ringing|klingeln, läuten|1|u
gain|gains|gained|gained|gaining|gewinnen|1|
fall asleep|falls asleep|fell asleep|fallen asleep|falling asleep|einschlafen|1|u
recover|recovers|recovered|recovered|recovering|sich erholen|1|
sail|sails|sailed|sailed|sailing|segeln|1|
drop|drops|dropped|dropped|dropping|fallen lassen|1|
introduce|introduces|introduced|introduced|introducing|vorstellen|1|
present|presents|presented|presented|presenting|vorstellen, präsentieren|1|
fall in love|falls in love|fell in love|fallen in love|falling in love|sich verlieben|1|u
upload|uploads|uploaded|uploaded|uploading|hochladen|1|
kick|kicks|kicked|kicked|kicking|treten, schießen|2|
correct|corrects|corrected|corrected|correcting|korrigieren, verbessern|2|
act|acts|acted|acted|acting|handeln, spielen|2|
jog|jogs|jogged|jogged|jogging|joggen, laufen|2|
chat|chats|chatted|chatted|chatting|plaudern, quatschen, sich unterhalten|2|
fight|fights|fought|fought|fighting|kämpfen, sich prügeln, streiten|2|u
hit|hits|hit|hit|hitting|schlagen, treffen|2|u
trust|trusts|trusted|trusted|trusting|vertrauen, trauen|2|s
reach|reaches|reached|reached|reaching|erreichen, greifen|2|
achieve|achieves|achieved|achieved|achieving|leisten, erzielen, erreichen|2|
load|loads|loaded|loaded|loading|laden, beladen, einräumen|2|
charge|charges|charged|charged|charging|laden|2|
come by|comes by|came by|come by|coming by|vorbeikommen|2|u
drop by|drops by|dropped by|dropped by|dropping by|vorbeikommen|2|
stop by|stops by|stopped by|stopped by|stopping by|vorbeikommen|2|
translate|translates|translated|translated|translating|übersetzen|2|
belong|belongs|belonged|belonged|belonging|gehören, dazugehören|2|s
belong to|belongs to|belonged to|belonged to|belonging to|gehören|2|s
cost|costs|cost|cost|costing|kosten|2|usi
lie down|lies down|lay down|lain down|lying down|sich hinlegen|2|u
occur|occurs|occurred|occurred|occurring|geschehen, auftreten, vorkommen|2|i
lay|lays|laid|laid|laying|legen|2|u
shave|shaves|shaved|shaved|shaving|sich rasieren, rasieren|2|
struggle|struggles|struggled|struggled|struggling|kämpfen, ringen|2|
download|downloads|downloaded|downloaded|downloading|herunterladen|2|
oversleep|oversleeps|overslept|overslept|oversleeping|verschlafen|2|u
expect|expects|expected|expected|expecting|erwarten|2|
await|awaits|awaited|awaited|awaiting|erwarten|2|
hang up|hangs up|hung up|hung up|hanging up|auflegen|2|u
stick|sticks|stuck|stuck|sticking|kleben, stecken|2|u
glue|glues|glued|glued|gluing|kleben|2|
enlarge|enlarges|enlarged|enlarged|enlarging|vergrößern, ausdehnen|2|
magnify|magnifies|magnified|magnified|magnifying|vergrößern|2|
share|shares|shared|shared|sharing|teilen|2|
divide|divides|divided|divided|dividing|teilen, trennen|2|
split|splits|split|split|splitting|teilen|2|u
recognize|recognizes|recognized|recognized|recognizing|erkennen|2|s
throw away|throws away|threw away|thrown away|throwing away|wegwerfen|2|u
suffocate|suffocates|suffocated|suffocated|suffocating|ersticken|2|
choke|chokes|choked|choked|choking|ersticken|2|
shout|shouts|shouted|shouted|shouting|rufen, schreien|2|
fold|folds|folded|folded|folding|falten, klappen|2|
take care|takes care|took care|taken care|taking care|sich kümmern, aufpassen|2|u
care for|cares for|cared for|cared for|caring for|sich kümmern|2|
retain|retains|retained|retained|retaining|behalten|2|
look at|looks at|looked at|looked at|looking at|ansehen, anschauen|2|
disappear|disappears|disappeared|disappeared|disappearing|verschwinden|2|
vanish|vanishes|vanished|vanished|vanishing|verschwinden|2|
gossip|gossips|gossiped|gossiped|gossiping|quatschen|2|
protect|protects|protected|protected|protecting|schützen, beschützen, sichern|2|
celebrate|celebrates|celebrated|celebrated|celebrating|feiern|2|
party|parties|partied|partied|partying|feiern|2|
perform|performs|performed|performed|performing|leisten, auftreten|2|
strike|strikes|struck|struck|striking|streiken, zuschlagen, schlagen|2|u
honk|honks|honked|honked|honking|hupen|2|
sound the horn|sounds the horn|sounded the horn|sounded the horn|sounding the horn|hupen|2|
click|clicks|clicked|clicked|clicking|anklicken, klicken|2|
click on|clicks on|clicked on|clicked on|clicking on|anklicken|2|
harm|harms|harmed|harmed|harming|schaden|2|
damage|damages|damaged|damaged|damaging|schaden|2|
request|requests|requested|requested|requesting|bitten, auffordern|2|
shatter|shatters|shattered|shattered|shattering|zerbrechen|2|
take over|takes over|took over|taken over|taking over|übernehmen|2|u
elect|elects|elected|elected|electing|wählen|2|
put on makeup|puts on makeup|put on makeup|put on makeup|putting on makeup|sich schminken|2|u
unpack|unpacks|unpacked|unpacked|unpacking|auspacken|2|
unwrap|unwraps|unwrapped|unwrapped|unwrapping|auspacken|2|
do crafts|does crafts|did crafts|done crafts|doing crafts|basteln|2|u
make things|makes things|made things|made things|making things|basteln|2|u
watch television|watches television|watched television|watched television|watching television|fernsehen|2|
pass|passes|passed|passed|passing|bestehen, reichen, vergehen|2|
hand|hands|handed|handed|handing|reichen|2|
fit|fits|fitted/fit|fitted/fit|fitting|passen|2|us
suit|suits|suited|suited|suiting|passen, stehen|2|s
go jogging|goes jogging|went jogging|gone jogging|going jogging|joggen|2|u
report|reports|reported|reported|reporting|melden, berichten, anzeigen|2|
save|saves|saved|saved|saving|speichern, sparen, retten|2|
store|stores|stored|stored|storing|speichern|2|
moan|moans|moaned|moaned|moaning|meckern, stöhnen, jammern|2|
grumble|grumbles|grumbled|grumbled|grumbling|meckern, nörgeln|2|
prove|proves|proved|proved/proven|proving|beweisen, nachweisen|2|u
deactivate|deactivates|deactivated|deactivated|deactivating|deaktivieren|2|
disable|disables|disabled|disabled|disabling|deaktivieren|2|
earn|earns|earned|earned|earning|verdienen, einnehmen|2|
deserve|deserves|deserved|deserved|deserving|verdienen|2|s
step|steps|stepped|stepped|stepping|treten|2|
suffer|suffers|suffered|suffered|suffering|leiden|2|
throw|throws|threw|thrown|throwing|werfen, schmeißen|2|u
see again|sees again|saw again|seen again|seeing again|wiedersehen|2|u
meet again|meets again|met again|met again|meeting again|wiedersehen|2|u
offer|offers|offered|offered|offering|bieten, anbieten|2|
prevent|prevents|prevented|prevented|preventing|verhindern, hindern, verhüten|2|
tell a lie|tells a lie|told a lie|told a lie|telling a lie|lügen|2|u
call up|calls up|called up|called up|calling up|anrufen|2|
hang|hangs|hung|hung|hanging|hängen, aufhängen|2|u
found|founds|founded|founded|founding|gründen|2|
establish|establishes|established|established|establishing|gründen|2|
lack|lacks|lacked|lacked|lacking|fehlen|2|s
trade|trades|traded|traded|trading|handeln, tauschen|2|
snore|snores|snored|snored|snoring|schnarchen|2|
rotate|rotates|rotated|rotated|rotating|drehen|2|
rise|rises|rose|risen|rising|steigen|2|u
solve|solves|solved|solved|solving|lösen|2|
hurt|hurts|hurt|hurt|hurting|schmerzen, verletzen, wehtun|2|u
ache|aches|ached|ached|aching|schmerzen|2|i
go for a walk|goes for a walk|went for a walk|gone for a walk|going for a walk|spazierengehen|2|u
seem|seems|seemed|seemed|seeming|wirken, scheinen|2|s
have an effect|has an effect|had an effect|had an effect|having an effect|wirken|2|u
last|lasts|lasted|lasted|lasting|dauern|2|i
think about|thinks about|thought about|thought about|thinking about|überlegen, nachdenken|2|u
think over|thinks over|thought over|thought over|thinking over|überlegen|2|u
betray|betrays|betrayed|betrayed|betraying|verraten|2|
function|functions|functioned|functioned|functioning|funktionieren|2|
insist|insists|insisted|insisted|insisting|bestehen auf|2|s
smile|smiles|smiled|smiled|smiling|lächeln|2|
count|counts|counted|counted|counting|zählen, rechnen|2|
survive|survives|survived|survived|surviving|überleben, überstehen, durchstehen|2|
enjoy|enjoys|enjoyed|enjoyed|enjoying|genießen|2|
demand|demands|demanded|demanded|demanding|verlangen, fordern|2|
ask for|asks for|asked for|asked for|asking for|verlangen|2|
cuddle|cuddles|cuddled|cuddled|cuddling|kuscheln, schmusen, knuddeln|2|
snuggle|snuggles|snuggled|snuggled|snuggling|kuscheln|2|
shine|shines|shone/shined|shone/shined|shining|scheinen, glänzen|2|u
agree|agrees|agreed|agreed|agreeing|sich einigen, zustimmen, abmachen|2|s
come to an agreement|comes to an agreement|came to an agreement|come to an agreement|coming to an agreement|sich einigen|2|u
grasp|grasps|grasped|grasped|grasping|fassen, begreifen, greifen|2|
dry off|dries off|dried off|dried off|drying off|sich abtrocknen|2|
experience|experiences|experienced|experienced|experiencing|erleben|2|
live through|lives through|lived through|lived through|living through|erleben|2|
finish|finishes|finished|finished|finishing|beenden, aufessen, abschließen|2|
eat up|eats up|ate up|eaten up|eating up|aufessen|2|u
appreciate|appreciates|appreciated|appreciated|appreciating|schätzen, würdigen|2|s
estimate|estimates|estimated|estimated|estimating|schätzen|2|
value|values|valued|valued|valuing|schätzen|2|s
take along|takes along|took along|taken along|taking along|mitnehmen|2|u
take with you|takes with you|took with you|taken with you|taking with you|mitnehmen|2|u
marry|marries|married|married|marrying|heiraten|2|
reflect|reflects|reflected|reflected|reflecting|nachdenken, widerspiegeln|2|
convince|convinces|convinced|convinced|convincing|überzeugen|2|
persuade|persuades|persuaded|persuaded|persuading|überzeugen|2|
destroy|destroys|destroyed|destroyed|destroying|zerstören, vernichten|2|
launch|launches|launched|launched|launching|starten|2|
pursue|pursues|pursued|pursued|pursuing|verfolgen|2|
go on strike|goes on strike|went on strike|gone on strike|going on strike|streiken|2|u
improvise|improvises|improvised|improvised|improvising|improvisieren|2|
forgive|forgives|forgave|forgiven|forgiving|vergeben, verzeihen|2|u
spell|spells|spelled/spelt|spelled/spelt|spelling|buchstabieren, schreiben|3|u
fire|fires|fired|fired|firing|entlassen, schießen|3|
cycle|cycles|cycled|cycled|cycling|radfahren, fahren|3|
view|views|viewed|viewed|viewing|betrachten, sehen|3|
respond|responds|responded|responded|responding|reagieren, erwidern, antworten|3|
shop|shops|shopped|shopped|shopping|einkaufen, kaufen|3|
hold on|holds on|held on|held on|holding on|festhalten, warten|3|u
discover|discovers|discovered|discovered|discovering|entdecken, herausfinden, finden|3|
try out|tries out|tried out|tried out|trying out|testen, versuchen|3|
collect|collects|collected|collected|collecting|sammeln, abholen|3|
preserve|preserves|preserved|preserved|preserving|bewahren, erhalten|3|
find out|finds out|found out|found out|finding out|herausfinden, erfahren|3|u
appear|appears|appeared|appeared|appearing|erscheinen, auftreten, auftauchen|3|
take care of|takes care of|took care of|taken care of|taking care of|erledigen, sich kümmern|3|u
miss|misses|missed|missed|missing|vermissen, verpassen|3|
increase|increases|increased|increased|increasing|erhöhen, steigern, zunehmen|3|
exist|exists|existed|existed|existing|existieren|3|s
grab|grabs|grabbed|grabbed|grabbing|greifen, schnappen, fassen|3|
end|ends|ended|ended|ending|enden, beenden|3|
guess|guesses|guessed|guessed|guessing|raten, ahnen, schätzen|3|
chase|chases|chased|chased|chasing|jagen, verfolgen|3|
check|checks|checked|checked|checking|überprüfen, kontrollieren, prüfen|3|
verify|verifies|verified|verified|verifying|überprüfen, nachprüfen|3|
doubt|doubts|doubted|doubted|doubting|bezweifeln, zweifeln|3|s
get done|gets done|got done|got done/gotten done|getting done|erledigen|3|u
keep quiet|keeps quiet|kept quiet|kept quiet|keeping quiet|schweigen|3|u
say nothing|says nothing|said nothing|said nothing|saying nothing|schweigen|3|u
observe|observes|observed|observed|observing|beobachten, beachten|3|
save money|saves money|saved money|saved money|saving money|sparen|3|
notice|notices|noticed|noticed|noticing|merken, feststellen, wahrnehmen|3|s
treat|treats|treated|treated|treating|behandeln|3|
handle|handles|handled|handled|handling|behandeln, umgehen|3|
discharge|discharges|discharged|discharged|discharging|entlassen|3|
release|releases|released|released|releasing|entlassen|3|
press|presses|pressed|pressed|pressing|drücken|3|
bathe|bathes|bathed|bathed|bathing|baden|3|
take a bath|takes a bath|took a bath|taken a bath|taking a bath|baden|3|u
have a bath|has a bath|had a bath|had a bath|having a bath|baden|3|u
record|records|recorded|recorded|recording|aufnehmen, aufzeichnen|3|
take in|takes in|took in|taken in|taking in|aufnehmen|3|u
smoke|smokes|smoked|smoked|smoking|rauchen|3|
go out|goes out|went out|gone out|going out|ausgehen|3|u
accept|accepts|accepted|accepted|accepting|annehmen, akzeptieren|3|
assume|assumes|assumed|assumed|assuming|annehmen, vermuten|3|
kill|kills|killed|killed|killing|umbringen|3|
murder|murders|murdered|murdered|murdering|umbringen|3|
interest|interests|interested|interested|interesting|interessieren|3|
control|controls|controlled|controlled|controlling|steuern, kontrollieren, beherrschen|3|
steer|steers|steered|steered|steering|steuern|3|
leave behind|leaves behind|left behind|left behind|leaving behind|hinterlassen|3|u
delay|delays|delayed|delayed|delaying|aufhalten|3|
attach|attaches|attached|attached|attaching|befestigen|3|
fasten|fastens|fastened|fastened|fastening|befestigen, anschnallen|3|
respect|respects|respected|respected|respecting|respektieren, achten|3|s
pay attention|pays attention|paid attention|paid attention|paying attention|aufpassen, achten|3|u
ride a bike|rides a bike|rode a bike|ridden a bike|riding a bike|radfahren|3|u
scream|screams|screamed|screamed|screaming|schreien, kreischen|3|
yell|yells|yelled|yelled|yelling|schreien|3|
disturb|disturbs|disturbed|disturbed|disturbing|stören|3|
bother|bothers|bothered|bothered|bothering|stören, belästigen|3|
deliver|delivers|delivered|delivered|delivering|liefern|3|
allow|allows|allowed|allowed|allowing|erlauben, zulassen|3|
permit|permits|permitted|permitted|permitting|erlauben, zulassen|3|
get into|gets into|got into|got into/gotten into|getting into|geraten|3|u
avoid|avoids|avoided|avoided|avoiding|umgehen, vermeiden|3|
deal with|deals with|dealt with|dealt with|dealing with|umgehen|3|u
form|forms|formed|formed|forming|bilden, formen|3|
give up|gives up|gave up|given up|giving up|aufgeben|3|u
develop|develops|developed|developed|developing|entwickeln, entstehen|3|
watch out|watches out|watched out|watched out|watching out|aufpassen|3|
confirm|confirms|confirmed|confirmed|confirming|bestätigen|3|
grow|grows|grew|grown|growing|wachsen|3|u
accompany|accompanies|accompanied|accompanied|accompanying|begleiten|3|
go with|goes with|went with|gone with|going with|begleiten|3|u
land|lands|landed|landed|landing|landen|3|
fulfill|fulfills|fulfilled|fulfilled|fulfilling|erfüllen|3|
hand over|hands over|handed over|handed over|handing over|übergeben|3|
vomit|vomits|vomited|vomited|vomiting|sich übergeben|3|
throw up|throws up|threw up|thrown up|throwing up|sich übergeben|3|u
afford|affords|afforded|afforded|affording|sich leisten|3|
get up|gets up|got up|got up/gotten up|getting up|aufstehen|3|u
stand up|stands up|stood up|stood up|standing up|aufstehen|3|u
test|tests|tested|tested|testing|testen, prüfen|3|
examine|examines|examined|examined|examining|untersuchen, prüfen|3|
separate|separates|separated|separated|separating|trennen, sich trennen|3|
split up|splits up|split up|split up|splitting up|sich trennen|3|u
break up|breaks up|broke up|broken up|breaking up|sich trennen|3|u
part|parts|parted|parted|parting|sich trennen|3|
order|orders|ordered|ordered|ordering|bestellen|3|
own|owns|owned|owned|owning|besitzen|3|s
possess|possesses|possessed|possessed|possessing|besitzen|3|s
apply|applies|applied|applied|applying|sich bewerben, gelten|3|
sleep in|sleeps in|slept in|slept in|sleeping in|ausschlafen|3|u
have a lie-in|has a lie-in|had a lie-in|had a lie-in|having a lie-in|ausschlafen|3|u
remind|reminds|reminded|reminded|reminding|erinnern|3|
clarify|clarifies|clarified|clarified|clarifying|klären|3|
clear up|clears up|cleared up|cleared up|clearing up|klären|3|
sort out|sorts out|sorted out|sorted out|sorting out|klären|3|
inform|informs|informed|informed|informing|informieren, mitteilen, verständigen|3|
plant|plants|planted|planted|planting|pflanzen|3|
remove|removes|removed|removed|removing|entfernen|3|
jump|jumps|jumped|jumped|jumping|springen|3|
pack|packs|packed|packed|packing|packen, einpacken|3|
tell a story|tells a story|told a story|told a story|telling a story|erzählen|3|u
calculate|calculates|calculated|calculated|calculating|rechnen, bemessen|3|
do the math|does the math|did the math|done the math|doing the math|rechnen|3|u
roll|rolls|rolled|rolled|rolling|rollen|3|
recommend|recommends|recommended|recommended|recommending|empfehlen|3|
suggest|suggests|suggested|suggested|suggesting|empfehlen, anregen|3|
transfer|transfers|transferred|transferred|transferring|übertragen, überweisen, überführen|3|
transmit|transmits|transmitted|transmitted|transmitting|übertragen|3|
kiss|kisses|kissed|kissed|kissing|küssen|3|
free|frees|freed|freed|freeing|befreien|3|
bear|bears|bore|borne|bearing|ertragen, aushalten|3|u
endure|endures|endured|endured|enduring|ertragen, aushalten|3|
regard|regards|regarded|regarded|regarding|betrachten|3|
sign|signs|signed|signed|signing|unterschreiben|3|
hunt|hunts|hunted|hunted|hunting|jagen|3|
react|reacts|reacted|reacted|reacting|reagieren|3|
practice|practices|practiced|practiced|practicing|üben, trainieren|3|
put on|puts on|put on|put on|putting on|anziehen, anlegen|3|u
attract|attracts|attracted|attracted|attracting|anziehen|3|
plan|plans|planned|planned|planning|planen, vorhaben|3|
go shopping|goes shopping|went shopping|gone shopping|going shopping|einkaufen|3|u
discuss|discusses|discussed|discussed|discussing|besprechen, diskutieren|3|
talk about|talks about|talked about|talked about|talking about|besprechen|3|
escape|escapes|escaped|escaped|escaping|entkommen, fliehen|3|
arise|arises|arose|arisen|arising|entstehen|3|u
put away|puts away|put away|put away|putting away|einräumen|3|u
rescue|rescues|rescued|rescued|rescuing|retten|3|
secure|secures|secured|secured|securing|sichern|3|
give as a present|gives as a present|gave as a present|given as a present|giving as a present|schenken|3|u
give as a gift|gives as a gift|gave as a gift|given as a gift|giving as a gift|schenken|3|u
force|forces|forced|forced|forcing|zwingen|3|
hand in|hands in|handed in|handed in|handing in|abgeben|3|
give away|gives away|gave away|given away|giving away|abgeben|3|u
submit|submits|submitted|submitted|submitting|abgeben|3|
admit|admits|admitted|admitted|admitting|zugeben, eingestehen|3|
describe|describes|described|described|describing|beschreiben, bezeichnen, schildern|3|
debate|debates|debated|debated|debating|diskutieren|3|
connect|connects|connected|connected|connecting|verbinden, anschließen|3|
link|links|linked|linked|linking|verbinden|3|
join|joins|joined|joined|joining|verbinden, eintreten|3|
replace|replaces|replaced|replaced|replacing|ersetzen|3|
substitute|substitutes|substituted|substituted|substituting|ersetzen|3|
hold tight|holds tight|held tight|held tight|holding tight|festhalten|3|u
hire|hires|hired|hired|hiring|einstellen, mieten|3|
flee|flees|fled|fled|fleeing|fliehen, flüchten|3|u
run away|runs away|ran away|run away|running away|fliehen|3|u
bury|buries|buried|buried|burying|begraben|3|
delete|deletes|deleted|deleted|deleting|löschen|3|
extinguish|extinguishes|extinguished|extinguished|extinguishing|löschen|3|
put out|puts out|put out|put out|putting out|löschen, ausmachen|3|u
erase|erases|erased|erased|erasing|löschen|3|
proceed|proceeds|proceeded|proceeded|proceeding|vorgehen|3|
go ahead|goes ahead|went ahead|gone ahead|going ahead|vorgehen|3|u
insert|inserts|inserted|inserted|inserting|einsetzen|3|
injure|injures|injured|injured|injuring|verletzen|3|
sacrifice|sacrifices|sacrificed|sacrificed|sacrificing|opfern|3|
feed|feeds|fed|fed|feeding|füttern|3|u
determine|determines|determined|determined|determining|bestimmen, feststellen|3|
distinguish|distinguishes|distinguished|distinguished|distinguishing|unterscheiden|3|
tell apart|tells apart|told apart|told apart|telling apart|unterscheiden|3|u
differentiate|differentiates|differentiated|differentiated|differentiating|unterscheiden|3|
prepare|prepares|prepared|prepared|preparing|bereiten, vorbereiten, sich vorbereiten|3|
clear|clears|cleared|cleared|clearing|räumen|3|
broadcast|broadcasts|broadcast|broadcast|broadcasting|senden|3|u
underline|underlines|underlined|underlined|underlining|unterstreichen|3|
return|returns|returned|returned|returning|zurückkehren, umtauschen, zurückkommen|3|
greet|greets|greeted|greeted|greeting|begrüßen|3|
sound|sounds|sounded|sounded|sounding|klingen|3|
join in|joins in|joined in|joined in|joining in|mitmachen|3|
donate|donates|donated|donated|donating|spenden|3|
hate|hates|hated|hated|hating|hassen|3|s
enter|enters|entered|entered|entering|betreten, eintreten|3|
direct|directs|directed|directed|directing|leiten|3|
shrink|shrinks|shrank|shrunk|shrinking|eingehen, schrumpfen|3|u
agree to|agrees to|agreed to|agreed to|agreeing to|eingehen|3|s
overlook|overlooks|overlooked|overlooked|overlooking|übersehen|3|
cover|covers|covered|covered|covering|bedecken, zudecken|3|
set the table|sets the table|set the table|set the table|setting the table|decken|3|u
warn|warns|warned|warned|warning|warnen|3|
pardon|pardons|pardoned|pardoned|pardoning|verzeihen|3|
pray|prays|prayed|prayed|praying|beten|3|
emigrate|emigrates|emigrated|emigrated|emigrating|auswandern|3|
contain|contains|contained|contained|containing|enthalten, zügeln|3|s
go to university|goes to university|went to university|gone to university|going to university|studieren|3|u
shape|shapes|shaped|shaped|shaping|formen, gestalten|3|
exchange|exchanges|exchanged|exchanged|exchanging|umtauschen, tauschen|3|
memorize|memorizes|memorized|memorized|memorizing|sich merken|3|
lock|locks|locked|locked|locking|abschließen, schließen|4|
taste|tastes|tasted|tasted|tasting|schmecken, probieren, kosten|4|
take off|takes off|took off|taken off|taking off|ausziehen, abheben|4|u
create|creates|created|created|creating|erstellen, schaffen, anlegen|4|
quit|quits|quit|quit|quitting|kündigen, aufhören|4|u
turn off|turns off|turned off|turned off|turning off|ausmachen, ausschalten|4|
phone|phones|phoned|phoned|phoning|telefonieren, anrufen|4|
switch|switches|switched|switched|switching|schalten, wechseln|4|
push|pushes|pushed|pushed|pushing|schieben, stoßen, drücken|4|
advise|advises|advised|advised|advising|beraten, raten|4|
investigate|investigates|investigated|investigated|investigating|ermitteln, nachforschen, untersuchen|4|
turn around|turns around|turned around|turned around|turning around|sich umdrehen, wenden|4|
employ|employs|employed|employed|employing|beschäftigen, einstellen|4|
cause|causes|caused|caused|causing|verursachen, bereiten|4|
come back|comes back|came back|come back|coming back|zurückkommen, zurückkehren|4|u
take part|takes part|took part|taken part|taking part|teilnehmen, mitmachen|4|u
raise|raises|raised|raised|raising|heben, erhöhen|4|
promise|promises|promised|promised|promising|versprechen|4|
go there|goes there|went there|gone there|going there|hingehen|4|u
bet|bets|bet|bet|betting|wetten|4|u
clear out|clears out|cleared out|cleared out|clearing out|ausräumen|4|
empty|empties|emptied|emptied|emptying|leeren, ausräumen|4|
design|designs|designed|designed|designing|gestalten|4|
dig|digs|dug|dug|digging|graben|4|u
occupy|occupies|occupied|occupied|occupying|beschäftigen|4|
breathe|breathes|breathed|breathed|breathing|atmen|4|
slide|slides|slid|slid|sliding|schieben|4|u
lift|lifts|lifted|lifted|lifting|heben, hochheben, aufheben|4|
rehearse|rehearses|rehearsed|rehearsed|rehearsing|proben|4|
take place|takes place|took place|taken place|taking place|stattfinden, sich ereignen|4|ui
taste good|tastes good|tasted good|tasted good|tasting good|schmecken|4|
get rid of|gets rid of|got rid of|got rid of/gotten rid of|getting rid of|loswerden|4|u
train|trains|trained|trained|training|trainieren, ausbilden|4|
exercise|exercises|exercised|exercised|exercising|trainieren|4|
work out|works out|worked out|worked out|working out|klappen, trainieren|4|
behave|behaves|behaved|behaved|behaving|sich benehmen|4|
send off|sends off|sent off|sent off|sending off|abschicken|4|u
post|posts|posted|posted|posting|abschicken|4|
think of|thinks of|thought of|thought of|thinking of|einfallen|4|u
surprise|surprises|surprised|surprised|surprising|überraschen|4|
swap|swaps|swapped|swapped|swapping|tauschen|4|
heal|heals|healed|healed|healing|heilen, ausbügeln|4|
cure|cures|cured|cured|curing|heilen|4|
tear|tears|tore|torn|tearing|reißen|4|u
continue|continues|continued|continued|continuing|weitergehen, fortfahren|4|
go on|goes on|went on|gone on|going on|weitergehen, fortfahren|4|u
keep going|keeps going|kept going|kept going|keeping going|weitergehen|4|u
build up|builds up|built up|built up|building up|aufbauen|4|u
set up|sets up|set up|set up|setting up|aufstellen, aufbauen|4|u
steal|steals|stole|stolen|stealing|klauen|4|u
refresh|refreshes|refreshed|refreshed|refreshing|auffrischen|4|
brush up|brushes up|brushed up|brushed up|brushing up|auffrischen|4|
comb|combs|combed|combed|combing|kämmen|4|
burn|burns|burned/burnt|burned/burnt|burning|brennen, verbrennen|4|u
drip|drips|dripped|dripped|dripping|tropfen|4|
distribute|distributes|distributed|distributed|distributing|verteilen|4|
hand out|hands out|handed out|handed out|handing out|verteilen|4|
spread|spreads|spread|spread|spreading|verbreiten, verteilen, streichen|4|u
fill|fills|filled|filled|filling|füllen|4|
serve|serves|served|served|serving|bedienen|4|
operate|operates|operated|operated|operating|betreiben, agieren, bedienen|4|
show up|shows up|showed up|shown up/showed up|showing up|auftauchen|4|u
turn up|turns up|turned up|turned up|turning up|auftauchen|4|
negotiate|negotiates|negotiated|negotiated|negotiating|verhandeln|4|
display|displays|displayed|displayed|displaying|anzeigen|4|
stutter|stutters|stuttered|stuttered|stuttering|stottern|4|
stammer|stammers|stammered|stammered|stammering|stottern|4|
risk|risks|risked|risked|risking|riskieren, gefährden|4|
attack|attacks|attacked|attacked|attacking|überfallen, angreifen|4|
rob|robs|robbed|robbed|robbing|überfallen|4|
make a phone call|makes a phone call|made a phone call|made a phone call|making a phone call|telefonieren|4|u
talk on the phone|talks on the phone|talked on the phone|talked on the phone|talking on the phone|telefonieren|4|
shift|shifts|shifted|shifted|shifting|schalten|4|
shower|showers|showered|showered|showering|duschen, sich duschen|4|
take a shower|takes a shower|took a shower|taken a shower|taking a shower|duschen, sich duschen|4|u
have a shower|has a shower|had a shower|had a shower|having a shower|duschen, sich duschen|4|u
conceal|conceals|concealed|concealed|concealing|verbergen|4|
arrive|arrives|arrived|arrived|arriving|ankommen|4|
get to know|gets to know|got to know|got to know/gotten to know|getting to know|kennenlernen|4|u
blow|blows|blew|blown|blowing|blasen|4|u
encounter|encounters|encountered|encountered|encountering|begegnen|4|
sue|sues|sued|sued|suing|verklagen|4|
smell|smells|smelled/smelt|smelled/smelt|smelling|riechen, stinken|4|u
knock|knocks|knocked|knocked|knocking|klopfen, pochen|4|
come from|comes from|came from|come from|coming from|herkommen|4|us
come here|comes here|came here|come here|coming here|herkommen|4|u
transform|transforms|transformed|transformed|transforming|verwandeln|4|
turn into|turns into|turned into|turned into|turning into|verwandeln|4|
fail|fails|failed|failed|failing|versagen, scheitern, durchfallen|4|
carry out|carries out|carried out|carried out|carrying out|durchführen, vollziehen|4|
conduct|conducts|conducted|conducted|conducting|durchführen|4|
bump|bumps|bumped|bumped|bumping|stoßen|4|
measure|measures|measured|measured|measuring|messen|4|
approve|approves|approved|approved|approving|genehmigen, zustimmen|4|
get dark|gets dark|got dark|got dark/gotten dark|getting dark|dunkeln|4|ui
wake|wakes|woke|woken|waking|wecken, aufwecken|4|u
move out|moves out|moved out|moved out|moving out|ausziehen|4|
postpone|postpones|postponed|postponed|postponing|verschieben, aufschieben|4|
put off|puts off|put off|put off|putting off|verschieben|4|u
get off|gets off|got off|got off/gotten off|getting off|aussteigen, absteigen|4|u
get out|gets out|got out|got out/gotten out|getting out|aussteigen|4|u
fear|fears|feared|feared|fearing|sich fürchten|4|s
graze|grazes|grazed|grazed|grazing|streifen|4|
get on|gets on|got on|got on/gotten on|getting on|einsteigen|4|u
get in|gets in|got in|got in/gotten in|getting in|einsteigen|4|u
board|boards|boarded|boarded|boarding|einsteigen|4|
misplace|misplaces|misplaced|misplaced|misplacing|verlegen|4|
relocate|relocates|relocated|relocated|relocating|umziehen, verlegen|4|
speed|speeds|sped/speeded|sped/speeded|speeding|rasen|4|u
race|races|raced|raced|racing|rasen|4|
represent|represents|represented|represented|representing|darstellen|4|
depict|depicts|depicted|depicted|depicting|darstellen|4|
hike|hikes|hiked|hiked|hiking|wandern|4|
go hiking|goes hiking|went hiking|gone hiking|going hiking|wandern|4|u
sweep|sweeps|swept|swept|sweeping|kehren, fegen|4|u
rent|rents|rented|rented|renting|mieten, vermieten|4|
aim|aims|aimed|aimed|aiming|zielen|4|
get ready|gets ready|got ready|got ready/gotten ready|getting ready|sich vorbereiten|4|u
enchant|enchants|enchanted|enchanted|enchanting|verzaubern|4|
put a spell on|puts a spell on|put a spell on|put a spell on|putting a spell on|verzaubern|4|u
judge|judges|judged|judged|judging|beurteilen|4|
concern|concerns|concerned|concerned|concerning|betreffen, angehen|4|
tackle|tackles|tackled|tackled|tackling|angehen|4|
ignore|ignores|ignored|ignored|ignoring|ignorieren|4|
disregard|disregards|disregarded|disregarded|disregarding|ignorieren|4|
refer|refers|referred|referred|referring|sich beziehen|4|
move into|moves into|moved into|moved into|moving into|beziehen|4|
defeat|defeats|defeated|defeated|defeating|besiegen|4|
suspect|suspects|suspected|suspected|suspecting|vermuten, ahnen|4|s
suppose|supposes|supposed|supposed|supposing|vermuten|4|s
go by|goes by|went by|gone by|going by|vergehen|4|u
express|expresses|expressed|expressed|expressing|ausdrücken|4|
master|masters|mastered|mastered|mastering|beherrschen|4|
rule|rules|ruled|ruled|ruling|beherrschen|4|
note|notes|noted|noted|noting|beachten|4|
pay attention to|pays attention to|paid attention to|paid attention to|paying attention to|beachten|4|u
line up|lines up|lined up|lined up|lining up|antreten|4|
monitor|monitors|monitored|monitored|monitoring|überwachen|4|
supervise|supervises|supervised|supervised|supervising|überwachen|4|
brake|brakes|braked|braked|braking|bremsen|4|
slow down|slows down|slowed down|slowed down|slowing down|bremsen|4|
move house|moves house|moved house|moved house|moving house|umziehen|4|
bake|bakes|baked|baked|baking|backen|4|
supply|supplies|supplied|supplied|supplying|versorgen|4|
provide|provides|provided|provided|providing|versorgen|4|
pick out|picks out|picked out|picked out|picking out|aussuchen|4|
keep from|keeps from|kept from|kept from|keeping from|abhalten|4|u
give way|gives way|gave way|given way|giving way|weichen|4|u
soak|soaks|soaked|soaked|soaking|weichen|4|
put up|puts up|put up|put up|putting up|aufstellen, unterbringen|4|u
plug in|plugs in|plugged in|plugged in|plugging in|anschließen|4|
produce|produces|produced|produced|producing|produzieren, herstellen|4|
weaken|weakens|weakened|weakened|weakening|schwächen|4|
align|aligns|aligned|aligned|aligning|ausrichten, justieren|4|
pass on|passes on|passed on|passed on|passing on|ausrichten|4|
overcome|overcomes|overcame|overcome|overcoming|überwinden, bewältigen|4|u
invite|invites|invited|invited|inviting|einladen|4|
convey|conveys|conveyed|conveyed|conveying|vermitteln, übermitteln|4|
mediate|mediates|mediated|mediated|mediating|vermitteln|4|
stretch|stretches|stretched|stretched|stretching|strecken, spannen, dehnen|4|
point out|points out|pointed out|pointed out|pointing out|hinweisen|4|
pronounce|pronounces|pronounced|pronounced|pronouncing|aussprechen, verkünden|4|
tie|ties|tied|tied|tying|binden|4|
snap|snaps|snapped|snapped|snapping|schnappen|4|
come along|comes along|came along|come along|coming along|mitkommen|4|u
come with|comes with|came with|come with|coming with|mitkommen|4|u
lend|lends|lent|lent|lending|leihen, verleihen, ausleihen|4|u
work together|works together|worked together|worked together|working together|zusammenarbeiten|4|
collaborate|collaborates|collaborated|collaborated|collaborating|zusammenarbeiten|4|
waste|wastes|wasted|wasted|wasting|verschwenden|4|
knot|knots|knotted|knotted|knotting|knoten|4|
tie a knot|ties a knot|tied a knot|tied a knot|tying a knot|knoten|4|
stand around|stands around|stood around|stood around|standing around|herumstehen|4|u
spoil|spoils|spoiled/spoilt|spoiled/spoilt|spoiling|verderben|4|u
forbid|forbids|forbade|forbidden|forbidding|verbieten|4|u
ban|bans|banned|banned|banning|verbieten|4|
prohibit|prohibits|prohibited|prohibited|prohibiting|verbieten|4|
complete|completes|completed|completed|completing|abschließen|4|
lock up|locks up|locked up|locked up|locking up|abschließen|4|
endanger|endangers|endangered|endangered|endangering|gefährden|4|
annoy|annoys|annoyed|annoyed|annoying|ärgern, verärgern|4|
tease|teases|teased|teased|teasing|ärgern|4|
get annoyed|gets annoyed|got annoyed|got annoyed/gotten annoyed|getting annoyed|sich ärgern|4|u
turn round|turns round|turned round|turned round|turning round|sich umdrehen|4|
give notice|gives notice|gave notice|given notice|giving notice|kündigen|4|u
cover up|covers up|covered up|covered up|covering up|zudecken|4|
park|parks|parked|parked|parking|parken, abstellen|4|
put up with|puts up with|put up with|put up with|putting up with|aushalten|4|u
refuel|refuels|refueled/refuelled|refueled/refuelled|refueling/refuelling|auftanken, tanken|4|
fill up|fills up|filled up|filled up|filling up|auftanken, tanken|4|
clean up|cleans up|cleaned up|cleaned up|cleaning up|aufräumen, putzen|5|
abandon|abandons|abandoned|abandoned|abandoning|aussetzen, verlassen|5|
realize|realizes|realized|realized|realizing|einsehen, merken, feststellen|5|s
beat|beats|beat|beaten|beating|prügeln, schlagen, besiegen|5|u
select|selects|selected|selected|selecting|auswählen, wählen, aussuchen|5|
climb|climbs|climbed|climbed|climbing|klettern, erklimmen, steigen|5|
interrupt|interrupts|interrupted|interrupted|interrupting|unterbrechen, stören|5|
gather|gathers|gathered|gathered|gathering|sich versammeln, versammeln, sammeln|5|
tidy up|tidies up|tidied up|tidied up|tidying up|aufräumen, räumen|5|
participate|participates|participated|participated|participating|sich beteiligen, teilnehmen, mitmachen|5|
arrange|arranges|arranged|arranged|arranging|vereinbaren, arrangieren, ordnen|5|
assemble|assembles|assembled|assembled|assembling|sich versammeln, versammeln, zusammensetzen|5|
invest|invests|invested|invested|investing|investieren, anlegen|5|
notify|notifies|notified|notified|notifying|verständigen, mitteilen|5|
switch off|switches off|switched off|switched off|switching off|abschalten, ausmachen|5|
agree on|agrees on|agreed on|agreed on|agreeing on|vereinbaren, ausmachen|5|s
implement|implements|implemented|implemented|implementing|umsetzen, durchführen|5|
cancel|cancels|canceled/cancelled|canceled/cancelled|canceling/cancelling|absagen, stornieren, streichen|5|
borrow|borrows|borrowed|borrowed|borrowing|sich leihen, ausleihen, sich borgen|5|
get angry|gets angry|got angry|got angry/gotten angry|getting angry|sich aufregen, sich ärgern|5|u
resign|resigns|resigned|resigned|resigning|zurücktreten, kündigen|5|
garden|gardens|gardened|gardened|gardening|gärtnern|5|
strengthen|strengthens|strengthened|strengthened|strengthening|stärken, verstärken|5|
burp|burps|burped|burped|burping|rülpsen|5|
give back|gives back|gave back|given back|giving back|zurückgeben|5|u
come in|comes in|came in|come in|coming in|hereinkommen, eintreten|5|u
organize|organizes|organized|organized|organizing|organisieren|5|
get upset|gets upset|got upset|got upset/gotten upset|getting upset|sich aufregen|5|u
get worked up|gets worked up|got worked up|got worked up/gotten worked up|getting worked up|sich aufregen|5|u
chuck|chucks|chucked|chucked|chucking|schmeißen|5|
get along|gets along|got along|got along/gotten along|getting along|sich vertragen, auskommen|5|u
make up|makes up|made up|made up|making up|sich vertragen|5|u
go back|goes back|went back|gone back|going back|zurückgehen|5|u
come later|comes later|came later|come later|coming later|nachkommen|5|u
purr|purrs|purred|purred|purring|schnurren|5|
succeed|succeeds|succeeded|succeeded|succeeding|gelingen, Erfolg haben|5|
approach|approaches|approached|approached|approaching|sich nähern|5|
come closer|comes closer|came closer|come closer|coming closer|sich nähern|5|u
divorce|divorces|divorced|divorced|divorcing|scheiden|5|
lure|lures|lured|lured|luring|locken|5|
cough|coughs|coughed|coughed|coughing|husten|5|
praise|praises|praised|praised|praising|loben|5|
stay overnight|stays overnight|stayed overnight|stayed overnight|staying overnight|übernachten|5|
spend the night|spends the night|spent the night|spent the night|spending the night|übernachten|5|u
stay the night|stays the night|stayed the night|stayed the night|staying the night|übernachten|5|
call off|calls off|called off|called off|calling off|absagen|5|
starve|starves|starved|starved|starving|verhungern, hungern|5|
starve to death|starves to death|starved to death|starved to death|starving to death|verhungern|5|
stir|stirs|stirred|stirred|stirring|rühren, umrühren|5|
show off|shows off|showed off|shown off/showed off|showing off|angeben|5|u
state|states|stated|stated|stating|angeben|5|
indicate|indicates|indicated|indicated|indicating|angeben, blinken|5|
brag|brags|bragged|bragged|bragging|angeben|5|
furnish|furnishes|furnished|furnished|furnishing|einrichten|5|
tidy|tidies|tidied|tidied|tidying|aufräumen|5|
whistle|whistles|whistled|whistled|whistling|pfeifen|5|
score|scores|scored|scored|scoring|erzielen|5|
lend out|lends out|lent out|lent out|lending out|verleihen|5|u
rent out|rents out|rented out|rented out|renting out|vermieten, verleihen|5|
award|awards|awarded|awarded|awarding|verleihen|5|
publish|publishes|published|published|publishing|veröffentlichen, herausbringen|5|
wash up|washes up|washed up|washed up|washing up|abspülen, abwaschen|5|
do the dishes|does the dishes|did the dishes|done the dishes|doing the dishes|abspülen, abwaschen|5|u
distract|distracts|distracted|distracted|distracting|ablenken|5|
read aloud|reads aloud|read aloud|read aloud|reading aloud|vorlesen|5|u
read out|reads out|read out|read out|reading out|vorlesen|5|u
read to|reads to|read to|read to|reading to|vorlesen|5|u
pour|pours|poured|poured|pouring|gießen, schütten|5|
water|waters|watered|watered|watering|gießen|5|
scare|scares|scared|scared|scaring|erschrecken|5|
frighten|frightens|frightened|frightened|frightening|erschrecken|5|
startle|startles|startled|startled|startling|erschrecken|5|
tremble|trembles|trembled|trembled|trembling|zittern|5|
shake|shakes|shook|shaken|shaking|zittern|5|u
shiver|shivers|shivered|shivered|shivering|zittern|5|
book|books|booked|booked|booking|buchen, reservieren|5|
punish|punishes|punished|punished|punishing|bestrafen, strafen|5|
break down|breaks down|broke down|broken down|breaking down|kaputtgehen|5|u
turn on|turns on|turned on|turned on|turning on|einschalten, anmachen|5|
switch on|switches on|switched on|switched on|switching on|einschalten, anmachen|5|
catch a cold|catches a cold|caught a cold|caught a cold|catching a cold|sich erkälten|5|u
refuse|refuses|refused|refused|refusing|ablehnen, sich weigern|5|
unite|unites|united|united|uniting|vereinen, vereinigen|5|
barbecue|barbecues|barbecued|barbecued|barbecuing|grillen|5|
grill|grills|grilled|grilled|grilling|grillen|5|
have a barbecue|has a barbecue|had a barbecue|had a barbecue|having a barbecue|grillen|5|u
take a shortcut|takes a shortcut|took a shortcut|taken a shortcut|taking a shortcut|abkürzen|5|u
shorten|shortens|shortened|shortened|shortening|abkürzen|5|
abbreviate|abbreviates|abbreviated|abbreviated|abbreviating|abkürzen|5|
change trains|changes trains|changed trains|changed trains|changing trains|umsteigen|5|
hug|hugs|hugged|hugged|hugging|umarmen|5|
mislead|misleads|misled|misled|misleading|täuschen|5|u
justify|justifies|justified|justified|justifying|rechtfertigen, begründen|5|
burst|bursts|burst|burst|bursting|platzen|5|u
pop|pops|popped|popped|popping|platzen|5|
fry|fries|fried|fried|frying|braten|5|
cheat|cheats|cheated|cheated|cheating|betrügen, schummeln|5|
sparkle|sparkles|sparkled|sparkled|sparkling|perlen, funkeln, glitzern|5|
pet|pets|petted|petted|petting|streicheln|5|
stroke|strokes|stroked|stroked|stroking|streicheln|5|
have a fight|has a fight|had a fight|had a fight|having a fight|sich prügeln|5|u
cheer|cheers|cheered|cheered|cheering|jubeln|5|
rejoice|rejoices|rejoiced|rejoiced|rejoicing|jubeln|5|
sweat|sweats|sweated/sweat|sweated/sweat|sweating|schwitzen|5|u
reduce|reduces|reduced|reduced|reducing|reduzieren, verringern, drosseln|5|
crack|cracks|cracked|cracked|cracking|knacken|5|
wrestle|wrestles|wrestled|wrestled|wrestling|ringen|5|
adapt|adapts|adapted|adapted|adapting|anpassen|5|
whine|whines|whined|whined|whining|jammern, wimmern, winseln|5|
wave|waves|waved|waved|waving|winken, schwenken|5|
put down|puts down|put down|put down|putting down|abstellen|5|u
harass|harasses|harassed|harassed|harassing|belästigen|5|
activate|activates|activated|activated|activating|aktivieren|5|
have breakfast|has breakfast|had breakfast|had breakfast|having breakfast|frühstücken|5|u
eat breakfast|eats breakfast|ate breakfast|eaten breakfast|eating breakfast|frühstücken|5|u
bark|barks|barked|barked|barking|bellen|5|
refund|refunds|refunded|refunded|refunding|erstatten|5|
reimburse|reimburses|reimbursed|reimbursed|reimbursing|erstatten|5|
hum|hums|hummed|hummed|humming|summen, brummen, surren|5|
govern|governs|governed|governed|governing|regieren|5|
reign|reigns|reigned|reigned|reigning|herrschen, regieren|5|
contradict|contradicts|contradicted|contradicted|contradicting|widersprechen|5|
scold|scolds|scolded|scolded|scolding|schimpfen|5|
sew|sews|sewed|sewn/sewed|sewing|nähen|5|u
fill in|fills in|filled in|filled in|filling in|ausfüllen|5|
fill out|fills out|filled out|filled out|filling out|ausfüllen|5|
hesitate|hesitates|hesitated|hesitated|hesitating|zögern|5|
interpret|interprets|interpreted|interpreted|interpreting|deuten, interpretieren|5|
resist|resists|resisted|resisted|resisting|widerstehen|5|
knit|knits|knitted/knit|knitted/knit|knitting|stricken|5|u
hack|hacks|hacked|hacked|hacking|hacken|5|
slam|slams|slammed|slammed|slamming|zuschlagen|5|
intervene|intervenes|intervened|intervened|intervening|eingreifen, einschreiten, intervenieren|5|
swallow|swallows|swallowed|swallowed|swallowing|schlucken|5|
prevail|prevails|prevailed|prevailed|prevailing|herrschen|5|
ensure|ensures|ensured|ensured|ensuring|sicherstellen|5|
analyze|analyzes|analyzed|analyzed|analyzing|analysieren|5|
rain|rains|rained|rained|raining|regnen|5|i
type|types|typed|typed|typing|tippen|5|
tap|taps|tapped|tapped|tapping|tippen|5|
do magic|does magic|did magic|done magic|doing magic|zaubern|5|u
get by|gets by|got by|got by/gotten by|getting by|auskommen|5|u
denounce|denounces|denounced|denounced|denouncing|verurteilen|5|
clap|claps|clapped|clapped|clapping|klatschen|5|
congratulate|congratulates|congratulated|congratulated|congratulating|gratulieren, beglückwünschen|5|
light|lights|lit/lighted|lit/lighted|lighting|anzünden, zünden|5|u
set on fire|sets on fire|set on fire|set on fire|setting on fire|anzünden|5|u
dress up|dresses up|dressed up|dressed up|dressing up|sich verkleiden, verkleiden|5|
stare|stares|stared|stared|staring|starren|5|
perceive|perceives|perceived|perceived|perceiving|wahrnehmen|5|s
explode|explodes|exploded|exploded|exploding|explodieren|5|
comfort|comforts|comforted|comforted|comforting|trösten|5|
console|consoles|consoled|consoled|consoling|trösten|5|
suspend|suspends|suspended|suspended|suspending|aussetzen|5|
swear|swears|swore|sworn|swearing|schwören, beschwören, fluchen|5|u
withdraw|withdraws|withdrew|withdrawn|withdrawing|abheben|5|u
write down|writes down|wrote down|written down|writing down|aufschreiben, schreiben|6|u
gamble|gambles|gambled|gambled|gambling|zocken, pokern, spielen|6|
drag|drags|dragged|dragged|dragging|schleppen, ziehen|6|
look after|looks after|looked after|looked after|looking after|hüten, sich kümmern|6|
beg|begs|begged|begged|begging|betteln, flehen, bitten|6|
vote|votes|voted|voted|voting|abstimmen, wählen|6|
consider|considers|considered|considered|considering|berücksichtigen, überlegen, betrachten|6|
require|requires|required|required|requiring|erfordern, verlangen, benötigen|6|
educate|educates|educated|educated|educating|erziehen, bilden, ausbilden|6|
emphasize|emphasizes|emphasized|emphasized|emphasizing|betonen, hervorheben, unterstreichen|6|
evaluate|evaluates|evaluated|evaluated|evaluating|bewerten, beurteilen|6|
pick|picks|picked|picked|picking|pflücken, aussuchen, auswählen|6|
cooperate|cooperates|cooperated|cooperated|cooperating|kooperieren, zusammenarbeiten|6|
ruin|ruins|ruined|ruined|ruining|versauen, verderben|6|
rinse|rinses|rinsed|rinsed|rinsing|spülen, abspülen|6|
suffice|suffices|sufficed|sufficed|sufficing|ausreichen, genügen|6|i
awaken|awakens|awakened|awakened|awakening|erwecken, erwachen|6|
demonstrate|demonstrates|demonstrated|demonstrated|demonstrating|demonstrieren|6|
get gas|gets gas|got gas|got gas/gotten gas|getting gas|tanken|6|u
strive|strives|strove/strived|striven/strived|striving|streben, trachten|6|u
guard|guards|guarded|guarded|guarding|hüten|6|
revise|revises|revised|revised|revising|überdenken, überarbeiten|6|
admire|admires|admired|admired|admiring|bewundern|6|
bleed|bleeds|bled|bled|bleeding|bluten|6|u
lug|lugs|lugged|lugged|lugging|schleppen|6|
tow|tows|towed|towed|towing|schleppen|6|
wrap|wraps|wrapped|wrapped|wrapping|einpacken, verpacken|6|
pack up|packs up|packed up|packed up|packing up|einpacken|6|
accelerate|accelerates|accelerated|accelerated|accelerating|beschleunigen|6|
honor|honors|honored|honored|honoring|würdigen|6|
kneel|kneels|knelt/kneeled|knelt/kneeled|kneeling|knien|6|u
lean|leans|leaned/leant|leaned/leant|leaning|lehnen, anlehnen|6|u
exaggerate|exaggerates|exaggerated|exaggerated|exaggerating|übertreiben|6|
ignite|ignites|ignited|ignited|igniting|zünden, entzünden|6|
prefer|prefers|preferred|preferred|preferring|bevorzugen, vorziehen|6|s
navigate|navigates|navigated|navigated|navigating|schiffen, navigieren|6|
acquire|acquires|acquired|acquired|acquiring|erwerben|6|
mess up|messes up|messed up|messed up|messing up|versauen, verhauen|6|
screw up|screws up|screwed up|screwed up|screwing up|versauen|6|
drown|drowns|drowned|drowned|drowning|ertrinken, ertränken, ersaufen|6|
pay off|pays off|paid off|paid off|paying off|sich lohnen|6|ui
grin|grins|grinned|grinned|grinning|grinsen|6|
whisper|whispers|whispered|whispered|whispering|flüstern, tuscheln|6|
roar|roars|roared|roared|roaring|brüllen, dröhnen|6|
explore|explores|explored|explored|exploring|erforschen, erkunden|6|
underestimate|underestimates|underestimated|underestimated|underestimating|unterschätzen|6|
distrust|distrusts|distrusted|distrusted|distrusting|misstrauen|6|
bloom|blooms|bloomed|bloomed|blooming|blühen|6|i
blossom|blossoms|blossomed|blossomed|blossoming|blühen|6|i
provoke|provokes|provoked|provoked|provoking|provozieren|6|
extend|extends|extended|extended|extending|verlängern|6|
install|installs|installed|installed|installing|installieren|6|
deny|denies|denied|denied|denying|bestreiten, abstreiten|6|
go on a trip|goes on a trip|went on a trip|gone on a trip|going on a trip|verreisen|6|u
go away|goes away|went away|gone away|going away|verreisen|6|u
accommodate|accommodates|accommodated|accommodated|accommodating|unterbringen|6|
toast|toasts|toasted|toasted|toasting|anstoßen, rösten|6|
clink glasses|clinks glasses|clinked glasses|clinked glasses|clinking glasses|anstoßen|6|
bump into|bumps into|bumped into|bumped into|bumping into|anstoßen|6|
overtake|overtakes|overtook|overtaken|overtaking|überholen|6|u
suppress|suppresses|suppressed|suppressed|suppressing|unterdrücken|6|
weigh|weighs|weighed|weighed|weighing|wiegen, lasten|6|
surf|surfs|surfed|surfed|surfing|surfen|6|
stink|stinks|stank/stunk|stunk|stinking|stinken|6|u
play games|plays games|played games|played games|playing games|zocken|6|
grieve|grieves|grieved|grieved|grieving|trauern|6|
mourn|mourns|mourned|mourned|mourning|trauern|6|
undergo|undergoes|underwent|undergone|undergoing|durchmachen|6|u
run around|runs around|ran around|run around|running around|herumlaufen|6|u
walk around|walks around|walked around|walked around|walking around|herumlaufen|6|
creep|creeps|crept|crept|creeping|kriechen|6|u
rub|rubs|rubbed|rubbed|rubbing|reiben, scheuern|6|
flush|flushes|flushed|flushed|flushing|spülen|6|
penetrate|penetrates|penetrated|penetrated|penetrating|dringen, durchdringen, vordringen|6|
give reasons|gives reasons|gave reasons|given reasons|giving reasons|begründen|6|u
accomplish|accomplishes|accomplished|accomplished|accomplishing|verwirklichen|6|
attain|attains|attained|attained|attaining|verwirklichen|6|
hover|hovers|hovered|hovered|hovering|schweben|6|
excite|excites|excited|excited|exciting|erregen|6|
maintain|maintains|maintained|maintained|maintaining|beibehalten|6|
repay|repays|repaid|repaid|repaying|zurückzahlen|6|u
satisfy|satisfies|satisfied|satisfied|satisfying|befriedigen, zufriedenstellen|6|
reserve|reserves|reserved|reserved|reserving|reservieren|6|
renovate|renovates|renovated|renovated|renovating|renovieren|6|
break in|breaks in|broke in|broken in|breaking in|einbrechen|6|u
burgle|burgles|burgled|burgled|burgling|einbrechen|6|
intimidate|intimidates|intimidated|intimidated|intimidating|einschüchtern|6|
formulate|formulates|formulated|formulated|formulating|formulieren, erarbeiten|6|
disguise|disguises|disguised|disguised|disguising|verkleiden|6|
pretend|pretends|pretended|pretended|pretending|vorgeben, vortäuschen, heucheln|6|
specify|specifies|specified|specified|specifying|vorgeben|6|
eavesdrop|eavesdrops|eavesdropped|eavesdropped|eavesdropping|lauschen|6|
warm|warms|warmed|warmed|warming|aufwärmen, wärmen|6|
abide|abides|abided|abided|abiding|ausstehen|6|
tighten|tightens|tightened|tightened|tightening|spannen|6|
call back|calls back|called back|called back|calling back|zurückrufen|6|
freeze|freezes|froze|frozen|freezing|frieren, einfrieren|6|u
put together|puts together|put together|put together|putting together|zusammensetzen, zusammenstellen|6|u
breathe in|breathes in|breathed in|breathed in|breathing in|einatmen|6|
exhibit|exhibits|exhibited|exhibited|exhibiting|ausstellen|6|
incorporate|incorporates|incorporated|incorporated|incorporating|einbauen|6|
confuse|confuses|confused|confused|confusing|verwirren, irritieren|6|
induce|induces|induced|induced|inducing|einleiten, herbeiführen|6|
lighten|lightens|lightened|lightened|lightening|entlasten|6|
integrate|integrates|integrated|integrated|integrating|integrieren, einfügen|6|
testify|testifies|testified|testified|testifying|bezeugen|6|
buckle up|buckles up|buckled up|buckled up|buckling up|sich anschnallen, anschnallen|6|
depart|departs|departed|departed|departing|abreisen, abfahren|6|
convict|convicts|convicted|convicted|convicting|überführen|6|
gain weight|gains weight|gained weight|gained weight|gaining weight|zunehmen|6|
put on weight|puts on weight|put on weight|put on weight|putting on weight|zunehmen|6|u
hang out|hangs out|hung out|hung out|hanging out|rumhängen|6|u
hang around|hangs around|hung around|hung around|hanging around|rumhängen|6|u
reply|replies|replied|replied|replying|erwidern, antworten|7|
wipe|wipes|wiped|wiped|wiping|wischen, abwischen, putzen|7|
reveal|reveals|revealed|revealed|revealing|offenbaren, preisgeben, verraten|7|
liberate|liberates|liberated|liberated|liberating|freilassen, befreien|7|
adjust|adjusts|adjusted|adjusted|adjusting|verstellen, einstellen|7|
include|includes|included|included|including|einschließen, enthalten|7|
unload|unloads|unloaded|unloaded|unloading|entladen, ausladen, ausräumen|7|
assess|assesses|assessed|assessed|assessing|einschätzen, beurteilen|7|
manufacture|manufactures|manufactured|manufactured|manufacturing|fertigen, herstellen|7|
embrace|embraces|embraced|embraced|embracing|umfassen, umarmen|7|
beat up|beats up|beat up|beaten up|beating up|verhauen, prügeln|7|u
expose|exposes|exposed|exposed|exposing|enthüllen, aussetzen|7|
portray|portrays|portrayed|portrayed|portraying|wiedergeben, schildern|7|
merge|merges|merged|merged|merging|übergehen, verschmelzen, zusammenlegen|7|
relieve|relieves|relieved|relieved|relieving|lindern|7|
dismount|dismounts|dismounted|dismounted|dismounting|absteigen|7|
giggle|giggles|giggled|giggled|giggling|kichern|7|
compel|compels|compelled|compelled|compelling|erzwingen|7|
get away|gets away|got away|got away/gotten away|getting away|davonkommen|7|u
quake|quakes|quaked|quaked|quaking|beben, erzittern|7|
bribe|bribes|bribed|bribed|bribing|bestechen|7|
warm up|warms up|warmed up|warmed up|warming up|wärmen|7|
undermine|undermines|undermined|undermined|undermining|untergraben|7|
iron|irons|ironed|ironed|ironing|bügeln|7|
cherish|cherishes|cherished|cherished|cherishing|hegen|7|
stabilize|stabilizes|stabilized|stabilized|stabilizing|stabilisieren|7|
anger|angers|angered|angered|angering|verärgern|7|
disdain|disdains|disdained|disdained|disdaining|verachten|7|
nod|nods|nodded|nodded|nodding|nicken|7|
audition|auditions|auditioned|auditioned|auditioning|vorsprechen, vorsingen, vorspielen|7|
redeem|redeems|redeemed|redeemed|redeeming|einlösen, erlösen|7|
sneeze|sneezes|sneezed|sneezed|sneezing|niesen|7|
ponder|ponders|pondered|pondered|pondering|grübeln|7|
reconstruct|reconstructs|reconstructed|reconstructed|reconstructing|rekonstruieren|7|
eliminate|eliminates|eliminated|eliminated|eliminating|eliminieren, abschaffen|7|
astonish|astonishes|astonished|astonished|astonishing|erstaunen|7|
amaze|amazes|amazed|amazed|amazing|erstaunen|7|
compile|compiles|compiled|compiled|compiling|zusammenstellen|7|
fake|fakes|faked|faked|faking|fälschen, vortäuschen|7|
reward|rewards|rewarded|rewarded|rewarding|belohnen|7|
appoint|appoints|appointed|appointed|appointing|ernennen|7|
chirp|chirps|chirped|chirped|chirping|zwitschern|7|
scatter|scatters|scattered|scattered|scattering|streuen, zerstreuen|7|
sprinkle|sprinkles|sprinkled|sprinkled|sprinkling|streuen|7|
preach|preaches|preached|preached|preaching|predigen|7|
curse|curses|cursed|cursed|cursing|fluchen|7|
patch|patches|patched|patched|patching|flicken|7|
fall apart|falls apart|fell apart|fallen apart|falling apart|zerfallen|7|u
crumble|crumbles|crumbled|crumbled|crumbling|zerfallen|7|
decay|decays|decayed|decayed|decaying|zerfallen|7|
twitch|twitches|twitched|twitched|twitching|zucken|7|
blow dry|blows dry|blew dry|blown dry|blowing dry|föhnen|7|u
call on|calls on|called on|called on|calling on|auffordern|7|
lock in|locks in|locked in|locked in|locking in|einschließen|7|
forge|forges|forged|forged|forging|fälschen|7|
squat|squats|squatted|squatted|squatting|hocken|7|
suck|sucks|sucked|sucked|sucking|lutschen|7|
block|blocks|blocked|blocked|blocking|verstellen, verstopfen|7|
stew|stews|stewed|stewed|stewing|schmoren|7|
braise|braises|braised|braised|braising|schmoren|7|
affect|affects|affected|affected|affecting|beeinflussen, beeinträchtigen|7|
wash the dishes|washes the dishes|washed the dishes|washed the dishes|washing the dishes|abwaschen|7|
imitate|imitates|imitated|imitated|imitating|nachmachen, nachahmen|7|
copy|copies|copied|copied|copying|nachmachen|7|
linger|lingers|lingered|lingered|lingering|verweilen|7|
dictate|dictates|dictated|dictated|dictating|vorschreiben|7|
confess|confesses|confessed|confessed|confessing|beichten|7|
wiggle|wiggles|wiggled|wiggled|wiggling|wackeln|7|
evacuate|evacuates|evacuated|evacuated|evacuating|evakuieren|7|
lurk|lurks|lurked|lurked|lurking|lauern|7|
growl|growls|growled|growled|growling|knurren|7|
plunder|plunders|plundered|plundered|plundering|ausrauben|7|
unravel|unravels|unraveled/unravelled|unraveled/unravelled|unraveling/unravelling|entschlüsseln|7|
hiss|hisses|hissed|hissed|hissing|zischen, fauchen|7|
uncover|uncovers|uncovered|uncovered|uncovering|aufdecken, enthüllen|7|
speculate|speculates|speculated|speculated|speculating|spekulieren|7|
tip|tips|tipped|tipped|tipping|kippen, Trinkgeld geben|7|
infect|infects|infected|infected|infecting|anstecken, infizieren|7|
restrict|restricts|restricted|restricted|restricting|begrenzen, einschränken|7|
collapse|collapses|collapsed|collapsed|collapsing|zusammenbrechen|7|
plead|pleads|pleaded|pleaded|pleading|flehen|7|
despair|despairs|despaired|despaired|despairing|verzweifeln|7|
trumpet|trumpets|trumpeted|trumpeted|trumpeting|trompeten|7|
prosper|prospers|prospered|prospered|prospering|gedeihen|7|
stimulate|stimulates|stimulated|stimulated|stimulating|anregen, stimulieren, befruchten|7|
encourage|encourages|encouraged|encouraged|encouraging|anregen|7|
worship|worships|worshiped|worshiped|worshiping|verehren|7|
itch|itches|itched|itched|itching|jucken|7|i
stumble|stumbles|stumbled|stumbled|stumbling|stolpern|7|
nibble|nibbles|nibbled|nibbled|nibbling|knabbern|7|
rebuild|rebuilds|rebuilt|rebuilt|rebuilding|umbauen|7|u
remodel|remodels|remodeled/remodelled|remodeled/remodelled|remodeling/remodelling|umbauen|7|
confiscate|confiscates|confiscated|confiscated|confiscating|beschlagnahmen|7|
seize|seizes|seized|seized|seizing|beschlagnahmen|7|
smuggle|smuggles|smuggled|smuggled|smuggling|schmuggeln|7|
peel|peels|peeled|peeled|peeling|schälen|7|
throb|throbs|throbbed|throbbed|throbbing|pochen|7|
rewrite|rewrites|rewrote|rewritten|rewriting|umschreiben|7|u
paraphrase|paraphrases|paraphrased|paraphrased|paraphrasing|umschreiben|7|
bless|blesses|blessed|blessed|blessing|segnen|7|
filter|filters|filtered|filtered|filtering|filtern|7|
compete|competes|competed|competed|competing|konkurrieren|7|
vie|vies|vied|vied|vying|konkurrieren|7|
sob|sobs|sobbed|sobbed|sobbing|schluchzen|7|
pound|pounds|pounded|pounded|pounding|hämmern|7|
blend|blends|blended|blended|blending|vermischen|7|
set|sets|set|set|setting|setzen, stellen|8|u
fix|fixes|fixed|fixed|fixing|fixieren, reparieren, festsetzen|8|
beep|beeps|beeped|beeped|beeping|piepen, hupen|8|
loosen|loosens|loosened|loosened|loosening|lockern, auflockern, lösen|8|
hold up|holds up|held up|held up|holding up|vorhalten, aufhalten|8|u
consume|consumes|consumed|consumed|consuming|verzehren|8|
pinpoint|pinpoints|pinpointed|pinpointed|pinpointing|lokalisieren|8|
tingle|tingles|tingled|tingled|tingling|kribbeln|8|
exhale|exhales|exhaled|exhaled|exhaling|ausatmen|8|
breathe out|breathes out|breathed out|breathed out|breathing out|ausatmen|8|
nudge|nudges|nudged|nudged|nudging|schubsen|8|
recruit|recruits|recruited|recruited|recruiting|rekrutieren, anwerben|8|
humiliate|humiliates|humiliated|humiliated|humiliating|demütigen, erniedrigen|8|
pinch|pinches|pinched|pinched|pinching|kneifen|8|
derive|derives|derived|derived|deriving|ableiten|8|
divert|diverts|diverted|diverted|diverting|ableiten|8|
cope|copes|coped|coped|coping|zurechtkommen|8|
dash|dashes|dashed|dashed|dashing|sausen|8|
fling|flings|flung|flung|flinging|schleudern|8|u
misunderstand|misunderstands|misunderstood|misunderstood|misunderstanding|missverstehen|8|u
google|googles|googled|googled|googling|googeln|8|
summarize|summarizes|summarized|summarized|summarizing|zusammenfassen|8|
alert|alerts|alerted|alerted|alerting|alarmieren|8|
blur|blurs|blurred|blurred|blurring|verwischen, verschleiern, verschwimmen|8|
overwhelm|overwhelms|overwhelmed|overwhelmed|overwhelming|überwältigen, überrennen, erdrücken|8|
swing|swings|swung|swung|swinging|schwenken, pendeln|8|u
commute|commutes|commuted|commuted|commuting|pendeln|8|
stride|strides|strode|stridden|striding|schreiten|8|u
sigh|sighs|sighed|sighed|sighing|seufzen|8|
throttle|throttles|throttled|throttled|throttling|drosseln|8|
boom|booms|boomed|boomed|booming|dröhnen|8|
envy|envies|envied|envied|envying|beneiden|8|s
jingle|jingles|jingled|jingled|jingling|klirren, klimpern|8|
mobilize|mobilizes|mobilized|mobilized|mobilizing|mobilisieren|8|
grapple|grapples|grappled|grappled|grappling|anpacken|8|
try on|tries on|tried on|tried on|trying on|anprobieren|8|
dominate|dominates|dominated|dominated|dominating|dominieren|8|
sabotage|sabotages|sabotaged|sabotaged|sabotaging|sabotieren|8|
bend down|bends down|bent down|bent down|bending down|sich bücken|8|u
illustrate|illustrates|illustrated|illustrated|illustrating|verdeutlichen|8|
clot|clots|clotted|clotted|clotting|klumpen|8|
dial the wrong number|dials the wrong number|dialed the wrong number|dialed the wrong number|dialing the wrong number|sich verwählen|8|
deepen|deepens|deepened|deepened|deepening|vertiefen|8|
smooth|smooths|smoothed|smoothed|smoothing|glätten|8|
prescribe|prescribes|prescribed|prescribed|prescribing|verschreiben|8|
groan|groans|groaned|groaned|groaning|ächzen|8|
flash|flashes|flashed|flashed|flashing|blinken|8|
endorse|endorses|endorsed|endorsed|endorsing|befürworten, gutheißen|8|
succumb|succumbs|succumbed|succumbed|succumbing|erliegen|8|
flutter|flutters|fluttered|fluttered|fluttering|flattern|8|
simulate|simulates|simulated|simulated|simulating|simulieren|8|
snow|snows|snowed|snowed|snowing|schneien|8|i
pay in|pays in|paid in|paid in|paying in|einzahlen|8|u
deposit|deposits|deposited|deposited|depositing|einzahlen|8|
generate|generates|generated|generated|generating|generieren|8|
minimize|minimizes|minimized|minimized|minimizing|minimieren|8|
dig up|digs up|dug up|dug up|digging up|ausgraben|8|u
mow|mows|mowed|mown/mowed|mowing|mähen|8|u
thunder|thunders|thundered|thundered|thundering|donnern|8|i
vary|varies|varied|varied|varying|schwanken, variieren|8|
decipher|deciphers|deciphered|deciphered|deciphering|entziffern|8|
tame|tames|tamed|tamed|taming|zähmen|8|
dispel|dispels|dispelled|dispelled|dispelling|verjagen|8|
regain|regains|regained|regained|regaining|zurückgewinnen|8|
scratch|scratches|scratched|scratched|scratching|ritzen|8|
sniff|sniffs|sniffed|sniffed|sniffing|schnüffeln, schnuppern|8|
construct|constructs|constructed|constructed|constructing|konstruieren, erbauen|8|
falter|falters|faltered|faltered|faltering|stocken|8|
whip|whips|whipped|whipped|whipping|peitschen|8|
nurture|nurtures|nurtured|nurtured|nurturing|nähren, schüren|8|
subdue|subdues|subdued|subdued|subduing|bändigen|8|
crawl|crawls|crawled|crawled|crawling|krabbeln|8|
camouflage|camouflages|camouflaged|camouflaged|camouflaging|tarnen|8|
glow|glows|glowed|glowed|glowing|glühen|8|
browse|browses|browsed|browsed|browsing|stöbern, grasen|8|
rummage|rummages|rummaged|rummaged|rummaging|stöbern|8|
applaud|applauds|applauded|applauded|applauding|applaudieren|8|
joke|jokes|joked|joked|joking|spaßen|8|
rethink|rethinks|rethought|rethought|rethinking|umdenken|8|u
meditate|meditates|meditated|meditated|meditating|meditieren|8|
contemplate|contemplates|contemplated|contemplated|contemplating|nachdenken über|8|
diminish|diminishes|diminished|diminished|diminishing|mindern|8|
yawn|yawns|yawned|yawned|yawning|gähnen|8|
dump|dumps|dumped|dumped|dumping|abladen|8|
regulate|regulates|regulated|regulated|regulating|regulieren|8|
cram|crams|crammed|crammed|cramming|pauken, stopfen|8|
limp|limps|limped|limped|limping|lahmen, hinken|8|
squeeze|squeezes|squeezed|squeezed|squeezing|quetschen|8|
expand|expands|expanded|expanded|expanding|ausweiten, vergrößern|9|
inspect|inspects|inspected|inspected|inspecting|inspizieren, kontrollieren|9|
soothe|soothes|soothed|soothed|soothing|besänftigen, beruhigen|9|
stroll|strolls|strolled|strolled|strolling|bummeln, spazieren|9|
intend|intends|intended|intended|intending|beabsichtigen, vorhaben|9|
roast|roasts|roasted|roasted|roasting|rösten, braten|9|
deceive|deceives|deceived|deceived|deceiving|verleiten, betrügen|9|
tend|tends|tended|tended|tending|tendieren, hüten|9|
brood|broods|brooded|brooded|brooding|brüten, grübeln|9|
mend|mends|mended|mended|mending|kitten, ausbessern, flicken|9|
convert|converts|converted|converted|converting|konvertieren, umbauen|9|
blink|blinks|blinked|blinked|blinking|blinzeln, blinken|9|
carve|carves|carved|carved|carving|schnitzen, ritzen|9|
tickle|tickles|tickled|tickled|tickling|kitzeln|9|
kindle|kindles|kindled|kindled|kindling|entfachen|9|
isolate|isolates|isolated|isolated|isolating|eingrenzen|9|
optimize|optimizes|optimized|optimized|optimizing|optimieren|9|
announce|announces|announced|announced|announcing|ansagen, bekanntgeben|9|
retrieve|retrieves|retrieved|retrieved|retrieving|abrufen|9|
dry|dries|dried|dried|drying|abtrocknen|9|
dry the dishes|dries the dishes|dried the dishes|dried the dishes|drying the dishes|abtrocknen|9|
shed|sheds|shed|shed|shedding|vergießen|9|u
escalate|escalates|escalated|escalated|escalating|eskalieren|9|i
predict|predicts|predicted|predicted|predicting|voraussagen|9|
proclaim|proclaims|proclaimed|proclaimed|proclaiming|ausrufen|9|
oil|oils|oiled|oiled|oiling|ölen|9|
decorate|decorates|decorated|decorated|decorating|dekorieren|9|
hatch|hatches|hatched|hatched|hatching|schlüpfen, ausbrüten|9|
revive|revives|revived|revived|reviving|wiederbeleben|9|
nag|nags|nagged|nagged|nagging|nörgeln|9|
lift up|lifts up|lifted up|lifted up|lifting up|hochheben|9|
grunt|grunts|grunted|grunted|grunting|grunzen|9|
sharpen|sharpens|sharpened|sharpened|sharpening|schärfen|9|
hush|hushes|hushed|hushed|hushing|verstummen|9|
redo|redoes|redid|redone|redoing|herrichten|9|u
stamp|stamps|stamped|stamped|stamping|stempeln|9|
irritate|irritates|irritated|irritated|irritating|irritieren|9|
interact|interacts|interacted|interacted|interacting|interagieren|9|
behold|beholds|beheld|beheld|beholding|erblicken|9|u
pour out|pours out|poured out|poured out|pouring out|ausschütten|9|
spill|spills|spilled/spilt|spilled/spilt|spilling|ausschütten|9|u
modify|modifies|modified|modified|modifying|modifizieren|9|
recharge|recharges|recharged|recharged|recharging|nachladen|9|
bowl|bowls|bowled|bowled|bowling|kegeln|9|
go bowling|goes bowling|went bowling|gone bowling|going bowling|kegeln|9|u
bully|bullies|bullied|bullied|bullying|schikanieren|9|
exploit|exploits|exploited|exploited|exploiting|ausbeuten|9|
clog|clogs|clogged|clogged|clogging|verstopfen|9|
perish|perishes|perished|perished|perishing|umkommen|9|
reproduce|reproduces|reproduced|reproduced|reproducing|reproduzieren|9|
discredit|discredits|discredited|discredited|discrediting|diskreditieren|9|
sulk|sulks|sulked|sulked|sulking|schmollen|9|
redirect|redirects|redirected|redirected|redirecting|umleiten|9|
mock|mocks|mocked|mocked|mocking|spotten|9|
consult|consults|consulted|consulted|consulting|konsultieren|9|
emit|emits|emitted|emitted|emitting|ausstoßen, ausstrahlen|9|
disperse|disperses|dispersed|dispersed|dispersing|zerstreuen|9|
swirl|swirls|swirled|swirled|swirling|wirbeln|9|
fade out|fades out|faded out|faded out|fading out|ausblenden|9|
comprehend|comprehends|comprehended|comprehended|comprehending|auffassen|9|
rumble|rumbles|rumbled|rumbled|rumbling|grollen, rumpeln|9|
intrigue|intrigues|intrigued|intrigued|intriguing|faszinieren|9|
style|styles|styled|styled|styling|frisieren|9|
listen in|listens in|listened in|listened in|listening in|mithören|9|
crunch|crunches|crunched|crunched|crunching|knirschen|9|
inhabit|inhabits|inhabited|inhabited|inhabiting|bewohnen|9|
vibrate|vibrates|vibrated|vibrated|vibrating|vibrieren|9|
unlock|unlocks|unlocked|unlocked|unlocking|aufschließen|10|
scrub|scrubs|scrubbed|scrubbed|scrubbing|scheuern, putzen|10|
alter|alters|altered|altered|altering|abändern, ändern|10|
dismiss|dismisses|dismissed|dismissed|dismissing|verwerfen, abtun, entlassen|10|
emerge|emerges|emerged|emerged|emerging|hervorgehen, entstehen, auftauchen|10|
add|adds|added|added|adding|hinzufügen|10|
rip|rips|ripped|ripped|ripping|zerfetzen, reißen|10|
howl|howls|howled|howled|howling|jaulen, heulen|10|
bind|binds|bound|bound|binding|festbinden, binden|10|u
hinder|hinders|hindered|hindered|hindering|hemmen, hindern|10|
conjure|conjures|conjured|conjured|conjuring|heraufbeschwören, zaubern, beschwören|10|
wrap up|wraps up|wrapped up|wrapped up|wrapping up|einwickeln, einpacken|10|
chop|chops|chopped|chopped|chopping|hacken|10|
lessen|lessens|lessened|lessened|lessening|vermindern|10|
reject|rejects|rejected|rejected|rejecting|zurückweisen|10|
brighten|brightens|brightened|brightened|brightening|erhellen|10|
loathe|loathes|loathed|loathed|loathing|verabscheuen|10|s
weave|weaves|wove|woven|weaving|weben|10|u
assign|assigns|assigned|assigned|assigning|zuweisen|10|
pause|pauses|paused|paused|pausing|innehalten|10|
squint|squints|squinted|squinted|squinting|schielen|10|
thwart|thwarts|thwarted|thwarted|thwarting|vereiteln|10|
burrow|burrows|burrowed|burrowed|burrowing|buddeln|10|
sprout|sprouts|sprouted|sprouted|sprouting|sprießen|10|i
triumph|triumphs|triumphed|triumphed|triumphing|triumphieren|10|
extract|extracts|extracted|extracted|extracting|extrahieren|10|
retaliate|retaliates|retaliated|retaliated|retaliating|sich rächen|10|
rebel|rebels|rebelled|rebelled|rebelling|rebellieren|10|
utilize|utilizes|utilized|utilized|utilizing|benutzen|10|
restore|restores|restored|restored|restoring|wiederherstellen|10|
infiltrate|infiltrates|infiltrated|infiltrated|infiltrating|infiltrieren, einschleusen|10|
chatter|chatters|chattered|chattered|chattering|rattern, schwatzen, schnattern|10|
spit out|spits out|spat out/spit out|spat out/spit out|spitting out|ausspucken|10|u
vacuum|vacuums|vacuumed|vacuumed|vacuuming|staubsaugen|10|
inject|injects|injected|injected|injecting|injizieren|10|
foresee|foresees|foresaw|foreseen|foreseeing|voraussehen|10|u
have a picnic|has a picnic|had a picnic|had a picnic|having a picnic|picknicken|10|u
picnic|picnics|picnicked|picnicked|picnicking|picknicken|10|
authorize|authorizes|authorized|authorized|authorizing|genehmigen, bewilligen|10|
subtract|subtracts|subtracted|subtracted|subtracting|abziehen|10|
heat|heats|heated|heated|heating|erhitzen, heizen|10|
appease|appeases|appeased|appeased|appeasing|beschwichtigen|10|
soak up|soaks up|soaked up|soaked up|soaking up|aufsaugen|10|
absorb|absorbs|absorbed|absorbed|absorbing|aufsaugen|10|
collide|collides|collided|collided|colliding|kollidieren|10|
glitter|glitters|glittered|glittered|glittering|glitzern|10|
confront|confronts|confronted|confronted|confronting|gegenübertreten|10|
hoard|hoards|hoarded|hoarded|hoarding|bunkern|10|
quack|quacks|quacked|quacked|quacking|quaken|10|
swell|swells|swelled|swollen/swelled|swelling|anschwellen|10|u
swell up|swells up|swelled up|swollen up/swelled up|swelling up|anschwellen|10|u
communicate|communicates|communicated|communicated|communicating|kommunizieren|10|
classify|classifies|classified|classified|classifying|einordnen|10|
affirm|affirms|affirmed|affirmed|affirming|bekräftigen|10|
disarm|disarms|disarmed|disarmed|disarming|entwaffnen|10|
maximize|maximizes|maximized|maximized|maximizing|maximieren|10|
slumber|slumbers|slumbered|slumbered|slumbering|schlummern|10|
wink|winks|winked|winked|winking|zwinkern|10|
refine|refines|refined|refined|refining|verfeinern|10|
bluff|bluffs|bluffed|bluffed|bluffing|bluffen|10|
zoom|zooms|zoomed|zoomed|zooming|zoomen|10|
conserve|conserves|conserved|conserved|conserving|konservieren|10|
nest|nests|nested|nested|nesting|nisten|10|
revere|reveres|revered|revered|revering|verehren|10|
cringe|cringes|cringed|cringed|cringing|zusammenzucken|10|
dribble|dribbles|dribbled|dribbled|dribbling|sabbern|10|
sever|severs|severed|severed|severing|durchtrennen|10|
recycle|recycles|recycled|recycled|recycling|recyceln|10|
entertain|entertains|entertained|entertained|entertaining|unterhalten, bewirten|10|
mop|mops|mopped|mopped|mopping|aufwischen|10|
mop up|mops up|mopped up|mopped up|mopping up|aufwischen|10|
blush|blushes|blushed|blushed|blushing|erröten|10|
pant|pants|panted|panted|panting|hecheln|10|
assimilate|assimilates|assimilated|assimilated|assimilating|assimilieren|10|
snitch|snitches|snitched|snitched|snitching|petzen|10|
soften|softens|softened|softened|softening|erweichen|10|
cultivate|cultivates|cultivated|cultivated|cultivating|kultivieren|10|
descend|descends|descended|descended|descending|herabsteigen, abstammen|10|
heal up|heals up|healed up|healed up|healing up|verheilen|10|
unleash|unleashes|unleashed|unleashed|unleashing|entfesseln|10|
flicker|flickers|flickered|flickered|flickering|flackern|10|
surround|surrounds|surrounded|surrounded|surrounding|umgeben, umzingeln|10|
barricade|barricades|barricaded|barricaded|barricading|verbarrikadieren|10|
pawn|pawns|pawned|pawned|pawning|verpfänden|10|
eradicate|eradicates|eradicated|eradicated|eradicating|ausmerzen|10|
moo|moos|mooed|mooed|mooing|muhen|10|
rectify|rectifies|rectified|rectified|rectifying|richtigstellen|10|
puff|puffs|puffed|puffed|puffing|qualmen|10|
incite|incites|incited|incited|inciting|aufhetzen|10|
demolish|demolishes|demolished|demolished|demolishing|demolieren|10|
wilt|wilts|wilted|wilted|wilting|welken|10|
wade|wades|waded|waded|wading|waten|10|
rev up|revs up|revved up|revved up|revving up|aufpeppen|10|
expel|expels|expelled|expelled|expelling|ausschließen, hinauswerfen|10|
`;
