// Everything the site says and shows. To add a film, a person, a client or a kind of work, edit this file only; the
// layouts take any number of them. Then run: npx vite build && node audit/qa/assets.mjs && node audit/qa/verify.mjs
export const src = (name) => `assets/${name}.webp`
// The same picture at several widths, so each screen gets one sharp enough for it and no bigger.
export const sizesOf = (name, widths) => widths.map((w) => `assets/${name}-${w}.webp ${w}w`).join(', ')

// The studio's one public number and address. Never anyone's personal ones. +91: an Indian number.
const NUMBER = '917899089966'
const EMAIL = 'haaruve.studios@gmail.com'
const MESSAGE = "Hi Haaruve, I have something in mind. I'd love to explore it with you."
export const CONTACT = {
  phone: '+91 78990 89966',
  tel: `tel:+${NUMBER}`,
  email: EMAIL,
  mailto: `mailto:${EMAIL}?subject=A%20project%20for%20Haaruve`,
  whatsapp: `https://wa.me/${NUMBER}?text=${encodeURIComponent(MESSAGE)}`,
}

// Copy and images come from the live HAARUVE site (haaruve-site/index.html and site.js).
// The About page copy (owner's words, updated 18 Dec 2026), one paragraph each. The last line is set bold, at the same size as the rest.
export const STORY = [
  'Born in Bengaluru. Made for a world without limits.',
  'We tell stories, make films, build brands and create intelligent systems. We believe there’s never a limit to how far an idea can fly.',
  'In Kannada, that belief has a name.',
  'Haaruve. I will fly.',
]

// Three numbers about impact, with no project or person named. 250M+, 500K+ and 15 years are the team's own figures.
// Split into figure, unit and plus so each can be set apart; sr is what a screen reader says.
export const STATS = [
  { n: '250', unit: 'M', plus: true, label: 'Views', sr: 'More than 250 million' },
  { n: '500', unit: 'K', plus: true, label: 'Children reached', sr: 'More than 500 thousand' },
  { n: '15', label: 'Years of craft', sr: '15' },
]

// Clients, platforms and partners from the team's films, each listed once.
// Each entry: name, file in public/assets/brands, width of that PNG. Marks are white on transparent, 180px tall.
// Order matters: big names alternate with the local ones, and the smallest are only seen towards the end.
// Each file is trimmed at the sides, so the gap between any two marks is the same.
// Each mark's visible ink, measured from the files with its transparent padding trimmed: [ink height / canvas height, ink
// width / ink height]. The logo strip sizes by this, so a wide wordmark and a tall seal look equally big (Sections.jsx).
export const INK = {'abbs-studios':[0.58,3.61],ahc:[0.57,4.02],airaa:[0.71,2.1],arcfront:[0.38,9.28],canon:[0.51,4.8],comiccon:[0.8,1.89],curley:[0.9,0.65],darkbird:[0.98,0.82],discovery:[0.58,4.01],dolby:[0.56,3.98],emids:[0.39,5.64],flipkart:[0.43,3.69],'forest-dept':[0.73,2.66],gobrahma:[0.82,1.94],'govt-karnataka':[0.91,1.11],imax:[0.46,5.3],indiverse:[0.54,4.22],jsw:[0.76,2.13],'jungle-lodges':[0.87,1.63],mirchi:[0.69,2.35],mudskipper:[0.91,1.1],'museum-of-solutions':[0.91,1.48],my20:[0.7,2.5],ncscm:[0.62,2.51],netflix:[0.57,3.73],'prime-video':[0.62,3.18],prk:[0.91,1.21],'pvr-inox':[0.41,6.03],'sbi-foundation':[0.5,7.11],scaler:[0.27,7.1],sikshana:[0.91,2.63],tempayy:[0.79,1.94],'wild-karnataka':[0.86,1.66]}

