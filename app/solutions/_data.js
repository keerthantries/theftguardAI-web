export const SOLUTIONS = [
  {
    slug: "retail-theft-detection",
    label: "Retail theft detection",
    title: "Retail Theft Detection with AI CCTV Analytics | DarshaAI",
    description:
      "Retail theft detection on your existing CCTV. DarshaAI flags concealment, cart walkouts and billing gaps, then sends an evidence clip to staff in seconds.",
    h1: "Retail Theft Detection That Acts Before Stock Leaves the Store",
    lede: "Retail theft rarely looks dramatic on camera. It looks like a hand slipping an item into a bag, a trolley leaving through a side door, or a barcode that never gets scanned. DarshaAI watches those ordinary moments on the cameras you already own and turns the ones that matter into a clear alert with a short video clip.",
    sections: [
      {
        h2: "Why shrink hides in plain sight",
        paras: [
          "Most store losses are not captured by a dramatic break-in. They happen during normal trading hours, in crowded aisles, while staff are busy with customers. A shopper pauses at a shelf, checks the aisle, and moves on with an item tucked into a pocket. Another walks out with a full trolley through a quiet exit. A third passes through checkout with a bag that was never scanned. Each event is small, quick and easy to miss on a wall of monitors.",
          "The result is that teams only discover the loss at stock count, long after the footage has scrolled out of reach. Reviewing hours of video to find one incident is slow and expensive. DarshaAI changes the order of events. It reviews the live feed continuously, flags the behaviour that matches a known risk pattern, and delivers the moment to your team while the customer is still in or near the store.",
        ],
      },
      {
        h2: "What DarshaAI looks for on the shop floor",
        paras: [
          "The platform is built around the loss patterns that retail teams already know, expressed as detection modules you can switch on for each store. You choose the modules that match your format, and the system applies them to the cameras that cover the relevant zones.",
        ],
        subs: [
          {
            h3: "Concealment and pocketing",
            paras: [
              "The system watches hand-to-pocket, hand-to-bag and hand-to-waist movement near shelves and display units. When the motion suggests an item has been concealed, it raises an alert with a clip that shows the approach, the action and the exit. Staff can confirm or reject the alert, which helps the model learn the normal behaviour of that specific aisle.",
            ],
          },
          {
            h3: "Billing gaps and cart walkouts",
            paras: [
              "At checkout, DarshaAI compares what the camera sees with the moment items pass the counter. It flags carts that leave the store without a matching billing event, and highlights cases where an item appears to bypass the scanner. It also watches side exits and loading areas for trolleys that should not be there outside the expected workflow.",
            ],
          },
          {
            h3: "Restricted zones and after-hours activity",
            paras: [
              "Stockrooms, cash offices and staff-only corridors can be marked as protected areas on the live view. Any movement inside those zones outside approved hours, or by someone who should not be there, becomes an alert. This gives a small security team coverage across a large floor without adding patrols.",
            ],
          },
        ],
      },
      {
        h2: "From alert to evidence in seconds",
        paras: [
          "Every alert carries a short clip with the time, camera name and location. The same alert reaches the dashboard and the mobile app, so a floor supervisor can act without returning to a control room. The clip is the evidence. There is no need to search a recorder or scrub through a timeline while the situation is still developing.",
          "Alerts can be routed to the right person for the shift, and every confirmation or rejection is recorded. Over time the pattern library reflects your store rather than a generic template. Managers can review the log at the end of the day and see which zones generate useful alerts and which need a camera angle or a zone boundary adjusted.",
        ],
      },
      {
        h2: "A pilot that fits your existing stores",
        paras: [
          "DarshaAI connects to IP cameras and recorders over RTSP or ONVIF, so there is no new camera hardware to buy. Setup starts with a short review of image quality and camera angles, because both affect accuracy. Zones are then marked on the live view for shelves, counters and staff areas, and the team agrees which modules matter for the first phase.",
          "Processing runs on site, which keeps the system working when the internet connection drops. Alerts and clips sync to the cloud when the link returns. Access is role-based, and footage stays on your network unless you choose cloud sync. Most stores reach a working pilot in days rather than weeks, because the only thing being added is intelligence on top of the cameras that are already installed.",
        ],
      },
    ],
    faqs: [
      {
        q: "Do we need to replace our current cameras?",
        a: "No. DarshaAI works with existing IP cameras and recorders over RTSP or ONVIF. We review image quality and angles during setup, because placement affects what the system can reliably detect.",
      },
      {
        q: "Will staff get a video clip with each alert?",
        a: "Yes. Each alert includes a short clip with the time, camera and location, so the person responding can see what happened before they act.",
      },
      {
        q: "Does it work when the internet is down?",
        a: "Processing runs on site, so detection continues offline. Alerts and clips sync to the cloud when the connection returns.",
      },
    ],
    related: [
      "cctv-ai-analytics",
      "supermarket-loss-prevention",
      "pharmacy-shoplifting-prevention",
    ],
  },
  {
    slug: "cctv-ai-analytics",
    label: "CCTV AI analytics",
    title: "CCTV AI Analytics for Loss Prevention Teams | DarshaAI",
    description:
      "CCTV AI analytics that turn existing cameras into a loss prevention layer. Detect concealment, billing gaps and zone breaches with clips sent to your team.",
    h1: "CCTV AI Analytics That Turn Existing Cameras Into Loss Prevention",
    lede: "Your cameras already record everything. The problem is that nobody can watch everything at once. CCTV AI analytics closes that gap by reading the live feed, recognising the patterns that lead to loss, and sending the relevant moment to a person who can act on it.",
    sections: [
      {
        h2: "What CCTV AI analytics actually does",
        paras: [
          "A conventional CCTV system is a recording tool. It stores footage and waits for someone to review it after an incident. Analytics changes the camera from a passive recorder into an active sensor. The system looks at movement, posture, object interaction and zone boundaries, then compares what it sees with the risk patterns configured for that site.",
          "DarshaAI applies this to retail stores, pharmacies, warehouses and hospitality spaces. The output is not a dashboard full of raw detections. It is a short, ranked list of events that deserve attention, each with a video clip and the context needed to decide what to do next. Teams spend their time responding instead of searching.",
        ],
      },
      {
        h2: "Built on the cameras you already own",
        paras: [
          "The platform connects to IP cameras and recorders over RTSP or ONVIF. Existing image quality and camera placement matter, so setup begins with a practical review of what each camera can see. Wide overhead views of shelves work well for concealment detection. Counters need a clear line of sight to hands and bags. Perimeter cameras need stable framing.",
        ],
        subs: [
          {
            h3: "On-site processing",
            paras: [
              "Video is processed on site rather than streamed continuously to a remote server. This keeps bandwidth use low and keeps detection running when the internet connection is interrupted. When the link returns, alerts and clips sync to the cloud so the record stays complete.",
            ],
          },
          {
            h3: "Role-based access",
            paras: [
              "Access is controlled by role. A store manager sees their store, a regional lead sees the branches they own, and the control room sees the group view. Footage stays on your network unless you choose to enable cloud sync.",
            ],
          },
        ],
      },
      {
        h2: "The signals that matter to a loss prevention team",
        paras: [
          "DarshaAI ships with modules for the events that repeatedly appear in shrink reports and incident logs. Concealment and pocketing cover the moment an item disappears into clothing or a bag. Billing gaps cover the mismatch between items on the counter and items that pass the scanner. Cart and trolley walkouts cover exits that bypass checkout.",
          "Zone modules cover stockrooms, cash offices, loading bays and other restricted areas. Loitering and dwell detection highlight unusual time spent near high-value displays. Queue and flow modules flag bottlenecks that create both service problems and theft opportunities. Each module can be enabled per store, so a small format is not forced to manage settings designed for a warehouse.",
        ],
      },
      {
        h2: "What a useful alert looks like",
        paras: [
          "An alert is only useful if it arrives quickly and carries enough context to act. DarshaAI sends the camera name, time, location and a short clip in one notification. The clip shows the approach, the action and the exit, so the reviewer does not need to open a separate recorder. The same event appears in the dashboard log for later review.",
          "Staff can mark an alert as reviewed or as a false alarm. Those decisions feed back into the system and help tune sensitivity for that store. Over a pilot, the mix of alerts should become more relevant, and the team should spend less time dismissing noise. That feedback loop is the difference between a demo and a tool that earns a place in daily operations.",
        ],
      },
      {
        h2: "Start with one site, then scale",
        paras: [
          "A pilot usually starts with a single store and a small set of modules. The goal is to prove detection quality on real footage before expanding. Setup covers camera review, zone marking, module selection and a short calibration period. Because nothing is being replaced, the project does not depend on a hardware rollout.",
          "Once the first site is working, adding another store is mostly a configuration exercise. The same dashboard covers every branch, with permissions that match your operating model. Teams keep one view of alerts, one evidence trail and one place to review how the system is performing.",
        ],
      },
    ],
    faqs: [
      {
        q: "Is this a replacement for our VMS or recorder?",
        a: "No. DarshaAI sits alongside your existing recording setup and reads the camera feeds. Your recorder keeps doing its job while analytics adds detection and alerting on top.",
      },
      {
        q: "How much bandwidth does it use?",
        a: "Processing runs on site, so video does not need to be streamed continuously to the cloud. Alerts and short clips sync when a connection is available.",
      },
      {
        q: "Can we choose which modules run in each store?",
        a: "Yes. Modules are enabled per store, so a supermarket, a pharmacy and a warehouse can each run the detections that match their layout and risk profile.",
      },
    ],
    related: [
      "retail-theft-detection",
      "warehouse-security-ai",
      "supermarket-loss-prevention",
    ],
  },
  {
    slug: "supermarket-loss-prevention",
    label: "Supermarket loss prevention",
    title: "Supermarket Loss Prevention with AI CCTV | DarshaAI",
    description:
      "Supermarket loss prevention for busy aisles and checkouts. DarshaAI spots concealment, cart walkouts and billing gaps, then alerts staff with evidence clips.",
    h1: "Supermarket Loss Prevention Without Replacing a Single Camera",
    lede: "A supermarket is one of the hardest environments for loss prevention. Aisles are crowded, checkouts are fast, and the same team is expected to serve customers and watch for theft. DarshaAI adds a second pair of eyes to the cameras already on the ceiling, focused on the moments that turn into shrink.",
    sections: [
      {
        h2: "Why supermarkets lose stock in plain view",
        paras: [
          "High footfall creates cover. A shopper can handle several items, move between aisles and leave without anyone noticing a missing packet or a concealed bottle. Trolleys leave through entrances that are busy with incoming customers. At the checkout, a rushed scan or a bag placed over the counter can hide an item that never enters the bill.",
          "These events are not rare, and they are not limited to one aisle. They are distributed across the store and across the day. A small security team cannot watch every camera, and a manager cannot review footage every evening. The gap between what the cameras record and what the team can act on is where the loss lives.",
        ],
      },
      {
        h2: "Detection tuned for grocery layouts",
        paras: [
          "DarshaAI is configured around the zones that matter in a supermarket: aisle shelves, the checkout lane, the service desk, the stockroom door and the loading bay. Zones are drawn on the live view, so the system knows which camera is looking at which part of the store.",
        ],
        subs: [
          {
            h3: "Concealment in dense aisles",
            paras: [
              "Shelves stacked with similar products make concealment easy to miss. The system watches hand movement near pockets, bags and waistbands, and flags the motions that suggest an item has been taken rather than returned. Overhead and shelf-level cameras both contribute, depending on the aisle layout.",
            ],
          },
          {
            h3: "Checkout and cart walkouts",
            paras: [
              "At the till, the system looks for items that pass the counter without a matching scan and for trolleys that leave through an exit without a billing event. It also highlights unusually large gaps between scanned items, which can indicate a skipped barcode or a sweethearting pattern.",
            ],
          },
          {
            h3: "Queue and aisle pressure",
            paras: [
              "Long queues create distraction, and distraction creates opportunity. Queue detection flags lanes that exceed a set threshold so staff can open another till before the pressure turns into walkouts. The same alerts help protect service quality during peak hours.",
            ],
          },
        ],
      },
      {
        h2: "Getting the alert to the right person",
        paras: [
          "A detection is only valuable if it reaches someone who can respond. Alerts go to the dashboard and to the mobile app, with the camera name, time and a short clip. A floor supervisor can check the aisle while the shopper is still nearby. A duty manager can review the log from the back office.",
          "The system also records how each alert was handled. Confirmed events and false alarms both help tune the store. If an aisle produces repeated false alarms because of a reflective shelf or an awkward angle, the team can adjust the zone or the camera instead of living with noise.",
        ],
      },
      {
        h2: "A practical rollout for a grocery chain",
        paras: [
          "Start with one store and the modules that match its biggest known losses. Review the cameras that cover those zones, mark the boundaries and run a short calibration period. Staff learn what a useful alert looks like, and managers learn which parts of the day need the most attention.",
          "When the first store is stable, repeat the configuration for the next branch. Because DarshaAI works with existing cameras, expansion does not wait for a hardware order. The dashboard gives head office a single view of alerts across stores while each branch keeps the access it needs.",
        ],
      },
    ],
    faqs: [
      {
        q: "Can it tell the difference between a shopper and a staff member?",
        a: "The system is configured around zones and behaviour rather than identity. Staff-only areas and after-hours rules help separate normal staff activity from a risk event, and alerts can be routed to the right reviewer.",
      },
      {
        q: "Will it work in a store with older cameras?",
        a: "It depends on image quality and angle. DarshaAI connects over RTSP or ONVIF, and setup includes a review of what each camera can see before detection is enabled.",
      },
      {
        q: "Do we need staff to watch a live wall of monitors?",
        a: "No. Alerts arrive on the dashboard and mobile app with a clip attached. The team responds to specific events instead of monitoring every screen.",
      },
    ],
    related: [
      "retail-theft-detection",
      "cctv-ai-analytics",
      "pharmacy-shoplifting-prevention",
    ],
  },
  {
    slug: "warehouse-security-ai",
    label: "Warehouse security AI",
    title: "Warehouse Security AI for Cargo and Access | DarshaAI",
    description:
      "Warehouse security AI for docks, perimeters and restricted zones. DarshaAI watches existing CCTV and alerts your team to access breaches and cargo risks.",
    h1: "Warehouse Security AI for Docks, Perimeters and Restricted Zones",
    lede: "A warehouse has long sight lines, large blind spots and a steady flow of people, vehicles and stock. Guards cannot be everywhere, and a single unverified dock movement can be expensive. DarshaAI applies AI to the cameras already installed, so the site keeps watching even when the team is stretched.",
    sections: [
      {
        h2: "The security gaps a large site creates",
        paras: [
          "Warehouse risk is rarely a single dramatic event. It is a gate left open, a pallet moved outside its staging area, a vehicle at the dock longer than expected, or a person entering a zone they have no reason to be in. Each event is brief and easy to normalise. Over a month, the small exceptions add up to missing stock and unclear accountability.",
          "Camera coverage is usually good, but review is manual. A supervisor cannot watch every feed, and investigating a discrepancy means pulling footage after the fact. The site needs detection that works in real time and produces a record that can be reviewed without scrubbing through hours of video.",
        ],
      },
      {
        h2: "Where DarshaAI adds coverage",
        paras: [
          "The system is configured around the physical workflow of the site rather than a generic camera list. Loading bays, staging lanes, perimeter fences, staff entrances, high-value cages and vehicle routes each get their own zone and rules.",
        ],
        subs: [
          {
            h3: "Dock and loading bay monitoring",
            paras: [
              "DarshaAI watches activity at each dock and flags movements outside the expected window. A trailer that stays connected after the scheduled departure, or cargo that moves before the paperwork is cleared, becomes an event with a clip. The goal is to catch exceptions while the vehicle is still on site.",
            ],
          },
          {
            h3: "Restricted zone and perimeter alerts",
            paras: [
              "Fences, gates, chemical stores and high-value cages can be marked as protected areas. Movement inside those boundaries outside approved hours raises an alert. This extends the reach of a small security team across a large perimeter without adding patrol routes.",
            ],
          },
          {
            h3: "Vehicle and pedestrian flow",
            paras: [
              "The system can flag vehicles in pedestrian areas or people in vehicle lanes, which is both a security and a safety concern. It can also highlight unusual dwell time near a dock or a staging area, giving supervisors a chance to check before a problem becomes a loss.",
            ],
          },
        ],
      },
      {
        h2: "Alerts and evidence for shift teams",
        paras: [
          "Every alert carries the camera, time, zone and a short clip. The security desk can review the event immediately, and a supervisor can confirm or reject it from the dashboard. The same log supports an investigation later, because the clip is already attached to the event rather than buried in a recorder.",
          "Role-based access matters on a site with contractors and multiple shifts. The control room sees the full site, a shift lead sees the zones they own, and access to footage is limited to the people who need it. Video stays on the local network unless cloud sync is enabled.",
        ],
      },
      {
        h2: "Running offline and scaling across sites",
        paras: [
          "Warehouses often sit on connections that are less reliable than a retail store. DarshaAI processes video on site, so detection continues when the link drops. Alerts and clips sync when the connection returns, which means a brief outage does not create a blind spot in the record.",
          "For operators with several sites, the dashboard can present each location in the same way. A pilot at one warehouse proves detection quality on real dock and perimeter footage. Expanding to another site is then a matter of repeating the zone setup and choosing the modules that fit that location.",
        ],
      },
    ],
    faqs: [
      {
        q: "Can it monitor both security and safety events?",
        a: "Yes. The same cameras and zones can be used for restricted access, dock activity, vehicle and pedestrian flow, and other safety-related patterns such as blocked walkways.",
      },
      {
        q: "Does it need a stable internet connection?",
        a: "No. Processing runs on site, so detection keeps working during an outage. Alerts and clips sync to the cloud when the connection returns.",
      },
      {
        q: "How are contractors handled?",
        a: "Access is role-based. You decide which people can view which sites and zones, and footage remains on your network unless cloud sync is enabled.",
      },
    ],
    related: [
      "cctv-ai-analytics",
      "retail-theft-detection",
      "supermarket-loss-prevention",
    ],
  },
  {
    slug: "pharmacy-shoplifting-prevention",
    label: "Pharmacy shoplifting prevention",
    title: "Pharmacy Shoplifting Prevention with AI CCTV | DarshaAI",
    description:
      "Pharmacy shoplifting prevention for high-value shelves and medicine vaults. DarshaAI detects concealment and restricted access on your existing CCTV.",
    h1: "Pharmacy Shoplifting Prevention for High-Value Shelves and Vaults",
    lede: "Pharmacies combine compact layouts, high-value products and a small team that is often alone behind the counter. A single shelf sweep or an unattended vault door can outweigh a week of margin. DarshaAI watches the cameras already in place and raises the events that need a person to respond.",
    sections: [
      {
        h2: "Why pharmacy loss is different",
        paras: [
          "A pharmacy does not have the wide aisles of a supermarket or the open floor of a warehouse. Space is tight, shelves are dense, and products are small enough to disappear into a pocket or a handbag. The same staff member may be dispensing prescriptions, handling billing and watching the shop floor at the same time.",
          "High-value categories such as cosmetics, baby care and selected over-the-counter medicines are frequent targets. The medicine vault and the dispensary area add a second risk: access that should be limited to authorised staff. Both problems need coverage that does not depend on someone staring at a monitor.",
        ],
      },
      {
        h2: "Detection for compact retail floors",
        paras: [
          "DarshaAI is configured around the zones that exist in a pharmacy: the OTC shelves, the cosmetics display, the counter, the dispensary door and the vault. Each camera is assigned to a zone, and the rules for that zone are set during setup.",
        ],
        subs: [
          {
            h3: "Shelf sweeps and concealment",
            paras: [
              "The system watches for rapid removal of multiple items from a shelf, as well as hand movement that suggests an item is being pocketed or placed in a bag. Compact layouts benefit from a clear overhead view, and setup includes checking that the camera angle covers the shelf face rather than the top of the unit.",
            ],
          },
          {
            h3: "Vault and dispensary boundaries",
            paras: [
              "The medicine vault and dispensary can be marked as restricted zones. Movement inside those areas outside approved hours, or by someone who is not authorised for that shift, becomes an alert. This supports both theft prevention and basic access discipline.",
            ],
          },
          {
            h3: "Night and lone-worker cover",
            paras: [
              "Late shifts and lone-worker hours are higher risk. The system can apply stricter rules after closing, flag loitering near the counter or entrance, and alert the owner or duty manager when something unusual happens. The alert includes a clip so a remote reviewer can judge the situation quickly.",
            ],
          },
        ],
      },
      {
        h2: "A small team gets a second set of eyes",
        paras: [
          "Pharmacy teams rarely have the luxury of a dedicated security desk. Alerts therefore need to be short, clear and routed to a phone. DarshaAI sends the camera, time and clip to the mobile app, so the pharmacist can check the aisle without leaving the counter.",
          "The dashboard keeps a log for the owner or manager. Confirmed events and false alarms are recorded, and recurring noise from a reflective shelf or a tight angle can be corrected by adjusting the zone. Over time the system reflects the actual layout and rhythm of that pharmacy.",
        ],
      },
      {
        h2: "Setup without disrupting the counter",
        paras: [
          "DarshaAI connects to existing IP cameras over RTSP or ONVIF. During setup, the team reviews image quality, marks the OTC and cosmetics shelves, sets the vault and dispensary boundaries, and chooses the modules that match the store's known losses. Processing runs on site, so the system keeps working if the connection drops.",
          "Because nothing is being replaced, the pilot can start with the cameras and shelving already in place. Access is role-based and footage stays on the local network unless cloud sync is enabled. The first phase is about proving detection quality on real footage before expanding to other branches.",
        ],
      },
    ],
    faqs: [
      {
        q: "Can it watch the medicine vault as well as the shop floor?",
        a: "Yes. The vault and dispensary can be set as restricted zones, with alerts when movement occurs outside approved hours or by someone who is not authorised for that shift.",
      },
      {
        q: "Will it work with cameras behind the counter?",
        a: "It depends on the angle and image quality. Setup includes a review of what each camera can see, and zones are adjusted to the shelf and counter layout.",
      },
      {
        q: "Is footage stored in the cloud?",
        a: "Processing runs on site, and video stays on your network unless you enable cloud sync. Access to alerts and clips is role-based.",
      },
    ],
    related: [
      "retail-theft-detection",
      "supermarket-loss-prevention",
      "cctv-ai-analytics",
    ],
  },
];

export const SOLUTION_MAP = Object.fromEntries(
  SOLUTIONS.map((solution) => [solution.slug, solution]),
);

export function getSolution(slug) {
  return SOLUTION_MAP[slug];
}

export function getRelated(solution) {
  return solution.related
    .map((slug) => SOLUTION_MAP[slug])
    .filter(Boolean);
}
