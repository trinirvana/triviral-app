import type { KnowledgeEntry } from "../types";

/**
 * Race Countdown — target-event content for the two races Tri Nirvana Pro
 * is building toward: Ironman Chiang Rai (Feb 2027) and HYROX Bangkok 2027.
 */
export const events: KnowledgeEntry[] = [
  {
    id: "im-chiangrai-2027-announce",
    pillar: "race-countdown",
    title: "Ironman Chiang Rai, Feb 2027 — The A-Race Is Set",
    summary:
      "Ironman Chiang Rai in February 2027 is the season's A-race: a home-soil full-distance target in Thailand's cool-season north. Training blocks, heat strategy and course prep all anchor to this date.",
    keyFacts: [
      "A-race: Ironman Chiang Rai, February 2027.",
      "Full distance: 3.8km swim, 180km bike, 42.2km run.",
      "Chiang Rai in Feb: cool mornings, warm afternoons — pacing matters.",
      "A dated A-race converts training from fitness to preparation.",
    ],
    source: "Tri Nirvana Pro 2026–27 race calendar",
    templates: [
      {
        hook: "The date is circled: Ironman Chiang Rai, February 2027. ⭕",
        hookTh: "วันที่ถูกวงแล้ว: Ironman เชียงราย กุมภาพันธ์ 2027 ⭕",
        body: "The A-race is official:\n\n🏊 3.8km · 🚴 180km · 🏃 42.2km\n📍 Chiang Rai, Thailand\n📅 February 2027\n\nHome soil. Full distance. One date that organizes every training decision from now until then.\n\nThis is what we're building for. Block by block. Week by week.\n\nBuilding with us? DM \"PLAN\". {context}",
        bodyTh: "เรซ A ประจำฤดูกาลคอนเฟิร์มแล้ว:\n\n🏊 3.8 กม. · 🚴 180 กม. · 🏃 42.2 กม.\n📍 เชียงราย ประเทศไทย\n📅 กุมภาพันธ์ 2027\n\nบ้านตัวเอง ระยะเต็ม วันเดียวที่จัดระเบียบทุกการตัดสินใจเรื่องการซ้อมจากนี้ถึงวันนั้น\n\nนี่คือสิ่งที่เรากำลังสร้าง ทีละบล็อก ทีละสัปดาห์\n\nอยากสร้างไปด้วยกัน? DM \"PLAN\" {context}",
        platforms: ["instagram", "facebook", "linkedin", "twitter"],
        media: ["photo", "carousel", "text"],
        disciplines: ["race", "general"],
        vibes: ["motivate", "story", "sell"],
        ctas: ["follow", "dm"],
        variables: ["context"],
      },
    ],
  },
  {
    id: "im-chiangrai-2027-roadmap",
    pillar: "race-countdown",
    title: "The Chiang Rai Roadmap — Working Backwards From February",
    summary:
      "Reverse-engineering Feb 2027: aerobic base phase now, strength and threshold work through the mid-year, race-specific long blocks in the final 16 weeks, taper in the last 2–3.",
    keyFacts: [
      "Base phase: volume + durability, months out.",
      "Build phase: threshold, strength-endurance, race-pace work.",
      "Specific phase: long bricks at race intensity, final 16 weeks.",
      "Taper: 2–3 weeks of sharpening before race day.",
    ],
    source: "Tri Nirvana Pro periodization framework",
    templates: [
      {
        hook: "Feb 2027 sounds far. Your training plan disagrees. 🗓️",
        hookTh: "ก.พ. 2027 ฟังดูไกล แต่แผนซ้อมของคุณไม่เห็นด้วย 🗓️",
        body: "Working backwards from Chiang Rai:\n\n🧱 NOW — Base: volume, durability, boring aerobic work\n⚙️ MID — Build: threshold, strength, race-pace intervals\n🎯 FINAL 16 WEEKS — Specific: long bricks at race intensity\n🔪 LAST 2–3 WEEKS — Taper: sharpen, don't cram\n\nThe athletes who suffer least in February are the ones who started boring-est, earliest. {context}",
        bodyTh: "นับถอยหลังจากเชียงราย:\n\n🧱 ตอนนี้ — เบส: วอลุ่ม ความอึด งานแอโรบิกน่าเบื่อ\n⚙️ ช่วงกลาง — บิลด์: เทรชโฮลด์ พละกำลัง อินเทอร์วัลเปซแข่ง\n🎯 16 สัปดาห์สุดท้าย — เฉพาะทาง: บริคยาวที่ความหนักแข่ง\n🔪 2–3 สัปดาห์สุดท้าย — เทเปอร์: ลับคม ไม่อัด\n\nคนที่ทรมานน้อยสุดในเดือนกุมภา คือคนที่เริ่มซ้อมแบบน่าเบื่อที่สุด เร็วที่สุด {context}",
        platforms: ["instagram", "facebook", "linkedin"],
        media: ["carousel", "text"],
        disciplines: ["race", "general"],
        vibes: ["educate", "motivate"],
        ctas: ["save", "dm"],
        variables: ["context"],
      },
    ],
  },
  {
    id: "im-chiangrai-heat-strategy",
    pillar: "race-countdown",
    title: "Chiang Rai in February — Cool Start, Warm Finish",
    summary:
      "February in Chiang Rai means cool, possibly misty mornings and properly warm afternoons. Race plan: respect the cold swim start, don't get fooled into over-pacing the bike, and prepare the run for real heat.",
    keyFacts: [
      "Cool morning air can disguise rising afternoon heat.",
      "Cold-start protocol: layered warm-up, mental prep for the swim.",
      "Bike discipline: the cool air invites over-pacing early.",
      "Run fueling/hydration planned for 30°C+ conditions.",
    ],
    source: "Coach Sam race-craft; Northern Thailand climate",
    templates: [
      {
        hook: "Chiang Rai's weather is a trap for the unprepared. 🌡️",
        hookTh: "อากาศเชียงรายคือกับดักของคนไม่เตรียมตัว 🌡️",
        body: "February race day, decoded:\n\n🥶 Cool misty morning — the swim start stings\n😎 Deceivingly pleasant bike — 180km of temptation to over-pace\n🔥 Properly hot run — 42km where the bill arrives\n\nThe plan: respect the cold, ignore the comfort, respect the heat.\n\nRace-smart plans are built in training, not found on race day. {context}",
        bodyTh: "ถอดรหัสวันแข่งเดือนกุมภา:\n\n🥶 เช้าหนาวหมอกลง — ตอนสตาร์ทว่ายน้ำแสบผิว\n😎 ช่วงปั่นสบายเกินจริง — 180 กม. แห่งสิ่งล่อใจให้เปซเกิน\n🔥 ช่วงวิ่งร้อนจัด — 42 กม. ที่บิลมาถึง\n\nแผนคือ: เคารพความหนาว เพิกเฉยความสบาย เคารพความร้อน\n\nแผนที่ฉลาดสร้างในการซ้อม ไม่ใช่ไปเจอในวันแข่ง {context}",
        platforms: ["instagram", "facebook", "twitter"],
        media: ["carousel", "text"],
        disciplines: ["race", "run"],
        vibes: ["educate"],
        ctas: ["save", "follow"],
        variables: ["context"],
      },
    ],
  },
  {
    id: "im-chiangrai-long-blocks",
    pillar: "race-countdown",
    title: "The Big Days — Long Bricks That Build Iron Confidence",
    summary:
      "Iron-distance confidence is manufactured in a handful of key long sessions: 5–6 hour rides with race-pace intervals, long bricks with 20–30km runs off the bike, and dress-rehearsal race simulations.",
    keyFacts: [
      "2–3 'big day' rehearsals per build cycle, not weekly.",
      "Race-pace intervals inside long rides teach holding form tired.",
      "Brick runs practice pacing when glycogen is low.",
      "Nutrition is rehearsed on every big day — nothing new on race day.",
    ],
    source: "Tri Nirvana Pro iron-distance methodology",
    templates: [
      {
        hook: "You don't need to train 140km. You need 5 big days done perfectly. 🧱",
        hookTh: "คุณไม่ต้องซ้อม 140 กม. คุณแค่ต้องมี 5 วันใหญ่ที่ทำได้สมบูรณ์ 🧱",
        body: "The anatomy of a Chiang Rai big day:\n\n🚴 5–6 hour ride with race-pace intervals baked in\n🏃 20–30km run straight off the bike\n🥤 Full race nutrition rehearsed start to finish\n📊 Data reviewed: power decay, pace drift, gut tolerance\n\nBig days aren't about proving fitness. They're about rehearsing the race.\n\nRecovery after: non-negotiable. {context}",
        bodyTh: "กายวิภาคของวันใหญ่สู่เชียงราย:\n\n🚴 ปั่น 5–6 ชม. สอดอินเทอร์วัลเปซแข่ง\n🏃 วิ่ง 20–30 กม. ต่อจากจักรยานทันที\n🥤 ซ้อมโภชนาการแข่งเต็มรูปแบบตั้งแต่ต้นจนจบ\n📊 รีวิวข้อมูล: เพาเวอร์ตก เปซคลาด กระเพาะรับไหวไหม\n\nวันใหญ่ไม่ใช่การพิสูจน์ความฟิต แต่คือการซ้อมซ้อมการแข่ง\n\nพักฟื้นหลังจากนั้น: ห้ามต่อรอง {context}",
        platforms: ["instagram", "facebook", "linkedin"],
        media: ["carousel", "text", "photo"],
        disciplines: ["brick", "race"],
        vibes: ["educate", "motivate"],
        ctas: ["save", "follow"],
        variables: ["context"],
      },
    ],
  },
  {
    id: "hyrox-bkk-2027-announce",
    pillar: "race-countdown",
    title: "HYROX Bangkok 2027 — The Hybrid A-Race",
    summary:
      "HYROX Bangkok 2027 is the hybrid A-race on the calendar: the flagship Thailand event where Mavinn Hybrid Pattaya fields a team and Tri Nirvana Pro athletes chase PBs on home soil.",
    keyFacts: [
      "A-race: HYROX Bangkok 2027.",
      "8km + 8 stations — the global standardized format.",
      "Mavinn Hybrid Pattaya fields a team with group registration.",
      "Open, Pro and Doubles divisions — a slot for every level.",
    ],
    source: "Tri Nirvana Pro 2026–27 race calendar",
    templates: [
      {
        hook: "HYROX Bangkok 2027. Home race. Full squad. 🛷",
        hookTh: "HYROX กรุงเทพ 2027 เรซบ้านเรา ทีมเต็มสูบ 🛷",
        body: "The hybrid target is locked:\n\n🏁 HYROX Bangkok 2027\n🏃 8km + 8 stations\n👥 Mavinn Hybrid race team + group registration\n🎖️ Open, Pro or Doubles — pick your battlefield\n\nSimulations start now. The leaderboard in Bangkok starts here in Pattaya.\n\nWant on the team? DM \"PLAN\". {context}",
        bodyTh: "เป้าหมายไฮบริดล็อกแล้ว:\n\n🏁 HYROX กรุงเทพ 2027\n🏃 8 กม. + 8 สเตชัน\n👥 ทีมแข่ง Mavinn Hybrid + สมัครกลุ่ม\n🎖️ Open, Pro หรือ Doubles — เลือกสนามรบของคุณ\n\nการซิมเริ่มแล้วตอนนี้ ลีดเดอร์บอร์ดในกรุงเทพเริ่มจากที่พัทยานี่แหละ\n\nอยากอยู่ในทีม? DM \"PLAN\" {context}",
        platforms: ["instagram", "facebook", "tiktok"],
        media: ["reel", "photo", "carousel"],
        disciplines: ["hyrox", "race"],
        vibes: ["motivate", "sell"],
        ctas: ["dm", "follow"],
        variables: ["context"],
      },
    ],
  },
  {
    id: "hyrox-bkk-2027-roadmap",
    pillar: "race-countdown",
    title: "The Bangkok Roadmap — 12 Months to a HYROX PB",
    summary:
      "The year plan for HYROX Bangkok 2027: aerobic base + foundational strength first, station-specific strength-endurance mid-year, compromised running and full simulations in the final 16 weeks.",
    keyFacts: [
      "Base: build the 8km engine + movement quality.",
      "Build: station strength-endurance, twice weekly.",
      "Specific: compromised running weekly + sims every 4–6 weeks.",
      "Peak: full sim 3 weeks out, then taper.",
    ],
    source: "Tri Nirvana Pro HYROX periodization",
    templates: [
      {
        hook: "HYROX Bangkok 2027 starts now — not in January. 🗓️",
        hookTh: "HYROX กรุงเทพ 2027 เริ่มตอนนี้ ไม่ใช่เดือนมกรา 🗓️",
        body: "The 12-month build:\n\n🫁 Phase 1 — Engine + movement quality\n💪 Phase 2 — Station strength-endurance (2x/week)\n🏃 Phase 3 — Compromised running weekly\n📊 Final 16 weeks — Sims every 4–6 weeks, full sim 3 weeks out\n🔪 Then taper, then Bangkok\n\nThe PB is built in the boring phases. Start yours. {context}",
        bodyTh: "การสร้าง 12 เดือน:\n\n🫁 เฟส 1 — เครื่องยนต์ + คุณภาพการเคลื่อนไหว\n💪 เฟส 2 — พละกำลัง-อึดเฉพาะสเตชัน (2 ครั้ง/สัปดาห์)\n🏃 เฟส 3 — compromised running ทุกสัปดาห์\n📊 16 สัปดาห์สุดท้าย — ซิมทุก 4–6 สัปดาห์ เต็มซิม 3 สัปดาห์ก่อนแข่ง\n🔪 แล้วเทเปอร์ แล้วกรุงเทพ\n\nPB ถูกสร้างในเฟสที่น่าเบื่อ เริ่มของคุณได้เลย {context}",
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
    id: "season-two-apeaks",
    pillar: "race-countdown",
    title: "One Season, Two Peaks — Ironman + HYROX in One Plan",
    summary:
      "Racing both Ironman Chiang Rai (Feb 2027) and HYROX Bangkok 2027 in one season is doable with smart sequencing: shared aerobic base, alternating strength emphasis, and enough spacing between peaks.",
    keyFacts: [
      "The aerobic base serves both races — build once, use twice.",
      "Alternate emphasis blocks: iron volume vs station strength.",
      "HYROX doubles as speed/strength work for long-course athletes.",
      "Recovery spacing between peak races is planned, not hoped for.",
    ],
    source: "Tri Nirvana Pro season-planning framework",
    templates: [
      {
        hook: "Ironman AND HYROX in one season? Yes — if the plan respects both. 🧠",
        hookTh: "Ironman และ HYROX ในฤดูกาลเดียว? ได้ — ถ้าแผนเคารพทั้งคู่ 🧠",
        body: "How the double-peak season works:\n\n🏗️ One aerobic base — it serves Chiang Rai AND Bangkok\n🔀 Alternating blocks: iron volume ↔ station strength\n🛷 HYROX doubles as strength-speed for long-course legs\n😴 Spacing between peaks is planned, never improvised\n\nTwo races. One engine. Zero guesswork.\n\nThis is the season I'm building with my athletes. Join: DM \"PLAN\". {context}",
        bodyTh: "ฤดูกาลสองยอดทำงานยังไง:\n\n🏗️ เบสแอโรบิกเดียว — ใช้ได้ทั้งเชียงรายและกรุงเทพ\n🔀 สลับบล็อก: วอลุ่มไอรอน ↔ พละกำลังสเตชัน\n🛷 HYROX ทำหน้าที่เป็นเวิร์กพละกำลัง-ความเร็วให้ขาสายลองคอร์ส\n😴 ระยะห่างระหว่างยอดถูกวางแผน ไม่เดาสุ่ม\n\nสองเรซ เครื่องยนต์เดียว ไม่มีการเดา\n\nนี่คือฤดูกาลที่ผมกำลังสร้างกับนักกีฬาของผม ร่วมด้วย: DM \"PLAN\" {context}",
        platforms: ["instagram", "facebook", "linkedin", "twitter"],
        media: ["carousel", "text"],
        disciplines: ["race", "hyrox", "general"],
        vibes: ["educate", "sell"],
        ctas: ["dm", "save"],
        variables: ["context"],
      },
    ],
  },
  {
    id: "countdown-consistency",
    pillar: "race-countdown",
    title: "The Countdown Mindset — Weeks Are the Real Currency",
    summary:
      "Big race dates feel abstract until you count in weeks. Every training week is a coin: spend it on purpose or lose it to 'I'll start Monday.' The countdown is the antidote to someday.",
    keyFacts: [
      "Athletes overestimate what a month does and underestimate a year.",
      "Weekly consistency compounds into race-day form.",
      "A visible countdown converts anxiety into daily action.",
      "Missing weeks is normal; missing the pattern is the danger.",
    ],
    source: "Coach Sam coaching practice",
    templates: [
      {
        hook: "Feb 2027 isn't 'months away.' It's a pile of Tuesdays. ⏳",
        hookTh: "ก.พ. 2027 ไม่ใช่ 'อีกหลายเดือน' มันคือกองของวันอังคาร ⏳",
        body: "Every race countdown is really this:\n\n🪙 Each week = one coin\n💸 Spend it on your plan → race day pays out\n🕳️ Lose it to 'I'll start Monday' → race day collects\n\nYou don't need a perfect week. You need 40+ honest ones.\n\nStart this week. The countdown already started without you. {context}",
        bodyTh: "การนับถอยหลังทุกเรซคือสิ่งนี้:\n\n🪙 แต่ละสัปดาห์ = หนึ่งเหรียญ\n💸 ใช้มันกับแผนของคุณ → วันแข่งจ่ายคืน\n🕳️ เสียมันให้ 'จันทร์หน้าค่อยเริ่ม' → วันแข่งเก็บเงิน\n\nคุณไม่ต้องการสัปดาห์ที่สมบูรณ์แบบ คุณต้องการ 40+ สัปดาห์ที่ซื่อสัตย์\n\nเริ่มสัปดาห์นี้ การนับถอยหลังเริ่มไปแล้วโดยไม่รอคุณ {context}",
        platforms: ["instagram", "facebook", "linkedin", "twitter"],
        media: ["text", "carousel", "photo"],
        disciplines: ["race", "general"],
        vibes: ["motivate", "hot-take"],
        ctas: ["follow", "dm"],
        variables: ["context"],
      },
    ],
  },
];