export type EventImageKey =
  | "kalash"
  | "doli"
  | "music"
  | "diya"
  | "horse"
  | "mandap"
  | "thali"
  | "car";

export type VenueKey = "peoplesDine" | "home" | "plot" | "hotel" | "trp";

/**
 * Every venue is defined once. Event cards, the invitation card and the
 * closing section all read from here, so a name or pin can never drift.
 * `mapUrl` is the exact Google pin shared by the family; it opens the
 * place itself (with directions), not a text search.
 */
export interface Venue {
  name: string;
  address: string;
  mapUrl: string;
}

export interface WeddingDay {
  /** Matches WeddingEvent.day. */
  id: number;
  label: string;
  /** Shown on the day divider, e.g. "Sunday · 14 February 2027". */
  dateText: string;
  /** Short form used on every event card, e.g. "14th Feb 2027". */
  shortDateText: string;
}

export interface WeddingEvent {
  id: string;
  day: number;
  image: EventImageKey;
  title: string;
  time: string;
  venue: VenueKey;
  note?: string;
}

export interface InvitationContent {
  copy: {
    siteTitleSuffix: string;
    envelopeLabel: string;
    envelopeHint: string;
    skipOpening: string;
    invocation: string;
    heroKicker: string;
    saveDateLabel: string;
    invitationShloka: [string, string];
    invitationBlessing: string;
    invitationRequest: [string, string];
    mapLinkLabel: string;
    eventsEyebrow: string;
    eventsHeading: string;
    galleryEyebrow: string;
    galleryHeading: string;
    gallerySubheading: string;
    countdownEyebrow: string;
    countdownHeading: string;
    countdownAccent: string;
    countdownLabels: [string, string, string, string];
    closingLines: [string, string];
    wishLanternLabel: string;
    signoffOpening: string;
    familySignoff: string;
    hostHeading: string;
    madeWith: string;
    madeWithEnding: string;
    photoAlt: string;
  };
  couple: {
    firstName: string;
    secondName: string;
  };
  wedding: {
    /** Start of the wedding ceremony; the countdown and calendar use it. */
    dateTime: string;
    /** End of the wedding day, for the calendar entry. */
    endDateTime: string;
    /** Hero and closing, e.g. "Monday, 15 February 2027". */
    dateText: string;
    /** Invitation card; an ordinal suffix is set as a small superscript. */
    invitationDateText: string;
    /** Envelope letter. */
    shortDateText: string;
    time: string;
    venue: VenueKey;
  };
  hosts: {
    name: string;
    phoneDisplay: string;
    phoneLink: string;
  };
  venues: Record<VenueKey, Venue>;
  days: WeddingDay[];
  events: WeddingEvent[];
  galleryPhotos: string[];
}

const mapSearch = (query: string) =>
  `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(query)}`;

