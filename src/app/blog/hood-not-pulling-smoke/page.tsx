import type { Metadata } from 'next'
import Link from 'next/link'
import Nav from '@/components/Nav'
import Footer from '@/components/Footer'

export const metadata: Metadata = {
  title: { absolute: 'Why Your Hood Is Not Pulling Smoke | Core Hood Cleaning' },
  description: 'Hood not pulling smoke? Check the common causes in order: loaded filters, grease in the duct, a slipping fan belt, a failing motor, or bad makeup air.',
  alternates: { canonical: 'https://www.corehoodcleaning.com/blog/hood-not-pulling-smoke' },
}

const faqs = [
  {
    q: `Why is my kitchen hood not pulling smoke?`,
    a: `Almost always one of five causes: loaded baffle filters, grease buildup in the plenum and duct run, a slipping or broken belt on the rooftop fan, a failing fan motor, or makeup air that is off or out of balance. Check them in that order. Start with clean filters, because that is the easiest fix and the most common one.`,
  },
  {
    q: `Can dirty filters really stop a hood from pulling?`,
    a: `Yes. Grease fills the channels in baffle filters and narrows the path air has to travel. The fan pulls harder through less open space and moves less air. In a busy kitchen with fryers or a charbroiler, filters can load up in days. Swapping in a clean set is the first thing to try.`,
  },
  {
    q: `Why does my hood pull fine in the morning and get weak by dinner?`,
    a: `Filters loading over the shift is one reason. A slipping belt is another, since a worn belt often slips more as the day goes on and the fan works harder. A motor that overheats and cuts out on its thermal overload can also cause draw that fades and comes back. Note the timing and share it with your technician.`,
  },
  {
    q: `How can I tell if the exhaust fan belt is broken?`,
    a: `A broken belt usually means you can hear the motor running but the hood pulls almost nothing. A slipping belt often squeals at startup and causes draw that fades during the day. Staff should not open the fan to look. The power has to be locked out before anyone touches it, so call a technician.`,
  },
  {
    q: `Is it safe to keep cooking if the hood is not pulling?`,
    a: `Not with high smoke or high heat cooking. Without exhaust, smoke, heat, grease vapor, and combustion gases from gas equipment stay in the kitchen. Shut down the heaviest equipment under that hood and get the problem diagnosed before the next rush.`,
  },
  {
    q: `What does makeup air have to do with hood draw?`,
    a: `Your hood cannot pull out more air than the kitchen lets back in. If the makeup air unit is off or tripped, the kitchen goes negative and the exhaust fan moves far less air. Signs include doors that are hard to open, whistling around doors, and every hood being weak at once. Makeup air aimed at the hood can also blow smoke out of the capture area.`,
  },
  {
    q: `Will a hood cleaning fix weak draw?`,
    a: `If grease buildup in the plenum, duct, or fan wheel is the cause, yes. A full system cleaning removes the restriction and the grease weighing down the fan wheel. It will not fix a broken belt, a failed motor, or a makeup air unit that is off, but the technician sees the fan up close and can point you to the real problem.`,
  },
  {
    q: `Who should I call when my hood stops pulling?`,
    a: `Start with your own checks: switches, the breaker once, and clean filters. If that does not fix it, call your hood cleaning provider to look at the plenum, duct, and rooftop fan. For makeup air units and system balancing, an HVAC contractor is usually the right call. Describe what you already checked so nobody repeats work.`,
  },
  {
    q: `How often should the exhaust system be cleaned to keep draw strong?`,
    a: `NFPA 96 Table 12.4 sets the minimum: monthly for solid fuel cooking, quarterly for high volume operations like 24 hour kitchens, charbroiling, and wok cooking, semi annually for moderate volume, and annually for low volume kitchens like churches, day camps, and seasonal operations. Filters need attention far more often than that.`,
  },
]

const jsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'BlogPosting',
      headline: 'Why Your Kitchen Hood Is Not Pulling Smoke (And How to Fix It)',
      description: 'Hood not pulling smoke? Check the common causes in order: loaded filters, grease in the duct, a slipping fan belt, a failing motor, or bad makeup air.',
      author: { '@type': 'Organization', name: 'Core Hood Cleaning' },
      publisher: { '@type': 'Organization', name: 'Core Hood Cleaning', url: 'https://www.corehoodcleaning.com' },
      datePublished: '2026-12-04',
      dateModified: '2026-12-04',
      mainEntityOfPage: 'https://www.corehoodcleaning.com/blog/hood-not-pulling-smoke',
    },
    {
      '@type': 'FAQPage',
      mainEntity: faqs.map(faq => ({
        '@type': 'Question',
        name: faq.q,
        acceptedAnswer: { '@type': 'Answer', text: faq.a },
      })),
    },
  ],
}

type Section = { id: string; title: string; paras: string[]; list?: string[]; after?: string[] }
type Cause = { id: string; title: string; paras: string[]; symptoms: string[]; staff: string[]; tech: string }

const introSections: Section[] = [
  {
    id: 'how-draw-works',
    title: 'How a Kitchen Hood Is Supposed to Pull',
    paras: [
      `Your exhaust system is one long path for air. Smoke and grease vapor rise off the cooking line into the hood canopy. The air passes through the baffle filters, which knock grease out of the airstream. Behind the filters is the plenum, the chamber that collects the air and sends it into the duct. The duct run carries it up through the building to the rooftop exhaust fan, which is the engine pulling the whole thing.`,
      `For that path to work, two things have to be true. The fan has to move the volume of air the hood was designed for, and the kitchen has to let the same amount of air back in. Anything that adds resistance along the path, slows the fan down, or starves the room of replacement air will cut your draw.`,
      `That is why weak draw is rarely random. It is a restriction, a mechanical problem, or an air balance problem. The five causes below cover nearly every case we see, and they are ordered from the easiest to check to the hardest.`,
    ],
  },
  {
    id: 'rule-out-simple',
    title: 'Rule Out the Simple Stuff First',
    paras: [
      `Before you start pulling filters, spend five minutes on the basics. It sounds obvious. It is also the fix more often than you would think.`,
    ],
    list: [
      `Confirm the exhaust fan switch is on. Many kitchens have separate switches for the fan and the lights, and a new hire flipping the wrong one is common.`,
      `Check the breaker panel for a tripped breaker labeled for the exhaust fan or the makeup air unit. Reset it once. If it trips again, stop and leave it off.`,
      `If you have more than one hood or more than one fan, figure out which hood is weak. One weak hood points to that hood and its fan. Every hood weak at once points toward makeup air or the building.`,
      `Look for something new. A new piece of equipment under the hood, a door propped open, a portable fan blowing across the line, or an AC vent that was just adjusted can all change how smoke behaves.`,
      `Hold a strip of paper towel just inside the edge of the hood with the fan running. Strong draw pulls it in hard. A towel that barely moves tells you the problem is real and not just a busy night.`,
    ],
  },
]

