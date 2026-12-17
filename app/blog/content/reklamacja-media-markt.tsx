import Link from "next/link";

export default function Content() {
  return (
    <>
      <p>Dostałeś pod choinkę laptopa z Media Markt, a w drugim tygodniu stycznia okazuje się, że bateria trzyma dwadzieścia minut albo ekran migocze przy starcie. W sklepie słyszysz: „to musi ocenić serwis producenta, my tylko sprzedajemy". To zdanie brzmi autorytatywnie, ale prawnie nie ma żadnego znaczenia — stroną, która odpowiada za wadliwy sprzęt, jest Media Markt jako sprzedawca, a nie producent ani jego autoryzowany serwis.</p>
      <p>Podobna sytuacja czeka wielu klientów, którzy w styczniu wracają do sklepu z inną sprawą: kupioną w grudniowej wyprzedaży pralką, która od pierwszego prania głośno wibruje, albo telewizorem z martwym pikselem zauważonym dopiero po rozpakowaniu w nowym mieszkaniu. W każdym z tych przypadków obsługa chętnie sięga po gotowe zdania — „to już po terminie zwrotu", „produkt był przeceniony", „proszę zgłosić się do autoryzowanego punktu serwisowego". Żadne z nich nie zmienia tego, co mówi ustawa.</p>

      <h2>Twoje prawa przy reklamacji w Media Markt</h2>
      <p>Niezależnie od tego, czy kupiłeś telewizor stacjonarnie w markecie, czy zamówiłeś pralkę przez mediamarkt.pl, podstawą Twoich uprawnień jest <strong>art. 43b ustawy o prawach konsumenta (UPK)</strong> — towar musi być zgodny z umową, czyli działać tak, jak zapowiadano, i nadawać się do celu, w jakim go kupiłeś.</p>
      <ul>
        <li><strong>2 lata</strong> na zgłoszenie niezgodności towaru z umową, licząc od dnia dostarczenia sprzętu (art. 43c ust. 1 UPK)</li>
        <li>Przez ten okres obowiązuje domniemanie, że wada istniała już w momencie sprzedaży — to Media Markt musi udowodnić, że sprzęt był sprawny, a nie Ty musisz wykazywać winę fabryczną (art. 43c ust. 3 UPK)</li>
        <li><strong>14 dni</strong> na ustosunkowanie się do reklamacji (art. 7a UPK). Brak odpowiedzi w tym terminie oznacza uznanie reklamacji z mocy prawa</li>
        <li>Wybór między naprawą a wymianą należy do Ciebie, nie do sklepu (art. 43d ust. 1 UPK), chyba że wybrany sposób jest niemożliwy albo wymagałby nadmiernych kosztów w porównaniu z drugim</li>
        <li>Jeśli naprawa lub wymiana zawiedzie albo sklep jej nie wykona w rozsądnym czasie, możesz żądać obniżenia ceny lub odstąpić od umowy i dostać pełny zwrot (art. 43e UPK)</li>
      </ul>

      <h2>Zakup stacjonarny a zakup online — to dwie różne sprawy prawne</h2>
      <p>Media Markt sprzedaje zarówno w marketach, jak i przez internet z opcją odbioru w sklepie, i to rozróżnienie ma konkretne skutki prawne, które sklepy czasem mylą albo zacierają w rozmowie z klientem.</p>
      <ul>
        <li><strong>Zakup online lub z odbiorem w markecie po zamówieniu internetowym</strong> — masz 14 dni na odstąpienie od umowy bez podania przyczyny, licząc od dnia otrzymania towaru (art. 27 i art. 28 pkt 1 UPK). Nieotwarte opakowanie nie jest tu warunkiem, liczy się tylko to, czy sprzęt nie nosi śladów używania wykraczających poza sprawdzenie jego działania.</li>
        <li><strong>Zakup bezpośrednio w markecie</strong> — ustawowe 14 dni na odstąpienie Ci nie przysługuje, bo dotyczy wyłącznie umów zawartych na odległość lub poza lokalem przedsiębiorstwa (art. 27 UPK). Jeśli sprzęt jest sprawny i po prostu zmieniłeś zdanie, zwrot zależy wyłącznie od dobrowolnej polityki Media Markt, nie od przepisów.</li>
        <li><strong>Gry i oprogramowanie w zapieczętowanym opakowaniu</strong> — przy zakupie online prawo do odstąpienia wygasa, jeśli otworzyłeś zapieczętowane opakowanie z nagraniem lub programem komputerowym (art. 38 pkt 9 UPK). To dotyczy wyłącznie tej wąskiej kategorii — nie rozciąga się na laptopa, telewizor czy słuchawki tylko dlatego, że wyjąłeś je z kartonu.</li>
      </ul>
      <p>Reklamacja z tytułu wady (niezgodności towaru z umową) działa identycznie w obu przypadkach i nie zależy od kanału zakupu — to prawo masz zawsze, przez 2 lata, niezależnie od tego, czy stałeś w kolejce do kasy, czy klikałeś „kup teraz".</p>

      <h2>Typowe wymówki w Media Markt i jak je obalić</h2>

      <h3>{'"Proszę o kontakt z autoryzowanym serwisem producenta"'}</h3>
      <p>Nie musisz nigdzie dzwonić ani jechać. Art. 43d ust. 1 UPK jasno nakłada obowiązek naprawy lub wymiany na sprzedawcę, czyli Media Markt — niezależnie od tego, czy producent ma własną sieć serwisową. Gwarancja producenta to dodatkowa, oddzielna ścieżka, z której możesz, ale nie musisz korzystać. Sklep nie może odesłać Cię do serwisu zamiast przyjąć reklamację.</p>

      <h3>{'"Towar był przeceniony na wyprzedaży, nie podlega reklamacji"'}</h3>
      <p>To nieprawda. Art. 43b UPK nie rozróżnia ceny ani okazji zakupu — przecena, wyprzedaż poświąteczna czy promocja noworoczna nie wyłączają ani nie skracają Twoich praw. Jedyny wyjątek dotyczy sytuacji, w której sprzedawca jasno poinformował Cię przed zakupem o konkretnej wadzie, z powodu której dany egzemplarz jest przeceniony, i właśnie ta zgłoszona wada jest przedmiotem reklamacji (art. 43b ust. 4 UPK). Jeśli kupiłeś przeceniony model bez takiej informacji, a okazuje się wadliwy w innym zakresie, reklamacja działa normalnie.</p>

      <h3>{'"Minęło 30 dni, nasza polityka zwrotów już nie obowiązuje"'}</h3>
      <p>Wewnętrzna polityka zwrotu towaru pełnowartościowego to dobrowolna oferta handlowa, zupełnie odrębna od ustawowej reklamacji wady. Zgodnie z art. 43j UPK żaden regulamin sklepowy nie może skracać ani ograniczać 2-letniej odpowiedzialności sprzedawcy za niezgodność towaru z umową — taki zapis po prostu nie wiąże konsumenta w tym zakresie, nawet jeśli jest wydrukowany na paragonie.</p>

      <h3>{'"To uszkodzenie mechaniczne, musiało powstać z Twojej winy"'}</h3>
      <p>Samo stwierdzenie pracownika to nie dowód. Przez pierwsze 2 lata od zakupu to Media Markt musi wykazać — najczęściej poprzez niezależną ekspertyzę techniczną — że uszkodzenie powstało z Twojej winy, a nie odwrotnie (art. 43c ust. 3 UPK). Jeśli sklep odmawia bez żadnej ekspertyzy, opierając się wyłącznie na wizualnej ocenie pracownika serwisu, masz prawo zażądać pisemnego uzasadnienia odmowy i przeprowadzenia rzetelnej diagnozy.</p>

      <h2>Duże AGD z dostawą i montażem — pralka, zmywarka, lodówka</h2>
      <p>Przy pralkach, zmywarkach czy lodówkach Media Markt zwykle oferuje płatną dostawę z wniesieniem i podłączeniem. To rodzi dodatkową kategorię reklamacji, odrębną od samej wady sprzętu — wadę montażu wykonanego przez sprzedawcę lub ekipę działającą na jego zlecenie. Jeśli zmywarka przecieka, bo została źle podłączona do instalacji wodnej, albo pralka wibruje, bo nie zdjęto transportowych śrub blokujących bęben, odpowiada za to Media Markt, niezależnie od tego, czy winna jest sama maszyna, czy ekipa montażowa. Sklep nie może w takiej sytuacji odsyłać Cię do firmy kurierskiej ani do „podwykonawcy" — to on zlecił usługę i to on jest Twoim kontrahentem.</p>
      <p>Jeśli sprzęt montowałeś samodzielnie według instrukcji dołączonej przez sprzedawcę, a mimo to pojawia się usterka, nie możesz z góry zakładać, że to Twoja wina — sklep musi wykazać, że to właśnie błąd montażu, a nie wada fabryczna, doprowadził do awarii. W praktyce najlepszym zabezpieczeniem jest zrobienie zdjęć podłączenia zaraz po instalacji oraz zachowanie protokołu dostawy, jeśli kurier go sporządzał.</p>

      <h2>Odbiór osobisty, click&amp;collect i zwrot w innym markecie</h2>
      <p>Media Markt umożliwia zamówienie online z odbiorem w wybranym markecie. To wciąż zakup na odległość w rozumieniu przepisów — umowa zostaje zawarta przez internet, a odbiór osobisty jest tylko sposobem dostarczenia towaru. Dlatego przysługuje Ci pełne 14 dni na odstąpienie od umowy bez podania przyczyny (art. 27 UPK), licząc od dnia faktycznego odebrania sprzętu w markecie, a nie od dnia złożenia zamówienia. Zwrotu lub reklamacji, zgodnie z ogólną praktyką sieci, zwykle można dokonać w dowolnym markecie Media Markt, a nie tylko w tym, w którym odebrałeś towar — warto to jednak potwierdzić przy składaniu zamówienia, bo to element dobrowolnej obsługi klienta, a nie ustawowy obowiązek.</p>

      <h2>Płatna gwarancja rozszerzona i karta Media Markt Club</h2>
      <p>Przy kasie często pojawia się propozycja płatnej gwarancji rozszerzonej, sprzedawanej przez zewnętrznego ubezpieczyciela. To osobna, dobrowolna umowa — jej brak nie oznacza, że zostajesz bez ochrony. Twoje ustawowe prawo do reklamacji z tytułu niezgodności towaru z umową działa niezależnie przez pełne 2 lata, nawet jeśli nie wykupiłeś żadnego dodatkowego pakietu. Zanim za nią zapłacisz, sprawdź, co faktycznie dodaje ponad przepisy — często to wyłącznie przedłużenie ochrony poza standardowy okres, a nie dodatkowa wartość w ciągu najbliższych dwóch lat.</p>
      <p>Jeśli zarejestrowałeś zakup w programie Media Markt Club i zgubiłeś papierowy paragon, historia transakcji w koncie klienta lub e-paragon z aplikacji jest pełnoprawnym dowodem zakupu przy reklamacji — nie musisz szukać zmiętej kartki na dnie szuflady.</p>

      <h2>Krok po kroku: jak złożyć skuteczną reklamację w Media Markt</h2>

      <h3>Krok 1: zgłoszenie w markecie lub przez infolinię</h3>
      <p>Zanieś sprzęt do punktu obsługi klienta w markecie, w którym kupiłeś towar (lub do dowolnego, jeśli kupiłeś online), albo zgłoś reklamację przez formularz na mediamarkt.pl. Poproś o pisemne potwierdzenie przyjęcia zgłoszenia z datą — od niej liczy się 14-dniowy termin na odpowiedź.</p>

      <h3>Krok 2: dokładny opis wady i żądanie</h3>
      <p>Opisz konkretnie, na czym polega niezgodność towaru z umową (nie „sprzęt nie działa", tylko np. „laptop wyłącza się samoczynnie po 20 minutach pracy od baterii"), dołącz zdjęcia lub nagranie, jeśli to możliwe, i od razu wskaż żądanie: naprawę, wymianę, obniżenie ceny lub zwrot pieniędzy.</p>

      <h3>Krok 3: formalne pismo, gdy ustne zgłoszenie nie wystarcza</h3>
      <p>Jeśli reklamacja ustna lub przez formularz nie przynosi efektu, wyślij pismo zawierające Twoje dane, datę i miejsce zakupu, opis wady, powołanie na <strong>art. 43b i art. 43c UPK</strong> oraz jasne żądanie z przypomnieniem o 14-dniowym terminie z art. 7a UPK. Nie masz czasu formułować tego samodzielnie? <Link href="/zamow" className="text-indigo-600 underline underline-offset-2 hover:text-indigo-700">Writeback wygeneruje gotowe pismo reklamacyjne</Link> dopasowane do Twojej sytuacji, z powołaniem na właściwe przepisy — wystarczy opisać sprawę własnymi słowami.</p>

      <h3>Krok 4: co dalej, gdy Media Markt odmawia</h3>
      <p>Jeśli po formalnym piśmie sklep nadal odrzuca reklamację bez rzetelnego uzasadnienia, masz kilka dróg: <Link href="/blog/skarga-do-uokik" className="text-indigo-600 underline underline-offset-2 hover:text-indigo-700">bezpłatną pomoc Rzecznika Praw Konsumentów</Link>, zgłoszenie do Inspekcji Handlowej lub wniosek o mediację albo postępowanie przed sądem polubownym przy wojewódzkim inspektoracie. Zobacz też, <Link href="/blog/reklamacja-odrzucona" className="text-indigo-600 underline underline-offset-2 hover:text-indigo-700">co zrobić krok po kroku, gdy reklamacja została odrzucona</Link>.</p>

      <h2>FAQ</h2>

      <h3>Czy mogę reklamować sprzęt kupiony w Media Markt, jeśli zgubiłem paragon?</h3>
      <p>Tak. Paragon jest tylko jednym z możliwych dowodów zakupu, a nie warunkiem reklamacji — art. 43b UPK nie wymaga konkretnej formy dowodu. Wyciąg z konta, potwierdzenie płatności kartą, historia zakupów w aplikacji Media Markt Club albo e-mail z potwierdzeniem zamówienia online równie dobrze identyfikują transakcję. Sklep nie może odmówić przyjęcia reklamacji wyłącznie z powodu braku papierowego paragonu.</p>

      <h3>Sklep twierdzi, że sam uszkodziłem sprzęt w transporcie do domu — kto musi to udowodnić?</h3>
      <p>Przez pierwsze 2 lata od zakupu obowiązuje domniemanie, że wada istniała już w chwili wydania towaru (art. 43c ust. 3 UPK) — to Media Markt musi wykazać, że jest inaczej, zwykle poprzez niezależną ekspertyzę techniczną wykazującą uszkodzenie mechaniczne powstałe już po wydaniu sprzętu. Samo przypuszczenie pracownika bez takiej ekspertyzy nie jest wystarczającą podstawą do odmowy.</p>

      <h3>Kupiłem laptop przez mediamarkt.pl z odbiorem w markecie, a po rozpakowaniu okazało się, że to nie to, czego szukałem — czy mogę go zwrócić, mimo że nic się w nim nie zepsuło?</h3>
      <p>Tak, bo to wciąż zakup na odległość — zawarty przez internet, niezależnie od sposobu odbioru. Masz 14 dni na odstąpienie od umowy bez podania przyczyny, licząc od dnia odebrania sprzętu w markecie (art. 27 i art. 28 pkt 1 UPK). Sprzęt powinien wrócić w stanie niewykraczającym poza zwykłe sprawdzenie jego działania — możesz otworzyć pudełko i uruchomić laptopa, ale nie korzystać z niego tygodniami jak ze swojego.</p>

      <h3>Po uznaniu reklamacji Media Markt proponuje mi voucher na zakupy zamiast zwrotu pieniędzy — czy muszę się zgodzić?</h3>
      <p>Nie. Art. 43e UPK przyznaje Ci prawo do odstąpienia od umowy i zwrotu pełnej zapłaconej kwoty, gdy naprawa lub wymiana zawiodą albo okażą się niemożliwe. Zwrot powinien trafić do Ciebie tym samym sposobem płatności, jakiego użyłeś przy zakupie, a każda inna forma — np. voucher na zakupy — wymaga Twojej wyraźnej, dobrowolnej zgody. Bez niej możesz żądać zwrotu w pieniądzu.</p>

      <h2>Podsumowanie</h2>
      <ul>
        <li>Media Markt jako sprzedawca odpowiada za wadę, nie serwis producenta — nie musisz nigdzie jeździć na własną rękę</li>
        <li>Przecena i wyprzedaż poświąteczna nie ograniczają prawa do reklamacji, poza jasno zgłoszoną wadą konkretnego egzemplarza</li>
        <li>Zakup online daje dodatkowo 14 dni na odstąpienie bez podania przyczyny — zakup w markecie nie</li>
        <li>Przez 2 lata to sklep musi udowodnić, że wada powstała z Twojej winy, nie Ty musisz dowodzić wady fabrycznej</li>
        <li>Sklep ma 14 dni na odpowiedź. Brak odpowiedzi oznacza uznanie reklamacji z mocy prawa</li>
      </ul>
    </>
  );
}
