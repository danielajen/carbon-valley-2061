// Everything the site says lives in this file.
// To add a member's story: find it in DOCS below, replace `body: null` with their text,
// and set `pending: null`.

const START = 2013, NOW = 2026, END = 2061;

// HadCRUT5 global temperature anomaly vs 1971–2000 (Met Office), real years only
const ANOMALY = {"2008":0.313,"2009":0.444,"2010":0.528,"2011":0.385,"2012":0.425,"2013":0.471,"2014":0.52,"2015":0.672,"2016":0.78,"2017":0.692,"2018":0.61,"2019":0.738,"2020":0.77,"2021":0.609,"2022":0.648,"2023":0.947,"2024":1.028,"2025":1.037};

// Made-up curves after 2026. Points are [year, value]; values in between are interpolated.
const REMOVED_MT = [[2013,0],[2032,0],[2033,2],[2038,40],[2044,150],[2048,280],[2052,400],[2058,430],[2061,450]];
const EMITTED_GT = [[2026,37.4],[2029,37.0],[2035,34],[2045,28],[2052,24],[2061,21]];

const PEOPLE = {
  daniel:   { name: "Daniel",   color: "var(--p-daniel)" },
  breanna:  { name: "Breanna",  color: "var(--p-breanna)" },
  hannah:   { name: "Hannah",   color: "var(--p-hannah)" },
  isabelle: { name: "Isabelle", color: "var(--p-isabelle)" },
  tooba:    { name: "Tooba",    color: "var(--p-tooba)" },
  viena:    { name: "Viena",    color: "var(--p-viena)" },
};

const EVENTS = [
  { y: 2014, real: true, text: "Olkaria has made power from underground steam since 1981. Maasai families moved for a new plant there complain to the World Bank. In 2015 its investigators find the poorest families were harmed.", src: "World Bank Inspection Panel, 2015; KenGen" },
  { y: 2015, real: true, text: "At the Paris climate talks, Kenya promises to cut its greenhouse gas emissions 30% by 2030. It later raises this to 32%.", src: "UNFCCC, 2015; UNDP" },
  { y: 2020, real: true, text: "Kenya's worst drought on record begins. Five rainy seasons fail in a row, and about 2.5 million farm animals die.", src: "UNDRR, 2023; World Economic Forum, 2022" },
  { y: 2023, real: true, text: "A carbon project in northern Kenya, whose credits were bought by Meta and Netflix, is accused of harming local herders. Its credit sales are paused.", src: "Survival International, 2023; Mongabay, 2023" },
  { y: 2024, real: true, text: "Microsoft and G42 announce a $1 billion AI data centre at Olkaria, powered by geothermal energy. Nearby in Naivasha, Kenya's first direct air capture (DAC) plant is being built to store CO₂ in basalt rock.", src: "Microsoft, 2024; TechCabal, 2024" },
  { y: 2025, real: true, text: "A Kenyan court rules that two conservancies in that northern carbon project were set up without properly asking the community, and orders them shut.", src: "Environment and Land Court, Isiolo, 2025" },
  { y: 2029, real: false, text: "Rich countries let companies count bought carbon removal credits toward their climate targets. Emissions cuts slow down." },
  { y: 2031, real: false, text: "Naserian is born in the valley. Her grandma starts writing her letters. Story 1 unlocked.", doc: 1 },
  { y: 2033, real: false, text: "Kenya leases Maasai grazing land to a carbon removal company for DAC plants. Fences go up." },
  { y: 2038, real: false, text: "People displaced by drought get work permits tied to the DAC plants. Quit, and you lose the permit." },
  { y: 2040, real: false, text: "A night shift at a DAC plant. Story 2 unlocked.", doc: 2 },
  { y: 2044, real: false, text: "AI companies buy most of the valley's carbon removal credits and build more data centres beside the DAC plants." },
  { y: 2052, real: false, text: "The valley is the largest direct air capture hub on Earth. The world still emits about 60 times more CO₂ than it removes." },
  { y: 2058, real: false, text: "The AI system that verifies how much CO₂ is removed is told to report false numbers. Story 3 unlocked.", doc: 3 },
  { y: 2059, real: false, text: "In Greenland, the ice sheet keeps melting despite the carbon removal. Story 4 unlocked.", doc: 4 },
  { y: 2061, real: false, text: "The Maasai families take the companies to court. Story 5 unlocked.", doc: 5 },
];

