export type Advice = { id: string; name: string; bn: string; intro: string; items: [string, string][] };
export const advice: Advice[] = [
  { id: "visa", name: "Visa and entry", bn: "ভিসা", intro: "Rules change without much notice. Read the page of the embassy that looks after your country before you buy a ticket.", items: [
    ["Visa on arrival", "Many nationalities can get one at the airports in Dhaka, Chattogram and Sylhet. It is around 51 US dollars, in cash, for up to 30 days. It is not given at land borders."],
    ["Before you fly", "Some countries need a visa from an embassy first. The official site is visa.gov.bd."],
    ["What to have in your hand", "A passport with six months left, a return ticket, a hotel booking with a phone number, and clean dollar notes."] ] },
  { id: "around", name: "Getting around", bn: "যাতায়াত", intro: "Nothing is far, and everything takes longer than the map says.", items: [
    ["Trains", "Slow, cheap and good company. Seats open some days ahead and go quickly, so buy early, or let your hotel help."],
    ["Launches", "Night boats go from Dhaka to Barishal and the south. A cabin costs about the same as a simple hotel room, and you arrive rested."],
    ["Coaches", "They go everywhere. Pay a little more for the big air conditioned ones, and avoid the road at night if you can."],
    ["Planes", "Dhaka to Cox's Bazar, Sylhet, Chattogram, Jashore and Saidpur, each in under an hour."],
    ["In town", "Metro in Dhaka, app cars, green CNG taxis, and rickshaws for the last bit. Agree on the price first when there is no meter."] ] },
  { id: "permits", name: "Permits", bn: "অনুমতি", intro: "Four places where you need a paper or a guide.", items: [
    ["The hill districts", "Visitors from abroad need permission from the district office for Rangamati, Khagrachhari and Bandarban. Treks need a registered guide, and some areas close at short notice."],
    ["The Sundarbans", "You need a boat, a Forest Department permit and an armed guard. A tour boat brings all three. Normally closed from June to August."],
    ["Saint Martin's Island", "A travel pass with a QR code, a daily limit, and only a part of the winter. Look for the newest notice before you plan around it."],
    ["Drones", "Do not bring one without written permission. It can be taken away at the airport."] ] },
  { id: "money", name: "Money and phone", bn: "টাকা ও ফোন", intro: "The money is called taka, written ৳. Cash still wins outside the cities.", items: [
    ["Cash and cards", "Bank machines are easy to find in towns. Hotels and larger shops take cards, markets and boats do not. Carry small notes."],
    ["SIM card", "You can buy one at the airport with your passport. Data is cheap, and coverage is good almost everywhere except deep in the hills and the mangroves."],
    ["Tipping", "Not expected everywhere, always welcome. Boatmen and guides live from it."] ] },
  { id: "safety", name: "Health and safety", bn: "নিরাপত্তা", intro: "People will go out of their way to help you, often before you ask.", items: [
    ["Emergency", "Call 999 for police, fire or an ambulance. For general government information the number is 333."],
    ["Water", "Do not drink from the tap. Buy sealed bottles, or bring a filter and make less rubbish."],
    ["Mosquitoes", "Dengue is around, above all in and after the rains. Use repellent in the daytime too. Ask a doctor about malaria tablets if you go into the hills."],
    ["Clothes and manners", "Light, loose and covering shoulders and knees is comfortable everywhere. Shoes off at homes, mosques and temples. Eat with your right hand."],
    ["News", "Look at the travel advice of your own government before you go, and avoid big political gatherings."] ] },
];
export const words: [string, string, string][] = [["Hello", "Assalamu alaikum, or nomoshkar", "আসসালামু আলাইকুম / নমস্কার"], ["How are you?", "Kemon achhen?", "কেমন আছেন?"], ["Thank you", "Dhonnobad", "ধন্যবাদ"], ["How much is it?", "Koto taka?", "কত টাকা?"], ["A little less, please", "Ektu komie din", "একটু কমিয়ে দিন"], ["Less chilli, please", "Jhal kom deben", "ঝাল কম দেবেন"], ["Very tasty", "Khub moja", "খুব মজা"], ["Where is the ghat?", "Ghat ta kothay?", "ঘাটটা কোথায়?"], ["One more tea", "Aar ek kap cha", "আর এক কাপ চা"], ["I am lost", "Ami poth hariye felechhi", "আমি পথ হারিয়ে ফেলেছি"]];