const causes: Cause[] = [
  {
    id: 'loaded-baffle-filters',
    title: 'Cause 1: Loaded Baffle Filters',
    paras: [
      `Filters are the first restriction air hits, and they are the most common reason a hood stops pulling. Baffle filters work by forcing air to turn corners. Grease gets thrown out of the airstream and drains down the baffles into the trough. As grease builds up, the channels narrow. The fan has to pull through less open space, and the volume of air moving through the hood drops.`,
      `This happens faster than most operators expect. A kitchen running charbroilers, fryers, or a wok line can load a set of filters in days. Once the channels are packed, you can have a perfectly healthy fan on the roof and still have smoke spilling off the front of the hood.`,
      `Filters also cause trouble when they are the wrong kind or installed wrong. NFPA 96 calls for listed grease filters in commercial hoods. Mesh filters from a residential supply store do not belong in a commercial hood, and they clog fast. Bent filters, missing filters, and gaps between filters change how air moves through the hood, so the whole bank needs to be in place and seated flat.`,
    ],
    symptoms: [
      `Draw is noticeably weaker toward the end of the week or the end of a long shift.`,
      `A thick, tacky grease layer coats the baffles and you can feel it through a glove.`,
      `Grease drips from the filter face, or the trough and cup fill quickly.`,
      `Smoke rolls out the front edge of the hood right over the highest heat equipment.`,
    ],
    staff: [
      `Turn off the cooking equipment under the hood and let the line cool before touching anything.`,
      `With gloves on, pull one filter from over the fryer or charbroiler. Those load first.`,
      `Look into the channels. If they are packed or the grease layer is thick, the whole bank needs cleaning or exchanging.`,
      `When filters go back in, make sure the baffles run vertically so grease drains down, and that every slot is filled with no gaps.`,
      `Put in a clean set and run the paper towel test again. If draw comes right back, you found it.`,
    ],
    tech: `If clean filters do not bring the draw back, the restriction is further up the line. Also call if filters load so fast your crew cannot keep up. That usually means your schedule does not match your cooking volume, and a filter exchange on the right cadence takes the problem off your staff.`,
  },
  {
    id: 'grease-plenum-duct',
    title: 'Cause 2: Grease Buildup in the Plenum and Duct Run',
    paras: [
      `If fresh filters did not fix it, the next suspect is the grease that got past them. Even good filters let some grease vapor through on every shift. It condenses on the walls of the plenum, coats the inside of the duct, and collects on the fan wheel on the roof. Over months that layer gets thick.`,
      `Heavy grease in the duct narrows the path the same way loaded filters do, just over a longer distance. Grease on the fan wheel is worse. The blades are shaped to move air, and a coat of hardened grease changes that shape, adds weight, and throws the wheel out of balance. The fan spins and makes noise, but it moves less air.`,
      `This is also the cause that matters most for fire safety. Grease in the duct is fuel sitting in a closed path that runs through your building. A hood that has lost draw because of buildup is a hood that is overdue for cleaning, and that is a fire risk as much as a comfort problem.`,
    ],
    symptoms: [
      `Clean filters made little or no difference.`,
      `With the filters out, you can see grease coating the plenum walls behind them.`,
      `The cleaning sticker on the hood is past its date, or nobody can find a sticker at all.`,
      `The rooftop fan vibrates, wobbles, or is louder than it used to be.`,
      `Grease is running out of the fan housing or pooling on the roof around the fan.`,
    ],
    staff: [
      `With cooking off and filters pulled, shine a flashlight into the plenum. Note how thick the grease is and whether it is dripping.`,
      `Read the date on the hood cleaning sticker and compare it to your required interval.`,
      `Do not scrape, spray, or chemically clean inside the plenum or duct yourself. You cannot reach the duct, and partial cleaning just moves grease around.`,
    ],
    tech: `Visible grease in the plenum, an expired sticker, or grease on the roof all mean the system needs a full cleaning from the hood to the fan. NFPA 96 Table 12.4 sets the intervals: monthly for solid fuel cooking, quarterly for high volume kitchens like 24 hour operations, charbroiling, and wok cooking, semi annually for moderate volume, and annually for low volume kitchens like churches, day camps, and seasonal operations. If you are past yours, book a cleaning now.`,
  },
  {
    id: 'fan-belt',
    title: 'Cause 3: A Slipping or Broken Rooftop Fan Belt',
    paras: [
      `Many rooftop exhaust fans on commercial kitchens are belt driven. The motor turns a pulley, and the belt turns the fan wheel. When the belt is in good shape and tensioned right, the wheel spins at the speed the system was designed for. When the belt stretches, glazes, or picks up grease, it slips. The motor runs at full speed, but the wheel turns slower, and your draw drops.`,
      `A slipping belt is sneaky because the fan is still running. Nobody on the line knows anything is wrong except that the hood seems weaker. A broken belt is easier to spot. The motor hums along, the wheel sits still or barely turns, and the hood pulls almost nothing.`,
      `Belts wear out on their own, but grease speeds it up. A fan wheel coated in grease is heavier and harder to turn, which puts more load on the belt. Grease that reaches the belt makes it slip even when the tension is right. Some fans are direct drive with no belt at all, so if yours is one of them, skip ahead to the motor.`,
    ],
    symptoms: [
      `A squeal or chirp from the roof when the fan starts, sometimes fading as it runs.`,
      `Draw starts out decent in the morning and fades as the day goes on.`,
      `A burnt rubber smell near the fan on the roof.`,
      `Almost no draw at all even though you can hear the motor running.`,
    ],
    staff: [
      `Listen at startup. A squeal right when the fan kicks on is a classic belt sign.`,
      `If your roof access is safe and approved for staff, check the fan discharge from a distance with the fan on. You should see and hear strong airflow. Do not open the housing or touch the fan.`,
      `Write down what you notice and when. Weak in the morning, weak all day, or only weak late in the shift helps the technician narrow it down.`,
    ],
    tech: `Any belt problem is a technician job. The fan has to be shut off and the power locked out before anyone opens it, and belt tension and pulley alignment need to be set correctly or the new belt will fail fast. During a full system cleaning the fan is already open, which is a good time for the belt, the wheel, and the hinge to be looked over and any problems noted in the service report.`,
  },
  {
    id: 'fan-motor',
    title: 'Cause 4: A Failing Fan Motor',
    paras: [
      `If the belt is fine, the motor is next. Exhaust fan motors live a hard life. They sit outside on the roof in sun and weather, they run every hour the kitchen is open, and they sit in the path of hot, greasy air. Eventually bearings wear, windings overheat, and the motor starts to lose strength or quit entirely.`,
      `A motor rarely dies all at once. It usually gives warnings first. It gets louder. It runs hot. It starts tripping the breaker or shutting itself off on its thermal overload and then restarting after it cools. Each of those shows up in the kitchen as draw that comes and goes, which is maddening to troubleshoot from the line.`,
      `A failing motor is also a safety concern. A motor that cuts out in the middle of service leaves your hood with no exhaust while the line is still running hot. That is when smoke fills the kitchen and your crew ends up making bad decisions in a hurry.`,
    ],
    symptoms: [
      `The fan does not start at all, or starts and then stops after a few minutes.`,
      `The breaker for the exhaust fan trips again and again.`,
      `A grinding, rumbling, or high pitched whine from the roof that was not there before.`,
      `Draw cuts out during the hottest part of the shift and comes back later.`,
      `A hot electrical smell near the fan or the controls.`,
    ],
    staff: [
      `Reset a tripped breaker one time only. If it trips again, leave it off and call it in.`,
      `Note whether the fan runs at all, runs and stops, or runs with strange noise.`,
      `Stop high smoke cooking under that hood until the fan is back. Running a gas line under a hood with no exhaust is not safe.`,
    ],
    tech: `Motor problems need a qualified technician or electrician, full stop. Staff should never open the motor housing or work the fan disconnect. A technician will check whether the motor is running properly, listen to the bearings, and tell you whether it needs repair or replacement. If the motor is fine and the fan still is not moving enough air, that points back to grease on the wheel or to the makeup air.`,
  },
  {
    id: 'makeup-air',
    title: 'Cause 5: Makeup Air That Is Off or Out of Balance',
    paras: [
      `Every cubic foot of air your hood pulls out of the kitchen has to be replaced. That replacement air is makeup air, and in most commercial kitchens it comes from a dedicated makeup air unit that pushes fresh air back into the space. When it is working and balanced, the exhaust fan has an easy job. When it is off, the kitchen gets starved.`,
      `A starved kitchen goes negative. The exhaust fan is trying to pull air out of a room that cannot get air back in, so it moves far less than it was designed to. You can have spotless filters, a clean duct, a new belt, and a healthy motor, and the hood will still struggle if makeup air is not running.`,
      `Too much makeup air, or makeup air aimed wrong, causes a different problem. Air dumping straight down at the hood or blasting across the line creates turbulence that pushes smoke out of the capture area before the hood can grab it. The hood is pulling fine. The smoke just never gets there.`,
    ],
    symptoms: [
      `Every hood in the kitchen is weak at the same time.`,
      `Doors to the kitchen or the back door are hard to open, or slam shut on their own.`,
      `You hear whistling around doors and windows when the hood is running.`,
      `Pilot lights flicker or appliance flames behave oddly.`,
      `Smoke swirls and drifts sideways out of the hood instead of rolling straight up.`,
    ],
    staff: [
      `Confirm the makeup air unit turns on when the hood fan turns on. Many systems are wired to start together, but some have their own switch.`,
      `Check the breaker for the makeup air unit.`,
      `Crack the back door for a minute with the hood running. If draw improves right away, the kitchen is starved for air.`,
      `Look at the makeup air diffusers and any AC vents near the hood. Note whether they blow directly at the cooking line.`,
    ],
    tech: `Makeup air units and system balancing are usually handled by an HVAC contractor. If the unit is off, tripped, or its intake filters are clogged, that is the call to make. If you are not sure whether the problem is makeup air or the exhaust side, have the filters, duct, and fan ruled out first so you are not paying two contractors to guess.`,
  },
]

