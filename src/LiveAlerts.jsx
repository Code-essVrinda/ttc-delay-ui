import { useState, useEffect, useCallback } from "react";
import { fetchLiveAlerts } from "./api";
import { CODE_INFO } from "./delayCodes";

const LINE_NAME = { YU: "Line 1", BD: "Line 2", SHP: "Line 4" };
const BOUND_NAME = { N: "Northbound", S: "Southbound", E: "Eastbound", W: "Westbound" };

//the "over by" text. also handles alerts already past their time.
function clearLine(p) {
  if (p.latest_passed) return "This delay should be over by now.";
  if (p.likely_passed)
    return (
      <>Over by <strong>{p.latest_clear_by}</strong> at the latest, likely over any moment now.</>
    );
  return (
    <>
      Over by <strong>{p.latest_clear_by}</strong> at the latest, likely over by{" "}
      <strong>{p.likely_clear_by}</strong>.
    </>
  );
}

export default function LiveAlerts() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [sample, setSample] = useState(false);

  const load = useCallback((useSample) => {
    setLoading(true);
    setError(null);
    fetchLiveAlerts({ sample: useSample })
      .then((d) => (d.ok === false ? Promise.reject(new Error(d.error)) : setData(d)))
      .catch((e) => setError(e.message))
      .finally(() => setLoading(false));
  }, []);

  useEffect(() => { load(false); }, [load]);

  function toggleSample() {
    const next = !sample;
    setSample(next);
    load(next);
  }

  //only show real incidents
  const incidents = (data?.alerts || []).filter((a) => a.kind === "incident");

  return (
    <section className="card live">
      <div className="live-head">
        <h2>Current delays on Line 1, 2 and 4</h2>
        <button className="icon-btn" onClick={() => load(sample)} disabled={loading} title="Refresh">
          {loading ? "…" : "↻"}
        </button>
      </div>

      {loading && <p className="live-msg">Checking live alerts…</p>}

      {!loading && error && (
        <p className="live-msg banner-error">Couldn't load live alerts ({error}).</p>
      )}

      {!loading && !error && incidents.length === 0 && (
        <p className="live-msg live-ok">✓ No current disruptions found on Line 1, 2 and 4.</p>
      )}

      {!loading && !error && incidents.map((a, i) => {
        const info = CODE_INFO[a.code] || { label: a.reason_text || "Delay", category: "" };
        const p = a.prediction;
        return (
          <div className={`alert-card line-${a.line}`} key={a.id || i}>
            <div className="alert-top">
              <span className="line-badge">{LINE_NAME[a.line] || a.line}</span>
              <span className="alert-reason">{info.label}</span>
              {a.confidence === "default" && <span className="alert-tag">estimated</span>}
            </div>
            <p className="alert-text">{a.header}</p>
            <div className="alert-meta">
              {a.station} · {BOUND_NAME[a.bound] || a.bound}
              {p?.started_at ? ` · reported ${p.started_at}` : ""}
            </div>
            {p && (
              <>
                {!p.latest_passed && (
                  <div className="alert-pred">
                    <span className="alert-pred-label">Delay Prediction:</span>
                    <span className="alert-range">
                      {p.remaining_low_min} to {p.remaining_high_min} min
                    </span>
                    <span className="alert-likely">remaining</span>
                  </div>
                )}
                <p className="alert-clear">{clearLine(p)}</p>
              </>
            )}
          </div>
        );
      })}

      <div className="live-foot">
        <span className="live-asof">{data?.as_of ? `as of ${data.as_of}` : ""}</span>
        <button className="link-btn" onClick={toggleSample}>
          {sample ? "← Back to the live feed" : "Curious? See a few sample alerts →"}
        </button>
      </div>
    </section>
  );
}
