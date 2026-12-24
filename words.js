// Eine Zeile pro Wort:  Deutsch | Beispielsatz (nur wenn nötig) | Übersetzung=Bedeutung; weitere Übersetzung
// Die erste Übersetzung wird als Lösung gezeigt, alle anderen zählen genauso als richtig.
const RAW = {
"Aus deiner Übung":`
entspannen||relax; chill; unwind; chill out; rest; loosen up
grau||gray=amerikanisch; grey=britisch
schreiben||write; write down; text=eine Nachricht; spell=buchstabieren
der Teller||plate; dish
die Pflanze||plant
allein||alone; by myself; on my own; by yourself; on your own; by oneself; lonely=einsam; single-handedly; solo
schießen||shoot=mit einer Waffe oder aufs Tor; kick=einen Ball; fire=mit einer Waffe
noch|Bist du noch da?|still; yet; another=noch ein; even=noch besser; more; left=noch übrig; else=sonst noch
schlafen||sleep; be asleep; sleeping
zeichnen||draw; sketch
das Projekt||project
der Snack||snack; bite; nibble
fahren||drive=ein Auto; go; ride=Rad oder Bus; travel; leave=abfahren; cycle=Rad
überqueren||cross; go across; get across; cross over; walk across
das Internet||internet; web; net
öfter||more often; more frequently; often
das Gehirn||brain
danken||thank; say thank you; thanks; give thanks
der Finger||finger
verbessern||improve; make better; enhance; correct=einen Fehler; get better
die Zähne||teeth`,
"Zuhause":`
das Haus||house; home; building
die Wohnung||apartment=amerikanisch; flat=britisch; home; condo
die Küche||kitchen
das Schlafzimmer||bedroom
das Badezimmer||bathroom; bath; washroom
der Tisch||table; desk
der Stuhl||chair; seat
das Bett||bed
das Sofa||sofa; couch; settee
das Fenster||window
die Tür||door
der Schlüssel||key
die Lampe||lamp; light
der Spiegel||mirror
der Teppich||carpet; rug
die Treppe||stairs; staircase; stairway; steps
der Kühlschrank||fridge; refrigerator
der Löffel||spoon
die Gabel||fork
das Messer||knife
die Tasse||cup; mug
das Handtuch||towel
die Seife||soap
der Müll||trash=amerikanisch; rubbish=britisch; garbage; waste; litter
der Garten||garden; yard; backyard
der Schrank||cupboard; closet; wardrobe; cabinet`,
"Essen und Trinken":`
das Brot||bread; loaf; loaf of bread
die Butter||butter
der Käse||cheese
das Ei||egg
die Milch||milk
das Wasser||water
der Saft||juice
der Zucker||sugar
das Salz||salt
der Apfel||apple
die Kartoffel||potato; spud
das Gemüse||vegetables; vegetable; veggies; veg
das Obst||fruit; fruits
das Fleisch||meat; flesh
der Fisch||fish
das Huhn||chicken; hen
die Suppe||soup
der Kuchen||cake; pie
das Frühstück||breakfast
das Mittagessen||lunch; midday meal; dinner=regional
das Abendessen||dinner; supper; evening meal; tea=britisch
hungrig||hungry
durstig||thirsty
lecker||delicious; tasty; yummy
kochen||cook; boil=Wasser; make=Kaffee; brew
trinken||drink
essen||eat; have; dine`,
"Menschen und Körper":`
die Mutter||mother; mom; mum; mama
der Vater||father; dad; daddy
die Tochter||daughter
der Sohn||son
die Schwester||sister
der Bruder||brother
die Großmutter||grandmother; grandma; granny; gran; nana
der Großvater||grandfather; grandpa; granddad; grandad
die Tante||aunt; auntie
der Onkel||uncle
das Kind||child; kid
der Freund||friend; boyfriend; buddy; pal; mate
der Nachbar||neighbor=amerikanisch; neighbour=britisch
der Kopf||head
das Auge||eye
das Ohr||ear
die Nase||nose
der Mund||mouth
die Hand||hand
das Bein||leg
der Fuß||foot
das Herz||heart
der Rücken||back
das Haar||hair
die Schulter||shoulder
das Knie||knee`,
"Unterwegs":`
das Auto||car; automobile; auto
der Zug||train
das Flugzeug||plane; airplane; aeroplane; aircraft
das Fahrrad||bicycle; bike; cycle
der Bahnhof||train station; station; railway station; railroad station
der Flughafen||airport
die Straße||street; road
die Brücke||bridge
die Ecke||corner
die Ampel||traffic light; traffic lights; stoplight; lights
der Koffer||suitcase; bag; case
der Urlaub||vacation=amerikanisch; holiday=britisch; holidays; leave=von der Arbeit; vacations; time off
die Reise||trip; journey; travel; tour; voyage
die Fahrkarte||ticket
der Laden||shop; store
das Krankenhaus||hospital
die Kirche||church
die Stadt||city; town
das Dorf||village
links||left; on the left; to the left
rechts||right; on the right; to the right
geradeaus||straight ahead; straight on; straight; ahead`,
"Natur und Wetter":`
der Baum||tree
die Blume||flower
das Gras||grass
der Wald||forest; woods; wood
der Berg||mountain; mount; hill
der Fluss||river; stream
das Meer||sea; ocean
der Strand||beach; shore
die Sonne||sun
der Mond||moon
der Stern||star
der Regen||rain
der Schnee||snow
der Wind||wind
die Wolke||cloud
das Wetter||weather
der Hund||dog
die Katze||cat
der Vogel||bird
das Pferd||horse
die Kuh||cow
die Biene||bee`,
"Zeit":`
der Tag||day
die Woche||week
der Monat||month
das Jahr||year
die Stunde||hour; lesson=Unterricht; class=Unterricht
heute||today; nowadays
gestern||yesterday
der Abend||evening; night
die Nacht||night
der Frühling||spring; springtime
der Sommer||summer
der Herbst||autumn=britisch; fall=amerikanisch
der Winter||winter
immer||always; all the time; every time; forever
nie||never; not ever
manchmal||sometimes; occasionally; at times; now and then
oft||often; frequently; a lot; many times
bald||soon; shortly
jetzt||now; right now; at the moment; currently
früh||early
spät||late`,
"Was man tut":`
lesen||read
hören||hear; listen; listen to
sehen||see; watch; look; view
sprechen||speak; talk
fragen||ask; inquire; enquire
antworten||answer; reply; respond
helfen||help; assist; aid; help out
lernen||learn; study
arbeiten||work
spielen||play; act=Theater; gamble=um Geld
kaufen||buy; purchase; get; shop
bezahlen||pay; pay for; settle
öffnen||open; open up; unlock
schließen||close; shut; lock; conclude
warten||wait; hold on; hang on
suchen||look for; search; search for; seek
finden||find; think=meinen; locate; discover
verlieren||lose
vergessen||forget
sich erinnern||remember; recall; recollect
gehen||go; walk; leave=weggehen
laufen||run; walk; jog
schwimmen||swim; float; go swimming
tanzen||dance
singen||sing
lachen||laugh
weinen||cry; weep
putzen||clean; brush=Zähne; polish; wipe; scrub; clean up
bringen||bring; take; fetch; get
beginnen||begin; start; commence; get started
versuchen||try; attempt; try out
träumen||dream; daydream
malen||paint; draw`,
"Wie etwas ist":`
groß||big; large; tall=Menschen; great; huge
klein||small; little; short=Menschen; tiny
neu||new
alt||old; ancient; elderly
jung||young
schön||beautiful; nice; pretty; lovely; handsome; fine; good-looking
hässlich||ugly
schnell||fast; quick; quickly; rapid; rapidly; speedy
langsam||slow; slowly
teuer||expensive; pricey; costly; dear
billig||cheap; inexpensive; low-cost
warm||warm; hot
kalt||cold; chilly
müde||tired; sleepy; weary; exhausted
krank||sick; ill; unwell; poorly
gesund||healthy; well; fit; in good health
glücklich||happy; lucky; glad; pleased; joyful
traurig||sad; unhappy; sorrowful
wütend||angry; mad; furious; cross
müssen|Ich muss gehen.|must; have to; need to; have got to; need; gotta; got to
schwierig||difficult; hard; tricky; tough; complicated
einfach||easy; simple; just; simply; plain; easily
wichtig||important; significant; essential
richtig||right; correct; true; proper; really; properly; correctly
falsch||wrong; false; incorrect; fake
sauber||clean; neat; tidy
schmutzig||dirty; filthy; messy
leer||empty; blank
voll||full; crowded; packed
rot||red
blau||blue
grün||green
gelb||yellow
schwarz||black
weiß||white`};
RAW["Was man tut"]+="\n"+RAW["Wie etwas ist"].match(/müssen.*/)[0];
RAW["Wie etwas ist"]=RAW["Wie etwas ist"].replace(/\nmüssen.*/,"");
// Gleich klingende Wörter: Die Spracherkennung schreibt manchmal das falsche davon auf.
const SOUND = `write right rite wright|son sun|meat meet|flower flour|eye i aye|see sea c|hear here|buy by bye|week weak|bread bred|new knew|read red reed|blue blew|hour our|wait weight|tea tee t|stairs stares|plane plain|aunt ant|night knight nite|hair hare|weather whether|shoot chute|sweet suite|be bee b|horse hoarse|road rode rowed|knee nee|gray grey|dear deer|cell sell|tire tyre|cheap cheep|draw drawer|which witch|ill eel|lose loose|you u|heart hart|four for|key quay|find fined|board bored|male mail|great grate|need knead|leave leaf|wood would|sick six|foot food|head had`;
// Echte andere Wörter, die nicht als Tippfehler durchgehen dürfen.
const REAL = `shot shout county quite desert dessert though thought through bitch beast boast breath breathe brother bother clam climb close clothe clock could crown dairy diary drown early earth easy fight flight freight front form horse house hours mouse mouth month moth north smell spell snake shack snack smoke stare start state steal steam steel stone stove story storm store sweat sweet sheet sheep shore short shirt skirt think thing thick thin trail train tired tried tries trick truck trust track trash crash wander wonder water waiter winner winter dinner thinner women woman world would wound white while write writer wrong along bread break brake dream cream drink drunk drank drive drove dirty thirty chair chain chart child chill planet plane plant plate place plain plank paint point print pants giant learn lean clean clear cloud loud light night right might sight eight eighth sight tight fight flour floor flower lower slower shower tower power towel vowel spoon swoon snow show slow blow glow summer hummer singer finger ginger linger letter litter bitter better butter batter matter mother other another father farther rather lather feather leather weather whether sister mister twister uncle ankle table cable stable fable apple ample angry hungry sunny funny honey money monkey donkey happy empty pretty petty party study sturdy stand strand string strong spring sprint cross gross grass glass class brass press dress guess guest great greet green greed queen quick quiet teeth tenth truth tooth heart heard beard beach peach reach teach bench black block blank blink brain drain grain brand grand hands heads beads house horse forest forget forgot listen glisten sleep slept steep speak speck spark still skill spill shell shall small smile mile seven eleven always away sway heavy heaven bridge fridge bride pride price prize dance dancer lance chance change charge large barge purse nurse curse course coarse`;