const otherCapture: Section = {
  id: 'other-capture-problems',
  title: 'Other Things That Push Smoke Out of the Hood',
  paras: [
    `Sometimes the hood is moving plenty of air and smoke still escapes. That is a capture problem, not a draw problem, and it usually comes from changes in the room.`,
  ],
  list: [
    `Cross drafts. A pedestal fan for the cooks, an open back door, or a pass through window can blow smoke sideways out of the canopy.`,
    `Equipment that sticks out. Cooking equipment should sit fully under the hood with the canopy overhanging it. A new range or griddle that extends past the hood edge sends smoke straight into the room.`,
    `Changed cooking. A hood that kept up with sauteing and baking may fall behind when a charbroiler or wok station gets added. More smoke and heat need more exhaust.`,
    `Building work. Roofing work, a new rooftop unit, or duct changes can affect airflow. If draw dropped right after work on the roof, start there.`,
  ],
}

const whenToCall = { id: 'when-to-call', title: 'What Staff Can Check and When to Call a Tech' }

const keepPulling: Section = {
  id: 'keep-it-pulling',
  title: 'How to Keep Your Hood Pulling',
  paras: [
    `Weak draw is easier to prevent than to troubleshoot. A few habits keep the system moving air the way it should.`,
  ],
  list: [
    `Put filters on a schedule that matches your cooking, not whenever somebody notices.`,
    `Keep full system cleanings on the NFPA 96 interval for your cooking type, and keep the documentation.`,
    `Run the paper towel test once a week and note the result. A slow decline shows up long before smoke starts rolling.`,
    `Train closers to report squeals, new noises, or vibration from the roof the same night.`,
    `Tell your service provider when you add or change equipment under the hood.`,
    `Keep the makeup air unit maintained and its intake filters clean.`,
  ],
  after: [
    `A hood that pulls well keeps the kitchen cooler, keeps smoke out of the dining room, and keeps grease out of the duct where it becomes a fire hazard. Check it the same way every time and you will catch problems while they are still small.`,
  ],
}

