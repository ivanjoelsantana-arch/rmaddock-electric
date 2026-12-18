// site.config.mjs: RMaddock Electric (Morden, MB)
// Scene: a Southern Manitoba homeowner at 9pm in January, breaker just tripped, scrolling by
// phone light, wanting someone who will actually answer. Nocturnal charcoal, one glowing green,
// lifted from RME's own lit MORDEN sign ("When the sun goes down, our work shines").
// Every review below is a real Google review of RMaddock Electric (pulled 2026-12-08), excerpted verbatim.

export default {
  slug: 'rmaddock',
  template: 'electric',            // custom long-form sales template on the CCC engine
  style: 'custom',
  wm: 'RMaddock Electric',
  concept: 'Electrician in Morden & Winkler, MB',

  // ---- business facts (from rmaddockelectric.ca, Google Business Profile, Instagram) ----
  biz: {
    name: 'RMaddock Electric',
    owner: 'Reilly Maddock',
    phone: '204-362-7285',
    tel: '+12043627285',
    email: 'rmaddockelectric@gmail.com',
    street: '25 Brookside Way',
    city: 'Morden', region: 'MB', postal: 'R6M 0B6',
    hours: 'Mon to Fri, 8 a.m. to 5 p.m.',
    emergency: 'Emergency on-call service available',
    rating: '5.0', reviews: 69,
    googleUrl: 'https://maps.google.com/?cid=8738800106101152843',
    instagram: 'https://www.instagram.com/rmaddockelectric/',
    facebook: 'https://www.facebook.com/people/RMaddock-Electric/61550959035387/',
    url: 'https://rmaddockelectric.ca/',
  },

  // ---- design (OKLCH; never #000/#fff; one committed accent = brand green, lit) ----
  font: 'Archivo:wdth,wght@62..125,100..900&family=Instrument+Serif:ital@0;1&family=Roboto:wght@400;500',
  bg: 'oklch(0.165 0.012 150)',
  bg2: 'oklch(0.205 0.014 150)',
  ink: 'oklch(0.955 0.012 140)',
  muted: 'oklch(0.74 0.018 145)',
  dim: 'oklch(0.58 0.02 145)',
  accent: 'oklch(0.79 0.175 142)',      // the sign, lit
  brand: 'oklch(0.52 0.11 138)',        // #477837, the van green

  // ---- SEO ----
  title: 'Electrician in Morden & Winkler, MB | RMaddock Electric',
  description: 'Rated 5.0 by 69 neighbours on Google. RMaddock Electric answers, shows up on time, quotes before starting and cleans up after. Panel upgrades, EV chargers, heat pumps, renos and emergency calls across Southern Manitoba.',

  // ---- HERO ----
  hero: {
    eye: 'Morden · Winkler · Southern Manitoba',
    h1: 'The electrician who <em>actually</em> shows up.',
    sub: 'Answers when you call. Arrives when he says. Explains it so it makes sense, quotes it before he starts, and leaves your place cleaner than he found it. <b>Just ask the 69 neighbours who rated RMaddock Electric 5.0 on Google.</b>',
    cta: 'Get my free quote',
    capK: 'Our work, after dark',
    capH: 'When the sun goes down, <em>our work shines.</em>',
    capP: 'RME lighting project at the MORDEN sign, 2026.',
  },

  // ---- PROBLEM (agitate) ----
  problem: {
    k: 'Sound familiar?',
    h: 'Hiring an electrician <em>shouldn’t</em> feel like rolling the dice.',
    story: 'You call three electricians. The first never calls back. The second can fit you in sometime next month. The third shows up two hours late, mutters something about your whole panel, hands you a number that makes your stomach drop, and leaves drywall dust on the floor. And after all that, you still aren’t sure the job was done right.',
    turn: 'We built RMaddock Electric to be the <em>exact opposite.</em>',
    signsK: 'Don’t wait on these',
    signsH: 'Call before it gets worse if you notice:',
    signs: [
      'Breakers that trip when the space heater and the kettle run together',
      'Lights that flicker or dim when something kicks on',
      'Outlets or switch plates that feel warm, buzz or spark',
      'A burning or hot-plastic smell with no obvious source',
      'An old 60, 70 or 100 amp panel, or a fuse box',
      'Outlets, or half the house, that just stopped working',
    ],
  },

  // ---- MEET REILLY ----
  reilly: {
    k: 'Meet your electrician',
    h: 'Local owner. Local number. <em>Local reputation</em> on the line.',
    p1: 'Reilly Maddock spent 17 years wiring homes and businesses across the Pembina Valley before opening RMaddock Electric in September 2023. The goal was never to be the biggest outfit in Southern Manitoba. It was to be the one you never have to worry about.',
    p2: 'When you call RME you don’t get a call centre, a dispatcher or a voicemail maze. <b>You get Reilly.</b> The guy whose name is on the van, whose family lives down the road, and whose reputation rides on every single job. So your job gets done like it’s his own house.',
    quote: 'Our goal is to provide the highest quality electrical service, ensuring safety and peace of mind for you and yours.',
    sign: 'Reilly Maddock, owner',
    facts: ['20 years in the trade', 'Locally owned since 2023', 'Proud supporter of the Pembina Valley Humane Society'],
    cap1: 'Reilly, the R in RME.',
    cap2: 'Big sites. Small jobs. Same standard.',
  },

  band: { k: 'Morden’s own', h: 'Look for the <em>green van.</em>', p: 'Based in Morden. Serving Winkler and communities across Southern Manitoba.' },

  // ---- YOUR BIGGEST WORRIES (six objections in homeowners' own forum language, each answered by two real Google reviews) ----
  // Google profile line, review age and highlighted phrase for the Google cards in the six promises (pulled from the listing on gPulled)
  gPulled: '2026-12-08',
  gmeta: {
    'Kerry P.': ['Local Guide · 19 reviews', '6 months ago', 'responded within 20 minutes'],
    'Kyle B.': ['1 review', '5 months ago', 'Squeezed me into their schedule within a day'],
    'Coral P.': ['9 reviews', '3 months ago', 'actually came when they said they would'],
    'Brad S.': ['2 reviews', '8 months ago', 'Showed up as scheduled'],
    'Kathy H.': ['1 review', 'a month ago', 'talked to me about the issues in my house'],
    'Emil H.': ['3 reviews · 2 photos', '10 months ago', 'He explains things very thoroughly'],
    'Donna A.': ['1 review', '2 years ago', 'the price was right'],
    'Mel H.': ['3 reviews', '8 months ago', 'great estimate & billing communication methods'],
    'Lloyd B.': ['2 reviews', '8 months ago', 'next to no evidence that he had been there'],
    'Melissa R.': ['4 reviews', '2 years ago', 'always cleans up after himself'],
    'Darryl C.': ['2 reviews', 'a week ago', 'in and out in less than 10 minutes'],
    'Leah C.': ['2 reviews', '2 years ago', 'always willing to give advice'],
    // FAQ proofs
    'Michelle F.': ['', '', 'a very fair evaluation'],
    'Legion Houses 1&2': ['', '', 'discusses any issues he finds'],
    'Ken D.': ['', '', 'on a Sunday afternoon and he came out'],
    'Judy R.': ['', '', 'up and going within an hour and half'],
    'S. M.': ['', '', 'I would trust him over and over again'],
    'Parviz S.': ['', '', 'high level of professionalism'],
    'Carey W.': ['', '', 'Highlighting available incentives and rebates'],
    'Coral P., Pure Joy Naturals': ['', '', 'didn’t bother our daily work schedule'],
    'Randy L.': ['', '', 'both at our home and at our business'],
  },
  standard: {
    k: 'The RME Standard',
    h: 'Your biggest worries about hiring a contractor. <em>Answered by people who had them.</em>',
    items: [
      { h: 'Will you actually call me back, or am I going to have to chase you?', p: 'You won’t have to chase anyone. No phone tag and no week-long wait for a callback. When it’s urgent, we move.', proofs: [{ q: 'I called Reilly and he and his apprentice responded within 20 minutes.', by: 'Kerry P.' }, { q: 'Squeezed me into their schedule within a day. Showed up and found the problem right away! Fast, friendly and efficient. Great work!', by: 'Kyle B.' }] },
      { h: 'Are you actually going to show up, or did I take the morning off for nothing?', p: 'We’ll be there. You booked the morning off, and we respect that. On time, or you hear from us before you have to wonder.', proofs: [{ q: 'The contractor actually came when they said they would, did the work in 1 day and they were wonderful.', by: 'Coral P.' }, { q: 'Showed up as scheduled and got the work done quickly. Great communication as well.', by: 'Brad S.' }] },
      { h: 'Will you explain what’s wrong, or just bury me in jargon?', p: 'We’ll explain it. No jargon and no talking down. We show you what we found, walk you through your options in a straightforward way, and you make the call.', proofs: [{ q: 'You were very prompt and I liked that you talked to me about the issues in my house and how you were going to fix them.', by: 'Kathy H.' }, { q: 'He explains things very thoroughly and any questions I had or changes were answered and dealt with extremely promptly.', by: 'Emil H.' }] },
      { h: 'Are you going to throw out a crazy-high quote and see if it sticks?', p: 'No games. You see a fair number before the work starts, and the price we agree on is the price you pay.', proofs: [{ q: 'It was a pleasure dealing with you Reilly. You arrived when you said you would, fixed the problem and the price was right.', by: 'Donna A.' }, { q: 'Clear concise communication, on time quick service, great work, best interest of customer, very knowledgeable, great estimate & billing communication methods.', by: 'Mel H.' }] },
      { h: 'Am I going to be cleaning up dust and wire scraps after you leave?', p: 'No. Floors protected, every scrap picked up, dust vacuumed. You should barely know we were there.', proofs: [{ q: 'Maddock is knowledgeable on his profession, work was completed in a timely manner leaving the premises clean with next to no evidence that he had been there.', by: 'Lloyd B.' }, { q: 'Very professional and helpful. Knowledgeable and friendly always cleans up after himself!', by: 'Melissa R.' }] },
      { h: 'It’s only a small job. Will you even bother quoting it?', p: 'Yes. Plenty of electricians won’t bother with a two-outlet job. We will, and we’ll answer every question you’ve got along the way.', proofs: [{ q: 'Helped me out with two outdoor receptacles. Was in and out in less than 10 minutes. Would definitely call again and recommend.', by: 'Darryl C.' }, { q: 'Reilly was a great contractor to work with - always willing to give advice and work around our busy schedule. Definitely dependable and trustworthy!', by: 'Leah C.' }] },
    ],
  },

  // ---- SERVICES ----
  services: {
    k: 'What we do',
    h: 'Homes, shops and everything <em>in between.</em>',
    items: [
      { n: 'Panel & service upgrades', p: 'Stuck on 60, 70 or 100 amps? We’ll tell you honestly whether you need 200, and do it right if you do.', tag: '100 to 200 amp', img: 'work-meter' },
      { n: 'EV charger installation', p: 'Level 2 home charging, sized to your panel and wired safely, so you wake up to a full battery.', tag: 'Home charging', img: 'ev-charger' },
      { n: 'Heat pumps, A/C & heaters', p: 'Clean, code-ready wiring for heat pumps, air conditioners and garage heaters. We’ll flag rebates where they apply.', tag: 'Comfort & savings', img: 'heat-pump' },
      { n: 'Generator hookups & surge protection', p: 'Keep the lights on through a prairie storm, and protect your electronics from the next surge.', tag: 'Storm-ready' },
      { n: 'Renovations & new builds', p: 'Kitchens, basements, islands and brand-new homes. Planned with you, roughed in right, finished clean.', tag: 'Reno to rebuild', img: 'work-roughin' },
      { n: 'Lighting, inside & out', p: 'Pot lights, fixtures, ceiling fans, yard and feature lighting. Yes, even a town sign.', tag: 'Lighting', img: 'work-sign' },
      { n: 'Troubleshooting & repairs', p: 'Tripping breakers, dead outlets, half the house out. We find the real problem instead of guessing.', tag: 'Fast diagnosis', img: 'work-controls' },
      { n: 'Commercial & rental properties', p: 'Offices, shops, restaurants and multi-unit buildings, scheduled around your business and your tenants.', tag: 'Business', img: 'work-shop' },
    ],
  },

  // ---- RECENT WORK (Reilly's own job photos; w: landscape) ----
  work: {
    k: 'Recent work',
    h: 'Real jobs. <em>Real photos.</em>',
    p: 'No stock photos here. Every picture is RME work, from house rough-ins and service upgrades to a full commercial shop.',
    items: [
      { img: 'work-shop', w: 1, t: 'Commercial', h: 'LED lighting for a new shop', alt: 'An electrician on a lift wiring LED lights in a large new steel shop' },
      { img: 'work-meter', t: 'Service upgrade', h: 'New meter base, wired clean', alt: 'Inside a new meter base with neatly run red, black and white service conductors' },
      { img: 'work-roughin', t: 'Residential', h: 'House rough-in, done right', alt: 'Electrical wire run neatly through the wood framing of a house during rough-in' },
      { img: 'work-sign', w: 1, t: 'Lighting', h: 'The MORDEN sign, in full colour', alt: 'The MORDEN sign and mosasaur sculpture lit in rainbow colours at dusk' },
      { img: 'work-controls', t: 'Commercial', h: 'Control panel, wired neat', alt: 'A commercial control panel with neatly organised wiring and terminal blocks' },
      { img: 'work-newbuild', t: 'New build', h: 'New build, from the ground up', alt: 'A new building framed and sheathed, with temporary power set up on site' },
      { img: 'work-trench', t: 'Underground', h: 'Underground feed, trenched and laid', alt: 'A long open trench with red underground electrical cable laid along the bottom' },
      { img: 'work-office', t: 'Commercial', h: 'Office fit-out, wired and finished', alt: 'A newly finished office hallway with ceiling lights and fresh drywall' },
    ],
  },

  // ---- REVIEWS (real Google reviews, verbatim excerpts) ----
  reviewsHead: { k: 'Don’t take our word for it', h: 'Rated <em>5.0</em> by 69 neighbours on Google.' },
  reviews: [
    { by: 'Kerry P.', t: 'Emergency call', q: 'I am on dialysis and while I was doing a treatment, the breaker attached to my equipment tripped. I called Reilly and he and his apprentice responded within 20 minutes.' },
    { by: 'Coral P.', t: 'Pure Joy Naturals, Morden', q: 'The contractor actually came when they said they would, did the work in 1 day and they were wonderful. Pricing was definitely fair and was money well spent.' },
    { by: 'Gerry C.', t: '200 amp panel upgrade', q: 'Very reliable, guys were here on time, they did awesome job, found problem with bathroom fan/kitchen fan and fixed it, upgraded power to a new 200amp panel. Fair price for the work.' },
    { by: 'Dwayne B.', t: 'Panel upgrade & generator hookup', q: 'I had my panel upgraded from 100amp to 200amp. Rewired a dual oven setup and installed a Generator hook up to main meter. All was done fast and perfect!! They even vaccumed after!' },
    { by: 'Michelle F.', t: 'Pre-purchase assessment', q: 'He gave a very fair evaluation of the overall electrical state of the property and costs to bring the house to 200 amp. He was timely in his communication and provided a very detailed work proposal.' },
    { by: 'Ken D.', t: 'Sunday call-out', q: 'The power went off in half of my home on a Sunday afternoon and he came out to take a look at it. He was very knowledgeable, didn’t rush to any conclusions and was able to figure out what the issue was.' },
    { by: 'Judy R.', t: 'Storm emergency', q: 'During a storm, we needed an electrician to work in conjunction with hydro for a shop in danger of freezing. Reilly and hydro had us up and going within an hour and half.' },
    { by: 'Emil H.', t: 'New home wiring', q: 'Riley is amazing to deal with from the beginning to end of our brand new home wiring project. He explains things very thoroughly and any questions I had or changes were answered and dealt with extremely promptly.' },
    { by: 'Kathy H.', t: 'Home repairs', q: 'You were very prompt and I liked that you talked to me about the issues in my house and how you were going to fix them. I would definitely hire you again!' },
    { by: 'D. Stoesz', t: 'EV charger', q: 'Reilly installed our RAV4 charging plug and associated wiring. Punctual and efficient! Would definitely recommend him.' },
    { by: 'S. M.', t: 'New home', q: 'Reilly was amazing to work with. He went over and above to help us finish our home in a timely manner. His communication is 10/10. His knowledge is 10/10.' },
    { by: 'Mel H.', t: 'Electrical work', q: 'Clear concise communication, on time quick service, great work, best interest of customer, very knowledgeable, great estimate & billing communication methods.' },
    { by: 'Lloyd B.', t: 'Renovation', q: 'Maddock is knowledgeable on his profession, work was completed in a timely manner leaving the premises clean with next to no evidence that he had been there.' },
    { by: 'Breahn L.', t: 'Kitchen island', q: 'He noticed that it wasn’t roughed in for the electrical and dishwasher. Even though it was more than we asked him to do initially, he made the time and got it done for us promptly.' },
    { by: 'Parviz S.', t: 'Smoke & CO detectors', q: 'I contacted Reilly on short notice during the holiday period, and he was able to accommodate our request promptly. The work was completed efficiently and to a high standard.' },
    { by: 'Kyle B.', t: 'Troubleshooting', q: 'Squeezed me into their schedule within a day. Showed up and found the problem right away! Fast, friendly and efficient. Great work!' },
    { by: 'Kevin O.', t: 'Heat pump', q: 'These guys did a real clean install on my heat pump good guy to deal with was very quick with his service. Would recommend to anyone!' },
    { by: 'Mason B.', t: 'Garage heater', q: 'RME did a great job of installing a heater In my garage. They were here quickly and charged a very fair price. RME is now my go to electrician! 10/10 service!' },
    { by: 'Legion Houses 1&2', t: 'Rental building', q: 'Punctual, communicates well and discusses any issues he finds to solve them with you before he works on the issue. Friendly with the tenants in our building. Clean up the work space.' },
    { by: 'Darryl C.', t: 'Outdoor outlets', q: 'Helped me out with two outdoor receptacles. Was in and out in less than 10 minutes. Would definitely call again and recommend.' },
    { by: 'Carey W.', t: 'Upgrades & rebates', q: 'Quality work at a great price. Highlighting available incentives and rebates to maximize value.' },
    { by: 'Jessica W.', t: 'Business breaker', q: 'Quick to respond and very efficient! Reilly was able to help us out short notice when we needed a breaker replaced to continue our day to day operations, he is now our go to for anything electrical!' },
    { by: 'Krista G.', t: 'Office lighting', q: 'He was very professional and respectful of our work area. He was on time to start the job and when he was finished he cleaned up any mess he made.' },
    { by: 'Leah C.', t: 'Home project', q: 'Reilly was a great contractor to work with, always willing to give advice and work around our busy schedule. Definitely dependable and trustworthy!' },
  ],

  // ---- OBJECTIONS (FAQ), each answered with proof ----
  faqHead: { k: 'Still deciding?', h: 'The questions people ask <em>before</em> they call.' },
  faq: [
    { q: 'Do I really need a 200 amp panel, or are you just trying to upsell me?', a: 'If your panel is fine, we’ll tell you it’s fine. If it isn’t, we’ll show you why in a straightforward way, give you options, and let you decide. Buying a house? We’ll give you an honest read before you sign.', proofs: [{ q: 'He gave a very fair evaluation of the overall electrical state of the property.', by: 'Michelle F.' }, { q: 'Punctual, communicates well and discusses any issues he finds to solve them with you before he works on the issue.', by: 'Legion Houses 1&2' }] },
    { q: 'The power’s out on a Sunday night. Is anyone even going to pick up?', a: 'Yes. Emergency on-call service is available. Half the house dark on a Sunday, a breaker tripping on medical equipment, a shop about to freeze in a storm: we’ve answered all three.', proofs: [{ q: 'The power went off in half of my home on a Sunday afternoon and he came out to take a look at it.', by: 'Ken D.' }, { q: 'Reilly and hydro had us up and going within an hour and half.', by: 'Judy R.' }] },
    { q: 'How do I know you’re not just some Joe Blow? Are you licensed, insured, and will you pull the permit?', a: 'Fair question. RMaddock Electric is a licensed, insured electrical contractor with 20 years in the trade, and we look after the permit and inspection whenever your job needs one. You never have to wonder if it was done to code.', proofs: [{ q: 'I would trust him over and over again for anything electrical. His communication is 10/10. His knowledge is 10/10.', by: 'S. M.' }, { q: 'Reilly demonstrated a high level of professionalism, technical expertise, and attention to detail. The work was completed efficiently and to a high standard.', by: 'Parviz S.' }] },
    { q: 'Are there any rebates I can get to bring the cost down?', a: 'Where incentives exist, for things like heat pumps and efficiency upgrades, we’ll point them out up front so more of your money stays in your pocket.', proofs: [{ q: 'Quality work at a great price. Highlighting available incentives and rebates to maximize value.', by: 'Carey W.' }] },
    { q: 'I run a business. Can you work around my hours so I don’t have to close?', a: 'Yes. Offices, shops, restaurants and rental buildings, scheduled around your hours so you never have to close the doors.', proofs: [{ q: 'Their work was wonderful and didn’t bother our daily work schedule.', by: 'Coral P., Pure Joy Naturals' }, { q: 'We have had the pleasure of having Reilly do several projects for us, both at our home and at our business. He is always prompt, detailed and very professional with his service!', by: 'Randy L.' }] },
  ],

  // ---- PROCESS ----
  process: {
    k: 'How it works',
    h: 'Three steps to <em>sorted.</em>',
    steps: [
      { h: 'Call, text or message', p: 'Tell us what’s going on. A photo or two helps. You’ll talk to Reilly, not a switchboard.' },
      { h: 'We take a look', p: 'A plain-English explanation and a clear price before anything starts. No pressure, ever.' },
      { h: 'Done right, cleaned up, followed up', p: 'Work finished to code, mess gone, and we check back to make sure everything’s still running right.' },
    ],
  },

  // ---- OFFER / CTA ----
  offer: {
    k: 'Your next step',
    h: 'Get a straight answer and a <em>fair price.</em> Fast.',
    p: 'Call, text or send the form. Tell us what’s happening. We’ll get back to you quickly, come take a look, and give you a clear price before any work starts. <b>No pressure, no obligation, no surprise bill.</b>',
    winter: 'Prairie winter tip: if your breakers trip when the block heater and a space heater run together, don’t wait for the coldest night of the year to find out why.',
  },

  foot: { credit: 'Valley Digital Co.', creditUrl: 'https://www.valleydigital.co/', line: 'Powering the Pembina Valley, <em>one job done right</em> at a time.' },
};
