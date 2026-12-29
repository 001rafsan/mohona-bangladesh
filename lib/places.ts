export type Kind = "sea" | "hills" | "forest" | "tea" | "river" | "history" | "city";
export const kinds: { id: Kind; name: string; bn: string; line: string; photo: string }[] = [
  { id: "sea", name: "Sea", bn: "সাগর", line: "Long sand, moon boats, one coral island", photo: "net" },
  { id: "hills", name: "Hills", bn: "পাহাড়", line: "Cloud below you, waterfalls on foot", photo: "nafakhum" },
  { id: "forest", name: "Forest", bn: "বন", line: "Mangroves, gibbons and tiger prints", photo: "ratargul" },
  { id: "tea", name: "Tea", bn: "চা বাগান", line: "Green rows all the way to the hill", photo: "teaman" },
  { id: "river", name: "Rivers", bn: "নদী", line: "Markets, ferries and nights on a boat", photo: "guava" },
  { id: "history", name: "History", bn: "ইতিহাস", line: "Brick cities and terracotta walls", photo: "terracotta" },
];

export type Layer = {
  /** Photo that exists as a front and a back layer (scripts/layers.py) */
  key: string;
  /** Middle of the name, in percent of the photo height. The second number is for upright screens. */
  y: number; ym: number;
  /** Which part of the photo stays in view when the screen is narrow, 0 left to 1 right */
  x: number;
  /** Which part stays in view when the screen is wide, 0 top to 1 bottom */
  v: number;
  /** On wide screens only: how much closer to go, and the part that stays in view then */
  zoom?: number; wx?: number; /** Width of the name in percent of the screen, 95 when left out */ fill?: number;
  /** Dark letters for bright skies */
  dark?: boolean;
};
export type Place = {
  slug: string; name: string; big: string; bn: string; div: string; kinds: Kind[]; lat: number; lon: number; photo: string; layer?: Layer;
  /** The colour of the page, taken from the photo */
  tone: string; line: string; text: string[]; see: [string, string][];
  /** Months 0 to 11 */
  best: number[]; /** Months in which visitors are normally not let in */ shut?: number[]; days: [number, number]; how: [string, string][]; rule?: string; shots: string[];
};