export const BRANDS = [
  // Big marks and small ones alternate; Dolby ends the list so it sits just left of Netflix as the strip loops.
  ['Netflix', 'netflix', 384], ['Prime Video', 'prime-video', 356], ['GoBrahma Productions', 'gobrahma', 305], ['Discovery Channel', 'discovery', 417], ['ArcFront', 'arcfront', 640], ['Canon', 'canon', 437], ['Jungle Lodges and Resorts', 'jungle-lodges', 255], ['Emids', 'emids', 395], ['Sikshana Foundation', 'sikshana', 432],
  ['Scaler', 'scaler', 362], ['IMAX', 'imax', 440], ['Wild Karnataka', 'wild-karnataka', 257], ['Radio Mirchi', 'mirchi', 291], ['Government of Karnataka', 'govt-karnataka', 182], ['Australian High Commission', 'ahc', 410], ['PVR INOX', 'pvr-inox', 440], ['Museum of Solutions', 'museum-of-solutions', 243], ['Comic Con India', 'comiccon', 276],
  ['Flipkart', 'flipkart', 284], ['Mudskipper', 'mudskipper', 180], ['SBI Foundation', 'sbi-foundation', 640], ['NCSCM', 'ncscm', 281], ['ABBS Studios', 'abbs-studios', 379], ['JSW Group', 'jsw', 290], ['Hello Tempayy', 'tempayy', 278], ['Airaa Academy', 'airaa', 270], ['PRK', 'prk', 199],
  ['Indiverse', 'indiverse', 409], ['MY20', 'my20', 315], ['Curley Street Media', 'curley', 106], ['Darkbird Films', 'darkbird', 145], ['Karnataka Forest Department', 'forest-dept', 350], ['Dolby', 'dolby', 398],
]

// The four kinds of work, with the owner's pictures and copy (Haaruve_Website_Assets.zip, December 2026; the prism and
// the film light chosen by the owner on 5 December). Each tile
// opens its picture full screen (Carousel.jsx), at #explore-<key>. The pictures are generated concepts, labelled as
// such when full screen. widths = the sizes supplied, largest last; nothing is upscaled. r = the picture's width / height:
// on desktop a tile never grows wider than its picture's shape, so hovering never crops a head or a prism's top.
export const AREAS = [
  { key: 'films', title: 'Films', line: 'Docu · Fiction · Originals', file: 'card-films', widths: [480, 960, 1672], r: 1672 / 941, pos: 'object-[70%_50%]', alt: 'Close-up of an elephant in warm light and suspended dust',
    about: 'We are drawn to stories in all their forms. The extraordinary, the everyday, the untamed and the imagined. We develop and produce films across documentaries, fiction, wildlife, nature, culture, commercials and campaigns. From the initial idea and research to conceptualisation, scripting, writing, visual development and direction, we take stories from thought to screen.', work: '#reel' },
  { key: 'branding', title: 'Branding', line: 'Campaigns · Brand Stories · Socials', file: 'card-brands', widths: [480, 721], r: 721 / 460, pos: 'object-[58%_45%]', alt: 'Road cyclist silhouetted against the setting sun',
    about: 'Every great brand has a world of its own, and we help build it. We shape brand strategy, identity and communication, from naming, positioning and visual identity to guidelines and creative direction. We also make pitch decks, campaigns, digital content and social strategy that give a brand a distinct voice.', work: '#reel' },
  { key: 'ai', title: 'AI', line: 'Agentic · Automation', file: 'card-prism', widths: [480, 768], r: 768 / 512, pos: 'object-[65%_50%]', alt: 'A glass prism on a dark surface, splitting light into colour',
    about: 'We bring the latest in AI and creative technology into how ideas are developed and executed. We integrate the right tools into each project, building AI-assisted workflows, custom systems and automation across production. From visual development to technical experimentation, we pair creative thinking with technical capability.', work: '#reel' },
  { key: 'production', title: 'Production', line: 'Crew · Field · Post', file: 'card-light', widths: [480, 960, 1672], r: 1672 / 941, pos: 'object-[74%_50%]', alt: 'A film light with open barn doors throwing a warm beam through drifting dust',
    about: 'We take care of everything it takes to bring a project to life. Our production team handles end-to-end execution across films, commercials, campaigns and branded content: budgeting, scheduling, locations, casting, crew, equipment and logistics. From small independent shoots to large productions, we manage people and timelines from planning to final delivery.', work: '#reel' },
].map((a) => ({ ...a, img: `${a.file}-${a.widths.at(-1)}`, srcSet: sizesOf(a.file, a.widths) }))

