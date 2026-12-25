import type { KnowledgeEntry } from "../types";

/**
 * HYROX & hybrid racing content — Tri Nirvana Pro now coaches hybrid
 * athletes alongside triathletes (online plans + in-person at Mavinn
 * Hybrid Pattaya, the official HYROX Training Club Coach Sam established).
 */
export const hyrox: KnowledgeEntry[] = [
  {
    id: "hyrox-format-breakdown",
    pillar: "hyrox-hybrid",
    title: "HYROX Decoded — 8km of Running, 8 Stations of Truth",
    summary:
      "HYROX is the world series of fitness racing: 8 x 1km runs separated by 8 functional stations. Same format worldwide means your time is globally comparable — and trainable with precision.",
    keyFacts: [
      "8 x 1,000m runs + 8 stations: SkiErg, sled push, sled pull, burpee broad jumps, row, farmer's carry, sandbag lunges, wall balls.",
      "Roughly 50% of race time is spent running — running economy wins races.",
      "Open, Pro, Doubles and Relay divisions for all levels.",
      "First-timers typically finish 1:15–2:00.",
    ],
    source: "HYROX official race format",
    templates: [
      {
        hook: "HYROX is 50% a running race wearing a gym costume. 🏃",
        hookTh: "HYROX คือการแข่งวิ่ง 50% ที่สวมชุดยิม 🏃",
        body: "Do the math on the format:\n\n🏃 8km of running — half your total race time\n🛷 8 stations — where races are lost, rarely won\n\nTranslation: the athlete with the best compromised running (running fast AFTER stations) beats the gym strongest athlete almost every time.\n\nTrain the running. Then the stations. In that order. {context}",
        bodyTh: "ลองคำนวณฟอร์แมตดู:\n\n🏃 วิ่ง 8 กม. — ครึ่งหนึ่งของเวลาแข่งทั้งหมด\n🛷 8 สเตชัน — จุดที่คนแพ้กัน มากกว่าจุดที่คนชนะกัน\n\nแปลว่า: นักกีฬาที่วิ่งแบบ compromised (วิ่งเร็วหลังสเตชัน) เก่งสุด จะชนะคนที่แข็งแกร่งสุดในยิมเกือบทุกครั้ง\n\nซ้อมวิ่งก่อน แล้วค่อยซ้อมสเตชัน ตามลำดับนี้ {context}",
        platforms: ["instagram", "facebook", "twitter", "linkedin"],
        media: ["carousel", "text"],
        disciplines: ["hyrox", "run"],
        vibes: ["educate", "hot-take"],
        ctas: ["save", "follow"],
        variables: ["context"],
      },
      {
        hook: "All 8 HYROX stations, ranked by where your race actually dies. 💀",
        hookTh: "จัดอันดับ 8 สเตชัน HYROX ตามจุดที่เรซของคุณตายจริง 💀",
        body: "From most to least deadly for first-timers:\n\n1️⃣ Sled push — legs gone in 50m if you go out hot\n2️⃣ Wall balls — the last station, where form collapses\n3️⃣ Sandbag lunges — 100m of pure quad negotiation\n4️⃣ Burpee broad jumps — heart rate detonator\n5️⃣ Sled pull — grip + back tax\n6️⃣ Farmer's carry — deceptively tiring\n7️⃣ Row & SkiErg — recover here or pay later\n\nThe fix isn't 'get fitter.' It's pacing each station like it matters. {context}",
        bodyTh: "จากจุดที่อันตรายสุดถึงน้อยสุดสำหรับมือใหม่:\n\n1️⃣ ดันสเลด — ขาหมดใน 50 เมตรถ้าออกตัวแรง\n2️⃣ วอลบอล — สเตชันสุดท้าย จุดที่ฟอร์มพัง\n3️⃣ ลันก์ถือแซนด์แบ็ก — 100 เมตรแห่งการต่อรองกับต้นขา\n4️⃣ เบอร์ปี้กระโดด — ระเบิดหัวใจ\n5️⃣ ลากสเลด — เก็บภาษีจากมือและหลัง\n6️⃣ ฟาร์มเมอร์แครรี่ — เหนื่อยแบบหลอกๆ\n7️⃣ พาย & SkiErg — พักที่นี่หรือจ่ายแพงทีหลัง\n\nทางแก้ไม่ใช่ 'ฟิตกว่านี้' แต่คือเปซแต่ละสเตชันให้เป็น {context}",
        platforms: ["instagram", "facebook", "tiktok"],
        media: ["carousel", "reel"],
        disciplines: ["hyrox"],
        vibes: ["educate", "entertain"],
        ctas: ["save", "comment-pb"],
        variables: ["context"],
      },
    ],
  },
  {
    id: "hyrox-for-triathletes",
    pillar: "hyrox-hybrid",
    title: "Why Triathletes Are Built for HYROX (With One Hole)",
    summary:
      "Triathletes arrive at HYROX with elite aerobic engines and pacing discipline — but a strength gap on sleds, carries and wall balls. Close that one hole and podium times follow.",
    keyFacts: [
      "Triathletes dominate the 8km of running by default.",
      "Endurance athletes pace stations intuitively better.",
      "The gap: absolute strength (sleds) and grip (carries, pull).",
      "8–12 weeks of targeted strength closes most of the gap.",
    ],
    source: "Coach Sam hybrid coaching practice",
    templates: [
      {
        hook: "Triathlete trying HYROX? You're already 80% dangerous. ⚠️",
        hookTh: "นักไตรกีฬาลอง HYROX? คุณอันตรายอยู่แล้ว 80% ⚠️",
        body: "What you bring:\n✅ Elite engine — the 8km is your warm-up\n✅ Pacing discipline — you don't blow up\n✅ Suffering tolerance — unmatched\n\nYour one hole:\n❌ Absolute strength — sleds, carries, wall balls\n\nFix it: 2 strength sessions/week for 8–12 weeks, station-specific.\n\nThe podium is closer than you think. {context}",
        bodyTh: "สิ่งที่คุณมีอยู่แล้ว:\n✅ เครื่องยนต์ระดับท็อป — 8 กม. คือวอร์มอัพ\n✅ วินัยการเปซ — คุณไม่พังกลางทาง\n✅ ความอึดทน — ไม่มีใครเทียบ\n\nรูเดียวของคุณ:\n❌ พละกำลังดิบ — สเลด แครรี่ วอลบอล\n\nทางแก้: ซ้อมเวท 2 ครั้ง/สัปดาห์ นาน 8–12 สัปดาห์ แบบเจาะสเตชัน\n\nแท่นพอเดียมใกล้กว่าที่คุณคิด {context}",
        platforms: ["instagram", "facebook", "linkedin", "twitter"],
        media: ["carousel", "text"],
        disciplines: ["hyrox", "general"],
        vibes: ["educate", "motivate"],
        ctas: ["follow", "dm"],
        variables: ["context"],
      },
    ],
  },
  {
    id: "hybrid-periodization",
    pillar: "hyrox-hybrid",
    title: "Hybrid Periodization — Strength AND Engine Without Burnout",
    summary:
      "Training strength and endurance in the same week needs structure: hard days hard, easy days easy, strength before endurance on combined days, and a deload every 3–4 weeks.",
    keyFacts: [
      "The interference effect is managed by sequencing, not avoided.",
      "Lift before cardio on combined days (adaptation priority).",
      "Keep 6+ hours between hard strength and hard aerobic sessions.",
      "Deload every 3–4 weeks — hybrid athletes break faster than specialists.",
    ],
    source: "Concurrent training literature; hybrid coaching practice",
    templates: [
      {
        hook: "You can't train like a bodybuilder AND a marathoner. Unless you do this. 🧩",
        hookTh: "คุณซ้อมเหมือนบอดี้บิลเดอร์และนักมาราธอนพร้อมกันไม่ได้ เว้นแต่จะทำแบบนี้ 🧩",
        body: "The hybrid week that actually works:\n\n🔀 Same-day sessions? Lift FIRST, run after\n⏰ Different days? 6+ hours between hard sessions\n📉 Easy days genuinely easy — no junk volume\n🔄 Deload every 3–4 weeks, no exceptions\n\nThe goal isn't surviving both. It's adapting to both. {context}",
        bodyTh: "สัปดาห์ซ้อมไฮบริดที่ได้ผลจริง:\n\n🔀 ซ้อมวันเดียวกัน? เวทก่อน วิ่งทีหลัง\n⏰ คนละวัน? เว้น 6+ ชม. ระหว่างเซสชันหนัก\n📉 วันเบาต้องเบาจริง — ไม่มีวอลุ่มขยะ\n🔄 ดีโหลดทุก 3–4 สัปดาห์ ไม่มีข้อยกเว้น\n\nเป้าหมายไม่ใช่รอดจากทั้งสองอย่าง แต่คือปรับตัวจากทั้งสองอย่าง {context}",
        platforms: ["instagram", "linkedin", "facebook", "twitter"],
        media: ["carousel", "text"],
        disciplines: ["hyrox", "general"],
        vibes: ["educate", "hot-take"],
        ctas: ["save", "follow"],
        variables: ["context"],
      },
    ],
  },
  {
    id: "compromised-running",
    pillar: "hyrox-hybrid",
    title: "Compromised Running — HYROX's Signature Skill",
    summary:
      "Running fast on legs already wrecked by stations is HYROX's unique demand. Train it deliberately: station → immediate 1km at race pace, repeated, until the transition stops costing you minutes.",
    keyFacts: [
      "Race pace after a station feels 15–30 sec/km harder.",
      "Brick-style station→run repeats teach the transition.",
      "Wall balls and sled push damage running economy most.",
      "Weekly compromised runs are the #1 race-specific session.",
    ],
    source: "HYROX race analysis; hybrid coaching practice",
    templates: [
      {
        hook: "Your fresh 5km pace means nothing in HYROX. 🧱",
        hookTh: "เปซ 5 กม. ตอนสดๆ ของคุณไม่มีความหมายใน HYROX 🧱",
        body: "The session that wins HYROX races:\n\n🛷 Station at race intensity\n🏃 STRAIGHT into 1km at target race pace\n🔁 Repeat 4–6 times\n\nThis is compromised running — teaching your legs to run on fumes, your brain to stay calm when it's screaming.\n\nOne session per week. Non-negotiable. {context}",
        bodyTh: "เซสชันที่ชนะเรซ HYROX:\n\n🛷 สเตชันที่ความหนักระดับแข่ง\n🏃 เข้าวิ่ง 1 กม. ที่เปซเป้าหมายทันที\n🔁 ทำซ้ำ 4–6 รอบ\n\nนี่คือ compromised running — สอนขาให้วิ่งบนถังที่ใกล้หมด สอนสมองให้นิ่งตอนมันกำลังกรีดร้อง\n\nสัปดาห์ละหนึ่งเซสชัน ไม่มีการต่อรอง {context}",
        platforms: ["instagram", "facebook", "tiktok"],
        media: ["reel", "carousel", "text"],
        disciplines: ["hyrox", "run"],
        vibes: ["educate", "motivate"],
        ctas: ["save", "follow"],
        variables: ["context"],
      },
    ],
  },
  {
    id: "hyrox-station-strength",
    pillar: "hyrox-hybrid",
    title: "Station-Specific Strength — Sleds, Carries & Wall Balls",
    summary:
      "The three strength limiters in HYROX: sled push/pull (leg drive + posterior chain), farmer's carry (grip + trunk), wall balls (squat-press endurance). Train the movement patterns, not just muscles.",
    keyFacts: [
      "Sled work: heavy low pushes/pulls 1–2x per week build race-specific force.",
      "Grip fails before muscles — train holds and carries under fatigue.",
      "Wall balls: unbroken sets are a breathing strategy, not a strength feat.",
      "Strength-endurance (moderate load, high rep) beats pure max strength here.",
    ],
    source: "HYROX station demands; hybrid coaching practice",
    templates: [
      {
        hook: "The sled doesn't care about your marathon time. 🛷",
        hookTh: "สเลดไม่สนใจเวลามาราธอนของคุณ 🛷",
        body: "Build HYROX-proof strength:\n\n🛷 Sled: heavy pushes/pulls weekly — leg drive is trainable\n🧳 Carry: grip under fatigue — holds after your run, not before\n⚾ Wall balls: unbroken = breathing rhythm, not brute force\n\nStrength-endurance wins this sport. Max strength just watches.\n\n8–12 weeks of this and the stations stop being scary. {context}",
        bodyTh: "สร้างพละกำลังแบบกัน HYROX:\n\n🛷 สเลด: ดัน/ลากหนักทุกสัปดาห์ — แรงขับขาฝึกได้\n🧳 แครรี่: ฝึกกริปตอนเหนื่อย — อดทนถือหลังวิ่ง ไม่ใช่ก่อน\n⚾ วอลบอล: ทำรวดเดียว = จังหวะหายใจ ไม่ใช่กำลังดิบ\n\nพละกำลัง-อึด ชนะกีฬานี้ พละกำลังดิบได้แค่ยืนดู\n\n8–12 สัปดาห์ของสิ่งนี้ สเตชันจะไม่น่ากลัวอีก {context}",
        platforms: ["instagram", "facebook", "tiktok"],
        media: ["carousel", "reel"],
        disciplines: ["hyrox"],
        vibes: ["educate", "motivate"],
        ctas: ["save", "follow"],
        variables: ["context"],
      },
    ],
  },
  {
    id: "hyrox-doubles-strategy",
    pillar: "hyrox-hybrid",
    title: "HYROX Doubles — The Partnership Playbook",
    summary:
      "Doubles racing splits stations but not the run: both partners run every kilometer together. Strategy: match run pace to the slower runner, split stations to strengths, communicate constantly.",
    keyFacts: [
      "Both partners run all 8km together in Doubles.",
      "Stations are split — play to each partner's strengths.",
      "Run pace must match the slower partner, always.",
      "The best doubles teams talk constantly during stations.",
    ],
    source: "HYROX doubles rules; race strategy",
    templates: [
      {
        hook: "HYROX Doubles rule #1: you're only as fast as your partnership. 👯",
        hookTh: "กฎข้อแรกของ HYROX คู่: คุณเร็วเท่าความเป็นทีมเท่านั้น 👯",
        body: "The Doubles playbook:\n\n🏃 Both run every km — pace set by the slower runner\n🔀 Split stations by strength (sled monster + wall-ball machine = cheat code)\n🗣️ Talk constantly — 'switch in 5' beats dying silently\n🎯 Train together weekly or race day will feel like a first date\n\nPick your partner like your race time depends on it. It does. {context}",
        bodyTh: "คัมภีร์แข่งคู่:\n\n🏃 วิ่งครบทุก กม. ด้วยกัน — เปซตามคนช้ากว่าเสมอ\n🔀 แบ่งสเตชันตามความถนัด (สายสเลด + สายวอลบอล = สูตรโกง)\n🗣️ คุยตลอด — 'สลับใน 5' ดีกว่าทรมานเงียบๆ\n🎯 ซ้อมด้วยกันทุกสัปดาห์ ไม่งั้นวันแข่งจะเหมือนเดทแรก\n\nเลือกคู่ซ้อมให้ดีเหมือนเวลาแข่งของคุณขึ้นกับมัน เพราะมันขึ้นจริง {context}",
        platforms: ["instagram", "facebook", "tiktok"],
        media: ["carousel", "reel", "photo"],
        disciplines: ["hyrox"],
        vibes: ["educate", "entertain"],
        ctas: ["tag-partner", "follow"],
        variables: ["context"],
      },
    ],
  },
  {
    id: "hyrox-simulation-testing",
    pillar: "hyrox-hybrid",
    title: "Simulation Testing — Race Yourself Every 4–6 Weeks",
    summary:
      "Regular full or half HYROX simulations are the equivalent of triathlon's race-pace bricks: they set pacing targets, expose weak stations, and give your training a scoreboard. Every 4–6 weeks, not weekly.",
    keyFacts: [
      "Simulate every 4–6 weeks — more often is just fatigue.",
      "Half-sims (4 rounds) work mid-block; full sims in the final 8 weeks.",
      "Log every station split — weaknesses announce themselves.",
      "Taper into a sim like a race for meaningful numbers.",
    ],
    source: "Hybrid coaching practice; race-sim protocol at Mavinn",
    templates: [
      {
        hook: "You don't rise to race day. You fall to the level of your last simulation. 📉",
        hookTh: "คุณไม่ได้พุ่งขึ้นในวันแข่ง คุณตกลงไปที่ระดับซิมครั้งล่าสุด 📉",
        body: "The simulation protocol:\n\n📅 Every 4–6 weeks — weekly sims just build fatigue\n✂️ Half-sims mid-block, full sims in the final 8 weeks\n📊 Log every station split — your limiter writes its own name\n😴 Taper 3–4 days in — treat it like a race, get race-true data\n\nNo scoreboard, no progress. Simple. {context}",
        bodyTh: "โปรโตคอลการซิม:\n\n📅 ทุก 4–6 สัปดาห์ — ซิมทุกอาทิตย์คือสะสมความล้า\n✂️ ครึ่งซิมช่วงกลางบล็อก เต็มซิมใน 8 สัปดาห์สุดท้าย\n📊 บันทึกสปลิตทุกสเตชัน — จุดอ่อนจะประกาศชื่อตัวเอง\n😴 ลดซ้อม 3–4 วันก่อน — ทำเหมือนแข่งจริงเพื่อข้อมูลที่จริง\n\nไม่มีกระดานคะแนน ก็ไม่มีความก้าวหน้า ง่ายๆ แค่นั้น {context}",
        platforms: ["instagram", "facebook", "linkedin"],
        media: ["carousel", "text"],
        disciplines: ["hyrox", "race"],
        vibes: ["educate", "motivate"],
        ctas: ["save", "dm"],
        variables: ["context"],
      },
    ],
  },
  {
    id: "hyrox-online-plan",
    pillar: "hyrox-hybrid",
    title: "HYROX Plans by Tri Nirvana Pro — Structured, Online, Personal",
    summary:
      "Tri Nirvana Pro now manages HYROX training plans online (TrainingPeaks) alongside triathlon: periodized blocks, station progressions, compromised running sessions and sim testing — built around your life and equipment.",
    keyFacts: [
      "Online HYROX plans delivered and managed on TrainingPeaks.",
      "Periodized: base → build → race-specific → taper.",
      "Sessions scale to your equipment (full gym or minimal kit).",
      "Optional in-person testing at Mavinn Hybrid Pattaya (official HTC).",
    ],
    source: "Tri Nirvana Pro coaching offer",
    templates: [
      {
        hook: "HYROX plans are here. Built by a former national record holder. 📋",
        hookTh: "แผนซ้อม HYROX มาแล้ว สร้างโดยอดีตเจ้าของสถิติประเทศ 📋",
        body: "Tri Nirvana Pro now coaches HYROX:\n\n📋 Full periodized plan on TrainingPeaks\n🛷 Station progressions + compromised running built in\n📊 Sim testing every 4–6 weeks with split analysis\n🏋️ Scales to YOUR equipment — full gym or garage\n\nSame system that built an iron-distance national record. Pointed at HYROX.\n\nDM \"PLAN\" to start. {context}",
        bodyTh: "Tri Nirvana Pro รับโค้ช HYROX แล้ว:\n\n📋 แผนครบทุกช่วงบน TrainingPeaks\n🛷 โปรเกรสชันสเตชัน + compromised running ในตัว\n📊 ทดสอบซิมทุก 4–6 สัปดาห์พร้อมวิเคราะห์สปลิต\n🏋️ ปรับตามอุปกรณ์ของคุณ — ยิมเต็มรูปแบบหรือโรงรถ\n\nระบบเดียวกับที่สร้างสถิติประเทศไทย หันมาเล็งที่ HYROX\n\nDM คำว่า \"PLAN\" เพื่อเริ่ม {context}",
        platforms: ["instagram", "facebook", "linkedin", "twitter"],
        media: ["carousel", "text", "photo"],
        disciplines: ["hyrox", "general"],
        vibes: ["sell", "motivate"],
        ctas: ["dm", "comment-link", "link-bio"],
        variables: ["context"],
      },
    ],
  },
];