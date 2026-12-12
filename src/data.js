// Démonstration non officielle. Prix indicatifs, à confirmer avec l'établissement.
export const BUSINESS = {
  "slug": "le-vintage-burger-mazingarbe",
  "storageKey": "le-vintage-burger-mazingarbe_cart_v1",
  "name": "Le Vintage Burger",
  "shortName": "Le Vintage Burger",
  "neighborhood": "Mazingarbe, France",
  "tagline": "Burgers faits maison à base de produits frais, autour de Mazingarbe.",
  "heroImage": "/images/hero-loja.webp",
  "heroAlt": "Le Vintage Burger",
  "address": "Mazingarbe",
  "mapsUrl": "https://www.google.com/maps/search/?api=1&query=Le%20Vintage%20Burger%20Mazingarbe",
  "hoursText": "Horaires à confirmer",
  "openLabel": "Démo",
  "closedLabel": "Démo",
  "ratingLabel": "Voir sur Google Maps",
  "whatsapp": "5511977044976",
  "orderTypes": [
    {
      "id": "retirada",
      "label": "À emporter"
    }
  ],
  "payments": [
    "Carte bancaire",
    "Espèces"
  ],
  "paymentSummary": "Carte bancaire et espèces (à confirmer)",
  "highlights": [
    "Fait maison",
    "Seul ou avec frites",
    "Commandez sur WhatsApp"
  ],
  "upgradeOffer": null,
  "primaryCta": {
    "categoryId": "festifs",
    "label": "Burgers festifs"
  },
  "secondaryCta": {
    "categoryId": "classiques",
    "label": "Les classiques"
  },
  "searchPlaceholder": "Chercher dans la carte...",
  "footerSubtext": "Proposition de carte en ligne, pas encore activée.",
  "tutorialSteps": [
    {
      "id": "0",
      "iconName": "smartphone",
      "badge": "1 · Un seul lien",
      "title": "La carte s’ouvre sur le téléphone",
      "desc": "Aucune application : le client ouvre le lien ou scanne le QR code et voit photos et prix.",
      "tip": "Fonctionne depuis Google Maps, Instagram et WhatsApp."
    },
    {
      "id": "1",
      "iconName": "trending",
      "badge": "2 · Suggestions",
      "title": "Une boisson proposée avant l’envoi",
      "desc": "En relisant sa commande, le client ajoute une boisson d’un geste.",
      "tip": "Moins d’allers-retours."
    },
    {
      "id": "2",
      "iconName": "message",
      "badge": "3 · Commande sur WhatsApp",
      "title": "Tout arrive bien organisé",
      "desc": "Articles, quantités, retrait et paiement dans un seul message."
    },
    {
      "id": "3",
      "iconName": "zap",
      "badge": "4 · Sans commission",
      "title": "Les commandes sont à vous",
      "desc": "Le Vintage Burger reçoit les commandes en direct, sans commission.",
      "tip": "Essayez de composer une commande."
    }
  ]
}

export const CATEGORIES = [
  {
    "id": "festifs",
    "name": "Burgers festifs",
    "subtitle": "Carte de Noël"
  },
  {
    "id": "classiques",
    "name": "Les classiques",
    "subtitle": "Seul ou avec frites"
  },
  {
    "id": "boissons",
    "name": "Boissons",
    "subtitle": "Prix à confirmer"
  }
]

export const FEATURED_IDS = [
  "vintage",
  "chti",
  "foiegras",
  "authentique"
]
export const CROSS_SELL_DRINK_IDS = [
  "cola",
  "eau"
]