// Full-screen pauses between sections: one photo edge to edge, text placed in its empty space so it never covers the subject.
// pos / box / shade are per photo: where the picture sits, where the words go, and the eased fades (.scrim in index.css)
// that darken it. stack = headline above the picture, words and button on it. tall = a portrait crop for portrait screens.
// "Explore …" buttons (#explore-<key>) travel to that tile in Horizon to horizon, open it out and open it (Sections below).
export const INTERLUDES = {
  // The shepherd, his goat and his dog fill the middle of the frame; the title sits low, on the soft foreground soil,
  // clear of his face on every screen. Portrait screens get a 9:16 crop around the three of them.
  story: {
    img: 'shepherd-2560', srcSet: sizesOf('shepherd', [1600, 2560, 3840]), sizes: '(max-aspect-ratio: 16/9) 178vh, 100vw',
    tall: sizesOf('shepherd-portrait', [1080, 1215]), alt: 'A shepherd walking across open ground with his goat and his dog under a cloudy sky',
    pos: 'object-[50%_38%]', ground: true,
    title: 'Epic worlds, epic stories', cta: 'Explore', href: '#reel',
  },
  // 1920px is the camera file's full size. The picture is moved in from the edge and its cut side melts into the black.
  production: {
    // Portrait screens: the face whole in a frame (phones a 4:5 crop of the original, tablets 4:3), the words straight
    // under it. Landscape: full screen, the face whole on the left, the words on the soft background to his right.
    img: 'people-portrait-1920', srcSet: sizesOf('people-portrait', [1200, 1920]), tall: sizesOf('people-portrait-tall', [640, 864]),
    sizes: '(orientation: portrait) 134vw, (max-aspect-ratio: 16/9) 178vh, 100vw',
    alt: 'Close portrait of an older man in a cream turban', stack: true,
    title: 'Made by people, on the ground', line: 'Some things only people can do: be there, earn trust, and wait for the light.', cta: 'Explore production', href: '#explore-production',
  },
  // The finale: the fireflies edge to edge, everything centred on them. No faces here.
  next: {
    img: 'fireflies-2048', srcSet: sizesOf('fireflies', [1200, 2048]), sizes: '(max-aspect-ratio: 16/9) 180vh, 100vw',
    alt: 'A tree lit by thousands of fireflies against a deep blue night', pos: 'object-[50%_40%]', sparks: true,
    // Clean cuts at both edges (17 Dec 2026): no fade into the sections above and below; the words keep their own soft pool.
    box: 'items-center justify-center text-center [&_h2]:mx-auto [&_h2]:max-w-[14ch] [&_p]:mx-auto',
    title: 'Ready to take flight?', line: 'Every story starts as a small light. Let’s see how far yours can fly.', cta: 'Let’s find out.', href: '#contact',
  },
}

