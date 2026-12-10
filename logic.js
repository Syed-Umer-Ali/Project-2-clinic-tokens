function createClinic({ limit = 20, tokens } = {}) {
  const clinicTokens = tokens ? tokens.map(t => ({ ...t })) : [];
  let nextToken = 1;
  for (const t of clinicTokens) {
    if (t.token >= nextToken) nextToken = t.token + 1;
  }

  function counted() {
    return clinicTokens.filter(t => t.status !== "cancelled").length;
  }

  function waitingByPhone(phone) {
    return clinicTokens.find(t => t.phone === phone && t.status === "waiting");
  }

  return {
    book({ name, phone }) {
      if (!name || !phone) {
        return { ok: false, error: "Name and phone are required" };
      }
      if (waitingByPhone(phone)) {
        return { ok: false, error: "This phone already has a waiting token" };
      }
      if (counted() >= limit) {
        return { ok: false, error: "Daily limit reached" };
      }
      const token = nextToken++;
      clinicTokens.push({ token, name, phone, status: "waiting" });
      return { ok: true, token };
    },
    cancel(token) {
      const t = clinicTokens.find(x => x.token === token);
      if (!t) {
        return { ok: false, error: "Token not found" };
      }
      if (t.status !== "waiting") {
        return { ok: false, error: "Only a waiting token can be cancelled" };
      }
      t.status = "cancelled";
      return { ok: true };
    },
    callNext() {
      const waiting = clinicTokens
        .filter(t => t.status === "waiting")
        .sort((a, b) => a.token - b.token);
      if (waiting.length === 0) {
        return { ok: false, error: "Nobody is waiting" };
      }
      waiting[0].status = "called";
      return { ok: true, token: waiting[0].token };
    },
    getTokens() {
      return clinicTokens.map(t => ({ ...t }));
    }
  };
}
