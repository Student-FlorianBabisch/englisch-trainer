// Lektionen: "## Gruppe | Titel | Kurzinfo", dann Erklärung, "= Englisch | Deutsch" als Beispiel,
// "? Satz mit ___ | richtig | falsch | falsch | Erklärung" als Auswahl, "! Deutsch | Englisch" als Übersetzung.
// In Übersetzungen steht {a/b} für Wahlmöglichkeiten und [x] für Weglassbares.
const GRAMMAR = `
## Zeiten | Einfache Gegenwart | Simple Present: I work, she works
Für Gewohnheiten und Dinge, die immer gelten. Bei <b>he, she, it</b> kommt ein <b>-s</b> ans Verb.
Nach s, sh, ch, x und o wird daraus <b>-es</b> (she goes). Aus Konsonant + y wird <b>-ies</b> (he tries).
= I work every day. | Ich arbeite jeden Tag.
= She works in a school. | Sie arbeitet in einer Schule.
= He watches TV in the evening. | Er sieht abends fern.
? My sister ___ in Berlin. | lives | live | living | My sister = she, also mit -s.
? We ___ coffee every morning. | drink | drinks | drinking | Bei we steht das Verb ohne -s.
? He ___ to work by bus. | goes | go | gos | Bei go kommt -es dazu: he goes.
? The shop ___ at nine. | opens | open | opening | The shop = it, also mit -s.
? They ___ football on Sundays. | play | plays | playing | Bei they steht das Verb ohne -s.
? She ___ English every day. | studies | study | studys | Aus study wird studies.
! Er trinkt jeden Morgen Tee. | {He drinks tea every morning/Every morning he drinks tea}.
! Meine Mutter arbeitet in einem Krankenhaus. | My {mother/mom/mum} works {in/at} a hospital.
## Zeiten | Fragen und Verneinung in der Gegenwart | do, does, don't, doesn't
Fragen und Verneinungen brauchen <b>do</b>. Bei he, she, it heißt es <b>does</b>.
Das -s steckt dann schon in does, das Hauptverb bleibt ohne -s.
= Do you like tea? | Magst du Tee?
= She doesn't eat meat. | Sie isst kein Fleisch.
? ___ you speak English? | Do | Does | Are | Bei you fragt man mit do.
? ___ he live here? | Does | Do | Is | Bei he fragt man mit does.
? I ___ like fish. | don't | doesn't | am not | Bei I verneint man mit don't.
? She doesn't ___ a car. | have | has | having | Nach doesn't steht das Verb ohne -s.
? What time ___ the train leave? | does | do | is | The train = it, also does.
? They ___ work on Saturdays. | don't | doesn't | aren't | Bei they verneint man mit don't.
! Magst du Kaffee? | Do you like coffee?
! Ich weiß es nicht. | I {don't know/do not know} [it].
## Zeiten | Verlaufsform der Gegenwart | Present Continuous: I am working
Für das, was <b>gerade jetzt</b> passiert: <b>am / is / are + Verb mit -ing</b>.
Im Deutschen sagt man dafür oft „gerade“.
= I am cooking. | Ich koche gerade.
= They are waiting outside. | Sie warten gerade draußen.
? Look! It ___ . | is raining | rains | raining | Es passiert gerade: is + -ing.
? I ___ a book at the moment. | am reading | read | reading | At the moment verlangt die Verlaufsform.
? She is ___ dinner now. | making | make | makes | Nach is steht hier die -ing-Form.
? What are you ___ right now? | doing | do | does | Nach are you steht die -ing-Form.
? The children ___ in the garden now. | are playing | is playing | plays | The children = they, also are.
? We ___ TV right now, we are reading. | aren't watching | don't watching | not watch | Verneint wird mit are not.
! Ich warte gerade auf den Bus. | I am waiting for the bus [{now/right now/at the moment}].
! Was machst du gerade? | What are you doing [{now/right now/at the moment}]?
## Zeiten | I work oder I am working? | Die beiden Gegenwartsformen im Vergleich
<b>Immer, oft, jeden Tag</b>: einfache Gegenwart. <b>Gerade jetzt</b>: Verlaufsform.
Verben wie know, want, like, need und understand stehen fast nie in der Verlaufsform.
= I usually drink tea, but today I am drinking coffee. | Ich trinke meistens Tee, aber heute trinke ich Kaffee.
? He ___ to work every day. | walks | is walking | walk | Every day ist eine Gewohnheit.
? Be quiet, the baby ___ . | is sleeping | sleeps | sleep | Es passiert gerade.
? I ___ what you mean. | know | am knowing | knows | Know steht nicht in der Verlaufsform.
? She ___ a shower right now. | is taking | takes | take | Right now verlangt die Verlaufsform.
? We often ___ our grandparents. | visit | are visiting | visits | Often zeigt eine Gewohnheit.
? I ___ some water, please. | want | am wanting | wants | Want steht nicht in der Verlaufsform.
! Ich lerne jeden Tag Englisch. | {I {study/learn/practice/practise} English every day/Every day I {learn/study/practice/practise} English}.
! Sie telefoniert gerade. | She is {on the phone/talking on the phone/making a phone call/speaking on the phone} [{now/right now/at the moment}].
## Zeiten | Vergangenheit mit -ed | Simple Past: I worked
Für Abgeschlossenes, oft mit <b>yesterday, last week, ago</b>. Regelmäßige Verben bekommen <b>-ed</b>, bei allen Personen gleich.
= We watched a film yesterday. | Wir haben gestern einen Film gesehen.
= He stopped the car. | Er hielt das Auto an.
? I ___ my mother yesterday. | called | call | calls | Yesterday verlangt die Vergangenheit.
? They ___ in a hotel last week. | stayed | stay | staied | Nach a, e, o + y kommt einfach -ed dazu.
? She ___ to be a doctor as a child. | wanted | want | wants | Es ist vorbei: wanted.
? The train ___ an hour ago. | arrived | arrives | arrive | Ago verlangt die Vergangenheit.
? He ___ very hard for the test last month. | studied | studyed | studies | Aus study wird studied.
? We ___ dinner together last night. | cooked | cook | cooking | Last night verlangt die Vergangenheit.
! Ich habe gestern gearbeitet. | {I worked yesterday/Yesterday I worked}.
! Wir haben letzten Sommer Italien besucht. | {We visited Italy last summer/Last summer we visited Italy}.
## Zeiten | Unregelmäßige Verben 1 | go, see, eat, have, buy
Viele häufige Verben haben eine eigene Vergangenheitsform. Die muss man sich merken:
<b>go – went, see – saw, eat – ate, have – had, buy – bought, drink – drank, get – got, come – came</b>.
= I went to the market. | Ich ging zum Markt.
= We had a nice day. | Wir hatten einen schönen Tag.
? We ___ to the beach yesterday. | went | goed | go | go – went
? I ___ a good film last night. | saw | seed | seen | see – saw
? She ___ a new dress last week. | bought | buyed | buys | buy – bought
? They ___ pizza yesterday. | ate | eated | eaten | eat – ate
? He ___ home very late last night. | came | comed | comes | come – came
? I ___ too much coffee this morning. | drank | drinked | drunk | drink – drank
! Ich bin gestern ins Kino gegangen. | {I went to the {cinema/movies/movie theater} yesterday/Yesterday I went to the {cinema/movies/movie theater}}.
! Sie hat ein neues Auto gekauft. | She {bought/has bought/'s bought} a new car.
## Zeiten | Unregelmäßige Verben 2 | write, take, give, find, know
Noch mehr wichtige Formen:
<b>write – wrote, take – took, give – gave, find – found, know – knew, speak – spoke, make – made, say – said, think – thought, leave – left</b>.
= I found my keys. | Ich habe meine Schlüssel gefunden.
= She left at eight. | Sie ging um acht.
? He ___ me a letter. | wrote | writed | written | write – wrote
? I ___ the bus to work yesterday. | took | taked | taken | take – took
? My aunt ___ me a present. | gave | gived | given | give – gave
? We ___ the hotel at ten yesterday. | left | leaved | leave | leave – left
? She ___ a cake for my birthday. | made | maked | maded | make – made
? I ___ you were at home, but you weren't. | thought | thinked | think | think – thought
! Ich habe meinen Schlüssel gefunden. | I {found/have found} my key.
! Er hat mir ein Buch gegeben. | He gave {me a book/a book to me}.
## Zeiten | Fragen und Verneinung in der Vergangenheit | did und didn't
In der Vergangenheit fragt und verneint man mit <b>did</b>, bei allen Personen.
Danach steht das Verb in der <b>Grundform</b>: Did you go?, nicht „Did you went?“.
= Did you sleep well? | Hast du gut geschlafen?
= I didn't see him. | Ich habe ihn nicht gesehen.
? ___ you see the film? | Did | Do | Were | Did + Grundform
? Did she ___ to the party? | go | went | goes | Nach did steht die Grundform.
? I didn't ___ any milk. | buy | bought | buying | Nach didn't steht die Grundform.
? Where ___ you go last summer? | did | do | was | Last summer verlangt did.
? He ___ call me yesterday. | didn't | doesn't | wasn't | Yesterday verlangt didn't.
? What did you ___ for breakfast? | have | had | has | Nach did steht die Grundform.
! Hast du gut geschlafen? | Did you sleep well?
! Ich habe ihn nicht gesehen. | I {didn't see/did not see/haven't seen/have not seen} him.
## Zeiten | was und were | Vergangenheit von be
<b>I / he / she / it was</b>, <b>you / we / they were</b>. Fragen und Verneinungen gehen ohne did.
= I was tired. | Ich war müde.
= Were you at home? | Warst du zu Hause?
? I ___ very tired yesterday. | was | were | am | I was
? They ___ at the cinema last night. | were | was | are | they were
? ___ you at work yesterday? | Were | Was | Did | you were, in der Frage: Were you …?
? The food ___ very good last night. | was | were | did | The food = it, also was.
? We ___ late, we were on time. | weren't | wasn't | didn't | we were not = weren't
? Where ___ your brother last week? | was | were | did | Your brother = he, also was.
! Ich war gestern krank. | {I was {sick/ill} yesterday/Yesterday I was {sick/ill}}.
! Wo warst du? | Where were you?
## Zeiten | Verlaufsform der Vergangenheit | Past Continuous: I was working
Für etwas, das in der Vergangenheit <b>gerade im Gange</b> war: <b>was / were + -ing</b>.
Oft kommt etwas Kurzes dazwischen. Das steht dann im Simple Past.
= I was cooking when the phone rang. | Ich kochte gerade, als das Telefon klingelte.
? I ___ a shower when you called. | was taking | took | am taking | Das Duschen war gerade im Gange.
? They were ___ when it started to rain. | walking | walked | walk | were + -ing
? What ___ you doing at eight last night? | were | was | did | you were
? She was reading when he ___ in. | came | was coming | comes | Das Kurze steht im Simple Past.
? While we ___ dinner, the lights went out. | were having | had have | are having | While + Verlaufsform
? It ___ when I left the house. | was raining | rains | is raining | Es regnete gerade: was raining.
! Ich habe geschlafen, als du angerufen hast. | {I was {sleeping/asleep} when you {called/phoned/rang}/When you {called/phoned/rang}[,] I was {sleeping/asleep}}.
! Was hast du gestern um acht gemacht? | What were you doing {yesterday at eight/at eight yesterday/at eight o'clock yesterday/yesterday at eight o'clock}?
## Zeiten | Present Perfect | I have lived, she has seen
<b>have / has + dritte Form</b>. Für Erfahrungen und für Dinge, deren Ergebnis jetzt zählt, ohne genauen Zeitpunkt.
Mit yesterday oder last week geht es nicht, dort steht das Simple Past.
= I have been to London. | Ich war schon einmal in London.
= She has lost her key. | Sie hat ihren Schlüssel verloren.
? I have ___ this film before. | seen | saw | see | have + dritte Form: see – saw – seen
? She ___ never been to Italy. | has | have | is | she has
? Have you ever ___ sushi? | eaten | ate | eat | eat – ate – eaten
? We ___ our tickets. Now we can't get in. | have lost | losing | has lost | we have lost
? I ___ him yesterday. | saw | have seen | seen | Mit yesterday steht das Simple Past.
? He has just ___ home. | come | came | comes | come – came – come
! Warst du schon einmal in London? | Have you [ever] been to London [{before/yet}]?
! Ich habe meine Tasche verloren. | I {have lost/lost} my {bag/handbag/purse}.
## Zeiten | since und for | Seit wann und wie lange
Deutsch „seit“ hat zwei Übersetzungen. <b>since</b> + Zeitpunkt (since 2010, since Monday), <b>for</b> + Zeitraum (for two years).
Dazu gehört im Englischen das <b>Present Perfect</b>, nicht die Gegenwart.
= I have lived here for ten years. | Ich wohne seit zehn Jahren hier.
= I have lived here since 2015. | Ich wohne seit 2015 hier.
? I have known her ___ ten years. | for | since | from | Ten years ist ein Zeitraum.
? He has worked here ___ 2018. | since | for | in | 2018 ist ein Zeitpunkt.
? We ___ here since Monday. | have been | are | were being | Mit since steht das Present Perfect.
? She has been ill ___ a week. | for | since | ago | A week ist ein Zeitraum.
? I haven't eaten ___ this morning. | since | for | ago | This morning ist ein Zeitpunkt.
? How long ___ you known him? | have | do | are | How long + Present Perfect
! Ich wohne seit fünf Jahren hier. | I {have lived/have been living/'ve lived} here for five years.
! Ich lerne seit zwei Jahren Englisch. | I {have been learning/have learned/have been studying/have studied/have learnt} English for two years.
## Zeiten | Zukunft mit will | Spontanes, Versprechen, Vorhersagen
<b>will + Grundform</b>, bei allen Personen gleich. Verneint: <b>won't</b>.
Achtung: „ich will“ heißt I want, nicht I will!
= I will help you. | Ich helfe dir.
= It won't rain. | Es wird nicht regnen.
? I think it ___ tomorrow. | will rain | rain | will rains | will + Grundform
? Don't worry, I ___ you. | will help | helping | will to help | Ein spontanes Angebot: will
? She ___ be at home tomorrow. | won't | doesn't | isn't | will not = won't
? ___ you be here tomorrow? | Will | Do | Are | Die Frage beginnt mit Will.
? The phone is ringing. I ___ it! | will get | get | getting | Spontan entschieden: will
? He will ___ you later. | call | calls | to call | Nach will steht die Grundform.
! Ich helfe dir morgen. | {I will help you tomorrow/Tomorrow I will help you/I'm going to help you tomorrow}.
! Es wird morgen regnen. | {It {will rain/is going to rain} tomorrow/Tomorrow it {will rain/is going to rain}}.
## Zeiten | Zukunft mit going to | Pläne und Absichten
<b>am / is / are going to + Grundform</b>. Für Dinge, die man schon vorhat oder die man kommen sieht.
= I am going to visit my sister. | Ich werde meine Schwester besuchen.
= Look at the clouds! It is going to rain. | Schau dir die Wolken an! Es wird gleich regnen.
? We ___ going to buy a house. | are | is | will | we are going to
? She is going to ___ a doctor. | become | becomes | became | Nach to steht die Grundform.
? What are you ___ do tonight? | going to | go to | going | Es heißt going to do.
? I'm ___ going to cook today. | not | don't | no | Verneint wird mit not.
? Be careful! You are ___ fall! | going to | will | go to | Man sieht es kommen: going to.
? ___ he going to call her? | Is | Does | Will | Die Frage beginnt mit is.
! Ich werde meine Schwester besuchen. | I {am going to visit/will visit/am going to see/am visiting/will see} my sister.
! Was wirst du heute Abend machen? | What {are you going to do/are you doing/will you do} {tonight/this evening}?
## Artikel und Nomen | a oder an? | Der unbestimmte Artikel
Vor einem gesprochenen <b>Vokal</b> steht <b>an</b>, sonst <b>a</b>. Es zählt der Klang, nicht der Buchstabe:
<b>an hour</b> (h ist stumm), aber <b>a university</b> (klingt wie „ju“).
= an apple, an egg, an hour | ein Apfel, ein Ei, eine Stunde
= a banana, a university | eine Banane, eine Universität
? I eat ___ apple every day. | an | a | – | Apple beginnt mit einem Vokal.
? She has ___ dog. | a | an | – | Dog beginnt mit einem Konsonanten.
? It takes ___ hour. | an | a | – | Das h ist stumm: an hour.
? He studies at ___ university. | a | an | – | Klingt wie „ju“, also a.
? My father is ___ engineer. | an | a | – | Bei Berufen steht ein Artikel: an engineer.
? That is ___ old house. | an | a | – | Es zählt das nächste Wort: old.
! Ich bin Lehrer. | I am a teacher.
! Er isst ein Ei. | He {is eating/eats} an egg.
## Artikel und Nomen | Mit oder ohne the? | Der bestimmte Artikel
<b>the</b> steht bei etwas Bestimmtem. Bei Allgemeinem steht <b>kein Artikel</b>: Life is beautiful (Das Leben ist schön).
Auch ohne Artikel: die meisten Länder, Mahlzeiten, Sprachen, <b>by car</b>, <b>at home</b>, <b>go to bed</b>.
= I like music. | Ich mag Musik.
= The music here is too loud. | Die Musik hier ist zu laut.
? ___ life is beautiful. | – | The | A | Gemeint ist das Leben allgemein.
? Can you close ___ door, please? | the | – | a | Es ist eine bestimmte Tür.
? We go to work by ___ car. | – | the | a | by car steht ohne Artikel.
? ___ sun is shining. | The | A | – | Es gibt nur eine Sonne.
? We have ___ breakfast at eight. | – | the | a | Mahlzeiten stehen ohne Artikel.
? She lives in ___ United States. | the | – | a | Eine Ausnahme bei den Ländern: the United States.
! Ich mag Musik. | I like music.
! Die Schweiz ist schön. | Switzerland is {beautiful/nice/pretty/lovely}.
## Artikel und Nomen | Mehrzahl | cats, boxes, children
Normal kommt <b>-s</b> dazu. Nach s, sh, ch und x <b>-es</b>, aus Konsonant + y wird <b>-ies</b>, aus -f oder -fe oft <b>-ves</b>.
Unregelmäßig: <b>child – children, man – men, woman – women, foot – feet, tooth – teeth, mouse – mice</b>.
= two boxes, three babies | zwei Kisten, drei Babys
= one child, two children | ein Kind, zwei Kinder
? They have three ___ . | children | childs | childrens | child – children
? I need two ___ of milk. | glasses | glass | glasss | Nach s kommt -es.
? Two ___ are waiting outside. | women | womans | womens | woman – women
? My ___ hurt. | feet | foots | feets | foot – feet
? There are many ___ in this country. | cities | citys | cityes | city – cities
? I bought two ___ . | knives | knifes | knive | knife – knives
! Sie haben zwei Kinder. | They have {two/got two} {children/kids}.
! Drei Frauen warten auf den Bus. | Three women are waiting for the bus.
## Artikel und Nomen | much, many, a lot of | Viel und viele
<b>many</b> bei Zählbarem (many books), <b>much</b> bei Nichtzählbarem (much time). <b>a lot of</b> passt immer.
Much und many stehen vor allem in Fragen und Verneinungen.
= How much is it? | Wie viel kostet es?
= How many people are there? | Wie viele Leute sind da?
? How ___ money do you have? | much | many | few | Money zählt man nicht: much.
? How ___ children do you have? | many | much | little | Kinder kann man zählen: many.
? There are ___ people here. | a lot of | much | a lot | A lot of passt immer.
? I don't have ___ time. | much | many | few | Time zählt man nicht: much.
? How ___ does it cost? | much | many | lot | Beim Preis fragt man How much.
? Not ___ shops are open on Sunday. | many | much | a lot | Shops kann man zählen: many.
! Wie viel kostet das? | {How much {is/does} {it/this/that} [cost]/How much {is it/is this/is that/does it cost/does this cost/does that cost}}?
! Ich habe nicht viel Zeit. | I {don't have/do not have/haven't got} {much/a lot of} time.
## Artikel und Nomen | some und any | Etwas, einige, kein
<b>some</b> in Aussagen, <b>any</b> in Fragen und Verneinungen.
Bei Angeboten und Bitten nimmt man auch in der Frage <b>some</b>: Would you like some tea?
= I have some questions. | Ich habe einige Fragen.
= We don't have any bread. | Wir haben kein Brot.
? There is ___ milk in the fridge. | some | any | many | Aussage: some
? I don't have ___ money. | any | some | no | Verneinung: any
? Would you like ___ tea? | some | any | a | Ein Angebot: some
? Are there ___ shops near here? | any | much | a | Frage: any
? I bought ___ apples. | some | any | much | Aussage: some
? She doesn't know ___ in this town. | anybody | somebody | nobody | Verneinung: anybody
! Wir haben kein Brot. | We {don't have/do not have/haven't got} any bread.
! Möchtest du etwas Wasser? | {Would you like/Do you want} some water?
## Artikel und Nomen | there is, there are | Es gibt
„Es gibt“ heißt <b>there is</b> (Einzahl) oder <b>there are</b> (Mehrzahl). Vergangenheit: there was, there were.
= There is a bank on the corner. | An der Ecke gibt es eine Bank.
= Are there any questions? | Gibt es Fragen?
? ___ a supermarket near here. | There is | There are | It gives | Einzahl: there is
? ___ many people on the beach. | There are | There is | It gives | Mehrzahl: there are
? ___ a toilet here? | Is there | Are there | Gives it | In der Frage wird umgestellt.
? There ___ any eggs left. | aren't | isn't | don't | Eggs ist Mehrzahl.
? There ___ a storm last night. | was | were | is | Last night verlangt die Vergangenheit.
? How many rooms ___ in the house? | are there | is there | there are | Frage in der Mehrzahl: are there
! Gibt es hier eine Bank? | Is there a bank {here/near here/around here/nearby}?
! Es gibt viele Restaurants. | There are {many/a lot of/lots of} restaurants.
## Pronomen | ich, mich, mein | I, me, my, mine
Wer? <b>I, you, he, she, it, we, they</b>. Wen oder wem? <b>me, you, him, her, it, us, them</b>.
Wessen? <b>my, your, his, her, its, our, their</b>.
= She knows him. | Sie kennt ihn.
= This is our house. | Das ist unser Haus.
? Can you help ___ ? | me | I | my | Wem? me
? ___ is my best friend. | She | Her | Hers | Wer? she
? I called ___ yesterday. | him | he | his | Wen? him
? They sold ___ car. | their | they | them | Wessen? their
? Come with ___ ! | us | we | our | Nach with steht us.
? What is ___ name? | your | you | yours | Wessen? your
! Kannst du mir helfen? | {Can/Could} you help me?
! Das ist mein Bruder. | {This/That/He} is my brother.
## Pronomen | Wem gehört das? | mine, yours und das 's
<b>mine, yours, his, hers, ours, theirs</b> stehen allein: This is mine (Das ist meins).
Bei Namen und Personen kommt <b>'s</b> dazu: Anna's car. Endet die Mehrzahl auf s, nur ein Strich: my parents' house.
= Is this yours? | Ist das deins?
= my mother's birthday | der Geburtstag meiner Mutter
? This bag is ___ . | mine | my | me | Es steht allein: mine
? Is this ___ coat? | your | yours | you | Vor dem Nomen steht your.
? That is ___ car. | Peter's | Peters | of Peter | Mit 's
? The house is ___ . | ours | our | us | Es steht allein: ours
? ___ is this umbrella? | Whose | Who's | Who | Wessen? Whose
? My book is red. ___ is blue. | Hers | Her | She | Es steht allein: hers
! Das ist das Auto meiner Schwester. | {This/That/It} is my sister's car.
! Ist das deins? | Is {this/that/it} yours?
## Pronomen | myself, yourself | Rückbezügliche Fürwörter
<b>myself, yourself, himself, herself, itself, ourselves, yourselves, themselves</b>.
Viele deutsche Verben mit „sich“ brauchen im Englischen nichts davon: I remember (ich erinnere mich), I feel good (ich fühle mich gut).
= I hurt myself. | Ich habe mich verletzt.
= Help yourself! | Bedien dich!
? I cut ___ with a knife. | myself | me | mine | ich mich: myself
? She looked at ___ in the mirror. | herself | her self | hers | sie sich: herself
? I don't ___ his name. | remember | remember me | remember myself | Sich erinnern heißt nur remember.
? They did it ___ . | themselves | theirselves | them | they – themselves
? How do you ___ ? | feel | feel you | feel yourself | Sich fühlen heißt nur feel.
? We enjoyed ___ at the party. | ourselves | us | ourself | we – ourselves
! Ich erinnere mich nicht. | I {don't/can't/cannot/do not} remember.
! Ich fühle mich gut. | I feel {good/fine/well/great}.
## Pronomen | who, which, that | Relativsätze
<b>who</b> für Menschen, <b>which</b> für Dinge, <b>that</b> geht meistens für beides. <b>where</b> steht für Orte.
= The woman who lives here is a doctor. | Die Frau, die hier wohnt, ist Ärztin.
= the book that I am reading | das Buch, das ich lese
? The man ___ lives next door is nice. | who | which | what | Bei Menschen: who
? This is the train ___ goes to London. | that | who | what | Bei Dingen: that oder which
? This is the house ___ I was born. | where | who | which | Bei Orten: where
? Everything ___ he said was true. | that | what | who | Nach everything steht that.
? The people ___ we met were friendly. | who | which | what | Bei Menschen: who
? The phone ___ I bought is broken. | which | who | what | Bei Dingen: which oder that
! Das ist der Mann, der mir geholfen hat. | {This/That/He} is the man {who/that} helped me.
! Das ist das Buch, das ich lese. | {This/That} is the book [{that/which}] I {am reading/read}.
## Verben | Das Verb be | am, are, is
<b>I am, you are, he / she / it is, we are, they are</b>. Kurz: I'm, you're, he's, we're, they're.
Alter und Hunger gehen mit be: I am 60 (years old), I am hungry.
= I'm hungry. | Ich habe Hunger.
= They aren't here. | Sie sind nicht da.
? I ___ from Germany. | am | is | are | I am
? They ___ very nice. | are | is | am | they are
? My mother ___ sixty years old. | is | has | are | Beim Alter steht be, nicht have.
? I ___ hungry. | am | have | is | Hunger haben: be hungry
? ___ you ready? | Are | Is | Do | you are, in der Frage: Are you
? He ___ at home, he's at work. | isn't | aren't | not | he is not = isn't
! Ich habe Hunger. | I am hungry.
! Wie alt bist du? | How old are you?
## Verben | have und have got | Haben und besitzen
<b>have</b>, bei he, she, it <b>has</b>. In Großbritannien hört man oft <b>have got</b>, mit gleicher Bedeutung.
Verneint: I don't have oder I haven't got.
= She has two brothers. | Sie hat zwei Brüder.
= Have you got a pen? | Hast du einen Stift?
? She ___ a big garden. | has | have | is | she has
? We ___ two cats. | have | has | are | we have
? Do you ___ a pen? | have | has | got | Nach do steht have.
? He ___ have a car. | doesn't | hasn't | isn't | Verneinung mit doesn't
? ___ you got a minute? | Have | Do | Are | Mit got fragt man: Have you got
? I ___ a headache. | have | am | has | Kopfschmerzen haben: have a headache
! Hast du Geschwister? | {Do you have/Have you got} [any] {siblings/brothers or sisters/brothers and sisters}?
! Sie hat einen Hund. | She {has/has got/'s got} a dog.
## Verben | can, could, be able to | Können
<b>can</b> für Fähigkeit und Erlaubnis, <b>could</b> für die Vergangenheit und höfliche Bitten.
Danach steht das Verb ohne to. In anderen Zeiten nimmt man <b>be able to</b>.
= I can swim. | Ich kann schwimmen.
= Could you help me, please? | Könnten Sie mir bitte helfen?
? She can ___ very well. | sing | sings | to sing | Nach can steht die Grundform ohne to.
? ___ you repeat that, please? | Could | Do | Are | Eine höfliche Bitte: Could you
? I ___ swim when I was five. | could | can | can to | Vergangenheit: could
? He ___ drive, he is only ten. | can't | doesn't can | not can | Verneint: can't
? I will be ___ to come tomorrow. | able | can | could | Mit will steht be able to.
? Can I ___ you something? | ask | to ask | asking | Nach can I steht die Grundform.
! Ich kann nicht schwimmen. | I {can't/cannot/can not} swim.
! Könnten Sie das bitte wiederholen? | {Could/Can/Would} you [please] {repeat that/repeat it/repeat this/say that again/repeat} [please]?
## Verben | must, have to, mustn't | Müssen und nicht dürfen
Müssen heißt <b>have to</b> oder <b>must</b>. Vorsicht Falle: <b>mustn't</b> heißt „nicht dürfen“!
„Nicht müssen“ heißt <b>don't have to</b>.
= I have to go now. | Ich muss jetzt gehen.
= You mustn't smoke here. | Du darfst hier nicht rauchen.
= You don't have to come. | Du musst nicht kommen.
? She ___ work on Saturday. | has to | have to | must to | she has to
? You ___ smoke in here. It's forbidden. | mustn't | don't have to | not must | Nicht dürfen: mustn't
? It's free. You ___ pay. | don't have to | mustn't | haven't to | Nicht müssen: don't have to
? We ___ to leave early yesterday. | had | must | have | Vergangenheit: had to
? I must ___ the doctor. | call | to call | calling | Nach must steht kein to.
? Do I ___ to show my passport? | have | must | has | Do I have to …?
! Ich muss jetzt gehen. | {I {have to/must/need to/'ve got to/have got to} {go/leave} now/Now I {have to/must/need to} {go/leave}}.
! Du musst nicht kommen. | You {don't have to/do not have to/don't need to/needn't} come.
## Verben | should und may | Sollen und dürfen
<b>should</b> ist ein Rat: You should rest. <b>may</b> ist eine höfliche Erlaubnis oder heißt „vielleicht“.
Danach steht die Grundform ohne to.
= You should see a doctor. | Du solltest zum Arzt gehen.
= May I come in? | Darf ich hereinkommen?
? You ___ drink more water. | should | should to | are should | Ein Rat: should
? You shouldn't ___ so much. | smoke | to smoke | smoking | Nach shouldn't steht die Grundform.
? ___ I open the window? | May | Do | Am | Höflich um Erlaubnis fragen: May I
? It ___ rain later. Take an umbrella. | might | mights | is might | Vielleicht: might oder may
? What ___ I do? | should | shall to | am | Was soll ich tun? What should I do?
? He should ___ his mother. | call | calls | to call | Nach should steht kein -s.
! Du solltest zum Arzt gehen. | You should {go to the doctor/see a doctor/go to a doctor/go to the doctor's/see the doctor}.
! Darf ich das Fenster öffnen? | {May/Can/Could} I open the window?
## Verben | would like | Höfliche Wünsche
<b>I'd like</b> (I would like) heißt „ich hätte gern“ oder „ich möchte“. Das klingt viel freundlicher als I want.
Mit Verb steht <b>to</b> dabei: I'd like to pay.
= I'd like a coffee, please. | Ich hätte gern einen Kaffee.
= Would you like to dance? | Möchtest du tanzen?
? I'd like ___ a table. | to book | book | booking | would like to + Grundform
? ___ you like some cake? | Would | Do | Are | Ein Angebot: Would you like
? I ___ like the soup, please. | would | am | do would | Ich hätte gern: I would like
? What would you like ___ ? | to drink | drink | drinking | would like to + Grundform
? She'd like ___ glass of water. | a | to | an | Mit Nomen steht kein to.
? We'd like ___ now, please. | to pay | pay | paying | would like to + Grundform
! Ich hätte gern ein Glas Wasser. | {I would like/I'd like/I'd love/Can I have/Could I have} a glass of water.
! Möchtest du tanzen? | {Would you like/Do you want} to dance?
## Verben | to oder -ing? | want to go, enjoy going
Nach <b>want, need, hope, decide, plan, learn</b> steht <b>to</b> + Verb. Nach <b>enjoy, finish, stop, mind</b> und nach Präpositionen steht <b>-ing</b>.
Like und love gehen mit beidem.
= I want to sleep. | Ich will schlafen.
= I enjoy cooking. | Ich koche gern.
? I want ___ home. | to go | going | go | want to
? She enjoys ___ . | reading | to read | read | enjoy + -ing
? He finished ___ at six. | working | to work | work | finish + -ing
? We decided ___ at home. | to stay | staying | stay | decide to
? Thank you for ___ me. | helping | to help | help | Nach for steht -ing.
? I need ___ to you. | to talk | talking | talk | need to
! Ich will nach Hause gehen. | I want to go home.
! Danke, dass du mir hilfst. | {Thank you/Thanks} for helping me.
## Verben | used to | Früher war das so
<b>used to + Grundform</b> heißt „früher immer“. Etwas anderes ist <b>be used to + -ing</b>: an etwas gewöhnt sein.
= I used to smoke. | Früher habe ich geraucht.
= I'm used to getting up early. | Ich bin es gewohnt, früh aufzustehen.
? I ___ to live in Hamburg, but now I live here. | used | use | was used | Früher: used to
? She used to ___ the piano. | play | played | playing | used to + Grundform
? He is used to ___ early. | getting up | get up | got up | be used to + -ing
? Did you ___ to have a dog? | use | used | using | Nach did steht use.
? There ___ be a cinema here. | used to | use to | was used to | Früher gab es hier …
? They ___ used to the noise. | are | have | do | gewöhnt sein: be used to
! Früher habe ich in Berlin gewohnt. | {I used to live in Berlin/In the past I lived in Berlin}.
! Früher hatte sie lange Haare. | She used to have long hair.
## Verben | Das Passiv | It is made in Germany
<b>be + dritte Form</b>. Wichtig ist, was passiert, nicht wer es tut. „Von“ heißt hier <b>by</b>.
= This car is made in Germany. | Dieses Auto wird in Deutschland hergestellt.
= The house was built in 1900. | Das Haus wurde 1900 gebaut.
? English ___ here. | is spoken | speaks | is speaking | is + dritte Form
? The bridge ___ in 1950. | was built | built | is building | Vergangenheit: was + dritte Form
? The book was written ___ a woman. | by | from | of | Von heißt im Passiv by.
? My bag was ___ ! | stolen | stole | steal | steal – stole – stolen
? Breakfast ___ from seven to ten. | is served | serves | is serving | Wird serviert: is served
? The rooms are ___ every day. | cleaned | cleaning | clean up | are + dritte Form
! Meine Tasche wurde gestohlen. | My {bag/handbag/purse} {was/has been/got} stolen.
! Das Haus wurde 1950 gebaut. | The house was built in {1950/nineteen fifty}.
## Satzbau | Die Reihenfolge im Satz | Wer, tut, was, wo, wann
Im Englischen gilt fast immer: <b>Person – Verb – Objekt – Ort – Zeit</b>.
Auch wenn die Zeit vorne steht, kommt danach die Person: Today <b>I work</b>, nicht „Today work I“.
= I drink coffee at home in the morning. | Ich trinke morgens zu Hause Kaffee.
= Yesterday we went to the zoo. | Gestern gingen wir in den Zoo.
? Tomorrow ___ to Paris. | we are flying | are we flying | fly we | Erst die Person, dann das Verb.
? I ___ every morning. | drink tea | tea drink | drink every tea | Erst das Verb, dann das Objekt.
? She goes ___ . | to work every day | every day to work | work every day to | Ort vor Zeit
? I know that he ___ . | is ill | ill is | it ill is | Auch im Nebensatz bleibt die Reihenfolge.
? He speaks ___ . | English very well | very well English | well very English | Das Objekt folgt direkt auf das Verb.
? Yesterday ___ a letter. | I wrote | wrote I | I a wrote | Erst die Person, dann das Verb.
! Heute arbeite ich nicht. | {Today {I am not working/I don't work/I do not work}/{I am not working/I don't work/I do not work} today}.
! Sie spricht sehr gut Englisch. | She speaks {English very well/very good English/really good English}.
## Satzbau | Fragewörter | who, what, where, when, why, how
<b>who</b> = wer, <b>what</b> = was, <b>where</b> = wo, <b>when</b> = wann, <b>why</b> = warum, <b>how</b> = wie, <b>which</b> = welche.
Verwechslungsgefahr: who heißt wer, where heißt wo!
= Where do you live? | Wo wohnst du?
= Who is that? | Wer ist das?
? ___ is the station? | Where | Who | When | Wo? Where
? ___ is that woman? | Who | Where | How | Wer? Who
? ___ does the film start? At eight. | When | Where | Who | Wann? When
? ___ are you late? Because I missed the bus. | Why | How | Who | Warum? Why
? ___ do you get to work? By bike. | How | What | Which | Wie? How
? ___ of these two coats do you like? | Which | Who | How | Welcher? Which
! Wo ist der Bahnhof? | Where is the {train station/station/railway station}?
! Warum lernst du Englisch? | Why {are you learning/do you learn/are you studying/do you study} English?
## Satzbau | always, often, never | Wo steht „immer“?
Diese Wörter stehen <b>vor dem Hauptverb</b>, aber <b>nach am, is, are</b>.
always – immer, usually – meistens, often – oft, sometimes – manchmal, rarely – selten, never – nie
= I always drink tea. | Ich trinke immer Tee.
= He is never late. | Er kommt nie zu spät.
? She ___ late. | is always | always is | be always | Nach is
? I ___ breakfast. | never eat | eat never | don't never eat | Vor dem Hauptverb
? We ___ to the cinema. | often go | go often | are often go | Vor dem Hauptverb
? They ___ very friendly. | are usually | usually are | are usual | Nach are
? He ___ his keys. | always forgets | forgets always | always forget | Vor dem Hauptverb, und he mit -s
? I have ___ been to Spain. | never | ever | not never | Noch nie: never, nach have
! Ich trinke nie Kaffee. | I never drink coffee.
! Er ist immer müde. | He is always tired.
## Satzbau | because, but, so, although | Sätze verbinden
<b>because</b> = weil, <b>but</b> = aber, <b>so</b> = also, deshalb, <b>although</b> = obwohl, <b>when</b> = als oder wenn, <b>if</b> = falls, wenn.
= I stayed at home because I was ill. | Ich blieb zu Hause, weil ich krank war.
= I was tired, so I went to bed. | Ich war müde, deshalb ging ich ins Bett.
? I'm happy ___ the sun is shining. | because | but | although | weil: because
? It's small ___ very nice. | but | because | so | aber: but
? It was cold, ___ I put on a coat. | so | because | although | deshalb: so
? ___ it was raining, we went for a walk. | Although | Because of | So | obwohl: although
? ___ I was a child, I lived in a village. | When | If | Then | als: when
? I'll call you ___ I need help. | if | although | that | falls: if
! Ich bin müde, weil ich viel gearbeitet habe. | I am tired because I {worked/have worked/have been working} {a lot/hard/so much/very hard}.
! Es ist teuer, aber gut. | It is expensive[,] but [it is] good.
## Satzbau | Wenn-Sätze | If it rains, I will stay
Möglich: <b>if + Gegenwart, will</b>. Nur gedacht: <b>if + Vergangenheit, would</b>.
Im if-Teil steht nie will oder would.
= If it rains, I will stay at home. | Wenn es regnet, bleibe ich zu Hause.
= If I had time, I would come. | Wenn ich Zeit hätte, würde ich kommen.
? If it ___ , we will stay at home. | rains | will rain | rained | Im if-Teil steht die Gegenwart.
? If I had more money, I ___ a house. | would buy | will buy | bought | Nur gedacht: would
? If you ___ hungry, we will eat. | are | will be | would be | Im if-Teil steht die Gegenwart.
? If I ___ you, I would go. | were | am | would be | An deiner Stelle: If I were you
? I will call you if I ___ late. | am | will be | would be | Im if-Teil steht die Gegenwart.
? What would you do if you ___ the lottery? | won | win | would win | Nur gedacht: Vergangenheit
! Wenn es regnet, bleibe ich zu Hause. | {If it rains[,] I {will stay/'m going to stay/stay} [+at] home/I {will stay/'m going to stay/stay} [+at] home if it rains}.
! Wenn ich Zeit hätte, würde ich kommen. | {If I had time[,] I would come/I would come if I had time}.
## Satzbau | Aufforderungen und Bitten | Come in! Don't worry!
Die Aufforderung ist einfach die Grundform: <b>Come in!</b> Verneint: <b>Don't</b> + Grundform. Vorschlag: <b>Let's</b> + Grundform.
Mit please oder could you klingt es höflich.
= Sit down, please. | Setz dich bitte.
= Let's go! | Gehen wir!
? ___ in, please! | Come | Comes | Coming | Grundform: Come in!
? ___ worry! | Don't | Not | Doesn't | Verneint: Don't
? ___ go to the beach! | Let's | Lets to | We let | Vorschlag: Let's
? Please ___ quiet. | be | are | being | Grundform von are: be
? ___ touch that, it's hot! | Don't | No | Not to | Verneint: Don't
? Let's ___ a break. | take | to take | taking | Let's + Grundform
! Mach dir keine Sorgen! | {Don't worry/Do not worry} [about it]!
! Lass uns nach Hause gehen. | {Let's go home/Let us go home}.
## Kleine Wörter | in, on, at bei der Zeit | Am Montag, im Mai, um acht
<b>at</b> bei Uhrzeiten (at eight), <b>on</b> bei Tagen und Daten (on Monday), <b>in</b> bei Monaten, Jahren und Tageszeiten (in May, in 2020, in the morning).
Ausnahme: <b>at night</b>.
= The film starts at eight. | Der Film beginnt um acht.
= My birthday is in May. | Ich habe im Mai Geburtstag.
? We meet ___ Monday. | on | in | at | Bei Tagen: on
? I get up ___ seven o'clock. | at | on | in | Bei Uhrzeiten: at
? My birthday is ___ June. | in | on | at | Bei Monaten: in
? I drink coffee ___ the morning. | in | on | at | Bei Tageszeiten: in the morning
? He was born ___ 1960. | in | on | at | Bei Jahren: in
? I can't sleep ___ night. | at | in | on | Ausnahme: at night
! Wir treffen uns am Montag um acht. | {We {meet/are meeting/will meet} on Monday at eight/We {meet/are meeting/will meet} at eight on Monday} [o'clock].
! Ich habe im Mai Geburtstag. | My birthday is in May.
## Kleine Wörter | in, on, at beim Ort | Im Haus, auf dem Tisch, am Bahnhof
<b>in</b> = innen drin (in the box), <b>on</b> = auf einer Fläche (on the table, on the wall), <b>at</b> = an einem Punkt (at the station, at home).
= The keys are on the table. | Die Schlüssel sind auf dem Tisch.
= She is at the airport. | Sie ist am Flughafen.
? The milk is ___ the fridge. | in | on | at | Innen drin: in
? The picture is ___ the wall. | on | in | at | An der Fläche: on
? I'm ___ home. | at | in | on | Zu Hause: at home
? We live ___ Germany. | in | on | at | Bei Ländern und Städten: in
? The book is ___ the table. | on | in | at | Auf der Fläche: on
? Someone is ___ the door. | at | on | to | An der Tür: at the door
! Die Schlüssel sind auf dem Tisch. | The keys are on the table.
! Ich bin zu Hause. | I am [+at] home.
## Kleine Wörter | to, from, with, without | Woher und wohin
<b>to</b> = nach, zu; <b>from</b> = von, aus; <b>with</b> = mit; <b>without</b> = ohne; <b>into</b> = hinein; <b>through</b> = durch; <b>by</b> = mit einem Verkehrsmittel.
Bei home steht kein to: I go home.
= I'm from Germany. | Ich komme aus Deutschland.
= tea without sugar | Tee ohne Zucker
? We are flying ___ Spain. | to | after | in | Nach (Ort): to. After heißt danach.
? Where are you ___ ? | from | of | out | Woher: where … from
? I take my coffee ___ milk. | with | by | through | mit: with
? She goes to work ___ train. | by | with | on | Verkehrsmittel: by
? He goes ___ at five. | home | to home | at home | Nach Hause: go home
? I can't read ___ my glasses. | without | with no | outside | ohne: without
! Ich komme aus Deutschland. | I {am/come} from Germany.
! Tee ohne Zucker, bitte. | {Tea without sugar/A tea without sugar/Tea with no sugar}.
## Kleine Wörter | after, before, until, by | Vor, nach, bis
<b>before</b> = vorher, <b>after</b> = nachher, <b>ago</b> = vor (rückblickend), <b>until</b> = die ganze Zeit bis, <b>by</b> = spätestens bis, <b>during</b> = während (mit Nomen), <b>while</b> = während (mit Satz).
= two years ago | vor zwei Jahren
= I'm here until Friday. | Ich bin bis Freitag hier.
? I met him two years ___ . | ago | before | for | Vor zwei Jahren: two years ago
? Wash your hands ___ dinner. | before | ago | for | Vor dem Essen: before
? The shop is open ___ six. | until | by | since | Durchgehend bis: until
? Please finish it ___ Friday at the latest. | by | until | since | Spätestens bis: by
? He fell asleep ___ the film. | during | while | when | Vor einem Nomen: during
? ___ lunch we went for a walk. | After | While | Until | Danach: after
! Ich bin bis Freitag hier. | I am here {until/till} Friday.
! Vor zwei Jahren war ich in London. | {{Two years ago/2 years ago} I was in London/I was in London two years ago}.
## Vergleichen | größer, am größten | big, bigger, the biggest
Kurze Wörter: <b>-er, the -est</b>. Lange Wörter: <b>more, the most</b>. Unregelmäßig: good – better – the best, bad – worse – the worst.
„Als“ heißt beim Vergleichen <b>than</b>, „so … wie“ heißt <b>as … as</b>.
= She is older than me. | Sie ist älter als ich.
= as big as | so groß wie
? My brother is ___ than me. | taller | more tall | tallest | Kurzes Wort: -er
? This is the ___ hotel in town. | best | goodest | better | good – better – the best
? English is ___ than Chinese. | easier | easyer | more easy as | Aus easy wird easier.
? This bag is ___ than that one. | more expensive | expensiver | most expensive | Langes Wort: more
? He is older ___ his wife. | than | as | then | als: than
? Today is as cold ___ yesterday. | as | than | like | so … wie: as … as
! Mein Bruder ist älter als ich. | My brother is older than {me/I am/I}.
! Das ist das beste Restaurant. | {This/That/It} is the best restaurant.
## Vergleichen | good oder well? | Eigenschaft oder Art und Weise
Beim Nomen steht das <b>Adjektiv</b>: a slow car. Beim Verb steht das <b>Adverb</b> mit <b>-ly</b>: He drives slowly.
Ausnahmen: good – <b>well</b>, fast – <b>fast</b>, hard – <b>hard</b>. Nach be, look, feel, taste steht das Adjektiv.
= She sings well. | Sie singt gut.
= The soup tastes good. | Die Suppe schmeckt gut.
? He drives very ___ . | carefully | careful | carefull | Wie fährt er? Adverb: carefully
? She is a ___ driver. | careful | carefully | care | Wie ist sie? Adjektiv: careful
? You speak English very ___ . | well | good | goodly | good – well
? The cake tastes ___ . | good | goodly | bestly | Nach taste steht das Adjektiv.
? Please speak ___ . | slowly | slow down | slowness | Wie sprechen? slowly
? He works very ___ . | hard | hardly | harder than | Hardly heißt kaum!
! Bitte sprechen Sie langsam. | [Please] {speak/talk} {slowly/more slowly/slower} [please].
! Du sprichst sehr gut Englisch. | You speak {English very well/very good English/really good English}.
## Vergleichen | too und enough | Zu viel und genug
<b>too</b> = zu: too hot. <b>enough</b> steht <b>nach</b> dem Adjektiv (old enough), aber <b>vor</b> dem Nomen (enough money).
Am Satzende heißt too „auch“. „Auch nicht“ heißt <b>either</b>.
= It's too expensive. | Es ist zu teuer.
= I'm not tall enough. | Ich bin nicht groß genug.
? This coffee is ___ hot. | too | enough | to | zu heiß: too hot
? He isn't ___ to drive. | old enough | enough old | too enough old | Enough steht nach dem Adjektiv.
? We have ___ time. | enough | too | time enough of | Enough steht vor dem Nomen.
? I like tea. My husband likes it ___ . | too | either | neither | auch: too
? I don't like fish. I don't like meat ___ . | either | too | also | auch nicht: either
? There are too ___ cars. | many | much | lot | Cars kann man zählen: too many
! Das ist zu teuer. | {This/That/It} is too expensive.
! Wir haben genug Zeit. | We have {enough/got enough} time.
`;