// Behance projects. `by` is what the team did on it, with no names.
// yt = YouTube id, vimeo = Vimeo id with its hash; both play in a dialog. href = opens elsewhere (no embeddable source).
// No yt, vimeo or href = the poster alone. Order set by the owner (Phase 00). tags = categories, kept for when filters return.
// Rows that stand open for the number of posters across; the rest wait behind "See more". Four rows on phones and
// tablets (2, 3 or 4 across), two on desktop at 5 across (owner, 17 Dec 2026).
export const FILM_ROWS = (across) => (across >= 5 ? 2 : 4)
export const FILMS = [
  // Order set by the owner on 10 December 2026 (rows of five on desktop; revised that evening). The first
  // FILM_ROWS rows stand open; the rest wait behind "See more". Homecoming and Airaa, Sharavati and Emids swapped 17 Dec.
  // Posters are 2:3. Gandhada Gudi and Wild Karnataka use their release posters; Jwala, Kali and Homecoming the
  // originals published on indiverse.live (Jwala's is 4:5, so it sits whole on black: fit 'contain'). The rest are made from each film's own artwork; Sharavati,
  // BMW X5 and Emids are the owner's new posters of 10 December. Shikshana opens on Vimeo (no embed details there).
  { title: 'Gandhada Gudi', kind: 'Theatrical and OTT', tags: ['Theatrical', 'Trailers'], img: 'poster-gandhada-gudi', yt: 'UdPisHeGMQM', by: 'Dr Puneeth Rajkumar’s final adieu: a multi-lingual feature film produced by Ashwini Puneeth Rajkumar and directed by Amoghavarsha.' },
  { title: 'Rooting for Roona', kind: 'Netflix documentary', tags: ['Social impact'], img: 'p-roona', yt: 'IA8GXpQDtSA', by: 'A Netflix documentary on baby Roona Begum, born with hydrocephalus in the North East of India.' },
  { title: 'Wild Karnataka', kind: 'Blue chip documentary', tags: ['Theatrical'], img: 'poster-wild-karnataka', yt: 'Ro9oZ8rQHxs', by: 'Narrated by Sir David Attenborough, with music by Ricky Kej: a blue-chip documentary on Karnataka’s wildlife.' },
  { title: 'Jwala', kind: 'Factual Short', tags: ['Social impact', 'Trailers'], img: 'p-jwala-poster', yt: 'x48abQNL110', by: 'On the fringes of Tadoba-Andhari Tiger Reserve, Dr. Anish Andheria and the Wildlife Conservation Trust’s team work with communities to find solutions to human-tiger conflict.' },
  { title: 'Flipkart Campaign', kind: 'Event Launch', img: 'f-flipkart', full: 600, yt: 'FeL-PvwBcuc' },
  { title: 'Indiverse Slate', kind: 'Studio Project Slate', tags: ['Trailers'], img: 'p-indiverse', yt: 'iGtVTNZKn78', by: 'The next cultural export built from the wild.' },
  { title: 'Madagascar Film', kind: 'Canon Brand Film', tags: ['Brand films'], img: 'p-madagascar', yt: 'z-A1N44HVJM', by: 'Canon EOS Ambassador Amoghavarsha JS shows Madagascar’s talent and wildlife, shot on the EOS R5 Mark II.' },
  { title: 'BMW X5 Concept', kind: 'Concept Film', img: 'f-bmw-x5', full: 600, yt: '1EuNPZW7iNU' },
  { title: 'Hello Tempayy', kind: 'Product Launch Ad', tags: ['Brand films', 'Trailers'], img: 'p-tempayy', yt: 'n1-MuTHsIrM' },
  { title: 'JLR Sharavati', kind: 'Tourism Commercial', img: 'f-sharavathi', full: 600, yt: 'VX0RC288Fhs', by: 'Sharavathi Adventure Camp, facing the Talakalale reservoir: a New Year of adventure with family and friends.' },
  { title: 'Homecoming Trailer', kind: 'Immersive Experience', tags: ['Brand films'], img: 'p-homecoming-poster', yt: 'rQHJdOR5eCY' },
  { title: 'Emids Anthem', kind: 'Corporate Short', img: 'f-emids', full: 600, yt: 'R6XR3h5ccmo', by: 'Twenty years of emids in healthcare IT, and the voice inside each of us that says keep on.' },
  { title: 'Airaa School Film', kind: 'Educational orientation film', img: 'f-airaa', full: 600, yt: 'Fp-rWbk8BDc' },
  { title: 'Shikshana Film', kind: 'Social Impact Film', img: 'f-shikshana-foundation', full: 600, href: 'https://vimeo.com/1252631910?share=copy' },
  { title: 'Fringeford Film', kind: 'Eco Tourism Ad', img: 'f-fringeford', full: 600, yt: 'l9i8UJAZckE', by: 'A rewilded plantation in Wayanad: five rooms on 527 acres, with guided wilderness walks.' },
  { title: 'Nothing On My Mind', kind: 'Australian Govt Film', tags: ['Social impact'], img: 'p-nothing-on-my-mind', yt: 'd1E7w6CpUAA' },
  { title: 'Kali', kind: 'Impact Short', tags: ['Social impact'], img: 'p-kali', yt: 'RuVnAwkuTVw', by: 'A 100 year old Janaki and her grandson walk to the source of the river Kali, inside Dandeli Anshi Tiger Reserve.' },
  { title: 'A Coast for Us', kind: 'Film for Central Govt.', img: 'f-a-coast-for-us', full: 600, yt: 'ofuajZK8zCM', by: 'International Conference on Integrated Coastal Zone Management, Chennai, July 2019.' },
]