export const ITEMS = [
  {
    "id": "foiegras",
    "category": "festifs",
    "name": "Le Festif Foie Gras",
    "price": 14.0,
    "image": "/images/foiegras.webp",
    "desc": "Bœuf haché, tranche de foie gras, roquette, tuile de pain d’épices, confit de figues et crème de foie gras maison.",
    "options": [
      {
        "id": "accomp",
        "label": "Accompagnement",
        "type": "single",
        "defaults": [
          0
        ],
        "choices": [
          "Seul",
          {
            "label": "Avec frites",
            "delta": 3.0
          }
        ]
      }
    ],
    "tag": "Noël"
  },
  {
    "id": "saumon",
    "category": "festifs",
    "name": "Le Festif Saumon Frais",
    "price": 14.0,
    "image": "/images/saumon.webp",
    "desc": "Saumon frais mariné, laitue, concombre, tomate et sauce blanche maison.",
    "options": [
      {
        "id": "accomp",
        "label": "Accompagnement",
        "type": "single",
        "defaults": [
          0
        ],
        "choices": [
          "Seul",
          {
            "label": "Avec frites",
            "delta": 3.0
          }
        ]
      }
    ],
    "tag": "Noël"
  },
  {
    "id": "vintage",
    "category": "classiques",
    "name": "Le Vintage Burger",
    "price": 10.0,
    "image": "/images/vintage.webp",
    "desc": "Steak haché, bacon, cheddar, oignons confits, salade, cornichons, sauce BBQ maison.",
    "options": [
      {
        "id": "accomp",
        "label": "Accompagnement",
        "type": "single",
        "defaults": [
          0
        ],
        "choices": [
          "Seul",
          {
            "label": "Avec frites",
            "delta": 3.0
          }
        ]
      }
    ],
    "tag": "La signature"
  },
  {
    "id": "chti",
    "category": "classiques",
    "name": "Le Ch’ti Burger",
    "price": 10.0,
    "image": "/images/chti.webp",
    "desc": "Steak haché, crème de maroilles, maroilles fondu, oignons confits, salade.",
    "options": [
      {
        "id": "accomp",
        "label": "Accompagnement",
        "type": "single",
        "defaults": [
          0
        ],
        "choices": [
          "Seul",
          {
            "label": "Avec frites",
            "delta": 3.0
          }
        ]
      }
    ]
  },
  {
    "id": "authentique",
    "category": "classiques",
    "name": "L’Authentique",
    "price": 14.0,
    "image": "/images/authentique.webp",
    "desc": "Pain ciabatta, steak haché 200 g, mayonnaise maison, ketchup, double cheddar, emmental, tomate, oignon rouge.",
    "options": [
      {
        "id": "accomp",
        "label": "Accompagnement",
        "type": "single",
        "defaults": [
          0
        ],
        "choices": [
          "Seul",
          {
            "label": "Avec frites",
            "delta": 3.0
          }
        ]
      }
    ]
  },
  {
    "id": "raclettebg",
    "category": "classiques",
    "name": "Le Raclette Burger",
    "price": 11.0,
    "image": "/images/raclettebg.webp",
    "desc": "Crudités, bœuf haché, raclette, oignons confits, crème oignons et lardons, poitrine fumée, sauce Vintage.",
    "options": [
      {
        "id": "accomp",
        "label": "Accompagnement",
        "type": "single",
        "defaults": [
          0
        ],
        "choices": [
          "Seul",
          {
            "label": "Avec frites",
            "delta": 3.0
          }
        ]
      }
    ]
  },
  {
    "id": "vg",
    "category": "classiques",
    "name": "Le VG Burger",
    "price": 10.0,
    "image": "/images/vg.webp",
    "desc": "Galette de légumes maison, sauce BM maison, salade, cornichons, oignons confits.",
    "options": [
      {
        "id": "accomp",
        "label": "Accompagnement",
        "type": "single",
        "defaults": [
          0
        ],
        "choices": [
          "Seul",
          {
            "label": "Avec frites",
            "delta": 3.0
          }
        ]
      }
    ]
  },
  {
    "id": "kid",
    "category": "classiques",
    "name": "Le Burger Enfant",
    "price": 6.0,
    "image": "/images/kid.webp",
    "desc": "Steak haché, cheddar, ketchup, salade.",
    "options": [
      {
        "id": "accomp",
        "label": "Accompagnement",
        "type": "single",
        "defaults": [
          0
        ],
        "choices": [
          "Seul",
          {
            "label": "Avec frites",
            "delta": 2.5
          }
        ]
      }
    ]
  },
  {
    "id": "cola",
    "category": "boissons",
    "name": "Soda",
    "price": 2.0,
    "image": "/images/cola.webp",
    "desc": "Coca, Coca zéro, Fanta, Oasis ou Ice Tea. Prix à confirmer.",
    "options": []
  },
  {
    "id": "eau",
    "category": "boissons",
    "name": "Eau",
    "price": 1.0,
    "image": "/images/eau.webp",
    "desc": "Evian. Prix à confirmer.",
    "options": []
  }
]

const eur = new Intl.NumberFormat('fr-FR', { style: 'currency', currency: 'EUR' })
export function formatEUR(v) {
  return eur.format(v)
}

export function isOpenNow() {
  return true
}