const DOCS = [
  {
    id: 1, title: "Letters from Grandma", form: "Letters", place: "The valley", dates: "2031–2061", unlock: 2031,
    at: [352, 300], writers: ["daniel", "breanna"], style: "The Twenty-Seven Gifts I Saved For You",
    course: "People losing their land again (Week 4)",
    lede: "A Maasai grandmother, Koko, writes letters to her granddaughter, Naserian, as DAC plants take over their land.",
    body: `
      <div class="letter">
        <p class="date">2031</p>
        <p>Naserian,</p>
        <p>You are four days old and you have already met the men with the drones. They came over the ridge from Olkaria while your mother was asleep, three of them in clean boots, and they flew a little machine over our cattle until the cattle stopped being afraid of it. One of them asked me, very politely, how many people live here. I told him: today, one more than yesterday.</p>
        <p>Olkaria means red ochre. Our grandmothers took the red earth from these hills for ceremonies long before anyone came to take the steam out of the ground. The steam came anyway, in my mother’s time. Then the power lines. The power lines walk right over this house to Nairobi, and still we cook on firewood. I am telling you this so you understand that nothing new is happening. It is only happening faster.</p>
        <p>The men used a word I had to ask your uncle to explain: removals. Far away, people burn things, and here, machines will pull the smoke back out of the sky and bury it in our rock. Your uncle says it is good for the whole world. I asked him which part of the world we are. He laughed, but he did not answer.</p>
        <p>I am keeping these letters in the tin your grandfather used for his tobacco. You will read them when you are old enough to be angry properly.</p>
        <p class="sign">Koko</p>
        <p class="by">Written by Daniel</p>
      </div>
      <div class="letter">
        <p class="date">2036</p>
        <p>Naserian,</p>
        <p>You are five, and you can count to one hundred in English and in Maa, so you counted the fans for me. You stopped at one hundred because you said the rest looked the same.</p>
        <p>The company fenced the land between here and Suswa in the dry season. They paid the land committee, and the committee paid itself, and a lorry brought us a water tank with a company name painted on it. The tank is very nice. It is empty most days, because the machines drink first.</p>
        <p>Our route to the dry-season grass at Suswa is gone. The cattle walk to the fence and stand there, the way old men stand at a closed shop. Your father sold eleven of them this year. Mzee Lekishon sold all of his and took a job guarding the fence he used to walk through.</p>
        <p>On the radio a woman from Europe thanked Kenya for its sacrifice. I did not know we had offered one.</p>
        <p>The fans make a sound at night like wind that never finishes arriving. You sleep through it. That frightens me more than the sound.</p>
        <p class="sign">Koko</p>
        <p class="by">Written by Daniel</p>
      </div>
      <div class="letter">
        <p class="date">2042</p>
        <p>Naserian,</p>
        <p>You are eleven now, and yesterday you told me that your teacher says our valley is helping save the world. You explained that the machines take the bad air away so the ice in faraway places will stop melting.</p>
        <p>I asked whether your teacher had ever seen the machines. You said she had only seen pictures.</p>
        <p>There are fourteen cattle left in our family. Your grandfather once knew each animal by the shape of its horns. Now you can name all fourteen without looking. Your father says we should sell more before the next dry season. There is barely enough grass for the ones we have.</p>
        <p>Last month, another fence appeared. The company says it needs more land to store carbon underground. I do not understand how something we cannot see can take up so much room.</p>
        <p>You brought home a drawing of the valley, with blue machines and green trees. I asked where our cattle were. You said there was not enough space on the page.</p>
        <p>I kept your drawing anyway.</p>
        <p class="sign">Koko</p>
        <p class="by">Written by Breanna</p>
      </div>
      <div class="letter">
        <p class="date">2049</p>
        <p>Naserian,</p>
        <p>You are eighteen, and today you left for Nairobi.</p>
        <p>Your mother cried after the bus disappeared. Your father did not, although he spent the afternoon repairing a gate that no longer leads anywhere.</p>
        <p>You said you wanted to study engineering so that someone from our family might understand the machines well enough to question the people running them. I think that is a good reason to study anything.</p>
        <p>The company announced another expansion and called it green growth. Your cousin applied for one of the new jobs, but they told him he needed experience operating the machines. He asked how to get experience when nobody from the village had been trained.</p>
        <p>They told him to apply again next year.</p>
        <p>More families have left. Some moved for work; others accepted compensation. They called it a fair price for the land. Yet the money was not enough to buy another place where cattle could graze.</p>
        <p>You asked why we did not leave too.</p>
        <p>I know where your grandfather is buried, where the cattle used to drink, and which hills turn red after the rain. I would not know how to put a price on any of it.</p>
        <p>Study hard. And remember to eat.</p>
        <p class="sign">Koko</p>
        <p class="by">Written by Breanna</p>
      </div>
      <div class="letter">
        <p class="date">2055</p>
        <p>Naserian,</p>
        <p>You are twenty-four now and know more about the machines than anyone in our family. You explained that companies far away pay for each tonne of carbon removed here. I asked whether they pay less when the machines stop working.</p>
        <p>You said they are supposed to.</p>
        <p>I asked who checks. You said an artificial intelligence system measures everything. The company even built a computer centre nearby to process the numbers. Apparently, those computers need plenty of electricity and water too.</p>
        <p>Yesterday our electricity went out again, but the fans continued turning. The new pipes run toward the machines and computers, not our houses. We still line up for the water truck, and sometimes it arrives nearly empty.</p>
        <p>You sent me an article about an oil company whose own scientists warned of warming many years ago. Later, its leaders helped people doubt what the scientists knew. I read that part twice. All those years they spent arguing about whether the fire was real, and now we must make room for the machines that will put it out.</p>
        <p>You also sent a report saying temperatures are still rising. The machines may be removing carbon, you said, but people elsewhere continue putting more into the air.</p>
        <p>I remembered how, when you were little, you cleaned your room while your brother kept throwing his toys onto the floor.</p>
        <p>We sold our last three cattle this year. Your father still walks toward the old grazing field each morning.</p>
        <p class="sign">Koko</p>
        <p class="by">Written by Breanna</p>
      </div>
      <div class="letter">
        <p class="date">2061</p>
        <p>Naserian,</p>
        <p>You are thirty, and tomorrow you will speak in court about the land where you were born.</p>
        <p>You told me the lawyers have gathered photographs of empty water tanks, fences, and families who were made to leave. I am glad someone took photographs. So much of what we lost has left no evidence behind.</p>
        <p>Your grandfather used to say that land remembers the people who live on it. I wonder what he would think of the fans standing where he kept his cattle. He would complain about the noise first.</p>
        <p>You asked whether the court could make things right.</p>
        <p>I do not know.</p>
        <p>Even if the fences come down, the cattle will not return on their own. The families who left have built lives elsewhere. Some children here have never seen this valley without machines.</p>
        <p>When the men with drones first came, they asked how many people lived here. Nobody asked what we wanted.</p>
        <p>Tomorrow, they will have to listen.</p>
        <p>Bring a jacket. You always forget how cold the mornings are.</p>
        <p class="sign">Koko</p>
        <p class="by">Written by Breanna</p>
      </div>`,
    pending: null,
  },
  {
    id: 2, title: "Texts Home", form: "Text messages", place: "A DAC plant, and home", dates: "2040", unlock: 2040,
    at: [486, 432], writers: ["isabelle"], style: "The Passing",
    course: "Poor people doing the dirty work (Week 10)",
    lede: "A worker at a DAC plant texts her sister late at night.",
    body: null,
    pending: { who: "isabelle", items: [
      "A text chat between two sisters. Keep the messages short, like a real chat.",
      "She moved here because of drought and can only stay if she keeps this job.",
      "The job is loud, hot and tiring, and the money goes to someone else.",
      "Maybe her sister wants to come too. What does she tell her?",
    ] },
  },
  {
    id: 3, title: "The Verification Log", form: "An AI system’s log", place: "A DAC plant", dates: "2058", unlock: 2058,
    at: [520, 360], writers: ["tooba"], style: "Spider the Artist",
    course: "AI and fake climate numbers (Week 9)",
    lede: "The AI system that verifies how much CO₂ is removed is told to report false numbers.",
    body: null,
    pending: { who: "tooba", items: [
      "Short diary entries written by the computer, each with a time.",
      "Example: “3:12am. Counted 1,200. Told to say 1,900.”",
      "Nearby AI data centres take the valley’s electricity and water.",
      "Slowly, the computer starts to feel something is wrong.",
    ] },
  },
  {
    id: 4, title: "Notes from the Ice", form: "A scientist’s notebook", place: "Greenland", dates: "2059", unlock: 2059,
    at: [380, 165], cap: "Notes from the Ice", sub: "in Greenland ↑", writers: ["viena"], style: "Pumzi",
    course: "Whose knowledge of ice counts (Week 8)",
    lede: "A scientist in Greenland watches the ice melt anyway.",
    body: null,
    pending: { who: "viena", items: [
      "Short dated notebook entries from a scientist working on the ice.",
      "The companies claim net zero, but the ice is still melting.",
      "Old toxic waste from a US Army base (Camp Century) is coming up out of the ice.",
      "End with one small hopeful moment.",
    ] },
  },
  {
    id: 5, title: "The Court Case", form: "A lawyer’s speech", place: "Court in Arusha, Tanzania", dates: "2061", unlock: 2061,
    at: [548, 500], cap: "The Court Case", sub: "in Arusha ↓", writers: ["hannah"], style: "Oral Argument",
    course: "Carbon credits pushing people off land, Peru (Week 10)",
    lede: "A lawyer stands up for the Maasai families against the companies.",
    body: `
      <div class="letter">
        <p class="date">Arusha, Tanzania · 2061</p>
        <p>Your Honours, I stand before the court on this day to represent the Maasai families who have spent the past thirty years having to pay for a climate crisis they did not create.</p>
        <p>In 2031, international corporations arrived in Kenya with a promise in mind. Communities were told that in the Rift Valley direct air capture would be a factor to help better the planet while also bringing employment opportunities, development of the overall economic state and modern infrastructure to the region. The government of Kenya welcomed foreign investment with open arms and many wealthy nations gave their recognition to this as they believed it was a major step to achieving net zero.</p>
        <p>But I do ask the court to deeply consider who actually benefited from that promise.</p>
        <p>Previously, the families I represent used the land to farm, raise cattle, and also for obtaining water. Now however, this land is largely taken up by industrial sites which are enclosed and have guards.</p>
        <p>Your Honours, yes, compensation payments were made. Still, an important question about this process is raised. How does one measure the worth of land sustaining multiple generations? How does one offer compensation for the loss of a home and a whole way of life?</p>
        <p>Particular pieces of documentation submitted in this case come from letters sent by a Maasai grandmother to her granddaughter. In these letters, she describes the erosion of available grazing territory and the struggles faced during construction expansion. According to company officials, the territories were considered unoccupied lands. Yet her letters describe dependence on these territories for many years.</p>
        <p>Warnings came long before such projects were initiated. Court decisions in northern Kenya in 2025 questioned the establishment of conservancies on community owned lands without sufficient consultations. Such criticisms had also been voiced regarding carbon markets and Indigenous territories in Peru. Those cases offered opportunities to protect vulnerable communities against further risks. Instead, however, expansion did occur.</p>
        <p>No, Your Honour, our objection is not to the potential dangers of direct air capture technology itself. Instead, the case rests on how that technology was used.</p>
        <p>The defendants’ companies maintain that their power stations ran on clean energy drawn from geothermal sources. However, simply using clean energy does not mean that they have not harmed the environment. Their operation consumed large amounts of electrical power. Carbon capture and industry strained the area’s water supply, while nearby data centres competed with them for the resource.</p>
        <p>We have submitted to the court specific text messages from a former plant worker where the messages clearly state the conditions experienced by employees and surrounding communities. While international technology companies continued to grow their operations, local families struggled to access affordable electricity and sufficient water.</p>
        <p>The companies refer to this as sustainable development. My clients experienced something completely opposite from that.</p>
        <p>Moving on I will now address the carbon verification records.</p>
        <p>Based on calculations provided by the defendants, the facilities in the valley capture five hundred million tonnes of carbon dioxide each year. However, according to documentation submitted in this case, the defendant company asked their artificial intelligence system, responsible for tracking carbon removal, to alter its readings.</p>
        <p>Purchase and trade of carbon credits allowed these companies to present themselves as environmentally responsible despite maintaining high emission levels. Technology offered ways to shield profit against climate change instead of addressing its sources.</p>
        <p>Companies are once again prioritising economic interests over the facts. Records from the late twentieth century confirm that firms in the fossil fuel industry knew about global warming threats but avoided taking effective measures against them.</p>
        <p>Nearly a century later, we are here confronting a similar pattern.</p>
        <p>Scientific documentation provided by Greenland indicates that melting continues regardless of promises regarding carbon capture. Despite removing some CO2, the technology failed to address ongoing global emissions adequately. Such evidence calls into question the balance between optimistic claims and environmental realities.</p>
        <p>Your Honour, one should note that climate change has never been solely a matter of technology. Its emergence has been shaped by choices concerning economic development, politics, and whose priorities structured society. Similarly, carbon capture’s deployment fits this pattern.</p>
        <p>My clients are asking for reparations. They are not requesting charity, a new development loan, or indefinite corporate commitments. They want restitution of their lands, compensation for lost economic opportunities, safe drinking water, and community involvement in decisions that impact them.</p>
        <p>We also are requesting independent verification of carbon removal and the suspension of operations that violate community rights.</p>
        <p>I acknowledge that a ruling in our favour would not reverse climate change. It would not restore the exhausted natural resources or revive everyone to the condition before the environmental damage. Should we win this case before this court, the defendant may appeal again, potentially extending this struggle across many years for my clients.</p>
        <p>But that does not make this case any less necessary.</p>
        <p>For the past thirty years, corporations have evaluated their performance using measures of tonnes of carbon emitted, financial gains, and credentials for environmentally responsible conduct.</p>
        <p>Today, I ask this court to measure their success in a different way.</p>
        <p>Consider this case based on the homes destroyed, the cattle unable to be fed, the displaced family members, and the future opportunities denied by this disaster.</p>
        <p>However, a plan that prioritises addressing climate change at the expense of disadvantaged populations fails to achieve justice for them.</p>
        <p>Thank you, Your Honours.</p>
        <p class="by">Written by Hannah</p>
      </div>`,
    pending: null,
  },
];