export const WORK = [
  { title: 'ArcFront', blurb: 'What if AI could help solve the world’s most complex challenges, from medicine to engineering?', kind: 'Advertisement', img: 'w-arcform', yt: 'JjMf3awR6G0', brief: 'In a world where AI is often seen as a threat, what if it could help us solve some of the world’s most complex challenges? From medical innovation and robotics to architecture and engineering, ArcFront brings together specialised data and advanced technologies to tackle problems across industries.' },
  { title: 'Srishti', blurb: 'Five elements, Akasha, Vayu, Agni, Apah and Prithvi, brought together through human movement.', kind: 'Music video', img: 'w-srishti', yt: 'Ag0Z_eT7cVM', brief: 'Five elements shape the world as we know it: Akasha, Vayu, Agni, Apah and Prithvi. This music video explores their connection through the language of human movement, bringing the elements together in an expression of art.' },
  { title: 'Bhakti Taranga', blurb: 'A glimpse into the roots that shaped Rishab Shetty and inspired Kantara.', kind: 'Devotional Film', img: 'p-bhakti', yt: 'yqnuwCziY3U', brief: 'A glimpse into the world that shaped Rishab Shetty, the cultural roots, traditions and lived experiences that eventually inspired Kantara.' },
  { title: 'MY20', blurb: 'Rethinking nutrition through personalised gut health, led by a Bengaluru entrepreneur.', kind: 'Agentic workflow', img: 'w-my20', yt: 'SnRPzGJTF3c', brief: 'What does the future of human health look like? A Bengaluru-based entrepreneur sets out to answer that question, rethinking nutrition through the lens of personalised gut health.' },
]

// Shown only when "See more" is pressed. Titles, descriptions and links as on the earlier version of the site.
export const MORE = [
  // Frame from the film itself; role as listed in its end credits.
  { title: 'Yuva Dasara - 2026', blurb: 'The scale and collective effort behind one of Karnataka’s most vibrant celebrations.', kind: 'Govt of Karnataka Film', img: 'w-yuva-dasara', yt: 'DqYms3G9NUI', brief: 'A celebration of Karnataka, its people and its cultural spirit. Commissioned by the Government of Karnataka, this film captures the scale, preparation and collective effort behind Yuva Dasara, one of the state’s most vibrant celebrations.' },
  { title: 'Rishab Shetty', blurb: 'A birthday tribute to the actor and filmmaker.', kind: 'Social Media', img: 'p-rishab-birthday', full: 600, yt: 'B1fumuzxpaQ', brief: 'A tribute film celebrating the actor and filmmaker Rishab Shetty on his birthday in 2026.' },
]