export const places: Place[] = [
  {
    slug: "coxs-bazar", name: "Cox's Bazar", big: "COX'S BAZAR", bn: "কক্সবাজার", div: "Chattogram", kinds: ["sea"], lat: 21.43, lon: 91.97, photo: "inani", layer: { key: "inani", y: 37, ym: 38, x: .72, v: .9 }, tone: "#1c6ea8",
    line: "About 120 kilometres of sand without a break, and fishing boats shaped like the moon.",
    text: ["The town end is loud and happy: horse rides, green coconuts, families in the waves until dark. Drive half an hour down the Marine Drive, with cliffs on one side and the bay on the other, and it goes quiet.", "Stop at Himchari for the view from the steps, and at Inani when the tide is out and the stones show. Sunset is a public event here, so bring a snack and sit down with everyone else."],
    see: [["Marine Drive", "The coast road to Teknaf, with cliffs on the left and the sea on the right."], ["Inani beach", "Flat stones and rock pools at low tide."], ["Himchari", "Steps up a green cliff to a wide view of the bay."], ["Ramu", "Wooden Buddhist monasteries, half an hour inland."]],
    best: [10, 11, 0, 1, 2], days: [2, 4], how: [["Plane", "About an hour from Dhaka, several times a day."], ["Train", "A direct night or day train from Dhaka."], ["Coach", "Overnight from Dhaka, 10 hours or more."]],
    shots: ["moonboats", "net", "inani"],
  },
  {
    slug: "saint-martin", name: "Saint Martin's Island", big: "ST MARTIN", bn: "সেন্ট মার্টিন", div: "Chattogram", kinds: ["sea"], lat: 20.62, lon: 92.32, photo: "stmartin", tone: "#0f8b95",
    line: "The only coral island in the country. Small, flat and easy to hurt.",
    text: ["You can walk around it in half a day. There are no cars, the nights are properly dark, and at the southern tip the sea cuts off a last piece of land, Chera Dwip, at every high tide.", "The reef and the turtles have had a hard time, so the government now limits who may come and when. Plan around the rules and you get an island with room to breathe."],
    see: [["Chera Dwip", "Coral rock at the far end. Go and come back at low tide."], ["West beach at dusk", "The sun goes down straight into the water."], ["Fresh catch", "Eat whatever came in that morning."]],
    best: [11, 0], shut: [1, 2, 3, 4, 5, 6, 7, 8, 9], days: [1, 2], how: [["Ship", "In the open months, ships sail from the Cox's Bazar side."]],
    rule: "The island is open for only part of the winter, with a daily limit, and you need a travel pass with a QR code. In the last published rules November was for day trips, December and January allowed nights, and February was closed. The rules change, so read the newest notice first.",
    shots: ["stmartin", "moonboats", "net"],
  },
  {
    slug: "sajek", name: "Sajek Valley", big: "SAJEK", bn: "সাজেক", div: "Chattogram", kinds: ["hills"], lat: 23.38, lon: 92.29, photo: "sajek", layer: { key: "sajek", y: 44, ym: 40, x: .56, v: 1 }, tone: "#5a4a78",
    line: "Wake up above the cloud. Breakfast is on the ridge, the valley is somewhere below.",
    text: ["Sajek is one road along a ridge, with small wooden guest houses on both sides and hills folding away towards Mizoram. After rain and in the cool months, cloud fills the valley at night and burns off by nine.", "Climb Konglak hill for the first light. The people who live here are mostly Lushai and Tripura, so you are a guest in a village, not only at a view point."],
    see: [["Konglak hill", "The highest point, a short climb before sunrise."], ["Ruilui village", "The long street on the ridge, best in the early morning."], ["Hajachora waterfall", "A stop on the way up from Dighinala."]],
    best: [8, 9, 10, 11, 0, 1], days: [2, 2], how: [["Coach", "Overnight from Dhaka to Khagrachhari or Dighinala."], ["Open jeep", "A shared chander gari goes up in the escorted convoy, twice a day."]],
    rule: "Vehicles go up and down in a convoy at fixed hours. Visitors from abroad need permission from the district office before they travel to the hill districts.",
    shots: ["sajek", "kaptai", "amiakhum"],
  },
  {
    slug: "sundarbans", name: "The Sundarbans", big: "SUNDARBANS", bn: "সুন্দরবন", div: "Khulna", kinds: ["forest", "river"], lat: 21.95, lon: 89.6, photo: "deer", layer: { key: "deer", y: 40, ym: 36, x: .4, v: .92 }, tone: "#15565e",
    line: "The largest mangrove forest on earth. The tide decides the timetable.",
    text: ["You live on a boat for three or four days. At dawn a small rowing boat takes you up the creeks with the engine off, past kingfishers, crocodiles on the mud and deer at the edge of the trees.", "Tigers do live here and hardly anyone sees one. What you do see is fresh prints, and then the forest feels very different."],
    see: [["Kotka", "A watchtower, a meadow full of deer, and a wild beach."], ["Karamjal", "The easy half day from Mongla, on a boardwalk."], ["Hiron Point", "The quiet south, where the rivers meet the sea."], ["Creeks at dawn", "No engine and no talking, for one hour."]],
    best: [10, 11, 0, 1, 2], shut: [5, 6, 7], days: [3, 4], how: [["Coach or train", "Dhaka to Khulna, about four hours by road over the Padma bridge."], ["Boat", "Three or four day trips leave from Khulna and Mongla."]],
    rule: "You enter by boat, with a Forest Department permit and an armed guard on board. The boat company arranges both. The forest closes to visitors for the breeding months, normally June to August.",
    shots: ["deer", "sundarbans", "tigress"],
  },
  {
    slug: "sreemangal", name: "Sreemangal", big: "SREEMANGAL", bn: "শ্রীমঙ্গল", div: "Sylhet", kinds: ["tea", "forest"], lat: 24.31, lon: 91.73, photo: "teamist", layer: { key: "teamist", y: 32, ym: 34, x: .38, v: 1 }, tone: "#2f6b3c",
    line: "Tea in every direction, a rainforest next door, and tea in seven colours to finish.",
    text: ["Rent a bicycle and follow any lane out of town. Within ten minutes there are tea rows on both sides, shade trees above, and pickers walking home with a basket on the back.", "Lawachara forest is twenty minutes away. Go with a local guide at first light and listen: the hoolock gibbons sing before you can see them."],
    see: [["Lawachara National Park", "Gibbons, tall trees and a railway line right through the middle."], ["Tea lanes by bicycle", "Flat, quiet and green."], ["Seven layer tea", "A glass with seven colours. Nobody will tell you how."], ["Baikka Beel", "A wetland full of birds in winter."]],
    best: [9, 10, 11, 0, 1, 2, 3, 4], days: [2, 3], how: [["Train", "Four to five hours from Dhaka, on one of the prettiest lines in the country."], ["Coach", "About five hours from Dhaka."]],
    shots: ["teaman", "rail", "bird"],
  },
  {
    slug: "bandarban", name: "Bandarban", big: "BANDARBAN", bn: "বান্দরবান", div: "Chattogram", kinds: ["hills", "river"], lat: 21.9, lon: 92.4, photo: "amiakhum", layer: { key: "amiakhum", y: 33, ym: 40, x: .6, v: .35, zoom: 1.6, wx: 1, fill: 66 }, tone: "#17614f",
    line: "The highest hills in the country, with rivers cut deep between them.",
    text: ["The easy version is a jeep to Nilgiri for the sunrise and lunch by the Sangu river. The other version starts in Thanchi: a narrow boat upstream between boulders, then hours on foot to Nafakhum and Amiakhum.", "Every valley here has its own people, language and food. Marma, Mro, Bawm, Tripura. Hire a guide from the village you walk through and the day gets better."],
    see: [["Nafakhum", "A wide, loud waterfall on the Remakri river."], ["Amiakhum", "Still green water in a gorge, crossed on a bamboo raft."], ["Nilgiri", "A ridge above the cloud, reached by road."], ["Golden Temple", "A bright Buddhist temple on a hill near the town."]],
    best: [9, 10, 11, 0, 1, 2], days: [3, 5], how: [["Coach", "Overnight from Dhaka, or about three hours from Chattogram."], ["Jeep and boat", "From Bandarban town to Thanchi, then the Sangu river."]],
    rule: "Treks need a registered local guide and your name in the book at each camp. Some areas close at short notice, and visitors from abroad need a permit first. Ask the district office or your guide.",
    shots: ["amiakhum", "nafakhum", "kaptai"],
  },
  {
    slug: "paharpur", name: "Paharpur", big: "PAHARPUR", bn: "পাহাড়পুর", div: "Rajshahi", kinds: ["history"], lat: 25.03, lon: 88.98, photo: "paharpur", layer: { key: "paharpur", y: 34, ym: 34, x: .5, v: .9, dark: true }, tone: "#8a4a22",
    line: "A monastery from the eighth century, with 177 small rooms around one great temple.",
    text: ["Somapura Mahavihara was one of the largest Buddhist monasteries south of the Himalayas. Monks came here from Tibet to study. Today it is a red brick hill in the middle of rice fields, and most mornings you share it with goats.", "Walk the outer wall first, along the row of cells, and only then go to the middle. The terracotta plates at the base show animals, dancers and everyday life."],
    see: [["The central temple", "A cross shaped brick mound with terracotta plates at the foot."], ["The 177 cells", "The square of monks' rooms around it."], ["The museum", "Small, and good for an hour."]],
    best: [10, 11, 0, 1], days: [1, 1], how: [["Train", "Dhaka to Joypurhat or Santahar, then about half an hour by road."]],
    rule: "UNESCO World Heritage since 1985. Please stay off the brickwork.",
    shots: ["paharpur", "paharpurair", "mustard"],
  },
  {
    slug: "ratargul", name: "Ratargul", big: "RATARGUL", bn: "রাতারগুল", div: "Sylhet", kinds: ["forest", "river"], lat: 25.0, lon: 91.92, photo: "ratargul", tone: "#2c6e1e",
    line: "A forest that stands in water. You row between the branches.",
    text: ["From June to about October the water rises several metres and the trees keep growing in it. A boatman takes you in with one oar, ducking under branches, until the road is a memory.", "Take the smallest boat, leave the speaker at home, and go early. In winter the water is gone and you can walk where the boats were."],
    see: [["The flooded forest", "About two hours in a small rowing boat."], ["Bisnakandi", "Cold clear water over stones, on the way to the border hills."]],
    best: [5, 6, 7, 8, 9], days: [1, 1], how: [["From Sylhet", "About an hour by road, then a rowing boat."]],
    shots: ["ratargul", "boatsair", "bisnakandi"],
  },
  {
    slug: "jaflong", name: "Jaflong and Bisnakandi", big: "JAFLONG", bn: "জাফলং", div: "Sylhet", kinds: ["hills", "river"], lat: 25.16, lon: 92.02, photo: "bisnakandi", layer: { key: "bisnakandi", y: 24, ym: 26, x: .5, v: .35 }, tone: "#24597d",
    line: "Rivers come down from Meghalaya so clear that you can count the stones.",
    text: ["The border runs along the foot of the hills. On this side the rivers spread out, shallow and cold, over a floor of round stones. People come to sit in the water, and that is really the whole plan.", "Jaflong has the view of the hanging bridge on the Indian side. Bisnakandi is further, wetter and prettier. In the rains, waterfalls show up all along the hills."],
    see: [["Bisnakandi", "Sit in the stream with your tea."], ["Dawki river view", "The bridge between two hills, just over the border."], ["Lalakhal", "A river that turns blue green in winter."]],
    best: [3, 4, 5, 6, 7, 8, 9, 10], days: [1, 2], how: [["From Sylhet", "One and a half to two hours by road, and a boat for Bisnakandi."]],
    shots: ["bisnakandi", "jaflong", "teaman"],
  },
  {
    slug: "tanguar-haor", name: "Tanguar Haor", big: "TANGUAR HAOR", bn: "টাঙ্গুয়ার হাওর", div: "Sylhet", kinds: ["river"], lat: 25.13, lon: 91.07, photo: "haorboat", layer: { key: "haorboat", y: 22, ym: 24, x: .3, v: .4 }, tone: "#2b6f8f",
    line: "In the rains it is an inland sea. You sleep on the roof of your boat.",
    text: ["The haor fills up in June and the villages turn into islands. You board a wooden houseboat in the morning, swim off the side at noon, and drop anchor near the hills for the night.", "In winter the water shrinks into small lakes and the visitors are birds instead: ducks and geese by the thousand. It has been a Ramsar wetland since 2000."],
    see: [["The watchtower", "Hijal trees standing in the water all around."], ["Niladri lake", "Blue water in an old limestone quarry at Tekerghat."], ["A night at anchor", "Stars, frogs and dinner from the boat kitchen."]],
    best: [5, 6, 7, 8, 11, 0, 1], days: [2, 2], how: [["Coach", "Overnight from Dhaka to Sunamganj."], ["Houseboat", "From Sunamganj or Tahirpur, normally two days and one night."]],
    shots: ["haorboat", "haor", "bird"],
  },
  {
    slug: "rangamati", name: "Rangamati", big: "RANGAMATI", bn: "রাঙ্গামাটি", div: "Chattogram", kinds: ["hills", "river"], lat: 22.65, lon: 92.17, photo: "kaptai", tone: "#1d5b57",
    line: "A town on islands in a lake, with a red bridge and a boat to everywhere.",
    text: ["Kaptai lake was made by a dam in the 1960s, and the old valley is still down there. What is left on top is a maze of green islands. Hire a boat for the day and let the boatman choose the order.", "Cross the hanging bridge, stop at Shuvolong for the waterfall in the wet months, and eat chicken cooked in bamboo on one of the islands."],
    see: [["The hanging bridge", "The picture everyone takes, and it is still nice."], ["Shuvolong", "A narrow pass with a waterfall in the rains."], ["Chakma weaving", "Handlooms and shawls in the town market."]],
    best: [9, 10, 11, 0, 1, 2], days: [2, 2], how: [["Coach", "Overnight from Dhaka, or about two and a half hours from Chattogram."]],
    rule: "Visitors from abroad need permission from the district office for the hill districts.",
    shots: ["kaptai", "sajek", "nafakhum"],
  },
  {
    slug: "kuakata", name: "Kuakata", big: "KUAKATA", bn: "কুয়াকাটা", div: "Barishal", kinds: ["sea"], lat: 21.82, lon: 90.12, photo: "kuakata", tone: "#9a4419",
    line: "One beach that faces the sunrise and the sunset. You can watch both on the same day.",
    text: ["Kuakata is what Cox's Bazar was a long time ago: 18 kilometres of wide sand, fishing boats, dried fish on bamboo racks, and motorbikes for hire to see it all.", "Rakhine families have lived behind the beach for over two hundred years, and their temple in the village holds a large seated Buddha."],
    see: [["Gangamati", "The east end, for the sunrise."], ["Lebur Char", "The west end, for the sunset."], ["Rakhine village", "A temple, weaving, and the well the town is named after."]],
    best: [10, 11, 0, 1, 2], days: [2, 2], how: [["Coach", "Six to seven hours from Dhaka over the Padma bridge."], ["Launch", "Overnight to Barishal or Patuakhali, then by road."]],
    shots: ["kuakata", "padma", "net"],
  },
  {
    slug: "barishal", name: "Barishal backwaters", big: "BARISHAL", bn: "বরিশাল", div: "Barishal", kinds: ["river"], lat: 22.7, lon: 90.33, photo: "guava", tone: "#285a36",
    line: "Canals instead of streets, and a fruit market where nobody gets out of the boat.",
    text: ["At Bhimruli three canals meet, and from July to September growers row in with boats full of guava. Buyers wait in bigger boats. It is over by noon, so sleep nearby and go early.", "Half the fun is getting there. The night launch from Dhaka leaves at dusk, serves dinner, and puts you down in Barishal at dawn."],
    see: [["Bhimruli market", "Guava from July to September, other fruit after that."], ["Floating gardens", "Vegetables grown on rafts of water plants, near Nazirpur."], ["Guthia mosque", "Large, white and mirrored in its own lake."]],
    best: [6, 7, 8], days: [1, 2], how: [["Launch", "Every night from Sadarghat in Dhaka. Book a cabin."], ["Coach", "Three to four hours over the Padma bridge."]],
    shots: ["guava", "gardens", "sadarghat"],
  },
  {
    slug: "old-dhaka", name: "Old Dhaka", big: "OLD DHAKA", bn: "পুরান ঢাকা", div: "Dhaka", kinds: ["history", "city", "river"], lat: 23.71, lon: 90.41, photo: "ahsan", tone: "#9b3f3f",
    line: "Four hundred years in a few square kilometres, and all of it is on the way to lunch.",
    text: ["Start at the river. Sadarghat is the front door of the south, with launches packed side by side and small boats darting between them. The pink palace of the Nawabs, Ahsan Manzil, looks down on all of it.", "Then go in on foot. Shankhari Bazar is one narrow street of shell workers, the Star Mosque is covered in pieces of china, and the smell of kacchi biryani tells you when to stop."],
    see: [["Ahsan Manzil", "The pink palace by the river, now a museum."], ["Lalbagh Fort", "A Mughal fort from the 1670s that was never finished."], ["Sadarghat at five", "When the night launches start to leave."], ["Nazira Bazar", "Kebab and biryani until very late."]],
    best: [10, 11, 0, 1, 2], days: [1, 2], how: [["From the airport", "The metro and a rickshaw beat a car on most days."]],
    shots: ["sadarghat", "kacchi", "rickshaw"],
  },
  {
    slug: "sonargaon", name: "Sonargaon", big: "SONARGAON", bn: "সোনারগাঁও", div: "Dhaka", kinds: ["history"], lat: 23.66, lon: 90.6, photo: "panam", tone: "#7a4a2b",
    line: "An empty street of grand houses, an hour from Dhaka.",
    text: ["Sonargaon was a capital of Bengal long before Dhaka. What people come for now is Panam, one straight street of merchants' houses from the late 1800s. The families left, and the houses stayed.", "Next door is the folk art museum, and across the river, in Rupganj, weavers still make jamdani by hand. Two people, one loom, and months for a single sari."],
    see: [["Panam City", "About fifty old houses along one street."], ["Folk Art Museum", "Boats, dolls, quilts and metalwork in an old mansion."], ["Jamdani weavers", "The craft is on the UNESCO list. Watch before you buy."]],
    best: [10, 11, 0, 1, 2], days: [1, 1], how: [["From Dhaka", "About an hour by road, longer in the evening."]],
    shots: ["panam", "jamdani", "baul"],
  },
  {
    slug: "bagerhat", name: "Bagerhat", big: "BAGERHAT", bn: "বাগেরহাট", div: "Khulna", kinds: ["history"], lat: 22.67, lon: 89.74, photo: "sixtydome", tone: "#5b4630",
    line: "A lost city of mosques, built by a general who was also a saint.",
    text: ["In the 1400s Khan Jahan Ali built a whole town at the edge of the mangroves: roads, bridges, ponds and mosques. The forest took it back after his death, and that is partly why so much is left.", "The Sixty Dome Mosque actually has more than sixty domes, 77 low ones on the roof. Inside, rows of slim pillars keep it cool even in April."],
    see: [["Sixty Dome Mosque", "The biggest and the best kept."], ["Khan Jahan's tomb", "A shrine by a wide pond."], ["Nine Dome Mosque", "Small, square and usually empty."]],
    best: [10, 11, 0, 1, 2], days: [1, 1], how: [["From Khulna", "About an hour by road. It fits well before or after the Sundarbans."]],
    rule: "UNESCO World Heritage since 1985. Cover your shoulders and knees, and take your shoes off inside.",
    shots: ["sixtydome", "sundarbans", "harvest"],
  },
  {
    slug: "kantajew", name: "Kantajew Temple", big: "KANTAJEW", bn: "কান্তজীউ মন্দির", div: "Rangpur", kinds: ["history"], lat: 25.79, lon: 88.67, photo: "kantajew", tone: "#94402a",
    line: "Every brick of it tells a story, and there are thousands of them.",
    text: ["The temple near Dinajpur was finished in 1752. Its walls are covered from the ground up in terracotta plates: scenes from the epics, but also hunters, boats, soldiers and people having an ordinary day.", "It once had nine towers. The great earthquake of 1897 took them, and the walls stayed. Come in the late afternoon, when the low sun brings the figures out."],
    see: [["The terracotta walls", "Start at the bottom row and go round slowly."], ["Nayabad mosque", "Built at about the same time, a short ride away."], ["Ramsagar", "A very large old pond with a park around it."]],
    best: [10, 11, 0, 1, 2], days: [1, 2], how: [["Train", "Eight to nine hours from Dhaka to Dinajpur."], ["Plane", "Dhaka to Saidpur, then about an hour by road."]],
    shots: ["kantafront", "terracotta", "kantajew"],
  },
];

