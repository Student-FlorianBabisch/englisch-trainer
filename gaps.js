// Lückentexte: "## Titel | Stufe", Text mit {Lücken}, "+ falsche Wörter", "= deutsche Übersetzung"
const GAPS = `
## Mein Morgen | leicht
I {wake} up at seven o'clock. First I take a {shower}, then I make {coffee}. I eat bread with {butter} and jam. At eight I {leave} the house and walk to the {bus} stop.
+ window, sleep
= Ich wache um sieben Uhr auf. Zuerst dusche ich, dann koche ich Kaffee. Ich esse Brot mit Butter und Marmelade. Um acht verlasse ich das Haus und gehe zur Bushaltestelle.
## Meine Familie | leicht
My name is Anna and I am sixty years {old}. I have two {children}, a son and a {daughter}. My son is {married} and lives in Hamburg. My daughter {works} in a hospital. We {see} each other at Christmas.
+ child, table
= Ich heiße Anna und bin sechzig Jahre alt. Ich habe zwei Kinder, einen Sohn und eine Tochter. Mein Sohn ist verheiratet und wohnt in Hamburg. Meine Tochter arbeitet in einem Krankenhaus. Wir sehen uns an Weihnachten.
## Im Supermarkt | leicht
I need to buy some food. I write a shopping {list} and take my {bag}. In the {supermarket} I buy a bottle of {milk}, six eggs and a loaf of {bread}. At the checkout I {pay} with my card.
+ sell, shoes
= Ich muss Lebensmittel einkaufen. Ich schreibe eine Einkaufsliste und nehme meine Tasche. Im Supermarkt kaufe ich eine Flasche Milch, sechs Eier und ein Brot. An der Kasse bezahle ich mit Karte.
## Das Wetter | leicht
In winter it is very {cold} and sometimes it {snows}. In spring the {flowers} grow. In summer the sun {shines} and we go to the {beach}. In autumn the {leaves} fall from the trees.
+ hot, fish
= Im Winter ist es sehr kalt und manchmal schneit es. Im Frühling wachsen die Blumen. Im Sommer scheint die Sonne und wir gehen an den Strand. Im Herbst fallen die Blätter von den Bäumen.
## Unser Hund | leicht
We have a small brown {dog}. His {name} is Bruno. Every day I go for a {walk} with him in the park. He likes to {catch} his ball. He {barks} when somebody is at the door. At night he {sleeps} next to my bed.
+ cat, flies
= Wir haben einen kleinen braunen Hund. Er heißt Bruno. Jeden Tag gehe ich mit ihm im Park spazieren. Er fängt gern seinen Ball. Er bellt, wenn jemand an der Tür ist. Nachts schläft er neben meinem Bett.
## In der Küche | leicht
Today I am making tomato {soup}. First I wash the tomatoes and {cut} them with a sharp {knife}. I {put} everything in a big {pot}. I add a little {salt} and pepper. After twenty minutes the soup is ready.
+ spoon, bed
= Heute mache ich Tomatensuppe. Zuerst wasche ich die Tomaten und schneide sie mit einem scharfen Messer. Ich gebe alles in einen großen Topf. Ich füge ein wenig Salz und Pfeffer hinzu. Nach zwanzig Minuten ist die Suppe fertig.
## Meine Wohnung | leicht
I live in a {flat} on the second {floor}. It has three {rooms}, a kitchen and a bathroom. In the living room there is a comfortable {sofa}. I sleep in the {bedroom}. From the balcony I can {see} the park.
+ car, eat
= Ich wohne in einer Wohnung im zweiten Stock. Sie hat drei Zimmer, eine Küche und ein Bad. Im Wohnzimmer steht ein bequemes Sofa. Ich schlafe im Schlafzimmer. Vom Balkon aus kann ich den Park sehen.
## Die Geburtstagsfeier | leicht
Yesterday was my {birthday}. My friends {came} to my house and {brought} me presents. We ate chocolate {cake} and drank coffee. Later we {danced} and sang. It was a wonderful {day}.
+ bring, sad
= Gestern war mein Geburtstag. Meine Freunde kamen zu mir nach Hause und brachten mir Geschenke. Wir aßen Schokoladenkuchen und tranken Kaffee. Später tanzten und sangen wir. Es war ein wunderbarer Tag.
## Im Café | leicht
The {waiter} brings us the menu. I {order} a cappuccino and my friend would {like} a cup of tea. We also share a {piece} of cake. After an hour we ask for the {bill}. We leave a small {tip} because the service was good.
+ doctor, cook
= Der Kellner bringt uns die Karte. Ich bestelle einen Cappuccino und meine Freundin möchte eine Tasse Tee. Wir teilen uns auch ein Stück Kuchen. Nach einer Stunde bitten wir um die Rechnung. Wir geben ein kleines Trinkgeld, weil die Bedienung gut war.
## Am Bahnhof | mittel
Our train {leaves} at ten past nine from {platform} four. We still have to buy two {tickets}. The woman at the counter tells us that the train is ten minutes {late}. So we {wait} on a bench and {drink} a coffee.
+ early, plane
= Unser Zug fährt um zehn nach neun von Gleis vier ab. Wir müssen noch zwei Fahrkarten kaufen. Die Frau am Schalter sagt uns, dass der Zug zehn Minuten Verspätung hat. Also warten wir auf einer Bank und trinken einen Kaffee.
## Am Flughafen | mittel
At the airport we first go to the check-in desk. I show my {passport} and give them my {suitcase}. I would like a {seat} by the window. After the security {check} we walk to the {gate}. Finally the plane {takes} off.
+ kitchen, ship
= Am Flughafen gehen wir zuerst zum Check-in-Schalter. Ich zeige meinen Pass und gebe meinen Koffer ab. Ich hätte gern einen Platz am Fenster. Nach der Sicherheitskontrolle gehen wir zum Gate. Endlich hebt das Flugzeug ab.
## Im Hotel | mittel
We have {booked} a double {room} for three nights. The man at the reception gives us the {key} and tells us that {breakfast} is from seven to ten. The room is quiet, but the shower is {broken}. We call the reception, and they {fix} it quickly.
+ sold, music
= Wir haben ein Doppelzimmer für drei Nächte gebucht. Der Mann an der Rezeption gibt uns den Schlüssel und sagt, dass es von sieben bis zehn Frühstück gibt. Das Zimmer ist ruhig, aber die Dusche ist kaputt. Wir rufen die Rezeption an und sie reparieren sie schnell.
## Beim Arzt | mittel
I don't {feel} well today. I have a sore {throat} and a high {fever}. The doctor {looks} into my mouth. She says that I should stay in {bed} and drink a lot of tea. She also gives me a {prescription} for the pharmacy.
+ healthy, money
= Ich fühle mich heute nicht wohl. Ich habe Halsschmerzen und hohes Fieber. Die Ärztin schaut mir in den Mund. Sie sagt, dass ich im Bett bleiben und viel Tee trinken soll. Sie gibt mir auch ein Rezept für die Apotheke.
## Ein Tag am Meer | mittel
Last summer we {spent} a week by the sea. Every day we {swam} in the warm water. The children {built} a big sandcastle. In the evening we {watched} the sunset. I also {wrote} some postcards. We didn't {want} to go home.
+ swim, winter
= Letzten Sommer haben wir eine Woche am Meer verbracht. Jeden Tag schwammen wir im warmen Wasser. Die Kinder bauten eine große Sandburg. Abends schauten wir uns den Sonnenuntergang an. Ich schrieb auch ein paar Postkarten. Wir wollten nicht nach Hause.
## Der verlorene Schlüssel | mittel
When I {came} home yesterday, I couldn't {find} my key. I looked in my bag and in all my {pockets}. Then I {called} my neighbour, because she has a second key. She {opened} the door for me. My key was on the {kitchen} table.
+ close, finds
= Als ich gestern nach Hause kam, konnte ich meinen Schlüssel nicht finden. Ich schaute in meiner Tasche und in all meinen Hosentaschen nach. Dann rief ich meine Nachbarin an, weil sie einen zweiten Schlüssel hat. Sie öffnete mir die Tür. Mein Schlüssel lag auf dem Küchentisch.
## Kleidung kaufen | mittel
I am looking for a new winter {coat}. The first one is too {small}, so I ask for a bigger {size}. The second one {fits} perfectly, but it is quite {expensive}. Luckily, it is on {sale} this week.
+ cheap, soup
= Ich suche einen neuen Wintermantel. Der erste ist zu klein, also frage ich nach einer größeren Größe. Der zweite passt perfekt, ist aber ziemlich teuer. Zum Glück ist er diese Woche im Angebot.
## Der Weg zum Museum | mittel
Excuse me, how do I {get} to the museum? Go straight {ahead} and turn {left} at the traffic lights. Then {cross} the bridge. The museum is on the right, {next} to the church. It is only a ten-minute {walk}.
+ never, tree
= Entschuldigung, wie komme ich zum Museum? Gehen Sie geradeaus und biegen Sie an der Ampel links ab. Überqueren Sie dann die Brücke. Das Museum ist auf der rechten Seite, neben der Kirche. Es sind nur zehn Minuten zu Fuß.
## Im Garten | mittel
My grandmother {loves} her garden. In spring she {plants} tomatoes and beans. She {waters} them every evening when it doesn't {rain}. In August everything is {ripe}. Then she {makes} jam from the strawberries and cherries.
+ watch, blue
= Meine Großmutter liebt ihren Garten. Im Frühling pflanzt sie Tomaten und Bohnen. Sie gießt sie jeden Abend, wenn es nicht regnet. Im August ist alles reif. Dann macht sie aus den Erdbeeren und Kirschen Marmelade.
## Der neue Job | mittel
Tom has {found} a new job in a bank. He {started} on the first of March. His {colleagues} are friendly and his boss is very {patient}. He has to get up {earlier} than before, but he {earns} more money.
+ patients, bread
= Tom hat eine neue Stelle in einer Bank gefunden. Er hat am ersten März angefangen. Seine Kollegen sind freundlich und sein Chef ist sehr geduldig. Er muss früher aufstehen als vorher, aber er verdient mehr Geld.
## Am Telefon | mittel
Hello, this is Maria {speaking}. Can I talk to Mr Brown, please? I'm {sorry}, he is not in the {office} today. Would you like to leave a {message}? Yes, please. Could you ask him to call me {back}? My {number} is on his desk.
+ letter, door
= Hallo, hier spricht Maria. Kann ich bitte mit Herrn Brown sprechen? Es tut mir leid, er ist heute nicht im Büro. Möchten Sie eine Nachricht hinterlassen? Ja, bitte. Könnten Sie ihn bitten, mich zurückzurufen? Meine Nummer liegt auf seinem Schreibtisch.
## Zeiten: gestern, heute, morgen | knifflig
Yesterday I {went} to the dentist. Today I am {staying} at home and reading a book. Tomorrow I {will} visit my sister. She has {lived} in Bremen since 2015. When we were young, we {used} to share a room. If the weather is good, we can {eat} outside.
+ go, lives
= Gestern war ich beim Zahnarzt. Heute bleibe ich zu Hause und lese ein Buch. Morgen werde ich meine Schwester besuchen. Sie wohnt seit 2015 in Bremen. Als wir jung waren, teilten wir uns ein Zimmer. Wenn das Wetter gut ist, können wir draußen essen.
## Kleine Wörter: in, on, at | knifflig
The concert is {on} Friday evening. It starts {at} eight and takes place {in} an old church. I am going there {with} my sister. We are travelling {by} train, because we don't want to look {for} a parking space.
+ under, since
= Das Konzert ist am Freitagabend. Es beginnt um acht und findet in einer alten Kirche statt. Ich gehe mit meiner Schwester hin. Wir fahren mit dem Zug, weil wir keinen Parkplatz suchen wollen.
## Sätze verbinden | knifflig
I wanted to go for a walk, {but} it was raining. I stayed at home {because} I didn't have an umbrella. {While} I was cooking, my friend called. She asked me {if} I was free on Sunday. I said yes, {although} I was tired. {After} the call I went to bed.
+ ago, than
= Ich wollte spazieren gehen, aber es regnete. Ich blieb zu Hause, weil ich keinen Regenschirm hatte. Während ich kochte, rief meine Freundin an. Sie fragte mich, ob ich am Sonntag Zeit habe. Ich sagte ja, obwohl ich müde war. Nach dem Anruf ging ich ins Bett.
## Vergleiche | knifflig
My brother is three years {older} than me, but I am {taller}. He thinks that London is the {best} city in the world. For me it is {too} loud. A house there is {much} more expensive {than} in our town.
+ most, as
= Mein Bruder ist drei Jahre älter als ich, aber ich bin größer. Er findet, dass London die beste Stadt der Welt ist. Mir ist es zu laut. Ein Haus ist dort viel teurer als in unserer Stadt.
## Ein Brief aus dem Urlaub | knifflig
Dear Sabine, we {are} having a great time in Scotland. We have already {seen} two castles and a famous lake. The people are friendly, but they {speak} very fast! Yesterday we got {lost} in the mountains. I am {looking} forward to {seeing} you soon. Love, Petra
+ see, saw
= Liebe Sabine, wir haben eine tolle Zeit in Schottland. Wir haben schon zwei Burgen und einen berühmten See gesehen. Die Leute sind freundlich, aber sie sprechen sehr schnell! Gestern haben wir uns in den Bergen verlaufen. Ich freue mich darauf, dich bald zu sehen. Alles Liebe, Petra
## Die kaputte Waschmaschine | knifflig
Our washing {machine} has stopped working. We {bought} it only two years ago. I called the company, and they {promised} to send someone. The man {should} be here at noon, but he hasn't {arrived} yet. I hope it can be {repaired}.
+ buy, arrive
= Unsere Waschmaschine funktioniert nicht mehr. Wir haben sie erst vor zwei Jahren gekauft. Ich habe die Firma angerufen und sie haben versprochen, jemanden zu schicken. Der Mann sollte mittags hier sein, ist aber noch nicht angekommen. Ich hoffe, sie kann repariert werden.
## Im Zoo | leicht
Today we go to the {zoo}. The elephants are very {big} and the mice are very {small}. The monkeys {climb} in the trees. My granddaughter {buys} an ice cream. We stay for three {hours}.
+ read, chairs
= Heute gehen wir in den Zoo. Die Elefanten sind sehr groß und die Mäuse sehr klein. Die Affen klettern in den Bäumen. Meine Enkelin kauft ein Eis. Wir bleiben drei Stunden.
## Meine Woche | leicht
On Monday I {go} to the gym. On Tuesday I {clean} the house. On Wednesday I {cook} for my neighbours. On Friday I {play} cards with friends. On Sunday I {read} a book and do nothing else.
+ lamp, green
= Am Montag gehe ich ins Fitnessstudio. Am Dienstag putze ich das Haus. Am Mittwoch koche ich für meine Nachbarn. Am Freitag spiele ich Karten mit Freunden. Am Sonntag lese ich ein Buch und mache sonst nichts.
## Farben | leicht
The sky is {blue} and the grass is {green}. Snow is {white} and coal is {black}. A lemon is {yellow}. A ripe tomato is {red}.
+ loud, seven
= Der Himmel ist blau und das Gras ist grün. Schnee ist weiß und Kohle ist schwarz. Eine Zitrone ist gelb. Eine reife Tomate ist rot.
## Unsere Katze | leicht
Our {cat} is called Mimi. She {drinks} a little water and {eats} fish. During the day she {sleeps} on the sofa. At night she {catches} mice. She has a long {tail}.
+ writes, book
= Unsere Katze heißt Mimi. Sie trinkt ein wenig Wasser und frisst Fisch. Tagsüber schläft sie auf dem Sofa. Nachts fängt sie Mäuse. Sie hat einen langen Schwanz.
## Beim Frühstück | leicht
I am {hungry}, so I make breakfast. I boil two {eggs} and cut some {bread}. My husband drinks a {cup} of tea. The children want orange {juice}. We all {sit} at the kitchen table.
+ tired, shoe
= Ich habe Hunger, also mache ich Frühstück. Ich koche zwei Eier und schneide etwas Brot. Mein Mann trinkt eine Tasse Tee. Die Kinder möchten Orangensaft. Wir sitzen alle am Küchentisch.
## In der Schule | leicht
The {teacher} writes a word on the board. The {pupils} read it aloud. Then they open their {books}. Lisa has a {question} and raises her hand. At one o'clock the {lesson} is over and everybody goes {home}.
+ beach, butter
= Die Lehrerin schreibt ein Wort an die Tafel. Die Schüler lesen es laut vor. Dann öffnen sie ihre Bücher. Lisa hat eine Frage und hebt die Hand. Um ein Uhr ist die Stunde vorbei und alle gehen nach Hause.
## Im Park | leicht
The {sun} is shining and it is {warm}. Two children are {playing} with a ball. An old man is sitting on a {bench}. He is {feeding} the birds. I lie in the grass and {listen} to music.
+ cold, plate
= Die Sonne scheint und es ist warm. Zwei Kinder spielen mit einem Ball. Ein alter Mann sitzt auf einer Bank. Er füttert die Vögel. Ich liege im Gras und höre Musik.
## Meine Freundin Julia | leicht
Julia is my best {friend}. We have known each other for twenty {years}. She has short brown {hair} and blue {eyes}. She {laughs} a lot. We often {drink} coffee together.
+ enemy, spoon
= Julia ist meine beste Freundin. Wir kennen uns seit zwanzig Jahren. Sie hat kurze braune Haare und blaue Augen. Sie lacht viel. Wir trinken oft zusammen Kaffee.
## Körper und Sport | leicht
I {run} in the park every morning. After that my {legs} are tired. Then I {drink} a big glass of water. Sport is good for the {heart}. When my back {hurts}, I do yoga.
+ eats, window
= Ich laufe jeden Morgen im Park. Danach sind meine Beine müde. Dann trinke ich ein großes Glas Wasser. Sport ist gut für das Herz. Wenn mein Rücken wehtut, mache ich Yoga.
## Die Uhrzeit | leicht
Excuse me, what {time} is it? It is half {past} three. Oh, I am {late}! My bus leaves in five {minutes}. Don't worry, the bus {stop} is just around the {corner}.
+ apples, slow
= Entschuldigung, wie spät ist es? Es ist halb vier. Oh, ich bin spät dran! Mein Bus fährt in fünf Minuten. Keine Sorge, die Bushaltestelle ist gleich um die Ecke.
## Kleidung im Winter | leicht
It is {snowing} outside. I put on my warm {coat} and my {boots}. I also need a hat and a {scarf}. My hands are cold, but I can't find my {gloves}. They are {under} the chair!
+ raining, swimsuit
= Draußen schneit es. Ich ziehe meinen warmen Mantel und meine Stiefel an. Ich brauche auch eine Mütze und einen Schal. Meine Hände sind kalt, aber ich finde meine Handschuhe nicht. Sie liegen unter dem Stuhl!
## Auf dem Markt | leicht
Every Saturday I go to the {market}. The fruit is {fresh} and not expensive. I buy a kilo of {apples} and some strawberries. The man {gives} me a cherry to try. It tastes {sweet}. I carry everything home in my {basket}.
+ takes, sour
= Jeden Samstag gehe ich auf den Markt. Das Obst ist frisch und nicht teuer. Ich kaufe ein Kilo Äpfel und ein paar Erdbeeren. Der Mann gibt mir eine Kirsche zum Probieren. Sie schmeckt süß. Ich trage alles in meinem Korb nach Hause.
## Abends zu Hause | leicht
In the evening I {watch} TV or read. My husband {washes} the dishes. We {turn} off the lights at eleven. Before that I {brush} my teeth. I close my eyes and {fall} asleep quickly.
+ open, table
= Abends sehe ich fern oder lese. Mein Mann spült das Geschirr. Um elf machen wir das Licht aus. Vorher putze ich mir die Zähne. Ich schließe die Augen und schlafe schnell ein.
## Auf dem Bauernhof | leicht
My uncle has a {farm}. He has ten {cows} and they give milk. The {chickens} lay eggs every day. The {horse} is brown and very strong. In the morning my uncle gets up {early} to {feed} the animals.
+ late, lions
= Mein Onkel hat einen Bauernhof. Er hat zehn Kühe und sie geben Milch. Die Hühner legen jeden Tag Eier. Das Pferd ist braun und sehr stark. Morgens steht mein Onkel früh auf, um die Tiere zu füttern.
## Das neue Fahrrad | leicht
Paul has a new {bike}. It is red and very {fast}. He {rides} to school every day. Today he has a flat {tyre}. His father {helps} him, and soon the bike is {ready} again.
+ slow, hat
= Paul hat ein neues Fahrrad. Es ist rot und sehr schnell. Er fährt jeden Tag damit zur Schule. Heute hat er einen Platten. Sein Vater hilft ihm, und bald ist das Fahrrad wieder bereit.
## Obst und Gemüse | leicht
Carrots are {orange} and healthy. Rabbits {love} them. I put {onions} into the soup, and they make me {cry}. For dessert we eat {strawberries} with cream. A banana is easy to {peel}.
+ hate, blue
= Karotten sind orange und gesund. Kaninchen lieben sie. Ich gebe Zwiebeln in die Suppe, und sie bringen mich zum Weinen. Zum Nachtisch essen wir Erdbeeren mit Sahne. Eine Banane lässt sich leicht schälen.
## Ein Regentag | leicht
It is {raining} and the streets are {wet}. I take my {umbrella} with me. My shoes are not dry, so my {feet} are cold. At home I make a hot {tea}. Then I sit by the {window} and look at the clouds.
+ dry, ears
= Es regnet und die Straßen sind nass. Ich nehme meinen Regenschirm mit. Meine Schuhe sind nicht trocken, deshalb sind meine Füße kalt. Zu Hause mache ich mir einen heißen Tee. Dann sitze ich am Fenster und schaue die Wolken an.
## Zahlen und Alter | leicht
My mother is {eighty} years old. Her {birthday} is in April. She was {born} in a small village. She has three {sons} and one daughter. The {youngest} is my brother Tim. He is {forty}.
+ cheap, tables
= Meine Mutter ist achtzig Jahre alt. Ihr Geburtstag ist im April. Sie wurde in einem kleinen Dorf geboren. Sie hat drei Söhne und eine Tochter. Der Jüngste ist mein Bruder Tim. Er ist vierzig.
## Im Schwimmbad | leicht
On Saturdays we go to the swimming {pool}. The {water} is not too cold. I can {swim} quite well. My grandson is still {learning}. After an hour we take a {shower}. Then we {dry} our hair and go home.
+ cook, river
= Samstags gehen wir ins Schwimmbad. Das Wasser ist nicht zu kalt. Ich kann ziemlich gut schwimmen. Mein Enkel lernt es noch. Nach einer Stunde duschen wir. Dann trocknen wir uns die Haare und gehen nach Hause.
## Mein Zimmer | leicht
My room is small but {cosy}. The bed is {next} to the wall. There is a {lamp} on the desk. My clothes are in the {wardrobe}. I have many {pictures} on the wall. On the floor there is a soft {carpet}.
+ sandwich, loud
= Mein Zimmer ist klein, aber gemütlich. Das Bett steht an der Wand. Auf dem Schreibtisch steht eine Lampe. Meine Kleider sind im Kleiderschrank. Ich habe viele Bilder an der Wand. Auf dem Boden liegt ein weicher Teppich.
## Ein Brief an Oma | leicht
{Dear} Grandma, thank you for the {present}. The sweater {fits} me well. We are all fine. School is a bit {boring}, but I have many friends. I will {visit} you in the summer. Many {kisses}, Leo
+ cheap, dog
= Liebe Oma, danke für das Geschenk. Der Pullover passt mir gut. Uns geht es allen gut. Die Schule ist ein bisschen langweilig, aber ich habe viele Freunde. Ich besuche dich im Sommer. Viele Küsse, Leo
## Berufe | leicht
A {doctor} helps sick people. A {baker} makes bread. A {pilot} flies a plane. A {waiter} brings food to the table. A {farmer} works in the fields. A {hairdresser} cuts hair.
+ kitchen, ticket
= Eine Ärztin hilft kranken Menschen. Ein Bäcker macht Brot. Ein Pilot fliegt ein Flugzeug. Ein Kellner bringt Essen an den Tisch. Ein Bauer arbeitet auf den Feldern. Eine Friseurin schneidet Haare.
## Weihnachten | leicht
At {Christmas} the whole family comes together. We decorate the {tree} with candles and balls. The children {sing} songs. After {dinner} we open the presents. Outside it is {dark} and quiet. I love this time of {year}.
+ Easter, swim
= An Weihnachten kommt die ganze Familie zusammen. Wir schmücken den Baum mit Kerzen und Kugeln. Die Kinder singen Lieder. Nach dem Abendessen öffnen wir die Geschenke. Draußen ist es dunkel und still. Ich liebe diese Zeit des Jahres.
## Der Einkauf in der Bäckerei | leicht
Good morning, I would {like} four rolls, please. {Anything} else? Yes, a {piece} of cheesecake. That's six euros {fifty}. Here are ten euros. Thank you, here is your {change}. Have a nice {day}!
+ night, shoe
= Guten Morgen, ich hätte gern vier Brötchen, bitte. Sonst noch etwas? Ja, ein Stück Käsekuchen. Das macht sechs Euro fünfzig. Hier sind zehn Euro. Danke, hier ist Ihr Wechselgeld. Schönen Tag noch!
## Jahreszeiten im Garten | leicht
In {spring} the first flowers come out. In {summer} we eat outside in the evening sun. In {autumn} we pick the apples and the leaves turn brown. In {winter} the garden sleeps under the {snow}. Only the {birds} still visit us.
+ Monday, fork
= Im Frühling kommen die ersten Blumen heraus. Im Sommer essen wir draußen in der Abendsonne. Im Herbst pflücken wir die Äpfel und die Blätter werden braun. Im Winter schläft der Garten unter dem Schnee. Nur die Vögel besuchen uns noch.
## Mein Bruder Max | leicht
My {brother} Max is very tall. He {plays} the guitar in a band. He is not {married}, but he has a girlfriend. They {live} in a small flat. On weekends he {sleeps} until noon. He {hates} getting up early.
+ sister, sells
= Mein Bruder Max ist sehr groß. Er spielt Gitarre in einer Band. Er ist nicht verheiratet, aber er hat eine Freundin. Sie wohnen in einer kleinen Wohnung. Am Wochenende schläft er bis mittags. Er hasst es, früh aufzustehen.
## Pizza backen | leicht
Tonight we are making {pizza}. First we need flour, water and a little {oil}. We put tomato sauce and {cheese} on top. My son wants {mushrooms} too. The {oven} is already hot. After fifteen minutes we can {eat}.
+ fridge, soap
= Heute Abend machen wir Pizza. Zuerst brauchen wir Mehl, Wasser und ein wenig Öl. Wir geben Tomatensoße und Käse darauf. Mein Sohn möchte auch Pilze. Der Ofen ist schon heiß. Nach fünfzehn Minuten können wir essen.
## Im Bus | leicht
The bus is {full} and I can't find a {seat}. A young man {stands} up for me. That is very {kind} of him. I {thank} him and sit down. At the next stop many people get {off}.
+ empty, sings
= Der Bus ist voll und ich finde keinen Platz. Ein junger Mann steht für mich auf. Das ist sehr nett von ihm. Ich danke ihm und setze mich. An der nächsten Haltestelle steigen viele Leute aus.
## Wo ist meine Brille? | leicht
I can't {find} my glasses. They are not {on} the table. They are not {in} my bag. Without them I can't {read} the newspaper. My husband {laughs}. My glasses are on my {head}!
+ foot, hear
= Ich finde meine Brille nicht. Sie ist nicht auf dem Tisch. Sie ist nicht in meiner Tasche. Ohne sie kann ich die Zeitung nicht lesen. Mein Mann lacht. Meine Brille ist auf meinem Kopf!
## Babysitten | leicht
Tonight I look after my {grandson}. He is only two years {old}. First we {build} a tower with blocks. Then I {read} him a story. He is {tired}, but he doesn't want to {sleep}.
+ hungry, break
= Heute Abend passe ich auf meinen Enkel auf. Er ist erst zwei Jahre alt. Zuerst bauen wir einen Turm aus Klötzen. Dann lese ich ihm eine Geschichte vor. Er ist müde, aber er will nicht schlafen.
## Beim Friseur | mittel
I have an {appointment} at ten o'clock. The hairdresser asks how {short} I want my hair. Just a little {shorter}, please. First she {washes} my hair, then she cuts it. In the {mirror} I can see the result. I am very {happy} with it.
+ angry, spoon
= Ich habe um zehn Uhr einen Termin. Die Friseurin fragt, wie kurz ich meine Haare möchte. Nur ein bisschen kürzer, bitte. Zuerst wäscht sie mir die Haare, dann schneidet sie sie. Im Spiegel kann ich das Ergebnis sehen. Ich bin sehr zufrieden damit.
## Beim Zahnarzt | mittel
My {tooth} has been hurting for two days. I {call} the dentist and get an appointment. In the {waiting} room I read a magazine. The dentist says, {open} your mouth, please. There is a small {hole}. After the treatment I must not {eat} for two hours.
+ close, nose
= Mein Zahn tut seit zwei Tagen weh. Ich rufe beim Zahnarzt an und bekomme einen Termin. Im Wartezimmer lese ich eine Zeitschrift. Der Zahnarzt sagt: Öffnen Sie bitte den Mund. Da ist ein kleines Loch. Nach der Behandlung darf ich zwei Stunden nichts essen.
## Der Umzug | mittel
We are {moving} to a new flat next week. There are {boxes} everywhere. Our friends {help} us to carry the furniture. The sofa is so {heavy} that we need four people. I have already {packed} the books. I will {miss} our old neighbours.
+ light, sold
= Wir ziehen nächste Woche in eine neue Wohnung. Überall stehen Kisten. Unsere Freunde helfen uns, die Möbel zu tragen. Das Sofa ist so schwer, dass wir vier Leute brauchen. Die Bücher habe ich schon eingepackt. Ich werde unsere alten Nachbarn vermissen.
## Ein Picknick | mittel
On Sunday we {had} a picnic by the lake. I {made} sandwiches and a potato salad. Tom {forgot} the plates, so we ate with our hands. Suddenly dark {clouds} appeared. We {ran} to the car, but we got completely {wet}.
+ run, dry
= Am Sonntag machten wir ein Picknick am See. Ich machte Sandwiches und einen Kartoffelsalat. Tom vergaß die Teller, also aßen wir mit den Händen. Plötzlich tauchten dunkle Wolken auf. Wir rannten zum Auto, wurden aber völlig nass.
## Auf der Autobahn | mittel
We are {stuck} in a traffic jam. Nothing is {moving}. My wife {turns} on the radio. They say that there was an {accident} near Frankfurt. The children are {bored} in the back. We will arrive two hours {later} than planned.
+ earlier, asleep
= Wir stecken im Stau. Nichts bewegt sich. Meine Frau macht das Radio an. Sie sagen, dass es bei Frankfurt einen Unfall gab. Die Kinder langweilen sich hinten. Wir werden zwei Stunden später als geplant ankommen.
## Ein Besuch im Museum | mittel
The museum is {closed} on Mondays, so we went on Tuesday. {Admission} was free for children. A guide {told} us a lot about the paintings. You are not {allowed} to touch anything. My favourite {picture} showed a stormy sea. In the {shop} I bought two postcards.
+ said, river
= Das Museum ist montags geschlossen, also gingen wir am Dienstag hin. Der Eintritt war für Kinder frei. Ein Führer erzählte uns viel über die Gemälde. Man darf nichts anfassen. Mein Lieblingsbild zeigte ein stürmisches Meer. Im Laden kaufte ich zwei Postkarten.
## Das Vorstellungsgespräch | mittel
Tomorrow I have a job {interview}. I am a little {nervous}. I have {ironed} my best shirt. I will {arrive} ten minutes early. My sister says that I should {smile} and ask questions. I really {hope} that I get the job.
+ cry, lunch
= Morgen habe ich ein Vorstellungsgespräch. Ich bin ein bisschen nervös. Ich habe mein bestes Hemd gebügelt. Ich werde zehn Minuten früher kommen. Meine Schwester sagt, dass ich lächeln und Fragen stellen soll. Ich hoffe wirklich, dass ich die Stelle bekomme.
## Eine Hochzeit | mittel
My cousin got {married} last Saturday. The bride {wore} a long white dress. Many guests {cried} in the church. After dinner everybody {danced}. The {cake} had three layers. We {took} a lot of photos.
+ take, divorced
= Meine Cousine hat letzten Samstag geheiratet. Die Braut trug ein langes weißes Kleid. Viele Gäste weinten in der Kirche. Nach dem Abendessen tanzten alle. Die Torte hatte drei Etagen. Wir machten viele Fotos.
## Kochen für Gäste | mittel
We have {invited} six people for dinner. One of them is a {vegetarian}, so I won't use any {meat}. I {try} a new recipe from the internet. The sauce is too {salty}, so I add some cream. At seven the first guests {ring} the bell.
+ sugary, sing
= Wir haben sechs Leute zum Essen eingeladen. Einer davon ist Vegetarier, also verwende ich kein Fleisch. Ich probiere ein neues Rezept aus dem Internet aus. Die Soße ist zu salzig, also gebe ich etwas Sahne dazu. Um sieben klingeln die ersten Gäste.
## Auf der Bank | mittel
I would like to open an {account}. The woman asks me for my {passport}. I have to {fill} in a form and {sign} it. She explains how I can {transfer} money online. My new {card} will arrive in a week.
+ river, sing
= Ich möchte ein Konto eröffnen. Die Frau fragt mich nach meinem Pass. Ich muss ein Formular ausfüllen und unterschreiben. Sie erklärt mir, wie ich online Geld überweisen kann. Meine neue Karte kommt in einer Woche.
## Beim Tierarzt | mittel
Our dog has been {limping} since yesterday. We take him to the {vet}. She {examines} his leg carefully. Luckily nothing is {broken}. He needs {rest} and a small bandage. On the way home he gets a {treat}.
+ sings, floor
= Unser Hund hinkt seit gestern. Wir bringen ihn zur Tierärztin. Sie untersucht sein Bein sorgfältig. Zum Glück ist nichts gebrochen. Er braucht Ruhe und einen kleinen Verband. Auf dem Heimweg bekommt er ein Leckerli.
## Im Kino | mittel
We want to {see} a comedy at the cinema. The film {starts} at quarter past eight. I {buy} the tickets and my son gets the popcorn. We sit in the {last} row. The film is so {funny} that we laugh the whole time. {Afterwards} we go for a pizza.
+ sad, sell
= Wir wollen im Kino eine Komödie sehen. Der Film beginnt um Viertel nach acht. Ich kaufe die Karten und mein Sohn holt das Popcorn. Wir sitzen in der letzten Reihe. Der Film ist so lustig, dass wir die ganze Zeit lachen. Danach gehen wir Pizza essen.
## Die Bergwanderung | mittel
We {started} our hike at six in the morning. The path was {steep} and full of stones. After three hours we {reached} the top. The {view} was fantastic. We {rested} for a while and ate our bread. My knees {hurt} on the way down.
+ soup, reach
= Wir begannen unsere Wanderung um sechs Uhr morgens. Der Weg war steil und voller Steine. Nach drei Stunden erreichten wir den Gipfel. Die Aussicht war fantastisch. Wir ruhten uns eine Weile aus und aßen unser Brot. Auf dem Weg nach unten taten mir die Knie weh.
## Die Nachbarn | mittel
Our new neighbours {moved} in last month. They are very {friendly}. Yesterday they {borrowed} our ladder. Their son sometimes plays the drums, and that is quite {loud}. When we go on holiday, they {water} our plants. In return we {feed} their fish.
+ quiet, lend
= Unsere neuen Nachbarn sind letzten Monat eingezogen. Sie sind sehr freundlich. Gestern haben sie sich unsere Leiter geliehen. Ihr Sohn spielt manchmal Schlagzeug, und das ist ziemlich laut. Wenn wir in den Urlaub fahren, gießen sie unsere Pflanzen. Dafür füttern wir ihre Fische.
## Der erste Schultag | mittel
Today is my granddaughter's first day at {school}. She is {proud} of her new bag. Her mother {takes} a photo in front of the door. She is a little {afraid}, because she doesn't {know} the other children. But at noon she {comes} home with a new friend.
+ ashamed, brings
= Heute ist der erste Schultag meiner Enkelin. Sie ist stolz auf ihre neue Tasche. Ihre Mutter macht ein Foto vor der Tür. Sie hat ein bisschen Angst, weil sie die anderen Kinder nicht kennt. Aber mittags kommt sie mit einer neuen Freundin nach Hause.
## Online einkaufen | mittel
I {ordered} a pair of shoes on the internet. They {arrived} after three days. Unfortunately they are the {wrong} size. I have to {send} them back. The return is {free}. Next time I will buy my shoes in a {shop}.
+ right, eat
= Ich habe im Internet ein Paar Schuhe bestellt. Sie kamen nach drei Tagen an. Leider haben sie die falsche Größe. Ich muss sie zurückschicken. Die Rücksendung ist kostenlos. Nächstes Mal kaufe ich meine Schuhe in einem Laden.
## Ein Stromausfall | mittel
Suddenly all the lights {went} out. I couldn't {see} anything. I looked for some {candles} in the kitchen. The {fridge} stopped working too. After an hour the electricity {came} back. My ice cream was already {melting}.
+ go, freezing
= Plötzlich gingen alle Lichter aus. Ich konnte nichts sehen. Ich suchte in der Küche nach Kerzen. Auch der Kühlschrank ging nicht mehr. Nach einer Stunde kam der Strom zurück. Mein Eis schmolz schon.
## Gesund bleiben | mittel
If you want to stay {healthy}, you should eat a lot of {vegetables}. You should also {move} every day. Too much sugar is {bad} for your teeth. Most adults {need} about seven hours of {sleep}. And don't forget to laugh!
+ good, noise
= Wenn man gesund bleiben will, sollte man viel Gemüse essen. Man sollte sich auch jeden Tag bewegen. Zu viel Zucker ist schlecht für die Zähne. Die meisten Erwachsenen brauchen etwa sieben Stunden Schlaf. Und vergiss nicht zu lachen!
## Der Sprachkurs | mittel
I am {taking} an English course for beginners. There are eight {students} in my group. The most difficult part is the {pronunciation}. Our teacher {speaks} slowly and clearly. We always {get} homework. Next summer I want to {travel} to Ireland.
+ sleeps, forks
= Ich mache einen Englischkurs für Anfänger. In meiner Gruppe sind acht Schüler. Am schwierigsten ist die Aussprache. Unsere Lehrerin spricht langsam und deutlich. Wir bekommen immer Hausaufgaben. Nächsten Sommer möchte ich nach Irland reisen.
## Beim Fundbüro | mittel
I {left} my umbrella on the train. The next day I {went} to the lost property office. The man {showed} me about fifty umbrellas. Mine is {dark} blue with a wooden handle. I {recognised} it immediately. I was so {glad}!
+ leave, sad
= Ich habe meinen Regenschirm im Zug liegen lassen. Am nächsten Tag ging ich zum Fundbüro. Der Mann zeigte mir ungefähr fünfzig Regenschirme. Meiner ist dunkelblau mit einem Griff aus Holz. Ich erkannte ihn sofort. Ich war so froh!
## Campingurlaub | mittel
We {put} up our tent next to a river. At night it was very {cold}. We made a {fire} and grilled sausages. A fox {stole} our bread! In the morning we {washed} in the river. Next time I will bring a thicker {blanket}.
+ hot, steal
= Wir bauten unser Zelt neben einem Fluss auf. Nachts war es sehr kalt. Wir machten ein Feuer und grillten Würstchen. Ein Fuchs stahl unser Brot! Am Morgen wuschen wir uns im Fluss. Nächstes Mal bringe ich eine dickere Decke mit.
## Im Theater | mittel
The play {begins} in ten minutes. Please {switch} off your phones. Our seats are in the third {row}. The {actors} are fantastic. During the {break} we drink a glass of wine. At the end the audience {claps} for a long time.
+ ends, cooks
= Das Stück beginnt in zehn Minuten. Bitte schalten Sie Ihre Handys aus. Unsere Plätze sind in der dritten Reihe. Die Schauspieler sind fantastisch. In der Pause trinken wir ein Glas Wein. Am Ende klatscht das Publikum lange.
## Eine Einladung | mittel
Would you like to {come} to my party on Friday? It {starts} at seven. You don't have to {bring} anything. My {address} is 12 Garden Street. Please let me {know} by Wednesday. I am looking {forward} to seeing you!
+ stops, back
= Möchtest du am Freitag zu meiner Party kommen? Sie beginnt um sieben. Du musst nichts mitbringen. Meine Adresse ist Garden Street 12. Bitte sag mir bis Mittwoch Bescheid. Ich freue mich auf dich!
## Der Handwerker kommt | mittel
The kitchen {tap} has been dripping for days. I call a {plumber}. He {promises} to come between eight and ten. He looks {under} the sink and changes a small part. The {repair} takes only twenty minutes. Unfortunately it is not {cheap}.
+ expensive, singer
= Der Wasserhahn in der Küche tropft seit Tagen. Ich rufe einen Klempner an. Er verspricht, zwischen acht und zehn zu kommen. Er schaut unter die Spüle und wechselt ein kleines Teil aus. Die Reparatur dauert nur zwanzig Minuten. Leider ist sie nicht billig.
## Eine Stadtrundfahrt | mittel
The red bus leaves every {half} hour. You can get on and off wherever you {want}. From the upper deck you can {see} the whole city. The guide {explains} the most important buildings. We {pass} the castle and the harbour. The {tour} takes about two hours.
+ forgets, hate
= Der rote Bus fährt jede halbe Stunde ab. Man kann ein- und aussteigen, wo man will. Vom Oberdeck kann man die ganze Stadt sehen. Der Führer erklärt die wichtigsten Gebäude. Wir kommen am Schloss und am Hafen vorbei. Die Tour dauert etwa zwei Stunden.
## Ein Unfall in der Küche | mittel
I was {cutting} onions when the phone rang. I didn't pay {attention} and cut my {finger}. It was {bleeding} a lot. My daughter {brought} me a plaster. It still {hurts} a little, but it is nothing serious.
+ toe, bring
= Ich schnitt gerade Zwiebeln, als das Telefon klingelte. Ich passte nicht auf und schnitt mir in den Finger. Er blutete stark. Meine Tochter brachte mir ein Pflaster. Es tut noch ein bisschen weh, aber es ist nichts Ernstes.
## Wetterbericht | mittel
Tomorrow it will be {cloudy} in the north. In the south the sun will {shine} all day. {Temperatures} will rise to twenty degrees. In the evening there may be a {thunderstorm}. Don't {forget} your umbrella! The weekend will be {dry} and warm.
+ wet, remember
= Morgen wird es im Norden bewölkt sein. Im Süden scheint den ganzen Tag die Sonne. Die Temperaturen steigen auf zwanzig Grad. Am Abend kann es ein Gewitter geben. Vergessen Sie Ihren Regenschirm nicht! Das Wochenende wird trocken und warm.
## Mein altes Handy | knifflig
My phone is {broken}, because I {dropped} it in the bathroom. The screen is black and it doesn't {react} anymore. The man in the shop says a repair {would} cost more than a new one. I {am} thinking about buying a cheaper model. I should have {been} more careful.
+ drop, was
= Mein Handy ist kaputt, weil ich es im Bad fallen gelassen habe. Der Bildschirm ist schwarz und es reagiert nicht mehr. Der Mann im Laden sagt, eine Reparatur würde mehr kosten als ein neues. Ich überlege, ein günstigeres Modell zu kaufen. Ich hätte vorsichtiger sein sollen.
## Früher und heute | knifflig
When my grandmother {was} young, there were no computers. People {wrote} letters by hand. They {used} to wash their clothes in the river. Today everything {is} faster and easier. But sometimes I {wonder} if people were {happier} then.
+ write, happy
= Als meine Großmutter jung war, gab es keine Computer. Die Leute schrieben Briefe mit der Hand. Sie wuschen ihre Wäsche früher im Fluss. Heute ist alles schneller und einfacher. Aber manchmal frage ich mich, ob die Menschen damals glücklicher waren.
## Wenn ich im Lotto gewinne | knifflig
If I {won} the lottery, I {would} travel around the world. First I would {fly} to Australia. I {have} always wanted to see kangaroos. I would {also} give some money to my children. But I never {buy} a ticket, so I will probably never win!
+ win, bought
= Wenn ich im Lotto gewinnen würde, würde ich um die Welt reisen. Zuerst würde ich nach Australien fliegen. Ich wollte schon immer Kängurus sehen. Ich würde auch meinen Kindern etwas Geld geben. Aber ich kaufe nie ein Los, also werde ich wohl nie gewinnen!
## Regeln im Schwimmbad | knifflig
You {must} take a shower before you swim. You {mustn't} run, because the floor is wet. Children under six {may} only swim with an adult. You don't {have} to wear a cap. Drinks are {forbidden} next to the pool. If you {need} help, ask the staff.
+ needs, has
= Man muss duschen, bevor man schwimmt. Man darf nicht rennen, weil der Boden nass ist. Kinder unter sechs dürfen nur mit einem Erwachsenen schwimmen. Man muss keine Badekappe tragen. Getränke sind neben dem Becken verboten. Wenn Sie Hilfe brauchen, fragen Sie das Personal.
## Seit wann? | knifflig
I have lived in this town {for} thirty years. My husband was born here, so he has been here {since} 1958. We met thirty-two years {ago} at a dance. We {got} married two years later. {During} the summer we always sit on our balcony {until} it gets dark.
+ from, while
= Ich wohne seit dreißig Jahren in dieser Stadt. Mein Mann wurde hier geboren, er ist also seit 1958 hier. Wir haben uns vor zweiunddreißig Jahren auf einem Tanz kennengelernt. Zwei Jahre später heirateten wir. Im Sommer sitzen wir immer auf unserem Balkon, bis es dunkel wird.
## Viel oder viele? | knifflig
How {many} people are coming tonight? I don't know, but we don't have {much} bread. There are only a {few} rolls left. Could you buy {some} cheese? And we don't have {any} milk either. Take {enough} money with you!
+ lot, no
= Wie viele Leute kommen heute Abend? Ich weiß es nicht, aber wir haben nicht viel Brot. Es sind nur noch ein paar Brötchen da. Könntest du etwas Käse kaufen? Und wir haben auch keine Milch. Nimm genug Geld mit!
## Der Verkehrsunfall | knifflig
I was {driving} home when a deer ran {across} the road. I {braked} immediately. Luckily nobody was {hurt}, but my car was damaged. I {called} the police, and they arrived ten minutes {later}. The car has to be repaired.
+ drove, latest
= Ich fuhr gerade nach Hause, als ein Reh über die Straße lief. Ich bremste sofort. Zum Glück wurde niemand verletzt, aber mein Auto wurde beschädigt. Ich rief die Polizei, und sie kam zehn Minuten später. Das Auto muss repariert werden.
## Meine Heimatstadt | knifflig
The town {where} I grew up is very small. There is a church {which} was built in 1700. The woman {who} runs the bakery is my aunt. Everybody {knows} everybody. My parents still live {there}. I go back {whenever} I can.
+ what, know
= Die Stadt, in der ich aufgewachsen bin, ist sehr klein. Es gibt eine Kirche, die 1700 gebaut wurde. Die Frau, die die Bäckerei führt, ist meine Tante. Jeder kennt jeden. Meine Eltern wohnen noch dort. Ich fahre zurück, wann immer ich kann.
## Eine Beschwerde | knifflig
Dear Sir or Madam, I {am} writing to complain about my stay at your hotel. The room had not {been} cleaned when we arrived. The heating {didn't} work, and it was {too} noisy to sleep. I {would} like to get some of my money {back}. Yours faithfully, Anna Weber
+ enough, doesn't
= Sehr geehrte Damen und Herren, ich schreibe Ihnen, um mich über meinen Aufenthalt in Ihrem Hotel zu beschweren. Das Zimmer war nicht geputzt, als wir ankamen. Die Heizung funktionierte nicht, und es war zu laut zum Schlafen. Ich hätte gern einen Teil meines Geldes zurück. Mit freundlichen Grüßen, Anna Weber
## Wie macht man Tee? | knifflig
English tea {is} made with boiling water. {First} you warm the pot. Then you {put} in one spoon of tea per person. The water {must} be very hot. {After} four minutes you can pour the tea. Many people drink it {with} a little milk.
+ without, before
= Englischer Tee wird mit kochendem Wasser gemacht. Zuerst wärmt man die Kanne vor. Dann gibt man einen Löffel Tee pro Person hinein. Das Wasser muss sehr heiß sein. Nach vier Minuten kann man den Tee einschenken. Viele Leute trinken ihn mit etwas Milch.
## Zwei Schwestern | knifflig
Anna is {older} than her sister Eva. Eva is not as {tall} as Anna, but she runs {faster}. Anna is the {best} cook in the family. Eva is {more} patient with children. They are very different, but they {like} each other.
+ most, fastest
= Anna ist älter als ihre Schwester Eva. Eva ist nicht so groß wie Anna, aber sie läuft schneller. Anna ist die beste Köchin in der Familie. Eva ist geduldiger mit Kindern. Sie sind sehr verschieden, aber sie mögen sich.
## Eine Nachricht auf der Mailbox | knifflig
Hi Karen, it's me. I am {calling} because I can't come tonight. My car {has} broken down. Could you {pick} me up tomorrow {instead}? If you can't, I {will} take the bus. Please {call} me back when you hear this. Bye!
+ picks, had
= Hallo Karen, ich bin's. Ich rufe an, weil ich heute Abend nicht kommen kann. Mein Auto ist kaputtgegangen. Könntest du mich stattdessen morgen abholen? Wenn nicht, nehme ich den Bus. Bitte ruf mich zurück, wenn du das hörst. Tschüss!
## Der Dieb | knifflig
Last night a thief {broke} into our neighbour's house. He {must} have come through the window. Nobody {heard} anything, because everybody was {sleeping}. A laptop and some jewellery were {stolen}. The police are still {looking} for him.
+ steal, hear
= Letzte Nacht ist ein Dieb in das Haus unserer Nachbarn eingebrochen. Er muss durch das Fenster gekommen sein. Niemand hat etwas gehört, weil alle schliefen. Ein Laptop und etwas Schmuck wurden gestohlen. Die Polizei sucht ihn noch.
## Gute Vorsätze | knifflig
Next year I am {going} to change my life. I will {stop} smoking and start {jogging}. I want {to} learn Italian. I hope I will {spend} more time with my family. My wife says I {said} the same thing last year!
+ go, spent
= Nächstes Jahr werde ich mein Leben ändern. Ich höre auf zu rauchen und fange an zu joggen. Ich will Italienisch lernen. Ich hoffe, dass ich mehr Zeit mit meiner Familie verbringe. Meine Frau sagt, dass ich letztes Jahr dasselbe gesagt habe!
## Verpasster Flug | knifflig
We had {already} left the house when I noticed that my passport was missing. We {drove} back, but there was {so} much traffic. When we got to the airport, the plane {had} just left. We had to {wait} six hours for the {next} one. Now I always check my bag twice.
+ has, waited
= Wir hatten das Haus schon verlassen, als ich merkte, dass mein Pass fehlte. Wir fuhren zurück, aber es war so viel Verkehr. Als wir am Flughafen ankamen, war das Flugzeug gerade abgeflogen. Wir mussten sechs Stunden auf das nächste warten. Jetzt kontrolliere ich meine Tasche immer zweimal.
## Ein guter Rat | knifflig
You look {tired}. You {should} go to bed earlier. {Why} don't you drink less coffee? If I {were} you, I would leave my phone in the kitchen. You could also {try} reading a book. {Nobody} sleeps well after three hours of television.
+ am, somebody
= Du siehst müde aus. Du solltest früher ins Bett gehen. Warum trinkst du nicht weniger Kaffee? An deiner Stelle würde ich mein Handy in der Küche lassen. Du könntest auch versuchen, ein Buch zu lesen. Niemand schläft gut nach drei Stunden Fernsehen.
## Das Paket | knifflig
A package was {delivered} while I was {at} work. The postman {left} it with a neighbour, but I don't know {which} one. I have {asked} three people so far. {Nobody} has seen it. Perhaps it is behind the garage.
+ who, ask
= Ein Paket wurde geliefert, während ich bei der Arbeit war. Der Postbote hat es bei einem Nachbarn abgegeben, aber ich weiß nicht, bei welchem. Ich habe bis jetzt drei Leute gefragt. Niemand hat es gesehen. Vielleicht liegt es hinter der Garage.
`;