// The founders: name, links = [network, address], supplied by the owner on 15 December 2026 (tracking parameters removed). name, craft, one paragraph. Paragraphs from the owner, 10 December 2026. The photographs
// are the originals, shown in black and white with colour on hover; pos keeps each face in the 4:5 frame.
export const TEAM = [
  { name: 'Ankith JK', img: 'team-ankith', width: 852, pos: 'object-[62%_50%]',
    bio: 'An associate director, field producer, cinematographer and editor, he takes films from first idea to final cut. His practice is driven by visual storytelling, narrative craft, music and sound.', craft: ['Production', 'Direction', 'Specialist Cinematography'], links: [['LinkedIn', 'https://in.linkedin.com/in/ankithjk'], ['Instagram', 'https://www.instagram.com/ankithjk']] },
  { name: 'Akshay Pai', img: 'team-akshay', width: 976, sat: 0.9, /* hover colour: the supplied photo at 90 percent (cut 10 percent from 1, 15 Dec 2026); the others sit at .85 */
    bio: 'As Studio Head, he leads post-production and technology across our films. His practice spans editing, post-production supervision, systems architecture and AI integration.', craft: ['Creative Direction', 'Editor', 'Post Supervisor'], links: [['LinkedIn', 'https://www.linkedin.com/in/akshayjpai/'], ['Instagram', 'https://www.instagram.com/akshay_paii/'], ['Behance', 'https://www.behance.net/akshaypai3']] },
  { name: 'Aadya CG', img: 'team-aadya', width: 915, sat: 1.02, /* cropped a little closer; hover colour 20 percent richer than .85 (16 Dec 2026) */
    bio: 'Leads pre-production, transforming ideas into stories, films, brands and visual worlds. Her practice spans writing, scripting, art direction, design and visual storytelling.', craft: ['Writing', 'Creative Strategy', 'Design'], links: [['Instagram', 'https://www.instagram.com/ojeejiya'], ['LinkedIn', 'https://in.linkedin.com/in/aadyachidanand']] },
]

// People we admire and make things with, project by project: not staff. Credits checked against the HAARUVE About
// deck and public sources on 6 December. credits = [label, value]. Add `img` and `width` when a photo arrives.
export const ASSOCIATES = [
  { name: 'Pratheek Shetty', role: 'Filmmaker', img: 'assoc-pratheek', width: 684,
    line: 'A filmmaker whose creative world reaches beyond the camera, into music and dance.',
    work: 'Kantara · 777 Charlie · Gandhada Gudi', award: 'State Film Award, Best Editor' },
  { name: 'Sudeep Elamon', role: 'Filmmaker', img: 'assoc-sudeep', width: 679,
    line: 'A filmmaker who finds freedom in paragliding and belonging in the natural world.',
    work: 'Ayyappanum Koshiyum · Virtual Bharat', award: 'SIIMA Award, Best Cinematographer' },
  { hidden: true, /* switched off for now; remove this flag to bring her back */ name: 'Nithya Narayanan', role: 'Media and content strategist', img: 'assoc-nithya', width: 600,
    line: 'Two decades shaping factual stories. Beyond film, she finds expression in classical dance.',
    work: 'Discovery · BBC · Sony BBC Earth · Asianet' },
  { name: 'Ajaneesh Loknath', role: 'Music composer', img: 'assoc-ajaneesh', width: 408,
    line: 'Deeply grounded in faith, guided by peace, and passionate about motoring.',
    work: 'Ulidavaru Kandanthe · Kantara', award: 'State Film Award, Best Music Director' },
  // From his LinkedIn profile (owner's screenshots, 17 Dec 2026): photo cropped inside the profile ring, no "open to work".
  // The source is 499x412, so this is a 200x250 crop at 2x: a larger original would be sharper.
  { name: 'Kehaan Saraiya', role: 'Artist', img: 'assoc-kehaan', width: 400,
    line: 'An industrial designer and artist, bringing craft, product design and art together.',
    work: 'Killer Soup on Netflix · SARJAA', award: 'PETA Vegan Fashion Award' },
]
