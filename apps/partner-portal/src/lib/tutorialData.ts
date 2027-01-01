// The spoken tutorial: words, pictures, voice files and what each sentence lights up.
// The pictures use sample data. Files are in the "tutorial" folder of the GitHub code repository.
import type { Step } from '@project/components/app-shell/TutorialPlayer';

export const TUTORIAL_MEDIA = 'https://cdn.jsdelivr.net/gh/HisExcellencyz/zite-vape-admin-portal@69ec31209abecc2760e3401fe6c7b8489dd5aeda/tutorial/partner/';
export const STEPS: Step[] = [
 {
  "id": "welcome",
  "title": "Getting started",
  "web": {
   "audio": "web-welcome-1800e7e2.mp3",
   "seconds": 19.21,
   "beats": [
    {
     "at": 0.25,
     "say": "Welcome to the G-Shock Vapes Partner Portal. This short tutorial shows how to order, and how to follow your orders.",
     "img": "web-e3bd531898.webp"
    },
    {
     "at": 7.88,
     "say": "This panel on the left is the menu. Click a name to open that page.",
     "img": "web-912d8869bd.webp",
     "spot": [ 0.55, 17.45, 20.78, 71.37]
    },
    {
     "at": 12.64,
     "say": "Click this button, at the bottom of the panel, to see icons only. Click it again to bring back the names.",
     "img": "web-912d8869bd.webp",
     "spot": [ 16.41, 90.26, 3.28, 5.53]
    }
   ]
  },
  "phone": {
   "audio": "phone-welcome-794c5cb8.mp3",
   "seconds": 16.24,
   "beats": [
    {
     "at": 0.25,
     "say": "Welcome to the G-Shock Vapes Partner Portal. This short tutorial shows how to order, and how to follow your orders.",
     "img": "phone-eda2efd0df.webp"
    },
    {
     "at": 7.88,
     "say": "The main pages are at the bottom of the screen. Tap an icon to open its page.",
     "img": "phone-eda2efd0df.webp",
     "spot": [ 0.51, 91.03, 98.97, 8.72]
    },
    {
     "at": 13.22,
     "say": "Tap More for the Tutorial, and to sign out.",
     "img": "phone-eda2efd0df.webp",
     "spot": [ 73.46, 91.67, 25.77, 8.08]
    }
   ]
  }
 },
 {
  "id": "catalog",
  "title": "The catalog",
  "web": {
   "audio": "web-catalog-d83438ba.mp3",
   "seconds": 18.16,
   "beats": [
    {
     "at": 0.25,
     "say": "The Catalog shows every product, with your price, and the recommended retail price.",
     "img": "web-e3bd531898.webp",
     "spot": [ 37.67, 25.58, 15.09, 42.59]
    },
    {
     "at": 5.78,
     "say": "Search by name, or click a category to see only those products.",
     "img": "web-e3bd531898.webp",
     "spot": [ 22.42, 12.61, 35.78, 11.45]
    },
    {
     "at": 10.16,
     "say": "Click Add to order on what you want. Click again to add one more.",
     "img": "web-f0b17cbf01.webp",
     "spot": [ 38.37, 60.94, 13.69, 6.05]
    },
    {
     "at": 14.44,
     "say": "This number shows how many different products are in your order.",
     "img": "web-f0b17cbf01.webp",
     "spot": [ 1.48, 26.34, 18.91, 7.19]
    }
   ]
  },
  "phone": {
   "audio": "phone-catalog-0dd39a15.mp3",
   "seconds": 18.05,
   "beats": [
    {
     "at": 0.25,
     "say": "The Catalog shows every product, with your price, and the recommended retail price.",
     "img": "phone-eda2efd0df.webp",
     "spot": [ 50.26, 25.77, 47.95, 40.71]
    },
    {
     "at": 5.78,
     "say": "Search by name, or tap a category to see only those products.",
     "img": "phone-eda2efd0df.webp",
     "spot": [ 1.79, 14.36, 76.41, 11.15]
    },
    {
     "at": 10.15,
     "say": "Tap Add to order on what you want. Tap again to add one more.",
     "img": "phone-a00146c2f2.webp",
     "spot": [ 52.56, 59.42, 43.33, 5.9]
    },
    {
     "at": 14.34,
     "say": "This number shows how many different products are in your order.",
     "img": "phone-a00146c2f2.webp",
     "spot": [ 25, 91.67, 25.77, 8.08]
    }
   ]
  }
 },
 {
  "id": "order",
  "title": "Placing an order",
  "web": {
   "audio": "web-order-4f671a29.mp3",
   "seconds": 20.51,
   "beats": [
    {
     "at": 0.25,
     "say": "Open Quick Order to finish. Every product is here in one list, so you can type all your quantities quickly.",
     "img": "web-aee0fc4eba.webp",
     "spot": [ 22.5, 14.14, 75.94, 80.39]
    },
    {
     "at": 7.2,
     "say": "Type how many you want of each product.",
     "img": "web-013a1f863c.webp",
     "spot": [ 78.55, 29, 8.28, 5.53]
    },
    {
     "at": 9.93,
     "say": "The total is always at the bottom. You can download a quote, or save a draft and come back later.",
     "img": "web-013a1f863c.webp",
     "spot": [ 64.35, 93.03, 25.53, 6.05]
    },
    {
     "at": 16.4,
     "say": "When you are ready, click Submit. We receive your order at once.",
     "img": "web-013a1f863c.webp",
     "spot": [ 89.73, 93.03, 8.79, 6.05]
    }
   ]
  },
  "phone": {
   "audio": "phone-order-0042abd0.mp3",
   "seconds": 22.1,
   "beats": [
    {
     "at": 0.25,
     "say": "Open Quick Order to finish. Every product is here in one list, so you can type all your quantities quickly.",
     "img": "phone-246bf3d65c.webp",
     "spot": [ 1.79, 39.52, 96.41, 14.26]
    },
    {
     "at": 7.2,
     "say": "Use plus and minus, or type how many you want of each product.",
     "img": "phone-3bea0980f9.webp",
     "spot": [ 53.33, 13.65, 41.54, 6.41]
    },
    {
     "at": 11.69,
     "say": "The total is always at the bottom. You can download a quote, or save a draft and come back later.",
     "img": "phone-37e900aaf7.webp",
     "spot": [ 1.79, 84.87, 64.07, 5.9]
    },
    {
     "at": 18.16,
     "say": "When you are ready, tap Submit. We receive your order at once.",
     "img": "phone-3bea0980f9.webp",
     "spot": [ 65.36, 84.87, 32.85, 5.9]
    }
   ]
  }
 },
 {
  "id": "myorders",
  "title": "Following your orders",
  "web": {
   "audio": "web-myorders-4472495b.mp3",
   "seconds": 13.66,
   "beats": [
    {
     "at": 0.25,
     "say": "My Orders shows all your orders. The first tile is what you still have to pay.",
     "img": "web-ddbd6bef3c.webp",
     "spot": [ 22.42, 11.22, 76.09, 10.71]
    },
    {
     "at": 5.36,
     "say": "Click an order to open it.",
     "img": "web-74930f22e7.webp",
     "spot": [ 22.5, 44.25, 75.94, 8.03]
    },
    {
     "at": 7.42,
     "say": "You see what you ordered, what you have paid, and the balance.",
     "img": "web-98c1555a65.webp",
     "spot": [ 59.61, 0.26, 40.23, 99.47]
    },
    {
     "at": 11.04,
     "say": "Download the invoice here, or print it.",
     "img": "web-1cdacbe29e.webp",
     "spot": [ 61.56, 50.79, 36.95, 6.05]
    }
   ]
  },
  "phone": {
   "audio": "phone-myorders-5c0623bd.mp3",
   "seconds": 13.69,
   "beats": [
    {
     "at": 0.25,
     "say": "My Orders shows all your orders. The first tile is what you still have to pay.",
     "img": "phone-3ca0e8ef2b.webp",
     "spot": [ 1.79, 12.18, 96.41, 18.57]
    },
    {
     "at": 5.36,
     "say": "Tap an order to open it.",
     "img": "phone-3ca0e8ef2b.webp",
     "spot": [ 1.79, 51.01, 96.41, 13.59]
    },
    {
     "at": 7.45,
     "say": "You see what you ordered, what you have paid, and the balance.",
     "img": "phone-ea76e96e59.webp",
     "spot": [ 0.51, 0.26, 98.97, 99.49]
    },
    {
     "at": 11.07,
     "say": "Download the invoice here, or print it.",
     "img": "phone-ea76e96e59.webp",
     "spot": [ 5.13, 54.62, 90, 5.9]
    }
   ]
  }
 },
 {
  "id": "finish",
  "title": "One last thing",
  "web": {
   "audio": "web-finish-581df19d.mp3",
   "seconds": 11.09,
   "beats": [
    {
     "at": 0.25,
     "say": "Click the moon for a dark screen, and the sun for a light one.",
     "img": "web-e3bd531898.webp",
     "spot": [ 13.59, 90.26, 3.28, 5.53]
    },
    {
     "at": 4.18,
     "say": "That is all. You can come back at any time: Tutorial is the last option in the menu. Happy ordering!",
     "img": "web-e3bd531898.webp",
     "spot": [ 1.48, 48.77, 18.91, 7.19]
    }
   ]
  },
  "phone": {
   "audio": "phone-finish-779214e0.mp3",
   "seconds": 11.08,
   "beats": [
    {
     "at": 0.25,
     "say": "Tap the moon for a dark screen, and the sun for a light one.",
     "img": "phone-eda2efd0df.webp",
     "spot": [ 85.38, 0.64, 12.82, 6.41]
    },
    {
     "at": 4.19,
     "say": "That is all. You can come back at any time: tap More, then Tutorial, the last option. Happy ordering!",
     "img": "phone-852e2ac318.webp",
     "spot": [ 35.13, 86.79, 29.74, 10.77]
    }
   ]
  }
 }
];
