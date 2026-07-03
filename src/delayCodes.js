//ttc delay codes with plain names. the code is what the model uses, the label is what we show.
export const DELAY_CODE_GROUPS = [
  {
    category: "Train doors",
    codes: [
      { code: "EUDO", label: "Door problem (equipment)" },
      { code: "EUTRD", label: "Door problem (cab door)" },
      { code: "EUOPO", label: "Door problem (monitoring, equipment)" },
      { code: "MUD", label: "Door problem (held or blocked by customer)" },
      { code: "MUDD", label: "Door problem (blocked by debris)" },
      { code: "MUODC", label: "Door problem (overhead contact)" },
      { code: "PUOPO", label: "Door problem (monitoring, communications)" },
      { code: "TUDOE", label: "Door problem (opened in error)" },
    ],
  },
  {
    category: "Brakes & mechanical parts",
    codes: [
      { code: "EUBK", label: "Mechanical problem (brakes)" },
      { code: "EUBO", label: "Mechanical problem (body or frame)" },
      { code: "EUCA", label: "Mechanical problem (compressed air)" },
      { code: "EUCO", label: "Mechanical problem (couplers)" },
      { code: "EUTR", label: "Mechanical problem (wheels)" },
      { code: "EUVE", label: "Work vehicle problem" },
    ],
  },
  {
    category: "Engine & speed",
    codes: [
      { code: "EUPI", label: "Mechanical problem (propulsion)" },
      { code: "EUTM", label: "Mechanical problem (traction motors)" },
      { code: "EUCH", label: "Mechanical problem (motor power control)" },
      { code: "EUSC", label: "Mechanical problem (speed control)" },
    ],
  },
  {
    category: "Electrical & air conditioning",
    codes: [
      { code: "EUAC", label: "Air conditioning problem" },
      { code: "EUAL", label: "Electrical problem (AC system)" },
      { code: "EUHV", label: "Electrical problem (high voltage)" },
      { code: "EULV", label: "Electrical problem (low voltage)" },
      { code: "EULT", label: "Lighting problem" },
      { code: "EUTL", label: "Electrical problem (train wiring)" },
      { code: "EUVA", label: "Warning alarm problem" },
    ],
  },
  {
    category: "Other train equipment",
    codes: [
      { code: "EUECD", label: "Mechanical problem (line mechanic)" },
      { code: "EUME", label: "Maintenance error" },
      { code: "EUNEA", label: "No train available" },
      { code: "EUO", label: "Mechanical problem (other)" },
      { code: "EUOE", label: "Equipment staff error" },
      { code: "EUYRD", label: "Train yard problem" },
    ],
  },
  {
    category: "Automatic train control",
    codes: [
      { code: "EUATC", label: "Signal problem (ATC equipment)" },
      { code: "MUATC", label: "Signal problem (ATC project)" },
      { code: "PUATC", label: "Signal problem (ATC)" },
      { code: "TUATC", label: "Signal problem (ATC, operator related)" },
    ],
  },
  {
    category: "Medical & injuries",
    codes: [
      { code: "MUI", label: "Injured or ill customer (on train, taken to hospital)" },
      { code: "MUIE", label: "Injured employee" },
      { code: "MUIR", label: "Injured or ill customer (on train, aid refused)" },
      { code: "MUIRS", label: "Injured or ill customer (in station, aid refused)" },
      { code: "MUIS", label: "Injured or ill customer (in station, taken to hospital)" },
      { code: "MUPR1", label: "Personal injury at track level" },
    ],
  },
  {
    category: "Fire & smoke",
    codes: [
      { code: "MUFS", label: "Fire or smoke (external source)" },
      { code: "MUPLA", label: "Fire or smoke at track level (minor)" },
      { code: "MUPLB", label: "Fire or smoke (TTC source)" },
      { code: "MUPLC", label: "Fire or smoke (major)" },
    ],
  },
  {
    category: "Assault & crime",
    codes: [
      { code: "SUAE", label: "Assault (employee involved)" },
      { code: "SUAP", label: "Assault (customer involved)" },
      { code: "SUROB", label: "Robbery" },
      { code: "SUSA", label: "Sexual assault" },
    ],
  },
  {
    category: "Disturbances & threats",
    codes: [
      { code: "SUBT", label: "Bomb threat" },
      { code: "SUDP", label: "Disorderly customer" },
      { code: "SUG", label: "Graffiti or vandalism" },
      { code: "SUSP", label: "Suspicious package" },
      { code: "SUUT", label: "Unauthorized person at track level" },
      { code: "SUPOL", label: "Police investigation" },
      { code: "SUO", label: "Security incident" },
    ],
  },
  {
    category: "Alarms & passenger assistance",
    codes: [
      { code: "SUCOL", label: "Collector booth alarm" },
      { code: "SUEAS", label: "Station emergency alarm" },
      { code: "MUPAA", label: "Passenger assistance alarm" },
    ],
  },
  {
    category: "Signal equipment",
    codes: [
      { code: "PUCSC", label: "Signal problem (control)" },
      { code: "PUSI", label: "Signal problem" },
      { code: "PUSTS", label: "Signal problem (trackside stop)" },
      { code: "PUSBE", label: "Signal problem (beacon)" },
      { code: "PUSWZ", label: "Signal problem (work zone)" },
      { code: "PUTSC", label: "Signal problem (track control)" },
    ],
  },
  {
    category: "Signal control systems",
    codes: [
      { code: "PUCBI", label: "Signal problem (central computer)" },
      { code: "PUCSS", label: "Signal problem (central system)" },
      { code: "PUSLC", label: "Signal problem (line controller)" },
      { code: "PUSZC", label: "Signal problem (zone controller)" },
      { code: "PUSIO", label: "Signal problem (interface)" },
    ],
  },
  {
    category: "Track switches & circuits",
    codes: [
      { code: "PUSSW", label: "Track switch problem (signal side)" },
      { code: "PUTSM", label: "Track switch problem" },
      { code: "PUSTC", label: "Signal problem (track circuit)" },
      { code: "PUTTC", label: "Track circuit problem (bolts or bonding)" },
      { code: "PUSAC", label: "Train detection problem" },
    ],
  },
  {
    category: "Track, rails & debris",
    codes: [
      { code: "PUTR", label: "Track or rail problem" },
      { code: "PUTS", label: "Tunnel or structure problem" },
      { code: "PUTIJ", label: "Track or rail problem (joint)" },
      { code: "PUTD", label: "Debris at track level" },
      { code: "PUTDN", label: "Debris at track level (unavoidable)" },
      { code: "PUTWZ", label: "Track problem (work zone)" },
    ],
  },
  {
    category: "Other track & signal issues",
    codes: [
      { code: "PUTO", label: "Track or signal problem (other)" },
      { code: "PUTOE", label: "Track or signal problem (staff)" },
      { code: "PUTCD", label: "Track or signal problem (contractor)" },
      { code: "PUSO", label: "Engineering issue (other)" },
    ],
  },
  {
    category: "Power supply",
    codes: [
      { code: "PUSTP", label: "Power problem" },
      { code: "PUTTP", label: "Power problem (third rail)" },
      { code: "PUSCA", label: "Power problem (monitoring)" },
    ],
  },
  {
    category: "Radio & communications",
    codes: [
      { code: "PUDCS", label: "Communications problem (data network)" },
      { code: "PUSCR", label: "Communications problem (train radio)" },
      { code: "PUSRA", label: "Communications problem (radio system)" },
      { code: "PUSEA", label: "Communications problem (announcements)" },
    ],
  },
  {
    category: "Stations, escalators & elevators",
    codes: [
      { code: "PUMO", label: "Station problem (other)" },
      { code: "PUMST", label: "Stairway incident" },
      { code: "PUMEL", label: "Elevator or escalator out of service" },
    ],
  },
  {
    category: "Operator actions",
    codes: [
      { code: "TUNIP", label: "Operator not in position" },
      { code: "TUOS", label: "Train overshot the platform" },
      { code: "TUMVS", label: "Operator passed a signal" },
      { code: "TUSC", label: "Operator overspeed" },
      { code: "TUOPO", label: "One-person operation (operator)" },
      { code: "TUSET", label: "Train controls shut down improperly" },
    ],
  },
  {
    category: "Staffing & crew",
    codes: [
      { code: "MUESA", label: "No operator available" },
      { code: "MUNOA", label: "No operator available (other)" },
      { code: "TUNOA", label: "No operator available (transportation)" },
      { code: "TUS", label: "Crew unable to maintain schedule" },
      { code: "TUSUP", label: "Supervisor error" },
      { code: "MUCL", label: "Clerk related" },
      { code: "MUTD", label: "Training related" },
    ],
  },
  {
    category: "Train movement & control",
    codes: [
      { code: "TUCC", label: "Transit control issue" },
      { code: "TUML", label: "Train held on mainline" },
      { code: "TUKEY", label: "Two control keys activated" },
      { code: "TUO", label: "Operational issue (other)" },
      { code: "MUSC", label: "Speed restriction" },
    ],
  },
  {
    category: "Weather",
    codes: [
      { code: "MUWEA", label: "Weather" },
      { code: "MUFM", label: "Major unforeseen event" },
      { code: "PUSIS", label: "Weather (signals or track)" },
      { code: "PUTIS", label: "Ice or snow" },
      { code: "TUST", label: "Storm service" },
    ],
  },
  {
    category: "Staff disputes",
    codes: [
      { code: "MULD", label: "Labour disruption" },
      { code: "MUWR", label: "Work refusal" },
      { code: "MUTO", label: "Staff issue (not chargeable)" },
    ],
  },
  {
    category: "Other",
    codes: [
      { code: "MUEC", label: "Engineering or construction issue" },
      { code: "MUSAN", label: "Unsanitary vehicle" },
      { code: "MUGD", label: "General delay" },
      { code: "MUO", label: "Other" },
    ],
  },
];

//code -> {label, category}, quick lookup
export const CODE_INFO = Object.fromEntries(
  DELAY_CODE_GROUPS.flatMap((g) =>
    g.codes.map((c) => [c.code, { label: c.label, category: g.category }])
  )
);
