const weeklyDeepDives = [
  [
    "Wikipedia · Laetoli",
    "https://de.wikipedia.org/wiki/Laetoli",
    "Vergleiche, was Fussabdrücke und Knochen jeweils über den aufrechten Gang verraten."
  ],
  [
    "Landesamt für Denkmalpflege · Holzfunde aus Schöningen",
    "https://denkmalpflege.niedersachsen.de/aktuelles/nachrichten/funde-aus-schoningen-zeigen-holz-war-vor-300-000-jahren-ein-entscheidender-rohstoff-230944.html",
    "Unterscheide beim Lesen beobachtbare Merkmale der Funde und Deutungen zur Jagd."
  ],
  [
    "Wikipedia · Beringia",
    "https://de.wikipedia.org/wiki/Beringia",
    "Erkläre, warum Meeresspiegel und Klima für Wanderungswege zugleich wichtig waren."
  ],
  [
    "Wikipedia · Çatalhöyük",
    "https://de.wikipedia.org/wiki/%C3%87atalh%C3%B6y%C3%BCk",
    "Wähle einen Grabungsbefund und frage, was er über das Zusammenleben in der Siedlung verrät."
  ],
  [
    "Wikipedia · Gilgamesch-Epos",
    "https://de.wikipedia.org/wiki/Gilgamesch-Epos",
    "Suche den Weg von der mündlichen Erzählung zu den Tontafeln und notiere, warum verschiedene Fassungen wichtig sind."
  ],
  [
    "Wikipedia · Deir el-Medina",
    "https://de.wikipedia.org/wiki/Deir_el-Medina",
    "Untersuche, was die Text- und Objektfunde über die Arbeit an den Königsgräbern erzählen."
  ],
  [
    "Wikipedia · Dholavira",
    "https://de.wikipedia.org/wiki/Dholavira",
    "Vergleiche die Wasserspeicherung mit der Bedeutung von Wasser für andere frühe Städte."
  ],
  [
    "Wikipedia · Orakelknochen",
    "https://de.wikipedia.org/wiki/Orakelknochen",
    "Erkläre, welche politischen und religiösen Fragen Knocheninschriften als Quellen erschliessen."
  ],
  [
    "Wikipedia · Griechische Kolonisation",
    "https://de.wikipedia.org/wiki/Griechische_Kolonisation",
    "Verfolge einen Gründungsort und prüfe, wie die Siedler mit bereits ansässiger Bevölkerung in Kontakt kamen."
  ],
  [
    "Wikipedia · Ostrakismos",
    "https://de.wikipedia.org/wiki/Ostrakismos",
    "Wäge ab, wie das Scherbengericht zugleich Macht begrenzen und politisch missbraucht werden konnte."
  ],
  [
    "Wikipedia · Höhlengleichnis",
    "https://de.wikipedia.org/wiki/H%C3%B6hlengleichnis",
    "Formuliere in eigenen Worten, was Platons Bilder über Lernen und Erkenntnis sagen."
  ],
  [
    "Wikipedia · Diadochen",
    "https://de.wikipedia.org/wiki/Diadochen",
    "Wähle zwei Nachfolgereiche und erkläre, wie sie aus Alexanders Herrschaft hervorgingen."
  ],
  [
    "Wikipedia · Zwölftafelgesetz",
    "https://de.wikipedia.org/wiki/Zw%C3%B6lftafelgesetz",
    "Untersuche, was die Verschriftlichung für die Kenntnis des Rechts bedeutete."
  ],
  [
    "Wikipedia · Res Gestae Divi Augusti",
    "https://de.wikipedia.org/wiki/Res_Gestae_Divi_Augusti",
    "Untersuche, mit welchen Leistungen Augustus sein politisches Handeln rechtfertigte."
  ],
  [
    "Deutsche Limeskommission · Schreibtäfelchen am Limes (PDF)",
    "https://www.deutsche-limeskommission.de/fileadmin/user_upload/Nachrichtenblatt_der_DLK/Limes_16__2022_1.pdf#page=22",
    "Wähle ein Beispiel aus der Grenzregion und erkläre, welche Alltagsperspektive es eröffnet."
  ],
  [
    "Wikipedia · Völkerwanderung",
    "https://de.wikipedia.org/wiki/V%C3%B6lkerwanderung",
    "Vergleiche zwei Erklärungen für Wanderungen und frage nach der Rolle römischer Machtpolitik."
  ],
  [
    "Wikipedia · Chinesische Mauer",
    "https://de.wikipedia.org/wiki/Chinesische_Mauer",
    "Vergleiche frühe Befestigungen mit dem heute sichtbaren Ausbau in der Ming-Zeit."
  ],
  [
    "Wikipedia · Edikte des Ashoka",
    "https://de.wikipedia.org/wiki/Edikte_des_Ashoka",
    "Untersuche, welche Aufgaben der Herrscher sich in den Inschriften zuschrieb."
  ],
  [
    "Wikipedia · Bushidō",
    "https://de.wikipedia.org/wiki/Bushid%C5%8D",
    "Vergleiche die Lebenspraxis historischer Krieger mit späteren Vorstellungen eines Ehrenkodex."
  ],
  [
    "Wikipedia · Karakorum (Stadt)",
    "https://de.wikipedia.org/wiki/Karakorum_(Stadt)",
    "Notiere zwei Hinweise darauf, dass die mongolische Hauptstadt in Fernverbindungen eingebunden war."
  ],
  [
    "Deutsche UNESCO-Kommission · Kloster Lorsch und Altenmünster",
    "https://www.unesco.de/staette/kloster-lorsch-und-altenmuenster/",
    "Frage, was die Bibliothek und die baulichen Überreste über die Rolle von Klöstern im Frankenreich zeigen."
  ],
  [
    "Wikipedia · Hidschra",
    "https://de.wikipedia.org/wiki/Hidschra",
    "Notiere, weshalb der Ortswechsel nach Medina auch für die Gemeinschaftsbildung bedeutend war."
  ],
  [
    "Wikipedia · Haus der Weisheit",
    "https://de.wikipedia.org/wiki/Haus_der_Weisheit",
    "Wähle ein Beispiel für die Weitergabe oder Übersetzung von Wissen und untersuche, wer sie unterstützte."
  ],
  [
    "Wikipedia · Akkon",
    "https://de.wikipedia.org/wiki/Akkon",
    "Verfolge die Rolle der Hafenstadt und erkläre, warum Versorgung und Seewege bedeutsam waren."
  ],
  [
    "Wikipedia · Medici",
    "https://de.wikipedia.org/wiki/Medici",
    "Vergleiche bei einem Beispiel wirtschaftliche Macht, politische Stellung und Kunstförderung."
  ],
  [
    "Wikipedia · Codex Leicester",
    "https://de.wikipedia.org/wiki/Codex_Leicester",
    "Wähle eine Naturbeobachtung Leonardos und prüfe, wie er Text und Bild kombinierte."
  ],
  [
    "Wikipedia · Qhapaq Ñan",
    "https://de.wikipedia.org/wiki/Qhapaq_%C3%91an",
    "Suche zwei Funktionen des Andenstrassennetzes und unterscheide Verwaltung von Transport."
  ],
  [
    "zebis · Geschichtswerkstatt zum Kolumbianischen Austausch (PDF)",
    "https://api.zebis.ch/sites/default/files/2024-07/Geschichtswerkstatt_1%20Kolonialismus_rev.pdf#page=53",
    "Verfolge den Weg einer Pflanze und prüfe eine Folge des Austauschs für Amerika und für Europa."
  ],
  [
    "Wikipedia · Marburger Religionsgespräch",
    "https://de.wikipedia.org/wiki/Marburger_Religionsgespr%C3%A4ch",
    "Erkläre, bei welchem Punkt Luther und Zwingli uneinig blieben und weshalb ein Bündnis schwierig wurde."
  ],
  [
    "Deutschlandfunk Kultur · Prager Fenstersturz 1618",
    "https://www.deutschlandfunkkultur.de/prager-fenstersturz-1618-wie-das-religioese-europa-geformt-100.html",
    "Ordne den Konflikt zeitlich vor 1648 ein und benenne die Anliegen zweier Beteiligter."
  ],
  [
    "Wikipedia · Newtons Gesetze",
    "https://de.wikipedia.org/wiki/Newtonsche_Gesetze",
    "Wähle ein Bewegungsgesetz und verknüpfe es mit einem beobachtbaren Alltagsbeispiel."
  ],
  [
    "Wikipedia · Encyclopédie",
    "https://de.wikipedia.org/wiki/Encyclop%C3%A9die_ou_Dictionnaire_raisonn%C3%A9_des_sciences,_des_arts_et_des_m%C3%A9tiers",
    "Untersuche, wie die Herausgeber Wissen über Handwerk und Wissenschaft zugänglich machten."
  ],
  [
    "bpb · Boston Tea Party (Audio)",
    "https://www.bpb.de/mediathek/audio/543853/deine-taegliche-dosis-politik-boston-tea-party/",
    "Vergleiche das Protestmittel von 1773 mit einem Argument gegen Besteuerung ohne Vertretung."
  ],
  [
    "Wikipedia · Erklärung der Rechte der Frau und Bürgerin",
    "https://de.wikipedia.org/wiki/Erkl%C3%A4rung_der_Rechte_der_Frau_und_B%C3%BCrgerin",
    "Vergleiche zwei Ansprüche von Olympe de Gouges mit der Erklärung von 1789."
  ],
  [
    "Wikipedia · Code civil",
    "https://de.wikipedia.org/wiki/Code_civil",
    "Prüfe, wo die Vereinheitlichung des Privatrechts Gleichheit förderte und wo rechtliche Ungleichheit fortbestand."
  ],
  [
    "bpb · 1848/49 in der Demokratiegeschichte",
    "https://www.bpb.de/shop/zeitschriften/izpb/572093/einleitung-die-revolution-von-1848-49-in-der-demokratiegeschichte/",
    "Wähle eine Errungenschaft und prüfe, wie sie nach dem Scheitern der Revolution weiterwirkte."
  ],
  [
    "Schweizerisches Nationalmuseum · Industrialisierung und Essverhalten",
    "https://blog.nationalmuseum.ch/2022/12/industrialisierung-essverhalten/",
    "Vergleiche ein Beispiel für den Wandel der Ernährung mit dem Wandel der Arbeitszeiten."
  ],
  [
    "Schweizerisches Nationalmuseum · Der Fabrikinspektor Nüsperli",
    "https://blog.nationalmuseum.ch/2026/02/der-unermuedliche-fabrikinspektor-nuesperli/",
    "Unterscheide eine gesetzliche Regel vom praktischen Problem ihrer Durchsetzung."
  ],
  [
    "WDR ZeitZeichen · Samuel Maharero (Podcast)",
    "https://www.ardsounds.de/episode/urn%3Aard%3Aepisode%3Ad206fc093bba29c2/",
    "Halte fest, welche Entscheidungen Maharero in der Auseinandersetzung mit der deutschen Kolonialmacht traf."
  ],
  [
    "Schweizerisches Nationalmuseum · General Ulrich Wille",
    "https://blog.nationalmuseum.ch/2024/08/general-ulrich-wille/",
    "Vergleiche die militärische Vorbereitung der neutralen Schweiz mit den Entscheidungen einer kriegführenden Regierung."
  ]
];
