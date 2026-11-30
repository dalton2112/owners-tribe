// Site settings. Fill these in before launch.
export const CONFIG = {
  // Channel and profile links. An empty link shows a "coming soon" message when clicked.
  links: {
    youtube: 'https://www.youtube.com/@TheOwnersTribe',
    tiktok: 'https://www.tiktok.com/@the.owners.tribe',
    spotify: 'https://open.spotify.com/show/1zklAyb2n7dHnJ8e6zREcp',
    apple: 'https://podcasts.apple.com/us/podcast/the-owners-tribe/id6826900776',
    amazon: `https://music.amazon.co.uk/podcasts/c19e58e9-f4dc-4056-a9a2-352c34766192/the-owner's-tribe`,
    instagram: 'https://www.instagram.com/theownerstribe/',
    iheart: 'https://www.iheart.com/podcast/269-the-owners-tribe-348452083/',
    twitter: 'https://x.com/theownerstribe',
    linkedin: 'https://www.linkedin.com/company/the-owner-s-tribe',
    facebook: 'https://www.facebook.com/profile.php?id=61595995987457'
  },

  // Calendly scheduling link, for example https://calendly.com/your-name/strategy-call
  // When set, the Contact page shows the live Calendly calendar instead of the built-in request form.
  calendlyUrl: 'https://calendly.com/adam-bell-acb-logistics',

  // Services: one Calendly event type per path, so Adam knows what kind of call it is before it starts.
  calendly: {
    buyerStrategy: 'https://calendly.com/adam-bell-acb-logistics', // Start-Buy
    setupKickoff: 'https://calendly.com/adam-bell-acb-logistics', // After the Start checkout (also on /start/welcome)
    acquisitionStrategy: 'https://calendly.com/adam-bell-acb-logistics', // Scale-Acquire
    fitCall: 'https://calendly.com/adam-bell-acb-logistics', // Scale-Fixer and Scale-Fixer Maybe
    sellMeeting: 'https://calendly.com/adam-bell-acb-logistics' // Sell
  },

  // Pre-fills the buying question on Start and Scale bookings.
  // param: a1 if it is the first question on the event type, a2 if second, and so on.
  // answers: for a multiple-choice question use the option numbers (1, 2, 3) in the order they appear in Calendly;
  // for a text question use the answer text instead. Set param to '' to turn pre-fill off.
  buyingQuestion: {
    param: 'a1',
    answers: { yes: '1', no: '2', maybe: '3' }
  },

  // Checkout link from Adam's card processor for the $4,999 Start package.
  // After paying, send buyers straight to the Setup kickoff Calendly link, or to /start/welcome.
  checkout: {
    startPackage: ''
  },

  // Where form submissions are sent as JSON (for example a Formspree, Zapier, Make, or CRM webhook URL).
  // When empty, forms show their confirmation without sending anything, which is handy for testing.
  formEndpoint: 'https://formspree.io/f/xdegpwre',

  // Public contact email. This is a stand-in until the real address is set.
  email: 'info@theownerstribe.com',

  // Number of bookable dates to offer in the built-in calendar.
  bookingDaysAhead: 90,

  // Weekdays offered for booking: Sun, Mon, Tue, Wed, Thu, Fri, Sat.
  bookingWeekdays: ['Mon', 'Tue', 'Wed', 'Thu'],

  // Times offered in the built-in booking request form, and an optional time zone label.
  callTimes: ['9:00 AM', '9:30 AM', '10:00 AM', '10:30 AM', '11:00 AM', '11:30 AM', '12:00 PM', '12:30 PM', '1:00 PM', '1:30 PM', '2:00 PM', '2:30 PM', '3:00 PM', '3:30 PM', '4:00 PM'],
  timeZoneLabel: 'EST UTC-5'
};
