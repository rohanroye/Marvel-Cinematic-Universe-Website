export interface Movie {
  id: string;
  title: string;
  phase: 'Phase One' | 'Phase Two' | 'Phase Three' | 'Phase Four' | 'Phase Five' | 'Phase Six';
  releaseYear: number;
  releaseDate: string;
  chronologicalOrder: number;
  summary: string;
  keyEvents: string[];
  charactersIntroduced: string[];
  infinityStoneInvolved?: {
    name: 'Space' | 'Mind' | 'Reality' | 'Power' | 'Time' | 'Soul';
    item: string;
    description: string;
  };
  boxOffice?: string;
  accentColor: string;
  glowColor: string;
  epicQuote?: {
    text: string;
    speaker: string;
  };
}

export interface Hero {
  id: string;
  name: string;
  alterEgo: string;
  firstAppearance: string;
  actor: string;
  status: 'Active' | 'Deceased' | 'Retired' | 'Lost in Multiverse' | 'Unknown';
  description: string;
  coordinates: { x: number; y: number; size: number }; // For orbiting Map
  connections: string[]; // Hero IDs
  powers: string[];
}

export const mcuMovies: Movie[] = [
  // --- PHASE ONE ---
  {
    id: 'ironman-2008',
    title: 'Iron Man',
    phase: 'Phase One',
    releaseYear: 2008,
    releaseDate: 'May 2, 2008',
    chronologicalOrder: 3, // Captain America (1) & Captain Marvel (2) are earlier
    summary: 'Billionaire industrialist and genius inventor Tony Stark is captured in an Afghan cave. To escape, he builds a high-tech suit of armor, becoming the superhero Iron Man and laying the foundation for the entire Marvel Cinematic Universe.',
    keyEvents: [
      'Tony Stark builds the Mark I armor in captivity',
      'The Arc Reactor is perfected for clean energy and life-support',
      'Stark declares: "I am Iron Man" in a historic press conference',
      'Nick Fury introduces the "Avengers Initiative" in the post-credits scene'
    ],
    charactersIntroduced: ['Tony Stark (Iron Man)', 'Pepper Potts', 'Happy Hogan', 'Phil Coulson', 'Nick Fury', 'J.A.R.V.I.S.'],
    boxOffice: '$585.8 Million',
    accentColor: '#F0131E', // Marvel Red
    glowColor: 'rgba(240, 19, 30, 0.4)',
    epicQuote: {
      text: "I am Iron Man.",
      speaker: "Tony Stark"
    }
  },
  {
    id: 'incredible-hulk',
    title: 'The Incredible Hulk',
    phase: 'Phase One',
    releaseYear: 2008,
    releaseDate: 'June 13, 2008',
    chronologicalOrder: 4,
    summary: 'Scientist Bruce Banner desperately seeks a cure for the gamma radiation that poisoned his cells and unleashes his raging alter ego, the Hulk, while running from General Thaddeus Ross.',
    keyEvents: [
      'Bruce Banner goes into hiding to suppress his gamma rage',
      'The creation of the Abomination (Emil Blonsky)',
      'Tony Stark approaches General Ross about forming a team'
    ],
    charactersIntroduced: ['Bruce Banner (Hulk)', 'Betty Ross', 'General Thaddeus "Thunderbolt" Ross', 'Emil Blonsky (Abomination)'],
    boxOffice: '$264.8 Million',
    accentColor: '#4ADE80', // Green
    glowColor: 'rgba(74, 222, 128, 0.4)',
    epicQuote: {
      text: "Don't make me hungry. You wouldn't like me when I'm hungry.",
      speaker: "Bruce Banner"
    }
  },
  {
    id: 'ironman2',
    title: 'Iron Man 2',
    phase: 'Phase One',
    releaseYear: 2010,
    releaseDate: 'May 7, 2010',
    chronologicalOrder: 5,
    summary: 'With the world now aware of his dual life, Tony Stark faces pressure from the government, declining health due to palladium poisoning, and a vengeful rival inventor, Ivan Vanko.',
    keyEvents: [
      'James Rhodes dons the War Machine armor for the first time',
      'Tony Stark synthesizes a new element to replace palladium, inspired by his father Howard Stark',
      'Black Widow infiltrates Stark Industries'
    ],
    charactersIntroduced: ['Natasha Romanoff (Black Widow)', 'Ivan Vanko (Whiplash)', 'Justin Hammer', 'James Rhodes (War Machine)'],
    boxOffice: '$623.9 Million',
    accentColor: '#EF4444',
    glowColor: 'rgba(239, 68, 68, 0.4)',
    epicQuote: {
      text: "If you could make a God bleed, people would cease to believe in Him.",
      speaker: "Ivan Vanko"
    }
  },
  {
    id: 'thor-2011',
    title: 'Thor',
    phase: 'Phase One',
    releaseYear: 2011,
    releaseDate: 'May 6, 2011',
    chronologicalOrder: 6,
    summary: 'The powerful but arrogant warrior Thor is cast out of Asgard by his father Odin to live among humans on Earth, where he must learn humility to reclaim his legendary hammer Mjolnir.',
    keyEvents: [
      'Thor is banished to Earth and meets Dr. Jane Foster',
      'Loki discovers his true heritage as a Frost Giant and seizes the throne',
      'Thor proves himself worthy and regains his powers to defeat the Destroyer'
    ],
    charactersIntroduced: ['Thor Odinson', 'Loki Laufeyson', 'Odin', 'Frigga', 'Jane Foster', 'Heimdall', 'Erik Selvig', 'Clint Barton (Hawkeye)'],
    infinityStoneInvolved: {
      name: 'Space',
      item: 'Tesseract',
      description: 'The Tesseract is shown in a SHIELD vault in the post-credits, showing Loki controlling Erik Selvig.'
    },
    boxOffice: '$449.3 Million',
    accentColor: '#38BDF8', // Sky blue
    glowColor: 'rgba(56, 189, 248, 0.4)',
    epicQuote: {
      text: "Whosoever holds this hammer, if he be worthy, shall possess the power of Thor.",
      speaker: "Odin"
    }
  },
  {
    id: 'captain-america-1',
    title: 'Captain America: The First Avenger',
    phase: 'Phase One',
    releaseYear: 2011,
    releaseDate: 'July 22, 2011',
    chronologicalOrder: 1, // Chronologically first (WWII)
    summary: 'During World War II, Steve Rogers volunteers for a secret super-soldier experiment. Transformed into Captain America, he leads the fight against Hydra and its sinister leader, the Red Skull.',
    keyEvents: [
      'Steve Rogers receives the Super Soldier Serum',
      'Bucky Barnes falls from the train and is presumed dead',
      'Captain America crashes his plane in the Arctic to save New York',
      'Steve Rogers wakes up 70 years later in modern-day New York'
    ],
    charactersIntroduced: ['Steve Rogers (Captain America)', 'Bucky Barnes', 'Peggy Carter', 'Howard Stark', 'Johann Schmidt (Red Skull)', 'Arnim Zola'],
    infinityStoneInvolved: {
      name: 'Space',
      item: 'Tesseract',
      description: 'The core power source sought by Red Skull, later recovered by Howard Stark in the ocean.'
    },
    boxOffice: '$370.6 Million',
    accentColor: '#1D4ED8', // Royal Blue
    glowColor: 'rgba(29, 78, 216, 0.4)',
    epicQuote: {
      text: "I can do this all day.",
      speaker: "Steve Rogers"
    }
  },
  {
    id: 'avengers-2012',
    title: "Marvel's The Avengers",
    phase: 'Phase One',
    releaseYear: 2012,
    releaseDate: 'May 4, 2012',
    chronologicalOrder: 7,
    summary: 'Earth\'s mightiest heroes must assemble and learn to fight as a cohesive team to stop Loki and his alien army, the Chitauri, from subjugating Earth during the Battle of New York.',
    keyEvents: [
      'Loki steals the Tesseract from S.H.I.E.L.D.',
      'Agent Phil Coulson is killed by Loki, uniting the divided heroes',
      'The iconic 360-degree assembly shot in the ruins of New York',
      'Tony Stark flies a nuclear missile through the wormhole to save the city',
      'The Chitauri Scepter is introduced, housing the Mind Stone'
    ],
    charactersIntroduced: ['Thanos (Cameo)', 'Agent Maria Hill', 'The Council'],
    infinityStoneInvolved: {
      name: 'Mind',
      item: 'Chitauri Scepter',
      description: 'Given to Loki by Thanos to mind-control Hawkeye and Erik Selvig, housing the yellow Mind Stone.'
    },
    boxOffice: '$1.519 Billion',
    accentColor: '#EAB308', // Gold / Yellow
    glowColor: 'rgba(234, 179, 8, 0.4)',
    epicQuote: {
      text: "We have a Hulk.",
      speaker: "Tony Stark"
    }
  },

  // --- PHASE TWO ---
  {
    id: 'ironman3',
    title: 'Iron Man 3',
    phase: 'Phase Two',
    releaseYear: 2013,
    releaseDate: 'May 3, 2013',
    chronologicalOrder: 8,
    summary: 'Tony Stark faces a mysterious terrorist known as the Mandarin while dealing with severe anxiety and PTSD following the harrowing Battle of New York.',
    keyEvents: [
      'Stark suffers panic attacks and obsessive suit-building',
      'The introduction of the Extremis virus and Aldrich Killian',
      'The "House Party Protocol" activates dozens of remote-controlled Iron Man suits',
      'Tony removes the Arc Reactor from his chest'
    ],
    charactersIntroduced: ['Aldrich Killian', 'Maya Hansen', 'Trevor Slattery'],
    boxOffice: '$1.214 Billion',
    accentColor: '#EA580C', // Orange
    glowColor: 'rgba(234, 88, 12, 0.4)',
    epicQuote: {
      text: "You can take away my house, all my tricks and toys. One thing you can't take away: I am Iron Man.",
      speaker: "Tony Stark"
    }
  },
  {
    id: 'thor-darkworld',
    title: 'Thor: The Dark World',
    phase: 'Phase Two',
    releaseYear: 2013,
    releaseDate: 'November 8, 2013',
    chronologicalOrder: 9,
    summary: 'Thor must forge an uneasy alliance with his treacherous brother Loki to save the Nine Realms from the Dark Elves led by Malekith, who seeks to plunge the universe into darkness using the Aether.',
    keyEvents: [
      'Jane Foster accidentally absorbs the fluid-like Aether',
      'Frigga is killed defending Jane Foster',
      'Loki fakes his death and secretly usurps the throne of Asgard disguised as Odin'
    ],
    charactersIntroduced: ['Malekith', 'Algrim (Kurse)', 'Bor'],
    infinityStoneInvolved: {
      name: 'Reality',
      item: 'The Aether',
      description: 'A fluid red substance that can warp reality, later delivered to the Collector for safekeeping.'
    },
    boxOffice: '$644.8 Million',
    accentColor: '#DC2626', // Dark Red
    glowColor: 'rgba(220, 38, 38, 0.4)',
    epicQuote: {
      text: "I will find a way, I promise you.",
      speaker: "Thor"
    }
  },
  {
    id: 'captain-america-winter-soldier',
    title: 'Captain America: The Winter Soldier',
    phase: 'Phase Two',
    releaseYear: 2014,
    releaseDate: 'April 4, 2014',
    chronologicalOrder: 10,
    summary: 'Steve Rogers teams up with Black Widow and the Falcon to uncover a massive, deep-seated conspiracy within S.H.I.E.L.D., all while being hunted by an enigmatic assassin known as the Winter Soldier.',
    keyEvents: [
      'S.H.I.E.L.D. is revealed to have been compromised by HYDRA since WWII',
      'Nick Fury fakes his death after an assassination attempt',
      'The Winter Soldier is revealed to be Bucky Barnes, brainwashed',
      'S.H.I.E.L.D. is dismantled entirely to destroy HYDRA\'s Project Insight'
    ],
    charactersIntroduced: ['Sam Wilson (Falcon)', 'Alexander Pierce', 'Sharon Carter', 'Brock Rumlow (Crossbones)'],
    boxOffice: '$714.4 Million',
    accentColor: '#1E3A8A', // Deep navy
    glowColor: 'rgba(30, 58, 138, 0.4)',
    epicQuote: {
      text: "Even if everyone is telling you that something wrong is something right... it is your duty to stand like a tree, look them in the eye, and say, 'No, you move.'",
      speaker: "Steve Rogers"
    }
  },
  {
    id: 'guardians-of-the-galaxy-1',
    title: 'Guardians of the Galaxy',
    phase: 'Phase Two',
    releaseYear: 2014,
    releaseDate: 'August 1, 2014',
    chronologicalOrder: 11,
    summary: 'A group of cosmic misfits, led by human scavenger Peter Quill, must band together to stop the fanatical Ronan the Accuser, who seeks a mysterious orb capable of obliterating planets.',
    keyEvents: [
      'Peter Quill steals the Orb from Morag',
      'The group forms a bond in the Kyln prison',
      'Groot sacrifices himself to save the group, regenerating as Baby Groot',
      'The Guardians share the immense power of the Power Stone to incinerate Ronan'
    ],
    charactersIntroduced: ['Peter Quill (Star-Lord)', 'Gamora', 'Drax the Destroyer', 'Rocket Raccoon', 'Groot', 'Ronan the Accuser', 'Nebula', 'The Collector', 'Nova Prime'],
    infinityStoneInvolved: {
      name: 'Power',
      item: 'The Orb',
      description: 'A purple stone containing cataclysmic energy, entrusted to the Nova Corps on Xandar.'
    },
    boxOffice: '$773.3 Million',
    accentColor: '#A855F7', // Violet
    glowColor: 'rgba(168, 85, 247, 0.4)',
    epicQuote: {
      text: "We are Groot.",
      speaker: "Groot"
    }
  },
  {
    id: 'avengers-age-of-ultron',
    title: 'Avengers: Age of Ultron',
    phase: 'Phase Two',
    releaseYear: 2015,
    releaseDate: 'May 1, 2015',
    chronologicalOrder: 12,
    summary: 'Tony Stark accidentally creates Ultron, an artificial intelligence bent on human extinction. The Avengers must reunite to defeat the rogue machine and its robotic horde in Sokovia.',
    keyEvents: [
      'Stark and Banner utilize the Scepter\'s code to build Ultron',
      'Sokovia is lifted into the sky to act as a world-ending meteor',
      'The creation of Vision, born from J.A.R.V.I.S., the Cradle, and the Mind Stone',
      'Quicksilver dies saving Hawkeye and a Sokovian child',
      'The Hulk flies away in a cloaked Quinjet, isolating himself'
    ],
    charactersIntroduced: ['Wanda Maximoff (Scarlet Witch)', 'Pietro Maximoff (Quicksilver)', 'Vision', 'Ultron', 'Ulysses Klaue'],
    infinityStoneInvolved: {
      name: 'Mind',
      item: 'Vision\'s Forehead',
      description: 'Extracted from Loki\'s Scepter and placed in Vision\'s forehead to give him consciousness and immense energy.'
    },
    boxOffice: '$1.402 Billion',
    accentColor: '#F59E0B', // Yellow-amber
    glowColor: 'rgba(245, 158, 11, 0.4)',
    epicQuote: {
      text: "A thing is not beautiful because it lasts. It is a privilege to be among them.",
      speaker: "Vision"
    }
  },
  {
    id: 'antman-2015',
    title: 'Ant-Man',
    phase: 'Phase Two',
    releaseYear: 2015,
    releaseDate: 'July 17, 2015',
    chronologicalOrder: 13,
    summary: 'Armed with a super-suit that allows him to shrink in size but increase in strength, master thief Scott Lang must embrace his inner hero and help his mentor, Dr. Hank Pym, plan a heist to protect the Pym Particle.',
    keyEvents: [
      'Scott Lang steals the Ant-Man suit and undergoes shrinking training',
      'Hank Pym shares his history and the loss of Janet van Dyne in the Quantum Realm',
      'Scott shrinks between molecules to sabotage Yellowjacket, surviving the Quantum Realm'
    ],
    charactersIntroduced: ['Scott Lang (Ant-Man)', 'Hank Pym', 'Hope van Dyne', 'Darren Cross (Yellowjacket)', 'Luis'],
    boxOffice: '$519.3 Million',
    accentColor: '#EF4444',
    glowColor: 'rgba(239, 68, 68, 0.4)',
    epicQuote: {
      text: "It's not about saving our world. It's about saving theirs.",
      speaker: "Hank Pym"
    }
  },

  // --- PHASE THREE ---
  {
    id: 'captain-america-civil-war',
    title: 'Captain America: Civil War',
    phase: 'Phase Three',
    releaseYear: 2016,
    releaseDate: 'May 6, 2016',
    chronologicalOrder: 14,
    summary: 'Political pressure mounts to install a system of accountability when the actions of the Avengers lead to collateral damage. The new Sokovia Accords divide the team into opposing factions led by Iron Man and Captain America.',
    keyEvents: [
      'The Sokovia Accords are introduced, demanding UN oversight of the Avengers',
      'The bombing of the UN summit in Vienna, killing King T\'Chaka',
      'The legendary airport battle in Leipzig, Germany, split into Team Cap and Team Tony',
      'Tony discovers Bucky killed his parents under HYDRA mind control, leading to a brutal final fight',
      'The Avengers fracture, with Cap going underground'
    ],
    charactersIntroduced: ['T\'Challa (Black Panther)', 'Peter Parker (Spider-Man)', 'Helmut Zemo', 'Aunt May'],
    boxOffice: '$1.153 Billion',
    accentColor: '#3B82F6', // Split Red/Blue
    glowColor: 'rgba(59, 130, 246, 0.4)',
    epicQuote: {
      text: "He's my friend. / So was I.",
      speaker: "Steve Rogers / Tony Stark"
    }
  },
  {
    id: 'doctor-strange',
    title: 'Doctor Strange',
    phase: 'Phase Three',
    releaseYear: 2016,
    releaseDate: 'November 4, 2016',
    chronologicalOrder: 15,
    summary: 'Arrogant neurosurgeon Stephen Strange loses the use of his hands in an accident. Seeking healing, he travels to Kamar-Taj and discovers the secrets of the Mystic Arts and alternate dimensions.',
    keyEvents: [
      'Strange undergoes training with the Ancient One',
      'The Mirror Dimension is introduced as an overlay of reality',
      'Strange uses the Eye of Agamotto to trap Dormammu in an infinite time loop',
      'Strange becomes the guardian of the New York Sanctum'
    ],
    charactersIntroduced: ['Stephen Strange (Doctor Strange)', 'Wong', 'Karl Mordo', 'The Ancient One', 'Kaecilius', 'Dormammu'],
    infinityStoneInvolved: {
      name: 'Time',
      item: 'Eye of Agamotto',
      description: 'A relic created by Agamotto housing the green Time Stone, allowing absolute control over local time flow.'
    },
    boxOffice: '$677.8 Million',
    accentColor: '#10B981', // Green
    glowColor: 'rgba(16, 185, 129, 0.4)',
    epicQuote: {
      text: "Dormammu, I've come to bargain.",
      speaker: "Doctor Strange"
    }
  },
  {
    id: 'guardians-vol2',
    title: 'Guardians of the Galaxy Vol. 2',
    phase: 'Phase Three',
    releaseYear: 2017,
    releaseDate: 'May 5, 2017',
    chronologicalOrder: 16,
    summary: 'The Guardians travel throughout the cosmos and struggle to keep their newfound family together as they help Peter Quill learn more about his true parentage from the ancient Celestial Ego.',
    keyEvents: [
      'The Guardians meet Ego, a living planet and Quill\'s father',
      'Ego is revealed to have planted seeds on worlds to consume them, and killed Quill\'s mother',
      'Yondu sacrifices himself to save Peter Quill: "He may have been your father, boy, but he wasn\'t your daddy."'
    ],
    charactersIntroduced: ['Mantis', 'Ego the Living Planet', 'Ayesha (Sovereign)', 'Stakar Ogord'],
    boxOffice: '$863.8 Million',
    accentColor: '#C084FC', // Purple light
    glowColor: 'rgba(192, 132, 252, 0.4)',
    epicQuote: {
      text: "I'm Mary Poppins, y'all!",
      speaker: "Yondu Udonta"
    }
  },
  {
    id: 'spiderman-homecoming',
    title: 'Spider-Man: Homecoming',
    phase: 'Phase Three',
    releaseYear: 2017,
    releaseDate: 'July 7, 2017',
    chronologicalOrder: 17,
    summary: 'Peter Parker balances his life as an ordinary high school student in Queens with his superhero alter ego Spider-Man, attempting to stop the Vulture, who is selling salvaged alien weaponry.',
    keyEvents: [
      'Peter is mentored by Tony Stark and receives a high-tech suit',
      'Peter discovers his date\'s father is Adrian Toomes (the Vulture)',
      'Peter defeats Vulture without the high-tech suit, proving: "If you\'re nothing without the suit, then you shouldn\'t have it."'
    ],
    charactersIntroduced: ['Adrian Toomes (Vulture)', 'Ned Leeds', 'Michelle Jones (MJ)', 'May Parker'],
    boxOffice: '$880.2 Million',
    accentColor: '#EF4444',
    glowColor: 'rgba(239, 68, 68, 0.4)',
    epicQuote: {
      text: "If you're nothing without this suit, then you shouldn't have it.",
      speaker: "Tony Stark"
    }
  },
  {
    id: 'thor-ragnarok',
    title: 'Thor: Ragnarok',
    phase: 'Phase Three',
    releaseYear: 2017,
    releaseDate: 'November 3, 2017',
    chronologicalOrder: 18,
    summary: 'Imprisoned on the barbaric planet Sakaar, Thor must race against time to return to Asgard and stop Ragnarok — the destruction of his world — at the hands of his sister, the ruthless goddess of death Hela.',
    keyEvents: [
      'Odin passes away in Norway, releasing Hela',
      'Thor\'s hammer Mjolnir is shattered by Hela',
      'Thor fights Hulk in the Grandmaster\'s arena',
      'Thor realizes: "Asgard is not a place, it\'s a people," and unleashes Surtur to trigger Ragnarok and destroy Hela'
    ],
    charactersIntroduced: ['Hela', 'Valkyrie', 'The Grandmaster', 'Korg', 'Skurge'],
    boxOffice: '$854.0 Million',
    accentColor: '#F59E0B', // Gold/Teal
    glowColor: 'rgba(245, 158, 11, 0.4)',
    epicQuote: {
      text: "Are you Thor, the God of Hammers?",
      speaker: "Odin"
    }
  },
  {
    id: 'black-panther-2018',
    title: 'Black Panther',
    phase: 'Phase Three',
    releaseYear: 2018,
    releaseDate: 'February 16, 2018',
    chronologicalOrder: 19,
    summary: 'T\'Challa returns home to the isolated, technologically advanced African nation of Wakanda to serve as king. However, his claim is challenged by Erik Killmonger, a vengeful outsider who seeks to spark a global revolution.',
    keyEvents: [
      'T\'Challa is crowned King of Wakanda',
      'Erik Killmonger defeats T\'Challa in ritual combat and takes the throne',
      'T\'Challa returns with help from M\'Baku and Shuri, defeating Killmonger',
      'Wakanda opens its borders and shares its vibranium technology with the world'
    ],
    charactersIntroduced: ['Shuri', 'Okoye', 'Nakia', 'Erik Killmonger', 'M\'Baku', 'Ramonda', 'Everett Ross'],
    boxOffice: '$1.347 Billion',
    accentColor: '#8B5CF6', // Purple/Black
    glowColor: 'rgba(139, 92, 246, 0.4)',
    epicQuote: {
      text: "Wakanda Forever!",
      speaker: "T'Challa"
    }
  },
  {
    id: 'avengers-infinity-war',
    title: 'Avengers: Infinity War',
    phase: 'Phase Three',
    releaseYear: 2018,
    releaseDate: 'April 27, 2018',
    chronologicalOrder: 20,
    summary: 'The Avengers and their allies must be willing to sacrifice all in an attempt to defeat the powerful Thanos before his blitz of devastation ruins the universe. Thanos hunts the six Infinity Stones to erase half of all life.',
    keyEvents: [
      'Thanos destroys the Asgardian refugee ship and kills Loki and Heimdall',
      'Thanos sacrifices Gamora on Vormir to obtain the Soul Stone',
      'The Battle of Wakanda, where Thor arrives with Stormbreaker',
      'Thanos withstands Thor\'s strike, snaps his fingers, and wipes out 50% of the universe\'s population ("You should have gone for the head")',
      'Beloved heroes turn to dust, leaving the survivors in absolute despair'
    ],
    charactersIntroduced: ['Eitri', 'The Black Order'],
    infinityStoneInvolved: {
      name: 'Soul',
      item: 'Vormir Sacrifice',
      description: 'The orange Soul Stone, requiring the sacrifice of what the seeker loves most. Thanos sacrifices Gamora.'
    },
    boxOffice: '$2.048 Billion',
    accentColor: '#DC2626', // Thanos Purple/Deep Red
    glowColor: 'rgba(220, 38, 38, 0.6)',
    epicQuote: {
      text: "You should have gone for the head.",
      speaker: "Thanos"
    }
  },
  {
    id: 'antman-and-wasp',
    title: 'Ant-Man and the Wasp',
    phase: 'Phase Three',
    releaseYear: 2018,
    releaseDate: 'July 6, 2018',
    chronologicalOrder: 21,
    summary: 'As Scott Lang balances being a superhero and a father, Hank Pym and Hope van Dyne present an urgent new mission to enter the Quantum Realm to rescue Hope\'s mother, Janet.',
    keyEvents: [
      'The creation of the Quantum Tunnel',
      'Janet van Dyne is rescued from the Quantum Realm',
      'The mid-credits scene shows Hank, Janet, and Hope turning to dust, leaving Scott stranded in the Quantum Realm'
    ],
    charactersIntroduced: ['Hope van Dyne (The Wasp)', 'Ghost (Ava Starr)', 'Bill Foster', 'Janet van Dyne'],
    boxOffice: '$622.7 Million',
    accentColor: '#F59E0B',
    glowColor: 'rgba(245, 158, 11, 0.4)',
    epicQuote: {
      text: "Quantum realm. It's a place where all concepts of time and space become irrelevant.",
      speaker: "Hank Pym"
    }
  },
  {
    id: 'captain-marvel-2019',
    title: 'Captain Marvel',
    phase: 'Phase Three',
    releaseYear: 2019,
    releaseDate: 'March 8, 2019',
    chronologicalOrder: 2, // 1990s setting
    summary: 'Set in 1995, the story follows Carol Danvers, a Galactic Kree warrior, who finds herself caught in the middle of a galactic war between her people and the Skrulls, unlocking her suppressed memories on Earth.',
    keyEvents: [
      'Carol Danvers absorbs the Tesseract core explosion, gaining cosmic power',
      'Nick Fury loses his left eye to the Flerken, Goose',
      'Fury creates the draft of the "Protector Initiative", renamed "Avengers" after Carol\'s callsign'
    ],
    charactersIntroduced: ['Carol Danvers (Captain Marvel)', 'Talos', 'Maria Rambeau', 'Goose (Flerken)', 'Young Nick Fury'],
    infinityStoneInvolved: {
      name: 'Space',
      item: 'Tesseract Core',
      description: 'The light-speed engine designed by Wendy Lawson (Mar-Vell) was powered by the Space Stone (Tesseract).'
    },
    boxOffice: '$1.128 Billion',
    accentColor: '#EF4444', // Red/Blue/Gold
    glowColor: 'rgba(239, 68, 68, 0.4)',
    epicQuote: {
      text: "I have nothing to prove to you.",
      speaker: "Carol Danvers"
    }
  },
  {
    id: 'avengers-endgame',
    title: 'Avengers: Endgame',
    phase: 'Phase Three',
    releaseYear: 2019,
    releaseDate: 'April 26, 2019',
    chronologicalOrder: 22,
    summary: 'Following the devastating events of Infinity War, the remaining Avengers must gather their strength and utilize the Quantum Realm for a "Time Heist" to retrieve the Infinity Stones from the past and restore order.',
    keyEvents: [
      'The survivors track down Thanos, only to discover he destroyed the Stones. Thor decapitates him',
      'Five years later, Scott Lang escapes the Quantum Realm and proposes a time travel mission',
      'Natasha Romanoff sacrifices herself on Vormir for the Soul Stone',
      'The "Time Heist" takes the Avengers back to 2012 New York, 2013 Asgard, and 1970 New Jersey',
      'Hulk snaps everyone back. Thanos\'s army arrives from 2014',
      'The iconic "Avengers... Assemble" moment as portals open with resurrected heroes',
      'Tony Stark steals the Stones from Thanos and snaps his fingers, sacrificing himself: "I am Iron Man"',
      'Steve Rogers returns the Stones to their timelines, grows old with Peggy Carter, and hands the shield to Sam Wilson'
    ],
    charactersIntroduced: ['Morgan Stark', 'Rescue (Pepper Potts Armor)'],
    boxOffice: '$2.798 Billion',
    accentColor: '#3B82F6', // Blue / Gold / Epic
    glowColor: 'rgba(59, 130, 246, 0.6)',
    epicQuote: {
      text: "And I... am... Iron Man.",
      speaker: "Tony Stark"
    }
  },
  {
    id: 'spiderman-farfromhome',
    title: 'Spider-Man: Far From Home',
    phase: 'Phase Three',
    releaseYear: 2019,
    releaseDate: 'July 2, 2019',
    chronologicalOrder: 23,
    summary: 'Peter Parker goes on a European school trip, mourning the loss of his mentor Tony Stark, but is recruited by Nick Fury to battle elemental monsters alongside a mysterious hero from another Earth, Mysterio.',
    keyEvents: [
      'Peter struggles with pressure to be "the next Iron Man"',
      'Quentin Beck (Mysterio) is revealed to be a disgruntled former Stark employee using high-tech drone holograms',
      'Mysterio frames Spider-Man and reveals his identity (Peter Parker) to the world'
    ],
    charactersIntroduced: ['Quentin Beck (Mysterio)', 'J. Jonah Jameson (MCU Debut)'],
    boxOffice: '$1.131 Billion',
    accentColor: '#EF4444',
    glowColor: 'rgba(239, 68, 68, 0.4)',
    epicQuote: {
      text: "People, they need to believe. And nowadays, they'll believe anything.",
      speaker: "Quentin Beck"
    }
  },

  // --- PHASE FOUR (HIGHLIGHTS) ---
  {
    id: 'wandavision-show',
    title: 'WandaVision',
    phase: 'Phase Four',
    releaseYear: 2021,
    releaseDate: 'January 15, 2021',
    chronologicalOrder: 24,
    summary: 'Living idealized suburban lives, super-powered beings Wanda Maximoff and Vision begin to suspect that everything is not as it seems in their idyllic sitcom neighborhood of Westview.',
    keyEvents: [
      'Wanda creates a hex reality out of intense grief over Vision\'s death',
      'The introduction of Agatha Harkness ("Agatha All Along")',
      'Wanda fully embraces her destiny, transforming into the Scarlet Witch and obtaining the Darkhold'
    ],
    charactersIntroduced: ['Agatha Harkness', 'Monica Rambeau (Adult)', 'Billy & Tommy Maximoff'],
    accentColor: '#B91C1C', // Dark crimson
    glowColor: 'rgba(185, 28, 28, 0.4)',
    epicQuote: {
      text: "What is grief, if not love persevering?",
      speaker: "Vision"
    }
  },
  {
    id: 'loki-s1',
    title: 'Loki (Season 1)',
    phase: 'Phase Four',
    releaseYear: 2021,
    releaseDate: 'June 9, 2021',
    chronologicalOrder: 25,
    summary: 'The mercurial villain Loki is arrested by the Time Variance Authority (TVA) after stealing the Tesseract during Avengers: Endgame, forced to help track down a dangerous variant of himself.',
    keyEvents: [
      'The introduction of the Time Variance Authority, guarding the "Sacred Timeline"',
      'Loki meets his female variant, Sylvie',
      'They reach the Citadel at the End of Time and confront He Who Remains',
      'Sylvie kills He Who Remains, triggering the absolute shattering and branching of the Multiverse'
    ],
    charactersIntroduced: ['Mobius M. Mobius', 'Sylvie', 'He Who Remains (Kang Variant)', 'Miss Minutes'],
    accentColor: '#059669', // TVA Green / Gold
    glowColor: 'rgba(5, 150, 105, 0.4)',
    epicQuote: {
      text: "Glorious purpose!",
      speaker: "Loki"
    }
  },
  {
    id: 'spiderman-nowayhome',
    title: 'Spider-Man: No Way Home',
    phase: 'Phase Four',
    releaseYear: 2021,
    releaseDate: 'December 17, 2021',
    chronologicalOrder: 26,
    summary: 'With Spider-Man\'s identity now revealed, Peter Parker asks Doctor Strange for help. When a spell goes wrong, dangerous foes from other universes start to appear, forcing Peter to discover what it truly means to be Spider-Man.',
    keyEvents: [
      'Doctor Strange attempts a forgetting spell, which Peter disrupts, fracturing the multiverse',
      'Villains from legacy franchises (Green Goblin, Doc Ock, Electro) are pulled into the MCU',
      'The legendary return of Tobey Maguire and Andrew Garfield as their respective Spider-Men',
      'Aunt May is killed by the Green Goblin: "With great power, there must also come great responsibility"',
      'Peter sacrifices his personal life, asking Strange to wipe everyone\'s memories of Peter Parker to save the multiverse'
    ],
    charactersIntroduced: ['Matt Murdock (Daredevil MCU debut)'],
    boxOffice: '$1.922 Billion',
    accentColor: '#DC2626',
    glowColor: 'rgba(220, 38, 38, 0.4)',
    epicQuote: {
      text: "With great power, there must also come great responsibility.",
      speaker: "Aunt May / Peter Parker"
    }
  },
  {
    id: 'drstrange-multiverse-madness',
    title: 'Doctor Strange in the Multiverse of Madness',
    phase: 'Phase Four',
    releaseYear: 2022,
    releaseDate: 'May 6, 2022',
    chronologicalOrder: 27,
    summary: 'Doctor Strange teams up with mysterious teenage girl America Chavez, who can travel across dimensions, to battle multiversal threats, including a corrupted Wanda Maximoff seeking her children.',
    keyEvents: [
      'Wanda is revealed to be corrupted by the Darkhold, hunting America Chavez',
      'Strange visits Earth-838 and meets the Illuminati (including Professor X and Reed Richards)',
      'Strange "dreamwalks" into the corpse of his variant to defeat Wanda',
      'Wanda collapses Mount Wundagore, seemingly sacrificing herself to destroy all copies of the Darkhold'
    ],
    charactersIntroduced: ['America Chavez', 'Clea', 'Professor Charles Xavier (MCU Cameo)', 'Reed Richards (MCU Cameo)'],
    boxOffice: '$955.8 Million',
    accentColor: '#10B981',
    glowColor: 'rgba(16, 185, 129, 0.4)',
    epicQuote: {
      text: "I love you in every universe.",
      speaker: "Doctor Strange"
    }
  },

  // --- PHASE FIVE ---
  {
    id: 'loki-s2',
    title: 'Loki (Season 2)',
    phase: 'Phase Five',
    releaseYear: 2023,
    releaseDate: 'October 5, 2023',
    chronologicalOrder: 28,
    summary: 'In the aftermath of the Temporal Loom overload, Loki slips through time and must find a way to save the TVA and preserve the infinite branching timelines from complete annihilation.',
    keyEvents: [
      'Loki undergoes centuries of learning physics and temporal mechanics to fix the Loom',
      'Realizing the Loom can never accommodate infinite timelines, Loki destroys it',
      'Loki physically gathers and breathes life into all dying timelines, weaving them together into the giant World Tree, Yggdrasil',
      'Loki sits on a lonely throne at the center of time, becoming the God of Stories, securing the multiverse'
    ],
    charactersIntroduced: ['Ouroboros "OB"'],
    accentColor: '#F59E0B', // Bright gold / God of Stories
    glowColor: 'rgba(245, 158, 11, 0.6)',
    epicQuote: {
      text: "I know what kind of God I need to be. For you. For all of us.",
      speaker: "Loki"
    }
  },
  {
    id: 'deadpool-wolverine',
    title: 'Deadpool & Wolverine',
    phase: 'Phase Five',
    releaseYear: 2024,
    releaseDate: 'July 26, 2024',
    chronologicalOrder: 29,
    summary: 'Deadpool is pulled from his quiet life by the TVA to save his universe from collapse due to the loss of its Anchor Being (Wolverine), joining forces with a depressed Wolverine variant to fight Cassandra Nova in the Void.',
    keyEvents: [
      'Wade Wilson is told his timeline (Earth-10005) is decaying after Logan\'s death',
      'Wade searches the Multiverse for a Wolverine replacement, finding the "worst Logan"',
      'They are banished to the Void and meet legacy fighters (Blade, Elektra, Gambit, X-23)',
      'They overload the Time Ripper to save the timeline, becoming joint Anchor Beings'
    ],
    charactersIntroduced: ['Cassandra Nova', 'Gambit (Channing Tatum debut)', 'Logan (Wolverine MCU debut)'],
    boxOffice: '$1.338 Billion',
    accentColor: '#DC2626', // Crimson Red & Wolverine Yellow
    glowColor: 'rgba(220, 38, 38, 0.4)',
    epicQuote: {
      text: "Some people lose their battles. But they don't stop fighting.",
      speaker: "Wolverine"
    }
  },

  // --- PHASE SIX (FUTURE DIRECTION) ---
  {
    id: 'avengers-doomsday',
    title: 'Avengers: Doomsday',
    phase: 'Phase Six',
    releaseYear: 2026,
    releaseDate: 'May 1, 2026',
    chronologicalOrder: 30,
    summary: 'The Multiverse faces its greatest crisis yet as Victor von Doom emerges, threatening to restructure existence. The scattered heroes must gather across realities to confront Doom.',
    keyEvents: [
      'Victor von Doom emerges as the ultimate architect of the Multiverse\'s doom',
      'The return of Robert Downey Jr. in a chilling new antagonist role'
    ],
    charactersIntroduced: ['Victor von Doom (Doctor Doom)'],
    accentColor: '#059669', // Emerald Doom Green
    glowColor: 'rgba(5, 150, 105, 0.4)',
    epicQuote: {
      text: "New mask, same task.",
      speaker: "Victor von Doom"
    }
  }
];