const tocItems = [
  ...introSections.map(s => ({ href: `#${s.id}`, label: s.title })),
  ...causes.map(c => ({ href: `#${c.id}`, label: c.title })),
  { href: `#${otherCapture.id}`, label: otherCapture.title },
  { href: `#${whenToCall.id}`, label: whenToCall.title },
  { href: `#${keepPulling.id}`, label: keepPulling.title },
  { href: '#faq', label: 'FAQ' },
]

const bodyP = { fontSize: '0.95rem', color: 'var(--gray-text)', lineHeight: '1.8', marginBottom: '20px' } as const
const h2Style = { fontFamily: 'var(--font-display)', fontSize: '1.6rem', fontWeight: 900, textTransform: 'uppercase', color: 'var(--black)', marginBottom: '16px' } as const
const boxLabel = { fontFamily: 'var(--font-display)', fontSize: '0.85rem', fontWeight: 800, textTransform: 'uppercase', color: 'var(--black)', marginBottom: '8px' } as const
const boxLi = { display: 'flex', gap: '10px', padding: '8px 0', borderBottom: '1px solid var(--gray-light)', fontSize: '0.85rem', color: 'var(--charcoal)', lineHeight: '1.5' } as const

function renderSection(s: Section) {
  return (
    <div key={s.id} style={{ marginBottom: '16px' }}>
      <h2 id={s.id} style={h2Style}>{s.title}</h2>
      {s.paras.map(t => (
        <p key={t.slice(0, 40)} style={bodyP}>{t}</p>
      ))}
      {s.list && (
        <ul style={{ listStyle: 'none', padding: 0, margin: '0 0 32px 0' }}>
          {s.list.map(item => (
            <li key={item.slice(0, 40)} style={{ display: 'flex', gap: '10px', fontSize: '0.92rem', color: 'var(--gray-text)', lineHeight: '1.7', marginBottom: '10px' }}>
              <span style={{ color: 'var(--rust)', fontWeight: 700, flexShrink: 0 }}>→</span>
              <span>{item}</span>
            </li>
          ))}
        </ul>
      )}
      {s.after && s.after.map(t => (
        <p key={t.slice(0, 40)} style={bodyP}>{t}</p>
      ))}
      <div style={{ height: '24px' }} />
    </div>
  )
}