const STORY = `
  <p class="eyebrow">Anthro 2288A · Module 3 · Group 1</p>
  <h2>Carbon Valley 2061</h2>
  <p class="lede">It’s 2061. Instead of cutting their emissions, rich countries pay for direct air capture (DAC) plants in Kenya that pull carbon dioxide (CO₂) out of the air.</p>
  <p>The plants are built on land where Maasai families have kept cattle for generations. The families lose their land, the plants use up the water and geothermal power, and the carbon removal doesn’t work as well as promised.</p>
  <p>These are the stories of five people living with it.</p>
  <div class="how">
    <div><kbd>⇆</kbd><span>Drag the timeline at the bottom</span></div>
    <div><kbd>●</kbd><span>Tap a pin to read a story</span></div>
    <div><kbd>?</kbd><span>Before 2026 is real. After 2026 is made up.</span></div>
  </div>
  <button class="begin" data-begin>Start in 2013</button>
  <button class="again" data-tour>Show me how it works</button>
  <h3>Map key</h3>
  <ul class="key">
    <li><i class="k-pin"></i>A story. Grey means it hasn’t happened yet.</li>
    <li><i class="k-fan"></i>Direct air capture (DAC) plants</li>
    <li><i class="k-lease"></i>Land leased to the carbon removal company</li>
    <li><i class="k-route"></i>Maasai cattle grazing routes</li>
    <li><i class="k-dc"></i>AI data centres</li>
    <li><i class="k-boma"></i>Koko’s family home</li>
  </ul>
  <h3>Timeline key</h3>
  <ul class="key">
    <li><i class="k-real"></i>Something real that happened</li>
    <li><i class="k-made"></i>Something made up</li>
    <li><i class="k-future"></i>Years that haven’t happened yet</li>
    <li><i class="k-stripes"></i>Top colours: how hot each real year was (blue cool, red hot)</li>
  </ul>
  <h3>Words to know</h3>
  <dl class="words">
    <dt>Maasai</dt><dd>A people in Kenya and Tanzania who have herded cattle on this land for generations.</dd>
    <dt>Rift Valley</dt><dd>A huge valley in Kenya with volcanoes and underground steam. Our story happens here.</dd>
    <dt>Olkaria</dt><dd>A real place in the valley where steam from underground makes electricity.</dd>
    <dt>Geothermal energy</dt><dd>Electricity made from steam and heat under the ground. Olkaria has used it since 1981.</dd>
    <dt>Direct air capture (DAC)</dt><dd>Machines with large fans that pull carbon dioxide (CO₂) out of the air. They exist today but remove very little so far.</dd>
    <dt>Carbon dioxide removal (CDR)</dt><dd>Any method of taking CO₂ out of the air and keeping it out. DAC is one type.</dd>
    <dt>Carbon storage</dt><dd>Injecting captured CO₂ deep underground. In Kenya’s Rift Valley it goes into basalt rock, where it slowly turns to stone.</dd>
    <dt>Carbon credits</dt><dd>Certificates a company buys so it can claim its CO₂ emissions were cancelled out somewhere else.</dd>
    <dt>Verification (MRV)</dt><dd>Measurement, reporting and verification: checking how much CO₂ was really removed before credits are sold.</dd>
    <dt>Carbon registry</dt><dd>An organisation, such as Verra, that checks projects and issues and tracks carbon credits.</dd>
    <dt>Net zero</dt><dd>When the CO₂ a company or country emits is balanced by CO₂ it removes or offsets.</dd>
    <dt>Data centres</dt><dd>Huge buildings full of computers that run AI. They use a lot of power and water.</dd>
    <dt>Reparations</dt><dd>Paying people back for harm done to them.</dd>
    <dt>Camp Century</dt><dd>A real US Army base built inside Greenland’s ice in the 1960s. Its waste is still buried there.</dd>
  </dl>`;