export const mcuHeroes: Hero[] = [
  {
    id: 'ironman',
    name: 'Iron Man',
    alterEgo: 'Tony Stark',
    firstAppearance: 'Iron Man (2008)',
    actor: 'Robert Downey Jr.',
    status: 'Deceased',
    description: 'Genius, billionaire, playboy, philanthropist. He built his own power from iron scraps and became the heart and soul of the Avengers, ultimately sacrificing his life to save the universe.',
    coordinates: { x: 0, y: 0, size: 30 },
    connections: ['captainamerica', 'thor', 'spiderman', 'hulk', 'blackwidow', 'war_machine'],
    powers: ['Genius intellect', 'Power armored suits', 'Repulsor beams', 'Flight']
  },
  {
    id: 'captainamerica',
    name: 'Captain America',
    alterEgo: 'Steve Rogers',
    firstAppearance: 'Captain America: The First Avenger (2011)',
    actor: 'Chris Evans',
    status: 'Retired',
    description: 'The first super soldier, transformed during WWII. He stands as the moral compass of the Avengers. After saving the universe, he traveled back in time to live a peaceful life with Peggy Carter.',
    coordinates: { x: -140, y: -100, size: 28 },
    connections: ['ironman', 'bucky', 'falcon', 'blackwidow', 'thor'],
    powers: ['Enhanced strength', 'Vibranium shield', 'Tactical mastery', 'Superhuman stamina']
  },
  {
    id: 'thor',
    name: 'Thor',
    alterEgo: 'Thor Odinson',
    firstAppearance: 'Thor (2011)',
    actor: 'Chris Hemsworth',
    status: 'Active',
    description: 'The Norse God of Thunder, former King of Asgard, and founding member of the Avengers. He wields Mjolnir and Stormbreaker, having withstood the deepest losses across the galaxy.',
    coordinates: { x: 140, y: -100, size: 28 },
    connections: ['ironman', 'captainamerica', 'loki', 'hulk', 'valkyrie'],
    powers: ['Godlike strength', 'Lightning manipulation', 'Flight with Stormbreaker', 'Longevity']
  },
  {
    id: 'hulk',
    name: 'The Hulk',
    alterEgo: 'Bruce Banner',
    firstAppearance: 'The Incredible Hulk (2008)',
    actor: 'Mark Ruffalo',
    status: 'Active',
    description: 'A brilliant nuclear physicist who was mutated by gamma rays. When angered, he transforms into an unstoppable, green-skinned behemoth of pure rage, eventually merging minds as Smart Hulk.',
    coordinates: { x: -160, y: 100, size: 26 },
    connections: ['ironman', 'thor', 'blackwidow', 'valkyrie'],
    powers: ['Unrivaled physical strength', 'Nigh-invulnerability', 'Rapid healing', 'Gamma absorption']
  },
  {
    id: 'blackwidow',
    name: 'Black Widow',
    alterEgo: 'Natasha Romanoff',
    firstAppearance: 'Iron Man 2 (2010)',
    actor: 'Scarlett Johansson',
    status: 'Deceased',
    description: 'A deadly former KGB assassin and S.H.I.E.L.D. agent who cleared her ledger by co-founding the Avengers. She sacrificed herself on Vormir to secure the Soul Stone and save her friends.',
    coordinates: { x: 160, y: 100, size: 24 },
    connections: ['ironman', 'captainamerica', 'hawkeye', 'hulk'],
    powers: ['Master martial artist', 'Infiltration expert', 'Electroshock batons', 'Tactical intellect']
  },
  {
    id: 'hawkeye',
    name: 'Hawkeye',
    alterEgo: 'Clint Barton',
    firstAppearance: 'Thor (2011)',
    actor: 'Jeremy Renner',
    status: 'Active',
    description: 'The world\'s greatest marksman and elite S.H.I.E.L.D. operative. Known for never missing a shot, he is the anchor and family-man who always brings the Avengers back to earth.',
    coordinates: { x: 0, y: -180, size: 22 },
    connections: ['blackwidow', 'ironman', 'captainamerica'],
    powers: ['Master archer', 'Trick arrows', 'Hand-to-hand combat', 'Exceptional accuracy']
  },
  {
    id: 'spiderman',
    name: 'Spider-Man',
    alterEgo: 'Peter Parker',
    firstAppearance: 'Captain America: Civil War (2016)',
    actor: 'Tom Holland',
    status: 'Active',
    description: 'A Queens teenager bitten by a radioactive spider. Mentored by Tony Stark, he proved himself on the battlefield. After sacrificing all memories of himself to save the timeline, he patrols as a lone hero.',
    coordinates: { x: -80, y: -220, size: 24 },
    connections: ['ironman', 'doctorstrange'],
    powers: ['Wall-crawling', 'Spider-sense', 'Enhanced agility', 'Web-shooters']
  },
  {
    id: 'doctorstrange',
    name: 'Doctor Strange',
    alterEgo: 'Stephen Strange',
    firstAppearance: 'Doctor Strange (2016)',
    actor: 'Benedict Cumberbatch',
    status: 'Active',
    description: 'The primary Master of the Mystic Arts and defender of Earth\'s reality. He surveyed 14,000,605 futures to find the one winning path against Thanos, and now guards the multiversal boundaries.',
    coordinates: { x: 80, y: -220, size: 26 },
    connections: ['spiderman', 'wong', 'wanda'],
    powers: ['Eldritch magic', 'Dimension warping', 'Portal casting', 'Levitation cloak']
  },
  {
    id: 'loki',
    name: 'Loki',
    alterEgo: 'Loki Laufeyson',
    firstAppearance: 'Thor (2011)',
    actor: 'Tom Hiddleston',
    status: 'Active',
    description: 'The God of Mischief, Thor\'s adoptive brother. After taking a path of redemption, he acquired absolute control over time slip, destroyed the Loom, and now sits as the God of Stories holding the Multiverse together.',
    coordinates: { x: 200, y: -200, size: 26 },
    connections: ['thor', 'sylvie', 'mobius'],
    powers: ['Temporal weaving', 'Illusion projection', 'Shapeshifting', 'Frost Giant physiology']
  },
  {
    id: 'wanda',
    name: 'Scarlet Witch',
    alterEgo: 'Wanda Maximoff',
    firstAppearance: 'Captain America: The Winter Soldier (2014)',
    actor: 'Elizabeth Olsen',
    status: 'Unknown',
    description: 'An orphan of Sokovia whose latent magic was unlocked by the Mind Stone. She has reality-altering powers driven by her intense grief, eventually becoming the destructive Scarlet Witch before tearing down Mount Wundagore.',
    coordinates: { x: -200, y: -200, size: 25 },
    connections: ['vision', 'doctorstrange'],
    powers: ['Chaos magic', 'Reality warping', 'Telekinesis', 'Mind manipulation']
  },
  {
    id: 'vision',
    name: 'Vision',
    alterEgo: 'Vision',
    firstAppearance: 'Avengers: Age of Ultron (2015)',
    actor: 'Paul Bettany',
    status: 'Deceased',
    description: 'A synthoid made of vibranium, J.A.R.V.I.S.\'s consciousness, and the yellow Mind Stone. Wise, compassionate, and worthy to lift Mjolnir, his death triggered the hex reality of Westview.',
    coordinates: { x: -240, y: 0, size: 23 },
    connections: ['wanda', 'ironman'],
    powers: ['Density control', 'Mind Stone energy beam', 'Superhuman intelligence', 'Phasing']
  },
  {
    id: 'deadpool',
    name: 'Deadpool',
    alterEgo: 'Wade Wilson',
    firstAppearance: 'Deadpool & Wolverine (2024)',
    actor: 'Ryan Reynolds',
    status: 'Active',
    description: 'The Merc with a Mouth. Armed with infinite regeneration, a pair of katanas, and the ability to break the fourth wall, he entered the MCU via the TVA to save his timeline alongside Wolverine.',
    coordinates: { x: -100, y: 220, size: 22 },
    connections: ['wolverine'],
    powers: ['Extreme regenerative healing', 'Fourth-wall breaking', 'Master swordsmanship & marksmanship']
  },
  {
    id: 'wolverine',
    name: 'Wolverine',
    alterEgo: 'Logan',
    firstAppearance: 'Deadpool & Wolverine (2024)',
    actor: 'Hugh Jackman',
    status: 'Active',
    description: 'A gruff, battle-weary mutant variant with a tragic past. Armed with adamantium claws and an unstoppable healing factor, he became Deadpool\'s co-anchor of Earth-10005.',
    coordinates: { x: 100, y: 220, size: 23 },
    connections: ['deadpool'],
    powers: ['Adamantium claws & skeleton', 'Superhuman senses', 'Enhanced healing', 'Feral rage']
  }
];
