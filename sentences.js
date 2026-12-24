// "## Thema | Gruppe", dann "Deutsch | Englisch". {a/b} = Wahlmöglichkeiten, [x] = kann wegfallen. Die erste Möglichkeit wird als Lösung gezeigt.
// "please", Kurzformen (I'm = I am) und britische Schreibweisen behandelt das Programm von selbst.
const SENT = `
## Das Wichtigste zuerst | Zum Einstieg
Guten Morgen! | Good morning
Wie geht es dir? | {How are you/How are you doing/How is it going/How do you do/How are things} [today]
Mir geht es gut, danke. | {I am {fine/good/well/doing well/doing fine/great}/I feel {fine/good/well}} {thank you/thanks}
Ich spreche nur ein bisschen Englisch. | I {only speak/speak only/just speak} a {little/little bit of/bit of} English
Ich verstehe das nicht. | I {do not understand/don't get} [{that/it/this}]
Können Sie das bitte wiederholen? | {Can/Could/Would} you {repeat that/repeat it/repeat this/say that again/repeat/say it again}
Können Sie bitte langsamer sprechen? | {Can/Could/Would} you {speak/talk} {more slowly/slower/slowly/a bit slower/a little slower}
Wie heißt das auf Englisch? | {What is {this/that/it} called in English/What do you call {this/that/it} in English/What is {this/that/it} in English/How do you say {that/this/it} in English}
Entschuldigung, wo ist die Toilette? | {Excuse me/Sorry/Pardon me/I am sorry}[,] where {is/are} the {toilet/restroom/bathroom/toilets/restrooms/washroom/loo/ladies' room}
Sprechen Sie Deutsch? | {Do/Can} you speak German
Kein Problem. | {No problem/Not a problem/No worries}
Es tut mir leid. | I am [{so/very/really}] sorry
Vielen Dank für Ihre Hilfe. | {Thank you very much/Thank you so much/Thanks a lot/Many thanks/Thank you/Thanks} for {your help/helping me/your assistance}
Ich brauche Hilfe. | I need [some] help
Schönen Tag noch! | {Have a {nice/good/great/lovely} day}
## Kennenlernen | Leute und Familie
Wie heißt du? | {What is your name/What are you called/What's your name}
Ich komme aus Deutschland. | I {am/come} from Germany
Woher kommst du? | Where {are you from/do you come from}
Freut mich, dich kennenzulernen. | {[It is] {nice/good/great/lovely} to meet you/{Pleased/Glad/Happy} to meet you/[I am] {pleased/glad/happy} to meet you}
Ich habe zwei Kinder. | I have [got] {two/2} {children/kids}
Bist du verheiratet? | Are you married
Was machst du beruflich? | {What do you do [+for a living]/What is your {job/profession}/What do you do for work}
Ich bin im Urlaub hier. | I am {here on {vacation/holiday}/on {vacation/holiday} here}
Das ist mein Mann. | This is my husband
Ich lerne seit zwei Jahren Englisch. | I have {been learning/learned/been studying/studied/learnt} English for two years
Was sind deine Hobbys? | {What are your hobbies/What hobbies do you have/What do you do in your {free/spare} time}
Ich koche gern. | I {like cooking/like to cook/love cooking/enjoy cooking/love to cook}
Wie alt sind deine Kinder? | How old are your {children/kids}
Wir sehen uns morgen. | {See you tomorrow/We will see each other tomorrow/I will see you tomorrow/We see each other tomorrow}
Bleiben wir in Kontakt! | {Let's {stay/keep} in touch/Let's {stay/keep} in contact}
## Zu Hause und Familie | Alltag zu Hause
Ich stehe um sieben Uhr auf. | I {get/wake/am getting} up at seven [o'clock]
Das Abendessen ist fertig. | {Dinner/Supper/The dinner} is ready
Kannst du den Tisch decken? | {Can/Could} you {set/lay} the table
Wo ist mein Handy? | Where is my {phone/cell phone/mobile phone/mobile/cellphone}
Meine Tochter wohnt in Berlin. | My daughter lives in Berlin
Ich muss das Bad putzen. | I {have to/must/need to/have got to} clean the {bathroom/bath}
Mach bitte das Licht aus. | {Turn off the light/Turn the light off/Switch off the light/Switch the light off/Turn off the lights/Turn the lights off}
Wir essen um sechs zu Abend. | We {have/eat/are having/are eating} {dinner/supper} at six [o'clock]
Mein Bruder ist älter als ich. | My brother is older than {me/I am/I}
Hast du gut geschlafen? | {Did you sleep well/Have you slept well}
Der Hund muss raus. | The dog {has to/needs to/must} go {out/outside}
Es ist kalt, mach bitte das Fenster zu. | It is cold[,] {close/shut} the window
Ich gehe jetzt ins Bett. | {I am going to bed now/I will go to bed now/I go to bed now/Now I am going to bed}
Meine Enkel kommen am Sonntag. | {My {grandchildren/grandkids/grandsons} {are coming/come/will come} [over] on Sunday/On Sunday my {grandchildren/grandkids} {are coming/come/will come} [over]}
Ich habe meine Brille verloren. | I {have lost/lost} my glasses
## Essen und Trinken | Essen und Trinken
Ich hätte gern einen Kaffee. | {I would like/I'd love/Can I have/Could I have/May I have/I will have/Can I get/Could I get} {a coffee/a cup of coffee/coffee/one coffee}
Einen Tisch für zwei Personen, bitte. | {A table/Table} for two [people]
Die Speisekarte, bitte. | {The menu/{Can/Could/May} {I/we} {have/see/get} the menu}
Was empfehlen Sie? | {What do you recommend/What would you recommend/What can you recommend}
Ich bin Vegetarierin. | I am {a vegetarian/vegetarian}
Ist das scharf? | Is {this/that/it} {spicy/hot}
Ohne Zwiebeln, bitte. | {Without/No} {onions/onion}
Die Rechnung, bitte. | {{The bill/The check}/{Can/Could/May} {I/we} {have/get} the {bill/check}}
Das hat sehr gut geschmeckt. | {{It/That/This} {tasted very good/was delicious/was very good/was very tasty/tasted great/tasted really good/was very delicious}}
Ich trinke lieber Tee als Kaffee. | {I prefer tea to coffee/I would rather drink tea than coffee/I prefer drinking tea to coffee/I like tea {more/better} than coffee/I prefer tea over coffee}
Kann ich mit Karte bezahlen? | {Can/Could/May} I pay {by/with/with a/with my/by credit/with credit} card
Noch ein Glas Wasser, bitte. | {Another/One more} glass of water
Ich habe Hunger. | I am hungry
Ich bin allergisch gegen Nüsse. | {I am allergic to nuts/I have a nut allergy/I have an allergy to nuts}
Das habe ich nicht bestellt. | I {did not order/have not ordered} {this/that}
## Einkaufen | Einkaufen und Geld
Wie viel kostet das? | {How much {is/does} {this/that/it} [cost]/What does {this/that/it} cost/How much {is/are} {this/that/it/they}}
Ich schaue mich nur um. | I am {just looking/just looking around/only looking/just browsing/only looking around}
Haben Sie das in einer anderen Größe? | {Do you have/Have you got} {this/that/it} in {another/a different} size
Kann ich das anprobieren? | {Can/Could/May} I try {this/that/it} on
Wo sind die Umkleidekabinen? | Where are the {fitting rooms/changing rooms/dressing rooms}
Das ist mir zu teuer. | {This/That/It} is too expensive [for me]
Ich nehme das hier. | {I will take/I'll have/I take/I am taking} {this one/this/that/it}
Haben Sie Obst und Gemüse? | {Do you have/Have you got/Do you sell} [any] fruit and vegetables
Ich brauche eine Tüte. | I need a bag
Wann schließt der Laden? | {When/What time} does the {shop/store} close
Ich möchte das umtauschen. | I {would like/want/'d like} to {exchange/return/swap} {this/that/it}
Hier ist der Kassenbon. | Here is {the/my} receipt
Die Schuhe sind zu klein. | {The/These} shoes are too small
Gibt es das auch in Blau? | {{Do you have/Have you got/Do you also have} {this/that/it} in blue [+{too/as well}]/{Does {this/that/it} come in blue/Is {this/that/it} available in blue} [{too/as well}]/Is there {this/that/it} in blue}
Können Sie mir helfen? | {Can/Could} you help me
## Unterwegs | Reisen
Wo ist der Bahnhof? | Where is the {train station/station/railway station}
Eine Fahrkarte nach London, bitte. | {A/One} ticket to London
Wann fährt der nächste Zug? | {When/What time} {does the next train {leave/go/depart}/is the next train/is the next train leaving}
Von welchem Gleis fährt der Zug ab? | {{Which/What} platform does the train leave from/From {which/what} platform does the train {leave/depart}/{Which/What} platform does the train {go/depart} from}
Ich habe meinen Zug verpasst. | I {missed/have missed} my train
Ist dieser Platz frei? | Is this seat {free/taken/available}
Ich möchte aussteigen. | I {would like/want} to get {off/out}
Fahren Sie mich bitte zum Flughafen. | {Take/Drive} me to the airport
Wie weit ist es bis zum Hotel? | How far is {it/it to go} to the hotel
Gehen Sie geradeaus und dann links. | {Go/Walk} straight [{on/ahead}] {and then/then/and} [turn] left
Ich habe mich verlaufen. | I {am lost/have got lost/got lost/have gotten lost}
Der Bus kommt in fünf Minuten. | The bus {comes/is coming/will come/arrives/will arrive/will be here/is arriving} in five minutes
Mein Flug hat Verspätung. | My flight {is/has been} {delayed/late}
Wo kann ich ein Taxi bekommen? | Where can I {get/find/catch} a {taxi/cab}
Halten Sie bitte hier an. | {Stop/Pull over} here
## Im Hotel | Reisen
Ich habe ein Zimmer reserviert. | I {have reserved/reserved/have booked/booked/have a reservation for/have a booking for} a room
Haben Sie ein freies Zimmer? | {Do you have/Have you got} {a room available/an available room/any rooms available/any vacancies/a free room/a vacant room/a room free/any free rooms}
Für zwei Nächte, bitte. | For two nights
Wann gibt es Frühstück? | {When/What time} is breakfast [served]
Ist das Frühstück inbegriffen? | Is [the] breakfast included
Die Dusche ist kaputt. | The shower {is broken/does not work/is not working/is out of order}
Könnte ich noch ein Handtuch haben? | {Could/Can/May} I {have/get} {another/one more/an extra} towel
Wie lautet das WLAN-Passwort? | What is the {Wi-Fi/wifi/WLAN/internet} password
Das Zimmer ist sehr schön. | The room is very {nice/beautiful/lovely/pretty}
Es ist zu laut. | It is too {loud/noisy}
Kann ich mein Gepäck hier lassen? | {Can/Could/May} I leave my {luggage/baggage/bags/suitcase} here
Wir reisen morgen ab. | {We {are leaving/leave/will leave/are checking out/check out/will check out} tomorrow/Tomorrow we {are leaving/leave/will leave/are checking out}}
Können Sie mich um sieben wecken? | {Can/Could/Would} you wake me [up] at seven [o'clock]
Ich möchte bezahlen. | I {would like/want} to {pay/check out}
Können Sie uns ein Restaurant empfehlen? | {Can/Could} you recommend {a restaurant/us a restaurant/a restaurant to us} [to us]
## Gesundheit und Notfälle | Gesundheit
Rufen Sie bitte einen Krankenwagen! | {Call/Please call} an ambulance
Ich brauche einen Arzt. | I need [to see] a doctor
Ich habe Kopfschmerzen. | {I have/I've got/I have got} a headache
Mir ist schlecht. | I {feel/am feeling/am} {sick/nauseous/ill}
Mein Knie tut weh. | {My knee {hurts/is hurting/aches}/I have a sore knee}
Wo ist die nächste Apotheke? | Where is the {nearest/next/closest} {pharmacy/drugstore/chemist/chemist's}
Ich nehme jeden Tag Tabletten. | {I take {pills/tablets/medication/medicine} every day/Every day I take {pills/tablets}}
Ich bin gestürzt. | I {fell/have fallen/fell down/have fallen down/fell over}
Meine Tasche wurde gestohlen. | {My {bag/handbag/purse} {was/has been/got} stolen/{Someone/Somebody} {stole/has stolen} my {bag/handbag/purse}}
Wo ist das nächste Krankenhaus? | Where is the {nearest/next/closest} hospital
Ich habe Fieber. | I have [got] a {fever/temperature/high temperature}
Seit wann haben Sie Schmerzen? | {How long have you {had this pain/had [the] pain/been in pain/had the pain/been having pain/had this pain}/Since when have you {had this pain/had [the] pain/been in pain}}
Gute Besserung! | {Get well soon/I hope you feel better soon/Feel better soon/Get better soon}
Ich brauche ein Pflaster. | I need a {band-aid/plaster/bandaid/band aid}
Ich habe meinen Pass verloren. | I {have lost/lost} my passport
## Freizeit und Freunde | Freizeit
Was machst du am Wochenende? | What {are you doing/do you do/will you do/are you going to do} {on/at/this/over} [+the] weekend
Hast du heute Abend Zeit? | {{Are you free/Do you have time/Have you got time/Do you have any time} {tonight/this evening}}
Lass uns ins Kino gehen. | {Let's/Let us} go to the {cinema/movies/movie theater}
Wann treffen wir uns? | {When/What time} {do we meet/are we meeting/shall we meet/should we meet/will we meet/do we want to meet}
Ich freue mich auf den Urlaub. | I am {looking forward to/excited about} {the/my/our} {vacation/holiday/holidays}
Das Wetter ist heute schön. | {The weather is {nice/beautiful/good/lovely/great} today/Today the weather is {nice/beautiful/good/lovely/great}}
Ich habe leider keine Zeit. | {{Unfortunately/Sorry/I am sorry/I am afraid} [but] I {do not have/have no/don't have any} time/I {do not have/have no} time unfortunately}
Herzlichen Glückwunsch zum Geburtstag! | {Happy birthday/Happy birthday to you}
Das macht Spaß. | {This/That/It} is [{a lot of/lots of/so much}] fun
Ich lese gerade ein Buch. | I am {reading a book/reading a book right now/reading a book at the moment/currently reading a book/just reading a book}
Magst du Musik? | Do you like music
Wir waren gestern im Theater. | {We were at the {theater} yesterday/Yesterday we were at the theater/We went to the theater yesterday/Yesterday we went to the theater}
Komm rein und setz dich. | {Come in and {sit down/have a seat/take a seat}}
Möchtest du etwas trinken? | {Would you like/Do you want} {something to drink/a drink/to drink something/anything to drink}
Danke für die Einladung. | {Thank you/Thanks} for {the invitation/inviting me/inviting us/having me/having us/your invitation}
## Arbeit und Termine | Arbeit und Termine
Ich arbeite in einem Büro. | I work in an office
Ich möchte einen Termin machen. | I {would like/want} to {make/schedule/arrange/book} an appointment
Passt Ihnen Montag um zehn? | {Does Monday at ten [o'clock] {work/suit you/work for you/fit}/Is Monday at ten [o'clock] {okay/ok/good/convenient/all right} [for you]/Would Monday at ten [o'clock] {suit you/work for you/be okay}}
Ich komme zehn Minuten später. | I {will be/am going to be/am} {ten minutes late/ten minutes later/late by ten minutes}
Können Sie mir eine E-Mail schicken? | {Can/Could/Would} you {send me an/write me an/send an} {email/e-mail/e mail} [to me]
Ich rufe Sie morgen zurück. | {I {will call/am going to call/call} you back tomorrow/Tomorrow I will call you back/I will ring you back tomorrow}
Ich habe heute frei. | {I {have the day off/am off/have a day off/have today off} [today]/Today I {have the day off/am off/have a day off}}
Wie schreibt man das? | {How do you {spell/write} {that/this/it}/How is {that/this/it} {spelled/written/spelt}}
Er ist gerade nicht da. | He is not {here/in/there/available} [{right now/at the moment/now/just now}]
Ich habe eine Frage. | I have [got] a question
Das ist eine gute Idee. | {That/This/It} is a good idea
Ich bin damit fertig. | I am {done/finished} [with {it/that/this}]
Einen Moment, bitte. | {{One/Just a/A/Just one} {moment/second/minute}/Hold on}
Das weiß ich leider nicht. | {{Unfortunately/Sorry/I am sorry/I am afraid} [but] I do not know [{that/it}]/I do not know [{that/it}] unfortunately}
Ich bin in Rente. | I am {retired/a pensioner}
## Früher, jetzt, später | Zeit und Geschichten
Gestern habe ich meine Schwester besucht. | {Yesterday I visited my sister/I visited my sister yesterday/Yesterday I went to see my sister}
Ich bin gestern ins Kino gegangen. | {I went to the {cinema/movies/movie theater} yesterday/Yesterday I went to the {cinema/movies/movie theater}}
Früher haben wir auf dem Land gewohnt. | {We used to live in the {country/countryside}/In the past we lived in the {country/countryside}}
Was hast du heute gemacht? | What {did you do/have you done/have you been doing} today
Hast du schon gegessen? | {Have you eaten [{yet/already}]/Have you already eaten/Did you already eat/Did you eat [{yet/already}]}
Ich warte seit einer Stunde. | I have {been waiting/waited} for {an/one} hour
Ich war noch nie in England. | I have never been {to/in} England
Nächstes Jahr fliegen wir nach Spanien. | {Next year we {are flying/will fly/are going to fly/are going/will go/fly} to Spain/We {are flying/will fly/are going to fly/are going/will go/fly} to Spain next year}
Morgen wird es regnen. | {Tomorrow it {will rain/is going to rain}/It {will rain/is going to rain} tomorrow}
Ich werde dich vermissen. | I {will miss/am going to miss} you
Als Kind hatte ich einen Hund. | {{As a child/When I was a child/When I was a kid/As a kid} I had a dog/I had a dog {as a child/when I was a child/as a kid}}
Ich habe den Film schon gesehen. | I {have already seen/already saw/have seen} {the/this/that} {movie/film} [already]
Sie hat mir geholfen. | She {helped/has helped} me
Wir sind gerade angekommen. | We {have just arrived/just arrived/have just got here}
Wenn ich Zeit habe, rufe ich dich an. | {{If/When} I have time[,] I {will call/call/'ll phone/will ring} you/I {will call/call} you {if/when} I have time}
## Meinung und Gefühle | Gefühle und Meinung
Ich glaube, du hast recht. | I {think/believe} [that] you are right
Das ist mir egal. | {I do not {care/mind}/It does not matter to me/It is all the same to me}
Ich bin müde. | I am tired
Bist du sicher? | Are you sure
Ich habe Angst vor Spinnen. | I am {afraid of/scared of/frightened of} spiders
Das ist nicht wahr. | {That/This/It} is not true
Ich mache mir Sorgen. | I am worried
Ich finde das interessant. | {I {find/think} {that/this/it} [is] interesting}
Das gefällt mir sehr gut. | {I {really like/like/love} {that/this/it} [{a lot/very much}]}
Du hast mir gefehlt. | I {missed/have missed} you
Ich bin stolz auf dich. | I am [{so/very}] proud of you
Was denkst du? | What do you think
Es kommt darauf an. | {It depends/That depends/It depends on it}
Ich habe es vergessen. | I {forgot/have forgotten} [{it/about it}]
Mach dir keine Sorgen. | {Do not worry/No worries} [about it]
## Sich vorstellen | Leute und Familie
Ich heiße Petra. | {My name is/I am/I am called} Petra
Ich komme aus Deutschland. | I {am/come} from Germany
Ich wohne in einer kleinen Stadt. | I live in a small {town/city}
Ich bin verheiratet und habe zwei Söhne. | I am married and [I] have two sons
Woher kommen Sie? | Where {are you/do you come} from
Was machen Sie beruflich? | {What do you do [+for {a living/work}]/What is your {job/profession}}
Das ist mein Mann. | This is my husband
Schön, Sie kennenzulernen. | {[It is] {nice/good/great/lovely} to meet you/Pleased to meet you}
## Meine Kinder und Enkel | Leute und Familie
Meine Tochter wohnt in Berlin. | My daughter lives in Berlin
Mein Sohn ist größer als ich. | My son is taller than {me/I am/I}
Ich habe drei Enkelkinder. | I have {three/3} {grandchildren/grandkids}
Mein Enkel lernt gerade laufen. | My grandson is learning [how] to walk
Sie rufen mich jeden Sonntag an. | They {call/phone/ring} me every Sunday
Wir haben zusammen gespielt. | We played together
Sie ist acht Jahre alt. | She is {eight/8} [+years old]
Kinder werden so schnell groß. | {Children/Kids} grow up so {fast/quickly}
## Geschwister und Eltern | Leute und Familie
Hast du Geschwister? | Do you have [any] {brothers {or/and} sisters/siblings}
Ich habe einen Bruder und eine Schwester. | I have {a/one} brother and {a/one} sister
Mein Vater war Lehrer. | My {father/dad} was a teacher
Meine Mutter kocht sehr gut. | My {mother/mom/mum} {cooks very well/is a very good cook/cooks really well}
Meine Eltern leben auf dem Land. | My parents live in the {country/countryside}
Ich sehe meiner Schwester ähnlich. | I look like my sister
Mein Bruder ist jünger als ich. | My brother is younger than {me/I am/I}
Wir treffen uns an Weihnachten. | We {meet/get together/see each other} {at/on/for} Christmas
## Freunde treffen | Leute und Familie
Hast du heute Abend Zeit? | {Do you have time/Are you free/Have you got time} {tonight/this evening}
Wir könnten einen Kaffee trinken gehen. | We could {go for a coffee/go for coffee/have a coffee/get a coffee/grab a coffee/go and have a coffee}
Ich habe dich lange nicht gesehen. | I have not seen you {for/in} {a long time/ages}
Du siehst gut aus! | You look {good/great/well}
Lass uns nächste Woche treffen. | {Let's/Let us} meet next week
Ich bringe Kuchen mit. | I {will bring/am going to bring/am bringing/bring} [{some/a}] cake
Es war ein schöner Abend. | It was a {nice/lovely/beautiful/wonderful/great} evening
Bis bald! | See you soon
## Einladungen | Leute und Familie
Möchtest du zum Abendessen kommen? | Would you like to come {for/to} dinner
Danke für die Einladung. | {Thank you/Thanks} for {the invitation/inviting me/your invitation/inviting us}
Wann sollen wir kommen? | {When/What time} should we come
Soll ich etwas mitbringen? | {Should/Shall/Can} I bring {something/anything}
Leider kann ich nicht kommen. | {Unfortunately[,] I can not come/I can not come[,] unfortunately/I am afraid I can not come/Sorry[,] I can not come}
Komm doch herein! | {[Please] come in/Do come in}
Fühl dich wie zu Hause. | Make yourself at home
Das Essen war köstlich. | {The food/The meal/Dinner} was {delicious/excellent/very good/great}
## Aussehen beschreiben | Leute und Familie
Sie hat lange, braune Haare. | She has [got] long[,] brown hair
Er trägt eine Brille. | He {wears/is wearing/has} glasses
Mein Mann hat einen Bart. | My husband has [got] a beard
Sie ist ziemlich klein. | She is {quite/pretty/rather/fairly} {short/small}
Er hat blaue Augen. | He has [got] blue eyes
Wie sieht sie aus? | What does she look like
Du siehst müde aus. | You look tired
Das Kleid steht dir gut. | {{That/The/This} dress {suits you [well]/looks good on you/looks great on you}/You look good in {that/the/this} dress}
## Charakter | Leute und Familie
Sie ist sehr freundlich. | She is {very/really} {friendly/kind/nice}
Er ist ein bisschen schüchtern. | He is a {little/bit/little bit} shy
Mein Nachbar ist immer hilfsbereit. | My {neighbor} is always helpful
Du bist sehr geduldig. | You are {very/really} patient
Er bringt mich immer zum Lachen. | He always makes me laugh
Sie ist klug und fleißig. | She is {smart/clever/intelligent} and {hardworking/hard working/diligent}
Er kann sehr stur sein. | He can be {very/really} stubborn
Ich mag ehrliche Menschen. | I like honest people
## Heiraten und feiern | Leute und Familie
Sie heiraten im Sommer. | They {are getting married/get married/will get married/are going to get married/are marrying} in [+the] summer
Die Braut trägt ein weißes Kleid. | The bride {is wearing/wears} a white dress
Wir sind seit dreißig Jahren verheiratet. | We have been married for {thirty/30} years
Herzlichen Glückwunsch zur Hochzeit! | Congratulations on your {wedding/marriage}
Alle haben getanzt. | {Everyone/Everybody/They all} {danced/was dancing}
Wir haben viele Gäste eingeladen. | We {invited/have invited} {a lot of/many/lots of} guests
Die Musik war zu laut. | The music was too loud
Wir feiern bis spät in die Nacht. | We {celebrate/are celebrating/will celebrate/party} {until/till} late {at night/into the night/in the night}
## Alles Gute! | Leute und Familie
Alles Gute zum Geburtstag! | Happy birthday [to you]
Frohe Weihnachten! | {Merry/Happy} Christmas
Ein gutes neues Jahr! | [Have a] happy new year
Viel Glück! | Good luck
Gute Besserung! | Get well soon
Gute Reise! | Have a {good/nice/safe/great} {trip/journey}
Viel Spaß! | {Have fun/Have a good time/Enjoy yourself}
Herzlichen Glückwunsch! | Congratulations
## Morgens | Alltag zu Hause
Ich stehe um sieben Uhr auf. | I get up at {seven/7} [o'clock]
Der Wecker hat nicht geklingelt. | The alarm [clock] {did not {ring/go off}/has not gone off}
Ich dusche jeden Morgen. | I {take a shower/have a shower/shower} every morning
Ich putze mir die Zähne. | I {brush/am brushing/clean} my teeth
Zum Frühstück esse ich Brot mit Marmelade. | {For breakfast[,] I {eat/have} bread {with/and} {jam/marmalade}/I {eat/have} bread {with/and} {jam/marmalade} for breakfast}
Ich trinke meinen Kaffee schwarz. | I drink my coffee black
Ich habe schlecht geschlafen. | I {slept badly/did not sleep well/slept poorly/have slept badly/had a bad night}
Beeil dich, wir sind spät dran! | Hurry up[,] we are {late/running late}
## Abends | Alltag zu Hause
Ich komme um sechs nach Hause. | I {come/get} home at {six/6} [o'clock]
Was gibt es zum Abendessen? | {What is for dinner/What are we having for dinner/What is there for dinner}
Wir schauen einen Film. | We {are watching/watch} a {movie}
Ich lese vor dem Schlafen. | I read before {going to {bed/sleep}/I go to {bed/sleep}/sleeping/bed/bedtime}
Mach bitte das Licht aus. | {{Turn/Switch} off the {light/lights}/{Turn/Switch} the {light/lights} off}
Ich bin müde und gehe ins Bett. | I am tired and {[I] am going/going/[I] go/[I] will go} to bed
Schlaf gut! | Sleep well
Gute Nacht und träum schön! | Good night and {sweet dreams/dream well}
## Wohnung und Zimmer | Alltag zu Hause
Unsere Wohnung hat drei Zimmer. | Our {apartment/flat} has {three/3} rooms
Die Küche ist klein, aber hell. | The kitchen is small[,] but bright
Das Schlafzimmer ist oben. | The bedroom is {upstairs/on the upper floor}
Wir haben einen Balkon. | We have [got] a balcony
Das Bad ist neben der Küche. | The {bathroom/bath} is {next to/beside} the kitchen
Wir wohnen im dritten Stock. | We live on the third floor
Die Miete ist sehr hoch. | The rent is {very/really} high
Es ist gemütlich hier. | It is {cozy/comfortable} [in] here
## Möbel | Alltag zu Hause
Der Tisch steht am Fenster. | The table is {by/at/near/next to} the window
Das Sofa ist sehr bequem. | The {sofa/couch} is {very/really} comfortable
Wir brauchen einen neuen Schrank. | We need a new {closet/wardrobe/cupboard/cabinet}
Unter dem Bett liegt ein Schuh. | {There is a shoe under the bed/Under the bed [there] is a shoe/A shoe is under the bed}
Das Bild hängt an der Wand. | The {picture/painting} {is hanging/hangs/is} on the wall
Setz dich auf den Stuhl. | Sit [+down] on the chair
Die Lampe ist kaputt. | The lamp is broken
Der Teppich ist ganz weich. | The {carpet/rug} is {very/really/so/quite} soft
## Putzen und aufräumen | Alltag zu Hause
Ich muss heute putzen. | I {have to/need to/must} clean [up] today
Räum bitte dein Zimmer auf. | {Clean up/Tidy up/Clean/Tidy} your room [up]
Der Boden ist schmutzig. | The floor is dirty
Kannst du den Müll rausbringen? | {Can/Could} you take {out the {trash/garbage/rubbish}/the {trash/garbage/rubbish} out}
Ich wasche das Geschirr. | I {am washing/wash} {the dishes/up}
Die Fenster sind wieder sauber. | The windows are clean again
Wo ist der Staubsauger? | Where is the {vacuum cleaner/vacuum/hoover}
Kannst du mir helfen? | {Can/Could} you {help me/give me a hand}
## Wäsche | Alltag zu Hause
Die Waschmaschine läuft. | The washing machine is {running/on/working}
Das Hemd hat einen Fleck. | The shirt has [got] a stain
Ich muss die Hose bügeln. | I {have to/need to/must} iron the {pants/trousers}
Die Handtücher sind noch nass. | The towels are still wet
Der Pullover ist zu klein geworden. | The {sweater/pullover/jumper} {has become/became/has gotten/is now} too small
Häng die Jacke auf. | {Hang up the {jacket/coat}/Hang the {jacket/coat} up}
Meine Socken sind weg. | My socks are {gone/missing}
Das muss man kalt waschen. | {You have to wash {it/that/this} cold/{It/This/That} {has to/must} be washed cold/You have to wash {it/that/this} in cold water}
## Im Garten | Alltag zu Hause
Die Blumen brauchen Wasser. | The flowers need water
Wir pflanzen Tomaten. | We {plant/are planting/grow/are growing} tomatoes
Der Rasen muss gemäht werden. | The {lawn/grass} {has to/needs to/must} be {mowed/mown/cut}
Im Garten steht ein Apfelbaum. | {There is an apple tree in the {garden/yard}/In the {garden/yard}[,] there is an apple tree}
Die Rosen blühen schon. | The roses are {already {blooming/in bloom}/blooming already/in bloom already}
Wir sitzen gern draußen. | We {like/love} {sitting/to sit} outside
Die Vögel singen. | The birds are singing
Es riecht nach frischem Gras. | It smells {like/of} fresh grass
## Haustiere | Alltag zu Hause
Haben Sie ein Haustier? | {Do you have/Have you got} {a pet/any pets/pets}
Unser Hund ist sehr brav. | Our dog is {very/really} {good/well behaved/obedient}
Ich gehe mit dem Hund spazieren. | I {am walking the dog/walk the dog/am taking the dog for a walk/take the dog for a walk/go for a walk with the dog/am going for a walk with the dog}
Die Katze schläft auf dem Sofa. | The cat {is sleeping/sleeps} on the {sofa/couch}
Hast du die Katze gefüttert? | {Did you feed/Have you fed} the cat
Der Hund bellt die ganze Zeit. | The dog {is barking/barks} {all the time/the whole time/constantly}
Sie hat Angst vor Hunden. | She is {afraid/scared} of dogs
Wir müssen zum Tierarzt. | We {have to/need to/must} go to the vet
## Wenn etwas kaputt ist | Alltag zu Hause
Der Fernseher funktioniert nicht. | The {TV/television/TV set} {does not work/is not working}
Können Sie das reparieren? | {Can/Could} you {fix/repair} {it/this/that}
Die Heizung bleibt kalt. | The {heating/heater/radiator} {stays/remains/is staying} cold
Das Glas ist runtergefallen. | The glass {fell down/has fallen down/fell/fell on the floor}
Wir haben keinen Strom. | We {have no/do not have [any]} {electricity/power}
Der Wasserhahn tropft. | The {faucet/tap} is {dripping/leaking}
Ich brauche einen Hammer. | I need a hammer
Es geht wieder! | {It works again/It is working again}
## Obst und Gemüse | Essen und Trinken
Ich esse jeden Tag einen Apfel. | I eat an apple {every/each} day
Die Erdbeeren sind sehr süß. | The strawberries are {very/really} sweet
Die Bananen sind noch grün. | The bananas are still green
Ich hätte gern ein Kilo Kartoffeln. | {I would like/Can I have/Could I have} {a/one} {kilo/kilogram} of potatoes
Er mag keinen Spinat. | He {does not like/hates} spinach
Zwiebeln bringen mich zum Weinen. | Onions make me cry
Die Birne ist reif. | The pear is ripe
Gemüse ist gesund. | Vegetables are {healthy/good for you}
## In der Bäckerei | Essen und Trinken
Ich hätte gern vier Brötchen. | {I would like/Can I have/Could I have} {four/4} {rolls/bread rolls/buns}
Ist das Brot frisch? | Is the bread fresh
Der Kuchen sieht lecker aus. | The cake looks {delicious/tasty/good/yummy}
Haben Sie auch Vollkornbrot? | Do you {also have/have} {whole grain bread/wholemeal bread/whole wheat bread} [{too/as well}]
Können Sie das Brot schneiden? | {Can/Could} you {slice/cut} the bread
Das ist alles, danke. | That is {all/everything}[,] {thank you/thanks}
Es riecht so gut hier. | It smells so good [in] here
Ich nehme noch ein Stück Kuchen. | I will {take/have} another {piece/slice} of cake
## Kochen | Essen und Trinken
Ich koche gern. | I {like/enjoy/love} {cooking/to cook}
Das Wasser kocht. | The water is boiling
Schneide bitte die Tomaten. | {Cut/Slice/Chop} the tomatoes
Es fehlt noch Salz. | {It {needs [more]/still needs} salt/It is missing salt/There is not enough salt}
Der Kuchen ist im Ofen. | The cake is in the oven
Probier mal die Soße! | {Try/Taste} the sauce
Das Essen ist fertig. | {{The food/The meal} is ready/Dinner is ready/Lunch is ready}
Vorsicht, der Topf ist heiß! | {Careful/Be careful/Watch out/Caution/Look out}[,] the pot is hot
## Getränke | Essen und Trinken
Was möchtest du trinken? | What would you like to drink
Ein Glas Wasser, bitte. | {A/One} glass of water
Ich trinke keinen Alkohol. | I {do not drink [any]/drink no} alcohol
Der Tee ist noch zu heiß. | The tea is still too hot
Mit oder ohne Eis? | With or without ice
Ich möchte noch ein Bier. | {I {would like/want} another beer/I will have another beer/I would like one more beer}
Trinkst du Kaffee mit Milch? | {Do you {drink/take/have} [your] coffee with milk/Do you take milk in your coffee}
Prost! | {Cheers/Cheers to you}
## Auswärts essen | Essen und Trinken
Haben Sie einen Tisch für vier? | Do you have a table for {four/4}
Ich habe reserviert. | I have {a reservation/reserved/booked/a booking}
Die Speisekarte, bitte. | {The menu/{Can/Could/May} I have the menu}
Was ist die Suppe des Tages? | What is the soup of the day
Ich nehme das Hähnchen mit Reis. | I will {have/take} the chicken with rice
Ist das scharf? | Is {it/this/that} {spicy/hot}
Wir möchten bitte bezahlen. | We {would like/want} to pay
Der Rest ist für Sie. | {Keep the change/The rest is for you}
## Geschmack | Essen und Trinken
Schmeckt es dir? | {Do you like it/Does it taste good/Is it good/Do you like the food}
Die Suppe ist zu salzig. | The soup is too salty
Ich mag es nicht so süß. | I do not like it {so/that/too} sweet
Die Zitrone ist sauer. | The lemon is sour
Mein Lieblingsessen ist Pizza. | My favorite food is pizza
Das schmeckt nach Knoblauch. | {It/This/That} tastes {like/of} garlic
Ich bin satt. | I am {full/stuffed}
Möchtest du noch etwas? | Would you like {some more/something else/anything else/more/any more}
## Süßes und Kuchen | Essen und Trinken
Möchtest du ein Stück Schokolade? | {Would you like/Do you want} a piece of chocolate
Ich backe einen Kuchen. | I {am baking/bake} a cake
Kinder lieben Eis. | {Children/Kids} love ice cream
Zum Nachtisch gibt es Pudding. | {{For dessert[,] {there is/we have/we are having} pudding/{There is/We have/We are having} pudding for dessert}}
Zu viel Zucker ist ungesund. | Too much sugar is {unhealthy/not healthy/bad for you}
Die Kekse sind selbst gemacht. | The {cookies/biscuits} are {homemade/home made/self made}
Ein Eis mit Sahne, bitte. | {An/One} ice cream with [+whipped] cream
Ich kann nicht widerstehen. | I can not resist [it]
## Kleidung | Einkaufen und Geld
Ich brauche neue Schuhe. | I need [some] new shoes
Diese Hose ist zu lang. | {These/Those} {pants/trousers} are too long
Kann ich das Kleid anprobieren? | {Can/May/Could} I try on {the/this/that} dress
Welche Größe haben Sie? | {What size are you/What is your size/What size do you {have/wear/take/need}/Which size {are you/do you have/do you wear}}
Die Jacke gibt es auch in Blau. | {The jacket {is also available/also comes/is available} in blue [too]/The jacket comes in blue too/We [also] have the jacket in blue [too]/There is the jacket in blue too}
Zieh deinen Mantel an, es ist kalt. | Put {on your coat/your coat on}[,] it is cold
Die Mütze ist schön warm. | The {hat/cap/beanie} is {nice and warm/nicely warm}
Der Rock passt mir nicht mehr. | The skirt {does not fit [me] {anymore/any more/any longer}/no longer fits [me]}
## Farben und Muster | Einkaufen und Geld
Meine Lieblingsfarbe ist Grün. | My favorite color is green
Haben Sie das auch in Rot? | {Do you also have/Do you have} {this/that/it} in red [{too/as well}]
Der Himmel ist blau. | The sky is blue
Sie trägt eine gelbe Bluse. | She {is wearing/wears/has on} a yellow blouse
Das ist mir zu bunt. | {It/That/This} is too colorful [+for me]
Er hat ein graues Auto. | He has [got] a {gray} car
Ich mag Streifen lieber als Punkte. | I {prefer stripes to dots/like stripes {better/more} than dots}
Schwarz passt zu allem. | Black goes with everything
## Auf dem Markt einkaufen | Einkaufen und Geld
Samstags ist hier Markt. | {There is a market here on {Saturdays/Saturday}/On {Saturdays/Saturday}[,] there is a market here}
Was kosten die Eier? | {How much {are/do} the eggs [cost]/What do the eggs cost}
Alles ist ganz frisch. | Everything is {very/really/completely/totally/quite} fresh
Zwei Kilo Äpfel, bitte. | {Two/2} {kilos/kilograms/kilo} of apples
Darf ich probieren? | {Can/May/Could} I {try/taste} [+{it/one/some/this}]
Das ist zu viel. | {That/It/This} is too much
Haben Sie eine Tüte für mich? | Do you have a bag for me
Bis nächsten Samstag! | {See you/Until} next Saturday
## Preise und Geld | Einkaufen und Geld
Was kostet das zusammen? | {How much is {it/that/this/everything} {altogether/all together/together/in total}/What does {it/that/this} cost {altogether/all together/together/in total}/How much does {it/that/this} cost {altogether/all together/together/in total}}
Das ist günstig. | {That/It/This} is {cheap/inexpensive/a good price/affordable}
Kann ich mit Karte zahlen? | {Can/May/Could} I pay {by/with [a]/with my} card
Ich habe kein Bargeld dabei. | I {do not have any cash/have no cash/do not have cash} [+{with me/on me}]
Gibt es einen Rabatt? | Is there {a/any} discount
Das kann ich mir nicht leisten. | I can not afford {it/that/this}
Ich spare für eine Reise. | I am saving [+up] [money] for a {trip/journey}
Er hat mir Geld geliehen. | He {lent/has lent/loaned} me [some] money
## Online bestellen | Einkaufen und Geld
Ich habe es im Internet bestellt. | I {ordered/have ordered} it {on the internet/online}
Das Paket ist heute angekommen. | The {package/parcel} {arrived/came/has arrived} today
Es passt leider nicht. | {Unfortunately[,] it does not fit/It does not fit[,] unfortunately}
Ich möchte es zurückschicken. | I {would like/want} to {send it back/return it}
Wann kommt die Lieferung? | {When/What time} {does the delivery {come/arrive}/will the delivery {come/arrive}/is the delivery {coming/arriving}}
Der Versand ist kostenlos. | {Shipping/The shipping/Delivery/The delivery} is free
Ich habe mein Passwort vergessen. | I {forgot/have forgotten} my password
Klick auf diesen Knopf. | Click [on] this button
## Reklamieren | Einkaufen und Geld
Das ist kaputt. | {This/It/That} is broken
Ich möchte mein Geld zurück. | I {would like/want} {my money back/a refund/to have my money back}
Hier ist die Quittung. | Here is the receipt
Das habe ich nicht bestellt. | I {did not order/have not ordered} {this/that}
Da stimmt etwas nicht. | {Something is {wrong/not right} [{here/there}]/There is something wrong [{here/there}]}
Können Sie das umtauschen? | {Can/Could} you exchange {this/it/that}
Ich bin nicht zufrieden. | I am not {satisfied/happy}
Kann ich mit dem Chef sprechen? | {Can/May/Could} I {speak/talk} {to/with} the {boss/manager}
## Im Zug und am Bahnhof | Reisen
Von welchem Gleis fährt der Zug ab? | {Which/What} {platform/track} does the train {leave/depart/go} from
Eine Fahrkarte nach London, bitte. | {A/One} ticket to London
Der Zug hat Verspätung. | The train is {late/delayed}
Muss ich umsteigen? | Do I {have to/need to} change [trains]
Ist hier noch frei? | {Is this seat {free/taken}/Is {it/this} free/Is anyone sitting here}
Wir haben den Zug verpasst. | We {missed/have missed} the train
Wann kommen wir an? | {When/What time} {do/will} we arrive
Der nächste Halt ist unserer. | The next stop is ours
## Am Flughafen | Reisen
Wo ist der Schalter? | Where is the {counter/check-in counter/desk/check-in desk}
Mein Flug geht um neun. | My flight {leaves/is/departs/goes} at {nine/9} [o'clock]
Ich habe nur Handgepäck. | I {only have/have only/just have} {hand luggage/carry-on luggage/carry-on/hand baggage}
Hier ist mein Reisepass. | Here is my passport
Der Koffer ist zu schwer. | The {suitcase/bag/case} is too heavy
Ich möchte am Fenster sitzen. | I {would like/want} {to sit {by/at/next to/near} the window/a window seat}
Der Flug wurde abgesagt. | The flight {was/has been} {canceled}
Wo bekomme ich mein Gepäck? | Where {do/can} I {get/pick up/collect/find} my {luggage/baggage}
## Mit dem Auto | Reisen
Ich fahre nicht gern nachts. | I do not like {driving/to drive} at night
Wir stehen im Stau. | We are {stuck in traffic/in a traffic jam/stuck in a traffic jam}
Wo kann ich parken? | Where can I park
Wir müssen tanken. | We {have to/need to/must} {get gas/refuel/fill up/get petrol/buy gas/get some gas/get some petrol}
Fahr nicht so schnell! | {Don't/Do not} drive so {fast/quickly}
Die Ampel ist rot. | The {traffic light/light/traffic lights} {is/are} red
Hier darf man nicht parken. | {You {can not/are not allowed to/must not/may not} park here/Parking is not allowed here}
Ich habe mich verfahren. | I {got lost/am lost/have gotten lost/took a wrong turn}
## Nach dem Weg fragen | Reisen
Wie komme ich zum Bahnhof? | How {do/can} I get to the {train station/station/railway station}
Gehen Sie geradeaus. | {Go/Walk} straight [{ahead/on}]
Biegen Sie links ab. | Turn left
Ist es weit von hier? | Is it far [away] [+from here]
Es ist gleich um die Ecke. | It is {just/right} {around/round} the corner
Können Sie mir das auf der Karte zeigen? | {Can/Could} you show me {on the map/that on the map/it on the map/this on the map}
Wir haben uns verlaufen. | We {are/got/have gotten} lost
Auf der rechten Seite. | On the {right [hand] side/right}
## In der Stadt | Reisen
Die Stadt ist sehr alt. | The {city/town} is {very/really} old
Wo ist die Touristeninformation? | Where is the {tourist information [{office/center}]/tourist office}
Das Museum ist montags geschlossen. | The museum is closed on {Mondays/Monday}
Wir machen eine Stadtführung. | We are {taking/doing/going on} a {{city/guided/guided city} tour/tour of the city}
Die Kirche ist wunderschön. | The church is {beautiful/gorgeous/very beautiful/wonderful}
Wie alt ist dieses Gebäude? | How old is this building
Wo gibt es hier ein gutes Café? | {Where is {there a/a} good {cafe/café/coffee shop} {here/around here}/Where can I find a good {cafe/café/coffee shop} [{here/around here}]}
Es sind viele Touristen hier. | {There are {a lot of/many/lots of} tourists here/Many tourists are here}
## Urlaub planen | Reisen
Wohin fahrt ihr dieses Jahr? | Where are you {going/traveling} this year
Wir fliegen nach Spanien. | We are {flying/going} to Spain
Ich möchte ans Meer fahren. | I {would like/want} to go to the {sea/seaside/beach/ocean}
Hast du schon gepackt? | Have you {packed {yet/already}/already packed/packed}
Vergiss die Sonnencreme nicht! | {Don't/Do not} forget [+the] {sunscreen/sun cream/suntan lotion/sun lotion}
Wir bleiben zwei Wochen. | We {are staying/will stay/stay} [+for] {two/2} weeks
Der Urlaub war viel zu kurz. | {The/Our} {vacation/holiday} was {much/far/way} too short
Ich war noch nie in Amerika. | I have never been to {America/the {US/USA/United States}/the States}
## Am Meer | Reisen
Das Wasser ist warm. | The water is warm
Kannst du schwimmen? | Can you swim
Die Kinder bauen eine Sandburg. | The {children/kids} are building a {sandcastle/sand castle}
Ich liege gern in der Sonne. | I {like/enjoy/love} {lying/to lie} in the sun
Die Wellen sind hoch. | The waves are {high/big}
Wir haben Muscheln gesammelt. | We {collected/have collected/gathered} [{some/sea}] {shells/seashells}
Ich habe einen Sonnenbrand. | I {have/got/have got} [+a] sunburn
Der Strand ist fast leer. | The beach is {almost/nearly} empty
## In den Bergen | Reisen
Wir wandern gern. | We {like/enjoy/love} {hiking/to hike/to go hiking/going hiking}
Der Weg ist sehr steil. | The {path/way/trail/road} is {very/really} steep
Von hier hat man eine tolle Aussicht. | {{You have/There is/You get/One has} a {great/fantastic/wonderful/amazing} view from here/From here[,] {you have/there is/you get} a {great/fantastic/wonderful/amazing} view}
Oben liegt noch Schnee. | {There is still snow {at the top/on top/up there}/At the top[,] there is still snow}
Ich brauche eine Pause. | I need a break
Meine Füße tun weh. | My feet {hurt/are hurting}
Wir sind den ganzen Tag gelaufen. | We {walked/have walked/have been walking/hiked} all day [long]
Der Berg ist über zweitausend Meter hoch. | The mountain is {over/more than} {two thousand/2000} meters high
## Hotelwünsche | Reisen
Ich möchte ein Zimmer mit Bad. | {I {would like/want} a room with [a] {bath/bathroom}}
Gibt es hier WLAN? | {Is there/Do you have} {wifi/Wi-Fi/wireless internet/internet} [here]
Um wie viel Uhr gibt es Frühstück? | {What time/When} is breakfast [served]
Könnte ich noch ein Kissen haben? | {Could/Can/May} I have {another/one more/an extra} pillow
Die Dusche ist kaputt. | The shower {is broken/does not work/is not working}
Mein Zimmer ist zu laut. | My room is too {loud/noisy}
Wir reisen morgen ab. | We {are leaving/leave/will leave/are checking out} tomorrow
Können Sie mich um sieben wecken? | {Can/Could} you wake me [up] at {seven/7} [o'clock]
## Taxi und Bus | Reisen
Können Sie mir ein Taxi rufen? | {Can/Could} you call [me] a {taxi/cab} [for me]
Zum Flughafen, bitte. | To the airport
Halten Sie bitte hier. | {Stop here/Pull over here}
Wann fährt der nächste Bus? | {When/What time} {does the next bus {leave/go/depart}/is the next bus}
Die Haltestelle ist da drüben. | The [bus] stop is over there
Der Bus ist schon weg. | The bus {has already {left/gone}/is already gone/already left}
Wie lange dauert die Fahrt? | How long {does the {trip/ride/journey/drive} take/is the {trip/ride/journey/drive}/will the {trip/ride/journey/drive} take}
Behalten Sie den Rest. | Keep the change
## Beim Arzt | Gesundheit
Ich brauche einen Termin. | I need an appointment
Was fehlt Ihnen? | {What is wrong [+with you]/What is the {matter/problem}/What seems to be the problem}
Mir ist schwindelig. | I {feel/am/am feeling} dizzy
Ich habe Fieber und Husten. | I have [got] {a fever/fever/a temperature} and {a cough/cough}
Seit wann haben Sie das? | {How long have you had {this/it/that}/Since when have you had {this/it/that}}
Tief einatmen, bitte. | {Breathe in deeply/Take a deep breath/Breathe deeply/Breathe in deep}
Ich nehme jeden Tag Tabletten. | I take {pills/tablets} {every/each} day
Es ist nichts Ernstes. | It is {nothing/not anything} serious
## Schmerzen | Gesundheit
Mein Kopf tut weh. | {My head {hurts/aches/is hurting}/I have a headache}
Ich habe Bauchschmerzen. | {I have [got] {a stomach ache/stomach ache/a stomachache/stomachache/a tummy ache/stomach pain/stomach pains}/My {stomach/tummy/belly} hurts}
Wo tut es weh? | Where does it hurt
Ich habe mir den Arm gebrochen. | I {broke/have broken} my arm
Mein Knie ist geschwollen. | My knee is swollen
Haben Sie etwas gegen Kopfschmerzen? | Do you have {something/anything} for {a headache/headaches/headache/my headache}
Es wird schon besser. | It is [already] getting better [already]
Ich habe mich geschnitten. | I {cut myself/have cut myself}
## In der Apotheke | Gesundheit
Ich brauche etwas gegen Husten. | I need something for {a cough/my cough/the cough/cough/coughs}
Brauche ich ein Rezept? | Do I need a prescription
Wie oft muss ich das nehmen? | How often {do I {have to/need to}/should I/must I} take {it/this/that/them}
Dreimal am Tag nach dem Essen. | Three times {a/per} day after {meals/eating/food/the meal}
Hat es Nebenwirkungen? | {Does it have/Are there} [any] side effects
Ich hätte gern Pflaster. | {I would like/Can I have/Could I have} [+some] {band-aids/plasters/bandages}
Ich bin allergisch gegen Penizillin. | I am allergic to penicillin
Die Tropfen sind für die Augen. | The drops are for the eyes
## Gesund leben | Gesundheit
Ich gehe jeden Tag spazieren. | I {go for a walk/take a walk/go walking} {every/each} day
Du solltest mehr Wasser trinken. | You should drink more water
Ich versuche abzunehmen. | I {am trying/try} to lose weight
Er hat aufgehört zu rauchen. | He {stopped/quit/has stopped/has quit/gave up/has given up} smoking
Schlaf ist sehr wichtig. | Sleep is {very/really} important
Ich mache zweimal pro Woche Sport. | I {exercise/do sports/do sport/work out/do exercise} {twice/two times} a week
Zu viel Stress macht krank. | Too much stress makes you {sick/ill}
Ich fühle mich viel besser. | I {feel/am feeling} much better
## Der Körper | Gesundheit
Wasch dir die Hände! | Wash your hands
Meine Nase läuft. | {My nose is running/I have a runny nose}
Er hat große Füße. | He has [got] {big/large} feet
Mach die Augen zu. | {Close/Shut} your eyes
Mein Rücken ist verspannt. | My back is {tense/stiff/tight}
Sie hat sich den Finger verbrannt. | She {burned/burnt/has burned/has burnt} her finger
Meine Hände sind kalt. | My hands are cold
Ich höre schlecht auf dem linken Ohr. | {I {can not hear well/do not hear well/hear badly} {in/with/on} my left ear/My hearing is bad in my left ear}
## Hilfe! | Gesundheit
Rufen Sie einen Krankenwagen! | Call an ambulance
Es gab einen Unfall. | {There was/There has been} an accident
Ist jemand verletzt? | Is {anyone/anybody/someone/somebody} {hurt/injured}
Rufen Sie die Polizei! | Call the police
Meine Tasche wurde gestohlen. | {My {bag/purse/handbag} {was/has been} stolen/{Someone/Somebody} stole my {bag/purse/handbag}}
Ich habe meinen Pass verloren. | I {lost/have lost} my passport
Können Sie mir helfen? | {Can/Could} you help me
Bleiben Sie ruhig. | {Stay/Keep/Remain} calm
## Im Büro | Arbeit und Termine
Ich arbeite in einem Büro. | I work in an office
Die Besprechung beginnt um zehn. | The meeting {starts/begins} at {ten/10} [o'clock]
Mein Chef ist im Urlaub. | My boss is on {vacation/holiday}
Ich habe heute viel zu tun. | {I have {a lot/lots} to do today/I am very busy today/Today I have {a lot/lots} to do}
Kannst du mir die E-Mail schicken? | {Can/Could} you send me the {email/e-mail}
Der Drucker hat kein Papier mehr. | The printer {is out of paper/has no [more] paper [left]/has run out of paper}
Meine Kollegen sind nett. | My {colleagues/coworkers/co-workers/workmates} are {nice/friendly/kind}
Ich mache jetzt Feierabend. | I am {finishing work/done working/done/finished/leaving work/going home/finishing} [now] [for today]
## Beruf und Karriere | Arbeit und Termine
Ich suche eine neue Arbeit. | I am looking for {a new job/new work}
Sie arbeitet als Krankenschwester. | She works as a nurse
Er verdient gut. | He {earns {good money/well/a good salary/a lot}/makes good money}
Ich arbeite nur halbtags. | I {only work/work only/just work} {part time/part-time/half days}
Mein Mann ist in Rente. | My husband {is retired/has retired}
Ich habe zwanzig Jahre dort gearbeitet. | I {worked/have worked} there for {twenty/20} years
Was wolltest du früher werden? | What did you {want to {be/become}/use to want to be}
Die Arbeit macht mir Spaß. | {I enjoy {my/the} {work/job}/{The/My} {work/job} is fun/I like {my/the} {work/job}}
## Telefonieren | Arbeit und Termine
Wer ist da, bitte? | {Who is {calling/there/this/speaking/it}/Who am I speaking to}
Kann ich mit Frau Klein sprechen? | {Can/May/Could} I {speak/talk} {to/with} {Mrs/Ms} Klein
Einen Moment, bitte. | {One/Just a/Just one/A} {moment/second/minute}
Sie ist gerade nicht da. | She is not {here/in/there} {right now/at the moment/now}
Möchten Sie eine Nachricht hinterlassen? | Would you like to leave a message
Ich rufe später noch einmal an. | I {will call {again later/back later/later again/back again later}/will phone again later}
Die Verbindung ist schlecht. | The {connection/line} is bad
Mein Akku ist fast leer. | My battery is {almost/nearly} {empty/dead/flat}
## Termine machen | Arbeit und Termine
Passt dir Dienstag? | {Does Tuesday work for you/Does Tuesday suit you/Is Tuesday {okay/good/all right/fine} [for you]}
Am Vormittag habe ich keine Zeit. | {In the morning[,] I {do not have [any] time/have no time/am not free}/I {do not have [any] time/have no time/am not free} in the morning}
Können wir den Termin verschieben? | Can we {move/postpone/reschedule/change} the {appointment/meeting}
Ich komme zehn Minuten später. | I {will be/am going to be/am} {ten/10} minutes late
Wann haben Sie geöffnet? | {When/What time} are you open
Der Termin ist nächste Woche. | The {appointment/meeting} is next week
Ich schreibe es mir auf. | I {will write/am writing/write} it down
Um halb neun treffen wir uns. | {We {will meet/are meeting/meet} at {half past eight/eight thirty}/At {half past eight/eight thirty}[,] we {will meet/meet/are meeting}}
## Auf der Bank | Arbeit und Termine
Ich möchte Geld abheben. | I {would like/want} to withdraw [some] money
Wo ist der nächste Geldautomat? | Where is the {nearest/next/closest} {ATM/cash machine/cashpoint}
Ich möchte ein Konto eröffnen. | I {would like/want} to open [up] {an account/a bank account}
Meine Karte wurde gesperrt. | My card {was/has been/is} {blocked/locked}
Hier unterschreiben, bitte. | Sign here
Wie hoch sind die Gebühren? | {How {high/much} are the {fees/charges}/What are the {fees/charges}}
Ich möchte Geld überweisen. | I {would like/want} to transfer [some] money
Die Bank schließt um vier. | The bank closes at {four/4} [o'clock]
## Post und Briefe | Arbeit und Termine
Ich möchte dieses Paket schicken. | I {would like/want} to {send/mail/post} this {package/parcel}
Was kostet ein Brief nach Deutschland? | {How much {is/does} a letter to Germany [cost]/What does a letter to Germany cost}
Ich brauche drei Briefmarken. | I need {three/3} stamps
Hast du die Postkarte bekommen? | {Did you get/Have you received/Did you receive/Have you gotten/Have you got} the postcard
Ich habe ihr einen Brief geschrieben. | I {wrote/have written} {her a letter/a letter to her}
Die Adresse ist falsch. | The address is {wrong/incorrect}
Wo ist der Briefkasten? | Where is the {mailbox/postbox/post box/letterbox}
Es dauert ungefähr eine Woche. | It takes {about/approximately/around/roughly} {a/one} week
## Computer und Handy | Arbeit und Termine
Mein Handy ist weg. | My {phone/cell phone/mobile phone/mobile/cellphone} is {gone/missing/lost}
Kannst du mir deine Nummer geben? | {Can/Could} you give me your number
Der Computer ist sehr langsam. | The computer is {very/really} slow
Ich habe dir eine Nachricht geschickt. | I {sent/have sent} {you a message/a message to you}
Mach bitte ein Foto von uns. | {Take/Please take} a {photo/picture} of us
Wie ist das WLAN-Passwort? | What is the {wifi/Wi-Fi} password
Ich muss mein Handy aufladen. | I {have to/need to/must} charge my {phone/cell phone/mobile phone/mobile/cellphone}
Schalte es aus und wieder an. | {{Turn/Switch} it off and [{turn/switch} it] [back] on [+again]}
## In der Schule | Arbeit und Termine
Die Kinder gehen gern in die Schule. | The {children/kids} like {going/to go} to school
Hast du deine Hausaufgaben gemacht? | {Did you do/Have you done} your homework
Mathe war mein Lieblingsfach. | {Math/Maths/Mathematics} was my favorite subject
Die Lehrerin ist streng. | The teacher is strict
Er hat eine gute Note bekommen. | He {got/has gotten/has got/received} a good {grade/mark}
Morgen schreiben wir einen Test. | {{Tomorrow we/We} {have/are having/are taking/will have/are writing} a test [tomorrow]}
Die Ferien beginnen am Freitag. | The {holidays/vacation/holiday} {{start/begin}/{starts/begins}} on Friday
Ich habe viel gelernt. | I {learned/have learned/learnt/have learnt/studied} {a lot/much}
## Englisch lernen | Arbeit und Termine
Ich lerne seit drei Jahren Englisch. | I have been {learning/studying} English for {three/3} years
Meine Aussprache ist nicht gut. | My pronunciation is not {good/very good}
Was bedeutet dieses Wort? | {What does this word mean/What is the meaning of this word}
Wie schreibt man das? | How do you {spell/write} {that/it/this}
Ich übe jeden Tag. | I practice {every/each} day
Verstehst du mich? | Do you understand me
Ich habe einen Fehler gemacht. | I {made/have made} a mistake
Englisch macht Spaß. | {English is fun/Learning English is fun}
## Hobbys | Freizeit
Was machst du in deiner Freizeit? | What do you do in your {free/spare} time
Ich lese gern Krimis. | I {like/enjoy/love} {reading/to read} {crime {novels/stories}/detective {novels/stories}/mysteries/thrillers}
Mein Mann angelt gern. | My husband {likes/enjoys/loves} {fishing/to fish}
Ich stricke einen Schal. | I am knitting a scarf
Sie malt sehr schöne Bilder. | She paints {very/really} {beautiful/nice/lovely/pretty} pictures
Er sammelt alte Münzen. | He collects old coins
Wir spielen oft Karten. | We often play cards
Ich tanze gern. | I {like/enjoy/love} {dancing/to dance}
## Sport | Freizeit
Er spielt jeden Samstag Fußball. | He plays {soccer/football} every Saturday
Wer hat gewonnen? | Who won
Wir haben zwei zu eins verloren. | We lost two [+to] one
Ich fahre gern Fahrrad. | I {like/enjoy/love} {riding my bike/cycling/riding a bike/to ride a bike/to ride my bike/biking/to cycle}
Kannst du Ski fahren? | Can you ski
Sie läuft sehr schnell. | She runs {very/really} fast
Das Spiel war spannend. | The {game/match} was {exciting/thrilling}
Ich gehe einmal pro Woche schwimmen. | I {go swimming/swim} once a week
## Musik | Freizeit
Welche Musik hörst du gern? | {What/Which} [kind of] music do you like [+{to listen to/listening to}]
Ich singe in einem Chor. | I sing in a choir
Er spielt sehr gut Klavier. | He plays [+the] piano {very/really} well
Das Lied kenne ich. | I know {this/that/the} song
Mach die Musik leiser! | {Turn {down the music/the music down}/Turn the volume down}
Das Konzert war ausverkauft. | The concert was sold out
Früher habe ich Gitarre gespielt. | I {used to play/played} [+the] guitar [{in the past/before}]
Dieses Lied macht mich glücklich. | This song makes me happy
## Filme und Fernsehen | Freizeit
Was läuft heute im Fernsehen? | What is on {TV/television} {today/tonight}
Der Film war langweilig. | The {movie} was boring
Ich mag lustige Filme. | I like funny {movies}
Hast du die Nachrichten gesehen? | {Did you see/Have you seen/Did you watch/Have you watched} the news
Die Serie hat zehn Folgen. | The {series/show} has {ten/10} episodes
Wer spielt die Hauptrolle? | {Who {plays/is playing} the {lead/main} [+role]/Who plays the leading role/Who is the {lead/main} actor}
Schalte bitte um. | {Change the channel/Switch channels/Switch the channel}
Das Ende war traurig. | The {end/ending} was sad
## Bücher und Lesen | Freizeit
Ich lese gerade ein gutes Buch. | I am reading a good book [{right now/at the moment}]
Wovon handelt das Buch? | What is the book about
Das Buch hat mir gefallen. | I {liked/enjoyed} the book
Kannst du mir ein Buch empfehlen? | {Can/Could} you recommend [me] a book [to me]
Ich lese die Zeitung online. | I read the {newspaper/paper} online
Ich brauche meine Lesebrille. | I need my reading glasses
Sie liest den Kindern eine Geschichte vor. | She {is reading/reads} {the children a story/a story to the children/the kids a story/a story to the kids}
Das erste Kapitel ist kurz. | The first chapter is short
## Am Wochenende | Freizeit
Was machst du am Wochenende? | What are you {doing/going to do} {on/at/this/over} the weekend
Wir schlafen gern lange. | We {like/love/enjoy} {sleeping in/to sleep in/sleeping late/to sleep late/sleeping long/to sleep long}
Am Sonntag besuchen wir Oma. | {{On Sunday[,] we/We} {are visiting/will visit/visit/are going to visit} {grandma/granny/our grandma/grandmother} [on Sunday]}
Lass uns ins Kino gehen. | {Let's/Let us} go to the {movies/cinema/movie theater}
Ich möchte mich ausruhen. | I {would like/want} to {rest/relax/get some rest/have a rest/take a rest}
Gestern waren wir im Zoo. | {{Yesterday[,] we/We} {were at/went to} the zoo [yesterday]}
Das Wochenende war zu kurz. | The weekend was too short
Hast du schon etwas vor? | {Do you have {any plans/plans} [already] [yet]/Do you already have plans/Do you have anything planned/Have you got any plans}
## Spiele und Rätsel | Freizeit
Wer fängt an? | Who {starts/begins/is starting/goes first}
Du bist dran. | {It is your turn/It is your go/Your turn/You are next}
Ich habe gewonnen! | {I won/I have won/I win}
Das ist gegen die Regeln. | {That/This/It} is against the rules
Ich löse gern Rätsel. | I {like/enjoy/love} {{solving/doing} puzzles/to {solve/do} puzzles/{solving/doing} riddles/to solve riddles}
Noch eine Runde? | {Another/One more} {round/game}
Er verliert nicht gern. | He does not like {losing/to lose}
Das war Glück. | {That/It/This} was {luck/lucky/just luck}
## Wetter heute | Natur und Jahr
Heute scheint die Sonne. | {{The sun is shining/The sun shines/It is sunny} today/Today[,] {the sun is shining/it is sunny/the sun shines}}
Es regnet schon wieder. | It is raining again
Es ist sehr windig. | It is {very/really} windy
Morgen soll es schneien. | {{It is supposed to/It should/It will/It is going to} snow tomorrow/Tomorrow[,] it {is supposed to/should/will/is going to} snow}
Mir ist kalt. | {I am {cold/freezing}/I feel cold}
Nimm einen Regenschirm mit. | {Take/Bring} an umbrella [+with you]
Es sind dreißig Grad. | It is {thirty/30} degrees
Was für ein schöner Tag! | What a {beautiful/lovely/nice/wonderful} day
## Jahreszeiten | Natur und Jahr
Der Frühling ist meine Lieblingszeit. | Spring is my favorite {season/time/time of year/time of the year}
Im Sommer sind die Tage lang. | {In [+the] summer[,] the days are long/The days are long in [the] summer}
Im Herbst werden die Blätter bunt. | {In [+the] {fall/autumn}[,] the leaves {turn/become/are/get} {colorful/different colors}/In [+the] {fall/autumn}[,] the leaves change color/The leaves {turn/become/get} colorful in [the] {fall/autumn}}
Im Winter ist es früh dunkel. | {In [+the] winter[,] it {gets/is} dark early/It {gets/is} dark early in [the] winter}
Die Kinder bauen einen Schneemann. | The {children/kids} are {building/making} a snowman
Es wird langsam wärmer. | It is [slowly] getting warmer [slowly]
Der Schnee schmilzt. | The snow is melting
Ich mag den Winter nicht. | I do not like [the] winter
## Tage und Monate | Natur und Jahr
Heute ist Mittwoch. | {Today is/It is} Wednesday [today]
Mein Geburtstag ist im August. | My birthday is in August
Welcher Tag ist heute? | {What day is {it [+today]/today}/Which day is {it [today]/today}}
Am Montag fange ich an. | {{On Monday[,] I/I} {{will/am going to} {start/begin}/{start/begin}/am starting} [on Monday]}
Der Mai war sehr nass. | May was {very/really} {wet/rainy}
Der Dezember hat einunddreißig Tage. | December has {thirty-one/31} days
In drei Tagen fliegen wir. | {{In three days[,] we/We} {fly/are flying/will fly/are leaving} [in three days]}
Letztes Jahr war ich krank. | {{Last year[,] I/I} was {sick/ill} [last year]}
## Uhrzeit | Natur und Jahr
Wie spät ist es? | {What time is it/What is the time/Do you have the time}
Es ist halb drei. | It is {half past two/two thirty}
Es ist Viertel vor acht. | It is {{a quarter/quarter} {to/of/before} eight/seven forty-five}
Der Laden öffnet um neun. | The {store/shop} opens at {nine/9} [o'clock]
Es ist schon spät. | It is already late
Ich bin in fünf Minuten da. | I {will/am going to} be there in {five/5} minutes
Du kommst immer zu spät. | {You are always late/You always {come/arrive} late/You are always too late}
Wir haben noch Zeit. | We still have [{some}] time
## Tiere | Natur und Jahr
Die Kuh gibt Milch. | {{The cow gives/Cows give/A cow gives/The cow produces} milk}
Im Wald leben Rehe. | {{Deer live in the {forest/woods}/There are deer in the {forest/woods}}}
Der Vogel hat ein Nest gebaut. | The bird {built/has built} a nest
Elefanten haben ein gutes Gedächtnis. | Elephants have [+a] good {memory/memories}
Bienen machen Honig. | Bees make honey
Hast du den Fuchs gesehen? | {Did you see/Have you seen} the fox
Das Pferd ist sehr schnell. | The horse is {very/really} fast
Ich habe Angst vor Spinnen. | I am {afraid/scared} of spiders
## Natur und Umwelt | Natur und Jahr
Die Luft hier ist sehr sauber. | The air [+here] is {very/really} clean [here]
Wir trennen unseren Müll. | We {separate/sort/recycle} our {trash/garbage/rubbish/waste}
Der Mond ist heute sehr hell. | {The moon is {very/really} bright {today/tonight}/{Today/Tonight}[,] the moon is {very/really} bright}
Am Himmel sind viele Sterne. | There are {a lot of/many/lots of} stars in the sky
Ich gehe gern im Wald spazieren. | I {like/love/enjoy} {{going for walks/walking/going for a walk/taking walks} in the {forest/woods}/to {walk/go for a walk/go for walks} in the {forest/woods}}
Der See ist sehr tief. | The lake is {very/really} deep
Wir müssen Wasser sparen. | We {have to/need to/must} save water
Die Bäume sind sehr alt. | The trees are {very/really} old
## Gefühle | Gefühle und Meinung
Ich bin so glücklich! | I am so happy
Warum bist du traurig? | Why are you sad
Er ist sauer auf mich. | He is {angry/mad} {at/with} me
Ich mache mir Sorgen. | I am {worried/worrying/concerned}
Hab keine Angst. | {Don't/Do not} be {afraid/scared}
Ich bin stolz auf dich. | I am proud of you
Du fehlst mir. | I miss you
Das hat mich überrascht. | {{That/It/This} surprised me/I was surprised [by {that/it}]}
## Meinung sagen | Gefühle und Meinung
Ich glaube, du hast recht. | I {think/believe} [that] you are right
Das finde ich auch. | {I think so[,] too/I agree/I think that[,] too}
Da bin ich anderer Meinung. | {I {disagree/do not agree/do not think so/see it differently}/I have a different opinion}
Was denkst du darüber? | What do you think {about {it/that/this}/of {it/that/this}}
Das ist mir egal. | {I do not {care/mind}/It does not matter to me}
Meiner Meinung nach ist das falsch. | {In my opinion[,] {that/this/it} is wrong/{That/This/It} is wrong[,] in my opinion}
Es kommt darauf an. | {It/That} depends
Das ist eine gute Frage. | {That/This/It} is a good question
## Mögen und nicht mögen | Gefühle und Meinung
Ich liebe Blumen. | I love flowers
Ich mag keinen Fisch. | I do not like fish
Was magst du lieber, Tee oder Kaffee? | {What/Which} do you {prefer/like {better/more}}[,] tea or coffee
Das gefällt mir sehr gut. | I {like {it/this/that} {very much/a lot}/really like {it/this/that}}
Ich hasse es zu warten. | I hate {waiting/to wait}
Ich esse lieber zu Hause. | I {prefer {eating/to eat} at home/would rather eat at home/like eating at home better}
Er mag laute Musik. | He likes loud music
Das ist nicht mein Geschmack. | {That/This/It} is not {my taste/to my taste/my cup of tea}
## Wünsche und Träume | Gefühle und Meinung
Ich würde gern um die Welt reisen. | I would {like/love} to travel {around/round} the world
Ich wünsche mir ein Haus am See. | {I {wish for/want/dream of/would like/would love} a house {by/at/on} the lake/I wish I had a house {by/at/on} the lake}
Mein Traum ist wahr geworden. | My dream {came/has come} true
Hoffentlich haben wir Glück. | {Hopefully[,] we {will be/are/get} lucky/I hope [that] we {are/will be/get} lucky}
Ich hätte gern mehr Zeit. | I would {like/love} [to have] more time
Eines Tages lerne ich surfen. | {One day[,] I {will/am going to} learn [how] to surf/I {will/am going to} learn [how] to surf {one day/someday}}
Was wünschst du dir? | {What do you {wish for/want}/What would you like}
Ich freue mich auf den Sommer. | I am looking forward to [the] summer
## Höflich bitten | Gefühle und Meinung
Könnten Sie die Tür aufhalten? | {Could/Can/Would} you hold the door [+open]
Darf ich Sie etwas fragen? | {Can/May/Could} I ask you {something/a question}
Würden Sie mir bitte das Salz geben? | {Would/Could/Can} you {pass/give/hand} me the salt
Entschuldigen Sie die Störung. | {Sorry {to bother you/to disturb you/for the interruption/for bothering you/for disturbing you}/I am sorry {to bother you/to disturb you/for bothering you/for disturbing you}/Excuse the interruption}
Haben Sie einen Moment Zeit? | Do you have a {moment/minute/second}
Nach Ihnen! | After you
Das ist sehr nett von Ihnen. | {That/It/This} is {very/really} {kind/nice} of you
Gern geschehen. | {You are welcome/My pleasure/Not at all/No problem/Don't mention it}
## Zustimmen und ablehnen | Gefühle und Meinung
Ja, natürlich. | {Yes[,] of course/Of course}
Auf keinen Fall! | {No way/Absolutely not/Under no circumstances/By no means/In no case}
Vielleicht später. | {Maybe/Perhaps} later
Einverstanden. | {Agreed/I agree/Okay/All right}
Nein, das geht leider nicht. | No[,] {{unfortunately[,] {that is not possible/it is not possible/that does not work}}/{that is not possible[,] unfortunately}/I am afraid that is not possible/I am afraid not}
Warum nicht? | Why not
Ich weiß es nicht genau. | I {do not know exactly/am not {sure/quite sure/exactly sure}/do not know for sure}
Du hast völlig recht. | You are {absolutely/completely/totally/quite} right
## Entschuldigen | Gefühle und Meinung
Entschuldigung, das war mein Fehler. | {Sorry/I am sorry/Excuse me}[,] {that/it} was my {mistake/fault}
Das wollte ich nicht. | {I did not mean {to/it/that/to do that}/I did not want that}
Tut mir leid, dass ich zu spät bin. | {Sorry [that] I am late/I am sorry [that] I am late/Sorry for being late/I am sorry for being late}
Macht nichts. | {Never mind/No problem/It does not matter/That does not matter/No worries/It is okay/That is okay/That is all right}
Bist du mir böse? | Are you {angry/mad} {at/with} me
Ich mache es wieder gut. | I will make {it up to you/up for it/it up}
Es war keine Absicht. | {It was not {intentional/on purpose}/I did not do it on purpose/It was an accident/It was unintentional}
Vergiss es einfach. | Just forget [about] it
## Früher und Kindheit | Zeit und Geschichten
Als Kind habe ich auf dem Land gelebt. | {As a child[,] I {lived/used to live}/When I was a child[,] I {lived/used to live}/I {lived/used to live}} in the {country/countryside} [{as a child/when I was a child}]
Früher war alles billiger. | {Everything {was/used to be} cheaper [+{in the past/before/back then}]/In the past[,] everything was cheaper}
Wir hatten keinen Fernseher. | We {did not have a/had no} {TV/television}
Ich bin zu Fuß zur Schule gegangen. | I {walked/used to walk/went} to school [on foot]
Meine Oma hat immer Geschichten erzählt. | My {grandma/grandmother/granny} always {told/used to tell} stories
Wir haben im Garten gespielt. | We {played/used to play} in the {garden/yard}
Ich war ein ruhiges Kind. | I was a quiet {child/kid}
Erinnerst du dich daran? | Do you remember {that/it/this}
## Was gestern war | Zeit und Geschichten
Gestern war ich einkaufen. | {{Yesterday[,] I/I} {went shopping/was shopping/went to the store} [yesterday]}
Wir haben im Restaurant gegessen. | We {ate/had dinner/had lunch/had a meal} {in/at} {a/the} restaurant
Ich habe einen alten Freund getroffen. | I {met/ran into/saw} an old friend
Es hat den ganzen Tag geregnet. | It rained {all day [long]/the whole day}
Sie ist früh ins Bett gegangen. | She went to bed early
Ich habe den Schlüssel vergessen. | I {forgot/have forgotten} {the/my} {key/keys}
Hast du gut geschlafen? | Did you sleep well
Was hast du gestern gemacht? | What did you do yesterday
## Was ich vorhabe | Zeit und Geschichten
Morgen fahre ich zu meiner Schwester. | {{Tomorrow[,] I/I} {am going/will go/am driving/will drive/am going to go} to {my sister's [{house/place}]/my sister/see my sister} [tomorrow]}
Ich werde das Zimmer streichen. | I {am going to/will} paint the room
Wir wollen nächstes Jahr umziehen. | {We want to {move/move house} next year/Next year[,] we want to move}
Ich rufe dich morgen an. | {I {will/am going to} call you tomorrow/Tomorrow[,] I will call you}
Was kochst du heute Abend? | What are you {cooking/making/going to cook} {tonight/this evening}
Er kommt am Donnerstag zurück. | He {is coming/comes/will come/will be/is} back on Thursday
Ich habe noch keine Pläne. | {I {do not have any/have no} plans yet/I have no plans}
Bald habe ich Urlaub. | {I {have/will have/am going to have} [{a/my}] {vacation/holiday} soon/Soon[,] I {have/will have} [{a/my}] {vacation/holiday}/I will be on {vacation/holiday} soon/I am going on {vacation/holiday} soon}
## Erfahrungen | Zeit und Geschichten
Warst du schon einmal in Irland? | Have you ever been to Ireland
Ich habe noch nie Sushi gegessen. | I have never {eaten/tried/had} sushi
Ich habe den Film schon gesehen. | {I have already seen/I have seen/I already saw} the {movie} [already]
Wir sind gerade angekommen. | We {have just/just} arrived
Sie hat viel erlebt. | She has {experienced {a lot/much}/been through a lot/seen a lot}
Hast du je einen Bären gesehen? | Have you ever seen a bear
Ich habe hier lange gelebt. | I {have lived/lived} here [for] a long time
Er hat es noch nicht bemerkt. | He has not noticed [{it/that}] yet
## Wenn und falls | Zeit und Geschichten
Wenn es regnet, bleiben wir zu Hause. | {If it rains[,] we {will stay/stay/are staying} [at] home/We {will stay/stay/are staying} [at] home if it rains}
Ruf mich an, wenn du da bist. | {Call me when you {are there/get there/arrive/are here}/When you {are there/get there/arrive}[,] call me}
Falls du Hilfe brauchst, sag Bescheid. | {If you need [{any/some}] help[,] {let me know/tell me}/{Let me know/Tell me} if you need [{any/some}] help}
Wenn ich Zeit habe, lese ich. | {{When/If/Whenever} I have [the] time[,] I read/I read {when/if/whenever} I have [the] time}
Wenn ich reich wäre, würde ich reisen. | {If I {were/was} rich[,] I would travel/I would travel if I {were/was} rich}
An deiner Stelle würde ich gehen. | {If I were you[,] I would {go/leave}/I would {go/leave} if I were you/In your place[,] I would {go/leave}}
Wenn du willst, komme ich mit. | {If you {want/like}[,] I {will come/can come} {with you/along/too}/I will come {with you/along/too} if you {want/like}}
Warte, bis ich fertig bin. | Wait {until/till} I am {finished/done/ready}
## Vergleiche | Zeit und Geschichten
Heute ist es wärmer als gestern. | {{Today[,] it is/It is} warmer than yesterday/It is warmer today than [it was] yesterday/Today is warmer than yesterday}
Das ist der beste Kuchen der Welt. | {This/That/It} is the best cake in the world
Mein Auto ist kleiner als deins. | My car is smaller than yours
Er ist genauso alt wie ich. | He is {{as old as/just as old as/exactly as old as} {me/I am/I}/the same age as {me/I am}}
Dieser Weg ist kürzer. | This {way/path/route/road} is shorter
Englisch ist leichter als Französisch. | English is easier than French
Das ist viel schlimmer. | {That/This/It} is {much/far/a lot/way} worse
Welches ist billiger? | {Which [one] is cheaper/What is cheaper}
## Mengen und Zahlen | Zeit und Geschichten
Wie viele Personen kommen? | How many {people/persons/guests} are {coming/there}
Es ist nur noch wenig Milch da. | {There is only a little milk left/There is {not much/little} milk left/We only have a little milk left}
Das ist mehr als genug. | {That/This/It} is more than enough
Ich brauche ein paar Nägel. | I need {a few/some/a couple of} nails
Die Hälfte ist für dich. | {Half is/Half of it is/The half is/Half of {this/that} is} for you
Es waren über hundert Leute da. | {There were {over/more than} {a hundred/one hundred/100} people [+there]/{Over/More than} {a hundred/one hundred/100} people were there}
Wie viel Zucker nimmst du? | How much sugar do you {take/want/use}
Fast alle sind gekommen. | {Almost/Nearly} {everyone/everybody/all of them} {came/has come/have come}
## Wo ist was? | Zeit und Geschichten
Wo sind meine Schlüssel? | Where are my keys
Das Buch liegt auf dem Tisch. | The book is [lying] on the table
Die Brille ist in der Tasche. | The glasses are in the {bag/pocket/purse/handbag}
Der Supermarkt ist gegenüber der Kirche. | The supermarket is {opposite/across from} the church
Zwischen den Häusern steht ein Baum. | {There is a tree between the houses/A tree stands between the houses/Between the houses[,] there is a tree}
Hinter dem Haus ist ein Garten. | {There is a {garden/yard} behind the house/Behind the house[,] {there is/is} a {garden/yard}}
Er steht vor der Tür. | He is [standing] {in front of/at/outside} the door
Ich habe überall gesucht. | I {looked/have looked/searched/have searched} everywhere
## Kleine Fragen | Zeit und Geschichten
Wer war das? | Who was {that/it/this}
Warum lachst du? | Why are you laughing
Wessen Jacke ist das? | {Whose {jacket/coat} is {this/that/it}/Whose is {this/that} {jacket/coat}}
Was ist passiert? | {What happened/What has happened}
Worauf wartest du? | What are you waiting for
Wie lange dauert das? | How long {does {it/that/this} take/will {it/that/this} take/is {it/that/this} going to take}
Woher weißt du das? | How do you know {that/this/it}
Hast du kurz Zeit? | {Do you have a {moment/minute/second/sec}/Have you got a {moment/minute/second/sec}}
## Kurze Aufforderungen | Zeit und Geschichten
Komm her! | {Come here/Come over here}
Warte auf mich! | Wait for me
Sei vorsichtig! | {Be careful/Take care}
Hör mir zu! | Listen to me
Vergiss deinen Schlüssel nicht. | {Don't/Do not} forget your {key/keys}
Mach das Fenster zu. | {Close/Shut} the window
Bring mir bitte ein Glas Wasser. | {Bring/Get} me a glass of water
Lass uns gehen! | {{Let's/Let us} go [now]}
## Baby und Kleinkind | Leute und Familie
Das Baby schläft. | The baby is {sleeping/asleep}
Es hat Hunger. | {It/He/She/The baby} is hungry
Wie heißt der Kleine? | {What is {his/the baby's/the little one's} name/What is the little {one/boy} called}
Er bekommt den ersten Zahn. | He is getting his first tooth
Darf ich sie halten? | {Can/May/Could} I hold her
Der Kinderwagen steht im Flur. | The {stroller/baby carriage/pram/pushchair/buggy} is in the {hallway/hall/corridor}
Sie hat die ganze Nacht geweint. | She cried all night [long]
Er lacht, wenn er dich sieht. | He {laughs/smiles} when he sees you
## Am Telefon mit der Familie | Leute und Familie
Hallo, ich bin es! | {Hello/Hi}[,] it is me
Störe ich gerade? | Am I {disturbing/bothering/interrupting} you [right now]
Was gibt es Neues? | {What is new/What is the news/Any news/What is up}
Hier ist alles in Ordnung. | Everything is {fine/okay/all right/good} here
Kannst du mich hören? | Can you hear me
Ich vermisse euch alle. | I miss you all
Grüß die Kinder von mir. | {Say {hello/hi} to the {children/kids} [+from me] [for me]/Give the {children/kids} my {love/regards}}
Ich muss jetzt auflegen. | I {have to/need to/must} hang up now
`;
