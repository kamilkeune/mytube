/* ------------------------------------------------------------------
   MyTube: kanały i filmy. Tu dodajesz nowe rzeczy, index.html zostaje.

   KANAŁ:  id = identyfikator kanału (UC...), u = nazwa po @, n = nazwa, t = temat, j = język, o = opis, a = zdjęcie
   FILM:   id = końcówka linku YouTube, k = kanał (u) albo a = autor, t = temat, czas = długość,
           w = wyświetlenia (stan z 30.12.2026), d = data dodania, o = opis, skad = kto poleca
------------------------------------------------------------------- */
window.MYTUBE = {
TEMATY: ["AI","Biznes","Rozmowa i negocjacje","Pieniądze","Psychologia i życie","Piłka","Historia"],

KANALY: [
  {id:"UClHVl2N3jPEbkNJVx-ItQIQ",u:"HealthyGamerGG",n:"HealthyGamerGG",t:"Psychologia i życie",j:"en",o:"Dr K, psychiatra, o motywacji, nawykach i głowie.",a:"https://yt3.googleusercontent.com/8oCkSrvzv9WY-nc8y-JB-mAcrthopmS3FljCmSNsJasWx_TUo1okgSiwP6mkwJeo3lF3Usiv6jk=s176-c-k"},
  {id:"UCEm0MAqM_Jsyq_iDvJ8H34w",u:"cwiakalayt",n:"Tomasz Ćwiąkała",t:"Piłka",j:"pl",o:"Długie rozmowy i odcinki o piłce, głównie hiszpańskiej i polskiej.",a:"https://yt3.googleusercontent.com/QYxyN7SCk8IZmCDguF7dum-dydGa5MYiD2ZYbZmAZsFOkbMe9FkQjBMg0AuDqzJ_gizaTr8AOgY=s176-c-k"},
  {id:"UCwAnu01qlnVg1Ai2AbtTMaA",u:"JeffSu",n:"Jeff Su",t:"AI",j:"en",o:"AI w zwykłej pracy biurowej, krótko i praktycznie.",a:"https://yt3.googleusercontent.com/fHDMaIjQYS0XTz17AL-iIxdfyrGJfLliAJTQmJE931P1OareLsLIvFeJDcDtI3QpkD9HLnvI7Gw=s176-c-k"},
  {id:"UCRYY7IEbkHLH_ScJCu9eWDQ",u:"howiaipodcast",n:"How I AI",t:"AI",j:"en",o:"Ludzie pokazują na ekranie, do czego naprawdę używają AI.",a:"https://yt3.googleusercontent.com/Thb55I_2ftuHK444SorBJEAzzYR5t49TeApTM-_jKE637yrRWZfsANTUGX179l12PuidNijpOA=s176-c-k"},
  {id:"UCV03SRZXJEz-hchIAogeJOg",u:"claude",n:"Claude",t:"AI",j:"en",o:"Oficjalny kanał Claude: wdrożenia, Claude Code i nowości.",a:"https://yt3.googleusercontent.com/_AYZE3VGGjlD8tLScyYLu9jQ_mUQYpCoeUNb4mP1hjGO-xaZr5_X4bhL3Zv9wHdnuU4rnycSTg=s176-c-k"},
  {id:"UCXUPKJO5MZQN11PqgIvyuvQ",u:"AndrejKarpathy",n:"Andrej Karpathy",t:"AI",j:"en",o:"Jak działają modele językowe i jak z nich korzystać, od podstaw.",a:"https://yt3.googleusercontent.com/ytc/AIdro_nDvyq2NoPL626bk1IbxQ94SfQsD-B0qgZchghtQNkLWoEz=s176-c-k"},
  {id:"UCTTZqMWBvLsUYqYwKTdjvkw",u:"MateuszChrobok",n:"Mateusz Chrobok",t:"AI",j:"pl",o:"AI i cyberbezpieczeństwo po polsku.",a:"https://yt3.googleusercontent.com/9oYhrZgBoRBwVNxLZOLgztnsBkO5s9_THytWLfz3-IdzIKQv87vtCkMoqV3O4QqoSQ-N9peOag=s176-c-k"},
  {id:"UC6t1O76G0jYXOAoYCm153dA",u:"LennysPodcast",n:"Lenny's Podcast",t:"Biznes",j:"en",o:"Budowanie produktów i firm, rozmowy z praktykami.",a:"https://yt3.googleusercontent.com/Wk7-4UW17JqDXgVWDiE7s1gJxDkt_UwNa2oNw8OYRwc9deiCv2V2fFAdNgByDi0K9AAF0YMj=s176-c-k"},
  {id:"UCcefcZRL2oaA_uBNeo5UOWg",u:"ycombinator",n:"Y Combinator",t:"Biznes",j:"en",o:"Startupy: pierwsi klienci, produkt, wzrost.",a:"https://yt3.googleusercontent.com/dGyATx87Fp_s1nZvnupUFSnMqbAPZ6nqRby9Esk1m6YE41iBq-9Z8iGoIgHTCT9SiDBUpP2V=s176-c-k"},
  {id:"UCyFqFYfTW2VoIQKylJ04Rtw",u:"AcquiredFM",n:"Acquired",t:"Biznes",j:"en",o:"Kilkugodzinne historie wielkich firm.",a:"https://yt3.googleusercontent.com/s0dn9A2roEyYBJKf2fC0RLykmjDdD-cqV-H-htL8fVgBzMegI0QJ3qJzr3hDoTbyk_BJ93XW=s176-c-k"},
  {id:"UCjHJwETvfm2y9vPIyJpVgZA",u:"PrzygodyPrzedsiebiorcow",n:"Przygody Przedsiębiorców",t:"Biznes",j:"pl",o:"Rozmowy z polskimi właścicielami firm.",a:"https://yt3.googleusercontent.com/4zUIeIkeGj0CcEm5hgYJfFqBK7Ev_wEXA3SqCEQyznt4j7kzc_28-wGjgNx7ENORx3qetqnVeA=s176-c-k"},
  {id:"UC6Dr887Gwr5BxbpxuCG4WuQ",u:"gregalbrechtpodcast",n:"Greg Albrecht Podcast",t:"Biznes",j:"pl",o:"Jak rosną i zmieniają się polskie firmy.",a:"https://yt3.googleusercontent.com/xr-MKEsZ3xjOGBRcTiN7ZGYZkCy3b9RV-0r6CdquTj-KDGCs8-gMXWnBME6i3PGGQZU97q7Viw=s176-c-k"},
  {id:"UCLtTf_uKt0Itd0NG7txrwXA",u:"tkppodcast",n:"The Knowledge Project",t:"Psychologia i życie",j:"en",o:"Decyzje, skupienie i praca ludzi z najwyższej półki.",a:"https://yt3.googleusercontent.com/d8EN-Da_uCO4t4CfSyCyq2qY2ftFdc38tcBhDbYmb0OHme3VPpONBVrDtKIotZWJWfQTM_FO=s176-c-k"},
  {id:"UCQ-rrUCsJLNjFdPtKq0YOfA",u:"founderspodcast1",n:"Founders Podcast",t:"Biznes",j:"en",o:"Biografie założycieli firm i lekcje z nich.",a:"https://yt3.googleusercontent.com/ytc/AIdro_lnDJvTByS2c3hwZRqo4Fd7O6iHjqEZXOLkj5h5SBT4rRc=s176-c-k"},
  {id:"UCT6Y5JJPKe_JDMivpKgVXew",u:"FallofCivilizations",n:"Fall of Civilizations",t:"Historia",j:"en",o:"Jak upadały wielkie cywilizacje. Dokumenty na długi wieczór.",a:"https://yt3.googleusercontent.com/ytc/AIdro_k3dNbc-PV4Gj_I6bSZ6tvmha1C36aFFbQFuLBEaMgP_Q=s176-c-k"},
  {id:"UCUYK0BJZF3yNb2fw1EdAXUQ",u:"restishistorypod",n:"The Rest Is History",t:"Historia",j:"en",o:"Dwóch historyków opowiada o ludziach i wydarzeniach.",a:"https://yt3.googleusercontent.com/Ev51Q_PB8htfXMvYKaA8auCNUqwgpmcx2JqdWHTYt_ZugQOjaNuVWJlX26Fzl9eP1Mb4JoUL64U=s176-c-k"}
],

FILMY: [
  /* AI: jak lepiej używać i co można zrobić */
  {id:"0_dSWLOHKng",k:"JeffSu",t:"AI",tytul:"My Simple Claude System (for normal people)",czas:"21:17",w:"454 tys.",d:"2026-04-28",o:"Prosty układ pracy z Claude dla osób nietechnicznych. Dobry na początek."},
  {id:"z9rdrNrkvDY",k:"JeffSu",t:"AI",tytul:"Learn 80% of Claude in Under 20 Minutes",czas:"18:54",w:"1,6 mln",d:"2026-04-07",o:"Najważniejsze funkcje Claude w jednym filmie."},
  {id:"Ck_0F6BGSP0",k:"JeffSu",t:"AI",tytul:"Claude Changed Completely: Here's What Matters (in 2027)",czas:"16:18",w:"381 tys.",d:"2026-12-22",o:"Co zmieniło się w Claude pod koniec 2026 roku."},
  {id:"9Hwanevuhd8",k:"JeffSu",t:"AI",tytul:"6 Insanely Practical AI Tips (in 18 minutes)",czas:"18:09",w:"216 tys.",d:"2026-11-10",o:"Sześć praktycznych sposobów na lepsze używanie AI."},
  {id:"_uXnyhrqmsU",k:"JeffSu",t:"AI",tytul:"NotebookLM Changed Completely: Here's What Matters (in 2026)",czas:"20:30",w:"388 tys.",d:"2026-03-17",o:"Do czego używać NotebookLM."},
  {id:"msFxQ7OYPj8",k:"JeffSu",t:"AI",tytul:"How I'd Learn AI From Scratch in 2026 (skip the useless 80%)",czas:"13:16",w:"586 tys.",d:"2026-06-09",o:"W jakiej kolejności uczyć się AI i co pominąć."},
  {id:"EWvNQjAaOHw",k:"AndrejKarpathy",t:"AI",tytul:"How I use LLMs",czas:"2:11:12",w:"3,1 mln",d:"2025-02-27",o:"Jeden z najbardziej znanych badaczy AI pokazuje, jak sam korzysta z modeli na co dzień."},
  {id:"zjkBMFhNj_g",k:"AndrejKarpathy",t:"AI",tytul:"[1hr Talk] Intro to Large Language Models",czas:"59:48",w:"4,6 mln",d:"2023-11-22",o:"Jak działają modele językowe, bez matematyki. Najlepszy start, żeby rozumieć, a nie zgadywać."},
  {id:"wdyOjcCj2hw",k:"howiaipodcast",t:"AI",tytul:"Claude Code + Obsidian: My family's AI brain",czas:"34:15",w:"22 tys.",d:"2026-11-11",o:"Claude Code połączony z notatkami w Obsidianie."},
  {id:"uXWFncEexBQ",k:"howiaipodcast",t:"AI",tytul:"He runs Copilot at Microsoft. Here's how he actually uses it",czas:"20:25",w:"8,8 tys.",d:"2026-12-23",o:"Szef Copilota pokazuje, jak sam z niego korzysta."},
  {id:"hnCoQ5wB-GU",k:"howiaipodcast",t:"AI",tytul:"I tested 4 AI agents on 9 real tasks. Here's who won.",czas:"35:10",w:"281 tys.",d:"2026-10-28",o:"Cztery agenty AI sprawdzone na dziewięciu prawdziwych zadaniach."},
  {id:"keqwPfcIDgU",k:"howiaipodcast",t:"AI",tytul:"Who's actually using AI at work? Ask Claude Code",czas:"38:43",w:"8,9 tys.",d:"2026-12-09"},
  {id:"H7RaHot-U7s",k:"claude",t:"AI",tytul:"Running agents across Uber",czas:"11:47",w:"61 tys.",d:"2026-12-18",o:"Jak duża firma używa agentów AI w wielu zespołach."},
  {id:"2xyHPCPMnuw",k:"MateuszChrobok",t:"AI",tytul:"Twoje AI pisze CV, ich AI je czyta. Kto naprawdę decyduje o rekrutacji?",czas:"1:11:04",w:"23 tys.",d:"2026-10-21",o:"AI po obu stronach rekrutacji. Gość: Paweł Moszyński."},
  {id:"VB0q9mEDpgw",k:"MateuszChrobok",t:"AI",tytul:"On już TO o Tobie wie. ChatGPT profiluje użytkowników.",czas:"15:05",w:"77 tys.",d:"2026-11-08"},
  {id:"GHFCqU0a2kU",k:"MateuszChrobok",t:"AI",tytul:"Maskotka AI. Co może pójść nie-tak?",czas:"33:45",w:"183 tys.",d:"2026-12-20"},

  /* Biznes */
  {id:"MT4Ig2uqjTc",k:"ycombinator",t:"Biznes",tytul:"Eric Migicovsky: How to Talk to Users",czas:"31:37",w:"489 tys.",d:"2019-07-25",o:"Jak pytać klienta o jego problem, a nie o opinię na temat Twojego pomysłu. Pięć pytań na pierwszą rozmowę.",
   skad:[["Colby College, Halloran Lab","https://web.colby.edu/halloran-lab-learning/?p=222"],["eChai Ventures","https://echai.ventures/startingup/r/how-to-talk-to-users--a1-r031"],["Shengyu Chen, Medium","https://medium.com/@shengyuchen/how-to-talk-to-users-bd6ba2dae896"]]},
  {id:"1hHMwLxN6EM",k:"ycombinator",t:"Biznes",tytul:"Michael Seibel: How to Plan an MVP",czas:"13:50",w:"853 tys.",d:"2019-08-01",o:"Jak wyciąć pierwszą wersję produktu do minimum i szybko pokazać ją ludziom.",
   skad:[["Glasp, 10 filmów YC","https://glasp.co/posts/10-y-combinator-videos-every-founder-should-watch"],["eChai Ventures","https://echai.ventures/startingup/r/how-to-plan-an-mvp--c-r01"],["Hacker News, 2023","https://news.ycombinator.com/item?id=34721536"]]},
  {id:"6fQHLK1aIBs",a:"YC Root Access",t:"Biznes",tytul:"Keith Rabois: How to Operate",czas:"46:39",w:"307 tys.",d:"2014-11-06",o:"Były COO Square o codziennym prowadzeniu firmy: upraszczaniu, delegowaniu i doborze ludzi.",
   skad:[["Colby College, Halloran Lab","https://web.colby.edu/halloran-lab-learning/?p=350"],["Hacker News, 2020","https://news.ycombinator.com/item?id=23440781"],["George Mack, 19 lekcji","https://threadreaderapp.com/thread/1030180759380869121.html"]]},
  {id:"asPA1ke_c8c",k:"LennysPodcast",t:"Biznes",tytul:"88 minutes on the basics of building anything | Jeff Patton",czas:"1:17:28",w:"70 tys.",d:"2026-12-13"},
  {id:"hRtmV1mCBSE",k:"LennysPodcast",t:"Biznes",tytul:"Why \u201Ceveryone becoming a builder\u201D isn't working",czas:"1:21:38",w:"141 tys.",d:"2026-11-22"},
  {id:"B73FE9Pypt0",k:"ycombinator",t:"Biznes",tytul:"How To Build The Future: Supabase",czas:"54:01",w:"30 tys.",d:"2026-11-30"},
  {id:"6Kq5e49MD6U",k:"AcquiredFM",t:"Biznes",tytul:"The Home Depot: How America's aging houses built the best stock of the last 45 years",czas:"3:35:04",w:"88 tys.",d:"2026-09-13"},
  {id:"JVO8roYiNXM",k:"AcquiredFM",t:"Biznes",tytul:"Ferrari: What happens when you staple a luxury brand to a sports team?",czas:"3:59:19",w:"92 tys.",d:"2026-04-13"},
  {id:"yXIslbxmYyE",k:"PrzygodyPrzedsiebiorcow",t:"Biznes",tytul:"Dlaczego firmy bankrutują? Księgowi o błędach w finansach",czas:"59:55",w:"31 tys.",d:"2026-11-29"},
  {id:"81ixnNRtdOI",k:"PrzygodyPrzedsiebiorcow",t:"Biznes",tytul:"Jak przygotować dział sprzedaży na AI? Procesy, CRM i nawyki handlowców",czas:"1:11:50",w:"27 tys.",d:"2026-11-11"},
  {id:"fucz--jrwjM",k:"gregalbrechtpodcast",t:"Biznes",tytul:"Zespół ze 140 do 40 osób, a firma rosła. Jak przygotował exit? | Paweł Sieczkiewicz",czas:"1:20:34",w:"4,3 tys.",d:"2026-12-27"},
  {id:"Qqsm6It_5ac",k:"gregalbrechtpodcast",t:"Biznes",tytul:"Psycholog biznesu: Jakie demony siedzą w głowach przedsiębiorców? | Dawid Straszak",czas:"1:30:02",w:"26 tys.",d:"2026-10-16"},
  {id:"v9KYuIrJnZA",k:"founderspodcast1",t:"Biznes",tytul:"The Tycoons: Carnegie, Rockefeller, Gould & Morgan",czas:"53:57",w:"479 tys.",d:"2026-10-13"},
  {id:"_DSOxu2tLVY",k:"founderspodcast1",t:"Biznes",tytul:"The Most Inspiring Autobiography I've Ever Read: Chung Ju-yung",czas:"49:18",w:"239 tys.",d:"2026-11-19"},

  /* Rozmowa i negocjacje */
  {id:"guZa7mQV1l0",a:"Talks at Google",t:"Rozmowa i negocjacje",tytul:"Chris Voss: Never Split the Difference",czas:"50:43",w:"2,1 mln",d:"2016-05-27",o:"Były negocjator FBI pokazuje, jak pytaniami i empatią prowadzić zwykłe negocjacje.",
   skad:[["Glasp, 10 filmów o negocjacjach","https://glasp.co/posts/10-best-youtube-videos-to-master-negotiation"],["eChai Ventures","https://echai.ventures/startingup/from/talks-at-google"],["Hacker News, 2018","https://news.ycombinator.com/item?id=18099466"]]},
  {id:"Unzc731iCUY",a:"MIT OpenCourseWare",t:"Rozmowa i negocjacje",tytul:"Patrick Winston: How to Speak",czas:"1:03:42",w:"24 mln",d:"2019-12-20",o:"Słynny wykład z MIT o tym, jak mówić, żeby ludzie słuchali i zapamiętali.",
   skad:[["Hacker News, 2025","https://news.ycombinator.com/item?id=45095849"],["HackerNoon","https://hackernoon.com/the-mit-professors-guide-to-speaking-that-actually-works"],["SQLServerCentral","https://www.sqlservercentral.com/blogs/on-speaking-well"]]},
  {id:"eIho2S0ZahI",a:"TED",t:"Rozmowa i negocjacje",tytul:"Julian Treasure: How to Speak So That People Want to Listen",czas:"9:58",w:"52 mln",d:"2014-06-27",o:"Dziesięć minut o głosie i nawykach, przez które inni przestają nas słuchać.",
   skad:[["Speeko, najlepsze TED","https://speeko.co/blog/best-ted-talks"],["Victor Q, TED o komunikacji","https://buymeacoffee.com/infovictorq/the-best-ted-talks-to-level-up-your-communication-skill"],["Business Weekly, Tajwan","https://www.businessweekly.com.tw/career/blog/3007048"]]},
  {id:"R1vskiVDwl4",a:"TED",t:"Rozmowa i negocjacje",tytul:"Celeste Headlee: 10 Ways to Have a Better Conversation",czas:"11:44",w:"16 mln",d:"2016-03-08",o:"Dziesięć prostych zasad dobrej rozmowy od wieloletniej prowadzącej radiowej.",
   skad:[["Inc.","https://www.inc.com/kat-boogaard/5-ted-talks-that-will-make-you-a-better-communicat.html"],["The Enterprisers Project","https://enterprisersproject.com/node/8416"],["Yoodli, 10 najlepszych TED","https://app.yoodli.ai/blog/the-10-best-ted-talks-of-all-time"]]},
  {id:"xr7tUPuc7xA",k:"tkppodcast",t:"Rozmowa i negocjacje",tytul:"$1 Billion in 365 Days: The Habits of an Elite Closer",czas:"55:32",w:"448 tys.",d:"2026-10-13",o:"Rozmowa o nawykach świetnego sprzedawcy."},

  /* Pieniądze */
  {id:"PHe0bXAIuk0",a:"Principles by Ray Dalio",t:"Pieniądze",tytul:"How the Economic Machine Works",czas:"31:00",w:"161 mln",d:"2013-09-22",o:"Kredyt, cykle i produktywność w jednej animacji. Pół godziny zamiast podręcznika.",
   skad:[["InvestorPlace","https://investorplace.com/?p=720453"],["CMC Markets","https://www.cmcmarkets.com/en-au/stockbroking/learn/investing-fundamentals/10-best-investing-videos-to-watch"],["Dr Wealth","https://www.drwealth.com/top-investing-videos-on-youtube-that-you-can-learn-about-investing-without-paying-any-fees/"]]},
  {id:"2MHIcabnjrA",a:"Leyland Private Asset Management",t:"Pieniądze",tytul:"Warren Buffett na University of Florida, 1998",czas:"1:27:36",w:"569 tys.",d:"2013-07-02",o:"O charakterze, przewadze firmy i o tym, czego nie kupować. Głównie pytania i odpowiedzi.",
   skad:[["GuruFocus","https://www.gurufocus.com/news/412352"],["Jimmy's Journal","https://jimmysjournal.substack.com/p/the-8-interviews-that-will-make-you-a-better-investor"],["The Jerusalem Post","https://www.jpost.com/business/commentary/tips-from-a-billionaire-322847"]]},
  {id:"pqzcCfUglws",a:"BuffettMungerWisdom",t:"Pieniądze",tytul:"Charlie Munger: The Psychology of Human Misjudgment",czas:"1:16:22",w:"1,4 mln",d:"2013-01-13",o:"Lista odruchów, przez które rozsądni ludzie podejmują złe decyzje. Dobre do słuchania.",
   skad:[["James Clear","https://jamesclear.com/great-speeches"],["CMC Markets","https://www.cmcmarkets.com/en-au/stockbroking/learn/investing-fundamentals/10-best-investing-videos-to-watch"],["Jimmy's Journal","https://jimmysjournal.substack.com/p/the-8-interviews-that-will-make-you-a-better-investor"]]},
  {id:"1-TZqOsVCNM",a:"Naval",t:"Pieniądze",tytul:"Naval Ravikant: How to Get Rich",czas:"3:35:37",w:"15 mln",d:"2019-12-25",o:"Zebrane odcinki o budowaniu majątku: umiejętności, dźwignia i gra długoterminowa.",
   skad:[["Sam Jamieson, top 10 podcastów","https://samjamieson.substack.com/p/my-top-ten-podcast-episodes-of-all"],["Jake, Paragraph","https://paragraph.xyz/@jake/how-to-get-rich-naval-ravikant"],["Ask HN: najlepsze odcinki","https://news.ycombinator.com/item?id=42020350"]]},
  {id:"DgozY2GqWGo",k:"founderspodcast1",t:"Pieniądze",tytul:"The Mind of Warren Buffett",czas:"45:16",w:"69 tys.",d:"2026-12-09"},
  {id:"Cpq8y5HpcF4",k:"tkppodcast",t:"Pieniądze",tytul:"Bill Ackman: People are Going to Lose a Lot of Money",czas:"1:17:27",w:"1,5 mln",d:"2026-09-29"},

  /* Psychologia i życie */
  {id:"GvEfH2UAo44",k:"HealthyGamerGG",t:"Psychologia i życie",tytul:"Why Your Motivation Only Runs On Feeling Bad",czas:"39:42",w:"391 tys.",d:"2026-12-09"},
  {id:"8Px7Pv7ZdfU",k:"HealthyGamerGG",t:"Psychologia i życie",tytul:"Please Stop Treating Creative Burnout Like Laziness",czas:"1:33:03",w:"394 tys.",d:"2026-10-10"},
  {id:"Hll90rHfdhM",k:"HealthyGamerGG",t:"Psychologia i życie",tytul:"Why Planning Better Habits Fails ADHD",czas:"14:38",w:"1,1 mln",d:"2026-09-26"},
  {id:"DRDu3E-bJj0",k:"HealthyGamerGG",t:"Psychologia i życie",tytul:"Why Lazy Coworkers Get Promoted Over You",czas:"23:41",w:"235 tys.",d:"2026-10-24"},
  {id:"w_p-68aRdmc",k:"tkppodcast",t:"Psychologia i życie",tytul:"No.1 Flow Expert: How to Go From Zero Focus to Flow State",czas:"1:06:10",w:"234 tys.",d:"2026-10-27",o:"Rozmowa o tym, jak wejść w stan pełnego skupienia."},
  {id:"xmYekD6-PZ8",a:"Bill Gurley",t:"Psychologia i życie",tytul:"Bill Gurley: Runnin' Down a Dream",czas:"1:05:15",w:"283 tys.",d:"2019-03-09",o:"Jak zbudować karierę, której naprawdę się chce. Na przykładach ludzi, którzy doszli na szczyt.",
   skad:[["James Clear","https://jamesclear.com/great-speeches/runnin-down-a-dream-by-bill-gurley"],["Founders Podcast, odc. 413","https://www.podbean.com/media/share/dir-gscg8-2b974676"],["17000 credits","https://17000credits.substack.com/p/runnin-down-a-dream"]]},
  {id:"UF8uR6Z6KLc",a:"Stanford",t:"Psychologia i życie",tytul:"Steve Jobs: przemówienie na Stanfordzie, 2005",czas:"15:04",w:"49 mln",d:"2008-03-07",o:"Trzy historie: o łączeniu kropek, o stracie i o tym, że czas jest ograniczony.",
   skad:[["James Clear","https://jamesclear.com/great-speeches"],["The Marginalian","https://www.themarginalian.org/2014/05/20/the-best-commencement-addresses-of-all-time/"],["CNBC","https://www.cnbc.com/2010/05/13/The-10-Best-Graduation-Speeches-of-All-Time.html?slide=1"]]},
  {id:"pxBQLFLei70",a:"Texas Exes",t:"Psychologia i życie",tytul:"Admirał McRaven: Make Your Bed",czas:"19:26",w:"21 mln",d:"2014-05-19",o:"Lekcje ze szkolenia Navy SEALs, zaczynając od pościelenia łóżka.",
   skad:[["James Clear","https://jamesclear.com/great-speeches"],["Rev","https://www.rev.com/blog/commencement-speech-examples"],["Yahoo Lifestyle","https://www.yahoo.com/lifestyle/16-best-graduation-speeches-leave-195125067.html"]]},
  {id:"8KkKuTCFvzI",a:"TED",t:"Psychologia i życie",tytul:"Robert Waldinger: What Makes a Good Life?",czas:"12:47",w:"30 mln",d:"2016-01-25",o:"Co wyszło z jednego z najdłuższych badań nad szczęściem: najmocniej liczą się relacje.",
   skad:[["The Speaker Lab","https://thespeakerlab.com/blog/popular-ted-talks/"],["The Ascent, Medium","https://medium.com/the-ascent/how-the-7-most-popular-ted-talks-of-all-time-can-improve-your-life-806ccf79bdf3"],["Hacker News, 2018","https://news.ycombinator.com/item?id=18102109"]]},
  {id:"arj7oStGLkU",a:"TED",t:"Psychologia i życie",tytul:"Tim Urban: Inside the Mind of a Master Procrastinator",czas:"14:04",w:"62 mln",d:"2016-04-06",o:"Dlaczego odkładamy rzeczy na później i co robi z tym deadline.",
   skad:[["Speeko, najlepsze TED","https://speeko.co/blog/best-ted-talks"],["Yoodli, 10 najlepszych TED","https://app.yoodli.ai/blog/the-10-best-ted-talks-of-all-time"],["The Speaker Lab","https://thespeakerlab.com/blog/popular-ted-talks/"]]},
  {id:"ji5_MqicxSo",a:"Carnegie Mellon University",t:"Psychologia i życie",tytul:"Randy Pausch: The Last Lecture",czas:"1:16:27",w:"22 mln",d:"2007-12-20",o:"Wykład o spełnianiu marzeń z dzieciństwa, wygłoszony po diagnozie nieuleczalnej choroby.",
   skad:[["James Clear","https://jamesclear.com/great-speeches"],["TIME","https://content.time.com/time/specials/packages/printout/0,29239,1974961_1974925_1974724,00.html"],["Hacker News, 2016","https://news.ycombinator.com/item?id=12637239"]]},
  {id:"3qHkcs3kG44",a:"PowerfulJRE",t:"Psychologia i życie",tytul:"Joe Rogan Experience #1309: Naval Ravikant",czas:"2:11:56",w:"14 mln",d:"2019-06-04",o:"Ponad dwie godziny rozmowy o pieniądzach, spokoju i samodzielnym myśleniu.",
   skad:[["Ask HN: najlepsze odcinki","https://news.ycombinator.com/item?id=42020350"],["Giacomo Falcone","https://giacomofalcone.substack.com/p/the-best-of-naval-ravikant-on-the-jre-podcast"],["Illumination, Medium","https://medium.com/illumination/naval-ravikanths-life-lessons-on-joe-rogan-s-podcast-to-change-your-life-for-the-better-24ead4cc7492"]]},

  /* Piłka */
  {id:"OvZzCmLv6vs",k:"cwiakalayt",t:"Piłka",tytul:"Dariusz Szpakowski w długiej rozmowie o życiu",czas:"1:48:37",w:"175 tys.",d:"2026-11-13"},
  {id:"QrxDB9q1Fuc",k:"cwiakalayt",t:"Piłka",tytul:"Filmowa historia Adriana Siemieńca. Skąd się wziął trenerski wonderkid Jagiellonii?",czas:"2:03:39",w:"212 tys.",d:"2025-10-14"},
  {id:"3IfJHaEi-8A",k:"cwiakalayt",t:"Piłka",tytul:"Kulisy transferów Lecha, ucieczka Sousy i początki Mourinho. Andrzej Juskowiak w długiej rozmowie",czas:"1:48:11",w:"82 tys.",d:"2026-12-18"},
  {id:"tW5YnZTHG_U",k:"cwiakalayt",t:"Piłka",tytul:"Jak zmieniło się dziennikarstwo i mówienie o piłce? Mateusz Rokuszewski w długiej rozmowie",czas:"1:46:10",w:"121 tys.",d:"2026-12-24"},

  /* Historia */
  {id:"B965f8AcNbw",k:"FallofCivilizations",t:"Historia",seria:1,tytul:"2. The Bronze Age Collapse",czas:"1:03:45",w:"8,3 mln",d:"2020-04-08",o:"Dlaczego pod koniec epoki brązu w krótkim czasie runęło kilka mocarstw. Krótki odcinek na start.",
   skad:[["Podcastle","https://podcastle.ai/blog/best-history-youtube-channels"],["Elisa Day, Medium","https://medium.com/@TheElisaDay/the-best-history-channels-on-youtube-6235e8ed73e3"],["The Sunday Post","https://www.pressreader.com/uk/the-sunday-post-inverness/20211024/284288188231054"]]},
  {id:"d2lJUOv0hLA",k:"FallofCivilizations",t:"Historia",seria:1,tytul:"8. The Sumerians: Fall of the First Cities",czas:"2:27:48",w:"41 mln",d:"2020-08-16",o:"Pierwsze miasta świata i ich koniec.",
   skad:[["Podcastle","https://podcastle.ai/blog/best-history-youtube-channels"],["Elisa Day, Medium","https://medium.com/@TheElisaDay/the-best-history-channels-on-youtube-6235e8ed73e3"],["The Sunday Post","https://www.pressreader.com/uk/the-sunday-post-inverness/20211024/284288188231054"]]},
  {id:"6dbdVhVSat8",k:"FallofCivilizations",t:"Historia",seria:1,tytul:"17. Carthage: Empire of the Phoenicians",czas:"3:39:04",w:"12 mln",d:"2023-06-18",o:"Od kolonii kupców do wojen z Rzymem i zburzenia miasta.",
   skad:[["Podcastle","https://podcastle.ai/blog/best-history-youtube-channels"],["Elisa Day, Medium","https://medium.com/@TheElisaDay/the-best-history-channels-on-youtube-6235e8ed73e3"],["The Sunday Post","https://www.pressreader.com/uk/the-sunday-post-inverness/20211024/284288188231054"]]},
  {id:"k1gL_GRYooU",k:"restishistorypod",t:"Historia",tytul:"Watergate: Why Nixon Had No Choice But to Resign",czas:"1:40:04",w:"210 tys.",d:"2026-12-17"},
  {id:"Be-RIl3F_Dg",k:"restishistorypod",t:"Historia",tytul:"How Dickens Became Britain's Greatest Novelist",czas:"1:13:42",w:"191 tys.",d:"2026-12-21"},
  {id:"eD4hEIca-kY",k:"restishistorypod",t:"Historia",tytul:"The Phoenicians: The Birth of Carthage",czas:"1:02:31",w:"292 tys.",d:"2024-02-22"}
]
};
