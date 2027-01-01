// The spoken tutorial: words, pictures, voice files and what each sentence lights up.
// The pictures use sample data. Files are in the "tutorial" folder of the GitHub code repository.
import type { Step } from '@project/components/app-shell/TutorialPlayer';

export const TUTORIAL_MEDIA = 'https://cdn.jsdelivr.net/gh/HisExcellencyz/zite-vape-admin-portal@69ec31209abecc2760e3401fe6c7b8489dd5aeda/tutorial/admin/';
export const STEPS: Step[] = [
 {
  "id": "welcome",
  "title": "Getting started",
  "web": {
   "audio": "web-welcome-a9a0a2fe.mp3",
   "seconds": 33.86,
   "beats": [
    {
     "at": 0.25,
     "say": "Welcome to G-Shock Admin. This short tutorial shows how to run orders, payments, products and customers.",
     "img": "web-4e1b51c36e.webp"
    },
    {
     "at": 7.61,
     "say": "This panel on the left is the menu, in short groups. Click a name to open that page.",
     "img": "web-7afbf903b2.webp",
     "spot": [ 0.55, 17.45, 20.78, 65.05]
    },
    {
     "at": 13.55,
     "say": "Click this button, at the bottom of the panel, to see icons only. This gives you more space, and the logo becomes the small one.",
     "img": "web-7afbf903b2.webp",
     "spot": [ 16.41, 90.26, 3.28, 5.53]
    },
    {
     "at": 21.8,
     "say": "Click the same button again to bring back the names.",
     "img": "web-d8903a325c.webp",
     "spot": [ 1.95, 90.79, 3.28, 5.53]
    },
    {
     "at": 25.2,
     "say": "Some pages have tabs at the top. Money, for example, has Payments and Expenses. The top stays in place while you scroll.",
     "img": "web-db7ba2f372.webp",
     "spot": [ 44.09, 0.74, 15.06, 7.11]
    }
   ]
  },
  "phone": {
   "audio": "phone-welcome-cc045d70.mp3",
   "seconds": 29.53,
   "beats": [
    {
     "at": 0.25,
     "say": "Welcome to G-Shock Admin. This short tutorial shows how to run orders, payments, products and customers.",
     "img": "phone-8c17a8816f.webp"
    },
    {
     "at": 7.61,
     "say": "The main pages are at the bottom of the screen. Tap an icon to open its page.",
     "img": "phone-9a77536683.webp",
     "spot": [ 0.51, 91.03, 98.97, 8.72]
    },
    {
     "at": 12.94,
     "say": "Tap More to find the rest, such as Customers.",
     "img": "phone-9a77536683.webp",
     "spot": [ 78.31, 91.67, 20.92, 8.08]
    },
    {
     "at": 16.16,
     "say": "Tap any of these to open it. The Tutorial is always the last one.",
     "img": "phone-ff79b5ace1.webp",
     "spot": [ 0.51, 63.33, 98.97, 36.41]
    },
    {
     "at": 20.87,
     "say": "Some pages have tabs at the top. Money, for example, has Payments and Expenses. The top stays in place while you scroll.",
     "img": "phone-86d9ff5cce.webp",
     "spot": [ 0.51, 7.05, 98.97, 6.92]
    }
   ]
  }
 },
 {
  "id": "dashboard",
  "title": "Dashboard",
  "web": {
   "audio": "web-dashboard-949f3b86.mp3",
   "seconds": 25.57,
   "beats": [
    {
     "at": 0.25,
     "say": "The Dashboard shows how the business is doing. The first tile is your net profit: sales, minus what the goods cost you, minus expenses.",
     "img": "web-694bb8f27b.webp",
     "spot": [ 22.42, 20.06, 30.34, 10.71]
    },
    {
     "at": 9.62,
     "say": "Choose the two dates at the top to look at another period.",
     "img": "web-694bb8f27b.webp",
     "spot": [ 22.5, 12.61, 24.7, 5.79]
    },
    {
     "at": 13.27,
     "say": "The chart compares sales, costs and expenses for each month. The green line is your net profit.",
     "img": "web-aee55abda5.webp",
     "spot": [ 22.42, 42.53, 50.57, 57.21]
    },
    {
     "at": 19.82,
     "say": "Further down, the same figures are in a table, month by month. Click a heading to sort it.",
     "img": "web-1324fdcc66.webp",
     "spot": [ 22.5, 60.69, 75.94, 36.71]
    }
   ]
  },
  "phone": {
   "audio": "phone-dashboard-3c3057cf.mp3",
   "seconds": 25.56,
   "beats": [
    {
     "at": 0.25,
     "say": "The Dashboard shows how the business is doing. The first tile is your net profit: sales, minus what the goods cost you, minus expenses.",
     "img": "phone-9a77536683.webp",
     "spot": [ 1.79, 18.33, 96.41, 9.42]
    },
    {
     "at": 9.62,
     "say": "Choose the two dates at the top to look at another period.",
     "img": "phone-9a77536683.webp",
     "spot": [ 2.05, 12.31, 71, 5.64]
    },
    {
     "at": 13.27,
     "say": "The chart compares sales, costs and expenses for each month. The green line is your net profit.",
     "img": "phone-9a77536683.webp",
     "spot": [ 1.79, 55.99, 96.41, 43.75]
    },
    {
     "at": 19.82,
     "say": "Further down, the same figures are in a table, month by month. Tap a heading to sort it.",
     "img": "phone-a6d0448dc7.webp",
     "spot": [ 2.05, 54.84, 97.44, 35.77]
    }
   ]
  }
 },
 {
  "id": "orders",
  "title": "Following an order",
  "web": {
   "audio": "web-orders-ec7756b6.mp3",
   "seconds": 27.92,
   "beats": [
    {
     "at": 0.25,
     "say": "Orders shows every order in four steps: New, Awaiting Deposit, Fulfillment, and Completed.",
     "img": "web-0abc88c687.webp",
     "spot": [ 23.36, 33.4, 74.22, 3.95]
    },
    {
     "at": 6.73,
     "say": "Drag an order to the next step as it moves along. Or click it to open it.",
     "img": "web-0abc88c687.webp",
     "spot": [ 42.42, 49.98, 17.03, 12.63]
    },
    {
     "at": 11.6,
     "say": "Here you change the status, add a tracking number, and see what was ordered.",
     "img": "web-2523fc7532.webp",
     "spot": [ 61.56, 8.29, 36.95, 9.21]
    },
    {
     "at": 16.19,
     "say": "When the customer pays, type the amount, choose how it was paid, and click Record payment. The balance goes down by itself.",
     "img": "web-c9cc302ea7.webp",
     "spot": [ 61.56, 56.05, 36.95, 28.16]
    },
    {
     "at": 24.22,
     "say": "You can also download a quote or an invoice, or print it.",
     "img": "web-c9cc302ea7.webp",
     "spot": [ 61.56, 86.05, 36.95, 11.84]
    }
   ]
  },
  "phone": {
   "audio": "phone-orders-7799e236.mp3",
   "seconds": 25.24,
   "beats": [
    {
     "at": 0.25,
     "say": "Orders shows every order in four steps: New, Awaiting Deposit, Fulfillment, and Completed.",
     "img": "phone-701ff0e3f3.webp",
     "spot": [ 1.79, 50.75, 96.41, 31.54]
    },
    {
     "at": 6.73,
     "say": "Tap an order to open it.",
     "img": "phone-701ff0e3f3.webp",
     "spot": [ 4.87, 56.39, 90.26, 12.31]
    },
    {
     "at": 8.82,
     "say": "Here you change the status, add a tracking number, and see what was ordered.",
     "img": "phone-16be888c62.webp",
     "spot": [ 5.13, 8.08, 90, 8.97]
    },
    {
     "at": 13.4,
     "say": "When the customer pays, type the amount, choose how it was paid, and tap Record payment. The balance goes down by itself.",
     "img": "phone-a545e328ca.webp",
     "spot": [ 5.13, 59.74, 90, 27.44]
    },
    {
     "at": 21.54,
     "say": "You can also download a quote or an invoice, or print it.",
     "img": "phone-a545e328ca.webp",
     "spot": [ 5.13, 88.97, 90, 10.77]
    }
   ]
  }
 },
 {
  "id": "neworder",
  "title": "Adding an order yourself",
  "web": {
   "audio": "web-neworder-51f98b80.mp3",
   "seconds": 19.3,
   "beats": [
    {
     "at": 0.25,
     "say": "Customers order on the Partner Portal. To place an order for someone who called you, click Add order.",
     "img": "web-0abc88c687.webp",
     "spot": [ 87.68, 1.27, 10.84, 6.05]
    },
    {
     "at": 6.7,
     "say": "Choose the customer. Then add each product, with its quantity. The price fills in by itself.",
     "img": "web-d9563c525c.webp",
     "spot": [ 25.31, 46.84, 49.38, 8.95]
    },
    {
     "at": 12.82,
     "say": "Then click Create order. The stock goes down, and the amount is added to what the customer owes.",
     "img": "web-d9563c525c.webp",
     "spot": [ 65, 65, 9.69, 6.05]
    }
   ]
  },
  "phone": {
   "audio": "phone-neworder-3aaf1efa.mp3",
   "seconds": 19.27,
   "beats": [
    {
     "at": 0.25,
     "say": "Customers order on the Partner Portal. To place an order for someone who called you, tap Add order.",
     "img": "phone-701ff0e3f3.webp",
     "spot": [ 34.62, 11.67, 18.52, 7.44]
    },
    {
     "at": 6.66,
     "say": "Choose the customer. Then add each product, with its quantity. The price fills in by itself.",
     "img": "phone-06b084884b.webp",
     "spot": [ 5.13, 49.74, 89.74, 14.36]
    },
    {
     "at": 12.77,
     "say": "Then tap Create order. The stock goes down, and the amount is added to what the customer owes.",
     "img": "phone-06b084884b.webp",
     "spot": [ 5.13, 78.21, 89.74, 5.9]
    }
   ]
  }
 },
 {
  "id": "money",
  "title": "Payments and expenses",
  "web": {
   "audio": "web-money-27c29dcd.mp3",
   "seconds": 21.45,
   "beats": [
    {
     "at": 0.25,
     "say": "In Money, the Payments tab lists every order, with what was paid and what is still owed.",
     "img": "web-db7ba2f372.webp",
     "spot": [ 22.42, 11.22, 76.09, 10.71]
    },
    {
     "at": 5.8,
     "say": "To record a payment, click Add payment. Choose the order, check the amount and the date, then save.",
     "img": "web-f1e4a035dd.webp",
     "spot": [ 29.61, 25.66, 40.78, 48.68]
    },
    {
     "at": 12.31,
     "say": "The Expenses tab is for costs, such as rent, salaries and transport. Click Add expense for each one, so your net profit stays true.",
     "img": "web-ea93aeaa3a.webp",
     "spot": [ 86.12, 1.27, 12.39, 6.05]
    }
   ]
  },
  "phone": {
   "audio": "phone-money-16162cc6.mp3",
   "seconds": 21.44,
   "beats": [
    {
     "at": 0.25,
     "say": "In Money, the Payments tab lists every order, with what was paid and what is still owed.",
     "img": "phone-86d9ff5cce.webp",
     "spot": [ 1.79, 25.13, 96.41, 18.57]
    },
    {
     "at": 5.8,
     "say": "To record a payment, tap Add payment. Choose the order, check the amount and the date, then save.",
     "img": "phone-83e76008b3.webp",
     "spot": [ 0.51, 23.97, 98.97, 52.05]
    },
    {
     "at": 12.29,
     "say": "The Expenses tab is for costs, such as rent, salaries and transport. Tap Add expense for each one, so your net profit stays true.",
     "img": "phone-926eb37a38.webp",
     "spot": [ 34.62, 17.44, 22.17, 7.44]
    }
   ]
  }
 },
 {
  "id": "products",
  "title": "Products and stock",
  "web": {
   "audio": "web-products-0dbeca11.mp3",
   "seconds": 32.23,
   "beats": [
    {
     "at": 0.25,
     "say": "Products lists everything customers can order, with your cost, the selling price and the stock.",
     "img": "web-e41613e7d7.webp",
     "spot": [ 22.5, 37.21, 76.45, 7.11]
    },
    {
     "at": 6.21,
     "say": "To add one, click Add product. Customers see the selling price and the recommended retail price, but never your cost.",
     "img": "web-0363f4cea0.webp",
     "spot": [ 29.61, 5.13, 40.78, 89.74]
    },
    {
     "at": 14.31,
     "say": "This tile counts the products that have run out. Customers still see them, but cannot order them until you add stock.",
     "img": "web-090de1f78b.webp",
     "spot": [ 73.25, 11.22, 25.26, 10.71]
    },
    {
     "at": 21.78,
     "say": "Categories group your products, in as many levels as you need.",
     "img": "web-580c969f08.webp",
     "spot": [ 29.61, 10.79, 40.78, 78.42]
    },
    {
     "at": 25.9,
     "say": "To add many products at once, click Import. Download the template, fill it in, and upload it.",
     "img": "web-090de1f78b.webp",
     "spot": [ 67.94, 1.27, 9.37, 6.05]
    }
   ]
  },
  "phone": {
   "audio": "phone-products-d3096364.mp3",
   "seconds": 31.92,
   "beats": [
    {
     "at": 0.25,
     "say": "Products lists everything customers can order, with your cost, the selling price and the stock.",
     "img": "phone-8dc5245d4d.webp",
     "spot": [ 1.79, 61.52, 47.95, 38.22]
    },
    {
     "at": 6.21,
     "say": "To add one, tap Add product. Customers see the selling price and the recommended retail price, but never your cost.",
     "img": "phone-f5283c7a3d.webp",
     "spot": [ 0.51, 4.36, 98.97, 91.28]
    },
    {
     "at": 14.21,
     "say": "This tile counts the products that have run out. Customers still see them, but cannot order them until you add stock.",
     "img": "phone-8dc5245d4d.webp",
     "spot": [ 1.79, 28.52, 96.41, 9.42]
    },
    {
     "at": 21.68,
     "say": "Categories group your products, in as many levels as you need.",
     "img": "phone-5f56130771.webp",
     "spot": [ 0.51, 7.69, 98.97, 84.62]
    },
    {
     "at": 25.79,
     "say": "To add many products at once, tap Import. Download the template, fill it in, and upload it.",
     "img": "phone-8dc5245d4d.webp",
     "spot": [ 1.79, 11.67, 16.92, 7.44]
    }
   ]
  }
 },
 {
  "id": "customers",
  "title": "Customers",
  "web": {
   "audio": "web-customers-85da6c84.mp3",
   "seconds": 26.12,
   "beats": [
    {
     "at": 0.25,
     "say": "Customers keeps every business that orders from you, with its orders and its balance.",
     "img": "web-03ab9c39e3.webp",
     "spot": [ 22.42, 16.48, 76.09, 10.71]
    },
    {
     "at": 5.56,
     "say": "To add one, click Add customer. Use the email they will sign in with. The Partner Portal then opens their own account.",
     "img": "web-1ae7ae74cc.webp",
     "spot": [ 31.56, 21.18, 36.88, 20.92]
    },
    {
     "at": 13.62,
     "say": "If a business was added here, and also signed up by itself, the app tells you.",
     "img": "web-b609f5b6f6.webp",
     "spot": [ 23.44, 42.48, 74.06, 6.58]
    },
    {
     "at": 18.83,
     "say": "Click Review and merge, choose which details to keep, then click Merge. All the orders move to one customer.",
     "img": "web-885f2cac3d.webp",
     "spot": [ 23.36, 11.18, 53.28, 77.63]
    }
   ]
  },
  "phone": {
   "audio": "phone-customers-e193f175.mp3",
   "seconds": 27.55,
   "beats": [
    {
     "at": 0.25,
     "say": "To find your customers, tap More, then Customers. You see every business, with its orders and its balance.",
     "img": "phone-cb909a59f3.webp",
     "spot": [ 1.79, 25.13, 96.41, 18.57]
    },
    {
     "at": 7.14,
     "say": "To add one, tap Add customer. Use the email they will sign in with. The Partner Portal then opens their own account.",
     "img": "phone-128aeba3c2.webp",
     "spot": [ 5.13, 23.33, 89.74, 20.38]
    },
    {
     "at": 15.14,
     "say": "If a business was added here, and also signed up by itself, the app tells you.",
     "img": "phone-cb909a59f3.webp",
     "spot": [ 5.13, 64.34, 89.74, 14.36]
    },
    {
     "at": 20.35,
     "say": "Tap Review and merge, choose which details to keep, then tap Merge. All the orders move to one customer.",
     "img": "phone-2096d604ea.webp",
     "spot": [ 0.51, 4.36, 98.97, 91.28]
    }
   ]
  }
 },
 {
  "id": "routes",
  "title": "Addresses and deliveries",
  "web": {
   "audio": "web-routes-f7c1231f.mp3",
   "seconds": 19.22,
   "beats": [
    {
     "at": 0.25,
     "say": "The Addresses tab shows your customers on a map.",
     "img": "web-08626122cd.webp",
     "spot": [ 22.42, 11.22, 52.97, 80.26]
    },
    {
     "at": 3.57,
     "say": "Route Plan finds the best order for your deliveries. First, set where you start.",
     "img": "web-794f9ba2a0.webp",
     "spot": [ 22.42, 20.06, 27.34, 56.58]
    },
    {
     "at": 9,
     "say": "Then choose the customers to visit.",
     "img": "web-421b07afd0.webp",
     "spot": [ 22.42, 45.98, 27.34, 51.58]
    },
    {
     "at": 11.43,
     "say": "Click Plan best route. You see the stops in order, with the distance and the time. You can open the route in Google Maps.",
     "img": "web-5f8dc93bed.webp",
     "spot": [ 50.23, 46.5, 48.28, 51.05]
    }
   ]
  },
  "phone": {
   "audio": "phone-routes-5525265f.mp3",
   "seconds": 19.14,
   "beats": [
    {
     "at": 0.25,
     "say": "The Addresses tab shows your customers on a map.",
     "img": "phone-f3d591e67a.webp",
     "spot": [ 1.79, 20, 96.41, 56.28]
    },
    {
     "at": 3.57,
     "say": "Route Plan finds the best order for your deliveries. First, set where you start.",
     "img": "phone-db5891333f.webp",
     "spot": [ 1.79, 26.15, 96.41, 55.13]
    },
    {
     "at": 9,
     "say": "Then choose the customers to visit.",
     "img": "phone-2aa703013d.webp",
     "spot": [ 1.79, 50.77, 96.41, 48.97]
    },
    {
     "at": 11.43,
     "say": "Tap Plan best route. You see the stops in order, with the distance and the time. You can open the route in Google Maps.",
     "img": "phone-89b7b1ebe4.webp",
     "spot": [ 1.79, 40.64, 96.41, 53.85]
    }
   ]
  }
 },
 {
  "id": "archive",
  "title": "Keeping a copy",
  "web": {
   "audio": "web-archive-c17e0107.mp3",
   "seconds": 10.3,
   "beats": [
    {
     "at": 0.25,
     "say": "To keep a copy of everything, click Archive Now, at the bottom of the menu.",
     "img": "web-694bb8f27b.webp",
     "spot": [ 1.48, 81.18, 18.91, 6.58]
    },
    {
     "at": 5.25,
     "say": "All your data is copied to your Google Sheet. Nothing is removed from the app.",
     "img": "web-29a7f2a6c1.webp",
     "spot": [ 29.61, 35, 40.78, 30]
    }
   ]
  },
  "phone": {
   "audio": "phone-archive-fb94f5ac.mp3",
   "seconds": 9.36,
   "beats": [
    {
     "at": 0.25,
     "say": "To keep a copy of everything, tap More, then Archive Now.",
     "img": "phone-ff79b5ace1.webp",
     "spot": [ 35.13, 75.77, 29.74, 10.77]
    },
    {
     "at": 4.31,
     "say": "All your data is copied to your Google Sheet. Nothing is removed from the app.",
     "img": "phone-4d0044ef5e.webp",
     "spot": [ 0.51, 31.28, 98.97, 37.44]
    }
   ]
  }
 },
 {
  "id": "finish",
  "title": "One last thing",
  "web": {
   "audio": "web-finish-5556344a.mp3",
   "seconds": 9.98,
   "beats": [
    {
     "at": 0.25,
     "say": "Click the moon for a dark screen, and the sun for a light one.",
     "img": "web-694bb8f27b.webp",
     "spot": [ 13.59, 90.26, 3.28, 5.53]
    },
    {
     "at": 4.18,
     "say": "That is all. You can come back at any time: Tutorial is the last option in the menu.",
     "img": "web-694bb8f27b.webp",
     "spot": [ 1.48, 61.57, 18.91, 7.19]
    }
   ]
  },
  "phone": {
   "audio": "phone-finish-1bca083e.mp3",
   "seconds": 10.01,
   "beats": [
    {
     "at": 0.25,
     "say": "Tap the moon for a dark screen, and the sun for a light one.",
     "img": "phone-9a77536683.webp",
     "spot": [ 85.38, 0.64, 12.82, 6.41]
    },
    {
     "at": 4.19,
     "say": "That is all. You can come back at any time: tap More, then Tutorial, the last option.",
     "img": "phone-ff79b5ace1.webp",
     "spot": [ 4.87, 86.79, 29.74, 10.77]
    }
   ]
  }
 }
];
