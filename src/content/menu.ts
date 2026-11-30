// Generated from the live wishingcup.com pages; edit freely.

export type MenuItem = { title: string; description: string; image: string | null };
export type MenuGroup = { title: string | null; items: MenuItem[] };
export type MenuCategory = { id: string; title: string; groups: MenuGroup[] };

export const menu: MenuCategory[] = [
  {
    "id": "featured-items",
    "title": "Featured Items",
    "groups": [
      {
        "title": null,
        "items": [
          {
            "title": "Caramelista",
            "description": "Iced shaken espresso · caramel syrup · salted caramel cold foam",
            "image": "/images/menu/3ea7f9be-c43b-4939-80ae-d6bcc1bed11e.jpg"
          },
          {
            "title": "Iced Matcha Latte",
            "description": "Iced Matcha · Choice of Milk",
            "image": "/images/menu/7e9b407b-c927-442f-80e9-d0235d432d0a.jpg"
          },
          {
            "title": "Air Matcha",
            "description": "Matcha · vanilla syrup · whipped oat milk",
            "image": "/images/menu/5f45791f-f48e-4127-94da-40861b78a680.jpg"
          }
        ]
      }
    ]
  },
  {
    "id": "seasonal",
    "title": "Seasonal",
    "groups": [
      {
        "title": "The Cloud",
        "items": [
          {
            "title": "Mango Cloud",
            "description": "Coconut Water · Mango Cold Foam",
            "image": "/images/menu/93674880-1616-4451-a71f-a2bc791cc805.jpg"
          },
          {
            "title": "Matcha Cloud",
            "description": "Coconut Water · Matcha Cold Foam",
            "image": "/images/menu/024301c4-2993-4d33-89a6-1b6669578226.jpg"
          },
          {
            "title": "Coconut Cloud",
            "description": "Coconut Water · Coconut Cold Foam",
            "image": "/images/menu/59c1cbd4-9da2-4671-89ec-3908aa42df66.jpg"
          },
          {
            "title": "Ube Cloud",
            "description": "Coconut Water · Ube Cold Foam",
            "image": "/images/menu/af4035d6-98a2-4a09-9913-3669bc1d6000.jpg"
          }
        ]
      },
      {
        "title": "Refreshers",
        "items": [
          {
            "title": "Berry Fields",
            "description": "Strawberry Refresher · Soda · Fresh Lime",
            "image": "/images/menu/1211d2dc-ff27-4d7f-87ed-8d20c3a361f5.jpg"
          },
          {
            "title": "Mango Spark",
            "description": "Bright, Sparkling Mango Refresher",
            "image": "/images/menu/f1062194-57d4-4e3e-b127-f359f2d30309.jpg"
          }
        ]
      },
      {
        "title": "Wild Yuzu",
        "items": [
          {
            "title": "Wild Yuzu - Espresso",
            "description": "Yuzu · espresso · sparkling water",
            "image": "/images/menu/6ae94b25-bd76-4969-ab2f-163a0b3d7d23.jpg"
          },
          {
            "title": "Wild Yuzu - Matcha",
            "description": "Yuzu · matcha · sparkling water",
            "image": "/images/menu/fd02f930-524e-48d1-9b36-3278ed46e460.jpg"
          }
        ]
      },
      {
        "title": "Mango Bar",
        "items": [
          {
            "title": "Mango Sunset",
            "description": "Matcha · Mango Purée · Mango cold foam",
            "image": "/images/menu/2c6eec6b-081b-41b3-b316-796868012b94.jpg"
          },
          {
            "title": "Mango Spark",
            "description": "Bright, Sparkling Mango Refresher",
            "image": "/images/menu/f1062194-57d4-4e3e-b127-f359f2d30309.jpg"
          },
          {
            "title": "Mango Cloud",
            "description": "Coconut Water · Mango Cold Foam",
            "image": "/images/menu/93674880-1616-4451-a71f-a2bc791cc805.jpg"
          }
        ]
      },
      {
        "title": "Banana Bar",
        "items": [
          {
            "title": "Go Bananas",
            "description": "Matcha · Banana Purée · Banana pudding cold foam",
            "image": "/images/menu/2fefd68f-a020-468b-887b-7359af0810cd.jpg"
          },
          {
            "title": "Banana Buzz",
            "description": "Iced Shaken Espresso · Banana Purée · Banana pudding cold foam",
            "image": "/images/menu/4072e62b-2860-4834-876c-c73c107517d7.jpg"
          },
          {
            "title": "Banana Pudding",
            "description": "",
            "image": "/images/menu/1e09fd7d-47cf-4e28-b997-3f6d7c9144c9.jpg"
          }
        ]
      },
      {
        "title": "Ube Bar",
        "items": [
          {
            "title": "Ube Cloud",
            "description": "Coconut Water · Ube Cold Foam",
            "image": "/images/menu/af4035d6-98a2-4a09-9913-3669bc1d6000.jpg"
          },
          {
            "title": "Royal Ube - Espresso",
            "description": "Espresso · Condensed milk · Ube cold foam",
            "image": "/images/menu/81fd3d5e-5ee4-418e-b282-36a1c4e98ee1.jpg"
          },
          {
            "title": "Royal Ube - Matcha",
            "description": "Matcha · Condensed milk · Ube cold foam",
            "image": "/images/menu/e9ddb6ba-aed2-4323-9d0f-21d0c3e386cd.jpg"
          }
        ]
      }
    ]
  },
  {
    "id": "coffee",
    "title": "Coffee",
    "groups": [
      {
        "title": "Iced Espresso",
        "items": [
          {
            "title": "Caramelista",
            "description": "Iced shaken espresso · caramel syrup · salted caramel cold foam",
            "image": "/images/menu/3ea7f9be-c43b-4939-80ae-d6bcc1bed11e.jpg"
          },
          {
            "title": "Dulce Latte",
            "description": "A rich, velvety latte made with sweetened condensed milk for a caramel-like flavor.",
            "image": "/images/menu/23576f40-1b36-41f4-b848-50544803019c.jpg"
          },
          {
            "title": "Einspanner",
            "description": "A classic Viennese treat — bold espresso topped with a thick layer of sweet whipped cream.",
            "image": "/images/menu/f51c1918-6700-4ac1-9d55-81f99ccb00e7.jpg"
          },
          {
            "title": "Iced Latte",
            "description": "Smooth espresso with cold milk over ice",
            "image": "/images/menu/1cbf4777-c22b-47cc-bad5-175ed2378a6f.jpg"
          },
          {
            "title": "Iced Americano",
            "description": "Bold espresso with cold water over ice",
            "image": "/images/menu/64c73014-3784-4926-a753-523072ea12db.jpg"
          },
          {
            "title": "Iced Shaken Espresso",
            "description": "Espresso shaken with ice for a refreshing, frothy finish",
            "image": "/images/menu/e5631fa4-dc3f-4139-8f64-8247c2b36a33.jpg"
          },
          {
            "title": "Iced Mocha",
            "description": "Rich espresso with chocolate and cold milk over ice",
            "image": null
          },
          {
            "title": "Iced Drip Coffee",
            "description": "Freshly brewed coffee served cold over ice",
            "image": "/images/menu/dcfec195-368e-455c-957c-c8e74fc87354.jpg"
          },
          {
            "title": "Banana Buzz",
            "description": "Iced Shaken Espresso · Banana Purée · Banana pudding cold foam",
            "image": "/images/menu/4072e62b-2860-4834-876c-c73c107517d7.jpg"
          },
          {
            "title": "Royal Ube - Espresso",
            "description": "Espresso · Condensed milk · Ube cold foam",
            "image": "/images/menu/81fd3d5e-5ee4-418e-b282-36a1c4e98ee1.jpg"
          }
        ]
      },
      {
        "title": "Hot Coffee",
        "items": [
          {
            "title": "Drip Coffee",
            "description": "Freshly brewed hot coffee made from our signature blend — smooth, balanced, and full-bodied for your everyday caffeine fix.",
            "image": "/images/menu/d3086210-0b2d-4d29-939f-8a16cd2490ed.jpg"
          },
          {
            "title": "Espresso",
            "description": "A bold, concentrated shot of rich coffee with a smooth crema — the heart of all our espresso drinks.",
            "image": "/images/menu/954af0db-c06d-465f-99e2-21b2909bb9fb.jpg"
          },
          {
            "title": "Americano",
            "description": "A smooth espresso diluted with hot water for a lighter, balanced brew — bold in flavor, easy to sip.",
            "image": "/images/menu/185a28c1-ce78-4431-8362-08dbd1b29d0b.jpg"
          },
          {
            "title": "Macchiato",
            "description": "A smooth espresso \"stained\" with a dollop of steamed milk foam — short, intense, and velvety.",
            "image": null
          },
          {
            "title": "Flat White",
            "description": "Velvety smooth and rich — a double shot of espresso blended with silky steamed milk for a creamy finish with no fluff.",
            "image": null
          },
          {
            "title": "Cappuccino",
            "description": "A classic balance of bold espresso, steamed milk, and airy foam — light, frothy, and satisfyingly strong.",
            "image": null
          },
          {
            "title": "Latte",
            "description": "Espresso mellowed with a generous pour of steamed milk and topped with light foam — smooth, creamy, and customizable.",
            "image": "/images/menu/5efaf731-54b5-4efd-a6e3-9c43fd9b5dac.jpg"
          },
          {
            "title": "Mocha",
            "description": "Rich espresso combined with chocolate and steamed milk",
            "image": null
          },
          {
            "title": "Cortado",
            "description": "Equal parts espresso and steamed milk for perfect balance",
            "image": "/images/menu/923b73a8-ca58-4c78-b777-b60e0c874364.jpg"
          }
        ]
      },
      {
        "title": "Cold Brew",
        "items": [
          {
            "title": "Classic Cold Brew",
            "description": "Smooth, rich cold brew steeped to perfection",
            "image": "/images/menu/b48a2f29-7fe7-4416-b018-08f11954db0f.jpg"
          },
          {
            "title": "Nitro Cold Brew",
            "description": "Velvety cold brew infused with nitrogen for a creamy cascade",
            "image": "/images/menu/1a93041b-8686-4f69-8e0a-b4e6d18b36b3.jpg"
          },
          {
            "title": "Dream Float",
            "description": "Nitro cold brew · vanilla syrup · vanilla cold foam",
            "image": "/images/menu/66bd2009-f064-4934-8d73-feacf82bd719.jpg"
          },
          {
            "title": "Karak Chai",
            "description": "Homemade Indian Tea",
            "image": "/images/menu/7c2086de-e673-4ea6-b9ed-e7a923c45e34.jpg"
          },
          {
            "title": "Tea",
            "description": "Choose from our selection of premium teas",
            "image": null
          },
          {
            "title": "Iced Tea",
            "description": "Refreshing iced tea served over ice",
            "image": null
          },
          {
            "title": "Iced Chai Latte",
            "description": "Spiced chai with milk served cold over ice",
            "image": "/images/menu/56fa955d-6240-4f4d-beae-ddca8492f860.jpg"
          },
          {
            "title": "Hot Chai Latte",
            "description": "Warm spiced chai with steamed milk",
            "image": "/images/menu/b4531764-2138-45b7-b528-e27c31fa76f8.jpg"
          },
          {
            "title": "Iced Coco",
            "description": "Rich chocolate drink served cold",
            "image": null
          },
          {
            "title": "Hot Coco",
            "description": "Warm, creamy hot chocolate",
            "image": null
          }
        ]
      }
    ]
  },
  {
    "id": "matcha",
    "title": "Matcha",
    "groups": [
      {
        "title": "Matcha Bar",
        "items": [
          {
            "title": "Classic Matcha Latte",
            "description": "Matcha · Choice of Milk",
            "image": "/images/menu/ea734e73-d350-4558-bbd7-eda97c064b8b.jpg"
          },
          {
            "title": "Matcha Swirl",
            "description": "Matcha · Strawberry Cold Foam · whole milk",
            "image": "/images/menu/77f36908-946d-4eac-9c76-d3fe77d5380e.jpg"
          },
          {
            "title": "Air Matcha",
            "description": "Matcha · vanilla syrup · whipped oat milk",
            "image": "/images/menu/5f45791f-f48e-4127-94da-40861b78a680.jpg"
          },
          {
            "title": "Iced Matcha Latte",
            "description": "Iced Matcha · Choice of Milk",
            "image": "/images/menu/7e9b407b-c927-442f-80e9-d0235d432d0a.jpg"
          },
          {
            "title": "Royal Ube - Matcha",
            "description": "Matcha · Condensed milk · Ube cold foam",
            "image": "/images/menu/e9ddb6ba-aed2-4323-9d0f-21d0c3e386cd.jpg"
          },
          {
            "title": "Go Bananas",
            "description": "Matcha · Banana Purée · Banana pudding cold foam",
            "image": "/images/menu/2fefd68f-a020-468b-887b-7359af0810cd.jpg"
          },
          {
            "title": "Matcha Cloud",
            "description": "Coconut Water · Matcha Cold Foam",
            "image": "/images/menu/024301c4-2993-4d33-89a6-1b6669578226.jpg"
          }
        ]
      }
    ]
  },
  {
    "id": "refreshers",
    "title": "Refreshers",
    "groups": [
      {
        "title": "Refreshers",
        "items": [
          {
            "title": "Mango Spark",
            "description": "Bright, Sparkling Mango Refresher",
            "image": "/images/menu/f1062194-57d4-4e3e-b127-f359f2d30309.jpg"
          },
          {
            "title": "Berry Fields",
            "description": "Strawberry Refresher · Soda · Fresh Lime",
            "image": "/images/menu/1211d2dc-ff27-4d7f-87ed-8d20c3a361f5.jpg"
          },
          {
            "title": "Ube Cloud",
            "description": "Coconut Water · Ube Cold Foam",
            "image": "/images/menu/af4035d6-98a2-4a09-9913-3669bc1d6000.jpg"
          },
          {
            "title": "Mango Cloud",
            "description": "Coconut Water · Mango Cold Foam",
            "image": "/images/menu/93674880-1616-4451-a71f-a2bc791cc805.jpg"
          },
          {
            "title": "Matcha Cloud",
            "description": "Coconut Water · Matcha Cold Foam",
            "image": "/images/menu/024301c4-2993-4d33-89a6-1b6669578226.jpg"
          },
          {
            "title": "Coconut Cloud",
            "description": "Coconut Water · Coconut Cold Foam",
            "image": "/images/menu/59c1cbd4-9da2-4671-89ec-3908aa42df66.jpg"
          },
          {
            "title": "Wild Yuzu - Espresso",
            "description": "Yuzu · espresso · sparkling water",
            "image": "/images/menu/6ae94b25-bd76-4969-ab2f-163a0b3d7d23.jpg"
          },
          {
            "title": "Wild Yuzu - Matcha",
            "description": "Yuzu · matcha · sparkling water",
            "image": "/images/menu/fd02f930-524e-48d1-9b36-3278ed46e460.jpg"
          }
        ]
      }
    ]
  },
  {
    "id": "bottled-drinks",
    "title": "Bottled Drinks",
    "groups": [
      {
        "title": null,
        "items": [
          {
            "title": "Water",
            "description": "Premium bottled water",
            "image": null
          },
          {
            "title": "Celcius",
            "description": "Energy drink",
            "image": null
          }
        ]
      }
    ]
  },
  {
    "id": "breakfast",
    "title": "All Day Breakfast",
    "groups": [
      {
        "title": "Bakery",
        "items": [
          {
            "title": "Plain Croissant",
            "description": "Buttery, flaky French pastry",
            "image": null
          },
          {
            "title": "Almond Croissant",
            "description": "Croissant filled with almond cream",
            "image": "/images/menu/55f108d5-02f0-401a-810c-3a3229dab689.jpg"
          },
          {
            "title": "Chocolate Croissant",
            "description": "Croissant with rich chocolate filling",
            "image": "/images/menu/9eb61a1a-95dc-4d93-8f9d-24418650a792.jpg"
          },
          {
            "title": "Sticky Bun",
            "description": "Sweet cinnamon roll with caramel glaze",
            "image": "/images/menu/9aa29300-9de1-4b0a-8788-74206e977304.jpg"
          },
          {
            "title": "Chia",
            "description": "Chia seed pudding with fresh fruit",
            "image": "/images/menu/49cbfb52-3fc5-4f74-b881-891b99c9c6be.jpg"
          },
          {
            "title": "Greek Yogurt Parfait",
            "description": "Creamy Greek yogurt with granola and berries",
            "image": "/images/menu/5afd56b7-1312-4435-8b5f-e1433f05bdf4.jpg"
          }
        ]
      },
      {
        "title": "Egg Bites",
        "items": [
          {
            "title": "Savory Sunrise (V)",
            "description": "Egg · spinach · tomato · cilantro",
            "image": "/images/menu/2780bf34-e1aa-4581-b244-c962fa6bcfa3.jpg"
          },
          {
            "title": "Smoky Cheddar Pop",
            "description": "Egg · ham · tomato",
            "image": "/images/menu/850bc9cc-0b8f-456a-84c2-2ea2fbbc737f.jpg"
          }
        ]
      },
      {
        "title": "Breakfast Sandwich",
        "items": [
          {
            "title": "Ham it up",
            "description": "Plain Croissant · ham · cheese",
            "image": "/images/menu/9d31d9e1-6cbe-414f-a035-db322edb4ac0.jpg"
          },
          {
            "title": "The Brekkie",
            "description": "Plain Croissant · egg · chipotle cream cheese · avocado · tomato",
            "image": "/images/menu/098c38ff-cf29-4113-a387-e4eb0636c979.jpg"
          }
        ]
      },
      {
        "title": "Tartines",
        "items": [
          {
            "title": "Garden Glow (V)",
            "description": "Avocado · Cream Cheese · Granola · Sourdough",
            "image": "/images/menu/481eb5cf-285e-413f-8378-abc5a3a28bd3.jpg"
          },
          {
            "title": "il Picante Tartine",
            "description": "Sour dough · egg · arugula · prosciutto · balsamic glaze",
            "image": "/images/menu/979175f4-ee30-4579-a93d-c89b33c54681.jpg"
          },
          {
            "title": "Tartine of the Day (V)",
            "description": "Daily special vegetarian tartine",
            "image": "/images/menu/c190ea52-e402-4faa-8827-ed9d544ef61c.jpg"
          },
          {
            "title": "Truffle Scramble Tartine (V)",
            "description": "Sour dough · truffled egg scramble",
            "image": "/images/menu/16c90ed0-3a90-47a2-bcb1-6d1f57a74953.jpg"
          }
        ]
      }
    ]
  },
  {
    "id": "lunch",
    "title": "Lunch",
    "groups": [
      {
        "title": "Sandwich",
        "items": [
          {
            "title": "Truffle Passion",
            "description": "Parmesan Focaccia · roast beef · truffle paste · caramelized onion · arugula · cheese",
            "image": "/images/menu/4c546237-e3a6-4913-8d51-ccf99c9b0aa4.jpg"
          },
          {
            "title": "Smoked Mediterranean (V)",
            "description": "Roasted Eggplant · Bell peppers · Arugula · Whipped Cream Cheese · Basil pesto · Hummus",
            "image": "/images/menu/a6d20d5c-bafc-4bba-af0a-067bcb675e06.jpg"
          },
          {
            "title": "Iberian Deluxe",
            "description": "Parmesan Focaccia · prosciutto · tomato · manchego cheese · spinach",
            "image": "/images/menu/e4e4207a-cd6f-4c2f-b649-9885c9da83f0.jpg"
          },
          {
            "title": "Chipotle Chicken",
            "description": "Parmesan focaccia · creamy chipotle · chicken · spinach · tomato",
            "image": "/images/menu/11110d83-d48b-44ef-87f1-b4c79703fbde.jpg"
          },
          {
            "title": "Caprese (V)",
            "description": "Parmesan focaccia · tomato · pesto · spinach · mozzarella",
            "image": "/images/menu/ca3fa318-574f-496d-8049-e43c5da60148.jpg"
          },
          {
            "title": "Don't Get Too Cheesy (V)",
            "description": "Sour dough · provolone · mozzarella · american cheese · garlic mayo",
            "image": "/images/menu/0fb4ce74-ba96-40d0-9f94-a535e5b96d23.jpg"
          },
          {
            "title": "Sourdough Veggie (V)",
            "description": "Sourdough · tomato · baby spinach · arugula · secret sauce",
            "image": "/images/menu/57ac872e-4821-468d-9fbc-0adab1c3f69b.jpg"
          },
          {
            "title": "Half Sandwich",
            "description": "Melted Brie · Turkey · Cranberry Jam",
            "image": null
          }
        ]
      }
    ]
  },
  {
    "id": "desserts",
    "title": "Bakery & Desserts",
    "groups": [
      {
        "title": "Dessert Bar",
        "items": [
          {
            "title": "Banana Pudding",
            "description": "",
            "image": "/images/menu/1e09fd7d-47cf-4e28-b997-3f6d7c9144c9.jpg"
          },
          {
            "title": "Lotus Cheesecake",
            "description": "",
            "image": "/images/menu/f152cdae-3061-493d-84e9-8cf0f9bfdd0f.jpg"
          },
          {
            "title": "Oreo Nutella Cheesecake",
            "description": "",
            "image": "/images/menu/bc5c7f17-91be-421a-9d96-d7691a46447e.jpg"
          },
          {
            "title": "Chocolate Fudge Cake",
            "description": "",
            "image": null
          },
          {
            "title": "Mixed Berry Cake",
            "description": "Moist cake with fresh mixed berries",
            "image": "/images/menu/8fe25475-92df-4feb-aeb7-9019868d6ac6.jpg"
          },
          {
            "title": "Brownie Bites",
            "description": "Decadent brownie bites with a side of nutella",
            "image": "/images/menu/7a7952f3-43df-4763-9e32-e7a1dcbe5126.jpg"
          }
        ]
      },
      {
        "title": "Bakery",
        "items": [
          {
            "title": "Plain Croissant",
            "description": "",
            "image": null
          },
          {
            "title": "Almond Croissant",
            "description": "",
            "image": "/images/menu/9dfaded5-fa2a-4045-b0c2-be1a0371a3b6.jpg"
          },
          {
            "title": "Chocolate Croissant",
            "description": "",
            "image": "/images/menu/51dc1b69-04eb-4650-837d-b2a10c165136.jpg"
          },
          {
            "title": "Sticky Bun",
            "description": "",
            "image": "/images/menu/541468b0-bfbb-44d7-b6b0-d3b9a8b401a1.jpg"
          }
        ]
      }
    ]
  },
  {
    "id": "pink-elefunt",
    "title": "Pink Elefunt",
    "groups": [
      {
        "title": "Sets",
        "items": [
          {
            "title": "Full Set",
            "description": "",
            "image": null
          },
          {
            "title": "Sweatshirt",
            "description": "",
            "image": null
          },
          {
            "title": "Sweatpants",
            "description": "",
            "image": null
          }
        ]
      }
    ]
  }
];
