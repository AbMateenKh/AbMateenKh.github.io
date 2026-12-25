const games = [
  {
    "title": "Life in Willowdale",
    "category": "AA Title / Console Port",
    "image": "official-covers/1548910.jpg",
    "link": "https://www.lifeinwillowdale.com/",
    "summary": "A family-friendly farm sim and action-adventure set in the charming village of Willowdale. Players restore a neglected town by farming, raising livestock, rebuilding community spaces, and forging friendships with colorful locals. Beyond the farm, four wilderness zones with dungeons and boss fights await, playable solo or with a friend in local co-op. Released on Nintendo Switch, PS4, PS5, and Steam.",
    "role": "Lead Unity Developer",
    "duration": "2.5–3 years of production",
    "team": "7 developers",
    "contributions": [
      "Designed the Unity and C# architecture from scratch for a seven-developer team, connecting farming, inventory, combat and quests through shared game state and events",
      "Independently ported the PC game to Nintendo Switch, resolving shader, memory, controller and save issues through Nintendo Lotcheck",
      "Implemented two-player local co-op controller assignment with Rewired and manually tested approximately 51 controller combinations",
      "Built farming mechanics that connect crop harvesting to inventory updates, quest objectives and rewards",
      "Optimised shaders and memory use for Switch against a runtime budget below 2.8 GB and a minimum target of 35 FPS",
      "Designed shared save architecture across PC, Switch, PS4 and PS5, separating persistent game state from platform-specific storage",
      "Built the complete combat system and all four wilderness boss encounters"
    ],
    "wins": [
      {
        "val": "51",
        "label": "Approx. controller\ncombinations tested"
      },
      {
        "val": "35 FPS",
        "label": "Switch minimum\nperformance target"
      },
      {
        "val": "<2.8 GB",
        "label": "Switch runtime\nmemory budget"
      }
    ],
    "tech": [
      "Unity 2021 LTS",
      "C#",
      "URP",
      "Addressables",
      "Rewired",
      "Newtonsoft.Json",
      "Unity Localization"
    ],
    "banner": "project-1.jpg"
  },
  {
    "title": "FoodFight: Culinary Combat",
    "category": "AA Title / Multiplayer / Nintendo Switch · Steam",
    "image": "official-covers/2243580.jpg",
    "link": "https://store.steampowered.com/app/2243580/Food_Fight_Culinary_Combat/",
    "summary": "A fast-paced multiplayer culinary combat game where up to 8 players compete in chaotic food-themed battles. Released on Nintendo Switch and Steam.",
    "role": "Gameplay Developer",
    "duration": "6 Months",
    "team": "4 Engineers",
    "contributions": [
      "Stabilised Photon Bolt networking layer, reducing desync rate from 18% to under 2%",
      "Built rollback-friendly input prediction supporting up to 8 simultaneous players",
      "Contributed to lobby, matchmaking, and cross-platform session management systems",
      "Ported and certified the title on Nintendo Switch through Lotcheck",
      "Profiled and resolved memory leaks causing OOM crashes on Switch hardware",
      "Navigated platform-specific blockers across Nintendo Switch and Steam to ship clean"
    ],
    "wins": [
      {
        "val": "2%",
        "label": "Desync Rate\n(down from 18%)"
      },
      {
        "val": "8",
        "label": "Simultaneous Players\nStable"
      },
      {
        "val": "0",
        "label": "OOM Crashes\nat Ship"
      }
    ],
    "tech": [
      "Unity 2021",
      "C#",
      "Photon Bolt",
      "Nintendo SDK",
      "Steam SDK",
      "Unity Profiler",
      "Memory Profiler",
      "Git"
    ],
    "banner": "project-2.jpg"
  },
  {
    "title": "Goons: Legends & Mayhem",
    "category": "AA Title / Console Multiplayer",
    "image": "official-covers/1484180.jpg",
    "link": "https://store.steampowered.com/app/1484180/Goons_Legends__Mayhem/",
    "summary": "A chaotic multiplayer brawler featuring cross-platform play across console, PC, and handheld. Released on PS4, PS5, Xbox One, Xbox Series X/S, Nintendo Switch, and PC.",
    "role": "Gameplay Developer",
    "duration": "6 Months",
    "team": "3 Engineers",
    "contributions": [
      "Integrated Epic Online Services (EOS) lobby and matchmaking layer on top of an existing Photon Quantum implementation, making cross-platform play functional across all targets",
      "Implemented cross-platform friend invite system using platform-native overlay APIs on PlayStation, Xbox, and Nintendo Switch",
      "Ported and certified the build on Nintendo Switch and Xbox",
      "Integrated Xbox GDK and PlayStation SDK for online features and trophy/achievement systems",
      "Optimised character physics and animation update loop to meet platform performance requirements"
    ],
    "wins": [
      {
        "val": "5",
        "label": "Platforms shipped\n(PS4, PS5, Xbox, Switch, PC)"
      },
      {
        "val": "EOS + Quantum",
        "label": "Cross-platform lobby\nintegration"
      },
      {
        "val": "0",
        "label": "Cross-play\ncertification blocks"
      }
    ],
    "tech": [
      "Unity 2022",
      "C#",
      "Photon Quantum",
      "EOS SDK",
      "Xbox GDK",
      "PlayStation SDK",
      "Nintendo SDK",
      "Steam SDK",
      "Git"
    ],
    "banner": "project-3.jpg"
  },
  {
    "title": "WrestleQuest",
    "category": "AA Title / Console Port",
    "image": "wrestlequest-card-art.png",
    "link": "https://store.steampowered.com/app/1867510/WrestleQuest/",
    "summary": "A pixel art RPG where professional wrestling and turn-based combat collide. Players take a hero's journey through wild realms, drawing inspiration from legendary wrestlers like \"Macho Man\" Randy Savage, battling exotic monsters and iconic rivals on the way to the top. Released on Nintendo Switch, PS4, and PS5.",
    "role": "Console Port Lead",
    "duration": "4 Months",
    "team": "2 Engineers",
    "contributions": [
      "Led the complete port of WrestleQuest to Nintendo Switch, PS4, and PS5 as Port Lead",
      "Reduced memory footprint by 340MB through texture atlasing, asset compression, and streaming refactors",
      "Optimised game performance to hit stable 30fps on Nintendo Switch handheld mode",
      "Built unified input handling across Switch Joy-Con, PlayStation DualSense, and platform-specific layouts",
      "Identified and resolved gameplay issues required for smooth platform certification and release"
    ],
    "wins": [
      {
        "val": "340MB",
        "label": "Memory\nReclaimed"
      },
      {
        "val": "30fps",
        "label": "Stable Handheld\nTarget Met"
      },
      {
        "val": "3",
        "label": "Platforms Shipped\n(Switch · PS4 · PS5)"
      }
    ],
    "tech": [
      "Unity 2021",
      "C#",
      "Nintendo SDK",
      "PlayStation SDK",
      "Addressables",
      "URP",
      "ASTC Compression",
      "Git"
    ],
    "banner": "project-4.jpg"
  },
  {
    "title": "Mythya",
    "category": "Indie Title / RTS",
    "image": "mythya-painted.png",
    "link": "https://playmythya.com/",
    "summary": "A mythology-driven 4X build and battle RTS where players assume the roles of powerful gods, commanding divine armies, constructing celestial realms, and competing in a player-driven economy. Available on Android and PC.",
    "role": "Technical Lead",
    "duration": "12 Months",
    "team": "3 Engineers",
    "contributions": [
      "Took ownership of a complex Zenject-based dependency injection architecture, leading stabilisation efforts and setting the technical direction for a team of 3",
      "Directed delivery of complete AI behaviour trees for unit pathing, combat, and retreat logic, overseeing implementation across the team",
      "Personally designed and implemented a game economy system balancing 6 resources and 12 production chains, integrated with AI and player control systems",
      "Led cross-platform optimisation across Android and PC using scene-level GPU rendering optimisation, achieving consistent 60fps on mid-range devices",
      "Mentored and guided 2 developers through core systems delivery, code reviews, and scalability decisions",
      "Drove a 20% reduction in build times through AssetBundle restructuring and architecture improvements"
    ],
    "wins": [
      {
        "val": "20%",
        "label": "Build time\nreduced"
      },
      {
        "val": "40%",
        "label": "Memory usage reduced\nacross platforms"
      },
      {
        "val": "60fps",
        "label": "Stable on\nmid-range devices"
      }
    ],
    "tech": [
      "Unity 2022",
      "C#",
      "Zenject",
      "DOTween",
      "Addressables",
      "Firebase",
      "Git"
    ],
    "banner": "project-5.jpg"
  },
  {
    "key": "sacred-tails-indie",
    "title": "Sacred Tails",
    "category": "Indie Title / RPG",
    "image": "sacred-tails-portrait.png",
    "link": "https://www.sacredtails.com/",
    "summary": "A Pokemon-inspired multiplayer RPG set in a mystical world where ancient spirits and modern technology coexist. Players collect, battle, and breed creatures called Shinsei, climb PVP ranks, and engage with an NFT-based marketplace. Available on PC, iOS, and Android.",
    "role": "Technical Lead",
    "duration": "4 Months",
    "team": "4 Engineers",
    "contributions": [
      "Inherited an unstable codebase from a previous team, restructured it into a stable foundation, and led a team of 3 developers through to ship",
      "Owned and delivered the core tactical combat system, driving architecture decisions and guiding implementation across the team",
      "Directed integration of NFT-based creature mechanics and modular progression architecture with Azure PlayFab backend",
      "Personally handled Android and iOS porting, resolving memory, asset, and shader performance issues across both platforms",
      "Increased FPS by approximately 30% on low-end devices through hands-on profiling and optimisation",
      "Oversaw App Store and Play Store certification, resolving platform blockers and shipping clean builds on both stores"
    ],
    "wins": [
      {
        "val": "30%",
        "label": "FPS increase\non low-end devices"
      },
      {
        "val": "2",
        "label": "Store certs passed\n(iOS · Android)"
      },
      {
        "val": "3",
        "label": "Platforms shipped\n(PC · iOS · Android)"
      }
    ],
    "tech": [
      "Unity 2021",
      "C#",
      "Addressables",
      "Firebase",
      "iOS SDK",
      "Android SDK"
    ],
    "banner": "project-6.jpg"
  },
  {
    "title": "Inferni: Hope & Fear",
    "category": "Indie Title / Steam",
    "image": "inferni-card-art.png",
    "link": "https://store.steampowered.com/app/2731170/Inferni_Hope__Fear/",
    "summary": "A chaotic realtime card game where up to 8 players battle in duos, slinging spells, building decks mid-match, and fighting to be the last team standing. Coming to Steam.",
    "role": "Optimization Contractor",
    "duration": "3 months",
    "team": "4 engineers",
    "contributions": [
      "Boosted performance through targeted asset, shader, and memory optimisation, cutting level load times by 30% and raising FPS by 50%",
      "Implemented game feel enhancements including camera shake, hit impacts, VFX tuning, screen feedback, and animation polish to elevate combat responsiveness",
      "Refined lighting, post-processing, and shader efficiency to deliver a smoother and more visually cohesive gameplay experience",
      "Identified and fixed gameplay and Unity Netcode multiplayer bugs to ensure a stable and polished Steam release"
    ],
    "wins": [
      {
        "val": "50%",
        "label": "FPS increase"
      },
      {
        "val": "30%",
        "label": "Level load time\nreduction"
      },
      {
        "val": "8",
        "label": "Players in real-time\nduo matches"
      }
    ],
    "tech": [
      "Unity 2022",
      "C#",
      "Unity Netcode",
      "URP",
      "Addressables",
      "Shader Graph",
      "Steam SDK",
      "Git"
    ],
    "banner": "project-7.jpg"
  },
  {
    "title": "GOSI Verse",
    "category": "VR / AR / WebGL",
    "image": "gosi-verse-card-art.png",
    "link": "https://plandigital.me/case-studies/gosi-gosiverse-at-leap/",
    "summary": "Saudi Arabia's first government-backed financial literacy platform, built for the GOSI \"Make Your 60s Great\" initiative. Users explore financial concepts across browser, desktop, and standalone VR in a single connected multiplayer experience. Deployed across WebGL, PC, and Meta Quest 3.",
    "role": "Technical Lead",
    "duration": "5 Months",
    "team": "4 Engineers",
    "contributions": [
      "Led end-to-end development of Saudi Arabia's first government-backed multiplayer financial literacy platform across WebGL, PC, and Meta Quest 3",
      "Architected real-time multiplayer sessions using Photon Fusion, connecting browser, desktop, and standalone VR users in a single shared experience",
      "Built VR interaction systems and controller-based UX tailored for youth engagement on Meta Quest headsets",
      "Optimised performance across all three platforms, ensuring stable and comfortable VR sessions and a fast-loading WebGL experience",
      "Showcased at LEAP Tech Conference, with a live demo running flawlessly across all three platforms simultaneously"
    ],
    "wins": [
      {
        "val": "1st",
        "label": "Government-backed financial literacy VR platform\nin Saudi Arabia"
      },
      {
        "val": "3",
        "label": "Platforms in a single connected build\n(WebGL · PC · Quest 3)"
      },
      {
        "val": "LEAP",
        "label": "Live demo showcased\nat Tech Conference"
      }
    ],
    "tech": [
      "Unity 2022",
      "C#",
      "Photon Fusion",
      "OpenXR",
      "Meta SDK",
      "WebGL",
      "Git"
    ],
    "banner": "project-8.jpg"
  },
  {
    "title": "VR MG Simulation",
    "category": "VR Medical Training",
    "image": "vr-mg-card-art.png",
    "link": "mailto:ab.mateen.kh@gmail.com",
    "summary": "A standalone VR medical training simulation built for Meta Quest 3, designed to educate medical professionals about Myasthenia Gravis through immersive first-person scenarios and gesture-based interaction.",
    "role": "Technical Lead",
    "duration": "4 Months",
    "team": "3 Engineers",
    "contributions": [
      "Directed full technical architecture and delivery from concept through to client deployment on Meta Quest 3, leading a team of 2 developers",
      "Oversaw implementation of full hand tracking and gesture-based interaction across all three VR scenarios",
      "Led delivery of three distinct immersive environments, Driving, Park, and Apartment, each simulating real-world Myasthenia Gravis symptom experiences",
      "Designed spatial UI panels for procedure guidance and real-time feedback overlays within VR",
      "Architected a scalable cloud backend using Azure PlayFab for authentication, data telemetry, and secure clinical data handling",
      "Managed code quality, profiling, optimisation, and cross-team alignment across designers, artists, and QA"
    ],
    "wins": [
      {
        "val": "72fps+",
        "label": "Stable on\nQuest 3 standalone"
      },
      {
        "val": "3",
        "label": "Immersive VR scenarios\n(Driving · Park · Apartment)"
      },
      {
        "val": "Azure",
        "label": "Cloud-based clinical data\narchitecture"
      }
    ],
    "tech": [
      "Unity 6",
      "C#",
      "Meta XR SDK",
      "OpenXR",
      "AR Foundation",
      "Azure PlayFab",
      "Hand Tracking API",
      "Git"
    ],
    "banner": "project-9.jpg"
  },
  {
    "title": "Decentraland",
    "category": "Metaverse / Web3",
    "image": "decentraland-portrait.png",
    "link": "https://decentraland.org/",
    "summary": "Decentraland is a decentralized virtual world where users own land, build experiences, and trade NFT-based assets on the Ethereum blockchain. Experiences are browser-based and fully user-governed.",
    "role": "Technical Lead",
    "duration": "2 Months",
    "team": "2 Engineers",
    "contributions": [
      "Led delivery of a studio qualification experience to meet Decentraland's strict technical and content requirements, resulting in FRAG Games becoming an official Decentraland partner",
      "Built interactive gameplay experiences within Decentraland's SDK-based scene scripting environment",
      "Integrated Ethereum-based NFT ownership checks using OpenSea APIs to gate content and enhance asset utility",
      "Collaborated with an artist to design and publish NFT wearable items on OpenSea, usable as character cosmetics within the Decentraland world",
      "Optimised scene polygon budgets to meet Decentraland's strict triangle-count limits across all deployed scenes"
    ],
    "wins": [
      {
        "val": "Partner",
        "label": "FRAG Games officially onboarded as\nDecentraland partner post-delivery"
      },
      {
        "val": "<2k",
        "label": "Tris per scene\nbudget met"
      },
      {
        "val": "On-chain",
        "label": "Asset ownership\nverified"
      }
    ],
    "tech": [
      "Decentraland SDK",
      "TypeScript",
      "Web3.js",
      "Ethereum",
      "OpenSea API",
      "IPFS",
      "WebGL",
      "Git"
    ],
    "banner": "project-10.jpg"
  },
  {
    "title": "The Sandbox",
    "category": "Metaverse / Web3 / Sandbox Engine",
    "image": "sandbox-portrait.png",
    "link": "https://www.sandbox.game/en/",
    "summary": "The Meloverse is NBA star LaMelo Ball's official metaverse experience inside The Sandbox, a futuristic world built inside a lunar crater featuring mini-games, quests, and NFT-based rewards for LaMelo Ball Avatar holders.",
    "role": "Technical Lead",
    "duration": "3 Months",
    "team": "2 Engineers",
    "contributions": [
      "Led delivery of LaMelo Ball's official Meloverse experience inside The Sandbox, coordinating across a large team of artists and game designers",
      "Scripted interactive gameplay, mini-games, and 19 unique quest systems using The Sandbox Game Maker SDK",
      "Collaborated with artists to design, publish, and integrate NFT wearable assets, making them usable as character cosmetics within the experience",
      "Handled NFT publishing pipeline end-to-end, from asset creation through to on-chain deployment",
      "Coordinated with The Sandbox content team to meet platform publishing standards and go live successfully"
    ],
    "wins": [
      {
        "val": "19",
        "label": "Unique quests built\nand deployed"
      },
      {
        "val": "NFT",
        "label": "Asset ownership\nintegrated"
      },
      {
        "val": "NBA",
        "label": "Built for LaMelo Ball's official\nSandbox experience"
      }
    ],
    "tech": [
      "The Sandbox SDK",
      "Game Maker",
      "JavaScript",
      "Web3",
      "IPFS",
      "Polygon",
      "Git"
    ],
    "banner": "project-11.jpg"
  },
  {
    "title": "Shiba Eternity",
    "category": "AA Title / Live Multiplayer / Card Battler",
    "image": "shiba-eternity-portrait.png",
    "banner": "project-videos/shiba-eternity-poster.jpg",
    "link": "https://www.shibaeternity.games/",
    "summary": "A turn-based collectible card battler combining a 2D card interface with a 3D arena. I joined the contractor team during live development, helping deliver the Android V2 update and co-developing Web3 features for V3.",
    "role": "Unity Developer (Contract)",
    "duration": "Nearly 1 year",
    "team": "Contractor team; sole Unity developer",
    "contributions": [
      "Took over Phase 2 of the live Unity codebase as the contractor team’s sole Unity developer and helped ship the Android V2 update on Google Play",
      "Built tournament play and related events, extended the quest system, and revamped the Unity UI",
      "Optimised textures, UI memory usage and garbage collection in Android menus displaying hundreds of cards",
      "Reproduced and fixed rare multiplayer gameplay bugs triggered by specific card combinations in the Photon PUN project",
      "Co-developed wallet and NFT integration for the V3 Web3 version of the game"
    ],
    "wins": [
      {"val": "V2", "label": "Android update\nteam release"},
      {"val": "100s", "label": "Cards displayed\nin some menus"},
      {"val": "V3", "label": "Web3 wallet and NFT\nintegration"}
    ],
    "tech": ["Unity", "C#", "Photon PUN", "Android", "Unity UI", "Web3", "NFTs"]
  },
  {
    "title": "Relic Raiders",
    "category": "2D Puzzle Platformer / Unreleased MVP",
    "image": "relic-raiders-cover.png",
    "banner": "relic-raiders-title.png",
    "summary": "An unreleased 2D puzzle-platformer MVP developed at Frag Games, built around distinct character abilities, traversal challenges and reusable level mechanics. Artwork by the Frag Games art team.",
    "role": "Technical Lead / Lead Gameplay Developer",
    "duration": "MVP development",
    "team": "Frag Games",
    "contributions": [
      "Led gameplay delivery and built project-specific gameplay architecture on top of Corgi Engine",
      "Developed shared and character-specific abilities to support distinct movement and traversal styles",
      "Built reusable world mechanics for platforms, puzzles, hazards, triggers and pickups",
      "Created a Unity and JSON level-authoring workflow with designers for placing, saving and restoring level content",
      "Worked with artists on a SpriteShape and spline workflow for editable curved platforms and reusable textures",
      "Implemented and extended data, UI, loading and save systems, using Addressables and a platform-independent persistence boundary"
    ],
    "wins": [
      {"val": "2", "label": "MVP levels shown\nin gameplay footage"},
      {"val": "3", "label": "Character implementations\ndirectly evidenced"},
      {"val": "JSON", "label": "Designer-facing level\nauthoring workflow"}
    ],
    "tech": ["Unity 2022.3 LTS", "C#", "Corgi Engine", "URP 2D", "SpriteShape", "Addressables", "Unity Input System", "Cinemachine", "Spine", "UniTask", "Newtonsoft JSON", "Unity Editor", "Odin Inspector"]
  }
  ,{
    "title": "SPIN Drop",
    "category": "Roblox / Luau + UI Engineering",
    "image": "spin-drop/page-1.png",
    "banner": "spin-drop/page-1.png",
    "summary": "I got stuck in the tutorial myself. The game asked me to pick a color below the instructions. The buttons were at the top of the screen. I almost left before my first spin.",
    "role": "Roblox Developer",
    "duration": "Update delivery",
    "team": "Client project",
    "contributions": [
      "I put the bonus next to each choice and anchored the tutorial prompt to the prediction bar.",
      "I placed the guide directly beneath the choices. When the player moves on to Spin, the next card follows the button.",
      "I scaled the layout from the 1366 × 768 reference canvas, kept tutorial cards within the safe area and excluded hidden controls from navigation.",
      "I fixed the Spin button refresh so players could keep their pick and spin again.",
      "I added a loading screen and checked that the scene and controls were ready when it cleared.",
      "I delivered the updated Roblox place after testing the tutorial, rewards, replay and controller navigation."
    ],
    "wins": [
      {"val":"4,200+","label":"Lines in the main Luau client"},
      {"val":"1366 × 768","label":"Reference canvas"},
      {"val":"15 to 40","label":"Concurrent players reported by owner"}
    ],
    "tech": ["Roblox", "Luau", "UI Engineering"]
  }
];
