# Free 15-minute call: booking

## How it works

Cal.com is embedded on the contact page. Event: `cal.com/william-langdown-ixwk7o/15min`.

- Every call button links to `/contact?from=<location>#book`, which opens the calendar.
- Visiting `/contact` directly loads nothing from Cal.com until "Show available times" is
  pressed.
- A link to the same event on Cal.com sits under the calendar as a backup, and the written
  enquiry form stays below it.
- Event address, wording and button locations: `lib/booking.ts`.
- Button: `components/booking/BookingCta.tsx`. Calendar:
  `components/booking/BookingCalendar.tsx` and `CalEmbed.tsx` (`@calcom/embed-react`).

Availability, duration, time zone, notice, buffers, questions, meeting method and emails
are all managed in Cal.com. No code change is needed for them. Changing the username or
event address means updating `CAL_LINK`.

## Analytics

All events respect cookie consent. Cal.com's booking details are never passed on: only
`cta_location` is sent.

| Event | Meaning |
|---|---|
| `intro_call_cta_click` | A call button was pressed |
| `intro_call_booking_opened` | The calendar reported it was ready |
| `intro_call_booked` | Cal.com reported a booking with status accepted |
| `intro_call_booking_pending` | A booking was made with any other status |
| `generate_lead` and the existing enquiry events | Written enquiry accepted (unchanged) |

Bookings made on Cal.com directly, including through the backup link, are not recorded.
Bookings do not send a Google Ads conversion. In GA4, register `cta_location` as a custom
dimension and mark `intro_call_booked` as a key event.

## Still to do

- Make one real test booking on the live or local site, then reschedule and cancel it.
  Check the emails, the calendar entry and that `intro_call_booked` appears in GA4.
- Complete the "to be confirmed" Cal.com items in the privacy policy.
