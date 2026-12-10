# plan.md: HOW we will build it

## Files
- index.html: the page with buttons and token list
- ui.js: buttons and localStorage save/load; never contains business rules; includes print ticket
- logic.js: pure rule functions (createClinic, book, cancel, callNext, getTokens); never touches the page or localStorage

## Data
- Saved in localStorage as an array of token objects: [{ token, name, phone, status }]
- status is one of: "waiting", "called", "cancelled"

## Functions
- createClinic({ limit, tokens }): builds the clinic object; limit defaults to 20; tokens is saved data
- book({ name, phone }): follows R1, R2, R3
- cancel(token): follows R4
- callNext(): follows R5
- getTokens(): returns all tokens with their status

## How we will test
- Open tests.html in the browser; run tests T1–T8; all must pass green
- Click "Print Ticket" on a token to verify a print dialog opens with the token details
