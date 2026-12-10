# spec.md: WHAT we are building

## Goal
Stop patients crowding the desk and arguing about their turn by giving each patient a token number and calling the next patient in order.

## Features
- Book a token (name, phone)
- Cancel a token
- Call the next patient
- Show all tokens with their status: waiting, called or cancelled
- Print a token ticket (token number, name, phone) after booking

## Rules
- R1: A booking needs a name and a phone number. Tokens start at 1 and go up by 1.
- R2: One phone number cannot have two waiting tokens. After being called or cancelled, the patient can book again.
- R3: The daily limit is 20 patients. Cancelled tokens do not count. Called patients do count.
- R4: Only a waiting token can be cancelled. A cancelled number is never used again.
- R5: "Call next" picks the lowest waiting token and marks it called.
- R6: If something is refused, or nobody is waiting, nothing changes and the page shows a clear message.
- R7: The data is still there after refreshing the page.

## Edge cases
- Booking with missing name or phone → refused with clear message (R1, R6)
- Same phone already has a waiting token → booking refused (R2, R6)
- Daily limit reached (20 counted patients) → booking refused (R3, R6)
- Cancelling a called or cancelled token → refused (R4, R6)
- Calling next when nobody is waiting → clear message, nothing changes (R5, R6)
- Booking after a cancelled token → never reuses the cancelled number (R4)
- Print ticket only for tokens that exist (R6)

## Not included
- Login
- SMS
- Automatic new day
- This version is for one day only

## Change log
- Version 1: first version
- Version 2: print token ticket
