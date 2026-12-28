/* Ruokien ravintoarvot 100 grammassa: tunnus|nimi|kcal|proteiini|hiilihydraatti|rasva|mitat grammoina.
   Lähde: Terveyden ja hyvinvoinnin laitos, Fineli, elintarvikkeiden koostumustietokanta, versio 18, CC BY 4.0.
   Muokattu: energia muutettu kilokaloreiksi, arvot pyöristetty ja osa riveistä jätetty pois. */
const FOODS=`1|Sokeri|406|0|99.9|0|k3 s2 i4 d85 a4 r12 t4 p2 A8
2|Fruktoosi, hedelmäsokeri|405|0|99.8|0|d85 a4 r12 t4 p2 A8
3|Siirappi|301|0.1|74.1|0|d140 a15 r20 t6.5 p5 A30
4|Hunaja|330|0.5|80.8|0|d140 a15 r20 t6.5 p5 A30
5|Makeinen, karamelli|356|0.5|87|0|k3 s2 i7.5 d45 a80 p30 A140
6|Suklaa, keskiarvo|521|10.1|53.9|28.9|k170 s100 i300 a100 p40 A200
7|Suklaakonvehti, marmeladitäyte|423|5.2|69.6|13.4|k8 a30 p15 A100
8|Lakritsi|262|4.4|58.6|0.4|k4 a40 p15 A80
9|Makeinen, marmeladimakeinen|311|0.1|75|0.1|i30 a80 p30 A140
10|Marsipaani, mantelimassa|487|12.9|47.6|26.9|a20 r20 p10 A65
11|Makeinen, toffee|418|1.9|74.3|12.3|k5 a80 p30 A140
12|Makeinen, salmiakkipastilli|296|0.1|63|0.2|k0.5 a80 p30 A140
14|Suklaapatukka suklainen, keskiarvo|510|7.1|56|28|k45 s20 i60 a40 p20 A80
20|Kaakaojauhe, ei lisättyä sokeria|370|18.5|11|21.7|d40 a20 r6 t3 p12 A30
21|Kaakaojauhe, sokeroitu|400|6.4|77.4|6.5|d40 a20 r6 t3 p12 A30
24|Sorbitoli|239|0|0|0|a2 p1 A3
25|Liivate|349|85.6|0|0.1|a15 r9 t3 p5 A30
26|Hiiva, tuore|75|13.1|1.1|0.4|k50 a15 p5 A30
27|Jauho, maissitärkkelys|356|0.3|86|0.6|d55 a15 r7 p5 A30
28|Sinappi|131|4.4|14.1|6|d110 a10 r16 t5 p5 A30
29|Lihaliemi, laimennettu|19|0|3|0.6|d100 a300 r15 t5 p200 A400
30|Ruokasuola, jodioitu|3|0.6|0|0|d125 a2 r20 t6.5 p1 A3
31|Maustekastike, soijakastike|60|5.2|9.5|0.1|d120 a15 r18 t6 p5 A30
32|Suklaa, tumma|521|4.9|53.3|31|k100 s45 i200 a30 p15 A100
33|Suklaa, maitosuklaa|540|10.1|50|33|k100 s45 i200 a30 p15 A100
34|Halva seesamsiemenvalmiste|391|12.4|30.6|22.5|d100 a20 r15 p10 A30
35|Makeinen, sokeriton|194|0|0|0|k3 s2 i7.5 a80 p30 A140
36|Mineraalisuola, keskiarvo|1|0.3|0|0|d125 a2 r20 t6.5 p1 A3
37|Suklaa, sokeriton, keinotekoisesti makeutettu|470|2.3|1.7|37|k100 s45 a30 p15 A100
38|Lihaliemijauhe/tiiviste|298|11|16.5|21|d75 a15 r11 t3.5 p5 A30
39|Makeutusaine, aspartaami, jauhe|406|3|97|0|a0.3 t0.5 p0.1 A0.5
40|Välipalapatukka, kuituinen|421|7|54.6|18|k30 a60 p30 A120
43|Ruismallas|407|11.7|77|2.2|a15 p5 A30
44|Suklaapatukka täytesuklaa, keskiarvo|509|8|60|26|k45 s20 i60 a40 p20 A80
62|Ksylitolipastilli|242|1.1|0|0.8|k2.5 a2 p1 A5
63|Suklaapatukka vähärasvainen|423|5.5|69.1|13|k45 s20 i60 a40 p20 A80
65|Ksylitolipurukumi|185|0|0|0|k1 a2 p1 A5
66|Purukumi|381|0|92.7|0|k3 a2 p1 A5
68|Ohratärkkelys|338|0.3|81.6|0.2|d55 a25 r8 p15 A35
69|Hedelmäpastilli, arabikumipastilli|259|0|60.6|0.2|k1 a80 p30 A140
70|Makeutusaine sakariini|0|0|0|0|k0.1 a0.3 t0.5 p0.1 A0.5
73|Jogurttirusina/jogurttihedelmä, kuorrutettu kuivattu hedelmä|397|8.4|48|17|k3 a50 p20 A100
74|Leivinjauhe|176|5.2|37.8|0|a15 r15 t5 p5 A30
75|Kalaliemi, laimennettu|9|1.8|0|0.2|d100 a300 r15 t5 p200 A400
79|Ruokasuola, jodioimaton, vuorisuola|0|0|0|0|d125 a2 r20 t6.5 p1 A3
100|Jauho, ruisjauho, kokojyväjauho|324|9.6|59.4|1.9|d55 a25 r8 p15 A35
103|Ruishiutale|291|8.8|52|2|d30 a25 r4.5 p15 A35
110|Jauho, vehnäjauho, puolikarkea|368|11.6|74|1.6|d65 a25 r10 p15 A35
111|Jauho, grahamjauho|344|12.9|61.7|2.5|d55 a25 r9 t3 p15 A35
112|Mannasuurimo|316|10.2|63.6|1.1|d100 a25 r15 p15 A35
113|Mannasuurimo, tumma|303|10.2|59.4|1.1|d100 a25 r15 p15 A35
114|Vehnähiutale|326|10.6|58.7|2.2|d30 a25 r4.5 p15 A35
115|Vehnänalkio|360|29.4|31|10|d25 a25 r5 t2 p15 A35
116|Lese, vehnälese|241|14.8|16.9|4.6|d20 a25 r3 p15 A35
117|Makaroni, pasta|327|10.2|66.4|1.1|k70 d55 r7.5 p55 A80
119|Makaroni, tumma|355|13.5|65.7|2.5|d55 a70 r7.5 p55 A80
120|Nuudeli, vehnänuudeli|347|10.2|66.4|3.3|a70 p55 A80
121|Pasta, spagetti, makaroni|330|10.2|66.4|1.4|d60 a70 p55 A80
123|Makaroni, tumma, keitetty, suolaton|107|4|19.7|0.8|d65 a175 r11 p135 A200
124|Jauho, hiivaleipävehnäjauho|363|13.1|68.6|2.4|d55 a25 r9 p15 A35
125|Jauho, jauhoseos, sämpyläjauho, vehnäjauho, ruisjauho, vehnärouhe|314|11.2|59.4|1.9|d55 a25 r9 p15 A35
126|Jauho, korppujauho|366|11.5|73.6|1.6|d50 a25 r7 p15 A35
133|Vohvelikuori, jäätelövohveli|424|7.4|78.8|7.4|k8.5 s3.5 i11 a8.5 p3.5 A17
142|Jauho, vehnäjauho, leipomoteollisuus, vastajauhettu|351|11.5|70|1.4|d70 a25 r10.5 t3.5 p15 A35
150|Jauho, ohrajauho|327|8.2|64.4|2|d55 a25 r8 p15 A35
151|Ohrasuurimo|322|8.2|63.1|2|d85 a25 r12.5 p15 A35
152|Ohrahiutale|330|8.2|64.5|2|d35 a25 r5 p15 A35
153|Kaurahiutale|382|13.6|60|7.2|d40 a25 r6 p15 A35
154|Jauho, jauhoseos, talkkunajauho, sisältää ohraa|325|8.2|57.6|4.3|d70 a25 r11 p15 A35
156|Riisi puuroutuva|342|6.1|75.6|0.7|d85 a70 r12.5 p50 A100
158|Täysjyväriisi|362|7.9|71.3|2.9|d85 a70 r12.5 p50 A100
160|Jauho, hirssisuurimo tai -jauho|357|11.2|68.8|2.9|d80 a25 r12 p15 A35
161|Jauho, tattarisuurimo tai -jauho|323|11.9|60.5|2|d75 a25 r11 p15 A35
162|Jauho, perunajauho tai -suurimo, perunatärkkelys|335|0.1|81.6|0.1|d60 a25 r9.5 p15 A35
163|Muro, maissihiutale, corn flakes|377|7.7|82.1|0.8|d13 a30 p25 A35
167|Maissi, jyvä, kuivattu|354|12.7|55.4|6.8|a25 p15 A35
168|Kalja- / mämmimallas|306|8.2|56.8|1.6|a15 p5 A30
170|Lese, kauralese|376|16.2|52.2|7.3|d60 a25 r9 p15 A35
172|Pasta, pinaattispagetti, sisältää kananmunaa|357|13.5|67.1|2.7|a70 p55 A80
173|Kauramakaroni, sisältää vehnää ja kauraa|361|13|65.1|3.7|d55 a70 r7.5 p55 A80
175|Rouhe, vehnärouhe kokojyvästä|296|10.6|52.9|2.5|d70 a25 p15 A35
176|Rouhe, ruisrouhe|328|9.6|57.1|2.5|a25 p15 A35
177|Riisi, luonnonriisi riisi-villiriisiseos, keitetty, suolaton|134|2.4|28.5|1.2|a110 p70 A150
182|Jauho, riisijauho, riisihiutale|368|7.7|79.3|1.4|d55 a25 r8 p15 A35
183|Jauho, täysjyväriisijauho|335|6.1|71.3|2.9|a25 p15 A35
184|Maissilastu, tacokuori|477|7.6|60|22.6|k10 a50 p20 A100
185|Jauho, jauhoseos, gluteeniton, vehnätärkkelystä|345|5.5|76.2|1.2|d60 a25 p15 A35
186|Pasta, spagetti, pinaattispagetti, keitetty, suolaton|107|4.1|20.1|0.8|d80 a175 p135 A200
187|Makaroni, keitetty, öljyä, suolaton|101|3|19.6|0.8|d65 a175 r11 p135 A200
188|Pasta, spagetti, keitetty, öljyä, suolaton|102|3|19.6|0.9|d80 a175 r12 p135 A200
189|Jauho, jauhoseos, ruis-vehnä|324|10.6|66.7|1.7|d60 a25 r9 p15 A35
190|Kauramakaroni, keitetty, suolaton|108|3.9|19.5|1.1|d65 a175 r11 p135 A200
191|Kauramakaroni, keitetty, öljyä, suolaton|111|3.8|19.2|1.6|d65 a175 r11 p135 A200
202|Peruna, kuivattu|368|8.6|75|0.7|a40 p20 A60
203|Perunalastu|521|5.3|47.6|33|k2 s1 i3 d12 a50 p20 A100
204|Peruna, uusi|78|1.7|16.1|0.2|a180 p120 A240
205|Peruna, vanha, kuorittu|76|1.9|15.5|0.2|k60 a180 p120 A240
206|Perunasosejauhe, valmistamaton|380|5.7|73.5|4.3|d75 a35 r11 p20 A60
207|Ranskanperunavalmiste|247|4.2|42|6.3|a180 p125 A250
209|Perunahiutale|361|6.4|76.4|0.6|d30 a40 p20 A60
300|Porkkana|33|0.6|5.6|0.2|k65 s35 i100 a60 p40 A100
302|Porkkana, kuivattu|270|5.5|45.8|1.6|a15 p10 A30
303|Lanttu|29|1|4.6|0.3|a60 p30 A90
304|Nauris|27|1|4.2|0.3|k170 s80 i270 a60 p40 A100
305|Punajuuri|38|1|6.9|0.2|k80 a60 p40 A100
307|Etikkapunajuuri|36|1|6.7|0.2|k40 s30 i50 a60 p30 A90
308|Retiisi|18|1.4|1.9|0.1|k10 a60 p40 A100
309|Palsternakka|64|0.5|11.8|0.4|k150 s100 i200 a60 p40 A100
310|Maa-artisokka|46|0.5|8.2|0.2|k70 a60 p40 A100
311|Juuriselleri|33|1.2|4.6|0.4|k600 s200 i800 a60 p40 A100
312|Mustajuuri|63|0.5|10.5|0.4|k180 a60 p40 A100
313|Pakastekasvissekoitus, keittojuures, porkkana, lanttu, juuriselleri, purjo|34|1.1|5.4|0.2|d60 a80 p50 A110
320|Valkokaali, keräkaali|28|1.2|4.1|0.2|k1200 s800 i1500 d40 a60 p30 A90
321|Punakaali|26|1.6|3.5|0.2|d40 a60 p30 A90
322|Kukkakaali|24|1.8|2.2|0.3|k600 s400 i1000 d40 a100 p50 A150
324|Parsakaali, brokkoli|35|4.6|1.9|0.3|k350 s200 i600 a60 p40 A100
326|Lehtikaali|40|3.4|4.1|0.6|d50 a50 p20 A100
327|Ruusukaali|24|1.4|1.9|0.5|k15 d60 a60 p40 A100
329|Kyssäkaali, kaalirapi|25|0.5|4.2|0.2|k230 a60 p40 A100
330|Lehtisalaatti, ruukkusalaatti, lollo rosso|13|1.1|1|0.2|k100 s40 i150 a50 p20 A100
331|Jäävuorisalaatti, rapea keräsalaatti, amerikansalaatti|13|1.1|1|0.2|k500 d25 a50 p20 A100
333|Persilja|27|1.4|1.1|0.2|a2 r2 p0.5 A5
334|Nokkonen|43|5.9|1.3|0.7|d40 a50 p20 A100
335|Sipuli, keltasipuli|30|1.2|4.8|0.2|k55 s30 i200 d90 a60 p40 A100
336|Sipuli, kuivattu|272|10.5|35.1|1.6|a10 r9 t3 p5 A20
337|Purjosipuli|23|1.8|2.4|0.2|k200 s120 i280 a60 p40 A100
338|Raparperi|34|0.7|5.5|0.1|k165 d60 a60 p40 A100
339|Lehtiselleri, varsiselleri|13|1.1|1.1|0.2|k380 s335 i530 d50 a50 p20 A100
340|Parsa, säilötty|15|1.3|1.2|0.2|k7 d55 a30 p15 A60
342|Sieni tatti, hapero|28|1.8|2.9|0.5|a200 p100 A270
343|Sieni rouskut, suolattu|23|1.6|2.3|0.5|d80 a150 p80 A200
344|Etikkasienisäilyke|38|1.6|5.3|0.5|d60 a60 p30 A90
345|Herkkusieni|15|2.1|0.3|0.2|k15 s5 d30 a200 p100 A270
346|Kurkku|11|0.7|1.4|0.1|k400 s250 i600 d45 a60 p40 A100
347|Etikkakurkku, ei lisättyä sokeria|12|0.7|1.3|0.1|k100 s70 i200 a30 p15 A60
348|Maustekurkku, herkkukurkku, sokerisuolattu|20|0.7|3|0.1|k100 s70 i200 a30 p15 A60
350|Kurpitsa|16|0.8|2|0.1|k600 a60 p40 A100
351|Salaatti, kurpitsasalaatti, pikkelssi|77|0.7|17|0.2|d120 a25 r18 p10 A40
352|Tomaatti|23|0.6|3.5|0.3|k125 s75 i170 a60 p40 A100
353|Ketsuppi|91|1.2|19.2|0.4|d120 a20 r18 t5 p10 A50
354|Tomaattisose, tomaattipyree|56|4.5|8|0.5|d90 a15 p5 A30
355|Paprika, keskiarvo|29|0.9|4.3|0.4|k170 s120 i230 a60 p40 A100
356|Sekavihannes, porkkana, kukkakaali, herne, papu|28|2.3|2.9|0.2|d60 a80 p50 A110
358|Täysmehu, kasvistuoremehu|33|0.6|6.8|0.2|d100 a200 r15 p150 A300
359|Kiinankaali|18|1|2.2|0.3|k850 s300 i1000 d25 a50 p20 A100
360|Mangoldi|17|1.4|1.5|0.3|a50 p20 A100
362|Munakoiso|22|0.5|3.1|0.2|k400 s200 i500 d30 a60 p40 A100
363|Maissi, jyvät|135|2.8|25.6|1.4|a60 p40 A100
364|Vihanneskrassi|27|1.4|0.7|1.4|a50 p20 A100
367|Kantarelli|27|2|1.5|0.7|k40 s25 i60 d40 a200 p100 A270
368|Korvasieni|18|1.8|0.5|0.5|a215 p115 A285
369|Tilli, tuore|30|3.7|0.9|0.8|a2 r2.5 p0.5 A5
370|Herne, vihreä, tuore|75|5.6|9.5|0.8|d60 a45 p25 A65
371|Herne, vihreä, kuivattu|245|19.4|27.2|1.6|d85 a15 p5 A30
372|Papu, vihreä taitepapu, tuore|36|2.1|4.8|0.3|k15 d55 a45 r9 p25 A65
373|Papu, ruskea tai valkoinen, kuivattu, keskiarvo|305|22.2|39.5|1.5|d85 a37.5 p30 A45
375|Pähkinä, hasselpähkinä|644|14.1|3.4|61|k1 d65 a50 r10 p20 A100
376|Pähkinä, saksanpähkinä|664|15.2|3.2|65.2|d60 a50 r6 p20 A100
377|Kastanja|195|3.4|36.6|2.2|k15 a50 p20 A100
378|Pähkinä, maapähkinä|551|25.6|12.5|43|k0.7 d70 a50 r10 p20 A100
379|Manteli|602|24.1|6.6|51.2|d70 a50 r10 p20 A100
380|Jauho, soijajauho, rasvainen|466|34.5|23.5|23.5|d55 a15 p5 A30
381|Jauho, soijajauho, vähärasvainen|391|45.3|28.4|7.2|d55 a15 p5 A30
382|Kookoshiutale|661|8.1|6.4|64.5|d35 a5 r5 p2 A10
383|Pähkinä, suolapähkinä|552|25.6|12.7|43|d65 a50 r10 p20 A100
384|Itu, keskiarvo, sinimailanen, mungopapu|36|4|2.6|0.7|k0.4 d40 a20 r7 p7 A50
385|Seesaminsiemen, kuorineen|612|17.5|0.9|58|d60 a15 r8.5 t3 p5 A30
386|Paprika, punainen|28|0.9|4.5|0.3|k170 s120 i230 a60 p40 A100
387|Paprika, vihreä|21|0.9|2.5|0.3|k170 s120 i230 a60 p40 A100
388|Paprika, keltainen|30|0.9|5.1|0.2|k170 s120 i230 a60 p40 A100
389|Kesäkurpitsa, zucchini|18|0.6|2.5|0.4|k350 s200 i450 a60 p40 A100
390|Täysmehu, tomaattimehu|22|0.6|3.4|0.3|d100 a200 r15 p150 A300
391|Soijapapu, kuivattu|374|35.9|10.3|17.7|d85 a37.5 p30 A45
392|Ruohosipuli|23|1.4|1.7|0.6|d40 a2 r7 p0.5 A5
393|Valkosipuli|108|7.9|16.3|0.6|k3.5 a2 p0.5 A5
394|Salaatti, kurkkusalaatti, kurkkupikkelssi, kurkkurelissi|129|0.5|29.9|0.1|d120 a25 r18 p10 A40
395|Papu, valkoinen, keitetty|111|8.3|14|0.8|d70 a75 p60 A90
396|Pakastekasvissekoitus, herne-maissi-paprika|82|3.1|13.1|0.8|d60 a80 p50 A110
398|Tomaattimurska|30|0.6|5.3|0.2|d100 a80 r15 p40 A150
399|Linssi, vihreä/ruskea, kuivattu|312|24.4|45.7|1.1|d80 a60 p40 A85
401|Omena, kuivattu|275|0.9|60.2|0.3|d25 a30 p10 A60
408|Aprikoosi, sokeriliemessä|73|1|16|0.1|k20 d65 a110 p60 A180
409|Aprikoosi, kuivattu|221|5.2|43.4|0.5|k7 d50 a40 p20 A60
411|Persikka, sokeriliemessä|66|0.3|15.2|0.1|k45 d105 a110 p60 A180
412|Persikka, kuivattu|280|5.8|52.9|1|a40 p20 A60
417|Ananas, sokeriliemessä|74|0.5|16.6|0.1|d95 a110 p60 A180
423|Viinirypäle, keskiarvo, kivetön, vihreä/tumma|74|0.6|15.5|0.4|k7 d70 a160 p70 A300
427|Sekahedelmä, kuivattu|223|3.5|43.9|0.8|d65 a40 p20 A60
428|Rusina|292|2.8|60.1|0.5|k0.4 d60 a40 r9 t3 p20 A60
431|Oliivi, keskiarvo, punnittu kivineen, öljyssä, vihreä/musta|159|1.1|0|16|k5 d30 a20 p10 A50
432|Hedelmäsalaattisäilyke, sokeriliemessä|88|0.8|19.2|0.4|d70 a110 p60 A180
433|Täysmehu, omenatäysmehu, c-vitamiinia|46|0.2|10.7|0.1|d100 a200 r15 t5 p150 A300
434|Täysmehu, appelsiinitäysmehu, c-vitamiinia|46|0.6|10|0.1|d100 a200 r15 t5 p150 A300
435|Täysmehu, greippitäysmehu, c-vitamiinia|41|0.4|9|0.2|d100 a200 r15 t5 p150 A300
436|Täysmehu, c-vitamiinia, keskiarvo|45|0.2|10.2|0.1|d100 a200 r15 t5 p150 A300
437|Täysmehu, sitruunatäysmehu, laimennettu|14|0.2|1.6|0|d100 a200 r15 t5 p150 A300
438|Täysmehu, ananastäysmehu, c-vitamiinia|59|0.5|13.4|0.1|d100 a200 r15 t5 p150 A300
440|Puolukka|49|0.5|8.9|0.7|d60 a120 r12 p60 A180
441|Karpalo|33|0.4|3.5|0.7|d60 a120 r12 p60 A180
442|Mustikka, metsämustikka|65|0.8|10.2|1.1|d60 a120 r12 p60 A180
444|Mustaherukka|74|1.4|9.7|1.1|d50 a120 r10 p60 A180
445|Punaherukka|57|1.4|7.5|0.4|d50 a120 r10 p60 A180
446|Karviainen|40|0.9|5.4|0.4|d45 a120 r9 p60 A180
447|Mansikka|45|0.5|7.7|0.3|d50 a120 r10 p60 A180
448|Vadelma|48|1|5.7|0.8|d50 a120 r10 p60 A180
449|Lakka, suomuurain, hilla|55|1.5|6.8|1.1|d50 a120 r10 p60 A180
450|Marjahillo, keskiarvo|162|0.6|38|0.1|d115 a40 r17 t5.5 p17 A65
451|Mehu, höyrymehu, laimentamaton, sokeroitu|209|0.9|48.2|0.6|d100 a30 r15 t5 p25 A50
452|Mehu, höyrymehu, mustaherukka, laimentamaton, sokeroitu|178|0.8|42|0|d100 a30 r15 t5 p25 A50
453|Mehu, höyrymehu laimentamaton, sokeriton|38|0.6|7.8|0|d100 a30 r15 t5 p25 A50
454|Marja, keskiarvo|49|0.8|7.2|0.6|d55 a120 r12 p60 A180
455|Tyrnimarja|90|0.7|6.2|5|d55 a120 r11 p60 A180
456|Marmeladi, marjoista|197|0.7|46.6|0.1|d115 a20 r17 t5.5 p10 A30
457|Pihlajanmarja|49|0.8|6.2|0.5|d50 a120 r10 p60 A180
458|Mehu, mustaherukka-puolukkamehujuoma|73|0.1|17.3|0.3|d100 a200 r15 t5 p150 A300
459|Mehu, mehujuoma, puolukka, laimentamaton|71|0|16.8|0.3|d100 a30 r15 t5 p25 A50
461|Mehu, höyrymehu laimennettu, sokeroitu|42|0.2|9.6|0.1|d100 a200 r15 t5 p150 A300
462|Mehu, höyrymehu, mustaherukka, laimennettu, sokeroitu|36|0.2|8.4|0|d100 a200 r15 t5 p150 A300
463|Mehu, höyrymehu laimennettu, sokeriton|8|0.1|1.6|0|d100 a200 r15 t5 p150 A300
469|Täysmehu, viiden hedelmän mehu, c-vitamiinia|48|0.3|10.5|0.3|d100 a200 r15 t5 p150 A300
471|Ananas, omassa liemessään|53|0.4|11.2|0.1|d95 a110 p60 A180
472|Omenasose, makeuttamaton|45|0.2|9.5|0.1|d120 a40 p17 A80
473|Mehu, nektari, hedelmäjuoma, hedelmäpitoisuus 50 %|49|0.3|11.3|0.1|d100 a200 r15 t5 p150 A300
474|Täysmehu, marjatäysmehu|34|0.7|6.1|0.2|d100 a200 r15 t5 p150 A300
476|Hillo, fruktoosilla makeutettu|145|0.1|33.5|0.3|d115 a40 r17 t5.5 p17 A65
477|Meloni, verkkomeloni/cantaloupemeloni, kuorittu|23|0.6|4.1|0.2|k360 d70 a150 p55 A250
478|Marjajuoma, nektari, marjapitoisuus 50 %|127|0.6|29.1|0.3|d100 a200 r15 t5 p150 A300
500|Voi|727|1.2|0.8|81.3|d95 a6 r14 t4.5 p3 A10
501|Rasvaseos 80%|715|1.2|0.6|80|d95 a6 r14 t4.5 p3 A10
528|Syväpaistorasva 100 %, uppopaistorasva|880|0.6|0.4|99|d95 a6 r14 p3 A10
529|Teollisuusmargariini 80 %, kaulintamargariini|710|0.6|0|80|d95 a6 r14 p3 A10
530|Leipomoteollisuusmargariini 80%, leivonta|709|0.4|0|80|d95 a6 r14 t4.5 p3 A10
531|Ruokaöljy teollisuuskäyttöön, 70 % rypsiöljyä, 30 % palmuöljyä|884|0|0|100|d90 a25 r13.5 t4.5 p10 A40
535|Rypsiöljy|884|0|0|100|d90 a25 r13.5 t4.5 p10 A40
536|Oliiviöljy|884|0|0|100|d90 a25 r13.5 t4.5 p10 A40
537|Maapähkinäöljy|884|0|0|100|d90 a25 r13.5 t4.5 p10 A40
540|Auringonkukkaöljy|884|0|0|100|d90 a25 r13.5 t4.5 p10 A40
541|Ruokaöljy keskiarvo, 87 % rypsi- 8 % auringonkukka- ja 5% oliiviöljy|883|0|0|99.9|d90 a25 r13.5 t4.5 p10 A40
542|Soijaöljy|883|0|0|99.9|d90 a25 r13.5 t4.5 p10 A40
543|Maissiöljy|883|0|0|99.9|d90 a25 r13.5 t4.5 p10 A40
550|Paistinrasva, laardi|858|1.2|0|96.5|d95 a6 r14 p3 A10
552|Kookosrasva 100 %|883|0|0|99.9|d95 a6 r14 p3 A10
553|Tali, raaka naudanrasva|880|1.2|0|99|d85 a6 r12 p3 A10
562|Majoneesi, hampurilaiskastike, rasvaa 60 %|546|1.5|2.1|60|d95 a25 r14 t4.5 p10 A40
563|Salaatinkastike, ranskalainen|421|0.1|11.2|42.3|d95 a25 r14 t4.5 p10 A40
565|Rasvaseos 40%, kevyt levi, vähemmän suolaa, vl|390|7|2|40|d95 a6 r14 t4.5 p3 A10
568|Margariini 60%, rainbow/pirkka/eldorado/k-menu|534|0.9|0.7|60|d95 a6 r14 t4.5 p3 A10
570|Rasvaseos 40%, kevyt levi vl|378|4|2|40|d95 a6 r14 t4.5 p3 A10
576|Voi, suolaton|727|1.2|0.8|81.3|d95 a6 r14 t4.5 p3 A10
578|Majoneesi, rasvaa 27-33 %|297|1.5|6.2|30|d95 a25 r14 t4.5 p10 A40
579|Salaatinkastike, rasvaa <17%, vähärasvainen|119|0.2|9.4|9|d95 a25 r14 t4.5 p10 A40
585|Voi, voimakassuolainen|727|1.2|0.8|81.3|d95 a6 r14 t4.5 p3 A10
586|Rasvaseos 80%, voimakassuolainen|715|1.2|0.6|80|d95 a6 r14 t4.5 p3 A10
593|Leivontamargariini 80%, pirkka/rainbow|710|0.8|0.4|80|d95 a6 r14 t4.5 p3 A10
597|Rasvaseoslevite 75 %, tuotekeskiarvo|668|0.4|0.8|75|d95 a6 r14 t4.5 p3 A10
598|Voiöljy 100%, maitorasvaa|879|0.6|0|99.1|d90 a6 r13.5 t4.5 p3 A10
600|Maito, tilamaito, raakamaito, rasvaa 4,4 %, ei lisätty d-vitamiinia|71|3|4.8|4.4|d100 a200 r15 t5 p150 A400
602|Ternimaito|66|4.6|4|3.4|d100 a200 r15 t5 p150 A400
604|Maito, kutunmaito, vuohenmaito|66|3.2|4.5|3.9|d100 a200 r15 t5 p150 A400
606|Maito, rasvaton, d-vitamiinia 1 ug|34|3.1|4.9|0.1|d100 a200 r15 t5 p150 A400
611|Piimä, talouspiimä, rasvaa 0,8 %, d-vit 0,5 ug|38|3.4|3.6|0.8|d100 a200 r15 t5 p150 A400
612|Piimä, rasvaton, d-vit 1 ug|30|2.9|3.6|0.1|d100 a200 r15 t5 p150 A400
613|Piimä, kirnupiimä, rasvaa 0,3 %, d-vit 1 ug|29|3.4|2|0.5|d100 a200 r15 t5 p150 A400
615|Kermaviili, rasvaa 10-12 %|132|2.6|3.2|12|d100 a100 r15 t5 p40 A200
616|Piimä, asidofiluspiimä, rasvaa 2,5 %, d-vit 1 ug, probiootteja|51|2.8|3.5|2.5|d100 a200 r15 t5 p150 A400
617|Viili, maustamaton, rasvaa 3,5 %|63|3|3.5|3.5|d100 a200 r15 t5 p150 A250
618|Viili, maustamaton, kevytviili, rasvaa 2 %|49|2.9|3.6|2.5|d100 a200 r15 t5 p150 A250
619|Jogurtti, maustamaton, rasvaa 2,5 %, vl|60|3.2|5|2.5|d100 a200 r15 t5 p150 A250
622|Rahka, maitorahka, maustamaton, rasvaa <0,5 %|59|9.8|3|0.4|d100 a200 r15 t5 p125 A250
627|Maito, ykkösmaito, d-vitamiinia 1ug|43|3.4|4.8|1|d100 a200 r15 t5 p150 A400
628|Creme fraiche, ranskankerma, rasvaa 28 %|277|2|3|28|d100 a150 r15 t5 p100 A200
629|Kerma, vispikerma, rasvaa 38 % ,vl, iskukuumennettu|363|1.9|2.6|38|d100 a50 r15 t5 p25 A100
630|Smetana, rasvaa n. 40 %|390|2.1|2.2|42|d100 a150 r15 t5 p100 A200
631|Kerma, kuohukerma, rasvaa 38 %|356|1.9|2.9|38|d100 a270 r15 t5 p170 A450
632|Ruoanvalmistuskerma, rasvaa 19 %, kahvikerma|205|2.4|4|19|d100 a50 r15 t5 p25 A100
633|Kerma, kahvikerma, kevyt, rasvaa 10 %, vl|120|3.1|4.5|10|d100 a50 r15 t5 p25 A100
635|Raejuusto, rasvaton, vl|84|18|2|0.3|d85 a15 r9.5 t4 p7 A25
636|Viili, kerrosviili, maustettu hillolla, ykkösviili, rasvaa 1 %, vl|65|2.6|11.4|0.8|d100 a200 r15 t5 p150 A250
637|Jogurtti, maustamaton, rasvaton, vl, d-vit 0,5 ug|34|3.1|5|0.1|d100 a200 r15 t5 p150 A250
639|Jogurtti, maustettu, rasvaton|71|2.8|14.2|0.1|d100 a200 r15 t5 p150 A250
640|Juusto, valkohomejuusto, rasvaa 26-30 %, camembert/brie|357|27.4|0|27.2|d90 a40 p20 A60
641|Juusto, kermajuusto, rasvaa 30 %, turunmaa/oltermanni/korsholm/masurkka|374|22.3|0|32|k8 s4 i12 a8 p4 A15
642|Juusto, emmentaljuusto, rasvaa 27-30 %, punaleima|379|27.9|0|30|k8 s4 i12 a8 p4 A15
643|Juusto, kova pienikoloinen juusto, rasvaa 24-27 %, edam|341|26.5|0|25.7|k8 s4 i12 a8 p4 A15
644|Juusto, puolikova juusto, rasvaa 9-11 %, kevyt, edam/kadett|214|31|0|10|k8 s4 i12 a8 p4 A15
645|Juusto, kutunjuusto, vuohenjuusto, rasvaa 30 %, kova juusto|352|12|3.6|32.6|a8 p4 A15
647|Sulatejuusto, rasvaa 20-24 %, keskirasvainen|298|18.6|2.5|24|k20 d100 a15 r15 p7 A25
648|Sulatejuusto, rasvaa 27-35 %, runsasrasvainen|331|12|2|31|k20 d100 a15 r15 p7 A25
649|Raejuusto, rasvaa 2-5 %|92|15.8|2.5|2|d85 a15 r9.5 t4 p7 A25
650|Tuorejuusto, kotijuusto, rasvaa 9-14 %, maalaisjuusto|198|20.2|4.3|11|a40 p20 A60
653|Juusto, sinihomejuusto, rasvaa 27-30 %, aura/danazole, keskiarvo|338|20.2|0|29|a40 p20 A60
654|Juusto, gouda/salaneuvos, keskiarvo, rasvaa 28-30 %|375|23.5|0|31|k8 s4 i12 a8 p4 A15
655|Juusto, puolikova juusto, rasvaa 25-35 %, lappi/småland/billinge/rustholli|364|27.9|0|28.4|k8 s4 i12 a8 p4 A15
657|Juusto, leipäjuusto, rasvaa 17-23 %|277|18.6|2.5|21|a40 p20 A80
658|Tuorejuusto, runsasrasvainen, mustapippurijuusto|347|12|7.2|30|k20 d100 a15 r15 p7 A25
659|Sulatejuusto, rasvaa 9-12 %, vähärasvainen|179|17|3.1|11|k20 d100 a15 r15 p7 A25
661|Jäätelö, pehmytjäätelö, vohveli|150|4.1|14.1|8.5|a135 p70 A190
663|Jäätelö, kermajäätelö|192|3.9|17.3|12|d50 a65 p30 A125
664|Jäätelö, kermajäätelöpuikko, suklaakuorrute, keskiarvo|261|4.2|27.1|15.1|k60 s30 i85 a65 p30 A125
665|Jäätelö, kermajäätelötuutti|222|4.1|24.9|11.6|k70 s60 i115 a65 p30 A125
666|Jäätelö, maitojäätelö|152|4.2|17.9|7|d50 a65 p30 A125
667|Jäätelö, sokeriton, keinotekoisesti makeutettu, rasvaa 6,5 %|157|6.9|17.4|6.6|d50 a65 p30 A125
668|Jäätelö, kermajäätelö, rasvaa yli 12 %, keskiarvo|209|3.9|16.7|14.2|d50 a65 p30 A125
669|Jäätelö, rasvaton|110|6.7|18.6|0.5|d50 a65 p30 A125
672|Maitojauhe, rasvaton|356|32.4|52.9|1|d50 a15 r7 p5 A30
675|Maito, kevytmaito, vl, d-vitamiinia 1 ug|46|3|4.8|1.5|d100 a200 r15 t5 p150 A400
680|Viili, maustamaton, rasvaa 1 %, ykkösviili|37|3.1|3.6|1|d100 a200 r15 t5 p150 A250
682|Tuorejuusto, rasvaa 30 %, maustettu, creme bonjour/cantadou|305|3.5|4.2|30|k20 d100 a15 r15 p7 A25
684|Maito, kevytmaito, d-vitamiinia 1 ug|46|3|4.8|1.5|d100 a200 r15 t5 p150 A400
685|Jogurtti, maustettu, rasvaton, osittain keinotekoisesti makeutettu, ka.|48|4.3|6.7|0.1|d100 a200 r15 t5 p150 A250
686|Jogurtti, maustettu, rasvaa 7 %|121|2.8|14.3|7|d100 a200 r15 t5 p150 A250
687|Jogurtti, ruoanvalmistusjogurtti, rasvaa 6-8 %, vl|103|3.1|4.5|8|d100 a150 r15 t5 p100 A200
689|Maito, täysmaito, d-vitamiinia 1 ug|63|3|4.8|3.5|d100 a200 r15 t5 p150 A400
690|Juusto, salaattijuusto, rasvaa 18 %, lehmänmaito, suolaliemessä|230|14|1.7|18|d60 a40 p20 A60
691|Juusto, emmentaljuusto, rasvaa 27-30 %, suurikoloinen, sinileima/gruyere|379|27.9|0|30|k8 s4 i12 a8 p4 A15
698|Juusto, cheddar, rasvaa 34 %|413|25.6|0.1|34.4|k20 a8 p4 A15
699|Ruoanvalmistuskerma, kasvirasvakerma, rasvaa 15 %|144|1.6|1.1|15|d100 a50 r15 t5 p25 A100
701|Sianruho, keskirasvainen|267|17.2|0|22.3|a150 p125 A200
703|Siankyljys/selkä, paksu rasvakerros|253|18|0|20.3|k120 s100 i150 a150 p125 A215
704|Siankinkku, silavoineen|216|18.8|0|15.8|a125 p100 A250
705|Sianlapa|215|18.8|0|15.7|k800 a150 p125 A215
706|Siankylki|333|14.8|0|30.9|a150 p125 A215
707|Pekoni, 32 % rasvaa|344|14.2|0|32.4|k20 a100 p55 A200
708|Sian selkäsilava|786|2.5|0|87.7|a100 p55 A200
709|Sianpotka|167|18.8|0|10.2|k850 a150 p125 A200
711|Jauheliha, sika-nauta|266|17.6|0|22|a140 p80 A230
712|Jauheliha, naudan, vähärasvainen, rasvaa 7 %|138|18.8|0|7|a140 p80 A230
713|Sianliha, keskiarvo|195|18.9|0|13.4|a150 p125 A200
714|Naudanliha, rasvainen, keskiarvo|143|16.9|0|8.4|a150 p125 A215
716|Naudanruho, keskirasvainen, 13 % rasvaa|189|19.7|0|12.4|a150 p125 A200
718|Naudanpaisti|113|21.6|0|2.9|k250 s200 i300 a150 p125 A190
719|Naudanlapa/etuselkä, naudan keittoliha|117|21.2|0|3.5|a150 p125 A215
720|Naudanpotka|142|21.4|0|6.3|a150 p125 A200
721|Naudanrinta|153|19.9|0|8.2|a150 p125 A200
722|Naudanfilee, ulkofilee|129|22.9|0|4|k1750 s1500 a190 p150 A250
723|Naudankylki|202|20|0|13.7|a190 p150 A250
726|Vasikanpaisti|109|22.7|0|1.9|k1250 s1000 i1500 a150 p125 A190
730|Lampaanliha, vähärasvainen|183|19|0|12|a150 p125 A200
731|Lampaanliha, rasvainen|234|16.2|0|19|a150 p125 A200
732|Lampaanpaisti|188|19.1|0|12.5|a150 p125 A200
734|Poronliha|127|21.6|0|4.5|a150 p125 A200
735|Hirvenliha|112|21.1|0|3|a150 p125 A200
736|Jänis|130|21.1|0|5|a150 p125 A190
737|Kani|163|21.1|0|8.7|a150 p125 A190
741|Lihasäilyke, naudanliha|154|18.2|4|7.2|k400 d75 a150 p80 A200
743|Lihasäilyke, sika-nauta|252|16.1|5|18.8|d75 a150 p80 A200
747|Lihahyytelö|94|12.4|0|5|a80 p25 A105
748|Sianpaisti, vähärasvainen|121|20.8|0|4.1|a150 p125 A190
750|Kana|188|20.2|0|12|k1500 a200 p150 A250
751|Broileri, kokonainen, nahkoineen, raaka|166|17.5|0|10.7|k1200 s800 i1500 a250 p200 A330
752|Kalkkuna nahkoineen|137|22|0|5.4|a200 p100 A300
753|Metsälintu|122|20.2|0|4.5|k1000 s500 a200 p100 A300
754|Broilerisuikale|123|21.2|0|4.1|d100 a200 p150 A250
775|Kokolihaleikkele, saunapalvikinkku, rasvaa 6 %|120|16.4|0|6|a12 p4 A20
776|Kokolihaleikkele, naudanlihaleikkele, rasvaa 2,8 %|106|19.9|0|2.8|k12 s8 i25 a12 p4 A20
779|Kokolihaleikkele, keittokinkku, rasvaa 3 %|101|17.6|0.6|3|k15 s9 i20 a12 p4 A20
786|Maksa, naudan|137|20.3|5|3.8|a150 p100 A200
787|Maksa, sian|134|22.5|2.5|3.7|a150 p100 A200
788|Maksa, broilerin|126|18.9|3.4|4|k30 s25 a150 p100 A200
789|Maksa, poron|119|22|0|3.3|a150 p100 A200
790|Maksa, keskiarvo|132|19.6|4|4.1|a150 p100 A200
791|Munuainen|96|15.6|0|3.6|k400 s300 i500 a150 p125 A190
792|Sydän, naudan|99|16.5|0|3.6|a120 p100 A150
793|Kieli, naudan|200|16.7|0|15|a215 p140 A285
794|Veri|52|11.8|0.1|0.4|d100 a150 r15 t5 p100 A200
797|Kokolihaleikkele, poroleikkele, kylmäsavustettu|127|21.6|0|4.5|a12 p4 A20
799|Kokolihaleikkele, kinkkuleikkele, vähärasvainen, rasvaa 3 %|100|17.6|0.2|3.1|k12 s8 i15 a12 p4 A20
800|Silakka, tuore, itämeri|120|16.3|0|6.1|k20 s13 i40 a160 p100 A215
801|Silakka, suolattu, itämeri|118|16|0|6|k35 s20 i50 a30 p15 A50
802|Silakka, savustettu, itämeri|143|18.8|0|7.5|k70 i100 a100 p75 A150
803|Silli, tynnyriin suolattu|160|13.2|0|12.1|k200 s100 i300 a30 p15 A50
804|Turska|77|17.2|0|0.8|s1000 a160 p100 A215
805|Kuha|80|18.7|0|0.4|k1300 s650 i1900 a160 p100 A215
806|Puna-ahven, savustettu|117|16.8|0|5.5|a100 p75 A150
807|Sinipallas, savustettu|204|18.2|0|14.7|a100 p75 A150
809|Muikku, järvi|111|18.7|0|3.9|k25 s15 i30 a160 p100 A215
810|Muikku, järvi, suolattu|121|21|0|4|k25 s12 i40 a100 p40 A180
811|Muikku, järvi, savustettu|138|23.5|0|4.8|a100 p75 A150
812|Ahven|83|18.8|0|0.7|k200 s100 i300 a160 p100 A215
813|Hauki|81|19|0|0.4|k1500 s1000 a160 p100 A215
814|Lahna|98|17.3|0|3.2|a160 p100 A215
815|Siika|102|20.2|0|2.3|k1000 s500 i1500 a160 p100 A215
816|Siika, savustettu|110|20.9|0|2.8|k500 a100 p75 A150
817|Lohi, kokonainen|127|12.2|0|8.8|a160 p100 A215
818|Lohi, tuoresuolattu|218|24.2|0|13.5|k15 a60 p30 A90
819|Made|71|15.7|0|0.8|k1800 s500 a160 p100 A215
820|Kampela|77|15|0|1.8|k650 s300 i1000 a160 p100 A215
821|Ankerias|350|17.5|0|31.5|k1000 a160 p100 A215
822|Kirjolohi, kokonainen, keskiarvo|99|10.9|0|6.2|k1100 s1000 i1200 a160 p100 A215
823|Taimen|108|20|0|3|a160 p100 A215
824|Kala, keskiarvo, silakka/muikku/ahven/hauki|99|18.2|0|2.8|a160 p100 A215
825|Nahkiainen, savustettu|350|17.5|0|31.5|k40 a100 p75 A150
826|Seiti, pakaste|80|17.6|0|1|a160 p100 A215
828|Tonnikala, öljyssä, säilyke|190|27.1|0|9|d55 a115 r10 p80 A150
829|Anjovis|257|28.9|9.6|11.4|k5.5 a20 p10 A25
830|Lohi, öljyssä|248|19.6|0|19.1|d55 a100 r10 p40 A180
831|Sardiini, keskiarvo, öljyssä ja tomaattikastikkeessa|208|20|0|14.3|k25 s18 i35 a85 p40 A170
832|Kaviaari, sammen mäti|145|20.8|0|6.8|d100 a30 r15 t5 p15 A50
833|Mätitahna|409|10.2|12.5|35.8|d100 a15 r15 p5 A30
834|Sinisimpukka, vedessä, säilyke|81|15.6|0|2|k5.5 s4 i7 a45 p30 A100
835|Katkarapu|66|14.4|0|0.8|k2 d50 a75 p50 A100
836|Rapu|66|14.6|0|0.7|k115 s70 i160 a160 p100 A215
837|Silli, mauste/suolasilli, keskiarvo|219|11.9|18|11|a30 p15 A50
838|Silakka, mauste/suolasilakka, keskiarvo|113|14.8|0|6|a30 p15 A50
844|Lahna, savustettu|124|21.3|0|4.2|a100 p75 A150
845|Särki|95|18.2|0|2.4|a160 p100 A215
846|Puna-ahven, punasimppu, pakaste|117|16.8|0|5.5|a160 p100 A215
848|Kirjolohifilee, meri|153|16.8|0|9.6|k500 s400 i600 a160 p100 A215
851|Kananmunan keltuainen, 34 % kananmunan massasta|324|15.9|0.2|29.2|k20 s15 i25 a40 p20 A60
852|Kananmunan valkuainen, 66 % kananmunan massasta|46|10.8|0.4|0|k35 s30 i40 a70 p35 A105
855|Viiriäisen muna|145|12.9|0.4|9.2|k10 a30 p10 A50
856|Kala, savustettu, keskiarvo, vähärasvainen|122|20.5|0|4.3|a100 p75 A150
857|Kala, savustettu, keskiarvo, rasvainen|240|17.3|0|19.7|a100 p75 A150
858|Kananmuna, kuoreton|134|12.6|0.3|9.2|k55 a55 p30 A165
859|Silli, valkosipuli-/sinappikastikkeessa|278|13.5|16|17.8|k5 s4 i6 a30 p15 A50
860|Silakka, tilli-/sinappikastikkeessa|179|11.1|0|15.1|a30 p15 A50
862|Tonnikala|140|23.7|0|4.9|a160 p100 A215
863|Osteri|8|1.5|0|0.2|k90 a100 p40 A180
864|Etana|86|16.1|2|1.4|k10 i15 a100 p60 A165
865|Mustekala|84|17.9|0|1.3|k18 a100 p40 A180
866|Hummeri|83|18.8|0|0.8|k150 s100 i200 a150 p100 A200
870|Kirjolohifilee, tuoresuolattu|164|15.8|2|9|k15 a60 p30 A90
871|Lohifilee|195|18.7|0|13.5|a160 p100 A215
900|Kahvi, kahvijuoma, keskiarvo|3|0.3|0.3|0.1|k170 s70 i270 d100 a170 r15 t5 p110 A220
901|Tee|0|0.1|0|0|d100 a250 r15 t5 p170 A400
902|Olut, keskiolut, 4,5 til% alkoholia|43|0.4|4.1|0|k400 s330 i500 d100 a400 r15 p330 A500
903|Olut, a-olut, 5-5,5 til% alkoholia|40|0.5|2.4|0|k400 s330 i500 d100 a400 r15 p330 A500
904|Viini, keskiarvo, 8-15 til% alkoholia|68|0.3|0.5|0|d100 a120 r15 t5 p80 A160
905|Väkevä viini, makea, katkero, sherry, vermutti, madeira, hedelmäviini|157|0.2|11.5|0|d100 a120 r15 t5 p80 A160
906|Viina, kirkas, vodka, gini|229|0|0|0|d80 a40 r12 t4 p20 A80
907|Konjakki/rommi/viski, 40 til% alkoholia|229|0|0|0|d80 a40 r12 t4 p20 A80
908|Likööri, 20-30 til% alkoholia|258|0|32.8|0|d100 a40 r15 t5 p20 A80
909|Gin long drink, 5,5 til%|50|0|5|0|d100 a330 r15 t5 p170 A500
910|Virvoitusjuoma|37|0.1|9.1|0|d100 a400 r15 t5 p300 A500
911|Siideri, makea, <3 til% alkoholia|35|0.3|3.6|0|d100 a330 r15 t5 p170 A500
912|Sima|51|0|12.5|0|d100 a300 r15 t5 p170 A500
913|Olut, i-olut, <2,8 til% alkoholia|19|0.3|1|0|d100 a330 r15 t5 p170 A500
914|Kalja, kotiolut|9|0.3|1.8|0|d100 a330 r15 t5 p170 A500
915|Kivennäisvesi, mineraalivesi|0|0|0|0|d100 a300 r15 t5 p170 A500
917|Tee, sitruunateejuomajauhe, valmistamaton, sokerilla makeutettu pikatee|389|0.4|95|0|a10 p5 A20
920|Virvoitusjuoma, sokeriton, light|0|0|0|0|d100 a400 r15 t5 p300 A500
921|Kivennäisvesi, vähänatriuminen|0|0|0|0|d100 a300 r15 t5 p170 A500
922|Vesi, vesijohtovesi|0|0|0|0|d100 a300 r15 t5 p170 A500
923|Tee, yrttitee|0|0|0|0|d100 a250 r15 t5 p170 A400
924|Punaviini|70|0.3|0.2|0|d100 a120 r15 t5 p80 A160
925|Valkoviini, kuiva|69|0.3|0.6|0|d100 a120 r15 t5 p80 A160
926|Valkoviini, makea|97|0.3|6|0|d100 a120 r15 t5 p80 A160
928|Virvoitusjuoma, kolajuoma, keskiarvo|45|0.1|10.9|0|d100 a400 r15 t5 p300 A500
929|Viinietikka|21|0|0.5|0|d100 a15 r15 t5 p5 A30
930|Kahvi, suodatinkahvijuoma|3|0.3|0.3|0|k170 s70 i270 d100 a170 r15 t5 p110 A220
931|Kahvi, pannukahvijuoma|4|0.3|0.3|0.1|k170 s70 i270 d100 a170 r15 t5 p110 A220
932|Kahvi, cappuccino, makeuttamaton, täysmaito|45|2.2|3.4|2.4|d100 a180 r15 t5 p150 A220
933|Väkiviinaetikka|33|0|0.5|0|d100 a15 r15 t5 p5 A30
934|Hunaja-omena-viinietikka|56|0.1|8.4|0|d100 a15 r15 t5 p5 A30
936|Mieto viini, 4-5 til% alkoholia|61|0.2|8.3|0|d100 a120 r15 t5 p80 A160
937|Tee, vihreä tee|0|0.1|0|0|d100 a250 r15 t5 p170 A400
938|Virvoitusjuoma, osittain keinotekoisesti makeutettu|8|0.1|2|0|d100 a400 r15 t5 p300 A500
939|Siideri, makea, 4,7 til% alkoholia|51|0.3|5.5|0|k400 s330 i500 d100 a330 r15 t5 p170 A500
940|Olut, vahva, 7,5-8 til% alkoholia|69|0.4|6.1|0|d100 a400 r15 p330 A500
941|Virvoitusjuoma, kolajuoma light, osittain keinotekoisesti makeutettu|1|0.1|0|0|d100 a400 r15 t5 p300 A500
942|Kermalikööri, 15-17 til% alkoholia|299|0|20.9|14.8|d100 a80 r15 t5 p40 A110
943|Tuoremehucampari, katkerodrinkki|86|0.4|10.5|0.1|d100 a160 r15 t5 p80 A240
944|Irish coffee kahvijuoma, 8 til%|109|0.4|5.4|3.2|d100 a160 r15 t5 p110 A200
945|Viiniglögi|85|0.2|8.5|0|d100 a170 r15 t5 p130 A250
946|Tärkkelyssiirappi, glukoosisiirappi|317|0|78|0|d140 a15 r20 t6.5 p5 A30
947|Bloody mary tomaattimehuvodka|88|0.4|2.2|0.2|d100 a170 r15 t5 p110 A270
948|Rommikola|67|0.1|9.6|0|d100 a170 r15 t5 p110 A240
949|Screwdriver, tuoremehuvodka|68|0.5|8.8|0.1|d100 a170 r15 t5 p110 A240
950|Gin tonic, 4 til%|59|0|7.8|0|d100 a160 r15 t5 p110 A240
951|Tom collins ginidrinkki|48|0|3.1|0|d100 a170 r15 t5 p110 A240
952|Dry martini ginidrinkki|211|0.1|2.9|0|d100 a80 r15 t5 p40 A110
953|Munatoti|84|4.2|4.5|2.6|d100 a170 r15 t5 p110 A240
1000|Ruisvelli, vesi, ruisjauho, suolaa|19|0.6|3.4|0.1|d100 a250 r15 t5 p150 A350
1001|Ruisvelli, mehu, ruisjauho, suolaa|91|0.8|20.4|0.3|d100 a250 r15 t5 p150 A350
1002|Ruispuuro, vesi, ruisjauho, suolaa|39|1.2|7.2|0.2|d100 a230 r15 t5 p150 A320
1003|Ruispuuro, maito, ruisjauho, suolaa|93|4.3|13.6|1.7|d100 a230 r15 t5 p150 A320
1005|Ruis-perunapuuro, vesi, suolaa|47|1.4|9.9|0.2|d100 a230 r15 t5 p150 A320
1006|Ruis-marjapuuro, vesi, puolukka, sokeri, suola|66|1.4|13|0.4|d100 a230 r15 t5 p150 A320
1007|Ruispuuro, ruisjauho, puolukka, sokeriton, suolaa|51|1.4|9.2|0.4|d100 a230 r15 t5 p150 A320
1009|Ruisleipä, perinteinen, vesi, täysjyväruisjauho|240|7.3|43.7|1.4|k35 s20 i50 a35 p20 A50
1011|Sekaleipä, hapanimeläleipä, piimä, vehnä-, ruisjauho|268|8.2|52.9|1.3|k20 a30 p20 A40
1013|Karjalanpiirakka, perinteinen, voideltu, riisi, ruisvehnäkuori|148|4.2|24.3|3.2|k60 s35 i90 a80 p40 A130
1014|Perunapiirakka, ruiskuori|146|4|21.9|3.9|k60 s35 i90 a80 p40 A130
1015|Marjapiirakka, rukiinen, marjasurvos, ruiskuori|174|1.9|35|1.6|k90 s50 i130 a120 p80 A160
1017|Keitinpiirakka, riisi, muna, ruiskuori, sulhaspiirakka|252|3.8|19.9|16.9|a80 p40 A130
1022|Leipäpuuro, vesi, puolukka, mannasuurimo, ruisleipä, sokeria, suolaa|66|0.9|14.5|0.2|d100 a230 r15 t5 p150 A320
1023|Mämmi|119|2.7|23.5|0.5|d120 a150 r25 p100 A200
1025|Ruisvelli, maito, ruishiutale, suolaa|65|3.7|8.2|1.7|d100 a250 r15 t5 p150 A350
1026|Ruispuuro, vesi, ruishiutale, suolaa|34|1|6.1|0.2|d100 a230 r15 t5 p150 A320
1027|Ruispuuro, maito, ruishiutale, suolaa|72|3.8|9.5|1.7|d100 a230 r15 t5 p150 A320
1028|Neljänviljanvelli, maito, suolaa|61|3.6|7.3|1.7|d100 a250 r15 t5 p150 A350
1030|Neljänviljanpuuro, maito, suolaa|81|4|11.1|1.8|d100 a230 r15 t5 p150 A320
1031|Vehnätortilla, burrito, wrap, kasvistäyte|141|5.8|16.5|5|k150 a170 p100 A300
1032|Kruskapuuro, rouhepuuro, rusina, vesi, suolaa|78|1.7|14.8|0.5|d100 a230 r15 t5 p150 A320
1033|Vehnätortilla, burrito, wrap, jauhelihatäyte|194|7.5|20.3|8.7|k150 a170 p100 A300
1035|Vehnätortilla, burrito, wrap, broileritäyte|175|10.5|17.1|6.8|k150 a170 p100 A300
1036|Ruisleipä, ruista 51%|250|7.9|47|1.3|k30 s20 i40 a35 p20 A50
1056|Vaalea leipä, pitaleipä|231|7.5|46.1|1|k55 s40 i70 a80 p40 A130
1100|Vehnävelli, maito, vehnäjauho, sokeria, suolaa|86|3.9|10.1|3.1|d100 a250 r15 t5 p150 A350
1101|Munavelli, maito, sokeria, suolaa|72|4.4|7.9|2.4|d100 a250 r15 t5 p150 A350
1104|Vehnäpuuro, kevytmaito, vehnäjauho, sokeria, suolaa|115|4.4|14.4|4.3|d100 a230 r15 t5 p150 A320
1107|Vaalea leipä, ranskanleipä, kevytmaito, vehnäjauho|273|9.3|53.3|1.6|k25 s15 i35 a30 p20 A40
1108|Vaalea leipä, vehnäsämpylä, kevytmaito|311|8.7|52|6.7|k50 s30 i70 a30 p20 A40
1111|Sekaleipä, rieska, kevytmaito, vehnä-, ruisjauho|329|9.3|55.2|6.4|k50 s35 i125 a50 p30 A70
1132|Viineri, kevytmaito, runsasrasvainen, rasvaa 20 %|363|7.2|37.7|20|k80 s40 i105 a55 p35 A105
1139|Munkki, kevytmaito, kotitekoinen|313|7.4|47.3|9.9|k90 s80 i125 a80 p35 A105
1150|Sokeririnkeli, kevytmaito|361|7.9|48.8|14.3|k40 s20 i50 a55 p35 A105
1160|Torttupohja, sokeriton|508|7.9|33.2|38.3|a150 p75 A300
1161|Marjapiirakka, pullapohja, kevytmaito|224|5.5|39.1|4|k90 s50 i130 a120 p80 A160
1162|Marjapiirakka, pullapohja, rasvaton maito|223|5.5|39.1|3.9|k90 s50 i130 a120 p80 A160
1163|Marjapiirakka, pullapohja, täysmaito|226|5.5|39.1|4.3|k90 s50 i130 a120 p80 A160
1164|Hillopiirakka, pullapohja, kevytmaito|304|7.9|53.1|5.8|k90 s50 i130 a120 p80 A160
1165|Hillopiirakka, pullapohja, rasvaton maito|299|7.9|52.5|5.5|k90 s50 i130 a120 p80 A160
1170|Omenapiirakka, pullapohja, kevytmaito|240|6|42.5|4.4|k90 s50 i130 a120 p80 A160
1173|Rahkapiirakka, pullapohja, kevytmaito|265|8.6|41.5|6.4|k90 s50 i130 a120 p80 A160
1179|Marjapiirakka, muropohja|239|3.7|28.3|11.5|k90 s50 i130 a120 p80 A160
1180|Marjapiirakka, muropohja, kermaviilitäyte|223|4|24|11.6|k90 s50 i130 a120 p80 A160
1181|Hillopiirakka, muropohja|368|5.3|45.8|17.8|k90 s50 i130 a120 p80 A160
1182|Raparperipiirakka, muropohja|257|3.5|34.8|10.9|k90 s50 i130 a120 p80 A160
1183|Omenapiirakka, muropohja|197|2.7|25.6|8.9|k90 s50 i130 a120 p80 A160
1184|Rahkapiirakka, muropohja|295|7.9|31.5|14.9|k90 s50 i130 a120 p80 A160
1185|Omena-rahkapiirakka, muropohja|186|4.3|20.3|9.4|k90 s50 i130 a120 p80 A160
1193|Kääretortun/täytekakun pohja, sokeriton|243|13.4|30.7|6.9|a50 p30 A100
1202|Kuivakakku, toscakakku|431|9.8|42.2|24.1|k70 s40 i100 a70 p40 A100
1204|Täytekakku, marja-kermakakku|266|4.2|33.1|12.8|k70 s40 i100 a50 p30 A100
1206|Täytekakku, kinuski-kermakakku|242|3.4|35.1|9.6|k70 s40 i100 a50 p30 A100
1207|Täytekakku, kreemitäytekakku|336|4.1|34.7|20|k70 s40 i100 a50 p30 A100
1208|Täytekakku, hedelmä-kermakakku, liivatekuorrutus|197|3.9|33.3|5|k70 s40 i100 a50 p30 A100
1218|Porkkanapiirakka, voitaikina|277|5|19.6|19.6|k100 s70 i135 a80 p40 A130
1220|Sienipiirakka, voitaikina|163|4|11.6|10.7|k100 s70 i130 a80 p40 A135
1221|Kasvispiirakka, kasviksia, juustoa, muropohja|283|9.2|15.8|19.9|k115 s80 i150 a120 p80 A160
1223|Ohukainen, kevytmaito|187|7.3|20.8|8|k40 s18 i70 a150 p75 A300
1228|Blini, kevytmaito, ohrajauho|167|6.4|18.6|7|k50 a150 p75 A300
1231|Pannukakku, kevytmaito|153|6.7|21.5|4.1|k85 a170 p85 A250
1239|Maitokastike, valkokastike, kevytmaito, rasva-jauhosuurus|123|3.8|9.4|7.7|d100 a100 r15 p50 A150
1242|Maitokastike, valkokastike, kevytmaito, jauhosuurus|69|3.9|9|1.7|d100 a100 r15 p50 A150
1243|Vaalea kastike, lihaliemi, jauhosuurus|96|1.1|7.6|6.8|d100 a100 r15 p50 A150
1244|Ruskea kastike, rasva-jauhosuurus|90|0.9|5.4|7.2|d100 a100 r15 p50 A150
1245|Paistinkastike, kerma|71|1.3|8|3.6|d100 a100 r15 p50 A150
1246|Hollandaisekastike, rasva, keltuainen, vehnäjauho|568|4.4|3|60.7|d100 a100 r15 p50 A150
1247|Munakastike, kevytmaito, rasva-jauhosuurus|125|5.3|7.9|7.9|d100 a100 r15 t5 p50 A150
1253|Vanukas, luumuvanukas|123|4.2|17.6|3.5|d100 a150 r15 p100 A200
1258|Köyhät ritarit, kevytmaito, ei kermaa, ei hilloa|251|6.7|25.2|13.5|k100 a55 p35 A105
1262|Pappilan hätävara, kermaa, hilloa, pikkuleipää|286|2.4|22.3|20.8|d60 a120 p100 A200
1265|Grahamvelli, maito, suolaa|68|3.9|8.6|1.7|d100 a250 r15 t5 p150 A350
1266|Grahampuuro, vesi, suolaa|61|2.3|10.9|0.4|d100 a230 r15 t5 p150 A320
1268|Graham-marjapuuro, vesi, puolukka, sokeri, suola|69|1.9|13.3|0.4|d100 a230 r15 t5 p150 A320
1269|Sekaleipä, grahamleipä, kevytmaito, grahamjauho|255|9.8|45.1|2.1|k20 a30 p20 A40
1270|Sekaleipä, grahamsämpylä, kevytmaito, graham-, vehnäjauho|248|7.8|41.3|4.7|k50 s30 i70 a30 p20 A40
1276|Mannavelli, maito, suolaa|64|3.7|8.4|1.6|d100 a250 r15 t5 p150 A350
1277|Mannapuuro, maito, suolaa|80|4.1|11.9|1.6|d100 a230 r15 t5 p150 A320
1278|Mannapuuro, vispipuuro, puolukka|69|1.2|14.8|0.3|d95 a200 r13 p150 A300
1279|Mannapuuro, vispipuuro, puolukka, sokeriton, suolaa|39|1.1|7.7|0.2|d95 a200 r13 p150 A300
1280|Mannapuuro, vispipuuro, aprikoosi, sokeria, suolaton|78|1.4|17|0.2|d95 a200 r13 p150 A300
1281|Mannapuuro, maito, kaakaojauhe, sokeria, suolaton|94|4.3|13.9|1.9|d100 a230 r15 t5 p150 A320
1283|Mannavelli, maito, tumma mannasuurimo, suolaa|64|3.7|8.1|1.6|d100 a250 r15 t5 p150 A350
1284|Mannapuuro, vesi, tumma mannasuurimo, suolaa|35|1.2|7|0.1|d100 a230 r15 t5 p150 A320
1285|Mannapuuro, maito, tumma mannasuurimo, suolaa|79|4.1|11.4|1.6|d100 a230 r15 t5 p150 A320
1286|Vehnävelli, maito, vehnähiutale, suolaa|67|3.8|8.6|1.7|d100 a250 r15 t5 p150 A350
1287|Vehnävelli, vesi, vehnähiutale, suolaa|20|0.7|3.6|0.1|d100 a250 r15 t5 p150 A350
1288|Vehnäpuuro, maito, vehnähiutale, suolaa|83|4.2|11.6|1.7|d100 a230 r15 t5 p150 A320
1289|Makaronivelli, maito, suolaa|62|3.6|8|1.6|d100 a250 r15 t5 p150 A350
1290|Makaronipuuro, maito, suolaa|83|4.1|12.5|1.6|d100 a230 r15 t5 p150 A320
1291|Makaronilaatikko, lihaton, kevytmaito|101|5|14|2.6|d100 a300 r15 p200 A400
1294|Makaroni, paistettu|158|3.1|20.4|6.8|a175 p135 A200
1295|Vaalea leipä, hiivaleipä, vesi, hiivaleipäjauho|249|8.2|45.4|3|k20 a30 p20 A40
1297|Sekaleipä, piimälimppu, piimä, vehnä-, hiivaleipäjauho|305|9.9|57.2|3|k20 a30 p20 A40
1298|Sekaleipä, porkkanasämpylä, kevytmaito, hiivaleipä-, sämpyläjauho|228|7.3|37.1|4.7|k50 s30 i70 a30 p20 A40
1301|Sekaleipä, sämpylä, kevytmaito, sämpyläjauho|224|7.2|36.5|4.6|k50 s30 i70 a30 p20 A40
1305|Marjapiirakka, muro/pullapohja, keskiarvo|263|4.6|33.5|11.5|k90 s50 i130 a120 p80 A160
1307|Pulla, korvapuusti, runsasrasvainen, kevytmaito|337|7.6|46.6|12.8|k60 s40 i105 a70 p40 A105
1309|Vaalea leipä, patonki/ranskanleipä, vesi, vehnäjauho, teollinen|280|9|56|1.2|k25 s15 i23 a30 p20 A40
1320|Sekaleipä, tattarileipä, vesi, tattarijauho, luontaisesti gluteeniton|221|7.2|35.8|4.5|a30 p20 A40
1326|Kääretorttu, gluteeniton|245|5.8|45.4|4|k20 s10 i40 a50 p30 A100
1330|Ruisleipä, ruishiivaleipä, vesi, ruis-, hiivaleipäjauho|223|7.4|41.5|1.4|k30 a35 p20 A50
1331|Ruisleipä, ruis-, hiivaleipäjauho, teollinen|247|7.7|45.2|1.5|k35 s20 i50 a35 p20 A50
1336|Sekaleipä, grahamleipä, vesi, hiivaleipä-, grahamjauho|220|8|41|1.4|k20 a30 p20 A40
1337|Sekaleipä, grahamleipä, kevytmaito, hiivaleipä-, grahamjauho|239|9.3|43.1|2.1|k20 a30 p20 A40
1338|Ruisleipä, ruisrouheleipä perunainen, ruispalat|280|8.2|51|1.9|k30 a35 p20 A50
1340|Sekaleipä, siemenleipä, vesi, vehnäjauho, vehnärouhe, seesam/pellavansiemen|274|8.7|45.6|5.2|k20 a30 p20 A40
1341|Sekaleipä, rouheleipä, vesi, vehnäjauho, ruis-, vehnärouhe, kaurahiutale|227|7.4|44.5|1.2|k20 a30 p20 A40
1342|Ruisleipä, tumma täysjyväleipä vähäsuolainen|242|6.9|44.8|1.5|k30 a35 p20 A50
1343|Marja-raparperipiirakka, pehmeä|251|4.6|32|11.1|k90 s50 i130 a120 p80 A160
1344|Marjapiirakka, fruktoosilla makeutettu, pehmeä|245|5.4|31.3|10.3|k90 s50 i130 a120 p80 A160
1347|Joulutorttu, luumutäyte|403|4.5|38.5|25.1|k40 s30 i50 a40 p30 A80
1348|Mysli, hedelmäinen|319|7.4|61.8|2.6|d40 a25 r6 t3 p12 A40
1370|Riisi, keitetty, suolaton|137|2.4|30.2|0.3|d80 a110 r12 p70 A150
1372|Makaroni, keitetty, suolaa|97|3|19.6|0.3|d65 a175 r11 p135 A200
1373|Pasta, spagetti, keitetty, suolaa|97|3|19.6|0.4|d80 a175 r12 p135 A200
1374|Makaroni, tumma, keitetty, suolaa|105|4|19.4|0.7|d65 a175 r11 p135 A200
1375|Ruis-riisiseos, keitetty, suolaa|139|3.4|29.4|0.6|a110 p70 A150
1376|Riisi, pitkäjyväinen, keitetty, suolaa|147|3.3|31.6|0.4|d80 a110 r12 p70 A150
1377|Täysjyväriisi, keitetty, suolaton|145|3.2|28.5|1.2|d80 a110 r12 p70 A150
1378|Riisi, luonnonriisi riisi-villiriisiseos, keitetty, suolaa|145|3.2|28.5|1.2|a110 p70 A150
1379|Riisi, keitetty, suolaa|137|2.4|30.2|0.3|d80 a110 r12 p70 A150
1389|Ruis-vehnä-perunataikina|444|6.3|46.3|24.8|a150 p75 A300
1416|Ruisleipä, mallasleipä, saaristolaisleipä, rukiinen|226|5.2|45|1|k30 a35 p20 A50
1445|Täytetty leipä, patonki, tomaatti, paprika, juusto, salaatti, sipuli|176|6.4|22.4|6.2|a250 p170 A320
1448|Tomaattisalsa|25|0.9|3.6|0.3|d100 a45 r15 t5 p15 A100
1450|Punaviinikastike|73|1.1|3.9|4.8|d100 a100 r15 p50 A150
1461|Juustosarvi, hiivataikina|278|11.7|37.3|8.5|k60 a60 p40 A120
1500|Ohravelli, maito, ohrajauho, suolaa|62|3.5|7.9|1.7|d100 a250 r15 t5 p150 A350
1501|Ohrapuuro, vesi, ohrajauho, suolaa|47|1.2|9.2|0.3|d100 a230 r15 t5 p150 A320
1502|Sekaleipä, ohraleipä, kevytmaito, hiivaleipä-, ohrajauho, kaurahiutale|265|9.5|48.7|2.2|k20 a30 p20 A40
1503|Sekaleipä, rieska, peruna-ohra, vesi, ohrajauho, kotitekoinen|158|4|31.5|0.8|k50 s35 i125 a50 p30 A70
1504|Ohravelli, maito, ohrasuurimo, suolaa|68|3.6|9.1|1.7|d100 a250 r15 t5 p150 A350
1505|Ohrapuuro, maito, ohrasuurimo, suolaa|94|4.4|13.9|1.9|d100 a230 r15 t5 p150 A320
1506|Ohrapuuro, vesi, ohrasuurimo, puolukka, sokeria, suolaa|74|1.1|15.8|0.3|d100 a230 r15 t5 p150 A320
1507|Sekaleipä, rieska, ohrasuurimo, piimä|177|6.8|30.8|1.8|k50 s35 i125 a50 p30 A70
1509|Ohrapuuro, vesi, ohrahiutale, suolaa|34|0.9|6.7|0.2|d100 a230 r15 t5 p150 A320
1510|Ohrapuuro, maito, ohrahiutale, suolaa|79|3.8|11.5|1.7|d100 a230 r15 t5 p150 A320
1511|Kauravelli, vesi, suolaa|14|0.5|2.2|0.3|d100 a250 r15 t5 p150 A350
1512|Kauravelli, maito, suolaa|63|3.7|7.3|1.9|d100 a250 r15 t5 p150 A350
1513|Kaurapuuro, vesi, suolaa|48|1.7|7.5|0.9|d100 a230 r15 t5 p150 A320
1514|Kaurapuuro, kevytmaito, suolaa|92|4.6|12.2|2.4|d100 a230 r15 t5 p150 A320
1516|Luumukeitto, kaurahiutaleita|35|1.3|5.6|0.6|d100 a150 r15 t5 p100 A200
1518|Luumu-kaurapuuro, vesi, sokeri, suola|79|2|14.2|0.9|d100 a230 r15 t5 p150 A320
1520|Sekaleipä, kauraleipä, kevytmaito, vehnäjauho, kaurahiutale|248|8.8|46.5|2|k20 a30 p20 A40
1521|Sekaleipä, kaurasämpylä, kevytmaito, hiivaleipäjauho, kaurahiutale|281|8.3|40.5|8.4|k50 s30 i70 a30 p20 A40
1524|Keksi, kauralastu, sisältää vehnää|471|5.2|62.6|21.4|k7 a14 p7 A35
1526|Talkkunapuuro, vesi, suolaa|63|1.6|11.3|0.8|d100 a230 r15 t5 p150 A320
1527|Talkkunapiimä, piimä, talkkunajauho|55|3.7|6.7|1|d100 a230 r15 t5 p150 A320
1530|Raparperi-riisipuuro, vesi, sokeri|89|0.7|20.3|0.1|d100 a230 r15 t5 p150 A320
1531|Omena-riisipuuro, vesi, sokeri|110|0.6|25.8|0.1|d100 a230 r15 t5 p150 A320
1532|Aprikoosi-riisipuuro, vesi, sokeri|83|1|18.8|0.1|d100 a230 r15 t5 p150 A320
1537|Riisi-kermajälkiruokapohja|223|2.1|26.6|11.9|d100 a150 r15 t5 p100 A200
1538|Luumu-riisijälkiruoka|181|2.2|24.6|7.4|d100 a150 r15 p80 A250
1541|Hirssipuuro, vesi, suolaa|44|1.4|8.5|0.4|d100 a230 r15 t5 p150 A320
1542|Hirssipuuro, maito, suolaa|86|4.2|12.7|1.8|d100 a230 r15 t5 p150 A320
1543|Tattarivelli, maito, suolaa|74|4.1|9.9|1.8|d100 a250 r15 t5 p150 A350
1544|Tattaripuuro, vesi, suolaa|62|2.3|11.5|0.4|d100 a230 r15 t5 p150 A320
1545|Tattaripuuro, maito, suolaa|97|4.8|14.8|1.7|d100 a230 r15 t5 p150 A320
1546|Perunavelli, maito, perunasuurimo, suolaa|73|3.1|8.3|3|d100 a250 r15 t5 p150 A350
1547|Perunapuuro, maito, perunasuurimo, suolaa|79|3|12.9|1.5|d100 a230 r15 t5 p150 A320
1548|Maissivelli, maito, suolaa|68|3.1|10.1|1.6|d100 a250 r15 t5 p150 A350
1549|Vanukas, maissivanukas, kevytmaito|174|5.5|20.2|7.7|d100 a150 r15 t5 p100 A200
1552|Popcorn, ruokaöljy|496|9|47.2|28.1|k0.1 d3 a50 r0.5 p20 A100
1554|Juustonaksu|546|9|53|33|k3 s1 i5 d7 a50 p20 A100
1556|Sekaleipä, sämpylä, vesi, sämpyläjauho|215|6.6|35.6|4.3|k50 s30 i70 a30 p20 A40
1559|Riisipuuro, maito, täysjyväriisi, suolaa|96|4.1|14.6|1.9|d100 a230 r15 t5 p150 A320
1560|Riisi, pitkäjyväinen, lihaliemessä, keitetty|158|3.5|33.4|0.8|d80 a110 r12 p70 A150
1561|Kaurapuuro, vesi, suolaton|48|1.7|7.6|0.9|d100 a230 r15 t5 p150 A320
1562|Vehnäpuuro, vesi, vehnähiutale, suolaton|41|1.3|7.4|0.3|d100 a230 r15 t5 p150 A320
1563|Ruispuuro, vesi, ruishiutale, suolaton|34|1|6.1|0.2|d100 a230 r15 t5 p150 A320
1564|Neljänviljanpuuro, vesi, suolaton|30|0.9|5.3|0.3|d100 a230 r15 t5 p150 A320
1565|Riisipuuro, maito, riisihiutale, suolaton|91|3.9|14.7|1.6|d100 a230 r15 t5 p150 A320
1566|Riisipuuro, vesi, riisihiutale, suolaton|46|1|10|0.2|d100 a230 r15 t5 p150 A320
1567|Mannapuuro, maito, suolaton|82|4.1|12.2|1.6|d100 a230 r15 t5 p150 A320
1568|Riisipuuro, maito, riisi, suolaa|93|3.9|15.2|1.6|d100 a230 r15 t5 p150 A320
1569|Riisivelli, maito, riisi, suolaa|64|3.4|8.5|1.6|d100 a250 r15 t5 p150 A350
1571|Riisivelli, maito, riisihiutale, suolaa|61|3.5|7.7|1.6|d100 a250 r15 t5 p150 A350
1572|Riisivelli, vesi, riisihiutale, suolaa|12|0.2|2.5|0|d100 a250 r15 t5 p150 A350
1575|Hirssi, keitetty, suolaa|143|4.5|27.5|1.2|d55 a110 p70 A150
1576|Tattari, keitetty, suolaa|129|4.8|24.2|0.8|a110 p70 A150
1577|Rouhe, vehnärouhe, keitetty, suolaa|119|4.2|21.2|1|d85 a110 p70 A150
1578|Hirssi, keitetty, suolaton|143|4.5|27.5|1.2|d55 a110 p70 A150
1579|Tattari, keitetty, suolaton|129|4.8|24.2|0.8|a110 p70 A150
1580|Rouhe, vehnärouhe, keitetty, suolaton|118|4.2|21.2|1|d85 a110 p70 A150
1582|Sekaleipä, rieska, ohra-peruna, vehnäjauho, maito|204|6|40.8|0.8|k50 s35 i125 a50 p30 A70
1860|Pasta, täytepasta, ravioli, pinaattitäyte, keitetty|211|8.9|28.8|6.2|k9 a175 p135 A200
2002|Peruna, paistettu|135|2.2|18.1|5.4|d55 a200 p125 A275
2005|Maitoperuna, kevytmaito|110|1.9|7.8|8.2|d100 a200 r15 p120 A340
2009|Purjo-perunasosekeitto, vesi|37|0.8|5.3|1.2|d100 a350 r15 p200 A400
2010|Salaatti, perunasalaatti, peruna, sipuli, ei majoneesia|72|1.8|14.4|0.2|d70 a75 r14 p50 A100
2011|Perunalaatikko, perunasoselaatikko, munamaito, lihaton|103|3.6|17|1.7|a125 p100 A150
2012|Peruna-sipulilaatikko, kevytmaito|81|3.6|11.5|1.9|d100 a225 p120 A300
2021|Kermaperuna|186|2.9|10.6|14.5|d100 a225 r15 p120 A300
2022|Valkosipuliperuna|118|2.5|13.1|5.9|d100 a225 r15 p120 A300
2023|Perunasose, vesi, perunasosejauheesta|65|1|12.7|0.7|d85 a200 r12 p125 A300
2024|Lohkoperuna|149|2.3|19.3|6.5|a200 p125 A275
2025|Ranskanperuna, uunissa kypsennetty|260|4.5|44.2|6.6|d50 a180 p125 A250
2028|Peruna-pinaattisose|80|2|12.4|2.1|d85 a200 r12 p125 A300
2029|Perunasose, kevytmaito|86|2.1|13|2.4|d85 a200 r12 p125 A300
2030|Röstiperuna|150|2.4|18.7|6.7|k55 a150 p120 A200
2031|Juustoröstiperuna|178|6.2|15.2|9.9|k55 a150 p120 A200
2033|Peruna, kuorittu, keitetty, suolaa|76|1.9|15.4|0.2|k60 a180 p120 A240
3000|Porkkana, paistettu|90|0.7|6.3|6.3|a100 p40 A200
3001|Porkkanasurvos|40|1.1|6.7|0.3|d100 a100 r15 p40 A200
3002|Porkkanamuhennos|50|0.9|5.8|2.1|d100 a100 r15 p40 A200
3003|Porkkanasosekeitto, vesi|25|0.3|2.6|1.1|d100 a350 r15 p200 A400
3004|Porkkanasosekeitto, maito|19|0.6|3|0.2|d100 a350 r15 p200 A400
3005|Porkkanalaatikko, kevytmaito|121|4.1|17.7|3.1|a125 p100 A150
3006|Porkkanaohukainen, kevytmaito|163|5.7|17.7|7.4|k15 a150 p100 A200
3009|Lanttu, haudutettu|83|1.1|5.2|6.1|d100 a100 r15 p40 A200
3010|Lanttusurvos|45|1.3|5.7|1.5|d100 a100 r15 p40 A200
3014|Lanttupiirakka, lanttusurvos, ruiskuori|101|3.1|18.2|0.7|a120 p80 A160
3015|Hapanlohko, nauris, peruna, kerma, ruisjauhot|43|1.1|5.7|1.5|a200 p100 A300
3016|Punajuuripihvi, kasvispihvi, paistettu|138|4.2|15.5|6|k50 a150 p100 A225
3017|Rosolli, ei kastiketta, ei silliä|38|0.9|7.8|0.2|d50 a80 r16 p40 A140
3021|Punajuurikeitto, kasviskeitto|35|0.7|3.4|2|d100 a350 r15 p200 A400
3022|Palsternakkamuhennos|78|1.3|10.5|2.7|d100 a100 p40 A200
3023|Maa-artisokkakeitto, kerma|62|0.9|4.9|3.7|d100 a350 r15 p200 A400
3024|Sellerimuhennos|61|2.4|7.5|2|d100 a100 p40 A200
3025|Mustajuurimuhennos|112|0.7|12.2|4.9|d100 a100 p40 A200
3026|Peruna-kasvispata, porkkana, lanttu, kukkakaali|85|2.8|12.5|1.9|d100 a300 p200 A400
3027|Ohukainen, kasvistäyte, kevytmaito|155|6.1|16.9|6.5|k210 a200 p100 A300
3030|Parsa, voisulaa|46|2.9|2|2.2|a100 p40 A200
3034|Munakoiso, paistettu|186|0.4|2.5|19.1|a100 p40 A200
3040|Maissinjyvä, keitetty, suolaton|128|2.7|24.3|1.3|a60 p40 A100
3200|Kaali, valkokaali, paistettu|84|1.4|4.6|6.2|d110 a80 p40 A200
3201|Kaalikeitto, ruskistettu kaali, ei lihaa|50|0.9|3|3.5|d100 a350 r15 t5 p200 A400
3202|Kaali-perunakeitto, ei lihaa|18|0.6|3.3|0.1|d100 a350 r15 p200 A400
3204|Hapankaali|28|1.1|4.3|0.2|d60 a80 r12 p40 A150
3206|Punakaalimuhennos, haudutettu punakaali|98|1.4|9.8|5.5|d110 a100 p40 A200
3207|Kukkakaalisosekeitto, kerma|56|1.5|2.6|4|d100 a350 r15 p200 A400
3208|Kukkakaalimuhennos|78|3.1|7.7|3.5|d100 a100 p40 A200
3209|Kukkakaali, kuorrutettu, kevytmaito, kukkakaaligratiini|95|4.8|5|5.8|d100 a180 p90 A280
3212|Parsakaalimuhennos|85|4.7|7.6|3.5|d100 a100 p40 A200
3213|Ruusukaalikeitto, kerma|36|1|1.5|2.7|d100 a350 r15 p200 A400
3214|Kyssäkaalimuhennos|80|2.4|8.9|3.5|d100 a100 p40 A200
3215|Pinaattikeitto|57|2.5|4.8|2.9|d100 a350 r15 p200 A400
3216|Pinaattimuhennos, kevytmaito|74|2.9|6.2|4|d100 a100 p40 A200
3219|Pinaattiohukainen, kevytmaito|146|6|16|6.2|k15 a150 p100 A200
3222|Pinaatti-riisilaatikko, kevytmaito|82|3.6|11.4|2.2|a300 p200 A400
3224|Nokkosmuhennos, kevytmaito|87|4.5|6.7|4.2|d100 a100 p40 A200
3230|Sipuli, paistettu|102|1.3|4.9|8.3|d70 a60 p40 A100
3231|Sipuli, paistettu, haudutettu, kasvisliemi, siirappi|81|1.3|6.8|5|d70 a100 p40 A200
3232|Purjo, paistettu, haudutettu, kasvisliemi, siirappi|74|1.8|4.5|5|d70 a100 p40 A200
3233|Sipulikeitto, juustokuorrutettu|42|2|2.9|2.3|d100 a350 r15 p200 A400
3234|Sipulimuhennos, kevytmaito|70|2.4|7.3|3.1|d100 a100 r15 p40 A200
3237|Hillosipulisäilyke|49|1.2|9.5|0.2|k2 d70 a30 p15 A60
3238|Kiisseli, raparperikeitto|81|0.2|19.1|0|d100 a150 r15 p100 A200
3239|Parsakeitto, säilykeparsa|74|1.6|2.8|6.1|d100 a350 r15 p200 A400
3240|Sieni, paistettu|97|2.2|3.5|7.8|d80 a150 r20 p80 A200
3241|Sienikeitto, kermaa|83|1.8|3.3|6.7|d100 a350 r15 t5 p200 A400
3242|Sienikastike/muhennos, kevytmaito, kerma|139|2.8|6.6|10.8|d100 a200 r15 t5 p150 A250
3245|Sienikastike, vesi, rasvasuurus|55|1.3|3.8|3.7|d100 a200 r15 t5 p150 A250
3246|Sieni-sipulihakkelus|25|1.5|2.8|0.4|d80 a80 r16 p40 A200
3247|Salaatti, sienisalaatti, kerma|103|1.6|2.8|9.3|d75 a60 p50 A70
3249|Perunalaatikko, sieni-perunalaatikko, munamaito|84|2.9|9.3|3.6|a300 p200 A400
3250|Sieni-ohrasuurimolaatikko|60|1.9|5.7|3.1|a300 p200 A400
3253|Pannukakku, sienipannukakku|129|6.1|17.2|3.6|a170 p85 A250
3254|Sieni-juurespata, peruna, juurekset|60|1.5|9.1|1.5|a300 p200 A400
3255|Sieniohukainen, kevytmaito|187|5.5|15.4|11.3|k30 s20 i50 a150 p100 A200
3259|Herkkusienikeitto|49|1.5|1.5|3.8|d100 a350 r15 p200 A400
3260|Herkkusienimuhennos, kevytmaito|150|3.1|5.9|12.2|d100 a200 r15 t5 p150 A250
3264|Kurpitsamuhennos|75|2.6|7.8|3.4|d100 a100 r15 p40 A200
3265|Tomaattikeitto|37|0.6|3.5|2.1|d100 a350 r15 p200 A400
3266|Tomaatti, täytetty, sienitäyte, korppujauhoa|85|1.2|4.5|6.5|k120 a150 p100 A300
3267|Kesäkeitto|36|1.5|5.2|0.8|d100 a350 r15 p200 A400
3268|Kasvissosekeitto, maito|31|0.9|4.7|0.6|d100 a350 r15 p200 A400
3269|Sekavihannesmuhennos, kevytmaito|69|3.1|6.2|3|d100 a100 r15 p40 A200
3272|Juuressurvos, kevytmaito, vehnäjauhoa|63|1.4|5.7|3.4|d100 a200 r15 t5 p125 A300
3275|Vihannesmunavuoka|73|5|3.5|4|d100 a300 r15 p200 A400
3276|Perunalaatikko, kasvislaatikko, keittojuurekset, kevytmaito|78|3.6|9.9|2.2|d100 a300 r20 p200 A400
3279|Risotto, kasvisrisotto|76|1.7|13.4|1.4|a350 p300 A400
3280|Kasvispihvi/pyörykkä, paistettu|130|4.2|14.6|5.5|a150 p100 A225
3282|Salaatti, porkkana-appelsiini, raaste|37|0.6|6.6|0.2|d80 a125 p50 A150
3283|Salaatti, porkkana-ananas, raaste|45|0.6|8.9|0.2|d80 a125 p50 A150
3284|Salaatti, porkkana-omena, raaste|35|0.5|6.4|0.2|d50 a125 p50 A150
3285|Salaatti, porkkana-puolukka, raaste|38|0.6|6.5|0.3|d80 a125 p50 A150
3286|Salaatti, porkkana-raejuusto, raaste|62|8.2|4|1.1|a125 p50 A150
3287|Salaatti, porkkana-kurpitsa, raaste|50|0.7|10.1|0.2|d80 a125 p50 A150
3288|Salaatti, porkkana-lanttu, raaste|31|0.8|5.1|0.2|d50 a125 p50 A150
3289|Salaatti, lanttu-rusina, raaste|55|1.2|10.2|0.3|a125 p50 A150
3290|Salaatti, lanttu-ananas, raaste|42|0.8|8.2|0.2|d80 a125 p50 A150
3291|Salaatti, lanttu-appelsiini-rusina, raaste|59|1.1|11.2|0.3|d80 a125 p50 A150
3292|Salaatti, punajuuri-omena|38|0.6|7.5|0.1|d60 a75 p50 A100
3293|Salaatti, punajuuri-sieni-sipuli|31|1.4|4.8|0.3|d60 a75 p50 A100
3295|Salaatti, kaali-puolukka|34|1|5.5|0.3|d60 a125 p50 A150
3296|Salaatti, kaali-punajuuri|33|1.1|5.5|0.2|d60 a125 p50 A150
3297|Salaatti, kaali-kurpitsa|43|1|7.9|0.2|d60 a125 p50 A150
3298|Salaatti, kaali-ananas|42|1|7.8|0.2|d60 a125 p50 A150
3299|Salaatti, kaali-kurkku-purjo|23|1.1|3.1|0.2|d60 a125 p50 A150
3300|Salaatti, kaali-porkkana-appelsiini|33|0.8|5.6|0.2|d70 a125 p50 A150
3301|Salaatti, kaali-omena-maustekurkku|30|0.9|4.8|0.2|d60 a125 p50 A150
3302|Salaatti, kaali-herne-maissi-paprika|51|2.2|8.1|0.5|d60 a125 p50 A150
3303|Salaatti, punakaali-ananas|45|1.1|8.7|0.2|d60 a125 p50 A150
3305|Salaatti, punakaali-puolukka|33|1.2|5.1|0.3|d60 a125 p50 A150
3306|Salaatti, punakaali-omena|30|1.1|4.9|0.2|d60 a125 p50 A150
3307|Salaatti, lehtisalaatti-kurkku-tomaatti, vihersekasalaatti|16|0.7|2.1|0.2|d60 a125 p50 A150
3308|Salaatti, tomaatti-sipuli|26|0.8|4|0.3|d60 a125 p50 A150
3309|Salaatti, tomaatti-papu-sipuli|29|1.3|4.2|0.3|a125 p50 A150
3310|Salaatti, kiinankaali-ananas|40|0.8|8|0.2|a125 p50 A150
3311|Salaatti, kiinankaali-sipuli|22|1.1|3.1|0.3|a125 p50 A150
3312|Salaatti, kiinankaali-kurkku-tomaatti|17|0.7|2.4|0.2|a125 p50 A150
3313|Salaatti, kiinankaali-herne-maissi-paprika|45|2.1|7|0.5|a125 p50 A150
3314|Salaatti, raejuusto-herne-maissi-paprika|89|9.8|8.3|1.5|a125 p50 A150
3315|Salaatti, kiinankaali-kurkku-tomaatti, ranskalainen kastike|58|0.7|3.2|4.4|d60 a125 p50 A150
3316|Salaatti, lehtisalaatti-kurkku-tomaatti, ranskalainen kastike|66|0.6|3.2|5.3|d60 a125 p50 A150
3318|Salaatti, italiansalaatti, majoneesikastike|206|3|6.6|18.7|d110 a80 r20 p20 A170
3319|Vihanneskeitto, vesi|25|0.9|4.7|0.1|d100 a350 r15 p200 A400
3320|Salaatti, majoneesisalaatti, majoneesikastike, keskiarvo|143|1.7|7.9|11.4|d90 a80 r15 p20 A170
3321|Pussikeitto, tuotekeskiarvo|47|1.5|5.2|2|d100 a350 r15 p200 A400
3322|Kasviskastike, tomaattinen|34|0.8|3.1|1.7|d100 a200 r15 p150 A250
3323|Pestokastike, yrttikastike|472|8|1.4|48.5|d100 a30 r15 p15 A60
3324|Ratatouille, vihanneshöystö, kasvispata, kasvislisäke|45|0.9|4|2.2|d100 a100 r15 p40 A200
3325|Pyttipannu, kasvispyttipannu, sienet|62|1.6|7|2.6|d80 a230 p120 A300
3326|Lasagne, kasvislasagne|113|4.2|12.2|4.9|d120 a300 r18 p220 A350
3327|Moussaka, jauheliha-munakoisovuoka, sika-nauta|99|4.3|7.6|5.4|d100 a300 p220 A350
3328|Kylmä kastike, avokadokastike, guacamole|159|2.2|1.5|15|a50 p30 A80
3329|Ateriasalaatti, kreikkalainen, fetajuustosalaatti, öljykastike|96|2.6|1.7|8.9|d75 a250 p200 A300
3331|Sipulipiirakka, muropohja|239|6.5|14.9|16.7|k115 s80 i150 a120 p80 A160
3332|Feta-pinaattipiirakka, muropohja, kermaviili|214|6.4|12.3|15.2|k115 s80 i150 a120 p80 A160
3333|Ateriasalaatti, kreikkalainen, fetajuustosalaatti, ei kastiketta|69|2.8|1.7|5.8|d75 a250 p200 A300
3334|Herkkusieni, paistettu|100|2.5|0.4|9.6|a150 p80 A200
3336|Kasviskastike, tomaattinen, papuja, kasviksia|75|3.5|8.8|2.3|d100 a200 r15 p150 A250
3337|Salaatti, perunasalaatti, majoneesikastike|164|1.6|9.9|12.9|d90 a80 r15 p20 A170
3341|Porkkana, keitetty, suolaa|33|0.6|5.6|0.2|k60 d50 a60 r10 p40 A100
3342|Kukkakaali, keitetty, suolaton|24|1.8|2.2|0.3|k400 d55 a100 p50 A150
3343|Parsakaali, keitetty, suolaton|35|4.6|1.9|0.3|k50 i80 d55 a50 p25 A80
3344|Ruusukaali, keitetty, suolaton|24|1.4|1.9|0.5|k15 a80 p40 A125
3345|Sekavihannes, keitetty, suolaton|28|2.3|2.9|0.2|d60 a80 p50 A110
3346|Kukkakaali, keitetty, suolaa|24|1.8|2.2|0.3|k400 d55 a100 p50 A150
3347|Parsakaali, keitetty, suolaa|35|4.6|1.9|0.3|k50 i80 d55 a50 p25 A80
3348|Salaatti, jäävuorisalaatti, tomaatti, kurkku, ranskalainen kastike|56|0.7|2.9|4.4|d60 a125 p50 A150
3349|Ruusukaali, keitetty, suolaa|24|1.4|1.9|0.5|k15 a80 p40 A125
3350|Sekavihannes, keitetty, suolaa|28|2.2|2.9|0.2|d60 a80 p50 A110
3351|Punajuuri, keitetty, suolaa|39|1|7|0.2|k80 a60 p40 A100
3352|Porkkana, keitetty, suolaa ja öljyä|45|0.6|5.6|1.6|k60 d50 a60 p40 A100
3355|Juurespatee, porkkana, lanttu, peruna|130|4.1|8.4|8.6|a80 p40 A120
3356|Lanttu, keitetty, suolaa|29|1|4.7|0.3|d50 a60 p40 A100
3360|Salaatti, salaattipöydän antimet, tavanomainen, keskiarvo|63|0.9|6.3|3.6|d60 a125 p50 A150
3365|Ateriasalaatti, juustosalaatti, kotijuusto, öljykastike|114|4.9|3.4|8.6|d75 a250 p200 A300
3368|Korvasienikeitto, kerma|116|1.5|3.3|10|d100 a350 r15 p200 A400
3700|Pakastekasvissekoitus, herne-maissi-paprikasekoitus, keitetty|82|3.1|13.1|0.8|d60 a80 p50 A110
3701|Hernemuhennos, maito, tuoreet herneet|104|5.8|12.2|2.8|d100 a100 p50 A150
3703|Hernemuhennos, kuivatut herneet|78|4.8|7.2|2.1|d100 a100 r15 p50 A150
3704|Papumuhennos, maito, tuoreet pavut|72|2.9|8.3|2.4|d100 a100 p40 A200
3705|Papumuhennos, vesi, kuivatut pavut|202|11.2|24.9|3.9|d100 a100 p40 A200
3707|Pähkinämureke/pyörykkä|155|3|17|7.7|a120 p100 A150
3708|Salaatti, kiinankaali-kurkku-tomaatti, kotitekoinen ranskalainen kastike|59|0.6|3.3|4.6|d60 a125 p50 A150
3709|Salaatti, lehtisalaatti-kurkku-tomaatti, kotitekoinen ranskalainen kastike|58|0.6|3|4.6|d60 a125 p50 A150
3710|Soijapapu, keitetty, suolaton|168|16.1|4.6|8|d75 a75 p60 A90
3711|Linssikeitto|71|4|8.5|1.8|d100 a350 r15 p200 A400
3712|Papu-kesäkurpitsakeitto|49|1.8|3.4|2.8|d100 a350 r15 p200 A400
3713|Papupata|146|9.2|15.6|3.3|d110 a300 p200 A400
3714|Soijapihvi, paistettu|176|7.8|11.9|9.9|a150 p100 A225
3716|Korvasieni, keitetty, suolaton|23|2.4|0.6|0.6|a150 p80 A200
3717|Kasvis-sienipiirakka, juustokuorrute, voitaikinapohja|265|6.4|14.6|19.8|k115 s80 i150 a120 p80 A160
3799|Kesäkurpitsa, täytetty, kasviksia, herkkusieniä|86|4|3.1|6|a150 p100 A300
3800|Kesäkurpitsa, täytetty, jauheliha, paprika, tomaatti|91|4.2|3.3|6.6|a150 p100 A300
3801|Munakoiso, täytetty, sieni, paprika, tomaatti|36|1.8|3.1|1.2|a150 p100 A300
4000|Kiisseli, omenakeitto, tuoreet omenat|32|0.1|7.2|0|d100 a150 r15 p100 A200
4001|Kiisseli, omenakeitto, kuivatut omenat|61|0.1|14.2|0|d100 a150 r15 p100 A200
4002|Omena-kaurahiutalepaistos|152|1.7|18.8|7.2|d100 a120 p80 A160
4005|Kiisseli, luumukeitto|88|1.4|17.5|0.3|d100 a150 r15 p100 A200
4006|Kiisseli, luumu-riisikeitto|75|0.6|16.7|0.1|d100 a150 r15 p100 A200
4007|Luumukohokas|124|4.8|22.1|0.7|a80 p40 A120
4008|Kiisseli, aprikoosikeitto|71|0.6|16.1|0.1|d100 a150 r15 p100 A200
4009|Kiisseli, ruusunmarjakeitto|85|0.1|20.3|0|d100 a150 r15 p100 A200
4010|Kiisseli, appelsiinikeitto|50|0.2|11.7|0|d100 a150 r15 p100 A200
4011|Appelsiiniriisi|121|1.3|15.6|5.5|a150 p100 A200
4012|Kiisseli, sekahedelmäkeitto|58|0.5|12.7|0.1|d100 a150 r15 p100 A200
4013|Kiisseli, sekahedelmäkeitto, sokeriton|42|0.5|8.9|0.1|d100 a150 r15 p100 A200
4014|Kiisseli, rusinakeitto|105|0.6|23.3|0.1|d100 a150 r15 p100 A200
4015|Hedelmäsalaatti, appelsiini, banaani, omena, viinirypäle|51|0.5|10.7|0.2|d70 a140 p80 A250
4016|Hedelmäsalaatti, appelsiini, banaani, omena, persikka|57|0.5|12.2|0.2|d70 a140 p80 A250
4017|Hedelmäsalaatti, sokeriton, appelsiini, banaani, omena, viinirypäle|46|0.5|9.4|0.2|d70 a140 p80 A250
4018|Hedelmähyytelö, hyytelösokeri|82|0.5|18.6|0.2|d100 a150 r15 p80 A250
4019|Banaani, friteerattu, uppopaistettu|200|3.5|21.3|10.8|a120 p80 A160
4400|Kiisseli, puolukkakeitto|54|0.1|12.5|0.2|d100 a150 r15 p100 A200
4401|Puolukkasurvos, sokeroitu|138|0.4|31.6|0.5|d100 a40 r15 t5 p17 A80
4402|Kiisseli, karpalokeitto|72|0.1|16.9|0.1|d100 a150 r15 p100 A200
4403|Mustikkasurvos, tuore, sokeroitu|99|0.7|19.2|1|d100 a40 r15 t5 p17 A80
4404|Kiisseli, mustikkakeitto|57|0.2|12.8|0.2|d100 a150 r15 p100 A200
4405|Kiisseli, mustaherukkakeitto|59|0.3|12.5|0.2|d100 a150 r15 p100 A200
4406|Kiisseli, punaherukkakeitto|55|0.3|12.1|0.1|d100 a150 r15 p100 A200
4407|Mansikkasurvos tuore, sokeroitu|79|0.5|16.5|0.3|d100 a40 r15 t5 p17 A80
4408|Vadelmasurvos, tuore, sokeroitu|83|0.9|15.1|0.7|d100 a40 r15 t5 p17 A80
4409|Mehuhyytelö|85|2.8|17.6|0.2|d100 a150 r15 p80 A250
4410|Kiisseli, marjakeitto|54|0.2|12.1|0.1|d100 a150 r15 p100 A200
4411|Kiisseli, marjakeitto, sokeriton|30|0.2|6|0.1|d100 a150 r15 p100 A200
4412|Marjavaahto, marjat, kerma, muna|145|2.3|9.1|10.4|a150 p80 A250
4413|Sorbetti, marjasorbetti, kotitekoinen|53|1.9|9.5|0.2|d70 a65 p30 A125
4415|Marjatalkkuna|124|2.4|22|1.4|a140 p80 A250
4416|Kiisseli, marjakeitto, fruktoosilla makeutettu|29|0.2|5.8|0.2|d100 a150 r15 p100 A200
4419|Sorbetti, vadelmasorbetti, kotitekoinen|85|0.4|18.3|0.3|d70 a65 p30 A125
4420|Marjahyytelö, marjat, hyytelösokeri|74|0.6|15.1|0.4|d100 a150 p80 A250
4421|Puolukkasurvos, sokeriton|49|0.5|8.9|0.7|d100 a40 r15 t5 p17 A80
5000|Salaatinkastike, ranskalainen, ravintolakastike, öljy, keltuainen, sokeri, suola|778|1.3|9.1|83.3|d95 a25 r14 t4.5 p10 A40
5001|Majoneesi, kotitekoinen|744|3.1|0.2|82.6|d95 a25 r15 p10 A40
5002|Tillikastike, valkoviiniä|108|1.7|8.5|4.3|d100 a100 r15 p50 A150
5003|Salaatinkastike, ranskalainen, kotitekoinen, öljy, mehu, sokeri ja suola|436|0.1|11.1|44.1|d95 a25 r14 t4.5 p10 A40
5004|Salaatinkastike, sinappinen, öljy, mehu, etikka|304|0.8|5.4|31|d95 a25 r14 t4.5 p10 A40
5005|Salaatinkastike, ranskalainen, öljy ja etikka|668|0|0.1|74.9|d95 a25 r14 t4.5 p10 A40
5006|Kylmä kastike, tartarkastike, majoneesipohjainen|527|2.4|2.9|57|d100 a40 r15 p20 A100
5007|Voileipäpikkelssi|496|1.8|4.2|53.6|d120 a25 r18 p10 A40
5008|Maustekastike, grillauskastike|573|1|2.9|62.2|d100 a15 r15 t5 p5 A30
5009|Bearnaisekastike|407|3.2|1.1|42.3|d90 a100 r13.5 p50 A150
5010|Maustekastike, etikkainen, säilöntäliemi|123|0|28.2|0|d100 a15 r15 t5 p5 A30
5900|Ruoanvalmistusrasva, keskiarvo|788|0.2|0.2|88.9|d95 a6 r14 t4.5 p3 A10
5901|Pulla- ja piirakkarasva, voita 50%, margariinia 50%|719|0.8|0.6|80.7|a6 p3 A10
5904|Voitaikinarasva|719|0.9|0.4|80.7|a6 p3 A10
5905|Pikkuleipärasva, 75% voita, 25% leipomoteollisuusmargariinia|723|1|0.6|81|a6 p3 A10
5906|Leipärasva, leivontaan|709|0.3|0|80|a6 p3 A10
5907|Teollisuusuppopaistorasva|884|0|0|100|a6 p3 A10
5917|Yrttilevite, tuorejuusto, margariini, valkosipuli|384|2.4|3|40.6|d100 a15 r15 p7 A25
6000|Kiisseli, maitokiisseli, kevytmaito, kananmuna|91|3.8|13.6|2.2|d100 a150 r15 p100 A200
6001|Kiisseli, maitokiisseli, kevytmaito, sokeriton|74|3.9|9.7|2.1|d100 a150 r15 p100 A200
6002|Kiisseli, suklaakiisseli, kevytmaito|93|3.2|14.9|2|d100 a150 r15 p100 A200
6003|Kiisseli, suklaakiisseli, sokeriton|79|3.8|10.2|2.3|d100 a150 r15 p100 A200
6004|Kiisseli, maissikiisseli|93|4.3|13.1|2.5|d100 a150 r15 p100 A200
6006|Kermavaahto, sokeroitu, kotitekoinen|335|1.9|9.1|32.8|d50 a25 r7 p10 A50
6007|Kaakaojuoma, sokeroitu, kevytmaito|56|3.1|7|1.6|d100 a250 r15 t5 p170 A450
6008|Kaakaojuoma, sokeriton, kevytmaito|55|3.5|5|2.1|d100 a250 r15 t5 p170 A450
6009|Marjamaito|68|2.3|11.1|1.2|a140 p80 A250
6010|Pirtelö, marjapirtelö, kevytmaito, kermajäätelö|58|2.8|6.2|2.2|d100 a400 r15 t5 p250 A500
6011|Pirtelö, banaanipirtelö, kevytmaito, kermajäätelö|63|2.8|7.8|2.1|d100 a400 r15 t5 p250 A500
6012|Pirtelö, mokka-/suklaapirtelö, kevytmaito, kermajäätelö|63|3.3|6|2.7|d100 a400 r15 t5 p250 A500
6015|Rahka, marjarahka, kuohukermaa, kotitekoinen|172|3.9|16.8|9.4|d100 a180 r15 p125 A250
6016|Rahka, hedelmärahka, kuohukermaa, kotitekoinen|154|3.9|13.6|9.1|d100 a180 r15 p125 A250
6017|Pasha|350|5.2|22.7|26.4|a150 p100 A200
6018|Vanukas, vaniljavanukas, kermavanukas, kotitekoinen|212|5|17.8|13.5|d100 a150 r15 t5 p100 A200
6019|Vanukas, suklaavanukas, kermavanukas, kotitekoinen|216|5.3|17.6|13.7|d100 a150 r15 t5 p100 A200
6022|Luumu-kermahyytelö|227|2.2|20.6|14.5|d100 a150 r15 p100 A200
6023|Sitruunavaahto, kerma, muna, sitruuna, sokeri, liivate|259|5.1|10.9|21.7|a100 p80 A200
6024|Vanukas, suklaavaahto|288|5.4|11.2|24.6|a150 p100 A200
6025|Salaatinkastike, kermakastike|318|2.1|7.1|31.7|d95 a25 r14 t4.5 p10 A40
6026|Juusto, uunijuusto, rasvaa 3,5 %, ternimaidosta|70|4.9|4.9|3.4|d100 a40 r15 p20 A80
6027|Juustokeitto, kasvisliemi, juusto, vehnäjauho|89|4.6|2.3|6.9|d100 a150 r15 t5 p100 A200
6028|Juustokohokas, kevytmaito, vehnäjauho, muna|202|12.6|5.8|14.3|d80 a80 p40 A130
6037|Kylmä kastike, kermaviilikastike|151|2.4|9.9|11.1|d100 a35 r15 t5 p20 A50
6040|Sinihomejuustokastike, rasva-jauhosuurus|200|7.6|5.7|16.1|d100 a125 r15 p100 A150
6041|Ateriasalaatti, juustosalaatti, kermaviilikastike|113|6.9|2.1|8.3|d75 a250 p200 A300
6042|Juustopiirakka, muropohja, sinihomejuusto|487|10.6|23.4|39.1|k115 s80 i150 a120 p80 A160
6043|Kermavaahto, sokeroitu, vl|365|1.8|8.8|35.6|d50 a25 r7 p10 A50
6045|Kylmä kastike, kermaviilikastike, sinappinen|129|2.8|4.5|10.9|d100 a100 r15 t5 p40 A200
6048|Kylmä kastike, tsatsiki, kreikkalainen jogurttikastike|44|1.8|3|2.4|d100 a100 r15 p40 A200
6050|Kuorrutuskastike, maito ja juusto, esim. kasviksille|209|10.3|9.5|14.4|d100 a150 r15 t5 p100 A200
6051|Kaakaojuoma, kylmä, kevytmaito, sokeroitu|56|3.1|7|1.6|d100 a250 r15 t5 p170 A450
7000|Sianliha, keitetty, suolaa|276|26.7|0|18.9|a120 p100 A150
7001|Pekoni, paistettu|471|19.4|0|44.4|k17 a75 p40 A150
7003|Siankinkku, rasvoineen, uunissa|305|26.5|0|22.3|k35 a100 p80 A200
7005|Sianpotka/sorkka, haudutettu|207|23.4|0|12.7|a120 p100 A150
7006|Sianpaisti, tirripaisti, sianlapa, uunissa|303|26.5|0|22.1|a120 p100 A150
7007|Porsaankyljys, leivitetty, paistettu|345|18.6|10.8|25.4|a125 p100 A175
7008|Porsaankyljys, grillattu|356|25.4|0|28.6|a125 p100 A175
7009|Lihakastike, ruskea kastike, siankylki, ei rasvaa|185|8.1|2.4|16.1|a200 p150 A250
7010|Hernekeitto, keskirasvainen sianliha|81|7|5.5|2.5|d100 a350 p200 A400
7012|Pannukakku, silavapannukakku|194|8.6|15.4|10.7|a170 p85 A250
7013|Minestronekeitto|40|2.1|5.2|0.8|d100 a350 r15 p200 A400
7015|Jauheliha, sika-nauta, paistettu|357|23|0|29.8|d75 a100 p60 A170
7016|Jauhelihakastike, ruskea kastike, sika-nauta, rasvaa|168|9.7|2.1|13.5|d100 a180 r15 t5 p100 A250
7017|Jauhelihakastike, ruskea kastike, naudanpaisti, rasvaa|110|11.1|2.1|6.3|d100 a180 r15 t5 p100 A250
7021|Jauhelihakastike, tomaattipyree, sika-nauta, suurustettu|178|10.4|2.9|13.9|d100 a180 r15 t5 p100 A250
7022|Lihapulla, sika-nauta, paistettu|295|16.6|6.2|22.8|k30 s20 i40 a120 p90 A150
7023|Lihapulla, sika-nauta, keitetty|271|17.4|6.5|19.6|k30 s20 i40 a120 p90 A150
7024|Lihapulla, sika-nauta, uunissa|271|17.4|6.5|19.6|k30 s20 i40 a120 p90 A150
7025|Lihapulla, naudanpaisti, paistettu|205|18.3|6.4|11.8|k30 s20 i40 a120 p90 A150
7026|Lihapulla, hirvenliha, paistettu|201|18|6.6|11.2|a120 p90 A150
7027|Lihapulla, poronliha, paistettu|243|16.4|8.1|15.8|k30 s20 i40 a120 p90 A150
7029|Jauhelihapihvi, sika-nauta, munaton, paistettu|340|19.1|0|29.7|k65 a150 p100 A200
7031|Lihamureke, luumutäyte, sika-nauta|254|14.8|11.9|16.6|k50 a120 p100 A150
7033|Lihamureke, sekavihannestäyte, sika-nauta, kerma|248|14.2|6.4|18.2|k50 a120 p100 A150
7034|Poronlihamureke|183|16.5|8.1|9|a120 p100 A150
7035|Jauhelihakeitto, sika-nauta|71|3.8|3.7|4.3|d100 a350 r15 p200 A400
7036|Kaalipata, jauheliha, sika-nauta, peruna|73|3.4|5.4|3.9|d100 a300 r15 p250 A350
7037|Kaalipata, jauheliha, sika-nauta, riisi|99|4.6|5.6|6.2|d100 a300 r15 p250 A350
7038|Jauheliha-kasvispata, sika-nauta|143|7.8|7.1|9|d100 a180 r15 p100 A250
7039|Jauheliha-makaronimuhennos, sika-nauta|139|6.3|12.6|6.9|a300 p250 A350
7040|Risotto, jauheliha-kasvisrisotto, sika-nauta|122|5|13.7|5|a350 p300 A400
7041|Perunalaatikko, jauheliha-perunalaatikko, sika-nauta, maito|125|6.9|9.5|6.4|a300 p250 A350
7042|Perunalaatikko, jauheliha-perunalaatikko, naudanpaisti, maito|105|7.7|9.6|3.7|a300 p250 A350
7043|Perunalaatikko, liha-perunasoselaatikko, sika-nautajauheliha, kevytmaito|124|6.1|10.6|6.1|a300 p200 A400
7044|Makaronilaatikko, liha-makaronilaatikko, sika-nauta, kevytmaito|122|7.1|8.9|6.3|a300 p250 A350
7045|Makaronilaatikko, liha-makaronilaatikko, naudanpaisti, kevytmaito|102|7.8|9|3.7|a300 p250 A350
7047|Kaalilaatikko, sika-nauta, kevytmaito|134|6.3|12.5|6.2|a300 p250 A350
7048|Kaalilaatikko, naudanpaisti, kevytmaito|110|7.2|12.7|3|a300 p250 A350
7049|Kaalilaatikko, sika-nauta, porkkana, lihaliemi|105|4.3|3.9|7.7|a300 p250 A350
7050|Kaalilaatikko, naudanpaisti, porkkana, lihaliemi|86|5|3.9|5.2|a300 p250 A350
7051|Kaalikääryle, sika-nauta|175|6|8.6|12.5|k115 a225 p110 A330
7053|Sipuli, täytetty, riisi, sika-nautajauheliha|135|5.2|13.5|6.3|a150 p100 A300
7054|Paprika, täytetty, riisi, jauheliha, sipuli|121|4.6|12.3|5.6|a150 p100 A300
7055|Ohukainen, jauhelihatäyte, sika-nauta, kevytmaito|198|9.1|13.4|11.8|k210 a200 p100 A300
7058|Munakas, jauhelihamunakas, sika-nauta|207|13.9|0.7|16.6|a200 p100 A300
7059|Pasta, täytepasta, ravioli, jauhelihatäyte, keitetty|225|8.4|26.5|9|k9 d80 a175 p135 A200
7060|Liha-riisipasteija|355|8.3|27.9|23.2|k75 a80 p40 A130
7063|Lihapata, jauheliha, lihaliemi, kasviksia|144|7.5|3.2|11.1|d100 a300 r15 p200 A400
7065|Lasagne, sika-nauta|167|8|13.5|8.7|d120 a300 r18 p220 A350
7067|Lihakastike, ruskea kastike, sianlapa, ei rasvaa|124|10.2|2.4|8.2|a200 p150 A250
7068|Perunalaatikko, liha-perunalaatikko, sianliha, kevytmaito|123|7.6|8.9|6.1|a300 p250 A350
7069|Jauhelihapihvi, sika-nauta, paistettu|278|14.4|5.4|22.3|k65 a150 p100 A200
7070|Hampurilainen, kerroshampurilainen|275|15|13.2|18.6|k250 s175 i395 a250 p175 A395
7071|Hampurilainen, kanahampurilainen, vehnäsämpylä|263|8.9|20.5|16.8|k200 a200 p100 A300
7072|Hampurilainen, kalahampurilainen|306|12.8|18.9|20.6|k120 a120 p60 A240
7073|Canneloni, tonnikalatäyte|127|10.4|11.7|4.1|a300 p220 A350
7074|Canneloni, sika-nautajauhelihatäyte|132|6.4|10.9|6.9|a300 p220 A350
7075|Makaronilaatikko, liha-makaronilaatikko, sika-nauta, kevytmaito, tumma makaroni|124|7.4|8.9|6.4|a300 p250 A350
7076|Siankinkku, rasvaton, uunissa|171|29.4|0|5.8|k35 a100 p80 A200
7078|Jauhelihakeitto, naudanpaisti|54|4.6|3.9|2|d100 a350 r15 t5 p200 A400
7080|Lihapulla, naudanpaisti, kermaa, uunissa|192|18.5|6.4|10.1|k30 s20 i40 a120 p90 A150
7081|Lihapulla, sieni-lihapulla, naudanpaisti, paistettu|184|11.8|7.7|11.4|k30 s20 i40 a120 p90 A150
7082|Jauhelihakastike, tomaattipyree, naudanpaisti, suurustettu|118|11.8|2.9|6.5|d100 a180 r15 t5 p100 A250
7083|Porsaanpaisti, vähärasvainen|161|27.8|0|5.5|a120 p100 A150
7084|Porsaanleike, leivitetty, paistettu|234|21.4|11.6|11.1|a175 p150 A195
7085|Naudanlihapihvi, paistettu|199|28.9|0|9.3|a150 p120 A200
7086|Jauheliha, naudanpaisti, paistettu ilman rasvaa|208|26.6|0|11.3|d75 a100 p60 A170
7087|Sian lämminsavukylki, rasvainen|440|19.5|0|40.8|a125 p100 A175
7088|Jauhelihakastike, ruskea kastike, naudanliha 17 %, ei rasvaa|134|10.7|2.2|9.2|d100 a180 r15 p100 A250
7089|Lihapulla, naudanliha, uunissa|239|18.6|6.5|15.4|k30 s20 i40 a120 p90 A150
7090|Kasslerpaisti, uunissa|289|25.3|0|21.1|a120 p100 A150
7091|Jauhelihakeitto, naudanliha|60|3.9|4|3|d100 a350 r15 p200 A400
7092|Makaronilaatikko, liha-makaronilaatikko, naudanliha, kevytmaito|114|7.3|8.9|5.3|a300 p250 A350
7093|Lasagne, naudanliha|174|8.9|14.7|8.5|a300 p220 A350
7094|Porsaankyljys, silavaton, paistettu|266|30.8|0|15.9|a125 p100 A175
7095|Porsaanfilee, sisäfilee, uunissa|167|28.1|0|6|a120 p100 A150
7096|Porsaankyljys, silavaton, grillattu|283|29.6|0.1|18.3|a125 p100 A175
7097|Lihapiirakka, sisältää soijaa|353|9.8|25.8|23.2|k120 s90 i150 a100 p50 A200
7099|Possupaisti, hedelmäinen, appelsiinituoremehu, omena|224|18.6|1.9|15.8|a150 p100 A200
7100|Porsaankyljys, smetana, uunissa|444|11.8|2.3|43.7|a125 p100 A175
7105|Grillivartaat, porsaanfilee ja kasvikset|163|11|8.7|8.8|k200 a200 p100 A300
7107|Hampurilainen, ruishampurilainen, naudanliha|183|8.7|13.9|9.6|k200 a200 p100 A300
7150|Naudanliha, keskirasvainen, keitetty|202|23.9|0|11.9|a120 p100 A150
7152|Naudanpaisti, uunissa|160|30.6|0|4.1|a120 p100 A150
7153|Lihapata, karjalanpaisti, nauta, keskirasvainen sika|112|14.7|0|5.9|a200 p150 A250
7155|Naudanlihapihvi, grillattu|160|30.5|0|4.1|a150 p120 A200
7156|Naudanlihaleike, leivitetty, paistettu|223|21.8|10.8|10.1|a175 p150 A195
7157|Naudan/vasikankyljys, leivitetty, paistettu|216|23.3|5.6|11.1|a125 p100 A175
7159|Lihakastike, ruskea kastike, naudanliha, rasvaa|104|9.2|3|6.1|a200 p150 A250
7160|Lihapata, palapaisti, ruoanvalmistuskerma, ruoanvalmistusrasva keskiarvo|117|13.1|2.6|5.9|a200 p150 A250
7161|Lihakastike, lihastroganoff|113|12.2|2.8|5.7|a200 p150 A250
7162|Lihakastike, tilliliha|95|13.7|4.2|2.5|a200 p150 A250
7163|Lihakeitto, naudanlapa|46|5.6|3.3|0.9|d100 a350 r15 p200 A400
7164|Lihakeitto, sianliha|65|5|3.3|3.3|d100 a350 r15 p200 A400
7165|Lihakeitto, naudanpaisti|45|5.7|3.3|0.8|d100 a350 r15 p200 A400
7166|Kaalikeitto, keskirasvainen nauta|47|4.5|1.9|2.1|d100 a350 r15 t5 p200 A400
7167|Kaalikeitto, naudanpaisti|49|5.2|1.8|2.1|d100 a350 r15 t5 p200 A400
7168|Kaalikeitto, perunaa, keskirasvainen nauta|49|4|3.1|2.2|d100 a350 r15 t5 p200 A400
7169|Lihapata, naudanpaisti, lihaliemi, porkkana, ruoanvalmistusrasva keskiarvo|109|11.2|2.2|6|a200 p150 A250
7170|Perunalaatikko, liha-perunalaatikko, naudanliha, lihaliemi|88|8.3|7.8|2.4|a300 p250 A350
7172|Jauhelihapihvi, naudanpaisti, munaton, paistettu|246|24.4|0|16.6|k65 a150 p100 A200
7173|Lihamureke, naudanpaisti, kerma|192|17.4|6.3|10.5|a120 p100 A150
7174|Lihapata, karjalanpaisti, nauta, sika, sisäelimiä|115|15.4|0.2|5.8|a200 p150 A250
7175|Liha-kasvispata, sianliha, peruna|118|8.4|5.8|6.6|a325 p300 A350
7176|Jauhelihakastike, chili con carne|165|9.2|6.7|10.7|d100 a180 r15 p100 A250
7177|Liha-sienimureke, sika-nauta, kerma|207|11.7|7.9|14|a120 p100 A150
7178|Naudanpaisti-kasviswokki|87|9.4|2.9|3.9|a200 p100 A350
7179|Lindströminpihvi, sika-nauta|186|9.1|7|13.4|k50 a150 p100 A200
7180|Lihakääryle, vähärasvainen, saunapalvikinkkua|148|24.6|0|5.4|k100 a175 p150 A200
7181|Naudanliha-pastakeitto, papuja, paprikaa, purjoa, porkkanaa|59|4.8|5.5|1.8|d100 a350 r15 p200 A400
7182|Jauheliha-pastakeitto, naudanliha, kasviksia|77|4.3|5.5|4|d100 a350 r15 p200 A400
7183|Jauheliha-pastakeitto, sika-nauta, kasviksia|83|4.1|5.5|4.8|d100 a350 r15 p200 A400
7184|Risotto, jauheliha-kasvisrisotto, naudanliha, 17 % rasvaa|131|6|15.5|4.6|a350 p300 A400
7186|Porsaankylki, ribsit, paistettu ilman rasvaa|471|20.9|0|43.7|a135 p90 A195
7187|Makaronilaatikko, liha-makaronilaatikko, naudanliha 7%, kevytmaito, munaton|104|8.5|7.6|4.2|a300 p250 A350
7188|Grillimakkara, paistettu rasvassa|280|11|8.9|22.5|a100 p50 A200
7189|Grillimakkara, uunissa|247|11.2|9|18.6|a100 p50 A200
7190|Jauheliha, naudan, vähärasvainen, paistettu ilman rasvaa|152|20.7|0|7.7|d75 a100 p60 A170
7191|Jauheliha, sika-nauta, paistettu ilman rasvaa|293|19.4|0|24.2|d75 a100 p60 A170
7192|Jauhelihapihvi, naudanpaisti, munaton, paistettu ilman rasvaa|206|26.4|0|11.1|k65 a150 p100 A200
7195|Naudanfilee, ulkofilee, grillattu|277|27.7|0.3|18.4|a150 p120 A200
7249|Häränlihahöystö, punaviini, ruskea kastike|123|14.8|2.3|4.8|a200 p150 A250
7251|Vasikanpaisti, uunissa|155|32|0|2.8|a120 p100 A150
7253|Vasikanpotka, haudutettu|280|28|0|18.8|a120 p100 A150
7254|Lihakastike, naudanlihaviillokki|78|11.9|2.9|1.9|a200 p150 A250
7299|Lampaanliharulla, täytetty, purjo, persilja|183|16.1|1.4|12.6|a175 p120 A250
7300|Lampaanliha, vähärasvainen, keitetty|241|25|0|15.8|a120 p100 A150
7302|Lampaan- ja sianliha, keitetty|296|23.8|0|22.5|a120 p100 A150
7304|Lammaspaisti|224|22.7|0|14.9|a120 p100 A150
7305|Lampaanpihvi, paistettu|255|22.7|0|18.4|a150 p120 A200
7306|Lampaankyljys, leivitetty|329|17.1|10.8|24.2|a125 p100 A175
7307|Lihapata, lammaskaali, lammas, kaali, lihaliemi|119|7.3|2.9|8.5|d100 a300 r15 p250 A350
7308|Poronliha, keitetty, suolaa|180|30.4|0|6.4|a120 p100 A150
7309|Poronpaisti|180|30.4|0|6.4|a120 p100 A150
7311|Hirvenliha, paistettu|154|29|0|4.1|a120 p100 A150
7312|Hirvenpaisti|131|24.7|0|3.5|a150 p125 A200
7313|Hirvenlihakastike, ruskea kastike, rasvaa|90|11.6|3|3.4|a200 p150 A250
7314|Hirvenlihakäristys, siansilavaa|207|18.4|0|15|d85 a200 r17 p150 A250
7315|Jänis, grillattu/paistettu|214|29.3|0|10.8|a120 p100 A150
7316|Kani, grillattu/paistettu|260|29.3|0|15.9|a120 p100 A150
7317|Poronkäristys, pekonia|139|17.7|0|7.6|d85 a200 r17 p150 A250
7500|Kana, keitetty, suolaa|240|25.8|0|15.3|k1000 a160 p120 A200
7501|Kanakeitto, juuriselleriä ja purjoa|96|9.2|0.9|6.1|d100 a350 r15 p200 A400
7502|Kanakeitto, perunaa ja kasviksia|86|8.1|3.2|4.5|d100 a350 r15 p200 A400
7503|Kanapata, lihaliemi, kasviksia|130|10.9|3.2|8|d100 a300 p200 A400
7505|Kanakastike, kanaviillokki|125|11.7|1.3|8.2|d100 a200 r15 p150 A250
7506|Kanapyörykkä/broileripyörykkä|185|16.4|7.7|9.5|a120 p90 A150
7507|Ohukainen, kanamuhennostäyte, kevytmaito|173|8.4|12.6|9.7|k210 a200 p100 A300
7510|Broileri, öljykastikkeessa, grillattu|297|22.3|0|23.3|d60 a160 p120 A200
7511|Metsälintu, grillattu/paistettu|204|25.9|0|11.1|a150 p100 A300
7512|Riista, keskiarvo, paistettu|183|26.6|0|8.5|a120 p100 A150
7513|Kalkkuna, paistettu uunissa|174|28|0|6.9|k35 a200 p100 A300
7514|Ateriasalaatti, kanasalaatti, riisi, herne, maustekurkku, purjo, ei kastiketta|117|7.5|13.1|3.4|d75 a250 p200 A300
7515|Paella broileria, äyriäisiä|101|7.1|12.2|2.4|a350 p300 A400
7516|Lihakastike, kiinalainen, hapanimelä|150|11.9|3.7|9.4|a200 p150 A250
7517|Kanakastike, kiinalainen, hapanimelä|151|13.6|2.9|9.1|d100 a200 r15 p150 A250
7518|Ateriasalaatti, broilerisalaatti, kasvispitoinen, ei kastiketta|70|8|2.4|2.9|d75 a250 p200 A300
7519|Broileripata, lihaliemi, ruoanvalmistuskerma, kasviksia|103|13.2|1.4|4.7|d100 a300 r15 p200 A400
7520|Broilerikastike, kasviksia, lihaliemi, ranskankerma|108|9.1|4.3|5.8|d100 a200 r15 p150 A250
7521|Broileripyörykkä|157|14.4|11.9|5.4|a120 p90 A150
7522|Broileri, kokonainen nahkoineen, ilman rasvalisää, grillattu|225|23.7|0|14.5|d60 a250 p100 A300
7523|Broileri, marinoitu, nahkoineen, uunissa|225|27.7|0.2|12.6|d60 a160 p120 A200
7525|Broileri-kasviswokki, tomaattisose, soijakastike|91|11|2.7|3.8|a200 p100 A350
7529|Broileri, rintaleike, paistettu nahkoineen|215|25.7|0|12.5|d60 a175 p150 A195
7530|Broileri, rintafilee, paistettu, nahaton|167|26.5|0|6.7|a160 p120 A200
7531|Broilerinleike, leivitetty, paistettu|223|23|11.6|9.1|a175 p150 A195
7535|Kalkkunan rintafilee, paistettu|187|31|0|6.9|a160 p120 A200
7536|Kalkkunan rintafilee, uunissa|172|36.2|0|2.8|a160 p120 A200
7537|Broileri, koipi-reisi, nahkoineen, grillattu|296|25.6|0|21.8|k125 s100 i150 a180 p150 A240
7538|Broileri-pastakeitto, papuja, paprikaa, purjoa, porkkanaa|60|4.7|5.5|1.9|d100 a350 r15 p200 A400
7540|Broilerinuggetti, friteerattu, laktoositon|266|14.7|15.3|16.1|k20 a135 p90 A200
7545|Broileri, rintafilee, appelsiinikastikkeella|170|18.3|11.3|5.3|a160 p120 A200
7549|Broilerifilee, uunissa|143|29.5|0|2.6|a160 p120 A200
7600|Nakki, keitetty|212|11.3|1.2|18.2|a150 p60 A210
7601|Nakki, grillattu|228|12.2|1.2|19.6|a150 p60 A210
7602|Nakki, paistettu rasvassa|262|12|1.2|23.5|a150 p60 A210
7603|Nakki-sekavihannesvuoka|117|7.7|3|8.1|a170 p100 A250
7604|Nakkistroganoff|139|5.5|3.2|11.5|a150 p100 A250
7605|Borssikeitto, nakki|48|2.4|2.1|3.2|d100 a350 r15 p200 A400
7606|Borssikeitto, naudanpaisti|31|4.1|1.9|0.6|d100 a350 r15 p200 A400
7607|Lenkkimakkara, keitetty|210|9.7|7.6|15.8|a125 p70 A250
7608|Lenkkimakkara, grillattu|226|10.4|8.2|17|a125 p70 A250
7609|Lenkkimakkara, paistettu rasvassa|260|10.3|8.1|21|a125 p70 A250
7610|Ryynimakkara, paistettu rasvassa|294|8.4|21.5|17.5|a100 p50 A200
7612|Lenkkimakkara, uunissa, juustoa, sinappia|247|12.8|7.1|18.7|a125 p70 A250
7613|Makkarakastike, ruskea kastike, lenkkimakkara, rasvaa|125|4.9|6.4|8.9|d100 a200 r15 p150 A250
7614|Nakkikastike, ruskea kastike, rasvaa|126|5.7|3.5|10|d100 a200 r15 p150 A250
7615|Makkarakeitto|59|2.4|5.2|3|d100 a350 r15 p200 A400
7616|Nakkikeitto, kevytnakki|49|2.8|4.7|1.7|d100 a350 r15 p200 A400
7617|Siskonmakkarakeitto|67|2.8|4|3.8|d100 a350 r15 p200 A400
7618|Makkarapata, lihaliemi, lenkkimakkara, peruna, sekavihannekset|101|4.3|8.7|5.1|d100 a150 r15 p100 A250
7619|Risotto, makkara-kasvisrisotto, lenkkimakkara|129|4.7|14.4|5.5|a350 p300 A400
7620|Perunalaatikko, makkara-perunasoselaatikko, lenkkimakkara, kevytmaito|115|4.3|12.9|4.8|a300 p200 A400
7622|Pyttipannu, lenkkimakkara, ei munaa|155|4.8|11|10|d55 a230 p120 A300
7623|Munakas, talonpoikaismunakas, peruna, lenkkimakkara, sipuli|151|8.9|6.1|10.4|a200 p100 A300
7624|Munakas, makkaramunakas, lenkkimakkara|193|12|2.7|15|a200 p100 A300
7628|Muna-kinkkuvuoka|106|9.6|3.5|6|a300 p200 A400
7630|Munakas, kinkkumunakas|163|14.3|0.2|11.8|a200 p100 A300
7631|Salaatti, italiansalaatti, ei majoneesia|67|3.7|9.8|0.9|a80 p20 A170
7632|Perunalaatikko, kinkku-perunalaatikko, ruoanvalmistuskerma|119|4.8|8.3|6.9|a300 p250 A350
7633|Kinkkukastike, maito, ranskankerma, kasviksia, ruoanvalmistusrasva keskiarvo|171|9.7|3.4|13|d100 a200 r15 p150 A250
7634|Ateriasalaatti, makkarasalaatti, meetvursti, makaroni, kasvikset, ei kastiketta|142|9.7|4.1|9.6|d75 a250 p200 A300
7635|Ateriasalaatti, kinkkusalaatti, kasviksia, peruna, makaroni, ei kastiketta|55|5|4.7|1.6|d75 a250 p200 A300
7641|Lenkkimakkara, paistettu ilman rasvaa|234|10.8|8.4|17.6|a125 p70 A250
7643|Nakki, paistettu ilman rasvaa|235|12.6|1.3|20.3|a150 p60 A210
7647|Ryynimakkara, paistettu ilman rasvaa|269|8.8|22.5|14|a100 p50 A200
7850|Maksa, keitetty, suolaa|187|27.7|5.7|5.8|a150 p100 A200
7851|Maksapaisti|203|26.9|5.5|8|a120 p100 A150
7852|Maksapihvi, leivitetty|188|21.3|7.8|7.9|a120 p100 A150
7853|Jauhemaksapihvi, maksa, peruna, sipuli|148|11|10.3|6.7|a150 p100 A200
7854|Poronmaksapihvi|162|13.8|6.8|9.2|a120 p100 A150
7855|Maksakastike, maksa keskiarvo, ruoanvalmistuskermaa|126|10.1|4.6|7.2|d100 a200 r15 p150 A250
7856|Maksakastike, broilerinmaksa, ruoanvalmistuskermaa|90|7.7|3.9|4.6|d100 a200 r15 p150 A250
7857|Maksakastike, jauhemaksakastike, ruskea kastike, rasvaa|101|9.8|4.2|4.9|d100 a200 r15 p150 A250
7863|Maksapata, maksa, peruna|90|7.9|4.9|4.5|d100 a150 r15 p100 A200
7865|Munuainen, keitetty, suolaa|136|22.2|0|5.1|a120 p100 A150
7866|Munuainen, paistettu, vehnäjauhoa|182|18.1|5.5|9.7|a120 p100 A150
7867|Munuaiskastike, ruoanvalmistuskerma, suurustettu|79|6.5|2.7|4.6|d100 a200 p150 A250
7869|Kieli, naudan, keitetty, suolaa|284|23.7|0|21.3|k15 a150 p100 A200
7871|Veriohukainen|174|7.3|12.2|10.4|k25 a150 p100 A200
7876|Maksalaatikko, kevytmaito|111|5.9|15.1|2.7|a300 p250 A350
8000|Kala, keskiarvo, keitetty, suolaa|111|20.5|0|3.1|d65 a160 p100 A215
8001|Lipeäkala|86|19.3|0|0.8|a160 p100 A215
8002|Kala, keskiarvo, grillattu/hiillostettu/pariloitu|130|23.9|0|3.7|a160 p100 A215
8003|Uunikala, leivitetty|149|21.6|2.2|5.9|a160 p100 A215
8004|Uunihauki, täytetty, luumu, riisi, muna, korppujauho|158|17.1|13.7|3.8|a160 p100 A215
8005|Uunisilakka, silakkafilee, kerma, korppujauho|199|16.3|2.1|13.7|a160 p100 A215
8006|Kala, keskiarvo, leivitetty, paistettu|185|18.5|6.4|9.4|a160 p100 A215
8007|Silakka, leivitetty, paistettu, silakkapihvi|194|17.2|3.8|12|k35 a160 p100 A215
8008|Muikku, paistettu|184|19.7|3.8|9.8|k35 a160 p100 A215
8009|Ahven, leivitetty, paistettu|158|19.9|4.7|6.5|a160 p100 A215
8010|Hauki, leivitetty, paistettu|175|19.1|8.3|7.1|a160 p100 A215
8011|Siika, leivitetty, paistettu|187|20.4|8.3|7.9|a160 p100 A215
8012|Lohifilee, leivitetty, paistettu|277|18.8|8.3|18.8|a160 p100 A215
8013|Kampela, paistettu|114|16.9|0|5.2|a160 p100 A215
8014|Seiti, leivitetty, paistettu|174|17.8|8.2|7.6|a160 p100 A215
8017|Kalapyörykkä, paistettu|166|18.9|6.7|6.9|k15 s10 i20 a120 p90 A150
8018|Kalapyörykkä, keitetty|135|18.7|6.6|3.6|k15 s10 i20 a120 p90 A150
8019|Kalamureke, maito|145|15.8|6.1|6.3|a120 p100 A150
8020|Kalakeitto, tuore kala, maito|65|5.9|5.5|2|d100 a350 r15 t5 p200 A400
8021|Kalakeitto, seiti, kevytmaito|59|5.6|5.4|1.5|d100 a350 r15 t5 p200 A400
8022|Kalakeitto, kirkas|49|4.9|3.6|1.6|d100 a350 r15 t5 p200 A400
8023|Kalakeitto, venäläinen, seljanka|42|5.8|2.7|0.7|d100 a350 r15 t5 p200 A400
8024|Kalakeitto, keskiarvokala, peruna, keittojuurekset, vesi|41|4.8|3.4|0.7|d100 a350 r15 t5 p200 A400
8029|Kalakastike, mademuhennos|97|12.3|1.7|4.3|d100 a200 r15 p150 A250
8030|Perunalaatikko, silakkalaatikko, kevytmaito|115|8.2|7.9|5.4|a300 p250 A350
8031|Perunalaatikko, kala-perunalaatikko, kevytmaito|89|7.8|8.7|2.3|a300 p250 A350
8032|Kala-riisilaatikko, keskiarvokala, munamaito, kermaa|189|12.5|13.5|8.9|a300 p200 A400
8033|Perunalaatikko, janssoninkiusaus, ruoanvalmistuskerma|148|5.3|11.7|8.2|a300 p250 A350
8034|Makaronilaatikko, kala-makaronilaatikko, kevytmaito, keskiarvo|99|9|7.9|3.3|a300 p250 A350
8035|Kala-pinaattivuoka, seiti, kevytmaito|98|10.8|3.2|4.5|a300 p200 A400
8038|Kala-kasvispaistos, tuore kala, maito, sekavihannekset, muna|114|12.4|3.5|5.5|a300 p200 A400
8039|Kala-perunapata|61|7|5.4|1|d100 a300 r15 p200 A400
8041|Tomaattisilakka|123|12.7|1.2|7.3|a160 p100 A215
8042|Homburgin hauki, kermassa|172|18|3.3|9.3|a160 p100 A215
8043|Uunikala, seiti, valkokastike, juusto, kevytmaito, korppujauho|117|12.9|4.2|5.3|a160 p100 A215
8046|Kala-kasvispaistos, seiti, sekavihannekset, sulatejuusto, maito|100|10.6|2.8|4.9|a200 p100 A300
8047|Ateriasalaatti, tonnikalasalaatti, peruna, ei kastiketta|95|9.2|5.9|3.5|d75 a250 p200 A300
8048|Ateriasalaatti, savukalasalaatti, lehtisalaatti-muna, ei kastiketta|108|12.8|0.3|6.1|d75 a250 p200 A300
8050|Ateriasalaatti, savukalasalaatti, ruohosipuli-peruna-punajuuri, ei kastiketta|76|7.3|5.2|2.8|d75 a250 p200 A300
8051|Ateriasalaatti, savukalasalaatti, raejuusto-herne, ei kastiketta|109|14.9|2.9|4|d75 a250 p200 A300
8053|Ateriasalaatti, äyriäis-herkkusieni, ei kastiketta|39|6.7|1|0.6|d75 a250 p200 A300
8060|Kalakeitto, lohikeitto, maito|91|6.1|5.5|4.8|d100 a350 r15 t5 p200 A400
8062|Kalakeitto, kirjolohikeitto, maito|80|5.6|5.5|3.8|d100 a350 r15 t5 p200 A400
8063|Kirjolohi, leivitetty, paistettu|244|18.4|4.6|17|a160 p100 A215
8065|Ateriasalaatti, tonnikalasalaatti, riisi, ei kastiketta|116|8.1|9.2|4.9|d75 a250 p200 A300
8068|Silakka, keitetty|135|18.3|0|6.9|k20 s13 i40 a160 p100 A215
8069|Kalakastike, tonnikalakastike, lihaliemi, kerma|143|12.6|3.6|8.4|d100 a200 r15 t5 p150 A250
8070|Kalakastike, katkarapukastike, kermainen|139|6.5|2.6|11.1|d100 a200 r15 t5 p150 A250
8071|Ateriasalaatti, katkarapusalaatti, kermaviilikastike|63|4.5|1.3|4.3|d75 a250 p200 A300
8072|Kalapiirakka, muropohja, kermaviili|242|9.5|13|16.8|k115 s80 i150 a120 p80 A160
8073|Lasagne, lohilasagne|130|6.6|9.8|6.9|d120 a300 r18 p220 A350
8074|Kala, keskiarvo, paistettu|155|21.5|0|7.7|a160 p100 A215
8075|Kalapasteija, tonnikalapasteija, tonnikalapiirakka|284|7.4|22|18.4|k75 a80 p40 A130
8077|Kalamureke, kermainen|143|13.4|3.6|8.1|a120 p100 A150
8078|Kirjolohifilee, kermainen, leivitetty, uunissa|201|18.6|2.5|12.8|a160 p100 A215
8088|Kirjolohifilee, leivitetty, uunissa|220|19.6|4.2|13.9|a160 p100 A215
8089|Kirjolohifilee, uunissa|177|19.5|0|11.1|a140 p100 A215
8092|Perunalaatikko, kala-perunalaatikko, kirjolohi, ruokakerma|131|5.2|9.6|7.4|a300 p250 A350
8093|Ateriasalaatti, savukalasalaatti, peruna-omena-purjo, ei kastiketta|84|7.1|8.5|2|d75 a250 p200 A300
8095|Smetanalohi, kirjolohi, uunissa|256|14.6|0.8|21.7|a160 p100 A215
8096|Kala, keskiarvo, friteerattu|195|16.2|3.5|12.9|k20 a125 p100 A150
8097|Kala-kasvispata|59|6|1.4|3|a200 p100 A350
8098|Kampela, haudutettu, voi|76|10.5|0.2|3.6|a160 p100 A215
8100|Juustosilakat, tuorejuusto|152|15.5|0.4|9.7|k35 a120 p100 A215
8111|Mustekala, friteerattu|189|16.8|3.8|11.8|a100 p75 A150
8500|Kananmuna, paistettu|194|12.9|0.3|15.9|k55 a120 p60 A180
8501|Kananmunan keltuainen, paistettu|387|16.3|0.2|36.2|a40 p20 A60
8502|Kananmunan valkuainen, paistettu|104|11|0.4|6.5|a70 p35 A105
8503|Munakas, ranskalainen, täytteetön|168|12|0.3|13.3|d90 a150 p100 A300
8504|Munakas, juustomunakas|224|16.2|0.2|17.8|a200 p100 A300
8505|Munakas, pinaattimunakas|123|9.2|0.3|9.5|a200 p100 A300
8506|Munakokkeli, kevytmaito|169|10.3|2.4|13.2|d80 a80 p40 A240
8509|Munavoi|311|8.2|0.4|31.2|a30 r15 p15 A60
8510|Raejuusto-munavoi|170|12.4|1.2|13|a150 p60 A300
8512|Pinaatti-munalaatikko, kevytmaito|80|6.3|3|4.6|d100 a150 r15 p100 A300
8513|Kananmuna, keitetty|134|12.6|0.3|9.2|k55 a60 p30 A180
8514|Munakasrulla, lohitäyte|235|8.2|8.8|18.6|a200 p100 A300
8515|Munakasrulla, kinkkutäyte|197|6.4|7.2|15.7|a200 p100 A300
11001|Vaalea juurikasvis, keskiarvo|47|1.3|8.9|0.2|a60 p40 A100
11002|Tummanvihreä lehtikasvis, keskiarvo|13|1.4|0.7|0.2|a60 p40 A100
11004|Mäti, keskiarvo|145|20.8|0|6.8|d90 a30 p15 A50
11005|Neljän viljan hiutale|330|10.1|58.8|3.4|d30 a25 r4.5 p15 A35
11006|Ruisleipä, ruissihtileipä, vesi, ruissihti-, hiivaleipäjauho|222|7.1|42.6|1.1|k35 s20 i50 a35 p20 A50
11007|Ruusunmarja|75|3.2|9.4|0.1|d55 a120 r11 p60 A180
11012|Mansikkahillo, kotitekoinen, sokeria 54 %|226|0.6|53.6|0.1|d115 a40 r17 t5.5 p17 A65
11013|Appelsiinimarmeladi|195|0.5|46.6|0.1|d115 a20 r17 t5.5 p10 A30
11014|Palmuöljy|884|0|0|100|d90 a25 r13.5 t4.5 p10 A40
11030|Jauho, ruissihtijauho|341|10|66.3|1.5|d55 a25 r8 p15 A35
11041|Hernekeitto, säilyke, laimentamaton, sianliha|131|11.2|8.8|4|a350 p200 A400
11045|Appelsiini, kuorittu|46|0.6|8.9|0.1|k215 s155 i270 a215 p160 A430
11046|Mandariini, kuorittu|45|0.5|8.3|0.3|k80 s65 i120 a100 p65 A160
11047|Greippi, kuorittu|35|0.6|6.5|0.3|k260 s195 i325 a200 p100 A300
11048|Sitruuna, kuorittu|33|0.6|2.2|0.2|k80 s60 i100 a65 p30 A100
11049|Banaani, kuorittu|88|1.2|18.3|0.4|k125 s100 i150 a125 p100 A250
11050|Kiivi, kuorittu|52|0.8|7.1|0.8|k90 s70 i115 a90 p70 A180
11051|Persikka/nektariini, kuorittu, kivetön|44|1.1|7.8|0.2|k125 s110 d80 a175 p90 A260
11052|Kirsikka, kivetön|56|0.9|11.4|0.2|k7 d60 a125 p100 A300
11053|Luumu, kivetön|43|0|8.4|0.3|k50 s30 i100 d60 a100 p50 A200
11054|Aprikoosi, keskiarvo, kivetön|53|1.1|10.6|0.1|k35 a100 p35 A175
11055|Vesimeloni, kuorittu|37|0.9|7.1|0.1|k1925 s1100 a150 p55 A250
11056|Ananas, kuorittu|56|0.5|11.2|0.4|k600 s400 i800 a200 p100 A300
11057|Avokado, kuorittu, kivetön|198|2.6|0.8|19.4|k120 s100 a120 p100 A240
11059|Tonnikala, keskiarvo|135|22.4|0|5|d55 a115 r10 p80 A150
11060|Omena, kotimainen, kuorittu|41|0.2|8.3|0.1|d65 a180 p90 A260
11061|Omena, ulkomainen, kuorittu|45|0.2|9.4|0.1|k175 s115 i245 d65 a180 p90 A260
11062|Päärynä, kuorittu|43|0.3|8|0.1|k195 s115 i280 a200 p100 A300
11063|Luumu, kivetön, kuivattu|203|4.2|37.6|0.8|k7 a40 p20 A60
11064|Herkkusieni, säilyke|17|2.1|0.2|0.3|k6 d60 a60 p30 A90
11065|Ruusunmarjasose, sokeriton|63|0.6|12.2|0|d100 a40 r15 t5 p17 A80
11067|Tonnikala, vedessä, säilyke|99|22.4|0|0.9|d55 a115 r10 p80 A150
11068|Vanukas, maitovanukas, teollinen|95|4.7|9.9|3.9|d100 a120 r15 t5 p100 A240
11069|Viini, alkoholiton|20|0.1|4.5|0.1|d100 a120 r15 t5 p80 A160
11070|Hernekeitto, säilyke, laimennettu, sianliha|98|8.4|6.6|3|d100 a350 p200 A400
11071|Eksoottinen hedelmä, keskiarvo, mango/papaija, kuorittu|56|1.1|10.7|0.2|k240 i320 a200 p100 A300
11072|Hapankurkku liemineen, venäläinen kurkku|10|0.6|1.3|0.1|k100 s70 i200 a30 p15 A60
11074|Itu, sinimailasen itu|29|4|0.3|0.7|k0.4 d40 a20 r7 p7 A50
11086|Pähkinä, cashewpähkinä|574|20|18.8|46.4|d60 a50 r9 t3 p20 A100
11087|Tahini, seesamtahna, ei lisättyä suolaa|629|21.8|0.9|58|d100 a15 r15 t5 p5 A30
11089|Kikherne suolattomassa vedessä|133|8.4|17.6|2|d60 a100 r10 p40 A200
11090|Papu, valkoinen, tomaattikastike|102|5.1|16.2|0.7|a70 r20 p20 A120
11092|Herajauhe, teollisuuden raaka-aine|375|11.9|78|1.1|d50 a40 p20 A50
11094|Karjalanpiirakka, teollinen, tumma, laktoositon|233|5.7|38.8|5.2|k60 s35 i90 a80 p40 A130
11095|Munkki, vesi, leipomo|306|6.1|42.2|12|k90 s80 i125 a80 p35 A105
11110|Kasvispihvi/pyörykkä, sisältää soijaproteiinia|157|6.6|15.6|6.9|a150 p100 A225
11120|Pulla, korvapuusti, leipomo, vesi|327|6.8|45.6|12.4|k60 s40 i105 a70 p40 A105
11123|Pulla, keskirasvainen, rasvaton maitojauhe, leipomo|287|7.8|48.1|7.5|k50 s35 i75 a55 p35 A105
11124|Pulla, runsasrasvainen, kevytmaito, leipomo|328|7.6|46.8|11.7|k50 s35 i75 a55 p35 A105
11126|Sekaleipä, vesi, graham-, ruis-, vehnäjauho|263|8.9|49.2|1.5|k20 a30 p20 A40
11130|Tuorejuusto, rasvaa 6-11 %, maustettu|151|8|4.7|11|k20 d100 a15 r15 p7 A25
11131|Juusto, valkohome/valkosinihomejuusto, rasvaa 40%, vit castello|467|17|0|44.8|a40 p20 A60
11132|Tuorejuusto, kasvirasvaa, rasvaa 24-30 %|289|11|3|26|k20 d100 a15 r15 p7 A25
11133|Juusto, puolikova juusto, rasvaa 15-18 %, kevyt, turunmaa/edam 17/adam/magre|230|22.5|0|15|k8 s4 i12 a8 p4 A15
11134|Basilika, tuore|26|3.1|1.1|0.7|d13 a2 r2 p0.5 A5
11135|Bambunverso|13|1.5|0.7|0.2|d75 a30 p15 A60
11136|Kerma, vispikerma, kevyt, rasvaa 25 %|253|1.3|3|27|d100 a50 r15 t5 p25 A100
11142|Mehujää keskiarvo|82|0.1|20|0|k70 s35 i115 a70 p35 A140
11144|Salaatinkastike, kotitekoinen, jogurttia|72|0.8|14|1.2|d95 a25 r14 t4.5 p10 A40
11145|Maito, rasvaton, vl, d-vitamiinia 1 ug|34|3.1|4.9|0.1|d100 a270 r15 t5 p170 A450
11146|Juusto, leipäjuusto, rasvaa 17-23 %, vl|279|18.6|3|21|a40 p20 A80
11148|Jäätelö, kermajäätelöpuikko, suklainen, keskiarvo|336|4.9|27|23.3|k60 s30 i85 a65 p30 A125
11149|Jäätelö, mehujää-jäätelöpuikko, keskiarvo|111|1.1|19.3|3.2|k60 s30 i85 a70 p35 A140
11150|Broileri, marinoitu, ilman nahkaa, raaka|157|19.4|0.1|8.8|a200 p150 A250
11152|Kermaviili, rasvaa 10-12 %, vl|136|2.6|4|12|d100 a100 r15 t5 p40 A200
11154|Viili, maustamaton, kevytviili, rasvaa 2 %, vl|58|2.9|3.3|2.3|d100 a200 r15 t5 p150 A250
11155|Raejuusto, rasvaa 2-5 %, vl|92|15.8|2.5|2|d85 a15 r9.5 t4 p7 A25
11156|Rahka, maitorahka, maustamaton, rasvaa <0,5 %, vl|58|9.8|3.1|0.4|d100 a200 r15 t5 p125 A250
11157|Juusto, rasvaa 28 %, sisältää kasvirasvaa|339|22.5|0|28|k8 s4 i12 a8 p4 A15
11158|Nuppuvihannes, kukkakaali, porkkana, parsakaali|30|1.9|3.5|0.3|d60 a80 p50 A110
11159|Creme fraiche, ranskankerma, rasvaa 15-18 %|176|1.9|3.1|17|d100 a150 r15 t5 p100 A200
11164|Jälkiruokakastike, vanilliinikastike, vispautuva vaniljakastike|193|2.2|19|12|d40 a50 r5.5 t1.5 p30 A100
11165|Piimä, rasvaton, vl, d-vit 1ug|29|3.1|3.7|0.1|d100 a200 r15 t5 p150 A400
11172|Jäätelö, kasvirasvajäätelöpuikko, suklaakuorrute|225|4.7|26.2|11.2|k60 s30 i85 a60 p30 A85
11173|Jäätelö, kasvirasvajäätelötuutti|237|4.1|33.8|9.1|k100 s70 i300 a100 p70 A300
11177|Mustapippuri|280|10.9|38.3|3.3|a2 r6.5 t2 p1 A3
11178|Valkopippuri|283|10.4|42.4|2.1|a2 r6.5 t2 p1 A3
11182|Paprikajauhe|321|14.8|18.3|13|a2 r5.5 t2 p1 A3
11188|Vanilliinisokeri|406|0|99.9|0|d85 a4 r12 t4 p2 A8
11191|Oregano, kuivattu|305|11|21.6|10.3|a2 r1.5 t0.5 p1 A3
11194|Timjami|283|9.1|26.9|7.4|a2 r1.5 t0.5 p1 A3
11196|Aromisuola/yrttisuola suolapitoisuus 71 %|69|1.7|10.8|1.3|a2 r15 t5 p1 A3
11197|Maustekastike, ruskea, hp-kastike|109|0.3|25.2|0|d100 a15 r15 t5 p5 A30
11198|Rypälesokeri, glukoosi|406|0|100|0|d60 a4 r9 t2 p2 A8
11203|Hunajameloni, kuorittu|37|0.6|7.8|0.1|k750 s350 d70 a150 p55 A250
11210|Ksylitolipastilli, c-vitaminoitu|233|1.1|8|0.8|k2.5 a2 p1 A5
11211|Juusto, fetajuusto, rasvaa 25 %, vuohenmaito, suolaliemessä|299|18|1.2|25|d60 a40 p20 A60
11212|Auringonkukansiemen|608|23.1|2.7|55.6|d65 a15 r10 p5 A30
11287|Kasvirasvalevite 28%, mini lätta|273|2|0.3|28|d95 a6 r14 t4.5 p3 A10
11469|Hedelmäsose, teollinen lastenruoka, tuotekeskiarvo|67|0.6|14.2|0.1|k125 i200 d100 a125 r15 t5 p63 A200
11470|Marjasose, teollinen lastenruoka, tuotekeskiarvo|62|0.3|13.7|0.2|k125 i200 d100 a125 r15 t5 p63 A200
11471|Porkkana-perunasose, teollinen lastenruoka, tuotekeskiarvo|47|0.7|7|1.4|k125 i200 d100 a125 r15 t5 p63 A200
11472|Naudanliha-kasvissose, teollinen lastenruoka, tuotekeskiarvo|78|2.8|8.1|3.3|k125 i200 d100 a125 r15 t5 p63 A200
11473|Porsaanliha-kasvissose, teollinen lastenruoka, tuotekeskiarvo|73|3|8.4|3|k125 i200 d100 a125 r15 t5 p63 A200
11474|Kana-kasvissose keskiarvo, teollinen lastenruoka, tuotekeskiarvo|75|2.9|8.1|3|k125 i200 d100 a125 r15 t5 p63 A200
11475|Kala-kasvissose, teollinen lastenruoka, tuotekeskiarvo|77|2.5|8.4|3.4|k200 s125 d100 a125 r15 t5 p63 A200
11476|Jauhelihaa ja spagettia, teollinen lastenruoka, tuotekeskiarvo|76|3|8.4|3|k125 i200 d100 a125 r15 t5 p63 A200
11503|Täysmehu, rypäletäysmehu|63|1|14|0|d100 a200 r15 t5 p150 A300
11505|Banaanilastu, kuivattu banaani|514|2|59.9|29|d45 a25 p10 A50
11507|Riisitärkkelys|354|0.5|85|0.8|a15 p5 A30
11508|Sianliha, keitetty, suolaton|206|28.9|0|10|a120 p100 A150
11511|Peruna, kuorittu, keitetty, suolaton|76|1.9|15.5|0.2|k60 a180 p120 A240
11512|Siankyljys|188|21.8|0|11.3|a150 p125 A215
11513|Porsaanfilee, sisäfilee, rasvaa 4,5 %|125|21|0|4.5|k600 a190 p150 A250
11514|Perunasose, vesi, kotitekoinen lastenruoka, suolaton|46|1.1|9.3|0.1|d100 a120 r15 t5 p60 A200
11515|Perunasose, maito, kotitekoinen lastenruoka, suolaton|73|1.6|12.4|1.5|d100 a120 r15 t5 p60 A200
11516|Peruna-porkkanasose, vesi, kotitekoinen lastenruoka, suolaton|40|0.9|7.9|0.1|d100 a120 r15 t5 p60 A200
11517|Naudanliha-perunasose, kotitekoinen lastenruoka, suolaton|82|9.7|6.2|1.4|d100 a120 r15 t5 p60 A200
11518|Porsaanliha-perunasose, kotitekoinen lastenruoka, suolaton|92|9.4|6.2|3.1|d100 a120 r15 t5 p60 A200
11519|Kala-kasvissose, kotitekoinen lastenruoka, suolaton|47|4.7|5.8|0.3|d100 a120 r15 t5 p60 A200
11520|Kana-kasvissose, kotitekoinen lastenruoka, suolaton|73|5.4|5.8|2.9|d100 a120 r15 t5 p60 A200
11521|Riisi pitkäjyväinen, puuroutumaton|366|8.1|79|1|d85 a70 r12 p50 A100
11522|Ruis-riisiseos, riisi ja ruisrouhe|348|8.5|73.5|1.4|a70 p50 A100
11523|Salaatti, punajuurisalaatti, majoneesikastike|129|1.5|9.8|9.1|d90 a80 p20 A170
11550|Tuorejuusto, rasvaa 30 %, maustettu, vl|309|3.5|3.1|31|d100 a15 r15 p7 A25
11551|Kalkkunan rintafilee|122|25.6|0|2|a200 p150 A250
11553|Hedelmähillo, keskiarvo|143|0.7|33.1|0.2|d115 a40 r17 t5.5 p17 A65
11557|Täysmehu, sitruunatäysmehu, laimentamaton|22|0.3|1.6|0|d100 a10 r15 t5 p5 A20
11558|Täysmehu, appelsiinitäysmehu, kalsiumia|45|0.6|10|0.1|d100 a200 r15 t5 p150 A300
11562|Jauheliha, naudan, rasvaa 17 %|227|19.1|0|16.9|a140 p80 A230
11563|Broileri, koipi-reisi, nahkoineen, raaka|210|18.1|0|15.4|a230 p180 A300
11564|Broileri, rintaleike, nahkoineen|147|21.5|0|6.8|a200 p150 A250
11565|Broileri, rintafilee, nahaton, suikale, leike|109|22.4|0|2|a200 p150 A250
11571|Tuorejuusto, rasvaa 11 %, maustamaton|151|7.5|4|11.4|d100 a15 r15 p7 A25
11572|Maito, rasvaton, lisätty kalsiumia, d-vitamiinia 0,5 ug|38|3.8|5.1|0.1|d100 a200 r15 t5 p150 A400
11580|Pähkinävälipala, makea, patukka/levy|448|8.6|34.5|28.4|k30 s20 a50 p20 A100
11581|Soijavälipala, hapatettu, maustettu, rasvaa 1 %, vitaminoitu|85|4|14.6|1|d100 a200 r15 t5 p150 A250
11587|Marjajuoma, ruusunmarja, pro viva, kauraa ja probiootteja|57|0.7|12.3|0.2|d100 a200 r15 t5 p150 A300
11589|Piparjuuri|90|3.9|14.1|0.3|d45 a60 r10 p40 A100
11680|Peruna, kuorittu, suurtaloustuote, suojakaasupakattu|85|1.9|17.6|0.2|k60 a180 p120 A240
11685|Paistoöljy, palmuöljy 50%, palmuydinöljy 25%, rypsiöljy 25%|884|0|0|100|d90 a6 r13.5 t4.5 p3 A10
11687|Riisijuoma, maustamaton|48|0.1|9.6|1|d100 a200 r15 p150 A400
11689|Parsa, raaka, puhdistettu|32|2.9|2|0.6|k35 s15 i50 d55 a60 p40 A100
11690|Majoneesi, vähärasvainen, rasvaa 15 %|165|1.5|5.4|15.5|d95 a25 r14 t4.5 p10 A40
11691|Mäti, keskiarvo, suolattu|147|19.8|0|6.5|d90 a30 p15 A50
11695|Rypsiöljy, kylmäpuristettu|884|0|0|100|d90 a25 r13.5 t4.5 p10 A40
11700|Soijaproteiini konsentraatti, 58 % proteiinia|355|58.1|25.7|0.5|d35 a15 p5 A30
11701|Palmuydinöljy|884|0|0|100|d90 a25 r13.5 t4.5 p10 A40
11723|Jogurtti, maustettu, rasvaa 3 %|101|3.8|14.5|2.9|d100 a200 r15 t5 p150 A250
11726|Viili, maustettu, rasvaa 1 %, vl|75|3.3|13.1|0.9|d100 a200 r15 t5 p150 A250
11727|Jogurtti, maustettu, rasvaa 2,5 %|90|3|13.5|2.5|d100 a200 r15 t5 p150 A250
11730|Sekaleipä, grahamsämpylä, vesi|289|8.4|49.9|5.2|k50 s30 i70 a30 p20 A40
11733|Vaalea leipä, vehnäsämpylä, vesi|239|7.9|49.6|2.7|k50 s30 i70 a30 p20 A40
11734|Siitakesieni|27|1.8|2.5|0.3|k12 s5 i20 a200 p100 A270
11735|Osterivinokas|26|2|2.6|0.3|k175 a200 p100 A270
11736|Jogurtti, maustamaton, rasvaa 1,5 %|52|4.5|4.8|1.5|d100 a200 r15 t5 p150 A250
11739|Kasvirasvalevite 35%, becel pro-activ|321|0.1|2.5|35|d95 a6 r14 t4.5 p3 A10
28905|Jauho, vehnäjauho, durum|358|13|63.8|2.5|d70 a25 r10.5 t3.5 p15 A35
28908|Ohrasuurimo, keitetty, suolaa|79|2|15.5|0.5|d95 a110 p70 A150
28909|Makaroni, ruismakaroni|359|13|67|2.5|d55 a70 r7.5 p55 A80
28910|Riisi tumma|349|7|72|2.3|d85 a70 r12.5 p50 A100
28911|Riisi, tumma, keitetty, suolaa|140|2.8|28.8|0.9|d80 a110 r12 p70 A150
28912|Makaroni, ruismakaroni, keitetty, suolaa|106|3.8|19.8|0.7|d65 a175 r11 p135 A200
28913|Peruna, punnittu kuorineen|65|1.6|13.2|0.2|k70 a180 p120 A240
28914|Peruna, kuorineen, keitetty, suolaa|55|1.6|13.1|0.2|k70 a180 p120 A240
28915|Meloni, verkko/cantaloupemeloni, punnittu kuorineen|11|0.3|2|0.1|k600 d70 a300 p110 A500
28916|Omena, keskiarvo, punnittu kuorineen|32|0.1|6.6|0.1|k200 s130 i280 a200 p100 A300
28917|Päärynä, punnittu kuorineen|38|0.3|7|0.1|k220 s130 i320 a230 p115 A340
28918|Luumu, tumma, punnittu kivineen|43|0|7.7|0.3|k55 s33 i110 d60 a110 p55 A220
28919|Luumu, tumma, kuivattu, punnittu kivineen|169|3.5|31.2|0.7|k7 d65 a40 p20 A60
28920|Kirsikka, punnittu kivineen|51|0.8|10.4|0.2|k8 d60 a140 p110 A330
28921|Aprikoosi, keskiarvo, punnittu kivineen|50|1|10|0.1|k37 a110 p40 A190
28922|Persikka/nektariini, keskiarvo, punnittu kivineen|38|1|6.8|0.2|k145 s125 d80 a200 p100 A300
28923|Ananas, tuore, punnittu kuorineen|29|0.3|5.9|0.2|k1125 s750 i1500 a370 p190 A560
28924|Appelsiini, punnittu kuorineen|34|0.4|6.4|0.1|k300 s220 i380 a300 p220 A600
28925|Sitruuna, keskiarvo, punnittu kuorineen|27|0.4|1.4|0.1|k120 s90 i150 a100 p50 A150
28926|Greippi, keskiarvo, punnittu kuorineen|23|0.4|4.2|0.2|k400 s300 i500 a400 p200 A600
28927|Makkara, kasvismakkara, soijapitoinen|267|16|13.5|16|k33 a100 p50 A200
28928|Viininlehti, säilötty suolaliemeen|24|3.6|0.2|0|a30 p15 A60
28929|Jauheliha, lampaan, rasvaa 14 %|204|17.9|0|14.8|d75 a140 p80 A230
28930|Jauheliha, broilerin|113|19.3|0|3.9|d75 a140 r11 t3.7 p80 A230
28931|Vesimeloni, punnittu kuorineen|20|0.5|3.9|0.1|a270 p100 A450
28932|Viinirypäle, keskiarvo, punnittu kivineen, vihreä/tumma|70|0.6|14.7|0.4|k7 d70 a170 p75 A315
28933|Avokado, punnittu kuorineen ja kivineen|141|1.9|0.5|13.8|k200 s150 i300 a170 p140 A340
28934|Banaani, punnittu kuorineen|58|0.8|12.3|0.3|k190 s140 i230 a200 p150 A380
28935|Mandariini, keskiarvo, punnittu kuorineen|36|0.4|6.6|0.2|k105 s80 i150 a120 p80 A200
28936|Viikuna, kuivattu, punnittu kuorineen|216|3.4|42.5|0.8|k17 s13 i22 a30 p15 A50
28937|Taateli, kuivattu, punnittu kivineen|194|3|38.2|0.7|k8 d75 a40 p20 A60
28938|Oliivi, keskiarvo, kivetön, öljyssä, vihreä/musta|191|1.4|0|20|k4 d30 a20 p10 A50
28939|Kiivi, punnittu kuorineen|48|0.7|6.5|0.8|k95 s75 i125 a100 p75 A200
28941|Omena, kotimainen, keskiarvo, kuorineen|36|0.2|7.1|0.1|k185 s120 i280 a200 p100 A300
28942|Omena, ulkomainen, keskiarvo, kuorineen|39|0.2|8.2|0.1|k200 s130 i280 a200 p100 A300
28943|Maissintähkä, kokonainen, keitetty, ei suolaa|57|1.9|17.1|0.9|k240 s200 i280 a100 p50 A200
28944|Hunajameloni, punnittu kuorineen|19|0.3|3.9|0.1|k1500 s700 a300 p110 A500
28945|Jauheliha, kalkkunan, rasvaa 5-6 %|137|22|0|5.4|d75 a140 p80 A230
28946|Jauheliha, sian, rasvaa 16 %|215|18.8|0|15.7|d75 a140 p80 A230
28947|Pekoni, filee, rasvaa 18 %|226|16|0.5|18|k20 a100 p55 A200
28948|Porkkana-riisipiirakka, sekakuori, teollinen|211|5|30|7|k60 s35 i90 a80 p40 A130
28949|Karjalanpiirakka, vehnäkuori|236|6.2|34|8|k60 s35 i90 a80 p40 A130
28950|Perunaruusu, duchesse|124|2.6|16|5.1|a150 p120 A200
28951|Perunakroketti, uppopaistettu|150|4.5|27.3|1.9|k7 a150 p120 A200
28952|Uuniperuna, ilman täytettä kuorineen, ei rasvaa, ei suolaa|70|1.7|14.3|0.2|k180 d65 a175 p120 A340
28953|Peruna, uusi, keitetty, suolaa|77|1.7|16|0.2|a180 p120 A240
28954|Peruna, uusi, keitetty, suolaton|78|1.7|16.1|0.2|a180 p120 A240
28955|Peruna, kuorineen, keitetty, suolaton|55|1.6|13.2|0.2|k70 a180 p120 A240
28956|Perunalaatikko, imelletty, kevytmaito|83|2.4|16.7|1|d100 a125 p100 A150
28957|Perunamoussaka, sika-nauta, kevytmaito|143|8.1|8.9|8|d100 a300 p220 A350
28958|Maissi, maissintähkä, grillattu|80|1.8|16.6|3.6|k240 s200 i280 a100 p50 A200
28959|Viininlehtikääryle, riisitäyte|303|3.9|22.4|21.3|k26 a115 p50 A150
28961|Soija-kasviskastike, tomaattinen, soijarouhe, suurustamaton|67|6.1|6.9|0.8|d100 a200 r15 p150 A250
28962|Maissintähkä, kokonainen|86|1.7|15.4|0.8|k300 s250 i350 a120 p70 A300
28963|Peruna-kasvispata|61|1.1|6.8|2.8|d100 a300 p200 A400
28966|Kikhernepyörykkä, falafel, uppopaistettu|131|6.5|14.4|4.2|a150 p100 A225
28967|Salaatti, aurinkosalaatti, majoneesikastike|111|0.9|5.3|9.2|d90 a80 p20 A170
28968|Salaatti, waldorfin salaatti, juuriselleri-omena, majoneesikastike|96|1.2|5.9|7|d90 a80 p20 A170
28969|Nuudeli, keitetty, suolaton|132|3.9|25.3|1.3|d45 a175 p135 A200
28970|Riisipuuro, vesi, riisi, suolaa|52|0.9|11.5|0.1|d100 a230 r15 t5 p150 A320
28971|Donitsi, suklaakuorrutus|386|5.4|52.7|16.5|k45 a55 p35 A105
28973|Donitsi, sitruunakuorrutus|397|4.8|57.9|15.8|k45 a55 p35 A105
28974|Pulla, keskirasvainen, vesi|297|7.2|48|7.7|k50 s35 i75 a55 p35 A105
28975|Pannukakku, vesi|105|4.6|15.5|2.5|k85 a170 p85 A250
28976|Raparperi-kaurahiutalepaistos|222|2.6|23.5|12.2|d100 a100 p80 A160
28977|Marenki|276|5.6|62.3|0|k6 s3 i8 a8 p3 A15
28978|Perunalaatikko, broileri-perunalaatikko, ruoanvalmistuskerma|135|6.3|11.5|6.5|d55 a300 p250 A350
28979|Perunalaatikko, broileri-perunalaatikko, kasvirasvakerma|122|6.1|10.9|5.6|d55 a300 p250 A350
28980|Pyttipannu, broileripyttipannu, ei kananmunaa|128|11.5|8.2|5.2|d55 a230 p120 A300
28981|Broilerimureke|186|14.7|4.4|11.8|a120 p100 A150
28982|Makaronilaatikko, liha-makaronilaatikko, sika-nauta, lihaliemi|132|7.3|7.2|8.1|a300 p250 A350
28983|Riimiliha|168|20.7|2.2|8.5|a75 p30 A125
28984|Tartarpihvi|138|14.5|1.6|8.1|a150 p80 A200
28985|Mätikastike, ranskankerma|150|11|1.6|10.3|d100 a200 r15 p100 A300
28986|Rapu, keitetty|82|18.3|0|0.9|k115 s70 i160 a160 p100 A215
28987|Hummeri, keitetty|104|23.5|0|1|k150 s100 i200 a150 p100 A200
28988|Simpukkakastike, maitopohjainen|136|8.1|6.4|8.7|d100 a200 r15 t5 p150 A250
28989|Graavilohi, lohicarpaccio, sitruunaa ja öljyä|185|13.7|1.9|12.5|k15 a60 p30 A90
28990|Valkosipulietana|486|8.6|4.1|49.1|k10 i15 a100 p60 A165
28991|Kahvi, cafe au lait, makeuttamaton, täysmaito|35|1.7|2.6|1.9|d100 a170 r15 t5 p110 A220
28992|Maito, täysmaito, keitetty|66|3.1|5|3.6|d100 a200 r15 t5 p150 A400
28993|Kahvi, caffe latte, makeuttamaton, täysmaito|45|2.2|3.4|2.5|d100 a300 r15 t5 p250 A400
28994|Pulla, keskirasvainen, vesi, öljy|298|7.3|48.9|7.5|k50 s35 i75 a55 p35 A105
28996|Pulla, keskirasvainen, kevytmaito, öljy|311|8.1|50.2|7.9|k50 s35 i75 a55 p35 A105
28998|Pulla, keskirasvainen, vesi, voi|297|7.3|48|7.8|k50 s35 i75 a55 p35 A105
29000|Pulla, keskirasvainen, kevytmaito, voi|309|8.1|49.3|8.2|k50 s35 i75 a55 p35 A105
29002|Sekaleipä, sämpylä, vesi, öljy, sämpyläjauho|233|7.6|39.9|3.7|k50 s30 i70 a30 p20 A40
29003|Sekaleipä, sämpylä, rasvaton maito, öljy, sämpyläjauho|244|8.6|41.5|3.7|k50 s30 i70 a30 p20 A40
29005|Sekaleipä, sämpylä, vesi, voi, sämpyläjauho|233|7.6|39.6|3.8|k50 s30 i70 a30 p20 A40
29006|Sekaleipä, sämpylä, kevytmaito, voi, sämpyläjauho|247|8.6|41.2|4.3|k50 s30 i70 a30 p20 A40
29007|Sekaleipä, sämpylä, tilamaito, voi, sämpyläjauho|255|8.6|41.2|5.2|k50 s30 i70 a30 p20 A40
29008|Kasvisliemikuutio|305|9.5|13.5|23.5|k11 a15 p5 A30
29009|Kanaliemikuutio, sisältää vehnää|325|9|14|26|k11 a15 p5 A30
29010|Kalaliemikuutio|309|10|35|14|k11 a15 p5 A30
29011|Ahvenet foliossa, voissa|119|19.5|0.7|4.1|a160 p100 A215
29012|Punajuuri-riisilaatikko, kevytmaito|98|3.3|14.8|2.6|a300 p200 A400
29013|Simpukkakeitto, kuohukerma|76|4.1|4.3|4.5|d100 a350 r15 t5 p200 A400
29014|Kookosmaito, kookosjuoma|208|2|2.8|21.3|d100 a170 r15 t5 p100 A270
29015|Pirtelö, marja-jogurttijuoma, jäätelöä|79|2.8|8.7|3|d100 a400 r15 t5 p250 A500
29016|Pirtelö, hedelmä-jogurttijuoma, jäätelöä|90|2.6|12.4|2.9|d100 a400 r15 t5 p250 A500
29017|Juustofondue|252|17.6|1.2|17|a150 p100 A200
29018|Jauhelihapihvi, broileri|173|15.5|5.5|9.9|a150 p100 A200
29019|Jauhelihapihvi, lampaanliha, paistettu|235|14.6|5.5|17.3|k65 a150 p100 A200
29020|Jauhelihapihvi, sianliha, paistettu|243|15.2|5.5|17.9|k65 a150 p100 A200
29021|Jauhelihapihvi, kalkkuna, paistettu|190|17.3|5.5|10.9|a150 p100 A200
29022|Papu, vihreä papu, keitetty|38|2.2|5.1|0.3|d55 a60 p40 A100
29023|Ateriasalaatti, pasta-mäti-katkarapusalaatti, avokadoa, öljykastike|178|9.8|5.7|12.7|d75 a250 p200 A300
29024|Kalakeitto, kookosmaito, kala-kookosmaitokeitto|67|6.5|2.7|3.3|d100 a350 r15 t5 p200 A400
29025|Sieni-ohrakeitto|72|1.3|4|5.4|d100 a350 r15 t5 p200 A400
29026|Kasvisliemi, laimennettu|9|0.3|0.4|0.7|d100 a300 r15 p200 A400
29027|Kurkkukeitto, kylmä|41|1.4|2.2|2.9|d100 a150 r15 p100 A200
29028|Munakoisonyytti, juusto- ja tomaattitäyte|88|4.5|3.7|5.6|a200 p100 A300
29029|Risotto, avokado-pestorisotto|182|3.5|17.6|10.3|a350 p300 A400
29030|Kasviskeitto, kasvis-kookosmaitokeitto|91|1.6|5.3|6.9|d100 a350 r15 p200 A400
29031|Nuudelikeitto, kasviksia|40|1.3|4.7|1.5|d100 a350 r15 p200 A400
29032|Kasvisgratiini, kermainen|107|5|3.2|7.6|a180 p90 A280
29033|Juusto-kasviskeitto|37|2.1|2.2|1.9|d100 a350 r15 t5 p200 A400
29034|Kasvissosekeitto, herne-porkkana-maissi, kasvirasvakerma|52|2|6.9|1.4|d100 a350 r15 p200 A400
29035|Hernesosekeitto, vesi, valkoviini|55|2.5|4.7|2.1|d100 a350 r15 p200 A400
29036|Juuressosekeitto, kasvirasvakerma|28|0.6|3.6|1.1|d100 a350 r15 t5 p200 A400
29037|Juuressosekeitto, vesi|20|0.5|3.7|0.1|d100 a350 r15 t5 p200 A400
29038|Pasta-vihanneskeitto, vesi|50|1.8|9.2|0.4|d100 a350 r15 p200 A400
29039|Katkarapu-porkkanakeitto, kasvirasvakerma|46|2.4|2.1|2.9|d100 a350 r15 t5 p200 A400
29040|Osterikeitto, kuohukerma|194|3.1|2.1|17.8|d100 a350 r15 t5 p200 A400
29041|Ateriasalaatti, tonnikalasalaatti, kasvikset, ei kastiketta|54|5.6|4|1.4|d75 a250 p200 A300
29042|Perunalaatikko, kinkku-perunalaatikko, kasvirasvakerma|132|4.4|9|8.5|a300 p250 A350
29043|Perunalaatikko, janssoninkiusaus, kasvirasvakerma|151|4.8|10.3|9.8|a300 p250 A350
29044|Maitokastike, valkokastike, kevytmaito, rasva-jauhosuurus, voi|99|3.9|8.9|5.2|d100 a100 r15 t15 p50 A150
29045|Maitokastike, valkokastike, kevytmaito, rasva-jauhosuurus, öljy|97|3.9|9|5|d100 a100 r15 t5 p50 A150
29046|Ruskea kastike, rasva-jauhosuurus, voi|62|0.8|4.7|4.4|d100 a100 r15 t5 p50 A150
29047|Ruskea kastike, rasva-jauhosuurus, öljy|59|0.8|4.7|4.1|d100 a100 r15 t5 p50 A150
29048|Wok-kasvikset, porkkana-herkkusieni-sipuli-paprika-herne|35|2.1|4.9|0.3|d50 a80 p50 A110
29049|Wok-kasvikset, vihreä papu-porkkana-paprika-maissi-palsternakka|60|1.4|10.4|0.5|d50 a80 p50 A110
29050|Pekoni, filee, rasvaa 18 %, paistettu|302|21.3|0.7|24|k17 a75 p40 A150
29053|Vaalea leipä, patonki, valkosipuli/yrttivoi|334|7.7|46.7|12.2|k60 i180 a30 p20 A40
29054|Paahtoleipä, kaurapaahtoleipä, vesi, vehnäjauho, kaurahiutale|255|8.1|45.7|3.4|k25 a30 p20 A40
29055|Nuudeli, riisinuudeli|354|3.4|81.6|0.6|a70 p55 A80
29056|Nuudeli, riisinuudeli, keitetty, suolaton|135|1.3|31.2|0.2|d60 a175 p135 A200
29060|Juusto, salaattijuusto, rasvaa 12-15 %, lehmänmaito, suolaliemessä|195|16|1.7|13|d60 a40 p20 A60
29064|Maito, kevytmaito, laktoositon maitojuoma, d-vitamiinia 1 ug|39|3.3|2.8|1.5|d100 a200 r15 t5 p150 A400
29065|Ruoanvalmistuskerma, rasvaa 15 %|164|2.7|2.7|15|d100 a50 r15 t5 p25 A100
29066|Kerma, kuohukerma, rasvaa 35 %|330|2|3|35|d100 a50 r15 t5 p25 A100
29070|Energiajuoma, vitaminoitu|49|0.4|11.7|0|d100 a330 r15 t5 p250 A500
29071|Kaakaojuoma, kylmä, rasvaton maito, sokeroitu|45|3.2|7.1|0.3|d100 a270 r15 t5 p170 A450
29073|Sieni-kasvismuhennos, kasvirasvakerma|106|2|3|9.2|d100 a150 r15 p80 A200
29074|Hampurilainen, kasvishampurilainen, vehnäsämpylä|215|4.5|19.3|13.6|k200 a200 p100 A300
29077|Marjapiirakka, tuorejuustotäyte, pohjassa öljy|280|6.8|33.8|12.5|k90 s50 i130 a120 p80 A160
29078|Kebabliha|212|23.3|0|13.2|a120 p100 A150
29079|Wok-kasvikset, paprika-sipuli-maissi-papu|69|3.1|10.7|0.6|d50 a80 p50 A110
29080|Kakku, jäätelökakku, kinuskikuorrutus|297|4.8|39.2|13|d50 a70 p40 A110
29086|Kalkkuna-kasviswokki|68|8.2|3.2|2|a200 p100 A350
29087|Salaatti, jäävuorisalaatti-porkkana-kesäkurpitsa|20|0.8|2.7|0.3|d60 a125 p50 A150
29089|Jogurtti, juotava, rasvaa 0,1 %|65|2.6|12.9|0.1|d100 a200 r15 t5 p150 A250
29090|Maito, rasvaton, keitetty|35|3.2|5.1|0.1|d100 a200 r15 t5 p150 A400
29091|Kahvi, cappuccino, makeuttamaton, rasvaton maito|24|2.2|3.5|0.1|d100 a180 r15 t5 p150 A220
29094|Lihapata, naudanpaisti, lihaliemi, porkkana, voi|84|10.9|2.8|3.1|d100 a200 r15 t5 p150 A250
29095|Lihapata, naudanpaisti, lihaliemi, porkkana, öljy|84|11|2.8|3|d100 a200 r15 t5 p150 A250
29098|Wok-kasvikset, wokattu, paprika-sipuli-maissi-papu|142|3.3|11.7|8.2|a100 p50 A150
29099|Wok-kasvikset, wokattu, porkkana-herkkusieni-sipuli-paprika-herne|112|2.4|5.7|8.4|a100 p50 A150
29100|Wok-kasvikset, wokattu, vihreä papu, porkkana, paprika, maissi, palsternakka|140|1.6|12|8.6|a100 p50 A150
29103|Lihapulla, naudanpaisti, paistettu voissa|184|13.2|6.8|11.5|k30 s20 i40 a120 p90 A150
29104|Lihapulla, naudanpaisti, paistettu öljyssä|195|13.1|6.7|12.9|k30 s20 i40 a120 p90 A150
29125|Jauheliha, broilerin, paistettu|236|23.8|0|15.8|d75 a100 p60 A170
29126|Jauheliha, broilerin, paistettu ilman rasvaa|159|27.1|0|5.5|d75 a100 p60 A170
29128|Viili, maustamaton, rasvaton|38|3.3|4.7|0.5|d100 a200 r15 t5 p150 A250
29130|Voileipä, lämmin oopperaleipä, jauhelihapihvi, kananmuna|255|13.5|11|17.4|k125 a125 p80 A150
29131|Voileipä, lämmin sienileipä|207|5|24.1|9.3|k125 a125 p80 A150
29132|Voileipä, lämmin juustoleipä, kananmuna|284|16.8|20.7|14.7|k125 a125 p80 A150
29135|Siideri, kuiva, 4,7 til% alkoholia|35|0|2|0|k400 s330 i500 d100 a330 r15 t5 p170 A500
29139|Peruna, paistettu, voi|132|2.3|18.2|5|d55 a200 p125 A275
29145|Jauheliha, lampaan, paistettu ilman rasvaa|287|25.2|0|20.8|d75 a100 p60 A170
29146|Jauheliha, lampaan, paistettu|349|22.1|0|29.2|d75 a100 p60 A170
29147|Jauheliha, kalkkunan, paistettu ilman rasvaa|193|31|0|7.6|d75 a100 p60 A170
29148|Jauheliha, kalkkunan, paistettu|267|27.2|0|17.6|d75 a100 p60 A170
29149|Italianpata|100|7.4|9.7|3.3|a350 p300 A400
29150|Mehu, mehujuoma, puolukka, laimennettu|14|0|3.4|0.1|d100 a200 r15 t5 p150 A300
29155|Kaakaorasva|884|0|0|100|a6 p3 A10
29156|Suklaa, valkoinen, valkosuklaa|557|7.6|53|35|k100 s45 i200 a30 p15 A100
29159|Margariini 40%, teollinen tuotekeskiarvo|368|0.2|1.1|39.5|d95 a6 r14 t4.5 p3 A10
29160|Kananmuna, kuorineen punnittu|118|11.1|0.3|8.1|k60 a60 p30 A180
29175|Jauheliha, naudan, rasvaa 17 %, paistettu ilman rasvaa|320|26.9|0|23.9|d75 a100 p60 A170
29180|Lihakastike, sianliha, vihanneksia, ruoanvalmistuskerma|180|9.9|2.1|14.4|d100 a200 r15 p150 A250
29181|Sianlihasuikale, paistettu öljyssä|354|23.6|0|29.2|d100 a125 r15 p100 A150
29182|Naudanlihasuikale, paistettu öljyssä|237|25.5|0|15.1|a120 p100 A150
29183|Lihakastike, naudanliha, vihanneksia, ruoanvalmistuskerma|158|9.1|2.1|12.2|d100 a200 r15 p150 A250
29207|Silakkafilee|144|16|0|8.9|k20 s13 i40 a160 p100 A215
29208|Kuskus|342|10.2|70|1.1|d80 a70 r12 t4 p50 A100
29209|Kuskus, keitetty, suolaa, öljyä|185|4.6|31.7|3.9|d120 a175 p125 A250
29210|Maito, kevytmaito, ei lisätty d-vitamiinia, luomu|46|3|4.8|1.5|d100 a200 r15 t5 p150 A400
29211|Maito, rasvaton, ei lisätty d-vitamiinia, luomu|34|3.1|4.9|0.1|d100 a200 r15 t5 p150 A400
29212|Piimä, rasvaton, ei lisätty d-vitamiinia, luomu|30|2.9|3.6|0.1|d100 a200 r15 t5 p150 A400
29215|Mehu, mehujuoma, c-vitamiinia|45|0.1|11|0|d100 a200 r15 t5 p150 A300
29216|Kiisseli, mehukeitto, 30 mg c-vitamiinia|75|0.1|18.3|0|d100 a150 r15 p100 A200
29217|Kangasrousku|21|2.1|1.2|0.5|a200 p100 A270
29219|Pinaattiohukainen, maidoton|128|4.4|13.8|5.9|k15 a150 p100 A200
29222|Hernekeitto, kasvishernekeitto|57|4.2|6.4|0.5|d100 a350 r15 p200 A400
29223|Lasagne, naudanpaisti|150|8.6|13.6|6.5|d120 a300 r18 p220 A350
29226|Poronkäristys, vähärasvainen|168|21.8|0|9|d85 a200 r17 p150 A250
29228|Juusto, fetajuusto, vuohenmaito, öljyssä|328|17.1|1.1|28.8|d60 a40 p20 A60
29229|Porkkana, keitetty, suolaton|33|0.6|5.7|0.2|k60 d50 a60 r10 p40 A100
29232|Sekaleipä, rieska, peruna-ohra, perunasosejauhe|190|4.2|37.2|1.4|k50 s35 i125 a50 p30 A70
29233|Munkki, paistettu rypsiöljyssä|311|7.5|46|10.1|k90 s80 i125 a80 p35 A105
29237|Lese, ruislese|279|15|26|4.3|d17 a25 r2.5 p15 A35
29238|Kevätkääryle, kasvistäyte|114|2.5|12|6|k20 a200 p100 A300
29239|Juusto, mozzarella, rasvaa 20 %, tuorejuusto|266|18.6|0|20.9|a40 p20 A60
29240|Kevätkääryle, jauhelihatäyte|170|5.9|11.9|10.9|k20 a200 p100 A300
29241|Risotto, soija-kasvisrisotto|89|3.9|15.9|0.6|a350 p300 A400
29242|Kikherne-perunapata|91|3.5|12.4|2.3|d100 a300 r15 p200 A400
29247|Kalamureke, maidoton|133|15.3|4.2|6|a120 p100 A150
29248|Perunalaatikko, silakkalaatikko, kevytmaito, ei pekonia|96|7.6|8.4|3.2|a300 p250 A350
29249|Perunalaatikko, silakkalaatikko, kalaliemi|81|6.9|7.2|2.5|a300 p250 A350
29250|Kalakastike, tonnikalakastike, tomaattinen|161|13.7|7.3|8.1|d100 a200 r15 t5 p150 A250
29253|Lihapulla, naudanpaisti, uunissa paistettu|169|18.2|5.9|7.9|k30 s20 i40 a120 p90 A150
29254|Lindströminpihvi, naudanpaisti|147|11|8.6|7.4|k50 a150 p100 A200
29255|Uunikala, ruoanvalmistuskerma|146|17.1|1.2|7.7|a160 p100 A215
29256|Broilerifilee, juustotäyte, uunissa|166|27.2|0|6.2|a160 p120 A200
29257|Lasagne, broilerinliha|156|9.2|15|6.2|d120 a300 r18 p220 A350
29259|Lihapulla, hirvenliha, paistettu voissa|198|18.1|6.6|10.7|a120 p90 A150
29260|Vaalea leipä, naanleipä|276|7.7|44.2|6.8|a50 p30 A70
29262|Lihapulla, hirvenliha, ei kermaa, paistettu|171|17.7|6|8.4|a120 p90 A150
29263|Kirjolohifilee, kasvirasvakerma, leivitetty, uunissa|192|18.5|2.1|12.3|a160 p100 A215
29264|Lasagne, soija-kasvislasagne|128|5.7|13.4|5.2|d120 a300 r18 p220 A350
29266|Kesäkurpitsa, täytetty, soija, riisi|80|3.5|7.4|3.7|a150 p100 A300
29267|Kasvisminestronekeitto|42|1.3|4.3|1.8|d100 a350 r15 p200 A400
29268|Kermaperuna, kahvikerma|114|3.1|12.7|4.9|d100 a225 r15 p120 A300
29269|Kermaperuna, kasvirasvakerma|100|2.9|12|4.1|d100 a225 r15 p120 A300
29270|Makaronilaatikko, liha-makaronilaatikko, naudanpaisti, lihaliemi|101|7.1|7.5|4.6|a300 p250 A350
29271|Makaronilaatikko, liha-makaronilaatikko, naudanliha, lihaliemi|114|6.6|7.4|6.4|a300 p250 A350
29273|Makaronilaatikko, liha-makaronilaatikko, naudanpaisti, kevytmaito,tumma makaroni|105|8.1|9|3.8|a300 p250 A350
29275|Peruna-sipulilaatikko, kasvirasvakerma 15%|106|1.9|10|6.1|d100 a225 p120 A300
29277|Perunalaatikko, jauheliha-perunalaatikko, naudanpaisti, lihaliemi|99|7|9.3|3.5|a300 p250 A350
29279|Hampurilainen, naudanlihapihvi ja vehnäsämpylä|186|11.2|22.3|6.4|k200 a200 p100 A300
29283|Jauhelihapihvi, naudanliha, paistettu|252|15.4|5.4|18.9|k65 a150 p100 A200
29284|Naudanlihapihvi, paistettu voissa|181|25|0.1|8.9|a150 p120 A200
29285|Naudanlihaleike, leivitetty, paistettu öljyssä|230|21.8|10.8|10.9|a175 p150 A195
29286|Naudanlihaleike, leivitetty, paistettu voissa|218|21.9|10.9|9.5|a175 p150 A195
29289|Lihamureke, naudanpaisti, vesi|164|17.1|5.7|7.9|a120 p100 A150
29293|Lihapata, palapaisti, ruoanvalmistusrasva, keskiarvo|97|12.9|2.2|4|a200 p150 A250
29294|Neljänviljanpuuro, vesi, suolaa|44|1.4|7.9|0.5|d100 a230 r15 t5 p150 A320
29295|Karjalanpiirakka, perinteinen, voideltu voilla|174|5.3|25.9|4.8|k60 s35 i90 a80 p40 A130
29304|Salaatti, salaattipöydän antimet, ei kastiketta|45|1|5.8|1.7|d60 a125 p50 A150
29305|Hernekeitto, keskirasvainen naudanliha|82|7.8|5.5|2.2|d100 a350 r15 p200 A400
29306|Uunibanaani|176|1.1|33.6|3.5|a150 p80 A200
29307|Kaurapuuro, vesi, kauraleseitä, suolaa|48|1.8|7.3|0.9|d100 a230 r15 t5 p150 A320
29409|Margariini 60%, becel laktoositon|531|0|0|60|d95 a6 r14 t4.5 p3 A10
29410|Herkkutatti|30|3.1|2.4|0.2|a230 p120 A300
29411|Herkkutatti, kokoon keitetty|46|4.8|3.7|0.4|a150 p80 A200
29412|Äidinmaidonkorvike, jauhe, tuotekeskiarvo|496|9.5|56.4|25.1|d45 a22.5 r6.5 t2 p13.5 A31.5
29413|Äidinmaidonkorvike, käyttövalmis, tuotekeskiarvo|68|1.3|7.7|3.5|k200 d100 a200 r15 t5 p100 A300
29496|Makaroni, gluteeniton|359|9.3|73.6|1.8|d55 a70 p55 A80
29497|Pasta, gluteeniton, tuotekeskiarvo, keitetty, suolaton|103|2|21.7|0.6|a175 p135 A200
29498|Risotto, broileririsotto|145|8.1|20.4|3|a350 p300 A400
29499|Jauho, jauhoseos, luontaisesti gluteeniton, riisi-maissi-peruna|348|2.5|80.6|0.6|a25 p15 A35
29500|Vanukas, riisivanukas, vaniljariisi|107|2.7|18.8|2.1|d100 a150 r15 t5 p100 A200
29501|Tonikki, tonic vesi|36|0|8.9|0|d100 a300 r15 t5 p170 A500
29510|Palsternakka, keitetty, suolaton|65|0.5|12|0.4|k150 s100 i200 a60 p40 A100
29511|Juuriselleri, keitetty, suolaton|33|1.2|4.6|0.4|k600 s200 i800 a60 p40 A100
29682|Seiti, keitetty, suolaton|91|19.9|0|1.1|a160 p100 A215
29683|Kampela, keitetty, suolaton|87|17.1|0|2|a160 p100 A215
29684|Turska, keitetty, suolaton|87|19.6|0|0.9|a160 p100 A215
29685|Täysmehu, luumutäysmehu|23|0|5.3|0|d100 a200 r15 t5 p150 A300
29686|Kalkkuna, keitetty, suolaton|142|29.8|0|2.3|a200 p100 A300
29687|Makeinen, salmiakkimakeinen|370|4.6|86|0.1|k3 s2 i7.5 a80 p30 A140
29749|Keksi, leivoskeksi, keskiarvo|376|3.9|63.2|11.3|k13 a26 p13 A65
29753|Keksi, pikkuleipä|455|4.9|50.4|25.8|k5 a13 p5 A25
29754|Keksi, pikkuleipä, perunajauhoa, fruktoosilla makeutettu|455|4.9|50.4|25.8|k5 a13 p5 A25
29756|Keksi, suklaakeksi, teollinen, keskiarvo|461|6.2|61.2|21.8|k13 a30 p15 A75
29759|Keksi, lastenkeksi, keskiarvo|442|4.5|71.1|15|a13 p5 A25
29760|Keksi, kaurakeksi, teollinen|461|6.4|61.9|20|a13 p5 A25
29761|Keksi, vohvelikeksi|498|3|65.4|24.7|k10 a20 p10 A50
29763|Korppu, sokerikorppu, rasvaton maito, teollinen|397|8.3|69|8.9|k10 a20 p10 A40
29764|Korppu, sokerikorppu, vesi, teollinen|394|8.2|68.3|8.8|k10 a20 p10 A40
29765|Korppu, sokerikorppu, kevytmaito, kotitekoinen|384|8.3|68.5|7.6|k10 a20 p10 A40
29766|Korppu, grahamkorppu, vesi, teollinen|371|10.4|62.9|7.3|k10 a20 p10 A40
29767|Korppu, grahamkorppu, maito, kotitekoinen|364|10.5|63.1|6.4|k10 a20 p10 A40
29768|Korppu, vehnäkorppu, maito, teollinen|376|10.3|64.7|7.3|k10 a20 p10 A40
29769|Keksi, suolakeksi|442|9|57.9|18.7|k4.5 a10 p5 A25
29770|Keksi, voileipäkeksi, vesikeksi|444|10.4|68.3|13.3|k8 a16 p8 A40
29771|Näkkileipä, ruisnäkkileipä, kuitua 17%|360|11.2|64.3|2.3|k15 s10 i20 a35 p20 A50
29772|Hapankorppu|360|10.8|65.8|2.1|k6 i10 a30 p10 A50
29775|Muro, maissihiutale, sokerihuurrettu|387|5|88.3|0.5|d13 a30 p25 A35
29776|Muro, weetabix, muroke|412|14|76.8|2.6|k18 a36 p18 A54
29777|Muro, weetabix, banaani, muroke|413|10.6|75.6|5.2|k18 a36 p18 A54
29778|Muro, vehnärengasmuro|386|8.1|75.1|4.5|a30 p25 A35
29779|Muro, neljänviljanmuro|397|6.9|81.1|3.8|a30 p25 A35
29780|Muro, suklaamuro, keskiarvo|405|5.6|79.3|6.1|d13 a30 p25 A35
29781|Muro, riisi-vehnähiutale|363|10|75.7|1.4|a30 p25 A35
29782|Muro, lesemuro, täysjyvävehnä|358|11.2|65.7|2.4|d30 a30 r4.5 p25 A35
29783|Muro, riisimuro|383|6.8|85.6|1.2|d15 a30 r3 p25 A35
29784|Mysli, viljainen|368|8.5|61.1|7.6|d40 a25 r6 t3 p12 A40
29785|Mysli, perus|349|9.3|65.9|2.9|d45 a25 r7 t3 p12 A40
29787|Sekaleipä, kauraleipä, vesi|256|8.5|46.6|2.8|k20 a30 p20 A40
29788|Sekaleipä, ohraleipä, vesi, hiivaleipä- ohra-, vehnäjauho|210|5.9|40|1.8|k20 a30 p20 A40
29789|Vaalea leipä, juustopatonki|286|9.6|51.8|3.5|a30 p20 A40
29790|Vaalea leipä, valkosipulipatonki|280|8.7|53.5|2.6|a30 p20 A40
29791|Sekaleipä, porkkanaleipä, vesi|265|8.1|49.5|2.7|k50 s30 i70 a30 p20 A40
29792|Sekaleipä, porkkanasämpylä, vesi|266|8.4|49.4|2.7|a30 p20 A40
29793|Vaalea leipä, juustosämpylä, vesi|287|9.5|51.7|3.7|k50 a30 p20 A40
29794|Sekaleipä, kaurasämpylä, vesi|256|8.5|46.6|2.8|k50 s30 i70 a30 p20 A40
29795|Paahtoleipä, vehnä, vesi|279|8.1|51.9|3.5|k20 a30 p20 A40
29796|Paahtoleipä, grahampaahtoleipä, vesi|291|9|51.2|4.3|k25 a30 p20 A40
29797|Paahtoleipä, ruispaahtoleipä|286|8.4|51.5|3.7|a30 p20 A40
29798|Sekaleipä, rouheleipä, vaalea, vesi|271|8.7|49.7|2.8|a30 p20 A40
29799|Sekaleipä, rouhesämpylä, vesi, vaalea|277|8.7|51.7|2.8|a30 p20 A40
29800|Sekaleipä, sämpylä, ruisrouhesämpylä, vesi|266|8.2|49.1|2.7|a30 p20 A40
29801|Vaalea leipä, perunarieska, teollinen|233|6.9|46.4|1|a50 p30 A70
29802|Sekaleipä, ohrarieska, teollinen|229|7.1|44.9|1.2|k50 s35 i125 a50 p30 A70
29803|Sekaleipä, rieska, peruna-ohra, vesi, vehnäjauho, teollinen|224|6|45.3|0.9|k30 s35 i125 a50 p30 A70
29804|Sekaleipä, vesi, vehnä-, ruisjauho, perunahiutale|274|7.8|51.4|2.6|k20 a30 p20 A40
29805|Sekaleipä, vaalea, vesi, vehnäjauho, vehnärouhe|285|9.3|49.5|4.5|k20 a30 p20 A40
29806|Paahtoleipä, monivilja|267|8.4|45.8|4.4|a30 p20 A40
29807|Sekaleipä, sämpylä, monivilja|290|9.2|50.3|4.4|k50 a30 p20 A40
29808|Sekaleipä, ruissämpylä|259|7.8|47.2|2.8|a30 p20 A40
29809|Sekaleipä, perunalimppu, vehnä-, ruisjauho, perunahiutale|248|6.4|49.9|1|k30 a30 p20 A40
29810|Sekaleipä, setsuuri, pääsiäislimppu/joululimppu|282|8|52.5|2.9|k20 a30 p20 A40
29811|Ruisleipä, ruissekaleipä|268|8.3|50.1|1.6|k20 a30 p20 A40
29812|Näkkileipä, vehnänäkkileipä, kuitua 7%|450|14|77.2|7.4|k15 s10 i20 a35 p20 A50
29813|Näkkileipä, grahamnäkkileipä, kuitua 8%|411|13.3|70.4|6.3|k15 s10 i20 a35 p20 A50
29814|Ruisleipä, varrasleipä|308|9.2|56.4|1.8|a35 p20 A50
29815|Korppu, vehnäkorppu, vesi, teollinen|379|10.3|65.5|7.3|k10 a20 p10 A40
29819|Piimä, gefilus-piimä, rasvaton, d-vit 1 ug, probiootteja|30|2.9|3.6|0.1|d100 a270 r15 t5 p170 A450
29822|Jauho, maissijauho, karkea, polentajauho|349|8.5|70.3|1.6|d55 a25 r8 p15 A35
29823|Jauho, maissijauho, hienoksi jauhettu|379|5.6|83.8|1.4|d55 a25 r8 p15 A35
29851|Lampaanliha, vähärasvainen, keitetty, suolaton|262|27.1|0|17.1|a120 p100 A150
29975|Ateriankorvike, proteiinijuomajauhe, herbalife formula 1, 35 % proteiinia|372|34.6|34.6|8.8|v26 a26 p13 A39
30005|Ateriankorvike, proteiinijuoma maitoon, herbalife formula 1|66|6|7.7|0.9|v276 a276 p140 A415
30051|Täysksylitolipastilli|227|1.1|0|0.8|k0.6 a1.2 p0.6 A3
30149|Porsaankylki, ribsit, paistettu|556|23.7|0|52|a135 p90 A195
30151|Pannukakku, laktoositon maitojuoma|131|7|17|3.5|k85 a170 p85 A250
30152|Makaronilaatikko, liha-makaronilaatikko, sianliha, kevytmaito|111|7.3|8.9|5|a300 p250 A350
30153|Kaalilaatikko, lihaton, munamaito|77|2.9|12.2|1.3|a300 p250 A350
30154|Nakkikeitto|59|2.7|4|3.4|d100 a350 r15 p200 A400
30155|Jauhelihakastike, ruskea kastike, sianliha, rasvaa|141|10.4|2.1|10.2|d100 a180 r15 t5 p100 A250
30156|Hirvenlihakäristys|136|20.2|0|6.1|d85 a200 r17 p150 A250
30157|Grillimakkara, grillattu|247|11.2|9|18.6|a100 p50 A200
30158|Ohrapuuro, uunissa, maito, ohrasuurimo, suolaa|88|4|12.6|2|d100 a230 r15 t5 p150 A320
30159|Riisipuuro, maito, riisi, suolaton|93|3.9|15.2|1.6|d100 a230 r15 t5 p150 A320
30161|Kaurapuuro, rasvaton maito, suolaa|81|4.7|12.3|1|d100 a230 r15 t5 p150 A320
30162|Riisipuuro, täysmaito, riisi, suolaa|111|3.9|15.2|3.6|d100 a230 r15 t5 p150 A320
30163|Ateriasalaatti, tonnikalasalaatti, kananmuna, ei kastiketta|61|7.7|1.7|2.3|d75 a250 p200 A300
30164|Ateriasalaatti, katkarapusalaatti, kananmunaa, ei kastiketta|42|5.5|1.7|1.2|d75 a250 p200 A300
30166|Salaatti, sienisalaatti, kevytkerma|59|1.8|2.7|4.1|d75 a60 p50 A70
30167|Ateriasalaatti, caesarsalaatti, broileri, juusto, caesarkastike, krutonki|225|11|8.3|16.4|a250 p200 A300
30168|Hampurilainen, naudanlihapihvi ja rouhesämpylä|236|13.2|14.7|13.5|k200 a200 p100 A300
30169|Hampurilainen, kanahampurilainen, rouhesämpylä|233|10.2|22.5|10.8|k200 a200 p100 A300
30170|Hampurilainen, kasvishampurilainen, rouhesämpylä|196|5.5|23|8.5|k200 a200 p100 A300
30171|Hampurilainen, ruishampurilainen, porsaan ulkofilee|203|11.3|14.6|10.2|k200 a200 p100 A300
30172|Sokerivesikuorrutus|342|0|84.1|0|a25 p10 A40
30174|Pulla, korvapuusti, runsasrasvainen, vesi, öljy|337|6.8|45.4|13.7|k60 s40 i105 a70 p40 A105
30175|Kaurapuuro, vesi, omena-kaneli, sokeria, suolaton|46|1.3|7.7|0.7|d100 a230 r15 t5 p150 A320
30178|Vatruska, voideltu|184|2.8|20.8|9.6|a80 p40 A130
30179|Hirvenlihakastike, ruoanvalmistuskerma|168|16.7|1.5|10.2|a200 p150 A250
30180|Makaronilaatikko, soija-makaronilaatikko, kevytmaito|91|7|10.2|2|a300 p250 A350
30181|Makaronilaatikko, kala-makaronilaatikko, tonnikala, kevytmaito|109|10.2|7.9|3.9|a300 p250 A350
30182|Kinkkukastike, maitopohjainen, sinihomejuustoa, ruoanvalmistuskermaa|165|9.6|4.8|11.7|d100 a200 r15 p150 A250
30184|Lohifilee, paistettu|221|20.3|0|15.6|a160 p100 A215
30185|Vanukas, soijavanukas|71|4.2|13|0|d100 a125 p100 A250
30186|Vehnätortilla|302|7.2|45.8|9.4|k63 s42 i91 a130 p50 A200
30187|Maissinaksu, suolaton|379|5.6|83.8|1.4|k1 a25 p10 A50
30188|Veriohukainen, teollinen|162|8.5|16.2|6.4|k25 a150 p100 A200
30189|Pinaattiohukainen, teollinen|165|5.4|20.7|6.4|k15 a150 p100 A200
30190|Jauho, kaurajauho|391|12.6|63.9|7.1|d55 a25 r8 p15 A35
30192|Risotto, jauheliha-papurisotto, naudanliha|142|7.5|15|5.3|a350 p300 A400
30193|Pasta, moniviljapasta, vehnä, ruis, ohra|361|15|66|2.5|d55 a70 r7.5 p55 A80
30194|Urheilujuoma, hiilihydraattijuoma, powerade, gatorade|27|0.1|6.7|0|d100 a300 r15 t5 p170 A500
30195|Vanukas, maitosuklaavanukas, teollinen, keskiarvo|124|4|19.2|3.2|a120 r15 t5 p100 A240
30200|Kebableipä, pitakebab, rullakebab, grilliruoka|194|9|14|11.1|a350 p200 A450
30201|Uunikala|142|21.9|0|6|a160 p100 A215
30202|Sushi, tonnikala, ilman levää, nigiri|144|10.9|19.2|2.1|k35 a100 p50 A200
30203|Sushi, levärulla, tuoresuolattu lohi, maki|173|10.1|21.1|4.8|k27 a100 p50 A200
30204|Kasviskuskus|135|3.7|20|3.9|a350 p300 A400
30205|Lihapulla, lihapyörykkä, teollinen|237|12.3|11.2|15.8|k15 a120 p90 A150
30206|Viineri, vaniljakiisseli, hillo, vesi, leipomo|352|5.6|36.8|19.9|k80 s40 i105 a55 p35 A105
30207|Soijajuoma, kalsiumia|40|3|2|2|d100 a200 r15 p150 A400
30208|Kaurajuoma, maidoton, lisätty kalsiumia|39|1|6.2|1|d100 a200 r15 t5 p150 A400
30209|Kaurajuoma, maidoton, lisätty kalsiumia ja vitamiineja|57|1|9.3|1.5|d100 a200 r15 t5 p150 A400
30210|Kaurajuoma, maidoton, oat drink|41|1|7.2|0.7|d100 a200 r15 t5 p150 A400
30212|Riisijuoma, lisätty kalsiumia|47|0.1|9.4|1|d100 a200 r15 p150 A400
30213|Wok-kasvikset, maissi-porkkana-herne-parsakaali-paprika-sieni-purjo|56|2.8|8.3|0.6|d50 a80 p50 A110
30214|Vesikastanja|97|1.4|20.9|0.1|k9 a60 p36 A90
30215|Wok-kasvikset, porkkana-herne-vesikastanja- bambunverso-paprika-sieni|46|2.1|7.6|0.3|d50 a80 p50 A110
30216|Wok-kasvikset, wokattu, maissi-porkkana-herne-parsakaali-paprika-sieni-purjo|136|3.2|9.5|8.7|a100 p50 A150
30217|Wok-kasvikset, wokattu, porkkana-herne-vesikastanja-bambunverso-paprika-sieni|124|2.4|8.7|8.4|a100 p50 A150
30218|Wok-kasvikset, lanttu-porkkana-parsakaali-vesikastanja-maissi-herne-sieni|59|2.2|10|0.4|d50 a80 p50 A110
30219|Wok-kasvikset, wokattu, lanttu-porkkana-parsakaali-vesikast.-maissi-herne-sieni|139|2.5|11.5|8.5|a100 p50 A150
30221|Riisi-kauraseos|374|10.9|69.5|4.1|d78 a70 p50 A100
30222|Runebergintorttu|405|6.1|43.9|22.4|k80 a80 p40 A160
30223|Bataatti, kuorittu|81|1.6|16.8|0.1|k130 a60 p40 A100
30224|Virvoitusjuoma, kolajuoma light, keinotekoisesti makeutettu|0|0.1|0|0|d100 a400 r15 t5 p300 A500
30225|Broileri-kasviswokki, wokkivihannekset|106|11.7|4.7|4.1|a200 p100 A350
30226|Porsas-kasviswokki, wokkivihannekset|234|12.7|5.2|17.9|a200 p100 A350
30259|Pakastekasvissekoitus, peruna-sipulisekoitus|72|1.8|14.4|0.2|a200 p120 A340
30260|Peruna-sipulilaatikko, pakastesekoitus, kasvirasvakerma 15%|111|2|11.3|6.1|d100 a225 p120 A300
30261|Grillimakkara, keitetty|230|10.4|8.4|17.3|a100 p50 A200
30262|Poronliha, paistettu|201|24.8|0|11.3|a150 p120 A200
30265|Broilerin siipi, nahkoineen|185|17.5|0|12.8|a215 p140 A285
30268|Broilerin siipi, nahaton|121|22|0|3.5|a215 p140 A285
30271|Broilerin siipi, marinoitu, raaka|190|15.1|1.1|14.1|a215 p140 A285
30272|Broilerin siipi, marinoitu, uunissa|272|21.5|1.6|20.1|k25 s20 i35 a150 p100 A200
30273|Leikkelemakkara, kinkkumakkara, rasvaa 16 %|177|10.9|1|13.1|k11 s8 i20 a11 p5 A22
30274|Leikkelemakkara, balkanmakkara, rasvaa 21,5 %|252|10.6|4.3|19.3|k11 s8 i20 a11 p5 A22
30275|Leikkelemakkara, goutermakkara, rasvaa 13,8 %|188|9.8|6.7|11.9|k11 s8 i20 a11 p5 A22
30278|Muikkusäilyke, tomaattikastikkeessa|173|16.2|1.6|11.4|a100 p50 A200
30279|Leikkelemakkara, lauantaimakkara, kevyt, maitoproteiinia, rasvaa 14 %|190|9.6|7.2|12.6|k11 s8 i20 a11 p5 A22
30281|Nakki, juustoinen|236|12.5|1.3|17.7|k30 i40 a150 p60 A210
30282|Kampelafilee, leivitetty, paistettu pannulla|193|12.4|20.6|6.5|a160 p100 A215
30286|Kampelafilee, leivitetty, uunissa|157|13|21.7|1.7|a160 p100 A215
30292|Lenkkimakkara, juustoinen|239|11.4|7.4|15.9|d70 a125 p70 A250
30294|Leikkelemakkara, vähäsuolainen, rasvaa 3,5 %|103|10.3|7.5|3.1|k11 s8 i20 a11 p5 A22
30295|Leikkelemakkara, balkanmakkara, kevyt, rasvaa 10 %|156|12|4.3|8.9|k11 s8 i20 a11 p5 A22
30298|Pulla, keskirasvainen, kevytmaito, keinotekoisesti makeutettu|306|9|47.1|8.3|k50 s35 i75 a55 p35 A105
30299|Kalkkunaleike, leivitetty, uunissa|244|19.6|13.3|12.4|a175 p150 A195
30303|Kalapyörykkä, teollinen|224|14.5|12.8|11.6|k15 s10 i20 a120 p90 A150
30305|Meetvursti, kevyt, rasvaa 15 %|240|24.9|0|13.5|k6 s2 i10 a12 p4 A20
30306|Meetvursti|372|22.3|0.5|31.6|k6 s2 i10 a12 p4 A20
30310|Sulatejuusto, rasvaa 5 %, vähärasvainen|139|23|0.3|5|k20 d100 a15 r15 p7 A25
30311|Kalakukko, kirjolohi|241|11.1|21.7|11.5|a80 p40 A130
30312|Feta-kasvispannu|102|3.5|3.1|8|a180 p90 A280
30313|Kalakastike, lohikastike, kermainen|105|7.4|2.7|7|a200 p150 A250
30314|Broilerikeitto, kasviksia, kermainen|56|4.7|1.7|3|d100 a350 r15 p200 A400
30315|Kanaliemi, laimennettu|10|0.3|0.4|0.8|d100 a300 r15 t5 p200 A400
30316|Broilerinleike, leivitetty, kariniemen kananpojan paneroitu pihvi|277|12.5|17.1|17.6|a175 p150 A195
30317|Nakki, tuotekeskiarvo|212|11.3|1.2|18.2|k30 i40 a150 p60 A210
30318|Lenkkimakkara, keskiarvo|210|9.7|7.6|15.8|d70 a125 p70 A250
30319|Leikkelemakkara, jahtimakkara, rasvaa 17 %, tuotekeskiarvo|216|10.4|5.8|14.9|k11 s8 i20 a11 p5 A22
30321|Grillimakkara, kevyt, tuotekeskiarvo|167|11.7|4.3|10.1|k100 d70 a100 p50 A200
30322|Ryynimakkara, tuotekeskiarvo|242|7.9|20.3|12.6|k120 a100 p50 A200
30324|Lenkkimakkara, kevyt, tuotekeskiarvo|162|9.8|8.8|9|d70 a125 p70 A250
30325|Nakki, kevyt, tuotekeskiarvo|157|11.5|5.1|9|k30 i40 a150 p60 A210
30326|Grillimakkara, kevyt, grillattu|179|12.6|4.6|10.9|a100 p50 A200
30327|Grillimakkara, lihaisa, grillattu|270|14.1|0.8|23.7|a100 p50 A200
30328|Lenkkimakkara, kevyt, grillattu|174|10.6|9.4|9.7|a125 p70 A250
30329|Nakki, kevyt, grillattu|169|12.4|5.5|9.7|a150 p60 A210
30330|Nakki, grillattu, juustoinen|254|13.4|1.4|19|a150 p60 A210
30331|Lenkkimakkara, juustoinen, grillattu|257|12.2|8|17.1|a125 p70 A250
30332|Grillimakkara, kevyt, uunissa|179|12.6|4.6|10.9|a100 p50 A200
30333|Grillimakkara, lihaisa, uunissa|270|14.1|0.8|23.7|a100 p50 A200
30334|Lenkkimakkara, kevyt, uunissa|174|10.6|9.4|9.7|a125 p70 A250
30335|Lenkkimakkara, uunissa|226|10.4|8.2|17|a125 p70 A250
30336|Lenkkimakkara, juustoinen, uunissa|257|12.2|8|17.1|a125 p70 A250
30338|Nakki, uunissa|228|12.2|1.2|19.6|a150 p60 A210
30339|Nakki, kevyt, uunissa|169|12.4|5.5|9.7|a150 p60 A210
30340|Nakki, uunissa, juustoinen|254|13.4|1.4|19|a150 p60 A210
30341|Nakki, kevyt, keitetty|157|11.5|5.1|9|a150 p60 A210
30342|Grillimakkara, paistettu ilman rasvaa|255|11.5|9.3|19.2|a100 p50 A200
30344|Lauantaimakkara, paistettu ilman rasvaa|232|11.9|6.6|17.7|a160 p80 A240
30345|Lauantaimakkara, paistettu rasvassa|280|10.4|8.3|23|a160 p80 A240
30346|Riisi, pitkäjyväinen, keitetty, suolaton|147|3.2|31.6|0.4|d80 a110 r12 p70 A150
30347|Riisi, pitkäjyväinen, kasvisliemessä, keitetty|152|3.4|31.8|0.8|d80 a110 r12 p70 A150
30348|Riisi, tumma, keitetty, suolaton|140|2.8|28.8|0.9|d80 a110 r12 p70 A150
30349|Täysjyväriisi, keitetty, suolaa|145|3.2|28.5|1.2|d80 a110 r12 p70 A150
30350|Ruis-riisiseos, keitetty, suolaton|139|3.4|29.4|0.6|a110 p70 A150
30351|Riisi-kauraseos, keitetty, suolaa|150|4.3|27.8|1.7|a110 p70 A150
30352|Riisi-kauraseos, keitetty, suolaton|150|4.3|27.8|1.7|a110 p70 A150
30356|Makaroni, keitetty, suolaton|98|3.1|19.9|0.3|d65 a175 r11 p135 A200
30357|Pasta, spagetti, keitetty, suolaton|99|3.1|19.9|0.4|d80 a175 r12 p135 A200
30358|Kauramakaroni, keitetty, suolaa|107|3.8|19.2|1.1|d65 a175 r11 p135 A200
30360|Makaroni, ruismakaroni, keitetty, suolaton|108|3.9|20.1|0.8|d65 a175 r11 p135 A200
30361|Pasta, moniviljapasta, keitetty, suolaton|108|4.5|19.8|0.8|d65 a175 r11 p135 A200
30362|Pasta, moniviljapasta, keitetty, suolaa|106|4.4|19.5|0.7|d65 a175 r11 p135 A200
30366|Perunasose, vesi, margariini|73|1.5|12.1|1.7|d85 a200 r12 p125 A300
30367|Perunasose, rasvaton maito|83|2.1|13|2.2|d85 a200 r12 p125 A300
30368|Perunasose, täysmaito|89|2.1|13|2.8|d85 a200 r12 p125 A300
30369|Raakamakkara, siskonmakkara|212|10|0.9|16.7|k35 a150 p60 A210
30370|Grillimakkara, juustoinen, lihaisa|225|13.1|1|19|k100 d70 a100 p50 A200
30371|Makkara, verimakkara, mustamakkara|217|9.7|18.6|10.3|a100 p50 A200
30372|Maksamakkara, maksapasteija, keskiarvo|227|12.9|1.4|16.9|a30 p15 A60
30373|Maksamakkara, maksapasteija, kevyt, keskiarvo|147|10.8|4|8.8|a30 p15 A60
30374|Grillimakkara, juustoinen|233|10|8.6|15.9|k100 d70 a100 p50 A200
30380|Tee, jäätee|33|0.1|8|0|d100 a300 r15 t5 p170 A500
30382|Punajuuri, keitetty, suolaton|39|1|7|0.2|k80 a60 p40 A100
30384|Lanttu, keitetty, suolaton|29|1|4.7|0.3|d50 a60 p40 A100
30388|Mehu, mehujuoma, osittain keinotekoisesti makeutettu|30|0.3|6.8|0.1|d100 a200 r15 t5 p150 A300
30390|Mehu, mehujuoma, kevyt, osittain keinotekoisesti makeutettu|16|0.2|3.4|0.1|d100 a200 r15 t5 p150 A300
30391|Täysmehu, päärynätäysmehu|36|0.3|8|0.1|d100 a200 r15 t5 p150 A300
30392|Mehu, mehujuoma|45|0.1|11|0|d100 a200 r15 t5 p150 A300
30394|Mehujuomatiiviste, keskiarvo|200|0.8|47.7|0.2|d100 a30 r15 t5 p25 A50
30395|Täysmehu, karpalo-puolukkatäysmehu|35|0.5|6.2|0.7|d100 a200 r15 t5 p150 A300
30396|Mehu, mehujuoma, sokeriton, keinotekoisesti makeutettu|0|0|0|0|d100 a200 r15 t5 p150 A300
30402|Juusto, puolikova juusto, rasvaa 5 %, turunmaa|168|30.5|0|5|k8 s4 i12 a8 p4 A15
30406|Raejuusto, rasvaa 2-5 %, laktoositon|92|15.8|2.5|2|d85 a15 r9.5 t4 p7 A25
30423|Maito, rasvaton, laktoositon maitojuoma, d-vitamiinia 1 ug|28|3.3|3.1|0.1|a200 r15 t5 p150 A400
30424|Pulla, keskirasvainen, kevytmaito, laktoositon|307|8.1|48.7|8.1|k50 s35 i75 a55 p35 A105
30425|Makaronilaatikko, liha-makaronilaatikko, sika-nauta, laktoositon maitojuoma|119|7.2|8|6.3|a300 p250 A350
30428|Juusto, sinihomejuusto, rasvaa 17 %, aura|260|27|0|17|a40 p20 A60
30429|Juusto, valkohomejuusto, rasvaa 16 %, camembert/brie|247|25|1|16|d90 a40 p20 A60
30430|Siideri, kuiva, 5,5 til% alkoholia|42|0|2.6|0|k400 s330 i500 d100 a330 r15 t5 p170 A500
30432|Siiderijuoma, 0,7 til% alkoholia|43|0.3|9|0|d100 a330 r15 t5 p170 A500
30434|Kalalevite|86|18.4|0.9|0.7|a25 p10 A40
30440|Riisisuklaa|512|7.2|58.6|27.3|a40 p20 A80
30443|Tuorejuusto, rasvaa 15 %, maustettu, creme bonjour light|176|7.6|2.3|15|d100 a15 r15 p7 A25
30444|Tomaatti, aurinkokuivattu, öljyssä|227|5.1|17.5|14.1|k10 d60 a30 p15 A60
30449|Viili, maustamaton, rasvaa 1 %, ykkösviili, vl|41|3.4|4.5|1|d100 a200 r15 t5 p150 A250
30450|Viili, maustettu, rasvaa 2 %, vl|87|2.6|11.8|2|d100 a200 r15 t5 p150 A250
30451|Kivennäisvesi, fruktoosilla makeutettu|11|0|2.8|0|d100 a300 r15 t5 p170 A500
30452|Jogurtti, juotava, rasvaa 0,1 %, vl|66|2.7|13|0.1|d100 a200 r15 t5 p150 A250
30454|Kermaviili, rasvaa 6 %, vl|86|3.1|4.4|6|d100 a100 r15 t5 p40 A200
30455|Kermaviili, rasvaa 3,5 % ,vl|64|3.2|4.8|3.5|d100 a100 r15 t5 p40 A200
30456|Jogurtti, maustettu, rasvaa 2 %, vl, d-vit 0,5 ug|82|2.6|11.9|2|d100 a200 r15 t5 p150 A250
30462|Jogurtti, maustettu, rasvaa 1,5 %, vl|80|3.7|12.3|1.5|d100 a200 r15 t5 p150 A250
30464|Jogurtti, maustettu, rasvaton, laktoositon|72|3.7|13.4|0.1|d100 a200 r15 t5 p150 A250
30478|Kantarelli, paistettu|93|2.4|1.9|7.6|d80 a150 r20 p80 A200
30570|Maltodekstriini|385|0|94.8|0|d55 a15 p5 A30
30572|Grillimakkara, tuotekeskiarvo|230|10.4|8.4|17.3|k100 d70 a100 p50 A200
30573|Grillimakkara, lihaisa, tuotekeskiarvo|251|13.1|0.8|22|k100 d70 a100 p50 A200
30574|Mehu, höyrymehu, mustaherukka, laimentamaton, sokeriton|35|0.7|4.6|0.5|d100 a30 r15 t5 p25 A50
30575|Mehu, höyrymehu, mustaherukka, laimennettu, sokeriton|7|0.1|0.9|0.1|d100 a200 r15 t5 p150 A300
30576|Mehu, gefilus, probiootteja, tuotekeskiarvo|51|0.5|11.6|0.1|d100 a200 r15 t5 p150 A300
30599|Pakastekasvissekoitus, peruna-sipulisekoitus, paistettu|130|2.1|16.9|5.4|a200 p125 A275
30600|Bataatti, uunissa|88|1.7|18.3|0.1|k130 a150 p100 A200
30601|Bataatti, paistettu|141|1.9|19.7|5.3|a60 p40 A100
30602|Bataatti, kuorittu, keitetty, suolaton|81|1.6|16.8|0.1|k130 a60 p40 A100
30603|Bataatti, kuorittu, keitetty, suolaa|81|1.6|16.7|0.1|k130 a60 p40 A100
30604|Bataattisosekeitto, vesi|38|0.7|5.7|1.1|d100 a350 r15 p200 A400
30605|Tonnikala, paistettu|185|26.7|0|8.7|a160 p100 A215
30606|Täysmehu, c-vitamiinia, d-vitamiinia, probiootteja|48|0.5|10.9|0|d100 a200 r15 t5 p150 A300
30607|Mehu, mehujuoma, kuitua|48|0.3|10.8|0.1|d100 a200 r15 t5 p150 A300
30608|Jogurtti, maustettu hillolla, rasvaton|68|3.3|12.9|0.1|d100 a150 r15 t5 p100 A200
30610|Voi, vähäsuolainen|727|1.2|0.8|81.3|d95 a6 r14 t4.5 p3 A10
30612|Kasvirasvalevite 30%, keiju kevyt|303|0.2|9|30|d95 a6 r14 t4.5 p3 A10
30616|Margariini 40%, rainbow/pirkka|355|0.3|0|40|d95 a6 r14 t4.5 p3 A10
30617|Kasvirasvalevite 70%, keiju laktoositon, d-vit 20 ug|619|0|0|70|d95 a6 r14 t4.5 p3 A10
30619|Margariini 60%, keiju normaalisuolainen, d-vit 20 ug|534|0.3|0.5|60|d95 a6 r14 t4.5 p3 A10
30621|Margariini 40%, keiju kevyt laktoositon, d-vit 20 ug|354|0|0|40|d95 a6 r14 t4.5 p3 A10
30629|Margariini 60%, kultarypsi|532|0.2|0.3|60|d95 a6 r14 t4.5 p3 A10
30631|Margariini 60%, teollinen tuotekeskiarvo|533|0.3|0.3|60|d95 a6 r14 t4.5 p3 A10
30633|Mehujuomatiiviste, vitaminoitu|200|0.8|47.7|0.2|d100 a30 r15 t5 p25 A50
30634|Nuudeli, keitetty, suolaa|131|3.9|25.1|1.2|d45 a175 p135 A200
30635|Nuudeli, keitetty, suolaa, öljyä|134|3.8|25|1.6|d45 a175 p135 A200
30636|Siideri, kevyt, 4,7 til% alkoholia|28|0|0.2|0|k400 s330 i500 d100 a330 r15 t5 p170 A500
30638|Gin long drink, kevyt 4,7 til%|26|0|0.2|0|d100 a330 r15 t5 p170 A500
30639|Booli, 7 til.% alkoholia|71|0.2|5.1|0|d100 a330 r15 t5 p170 A500
30641|Kananmuna, omega, kuoreton|138|12.6|0.3|9.7|k55 a60 p30 A180
30646|Ruoanvalmistuskerma, rasvaa 5 %, vl|68|1.5|4.2|5|d100 a50 r15 t5 p25 A100
30664|Suolapähkinä-hedelmä-sekoitus|455|16.8|26|29.7|d65 a50 r13 p20 A100
30665|Ateriankorvike, proteiinipatukka, keskiarvo, n. 30 % proteiinia|406|27.4|47.7|10.5|k60 s30 i80 a60 p27 A85
30666|Kalkkunakastike, ruoanvalmistuskerma, vihanneksia|138|14.9|2|7.4|d100 a200 r15 p150 A250
30667|Kalkkunakastike, kasvirasvakerma, vihanneksia|132|14.6|1.6|7.4|d100 a200 r15 p150 A250
30668|Risotto, kalkkunarisotto|149|9|20.4|3.1|a350 p300 A400
30669|Nuppuvihannes, keitetty, suolaton, kukkakaali, porkkana, parsakaali|30|1.9|3.5|0.3|d60 a80 p50 A110
30670|Salaatti, pasta-vihannes|97|2.6|9.8|4.9|a100 p50 A150
30671|Rahka, hedelmärahka, kevytmaito, kotitekoinen|74|5.2|11.2|0.6|d100 a180 r15 p125 A250
30672|Rahka, marjarahka, kevytmaito, kotitekoinen|61|5.2|6.9|0.7|d100 a180 r15 p125 A250
30673|Rahka, maustettu, rasvaa 3,5 %|114|6.2|13.6|3.5|d100 a180 r15 p125 A250
30676|Naudanfilee, ulkofilee, uunissa|182|32.4|0|5.7|a120 p100 A150
30677|Naudanfilee, ulkofilee, paistettu|172|28|0|6.6|a150 p120 A200
30728|Tomaattikastike|87|1|5.9|6.1|d100 a100 r15 p50 A150
30731|Kalakastike, lohikastike, tomaattinen|121|9.2|2.8|7.9|a200 p150 A250
30732|Sipulikeitto|27|0.9|3.1|1|d100 a350 r15 p200 A400
30733|Broileri, koipi-reisi, nahkoineen, uunissa|296|25.6|0|21.8|k125 s100 i150 a180 p150 A240
30792|Broileri, koipi-reisi, nahaton|110|19.6|0|3.4|a230 p180 A300
30795|Broileri, koipi-reisi, nahaton, uunissa|156|27.8|0|4.8|k125 s100 i150 a180 p150 A240
30796|Broileri, koipi-reisi, nahaton, grillattu|156|27.8|0|4.8|k125 s100 i150 a180 p150 A240
30818|Salaatti, jäävuorisalaatti, tomaatti, kurkku, vihersekasalaatti|16|0.8|1.9|0.2|d60 a125 p50 A150
30914|Fenkoli, salaattifenkoli|17|0.9|1.8|0.2|k200 a60 p40 A100
30924|Maissipuuro, polenta, suolaa|38|0.9|7.6|0.2|d100 a230 r15 t5 p150 A320
30925|Majoneesi, rasvaa 80 %|723|1.1|1|81|d95 a25 r14 t4.5 p10 A40
30926|Majoneesi, rasvaton|56|0.9|12.4|0.1|d95 a25 r14 t4.5 p10 A40
30968|Pinjansiemen|688|13.7|5|68.4|d80 a15 r12 t4 p5 A30
30991|Pellavansiemen, kokonainen|531|21.1|2.4|43.5|d65 a15 r10 t3 p5 A30
31139|Pasta, vehnänalkiopasta|363|17|64.5|2.4|d55 a70 r7.5 p55 A80
31140|Pasta, vehnänalkiopasta, keitetty, suolaton|109|5.1|19.3|0.7|d65 a175 r11 p135 A200
31144|Sianlihasuikale, marinoitu, raaka|195|13.5|1.4|15.2|a150 p125 A190
31145|Naudanlihasuikale, marinoitu, raaka|190|14.1|1.4|14.4|a150 p125 A190
31146|Sianlihasuikale, marinoitu, paistettu öljyssä|354|16.9|1.8|31.4|d100 a125 r15 p100 A150
31147|Naudanlihasuikale, marinoitu, paistettu öljyssä|328|16.6|1.7|28.7|a120 p100 A150
31148|Broilerisuikale, paistettu, suolaton|191|25|0|10.1|d60 a160 p120 A200
31160|Ruokasooda|0|0|0|0|a15 r15 t5 p5 A30
31174|Pasta, tumma proteiinipasta|356|23.8|52.9|3.7|d55 a70 r7.5 p55 A80
31175|Kvinoa, siemen|357|14.1|57.2|6.1|d90 a90 p45 A180
31179|Kvinoa, keitetty, suolaton|143|5.7|22.9|2.4|a110 p70 A150
31180|Kvinoa, keitetty, suolaa|143|5.7|22.9|2.4|a110 p70 A150
31181|Pasta, tumma proteiinipasta, keitetty, suolaton|107|7.1|15.9|1.1|d65 a175 r11 p135 A200
31211|Kurpitsansiemen|529|24.5|2.9|45.9|d70 a15 p5 A30
31212|Pähkinä, pistaasipähkinä|581|21.4|16.7|46|k1 d60 a50 r9 t3 p20 A100
31213|Papu, mungopapu, keitetty|105|7.7|14.9|0.4|d55 a75 p60 A90
31214|Papu, kidneypapu, keitetty|116|8.6|15.3|0.5|d85 a75 p60 A90
31216|Papu, adukipapu, kuivattu|292|19.9|45.7|0.5|a37.5 p30 A45
31217|Papu, adukipapu, keitetty, suolaton|137|9.3|21.3|0.2|a75 p60 A90
31218|Kikherne, kuivattu|343|21.3|46.4|5.4|a60 p40 A85
31219|Linssi, punainen, kuivattu|304|23.8|45.8|1.3|d80 a60 p40 A85
31225|Linssi, punainen, keitetty|101|7.6|15.6|0.4|d80 a150 p100 A215
31226|Jauho, spelttijauho, täysjyvä|349|13.3|63.5|2.4|d55 a25 r9 t3 p15 A35
31229|Jäätelö, soijajäätelöpuikko, suklaakuorrute|280|2.6|29.3|16.8|k67 a67 p37 A130
31230|Majoneesi, kananmunaton|602|0.9|1|67|d95 a25 r14 t4.5 p10 A40
31231|Soijavalmiste, vaihtoehto kermalle, rasvaa 17,5 %|171|1.8|1.9|17.4|d100 a50 r15 p25 A100
31233|Papu, härkäpapu, keitetty|102|7.6|14.1|0.4|k15 d55 a75 r9 p60 A90
31246|Soijajuoma, vitaminoitu|43|3.1|3|1.5|d100 a200 r15 p150 A400
31247|Soijajuoma, ei lisättyä sokeria|37|3.6|1|1.8|d100 a200 r15 p150 A400
31248|Soijajuoma, suklaa, vitaminoitu|72|2.5|11.1|1.4|d100 a200 r15 p150 A400
31252|Riisikakku, riisikeksi|361|7.9|71.1|2.9|k8 s5 a16 p8 A40
31253|Riisi-maissikakku|364|7.5|73.6|2.6|k8 s5 a16 p8 A40
31254|Suklaarusina|395|5.9|55.9|14.2|k3 a50 p20 A100
31255|Kaakaojuoma, sokeroitu, vesi|21|0.3|3.9|0.3|d100 a250 r15 t5 p170 A450
31256|Pasta, tuorepasta, kananmunaa|272|10.1|46.6|3|d95 a175 r14 p135 A200
31257|Pasta, tuorepasta, kananmunaa, keitetty, suolaton|82|3|14|0.9|d95 a175 r14 p135 A200
31258|Kermavaahto sokeriton, kotitekoinen|330|2|3|35|d50 a25 r7 p10 A50
31364|Hampurilainen, sika-nautapihvi ja vehnäsämpylä|216|9.5|22.3|10.5|k200 a200 p100 A300
31365|Täytetty leipä, pitaleipä, broileri, salaatti, tomaatti, feta|134|7.4|13.8|5.1|k195 a250 p120 A400
31442|Juustoinen kasvissosekeitto, teollinen, valmisateria|65|1.5|5|4|d100 a350 r15 t5 p200 A400
31443|Kanakeitto, teollinen, valmisateria|75|2.9|5.5|4.5|d100 a300 r15 p200 A400
31444|Kalakeitto, kirjolohikeitto, teollinen, valmisateria|68|3.5|6.9|2.8|d100 a300 r15 t5 p200 A400
31445|Broilerikeitto, kana-kookosmaitokeitto|81|4.8|1.3|6.3|d100 a350 r15 p200 A400
31446|Perunalaatikko, kebab-perunalaatikko, kebabkiusaus, teollinen, valmisateria|139|4.6|11.9|7.7|a300 p250 A350
31447|Broilerikastike, ruoanvalmistuskerma|211|12.2|2.6|16.5|d100 a200 r15 p150 A250
31448|Broileri-nuudeliwokki, wokkivihannekset|147|9.2|11.7|6.6|a350 p300 A400
31449|Perunalaatikko, silakkalaatikko, teollinen, valmisateria|142|3.9|11.7|8.6|a300 p250 A350
31450|Perunalaatikko, tonnikala-perunasoselaatikko, kevytmaito|93|7.2|10.6|2.1|a300 p200 A400
31451|Spagettilihavuoka|89|6.5|9.5|2.4|a300 p250 A350
31452|Perunalaatikko, kinkku-perunalaatikko, kinkkukiusaus, teollinen, valmisateria|127|3.8|13.3|6|a300 p250 A350
31453|Peruna-porkkanasose, maito|75|1.7|10.5|2.4|d85 a200 r12 p125 A300
31454|Perunalaatikko, liha-perunasoselaatikko, naudanliha, kevytmaito|115|6.4|10.6|4.9|a300 p200 A400
31455|Risotto, sienirisotto|107|3.2|14.6|3.8|a350 p300 A400
31457|Puolukkahillo|137|0.2|33.5|0.3|d115 a40 r17 t5.5 p17 A65
31459|Omenahillo|171|0.1|41.6|0|d115 a40 r17 t5.5 p17 A65
31462|Täytetty leipä, kolmioleipä, broileri, majoneesi|323|9.4|28.9|18.5|k140 s100 i160 a100 p80 A150
31463|Täytetty leipä, katkarapukolmioleipä|293|8.1|28.4|15.9|k140 s100 i160 a100 p80 A150
31464|Täytetty leipä, kinkkukolmioleipä|298|7.3|31.4|15.5|k140 s100 i160 a100 p80 A150
31465|Täytetty leipä, tonnikalakolmioleipä|299|9.3|28.5|15.9|k140 s100 i160 a100 p80 A150
31466|Makaronilaatikko, liha-makaronilaatikko, teollinen, valmisateria|121|7|12.3|4.7|a300 p250 A350
31467|Broilerikastike, kanaa tikka|145|25.9|0.3|4.3|a200 p150 A250
31468|Mango-chutney, hapanimeläkastike|163|0.8|36|0.2|d100 a100 r15 p50 A150
31469|Kylmä kastike, kurkkuraita, intialainen jogurttikastike|48|1.6|2.6|3.3|d100 a100 r15 t5 p40 A200
31470|Peruna-kukkakaalicurry|178|1.3|4.4|17.2|a300 p200 A400
31471|Lihapata, lammascurry|256|11.1|2.1|22.6|a200 p150 A250
31482|Makaroni, pasta, kananmunaa|299|12.3|49.2|3.6|d55 a70 r7.5 p55 A80
31483|Makaroni, pasta, kananmunaa, keitetty, suolaton|90|3.7|14.8|1.1|d65 a175 r11 p135 A200
31485|Munkki, hilloa ja sokerivesikuorrute, leipomo|299|4.3|50.2|8.4|k90 s80 i125 a80 p35 A105
31487|Maitojauhe, rasvaton, vl, d-vitamiinia 5 ug|352|32.4|52|1|d50 a15 r7 p5 A30
31488|Maitojauhe, rasvaton, laktoositon, d-vitamiinia 5 ug|362|47|40|1|d50 a15 r7 p5 A30
31489|Jauheliha, broilerin, paistettu ilman rasvaa, suolaton|161|27.5|0|5.5|d75 a100 r11 t3.7 p60 A170
31490|Jauheliha, naudan, rasvaa 17 %, paistettu ilman rasvaa, suolaton|325|27.2|0|24.2|d75 a100 r11 t3.7 p60 A170
31492|Maksalaatikko, teollinen, valmisateria|167|5.3|14.3|9.7|a300 p250 A350
31494|Kiisseli, mehukeitto, keinotekoisesti makeutettu, teollinen|9|0|2.1|0|d100 a150 r15 p100 A200
31495|Pellavaöljy|884|0|0|100|d90 a25 r13.5 t4.5 p10 A40
31496|Maitojauhe, rasvaton, d-vitamiinia 5 ug|356|32.4|52.9|1|d50 a15 r7 p5 A30
31497|Maitojauhe, rasvaton, vl|352|32.4|52|1|d50 a15 r7 p5 A30
31498|Maitojauhe, rasvaton, laktoositon|362|47|40|1|d50 a15 r7 p5 A30
31504|Rasvaseoslevite 70%|624|0.6|0.5|70.1|d95 a6 r14 t4.5 p3 A10
31505|Rasvaseoslevite 75%, laktoositon|670|1.1|0.5|75|d95 a6 r14 t4.5 p3 A10
31506|Rasvaseos 40%, vl|391|4|2.2|40.8|d95 a6 r14 t4.5 p3 A10
31508|Rasvaseos, juokseva, 80%, keskiarvo|712|0.3|0.3|80.2|d95 a6 r14 t4.5 p3 A10
31509|Munakas, kinkku-juustomunakas|174|15.1|0.2|12.6|a200 p100 A300
31511|Jogurtti, maustettu, rasvaa noin 4 %, laktoositon|102|3|12.7|4.3|d100 a200 r15 t5 p150 A250
31518|Jäätelö, jogurttijäätelö, rasvaa 9 %|183|2|21.7|9.4|d50 a65 p30 A125
31522|Paahtoleipä, runsaskuituinen, vähäsuolainen|270|7.7|46|4.2|a30 p20 A40
31525|Soijavälipala, alpro, hapatettu, maustamaton, rasvaa 2,3 %, kalsium, vitaminoitu|47|4|2.1|2.3|v125 d100 a150 r15 t5 p100 A200
31530|Voi, laktoositon|727|1.2|0.8|81.3|d95 a6 r14 t4.5 p3 A10
31532|Jauho, jauhoseos, tumma, luontaisesti gluteeniton|334|5.9|70.3|0.8|d55 a25 p15 A35
31534|Jauho, jauhoseos, gluteeniton, vehnätärkkelystä, vitaminoitu, maito|366|4.5|85|0.2|d60 a25 p15 A35
31536|Kalapuikko, lohi, kypsentämätön|196|14.2|13.6|9.2|k50 s25 i100 a125 p70 A175
31537|Pasta, täysjyväriisijauho, luontaisesti gluteeniton|335|6.1|71.3|2.9|a70 p55 A80
31538|Aprikoosisose, sokeriton, c-vitaminoitu|58|1|11.8|0.1|d100 a40 r15 t5 p17 A80
31539|Marjasose, sokeriton, c-vitaminoitu|54|0.7|9.2|0.5|d100 a40 r15 t5 p17 A80
31540|Näkkileipä, luontaisesti gluteeniton, vitaminoitu, kuitua 7,5%|346|4|72.2|2.5|k15 s10 i20 a35 p20 A50
31541|Keksi, välipalakeksi, gluteeniton|443|1.3|73.8|15.3|a20 p10 A50
31542|Paahtoleipä, gluteeniton, vehnätärkkelystä|216|4.1|42.6|3.1|a30 p20 A40
31543|Mysli, hedelmämysli, finax, luontaisesti gluteeniton|351|9|60.9|4.9|d40 a25 r6 t3 p12 A40
31544|Jauho, jauhoseos, vaalea, luontaisesti gluteeniton|342|5|73.5|0.9|d60 a25 p15 A35
31545|Ketsuppi, vähemmän suolaa ja sokeria, felix|76|0.5|16.7|0.2|d120 a20 r18 t5 p10 A50
31547|Papu, vihreä papu, keitetty, suolaton|41|2.3|5.4|0.3|a60 p40 A100
31548|Näkkileipä, gluteeniton, maito ja vehnätärkkelys, vitaminoitu, kuitua 7%|378|6.2|78.8|2.2|k15 s10 i20 a35 p20 A50
31550|Jauho, jauhoseos, vaalea, gluteeniton, vehnätärkkelys, maitojauhe|391|4.9|91|0.1|d60 a25 p15 A35
31552|Guava|66|2.5|9.2|0.9|k65 a100 p50 A150
31553|Maito, kevytmaito, laktoositon maitojuoma, ei lisätty d-vitamiinia, luomu|39|3|3.1|1.5|d100 a200 r15 t5 p150 A400
31555|Granaattiomena, kuorittu|85|1.7|14.7|1.2|k190 s120 i250 d60 a120 p60 A150
31557|Chili, vihreä, tuore|45|2|8|0.2|k10 a3 p1 A10
31558|Kuivakakku, tiikerikakku|413|6.6|42.8|23.7|a50 p30 A100
31559|Kuivakakku, banaanikakku|342|4.8|36.9|19.1|k25 i50 a50 p30 A100
31560|Kakku, juustokakku, uunissa|370|6.8|31.9|23.9|k80 i120 a70 p40 A100
31561|Kakku, juustokakku ilman uunia|201|2.4|11.6|16.2|k80 i120 a70 p40 A100
31562|Täytekakun pohja|296|8|48.6|7.3|k20 s15 i40 a50 p30 A100
31563|Täytekakun pohja, luontaisesti gluteeniton|287|8.5|44.4|7.7|k20 s15 i40 a50 p30 A100
31564|Täytekakun pohja, gluteeniton|301|8.5|48.4|7.7|k20 s15 i40 a50 p30 A100
31565|Täytekakun pohja, ilman kananmunaa|247|5.9|47|3.3|k20 s15 i40 a50 p30 A100
31566|Kääretortun pohja|274|8.4|47.2|5.3|k20 s10 i40 a50 p30 A100
31567|Unelmatortun pohja|272|9.4|42.1|6.6|k20 s10 i40 a50 p30 A100
31568|Kääretortun pohja, leipomo|267|10|43.9|5.3|k20 s10 i40 a50 p30 A100
31569|Kääretortun pohja, luontaisesti gluteeniton|270|7|48.1|5.1|k20 s10 i40 a50 p30 A100
31570|Unelmatortun pohja, luontaisesti gluteeniton|276|8|44.8|6.4|k20 s10 i40 a50 p30 A100
31571|Täytekakun/kääretortun pohja, keinotekoisesti makeutettu|175|7.2|25.1|4.8|k20 s15 i40 a50 p30 A100
31572|Kääretortun pohja, gluteeniton|276|7.6|49.2|5.1|k20 s10 i40 a50 p30 A100
31573|Unelmatortun pohja, gluteeniton|276|8.4|44.1|6.6|k20 s10 i40 a50 p30 A100
31574|Täytekakun/kääretortun pohja, fruktoosilla makeutettu|300|5.5|60.2|3.6|k20 s10 i40 a50 p30 A100
31575|Kakku, mutakakku, kostea suklaakakku, frödinge, pakaste|374|7.9|58.6|10.6|k70 s40 i100 a70 p40 A100
31576|Voikreemitäyte, unelmatortun täyte|598|0.4|38.2|49.9|a80 p30 A140
31578|Kääretorttu, unelmatorttu, luontaisesti gluteeniton|385|5.4|42.5|21.2|k20 s10 i40 a50 p30 A100
31579|Kääretorttu, unelmatorttu, gluteeniton|386|5.7|42.1|21.3|k20 s10 i40 a50 p30 A100
31580|Kääretorttu, vaalea|225|5|43.2|3|k20 s10 i40 a50 p30 A100
31581|Kääretorttu, luontaisesti gluteeniton|233|4.8|44.7|3.4|k20 s10 i40 a50 p30 A100
31583|Kääretorttu, fruktoosilla makeutettu|247|3.7|51.1|2.5|k20 s10 i40 a50 p30 A100
31584|Kuivakakku, maustekakku|435|6.6|46.1|24.4|k25 i50 a50 p30 A100
31585|Kuivakakku, taatelikakku|343|5|41.4|17.4|k25 i50 a50 p30 A100
31586|Täytekakku, käpykakku|308|5.1|41.6|13|k25 i50 a50 p30 A100
31587|Täytekakku, mansikka-kermakakku|243|3.5|29.7|11.9|k70 s40 i100 a50 p30 A100
31588|Täytekakun pohja, leipomo|284|9.2|52.2|3.7|a50 p30 A100
31589|Täytekakku, mansikka-kermakakku, leipomo|259|4.8|31.6|12.4|k70 s40 i100 a50 p30 A100
31590|Kakkukreemi, vanilliinikreemi|341|0|12.5|32.9|a25 p10 A40
31591|Kakku, tiramisu|261|5.1|25.6|14.4|k60 a70 p40 A100
31592|Kakun mokkakuorrutus|392|0.5|79.9|7.2|a25 p10 A40
31594|Kakku, toscakakku, maito|449|7|43|27.4|k70 s40 i100 a70 p40 A100
31595|Täytekakku, suklaa-kermakakku, hillotäyte|247|4.1|38.6|7.9|k70 s40 i100 a50 p30 A100
31597|Täytekakku, kinuskikakku, täytteenä omenasosetta ja vaniljakiisseliä|242|3.8|32.9|10.3|k70 s40 i100 a50 p30 A100
31598|Kreemi, kakun kuorrute|203|4.8|26.1|8.7|a80 p30 A140
31599|Täytekakku, kreemikakku|203|4|35.1|4.7|k70 s40 i100 a50 p30 A100
31601|Täytekakku, kermakakku, kasvirasvakerma|182|3.3|28.8|5.6|k70 s40 i100 a50 p30 A100
31602|Kuivakakku, murokakku|447|6.6|47.9|25.3|k25 i50 a50 p30 A100
31603|Kakku, sacherkakku|428|5.5|37.7|28.1|k70 s40 i100 a70 p40 A100
31604|Täytekakku, prinsessakakku, marsipaanikuorrutus|247|6.3|36.3|8.2|k70 s40 i100 a50 p30 A100
31605|Kuivakakku, piimäkakku|306|5.1|47.5|9.8|k25 i50 a50 p30 A100
31606|Kuivakakku, kermakakku|425|4.7|48.8|22.9|k25 i50 a50 p30 A100
31607|Täytekakku, kinuski-kreemikakku, leipomo|386|3.4|37.3|24.7|k70 s40 i100 a50 p30 A100
31608|Kakkurasva|716|0.6|0.4|80.5|a6 p3 A10
31609|Kakku, porkkanakakku, leipomo|343|5.3|31.5|21.3|k70 s40 i100 a70 p40 A100
31611|Keksi, lastenkeksi, tivoli-keksi, pirkka|444|5.1|72.6|14.1|v5 a10 p5 A25
31613|Keksi, lastenkeksi, carneval, lu, perinteinen|445|5.3|71.7|14.6|v6 a12 p6 A30
31615|Keksi, kaurakeksi, jyväshyvä luonnonhyvät, rypsiöljy|489|7.8|56|25.1|v5 a10 p5 A25
31619|Keksi, digestive välipalakeksi|422|6.8|61.6|15.8|k15 a30 p15 A75
31620|Keksi, cookie, suklainen keksi|493|4.3|62.8|24.5|k19 a40 p20 A100
31621|Keksi, kaurakeksi, teollinen, keskiarvo|450|8.1|59.7|18.6|a13 p5 A25
31622|Keksi, lastenkeksi, muumi kuviokeksi, lu|448|6.1|67.3|16.5|v3 a6 p3 A15
31623|Keksi, välipalakeksi, elovena|386|7.3|51.7|14.5|v30 a30 p15 A45
31624|Keksi, lastenkeksi, luontaisesti gluteeniton, schär|447|3.7|75.8|13.8|a13 p5 A25
31625|Munkki/donitsi, gluteeniton, vehnätärkkelystä|329|2|49.5|13.5|k45 a55 p35 A105
31626|Pulla, korvapuusti, gluteeniton, teollinen, vehnätärkkelys|324|1.7|58.6|8.1|k60 s40 i105 a70 p40 A105
31627|Keksi, digestive välipalakeksi, gluteeniton, vehnätärkkelystä|425|1.9|68.9|15.4|a13 p5 A20
31628|Keksi, vohvelikeksi, suklaakuorrute, semper, gluteeniton|552|6.4|52.4|35|k9 a18 p9 A45
31629|Keksi, sitruunavohveli, luontaisesti gluteeniton, keskiarvo|511|1.7|64|27.4|k10 a20 p10 A50
31630|Keksi, tumma täytekeksi, luontaisesti gluteeniton|464|4.7|59.2|22.6|a27 p13.5 A70
31631|Keksi, murokeksi, luontaisesti gluteeniton, keskiarvo|419|3.5|59.7|18.2|k5 a10 p5 A25
31632|Keksi, voileipäkeksi, luontaisesti gluteeniton|430|2.6|56.5|21.3|k4.5 a10 p5 A25
31633|Keksi, piparkakku, gluteeniton|430|1.7|68.3|16.4|k6 a13 p6 A30
31634|Keksi, cookie, suklainen keksi, luontaisesti gluteeniton, keskiarvo|471|2.8|62.4|23|a40 p20 A100
31635|Korppu, gluteeniton|428|4.6|66.4|15.6|k6 a12 p6 A30
31636|Kakku, muffini, luontaisesti gluteeniton, pakaste|390|4.8|42.9|22.2|k50 s30 i100 a50 p30 A100
31637|Keksi, leivoskeksi, luontaisesti gluteeniton|371|6.7|66.4|7.8|k13 a26 p13 A65
31638|Karjalanpiirakka, luontaisesti gluteeniton, teollinen, keskiarvo|225|6|34.5|6.4|k60 s35 i90 a80 p40 A130
31639|Voileipäkakku, tonnikala|220|11.6|12.5|13.4|a100 p80 A150
31640|Voileipäkakku, kasvis|168|4.5|14.2|9.8|a100 p80 A150
31641|Voileipäkakku, lohi|215|9.7|12.8|13.4|a100 p80 A150
31642|Voileipäkakku, liha|199|9.3|12.4|12|a100 p80 A150
31643|Keksi, piparkakku, teollinen|419|4.6|63.9|15.5|k6 a13 p6 A30
31644|Keksi, piparkakku, kotitekoinen|417|6.5|55.3|18.2|k6 a13 p6 A30
31645|Keksi, fruktoosilla makeutettu|439|7.2|52|22.1|a13 p5 A20
31646|Keksi, leivoskeksi, jaffa appelsiini, lu|403|5|71|10.2|k13 v12.5 a25 p12.5 A62.5
31647|Keksi, murokeksi, kotitekoinen, kananmunaa|446|5.9|54.9|22.2|k5 a10 p5 A25
31648|Keksi, murokeksi, kotitekoinen, kananmunaton|414|3.9|56.2|18.9|k5 a10 p5 A25
31649|Keksi, hanna-tädin pikkuleipä|387|5.7|60.9|12.9|k5 a13 p5 A20
31650|Keksi, tumma täytekeksi, keskiarvo|480|4.3|56|26|k13.5 a27 p13.5 A70
31651|Keksi, suklaakuorrute, teollinen, keskiarvo|480|7.5|58.8|23.4|k5 a13 p5 A25
31653|Keksi, vohvelikeksi, suklaakuorrute|517|7|56.6|28.8|k9 a18 p9 A45
31654|Kakku, muffini, suklaamuffini|447|6.5|41.7|28|k50 s30 i100 a50 p30 A100
31655|Kakku, muffini|378|7|45.6|18.2|k50 s30 i100 a50 p30 A100
31656|Keksi, rypsiöljypohjainen keksi, tuotekeskiarvo|444|7.4|61|17.5|a13 p5 A25
31657|Keksi, lastenkeksi, teollinen, tuotekeskiarvo|433|6.1|69.3|13.8|a13 p5 A25
31659|Tippaleipä, kevytmaito|346|5.4|30.4|22.4|k60 a55 p35 A105
31660|Tippaleipä, rasvaton maito|343|5.4|30.5|22|k60 a55 p35 A105
31663|Keksi, kaurakeksi, sokeriton, kotitekoinen|376|8.1|45.5|17.1|a13 p5 A25
31664|Keksi, kaurakeksi, gluteeniton, kotitekoinen, vehnätärkkelystä|395|3.9|58.7|14.9|a13 p5 A25
31667|Jälkiruokakastike, vaniljakastike, kevytmaito, vehnäjauho|96|4.7|13.2|2.6|d100 a50 r15 t5 p30 A100
31668|Viineri, vaniljakiisseli, kevytmaito|334|7.2|33.9|18.5|k80 s40 i105 a55 p35 A105
31669|Viineri, vaniljakiisseli, rasvaton maito|332|7.2|34|18.2|k80 s40 i105 a55 p35 A105
31670|Viineri, vaniljakiisseli, täysmaito|337|7.2|33.9|18.8|k80 s40 i105 a55 p35 A105
31672|Voitaikina keskiarvo, täytteetön, uunissa|442|5.1|30.5|33.3|k40 a40 p20 A100
31674|Tuulihattu, ei täytettä|237|7|18.7|14.8|k30 s15 i40 a60 p15 A130
31675|Pasta, spagetti, makaroni, luontaisesti gluteeniton|358|8|75.3|1.7|d55 a70 p55 A80
31676|Pasta, luontaisesti gluteeniton, keitetty, suolaton|122|2.7|25.6|0.6|a175 p135 A200
31677|Pasta, spagetti, luontaisesti gluteeniton, kananmunaa|316|2.6|70.5|2.2|d55 a70 p55 A80
31678|Pasta, spagetti, luontaisesti gluteeniton, kananmunaa, keitetty, suolaton|108|0.9|24|0.7|a175 p135 A200
31679|Pasta, kuitupitoinen, luontaisesti gluteeniton|352|8.4|71.5|1.7|d54 a70 p55 A80
31680|Pasta, kuitupitoinen, luontaisesti gluteeniton, keitetty, suolaton|120|2.9|24.4|0.6|a175 p135 A200
31682|Vaalea leipä, gluteeniton, maito ja vehnätärkkelys, vitaminoitu|210|2.6|39.1|4.1|a30 p20 A40
31683|Jauho, jauhoseos, gluteeniton, vehnätärkkelystä, vitaminoitu|406|0|100|0|a25 p15 A35
31684|Vaalea leipä, gluteeniton, vehnätärkkelystä, vitaminoitu|225|1.2|41.3|5|a30 p20 A40
31685|Sekaleipä, luontaisesti gluteeniton|237|2.9|43.3|4.5|a30 p20 A40
31686|Sekaleipä, tattarileipä, luontaisesti gluteeniton|179|5.4|34.7|0.9|a30 p20 A40
31688|Sekaleipä, tumma leipä, luontaisesti gluteeniton|262|3.8|49.3|4.2|a30 p20 A40
31689|Sekaleipä, siemenleipä, luontaisesti gluteeniton|254|5.3|36.9|7.2|k20 a30 p20 A40
31690|Sekaleipä, kauraleipä, luontaisesti gluteeniton|263|4.3|44.9|6.2|a30 p20 A40
31691|Karjalanpiirakka, luontaisesti gluteeniton, moilas|325|5.8|48.7|11.3|k60 v80 s35 i90 a80 p40 A130
31692|Jauho, korppujauho, luontaisesti gluteeniton|215|2.1|43.9|2.7|d50 a25 r7 p15 A35
31693|Makean piirakan murotaikinapohja|446|7.4|51.3|23.1|a150 p75 A300
31694|Omenapiirakka, piimätaikinapohja|315|4.1|47.4|11.5|k90 s50 i130 a120 p80 A160
31695|Makean piirakan pullapohja, rasvaton maito|308|8|48.9|8.2|a150 p75 A300
31696|Makean piirakan pullapohja, kevytmaito|311|8|48.9|8.5|a150 p75 A300
31697|Makean piirakan pullapohja, täysmaito|316|8|48.9|9.1|a150 p75 A300
31698|Piirakan pullapohja, rasvaton maito, sokeriton|292|8.8|43.5|8.4|a150 p75 A300
31699|Piirakan pullapohja, kevytmaito, sokeriton|295|8.8|43.5|8.8|a150 p75 A300
31700|Piirakan pullapohja, täysmaito, sokeriton|301|8.8|43.5|9.4|a150 p75 A300
31701|Makean piirakan muropohja, fruktoosilla makeutettu|445|8.2|46.6|24.9|a150 p75 A300
31702|Piirakan murotaikinapohja, keinotekoisesti makeutettu|421|8.3|38.7|25.6|a150 p75 A300
31703|Piirakan pullapohja, rasvaton maito, fruktoosilla makeutettu|304|8.3|47.4|8.3|a150 p75 A300
31704|Piirakan pullapohja, kevytmaito, fruktoosilla makeutettu|308|8.3|47.3|8.7|a150 p75 A300
31705|Piirakan pullapohja, täysmaito, fruktoosilla makeutettu|313|8.3|47.3|9.3|a150 p75 A300
31706|Piirakan pullapohja, rasvaton maito, keinotekoisesti makeutettu|303|8.6|44.7|9.2|a150 p75 A300
31707|Piirakan pullapohja, kevytmaito, keinotekoisesti makeutettu|307|8.6|44.7|9.6|a150 p75 A300
31708|Piirakan pullapohja, täysmaito, keinotekoisesti makeutettu|312|8.6|44.7|10.2|a150 p75 A300
31717|Piirakan murotaikinapohja, sokeriton|500|7.5|46.5|31.3|a150 p75 A300
31732|Makean piirakan pullapohja, vesi|313|7.1|47.7|9.8|a150 p75 A300
31733|Makean piirakan pullapohja, kananmunaton|314|7.8|50|8.4|a150 p75 A300
31734|Makean piirakan pullapohja, vesi, maidoton, kananmunaton|313|6.8|48|9.6|a150 p75 A300
31742|Rahkapiirakan täyte, rusinoita|159|8.2|21.2|4|d100 a100 r15 t5 p40 A200
31744|Makean piirakan pullapohja, gluteeniton, vehnätärkkelys ja maito|313|4.4|56.2|7.4|a150 p75 A300
31745|Makean piirakan pullapohja, luontaisesti gluteeniton, maito|288|4.5|47.4|7.7|a150 p75 A300
31746|Makean piirakan murotaikinapohja, vehnätärkkelystä, gluteeniton|457|4.3|58.7|22.6|a150 p75 A300
31747|Makean piirakan murotaikinapohja, luontaisesti gluteeniton|434|4.4|51|22.9|a150 p75 A300
31748|Piirakan kermaviilitäyte|207|4.7|21.2|11.2|d100 a100 r15 t5 p40 A200
31749|Piirakan rahkatäyte|157|7.8|16.4|6.4|d100 a100 r15 t5 p40 A200
31751|Rahkamarjapiirakka, pullapohja, rasvaton maito|172|6.6|22.1|5.7|k90 s50 i130 a120 p80 A160
31752|Rahkamarjapiirakka, pullapohja, kevytmaito|173|6.6|22.1|5.8|k90 s50 i130 a120 p80 A160
31753|Rahkamarjapiirakka, pullapohja, täysmaito|174|6.6|22.1|5.9|k90 s50 i130 a120 p80 A160
31768|Raparperirahkapiirakka, muropohja|243|5.3|29.6|10.9|k90 s50 i130 a120 p80 A160
31769|Puolukkarönttönen|137|3.7|26.8|0.7|a90 p60 A120
31772|Feta-pinaattipiirakka, muropohja, jogurttia|270|8.3|20.5|16.9|k115 s80 i150 a120 p80 A160
31773|Rahkavoitaikina|410|8|28|29.4|k40 a150 p75 A300
31774|Perunavoitaikina|374|5.1|31.8|24.9|k40 a150 p75 A300
31775|Juustopiirakka, voitaikinapohja|389|11.4|17.3|30.5|k115 s80 i150 a120 p80 A160
31776|Kalapiirakka, voitakinapohja|331|12.5|12.8|25.7|k115 s80 i150 a120 p80 A160
31777|Lohi-riisipiirakka, voitaikinapohja|282|9.7|18.6|18.7|k115 s80 i150 a120 p80 A160
31778|Kala-riisipiirakka, muropohja|290|11.4|25.8|15.4|k115 s80 i150 a120 p80 A160
31779|Kaalipiirakka, voitaikinapohja|226|3|16.4|16.1|k115 s80 i150 a120 p80 A160
31780|Kinkku-juustopiirakka, muropohja|332|11.2|18.7|23.6|k115 s80 i150 a120 p80 A160
31781|Karjalanpiirakka, tumma, saarioinen|221|4|33.5|6.9|k60 v65 s35 i90 a80 p40 A130
31782|Karjalanpiirakka, perinteinen, saarioinen|244|3.8|33.5|9.8|k60 v68 s35 i90 a80 p40 A130
31783|Karjalanpiirakka, vaalea, saarioinen|231|4.3|33.6|8.3|k60 v65 s35 i90 a80 p40 A130
31784|Karjalanpiirakka, pirkka parhaat, pakaste|228|4.7|34.6|7.1|k60 v55 s35 i90 a80 p40 A130
31785|Karjalanpiirakka, pirkka|223|5.1|34.4|6.6|k60 v65 s35 i90 a80 p40 A130
31786|Karjalanpiirakka, pirkka, pakaste|143|2.6|24.8|3.3|k60 v90 s35 i90 a80 p40 A130
31787|Karjalanpiirakka, cocktail-riisipiirakka, moilas, pakaste|268|4.8|35.1|11.2|k60 s35 i90 a80 p40 A130
31788|Karjalanpiirakka, riisipiirakka, moilas|274|4.6|34.1|12.6|k60 v66 s35 i90 a80 p40 A130
31789|Kakku, mantelitorttu, almondy, pakaste|353|9.7|28|22.3|k70 s40 i100 a70 p40 A100
31790|Kakku, daim-kakku, almondy, pakaste|439|7.4|38.2|28.5|k70 s40 i100 a70 p40 A100
31791|Kakku, juustokakku, almondy, pakaste|308|6.8|11.8|25.9|k70 s40 i100 a70 p40 A100
31792|Täytekakku, marenkikakku, frödinge, pakaste|368|2.8|34.5|24.4|k70 s40 i100 a50 p30 A100
31793|Täytekakku, mansikkakakku, frödinge, pakaste|226|3.6|23.9|12.7|k70 s40 i100 a50 p30 A100
31794|Täytekakku, kinuskikakku, frödinge, pakaste|269|4.4|32.1|13.6|k70 s40 i100 a50 p30 A100
31795|Täytekakku, suklaakakku, frödinge, pakaste|259|4.4|27|14.4|k70 s40 i100 a70 p30 A100
31796|Muna-riisipasteija, voitaikina|338|5.6|24.8|24.1|k75 a80 p40 A130
31798|Lihapiirakka, pirkka|272|7.5|33.5|11.5|k120 v100 s90 i150 a100 p50 A200
31799|Lihapiirakka, atria|288|9.1|33.5|12.6|k120 v100 s90 i150 a100 p50 A200
31800|Karjalanpiirakka, atria|210|5|28.4|7.9|k60 v65 s35 i90 a80 p40 A130
31801|Pulla, keskirasvainen, kevytmaito, fruktoosilla makeutettu|308|8.3|48.6|8.2|k50 s35 i75 a55 p35 A105
31802|Pulla, keskirasvainen, kevytmaito, munaton|311|7.7|51.1|7.7|k50 s35 i75 a55 p35 A105
31805|Pulla, vähärasvainen, kevytmaito|287|8.4|52.4|4|k50 s35 i75 a55 p35 A105
31808|Lihapiirakka, teollinen, tuotekeskiarvo|266|8.5|33.8|10.2|k120 s90 i150 a100 p50 A200
31809|Pulla, pirkka/x-tra, pakaste|291|6.7|45.7|8.3|k50 s35 i75 a55 p35 A105
31811|Ruisleipä, reissumies, oululainen, fazer|272|8.1|51.2|1.5|k30 v29 a35 p20 A50
31812|Ruisleipä, oululainen reilu ruisleipä, fazer|240|6.9|44|1.3|k25 v25 a35 p20 A50
31814|Ruisleipä, real tumma täysjyväleipä, fazer|218|5.8|40.4|1.2|k40 v42 a35 p20 A50
31815|Ruisleipä, puikula ruis, fazer|258|10|45.7|1.5|k30 v28 a35 p20 A50
31816|Ruisleipä, tosi rukiinen, vaasan|255|9.6|45.3|1.3|k30 a35 p20 A50
31817|Ruisleipä, jyvärouhea täysjyväruisleipä, vaasan|246|7.5|38.1|4.6|k35 v36 a35 p20 A50
31818|Ruisleipä, ruissydän, vaasan, ruis-, vehnäjauho|219|7.3|39.1|1.2|k30 v26.9 a35 p20 A50
31819|Ruisleipä, 100 % ruis, halkaistu täysjyväruisleipä, vaasan|232|6.7|41|1.3|k35 v33 a35 p20 A50
31820|Ruisleipä, ruispalat, vaasan|262|9.6|47.2|1.4|k30 v27.5 a35 p20 A50
31821|Ruisleipä, oululainen jälkiuunileipä, fazer|276|8.1|49.3|1.6|k30 v30 a35 p20 A50
31822|Ruisleipä, oululainen jälkiuunileipä, vähemmän suolaa, fazer|278|8.2|49.9|1.6|k30 v30 a35 p20 A50
31823|Ruisleipä, oululainen jälkiuuniviipaleet, fazer|254|7.8|45.9|1.5|k20 v17 a35 p20 A50
31824|Ruisleipä, oululainen jälkiuunivuoka, fazer, täysjyväruisjauho, -lese|227|7.3|39.5|1.6|k30 v32 a35 p20 A50
31826|Ruisleipä, uotilan maalaisruislimppu, fazer, täysjyväruisjauho|246|7.3|45.1|1.5|k25 v25 a30 p20 A40
31827|Ruisleipä, uotilan perunalimppu, fazer, täysjyväruis-, hiivaleipävehnäjauho|238|6.9|45|1.3|k25 v28 a30 p20 A40
31828|Ruisleipä, rovastinlimppu, fazer, täysjyväruis-, hiivaleipävehnäjauho|250|6.7|48.1|1.3|k25 v23 a35 p20 A50
31829|Ruisleipä, oululainen ruislimppu, fazer|258|8|47.5|1.4|k20 v21 a35 p20 A50
31830|Ruisleipä, saaristolaisleipä, rukiinen, saaristolaispalat, vaasan|257|6.7|49.1|1.3|k30 v30 a30 p20 A40
31831|Sekaleipä, moniviljapatonki, fazer, ruiskuitua, siemeniä|307|12.2|45|6.7|k30 a30 p20 A40
31832|Vaalea leipä, juustopatonki, fazer, vehnäjauho|276|11|42|6.4|k25 a30 p20 A40
31833|Paahtoleipä, paahtosämpylä monivilja, fazer|268|8.1|40.3|6.4|k35 v66 a30 p20 A40
31834|Paahtoleipä, paahtosämpylä ruis, fazer|260|6.7|42.6|4.9|k35 v66 a30 p20 A40
31835|Vaalea leipä, juustosämpylä, fazer, vehnäjauho|332|12|49.7|8.6|k35 v70 a30 p20 A40
31837|Sekaleipä, oululainen reilu täysjyväviipaleet, fazer, rypsiöljyä|266|8.9|43.2|4.7|k30 v32 a30 p20 A40
31838|Sekaleipä, oululainen reilu vehnäleseviipaleet, fazer, vehnäjauho, -lese|250|8.5|45.3|2.4|k30 v29 a30 p20 A40
31839|Vaalea leipä, oululainen reilu vehnäviipaleet, fazer, vehnäjauho|269|8.8|51.1|2.2|k30 v29 a30 p20 A40
31840|Paahtoleipä, moniviljaleipä, fazer alku|281|9|43.1|6.9|k45 v44 a30 p20 A40
31841|Sekaleipä, kauraleipä, fazer, vehnäjauho, kaurahiutale|258|8.8|49.1|1.8|k30 v30 a30 p20 A40
31842|Vaalea leipä, maalaisleipä, fazer, vehnäjauho|253|8.5|50.2|1|k30 v30 a30 p20 A40
31845|Paahtoleipä, ruispaahto, fazer, vehnäjauho, ruiskuitu, kaurakuitu|230|6.5|40.5|2.6|k35 v34 a30 p20 A40
31846|Paahtoleipä, kaurapaahto, fazer, vehnäjauho, kaurahiutale,-kuitu|272|8.2|48.2|3.5|k25 v22 a30 p20 A40
31847|Paahtoleipä, täysjyväpaahto, fazer, täysjyvävehnäjauho, vehnäjauho|276|8.4|48.1|4.1|k25 v22 a30 p20 A40
31848|Paahtoleipä, vehnäpaahto, fazer, vehnäjauho, vehnäkuitu|271|7.9|49.3|2.9|k20 v19 a30 p20 A40
31854|Sekaleipä, puikula kaura, fazer|270|11.1|40.4|5.9|k30 v31 a30 p20 A40
31856|Paahtoleipä, arkipaahto vehnä, vaasan, vehnäjauho|264|8|47.1|3.9|k20 v17 a30 p20 A40
31857|Paahtoleipä, arkipaahto graham, vaasan|249|7.7|45.9|2.9|k20 v17 a30 p20 A40
31858|Paahtoleipä, 100 % ruispaahto, vaasan, ruisjauho,-rouhe,-mallas,-kuitu|253|11.4|39.6|3.3|k25 v23 a30 p20 A40
31859|Paahtoleipä, paahtosämpylä kaura-juusto, fazer|279|8.6|40|8|k33 v66 a30 p20 A40
31860|Sekaleipä, piimälimppu, vaasan|285|10.2|51.8|3|k20 v20 a30 p20 A40
31861|Paahtoleipä, isopaahto graham, grahampaahtoleipä, vaasan|261|8|48.2|3|k25 v25 a30 p20 A40
31862|Paahtoleipä, isopaahto monivilja, vaasan|282|8.8|49.6|4.1|k25 v27 a30 p20 A40
31863|Sekaleipä, maalaisviipaleet, viipaloitu, vaasan|253|9.2|46.5|2.2|k25 v25 a30 p20 A40
31864|Vaalea leipä, lapin pakarin juustorieskaset, juustorieska, vaasan|213|8.3|36.7|2.7|k30 a50 p30 A70
31865|Vaalea leipä, lapin pakarin perunarieskaset, perunarieska, vaasan|214|5.2|35.5|4.3|v32.5 a50 p30 A70
31867|Sekaleipä, lapin pakarin ohrarieskaset, ohrarieska, vaasan|216|4.7|37.5|4.2|k33 v32.5 a50 p30 A70
31868|Sekaleipä, moniviljaviipaleet, viipaloitu, vaasan|273|10.6|45.5|3.8|k25 v26 a30 p20 A40
31869|Sekaleipä, kaurapalat, revitty, vaasan|265|9.9|38.9|5.1|k30 v34 a30 p20 A40
31870|Sekaleipä, täyshyvät 100 % moniviljaleipä, täysjyvävehnäleipä, vaasan|250|11.8|35.3|4.9|v42 a30 p20 A40
31871|Sekaleipä, täyshyvät 100 % jyväiset viipaleet, vaasan|274|12.5|34.8|7.6|k28 v28 a30 p20 A40
31872|Vaalea leipä, juustosämpylä, vaasan, vehnäjauho|291|11|42.8|7.6|k30 v60 a30 p20 A40
31876|Ruisleipä, taikaruis 100 % ruissämpylä, vaasan|268|7.6|47.9|2.8|k50 v30 s30 i70 a30 p20 A40
31877|Vaalea leipä, muhku porkkanasämpylä, vaasan|245|8.3|46|2.1|k25 v50 a30 p20 A40
31879|Vaalea leipä, perhe vehnäsämpylä, vaasan, vehnäjauho, -rouhe|277|8.9|51.1|3|k50 v40 s30 i70 a30 p20 A40
31880|Ruisleipä, taikaruis 100 % vaalea ruisleipäviipale, vaasan|279|10.8|40.8|6|k35 v35 a35 p20 A50
31881|Sekaleipä, aittaleipä, viipaloitu, perheleipurit|280|9|51.8|2.9|k30 v20 s20 i40 a30 p20 A40
31888|Maito, rasvaton, valio plus, d-vitamiinia 2 ug|42|5|4.9|0.1|d100 a200 r15 t5 p150 A400
31891|Maito, täysmaito, vl, d-vitamiinia 1 ug|63|3|4.8|3.5|d100 a200 r15 t5 p150 A400
31894|Maito, kahvimaito, rasvaa 2 %, laktoositon, d-vitamiinia 1ug|52|3.6|4.8|2|d100 a200 r15 t5 p150 A400
31895|Perunalaatikko, liha-perunasoselaatikko, atria, valmisateria|134|5.2|13.4|6.3|v350 a300 p250 A350
31899|Perunalaatikko, liha-perunasoselaatikko, saarioinen, valmisateria|128|5.3|10.8|6.8|v350 a300 p250 A350
31900|Piimä, rasvaton, laktoositon, d-vit 1 ug|25|3.1|2.8|0.1|d100 a200 r15 t5 p150 A400
31903|Vanukas, maitosuklaavanukas, power cow/kidius|111|2.8|18.8|2.5|v120 d100 a120 r15 t5 p100 A240
31904|Vanukas, maitovanukas, muu maku, power cow/kidius|103|2.6|17.8|2.2|v120 d100 a120 r15 t5 p100 A240
31905|Pinaattiohukainen, atria/pirkka|211|5.8|32.1|6.1|k15 a150 p100 A200
31908|Vanukas, riisi-marjavanukas, risifrutti|123|2.6|18.5|4.1|v175 a175 p100 A250
31909|Vanukas, manna-marjavanukas, risifrutti manna|142|2.6|17.9|6.4|v165 a165 p100 A250
31910|Makaronilaatikko, liha-makaronilaatikko, saarioinen/pirkka, valmisateria|145|7.6|17.9|4.5|v400 a300 p250 A350
31911|Vanukas, manna-suklaavanukas, risifrutti suklaamanna|153|3|16.7|8.1|v165 a165 p100 A250
31917|Makaronilaatikko, liha-makaronilaatikko, atria, valmisateria|143|7.8|17.4|4.4|v400 a300 p250 A350
31918|Vanukas, maitosuklaa-vaniljavanukas, paula|119|3.1|17.1|4|v125 d100 a125 r15 t5 p100 A250
31919|Kiisseli, marjavanukas, kevyt, marjakiisseli ja vaniljakastike, teollinen|62|1.2|9.5|1.6|d100 a150 p100 A200
31920|Vanukas, suklaa-kermavanukas, susette|123|3.3|17.5|4.2|a125 r15 t5 p100 A250
31922|Vanukas, suklaavanukas, kotitekoinen, maito, keskiarvo|96|5|11.2|3.1|d100 a150 r15 p100 A200
31924|Sekaleipä, oivallus kuitupalat, pågen|273|8.3|45.3|5.3|v40 a30 p20 A40
31926|Soijavälipala, hapatettu, soija-hedelmä-vilja, elovena, kalsiumia, probiootteja|85|3.6|12.5|1.8|v150 a150 p100 A200
31927|Maksalaatikko, pirkka/saarioinen, valmisateria|194|5.2|21.8|9.3|v400 a300 p250 A350
31928|Maksalaatikko, laktoositon ja rusinaton, teollinen, valmisateria|178|4.9|23.4|7|a300 p250 A350
31929|Vanukas, suklaasoijavanukas, kalsiumia|93|3.6|13.1|2.4|d100 a125 p100 A250
31930|Vanukas, suklaasoijavanukas, kalsiumia ja vitamiineja|89|3|13.1|2.2|d100 a125 p100 A250
31932|Maksalaatikko, atria/rainbow, valmisateria|139|5.5|22.7|2.7|v400 a300 p250 A350
31936|Vanukas, soijavanukas, kalsiumia ja vitamiineja|77|3|12.1|1.5|d100 a125 p100 A250
31937|Vanukas, maitovanukas, jacky, rasvaa 2,7%, muu maku|102|3.8|15.3|2.7|v120 a120 r15 t5 p100 A240
31938|Vanukas, maitosuklaavanukas, jacky|119|3.5|18.4|3.3|v120 a120 r15 t5 p100 A240
31940|Vanukas, kaakaovanukas, jacky|116|3.9|18.6|2.7|v120 a120 r15 t5 p100 A240
31941|Vanukas, suklaavanukas, kotitekoinen, maito, maissitärkkelys|96|4.6|11.5|3.1|d100 a150 r15 p100 A200
31942|Vanukas, suklaavanukas, kotitekoinen, maito, liivate|95|5.5|11|3.1|i200 d100 a150 r15 p100
31943|Lihapulla, lihapyörykkä hk/pirkka|230|14.1|13.4|13.2|k15 a120 p90 A150
31945|Vanukas, riisi-marjavanukas, marjariisi, pirkka/rainbow|116|2.6|19.5|2.8|v175 a175 p100 A250
31946|Vanukas, riisi-marjavanukas, risifrutti, kevyt|95|2.7|17.1|1.5|v175 a175 p100 A250
31947|Kauravalmiste, hapatettu, marja-hedelmä, yosa smoothie, probiootteja|63|0.9|13.2|0.5|v200 d100 a200 r15 t5 p100 A300
31949|Vanukas, kinuskivanukas, jacky, vähemmän sokeria|94|3.8|14|2.4|v90 a120 r15 t5 p100 A240
31950|Vanukas, maitosuklaavanukas, jacky, vähemmän sokeria|102|3.6|13.9|3.4|v90 a120 r15 t5 p100 A240
31951|Pirtelö, power cow, suklaanmakuinen, arla|88|3.5|13.6|2.1|v200 d100 a200 r15 t5 p150 A400
31952|Pirtelö, power cow, vanilja tai hedelmä, arla|79|3.8|12.2|1.5|d100 a200 r15 t5 p150 A400
31953|Vanukas, kaakaovanukas, x-tra, rasvaa 0,9 %|89|2.9|16.7|0.9|v125 d100 a125 r15 p100 A250
31954|Vanukas, maitovanukas, x-tra, rasvaa 0,9 %|87|2.7|16.6|0.9|v125 d100 a125 r15 p100 A250
31955|Perunalaatikko, liha-perunasoselaatikko, pirkka, valmisateria|120|5|9.6|6.7|v350 a300 p250 A350
31956|Rahka, maustettu, rasvaton, keinotekoisesti makeutettu|61|8.4|4.9|0.4|a180 p125 A250
31957|Lihapulla, lihapyörykkä, atria|192|15.8|9.3|10.1|k15 a120 p90 A150
31959|Ruoanvalmistuskerma, maustettu, kolmen juuston, rasvaa 10 % , vl|122|4|4.1|10|d100 a50 r15 t5 p25 A100
31960|Lihapulla, lihapyörykkä kevyt, hk|176|10.2|14.9|8.2|k15 a120 p90 A150
31962|Lihapulla, mummon lihapulla, hk|231|15|9.2|14.9|k15 a120 p90 A150
31965|Lihapulla, herkkupyörykkä, saarioinen|217|16.8|4.7|14.4|k15 a120 p90 A150
31966|Kerma, kuohukerma, kasvirasvakerma, flora kuohu, rasvaa 26 %|255|1.7|4.5|26|d100 a50 r15 t5 p25 A100
31968|Jäätelö, kermajäätelö, laktoositon|192|3.9|17.3|12|d50 a65 p30 A125
31969|Jäätelö, kermajäätelö, vl|192|3.9|17.3|12|d50 a65 p30 A125
31970|Jäätelö, kermajäätelöä ja keksiä, puffet|276|4.7|38.5|11.2|k62 v62 a65 p30 A125
31971|Jäätelö, kevyt, rasvaa 4,5 %|141|3.5|21|4.5|d50 a65 p30 A125
31972|Jäätelö, kermajäätelö, maustettu, carte d'or stracciatella|209|3.5|30.3|8|d50 a65 p30 A125
31973|Hillopiirakka, muropohja, gluteeniton, vehnätärkkelystä|263|3.2|50.2|5|k90 s50 i130 a120 p80 A160
31974|Hillopiirakka, pullapohja, gluteeniton, vehnätärkkelys ja maito|257|3|49.5|4.7|k90 s50 i130 a120 p80 A160
31975|Hillopiirakka, muropohja, luontaisesti gluteeniton|345|3.1|46.7|15.4|k90 s50 i130 a120 p80 A160
31977|Makean piirakan pullapohja, gluteeniton, maidoton, kananmunaton|330|0.7|61|8.8|a150 p75 A300
31978|Makean piirakan pullapohja, luontaisesti gluteeniton, maidoton, kananmunaton|296|3.3|47.1|9.3|a150 p75 A300
31979|Makean piirakan pullapohja, gluteeniton, maidoton, vehnätärkkelystä|327|0.8|60|8.9|a150 p75 A300
31981|Makean piirakan pullapohja, luontaisesti gluteeniton, maidoton|294|3.4|46.1|9.5|a150 p75 A300
31982|Makean piirakan pullapohja, gluteeniton, kananmunaton, vehnätärkkelystä|340|1.6|61.7|9.2|a150 p75 A300
31984|Makean piirakan pullapohja, luontaisesti gluteeniton, kananmunaton|295|4.2|48.4|8|a150 p75 A300
31985|Marjapiirakka, muropohja, gluteeniton, vehnätärkkelystä|264|2.5|36.4|11.3|k90 s50 i130 a120 p80 A160
31986|Marjapiirakka, muropohja, luontaisesti gluteeniton|253|2.5|32.7|11.4|k90 s50 i130 a120 p80 A160
31987|Marjapiirakka, pullapohja, gluteeniton, vehnätärkkelys ja maito|237|3.2|43.2|5|k90 s50 i130 a120 p80 A160
31988|Marjapiirakka, pullapohja, luontaisesti gluteeniton, maito|221|3.2|37.4|5.2|k90 s50 i130 a120 p80 A160
31989|Omenapiirakka, muropohja, gluteeniton, vehnätärkkelystä|226|1.9|33.2|9|k90 s50 i130 a120 p80 A160
31990|Jäätelö, kermajäätelö, maustettu, carte d'or mascarpone|209|3|28.1|9.1|d50 a65 p30 A125
31991|Sorbetti, vadelmasorbetti, teollinen|129|0.8|28.7|0.4|d65 a65 p30 A125
31992|Broileripyörykkä, saarioinen|186|14.1|10.8|9.5|a120 p90 A150
31993|Broileripyörykkä, kananpojan pyörykkä, kariniemen|230|13.5|12.3|14.1|a120 p90 A150
31994|Jäätelö, soijajäätelötuutti, gluteeniton|264|2.8|37.8|11|k100 a100 p50 A200
31995|Broileripyörykkä, pirkka|229|14.5|11.4|13.8|a120 p90 A150
31996|Jäätelö, riisijäätelö|210|0.8|33.5|8|d55 a65 p30 A125
31997|Jäätelö, jogurttijäätelö, rasvaa 4 %|169|2.7|30.2|3.8|d50 a65 p30 A125
32000|Jäätelö, kermajäätelöpuikko, suklaa- ja kinuskikuorrute|304|4.7|28.3|19.1|a65 p30 A125
32001|Jäätelö, kermajäätelö, maustettu, aino kermainen karamelli|231|3|31.3|10.3|d50 a65 p30 A125
32002|Rahka, maustettu, rasvaa 2,9 %|112|6.5|14|2.9|d100 a100 r15 p50 A200
32004|Soijavalmiste, vaihtoehto kermalle, kevyt, rasvaa 5,2 %|68|1.4|3.5|5.2|d100 a50 r15 p25 A100
32005|Kauravalmiste, vaihtoehto kermalle, kevyt, rasvaa 7 %|94|1.4|6|7|d100 a50 r15 t5 p25 A100
32006|Riisivalmiste, vaihtoehto kermalle, kasvirasvavalmiste, rasvaa 7 %,|163|1.8|22.7|7|d100 a50 r15 t5 p25 A100
32007|Riisijuoma, lisätty kalsiumia ja d-vitamiinia|56|1|9.3|1.4|d100 a200 r15 p150 A400
32008|Soijajuoma, alpro kevyt, kalsiumia ja vitamiineja|28|1.8|2.2|1.2|d100 a200 r15 p150 A400
32009|Perunalaatikko, liha-perunalaatikko, saarioinen, valmisateria|84|4.1|10.9|2.4|v350 a300 p250 A350
32010|Jäätelö, kermajäätelö, jätskivene|252|2.2|27.8|14.6|k70 a70 p35 A140
32012|Veriohukainen, pirkka|175|9.1|20.4|5.7|k25 a150 p100 A200
32013|Kaurapuuro, omena-kaneli, elovena|78|2.1|13.8|1.1|v159.5 d100 a230 r15 t5 p150 A320
32015|Kaurapuuro, marja-hedelmä, elovena|78|2.1|13.8|1.1|v159.5 d100 a230 r15 t5 p150 A320
32016|Lasagne, ateria-ainekset, naudanliha 17 %|153|9.1|12.1|7.3|a300 p220 A350
32018|Lasagne, ateria-ainekset, sika-nauta|165|8.5|12.1|9|d120 a300 r18 p220 A350
32019|Lasagne, ateria-ainekset, naudanliha 7 %|122|9|12.1|3.8|d120 a300 r18 p220 A350
32020|Lasagne, ateria-ainekset, broileri|115|9.3|12.3|2.8|d120 a300 r18 p220 A350
32022|Lasagne, ateria-ainekset, naudanliha 17 %, tumma makaroni|156|9.4|12.1|7.4|a300 p220 A350
32023|Ateria-ainekset, pasta carbonara, kypsennetty|88|2.4|13.2|2.7|a300 p220 A350
32024|Ateria-ainekset, pastaa sienikastikkeessa, kypsennetty|87|2.6|12.5|2.7|a300 p220 A350
32025|Ateria-ainekset, pastaa juustokastikkeessa, kypsennetty|98|2.6|14.7|2.9|a300 p220 A350
32028|Lasagne, ateria-ainekset, sianliha|148|8.9|12.1|6.8|a300 p220 A350
32031|Ateria-ainekset, pastaa tomaattikastikkeessa, kypsennetty|81|1.9|14.5|1.5|a300 p220 A350
32035|Ateria-ainekset, naudanliha-riisi-pata, kypsennetty|127|7.6|8.8|6.7|a300 p220 A350
32037|Makaronilaatikko, liha-makaronilaatikko, broileri, kevytmaito, tumma makaroni|106|9.3|7.7|4|a300 p250 A350
32038|Makaronilaatikko, liha-makaronilaatikko, sianliha, kevytmaito, tumma makaroni|110|7.3|8.5|5|a300 p250 A350
32039|Ateria-ainekset, sianliha-riisi-pata, kypsennetty|119|7.8|9|5.6|a300 p220 A350
32040|Ateria-ainekset, broileri-riisi-pata, kypsennetty|85|8.9|8.8|1.4|a300 p220 A350
32041|Ateria-ainekset, soijarouhe-riisi-pata, kypsennetty|87|7.2|11.1|1|a300 p220 A350
32042|Ateria-ainekset, naudanliha-makaroni-pata, kypsennetty|132|8.9|6.9|7.4|a300 p220 A350
32043|Ateria-ainekset, sianliha-makaroni-pata, kypsennetty|123|9.1|7.1|6.2|a300 p220 A350
32045|Ateria-ainekset, broileri-makaroni-pata, kypsennetty|85|10.3|6.9|1.5|a300 p220 A350
32046|Ateria-ainekset, soijarouhe-makaroni-pata, kypsennetty|88|8.4|9.6|1|a300 p220 A350
32047|Italianpata, sika-nauta|139|7.1|9.7|7.8|a350 p300 A400
32049|Italianpata, naudanliha 17 %|146|9.1|9.7|7.8|a350 p300 A400
32051|Jauhelihakastike, ruskea kastike, broileri, ei rasvaa|68|10.2|2|2|d100 a180 r15 p100 A250
32052|Omenapiirakka, pullapohja, gluteeniton, vehnätärkkelys ja maito|240|3.1|44.4|5|k90 s50 i130 a120 p80 A160
32053|Omenapiirakka, muropohja, luontaisesti gluteeniton|217|1.9|30.1|9.1|k90 s50 i130 a120 p80 A160
32054|Omenapiirakka, pullapohja, luontaisesti gluteeniton, maito|224|3.1|38.5|5.2|k90 s50 i130 a120 p80 A160
32055|Rahkamarjapiirakka, pullapohja, gluteeniton, vehnätärkkelys ja maito|173|5.8|23.8|5.6|k90 s50 i130 a120 p80 A160
32056|Rahkamarjapiirakka, pullapohja, luontaisesti gluteeniton, maito|168|5.8|21.8|5.6|k90 s50 i130 a120 p80 A160
32057|Rahkamarjapiirakka, muropohja, gluteeniton, maito, vehnätärkkelys|267|5|33|12.3|k90 s50 i130 a120 p80 A160
32058|Rahkamarjapiirakka, muropohja, luontaisesti gluteeniton|257|5.1|29.7|12.4|k90 s50 i130 a120 p80 A160
32059|Muro, kuviomuro, kellogg's rice krispies multi grain|381|7.5|78.7|2.7|a30 p25 A35
32060|Muro, riisi-vehnähiutale, kellogg's special k classic, vitaminoitu|367|9.5|77.2|1.2|d13 a30 p25 A35
32061|Muro, riisi-vehnähiutale, kellogg's special k red berries, vadelma-mansikka|367|9.3|77.6|1.1|d13 a30 p25 A35
32062|Jogurtti, maustettu, rasvaa 2 %, d-vit 0,5 ug|80|3.3|11.8|2|d100 a200 r15 t5 p150 A250
32063|Salaatti, punajuurisalaatti, majoneesikastike, saarioinen|124|1.2|10.5|8.4|d90 a80 p20 A170
32064|Muro, kaakaonmakuinen riisimuro, kellogg's coco pops|383|5.3|82.6|2.6|d15 a30 p25 A35
32065|Mysli, muromysli, omena-kaneli, keskiarvo, pirkka/rainbow|428|7.3|60.4|15.5|d50 a25 r7.5 t2.5 p12 A40
32066|Salaatti, punajuurisalaatti, majoneesikastike, atria|131|1.1|6.2|11.2|d90 a80 p20 A170
32067|Jogurtti, maustettu, rasvaton, keinotekoisesti makeutettu, d-vit 0,5 ug|45|3.5|7|0.1|d100 a200 r15 t5 p150 A250
32068|Mysli, muromysli, jogurtti-mansikka, pirkka|429|7.4|63|15|d50 a25 r7.5 t2.5 p12 A40
32069|Salaatti, punajuurisalaatti, kevyt, majoneesikastike, atria|74|1.1|6.3|4.7|d90 a80 p20 A170
32070|Muro, moniviljamuro, kaakao, viidakkomuro, pirkka|378|4.7|83.2|1.8|d50 a30 r7.5 t2.5 p25 A35
32071|Mysli, kilomysli, pirkka|332|7.7|64.7|2.1|d50 a25 r7.5 t2.5 p12 A40
32072|Salaatti, aurinkosalaatti, hk|81|0.6|8.7|4.4|d90 a75 p50 A100
32073|Mysli, muromysli, marjainen, keskiarvo, pirkka/rainbow|411|9.1|59.5|13.5|d50 a25 r7.5 t2.5 p12 A40
32075|Muro, ruismuro, quaker fras ruis|346|10.2|61.9|3.4|d15 a30 p25 A35
32076|Salaatti, italiansalaatti, majoneesikastike, saarioinen|166|2.6|8.1|13.6|d110 a80 r20 p20 A170
32077|Muro, weetabix minis, suklaamuroke|366|9.9|64.8|5.3|a30 p25 A35
32078|Muro, suklaamuro, weetos choco, weetabix|372|8.9|69.8|4.8|a30 p25 A35
32079|Salaatti, italiansalaatti, majoneesikastike, atria|185|2.6|8.9|15.4|d110 a80 r20 p20 A170
32080|Jogurtti, maustettu, vitalinea, rasvaton, d-vit 0,75 ug|40|3.3|6.1|0.1|v125 d100 a125 r15 t5 p100 A250
32081|Muro, tattarihiutale, top food sun flakes|358|7|76.5|1.5|a30 p25 A35
32082|Salaatti, italiansalaatti, kevyt, majoneesikastike, atria|103|3.2|8.4|6|d110 a80 r20 p20 A170
32083|Mysli, nestle fitness täysjyvämysli, pähkinäpyörre, vitaminoitu|386|11.6|60.8|8.6|d50 a25 r7.5 t2.5 p12 A40
32084|Jogurtti, maustettu, rasvaa 2 %, laktoositon, d-vit 0,5 ug|82|3.5|12.1|2|d100 a200 r15 t5 p150 A250
32085|Jogurtti, maustettu, a+, rasvaa 2 %, vl, d-vit 1 ug|82|2.6|11.9|2|d100 a200 r15 t5 p150 A250
32086|Kebakko, jauhelihavarras, saarioinen|274|14.4|11.7|18.8|v40 a80 p40 A200
32087|Muro, suklaamuro, nesquik duo, nestle, vitaminoitu|402|6.7|73.4|7.7|a30 p25 A35
32088|Jogurtti, maustamaton, bulgarian, rasvaa 3,5 %, d-vit 1 ug|63|3|4.8|3.5|v200 d100 a200 r15 t5 p150 A250
32092|Jauhelihapihvi, hk|233|14.4|12.5|13.8|v55 a120 p60 A180
32093|Muro, suklaamuro, nesquik kaakaomuro, nestle, vitaminoitu|385|6.5|76.4|4.3|a30 p25 A35
32094|Hampurilainen, tavallinen, hesburger|250|12.2|20|14.1|v125 a125 p62.5 A250
32095|Muro, moniviljamuro, cheerios, nestle, maissi, kaura, ohra, vehnä, riisi|372|7.5|71.6|4.5|a30 p25 A35
32096|Hampurilainen, juustohampurilainen, hesburger|259|13.2|18.1|15.5|v149 a149 p75 A300
32097|Hampurilainen, kanahampurilainen, hesburger|270|8.6|25.2|15.5|v235 a235 p120 A350
32098|Muro, riisi-vehnähiutale, nestle fitness, aamiaishiutale, vitaminoitu|357|9|72.8|1.7|a30 p25 A35
32100|Jauhelihapihvi, atria|191|13.8|9.3|10.9|v63.5 a120 p60 A180
32101|Majoneesi, kurkkumajoneesi, hampurilaiskastike, hesburger|473|0.6|2.8|51.8|d95 a25 r14 t4.5 p10 A40
32103|Hampurilainen, tavallinen, mcdonald's|234|13.5|25.4|9.3|v106 a106 p53 A212
32104|Hampurilainen, juustohampurilainen, mcdonald's|247|14.4|22.6|11.6|v120 a120 p60 A240
32106|Hampurilainen, kanahampurilainen, mcdonald's|270|11|29.4|12.6|v195 a200 p100 A300
32107|Hampurilainen, kerroshampurilainen, big mac, mcdonald's|243|13.3|18.1|13.5|v220 a220 p110 A330
32108|Broilerinuggetti, friteerattu, mcdonald's, chicken mcnuggets|243|13.2|19.6|12.3|v18 a135 p90 A200
32109|Hampurilainen, valmishampurilainen, burgeri, atria, pihvi ja sämpylä|258|11.6|29.9|9.7|v110 a110 p55 A220
32110|Nakkisämpylä, hot dog, atria/pirkka|276|9.2|33.4|11.3|v115 a120 p60 A180
32111|Hampurilainen, valmishampurilainen, pihvihampurilainen ja kastike, saarioinen|257|9.8|24.4|13|v150 a150 p75 A300
32112|Hampurilainen, valmishampurilainen, hk burgeri, pihvi ja sämpylä|253|12.3|32.3|7.8|v100 a100 p50 A200
32114|Lihapiirakka, grahamlihapiirakka, saarioinen|239|9|34.4|6.6|v70 a70 p35 A140
32115|Pizza, meetvurstipizza, saarioinen/atria|236|9.3|24.4|10.9|v200 a200 p100 A400
32116|Pizza, jauhelihapizza, saarioinen|250|9.2|28.1|10.7|v200 a200 p100 A400
32118|Pizza, jauhelihapizza, atria|242|11.2|24.5|10.7|v200 a200 p100 A400
32119|Pizza, tonnikalapizza, saarioinen|226|8.8|27|8.8|v200 a200 p100 A400
32120|Pizza, kinkkupizza, saarioinen|223|6.8|27.9|9|v200 a200 p100 A400
32121|Kasvispyörykkä, saarioinen|190|7.5|8.8|13.1|a150 p100 A225
32122|Pizza, tomaatti-mozzarellapizza, saarioinen|241|7.8|29.8|9.5|v200 a200 p100 A400
32123|Pizza, kinkku-ananaspizza, atria|206|7.8|26.7|7.1|v200 a200 p100 A400
32125|Perunalaatikko, kinkku-perunasoselaatikko, saarioinen, valmisateria|105|4.6|10|4.9|v350 a300 p250 A350
32126|Pasta, täysjyväriisijauho, luontaisesti gluteeniton, keitetty, suolaton|100|1.8|21.4|0.9|d80 a175 p135 A200
32127|Pasta, täysjyväriisijauho, luontaisesti gluteeniton, keitetty, suolaa|99|1.8|21|0.9|d80 a175 p135 A200
32128|Lihapiirakka, järvisuomen portti|305|7.1|32.9|15.8|v100 a100 p50 A200
32129|Spagettilihavuoka, saarioinen, valmisateria|98|5.7|11.7|2.9|v350 a300 p250 A350
32130|Kasvispihvi, saarioinen|152|7.9|10.2|8.3|v55 a150 p100 A225
32132|Muro, riisi-vehnähiutale, nestle fitness & yoghurt, aamiaishiutale, vitaminoitu|368|8.6|67.4|6.5|a30 p25 A35
32135|Muro, riisi-vehnähiutale, nestle fitness & fruits, aamiaishiutale, vitaminoitu|341|6.1|68.9|2.8|a30 p25 A35
32136|Jogurtti, maustamaton, activia, rasvaa 3,4 %, probiootteja|72|4.5|5.7|3.4|v125 d100 a125 r15 t5 p100 A250
32138|Perunalaatikko, broilerikiusaus, pirkka, valmisateria|82|4.3|8.6|3.1|a300 p250 A350
32142|Jogurtti, maustettu hillolla, rasvaa 2 %, vl, d-vit 1 ug|82|2.4|12.9|2|d100 a150 r15 t5 p100 A200
32144|Porkkanaohukainen, teollinen|161|4.9|21.8|5.5|k15 a150 p100 A200
32145|Jogurtti, maustettu, a+, rasvaton, vl, d-vit 1 ug|67|2.6|13.3|0.1|d100 a200 r15 t5 p150 A250
32146|Sipuli, keitetty, suolaton|36|1.5|5.7|0.2|k60 d50 a60 r10 p40 A100
32147|Herne, keitetty, suolaton|85|6.4|10.8|0.9|d50 a45 r10 p25 A65
32148|Broilerikastike, ruskea kastike, rasvaa|91|11.5|2.1|4|d100 a200 r15 p150 A250
32149|Kesäkurpitsa, keitetty, suolaton|21|0.7|3|0.5|k60 d50 a60 r10 p40 A100
32150|Hedelmäsose, kotitekoinen lastenruoka|40|0.7|7.8|0.1|d115 a120 r17 t5.5 p60 A200
32151|Broilerikastike, ruskea kastike, kasviksia, rasvaa|82|9.6|3|3.3|d100 a200 r15 p150 A250
32152|Pakastekasvissekoitus, grillatut vihannekset, suolaa ja öljyä, (kypsentämätön)|49|0.6|3.2|3.3|d60 a80 p50 A110
32153|Bearnaisekastikejauhe, kastikeainekset, knorr|473|10|55.7|23.2|a15 p5 A30
32154|Broilerikastike, broileristroganoff|79|8.8|3.8|2.9|d100 a200 r15 p150 A250
32155|Pakastekasvissekoitus, aurinkokasvikset, porkkana-papu|34|1.3|5.2|0.2|d60 a80 p50 A110
32156|Pakastekasvissekoitus, herne-maissi-porkkana|81|3|13.5|0.8|d60 a80 p50 A110
32157|Pakastekasvissekoitus, kartanon kasvikset, parsakaali-porkkana-paprika|32|2.1|3.9|0.3|d60 a80 p50 A110
32158|Pakastekasvissekoitus, juuressekoitus|38|0.8|6.4|0.3|d60 a80 p50 A110
32159|Pakastekasvissekoitus, kruunusekoitus, parsakaali-porkkana-kukkakaali|31|2.4|3.2|0.3|d60 a80 p50 A110
32160|Broilerikastike, ruskea kastike, hedelmäinen, rasvaa|76|8.1|3.9|2.8|d100 a200 r15 p150 A250
32161|Pakastekasvissekoitus, maalaiskasvikset, porkkana-papu-palsternakka|41|0.9|6.9|0.3|d60 a80 p50 A110
32162|Pakastekasvissekoitus, parsakaali-porkkana-vesikastanja|49|1.8|8.5|0.2|d60 a80 p50 A110
32163|Bearnaisekastikejauhe, kastikeainekset, campbell's/blå band|459|3.4|52.2|26.1|a15 p5 A30
32164|Broileria ja riisiä, uunissa|103|9.8|10.2|2.3|a350 p280 A460
32165|Pakastekasvissekoitus, patajuurekset, porkkana-lanttu-sipuli|31|0.9|5.1|0.2|d60 a80 p50 A110
32166|Pakastekasvissekoitus, peruna-keittovihannes|62|1.7|12.1|0.2|d60 a80 p50 A110
32167|Pakastekasvissekoitus, pomodoro, tomaatti-kasvis|25|0.8|3.8|0.3|d60 a80 p50 A110
32168|Bearnaisekastike, kastikejauheesta, tuotekeskiarvo|177|1.1|8.5|15.6|i120 d90 a100 r13.5 p50 A150
32169|Broileri-pastavuoka, kasvirasvakerma|164|11.8|8.8|8.9|a300 p250 A350
32170|Pakastekasvissekoitus, parsakaali-maissi-porkkana|59|2.2|9.7|0.5|d60 a80 p50 A110
32171|Pakastekasvissekoitus, porkkana-papu-herne-kukkakaali|42|2.5|5.5|0.4|d60 a80 p50 A110
32172|Soijavälipala, alpro, hapatettu, maustettu, rasvaa 2 %, kalsiumia, vitaminoitu|82|3.6|11.6|2|d100 a200 r15 t5 p150 A250
32173|Pakastekasvissekoitus, keskiarvo, keitetty, suolaton|66|2.6|10.6|0.6|d60 a80 p50 A110
32174|Broileripata, hedelmäinen|93|9.5|4.8|3.7|d100 a300 p200 A400
32175|Hollandaisekastikejauhe, kastikeainekset, campbell's/blå band|529|5.3|42.9|37.6|a15 p5 A30
32176|Hollandaisekastike, kastikejauheesta, vesi, campbell's/blå band|154|0.8|6|14.2|d100 a100 r15 p50 A150
32177|Salaatinkastike, thousand island, kevyt, felix, rypsiöljypohjainen, rasvaa 15 %|187|1|11.4|15.3|d95 a25 r14 t4.5 p10 A40
32178|Salaatinkastike, ranskalainen, saarioinen, rypsiöljypohjainen, rasvaa 47 %|448|0.2|6.9|47|d95 a25 r14 t4.5 p10 A40
32179|Salaatinkastike, kartanon, kevyt, saarioinen, rypsiöljypohjainen, rasvaa 23 %|274|1.1|15.4|23.1|d95 a25 r14 t4.5 p10 A40
32181|Kasvissose, kotitekoinen lastenruoka, suolaton|21|1.6|2.3|0.2|d100 a120 r15 t5 p60 A200
32186|Pakastekasvissekoitus, amerikansekoitus, porkkana-parsakaali-papu-paprika-maissi|53|2.2|8.4|0.5|d60 a80 p50 A110
32189|Viili, maustettu, rasvaa 2 %, d-vitamiinia 1 ug|42|2.8|2.4|2.4|d100 a200 r15 t5 p150 A250
32191|Nakki, broilernakki, atria|196|13.7|1|15.2|k30 i40 a150 p60 A210
32193|Soijavälipala, hapatettu, maustettu, rasvaa 2 %, kalsiumia|79|2.7|11.6|2|d100 a200 r15 t5 p150 A250
32194|Juustotikku, paneroitu, mozzarella-cheddar|367|16.6|23.7|22.4|k30 a60 p30 A90
32195|Nakki, broilernakki, hk|104|12.2|2.1|5.2|k30 v30 i40 a150 p60 A210
32196|Sipulirengas, paneroitu, friteerattu, ravintola|242|4.1|26.1|13|k16 a64 p32 A128
32197|Nakki, kevyt kalkkunanakki, atria|100|13.4|1.2|4.6|k30 v28 i40 a150 p60 A210
32198|Kokolihaleikkele, ohut 100 % broilerinfilee, hk, rasvaa 1,9 %|108|21.5|0.2|2.2|k12 v8 s8 i15 a12 p4 A20
32199|Broilerikeitto|44|5|3.4|0.9|d100 a350 r15 p200 A400
32201|Jogurtti, turkkilainen/kreikkalainen, rasvaa 10 %|123|4|4.3|10|d100 a200 r15 t5 p150 A250
32202|Katkarapu, keitetty, suolaton|73|16|0|0.9|k2 d50 a75 p50 A100
32203|Lohi, keitetty, suolaton|222|21.2|0|15.3|a160 p100 A215
32204|Kirjolohi, keitetty, suolaton|173|19|0|10.9|a160 p100 A215
32205|Lohi tai kirjolohi, keitetty, suolaton|225|22.9|0|14.9|a160 p100 A215
32206|Kala-kasvispaistos, lohi, sekavihannekset, sulatejuusto, maito|143|11.2|2.8|9.6|a300 p200 A400
32208|Makaronilaatikko, kala-makaronilaatikko, lohi, kevytmaito|127|9.2|8|6.4|a300 p250 A350
32209|Makaronilaatikko, kala-makaronilaatikko, seiti, kevytmaito|95|8.9|8|2.8|a300 p250 A350
32211|Perunalaatikko, kala-perunalaatikko, lohi, kevytmaito|113|8|7.8|5.4|a300 p250 A350
32212|Perunalaatikko, kala-perunalaatikko, seiti, kevytmaito|81|7.7|7.8|1.9|a300 p250 A350
32214|Kala-pinaattivuoka, lohi, kevytmaito|155|11.5|3.2|10.6|a300 p200 A400
32217|Kalapuikko, teollinen, uunissa|199|13.5|17.2|8.2|v25 s25 a125 p70 A175
32218|Kalapuikko, lohi, findus, uunissa|233|14.4|20.4|10.1|v25 s25 a125 p70 A175
32224|Kala-riisilaatikko, lohi, munamaito|134|9.3|8.8|6.7|a300 p200 A400
32225|Kala-riisilaatikko, seiti, munamaito|97|9|8.8|2.6|a300 p200 A400
32228|Kalakukko, ahvenkukko|219|12|22.1|8.5|a80 p40 A130
32229|Ahven, paistettu, ei korppujauhoja|143|20.5|0|6.8|a160 p100 A215
32230|Ahven, paistettu voissa, ei korppujauhoja|142|19.1|0.1|7.3|a160 p100 A215
32231|Hauki, paistettu voissa, ei korppujauhoja|148|20.3|0.1|7.4|a160 p100 A215
32232|Kala, keskiarvo, paistettu voissa, ei korppujauhoja|164|19.6|0.1|9.5|a160 p100 A215
32233|Jauhelihakastike, tomaattinen, naudanpaisti, suurustettu|108|11.1|5|4.5|d100 a180 r15 t5 p100 A250
32234|Jauhelihakastike, tomaattinen, naudanpaisti, suurustamaton|112|12.2|3.4|5.1|d100 a180 r15 t5 p100 A250
32236|Jauhelihakastike, tomaattinen, naudanliha 17 %, suurustamaton|149|11.2|3.4|9.8|d100 a180 r15 t5 p100 A250
32237|Kirjolohi, paistettu|240|19|0|18.4|a160 p100 A215
32238|Kirjolohifilee, kasvirasvakerma, ei korppujauhoja, uunissa|188|18.6|0.2|12.6|a160 p100 A215
32239|Jauhelihakastike, tomaattinen, naudanliha 17 %, suurustettu|139|10.1|5|8.5|d100 a180 r15 t5 p100 A250
32240|Kirjolohifilee, kermainen, ei korppujauhoja, uunissa|196|18.8|0.6|13.1|a160 p100 A215
32241|Jauhelihakastike, tomaattinen, sika-nauta, suurustettu|164|9.7|5.1|11.4|d100 a180 r15 t5 p100 A250
32242|Jauhelihakastike, tomaattinen, sika-nauta, suurustamaton|176|10.7|3.5|13|d100 a180 r15 t5 p100 A250
32243|Jauhelihakastike, tomaattinen, naudanliha 7 %, suurustamaton|98|11.1|3.4|4.1|d100 a180 r15 t5 p100 A250
32244|Jauhelihakastike, tomaattinen, naudanliha 7 %, suurustettu|95|9.9|5|3.6|d100 a180 r15 t5 p100 A250
32245|Jauhelihakastike, ruskea kastike, naudanliha 7 %, ei rasvaa|84|10.3|2.1|3.7|d100 a180 r15 p100 A250
32248|Seiti, paistettu, ei korppujauhoja|149|18.8|0|8.2|a160 p100 A215
32249|Siika, paistettu voissa, ei korppujauhoja|171|21.6|0.1|9.4|a160 p100 A215
32250|Siika, paistettu, ei korppujauhoja|165|22|0|8.6|a160 p100 A215
32251|Uunisilakka, silakkafilee, kerma, ei korppujauhoja|196|16.4|1|13.9|a160 p100 A215
32256|Salaatti, punajuurisalaatti, majoneesikastike, teollinen, tuotekeskiarvo|114|1.3|8.2|8.4|d90 a80 p20 A170
32257|Kokolihaleikkele, ohuen ohut broilerin fileeleike, hk, rasvaa 2 %|87|13.8|3.2|2|k12 v7.8 s8 i15 a12 p4 A20
32274|Kakku, mokkapalat|381|5.2|55.4|15|k70 s40 i100 a70 p40 A100
32278|Hillopiirakka, pullapohja, täysmaito|310|8|53.5|6.2|k90 s50 i130 a120 p80 A160
32279|Hillopiirakka, piimätaikinapohja|348|4.4|53.3|12.4|k90 s50 i130 a120 p80 A160
32280|Marjapiirakka, pullapohja, vesi|221|5.2|38.9|3.9|k90 s50 i130 a120 p80 A160
32282|Hillopiirakka, pullapohja, rasvaton maito, fruktoosilla makeutettu|243|5.2|42.1|5.2|k90 s50 i130 a120 p80 A160
32283|Hillopiirakka, pullapohja, täysmaito, fruktoosilla makeutettu|249|5.2|42.1|5.8|k90 s50 i130 a120 p80 A160
32284|Hillopiirakka, pullapohja, kevytmaito, fruktoosilla makeutettu|245|5.2|42.1|5.5|k90 s50 i130 a120 p80 A160
32301|Margariini 60%, flora normaalisuolainen|534|0.2|0.2|60|d95 a6 r14 t4.5 p3 A10
32308|Margariini 60%, flora laktoositon|531|0|0|60|d95 a6 r14 t4.5 p3 A10
32316|Marjapiirakka, pullapohja, rasvaton maito, sokeriton|207|6|30.8|5.6|k90 s50 i130 a120 p80 A160
32318|Marjapiirakka, pullapohja, kevytmaito, sokeriton|209|5.9|30.7|5.9|k90 s50 i120 a130 p80 A160
32319|Marjapiirakka, pullapohja, täysmaito, sokeriton|213|5.9|30.7|6.3|k90 s50 i130 a120 p80 A160
32320|Marjapiirakka, pullapohja, rasvaton maito, fruktoosilla makeutettu|220|5.6|34.7|5.5|k90 s50 i130 a120 p80 A160
32321|Marjapiirakka, pullapohja, kevytmaito, fruktoosilla makeutettu|223|5.6|34.7|5.8|k90 s50 i130 a120 p80 A160
32322|Marjapiirakka, pullapohja, täysmaito, fruktoosilla makeutettu|226|5.6|34.7|6.2|k90 s50 i130 a120 p80 A160
32323|Marjapiirakka, pullapohja, rasvaton maito, keinotekoisesti makeutettu|215|5.9|31.9|6.1|k90 s50 i130 a120 p80 A160
32324|Marjapiirakka, pullapohja, kevytmaito, keinotekoisesti makeutettu|218|5.9|31.8|6.4|k90 s50 i130 a120 p80 A160
32325|Marjapiirakka, pullapohja, täysmaito, keinotekoisesti makeutettu|221|5.9|31.8|6.8|k90 s50 i130 a120 p80 A160
32326|Marjapiirakka, piimätaikinapohja|311|4|46.8|11.1|k90 s50 i130 a120 p80 A160
32327|Marjapiirakka, muropohja, sokeriton|266|4|26.3|15.2|k90 s50 i130 a120 p80 A160
32328|Marjapiirakka, muropohja, fruktoosilla makeutettu|254|4.4|29.3|12.4|k90 s50 i130 a120 p80 A160
32329|Marjapiirakka, muropohja, keinotekoisesti makeutettu|228|4.4|22.7|12.4|k90 s50 i130 a120 p80 A160
32330|Marjapiirakka, pullapohja, kananmunaton|232|5.3|37.9|5.6|k90 s50 i130 a120 p80 A160
32331|Marjapiirakka, pullapohja, vesi, maidoton, kananmunaton|231|4.7|36.5|6.4|a120 p80 A160
32332|Rahkamarjapiirakka, muropohja|231|6.4|26|10.8|k90 s50 i130 a120 p80 A160
32333|Omenapiirakka, pullapohja, täysmaito|244|6|42.7|4.7|k90 s50 i130 a120 p80 A160
32335|Raparperipiirakka, piimätaikinapohja|295|3.7|46.4|9.8|k90 s50 i130 a120 p80 A160
32336|Raparperipiirakka, pullapohja, rasvaton maito|244|5.3|42|5.2|k90 s50 i130 a120 p80 A160
32338|Makean piirakan piimätaikinapohja|403|5.6|57.9|16.1|a150 p75 A300
32341|Margariini 60%, flora reilusti suolattu|530|0.2|0.2|60|d95 a6 r14 t4.5 p3 A10
32342|Margariini 80%, leivontaan ja ruoanlaittoon|711|0.5|0.3|80|d95 a6 r14 t4.5 p3 A10
32343|Kasvirasvalevite 38%, becel kevyt|346|0|2.9|38|d95 a6 r14 t4.5 p3 A10
32344|Kasviöljyvalmiste, juokseva, 82%, flora culinesse|725|0|0|82|d95 a6 r14 p3 A10
32348|Kasviöljyvalmiste, juokseva, 82%, becel|725|0|0|82|d95 a6 r14 p3 A10
32350|Kasvirasvalevite 38%, becel kevyt oliivi|346|0|2.9|38|d95 a6 r14 t4.5 p3 A10
32354|Kasviöljyvalmiste, juokseva, 80%, keiju rypsi|707|0|0|80|d95 a6 r14 t4.5 p3 A10
32357|Munkinpaistorasva 100 %, sunnuntai|884|0|0|100|d95 a6 r14 p3 A10
32360|Margariini 60%, benecol laktoositon|531|0|0|60|d95 a6 r14 t4.5 p3 A10
32367|Muksu soijajuoma 1-3 v, leikki-ikäiselle|72|2.5|7.5|3.5|d100 a170 r15 p100 A270
32379|Jauheliha-makaronimuhennos, naudan jauheliha 17%|131|6.8|12.7|5.7|a300 p250 A350
32380|Jauheliha-makaronimuhennos, broileri|96|6.5|11.6|2.4|a300 p250 A350
32381|Spagettikastikejauhe, kastikeainekset, knorr|334|12|58|4.5|a15 p5 A30
32382|Jauhelihakastike, tomaattinen, naudanliha 17 %, kastikejauheesta|180|13.2|6.8|11.1|d100 a180 r15 t5 p100 A250
32383|Jauhelihakastike, tomaattinen, sika-nauta, kastikejauheesta|204|12.3|6.8|14.2|d100 a180 r15 t5 p100 A250
32384|Ateriakastike, currykastike, uncle ben's, valmiskastike|62|0.7|9.1|2.3|v400 d100 a100 r15 t5 p50 A150
32385|Raejuusto, rasvaa 1,5 %|90|16.4|2.4|1.5|d85 a15 r9.5 t4 p7 A25
32386|Ateriakastike, tikka masala, uncle ben's, valmiskastike|109|1.3|9|7.2|v400 d100 a100 r15 t5 p50 A150
32397|Ateriasalaatti, tonnikalasalaatti, makaroni, vihersalaatti, herne-maissi-paprika|67|6.9|5.8|1.4|d75 a250 p200 A300
32398|Tonnikala-makaronimuhennos, tonnikala vedessä|96|7.8|11.9|1.6|a300 p250 A350
32401|Mantelikala, seiti, korppujauho, ruokakerma 15 %|157|17.5|2.3|8.4|a160 p100 A215
32403|Dippikastikejauhe, sisältää maitoa, kastikeainekset|312|7.1|54.6|3.3|k16 s13 i20 a10 p5 A20
32404|Dippikastikejauhe, maidoton, kastikeainekset|327|1.1|76.9|0.2|k16 s13 i20 a10 p5 A20
32405|Kylmä kastike, kermaviilikastike, dippikastike, rasvaa 10-12 %, jauheesta|146|3|7.2|11.3|d100 a100 r15 t5 p40 A200
32407|Meetvursti, ultrakevyt, rasvaa 9 %|202|30|0.1|8.6|k6 s2 i10 a12 p4 A20
32409|Kokolihaleikkele, korppukinkku, rasvaa 3 %|104|17.5|1.4|3.1|k12 s8 i15 a12 p4 A20
32416|Marjajuoma, proviva, keskiarvo, probiootteja|60|0.5|13.1|0.3|d100 a200 r15 t5 p150 A300
32417|Hedelmäjuoma, mango, proviva, probiootteja|46|0.3|10.7|0.1|d100 a200 r15 t5 p150 A300
32418|Kauravalmiste, hapatettu, marja-hedelmä, yosa, keskiarvo, probiootteja|72|1.2|14.5|0.7|d100 a125 r15 t5 p62.5 A250
32423|Välipalajuoma, tehojuoma, hedelmäinen, rainbow, probiootteja|89|2.3|16.9|1.1|k100 d100 a100 r15 t5 p50 A200
32424|Välipalajuoma, tehojuoma, marjainen, rainbow, probiootteja|86|2.3|16|1.1|k100 d100 a100 r15 t5 p50 A200
32431|Kasviöljyvalmiste, juokseva, 80%, sunnuntai, rypsiöljy|706|0|0|80|d95 a6 r14 t4.5 p3 A10
32438|Mysli, hedelmäinen, gluteeniton hedelmämysli, pirkka|335|5|70|2.5|d40 a25 r6 t3 p12 A40
32439|Muro, täysjyvämuro, pirkka, vitaminoitu|360|8.5|74.7|1.9|d50 a30 r7.5 t2.5 p25 A35
32440|Muro, marjainen täysjyvämuro, pirkka, vitaminoitu|369|8.3|75.2|2.3|d50 a30 r7.5 t2.5 p25 A35
32441|Muro, suklaamuro, vehnärenkaita suklaa, top food|382|9.9|74.4|3.8|a30 p25 A35
32442|Muro, hunajamuro, vehnärenkaita hunaja, top food|392|9|78|3.8|a30 p25 A35
32443|Muro, neljänviljanmuro, sun muro, top food|364|9.7|66.6|4.3|a30 p25 A35
32444|Mysli, hedelmäinen, pirkka|353|7.2|65.1|4.8|d40 a25 r6 t3 p12 A40
32445|Muro, suklaamuro, pirkka|372|8.1|75.3|3.1|a30 p25 A35
32446|Mysli, muromysli, rainbow|424|7.2|60.8|15|d50 a25 r7.5 t2.5 p12 A40
32447|Mysli, muromysli, hedelmäinen muromysli, rainbow|413|7.2|63|12.9|d50 a25 r7.5 t2.5 p12 A40
32449|Välipalapatukka, jogurttinen myslipatukka|415|7.1|61.6|14.6|k30 a60 p30 A120
32450|Välipalapatukka, täysjyväviljainen myslipatukka|379|6.2|70.5|6.9|k30 a60 p30 A120
32451|Välipalapatukka, marjaisa myslipatukka|375|6|69.1|7|k30 a60 p30 A120
32452|Välipalapatukka, hedelmäinen myslipatukka|376|5.9|70.1|6.8|k30 a60 p30 A120
32454|Lihapata, karjalanpaisti, nauta, keskirasvainen sika, juurekset|104|13.3|0.6|5.3|a200 p150 A250
32455|Verigreippi, kuorittu|35|0.8|6.9|0.1|k260 s195 a200 p100 A300
32456|Latva-artisokka|46|3.3|5.1|0.1|k300 a300 p150 A450
32459|Sekaleipä, puhtileipä, katri antell|287|8.5|46.7|6.1|k20 a30 p20 A40
32460|Sekaleipä, vaaleavaalea, katri antell|305|8.6|50.9|5.9|k20 v49 a30 p20 A40
32461|Vaalea leipä, vehnäsämpylä, lounassämpylä, katri antell|285|8.3|47.2|6.1|k20 v56 a30 p20 A40
32462|Sekaleipä, puhtisämpylä, katri antell|282|8.7|46.8|5.5|k20 a30 p20 A40
32463|Sekaleipä, tuhti-moniviljasämpylä, katri antell|245|8.9|46.4|3.1|v68.3 a30 p20 A40
32464|Pähkinä, parapähkinä|670|14.3|2.6|66.4|a50 r10 p20 A100
32465|Sekaleipä, tuhti-porkkanasämpylä, katri antell|258|7.8|44|4.7|v68.3 a30 p20 A40
32466|Sekaleipä, oiva perunalimppu, linkosuo|252|7.2|49.3|1.2|a30 p20 A40
32467|Sekaleipä, tampereen rievä, linkosuo|223|8.4|41.2|1.7|k30 a30 p20 A40
32468|Sekaleipä, jyväleipä, tummempi tuhatjyvä, linkosuo|279|7.4|44.2|7|k30 s20 i40 a30 p20 A40
32469|Sekaleipä, aamiaissämpylä, perheleipurit|278|9.1|48|4.3|k20 v60 a30 p20 A40
32470|Vaalea leipä, evässämpylä, perheleipurit|326|10.5|60.2|3.4|k35 v60 a30 p20 A40
32471|Sekaleipä, limpukka, pågen|270|7.7|47.5|3.8|k20 v36 a30 p20 A40
32472|Sekaleipä, ruis-vehnätyynyt, vaasan|277|8.8|49.3|3.3|k20 v30 a30 p20 A40
32473|Välipalajuoma, hevi shot, valio, ananas-porkkana-mango|66|0.8|13.6|0.2|v100 a100 p50 A200
32474|Välipalajuoma, hevi shot, valio, omena-porkkana-mansikka|66|0.5|13.8|0.2|v100 a100 p50 A200
32477|Välipalajuoma, mehukatti hedelmävälipala, mansikka|50|0.4|9.8|0.2|v90 a90 p45 A180
32478|Ateriakastike, hapanimelä, sweet & sour, uncle ben's, valmiskastike|87|0.5|19.7|0.2|v400 d100 a100 r15 t5 p50 A150
32479|Välipalajuoma, mehukatti hedelmävälipala, päärynä|50|0.3|10.2|0.2|v90 a90 p45 A180
32480|Salaatinkastike, kartanon, saarioinen, rypsiöljypohjainen, rasvaa 39 %|401|0.7|12.4|39.2|d95 a25 r14 t4.5 p10 A40
32481|Välipalajuoma, mehukatti hedelmävälipala, hedelmämix|58|0.6|12.1|0.2|v90 a90 p45 A180
32482|Salaatinkastike, talon-, felix, rypsiöljypohjainen, rasvaa 20 %|252|0.5|17.3|20.1|d95 a25 r14 t4.5 p10 A40
32483|Salaatinkastike, kreikkalainen-, felix, rypsiöljypohjainen, rasvaa 25 %|251|0.1|7.1|25|d95 a25 r14 t4.5 p10 A40
32485|Salaatinkastike, hunaja-sinappi, felix, rypsiöljypohjainen, rasvaa 36 %|385|0.3|16|36|d95 a25 r14 t4.5 p10 A40
32486|Broilerikastike, ateriakastikkeesta, hapanimeläkastike, broilerisuikale|126|11.5|10.4|4|d100 a200 r15 p150 A250
32487|Broilerikastike, ateriakastikkeesta, curry, broilerisuikale|113|11.6|4.8|5.1|d100 a200 r15 p150 A250
32488|Perunalaatikko, liha-perunasoselaatikko, perunasosejauheesta, nauta, vesi|103|4.7|10.6|4.3|a300 p200 A400
32489|Perunalaatikko, liha-perunasoselaatikko, perunasosejauheesta, nauta, maito|136|6.9|14|5.3|a300 p200 A400
32490|Pulla, korvapuusti, gifflar kanelikorvapuusti, pågen|367|5.4|52.7|14.4|v21.5 a43 p21.5 A107.5
32492|Kakku, muffini, cremetäyte muffinsi sitruuna, pågen|438|5.5|62.5|17.9|v35 a35 p25 A105
32493|Kakku, muffini, cremetäyte muffinsi kaakao, pågen|442|5.6|63.1|18|v30 a30 p20 A90
32494|Jauhelihakastike, ruskea kastike, naudanliha 17 %, rasvaa|147|10.5|2.1|10.8|d100 a180 r15 p100 A250
32495|Jauhelihakastike, ruskea kastike, broileri, rasvaa|82|10|2|3.7|d100 a180 r15 p100 A250
32497|Jauhelihakastike, ruskea kastike, naudanliha 7 %, rasvaa|97|10.1|2.1|5.4|d100 a180 r15 p100 A250
32498|Jauhelihakastike, ruskea kastike, naudanpaisti, ei rasvaa|96|11.3|2.1|4.7|d100 a180 r15 t5 p100 A250
32500|Jauhelihakastike, ruskea kastike, sianliha, ei rasvaa|128|10.6|2.2|8.6|d100 a180 r15 t5 p100 A250
32501|Jauhelihakastike, ruskea kastike, sika-nauta, ei rasvaa|155|9.9|2.2|12|d100 a180 r15 t5 p100 A250
32502|Makeinen, dumle, fazer, maitosuklaalla kuorrutettu toffee|471|2.1|66.3|21.8|a80 p30 A140
32503|Makeinen, maitosuklaarae, m&m's/amerikan pastilli|479|5.8|72.3|17.9|a80 p30 A140
32504|Jauhelihakastike, maitopohjainen, naudanpaisti|145|9.2|7.3|8.7|d100 a180 r15 p100 A250
32505|Jauhelihakastike, maitopohjainen, sika-nauta|188|8.7|7.8|13.5|d100 a180 r15 p100 A250
32506|Jauhelihakastike, tomaattinen, naudanliha 7 %, kastikejauheesta|125|13|6.8|4.9|d100 a180 r15 t5 p100 A250
32507|Jauhelihakastike, tomaattinen, naudanpaisti, kastikejauheesta|140|14.3|6.8|6|d100 a180 r15 t5 p100 A250
32508|Kasviskastike, punajuurikastike, kevytmaito|58|1.5|6.6|2.5|d100 a200 r15 p150 A250
32509|Suklaa, suklaapatukka, twix, keksiä ja toffeeta|485|2.7|63.1|24.3|v50 a50 p25 A100
32510|Kasviskastike, punajuurikastike|61|1.1|6.1|3.2|d100 a200 r15 p150 A250
32511|Pulla, dallaspulla, fazer|378|6.4|47.2|17.9|v85 a55 p35 A105
32513|Broilerinuggetti, kananpojan juustonuggetit, hk/kariniemi, laktoositon|287|10.3|16.8|19.8|k20 a135 p90 A200
32515|Pulla, big texaspulla, fazer|370|6.4|53.7|13.9|k60 v120 s40 i105 a120 p60 A180
32517|Munkki, berliininmunkki, fazer|366|3.9|52.5|15.1|v125 a120 p60 A180
32518|Kääretorttu, napakymppi, fazer oululainen|308|3.3|49.7|10.2|k20 s10 i40 a50 p30 A100
32523|Perunalaatikko, broilerikiusaus, hk, valmisateria|82|4.3|8.6|3.1|v300 a300 p250 A350
32525|Kiisseli, vadelmakeitto|53|0.2|11.8|0.2|d100 a150 r15 p100 A200
32526|Kiisseli, mansikkakeitto|52|0.1|12.1|0.1|d100 a150 r15 p100 A200
32528|Vanukas, kermavanukas, rasvainen, teollinen|160|2.7|19.4|7.9|d100 a120 r15 t5 p100 A240
32529|Vanukas, suklaavanukas, teollinen|116|3.7|19|2.6|d100 a150 r15 t5 p100 A200
32532|Keksi, hyväset, kauranen vanilja, jyväshyvä, lu|483|5.7|64.4|21.9|v11.5 a23 p58 A11.5
32534|Hapankorppu, kaurakorppu, oululainen, fazer|378|11.2|57|8.6|k10 v10 a30 p10 A50
32535|Karjalanpiirakka, rukiinen imatran riisipiirakka, fazer|229|4.8|36.4|6.3|k60 v70 s35 i90 a80 p40 A130
32536|Karjalanpiirakka, rukiinen karjalanpiirakka, fazer|223|5.1|37|5.2|k60 v65 s35 i90 a80 p40 A130
32537|Jauhelihapihvi, grillitassu, saarioinen, paistettu ilman rasvaa|217|16.3|4.7|14.7|a120 p60 A180
32538|Raparperipiirakka, pullapohja, täysmaito|250|5.3|42|5.8|k90 s50 i130 a120 p80 A160
32539|Raparperipiirakka, pullapohja, kevytmaito|246|5.3|42|5.5|k90 s50 i130 a120 p80 A160
32540|Glögijuoma, alkoholiton|50|0.1|11.9|0|d100 a200 r15 t5 p150 A300
32542|Keksi, suklaapisara, jyväshyvä, lu|465|6.8|64.8|19.1|v5 a10 p5 A25
32544|Keksi, lastenkeksi, carneval prinsessa, lu|444|5.5|70.3|15|v5 a10 p5 A25
32547|Keksi, välipalakeksi, jyväshyvä cracotte täysjyvä, lu|402|13|75|3.4|v6.8 a14 p7 A35
32548|Keksi, välipalakeksi, jyväshyvä cracotte sesam, lu|402|12|62|9.1|v7.2 a14 p7 A35
32553|Kasviöljyvalmiste, juokseva, 80 %, tuotekeskiarvo|716|0|0|81|d95 a6 r14 t4.5 p3 A10
32555|Keksi, kanelikeksi, bastogne, lu|489|4.7|72|18.9|v12 a24 p12 A60
32556|Pinaattikeitto, apetit, pakaste|70|2.7|6.6|3.6|d100 a350 r15 p200 A400
32557|Pinaattikeitto, pirkka, pakaste|91|3.5|7.5|5.2|d100 a350 r15 p200 A400
32558|Pinaattikeitto, saarioinen, valmisateria|79|2.5|7.1|4.5|v300 d100 a300 r15 p200 A400
32560|Maitokastike, pinaattikastike, kevytmaito, jauhosuurus|57|3.5|7.1|1.4|d100 a100 r15 p50 A150
32561|Kuivakakku, sokerikakku|307|8.6|54.2|5.6|k20 s15 i40 a50 p30 A100
32562|Kauravalmiste, hapatettu, maustamaton, yosa naturell, d-vitamiinia, probiootteja|75|1.5|11|2.5|d100 a200 r15 t5 p125 A250
32568|Rasvaseoslevite 75%, d-vitamiinia 10 ug|670|1.1|0.6|75|d95 a6 r14 t4.5 p3 A10
32570|Neljänviljanhiutale, riihikosken vehnämylly|342|10.9|59|4.1|d30 a25 r4.5 p15 A35
32592|Piimä, kirnupiimä, rasvaa 0,3 %, d-vit 0,5 ug|29|3.4|2|0.5|d100 a200 r15 t5 p150 A400
32593|Piimä, rasvaton, d-vit 0,5 ug|34|3.1|4.9|0.1|d100 a200 r15 t5 p150 A400
32594|Piimä, rasvaton, vl, d-vit 0,5 ug|34|3.1|4.9|0.1|d100 a200 r15 t5 p150 A400
32595|Piimä, rasvaton, laktoositon, d-vit 0,5 ug|29|3.1|3.7|0.1|d100 a200 r15 t5 p150 A400
32596|Jogurtti, maustettu, rasvaton, osittain keinotek. makeutettu, d-vit 1 ug, vl|44|3.8|6.5|0.1|d100 a200 r15 t5 p150 A250
32597|Jogurtti, maustettu, rasvaton, laktoositon, keinotekoisesti makeutettu,d-vit 1ug|33|2.8|4.8|0.1|d100 a200 r15 t5 p150 A250
32598|Jogurtti, maustamaton, rasvaton|34|3.1|4.9|0.1|d100 a200 r15 t5 p150 A250
32599|Jogurtti, maustettu, rasvaa 2 %, d-vit 1 ug|80|3.1|12|2|d100 a200 r15 t5 p150 A250
32600|Jogurtti, juotava, danonino dino, rasvaa 1,6 %, d-vitamiinia 0,9 ug|74|3|11.4|1.6|k100 v100 d100 a100 r15 t5 p50 A200
32602|Raakamakkara, grilliwurst chorizo, saarioinen|228|14.2|1|18.7|v70 a150 p60 A210
32604|Munakasrulla, kasvis-sienitäyte|127|5.8|10.8|6.4|a200 p100 A300
32605|Maksapata, maksa, pekoni|150|12.7|4.5|8.9|d100 a150 r15 p100 A200
32607|Tofu-perunavuoka, tomaattinen, kananmunaa|87|3.3|5.7|5.4|d120 a300 r18 p200 A400
32608|Tofu-kasviskastike, tomaattinen, suurustamaton|71|2.5|7.4|2.9|d100 a200 r15 p150 A250
32609|Tofu-papukastike, tomaattinen, suurustamaton|67|3.7|5.5|2.7|d100 a200 r15 p150 A250
32610|Linssipihvi/pyörykkä, kananmunaa|74|4.2|8.4|2.3|a150 p100 A225
32611|Katkarapu, chili-valkosipulimarinadi, paistettu|108|15.3|0.7|4.8|a100 p40 A180
32612|Katkarapu-nuudeliwokki, kookosmaito|187|4.8|24.3|7.5|a350 p300 A400
32613|Katkarapumuhennos, kermaa, suurustettu vehnäjauhoilla|151|8.1|6.2|10.4|a200 p150 A250
32614|Soija-kasviskiusaus, soijarouhe, ruoanvalmistuskerma|131|5.4|8.3|7.6|a300 p200 A400
32615|Sipulikeitto, kuorrutettu, ranskalainen sipulikeitto|105|4.2|7.3|6.4|d100 a300 r15 p200 A400
32616|Vanukas, pannacotta, liivatetta|267|2.8|27.4|16.3|d100 a150 r15 t5 p100 A200
32617|Jälkiruoka, crème brûlée|397|4.1|19.5|34|d100 a120 r15 t5 p85 A180
32618|Maustekastike, bbq, barbecuemarinadi lihalle, kotitekoinen|119|1.5|12.3|6.6|a15 r15 t5 p5 A30
32619|Ateriankorvike, shake, valmisjuoma, naturdiet|50|4.3|5|1|a330 p165 A500
32622|Ateriankorvike, smoothie, valmisjuoma, naturdiet|68|4|9.5|1|a330 p165 A500
32623|Ateriankorvike, drinkmix, juomajauhe, naturdiet|345|35|35.3|4.9|a33 p16.5 A49.5
32624|Ateriankorvike, drinkmix, juomajauhe ja vesi, naturdiet|40|4.1|4.1|0.6|v283 a283 p150 A420
32625|Ateriankorvike, suklaapatukka, naturdiet|361|21|41.3|10.5|k35 s18 a60 p30 A90
32626|Ateriankorvike, karamellipatukka, naturdiet|356|28|28|11.6|k35 s18 a57 p30 A90
32627|Ateriankorvike, tummasuklaapatukka, naturdiet|359|23|37|10|k35 s18 a60 p30 A90
32628|Ateriankorvike, smoothie, juomajauhe, easy diet|339|43|23|5.2|a45 p22.5 A67.5
32629|Ateriankorvike, smoothie, juomajauhe ja vesi, easy diet|48|6|3.2|0.7|a320 p160 A480
32630|Ateriankorvike, keittojauhe, parsa/kala/kana/sieni, easy diet|352|45|23.5|6.6|a58 p30 A90
32631|Ateriankorvike, keittojauhe ja vesi, parsa/kala/kana/sieni, easy diet|61|7.8|4.1|1.1|a333 p165 A500
32632|Ateriankorvike, keittojauhe, tomaatti/texmex/thai, easy diet|330|47|14.3|7.3|a53 p26.5 A79.5
32633|Ateriankorvike, keittojauhe ja vesi, tomaatti/texmex/thai, easy diet|53|7.6|2.3|1.2|a328 p165 A500
32636|Ateriankorvike, smoothie, juomajauhe, nutrifast|370|36|37.2|6.9|a35 p17.5 A52.5
32637|Ateriankorvike, smoothie, juomajauhe ja vesi, nutrifast|45|4.4|4.6|0.8|a285 p140 A430
32638|Ateriankorvike, pirtelö, juomajauhe, allevo|424|36.5|44|7.5|a33 p16.5 A49.5
32639|Ateriankorvike, pirtelö, juomajauhe ja vesi, allevo|49|4.3|5.1|0.9|v283 a283 p150 A420
32640|Ateriankorvike, smoothie, juomajauhe, allevo|351|32|35|6.5|a31 p15.5 A46.5
32641|Ateriankorvike, smoothie, juomajauhe ja vesi, allevo|39|3.5|3.9|0.7|v281 a281 p140 A420
32642|Ateriankorvike, keittojauhe, peruna/purjo, allevo|422|37|42|7.5|a33 p16.5 A49.5
32643|Ateriankorvike, keittojauhe ja vesi, peruna/purjo, allevo|49|4.3|4.9|0.9|a333 p165 A500
32644|Ateriankorvike, keittojauhe, parsakaali/basilika/couscous, allevo|369|34|36|8|a33 p16.5 A49.5
32645|Ateriankorvike, keittojauhe ja vesi, parsakaali, basilika, couscous, allevo|43|4|4.2|0.9|a331 p165 A500
32646|Ateriankorvike, low calorie juoma, allevo|65|4|7|2|a330 p165 A500
32647|Ateriankorvike, low calorie patukka, allevo|369|23.5|37.3|11.7|a59 p30 A90
32648|Ateriankorvike, keittojauhe, nutrilett|359|34|33.7|7.5|a33 p16.5 A49.5
32649|Ateriankorvike, keittojauhe ja vesi, nutrilett|42|4|3.9|0.9|a283 p150 A420
32650|Ateriankorvike, hunger control, valmisjuoma, nutrilett|68|4.1|9.8|0.9|a330 p150 A500
32651|Ateriankorvike, pirtelö, juomajauhe, nutrilett|358|36|30|7.8|a33 p16.5 A49.5
32652|Ateriankorvike, pirtelö, juomajauhe ja vesi, nutrilett|42|4.2|3.5|0.9|a283 p150 A420
32653|Ateriankorvike, hot and cold mocca, juomajauhe, nutrilett|380|34.2|46.5|4.5|v33 a33 p16.5 A49.5
32654|Ateriankorvike, hot and cold mocca, juomajauhe ja vesi, nutrilett|44|4|5.4|0.5|a283 p150 A420
32655|Ateriankorvike, hunger control, patukka, nutrilett|374|24.4|39.6|11.1|k35 v60 s18 a60 p30 A90
32656|Ateriankorvike, patukka, tuotekeskiarvo|364|24|36.6|11|k35 s18 a60 p30 A90
32657|Ateriankorvike, keittojauhe, tuotekeskiarvo|366|38.5|30.9|7.4|a42 p21 A63
32658|Ateriankorvike, keittojauhe ja vesi, keskiarvo|50|5.3|4.2|1|a300 p150 A450
32659|Ateriankorvike, pirtelö, juomajauhe, tuotekeskiarvo|391|36.2|37|7.7|a33 p16.5 A49.5
32660|Ateriankorvike, pirtelö, juomajauhe ja vesi, keskiarvo|46|4.2|4.3|0.9|a283 p150 A420
32661|Ateriankorvike, smoothie, juomajauhe, tuotekeskiarvo|353|37|31.7|6.2|a37 p18.5 A55.5
32662|Ateriankorvike, smoothie, juomajauhe ja vesi, keskiarvo|44|4.6|4|0.8|a295 p150 A440
32664|Rasvaseoslevite 75%, oivariini, normaalisuolainen, vl|668|0.3|0.9|75|d95 a6 r14 t4.5 p3 A10
32666|Rasvaseoslevite 75%, oivariini, voimakassuolainen, vl|668|0.3|0.9|75|d95 a6 r14 t4.5 p3 A10
32667|Ateriankorvike, proteiinijuomajauhe, gnld, 49 % proteiinia|404|49|34.1|7.4|v38 a38 p19 A57
32669|Rasvaseos 60%, oivariini, vähärasvaisempi, vl|535|0.2|0.9|60|d95 a6 r14 t4.5 p3 A10
32670|Rasvaseoslevite 75%, oivariini, laktoositon|665|0.3|0|75|d95 a6 r14 t4.5 p3 A10
32671|Rasvaseoslevite 43%, ingmariini, vl|404|0.5|5|43|d95 a6 r14 t4.5 p3 A10
32672|Rasvaseoslevite 82%, ingmariini merisuola, vl|730|0.5|0.6|82|d95 a6 r14 t4.5 p3 A10
32673|Rasvaseoslevite 75%, ingmariini, normaalisuolainen, vl|668|0.5|0.6|75|d95 a6 r14 t4.5 p3 A10
32674|Ateriankorvike, proteiinijuoma maitoon, gnld|85|9.3|8.9|1.1|v278 a278 p140 A420
32675|Ateriankorvike, proteiinijuomajauhe, nutrishake, gnld, 55 % proteiinia|372|55.1|27|4.3|a20 p10 A30
32676|Rasvaseoslevite 57%, ingmariini, vähärasvaisempi, vl|508|0.4|0.5|57|d95 a6 r14 t4.5 p3 A10
32677|Ateriankorvike, proteiinijuoma maitoon, nutrishake, gnld|65|7.8|6.9|0.5|v220 a220 p110 A330
32678|Soija-ruusunmarja-pellava-valmiste, femisoya|381|23|31|13|d60 a27 r9 t3 p9 A54
32679|Soija-ruusunmarja-pellava-inuliinivalmiste, femisoya plus|384|27|27|14|d60 a27 r9 t3 p9 A54
32680|Soija-marja-pellava-ruis-jauheseos, berrysoya|397|31|16|18|d60 a27 r9 t3 p9 A54
32682|Salaatti, perunasalaatti, majoneesikastike, pirkka/saarioinen|275|1.7|9.9|25.3|d90 a80 r15 p20 A170
32685|Salaatti, perunasalaatti, majoneesikastike, atria|202|1.4|11.4|16.5|d90 a80 r15 p20 A170
32687|Salaatti, perunasalaatti, kevyt, majoneesikastike, atria/hk/pirkka|119|1.7|13.4|6|d90 a80 r15 p20 A170
32688|Salaatti, perunasalaatti, oliivi-rypsiöljy, ei majoneesia|98|1.3|11.2|4.9|d70 a75 r14 p50 A100
32691|Kalapuikko, teollinen, paistettu|242|12.5|16|14.2|v25 s25 a125 p70 A175
32693|Voisarvi, croissant, kotitekoinen|429|5.8|29.5|31.9|k50 a50 p40 A100
32694|Jauheliha, sika-nauta, kevyt, vähärasvainen, rasvaa 7 %|139|19.1|0|6.9|a140 p80 A230
32695|Makeinen, marianne, fazer, piparminttusuklaakaramelli|433|1.3|80.4|11|a80 p30 A140
32696|Seesaminuggetti, hälsans kök, soijaa|257|15.5|14.1|15.1|k20 a135 p90 A200
32697|Mysli, muromysli|459|6.9|68.8|15.6|d50 a25 r7.5 t2.5 p12 A40
32699|Makeinen, suffeli puffi snacks, fazer, erittäin vähägluteeninen|531|6.1|58.1|30.3|a25 p15 A100
32700|Välipalapatukka, suklainen myslipatukka|408|6.4|67.9|11.4|k30 a60 p30 A120
32701|Jäätelö, pehmytjäätelö, ei vohvelia|144|4.9|19.4|5.1|d70 a120 p60 A160
32702|Jäätelö, soijajäätelö, tofuline, vanilja|201|1.8|21.4|12|d50 a65 p30 A125
32703|Suklaa-pähkinälevite|590|6.2|48.3|41.4|a40 p20 A80
32704|Jauheliha, naudanpaisti, rasvaa 9 %|162|20.8|0|8.8|a140 p80 A230
32705|Jäätelö, kasvirasvajäätelö|209|4.4|24.7|10.3|d50 a65 p30 A125
32707|Jäätelö, pehmytjäätelö, suklaakastike, ei vohvelia|164|4.1|24.1|5.5|d70 a140 p70 A180
32708|Kermavaahtospray, teollinen|242|2.2|9.9|21.8|d50 a25 r7 p10 A50
32709|Margariini, talousmargariini 80 %, keskiarvo, leivontaan ja ruoanlaittoon|710|0.4|0.3|80|d95 a6 r14 t4.5 p3 A10
32710|Ruoanvalmistuskerma, kasvirasvakerma, rasvaa 4 %, vl|59|1.8|3.8|4|d100 a170 r15 t5 p100 A270
32711|Ranskanperuna, uppopaistettu|316|3.9|38.6|15.8|d45 a110 p75 A150
32713|Popcorn, mikropopcorn|486|9|47.2|27|k0.1 d3 a50 r0.5 p20 A100
32714|Keksi, voileipäkeksi, ruis cracker, kantolan|409|9.4|57.7|14.2|v8 a16 p8 A40
32715|Keksi, teollinen, keskiarvo|447|5.2|63|20|a13 p5 A25
32716|Ruoanvalmistuskerma, kasvirasvakerma, rasvaa 5 %, vl|68|1.5|4.3|5|d100 a50 r15 t5 p25 A100
32717|Muro, maissihiutale, corn flakes, gluteeniton, urtekram, ei lisättyä sokeria|375|5.5|82.8|1.4|d13 a30 p25 A35
32718|Muro, kuitupitoiset hiutaleet, luontaisesti gluteeniton, semper, vitaminoitu|366|6.5|71|2.5|d13 a30 p25 A35
32719|Jauheliha-pastakeitto, naudanpaisti, kasviksia|73|4.6|6.4|3|d100 a350 r15 p200 A400
32720|Muro, luontaisesti gluteenittomat hiutaleet, keskiarvo, semper, vitaminoitu|384|5.9|82.3|2.4|d13 a30 p25 A35
32721|Ruoanvalmistuskerma, kasvirasvakerma, rasvaa 7 %, vl|84|1.5|3.8|7|d100 a50 r15 t5 p25 A100
32722|Raakamakkara, rypsiporsas kabanossi, keskiarvo, hk|195|15.9|1|14.3|a150 p60 A210
32723|Kakku, suklaakakku, luontaisesti gluteeniton, maidoton|355|3.6|54|13|k70 s40 i100 a70 p40 A100
32724|Raakamakkara, chorizo, kotitekoinen|246|17.7|1.2|19|a150 p60 A210
32726|Sekaleipä, porkkanasämpylä, rasvaton maito, hiivaleipä-, sämpyläjauho|231|7.5|37.9|4.5|k50 s30 i70 a30 p20 A40
32728|Sekaleipä, porkkanasämpylä, täysmaito, hiivaleipä-, sämpyläjauho|231|7.3|37|5|k50 s30 i70 a30 p20 A40
32729|Parsa, keitetty, suolaton|32|2.9|2|0.6|a100 p40 A200
32730|Paahtoleipä, 100 % täysjyväpaahto, vaasan|273|12|40.9|5.1|k25 v23 a30 p20 A40
32731|Nuudeli, täysjyvävehnä|339|12.6|61.2|2.4|a70 p55 A80
32732|Nuudeli, täysjyvävehnä, keitetty, suolaa|128|4.8|23.1|0.9|d45 a175 p135 A200
32733|Kinder yllätysmuna|557|9.3|50.1|35.5|v20 a20 p10 A40
32734|Soijajuoma, alpro kalsiumsoijajuoma, sokeri, kalsiumia, vitamiineja|40|3|2.4|1.8|d100 a200 r15 p150 A400
32735|Jogurtti, maustamaton, a+, rasvaa 2,5 %, vl, d-vit 1 ug|54|3|4.8|2.4|d100 a200 r15 t5 p150 A250
32737|Piimä, ab-piimä, rasvaa 2,5 %, d-vit 1 ug, probiootteja|51|2.8|3.5|2.5|d100 a200 r15 t5 p150 A400
32739|Siiderijuoma, pear, alkoholiton siideri, 0,02 til% alkoholia, rainbow|40|0.3|9|0|d100 a330 r15 t5 p170 A500
32740|Olut, alkoholiton olut, nikolai, 0,0 til% alkoholia, sinebrychoff|13|0.3|2.9|0|d100 a330 r15 t5 p170 A500
32741|Piparkakkutaikina, kotitekoinen|411|6.3|54.5|17.9|a10 p5 A20
32743|Piparkakkutaikina, teollinen|419|4.6|63.9|15.5|k6 a10 p5 A20
32744|Luumumarmeladi, luumuhillo|195|0|46.1|0.2|d115 a20 r17 t5.5 p10 A30
32745|Energiajuoma, vitaminoitu, osittain keinotekoisesti makeutettu|10|0.4|2|0|d100 a330 r15 t5 p250 A500
32746|Energiajuoma, vitaminoitu, keinotekoisesti makeutettu|3|0.4|0.4|0|d100 a330 r15 t5 p250 A500
32747|Pizzapohja, hiivataikina|237|7.2|41.5|3.9|k130 i170 a300 p145 A500
32752|Pizza, anjovis-oliivipizza|235|11.6|20.9|11.2|k320 s200 i585 a175 p75 A350
32753|Pizza, herkkusienipizza|175|8.3|18.3|7.1|k320 s200 i585 a175 p75 A350
32755|Pizza, jauhelihapizza, naudanjauheliha|227|13|16.9|11.7|k320 s200 i585 a175 p75 A350
32756|Pizza, jauhelihapizza, sika-nauta|238|12.5|16.8|13.1|k320 s200 i585 a175 p75 A350
32757|Pizza, kana-ananaspizza|184|11.4|18.2|6.8|k320 s200 i585 a175 p75 A350
32758|Soijajuoma, alpro luomu|39|3|1.9|1.8|d100 a200 r15 p150 A400
32759|Pizza, kasvispizza, sieni, sipuli, paprika, oliivi|167|7.2|16.4|7.6|k320 s200 i585 a175 p75 A350
32761|Pizza, kebab-sipuli-pepperonipizza|208|12.6|17|9.4|k320 s200 i585 a175 p75 A350
32762|Pizza, kinkku-ananas-sinihomejuustopizza|194|10.9|17.3|8.6|k320 s200 i585 a175 p75 A350
32763|Pizza, kinkku-ananaspizza|182|10.2|18.6|7|k320 s200 i585 a175 p75 A350
32764|Pizza, kinkku-herkkusienipizza|190|11.2|18.9|7.3|k320 s200 i585 a175 p75 A350
32765|Pizza, mozzarella-tomaatti-pestopizza|208|8.5|17.3|11.1|k320 s200 i585 a175 p75 A350
32766|Pizza, salamipizza|267|13.4|19.6|14.8|k320 s200 i585 a175 p75 A350
32767|Pizza, tonnikalapizza|208|14|18.3|8.3|k320 s200 i585 a175 p75 A350
32768|Pizza, äyriäispizza, katkarapu, sinisimpukka, oliivi|188|11.3|17.9|7.6|k320 s200 i585 a175 p75 A350
32769|Pizza, tomaattikastike ja juustoa, margherita|224|10.4|24.4|8.9|k320 s200 i585 a175 p75 A320
32770|Kivennäisvesi, novelle plus, sinkkiä ja e-vitamiinia, fruktoosia, hartwall|16|0|4|0|d100 a300 r15 t5 p170 A500
32771|Kivennäisvesi, novelle plus, kalsiumia, hartwall|0|0|0|0|d100 a300 r15 t5 p170 A500
32772|Kivennäisvesi, novelle plus, c-vitamiinia ja magnesiumia, hartwall|0|0|0|0|d100 a300 r15 t5 p170 A500
32773|Kivennäisvesi, novelle friss, keskiarvo, fruktoosia, hartwall|11|0|2.8|0|d100 a300 r15 t5 p170 A500
32774|Kaurajuoma, nalle suklaakaurajuoma, lisätty kalsiumia ja d-vitamiinia|52|1|9.4|0.9|d100 a200 r15 t5 p150 A400
32775|Polypop-jelly, lasten hyytelö|70|0.9|16.4|0|v100 a100 p50 A150
32777|Pasta bolognese, kokkikartano snellman, valmisateria|142|6.8|11.6|7.1|v700 a300 p250 A350
32778|Leikkelemakkara, lauantaimakkara, keskiarvo, rasvaa 18 %|209|9.1|7.2|16.1|k11 s8 i20 a11 p5 A22
32779|Leikkelemakkara, lauantaimakkara, maitoproteiinia, rasvaa 19 %|205|13.1|0.7|16.9|k11 s8 i20 a11 p5 A22
32780|Leikkelemakkara, lauantaimakkara, soijaproteiinia, rasvaa 19 %|210|9.2|6.8|16.3|k11 s8 i20 a11 p5 A22
32781|Lohipasta, pastalaatikko, kokkikartano snellman, valmisateria|129|5.5|12.3|5.9|v700 a300 p250 A350
32782|Makaronilaatikko, liha-makaronilaatikko, kokkikartano snellman, valmisateria|113|6.8|11.3|4|v700 a300 p250 A350
32783|Kaurajuoma, rainbow, lisätty kalsiumia ja vitamiineja|49|1.6|7.2|1.2|d100 a200 r15 t5 p150 A400
32784|Leikkelemakkara, lauantaimakkara, kevyt, keskiarvo, rasvaa 10 %|146|8|7.3|9.5|k11 s8 i20 a11 p5 A22
32786|Leikkelemakkara, lauantaimakkara, rasvaa 17%, tuotekeskiarvo|193|9.8|5.5|14.7|k11 s8 i20 a11 p5 A22
32787|Riisijuoma, rice dream suklaa, lisätty kalsiumia|64|0.4|13.2|0.9|d100 a200 r15 p150 A400
32790|Riisijuoma, rice dream hasselpähkinä-manteli|81|1.3|13.9|1.9|d100 a200 r15 p150 A400
32792|Lasagne bolognese, kokkikartano snellman, valmisateria|131|7.5|11.3|5.7|v600 a300 p250 A350
32794|Kinkku-ananaspasta, pastalaatikko, kokkikartano snellman, valmisateria|143|6.3|12.8|6.7|a300 p250 A350
32795|Grillimakkara, ultrakevyt, maidoton, rasvaa 7 %|139|9.8|10.3|6.5|k100 d70 a100 p50 A200
32796|Grillimakkara, soijaproteiinia, keskiarvo|212|11|2.9|17.5|k100 d70 a100 p50 A200
32798|Broilerpasta, pastalaatikko, kokkikartano snellman, valmisateria|132|7.3|11.5|5.7|v700 a350 p250 A450
32799|Broiler-pekonipasta, pastalaatikko, kokkikartano snellman, valmisateria|138|7|10.9|7|v700 a350 p250 A450
32800|Jäätelö, riisijäätelö, r-ice vanilja-suklaatuutti, gluteeniton, ingman|277|1.8|42.8|10.6|a100 p80 A200
32801|Kaalilaatikko, liha-kaalilaatikko, kokkikartano snellman, valmisateria|89|5.1|8.1|3.8|v700 a300 p250 A350
32802|Jäätelö, riisijäätelö, r-ice vanilja, ingman|199|0.3|25.4|10.7|d55 a65 p30 A125
32804|Jäätelö, kevyt, vanilja-mansikka, ingman, keinotekoisesti makeutettu|72|1.7|5|5.1|d50 a65 p30 A125
32805|Perunalaatikko, kinkkukiusaus, kokkikartano snellman, valmisateria|116|3.9|11.1|5.6|a300 p250 A350
32806|Perunalaatikko, jauhelihaperunamuusi, kokkikartano snellman, valmisateria|105|4.4|10.7|4.5|v700 a300 p250 A350
32807|Perunalaatikko, jauhelihakiusaus, kokkikartano snellman, valmisateria|118|4|11.1|6|a300 p250 A350
32808|Perunalaatikko, janssonin kiusaus, kokkikartano snellman, valmisateria|99|3|10.6|4.5|v700 a300 p250 A350
32811|Bolognan spagetti, hk, valmisateria|80|4.3|11.8|1.3|v300 a300 p240 A390
32812|Riisipyörönen, vehnäkuori|212|7|37.3|3.3|a80 p40 A130
32813|Kinkkupiirakka, muropohja|243|10.7|10|17.5|k115 s80 i150 a120 p80 A160
32814|Sultsina, ruisvehnäkuori|131|4.9|23.2|1.3|a80 p40 A130
32815|Lihakukko|271|12.6|25.9|11.9|a80 p40 A130
32816|Lihapiirakka, keskiarvo, teollinen|289|9.2|32.3|13.2|k120 s90 i150 a100 p50 A200
32819|Perunakukko, ruiskuori|192|5.8|29.1|4.9|k90 s60 a80 p40 A130
32820|Kakku, muffini gluteeniton|449|4.6|52.2|24.6|k50 s30 i100 a50 p30 A100
32821|Kuivakakku, hedelmäkakku|402|5.9|45.6|21.1|k25 i50 a50 p30 A100
32822|Kalapaistos, hk, valmisateria|87|7.4|6.1|3.4|v300 a300 p240 A390
32823|Ohukainen, rasvaton maito|170|7|19.9|6.6|k40 s18 i70 a150 p75 A300
32824|Ohukainen, ternimaito|193|8.2|19.2|9|k40 s18 i70 a150 p75 A300
32825|Ohukainen, täysmaito|191|7|19.8|9.1|k40 s18 i70 a150 p75 A300
32826|Ohukainen, vesi|145|4.8|16.3|6.5|k40 s18 i70 a150 p75 A300
32827|Pannukakku, piimä|148|7|20.7|3.6|k85 a170 p85 A250
32828|Pannukakku, rasvaton maito|144|6.7|21.6|3.1|k85 a170 p85 A250
32829|Pannukakku, ternimaito|166|7.8|20.8|5.4|k85 a170 p85 A250
32830|Pannukakku, täysmaito|164|6.6|21.4|5.5|k85 a170 p85 A250
32831|Ohukainen, piimä|165|7|18.1|6.8|k40 s18 i70 a150 p75 A300
32832|Jälkiruokakastike, vaniljakastike, kevytmaito, perunajauho|94|3.9|14.4|2.2|d100 a50 r15 t5 p30 A100
32833|Vohveli, kevytmaito|198|7|25.1|7.3|k50 a150 p75 A300
32834|Vohveli, rasvaton maito|190|7|25.2|6.4|k50 a150 p75 A300
32835|Vohveli, täysmaito|210|7|25.1|8.7|k50 a150 p75 A300
32836|Vohveli, kerma|344|4.8|23.9|25.5|k50 a150 p75 A300
32837|Jälkiruokakastike, kinuskikastike|375|1.4|36.9|24.8|d100 a50 r15 t5 p30 A100
32838|Vohveli, vesi|229|3.5|22.1|13.9|k50 a150 p75 A300
32839|Uuniomena|63|0.2|11.1|1.5|a150 p80 A200
32840|Pinaattikohokas, kevytmaito|90|5.5|4.2|5.5|d80 a80 p40 A130
32841|Pinaattikohokas, rasvaton maito|86|5.5|4.2|5|d80 a80 p40 A130
32842|Pinaattikohokas, täysmaito|96|5.5|4.2|6.2|d80 a80 p40 A130
32843|Pinaattikohokas, kerma|194|5.2|3.6|17.7|d80 a80 p40 A130
32845|Jälkiruokakastike, suklaakastike|187|0.7|42.9|0.8|d100 a50 r15 t5 p30 A100
32847|Kanaviillokki, hk, valmisateria|91|4.3|11.8|2.4|v300 a300 p240 A390
32848|Kana-vuohenjuustopasta, hk via, valmisateria|124|8.3|10.3|5.1|v320 a320 p260 A420
32849|Muro, neljänviljanmuro, elovena täysjyvämuro 4 viljaa|364|9|68.3|4.1|a30 p25 A35
32850|Silakkahyytelö|73|9.9|0.4|3.3|d100 a80 r15 p25 A105
32851|Maksalaatikko, ohraryynit, rasvaton maito|108|6.3|14|2.5|a300 p250 A350
32852|Donitsi, teollinen|410|5.9|51.7|19.5|k40 s30 i60 a55 p35 A105
32853|Maksalaatikko, rasvaton maito|107|5.9|15.1|2.3|a300 p250 A350
32854|Maksalaatikko, täysmaito|116|5.8|15|3.3|a300 p250 A350
32855|Blini, rasvaton maito|202|7|19.3|10.4|k50 a150 p75 A300
32856|Blini, kevytmaito|209|6.9|19.3|11.2|k50 a150 p75 A300
32857|Blini, täysmaito|220|6.9|19.3|12.5|k50 a150 p75 A300
32858|Kaalikääryle, naudanpaisti|148|6.8|8.6|9.1|k115 a225 p110 A330
32859|Kalakukko, muikkukukko|232|12.2|21.7|9.9|a80 p40 A130
32862|Verileipä, veriklimppi, verivanukas, veripalttu|130|7.5|14|4.3|k30 s20 i40 a35 p20 A50
32863|Rössymaito|90|4.7|11.1|2.7|a150 p100 A200
32864|Rössypottu|95|4.7|12|2.7|a150 p100 A200
32865|Risotto, kalarisotto|123|5.7|19.4|2.2|a350 p300 A400
32866|Risotto, äyriäisrisotto, katkarapu, simpukka|115|4.9|18.9|1.9|a350 p300 A400
32867|Lanttukukko, ruiskuori|175|5.5|25.2|4.9|a80 p40 A130
32868|Patakukko, muikku|209|14|14.6|10|k90 s60 a80 p40 A130
32870|Purjosipuli, keitetty, suolaton|27|2.1|2.9|0.2|d50 a60 p40 A100
32871|Lihapulla, sieni-lihapulla, sika-nauta, paistettu|197|10.2|7.2|14.1|k30 s20 i40 a120 p90 A150
32872|Sitruunakastike, kermainen|150|3.6|2.1|13.8|d100 a100 r15 p50 A150
32873|Nokkoskeitto, maito|57|4.2|6|1.6|d100 a350 r15 p200 A400
32874|Nokkoskeitto, kasvisliemi ja kerma|58|1.4|1.7|4.9|d100 a350 r15 p200 A400
32875|Kesäkeitto, uusi peruna|36|1.5|5.3|0.8|d100 a350 r15 p200 A400
32876|Perunalaatikko, kinkkukiusaus, hk, valmisateria|83|3.4|9.7|2.7|v300 a300 p250 A350
32877|Katkarapukeitto, kermaa, suurustettu|61|6.2|1.3|3.4|d100 a350 r15 t5 p200 A400
32878|Maitokastike, valkokastike, rasvaton maito, rasva-jauhosuurus|109|3.8|9.4|6.2|d100 a100 r15 p50 A150
32879|Maitokastike, valkokastike, täysmaito, rasva-jauhosuurus|139|3.8|9.3|9.6|d100 a100 r15 p50 A150
32880|Kinkkukastike, maitopohjainen, saunapalvikinkku, kevytmaito|122|7.7|6.8|7.1|d100 a200 r15 p150 A250
32881|Kinkkukastike, maitopohjainen, saunapalvikinkku, rasvaton maito|114|7.8|6.8|6.1|d100 a200 r15 p150 A250
32882|Kinkkukastike, maitopohjainen, saunapalvikinkku, täysmaito|135|7.7|6.8|8.5|d100 a200 r15 p150 A250
32883|Kasviskastike, punajuurikastike, rasvaton maito|55|1.5|6.5|2.2|d100 a200 r15 p150 A250
32884|Kasviskastike, punajuurikastike, täysmaito|61|1.5|6.5|2.9|d100 a200 r15 p150 A250
32885|Kaurajuoma, nordic, maustamaton, lisätty kalsiumia ja d-vitamiinia|41|1.4|6|1|d100 a200 r15 t5 p150 A400
32886|Kasviskastike, kiinalainen, hapanimelä|91|1|5.8|6.5|d100 a200 r15 p150 A250
32887|Riisijuoma, nordic, lisätty kalsiumia ja d-vitamiinia|52|0.9|8.6|1.4|d100 a200 r15 p150 A400
32888|Jälkiruokakastike, karamellikastike|195|1.9|15|14.3|d100 a50 r15 t5 p30 A100
32889|Kalakastike, kalamuhennos, maitopohjainen, kevytmaito|130|14.2|3.7|6.4|d100 a200 r15 p150 A250
32890|Kalakastike, kalamuhennos, maitopohjainen, rasvaton maito|126|14.2|3.7|5.9|d100 a200 r15 p150 A250
32891|Marjapiirakka/marjapaistos, muropohja ja taikinakansi, ei kananmunaa|324|4.4|33.7|18.4|a120 p80 A160
32892|Hedelmäjuoma, hyvää päivää, karpalo, osittain keinotekoisesti makeutettu|15|0.1|2.9|0|d100 a250 r15 t5 p150 A500
32893|Hedelmäjuoma, hyvää päivää, sitrus, osittain keinotek. makeutettu, vitaminoitu|10|0.1|2.2|0|d100 a250 r15 t5 p150 A500
32894|Hedelmäjuoma, hyvää päivää, fruktoosi, vitaminoitu|34|0.2|7.2|0.1|d100 a250 r15 t5 p150 A500
32895|Pähkinä, australianpähkinä, macadamiapähkinä|741|7.9|5.6|75.8|a50 r10 p20 A100
32897|Energiajuoma, energiavesi, teho, olvi, vitaminoitu|18|0|4.4|0|d100 a330 r15 t5 p250 A500
32898|Lanttulaatikko, rasvaton maito|83|2.4|7.7|4.4|a125 p100 A150
32899|Lanttulaatikko, täysmaito|85|2.4|7.6|4.6|a125 p100 A150
32900|Lanttulaatikko, kevytmaito|84|2.4|7.6|4.5|a125 p100 A150
32901|Pinaattiohukainen, rasvaton maito|139|6|16|5.4|k15 a150 p100 A200
32903|Kiisseli, mehukeitto, kotitekoinen|50|0.2|11.8|0.1|d100 a150 r15 p100 A200
32904|Ateriasalaatti, kalkkunasalaatti, hedelmäinen, kermaviilikastike|92|8.2|6.2|3.5|d75 a250 p200 A300
32905|Nokkosohukainen, kevytmaito|179|7.2|18.1|8.3|k20 a200 p100 A150
32906|Nokkosohukainen, rasvaton maito|171|7.2|18.2|7.4|k20 a200 p100 A150
32907|Nokkosohukainen, täysmaito|189|7.2|18.1|9.5|k20 a150 p100 A200
32908|Ateriasalaatti, kalkkunasalaatti, pasta, öljykastike|136|9.4|8.8|6.6|d75 a250 p200 A300
32910|Ateriasalaatti, paahtopaistisalaatti, perunaa, öljykastike|95|6.9|5.1|5|d75 a250 p200 A300
32911|Vanukas, riisivanukas, kotitekoinen|146|4.3|21.8|4.2|d100 a150 r15 t5 p100 A200
32914|Ateriasalaatti, kuskussalaatti, vuohenjuusto, öljykastike|121|5.7|6.9|7.7|d75 a250 p200 A300
32915|Ateriasalaatti, mozzarellasalaatti, tomaatti, basilika, öljykastike|177|5.9|2|15.9|d75 a250 p200 A300
32916|Ateriasalaatti, nizzan salaatti, kananmuna, peruna, anjovis, öljykastike|79|2.5|5.3|4.9|d75 a250 p200 A300
32917|Perunaohukainen, kevytmaito|151|4.7|19.2|5.7|k30 s20 i50 a150 p100 A200
32918|Perunaohukainen, rasvaton maito|145|4.7|19.3|5|k30 s20 i50 a150 p100 A200
32920|Perunapihvi/pyörykkä, kevytmaito|152|3.6|19.1|6.3|a180 p120 A240
32921|Perunapihvi/pyörykkä,täysmaito|154|3.6|19.1|6.6|a180 p120 A240
32922|Ateriasalaatti, lohisalaatti, kananmuna, appelsiini, parsakaali, öljykastike|109|8|3.1|6.9|d75 a250 p200 A300
32923|Ateriasalaatti, lohisalaatti, avokado, parsa, öljykastike|111|8.8|1.4|7.3|d75 a250 p200 A300
32925|Juusto, vuohenjuusto, chèvre, rasvaa 30 %|356|21.6|1.2|29.8|d60 a40 p20 A60
32926|Munkki, rasvaton maito, kotitekoinen|310|7.4|47.3|9.5|k90 s80 i125 a80 p35 A105
32927|Ateriasalaatti, vuohenjuustosalaatti, keitetty punajuuri, öljykastike|152|5.1|5.2|12.1|d75 a250 p200 A300
32928|Jauhelihakastike ja muusi, hk, valmisateria|92|3.5|8.3|4.3|v300 a300 p240 A390
32930|Ateriasalaatti, vuohenjuustosalaatti, päärynä, tomaatti, öljykastike|160|5|5.5|12.6|d75 a250 p200 A300
32931|Juusto, vuohenjuusto, chèvre, rasvaa 30 %, paistettu|377|20.6|1.2|32.7|d60 a40 p20 A60
32932|Perunalaatikko, lohikiusaus, hk, valmisateria|86|3.3|9.8|2.9|v300 a300 p250 A350
32936|Pyttipannu, lenkkimakkara, kananmuna|156|5.7|10.1|10.2|d55 a230 p120 A300
32937|Kananmuna, paistettu, ei rasvaa, suolaton|149|14|0.3|10.3|k55 a120 p60 A180
32938|Kananmunan keltuainen, paistettu ilman rasvaa, suolaton|359|17.7|0.2|32.4|a40 p20 A60
32939|Kananmunan valkuainen, paistettu ilman rasvaa, suolaton|51|12|0.4|0|a70 p35 A105
32943|Uunikala, seiti, valkokastike, juusto, rasvaton maito, korppujauho|114|12.9|4.2|5|a160 p100 A215
32944|Rahkapiirakka, pullapohja, rasvaton maito|263|8.6|41.5|6.2|k80 s50 i130 a120 p90 A160
32947|Näkkileipä, täysjyväruis, pieni pyöreä/maukas, vaasan, keskiarvo, kuitua 18%|282|10|45.8|2.3|v14 a35 p20 A50
32949|Näkkileipä, täysjyväruisnäkkileipä, kunto, vaasan, ruisleseitä, kuitua 21%|285|9.6|48.5|2.1|k15 v11 s10 i20 a35 p20 A50
32950|Näkkileipä, moniviljanäkkileipä, pieni pyöreä, vaasan, seesaminsiemeniä|289|11|44.2|3.3|v14 a35 p20 A50
32951|Näkkileipä, viiden täysjyväviljan näkkileipä, täyshyvät, vaasan, kuitua 21%|326|12.6|43.9|6.3|a35 p20 A50
32955|Sekaleipä, rouhesämpylä, leipäaitta, lidl, vehnäjauho, vehnärouhe|284|8.8|51.9|3.4|k20 v32.5 a30 p20 A40
32956|Sekaleipä, grahamsämpylä, leipäaitta, lidl, vehnä- grahamjauho, vehnärouhe|311|8.6|51.1|6.6|k20 v30 a30 p20 A40
32957|Sekaleipä, pehmeä moniviljaleipä, leipäaitta, lidl, vehnäjauho, vehnärouhe|242|7.7|45.2|2.4|k20 v30 a30 p20 A40
32958|Sekaleipä, perinteinen kauraleipä, leipäaitta, lidl, vehnäjauho, kaurahiutale|246|8.2|47.1|1.7|k20 v20 a30 p20 A40
32959|Vaalea leipä, arinaleipä, leipäaitta, lidl, oliiviöljy, voimakassuolainen|254|7.6|47.6|2.8|k20 v32.1 a30 p20 A40
32960|Sekaleipä, ruisrouheviipaleet, leipäaitta, lidl, vehnäjauho, ruisjauho, -rouhe|237|6.8|42.6|3.1|k20 v33.3 a30 p20 A40
32961|Sekaleipä, piimälimppu, leipäaitta, lidl, vehnä-grahamjauho, hiivaleipäjauho|278|9|52.1|2.6|k20 v26.7 a30 p20 A40
32962|Ruisleipä, ruispalat, leipäaitta, lidl, täysjyväruis-vehnäjauho|264|8.7|48.4|1.4|k30 v27.5 a35 p20 A50
32963|Keksi, digestive, suklainen|510|6.5|63.3|25|k17 s13 a30 p15 A75
32964|Ruisleipä, perinteinen varrasleipä, leipäaitta/lidl,täysjyväruis-hiivaleipäjauho|254|8|45.2|1.5|k30 a35 p20 A50
32965|Ruisleipä, pyöreät ruispalaset, leipäaitta, lidl, täysjyväruisjauho, perunahiut.|258|7.3|46.6|1.3|k30 v31 a35 p20 A50
32966|Sekaleipä, fitnesspalat, leipäaitta, lidl, vehnäjauho, siemensekoitus|290|8.4|40.8|9.1|k20 v33 a30 p20 A40
32968|Vesirinkeli|256|7.3|45.1|4.3|k40 s20 i50 a55 p35 A105
32970|Voirinkeli|302|6.7|40.5|12|k40 s20 i50 a55 p35 A105
32971|Herkkusieni, täytetty, tuorejuusto, pekoni|262|8.4|1.2|24.8|a100 p50 A200
32972|Herkkusieni, täytetty, sulatejuusto, pekoni|258|13.4|1|22.4|a100 p50 A200
32973|Pannukakku, omenapannukakku, kevytmaito|92|3.6|13|2.4|k85 a170 p85 A250
32974|Keksi, lajitelma, sondey biscuit assortment, lidl|486|6.5|62.5|23.2|a14 p7 A35
32975|Sekaleipä, vaaleat sekaleipäpalat, leipäaitta, lidl, vehnäjauho, vehnärouhe|254|8.2|50|1.2|k20 v33.3 a30 p20 A40
32976|Sekaleipä, maalaisviipaleet, leipäaitta, lidl, vehnä-hiivaleipäjauho|272|8.9|47.8|3.7|k20 v25 a30 p20 A40
32977|Sekaleipä, täysjyväviipaleet, leipäaitta, lidl, grahamjauho, vehnärouhe|253|8.3|44.5|3.4|k20 v33.3 a30 p20 A40
32978|Vaalea leipä, esipaistettu vehnäsämpylä, rivercote, lidl, voimakassuolainen|254|7.7|47.1|3|k20 v50 a30 p20 A40
32979|Paahtoleipä, sliced brown bread-paahtoleipä, mcennedy, lidl, voimakassuolainen|273|7.9|45.2|5.3|k20 v36 a30 p20 A40
32980|Vaalea leipä, hot dog sämpylä, kohberg, lidl|289|8|54.6|3.4|k50 v45 s30 i70 a45 p30 A90
32981|Näkkileipä, täysjyväruisnäkkileipä, rivercote, lidl, sis. maitoa|343|11.1|64|1.8|k15 s10 i20 a35 p20 A50
32982|Keksi, voikeksi, sondey butterkeks classic, lidl|451|8|78|11|k14 a28 p14 A70
32983|Keksi, voikeksi, täysjyvä, sondey butterkeks vollkorn, lidl|438|8.7|71.1|11.5|k14 a28 p14 A70
32984|Näkkileipä, kauranäkkileipä, wasa, kaura-, vehnäjauho, kaurahiutale|359|11.9|64.1|5.2|v17 a35 p20 A50
32985|Keksi, pikkuleipä, suklaakuorrutettu|494|7.3|50.2|29|k5 a13 p5 A25
32986|Keksi, pikkuleipä, tumma suklaakuorrute päällä|485|4.9|51.7|28.1|k5 a13 p5 A25
32987|Keksi, vohvelikeksi, favorini, lidl, keskiarvo|554|5.6|53.8|35.1|k10 a20 p10 A50
32988|Porkkana-riisipiirakka, voitaikina, kevytmaito|166|4.7|16.4|8.7|k60 s35 i90 a80 p40 A130
32989|Porkkana-riisipiirakka, voitaikina, rasvaton maito|163|4.7|16.5|8.3|k60 s35 i90 a80 p40 A130
32990|Porkkana-riisipiirakka, voitaikina, täysmaito|170|4.7|16.4|9.2|k60 s35 i90 a80 p40 A130
32991|Keksi, marie-keksi|427|8.3|72|11.6|k5 a10 p5 A25
32992|Keksi, digestive välipalakeksi, kaura- ja grahamjauhoa|477|7|59.6|22.5|k15 a30 p15 A75
32993|Keksi, brownie, teollinen|506|5.3|59.9|26.8|k19 a40 p20 A100
32994|Viineri, vaniljakiisseli, kevytmaito, gluteeniton, vehnätärkkelys|320|4.5|42.8|14.2|k80 s40 i105 a55 p35 A105
32995|Jauheliha-riisipata, sika-nauta, paprika, herne|115|5.4|11.9|4.8|a300 p250 A350
32996|Makaronilaatikko, makkara-makaronilaatikko, lenkkimakkara, kevytmaito|138|7.4|9.5|7.7|a300 p250 A350
32997|Keksi, täytekeksipatukka, amanie, lidl|518|8.4|56.5|28.3|k35 v35 a35 p17.5 A70
32998|Keksi, kaurakeksi, kananmunaa, lidl|476|5.3|61.4|22.6|v10 a20 p10 A50
32999|Keksi, täytekeksi, suklainen, marenkia, catago chocobit, lidl|519|9|58|27|v27 a27 p13.5 A80
33000|Keksi, suklainen, catago medaillon cappuccino, lidl|551|5.9|57|33|v25 a25 p12.5 A75
33001|Muro, hunajamuro, maissi, honey balls, lidl|386|3.8|86|2|a30 p25 A35
33002|Muro, viljatyyny, nougat pillows, lidl|461|6.5|68|17.2|d15 a30 r3 p25 A35
33003|Muro, suklaamuro, choco moons, lidl|394|8.3|76|4.3|d13 a30 p25 A35
33005|Muro, suklaamuro, flakers choco, lidl|386|8.2|80|2.1|d13 a30 p25 A35
33006|Muro, vehnähiutale, bran flakes, lidl|359|10|67|2|a30 p25 A35
33009|Marjapiirakka, muropohja ja taikinakansi|364|5.4|44.8|17.5|k90 s50 i130 a120 p80 A160
33010|Muro, vehnähiutale, fruit & fibre, lidl|395|7.3|74|5.2|a30 p25 A35
33011|Muro, vehnähiutale, pähkinä, manteli, nut flakers, lidl|421|11|61.1|12.1|a30 p25 A35
33012|Muro, maissihiutale, caramel flakes, lidl|414|5.6|83.5|5.8|d13 a30 p25 A35
33013|Muro, maissihiutale, apple flakes, lidl|387|5.3|87.8|0.8|d13 a30 p25 A35
33014|Pizza, special kinkku-bolognese, saarioinen|234|9.3|26.3|9.7|v220 a220 p75 A350
33015|Risotto, kinkkurisotto, jambalaya (kinkku, katkarapu, oliivi)|153|13.5|6.2|8.2|a350 p300 A400
33016|Hapankaalikeitto, keskirasvainen sianliha|57|2.5|2.6|3.8|d100 a350 r15 p200 A400
33017|Hirssivelli, kevytmaito, suolaa|65|3.8|8.1|1.8|d100 a250 r15 t5 p150 A350
33020|Maustekastike, sweet chili sauce, makea chilikastike|190|0.6|45.4|0.1|v400 d100 a20 r15 t5 p10 A50
33021|Maustetahna, currytahna, mieto, tikka masala|189|3.6|9.7|15.1|v400 d100 a15 r15 t5 p5 A30
33022|Maustetahna, inkivääritahna|118|1.5|13.8|5.6|v400 d100 a15 r15 t5 p5 A30
33023|Inkivääri, juurakko, raaka|82|1.8|15.8|0.8|k180 a2 p1 A3
33024|Inkivääri, säilötty|31|0.6|6.3|0.2|k5 s2 i10 a5 p2 A15
33026|Soijarouhe, vaalea tai tumma, keitetty, suolaton|128|18.8|8|0.9|a100 p40 A200
33027|Lihapulla, lihapyörykkä, kartanon, lidl|206|15.2|10.4|11.4|k15 a120 p90 A150
33028|Lihapulla, lihapyörykkä, enebacken, lidl|242|13|4|19|k15 a120 p90 A150
33029|Perunalaatikko, liha-perunasoselaatikko, kartanon, lidl, valmisateria|131|5.5|12.6|6.2|v350 a300 p250 A350
33030|Makaronilaatikko, liha-makaronilaatikko, kartanon, lidl, valmisateria|143|7.1|18|4.5|v400 a300 p250 A350
33031|Maksalaatikko, kartanon, lidl, valmisateria|144|5.7|24.1|2.4|v400 a300 p250 A350
33032|Veriohukainen, atria/kartanon, lidl|174|12|18|5.3|v20 a150 p100 A200
33033|Pinaattiohukainen, kartanon, lidl|203|6|30|6.1|k15 a150 p100 A200
33034|Hampurilainen, valmishampurilainen, pihvi ja sämpylä, mcennedy, lidl|295|10.1|29.8|14.7|v110 a110 p55 A220
33035|Hampurilainen, valmishampurilainen, juustohampurilainen, mcennedy, lidl|310|13|25.6|16.4|v150 a150 p75 A300
33036|Papupihvi/pyörykkä|238|11.7|26.7|7|k100 a150 p100 A225
33038|Sharon, kaki, persimon|73|0.6|16|0.2|k240 s200 i320 a240 p100 A350
33040|Naudanliha, keitetty, suolaton|159|29.8|0|4.3|a120 p100 A150
33042|Jogurtti, maustamaton, a+, rasvaa 4 %, laktoositon, d-vit 1 ug|67|3|4.8|3.9|d100 a200 r15 t5 p150 A250
33043|Sieni-kaalikääryle|81|2|8.8|3.7|k115 a225 p110 A330
33044|Sienipihvi/pyörykkä, lihaton|120|3.8|11.2|6.1|a150 p100 A200
33045|Maksakastike, maksastroganoff|142|11.1|5.1|8.4|d100 a200 r15 p150 A250
33046|Maksapasteija, maksapatee|217|12.1|10.7|13.6|k40 s20 i80 a30 p15 A60
33047|Ruoanvalmistuskerma, kasvirasvakerma, rasvaa 13 %, vl|135|1.5|3.3|13|d100 a50 r15 t5 p25 A100
33048|Ruoanvalmistuskerma, kasvirasvakerma, rasvaa 7 %|82|1.3|3.6|7|d100 a50 r15 t5 p25 A100
33049|Ruoanvalmistuskerma, kasvirasvakerma, rasvaa 4 %|56|1.2|3.8|4|d100 a50 r15 t5 p25 A100
33050|Vanukas, riisi-marjavanukas, kotitekoinen|106|4.8|15.6|2.5|d100 a150 r15 t5 p100 A200
33055|Uuniperuna, kalatäyte, savusilakka, ranskankerma|91|4.8|10.5|2.9|k550 a200 p120 A300
33056|Uuniperuna, kinkkutäyte, tuorejuusto|92|3.3|11.1|3.3|k550 a200 p120 A300
33057|Uuniperuna, savukinkkutäyte, tuorejuusto, sieni|94|3.3|11.2|3.6|k550 a200 p120 A300
33059|Sekaleipä, viljaisat perheviipaleet, oululainen|246|8.1|46.1|2.1|v33 a30 p20 A40
33060|Papaija, kuivattu|270|4|57.6|0.9|a40 p20 A60
33061|Broilerifilee, keitetty, suolaton|143|24.7|0|4.8|a160 p120 A200
33062|Kana, keitetty, suolaton|219|23.6|0|14|a150 p100 A300
33063|Risotto, broileri-kasvisrisotto|140|7.4|20.7|2.7|a350 p300 A400
33064|Pilahviriisi, lihaliemessä|206|3.4|32.2|6.8|d80 a110 r12 p70 A150
33065|Mango, kuivattu|335|1.5|76.4|0.8|a40 p20 A60
33066|Vehnätortilla, burrito, wrap, tonnikalatäyte|179|9.9|16.8|7.7|k150 a170 p100 A300
33067|Erikoishedelmä, eksoottinen, keskiarvo, mango/papaija, kuivattu|302|2.8|67|0.9|a40 p20 A60
33068|Lihahyytelö, kotitekoinen|80|12|0.5|3.3|a80 p25 A105
33069|Popcorn|496|9|47.2|28.1|k0.1 d3 a50 r0.5 p20 A100
33070|Viikuna, kuivattu|256|3.3|53.2|0.9|a40 p20 A60
33072|Jauhelihakeitto, saarioinen, valmisateria|39|2.3|4.7|0.9|v300 a300 p200 A400
33073|Katkarapukeitto, saarioinen, valmisateria|80|2.2|5|5.7|v300 a300 p200 A400
33074|Porkkanasosekeitto, saarioinen, valmisateria|46|0.6|4.1|2.8|v300 a300 p200 A400
33075|Savuporo-juustokeitto, saarioinen, valmisateria|104|4.7|5.6|6.9|v300 a300 p200 A400
33077|Ananas, kuivattu|308|2.8|67.9|0.6|a40 p20 A60
33079|Broilerpasta, saarioinen, valmisateria|131|5|10.7|7.4|v300 a300 p240 A390
33080|Lasagne, kasvislasagne, saarioinen, valmisateria|123|3.4|12.6|6.4|v300 a300 p220 A350
33083|Lasagne, saarioinen, valmisateria|143|6.2|10.6|8.1|v300 a300 p220 A350
33084|Spagetti ja jauhelihakastike, saarioinen, valmisateria|114|4.6|12.5|4.8|v350 a350 p280 A460
33085|Tonnikalapasta, saarioinen, valmisateria|138|4.3|10.9|8.4|v300 a300 p240 A390
33086|Perunalaatikko, jauhelihakiusaus, saarioinen, valmisateria|139|4.8|11.3|8|v300 a300 p250 A350
33088|Härkäruukku, saarioinen, valmisateria|130|5.3|11.7|6.7|v300 a300 p240 A390
33089|Kermainen kanaruukku, saarioinen, valmisateria|141|7.6|8.8|8.1|v300 a300 p240 A390
33090|Kinkku-pekoniruukku, saarioinen, valmisateria|160|5.8|9.9|10.5|v300 a300 p240 A390
33091|Avokadoöljy|884|0|0|100|d90 a25 r13.5 t4.5 p10 A40
33092|Kaalipihvi, kaalipyörykkä, ei lihaa|96|3.5|4.5|6.6|a150 p100 A225
33093|Makaronilaatikko, sieni-makaronilaatikko, kevytmaito|96|5.2|8.8|4.2|a300 p250 A350
33094|Kinkkukastike, tomaattinen|55|6.9|0.9|2.6|d100 a200 r15 p150 A250
33095|Pähkinä, pekaanipähkinä|710|9.2|4.4|72|a50 r10 p20 A100
33096|Kinkkukastike, ruskea kastike|87|7.7|2.8|5|d100 a200 r15 p150 A250
33097|Grillimakkara, bratwursti|287|12.7|0|26.6|k60 s20 i100 a75 p20 A200
33098|Sekaleipä, tumma lounassämpylä, vaasan|295|9.5|51.5|4.4|v40 a30 p20 A40
33100|Vaalea leipä, vaalea lounassämpylä, vaasan|313|9.6|59.2|3.2|v40 a30 p20 A40
33101|Makaroni, keitetty, suolaa, öljyä|101|3|19.6|0.8|d65 a175 r11 p135 A200
33102|Pähkinä, hunajapaahdettu maapähkinä|584|24.5|15.7|45.8|k1 d60 a50 r9 t3 p20 A100
33103|Jogurtti, maustettu, valio olo, rasvaa 2,7 %, eila, d-vit 1 ug, probiootteja|103|3.5|14|2.7|d100 a125 r15 t5 p100 A250
33105|Suolarinkeli, kova|381|10.3|76.8|2.6|k2 a30 p15 A50
33106|Jogurtti, intialainen jogurttijuoma, mangolassi|55|3.2|7.6|1.1|k100 d100 a200 r15 t5 p150 A250
33107|Pyttipannu, juurespyttipannu, ei perunaa|58|1.3|6.1|2.5|d80 a230 p120 A300
33108|Suolarinkeli, pehmeä|339|8.2|67.7|3.1|k115 s62 i143 a115 p62 A143
33109|Perunapaistos, intialainen, bombay-perunat|79|1.3|8.5|4|d100 a180 p120 A240
33111|Maito, täysmaito, rasvaa 3 %, laktoositon maitojuoma, d-vitamiinia 1 ug|53|3.2|3.1|3|d100 a200 r15 t5 p150 A400
33112|Pestokastike, punainen pesto, ei parmesania, vegaaninen|502|5.3|6.5|50.7|d100 a30 r15 p15 A60
33113|Mehu, mehujuoma, mehukatti pillijuoma, täydennetty|42|0.1|10|0|d100 a200 r15 t5 p150 A300
33114|Suolatikku|354|10.7|65.3|4.3|a30 p15 A60
33116|Juusto, salaattijuusto, rasvaa 2-5 %, lehmänmaito, suolaliemessä|115|16.2|4|3.6|d60 a40 p20 A60
33117|Piimä, rasvaton, valio plus, vl, d-vit 2 ug|39|4.5|4.7|0.1|a200 r15 t5 p150 A400
33118|Juusto, salaattijuusto, rasvaa 6-8 %, lehmänmaito, suolaliemessä|144|16.1|3.8|7.1|d60 a40 p20 A60
33119|Juusto, salaattijuusto, rasvaa 9-11 %, lehmänmaito, suolaliemessä|169|16|3.7|10.1|d60 a40 p20 A60
33120|Juusto, salaattijuusto, rasvaa 22 %, lehmänmaito, öljyssä|263|13.3|1.6|22.1|d60 a40 p20 A60
33121|Hampunsiemen, kokonainen|489|24.8|5.4|35.5|d65 a15 r10 t3 p5 A30
33122|Soijajuoma, alpro maustamaton, kalsiumia ja vitamiineja|34|3|0.9|1.8|d100 a200 r15 p150 A400
33123|Broilerimureke, saarioinen, horeca|169|16.4|8.6|7.4|a120 p100 A150
33124|Soijajuoma, rainbow, kalsiumia ja vitamiineja|45|3.2|3.2|1.8|d100 a200 r15 p150 A400
33125|Soijajuoma, pirkka luomu maustamaton, kalsiumia|37|3.2|0.9|2|d100 a200 r15 p150 A400
33126|Jauheliha-punajuurivuoka, sika-nauta, hoerca, saarioinen|157|7.3|14.7|7.2|d100 a300 r15 p250 A350
33128|Pähkinä, chilipähkinä|486|14.7|38.2|29.6|k1 d60 a50 r9 t3 p20 A100
33129|Jogurtti, lohkeava luonnonjogurtti, rasvaa 5,5 %, laktoositon|83|3.8|4.5|5.5|v150 d100 a150 r15 t5 p100 A200
33130|Pähkinä, cashewpähkinä, suolattu|574|20|18.8|46.4|d60 a50 r9 t3 p20 A100
33131|Pähkinä, pistaasipähkinä, suolattu|581|21.4|16.7|46|k1 d60 a50 r9 t3 p20 A100
33132|Soijajuoma, gogreen maustamaton, kalsiumia|40|4|1.1|1.9|d100 a200 r15 p150 A400
33133|Soijajuoma, gogreen original, kalsiumia|41|3|2.4|1.9|d100 a200 r15 p150 A400
33134|Soijajuoma, pirkka luomu suklaanmakuinen, kalsiumia|64|3.1|8|1.7|d100 a200 r15 p150 A400
33135|Soijajuoma, rainbow luomu|44|4.1|1.2|2.4|d100 a200 r15 p150 A400
33136|Soijajuoma, nordic, kalsiumia ja d-vitamiinia|41|3.1|2.2|1.9|d100 a200 r15 p150 A400
33137|Soijajuoma, alpro kevyt suklaajuoma, kalsiumia ja vitamiineja|46|2.3|5.7|1.2|v250 d100 a200 r15 p150 A400
33138|Soijajuoma, alpro suklaa, kalsiumia ja vitamiineja|71|3.3|9.5|1.8|d100 a200 r15 p150 A400
33139|Soijajuoma, soywell soya drink, lidl, kalsiumia ja vitamiineja|46|3.2|3.4|1.8|d100 a200 r15 p150 A400
33140|Muro, riisi-vehnähiutale jogurtti, kellogg's all-bran yoghurty, vitaminoitu|371|10.6|65.3|4.3|d13 a30 p25 A35
33142|Jogurtti, maustettu, rasvaton, laktoositon, d-vit 1 ug|64|2.7|12.7|0.1|d100 a200 r15 t5 p150 A250
33143|Kasvis, friteerattu, uppopaistettu|195|3.9|14.3|13.2|k20 a125 p100 A150
33144|Hedelmä, friteerattu, uppopaistettu|181|3.2|16.8|10.8|a120 p80 A160
33145|Muro, vehnähiutale, kellogg's all-bran regular, vitaminoitu|351|8.3|67.5|1.6|d13 a30 p25 A35
33147|Rahka, maustettu, danonino, rasvaa 2,9 %, d-vitamiinia 1,25 ug|111|6.5|13.7|2.9|v90 d100 a90 r15 p50 A180
33148|Muro, vehnälese paahdettu, kellogg's all-bran plus|328|14.2|48.2|3.4|d13 a30 p25 A35
33149|Liha, friteerattu, keskiarvo|290|17|13.6|18.6|k20 a125 p100 A150
33150|Jogurtti, maustettu, lohkeava, rasvaa 4,6 %, laktoositon|99|3.2|11|4.6|v150 d100 a150 r15 t5 p100 A200
33151|Merisuola, jodioimaton|0|0|0|0|d125 a2 r20 t6.5 p1 A3
33152|Muro, riisimuro, sokerihuurrettu, kellogg's frost rice krispies, vitaminoitu|378|4.7|86.4|0.8|d15 a30 r3 p25 A35
33154|Kala, tuoresuolattu|100|17.5|1.4|2.7|k15 a60 p30 A90
33155|Muro, riisi-vehnähiutale, suklaa-mansikka, kellogg's special k, choco-strawberry|371|10.9|71.9|3.3|d13 a30 p25 A35
33158|Välipalapatukka, suklaa-muropatukka, kellogg´s special k chocolate, täydennetty|391|7.7|72.6|6.7|k30 a60 p30 A120
33159|Välipalapatukka, muropatukka, kellogg´s rice krispies cereal & milk, täydennetty|434|8.4|70.2|12.9|k30 a60 p30 A120
33160|Kaurajuoma, elovena välipalajuoma aurinkoinen, 2,9 % rasvaa|90|1|13.9|2.8|v250 d100 a250 r15 t5 p200 A300
33161|Kaurajuoma, elovena välipalajuoma metsämarja, 0,5% rasvaa|58|1.2|10|0.5|v250 d100 a250 r15 t5 p200 A300
33162|Jogurtti, maustamaton, rasvaa 2,5 %|54|3|4.8|2.5|d100 a200 r15 t5 p150 A250
33163|Kaurajuoma, elovena välipalajuoma hedelmäinen, 0,5% rasvaa|63|1.1|12|0.4|v200 d100 a200 r15 t5 p150 A300
33164|Maito, täysmaito, vl, ei lisätty d-vitamiinia|63|3|4.8|3.5|d100 a200 r15 t5 p150 A400
33167|Kiisseli, mehukeitto, karviais-boysenmarjakeitto+kuitu, sokeriton, valio|15|0.2|2.8|0|d100 a150 r15 t5 p100 A200
33168|Juusto, polar 10 % rasvaa, valio|204|29.1|0|10.1|k8 s4 i12 a8 p4 A15
33169|Kaurajuoma, nalle vaniljakaurajuoma, lisätty kalsiumia ja d-vitamiinia|45|0.8|8.3|0.8|d100 a200 r15 t5 p150 A400
33170|Pangasius, haimonni, filee, tuontikala|63|13.1|0|1.1|a160 p100 A215
33171|Hoki, hokikala, tuontikala|72|16.6|0|0.5|a160 p100 A215
33173|Perunasose, kevytmaito, laktoositon|84|2.1|12.6|2.4|d85 a200 r12 p125 A300
33174|Jauheliha, sika-nauta, kevyt, vähärasvainen, rasvaa 10 %|154|18.8|0|8.7|a140 p80 A230
33175|Jauheliha, kevyt, sika-nauta, paistettu|203|23.6|0|12.1|d75 a100 p60 A170
33176|Perunasose, kevytmaito, vl|86|2.1|13|2.4|d85 a200 r12 p125 A300
33178|Rasvaseos 60%|539|0.5|0.5|60|d95 a6 r14 t4.5 p3 A10
33179|Rahka, maitorahka, maustamaton, rasvaa 0,3 %, laktoositon|64|9.8|4.2|0.4|d100 a200 r15 t5 p125 A250
33181|Kalapuikko, kuitupitoiset kalapuikot, findus, uunissa|197|12.8|15.2|9.2|v25 s25 a125 p70 A175
33182|Juurekset, uunissa, uunijuurekset|45|0.9|7.6|0.3|a150 p100 A200
33183|Perunasose, vesi, ruoanvalmistusrasva|77|1.5|12.1|2.1|d85 a200 r12 p125 A300
33185|Tomaatti-mozzarellapasta, atria, valmisateria|108|4.2|17.8|1.8|v300 a300 p240 A390
33189|Rahka, maustettu, rasvaa 7 %, makea, laktoositon|161|7.1|16.4|7.1|v200 d100 a200 r15 p125 A250
33194|Lihapullat ja muusi, atria, valmisateria|132|6.2|11.1|6.8|v300 a300 p240 A390
33197|Jogurtti, maustettu, rasvaton, vl, d-vit 0,5 ug, osittain keinotek. makeutettu|41|3.5|6.1|0.1|d100 a200 r15 t5 p150 A250
33198|Jogurtti, maustettu, rasvaton, keinotekoisesti makeutettu|42|3.5|6.3|0.1|d100 a200 r15 t5 p150 A250
33200|Viili, maustettu, rasvaa 1 %, laktoositon|80|3.2|14.1|1|d100 a200 r15 t5 p150 A250
33201|Viili, maustamaton, rasvaa 1 %, laktoositon|41|3.1|4.6|1|d100 a200 r15 t5 p150 A250
33203|Kaalikääryle, atria|130|3.6|17.9|4.3|v87.5 a175 p87.5 A350
33204|Kaali, valkokaali, keitetty, suolaton|32|1.4|4.7|0.2|d50 a80 r10 p40 A200
33205|Ohukainen, atria|213|6.3|37.1|4.7|k40 s18 i70 a110 p75 A300
33207|Tomaattisalsa, teollinen|37|1.2|6.4|0.3|d100 a45 r15 p15 A100
33208|Kylmä kastike, avokadokastike, guacamole, teollinen|89|1.4|6.8|5.9|a50 p30 A80
33211|Tilapia, tuontikala|97|20.1|0|1.7|a160 p100 A215
33212|Sekaleipä, junttakakko, junttasämpylät, ullan pakari|250|9|47.7|1.4|k50 s30 i70 a30 p20 A40
33214|Sekaleipä, ohraleipä, ohraska, ullan pakari|221|8.2|44.1|1.3|k20 a30 p20 A40
33215|Sekaleipä, kauraleipä, kaurajuntta, ullan pakari|231|8.9|45.7|2.1|k30 v30 a30 p20 A40
33216|Sekaleipä, aurinkosämpylät, ullan pakari|243|9.8|40.7|3.6|k30 v30 a30 p20 A40
33217|Ruisleipä, ruiskakko, ruissämpylät, ullan pakari|215|8.3|39.1|1.4|k25 a35 p20 A50
33219|Sekaleipä, 3-viljan leipä, pirjon pakari|269|8.8|48|3.2|k30 v30 a30 p20 A40
33220|Ruisleipä, perunainen, ruisiisakki, pirjon pakari|254|7.8|47.7|1.4|k30 a35 p20 A50
33221|Jogurtti, maustettu, rasvaa 1 %, laktoositon|77|4.3|12.3|0.9|d100 a200 r15 t5 p150 A250
33222|Jauhelihapihvi, pannupihvi, horeca, findus|236|14|6.7|17|v100 a120 p60 A180
33225|Jauhelihapihvi, lindströminpihvi, horeca, findus|218|12|5.7|16.2|v55 a120 p60 A180
33226|Jogurtti, maustettu, rasvaton, vl, a-, e- ja d-vitamiineja, kuitua|61|4.1|9.9|0.1|d100 a200 r15 t5 p150 A250
33251|Tilapia, uunissa|130|26.1|0|2.6|a160 p100 A215
33263|Ruissipsi|323|9.9|59.4|2|k4 a50 p20 A100
33264|Viili, kerrosviili, rasvaa 1 %, laktoositon, osittain keinotekoisesti makeutettu|51|2.7|7.2|1.1|d100 a180 r15 t5 p150 A200
33265|Pähkinä, cashewpähkinä, suklaakuorrutus|560|15.8|31.9|40.7|k3 a50 p20 A100
33266|Pähkinä, cashewpähkinä, jogurttikuorrutus|565|17.9|28.2|42.3|k3 a50 p20 A100
33267|Banaanilastu, kuivattu banaani, jogurttikuorrutus|532|7.9|50.9|32.7|k3 a50 p20 A100
33268|Ananas, kuivattu, jogurttikuorrutus|418|8.3|55.3|17|k3 a50 p20 A100
33269|Omenalastu|323|1|68|0.8|d25 a30 p10 A60
33271|Pasta carbonara, hk via, valmisateria|175|5.9|18.6|8.2|v320 a320 p260 A420
33272|Välipalapatukka, suklaa-muropatukka, kellogg´s coco pops rocks, täydennetty|434|8.7|69.3|12.8|k30 a60 p30 A120
33273|Pizza, kanapizza, atria|236|12.4|27.1|8.2|v200 a200 p100 A400
33274|Pizza, kolmen juuston pizza, atria|218|8.8|27.1|8.2|v200 a200 p100 A400
33276|Broilerfileet ja kermassa haudutetut kasvikset, kokkikartano, valmisateria|168|11.1|3.9|11.7|v350 a350 p280 A460
33278|Kalakeitto, täyteläinen lohikeitto, kokkikartano snellman, valmisateria|101|4.3|6.2|6.4|v300 d100 a300 r15 t5 p200 A400
33279|Tomaattikeitto, tomaatti-vuohenjuustokeitto, kokkikartano snellman, valmisateria|66|2.7|4|4|v300 d100 a300 p200 A400
33280|Jogurtti, maustettu, rasvaa 2 %, laktoositon, d-vit 1 ug|82|3.5|12.1|2|d100 a200 r15 t5 p150 A250
33281|Wieninleike ja muusi, kokkikartano snellman, valmisateria|159|7.2|11|9.5|v530 a400 p350 A450
33282|Paprika, keitetty, suolaton|34|1.1|5.1|0.5|d50 a60 p40 A100
33284|Jogurtti, maustamaton, rasvaton, laktoositon, d-vit 1 ug|40|4.5|5|0.1|d100 a200 r15 t5 p150 A250
33295|Jogurtti, maustamaton, a+, rasvaton, vl, d-vit 1 ug|39|4.3|4.9|0.1|d100 a200 r15 t5 p150 A250
33298|Jogurtti, luonnonjogurtti ja marjamysli, a+, rasvaa 3,5 %, vl, d-vit 0,9 ug|89|3.6|10.3|3.5|v200 d100 a200 r15 t5 p150 A250
33304|Urheilujuomatiiviste, hiilihydraattijuoma, dexal heavy, laimennettu|57|0|14|0|d100 a300 r15 t5 p170 A500
33305|Urheilujuomatiiviste, hiilihydraattijuoma, dexal light, laimennettu|12|0|3|0|d100 a300 r15 t5 p170 A500
33307|Punainen currybroileri jasmiiniriisillä, kitchen joy thai-cube, valmisateria|144|6.5|21.6|3.1|v350 d100 a350 p280 A460
33308|Hoki, hokikala, uunissa|85|19.6|0|0.6|a160 p100 A215
33309|Pangasius, haimonni, filee, uunissa|75|15.4|0|1.3|a160 p100 A215
33310|Pangasius, haimonni, filee, paistettu|115|14.4|0|6.4|a160 p100 A215
33311|Hoki, hokikala, paistettu|124|18.2|0|5.7|a160 p100 A215
33312|Tilapia, paistettu|151|22|0|7|a160 p100 A215
33313|Panang currybroileri jasmiiniriisillä, kitchen joy thai-cube, valmisateria|148|7|21.8|3.4|v350 d100 a350 p280 A460
33315|Hapanimeläbroileri jasmiiniriisillä, kitchen joy thai-cube, valmisateria|152|6|25.3|2.6|v350 d100 a350 p280 A460
33316|Pangasius, leivitetty, paistettu|157|13.7|8.2|7.7|a160 p100 A215
33317|Urheilujuomatiiviste, hiilihydraattijuoma, dexal light|239|0|58.9|0|d100 a17 r15 t5 p10 A28
33318|Kala-riisilaatikko, vaalea tuontikala, ruokakermaa|140|8.2|4.7|9.8|a300 p200 A400
33319|Tuontikala, vaalea, pangasius/tilapia/hoki, keskiarvo|77|16.6|0|1.1|a160 p100 A215
33320|Tuontikala, vaalea, pangasius/tilapia/hoki, keskiarvo, keitetty, ei suolaa|88|18.9|0|1.3|a160 p100 A215
33321|Kala-kasviskeitto, vaalea tuontikala, vesi|56|5.8|0.9|3.1|d100 a350 r15 t5 p200 A400
33323|Urheilujuomatiiviste, hiilihydraattijuoma, dexal heavy|168|0|41.3|0|d100 a60 r15 t5 p30 A100
33324|Tikka masala broileria jasmiiniriisillä, kitchen joy thai-cube, valmisateria|138|6.7|20|3.2|v350 d100 a350 p280 A460
33329|Punaista kasviscurrya jasmiiniriisillä, kitchen joy thai-cube, valmisateria|131|2.2|22.2|3.3|v350 d100 a350 p280 A460
33332|Kala-juurespata, vaalea tuontikala|58|5.5|5.9|1|d100 a300 r15 p200 A400
33333|Teriyaki-kanaa riisillä chilikastikkeessa, kitchen joy thai-cube, valmisateria|166|6.6|26.2|3.5|v350 d100 a350 p280 A460
33334|Urheilujuoma, proteiinijuoma, pro fx zero carb|24|6|0|0|d100 a300 r15 t5 p170 A500
33337|Tuontikala, vaalea, pangasius/tilapia/hoki, keskiarvo, uunissa, ei suolaa|91|19.6|0|1.3|a160 p100 A215
33338|Urheilujuoma, hiilihydraattijuoma, leader carbo energy|40|0|10|0|d100 a300 r15 t5 p170 A500
33339|Broilerifilee, hunajamarinadi, raaka|122|15.7|1.8|5.7|k150 a200 p150 A250
33342|Rahka, maustettu, rasvaa 4,5 %, valio rahkavaahto, laktoositon|141|5.3|18.4|4.8|v100 d100 a100 r15 p50 A200
33343|Urheilujuoma, proteiinijuoma, leader protein 40|32|8|0|0|d100 a300 r15 t5 p170 A500
33345|Pulla, laskiaispulla, hillo ja mantelimassa|310|7.5|46.5|9.8|k80 a100 p50 A150
33346|Pulla, keskirasvainen, kevytmaito|310|8.1|49.4|8.2|k50 s35 i75 a55 p35 A105
33353|Makkaraperunat, kaikilla mausteilla, grilliruoka|268|5.2|19.9|18.5|d55 a350 p200 A450
33355|Makkaraperunat, ilman mausteita, grilliruoka|318|6.6|22.3|22.5|d55 a250 p150 A350
33357|Kahvi, murukahvi, pikakahvi, valmistamaton|72|12.2|4.5|0.5|a10 p5 A20
33360|Urheilujuoma, proteiini-hiilihydraattijuoma, pro fx recovery|56|6|7.7|0|d100 a300 r15 t5 p170 A500
33363|Broilerifilee, marinoitu, paistettu öljyssä|234|18.6|2.2|16.9|a160 p120 A200
33364|Broilerifilee, marinoitu, uunissa|157|20.1|2.4|7.3|a160 p120 A200
33365|Broilerifileesuikale, marinoitu, paistettu|224|18.6|2.2|15.8|d60 a160 p120 A200
33367|Urheilujuoma, proteiini-hiilihydraattijuoma, leader recovery|62|8|7.2|0|d100 a300 r15 t5 p170 A500
33368|Kebab ranskalaisilla, grilliruoka|271|7.3|22.2|16.7|a350 p200 A450
33370|Kebabliha, lihapitoisuus 75 %|236|18.7|2.9|16.5|a120 p100 A150
33371|Kebab riisillä, grilliruoka|175|6.5|17.7|8.4|a350 p200 A450
33372|Urheilujuoma, proteiini-hiilihydraattijuoma, tuotekeskiarvo|59|7|7.5|0|d100 a300 r15 t5 p170 A500
33374|Kebab iskender, grilliruoka|182|9.1|17.5|8|a350 p200 A450
33375|Urheilujuoma, hiilihydraattijuoma, tuotekeskiarvo|28|0|6.9|0|d100 a300 r15 t5 p170 A500
33376|Urheilujuoma, proteiinijuoma, tuotekeskiarvo|28|7|0|0|d100 a300 r15 t5 p170 A500
33377|Nakkisämpylä, hot dog, kaikilla mausteilla, grilliruoka|194|7.6|23.4|8.3|a170 p100 A250
33378|Nakkisämpylä, hot dog, ilman mausteita, grilliruoka|233|10|25.4|11.2|a120 p60 A180
33380|Porilainen, kaikilla mausteilla, grilliruoka|224|6.9|20.3|13.3|a220 p150 A300
33382|Lohi, lämminsavustettu|250|21.5|0|18.4|k15 s10 i20 a100 p75 A150
33383|Lihapiirakka, nakkilihapiirakka kaikilla mausteilla, grilliruoka|233|8.2|22.3|12.1|k120 s90 i150 a190 p130 A350
33384|Porilainen, ilman mausteita, grilliruoka|263|9.4|24.8|14.9|a150 p100 A200
33385|Lihapiirakka, nakkilihapiirakka ilman mausteita, grilliruoka|270|10.1|22.6|15.2|k120 s90 i150 a145 p100 A300
33386|Misokeitto, miso shiru, sisältää tofua|28|2|2.1|1.1|d100 a350 r15 t5 p200 A400
33387|Sushi, lohi, ilman levää, nigiri|167|8.9|19.2|5.7|k35 a100 p50 A200
33389|Sushi, ravun pyrstö, ilman levää, nigiri|121|8.7|19.2|0.5|k35 a100 p50 A200
33390|Munakas, tamago, japanilainen munakas|193|9.7|12.2|11.7|d90 a60 p30 A100
33391|Sushi, munakas, tamago, nigiri|167|5.4|24.1|4.9|k35 a100 p50 A200
33392|Sushi, levärulla, tonnikala, maki|145|9.5|21.1|1.8|k27 a100 p50 A200
33394|Sushi, levärulla, kurkku, maki|103|2.1|21.6|0.2|k27 a100 p50 A200
33395|Perunasosejauhe, valmistamaton, rainbow|350|8|66|3.5|d75 a35 r11 p20 A60
33396|Perunasosejauhe, valmistamaton, pirkka/felix|359|8.2|66.3|4.3|d75 a35 r11 p20 A60
33397|Perunasosejauhe, valmistamaton, eldorado|346|7.5|67.7|2.5|d75 a35 r11 p20 A60
33398|Perunasose, vesi, perunasosejauheesta, eldorado|59|1.3|11.5|0.4|d85 a200 r12 p125 A300
33399|Perunasose, vesi, perunasosejauheesta, rainbow|60|1.4|11.2|0.6|d85 a200 r12 p125 A300
33400|Perunasose, vesi, perunasosejauheesta, pirkka/felix|61|1.4|11.3|0.7|d85 a200 r12 p125 A300
33402|Mannapuuro, vispipuuro, puolukka, pirkka/saarioinen|87|1.1|19.5|0.2|d95 a200 r13 p150 A300
33403|Ateriankorvike, proteiinipatukka, 54 % proteiinia, maxim|407|53.1|8.4|17.1|k60 v80 s30 i80 a80 p40 A120
33404|Rahka, maustettu, danio, rasvaa 3 %|112|5.9|14|3.1|v180 d100 a180 r15 p125 A250
33405|Rahka, maustettu, danio stracciatella, rasvaa 4,4 %|133|6.1|16.2|4.4|v180 d100 a180 r15 p125 A250
33406|Perunalaatikko, jauheliha-pekonikiusaus, hk, valmisateria|95|3.9|10.2|4|v300 a300 p250 A350
33408|Siika, lämminsavustettu|133|21.8|0|5|k500 a100 p75 A150
33409|Kirjolohifilee, kylmäsavustettu|190|20.4|0|12.1|k15 s10 i20 a60 p30 A90
33410|Jogurtti, maustettu, rasvaa 2 %|86|3.6|13|2|d100 a200 r15 t5 p150 A250
33414|Kirjolohifilee, lämminsavustettu|148|21.9|0|6.7|k15 s10 i20 a100 p75 A150
33415|Kala, lämminsavustettu, keskiarvo|177|21.8|0|10|a100 p75 A150
33419|Kirjolohifilee|153|16.8|0|9.6|k500 s400 i600 a160 p100 A215
33420|Lohifilee, kylmäsavustettu|181|21.5|0|10.6|k15 s10 i20 a60 p30 A90
33421|Sekaleipä, vähähiilihydraattinen, teollinen, tuotekeskiarvo|272|17.4|13.1|14.8|a30 p20 A40
33424|Makrilli, savustettu|299|18.9|0|25.1|a100 p75 A150
33428|Kahvi, kahvijuoma, murukahvi, pikakahvi, keitetty|1|0.1|0.1|0|k170 s70 i270 d100 a170 r15 t5 p110 A220
33432|Makeinen, vohvelia ja suklaata, suffeli, fazer|501|3.8|60.1|26.9|v21 a21 p10 A42
33433|Basilika, kuivattu|242|23|10.1|4|a2 r1.5 t0.5 p1 A3
33434|Vanukas, mannavanukas|138|5.2|18.2|4.5|d100 a150 r15 t5 p100 A200
33436|Ruusunmarja, kuivattu|289|14.9|35.7|0.7|a15 p5 A30
33438|Kahvi, caffe latte, makeuttamaton, rasvaton maito|25|2.2|3.5|0.1|d100 a300 r15 t5 p250 A400
33439|Kahvi, caffe latte, makeuttamaton, kevytmaito|33|2.2|3.4|1.1|d100 a300 r15 t5 p250 A400
33440|Maito, kevytmaito, keitetty|47|3.1|5|1.6|d100 a200 r15 t5 p150 A400
33441|Kahvi, cappuccino, makeuttamaton, kevytmaito|32|2.2|3.4|1.1|d100 a180 r15 t5 p150 A220
33442|Kahvi, caffe latte, makeuttamaton, soijajuoma|31|2.3|2.2|1.1|d100 a300 r15 t5 p250 A400
33447|Makeinen, vaahtokarkki, vaahtokaramelli|374|4.3|86.6|0.5|k3 s2 i7.5 d45 a80 p30 A140
33448|Kaurapuuro, kevytmaito, suolaton|92|4.6|12.2|2.4|d100 a230 r15 t5 p150 A320
33449|Juusto, tuotekeskiarvo|277|23.4|0.2|20|k8 s4 i12 a8 p4 A15
33452|Soijavälipala, hapatettu, maustamaton, rasvaa 2,3 %|50|4|2.8|2.3|d100 a200 r15 t5 p150 A250
33454|Maitokastike, juustokastike, kevytmaito, rasva-jauhosuurus, ruoanvalmistusrasva|160|6.9|9.3|10.5|d100 a100 r15 t15 p50 A150
33455|Ruskea kastike, vesi-jauhosuurus, ei rasvaa|27|0.8|5.4|0.1|d100 a100 r15 p50 A150
33456|Pinaatti|13|1.6|0.4|0.3|k2 d50 a50 p20 A100
33457|Pizza, kinkkupizza|196|12.2|18.4|7.8|k320 s200 i585 a175 p75 A350
33458|Poro-rieskarulla|155|10|13.7|6.2|k20 s15 i30 a50 p15 A100
33459|Hernekeitto, naudanpaistijauheliha|80|7.9|5.3|2.1|d100 a350 r15 p200 A400
33460|Täytetty leipä, patonki, kinkku, subway|173|9.6|24.7|3.5|k205 a205 p150 A410
33461|Kaalikeitto, porkkanaa, keskirasvainen nauta|46|4.3|2.1|2|d100 a350 r15 t5 p200 A400
33462|Täytetty leipä, patonki, tonnikala, subway|212|10.2|26.4|6.8|k233 a233 p170 A466
33464|Kaalipata, soijarouhe|55|5|6.5|0.3|d100 a300 r15 p250 A350
33465|Juusto, halloumijuusto, vuohenmaito, rasvaa 22 %|285|19.5|2.5|22.1|d60 a40 p20 A60
33466|Maito, keskiarvo, d-vitamiinia 1 ug|48|3|4.8|1.7|d100 a200 r15 t5 p150 A400
33469|Smoothie, marja/hedelmä-jogurttijuoma, jogurtti ja maito|59|2.3|9|1|d100 a200 r15 t5 p100 A300
33471|Pulla, keskirasvainen, luontaisesti gluteeniton, kotitekoinen, kevytmaito|295|4.5|49|7.8|k50 s35 i75 a55 p35 A105
33472|Smoothie, marja/hedelmäjuoma|59|0.8|11.6|0.3|d100 a200 r15 t5 p100 A300
33473|Pulla, keskirasvainen, gluteeniton, kotitekoinen, kevytmaito, vehnätärkkelys|321|4.5|58.2|7.4|k50 s35 i75 a55 p35 A105
33474|Pulla, keskirasvainen, gluteeniton, kotitekoinen, vesi, vehnätärkkelys|320|1.1|62.4|7|k50 s35 i75 a55 p35 A105
33477|Wokatut kasvikset, sipuli, paprika, kesäkurpitsa, porkkana, tomaatti, tuoreet|87|0.9|4.5|6.9|a100 p50 A150
33478|Turska, uunissa|89|20.1|0|0.9|a160 p100 A215
33479|Porokeitto|64|10.2|0.8|2.1|d100 a350 r15 p200 A400
33482|Tapas, marinoidut herkkusienet, oliiviöljy|173|1.8|0.5|18.2|k15 s5 d30 a60 p30 A90
33485|Tapas, tuorejuustotäytteinen jalapeno, oliiviöljy|163|0.8|2.2|17|k30 a60 p30 A90
33487|Kasvirasvalevite 70%, keiju laktoositon, catering, d-vit 20 ug|619|0|0|70|d95 a6 r14 t4.5 p3 A10
33488|Margariini 40%, keiju kevyt laktoositon, catering, d-vit 20 ug|354|0|0|40|d95 a6 r14 t4.5 p3 A10
33489|Margariini 60%, keiju normaalisuolainen, catering, d-vit 20 ug|534|0.3|0.5|60|d95 a6 r14 t4.5 p3 A10
33491|Savuporokeitto|49|2.4|2.3|3.2|a350 p200 A400
33492|Lihapata, lapinpaisti, poro, sika, juurekset|119|14.9|1.7|5.7|a200 p150 A250
33493|Jauhelihakastike, tomaattinen, poro, suurustamaton, ranskankermaa|116|8.5|4.3|6.6|d100 a180 r15 t5 p100 A250
33494|Paprika, punainen, säilyke|20|0.8|2.7|0.3|k10 s5 i15 a60 p30 A90
33495|Poro-juustopiirakka, muropohja|298|9.4|16.2|21.6|k115 s80 i150 a120 p80 A160
33496|Kasvirasvalevite 70%, becel gold, d-vit 20 ug|623|0.5|0.5|70|d95 a6 r14 t4.5 p3 A10
33498|Broilerinleike, leivitetty, juustotäyte, paistettu|235|23.1|11|10.8|a175 p150 A195
33499|Soijarouhe, vaalea tai tumma|335|49.2|20.9|2.4|d35 a50 r5 t1.5 p20 A100
33501|Tofu, soijavalmiste|82|8.1|1.6|4.8|d100 a150 r14 t4 p100 A300
33502|Nakki, soijanakki|230|16.4|1.7|16|k64 a150 p60 A210
33519|Makeutusaine, stevia, canderel green -jauhe|382|0|94|0|a0.5 t0.5 p0.2 A1
33520|Makeutusaine, stevia, canderel green -puriste|317|0.1|77.8|0.1|v0.1 a0.2 p0.1 A0.3
33521|Makeutusaine, stevia, canderel green -stick|366|0|90.1|0|v2 a2 p1 A3
33525|Rasvajauhe, elintarviketeollisuuden raaka-aine|729|0|26.9|70|a15 p5 A30
33531|Pulla, mustikka-vadelmapitko, pullava, oululainen, fazer|285|5.9|51|5.6|v70 a70 p35 A105
33534|Nakki, kevyt kalkkunanakki, keitetty|113|15.1|1.4|5.2|a150 p60 A210
33535|Riisipuuro, uunissa, maito, puuroriisi, suola|94|3.8|14.6|2|d100 a230 r15 t5 p150 A320
33536|Porokeitto, peruna, porkkana|50|5.8|3.5|1.2|d100 a350 r15 p200 A400
33537|Hirvenlihakeitto, peruna, porkkana|46|5.7|3.5|0.8|d100 a350 r15 p200 A400
33540|Broilerinuggetti, kananpojan paneroidut nuggetit, hk/kariniemi|272|15.7|14|17|k20 a135 p90 A200
33542|Suklaa, tumma, 80 %|570|9.2|35|40.9|k170 s100 i300 a40 p20 A80
33549|Kananmunajauhe, elintarviketeollisuuden raaka-aine|537|50.4|1.2|37|a18 p10 A55
33550|Valkuaisjauhe, elintarviketeollisuuden raaka-aine|381|89.9|3.3|0.2|a6.7 p3.3 A10
33551|Keltuaisjauhe, elintarviketeollisuuden raaka-aine|688|33.9|0.4|62.1|a20 p10 A30
33553|Maustekastike, hapanimelä, dippikastike|252|0.1|61|0|v50 d100 a20 r15 t5 p10 A50
33554|Juusto, polar täyteläinen, 28 % rasvaa, valio|379|27.9|0|30|k8 s4 i12 a8 p4 A15
33555|Juusto, polar 5 % rasvaa, valio|182|34|0|5|k8 s4 i12 a8 p4 A15
33556|Juusto, polar 15 % rasvaa, valio|259|30|0|15|k8 s4 i12 a8 p4 A15
33558|Keksi, suolakeksi, pirkka/rainbow|434|9.2|56.1|18.5|k3.5 a13 p5 A25
33559|Mansikkahillo, teollinen, sokeria 46 %|191|0.2|46|0.1|d115 a40 r17 t5.5 p17 A65
33561|Porsaannuggetti, rypsiporsasnuggetti, hk|331|16.3|16.5|22.2|k20 a135 p90 A200
33562|Kasvispyörykkä, hälsans kök, sisältää gluteenia|172|18.7|10.7|5.8|a150 p100 A225
33564|Lohifilee, uunissa|227|21.7|0|15.7|a160 p100 A215
33565|Pakastekasvissekoitus, porkkana-papu-parsakaali-kukkakaali|32|2.3|3.6|0.3|d60 a80 p50 A110
33566|Salaatti, punajuurisalaatti, felix punajuuri tuoresalaatti|175|1.4|14.6|12.1|d90 a75 p50 A100
33568|Pähkinä-hedelmä-sekoitus|489|14.1|23.5|35.5|d65 a50 r13 p20 A100
33569|Pähkinäsekoitus, suolaton|635|16.5|7.6|58.8|d65 a50 r10 p20 A100
33579|Pähkinäsekoitus, suolattu|618|16.6|8.5|56.4|d65 a50 r10 p20 A100
33583|Latva-artisokka, keitetty|54|3.9|6|0.2|k300 a300 p150 A450
33584|Piimä, ab-piimä, rasvaa 2 %, probiootteja|50|3|4.8|2|d100 a200 r15 t5 p150 A400
33585|Maissipuuro, polenta, maito, suolaa|86|4|12.9|1.7|d100 a230 r15 t5 p150 A320
33586|Jäätelö, snickers|363|5.5|35.3|21.9|k48 v48 a48 p30 A96
33587|Kala, painotettu keskiarvo|145|18.9|0|7.7|a160 p100 A215
33588|Munakas, kasvismunakas|124|9|1.1|9.2|a200 p100 A300
33589|Kala, painotettu keskiarvo, keitetty, suolaton|164|21.3|0|8.7|d65 a160 p100 A215
33590|Kala, painotettu keskiarvo, paistettu|197|20.9|0|12.6|a160 p100 A215
33592|Täytetty leipä, panini, kana, mr panini|297|11|27.9|15|v235 a250 p170 A320
33594|Välipalajuoma, mehukatti hedelmävälipala, keskiarvo|52|0.5|10.7|0.2|v90 a90 p45 A180
33596|Kaurajuoma, maustamaton, tuotekeskiarvo|45|1.2|7.2|1.1|d100 a200 r15 t5 p150 A400
33597|Soijajuoma, maustamaton, tuotekeskiarvo|39|3.1|2|1.8|d100 a200 r15 p150 A400
33598|Keksi, teollinen, tuotekeskiarvo|447|6.2|66|17|k13 a30 p15 A75
33599|Pinaattikeitto, teollinen, tuotekeskiarvo|80|2.9|7|4.4|d100 a350 r15 p200 A400
33600|Riisijuoma, maustamaton, tuotekeskiarvo|51|0.6|9.2|1.2|d100 a200 r15 p150 A400
33601|Perunasosejauhe, valmistamaton, tuotekeskiarvo|354|8|66.6|3.7|d75 a35 r11 p20 A60
33602|Perunasose, vesi, perunasosejauheesta, tuotekeskiarvo|60|1.4|11.3|0.6|d85 a200 r12 p125 A300
33603|Salaatti, italiansalaatti, majoneesikastike, teollinen, tuotekeskiarvo|152|2.8|8.5|11.7|d110 a80 r20 p20 A170
33604|Salaatti, perunasalaatti, majoneesikastike, teollinen, tuotekeskiarvo|185|1.7|11.9|14.2|d90 a80 r15 p20 A170
33605|Karjalanpiirakka, teollinen, tuotekeskiarvo|236|4.7|33.4|8.7|k60 s35 i90 a80 p40 A130
33606|Täytetty leipä, panini, kinkku-salami, mr panini|355|10.8|27.7|21.8|v235 a250 p170 A320
33608|Täytetty leipä, panini, mozzarella, mr panini|276|9.1|32|11.6|v235 a250 p170 A320
33609|Jauhelihapihvi, teollinen, tuotekeskiarvo|214|14.8|8.9|13.1|a120 p60 A180
33612|Lihapulla, teollinen, tuotekeskiarvo|214|14.3|9.6|13.1|k15 a120 p90 A150
33613|Keksi, digestive välipalakeksi, teollinen, tuotekeskiarvo|470|6.8|61.5|21.1|k15 a30 p15 A75
33615|Broileripyörykkä, teollinen, tuotekeskiarvo|215|14|11.5|12.5|a120 p90 A150
33616|Muro, suklaamuro, teollinen, tuotekeskiarvo|389|7.5|75.7|4.8|d13 a30 p25 A35
33617|Lasagne, teollinen, valmisateria, tuotekeskiarvo|126|6.5|10.9|5.7|a300 p250 A350
33619|Maksalaatikko, teollinen, tuotekeskiarvo|164|5.3|22.7|5.5|a300 p250 A350
33622|Makaronilaatikko, liha-makaronilaatikko, teollinen, tuotekeskiarvo|138|7.4|16.5|4.4|a300 p250 A350
33624|Perunalaatikko, liha-perunasoselaatikko, teollinen, tuotekeskiarvo|128|5.2|11.6|6.5|a300 p200 A400
33626|Vanukas, maitovanukas, teollinen, tuotekeskiarvo|105|3.3|16.5|2.7|a120 r15 t5 p100 A240
33629|Rahka, jälkiruoka/välipala, teollinen, tuotekeskiarvo|109|7.6|12.2|2.9|d100 a180 r15 p125 A250
33630|Mysli, muromysli, tuotekeskiarvo|427|7.5|62.6|14.6|d50 a25 r7.5 t2.5 p12 A40
33631|Jauho, jauhoseos, gluteeniton, tuotekeskiarvo|362|4|82.4|0.6|a25 p15 A35
33632|Pasta, gluteeniton, tuotekeskiarvo|344|6.8|72.4|2|d55 a70 p55 A80
33637|Keksi, gluteeniton, tuotekeskiarvo|434|3.3|66.8|16.6|a13 p5 A20
33638|Kastikejauhe, kastikeainekset, teollinen, tuotekeskiarvo|456|7.9|49.3|25.7|a15 p5 A30
33640|Kastike, kastikejauheesta, veteen, tuotekeskiarvo|84|0.9|5.8|6.5|d100 a100 r15 p50 A150
33659|Muro, maissista, teollinen, tuotekeskiarvo|388|5.5|85.1|1.9|d13 a30 p25 A35
33660|Sekaleipä, aamiaisleipä, monivilja, viipaloitu, perheleipurit|235|9.6|37.6|4.2|a30 p20 A40
33661|Ruisleipä, aamiaisleipä, ruisleipä, viipaloitu, perheleipurit|243|11.2|41.1|1.8|v28 a35 p20 A50
33663|Sekaleipä, jälkiuunikauraleipä, vaasan|289|10.3|50.6|3|k30 a30 p20 A40
33664|Sekaleipä, arkiviipaleet, viipaloitu, vaasan|261|10.2|44.9|3|k25 v30 a30 p20 A40
33665|Ruisleipä, jyvälimppu, viipaloitu täysjyväruisleipä, vaasan|247|9.5|36.8|4.6|k30 a30 p20 A40
33666|Sekaleipä, minihiilari, halkaistu auringonkukka-pellavasämpylä, vaasan|315|20.1|10.4|18.6|a30 p20 A40
33668|Karjalanpiirakka, isoäidin rukiinen pikkupiirakka, vaasan|189|5|28.8|5.4|k60 v35 s35 i90 a80 p40 A130
33669|Karjalanpiirakka, isoäidin rukiinen karjalanpiirakka, vaasan|176|3.9|27.1|5.3|k60 v65 s35 i90 a80 p40 A130
33670|Sekaleipä, minihiilari, viipaloitu pellava-auringonkukansiemenleipä, vaasan|263|15.4|15.3|12.8|a30 p20 A40
33671|Profeel proteiinijuoma, valio, d-vitamiinia 1 ug|75|8.1|8|1|v250 d100 a250 r15 t5 p170 A400
33673|Sekaleipä, oululainen vaalea reissumies, 100 % täysjyvä, fazer|280|11.2|46|3.8|k30 v35 a30 p20 A40
33674|Sekaleipä, oululainen pikkurieska, perunarieska, fazer|205|5.9|39.8|1.3|k25 v25 a30 p20 A40
33675|Piimä, kevytpiimä, 1% rasvaa, vl, d-vit 1ug|43|3.4|4.8|1|d100 a200 r15 t5 p150 A400
33677|Sekaleipä, alku jyväpala, fazer|290|11.5|32.5|10.5|k45 v40 a30 p20 A40
33678|Piimä, ab-piimä, rasvaa 2 %, d-vit 1 ug, probiootteja|50|3|4.8|2|d100 a200 r15 t5 p150 A400
33679|Piimä, ab-piimä, rasvaa 1,5 %, d-vit 1 ug, probiootteja|46|3|4.8|1.5|d100 a200 r15 t5 p150 A400
33680|Paahtoleipä, paahto juusto, fazer, vehnäjauho, vehnäkuitu|272|11.2|42.3|5.4|k20 v30 a30 p20 A40
33681|Piimä, aktiivipiimä, rasvaa 0,4 %, vl, d-vit 1 ug, probiootteja|36|3|4.9|0.4|d100 a200 r15 t5 p150 A400
33682|Piimä, kevytpiimä, 2% rasvaa, vl, d-vit 1 ug|50|3|4.8|2|d100 a200 r15 t5 p150 A400
33683|Piimä, kevytpiimä, 2% rasvaa|50|3|4.8|2|d100 a200 r15 t5 p150 A400
33685|Piimä, asidofilus-bifidus, rasvaa 1,5 %, vl, probiootteja|46|3|4.8|1.5|d100 a200 r15 t5 p150 A400
33690|Jogurtti, maustettu, jugupala, rasvaa 2,6 %, vl, -30% sokeria|89|2.7|12.1|2.6|v120 d100 a120 r15 t5 p100 A240
33694|Paahtoleipä, paahto viisi viljaa, fazer|280|10.2|44.6|5.5|k45 v25 a30 p20 A40
33695|Jogurtti, maustettu, ab, rasvaa 2,7 %, vl, probiootteja|85|2.7|12|2.7|d100 a200 r15 t5 p150 A250
33696|Jogurtti, ab-kerrosluonnonjogurtti, rasvaa 3,3 %, probiootteja|94|2.6|13.1|3.3|d100 a150 r15 t5 p100 A200
33697|Jogurtti, maustamaton, ab, rasvaa 2,5 %, probiootteja|55|3|4.8|2.5|d100 a200 r15 t5 p150 A250
33698|Jogurtti, maustamaton, ab, rasvaton, probiootteja|41|4.7|4.8|0.2|d100 a200 r15 t5 p150 A250
33699|Sekaleipä, ruisvehnäsämpylä, fazer|281|10.1|49.5|3.2|k20 v37.5 a30 p20 A40
33700|Jogurtti, maustettu, ab, rasvaton, probiootteja|43|3.5|6.6|0.1|d100 a200 r15 t5 p150 A250
33703|Jogurtti, juotava, jogurttijuoma, rasvaa 0,9%, probiootteja|75|3.2|12.8|0.9|k100 v100 d100 a100 r15 t5 p50 A200
33704|Paahtoleipä, juustopaahto, linkosuo|260|9.1|42.7|5|k30 a30 p20 A40
33708|Sekaleipä, muheva, leivon leipomo, perheleipurit|259|9.4|47.6|2.3|a30 p20 A40
33711|Karjalanpiirakka, vuoksen riisipiirakka, fazer|222|4.3|33.8|7.1|k60 v37 s35 i90 a80 p40 A130
33714|Jogurtti, maustettu, a+, rasvaa 3,2 %, laktoositon, d-vit 1 ug|85|3.1|10.6|3.2|d100 a200 r15 t5 p150 A250
33715|Muro, vehnähiutale, kellogg's all-bran apple & fig, vitaminoitu|362|10|67|2.4|d13 a30 p25 A35
33718|Muro, riisi-vehnähiutale, kellogg's all-bran crunchy bites|388|8|57.9|10.8|d13 a30 p25 A35
33720|Muro, vehnärengasmuro, honey monster sugar puffs, raisio, vitaminoitu|387|5.3|85.8|1.1|a30 p25 A35
33721|Muro, vehnärengasmuro, honey monster choco puffs, raisio, vitaminoitu|376|3.4|79|3.6|a30 p25 A35
33723|Muro, kaakaonmakuinen moniviljamuro, kellogg's coco pops rocks|415|6.4|75.4|8.7|d15 a30 p25 A35
33724|Muro, kaakaonmakuinen vehnämuro, kellogg's coco pops crunchers|388|8.1|80|2.4|d15 a30 p25 A35
33725|Jogurtti, maustettu, reducol, rasvaa 2 %, vl, kasvisteroli ja -stanoli, prob.|83|2.6|13|2.1|d100 a200 r15 t5 p150 A250
33726|Kasvirasvalevite 70%, teollinen tuotekeskiarvo|620|0.2|0.2|70|d95 a6 r14 t4.5 p3 A10
33727|Jogurtti, maustamaton, reducol, rasvaa 2,5%, vl, kasvisteroli ja -stanoli, prob.|55|3|4.8|2.5|v150 d100 a150 r15 t5 p100 A200
33728|Viili, maustamaton, rasvaa 1,5 %, laktoositon|40|3.3|3.1|1.5|d100 a200 r15 t5 p150 A250
33729|Piimä, aktiivipiimä vanilja, rasvaa 0,4 %, vl, d-vit 0,9 ug, probiootteja|43|3|6.5|0.4|d100 a200 r15 t5 p150 A400
33730|Mysli, elovena plus hedelmämysli|385|7.6|64|8.6|d40 a25 r6 t3 p12 A40
33732|Mysli, elovena plus marjamysli|357|8.8|57.7|7.7|d40 a25 r6 t3 p12 A40
33733|Mysli, kellogg's extra classic|463|8.2|56.1|21.5|d45 a25 r7 t3 p12 A40
33735|Mysli, kellogg's extra fruit|457|6.6|54.6|22|d45 a25 r7 t3 p12 A40
33736|Mysli, kellogg's extra chocolate|483|9.4|51.8|25.2|d45 a25 r7 t3 p12 A40
33739|Maito, täysmaito, rasvaa 4,4 %, ei lisätty d-vitamiinia, homogenoimaton|71|3|4.7|4.4|d100 a200 r15 t5 p150 A400
33740|Nakki, kevyt, paistettu ilman rasvaa|189|13.9|6.1|10.8|a150 p60 A210
33756|Sekaleipä, kauraleipä, 100 % kaura, vaasan|244|8.9|37|4.3|k30 v32 a30 p20 A40
33757|Täysmehu, appelsiinitäysmehu, c-vitamiinia 60 mg|46|0.6|10|0.1|d100 a200 r15 t5 p150 A300
33758|Kokolihaleikkele, kinkkuleikkele, vähärasvainen, rasvaa 2 %|108|22|0.1|2|k12 s8 i15 a12 p4 A20
33760|Jogurtti, maustettu, a+ vilja, rasvaa 2 %, vl, d-vit 1 ug|90|2.7|12.8|2|d100 a200 r15 t5 p150 A250
33783|Sekaleipä, kauratyynyt, halkaistu, vaasan|272|9.7|43|5.2|k30 v30 a30 p20 A40
33790|Maito, kevytmaito, laktoositon maitojuoma, valio eila, d-vitamiinia 2 ug|39|3.3|2.8|1.5|d100 a200 r15 t5 p150 A400
33791|Maito, rasvaton, laktoositon maitojuoma, valio eila, d-vitamiinia 2 ug|28|3.3|3.1|0.1|a200 r15 t5 p150 A400
33792|Maito, täysmaito, rasvaa 3 %, laktoositon maitojuoma, eila, d-vitamiinia 2 ug|53|3.2|3.1|3|d100 a200 r15 t5 p150 A400
33804|Perunalaatikko, savuporolaatikko, saarioinen, valmisateria|139|3.2|12.9|8.1|v300 a300 p250 A350
33813|Kanakeitto, rainbow, valmisateria|64|2.5|3.6|4.2|v300 d100 a300 r15 p200 A400
33845|Meetvursti tai salami, kevyt rasvaa, 22 %|281|24.1|0.2|19.1|k6 s2 i10 a12 p4 A20
33846|Pasteija, juustopuusti, vaasan kotiuunin|340|10|31.4|19.1|k75 v50 a50 p25 A150
33847|Viineri, mansikkaviineri, vaniljakreemi, vaasan kotiuunin|364|4.8|31.7|24.1|v55 a55 p35 A105
33848|Pulla, täytepitko, marja- ja kreemitäyte, rainbow|336|7.5|60.7|7.2|v70 a70 p35 A105
33849|Kiisseli, mehukeitto, c-vitamiinia 30 mg, teollinen|44|0.1|10.5|0.1|d100 a150 r15 p100 A200
33850|Kiisseli, mehukeitto, c-vitamiinia 20 mg, teollinen|40|0.1|9.5|0.1|d100 a150 r15 p100 A200
33851|Kiisseli, mehukeitto, c-vitamiinia 40 mg, teollinen|66|0.2|15.2|0.1|d100 a150 r15 p100 A200
33852|Piimä, rasvaton, valio eila laktoositon, d-vit 2 ug|30|2.9|3.6|0.1|d100 a200 r15 t5 p150 A400
33853|Ateriasalaatti, broilersalaattiateria, saarioinen|159|5.8|18.3|6.6|v250 d75 a250 p200 A300
33855|Marjapiirakka, mustikkapiiras, fazer|411|4.6|53.7|20.1|k90 s50 i130 a120 p80 A160
33856|Kermakastike, lihaliemi, kerma, vehnäjauho|137|1.3|6.8|11.8|d100 a100 r15 t5 p50 A150
33862|Salaatti, coleslaw-salaatti, teollinen|154|1.1|6.7|13.3|d90 a75 p50 A100
33863|Kääretorttu, unelmatorttu, rainbow|432|4.7|57.5|20|k20 s10 i40 a50 p30 A100
33866|Pulla, tiikerikranssi, vaasan isoäidin|347|7.4|54.9|11.2|k60 s40 i105 a55 p35 A105
33867|Pulla, täytepitko, pormestarinpitko, vadelma-omenatäye, vaasan|310|4.6|37.2|16.1|v70 a70 p35 A105
33872|Äidinmaito, rintamaito|65|1.1|7.4|3.5|d100 a200 r15 t5 p100 A300
33882|Margariini 80 %, flora kulta|710|0.3|0.2|80|d95 a6 r14 t4.5 p3 A10
33883|Salaatti, tzatsikisalaatti, atria|111|2.8|11.2|6|v300 d110 a80 r20 p20 A170
33884|Mehu, gefilus ananas-porkkana + kalsium, c- ja d-vit, prob, 09/12 alkaen|53|0.3|12.3|0.1|d100 a200 r15 t5 p150 A300
33885|Rahka, maustettu, profeel proteiinirahka, laktoositon|84|11|9.2|0.1|v175 a175 p125 A250
33886|Keksi, täytekeksi, kauratäytekeksi|508|5.9|54|29.3|k12 a24 p12 A60
33888|Keksi, täytekeksi vaalea, ballerina|452|4.9|64.5|19|k13.5 v13.5 a27 p13.5 A70
33889|Suklaa, pähkinäsuklaa, maitosuklaata ja hasselpähkinää|564|11|39.3|39.4|a30 p15 A100
33890|Kasvispihvi/pyörykkä, apetit porkkananappi|198|4.8|12.5|13.7|a150 p100 A225
33891|Juusto, halloumijuusto, paistettu|356|24.4|3.1|27.6|d60 a40 p20 A60
33893|Tofupihvi, leivitetty tofu, sisältää seesaminsiemeniä, paistettu öljyssä|188|9.6|5.2|14|d100 a150 r14 t4 p100 A225
33896|Hedelmäsose, 100 % hedelmää, makeuttamaton|58|0.9|11.6|0.2|d120 a40 p17 A80
33897|Marjasose, 100 % marjoja, makeuttamaton|51|0.8|7.7|0.7|d120 a40 p17 A80
33899|Maizena pikasuuruste|374|1.4|86.3|2|d55 a15 r7 p5 A30
33900|Kaurajuoma, oatly suklaa, lisätty kalsiumia ja vitamiineja, alkaen 09/12|59|0.9|10.1|1.5|v250 d100 a200 r15 t5 p150 A400
33901|Kaurajuoma, oatly, lisätty kalsiumia ja vitamiineja, alkaen 09/12|45|1.4|6|1.5|d100 a200 r15 t5 p150 A400
33905|Kiisseli, mehukeitto, gefilus mustikka-vadelma, c- ja d-vit, prob, alkaen 09/12|47|0.1|10.7|0.2|d100 a150 r15 t5 p100 A200
33907|Mehu, herajuoma, gefilus, vl, vitamiineja, probiootteja, 09/12 alkaen|47|0.4|10.5|0.1|d100 a200 r15 t5 p150 A300
33908|Mehu, gefilus appelsiini-persikka + kuitu, c- ja d-vitamiineja, prob, alk 09/12|42|0.4|8.8|0.1|d100 a200 r15 t5 p150 A300
33909|Mehu, gefilus, c- ja d-vitamiineja, probiootteja|44|0.5|9.8|0.1|d100 a200 r15 t5 p150 A300
33910|Jogurtti, juotava, actimel, rasvaa 1,5 %, d-vit 0,75 ug, prob|72|2.8|11.3|1.5|k100 v100 d100 a100 r15 t5 p50 A200
33911|Jogurtti, juotava, actimel, rasvaton, keinot.mak, d-vit 0,75 ug, prob|29|2.4|4.4|0.1|k100 d100 a100 r15 t5 p50 A200
33914|Pirtelö, hesburger vaniljapirtelö|63|2.9|7.6|2.2|d100 a400 r15 t5 p250 A500
33915|Pirtelö, vaniljapirtelö, mcdonald's|80|2.9|11.8|2.2|d100 a400 r15 t5 p250 A500
33924|Kerma, valio vaahtoutuva mansikka-/suklaakerma, laktoositon|366|1.8|7.8|37|d100 a50 r15 t5 p25 A100
33925|Quorn, fileet, kuutiot, rouhe|111|13.7|5|3|a75 p37 A150
33927|Kokolihaleikkele, kalkkunaleikkele|94|17.5|1.6|1.8|k12 s8 i15 a12 p4 A20
33928|Omenasose, sokeroitu|129|0.1|30.8|0.1|d120 a40 p17 A80
33933|Kiisseli, mehukeitto, proviva, c-vitamiinia 35 mg, probiootteja|43|0.1|9.9|0.1|d100 a150 r15 p100 A200
34079|Nalle kuitupuuroseos, hiutale|356|13.5|43.2|9.1|d30 a25 r4.5 p15 A35
34080|Nalle kuitupuuro, vesi, suolaa|48|1.8|5.8|1.2|d100 a230 r15 t5 p150 A320
34110|Maizena suuruste ruskea/vaalea|352|0.6|85.5|0.1|d55 a15 r7 p5 A30
34127|Maito, kevytmaito, valio plus, d-vitamiinia 2 ug|54|5|4.8|1.5|d100 a200 r15 t5 p150 A400
34136|Merilevä, nori, kuivattu|278|40.7|0|3.2|a3 p1.5 A6
34137|Merilevä, wakame, kuivattu|166|14.4|0|2|a3 p1.5 A6
34140|Kookosöljy|884|0|0|100|d90 a25 r13.5 t4.5 p10 A40
34159|Rukola, rucola, sinappikaali|18|2.6|0.5|0.3|a50 p20 A100
34180|Broileri, koipi nahkoineen, raaka|118|19.2|0|4.6|a230 p180 A300
34183|Naudanliha e-lajitelma, naudan kastikeliha, raaka|110|22.2|0|2.2|a150 p125 A190
34184|Rypsiporsas, lihasuikale|155|20.4|0|8.2|a150 p125 A190
34185|Viljaporsas, lihasuikale|176|19.9|0|10.7|a150 p125 A190
34187|Naudanfilee, sisäfilee|148|20.9|0|7.1|a190 p150 A250
34188|Porsaanfilee, ulkofilee|149|21.5|0|6.9|a190 p150 A250
34189|Sianliha, 0-lajitelma, sian kastikeliha, raaka|142|20.7|0|6.5|a150 p125 A190
34190|Kasslerpihvi/-paisti, raaka|205|17.9|0|15|a190 p150 A250
34201|Naudanliha, vähärasvainen, keskiarvo|121|21.1|0|4|a150 p125 A215
34208|Broileri, koipi, nahkoineen, grillattu|167|27.1|0|6.4|k125 s100 i150 a180 p150 A240
34209|Broileri, koipi, nahkoineen, uunissa|167|27.1|0|6.4|k125 s100 i150 a180 p150 A240
34210|Porsaanfilee, ulkofilee, uunissa|177|25.7|0|8.3|a120 p100 A150
34211|Porsaanfilee, sisäfilee, paistettu|168|25.7|0|7.1|a150 p120 A200
34212|Porsaanfilee, ulkofilee, paistettu|196|26.3|0|10.1|a150 p120 A200
34213|Naudanliha, vähärasvainen, suolaton, keitetty|173|30.2|0|5.7|a120 p100 A150
34214|Naudanfilee, sisäfilee, uunissa|210|29.6|0|10.1|a75 p30 A125
34215|Naudanfilee, sisäfilee, paistettu|196|25.6|0|10.4|a120 p100 A150
34216|Naudanfilee, sisäfilee, grillattu|301|25.3|0.3|22.2|a150 p120 A200
34219|Naudanliha e-lajitelma, naudan kastikeliha, keitetty, suolaton|137|27.8|0|2.7|a120 p100 A150
34220|Rypsiporsas, suikale, paistettu öljyssä|304|25.4|0|22.7|d100 a120 r15 p100 A150
34221|Viljaporsas, suikale, paistettu öljyssä|330|24.8|0|25.9|d100 a125 r15 p100 A150
34223|Sianliha, 0-lajitelma, sian kastikeliha, keitetty, suolaton|203|29.6|0|9.3|a120 p100 A150
34225|Kasslerpihvi, paistettu|275|22.8|0|20.7|a150 p120 A200
34226|Kasslerpihvi, grillattu|266|23.2|0|19.4|a150 p120 A200
34228|Pinaatti, pakaste|13|1.6|0.4|0.3|k2 d50 a50 p20 A100
34229|Herne, vihreä, pakaste|73|5.1|9.4|0.9|d60 a45 p25 A65
34230|Villirucola, pikkuhietasinappi|28|2.6|2|0.7|a50 p20 A100
34231|Jääsalaatti|11|0.9|1|0.1|k100 s40 i150 a60 p40 A100
34232|Punasalaatti, punasikuri|22|1.4|3.2|0.2|k100 s40 i150 a60 p40 A100
34233|Roomansalaatti, sidesalaatti|20|1.1|2.6|0.2|k100 s40 i150 a60 p40 A100
34234|Sipuli, punasipuli|34|1.5|5.4|0.1|k55 s30 i200 d90 a60 p40 A100
34235|Valkoretikka|25|0.4|4.8|0|a60 p40 A100
34236|Herneenverso|22|3.3|0.4|0.4|a60 p40 A100
34237|Vuonankaali|15|1.9|0.3|0.3|a60 p40 A100
34238|Korianteri, tuore|21|2.4|0.5|0.4|d13 a60 p40 A100
34239|Haaparousku|16|1.5|0.6|0.5|a150 p80 A200
34240|Suppilovahvero|24|2.2|0.4|0.8|d40 a150 p80 A200
34241|Karvarousku|16|1.5|0.6|0.5|a150 p80 A200
34242|Jauho, leivontavehnäjauho v600|347|11.9|69.1|1.3|d70 a25 r10.5 t3.5 p15 A35
34243|Papu, härkäpapu, tuore|102|8.8|13.1|0.6|a75 p60 A90
34244|Herne, sokeriherne, tuore|42|2.8|6.1|0.1|a60 p40 A100
34245|Seesaminsiemen, valkoinen, kokonainen, kuorittu|650|23.9|1.2|59.5|d60 a15 r8.5 t3 p5 A30
34246|Jauho, täysjyväruisjauho r800|323|9.4|57.1|2.6|d55 a25 r8 p15 A35
34247|Jauho, täysjyväruisjauho r1000|313|9|56.5|1.8|d55 a25 r8 p15 A35
34248|Jauho, täysjyväohrajauho|356|9.3|69.3|2.5|d55 a25 r8 p15 A35
34249|Jauho, erikoisvehnäjauho, vähittäiskauppa|371|11.4|75.5|1.3|d65 a25 r10 p15 A35
34252|Siika, kasvatettu|132|19.8|0|5.9|a160 p100 A215
34253|Silli, säilyke, kirkaslieminen|231|10.5|18|13|k5 s4 i6 a30 p15 A50
34254|Merilevä, kombu, kuivattu|188|7.1|20.1|1.3|a3 p1.5 A6
34255|Lohi, kasvatettu|226|20|0|16.4|a160 p100 A215
34256|Kirjolohi, kasvatettu|171|19.7|0|10.3|k500 s400 i600 a160 p100 A215
34261|Jogurtti, maustettu, jugupala, rasvaa 2,7%|101|2.6|16.4|2.7|v125 d100 a125 r15 t5 p100 A250
34262|Kinkkukastike, ruokakerma|138|9.5|2.1|9.7|d100 a200 r15 p150 A250
34263|Kakku, mutakakku|442|6.9|48.2|24.2|k70 s40 i100 a70 p40 A100
34276|Mehu, mehujuoma, 40 % vähemmän sokeria, stevialla makeutettu, valio grandi|25|0.1|5.9|0|d100 a200 r15 t5 p150 A300
34277|Mysli, pähkinäinen|515|14.9|29.1|34.5|d40 a25 r6 t3 p12 A40
34303|Kakku, bebe-leivos|485|3.6|46.1|31.9|k40 s20 i80
34304|Kakku, macaron-leivos|257|5.7|37.6|8.6|k30 s15 i50
34305|Kakku, perunaleivos|333|4.7|44|15|k50 s30 i90
34306|Kakku, napoleon-leivos|388|3.6|33.3|26.5|a125 p80 A150
34361|Mango, kuorittu|67|0.8|14.1|0.4|k240 i320 a200 p100 A300
34362|Pastakastike, avokadopasta|214|4.2|0.7|20.9|a300 p250 A350
34381|Pizza, kinkku-katkarapu-ananas-sinihomejuustopizza|196|11.7|16.8|8.7|k320 s200 i585 a175 p75 A350
34382|Pizza, salami-kinkku-jauheliha-sipulipizza|226|12.8|16.6|11.8|k320 s200 i585 a175 p75 A350
34383|Pizza, kebab-sipuli-feta-smetana-tomaattipizza|215|11.5|16.7|11|k320 s200 i585 a175 p75 A350
34384|Pizza, kinkku-tonnikalapizza|196|13.6|17|7.8|k320 s200 i585 a175 p75 A350
34385|Pizza, salami-kinkku-katkarapu-sipuli-pizza|220|13.4|15.3|11.5|k320 s200 i585 a175 p75 A350
34386|Pizza, kana-ananas-sinihomejuustopizza|198|11.8|17.4|8.6|k320 s200 i585 a175 p75 A350
34387|Pizza, tonnikala-katkarapu-simpukkapizza|193|13.1|17.1|7.6|k320 s200 i585 a175 p75 A350
34388|Pizza, salami-ananas-katkarapu-sinihomejuustopizza|236|12.4|16.8|12.9|k320 s200 i585 a175 p75 A350
34389|Pizza, kinkku-katkarapu-herkkusieni-tonnikalapizza|184|11.7|17.1|7.3|k320 s200 i585 a175 p75 A350
34390|Täytetty leipä, patonki, kananrinta, subway|187|13.4|24.5|3.3|k205 a205 p150 A410
34391|Täytetty leipä, patonki, kasvispihvi, subway|182|5.4|29.2|4.2|k205 a205 p150 A410
34392|Täytetty leipä, patonki, salami, kinkku, italian bmt, subway|231|10.6|24.7|9.6|k205 a205 p150 A410
34393|Täytetty leipä, patonki, paahtopaisti, subway|192|13.8|24.5|3.8|k205 a205 p150 A410
34394|Täytetty leipä, moniviljapatonki, tomaatti, paprika, juusto, salaatti, sipuli|170|6.4|19.9|6.3|a250 p170 A320
34395|Hampurilainen, tuplajuustohampurilainen, mcdonald's|268|17.6|16.3|15.1|v173 a173 p86.5 A346
34396|Hampurilainen, kerroshampurilainen, hesburger|260|11.8|17.3|16.5|v235 a235 p117.5 A352.5
34397|Hampurilainen, mcfeast, mcdonald's|212|13.1|15.3|11.3|v254 a254 p127 A381
34398|Hampurilainen, whopper, burger king|218|12.4|16.1|12|v274 a274 p137 A411
34399|Hampurilainen, tupla whopper, burger king|238|17|11.5|14.2|v355 a355 p177.5 A532.5
34402|Hampurilainen, pekonihampurilainen, hesburger|256|11.9|15.8|16.7|v220 a220 p110 A330
34403|Hampurilainen, gluteeniton hampurilainen, hesburger|251|8.6|18.7|15.2|v220 a220 p110 A330
34404|Kylmä kastike, fetakastike, jogurttikastike|257|14.7|1.9|21.4|d100 a100 r15 p40 A200
34405|Hampurilainen, bataattiburgeri, naudanliha|179|9.5|8.8|11.4|k200 a280 p150 A400
34407|Jauhelihapihvi, naudanliha, uunissa|239|18.6|6.5|15.4|k65 a150 p100 A200
34408|Jauhelihapihvi, naudanpaisti, paistettu|197|15.7|5.1|12.6|k65 a150 p100 A200
34409|Jauhelihapihvi, naudanpaisti, uunissa|169|18.2|5.9|7.9|k65 a150 p100 A200
34410|Jauhelihapihvi, sika-nauta, uunissa|245|15.7|5.9|17.7|k65 a150 p100 A200
34411|Jauhelihapihvi, naudanpaisti, paistettu ilman rasvaa|156|16.8|5.5|7.3|k65 a150 p100 A200
34412|Jauhelihapihvi, naudanliha, paistettu ilman rasvaa|213|16.5|5.8|13.7|k65 a150 p100 A200
34413|Jauhelihapihvi, sika-nauta, paistettu ilman rasvaa|241|15.5|5.8|17.4|k65 a150 p100 A200
34414|Hampurilainen, bataattiburgeri, tofu|160|7.8|8.7|10|k200 a280 p150 A400
34416|Kasviskastike, palak paneer, pinaatti, kotijuusto|113|5.9|4.1|7.9|d100 a200 r15 p150 A250
34419|Kasviskastike, shahi paneer, tomaatti, kotijuusto|149|8.4|6.1|9.8|d100 a200 r15 p150 A250
34422|Broilerikastike, voikana, butter chicken|163|10.9|3.9|11.2|a200 p150 A250
34423|Kalakastike, kalacurry, seiti, kirjolohi, kookosmaito|106|7.6|3.3|6.8|a200 p150 A250
34426|Kasviskastike, kasviscurry, kookosmaito, kikherne|115|3|7|7.9|d100 a200 r15 p150 A250
34428|Broilerikastike, kanacurry, kookosmaito|174|10.6|2.7|13.4|d100 a200 r15 p150 A250
34429|Pizza, jauhelihapizza, naudanjauheliha, gluteeniton|222|11.6|16.8|11.5|k320 s200 i585 a175 p75 A350
34430|Pizza, kana-avokadopizza, gluteeniton|196|10.1|16.2|9.4|k320 s200 i585 a175 p75 A350
34431|Kalakeitto, kirjolohikeitto, ruoanvalmistuskerma|85|5|4.4|5|d100 a350 r15 t5 p200 A400
34432|Kalakeitto, kirjolohikeitto, kerma|105|4.9|4.4|7.5|d100 a350 r15 t5 p200 A400
34433|Kalakeitto, lohikeitto, kerma|115|5.3|4.4|8.5|d100 a350 r15 t5 p200 A400
34434|Kalakeitto, lohikeitto, ruoanvalmistuskerma|95|5.4|4.4|6|d100 a350 r15 t5 p200 A400
34435|Kakku, mokkapalat, gluteeniton|375|3.6|55.3|14.8|k70 s40 i100 a70 p40 A100
34436|Soijanakkikastike, ruskea kastike, rasvaa|128|7.7|3.6|8.6|d100 a200 r15 p150 A250
34437|Soijanakkistroganoff|141|7.4|3.3|10.1|a150 p100 A250
34438|Soijanakkikeitto|61|3.6|4|2.9|d100 a350 r15 p200 A400
34439|Lihapulla, hirvenliha, uunissa|165|19.1|7|6.3|a120 p90 A150
34440|Kalakeitto, kirjolohi, seiti, kasvirasvakerma|72|4.8|4.1|3.9|d100 a350 r15 t5 p200 A400
34441|Uunisilakka, smetanasilakat, silakkafilee, smetana|255|15.2|2.1|20.7|a160 p100 A215
34445|Bataatti-kookoskeitto|92|1.2|8.2|5.7|d100 a350 r15 p200 A400
34446|Broilerikastike, sitruuna, turkkilainen jogurtti|232|10.7|7|18|d100 a200 r15 p150 A250
34448|Lihapata, naudanpaisti, gulassi|71|10.4|1.1|2.6|d100 a200 r15 t5 p150 A250
34450|Moussaka, kasvismoussaka, soijarouhe|86|4.3|8.1|3.5|d100 a300 p220 A350
34451|Perunalaatikko, soija-perunalaatikko, tomaatti, kevytmaito|113|7.5|10|4.2|d100 a300 p220 A350
34452|Moussaka, kasvismoussaka, munakoiso, peruna|98|3.1|7|6.1|d100 a300 p220 A350
34453|Hirssipihvi, paistettu|231|6|14.2|16.2|a150 p100 A225
34454|Mustikkahyve, talkkunahyve, rahka, kerma|188|5.2|15.9|11|a140 p80 A250
34455|Mustajuurisosekeitto, kerma|56|0.7|5.4|2.8|d100 a350 r15 t5 p200 A400
34456|Quorn-tomaattikastike|66|4.4|5.2|2.4|d100 a200 r15 p150 A250
34457|Kalakeitto, lohikeitto, kalaliemi|62|5.3|3.6|2.8|d100 a350 r15 p200 A400
34458|Punajuuri, uunissa|120|1.1|7.4|9.1|a150 p100 A200
34459|Lanttu, uunissa|110|1.1|4.9|9.2|a150 p100 A200
34460|Porkkana, uunissa|114|0.7|6|9.1|a150 p100 A200
34461|Uunijuurekset, suolaa, öljyä|77|0.9|9.2|3.3|a150 p100 A200
34464|Feta-kasvispihvi, paistettu|153|7.5|8|9.5|a150 p100 A225
34465|Punajuuripestokastike|246|3.4|5.3|23.4|d100 a30 r15 p15 A60
34466|Paprika, uunissa|108|1|4.8|9.1|a150 p100 A200
34467|Kasviskeitto, paahdettu paprikakeitto|83|1|4.9|6.1|d100 a350 r15 p200 A400
34468|Punajuuri-sinihomejuustovuoka, ruokakerma|117|4.1|6.3|7.8|a300 p200 A400
34469|Punajuuri-vuohenjuustovuoka, ruokakerma|178|6.7|7.3|13.1|a300 p200 A400
34470|Pasta carbonara, pekoni|212|10.1|11.1|14.1|d100 a300 r15 p250 A350
34471|Kalkkunaleike, kalkkunaa cordon bleu, paistettu|215|24.2|6.8|10|a175 p150 A195
34472|Kasslerpaisti, keitetty, suolaton|105|9.2|0|7.7|a120 p100 A150
34473|Nyhtöpossu, pulled pork|111|5.9|6.6|6.5|a120 p100 A150
34474|Hampurilainen, nyhtöpossu ja rouhesämpylä|187|6.6|17.1|9.9|k250 a250 p150 A350
34475|Smoothie, vihersmoothie, pinaatti, avokado, kurkku, banaani, ananas|81|2.2|4.6|5.3|d100 a200 r15 t5 p100 A300
34476|Kala-kasvispaistos, seiti, juurekset, tomaattimurska|61|6.5|4.4|1.4|a200 p100 A300
34477|Kala-katkarapuvuoka, seiti, kasviksia, tomaattimurska|81|7.6|3|3.9|a200 p100 A300
34478|Seiti, uunissa|93|20.4|0|1.2|a140 p100 A215
34480|Kala, painotettu keskiarvo, uunissa|167|21.8|0|8.9|a160 p100 A215
34481|Kalapasteija, savulohipasteija, lohipiirakka|299|7.4|22.2|20|k75 a80 p40 A130
34484|Lohifilee, pestolohi, uunissa|234|19.7|0.2|17.2|a160 p100 A215
34485|Kylmä kastike, lohitartarkastike, smetana|186|12.1|1.4|14.4|d100 a40 r15 p20 A100
34488|Jauheliha-linssikeitto, naudanpaisti|99|9|7.6|3.2|d100 a350 r15 t5 p200 A400
34489|Tomaattikeitto, kylmä, gazpacho|92|0.7|3.7|7.9|d100 a150 r15 p100 A200
34490|Kurpitsakeitto, ruoanvalmistuskerma|40|1|2.1|2.6|d100 a350 r15 p200 A400
34491|Banaanipannukakku|213|6.6|9.3|16.6|a200 p100 A300
34492|Pinaatti, paistettu|145|1.7|1.9|14|d70 a60 p40 A100
34493|Ateriasalaatti, itämainen nuudelisalaatti, riisinuudeli, jauheliha|132|10.1|11.2|4.9|d75 a250 p200 A300
34494|Kaurapuuro, vesi, kookosmaito, kananmuna, banaani, suolaa|65|2.2|6.7|3|d100 a230 r15 t5 p150 A320
34495|Nuudeli-tofukeitto, kookosmaito|113|3.2|7.5|7.6|d100 a350 r15 p200 A400
34496|Peruna-parsakaalisosekeitto, vesi, sulatejuusto|66|3.3|7.8|2|d100 a350 r15 p200 A400
34497|Palsternakka-omenakeitto, kasvirasvakerma|82|0.6|5.3|6.2|d100 a350 r15 t5 p200 A400
34498|Ateriasalaatti, katkarapu-nuudelisalaatti, lehtikaali, maapähkinäkastike|73|3.6|8.8|2.2|d75 a250 p200 A300
34499|Ateriasalaatti, halloumisalaatti, granaattiomena, öljykastike|181|7.5|3.5|15|d75 a250 p200 A300
34500|Ateriasalaatti, mansikka-halloumisalaatti, öljykastike|163|6.4|5.9|12.2|d75 a250 p200 A300
34501|Ateriasalaatti, kuskussalaatti, halloumi, öljykastike|189|8.7|12.9|11.2|d75 a250 p200 A300
34502|Avokadopasta|163|4.4|11.1|10.8|a300 p250 A350
34503|Tofu-kasviswokki, wokkivihannekset|115|3.5|10.2|6.2|a350 p300 A400
34504|Tofu-nuudeliwokki|98|3|10.2|4.7|a350 p300 A400
34505|Näkkileipä, siemennäkkileipä, gluteeniton, kotitekoinen|358|11.1|16|26.8|k15 s10 i20 a35 p20 A50
34506|Näkkileipä, siemennäkkileipä, kotitekoinen|258|7.6|14.6|17.6|k15 s10 i20 a35 p20 A50
34507|Näkkileipä, siemennäkkileipä, kananmunaa, gluteeniton, kotitekoinen|421|17.7|11.3|32.7|k15 s10 i20 a35 p20 A50
34508|Tuorepuuro, jogurtti|118|5.4|8.2|6.7|d100 a230 r15 t5 p150 A320
34509|Kakku, mutakakku, voi, ei jauhoja, luontaisesti gluteeniton|454|7.5|33.8|31|k70 s40 i100 a70 p40 A100
34510|Salaatti, avokado-perunasalaatti, oliiviöljy|133|1.9|10.6|8.6|d70 a75 r14 p50 A100
34511|Ateriasalaatti, munakoiso-kikhernesalaatti, jogurttikastike|101|2.1|5.5|7.4|d75 a250 p200 A300
34512|Risotto, parsarisotto, valkoviiniä|82|2.4|9.8|2.6|a350 p300 A400
34513|Risotto, tattirisotto, valkoviiniä|151|2.9|12.5|8.6|a350 p300 A400
34514|Lehtikaali, paistettu|158|2.8|4.2|13.7|d70 a60 p40 A100
34515|Ateriasalaatti, lehtikaali-fetajuustosalaatti|121|4.5|3.1|9.6|d75 a250 p200 A300
34516|Punasipuli, paistettu|126|1.7|6.1|10.1|d70 a60 p40 A100
34517|Poro-kantarellipiirakka, muropohja|247|6.5|14.7|17.6|k115 s80 i150 a120 p80 A160
34518|Purjosipuli, paistettu|104|2|2.7|9.1|d70 a60 p40 A100
34519|Kylmä kastike, kylmäsavuporokastike|170|8.3|2.5|13.8|d100 a40 r15 p20 A100
34520|Kylmä kastike, katkarapukastike, ranskankerma|140|7.7|1.8|10.9|d100 a40 r15 p20 A100
34521|Kylmä kastike, tonnikalakastike, kermaviili|121|9.1|4.2|7.2|d100 a40 r15 p20 A100
34522|Lasagne, poronliha|144|9|10.5|7.1|a300 p220 A350
34523|Ananassalsa|50|0.7|9.7|0.4|d100 a45 r15 t5 p15 A100
34524|Avokado-quesadilla|187|6.1|18.3|9.2|k100 a200 p100 A300
34525|Kääretorttu, unelmatorttu|383|6.3|40.8|21.4|k20 s10 i40 a50 p30 A100
34526|Fenkoli, salaattifenkoli, paistettu|101|1.1|2.1|9.4|d70 a60 p40 A100
34527|Fenkolikeitto, kerma|46|0.9|1.7|3.5|d100 a350 r15 p200 A400
34528|Kakku, suklaaraakakakku|462|6.5|21.4|38.5|k70 s40 i100 a70 p40 A100
34529|Kakku, vadelmaraakakakku|404|6.3|19.2|33.1|k80 i120 a70 p40 A100
34530|Kakku, mustaherukkaraakakakku|332|4.5|17.9|26.5|k80 i120 a70 p40 A100
34531|Kakku, mangoraakakakku|374|8.1|21.7|27.7|k80 i120 a70 p40 A100
34532|Kakku, porkkanaraakakakku|261|7.1|18.8|16.8|k80 i120 a70 p40 A100
34533|Mysli, granola, kotitekoinen|482|12.5|35.5|30.5|d50 a25 r7.5 t2.5 p12 A40
34534|Sienipiirakka, suppilovahvero, muropohja|238|7|13.5|16.9|k115 s80 i150 a120 p80 A160
34535|Kantarelli, kokoon keitetty|36|2.6|2.1|0.9|d80 a150 r20 p80 A200
34536|Suppilovahvero, paistettu|89|2.6|0.5|7.7|d80 a150 r20 p80 A200
34537|Suppilovahvero, kokoon keitetty|32|2.9|0.6|1.1|d80 a150 r20 p80 A200
34539|Risotto, punajuuririsotto, vuohenjuusto, valkoviiniä|152|4|18.9|6.3|a350 p300 A400
34540|Feta-pinaattikastike, ruoanvalmistuskerma|161|5.8|2.2|13.8|d100 a200 p150 A250
34541|Lasagne, sieni-fetalasagne|138|6|13.9|5.8|d120 a300 r18 p220 A350
34542|Lasagne, naudanpaisti, tumma makaroni|154|9.1|13.5|6.7|d120 a300 r18 p220 A350
34543|Lasagne, naudanpaisti, gluteeniton|154|8.3|14.6|6.6|d120 a300 r18 p220 A350
34544|Tomaatti-mozzarellapiirakka, muropohja, perunasosejauhe|271|7.4|15.2|19.5|k115 s80 i150 a120 p80 A160
34545|Smoothie, vihersmoothie, lehtikaali, omena, kurkku, banaani|28|0.7|5.3|0.2|d100 a200 r15 t5 p100 A300
34546|Smoothie, mustikka-kookosmaito|133|4.7|10.9|7.4|d100 a200 r15 t5 p100 A300
34547|Smoothie, mangosmoothie, jogurtti, ananasmehu|75|1.6|14|1.1|d100 a200 r15 t5 p100 A300
34548|Smoothie, mango-ananas-kookosmaito|112|1.2|9.9|7.2|d100 a200 r15 t5 p100 A300
34549|Smoothie, marjasmoothie, jogurtti, kauralese, auringonkukansiemen|104|4.4|8.1|5.1|d100 a200 r15 t5 p100 A300
34550|Smoothie, vihersmoothie, omena, selleri, kurkku|21|0.3|4|0.1|d100 a200 r15 t5 p100 A300
34551|Smoothie, porkkana-appelsiini-mansikkasmoothie|29|0.4|5.2|0.1|d100 a200 r15 t5 p100 A300
34552|Kvinoarisotto, sienirisotto, valkoviiniä|166|6.5|14.3|8.1|a350 p300 A400
34553|Kvinoarisotto, kvinoa-tomaattirisotto|168|6.2|14.7|8.7|a350 p300 A400
34554|Jäädyke, mansikkajäätelö, kotitekoinen|92|1.5|13|3.3|d70 a65 p30 A125
34555|Ohukainen, soijajuoma, riisijauho, gluteeniton, maidoton, kananmunaton|136|3.4|20.4|4.3|k40 s18 i70 a150 p75 A300
34556|Kaakaojuoma, kylmä, kaurajuoma|50|1.1|9|0.8|d100 a250 r15 t5 p170 A450
34557|Jauhelihakastike, tomaattinen, hirvenliha, suurustamaton|95|12.5|3.4|3.1|d100 a180 r15 t5 p100 A250
34558|Pizza, kinkku-juustopizza, pizza bianca, ei tomaattikastiketta|316|16.7|16.4|19.7|k320 s200 i585 a175 p75 A350
34559|Pizza, tomaatti-mozzarellapizza, kukkakaalipohjainen pizza|107|6.4|2.5|7.5|k320 s200 i585 a175 p75 A350
34560|Pizza, kasvispizza, pizza bianca, ei tomaattikastiketta|128|3.6|13.5|5.7|k320 s200 i585 a175 p75 A350
34561|Papu-kvinoapihvi/pyörykkä, paistettu|226|8.9|15.6|13.1|k100 a150 p100 A225
34562|Lehtikaalisipsit|167|3.5|4.2|14.9|a50 p20 A100
34563|Pulla, korvapuusti, runsasrasvainen, täysmaito, voi|334|7.7|46.8|12.3|k60 s40 i105 a70 p40 A105
34564|Pannukakku, ahvenanmaan pannukakku, kevytmaito|139|6.3|15.4|5.7|k85 a170 p85 A250
34565|Ateriasalaatti, bataatti-fetajuustosalaatti, öljykastike|115|4.2|11|5.4|d75 a250 p200 A300
34566|Salaatti, coleslaw-salaatti, kotitekoinen|98|1.3|4.2|8|d90 a75 p50 A100
34567|Kasviskaalikääryle, soijarouhe|79|3.8|9.4|2.3|k115 a225 p110 A330
34568|Lihapata, hirvipata, porkkana, sipuli, herkkusieni|97|14.7|1.4|2.9|a200 p150 A250
34569|Sienikastike/muhennos, ruoanvalmistuskerma|122|2.7|2.8|10.3|d100 a200 r15 t5 p150 A250
34570|Kasviskastike, punajuurikastike, tuorejuusto|96|1.4|5.3|7.2|d100 a200 r15 p150 A250
34571|Lohimurekepihvi, paistettu|234|15.3|7.2|15.8|k70 s50 i100 a120 p90 A150
34572|Punajuuri-vuohenjuustopiirakka, muropohja|262|8.7|13.2|19.1|k115 s80 i150 a120 p80 A160
34573|Keksi, cookie, suklainen keksi, kotitekoinen|479|5.5|49.3|28.4|k19 a40 p20 A100
34574|Keksi, kaurakeksi, kotitekoinen|443|5.4|59.9|19.7|a13 p5 A25
34575|Vorschmack, lampaan ja naudan jauheliha|248|17.1|1.9|19.3|k65 a150 p100 A200
34576|Bataatti-kikhernecurry|131|3|14.2|6.3|a300 p200 A400
34577|Broileripiirakka, muropohja|269|11.9|12.9|18.7|k115 s80 i150 a120 p80 A160
34578|Broileripata, burgundinpata|115|12|1.9|5.5|d100 a200 r15 t5 p150 A250
34579|Naudanpaisti, paistettu ilman rasvaa|161|30.8|0|4.1|a120 p100 A150
34580|Kasviskeitto, kasvisgulassi|42|0.7|3.6|2.4|d100 a350 r15 p200 A400
34581|Papukeitto, tomaattimurska|49|2.1|6.5|1|d100 a350 r15 p200 A400
34582|Parsakeitto, valkoviini, kerma|52|1.3|2.8|3.3|d100 a350 r15 p200 A400
34583|Suppilovahverokeitto, kerma|98|2|2.8|8.1|d100 a350 r15 t5 p200 A400
34584|Punajuuri-fetamunakas, uunissa|154|9.5|3.3|11.2|a200 p100 A300
34585|Skyr, maustamaton, rasvaa <0,5 %|65|10.6|3.7|0.4|d100 a200 r15 t5 p125 A250
34586|Skyr, makeutettu sokerilla, rasvaa <0,5 %|92|10|11.4|0.3|v170 d100 a170 r15 t5 p85 A340
34587|Skyr, keinotekoisesti makeutettu, rasvaa <0,5 %|65|9.8|4.4|0.4|d100 a200 r15 t5 p125 A250
34588|Skyr, keinotekoisesti makeutettu, rasvaa 2 %|79|9.8|4.3|2|v170 d100 a170 r15 t5 p85 A340
34589|Skyr, makeutettu sokerilla ja stevialla, rasvaa <0,5 %|78|9.2|8.7|0.3|v170 d100 a170 r15 t5 p85 A340
34590|Rahka, rahkajogurtti, maustamaton, rasvaa 0,9 %|58|8.2|3.4|0.9|d100 a200 r15 t5 p125 A250
34591|Rahka, maustamaton, kermarahka, rasvaa 10 %|135|7.8|3|10|d100 a200 r15 t5 p125 A250
34592|Rahka, maitorahka, maustamaton, rasvaa 2,3 %, vl|74|9.4|3.1|2.3|d100 a200 r15 t5 p125 A250
34593|Skyr, maustamaton, rasvaa 4 %|95|10.1|3.6|4|v170 d100 a170 r15 t5 p85 A340
34594|Rahka, maustettu, rasvaa 8,8 %, minttu-suklaa, valio, laktoositon|173|7.2|15.4|8.8|v200 d100 a200 r15 p125 A250
34595|Rahka, maustettu, rasvaa 7 %, vl|153|7.2|14.5|7|v200 d100 a200 r15 t5 p125 A250
34596|Rahka, maustettu, profeel proteiinikerrosrahka, laktoositon|77|8.3|9|0.4|v150 a150 p125 A250
34597|Rahka, maustettu, profeel proteiinirahka, keinotek. makeutettu, laktoositon|73|11.1|5.1|0.4|v175 a175 p125 A250
34598|Rahkajuoma|49|7.1|3.8|0.3|d100 a200 r15 t5 p150 A400
34600|Rahka, maustettu, rasvaa 4,5 %|120|6.2|13.2|4.5|v150 a150 p125 A250
34601|Rahka, maustettu, arla protein proteiinirahka, laktoositon|78|9.9|7.6|0.4|v200 a200 p150 A250
34602|Rahka, maitorahka, maustamaton, rasvaa 0,3 %, proteiinia 12 %, laktoositon|73|12.1|4.1|0.4|d100 a200 r15 t5 p125 A250
34603|Jogurtti, maustettu, valio sileä, rasvaa 4,6 %, d-vitamiinia 1 ug, vl|95|3.2|9.7|4.7|v150 d100 a150 r15 t5 p100 A200
34605|Jogurtti, a+ kreikkalainen kerrosjogurtti, valio, rasvaa 2 %, laktoositon|78|6.9|7.6|2|v150 d100 a150 r15 t5 p100 A200
34606|Jogurtti, juotava, rasvaa 1,7 %, valio play, laktoositon, d-vit 1,5 ug|74|2.9|11.5|1.7|v100 d100 a100 r15 t5 p50 A200
34607|Jogurtti, maustettu, rahkainen jogurtti, valio, rasvaa 1,7 %, vl|82|5.2|10.3|1.7|v150 d100 a150 r15 t5 p100 A200
34608|Jogurtti, juotava, valiojogurtti rahkainen, rasvaa 1,2 %, vl, d-vit 1 ug|70|4.5|9.6|1.2|v750 d100 a200 r15 t5 p150 A250
34609|Jogurtti, maustettu, valio olo 70, rasvaa 0,8%, laktoositon, d-vit 1 ug, prob.|70|3.5|10|0.8|v125 d100 a150 r15 t5 p100 A200
34611|Jogurtti, maustamaton, kreikkalainen, rasvaa 7 %, laktoositon|107|8.1|2.9|7|d100 a200 r15 t5 p150 A250
34612|Välipalajuoma, gefilus tehoshot, rasvaton, laktoositon, d-vit. 1,5 ug, prob.|54|3|9.1|0.4|k100 v100 d100 a100 r15 t5 p50 A200
34613|Jogurtti, juotava, gefilus smoothie, rasvaa 1,4 %, laktoositon, d-vit. 1,5 ug|65|2.5|10.1|1.4|v250 d100 a250 r15 t5 p125 A300
34614|Välipalajuoma, gefilus kefir, rasvaa 2 %, laktoositon, d-vit 1 ug, probiootteja|65|3.3|8|2.1|v100 d100 a100 r15 t5 p50 A200
34615|Välipalajuoma, gefilus kefir, maustamaton, rasvaa 2,5 %, eila, d-vit 1ug , prob.|57|3.9|4.5|2.5|d100 a200 r15 t5 p150 A250
34616|Jogurtti, maustettu, rasvaa 2,7%, gefilus kefir, laktoosit., d-vit 1,5 ug, prob.|69|3.2|7.8|2.7|d100 a200 r15 t5 p150 A250
34618|Jogurtti, juotava, rasvaa 2 %, valio kreikkalainen, laktoositon, d-vit 1 ug|79|2.7|12.1|2|v250 d100 a250 r15 t5 p125 A300
34619|Jogurtti, maustettu, valio kreikkalainen, rasvaa 4,7 %, laktoositon|120|5.4|13.4|4.7|v150 d100 a150 r15 t5 p100 A200
34620|Jogurtti, maustettu, valio kreikkalainen, rasvaa 6 %, laktoositon|130|5.4|13.2|6|v150 d100 a150 r15 t5 p100 A200
34621|Jogurtti, maustettu, rasvaa 3,3%, valio hedelmäinen, laktoositon, probiootteja|98|2.3|13.9|3.3|v150 d100 a150 r15 t5 p100 A200
34625|Jogurtti, maustettu, rasvaa 2 %, -30% sokeria, luomu, laktoositon|76|3.4|10.5|2.1|d100 a200 r15 t5 p150 A250
34626|Jogurtti, maustettu, rasvaa 2 %, -50% sokeria, luomu, laktoositon|71|3.5|9.1|2.1|d100 a200 r15 t5 p150 A250
34630|Jogurtti, maustamaton, a+, rasvaa 2,5 %, laktoositon, d-vit 1 ug|60|4.2|5|2.5|v150 d100 a150 r15 t5 p100 A200
34631|Jogurtti, maustettu, a+ lisäaineeton jogurtti, rasvaa 3 %, laktoositon|82|3.2|10.1|3|d100 a200 r15 t5 p150 A250
34634|Jogurtti, maustamaton, a+ kreikkalainen, rasvaa 2 %, laktoositon|61|5.8|4.8|2|d100 a200 r15 t5 p150 A250
34635|Jogurtti, turkkilainen/kreikkalainen, rasvaa 10 %, laktoositon|122|3.4|4.6|10|d100 a200 r15 t5 p150 A250
34636|Jogurtti, maustamaton, rasvaa 2,5 %, luomu, laktoositon|60|4.2|5|2.5|d100 a200 r15 t5 p150 A250
34637|Jogurtti, ihana rahkaisa jogurtti, arla, rasvaa 1,4%, 0,4 ug d-vit., laktoositon|83|5|11.9|1.4|v150 d100 a150 r15 t5 p100 A200
34638|Jogurtti, maustamaton, luomu, rasvaa 3 %|63|4|4.8|3|d100 a200 r15 t5 p150 A250
34639|Jogurtti, maustettu, rasvaa 2%, arla luonto+ hunaja, d-vit 1ug, prob, laktoosit.|66|3.8|8|2|d100 a200 r15 t5 p150 A250
34640|Jogurtti, maustettu, rasvaa 2 %, arla luonto+, d-vit 1 ug, ab, laktoositon|74|3.9|9.6|2|d100 a200 r15 t5 p150 A250
34641|Jogurtti, maustettu, rasvaa 1,9%, arla luonto+, 0,8ug d-vit., prob., laktoositon|72|3.8|9.5|1.9|v150 d100 a150 r15 t5 p100 A200
34642|Jogurtti, luonto+ rahkajogurtti, arla, rasvaa 1,2%, ab, 0,5 ug d-vit, laktoosit.|76|6.2|9.1|1.2|v400 d100 a200 r15 t5 p150 A250
34643|Jogurtti, maustamaton, luonto+ rahka-, rasvaa 1,4%, 0,6 ug d-vit, ab, laktoosit.|62|6.9|4.9|1.4|d100 a200 r15 t5 p150 A250
34644|Jogurtti, maustettu, luonto+, rasvaton, d-vit 1 ug, ab, laktoositon|59|4.2|9.5|0.2|d100 a200 r15 t5 p150 A250
34645|Jogurtti, maustettu, rasvaton, vl|64|3.9|11.4|0.1|d100 a200 r15 t5 p150 A250
34646|Jogurtti, maustettu, arla protein, rasvaa 1 %, laktoositon|74|8|7.5|1|v185 d100 a185 r15 t5 p150 A250
34647|Jogurtti, maustamaton, arla protein, rasvaa 1 %, laktoositon|65|8.7|4.6|1|v185 d100 a185 r15 t5 p150 A250
34648|Jogurtti, maustettu, arla protein jogurttikombo, rasvaa n. 4 %, laktoositon|111|9.1|8.7|4|v200 d100 a200 r15 t5 p150 A250
34649|Rahka, maustettu, rasvaton, keinotekoisesti makeutettu, laktoositon|65|9.2|4.8|0.4|a180 p125 A250
34650|Jogurtti, juotava, rasvaton, keinotekoisesti makeutettu|28|2.5|3.7|0.1|k100 d100 a100 r15 t5 p50 A200
34651|Kananmuna, kuoreton, luomu|140|12.8|0.3|9.8|k55 a55 p30 A165
34652|Jogurtti, maustettu, activia kevyt, rasvaton, osittain keinot. makeutettu, prob.|62|4.8|9.3|0.3|v125 d100 a125 r15 t5 p100 A250
34653|Jogurtti, juotava, danup drink, rasvaa 0,8%|64|1.6|12.1|0.8|k300 v300 d100 a300 r15 t5 p150 A450
34654|Rahka, maustettu, rasvaa 4 %|131|7.2|15.7|4|v150 a150 p125 A250
34655|Rahka, maustettu, rasvaton, proteiinirahka, vl|84|10|9.4|0.4|v175 a175 p125 A250
34656|Jogurtti, maustamaton, rasvaa 4 %, laktoositon, probiootteja|68|3|4.4|4.2|d100 a200 r15 t5 p150 A250
34657|Jogurtti, maustettu, rasvaa 2 %, laktoositon|84|2.8|13.4|2|d100 a200 r15 t5 p150 A250
34658|Jogurtti, maustettu, rasvaa 3,5 %, probiootteja|96|2.6|13|3.5|v150 d100 a150 r15 t5 p100 A200
34659|Jogurtti, maustettu, rasvaa 2 %, ab, vl|82|2.6|13|2|d100 a200 r15 t5 p150 A250
34661|Kananmuna, luomu, keitetty|167|15.3|0.4|11.7|k55 a60 p30 A180
34662|Kananmuna, luomu, paistettu|223|14.6|0.4|18.4|k55 a120 p60 A180
34664|Kylmä kastike, jogurttikastike|124|2.9|11.1|7.4|d100 a35 r15 t5 p20 A50
34665|Kasviskastike, kasviscurry, kookosmaito, linssi|109|2.8|6.6|7.6|d100 a200 r15 p150 A250
34666|Hummus, kikhernetahna|158|6|11.5|8.8|d100 a15 r10 t5 p5 A30
34667|Maapähkinälevite, ei lisättyä suolaa|551|25.6|12.5|43|d100 a15 r15 t5 p5 A30
34668|Siemensekoitus|584|22.7|3|53|v80 d70 a15 p5 A30
34669|Kalakeitto, lohiseljanka|76|6.1|2.7|4.5|d100 a350 r15 t5 p200 A400
34671|Sekaleipä, siemenleipä, kivikauden leipä, kotitekoinen|532|17.8|4|48.4|a30 p20 A40
34672|Bataattiranskalainen, uunissa|155|1.9|20.9|6.3|a180 p125 A250
34673|Makaronilaatikko, liha-makaronilaatikko, sika-nauta, rasvaton maito|117|7.1|8.9|5.7|a300 p250 A350
34674|Makaronilaatikko, liha-makaronilaatikko, naudanpaisti, rasvaton maito|97|7.8|9|3.1|a300 p250 A350
34678|Uunivihannekset, suolaa, öljyä|57|0.9|4.6|3.4|a150 p100 A200
34679|Jogurtti, maustettu, rasvaton, vl, d-vit 1 ug|58|3.9|9.8|0.1|d100 a200 r15 t5 p150 A250
34680|Passionhedelmä|88|2.2|13|0.7|k50 a240 p100 A350
34681|Maapähkinälevite, suolaa ja sokeria|583|22.5|11.3|48.8|d100 a15 r15 t5 p5 A30
34682|Kaalipata, jauheliha, naudanliha, porkkana|80|5.1|3|5|d100 a300 r15 p250 A350
34683|Kaalipata, jauheliha, naudanpaisti, porkkana|65|5.5|3|3.2|d100 a300 r15 p250 A350
34684|Kaurapuuro, rasvaton maito, suolaton|81|4.7|12.3|1|d100 a230 r15 t5 p150 A320
34685|Tomaatti, grillattu|32|0.8|4.9|0.4|a100 p50 A200
34686|Kaurapuuro, siemeniä, vesi, suolaa|50|1.8|6.9|1.4|d100 a230 r15 t5 p150 A320
34687|Moniviljapuuro, siemeniä, vesi, suolaa|47|1.6|6.6|1.2|d100 a230 r15 t5 p150 A320
34688|Kookosvesi, makeuttamaton|17|0.2|3.9|0|d100 a400 r15 t5 p300 A500
34689|Bataattiranskalainen, uppopaistettu|163|1.7|18.6|8.4|d45 a110 p75 A150
34690|Tuorepuuro, tattari, jogurtti|114|5.3|8.3|6.4|d100 a230 r15 t5 p150 A320
34691|Kananmunan valkuainen, keitetty|54|12.8|0.5|0|k35 s30 i40 a70 p35 A105
34692|Kananmuna, omega, keitetty|164|15|0.4|11.5|k55 a60 p30 A180
34693|Kananmuna, omega, paistettu, ei rasvaa, suolaton|172|15.7|0.4|12.1|k55 a120 p60 A180
34694|Papaija, kuorittu|39|0.5|7.8|0.3|k300 d85 a200 p100 A300
34695|Ateriasalaatti, maalaissalaatti, pekoni, kananmuna, papu, ei kastiketta|96|5.6|2.4|6.8|d75 a250 p200 A300
34696|Ateriasalaatti, makkara-perunasalaatti, chorizo, öljykastike|107|3.6|7.6|6.5|d75 a250 p200 A300
34697|Chorizo, paistettu ilman rasvaa|296|21.3|1.4|22.9|a100 p50 A200
34698|Täytetty leipä, patonki, kinkku, juusto, paprika, salaatti|246|11.9|23.6|11.1|a250 p170 A320
34699|Ateriasalaatti, caesarsalaatti, katkarapu, caesarkastike, krutonki|203|8.6|8.3|15|a250 p200 A300
34700|Salaatinkastike, caesarkastike|593|5.5|1.8|63.6|d95 a25 r14 t4.5 p10 A40
34701|Krutonki|355|7.8|48.1|14|a10 p5 A25
34702|Ateriasalaatti, caesarsalaatti, juusto, caesarkastike, krutonki|203|8.6|8.3|15|a250 p200 A300
34703|Jauhelihakeitto, sika-nauta, kevyt jauheliha|51|4.1|3.8|1.9|d100 a350 r15 p200 A400
34704|Kaakaojuoma, sokeroitu, kevytmaito ja vesi|37|1.8|5.1|1|d100 a250 r15 t5 p170 A450
34705|Omenapiirakka, pehmeä pohja, kevytmaito|223|4.3|32.7|7.9|k90 s50 i130 a120 p80 A160
34706|Broileripata, tomaattinen|53|5.9|3|1.6|d100 a300 p200 A400
34707|Broilerikeitto, tomaattinen|55|5|4.3|1.6|d100 a350 r15 p200 A400
34708|Jauhelihakastike, tomaattinen, lampaanliha, suurustamaton|144|10.4|3.3|9.7|d100 a180 r15 t5 p100 A250
34709|Naudanliha-nuudeliwokki, wokkivihannekset|154|10.1|12.1|6.8|a350 p300 A400
34710|Keksi, lusikkaleipä ilman täytettä|490|5.3|54.8|27.5|k5 a10 p5 A25
34711|Keksi, lusikkaleipä|416|4|53.6|20.3|k20 a60 p20 A100
34712|Viineri, hilloviineri, vesi, leipomo|362|5.7|37.9|20.6|k80 s40 i105 a55 p35 A105
34713|Makaroni, täysjyvä|303|11.3|54.3|2.2|d55 a70 r7.5 p55 A80
34714|Makaroni, täysjyvä, keitetty, suolaa|89|3.4|16|0.6|d65 a175 r11 p135 A200
34715|Makaroni, täysjyvä, keitetty, suolaton|91|3.4|16.3|0.6|d65 a175 r11 p135 A200
34716|Maito, täysmaito, rasvaa 3 %, laktoositon maitojuoma, ei lisätty d-vitamiinia|60|3.2|4.8|3|d100 a200 r15 t5 p150 A400
34717|Täytetty leipä, patonki, kylmäsavulohi, kananmuna, salaatti|238|11.7|18.8|12.2|a250 p170 A320
34718|Täytetty leipä, ciabatta, broileri, caesar-kastike|221|9.7|19.4|11.4|a250 p170 A320
34723|Täytetty leipä, patonki, naudanpaisti, moniviljapatonki|232|14.5|19.4|9.8|a250 p170 A320
34724|Sekaleipä, juuresleipä, palsternakka ja porkkana, fazer|283|11.4|42.1|5.5|v38 a30 p20 A40
34726|Sekaleipä, juuresleipä, punajuuri ja porkkana, fazer|275|11.3|41.4|5|v38 a30 p20 A40
34727|Ruisleipä, juuresleipä, ruis, kesäkurpitsa ja palsternakka, fazer|251|13|38.2|1.8|k35 v35 a35 p20 A50
34728|Ruisleipä, vatsaystävällinen ruis, fazer|287|10|43.1|5.8|v28 a30 p20 A45
34738|Mantelijuoma, makeuttamaton, alpro|12|0.5|0.1|1|d100 a170 r15 t5 p100 A270
34743|Papu, härkäpapu, kuivattu, härkäpapurouhe|331|28.5|42.2|1.9|a37.5 p30 A45
34752|Tuorejuusto, mascarpone, rasvaa 38 %|368|5|2.8|38|d100 a15 r15 p7 A25
34762|Tuorejuusto, rasvaa 15 %, maustamaton, laktoositon|178|8.1|2.8|15.1|d100 a15 r15 p7 A25
34764|Tuorejuusto, rasvaa 25%, maustamaton, laktoositon|258|6.3|2.7|25|d100 a15 r15 p7 A25
34765|Tuorejuusto, rasvaa 20 %, maustamaton|211|4.1|3.7|20|d100 a15 r15 p7 A25
34783|Kaakaojuoma, sokeriton, vesi|13|0.7|0.4|0.8|d100 a250 r15 t5 p170 A450
34786|Jogurtti, juotava, benecol tehojuoma aurinkoinen, rasvaa 2,1 %, kasvistanoleja|59|2.8|7|2.1|k67.5 v67.5 d100 a67.5 r15 t5 p33 A135
34790|Jogurtti, juotava, benecol tehojuoma, rasvaa 2,1 %, kasvistanoleja|58|2.7|6.6|2.1|k67.5 v67.5 d100 a67.5 r15 t5 p33 A135
34794|Soijavälipala, juotava, benecol tehojuoma, rasvaa 2,9 %, kasvistanolia|48|1.4|3.8|2.9|v65.5 d100 a65.5 r15 t5 p33 A130
34797|Makeinen, salmiakkipastilli, sokeriton|191|0.1|0|0.2|k0.5 a80 p30 A140
34802|Makeutusaine, hermesetas gold, sakariinia, aspartaamia ja syklamaattia|256|63|0|0|k0.1 a0.3 t0.5 p0.1 A0.5
34805|Makeutusaine, nestemäinen, hermesetas liquid, sakariini ja syklamaatti|0|0|0|0|k0.1 a0.3 t0.5 p0.1 A0.5
34807|Salaatti, hölskytyskurkku, tillikurkku|29|0.8|5.4|0.1|d60 a125 p50 A150
34810|Jauhelihakastike, sika-nauta, ruoanvalmistukerma|256|12.1|2|21.9|d100 a180 r15 t5 p100 A250
34822|Ruisleipä, reissumies, tosi tumma, oululainen, fazer|241|11|37.5|3.1|v35 a35 p20 A70
34826|Muro, kauramuro, cheerios, nestle|385|10.9|66.6|6.3|a30 p25 A35
34831|Suklaakonvehti, suklaatäyte|414|6.1|57.3|17.3|k8 a30 p15 A100
34833|Ruisleipä, taikaruis porkkanaviipale, vaasan|267|10.9|38.8|5.6|k35 v35 a35 p20 A50
34835|Täysmehu, puolukkatäysmehu|44|0.5|8.9|0.7|d100 a200 r15 t5 p150 A300
34839|Soijajuoma, alpro soya vanilla, kalsiumia ja vitamiineja|55|3|6.5|1.7|d100 a200 r15 p150 A400
34841|Juusto, polar 15 % rasvaa, vähemmän suolaa, valio|259|30|0|15|k8 v11 s4 i12 a8 p4 A15
34842|Sekaleipä, sämpylä, härkäpapusämpylä, primula|283|11|45|5.1|v60 a30 p20 A40
34844|Mantelijuoma, makeutettu, alpro|24|0.5|3|1|d100 a170 r15 t5 p100 A270
34845|Kookosjuoma, kookospähkinäjuoma, vitaminoitu, alpro|22|0.3|2.6|1.1|d100 a170 r15 t5 p100 A270
34846|Hasselpähkinäjuoma, vitaminoitu, alpro|28|0.3|3.1|1.5|d100 a170 r15 t5 p100 A270
34848|Kilohaili, tuore|152|17.6|0|9.1|k20 s13 i40 a160 p100 A215
34849|Lohipiirakka, kylmäsavulohi, muropohja|249|10.9|12.3|17|k115 s80 i150 a120 p80 A160
34850|Lohipiirakka, lämminsavulohi, parsakaali, muropohja|243|9|14.2|16.2|k115 s80 i150 a120 p80 A160
34851|Grillimakkara, bratwursti, paistettu ilman rasvaa|345|15.3|0|32|a100 p50 A200
34852|Grillimakkara, bratwursti, paistettu rasvassa|368|14.5|0|34.9|a100 p50 A200
34853|Grillimakkara, lihaisa, paistettu rasvassa|328|15|0.9|29.8|a100 p50 A200
34854|Grillimakkara, lihaisa, paistettu ilman rasvaa|303|15.8|0.9|26.6|a100 p50 A200
34855|Grillimakkara, kevyt, paistettu rasvassa|231|13.4|4.9|16.1|a100 p50 A200
34856|Grillimakkara, kevyt, paistettu ilman rasvaa|201|14.1|5.2|12.2|a100 p50 A200
34857|Grillimakkara, juustoinen, paistettu rasvassa|307|11.5|9.8|22.7|a100 p50 A200
34858|Grillimakkara, juustoinen, paistettu ilman rasvaa|281|12.1|10.3|19.2|a100 p50 A200
34859|Grillimakkara, juustoinen, uunissa|271|11.7|9.9|18.5|a100 p50 A200
34862|Maito, rasvaton, valio profeel voimamaitojuoma, d-vitamiinia 1 ug, laktoositon|34|5|3.1|0.1|d100 a200 r15 t5 p150 A400
34865|Yrtti, tuore, keskiarvo|26|2.7|0.9|0.5|d13 a2 r2 p0.5 A5
34870|Pyttipannu, kevytnakki, ei munaa|139|5.6|10.3|7.7|d55 a230 p120 A300
34871|Naudanliha-tofu-nuudeliwokki, wokkivihannekset|142|7.4|12|6.7|a350 p300 A400
34872|Pähkinäsekoitus, suolaton, paahdettu|635|16.5|7.6|58.8|d65 a50 r10 p20 A100
34876|Kaurajuoma, oatly ikaffe, lisätty kalsiumia ja vitamiineja,|60|1.4|6|3.2|d100 a200 r15 t5 p150 A400
34881|Mysli, hedelmä-pähkinämysli|372|8.7|53.4|11.3|d40 a25 r6 t3 p12 A40
34886|Kaurapuuro, rasvaton maito ja vesi, suolaton|67|3.3|10.3|1|d100 a230 r15 t5 p150 A320
34887|Kaurapuuro, kevytmaito ja vesi, suolaton|73|3.3|10.2|1.7|d100 a230 r15 t5 p150 A320
34888|Kaurapuuro, kevytmaito ja vesi, suolaa|72|3.3|10.2|1.7|d100 a230 r15 t5 p150 A320
34889|Kaurapuuro, rasvaton maito ja vesi, suolaa|67|3.3|10.2|1|d100 a230 r15 t5 p150 A320
34893|Härkis, härkäpapuvalmiste|210|17|13.1|9|d55 a75 r9 p60 A90
34898|Mysli, härkäpapugranola|415|20|51.6|11.9|d50 a25 r7.5 t2.5 p12 A40
34902|Mifu, paistettava ruokarae, laktoositon|94|13.9|2.4|3.1|d85 a15 r9.5 t4 p7 A25
34903|Pasta, täytepasta, pelmeni, jauhelihatäyte|291|15.6|21.6|15.6|k75 a80 p40 A130
34904|Kampanisu|381|6.5|46.8|18.1|k40 s20 i50 a55 p35 A105
34905|Riisi-ohraseos|344|8.2|71.1|1.5|d78 a70 p50 A100
34906|Riisi-ohraseos, keitetty, suolaa|148|3.5|30.5|0.7|a110 p70 A150
34907|Riisi-ruisseos|341|8.2|65.5|2.6|d78 a70 p50 A100
34908|Riisi-ruisseos, keitetty, suolaa|146|3.5|28.1|1.1|a110 p70 A150
34909|Nyhtökaura|212|30.9|9.2|5|a100 p60 A200
34914|Rasvaseos 60%, benecol voi & rypsi|536|0.7|0.7|60|d95 a6 r14 t4.5 p3 A10
34924|Rasvaseoslevite 70%, flora & voi normaalisuolainen|626|0.5|0.5|70.3|d95 a6 r14 t4.5 p3 A10
34927|Kasvirasvalevite 39 %, lätta original|352|0.2|1.5|39|d95 a6 r14 t4.5 p3 A10
34929|Hedelmäjuoma, mehu-maitojuoma, rasvaton, gefilus, vitaminoitu, laktoositon|43|0.8|9.6|0.1|d100 a200 r15 t5 p150 A300
34932|Rasvaseoslevite 70%, creme bonjour voi & rypsiöljy, normaalisuolainen|626|0.5|0.5|70.3|d95 a6 r14 t4.5 p3 A10
34942|Kasvirasvalevite 75 %, keiju rypsi|668|0.5|0.7|75|d95 a6 r14 t4.5 p3 A10
34944|Kasvirasvalevite 55 %, keiju rypsi|486|0|0|55|d95 a6 r14 t4.5 p3 A10
34948|Margariini 60%, keiju alentaja|531|0|0|60|d95 a6 r14 t4.5 p3 A10
34951|Kaura-ruispuuro, vesi, suolaa|42|1.4|7|0.6|d100 a230 r15 t5 p150 A320
34952|Grillimakkara, juustoinen, grillattu|251|10.8|9.2|17.1|a100 p50 A200
34953|Kaakaojuoma, sokeroitu, täysmaito|85|3.6|8.1|4.2|d100 a250 r15 t5 p170 A450
34954|Makaronilaatikko, liha-makaronilaatikko, naudanpaisti, rasvaton maito, tumma|101|8.2|9.1|3.2|a300 p250 A350
34955|Makaronilaatikko, liha-makaronilaatikko, sika-nauta, rasvaton maito, tumma|120|7.5|9|5.9|a300 p250 A350
34956|Makaronilaatikko, liha-makaronilaatikko, naudanliha, rasvaton maito, tumma|113|7.8|9|4.8|a300 p200 A400
34957|Lihapata, lampaanliha, lihaliemi, porkkana, öljy|136|7.9|2.7|10.4|d100 a200 r15 t5 p150 A250
34958|Liha-kasvispata, naudanlapa, peruna|80|9.5|5.9|1.7|a325 p300 A350
34959|Liha-kasvispata, lampaanliha, peruna|128|7.5|5.9|8.1|a325 p300 A350
34960|Moussaka, jauheliha-munakoisovuoka, naudanliha|96|4.4|7.6|5|d100 a300 p220 A350
34961|Moussaka, jauheliha-munakoisovuoka, naudanpaisti|90|4.6|7.6|4.3|d100 a300 p220 A350
34962|Moussaka, jauheliha-munakoisovuoka, lampaanliha|94|4.3|7.6|4.8|d100 a300 p220 A350
34963|Kaalipata, jauheliha, naudanpaisti, riisi|78|5.3|5.6|3.5|d100 a300 r15 p250 A350
34964|Rasvaseoslevite 75%, ingmariini, normaalisuolainen, laktoositon|663|0.3|0.6|74.6|d95 a6 r14 t4.5 p3 A10
34965|Makaronilaatikko, liha-makaronilaatikko, broileri, rasvaton maito,tumma makaroni|103|9.5|7.8|3.5|a300 p250 A350
34966|Rasvaseoslevite 72%, oivariini, pehmeästi levittyvä, vl|641|0.3|0.7|72|d95 a6 r14 t4.5 p3 A10
34970|Rasvaseos 40%, valio better rahkariini, vl|384|3.6|3.3|40|d95 a6 r14 t4.5 p3 A10
34971|Kaurakuitunen, kaurarouhe|257|7.2|16.1|3.3|d60 a25 r9 p15 A35
34972|Oliivi, keskiarvo, kivetön, suolaliemessä, vihreä|146|1|0|15.3|k4 d30 a20 p10 A50
34974|Soijavälipala, alpro go on, hapatettu, maustamaton, rasvaa 3,6 %|68|6.2|2.5|3.4|d100 a200 r15 t5 p150 A250
34975|Soijavälipala, alpro go on, hapatettu, maustettu, rasvaa 2,9 %|85|5|9.1|2.9|d100 a200 r15 t5 p150 A250
34976|Munkki, hilloa, leipomo|290|5|44.5|9.6|k90 s80 i125 a80 p35 A105
34977|Kinkkupasta|116|5.9|11.6|4.6|d100 a300 r15 p250 A350
34978|Papadum, intialainen leipä, näkkileipä|326|14.7|28.2|16.5|k10 s5 i15 a15 p5 A30
34979|Sekaleipä, nyrkkirieska, ohra, kotitekoinen|182|4.6|35.8|1.1|k50 s35 i125 a50 p30 A70
34980|Juusto, polar, 20 % rasvaa, valio|305|30.3|0|20.1|k8 s4 i12 a8 p4 A15
34981|Hampurilainen, lohihampurilainen|266|10.3|14.4|19.1|a250 p175 A395
34982|Hampurilainen, jauhelihapihvi, pekoni, vehnäsämpylä|209|10.7|13.2|12.9|a250 p175 A395
34983|Heraproteiinikonsentraatti|394|75|9|6|a15 p5 A30
34984|Kaakaojuoma, valio play maitokaakaojuoma, laktoositon|62|3.2|9.5|1|v250 d100 a200 r15 t5 p100 A400
34985|Kahvijuoma, kylmä, maitokahvijuoma, d-vitamiinia, laktoositon|55|3.1|8|1|v250 d100 a250 r15 t5 p125 A500
34986|Kahvijuoma, kylmä, maitokahvijuoma, rasvaa 1,8 %, laktoositon|62|2.9|8.4|1.8|v250 d100 a250 r15 t5 p125 A500
34988|Kivennäisvesi, mehu-kivennäisvesi|16|0|3.8|0|d100 a300 r15 t5 p170 A500
34989|Vitamiinivesi, vitamin well, fruktoosia|17|0|4.2|0|v500 d100 a300 r15 t5 p170 A500
34990|Ateriankorvike, heraproteiinijauhe, 74 % proteiinia|390|74.2|8.9|5.9|d30 a30 r4.5 p20 A40
34991|Ateriankorvike, heraproteiinijauhe, 85 % proteiinia|359|85|1.2|1|d37 a40 p20 A30
34992|Ateriankorvike, proteiinipatukka, keskiarvo, n. 20 % proteiinia|206|22.9|4.2|6|k60 s30 i80 a60 p27 A85
34994|Mysli, ei lisättyä sokeria|348|10.8|55.5|6.4|d45 a25 r7 t3 p12 A40
34995|Smoothie, marja/hedelmä-rahkajuoma, rahka ja maito|59|4.3|8.4|0.3|d100 a200 r15 t5 p100 A300
34996|Ateriankorvike, soijaproteiinijauhe, n. 80 % proteiinia|355|82.7|1.4|0.5|a30 p20 A40
34997|Ateriankorvike, heraproteiinijauhe, n. 90 % proteiinia|403|92.5|2.7|0.4|a25 p20 A30
34998|Profeel proteiinijuoma, sokeroimaton, valio, d-vitamiinia 1 ug|58|8.1|3.6|1|v250 d100 a250 r15 t5 p170 A400
34999|Urheilujuoma, palautusjuoma, gainomax|105|7.9|16.7|0.5|v250 d100 a250 r15 t5 p125 A500
35000|Urheilujuoma, proteiinijuoma, protein shake, fast|63|10|4.6|0.3|v500 d100 a500 r15 t5 p250 A750
35001|Voi, laktoositon, vähäsuolainen|727|1.2|0.8|81.3|d95 a6 r14 t4.5 p3 A10
35002|Urheilujuoma, proteiinijuoma, protein smoothie, fast|43|7.6|1.7|0.6|v330 d100 a330 r15 t5 p170 A500
35003|Ateriankorvike, heraproteiinivälipalajauhe, profeel, 44 % proteiinia|381|44|44.1|2.6|a50 p30 A70
35004|Urheilujuoma, proteiinijuoma, rasvaa 1,6 %|83|8|8.6|1.6|d100 a300 r15 t5 p170 A500
35005|Välipalapatukka, raakapatukka, bare bar|397|9.8|42.6|18|k40 v40 a40 p20 A80
35006|Kasviöljyvalmiste, juokseva, 70%, keskiarvo|619|0|0|70|d95 a6 r14 t4.5 p3 A10
35007|Ateriankorvike, proteiinipatukka, 30 % proteiinia, kuitua, soft bar|286|33.1|3.6|8.1|k60 v60 s30 i80 a60 p27 A85
35008|Margariini 60%, rainbow/pirkka,/x-tra laktoositon|534|0.9|0|60|d95 a6 r14 t4.5 p3 A10
35009|Margariini 60%, pirkka, suolainen|534|0.9|0|60|d95 a6 r14 t4.5 p3 A10
35011|Ateriankorvike, energiapatukka, vitaminoitu, keskiarvo|389|8.8|59|11.4|k60 s30 i80 a60 p27 A85
35012|Ateriankorvike, proteiinipatukka, keskiarvo, n. 40 % proteiinia|375|40.4|11.6|10.3|k60 s30 i80 a60 p27 A85
35013|Ateriankorvike, heraproteiinijauhe, n. 40 % proteiinia|371|40.1|44.3|3.2|d50 a60 p30 A80
35018|Hampurilainen, vuohenjuustohampurilainen, rouhesämpylä|276|10.5|17.8|17.8|k200 a200 p100 A300
35034|Leipärasva, keskiarvo|553|0.4|0.8|61.6|d95 a6 r14 t4.5 p3 A10`;
