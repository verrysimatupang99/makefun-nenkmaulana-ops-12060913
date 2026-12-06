export interface Story {
  id: string;
  kicker: string;
  place: string;
  headline: string;
  body: string;
  significance: string;
  facts: string[];
  source: string;
  date: string;
  tone: string;
}

export const editionMeta = {
  paper: 'THE SUNDAY LEDGER',
  strap: 'WORLD EDITION · REPORTING THROUGH 15:35 UTC',
  day: 'SUNDAY 6 DECEMBER 2026',
  promise: '9 REPORTS + 3 WIRE BRIEFS · EVERY ITEM SOURCED + DATED',
};

export const leadStory: Story = {
  id: 'doha-iran',
  kicker: 'LEAD · GULF CRISIS',
  place: 'DOHA / STRAIT OF HORMUZ',
  headline: 'Doha seeks exit ramp as Hormuz tension rises',
  body: 'Six regional foreign ministers, including Iran’s Abbas Araghchi and Saudi Arabia’s Prince Faisal bin Farhan, met around the Doha Forum to press for de-escalation in the US–Iran war. Araghchi said distrust blocked talks and warned events could “go out of control”. Iran claimed five tanker fires and friendly fire in a US F-16 crash; Washington confirmed neither.',
  significance: 'Hormuz carries about a fifth of global oil trade; even unverified incidents move insurance and fuel costs.',
  facts: ['6 foreign ministers', '5 tanker claims', '1 F-16 dispute', '20% of oil trade'],
  source: 'AP / AL JAZEERA / XINHUA',
  date: 'REPORTED 6 DECEMBER 2026',
  tone: '#b84235',
};

