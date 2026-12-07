// briefings.js: news briefings for the Big themes cards, as of Dec 7, 2026.
// Written to be neutral and factual: who's involved, how we got here, what's happening
// now, and why markets care. Each fact comes from the sources listed with it.
// Claims made by one side are labeled with who made them. News changes fast, so
// update "asOf" and the facts together.

window.BRIEFINGS = {
  energy: [
    {
      title: "Oil supply in 2026",
      asOf: "Dec 7, 2026",
      // Latest market (futures) closing prices, shown under the official numbers on the
      // Energy card. Updated with the news drafts (Mon/Wed/Fri) and reviewed by Louie.
      marketPrice: {
        brent: "$91.63",
        wti: "$83.15",
        date: "Dec 4, 2026",
        sourceName: "Reuters (via Investing.com)",
        sourceUrl: "https://www.investing.com/news/commodities-news/oil-inches-up-after-more-than-2-drop-investors-eye-middle-east-disruptions-5065931"
      },
      background: "Two narrow sea routes carry much of the world's oil: the Strait of Hormuz (between Iran and Oman) and Bab al-Mandeb (at the southern end of the Red Sea, next to Yemen). The 2026 Iran war has disrupted both, the main reason oil prices have swung so hard this year (see the Geopolitical risk card).",
      who: [
        "Big producers: the U.S. (the largest crude producer), Saudi Arabia and Russia",
        "OPEC+: oil-producing countries that set production targets together",
        "Gulf producers that ship much of their oil through the Strait of Hormuz",
        "Iran, and Yemen's Iran-aligned Houthis, who attack shipping and Saudi sites"
      ],
      keyPeople: [
        { name: "Prince Abdulaziz bin Salman", role: "Saudi Arabia's Energy Minister", why: "Leads Saudi oil policy and OPEC+ decisions on how much oil to produce." },
        { name: "Abdul-Malik al-Houthi", role: "Leader of Yemen's Houthi movement (Ansar Allah)", why: "Directs Houthi attacks on shipping near Bab al-Mandeb and on Saudi Arabia." },
        { name: "Abbas Araghchi", role: "Iran's Foreign Minister", why: "Speaks for Iran's conditions for reopening the Strait of Hormuz." },
        { name: "Donald Trump", role: "President of the United States", why: "Decides on the U.S. naval blockade of Iran's ports and any new strikes." },
        { name: "Amin Nasser", role: "President and CEO of Saudi Aramco", why: "Runs Saudi Arabia's state oil company, including a pipeline that bypasses Hormuz." }
      ],
      now: [
        "Oil fell on Friday, Dec 4: Brent crude futures settled at $91.63 a barrel, down $1.31, and U.S. crude (WTI) at $83.15, after U.S. jobs fell in November and U.S. crude stockpiles rose 3.3 million barrels (Reuters; The Nation).",
        "On Nov 29, OPEC+ kept its production targets for early 2027 unchanged but did not agree new 2027 quotas, after Iraq and Kazakhstan disputed a review of how much oil they can produce (Reuters, via PiQ Markets).",
        "The UK's maritime agency (UKMTO) says five ships were attacked near Hormuz from Dec 4 to Dec 7. Iran says tankers hit mines; this is not independently confirmed (Stars and Stripes; Al Jazeera).",
        "CIA Director John Ratcliffe said Iran's oil outside the U.S. blockade would run out by the end of December. Iran's armed forces chief said if Iran's refineries are attacked, Iran will hit the region's oil terminals (CBS News)."
      ],
      watch: [
        "Dec 8: the U.S. Energy Information Administration (EIA) publishes its next Short-Term Energy Outlook (EIA).",
        "OPEC+ plans to use an outside capacity review to set 2027 quotas; no date for that decision has been announced (Reuters, via PiQ Markets).",
        "Iran's Mohsen Rezaei says the Strait of Hormuz stays closed until Iran's seven conditions are met; no U.S.–Iran talks are scheduled (CBS News)."
      ],
      whyMarkets: "Energy feeds into inflation (gasoline is part of the CPI) and business costs. Brent has settled between about $91 and $96 since mid-November, as rising stockpiles pull prices down and tanker attacks push them up (Reuters).",
      sources: [
        { name: "Reuters via Investing.com, Dec 4, 2026 (oil settles lower)", url: "https://www.investing.com/news/commodities-news/oil-inches-up-after-more-than-2-drop-investors-eye-middle-east-disruptions-5065931" },
        { name: "Stars and Stripes, Dec 7, 2026 (Hormuz attacks, F-16)", url: "https://www.stripes.com/theaters/middle_east/2026-12-07/shutdown-funding-iran-hormuz-attacks-ships-f-16-23689659.html" },
        { name: "Al Jazeera live, Dec 7, 2026 (tanker hit, mine claim)", url: "https://www.aljazeera.com/news/liveblog/2026/12/7/iran-war-live-us-says-f-16-downed-near-hormuz-hit-by-another-us-aircraft" },
        { name: "CBS News live updates, Dec 5–6, 2026", url: "https://www.cbsnews.com/live-updates/iran-war-donald-trump-strait-of-hormuz-israel-strikes-doubles-down-demands/" },
        { name: "CBS News live updates, Dec 1–3, 2026", url: "https://www.cbsnews.com/live-updates/iran-war-trump-no-need-peace-deal-strait-of-hormuz-attacks-continue/" },
        { name: "The Nation (Thailand), Dec 5, 2026 (why oil fell)", url: "https://www.nationthailand.com/news/world/40074290" },
        { name: "PiQ Markets, Nov 29, 2026 (OPEC+ decision, citing Reuters)", url: "https://piqmarkets.com/story/opec-holds-first-quarter-2027-output-targets-fails-to-agree-capacity-quotas" },
        { name: "EIA Short-Term Energy Outlook", url: "https://www.eia.gov/outlooks/steo/" }
      ]
    }
  ],

  geopolitics: [
    {
      title: "The 2026 Iran war",
      asOf: "Dec 7, 2026",
      background: "Tensions built for years, including a 12-day Israel–Iran war in June 2025. On Feb 28, 2026, U.S. and Israeli strikes on Iran killed Supreme Leader Ali Khamenei. U.S. and Israeli officials said they were stopping threats from Iran's nuclear and missile programs; critics say the attack broke international law.",
      who: [
        "The United States and Israel",
        "Iran, including its Revolutionary Guard Corps (IRGC)",
        "Iran-aligned groups: Hezbollah, Yemen's Houthis and Iraqi militias",
        "Gulf states, whose territory and energy sites have been attacked",
        "Mediators, mainly Qatar and Pakistan"
      ],
      keyPeople: [
        { name: "Donald Trump", role: "President of the United States", why: "Decides on new U.S. strikes and on the naval blockade of Iran's ports." },
        { name: "Benjamin Netanyahu", role: "Prime Minister of Israel (caretaker)", why: "Leads Israel's campaign against Iran until a new Israeli government is sworn in." },
        { name: "Mojtaba Khamenei", role: "Supreme Leader of Iran (since March 2026)", why: "Has final say over Iran's military and its terms for ending the war." },
        { name: "Abbas Araghchi", role: "Iran's Foreign Minister", why: "Speaks for Iran's conditions for reopening the strait and resuming talks." },
        { name: "Sheikh Mohammed bin Abdulrahman Al Thani", role: "Prime Minister and Foreign Minister of Qatar", why: "Leads Qatar's mediation, passing proposals between the U.S. and Iran." }
      ],
      timeline: [
        "March: Iran struck Israel, U.S. bases and Gulf states and blocked most shipping through the Strait of Hormuz.",
        "April: A ceasefire began April 8; talks failed and the U.S. began a naval blockade of Iran.",
        "June–July: A U.S.–Iran agreement briefly ended the war, then collapsed in July after attacks on ships.",
        "September–October: Houthi attacks widened the war, and attacks on Hormuz shipping hit a record in October.",
        "November–December: Qatar-led talks stalled; the U.S. kept its blockade while attacks on Hormuz shipping continued."
      ],
      now: [
        "On Dec 1, President Trump said \"we don't think we need an agreement any longer\" and that the blockade will continue. CIA Director John Ratcliffe said Trump is \"exercising strategic patience\" (CBS News).",
        "At the Doha Forum on Dec 5, Qatar's prime minister said mediation is \"facing a lot of challenges.\" Iran's Araghchi said \"at any moment things can go out of control\" (CBS News).",
        "A U.S. F-16 went down near Hormuz on Dec 4; the pilot was rescued. The U.S. military's early finding is that another U.S. aircraft mistakenly hit it; Iran first claimed it, then withdrew that (Al Jazeera; Stars and Stripes).",
        "In Congress, Sen. Tim Kaine and two other Democrats proposed barring Pentagon money for the war without congressional approval, attached to the government funding bill (Stars and Stripes)."
      ],
      watch: [
        "Dec 11: Congress faces a government funding deadline, which Democrats hope to use to limit war spending (Stars and Stripes).",
        "Israel's parliament is due to vote on Gadi Eisenkot's new government; no date has been set (Times of Israel).",
        "No new U.S.–Iran talks are scheduled; Qatar and Pakistan are trying to mediate (CBS News)."
      ],
      whyMarkets: "This war is the biggest driver of this year's oil swings. Gulf oil flows have recovered since October, but tanker attacks and threats to oil sites still move prices day to day (Reuters; CBS News).",
      sources: [
        { name: "Stars and Stripes, Dec 7, 2026 (Hormuz attacks, Congress)", url: "https://www.stripes.com/theaters/middle_east/2026-12-07/shutdown-funding-iran-hormuz-attacks-ships-f-16-23689659.html" },
        { name: "Al Jazeera, Dec 6, 2026 (F-16 likely downed by U.S. aircraft)", url: "https://aljazeera.com/news/2026/12/6/us-says-f-16-likely-downed-by-incorrect-targeting-near-iran" },
        { name: "CBS News live updates, Dec 5–6, 2026", url: "https://www.cbsnews.com/live-updates/iran-war-donald-trump-strait-of-hormuz-israel-strikes-doubles-down-demands/" },
        { name: "CBS News live updates, Dec 1–3, 2026", url: "https://www.cbsnews.com/live-updates/iran-war-trump-no-need-peace-deal-strait-of-hormuz-attacks-continue/" },
        { name: "Times of Israel, Dec 6, 2026 (Eisenkot forms government)", url: "https://www.timesofisrael.com/liveblog_entry/eisenkot-tells-herzog-he-has-formed-a-government-paving-way-for-netanyahus-ouster/" },
        { name: "Reuters via Investing.com, Dec 4, 2026 (oil prices)", url: "https://www.investing.com/news/commodities-news/oil-inches-up-after-more-than-2-drop-investors-eye-middle-east-disruptions-5065931" },
        { name: "Wikipedia: 2026 Iran war", url: "https://en.wikipedia.org/wiki/2026_Iran_war" }
      ]
    },
    {
      title: "Israel and Gaza",
      asOf: "Dec 7, 2026",
      background: "On Oct 7, 2023, Hamas-led militants attacked Israel, killing about 1,200 people and taking about 250 hostages, and Israel launched a military campaign in Gaza. A U.S.-backed ceasefire took effect in October 2025: all hostages were released and a \"Board of Peace\" was set up to oversee Gaza. Later steps, like Hamas disarming and a full Israeli pullout, have not happened.",
      who: [
        "Israel, where a new minority government awaits a parliament vote",
        "Hamas, the armed group that has governed Gaza",
        "The U.S.-created Board of Peace, which oversees the ceasefire plan",
        "Mediators including Egypt and Qatar",
        "UN agencies delivering aid, such as UNICEF and the World Food Programme"
      ],
      keyPeople: [
        { name: "Benjamin Netanyahu", role: "Prime Minister of Israel (caretaker) and Likud party leader", why: "Directs Israel's military actions in Gaza until a new government is sworn in." },
        { name: "Gadi Eisenkot", role: "Leader of the Yashar! party", why: "Formed a minority government on Dec 6 that needs a Knesset vote to take office." },
        { name: "Khalil al-Hayya", role: "Head of Hamas's political bureau", why: "Leads Hamas and its negotiators in talks on disarmament." },
        { name: "Donald Trump", role: "President of the United States and chair of the Board of Peace", why: "Leads the U.S.-backed peace plan and the board overseeing it." },
        { name: "Nickolay Mladenov", role: "High Representative for Gaza, Board of Peace", why: "Runs day-to-day talks on carrying out the plan's next phases." }
      ],
      now: [
        "On Nov 30, Mladenov told the UN Security Council that both Israel and Hamas are to blame for delays. Netanyahu said Israel made \"intensive efforts\" on aid and Hamas is violating its commitments (AP; UN).",
        "Israel signed an agreement with the Board of Peace allowing a first deployment of the International Stabilization Force. Mladenov told AP it could enter Gaza in 30 to 60 days (AP; UN).",
        "On disarmament, Hamas and other factions agreed in July to a road map to give up weapons; Israel's UN envoy says Hamas \"has not surrendered a single weapon\" (UN).",
        "Gaza's Health Ministry, which operates under Hamas, says 1,735 people have been killed since the October 2025 truce, as of Dec 2. The ministry does not separate civilians from fighters (Latin Times, citing Europa Press)."
      ],
      watch: [
        "Israel's Knesset is due to vote on Eisenkot's minority government, which expects outside support from Arab-led parties; no date has been set (Times of Israel).",
        "Within 30 to 60 days: the first stabilization troops could enter Gaza, according to Mladenov; Israel's foreign minister says Morocco and Uganda will send troops (AP)."
      ],
      whyMarkets: "On its own, this conflict moves global markets less than the Iran war because it doesn't directly affect oil supply. It matters to markets mainly through the risk of a wider regional war.",
      sources: [
        { name: "Times of Israel, Dec 6, 2026 (Eisenkot forms government)", url: "https://www.timesofisrael.com/liveblog_entry/eisenkot-tells-herzog-he-has-formed-a-government-paving-way-for-netanyahus-ouster/" },
        { name: "AP via KSAT, Dec 4, 2026 (force could enter Gaza)", url: "https://www.ksat.com/news/world/2026/12/04/international-force-could-enter-gaza-in-a-month-board-of-peace-head-tells-the-ap/" },
        { name: "Latin Times, Dec 3, 2026 (Gaza death toll)", url: "https://www.latintimes.com/gaza-death-toll-truce-israel-hamas-stalled-602146" },
        { name: "AP via Anchorage Daily News, Dec 1, 2026 (both sides blamed)", url: "https://www.adn.com/nation-world/2026/11/30/briefing-trump-and-the-un-board-of-peace-chief-says-both-hamas-and-israel-are-to-blame-for-ceasefire-delays/" },
        { name: "UN press release SC/16520, Nov 30, 2026 (Security Council)", url: "https://press.un.org/en/2026/sc16520.doc.htm" },
        { name: "UN News: Gaza", url: "https://news.un.org/en/tags/gaza" }
      ]
    }
  ],

  ai: [
    {
      title: "The AI spending boom",
      asOf: "Dec 7, 2026",
      background: "Since ChatGPT launched in late 2022, big tech companies have raced to build AI, spending enormous sums on chips and data centers. That has made a few companies, especially chipmaker Nvidia, some of the most valuable in the world, and a big part of the S&P 500.",
      who: [
        "Chipmakers that make AI hardware, like Nvidia, Broadcom and AMD",
        "\"Hyperscalers\": cloud giants building data centers, like Microsoft, Amazon, Alphabet and Meta",
        "\"Neoclouds\": newer companies that rent out AI computing, like CoreWeave and Nebius",
        "AI labs that build the models, like OpenAI, Anthropic and Google DeepMind",
        "Power companies, since data centers use huge amounts of electricity"
      ],
      keyPeople: [
        { name: "Jensen Huang", role: "Founder, President and CEO of Nvidia (reinstated Nov 23)", why: "Runs the biggest AI-chip maker; under congressional scrutiny over chips reaching China." },
        { name: "Colette Kress", role: "CFO of Nvidia (interim CEO Nov 12–23)", why: "Oversees Nvidia's finances, including its delayed quarterly report." },
        { name: "Dario Amodei", role: "CEO of Anthropic", why: "Leads the AI lab whose shares began trading on the Nasdaq on Nov 19." },
        { name: "Sam Altman", role: "CEO of OpenAI", why: "Leads one of the biggest buyers of AI computing power." },
        { name: "Kevin Warsh", role: "Chair of the Federal Reserve", why: "Leads the Fed, whose rates affect the cost of borrowing to build data centers." }
      ],
      now: [
        "On Nov 23, Nvidia's board unanimously reinstated Jensen Huang as CEO, saying it had input from the U.S. government and is \"confident\" he poses no national security risk (Nvidia SEC filing).",
        "Huang faced Congress: a 12-hour closed-door House interview on Dec 1 and a public Senate Banking hearing on Dec 3 about how Nvidia chips reached China. House chairs said he showed \"willful blindness\" (CBS News).",
        "On Dec 4, Nvidia said its quarterly report will be late after a board review found \"material weaknesses\" (serious gaps) in its financial controls. It says past results have no material errors; shares were down about 7% in Monday trading (Yahoo Finance).",
        "Bloomberg Intelligence cut its forecast for neocloud data center spending in 2027–2030 by about 40%, to $754.8 billion, citing financing, permitting and construction problems. It also lowered Microsoft's by 11% (Bloomberg)."
      ],
      watch: [
        "Dec 8–9: the Fed's next interest-rate meeting (Federal Reserve calendar).",
        "Dec 9: Nvidia's extended deadline to file its delayed quarterly report (Yahoo Finance).",
        "House chairs Mast and Moolenaar urged Congress to pass chip export-control legislation before year-end; no vote is scheduled (CBS News)."
      ],
      whyMarkets: "A handful of AI-linked companies make up a large part of the S&P 500, so AI news can move a client's whole index fund, not just tech stocks. Rates matter too: higher interest rates make data centers costlier to fund, so the Fed's Dec 8–9 meeting matters for AI spending.",
      sources: [
        { name: "Bloomberg via Yahoo Finance, Dec 7, 2026 (neocloud spending cut)", url: "https://finance.yahoo.com/technology/ai/articles/ai-computing-neoclouds-set-spend-050400364.html" },
        { name: "Yahoo Finance, Dec 7, 2026 (Nvidia delays quarterly report)", url: "https://finance.yahoo.com/markets/stocks/articles/nvidia-sinks-7-delayed-10-143400075.html" },
        { name: "CBS News, Dec 5, 2026 (Huang House transcript)", url: "https://www.cbsnews.com/news/jensen-huang-transcript-release/" },
        { name: "Nvidia SEC filing, Nov 23, 2026 (Huang reinstated)", url: "https://www.sec.gov/Archives/edgar/data/0001045810/000104581026000090/nov23pressrelease.htm" },
        { name: "Nvidia: CEO transition, Nov 12, 2026", url: "https://nvidianews.nvidia.com/news/nvidia-announces-ceo-transition" },
        { name: "Federal Reserve: FOMC meeting calendar", url: "https://www.federalreserve.gov/monetarypolicy/fomccalendars.htm" }
      ]
    }
  ]
};
