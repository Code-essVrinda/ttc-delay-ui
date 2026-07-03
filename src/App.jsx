import { useState, useEffect } from "react";
import { predictDelay, checkHealth, API_BASE } from "./api";
import { DELAY_CODE_GROUPS } from "./delayCodes";
import LiveAlerts from "./LiveAlerts";
import "./App.css";

//dropdowns. pick line first, then station and direction depend on it.
const LINES = [
  { value: "YU", label: "Line 1: Yonge-University (YU)" },
  { value: "BD", label: "Line 2: Bloor-Danforth (BD)" },
  { value: "SHP", label: "Line 4: Sheppard (SHP)" },
];
//line 1 goes north-south, lines 2 and 4 go east-west
const BOUNDS_BY_LINE = {
  YU: [
    { value: "N", label: "North" },
    { value: "S", label: "South" },
  ],
  BD: [
    { value: "E", label: "East" },
    { value: "W", label: "West" },
  ],
  SHP: [
    { value: "E", label: "East" },
    { value: "W", label: "West" },
  ],
};

//stations per line, exact names the model was trained on
const STATIONS_BY_LINE = {
  YU: [
    "FINCH", "NORTH YORK CENTRE", "SHEPPARD-YONGE", "YORK MILLS", "LAWRENCE",
    "EGLINTON", "DAVISVILLE", "ST. CLAIR", "SUMMERHILL", "ROSEDALE",
    "BLOOR-YONGE", "WELLESLEY", "COLLEGE", "TMU", "QUEEN", "KING", "UNION",
    "ST. ANDREW", "OSGOODE", "ST. PATRICK", "QUEEN'S PARK", "MUSEUM",
    "ST. GEORGE", "SPADINA", "DUPONT", "ST. CLAIR WEST", "CEDARVALE",
    "GLENCAIRN", "LAWRENCE WEST", "YORKDALE", "WILSON", "SHEPPARD WEST",
    "DOWNSVIEW PARK", "FINCH WEST", "YORK UNIVERSITY", "PIONEER VILLAGE",
    "HIGHWAY 407", "VAUGHAN METROPOLITAN CENTRE",
  ],
  BD: [
    "KIPLING", "ISLINGTON", "ROYAL YORK", "OLD MILL", "JANE", "RUNNYMEDE",
    "HIGH PARK", "KEELE", "DUNDAS WEST", "LANSDOWNE", "DUFFERIN", "OSSINGTON",
    "CHRISTIE", "BATHURST", "SPADINA", "ST. GEORGE", "BAY", "BLOOR-YONGE",
    "SHERBOURNE", "CASTLE FRANK", "BROADVIEW", "CHESTER", "PAPE", "DONLANDS",
    "GREENWOOD", "COXWELL", "WOODBINE", "MAIN STREET", "VICTORIA PARK",
    "WARDEN", "KENNEDY",
  ],
  SHP: [
    "SHEPPARD-YONGE", "BAYVIEW", "BESSARION", "LESLIE", "DON MILLS",
  ],
};

//date and time now in Toronto, whatever timezone the user is in
function torontoNow() {
  const parts = new Intl.DateTimeFormat("en-CA", {
    timeZone: "America/Toronto",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
    hourCycle: "h23", //24h, stops a weird 24:00 at midnight
  }).formatToParts(new Date());
  const get = (type) => parts.find((p) => p.type === type).value;
  return {
    date: `${get("year")}-${get("month")}-${get("day")}`,
    time: `${get("hour")}:${get("minute")}`,
  };
}

const INITIAL = {
  ...torontoNow(),
  station: "UNION",
  line: "YU",
  bound: "N",
  code: "SUAP",
};

//time is stored as 24h "HH:MM". these switch to/from the 12h picker.
const HOURS = Array.from({ length: 12 }, (_, i) => i + 1);
const MINUTES = Array.from({ length: 60 }, (_, i) => String(i).padStart(2, "0"));

export function parse24(t) {
  const [h, m] = t.split(":");
  const hour = parseInt(h, 10);
  return {
    hour12: hour % 12 === 0 ? 12 : hour % 12,
    minute: m,
    meridiem: hour >= 12 ? "PM" : "AM",
  };
}

export function to24({ hour12, minute, meridiem }) {
  let h = Number(hour12) % 12;
  if (meridiem === "PM") h += 12;
  return `${String(h).padStart(2, "0")}:${minute}`;
}

//which category a code belongs to
export const groupOf = (code) =>
  DELAY_CODE_GROUPS.find((g) => g.codes.some((c) => c.code === code)) ||
  DELAY_CODE_GROUPS[0];

