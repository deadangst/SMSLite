import dayjs from "dayjs";

export const resource = [
  {
    "user_id": 250,
    "user_name": "David Bakir",
    "location_id": 1002,
    "location_name": "Fairfax",
    "color": "#0dcae7"
  }
];

export const data = [
  {
    "start": (() => { const today = new Date(); today.setHours(10, 0, 0, 0); return dayjs(today).tz("Africa/Abidjan", true).toDate() })(),
    "end": (() => { const today = new Date(); today.setHours(13, 0, 0, 0); return dayjs(today).tz("Africa/Abidjan", true).toDate() })(),
    "event_id": 361,
    "title": "Sharon Ricciardi",
    "user_id": 250,
    "user_name": "David Bakir",
    "client": {
      "client_id": 13364,
      "client_name": "Sharon Ricciardi"
    },
    "location": {
      "location_id": 1002,
      "location_name": "Fairfax"
    },
    "services": [
      {
        "event_id": 361,
        "service_id": 1,
        "title": "Balayage, Toner & Touch-up",
        "service_shortcut": "ANON"
      }
    ]
  },
  {
    "start": (() => { const today = new Date(); today.setHours(12, 0, 0, 0); return dayjs(today).tz("Africa/Abidjan", true).toDate() })(),
    "end": (() => { const today = new Date(); today.setHours(13, 30, 0, 0); return dayjs(today).tz("Africa/Abidjan", true).toDate() })(),
    "event_id": 524,
    "title": "Virginia Sasser",
    "user_id": 250,
    "user_name": "SARAH Leonard",
    "client": {
      "client_id": 13314,
      "client_name": "Virginia Sasser"
    },
    "location": {
      "location_id": 1002,
      "location_name": "Fairfax"
    },
    "services": [
      {
        "event_id": 524,
        "service_id": 1,
        "title": "Touch-up, Haircut",
        "service_shortcut": "ANON"
      }
    ]
  },
  {
    "start": (() => { const today = new Date(); today.setHours(13, 45, 0, 0); return dayjs(today).tz("Africa/Abidjan", true).toDate() })(),
    "end": (() => { const today = new Date(); today.setHours(16, 15, 0, 0); return dayjs(today).tz("Africa/Abidjan", true).toDate() })(),
    "event_id": 311,
    "title": "Beth Johnson",
    "user_id": 250,
    "user_name": "Allison Baptiste",
    "client": {
      "client_id": 16260,
      "client_name": "Beth Johnson"
    },
    "location": {
      "location_id": 1002,
      "location_name": "Fairfax"
    },
    "services": [
      {
        "event_id": 311,
        "service_id": 1,
        "title": "Partial Highlight, Toner & Haircut",
        "service_shortcut": "ANON"
      }
    ]
  }
]