export type EventImageKey =
  | "kalash"
  | "doli"
  | "music"
  | "diya"
  | "horse"
  | "mandap"
  | "thali"
  | "car";

export type MapKey = "home" | "plot" | "hotel" | "trp";

export interface WeddingEvent {
  id: string;
  image: EventImageKey;
  title: string;
  date: string;
  time: string;
  venue: string;
  note?: string;
  map: MapKey;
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
    eventsHeading: string;
    eventsJourneyPrefix: string;
    galleryHeading: string;
    gallerySubheading: string;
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
    dateTime: string;
    dateText: string;
    invitationDateText: string;
    shortDateText: string;
    time: string;
    venue: string;
    venueAddress: string;
    closingVenueText: string;
  };
  hosts: {
    name: string;
    phoneDisplay: string;
    phoneLink: string;
  };
  mapAddresses: Record<MapKey, string>;
  events: WeddingEvent[];
  galleryPhotos: string[];
}

export const invitationContent: InvitationContent = {
  copy: {
    siteTitleSuffix: "Wedding Invitation",
    envelopeLabel: "Wedding invitation of",
    envelopeHint: "Tap the seal to open",
    skipOpening: "SKIP",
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
    eventsHeading: "Our Events",
    eventsJourneyPrefix: "A celebration journey, in",
    galleryHeading: "Painted moments",
    gallerySubheading: "A few pages from the album",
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
    dateText: "Monday, 15 February 2027",
    invitationDateText: "15th February 2027",
    shortDateText: "15 · 02 · 2027",
    time: "11:00 AM",
    venue: "The Royal Pavilion Banquets",
    venueAddress: "Nr. Vaishnodevi Circle, Ahmedabad",
    closingVenueText: "The Royal Pavilion Banquets, Ahmedabad",
  },
  hosts: {
    name: "Bhavin Mafatlal Shah",
    phoneDisplay: "+91 98257 95858",
    phoneLink: "+919825795858",
  },
  mapAddresses: {
    home: "E-401, Taksshila Colonials, B/h Ramannagar, Maninagar (W), Ahmedabad 380008",
    plot: "Shree Ram Krishna Party Plot, Nr. LG Hospital, Maninagar (W), Ahmedabad 380008",
    hotel: "The Grand Platinum Hotel, Kankaria, Ahmedabad",
    trp: "TRP The Royal Pavilion Luxury Banquets, Vaishnodevi Circle, Ahmedabad",
  },
  events: [
    {
      id: "lagan-lekhan",
      image: "kalash",
      title: "Lagan Lekhan",
      date: "14th Feb 2027",
      time: "11:00 AM",
      venue: "E-401, Taksshila Colonials, B/h Ramannagar, Maninagar (W), Ahmedabad",
      note: "Auspicious ceremony, followed by lunch",
      map: "home",
    },
    {
      id: "vidai-home",
      image: "doli",
      title: "Vidai",
      date: "14th Feb 2027",
      time: "2:30 PM",
      venue: "E-401, Taksshila Colonials, B/h Ramannagar, Maninagar (W), Ahmedabad",
      note: "A warm send-off after lunch",
      map: "home",
    },
    {
      id: "twilight-beats",
      image: "music",
      title: "Twilight Beats & Bliss",
      date: "14th Feb 2027",
      time: "6:00 PM onwards",
      venue: "Shree Ram Krishna Party Plot, Nr. LG Hospital, Maninagar (W), Ahmedabad",
      note: "Musical evening with Haldi fun, followed by dinner",
      map: "plot",
    },
    {
      id: "vadi-prayan",
      image: "diya",
      title: "Vadi Prayan",
      date: "15th Feb 2027",
      time: "7:00 AM",
      venue: "The Grand Platinum Hotel, Kankaria, Ahmedabad",
      map: "hotel",
    },
    {
      id: "baarat-swagat",
      image: "horse",
      title: "Baarat Swagat",
      date: "15th Feb 2027",
      time: "10:00 AM",
      venue: "The Royal Pavilion Banquets, Nr. Vaishnodevi Circle, Ahmedabad",
      note: "Welcoming the groom's procession",
      map: "trp",
    },
    {
      id: "hast-melap",
      image: "mandap",
      title: "Hast Melap",
      date: "15th Feb 2027",
      time: "11:00 AM",
      venue: "The Royal Pavilion Banquets, Nr. Vaishnodevi Circle, Ahmedabad",
      note: "The sacred marriage ceremony",
      map: "trp",
    },
    {
      id: "ceremonial-lunch",
      image: "thali",
      title: "Ceremonial Lunch",
      date: "15th Feb 2027",
      time: "12:00 PM onwards",
      venue: "The Royal Pavilion Banquets, Nr. Vaishnodevi Circle, Ahmedabad",
      map: "trp",
    },
    {
      id: "vidai-banquet",
      image: "car",
      title: "Vidai",
      date: "15th Feb 2027",
      time: "3:00 PM",
      venue: "The Royal Pavilion Banquets, Nr. Vaishnodevi Circle, Ahmedabad",
      note: "A heartfelt farewell to the bride",
      map: "trp",
    },
  ],
  galleryPhotos: [
    "/assets/moment01.jpg",
    "/assets/moment02.jpg",
    "/assets/moment03.jpg",
  ],
};