export default function HoodNotPullingSmoke() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <Nav />

      <article style={{ paddingTop: '100px' }}>
        <div style={{ background: 'var(--true-blue)', padding: '60px 0 48px' }}>
          <div className="container" style={{ maxWidth: '760px' }}>
            <Link href="/blog" style={{ color: 'rgba(238,239,226,0.5)', fontSize: '0.85rem', display: 'inline-block', marginBottom: '24px' }}>← Blog</Link>
            <div style={{ display: 'flex', gap: '12px', marginBottom: '16px', flexWrap: 'wrap' }}>
              <span style={{ fontFamily: 'var(--font-display)', fontSize: '0.7rem', fontWeight: 800, letterSpacing: '0.1em', textTransform: 'uppercase', color: 'var(--off-white)', background: 'rgba(238,239,226,0.2)', padding: '4px 10px', borderRadius: '4px' }}>Tips</span>
              <span style={{ fontSize: '0.78rem', color: 'rgba(238,239,226,0.5)' }}>December 2026 · 13 min read</span>
            </div>
            <h1 style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(1.8rem,4vw,2.8rem)', fontWeight: 900, textTransform: 'uppercase', color: 'var(--off-white)', lineHeight: '1.1', marginBottom: '20px' }}>
              Why Your Kitchen Hood Is Not Pulling Smoke (And How to Fix It)
            </h1>
            <p style={{ color: 'rgba(238,239,226,0.75)', fontSize: '1rem', lineHeight: '1.7' }}>
              Smoke spilling off the line? Work through the five common causes of weak hood draw in order, from the filters you can pull yourself to the problems that need a technician on the roof.
            </p>
          </div>
        </div>

        <div style={{ background: 'var(--white)', padding: '64px 0' }}>
          <div className="container" style={{ maxWidth: '760px' }}>

            <div style={{ background: 'var(--off-white)', border: '1px solid var(--gray-light)', borderRadius: '8px', padding: '28px 32px', marginBottom: '48px' }}>
              <p style={{ fontFamily: 'var(--font-display)', fontSize: '0.75rem', fontWeight: 800, textTransform: 'uppercase', letterSpacing: '0.1em', color: 'var(--rust)', marginBottom: '16px' }}>In This Guide</p>
              <ol style={{ margin: 0, paddingLeft: '20px' }}>
                {tocItems.map(item => (
                  <li key={item.href} style={{ marginBottom: '8px' }}>
                    <a href={item.href} style={{ color: 'var(--true-blue)', fontSize: '0.92rem', fontWeight: 600, textDecoration: 'none' }}>{item.label}</a>
                  </li>
                ))}
              </ol>
            </div>

            <p style={{ fontSize: '0.95rem', color: 'var(--gray-text)', lineHeight: '1.8', marginBottom: '24px' }}>
              Smoke rolling out from under the hood. Cooks wiping their eyes on the line. A dining room that smells like the fryer by seven. When a kitchen hood stops pulling smoke, everybody feels it, and the first instinct is to guess. Somebody blames the filters. Somebody blames the fan. Somebody calls the landlord.
            </p>
            <p style={{ fontSize: '0.95rem', color: 'var(--gray-text)', lineHeight: '1.8', marginBottom: '24px' }}>
              Growing up working in restaurants, I watched crews push through entire shifts with a hood that barely moved air because nobody knew where to start. The truth is that weak draw almost always comes down to one of five causes, and you can check them in order, starting with the easiest.
            </p>
            <p style={{ fontSize: '0.95rem', color: 'var(--gray-text)', lineHeight: '1.8', marginBottom: '48px' }}>
              This guide walks through each one: loaded baffle filters, grease buildup in the plenum and duct run, a slipping or broken rooftop fan belt, a failing fan motor, and makeup air that is off or out of balance. For each cause you get the symptoms to look for, what your staff can safely check, and the point where it needs an NFPA 96 certified technician. Work through it top to bottom and you will usually know what is wrong before anyone climbs a ladder.
            </p>

            {introSections.map(s => renderSection(s))}

            {causes.map(c => (
              <div key={c.id} style={{ marginBottom: '16px' }}>
                <h2 id={c.id} style={h2Style}>{c.title}</h2>
                {c.paras.map(t => (
                  <p key={t.slice(0, 40)} style={bodyP}>{t}</p>
                ))}
                <div style={{ background: 'var(--off-white)', border: '1px solid var(--gray-light)', borderRadius: '8px', padding: '24px', marginBottom: '16px' }}>
                  <p style={boxLabel}>What you will notice</p>
                  <ul style={{ listStyle: 'none', padding: 0, margin: 0 }}>
                    {c.symptoms.map(item => (
                      <li key={item.slice(0, 40)} style={boxLi}>
                        <span style={{ color: 'var(--rust)', fontWeight: 700, flexShrink: 0 }}>→</span>{item}
                      </li>
                    ))}
                  </ul>
                </div>
                <div style={{ background: 'var(--off-white)', border: '1px solid var(--gray-light)', borderRadius: '8px', padding: '24px', marginBottom: '16px' }}>
                  <p style={boxLabel}>What your staff can safely check</p>
                  <ul style={{ listStyle: 'none', padding: 0, margin: 0 }}>
                    {c.staff.map(item => (
                      <li key={item.slice(0, 40)} style={boxLi}>
                        <span style={{ color: 'var(--rust)', fontWeight: 700, flexShrink: 0 }}>✓</span>{item}
                      </li>
                    ))}
                  </ul>
                </div>
                <div style={{ background: 'var(--off-white)', border: '1px solid var(--gray-light)', borderLeft: '4px solid var(--rust)', borderRadius: '8px', padding: '24px', marginBottom: '20px' }}>
                  <p style={{ fontFamily: 'var(--font-display)', fontSize: '0.85rem', fontWeight: 800, textTransform: 'uppercase', color: 'var(--rust)', marginBottom: '8px' }}>When to call a technician</p>
                  <p style={{ fontSize: '0.88rem', color: 'var(--charcoal)', lineHeight: '1.7', margin: 0 }}>{c.tech}</p>
                </div>
                <div style={{ height: '24px' }} />
              </div>
            ))}

            {renderSection(otherCapture)}

            <div style={{ marginBottom: '16px' }}>
              <h2 id={whenToCall.id} style={h2Style}>{whenToCall.title}</h2>
              <p style={bodyP}>
                Here is the short version. Your staff can safely handle the switches, one breaker reset, the filters, the paper towel test, and noticing what changed in the room. That covers a big share of weak draw problems and costs nothing but a few minutes.
              </p>
              <p style={bodyP}>
                Everything above the filters belongs to a technician. The plenum, the duct run, the rooftop fan, the belt, and the motor all involve heights, live electrical, sharp edges, and heavy grease. Opening a fan without locking out the power is how people get hurt. Scraping a plenum without reaching the duct just pushes grease somewhere you cannot see.
              </p>
              <p style={bodyP}>
                If the filters are clean and the draw is still weak, the most common answer is grease further up the line. A <Link href="/services/hood-cleaning" style={{ color: 'var(--rust)', fontWeight: 600 }}>full system cleaning from the canopy to the rooftop fan</Link> removes that restriction, and an NFPA 96 certified technician gets eyes on the belt, the fan wheel, and the hinge while the system is open and tells you what else needs attention.
              </p>
              <p style={bodyP}>
                If the fan is not turning at all, the breaker keeps tripping, or every hood in the building went weak at once, call right away and describe what you already checked. That information saves time on the roof. We offer same day and emergency service across San Diego County when a hood goes down in the middle of service.
              </p>
              <div style={{ height: '24px' }} />
            </div>

            {renderSection(keepPulling)}

            <div style={{ background: 'var(--rust)', borderRadius: '8px', padding: '32px', marginBottom: '48px', textAlign: 'center' }}>
              <p style={{ fontFamily: 'var(--font-display)', fontSize: '1.1rem', fontWeight: 900, textTransform: 'uppercase', color: 'var(--off-white)', marginBottom: '8px' }}>Hood Still Not Pulling?</p>
              <p style={{ fontSize: '0.9rem', color: 'rgba(238,239,226,0.8)', lineHeight: '1.6', marginBottom: '24px' }}>Tell us what you checked and we will take it from there. NFPA 96 certified, same day service available across San Diego County.</p>
              <div style={{ display: 'flex', gap: '16px', justifyContent: 'center', flexWrap: 'wrap' }}>
                <a href="tel:8583612570" style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', background: 'var(--off-white)', color: 'var(--rust)', fontFamily: 'var(--font-display)', fontWeight: 900, textTransform: 'uppercase', fontSize: '1rem', padding: '12px 24px', borderRadius: '4px', textDecoration: 'none' }}>📞 (858) 361-2570</a>
                <a href="https://api.leadconnectorhq.com/widget/bookings/corehoodcleaning" style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', background: 'transparent', color: 'var(--off-white)', fontFamily: 'var(--font-display)', fontWeight: 900, textTransform: 'uppercase', fontSize: '0.9rem', padding: '12px 24px', borderRadius: '4px', border: '2px solid rgba(238,239,226,0.5)', textDecoration: 'none' }}>Book Online</a>
              </div>
            </div>

            <h2 id="faq" style={{ fontFamily: 'var(--font-display)', fontSize: '1.6rem', fontWeight: 900, textTransform: 'uppercase', color: 'var(--black)', marginBottom: '24px' }}>Frequently Asked Questions</h2>
            {faqs.map(faq => (
              <div key={faq.q} style={{ borderBottom: '1px solid var(--gray-light)', padding: '20px 0' }}>
                <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1rem', fontWeight: 800, textTransform: 'uppercase', color: 'var(--black)', marginBottom: '10px', lineHeight: '1.4' }}>{faq.q}</h3>
                <p style={{ fontSize: '0.92rem', color: 'var(--gray-text)', lineHeight: '1.8', margin: 0 }}>{faq.a}</p>
              </div>
            ))}

            <div style={{ borderTop: '1px solid var(--gray-light)', paddingTop: '32px', marginTop: '40px' }}>
              <p style={{ fontFamily: 'var(--font-display)', fontSize: '0.8rem', fontWeight: 800, textTransform: 'uppercase', letterSpacing: '0.08em', color: 'var(--gray-text)', marginBottom: '16px' }}>Related Reading</p>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                <Link href="/blog/exhaust-fan-cleaning-san-diego" style={{ fontSize: '0.9rem', color: 'var(--rust)', textDecoration: 'none' }}>→ Exhaust Fan Cleaning San Diego: Rooftop Fan Service for Commercial Kitchens</Link>
                <Link href="/blog/kitchen-exhaust-duct-cleaning-san-diego" style={{ fontSize: '0.9rem', color: 'var(--rust)', textDecoration: 'none' }}>→ Kitchen Exhaust Duct Cleaning San Diego: What Happens Above the Hood</Link>
                <Link href="/blog/what-happens-during-hood-cleaning" style={{ fontSize: '0.9rem', color: 'var(--rust)', textDecoration: 'none' }}>→ What Actually Happens During a Commercial Hood Cleaning?</Link>
                <Link href="/blog/how-often-should-restaurant-hood-be-cleaned" style={{ fontSize: '0.9rem', color: 'var(--rust)', textDecoration: 'none' }}>→ How Often Should a Restaurant Hood Be Cleaned? (NFPA 96 Guide)</Link>
              </div>
            </div>

          </div>
        </div>
      </article>

      <Footer />
    </>
  )
}
