import { W as d } from "./websocket-server-hGNvhR4L.js";
const N = 2 * 1024 * 1024,
  v = 1024 * 1024,
  x = 2 * 1024 * 1024,
  P = 2 * 1024 * 1024,
  k = 16 * 1024 * 1024,
  G = 15e3,
  L = 15e3,
  U = 3e3;
let f = null,
  i = null,
  S = null,
  h = !1,
  p = !1,
  A = 0,
  m = [],
  y = null,
  b = 0,
  u = 0;
function s(e) {
  try {
    f == null || f.postMessage(e);
  } catch {}
}
function E() {
  S && (clearInterval(S), (S = null));
}
let T = !1;
function _(e = 0) {
  if ((E(), !T)) {
    T = !0;
    try {
      process.parentPort.postMessage({ type: "worker_done", code: e });
    } catch {}
    setTimeout(() => process.exit(e), U);
  }
}
function l(e, o) {
  if (p) return;
  ((p = !0), E(), (m = []), (A = 0));
  const n = i;
  if (!n || n.readyState === d.CLOSED) {
    _(0);
    return;
  }
  try {
    n.close(e, o.slice(0, 120));
  } catch {
    try {
      n.terminate();
    } catch {}
    _(0);
  }
  setTimeout(() => {
    try {
      n.readyState !== d.CLOSED && n.terminate();
    } catch {}
    _(0);
  }, 1e3).unref();
}
function q(e) {
  return Buffer.isBuffer(e)
    ? e.toString("utf8")
    : e instanceof ArrayBuffer
      ? Buffer.from(e).toString("utf8")
      : Buffer.concat(e).toString("utf8");
}
function X(e) {
  var n;
  const o = e.match(/"type"\s*:\s*"(response\.(?:output_)?audio\.delta)"/);
  if (o) {
    const t = e.match(/"response_id"\s*:\s*"([^"]+)"/),
      r = (t == null ? void 0 : t[1]) || y,
      a = Date.now(),
      c = u ? a - u : null;
    return (
      (u = a),
      {
        eventType: o[1],
        responseId: r || null,
        mainDeltaIndex: b++,
        mainGapMs: c,
      }
    );
  }
  try {
    const t = JSON.parse(e),
      r = String((t == null ? void 0 : t.type) || ""),
      a = String(
        (t == null ? void 0 : t.response_id) ||
          ((n = t == null ? void 0 : t.response) == null ? void 0 : n.id) ||
          y ||
          (r === "response.created" ? (t == null ? void 0 : t.id) : "") ||
          "",
      ).trim();
    let c = null,
      g = null;
    return (
      r === "response.created"
        ? ((y = a || null), (b = 0), (u = 0))
        : (r === "response.done" || r === "response.cancelled") &&
          ((y = null), (b = 0), (u = 0)),
      {
        eventType: r || "unknown",
        responseId: a || null,
        mainDeltaIndex: c,
        mainGapMs: g,
      }
    );
  } catch {
    return {
      eventType: "non_json",
      responseId: null,
      mainDeltaIndex: null,
      mainGapMs: null,
    };
  }
}
function I(e) {
  const o = i;
  if (!o || o.readyState !== d.OPEN) return !1;
  if (o.bufferedAmount > P)
    return (
      s({
        type: "error",
        error: "Realtime connection is not draining outgoing audio.",
        code: "socket_backpressure",
      }),
      l(1013, "socket_backpressure"),
      !1
    );
  try {
    return (
      o.send(e.data, { binary: e.binary }, (n) => {
        !n ||
          p ||
          (s({
            type: "error",
            error: String(n.message || "realtime_send_failed"),
            code: "send_failed",
          }),
          l(1011, "send_failed"));
      }),
      !0
    );
  } catch (n) {
    return (
      s({
        type: "error",
        error: String(
          (n == null ? void 0 : n.message) || "realtime_send_failed",
        ),
        code: "send_failed",
      }),
      l(1011, "send_failed"),
      !1
    );
  }
}
function B(e) {
  if (!p) {
    if ((i == null ? void 0 : i.readyState) === d.OPEN && m.length === 0) {
      I(e);
      return;
    }
    if (A + e.bytes > x) {
      (s({
        type: "error",
        error: "Realtime outgoing queue exceeded its safety limit.",
        code: "queue_overflow",
      }),
        l(1013, "queue_overflow"));
      return;
    }
    (m.push(e), (A += e.bytes));
  }
}
function Y() {
  for (
    ;
    m.length > 0 && (i == null ? void 0 : i.readyState) === d.OPEN && !p;
  ) {
    const e = m.shift();
    if (((A -= e.bytes), !I(e))) break;
  }
}
function C(e) {
  const o = e,
    n = String((o == null ? void 0 : o.type) || "");
  if (n === "send_text") {
    const t = String(o.data || ""),
      r = Buffer.byteLength(t, "utf8");
    if (!t || r > N) {
      s({
        type: "error",
        error: "Rejected an invalid realtime text frame.",
        code: "invalid_text_frame",
      });
      return;
    }
    B({ data: t, binary: !1, bytes: r });
    return;
  }
  if (n === "send_binary") {
    const t = o.data;
    let r = null;
    if (
      (t instanceof ArrayBuffer
        ? (r = Buffer.from(t))
        : ArrayBuffer.isView(t) &&
          (r = Buffer.from(t.buffer, t.byteOffset, t.byteLength)),
      !r || r.length === 0 || r.length > v)
    ) {
      s({
        type: "error",
        error: "Rejected an invalid realtime binary frame.",
        code: "invalid_binary_frame",
      });
      return;
    }
    B({ data: r, binary: !0, bytes: r.length });
    return;
  }
  if (n === "close") {
    const t = Number(o.code);
    l(
      Number.isInteger(t) && t >= 1e3 && t <= 4999 ? t : 1e3,
      String(o.reason || "renderer_requested"),
    );
  }
}
function H(e) {
  (E(),
    (h = !1),
    (S = setInterval(() => {
      if (!(p || e.readyState !== d.OPEN)) {
        if (h) {
          s({
            type: "error",
            error: "Realtime connection heartbeat timed out.",
            code: "heartbeat_timeout",
          });
          try {
            e.terminate();
          } catch {}
          return;
        }
        h = !0;
        try {
          e.ping();
        } catch {
          try {
            e.terminate();
          } catch {}
        }
      }
    }, L)));
}
function F(e, o) {
  ((f = o),
    f.on("message", (r) => C(r.data)),
    f.on("close", () => l(1e3, "renderer_port_closed")),
    f.start());
  try {
    i = new d(e.url, e.protocols, {
      followRedirects: !1,
      handshakeTimeout: G,
      maxPayload: k,
      perMessageDeflate: !1,
    });
  } catch (r) {
    (s({
      type: "error",
      error: String(
        (r == null ? void 0 : r.message) || "realtime_connect_failed",
      ),
      code: "connect_failed",
    }),
      s({ type: "close", code: 1006, reason: "connect_failed" }),
      _(1));
    return;
  }
  const n = i;
  let t;
  (n.on("open", () => {
    (H(n), s({ type: "open", mainReceivedAtEpochMs: Date.now() }), Y());
  }),
    n.on("pong", () => {
      h = !1;
    }),
    n.on("message", (r, a) => {
      const c = Date.now();
      if (a) {
        const w = Buffer.isBuffer(r)
            ? r
            : r instanceof ArrayBuffer
              ? Buffer.from(r)
              : Buffer.concat(r),
          O = Uint8Array.from(w).buffer,
          R = u ? c - u : null;
        ((u = c),
          s({
            type: "audio",
            data: O,
            responseId: y,
            mainReceivedAtEpochMs: c,
            mainDeltaIndex: b++,
            mainGapMs: R,
          }));
        return;
      }
      const g = q(r),
        D = X(g);
      s({
        type: "message",
        data: g,
        mainReceivedAtEpochMs: c,
        ...D,
      });
    }),
    n.on("error", (r) => {
      const a = /Unexpected server response: (\d{3})/.exec(
        String(r.message || ""),
      );
      (a && (t = Number(a[1])),
        s({
          type: "error",
          error: String(r.message || "realtime_socket_error"),
          code: "socket_error",
          mainReceivedAtEpochMs: Date.now(),
        }));
    }),
    n.on("close", (r, a) => {
      (E(),
        s({
          type: "close",
          code: r,
          reason: a.toString("utf8"),
          ...(t ? { httpStatus: t } : {}),
          mainReceivedAtEpochMs: Date.now(),
        }),
        _(0));
    }));
}
const M = process.parentPort;
M.once("message", (e) => {
  const o = e.data,
    n = e.ports[0];
  if (
    (o == null ? void 0 : o.type) !== "connect" ||
    !n ||
    typeof o.url != "string" ||
    !Array.isArray(o.protocols)
  ) {
    (M.postMessage({ type: "worker_start_failed" }), process.exit(1));
    return;
  }
  F(o, n);
});
M.on("message", (e) => {
  var o, n;
  String(((o = e.data) == null ? void 0 : o.type) || "") === "shutdown" &&
    l(
      1e3,
      String(((n = e.data) == null ? void 0 : n.reason) || "parent_shutdown"),
    );
});
process.on("SIGTERM", () => l(1e3, "sigterm"));