export const place = (slug: string) => places.find((p) => p.slug === slug);
export const divisions: { name: string; bn: string; line: string }[] = [
  { name: "Dhaka", bn: "ঢাকা", line: "The capital, its old river port and the weavers next door." },
  { name: "Chattogram", bn: "চট্টগ্রাম", line: "The long beach, the coral island and the only real mountains." },
  { name: "Sylhet", bn: "সিলেট", line: "Tea, cold rivers and wetlands under the hills of Meghalaya." },
  { name: "Khulna", bn: "খুলনা", line: "Mangroves in the south, a lost city of mosques just above." },
  { name: "Barishal", bn: "বরিশাল", line: "Canals, night launches and a beach with two horizons." },
  { name: "Rajshahi", bn: "রাজশাহী", line: "Mangoes, silk and the great monastery at Paharpur." },
  { name: "Rangpur", bn: "রংপুর", line: "The quiet north, cold mornings and terracotta." },
  { name: "Mymensingh", bn: "ময়মনসিংহ", line: "Garo hills, china clay lakes and the Someshwari river. We are still writing our pages for this one." },
];

const rad = Math.PI / 180;
/** Straight line distance in kilometres. */
export const km = (a: { lat: number; lon: number }, b: { lat: number; lon: number }) => { const x = Math.sin(((b.lat - a.lat) * rad) / 2) ** 2 + Math.cos(a.lat * rad) * Math.cos(b.lat * rad) * Math.sin(((b.lon - a.lon) * rad) / 2) ** 2; return Math.round(12742 * Math.asin(Math.sqrt(x))); };
/** Same flat projection as scripts/geo.py. */
export const xy = (p: { lat: number; lon: number }): [number, number] => [(p.lon - 88) * Math.cos(23.7 * rad) * 100, (26.7 - p.lat) * 100];
export const dhaka = { lat: 23.78, lon: 90.4 };
export const near = (p: Place, n = 3) => places.filter((x) => x !== p).map((x) => ({ p: x, km: km(p, x) })).sort((a, b) => a.km - b.km).slice(0, n);
