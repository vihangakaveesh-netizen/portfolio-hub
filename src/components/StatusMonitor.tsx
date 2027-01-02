import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import type { Project, ServiceStatus } from "../types";

const TIMEOUT_MS = 6000;
/** A successful response slower than this is treated as a cold start (free-tier wake-up). */
const SLOW_MS = 4000;

const CHECKING: ServiceStatus = { state: "CHECKING", latencyMs: null, httpStatus: null, checkedAt: null };

async function checkHealth(url: string): Promise<ServiceStatus> {
  if (!url) {
    return { state: "NOT-CONFIGURED", latencyMs: null, httpStatus: null, checkedAt: Date.now() };
  }

  const controller = new AbortController();
  const timer = window.setTimeout(() => controller.abort(), TIMEOUT_MS);
  const started = performance.now();

  try {
    const res = await fetch(url, { signal: controller.signal, cache: "no-store" });
    const latencyMs = Math.round(performance.now() - started);
    let state: ServiceStatus["state"];
    if (res.ok) {
      state = latencyMs >= SLOW_MS ? "COLD-STARTING" : "UP";
    } else if (res.status === 502 || res.status === 503 || res.status === 504) {
      state = "COLD-STARTING";
    } else {
      state = "OFFLINE";
    }
    return { state, latencyMs, httpStatus: res.status, checkedAt: Date.now() };
  } catch (err) {
    const timedOut = err instanceof DOMException && err.name === "AbortError";
    return {
      state: timedOut ? "COLD-STARTING" : "OFFLINE",
      latencyMs: timedOut ? TIMEOUT_MS : null,
      httpStatus: null,
      checkedAt: Date.now(),
    };
  } finally {
    window.clearTimeout(timer);
  }
}

interface Props {
  projects: Project[];
}

export default function StatusMonitor({ projects }: Props) {
  const monitored = useMemo(() => projects.filter((p) => Boolean(p.healthUrl)), [projects]);
  const [statuses, setStatuses] = useState<Record<string, ServiceStatus>>({});
  const [busy, setBusy] = useState(false);
  const runId = useRef(0);

  const refresh = useCallback(async () => {
    const id = ++runId.current;
    setBusy(true);
    setStatuses(Object.fromEntries(monitored.map((p) => [p.id, CHECKING])));

    const results = await Promise.all(
      monitored.map(async (p) => [p.id, await checkHealth(p.healthUrl)] as const),
    );

    if (id !== runId.current) return;
    setStatuses(Object.fromEntries(results));
    setBusy(false);
  }, [monitored]);

  useEffect(() => {
    void refresh();
    return () => {
      runId.current += 1;
    };
  }, [refresh]);

  if (monitored.length === 0) return null;

  return (
    <section id="status" className="band band-stone" aria-labelledby="status-title">
      <div className="container">
        <div className="status-head">
          <div>
            <p className="eyebrow">Operational Check</p>
            <h2 id="status-title" className="section-title">
              Live Service Status
            </h2>
            <p className="section-lead">
              Each deployed service&apos;s <code>/health</code> endpoint is pinged directly from your browser
              (6s timeout). Free-tier Cloud Run instances may show cold-start latency on first wake-up.
            </p>
          </div>
          <button
            type="button"
            className="btn btn-outline"
            onClick={() => void refresh()}
            disabled={busy}
          >
            {busy ? "Checking..." : "Refresh Status"}
          </button>
        </div>

        <ul className="status-list">
          {monitored.map((p) => {
            const s = statuses[p.id] ?? CHECKING;
            return (
              <li key={p.id} className="status-row">
                <span className="status-name">{p.name}</span>
                <span className={`badge badge-${s.state.toLowerCase()}`}>{s.state}</span>
                <span className="status-latency">
                  {s.latencyMs !== null ? `${s.latencyMs} ms` : "-"}
                  {s.httpStatus !== null ? ` (HTTP ${s.httpStatus})` : ""}
                </span>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
