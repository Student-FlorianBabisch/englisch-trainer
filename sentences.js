// "## Thema", dann "Deutsch | Englisch". {a/b} = Wahlmöglichkeiten, [x] = kann wegfallen. Die erste Möglichkeit wird als Lösung gezeigt.
// "please", Kurzformen (I'm = I am) und britische Schreibweisen behandelt das Programm von selbst.
const SENT = `
## Das Wichtigste zuerst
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
## Kennenlernen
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
## Zu Hause und Familie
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
## Essen und Trinken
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
## Einkaufen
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
## Unterwegs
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
## Im Hotel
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
## Gesundheit und Notfälle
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
## Freizeit und Freunde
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
## Arbeit und Termine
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
## Früher, jetzt, später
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
## Meinung und Gefühle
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
`;