export const stories: Story[] = [
  {
    id: 'gaza-sabih',
    kicker: 'MIDDLE EAST',
    place: 'GAZA CITY',
    headline: 'Israel says Gaza strike killed Hamas military chief',
    body: 'Israel said an overnight apartment strike killed Nafez Sabih, head of Hamas’s military wing. A relative confirmed his death to Al Jazeera. Palestinian Civil Defence said at least six people, including a child, died in the building; Hamas had not confirmed the claim by morning.',
    significance: 'The removal of another Hamas commander tests already fragile ceasefire channels.',
    facts: ['6+ reported dead', '5th military chief', 'confirmation pending'],
    source: 'AP / AL JAZEERA',
    date: '6 DECEMBER 2026',
    tone: '#8f3a34',
  },
  {
    id: 'reko-diq',
    kicker: 'PAKISTAN · SECURITY',
    place: 'BALOCHISTAN',
    headline: 'Barrick shuts Reko Diq after eight hostages are killed',
    body: 'Barrick suspended all work after militants killed four employees and four contractors. Pakistan said seven attackers and one soldier died in the rescue operation and more than 1,000 workers were evacuated. The foreign dead were one Australian and two South Africans.',
    significance: 'The assault strikes a flagship foreign-investment project long treated as too big to attack.',
    facts: ['8 hostages killed', '7 attackers dead', '1,000+ evacuated'],
    source: 'AP / BARRICK',
    date: '6 DECEMBER 2026',
    tone: '#6f5030',
  },
  {
    id: 'gambia-vote',
    kicker: 'AFRICA · ELECTION',
    place: 'BANJUL',
    headline: 'Gambia counts marbles in Barrow’s third-term test',
    body: 'Counting continued after Saturday’s marble-and-drum presidential vote. President Adama Barrow faced six challengers, led by Ousainou Darboe; with no runoff, the electoral commission expected a result on Sunday.',
    significance: 'The one-round result shapes democratic reform and migration politics in mainland Africa’s smallest country.',
    facts: ['1.15m voters', '1,773 stations', '7 candidates'],
    source: 'AP / ANADOLU',
    date: '6 DECEMBER 2026',
    tone: '#8a5b2b',
  },
  {
    id: 'cyprus-vote',
    kicker: 'EUROPE · ELECTION',
    place: 'NORTHERN CYPRUS',
    headline: 'Turkish Cypriots vote in first combined ballot',
    body: 'Voters chose a 50-seat assembly and local leaders in simultaneous elections for the first time. Polls close at 18:00; the result may shape the next attempt to restart reunification talks.',
    significance: 'Five ballots per voter make turnout and the 5% parliamentary threshold decisive.',
    facts: ['227,642 voters', '998 stations', '50 seats'],
    source: 'CYPRUS MAIL / AFP',
    date: '6 DECEMBER 2026',
    tone: '#2f6373',
  },
  {
    id: 'ecuador-floods',
    kicker: 'CLIMATE · AMERICAS',
    place: 'MANABÍ, ECUADOR',
    headline: 'El Niño floods force boat rescues in Ecuador',
    body: 'Weekend rain sent water, mud and debris through San Vicente, killing at least one person and leaving three missing in initial counts. More than 100 homes were hit; the UN says over 144,000 people have been affected since August.',
    significance: 'The strongest El Niño in modern records is expected to peak between December and January.',
    facts: ['3 missing', '100+ homes', '144,000 affected'],
    source: 'AL JAZEERA / AFP',
    date: '6 DECEMBER 2026',
    tone: '#2f705e',
  },
  {
    id: 'boj-rate',
    kicker: 'ECONOMY · JAPAN',
    place: 'TOKYO',
    headline: 'Bank of Japan signals a third rise, to 1.5%',
    body: 'The central bank told the government it intends to raise its policy rate from 1.25% at its 17–18 December meeting, Kyodo reported. It would be Japan’s third increase this year and the highest short-term rate since 1995.',
    significance: 'Oil pressure and a weak yen are outweighing fears that dearer credit will chill consumption.',
    facts: ['+25 bp expected', 'highest since 1995', '3rd rise'],
    source: 'KYODO / REUTERS',
    date: '6 DECEMBER 2026',
    tone: '#6d527f',
  },
  {
    id: 'mh370',
    kicker: 'AVIATION · SEARCH',
    place: 'SOUTHERN INDIAN OCEAN',
    headline: 'MH370 search restarts under a no-find, no-fee deal',
    body: 'Families said Ocean Infinity resumed looking for the Malaysia Airlines Boeing 777, missing since 2014 with 227 passengers and 12 crew. The agreement covers 15,000 square kilometres and pays $70 million only if wreckage is found.',
    significance: 'The scan is the most consequential search since the original underwater hunt ended without the main wreck.',
    facts: ['239 aboard', '15,000 km²', '$70m success fee'],
    source: 'REUTERS / BERNAMA',
    date: '6 DECEMBER 2026',
    tone: '#31536f',
  },
  {
    id: 'abu-dhabi-f1',
    kicker: 'SPORT · SEASON FINALE',
    place: 'YAS MARINA',
    headline: 'Hadjar starts the Abu Dhabi finale from maiden pole',
    body: 'Isack Hadjar’s 1:23.956 lap put him 0.117 seconds ahead of Kimi Antonelli, with George Russell third and Max Verstappen fourth. The 58-lap race was due at 13:00 UTC, closing the Formula One season at dusk.',
    significance: 'A first pole puts Red Bull’s 22-year-old at the front as final prize-money places are settled.',
    facts: ['1:23.956 pole', '+0.117s', '58 laps'],
    source: 'FIA / BBC SPORT',
    date: '6 DECEMBER 2026',
    tone: '#8d4030',
  },
];

export const wireNotes = [
  ['ISRAEL COALITION', 'Eisenkot faces a midnight mandate deadline; his bloc holds 47 of 120 seats. REUTERS / AL JAZEERA · 6 DEC 2026'],
  ['UKRAINE TALKS', 'Europe, NATO and Kyiv seek envoy talks; Moscow says Europe must clarify its role. REUTERS · 6 DEC 2026'],
  ['DRC + EBOLA', 'Donors demand an FRN halt before Uvira and humanitarian corridors. US STATE DEPT / AL JAZEERA · 6 DEC 2026'],
];