//little train that rides across the top. goes faster while loading.
function Train({ fast }) {
  const cars = [0, 1, 2, 3, 4, 5]; //last one is the engine
  return (
    <div className="track" aria-hidden="true">
      <div className="rail" />
      <div className={`train${fast ? " train-fast" : ""}`}>
        {cars.map((i) => {
          const isEngine = i === cars.length - 1;
          return (
            <div key={i} className={`car${isEngine ? " engine" : ""}`}>
              {isEngine && <span className="headlight" />}
              <span className="window" />
              <span className="window" />
              <span className="window" />
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default function App() {
  //form = the inputs, result = the prediction
  const [form, setForm] = useState(INITIAL);
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [backendUp, setBackendUp] = useState(null); //null = not checked yet

  //check the backend on load so we can warn if it's down
  useEffect(() => {
    checkHealth()
      .then(() => setBackendUp(true))
      .catch(() => setBackendUp(false));
  }, []);

  //update the changed field. if line changed, fix station and direction too.
  function handleChange(e) {
    const { name, value } = e.target;
    setForm((prev) => {
      const next = { ...prev, [name]: value };
      if (name === "line") {
        const bounds = BOUNDS_BY_LINE[value].map((b) => b.value);
        if (!bounds.includes(next.bound)) next.bound = bounds[0];
        const stations = STATIONS_BY_LINE[value];
        if (!stations.includes(next.station)) next.station = stations[0];
      }
      return next;
    });
  }

  //change hour/minute/ampm but keep the stored value in 24h
  function handleTimeChange(part, value) {
    setForm((prev) => ({
      ...prev,
      time: to24({ ...parse24(prev.time), [part]: value }),
    }));
  }

  //set date and time to now
  function setNow() {
    setForm((prev) => ({ ...prev, ...torontoNow() }));
  }

  //pick a category -> jump to its first code so the code stays valid
  function handleMainReasonChange(e) {
    const group = DELAY_CODE_GROUPS.find((g) => g.category === e.target.value);
    setForm((prev) => ({ ...prev, code: group.codes[0].code }));
  }

  async function handleSubmit(e) {
    e.preventDefault(); //stop the page reload
    setLoading(true);
    setError(null);
    setResult(null);
    try {
      const data = await predictDelay(form);
      setResult(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="page">
      <div className="notice" role="note">
        This is not an official TTC website. It is a student project built to
        make people's lives a little easier. The predictions are estimates from
        historical delay data, and the range is right about 9 times out of 10.
        Only TTC subway Lines 1, 2, and 4 are covered.
      </div>

      <div className="container">
        <header className="hero">
          <h1>Predict when your TTC subway delay will clear</h1>
          <p className="tagline">
            Deciding whether to wait it out or find another route? Get a quick
            estimate of when your delay should clear, for Lines 1, 2 and 4.
          </p>
          <Train fast={loading} />
        </header>

        {backendUp === false && (
          <p className="banner banner-error">
            ⚠️ Can't reach the backend at <code>{API_BASE}</code>. Start it with{" "}
            <code>uvicorn app:app --reload</code> in the ttc-delay-api folder.
          </p>
        )}

        <LiveAlerts />

        <h2 className="manual-intro">
          Experiencing a delay and it's not listed here yet? Use the manual tool
          below to find an estimate.
        </h2>

        <form className="card form" onSubmit={handleSubmit}>
        <p className="form-intro">
          Enter an incident and get how long the delay will probably last. The
          range is right about 9 times out of 10.
        </p>
        <div className="grid">
          <label>
            Line
            <select name="line" value={form.line} onChange={handleChange}>
              {LINES.map((l) => (
                <option key={l.value} value={l.value}>{l.label}</option>
              ))}
            </select>
          </label>

          <label>
            Station
            <select name="station" value={form.station} onChange={handleChange}>
              {STATIONS_BY_LINE[form.line].map((name) => (
                <option key={name} value={name}>{name}</option>
              ))}
            </select>
          </label>

          <label>
            Direction
            <select name="bound" value={form.bound} onChange={handleChange}>
              {BOUNDS_BY_LINE[form.line].map((b) => (
                <option key={b.value} value={b.value}>{b.label}</option>
              ))}
            </select>
          </label>

          <label>
            Date
            <input type="date" name="date" value={form.date} onChange={handleChange} required />
          </label>

          <label>
            Time
            <div className="time-picker">
              <select
                aria-label="Hour"
                value={parse24(form.time).hour12}
                onChange={(e) => handleTimeChange("hour12", e.target.value)}
              >
                {HOURS.map((h) => (
                  <option key={h} value={h}>{h}</option>
                ))}
              </select>
              <select
                aria-label="Minute"
                value={parse24(form.time).minute}
                onChange={(e) => handleTimeChange("minute", e.target.value)}
              >
                {MINUTES.map((m) => (
                  <option key={m} value={m}>{m}</option>
                ))}
              </select>
              <select
                aria-label="AM or PM"
                value={parse24(form.time).meridiem}
                onChange={(e) => handleTimeChange("meridiem", e.target.value)}
              >
                <option value="AM">AM</option>
                <option value="PM">PM</option>
              </select>
            </div>
          </label>

          <div className="now-cell">
            <button type="button" className="now-button" onClick={setNow}>
              ↻ Now (Toronto)
            </button>
          </div>

          <label>
            Reason category
            <select value={groupOf(form.code).category} onChange={handleMainReasonChange}>
              {DELAY_CODE_GROUPS.map((g) => (
                <option key={g.category} value={g.category}>{g.category}</option>
              ))}
            </select>
          </label>

          <label className="span2">
            Specific reason
            <select name="code" value={form.code} onChange={handleChange}>
              {groupOf(form.code).codes.map((c) => (
                <option key={c.code} value={c.code}>{c.label}</option>
              ))}
            </select>
          </label>
        </div>

        <button type="submit" className="button" disabled={loading}>
          {loading ? "Predicting…" : "Predict delay"}
        </button>
      </form>

      {error && (
        <div className="card banner-error">
          <strong>Something went wrong:</strong> {error}
        </div>
      )}

      {result && (
        <div className="card result">
          <div className="result-main">
            <span className="result-number">{result.low_min} to {result.high_min}</span>
            <span className="result-unit">min</span>
          </div>
          <div className="result-sub">
            most likely <strong>{result.most_likely_min} min</strong>
          </div>
          <p className="result-note">{result.note}</p>
        </div>
      )}

      <footer className="site-footer">
        <p>A project to make Toronto commutes a little easier. Developed by Vrinda Shinde</p>
        <p className="footer-links">
          <a href="https://github.com/Code-essVrinda" target="_blank" rel="noreferrer">GitHub</a>
          <a href="https://www.linkedin.com/in/vrinda-shinde-419b7a18b/" target="_blank" rel="noreferrer">LinkedIn</a>
        </p>
      </footer>
      </div>
    </div>
  );
}
