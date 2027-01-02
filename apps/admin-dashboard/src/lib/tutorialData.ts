// The spoken tutorial: words, pictures, voice files and what each sentence lights up.
// The pictures use sample data. Files are in the "tutorial" folder of the GitHub code repository.
import type { Step } from '@project/components/app-shell/TutorialPlayer';

export const TUTORIAL_MEDIA = 'https://cdn.jsdelivr.net/gh/HisExcellencyz/zite-vape-admin-portal@b5fdec37449c85b59b7099a373f16e150ba63d87/tutorial/admin/';
export const STEPS: Step[] = [
 {
  "id": "welcome",
  "title": "Getting started",
  "web": {
   "audio": "web-welcome-87ce51f4.mp3",
   "seconds": 36.8,
   "beats": [
    {
     "at": 0.25,
     "say": "Welcome to G-Shock Admin. This short tutorial shows how to run orders, payments, products, customers and suppliers.",
     "img": "web-f2db2e4f5d.webp"
    },
    {
     "at": 8.42,
     "say": "This panel on the left is the menu, in short groups. Click a name to open that page.",
     "img": "web-3737ac64ce.webp",
     "spot": [ 0.55, 17.45, 20.78, 65.05]
    },
    {
     "at": 14.36,
     "say": "Click this button, at the bottom of the panel, to see icons only. This gives you more space, and the logo becomes the small one.",
     "img": "web-3737ac64ce.webp",
     "spot": [ 16.41, 90.26, 3.28, 5.53]
    },
    {
     "at": 22.61,
     "say": "Click the same button again to bring back the names.",
     "img": "web-1e3b1a4aa4.webp",
     "spot": [ 1.95, 90.79, 3.28, 5.53]
    },
    {
     "at": 26.01,
     "say": "Some pages have tabs at the top. Finances, for example, has Income and Expenses. The top stays in place while you scroll, and so do the number tiles.",
     "img": "web-0a74ea5863.webp",
     "spot": [ 44.09, 0.6, 13.83, 7.11]
    }
   ]
  },
  "phone": {
   "audio": "phone-welcome-d2624e05.mp3",
   "seconds": 33.3,
   "beats": [
    {
     "at": 0.25,
     "say": "Welcome to G-Shock Admin. This short tutorial shows how to run orders, payments, products, customers and suppliers.",
     "img": "phone-5ae9bc4833.webp"
    },
    {
     "at": 8.42,
     "say": "The main pages are at the bottom of the screen. Tap an icon to open its page.",
     "img": "phone-5ae9bc4833.webp",
     "spot": [ 0.51, 91.03, 98.97, 8.72]
    },
    {
     "at": 13.75,
     "say": "Tap More to find the rest, such as Customers.",
     "img": "phone-5ae9bc4833.webp",
     "spot": [ 78.31, 91.67, 20.92, 8.08]
    },
    {
     "at": 16.97,
     "say": "Tap any of these to open it. The Tutorial is always the last one.",
     "img": "phone-f24688f3d4.webp",
     "spot": [ 0.51, 52.31, 98.97, 47.44]
    },
    {
     "at": 21.68,
     "say": "Some pages have tabs at the top. Finances, for example, has Income and Expenses. The top stays in place while you scroll, and so do the search box and the dates.",
     "img": "phone-4d06c9ef89.webp",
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
     "img": "web-cd244df03e.webp",
     "spot": [ 22.42, 15.05, 38.06, 9.16]
    },
    {
     "at": 9.62,
     "say": "Choose the two dates at the top to look at another period.",
     "img": "web-cd244df03e.webp",
     "spot": [ 22.5, 9.18, 24.7, 5.79]
    },
    {
     "at": 13.27,
     "say": "The chart compares sales, costs and expenses for each month. The green line is your net profit.",
     "img": "web-cd244df03e.webp",
     "spot": [ 22.42, 36.55, 50.57, 63.19]
    },
    {
     "at": 19.82,
     "say": "Further down, the same figures are in a table, month by month. Click a heading to sort it.",
     "img": "web-89da766ba0.webp",
     "spot": [ 22.5, 57.96, 75.94, 41.77]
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
     "img": "phone-5ae9bc4833.webp",
     "spot": [ 1.79, 23.08, 96.41, 9.35]
    },
    {
     "at": 9.62,
     "say": "Choose the two dates at the top to look at another period.",
     "img": "phone-5ae9bc4833.webp",
     "spot": [ 2.05, 8.21, 71, 5.64]
    },
    {
     "at": 13.27,
     "say": "The chart compares sales, costs and expenses for each month. The green line is your net profit.",
     "img": "phone-5ae9bc4833.webp",
     "spot": [ 1.79, 60.5, 96.41, 39.25]
    },
    {
     "at": 19.82,
     "say": "Further down, the same figures are in a table, month by month. Tap a heading to sort it.",
     "img": "phone-8a8e6224df.webp",
     "spot": [ 2.05, 49.13, 97.44, 41.54]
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
     "img": "web-6cb99d65e9.webp",
     "spot": [ 23.36, 29.28, 74.22, 3.95]
    },
    {
     "at": 6.73,
     "say": "Drag an order to the next step as it moves along. Or click it to open it.",
     "img": "web-6cb99d65e9.webp",
     "spot": [ 42.42, 45.86, 17.03, 12.63]
    },
    {
     "at": 11.6,
     "say": "Here you change the status, add a tracking number, and see what was ordered.",
     "img": "web-62a8cc7ef4.webp",
     "spot": [ 61.56, 8.29, 36.95, 9.21]
    },
    {
     "at": 16.19,
     "say": "When the customer pays, type the amount, choose how it was paid, and click Record payment. The balance goes down by itself.",
     "img": "web-1608a200a4.webp",
     "spot": [ 61.56, 56.05, 36.95, 28.16]
    },
    {
     "at": 24.22,
     "say": "You can also download a quote or an invoice, or print it.",
     "img": "web-1608a200a4.webp",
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
     "img": "phone-886447744e.webp",
     "spot": [ 1.79, 52.81, 96.41, 31.54]
    },
    {
     "at": 6.73,
     "say": "Tap an order to open it.",
     "img": "phone-886447744e.webp",
     "spot": [ 4.87, 58.45, 90.26, 12.31]
    },
    {
     "at": 8.82,
     "say": "Here you change the status, add a tracking number, and see what was ordered.",
     "img": "phone-9eb466aaa2.webp",
     "spot": [ 5.13, 8.08, 90, 8.97]
    },
    {
     "at": 13.4,
     "say": "When the customer pays, type the amount, choose how it was paid, and tap Record payment. The balance goes down by itself.",
     "img": "phone-fe96bc8426.webp",
     "spot": [ 5.13, 59.74, 90, 27.44]
    },
    {
     "at": 21.54,
     "say": "You can also download a quote or an invoice, or print it.",
     "img": "phone-fe96bc8426.webp",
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
     "img": "web-6cb99d65e9.webp",
     "spot": [ 87.68, 1.13, 10.84, 6.05]
    },
    {
     "at": 6.7,
     "say": "Choose the customer. Then add each product, with its quantity. The price fills in by itself.",
     "img": "web-4fe7fd9fd8.webp",
     "spot": [ 25.31, 46.84, 49.38, 8.95]
    },
    {
     "at": 12.82,
     "say": "Then click Create order. The stock goes down, and the amount is added to what the customer owes.",
     "img": "web-9fd9da7620.webp",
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
     "img": "phone-886447744e.webp",
     "spot": [ 34.62, 24.36, 18.52, 7.44]
    },
    {
     "at": 6.66,
     "say": "Choose the customer. Then add each product, with its quantity. The price fills in by itself.",
     "img": "phone-c060f8454f.webp",
     "spot": [ 5.13, 49.74, 89.74, 14.36]
    },
    {
     "at": 12.77,
     "say": "Then tap Create order. The stock goes down, and the amount is added to what the customer owes.",
     "img": "phone-c060f8454f.webp",
     "spot": [ 5.13, 78.21, 89.74, 5.9]
    }
   ]
  }
 },
 {
  "id": "money",
  "title": "Income and expenses",
  "web": {
   "audio": "web-money-27c29dcd.mp3",
   "seconds": 21.56,
   "beats": [
    {
     "at": 0.25,
     "say": "Click Income, under Finances, to see every order, with what was paid and what is still owed.",
     "img": "web-95b8c19a98.webp",
     "spot": [ 22.42, 9.05, 76.09, 9.16]
    },
    {
     "at": 6.14,
     "say": "To record a payment, click Add payment. Choose the order, check the amount and the date, then save.",
     "img": "web-92dbab52b9.webp",
     "spot": [ 29.61, 25.66, 40.78, 48.68]
    },
    {
     "at": 12.65,
     "say": "Expenses is for your costs, such as rent, salaries and transport. Click Add expense for each one, so your net profit stays true.",
     "img": "web-7b2facb52b.webp",
     "spot": [ 86.12, 1.13, 12.39, 6.05]
    }
   ]
  },
  "phone": {
   "audio": "phone-money-c9c0a50d.mp3",
   "seconds": 21.45,
   "beats": [
    {
     "at": 0.25,
     "say": "Tap Finances, then Income, to see every order, with what was paid and what is still owed.",
     "img": "phone-4d06c9ef89.webp",
     "spot": [ 1.79, 37.82, 96.41, 18.45]
    },
    {
     "at": 6.05,
     "say": "To record a payment, tap Add payment. Choose the order, check the amount and the date, then save.",
     "img": "phone-fb06e5a5bb.webp",
     "spot": [ 0.51, 23.97, 98.97, 52.05]
    },
    {
     "at": 12.54,
     "say": "Expenses is for your costs, such as rent, salaries and transport. Tap Add expense for each one, so your net profit stays true.",
     "img": "phone-3ad9b00683.webp",
     "spot": [ 34.62, 30.13, 22.17, 7.44]
    }
   ]
  }
 },
 {
  "id": "buying",
  "title": "Buying stock",
  "web": {
   "audio": "web-routes-f7c1231f.mp3",
   "seconds": 31.92,
   "beats": [
    {
     "at": 0.25,
     "say": "When you buy stock, open Expenses and click the Purchases button. You see every purchase, its courier fee, and whether the bill is paid.",
     "img": "web-9ad5f43f2b.webp",
     "spot": [ 31.74, 18.15, 9.63, 6.58]
    },
    {
     "at": 9.2,
     "say": "Click Add purchase. Pick the supplier, or type a new name.",
     "img": "web-6840ba22d3.webp",
     "spot": [ 25.31, 26.84, 32.86, 9.21]
    },
    {
     "at": 13.36,
     "say": "Choose each product, how many you bought, and what one cost.",
     "img": "web-a14d4778bb.webp",
     "spot": [ 25.31, 39.74, 45.94, 6.05]
    },
    {
     "at": 17.25,
     "say": "If a courier brought the goods, add the courier fee. It is counted with your expenses.",
     "img": "web-dcd621cd25.webp",
     "spot": [ 26.33, 50.79, 47.34, 6.05]
    },
    {
     "at": 22.71,
     "say": "Click Save purchase. Your stock goes up, and the bill waits under Suppliers until you pay it. If you have paid already, switch that on first.",
     "img": "web-dcd621cd25.webp",
     "spot": [ 26.33, 62.63, 48.36, 23.82]
    }
   ]
  },
  "phone": {
   "audio": "phone-buying-df65bb55.mp3",
   "seconds": 31.95,
   "beats": [
    {
     "at": 0.25,
     "say": "When you buy stock, open Expenses and tap the Purchases button. You see every purchase, its courier fee, and whether the bill is paid.",
     "img": "phone-0192bf8a94.webp",
     "spot": [ 32.39, 57.04, 31.62, 6.41]
    },
    {
     "at": 9.25,
     "say": "Tap Add purchase. Pick the supplier, or type a new name.",
     "img": "phone-a8a4976a93.webp",
     "spot": [ 5.13, 20.38, 89.74, 8.97]
    },
    {
     "at": 13.39,
     "say": "Choose each product, how many you bought, and what one cost.",
     "img": "phone-d636bd6e5c.webp",
     "spot": [ 5.13, 42.18, 89.74, 11.54]
    },
    {
     "at": 17.28,
     "say": "If a courier brought the goods, add the courier fee. It is counted with your expenses.",
     "img": "phone-6895a67fa9.webp",
     "spot": [ 8.46, 64.36, 83.08, 7.18]
    },
    {
     "at": 22.74,
     "say": "Tap Save purchase. Your stock goes up, and the bill waits under Suppliers until you pay it. If you have paid already, switch that on first.",
     "img": "phone-c100f922e8.webp",
     "spot": [ 5.13, 67.18, 89.74, 28.33]
    }
   ]
  }
 },
 {
  "id": "products",
  "title": "Products and stock",
  "web": {
   "audio": "web-products-2a1388e4.mp3",
   "seconds": 39.96,
   "beats": [
    {
     "at": 0.25,
     "say": "Products lists everything customers can order, with your cost, the selling price and the stock.",
     "img": "web-0dba20beaf.webp",
     "spot": [ 22.5, 33.31, 76.45, 7.11]
    },
    {
     "at": 6.21,
     "say": "To add one, click Add product. Customers see the selling price and the recommended retail price, but never your cost.",
     "img": "web-e0a023ff79.webp",
     "spot": [ 29.61, 5.13, 40.78, 89.74]
    },
    {
     "at": 14.31,
     "say": "This tile counts the products that have run out. Customers still see them, but cannot order them until you add stock.",
     "img": "web-0dba20beaf.webp",
     "spot": [ 73.13, 9.05, 25.39, 9.16]
    },
    {
     "at": 21.78,
     "say": "Categories group your products, in as many levels as you need.",
     "img": "web-6031f894b9.webp",
     "spot": [ 29.61, 10.79, 40.78, 78.42]
    },
    {
     "at": 25.9,
     "say": "To add many products at once, click Import. Download the Excel template, fill it in, then upload it.",
     "img": "web-0dba20beaf.webp",
     "spot": [ 67.94, 1.13, 9.37, 6.05]
    },
    {
     "at": 32.79,
     "say": "Click Export to save the list as an Excel or CSV file. Most pages with a list have this button.",
     "img": "web-694c7f7643.webp",
     "spot": [ 75.67, 6.39, 10.78, 11.05]
    }
   ]
  },
  "phone": {
   "audio": "phone-products-797b97ec.mp3",
   "seconds": 39.74,
   "beats": [
    {
     "at": 0.25,
     "say": "Products lists everything customers can order, with your cost, the selling price and the stock.",
     "img": "phone-66cec668cc.webp",
     "spot": [ 1.79, 57.43, 47.95, 42.32]
    },
    {
     "at": 6.21,
     "say": "To add one, tap Add product. Customers see the selling price and the recommended retail price, but never your cost.",
     "img": "phone-0b432e5552.webp",
     "spot": [ 0.51, 4.36, 98.97, 91.28]
    },
    {
     "at": 14.21,
     "say": "This tile counts the products that have run out. Customers still see them, but cannot order them until you add stock.",
     "img": "phone-66cec668cc.webp",
     "spot": [ 1.79, 35.51, 96.41, 9.35]
    },
    {
     "at": 21.68,
     "say": "Categories group your products, in as many levels as you need.",
     "img": "phone-5f722cc5ee.webp",
     "spot": [ 0.51, 7.69, 98.97, 84.62]
    },
    {
     "at": 25.79,
     "say": "To add many products at once, tap Import. Download the Excel template, fill it in, then upload it.",
     "img": "phone-66cec668cc.webp",
     "spot": [ 1.79, 18.72, 16.92, 7.44]
    },
    {
     "at": 32.53,
     "say": "Tap Export to save the list as an Excel or CSV file. Most pages with a list have this button.",
     "img": "phone-c9892d21ef.webp",
     "spot": [ 0.51, 25.38, 34.62, 10.77]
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
     "img": "web-ddc4f13900.webp",
     "spot": [ 22.42, 14.31, 76.09, 9.16]
    },
    {
     "at": 5.56,
     "say": "To add one, click Add customer. Use the email they will sign in with. The Partner Portal then opens their own account.",
     "img": "web-860ee2df47.webp",
     "spot": [ 31.56, 21.18, 36.88, 20.92]
    },
    {
     "at": 13.62,
     "say": "If a business was added here, and also signed up by itself, the app tells you.",
     "img": "web-ddc4f13900.webp",
     "spot": [ 23.44, 38.36, 74.06, 6.58]
    },
    {
     "at": 18.83,
     "say": "Click Review and merge, choose which details to keep, then click Merge. All the orders move to one customer.",
     "img": "web-0ec080b9fe.webp",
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
     "img": "phone-7b1b95f48a.webp",
     "spot": [ 1.79, 32.18, 96.41, 18.45]
    },
    {
     "at": 7.14,
     "say": "To add one, tap Add customer. Use the email they will sign in with. The Partner Portal then opens their own account.",
     "img": "phone-8158be8286.webp",
     "spot": [ 5.13, 23.33, 89.74, 20.38]
    },
    {
     "at": 15.14,
     "say": "If a business was added here, and also signed up by itself, the app tells you.",
     "img": "phone-7b1b95f48a.webp",
     "spot": [ 5.13, 59.22, 89.74, 14.36]
    },
    {
     "at": 20.35,
     "say": "Tap Review and merge, choose which details to keep, then tap Merge. All the orders move to one customer.",
     "img": "phone-8d7c37d06a.webp",
     "spot": [ 0.51, 4.36, 98.97, 91.28]
    }
   ]
  }
 },
 {
  "id": "suppliers",
  "title": "Paying suppliers",
  "web": {
   "audio": "phone-welcome-cc045d70.mp3",
   "seconds": 19.25,
   "beats": [
    {
     "at": 0.25,
     "say": "Click Suppliers, under People, to see what you owe. Every purchase adds its own bill here.",
     "img": "web-ccf66faa1e.webp",
     "spot": [ 22.42, 14.31, 76.09, 9.16]
    },
    {
     "at": 5.95,
     "say": "Click a supplier to see each bill, and what was paid.",
     "img": "web-58cfebcc97.webp",
     "spot": [ 27.11, 8.75, 45.78, 82.5]
    },
    {
     "at": 9.37,
     "say": "Click Pay, then type the amount: all of it, or only a part. Save the payment, and the bill goes down by itself. The oldest bills are paid first.",
     "img": "web-732801730a.webp",
     "spot": [ 34.06, 44.34, 31.87, 22.37]
    }
   ]
  },
  "phone": {
   "audio": "phone-suppliers-5994ce90.mp3",
   "seconds": 19.09,
   "beats": [
    {
     "at": 0.25,
     "say": "Tap More, then Suppliers, to see what you owe. Every purchase adds its own bill here.",
     "img": "phone-af9dc6ab94.webp",
     "spot": [ 1.79, 32.18, 96.41, 18.45]
    },
    {
     "at": 5.8,
     "say": "Tap a supplier to see each bill, and what was paid.",
     "img": "phone-9e46e3a3aa.webp",
     "spot": [ 0.51, 8.53, 98.97, 82.95]
    },
    {
     "at": 9.2,
     "say": "Tap Pay, then type the amount: all of it, or only a part. Save the payment, and the bill goes down by itself. The oldest bills are paid first.",
     "img": "phone-892d539cb5.webp",
     "spot": [ 5.13, 42.18, 89.74, 21.79]
    }
   ]
  }
 },
 {
  "id": "routes",
  "title": "Addresses and deliveries",
  "web": {
   "audio": "phone-money-16162cc6.mp3",
   "seconds": 19.97,
   "beats": [
    {
     "at": 0.25,
     "say": "Click Addresses, under People, to see your customers on a map.",
     "img": "web-01c917f87e.webp",
     "spot": [ 22.42, 16.21, 52.97, 80.26]
    },
    {
     "at": 4.32,
     "say": "Route Plan finds the best order for your deliveries. First, set where you start.",
     "img": "web-f9ba02bccc.webp",
     "spot": [ 22.42, 18.34, 27.34, 56.58]
    },
    {
     "at": 9.75,
     "say": "Then choose the customers to visit.",
     "img": "web-15eaa2038e.webp",
     "spot": [ 22.42, 45.97, 27.34, 51.58]
    },
    {
     "at": 12.19,
     "say": "Click Plan best route. You see the stops in order, with the distance and the time. You can open the route in Google Maps.",
     "img": "web-99f9463e82.webp",
     "spot": [ 50.23, 46.5, 48.28, 51.05]
    }
   ]
  },
  "phone": {
   "audio": "phone-routes-0a0493e9.mp3",
   "seconds": 19.65,
   "beats": [
    {
     "at": 0.25,
     "say": "Tap More, then Addresses, to see your customers on a map.",
     "img": "phone-bf6a801869.webp",
     "spot": [ 1.79, 22.05, 96.41, 56.28]
    },
    {
     "at": 4.08,
     "say": "Route Plan finds the best order for your deliveries. First, set where you start.",
     "img": "phone-f92321fb23.webp",
     "spot": [ 1.79, 26.15, 96.41, 55.13]
    },
    {
     "at": 9.51,
     "say": "Then choose the customers to visit.",
     "img": "phone-d8387ad169.webp",
     "spot": [ 1.79, 50.77, 96.41, 48.97]
    },
    {
     "at": 11.94,
     "say": "Tap Plan best route. You see the stops in order, with the distance and the time. You can open the route in Google Maps.",
     "img": "phone-46c49f127f.webp",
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
     "img": "web-cd244df03e.webp",
     "spot": [ 1.48, 81.18, 18.91, 6.58]
    },
    {
     "at": 5.25,
     "say": "All your data is copied to your Google Sheet. Nothing is removed from the app.",
     "img": "web-2745078675.webp",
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
     "img": "phone-f24688f3d4.webp",
     "spot": [ 35.13, 75.77, 29.74, 10.77]
    },
    {
     "at": 4.31,
     "say": "All your data is copied to your Google Sheet. Nothing is removed from the app.",
     "img": "phone-58be2d1648.webp",
     "spot": [ 0.51, 30, 98.97, 40]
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
     "img": "web-cd244df03e.webp",
     "spot": [ 13.59, 90.26, 3.28, 5.53]
    },
    {
     "at": 4.18,
     "say": "That is all. You can come back at any time: Tutorial is the last option in the menu.",
     "img": "web-cd244df03e.webp",
     "spot": [ 1.48, 71.77, 18.91, 5.4]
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
     "img": "phone-5ae9bc4833.webp",
     "spot": [ 85.38, 0.64, 12.82, 6.41]
    },
    {
     "at": 4.19,
     "say": "That is all. You can come back at any time: tap More, then Tutorial, the last option.",
     "img": "phone-f24688f3d4.webp",
     "spot": [ 4.87, 86.79, 29.74, 10.77]
    }
   ]
  }
 }
];
