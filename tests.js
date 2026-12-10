// The 8 given tests. Do not change them. Add your own at the bottom.
function p(n) { return { name: "Patient " + n, phone: "0300-" + n }; }
function clinic(n) { const c = createClinic({ limit: 3 }); for (let i = 1; i <= n; i++) accepted(c.book(p(i)), "Booking " + i); return c; }
function statusOf(c, token) { const t = c.getTokens().find(x => x.token === token); return t ? t.status : "missing"; }

test("T1 (R1) The first patient gets token 1", () => {
  const r = clinic(0).book(p(1)); accepted(r); equal(r.token, 1, "Token");
});
test("T2 (R1) The second patient gets token 2", () => {
  const r = clinic(1).book(p(2)); accepted(r); equal(r.token, 2, "Token");
});
test("T3 (R2) The same phone cannot have two waiting tokens", () => {
  const c = clinic(1); refused(c.book(p(1))); equal(c.getTokens().length, 1, "Number of tokens");
});
test("T4 (R3) With a limit of 3, the fourth booking is refused", () => {
  const c = clinic(3); refused(c.book(p(4))); equal(c.getTokens().length, 3, "Number of tokens");
});
test("T5 (R4) Token 2 can be cancelled", () => {
  const c = clinic(3); accepted(c.cancel(2)); equal(statusOf(c, 2), "cancelled", "Status");
});
test("T6 (R3, R4) After token 2 is cancelled, the next booking gets token 4, not 2", () => {
  const c = clinic(3); refused(c.book(p(4)), "Booking when full"); c.cancel(2); const r = c.book(p(4)); accepted(r); equal(r.token, 4, "Token");
});
test("T7 (R5) Call next picks the lowest waiting token", () => {
  const c = clinic(3); c.cancel(1); const r = c.callNext(); accepted(r); equal(r.token, 2, "Token"); equal(statusOf(c, 2), "called", "Status");
});
test("T8 (R6) Nobody waiting gives a clear message", () => {
  refused(clinic(0).callNext());
});

// MY TESTS (write these after the client change)
// test("T9 (R8) ...", () => { ... });

// T9 (R1) Booking without a name is refused
test("T9 (R1) Booking without a name is refused", () => {
  const c = createClinic({ limit: 3 });
  const r = c.book({ name: "", phone: "0300-999" });
  refused(r);
});

// T10 (R1) Booking without a phone is refused
test("T10 (R1) Booking without a phone is refused", () => {
  const c = createClinic({ limit: 3 });
  const r = c.book({ name: "Patient X", phone: "" });
  refused(r);
});

// T11 (R4) Cancelling a called token is refused
test("T11 (R4) Cancelling a called token is refused", () => {
  const c = clinic(2);
  c.callNext();
  const r = c.cancel(1);
  refused(r);
  equal(statusOf(c, 1), "called", "Status still called");
});

// T12 (R4) Cancelling an already cancelled token is refused
test("T12 (R4) Cancelling an already cancelled token is refused", () => {
  const c = clinic(3);
  c.cancel(2);
  const r = c.cancel(2);
  refused(r);
  equal(statusOf(c, 2), "cancelled", "Status still cancelled");
});

// T13 (R2) Same phone can book again after being called
test("T13 (R2) Same phone can book again after being called", () => {
  const c = clinic(1);
  c.callNext();
  const r = c.book(p(1));
  accepted(r);
  equal(r.token, 2, "New token after called");
});

// T14 (R3) Booking after cancellation does not reuse cancelled number
test("T14 (R3) Booking after cancellation does not reuse cancelled number", () => {
  const c = clinic(3);
  c.cancel(2);
  const r = c.book(p(4));
  accepted(r);
  equal(r.token, 4, "Next token is 4 not 2");
});