export const invitationContent: InvitationContent = {
  copy: {
    siteTitleSuffix: "Wedding Invitation",
    envelopeLabel: "Wedding invitation of",
    envelopeHint: "Tap the seal to open",
    skipOpening: "Skip",
    invocation: "॥ श्री गणेशाय नमः ॥",
    heroKicker: "Together with our families",
    saveDateLabel: "Save the Date",
    invitationShloka: [
      "वक्रतुण्ड महाकाय सूर्यकोटि समप्रभ ।",
      "निर्विघ्नं कुरु मे देव सर्वकार्येषु सर्वदा ॥",
    ],
    invitationBlessing: "With the blessings of the divine",
    invitationRequest: [
      "we request the honour of your presence",
      "at the wedding celebration of",
    ],
    mapLinkLabel: "View on Map",
    eventsEyebrow: "Chapter Two",
    eventsHeading: "Our Celebrations",
    galleryEyebrow: "Chapter Three",
    galleryHeading: "Our Moments",
    gallerySubheading: "A few pages from our story",
    countdownEyebrow: "Chapter Four",
    countdownHeading: "Counting Down to",
    countdownAccent: "Forever",
    countdownLabels: ["Days", "Hours", "Minutes", "Seconds"],
    closingLines: ["Come early. Stay late.", "Dance badly with us."],
    wishLanternLabel: "Release a wish lantern",
    signoffOpening: "With all our love",
    familySignoff: "& Our Families",
    hostHeading: "Warm Regards",
    madeWith: "Made with",
    madeWithEnding: "for our people",
    photoAlt: "Wedding moments",
  },
  couple: {
    firstName: "Prachi",
    secondName: "Jinesh Kumar",
  },
  wedding: {
    dateTime: "2027-02-15T11:00:00+05:30",
    endDateTime: "2027-02-15T15:30:00+05:30",
    dateText: "Monday, 15 February 2027",
    invitationDateText: "15th February 2027",
    shortDateText: "15 · 02 · 2027",
    time: "11:00 AM",
    venue: "trp",
  },
  hosts: {
    name: "Bhavin Mafatlal Shah",
    phoneDisplay: "+91 98257 95858",
    phoneLink: "+919825795858",
  },
  venues: {
    peoplesDine: {
      name: "People’s Dine Restaurant & Banquet Hall",
      address: "Ahmedabad",
      mapUrl: "https://share.google/gEFKAltKDCNF6UoZp",
    },
    home: {
      name: "E-401, Takshashila Colonials",
      address: "B/h Ramannagar, Maninagar (W), Ahmedabad",
      mapUrl: "https://share.google/nrPbZj8lNMkcpTK2l",
    },
    plot: {
      name: "Shree Ramkrishna Seva Samiti",
      address: "Party Plot, Nr. LG Hospital, Maninagar (W), Ahmedabad",
      mapUrl: "https://share.google/xXu5w0YAkhryUue6o",
    },
    hotel: {
      name: "The Grand Platinum Hotel",
      address: "Kankaria, Ahmedabad",
      // The "Hotel" link that was shared is the same pin as the wedding
      // venue (TRP), so this stays a search until the hotel's own pin is sent.
      mapUrl: mapSearch("The Grand Platinum Hotel, Kankaria, Ahmedabad"),
    },
    trp: {
      name: "TRP – The Royal Pavilion Luxury Banquets",
      address: "Nr. Vaishnodevi Circle, Ahmedabad",
      mapUrl: "https://share.google/buUD16gQfqK06B65X",
    },
  },
  days: [
    {
      id: 1,
      label: "Day One",
      dateText: "Sunday, 14 February 2027",
      shortDateText: "14th Feb 2027",
    },
    {
      id: 2,
      label: "Day Two",
      dateText: "Monday, 15 February 2027",
      shortDateText: "15th Feb 2027",
    },
  ],
  events: [
    {
      id: "lagan-lekhan",
      day: 1,
      image: "kalash",
      title: "Lagan Lekhan",
      time: "11:00 AM",
      venue: "peoplesDine",
      note: "Auspicious ceremony, followed by lunch",
    },
    {
      id: "vidai-home",
      day: 1,
      image: "doli",
      title: "Vidai",
      time: "2:30 PM",
      venue: "home",
      note: "A warm send-off after lunch",
    },
    {
      id: "twilight-beats",
      day: 1,
      image: "music",
      title: "Twilight Beats & Bliss",
      time: "6:00 PM onwards",
      venue: "plot",
      note: "Musical evening with Haldi fun, followed by dinner",
    },
    {
      id: "vadi-prayan",
      day: 2,
      image: "diya",
      title: "Vadi Prayan",
      time: "7:00 AM",
      venue: "hotel",
    },
    {
      id: "baarat-swagat",
      day: 2,
      image: "horse",
      title: "Baarat Swagat",
      time: "10:00 AM",
      venue: "trp",
      note: "Welcoming the groom’s procession",
    },
    {
      id: "hast-melap",
      day: 2,
      image: "mandap",
      title: "Hast Melap",
      time: "11:00 AM",
      venue: "trp",
      note: "The sacred marriage ceremony",
    },
    {
      id: "ceremonial-lunch",
      day: 2,
      image: "thali",
      title: "Ceremonial Lunch",
      time: "12:00 PM onwards",
      venue: "trp",
    },
    {
      id: "vidai-banquet",
      day: 2,
      image: "car",
      title: "Vidai",
      time: "3:00 PM",
      venue: "trp",
      note: "A heartfelt farewell to the bride",
    },
  ],
  galleryPhotos: [
    "/assets/moment01.jpg",
    "/assets/moment02.jpg",
    "/assets/moment03.jpg",
  ],
};
