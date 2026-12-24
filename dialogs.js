// "## Titel | Kurzinfo | Rolle des Gegenübers | Gruppe", "< Englisch | Deutsch" spricht das Gegenüber,
// "> Deutsch | Englisch" sagt man selbst (Schreibweise wie in sentences.js)
const DIALOGS = `
## Im Café | Bestellen und bezahlen | Bedienung | Essen und Trinken
< Hi there! What can I get you? | Hallo! Was darf es sein?
> Ich hätte gern einen Kaffee, bitte. | {I would like/I'd love/Can I have/Could I have/May I have/I will have/Can I get/Could I get} {a coffee/a cup of coffee/coffee/one coffee}
< Sure. With milk and sugar? | Gern. Mit Milch und Zucker?
> Mit Milch, aber ohne Zucker. | With milk[,] but {without/no/with no} sugar
< Anything else? | Sonst noch etwas?
> Ein Stück Apfelkuchen, bitte. | {A/One/And a/I would like a/Can I have a/Could I have a} {piece/slice} of {apple pie/apple cake}
< For here or to go? | Zum Hiertrinken oder zum Mitnehmen?
> Zum Hiertrinken. | {For here/To have here/Here/I will have it here/Eat in/To stay}
< That's eight pounds fifty. | Das macht acht Pfund fünfzig.
> Kann ich mit Karte bezahlen? | {Can/Could/May} I pay {by/with/with a/with my/by credit/with credit} card
< Of course. Enjoy! | Natürlich. Guten Appetit!
## Im Restaurant | Tisch, Bestellung, Rechnung | Kellner | Essen und Trinken
< Good evening. Do you have a reservation? | Guten Abend. Haben Sie reserviert?
> Nein. Haben Sie einen Tisch für zwei Personen? | [+No] {do you have/have you got/can we have/could we have/is there} a table for two [people]
< Yes, please follow me. Here is the menu. | Ja, bitte folgen Sie mir. Hier ist die Karte.
> Was empfehlen Sie? | What {do/would/can} you recommend
< The fish is very fresh today. | Der Fisch ist heute sehr frisch.
> Dann nehme ich den Fisch. | {Then I will {have/take/try}/I will {have/take/try}/Then I would like/I would like/Then I take/I'll go for} the fish [then]
< And what would you like to drink? | Und was möchten Sie trinken?
> Ein Glas Weißwein und ein Wasser, bitte. | [+{I would like/Can I have/Could I have/I will have}] {a/one} glass of white wine and {a water/water/some water/one water/a glass of water/a bottle of water}
< How was everything? | War alles in Ordnung?
> Es war sehr lecker, danke. Die Rechnung, bitte. | [+{It/That/Everything} was {delicious/very good/very tasty/very delicious/great/really good/lovely} [{thank you/thanks}][.]] [{can/could} {I/we} have] the {bill/check}
< Here you are. Have a nice evening! | Bitte sehr. Einen schönen Abend!
## Im Hotel einchecken | Ankommen und nachfragen | Rezeption | Hotel und Wohnung
< Welcome! How can I help you? | Willkommen! Wie kann ich Ihnen helfen?
> Ich habe ein Zimmer reserviert. | I {have reserved/reserved/have booked/booked/have a reservation for/have a booking for} a room
< What name is it under? | Auf welchen Namen?
> Auf den Namen Schmidt. | {[It is] under [+the name] [of] Schmidt/[In] the name [is] Schmidt/The name is Schmidt/My name is Schmidt/Schmidt/In the name of Schmidt}
< Perfect, a double room for three nights. May I see your passport? | Perfekt, ein Doppelzimmer für drei Nächte. Darf ich Ihren Pass sehen?
> Hier ist mein Pass. | {Here is my passport/Here you are/Here it is/Here you go}
< Thank you. Your room is number 24 on the second floor. | Danke. Sie haben Zimmer 24 im zweiten Stock.
> Wann gibt es Frühstück? | {When/What time} is breakfast [served]
< From seven to ten in the dining room. | Von sieben bis zehn im Speisesaal.
> Gibt es hier WLAN? | {Is there/Do you have/Have you got} [{free/any}] {Wi-Fi/wifi/WLAN/internet/wireless internet} [here]
< Yes, the password is on your key card. Enjoy your stay! | Ja, das Passwort steht auf Ihrer Schlüsselkarte. Einen schönen Aufenthalt!
## Ein Problem im Hotelzimmer | Höflich reklamieren | Rezeption | Hotel und Wohnung
< Reception, good evening. | Rezeption, guten Abend.
> Guten Abend. Die Dusche funktioniert nicht. | [+{Good evening/Hello/Hi}[.]] the shower {does not work/is not working/is broken/is out of order}
< Oh, I'm sorry about that. What's your room number? | Oh, das tut mir leid. Welche Zimmernummer haben Sie?
> Zimmer zwölf. | {Room [number] twelve/[Number] twelve/It is [room] [number] twelve/My room number is twelve}
< I'll send someone up right away. Anything else? | Ich schicke sofort jemanden. Sonst noch etwas?
> Könnte ich noch ein Kissen haben? | {Could/Can/May} I {have/get} {another/one more/an extra} pillow
< Of course, we'll bring you one. | Natürlich, wir bringen Ihnen eins.
> Vielen Dank für Ihre Hilfe. | {Thank you very much/Thank you so much/Thanks a lot/Many thanks/Thank you/Thanks} for {your help/helping me/your assistance}
< You're welcome. Good night! | Gern geschehen. Gute Nacht!
## Am Flughafen | Gepäck aufgeben | Check-in | Unterwegs
< Good morning. Where are you flying today? | Guten Morgen. Wohin fliegen Sie heute?
> Ich fliege nach London. | {I am {flying/going}/I fly/I will fly/To/We are flying} [+to] London
< May I see your passport, please? | Darf ich bitte Ihren Pass sehen?
> Hier, bitte. | {Here you are/Here you go/Here it is/Here/Here is my passport/There you go}
< Are you checking any bags? | Geben Sie Gepäck auf?
> Ja, diesen Koffer. | [+Yes] {this suitcase/this one/this bag/I am checking this suitcase/just this suitcase/this case}
< Window or aisle seat? | Fensterplatz oder Gangplatz?
> Ich hätte gern einen Fensterplatz. | [+{I would like/I would prefer/Can I have/Could I have/I'd love}] {a window seat/a seat by the window/the window seat/a seat at the window/window}
< Here is your boarding pass. Boarding starts at ten. | Hier ist Ihre Bordkarte. Das Boarding beginnt um zehn.
> Wo ist Gate zwölf? | {Where is gate [number] twelve/How do I get to gate [number] twelve}
< Go through security and turn left. Have a good flight! | Gehen Sie durch die Sicherheitskontrolle und dann links. Guten Flug!
## Passkontrolle | Kurze Fragen bei der Einreise | Beamter | Unterwegs
< Good afternoon. Your passport, please. | Guten Tag. Ihren Pass, bitte.
> Hier, bitte. | {Here you are/Here you go/Here it is/Here/Here is my passport/There you go}
< What is the purpose of your visit? | Was ist der Grund Ihrer Reise?
> Ich mache hier Urlaub. | {I am {{here on/on} {vacation/holiday}/on {vacation/holiday} here/here for {vacation/holiday/a vacation/a holiday}}/{Vacation/Holiday/Tourism}/I am {spending my {vacation/holiday} here/a tourist/a tourist here}}
< How long are you staying? | Wie lange bleiben Sie?
> Ich bleibe zehn Tage. | [+{I am staying/I will stay/I stay/I am here/I will be here/We are staying/I am going to stay}] [+for] ten days
< Where will you be staying? | Wo werden Sie wohnen?
> In einem Hotel im Zentrum. | [+{I am staying/I will be staying/I will stay}] {in/at} a hotel in the {center/city center/centre/town center/middle/city}
< Do you have anything to declare? | Haben Sie etwas zu verzollen?
> Nein, ich habe nichts zu verzollen. | [+No] {I have nothing to declare/I do not have anything to declare/nothing to declare/nothing}
< Thank you. Enjoy your holiday! | Danke. Schönen Urlaub!
## Fahrkarte kaufen | Am Bahnhof | Schalter | Unterwegs
< Next, please! | Der Nächste, bitte!
> Eine Fahrkarte nach Oxford, bitte. | [{I would like/Can I have/Could I have/I need/Can I get}] {a/one} [train] ticket to Oxford
< Single or return? | Einfach oder hin und zurück?
> Hin und zurück, bitte. | {[A] return [ticket]/[A] round trip [ticket]/Return and back/There and back}
< When are you coming back? | Wann kommen Sie zurück?
> Am Sonntag. | [{I am coming back/I come back/I will come back/I will be back/I am returning}] on Sunday
< That's thirty-two pounds. | Das macht zweiunddreißig Pfund.
> Von welchem Gleis fährt der Zug ab? | {{Which/What} platform does {the/my} train leave from/From {which/what} platform does {the/my} train {leave/depart/go}/{Which/What} platform does {the/my} train {go/depart} from/{Which/What} platform is it}
< Platform five, in ten minutes. | Gleis fünf, in zehn Minuten.
> Muss ich umsteigen? | {Do I {have to/need to}/Must I} change [trains]
< No, it's a direct train. | Nein, der Zug fährt direkt.
## Im Taxi | Ziel nennen und bezahlen | Fahrer | Unterwegs
< Hello! Where would you like to go? | Hallo! Wohin möchten Sie?
> Zum Flughafen, bitte. | [{I would like to go/Take me/I want to go/Can you take me/I need to go/Could you take me}] to the airport
< No problem. When is your flight? | Kein Problem. Wann geht Ihr Flug?
> Um drei Uhr. Wie lange dauert die Fahrt? | [+[+My flight is] at three [+o'clock][.]] how long {does {it/the trip/the drive/the ride/the journey} take/will it take/is the {trip/drive/ride/journey}/does it take to get there}
< About thirty minutes. The traffic is bad. | Ungefähr dreißig Minuten. Es ist viel Verkehr.
> Wie viel kostet das? | {How much {is/will/does} {it/this/that} [{cost/be}]/How much is the {ride/fare/trip}/What does it cost}
< About forty pounds. | Etwa vierzig Pfund.
> Bitte halten Sie hier. | {[Please] stop here/{Can/Could} you stop here/You can stop here/Pull over here}
< Here we are. That's thirty-eight pounds. | Da sind wir. Das macht achtunddreißig Pfund.
> Stimmt so. | {Keep the change/That is fine/That is {okay/ok/all right}/It is fine}
< Thank you very much! Have a good flight! | Vielen Dank! Guten Flug!
## Nach dem Weg fragen | In einer fremden Stadt | Passantin | Unterwegs
> Entschuldigung, können Sie mir helfen? | {Excuse me/Sorry/Pardon me/I am sorry}[,] {can/could} you help me
< Of course! What are you looking for? | Natürlich! Was suchen Sie denn?
> Wie komme ich zum Bahnhof? | {How {do/can} I get to the {train station/station/railway station}/Where is the {train station/station/railway station}/How do I {come/go} to the {train station/station}}
< Go straight ahead and turn right at the bank. | Gehen Sie geradeaus und an der Bank rechts.
> Ist es weit? | {Is it far/Is it a long way} [{from here/away}]
< No, about ten minutes on foot. | Nein, etwa zehn Minuten zu Fuß.
> Können Sie mir das auf der Karte zeigen? | {Can/Could} you show {me {that/it/this/me}/it to me/me} on the map
< Sure. We are here, and the station is there. | Klar. Wir sind hier und der Bahnhof ist da.
> Vielen Dank, Sie haben mir sehr geholfen. | {Thank you very much/Thank you so much/Thanks a lot/Many thanks/Thank you/Thanks}[,] {you {helped me a lot/have helped me a lot/have been very helpful/were very helpful/have been a great help/really helped me/helped me very much/helped a lot}/for your help}
< You're welcome! Have a nice day! | Gern geschehen! Schönen Tag noch!
## Kleidung kaufen | Größe, Farbe, Anprobe | Verkäuferin | Einkaufen
< Hello, can I help you? | Hallo, kann ich Ihnen helfen?
> Ja, ich suche einen Pullover. | [+Yes] I am looking for a {sweater/pullover/jumper}
< What size do you need? | Welche Größe brauchen Sie?
> Größe M. | {[+Size] {M/medium}/[{I need/I am/I wear/I take}] [a] [size] {M/medium}}
< How about this one? | Wie wäre es mit diesem?
> Haben Sie den auch in Blau? | {{Do you have/Have you got/Do you also have} {this/that/it/this one/that one} [also] in blue [+{too/as well}]/{Does {this/that/it} come in blue/Is {this/that/it} available in blue} [{too/as well}]}
< Yes, here you are. | Ja, bitte schön.
> Kann ich ihn anprobieren? | {Can/Could/May} I try {{this/that/it} on/on {this/that} one/this one on}
< Of course. The fitting rooms are over there. | Natürlich. Die Umkleidekabinen sind dort drüben.
> Er passt perfekt. Ich nehme ihn. | [+{It/This} {fits perfectly/fits me perfectly/is perfect/is a perfect fit/fits perfect}[.]] {I will take it/I'll take this [one]/I take it/I am taking it/I will have it}
< Wonderful! You can pay at the checkout. | Wunderbar! Sie können an der Kasse bezahlen.
## Im Supermarkt | Etwas finden und bezahlen | Mitarbeiter | Einkaufen
> Entschuldigung, wo finde ich die Milch? | {Excuse me/Sorry/Pardon me}[,] where {can I find/do I find/is/will I find} [+the] milk
< In aisle three, next to the cheese. | In Gang drei, neben dem Käse.
> Haben Sie auch frisches Brot? | {Do you [also] have/Have you [also] got/Do you [also] sell} [any] fresh bread [+{too/as well}]
< Yes, the bakery is at the back. | Ja, die Bäckerei ist ganz hinten.
> Danke schön. | {Thank you [very much]/Thanks [a lot]/Thank you so much/Many thanks}
< Do you need a bag? | Brauchen Sie eine Tüte?
> Nein danke, ich habe eine Tasche dabei. | {No/No thanks/No thank you} I {have/have got/brought/have brought} {a bag/my own bag/one/my bag/my own/my own shopping bag/a shopping bag} [{with me/with me today/here}]
< That's twelve pounds. Cash or card? | Das macht zwölf Pfund. Bar oder mit Karte?
> Ich zahle bar. | {I {will pay/am paying/pay/would like to pay/'ll pay} [{in/with}] cash/Cash/In cash}
< Here's your change and your receipt. | Hier sind Ihr Wechselgeld und Ihr Kassenbon.
## Beim Arzt | Beschwerden beschreiben | Ärztin | Gesundheit
< Good morning. What seems to be the problem? | Guten Morgen. Was fehlt Ihnen?
> Ich habe Halsschmerzen und Fieber. | I {have/have got} {a sore throat/a throat ache} and {a fever/fever/a temperature/a high temperature}
< How long have you had this? | Wie lange haben Sie das schon?
> Seit drei Tagen. | [+{I have had {it/this/that}/I have been sick/I have been ill}] {for three days/since three days ago/three days}
< Are you allergic to anything? | Sind Sie gegen etwas allergisch?
> Ja, gegen Penicillin. | [+Yes] {I am allergic to/to/allergic to} penicillin
< Do you take any medication? | Nehmen Sie Medikamente?
> Ich nehme Tabletten gegen Bluthochdruck. | [+Yes] I take {pills/tablets/medication/medicine/something/medicines} {for/against} [my] {high blood pressure/blood pressure}
< I'll give you a prescription. Take one tablet twice a day. | Ich gebe Ihnen ein Rezept. Nehmen Sie zweimal am Tag eine Tablette.
> Vor oder nach dem Essen? | Before or after {meals/eating/the meal/a meal/food/dinner/I eat}
< After meals. Get well soon! | Nach dem Essen. Gute Besserung!
## In der Apotheke | Etwas gegen Schmerzen | Apotheker | Gesundheit
< Hello, how can I help? | Hallo, wie kann ich helfen?
> Haben Sie etwas gegen Kopfschmerzen? | {Do you have/Have you got} {something/anything} {for/against} {a headache/headaches/headache}
< Yes, these tablets are very good. | Ja, diese Tabletten sind sehr gut.
> Wie oft muss ich sie nehmen? | How {often/many times} {do I have to/should I/must I/do I need to/do I/can I} take {them/it/these}
< Three times a day with some water. | Dreimal am Tag mit etwas Wasser.
> Ich brauche auch Pflaster. | {I [+also] need [{some/a/a box of/a pack of}] {band-aids/plasters/bandaids/band aids/plaster/band-aid/band aid} [{too/as well}]}
< Small or large ones? | Kleine oder große?
> Die kleinen, bitte. | [{I will take/I would like}] {the small ones/small ones/small/the small one}
< That's nine pounds in total. | Das macht zusammen neun Pfund.
## Notfall! | Schnell Hilfe holen | Leitstelle | Notfälle
< Emergency, which service do you need? | Notruf, welche Hilfe brauchen Sie?
> Ich brauche einen Krankenwagen. | {I need an ambulance/An ambulance/Send an ambulance}
< What happened? | Was ist passiert?
> Mein Mann ist gestürzt. | My husband {fell/has fallen/fell down/has fallen down/fell over/had a fall/has had a fall}
< Is he awake? | Ist er bei Bewusstsein?
> Ja, aber er hat starke Schmerzen. | [+Yes] [+but] {he {has/is in} {{severe/strong/great/bad/a lot of/terrible/serious} pain/pain}/he has [a] severe pain/he is in a lot of pain}
< Where are you? | Wo sind Sie?
> Wir sind im Hotel Astoria. | [+We are] {at/in} [+the] {Hotel Astoria/Astoria Hotel/Astoria}
< The ambulance is on its way. Stay with him. | Der Krankenwagen ist unterwegs. Bleiben Sie bei ihm.
> Bitte beeilen Sie sich! | {[Please] hurry [up]/Be quick/Come quickly}
< They will be with you in five minutes. | Sie sind in fünf Minuten bei Ihnen.
## Jemanden kennenlernen | Name, Herkunft, Reise | Emma | Leute und Alltag
< Hi! Is this seat taken? | Hallo! Ist hier noch frei?
> Nein, bitte setzen Sie sich. | {No/It is free/No it is free/No it is not}[,] {please sit down/sit down/take a seat/have a seat/go ahead}
< Thanks! I'm Emma. What's your name? | Danke! Ich bin Emma. Wie heißen Sie?
> Ich heiße Sabine. Freut mich. | {My name is/I am/I'm called} {Sabine}[.] [+{{nice/good/pleased/glad/great/lovely/happy} to meet you/it is nice to meet you}]
< Nice to meet you too. Where are you from? | Freut mich auch. Woher kommen Sie?
> Ich komme aus Deutschland. | {I am/I come/From/I'm} [+from] Germany
< Oh, lovely! Is this your first time here? | Oh, schön! Sind Sie zum ersten Mal hier?
> Ja, und es gefällt mir sehr gut. | [+Yes] [+and] I {really like it/like it very much/like it a lot/love it/really love it/like it} [here]
< What do you like best? | Was gefällt Ihnen am besten?
> Die Leute sind sehr freundlich. | The people are {very/so/really} {friendly/nice/kind}
< I'm glad to hear that! | Das freut mich!
## Plaudern mit dem Nachbarn | Smalltalk über Wetter und Familie | Mr Brown | Leute und Alltag
< Good morning! How are you today? | Guten Morgen! Wie geht es Ihnen heute?
> Mir geht es gut, danke. Und Ihnen? | {I am {fine/good/well/doing well/doing fine/great/very well}/Fine/Good/Very well} {thank you/thanks} [+{and you/how are you/and how are you/what about you}]
< Very well. Lovely weather, isn't it? | Sehr gut. Schönes Wetter, nicht wahr?
> Ja, endlich scheint die Sonne. | [+Yes] {finally the sun is shining/the sun is finally shining/at last the sun is shining/the sun is shining at last/the sun is shining finally/finally the sun shines/the sun finally shines}
< Do you have any plans for the weekend? | Haben Sie Pläne für das Wochenende?
> Meine Enkel besuchen mich. | My {grandchildren/grandkids/grandsons} {are visiting/are coming to visit/will visit/visit/are coming to see/are going to visit} me
< How nice! How old are they? | Wie schön! Wie alt sind sie?
> Sie sind fünf und acht Jahre alt. | {They are five and eight [years old]/Five and eight [years old]}
< Have fun with them! | Viel Spaß mit ihnen!
> Danke, schönen Tag noch! | [+{Thank you/Thanks}] [{and/you}] have a {nice/good/great/lovely} day
< Thanks, you too! | Danke, gleichfalls!
## Einen Termin am Telefon machen | Tag und Uhrzeit absprechen | Praxis | Termine und Ämter
< Doctor Miller's office, good morning. | Praxis Doktor Miller, guten Morgen.
> Guten Morgen. Ich hätte gern einen Termin. | [+{Good morning/Hello/Hi}[.]] {I would like/I'd like/I need/Can I have/Could I have} [to {make/have/book/schedule/get/arrange}] an appointment
< Is it urgent? | Ist es dringend?
> Nein, es ist nicht dringend. | {No [+it is not [+urgent]]/It is not urgent/No not urgent}
< Can you come on Tuesday at nine? | Können Sie am Dienstag um neun kommen?
> Geht es auch am Nachmittag? | {{Is/Would} {the afternoon/it} [also] [be] {possible/okay/ok} [in the afternoon]/{Is/Would} an afternoon appointment [be] possible/{Can/Could} I [also] come in the afternoon/Do you [also] have {something/anything/an appointment/time} in the afternoon/How about {in the/the} afternoon/Does the afternoon work [{too/as well}]}
< Yes, at half past three. | Ja, um halb vier.
> Das passt gut. | {{That/This/It} {works/suits me/fits/is fine/works well/is good/is perfect/is great/suits me well/works for me/fits well/sounds good} [for me]/{Perfect/Great}}
< And your name, please? | Und Ihr Name, bitte?
> Können Sie bitte langsamer sprechen? | {Can/Could/Would} you {speak/talk} {more slowly/slower/slowly/a bit slower/a little slower/a bit more slowly/a little more slowly}
< Of course. What is your name? | Natürlich. Wie heißen Sie?
## Auf der Post | Karten und Pakete verschicken | Schalter | Termine und Ämter
< Good afternoon. What can I do for you? | Guten Tag. Was kann ich für Sie tun?
> Ich möchte dieses Paket nach Deutschland schicken. | I {would like/want} to {send/mail/post/ship} this {package/parcel} to Germany
< Please put it on the scale. What's inside? | Legen Sie es bitte auf die Waage. Was ist drin?
> Ein Geschenk für meine Tochter. | {A/It is a/It's a} {present/gift} for my daughter
< That's fourteen pounds. It takes about a week. | Das macht vierzehn Pfund. Es dauert etwa eine Woche.
> Ich brauche auch fünf Briefmarken. | {I also need five [postage] stamps [{too/as well}]/I need five [postage] stamps {too/as well}}
< For postcards? | Für Postkarten?
> Ja, für Postkarten nach Deutschland. | [+Yes] for postcards to Germany
< Here you are. Anything else? | Bitte schön. Sonst noch etwas?
> Nein danke, das ist alles. | {No/No thanks/No thank you} {that is {all/it/everything}/that will be all}
< Thank you, goodbye! | Danke, auf Wiedersehen!
## Etwas verloren | Im Fundbüro | Mitarbeiterin | Notfälle
< Lost property office, how can I help? | Fundbüro, wie kann ich helfen?
> Ich habe meine Tasche verloren. | I {have lost/lost} my {bag/handbag/purse}
< Where did you lose it? | Wo haben Sie sie verloren?
> Im Bus, glaube ich. | {{On/In} the bus[,] I {think/believe}/[I think] [I lost it] {on/in} the bus/I believe {on/in} the bus/I think it was {on/in} the bus}
< What does it look like? | Wie sieht sie aus?
> Sie ist klein und braun. | {It is/She is} {small and brown/brown and small}
< What was in it? | Was war drin?
> Mein Geldbeutel und mein Handy. | My {wallet/purse} and my {phone/cell phone/mobile phone/mobile/cellphone}
< Is this it? | Ist es diese hier?
> Ja, das ist sie! Vielen Dank! | {Yes [+{that is it/that is the one/this is it/it is/that is mine/that is my bag}[.]]/That is it} {thank you [{very/so}] [much]/thanks [a lot]/many thanks}
< You're lucky! | Da haben Sie Glück gehabt!
## Ein Auto mieten | Mietwagen abholen | Mitarbeiter | Unterwegs
< Hello! Do you have a booking? | Hallo! Haben Sie gebucht?
> Ja, ich habe ein Auto für eine Woche gebucht. | [+Yes] I {have booked/booked/have reserved/reserved/rented/have rented} a car for {a/one} week
< May I see your driving licence? | Darf ich Ihren Führerschein sehen?
> Hier ist mein Führerschein. | {Here is my {driver's license/driving license/license/driver license}/Here you are/Here it is/Here you go}
< Would you like full insurance? | Möchten Sie Vollkasko?
> Wie viel kostet das pro Tag? | {How much {is/does} {it/this/that} [cost] {per/a} day/What does {it/this/that} cost {per/a} day}
< Fifteen pounds. | Fünfzehn Pfund.
> Gut, das nehme ich. | [+{Okay/Good/Fine/Great/All right}] {I will take {it/that}/I'll take this/I take it/I will have {it/that}}
< Remember, we drive on the left here! | Denken Sie daran, wir fahren hier links!
> Wo steht das Auto? | {Where is the car [parked]/Where does the car stand}
< Right outside. Have a safe trip! | Gleich draußen. Gute Fahrt!
## Verabredung mit einer Freundin | Vorschlagen und zusagen | Lucy | Leute und Alltag
< Hi! What are you doing on Saturday? | Hi! Was machst du am Samstag?
> Ich habe noch nichts vor. | {I {have no plans/do not have any plans/have not got any plans/have not planned anything/do not have plans/have nothing planned/am free} [yet]/Nothing [yet]}
< Would you like to go to the cinema? | Hast du Lust, ins Kino zu gehen?
> Ja, sehr gern! Wann treffen wir uns? | [+Yes] [+{I would {love to/like to/like that/love that}/with pleasure/very gladly/gladly/sure/of course}[.]] {when/what time} {do/shall/should/will/are} we {meet/meeting}
< At seven, in front of the cinema? | Um sieben vor dem Kino?
> Können wir uns um halb acht treffen? | {Can/Could} we meet at {half past seven/seven thirty/half seven}
< Sure, no problem. | Klar, kein Problem.
> Super, ich freue mich! | [+{Great/Super/Perfect/Wonderful/Cool/Awesome}[,]] {I am looking forward to it/I look forward to it/I am happy/I am excited/I can't wait/looking forward to it}
< Me too! See you on Saturday! | Ich mich auch! Bis Samstag!
## Eis kaufen | Sorten und Kugeln | Verkäufer | Essen und Trinken
< Hi! Which flavours would you like? | Hallo! Welche Sorten möchten Sie?
> Eine Kugel Schokolade und eine Kugel Vanille, bitte. | [{I would like/Can I have/Could I have}] {one/a} scoop of chocolate and {one/a} scoop of vanilla
< In a cup or a cone? | Im Becher oder in der Waffel?
> In der Waffel, bitte. | {In a cone/A cone/In the cone/Cone}
< With whipped cream? | Mit Sahne?
> Nein danke. Wie viel kostet das? | [+{No thank you/No thanks/No}[.]] how much {is/does} {it/that/this} [cost]
< Three pounds twenty. | Drei Pfund zwanzig.
## Frühstück im Hotel | Etwas am Buffet bekommen | Kellnerin | Essen und Trinken
< Good morning! Tea or coffee? | Guten Morgen! Tee oder Kaffee?
> Tee mit Milch, bitte. | [{I would like/Can I have/I will have}] {tea with milk/a tea with milk/a cup of tea with milk}
< Of course. Your room number, please? | Natürlich. Ihre Zimmernummer, bitte?
> Zimmer zwanzig. | {Room [number] twenty/[Number] twenty/It is [room] [number] twenty/My room number is twenty}
< Thank you. Please help yourself at the buffet. | Danke. Bitte bedienen Sie sich am Buffet.
> Haben Sie auch gekochte Eier? | {Do you [also] have/Have you got/Are there} [any] boiled eggs [{too/as well}]
< Yes, next to the bread. | Ja, neben dem Brot.
> Danke, das sieht lecker aus. | {Thank you/Thanks}[,] {that/this/it} looks {delicious/very good/good/tasty/great}
< Enjoy your breakfast! | Guten Appetit!
## Das Essen ist kalt | Höflich reklamieren | Kellner | Essen und Trinken
< Is everything all right? | Ist alles in Ordnung?
> Entschuldigung, meine Suppe ist kalt. | [+{Excuse me/Sorry/I am sorry} [but]] my soup is cold
< Oh, I'm very sorry. I'll bring you a new one. | Oh, das tut mir sehr leid. Ich bringe Ihnen eine neue.
> Vielen Dank. Und ich habe kein Messer. | [+{Thank you very much/Thank you/Thanks/Thanks a lot/Many thanks}[.]] [and] I {do not have a/have no} knife
< I'll bring you one right away. | Ich bringe Ihnen sofort eins.
> Das ist sehr nett. | {That is/It is/This is} very {kind/nice} [of you]
< Would you like another drink on the house? | Möchten Sie noch ein Getränk aufs Haus?
> Ja, sehr gern. | {Yes [+please]/With pleasure/I would love {to/one/that}/Yes I would love {to/one/that}/Yes [very] gladly}
< Coming right up! | Kommt sofort!
## Tisch telefonisch reservieren | Tag, Uhrzeit, Personen | Restaurant | Essen und Trinken
< Restaurant Bella, good evening. | Restaurant Bella, guten Abend.
> Ich möchte einen Tisch reservieren. | I {would like/want} to {reserve/book} a table
< For which day? | Für welchen Tag?
> Für Samstag um sieben Uhr. | [For] [on] Saturday [evening] at seven [+o'clock]
< How many people? | Für wie viele Personen?
> Wir sind vier Personen. | {{We are/There are/We will be} four [+people]/Four [people]/For four [people]/There are four of us}
< Perfect. And your name? | Perfekt. Und Ihr Name?
> Mein Name ist Schmidt. | {My name is/The name is/It is/I am} Schmidt
< Thank you, see you on Saturday! | Danke, bis Samstag!
## Im Fast-Food-Restaurant | Bestellen am Tresen | Kassiererin | Essen und Trinken
< Hello, what would you like? | Hallo, was möchten Sie?
> Ich hätte gern einen Burger und Pommes. | {I would like/Can I have/Could I have/I will have/Can I get} a {burger/hamburger} and [some] {fries/chips/french fries}
< Small or large fries? | Kleine oder große Pommes?
> Eine große Portion, bitte. | {Large/A large portion/A large one/Large ones/Large fries/A big portion/The large one/Big}
< Any sauce? | Eine Soße dazu?
> Ketchup und Mayonnaise, bitte. | {Ketchup and {mayonnaise/mayo}/Mayonnaise and ketchup}
< To eat here or take away? | Zum Hieressen oder zum Mitnehmen?
> Zum Mitnehmen. | {To go/To take away/Take away/Takeaway/To take out/Take out}
< Your number is 42. | Sie haben die Nummer 42.
## Allergie erklären | Was ist im Essen? | Kellner | Essen und Trinken
< Are you ready to order? | Möchten Sie bestellen?
> Ich habe eine Frage. Sind da Nüsse drin? | [+I have a question[.]] {{are/is} there [any] nuts in {it/that/this/there}/does {it/this/that} {contain/have} [any] nuts [in it]}
< I'm afraid so. Are you allergic? | Leider ja. Sind Sie allergisch?
> Ja, ich bin allergisch gegen Nüsse. | [+Yes] {I am allergic to nuts/I have a nut allergy/I have an allergy to nuts}
< Then I recommend the grilled chicken. | Dann empfehle ich das gegrillte Hähnchen.
> Gut, dann nehme ich das Hähnchen. | [+{Good/Okay/Great/Fine/All right}[,]] [then] I {will {have/take}/would like/take} the chicken [then]
< A very good choice. | Eine sehr gute Wahl.
## Im Weinlokal | Wein auswählen | Wirt | Essen und Trinken
< Good evening! Red or white wine? | Guten Abend! Rotwein oder Weißwein?
> Lieber Rotwein. | {I {prefer/would prefer/would rather have} red [+wine]/Red wine/Rather red wine/Red}
< Dry or sweet? | Trocken oder süß?
> Trocken, aber nicht zu teuer. | Dry[,] but not too expensive
< Try this one, it's from Italy. | Probieren Sie diesen, er ist aus Italien.
> Der schmeckt sehr gut. | {It/This/That/This one} tastes {very/really} good
< A glass or a bottle? | Ein Glas oder eine Flasche?
> Eine Flasche und zwei Gläser, bitte. | {A/One} bottle and two glasses
< Cheers! | Zum Wohl!
## Kaffeepause mit Problemen | Falsche Bestellung | Bedienung | Essen und Trinken
< Here's your cappuccino. | Hier ist Ihr Cappuccino.
> Das habe ich nicht bestellt. | I {did not order/have not ordered} {this/that}
< Oh, sorry! What did you order? | Oh, Entschuldigung! Was hatten Sie bestellt?
> Einen schwarzen Kaffee. | [I ordered] {a/one} black coffee
< I'll change it. Anything else? | Ich tausche ihn um. Sonst noch etwas?
> Kann ich bitte etwas Zucker haben? | {Can/Could/May} I {have/get} [some] sugar
< Of course. Here you are. | Natürlich. Bitte schön.
## Lebensmittel für ein Rezept | An der Käsetheke | Verkäuferin | Essen und Trinken
< Who's next, please? | Wer ist der Nächste?
> Ich hätte gern zweihundert Gramm Käse. | {I would like/Can I have/Could I have} two hundred {grams/grammes} of cheese
< This one here? | Diesen hier?
> Ja, genau. Kann ich ihn probieren? | [+{Yes/Yes exactly/Exactly}[.]] {can/could/may} I {try/taste} {it/this/some}
< Of course, here's a piece. | Natürlich, hier ist ein Stück.
> Der ist lecker. Ich nehme ihn. | [+{It/This/That} is {delicious/tasty/very good/good}[.]] I {will take/take} {it/this/this one}
< Sliced or in one piece? | In Scheiben oder am Stück?
> In Scheiben, bitte. | {Sliced/In slices}
< That's four pounds ten. | Das macht vier Pfund zehn.
## Zum Essen eingeladen | Bei Freunden am Tisch | Gastgeber | Essen und Trinken
< Would you like some more potatoes? | Möchtest du noch Kartoffeln?
> Nein danke, ich bin satt. | [+{No thank you/No thanks/No}[,]] I am {full/stuffed}
< Did you like it? | Hat es dir geschmeckt?
> Ja, es war köstlich. | [+Yes] it was {delicious/very good/very tasty/great/excellent}
< There's cake for dessert! | Zum Nachtisch gibt es Kuchen!
> Dann nehme ich ein kleines Stück. | [Then] I {will {have/take}/take/would like} a small {piece/slice} [then]
< Shall I make coffee? | Soll ich Kaffee machen?
> Ja, kann ich dir helfen? | [+Yes] {can/may/could} I help you
< No, just relax! | Nein, entspann dich einfach!
## Fahrrad mieten | Preis und Dauer | Verleiher | Unterwegs
< Hello, can I help you? | Hallo, kann ich helfen?
> Ich möchte ein Fahrrad mieten. | I {would like/want} to {rent/hire} a {bike/bicycle}
< For how long? | Für wie lange?
> Für zwei Tage. | [For] two days
< That's thirty pounds. Do you need a helmet? | Das macht dreißig Pfund. Brauchen Sie einen Helm?
> Ja, und ein Schloss, bitte. | [+Yes] and a lock
< Here you are. | Bitte schön.
> Wann muss ich es zurückbringen? | {When/What time} do I {have/need} to {bring it back/return it/give it back}
< Before six in the evening. | Vor sechs Uhr abends.
## Im Zug | Platz und Umsteigen | Mitreisender | Unterwegs
> Entschuldigung, ist dieser Platz frei? | [+{Excuse me/Sorry/Pardon me}] is this seat {free/taken/available}
< Yes, please sit down. | Ja, bitte setzen Sie sich.
> Hält dieser Zug in York? | Does this train {stop {in/at}/go to/call at} York
< Yes, in about an hour. | Ja, in ungefähr einer Stunde.
> Darf ich das Fenster öffnen? | {May/Can/Could} I open the window
< Of course, it's very warm in here. | Natürlich, es ist sehr warm hier drin.
> Sind Sie auch im Urlaub? | Are you [also] on {vacation/holiday} [{too/as well}]
< No, I'm on my way to work. | Nein, ich fahre zur Arbeit.
## Fahrkartenkontrolle | Ticket zeigen | Schaffner | Unterwegs
< Tickets, please! | Die Fahrkarten, bitte!
> Einen Moment, bitte. Hier ist meine Fahrkarte. | [+{One/Just a/A/Just one} {moment/second/minute}[.]] here is my ticket
< Thank you. You are in the wrong carriage. | Danke. Sie sind im falschen Wagen.
> Oh, das tut mir leid. Wo muss ich hin? | [+{Oh I am sorry/I am sorry/I am so sorry/I am very sorry/Sorry/Oh sorry}[.]] where do I {have/need} to go
< Carriage five, please. | Wagen fünf, bitte.
> Sind wir pünktlich? | Are we on time
< We are ten minutes late. | Wir haben zehn Minuten Verspätung.
## Mit dem Bus fahren | Richtig aussteigen | Busfahrer | Unterwegs
> Fährt dieser Bus ins Zentrum? | Does this bus go to the {center/city center/centre/town center/city}
< Yes, it does. | Ja.
> Einen Fahrschein, bitte. | {{One/A} ticket/I would like a ticket/Can I have a ticket}
< Two pounds, please. | Zwei Pfund, bitte.
> Wo muss ich aussteigen? | Where {do I {have to/need to}/must I/should I} get off
< At the fifth stop. | An der fünften Haltestelle.
> Können Sie mir Bescheid sagen? | {Can/Could/Would} you {tell me/let me know}
< Sure, sit near the front. | Klar, setzen Sie sich nach vorn.
## An der Tankstelle | Tanken und fragen | Kassierer | Unterwegs
< Which pump? | Welche Zapfsäule?
> Nummer drei, bitte. | {[Number] three/Pump [number] three/It is number three}
< Fifty-four pounds. Anything else? | Vierundfünfzig Pfund. Sonst noch etwas?
> Ja, eine Flasche Wasser. | [+Yes] {a/one} bottle of water
< That's fifty-six pounds. | Das macht sechsundfünfzig Pfund.
> Wie komme ich zur Autobahn? | How {do/can} I get to the {highway/motorway/freeway}
< Turn right at the roundabout. | Am Kreisverkehr rechts abbiegen.
## Autopanne | Hilfe rufen | Pannendienst | Notfälle
< Breakdown service, how can I help? | Pannendienst, wie kann ich helfen?
> Mein Auto ist kaputt. | {My car {has broken down/broke down/is broken/does not work/is not working}}
< Where are you? | Wo sind Sie?
> Auf der Autobahn, kurz vor Bath. | [{I am/We are}] on the {highway/motorway/freeway} {just before/shortly before/near/close to/right before} Bath
< What's the problem? | Was ist das Problem?
> Der Motor startet nicht. | The engine {does not start/will not start/is not starting}
< Is everybody safe? | Sind alle in Sicherheit?
> Ja. Wie lange dauert es? | [+Yes[.]] how long {will it take/does it take/is it going to take}
< Someone will be there in forty minutes. | In vierzig Minuten ist jemand da.
## Platter Reifen | In der Werkstatt | Mechaniker | Unterwegs
< Good morning, what can I do for you? | Guten Morgen, was kann ich für Sie tun?
> Ich habe einen Platten. | I have [got] {a flat {tire}/a puncture/a flat}
< Let me have a look. | Ich schaue es mir an.
> Können Sie das heute reparieren? | {Can/Could} you {repair/fix} {it/this/that} today
< Yes, it will take about an hour. | Ja, es dauert ungefähr eine Stunde.
> Gut, ich warte hier. | [+{Good/Okay/Great/Fine/All right}[,]] I {will wait/wait/am waiting} here
< There's coffee over there. | Dort drüben gibt es Kaffee.
## Koffer verloren | Am Gepäckschalter | Mitarbeiterin | Notfälle
< Can I help you? | Kann ich Ihnen helfen?
> Mein Koffer ist nicht angekommen. | My {suitcase/luggage/bag/baggage/case} {has not arrived/did not arrive/is missing}
< Which flight were you on? | Mit welchem Flug sind Sie gekommen?
> Ich komme aus München. | {I {am coming/come/came/flew} from Munich/From Munich}
< What does it look like? | Wie sieht er aus?
> Er ist groß und schwarz. | It is {big and black/large and black/black and big/black and large}
< We'll bring it to your hotel tomorrow. | Wir bringen ihn morgen in Ihr Hotel.
> Hier ist meine Telefonnummer. | {Here is/This is} my {phone/telephone} number
< Thank you, we'll call you. | Danke, wir rufen Sie an.
## Flug verspätet | Am Gate nachfragen | Mitarbeiter | Unterwegs
> Entschuldigung, warum fliegen wir nicht ab? | [+{Excuse me/Sorry}] why are we not {leaving/taking off/departing/flying}
< There is a storm. The flight is delayed. | Es gibt einen Sturm. Der Flug ist verspätet.
> Wie lange müssen wir warten? | How long do we {have to/need to} wait
< About two hours. | Ungefähr zwei Stunden.
> Kann ich etwas zu essen bekommen? | {Can/Could/May} I {get/have} something to eat
< Yes, here is a voucher. | Ja, hier ist ein Gutschein.
> Danke, das ist nett. | {Thank you/Thanks}[,] {that is/it is/this is} [very] {nice/kind} [of you]
< Thank you for your patience. | Danke für Ihre Geduld.
## Im Flugzeug | Getränke und Decke | Flugbegleiterin | Unterwegs
< Something to drink? | Etwas zu trinken?
> Einen Tomatensaft, bitte. | [{I would like/Can I have}] {a tomato juice/tomato juice/one tomato juice}
< Here you are. Chicken or pasta? | Bitte schön. Hähnchen oder Nudeln?
> Ich nehme die Nudeln. | {I {will have/will take/would like/take} [the] pasta/[The] pasta}
< Anything else? | Sonst noch etwas?
> Mir ist kalt. Könnte ich eine Decke haben? | [+I am cold[.]] {could/can/may} I {have/get} a blanket
< Of course, one moment. | Natürlich, einen Moment.
## Den Weg erklären | Jemand fragt dich | Tourist | Unterwegs
< Excuse me, where is the post office? | Entschuldigung, wo ist die Post?
> Gehen Sie geradeaus und dann rechts. | {Go/Walk} straight [{on/ahead}] {and then/then/and} [turn] right
< Is it near the church? | Ist es in der Nähe der Kirche?
> Ja, gegenüber der Kirche. | [+Yes] [it is] {opposite/across from} the church
< How far is it? | Wie weit ist es?
> Ungefähr fünf Minuten zu Fuß. | {About/Approximately/Around/Roughly} {{five minutes} {on foot/walking}/a {five minute} walk}
< Thank you so much! | Vielen Dank!
> Gern geschehen. | {You are welcome/My pleasure/No problem/Not at all}
< Bye! | Tschüss!
## U-Bahn in London | Die richtige Linie | Mitarbeiter | Unterwegs
< Do you need help with the machine? | Brauchen Sie Hilfe am Automaten?
> Ja, ich möchte eine Tageskarte kaufen. | [+Yes] I {would like/want} to buy a {day ticket/day pass/one day ticket/one day travelcard/day travelcard}
< Press here and pay with your card. | Drücken Sie hier und zahlen Sie mit Karte.
> Welche Linie fährt zum Hyde Park? | {Which/What} line goes to Hyde Park
< The Central line, the red one. | Die Central Line, die rote.
> Muss ich umsteigen? | {Do I {have to/need to}/Must I} change [{trains/lines}]
< No, it goes there directly. | Nein, sie fährt direkt dorthin.
## Auf der Fähre | Über das Meer | Seemann | Unterwegs
< Welcome on board! | Willkommen an Bord!
> Wann kommen wir an? | {When/What time} {do we arrive/will we arrive/are we arriving/do we get there/will we be there}
< In about three hours. | In ungefähr drei Stunden.
> Mir ist schlecht. | I {feel/am feeling/am} {sick/nauseous/ill/seasick}
< Go outside and get some fresh air. | Gehen Sie nach draußen an die frische Luft.
> Gibt es hier ein Restaurant? | Is there a restaurant [{here/on board}]
< Yes, on the upper deck. | Ja, auf dem Oberdeck.
## Zimmer telefonisch buchen | Preis und Frühstück | Rezeption | Hotel und Wohnung
< Seaview Hotel, good morning. | Hotel Seaview, guten Morgen.
> Haben Sie ein Doppelzimmer für nächste Woche? | {Do you have/Have you got} a double room [{free/available}] for next week
< Yes, how many nights? | Ja, wie viele Nächte?
> Drei Nächte, von Montag bis Donnerstag. | [For] three nights[,] from Monday {to/until/till/through} Thursday
< That's ninety pounds a night. | Das macht neunzig Pfund pro Nacht.
> Ist das Frühstück inbegriffen? | Is [the] breakfast included
< Yes, it is. Shall I book it for you? | Ja. Soll ich es für Sie buchen?
> Ja, bitte. | Yes [+please]
< Wonderful, see you on Monday! | Wunderbar, bis Montag!
## Auschecken | Abreise und Gepäck | Rezeption | Hotel und Wohnung
< Good morning, are you leaving today? | Guten Morgen, reisen Sie heute ab?
> Ja, ich möchte bezahlen. | [+Yes] I {would like/want} to {pay/check out}
< Did you have anything from the minibar? | Hatten Sie etwas aus der Minibar?
> Ja, zwei Flaschen Wasser. | [+Yes] [I had] two bottles of water
< Did you enjoy your stay? | Hat es Ihnen bei uns gefallen?
> Ja, es war sehr schön. | [+Yes] {it was/we had a} {very nice/lovely/great/beautiful/very beautiful/wonderful} [{stay/time}]
< I'm glad to hear that. | Das freut mich.
> Kann ich meinen Koffer hier lassen? | {Can/Could/May} I leave my {suitcase/luggage/bag/case} here
< Yes, until six o'clock. | Ja, bis sechs Uhr.
## Zu laut im Hotel | Um ein anderes Zimmer bitten | Rezeption | Hotel und Wohnung
< How was your night? | Wie war Ihre Nacht?
> Nicht gut. Ich konnte nicht schlafen. | [+{Not good/Not so good/Not very good/Bad}[.]] I {could not/was not able to} sleep
< Oh dear, why not? | Oje, warum nicht?
> Es war zu laut. | It was too {loud/noisy}
< I'm very sorry about that. | Das tut mir sehr leid.
> Haben Sie ein anderes Zimmer? | {Do you have/Have you got} {another/a different} room
< Yes, room 12 is very quiet. | Ja, Zimmer 12 ist sehr ruhig.
> Vielen Dank, das nehme ich gern. | [+{Thank you very much/Thank you/Thanks/Many thanks/Thanks a lot}[,]] {I will {gladly take it/take it/be happy to take it}/I would love to take it/I'd like to take it}
< I'll get you the key. | Ich hole Ihnen den Schlüssel.
## Ferienwohnung | Schlüssel und Regeln | Vermieterin | Hotel und Wohnung
< Hello, welcome to your holiday flat! | Hallo, willkommen in Ihrer Ferienwohnung!
> Hallo! Die Wohnung ist wunderschön. | [+{Hello/Hi}[.]] the {flat/apartment} is {beautiful/lovely/wonderful/very beautiful/gorgeous}
< Thank you. Here are the keys. | Danke. Hier sind die Schlüssel.
> Wie funktioniert die Heizung? | How does the {heating/heater} work
< Just turn this button. | Drehen Sie einfach diesen Knopf.
> Wo ist der nächste Supermarkt? | Where is the {nearest/next/closest} supermarket
< Around the corner. It's open until nine. | Um die Ecke. Er hat bis neun geöffnet.
> Darf man hier rauchen? | {{May/Can} {I/we/you/one} smoke here/Is smoking allowed here/Are we allowed to smoke here/Is it allowed to smoke here/Am I allowed to smoke here}
< Only on the balcony, please. | Bitte nur auf dem Balkon.
## Auf dem Campingplatz | Platz für das Zelt | Platzwart | Hotel und Wohnung
< Hi, do you have a tent or a caravan? | Hallo, haben Sie ein Zelt oder einen Wohnwagen?
> Wir haben ein kleines Zelt. | We have [got] a small tent
< How long would you like to stay? | Wie lange möchten Sie bleiben?
> Eine Woche, vielleicht länger. | [For] {a/one} week[,] {maybe/perhaps} longer
< You can stay next to the lake. | Sie können neben dem See stehen.
> Super! Wo sind die Duschen? | [+{Great/Super/Perfect/Wonderful}[,]] where are the showers
< Behind the big tree. | Hinter dem großen Baum.
## Schuhe kaufen | Größe und Farbe | Verkäufer | Einkaufen
< Are you looking for anything special? | Suchen Sie etwas Bestimmtes?
> Ich suche bequeme Schuhe. | I am looking for {comfortable shoes/a comfortable pair of shoes/some comfortable shoes}
< How about these? | Wie wäre es mit diesen?
> Sie sind schön, aber zu eng. | They are {nice/beautiful/pretty/lovely}[,] but too {tight/narrow}
< I'll get you a bigger size. | Ich hole Ihnen eine größere Größe.
> Jetzt passen sie gut. | [Now] they fit {well/me well} [now]
< They are on sale today. | Sie sind heute im Angebot.
> Sehr gut, ich nehme sie. | [+{Very good/Great/Good/Perfect/Excellent}[,]] I {will take/take} them
< Great, follow me to the till. | Prima, folgen Sie mir zur Kasse.
## Etwas umtauschen | Mit Kassenbon zurück in den Laden | Verkäuferin | Einkaufen
< Hi, how can I help? | Hallo, wie kann ich helfen?
> Ich möchte diese Jacke umtauschen. | I {would like/want} to {exchange/return/change/swap} this jacket
< Is there something wrong with it? | Stimmt etwas nicht damit?
> Ja, sie hat ein Loch. | [+Yes] {it has [got]/there is} a hole [in it]
< Do you have the receipt? | Haben Sie den Kassenbon?
> Ja, hier ist er. | [+Yes] {here it is/here you are/here you go}
< A new one or your money back? | Eine neue oder das Geld zurück?
> Ich möchte mein Geld zurück. | I {would like/want} {my money back/to have my money back/to get my money back/a refund}
< No problem. | Kein Problem.
## Ein Geschenk kaufen | Beratung im Laden | Verkäufer | Einkaufen
< Can I help you? | Kann ich Ihnen helfen?
> Ich suche ein Geschenk für meine Freundin. | I am looking for a {present/gift} for my {friend/girlfriend}
< What does she like? | Was mag sie?
> Sie mag Musik und Bücher. | She likes {music and books/books and music}
< How about this book about the Beatles? | Wie wäre es mit diesem Buch über die Beatles?
> Das ist eine gute Idee. | {That/This/It} is a {good/great} idea
< Shall I wrap it? | Soll ich es einpacken?
> Ja, das wäre nett. | [+Yes] {that would be/it would be} {nice/kind/great/lovely} [of you]
< Here you are. She'll love it! | Bitte schön. Sie wird es lieben!
## Auf dem Flohmarkt | Um den Preis handeln | Händler | Einkaufen
< It's a real antique! | Das ist eine echte Antiquität!
> Wie viel kostet die alte Uhr? | How much {{is/does} the old {clock/watch} [cost]}
< Forty pounds. | Vierzig Pfund.
> Das ist mir zu teuer. | {This/That/It} is too expensive [+for me]
< Thirty-five? | Fünfunddreißig?
> Ich gebe Ihnen dreißig. | {I {will give/can give/give} you thirty [pounds]/How about thirty [pounds]}
< All right, it's yours! | Na gut, sie gehört Ihnen!
## An der Kasse | Kleine Probleme beim Bezahlen | Kassierer | Einkaufen
< That's twenty-three pounds. | Das macht dreiundzwanzig Pfund.
> Meine Karte funktioniert nicht. | My card {does not work/is not working}
< Try again, please. | Versuchen Sie es bitte noch einmal.
> Dann zahle ich bar. | [Then] I {will pay/pay/am going to pay} [+in] cash [then]
< Do you have anything smaller? | Haben Sie es kleiner?
> Nein, leider nicht. | {No[,] {[I am] sorry/unfortunately not/I am afraid not/I do not}/Unfortunately not/I am afraid not}
< That's okay. Here's your change. | Schon gut. Hier ist Ihr Wechselgeld.
> Kann ich den Kassenbon haben? | {Can/Could/May} I {have/get} {the/a/my} receipt
< Of course. Have a nice day! | Natürlich. Schönen Tag!
## Im Handyladen | SIM-Karte kaufen | Verkäufer | Einkaufen
< Hi, what do you need? | Hallo, was brauchen Sie?
> Ich brauche eine SIM-Karte. | I need a sim card
< How long are you staying? | Wie lange bleiben Sie?
> Zwei Wochen. | [{For/I am staying for/I am here for/I am staying}] two weeks
< This one has ten gigabytes for fifteen pounds. | Diese hat zehn Gigabyte für fünfzehn Pfund.
> Kann ich damit nach Deutschland telefonieren? | {Can/Could} I {call/phone/make calls to} Germany [with {it/that/this}]
< Yes, calls to Europe are included. | Ja, Anrufe nach Europa sind inklusive.
> Können Sie mir helfen, sie einzulegen? | {Can/Could} you help me [to] {put it in/insert it/install it}
< Sure, give me your phone. | Klar, geben Sie mir Ihr Handy.
## Im Buchladen | Ein leichtes Buch finden | Buchhändlerin | Einkaufen
< Are you looking for a particular book? | Suchen Sie ein bestimmtes Buch?
> Ich suche ein einfaches Buch auf Englisch. | I am looking for {an easy/a simple} {book in English/English book}
< Do you like crime stories? | Mögen Sie Krimis?
> Ich lese lieber Liebesgeschichten. | I {prefer [reading] {love stories/romances/romance novels}/prefer to read {love stories/romances}/would rather read love stories/like love stories better}
< Then I have something for you. | Dann habe ich etwas für Sie.
> Ist es schwer zu lesen? | Is it {hard/difficult} to read
< No, it's written in simple English. | Nein, es ist in einfachem Englisch geschrieben.
## Blumen kaufen | Ein Strauß zum Geburtstag | Floristin | Einkaufen
< Hello! What can I do for you? | Hallo! Was kann ich für Sie tun?
> Ich hätte gern einen Blumenstrauß. | {I would like/Can I have/Could I have} {a bunch of flowers/a bouquet/a bouquet of flowers/some flowers}
< What's the occasion? | Was ist der Anlass?
> Meine Mutter hat Geburtstag. | {It is my {mother's/mom's/mum's} birthday/My {mother/mom/mum} has [her] birthday}
< Does she like roses? | Mag sie Rosen?
> Ja, aber nur gelbe Rosen. | [+Yes] but only yellow {roses/ones}
< Good, I'll add some green. | Gut, ich gebe etwas Grün dazu.
> Das sieht sehr schön aus. | {That/This/It} looks {very/really} {nice/beautiful/pretty/good/lovely}
< Happy birthday to your mother! | Alles Gute an Ihre Mutter!
## Im Möbelhaus | Ein neues Sofa | Verkäufer | Einkaufen
< Do you like this sofa? | Gefällt Ihnen dieses Sofa?
> Ja, es ist sehr bequem. | [+Yes] it is {very/really} comfortable
< It also comes in grey. | Es gibt es auch in Grau.
> Wie breit ist es? | How wide is it
< Two metres. | Zwei Meter.
> Können Sie es nach Hause liefern? | {Can/Could/Do} you deliver it [to my {home/house}] [+home]
< Yes, for thirty pounds. | Ja, für dreißig Pfund.
> Ich muss darüber nachdenken. | I {have to/need to/must} think about it
< Take your time. | Nehmen Sie sich Zeit.
## Brille kaputt | Beim Optiker | Optikerin | Gesundheit
< Hello, what happened? | Hallo, was ist passiert?
> Meine Brille ist kaputt. | {My glasses are broken/I broke my glasses/I have broken my glasses}
< Let me see. | Zeigen Sie mal.
> Können Sie sie reparieren? | {Can/Could} you {repair/fix} them
< Yes, but not before tomorrow. | Ja, aber nicht vor morgen.
> Ohne Brille kann ich nicht lesen. | {Without {[my] glasses/them} I {can not} read/I {can not} read without {[my] glasses/them}}
< I can lend you a pair. | Ich kann Ihnen eine leihen.
## Beim Zahnarzt sein | Schmerzen beschreiben | Zahnärztin | Gesundheit
< Please sit down. What's the matter? | Setzen Sie sich bitte. Was ist los?
> Ich habe Zahnschmerzen. | {I have [got] {a toothache/toothache}/My tooth hurts}
< Which side? | Auf welcher Seite?
> Hier links oben. | [Here] {on the upper left/on the left/top left/upper left/at the top left/on the top left/on the left at the top}
< Since when? | Seit wann?
> Seit gestern Abend. | Since {last night/yesterday evening}
< I'll take a look. Open wide! | Ich schaue nach. Weit aufmachen!
> Tut das weh? | {Will/Does} {it/that/this} hurt
< Just a little. | Nur ein bisschen.
## Rückenschmerzen | Beim Physiotherapeuten | Therapeut | Gesundheit
< How can I help you? | Wie kann ich Ihnen helfen?
> Mein Rücken tut weh. | {My back {hurts/is hurting/aches}/I have {back pain/a backache/backache/a sore back}}
< Do you sit a lot? | Sitzen Sie viel?
> Ja, ich arbeite im Büro. | [+Yes] I work in {an/the} office
< Can you bend forward? | Können Sie sich nach vorne beugen?
> Nein, das tut sehr weh. | [+No] {that/it/this} hurts {a lot/very much/so much/badly}
< Do these exercises every day. | Machen Sie jeden Tag diese Übungen.
> Wie oft am Tag? | How {often/many times} {a/per} day
< Three times. | Dreimal.
## Im Krankenhaus besuchen | Einen Patienten finden | Pförtner | Gesundheit
< Good afternoon, who are you visiting? | Guten Tag, wen besuchen Sie?
> Ich möchte meine Schwester besuchen. | I {would like/want} to {visit/see} my sister
< What's her name? | Wie heißt sie?
> Sie heißt Anna Schmidt. | {Her name is/She is called} Anna Schmidt
< Second floor, room 210. | Zweiter Stock, Zimmer 210.
> Wo ist der Aufzug? | Where is the {elevator/lift}
< At the end of the corridor. | Am Ende des Flurs.
> Bis wann darf ich bleiben? | {Until when {can/may} I stay/How long {can/may} I stay/{When/What time} do I have to leave}
< Until eight o'clock. | Bis acht Uhr.
## Sonnenbrand | Rat in der Apotheke | Apothekerin | Gesundheit
< Oh dear, that looks painful! | Oje, das sieht schmerzhaft aus!
> Ja, ich habe einen Sonnenbrand. | [+Yes] I {have/got/have got} {a sunburn/sunburn/sunburnt/sunburned}
< Were you at the beach? | Waren Sie am Strand?
> Ja, ich bin eingeschlafen. | [+Yes] I {fell asleep/have fallen asleep}
< This cream will help. | Diese Creme hilft.
> Wie oft muss ich sie benutzen? | How {often/many times} {do I have to/should I/do I need to/must I} {use/apply} it
< Every four hours. And stay in the shade! | Alle vier Stunden. Und bleiben Sie im Schatten!
## Impfung | In der Praxis | Arzthelferin | Gesundheit
< Are you here for your flu jab? | Sind Sie wegen der Grippeimpfung hier?
> Ja, ich habe einen Termin um zehn. | [+Yes] I have [got] an appointment at ten [o'clock]
< Do you feel healthy today? | Fühlen Sie sich heute gesund?
> Ja, mir geht es gut. | [+Yes] {I am {fine/good/well}/I feel {fine/good/well}}
< Which arm? | Welcher Arm?
> Der linke Arm, bitte. | {The left arm/The left one/Left/My left arm}
< All done! | Schon fertig!
> Das hat nicht wehgetan. | {That/It/This} did not hurt [at all]
< You were very brave. | Sie waren sehr tapfer.
## Schlüssel verloren | Der Schlüsseldienst | Mann am Telefon | Notfälle
< Locksmith, hello? | Schlüsseldienst, hallo?
> Ich habe meinen Schlüssel verloren. | I {have lost/lost} my {key/keys}
< Are you outside your flat? | Stehen Sie vor Ihrer Wohnung?
> Ja, ich kann nicht hinein. | [+Yes] I {can not} get {in/inside}
< I can be there in half an hour. | Ich kann in einer halben Stunde da sein.
> Wie viel kostet das? | How much {{is/does/will/would} {it/this/that} [{cost/be}]}
< Eighty pounds. | Achtzig Pfund.
> In Ordnung, bitte kommen Sie schnell. | [+{Okay/All right/Fine/That is fine}[,]] [please] {come quickly/come soon/hurry/come fast}
< I'm on my way. | Ich bin unterwegs.
## Diebstahl melden | Bei der Polizei | Polizistin | Notfälle
< What happened? | Was ist passiert?
> Jemand hat meinen Geldbeutel gestohlen. | {{Someone/Somebody} {stole/has stolen} my {wallet/purse}/My {wallet/purse} {was/has been} stolen}
< When did it happen? | Wann ist es passiert?
> Vor einer Stunde auf dem Markt. | {An/One} hour ago {at/on/in} the market
< What was in it? | Was war darin?
> Geld, meine Karten und mein Ausweis. | [Some] money[,] my cards and my {ID/identity card/ID card/passport}
< Did you see the person? | Haben Sie die Person gesehen?
> Nein, ich habe nichts gemerkt. | [+No] I {did not notice anything/noticed nothing/have not noticed anything}
< Please fill in this form. | Bitte füllen Sie dieses Formular aus.
## Kind verloren | Hilfe im Kaufhaus | Mitarbeiter | Notfälle
< Is everything okay? | Ist alles in Ordnung?
> Ich kann meinen Enkel nicht finden. | {I {can not} find my grandson/I have lost my grandson/I lost my grandson}
< How old is he? | Wie alt ist er?
> Er ist sechs Jahre alt. | {He is six [+years old]/Six [years old]}
< What is he wearing? | Was hat er an?
> Eine rote Jacke und blaue Schuhe. | [He is wearing] a red jacket and blue shoes
< We'll make an announcement. | Wir machen eine Durchsage.
> Da ist er! Vielen Dank! | [+There he is[.]] {thank you [{very/so} much]/thanks [a lot]/many thanks}
< I'm so glad! | Da bin ich aber froh!
## Feueralarm | Schnell nach draußen | Hotelgast | Notfälle
< What's that noise? | Was ist das für ein Lärm?
> Ich glaube, es brennt. | I think {there is a fire/there's fire/it is burning/something is burning}
< Oh no! What should we do? | Oh nein! Was sollen wir tun?
> Wir müssen sofort raus. | We {have to/must/need to/'ve got to} {get out/go out/leave/go outside} {immediately/now/right now/at once/right away}
< Shall we take the lift? | Sollen wir den Aufzug nehmen?
> Nein, nimm die Treppe! | [+No] {take/use} the stairs
< Good idea. Come on! | Gute Idee. Los!
## Neue Nachbarn | Sich vorstellen | Nachbarin | Leute und Alltag
< Hello, you must be the new neighbour! | Hallo, Sie müssen die neue Nachbarin sein!
> Ja, ich bin gestern eingezogen. | [+Yes] {I moved in yesterday/I have moved in yesterday/yesterday I moved in}
< Welcome! I'm Kate from the second floor. | Willkommen! Ich bin Kate aus dem zweiten Stock.
> Freut mich. Ich heiße Sabine. | [+{Nice/Pleased/Good/Glad/Happy} to meet you[.]] {my name is/I am} Sabine
< If you need anything, just ring. | Wenn Sie etwas brauchen, klingeln Sie einfach.
> Das ist sehr nett von Ihnen. | {That/It/This} is very {kind/nice} [+of you]
< Would you like a cup of tea? | Möchten Sie eine Tasse Tee?
> Ja, sehr gern. | {Yes [+please]/With pleasure/[Yes] I would love {to/one/that/a cup}/Yes [very] gladly}
< Come in! | Kommen Sie herein!
## Etwas ausleihen | Beim Nachbarn klingeln | Nachbar | Leute und Alltag
< Hi, what's up? | Hallo, was gibt's?
> Hallo, hast du ein bisschen Mehl? | [+{Hello/Hi}[,]] {do you have/have you got} {some/a little/a bit of/a little bit of} flour
< Sure. Are you baking a cake? | Klar. Backst du einen Kuchen?
> Ja, meine Tochter hat morgen Geburtstag. | [+Yes] {{it is my daughter's birthday/my daughter has [her] birthday} tomorrow/tomorrow {is/it is} my daughter's birthday}
< How nice! Do you need eggs too? | Wie schön! Brauchst du auch Eier?
> Nein, Eier habe ich genug. | [+No] I {have/have got} enough eggs
< Here's the flour. | Hier ist das Mehl.
> Danke, ich bringe dir ein Stück Kuchen. | {Thank you/Thanks}[,] I {will bring/am going to bring/bring} you {a piece of cake/a slice of cake/some cake}
< I'd love that! | Das wäre toll!
## Geburtstag feiern | Gratulieren und schenken | Tom | Leute und Alltag
< Come in! I'm so glad you're here! | Komm rein! Schön, dass du da bist!
> Herzlichen Glückwunsch zum Geburtstag! | Happy birthday [to you]
< Thank you! | Danke!
> Ich habe ein Geschenk für dich. | {I {have/have got/brought/have brought} {a present/a gift/something} for you/Here is a {present/gift} for you}
< Oh, a scarf! It's beautiful! | Oh, ein Schal! Er ist wunderschön!
> Gefällt er dir? | Do you like it
< I love it! | Er ist toll!
> Wie alt bist du geworden? | How old {are you [now]/did you turn/have you turned}
< Fifty. But don't tell anyone! | Fünfzig. Aber verrate es niemandem!
## Über die Familie sprechen | Fotos zeigen | Mary | Leute und Alltag
< Is that your family in the photo? | Ist das deine Familie auf dem Foto?
> Ja, das sind meine Kinder. | [+Yes] {these are/those are/they are/this is/that is} my {children/kids}
< They look like you! What do they do? | Sie sehen dir ähnlich! Was machen sie?
> Mein Sohn studiert, und meine Tochter ist Lehrerin. | My son {is studying/studies/is a student/goes to university/is at university}[,] and my daughter is a teacher
< Do you see them often? | Siehst du sie oft?
> Ja, jedes Wochenende. | [+Yes] [I see them] {every weekend/on weekends}
< That's wonderful. | Das ist wunderbar.
## Über das Wetter reden | Warten an der Haltestelle | Fremder | Leute und Alltag
< Terrible weather today, isn't it? | Schreckliches Wetter heute, nicht wahr?
> Ja, es regnet seit gestern. | [+Yes] it has been raining since yesterday
< And my umbrella is broken! | Und mein Regenschirm ist kaputt!
> Sie können unter meinen Schirm kommen. | You can {come under/get under/stand under/share} my umbrella
< That's so kind of you! | Das ist so nett von Ihnen!
> Morgen soll es besser werden. | {{Tomorrow it/It} {should/will/is going to/is supposed to} {be/get} better [tomorrow]/{Tomorrow the weather/The weather} {should/will/is supposed to} {be/get} better [tomorrow]}
< Let's hope so. Oh, here's the bus! | Hoffen wir es. Oh, da ist der Bus!
## Über Hobbys sprechen | Was machst du gern? | Emily | Leute und Alltag
< What do you do in your free time? | Was machst du in deiner Freizeit?
> Ich lese gern und arbeite im Garten. | I {like/enjoy/love} {reading and {working in the garden/gardening}/to read and {work in the garden/to work in the garden}}
< I love gardens! What do you grow? | Ich liebe Gärten! Was baust du an?
> Tomaten, Kräuter und viele Blumen. | Tomatoes[,] herbs and {many/a lot of/lots of} flowers
< Do you do any sports? | Machst du Sport?
> Ich gehe jeden Montag schwimmen. | {I {go swimming/swim} every Monday/Every Monday I {go swimming/swim}}
< I should do that too! | Das sollte ich auch machen!
## Ins Kino gehen | Karten kaufen | Kassiererin | Leute und Alltag
< Which film would you like to see? | Welchen Film möchten Sie sehen?
> Zwei Karten für die Komödie, bitte. | [{I would like/Can I have/Could I have}] two tickets for the comedy
< At six or at eight? | Um sechs oder um acht?
> Um acht Uhr. | At eight [o'clock]
< Where would you like to sit? | Wo möchten Sie sitzen?
> In der Mitte, nicht zu weit vorne. | {In the middle}[,] not too {far forward/close/close to the front/near the front/far to the front/far in front}
< Row ten. That's twenty-two pounds. | Reihe zehn. Das macht zweiundzwanzig Pfund.
> Gibt es hier Popcorn? | {Is there/Do you have/Do you sell/Have you got} [any] popcorn [here]
< Yes, over there. | Ja, dort drüben.
## Verabredung absagen | Es tut mir leid | Sam | Leute und Alltag
< Hi! Are we still meeting tonight? | Hi! Treffen wir uns heute Abend noch?
> Es tut mir leid, ich kann nicht kommen. | [+I am [{so/very/really}] sorry[,]] [but] I {can not} {come/make it}
< Oh no, what's wrong? | Oh nein, was ist los?
> Ich bin krank und bleibe im Bett. | I am {sick/ill} and {[I am] staying/[I] stay/[I] will stay/[I] have to stay} in bed
< Poor you! Do you need anything? | Du Arme! Brauchst du etwas?
> Nein danke. Können wir uns nächste Woche treffen? | [+{No thank you/No thanks/No}[.]] can we meet next week
< Of course. Get well soon! | Natürlich. Gute Besserung!
## Im Fitnessstudio | Probetraining | Trainer | Leute und Alltag
< Welcome! Is this your first time here? | Willkommen! Sind Sie zum ersten Mal hier?
> Ja, ich möchte etwas für meinen Rücken tun. | [+Yes] I {would like/want} to do something for my back
< Good idea. Do you have any pain? | Gute Idee. Haben Sie Schmerzen?
> Manchmal, nach der Arbeit. | {Sometimes[,] after work/After work[,] sometimes}
< Then let's start slowly. | Dann fangen wir langsam an.
> Wie oft soll ich trainieren? | How often {should/do/must} I {train/exercise/work out}
< Twice a week is enough. | Zweimal pro Woche reicht.
## Im Sprachkurs | Der erste Abend | Lehrer | Leute und Alltag
< Welcome to the English course! | Willkommen im Englischkurs!
> Bin ich hier richtig? | {Am I in the right {place/room/class/course}/Am I right here/Is this the right {place/room}}
< Yes, please take a seat. Why are you learning English? | Ja, bitte setzen Sie sich. Warum lernen Sie Englisch?
> Ich möchte nach Kanada reisen. | I {would like/want} to {travel/go} to Canada
< Wonderful! How long have you been learning? | Wunderbar! Wie lange lernen Sie schon?
> Seit drei Jahren mit einer App. | [I have been learning] for three years with an app
< Your English is very good! | Ihr Englisch ist sehr gut!
> Danke, aber ich muss noch viel üben. | {Thank you/Thanks}[,] but I {still have to/still need to/have to/need to/must} practice {a lot/a lot more/much more}
< That's why we are here! | Dafür sind wir ja hier!
## Mit dem Hund im Park | Kurzes Gespräch | Spaziergängerin | Leute und Alltag
< What a cute dog! What's his name? | Was für ein süßer Hund! Wie heißt er?
> Er heißt Bruno. | {His name is/He is called} Bruno
< How old is he? | Wie alt ist er?
> Er ist erst ein Jahr alt. | He is {only/just} {one/a} year old
< Can I touch him? | Darf ich ihn anfassen?
> Ja, er ist sehr lieb. | [+Yes] he is very {friendly/nice/sweet/gentle/kind}
< Is he afraid of other dogs? | Hat er Angst vor anderen Hunden?
> Nein, er spielt gern. | [+No] he {likes to play/likes playing/loves to play/loves playing}
< Bye, Bruno! | Tschüss, Bruno!
## Babysitten absprechen | Mit den Eltern reden | Mutter | Leute und Alltag
< Thank you for looking after Ben! | Danke, dass Sie auf Ben aufpassen!
> Kein Problem. Wann muss er ins Bett? | [+{No problem/My pleasure}[.]] {when/what time} does he {have to/need to} go to bed
< At eight. He likes a story first. | Um acht. Vorher mag er eine Geschichte.
> Hat er schon gegessen? | {Has he {already eaten/eaten [{yet/already}]}/Did he {eat [already]/already eat}}
< Yes, but he can have an apple. | Ja, aber er darf einen Apfel haben.
> Wann kommen Sie zurück? | {When/What time} {are you coming/will you come/will you be/do you come} back
< Around eleven. | Gegen elf.
> Viel Spaß heute Abend! | {Have {fun/a nice evening/a good time/a lot of fun} [+tonight] [this evening]/Enjoy your evening}
< Thank you! | Danke!
## Im Aufzug | Smalltalk mit Kollegen | Kollege | Leute und Alltag
< Which floor? | Welcher Stock?
> Dritter Stock, bitte. | {[The] third [floor]/Three/To the third floor/Floor three}
< Are you new here? | Sind Sie neu hier?
> Ja, heute ist mein erster Tag. | [+Yes] {today is/it is/this is} my first day
< Good luck! Do you like it so far? | Viel Glück! Gefällt es Ihnen bisher?
> Ja, alle sind sehr freundlich. | [+Yes] {everyone/everybody} is very {friendly/nice/kind}
< See you at lunch! | Bis zum Mittagessen!
## Fernsehen am Abend | Was schauen wir? | Partner | Leute und Alltag
< What shall we watch tonight? | Was schauen wir heute Abend?
> Ich möchte einen lustigen Film sehen. | I {would like/want} to {watch/see} a funny {movie}
< There's a comedy on channel two. | Auf Kanal zwei kommt eine Komödie.
> Den habe ich schon gesehen. | I {have already seen/already saw/have seen/saw} {it/that/that one/this one} [already]
< Then you choose! | Dann such du aus!
> Wo ist die Fernbedienung? | Where is the {remote control/remote}
< You're sitting on it! | Du sitzt darauf!
## Termin beim Friseur | Haare schneiden lassen | Friseurin | Termine und Ämter
< Hi! What are we doing today? | Hallo! Was machen wir heute?
> Nur die Spitzen schneiden, bitte. | {Just/Only} {a trim/trim the ends/cut the ends/the ends/the tips/cut the tips}
< Shall I wash your hair as well? | Soll ich Ihnen auch die Haare waschen?
> Ja, gern. | {Yes [+please]/Yes gladly/With pleasure/[Yes] that would be {nice/great}}
< Is the water too hot? | Ist das Wasser zu heiß?
> Nein, es ist angenehm. | [+No] it is {pleasant/nice/fine/good/perfect/comfortable}
< Do you like it? | Gefällt es Ihnen?
> Es ist perfekt, vielen Dank. | {It is/That is} perfect[,] {thank you [{very/so} much]/thanks [a lot]/many thanks}
< See you next time! | Bis zum nächsten Mal!
## Termin verschieben | Am Telefon | Sekretärin | Termine und Ämter
< Dr Lee's office, how can I help? | Praxis Dr. Lee, wie kann ich helfen?
> Ich muss meinen Termin verschieben. | I {have to/need to/must} {postpone/move/reschedule/change} my appointment
< When was your appointment? | Wann war Ihr Termin?
> Morgen um elf Uhr. | {Tomorrow at eleven [o'clock]/It {is/was} tomorrow at eleven [o'clock]}
< Can you come on Friday? | Können Sie am Freitag kommen?
> Ja, am Freitag habe ich Zeit. | [+Yes] {on Friday I {have time/am free}/I {have time/am free} on Friday/Friday {works/is fine/is good}}
< Friday at nine, then. | Dann Freitag um neun.
> Danke, auf Wiederhören. | {Thank you/Thanks}[,] {goodbye/bye/bye bye}
< Goodbye! | Auf Wiederhören!
## Auf der Bank sein | Geld wechseln | Bankangestellter | Termine und Ämter
< Next, please. | Der Nächste, bitte.
> Ich möchte Geld wechseln. | I {would like/want} to {change/exchange} [some] money
< Which currency? | Welche Währung?
> Zweihundert Euro in Pfund. | Two hundred {euros/euro} {into/in/to/for} pounds
< That's one hundred and seventy pounds. | Das sind einhundertsiebzig Pfund.
> Kann ich kleine Scheine haben? | {Can/Could/May} I {have/get} {small/smaller} {notes/bills}
< Of course. Sign here, please. | Natürlich. Unterschreiben Sie bitte hier.
## Handwerker bestellen | Die Heizung ist kaputt | Handwerker | Termine und Ämter
< Hello, what's the problem? | Hallo, was ist das Problem?
> Unsere Heizung funktioniert nicht. | Our {heating/heater} {does not work/is not working/is broken}
< Since when? | Seit wann?
> Seit heute Morgen. | Since this morning
< I can come this afternoon. | Ich kann heute Nachmittag kommen.
> Super, ich bin zu Hause. | [+{Great/Super/Perfect/Wonderful}[,]] I {am/will be} [+at] home
< Is there someone at home at three? | Ist um drei jemand zu Hause?
> Ja, meine Adresse ist Parkstraße fünf. | [+Yes] my address is {Parkstraße/park strasse/parkstrasse/park street/park} five
< See you later. | Bis später.
## In der Bibliothek | Bücher ausleihen | Bibliothekar | Termine und Ämter
< Hello, can I help you? | Hallo, kann ich helfen?
> Ich möchte dieses Buch ausleihen. | I {would like/want} to {borrow/take out/check out} this book
< Do you have a library card? | Haben Sie einen Bibliotheksausweis?
> Nein, noch nicht. | {No[,] not yet/Not yet/No I do not}
< I can make you one. It's free. | Ich kann Ihnen einen machen. Er ist kostenlos.
> Wie lange kann ich das Buch behalten? | How long {can/may} I {keep/have} {the book/it/this book}
< Three weeks. | Drei Wochen.
## Vorstellungsgespräch führen | Einfache Fragen beantworten | Chefin | Termine und Ämter
< Tell me about yourself. | Erzählen Sie etwas über sich.
> Ich habe zehn Jahre in einem Hotel gearbeitet. | I {worked/have worked} {in/at} a hotel for ten years
< Why do you want to work here? | Warum möchten Sie hier arbeiten?
> Ich arbeite gern mit Menschen. | I {like/enjoy/love} {working/to work} with people
< When can you start? | Wann können Sie anfangen?
> Ich kann nächsten Monat anfangen. | {I can {start/begin} next month/Next month}
< Do you have any questions? | Haben Sie Fragen?
> Wie sind die Arbeitszeiten? | What are the {working hours/hours/working times/work hours}
< From nine to five. | Von neun bis fünf.
## Kollegen um Hilfe bitten | Der Drucker streikt | Kollege | Termine und Ämter
< You look angry. What's wrong? | Du siehst verärgert aus. Was ist los?
> Der Drucker funktioniert nicht. | The printer {does not work/is not working/is broken}
< Did you turn it off and on again? | Hast du ihn aus- und wieder eingeschaltet?
> Ja, zweimal. | [+Yes] {twice/two times}
< Let me see. Oh, there's no paper! | Lass mal sehen. Oh, da ist kein Papier!
> Ach, wie peinlich! | [+Oh] {how embarrassing/that is embarrassing/this is embarrassing}
< It happens to everyone. | Das passiert jedem.
> Danke für deine Hilfe. | {Thank you/Thanks} for {your help/helping me/helping}
< Any time! | Jederzeit!
## Handynummer austauschen | In Kontakt bleiben | David | Leute und Alltag
< It was great to meet you! | Es war toll, dich kennenzulernen!
> Finde ich auch. Hast du WhatsApp? | [+{I think so too/Same here/You too/For me too/I agree}[.]] {do you have/have you got/do you use} whatsapp
< Yes! What's your number? | Ja! Wie ist deine Nummer?
> Ich schreibe sie dir auf. | {I will/Let me} write it down [for you]
< Thanks. When do you go home? | Danke. Wann fährst du nach Hause?
> Übermorgen. | {[+The] day after tomorrow/In two days}
< Then let's have dinner tomorrow! | Dann lass uns morgen essen gehen!
> Gute Idee, ich freue mich. | [+{Good idea/Great idea/That is a good idea}[,]] I am {looking forward to it/happy/excited}
< See you tomorrow! | Bis morgen!
## Im Museum | Eintritt und Führung | Kasse | Freizeit und Ausflüge
< Good morning! How many tickets? | Guten Morgen! Wie viele Karten?
> Zwei Erwachsene und ein Kind. | [For] two adults and {one/a} child
< That's twenty-five pounds. | Das macht fünfundzwanzig Pfund.
> Gibt es eine Führung auf Deutsch? | {Is there/Do you have/Have you got} a {guided tour/tour} in German
< Yes, at half past eleven. | Ja, um halb zwölf.
> Darf ich hier Fotos machen? | {{May/Can/Could} {I/we} take {photos/pictures/photographs} [here]/Am I allowed to take {photos/pictures} [here]}
< Yes, but without flash. | Ja, aber ohne Blitz.
## Stadtrundfahrt buchen | Zeit und Treffpunkt | Mitarbeiterin | Freizeit und Ausflüge
< Would you like to see the city? | Möchten Sie die Stadt sehen?
> Ja, wie lange dauert die Tour? | [+Yes] how long {does the tour take/is the tour/does the tour last/will the tour take}
< Two hours. | Zwei Stunden.
> Wo fängt sie an? | Where does {it/the tour} {start/begin}
< In front of the town hall. | Vor dem Rathaus.
> Dann hätte ich gern zwei Karten. | [Then] {I would like/I'll take/can I have/I will have} two tickets [then]
< The bus leaves in ten minutes! | Der Bus fährt in zehn Minuten ab!
## Am Strand | Liegestühle mieten | Strandwächter | Freizeit und Ausflüge
< Beautiful day, isn't it? | Schöner Tag, nicht wahr?
> Ja! Was kostet ein Liegestuhl? | [+Yes[.]] {how much {is/does} a {deck chair/sun lounger/lounger/beach chair/sunbed/deckchair} [cost]/what does a {deck chair/sun lounger/lounger/beach chair/sunbed/deckchair} cost}
< Five pounds for the whole day. | Fünf Pfund für den ganzen Tag.
> Ist es sicher, hier zu schwimmen? | Is it safe to swim here
< Yes, but stay between the flags. | Ja, aber bleiben Sie zwischen den Flaggen.
> Wo kann ich mich umziehen? | Where can I {change/get changed/change [my] clothes}
< Behind the ice cream stand. | Hinter dem Eisstand.
## Wanderung planen | Bei der Touristeninformation | Mitarbeiter | Freizeit und Ausflüge
< Hello, what are your plans? | Hallo, was haben Sie vor?
> Wir möchten morgen wandern gehen. | {We {would like/want} to {go hiking/hike/go for a hike/go walking} tomorrow/Tomorrow we {would like/want} to {go hiking/hike}}
< Easy or difficult? | Leicht oder schwierig?
> Nicht zu schwierig, bitte. | {Not too {difficult/hard}/[Something] easy}
< This path takes about three hours. | Dieser Weg dauert etwa drei Stunden.
> Brauchen wir besondere Schuhe? | Do we need special shoes
< Good trainers are enough. | Gute Turnschuhe reichen.
> Haben Sie eine Karte für uns? | {Do you have/Have you got} a map for us
< Here you are, it's free. | Bitte sehr, sie ist kostenlos.
## Im Schwimmbad | Eintritt und Kabine | Kasse | Freizeit und Ausflüge
< Hello, one ticket? | Hallo, eine Karte?
> Ja, für einen Erwachsenen. | [+Yes] for {one/an} adult
< Do you have a coin for the locker? | Haben Sie eine Münze für den Schrank?
> Nein, können Sie mir wechseln? | [+No] {can/could} you {give me change/change [some] money for me/change this for me/change it for me/give me some change}
< Sure, here you are. | Klar, bitte schön.
> Wann schließen Sie heute? | {When/What time} do you close [today]
< At nine. | Um neun.
## Konzertkarten | An der Abendkasse | Kassierer | Freizeit und Ausflüge
< Good evening! | Guten Abend!
> Gibt es noch Karten für heute Abend? | {Are there/Do you [still] have/Have you [still] got} [still] [any] tickets [left] for {tonight/this evening}
< Only two, in the last row. | Nur zwei, in der letzten Reihe.
> Das macht nichts, ich nehme beide. | [+{That is {okay/fine/no problem/all right}/That does not matter/It does not matter/No problem/Never mind}[,]] I {will take/take} {both/both of them/them both}
< That's fifty pounds. | Das macht fünfzig Pfund.
> Wann fängt es an? | {When/What time} does {it/the concert} {start/begin}
< In fifteen minutes. Hurry up! | In fünfzehn Minuten. Beeilen Sie sich!
## Ein Foto bitten | Vor einer Sehenswürdigkeit | Touristin | Freizeit und Ausflüge
> Entschuldigung, könnten Sie ein Foto von uns machen? | [+{Excuse me/Sorry/Pardon me}[,]] {could/can/would} you take a {photo/picture} of us
< Of course! Where do I press? | Natürlich! Wo muss ich drücken?
> Hier, auf den weißen Knopf. | {Here[,] {on/press} the white button/Press the white button/Here on the white button/The white button}
< Smile! Is it okay like this? | Lächeln! Ist es so gut?
> Perfekt! Soll ich auch eins von Ihnen machen? | [+{Perfect/Great}[.]] {shall/should/can} I [also] take one of you [{too/as well}]
< That would be lovely! | Das wäre schön!
## Taxi nach Hause | Nach dem Essen | Taxizentrale | Unterwegs
< Taxi service, good evening. | Taxizentrale, guten Abend.
> Ich brauche ein Taxi, bitte. | {I need/I would like/Can I have/Could you send me} a {taxi/cab}
< Where are you? | Wo sind Sie?
> Vor dem Restaurant Roma. | [{I am/We are}] {in front of/outside} {[the] restaurant Roma/the Roma restaurant/Roma}
< And where are you going? | Und wohin möchten Sie?
> Zum Hotel Astoria. | [{I am going/We are going/I want to go/I would like to go}] to [+the] {Hotel Astoria/Astoria Hotel/Astoria}
< The car will be there in five minutes. | Der Wagen ist in fünf Minuten da.
## Ein Missverständnis | Nachfragen, wenn man nichts versteht | Engländer | Leute und Alltag
< Blimey, it's chucking it down out there! | Meine Güte, da draußen schüttet es!
> Entschuldigung, das habe ich nicht verstanden. | [+{Sorry/Excuse me/I am sorry/Pardon me}[,]] I {did not understand/do not understand/did not get} [{that/it/this}]
< I said, it's raining a lot. | Ich habe gesagt, es regnet stark.
> Ach so! Ich lerne noch Englisch. | [+{Oh I see/I see/Oh/Ah}[.]] I am still learning English
< You're doing great! | Sie machen das toll!
> Können Sie ein bisschen langsamer sprechen? | {Can/Could/Would} you {speak/talk} {a {little/bit/little bit} {slower/more slowly}/more slowly/slower}
< Of course. Shall we have a cup of tea? | Natürlich. Wollen wir eine Tasse Tee trinken?
> Ja, sehr gern! | {Yes [+please]/With pleasure/[Yes] I would love {to/one/that}/Yes [very] gladly/Yes let's}
< Lovely! | Schön!
## Im Zoo | Tiere und Fütterung | Tierpflegerin | Freizeit und Ausflüge
< Hello! Are you enjoying the zoo? | Hallo! Gefällt Ihnen der Zoo?
> Ja, die Affen sind sehr lustig. | [+Yes] the monkeys are {very/really} funny
< They are my favourites too! | Das sind auch meine Lieblinge!
> Wann werden die Löwen gefüttert? | {When/What time} {are the lions fed/do the lions get fed/do you feed the lions}
< At three o'clock. Don't be late! | Um drei Uhr. Kommen Sie nicht zu spät!
> Können wir dabei zuschauen? | {Can/Could/May} we watch [{it/that}]
< Yes, everybody can watch. | Ja, alle können zuschauen.
> Und wo sind die Elefanten? | [And] where are the elephants
< Behind the big lake. | Hinter dem großen See.
`;