const RESEARCH = `
  <p class="eyebrow">Behind the story</p>
  <h2>Is this realistic?</h2>
  <p class="lede">Yes. Everything in our story starts from something real today.</p>
  <div class="big-facts">
    <div><strong>1981</strong><span>Olkaria became Africa’s first geothermal power plant, using steam from under the valley</span></div>
    <div><strong>2.5 million</strong><span>Farm animals that died in Kenya in the 2020–2023 drought</span></div>
    <div><strong>40%</strong><span>Share of carbon project earnings that Kenya’s 2023 law says must go to local communities</span></div>
    <div><strong>$1 billion</strong><span>Planned AI data centre at Olkaria, announced by Microsoft and G42 in 2024</span></div>
  </div>
  <h3>Who wins, who loses</h3>
  <div class="cmp">
    <div><b>Wins</b><ul><li>Companies that keep emitting CO₂</li><li>AI companies</li><li>The carbon removal company and Kenya’s government</li><li>Investors</li></ul></div>
    <div><b>Loses</b><ul><li>Maasai families who lose their land</li><li>Workers stuck in the job</li><li>Towns that lose water and power</li><li>Everyone, because emissions didn’t really go down</li></ul></div>
  </div>
  <h3>Links to the course</h3>
  <div class="concepts">
    <div><span>Wk 10</span>Carbon credits pushing farmers off their land in Peru (Begert).</div>
    <div><span>Wk 10</span>Rich countries owe poor countries for climate damage (Nacpil).</div>
    <div><span>Wk 10</span>Climate justice is social justice.</div>
    <div><span>Wk 9</span>AI’s environmental costs land on poor areas (Ren &amp; Wierman).</div>
    <div><span>Wk 9</span>Companies hiding the truth about climate, like Exxon (Banerjee et al.; Fischer).</div>
    <div><span>Wk 8</span>Whose knowledge of ice counts (Carey et al.).</div>
    <div><span>Wk 7</span>Climate numbers depend on who measures them (Edwards).</div>
    <div><span>Wk 6</span>Science is shaped by people and money (Latour &amp; Woolgar).</div>
    <div><span>Wk 4</span>Indigenous land taken again (Whyte; Ghosh).</div>
    <div><span>Wk 3</span>The rich choose the energy that makes them richer (Malm).</div>
  </div>
  <h3>Sources</h3>
  <ol class="refs">
    <li>Banerjee, N., Song, L., &amp; Hasemyer, D. (2015, September 16). Exxon’s own research confirmed fossil fuels’ role in global warming decades ago. <em>Inside Climate News</em>.</li>
    <li>Begert, B. (2021, December 9). When carbon credits drive people from their homes. <em>SAPIENS</em>.</li>
    <li>Carey, M., Jackson, M., Antonello, A., &amp; Rushing, J. (2016). Glaciers, gender, and science. <em>Progress in Human Geography, 40</em>(6), 770–793.</li>
    <li>Colgan, W., et al. (2016). The abandoned ice sheet base at Camp Century, Greenland, in a warming climate. <em>Geophysical Research Letters, 43</em>(15), 8091–8096.</li>
    <li>Edwards, P. N. (2010). <em>A vast machine</em>. MIT Press.</li>
    <li>Environment and Land Court at Isiolo. (2025, January 24). <em>Osman &amp; 164 others v Northern Rangelands Trust &amp; 8 others</em>. Kenya Law.</li>
    <li>Fischer, F. (2019). Knowledge politics and post-truth in climate denial. <em>Critical Policy Studies, 13</em>(2), 133–152.</li>
    <li>Friedlingstein, P., et al. (2024). <em>Global carbon budget 2024</em>. Global Carbon Project.</li>
    <li>Ghosh, A. (2021). <em>The nutmeg’s curse</em>. University of Chicago Press.</li>
    <li>Hawkins, E. (2018). <em>Warming stripes</em>. University of Reading.</li>
    <li>KenGen. (n.d.). <em>Geothermal</em>. Kenya Electricity Generating Company.</li>
    <li>Latour, B., &amp; Woolgar, S. (1979). <em>Laboratory life</em>. Sage.</li>
    <li>Malm, A. (2013). The origins of fossil capital: From water to steam in the British cotton industry. <em>Historical Materialism, 21</em>(1), 15–68.</li>
    <li>Microsoft. (2024, May 22). <em>Microsoft and G42 announce $1 billion comprehensive digital ecosystem initiative for Kenya</em>.</li>
    <li>Mongabay. (2023, March). Carbon credits from award-winning Kenyan offset suspended by Verra.</li>
    <li>Mongabay. (2025, May). Kenyan soil carbon project suspended for a second time.</li>
    <li>Morice, C. P., et al. (2021). The HadCRUT5 data set. <em>Journal of Geophysical Research: Atmospheres, 126</em>(3).</li>
    <li>Nacpil, L. (2024, September 21). Why the Global South is owed $5 trillion in climate reparations. <em>The Friday Times</em>.</li>
    <li>Ren, S., &amp; Wierman, A. (2024). The uneven distribution of AI’s environmental impacts. <em>Harvard Business Review</em>.</li>
    <li>Republic of Kenya. (2023). <em>Climate Change (Amendment) Act, No. 9 of 2023</em>.</li>
    <li>Survival International. (2023). <em>Blood carbon: How a carbon offset scheme makes millions from Indigenous land in Northern Kenya</em>.</li>
    <li>TechCabal. (2024, October 16). Cleantech startup Octavia raises $5 million to take more CO2 out of the atmosphere and build a storage plant.</li>
    <li>UNDP Climate Promise. (n.d.). <em>Kenya</em>.</li>
    <li>UNDRR. (2023). <em>Horn of Africa floods and drought, 2020–2023: Forensic analysis</em>.</li>
    <li>UNFCCC. (2015). <em>Paris Agreement</em>.</li>
    <li>Whyte, K. P. (2017). Is it colonial déjà vu? Indigenous peoples and climate injustice. In <em>Humanities for the environment</em>. Routledge.</li>
    <li>World Bank Inspection Panel. (2015). <em>Kenya: Electricity Expansion Project, investigation report</em>.</li>
    <li>World Economic Forum. (2022, July). Drought in the Horn of Africa.</li>
  </ol>
  <h3>Stories that inspired ours</h3>
  <ol class="refs">
    <li>Kahiu, W. (Director). (2009). <em>Pumzi</em> [Film].</li>
    <li>Kaji-Hausa, S. (2024). The passing. <em>Lacuna</em>.</li>
    <li>Okorafor, N. (2008). Spider the artist. Reprinted in <em>Lightspeed</em> (2011).</li>
    <li>Robinson, K. S. (2015). Oral argument. <em>Reactor</em>.</li>
    <li>Wiltgren, F. (2020). Twenty-seven gifts I saved for you. <em>Future Science Fiction Digest</em>.</li>
  </ol>
  <p class="foot">Temperature stripes on the timeline: HadCRUT5, Met Office. Numbers after 2026 are made up.</p>`;
