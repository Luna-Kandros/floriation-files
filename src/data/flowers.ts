export type Flower = {
  id: string;
  name: string;
  color: string;
  meaning: string[];
  street: string; // how pop media misreads it
  note: string; // archive remark
};

export const FLOWERS: Flower[] = [
  { id: "daisy", name: "Daisy", color: "#f2ecff", meaning: ["innocence", "new beginnings"], street: "Filed under 'harmless' by every office quiz.", note: "Does not mean naïve. Means the first thing in the room that still believes in tomorrow." },
  { id: "rose", name: "Rose", color: "#ff5c8a", meaning: ["passion", "love", "secrecy"], street: "'Never date one,' says every glossy column — right before listing their top ten dates.", note: "The thorns are an answer, not a question." },
  { id: "wildrose", name: "Wild Rose", color: "#e86a8e", meaning: ["defensive thorns", "resilience"], street: "'Independent — probably cold.' Wrong word again.", note: "Bounces hostility back at the sender. The barrier is the gift." },
  { id: "fmn", name: "Forget-me-not", color: "#6fb8ff", meaning: ["true love", "remembrance"], street: "Tumblr aesthetic of the year.", note: "A flower that is mostly about who is not in the room." },
  { id: "marigold", name: "Marigold", color: "#ffa63a", meaning: ["grief", "protective rage"], street: "Misread as 'sunny'. It is the colour of a hallway at a funeral.", note: "Floriation hardest when someone else is in danger." },
  { id: "laurel", name: "Laurel", color: "#8be28b", meaning: ["victory", "ambition"], street: "'Is your boss a Laurel?' — five signs, no evidence.", note: "Ambition is not a crime. In 2012 it is a tag." },
  { id: "poppy", name: "Poppy", color: "#ff5a4d", meaning: ["sleep", "peace", "death"], street: "Printed on pharma-adjacent wellness mugs. Nobody reads the second meaning.", note: "Peace and its cost, in one head. Flowers repeat: two carriers in this archive share it." },
  { id: "ashpoppy", name: "Ash Poppy", color: "#9a9187", meaning: ["suppressed ambition", "smoke"], street: "Barely covered. Looks 'moody' in photography.", note: "Grey petals, grey resolve. Frequently found in pulpits that forbid floriation." },
  { id: "sunflower", name: "Sunflower", color: "#ffd23f", meaning: ["loyalty", "seeking light"], street: "Hired for charm in hospitality, quietly.", note: "Turns toward people. This is not always comfortable for the people." },
  { id: "iris", name: "Iris", color: "#8f7bff", meaning: ["wisdom", "revelation"], street: "Premium-restaurant 'mood-enhancing' kitchen staff, off the books.", note: "Messenger flower. Delivers whether or not you asked." },
  { id: "blackiris", name: "Black Iris", color: "#4a3d6b", meaning: ["suppressed power", "dark resolve"], street: "Goth fashion. That's the whole coverage.", note: "Unyielding will, kept under high-dose suppression. The floriation is a rumour even to its carrier." },
  { id: "whiteiris", name: "White Iris", color: "#e6e0ff", meaning: ["wisdom", "disciplined grace"], street: "'Elegant professor flower.' Half right.", note: "Clear insight with a steady pulse. Favoured by people who teach others to breathe." },
  { id: "lily", name: "Lily", color: "#fff1c9", meaning: ["purity", "rebirth", "stillness"], street: "'Elegant, calm, unbothered.' Not always.", note: "The first flower on file. Whose it was — the file does not say." },
  { id: "whitelotus", name: "White Lotus", color: "#eaf6ff", meaning: ["rebirth from mud", "clear reflection"], street: "'Zen.' They say that about the calmest people in the ward too.", note: "Clarity grown out of wreckage. Mirrors are dangerous instruments." },
  { id: "pinklotus", name: "Pink Lotus", color: "#ffb3d9", meaning: ["induced euphoria", "velvet dependency"], street: "Spa branding. Very expensive spa branding.", note: "The warmth is real. So is the hook. BNBC case files are thick with it." },
  { id: "hyacinth", name: "Hyacinth", color: "#a06bf7", meaning: ["sorrow", "forgiveness", "play"], street: "Now mostly a logo.", note: "Emblem of the League. Purple hyacinth: please forgive me — said by the people with the lawyers." },
  { id: "thistle", name: "Thistle", color: "#d46bff", meaning: ["defiance", "retaliation", "endurance"], street: "'Why you shouldn't date a Thistle.' Eleven pages.", note: "Armoured, not hostile. Learn the difference." },
  { id: "windflower", name: "Windflower", color: "#7fe5ff", meaning: ["anticipation", "fragility"], street: "Barely appears in the media. Barely appears at all.", note: "Weather-flower. Reacts to rooms, not words. One case is discussed only in the staff room." },
  { id: "orchid", name: "Orchid", color: "#ff7de0", meaning: ["refinement", "rare beauty"], street: "Luxury-spa favourite.", note: "Needs care. Gives devotion in return — or lowers your defenses and calls it conversation." },
  { id: "periwinkle", name: "Periwinkle", color: "#8a97ff", meaning: ["tender memory", "steadfast"], street: "Overlooked, and that is how it likes it.", note: "Remembers what you said in March. Smoothes it over, too." },
  { id: "cactus", name: "Cactus", color: "#6ee7b0", meaning: ["endurance", "warmth that lasts"], street: "'Prickly.' Wrong word.", note: "Flowers rarely; every floriation is a decision." },
  { id: "mountainsage", name: "Mountain Sage", color: "#a8c4a2", meaning: ["endurance", "grounding"], street: "Herbal-tea aisle.", note: "Silver-green leaves around the forearms when tense. Frozen earth that cannot be pushed down." },
  { id: "greysage", name: "Grey Sage", color: "#b8bcb2", meaning: ["clarity", "discernment"], street: "'Smells nice.' It smells like truth, actually.", note: "Reads whether a person is persuaded or willing. Filed quietly under 'useful in moderation'." },
  { id: "clarysage", name: "Clary Sage", color: "#c9c2a8", meaning: ["relief from pain", "soothing touch"], street: "Aromatherapy catalogues love it.", note: "Pain leaves where the hand rests. Tattoo studios have never been calmer." },
  { id: "wormwood", name: "Wormwood", color: "#8aa17e", meaning: ["bitterness", "protection from illusion"], street: "'Goth herbalist.' She would sell you that label for $19.99.", note: "Bitter static against every reader in the room. The shopkeeper's own mind stays sober." },
  { id: "chamomile", name: "Chamomile", color: "#f5e6a8", meaning: ["patience in adversity", "humility"], street: "Sleepy-time tea jokes.", note: "Absorbs other people's storms. The price accumulates somewhere private." },
  { id: "whiteclover", name: "White Clover", color: "#e8f4d8", meaning: ["modesty", "quiet reassurance"], street: "Lawn flower. Invisible in every sense.", note: "Dampens the fight-or-flight reflex nearby. Wonderful in class. Dangerous in a fire drill." },
  { id: "snowdrop", name: "Snowdrop", color: "#eef7ef", meaning: ["hope in winter", "quiet resilience"], street: "'So delicate!' — said to the least breakable person in the building.", note: "Endurance that bullies mistake for an easy target, exactly once." },
  { id: "lavender", name: "Lavender", color: "#b49ae8", meaning: ["calm clarity", "nocturnal refuge"], street: "Candle shop staple. Sleep spray. Socks.", note: "Broadcasts its carrier's mood through music. The room feels whatever the DJ feels." },
  { id: "lilac", name: "Lilac", color: "#c9a8f0", meaning: ["first love", "nostalgia", "youth's memories"], street: "Romantic playlists and wedding blogs.", note: "A voice that opens other people's drawers of memory. Some drawers should stay shut." },
  { id: "belladonna", name: "Belladonna", color: "#7a4a8a", meaning: ["toxic devotion", "silence", "dark fixation"], street: "Goth romance covers.", note: "Beauty and poison in one plant — trust dissolves where the skin is touched." },
  { id: "datura", name: "Datura", color: "#9b5fc0", meaning: ["deceitful charm", "hidden poison"], street: "'Mysterious party girl flower.' Sure.", note: "Charm at a distance, sting on contact. The public humiliation is part of the camouflage." },
  { id: "hellebore", name: "Black Hellebore", color: "#7fa8c9", meaning: ["antidote to madness", "winter defiance"], street: "Christmas rose, says the florist. Wrong season, wrong mood.", note: "Cools its own carrier's panic into cold action. Repeated use leaves the heart a stone for a while." },
  { id: "violet", name: "Violet", color: "#b39ddb", meaning: ["modesty", "invisibility", "hidden loyalty"], street: "Shy-flower stereotypes.", note: "Attention slides off. Entire archives have gone missing with a violet in the room." },
  { id: "dandelion", name: "Dandelion", color: "#ffd84d", meaning: ["persistence", "scattered truth"], street: "Weeds. Wishes. Children's games.", note: "Seeds spread; the truth with them. Press rooms keep windows closed." },
  { id: "burdock", name: "Wild Burdock", color: "#b0a078", meaning: ["street resilience", "deflection", "grit"], street: "Nobody writes about burdock. That's the point.", note: "Faces blur in dim light. Couriers' favourite occupational hazard, solved." },
  { id: "chicory", name: "Chicory", color: "#8fb8e8", meaning: ["clarity", "watchful distance"], street: "Coffee substitute jokes.", note: "Reads patterns in text like weather on a screen. The eyes pay the bill." },
  { id: "heather", name: "Wild Heather", color: "#d8a0c8", meaning: ["hardiness", "wild freedom"], street: "'Scotch vibes.' Sold as souvenirs.", note: "Senses soil, weather and fatigue. Free-jurisdiction favourite." },
  { id: "blacktulip", name: "Black Tulip", color: "#5c4a7a", meaning: ["cold ambition", "hidden toxicity"], street: "Wall Street poetry.", note: "Rarely manifests. Kept hidden like a second wallet. Boardrooms feel it anyway." },
  { id: "ivy", name: "Ancient Ivy", color: "#6faf6f", meaning: ["collective resonance", "fidelity"], street: "Wedding-arch decoration.", note: "Grows toward whatever holds it up — including entire congregations." },
  { id: "spiderlily", name: "Spider Lily", color: "#e85a7a", meaning: ["afterlife", "death", "rebirth"], street: "'Edgy aesthetic.' Anime icons.", note: "The flower on the other side of memory. Its carriers edit what the room remembers." },
  { id: "immortelle", name: "Immortelle", color: "#e8c86a", meaning: ["preserved memory", "eternity"], street: "Anti-aging cream ingredient lists.", note: "Golden flowers near the hands when excited. Rooms remember their own history around it." },
  { id: "lilyvalley", name: "Lily of the Valley", color: "#f4f9e8", meaning: ["quiet solace", "fragility", "return of happiness"], street: "Bridal bouquets. Royal wedding coverage.", note: "Softens sensory overload in a radius. Fragile-looking; glasshouses thrive on it." },
  { id: "jasmine", name: "Jasmine", color: "#f8f2d8", meaning: ["soothing comfort", "quiet intimacy"], street: "Perfume ads at 2 a.m.", note: "A scent that lowers fever and pulse. Sleepy carrier, calm street corner." },
  { id: "thyme", name: "Thyme", color: "#9fc49f", meaning: ["courage", "guarding the threshold"], street: "Spice-rack humour.", note: "Those who guard doorways with their presence. Aggression stops at the porch." },
  { id: "cornflower", name: "Blue Cornflower", color: "#7ab0e8", meaning: ["delicate hope", "fragile calm"], street: "'Soft boy flower.' The tabloids will survive.", note: "A quiet tide of stillness. New carriers often meet it in their worst week." },
];

export const flowerById = (id?: string) => FLOWERS.find((f) => f.id === id);
