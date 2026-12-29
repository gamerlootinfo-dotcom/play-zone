export interface TabooCard {
  id: string;
  word: string;
  forbidden: string[];
  category: string;
}

export const TABOO_CATEGORIES = [
  {
    "id": "all",
    "name": "Hamısı",
    "icon": "🎯"
  },
  {
    "id": "Ev və məişət",
    "name": "Ev və məişət",
    "icon": "🏠"
  },
  {
    "id": "Texnologiya",
    "name": "Texnologiya",
    "icon": "📱"
  },
  {
    "id": "Yemək və içki",
    "name": "Yemək və içki",
    "icon": "🔹"
  },
  {
    "id": "Heyvanlar",
    "name": "Heyvanlar",
    "icon": "🔹"
  },
  {
    "id": "İnsan və peşələr",
    "name": "İnsan və peşələr",
    "icon": "🔹"
  },
  {
    "id": "İdman",
    "name": "İdman",
    "icon": "🔹"
  },
  {
    "id": "Təbiət və coğrafiya",
    "name": "Təbiət və coğrafiya",
    "icon": "🔹"
  },
  {
    "id": "Nəqliyyat",
    "name": "Nəqliyyat",
    "icon": "🔹"
  },
  {
    "id": "Məktəb və elm",
    "name": "Məktəb və elm",
    "icon": "🔹"
  },
  {
    "id": "Kino və əyləncə",
    "name": "Kino və əyləncə",
    "icon": "🔹"
  }
];

export const TABOO_CARDS: TabooCard[] = [
  {
    "id": "1",
    "word": "köhnə soyuducu",
    "forbidden": [
      "mətbəx",
      "soyuq",
      "qida",
      "dondurucu",
      "məişət texnikası"
    ],
    "category": "Ev və məişət"
  },
  {
    "id": "2",
    "word": "yeni soyuducu",
    "forbidden": [
      "mətbəx",
      "soyuq",
      "qida",
      "dondurucu",
      "məişət texnikası"
    ],
    "category": "Ev və məişət"
  },
  {
    "id": "3",
    "word": "böyük soyuducu",
    "forbidden": [
      "mətbəx",
      "soyuq",
      "qida",
      "dondurucu",
      "məişət texnikası"
    ],
    "category": "Ev və məişət"
  },
  {
    "id": "4",
    "word": "kiçik soyuducu",
    "forbidden": [
      "mətbəx",
      "soyuq",
      "qida",
      "dondurucu",
      "məişət texnikası"
    ],
    "category": "Ev və məişət"
  },
  {
    "id": "5",
    "word": "rəngli soyuducu",
    "forbidden": [
      "mətbəx",
      "soyuq",
      "qida",
      "dondurucu",
      "məişət texnikası"
    ],
    "category": "Ev və məişət"
  },
  {
    "id": "6",
    "word": "səssiz soyuducu",
    "forbidden": [
      "mətbəx",
      "soyuq",
      "qida",
      "dondurucu",
      "məişət texnikası"
    ],
    "category": "Ev və məişət"
  },
  {
    "id": "7",
    "word": "sürətli soyuducu",
    "forbidden": [
      "mətbəx",
      "soyuq",
      "qida",
      "dondurucu",
      "məişət texnikası"
    ],
    "category": "Ev və məişət"
  },
  {
    "id": "8",
    "word": "yavaş soyuducu",
    "forbidden": [
      "mətbəx",
      "soyuq",
      "qida",
      "dondurucu",
      "məişət texnikası"
    ],
    "category": "Ev və məişət"
  },
  {
    "id": "9",
    "word": "ağıllı soyuducu",
    "forbidden": [
      "mətbəx",
      "soyuq",
      "qida",
      "dondurucu",
      "məişət texnikası"
    ],
    "category": "Ev və məişət"
  },
  {
    "id": "10",
    "word": "qəribə soyuducu",
    "forbidden": [
      "mətbəx",
      "soyuq",
      "qida",
      "dondurucu",
      "məişət texnikası"
    ],
    "category": "Ev və məişət"
  },
  {
    "id": "11",
    "word": "gizli soyuducu",
    "forbidden": [
      "mətbəx",
      "soyuq",
      "qida",
      "dondurucu",
      "məişət texnikası"
    ],
    "category": "Ev və məişət"
  },
  {
    "id": "12",
    "word": "parlaq soyuducu",
    "forbidden": [
      "mətbəx",
      "soyuq",
      "qida",
      "dondurucu",
      "məişət texnikası"
    ],
    "category": "Ev və məişət"
  },
  {
    "id": "13",
    "word": "qaranlıq soyuducu",
    "forbidden": [
      "mətbəx",
      "soyuq",
      "qida",
      "dondurucu",
      "məişət texnikası"
    ],
    "category": "Ev və məişət"
  },
  {
    "id": "14",
    "word": "bahalı soyuducu",
    "forbidden": [
      "mətbəx",
      "soyuq",
      "qida",
      "dondurucu",
      "məişət texnikası"
    ],
    "category": "Ev və məişət"
  },
  {
    "id": "15",
    "word": "ucuz soyuducu",
    "forbidden": [
      "mətbəx",
      "soyuq",
      "qida",
      "dondurucu",
      "məişət texnikası"
    ],
    "category": "Ev və məişət"
  },
  {
    "id": "16",
    "word": "yumşaq soyuducu",
    "forbidden": [
      "mətbəx",
      "soyuq",
      "qida",
      "dondurucu",
      "məişət texnikası"
    ],
    "category": "Ev və məişət"
  },
  {
    "id": "17",
    "word": "sərt soyuducu",
    "forbidden": [
      "mətbəx",
      "soyuq",
      "qida",
      "dondurucu",
      "məişət texnikası"
    ],
    "category": "Ev və məişət"
  },
  {
    "id": "18",
    "word": "isti soyuducu",
    "forbidden": [
      "mətbəx",
      "soyuq",
      "qida",
      "dondurucu",
      "məişət texnikası"
    ],
    "category": "Ev və məişət"
  },
  {
    "id": "19",
    "word": "soyuq soyuducu",
    "forbidden": [
      "mətbəx",
      "soyuq",
      "qida",
      "dondurucu",
      "məişət texnikası"
    ],
    "category": "Ev və məişət"
  },
  {
    "id": "20",
    "word": "ağır soyuducu",
    "forbidden": [
      "mətbəx",
      "soyuq",
      "qida",
      "dondurucu",
      "məişət texnikası"
    ],
    "category": "Ev və məişət"
  },
  {
    "id": "21",
    "word": "yüngül soyuducu",
    "forbidden": [
      "mətbəx",
      "soyuq",
      "qida",
      "dondurucu",
      "məişət texnikası"
    ],
    "category": "Ev və məişət"
  },
  {
    "id": "22",
    "word": "nəhəng soyuducu",
    "forbidden": [
      "mətbəx",
      "soyuq",
      "qida",
      "dondurucu",
      "məişət texnikası"
    ],
    "category": "Ev və məişət"
  },
  {
    "id": "23",
    "word": "mini soyuducu",
    "forbidden": [
      "mətbəx",
      "soyuq",
      "qida",
      "dondurucu",
      "məişət texnikası"
    ],
    "category": "Ev və məişət"
  },
  {
    "id": "24",
    "word": "məşhur soyuducu",
    "forbidden": [
      "mətbəx",
      "soyuq",
      "qida",
      "dondurucu",
      "məişət texnikası"
    ],
    "category": "Ev və məişət"
  },
  {
    "id": "25",
    "word": "nadir soyuducu",
    "forbidden": [
      "mətbəx",
      "soyuq",
      "qida",
      "dondurucu",
      "məişət texnikası"
    ],
    "category": "Ev və məişət"
  },
  {
    "id": "26",
    "word": "təbii soyuducu",
    "forbidden": [
      "mətbəx",
      "soyuq",
      "qida",
      "dondurucu",
      "məişət texnikası"
    ],
    "category": "Ev və məişət"
  },
  {
    "id": "27",
    "word": "süni soyuducu",
    "forbidden": [
      "mətbəx",
      "soyuq",
      "qida",
      "dondurucu",
      "məişət texnikası"
    ],
    "category": "Ev və məişət"
  },
  {
    "id": "28",
    "word": "şəffaf soyuducu",
    "forbidden": [
      "mətbəx",
      "soyuq",
      "qida",
      "dondurucu",
      "məişət texnikası"
    ],
    "category": "Ev və məişət"
  },
  {
    "id": "29",
    "word": "qızılı soyuducu",
    "forbidden": [
      "mətbəx",
      "soyuq",
      "qida",
      "dondurucu",
      "məişət texnikası"
    ],
    "category": "Ev və məişət"
  },
  {
    "id": "30",
    "word": "gümüşü soyuducu",
    "forbidden": [
      "mətbəx",
      "soyuq",
      "qida",
      "dondurucu",
      "məişət texnikası"
    ],
    "category": "Ev və məişət"
  },
  {
    "id": "31",
    "word": "köhnə paltaryuyan",
    "forbidden": [
      "paltar",
      "su",
      "yumaq",
      "toz",
      "sıxma"
    ],
    "category": "Ev və məişət"
  },
  {
    "id": "32",
    "word": "yeni paltaryuyan",
    "forbidden": [
      "paltar",
      "su",
      "yumaq",
      "toz",
      "sıxma"
    ],
    "category": "Ev və məişət"
  },
  {
    "id": "33",
    "word": "böyük paltaryuyan",
    "forbidden": [
      "paltar",
      "su",
      "yumaq",
      "toz",
      "sıxma"
    ],
    "category": "Ev və məişət"
  },
  {
    "id": "34",
    "word": "kiçik paltaryuyan",
    "forbidden": [
      "paltar",
      "su",
      "yumaq",
      "toz",
      "sıxma"
    ],
    "category": "Ev və məişət"
  },
  {
    "id": "35",
    "word": "rəngli paltaryuyan",
    "forbidden": [
      "paltar",
      "su",
      "yumaq",
      "toz",
      "sıxma"
    ],
    "category": "Ev və məişət"
  },
  {
    "id": "36",
    "word": "səssiz paltaryuyan",
    "forbidden": [
      "paltar",
      "su",
      "yumaq",
      "toz",
      "sıxma"
    ],
    "category": "Ev və məişət"
  },
  {
    "id": "37",
    "word": "sürətli paltaryuyan",
    "forbidden": [
      "paltar",
      "su",
      "yumaq",
      "toz",
      "sıxma"
    ],
    "category": "Ev və məişət"
  },
  {
    "id": "38",
    "word": "yavaş paltaryuyan",
    "forbidden": [
      "paltar",
      "su",
      "yumaq",
      "toz",
      "sıxma"
    ],
    "category": "Ev və məişət"
  },
  {
    "id": "39",
    "word": "ağıllı paltaryuyan",
    "forbidden": [
      "paltar",
      "su",
      "yumaq",
      "toz",
      "sıxma"
    ],
    "category": "Ev və məişət"
  },
  {
    "id": "40",
    "word": "qəribə paltaryuyan",
    "forbidden": [
      "paltar",
      "su",
      "yumaq",
      "toz",
      "sıxma"
    ],
    "category": "Ev və məişət"
  },
  {
    "id": "41",
    "word": "gizli paltaryuyan",
    "forbidden": [
      "paltar",
      "su",
      "yumaq",
      "toz",
      "sıxma"
    ],
    "category": "Ev və məişət"
  },
  {
    "id": "42",
    "word": "parlaq paltaryuyan",
    "forbidden": [
      "paltar",
      "su",
      "yumaq",
      "toz",
      "sıxma"
    ],
    "category": "Ev və məişət"
  },
  {
    "id": "43",
    "word": "qaranlıq paltaryuyan",
    "forbidden": [
      "paltar",
      "su",
      "yumaq",
      "toz",
      "sıxma"
    ],
    "category": "Ev və məişət"
  },
  {
    "id": "44",
    "word": "bahalı paltaryuyan",
    "forbidden": [
      "paltar",
      "su",
      "yumaq",
      "toz",
      "sıxma"
    ],
    "category": "Ev və məişət"
  },
  {
    "id": "45",
    "word": "ucuz paltaryuyan",
    "forbidden": [
      "paltar",
      "su",
      "yumaq",
      "toz",
      "sıxma"
    ],
    "category": "Ev və məişət"
  },
  {
    "id": "46",
    "word": "yumşaq paltaryuyan",
    "forbidden": [
      "paltar",
      "su",
      "yumaq",
      "toz",
      "sıxma"
    ],
    "category": "Ev və məişət"
  },
  {
    "id": "47",
    "word": "sərt paltaryuyan",
    "forbidden": [
      "paltar",
      "su",
      "yumaq",
      "toz",
      "sıxma"
    ],
    "category": "Ev və məişət"
  },
  {
    "id": "48",
    "word": "isti paltaryuyan",
    "forbidden": [
      "paltar",
      "su",
      "yumaq",
      "toz",
      "sıxma"
    ],
    "category": "Ev və məişət"
  },
  {
    "id": "49",
    "word": "soyuq paltaryuyan",
    "forbidden": [
      "paltar",
      "su",
      "yumaq",
      "toz",
      "sıxma"
    ],
    "category": "Ev və məişət"
  },
  {
    "id": "50",
    "word": "ağır paltaryuyan",
    "forbidden": [
      "paltar",
      "su",
      "yumaq",
      "toz",
      "sıxma"
    ],
    "category": "Ev və məişət"
  },
  {
    "id": "51",
    "word": "yüngül paltaryuyan",
    "forbidden": [
      "paltar",
      "su",
      "yumaq",
      "toz",
      "sıxma"
    ],
    "category": "Ev və məişət"
  },
  {
    "id": "52",
    "word": "nəhəng paltaryuyan",
    "forbidden": [
      "paltar",
      "su",
      "yumaq",
      "toz",
      "sıxma"
    ],
    "category": "Ev və məişət"
  },
  {
    "id": "53",
    "word": "mini paltaryuyan",
    "forbidden": [
      "paltar",
      "su",
      "yumaq",
      "toz",
      "sıxma"
    ],
    "category": "Ev və məişət"
  },
  {
    "id": "54",
    "word": "məşhur paltaryuyan",
    "forbidden": [
      "paltar",
      "su",
      "yumaq",
      "toz",
      "sıxma"
    ],
    "category": "Ev və məişət"
  },
  {
    "id": "55",
    "word": "nadir paltaryuyan",
    "forbidden": [
      "paltar",
      "su",
      "yumaq",
      "toz",
      "sıxma"
    ],
    "category": "Ev və məişət"
  },
  {
    "id": "56",
    "word": "təbii paltaryuyan",
    "forbidden": [
      "paltar",
      "su",
      "yumaq",
      "toz",
      "sıxma"
    ],
    "category": "Ev və məişət"
  },
  {
    "id": "57",
    "word": "süni paltaryuyan",
    "forbidden": [
      "paltar",
      "su",
      "yumaq",
      "toz",
      "sıxma"
    ],
    "category": "Ev və məişət"
  },
  {
    "id": "58",
    "word": "şəffaf paltaryuyan",
    "forbidden": [
      "paltar",
      "su",
      "yumaq",
      "toz",
      "sıxma"
    ],
    "category": "Ev və məişət"
  },
  {
    "id": "59",
    "word": "qızılı paltaryuyan",
    "forbidden": [
      "paltar",
      "su",
      "yumaq",
      "toz",
      "sıxma"
    ],
    "category": "Ev və məişət"
  },
  {
    "id": "60",
    "word": "gümüşü paltaryuyan",
    "forbidden": [
      "paltar",
      "su",
      "yumaq",
      "toz",
      "sıxma"
    ],
    "category": "Ev və məişət"
  },
  {
    "id": "61",
    "word": "köhnə televizor",
    "forbidden": [
      "ekran",
      "kanal",
      "pult",
      "film",
      "serial"
    ],
    "category": "Ev və məişət"
  },
  {
    "id": "62",
    "word": "yeni televizor",
    "forbidden": [
      "ekran",
      "kanal",
      "pult",
      "film",
      "serial"
    ],
    "category": "Ev və məişət"
  },
  {
    "id": "63",
    "word": "böyük televizor",
    "forbidden": [
      "ekran",
      "kanal",
      "pult",
      "film",
      "serial"
    ],
    "category": "Ev və məişət"
  },
  {
    "id": "64",
    "word": "kiçik televizor",
    "forbidden": [
      "ekran",
      "kanal",
      "pult",
      "film",
      "serial"
    ],
    "category": "Ev və məişət"
  },
  {
    "id": "65",
    "word": "rəngli televizor",
    "forbidden": [
      "ekran",
      "kanal",
      "pult",
      "film",
      "serial"
    ],
    "category": "Ev və məişət"
  },
  {
    "id": "66",
    "word": "səssiz televizor",
    "forbidden": [
      "ekran",
      "kanal",
      "pult",
      "film",
      "serial"
    ],
    "category": "Ev və məişət"
  },
  {
    "id": "67",
    "word": "sürətli televizor",
    "forbidden": [
      "ekran",
      "kanal",
      "pult",
      "film",
      "serial"
    ],
    "category": "Ev və məişət"
  },
  {
    "id": "68",
    "word": "yavaş televizor",
    "forbidden": [
      "ekran",
      "kanal",
      "pult",
      "film",
      "serial"
    ],
    "category": "Ev və məişət"
  },
  {
    "id": "69",
    "word": "ağıllı televizor",
    "forbidden": [
      "ekran",
      "kanal",
      "pult",
      "film",
      "serial"
    ],
    "category": "Ev və məişət"
  },
  {
    "id": "70",
    "word": "qəribə televizor",
    "forbidden": [
      "ekran",
      "kanal",
      "pult",
      "film",
      "serial"
    ],
    "category": "Ev və məişət"
  },
  {
    "id": "71",
    "word": "gizli televizor",
    "forbidden": [
      "ekran",
      "kanal",
      "pult",
      "film",
      "serial"
    ],
    "category": "Ev və məişət"
  },
  {
    "id": "72",
    "word": "parlaq televizor",
    "forbidden": [
      "ekran",
      "kanal",
      "pult",
      "film",
      "serial"
    ],
    "category": "Ev və məişət"
  },
  {
    "id": "73",
    "word": "qaranlıq televizor",
    "forbidden": [
      "ekran",
      "kanal",
      "pult",
      "film",
      "serial"
    ],
    "category": "Ev və məişət"
  },
  {
    "id": "74",
    "word": "bahalı televizor",
    "forbidden": [
      "ekran",
      "kanal",
      "pult",
      "film",
      "serial"
    ],
    "category": "Ev və məişət"
  },
  {
    "id": "75",
    "word": "ucuz televizor",
    "forbidden": [
      "ekran",
      "kanal",
      "pult",
      "film",
      "serial"
    ],
    "category": "Ev və məişət"
  },
  {
    "id": "76",
    "word": "yumşaq televizor",
    "forbidden": [
      "ekran",
      "kanal",
      "pult",
      "film",
      "serial"
    ],
    "category": "Ev və məişət"
  },
  {
    "id": "77",
    "word": "sərt televizor",
    "forbidden": [
      "ekran",
      "kanal",
      "pult",
      "film",
      "serial"
    ],
    "category": "Ev və məişət"
  },
  {
    "id": "78",
    "word": "isti televizor",
    "forbidden": [
      "ekran",
      "kanal",
      "pult",
      "film",
      "serial"
    ],
    "category": "Ev və məişət"
  },
  {
    "id": "79",
    "word": "soyuq televizor",
    "forbidden": [
      "ekran",
      "kanal",
      "pult",
      "film",
      "serial"
    ],
    "category": "Ev və məişət"
  },
  {
    "id": "80",
    "word": "ağır televizor",
    "forbidden": [
      "ekran",
      "kanal",
      "pult",
      "film",
      "serial"
    ],
    "category": "Ev və məişət"
  },
  {
    "id": "81",
    "word": "yüngül televizor",
    "forbidden": [
      "ekran",
      "kanal",
      "pult",
      "film",
      "serial"
    ],
    "category": "Ev və məişət"
  },
  {
    "id": "82",
    "word": "nəhəng televizor",
    "forbidden": [
      "ekran",
      "kanal",
      "pult",
      "film",
      "serial"
    ],
    "category": "Ev və məişət"
  },
  {
    "id": "83",
    "word": "mini televizor",
    "forbidden": [
      "ekran",
      "kanal",
      "pult",
      "film",
      "serial"
    ],
    "category": "Ev və məişət"
  },
  {
    "id": "84",
    "word": "məşhur televizor",
    "forbidden": [
      "ekran",
      "kanal",
      "pult",
      "film",
      "serial"
    ],
    "category": "Ev və məişət"
  },
  {
    "id": "85",
    "word": "nadir televizor",
    "forbidden": [
      "ekran",
      "kanal",
      "pult",
      "film",
      "serial"
    ],
    "category": "Ev və məişət"
  },
  {
    "id": "86",
    "word": "təbii televizor",
    "forbidden": [
      "ekran",
      "kanal",
      "pult",
      "film",
      "serial"
    ],
    "category": "Ev və məişət"
  },
  {
    "id": "87",
    "word": "süni televizor",
    "forbidden": [
      "ekran",
      "kanal",
      "pult",
      "film",
      "serial"
    ],
    "category": "Ev və məişət"
  },
  {
    "id": "88",
    "word": "şəffaf televizor",
    "forbidden": [
      "ekran",
      "kanal",
      "pult",
      "film",
      "serial"
    ],
    "category": "Ev və məişət"
  },
  {
    "id": "89",
    "word": "qızılı televizor",
    "forbidden": [
      "ekran",
      "kanal",
      "pult",
      "film",
      "serial"
    ],
    "category": "Ev və məişət"
  },
  {
    "id": "90",
    "word": "gümüşü televizor",
    "forbidden": [
      "ekran",
      "kanal",
      "pult",
      "film",
      "serial"
    ],
    "category": "Ev və məişət"
  },
  {
    "id": "91",
    "word": "köhnə divan",
    "forbidden": [
      "oturmaq",
      "qonaq otağı",
      "yumşaq",
      "yastıq",
      "mebel"
    ],
    "category": "Ev və məişət"
  },
  {
    "id": "92",
    "word": "yeni divan",
    "forbidden": [
      "oturmaq",
      "qonaq otağı",
      "yumşaq",
      "yastıq",
      "mebel"
    ],
    "category": "Ev və məişət"
  },
  {
    "id": "93",
    "word": "böyük divan",
    "forbidden": [
      "oturmaq",
      "qonaq otağı",
      "yumşaq",
      "yastıq",
      "mebel"
    ],
    "category": "Ev və məişət"
  },
  {
    "id": "94",
    "word": "kiçik divan",
    "forbidden": [
      "oturmaq",
      "qonaq otağı",
      "yumşaq",
      "yastıq",
      "mebel"
    ],
    "category": "Ev və məişət"
  },
  {
    "id": "95",
    "word": "rəngli divan",
    "forbidden": [
      "oturmaq",
      "qonaq otağı",
      "yumşaq",
      "yastıq",
      "mebel"
    ],
    "category": "Ev və məişət"
  },
  {
    "id": "96",
    "word": "səssiz divan",
    "forbidden": [
      "oturmaq",
      "qonaq otağı",
      "yumşaq",
      "yastıq",
      "mebel"
    ],
    "category": "Ev və məişət"
  },
  {
    "id": "97",
    "word": "sürətli divan",
    "forbidden": [
      "oturmaq",
      "qonaq otağı",
      "yumşaq",
      "yastıq",
      "mebel"
    ],
    "category": "Ev və məişət"
  },
  {
    "id": "98",
    "word": "yavaş divan",
    "forbidden": [
      "oturmaq",
      "qonaq otağı",
      "yumşaq",
      "yastıq",
      "mebel"
    ],
    "category": "Ev və məişət"
  },
  {
    "id": "99",
    "word": "ağıllı divan",
    "forbidden": [
      "oturmaq",
      "qonaq otağı",
      "yumşaq",
      "yastıq",
      "mebel"
    ],
    "category": "Ev və məişət"
  },
  {
    "id": "100",
    "word": "qəribə divan",
    "forbidden": [
      "oturmaq",
      "qonaq otağı",
      "yumşaq",
      "yastıq",
      "mebel"
    ],
    "category": "Ev və məişət"
  },
  {
    "id": "101",
    "word": "gizli divan",
    "forbidden": [
      "oturmaq",
      "qonaq otağı",
      "yumşaq",
      "yastıq",
      "mebel"
    ],
    "category": "Ev və məişət"
  },
  {
    "id": "102",
    "word": "parlaq divan",
    "forbidden": [
      "oturmaq",
      "qonaq otağı",
      "yumşaq",
      "yastıq",
      "mebel"
    ],
    "category": "Ev və məişət"
  },
  {
    "id": "103",
    "word": "qaranlıq divan",
    "forbidden": [
      "oturmaq",
      "qonaq otağı",
      "yumşaq",
      "yastıq",
      "mebel"
    ],
    "category": "Ev və məişət"
  },
  {
    "id": "104",
    "word": "bahalı divan",
    "forbidden": [
      "oturmaq",
      "qonaq otağı",
      "yumşaq",
      "yastıq",
      "mebel"
    ],
    "category": "Ev və məişət"
  },
  {
    "id": "105",
    "word": "ucuz divan",
    "forbidden": [
      "oturmaq",
      "qonaq otağı",
      "yumşaq",
      "yastıq",
      "mebel"
    ],
    "category": "Ev və məişət"
  },
  {
    "id": "106",
    "word": "yumşaq divan",
    "forbidden": [
      "oturmaq",
      "qonaq otağı",
      "yumşaq",
      "yastıq",
      "mebel"
    ],
    "category": "Ev və məişət"
  },
  {
    "id": "107",
    "word": "sərt divan",
    "forbidden": [
      "oturmaq",
      "qonaq otağı",
      "yumşaq",
      "yastıq",
      "mebel"
    ],
    "category": "Ev və məişət"
  },
  {
    "id": "108",
    "word": "isti divan",
    "forbidden": [
      "oturmaq",
      "qonaq otağı",
      "yumşaq",
      "yastıq",
      "mebel"
    ],
    "category": "Ev və məişət"
  },
  {
    "id": "109",
    "word": "soyuq divan",
    "forbidden": [
      "oturmaq",
      "qonaq otağı",
      "yumşaq",
      "yastıq",
      "mebel"
    ],
    "category": "Ev və məişət"
  },
  {
    "id": "110",
    "word": "ağır divan",
    "forbidden": [
      "oturmaq",
      "qonaq otağı",
      "yumşaq",
      "yastıq",
      "mebel"
    ],
    "category": "Ev və məişət"
  },
  {
    "id": "111",
    "word": "yüngül divan",
    "forbidden": [
      "oturmaq",
      "qonaq otağı",
      "yumşaq",
      "yastıq",
      "mebel"
    ],
    "category": "Ev və məişət"
  },
  {
    "id": "112",
    "word": "nəhəng divan",
    "forbidden": [
      "oturmaq",
      "qonaq otağı",
      "yumşaq",
      "yastıq",
      "mebel"
    ],
    "category": "Ev və məişət"
  },
  {
    "id": "113",
    "word": "mini divan",
    "forbidden": [
      "oturmaq",
      "qonaq otağı",
      "yumşaq",
      "yastıq",
      "mebel"
    ],
    "category": "Ev və məişət"
  },
  {
    "id": "114",
    "word": "məşhur divan",
    "forbidden": [
      "oturmaq",
      "qonaq otağı",
      "yumşaq",
      "yastıq",
      "mebel"
    ],
    "category": "Ev və məişət"
  },
  {
    "id": "115",
    "word": "nadir divan",
    "forbidden": [
      "oturmaq",
      "qonaq otağı",
      "yumşaq",
      "yastıq",
      "mebel"
    ],
    "category": "Ev və məişət"
  },
  {
    "id": "116",
    "word": "təbii divan",
    "forbidden": [
      "oturmaq",
      "qonaq otağı",
      "yumşaq",
      "yastıq",
      "mebel"
    ],
    "category": "Ev və məişət"
  },
  {
    "id": "117",
    "word": "süni divan",
    "forbidden": [
      "oturmaq",
      "qonaq otağı",
      "yumşaq",
      "yastıq",
      "mebel"
    ],
    "category": "Ev və məişət"
  },
  {
    "id": "118",
    "word": "şəffaf divan",
    "forbidden": [
      "oturmaq",
      "qonaq otağı",
      "yumşaq",
      "yastıq",
      "mebel"
    ],
    "category": "Ev və məişət"
  },
  {
    "id": "119",
    "word": "qızılı divan",
    "forbidden": [
      "oturmaq",
      "qonaq otağı",
      "yumşaq",
      "yastıq",
      "mebel"
    ],
    "category": "Ev və məişət"
  },
  {
    "id": "120",
    "word": "gümüşü divan",
    "forbidden": [
      "oturmaq",
      "qonaq otağı",
      "yumşaq",
      "yastıq",
      "mebel"
    ],
    "category": "Ev və məişət"
  },
  {
    "id": "121",
    "word": "köhnə mətbəx",
    "forbidden": [
      "yemək",
      "bişirmək",
      "qab",
      "soyuducu",
      "soba"
    ],
    "category": "Ev və məişət"
  },
  {
    "id": "122",
    "word": "yeni mətbəx",
    "forbidden": [
      "yemək",
      "bişirmək",
      "qab",
      "soyuducu",
      "soba"
    ],
    "category": "Ev və məişət"
  },
  {
    "id": "123",
    "word": "böyük mətbəx",
    "forbidden": [
      "yemək",
      "bişirmək",
      "qab",
      "soyuducu",
      "soba"
    ],
    "category": "Ev və məişət"
  },
  {
    "id": "124",
    "word": "kiçik mətbəx",
    "forbidden": [
      "yemək",
      "bişirmək",
      "qab",
      "soyuducu",
      "soba"
    ],
    "category": "Ev və məişət"
  },
  {
    "id": "125",
    "word": "rəngli mətbəx",
    "forbidden": [
      "yemək",
      "bişirmək",
      "qab",
      "soyuducu",
      "soba"
    ],
    "category": "Ev və məişət"
  },
  {
    "id": "126",
    "word": "səssiz mətbəx",
    "forbidden": [
      "yemək",
      "bişirmək",
      "qab",
      "soyuducu",
      "soba"
    ],
    "category": "Ev və məişət"
  },
  {
    "id": "127",
    "word": "sürətli mətbəx",
    "forbidden": [
      "yemək",
      "bişirmək",
      "qab",
      "soyuducu",
      "soba"
    ],
    "category": "Ev və məişət"
  },
  {
    "id": "128",
    "word": "yavaş mətbəx",
    "forbidden": [
      "yemək",
      "bişirmək",
      "qab",
      "soyuducu",
      "soba"
    ],
    "category": "Ev və məişət"
  },
  {
    "id": "129",
    "word": "ağıllı mətbəx",
    "forbidden": [
      "yemək",
      "bişirmək",
      "qab",
      "soyuducu",
      "soba"
    ],
    "category": "Ev və məişət"
  },
  {
    "id": "130",
    "word": "qəribə mətbəx",
    "forbidden": [
      "yemək",
      "bişirmək",
      "qab",
      "soyuducu",
      "soba"
    ],
    "category": "Ev və məişət"
  },
  {
    "id": "131",
    "word": "gizli mətbəx",
    "forbidden": [
      "yemək",
      "bişirmək",
      "qab",
      "soyuducu",
      "soba"
    ],
    "category": "Ev və məişət"
  },
  {
    "id": "132",
    "word": "parlaq mətbəx",
    "forbidden": [
      "yemək",
      "bişirmək",
      "qab",
      "soyuducu",
      "soba"
    ],
    "category": "Ev və məişət"
  },
  {
    "id": "133",
    "word": "qaranlıq mətbəx",
    "forbidden": [
      "yemək",
      "bişirmək",
      "qab",
      "soyuducu",
      "soba"
    ],
    "category": "Ev və məişət"
  },
  {
    "id": "134",
    "word": "bahalı mətbəx",
    "forbidden": [
      "yemək",
      "bişirmək",
      "qab",
      "soyuducu",
      "soba"
    ],
    "category": "Ev və məişət"
  },
  {
    "id": "135",
    "word": "ucuz mətbəx",
    "forbidden": [
      "yemək",
      "bişirmək",
      "qab",
      "soyuducu",
      "soba"
    ],
    "category": "Ev və məişət"
  },
  {
    "id": "136",
    "word": "yumşaq mətbəx",
    "forbidden": [
      "yemək",
      "bişirmək",
      "qab",
      "soyuducu",
      "soba"
    ],
    "category": "Ev və məişət"
  },
  {
    "id": "137",
    "word": "sərt mətbəx",
    "forbidden": [
      "yemək",
      "bişirmək",
      "qab",
      "soyuducu",
      "soba"
    ],
    "category": "Ev və məişət"
  },
  {
    "id": "138",
    "word": "isti mətbəx",
    "forbidden": [
      "yemək",
      "bişirmək",
      "qab",
      "soyuducu",
      "soba"
    ],
    "category": "Ev və məişət"
  },
  {
    "id": "139",
    "word": "soyuq mətbəx",
    "forbidden": [
      "yemək",
      "bişirmək",
      "qab",
      "soyuducu",
      "soba"
    ],
    "category": "Ev və məişət"
  },
  {
    "id": "140",
    "word": "ağır mətbəx",
    "forbidden": [
      "yemək",
      "bişirmək",
      "qab",
      "soyuducu",
      "soba"
    ],
    "category": "Ev və məişət"
  },
  {
    "id": "141",
    "word": "yüngül mətbəx",
    "forbidden": [
      "yemək",
      "bişirmək",
      "qab",
      "soyuducu",
      "soba"
    ],
    "category": "Ev və məişət"
  },
  {
    "id": "142",
    "word": "nəhəng mətbəx",
    "forbidden": [
      "yemək",
      "bişirmək",
      "qab",
      "soyuducu",
      "soba"
    ],
    "category": "Ev və məişət"
  },
  {
    "id": "143",
    "word": "mini mətbəx",
    "forbidden": [
      "yemək",
      "bişirmək",
      "qab",
      "soyuducu",
      "soba"
    ],
    "category": "Ev və məişət"
  },
  {
    "id": "144",
    "word": "məşhur mətbəx",
    "forbidden": [
      "yemək",
      "bişirmək",
      "qab",
      "soyuducu",
      "soba"
    ],
    "category": "Ev və məişət"
  },
  {
    "id": "145",
    "word": "nadir mətbəx",
    "forbidden": [
      "yemək",
      "bişirmək",
      "qab",
      "soyuducu",
      "soba"
    ],
    "category": "Ev və məişət"
  },
  {
    "id": "146",
    "word": "təbii mətbəx",
    "forbidden": [
      "yemək",
      "bişirmək",
      "qab",
      "soyuducu",
      "soba"
    ],
    "category": "Ev və məişət"
  },
  {
    "id": "147",
    "word": "süni mətbəx",
    "forbidden": [
      "yemək",
      "bişirmək",
      "qab",
      "soyuducu",
      "soba"
    ],
    "category": "Ev və məişət"
  },
  {
    "id": "148",
    "word": "şəffaf mətbəx",
    "forbidden": [
      "yemək",
      "bişirmək",
      "qab",
      "soyuducu",
      "soba"
    ],
    "category": "Ev və məişət"
  },
  {
    "id": "149",
    "word": "qızılı mətbəx",
    "forbidden": [
      "yemək",
      "bişirmək",
      "qab",
      "soyuducu",
      "soba"
    ],
    "category": "Ev və məişət"
  },
  {
    "id": "150",
    "word": "gümüşü mətbəx",
    "forbidden": [
      "yemək",
      "bişirmək",
      "qab",
      "soyuducu",
      "soba"
    ],
    "category": "Ev və məişət"
  },
  {
    "id": "151",
    "word": "köhnə tozsoran",
    "forbidden": [
      "təmizlik",
      "toz",
      "xalça",
      "çəkmək",
      "filtr"
    ],
    "category": "Ev və məişət"
  },
  {
    "id": "152",
    "word": "yeni tozsoran",
    "forbidden": [
      "təmizlik",
      "toz",
      "xalça",
      "çəkmək",
      "filtr"
    ],
    "category": "Ev və məişət"
  },
  {
    "id": "153",
    "word": "böyük tozsoran",
    "forbidden": [
      "təmizlik",
      "toz",
      "xalça",
      "çəkmək",
      "filtr"
    ],
    "category": "Ev və məişət"
  },
  {
    "id": "154",
    "word": "kiçik tozsoran",
    "forbidden": [
      "təmizlik",
      "toz",
      "xalça",
      "çəkmək",
      "filtr"
    ],
    "category": "Ev və məişət"
  },
  {
    "id": "155",
    "word": "rəngli tozsoran",
    "forbidden": [
      "təmizlik",
      "toz",
      "xalça",
      "çəkmək",
      "filtr"
    ],
    "category": "Ev və məişət"
  },
  {
    "id": "156",
    "word": "səssiz tozsoran",
    "forbidden": [
      "təmizlik",
      "toz",
      "xalça",
      "çəkmək",
      "filtr"
    ],
    "category": "Ev və məişət"
  },
  {
    "id": "157",
    "word": "sürətli tozsoran",
    "forbidden": [
      "təmizlik",
      "toz",
      "xalça",
      "çəkmək",
      "filtr"
    ],
    "category": "Ev və məişət"
  },
  {
    "id": "158",
    "word": "yavaş tozsoran",
    "forbidden": [
      "təmizlik",
      "toz",
      "xalça",
      "çəkmək",
      "filtr"
    ],
    "category": "Ev və məişət"
  },
  {
    "id": "159",
    "word": "ağıllı tozsoran",
    "forbidden": [
      "təmizlik",
      "toz",
      "xalça",
      "çəkmək",
      "filtr"
    ],
    "category": "Ev və məişət"
  },
  {
    "id": "160",
    "word": "qəribə tozsoran",
    "forbidden": [
      "təmizlik",
      "toz",
      "xalça",
      "çəkmək",
      "filtr"
    ],
    "category": "Ev və məişət"
  },
  {
    "id": "161",
    "word": "gizli tozsoran",
    "forbidden": [
      "təmizlik",
      "toz",
      "xalça",
      "çəkmək",
      "filtr"
    ],
    "category": "Ev və məişət"
  },
  {
    "id": "162",
    "word": "parlaq tozsoran",
    "forbidden": [
      "təmizlik",
      "toz",
      "xalça",
      "çəkmək",
      "filtr"
    ],
    "category": "Ev və məişət"
  },
  {
    "id": "163",
    "word": "qaranlıq tozsoran",
    "forbidden": [
      "təmizlik",
      "toz",
      "xalça",
      "çəkmək",
      "filtr"
    ],
    "category": "Ev və məişət"
  },
  {
    "id": "164",
    "word": "bahalı tozsoran",
    "forbidden": [
      "təmizlik",
      "toz",
      "xalça",
      "çəkmək",
      "filtr"
    ],
    "category": "Ev və məişət"
  },
  {
    "id": "165",
    "word": "ucuz tozsoran",
    "forbidden": [
      "təmizlik",
      "toz",
      "xalça",
      "çəkmək",
      "filtr"
    ],
    "category": "Ev və məişət"
  },
  {
    "id": "166",
    "word": "yumşaq tozsoran",
    "forbidden": [
      "təmizlik",
      "toz",
      "xalça",
      "çəkmək",
      "filtr"
    ],
    "category": "Ev və məişət"
  },
  {
    "id": "167",
    "word": "sərt tozsoran",
    "forbidden": [
      "təmizlik",
      "toz",
      "xalça",
      "çəkmək",
      "filtr"
    ],
    "category": "Ev və məişət"
  },
  {
    "id": "168",
    "word": "isti tozsoran",
    "forbidden": [
      "təmizlik",
      "toz",
      "xalça",
      "çəkmək",
      "filtr"
    ],
    "category": "Ev və məişət"
  },
  {
    "id": "169",
    "word": "soyuq tozsoran",
    "forbidden": [
      "təmizlik",
      "toz",
      "xalça",
      "çəkmək",
      "filtr"
    ],
    "category": "Ev və məişət"
  },
  {
    "id": "170",
    "word": "ağır tozsoran",
    "forbidden": [
      "təmizlik",
      "toz",
      "xalça",
      "çəkmək",
      "filtr"
    ],
    "category": "Ev və məişət"
  },
  {
    "id": "171",
    "word": "yüngül tozsoran",
    "forbidden": [
      "təmizlik",
      "toz",
      "xalça",
      "çəkmək",
      "filtr"
    ],
    "category": "Ev və məişət"
  },
  {
    "id": "172",
    "word": "nəhəng tozsoran",
    "forbidden": [
      "təmizlik",
      "toz",
      "xalça",
      "çəkmək",
      "filtr"
    ],
    "category": "Ev və məişət"
  },
  {
    "id": "173",
    "word": "mini tozsoran",
    "forbidden": [
      "təmizlik",
      "toz",
      "xalça",
      "çəkmək",
      "filtr"
    ],
    "category": "Ev və məişət"
  },
  {
    "id": "174",
    "word": "məşhur tozsoran",
    "forbidden": [
      "təmizlik",
      "toz",
      "xalça",
      "çəkmək",
      "filtr"
    ],
    "category": "Ev və məişət"
  },
  {
    "id": "175",
    "word": "nadir tozsoran",
    "forbidden": [
      "təmizlik",
      "toz",
      "xalça",
      "çəkmək",
      "filtr"
    ],
    "category": "Ev və məişət"
  },
  {
    "id": "176",
    "word": "təbii tozsoran",
    "forbidden": [
      "təmizlik",
      "toz",
      "xalça",
      "çəkmək",
      "filtr"
    ],
    "category": "Ev və məişət"
  },
  {
    "id": "177",
    "word": "süni tozsoran",
    "forbidden": [
      "təmizlik",
      "toz",
      "xalça",
      "çəkmək",
      "filtr"
    ],
    "category": "Ev və məişət"
  },
  {
    "id": "178",
    "word": "şəffaf tozsoran",
    "forbidden": [
      "təmizlik",
      "toz",
      "xalça",
      "çəkmək",
      "filtr"
    ],
    "category": "Ev və məişət"
  },
  {
    "id": "179",
    "word": "qızılı tozsoran",
    "forbidden": [
      "təmizlik",
      "toz",
      "xalça",
      "çəkmək",
      "filtr"
    ],
    "category": "Ev və məişət"
  },
  {
    "id": "180",
    "word": "gümüşü tozsoran",
    "forbidden": [
      "təmizlik",
      "toz",
      "xalça",
      "çəkmək",
      "filtr"
    ],
    "category": "Ev və məişət"
  },
  {
    "id": "181",
    "word": "köhnə ütü",
    "forbidden": [
      "paltar",
      "qırış",
      "isti",
      "ütüləmək",
      "masa"
    ],
    "category": "Ev və məişət"
  },
  {
    "id": "182",
    "word": "yeni ütü",
    "forbidden": [
      "paltar",
      "qırış",
      "isti",
      "ütüləmək",
      "masa"
    ],
    "category": "Ev və məişət"
  },
  {
    "id": "183",
    "word": "böyük ütü",
    "forbidden": [
      "paltar",
      "qırış",
      "isti",
      "ütüləmək",
      "masa"
    ],
    "category": "Ev və məişət"
  },
  {
    "id": "184",
    "word": "kiçik ütü",
    "forbidden": [
      "paltar",
      "qırış",
      "isti",
      "ütüləmək",
      "masa"
    ],
    "category": "Ev və məişət"
  },
  {
    "id": "185",
    "word": "rəngli ütü",
    "forbidden": [
      "paltar",
      "qırış",
      "isti",
      "ütüləmək",
      "masa"
    ],
    "category": "Ev və məişət"
  },
  {
    "id": "186",
    "word": "səssiz ütü",
    "forbidden": [
      "paltar",
      "qırış",
      "isti",
      "ütüləmək",
      "masa"
    ],
    "category": "Ev və məişət"
  },
  {
    "id": "187",
    "word": "sürətli ütü",
    "forbidden": [
      "paltar",
      "qırış",
      "isti",
      "ütüləmək",
      "masa"
    ],
    "category": "Ev və məişət"
  },
  {
    "id": "188",
    "word": "yavaş ütü",
    "forbidden": [
      "paltar",
      "qırış",
      "isti",
      "ütüləmək",
      "masa"
    ],
    "category": "Ev və məişət"
  },
  {
    "id": "189",
    "word": "ağıllı ütü",
    "forbidden": [
      "paltar",
      "qırış",
      "isti",
      "ütüləmək",
      "masa"
    ],
    "category": "Ev və məişət"
  },
  {
    "id": "190",
    "word": "qəribə ütü",
    "forbidden": [
      "paltar",
      "qırış",
      "isti",
      "ütüləmək",
      "masa"
    ],
    "category": "Ev və məişət"
  },
  {
    "id": "191",
    "word": "gizli ütü",
    "forbidden": [
      "paltar",
      "qırış",
      "isti",
      "ütüləmək",
      "masa"
    ],
    "category": "Ev və məişət"
  },
  {
    "id": "192",
    "word": "parlaq ütü",
    "forbidden": [
      "paltar",
      "qırış",
      "isti",
      "ütüləmək",
      "masa"
    ],
    "category": "Ev və məişət"
  },
  {
    "id": "193",
    "word": "qaranlıq ütü",
    "forbidden": [
      "paltar",
      "qırış",
      "isti",
      "ütüləmək",
      "masa"
    ],
    "category": "Ev və məişət"
  },
  {
    "id": "194",
    "word": "bahalı ütü",
    "forbidden": [
      "paltar",
      "qırış",
      "isti",
      "ütüləmək",
      "masa"
    ],
    "category": "Ev və məişət"
  },
  {
    "id": "195",
    "word": "ucuz ütü",
    "forbidden": [
      "paltar",
      "qırış",
      "isti",
      "ütüləmək",
      "masa"
    ],
    "category": "Ev və məişət"
  },
  {
    "id": "196",
    "word": "yumşaq ütü",
    "forbidden": [
      "paltar",
      "qırış",
      "isti",
      "ütüləmək",
      "masa"
    ],
    "category": "Ev və məişət"
  },
  {
    "id": "197",
    "word": "sərt ütü",
    "forbidden": [
      "paltar",
      "qırış",
      "isti",
      "ütüləmək",
      "masa"
    ],
    "category": "Ev və məişət"
  },
  {
    "id": "198",
    "word": "isti ütü",
    "forbidden": [
      "paltar",
      "qırış",
      "isti",
      "ütüləmək",
      "masa"
    ],
    "category": "Ev və məişət"
  },
  {
    "id": "199",
    "word": "soyuq ütü",
    "forbidden": [
      "paltar",
      "qırış",
      "isti",
      "ütüləmək",
      "masa"
    ],
    "category": "Ev və məişət"
  },
  {
    "id": "200",
    "word": "ağır ütü",
    "forbidden": [
      "paltar",
      "qırış",
      "isti",
      "ütüləmək",
      "masa"
    ],
    "category": "Ev və məişət"
  },
  {
    "id": "201",
    "word": "yüngül ütü",
    "forbidden": [
      "paltar",
      "qırış",
      "isti",
      "ütüləmək",
      "masa"
    ],
    "category": "Ev və məişət"
  },
  {
    "id": "202",
    "word": "nəhəng ütü",
    "forbidden": [
      "paltar",
      "qırış",
      "isti",
      "ütüləmək",
      "masa"
    ],
    "category": "Ev və məişət"
  },
  {
    "id": "203",
    "word": "mini ütü",
    "forbidden": [
      "paltar",
      "qırış",
      "isti",
      "ütüləmək",
      "masa"
    ],
    "category": "Ev və məişət"
  },
  {
    "id": "204",
    "word": "məşhur ütü",
    "forbidden": [
      "paltar",
      "qırış",
      "isti",
      "ütüləmək",
      "masa"
    ],
    "category": "Ev və məişət"
  },
  {
    "id": "205",
    "word": "nadir ütü",
    "forbidden": [
      "paltar",
      "qırış",
      "isti",
      "ütüləmək",
      "masa"
    ],
    "category": "Ev və məişət"
  },
  {
    "id": "206",
    "word": "təbii ütü",
    "forbidden": [
      "paltar",
      "qırış",
      "isti",
      "ütüləmək",
      "masa"
    ],
    "category": "Ev və məişət"
  },
  {
    "id": "207",
    "word": "süni ütü",
    "forbidden": [
      "paltar",
      "qırış",
      "isti",
      "ütüləmək",
      "masa"
    ],
    "category": "Ev və məişət"
  },
  {
    "id": "208",
    "word": "şəffaf ütü",
    "forbidden": [
      "paltar",
      "qırış",
      "isti",
      "ütüləmək",
      "masa"
    ],
    "category": "Ev və məişət"
  },
  {
    "id": "209",
    "word": "qızılı ütü",
    "forbidden": [
      "paltar",
      "qırış",
      "isti",
      "ütüləmək",
      "masa"
    ],
    "category": "Ev və məişət"
  },
  {
    "id": "210",
    "word": "gümüşü ütü",
    "forbidden": [
      "paltar",
      "qırış",
      "isti",
      "ütüləmək",
      "masa"
    ],
    "category": "Ev və məişət"
  },
  {
    "id": "211",
    "word": "köhnə pərdə",
    "forbidden": [
      "pəncərə",
      "parça",
      "işıq",
      "asmaq",
      "otaq"
    ],
    "category": "Ev və məişət"
  },
  {
    "id": "212",
    "word": "yeni pərdə",
    "forbidden": [
      "pəncərə",
      "parça",
      "işıq",
      "asmaq",
      "otaq"
    ],
    "category": "Ev və məişət"
  },
  {
    "id": "213",
    "word": "böyük pərdə",
    "forbidden": [
      "pəncərə",
      "parça",
      "işıq",
      "asmaq",
      "otaq"
    ],
    "category": "Ev və məişət"
  },
  {
    "id": "214",
    "word": "kiçik pərdə",
    "forbidden": [
      "pəncərə",
      "parça",
      "işıq",
      "asmaq",
      "otaq"
    ],
    "category": "Ev və məişət"
  },
  {
    "id": "215",
    "word": "rəngli pərdə",
    "forbidden": [
      "pəncərə",
      "parça",
      "işıq",
      "asmaq",
      "otaq"
    ],
    "category": "Ev və məişət"
  },
  {
    "id": "216",
    "word": "səssiz pərdə",
    "forbidden": [
      "pəncərə",
      "parça",
      "işıq",
      "asmaq",
      "otaq"
    ],
    "category": "Ev və məişət"
  },
  {
    "id": "217",
    "word": "sürətli pərdə",
    "forbidden": [
      "pəncərə",
      "parça",
      "işıq",
      "asmaq",
      "otaq"
    ],
    "category": "Ev və məişət"
  },
  {
    "id": "218",
    "word": "yavaş pərdə",
    "forbidden": [
      "pəncərə",
      "parça",
      "işıq",
      "asmaq",
      "otaq"
    ],
    "category": "Ev və məişət"
  },
  {
    "id": "219",
    "word": "ağıllı pərdə",
    "forbidden": [
      "pəncərə",
      "parça",
      "işıq",
      "asmaq",
      "otaq"
    ],
    "category": "Ev və məişət"
  },
  {
    "id": "220",
    "word": "qəribə pərdə",
    "forbidden": [
      "pəncərə",
      "parça",
      "işıq",
      "asmaq",
      "otaq"
    ],
    "category": "Ev və məişət"
  },
  {
    "id": "221",
    "word": "gizli pərdə",
    "forbidden": [
      "pəncərə",
      "parça",
      "işıq",
      "asmaq",
      "otaq"
    ],
    "category": "Ev və məişət"
  },
  {
    "id": "222",
    "word": "parlaq pərdə",
    "forbidden": [
      "pəncərə",
      "parça",
      "işıq",
      "asmaq",
      "otaq"
    ],
    "category": "Ev və məişət"
  },
  {
    "id": "223",
    "word": "qaranlıq pərdə",
    "forbidden": [
      "pəncərə",
      "parça",
      "işıq",
      "asmaq",
      "otaq"
    ],
    "category": "Ev və məişət"
  },
  {
    "id": "224",
    "word": "bahalı pərdə",
    "forbidden": [
      "pəncərə",
      "parça",
      "işıq",
      "asmaq",
      "otaq"
    ],
    "category": "Ev və məişət"
  },
  {
    "id": "225",
    "word": "ucuz pərdə",
    "forbidden": [
      "pəncərə",
      "parça",
      "işıq",
      "asmaq",
      "otaq"
    ],
    "category": "Ev və məişət"
  },
  {
    "id": "226",
    "word": "yumşaq pərdə",
    "forbidden": [
      "pəncərə",
      "parça",
      "işıq",
      "asmaq",
      "otaq"
    ],
    "category": "Ev və məişət"
  },
  {
    "id": "227",
    "word": "sərt pərdə",
    "forbidden": [
      "pəncərə",
      "parça",
      "işıq",
      "asmaq",
      "otaq"
    ],
    "category": "Ev və məişət"
  },
  {
    "id": "228",
    "word": "isti pərdə",
    "forbidden": [
      "pəncərə",
      "parça",
      "işıq",
      "asmaq",
      "otaq"
    ],
    "category": "Ev və məişət"
  },
  {
    "id": "229",
    "word": "soyuq pərdə",
    "forbidden": [
      "pəncərə",
      "parça",
      "işıq",
      "asmaq",
      "otaq"
    ],
    "category": "Ev və məişət"
  },
  {
    "id": "230",
    "word": "ağır pərdə",
    "forbidden": [
      "pəncərə",
      "parça",
      "işıq",
      "asmaq",
      "otaq"
    ],
    "category": "Ev və məişət"
  },
  {
    "id": "231",
    "word": "yüngül pərdə",
    "forbidden": [
      "pəncərə",
      "parça",
      "işıq",
      "asmaq",
      "otaq"
    ],
    "category": "Ev və məişət"
  },
  {
    "id": "232",
    "word": "nəhəng pərdə",
    "forbidden": [
      "pəncərə",
      "parça",
      "işıq",
      "asmaq",
      "otaq"
    ],
    "category": "Ev və məişət"
  },
  {
    "id": "233",
    "word": "mini pərdə",
    "forbidden": [
      "pəncərə",
      "parça",
      "işıq",
      "asmaq",
      "otaq"
    ],
    "category": "Ev və məişət"
  },
  {
    "id": "234",
    "word": "məşhur pərdə",
    "forbidden": [
      "pəncərə",
      "parça",
      "işıq",
      "asmaq",
      "otaq"
    ],
    "category": "Ev və məişət"
  },
  {
    "id": "235",
    "word": "nadir pərdə",
    "forbidden": [
      "pəncərə",
      "parça",
      "işıq",
      "asmaq",
      "otaq"
    ],
    "category": "Ev və məişət"
  },
  {
    "id": "236",
    "word": "təbii pərdə",
    "forbidden": [
      "pəncərə",
      "parça",
      "işıq",
      "asmaq",
      "otaq"
    ],
    "category": "Ev və məişət"
  },
  {
    "id": "237",
    "word": "süni pərdə",
    "forbidden": [
      "pəncərə",
      "parça",
      "işıq",
      "asmaq",
      "otaq"
    ],
    "category": "Ev və məişət"
  },
  {
    "id": "238",
    "word": "şəffaf pərdə",
    "forbidden": [
      "pəncərə",
      "parça",
      "işıq",
      "asmaq",
      "otaq"
    ],
    "category": "Ev və məişət"
  },
  {
    "id": "239",
    "word": "qızılı pərdə",
    "forbidden": [
      "pəncərə",
      "parça",
      "işıq",
      "asmaq",
      "otaq"
    ],
    "category": "Ev və məişət"
  },
  {
    "id": "240",
    "word": "gümüşü pərdə",
    "forbidden": [
      "pəncərə",
      "parça",
      "işıq",
      "asmaq",
      "otaq"
    ],
    "category": "Ev və məişət"
  },
  {
    "id": "241",
    "word": "köhnə lampа",
    "forbidden": [
      "işıq",
      "elektrik",
      "masa",
      "gecə",
      "ampul"
    ],
    "category": "Ev və məişət"
  },
  {
    "id": "242",
    "word": "yeni lampа",
    "forbidden": [
      "işıq",
      "elektrik",
      "masa",
      "gecə",
      "ampul"
    ],
    "category": "Ev və məişət"
  },
  {
    "id": "243",
    "word": "böyük lampа",
    "forbidden": [
      "işıq",
      "elektrik",
      "masa",
      "gecə",
      "ampul"
    ],
    "category": "Ev və məişət"
  },
  {
    "id": "244",
    "word": "kiçik lampа",
    "forbidden": [
      "işıq",
      "elektrik",
      "masa",
      "gecə",
      "ampul"
    ],
    "category": "Ev və məişət"
  },
  {
    "id": "245",
    "word": "rəngli lampа",
    "forbidden": [
      "işıq",
      "elektrik",
      "masa",
      "gecə",
      "ampul"
    ],
    "category": "Ev və məişət"
  },
  {
    "id": "246",
    "word": "səssiz lampа",
    "forbidden": [
      "işıq",
      "elektrik",
      "masa",
      "gecə",
      "ampul"
    ],
    "category": "Ev və məişət"
  },
  {
    "id": "247",
    "word": "sürətli lampа",
    "forbidden": [
      "işıq",
      "elektrik",
      "masa",
      "gecə",
      "ampul"
    ],
    "category": "Ev və məişət"
  },
  {
    "id": "248",
    "word": "yavaş lampа",
    "forbidden": [
      "işıq",
      "elektrik",
      "masa",
      "gecə",
      "ampul"
    ],
    "category": "Ev və məişət"
  },
  {
    "id": "249",
    "word": "ağıllı lampа",
    "forbidden": [
      "işıq",
      "elektrik",
      "masa",
      "gecə",
      "ampul"
    ],
    "category": "Ev və məişət"
  },
  {
    "id": "250",
    "word": "qəribə lampа",
    "forbidden": [
      "işıq",
      "elektrik",
      "masa",
      "gecə",
      "ampul"
    ],
    "category": "Ev və məişət"
  },
  {
    "id": "251",
    "word": "gizli lampа",
    "forbidden": [
      "işıq",
      "elektrik",
      "masa",
      "gecə",
      "ampul"
    ],
    "category": "Ev və məişət"
  },
  {
    "id": "252",
    "word": "parlaq lampа",
    "forbidden": [
      "işıq",
      "elektrik",
      "masa",
      "gecə",
      "ampul"
    ],
    "category": "Ev və məişət"
  },
  {
    "id": "253",
    "word": "qaranlıq lampа",
    "forbidden": [
      "işıq",
      "elektrik",
      "masa",
      "gecə",
      "ampul"
    ],
    "category": "Ev və məişət"
  },
  {
    "id": "254",
    "word": "bahalı lampа",
    "forbidden": [
      "işıq",
      "elektrik",
      "masa",
      "gecə",
      "ampul"
    ],
    "category": "Ev və məişət"
  },
  {
    "id": "255",
    "word": "ucuz lampа",
    "forbidden": [
      "işıq",
      "elektrik",
      "masa",
      "gecə",
      "ampul"
    ],
    "category": "Ev və məişət"
  },
  {
    "id": "256",
    "word": "yumşaq lampа",
    "forbidden": [
      "işıq",
      "elektrik",
      "masa",
      "gecə",
      "ampul"
    ],
    "category": "Ev və məişət"
  },
  {
    "id": "257",
    "word": "sərt lampа",
    "forbidden": [
      "işıq",
      "elektrik",
      "masa",
      "gecə",
      "ampul"
    ],
    "category": "Ev və məişət"
  },
  {
    "id": "258",
    "word": "isti lampа",
    "forbidden": [
      "işıq",
      "elektrik",
      "masa",
      "gecə",
      "ampul"
    ],
    "category": "Ev və məişət"
  },
  {
    "id": "259",
    "word": "soyuq lampа",
    "forbidden": [
      "işıq",
      "elektrik",
      "masa",
      "gecə",
      "ampul"
    ],
    "category": "Ev və məişət"
  },
  {
    "id": "260",
    "word": "ağır lampа",
    "forbidden": [
      "işıq",
      "elektrik",
      "masa",
      "gecə",
      "ampul"
    ],
    "category": "Ev və məişət"
  },
  {
    "id": "261",
    "word": "yüngül lampа",
    "forbidden": [
      "işıq",
      "elektrik",
      "masa",
      "gecə",
      "ampul"
    ],
    "category": "Ev və məişət"
  },
  {
    "id": "262",
    "word": "nəhəng lampа",
    "forbidden": [
      "işıq",
      "elektrik",
      "masa",
      "gecə",
      "ampul"
    ],
    "category": "Ev və məişət"
  },
  {
    "id": "263",
    "word": "mini lampа",
    "forbidden": [
      "işıq",
      "elektrik",
      "masa",
      "gecə",
      "ampul"
    ],
    "category": "Ev və məişət"
  },
  {
    "id": "264",
    "word": "məşhur lampа",
    "forbidden": [
      "işıq",
      "elektrik",
      "masa",
      "gecə",
      "ampul"
    ],
    "category": "Ev və məişət"
  },
  {
    "id": "265",
    "word": "nadir lampа",
    "forbidden": [
      "işıq",
      "elektrik",
      "masa",
      "gecə",
      "ampul"
    ],
    "category": "Ev və məişət"
  },
  {
    "id": "266",
    "word": "təbii lampа",
    "forbidden": [
      "işıq",
      "elektrik",
      "masa",
      "gecə",
      "ampul"
    ],
    "category": "Ev və məişət"
  },
  {
    "id": "267",
    "word": "süni lampа",
    "forbidden": [
      "işıq",
      "elektrik",
      "masa",
      "gecə",
      "ampul"
    ],
    "category": "Ev və məişət"
  },
  {
    "id": "268",
    "word": "şəffaf lampа",
    "forbidden": [
      "işıq",
      "elektrik",
      "masa",
      "gecə",
      "ampul"
    ],
    "category": "Ev və məişət"
  },
  {
    "id": "269",
    "word": "qızılı lampа",
    "forbidden": [
      "işıq",
      "elektrik",
      "masa",
      "gecə",
      "ampul"
    ],
    "category": "Ev və məişət"
  },
  {
    "id": "270",
    "word": "gümüşü lampа",
    "forbidden": [
      "işıq",
      "elektrik",
      "masa",
      "gecə",
      "ampul"
    ],
    "category": "Ev və məişət"
  },
  {
    "id": "271",
    "word": "köhnə açar",
    "forbidden": [
      "qapı",
      "kilid",
      "açmaq",
      "metal",
      "dəstə"
    ],
    "category": "Ev və məişət"
  },
  {
    "id": "272",
    "word": "yeni açar",
    "forbidden": [
      "qapı",
      "kilid",
      "açmaq",
      "metal",
      "dəstə"
    ],
    "category": "Ev və məişət"
  },
  {
    "id": "273",
    "word": "böyük açar",
    "forbidden": [
      "qapı",
      "kilid",
      "açmaq",
      "metal",
      "dəstə"
    ],
    "category": "Ev və məişət"
  },
  {
    "id": "274",
    "word": "kiçik açar",
    "forbidden": [
      "qapı",
      "kilid",
      "açmaq",
      "metal",
      "dəstə"
    ],
    "category": "Ev və məişət"
  },
  {
    "id": "275",
    "word": "rəngli açar",
    "forbidden": [
      "qapı",
      "kilid",
      "açmaq",
      "metal",
      "dəstə"
    ],
    "category": "Ev və məişət"
  },
  {
    "id": "276",
    "word": "səssiz açar",
    "forbidden": [
      "qapı",
      "kilid",
      "açmaq",
      "metal",
      "dəstə"
    ],
    "category": "Ev və məişət"
  },
  {
    "id": "277",
    "word": "sürətli açar",
    "forbidden": [
      "qapı",
      "kilid",
      "açmaq",
      "metal",
      "dəstə"
    ],
    "category": "Ev və məişət"
  },
  {
    "id": "278",
    "word": "yavaş açar",
    "forbidden": [
      "qapı",
      "kilid",
      "açmaq",
      "metal",
      "dəstə"
    ],
    "category": "Ev və məişət"
  },
  {
    "id": "279",
    "word": "ağıllı açar",
    "forbidden": [
      "qapı",
      "kilid",
      "açmaq",
      "metal",
      "dəstə"
    ],
    "category": "Ev və məişət"
  },
  {
    "id": "280",
    "word": "qəribə açar",
    "forbidden": [
      "qapı",
      "kilid",
      "açmaq",
      "metal",
      "dəstə"
    ],
    "category": "Ev və məişət"
  },
  {
    "id": "281",
    "word": "gizli açar",
    "forbidden": [
      "qapı",
      "kilid",
      "açmaq",
      "metal",
      "dəstə"
    ],
    "category": "Ev və məişət"
  },
  {
    "id": "282",
    "word": "parlaq açar",
    "forbidden": [
      "qapı",
      "kilid",
      "açmaq",
      "metal",
      "dəstə"
    ],
    "category": "Ev və məişət"
  },
  {
    "id": "283",
    "word": "qaranlıq açar",
    "forbidden": [
      "qapı",
      "kilid",
      "açmaq",
      "metal",
      "dəstə"
    ],
    "category": "Ev və məişət"
  },
  {
    "id": "284",
    "word": "bahalı açar",
    "forbidden": [
      "qapı",
      "kilid",
      "açmaq",
      "metal",
      "dəstə"
    ],
    "category": "Ev və məişət"
  },
  {
    "id": "285",
    "word": "ucuz açar",
    "forbidden": [
      "qapı",
      "kilid",
      "açmaq",
      "metal",
      "dəstə"
    ],
    "category": "Ev və məişət"
  },
  {
    "id": "286",
    "word": "yumşaq açar",
    "forbidden": [
      "qapı",
      "kilid",
      "açmaq",
      "metal",
      "dəstə"
    ],
    "category": "Ev və məişət"
  },
  {
    "id": "287",
    "word": "sərt açar",
    "forbidden": [
      "qapı",
      "kilid",
      "açmaq",
      "metal",
      "dəstə"
    ],
    "category": "Ev və məişət"
  },
  {
    "id": "288",
    "word": "isti açar",
    "forbidden": [
      "qapı",
      "kilid",
      "açmaq",
      "metal",
      "dəstə"
    ],
    "category": "Ev və məişət"
  },
  {
    "id": "289",
    "word": "soyuq açar",
    "forbidden": [
      "qapı",
      "kilid",
      "açmaq",
      "metal",
      "dəstə"
    ],
    "category": "Ev və məişət"
  },
  {
    "id": "290",
    "word": "ağır açar",
    "forbidden": [
      "qapı",
      "kilid",
      "açmaq",
      "metal",
      "dəstə"
    ],
    "category": "Ev və məişət"
  },
  {
    "id": "291",
    "word": "yüngül açar",
    "forbidden": [
      "qapı",
      "kilid",
      "açmaq",
      "metal",
      "dəstə"
    ],
    "category": "Ev və məişət"
  },
  {
    "id": "292",
    "word": "nəhəng açar",
    "forbidden": [
      "qapı",
      "kilid",
      "açmaq",
      "metal",
      "dəstə"
    ],
    "category": "Ev və məişət"
  },
  {
    "id": "293",
    "word": "mini açar",
    "forbidden": [
      "qapı",
      "kilid",
      "açmaq",
      "metal",
      "dəstə"
    ],
    "category": "Ev və məişət"
  },
  {
    "id": "294",
    "word": "məşhur açar",
    "forbidden": [
      "qapı",
      "kilid",
      "açmaq",
      "metal",
      "dəstə"
    ],
    "category": "Ev və məişət"
  },
  {
    "id": "295",
    "word": "nadir açar",
    "forbidden": [
      "qapı",
      "kilid",
      "açmaq",
      "metal",
      "dəstə"
    ],
    "category": "Ev və məişət"
  },
  {
    "id": "296",
    "word": "təbii açar",
    "forbidden": [
      "qapı",
      "kilid",
      "açmaq",
      "metal",
      "dəstə"
    ],
    "category": "Ev və məişət"
  },
  {
    "id": "297",
    "word": "süni açar",
    "forbidden": [
      "qapı",
      "kilid",
      "açmaq",
      "metal",
      "dəstə"
    ],
    "category": "Ev və məişət"
  },
  {
    "id": "298",
    "word": "şəffaf açar",
    "forbidden": [
      "qapı",
      "kilid",
      "açmaq",
      "metal",
      "dəstə"
    ],
    "category": "Ev və məişət"
  },
  {
    "id": "299",
    "word": "qızılı açar",
    "forbidden": [
      "qapı",
      "kilid",
      "açmaq",
      "metal",
      "dəstə"
    ],
    "category": "Ev və məişət"
  },
  {
    "id": "300",
    "word": "gümüşü açar",
    "forbidden": [
      "qapı",
      "kilid",
      "açmaq",
      "metal",
      "dəstə"
    ],
    "category": "Ev və məişət"
  },
  {
    "id": "301",
    "word": "köhnə kompüter",
    "forbidden": [
      "monitor",
      "klaviatura",
      "siçan",
      "prosessor",
      "internet"
    ],
    "category": "Texnologiya"
  },
  {
    "id": "302",
    "word": "yeni kompüter",
    "forbidden": [
      "monitor",
      "klaviatura",
      "siçan",
      "prosessor",
      "internet"
    ],
    "category": "Texnologiya"
  },
  {
    "id": "303",
    "word": "böyük kompüter",
    "forbidden": [
      "monitor",
      "klaviatura",
      "siçan",
      "prosessor",
      "internet"
    ],
    "category": "Texnologiya"
  },
  {
    "id": "304",
    "word": "kiçik kompüter",
    "forbidden": [
      "monitor",
      "klaviatura",
      "siçan",
      "prosessor",
      "internet"
    ],
    "category": "Texnologiya"
  },
  {
    "id": "305",
    "word": "rəngli kompüter",
    "forbidden": [
      "monitor",
      "klaviatura",
      "siçan",
      "prosessor",
      "internet"
    ],
    "category": "Texnologiya"
  },
  {
    "id": "306",
    "word": "səssiz kompüter",
    "forbidden": [
      "monitor",
      "klaviatura",
      "siçan",
      "prosessor",
      "internet"
    ],
    "category": "Texnologiya"
  },
  {
    "id": "307",
    "word": "sürətli kompüter",
    "forbidden": [
      "monitor",
      "klaviatura",
      "siçan",
      "prosessor",
      "internet"
    ],
    "category": "Texnologiya"
  },
  {
    "id": "308",
    "word": "yavaş kompüter",
    "forbidden": [
      "monitor",
      "klaviatura",
      "siçan",
      "prosessor",
      "internet"
    ],
    "category": "Texnologiya"
  },
  {
    "id": "309",
    "word": "ağıllı kompüter",
    "forbidden": [
      "monitor",
      "klaviatura",
      "siçan",
      "prosessor",
      "internet"
    ],
    "category": "Texnologiya"
  },
  {
    "id": "310",
    "word": "qəribə kompüter",
    "forbidden": [
      "monitor",
      "klaviatura",
      "siçan",
      "prosessor",
      "internet"
    ],
    "category": "Texnologiya"
  },
  {
    "id": "311",
    "word": "gizli kompüter",
    "forbidden": [
      "monitor",
      "klaviatura",
      "siçan",
      "prosessor",
      "internet"
    ],
    "category": "Texnologiya"
  },
  {
    "id": "312",
    "word": "parlaq kompüter",
    "forbidden": [
      "monitor",
      "klaviatura",
      "siçan",
      "prosessor",
      "internet"
    ],
    "category": "Texnologiya"
  },
  {
    "id": "313",
    "word": "qaranlıq kompüter",
    "forbidden": [
      "monitor",
      "klaviatura",
      "siçan",
      "prosessor",
      "internet"
    ],
    "category": "Texnologiya"
  },
  {
    "id": "314",
    "word": "bahalı kompüter",
    "forbidden": [
      "monitor",
      "klaviatura",
      "siçan",
      "prosessor",
      "internet"
    ],
    "category": "Texnologiya"
  },
  {
    "id": "315",
    "word": "ucuz kompüter",
    "forbidden": [
      "monitor",
      "klaviatura",
      "siçan",
      "prosessor",
      "internet"
    ],
    "category": "Texnologiya"
  },
  {
    "id": "316",
    "word": "yumşaq kompüter",
    "forbidden": [
      "monitor",
      "klaviatura",
      "siçan",
      "prosessor",
      "internet"
    ],
    "category": "Texnologiya"
  },
  {
    "id": "317",
    "word": "sərt kompüter",
    "forbidden": [
      "monitor",
      "klaviatura",
      "siçan",
      "prosessor",
      "internet"
    ],
    "category": "Texnologiya"
  },
  {
    "id": "318",
    "word": "isti kompüter",
    "forbidden": [
      "monitor",
      "klaviatura",
      "siçan",
      "prosessor",
      "internet"
    ],
    "category": "Texnologiya"
  },
  {
    "id": "319",
    "word": "soyuq kompüter",
    "forbidden": [
      "monitor",
      "klaviatura",
      "siçan",
      "prosessor",
      "internet"
    ],
    "category": "Texnologiya"
  },
  {
    "id": "320",
    "word": "ağır kompüter",
    "forbidden": [
      "monitor",
      "klaviatura",
      "siçan",
      "prosessor",
      "internet"
    ],
    "category": "Texnologiya"
  },
  {
    "id": "321",
    "word": "yüngül kompüter",
    "forbidden": [
      "monitor",
      "klaviatura",
      "siçan",
      "prosessor",
      "internet"
    ],
    "category": "Texnologiya"
  },
  {
    "id": "322",
    "word": "nəhəng kompüter",
    "forbidden": [
      "monitor",
      "klaviatura",
      "siçan",
      "prosessor",
      "internet"
    ],
    "category": "Texnologiya"
  },
  {
    "id": "323",
    "word": "mini kompüter",
    "forbidden": [
      "monitor",
      "klaviatura",
      "siçan",
      "prosessor",
      "internet"
    ],
    "category": "Texnologiya"
  },
  {
    "id": "324",
    "word": "məşhur kompüter",
    "forbidden": [
      "monitor",
      "klaviatura",
      "siçan",
      "prosessor",
      "internet"
    ],
    "category": "Texnologiya"
  },
  {
    "id": "325",
    "word": "nadir kompüter",
    "forbidden": [
      "monitor",
      "klaviatura",
      "siçan",
      "prosessor",
      "internet"
    ],
    "category": "Texnologiya"
  },
  {
    "id": "326",
    "word": "təbii kompüter",
    "forbidden": [
      "monitor",
      "klaviatura",
      "siçan",
      "prosessor",
      "internet"
    ],
    "category": "Texnologiya"
  },
  {
    "id": "327",
    "word": "süni kompüter",
    "forbidden": [
      "monitor",
      "klaviatura",
      "siçan",
      "prosessor",
      "internet"
    ],
    "category": "Texnologiya"
  },
  {
    "id": "328",
    "word": "şəffaf kompüter",
    "forbidden": [
      "monitor",
      "klaviatura",
      "siçan",
      "prosessor",
      "internet"
    ],
    "category": "Texnologiya"
  },
  {
    "id": "329",
    "word": "qızılı kompüter",
    "forbidden": [
      "monitor",
      "klaviatura",
      "siçan",
      "prosessor",
      "internet"
    ],
    "category": "Texnologiya"
  },
  {
    "id": "330",
    "word": "gümüşü kompüter",
    "forbidden": [
      "monitor",
      "klaviatura",
      "siçan",
      "prosessor",
      "internet"
    ],
    "category": "Texnologiya"
  },
  {
    "id": "331",
    "word": "köhnə telefon",
    "forbidden": [
      "zəng",
      "mesaj",
      "ekran",
      "kamera",
      "mobil"
    ],
    "category": "Texnologiya"
  },
  {
    "id": "332",
    "word": "yeni telefon",
    "forbidden": [
      "zəng",
      "mesaj",
      "ekran",
      "kamera",
      "mobil"
    ],
    "category": "Texnologiya"
  },
  {
    "id": "333",
    "word": "böyük telefon",
    "forbidden": [
      "zəng",
      "mesaj",
      "ekran",
      "kamera",
      "mobil"
    ],
    "category": "Texnologiya"
  },
  {
    "id": "334",
    "word": "kiçik telefon",
    "forbidden": [
      "zəng",
      "mesaj",
      "ekran",
      "kamera",
      "mobil"
    ],
    "category": "Texnologiya"
  },
  {
    "id": "335",
    "word": "rəngli telefon",
    "forbidden": [
      "zəng",
      "mesaj",
      "ekran",
      "kamera",
      "mobil"
    ],
    "category": "Texnologiya"
  },
  {
    "id": "336",
    "word": "səssiz telefon",
    "forbidden": [
      "zəng",
      "mesaj",
      "ekran",
      "kamera",
      "mobil"
    ],
    "category": "Texnologiya"
  },
  {
    "id": "337",
    "word": "sürətli telefon",
    "forbidden": [
      "zəng",
      "mesaj",
      "ekran",
      "kamera",
      "mobil"
    ],
    "category": "Texnologiya"
  },
  {
    "id": "338",
    "word": "yavaş telefon",
    "forbidden": [
      "zəng",
      "mesaj",
      "ekran",
      "kamera",
      "mobil"
    ],
    "category": "Texnologiya"
  },
  {
    "id": "339",
    "word": "ağıllı telefon",
    "forbidden": [
      "zəng",
      "mesaj",
      "ekran",
      "kamera",
      "mobil"
    ],
    "category": "Texnologiya"
  },
  {
    "id": "340",
    "word": "qəribə telefon",
    "forbidden": [
      "zəng",
      "mesaj",
      "ekran",
      "kamera",
      "mobil"
    ],
    "category": "Texnologiya"
  },
  {
    "id": "341",
    "word": "gizli telefon",
    "forbidden": [
      "zəng",
      "mesaj",
      "ekran",
      "kamera",
      "mobil"
    ],
    "category": "Texnologiya"
  },
  {
    "id": "342",
    "word": "parlaq telefon",
    "forbidden": [
      "zəng",
      "mesaj",
      "ekran",
      "kamera",
      "mobil"
    ],
    "category": "Texnologiya"
  },
  {
    "id": "343",
    "word": "qaranlıq telefon",
    "forbidden": [
      "zəng",
      "mesaj",
      "ekran",
      "kamera",
      "mobil"
    ],
    "category": "Texnologiya"
  },
  {
    "id": "344",
    "word": "bahalı telefon",
    "forbidden": [
      "zəng",
      "mesaj",
      "ekran",
      "kamera",
      "mobil"
    ],
    "category": "Texnologiya"
  },
  {
    "id": "345",
    "word": "ucuz telefon",
    "forbidden": [
      "zəng",
      "mesaj",
      "ekran",
      "kamera",
      "mobil"
    ],
    "category": "Texnologiya"
  },
  {
    "id": "346",
    "word": "yumşaq telefon",
    "forbidden": [
      "zəng",
      "mesaj",
      "ekran",
      "kamera",
      "mobil"
    ],
    "category": "Texnologiya"
  },
  {
    "id": "347",
    "word": "sərt telefon",
    "forbidden": [
      "zəng",
      "mesaj",
      "ekran",
      "kamera",
      "mobil"
    ],
    "category": "Texnologiya"
  },
  {
    "id": "348",
    "word": "isti telefon",
    "forbidden": [
      "zəng",
      "mesaj",
      "ekran",
      "kamera",
      "mobil"
    ],
    "category": "Texnologiya"
  },
  {
    "id": "349",
    "word": "soyuq telefon",
    "forbidden": [
      "zəng",
      "mesaj",
      "ekran",
      "kamera",
      "mobil"
    ],
    "category": "Texnologiya"
  },
  {
    "id": "350",
    "word": "ağır telefon",
    "forbidden": [
      "zəng",
      "mesaj",
      "ekran",
      "kamera",
      "mobil"
    ],
    "category": "Texnologiya"
  },
  {
    "id": "351",
    "word": "yüngül telefon",
    "forbidden": [
      "zəng",
      "mesaj",
      "ekran",
      "kamera",
      "mobil"
    ],
    "category": "Texnologiya"
  },
  {
    "id": "352",
    "word": "nəhəng telefon",
    "forbidden": [
      "zəng",
      "mesaj",
      "ekran",
      "kamera",
      "mobil"
    ],
    "category": "Texnologiya"
  },
  {
    "id": "353",
    "word": "mini telefon",
    "forbidden": [
      "zəng",
      "mesaj",
      "ekran",
      "kamera",
      "mobil"
    ],
    "category": "Texnologiya"
  },
  {
    "id": "354",
    "word": "məşhur telefon",
    "forbidden": [
      "zəng",
      "mesaj",
      "ekran",
      "kamera",
      "mobil"
    ],
    "category": "Texnologiya"
  },
  {
    "id": "355",
    "word": "nadir telefon",
    "forbidden": [
      "zəng",
      "mesaj",
      "ekran",
      "kamera",
      "mobil"
    ],
    "category": "Texnologiya"
  },
  {
    "id": "356",
    "word": "təbii telefon",
    "forbidden": [
      "zəng",
      "mesaj",
      "ekran",
      "kamera",
      "mobil"
    ],
    "category": "Texnologiya"
  },
  {
    "id": "357",
    "word": "süni telefon",
    "forbidden": [
      "zəng",
      "mesaj",
      "ekran",
      "kamera",
      "mobil"
    ],
    "category": "Texnologiya"
  },
  {
    "id": "358",
    "word": "şəffaf telefon",
    "forbidden": [
      "zəng",
      "mesaj",
      "ekran",
      "kamera",
      "mobil"
    ],
    "category": "Texnologiya"
  },
  {
    "id": "359",
    "word": "qızılı telefon",
    "forbidden": [
      "zəng",
      "mesaj",
      "ekran",
      "kamera",
      "mobil"
    ],
    "category": "Texnologiya"
  },
  {
    "id": "360",
    "word": "gümüşü telefon",
    "forbidden": [
      "zəng",
      "mesaj",
      "ekran",
      "kamera",
      "mobil"
    ],
    "category": "Texnologiya"
  },
  {
    "id": "361",
    "word": "köhnə planşet",
    "forbidden": [
      "toxunma",
      "ekran",
      "tətbiq",
      "oyun",
      "mobil"
    ],
    "category": "Texnologiya"
  },
  {
    "id": "362",
    "word": "yeni planşet",
    "forbidden": [
      "toxunma",
      "ekran",
      "tətbiq",
      "oyun",
      "mobil"
    ],
    "category": "Texnologiya"
  },
  {
    "id": "363",
    "word": "böyük planşet",
    "forbidden": [
      "toxunma",
      "ekran",
      "tətbiq",
      "oyun",
      "mobil"
    ],
    "category": "Texnologiya"
  },
  {
    "id": "364",
    "word": "kiçik planşet",
    "forbidden": [
      "toxunma",
      "ekran",
      "tətbiq",
      "oyun",
      "mobil"
    ],
    "category": "Texnologiya"
  },
  {
    "id": "365",
    "word": "rəngli planşet",
    "forbidden": [
      "toxunma",
      "ekran",
      "tətbiq",
      "oyun",
      "mobil"
    ],
    "category": "Texnologiya"
  },
  {
    "id": "366",
    "word": "səssiz planşet",
    "forbidden": [
      "toxunma",
      "ekran",
      "tətbiq",
      "oyun",
      "mobil"
    ],
    "category": "Texnologiya"
  },
  {
    "id": "367",
    "word": "sürətli planşet",
    "forbidden": [
      "toxunma",
      "ekran",
      "tətbiq",
      "oyun",
      "mobil"
    ],
    "category": "Texnologiya"
  },
  {
    "id": "368",
    "word": "yavaş planşet",
    "forbidden": [
      "toxunma",
      "ekran",
      "tətbiq",
      "oyun",
      "mobil"
    ],
    "category": "Texnologiya"
  },
  {
    "id": "369",
    "word": "ağıllı planşet",
    "forbidden": [
      "toxunma",
      "ekran",
      "tətbiq",
      "oyun",
      "mobil"
    ],
    "category": "Texnologiya"
  },
  {
    "id": "370",
    "word": "qəribə planşet",
    "forbidden": [
      "toxunma",
      "ekran",
      "tətbiq",
      "oyun",
      "mobil"
    ],
    "category": "Texnologiya"
  },
  {
    "id": "371",
    "word": "gizli planşet",
    "forbidden": [
      "toxunma",
      "ekran",
      "tətbiq",
      "oyun",
      "mobil"
    ],
    "category": "Texnologiya"
  },
  {
    "id": "372",
    "word": "parlaq planşet",
    "forbidden": [
      "toxunma",
      "ekran",
      "tətbiq",
      "oyun",
      "mobil"
    ],
    "category": "Texnologiya"
  },
  {
    "id": "373",
    "word": "qaranlıq planşet",
    "forbidden": [
      "toxunma",
      "ekran",
      "tətbiq",
      "oyun",
      "mobil"
    ],
    "category": "Texnologiya"
  },
  {
    "id": "374",
    "word": "bahalı planşet",
    "forbidden": [
      "toxunma",
      "ekran",
      "tətbiq",
      "oyun",
      "mobil"
    ],
    "category": "Texnologiya"
  },
  {
    "id": "375",
    "word": "ucuz planşet",
    "forbidden": [
      "toxunma",
      "ekran",
      "tətbiq",
      "oyun",
      "mobil"
    ],
    "category": "Texnologiya"
  },
  {
    "id": "376",
    "word": "yumşaq planşet",
    "forbidden": [
      "toxunma",
      "ekran",
      "tətbiq",
      "oyun",
      "mobil"
    ],
    "category": "Texnologiya"
  },
  {
    "id": "377",
    "word": "sərt planşet",
    "forbidden": [
      "toxunma",
      "ekran",
      "tətbiq",
      "oyun",
      "mobil"
    ],
    "category": "Texnologiya"
  },
  {
    "id": "378",
    "word": "isti planşet",
    "forbidden": [
      "toxunma",
      "ekran",
      "tətbiq",
      "oyun",
      "mobil"
    ],
    "category": "Texnologiya"
  },
  {
    "id": "379",
    "word": "soyuq planşet",
    "forbidden": [
      "toxunma",
      "ekran",
      "tətbiq",
      "oyun",
      "mobil"
    ],
    "category": "Texnologiya"
  },
  {
    "id": "380",
    "word": "ağır planşet",
    "forbidden": [
      "toxunma",
      "ekran",
      "tətbiq",
      "oyun",
      "mobil"
    ],
    "category": "Texnologiya"
  },
  {
    "id": "381",
    "word": "yüngül planşet",
    "forbidden": [
      "toxunma",
      "ekran",
      "tətbiq",
      "oyun",
      "mobil"
    ],
    "category": "Texnologiya"
  },
  {
    "id": "382",
    "word": "nəhəng planşet",
    "forbidden": [
      "toxunma",
      "ekran",
      "tətbiq",
      "oyun",
      "mobil"
    ],
    "category": "Texnologiya"
  },
  {
    "id": "383",
    "word": "mini planşet",
    "forbidden": [
      "toxunma",
      "ekran",
      "tətbiq",
      "oyun",
      "mobil"
    ],
    "category": "Texnologiya"
  },
  {
    "id": "384",
    "word": "məşhur planşet",
    "forbidden": [
      "toxunma",
      "ekran",
      "tətbiq",
      "oyun",
      "mobil"
    ],
    "category": "Texnologiya"
  },
  {
    "id": "385",
    "word": "nadir planşet",
    "forbidden": [
      "toxunma",
      "ekran",
      "tətbiq",
      "oyun",
      "mobil"
    ],
    "category": "Texnologiya"
  },
  {
    "id": "386",
    "word": "təbii planşet",
    "forbidden": [
      "toxunma",
      "ekran",
      "tətbiq",
      "oyun",
      "mobil"
    ],
    "category": "Texnologiya"
  },
  {
    "id": "387",
    "word": "süni planşet",
    "forbidden": [
      "toxunma",
      "ekran",
      "tətbiq",
      "oyun",
      "mobil"
    ],
    "category": "Texnologiya"
  },
  {
    "id": "388",
    "word": "şəffaf planşet",
    "forbidden": [
      "toxunma",
      "ekran",
      "tətbiq",
      "oyun",
      "mobil"
    ],
    "category": "Texnologiya"
  },
  {
    "id": "389",
    "word": "qızılı planşet",
    "forbidden": [
      "toxunma",
      "ekran",
      "tətbiq",
      "oyun",
      "mobil"
    ],
    "category": "Texnologiya"
  },
  {
    "id": "390",
    "word": "gümüşü planşet",
    "forbidden": [
      "toxunma",
      "ekran",
      "tətbiq",
      "oyun",
      "mobil"
    ],
    "category": "Texnologiya"
  },
  {
    "id": "391",
    "word": "köhnə qulaqlıq",
    "forbidden": [
      "səs",
      "musiqi",
      "qulaq",
      "mikrofon",
      "bluetooth"
    ],
    "category": "Texnologiya"
  },
  {
    "id": "392",
    "word": "yeni qulaqlıq",
    "forbidden": [
      "səs",
      "musiqi",
      "qulaq",
      "mikrofon",
      "bluetooth"
    ],
    "category": "Texnologiya"
  },
  {
    "id": "393",
    "word": "böyük qulaqlıq",
    "forbidden": [
      "səs",
      "musiqi",
      "qulaq",
      "mikrofon",
      "bluetooth"
    ],
    "category": "Texnologiya"
  },
  {
    "id": "394",
    "word": "kiçik qulaqlıq",
    "forbidden": [
      "səs",
      "musiqi",
      "qulaq",
      "mikrofon",
      "bluetooth"
    ],
    "category": "Texnologiya"
  },
  {
    "id": "395",
    "word": "rəngli qulaqlıq",
    "forbidden": [
      "səs",
      "musiqi",
      "qulaq",
      "mikrofon",
      "bluetooth"
    ],
    "category": "Texnologiya"
  },
  {
    "id": "396",
    "word": "səssiz qulaqlıq",
    "forbidden": [
      "səs",
      "musiqi",
      "qulaq",
      "mikrofon",
      "bluetooth"
    ],
    "category": "Texnologiya"
  },
  {
    "id": "397",
    "word": "sürətli qulaqlıq",
    "forbidden": [
      "səs",
      "musiqi",
      "qulaq",
      "mikrofon",
      "bluetooth"
    ],
    "category": "Texnologiya"
  },
  {
    "id": "398",
    "word": "yavaş qulaqlıq",
    "forbidden": [
      "səs",
      "musiqi",
      "qulaq",
      "mikrofon",
      "bluetooth"
    ],
    "category": "Texnologiya"
  },
  {
    "id": "399",
    "word": "ağıllı qulaqlıq",
    "forbidden": [
      "səs",
      "musiqi",
      "qulaq",
      "mikrofon",
      "bluetooth"
    ],
    "category": "Texnologiya"
  },
  {
    "id": "400",
    "word": "qəribə qulaqlıq",
    "forbidden": [
      "səs",
      "musiqi",
      "qulaq",
      "mikrofon",
      "bluetooth"
    ],
    "category": "Texnologiya"
  },
  {
    "id": "401",
    "word": "gizli qulaqlıq",
    "forbidden": [
      "səs",
      "musiqi",
      "qulaq",
      "mikrofon",
      "bluetooth"
    ],
    "category": "Texnologiya"
  },
  {
    "id": "402",
    "word": "parlaq qulaqlıq",
    "forbidden": [
      "səs",
      "musiqi",
      "qulaq",
      "mikrofon",
      "bluetooth"
    ],
    "category": "Texnologiya"
  },
  {
    "id": "403",
    "word": "qaranlıq qulaqlıq",
    "forbidden": [
      "səs",
      "musiqi",
      "qulaq",
      "mikrofon",
      "bluetooth"
    ],
    "category": "Texnologiya"
  },
  {
    "id": "404",
    "word": "bahalı qulaqlıq",
    "forbidden": [
      "səs",
      "musiqi",
      "qulaq",
      "mikrofon",
      "bluetooth"
    ],
    "category": "Texnologiya"
  },
  {
    "id": "405",
    "word": "ucuz qulaqlıq",
    "forbidden": [
      "səs",
      "musiqi",
      "qulaq",
      "mikrofon",
      "bluetooth"
    ],
    "category": "Texnologiya"
  },
  {
    "id": "406",
    "word": "yumşaq qulaqlıq",
    "forbidden": [
      "səs",
      "musiqi",
      "qulaq",
      "mikrofon",
      "bluetooth"
    ],
    "category": "Texnologiya"
  },
  {
    "id": "407",
    "word": "sərt qulaqlıq",
    "forbidden": [
      "səs",
      "musiqi",
      "qulaq",
      "mikrofon",
      "bluetooth"
    ],
    "category": "Texnologiya"
  },
  {
    "id": "408",
    "word": "isti qulaqlıq",
    "forbidden": [
      "səs",
      "musiqi",
      "qulaq",
      "mikrofon",
      "bluetooth"
    ],
    "category": "Texnologiya"
  },
  {
    "id": "409",
    "word": "soyuq qulaqlıq",
    "forbidden": [
      "səs",
      "musiqi",
      "qulaq",
      "mikrofon",
      "bluetooth"
    ],
    "category": "Texnologiya"
  },
  {
    "id": "410",
    "word": "ağır qulaqlıq",
    "forbidden": [
      "səs",
      "musiqi",
      "qulaq",
      "mikrofon",
      "bluetooth"
    ],
    "category": "Texnologiya"
  },
  {
    "id": "411",
    "word": "yüngül qulaqlıq",
    "forbidden": [
      "səs",
      "musiqi",
      "qulaq",
      "mikrofon",
      "bluetooth"
    ],
    "category": "Texnologiya"
  },
  {
    "id": "412",
    "word": "nəhəng qulaqlıq",
    "forbidden": [
      "səs",
      "musiqi",
      "qulaq",
      "mikrofon",
      "bluetooth"
    ],
    "category": "Texnologiya"
  },
  {
    "id": "413",
    "word": "mini qulaqlıq",
    "forbidden": [
      "səs",
      "musiqi",
      "qulaq",
      "mikrofon",
      "bluetooth"
    ],
    "category": "Texnologiya"
  },
  {
    "id": "414",
    "word": "məşhur qulaqlıq",
    "forbidden": [
      "səs",
      "musiqi",
      "qulaq",
      "mikrofon",
      "bluetooth"
    ],
    "category": "Texnologiya"
  },
  {
    "id": "415",
    "word": "nadir qulaqlıq",
    "forbidden": [
      "səs",
      "musiqi",
      "qulaq",
      "mikrofon",
      "bluetooth"
    ],
    "category": "Texnologiya"
  },
  {
    "id": "416",
    "word": "təbii qulaqlıq",
    "forbidden": [
      "səs",
      "musiqi",
      "qulaq",
      "mikrofon",
      "bluetooth"
    ],
    "category": "Texnologiya"
  },
  {
    "id": "417",
    "word": "süni qulaqlıq",
    "forbidden": [
      "səs",
      "musiqi",
      "qulaq",
      "mikrofon",
      "bluetooth"
    ],
    "category": "Texnologiya"
  },
  {
    "id": "418",
    "word": "şəffaf qulaqlıq",
    "forbidden": [
      "səs",
      "musiqi",
      "qulaq",
      "mikrofon",
      "bluetooth"
    ],
    "category": "Texnologiya"
  },
  {
    "id": "419",
    "word": "qızılı qulaqlıq",
    "forbidden": [
      "səs",
      "musiqi",
      "qulaq",
      "mikrofon",
      "bluetooth"
    ],
    "category": "Texnologiya"
  },
  {
    "id": "420",
    "word": "gümüşü qulaqlıq",
    "forbidden": [
      "səs",
      "musiqi",
      "qulaq",
      "mikrofon",
      "bluetooth"
    ],
    "category": "Texnologiya"
  },
  {
    "id": "421",
    "word": "köhnə kamera",
    "forbidden": [
      "şəkil",
      "foto",
      "obyektiv",
      "video",
      "çəkiliş"
    ],
    "category": "Texnologiya"
  },
  {
    "id": "422",
    "word": "yeni kamera",
    "forbidden": [
      "şəkil",
      "foto",
      "obyektiv",
      "video",
      "çəkiliş"
    ],
    "category": "Texnologiya"
  },
  {
    "id": "423",
    "word": "böyük kamera",
    "forbidden": [
      "şəkil",
      "foto",
      "obyektiv",
      "video",
      "çəkiliş"
    ],
    "category": "Texnologiya"
  },
  {
    "id": "424",
    "word": "kiçik kamera",
    "forbidden": [
      "şəkil",
      "foto",
      "obyektiv",
      "video",
      "çəkiliş"
    ],
    "category": "Texnologiya"
  },
  {
    "id": "425",
    "word": "rəngli kamera",
    "forbidden": [
      "şəkil",
      "foto",
      "obyektiv",
      "video",
      "çəkiliş"
    ],
    "category": "Texnologiya"
  },
  {
    "id": "426",
    "word": "səssiz kamera",
    "forbidden": [
      "şəkil",
      "foto",
      "obyektiv",
      "video",
      "çəkiliş"
    ],
    "category": "Texnologiya"
  },
  {
    "id": "427",
    "word": "sürətli kamera",
    "forbidden": [
      "şəkil",
      "foto",
      "obyektiv",
      "video",
      "çəkiliş"
    ],
    "category": "Texnologiya"
  },
  {
    "id": "428",
    "word": "yavaş kamera",
    "forbidden": [
      "şəkil",
      "foto",
      "obyektiv",
      "video",
      "çəkiliş"
    ],
    "category": "Texnologiya"
  },
  {
    "id": "429",
    "word": "ağıllı kamera",
    "forbidden": [
      "şəkil",
      "foto",
      "obyektiv",
      "video",
      "çəkiliş"
    ],
    "category": "Texnologiya"
  },
  {
    "id": "430",
    "word": "qəribə kamera",
    "forbidden": [
      "şəkil",
      "foto",
      "obyektiv",
      "video",
      "çəkiliş"
    ],
    "category": "Texnologiya"
  },
  {
    "id": "431",
    "word": "gizli kamera",
    "forbidden": [
      "şəkil",
      "foto",
      "obyektiv",
      "video",
      "çəkiliş"
    ],
    "category": "Texnologiya"
  },
  {
    "id": "432",
    "word": "parlaq kamera",
    "forbidden": [
      "şəkil",
      "foto",
      "obyektiv",
      "video",
      "çəkiliş"
    ],
    "category": "Texnologiya"
  },
  {
    "id": "433",
    "word": "qaranlıq kamera",
    "forbidden": [
      "şəkil",
      "foto",
      "obyektiv",
      "video",
      "çəkiliş"
    ],
    "category": "Texnologiya"
  },
  {
    "id": "434",
    "word": "bahalı kamera",
    "forbidden": [
      "şəkil",
      "foto",
      "obyektiv",
      "video",
      "çəkiliş"
    ],
    "category": "Texnologiya"
  },
  {
    "id": "435",
    "word": "ucuz kamera",
    "forbidden": [
      "şəkil",
      "foto",
      "obyektiv",
      "video",
      "çəkiliş"
    ],
    "category": "Texnologiya"
  },
  {
    "id": "436",
    "word": "yumşaq kamera",
    "forbidden": [
      "şəkil",
      "foto",
      "obyektiv",
      "video",
      "çəkiliş"
    ],
    "category": "Texnologiya"
  },
  {
    "id": "437",
    "word": "sərt kamera",
    "forbidden": [
      "şəkil",
      "foto",
      "obyektiv",
      "video",
      "çəkiliş"
    ],
    "category": "Texnologiya"
  },
  {
    "id": "438",
    "word": "isti kamera",
    "forbidden": [
      "şəkil",
      "foto",
      "obyektiv",
      "video",
      "çəkiliş"
    ],
    "category": "Texnologiya"
  },
  {
    "id": "439",
    "word": "soyuq kamera",
    "forbidden": [
      "şəkil",
      "foto",
      "obyektiv",
      "video",
      "çəkiliş"
    ],
    "category": "Texnologiya"
  },
  {
    "id": "440",
    "word": "ağır kamera",
    "forbidden": [
      "şəkil",
      "foto",
      "obyektiv",
      "video",
      "çəkiliş"
    ],
    "category": "Texnologiya"
  },
  {
    "id": "441",
    "word": "yüngül kamera",
    "forbidden": [
      "şəkil",
      "foto",
      "obyektiv",
      "video",
      "çəkiliş"
    ],
    "category": "Texnologiya"
  },
  {
    "id": "442",
    "word": "nəhəng kamera",
    "forbidden": [
      "şəkil",
      "foto",
      "obyektiv",
      "video",
      "çəkiliş"
    ],
    "category": "Texnologiya"
  },
  {
    "id": "443",
    "word": "mini kamera",
    "forbidden": [
      "şəkil",
      "foto",
      "obyektiv",
      "video",
      "çəkiliş"
    ],
    "category": "Texnologiya"
  },
  {
    "id": "444",
    "word": "məşhur kamera",
    "forbidden": [
      "şəkil",
      "foto",
      "obyektiv",
      "video",
      "çəkiliş"
    ],
    "category": "Texnologiya"
  },
  {
    "id": "445",
    "word": "nadir kamera",
    "forbidden": [
      "şəkil",
      "foto",
      "obyektiv",
      "video",
      "çəkiliş"
    ],
    "category": "Texnologiya"
  },
  {
    "id": "446",
    "word": "təbii kamera",
    "forbidden": [
      "şəkil",
      "foto",
      "obyektiv",
      "video",
      "çəkiliş"
    ],
    "category": "Texnologiya"
  },
  {
    "id": "447",
    "word": "süni kamera",
    "forbidden": [
      "şəkil",
      "foto",
      "obyektiv",
      "video",
      "çəkiliş"
    ],
    "category": "Texnologiya"
  },
  {
    "id": "448",
    "word": "şəffaf kamera",
    "forbidden": [
      "şəkil",
      "foto",
      "obyektiv",
      "video",
      "çəkiliş"
    ],
    "category": "Texnologiya"
  },
  {
    "id": "449",
    "word": "qızılı kamera",
    "forbidden": [
      "şəkil",
      "foto",
      "obyektiv",
      "video",
      "çəkiliş"
    ],
    "category": "Texnologiya"
  },
  {
    "id": "450",
    "word": "gümüşü kamera",
    "forbidden": [
      "şəkil",
      "foto",
      "obyektiv",
      "video",
      "çəkiliş"
    ],
    "category": "Texnologiya"
  },
  {
    "id": "451",
    "word": "köhnə printer",
    "forbidden": [
      "kağız",
      "çap",
      "mürəkkəb",
      "sənəd",
      "kartric"
    ],
    "category": "Texnologiya"
  },
  {
    "id": "452",
    "word": "yeni printer",
    "forbidden": [
      "kağız",
      "çap",
      "mürəkkəb",
      "sənəd",
      "kartric"
    ],
    "category": "Texnologiya"
  },
  {
    "id": "453",
    "word": "böyük printer",
    "forbidden": [
      "kağız",
      "çap",
      "mürəkkəb",
      "sənəd",
      "kartric"
    ],
    "category": "Texnologiya"
  },
  {
    "id": "454",
    "word": "kiçik printer",
    "forbidden": [
      "kağız",
      "çap",
      "mürəkkəb",
      "sənəd",
      "kartric"
    ],
    "category": "Texnologiya"
  },
  {
    "id": "455",
    "word": "rəngli printer",
    "forbidden": [
      "kağız",
      "çap",
      "mürəkkəb",
      "sənəd",
      "kartric"
    ],
    "category": "Texnologiya"
  },
  {
    "id": "456",
    "word": "səssiz printer",
    "forbidden": [
      "kağız",
      "çap",
      "mürəkkəb",
      "sənəd",
      "kartric"
    ],
    "category": "Texnologiya"
  },
  {
    "id": "457",
    "word": "sürətli printer",
    "forbidden": [
      "kağız",
      "çap",
      "mürəkkəb",
      "sənəd",
      "kartric"
    ],
    "category": "Texnologiya"
  },
  {
    "id": "458",
    "word": "yavaş printer",
    "forbidden": [
      "kağız",
      "çap",
      "mürəkkəb",
      "sənəd",
      "kartric"
    ],
    "category": "Texnologiya"
  },
  {
    "id": "459",
    "word": "ağıllı printer",
    "forbidden": [
      "kağız",
      "çap",
      "mürəkkəb",
      "sənəd",
      "kartric"
    ],
    "category": "Texnologiya"
  },
  {
    "id": "460",
    "word": "qəribə printer",
    "forbidden": [
      "kağız",
      "çap",
      "mürəkkəb",
      "sənəd",
      "kartric"
    ],
    "category": "Texnologiya"
  },
  {
    "id": "461",
    "word": "gizli printer",
    "forbidden": [
      "kağız",
      "çap",
      "mürəkkəb",
      "sənəd",
      "kartric"
    ],
    "category": "Texnologiya"
  },
  {
    "id": "462",
    "word": "parlaq printer",
    "forbidden": [
      "kağız",
      "çap",
      "mürəkkəb",
      "sənəd",
      "kartric"
    ],
    "category": "Texnologiya"
  },
  {
    "id": "463",
    "word": "qaranlıq printer",
    "forbidden": [
      "kağız",
      "çap",
      "mürəkkəb",
      "sənəd",
      "kartric"
    ],
    "category": "Texnologiya"
  },
  {
    "id": "464",
    "word": "bahalı printer",
    "forbidden": [
      "kağız",
      "çap",
      "mürəkkəb",
      "sənəd",
      "kartric"
    ],
    "category": "Texnologiya"
  },
  {
    "id": "465",
    "word": "ucuz printer",
    "forbidden": [
      "kağız",
      "çap",
      "mürəkkəb",
      "sənəd",
      "kartric"
    ],
    "category": "Texnologiya"
  },
  {
    "id": "466",
    "word": "yumşaq printer",
    "forbidden": [
      "kağız",
      "çap",
      "mürəkkəb",
      "sənəd",
      "kartric"
    ],
    "category": "Texnologiya"
  },
  {
    "id": "467",
    "word": "sərt printer",
    "forbidden": [
      "kağız",
      "çap",
      "mürəkkəb",
      "sənəd",
      "kartric"
    ],
    "category": "Texnologiya"
  },
  {
    "id": "468",
    "word": "isti printer",
    "forbidden": [
      "kağız",
      "çap",
      "mürəkkəb",
      "sənəd",
      "kartric"
    ],
    "category": "Texnologiya"
  },
  {
    "id": "469",
    "word": "soyuq printer",
    "forbidden": [
      "kağız",
      "çap",
      "mürəkkəb",
      "sənəd",
      "kartric"
    ],
    "category": "Texnologiya"
  },
  {
    "id": "470",
    "word": "ağır printer",
    "forbidden": [
      "kağız",
      "çap",
      "mürəkkəb",
      "sənəd",
      "kartric"
    ],
    "category": "Texnologiya"
  },
  {
    "id": "471",
    "word": "yüngül printer",
    "forbidden": [
      "kağız",
      "çap",
      "mürəkkəb",
      "sənəd",
      "kartric"
    ],
    "category": "Texnologiya"
  },
  {
    "id": "472",
    "word": "nəhəng printer",
    "forbidden": [
      "kağız",
      "çap",
      "mürəkkəb",
      "sənəd",
      "kartric"
    ],
    "category": "Texnologiya"
  },
  {
    "id": "473",
    "word": "mini printer",
    "forbidden": [
      "kağız",
      "çap",
      "mürəkkəb",
      "sənəd",
      "kartric"
    ],
    "category": "Texnologiya"
  },
  {
    "id": "474",
    "word": "məşhur printer",
    "forbidden": [
      "kağız",
      "çap",
      "mürəkkəb",
      "sənəd",
      "kartric"
    ],
    "category": "Texnologiya"
  },
  {
    "id": "475",
    "word": "nadir printer",
    "forbidden": [
      "kağız",
      "çap",
      "mürəkkəb",
      "sənəd",
      "kartric"
    ],
    "category": "Texnologiya"
  },
  {
    "id": "476",
    "word": "təbii printer",
    "forbidden": [
      "kağız",
      "çap",
      "mürəkkəb",
      "sənəd",
      "kartric"
    ],
    "category": "Texnologiya"
  },
  {
    "id": "477",
    "word": "süni printer",
    "forbidden": [
      "kağız",
      "çap",
      "mürəkkəb",
      "sənəd",
      "kartric"
    ],
    "category": "Texnologiya"
  },
  {
    "id": "478",
    "word": "şəffaf printer",
    "forbidden": [
      "kağız",
      "çap",
      "mürəkkəb",
      "sənəd",
      "kartric"
    ],
    "category": "Texnologiya"
  },
  {
    "id": "479",
    "word": "qızılı printer",
    "forbidden": [
      "kağız",
      "çap",
      "mürəkkəb",
      "sənəd",
      "kartric"
    ],
    "category": "Texnologiya"
  },
  {
    "id": "480",
    "word": "gümüşü printer",
    "forbidden": [
      "kağız",
      "çap",
      "mürəkkəb",
      "sənəd",
      "kartric"
    ],
    "category": "Texnologiya"
  },
  {
    "id": "481",
    "word": "köhnə klaviatura",
    "forbidden": [
      "düymə",
      "yazmaq",
      "kompüter",
      "hərf",
      "siçan"
    ],
    "category": "Texnologiya"
  },
  {
    "id": "482",
    "word": "yeni klaviatura",
    "forbidden": [
      "düymə",
      "yazmaq",
      "kompüter",
      "hərf",
      "siçan"
    ],
    "category": "Texnologiya"
  },
  {
    "id": "483",
    "word": "böyük klaviatura",
    "forbidden": [
      "düymə",
      "yazmaq",
      "kompüter",
      "hərf",
      "siçan"
    ],
    "category": "Texnologiya"
  },
  {
    "id": "484",
    "word": "kiçik klaviatura",
    "forbidden": [
      "düymə",
      "yazmaq",
      "kompüter",
      "hərf",
      "siçan"
    ],
    "category": "Texnologiya"
  },
  {
    "id": "485",
    "word": "rəngli klaviatura",
    "forbidden": [
      "düymə",
      "yazmaq",
      "kompüter",
      "hərf",
      "siçan"
    ],
    "category": "Texnologiya"
  },
  {
    "id": "486",
    "word": "səssiz klaviatura",
    "forbidden": [
      "düymə",
      "yazmaq",
      "kompüter",
      "hərf",
      "siçan"
    ],
    "category": "Texnologiya"
  },
  {
    "id": "487",
    "word": "sürətli klaviatura",
    "forbidden": [
      "düymə",
      "yazmaq",
      "kompüter",
      "hərf",
      "siçan"
    ],
    "category": "Texnologiya"
  },
  {
    "id": "488",
    "word": "yavaş klaviatura",
    "forbidden": [
      "düymə",
      "yazmaq",
      "kompüter",
      "hərf",
      "siçan"
    ],
    "category": "Texnologiya"
  },
  {
    "id": "489",
    "word": "ağıllı klaviatura",
    "forbidden": [
      "düymə",
      "yazmaq",
      "kompüter",
      "hərf",
      "siçan"
    ],
    "category": "Texnologiya"
  },
  {
    "id": "490",
    "word": "qəribə klaviatura",
    "forbidden": [
      "düymə",
      "yazmaq",
      "kompüter",
      "hərf",
      "siçan"
    ],
    "category": "Texnologiya"
  },
  {
    "id": "491",
    "word": "gizli klaviatura",
    "forbidden": [
      "düymə",
      "yazmaq",
      "kompüter",
      "hərf",
      "siçan"
    ],
    "category": "Texnologiya"
  },
  {
    "id": "492",
    "word": "parlaq klaviatura",
    "forbidden": [
      "düymə",
      "yazmaq",
      "kompüter",
      "hərf",
      "siçan"
    ],
    "category": "Texnologiya"
  },
  {
    "id": "493",
    "word": "qaranlıq klaviatura",
    "forbidden": [
      "düymə",
      "yazmaq",
      "kompüter",
      "hərf",
      "siçan"
    ],
    "category": "Texnologiya"
  },
  {
    "id": "494",
    "word": "bahalı klaviatura",
    "forbidden": [
      "düymə",
      "yazmaq",
      "kompüter",
      "hərf",
      "siçan"
    ],
    "category": "Texnologiya"
  },
  {
    "id": "495",
    "word": "ucuz klaviatura",
    "forbidden": [
      "düymə",
      "yazmaq",
      "kompüter",
      "hərf",
      "siçan"
    ],
    "category": "Texnologiya"
  },
  {
    "id": "496",
    "word": "yumşaq klaviatura",
    "forbidden": [
      "düymə",
      "yazmaq",
      "kompüter",
      "hərf",
      "siçan"
    ],
    "category": "Texnologiya"
  },
  {
    "id": "497",
    "word": "sərt klaviatura",
    "forbidden": [
      "düymə",
      "yazmaq",
      "kompüter",
      "hərf",
      "siçan"
    ],
    "category": "Texnologiya"
  },
  {
    "id": "498",
    "word": "isti klaviatura",
    "forbidden": [
      "düymə",
      "yazmaq",
      "kompüter",
      "hərf",
      "siçan"
    ],
    "category": "Texnologiya"
  },
  {
    "id": "499",
    "word": "soyuq klaviatura",
    "forbidden": [
      "düymə",
      "yazmaq",
      "kompüter",
      "hərf",
      "siçan"
    ],
    "category": "Texnologiya"
  },
  {
    "id": "500",
    "word": "ağır klaviatura",
    "forbidden": [
      "düymə",
      "yazmaq",
      "kompüter",
      "hərf",
      "siçan"
    ],
    "category": "Texnologiya"
  },
  {
    "id": "501",
    "word": "yüngül klaviatura",
    "forbidden": [
      "düymə",
      "yazmaq",
      "kompüter",
      "hərf",
      "siçan"
    ],
    "category": "Texnologiya"
  },
  {
    "id": "502",
    "word": "nəhəng klaviatura",
    "forbidden": [
      "düymə",
      "yazmaq",
      "kompüter",
      "hərf",
      "siçan"
    ],
    "category": "Texnologiya"
  },
  {
    "id": "503",
    "word": "mini klaviatura",
    "forbidden": [
      "düymə",
      "yazmaq",
      "kompüter",
      "hərf",
      "siçan"
    ],
    "category": "Texnologiya"
  },
  {
    "id": "504",
    "word": "məşhur klaviatura",
    "forbidden": [
      "düymə",
      "yazmaq",
      "kompüter",
      "hərf",
      "siçan"
    ],
    "category": "Texnologiya"
  },
  {
    "id": "505",
    "word": "nadir klaviatura",
    "forbidden": [
      "düymə",
      "yazmaq",
      "kompüter",
      "hərf",
      "siçan"
    ],
    "category": "Texnologiya"
  },
  {
    "id": "506",
    "word": "təbii klaviatura",
    "forbidden": [
      "düymə",
      "yazmaq",
      "kompüter",
      "hərf",
      "siçan"
    ],
    "category": "Texnologiya"
  },
  {
    "id": "507",
    "word": "süni klaviatura",
    "forbidden": [
      "düymə",
      "yazmaq",
      "kompüter",
      "hərf",
      "siçan"
    ],
    "category": "Texnologiya"
  },
  {
    "id": "508",
    "word": "şəffaf klaviatura",
    "forbidden": [
      "düymə",
      "yazmaq",
      "kompüter",
      "hərf",
      "siçan"
    ],
    "category": "Texnologiya"
  },
  {
    "id": "509",
    "word": "qızılı klaviatura",
    "forbidden": [
      "düymə",
      "yazmaq",
      "kompüter",
      "hərf",
      "siçan"
    ],
    "category": "Texnologiya"
  },
  {
    "id": "510",
    "word": "gümüşü klaviatura",
    "forbidden": [
      "düymə",
      "yazmaq",
      "kompüter",
      "hərf",
      "siçan"
    ],
    "category": "Texnologiya"
  },
  {
    "id": "511",
    "word": "köhnə internet",
    "forbidden": [
      "şəbəkə",
      "sayt",
      "brauzer",
      "wifi",
      "onlayn"
    ],
    "category": "Texnologiya"
  },
  {
    "id": "512",
    "word": "yeni internet",
    "forbidden": [
      "şəbəkə",
      "sayt",
      "brauzer",
      "wifi",
      "onlayn"
    ],
    "category": "Texnologiya"
  },
  {
    "id": "513",
    "word": "böyük internet",
    "forbidden": [
      "şəbəkə",
      "sayt",
      "brauzer",
      "wifi",
      "onlayn"
    ],
    "category": "Texnologiya"
  },
  {
    "id": "514",
    "word": "kiçik internet",
    "forbidden": [
      "şəbəkə",
      "sayt",
      "brauzer",
      "wifi",
      "onlayn"
    ],
    "category": "Texnologiya"
  },
  {
    "id": "515",
    "word": "rəngli internet",
    "forbidden": [
      "şəbəkə",
      "sayt",
      "brauzer",
      "wifi",
      "onlayn"
    ],
    "category": "Texnologiya"
  },
  {
    "id": "516",
    "word": "səssiz internet",
    "forbidden": [
      "şəbəkə",
      "sayt",
      "brauzer",
      "wifi",
      "onlayn"
    ],
    "category": "Texnologiya"
  },
  {
    "id": "517",
    "word": "sürətli internet",
    "forbidden": [
      "şəbəkə",
      "sayt",
      "brauzer",
      "wifi",
      "onlayn"
    ],
    "category": "Texnologiya"
  },
  {
    "id": "518",
    "word": "yavaş internet",
    "forbidden": [
      "şəbəkə",
      "sayt",
      "brauzer",
      "wifi",
      "onlayn"
    ],
    "category": "Texnologiya"
  },
  {
    "id": "519",
    "word": "ağıllı internet",
    "forbidden": [
      "şəbəkə",
      "sayt",
      "brauzer",
      "wifi",
      "onlayn"
    ],
    "category": "Texnologiya"
  },
  {
    "id": "520",
    "word": "qəribə internet",
    "forbidden": [
      "şəbəkə",
      "sayt",
      "brauzer",
      "wifi",
      "onlayn"
    ],
    "category": "Texnologiya"
  },
  {
    "id": "521",
    "word": "gizli internet",
    "forbidden": [
      "şəbəkə",
      "sayt",
      "brauzer",
      "wifi",
      "onlayn"
    ],
    "category": "Texnologiya"
  },
  {
    "id": "522",
    "word": "parlaq internet",
    "forbidden": [
      "şəbəkə",
      "sayt",
      "brauzer",
      "wifi",
      "onlayn"
    ],
    "category": "Texnologiya"
  },
  {
    "id": "523",
    "word": "qaranlıq internet",
    "forbidden": [
      "şəbəkə",
      "sayt",
      "brauzer",
      "wifi",
      "onlayn"
    ],
    "category": "Texnologiya"
  },
  {
    "id": "524",
    "word": "bahalı internet",
    "forbidden": [
      "şəbəkə",
      "sayt",
      "brauzer",
      "wifi",
      "onlayn"
    ],
    "category": "Texnologiya"
  },
  {
    "id": "525",
    "word": "ucuz internet",
    "forbidden": [
      "şəbəkə",
      "sayt",
      "brauzer",
      "wifi",
      "onlayn"
    ],
    "category": "Texnologiya"
  },
  {
    "id": "526",
    "word": "yumşaq internet",
    "forbidden": [
      "şəbəkə",
      "sayt",
      "brauzer",
      "wifi",
      "onlayn"
    ],
    "category": "Texnologiya"
  },
  {
    "id": "527",
    "word": "sərt internet",
    "forbidden": [
      "şəbəkə",
      "sayt",
      "brauzer",
      "wifi",
      "onlayn"
    ],
    "category": "Texnologiya"
  },
  {
    "id": "528",
    "word": "isti internet",
    "forbidden": [
      "şəbəkə",
      "sayt",
      "brauzer",
      "wifi",
      "onlayn"
    ],
    "category": "Texnologiya"
  },
  {
    "id": "529",
    "word": "soyuq internet",
    "forbidden": [
      "şəbəkə",
      "sayt",
      "brauzer",
      "wifi",
      "onlayn"
    ],
    "category": "Texnologiya"
  },
  {
    "id": "530",
    "word": "ağır internet",
    "forbidden": [
      "şəbəkə",
      "sayt",
      "brauzer",
      "wifi",
      "onlayn"
    ],
    "category": "Texnologiya"
  },
  {
    "id": "531",
    "word": "yüngül internet",
    "forbidden": [
      "şəbəkə",
      "sayt",
      "brauzer",
      "wifi",
      "onlayn"
    ],
    "category": "Texnologiya"
  },
  {
    "id": "532",
    "word": "nəhəng internet",
    "forbidden": [
      "şəbəkə",
      "sayt",
      "brauzer",
      "wifi",
      "onlayn"
    ],
    "category": "Texnologiya"
  },
  {
    "id": "533",
    "word": "mini internet",
    "forbidden": [
      "şəbəkə",
      "sayt",
      "brauzer",
      "wifi",
      "onlayn"
    ],
    "category": "Texnologiya"
  },
  {
    "id": "534",
    "word": "məşhur internet",
    "forbidden": [
      "şəbəkə",
      "sayt",
      "brauzer",
      "wifi",
      "onlayn"
    ],
    "category": "Texnologiya"
  },
  {
    "id": "535",
    "word": "nadir internet",
    "forbidden": [
      "şəbəkə",
      "sayt",
      "brauzer",
      "wifi",
      "onlayn"
    ],
    "category": "Texnologiya"
  },
  {
    "id": "536",
    "word": "təbii internet",
    "forbidden": [
      "şəbəkə",
      "sayt",
      "brauzer",
      "wifi",
      "onlayn"
    ],
    "category": "Texnologiya"
  },
  {
    "id": "537",
    "word": "süni internet",
    "forbidden": [
      "şəbəkə",
      "sayt",
      "brauzer",
      "wifi",
      "onlayn"
    ],
    "category": "Texnologiya"
  },
  {
    "id": "538",
    "word": "şəffaf internet",
    "forbidden": [
      "şəbəkə",
      "sayt",
      "brauzer",
      "wifi",
      "onlayn"
    ],
    "category": "Texnologiya"
  },
  {
    "id": "539",
    "word": "qızılı internet",
    "forbidden": [
      "şəbəkə",
      "sayt",
      "brauzer",
      "wifi",
      "onlayn"
    ],
    "category": "Texnologiya"
  },
  {
    "id": "540",
    "word": "gümüşü internet",
    "forbidden": [
      "şəbəkə",
      "sayt",
      "brauzer",
      "wifi",
      "onlayn"
    ],
    "category": "Texnologiya"
  },
  {
    "id": "541",
    "word": "köhnə robot",
    "forbidden": [
      "maşın",
      "avtomat",
      "proqram",
      "sensor",
      "mexanizm"
    ],
    "category": "Texnologiya"
  },
  {
    "id": "542",
    "word": "yeni robot",
    "forbidden": [
      "maşın",
      "avtomat",
      "proqram",
      "sensor",
      "mexanizm"
    ],
    "category": "Texnologiya"
  },
  {
    "id": "543",
    "word": "böyük robot",
    "forbidden": [
      "maşın",
      "avtomat",
      "proqram",
      "sensor",
      "mexanizm"
    ],
    "category": "Texnologiya"
  },
  {
    "id": "544",
    "word": "kiçik robot",
    "forbidden": [
      "maşın",
      "avtomat",
      "proqram",
      "sensor",
      "mexanizm"
    ],
    "category": "Texnologiya"
  },
  {
    "id": "545",
    "word": "rəngli robot",
    "forbidden": [
      "maşın",
      "avtomat",
      "proqram",
      "sensor",
      "mexanizm"
    ],
    "category": "Texnologiya"
  },
  {
    "id": "546",
    "word": "səssiz robot",
    "forbidden": [
      "maşın",
      "avtomat",
      "proqram",
      "sensor",
      "mexanizm"
    ],
    "category": "Texnologiya"
  },
  {
    "id": "547",
    "word": "sürətli robot",
    "forbidden": [
      "maşın",
      "avtomat",
      "proqram",
      "sensor",
      "mexanizm"
    ],
    "category": "Texnologiya"
  },
  {
    "id": "548",
    "word": "yavaş robot",
    "forbidden": [
      "maşın",
      "avtomat",
      "proqram",
      "sensor",
      "mexanizm"
    ],
    "category": "Texnologiya"
  },
  {
    "id": "549",
    "word": "ağıllı robot",
    "forbidden": [
      "maşın",
      "avtomat",
      "proqram",
      "sensor",
      "mexanizm"
    ],
    "category": "Texnologiya"
  },
  {
    "id": "550",
    "word": "qəribə robot",
    "forbidden": [
      "maşın",
      "avtomat",
      "proqram",
      "sensor",
      "mexanizm"
    ],
    "category": "Texnologiya"
  },
  {
    "id": "551",
    "word": "gizli robot",
    "forbidden": [
      "maşın",
      "avtomat",
      "proqram",
      "sensor",
      "mexanizm"
    ],
    "category": "Texnologiya"
  },
  {
    "id": "552",
    "word": "parlaq robot",
    "forbidden": [
      "maşın",
      "avtomat",
      "proqram",
      "sensor",
      "mexanizm"
    ],
    "category": "Texnologiya"
  },
  {
    "id": "553",
    "word": "qaranlıq robot",
    "forbidden": [
      "maşın",
      "avtomat",
      "proqram",
      "sensor",
      "mexanizm"
    ],
    "category": "Texnologiya"
  },
  {
    "id": "554",
    "word": "bahalı robot",
    "forbidden": [
      "maşın",
      "avtomat",
      "proqram",
      "sensor",
      "mexanizm"
    ],
    "category": "Texnologiya"
  },
  {
    "id": "555",
    "word": "ucuz robot",
    "forbidden": [
      "maşın",
      "avtomat",
      "proqram",
      "sensor",
      "mexanizm"
    ],
    "category": "Texnologiya"
  },
  {
    "id": "556",
    "word": "yumşaq robot",
    "forbidden": [
      "maşın",
      "avtomat",
      "proqram",
      "sensor",
      "mexanizm"
    ],
    "category": "Texnologiya"
  },
  {
    "id": "557",
    "word": "sərt robot",
    "forbidden": [
      "maşın",
      "avtomat",
      "proqram",
      "sensor",
      "mexanizm"
    ],
    "category": "Texnologiya"
  },
  {
    "id": "558",
    "word": "isti robot",
    "forbidden": [
      "maşın",
      "avtomat",
      "proqram",
      "sensor",
      "mexanizm"
    ],
    "category": "Texnologiya"
  },
  {
    "id": "559",
    "word": "soyuq robot",
    "forbidden": [
      "maşın",
      "avtomat",
      "proqram",
      "sensor",
      "mexanizm"
    ],
    "category": "Texnologiya"
  },
  {
    "id": "560",
    "word": "ağır robot",
    "forbidden": [
      "maşın",
      "avtomat",
      "proqram",
      "sensor",
      "mexanizm"
    ],
    "category": "Texnologiya"
  },
  {
    "id": "561",
    "word": "yüngül robot",
    "forbidden": [
      "maşın",
      "avtomat",
      "proqram",
      "sensor",
      "mexanizm"
    ],
    "category": "Texnologiya"
  },
  {
    "id": "562",
    "word": "nəhəng robot",
    "forbidden": [
      "maşın",
      "avtomat",
      "proqram",
      "sensor",
      "mexanizm"
    ],
    "category": "Texnologiya"
  },
  {
    "id": "563",
    "word": "mini robot",
    "forbidden": [
      "maşın",
      "avtomat",
      "proqram",
      "sensor",
      "mexanizm"
    ],
    "category": "Texnologiya"
  },
  {
    "id": "564",
    "word": "məşhur robot",
    "forbidden": [
      "maşın",
      "avtomat",
      "proqram",
      "sensor",
      "mexanizm"
    ],
    "category": "Texnologiya"
  },
  {
    "id": "565",
    "word": "nadir robot",
    "forbidden": [
      "maşın",
      "avtomat",
      "proqram",
      "sensor",
      "mexanizm"
    ],
    "category": "Texnologiya"
  },
  {
    "id": "566",
    "word": "təbii robot",
    "forbidden": [
      "maşın",
      "avtomat",
      "proqram",
      "sensor",
      "mexanizm"
    ],
    "category": "Texnologiya"
  },
  {
    "id": "567",
    "word": "süni robot",
    "forbidden": [
      "maşın",
      "avtomat",
      "proqram",
      "sensor",
      "mexanizm"
    ],
    "category": "Texnologiya"
  },
  {
    "id": "568",
    "word": "şəffaf robot",
    "forbidden": [
      "maşın",
      "avtomat",
      "proqram",
      "sensor",
      "mexanizm"
    ],
    "category": "Texnologiya"
  },
  {
    "id": "569",
    "word": "qızılı robot",
    "forbidden": [
      "maşın",
      "avtomat",
      "proqram",
      "sensor",
      "mexanizm"
    ],
    "category": "Texnologiya"
  },
  {
    "id": "570",
    "word": "gümüşü robot",
    "forbidden": [
      "maşın",
      "avtomat",
      "proqram",
      "sensor",
      "mexanizm"
    ],
    "category": "Texnologiya"
  },
  {
    "id": "571",
    "word": "köhnə televiziya",
    "forbidden": [
      "yayım",
      "kanal",
      "xəbər",
      "ekran",
      "antenna"
    ],
    "category": "Texnologiya"
  },
  {
    "id": "572",
    "word": "yeni televiziya",
    "forbidden": [
      "yayım",
      "kanal",
      "xəbər",
      "ekran",
      "antenna"
    ],
    "category": "Texnologiya"
  },
  {
    "id": "573",
    "word": "böyük televiziya",
    "forbidden": [
      "yayım",
      "kanal",
      "xəbər",
      "ekran",
      "antenna"
    ],
    "category": "Texnologiya"
  },
  {
    "id": "574",
    "word": "kiçik televiziya",
    "forbidden": [
      "yayım",
      "kanal",
      "xəbər",
      "ekran",
      "antenna"
    ],
    "category": "Texnologiya"
  },
  {
    "id": "575",
    "word": "rəngli televiziya",
    "forbidden": [
      "yayım",
      "kanal",
      "xəbər",
      "ekran",
      "antenna"
    ],
    "category": "Texnologiya"
  },
  {
    "id": "576",
    "word": "səssiz televiziya",
    "forbidden": [
      "yayım",
      "kanal",
      "xəbər",
      "ekran",
      "antenna"
    ],
    "category": "Texnologiya"
  },
  {
    "id": "577",
    "word": "sürətli televiziya",
    "forbidden": [
      "yayım",
      "kanal",
      "xəbər",
      "ekran",
      "antenna"
    ],
    "category": "Texnologiya"
  },
  {
    "id": "578",
    "word": "yavaş televiziya",
    "forbidden": [
      "yayım",
      "kanal",
      "xəbər",
      "ekran",
      "antenna"
    ],
    "category": "Texnologiya"
  },
  {
    "id": "579",
    "word": "ağıllı televiziya",
    "forbidden": [
      "yayım",
      "kanal",
      "xəbər",
      "ekran",
      "antenna"
    ],
    "category": "Texnologiya"
  },
  {
    "id": "580",
    "word": "qəribə televiziya",
    "forbidden": [
      "yayım",
      "kanal",
      "xəbər",
      "ekran",
      "antenna"
    ],
    "category": "Texnologiya"
  },
  {
    "id": "581",
    "word": "gizli televiziya",
    "forbidden": [
      "yayım",
      "kanal",
      "xəbər",
      "ekran",
      "antenna"
    ],
    "category": "Texnologiya"
  },
  {
    "id": "582",
    "word": "parlaq televiziya",
    "forbidden": [
      "yayım",
      "kanal",
      "xəbər",
      "ekran",
      "antenna"
    ],
    "category": "Texnologiya"
  },
  {
    "id": "583",
    "word": "qaranlıq televiziya",
    "forbidden": [
      "yayım",
      "kanal",
      "xəbər",
      "ekran",
      "antenna"
    ],
    "category": "Texnologiya"
  },
  {
    "id": "584",
    "word": "bahalı televiziya",
    "forbidden": [
      "yayım",
      "kanal",
      "xəbər",
      "ekran",
      "antenna"
    ],
    "category": "Texnologiya"
  },
  {
    "id": "585",
    "word": "ucuz televiziya",
    "forbidden": [
      "yayım",
      "kanal",
      "xəbər",
      "ekran",
      "antenna"
    ],
    "category": "Texnologiya"
  },
  {
    "id": "586",
    "word": "yumşaq televiziya",
    "forbidden": [
      "yayım",
      "kanal",
      "xəbər",
      "ekran",
      "antenna"
    ],
    "category": "Texnologiya"
  },
  {
    "id": "587",
    "word": "sərt televiziya",
    "forbidden": [
      "yayım",
      "kanal",
      "xəbər",
      "ekran",
      "antenna"
    ],
    "category": "Texnologiya"
  },
  {
    "id": "588",
    "word": "isti televiziya",
    "forbidden": [
      "yayım",
      "kanal",
      "xəbər",
      "ekran",
      "antenna"
    ],
    "category": "Texnologiya"
  },
  {
    "id": "589",
    "word": "soyuq televiziya",
    "forbidden": [
      "yayım",
      "kanal",
      "xəbər",
      "ekran",
      "antenna"
    ],
    "category": "Texnologiya"
  },
  {
    "id": "590",
    "word": "ağır televiziya",
    "forbidden": [
      "yayım",
      "kanal",
      "xəbər",
      "ekran",
      "antenna"
    ],
    "category": "Texnologiya"
  },
  {
    "id": "591",
    "word": "yüngül televiziya",
    "forbidden": [
      "yayım",
      "kanal",
      "xəbər",
      "ekran",
      "antenna"
    ],
    "category": "Texnologiya"
  },
  {
    "id": "592",
    "word": "nəhəng televiziya",
    "forbidden": [
      "yayım",
      "kanal",
      "xəbər",
      "ekran",
      "antenna"
    ],
    "category": "Texnologiya"
  },
  {
    "id": "593",
    "word": "mini televiziya",
    "forbidden": [
      "yayım",
      "kanal",
      "xəbər",
      "ekran",
      "antenna"
    ],
    "category": "Texnologiya"
  },
  {
    "id": "594",
    "word": "məşhur televiziya",
    "forbidden": [
      "yayım",
      "kanal",
      "xəbər",
      "ekran",
      "antenna"
    ],
    "category": "Texnologiya"
  },
  {
    "id": "595",
    "word": "nadir televiziya",
    "forbidden": [
      "yayım",
      "kanal",
      "xəbər",
      "ekran",
      "antenna"
    ],
    "category": "Texnologiya"
  },
  {
    "id": "596",
    "word": "təbii televiziya",
    "forbidden": [
      "yayım",
      "kanal",
      "xəbər",
      "ekran",
      "antenna"
    ],
    "category": "Texnologiya"
  },
  {
    "id": "597",
    "word": "süni televiziya",
    "forbidden": [
      "yayım",
      "kanal",
      "xəbər",
      "ekran",
      "antenna"
    ],
    "category": "Texnologiya"
  },
  {
    "id": "598",
    "word": "şəffaf televiziya",
    "forbidden": [
      "yayım",
      "kanal",
      "xəbər",
      "ekran",
      "antenna"
    ],
    "category": "Texnologiya"
  },
  {
    "id": "599",
    "word": "qızılı televiziya",
    "forbidden": [
      "yayım",
      "kanal",
      "xəbər",
      "ekran",
      "antenna"
    ],
    "category": "Texnologiya"
  },
  {
    "id": "600",
    "word": "gümüşü televiziya",
    "forbidden": [
      "yayım",
      "kanal",
      "xəbər",
      "ekran",
      "antenna"
    ],
    "category": "Texnologiya"
  },
  {
    "id": "601",
    "word": "köhnə alma",
    "forbidden": [
      "meyvə",
      "qırmızı",
      "ağac",
      "şirə",
      "toxum"
    ],
    "category": "Yemək və içki"
  },
  {
    "id": "602",
    "word": "yeni alma",
    "forbidden": [
      "meyvə",
      "qırmızı",
      "ağac",
      "şirə",
      "toxum"
    ],
    "category": "Yemək və içki"
  },
  {
    "id": "603",
    "word": "böyük alma",
    "forbidden": [
      "meyvə",
      "qırmızı",
      "ağac",
      "şirə",
      "toxum"
    ],
    "category": "Yemək və içki"
  },
  {
    "id": "604",
    "word": "kiçik alma",
    "forbidden": [
      "meyvə",
      "qırmızı",
      "ağac",
      "şirə",
      "toxum"
    ],
    "category": "Yemək və içki"
  },
  {
    "id": "605",
    "word": "rəngli alma",
    "forbidden": [
      "meyvə",
      "qırmızı",
      "ağac",
      "şirə",
      "toxum"
    ],
    "category": "Yemək və içki"
  },
  {
    "id": "606",
    "word": "səssiz alma",
    "forbidden": [
      "meyvə",
      "qırmızı",
      "ağac",
      "şirə",
      "toxum"
    ],
    "category": "Yemək və içki"
  },
  {
    "id": "607",
    "word": "sürətli alma",
    "forbidden": [
      "meyvə",
      "qırmızı",
      "ağac",
      "şirə",
      "toxum"
    ],
    "category": "Yemək və içki"
  },
  {
    "id": "608",
    "word": "yavaş alma",
    "forbidden": [
      "meyvə",
      "qırmızı",
      "ağac",
      "şirə",
      "toxum"
    ],
    "category": "Yemək və içki"
  },
  {
    "id": "609",
    "word": "ağıllı alma",
    "forbidden": [
      "meyvə",
      "qırmızı",
      "ağac",
      "şirə",
      "toxum"
    ],
    "category": "Yemək və içki"
  },
  {
    "id": "610",
    "word": "qəribə alma",
    "forbidden": [
      "meyvə",
      "qırmızı",
      "ağac",
      "şirə",
      "toxum"
    ],
    "category": "Yemək və içki"
  },
  {
    "id": "611",
    "word": "gizli alma",
    "forbidden": [
      "meyvə",
      "qırmızı",
      "ağac",
      "şirə",
      "toxum"
    ],
    "category": "Yemək və içki"
  },
  {
    "id": "612",
    "word": "parlaq alma",
    "forbidden": [
      "meyvə",
      "qırmızı",
      "ağac",
      "şirə",
      "toxum"
    ],
    "category": "Yemək və içki"
  },
  {
    "id": "613",
    "word": "qaranlıq alma",
    "forbidden": [
      "meyvə",
      "qırmızı",
      "ağac",
      "şirə",
      "toxum"
    ],
    "category": "Yemək və içki"
  },
  {
    "id": "614",
    "word": "bahalı alma",
    "forbidden": [
      "meyvə",
      "qırmızı",
      "ağac",
      "şirə",
      "toxum"
    ],
    "category": "Yemək və içki"
  },
  {
    "id": "615",
    "word": "ucuz alma",
    "forbidden": [
      "meyvə",
      "qırmızı",
      "ağac",
      "şirə",
      "toxum"
    ],
    "category": "Yemək və içki"
  },
  {
    "id": "616",
    "word": "yumşaq alma",
    "forbidden": [
      "meyvə",
      "qırmızı",
      "ağac",
      "şirə",
      "toxum"
    ],
    "category": "Yemək və içki"
  },
  {
    "id": "617",
    "word": "sərt alma",
    "forbidden": [
      "meyvə",
      "qırmızı",
      "ağac",
      "şirə",
      "toxum"
    ],
    "category": "Yemək və içki"
  },
  {
    "id": "618",
    "word": "isti alma",
    "forbidden": [
      "meyvə",
      "qırmızı",
      "ağac",
      "şirə",
      "toxum"
    ],
    "category": "Yemək və içki"
  },
  {
    "id": "619",
    "word": "soyuq alma",
    "forbidden": [
      "meyvə",
      "qırmızı",
      "ağac",
      "şirə",
      "toxum"
    ],
    "category": "Yemək və içki"
  },
  {
    "id": "620",
    "word": "ağır alma",
    "forbidden": [
      "meyvə",
      "qırmızı",
      "ağac",
      "şirə",
      "toxum"
    ],
    "category": "Yemək və içki"
  },
  {
    "id": "621",
    "word": "yüngül alma",
    "forbidden": [
      "meyvə",
      "qırmızı",
      "ağac",
      "şirə",
      "toxum"
    ],
    "category": "Yemək və içki"
  },
  {
    "id": "622",
    "word": "nəhəng alma",
    "forbidden": [
      "meyvə",
      "qırmızı",
      "ağac",
      "şirə",
      "toxum"
    ],
    "category": "Yemək və içki"
  },
  {
    "id": "623",
    "word": "mini alma",
    "forbidden": [
      "meyvə",
      "qırmızı",
      "ağac",
      "şirə",
      "toxum"
    ],
    "category": "Yemək və içki"
  },
  {
    "id": "624",
    "word": "məşhur alma",
    "forbidden": [
      "meyvə",
      "qırmızı",
      "ağac",
      "şirə",
      "toxum"
    ],
    "category": "Yemək və içki"
  },
  {
    "id": "625",
    "word": "nadir alma",
    "forbidden": [
      "meyvə",
      "qırmızı",
      "ağac",
      "şirə",
      "toxum"
    ],
    "category": "Yemək və içki"
  },
  {
    "id": "626",
    "word": "təbii alma",
    "forbidden": [
      "meyvə",
      "qırmızı",
      "ağac",
      "şirə",
      "toxum"
    ],
    "category": "Yemək və içki"
  },
  {
    "id": "627",
    "word": "süni alma",
    "forbidden": [
      "meyvə",
      "qırmızı",
      "ağac",
      "şirə",
      "toxum"
    ],
    "category": "Yemək və içki"
  },
  {
    "id": "628",
    "word": "şəffaf alma",
    "forbidden": [
      "meyvə",
      "qırmızı",
      "ağac",
      "şirə",
      "toxum"
    ],
    "category": "Yemək və içki"
  },
  {
    "id": "629",
    "word": "qızılı alma",
    "forbidden": [
      "meyvə",
      "qırmızı",
      "ağac",
      "şirə",
      "toxum"
    ],
    "category": "Yemək və içki"
  },
  {
    "id": "630",
    "word": "gümüşü alma",
    "forbidden": [
      "meyvə",
      "qırmızı",
      "ağac",
      "şirə",
      "toxum"
    ],
    "category": "Yemək və içki"
  },
  {
    "id": "631",
    "word": "köhnə banan",
    "forbidden": [
      "sarı",
      "meyvə",
      "qabıq",
      "meymun",
      "kalium"
    ],
    "category": "Yemək və içki"
  },
  {
    "id": "632",
    "word": "yeni banan",
    "forbidden": [
      "sarı",
      "meyvə",
      "qabıq",
      "meymun",
      "kalium"
    ],
    "category": "Yemək və içki"
  },
  {
    "id": "633",
    "word": "böyük banan",
    "forbidden": [
      "sarı",
      "meyvə",
      "qabıq",
      "meymun",
      "kalium"
    ],
    "category": "Yemək və içki"
  },
  {
    "id": "634",
    "word": "kiçik banan",
    "forbidden": [
      "sarı",
      "meyvə",
      "qabıq",
      "meymun",
      "kalium"
    ],
    "category": "Yemək və içki"
  },
  {
    "id": "635",
    "word": "rəngli banan",
    "forbidden": [
      "sarı",
      "meyvə",
      "qabıq",
      "meymun",
      "kalium"
    ],
    "category": "Yemək və içki"
  },
  {
    "id": "636",
    "word": "səssiz banan",
    "forbidden": [
      "sarı",
      "meyvə",
      "qabıq",
      "meymun",
      "kalium"
    ],
    "category": "Yemək və içki"
  },
  {
    "id": "637",
    "word": "sürətli banan",
    "forbidden": [
      "sarı",
      "meyvə",
      "qabıq",
      "meymun",
      "kalium"
    ],
    "category": "Yemək və içki"
  },
  {
    "id": "638",
    "word": "yavaş banan",
    "forbidden": [
      "sarı",
      "meyvə",
      "qabıq",
      "meymun",
      "kalium"
    ],
    "category": "Yemək və içki"
  },
  {
    "id": "639",
    "word": "ağıllı banan",
    "forbidden": [
      "sarı",
      "meyvə",
      "qabıq",
      "meymun",
      "kalium"
    ],
    "category": "Yemək və içki"
  },
  {
    "id": "640",
    "word": "qəribə banan",
    "forbidden": [
      "sarı",
      "meyvə",
      "qabıq",
      "meymun",
      "kalium"
    ],
    "category": "Yemək və içki"
  },
  {
    "id": "641",
    "word": "gizli banan",
    "forbidden": [
      "sarı",
      "meyvə",
      "qabıq",
      "meymun",
      "kalium"
    ],
    "category": "Yemək və içki"
  },
  {
    "id": "642",
    "word": "parlaq banan",
    "forbidden": [
      "sarı",
      "meyvə",
      "qabıq",
      "meymun",
      "kalium"
    ],
    "category": "Yemək və içki"
  },
  {
    "id": "643",
    "word": "qaranlıq banan",
    "forbidden": [
      "sarı",
      "meyvə",
      "qabıq",
      "meymun",
      "kalium"
    ],
    "category": "Yemək və içki"
  },
  {
    "id": "644",
    "word": "bahalı banan",
    "forbidden": [
      "sarı",
      "meyvə",
      "qabıq",
      "meymun",
      "kalium"
    ],
    "category": "Yemək və içki"
  },
  {
    "id": "645",
    "word": "ucuz banan",
    "forbidden": [
      "sarı",
      "meyvə",
      "qabıq",
      "meymun",
      "kalium"
    ],
    "category": "Yemək və içki"
  },
  {
    "id": "646",
    "word": "yumşaq banan",
    "forbidden": [
      "sarı",
      "meyvə",
      "qabıq",
      "meymun",
      "kalium"
    ],
    "category": "Yemək və içki"
  },
  {
    "id": "647",
    "word": "sərt banan",
    "forbidden": [
      "sarı",
      "meyvə",
      "qabıq",
      "meymun",
      "kalium"
    ],
    "category": "Yemək və içki"
  },
  {
    "id": "648",
    "word": "isti banan",
    "forbidden": [
      "sarı",
      "meyvə",
      "qabıq",
      "meymun",
      "kalium"
    ],
    "category": "Yemək və içki"
  },
  {
    "id": "649",
    "word": "soyuq banan",
    "forbidden": [
      "sarı",
      "meyvə",
      "qabıq",
      "meymun",
      "kalium"
    ],
    "category": "Yemək və içki"
  },
  {
    "id": "650",
    "word": "ağır banan",
    "forbidden": [
      "sarı",
      "meyvə",
      "qabıq",
      "meymun",
      "kalium"
    ],
    "category": "Yemək və içki"
  },
  {
    "id": "651",
    "word": "yüngül banan",
    "forbidden": [
      "sarı",
      "meyvə",
      "qabıq",
      "meymun",
      "kalium"
    ],
    "category": "Yemək və içki"
  },
  {
    "id": "652",
    "word": "nəhəng banan",
    "forbidden": [
      "sarı",
      "meyvə",
      "qabıq",
      "meymun",
      "kalium"
    ],
    "category": "Yemək və içki"
  },
  {
    "id": "653",
    "word": "mini banan",
    "forbidden": [
      "sarı",
      "meyvə",
      "qabıq",
      "meymun",
      "kalium"
    ],
    "category": "Yemək və içki"
  },
  {
    "id": "654",
    "word": "məşhur banan",
    "forbidden": [
      "sarı",
      "meyvə",
      "qabıq",
      "meymun",
      "kalium"
    ],
    "category": "Yemək və içki"
  },
  {
    "id": "655",
    "word": "nadir banan",
    "forbidden": [
      "sarı",
      "meyvə",
      "qabıq",
      "meymun",
      "kalium"
    ],
    "category": "Yemək və içki"
  },
  {
    "id": "656",
    "word": "təbii banan",
    "forbidden": [
      "sarı",
      "meyvə",
      "qabıq",
      "meymun",
      "kalium"
    ],
    "category": "Yemək və içki"
  },
  {
    "id": "657",
    "word": "süni banan",
    "forbidden": [
      "sarı",
      "meyvə",
      "qabıq",
      "meymun",
      "kalium"
    ],
    "category": "Yemək və içki"
  },
  {
    "id": "658",
    "word": "şəffaf banan",
    "forbidden": [
      "sarı",
      "meyvə",
      "qabıq",
      "meymun",
      "kalium"
    ],
    "category": "Yemək və içki"
  },
  {
    "id": "659",
    "word": "qızılı banan",
    "forbidden": [
      "sarı",
      "meyvə",
      "qabıq",
      "meymun",
      "kalium"
    ],
    "category": "Yemək və içki"
  },
  {
    "id": "660",
    "word": "gümüşü banan",
    "forbidden": [
      "sarı",
      "meyvə",
      "qabıq",
      "meymun",
      "kalium"
    ],
    "category": "Yemək və içki"
  },
  {
    "id": "661",
    "word": "köhnə portağal",
    "forbidden": [
      "sitrus",
      "şirə",
      "qabıq",
      "vitamin C",
      "meyvə"
    ],
    "category": "Yemək və içki"
  },
  {
    "id": "662",
    "word": "yeni portağal",
    "forbidden": [
      "sitrus",
      "şirə",
      "qabıq",
      "vitamin C",
      "meyvə"
    ],
    "category": "Yemək və içki"
  },
  {
    "id": "663",
    "word": "böyük portağal",
    "forbidden": [
      "sitrus",
      "şirə",
      "qabıq",
      "vitamin C",
      "meyvə"
    ],
    "category": "Yemək və içki"
  },
  {
    "id": "664",
    "word": "kiçik portağal",
    "forbidden": [
      "sitrus",
      "şirə",
      "qabıq",
      "vitamin C",
      "meyvə"
    ],
    "category": "Yemək və içki"
  },
  {
    "id": "665",
    "word": "rəngli portağal",
    "forbidden": [
      "sitrus",
      "şirə",
      "qabıq",
      "vitamin C",
      "meyvə"
    ],
    "category": "Yemək və içki"
  },
  {
    "id": "666",
    "word": "səssiz portağal",
    "forbidden": [
      "sitrus",
      "şirə",
      "qabıq",
      "vitamin C",
      "meyvə"
    ],
    "category": "Yemək və içki"
  },
  {
    "id": "667",
    "word": "sürətli portağal",
    "forbidden": [
      "sitrus",
      "şirə",
      "qabıq",
      "vitamin C",
      "meyvə"
    ],
    "category": "Yemək və içki"
  },
  {
    "id": "668",
    "word": "yavaş portağal",
    "forbidden": [
      "sitrus",
      "şirə",
      "qabıq",
      "vitamin C",
      "meyvə"
    ],
    "category": "Yemək və içki"
  },
  {
    "id": "669",
    "word": "ağıllı portağal",
    "forbidden": [
      "sitrus",
      "şirə",
      "qabıq",
      "vitamin C",
      "meyvə"
    ],
    "category": "Yemək və içki"
  },
  {
    "id": "670",
    "word": "qəribə portağal",
    "forbidden": [
      "sitrus",
      "şirə",
      "qabıq",
      "vitamin C",
      "meyvə"
    ],
    "category": "Yemək və içki"
  },
  {
    "id": "671",
    "word": "gizli portağal",
    "forbidden": [
      "sitrus",
      "şirə",
      "qabıq",
      "vitamin C",
      "meyvə"
    ],
    "category": "Yemək və içki"
  },
  {
    "id": "672",
    "word": "parlaq portağal",
    "forbidden": [
      "sitrus",
      "şirə",
      "qabıq",
      "vitamin C",
      "meyvə"
    ],
    "category": "Yemək və içki"
  },
  {
    "id": "673",
    "word": "qaranlıq portağal",
    "forbidden": [
      "sitrus",
      "şirə",
      "qabıq",
      "vitamin C",
      "meyvə"
    ],
    "category": "Yemək və içki"
  },
  {
    "id": "674",
    "word": "bahalı portağal",
    "forbidden": [
      "sitrus",
      "şirə",
      "qabıq",
      "vitamin C",
      "meyvə"
    ],
    "category": "Yemək və içki"
  },
  {
    "id": "675",
    "word": "ucuz portağal",
    "forbidden": [
      "sitrus",
      "şirə",
      "qabıq",
      "vitamin C",
      "meyvə"
    ],
    "category": "Yemək və içki"
  },
  {
    "id": "676",
    "word": "yumşaq portağal",
    "forbidden": [
      "sitrus",
      "şirə",
      "qabıq",
      "vitamin C",
      "meyvə"
    ],
    "category": "Yemək və içki"
  },
  {
    "id": "677",
    "word": "sərt portağal",
    "forbidden": [
      "sitrus",
      "şirə",
      "qabıq",
      "vitamin C",
      "meyvə"
    ],
    "category": "Yemək və içki"
  },
  {
    "id": "678",
    "word": "isti portağal",
    "forbidden": [
      "sitrus",
      "şirə",
      "qabıq",
      "vitamin C",
      "meyvə"
    ],
    "category": "Yemək və içki"
  },
  {
    "id": "679",
    "word": "soyuq portağal",
    "forbidden": [
      "sitrus",
      "şirə",
      "qabıq",
      "vitamin C",
      "meyvə"
    ],
    "category": "Yemək və içki"
  },
  {
    "id": "680",
    "word": "ağır portağal",
    "forbidden": [
      "sitrus",
      "şirə",
      "qabıq",
      "vitamin C",
      "meyvə"
    ],
    "category": "Yemək və içki"
  },
  {
    "id": "681",
    "word": "yüngül portağal",
    "forbidden": [
      "sitrus",
      "şirə",
      "qabıq",
      "vitamin C",
      "meyvə"
    ],
    "category": "Yemək və içki"
  },
  {
    "id": "682",
    "word": "nəhəng portağal",
    "forbidden": [
      "sitrus",
      "şirə",
      "qabıq",
      "vitamin C",
      "meyvə"
    ],
    "category": "Yemək və içki"
  },
  {
    "id": "683",
    "word": "mini portağal",
    "forbidden": [
      "sitrus",
      "şirə",
      "qabıq",
      "vitamin C",
      "meyvə"
    ],
    "category": "Yemək və içki"
  },
  {
    "id": "684",
    "word": "məşhur portağal",
    "forbidden": [
      "sitrus",
      "şirə",
      "qabıq",
      "vitamin C",
      "meyvə"
    ],
    "category": "Yemək və içki"
  },
  {
    "id": "685",
    "word": "nadir portağal",
    "forbidden": [
      "sitrus",
      "şirə",
      "qabıq",
      "vitamin C",
      "meyvə"
    ],
    "category": "Yemək və içki"
  },
  {
    "id": "686",
    "word": "təbii portağal",
    "forbidden": [
      "sitrus",
      "şirə",
      "qabıq",
      "vitamin C",
      "meyvə"
    ],
    "category": "Yemək və içki"
  },
  {
    "id": "687",
    "word": "süni portağal",
    "forbidden": [
      "sitrus",
      "şirə",
      "qabıq",
      "vitamin C",
      "meyvə"
    ],
    "category": "Yemək və içki"
  },
  {
    "id": "688",
    "word": "şəffaf portağal",
    "forbidden": [
      "sitrus",
      "şirə",
      "qabıq",
      "vitamin C",
      "meyvə"
    ],
    "category": "Yemək və içki"
  },
  {
    "id": "689",
    "word": "qızılı portağal",
    "forbidden": [
      "sitrus",
      "şirə",
      "qabıq",
      "vitamin C",
      "meyvə"
    ],
    "category": "Yemək və içki"
  },
  {
    "id": "690",
    "word": "gümüşü portağal",
    "forbidden": [
      "sitrus",
      "şirə",
      "qabıq",
      "vitamin C",
      "meyvə"
    ],
    "category": "Yemək və içki"
  },
  {
    "id": "691",
    "word": "köhnə çörək",
    "forbidden": [
      "un",
      "xəmir",
      "sobа",
      "dilim",
      "səhər yeməyi"
    ],
    "category": "Yemək və içki"
  },
  {
    "id": "692",
    "word": "yeni çörək",
    "forbidden": [
      "un",
      "xəmir",
      "sobа",
      "dilim",
      "səhər yeməyi"
    ],
    "category": "Yemək və içki"
  },
  {
    "id": "693",
    "word": "böyük çörək",
    "forbidden": [
      "un",
      "xəmir",
      "sobа",
      "dilim",
      "səhər yeməyi"
    ],
    "category": "Yemək və içki"
  },
  {
    "id": "694",
    "word": "kiçik çörək",
    "forbidden": [
      "un",
      "xəmir",
      "sobа",
      "dilim",
      "səhər yeməyi"
    ],
    "category": "Yemək və içki"
  },
  {
    "id": "695",
    "word": "rəngli çörək",
    "forbidden": [
      "un",
      "xəmir",
      "sobа",
      "dilim",
      "səhər yeməyi"
    ],
    "category": "Yemək və içki"
  },
  {
    "id": "696",
    "word": "səssiz çörək",
    "forbidden": [
      "un",
      "xəmir",
      "sobа",
      "dilim",
      "səhər yeməyi"
    ],
    "category": "Yemək və içki"
  },
  {
    "id": "697",
    "word": "sürətli çörək",
    "forbidden": [
      "un",
      "xəmir",
      "sobа",
      "dilim",
      "səhər yeməyi"
    ],
    "category": "Yemək və içki"
  },
  {
    "id": "698",
    "word": "yavaş çörək",
    "forbidden": [
      "un",
      "xəmir",
      "sobа",
      "dilim",
      "səhər yeməyi"
    ],
    "category": "Yemək və içki"
  },
  {
    "id": "699",
    "word": "ağıllı çörək",
    "forbidden": [
      "un",
      "xəmir",
      "sobа",
      "dilim",
      "səhər yeməyi"
    ],
    "category": "Yemək və içki"
  },
  {
    "id": "700",
    "word": "qəribə çörək",
    "forbidden": [
      "un",
      "xəmir",
      "sobа",
      "dilim",
      "səhər yeməyi"
    ],
    "category": "Yemək və içki"
  },
  {
    "id": "701",
    "word": "gizli çörək",
    "forbidden": [
      "un",
      "xəmir",
      "sobа",
      "dilim",
      "səhər yeməyi"
    ],
    "category": "Yemək və içki"
  },
  {
    "id": "702",
    "word": "parlaq çörək",
    "forbidden": [
      "un",
      "xəmir",
      "sobа",
      "dilim",
      "səhər yeməyi"
    ],
    "category": "Yemək və içki"
  },
  {
    "id": "703",
    "word": "qaranlıq çörək",
    "forbidden": [
      "un",
      "xəmir",
      "sobа",
      "dilim",
      "səhər yeməyi"
    ],
    "category": "Yemək və içki"
  },
  {
    "id": "704",
    "word": "bahalı çörək",
    "forbidden": [
      "un",
      "xəmir",
      "sobа",
      "dilim",
      "səhər yeməyi"
    ],
    "category": "Yemək və içki"
  },
  {
    "id": "705",
    "word": "ucuz çörək",
    "forbidden": [
      "un",
      "xəmir",
      "sobа",
      "dilim",
      "səhər yeməyi"
    ],
    "category": "Yemək və içki"
  },
  {
    "id": "706",
    "word": "yumşaq çörək",
    "forbidden": [
      "un",
      "xəmir",
      "sobа",
      "dilim",
      "səhər yeməyi"
    ],
    "category": "Yemək və içki"
  },
  {
    "id": "707",
    "word": "sərt çörək",
    "forbidden": [
      "un",
      "xəmir",
      "sobа",
      "dilim",
      "səhər yeməyi"
    ],
    "category": "Yemək və içki"
  },
  {
    "id": "708",
    "word": "isti çörək",
    "forbidden": [
      "un",
      "xəmir",
      "sobа",
      "dilim",
      "səhər yeməyi"
    ],
    "category": "Yemək və içki"
  },
  {
    "id": "709",
    "word": "soyuq çörək",
    "forbidden": [
      "un",
      "xəmir",
      "sobа",
      "dilim",
      "səhər yeməyi"
    ],
    "category": "Yemək və içki"
  },
  {
    "id": "710",
    "word": "ağır çörək",
    "forbidden": [
      "un",
      "xəmir",
      "sobа",
      "dilim",
      "səhər yeməyi"
    ],
    "category": "Yemək və içki"
  },
  {
    "id": "711",
    "word": "yüngül çörək",
    "forbidden": [
      "un",
      "xəmir",
      "sobа",
      "dilim",
      "səhər yeməyi"
    ],
    "category": "Yemək və içki"
  },
  {
    "id": "712",
    "word": "nəhəng çörək",
    "forbidden": [
      "un",
      "xəmir",
      "sobа",
      "dilim",
      "səhər yeməyi"
    ],
    "category": "Yemək və içki"
  },
  {
    "id": "713",
    "word": "mini çörək",
    "forbidden": [
      "un",
      "xəmir",
      "sobа",
      "dilim",
      "səhər yeməyi"
    ],
    "category": "Yemək və içki"
  },
  {
    "id": "714",
    "word": "məşhur çörək",
    "forbidden": [
      "un",
      "xəmir",
      "sobа",
      "dilim",
      "səhər yeməyi"
    ],
    "category": "Yemək və içki"
  },
  {
    "id": "715",
    "word": "nadir çörək",
    "forbidden": [
      "un",
      "xəmir",
      "sobа",
      "dilim",
      "səhər yeməyi"
    ],
    "category": "Yemək və içki"
  },
  {
    "id": "716",
    "word": "təbii çörək",
    "forbidden": [
      "un",
      "xəmir",
      "sobа",
      "dilim",
      "səhər yeməyi"
    ],
    "category": "Yemək və içki"
  },
  {
    "id": "717",
    "word": "süni çörək",
    "forbidden": [
      "un",
      "xəmir",
      "sobа",
      "dilim",
      "səhər yeməyi"
    ],
    "category": "Yemək və içki"
  },
  {
    "id": "718",
    "word": "şəffaf çörək",
    "forbidden": [
      "un",
      "xəmir",
      "sobа",
      "dilim",
      "səhər yeməyi"
    ],
    "category": "Yemək və içki"
  },
  {
    "id": "719",
    "word": "qızılı çörək",
    "forbidden": [
      "un",
      "xəmir",
      "sobа",
      "dilim",
      "səhər yeməyi"
    ],
    "category": "Yemək və içki"
  },
  {
    "id": "720",
    "word": "gümüşü çörək",
    "forbidden": [
      "un",
      "xəmir",
      "sobа",
      "dilim",
      "səhər yeməyi"
    ],
    "category": "Yemək və içki"
  },
  {
    "id": "721",
    "word": "köhnə pendir",
    "forbidden": [
      "süd",
      "duz",
      "sendviç",
      "sarı",
      "süfrə"
    ],
    "category": "Yemək və içki"
  },
  {
    "id": "722",
    "word": "yeni pendir",
    "forbidden": [
      "süd",
      "duz",
      "sendviç",
      "sarı",
      "süfrə"
    ],
    "category": "Yemək və içki"
  },
  {
    "id": "723",
    "word": "böyük pendir",
    "forbidden": [
      "süd",
      "duz",
      "sendviç",
      "sarı",
      "süfrə"
    ],
    "category": "Yemək və içki"
  },
  {
    "id": "724",
    "word": "kiçik pendir",
    "forbidden": [
      "süd",
      "duz",
      "sendviç",
      "sarı",
      "süfrə"
    ],
    "category": "Yemək və içki"
  },
  {
    "id": "725",
    "word": "rəngli pendir",
    "forbidden": [
      "süd",
      "duz",
      "sendviç",
      "sarı",
      "süfrə"
    ],
    "category": "Yemək və içki"
  },
  {
    "id": "726",
    "word": "səssiz pendir",
    "forbidden": [
      "süd",
      "duz",
      "sendviç",
      "sarı",
      "süfrə"
    ],
    "category": "Yemək və içki"
  },
  {
    "id": "727",
    "word": "sürətli pendir",
    "forbidden": [
      "süd",
      "duz",
      "sendviç",
      "sarı",
      "süfrə"
    ],
    "category": "Yemək və içki"
  },
  {
    "id": "728",
    "word": "yavaş pendir",
    "forbidden": [
      "süd",
      "duz",
      "sendviç",
      "sarı",
      "süfrə"
    ],
    "category": "Yemək və içki"
  },
  {
    "id": "729",
    "word": "ağıllı pendir",
    "forbidden": [
      "süd",
      "duz",
      "sendviç",
      "sarı",
      "süfrə"
    ],
    "category": "Yemək və içki"
  },
  {
    "id": "730",
    "word": "qəribə pendir",
    "forbidden": [
      "süd",
      "duz",
      "sendviç",
      "sarı",
      "süfrə"
    ],
    "category": "Yemək və içki"
  },
  {
    "id": "731",
    "word": "gizli pendir",
    "forbidden": [
      "süd",
      "duz",
      "sendviç",
      "sarı",
      "süfrə"
    ],
    "category": "Yemək və içki"
  },
  {
    "id": "732",
    "word": "parlaq pendir",
    "forbidden": [
      "süd",
      "duz",
      "sendviç",
      "sarı",
      "süfrə"
    ],
    "category": "Yemək və içki"
  },
  {
    "id": "733",
    "word": "qaranlıq pendir",
    "forbidden": [
      "süd",
      "duz",
      "sendviç",
      "sarı",
      "süfrə"
    ],
    "category": "Yemək və içki"
  },
  {
    "id": "734",
    "word": "bahalı pendir",
    "forbidden": [
      "süd",
      "duz",
      "sendviç",
      "sarı",
      "süfrə"
    ],
    "category": "Yemək və içki"
  },
  {
    "id": "735",
    "word": "ucuz pendir",
    "forbidden": [
      "süd",
      "duz",
      "sendviç",
      "sarı",
      "süfrə"
    ],
    "category": "Yemək və içki"
  },
  {
    "id": "736",
    "word": "yumşaq pendir",
    "forbidden": [
      "süd",
      "duz",
      "sendviç",
      "sarı",
      "süfrə"
    ],
    "category": "Yemək və içki"
  },
  {
    "id": "737",
    "word": "sərt pendir",
    "forbidden": [
      "süd",
      "duz",
      "sendviç",
      "sarı",
      "süfrə"
    ],
    "category": "Yemək və içki"
  },
  {
    "id": "738",
    "word": "isti pendir",
    "forbidden": [
      "süd",
      "duz",
      "sendviç",
      "sarı",
      "süfrə"
    ],
    "category": "Yemək və içki"
  },
  {
    "id": "739",
    "word": "soyuq pendir",
    "forbidden": [
      "süd",
      "duz",
      "sendviç",
      "sarı",
      "süfrə"
    ],
    "category": "Yemək və içki"
  },
  {
    "id": "740",
    "word": "ağır pendir",
    "forbidden": [
      "süd",
      "duz",
      "sendviç",
      "sarı",
      "süfrə"
    ],
    "category": "Yemək və içki"
  },
  {
    "id": "741",
    "word": "yüngül pendir",
    "forbidden": [
      "süd",
      "duz",
      "sendviç",
      "sarı",
      "süfrə"
    ],
    "category": "Yemək və içki"
  },
  {
    "id": "742",
    "word": "nəhəng pendir",
    "forbidden": [
      "süd",
      "duz",
      "sendviç",
      "sarı",
      "süfrə"
    ],
    "category": "Yemək və içki"
  },
  {
    "id": "743",
    "word": "mini pendir",
    "forbidden": [
      "süd",
      "duz",
      "sendviç",
      "sarı",
      "süfrə"
    ],
    "category": "Yemək və içki"
  },
  {
    "id": "744",
    "word": "məşhur pendir",
    "forbidden": [
      "süd",
      "duz",
      "sendviç",
      "sarı",
      "süfrə"
    ],
    "category": "Yemək və içki"
  },
  {
    "id": "745",
    "word": "nadir pendir",
    "forbidden": [
      "süd",
      "duz",
      "sendviç",
      "sarı",
      "süfrə"
    ],
    "category": "Yemək və içki"
  },
  {
    "id": "746",
    "word": "təbii pendir",
    "forbidden": [
      "süd",
      "duz",
      "sendviç",
      "sarı",
      "süfrə"
    ],
    "category": "Yemək və içki"
  },
  {
    "id": "747",
    "word": "süni pendir",
    "forbidden": [
      "süd",
      "duz",
      "sendviç",
      "sarı",
      "süfrə"
    ],
    "category": "Yemək və içki"
  },
  {
    "id": "748",
    "word": "şəffaf pendir",
    "forbidden": [
      "süd",
      "duz",
      "sendviç",
      "sarı",
      "süfrə"
    ],
    "category": "Yemək və içki"
  },
  {
    "id": "749",
    "word": "qızılı pendir",
    "forbidden": [
      "süd",
      "duz",
      "sendviç",
      "sarı",
      "süfrə"
    ],
    "category": "Yemək və içki"
  },
  {
    "id": "750",
    "word": "gümüşü pendir",
    "forbidden": [
      "süd",
      "duz",
      "sendviç",
      "sarı",
      "süfrə"
    ],
    "category": "Yemək və içki"
  },
  {
    "id": "751",
    "word": "köhnə plov",
    "forbidden": [
      "düyü",
      "ət",
      "kök",
      " zəfəran",
      "qazan"
    ],
    "category": "Yemək və içki"
  },
  {
    "id": "752",
    "word": "yeni plov",
    "forbidden": [
      "düyü",
      "ət",
      "kök",
      " zəfəran",
      "qazan"
    ],
    "category": "Yemək və içki"
  },
  {
    "id": "753",
    "word": "böyük plov",
    "forbidden": [
      "düyü",
      "ət",
      "kök",
      " zəfəran",
      "qazan"
    ],
    "category": "Yemək və içki"
  },
  {
    "id": "754",
    "word": "kiçik plov",
    "forbidden": [
      "düyü",
      "ət",
      "kök",
      " zəfəran",
      "qazan"
    ],
    "category": "Yemək və içki"
  },
  {
    "id": "755",
    "word": "rəngli plov",
    "forbidden": [
      "düyü",
      "ət",
      "kök",
      " zəfəran",
      "qazan"
    ],
    "category": "Yemək və içki"
  },
  {
    "id": "756",
    "word": "səssiz plov",
    "forbidden": [
      "düyü",
      "ət",
      "kök",
      " zəfəran",
      "qazan"
    ],
    "category": "Yemək və içki"
  },
  {
    "id": "757",
    "word": "sürətli plov",
    "forbidden": [
      "düyü",
      "ət",
      "kök",
      " zəfəran",
      "qazan"
    ],
    "category": "Yemək və içki"
  },
  {
    "id": "758",
    "word": "yavaş plov",
    "forbidden": [
      "düyü",
      "ət",
      "kök",
      " zəfəran",
      "qazan"
    ],
    "category": "Yemək və içki"
  },
  {
    "id": "759",
    "word": "ağıllı plov",
    "forbidden": [
      "düyü",
      "ət",
      "kök",
      " zəfəran",
      "qazan"
    ],
    "category": "Yemək və içki"
  },
  {
    "id": "760",
    "word": "qəribə plov",
    "forbidden": [
      "düyü",
      "ət",
      "kök",
      " zəfəran",
      "qazan"
    ],
    "category": "Yemək və içki"
  },
  {
    "id": "761",
    "word": "gizli plov",
    "forbidden": [
      "düyü",
      "ət",
      "kök",
      " zəfəran",
      "qazan"
    ],
    "category": "Yemək və içki"
  },
  {
    "id": "762",
    "word": "parlaq plov",
    "forbidden": [
      "düyü",
      "ət",
      "kök",
      " zəfəran",
      "qazan"
    ],
    "category": "Yemək və içki"
  },
  {
    "id": "763",
    "word": "qaranlıq plov",
    "forbidden": [
      "düyü",
      "ət",
      "kök",
      " zəfəran",
      "qazan"
    ],
    "category": "Yemək və içki"
  },
  {
    "id": "764",
    "word": "bahalı plov",
    "forbidden": [
      "düyü",
      "ət",
      "kök",
      " zəfəran",
      "qazan"
    ],
    "category": "Yemək və içki"
  },
  {
    "id": "765",
    "word": "ucuz plov",
    "forbidden": [
      "düyü",
      "ət",
      "kök",
      " zəfəran",
      "qazan"
    ],
    "category": "Yemək və içki"
  },
  {
    "id": "766",
    "word": "yumşaq plov",
    "forbidden": [
      "düyü",
      "ət",
      "kök",
      " zəfəran",
      "qazan"
    ],
    "category": "Yemək və içki"
  },
  {
    "id": "767",
    "word": "sərt plov",
    "forbidden": [
      "düyü",
      "ət",
      "kök",
      " zəfəran",
      "qazan"
    ],
    "category": "Yemək və içki"
  },
  {
    "id": "768",
    "word": "isti plov",
    "forbidden": [
      "düyü",
      "ət",
      "kök",
      " zəfəran",
      "qazan"
    ],
    "category": "Yemək və içki"
  },
  {
    "id": "769",
    "word": "soyuq plov",
    "forbidden": [
      "düyü",
      "ət",
      "kök",
      " zəfəran",
      "qazan"
    ],
    "category": "Yemək və içki"
  },
  {
    "id": "770",
    "word": "ağır plov",
    "forbidden": [
      "düyü",
      "ət",
      "kök",
      " zəfəran",
      "qazan"
    ],
    "category": "Yemək və içki"
  },
  {
    "id": "771",
    "word": "yüngül plov",
    "forbidden": [
      "düyü",
      "ət",
      "kök",
      " zəfəran",
      "qazan"
    ],
    "category": "Yemək və içki"
  },
  {
    "id": "772",
    "word": "nəhəng plov",
    "forbidden": [
      "düyü",
      "ət",
      "kök",
      " zəfəran",
      "qazan"
    ],
    "category": "Yemək və içki"
  },
  {
    "id": "773",
    "word": "mini plov",
    "forbidden": [
      "düyü",
      "ət",
      "kök",
      " zəfəran",
      "qazan"
    ],
    "category": "Yemək və içki"
  },
  {
    "id": "774",
    "word": "məşhur plov",
    "forbidden": [
      "düyü",
      "ət",
      "kök",
      " zəfəran",
      "qazan"
    ],
    "category": "Yemək və içki"
  },
  {
    "id": "775",
    "word": "nadir plov",
    "forbidden": [
      "düyü",
      "ət",
      "kök",
      " zəfəran",
      "qazan"
    ],
    "category": "Yemək və içki"
  },
  {
    "id": "776",
    "word": "təbii plov",
    "forbidden": [
      "düyü",
      "ət",
      "kök",
      " zəfəran",
      "qazan"
    ],
    "category": "Yemək və içki"
  },
  {
    "id": "777",
    "word": "süni plov",
    "forbidden": [
      "düyü",
      "ət",
      "kök",
      " zəfəran",
      "qazan"
    ],
    "category": "Yemək və içki"
  },
  {
    "id": "778",
    "word": "şəffaf plov",
    "forbidden": [
      "düyü",
      "ət",
      "kök",
      " zəfəran",
      "qazan"
    ],
    "category": "Yemək və içki"
  },
  {
    "id": "779",
    "word": "qızılı plov",
    "forbidden": [
      "düyü",
      "ət",
      "kök",
      " zəfəran",
      "qazan"
    ],
    "category": "Yemək və içki"
  },
  {
    "id": "780",
    "word": "gümüşü plov",
    "forbidden": [
      "düyü",
      "ət",
      "kök",
      " zəfəran",
      "qazan"
    ],
    "category": "Yemək və içki"
  },
  {
    "id": "781",
    "word": "köhnə pizza",
    "forbidden": [
      "pendir",
      "xəmir",
      "pomidor",
      "italyan",
      "dilim"
    ],
    "category": "Yemək və içki"
  },
  {
    "id": "782",
    "word": "yeni pizza",
    "forbidden": [
      "pendir",
      "xəmir",
      "pomidor",
      "italyan",
      "dilim"
    ],
    "category": "Yemək və içki"
  },
  {
    "id": "783",
    "word": "böyük pizza",
    "forbidden": [
      "pendir",
      "xəmir",
      "pomidor",
      "italyan",
      "dilim"
    ],
    "category": "Yemək və içki"
  },
  {
    "id": "784",
    "word": "kiçik pizza",
    "forbidden": [
      "pendir",
      "xəmir",
      "pomidor",
      "italyan",
      "dilim"
    ],
    "category": "Yemək və içki"
  },
  {
    "id": "785",
    "word": "rəngli pizza",
    "forbidden": [
      "pendir",
      "xəmir",
      "pomidor",
      "italyan",
      "dilim"
    ],
    "category": "Yemək və içki"
  },
  {
    "id": "786",
    "word": "səssiz pizza",
    "forbidden": [
      "pendir",
      "xəmir",
      "pomidor",
      "italyan",
      "dilim"
    ],
    "category": "Yemək və içki"
  },
  {
    "id": "787",
    "word": "sürətli pizza",
    "forbidden": [
      "pendir",
      "xəmir",
      "pomidor",
      "italyan",
      "dilim"
    ],
    "category": "Yemək və içki"
  },
  {
    "id": "788",
    "word": "yavaş pizza",
    "forbidden": [
      "pendir",
      "xəmir",
      "pomidor",
      "italyan",
      "dilim"
    ],
    "category": "Yemək və içki"
  },
  {
    "id": "789",
    "word": "ağıllı pizza",
    "forbidden": [
      "pendir",
      "xəmir",
      "pomidor",
      "italyan",
      "dilim"
    ],
    "category": "Yemək və içki"
  },
  {
    "id": "790",
    "word": "qəribə pizza",
    "forbidden": [
      "pendir",
      "xəmir",
      "pomidor",
      "italyan",
      "dilim"
    ],
    "category": "Yemək və içki"
  },
  {
    "id": "791",
    "word": "gizli pizza",
    "forbidden": [
      "pendir",
      "xəmir",
      "pomidor",
      "italyan",
      "dilim"
    ],
    "category": "Yemək və içki"
  },
  {
    "id": "792",
    "word": "parlaq pizza",
    "forbidden": [
      "pendir",
      "xəmir",
      "pomidor",
      "italyan",
      "dilim"
    ],
    "category": "Yemək və içki"
  },
  {
    "id": "793",
    "word": "qaranlıq pizza",
    "forbidden": [
      "pendir",
      "xəmir",
      "pomidor",
      "italyan",
      "dilim"
    ],
    "category": "Yemək və içki"
  },
  {
    "id": "794",
    "word": "bahalı pizza",
    "forbidden": [
      "pendir",
      "xəmir",
      "pomidor",
      "italyan",
      "dilim"
    ],
    "category": "Yemək və içki"
  },
  {
    "id": "795",
    "word": "ucuz pizza",
    "forbidden": [
      "pendir",
      "xəmir",
      "pomidor",
      "italyan",
      "dilim"
    ],
    "category": "Yemək və içki"
  },
  {
    "id": "796",
    "word": "yumşaq pizza",
    "forbidden": [
      "pendir",
      "xəmir",
      "pomidor",
      "italyan",
      "dilim"
    ],
    "category": "Yemək və içki"
  },
  {
    "id": "797",
    "word": "sərt pizza",
    "forbidden": [
      "pendir",
      "xəmir",
      "pomidor",
      "italyan",
      "dilim"
    ],
    "category": "Yemək və içki"
  },
  {
    "id": "798",
    "word": "isti pizza",
    "forbidden": [
      "pendir",
      "xəmir",
      "pomidor",
      "italyan",
      "dilim"
    ],
    "category": "Yemək və içki"
  },
  {
    "id": "799",
    "word": "soyuq pizza",
    "forbidden": [
      "pendir",
      "xəmir",
      "pomidor",
      "italyan",
      "dilim"
    ],
    "category": "Yemək və içki"
  },
  {
    "id": "800",
    "word": "ağır pizza",
    "forbidden": [
      "pendir",
      "xəmir",
      "pomidor",
      "italyan",
      "dilim"
    ],
    "category": "Yemək və içki"
  },
  {
    "id": "801",
    "word": "yüngül pizza",
    "forbidden": [
      "pendir",
      "xəmir",
      "pomidor",
      "italyan",
      "dilim"
    ],
    "category": "Yemək və içki"
  },
  {
    "id": "802",
    "word": "nəhəng pizza",
    "forbidden": [
      "pendir",
      "xəmir",
      "pomidor",
      "italyan",
      "dilim"
    ],
    "category": "Yemək və içki"
  },
  {
    "id": "803",
    "word": "mini pizza",
    "forbidden": [
      "pendir",
      "xəmir",
      "pomidor",
      "italyan",
      "dilim"
    ],
    "category": "Yemək və içki"
  },
  {
    "id": "804",
    "word": "məşhur pizza",
    "forbidden": [
      "pendir",
      "xəmir",
      "pomidor",
      "italyan",
      "dilim"
    ],
    "category": "Yemək və içki"
  },
  {
    "id": "805",
    "word": "nadir pizza",
    "forbidden": [
      "pendir",
      "xəmir",
      "pomidor",
      "italyan",
      "dilim"
    ],
    "category": "Yemək və içki"
  },
  {
    "id": "806",
    "word": "təbii pizza",
    "forbidden": [
      "pendir",
      "xəmir",
      "pomidor",
      "italyan",
      "dilim"
    ],
    "category": "Yemək və içki"
  },
  {
    "id": "807",
    "word": "süni pizza",
    "forbidden": [
      "pendir",
      "xəmir",
      "pomidor",
      "italyan",
      "dilim"
    ],
    "category": "Yemək və içki"
  },
  {
    "id": "808",
    "word": "şəffaf pizza",
    "forbidden": [
      "pendir",
      "xəmir",
      "pomidor",
      "italyan",
      "dilim"
    ],
    "category": "Yemək və içki"
  },
  {
    "id": "809",
    "word": "qızılı pizza",
    "forbidden": [
      "pendir",
      "xəmir",
      "pomidor",
      "italyan",
      "dilim"
    ],
    "category": "Yemək və içki"
  },
  {
    "id": "810",
    "word": "gümüşü pizza",
    "forbidden": [
      "pendir",
      "xəmir",
      "pomidor",
      "italyan",
      "dilim"
    ],
    "category": "Yemək və içki"
  },
  {
    "id": "811",
    "word": "köhnə şokolad",
    "forbidden": [
      "kakao",
      "şirin",
      "konfet",
      "süd",
      "desert"
    ],
    "category": "Yemək və içki"
  },
  {
    "id": "812",
    "word": "yeni şokolad",
    "forbidden": [
      "kakao",
      "şirin",
      "konfet",
      "süd",
      "desert"
    ],
    "category": "Yemək və içki"
  },
  {
    "id": "813",
    "word": "böyük şokolad",
    "forbidden": [
      "kakao",
      "şirin",
      "konfet",
      "süd",
      "desert"
    ],
    "category": "Yemək və içki"
  },
  {
    "id": "814",
    "word": "kiçik şokolad",
    "forbidden": [
      "kakao",
      "şirin",
      "konfet",
      "süd",
      "desert"
    ],
    "category": "Yemək və içki"
  },
  {
    "id": "815",
    "word": "rəngli şokolad",
    "forbidden": [
      "kakao",
      "şirin",
      "konfet",
      "süd",
      "desert"
    ],
    "category": "Yemək və içki"
  },
  {
    "id": "816",
    "word": "səssiz şokolad",
    "forbidden": [
      "kakao",
      "şirin",
      "konfet",
      "süd",
      "desert"
    ],
    "category": "Yemək və içki"
  },
  {
    "id": "817",
    "word": "sürətli şokolad",
    "forbidden": [
      "kakao",
      "şirin",
      "konfet",
      "süd",
      "desert"
    ],
    "category": "Yemək və içki"
  },
  {
    "id": "818",
    "word": "yavaş şokolad",
    "forbidden": [
      "kakao",
      "şirin",
      "konfet",
      "süd",
      "desert"
    ],
    "category": "Yemək və içki"
  },
  {
    "id": "819",
    "word": "ağıllı şokolad",
    "forbidden": [
      "kakao",
      "şirin",
      "konfet",
      "süd",
      "desert"
    ],
    "category": "Yemək və içki"
  },
  {
    "id": "820",
    "word": "qəribə şokolad",
    "forbidden": [
      "kakao",
      "şirin",
      "konfet",
      "süd",
      "desert"
    ],
    "category": "Yemək və içki"
  },
  {
    "id": "821",
    "word": "gizli şokolad",
    "forbidden": [
      "kakao",
      "şirin",
      "konfet",
      "süd",
      "desert"
    ],
    "category": "Yemək və içki"
  },
  {
    "id": "822",
    "word": "parlaq şokolad",
    "forbidden": [
      "kakao",
      "şirin",
      "konfet",
      "süd",
      "desert"
    ],
    "category": "Yemək və içki"
  },
  {
    "id": "823",
    "word": "qaranlıq şokolad",
    "forbidden": [
      "kakao",
      "şirin",
      "konfet",
      "süd",
      "desert"
    ],
    "category": "Yemək və içki"
  },
  {
    "id": "824",
    "word": "bahalı şokolad",
    "forbidden": [
      "kakao",
      "şirin",
      "konfet",
      "süd",
      "desert"
    ],
    "category": "Yemək və içki"
  },
  {
    "id": "825",
    "word": "ucuz şokolad",
    "forbidden": [
      "kakao",
      "şirin",
      "konfet",
      "süd",
      "desert"
    ],
    "category": "Yemək və içki"
  },
  {
    "id": "826",
    "word": "yumşaq şokolad",
    "forbidden": [
      "kakao",
      "şirin",
      "konfet",
      "süd",
      "desert"
    ],
    "category": "Yemək və içki"
  },
  {
    "id": "827",
    "word": "sərt şokolad",
    "forbidden": [
      "kakao",
      "şirin",
      "konfet",
      "süd",
      "desert"
    ],
    "category": "Yemək və içki"
  },
  {
    "id": "828",
    "word": "isti şokolad",
    "forbidden": [
      "kakao",
      "şirin",
      "konfet",
      "süd",
      "desert"
    ],
    "category": "Yemək və içki"
  },
  {
    "id": "829",
    "word": "soyuq şokolad",
    "forbidden": [
      "kakao",
      "şirin",
      "konfet",
      "süd",
      "desert"
    ],
    "category": "Yemək və içki"
  },
  {
    "id": "830",
    "word": "ağır şokolad",
    "forbidden": [
      "kakao",
      "şirin",
      "konfet",
      "süd",
      "desert"
    ],
    "category": "Yemək və içki"
  },
  {
    "id": "831",
    "word": "yüngül şokolad",
    "forbidden": [
      "kakao",
      "şirin",
      "konfet",
      "süd",
      "desert"
    ],
    "category": "Yemək və içki"
  },
  {
    "id": "832",
    "word": "nəhəng şokolad",
    "forbidden": [
      "kakao",
      "şirin",
      "konfet",
      "süd",
      "desert"
    ],
    "category": "Yemək və içki"
  },
  {
    "id": "833",
    "word": "mini şokolad",
    "forbidden": [
      "kakao",
      "şirin",
      "konfet",
      "süd",
      "desert"
    ],
    "category": "Yemək və içki"
  },
  {
    "id": "834",
    "word": "məşhur şokolad",
    "forbidden": [
      "kakao",
      "şirin",
      "konfet",
      "süd",
      "desert"
    ],
    "category": "Yemək və içki"
  },
  {
    "id": "835",
    "word": "nadir şokolad",
    "forbidden": [
      "kakao",
      "şirin",
      "konfet",
      "süd",
      "desert"
    ],
    "category": "Yemək və içki"
  },
  {
    "id": "836",
    "word": "təbii şokolad",
    "forbidden": [
      "kakao",
      "şirin",
      "konfet",
      "süd",
      "desert"
    ],
    "category": "Yemək və içki"
  },
  {
    "id": "837",
    "word": "süni şokolad",
    "forbidden": [
      "kakao",
      "şirin",
      "konfet",
      "süd",
      "desert"
    ],
    "category": "Yemək və içki"
  },
  {
    "id": "838",
    "word": "şəffaf şokolad",
    "forbidden": [
      "kakao",
      "şirin",
      "konfet",
      "süd",
      "desert"
    ],
    "category": "Yemək və içki"
  },
  {
    "id": "839",
    "word": "qızılı şokolad",
    "forbidden": [
      "kakao",
      "şirin",
      "konfet",
      "süd",
      "desert"
    ],
    "category": "Yemək və içki"
  },
  {
    "id": "840",
    "word": "gümüşü şokolad",
    "forbidden": [
      "kakao",
      "şirin",
      "konfet",
      "süd",
      "desert"
    ],
    "category": "Yemək və içki"
  },
  {
    "id": "841",
    "word": "köhnə qəhvə",
    "forbidden": [
      "kofein",
      "fincan",
      "səhər",
      "espresso",
      "isti"
    ],
    "category": "Yemək və içki"
  },
  {
    "id": "842",
    "word": "yeni qəhvə",
    "forbidden": [
      "kofein",
      "fincan",
      "səhər",
      "espresso",
      "isti"
    ],
    "category": "Yemək və içki"
  },
  {
    "id": "843",
    "word": "böyük qəhvə",
    "forbidden": [
      "kofein",
      "fincan",
      "səhər",
      "espresso",
      "isti"
    ],
    "category": "Yemək və içki"
  },
  {
    "id": "844",
    "word": "kiçik qəhvə",
    "forbidden": [
      "kofein",
      "fincan",
      "səhər",
      "espresso",
      "isti"
    ],
    "category": "Yemək və içki"
  },
  {
    "id": "845",
    "word": "rəngli qəhvə",
    "forbidden": [
      "kofein",
      "fincan",
      "səhər",
      "espresso",
      "isti"
    ],
    "category": "Yemək və içki"
  },
  {
    "id": "846",
    "word": "səssiz qəhvə",
    "forbidden": [
      "kofein",
      "fincan",
      "səhər",
      "espresso",
      "isti"
    ],
    "category": "Yemək və içki"
  },
  {
    "id": "847",
    "word": "sürətli qəhvə",
    "forbidden": [
      "kofein",
      "fincan",
      "səhər",
      "espresso",
      "isti"
    ],
    "category": "Yemək və içki"
  },
  {
    "id": "848",
    "word": "yavaş qəhvə",
    "forbidden": [
      "kofein",
      "fincan",
      "səhər",
      "espresso",
      "isti"
    ],
    "category": "Yemək və içki"
  },
  {
    "id": "849",
    "word": "ağıllı qəhvə",
    "forbidden": [
      "kofein",
      "fincan",
      "səhər",
      "espresso",
      "isti"
    ],
    "category": "Yemək və içki"
  },
  {
    "id": "850",
    "word": "qəribə qəhvə",
    "forbidden": [
      "kofein",
      "fincan",
      "səhər",
      "espresso",
      "isti"
    ],
    "category": "Yemək və içki"
  },
  {
    "id": "851",
    "word": "gizli qəhvə",
    "forbidden": [
      "kofein",
      "fincan",
      "səhər",
      "espresso",
      "isti"
    ],
    "category": "Yemək və içki"
  },
  {
    "id": "852",
    "word": "parlaq qəhvə",
    "forbidden": [
      "kofein",
      "fincan",
      "səhər",
      "espresso",
      "isti"
    ],
    "category": "Yemək və içki"
  },
  {
    "id": "853",
    "word": "qaranlıq qəhvə",
    "forbidden": [
      "kofein",
      "fincan",
      "səhər",
      "espresso",
      "isti"
    ],
    "category": "Yemək və içki"
  },
  {
    "id": "854",
    "word": "bahalı qəhvə",
    "forbidden": [
      "kofein",
      "fincan",
      "səhər",
      "espresso",
      "isti"
    ],
    "category": "Yemək və içki"
  },
  {
    "id": "855",
    "word": "ucuz qəhvə",
    "forbidden": [
      "kofein",
      "fincan",
      "səhər",
      "espresso",
      "isti"
    ],
    "category": "Yemək və içki"
  },
  {
    "id": "856",
    "word": "yumşaq qəhvə",
    "forbidden": [
      "kofein",
      "fincan",
      "səhər",
      "espresso",
      "isti"
    ],
    "category": "Yemək və içki"
  },
  {
    "id": "857",
    "word": "sərt qəhvə",
    "forbidden": [
      "kofein",
      "fincan",
      "səhər",
      "espresso",
      "isti"
    ],
    "category": "Yemək və içki"
  },
  {
    "id": "858",
    "word": "isti qəhvə",
    "forbidden": [
      "kofein",
      "fincan",
      "səhər",
      "espresso",
      "isti"
    ],
    "category": "Yemək və içki"
  },
  {
    "id": "859",
    "word": "soyuq qəhvə",
    "forbidden": [
      "kofein",
      "fincan",
      "səhər",
      "espresso",
      "isti"
    ],
    "category": "Yemək və içki"
  },
  {
    "id": "860",
    "word": "ağır qəhvə",
    "forbidden": [
      "kofein",
      "fincan",
      "səhər",
      "espresso",
      "isti"
    ],
    "category": "Yemək və içki"
  },
  {
    "id": "861",
    "word": "yüngül qəhvə",
    "forbidden": [
      "kofein",
      "fincan",
      "səhər",
      "espresso",
      "isti"
    ],
    "category": "Yemək və içki"
  },
  {
    "id": "862",
    "word": "nəhəng qəhvə",
    "forbidden": [
      "kofein",
      "fincan",
      "səhər",
      "espresso",
      "isti"
    ],
    "category": "Yemək və içki"
  },
  {
    "id": "863",
    "word": "mini qəhvə",
    "forbidden": [
      "kofein",
      "fincan",
      "səhər",
      "espresso",
      "isti"
    ],
    "category": "Yemək və içki"
  },
  {
    "id": "864",
    "word": "məşhur qəhvə",
    "forbidden": [
      "kofein",
      "fincan",
      "səhər",
      "espresso",
      "isti"
    ],
    "category": "Yemək və içki"
  },
  {
    "id": "865",
    "word": "nadir qəhvə",
    "forbidden": [
      "kofein",
      "fincan",
      "səhər",
      "espresso",
      "isti"
    ],
    "category": "Yemək və içki"
  },
  {
    "id": "866",
    "word": "təbii qəhvə",
    "forbidden": [
      "kofein",
      "fincan",
      "səhər",
      "espresso",
      "isti"
    ],
    "category": "Yemək və içki"
  },
  {
    "id": "867",
    "word": "süni qəhvə",
    "forbidden": [
      "kofein",
      "fincan",
      "səhər",
      "espresso",
      "isti"
    ],
    "category": "Yemək və içki"
  },
  {
    "id": "868",
    "word": "şəffaf qəhvə",
    "forbidden": [
      "kofein",
      "fincan",
      "səhər",
      "espresso",
      "isti"
    ],
    "category": "Yemək və içki"
  },
  {
    "id": "869",
    "word": "qızılı qəhvə",
    "forbidden": [
      "kofein",
      "fincan",
      "səhər",
      "espresso",
      "isti"
    ],
    "category": "Yemək və içki"
  },
  {
    "id": "870",
    "word": "gümüşü qəhvə",
    "forbidden": [
      "kofein",
      "fincan",
      "səhər",
      "espresso",
      "isti"
    ],
    "category": "Yemək və içki"
  },
  {
    "id": "871",
    "word": "köhnə limonad",
    "forbidden": [
      "limon",
      "içki",
      "şəkər",
      "sərin",
      "stəkan"
    ],
    "category": "Yemək və içki"
  },
  {
    "id": "872",
    "word": "yeni limonad",
    "forbidden": [
      "limon",
      "içki",
      "şəkər",
      "sərin",
      "stəkan"
    ],
    "category": "Yemək və içki"
  },
  {
    "id": "873",
    "word": "böyük limonad",
    "forbidden": [
      "limon",
      "içki",
      "şəkər",
      "sərin",
      "stəkan"
    ],
    "category": "Yemək və içki"
  },
  {
    "id": "874",
    "word": "kiçik limonad",
    "forbidden": [
      "limon",
      "içki",
      "şəkər",
      "sərin",
      "stəkan"
    ],
    "category": "Yemək və içki"
  },
  {
    "id": "875",
    "word": "rəngli limonad",
    "forbidden": [
      "limon",
      "içki",
      "şəkər",
      "sərin",
      "stəkan"
    ],
    "category": "Yemək və içki"
  },
  {
    "id": "876",
    "word": "səssiz limonad",
    "forbidden": [
      "limon",
      "içki",
      "şəkər",
      "sərin",
      "stəkan"
    ],
    "category": "Yemək və içki"
  },
  {
    "id": "877",
    "word": "sürətli limonad",
    "forbidden": [
      "limon",
      "içki",
      "şəkər",
      "sərin",
      "stəkan"
    ],
    "category": "Yemək və içki"
  },
  {
    "id": "878",
    "word": "yavaş limonad",
    "forbidden": [
      "limon",
      "içki",
      "şəkər",
      "sərin",
      "stəkan"
    ],
    "category": "Yemək və içki"
  },
  {
    "id": "879",
    "word": "ağıllı limonad",
    "forbidden": [
      "limon",
      "içki",
      "şəkər",
      "sərin",
      "stəkan"
    ],
    "category": "Yemək və içki"
  },
  {
    "id": "880",
    "word": "qəribə limonad",
    "forbidden": [
      "limon",
      "içki",
      "şəkər",
      "sərin",
      "stəkan"
    ],
    "category": "Yemək və içki"
  },
  {
    "id": "881",
    "word": "gizli limonad",
    "forbidden": [
      "limon",
      "içki",
      "şəkər",
      "sərin",
      "stəkan"
    ],
    "category": "Yemək və içki"
  },
  {
    "id": "882",
    "word": "parlaq limonad",
    "forbidden": [
      "limon",
      "içki",
      "şəkər",
      "sərin",
      "stəkan"
    ],
    "category": "Yemək və içki"
  },
  {
    "id": "883",
    "word": "qaranlıq limonad",
    "forbidden": [
      "limon",
      "içki",
      "şəkər",
      "sərin",
      "stəkan"
    ],
    "category": "Yemək və içki"
  },
  {
    "id": "884",
    "word": "bahalı limonad",
    "forbidden": [
      "limon",
      "içki",
      "şəkər",
      "sərin",
      "stəkan"
    ],
    "category": "Yemək və içki"
  },
  {
    "id": "885",
    "word": "ucuz limonad",
    "forbidden": [
      "limon",
      "içki",
      "şəkər",
      "sərin",
      "stəkan"
    ],
    "category": "Yemək və içki"
  },
  {
    "id": "886",
    "word": "yumşaq limonad",
    "forbidden": [
      "limon",
      "içki",
      "şəkər",
      "sərin",
      "stəkan"
    ],
    "category": "Yemək və içki"
  },
  {
    "id": "887",
    "word": "sərt limonad",
    "forbidden": [
      "limon",
      "içki",
      "şəkər",
      "sərin",
      "stəkan"
    ],
    "category": "Yemək və içki"
  },
  {
    "id": "888",
    "word": "isti limonad",
    "forbidden": [
      "limon",
      "içki",
      "şəkər",
      "sərin",
      "stəkan"
    ],
    "category": "Yemək və içki"
  },
  {
    "id": "889",
    "word": "soyuq limonad",
    "forbidden": [
      "limon",
      "içki",
      "şəkər",
      "sərin",
      "stəkan"
    ],
    "category": "Yemək və içki"
  },
  {
    "id": "890",
    "word": "ağır limonad",
    "forbidden": [
      "limon",
      "içki",
      "şəkər",
      "sərin",
      "stəkan"
    ],
    "category": "Yemək və içki"
  },
  {
    "id": "891",
    "word": "yüngül limonad",
    "forbidden": [
      "limon",
      "içki",
      "şəkər",
      "sərin",
      "stəkan"
    ],
    "category": "Yemək və içki"
  },
  {
    "id": "892",
    "word": "nəhəng limonad",
    "forbidden": [
      "limon",
      "içki",
      "şəkər",
      "sərin",
      "stəkan"
    ],
    "category": "Yemək və içki"
  },
  {
    "id": "893",
    "word": "mini limonad",
    "forbidden": [
      "limon",
      "içki",
      "şəkər",
      "sərin",
      "stəkan"
    ],
    "category": "Yemək və içki"
  },
  {
    "id": "894",
    "word": "məşhur limonad",
    "forbidden": [
      "limon",
      "içki",
      "şəkər",
      "sərin",
      "stəkan"
    ],
    "category": "Yemək və içki"
  },
  {
    "id": "895",
    "word": "nadir limonad",
    "forbidden": [
      "limon",
      "içki",
      "şəkər",
      "sərin",
      "stəkan"
    ],
    "category": "Yemək və içki"
  },
  {
    "id": "896",
    "word": "təbii limonad",
    "forbidden": [
      "limon",
      "içki",
      "şəkər",
      "sərin",
      "stəkan"
    ],
    "category": "Yemək və içki"
  },
  {
    "id": "897",
    "word": "süni limonad",
    "forbidden": [
      "limon",
      "içki",
      "şəkər",
      "sərin",
      "stəkan"
    ],
    "category": "Yemək və içki"
  },
  {
    "id": "898",
    "word": "şəffaf limonad",
    "forbidden": [
      "limon",
      "içki",
      "şəkər",
      "sərin",
      "stəkan"
    ],
    "category": "Yemək və içki"
  },
  {
    "id": "899",
    "word": "qızılı limonad",
    "forbidden": [
      "limon",
      "içki",
      "şəkər",
      "sərin",
      "stəkan"
    ],
    "category": "Yemək və içki"
  },
  {
    "id": "900",
    "word": "gümüşü limonad",
    "forbidden": [
      "limon",
      "içki",
      "şəkər",
      "sərin",
      "stəkan"
    ],
    "category": "Yemək və içki"
  },
  {
    "id": "901",
    "word": "köhnə pişik",
    "forbidden": [
      "miyoldamaq",
      "bığ",
      "quyruq",
      "siçan",
      "ev heyvanı"
    ],
    "category": "Heyvanlar"
  },
  {
    "id": "902",
    "word": "yeni pişik",
    "forbidden": [
      "miyoldamaq",
      "bığ",
      "quyruq",
      "siçan",
      "ev heyvanı"
    ],
    "category": "Heyvanlar"
  },
  {
    "id": "903",
    "word": "böyük pişik",
    "forbidden": [
      "miyoldamaq",
      "bığ",
      "quyruq",
      "siçan",
      "ev heyvanı"
    ],
    "category": "Heyvanlar"
  },
  {
    "id": "904",
    "word": "kiçik pişik",
    "forbidden": [
      "miyoldamaq",
      "bığ",
      "quyruq",
      "siçan",
      "ev heyvanı"
    ],
    "category": "Heyvanlar"
  },
  {
    "id": "905",
    "word": "rəngli pişik",
    "forbidden": [
      "miyoldamaq",
      "bığ",
      "quyruq",
      "siçan",
      "ev heyvanı"
    ],
    "category": "Heyvanlar"
  },
  {
    "id": "906",
    "word": "səssiz pişik",
    "forbidden": [
      "miyoldamaq",
      "bığ",
      "quyruq",
      "siçan",
      "ev heyvanı"
    ],
    "category": "Heyvanlar"
  },
  {
    "id": "907",
    "word": "sürətli pişik",
    "forbidden": [
      "miyoldamaq",
      "bığ",
      "quyruq",
      "siçan",
      "ev heyvanı"
    ],
    "category": "Heyvanlar"
  },
  {
    "id": "908",
    "word": "yavaş pişik",
    "forbidden": [
      "miyoldamaq",
      "bığ",
      "quyruq",
      "siçan",
      "ev heyvanı"
    ],
    "category": "Heyvanlar"
  },
  {
    "id": "909",
    "word": "ağıllı pişik",
    "forbidden": [
      "miyoldamaq",
      "bığ",
      "quyruq",
      "siçan",
      "ev heyvanı"
    ],
    "category": "Heyvanlar"
  },
  {
    "id": "910",
    "word": "qəribə pişik",
    "forbidden": [
      "miyoldamaq",
      "bığ",
      "quyruq",
      "siçan",
      "ev heyvanı"
    ],
    "category": "Heyvanlar"
  },
  {
    "id": "911",
    "word": "gizli pişik",
    "forbidden": [
      "miyoldamaq",
      "bığ",
      "quyruq",
      "siçan",
      "ev heyvanı"
    ],
    "category": "Heyvanlar"
  },
  {
    "id": "912",
    "word": "parlaq pişik",
    "forbidden": [
      "miyoldamaq",
      "bığ",
      "quyruq",
      "siçan",
      "ev heyvanı"
    ],
    "category": "Heyvanlar"
  },
  {
    "id": "913",
    "word": "qaranlıq pişik",
    "forbidden": [
      "miyoldamaq",
      "bığ",
      "quyruq",
      "siçan",
      "ev heyvanı"
    ],
    "category": "Heyvanlar"
  },
  {
    "id": "914",
    "word": "bahalı pişik",
    "forbidden": [
      "miyoldamaq",
      "bığ",
      "quyruq",
      "siçan",
      "ev heyvanı"
    ],
    "category": "Heyvanlar"
  },
  {
    "id": "915",
    "word": "ucuz pişik",
    "forbidden": [
      "miyoldamaq",
      "bığ",
      "quyruq",
      "siçan",
      "ev heyvanı"
    ],
    "category": "Heyvanlar"
  },
  {
    "id": "916",
    "word": "yumşaq pişik",
    "forbidden": [
      "miyoldamaq",
      "bığ",
      "quyruq",
      "siçan",
      "ev heyvanı"
    ],
    "category": "Heyvanlar"
  },
  {
    "id": "917",
    "word": "sərt pişik",
    "forbidden": [
      "miyoldamaq",
      "bığ",
      "quyruq",
      "siçan",
      "ev heyvanı"
    ],
    "category": "Heyvanlar"
  },
  {
    "id": "918",
    "word": "isti pişik",
    "forbidden": [
      "miyoldamaq",
      "bığ",
      "quyruq",
      "siçan",
      "ev heyvanı"
    ],
    "category": "Heyvanlar"
  },
  {
    "id": "919",
    "word": "soyuq pişik",
    "forbidden": [
      "miyoldamaq",
      "bığ",
      "quyruq",
      "siçan",
      "ev heyvanı"
    ],
    "category": "Heyvanlar"
  },
  {
    "id": "920",
    "word": "ağır pişik",
    "forbidden": [
      "miyoldamaq",
      "bığ",
      "quyruq",
      "siçan",
      "ev heyvanı"
    ],
    "category": "Heyvanlar"
  },
  {
    "id": "921",
    "word": "yüngül pişik",
    "forbidden": [
      "miyoldamaq",
      "bığ",
      "quyruq",
      "siçan",
      "ev heyvanı"
    ],
    "category": "Heyvanlar"
  },
  {
    "id": "922",
    "word": "nəhəng pişik",
    "forbidden": [
      "miyoldamaq",
      "bığ",
      "quyruq",
      "siçan",
      "ev heyvanı"
    ],
    "category": "Heyvanlar"
  },
  {
    "id": "923",
    "word": "mini pişik",
    "forbidden": [
      "miyoldamaq",
      "bığ",
      "quyruq",
      "siçan",
      "ev heyvanı"
    ],
    "category": "Heyvanlar"
  },
  {
    "id": "924",
    "word": "məşhur pişik",
    "forbidden": [
      "miyoldamaq",
      "bığ",
      "quyruq",
      "siçan",
      "ev heyvanı"
    ],
    "category": "Heyvanlar"
  },
  {
    "id": "925",
    "word": "nadir pişik",
    "forbidden": [
      "miyoldamaq",
      "bığ",
      "quyruq",
      "siçan",
      "ev heyvanı"
    ],
    "category": "Heyvanlar"
  },
  {
    "id": "926",
    "word": "təbii pişik",
    "forbidden": [
      "miyoldamaq",
      "bığ",
      "quyruq",
      "siçan",
      "ev heyvanı"
    ],
    "category": "Heyvanlar"
  },
  {
    "id": "927",
    "word": "süni pişik",
    "forbidden": [
      "miyoldamaq",
      "bığ",
      "quyruq",
      "siçan",
      "ev heyvanı"
    ],
    "category": "Heyvanlar"
  },
  {
    "id": "928",
    "word": "şəffaf pişik",
    "forbidden": [
      "miyoldamaq",
      "bığ",
      "quyruq",
      "siçan",
      "ev heyvanı"
    ],
    "category": "Heyvanlar"
  },
  {
    "id": "929",
    "word": "qızılı pişik",
    "forbidden": [
      "miyoldamaq",
      "bığ",
      "quyruq",
      "siçan",
      "ev heyvanı"
    ],
    "category": "Heyvanlar"
  },
  {
    "id": "930",
    "word": "gümüşü pişik",
    "forbidden": [
      "miyoldamaq",
      "bığ",
      "quyruq",
      "siçan",
      "ev heyvanı"
    ],
    "category": "Heyvanlar"
  },
  {
    "id": "931",
    "word": "köhnə it",
    "forbidden": [
      "hürmək",
      "sümük",
      "quyruq",
      "qorumaq",
      "küçə"
    ],
    "category": "Heyvanlar"
  },
  {
    "id": "932",
    "word": "yeni it",
    "forbidden": [
      "hürmək",
      "sümük",
      "quyruq",
      "qorumaq",
      "küçə"
    ],
    "category": "Heyvanlar"
  },
  {
    "id": "933",
    "word": "böyük it",
    "forbidden": [
      "hürmək",
      "sümük",
      "quyruq",
      "qorumaq",
      "küçə"
    ],
    "category": "Heyvanlar"
  },
  {
    "id": "934",
    "word": "kiçik it",
    "forbidden": [
      "hürmək",
      "sümük",
      "quyruq",
      "qorumaq",
      "küçə"
    ],
    "category": "Heyvanlar"
  },
  {
    "id": "935",
    "word": "rəngli it",
    "forbidden": [
      "hürmək",
      "sümük",
      "quyruq",
      "qorumaq",
      "küçə"
    ],
    "category": "Heyvanlar"
  },
  {
    "id": "936",
    "word": "səssiz it",
    "forbidden": [
      "hürmək",
      "sümük",
      "quyruq",
      "qorumaq",
      "küçə"
    ],
    "category": "Heyvanlar"
  },
  {
    "id": "937",
    "word": "sürətli it",
    "forbidden": [
      "hürmək",
      "sümük",
      "quyruq",
      "qorumaq",
      "küçə"
    ],
    "category": "Heyvanlar"
  },
  {
    "id": "938",
    "word": "yavaş it",
    "forbidden": [
      "hürmək",
      "sümük",
      "quyruq",
      "qorumaq",
      "küçə"
    ],
    "category": "Heyvanlar"
  },
  {
    "id": "939",
    "word": "ağıllı it",
    "forbidden": [
      "hürmək",
      "sümük",
      "quyruq",
      "qorumaq",
      "küçə"
    ],
    "category": "Heyvanlar"
  },
  {
    "id": "940",
    "word": "qəribə it",
    "forbidden": [
      "hürmək",
      "sümük",
      "quyruq",
      "qorumaq",
      "küçə"
    ],
    "category": "Heyvanlar"
  },
  {
    "id": "941",
    "word": "gizli it",
    "forbidden": [
      "hürmək",
      "sümük",
      "quyruq",
      "qorumaq",
      "küçə"
    ],
    "category": "Heyvanlar"
  },
  {
    "id": "942",
    "word": "parlaq it",
    "forbidden": [
      "hürmək",
      "sümük",
      "quyruq",
      "qorumaq",
      "küçə"
    ],
    "category": "Heyvanlar"
  },
  {
    "id": "943",
    "word": "qaranlıq it",
    "forbidden": [
      "hürmək",
      "sümük",
      "quyruq",
      "qorumaq",
      "küçə"
    ],
    "category": "Heyvanlar"
  },
  {
    "id": "944",
    "word": "bahalı it",
    "forbidden": [
      "hürmək",
      "sümük",
      "quyruq",
      "qorumaq",
      "küçə"
    ],
    "category": "Heyvanlar"
  },
  {
    "id": "945",
    "word": "ucuz it",
    "forbidden": [
      "hürmək",
      "sümük",
      "quyruq",
      "qorumaq",
      "küçə"
    ],
    "category": "Heyvanlar"
  },
  {
    "id": "946",
    "word": "yumşaq it",
    "forbidden": [
      "hürmək",
      "sümük",
      "quyruq",
      "qorumaq",
      "küçə"
    ],
    "category": "Heyvanlar"
  },
  {
    "id": "947",
    "word": "sərt it",
    "forbidden": [
      "hürmək",
      "sümük",
      "quyruq",
      "qorumaq",
      "küçə"
    ],
    "category": "Heyvanlar"
  },
  {
    "id": "948",
    "word": "isti it",
    "forbidden": [
      "hürmək",
      "sümük",
      "quyruq",
      "qorumaq",
      "küçə"
    ],
    "category": "Heyvanlar"
  },
  {
    "id": "949",
    "word": "soyuq it",
    "forbidden": [
      "hürmək",
      "sümük",
      "quyruq",
      "qorumaq",
      "küçə"
    ],
    "category": "Heyvanlar"
  },
  {
    "id": "950",
    "word": "ağır it",
    "forbidden": [
      "hürmək",
      "sümük",
      "quyruq",
      "qorumaq",
      "küçə"
    ],
    "category": "Heyvanlar"
  },
  {
    "id": "951",
    "word": "yüngül it",
    "forbidden": [
      "hürmək",
      "sümük",
      "quyruq",
      "qorumaq",
      "küçə"
    ],
    "category": "Heyvanlar"
  },
  {
    "id": "952",
    "word": "nəhəng it",
    "forbidden": [
      "hürmək",
      "sümük",
      "quyruq",
      "qorumaq",
      "küçə"
    ],
    "category": "Heyvanlar"
  },
  {
    "id": "953",
    "word": "mini it",
    "forbidden": [
      "hürmək",
      "sümük",
      "quyruq",
      "qorumaq",
      "küçə"
    ],
    "category": "Heyvanlar"
  },
  {
    "id": "954",
    "word": "məşhur it",
    "forbidden": [
      "hürmək",
      "sümük",
      "quyruq",
      "qorumaq",
      "küçə"
    ],
    "category": "Heyvanlar"
  },
  {
    "id": "955",
    "word": "nadir it",
    "forbidden": [
      "hürmək",
      "sümük",
      "quyruq",
      "qorumaq",
      "küçə"
    ],
    "category": "Heyvanlar"
  },
  {
    "id": "956",
    "word": "təbii it",
    "forbidden": [
      "hürmək",
      "sümük",
      "quyruq",
      "qorumaq",
      "küçə"
    ],
    "category": "Heyvanlar"
  },
  {
    "id": "957",
    "word": "süni it",
    "forbidden": [
      "hürmək",
      "sümük",
      "quyruq",
      "qorumaq",
      "küçə"
    ],
    "category": "Heyvanlar"
  },
  {
    "id": "958",
    "word": "şəffaf it",
    "forbidden": [
      "hürmək",
      "sümük",
      "quyruq",
      "qorumaq",
      "küçə"
    ],
    "category": "Heyvanlar"
  },
  {
    "id": "959",
    "word": "qızılı it",
    "forbidden": [
      "hürmək",
      "sümük",
      "quyruq",
      "qorumaq",
      "küçə"
    ],
    "category": "Heyvanlar"
  },
  {
    "id": "960",
    "word": "gümüşü it",
    "forbidden": [
      "hürmək",
      "sümük",
      "quyruq",
      "qorumaq",
      "küçə"
    ],
    "category": "Heyvanlar"
  },
  {
    "id": "961",
    "word": "köhnə at",
    "forbidden": [
      "yəhər",
      "nal",
      "çapmaq",
      "tövlə",
      "cilov"
    ],
    "category": "Heyvanlar"
  },
  {
    "id": "962",
    "word": "yeni at",
    "forbidden": [
      "yəhər",
      "nal",
      "çapmaq",
      "tövlə",
      "cilov"
    ],
    "category": "Heyvanlar"
  },
  {
    "id": "963",
    "word": "böyük at",
    "forbidden": [
      "yəhər",
      "nal",
      "çapmaq",
      "tövlə",
      "cilov"
    ],
    "category": "Heyvanlar"
  },
  {
    "id": "964",
    "word": "kiçik at",
    "forbidden": [
      "yəhər",
      "nal",
      "çapmaq",
      "tövlə",
      "cilov"
    ],
    "category": "Heyvanlar"
  },
  {
    "id": "965",
    "word": "rəngli at",
    "forbidden": [
      "yəhər",
      "nal",
      "çapmaq",
      "tövlə",
      "cilov"
    ],
    "category": "Heyvanlar"
  },
  {
    "id": "966",
    "word": "səssiz at",
    "forbidden": [
      "yəhər",
      "nal",
      "çapmaq",
      "tövlə",
      "cilov"
    ],
    "category": "Heyvanlar"
  },
  {
    "id": "967",
    "word": "sürətli at",
    "forbidden": [
      "yəhər",
      "nal",
      "çapmaq",
      "tövlə",
      "cilov"
    ],
    "category": "Heyvanlar"
  },
  {
    "id": "968",
    "word": "yavaş at",
    "forbidden": [
      "yəhər",
      "nal",
      "çapmaq",
      "tövlə",
      "cilov"
    ],
    "category": "Heyvanlar"
  },
  {
    "id": "969",
    "word": "ağıllı at",
    "forbidden": [
      "yəhər",
      "nal",
      "çapmaq",
      "tövlə",
      "cilov"
    ],
    "category": "Heyvanlar"
  },
  {
    "id": "970",
    "word": "qəribə at",
    "forbidden": [
      "yəhər",
      "nal",
      "çapmaq",
      "tövlə",
      "cilov"
    ],
    "category": "Heyvanlar"
  },
  {
    "id": "971",
    "word": "gizli at",
    "forbidden": [
      "yəhər",
      "nal",
      "çapmaq",
      "tövlə",
      "cilov"
    ],
    "category": "Heyvanlar"
  },
  {
    "id": "972",
    "word": "parlaq at",
    "forbidden": [
      "yəhər",
      "nal",
      "çapmaq",
      "tövlə",
      "cilov"
    ],
    "category": "Heyvanlar"
  },
  {
    "id": "973",
    "word": "qaranlıq at",
    "forbidden": [
      "yəhər",
      "nal",
      "çapmaq",
      "tövlə",
      "cilov"
    ],
    "category": "Heyvanlar"
  },
  {
    "id": "974",
    "word": "bahalı at",
    "forbidden": [
      "yəhər",
      "nal",
      "çapmaq",
      "tövlə",
      "cilov"
    ],
    "category": "Heyvanlar"
  },
  {
    "id": "975",
    "word": "ucuz at",
    "forbidden": [
      "yəhər",
      "nal",
      "çapmaq",
      "tövlə",
      "cilov"
    ],
    "category": "Heyvanlar"
  },
  {
    "id": "976",
    "word": "yumşaq at",
    "forbidden": [
      "yəhər",
      "nal",
      "çapmaq",
      "tövlə",
      "cilov"
    ],
    "category": "Heyvanlar"
  },
  {
    "id": "977",
    "word": "sərt at",
    "forbidden": [
      "yəhər",
      "nal",
      "çapmaq",
      "tövlə",
      "cilov"
    ],
    "category": "Heyvanlar"
  },
  {
    "id": "978",
    "word": "isti at",
    "forbidden": [
      "yəhər",
      "nal",
      "çapmaq",
      "tövlə",
      "cilov"
    ],
    "category": "Heyvanlar"
  },
  {
    "id": "979",
    "word": "soyuq at",
    "forbidden": [
      "yəhər",
      "nal",
      "çapmaq",
      "tövlə",
      "cilov"
    ],
    "category": "Heyvanlar"
  },
  {
    "id": "980",
    "word": "ağır at",
    "forbidden": [
      "yəhər",
      "nal",
      "çapmaq",
      "tövlə",
      "cilov"
    ],
    "category": "Heyvanlar"
  },
  {
    "id": "981",
    "word": "yüngül at",
    "forbidden": [
      "yəhər",
      "nal",
      "çapmaq",
      "tövlə",
      "cilov"
    ],
    "category": "Heyvanlar"
  },
  {
    "id": "982",
    "word": "nəhəng at",
    "forbidden": [
      "yəhər",
      "nal",
      "çapmaq",
      "tövlə",
      "cilov"
    ],
    "category": "Heyvanlar"
  },
  {
    "id": "983",
    "word": "mini at",
    "forbidden": [
      "yəhər",
      "nal",
      "çapmaq",
      "tövlə",
      "cilov"
    ],
    "category": "Heyvanlar"
  },
  {
    "id": "984",
    "word": "məşhur at",
    "forbidden": [
      "yəhər",
      "nal",
      "çapmaq",
      "tövlə",
      "cilov"
    ],
    "category": "Heyvanlar"
  },
  {
    "id": "985",
    "word": "nadir at",
    "forbidden": [
      "yəhər",
      "nal",
      "çapmaq",
      "tövlə",
      "cilov"
    ],
    "category": "Heyvanlar"
  },
  {
    "id": "986",
    "word": "təbii at",
    "forbidden": [
      "yəhər",
      "nal",
      "çapmaq",
      "tövlə",
      "cilov"
    ],
    "category": "Heyvanlar"
  },
  {
    "id": "987",
    "word": "süni at",
    "forbidden": [
      "yəhər",
      "nal",
      "çapmaq",
      "tövlə",
      "cilov"
    ],
    "category": "Heyvanlar"
  },
  {
    "id": "988",
    "word": "şəffaf at",
    "forbidden": [
      "yəhər",
      "nal",
      "çapmaq",
      "tövlə",
      "cilov"
    ],
    "category": "Heyvanlar"
  },
  {
    "id": "989",
    "word": "qızılı at",
    "forbidden": [
      "yəhər",
      "nal",
      "çapmaq",
      "tövlə",
      "cilov"
    ],
    "category": "Heyvanlar"
  },
  {
    "id": "990",
    "word": "gümüşü at",
    "forbidden": [
      "yəhər",
      "nal",
      "çapmaq",
      "tövlə",
      "cilov"
    ],
    "category": "Heyvanlar"
  },
  {
    "id": "991",
    "word": "köhnə aslan",
    "forbidden": [
      "şir",
      "yırtıcı",
      "savanna",
      "nərilti",
      "yal"
    ],
    "category": "Heyvanlar"
  },
  {
    "id": "992",
    "word": "yeni aslan",
    "forbidden": [
      "şir",
      "yırtıcı",
      "savanna",
      "nərilti",
      "yal"
    ],
    "category": "Heyvanlar"
  },
  {
    "id": "993",
    "word": "böyük aslan",
    "forbidden": [
      "şir",
      "yırtıcı",
      "savanna",
      "nərilti",
      "yal"
    ],
    "category": "Heyvanlar"
  },
  {
    "id": "994",
    "word": "kiçik aslan",
    "forbidden": [
      "şir",
      "yırtıcı",
      "savanna",
      "nərilti",
      "yal"
    ],
    "category": "Heyvanlar"
  },
  {
    "id": "995",
    "word": "rəngli aslan",
    "forbidden": [
      "şir",
      "yırtıcı",
      "savanna",
      "nərilti",
      "yal"
    ],
    "category": "Heyvanlar"
  },
  {
    "id": "996",
    "word": "səssiz aslan",
    "forbidden": [
      "şir",
      "yırtıcı",
      "savanna",
      "nərilti",
      "yal"
    ],
    "category": "Heyvanlar"
  },
  {
    "id": "997",
    "word": "sürətli aslan",
    "forbidden": [
      "şir",
      "yırtıcı",
      "savanna",
      "nərilti",
      "yal"
    ],
    "category": "Heyvanlar"
  },
  {
    "id": "998",
    "word": "yavaş aslan",
    "forbidden": [
      "şir",
      "yırtıcı",
      "savanna",
      "nərilti",
      "yal"
    ],
    "category": "Heyvanlar"
  },
  {
    "id": "999",
    "word": "ağıllı aslan",
    "forbidden": [
      "şir",
      "yırtıcı",
      "savanna",
      "nərilti",
      "yal"
    ],
    "category": "Heyvanlar"
  },
  {
    "id": "1000",
    "word": "qəribə aslan",
    "forbidden": [
      "şir",
      "yırtıcı",
      "savanna",
      "nərilti",
      "yal"
    ],
    "category": "Heyvanlar"
  },
  {
    "id": "1001",
    "word": "gizli aslan",
    "forbidden": [
      "şir",
      "yırtıcı",
      "savanna",
      "nərilti",
      "yal"
    ],
    "category": "Heyvanlar"
  },
  {
    "id": "1002",
    "word": "parlaq aslan",
    "forbidden": [
      "şir",
      "yırtıcı",
      "savanna",
      "nərilti",
      "yal"
    ],
    "category": "Heyvanlar"
  },
  {
    "id": "1003",
    "word": "qaranlıq aslan",
    "forbidden": [
      "şir",
      "yırtıcı",
      "savanna",
      "nərilti",
      "yal"
    ],
    "category": "Heyvanlar"
  },
  {
    "id": "1004",
    "word": "bahalı aslan",
    "forbidden": [
      "şir",
      "yırtıcı",
      "savanna",
      "nərilti",
      "yal"
    ],
    "category": "Heyvanlar"
  },
  {
    "id": "1005",
    "word": "ucuz aslan",
    "forbidden": [
      "şir",
      "yırtıcı",
      "savanna",
      "nərilti",
      "yal"
    ],
    "category": "Heyvanlar"
  },
  {
    "id": "1006",
    "word": "yumşaq aslan",
    "forbidden": [
      "şir",
      "yırtıcı",
      "savanna",
      "nərilti",
      "yal"
    ],
    "category": "Heyvanlar"
  },
  {
    "id": "1007",
    "word": "sərt aslan",
    "forbidden": [
      "şir",
      "yırtıcı",
      "savanna",
      "nərilti",
      "yal"
    ],
    "category": "Heyvanlar"
  },
  {
    "id": "1008",
    "word": "isti aslan",
    "forbidden": [
      "şir",
      "yırtıcı",
      "savanna",
      "nərilti",
      "yal"
    ],
    "category": "Heyvanlar"
  },
  {
    "id": "1009",
    "word": "soyuq aslan",
    "forbidden": [
      "şir",
      "yırtıcı",
      "savanna",
      "nərilti",
      "yal"
    ],
    "category": "Heyvanlar"
  },
  {
    "id": "1010",
    "word": "ağır aslan",
    "forbidden": [
      "şir",
      "yırtıcı",
      "savanna",
      "nərilti",
      "yal"
    ],
    "category": "Heyvanlar"
  },
  {
    "id": "1011",
    "word": "yüngül aslan",
    "forbidden": [
      "şir",
      "yırtıcı",
      "savanna",
      "nərilti",
      "yal"
    ],
    "category": "Heyvanlar"
  },
  {
    "id": "1012",
    "word": "nəhəng aslan",
    "forbidden": [
      "şir",
      "yırtıcı",
      "savanna",
      "nərilti",
      "yal"
    ],
    "category": "Heyvanlar"
  },
  {
    "id": "1013",
    "word": "mini aslan",
    "forbidden": [
      "şir",
      "yırtıcı",
      "savanna",
      "nərilti",
      "yal"
    ],
    "category": "Heyvanlar"
  },
  {
    "id": "1014",
    "word": "məşhur aslan",
    "forbidden": [
      "şir",
      "yırtıcı",
      "savanna",
      "nərilti",
      "yal"
    ],
    "category": "Heyvanlar"
  },
  {
    "id": "1015",
    "word": "nadir aslan",
    "forbidden": [
      "şir",
      "yırtıcı",
      "savanna",
      "nərilti",
      "yal"
    ],
    "category": "Heyvanlar"
  },
  {
    "id": "1016",
    "word": "təbii aslan",
    "forbidden": [
      "şir",
      "yırtıcı",
      "savanna",
      "nərilti",
      "yal"
    ],
    "category": "Heyvanlar"
  },
  {
    "id": "1017",
    "word": "süni aslan",
    "forbidden": [
      "şir",
      "yırtıcı",
      "savanna",
      "nərilti",
      "yal"
    ],
    "category": "Heyvanlar"
  },
  {
    "id": "1018",
    "word": "şəffaf aslan",
    "forbidden": [
      "şir",
      "yırtıcı",
      "savanna",
      "nərilti",
      "yal"
    ],
    "category": "Heyvanlar"
  },
  {
    "id": "1019",
    "word": "qızılı aslan",
    "forbidden": [
      "şir",
      "yırtıcı",
      "savanna",
      "nərilti",
      "yal"
    ],
    "category": "Heyvanlar"
  },
  {
    "id": "1020",
    "word": "gümüşü aslan",
    "forbidden": [
      "şir",
      "yırtıcı",
      "savanna",
      "nərilti",
      "yal"
    ],
    "category": "Heyvanlar"
  },
  {
    "id": "1021",
    "word": "köhnə fil",
    "forbidden": [
      "xortum",
      "iri",
      "qulaq",
      "Afrika",
      "diş"
    ],
    "category": "Heyvanlar"
  },
  {
    "id": "1022",
    "word": "yeni fil",
    "forbidden": [
      "xortum",
      "iri",
      "qulaq",
      "Afrika",
      "diş"
    ],
    "category": "Heyvanlar"
  },
  {
    "id": "1023",
    "word": "böyük fil",
    "forbidden": [
      "xortum",
      "iri",
      "qulaq",
      "Afrika",
      "diş"
    ],
    "category": "Heyvanlar"
  },
  {
    "id": "1024",
    "word": "kiçik fil",
    "forbidden": [
      "xortum",
      "iri",
      "qulaq",
      "Afrika",
      "diş"
    ],
    "category": "Heyvanlar"
  },
  {
    "id": "1025",
    "word": "rəngli fil",
    "forbidden": [
      "xortum",
      "iri",
      "qulaq",
      "Afrika",
      "diş"
    ],
    "category": "Heyvanlar"
  },
  {
    "id": "1026",
    "word": "səssiz fil",
    "forbidden": [
      "xortum",
      "iri",
      "qulaq",
      "Afrika",
      "diş"
    ],
    "category": "Heyvanlar"
  },
  {
    "id": "1027",
    "word": "sürətli fil",
    "forbidden": [
      "xortum",
      "iri",
      "qulaq",
      "Afrika",
      "diş"
    ],
    "category": "Heyvanlar"
  },
  {
    "id": "1028",
    "word": "yavaş fil",
    "forbidden": [
      "xortum",
      "iri",
      "qulaq",
      "Afrika",
      "diş"
    ],
    "category": "Heyvanlar"
  },
  {
    "id": "1029",
    "word": "ağıllı fil",
    "forbidden": [
      "xortum",
      "iri",
      "qulaq",
      "Afrika",
      "diş"
    ],
    "category": "Heyvanlar"
  },
  {
    "id": "1030",
    "word": "qəribə fil",
    "forbidden": [
      "xortum",
      "iri",
      "qulaq",
      "Afrika",
      "diş"
    ],
    "category": "Heyvanlar"
  },
  {
    "id": "1031",
    "word": "gizli fil",
    "forbidden": [
      "xortum",
      "iri",
      "qulaq",
      "Afrika",
      "diş"
    ],
    "category": "Heyvanlar"
  },
  {
    "id": "1032",
    "word": "parlaq fil",
    "forbidden": [
      "xortum",
      "iri",
      "qulaq",
      "Afrika",
      "diş"
    ],
    "category": "Heyvanlar"
  },
  {
    "id": "1033",
    "word": "qaranlıq fil",
    "forbidden": [
      "xortum",
      "iri",
      "qulaq",
      "Afrika",
      "diş"
    ],
    "category": "Heyvanlar"
  },
  {
    "id": "1034",
    "word": "bahalı fil",
    "forbidden": [
      "xortum",
      "iri",
      "qulaq",
      "Afrika",
      "diş"
    ],
    "category": "Heyvanlar"
  },
  {
    "id": "1035",
    "word": "ucuz fil",
    "forbidden": [
      "xortum",
      "iri",
      "qulaq",
      "Afrika",
      "diş"
    ],
    "category": "Heyvanlar"
  },
  {
    "id": "1036",
    "word": "yumşaq fil",
    "forbidden": [
      "xortum",
      "iri",
      "qulaq",
      "Afrika",
      "diş"
    ],
    "category": "Heyvanlar"
  },
  {
    "id": "1037",
    "word": "sərt fil",
    "forbidden": [
      "xortum",
      "iri",
      "qulaq",
      "Afrika",
      "diş"
    ],
    "category": "Heyvanlar"
  },
  {
    "id": "1038",
    "word": "isti fil",
    "forbidden": [
      "xortum",
      "iri",
      "qulaq",
      "Afrika",
      "diş"
    ],
    "category": "Heyvanlar"
  },
  {
    "id": "1039",
    "word": "soyuq fil",
    "forbidden": [
      "xortum",
      "iri",
      "qulaq",
      "Afrika",
      "diş"
    ],
    "category": "Heyvanlar"
  },
  {
    "id": "1040",
    "word": "ağır fil",
    "forbidden": [
      "xortum",
      "iri",
      "qulaq",
      "Afrika",
      "diş"
    ],
    "category": "Heyvanlar"
  },
  {
    "id": "1041",
    "word": "yüngül fil",
    "forbidden": [
      "xortum",
      "iri",
      "qulaq",
      "Afrika",
      "diş"
    ],
    "category": "Heyvanlar"
  },
  {
    "id": "1042",
    "word": "nəhəng fil",
    "forbidden": [
      "xortum",
      "iri",
      "qulaq",
      "Afrika",
      "diş"
    ],
    "category": "Heyvanlar"
  },
  {
    "id": "1043",
    "word": "mini fil",
    "forbidden": [
      "xortum",
      "iri",
      "qulaq",
      "Afrika",
      "diş"
    ],
    "category": "Heyvanlar"
  },
  {
    "id": "1044",
    "word": "məşhur fil",
    "forbidden": [
      "xortum",
      "iri",
      "qulaq",
      "Afrika",
      "diş"
    ],
    "category": "Heyvanlar"
  },
  {
    "id": "1045",
    "word": "nadir fil",
    "forbidden": [
      "xortum",
      "iri",
      "qulaq",
      "Afrika",
      "diş"
    ],
    "category": "Heyvanlar"
  },
  {
    "id": "1046",
    "word": "təbii fil",
    "forbidden": [
      "xortum",
      "iri",
      "qulaq",
      "Afrika",
      "diş"
    ],
    "category": "Heyvanlar"
  },
  {
    "id": "1047",
    "word": "süni fil",
    "forbidden": [
      "xortum",
      "iri",
      "qulaq",
      "Afrika",
      "diş"
    ],
    "category": "Heyvanlar"
  },
  {
    "id": "1048",
    "word": "şəffaf fil",
    "forbidden": [
      "xortum",
      "iri",
      "qulaq",
      "Afrika",
      "diş"
    ],
    "category": "Heyvanlar"
  },
  {
    "id": "1049",
    "word": "qızılı fil",
    "forbidden": [
      "xortum",
      "iri",
      "qulaq",
      "Afrika",
      "diş"
    ],
    "category": "Heyvanlar"
  },
  {
    "id": "1050",
    "word": "gümüşü fil",
    "forbidden": [
      "xortum",
      "iri",
      "qulaq",
      "Afrika",
      "diş"
    ],
    "category": "Heyvanlar"
  },
  {
    "id": "1051",
    "word": "köhnə zürafə",
    "forbidden": [
      "uzun boyun",
      "xal",
      "Afrika",
      "yarpaq",
      "heyvan"
    ],
    "category": "Heyvanlar"
  },
  {
    "id": "1052",
    "word": "yeni zürafə",
    "forbidden": [
      "uzun boyun",
      "xal",
      "Afrika",
      "yarpaq",
      "heyvan"
    ],
    "category": "Heyvanlar"
  },
  {
    "id": "1053",
    "word": "böyük zürafə",
    "forbidden": [
      "uzun boyun",
      "xal",
      "Afrika",
      "yarpaq",
      "heyvan"
    ],
    "category": "Heyvanlar"
  },
  {
    "id": "1054",
    "word": "kiçik zürafə",
    "forbidden": [
      "uzun boyun",
      "xal",
      "Afrika",
      "yarpaq",
      "heyvan"
    ],
    "category": "Heyvanlar"
  },
  {
    "id": "1055",
    "word": "rəngli zürafə",
    "forbidden": [
      "uzun boyun",
      "xal",
      "Afrika",
      "yarpaq",
      "heyvan"
    ],
    "category": "Heyvanlar"
  },
  {
    "id": "1056",
    "word": "səssiz zürafə",
    "forbidden": [
      "uzun boyun",
      "xal",
      "Afrika",
      "yarpaq",
      "heyvan"
    ],
    "category": "Heyvanlar"
  },
  {
    "id": "1057",
    "word": "sürətli zürafə",
    "forbidden": [
      "uzun boyun",
      "xal",
      "Afrika",
      "yarpaq",
      "heyvan"
    ],
    "category": "Heyvanlar"
  },
  {
    "id": "1058",
    "word": "yavaş zürafə",
    "forbidden": [
      "uzun boyun",
      "xal",
      "Afrika",
      "yarpaq",
      "heyvan"
    ],
    "category": "Heyvanlar"
  },
  {
    "id": "1059",
    "word": "ağıllı zürafə",
    "forbidden": [
      "uzun boyun",
      "xal",
      "Afrika",
      "yarpaq",
      "heyvan"
    ],
    "category": "Heyvanlar"
  },
  {
    "id": "1060",
    "word": "qəribə zürafə",
    "forbidden": [
      "uzun boyun",
      "xal",
      "Afrika",
      "yarpaq",
      "heyvan"
    ],
    "category": "Heyvanlar"
  },
  {
    "id": "1061",
    "word": "gizli zürafə",
    "forbidden": [
      "uzun boyun",
      "xal",
      "Afrika",
      "yarpaq",
      "heyvan"
    ],
    "category": "Heyvanlar"
  },
  {
    "id": "1062",
    "word": "parlaq zürafə",
    "forbidden": [
      "uzun boyun",
      "xal",
      "Afrika",
      "yarpaq",
      "heyvan"
    ],
    "category": "Heyvanlar"
  },
  {
    "id": "1063",
    "word": "qaranlıq zürafə",
    "forbidden": [
      "uzun boyun",
      "xal",
      "Afrika",
      "yarpaq",
      "heyvan"
    ],
    "category": "Heyvanlar"
  },
  {
    "id": "1064",
    "word": "bahalı zürafə",
    "forbidden": [
      "uzun boyun",
      "xal",
      "Afrika",
      "yarpaq",
      "heyvan"
    ],
    "category": "Heyvanlar"
  },
  {
    "id": "1065",
    "word": "ucuz zürafə",
    "forbidden": [
      "uzun boyun",
      "xal",
      "Afrika",
      "yarpaq",
      "heyvan"
    ],
    "category": "Heyvanlar"
  },
  {
    "id": "1066",
    "word": "yumşaq zürafə",
    "forbidden": [
      "uzun boyun",
      "xal",
      "Afrika",
      "yarpaq",
      "heyvan"
    ],
    "category": "Heyvanlar"
  },
  {
    "id": "1067",
    "word": "sərt zürafə",
    "forbidden": [
      "uzun boyun",
      "xal",
      "Afrika",
      "yarpaq",
      "heyvan"
    ],
    "category": "Heyvanlar"
  },
  {
    "id": "1068",
    "word": "isti zürafə",
    "forbidden": [
      "uzun boyun",
      "xal",
      "Afrika",
      "yarpaq",
      "heyvan"
    ],
    "category": "Heyvanlar"
  },
  {
    "id": "1069",
    "word": "soyuq zürafə",
    "forbidden": [
      "uzun boyun",
      "xal",
      "Afrika",
      "yarpaq",
      "heyvan"
    ],
    "category": "Heyvanlar"
  },
  {
    "id": "1070",
    "word": "ağır zürafə",
    "forbidden": [
      "uzun boyun",
      "xal",
      "Afrika",
      "yarpaq",
      "heyvan"
    ],
    "category": "Heyvanlar"
  },
  {
    "id": "1071",
    "word": "yüngül zürafə",
    "forbidden": [
      "uzun boyun",
      "xal",
      "Afrika",
      "yarpaq",
      "heyvan"
    ],
    "category": "Heyvanlar"
  },
  {
    "id": "1072",
    "word": "nəhəng zürafə",
    "forbidden": [
      "uzun boyun",
      "xal",
      "Afrika",
      "yarpaq",
      "heyvan"
    ],
    "category": "Heyvanlar"
  },
  {
    "id": "1073",
    "word": "mini zürafə",
    "forbidden": [
      "uzun boyun",
      "xal",
      "Afrika",
      "yarpaq",
      "heyvan"
    ],
    "category": "Heyvanlar"
  },
  {
    "id": "1074",
    "word": "məşhur zürafə",
    "forbidden": [
      "uzun boyun",
      "xal",
      "Afrika",
      "yarpaq",
      "heyvan"
    ],
    "category": "Heyvanlar"
  },
  {
    "id": "1075",
    "word": "nadir zürafə",
    "forbidden": [
      "uzun boyun",
      "xal",
      "Afrika",
      "yarpaq",
      "heyvan"
    ],
    "category": "Heyvanlar"
  },
  {
    "id": "1076",
    "word": "təbii zürafə",
    "forbidden": [
      "uzun boyun",
      "xal",
      "Afrika",
      "yarpaq",
      "heyvan"
    ],
    "category": "Heyvanlar"
  },
  {
    "id": "1077",
    "word": "süni zürafə",
    "forbidden": [
      "uzun boyun",
      "xal",
      "Afrika",
      "yarpaq",
      "heyvan"
    ],
    "category": "Heyvanlar"
  },
  {
    "id": "1078",
    "word": "şəffaf zürafə",
    "forbidden": [
      "uzun boyun",
      "xal",
      "Afrika",
      "yarpaq",
      "heyvan"
    ],
    "category": "Heyvanlar"
  },
  {
    "id": "1079",
    "word": "qızılı zürafə",
    "forbidden": [
      "uzun boyun",
      "xal",
      "Afrika",
      "yarpaq",
      "heyvan"
    ],
    "category": "Heyvanlar"
  },
  {
    "id": "1080",
    "word": "gümüşü zürafə",
    "forbidden": [
      "uzun boyun",
      "xal",
      "Afrika",
      "yarpaq",
      "heyvan"
    ],
    "category": "Heyvanlar"
  },
  {
    "id": "1081",
    "word": "köhnə delfin",
    "forbidden": [
      "dəniz",
      "üzmək",
      "ağıllı",
      "su",
      "səs"
    ],
    "category": "Heyvanlar"
  },
  {
    "id": "1082",
    "word": "yeni delfin",
    "forbidden": [
      "dəniz",
      "üzmək",
      "ağıllı",
      "su",
      "səs"
    ],
    "category": "Heyvanlar"
  },
  {
    "id": "1083",
    "word": "böyük delfin",
    "forbidden": [
      "dəniz",
      "üzmək",
      "ağıllı",
      "su",
      "səs"
    ],
    "category": "Heyvanlar"
  },
  {
    "id": "1084",
    "word": "kiçik delfin",
    "forbidden": [
      "dəniz",
      "üzmək",
      "ağıllı",
      "su",
      "səs"
    ],
    "category": "Heyvanlar"
  },
  {
    "id": "1085",
    "word": "rəngli delfin",
    "forbidden": [
      "dəniz",
      "üzmək",
      "ağıllı",
      "su",
      "səs"
    ],
    "category": "Heyvanlar"
  },
  {
    "id": "1086",
    "word": "səssiz delfin",
    "forbidden": [
      "dəniz",
      "üzmək",
      "ağıllı",
      "su",
      "səs"
    ],
    "category": "Heyvanlar"
  },
  {
    "id": "1087",
    "word": "sürətli delfin",
    "forbidden": [
      "dəniz",
      "üzmək",
      "ağıllı",
      "su",
      "səs"
    ],
    "category": "Heyvanlar"
  },
  {
    "id": "1088",
    "word": "yavaş delfin",
    "forbidden": [
      "dəniz",
      "üzmək",
      "ağıllı",
      "su",
      "səs"
    ],
    "category": "Heyvanlar"
  },
  {
    "id": "1089",
    "word": "ağıllı delfin",
    "forbidden": [
      "dəniz",
      "üzmək",
      "ağıllı",
      "su",
      "səs"
    ],
    "category": "Heyvanlar"
  },
  {
    "id": "1090",
    "word": "qəribə delfin",
    "forbidden": [
      "dəniz",
      "üzmək",
      "ağıllı",
      "su",
      "səs"
    ],
    "category": "Heyvanlar"
  },
  {
    "id": "1091",
    "word": "gizli delfin",
    "forbidden": [
      "dəniz",
      "üzmək",
      "ağıllı",
      "su",
      "səs"
    ],
    "category": "Heyvanlar"
  },
  {
    "id": "1092",
    "word": "parlaq delfin",
    "forbidden": [
      "dəniz",
      "üzmək",
      "ağıllı",
      "su",
      "səs"
    ],
    "category": "Heyvanlar"
  },
  {
    "id": "1093",
    "word": "qaranlıq delfin",
    "forbidden": [
      "dəniz",
      "üzmək",
      "ağıllı",
      "su",
      "səs"
    ],
    "category": "Heyvanlar"
  },
  {
    "id": "1094",
    "word": "bahalı delfin",
    "forbidden": [
      "dəniz",
      "üzmək",
      "ağıllı",
      "su",
      "səs"
    ],
    "category": "Heyvanlar"
  },
  {
    "id": "1095",
    "word": "ucuz delfin",
    "forbidden": [
      "dəniz",
      "üzmək",
      "ağıllı",
      "su",
      "səs"
    ],
    "category": "Heyvanlar"
  },
  {
    "id": "1096",
    "word": "yumşaq delfin",
    "forbidden": [
      "dəniz",
      "üzmək",
      "ağıllı",
      "su",
      "səs"
    ],
    "category": "Heyvanlar"
  },
  {
    "id": "1097",
    "word": "sərt delfin",
    "forbidden": [
      "dəniz",
      "üzmək",
      "ağıllı",
      "su",
      "səs"
    ],
    "category": "Heyvanlar"
  },
  {
    "id": "1098",
    "word": "isti delfin",
    "forbidden": [
      "dəniz",
      "üzmək",
      "ağıllı",
      "su",
      "səs"
    ],
    "category": "Heyvanlar"
  },
  {
    "id": "1099",
    "word": "soyuq delfin",
    "forbidden": [
      "dəniz",
      "üzmək",
      "ağıllı",
      "su",
      "səs"
    ],
    "category": "Heyvanlar"
  },
  {
    "id": "1100",
    "word": "ağır delfin",
    "forbidden": [
      "dəniz",
      "üzmək",
      "ağıllı",
      "su",
      "səs"
    ],
    "category": "Heyvanlar"
  },
  {
    "id": "1101",
    "word": "yüngül delfin",
    "forbidden": [
      "dəniz",
      "üzmək",
      "ağıllı",
      "su",
      "səs"
    ],
    "category": "Heyvanlar"
  },
  {
    "id": "1102",
    "word": "nəhəng delfin",
    "forbidden": [
      "dəniz",
      "üzmək",
      "ağıllı",
      "su",
      "səs"
    ],
    "category": "Heyvanlar"
  },
  {
    "id": "1103",
    "word": "mini delfin",
    "forbidden": [
      "dəniz",
      "üzmək",
      "ağıllı",
      "su",
      "səs"
    ],
    "category": "Heyvanlar"
  },
  {
    "id": "1104",
    "word": "məşhur delfin",
    "forbidden": [
      "dəniz",
      "üzmək",
      "ağıllı",
      "su",
      "səs"
    ],
    "category": "Heyvanlar"
  },
  {
    "id": "1105",
    "word": "nadir delfin",
    "forbidden": [
      "dəniz",
      "üzmək",
      "ağıllı",
      "su",
      "səs"
    ],
    "category": "Heyvanlar"
  },
  {
    "id": "1106",
    "word": "təbii delfin",
    "forbidden": [
      "dəniz",
      "üzmək",
      "ağıllı",
      "su",
      "səs"
    ],
    "category": "Heyvanlar"
  },
  {
    "id": "1107",
    "word": "süni delfin",
    "forbidden": [
      "dəniz",
      "üzmək",
      "ağıllı",
      "su",
      "səs"
    ],
    "category": "Heyvanlar"
  },
  {
    "id": "1108",
    "word": "şəffaf delfin",
    "forbidden": [
      "dəniz",
      "üzmək",
      "ağıllı",
      "su",
      "səs"
    ],
    "category": "Heyvanlar"
  },
  {
    "id": "1109",
    "word": "qızılı delfin",
    "forbidden": [
      "dəniz",
      "üzmək",
      "ağıllı",
      "su",
      "səs"
    ],
    "category": "Heyvanlar"
  },
  {
    "id": "1110",
    "word": "gümüşü delfin",
    "forbidden": [
      "dəniz",
      "üzmək",
      "ağıllı",
      "su",
      "səs"
    ],
    "category": "Heyvanlar"
  },
  {
    "id": "1111",
    "word": "köhnə qartal",
    "forbidden": [
      "quş",
      "qanad",
      "uçmaq",
      "dimdik",
      "yırtıcı"
    ],
    "category": "Heyvanlar"
  },
  {
    "id": "1112",
    "word": "yeni qartal",
    "forbidden": [
      "quş",
      "qanad",
      "uçmaq",
      "dimdik",
      "yırtıcı"
    ],
    "category": "Heyvanlar"
  },
  {
    "id": "1113",
    "word": "böyük qartal",
    "forbidden": [
      "quş",
      "qanad",
      "uçmaq",
      "dimdik",
      "yırtıcı"
    ],
    "category": "Heyvanlar"
  },
  {
    "id": "1114",
    "word": "kiçik qartal",
    "forbidden": [
      "quş",
      "qanad",
      "uçmaq",
      "dimdik",
      "yırtıcı"
    ],
    "category": "Heyvanlar"
  },
  {
    "id": "1115",
    "word": "rəngli qartal",
    "forbidden": [
      "quş",
      "qanad",
      "uçmaq",
      "dimdik",
      "yırtıcı"
    ],
    "category": "Heyvanlar"
  },
  {
    "id": "1116",
    "word": "səssiz qartal",
    "forbidden": [
      "quş",
      "qanad",
      "uçmaq",
      "dimdik",
      "yırtıcı"
    ],
    "category": "Heyvanlar"
  },
  {
    "id": "1117",
    "word": "sürətli qartal",
    "forbidden": [
      "quş",
      "qanad",
      "uçmaq",
      "dimdik",
      "yırtıcı"
    ],
    "category": "Heyvanlar"
  },
  {
    "id": "1118",
    "word": "yavaş qartal",
    "forbidden": [
      "quş",
      "qanad",
      "uçmaq",
      "dimdik",
      "yırtıcı"
    ],
    "category": "Heyvanlar"
  },
  {
    "id": "1119",
    "word": "ağıllı qartal",
    "forbidden": [
      "quş",
      "qanad",
      "uçmaq",
      "dimdik",
      "yırtıcı"
    ],
    "category": "Heyvanlar"
  },
  {
    "id": "1120",
    "word": "qəribə qartal",
    "forbidden": [
      "quş",
      "qanad",
      "uçmaq",
      "dimdik",
      "yırtıcı"
    ],
    "category": "Heyvanlar"
  },
  {
    "id": "1121",
    "word": "gizli qartal",
    "forbidden": [
      "quş",
      "qanad",
      "uçmaq",
      "dimdik",
      "yırtıcı"
    ],
    "category": "Heyvanlar"
  },
  {
    "id": "1122",
    "word": "parlaq qartal",
    "forbidden": [
      "quş",
      "qanad",
      "uçmaq",
      "dimdik",
      "yırtıcı"
    ],
    "category": "Heyvanlar"
  },
  {
    "id": "1123",
    "word": "qaranlıq qartal",
    "forbidden": [
      "quş",
      "qanad",
      "uçmaq",
      "dimdik",
      "yırtıcı"
    ],
    "category": "Heyvanlar"
  },
  {
    "id": "1124",
    "word": "bahalı qartal",
    "forbidden": [
      "quş",
      "qanad",
      "uçmaq",
      "dimdik",
      "yırtıcı"
    ],
    "category": "Heyvanlar"
  },
  {
    "id": "1125",
    "word": "ucuz qartal",
    "forbidden": [
      "quş",
      "qanad",
      "uçmaq",
      "dimdik",
      "yırtıcı"
    ],
    "category": "Heyvanlar"
  },
  {
    "id": "1126",
    "word": "yumşaq qartal",
    "forbidden": [
      "quş",
      "qanad",
      "uçmaq",
      "dimdik",
      "yırtıcı"
    ],
    "category": "Heyvanlar"
  },
  {
    "id": "1127",
    "word": "sərt qartal",
    "forbidden": [
      "quş",
      "qanad",
      "uçmaq",
      "dimdik",
      "yırtıcı"
    ],
    "category": "Heyvanlar"
  },
  {
    "id": "1128",
    "word": "isti qartal",
    "forbidden": [
      "quş",
      "qanad",
      "uçmaq",
      "dimdik",
      "yırtıcı"
    ],
    "category": "Heyvanlar"
  },
  {
    "id": "1129",
    "word": "soyuq qartal",
    "forbidden": [
      "quş",
      "qanad",
      "uçmaq",
      "dimdik",
      "yırtıcı"
    ],
    "category": "Heyvanlar"
  },
  {
    "id": "1130",
    "word": "ağır qartal",
    "forbidden": [
      "quş",
      "qanad",
      "uçmaq",
      "dimdik",
      "yırtıcı"
    ],
    "category": "Heyvanlar"
  },
  {
    "id": "1131",
    "word": "yüngül qartal",
    "forbidden": [
      "quş",
      "qanad",
      "uçmaq",
      "dimdik",
      "yırtıcı"
    ],
    "category": "Heyvanlar"
  },
  {
    "id": "1132",
    "word": "nəhəng qartal",
    "forbidden": [
      "quş",
      "qanad",
      "uçmaq",
      "dimdik",
      "yırtıcı"
    ],
    "category": "Heyvanlar"
  },
  {
    "id": "1133",
    "word": "mini qartal",
    "forbidden": [
      "quş",
      "qanad",
      "uçmaq",
      "dimdik",
      "yırtıcı"
    ],
    "category": "Heyvanlar"
  },
  {
    "id": "1134",
    "word": "məşhur qartal",
    "forbidden": [
      "quş",
      "qanad",
      "uçmaq",
      "dimdik",
      "yırtıcı"
    ],
    "category": "Heyvanlar"
  },
  {
    "id": "1135",
    "word": "nadir qartal",
    "forbidden": [
      "quş",
      "qanad",
      "uçmaq",
      "dimdik",
      "yırtıcı"
    ],
    "category": "Heyvanlar"
  },
  {
    "id": "1136",
    "word": "təbii qartal",
    "forbidden": [
      "quş",
      "qanad",
      "uçmaq",
      "dimdik",
      "yırtıcı"
    ],
    "category": "Heyvanlar"
  },
  {
    "id": "1137",
    "word": "süni qartal",
    "forbidden": [
      "quş",
      "qanad",
      "uçmaq",
      "dimdik",
      "yırtıcı"
    ],
    "category": "Heyvanlar"
  },
  {
    "id": "1138",
    "word": "şəffaf qartal",
    "forbidden": [
      "quş",
      "qanad",
      "uçmaq",
      "dimdik",
      "yırtıcı"
    ],
    "category": "Heyvanlar"
  },
  {
    "id": "1139",
    "word": "qızılı qartal",
    "forbidden": [
      "quş",
      "qanad",
      "uçmaq",
      "dimdik",
      "yırtıcı"
    ],
    "category": "Heyvanlar"
  },
  {
    "id": "1140",
    "word": "gümüşü qartal",
    "forbidden": [
      "quş",
      "qanad",
      "uçmaq",
      "dimdik",
      "yırtıcı"
    ],
    "category": "Heyvanlar"
  },
  {
    "id": "1141",
    "word": "köhnə ayı",
    "forbidden": [
      "meşə",
      "bal",
      "qış yuxusu",
      "pəncə",
      "iri"
    ],
    "category": "Heyvanlar"
  },
  {
    "id": "1142",
    "word": "yeni ayı",
    "forbidden": [
      "meşə",
      "bal",
      "qış yuxusu",
      "pəncə",
      "iri"
    ],
    "category": "Heyvanlar"
  },
  {
    "id": "1143",
    "word": "böyük ayı",
    "forbidden": [
      "meşə",
      "bal",
      "qış yuxusu",
      "pəncə",
      "iri"
    ],
    "category": "Heyvanlar"
  },
  {
    "id": "1144",
    "word": "kiçik ayı",
    "forbidden": [
      "meşə",
      "bal",
      "qış yuxusu",
      "pəncə",
      "iri"
    ],
    "category": "Heyvanlar"
  },
  {
    "id": "1145",
    "word": "rəngli ayı",
    "forbidden": [
      "meşə",
      "bal",
      "qış yuxusu",
      "pəncə",
      "iri"
    ],
    "category": "Heyvanlar"
  },
  {
    "id": "1146",
    "word": "səssiz ayı",
    "forbidden": [
      "meşə",
      "bal",
      "qış yuxusu",
      "pəncə",
      "iri"
    ],
    "category": "Heyvanlar"
  },
  {
    "id": "1147",
    "word": "sürətli ayı",
    "forbidden": [
      "meşə",
      "bal",
      "qış yuxusu",
      "pəncə",
      "iri"
    ],
    "category": "Heyvanlar"
  },
  {
    "id": "1148",
    "word": "yavaş ayı",
    "forbidden": [
      "meşə",
      "bal",
      "qış yuxusu",
      "pəncə",
      "iri"
    ],
    "category": "Heyvanlar"
  },
  {
    "id": "1149",
    "word": "ağıllı ayı",
    "forbidden": [
      "meşə",
      "bal",
      "qış yuxusu",
      "pəncə",
      "iri"
    ],
    "category": "Heyvanlar"
  },
  {
    "id": "1150",
    "word": "qəribə ayı",
    "forbidden": [
      "meşə",
      "bal",
      "qış yuxusu",
      "pəncə",
      "iri"
    ],
    "category": "Heyvanlar"
  },
  {
    "id": "1151",
    "word": "gizli ayı",
    "forbidden": [
      "meşə",
      "bal",
      "qış yuxusu",
      "pəncə",
      "iri"
    ],
    "category": "Heyvanlar"
  },
  {
    "id": "1152",
    "word": "parlaq ayı",
    "forbidden": [
      "meşə",
      "bal",
      "qış yuxusu",
      "pəncə",
      "iri"
    ],
    "category": "Heyvanlar"
  },
  {
    "id": "1153",
    "word": "qaranlıq ayı",
    "forbidden": [
      "meşə",
      "bal",
      "qış yuxusu",
      "pəncə",
      "iri"
    ],
    "category": "Heyvanlar"
  },
  {
    "id": "1154",
    "word": "bahalı ayı",
    "forbidden": [
      "meşə",
      "bal",
      "qış yuxusu",
      "pəncə",
      "iri"
    ],
    "category": "Heyvanlar"
  },
  {
    "id": "1155",
    "word": "ucuz ayı",
    "forbidden": [
      "meşə",
      "bal",
      "qış yuxusu",
      "pəncə",
      "iri"
    ],
    "category": "Heyvanlar"
  },
  {
    "id": "1156",
    "word": "yumşaq ayı",
    "forbidden": [
      "meşə",
      "bal",
      "qış yuxusu",
      "pəncə",
      "iri"
    ],
    "category": "Heyvanlar"
  },
  {
    "id": "1157",
    "word": "sərt ayı",
    "forbidden": [
      "meşə",
      "bal",
      "qış yuxusu",
      "pəncə",
      "iri"
    ],
    "category": "Heyvanlar"
  },
  {
    "id": "1158",
    "word": "isti ayı",
    "forbidden": [
      "meşə",
      "bal",
      "qış yuxusu",
      "pəncə",
      "iri"
    ],
    "category": "Heyvanlar"
  },
  {
    "id": "1159",
    "word": "soyuq ayı",
    "forbidden": [
      "meşə",
      "bal",
      "qış yuxusu",
      "pəncə",
      "iri"
    ],
    "category": "Heyvanlar"
  },
  {
    "id": "1160",
    "word": "ağır ayı",
    "forbidden": [
      "meşə",
      "bal",
      "qış yuxusu",
      "pəncə",
      "iri"
    ],
    "category": "Heyvanlar"
  },
  {
    "id": "1161",
    "word": "yüngül ayı",
    "forbidden": [
      "meşə",
      "bal",
      "qış yuxusu",
      "pəncə",
      "iri"
    ],
    "category": "Heyvanlar"
  },
  {
    "id": "1162",
    "word": "nəhəng ayı",
    "forbidden": [
      "meşə",
      "bal",
      "qış yuxusu",
      "pəncə",
      "iri"
    ],
    "category": "Heyvanlar"
  },
  {
    "id": "1163",
    "word": "mini ayı",
    "forbidden": [
      "meşə",
      "bal",
      "qış yuxusu",
      "pəncə",
      "iri"
    ],
    "category": "Heyvanlar"
  },
  {
    "id": "1164",
    "word": "məşhur ayı",
    "forbidden": [
      "meşə",
      "bal",
      "qış yuxusu",
      "pəncə",
      "iri"
    ],
    "category": "Heyvanlar"
  },
  {
    "id": "1165",
    "word": "nadir ayı",
    "forbidden": [
      "meşə",
      "bal",
      "qış yuxusu",
      "pəncə",
      "iri"
    ],
    "category": "Heyvanlar"
  },
  {
    "id": "1166",
    "word": "təbii ayı",
    "forbidden": [
      "meşə",
      "bal",
      "qış yuxusu",
      "pəncə",
      "iri"
    ],
    "category": "Heyvanlar"
  },
  {
    "id": "1167",
    "word": "süni ayı",
    "forbidden": [
      "meşə",
      "bal",
      "qış yuxusu",
      "pəncə",
      "iri"
    ],
    "category": "Heyvanlar"
  },
  {
    "id": "1168",
    "word": "şəffaf ayı",
    "forbidden": [
      "meşə",
      "bal",
      "qış yuxusu",
      "pəncə",
      "iri"
    ],
    "category": "Heyvanlar"
  },
  {
    "id": "1169",
    "word": "qızılı ayı",
    "forbidden": [
      "meşə",
      "bal",
      "qış yuxusu",
      "pəncə",
      "iri"
    ],
    "category": "Heyvanlar"
  },
  {
    "id": "1170",
    "word": "gümüşü ayı",
    "forbidden": [
      "meşə",
      "bal",
      "qış yuxusu",
      "pəncə",
      "iri"
    ],
    "category": "Heyvanlar"
  },
  {
    "id": "1171",
    "word": "köhnə dovşan",
    "forbidden": [
      "qulaq",
      "kök",
      "tullanmaq",
      "yuva",
      "ot"
    ],
    "category": "Heyvanlar"
  },
  {
    "id": "1172",
    "word": "yeni dovşan",
    "forbidden": [
      "qulaq",
      "kök",
      "tullanmaq",
      "yuva",
      "ot"
    ],
    "category": "Heyvanlar"
  },
  {
    "id": "1173",
    "word": "böyük dovşan",
    "forbidden": [
      "qulaq",
      "kök",
      "tullanmaq",
      "yuva",
      "ot"
    ],
    "category": "Heyvanlar"
  },
  {
    "id": "1174",
    "word": "kiçik dovşan",
    "forbidden": [
      "qulaq",
      "kök",
      "tullanmaq",
      "yuva",
      "ot"
    ],
    "category": "Heyvanlar"
  },
  {
    "id": "1175",
    "word": "rəngli dovşan",
    "forbidden": [
      "qulaq",
      "kök",
      "tullanmaq",
      "yuva",
      "ot"
    ],
    "category": "Heyvanlar"
  },
  {
    "id": "1176",
    "word": "səssiz dovşan",
    "forbidden": [
      "qulaq",
      "kök",
      "tullanmaq",
      "yuva",
      "ot"
    ],
    "category": "Heyvanlar"
  },
  {
    "id": "1177",
    "word": "sürətli dovşan",
    "forbidden": [
      "qulaq",
      "kök",
      "tullanmaq",
      "yuva",
      "ot"
    ],
    "category": "Heyvanlar"
  },
  {
    "id": "1178",
    "word": "yavaş dovşan",
    "forbidden": [
      "qulaq",
      "kök",
      "tullanmaq",
      "yuva",
      "ot"
    ],
    "category": "Heyvanlar"
  },
  {
    "id": "1179",
    "word": "ağıllı dovşan",
    "forbidden": [
      "qulaq",
      "kök",
      "tullanmaq",
      "yuva",
      "ot"
    ],
    "category": "Heyvanlar"
  },
  {
    "id": "1180",
    "word": "qəribə dovşan",
    "forbidden": [
      "qulaq",
      "kök",
      "tullanmaq",
      "yuva",
      "ot"
    ],
    "category": "Heyvanlar"
  },
  {
    "id": "1181",
    "word": "gizli dovşan",
    "forbidden": [
      "qulaq",
      "kök",
      "tullanmaq",
      "yuva",
      "ot"
    ],
    "category": "Heyvanlar"
  },
  {
    "id": "1182",
    "word": "parlaq dovşan",
    "forbidden": [
      "qulaq",
      "kök",
      "tullanmaq",
      "yuva",
      "ot"
    ],
    "category": "Heyvanlar"
  },
  {
    "id": "1183",
    "word": "qaranlıq dovşan",
    "forbidden": [
      "qulaq",
      "kök",
      "tullanmaq",
      "yuva",
      "ot"
    ],
    "category": "Heyvanlar"
  },
  {
    "id": "1184",
    "word": "bahalı dovşan",
    "forbidden": [
      "qulaq",
      "kök",
      "tullanmaq",
      "yuva",
      "ot"
    ],
    "category": "Heyvanlar"
  },
  {
    "id": "1185",
    "word": "ucuz dovşan",
    "forbidden": [
      "qulaq",
      "kök",
      "tullanmaq",
      "yuva",
      "ot"
    ],
    "category": "Heyvanlar"
  },
  {
    "id": "1186",
    "word": "yumşaq dovşan",
    "forbidden": [
      "qulaq",
      "kök",
      "tullanmaq",
      "yuva",
      "ot"
    ],
    "category": "Heyvanlar"
  },
  {
    "id": "1187",
    "word": "sərt dovşan",
    "forbidden": [
      "qulaq",
      "kök",
      "tullanmaq",
      "yuva",
      "ot"
    ],
    "category": "Heyvanlar"
  },
  {
    "id": "1188",
    "word": "isti dovşan",
    "forbidden": [
      "qulaq",
      "kök",
      "tullanmaq",
      "yuva",
      "ot"
    ],
    "category": "Heyvanlar"
  },
  {
    "id": "1189",
    "word": "soyuq dovşan",
    "forbidden": [
      "qulaq",
      "kök",
      "tullanmaq",
      "yuva",
      "ot"
    ],
    "category": "Heyvanlar"
  },
  {
    "id": "1190",
    "word": "ağır dovşan",
    "forbidden": [
      "qulaq",
      "kök",
      "tullanmaq",
      "yuva",
      "ot"
    ],
    "category": "Heyvanlar"
  },
  {
    "id": "1191",
    "word": "yüngül dovşan",
    "forbidden": [
      "qulaq",
      "kök",
      "tullanmaq",
      "yuva",
      "ot"
    ],
    "category": "Heyvanlar"
  },
  {
    "id": "1192",
    "word": "nəhəng dovşan",
    "forbidden": [
      "qulaq",
      "kök",
      "tullanmaq",
      "yuva",
      "ot"
    ],
    "category": "Heyvanlar"
  },
  {
    "id": "1193",
    "word": "mini dovşan",
    "forbidden": [
      "qulaq",
      "kök",
      "tullanmaq",
      "yuva",
      "ot"
    ],
    "category": "Heyvanlar"
  },
  {
    "id": "1194",
    "word": "məşhur dovşan",
    "forbidden": [
      "qulaq",
      "kök",
      "tullanmaq",
      "yuva",
      "ot"
    ],
    "category": "Heyvanlar"
  },
  {
    "id": "1195",
    "word": "nadir dovşan",
    "forbidden": [
      "qulaq",
      "kök",
      "tullanmaq",
      "yuva",
      "ot"
    ],
    "category": "Heyvanlar"
  },
  {
    "id": "1196",
    "word": "təbii dovşan",
    "forbidden": [
      "qulaq",
      "kök",
      "tullanmaq",
      "yuva",
      "ot"
    ],
    "category": "Heyvanlar"
  },
  {
    "id": "1197",
    "word": "süni dovşan",
    "forbidden": [
      "qulaq",
      "kök",
      "tullanmaq",
      "yuva",
      "ot"
    ],
    "category": "Heyvanlar"
  },
  {
    "id": "1198",
    "word": "şəffaf dovşan",
    "forbidden": [
      "qulaq",
      "kök",
      "tullanmaq",
      "yuva",
      "ot"
    ],
    "category": "Heyvanlar"
  },
  {
    "id": "1199",
    "word": "qızılı dovşan",
    "forbidden": [
      "qulaq",
      "kök",
      "tullanmaq",
      "yuva",
      "ot"
    ],
    "category": "Heyvanlar"
  },
  {
    "id": "1200",
    "word": "gümüşü dovşan",
    "forbidden": [
      "qulaq",
      "kök",
      "tullanmaq",
      "yuva",
      "ot"
    ],
    "category": "Heyvanlar"
  },
  {
    "id": "1201",
    "word": "köhnə həkim",
    "forbidden": [
      "xəstə",
      "müayinə",
      "xəstəxana",
      "dərman",
      "stetoskop"
    ],
    "category": "İnsan və peşələr"
  },
  {
    "id": "1202",
    "word": "yeni həkim",
    "forbidden": [
      "xəstə",
      "müayinə",
      "xəstəxana",
      "dərman",
      "stetoskop"
    ],
    "category": "İnsan və peşələr"
  },
  {
    "id": "1203",
    "word": "böyük həkim",
    "forbidden": [
      "xəstə",
      "müayinə",
      "xəstəxana",
      "dərman",
      "stetoskop"
    ],
    "category": "İnsan və peşələr"
  },
  {
    "id": "1204",
    "word": "kiçik həkim",
    "forbidden": [
      "xəstə",
      "müayinə",
      "xəstəxana",
      "dərman",
      "stetoskop"
    ],
    "category": "İnsan və peşələr"
  },
  {
    "id": "1205",
    "word": "rəngli həkim",
    "forbidden": [
      "xəstə",
      "müayinə",
      "xəstəxana",
      "dərman",
      "stetoskop"
    ],
    "category": "İnsan və peşələr"
  },
  {
    "id": "1206",
    "word": "səssiz həkim",
    "forbidden": [
      "xəstə",
      "müayinə",
      "xəstəxana",
      "dərman",
      "stetoskop"
    ],
    "category": "İnsan və peşələr"
  },
  {
    "id": "1207",
    "word": "sürətli həkim",
    "forbidden": [
      "xəstə",
      "müayinə",
      "xəstəxana",
      "dərman",
      "stetoskop"
    ],
    "category": "İnsan və peşələr"
  },
  {
    "id": "1208",
    "word": "yavaş həkim",
    "forbidden": [
      "xəstə",
      "müayinə",
      "xəstəxana",
      "dərman",
      "stetoskop"
    ],
    "category": "İnsan və peşələr"
  },
  {
    "id": "1209",
    "word": "ağıllı həkim",
    "forbidden": [
      "xəstə",
      "müayinə",
      "xəstəxana",
      "dərman",
      "stetoskop"
    ],
    "category": "İnsan və peşələr"
  },
  {
    "id": "1210",
    "word": "qəribə həkim",
    "forbidden": [
      "xəstə",
      "müayinə",
      "xəstəxana",
      "dərman",
      "stetoskop"
    ],
    "category": "İnsan və peşələr"
  },
  {
    "id": "1211",
    "word": "gizli həkim",
    "forbidden": [
      "xəstə",
      "müayinə",
      "xəstəxana",
      "dərman",
      "stetoskop"
    ],
    "category": "İnsan və peşələr"
  },
  {
    "id": "1212",
    "word": "parlaq həkim",
    "forbidden": [
      "xəstə",
      "müayinə",
      "xəstəxana",
      "dərman",
      "stetoskop"
    ],
    "category": "İnsan və peşələr"
  },
  {
    "id": "1213",
    "word": "qaranlıq həkim",
    "forbidden": [
      "xəstə",
      "müayinə",
      "xəstəxana",
      "dərman",
      "stetoskop"
    ],
    "category": "İnsan və peşələr"
  },
  {
    "id": "1214",
    "word": "bahalı həkim",
    "forbidden": [
      "xəstə",
      "müayinə",
      "xəstəxana",
      "dərman",
      "stetoskop"
    ],
    "category": "İnsan və peşələr"
  },
  {
    "id": "1215",
    "word": "ucuz həkim",
    "forbidden": [
      "xəstə",
      "müayinə",
      "xəstəxana",
      "dərman",
      "stetoskop"
    ],
    "category": "İnsan və peşələr"
  },
  {
    "id": "1216",
    "word": "yumşaq həkim",
    "forbidden": [
      "xəstə",
      "müayinə",
      "xəstəxana",
      "dərman",
      "stetoskop"
    ],
    "category": "İnsan və peşələr"
  },
  {
    "id": "1217",
    "word": "sərt həkim",
    "forbidden": [
      "xəstə",
      "müayinə",
      "xəstəxana",
      "dərman",
      "stetoskop"
    ],
    "category": "İnsan və peşələr"
  },
  {
    "id": "1218",
    "word": "isti həkim",
    "forbidden": [
      "xəstə",
      "müayinə",
      "xəstəxana",
      "dərman",
      "stetoskop"
    ],
    "category": "İnsan və peşələr"
  },
  {
    "id": "1219",
    "word": "soyuq həkim",
    "forbidden": [
      "xəstə",
      "müayinə",
      "xəstəxana",
      "dərman",
      "stetoskop"
    ],
    "category": "İnsan və peşələr"
  },
  {
    "id": "1220",
    "word": "ağır həkim",
    "forbidden": [
      "xəstə",
      "müayinə",
      "xəstəxana",
      "dərman",
      "stetoskop"
    ],
    "category": "İnsan və peşələr"
  },
  {
    "id": "1221",
    "word": "yüngül həkim",
    "forbidden": [
      "xəstə",
      "müayinə",
      "xəstəxana",
      "dərman",
      "stetoskop"
    ],
    "category": "İnsan və peşələr"
  },
  {
    "id": "1222",
    "word": "nəhəng həkim",
    "forbidden": [
      "xəstə",
      "müayinə",
      "xəstəxana",
      "dərman",
      "stetoskop"
    ],
    "category": "İnsan və peşələr"
  },
  {
    "id": "1223",
    "word": "mini həkim",
    "forbidden": [
      "xəstə",
      "müayinə",
      "xəstəxana",
      "dərman",
      "stetoskop"
    ],
    "category": "İnsan və peşələr"
  },
  {
    "id": "1224",
    "word": "məşhur həkim",
    "forbidden": [
      "xəstə",
      "müayinə",
      "xəstəxana",
      "dərman",
      "stetoskop"
    ],
    "category": "İnsan və peşələr"
  },
  {
    "id": "1225",
    "word": "nadir həkim",
    "forbidden": [
      "xəstə",
      "müayinə",
      "xəstəxana",
      "dərman",
      "stetoskop"
    ],
    "category": "İnsan və peşələr"
  },
  {
    "id": "1226",
    "word": "təbii həkim",
    "forbidden": [
      "xəstə",
      "müayinə",
      "xəstəxana",
      "dərman",
      "stetoskop"
    ],
    "category": "İnsan və peşələr"
  },
  {
    "id": "1227",
    "word": "süni həkim",
    "forbidden": [
      "xəstə",
      "müayinə",
      "xəstəxana",
      "dərman",
      "stetoskop"
    ],
    "category": "İnsan və peşələr"
  },
  {
    "id": "1228",
    "word": "şəffaf həkim",
    "forbidden": [
      "xəstə",
      "müayinə",
      "xəstəxana",
      "dərman",
      "stetoskop"
    ],
    "category": "İnsan və peşələr"
  },
  {
    "id": "1229",
    "word": "qızılı həkim",
    "forbidden": [
      "xəstə",
      "müayinə",
      "xəstəxana",
      "dərman",
      "stetoskop"
    ],
    "category": "İnsan və peşələr"
  },
  {
    "id": "1230",
    "word": "gümüşü həkim",
    "forbidden": [
      "xəstə",
      "müayinə",
      "xəstəxana",
      "dərman",
      "stetoskop"
    ],
    "category": "İnsan və peşələr"
  },
  {
    "id": "1231",
    "word": "köhnə müəllim",
    "forbidden": [
      "şagird",
      "məktəb",
      "dərs",
      "lövhə",
      "qiymət"
    ],
    "category": "İnsan və peşələr"
  },
  {
    "id": "1232",
    "word": "yeni müəllim",
    "forbidden": [
      "şagird",
      "məktəb",
      "dərs",
      "lövhə",
      "qiymət"
    ],
    "category": "İnsan və peşələr"
  },
  {
    "id": "1233",
    "word": "böyük müəllim",
    "forbidden": [
      "şagird",
      "məktəb",
      "dərs",
      "lövhə",
      "qiymət"
    ],
    "category": "İnsan və peşələr"
  },
  {
    "id": "1234",
    "word": "kiçik müəllim",
    "forbidden": [
      "şagird",
      "məktəb",
      "dərs",
      "lövhə",
      "qiymət"
    ],
    "category": "İnsan və peşələr"
  },
  {
    "id": "1235",
    "word": "rəngli müəllim",
    "forbidden": [
      "şagird",
      "məktəb",
      "dərs",
      "lövhə",
      "qiymət"
    ],
    "category": "İnsan və peşələr"
  },
  {
    "id": "1236",
    "word": "səssiz müəllim",
    "forbidden": [
      "şagird",
      "məktəb",
      "dərs",
      "lövhə",
      "qiymət"
    ],
    "category": "İnsan və peşələr"
  },
  {
    "id": "1237",
    "word": "sürətli müəllim",
    "forbidden": [
      "şagird",
      "məktəb",
      "dərs",
      "lövhə",
      "qiymət"
    ],
    "category": "İnsan və peşələr"
  },
  {
    "id": "1238",
    "word": "yavaş müəllim",
    "forbidden": [
      "şagird",
      "məktəb",
      "dərs",
      "lövhə",
      "qiymət"
    ],
    "category": "İnsan və peşələr"
  },
  {
    "id": "1239",
    "word": "ağıllı müəllim",
    "forbidden": [
      "şagird",
      "məktəb",
      "dərs",
      "lövhə",
      "qiymət"
    ],
    "category": "İnsan və peşələr"
  },
  {
    "id": "1240",
    "word": "qəribə müəllim",
    "forbidden": [
      "şagird",
      "məktəb",
      "dərs",
      "lövhə",
      "qiymət"
    ],
    "category": "İnsan və peşələr"
  },
  {
    "id": "1241",
    "word": "gizli müəllim",
    "forbidden": [
      "şagird",
      "məktəb",
      "dərs",
      "lövhə",
      "qiymət"
    ],
    "category": "İnsan və peşələr"
  },
  {
    "id": "1242",
    "word": "parlaq müəllim",
    "forbidden": [
      "şagird",
      "məktəb",
      "dərs",
      "lövhə",
      "qiymət"
    ],
    "category": "İnsan və peşələr"
  },
  {
    "id": "1243",
    "word": "qaranlıq müəllim",
    "forbidden": [
      "şagird",
      "məktəb",
      "dərs",
      "lövhə",
      "qiymət"
    ],
    "category": "İnsan və peşələr"
  },
  {
    "id": "1244",
    "word": "bahalı müəllim",
    "forbidden": [
      "şagird",
      "məktəb",
      "dərs",
      "lövhə",
      "qiymət"
    ],
    "category": "İnsan və peşələr"
  },
  {
    "id": "1245",
    "word": "ucuz müəllim",
    "forbidden": [
      "şagird",
      "məktəb",
      "dərs",
      "lövhə",
      "qiymət"
    ],
    "category": "İnsan və peşələr"
  },
  {
    "id": "1246",
    "word": "yumşaq müəllim",
    "forbidden": [
      "şagird",
      "məktəb",
      "dərs",
      "lövhə",
      "qiymət"
    ],
    "category": "İnsan və peşələr"
  },
  {
    "id": "1247",
    "word": "sərt müəllim",
    "forbidden": [
      "şagird",
      "məktəb",
      "dərs",
      "lövhə",
      "qiymət"
    ],
    "category": "İnsan və peşələr"
  },
  {
    "id": "1248",
    "word": "isti müəllim",
    "forbidden": [
      "şagird",
      "məktəb",
      "dərs",
      "lövhə",
      "qiymət"
    ],
    "category": "İnsan və peşələr"
  },
  {
    "id": "1249",
    "word": "soyuq müəllim",
    "forbidden": [
      "şagird",
      "məktəb",
      "dərs",
      "lövhə",
      "qiymət"
    ],
    "category": "İnsan və peşələr"
  },
  {
    "id": "1250",
    "word": "ağır müəllim",
    "forbidden": [
      "şagird",
      "məktəb",
      "dərs",
      "lövhə",
      "qiymət"
    ],
    "category": "İnsan və peşələr"
  },
  {
    "id": "1251",
    "word": "yüngül müəllim",
    "forbidden": [
      "şagird",
      "məktəb",
      "dərs",
      "lövhə",
      "qiymət"
    ],
    "category": "İnsan və peşələr"
  },
  {
    "id": "1252",
    "word": "nəhəng müəllim",
    "forbidden": [
      "şagird",
      "məktəb",
      "dərs",
      "lövhə",
      "qiymət"
    ],
    "category": "İnsan və peşələr"
  },
  {
    "id": "1253",
    "word": "mini müəllim",
    "forbidden": [
      "şagird",
      "məktəb",
      "dərs",
      "lövhə",
      "qiymət"
    ],
    "category": "İnsan və peşələr"
  },
  {
    "id": "1254",
    "word": "məşhur müəllim",
    "forbidden": [
      "şagird",
      "məktəb",
      "dərs",
      "lövhə",
      "qiymət"
    ],
    "category": "İnsan və peşələr"
  },
  {
    "id": "1255",
    "word": "nadir müəllim",
    "forbidden": [
      "şagird",
      "məktəb",
      "dərs",
      "lövhə",
      "qiymət"
    ],
    "category": "İnsan və peşələr"
  },
  {
    "id": "1256",
    "word": "təbii müəllim",
    "forbidden": [
      "şagird",
      "məktəb",
      "dərs",
      "lövhə",
      "qiymət"
    ],
    "category": "İnsan və peşələr"
  },
  {
    "id": "1257",
    "word": "süni müəllim",
    "forbidden": [
      "şagird",
      "məktəb",
      "dərs",
      "lövhə",
      "qiymət"
    ],
    "category": "İnsan və peşələr"
  },
  {
    "id": "1258",
    "word": "şəffaf müəllim",
    "forbidden": [
      "şagird",
      "məktəb",
      "dərs",
      "lövhə",
      "qiymət"
    ],
    "category": "İnsan və peşələr"
  },
  {
    "id": "1259",
    "word": "qızılı müəllim",
    "forbidden": [
      "şagird",
      "məktəb",
      "dərs",
      "lövhə",
      "qiymət"
    ],
    "category": "İnsan və peşələr"
  },
  {
    "id": "1260",
    "word": "gümüşü müəllim",
    "forbidden": [
      "şagird",
      "məktəb",
      "dərs",
      "lövhə",
      "qiymət"
    ],
    "category": "İnsan və peşələr"
  },
  {
    "id": "1261",
    "word": "köhnə aşpaz",
    "forbidden": [
      "mətbəx",
      "yemək",
      "resept",
      "bıçaq",
      "restoran"
    ],
    "category": "İnsan və peşələr"
  },
  {
    "id": "1262",
    "word": "yeni aşpaz",
    "forbidden": [
      "mətbəx",
      "yemək",
      "resept",
      "bıçaq",
      "restoran"
    ],
    "category": "İnsan və peşələr"
  },
  {
    "id": "1263",
    "word": "böyük aşpaz",
    "forbidden": [
      "mətbəx",
      "yemək",
      "resept",
      "bıçaq",
      "restoran"
    ],
    "category": "İnsan və peşələr"
  },
  {
    "id": "1264",
    "word": "kiçik aşpaz",
    "forbidden": [
      "mətbəx",
      "yemək",
      "resept",
      "bıçaq",
      "restoran"
    ],
    "category": "İnsan və peşələr"
  },
  {
    "id": "1265",
    "word": "rəngli aşpaz",
    "forbidden": [
      "mətbəx",
      "yemək",
      "resept",
      "bıçaq",
      "restoran"
    ],
    "category": "İnsan və peşələr"
  },
  {
    "id": "1266",
    "word": "səssiz aşpaz",
    "forbidden": [
      "mətbəx",
      "yemək",
      "resept",
      "bıçaq",
      "restoran"
    ],
    "category": "İnsan və peşələr"
  },
  {
    "id": "1267",
    "word": "sürətli aşpaz",
    "forbidden": [
      "mətbəx",
      "yemək",
      "resept",
      "bıçaq",
      "restoran"
    ],
    "category": "İnsan və peşələr"
  },
  {
    "id": "1268",
    "word": "yavaş aşpaz",
    "forbidden": [
      "mətbəx",
      "yemək",
      "resept",
      "bıçaq",
      "restoran"
    ],
    "category": "İnsan və peşələr"
  },
  {
    "id": "1269",
    "word": "ağıllı aşpaz",
    "forbidden": [
      "mətbəx",
      "yemək",
      "resept",
      "bıçaq",
      "restoran"
    ],
    "category": "İnsan və peşələr"
  },
  {
    "id": "1270",
    "word": "qəribə aşpaz",
    "forbidden": [
      "mətbəx",
      "yemək",
      "resept",
      "bıçaq",
      "restoran"
    ],
    "category": "İnsan və peşələr"
  },
  {
    "id": "1271",
    "word": "gizli aşpaz",
    "forbidden": [
      "mətbəx",
      "yemək",
      "resept",
      "bıçaq",
      "restoran"
    ],
    "category": "İnsan və peşələr"
  },
  {
    "id": "1272",
    "word": "parlaq aşpaz",
    "forbidden": [
      "mətbəx",
      "yemək",
      "resept",
      "bıçaq",
      "restoran"
    ],
    "category": "İnsan və peşələr"
  },
  {
    "id": "1273",
    "word": "qaranlıq aşpaz",
    "forbidden": [
      "mətbəx",
      "yemək",
      "resept",
      "bıçaq",
      "restoran"
    ],
    "category": "İnsan və peşələr"
  },
  {
    "id": "1274",
    "word": "bahalı aşpaz",
    "forbidden": [
      "mətbəx",
      "yemək",
      "resept",
      "bıçaq",
      "restoran"
    ],
    "category": "İnsan və peşələr"
  },
  {
    "id": "1275",
    "word": "ucuz aşpaz",
    "forbidden": [
      "mətbəx",
      "yemək",
      "resept",
      "bıçaq",
      "restoran"
    ],
    "category": "İnsan və peşələr"
  },
  {
    "id": "1276",
    "word": "yumşaq aşpaz",
    "forbidden": [
      "mətbəx",
      "yemək",
      "resept",
      "bıçaq",
      "restoran"
    ],
    "category": "İnsan və peşələr"
  },
  {
    "id": "1277",
    "word": "sərt aşpaz",
    "forbidden": [
      "mətbəx",
      "yemək",
      "resept",
      "bıçaq",
      "restoran"
    ],
    "category": "İnsan və peşələr"
  },
  {
    "id": "1278",
    "word": "isti aşpaz",
    "forbidden": [
      "mətbəx",
      "yemək",
      "resept",
      "bıçaq",
      "restoran"
    ],
    "category": "İnsan və peşələr"
  },
  {
    "id": "1279",
    "word": "soyuq aşpaz",
    "forbidden": [
      "mətbəx",
      "yemək",
      "resept",
      "bıçaq",
      "restoran"
    ],
    "category": "İnsan və peşələr"
  },
  {
    "id": "1280",
    "word": "ağır aşpaz",
    "forbidden": [
      "mətbəx",
      "yemək",
      "resept",
      "bıçaq",
      "restoran"
    ],
    "category": "İnsan və peşələr"
  },
  {
    "id": "1281",
    "word": "yüngül aşpaz",
    "forbidden": [
      "mətbəx",
      "yemək",
      "resept",
      "bıçaq",
      "restoran"
    ],
    "category": "İnsan və peşələr"
  },
  {
    "id": "1282",
    "word": "nəhəng aşpaz",
    "forbidden": [
      "mətbəx",
      "yemək",
      "resept",
      "bıçaq",
      "restoran"
    ],
    "category": "İnsan və peşələr"
  },
  {
    "id": "1283",
    "word": "mini aşpaz",
    "forbidden": [
      "mətbəx",
      "yemək",
      "resept",
      "bıçaq",
      "restoran"
    ],
    "category": "İnsan və peşələr"
  },
  {
    "id": "1284",
    "word": "məşhur aşpaz",
    "forbidden": [
      "mətbəx",
      "yemək",
      "resept",
      "bıçaq",
      "restoran"
    ],
    "category": "İnsan və peşələr"
  },
  {
    "id": "1285",
    "word": "nadir aşpaz",
    "forbidden": [
      "mətbəx",
      "yemək",
      "resept",
      "bıçaq",
      "restoran"
    ],
    "category": "İnsan və peşələr"
  },
  {
    "id": "1286",
    "word": "təbii aşpaz",
    "forbidden": [
      "mətbəx",
      "yemək",
      "resept",
      "bıçaq",
      "restoran"
    ],
    "category": "İnsan və peşələr"
  },
  {
    "id": "1287",
    "word": "süni aşpaz",
    "forbidden": [
      "mətbəx",
      "yemək",
      "resept",
      "bıçaq",
      "restoran"
    ],
    "category": "İnsan və peşələr"
  },
  {
    "id": "1288",
    "word": "şəffaf aşpaz",
    "forbidden": [
      "mətbəx",
      "yemək",
      "resept",
      "bıçaq",
      "restoran"
    ],
    "category": "İnsan və peşələr"
  },
  {
    "id": "1289",
    "word": "qızılı aşpaz",
    "forbidden": [
      "mətbəx",
      "yemək",
      "resept",
      "bıçaq",
      "restoran"
    ],
    "category": "İnsan və peşələr"
  },
  {
    "id": "1290",
    "word": "gümüşü aşpaz",
    "forbidden": [
      "mətbəx",
      "yemək",
      "resept",
      "bıçaq",
      "restoran"
    ],
    "category": "İnsan və peşələr"
  },
  {
    "id": "1291",
    "word": "köhnə pilot",
    "forbidden": [
      "təyyarə",
      "uçuş",
      "kokpit",
      "hava limanı",
      "kapitan"
    ],
    "category": "İnsan və peşələr"
  },
  {
    "id": "1292",
    "word": "yeni pilot",
    "forbidden": [
      "təyyarə",
      "uçuş",
      "kokpit",
      "hava limanı",
      "kapitan"
    ],
    "category": "İnsan və peşələr"
  },
  {
    "id": "1293",
    "word": "böyük pilot",
    "forbidden": [
      "təyyarə",
      "uçuş",
      "kokpit",
      "hava limanı",
      "kapitan"
    ],
    "category": "İnsan və peşələr"
  },
  {
    "id": "1294",
    "word": "kiçik pilot",
    "forbidden": [
      "təyyarə",
      "uçuş",
      "kokpit",
      "hava limanı",
      "kapitan"
    ],
    "category": "İnsan və peşələr"
  },
  {
    "id": "1295",
    "word": "rəngli pilot",
    "forbidden": [
      "təyyarə",
      "uçuş",
      "kokpit",
      "hava limanı",
      "kapitan"
    ],
    "category": "İnsan və peşələr"
  },
  {
    "id": "1296",
    "word": "səssiz pilot",
    "forbidden": [
      "təyyarə",
      "uçuş",
      "kokpit",
      "hava limanı",
      "kapitan"
    ],
    "category": "İnsan və peşələr"
  },
  {
    "id": "1297",
    "word": "sürətli pilot",
    "forbidden": [
      "təyyarə",
      "uçuş",
      "kokpit",
      "hava limanı",
      "kapitan"
    ],
    "category": "İnsan və peşələr"
  },
  {
    "id": "1298",
    "word": "yavaş pilot",
    "forbidden": [
      "təyyarə",
      "uçuş",
      "kokpit",
      "hava limanı",
      "kapitan"
    ],
    "category": "İnsan və peşələr"
  },
  {
    "id": "1299",
    "word": "ağıllı pilot",
    "forbidden": [
      "təyyarə",
      "uçuş",
      "kokpit",
      "hava limanı",
      "kapitan"
    ],
    "category": "İnsan və peşələr"
  },
  {
    "id": "1300",
    "word": "qəribə pilot",
    "forbidden": [
      "təyyarə",
      "uçuş",
      "kokpit",
      "hava limanı",
      "kapitan"
    ],
    "category": "İnsan və peşələr"
  },
  {
    "id": "1301",
    "word": "gizli pilot",
    "forbidden": [
      "təyyarə",
      "uçuş",
      "kokpit",
      "hava limanı",
      "kapitan"
    ],
    "category": "İnsan və peşələr"
  },
  {
    "id": "1302",
    "word": "parlaq pilot",
    "forbidden": [
      "təyyarə",
      "uçuş",
      "kokpit",
      "hava limanı",
      "kapitan"
    ],
    "category": "İnsan və peşələr"
  },
  {
    "id": "1303",
    "word": "qaranlıq pilot",
    "forbidden": [
      "təyyarə",
      "uçuş",
      "kokpit",
      "hava limanı",
      "kapitan"
    ],
    "category": "İnsan və peşələr"
  },
  {
    "id": "1304",
    "word": "bahalı pilot",
    "forbidden": [
      "təyyarə",
      "uçuş",
      "kokpit",
      "hava limanı",
      "kapitan"
    ],
    "category": "İnsan və peşələr"
  },
  {
    "id": "1305",
    "word": "ucuz pilot",
    "forbidden": [
      "təyyarə",
      "uçuş",
      "kokpit",
      "hava limanı",
      "kapitan"
    ],
    "category": "İnsan və peşələr"
  },
  {
    "id": "1306",
    "word": "yumşaq pilot",
    "forbidden": [
      "təyyarə",
      "uçuş",
      "kokpit",
      "hava limanı",
      "kapitan"
    ],
    "category": "İnsan və peşələr"
  },
  {
    "id": "1307",
    "word": "sərt pilot",
    "forbidden": [
      "təyyarə",
      "uçuş",
      "kokpit",
      "hava limanı",
      "kapitan"
    ],
    "category": "İnsan və peşələr"
  },
  {
    "id": "1308",
    "word": "isti pilot",
    "forbidden": [
      "təyyarə",
      "uçuş",
      "kokpit",
      "hava limanı",
      "kapitan"
    ],
    "category": "İnsan və peşələr"
  },
  {
    "id": "1309",
    "word": "soyuq pilot",
    "forbidden": [
      "təyyarə",
      "uçuş",
      "kokpit",
      "hava limanı",
      "kapitan"
    ],
    "category": "İnsan və peşələr"
  },
  {
    "id": "1310",
    "word": "ağır pilot",
    "forbidden": [
      "təyyarə",
      "uçuş",
      "kokpit",
      "hava limanı",
      "kapitan"
    ],
    "category": "İnsan və peşələr"
  },
  {
    "id": "1311",
    "word": "yüngül pilot",
    "forbidden": [
      "təyyarə",
      "uçuş",
      "kokpit",
      "hava limanı",
      "kapitan"
    ],
    "category": "İnsan və peşələr"
  },
  {
    "id": "1312",
    "word": "nəhəng pilot",
    "forbidden": [
      "təyyarə",
      "uçuş",
      "kokpit",
      "hava limanı",
      "kapitan"
    ],
    "category": "İnsan və peşələr"
  },
  {
    "id": "1313",
    "word": "mini pilot",
    "forbidden": [
      "təyyarə",
      "uçuş",
      "kokpit",
      "hava limanı",
      "kapitan"
    ],
    "category": "İnsan və peşələr"
  },
  {
    "id": "1314",
    "word": "məşhur pilot",
    "forbidden": [
      "təyyarə",
      "uçuş",
      "kokpit",
      "hava limanı",
      "kapitan"
    ],
    "category": "İnsan və peşələr"
  },
  {
    "id": "1315",
    "word": "nadir pilot",
    "forbidden": [
      "təyyarə",
      "uçuş",
      "kokpit",
      "hava limanı",
      "kapitan"
    ],
    "category": "İnsan və peşələr"
  },
  {
    "id": "1316",
    "word": "təbii pilot",
    "forbidden": [
      "təyyarə",
      "uçuş",
      "kokpit",
      "hava limanı",
      "kapitan"
    ],
    "category": "İnsan və peşələr"
  },
  {
    "id": "1317",
    "word": "süni pilot",
    "forbidden": [
      "təyyarə",
      "uçuş",
      "kokpit",
      "hava limanı",
      "kapitan"
    ],
    "category": "İnsan və peşələr"
  },
  {
    "id": "1318",
    "word": "şəffaf pilot",
    "forbidden": [
      "təyyarə",
      "uçuş",
      "kokpit",
      "hava limanı",
      "kapitan"
    ],
    "category": "İnsan və peşələr"
  },
  {
    "id": "1319",
    "word": "qızılı pilot",
    "forbidden": [
      "təyyarə",
      "uçuş",
      "kokpit",
      "hava limanı",
      "kapitan"
    ],
    "category": "İnsan və peşələr"
  },
  {
    "id": "1320",
    "word": "gümüşü pilot",
    "forbidden": [
      "təyyarə",
      "uçuş",
      "kokpit",
      "hava limanı",
      "kapitan"
    ],
    "category": "İnsan və peşələr"
  },
  {
    "id": "1321",
    "word": "köhnə polis",
    "forbidden": [
      "qanun",
      "forma",
      "cinayət",
      "asayiş",
      "patrul"
    ],
    "category": "İnsan və peşələr"
  },
  {
    "id": "1322",
    "word": "yeni polis",
    "forbidden": [
      "qanun",
      "forma",
      "cinayət",
      "asayiş",
      "patrul"
    ],
    "category": "İnsan və peşələr"
  },
  {
    "id": "1323",
    "word": "böyük polis",
    "forbidden": [
      "qanun",
      "forma",
      "cinayət",
      "asayiş",
      "patrul"
    ],
    "category": "İnsan və peşələr"
  },
  {
    "id": "1324",
    "word": "kiçik polis",
    "forbidden": [
      "qanun",
      "forma",
      "cinayət",
      "asayiş",
      "patrul"
    ],
    "category": "İnsan və peşələr"
  },
  {
    "id": "1325",
    "word": "rəngli polis",
    "forbidden": [
      "qanun",
      "forma",
      "cinayət",
      "asayiş",
      "patrul"
    ],
    "category": "İnsan və peşələr"
  },
  {
    "id": "1326",
    "word": "səssiz polis",
    "forbidden": [
      "qanun",
      "forma",
      "cinayət",
      "asayiş",
      "patrul"
    ],
    "category": "İnsan və peşələr"
  },
  {
    "id": "1327",
    "word": "sürətli polis",
    "forbidden": [
      "qanun",
      "forma",
      "cinayət",
      "asayiş",
      "patrul"
    ],
    "category": "İnsan və peşələr"
  },
  {
    "id": "1328",
    "word": "yavaş polis",
    "forbidden": [
      "qanun",
      "forma",
      "cinayət",
      "asayiş",
      "patrul"
    ],
    "category": "İnsan və peşələr"
  },
  {
    "id": "1329",
    "word": "ağıllı polis",
    "forbidden": [
      "qanun",
      "forma",
      "cinayət",
      "asayiş",
      "patrul"
    ],
    "category": "İnsan və peşələr"
  },
  {
    "id": "1330",
    "word": "qəribə polis",
    "forbidden": [
      "qanun",
      "forma",
      "cinayət",
      "asayiş",
      "patrul"
    ],
    "category": "İnsan və peşələr"
  },
  {
    "id": "1331",
    "word": "gizli polis",
    "forbidden": [
      "qanun",
      "forma",
      "cinayət",
      "asayiş",
      "patrul"
    ],
    "category": "İnsan və peşələr"
  },
  {
    "id": "1332",
    "word": "parlaq polis",
    "forbidden": [
      "qanun",
      "forma",
      "cinayət",
      "asayiş",
      "patrul"
    ],
    "category": "İnsan və peşələr"
  },
  {
    "id": "1333",
    "word": "qaranlıq polis",
    "forbidden": [
      "qanun",
      "forma",
      "cinayət",
      "asayiş",
      "patrul"
    ],
    "category": "İnsan və peşələr"
  },
  {
    "id": "1334",
    "word": "bahalı polis",
    "forbidden": [
      "qanun",
      "forma",
      "cinayət",
      "asayiş",
      "patrul"
    ],
    "category": "İnsan və peşələr"
  },
  {
    "id": "1335",
    "word": "ucuz polis",
    "forbidden": [
      "qanun",
      "forma",
      "cinayət",
      "asayiş",
      "patrul"
    ],
    "category": "İnsan və peşələr"
  },
  {
    "id": "1336",
    "word": "yumşaq polis",
    "forbidden": [
      "qanun",
      "forma",
      "cinayət",
      "asayiş",
      "patrul"
    ],
    "category": "İnsan və peşələr"
  },
  {
    "id": "1337",
    "word": "sərt polis",
    "forbidden": [
      "qanun",
      "forma",
      "cinayət",
      "asayiş",
      "patrul"
    ],
    "category": "İnsan və peşələr"
  },
  {
    "id": "1338",
    "word": "isti polis",
    "forbidden": [
      "qanun",
      "forma",
      "cinayət",
      "asayiş",
      "patrul"
    ],
    "category": "İnsan və peşələr"
  },
  {
    "id": "1339",
    "word": "soyuq polis",
    "forbidden": [
      "qanun",
      "forma",
      "cinayət",
      "asayiş",
      "patrul"
    ],
    "category": "İnsan və peşələr"
  },
  {
    "id": "1340",
    "word": "ağır polis",
    "forbidden": [
      "qanun",
      "forma",
      "cinayət",
      "asayiş",
      "patrul"
    ],
    "category": "İnsan və peşələr"
  },
  {
    "id": "1341",
    "word": "yüngül polis",
    "forbidden": [
      "qanun",
      "forma",
      "cinayət",
      "asayiş",
      "patrul"
    ],
    "category": "İnsan və peşələr"
  },
  {
    "id": "1342",
    "word": "nəhəng polis",
    "forbidden": [
      "qanun",
      "forma",
      "cinayət",
      "asayiş",
      "patrul"
    ],
    "category": "İnsan və peşələr"
  },
  {
    "id": "1343",
    "word": "mini polis",
    "forbidden": [
      "qanun",
      "forma",
      "cinayət",
      "asayiş",
      "patrul"
    ],
    "category": "İnsan və peşələr"
  },
  {
    "id": "1344",
    "word": "məşhur polis",
    "forbidden": [
      "qanun",
      "forma",
      "cinayət",
      "asayiş",
      "patrul"
    ],
    "category": "İnsan və peşələr"
  },
  {
    "id": "1345",
    "word": "nadir polis",
    "forbidden": [
      "qanun",
      "forma",
      "cinayət",
      "asayiş",
      "patrul"
    ],
    "category": "İnsan və peşələr"
  },
  {
    "id": "1346",
    "word": "təbii polis",
    "forbidden": [
      "qanun",
      "forma",
      "cinayət",
      "asayiş",
      "patrul"
    ],
    "category": "İnsan və peşələr"
  },
  {
    "id": "1347",
    "word": "süni polis",
    "forbidden": [
      "qanun",
      "forma",
      "cinayət",
      "asayiş",
      "patrul"
    ],
    "category": "İnsan və peşələr"
  },
  {
    "id": "1348",
    "word": "şəffaf polis",
    "forbidden": [
      "qanun",
      "forma",
      "cinayət",
      "asayiş",
      "patrul"
    ],
    "category": "İnsan və peşələr"
  },
  {
    "id": "1349",
    "word": "qızılı polis",
    "forbidden": [
      "qanun",
      "forma",
      "cinayət",
      "asayiş",
      "patrul"
    ],
    "category": "İnsan və peşələr"
  },
  {
    "id": "1350",
    "word": "gümüşü polis",
    "forbidden": [
      "qanun",
      "forma",
      "cinayət",
      "asayiş",
      "patrul"
    ],
    "category": "İnsan və peşələr"
  },
  {
    "id": "1351",
    "word": "köhnə yanğınsöndürən",
    "forbidden": [
      "yanğın",
      "su",
      "şlanq",
      "xilasetmə",
      "dəbilqə"
    ],
    "category": "İnsan və peşələr"
  },
  {
    "id": "1352",
    "word": "yeni yanğınsöndürən",
    "forbidden": [
      "yanğın",
      "su",
      "şlanq",
      "xilasetmə",
      "dəbilqə"
    ],
    "category": "İnsan və peşələr"
  },
  {
    "id": "1353",
    "word": "böyük yanğınsöndürən",
    "forbidden": [
      "yanğın",
      "su",
      "şlanq",
      "xilasetmə",
      "dəbilqə"
    ],
    "category": "İnsan və peşələr"
  },
  {
    "id": "1354",
    "word": "kiçik yanğınsöndürən",
    "forbidden": [
      "yanğın",
      "su",
      "şlanq",
      "xilasetmə",
      "dəbilqə"
    ],
    "category": "İnsan və peşələr"
  },
  {
    "id": "1355",
    "word": "rəngli yanğınsöndürən",
    "forbidden": [
      "yanğın",
      "su",
      "şlanq",
      "xilasetmə",
      "dəbilqə"
    ],
    "category": "İnsan və peşələr"
  },
  {
    "id": "1356",
    "word": "səssiz yanğınsöndürən",
    "forbidden": [
      "yanğın",
      "su",
      "şlanq",
      "xilasetmə",
      "dəbilqə"
    ],
    "category": "İnsan və peşələr"
  },
  {
    "id": "1357",
    "word": "sürətli yanğınsöndürən",
    "forbidden": [
      "yanğın",
      "su",
      "şlanq",
      "xilasetmə",
      "dəbilqə"
    ],
    "category": "İnsan və peşələr"
  },
  {
    "id": "1358",
    "word": "yavaş yanğınsöndürən",
    "forbidden": [
      "yanğın",
      "su",
      "şlanq",
      "xilasetmə",
      "dəbilqə"
    ],
    "category": "İnsan və peşələr"
  },
  {
    "id": "1359",
    "word": "ağıllı yanğınsöndürən",
    "forbidden": [
      "yanğın",
      "su",
      "şlanq",
      "xilasetmə",
      "dəbilqə"
    ],
    "category": "İnsan və peşələr"
  },
  {
    "id": "1360",
    "word": "qəribə yanğınsöndürən",
    "forbidden": [
      "yanğın",
      "su",
      "şlanq",
      "xilasetmə",
      "dəbilqə"
    ],
    "category": "İnsan və peşələr"
  },
  {
    "id": "1361",
    "word": "gizli yanğınsöndürən",
    "forbidden": [
      "yanğın",
      "su",
      "şlanq",
      "xilasetmə",
      "dəbilqə"
    ],
    "category": "İnsan və peşələr"
  },
  {
    "id": "1362",
    "word": "parlaq yanğınsöndürən",
    "forbidden": [
      "yanğın",
      "su",
      "şlanq",
      "xilasetmə",
      "dəbilqə"
    ],
    "category": "İnsan və peşələr"
  },
  {
    "id": "1363",
    "word": "qaranlıq yanğınsöndürən",
    "forbidden": [
      "yanğın",
      "su",
      "şlanq",
      "xilasetmə",
      "dəbilqə"
    ],
    "category": "İnsan və peşələr"
  },
  {
    "id": "1364",
    "word": "bahalı yanğınsöndürən",
    "forbidden": [
      "yanğın",
      "su",
      "şlanq",
      "xilasetmə",
      "dəbilqə"
    ],
    "category": "İnsan və peşələr"
  },
  {
    "id": "1365",
    "word": "ucuz yanğınsöndürən",
    "forbidden": [
      "yanğın",
      "su",
      "şlanq",
      "xilasetmə",
      "dəbilqə"
    ],
    "category": "İnsan və peşələr"
  },
  {
    "id": "1366",
    "word": "yumşaq yanğınsöndürən",
    "forbidden": [
      "yanğın",
      "su",
      "şlanq",
      "xilasetmə",
      "dəbilqə"
    ],
    "category": "İnsan və peşələr"
  },
  {
    "id": "1367",
    "word": "sərt yanğınsöndürən",
    "forbidden": [
      "yanğın",
      "su",
      "şlanq",
      "xilasetmə",
      "dəbilqə"
    ],
    "category": "İnsan və peşələr"
  },
  {
    "id": "1368",
    "word": "isti yanğınsöndürən",
    "forbidden": [
      "yanğın",
      "su",
      "şlanq",
      "xilasetmə",
      "dəbilqə"
    ],
    "category": "İnsan və peşələr"
  },
  {
    "id": "1369",
    "word": "soyuq yanğınsöndürən",
    "forbidden": [
      "yanğın",
      "su",
      "şlanq",
      "xilasetmə",
      "dəbilqə"
    ],
    "category": "İnsan və peşələr"
  },
  {
    "id": "1370",
    "word": "ağır yanğınsöndürən",
    "forbidden": [
      "yanğın",
      "su",
      "şlanq",
      "xilasetmə",
      "dəbilqə"
    ],
    "category": "İnsan və peşələr"
  },
  {
    "id": "1371",
    "word": "yüngül yanğınsöndürən",
    "forbidden": [
      "yanğın",
      "su",
      "şlanq",
      "xilasetmə",
      "dəbilqə"
    ],
    "category": "İnsan və peşələr"
  },
  {
    "id": "1372",
    "word": "nəhəng yanğınsöndürən",
    "forbidden": [
      "yanğın",
      "su",
      "şlanq",
      "xilasetmə",
      "dəbilqə"
    ],
    "category": "İnsan və peşələr"
  },
  {
    "id": "1373",
    "word": "mini yanğınsöndürən",
    "forbidden": [
      "yanğın",
      "su",
      "şlanq",
      "xilasetmə",
      "dəbilqə"
    ],
    "category": "İnsan və peşələr"
  },
  {
    "id": "1374",
    "word": "məşhur yanğınsöndürən",
    "forbidden": [
      "yanğın",
      "su",
      "şlanq",
      "xilasetmə",
      "dəbilqə"
    ],
    "category": "İnsan və peşələr"
  },
  {
    "id": "1375",
    "word": "nadir yanğınsöndürən",
    "forbidden": [
      "yanğın",
      "su",
      "şlanq",
      "xilasetmə",
      "dəbilqə"
    ],
    "category": "İnsan və peşələr"
  },
  {
    "id": "1376",
    "word": "təbii yanğınsöndürən",
    "forbidden": [
      "yanğın",
      "su",
      "şlanq",
      "xilasetmə",
      "dəbilqə"
    ],
    "category": "İnsan və peşələr"
  },
  {
    "id": "1377",
    "word": "süni yanğınsöndürən",
    "forbidden": [
      "yanğın",
      "su",
      "şlanq",
      "xilasetmə",
      "dəbilqə"
    ],
    "category": "İnsan və peşələr"
  },
  {
    "id": "1378",
    "word": "şəffaf yanğınsöndürən",
    "forbidden": [
      "yanğın",
      "su",
      "şlanq",
      "xilasetmə",
      "dəbilqə"
    ],
    "category": "İnsan və peşələr"
  },
  {
    "id": "1379",
    "word": "qızılı yanğınsöndürən",
    "forbidden": [
      "yanğın",
      "su",
      "şlanq",
      "xilasetmə",
      "dəbilqə"
    ],
    "category": "İnsan və peşələr"
  },
  {
    "id": "1380",
    "word": "gümüşü yanğınsöndürən",
    "forbidden": [
      "yanğın",
      "su",
      "şlanq",
      "xilasetmə",
      "dəbilqə"
    ],
    "category": "İnsan və peşələr"
  },
  {
    "id": "1381",
    "word": "köhnə dərzi",
    "forbidden": [
      "parça",
      "iynə",
      "sap",
      "tikmək",
      "paltar"
    ],
    "category": "İnsan və peşələr"
  },
  {
    "id": "1382",
    "word": "yeni dərzi",
    "forbidden": [
      "parça",
      "iynə",
      "sap",
      "tikmək",
      "paltar"
    ],
    "category": "İnsan və peşələr"
  },
  {
    "id": "1383",
    "word": "böyük dərzi",
    "forbidden": [
      "parça",
      "iynə",
      "sap",
      "tikmək",
      "paltar"
    ],
    "category": "İnsan və peşələr"
  },
  {
    "id": "1384",
    "word": "kiçik dərzi",
    "forbidden": [
      "parça",
      "iynə",
      "sap",
      "tikmək",
      "paltar"
    ],
    "category": "İnsan və peşələr"
  },
  {
    "id": "1385",
    "word": "rəngli dərzi",
    "forbidden": [
      "parça",
      "iynə",
      "sap",
      "tikmək",
      "paltar"
    ],
    "category": "İnsan və peşələr"
  },
  {
    "id": "1386",
    "word": "səssiz dərzi",
    "forbidden": [
      "parça",
      "iynə",
      "sap",
      "tikmək",
      "paltar"
    ],
    "category": "İnsan və peşələr"
  },
  {
    "id": "1387",
    "word": "sürətli dərzi",
    "forbidden": [
      "parça",
      "iynə",
      "sap",
      "tikmək",
      "paltar"
    ],
    "category": "İnsan və peşələr"
  },
  {
    "id": "1388",
    "word": "yavaş dərzi",
    "forbidden": [
      "parça",
      "iynə",
      "sap",
      "tikmək",
      "paltar"
    ],
    "category": "İnsan və peşələr"
  },
  {
    "id": "1389",
    "word": "ağıllı dərzi",
    "forbidden": [
      "parça",
      "iynə",
      "sap",
      "tikmək",
      "paltar"
    ],
    "category": "İnsan və peşələr"
  },
  {
    "id": "1390",
    "word": "qəribə dərzi",
    "forbidden": [
      "parça",
      "iynə",
      "sap",
      "tikmək",
      "paltar"
    ],
    "category": "İnsan və peşələr"
  },
  {
    "id": "1391",
    "word": "gizli dərzi",
    "forbidden": [
      "parça",
      "iynə",
      "sap",
      "tikmək",
      "paltar"
    ],
    "category": "İnsan və peşələr"
  },
  {
    "id": "1392",
    "word": "parlaq dərzi",
    "forbidden": [
      "parça",
      "iynə",
      "sap",
      "tikmək",
      "paltar"
    ],
    "category": "İnsan və peşələr"
  },
  {
    "id": "1393",
    "word": "qaranlıq dərzi",
    "forbidden": [
      "parça",
      "iynə",
      "sap",
      "tikmək",
      "paltar"
    ],
    "category": "İnsan və peşələr"
  },
  {
    "id": "1394",
    "word": "bahalı dərzi",
    "forbidden": [
      "parça",
      "iynə",
      "sap",
      "tikmək",
      "paltar"
    ],
    "category": "İnsan və peşələr"
  },
  {
    "id": "1395",
    "word": "ucuz dərzi",
    "forbidden": [
      "parça",
      "iynə",
      "sap",
      "tikmək",
      "paltar"
    ],
    "category": "İnsan və peşələr"
  },
  {
    "id": "1396",
    "word": "yumşaq dərzi",
    "forbidden": [
      "parça",
      "iynə",
      "sap",
      "tikmək",
      "paltar"
    ],
    "category": "İnsan və peşələr"
  },
  {
    "id": "1397",
    "word": "sərt dərzi",
    "forbidden": [
      "parça",
      "iynə",
      "sap",
      "tikmək",
      "paltar"
    ],
    "category": "İnsan və peşələr"
  },
  {
    "id": "1398",
    "word": "isti dərzi",
    "forbidden": [
      "parça",
      "iynə",
      "sap",
      "tikmək",
      "paltar"
    ],
    "category": "İnsan və peşələr"
  },
  {
    "id": "1399",
    "word": "soyuq dərzi",
    "forbidden": [
      "parça",
      "iynə",
      "sap",
      "tikmək",
      "paltar"
    ],
    "category": "İnsan və peşələr"
  },
  {
    "id": "1400",
    "word": "ağır dərzi",
    "forbidden": [
      "parça",
      "iynə",
      "sap",
      "tikmək",
      "paltar"
    ],
    "category": "İnsan və peşələr"
  },
  {
    "id": "1401",
    "word": "yüngül dərzi",
    "forbidden": [
      "parça",
      "iynə",
      "sap",
      "tikmək",
      "paltar"
    ],
    "category": "İnsan və peşələr"
  },
  {
    "id": "1402",
    "word": "nəhəng dərzi",
    "forbidden": [
      "parça",
      "iynə",
      "sap",
      "tikmək",
      "paltar"
    ],
    "category": "İnsan və peşələr"
  },
  {
    "id": "1403",
    "word": "mini dərzi",
    "forbidden": [
      "parça",
      "iynə",
      "sap",
      "tikmək",
      "paltar"
    ],
    "category": "İnsan və peşələr"
  },
  {
    "id": "1404",
    "word": "məşhur dərzi",
    "forbidden": [
      "parça",
      "iynə",
      "sap",
      "tikmək",
      "paltar"
    ],
    "category": "İnsan və peşələr"
  },
  {
    "id": "1405",
    "word": "nadir dərzi",
    "forbidden": [
      "parça",
      "iynə",
      "sap",
      "tikmək",
      "paltar"
    ],
    "category": "İnsan və peşələr"
  },
  {
    "id": "1406",
    "word": "təbii dərzi",
    "forbidden": [
      "parça",
      "iynə",
      "sap",
      "tikmək",
      "paltar"
    ],
    "category": "İnsan və peşələr"
  },
  {
    "id": "1407",
    "word": "süni dərzi",
    "forbidden": [
      "parça",
      "iynə",
      "sap",
      "tikmək",
      "paltar"
    ],
    "category": "İnsan və peşələr"
  },
  {
    "id": "1408",
    "word": "şəffaf dərzi",
    "forbidden": [
      "parça",
      "iynə",
      "sap",
      "tikmək",
      "paltar"
    ],
    "category": "İnsan və peşələr"
  },
  {
    "id": "1409",
    "word": "qızılı dərzi",
    "forbidden": [
      "parça",
      "iynə",
      "sap",
      "tikmək",
      "paltar"
    ],
    "category": "İnsan və peşələr"
  },
  {
    "id": "1410",
    "word": "gümüşü dərzi",
    "forbidden": [
      "parça",
      "iynə",
      "sap",
      "tikmək",
      "paltar"
    ],
    "category": "İnsan və peşələr"
  },
  {
    "id": "1411",
    "word": "köhnə bərbər",
    "forbidden": [
      "saç",
      "qayçı",
      "saqqal",
      "salon",
      "kəsim"
    ],
    "category": "İnsan və peşələr"
  },
  {
    "id": "1412",
    "word": "yeni bərbər",
    "forbidden": [
      "saç",
      "qayçı",
      "saqqal",
      "salon",
      "kəsim"
    ],
    "category": "İnsan və peşələr"
  },
  {
    "id": "1413",
    "word": "böyük bərbər",
    "forbidden": [
      "saç",
      "qayçı",
      "saqqal",
      "salon",
      "kəsim"
    ],
    "category": "İnsan və peşələr"
  },
  {
    "id": "1414",
    "word": "kiçik bərbər",
    "forbidden": [
      "saç",
      "qayçı",
      "saqqal",
      "salon",
      "kəsim"
    ],
    "category": "İnsan və peşələr"
  },
  {
    "id": "1415",
    "word": "rəngli bərbər",
    "forbidden": [
      "saç",
      "qayçı",
      "saqqal",
      "salon",
      "kəsim"
    ],
    "category": "İnsan və peşələr"
  },
  {
    "id": "1416",
    "word": "səssiz bərbər",
    "forbidden": [
      "saç",
      "qayçı",
      "saqqal",
      "salon",
      "kəsim"
    ],
    "category": "İnsan və peşələr"
  },
  {
    "id": "1417",
    "word": "sürətli bərbər",
    "forbidden": [
      "saç",
      "qayçı",
      "saqqal",
      "salon",
      "kəsim"
    ],
    "category": "İnsan və peşələr"
  },
  {
    "id": "1418",
    "word": "yavaş bərbər",
    "forbidden": [
      "saç",
      "qayçı",
      "saqqal",
      "salon",
      "kəsim"
    ],
    "category": "İnsan və peşələr"
  },
  {
    "id": "1419",
    "word": "ağıllı bərbər",
    "forbidden": [
      "saç",
      "qayçı",
      "saqqal",
      "salon",
      "kəsim"
    ],
    "category": "İnsan və peşələr"
  },
  {
    "id": "1420",
    "word": "qəribə bərbər",
    "forbidden": [
      "saç",
      "qayçı",
      "saqqal",
      "salon",
      "kəsim"
    ],
    "category": "İnsan və peşələr"
  },
  {
    "id": "1421",
    "word": "gizli bərbər",
    "forbidden": [
      "saç",
      "qayçı",
      "saqqal",
      "salon",
      "kəsim"
    ],
    "category": "İnsan və peşələr"
  },
  {
    "id": "1422",
    "word": "parlaq bərbər",
    "forbidden": [
      "saç",
      "qayçı",
      "saqqal",
      "salon",
      "kəsim"
    ],
    "category": "İnsan və peşələr"
  },
  {
    "id": "1423",
    "word": "qaranlıq bərbər",
    "forbidden": [
      "saç",
      "qayçı",
      "saqqal",
      "salon",
      "kəsim"
    ],
    "category": "İnsan və peşələr"
  },
  {
    "id": "1424",
    "word": "bahalı bərbər",
    "forbidden": [
      "saç",
      "qayçı",
      "saqqal",
      "salon",
      "kəsim"
    ],
    "category": "İnsan və peşələr"
  },
  {
    "id": "1425",
    "word": "ucuz bərbər",
    "forbidden": [
      "saç",
      "qayçı",
      "saqqal",
      "salon",
      "kəsim"
    ],
    "category": "İnsan və peşələr"
  },
  {
    "id": "1426",
    "word": "yumşaq bərbər",
    "forbidden": [
      "saç",
      "qayçı",
      "saqqal",
      "salon",
      "kəsim"
    ],
    "category": "İnsan və peşələr"
  },
  {
    "id": "1427",
    "word": "sərt bərbər",
    "forbidden": [
      "saç",
      "qayçı",
      "saqqal",
      "salon",
      "kəsim"
    ],
    "category": "İnsan və peşələr"
  },
  {
    "id": "1428",
    "word": "isti bərbər",
    "forbidden": [
      "saç",
      "qayçı",
      "saqqal",
      "salon",
      "kəsim"
    ],
    "category": "İnsan və peşələr"
  },
  {
    "id": "1429",
    "word": "soyuq bərbər",
    "forbidden": [
      "saç",
      "qayçı",
      "saqqal",
      "salon",
      "kəsim"
    ],
    "category": "İnsan və peşələr"
  },
  {
    "id": "1430",
    "word": "ağır bərbər",
    "forbidden": [
      "saç",
      "qayçı",
      "saqqal",
      "salon",
      "kəsim"
    ],
    "category": "İnsan və peşələr"
  },
  {
    "id": "1431",
    "word": "yüngül bərbər",
    "forbidden": [
      "saç",
      "qayçı",
      "saqqal",
      "salon",
      "kəsim"
    ],
    "category": "İnsan və peşələr"
  },
  {
    "id": "1432",
    "word": "nəhəng bərbər",
    "forbidden": [
      "saç",
      "qayçı",
      "saqqal",
      "salon",
      "kəsim"
    ],
    "category": "İnsan və peşələr"
  },
  {
    "id": "1433",
    "word": "mini bərbər",
    "forbidden": [
      "saç",
      "qayçı",
      "saqqal",
      "salon",
      "kəsim"
    ],
    "category": "İnsan və peşələr"
  },
  {
    "id": "1434",
    "word": "məşhur bərbər",
    "forbidden": [
      "saç",
      "qayçı",
      "saqqal",
      "salon",
      "kəsim"
    ],
    "category": "İnsan və peşələr"
  },
  {
    "id": "1435",
    "word": "nadir bərbər",
    "forbidden": [
      "saç",
      "qayçı",
      "saqqal",
      "salon",
      "kəsim"
    ],
    "category": "İnsan və peşələr"
  },
  {
    "id": "1436",
    "word": "təbii bərbər",
    "forbidden": [
      "saç",
      "qayçı",
      "saqqal",
      "salon",
      "kəsim"
    ],
    "category": "İnsan və peşələr"
  },
  {
    "id": "1437",
    "word": "süni bərbər",
    "forbidden": [
      "saç",
      "qayçı",
      "saqqal",
      "salon",
      "kəsim"
    ],
    "category": "İnsan və peşələr"
  },
  {
    "id": "1438",
    "word": "şəffaf bərbər",
    "forbidden": [
      "saç",
      "qayçı",
      "saqqal",
      "salon",
      "kəsim"
    ],
    "category": "İnsan və peşələr"
  },
  {
    "id": "1439",
    "word": "qızılı bərbər",
    "forbidden": [
      "saç",
      "qayçı",
      "saqqal",
      "salon",
      "kəsim"
    ],
    "category": "İnsan və peşələr"
  },
  {
    "id": "1440",
    "word": "gümüşü bərbər",
    "forbidden": [
      "saç",
      "qayçı",
      "saqqal",
      "salon",
      "kəsim"
    ],
    "category": "İnsan və peşələr"
  },
  {
    "id": "1441",
    "word": "köhnə mühəndis",
    "forbidden": [
      "layihə",
      "hesablama",
      "texnika",
      "konstruktor",
      "çertyoj"
    ],
    "category": "İnsan və peşələr"
  },
  {
    "id": "1442",
    "word": "yeni mühəndis",
    "forbidden": [
      "layihə",
      "hesablama",
      "texnika",
      "konstruktor",
      "çertyoj"
    ],
    "category": "İnsan və peşələr"
  },
  {
    "id": "1443",
    "word": "böyük mühəndis",
    "forbidden": [
      "layihə",
      "hesablama",
      "texnika",
      "konstruktor",
      "çertyoj"
    ],
    "category": "İnsan və peşələr"
  },
  {
    "id": "1444",
    "word": "kiçik mühəndis",
    "forbidden": [
      "layihə",
      "hesablama",
      "texnika",
      "konstruktor",
      "çertyoj"
    ],
    "category": "İnsan və peşələr"
  },
  {
    "id": "1445",
    "word": "rəngli mühəndis",
    "forbidden": [
      "layihə",
      "hesablama",
      "texnika",
      "konstruktor",
      "çertyoj"
    ],
    "category": "İnsan və peşələr"
  },
  {
    "id": "1446",
    "word": "səssiz mühəndis",
    "forbidden": [
      "layihə",
      "hesablama",
      "texnika",
      "konstruktor",
      "çertyoj"
    ],
    "category": "İnsan və peşələr"
  },
  {
    "id": "1447",
    "word": "sürətli mühəndis",
    "forbidden": [
      "layihə",
      "hesablama",
      "texnika",
      "konstruktor",
      "çertyoj"
    ],
    "category": "İnsan və peşələr"
  },
  {
    "id": "1448",
    "word": "yavaş mühəndis",
    "forbidden": [
      "layihə",
      "hesablama",
      "texnika",
      "konstruktor",
      "çertyoj"
    ],
    "category": "İnsan və peşələr"
  },
  {
    "id": "1449",
    "word": "ağıllı mühəndis",
    "forbidden": [
      "layihə",
      "hesablama",
      "texnika",
      "konstruktor",
      "çertyoj"
    ],
    "category": "İnsan və peşələr"
  },
  {
    "id": "1450",
    "word": "qəribə mühəndis",
    "forbidden": [
      "layihə",
      "hesablama",
      "texnika",
      "konstruktor",
      "çertyoj"
    ],
    "category": "İnsan və peşələr"
  },
  {
    "id": "1451",
    "word": "gizli mühəndis",
    "forbidden": [
      "layihə",
      "hesablama",
      "texnika",
      "konstruktor",
      "çertyoj"
    ],
    "category": "İnsan və peşələr"
  },
  {
    "id": "1452",
    "word": "parlaq mühəndis",
    "forbidden": [
      "layihə",
      "hesablama",
      "texnika",
      "konstruktor",
      "çertyoj"
    ],
    "category": "İnsan və peşələr"
  },
  {
    "id": "1453",
    "word": "qaranlıq mühəndis",
    "forbidden": [
      "layihə",
      "hesablama",
      "texnika",
      "konstruktor",
      "çertyoj"
    ],
    "category": "İnsan və peşələr"
  },
  {
    "id": "1454",
    "word": "bahalı mühəndis",
    "forbidden": [
      "layihə",
      "hesablama",
      "texnika",
      "konstruktor",
      "çertyoj"
    ],
    "category": "İnsan və peşələr"
  },
  {
    "id": "1455",
    "word": "ucuz mühəndis",
    "forbidden": [
      "layihə",
      "hesablama",
      "texnika",
      "konstruktor",
      "çertyoj"
    ],
    "category": "İnsan və peşələr"
  },
  {
    "id": "1456",
    "word": "yumşaq mühəndis",
    "forbidden": [
      "layihə",
      "hesablama",
      "texnika",
      "konstruktor",
      "çertyoj"
    ],
    "category": "İnsan və peşələr"
  },
  {
    "id": "1457",
    "word": "sərt mühəndis",
    "forbidden": [
      "layihə",
      "hesablama",
      "texnika",
      "konstruktor",
      "çertyoj"
    ],
    "category": "İnsan və peşələr"
  },
  {
    "id": "1458",
    "word": "isti mühəndis",
    "forbidden": [
      "layihə",
      "hesablama",
      "texnika",
      "konstruktor",
      "çertyoj"
    ],
    "category": "İnsan və peşələr"
  },
  {
    "id": "1459",
    "word": "soyuq mühəndis",
    "forbidden": [
      "layihə",
      "hesablama",
      "texnika",
      "konstruktor",
      "çertyoj"
    ],
    "category": "İnsan və peşələr"
  },
  {
    "id": "1460",
    "word": "ağır mühəndis",
    "forbidden": [
      "layihə",
      "hesablama",
      "texnika",
      "konstruktor",
      "çertyoj"
    ],
    "category": "İnsan və peşələr"
  },
  {
    "id": "1461",
    "word": "yüngül mühəndis",
    "forbidden": [
      "layihə",
      "hesablama",
      "texnika",
      "konstruktor",
      "çertyoj"
    ],
    "category": "İnsan və peşələr"
  },
  {
    "id": "1462",
    "word": "nəhəng mühəndis",
    "forbidden": [
      "layihə",
      "hesablama",
      "texnika",
      "konstruktor",
      "çertyoj"
    ],
    "category": "İnsan və peşələr"
  },
  {
    "id": "1463",
    "word": "mini mühəndis",
    "forbidden": [
      "layihə",
      "hesablama",
      "texnika",
      "konstruktor",
      "çertyoj"
    ],
    "category": "İnsan və peşələr"
  },
  {
    "id": "1464",
    "word": "məşhur mühəndis",
    "forbidden": [
      "layihə",
      "hesablama",
      "texnika",
      "konstruktor",
      "çertyoj"
    ],
    "category": "İnsan və peşələr"
  },
  {
    "id": "1465",
    "word": "nadir mühəndis",
    "forbidden": [
      "layihə",
      "hesablama",
      "texnika",
      "konstruktor",
      "çertyoj"
    ],
    "category": "İnsan və peşələr"
  },
  {
    "id": "1466",
    "word": "təbii mühəndis",
    "forbidden": [
      "layihə",
      "hesablama",
      "texnika",
      "konstruktor",
      "çertyoj"
    ],
    "category": "İnsan və peşələr"
  },
  {
    "id": "1467",
    "word": "süni mühəndis",
    "forbidden": [
      "layihə",
      "hesablama",
      "texnika",
      "konstruktor",
      "çertyoj"
    ],
    "category": "İnsan və peşələr"
  },
  {
    "id": "1468",
    "word": "şəffaf mühəndis",
    "forbidden": [
      "layihə",
      "hesablama",
      "texnika",
      "konstruktor",
      "çertyoj"
    ],
    "category": "İnsan və peşələr"
  },
  {
    "id": "1469",
    "word": "qızılı mühəndis",
    "forbidden": [
      "layihə",
      "hesablama",
      "texnika",
      "konstruktor",
      "çertyoj"
    ],
    "category": "İnsan və peşələr"
  },
  {
    "id": "1470",
    "word": "gümüşü mühəndis",
    "forbidden": [
      "layihə",
      "hesablama",
      "texnika",
      "konstruktor",
      "çertyoj"
    ],
    "category": "İnsan və peşələr"
  },
  {
    "id": "1471",
    "word": "köhnə fotoqraf",
    "forbidden": [
      "kamera",
      "şəkil",
      "obyektiv",
      "işıq",
      "studия"
    ],
    "category": "İnsan və peşələr"
  },
  {
    "id": "1472",
    "word": "yeni fotoqraf",
    "forbidden": [
      "kamera",
      "şəkil",
      "obyektiv",
      "işıq",
      "studия"
    ],
    "category": "İnsan və peşələr"
  },
  {
    "id": "1473",
    "word": "böyük fotoqraf",
    "forbidden": [
      "kamera",
      "şəkil",
      "obyektiv",
      "işıq",
      "studия"
    ],
    "category": "İnsan və peşələr"
  },
  {
    "id": "1474",
    "word": "kiçik fotoqraf",
    "forbidden": [
      "kamera",
      "şəkil",
      "obyektiv",
      "işıq",
      "studия"
    ],
    "category": "İnsan və peşələr"
  },
  {
    "id": "1475",
    "word": "rəngli fotoqraf",
    "forbidden": [
      "kamera",
      "şəkil",
      "obyektiv",
      "işıq",
      "studия"
    ],
    "category": "İnsan və peşələr"
  },
  {
    "id": "1476",
    "word": "səssiz fotoqraf",
    "forbidden": [
      "kamera",
      "şəkil",
      "obyektiv",
      "işıq",
      "studия"
    ],
    "category": "İnsan və peşələr"
  },
  {
    "id": "1477",
    "word": "sürətli fotoqraf",
    "forbidden": [
      "kamera",
      "şəkil",
      "obyektiv",
      "işıq",
      "studия"
    ],
    "category": "İnsan və peşələr"
  },
  {
    "id": "1478",
    "word": "yavaş fotoqraf",
    "forbidden": [
      "kamera",
      "şəkil",
      "obyektiv",
      "işıq",
      "studия"
    ],
    "category": "İnsan və peşələr"
  },
  {
    "id": "1479",
    "word": "ağıllı fotoqraf",
    "forbidden": [
      "kamera",
      "şəkil",
      "obyektiv",
      "işıq",
      "studия"
    ],
    "category": "İnsan və peşələr"
  },
  {
    "id": "1480",
    "word": "qəribə fotoqraf",
    "forbidden": [
      "kamera",
      "şəkil",
      "obyektiv",
      "işıq",
      "studия"
    ],
    "category": "İnsan və peşələr"
  },
  {
    "id": "1481",
    "word": "gizli fotoqraf",
    "forbidden": [
      "kamera",
      "şəkil",
      "obyektiv",
      "işıq",
      "studия"
    ],
    "category": "İnsan və peşələr"
  },
  {
    "id": "1482",
    "word": "parlaq fotoqraf",
    "forbidden": [
      "kamera",
      "şəkil",
      "obyektiv",
      "işıq",
      "studия"
    ],
    "category": "İnsan və peşələr"
  },
  {
    "id": "1483",
    "word": "qaranlıq fotoqraf",
    "forbidden": [
      "kamera",
      "şəkil",
      "obyektiv",
      "işıq",
      "studия"
    ],
    "category": "İnsan və peşələr"
  },
  {
    "id": "1484",
    "word": "bahalı fotoqraf",
    "forbidden": [
      "kamera",
      "şəkil",
      "obyektiv",
      "işıq",
      "studия"
    ],
    "category": "İnsan və peşələr"
  },
  {
    "id": "1485",
    "word": "ucuz fotoqraf",
    "forbidden": [
      "kamera",
      "şəkil",
      "obyektiv",
      "işıq",
      "studия"
    ],
    "category": "İnsan və peşələr"
  },
  {
    "id": "1486",
    "word": "yumşaq fotoqraf",
    "forbidden": [
      "kamera",
      "şəkil",
      "obyektiv",
      "işıq",
      "studия"
    ],
    "category": "İnsan və peşələr"
  },
  {
    "id": "1487",
    "word": "sərt fotoqraf",
    "forbidden": [
      "kamera",
      "şəkil",
      "obyektiv",
      "işıq",
      "studия"
    ],
    "category": "İnsan və peşələr"
  },
  {
    "id": "1488",
    "word": "isti fotoqraf",
    "forbidden": [
      "kamera",
      "şəkil",
      "obyektiv",
      "işıq",
      "studия"
    ],
    "category": "İnsan və peşələr"
  },
  {
    "id": "1489",
    "word": "soyuq fotoqraf",
    "forbidden": [
      "kamera",
      "şəkil",
      "obyektiv",
      "işıq",
      "studия"
    ],
    "category": "İnsan və peşələr"
  },
  {
    "id": "1490",
    "word": "ağır fotoqraf",
    "forbidden": [
      "kamera",
      "şəkil",
      "obyektiv",
      "işıq",
      "studия"
    ],
    "category": "İnsan və peşələr"
  },
  {
    "id": "1491",
    "word": "yüngül fotoqraf",
    "forbidden": [
      "kamera",
      "şəkil",
      "obyektiv",
      "işıq",
      "studия"
    ],
    "category": "İnsan və peşələr"
  },
  {
    "id": "1492",
    "word": "nəhəng fotoqraf",
    "forbidden": [
      "kamera",
      "şəkil",
      "obyektiv",
      "işıq",
      "studия"
    ],
    "category": "İnsan və peşələr"
  },
  {
    "id": "1493",
    "word": "mini fotoqraf",
    "forbidden": [
      "kamera",
      "şəkil",
      "obyektiv",
      "işıq",
      "studия"
    ],
    "category": "İnsan və peşələr"
  },
  {
    "id": "1494",
    "word": "məşhur fotoqraf",
    "forbidden": [
      "kamera",
      "şəkil",
      "obyektiv",
      "işıq",
      "studия"
    ],
    "category": "İnsan və peşələr"
  },
  {
    "id": "1495",
    "word": "nadir fotoqraf",
    "forbidden": [
      "kamera",
      "şəkil",
      "obyektiv",
      "işıq",
      "studия"
    ],
    "category": "İnsan və peşələr"
  },
  {
    "id": "1496",
    "word": "təbii fotoqraf",
    "forbidden": [
      "kamera",
      "şəkil",
      "obyektiv",
      "işıq",
      "studия"
    ],
    "category": "İnsan və peşələr"
  },
  {
    "id": "1497",
    "word": "süni fotoqraf",
    "forbidden": [
      "kamera",
      "şəkil",
      "obyektiv",
      "işıq",
      "studия"
    ],
    "category": "İnsan və peşələr"
  },
  {
    "id": "1498",
    "word": "şəffaf fotoqraf",
    "forbidden": [
      "kamera",
      "şəkil",
      "obyektiv",
      "işıq",
      "studия"
    ],
    "category": "İnsan və peşələr"
  },
  {
    "id": "1499",
    "word": "qızılı fotoqraf",
    "forbidden": [
      "kamera",
      "şəkil",
      "obyektiv",
      "işıq",
      "studия"
    ],
    "category": "İnsan və peşələr"
  },
  {
    "id": "1500",
    "word": "gümüşü fotoqraf",
    "forbidden": [
      "kamera",
      "şəkil",
      "obyektiv",
      "işıq",
      "studия"
    ],
    "category": "İnsan və peşələr"
  },
  {
    "id": "1501",
    "word": "köhnə futbol",
    "forbidden": [
      "top",
      "qol",
      "meydança",
      "qapı",
      "hakim"
    ],
    "category": "İdman"
  },
  {
    "id": "1502",
    "word": "yeni futbol",
    "forbidden": [
      "top",
      "qol",
      "meydança",
      "qapı",
      "hakim"
    ],
    "category": "İdman"
  },
  {
    "id": "1503",
    "word": "böyük futbol",
    "forbidden": [
      "top",
      "qol",
      "meydança",
      "qapı",
      "hakim"
    ],
    "category": "İdman"
  },
  {
    "id": "1504",
    "word": "kiçik futbol",
    "forbidden": [
      "top",
      "qol",
      "meydança",
      "qapı",
      "hakim"
    ],
    "category": "İdman"
  },
  {
    "id": "1505",
    "word": "rəngli futbol",
    "forbidden": [
      "top",
      "qol",
      "meydança",
      "qapı",
      "hakim"
    ],
    "category": "İdman"
  },
  {
    "id": "1506",
    "word": "səssiz futbol",
    "forbidden": [
      "top",
      "qol",
      "meydança",
      "qapı",
      "hakim"
    ],
    "category": "İdman"
  },
  {
    "id": "1507",
    "word": "sürətli futbol",
    "forbidden": [
      "top",
      "qol",
      "meydança",
      "qapı",
      "hakim"
    ],
    "category": "İdman"
  },
  {
    "id": "1508",
    "word": "yavaş futbol",
    "forbidden": [
      "top",
      "qol",
      "meydança",
      "qapı",
      "hakim"
    ],
    "category": "İdman"
  },
  {
    "id": "1509",
    "word": "ağıllı futbol",
    "forbidden": [
      "top",
      "qol",
      "meydança",
      "qapı",
      "hakim"
    ],
    "category": "İdman"
  },
  {
    "id": "1510",
    "word": "qəribə futbol",
    "forbidden": [
      "top",
      "qol",
      "meydança",
      "qapı",
      "hakim"
    ],
    "category": "İdman"
  },
  {
    "id": "1511",
    "word": "gizli futbol",
    "forbidden": [
      "top",
      "qol",
      "meydança",
      "qapı",
      "hakim"
    ],
    "category": "İdman"
  },
  {
    "id": "1512",
    "word": "parlaq futbol",
    "forbidden": [
      "top",
      "qol",
      "meydança",
      "qapı",
      "hakim"
    ],
    "category": "İdman"
  },
  {
    "id": "1513",
    "word": "qaranlıq futbol",
    "forbidden": [
      "top",
      "qol",
      "meydança",
      "qapı",
      "hakim"
    ],
    "category": "İdman"
  },
  {
    "id": "1514",
    "word": "bahalı futbol",
    "forbidden": [
      "top",
      "qol",
      "meydança",
      "qapı",
      "hakim"
    ],
    "category": "İdman"
  },
  {
    "id": "1515",
    "word": "ucuz futbol",
    "forbidden": [
      "top",
      "qol",
      "meydança",
      "qapı",
      "hakim"
    ],
    "category": "İdman"
  },
  {
    "id": "1516",
    "word": "yumşaq futbol",
    "forbidden": [
      "top",
      "qol",
      "meydança",
      "qapı",
      "hakim"
    ],
    "category": "İdman"
  },
  {
    "id": "1517",
    "word": "sərt futbol",
    "forbidden": [
      "top",
      "qol",
      "meydança",
      "qapı",
      "hakim"
    ],
    "category": "İdman"
  },
  {
    "id": "1518",
    "word": "isti futbol",
    "forbidden": [
      "top",
      "qol",
      "meydança",
      "qapı",
      "hakim"
    ],
    "category": "İdman"
  },
  {
    "id": "1519",
    "word": "soyuq futbol",
    "forbidden": [
      "top",
      "qol",
      "meydança",
      "qapı",
      "hakim"
    ],
    "category": "İdman"
  },
  {
    "id": "1520",
    "word": "ağır futbol",
    "forbidden": [
      "top",
      "qol",
      "meydança",
      "qapı",
      "hakim"
    ],
    "category": "İdman"
  },
  {
    "id": "1521",
    "word": "yüngül futbol",
    "forbidden": [
      "top",
      "qol",
      "meydança",
      "qapı",
      "hakim"
    ],
    "category": "İdman"
  },
  {
    "id": "1522",
    "word": "nəhəng futbol",
    "forbidden": [
      "top",
      "qol",
      "meydança",
      "qapı",
      "hakim"
    ],
    "category": "İdman"
  },
  {
    "id": "1523",
    "word": "mini futbol",
    "forbidden": [
      "top",
      "qol",
      "meydança",
      "qapı",
      "hakim"
    ],
    "category": "İdman"
  },
  {
    "id": "1524",
    "word": "məşhur futbol",
    "forbidden": [
      "top",
      "qol",
      "meydança",
      "qapı",
      "hakim"
    ],
    "category": "İdman"
  },
  {
    "id": "1525",
    "word": "nadir futbol",
    "forbidden": [
      "top",
      "qol",
      "meydança",
      "qapı",
      "hakim"
    ],
    "category": "İdman"
  },
  {
    "id": "1526",
    "word": "təbii futbol",
    "forbidden": [
      "top",
      "qol",
      "meydança",
      "qapı",
      "hakim"
    ],
    "category": "İdman"
  },
  {
    "id": "1527",
    "word": "süni futbol",
    "forbidden": [
      "top",
      "qol",
      "meydança",
      "qapı",
      "hakim"
    ],
    "category": "İdman"
  },
  {
    "id": "1528",
    "word": "şəffaf futbol",
    "forbidden": [
      "top",
      "qol",
      "meydança",
      "qapı",
      "hakim"
    ],
    "category": "İdman"
  },
  {
    "id": "1529",
    "word": "qızılı futbol",
    "forbidden": [
      "top",
      "qol",
      "meydança",
      "qapı",
      "hakim"
    ],
    "category": "İdman"
  },
  {
    "id": "1530",
    "word": "gümüşü futbol",
    "forbidden": [
      "top",
      "qol",
      "meydança",
      "qapı",
      "hakim"
    ],
    "category": "İdman"
  },
  {
    "id": "1531",
    "word": "köhnə basketbol",
    "forbidden": [
      "səbət",
      "top",
      "driblinq",
      "parket",
      "üçlük"
    ],
    "category": "İdman"
  },
  {
    "id": "1532",
    "word": "yeni basketbol",
    "forbidden": [
      "səbət",
      "top",
      "driblinq",
      "parket",
      "üçlük"
    ],
    "category": "İdman"
  },
  {
    "id": "1533",
    "word": "böyük basketbol",
    "forbidden": [
      "səbət",
      "top",
      "driblinq",
      "parket",
      "üçlük"
    ],
    "category": "İdman"
  },
  {
    "id": "1534",
    "word": "kiçik basketbol",
    "forbidden": [
      "səbət",
      "top",
      "driblinq",
      "parket",
      "üçlük"
    ],
    "category": "İdman"
  },
  {
    "id": "1535",
    "word": "rəngli basketbol",
    "forbidden": [
      "səbət",
      "top",
      "driblinq",
      "parket",
      "üçlük"
    ],
    "category": "İdman"
  },
  {
    "id": "1536",
    "word": "səssiz basketbol",
    "forbidden": [
      "səbət",
      "top",
      "driblinq",
      "parket",
      "üçlük"
    ],
    "category": "İdman"
  },
  {
    "id": "1537",
    "word": "sürətli basketbol",
    "forbidden": [
      "səbət",
      "top",
      "driblinq",
      "parket",
      "üçlük"
    ],
    "category": "İdman"
  },
  {
    "id": "1538",
    "word": "yavaş basketbol",
    "forbidden": [
      "səbət",
      "top",
      "driblinq",
      "parket",
      "üçlük"
    ],
    "category": "İdman"
  },
  {
    "id": "1539",
    "word": "ağıllı basketbol",
    "forbidden": [
      "səbət",
      "top",
      "driblinq",
      "parket",
      "üçlük"
    ],
    "category": "İdman"
  },
  {
    "id": "1540",
    "word": "qəribə basketbol",
    "forbidden": [
      "səbət",
      "top",
      "driblinq",
      "parket",
      "üçlük"
    ],
    "category": "İdman"
  },
  {
    "id": "1541",
    "word": "gizli basketbol",
    "forbidden": [
      "səbət",
      "top",
      "driblinq",
      "parket",
      "üçlük"
    ],
    "category": "İdman"
  },
  {
    "id": "1542",
    "word": "parlaq basketbol",
    "forbidden": [
      "səbət",
      "top",
      "driblinq",
      "parket",
      "üçlük"
    ],
    "category": "İdman"
  },
  {
    "id": "1543",
    "word": "qaranlıq basketbol",
    "forbidden": [
      "səbət",
      "top",
      "driblinq",
      "parket",
      "üçlük"
    ],
    "category": "İdman"
  },
  {
    "id": "1544",
    "word": "bahalı basketbol",
    "forbidden": [
      "səbət",
      "top",
      "driblinq",
      "parket",
      "üçlük"
    ],
    "category": "İdman"
  },
  {
    "id": "1545",
    "word": "ucuz basketbol",
    "forbidden": [
      "səbət",
      "top",
      "driblinq",
      "parket",
      "üçlük"
    ],
    "category": "İdman"
  },
  {
    "id": "1546",
    "word": "yumşaq basketbol",
    "forbidden": [
      "səbət",
      "top",
      "driblinq",
      "parket",
      "üçlük"
    ],
    "category": "İdman"
  },
  {
    "id": "1547",
    "word": "sərt basketbol",
    "forbidden": [
      "səbət",
      "top",
      "driblinq",
      "parket",
      "üçlük"
    ],
    "category": "İdman"
  },
  {
    "id": "1548",
    "word": "isti basketbol",
    "forbidden": [
      "səbət",
      "top",
      "driblinq",
      "parket",
      "üçlük"
    ],
    "category": "İdman"
  },
  {
    "id": "1549",
    "word": "soyuq basketbol",
    "forbidden": [
      "səbət",
      "top",
      "driblinq",
      "parket",
      "üçlük"
    ],
    "category": "İdman"
  },
  {
    "id": "1550",
    "word": "ağır basketbol",
    "forbidden": [
      "səbət",
      "top",
      "driblinq",
      "parket",
      "üçlük"
    ],
    "category": "İdman"
  },
  {
    "id": "1551",
    "word": "yüngül basketbol",
    "forbidden": [
      "səbət",
      "top",
      "driblinq",
      "parket",
      "üçlük"
    ],
    "category": "İdman"
  },
  {
    "id": "1552",
    "word": "nəhəng basketbol",
    "forbidden": [
      "səbət",
      "top",
      "driblinq",
      "parket",
      "üçlük"
    ],
    "category": "İdman"
  },
  {
    "id": "1553",
    "word": "mini basketbol",
    "forbidden": [
      "səbət",
      "top",
      "driblinq",
      "parket",
      "üçlük"
    ],
    "category": "İdman"
  },
  {
    "id": "1554",
    "word": "məşhur basketbol",
    "forbidden": [
      "səbət",
      "top",
      "driblinq",
      "parket",
      "üçlük"
    ],
    "category": "İdman"
  },
  {
    "id": "1555",
    "word": "nadir basketbol",
    "forbidden": [
      "səbət",
      "top",
      "driblinq",
      "parket",
      "üçlük"
    ],
    "category": "İdman"
  },
  {
    "id": "1556",
    "word": "təbii basketbol",
    "forbidden": [
      "səbət",
      "top",
      "driblinq",
      "parket",
      "üçlük"
    ],
    "category": "İdman"
  },
  {
    "id": "1557",
    "word": "süni basketbol",
    "forbidden": [
      "səbət",
      "top",
      "driblinq",
      "parket",
      "üçlük"
    ],
    "category": "İdman"
  },
  {
    "id": "1558",
    "word": "şəffaf basketbol",
    "forbidden": [
      "səbət",
      "top",
      "driblinq",
      "parket",
      "üçlük"
    ],
    "category": "İdman"
  },
  {
    "id": "1559",
    "word": "qızılı basketbol",
    "forbidden": [
      "səbət",
      "top",
      "driblinq",
      "parket",
      "üçlük"
    ],
    "category": "İdman"
  },
  {
    "id": "1560",
    "word": "gümüşü basketbol",
    "forbidden": [
      "səbət",
      "top",
      "driblinq",
      "parket",
      "üçlük"
    ],
    "category": "İdman"
  },
  {
    "id": "1561",
    "word": "köhnə tennis",
    "forbidden": [
      "raketka",
      "top",
      "kort",
      "set",
      "servis"
    ],
    "category": "İdman"
  },
  {
    "id": "1562",
    "word": "yeni tennis",
    "forbidden": [
      "raketka",
      "top",
      "kort",
      "set",
      "servis"
    ],
    "category": "İdman"
  },
  {
    "id": "1563",
    "word": "böyük tennis",
    "forbidden": [
      "raketka",
      "top",
      "kort",
      "set",
      "servis"
    ],
    "category": "İdman"
  },
  {
    "id": "1564",
    "word": "kiçik tennis",
    "forbidden": [
      "raketka",
      "top",
      "kort",
      "set",
      "servis"
    ],
    "category": "İdman"
  },
  {
    "id": "1565",
    "word": "rəngli tennis",
    "forbidden": [
      "raketka",
      "top",
      "kort",
      "set",
      "servis"
    ],
    "category": "İdman"
  },
  {
    "id": "1566",
    "word": "səssiz tennis",
    "forbidden": [
      "raketka",
      "top",
      "kort",
      "set",
      "servis"
    ],
    "category": "İdman"
  },
  {
    "id": "1567",
    "word": "sürətli tennis",
    "forbidden": [
      "raketka",
      "top",
      "kort",
      "set",
      "servis"
    ],
    "category": "İdman"
  },
  {
    "id": "1568",
    "word": "yavaş tennis",
    "forbidden": [
      "raketka",
      "top",
      "kort",
      "set",
      "servis"
    ],
    "category": "İdman"
  },
  {
    "id": "1569",
    "word": "ağıllı tennis",
    "forbidden": [
      "raketka",
      "top",
      "kort",
      "set",
      "servis"
    ],
    "category": "İdman"
  },
  {
    "id": "1570",
    "word": "qəribə tennis",
    "forbidden": [
      "raketka",
      "top",
      "kort",
      "set",
      "servis"
    ],
    "category": "İdman"
  },
  {
    "id": "1571",
    "word": "gizli tennis",
    "forbidden": [
      "raketka",
      "top",
      "kort",
      "set",
      "servis"
    ],
    "category": "İdman"
  },
  {
    "id": "1572",
    "word": "parlaq tennis",
    "forbidden": [
      "raketka",
      "top",
      "kort",
      "set",
      "servis"
    ],
    "category": "İdman"
  },
  {
    "id": "1573",
    "word": "qaranlıq tennis",
    "forbidden": [
      "raketka",
      "top",
      "kort",
      "set",
      "servis"
    ],
    "category": "İdman"
  },
  {
    "id": "1574",
    "word": "bahalı tennis",
    "forbidden": [
      "raketka",
      "top",
      "kort",
      "set",
      "servis"
    ],
    "category": "İdman"
  },
  {
    "id": "1575",
    "word": "ucuz tennis",
    "forbidden": [
      "raketka",
      "top",
      "kort",
      "set",
      "servis"
    ],
    "category": "İdman"
  },
  {
    "id": "1576",
    "word": "yumşaq tennis",
    "forbidden": [
      "raketka",
      "top",
      "kort",
      "set",
      "servis"
    ],
    "category": "İdman"
  },
  {
    "id": "1577",
    "word": "sərt tennis",
    "forbidden": [
      "raketka",
      "top",
      "kort",
      "set",
      "servis"
    ],
    "category": "İdman"
  },
  {
    "id": "1578",
    "word": "isti tennis",
    "forbidden": [
      "raketka",
      "top",
      "kort",
      "set",
      "servis"
    ],
    "category": "İdman"
  },
  {
    "id": "1579",
    "word": "soyuq tennis",
    "forbidden": [
      "raketka",
      "top",
      "kort",
      "set",
      "servis"
    ],
    "category": "İdman"
  },
  {
    "id": "1580",
    "word": "ağır tennis",
    "forbidden": [
      "raketka",
      "top",
      "kort",
      "set",
      "servis"
    ],
    "category": "İdman"
  },
  {
    "id": "1581",
    "word": "yüngül tennis",
    "forbidden": [
      "raketka",
      "top",
      "kort",
      "set",
      "servis"
    ],
    "category": "İdman"
  },
  {
    "id": "1582",
    "word": "nəhəng tennis",
    "forbidden": [
      "raketka",
      "top",
      "kort",
      "set",
      "servis"
    ],
    "category": "İdman"
  },
  {
    "id": "1583",
    "word": "mini tennis",
    "forbidden": [
      "raketka",
      "top",
      "kort",
      "set",
      "servis"
    ],
    "category": "İdman"
  },
  {
    "id": "1584",
    "word": "məşhur tennis",
    "forbidden": [
      "raketka",
      "top",
      "kort",
      "set",
      "servis"
    ],
    "category": "İdman"
  },
  {
    "id": "1585",
    "word": "nadir tennis",
    "forbidden": [
      "raketka",
      "top",
      "kort",
      "set",
      "servis"
    ],
    "category": "İdman"
  },
  {
    "id": "1586",
    "word": "təbii tennis",
    "forbidden": [
      "raketka",
      "top",
      "kort",
      "set",
      "servis"
    ],
    "category": "İdman"
  },
  {
    "id": "1587",
    "word": "süni tennis",
    "forbidden": [
      "raketka",
      "top",
      "kort",
      "set",
      "servis"
    ],
    "category": "İdman"
  },
  {
    "id": "1588",
    "word": "şəffaf tennis",
    "forbidden": [
      "raketka",
      "top",
      "kort",
      "set",
      "servis"
    ],
    "category": "İdman"
  },
  {
    "id": "1589",
    "word": "qızılı tennis",
    "forbidden": [
      "raketka",
      "top",
      "kort",
      "set",
      "servis"
    ],
    "category": "İdman"
  },
  {
    "id": "1590",
    "word": "gümüşü tennis",
    "forbidden": [
      "raketka",
      "top",
      "kort",
      "set",
      "servis"
    ],
    "category": "İdman"
  },
  {
    "id": "1591",
    "word": "köhnə üzgüçülük",
    "forbidden": [
      "hovuz",
      "su",
      "stil",
      "məsafə",
      "eynək"
    ],
    "category": "İdman"
  },
  {
    "id": "1592",
    "word": "yeni üzgüçülük",
    "forbidden": [
      "hovuz",
      "su",
      "stil",
      "məsafə",
      "eynək"
    ],
    "category": "İdman"
  },
  {
    "id": "1593",
    "word": "böyük üzgüçülük",
    "forbidden": [
      "hovuz",
      "su",
      "stil",
      "məsafə",
      "eynək"
    ],
    "category": "İdman"
  },
  {
    "id": "1594",
    "word": "kiçik üzgüçülük",
    "forbidden": [
      "hovuz",
      "su",
      "stil",
      "məsafə",
      "eynək"
    ],
    "category": "İdman"
  },
  {
    "id": "1595",
    "word": "rəngli üzgüçülük",
    "forbidden": [
      "hovuz",
      "su",
      "stil",
      "məsafə",
      "eynək"
    ],
    "category": "İdman"
  },
  {
    "id": "1596",
    "word": "səssiz üzgüçülük",
    "forbidden": [
      "hovuz",
      "su",
      "stil",
      "məsafə",
      "eynək"
    ],
    "category": "İdman"
  },
  {
    "id": "1597",
    "word": "sürətli üzgüçülük",
    "forbidden": [
      "hovuz",
      "su",
      "stil",
      "məsafə",
      "eynək"
    ],
    "category": "İdman"
  },
  {
    "id": "1598",
    "word": "yavaş üzgüçülük",
    "forbidden": [
      "hovuz",
      "su",
      "stil",
      "məsafə",
      "eynək"
    ],
    "category": "İdman"
  },
  {
    "id": "1599",
    "word": "ağıllı üzgüçülük",
    "forbidden": [
      "hovuz",
      "su",
      "stil",
      "məsafə",
      "eynək"
    ],
    "category": "İdman"
  },
  {
    "id": "1600",
    "word": "qəribə üzgüçülük",
    "forbidden": [
      "hovuz",
      "su",
      "stil",
      "məsafə",
      "eynək"
    ],
    "category": "İdman"
  },
  {
    "id": "1601",
    "word": "gizli üzgüçülük",
    "forbidden": [
      "hovuz",
      "su",
      "stil",
      "məsafə",
      "eynək"
    ],
    "category": "İdman"
  },
  {
    "id": "1602",
    "word": "parlaq üzgüçülük",
    "forbidden": [
      "hovuz",
      "su",
      "stil",
      "məsafə",
      "eynək"
    ],
    "category": "İdman"
  },
  {
    "id": "1603",
    "word": "qaranlıq üzgüçülük",
    "forbidden": [
      "hovuz",
      "su",
      "stil",
      "məsafə",
      "eynək"
    ],
    "category": "İdman"
  },
  {
    "id": "1604",
    "word": "bahalı üzgüçülük",
    "forbidden": [
      "hovuz",
      "su",
      "stil",
      "məsafə",
      "eynək"
    ],
    "category": "İdman"
  },
  {
    "id": "1605",
    "word": "ucuz üzgüçülük",
    "forbidden": [
      "hovuz",
      "su",
      "stil",
      "məsafə",
      "eynək"
    ],
    "category": "İdman"
  },
  {
    "id": "1606",
    "word": "yumşaq üzgüçülük",
    "forbidden": [
      "hovuz",
      "su",
      "stil",
      "məsafə",
      "eynək"
    ],
    "category": "İdman"
  },
  {
    "id": "1607",
    "word": "sərt üzgüçülük",
    "forbidden": [
      "hovuz",
      "su",
      "stil",
      "məsafə",
      "eynək"
    ],
    "category": "İdman"
  },
  {
    "id": "1608",
    "word": "isti üzgüçülük",
    "forbidden": [
      "hovuz",
      "su",
      "stil",
      "məsafə",
      "eynək"
    ],
    "category": "İdman"
  },
  {
    "id": "1609",
    "word": "soyuq üzgüçülük",
    "forbidden": [
      "hovuz",
      "su",
      "stil",
      "məsafə",
      "eynək"
    ],
    "category": "İdman"
  },
  {
    "id": "1610",
    "word": "ağır üzgüçülük",
    "forbidden": [
      "hovuz",
      "su",
      "stil",
      "məsafə",
      "eynək"
    ],
    "category": "İdman"
  },
  {
    "id": "1611",
    "word": "yüngül üzgüçülük",
    "forbidden": [
      "hovuz",
      "su",
      "stil",
      "məsafə",
      "eynək"
    ],
    "category": "İdman"
  },
  {
    "id": "1612",
    "word": "nəhəng üzgüçülük",
    "forbidden": [
      "hovuz",
      "su",
      "stil",
      "məsafə",
      "eynək"
    ],
    "category": "İdman"
  },
  {
    "id": "1613",
    "word": "mini üzgüçülük",
    "forbidden": [
      "hovuz",
      "su",
      "stil",
      "məsafə",
      "eynək"
    ],
    "category": "İdman"
  },
  {
    "id": "1614",
    "word": "məşhur üzgüçülük",
    "forbidden": [
      "hovuz",
      "su",
      "stil",
      "məsafə",
      "eynək"
    ],
    "category": "İdman"
  },
  {
    "id": "1615",
    "word": "nadir üzgüçülük",
    "forbidden": [
      "hovuz",
      "su",
      "stil",
      "məsafə",
      "eynək"
    ],
    "category": "İdman"
  },
  {
    "id": "1616",
    "word": "təbii üzgüçülük",
    "forbidden": [
      "hovuz",
      "su",
      "stil",
      "məsafə",
      "eynək"
    ],
    "category": "İdman"
  },
  {
    "id": "1617",
    "word": "süni üzgüçülük",
    "forbidden": [
      "hovuz",
      "su",
      "stil",
      "məsafə",
      "eynək"
    ],
    "category": "İdman"
  },
  {
    "id": "1618",
    "word": "şəffaf üzgüçülük",
    "forbidden": [
      "hovuz",
      "su",
      "stil",
      "məsafə",
      "eynək"
    ],
    "category": "İdman"
  },
  {
    "id": "1619",
    "word": "qızılı üzgüçülük",
    "forbidden": [
      "hovuz",
      "su",
      "stil",
      "məsafə",
      "eynək"
    ],
    "category": "İdman"
  },
  {
    "id": "1620",
    "word": "gümüşü üzgüçülük",
    "forbidden": [
      "hovuz",
      "su",
      "stil",
      "məsafə",
      "eynək"
    ],
    "category": "İdman"
  },
  {
    "id": "1621",
    "word": "köhnə boks",
    "forbidden": [
      "əlcək",
      "rinq",
      "zərbə",
      "raund",
      "hakim"
    ],
    "category": "İdman"
  },
  {
    "id": "1622",
    "word": "yeni boks",
    "forbidden": [
      "əlcək",
      "rinq",
      "zərbə",
      "raund",
      "hakim"
    ],
    "category": "İdman"
  },
  {
    "id": "1623",
    "word": "böyük boks",
    "forbidden": [
      "əlcək",
      "rinq",
      "zərbə",
      "raund",
      "hakim"
    ],
    "category": "İdman"
  },
  {
    "id": "1624",
    "word": "kiçik boks",
    "forbidden": [
      "əlcək",
      "rinq",
      "zərbə",
      "raund",
      "hakim"
    ],
    "category": "İdman"
  },
  {
    "id": "1625",
    "word": "rəngli boks",
    "forbidden": [
      "əlcək",
      "rinq",
      "zərbə",
      "raund",
      "hakim"
    ],
    "category": "İdman"
  },
  {
    "id": "1626",
    "word": "səssiz boks",
    "forbidden": [
      "əlcək",
      "rinq",
      "zərbə",
      "raund",
      "hakim"
    ],
    "category": "İdman"
  },
  {
    "id": "1627",
    "word": "sürətli boks",
    "forbidden": [
      "əlcək",
      "rinq",
      "zərbə",
      "raund",
      "hakim"
    ],
    "category": "İdman"
  },
  {
    "id": "1628",
    "word": "yavaş boks",
    "forbidden": [
      "əlcək",
      "rinq",
      "zərbə",
      "raund",
      "hakim"
    ],
    "category": "İdman"
  },
  {
    "id": "1629",
    "word": "ağıllı boks",
    "forbidden": [
      "əlcək",
      "rinq",
      "zərbə",
      "raund",
      "hakim"
    ],
    "category": "İdman"
  },
  {
    "id": "1630",
    "word": "qəribə boks",
    "forbidden": [
      "əlcək",
      "rinq",
      "zərbə",
      "raund",
      "hakim"
    ],
    "category": "İdman"
  },
  {
    "id": "1631",
    "word": "gizli boks",
    "forbidden": [
      "əlcək",
      "rinq",
      "zərbə",
      "raund",
      "hakim"
    ],
    "category": "İdman"
  },
  {
    "id": "1632",
    "word": "parlaq boks",
    "forbidden": [
      "əlcək",
      "rinq",
      "zərbə",
      "raund",
      "hakim"
    ],
    "category": "İdman"
  },
  {
    "id": "1633",
    "word": "qaranlıq boks",
    "forbidden": [
      "əlcək",
      "rinq",
      "zərbə",
      "raund",
      "hakim"
    ],
    "category": "İdman"
  },
  {
    "id": "1634",
    "word": "bahalı boks",
    "forbidden": [
      "əlcək",
      "rinq",
      "zərbə",
      "raund",
      "hakim"
    ],
    "category": "İdman"
  },
  {
    "id": "1635",
    "word": "ucuz boks",
    "forbidden": [
      "əlcək",
      "rinq",
      "zərbə",
      "raund",
      "hakim"
    ],
    "category": "İdman"
  },
  {
    "id": "1636",
    "word": "yumşaq boks",
    "forbidden": [
      "əlcək",
      "rinq",
      "zərbə",
      "raund",
      "hakim"
    ],
    "category": "İdman"
  },
  {
    "id": "1637",
    "word": "sərt boks",
    "forbidden": [
      "əlcək",
      "rinq",
      "zərbə",
      "raund",
      "hakim"
    ],
    "category": "İdman"
  },
  {
    "id": "1638",
    "word": "isti boks",
    "forbidden": [
      "əlcək",
      "rinq",
      "zərbə",
      "raund",
      "hakim"
    ],
    "category": "İdman"
  },
  {
    "id": "1639",
    "word": "soyuq boks",
    "forbidden": [
      "əlcək",
      "rinq",
      "zərbə",
      "raund",
      "hakim"
    ],
    "category": "İdman"
  },
  {
    "id": "1640",
    "word": "ağır boks",
    "forbidden": [
      "əlcək",
      "rinq",
      "zərbə",
      "raund",
      "hakim"
    ],
    "category": "İdman"
  },
  {
    "id": "1641",
    "word": "yüngül boks",
    "forbidden": [
      "əlcək",
      "rinq",
      "zərbə",
      "raund",
      "hakim"
    ],
    "category": "İdman"
  },
  {
    "id": "1642",
    "word": "nəhəng boks",
    "forbidden": [
      "əlcək",
      "rinq",
      "zərbə",
      "raund",
      "hakim"
    ],
    "category": "İdman"
  },
  {
    "id": "1643",
    "word": "mini boks",
    "forbidden": [
      "əlcək",
      "rinq",
      "zərbə",
      "raund",
      "hakim"
    ],
    "category": "İdman"
  },
  {
    "id": "1644",
    "word": "məşhur boks",
    "forbidden": [
      "əlcək",
      "rinq",
      "zərbə",
      "raund",
      "hakim"
    ],
    "category": "İdman"
  },
  {
    "id": "1645",
    "word": "nadir boks",
    "forbidden": [
      "əlcək",
      "rinq",
      "zərbə",
      "raund",
      "hakim"
    ],
    "category": "İdman"
  },
  {
    "id": "1646",
    "word": "təbii boks",
    "forbidden": [
      "əlcək",
      "rinq",
      "zərbə",
      "raund",
      "hakim"
    ],
    "category": "İdman"
  },
  {
    "id": "1647",
    "word": "süni boks",
    "forbidden": [
      "əlcək",
      "rinq",
      "zərbə",
      "raund",
      "hakim"
    ],
    "category": "İdman"
  },
  {
    "id": "1648",
    "word": "şəffaf boks",
    "forbidden": [
      "əlcək",
      "rinq",
      "zərbə",
      "raund",
      "hakim"
    ],
    "category": "İdman"
  },
  {
    "id": "1649",
    "word": "qızılı boks",
    "forbidden": [
      "əlcək",
      "rinq",
      "zərbə",
      "raund",
      "hakim"
    ],
    "category": "İdman"
  },
  {
    "id": "1650",
    "word": "gümüşü boks",
    "forbidden": [
      "əlcək",
      "rinq",
      "zərbə",
      "raund",
      "hakim"
    ],
    "category": "İdman"
  },
  {
    "id": "1651",
    "word": "köhnə voleybol",
    "forbidden": [
      "tor",
      "top",
      "servis",
      "set",
      "blok"
    ],
    "category": "İdman"
  },
  {
    "id": "1652",
    "word": "yeni voleybol",
    "forbidden": [
      "tor",
      "top",
      "servis",
      "set",
      "blok"
    ],
    "category": "İdman"
  },
  {
    "id": "1653",
    "word": "böyük voleybol",
    "forbidden": [
      "tor",
      "top",
      "servis",
      "set",
      "blok"
    ],
    "category": "İdman"
  },
  {
    "id": "1654",
    "word": "kiçik voleybol",
    "forbidden": [
      "tor",
      "top",
      "servis",
      "set",
      "blok"
    ],
    "category": "İdman"
  },
  {
    "id": "1655",
    "word": "rəngli voleybol",
    "forbidden": [
      "tor",
      "top",
      "servis",
      "set",
      "blok"
    ],
    "category": "İdman"
  },
  {
    "id": "1656",
    "word": "səssiz voleybol",
    "forbidden": [
      "tor",
      "top",
      "servis",
      "set",
      "blok"
    ],
    "category": "İdman"
  },
  {
    "id": "1657",
    "word": "sürətli voleybol",
    "forbidden": [
      "tor",
      "top",
      "servis",
      "set",
      "blok"
    ],
    "category": "İdman"
  },
  {
    "id": "1658",
    "word": "yavaş voleybol",
    "forbidden": [
      "tor",
      "top",
      "servis",
      "set",
      "blok"
    ],
    "category": "İdman"
  },
  {
    "id": "1659",
    "word": "ağıllı voleybol",
    "forbidden": [
      "tor",
      "top",
      "servis",
      "set",
      "blok"
    ],
    "category": "İdman"
  },
  {
    "id": "1660",
    "word": "qəribə voleybol",
    "forbidden": [
      "tor",
      "top",
      "servis",
      "set",
      "blok"
    ],
    "category": "İdman"
  },
  {
    "id": "1661",
    "word": "gizli voleybol",
    "forbidden": [
      "tor",
      "top",
      "servis",
      "set",
      "blok"
    ],
    "category": "İdman"
  },
  {
    "id": "1662",
    "word": "parlaq voleybol",
    "forbidden": [
      "tor",
      "top",
      "servis",
      "set",
      "blok"
    ],
    "category": "İdman"
  },
  {
    "id": "1663",
    "word": "qaranlıq voleybol",
    "forbidden": [
      "tor",
      "top",
      "servis",
      "set",
      "blok"
    ],
    "category": "İdman"
  },
  {
    "id": "1664",
    "word": "bahalı voleybol",
    "forbidden": [
      "tor",
      "top",
      "servis",
      "set",
      "blok"
    ],
    "category": "İdman"
  },
  {
    "id": "1665",
    "word": "ucuz voleybol",
    "forbidden": [
      "tor",
      "top",
      "servis",
      "set",
      "blok"
    ],
    "category": "İdman"
  },
  {
    "id": "1666",
    "word": "yumşaq voleybol",
    "forbidden": [
      "tor",
      "top",
      "servis",
      "set",
      "blok"
    ],
    "category": "İdman"
  },
  {
    "id": "1667",
    "word": "sərt voleybol",
    "forbidden": [
      "tor",
      "top",
      "servis",
      "set",
      "blok"
    ],
    "category": "İdman"
  },
  {
    "id": "1668",
    "word": "isti voleybol",
    "forbidden": [
      "tor",
      "top",
      "servis",
      "set",
      "blok"
    ],
    "category": "İdman"
  },
  {
    "id": "1669",
    "word": "soyuq voleybol",
    "forbidden": [
      "tor",
      "top",
      "servis",
      "set",
      "blok"
    ],
    "category": "İdman"
  },
  {
    "id": "1670",
    "word": "ağır voleybol",
    "forbidden": [
      "tor",
      "top",
      "servis",
      "set",
      "blok"
    ],
    "category": "İdman"
  },
  {
    "id": "1671",
    "word": "yüngül voleybol",
    "forbidden": [
      "tor",
      "top",
      "servis",
      "set",
      "blok"
    ],
    "category": "İdman"
  },
  {
    "id": "1672",
    "word": "nəhəng voleybol",
    "forbidden": [
      "tor",
      "top",
      "servis",
      "set",
      "blok"
    ],
    "category": "İdman"
  },
  {
    "id": "1673",
    "word": "mini voleybol",
    "forbidden": [
      "tor",
      "top",
      "servis",
      "set",
      "blok"
    ],
    "category": "İdman"
  },
  {
    "id": "1674",
    "word": "məşhur voleybol",
    "forbidden": [
      "tor",
      "top",
      "servis",
      "set",
      "blok"
    ],
    "category": "İdman"
  },
  {
    "id": "1675",
    "word": "nadir voleybol",
    "forbidden": [
      "tor",
      "top",
      "servis",
      "set",
      "blok"
    ],
    "category": "İdman"
  },
  {
    "id": "1676",
    "word": "təbii voleybol",
    "forbidden": [
      "tor",
      "top",
      "servis",
      "set",
      "blok"
    ],
    "category": "İdman"
  },
  {
    "id": "1677",
    "word": "süni voleybol",
    "forbidden": [
      "tor",
      "top",
      "servis",
      "set",
      "blok"
    ],
    "category": "İdman"
  },
  {
    "id": "1678",
    "word": "şəffaf voleybol",
    "forbidden": [
      "tor",
      "top",
      "servis",
      "set",
      "blok"
    ],
    "category": "İdman"
  },
  {
    "id": "1679",
    "word": "qızılı voleybol",
    "forbidden": [
      "tor",
      "top",
      "servis",
      "set",
      "blok"
    ],
    "category": "İdman"
  },
  {
    "id": "1680",
    "word": "gümüşü voleybol",
    "forbidden": [
      "tor",
      "top",
      "servis",
      "set",
      "blok"
    ],
    "category": "İdman"
  },
  {
    "id": "1681",
    "word": "köhnə şahmat",
    "forbidden": [
      "şah",
      "mat",
      "fiqur",
      "taxta",
      "vəzir"
    ],
    "category": "İdman"
  },
  {
    "id": "1682",
    "word": "yeni şahmat",
    "forbidden": [
      "şah",
      "mat",
      "fiqur",
      "taxta",
      "vəzir"
    ],
    "category": "İdman"
  },
  {
    "id": "1683",
    "word": "böyük şahmat",
    "forbidden": [
      "şah",
      "mat",
      "fiqur",
      "taxta",
      "vəzir"
    ],
    "category": "İdman"
  },
  {
    "id": "1684",
    "word": "kiçik şahmat",
    "forbidden": [
      "şah",
      "mat",
      "fiqur",
      "taxta",
      "vəzir"
    ],
    "category": "İdman"
  },
  {
    "id": "1685",
    "word": "rəngli şahmat",
    "forbidden": [
      "şah",
      "mat",
      "fiqur",
      "taxta",
      "vəzir"
    ],
    "category": "İdman"
  },
  {
    "id": "1686",
    "word": "səssiz şahmat",
    "forbidden": [
      "şah",
      "mat",
      "fiqur",
      "taxta",
      "vəzir"
    ],
    "category": "İdman"
  },
  {
    "id": "1687",
    "word": "sürətli şahmat",
    "forbidden": [
      "şah",
      "mat",
      "fiqur",
      "taxta",
      "vəzir"
    ],
    "category": "İdman"
  },
  {
    "id": "1688",
    "word": "yavaş şahmat",
    "forbidden": [
      "şah",
      "mat",
      "fiqur",
      "taxta",
      "vəzir"
    ],
    "category": "İdman"
  },
  {
    "id": "1689",
    "word": "ağıllı şahmat",
    "forbidden": [
      "şah",
      "mat",
      "fiqur",
      "taxta",
      "vəzir"
    ],
    "category": "İdman"
  },
  {
    "id": "1690",
    "word": "qəribə şahmat",
    "forbidden": [
      "şah",
      "mat",
      "fiqur",
      "taxta",
      "vəzir"
    ],
    "category": "İdman"
  },
  {
    "id": "1691",
    "word": "gizli şahmat",
    "forbidden": [
      "şah",
      "mat",
      "fiqur",
      "taxta",
      "vəzir"
    ],
    "category": "İdman"
  },
  {
    "id": "1692",
    "word": "parlaq şahmat",
    "forbidden": [
      "şah",
      "mat",
      "fiqur",
      "taxta",
      "vəzir"
    ],
    "category": "İdman"
  },
  {
    "id": "1693",
    "word": "qaranlıq şahmat",
    "forbidden": [
      "şah",
      "mat",
      "fiqur",
      "taxta",
      "vəzir"
    ],
    "category": "İdman"
  },
  {
    "id": "1694",
    "word": "bahalı şahmat",
    "forbidden": [
      "şah",
      "mat",
      "fiqur",
      "taxta",
      "vəzir"
    ],
    "category": "İdman"
  },
  {
    "id": "1695",
    "word": "ucuz şahmat",
    "forbidden": [
      "şah",
      "mat",
      "fiqur",
      "taxta",
      "vəzir"
    ],
    "category": "İdman"
  },
  {
    "id": "1696",
    "word": "yumşaq şahmat",
    "forbidden": [
      "şah",
      "mat",
      "fiqur",
      "taxta",
      "vəzir"
    ],
    "category": "İdman"
  },
  {
    "id": "1697",
    "word": "sərt şahmat",
    "forbidden": [
      "şah",
      "mat",
      "fiqur",
      "taxta",
      "vəzir"
    ],
    "category": "İdman"
  },
  {
    "id": "1698",
    "word": "isti şahmat",
    "forbidden": [
      "şah",
      "mat",
      "fiqur",
      "taxta",
      "vəzir"
    ],
    "category": "İdman"
  },
  {
    "id": "1699",
    "word": "soyuq şahmat",
    "forbidden": [
      "şah",
      "mat",
      "fiqur",
      "taxta",
      "vəzir"
    ],
    "category": "İdman"
  },
  {
    "id": "1700",
    "word": "ağır şahmat",
    "forbidden": [
      "şah",
      "mat",
      "fiqur",
      "taxta",
      "vəzir"
    ],
    "category": "İdman"
  },
  {
    "id": "1701",
    "word": "yüngül şahmat",
    "forbidden": [
      "şah",
      "mat",
      "fiqur",
      "taxta",
      "vəzir"
    ],
    "category": "İdman"
  },
  {
    "id": "1702",
    "word": "nəhəng şahmat",
    "forbidden": [
      "şah",
      "mat",
      "fiqur",
      "taxta",
      "vəzir"
    ],
    "category": "İdman"
  },
  {
    "id": "1703",
    "word": "mini şahmat",
    "forbidden": [
      "şah",
      "mat",
      "fiqur",
      "taxta",
      "vəzir"
    ],
    "category": "İdman"
  },
  {
    "id": "1704",
    "word": "məşhur şahmat",
    "forbidden": [
      "şah",
      "mat",
      "fiqur",
      "taxta",
      "vəzir"
    ],
    "category": "İdman"
  },
  {
    "id": "1705",
    "word": "nadir şahmat",
    "forbidden": [
      "şah",
      "mat",
      "fiqur",
      "taxta",
      "vəzir"
    ],
    "category": "İdman"
  },
  {
    "id": "1706",
    "word": "təbii şahmat",
    "forbidden": [
      "şah",
      "mat",
      "fiqur",
      "taxta",
      "vəzir"
    ],
    "category": "İdman"
  },
  {
    "id": "1707",
    "word": "süni şahmat",
    "forbidden": [
      "şah",
      "mat",
      "fiqur",
      "taxta",
      "vəzir"
    ],
    "category": "İdman"
  },
  {
    "id": "1708",
    "word": "şəffaf şahmat",
    "forbidden": [
      "şah",
      "mat",
      "fiqur",
      "taxta",
      "vəzir"
    ],
    "category": "İdman"
  },
  {
    "id": "1709",
    "word": "qızılı şahmat",
    "forbidden": [
      "şah",
      "mat",
      "fiqur",
      "taxta",
      "vəzir"
    ],
    "category": "İdman"
  },
  {
    "id": "1710",
    "word": "gümüşü şahmat",
    "forbidden": [
      "şah",
      "mat",
      "fiqur",
      "taxta",
      "vəzir"
    ],
    "category": "İdman"
  },
  {
    "id": "1711",
    "word": "köhnə qaçış",
    "forbidden": [
      "marafon",
      "sürət",
      "ayaqqabı",
      "məsafə",
      "start"
    ],
    "category": "İdman"
  },
  {
    "id": "1712",
    "word": "yeni qaçış",
    "forbidden": [
      "marafon",
      "sürət",
      "ayaqqabı",
      "məsafə",
      "start"
    ],
    "category": "İdman"
  },
  {
    "id": "1713",
    "word": "böyük qaçış",
    "forbidden": [
      "marafon",
      "sürət",
      "ayaqqabı",
      "məsafə",
      "start"
    ],
    "category": "İdman"
  },
  {
    "id": "1714",
    "word": "kiçik qaçış",
    "forbidden": [
      "marafon",
      "sürət",
      "ayaqqabı",
      "məsafə",
      "start"
    ],
    "category": "İdman"
  },
  {
    "id": "1715",
    "word": "rəngli qaçış",
    "forbidden": [
      "marafon",
      "sürət",
      "ayaqqabı",
      "məsafə",
      "start"
    ],
    "category": "İdman"
  },
  {
    "id": "1716",
    "word": "səssiz qaçış",
    "forbidden": [
      "marafon",
      "sürət",
      "ayaqqabı",
      "məsafə",
      "start"
    ],
    "category": "İdman"
  },
  {
    "id": "1717",
    "word": "sürətli qaçış",
    "forbidden": [
      "marafon",
      "sürət",
      "ayaqqabı",
      "məsafə",
      "start"
    ],
    "category": "İdman"
  },
  {
    "id": "1718",
    "word": "yavaş qaçış",
    "forbidden": [
      "marafon",
      "sürət",
      "ayaqqabı",
      "məsafə",
      "start"
    ],
    "category": "İdman"
  },
  {
    "id": "1719",
    "word": "ağıllı qaçış",
    "forbidden": [
      "marafon",
      "sürət",
      "ayaqqabı",
      "məsafə",
      "start"
    ],
    "category": "İdman"
  },
  {
    "id": "1720",
    "word": "qəribə qaçış",
    "forbidden": [
      "marafon",
      "sürət",
      "ayaqqabı",
      "məsafə",
      "start"
    ],
    "category": "İdman"
  },
  {
    "id": "1721",
    "word": "gizli qaçış",
    "forbidden": [
      "marafon",
      "sürət",
      "ayaqqabı",
      "məsafə",
      "start"
    ],
    "category": "İdman"
  },
  {
    "id": "1722",
    "word": "parlaq qaçış",
    "forbidden": [
      "marafon",
      "sürət",
      "ayaqqabı",
      "məsafə",
      "start"
    ],
    "category": "İdman"
  },
  {
    "id": "1723",
    "word": "qaranlıq qaçış",
    "forbidden": [
      "marafon",
      "sürət",
      "ayaqqabı",
      "məsafə",
      "start"
    ],
    "category": "İdman"
  },
  {
    "id": "1724",
    "word": "bahalı qaçış",
    "forbidden": [
      "marafon",
      "sürət",
      "ayaqqabı",
      "məsafə",
      "start"
    ],
    "category": "İdman"
  },
  {
    "id": "1725",
    "word": "ucuz qaçış",
    "forbidden": [
      "marafon",
      "sürət",
      "ayaqqabı",
      "məsafə",
      "start"
    ],
    "category": "İdman"
  },
  {
    "id": "1726",
    "word": "yumşaq qaçış",
    "forbidden": [
      "marafon",
      "sürət",
      "ayaqqabı",
      "məsafə",
      "start"
    ],
    "category": "İdman"
  },
  {
    "id": "1727",
    "word": "sərt qaçış",
    "forbidden": [
      "marafon",
      "sürət",
      "ayaqqabı",
      "məsafə",
      "start"
    ],
    "category": "İdman"
  },
  {
    "id": "1728",
    "word": "isti qaçış",
    "forbidden": [
      "marafon",
      "sürət",
      "ayaqqabı",
      "məsafə",
      "start"
    ],
    "category": "İdman"
  },
  {
    "id": "1729",
    "word": "soyuq qaçış",
    "forbidden": [
      "marafon",
      "sürət",
      "ayaqqabı",
      "məsafə",
      "start"
    ],
    "category": "İdman"
  },
  {
    "id": "1730",
    "word": "ağır qaçış",
    "forbidden": [
      "marafon",
      "sürət",
      "ayaqqabı",
      "məsafə",
      "start"
    ],
    "category": "İdman"
  },
  {
    "id": "1731",
    "word": "yüngül qaçış",
    "forbidden": [
      "marafon",
      "sürət",
      "ayaqqabı",
      "məsafə",
      "start"
    ],
    "category": "İdman"
  },
  {
    "id": "1732",
    "word": "nəhəng qaçış",
    "forbidden": [
      "marafon",
      "sürət",
      "ayaqqabı",
      "məsafə",
      "start"
    ],
    "category": "İdman"
  },
  {
    "id": "1733",
    "word": "mini qaçış",
    "forbidden": [
      "marafon",
      "sürət",
      "ayaqqabı",
      "məsafə",
      "start"
    ],
    "category": "İdman"
  },
  {
    "id": "1734",
    "word": "məşhur qaçış",
    "forbidden": [
      "marafon",
      "sürət",
      "ayaqqabı",
      "məsafə",
      "start"
    ],
    "category": "İdman"
  },
  {
    "id": "1735",
    "word": "nadir qaçış",
    "forbidden": [
      "marafon",
      "sürət",
      "ayaqqabı",
      "məsafə",
      "start"
    ],
    "category": "İdman"
  },
  {
    "id": "1736",
    "word": "təbii qaçış",
    "forbidden": [
      "marafon",
      "sürət",
      "ayaqqabı",
      "məsafə",
      "start"
    ],
    "category": "İdman"
  },
  {
    "id": "1737",
    "word": "süni qaçış",
    "forbidden": [
      "marafon",
      "sürət",
      "ayaqqabı",
      "məsafə",
      "start"
    ],
    "category": "İdman"
  },
  {
    "id": "1738",
    "word": "şəffaf qaçış",
    "forbidden": [
      "marafon",
      "sürət",
      "ayaqqabı",
      "məsafə",
      "start"
    ],
    "category": "İdman"
  },
  {
    "id": "1739",
    "word": "qızılı qaçış",
    "forbidden": [
      "marafon",
      "sürət",
      "ayaqqabı",
      "məsafə",
      "start"
    ],
    "category": "İdman"
  },
  {
    "id": "1740",
    "word": "gümüşü qaçış",
    "forbidden": [
      "marafon",
      "sürət",
      "ayaqqabı",
      "məsafə",
      "start"
    ],
    "category": "İdman"
  },
  {
    "id": "1741",
    "word": "köhnə velosiped",
    "forbidden": [
      "pedal",
      "təkər",
      "dəbilqə",
      "zəncir",
      "yol"
    ],
    "category": "İdman"
  },
  {
    "id": "1742",
    "word": "yeni velosiped",
    "forbidden": [
      "pedal",
      "təkər",
      "dəbilqə",
      "zəncir",
      "yol"
    ],
    "category": "İdman"
  },
  {
    "id": "1743",
    "word": "böyük velosiped",
    "forbidden": [
      "pedal",
      "təkər",
      "dəbilqə",
      "zəncir",
      "yol"
    ],
    "category": "İdman"
  },
  {
    "id": "1744",
    "word": "kiçik velosiped",
    "forbidden": [
      "pedal",
      "təkər",
      "dəbilqə",
      "zəncir",
      "yol"
    ],
    "category": "İdman"
  },
  {
    "id": "1745",
    "word": "rəngli velosiped",
    "forbidden": [
      "pedal",
      "təkər",
      "dəbilqə",
      "zəncir",
      "yol"
    ],
    "category": "İdman"
  },
  {
    "id": "1746",
    "word": "səssiz velosiped",
    "forbidden": [
      "pedal",
      "təkər",
      "dəbilqə",
      "zəncir",
      "yol"
    ],
    "category": "İdman"
  },
  {
    "id": "1747",
    "word": "sürətli velosiped",
    "forbidden": [
      "pedal",
      "təkər",
      "dəbilqə",
      "zəncir",
      "yol"
    ],
    "category": "İdman"
  },
  {
    "id": "1748",
    "word": "yavaş velosiped",
    "forbidden": [
      "pedal",
      "təkər",
      "dəbilqə",
      "zəncir",
      "yol"
    ],
    "category": "İdman"
  },
  {
    "id": "1749",
    "word": "ağıllı velosiped",
    "forbidden": [
      "pedal",
      "təkər",
      "dəbilqə",
      "zəncir",
      "yol"
    ],
    "category": "İdman"
  },
  {
    "id": "1750",
    "word": "qəribə velosiped",
    "forbidden": [
      "pedal",
      "təkər",
      "dəbilqə",
      "zəncir",
      "yol"
    ],
    "category": "İdman"
  },
  {
    "id": "1751",
    "word": "gizli velosiped",
    "forbidden": [
      "pedal",
      "təkər",
      "dəbilqə",
      "zəncir",
      "yol"
    ],
    "category": "İdman"
  },
  {
    "id": "1752",
    "word": "parlaq velosiped",
    "forbidden": [
      "pedal",
      "təkər",
      "dəbilqə",
      "zəncir",
      "yol"
    ],
    "category": "İdman"
  },
  {
    "id": "1753",
    "word": "qaranlıq velosiped",
    "forbidden": [
      "pedal",
      "təkər",
      "dəbilqə",
      "zəncir",
      "yol"
    ],
    "category": "İdman"
  },
  {
    "id": "1754",
    "word": "bahalı velosiped",
    "forbidden": [
      "pedal",
      "təkər",
      "dəbilqə",
      "zəncir",
      "yol"
    ],
    "category": "İdman"
  },
  {
    "id": "1755",
    "word": "ucuz velosiped",
    "forbidden": [
      "pedal",
      "təkər",
      "dəbilqə",
      "zəncir",
      "yol"
    ],
    "category": "İdman"
  },
  {
    "id": "1756",
    "word": "yumşaq velosiped",
    "forbidden": [
      "pedal",
      "təkər",
      "dəbilqə",
      "zəncir",
      "yol"
    ],
    "category": "İdman"
  },
  {
    "id": "1757",
    "word": "sərt velosiped",
    "forbidden": [
      "pedal",
      "təkər",
      "dəbilqə",
      "zəncir",
      "yol"
    ],
    "category": "İdman"
  },
  {
    "id": "1758",
    "word": "isti velosiped",
    "forbidden": [
      "pedal",
      "təkər",
      "dəbilqə",
      "zəncir",
      "yol"
    ],
    "category": "İdman"
  },
  {
    "id": "1759",
    "word": "soyuq velosiped",
    "forbidden": [
      "pedal",
      "təkər",
      "dəbilqə",
      "zəncir",
      "yol"
    ],
    "category": "İdman"
  },
  {
    "id": "1760",
    "word": "ağır velosiped",
    "forbidden": [
      "pedal",
      "təkər",
      "dəbilqə",
      "zəncir",
      "yol"
    ],
    "category": "İdman"
  },
  {
    "id": "1761",
    "word": "yüngül velosiped",
    "forbidden": [
      "pedal",
      "təkər",
      "dəbilqə",
      "zəncir",
      "yol"
    ],
    "category": "İdman"
  },
  {
    "id": "1762",
    "word": "nəhəng velosiped",
    "forbidden": [
      "pedal",
      "təkər",
      "dəbilqə",
      "zəncir",
      "yol"
    ],
    "category": "İdman"
  },
  {
    "id": "1763",
    "word": "mini velosiped",
    "forbidden": [
      "pedal",
      "təkər",
      "dəbilqə",
      "zəncir",
      "yol"
    ],
    "category": "İdman"
  },
  {
    "id": "1764",
    "word": "məşhur velosiped",
    "forbidden": [
      "pedal",
      "təkər",
      "dəbilqə",
      "zəncir",
      "yol"
    ],
    "category": "İdman"
  },
  {
    "id": "1765",
    "word": "nadir velosiped",
    "forbidden": [
      "pedal",
      "təkər",
      "dəbilqə",
      "zəncir",
      "yol"
    ],
    "category": "İdman"
  },
  {
    "id": "1766",
    "word": "təbii velosiped",
    "forbidden": [
      "pedal",
      "təkər",
      "dəbilqə",
      "zəncir",
      "yol"
    ],
    "category": "İdman"
  },
  {
    "id": "1767",
    "word": "süni velosiped",
    "forbidden": [
      "pedal",
      "təkər",
      "dəbilqə",
      "zəncir",
      "yol"
    ],
    "category": "İdman"
  },
  {
    "id": "1768",
    "word": "şəffaf velosiped",
    "forbidden": [
      "pedal",
      "təkər",
      "dəbilqə",
      "zəncir",
      "yol"
    ],
    "category": "İdman"
  },
  {
    "id": "1769",
    "word": "qızılı velosiped",
    "forbidden": [
      "pedal",
      "təkər",
      "dəbilqə",
      "zəncir",
      "yol"
    ],
    "category": "İdman"
  },
  {
    "id": "1770",
    "word": "gümüşü velosiped",
    "forbidden": [
      "pedal",
      "təkər",
      "dəbilqə",
      "zəncir",
      "yol"
    ],
    "category": "İdman"
  },
  {
    "id": "1771",
    "word": "köhnə xizək",
    "forbidden": [
      "qar",
      "dağ",
      "çubuq",
      "yamac",
      "qış"
    ],
    "category": "İdman"
  },
  {
    "id": "1772",
    "word": "yeni xizək",
    "forbidden": [
      "qar",
      "dağ",
      "çubuq",
      "yamac",
      "qış"
    ],
    "category": "İdman"
  },
  {
    "id": "1773",
    "word": "böyük xizək",
    "forbidden": [
      "qar",
      "dağ",
      "çubuq",
      "yamac",
      "qış"
    ],
    "category": "İdman"
  },
  {
    "id": "1774",
    "word": "kiçik xizək",
    "forbidden": [
      "qar",
      "dağ",
      "çubuq",
      "yamac",
      "qış"
    ],
    "category": "İdman"
  },
  {
    "id": "1775",
    "word": "rəngli xizək",
    "forbidden": [
      "qar",
      "dağ",
      "çubuq",
      "yamac",
      "qış"
    ],
    "category": "İdman"
  },
  {
    "id": "1776",
    "word": "səssiz xizək",
    "forbidden": [
      "qar",
      "dağ",
      "çubuq",
      "yamac",
      "qış"
    ],
    "category": "İdman"
  },
  {
    "id": "1777",
    "word": "sürətli xizək",
    "forbidden": [
      "qar",
      "dağ",
      "çubuq",
      "yamac",
      "qış"
    ],
    "category": "İdman"
  },
  {
    "id": "1778",
    "word": "yavaş xizək",
    "forbidden": [
      "qar",
      "dağ",
      "çubuq",
      "yamac",
      "qış"
    ],
    "category": "İdman"
  },
  {
    "id": "1779",
    "word": "ağıllı xizək",
    "forbidden": [
      "qar",
      "dağ",
      "çubuq",
      "yamac",
      "qış"
    ],
    "category": "İdman"
  },
  {
    "id": "1780",
    "word": "qəribə xizək",
    "forbidden": [
      "qar",
      "dağ",
      "çubuq",
      "yamac",
      "qış"
    ],
    "category": "İdman"
  },
  {
    "id": "1781",
    "word": "gizli xizək",
    "forbidden": [
      "qar",
      "dağ",
      "çubuq",
      "yamac",
      "qış"
    ],
    "category": "İdman"
  },
  {
    "id": "1782",
    "word": "parlaq xizək",
    "forbidden": [
      "qar",
      "dağ",
      "çubuq",
      "yamac",
      "qış"
    ],
    "category": "İdman"
  },
  {
    "id": "1783",
    "word": "qaranlıq xizək",
    "forbidden": [
      "qar",
      "dağ",
      "çubuq",
      "yamac",
      "qış"
    ],
    "category": "İdman"
  },
  {
    "id": "1784",
    "word": "bahalı xizək",
    "forbidden": [
      "qar",
      "dağ",
      "çubuq",
      "yamac",
      "qış"
    ],
    "category": "İdman"
  },
  {
    "id": "1785",
    "word": "ucuz xizək",
    "forbidden": [
      "qar",
      "dağ",
      "çubuq",
      "yamac",
      "qış"
    ],
    "category": "İdman"
  },
  {
    "id": "1786",
    "word": "yumşaq xizək",
    "forbidden": [
      "qar",
      "dağ",
      "çubuq",
      "yamac",
      "qış"
    ],
    "category": "İdman"
  },
  {
    "id": "1787",
    "word": "sərt xizək",
    "forbidden": [
      "qar",
      "dağ",
      "çubuq",
      "yamac",
      "qış"
    ],
    "category": "İdman"
  },
  {
    "id": "1788",
    "word": "isti xizək",
    "forbidden": [
      "qar",
      "dağ",
      "çubuq",
      "yamac",
      "qış"
    ],
    "category": "İdman"
  },
  {
    "id": "1789",
    "word": "soyuq xizək",
    "forbidden": [
      "qar",
      "dağ",
      "çubuq",
      "yamac",
      "qış"
    ],
    "category": "İdman"
  },
  {
    "id": "1790",
    "word": "ağır xizək",
    "forbidden": [
      "qar",
      "dağ",
      "çubuq",
      "yamac",
      "qış"
    ],
    "category": "İdman"
  },
  {
    "id": "1791",
    "word": "yüngül xizək",
    "forbidden": [
      "qar",
      "dağ",
      "çubuq",
      "yamac",
      "qış"
    ],
    "category": "İdman"
  },
  {
    "id": "1792",
    "word": "nəhəng xizək",
    "forbidden": [
      "qar",
      "dağ",
      "çubuq",
      "yamac",
      "qış"
    ],
    "category": "İdman"
  },
  {
    "id": "1793",
    "word": "mini xizək",
    "forbidden": [
      "qar",
      "dağ",
      "çubuq",
      "yamac",
      "qış"
    ],
    "category": "İdman"
  },
  {
    "id": "1794",
    "word": "məşhur xizək",
    "forbidden": [
      "qar",
      "dağ",
      "çubuq",
      "yamac",
      "qış"
    ],
    "category": "İdman"
  },
  {
    "id": "1795",
    "word": "nadir xizək",
    "forbidden": [
      "qar",
      "dağ",
      "çubuq",
      "yamac",
      "qış"
    ],
    "category": "İdman"
  },
  {
    "id": "1796",
    "word": "təbii xizək",
    "forbidden": [
      "qar",
      "dağ",
      "çubuq",
      "yamac",
      "qış"
    ],
    "category": "İdman"
  },
  {
    "id": "1797",
    "word": "süni xizək",
    "forbidden": [
      "qar",
      "dağ",
      "çubuq",
      "yamac",
      "qış"
    ],
    "category": "İdman"
  },
  {
    "id": "1798",
    "word": "şəffaf xizək",
    "forbidden": [
      "qar",
      "dağ",
      "çubuq",
      "yamac",
      "qış"
    ],
    "category": "İdman"
  },
  {
    "id": "1799",
    "word": "qızılı xizək",
    "forbidden": [
      "qar",
      "dağ",
      "çubuq",
      "yamac",
      "qış"
    ],
    "category": "İdman"
  },
  {
    "id": "1800",
    "word": "gümüşü xizək",
    "forbidden": [
      "qar",
      "dağ",
      "çubuq",
      "yamac",
      "qış"
    ],
    "category": "İdman"
  },
  {
    "id": "1801",
    "word": "köhnə dağ",
    "forbidden": [
      "zirvə",
      "yamac",
      "qaya",
      "dırmanmaq",
      "qar"
    ],
    "category": "Təbiət və coğrafiya"
  },
  {
    "id": "1802",
    "word": "yeni dağ",
    "forbidden": [
      "zirvə",
      "yamac",
      "qaya",
      "dırmanmaq",
      "qar"
    ],
    "category": "Təbiət və coğrafiya"
  },
  {
    "id": "1803",
    "word": "böyük dağ",
    "forbidden": [
      "zirvə",
      "yamac",
      "qaya",
      "dırmanmaq",
      "qar"
    ],
    "category": "Təbiət və coğrafiya"
  },
  {
    "id": "1804",
    "word": "kiçik dağ",
    "forbidden": [
      "zirvə",
      "yamac",
      "qaya",
      "dırmanmaq",
      "qar"
    ],
    "category": "Təbiət və coğrafiya"
  },
  {
    "id": "1805",
    "word": "rəngli dağ",
    "forbidden": [
      "zirvə",
      "yamac",
      "qaya",
      "dırmanmaq",
      "qar"
    ],
    "category": "Təbiət və coğrafiya"
  },
  {
    "id": "1806",
    "word": "səssiz dağ",
    "forbidden": [
      "zirvə",
      "yamac",
      "qaya",
      "dırmanmaq",
      "qar"
    ],
    "category": "Təbiət və coğrafiya"
  },
  {
    "id": "1807",
    "word": "sürətli dağ",
    "forbidden": [
      "zirvə",
      "yamac",
      "qaya",
      "dırmanmaq",
      "qar"
    ],
    "category": "Təbiət və coğrafiya"
  },
  {
    "id": "1808",
    "word": "yavaş dağ",
    "forbidden": [
      "zirvə",
      "yamac",
      "qaya",
      "dırmanmaq",
      "qar"
    ],
    "category": "Təbiət və coğrafiya"
  },
  {
    "id": "1809",
    "word": "ağıllı dağ",
    "forbidden": [
      "zirvə",
      "yamac",
      "qaya",
      "dırmanmaq",
      "qar"
    ],
    "category": "Təbiət və coğrafiya"
  },
  {
    "id": "1810",
    "word": "qəribə dağ",
    "forbidden": [
      "zirvə",
      "yamac",
      "qaya",
      "dırmanmaq",
      "qar"
    ],
    "category": "Təbiət və coğrafiya"
  },
  {
    "id": "1811",
    "word": "gizli dağ",
    "forbidden": [
      "zirvə",
      "yamac",
      "qaya",
      "dırmanmaq",
      "qar"
    ],
    "category": "Təbiət və coğrafiya"
  },
  {
    "id": "1812",
    "word": "parlaq dağ",
    "forbidden": [
      "zirvə",
      "yamac",
      "qaya",
      "dırmanmaq",
      "qar"
    ],
    "category": "Təbiət və coğrafiya"
  },
  {
    "id": "1813",
    "word": "qaranlıq dağ",
    "forbidden": [
      "zirvə",
      "yamac",
      "qaya",
      "dırmanmaq",
      "qar"
    ],
    "category": "Təbiət və coğrafiya"
  },
  {
    "id": "1814",
    "word": "bahalı dağ",
    "forbidden": [
      "zirvə",
      "yamac",
      "qaya",
      "dırmanmaq",
      "qar"
    ],
    "category": "Təbiət və coğrafiya"
  },
  {
    "id": "1815",
    "word": "ucuz dağ",
    "forbidden": [
      "zirvə",
      "yamac",
      "qaya",
      "dırmanmaq",
      "qar"
    ],
    "category": "Təbiət və coğrafiya"
  },
  {
    "id": "1816",
    "word": "yumşaq dağ",
    "forbidden": [
      "zirvə",
      "yamac",
      "qaya",
      "dırmanmaq",
      "qar"
    ],
    "category": "Təbiət və coğrafiya"
  },
  {
    "id": "1817",
    "word": "sərt dağ",
    "forbidden": [
      "zirvə",
      "yamac",
      "qaya",
      "dırmanmaq",
      "qar"
    ],
    "category": "Təbiət və coğrafiya"
  },
  {
    "id": "1818",
    "word": "isti dağ",
    "forbidden": [
      "zirvə",
      "yamac",
      "qaya",
      "dırmanmaq",
      "qar"
    ],
    "category": "Təbiət və coğrafiya"
  },
  {
    "id": "1819",
    "word": "soyuq dağ",
    "forbidden": [
      "zirvə",
      "yamac",
      "qaya",
      "dırmanmaq",
      "qar"
    ],
    "category": "Təbiət və coğrafiya"
  },
  {
    "id": "1820",
    "word": "ağır dağ",
    "forbidden": [
      "zirvə",
      "yamac",
      "qaya",
      "dırmanmaq",
      "qar"
    ],
    "category": "Təbiət və coğrafiya"
  },
  {
    "id": "1821",
    "word": "yüngül dağ",
    "forbidden": [
      "zirvə",
      "yamac",
      "qaya",
      "dırmanmaq",
      "qar"
    ],
    "category": "Təbiət və coğrafiya"
  },
  {
    "id": "1822",
    "word": "nəhəng dağ",
    "forbidden": [
      "zirvə",
      "yamac",
      "qaya",
      "dırmanmaq",
      "qar"
    ],
    "category": "Təbiət və coğrafiya"
  },
  {
    "id": "1823",
    "word": "mini dağ",
    "forbidden": [
      "zirvə",
      "yamac",
      "qaya",
      "dırmanmaq",
      "qar"
    ],
    "category": "Təbiət və coğrafiya"
  },
  {
    "id": "1824",
    "word": "məşhur dağ",
    "forbidden": [
      "zirvə",
      "yamac",
      "qaya",
      "dırmanmaq",
      "qar"
    ],
    "category": "Təbiət və coğrafiya"
  },
  {
    "id": "1825",
    "word": "nadir dağ",
    "forbidden": [
      "zirvə",
      "yamac",
      "qaya",
      "dırmanmaq",
      "qar"
    ],
    "category": "Təbiət və coğrafiya"
  },
  {
    "id": "1826",
    "word": "təbii dağ",
    "forbidden": [
      "zirvə",
      "yamac",
      "qaya",
      "dırmanmaq",
      "qar"
    ],
    "category": "Təbiət və coğrafiya"
  },
  {
    "id": "1827",
    "word": "süni dağ",
    "forbidden": [
      "zirvə",
      "yamac",
      "qaya",
      "dırmanmaq",
      "qar"
    ],
    "category": "Təbiət və coğrafiya"
  },
  {
    "id": "1828",
    "word": "şəffaf dağ",
    "forbidden": [
      "zirvə",
      "yamac",
      "qaya",
      "dırmanmaq",
      "qar"
    ],
    "category": "Təbiət və coğrafiya"
  },
  {
    "id": "1829",
    "word": "qızılı dağ",
    "forbidden": [
      "zirvə",
      "yamac",
      "qaya",
      "dırmanmaq",
      "qar"
    ],
    "category": "Təbiət və coğrafiya"
  },
  {
    "id": "1830",
    "word": "gümüşü dağ",
    "forbidden": [
      "zirvə",
      "yamac",
      "qaya",
      "dırmanmaq",
      "qar"
    ],
    "category": "Təbiət və coğrafiya"
  },
  {
    "id": "1831",
    "word": "köhnə okean",
    "forbidden": [
      "su",
      "dalğa",
      "duz",
      "dəniz",
      "dərinlik"
    ],
    "category": "Təbiət və coğrafiya"
  },
  {
    "id": "1832",
    "word": "yeni okean",
    "forbidden": [
      "su",
      "dalğa",
      "duz",
      "dəniz",
      "dərinlik"
    ],
    "category": "Təbiət və coğrafiya"
  },
  {
    "id": "1833",
    "word": "böyük okean",
    "forbidden": [
      "su",
      "dalğa",
      "duz",
      "dəniz",
      "dərinlik"
    ],
    "category": "Təbiət və coğrafiya"
  },
  {
    "id": "1834",
    "word": "kiçik okean",
    "forbidden": [
      "su",
      "dalğa",
      "duz",
      "dəniz",
      "dərinlik"
    ],
    "category": "Təbiət və coğrafiya"
  },
  {
    "id": "1835",
    "word": "rəngli okean",
    "forbidden": [
      "su",
      "dalğa",
      "duz",
      "dəniz",
      "dərinlik"
    ],
    "category": "Təbiət və coğrafiya"
  },
  {
    "id": "1836",
    "word": "səssiz okean",
    "forbidden": [
      "su",
      "dalğa",
      "duz",
      "dəniz",
      "dərinlik"
    ],
    "category": "Təbiət və coğrafiya"
  },
  {
    "id": "1837",
    "word": "sürətli okean",
    "forbidden": [
      "su",
      "dalğa",
      "duz",
      "dəniz",
      "dərinlik"
    ],
    "category": "Təbiət və coğrafiya"
  },
  {
    "id": "1838",
    "word": "yavaş okean",
    "forbidden": [
      "su",
      "dalğa",
      "duz",
      "dəniz",
      "dərinlik"
    ],
    "category": "Təbiət və coğrafiya"
  },
  {
    "id": "1839",
    "word": "ağıllı okean",
    "forbidden": [
      "su",
      "dalğa",
      "duz",
      "dəniz",
      "dərinlik"
    ],
    "category": "Təbiət və coğrafiya"
  },
  {
    "id": "1840",
    "word": "qəribə okean",
    "forbidden": [
      "su",
      "dalğa",
      "duz",
      "dəniz",
      "dərinlik"
    ],
    "category": "Təbiət və coğrafiya"
  },
  {
    "id": "1841",
    "word": "gizli okean",
    "forbidden": [
      "su",
      "dalğa",
      "duz",
      "dəniz",
      "dərinlik"
    ],
    "category": "Təbiət və coğrafiya"
  },
  {
    "id": "1842",
    "word": "parlaq okean",
    "forbidden": [
      "su",
      "dalğa",
      "duz",
      "dəniz",
      "dərinlik"
    ],
    "category": "Təbiət və coğrafiya"
  },
  {
    "id": "1843",
    "word": "qaranlıq okean",
    "forbidden": [
      "su",
      "dalğa",
      "duz",
      "dəniz",
      "dərinlik"
    ],
    "category": "Təbiət və coğrafiya"
  },
  {
    "id": "1844",
    "word": "bahalı okean",
    "forbidden": [
      "su",
      "dalğa",
      "duz",
      "dəniz",
      "dərinlik"
    ],
    "category": "Təbiət və coğrafiya"
  },
  {
    "id": "1845",
    "word": "ucuz okean",
    "forbidden": [
      "su",
      "dalğa",
      "duz",
      "dəniz",
      "dərinlik"
    ],
    "category": "Təbiət və coğrafiya"
  },
  {
    "id": "1846",
    "word": "yumşaq okean",
    "forbidden": [
      "su",
      "dalğa",
      "duz",
      "dəniz",
      "dərinlik"
    ],
    "category": "Təbiət və coğrafiya"
  },
  {
    "id": "1847",
    "word": "sərt okean",
    "forbidden": [
      "su",
      "dalğa",
      "duz",
      "dəniz",
      "dərinlik"
    ],
    "category": "Təbiət və coğrafiya"
  },
  {
    "id": "1848",
    "word": "isti okean",
    "forbidden": [
      "su",
      "dalğa",
      "duz",
      "dəniz",
      "dərinlik"
    ],
    "category": "Təbiət və coğrafiya"
  },
  {
    "id": "1849",
    "word": "soyuq okean",
    "forbidden": [
      "su",
      "dalğa",
      "duz",
      "dəniz",
      "dərinlik"
    ],
    "category": "Təbiət və coğrafiya"
  },
  {
    "id": "1850",
    "word": "ağır okean",
    "forbidden": [
      "su",
      "dalğa",
      "duz",
      "dəniz",
      "dərinlik"
    ],
    "category": "Təbiət və coğrafiya"
  },
  {
    "id": "1851",
    "word": "yüngül okean",
    "forbidden": [
      "su",
      "dalğa",
      "duz",
      "dəniz",
      "dərinlik"
    ],
    "category": "Təbiət və coğrafiya"
  },
  {
    "id": "1852",
    "word": "nəhəng okean",
    "forbidden": [
      "su",
      "dalğa",
      "duz",
      "dəniz",
      "dərinlik"
    ],
    "category": "Təbiət və coğrafiya"
  },
  {
    "id": "1853",
    "word": "mini okean",
    "forbidden": [
      "su",
      "dalğa",
      "duz",
      "dəniz",
      "dərinlik"
    ],
    "category": "Təbiət və coğrafiya"
  },
  {
    "id": "1854",
    "word": "məşhur okean",
    "forbidden": [
      "su",
      "dalğa",
      "duz",
      "dəniz",
      "dərinlik"
    ],
    "category": "Təbiət və coğrafiya"
  },
  {
    "id": "1855",
    "word": "nadir okean",
    "forbidden": [
      "su",
      "dalğa",
      "duz",
      "dəniz",
      "dərinlik"
    ],
    "category": "Təbiət və coğrafiya"
  },
  {
    "id": "1856",
    "word": "təbii okean",
    "forbidden": [
      "su",
      "dalğa",
      "duz",
      "dəniz",
      "dərinlik"
    ],
    "category": "Təbiət və coğrafiya"
  },
  {
    "id": "1857",
    "word": "süni okean",
    "forbidden": [
      "su",
      "dalğa",
      "duz",
      "dəniz",
      "dərinlik"
    ],
    "category": "Təbiət və coğrafiya"
  },
  {
    "id": "1858",
    "word": "şəffaf okean",
    "forbidden": [
      "su",
      "dalğa",
      "duz",
      "dəniz",
      "dərinlik"
    ],
    "category": "Təbiət və coğrafiya"
  },
  {
    "id": "1859",
    "word": "qızılı okean",
    "forbidden": [
      "su",
      "dalğa",
      "duz",
      "dəniz",
      "dərinlik"
    ],
    "category": "Təbiət və coğrafiya"
  },
  {
    "id": "1860",
    "word": "gümüşü okean",
    "forbidden": [
      "su",
      "dalğa",
      "duz",
      "dəniz",
      "dərinlik"
    ],
    "category": "Təbiət və coğrafiya"
  },
  {
    "id": "1861",
    "word": "köhnə meşə",
    "forbidden": [
      "ağac",
      "yarpaq",
      "heyvan",
      "kolluq",
      "təbiət"
    ],
    "category": "Təbiət və coğrafiya"
  },
  {
    "id": "1862",
    "word": "yeni meşə",
    "forbidden": [
      "ağac",
      "yarpaq",
      "heyvan",
      "kolluq",
      "təbiət"
    ],
    "category": "Təbiət və coğrafiya"
  },
  {
    "id": "1863",
    "word": "böyük meşə",
    "forbidden": [
      "ağac",
      "yarpaq",
      "heyvan",
      "kolluq",
      "təbiət"
    ],
    "category": "Təbiət və coğrafiya"
  },
  {
    "id": "1864",
    "word": "kiçik meşə",
    "forbidden": [
      "ağac",
      "yarpaq",
      "heyvan",
      "kolluq",
      "təbiət"
    ],
    "category": "Təbiət və coğrafiya"
  },
  {
    "id": "1865",
    "word": "rəngli meşə",
    "forbidden": [
      "ağac",
      "yarpaq",
      "heyvan",
      "kolluq",
      "təbiət"
    ],
    "category": "Təbiət və coğrafiya"
  },
  {
    "id": "1866",
    "word": "səssiz meşə",
    "forbidden": [
      "ağac",
      "yarpaq",
      "heyvan",
      "kolluq",
      "təbiət"
    ],
    "category": "Təbiət və coğrafiya"
  },
  {
    "id": "1867",
    "word": "sürətli meşə",
    "forbidden": [
      "ağac",
      "yarpaq",
      "heyvan",
      "kolluq",
      "təbiət"
    ],
    "category": "Təbiət və coğrafiya"
  },
  {
    "id": "1868",
    "word": "yavaş meşə",
    "forbidden": [
      "ağac",
      "yarpaq",
      "heyvan",
      "kolluq",
      "təbiət"
    ],
    "category": "Təbiət və coğrafiya"
  },
  {
    "id": "1869",
    "word": "ağıllı meşə",
    "forbidden": [
      "ağac",
      "yarpaq",
      "heyvan",
      "kolluq",
      "təbiət"
    ],
    "category": "Təbiət və coğrafiya"
  },
  {
    "id": "1870",
    "word": "qəribə meşə",
    "forbidden": [
      "ağac",
      "yarpaq",
      "heyvan",
      "kolluq",
      "təbiət"
    ],
    "category": "Təbiət və coğrafiya"
  },
  {
    "id": "1871",
    "word": "gizli meşə",
    "forbidden": [
      "ağac",
      "yarpaq",
      "heyvan",
      "kolluq",
      "təbiət"
    ],
    "category": "Təbiət və coğrafiya"
  },
  {
    "id": "1872",
    "word": "parlaq meşə",
    "forbidden": [
      "ağac",
      "yarpaq",
      "heyvan",
      "kolluq",
      "təbiət"
    ],
    "category": "Təbiət və coğrafiya"
  },
  {
    "id": "1873",
    "word": "qaranlıq meşə",
    "forbidden": [
      "ağac",
      "yarpaq",
      "heyvan",
      "kolluq",
      "təbiət"
    ],
    "category": "Təbiət və coğrafiya"
  },
  {
    "id": "1874",
    "word": "bahalı meşə",
    "forbidden": [
      "ağac",
      "yarpaq",
      "heyvan",
      "kolluq",
      "təbiət"
    ],
    "category": "Təbiət və coğrafiya"
  },
  {
    "id": "1875",
    "word": "ucuz meşə",
    "forbidden": [
      "ağac",
      "yarpaq",
      "heyvan",
      "kolluq",
      "təbiət"
    ],
    "category": "Təbiət və coğrafiya"
  },
  {
    "id": "1876",
    "word": "yumşaq meşə",
    "forbidden": [
      "ağac",
      "yarpaq",
      "heyvan",
      "kolluq",
      "təbiət"
    ],
    "category": "Təbiət və coğrafiya"
  },
  {
    "id": "1877",
    "word": "sərt meşə",
    "forbidden": [
      "ağac",
      "yarpaq",
      "heyvan",
      "kolluq",
      "təbiət"
    ],
    "category": "Təbiət və coğrafiya"
  },
  {
    "id": "1878",
    "word": "isti meşə",
    "forbidden": [
      "ağac",
      "yarpaq",
      "heyvan",
      "kolluq",
      "təbiət"
    ],
    "category": "Təbiət və coğrafiya"
  },
  {
    "id": "1879",
    "word": "soyuq meşə",
    "forbidden": [
      "ağac",
      "yarpaq",
      "heyvan",
      "kolluq",
      "təbiət"
    ],
    "category": "Təbiət və coğrafiya"
  },
  {
    "id": "1880",
    "word": "ağır meşə",
    "forbidden": [
      "ağac",
      "yarpaq",
      "heyvan",
      "kolluq",
      "təbiət"
    ],
    "category": "Təbiət və coğrafiya"
  },
  {
    "id": "1881",
    "word": "yüngül meşə",
    "forbidden": [
      "ağac",
      "yarpaq",
      "heyvan",
      "kolluq",
      "təbiət"
    ],
    "category": "Təbiət və coğrafiya"
  },
  {
    "id": "1882",
    "word": "nəhəng meşə",
    "forbidden": [
      "ağac",
      "yarpaq",
      "heyvan",
      "kolluq",
      "təbiət"
    ],
    "category": "Təbiət və coğrafiya"
  },
  {
    "id": "1883",
    "word": "mini meşə",
    "forbidden": [
      "ağac",
      "yarpaq",
      "heyvan",
      "kolluq",
      "təbiət"
    ],
    "category": "Təbiət və coğrafiya"
  },
  {
    "id": "1884",
    "word": "məşhur meşə",
    "forbidden": [
      "ağac",
      "yarpaq",
      "heyvan",
      "kolluq",
      "təbiət"
    ],
    "category": "Təbiət və coğrafiya"
  },
  {
    "id": "1885",
    "word": "nadir meşə",
    "forbidden": [
      "ağac",
      "yarpaq",
      "heyvan",
      "kolluq",
      "təbiət"
    ],
    "category": "Təbiət və coğrafiya"
  },
  {
    "id": "1886",
    "word": "təbii meşə",
    "forbidden": [
      "ağac",
      "yarpaq",
      "heyvan",
      "kolluq",
      "təbiət"
    ],
    "category": "Təbiət və coğrafiya"
  },
  {
    "id": "1887",
    "word": "süni meşə",
    "forbidden": [
      "ağac",
      "yarpaq",
      "heyvan",
      "kolluq",
      "təbiət"
    ],
    "category": "Təbiət və coğrafiya"
  },
  {
    "id": "1888",
    "word": "şəffaf meşə",
    "forbidden": [
      "ağac",
      "yarpaq",
      "heyvan",
      "kolluq",
      "təbiət"
    ],
    "category": "Təbiət və coğrafiya"
  },
  {
    "id": "1889",
    "word": "qızılı meşə",
    "forbidden": [
      "ağac",
      "yarpaq",
      "heyvan",
      "kolluq",
      "təbiət"
    ],
    "category": "Təbiət və coğrafiya"
  },
  {
    "id": "1890",
    "word": "gümüşü meşə",
    "forbidden": [
      "ağac",
      "yarpaq",
      "heyvan",
      "kolluq",
      "təbiət"
    ],
    "category": "Təbiət və coğrafiya"
  },
  {
    "id": "1891",
    "word": "köhnə səhra",
    "forbidden": [
      "qum",
      "isti",
      "dəvə",
      "susuzluq",
      "vahə"
    ],
    "category": "Təbiət və coğrafiya"
  },
  {
    "id": "1892",
    "word": "yeni səhra",
    "forbidden": [
      "qum",
      "isti",
      "dəvə",
      "susuzluq",
      "vahə"
    ],
    "category": "Təbiət və coğrafiya"
  },
  {
    "id": "1893",
    "word": "böyük səhra",
    "forbidden": [
      "qum",
      "isti",
      "dəvə",
      "susuzluq",
      "vahə"
    ],
    "category": "Təbiət və coğrafiya"
  },
  {
    "id": "1894",
    "word": "kiçik səhra",
    "forbidden": [
      "qum",
      "isti",
      "dəvə",
      "susuzluq",
      "vahə"
    ],
    "category": "Təbiət və coğrafiya"
  },
  {
    "id": "1895",
    "word": "rəngli səhra",
    "forbidden": [
      "qum",
      "isti",
      "dəvə",
      "susuzluq",
      "vahə"
    ],
    "category": "Təbiət və coğrafiya"
  },
  {
    "id": "1896",
    "word": "səssiz səhra",
    "forbidden": [
      "qum",
      "isti",
      "dəvə",
      "susuzluq",
      "vahə"
    ],
    "category": "Təbiət və coğrafiya"
  },
  {
    "id": "1897",
    "word": "sürətli səhra",
    "forbidden": [
      "qum",
      "isti",
      "dəvə",
      "susuzluq",
      "vahə"
    ],
    "category": "Təbiət və coğrafiya"
  },
  {
    "id": "1898",
    "word": "yavaş səhra",
    "forbidden": [
      "qum",
      "isti",
      "dəvə",
      "susuzluq",
      "vahə"
    ],
    "category": "Təbiət və coğrafiya"
  },
  {
    "id": "1899",
    "word": "ağıllı səhra",
    "forbidden": [
      "qum",
      "isti",
      "dəvə",
      "susuzluq",
      "vahə"
    ],
    "category": "Təbiət və coğrafiya"
  },
  {
    "id": "1900",
    "word": "qəribə səhra",
    "forbidden": [
      "qum",
      "isti",
      "dəvə",
      "susuzluq",
      "vahə"
    ],
    "category": "Təbiət və coğrafiya"
  },
  {
    "id": "1901",
    "word": "gizli səhra",
    "forbidden": [
      "qum",
      "isti",
      "dəvə",
      "susuzluq",
      "vahə"
    ],
    "category": "Təbiət və coğrafiya"
  },
  {
    "id": "1902",
    "word": "parlaq səhra",
    "forbidden": [
      "qum",
      "isti",
      "dəvə",
      "susuzluq",
      "vahə"
    ],
    "category": "Təbiət və coğrafiya"
  },
  {
    "id": "1903",
    "word": "qaranlıq səhra",
    "forbidden": [
      "qum",
      "isti",
      "dəvə",
      "susuzluq",
      "vahə"
    ],
    "category": "Təbiət və coğrafiya"
  },
  {
    "id": "1904",
    "word": "bahalı səhra",
    "forbidden": [
      "qum",
      "isti",
      "dəvə",
      "susuzluq",
      "vahə"
    ],
    "category": "Təbiət və coğrafiya"
  },
  {
    "id": "1905",
    "word": "ucuz səhra",
    "forbidden": [
      "qum",
      "isti",
      "dəvə",
      "susuzluq",
      "vahə"
    ],
    "category": "Təbiət və coğrafiya"
  },
  {
    "id": "1906",
    "word": "yumşaq səhra",
    "forbidden": [
      "qum",
      "isti",
      "dəvə",
      "susuzluq",
      "vahə"
    ],
    "category": "Təbiət və coğrafiya"
  },
  {
    "id": "1907",
    "word": "sərt səhra",
    "forbidden": [
      "qum",
      "isti",
      "dəvə",
      "susuzluq",
      "vahə"
    ],
    "category": "Təbiət və coğrafiya"
  },
  {
    "id": "1908",
    "word": "isti səhra",
    "forbidden": [
      "qum",
      "isti",
      "dəvə",
      "susuzluq",
      "vahə"
    ],
    "category": "Təbiət və coğrafiya"
  },
  {
    "id": "1909",
    "word": "soyuq səhra",
    "forbidden": [
      "qum",
      "isti",
      "dəvə",
      "susuzluq",
      "vahə"
    ],
    "category": "Təbiət və coğrafiya"
  },
  {
    "id": "1910",
    "word": "ağır səhra",
    "forbidden": [
      "qum",
      "isti",
      "dəvə",
      "susuzluq",
      "vahə"
    ],
    "category": "Təbiət və coğrafiya"
  },
  {
    "id": "1911",
    "word": "yüngül səhra",
    "forbidden": [
      "qum",
      "isti",
      "dəvə",
      "susuzluq",
      "vahə"
    ],
    "category": "Təbiət və coğrafiya"
  },
  {
    "id": "1912",
    "word": "nəhəng səhra",
    "forbidden": [
      "qum",
      "isti",
      "dəvə",
      "susuzluq",
      "vahə"
    ],
    "category": "Təbiət və coğrafiya"
  },
  {
    "id": "1913",
    "word": "mini səhra",
    "forbidden": [
      "qum",
      "isti",
      "dəvə",
      "susuzluq",
      "vahə"
    ],
    "category": "Təbiət və coğrafiya"
  },
  {
    "id": "1914",
    "word": "məşhur səhra",
    "forbidden": [
      "qum",
      "isti",
      "dəvə",
      "susuzluq",
      "vahə"
    ],
    "category": "Təbiət və coğrafiya"
  },
  {
    "id": "1915",
    "word": "nadir səhra",
    "forbidden": [
      "qum",
      "isti",
      "dəvə",
      "susuzluq",
      "vahə"
    ],
    "category": "Təbiət və coğrafiya"
  },
  {
    "id": "1916",
    "word": "təbii səhra",
    "forbidden": [
      "qum",
      "isti",
      "dəvə",
      "susuzluq",
      "vahə"
    ],
    "category": "Təbiət və coğrafiya"
  },
  {
    "id": "1917",
    "word": "süni səhra",
    "forbidden": [
      "qum",
      "isti",
      "dəvə",
      "susuzluq",
      "vahə"
    ],
    "category": "Təbiət və coğrafiya"
  },
  {
    "id": "1918",
    "word": "şəffaf səhra",
    "forbidden": [
      "qum",
      "isti",
      "dəvə",
      "susuzluq",
      "vahə"
    ],
    "category": "Təbiət və coğrafiya"
  },
  {
    "id": "1919",
    "word": "qızılı səhra",
    "forbidden": [
      "qum",
      "isti",
      "dəvə",
      "susuzluq",
      "vahə"
    ],
    "category": "Təbiət və coğrafiya"
  },
  {
    "id": "1920",
    "word": "gümüşü səhra",
    "forbidden": [
      "qum",
      "isti",
      "dəvə",
      "susuzluq",
      "vahə"
    ],
    "category": "Təbiət və coğrafiya"
  },
  {
    "id": "1921",
    "word": "köhnə şəlalə",
    "forbidden": [
      "su",
      "hündürlük",
      "çay",
      "axın",
      "qaya"
    ],
    "category": "Təbiət və coğrafiya"
  },
  {
    "id": "1922",
    "word": "yeni şəlalə",
    "forbidden": [
      "su",
      "hündürlük",
      "çay",
      "axın",
      "qaya"
    ],
    "category": "Təbiət və coğrafiya"
  },
  {
    "id": "1923",
    "word": "böyük şəlalə",
    "forbidden": [
      "su",
      "hündürlük",
      "çay",
      "axın",
      "qaya"
    ],
    "category": "Təbiət və coğrafiya"
  },
  {
    "id": "1924",
    "word": "kiçik şəlalə",
    "forbidden": [
      "su",
      "hündürlük",
      "çay",
      "axın",
      "qaya"
    ],
    "category": "Təbiət və coğrafiya"
  },
  {
    "id": "1925",
    "word": "rəngli şəlalə",
    "forbidden": [
      "su",
      "hündürlük",
      "çay",
      "axın",
      "qaya"
    ],
    "category": "Təbiət və coğrafiya"
  },
  {
    "id": "1926",
    "word": "səssiz şəlalə",
    "forbidden": [
      "su",
      "hündürlük",
      "çay",
      "axın",
      "qaya"
    ],
    "category": "Təbiət və coğrafiya"
  },
  {
    "id": "1927",
    "word": "sürətli şəlalə",
    "forbidden": [
      "su",
      "hündürlük",
      "çay",
      "axın",
      "qaya"
    ],
    "category": "Təbiət və coğrafiya"
  },
  {
    "id": "1928",
    "word": "yavaş şəlalə",
    "forbidden": [
      "su",
      "hündürlük",
      "çay",
      "axın",
      "qaya"
    ],
    "category": "Təbiət və coğrafiya"
  },
  {
    "id": "1929",
    "word": "ağıllı şəlalə",
    "forbidden": [
      "su",
      "hündürlük",
      "çay",
      "axın",
      "qaya"
    ],
    "category": "Təbiət və coğrafiya"
  },
  {
    "id": "1930",
    "word": "qəribə şəlalə",
    "forbidden": [
      "su",
      "hündürlük",
      "çay",
      "axın",
      "qaya"
    ],
    "category": "Təbiət və coğrafiya"
  },
  {
    "id": "1931",
    "word": "gizli şəlalə",
    "forbidden": [
      "su",
      "hündürlük",
      "çay",
      "axın",
      "qaya"
    ],
    "category": "Təbiət və coğrafiya"
  },
  {
    "id": "1932",
    "word": "parlaq şəlalə",
    "forbidden": [
      "su",
      "hündürlük",
      "çay",
      "axın",
      "qaya"
    ],
    "category": "Təbiət və coğrafiya"
  },
  {
    "id": "1933",
    "word": "qaranlıq şəlalə",
    "forbidden": [
      "su",
      "hündürlük",
      "çay",
      "axın",
      "qaya"
    ],
    "category": "Təbiət və coğrafiya"
  },
  {
    "id": "1934",
    "word": "bahalı şəlalə",
    "forbidden": [
      "su",
      "hündürlük",
      "çay",
      "axın",
      "qaya"
    ],
    "category": "Təbiət və coğrafiya"
  },
  {
    "id": "1935",
    "word": "ucuz şəlalə",
    "forbidden": [
      "su",
      "hündürlük",
      "çay",
      "axın",
      "qaya"
    ],
    "category": "Təbiət və coğrafiya"
  },
  {
    "id": "1936",
    "word": "yumşaq şəlalə",
    "forbidden": [
      "su",
      "hündürlük",
      "çay",
      "axın",
      "qaya"
    ],
    "category": "Təbiət və coğrafiya"
  },
  {
    "id": "1937",
    "word": "sərt şəlalə",
    "forbidden": [
      "su",
      "hündürlük",
      "çay",
      "axın",
      "qaya"
    ],
    "category": "Təbiət və coğrafiya"
  },
  {
    "id": "1938",
    "word": "isti şəlalə",
    "forbidden": [
      "su",
      "hündürlük",
      "çay",
      "axın",
      "qaya"
    ],
    "category": "Təbiət və coğrafiya"
  },
  {
    "id": "1939",
    "word": "soyuq şəlalə",
    "forbidden": [
      "su",
      "hündürlük",
      "çay",
      "axın",
      "qaya"
    ],
    "category": "Təbiət və coğrafiya"
  },
  {
    "id": "1940",
    "word": "ağır şəlalə",
    "forbidden": [
      "su",
      "hündürlük",
      "çay",
      "axın",
      "qaya"
    ],
    "category": "Təbiət və coğrafiya"
  },
  {
    "id": "1941",
    "word": "yüngül şəlalə",
    "forbidden": [
      "su",
      "hündürlük",
      "çay",
      "axın",
      "qaya"
    ],
    "category": "Təbiət və coğrafiya"
  },
  {
    "id": "1942",
    "word": "nəhəng şəlalə",
    "forbidden": [
      "su",
      "hündürlük",
      "çay",
      "axın",
      "qaya"
    ],
    "category": "Təbiət və coğrafiya"
  },
  {
    "id": "1943",
    "word": "mini şəlalə",
    "forbidden": [
      "su",
      "hündürlük",
      "çay",
      "axın",
      "qaya"
    ],
    "category": "Təbiət və coğrafiya"
  },
  {
    "id": "1944",
    "word": "məşhur şəlalə",
    "forbidden": [
      "su",
      "hündürlük",
      "çay",
      "axın",
      "qaya"
    ],
    "category": "Təbiət və coğrafiya"
  },
  {
    "id": "1945",
    "word": "nadir şəlalə",
    "forbidden": [
      "su",
      "hündürlük",
      "çay",
      "axın",
      "qaya"
    ],
    "category": "Təbiət və coğrafiya"
  },
  {
    "id": "1946",
    "word": "təbii şəlalə",
    "forbidden": [
      "su",
      "hündürlük",
      "çay",
      "axın",
      "qaya"
    ],
    "category": "Təbiət və coğrafiya"
  },
  {
    "id": "1947",
    "word": "süni şəlalə",
    "forbidden": [
      "su",
      "hündürlük",
      "çay",
      "axın",
      "qaya"
    ],
    "category": "Təbiət və coğrafiya"
  },
  {
    "id": "1948",
    "word": "şəffaf şəlalə",
    "forbidden": [
      "su",
      "hündürlük",
      "çay",
      "axın",
      "qaya"
    ],
    "category": "Təbiət və coğrafiya"
  },
  {
    "id": "1949",
    "word": "qızılı şəlalə",
    "forbidden": [
      "su",
      "hündürlük",
      "çay",
      "axın",
      "qaya"
    ],
    "category": "Təbiət və coğrafiya"
  },
  {
    "id": "1950",
    "word": "gümüşü şəlalə",
    "forbidden": [
      "su",
      "hündürlük",
      "çay",
      "axın",
      "qaya"
    ],
    "category": "Təbiət və coğrafiya"
  },
  {
    "id": "1951",
    "word": "köhnə vulkan",
    "forbidden": [
      "lava",
      "püskürmə",
      "maqma",
      "dağ",
      "kül"
    ],
    "category": "Təbiət və coğrafiya"
  },
  {
    "id": "1952",
    "word": "yeni vulkan",
    "forbidden": [
      "lava",
      "püskürmə",
      "maqma",
      "dağ",
      "kül"
    ],
    "category": "Təbiət və coğrafiya"
  },
  {
    "id": "1953",
    "word": "böyük vulkan",
    "forbidden": [
      "lava",
      "püskürmə",
      "maqma",
      "dağ",
      "kül"
    ],
    "category": "Təbiət və coğrafiya"
  },
  {
    "id": "1954",
    "word": "kiçik vulkan",
    "forbidden": [
      "lava",
      "püskürmə",
      "maqma",
      "dağ",
      "kül"
    ],
    "category": "Təbiət və coğrafiya"
  },
  {
    "id": "1955",
    "word": "rəngli vulkan",
    "forbidden": [
      "lava",
      "püskürmə",
      "maqma",
      "dağ",
      "kül"
    ],
    "category": "Təbiət və coğrafiya"
  },
  {
    "id": "1956",
    "word": "səssiz vulkan",
    "forbidden": [
      "lava",
      "püskürmə",
      "maqma",
      "dağ",
      "kül"
    ],
    "category": "Təbiət və coğrafiya"
  },
  {
    "id": "1957",
    "word": "sürətli vulkan",
    "forbidden": [
      "lava",
      "püskürmə",
      "maqma",
      "dağ",
      "kül"
    ],
    "category": "Təbiət və coğrafiya"
  },
  {
    "id": "1958",
    "word": "yavaş vulkan",
    "forbidden": [
      "lava",
      "püskürmə",
      "maqma",
      "dağ",
      "kül"
    ],
    "category": "Təbiət və coğrafiya"
  },
  {
    "id": "1959",
    "word": "ağıllı vulkan",
    "forbidden": [
      "lava",
      "püskürmə",
      "maqma",
      "dağ",
      "kül"
    ],
    "category": "Təbiət və coğrafiya"
  },
  {
    "id": "1960",
    "word": "qəribə vulkan",
    "forbidden": [
      "lava",
      "püskürmə",
      "maqma",
      "dağ",
      "kül"
    ],
    "category": "Təbiət və coğrafiya"
  },
  {
    "id": "1961",
    "word": "gizli vulkan",
    "forbidden": [
      "lava",
      "püskürmə",
      "maqma",
      "dağ",
      "kül"
    ],
    "category": "Təbiət və coğrafiya"
  },
  {
    "id": "1962",
    "word": "parlaq vulkan",
    "forbidden": [
      "lava",
      "püskürmə",
      "maqma",
      "dağ",
      "kül"
    ],
    "category": "Təbiət və coğrafiya"
  },
  {
    "id": "1963",
    "word": "qaranlıq vulkan",
    "forbidden": [
      "lava",
      "püskürmə",
      "maqma",
      "dağ",
      "kül"
    ],
    "category": "Təbiət və coğrafiya"
  },
  {
    "id": "1964",
    "word": "bahalı vulkan",
    "forbidden": [
      "lava",
      "püskürmə",
      "maqma",
      "dağ",
      "kül"
    ],
    "category": "Təbiət və coğrafiya"
  },
  {
    "id": "1965",
    "word": "ucuz vulkan",
    "forbidden": [
      "lava",
      "püskürmə",
      "maqma",
      "dağ",
      "kül"
    ],
    "category": "Təbiət və coğrafiya"
  },
  {
    "id": "1966",
    "word": "yumşaq vulkan",
    "forbidden": [
      "lava",
      "püskürmə",
      "maqma",
      "dağ",
      "kül"
    ],
    "category": "Təbiət və coğrafiya"
  },
  {
    "id": "1967",
    "word": "sərt vulkan",
    "forbidden": [
      "lava",
      "püskürmə",
      "maqma",
      "dağ",
      "kül"
    ],
    "category": "Təbiət və coğrafiya"
  },
  {
    "id": "1968",
    "word": "isti vulkan",
    "forbidden": [
      "lava",
      "püskürmə",
      "maqma",
      "dağ",
      "kül"
    ],
    "category": "Təbiət və coğrafiya"
  },
  {
    "id": "1969",
    "word": "soyuq vulkan",
    "forbidden": [
      "lava",
      "püskürmə",
      "maqma",
      "dağ",
      "kül"
    ],
    "category": "Təbiət və coğrafiya"
  },
  {
    "id": "1970",
    "word": "ağır vulkan",
    "forbidden": [
      "lava",
      "püskürmə",
      "maqma",
      "dağ",
      "kül"
    ],
    "category": "Təbiət və coğrafiya"
  },
  {
    "id": "1971",
    "word": "yüngül vulkan",
    "forbidden": [
      "lava",
      "püskürmə",
      "maqma",
      "dağ",
      "kül"
    ],
    "category": "Təbiət və coğrafiya"
  },
  {
    "id": "1972",
    "word": "nəhəng vulkan",
    "forbidden": [
      "lava",
      "püskürmə",
      "maqma",
      "dağ",
      "kül"
    ],
    "category": "Təbiət və coğrafiya"
  },
  {
    "id": "1973",
    "word": "mini vulkan",
    "forbidden": [
      "lava",
      "püskürmə",
      "maqma",
      "dağ",
      "kül"
    ],
    "category": "Təbiət və coğrafiya"
  },
  {
    "id": "1974",
    "word": "məşhur vulkan",
    "forbidden": [
      "lava",
      "püskürmə",
      "maqma",
      "dağ",
      "kül"
    ],
    "category": "Təbiət və coğrafiya"
  },
  {
    "id": "1975",
    "word": "nadir vulkan",
    "forbidden": [
      "lava",
      "püskürmə",
      "maqma",
      "dağ",
      "kül"
    ],
    "category": "Təbiət və coğrafiya"
  },
  {
    "id": "1976",
    "word": "təbii vulkan",
    "forbidden": [
      "lava",
      "püskürmə",
      "maqma",
      "dağ",
      "kül"
    ],
    "category": "Təbiət və coğrafiya"
  },
  {
    "id": "1977",
    "word": "süni vulkan",
    "forbidden": [
      "lava",
      "püskürmə",
      "maqma",
      "dağ",
      "kül"
    ],
    "category": "Təbiət və coğrafiya"
  },
  {
    "id": "1978",
    "word": "şəffaf vulkan",
    "forbidden": [
      "lava",
      "püskürmə",
      "maqma",
      "dağ",
      "kül"
    ],
    "category": "Təbiət və coğrafiya"
  },
  {
    "id": "1979",
    "word": "qızılı vulkan",
    "forbidden": [
      "lava",
      "püskürmə",
      "maqma",
      "dağ",
      "kül"
    ],
    "category": "Təbiət və coğrafiya"
  },
  {
    "id": "1980",
    "word": "gümüşü vulkan",
    "forbidden": [
      "lava",
      "püskürmə",
      "maqma",
      "dağ",
      "kül"
    ],
    "category": "Təbiət və coğrafiya"
  },
  {
    "id": "1981",
    "word": "köhnə göy qurşağı",
    "forbidden": [
      "rəng",
      "yağış",
      "günəş",
      "yeddi",
      "səma"
    ],
    "category": "Təbiət və coğrafiya"
  },
  {
    "id": "1982",
    "word": "yeni göy qurşağı",
    "forbidden": [
      "rəng",
      "yağış",
      "günəş",
      "yeddi",
      "səma"
    ],
    "category": "Təbiət və coğrafiya"
  },
  {
    "id": "1983",
    "word": "böyük göy qurşağı",
    "forbidden": [
      "rəng",
      "yağış",
      "günəş",
      "yeddi",
      "səma"
    ],
    "category": "Təbiət və coğrafiya"
  },
  {
    "id": "1984",
    "word": "kiçik göy qurşağı",
    "forbidden": [
      "rəng",
      "yağış",
      "günəş",
      "yeddi",
      "səma"
    ],
    "category": "Təbiət və coğrafiya"
  },
  {
    "id": "1985",
    "word": "rəngli göy qurşağı",
    "forbidden": [
      "rəng",
      "yağış",
      "günəş",
      "yeddi",
      "səma"
    ],
    "category": "Təbiət və coğrafiya"
  },
  {
    "id": "1986",
    "word": "səssiz göy qurşağı",
    "forbidden": [
      "rəng",
      "yağış",
      "günəş",
      "yeddi",
      "səma"
    ],
    "category": "Təbiət və coğrafiya"
  },
  {
    "id": "1987",
    "word": "sürətli göy qurşağı",
    "forbidden": [
      "rəng",
      "yağış",
      "günəş",
      "yeddi",
      "səma"
    ],
    "category": "Təbiət və coğrafiya"
  },
  {
    "id": "1988",
    "word": "yavaş göy qurşağı",
    "forbidden": [
      "rəng",
      "yağış",
      "günəş",
      "yeddi",
      "səma"
    ],
    "category": "Təbiət və coğrafiya"
  },
  {
    "id": "1989",
    "word": "ağıllı göy qurşağı",
    "forbidden": [
      "rəng",
      "yağış",
      "günəş",
      "yeddi",
      "səma"
    ],
    "category": "Təbiət və coğrafiya"
  },
  {
    "id": "1990",
    "word": "qəribə göy qurşağı",
    "forbidden": [
      "rəng",
      "yağış",
      "günəş",
      "yeddi",
      "səma"
    ],
    "category": "Təbiət və coğrafiya"
  },
  {
    "id": "1991",
    "word": "gizli göy qurşağı",
    "forbidden": [
      "rəng",
      "yağış",
      "günəş",
      "yeddi",
      "səma"
    ],
    "category": "Təbiət və coğrafiya"
  },
  {
    "id": "1992",
    "word": "parlaq göy qurşağı",
    "forbidden": [
      "rəng",
      "yağış",
      "günəş",
      "yeddi",
      "səma"
    ],
    "category": "Təbiət və coğrafiya"
  },
  {
    "id": "1993",
    "word": "qaranlıq göy qurşağı",
    "forbidden": [
      "rəng",
      "yağış",
      "günəş",
      "yeddi",
      "səma"
    ],
    "category": "Təbiət və coğrafiya"
  },
  {
    "id": "1994",
    "word": "bahalı göy qurşağı",
    "forbidden": [
      "rəng",
      "yağış",
      "günəş",
      "yeddi",
      "səma"
    ],
    "category": "Təbiət və coğrafiya"
  },
  {
    "id": "1995",
    "word": "ucuz göy qurşağı",
    "forbidden": [
      "rəng",
      "yağış",
      "günəş",
      "yeddi",
      "səma"
    ],
    "category": "Təbiət və coğrafiya"
  },
  {
    "id": "1996",
    "word": "yumşaq göy qurşağı",
    "forbidden": [
      "rəng",
      "yağış",
      "günəş",
      "yeddi",
      "səma"
    ],
    "category": "Təbiət və coğrafiya"
  },
  {
    "id": "1997",
    "word": "sərt göy qurşağı",
    "forbidden": [
      "rəng",
      "yağış",
      "günəş",
      "yeddi",
      "səma"
    ],
    "category": "Təbiət və coğrafiya"
  },
  {
    "id": "1998",
    "word": "isti göy qurşağı",
    "forbidden": [
      "rəng",
      "yağış",
      "günəş",
      "yeddi",
      "səma"
    ],
    "category": "Təbiət və coğrafiya"
  },
  {
    "id": "1999",
    "word": "soyuq göy qurşağı",
    "forbidden": [
      "rəng",
      "yağış",
      "günəş",
      "yeddi",
      "səma"
    ],
    "category": "Təbiət və coğrafiya"
  },
  {
    "id": "2000",
    "word": "ağır göy qurşağı",
    "forbidden": [
      "rəng",
      "yağış",
      "günəş",
      "yeddi",
      "səma"
    ],
    "category": "Təbiət və coğrafiya"
  },
  {
    "id": "2001",
    "word": "yüngül göy qurşağı",
    "forbidden": [
      "rəng",
      "yağış",
      "günəş",
      "yeddi",
      "səma"
    ],
    "category": "Təbiət və coğrafiya"
  },
  {
    "id": "2002",
    "word": "nəhəng göy qurşağı",
    "forbidden": [
      "rəng",
      "yağış",
      "günəş",
      "yeddi",
      "səma"
    ],
    "category": "Təbiət və coğrafiya"
  },
  {
    "id": "2003",
    "word": "mini göy qurşağı",
    "forbidden": [
      "rəng",
      "yağış",
      "günəş",
      "yeddi",
      "səma"
    ],
    "category": "Təbiət və coğrafiya"
  },
  {
    "id": "2004",
    "word": "məşhur göy qurşağı",
    "forbidden": [
      "rəng",
      "yağış",
      "günəş",
      "yeddi",
      "səma"
    ],
    "category": "Təbiət və coğrafiya"
  },
  {
    "id": "2005",
    "word": "nadir göy qurşağı",
    "forbidden": [
      "rəng",
      "yağış",
      "günəş",
      "yeddi",
      "səma"
    ],
    "category": "Təbiət və coğrafiya"
  },
  {
    "id": "2006",
    "word": "təbii göy qurşağı",
    "forbidden": [
      "rəng",
      "yağış",
      "günəş",
      "yeddi",
      "səma"
    ],
    "category": "Təbiət və coğrafiya"
  },
  {
    "id": "2007",
    "word": "süni göy qurşağı",
    "forbidden": [
      "rəng",
      "yağış",
      "günəş",
      "yeddi",
      "səma"
    ],
    "category": "Təbiət və coğrafiya"
  },
  {
    "id": "2008",
    "word": "şəffaf göy qurşağı",
    "forbidden": [
      "rəng",
      "yağış",
      "günəş",
      "yeddi",
      "səma"
    ],
    "category": "Təbiət və coğrafiya"
  },
  {
    "id": "2009",
    "word": "qızılı göy qurşağı",
    "forbidden": [
      "rəng",
      "yağış",
      "günəş",
      "yeddi",
      "səma"
    ],
    "category": "Təbiət və coğrafiya"
  },
  {
    "id": "2010",
    "word": "gümüşü göy qurşağı",
    "forbidden": [
      "rəng",
      "yağış",
      "günəş",
      "yeddi",
      "səma"
    ],
    "category": "Təbiət və coğrafiya"
  },
  {
    "id": "2011",
    "word": "köhnə şimşək",
    "forbidden": [
      "ildırım",
      "fırtına",
      "bulud",
      "elektrik",
      "göy gurultusu"
    ],
    "category": "Təbiət və coğrafiya"
  },
  {
    "id": "2012",
    "word": "yeni şimşək",
    "forbidden": [
      "ildırım",
      "fırtına",
      "bulud",
      "elektrik",
      "göy gurultusu"
    ],
    "category": "Təbiət və coğrafiya"
  },
  {
    "id": "2013",
    "word": "böyük şimşək",
    "forbidden": [
      "ildırım",
      "fırtına",
      "bulud",
      "elektrik",
      "göy gurultusu"
    ],
    "category": "Təbiət və coğrafiya"
  },
  {
    "id": "2014",
    "word": "kiçik şimşək",
    "forbidden": [
      "ildırım",
      "fırtına",
      "bulud",
      "elektrik",
      "göy gurultusu"
    ],
    "category": "Təbiət və coğrafiya"
  },
  {
    "id": "2015",
    "word": "rəngli şimşək",
    "forbidden": [
      "ildırım",
      "fırtına",
      "bulud",
      "elektrik",
      "göy gurultusu"
    ],
    "category": "Təbiət və coğrafiya"
  },
  {
    "id": "2016",
    "word": "səssiz şimşək",
    "forbidden": [
      "ildırım",
      "fırtına",
      "bulud",
      "elektrik",
      "göy gurultusu"
    ],
    "category": "Təbiət və coğrafiya"
  },
  {
    "id": "2017",
    "word": "sürətli şimşək",
    "forbidden": [
      "ildırım",
      "fırtına",
      "bulud",
      "elektrik",
      "göy gurultusu"
    ],
    "category": "Təbiət və coğrafiya"
  },
  {
    "id": "2018",
    "word": "yavaş şimşək",
    "forbidden": [
      "ildırım",
      "fırtına",
      "bulud",
      "elektrik",
      "göy gurultusu"
    ],
    "category": "Təbiət və coğrafiya"
  },
  {
    "id": "2019",
    "word": "ağıllı şimşək",
    "forbidden": [
      "ildırım",
      "fırtına",
      "bulud",
      "elektrik",
      "göy gurultusu"
    ],
    "category": "Təbiət və coğrafiya"
  },
  {
    "id": "2020",
    "word": "qəribə şimşək",
    "forbidden": [
      "ildırım",
      "fırtına",
      "bulud",
      "elektrik",
      "göy gurultusu"
    ],
    "category": "Təbiət və coğrafiya"
  },
  {
    "id": "2021",
    "word": "gizli şimşək",
    "forbidden": [
      "ildırım",
      "fırtına",
      "bulud",
      "elektrik",
      "göy gurultusu"
    ],
    "category": "Təbiət və coğrafiya"
  },
  {
    "id": "2022",
    "word": "parlaq şimşək",
    "forbidden": [
      "ildırım",
      "fırtına",
      "bulud",
      "elektrik",
      "göy gurultusu"
    ],
    "category": "Təbiət və coğrafiya"
  },
  {
    "id": "2023",
    "word": "qaranlıq şimşək",
    "forbidden": [
      "ildırım",
      "fırtına",
      "bulud",
      "elektrik",
      "göy gurultusu"
    ],
    "category": "Təbiət və coğrafiya"
  },
  {
    "id": "2024",
    "word": "bahalı şimşək",
    "forbidden": [
      "ildırım",
      "fırtına",
      "bulud",
      "elektrik",
      "göy gurultusu"
    ],
    "category": "Təbiət və coğrafiya"
  },
  {
    "id": "2025",
    "word": "ucuz şimşək",
    "forbidden": [
      "ildırım",
      "fırtına",
      "bulud",
      "elektrik",
      "göy gurultusu"
    ],
    "category": "Təbiət və coğrafiya"
  },
  {
    "id": "2026",
    "word": "yumşaq şimşək",
    "forbidden": [
      "ildırım",
      "fırtına",
      "bulud",
      "elektrik",
      "göy gurultusu"
    ],
    "category": "Təbiət və coğrafiya"
  },
  {
    "id": "2027",
    "word": "sərt şimşək",
    "forbidden": [
      "ildırım",
      "fırtına",
      "bulud",
      "elektrik",
      "göy gurultusu"
    ],
    "category": "Təbiət və coğrafiya"
  },
  {
    "id": "2028",
    "word": "isti şimşək",
    "forbidden": [
      "ildırım",
      "fırtına",
      "bulud",
      "elektrik",
      "göy gurultusu"
    ],
    "category": "Təbiət və coğrafiya"
  },
  {
    "id": "2029",
    "word": "soyuq şimşək",
    "forbidden": [
      "ildırım",
      "fırtına",
      "bulud",
      "elektrik",
      "göy gurultusu"
    ],
    "category": "Təbiət və coğrafiya"
  },
  {
    "id": "2030",
    "word": "ağır şimşək",
    "forbidden": [
      "ildırım",
      "fırtına",
      "bulud",
      "elektrik",
      "göy gurultusu"
    ],
    "category": "Təbiət və coğrafiya"
  },
  {
    "id": "2031",
    "word": "yüngül şimşək",
    "forbidden": [
      "ildırım",
      "fırtına",
      "bulud",
      "elektrik",
      "göy gurultusu"
    ],
    "category": "Təbiət və coğrafiya"
  },
  {
    "id": "2032",
    "word": "nəhəng şimşək",
    "forbidden": [
      "ildırım",
      "fırtına",
      "bulud",
      "elektrik",
      "göy gurultusu"
    ],
    "category": "Təbiət və coğrafiya"
  },
  {
    "id": "2033",
    "word": "mini şimşək",
    "forbidden": [
      "ildırım",
      "fırtına",
      "bulud",
      "elektrik",
      "göy gurultusu"
    ],
    "category": "Təbiət və coğrafiya"
  },
  {
    "id": "2034",
    "word": "məşhur şimşək",
    "forbidden": [
      "ildırım",
      "fırtına",
      "bulud",
      "elektrik",
      "göy gurultusu"
    ],
    "category": "Təbiət və coğrafiya"
  },
  {
    "id": "2035",
    "word": "nadir şimşək",
    "forbidden": [
      "ildırım",
      "fırtına",
      "bulud",
      "elektrik",
      "göy gurultusu"
    ],
    "category": "Təbiət və coğrafiya"
  },
  {
    "id": "2036",
    "word": "təbii şimşək",
    "forbidden": [
      "ildırım",
      "fırtına",
      "bulud",
      "elektrik",
      "göy gurultusu"
    ],
    "category": "Təbiət və coğrafiya"
  },
  {
    "id": "2037",
    "word": "süni şimşək",
    "forbidden": [
      "ildırım",
      "fırtına",
      "bulud",
      "elektrik",
      "göy gurultusu"
    ],
    "category": "Təbiət və coğrafiya"
  },
  {
    "id": "2038",
    "word": "şəffaf şimşək",
    "forbidden": [
      "ildırım",
      "fırtına",
      "bulud",
      "elektrik",
      "göy gurultusu"
    ],
    "category": "Təbiət və coğrafiya"
  },
  {
    "id": "2039",
    "word": "qızılı şimşək",
    "forbidden": [
      "ildırım",
      "fırtına",
      "bulud",
      "elektrik",
      "göy gurultusu"
    ],
    "category": "Təbiət və coğrafiya"
  },
  {
    "id": "2040",
    "word": "gümüşü şimşək",
    "forbidden": [
      "ildırım",
      "fırtına",
      "bulud",
      "elektrik",
      "göy gurultusu"
    ],
    "category": "Təbiət və coğrafiya"
  },
  {
    "id": "2041",
    "word": "köhnə çay",
    "forbidden": [
      "su",
      "axın",
      "mənbə",
      "mənsəb",
      "körpü"
    ],
    "category": "Təbiət və coğrafiya"
  },
  {
    "id": "2042",
    "word": "yeni çay",
    "forbidden": [
      "su",
      "axın",
      "mənbə",
      "mənsəb",
      "körpü"
    ],
    "category": "Təbiət və coğrafiya"
  },
  {
    "id": "2043",
    "word": "böyük çay",
    "forbidden": [
      "su",
      "axın",
      "mənbə",
      "mənsəb",
      "körpü"
    ],
    "category": "Təbiət və coğrafiya"
  },
  {
    "id": "2044",
    "word": "kiçik çay",
    "forbidden": [
      "su",
      "axın",
      "mənbə",
      "mənsəb",
      "körpü"
    ],
    "category": "Təbiət və coğrafiya"
  },
  {
    "id": "2045",
    "word": "rəngli çay",
    "forbidden": [
      "su",
      "axın",
      "mənbə",
      "mənsəb",
      "körpü"
    ],
    "category": "Təbiət və coğrafiya"
  },
  {
    "id": "2046",
    "word": "səssiz çay",
    "forbidden": [
      "su",
      "axın",
      "mənbə",
      "mənsəb",
      "körpü"
    ],
    "category": "Təbiət və coğrafiya"
  },
  {
    "id": "2047",
    "word": "sürətli çay",
    "forbidden": [
      "su",
      "axın",
      "mənbə",
      "mənsəb",
      "körpü"
    ],
    "category": "Təbiət və coğrafiya"
  },
  {
    "id": "2048",
    "word": "yavaş çay",
    "forbidden": [
      "su",
      "axın",
      "mənbə",
      "mənsəb",
      "körpü"
    ],
    "category": "Təbiət və coğrafiya"
  },
  {
    "id": "2049",
    "word": "ağıllı çay",
    "forbidden": [
      "su",
      "axın",
      "mənbə",
      "mənsəb",
      "körpü"
    ],
    "category": "Təbiət və coğrafiya"
  },
  {
    "id": "2050",
    "word": "qəribə çay",
    "forbidden": [
      "su",
      "axın",
      "mənbə",
      "mənsəb",
      "körpü"
    ],
    "category": "Təbiət və coğrafiya"
  },
  {
    "id": "2051",
    "word": "gizli çay",
    "forbidden": [
      "su",
      "axın",
      "mənbə",
      "mənsəb",
      "körpü"
    ],
    "category": "Təbiət və coğrafiya"
  },
  {
    "id": "2052",
    "word": "parlaq çay",
    "forbidden": [
      "su",
      "axın",
      "mənbə",
      "mənsəb",
      "körpü"
    ],
    "category": "Təbiət və coğrafiya"
  },
  {
    "id": "2053",
    "word": "qaranlıq çay",
    "forbidden": [
      "su",
      "axın",
      "mənbə",
      "mənsəb",
      "körpü"
    ],
    "category": "Təbiət və coğrafiya"
  },
  {
    "id": "2054",
    "word": "bahalı çay",
    "forbidden": [
      "su",
      "axın",
      "mənbə",
      "mənsəb",
      "körpü"
    ],
    "category": "Təbiət və coğrafiya"
  },
  {
    "id": "2055",
    "word": "ucuz çay",
    "forbidden": [
      "su",
      "axın",
      "mənbə",
      "mənsəb",
      "körpü"
    ],
    "category": "Təbiət və coğrafiya"
  },
  {
    "id": "2056",
    "word": "yumşaq çay",
    "forbidden": [
      "su",
      "axın",
      "mənbə",
      "mənsəb",
      "körpü"
    ],
    "category": "Təbiət və coğrafiya"
  },
  {
    "id": "2057",
    "word": "sərt çay",
    "forbidden": [
      "su",
      "axın",
      "mənbə",
      "mənsəb",
      "körpü"
    ],
    "category": "Təbiət və coğrafiya"
  },
  {
    "id": "2058",
    "word": "isti çay",
    "forbidden": [
      "su",
      "axın",
      "mənbə",
      "mənsəb",
      "körpü"
    ],
    "category": "Təbiət və coğrafiya"
  },
  {
    "id": "2059",
    "word": "soyuq çay",
    "forbidden": [
      "su",
      "axın",
      "mənbə",
      "mənsəb",
      "körpü"
    ],
    "category": "Təbiət və coğrafiya"
  },
  {
    "id": "2060",
    "word": "ağır çay",
    "forbidden": [
      "su",
      "axın",
      "mənbə",
      "mənsəb",
      "körpü"
    ],
    "category": "Təbiət və coğrafiya"
  },
  {
    "id": "2061",
    "word": "yüngül çay",
    "forbidden": [
      "su",
      "axın",
      "mənbə",
      "mənsəb",
      "körpü"
    ],
    "category": "Təbiət və coğrafiya"
  },
  {
    "id": "2062",
    "word": "nəhəng çay",
    "forbidden": [
      "su",
      "axın",
      "mənbə",
      "mənsəb",
      "körpü"
    ],
    "category": "Təbiət və coğrafiya"
  },
  {
    "id": "2063",
    "word": "mini çay",
    "forbidden": [
      "su",
      "axın",
      "mənbə",
      "mənsəb",
      "körpü"
    ],
    "category": "Təbiət və coğrafiya"
  },
  {
    "id": "2064",
    "word": "məşhur çay",
    "forbidden": [
      "su",
      "axın",
      "mənbə",
      "mənsəb",
      "körpü"
    ],
    "category": "Təbiət və coğrafiya"
  },
  {
    "id": "2065",
    "word": "nadir çay",
    "forbidden": [
      "su",
      "axın",
      "mənbə",
      "mənsəb",
      "körpü"
    ],
    "category": "Təbiət və coğrafiya"
  },
  {
    "id": "2066",
    "word": "təbii çay",
    "forbidden": [
      "su",
      "axın",
      "mənbə",
      "mənsəb",
      "körpü"
    ],
    "category": "Təbiət və coğrafiya"
  },
  {
    "id": "2067",
    "word": "süni çay",
    "forbidden": [
      "su",
      "axın",
      "mənbə",
      "mənsəb",
      "körpü"
    ],
    "category": "Təbiət və coğrafiya"
  },
  {
    "id": "2068",
    "word": "şəffaf çay",
    "forbidden": [
      "su",
      "axın",
      "mənbə",
      "mənsəb",
      "körpü"
    ],
    "category": "Təbiət və coğrafiya"
  },
  {
    "id": "2069",
    "word": "qızılı çay",
    "forbidden": [
      "su",
      "axın",
      "mənbə",
      "mənsəb",
      "körpü"
    ],
    "category": "Təbiət və coğrafiya"
  },
  {
    "id": "2070",
    "word": "gümüşü çay",
    "forbidden": [
      "su",
      "axın",
      "mənbə",
      "mənsəb",
      "körpü"
    ],
    "category": "Təbiət və coğrafiya"
  },
  {
    "id": "2071",
    "word": "köhnə ada",
    "forbidden": [
      "dəniz",
      "sahil",
      "torpaq",
      "okean",
      "qayıq"
    ],
    "category": "Təbiət və coğrafiya"
  },
  {
    "id": "2072",
    "word": "yeni ada",
    "forbidden": [
      "dəniz",
      "sahil",
      "torpaq",
      "okean",
      "qayıq"
    ],
    "category": "Təbiət və coğrafiya"
  },
  {
    "id": "2073",
    "word": "böyük ada",
    "forbidden": [
      "dəniz",
      "sahil",
      "torpaq",
      "okean",
      "qayıq"
    ],
    "category": "Təbiət və coğrafiya"
  },
  {
    "id": "2074",
    "word": "kiçik ada",
    "forbidden": [
      "dəniz",
      "sahil",
      "torpaq",
      "okean",
      "qayıq"
    ],
    "category": "Təbiət və coğrafiya"
  },
  {
    "id": "2075",
    "word": "rəngli ada",
    "forbidden": [
      "dəniz",
      "sahil",
      "torpaq",
      "okean",
      "qayıq"
    ],
    "category": "Təbiət və coğrafiya"
  },
  {
    "id": "2076",
    "word": "səssiz ada",
    "forbidden": [
      "dəniz",
      "sahil",
      "torpaq",
      "okean",
      "qayıq"
    ],
    "category": "Təbiət və coğrafiya"
  },
  {
    "id": "2077",
    "word": "sürətli ada",
    "forbidden": [
      "dəniz",
      "sahil",
      "torpaq",
      "okean",
      "qayıq"
    ],
    "category": "Təbiət və coğrafiya"
  },
  {
    "id": "2078",
    "word": "yavaş ada",
    "forbidden": [
      "dəniz",
      "sahil",
      "torpaq",
      "okean",
      "qayıq"
    ],
    "category": "Təbiət və coğrafiya"
  },
  {
    "id": "2079",
    "word": "ağıllı ada",
    "forbidden": [
      "dəniz",
      "sahil",
      "torpaq",
      "okean",
      "qayıq"
    ],
    "category": "Təbiət və coğrafiya"
  },
  {
    "id": "2080",
    "word": "qəribə ada",
    "forbidden": [
      "dəniz",
      "sahil",
      "torpaq",
      "okean",
      "qayıq"
    ],
    "category": "Təbiət və coğrafiya"
  },
  {
    "id": "2081",
    "word": "gizli ada",
    "forbidden": [
      "dəniz",
      "sahil",
      "torpaq",
      "okean",
      "qayıq"
    ],
    "category": "Təbiət və coğrafiya"
  },
  {
    "id": "2082",
    "word": "parlaq ada",
    "forbidden": [
      "dəniz",
      "sahil",
      "torpaq",
      "okean",
      "qayıq"
    ],
    "category": "Təbiət və coğrafiya"
  },
  {
    "id": "2083",
    "word": "qaranlıq ada",
    "forbidden": [
      "dəniz",
      "sahil",
      "torpaq",
      "okean",
      "qayıq"
    ],
    "category": "Təbiət və coğrafiya"
  },
  {
    "id": "2084",
    "word": "bahalı ada",
    "forbidden": [
      "dəniz",
      "sahil",
      "torpaq",
      "okean",
      "qayıq"
    ],
    "category": "Təbiət və coğrafiya"
  },
  {
    "id": "2085",
    "word": "ucuz ada",
    "forbidden": [
      "dəniz",
      "sahil",
      "torpaq",
      "okean",
      "qayıq"
    ],
    "category": "Təbiət və coğrafiya"
  },
  {
    "id": "2086",
    "word": "yumşaq ada",
    "forbidden": [
      "dəniz",
      "sahil",
      "torpaq",
      "okean",
      "qayıq"
    ],
    "category": "Təbiət və coğrafiya"
  },
  {
    "id": "2087",
    "word": "sərt ada",
    "forbidden": [
      "dəniz",
      "sahil",
      "torpaq",
      "okean",
      "qayıq"
    ],
    "category": "Təbiət və coğrafiya"
  },
  {
    "id": "2088",
    "word": "isti ada",
    "forbidden": [
      "dəniz",
      "sahil",
      "torpaq",
      "okean",
      "qayıq"
    ],
    "category": "Təbiət və coğrafiya"
  },
  {
    "id": "2089",
    "word": "soyuq ada",
    "forbidden": [
      "dəniz",
      "sahil",
      "torpaq",
      "okean",
      "qayıq"
    ],
    "category": "Təbiət və coğrafiya"
  },
  {
    "id": "2090",
    "word": "ağır ada",
    "forbidden": [
      "dəniz",
      "sahil",
      "torpaq",
      "okean",
      "qayıq"
    ],
    "category": "Təbiət və coğrafiya"
  },
  {
    "id": "2091",
    "word": "yüngül ada",
    "forbidden": [
      "dəniz",
      "sahil",
      "torpaq",
      "okean",
      "qayıq"
    ],
    "category": "Təbiət və coğrafiya"
  },
  {
    "id": "2092",
    "word": "nəhəng ada",
    "forbidden": [
      "dəniz",
      "sahil",
      "torpaq",
      "okean",
      "qayıq"
    ],
    "category": "Təbiət və coğrafiya"
  },
  {
    "id": "2093",
    "word": "mini ada",
    "forbidden": [
      "dəniz",
      "sahil",
      "torpaq",
      "okean",
      "qayıq"
    ],
    "category": "Təbiət və coğrafiya"
  },
  {
    "id": "2094",
    "word": "məşhur ada",
    "forbidden": [
      "dəniz",
      "sahil",
      "torpaq",
      "okean",
      "qayıq"
    ],
    "category": "Təbiət və coğrafiya"
  },
  {
    "id": "2095",
    "word": "nadir ada",
    "forbidden": [
      "dəniz",
      "sahil",
      "torpaq",
      "okean",
      "qayıq"
    ],
    "category": "Təbiət və coğrafiya"
  },
  {
    "id": "2096",
    "word": "təbii ada",
    "forbidden": [
      "dəniz",
      "sahil",
      "torpaq",
      "okean",
      "qayıq"
    ],
    "category": "Təbiət və coğrafiya"
  },
  {
    "id": "2097",
    "word": "süni ada",
    "forbidden": [
      "dəniz",
      "sahil",
      "torpaq",
      "okean",
      "qayıq"
    ],
    "category": "Təbiət və coğrafiya"
  },
  {
    "id": "2098",
    "word": "şəffaf ada",
    "forbidden": [
      "dəniz",
      "sahil",
      "torpaq",
      "okean",
      "qayıq"
    ],
    "category": "Təbiət və coğrafiya"
  },
  {
    "id": "2099",
    "word": "qızılı ada",
    "forbidden": [
      "dəniz",
      "sahil",
      "torpaq",
      "okean",
      "qayıq"
    ],
    "category": "Təbiət və coğrafiya"
  },
  {
    "id": "2100",
    "word": "gümüşü ada",
    "forbidden": [
      "dəniz",
      "sahil",
      "torpaq",
      "okean",
      "qayıq"
    ],
    "category": "Təbiət və coğrafiya"
  },
  {
    "id": "2101",
    "word": "köhnə avtomobil",
    "forbidden": [
      "sükan",
      "mühərrik",
      "təkər",
      "yanacaq",
      "yol"
    ],
    "category": "Nəqliyyat"
  },
  {
    "id": "2102",
    "word": "yeni avtomobil",
    "forbidden": [
      "sükan",
      "mühərrik",
      "təkər",
      "yanacaq",
      "yol"
    ],
    "category": "Nəqliyyat"
  },
  {
    "id": "2103",
    "word": "böyük avtomobil",
    "forbidden": [
      "sükan",
      "mühərrik",
      "təkər",
      "yanacaq",
      "yol"
    ],
    "category": "Nəqliyyat"
  },
  {
    "id": "2104",
    "word": "kiçik avtomobil",
    "forbidden": [
      "sükan",
      "mühərrik",
      "təkər",
      "yanacaq",
      "yol"
    ],
    "category": "Nəqliyyat"
  },
  {
    "id": "2105",
    "word": "rəngli avtomobil",
    "forbidden": [
      "sükan",
      "mühərrik",
      "təkər",
      "yanacaq",
      "yol"
    ],
    "category": "Nəqliyyat"
  },
  {
    "id": "2106",
    "word": "səssiz avtomobil",
    "forbidden": [
      "sükan",
      "mühərrik",
      "təkər",
      "yanacaq",
      "yol"
    ],
    "category": "Nəqliyyat"
  },
  {
    "id": "2107",
    "word": "sürətli avtomobil",
    "forbidden": [
      "sükan",
      "mühərrik",
      "təkər",
      "yanacaq",
      "yol"
    ],
    "category": "Nəqliyyat"
  },
  {
    "id": "2108",
    "word": "yavaş avtomobil",
    "forbidden": [
      "sükan",
      "mühərrik",
      "təkər",
      "yanacaq",
      "yol"
    ],
    "category": "Nəqliyyat"
  },
  {
    "id": "2109",
    "word": "ağıllı avtomobil",
    "forbidden": [
      "sükan",
      "mühərrik",
      "təkər",
      "yanacaq",
      "yol"
    ],
    "category": "Nəqliyyat"
  },
  {
    "id": "2110",
    "word": "qəribə avtomobil",
    "forbidden": [
      "sükan",
      "mühərrik",
      "təkər",
      "yanacaq",
      "yol"
    ],
    "category": "Nəqliyyat"
  },
  {
    "id": "2111",
    "word": "gizli avtomobil",
    "forbidden": [
      "sükan",
      "mühərrik",
      "təkər",
      "yanacaq",
      "yol"
    ],
    "category": "Nəqliyyat"
  },
  {
    "id": "2112",
    "word": "parlaq avtomobil",
    "forbidden": [
      "sükan",
      "mühərrik",
      "təkər",
      "yanacaq",
      "yol"
    ],
    "category": "Nəqliyyat"
  },
  {
    "id": "2113",
    "word": "qaranlıq avtomobil",
    "forbidden": [
      "sükan",
      "mühərrik",
      "təkər",
      "yanacaq",
      "yol"
    ],
    "category": "Nəqliyyat"
  },
  {
    "id": "2114",
    "word": "bahalı avtomobil",
    "forbidden": [
      "sükan",
      "mühərrik",
      "təkər",
      "yanacaq",
      "yol"
    ],
    "category": "Nəqliyyat"
  },
  {
    "id": "2115",
    "word": "ucuz avtomobil",
    "forbidden": [
      "sükan",
      "mühərrik",
      "təkər",
      "yanacaq",
      "yol"
    ],
    "category": "Nəqliyyat"
  },
  {
    "id": "2116",
    "word": "yumşaq avtomobil",
    "forbidden": [
      "sükan",
      "mühərrik",
      "təkər",
      "yanacaq",
      "yol"
    ],
    "category": "Nəqliyyat"
  },
  {
    "id": "2117",
    "word": "sərt avtomobil",
    "forbidden": [
      "sükan",
      "mühərrik",
      "təkər",
      "yanacaq",
      "yol"
    ],
    "category": "Nəqliyyat"
  },
  {
    "id": "2118",
    "word": "isti avtomobil",
    "forbidden": [
      "sükan",
      "mühərrik",
      "təkər",
      "yanacaq",
      "yol"
    ],
    "category": "Nəqliyyat"
  },
  {
    "id": "2119",
    "word": "soyuq avtomobil",
    "forbidden": [
      "sükan",
      "mühərrik",
      "təkər",
      "yanacaq",
      "yol"
    ],
    "category": "Nəqliyyat"
  },
  {
    "id": "2120",
    "word": "ağır avtomobil",
    "forbidden": [
      "sükan",
      "mühərrik",
      "təkər",
      "yanacaq",
      "yol"
    ],
    "category": "Nəqliyyat"
  },
  {
    "id": "2121",
    "word": "yüngül avtomobil",
    "forbidden": [
      "sükan",
      "mühərrik",
      "təkər",
      "yanacaq",
      "yol"
    ],
    "category": "Nəqliyyat"
  },
  {
    "id": "2122",
    "word": "nəhəng avtomobil",
    "forbidden": [
      "sükan",
      "mühərrik",
      "təkər",
      "yanacaq",
      "yol"
    ],
    "category": "Nəqliyyat"
  },
  {
    "id": "2123",
    "word": "mini avtomobil",
    "forbidden": [
      "sükan",
      "mühərrik",
      "təkər",
      "yanacaq",
      "yol"
    ],
    "category": "Nəqliyyat"
  },
  {
    "id": "2124",
    "word": "məşhur avtomobil",
    "forbidden": [
      "sükan",
      "mühərrik",
      "təkər",
      "yanacaq",
      "yol"
    ],
    "category": "Nəqliyyat"
  },
  {
    "id": "2125",
    "word": "nadir avtomobil",
    "forbidden": [
      "sükan",
      "mühərrik",
      "təkər",
      "yanacaq",
      "yol"
    ],
    "category": "Nəqliyyat"
  },
  {
    "id": "2126",
    "word": "təbii avtomobil",
    "forbidden": [
      "sükan",
      "mühərrik",
      "təkər",
      "yanacaq",
      "yol"
    ],
    "category": "Nəqliyyat"
  },
  {
    "id": "2127",
    "word": "süni avtomobil",
    "forbidden": [
      "sükan",
      "mühərrik",
      "təkər",
      "yanacaq",
      "yol"
    ],
    "category": "Nəqliyyat"
  },
  {
    "id": "2128",
    "word": "şəffaf avtomobil",
    "forbidden": [
      "sükan",
      "mühərrik",
      "təkər",
      "yanacaq",
      "yol"
    ],
    "category": "Nəqliyyat"
  },
  {
    "id": "2129",
    "word": "qızılı avtomobil",
    "forbidden": [
      "sükan",
      "mühərrik",
      "təkər",
      "yanacaq",
      "yol"
    ],
    "category": "Nəqliyyat"
  },
  {
    "id": "2130",
    "word": "gümüşü avtomobil",
    "forbidden": [
      "sükan",
      "mühərrik",
      "təkər",
      "yanacaq",
      "yol"
    ],
    "category": "Nəqliyyat"
  },
  {
    "id": "2131",
    "word": "köhnə avtobus",
    "forbidden": [
      "sərnişin",
      "dayanacaq",
      "marşrut",
      "sürücü",
      "bilet"
    ],
    "category": "Nəqliyyat"
  },
  {
    "id": "2132",
    "word": "yeni avtobus",
    "forbidden": [
      "sərnişin",
      "dayanacaq",
      "marşrut",
      "sürücü",
      "bilet"
    ],
    "category": "Nəqliyyat"
  },
  {
    "id": "2133",
    "word": "böyük avtobus",
    "forbidden": [
      "sərnişin",
      "dayanacaq",
      "marşrut",
      "sürücü",
      "bilet"
    ],
    "category": "Nəqliyyat"
  },
  {
    "id": "2134",
    "word": "kiçik avtobus",
    "forbidden": [
      "sərnişin",
      "dayanacaq",
      "marşrut",
      "sürücü",
      "bilet"
    ],
    "category": "Nəqliyyat"
  },
  {
    "id": "2135",
    "word": "rəngli avtobus",
    "forbidden": [
      "sərnişin",
      "dayanacaq",
      "marşrut",
      "sürücü",
      "bilet"
    ],
    "category": "Nəqliyyat"
  },
  {
    "id": "2136",
    "word": "səssiz avtobus",
    "forbidden": [
      "sərnişin",
      "dayanacaq",
      "marşrut",
      "sürücü",
      "bilet"
    ],
    "category": "Nəqliyyat"
  },
  {
    "id": "2137",
    "word": "sürətli avtobus",
    "forbidden": [
      "sərnişin",
      "dayanacaq",
      "marşrut",
      "sürücü",
      "bilet"
    ],
    "category": "Nəqliyyat"
  },
  {
    "id": "2138",
    "word": "yavaş avtobus",
    "forbidden": [
      "sərnişin",
      "dayanacaq",
      "marşrut",
      "sürücü",
      "bilet"
    ],
    "category": "Nəqliyyat"
  },
  {
    "id": "2139",
    "word": "ağıllı avtobus",
    "forbidden": [
      "sərnişin",
      "dayanacaq",
      "marşrut",
      "sürücü",
      "bilet"
    ],
    "category": "Nəqliyyat"
  },
  {
    "id": "2140",
    "word": "qəribə avtobus",
    "forbidden": [
      "sərnişin",
      "dayanacaq",
      "marşrut",
      "sürücü",
      "bilet"
    ],
    "category": "Nəqliyyat"
  },
  {
    "id": "2141",
    "word": "gizli avtobus",
    "forbidden": [
      "sərnişin",
      "dayanacaq",
      "marşrut",
      "sürücü",
      "bilet"
    ],
    "category": "Nəqliyyat"
  },
  {
    "id": "2142",
    "word": "parlaq avtobus",
    "forbidden": [
      "sərnişin",
      "dayanacaq",
      "marşrut",
      "sürücü",
      "bilet"
    ],
    "category": "Nəqliyyat"
  },
  {
    "id": "2143",
    "word": "qaranlıq avtobus",
    "forbidden": [
      "sərnişin",
      "dayanacaq",
      "marşrut",
      "sürücü",
      "bilet"
    ],
    "category": "Nəqliyyat"
  },
  {
    "id": "2144",
    "word": "bahalı avtobus",
    "forbidden": [
      "sərnişin",
      "dayanacaq",
      "marşrut",
      "sürücü",
      "bilet"
    ],
    "category": "Nəqliyyat"
  },
  {
    "id": "2145",
    "word": "ucuz avtobus",
    "forbidden": [
      "sərnişin",
      "dayanacaq",
      "marşrut",
      "sürücü",
      "bilet"
    ],
    "category": "Nəqliyyat"
  },
  {
    "id": "2146",
    "word": "yumşaq avtobus",
    "forbidden": [
      "sərnişin",
      "dayanacaq",
      "marşrut",
      "sürücü",
      "bilet"
    ],
    "category": "Nəqliyyat"
  },
  {
    "id": "2147",
    "word": "sərt avtobus",
    "forbidden": [
      "sərnişin",
      "dayanacaq",
      "marşrut",
      "sürücü",
      "bilet"
    ],
    "category": "Nəqliyyat"
  },
  {
    "id": "2148",
    "word": "isti avtobus",
    "forbidden": [
      "sərnişin",
      "dayanacaq",
      "marşrut",
      "sürücü",
      "bilet"
    ],
    "category": "Nəqliyyat"
  },
  {
    "id": "2149",
    "word": "soyuq avtobus",
    "forbidden": [
      "sərnişin",
      "dayanacaq",
      "marşrut",
      "sürücü",
      "bilet"
    ],
    "category": "Nəqliyyat"
  },
  {
    "id": "2150",
    "word": "ağır avtobus",
    "forbidden": [
      "sərnişin",
      "dayanacaq",
      "marşrut",
      "sürücü",
      "bilet"
    ],
    "category": "Nəqliyyat"
  },
  {
    "id": "2151",
    "word": "yüngül avtobus",
    "forbidden": [
      "sərnişin",
      "dayanacaq",
      "marşrut",
      "sürücü",
      "bilet"
    ],
    "category": "Nəqliyyat"
  },
  {
    "id": "2152",
    "word": "nəhəng avtobus",
    "forbidden": [
      "sərnişin",
      "dayanacaq",
      "marşrut",
      "sürücü",
      "bilet"
    ],
    "category": "Nəqliyyat"
  },
  {
    "id": "2153",
    "word": "mini avtobus",
    "forbidden": [
      "sərnişin",
      "dayanacaq",
      "marşrut",
      "sürücü",
      "bilet"
    ],
    "category": "Nəqliyyat"
  },
  {
    "id": "2154",
    "word": "məşhur avtobus",
    "forbidden": [
      "sərnişin",
      "dayanacaq",
      "marşrut",
      "sürücü",
      "bilet"
    ],
    "category": "Nəqliyyat"
  },
  {
    "id": "2155",
    "word": "nadir avtobus",
    "forbidden": [
      "sərnişin",
      "dayanacaq",
      "marşrut",
      "sürücü",
      "bilet"
    ],
    "category": "Nəqliyyat"
  },
  {
    "id": "2156",
    "word": "təbii avtobus",
    "forbidden": [
      "sərnişin",
      "dayanacaq",
      "marşrut",
      "sürücü",
      "bilet"
    ],
    "category": "Nəqliyyat"
  },
  {
    "id": "2157",
    "word": "süni avtobus",
    "forbidden": [
      "sərnişin",
      "dayanacaq",
      "marşrut",
      "sürücü",
      "bilet"
    ],
    "category": "Nəqliyyat"
  },
  {
    "id": "2158",
    "word": "şəffaf avtobus",
    "forbidden": [
      "sərnişin",
      "dayanacaq",
      "marşrut",
      "sürücü",
      "bilet"
    ],
    "category": "Nəqliyyat"
  },
  {
    "id": "2159",
    "word": "qızılı avtobus",
    "forbidden": [
      "sərnişin",
      "dayanacaq",
      "marşrut",
      "sürücü",
      "bilet"
    ],
    "category": "Nəqliyyat"
  },
  {
    "id": "2160",
    "word": "gümüşü avtobus",
    "forbidden": [
      "sərnişin",
      "dayanacaq",
      "marşrut",
      "sürücü",
      "bilet"
    ],
    "category": "Nəqliyyat"
  },
  {
    "id": "2161",
    "word": "köhnə qatar",
    "forbidden": [
      "rels",
      "vaqon",
      "stansiya",
      "lokomotiv",
      "bilet"
    ],
    "category": "Nəqliyyat"
  },
  {
    "id": "2162",
    "word": "yeni qatar",
    "forbidden": [
      "rels",
      "vaqon",
      "stansiya",
      "lokomotiv",
      "bilet"
    ],
    "category": "Nəqliyyat"
  },
  {
    "id": "2163",
    "word": "böyük qatar",
    "forbidden": [
      "rels",
      "vaqon",
      "stansiya",
      "lokomotiv",
      "bilet"
    ],
    "category": "Nəqliyyat"
  },
  {
    "id": "2164",
    "word": "kiçik qatar",
    "forbidden": [
      "rels",
      "vaqon",
      "stansiya",
      "lokomotiv",
      "bilet"
    ],
    "category": "Nəqliyyat"
  },
  {
    "id": "2165",
    "word": "rəngli qatar",
    "forbidden": [
      "rels",
      "vaqon",
      "stansiya",
      "lokomotiv",
      "bilet"
    ],
    "category": "Nəqliyyat"
  },
  {
    "id": "2166",
    "word": "səssiz qatar",
    "forbidden": [
      "rels",
      "vaqon",
      "stansiya",
      "lokomotiv",
      "bilet"
    ],
    "category": "Nəqliyyat"
  },
  {
    "id": "2167",
    "word": "sürətli qatar",
    "forbidden": [
      "rels",
      "vaqon",
      "stansiya",
      "lokomotiv",
      "bilet"
    ],
    "category": "Nəqliyyat"
  },
  {
    "id": "2168",
    "word": "yavaş qatar",
    "forbidden": [
      "rels",
      "vaqon",
      "stansiya",
      "lokomotiv",
      "bilet"
    ],
    "category": "Nəqliyyat"
  },
  {
    "id": "2169",
    "word": "ağıllı qatar",
    "forbidden": [
      "rels",
      "vaqon",
      "stansiya",
      "lokomotiv",
      "bilet"
    ],
    "category": "Nəqliyyat"
  },
  {
    "id": "2170",
    "word": "qəribə qatar",
    "forbidden": [
      "rels",
      "vaqon",
      "stansiya",
      "lokomotiv",
      "bilet"
    ],
    "category": "Nəqliyyat"
  },
  {
    "id": "2171",
    "word": "gizli qatar",
    "forbidden": [
      "rels",
      "vaqon",
      "stansiya",
      "lokomotiv",
      "bilet"
    ],
    "category": "Nəqliyyat"
  },
  {
    "id": "2172",
    "word": "parlaq qatar",
    "forbidden": [
      "rels",
      "vaqon",
      "stansiya",
      "lokomotiv",
      "bilet"
    ],
    "category": "Nəqliyyat"
  },
  {
    "id": "2173",
    "word": "qaranlıq qatar",
    "forbidden": [
      "rels",
      "vaqon",
      "stansiya",
      "lokomotiv",
      "bilet"
    ],
    "category": "Nəqliyyat"
  },
  {
    "id": "2174",
    "word": "bahalı qatar",
    "forbidden": [
      "rels",
      "vaqon",
      "stansiya",
      "lokomotiv",
      "bilet"
    ],
    "category": "Nəqliyyat"
  },
  {
    "id": "2175",
    "word": "ucuz qatar",
    "forbidden": [
      "rels",
      "vaqon",
      "stansiya",
      "lokomotiv",
      "bilet"
    ],
    "category": "Nəqliyyat"
  },
  {
    "id": "2176",
    "word": "yumşaq qatar",
    "forbidden": [
      "rels",
      "vaqon",
      "stansiya",
      "lokomotiv",
      "bilet"
    ],
    "category": "Nəqliyyat"
  },
  {
    "id": "2177",
    "word": "sərt qatar",
    "forbidden": [
      "rels",
      "vaqon",
      "stansiya",
      "lokomotiv",
      "bilet"
    ],
    "category": "Nəqliyyat"
  },
  {
    "id": "2178",
    "word": "isti qatar",
    "forbidden": [
      "rels",
      "vaqon",
      "stansiya",
      "lokomotiv",
      "bilet"
    ],
    "category": "Nəqliyyat"
  },
  {
    "id": "2179",
    "word": "soyuq qatar",
    "forbidden": [
      "rels",
      "vaqon",
      "stansiya",
      "lokomotiv",
      "bilet"
    ],
    "category": "Nəqliyyat"
  },
  {
    "id": "2180",
    "word": "ağır qatar",
    "forbidden": [
      "rels",
      "vaqon",
      "stansiya",
      "lokomotiv",
      "bilet"
    ],
    "category": "Nəqliyyat"
  },
  {
    "id": "2181",
    "word": "yüngül qatar",
    "forbidden": [
      "rels",
      "vaqon",
      "stansiya",
      "lokomotiv",
      "bilet"
    ],
    "category": "Nəqliyyat"
  },
  {
    "id": "2182",
    "word": "nəhəng qatar",
    "forbidden": [
      "rels",
      "vaqon",
      "stansiya",
      "lokomotiv",
      "bilet"
    ],
    "category": "Nəqliyyat"
  },
  {
    "id": "2183",
    "word": "mini qatar",
    "forbidden": [
      "rels",
      "vaqon",
      "stansiya",
      "lokomotiv",
      "bilet"
    ],
    "category": "Nəqliyyat"
  },
  {
    "id": "2184",
    "word": "məşhur qatar",
    "forbidden": [
      "rels",
      "vaqon",
      "stansiya",
      "lokomotiv",
      "bilet"
    ],
    "category": "Nəqliyyat"
  },
  {
    "id": "2185",
    "word": "nadir qatar",
    "forbidden": [
      "rels",
      "vaqon",
      "stansiya",
      "lokomotiv",
      "bilet"
    ],
    "category": "Nəqliyyat"
  },
  {
    "id": "2186",
    "word": "təbii qatar",
    "forbidden": [
      "rels",
      "vaqon",
      "stansiya",
      "lokomotiv",
      "bilet"
    ],
    "category": "Nəqliyyat"
  },
  {
    "id": "2187",
    "word": "süni qatar",
    "forbidden": [
      "rels",
      "vaqon",
      "stansiya",
      "lokomotiv",
      "bilet"
    ],
    "category": "Nəqliyyat"
  },
  {
    "id": "2188",
    "word": "şəffaf qatar",
    "forbidden": [
      "rels",
      "vaqon",
      "stansiya",
      "lokomotiv",
      "bilet"
    ],
    "category": "Nəqliyyat"
  },
  {
    "id": "2189",
    "word": "qızılı qatar",
    "forbidden": [
      "rels",
      "vaqon",
      "stansiya",
      "lokomotiv",
      "bilet"
    ],
    "category": "Nəqliyyat"
  },
  {
    "id": "2190",
    "word": "gümüşü qatar",
    "forbidden": [
      "rels",
      "vaqon",
      "stansiya",
      "lokomotiv",
      "bilet"
    ],
    "category": "Nəqliyyat"
  },
  {
    "id": "2191",
    "word": "köhnə təyyarə",
    "forbidden": [
      "qanad",
      "uçuş",
      "pilot",
      "hava limanı",
      "sərnişin"
    ],
    "category": "Nəqliyyat"
  },
  {
    "id": "2192",
    "word": "yeni təyyarə",
    "forbidden": [
      "qanad",
      "uçuş",
      "pilot",
      "hava limanı",
      "sərnişin"
    ],
    "category": "Nəqliyyat"
  },
  {
    "id": "2193",
    "word": "böyük təyyarə",
    "forbidden": [
      "qanad",
      "uçuş",
      "pilot",
      "hava limanı",
      "sərnişin"
    ],
    "category": "Nəqliyyat"
  },
  {
    "id": "2194",
    "word": "kiçik təyyarə",
    "forbidden": [
      "qanad",
      "uçuş",
      "pilot",
      "hava limanı",
      "sərnişin"
    ],
    "category": "Nəqliyyat"
  },
  {
    "id": "2195",
    "word": "rəngli təyyarə",
    "forbidden": [
      "qanad",
      "uçuş",
      "pilot",
      "hava limanı",
      "sərnişin"
    ],
    "category": "Nəqliyyat"
  },
  {
    "id": "2196",
    "word": "səssiz təyyarə",
    "forbidden": [
      "qanad",
      "uçuş",
      "pilot",
      "hava limanı",
      "sərnişin"
    ],
    "category": "Nəqliyyat"
  },
  {
    "id": "2197",
    "word": "sürətli təyyarə",
    "forbidden": [
      "qanad",
      "uçuş",
      "pilot",
      "hava limanı",
      "sərnişin"
    ],
    "category": "Nəqliyyat"
  },
  {
    "id": "2198",
    "word": "yavaş təyyarə",
    "forbidden": [
      "qanad",
      "uçuş",
      "pilot",
      "hava limanı",
      "sərnişin"
    ],
    "category": "Nəqliyyat"
  },
  {
    "id": "2199",
    "word": "ağıllı təyyarə",
    "forbidden": [
      "qanad",
      "uçuş",
      "pilot",
      "hava limanı",
      "sərnişin"
    ],
    "category": "Nəqliyyat"
  },
  {
    "id": "2200",
    "word": "qəribə təyyarə",
    "forbidden": [
      "qanad",
      "uçuş",
      "pilot",
      "hava limanı",
      "sərnişin"
    ],
    "category": "Nəqliyyat"
  },
  {
    "id": "2201",
    "word": "gizli təyyarə",
    "forbidden": [
      "qanad",
      "uçuş",
      "pilot",
      "hava limanı",
      "sərnişin"
    ],
    "category": "Nəqliyyat"
  },
  {
    "id": "2202",
    "word": "parlaq təyyarə",
    "forbidden": [
      "qanad",
      "uçuş",
      "pilot",
      "hava limanı",
      "sərnişin"
    ],
    "category": "Nəqliyyat"
  },
  {
    "id": "2203",
    "word": "qaranlıq təyyarə",
    "forbidden": [
      "qanad",
      "uçuş",
      "pilot",
      "hava limanı",
      "sərnişin"
    ],
    "category": "Nəqliyyat"
  },
  {
    "id": "2204",
    "word": "bahalı təyyarə",
    "forbidden": [
      "qanad",
      "uçuş",
      "pilot",
      "hava limanı",
      "sərnişin"
    ],
    "category": "Nəqliyyat"
  },
  {
    "id": "2205",
    "word": "ucuz təyyarə",
    "forbidden": [
      "qanad",
      "uçuş",
      "pilot",
      "hava limanı",
      "sərnişin"
    ],
    "category": "Nəqliyyat"
  },
  {
    "id": "2206",
    "word": "yumşaq təyyarə",
    "forbidden": [
      "qanad",
      "uçuş",
      "pilot",
      "hava limanı",
      "sərnişin"
    ],
    "category": "Nəqliyyat"
  },
  {
    "id": "2207",
    "word": "sərt təyyarə",
    "forbidden": [
      "qanad",
      "uçuş",
      "pilot",
      "hava limanı",
      "sərnişin"
    ],
    "category": "Nəqliyyat"
  },
  {
    "id": "2208",
    "word": "isti təyyarə",
    "forbidden": [
      "qanad",
      "uçuş",
      "pilot",
      "hava limanı",
      "sərnişin"
    ],
    "category": "Nəqliyyat"
  },
  {
    "id": "2209",
    "word": "soyuq təyyarə",
    "forbidden": [
      "qanad",
      "uçuş",
      "pilot",
      "hava limanı",
      "sərnişin"
    ],
    "category": "Nəqliyyat"
  },
  {
    "id": "2210",
    "word": "ağır təyyarə",
    "forbidden": [
      "qanad",
      "uçuş",
      "pilot",
      "hava limanı",
      "sərnişin"
    ],
    "category": "Nəqliyyat"
  },
  {
    "id": "2211",
    "word": "yüngül təyyarə",
    "forbidden": [
      "qanad",
      "uçuş",
      "pilot",
      "hava limanı",
      "sərnişin"
    ],
    "category": "Nəqliyyat"
  },
  {
    "id": "2212",
    "word": "nəhəng təyyarə",
    "forbidden": [
      "qanad",
      "uçuş",
      "pilot",
      "hava limanı",
      "sərnişin"
    ],
    "category": "Nəqliyyat"
  },
  {
    "id": "2213",
    "word": "mini təyyarə",
    "forbidden": [
      "qanad",
      "uçuş",
      "pilot",
      "hava limanı",
      "sərnişin"
    ],
    "category": "Nəqliyyat"
  },
  {
    "id": "2214",
    "word": "məşhur təyyarə",
    "forbidden": [
      "qanad",
      "uçuş",
      "pilot",
      "hava limanı",
      "sərnişin"
    ],
    "category": "Nəqliyyat"
  },
  {
    "id": "2215",
    "word": "nadir təyyarə",
    "forbidden": [
      "qanad",
      "uçuş",
      "pilot",
      "hava limanı",
      "sərnişin"
    ],
    "category": "Nəqliyyat"
  },
  {
    "id": "2216",
    "word": "təbii təyyarə",
    "forbidden": [
      "qanad",
      "uçuş",
      "pilot",
      "hava limanı",
      "sərnişin"
    ],
    "category": "Nəqliyyat"
  },
  {
    "id": "2217",
    "word": "süni təyyarə",
    "forbidden": [
      "qanad",
      "uçuş",
      "pilot",
      "hava limanı",
      "sərnişin"
    ],
    "category": "Nəqliyyat"
  },
  {
    "id": "2218",
    "word": "şəffaf təyyarə",
    "forbidden": [
      "qanad",
      "uçuş",
      "pilot",
      "hava limanı",
      "sərnişin"
    ],
    "category": "Nəqliyyat"
  },
  {
    "id": "2219",
    "word": "qızılı təyyarə",
    "forbidden": [
      "qanad",
      "uçuş",
      "pilot",
      "hava limanı",
      "sərnişin"
    ],
    "category": "Nəqliyyat"
  },
  {
    "id": "2220",
    "word": "gümüşü təyyarə",
    "forbidden": [
      "qanad",
      "uçuş",
      "pilot",
      "hava limanı",
      "sərnişin"
    ],
    "category": "Nəqliyyat"
  },
  {
    "id": "2221",
    "word": "köhnə gəmi",
    "forbidden": [
      "dəniz",
      "kapitan",
      "liman",
      "göyərtə",
      "lövbər"
    ],
    "category": "Nəqliyyat"
  },
  {
    "id": "2222",
    "word": "yeni gəmi",
    "forbidden": [
      "dəniz",
      "kapitan",
      "liman",
      "göyərtə",
      "lövbər"
    ],
    "category": "Nəqliyyat"
  },
  {
    "id": "2223",
    "word": "böyük gəmi",
    "forbidden": [
      "dəniz",
      "kapitan",
      "liman",
      "göyərtə",
      "lövbər"
    ],
    "category": "Nəqliyyat"
  },
  {
    "id": "2224",
    "word": "kiçik gəmi",
    "forbidden": [
      "dəniz",
      "kapitan",
      "liman",
      "göyərtə",
      "lövbər"
    ],
    "category": "Nəqliyyat"
  },
  {
    "id": "2225",
    "word": "rəngli gəmi",
    "forbidden": [
      "dəniz",
      "kapitan",
      "liman",
      "göyərtə",
      "lövbər"
    ],
    "category": "Nəqliyyat"
  },
  {
    "id": "2226",
    "word": "səssiz gəmi",
    "forbidden": [
      "dəniz",
      "kapitan",
      "liman",
      "göyərtə",
      "lövbər"
    ],
    "category": "Nəqliyyat"
  },
  {
    "id": "2227",
    "word": "sürətli gəmi",
    "forbidden": [
      "dəniz",
      "kapitan",
      "liman",
      "göyərtə",
      "lövbər"
    ],
    "category": "Nəqliyyat"
  },
  {
    "id": "2228",
    "word": "yavaş gəmi",
    "forbidden": [
      "dəniz",
      "kapitan",
      "liman",
      "göyərtə",
      "lövbər"
    ],
    "category": "Nəqliyyat"
  },
  {
    "id": "2229",
    "word": "ağıllı gəmi",
    "forbidden": [
      "dəniz",
      "kapitan",
      "liman",
      "göyərtə",
      "lövbər"
    ],
    "category": "Nəqliyyat"
  },
  {
    "id": "2230",
    "word": "qəribə gəmi",
    "forbidden": [
      "dəniz",
      "kapitan",
      "liman",
      "göyərtə",
      "lövbər"
    ],
    "category": "Nəqliyyat"
  },
  {
    "id": "2231",
    "word": "gizli gəmi",
    "forbidden": [
      "dəniz",
      "kapitan",
      "liman",
      "göyərtə",
      "lövbər"
    ],
    "category": "Nəqliyyat"
  },
  {
    "id": "2232",
    "word": "parlaq gəmi",
    "forbidden": [
      "dəniz",
      "kapitan",
      "liman",
      "göyərtə",
      "lövbər"
    ],
    "category": "Nəqliyyat"
  },
  {
    "id": "2233",
    "word": "qaranlıq gəmi",
    "forbidden": [
      "dəniz",
      "kapitan",
      "liman",
      "göyərtə",
      "lövbər"
    ],
    "category": "Nəqliyyat"
  },
  {
    "id": "2234",
    "word": "bahalı gəmi",
    "forbidden": [
      "dəniz",
      "kapitan",
      "liman",
      "göyərtə",
      "lövbər"
    ],
    "category": "Nəqliyyat"
  },
  {
    "id": "2235",
    "word": "ucuz gəmi",
    "forbidden": [
      "dəniz",
      "kapitan",
      "liman",
      "göyərtə",
      "lövbər"
    ],
    "category": "Nəqliyyat"
  },
  {
    "id": "2236",
    "word": "yumşaq gəmi",
    "forbidden": [
      "dəniz",
      "kapitan",
      "liman",
      "göyərtə",
      "lövbər"
    ],
    "category": "Nəqliyyat"
  },
  {
    "id": "2237",
    "word": "sərt gəmi",
    "forbidden": [
      "dəniz",
      "kapitan",
      "liman",
      "göyərtə",
      "lövbər"
    ],
    "category": "Nəqliyyat"
  },
  {
    "id": "2238",
    "word": "isti gəmi",
    "forbidden": [
      "dəniz",
      "kapitan",
      "liman",
      "göyərtə",
      "lövbər"
    ],
    "category": "Nəqliyyat"
  },
  {
    "id": "2239",
    "word": "soyuq gəmi",
    "forbidden": [
      "dəniz",
      "kapitan",
      "liman",
      "göyərtə",
      "lövbər"
    ],
    "category": "Nəqliyyat"
  },
  {
    "id": "2240",
    "word": "ağır gəmi",
    "forbidden": [
      "dəniz",
      "kapitan",
      "liman",
      "göyərtə",
      "lövbər"
    ],
    "category": "Nəqliyyat"
  },
  {
    "id": "2241",
    "word": "yüngül gəmi",
    "forbidden": [
      "dəniz",
      "kapitan",
      "liman",
      "göyərtə",
      "lövbər"
    ],
    "category": "Nəqliyyat"
  },
  {
    "id": "2242",
    "word": "nəhəng gəmi",
    "forbidden": [
      "dəniz",
      "kapitan",
      "liman",
      "göyərtə",
      "lövbər"
    ],
    "category": "Nəqliyyat"
  },
  {
    "id": "2243",
    "word": "mini gəmi",
    "forbidden": [
      "dəniz",
      "kapitan",
      "liman",
      "göyərtə",
      "lövbər"
    ],
    "category": "Nəqliyyat"
  },
  {
    "id": "2244",
    "word": "məşhur gəmi",
    "forbidden": [
      "dəniz",
      "kapitan",
      "liman",
      "göyərtə",
      "lövbər"
    ],
    "category": "Nəqliyyat"
  },
  {
    "id": "2245",
    "word": "nadir gəmi",
    "forbidden": [
      "dəniz",
      "kapitan",
      "liman",
      "göyərtə",
      "lövbər"
    ],
    "category": "Nəqliyyat"
  },
  {
    "id": "2246",
    "word": "təbii gəmi",
    "forbidden": [
      "dəniz",
      "kapitan",
      "liman",
      "göyərtə",
      "lövbər"
    ],
    "category": "Nəqliyyat"
  },
  {
    "id": "2247",
    "word": "süni gəmi",
    "forbidden": [
      "dəniz",
      "kapitan",
      "liman",
      "göyərtə",
      "lövbər"
    ],
    "category": "Nəqliyyat"
  },
  {
    "id": "2248",
    "word": "şəffaf gəmi",
    "forbidden": [
      "dəniz",
      "kapitan",
      "liman",
      "göyərtə",
      "lövbər"
    ],
    "category": "Nəqliyyat"
  },
  {
    "id": "2249",
    "word": "qızılı gəmi",
    "forbidden": [
      "dəniz",
      "kapitan",
      "liman",
      "göyərtə",
      "lövbər"
    ],
    "category": "Nəqliyyat"
  },
  {
    "id": "2250",
    "word": "gümüşü gəmi",
    "forbidden": [
      "dəniz",
      "kapitan",
      "liman",
      "göyərtə",
      "lövbər"
    ],
    "category": "Nəqliyyat"
  },
  {
    "id": "2251",
    "word": "köhnə motosiklet",
    "forbidden": [
      "dəbilqə",
      "mühərrik",
      "iki təkər",
      "sürət",
      "yol"
    ],
    "category": "Nəqliyyat"
  },
  {
    "id": "2252",
    "word": "yeni motosiklet",
    "forbidden": [
      "dəbilqə",
      "mühərrik",
      "iki təkər",
      "sürət",
      "yol"
    ],
    "category": "Nəqliyyat"
  },
  {
    "id": "2253",
    "word": "böyük motosiklet",
    "forbidden": [
      "dəbilqə",
      "mühərrik",
      "iki təkər",
      "sürət",
      "yol"
    ],
    "category": "Nəqliyyat"
  },
  {
    "id": "2254",
    "word": "kiçik motosiklet",
    "forbidden": [
      "dəbilqə",
      "mühərrik",
      "iki təkər",
      "sürət",
      "yol"
    ],
    "category": "Nəqliyyat"
  },
  {
    "id": "2255",
    "word": "rəngli motosiklet",
    "forbidden": [
      "dəbilqə",
      "mühərrik",
      "iki təkər",
      "sürət",
      "yol"
    ],
    "category": "Nəqliyyat"
  },
  {
    "id": "2256",
    "word": "səssiz motosiklet",
    "forbidden": [
      "dəbilqə",
      "mühərrik",
      "iki təkər",
      "sürət",
      "yol"
    ],
    "category": "Nəqliyyat"
  },
  {
    "id": "2257",
    "word": "sürətli motosiklet",
    "forbidden": [
      "dəbilqə",
      "mühərrik",
      "iki təkər",
      "sürət",
      "yol"
    ],
    "category": "Nəqliyyat"
  },
  {
    "id": "2258",
    "word": "yavaş motosiklet",
    "forbidden": [
      "dəbilqə",
      "mühərrik",
      "iki təkər",
      "sürət",
      "yol"
    ],
    "category": "Nəqliyyat"
  },
  {
    "id": "2259",
    "word": "ağıllı motosiklet",
    "forbidden": [
      "dəbilqə",
      "mühərrik",
      "iki təkər",
      "sürət",
      "yol"
    ],
    "category": "Nəqliyyat"
  },
  {
    "id": "2260",
    "word": "qəribə motosiklet",
    "forbidden": [
      "dəbilqə",
      "mühərrik",
      "iki təkər",
      "sürət",
      "yol"
    ],
    "category": "Nəqliyyat"
  },
  {
    "id": "2261",
    "word": "gizli motosiklet",
    "forbidden": [
      "dəbilqə",
      "mühərrik",
      "iki təkər",
      "sürət",
      "yol"
    ],
    "category": "Nəqliyyat"
  },
  {
    "id": "2262",
    "word": "parlaq motosiklet",
    "forbidden": [
      "dəbilqə",
      "mühərrik",
      "iki təkər",
      "sürət",
      "yol"
    ],
    "category": "Nəqliyyat"
  },
  {
    "id": "2263",
    "word": "qaranlıq motosiklet",
    "forbidden": [
      "dəbilqə",
      "mühərrik",
      "iki təkər",
      "sürət",
      "yol"
    ],
    "category": "Nəqliyyat"
  },
  {
    "id": "2264",
    "word": "bahalı motosiklet",
    "forbidden": [
      "dəbilqə",
      "mühərrik",
      "iki təkər",
      "sürət",
      "yol"
    ],
    "category": "Nəqliyyat"
  },
  {
    "id": "2265",
    "word": "ucuz motosiklet",
    "forbidden": [
      "dəbilqə",
      "mühərrik",
      "iki təkər",
      "sürət",
      "yol"
    ],
    "category": "Nəqliyyat"
  },
  {
    "id": "2266",
    "word": "yumşaq motosiklet",
    "forbidden": [
      "dəbilqə",
      "mühərrik",
      "iki təkər",
      "sürət",
      "yol"
    ],
    "category": "Nəqliyyat"
  },
  {
    "id": "2267",
    "word": "sərt motosiklet",
    "forbidden": [
      "dəbilqə",
      "mühərrik",
      "iki təkər",
      "sürət",
      "yol"
    ],
    "category": "Nəqliyyat"
  },
  {
    "id": "2268",
    "word": "isti motosiklet",
    "forbidden": [
      "dəbilqə",
      "mühərrik",
      "iki təkər",
      "sürət",
      "yol"
    ],
    "category": "Nəqliyyat"
  },
  {
    "id": "2269",
    "word": "soyuq motosiklet",
    "forbidden": [
      "dəbilqə",
      "mühərrik",
      "iki təkər",
      "sürət",
      "yol"
    ],
    "category": "Nəqliyyat"
  },
  {
    "id": "2270",
    "word": "ağır motosiklet",
    "forbidden": [
      "dəbilqə",
      "mühərrik",
      "iki təkər",
      "sürət",
      "yol"
    ],
    "category": "Nəqliyyat"
  },
  {
    "id": "2271",
    "word": "yüngül motosiklet",
    "forbidden": [
      "dəbilqə",
      "mühərrik",
      "iki təkər",
      "sürət",
      "yol"
    ],
    "category": "Nəqliyyat"
  },
  {
    "id": "2272",
    "word": "nəhəng motosiklet",
    "forbidden": [
      "dəbilqə",
      "mühərrik",
      "iki təkər",
      "sürət",
      "yol"
    ],
    "category": "Nəqliyyat"
  },
  {
    "id": "2273",
    "word": "mini motosiklet",
    "forbidden": [
      "dəbilqə",
      "mühərrik",
      "iki təkər",
      "sürət",
      "yol"
    ],
    "category": "Nəqliyyat"
  },
  {
    "id": "2274",
    "word": "məşhur motosiklet",
    "forbidden": [
      "dəbilqə",
      "mühərrik",
      "iki təkər",
      "sürət",
      "yol"
    ],
    "category": "Nəqliyyat"
  },
  {
    "id": "2275",
    "word": "nadir motosiklet",
    "forbidden": [
      "dəbilqə",
      "mühərrik",
      "iki təkər",
      "sürət",
      "yol"
    ],
    "category": "Nəqliyyat"
  },
  {
    "id": "2276",
    "word": "təbii motosiklet",
    "forbidden": [
      "dəbilqə",
      "mühərrik",
      "iki təkər",
      "sürət",
      "yol"
    ],
    "category": "Nəqliyyat"
  },
  {
    "id": "2277",
    "word": "süni motosiklet",
    "forbidden": [
      "dəbilqə",
      "mühərrik",
      "iki təkər",
      "sürət",
      "yol"
    ],
    "category": "Nəqliyyat"
  },
  {
    "id": "2278",
    "word": "şəffaf motosiklet",
    "forbidden": [
      "dəbilqə",
      "mühərrik",
      "iki təkər",
      "sürət",
      "yol"
    ],
    "category": "Nəqliyyat"
  },
  {
    "id": "2279",
    "word": "qızılı motosiklet",
    "forbidden": [
      "dəbilqə",
      "mühərrik",
      "iki təkər",
      "sürət",
      "yol"
    ],
    "category": "Nəqliyyat"
  },
  {
    "id": "2280",
    "word": "gümüşü motosiklet",
    "forbidden": [
      "dəbilqə",
      "mühərrik",
      "iki təkər",
      "sürət",
      "yol"
    ],
    "category": "Nəqliyyat"
  },
  {
    "id": "2281",
    "word": "köhnə velosiped",
    "forbidden": [
      "pedal",
      "zəncir",
      "sükan",
      "iki təkər",
      "dəbilqə"
    ],
    "category": "Nəqliyyat"
  },
  {
    "id": "2282",
    "word": "yeni velosiped",
    "forbidden": [
      "pedal",
      "zəncir",
      "sükan",
      "iki təkər",
      "dəbilqə"
    ],
    "category": "Nəqliyyat"
  },
  {
    "id": "2283",
    "word": "böyük velosiped",
    "forbidden": [
      "pedal",
      "zəncir",
      "sükan",
      "iki təkər",
      "dəbilqə"
    ],
    "category": "Nəqliyyat"
  },
  {
    "id": "2284",
    "word": "kiçik velosiped",
    "forbidden": [
      "pedal",
      "zəncir",
      "sükan",
      "iki təkər",
      "dəbilqə"
    ],
    "category": "Nəqliyyat"
  },
  {
    "id": "2285",
    "word": "rəngli velosiped",
    "forbidden": [
      "pedal",
      "zəncir",
      "sükan",
      "iki təkər",
      "dəbilqə"
    ],
    "category": "Nəqliyyat"
  },
  {
    "id": "2286",
    "word": "səssiz velosiped",
    "forbidden": [
      "pedal",
      "zəncir",
      "sükan",
      "iki təkər",
      "dəbilqə"
    ],
    "category": "Nəqliyyat"
  },
  {
    "id": "2287",
    "word": "sürətli velosiped",
    "forbidden": [
      "pedal",
      "zəncir",
      "sükan",
      "iki təkər",
      "dəbilqə"
    ],
    "category": "Nəqliyyat"
  },
  {
    "id": "2288",
    "word": "yavaş velosiped",
    "forbidden": [
      "pedal",
      "zəncir",
      "sükan",
      "iki təkər",
      "dəbilqə"
    ],
    "category": "Nəqliyyat"
  },
  {
    "id": "2289",
    "word": "ağıllı velosiped",
    "forbidden": [
      "pedal",
      "zəncir",
      "sükan",
      "iki təkər",
      "dəbilqə"
    ],
    "category": "Nəqliyyat"
  },
  {
    "id": "2290",
    "word": "qəribə velosiped",
    "forbidden": [
      "pedal",
      "zəncir",
      "sükan",
      "iki təkər",
      "dəbilqə"
    ],
    "category": "Nəqliyyat"
  },
  {
    "id": "2291",
    "word": "gizli velosiped",
    "forbidden": [
      "pedal",
      "zəncir",
      "sükan",
      "iki təkər",
      "dəbilqə"
    ],
    "category": "Nəqliyyat"
  },
  {
    "id": "2292",
    "word": "parlaq velosiped",
    "forbidden": [
      "pedal",
      "zəncir",
      "sükan",
      "iki təkər",
      "dəbilqə"
    ],
    "category": "Nəqliyyat"
  },
  {
    "id": "2293",
    "word": "qaranlıq velosiped",
    "forbidden": [
      "pedal",
      "zəncir",
      "sükan",
      "iki təkər",
      "dəbilqə"
    ],
    "category": "Nəqliyyat"
  },
  {
    "id": "2294",
    "word": "bahalı velosiped",
    "forbidden": [
      "pedal",
      "zəncir",
      "sükan",
      "iki təkər",
      "dəbilqə"
    ],
    "category": "Nəqliyyat"
  },
  {
    "id": "2295",
    "word": "ucuz velosiped",
    "forbidden": [
      "pedal",
      "zəncir",
      "sükan",
      "iki təkər",
      "dəbilqə"
    ],
    "category": "Nəqliyyat"
  },
  {
    "id": "2296",
    "word": "yumşaq velosiped",
    "forbidden": [
      "pedal",
      "zəncir",
      "sükan",
      "iki təkər",
      "dəbilqə"
    ],
    "category": "Nəqliyyat"
  },
  {
    "id": "2297",
    "word": "sərt velosiped",
    "forbidden": [
      "pedal",
      "zəncir",
      "sükan",
      "iki təkər",
      "dəbilqə"
    ],
    "category": "Nəqliyyat"
  },
  {
    "id": "2298",
    "word": "isti velosiped",
    "forbidden": [
      "pedal",
      "zəncir",
      "sükan",
      "iki təkər",
      "dəbilqə"
    ],
    "category": "Nəqliyyat"
  },
  {
    "id": "2299",
    "word": "soyuq velosiped",
    "forbidden": [
      "pedal",
      "zəncir",
      "sükan",
      "iki təkər",
      "dəbilqə"
    ],
    "category": "Nəqliyyat"
  },
  {
    "id": "2300",
    "word": "ağır velosiped",
    "forbidden": [
      "pedal",
      "zəncir",
      "sükan",
      "iki təkər",
      "dəbilqə"
    ],
    "category": "Nəqliyyat"
  },
  {
    "id": "2301",
    "word": "yüngül velosiped",
    "forbidden": [
      "pedal",
      "zəncir",
      "sükan",
      "iki təkər",
      "dəbilqə"
    ],
    "category": "Nəqliyyat"
  },
  {
    "id": "2302",
    "word": "nəhəng velosiped",
    "forbidden": [
      "pedal",
      "zəncir",
      "sükan",
      "iki təkər",
      "dəbilqə"
    ],
    "category": "Nəqliyyat"
  },
  {
    "id": "2303",
    "word": "mini velosiped",
    "forbidden": [
      "pedal",
      "zəncir",
      "sükan",
      "iki təkər",
      "dəbilqə"
    ],
    "category": "Nəqliyyat"
  },
  {
    "id": "2304",
    "word": "məşhur velosiped",
    "forbidden": [
      "pedal",
      "zəncir",
      "sükan",
      "iki təkər",
      "dəbilqə"
    ],
    "category": "Nəqliyyat"
  },
  {
    "id": "2305",
    "word": "nadir velosiped",
    "forbidden": [
      "pedal",
      "zəncir",
      "sükan",
      "iki təkər",
      "dəbilqə"
    ],
    "category": "Nəqliyyat"
  },
  {
    "id": "2306",
    "word": "təbii velosiped",
    "forbidden": [
      "pedal",
      "zəncir",
      "sükan",
      "iki təkər",
      "dəbilqə"
    ],
    "category": "Nəqliyyat"
  },
  {
    "id": "2307",
    "word": "süni velosiped",
    "forbidden": [
      "pedal",
      "zəncir",
      "sükan",
      "iki təkər",
      "dəbilqə"
    ],
    "category": "Nəqliyyat"
  },
  {
    "id": "2308",
    "word": "şəffaf velosiped",
    "forbidden": [
      "pedal",
      "zəncir",
      "sükan",
      "iki təkər",
      "dəbilqə"
    ],
    "category": "Nəqliyyat"
  },
  {
    "id": "2309",
    "word": "qızılı velosiped",
    "forbidden": [
      "pedal",
      "zəncir",
      "sükan",
      "iki təkər",
      "dəbilqə"
    ],
    "category": "Nəqliyyat"
  },
  {
    "id": "2310",
    "word": "gümüşü velosiped",
    "forbidden": [
      "pedal",
      "zəncir",
      "sükan",
      "iki təkər",
      "dəbilqə"
    ],
    "category": "Nəqliyyat"
  },
  {
    "id": "2311",
    "word": "köhnə metro",
    "forbidden": [
      "tunel",
      "stansiya",
      "qatar",
      "kart",
      "yeraltı"
    ],
    "category": "Nəqliyyat"
  },
  {
    "id": "2312",
    "word": "yeni metro",
    "forbidden": [
      "tunel",
      "stansiya",
      "qatar",
      "kart",
      "yeraltı"
    ],
    "category": "Nəqliyyat"
  },
  {
    "id": "2313",
    "word": "böyük metro",
    "forbidden": [
      "tunel",
      "stansiya",
      "qatar",
      "kart",
      "yeraltı"
    ],
    "category": "Nəqliyyat"
  },
  {
    "id": "2314",
    "word": "kiçik metro",
    "forbidden": [
      "tunel",
      "stansiya",
      "qatar",
      "kart",
      "yeraltı"
    ],
    "category": "Nəqliyyat"
  },
  {
    "id": "2315",
    "word": "rəngli metro",
    "forbidden": [
      "tunel",
      "stansiya",
      "qatar",
      "kart",
      "yeraltı"
    ],
    "category": "Nəqliyyat"
  },
  {
    "id": "2316",
    "word": "səssiz metro",
    "forbidden": [
      "tunel",
      "stansiya",
      "qatar",
      "kart",
      "yeraltı"
    ],
    "category": "Nəqliyyat"
  },
  {
    "id": "2317",
    "word": "sürətli metro",
    "forbidden": [
      "tunel",
      "stansiya",
      "qatar",
      "kart",
      "yeraltı"
    ],
    "category": "Nəqliyyat"
  },
  {
    "id": "2318",
    "word": "yavaş metro",
    "forbidden": [
      "tunel",
      "stansiya",
      "qatar",
      "kart",
      "yeraltı"
    ],
    "category": "Nəqliyyat"
  },
  {
    "id": "2319",
    "word": "ağıllı metro",
    "forbidden": [
      "tunel",
      "stansiya",
      "qatar",
      "kart",
      "yeraltı"
    ],
    "category": "Nəqliyyat"
  },
  {
    "id": "2320",
    "word": "qəribə metro",
    "forbidden": [
      "tunel",
      "stansiya",
      "qatar",
      "kart",
      "yeraltı"
    ],
    "category": "Nəqliyyat"
  },
  {
    "id": "2321",
    "word": "gizli metro",
    "forbidden": [
      "tunel",
      "stansiya",
      "qatar",
      "kart",
      "yeraltı"
    ],
    "category": "Nəqliyyat"
  },
  {
    "id": "2322",
    "word": "parlaq metro",
    "forbidden": [
      "tunel",
      "stansiya",
      "qatar",
      "kart",
      "yeraltı"
    ],
    "category": "Nəqliyyat"
  },
  {
    "id": "2323",
    "word": "qaranlıq metro",
    "forbidden": [
      "tunel",
      "stansiya",
      "qatar",
      "kart",
      "yeraltı"
    ],
    "category": "Nəqliyyat"
  },
  {
    "id": "2324",
    "word": "bahalı metro",
    "forbidden": [
      "tunel",
      "stansiya",
      "qatar",
      "kart",
      "yeraltı"
    ],
    "category": "Nəqliyyat"
  },
  {
    "id": "2325",
    "word": "ucuz metro",
    "forbidden": [
      "tunel",
      "stansiya",
      "qatar",
      "kart",
      "yeraltı"
    ],
    "category": "Nəqliyyat"
  },
  {
    "id": "2326",
    "word": "yumşaq metro",
    "forbidden": [
      "tunel",
      "stansiya",
      "qatar",
      "kart",
      "yeraltı"
    ],
    "category": "Nəqliyyat"
  },
  {
    "id": "2327",
    "word": "sərt metro",
    "forbidden": [
      "tunel",
      "stansiya",
      "qatar",
      "kart",
      "yeraltı"
    ],
    "category": "Nəqliyyat"
  },
  {
    "id": "2328",
    "word": "isti metro",
    "forbidden": [
      "tunel",
      "stansiya",
      "qatar",
      "kart",
      "yeraltı"
    ],
    "category": "Nəqliyyat"
  },
  {
    "id": "2329",
    "word": "soyuq metro",
    "forbidden": [
      "tunel",
      "stansiya",
      "qatar",
      "kart",
      "yeraltı"
    ],
    "category": "Nəqliyyat"
  },
  {
    "id": "2330",
    "word": "ağır metro",
    "forbidden": [
      "tunel",
      "stansiya",
      "qatar",
      "kart",
      "yeraltı"
    ],
    "category": "Nəqliyyat"
  },
  {
    "id": "2331",
    "word": "yüngül metro",
    "forbidden": [
      "tunel",
      "stansiya",
      "qatar",
      "kart",
      "yeraltı"
    ],
    "category": "Nəqliyyat"
  },
  {
    "id": "2332",
    "word": "nəhəng metro",
    "forbidden": [
      "tunel",
      "stansiya",
      "qatar",
      "kart",
      "yeraltı"
    ],
    "category": "Nəqliyyat"
  },
  {
    "id": "2333",
    "word": "mini metro",
    "forbidden": [
      "tunel",
      "stansiya",
      "qatar",
      "kart",
      "yeraltı"
    ],
    "category": "Nəqliyyat"
  },
  {
    "id": "2334",
    "word": "məşhur metro",
    "forbidden": [
      "tunel",
      "stansiya",
      "qatar",
      "kart",
      "yeraltı"
    ],
    "category": "Nəqliyyat"
  },
  {
    "id": "2335",
    "word": "nadir metro",
    "forbidden": [
      "tunel",
      "stansiya",
      "qatar",
      "kart",
      "yeraltı"
    ],
    "category": "Nəqliyyat"
  },
  {
    "id": "2336",
    "word": "təbii metro",
    "forbidden": [
      "tunel",
      "stansiya",
      "qatar",
      "kart",
      "yeraltı"
    ],
    "category": "Nəqliyyat"
  },
  {
    "id": "2337",
    "word": "süni metro",
    "forbidden": [
      "tunel",
      "stansiya",
      "qatar",
      "kart",
      "yeraltı"
    ],
    "category": "Nəqliyyat"
  },
  {
    "id": "2338",
    "word": "şəffaf metro",
    "forbidden": [
      "tunel",
      "stansiya",
      "qatar",
      "kart",
      "yeraltı"
    ],
    "category": "Nəqliyyat"
  },
  {
    "id": "2339",
    "word": "qızılı metro",
    "forbidden": [
      "tunel",
      "stansiya",
      "qatar",
      "kart",
      "yeraltı"
    ],
    "category": "Nəqliyyat"
  },
  {
    "id": "2340",
    "word": "gümüşü metro",
    "forbidden": [
      "tunel",
      "stansiya",
      "qatar",
      "kart",
      "yeraltı"
    ],
    "category": "Nəqliyyat"
  },
  {
    "id": "2341",
    "word": "köhnə helikopter",
    "forbidden": [
      "pər",
      "uçuş",
      "pilot",
      "hava",
      "xilasetmə"
    ],
    "category": "Nəqliyyat"
  },
  {
    "id": "2342",
    "word": "yeni helikopter",
    "forbidden": [
      "pər",
      "uçuş",
      "pilot",
      "hava",
      "xilasetmə"
    ],
    "category": "Nəqliyyat"
  },
  {
    "id": "2343",
    "word": "böyük helikopter",
    "forbidden": [
      "pər",
      "uçuş",
      "pilot",
      "hava",
      "xilasetmə"
    ],
    "category": "Nəqliyyat"
  },
  {
    "id": "2344",
    "word": "kiçik helikopter",
    "forbidden": [
      "pər",
      "uçuş",
      "pilot",
      "hava",
      "xilasetmə"
    ],
    "category": "Nəqliyyat"
  },
  {
    "id": "2345",
    "word": "rəngli helikopter",
    "forbidden": [
      "pər",
      "uçuş",
      "pilot",
      "hava",
      "xilasetmə"
    ],
    "category": "Nəqliyyat"
  },
  {
    "id": "2346",
    "word": "səssiz helikopter",
    "forbidden": [
      "pər",
      "uçuş",
      "pilot",
      "hava",
      "xilasetmə"
    ],
    "category": "Nəqliyyat"
  },
  {
    "id": "2347",
    "word": "sürətli helikopter",
    "forbidden": [
      "pər",
      "uçuş",
      "pilot",
      "hava",
      "xilasetmə"
    ],
    "category": "Nəqliyyat"
  },
  {
    "id": "2348",
    "word": "yavaş helikopter",
    "forbidden": [
      "pər",
      "uçuş",
      "pilot",
      "hava",
      "xilasetmə"
    ],
    "category": "Nəqliyyat"
  },
  {
    "id": "2349",
    "word": "ağıllı helikopter",
    "forbidden": [
      "pər",
      "uçuş",
      "pilot",
      "hava",
      "xilasetmə"
    ],
    "category": "Nəqliyyat"
  },
  {
    "id": "2350",
    "word": "qəribə helikopter",
    "forbidden": [
      "pər",
      "uçuş",
      "pilot",
      "hava",
      "xilasetmə"
    ],
    "category": "Nəqliyyat"
  },
  {
    "id": "2351",
    "word": "gizli helikopter",
    "forbidden": [
      "pər",
      "uçuş",
      "pilot",
      "hava",
      "xilasetmə"
    ],
    "category": "Nəqliyyat"
  },
  {
    "id": "2352",
    "word": "parlaq helikopter",
    "forbidden": [
      "pər",
      "uçuş",
      "pilot",
      "hava",
      "xilasetmə"
    ],
    "category": "Nəqliyyat"
  },
  {
    "id": "2353",
    "word": "qaranlıq helikopter",
    "forbidden": [
      "pər",
      "uçuş",
      "pilot",
      "hava",
      "xilasetmə"
    ],
    "category": "Nəqliyyat"
  },
  {
    "id": "2354",
    "word": "bahalı helikopter",
    "forbidden": [
      "pər",
      "uçuş",
      "pilot",
      "hava",
      "xilasetmə"
    ],
    "category": "Nəqliyyat"
  },
  {
    "id": "2355",
    "word": "ucuz helikopter",
    "forbidden": [
      "pər",
      "uçuş",
      "pilot",
      "hava",
      "xilasetmə"
    ],
    "category": "Nəqliyyat"
  },
  {
    "id": "2356",
    "word": "yumşaq helikopter",
    "forbidden": [
      "pər",
      "uçuş",
      "pilot",
      "hava",
      "xilasetmə"
    ],
    "category": "Nəqliyyat"
  },
  {
    "id": "2357",
    "word": "sərt helikopter",
    "forbidden": [
      "pər",
      "uçuş",
      "pilot",
      "hava",
      "xilasetmə"
    ],
    "category": "Nəqliyyat"
  },
  {
    "id": "2358",
    "word": "isti helikopter",
    "forbidden": [
      "pər",
      "uçuş",
      "pilot",
      "hava",
      "xilasetmə"
    ],
    "category": "Nəqliyyat"
  },
  {
    "id": "2359",
    "word": "soyuq helikopter",
    "forbidden": [
      "pər",
      "uçuş",
      "pilot",
      "hava",
      "xilasetmə"
    ],
    "category": "Nəqliyyat"
  },
  {
    "id": "2360",
    "word": "ağır helikopter",
    "forbidden": [
      "pər",
      "uçuş",
      "pilot",
      "hava",
      "xilasetmə"
    ],
    "category": "Nəqliyyat"
  },
  {
    "id": "2361",
    "word": "yüngül helikopter",
    "forbidden": [
      "pər",
      "uçuş",
      "pilot",
      "hava",
      "xilasetmə"
    ],
    "category": "Nəqliyyat"
  },
  {
    "id": "2362",
    "word": "nəhəng helikopter",
    "forbidden": [
      "pər",
      "uçuş",
      "pilot",
      "hava",
      "xilasetmə"
    ],
    "category": "Nəqliyyat"
  },
  {
    "id": "2363",
    "word": "mini helikopter",
    "forbidden": [
      "pər",
      "uçuş",
      "pilot",
      "hava",
      "xilasetmə"
    ],
    "category": "Nəqliyyat"
  },
  {
    "id": "2364",
    "word": "məşhur helikopter",
    "forbidden": [
      "pər",
      "uçuş",
      "pilot",
      "hava",
      "xilasetmə"
    ],
    "category": "Nəqliyyat"
  },
  {
    "id": "2365",
    "word": "nadir helikopter",
    "forbidden": [
      "pər",
      "uçuş",
      "pilot",
      "hava",
      "xilasetmə"
    ],
    "category": "Nəqliyyat"
  },
  {
    "id": "2366",
    "word": "təbii helikopter",
    "forbidden": [
      "pər",
      "uçuş",
      "pilot",
      "hava",
      "xilasetmə"
    ],
    "category": "Nəqliyyat"
  },
  {
    "id": "2367",
    "word": "süni helikopter",
    "forbidden": [
      "pər",
      "uçuş",
      "pilot",
      "hava",
      "xilasetmə"
    ],
    "category": "Nəqliyyat"
  },
  {
    "id": "2368",
    "word": "şəffaf helikopter",
    "forbidden": [
      "pər",
      "uçuş",
      "pilot",
      "hava",
      "xilasetmə"
    ],
    "category": "Nəqliyyat"
  },
  {
    "id": "2369",
    "word": "qızılı helikopter",
    "forbidden": [
      "pər",
      "uçuş",
      "pilot",
      "hava",
      "xilasetmə"
    ],
    "category": "Nəqliyyat"
  },
  {
    "id": "2370",
    "word": "gümüşü helikopter",
    "forbidden": [
      "pər",
      "uçuş",
      "pilot",
      "hava",
      "xilasetmə"
    ],
    "category": "Nəqliyyat"
  },
  {
    "id": "2371",
    "word": "köhnə traktor",
    "forbidden": [
      "kənd",
      "əkin",
      "torpaq",
      "fermer",
      "qoşqu"
    ],
    "category": "Nəqliyyat"
  },
  {
    "id": "2372",
    "word": "yeni traktor",
    "forbidden": [
      "kənd",
      "əkin",
      "torpaq",
      "fermer",
      "qoşqu"
    ],
    "category": "Nəqliyyat"
  },
  {
    "id": "2373",
    "word": "böyük traktor",
    "forbidden": [
      "kənd",
      "əkin",
      "torpaq",
      "fermer",
      "qoşqu"
    ],
    "category": "Nəqliyyat"
  },
  {
    "id": "2374",
    "word": "kiçik traktor",
    "forbidden": [
      "kənd",
      "əkin",
      "torpaq",
      "fermer",
      "qoşqu"
    ],
    "category": "Nəqliyyat"
  },
  {
    "id": "2375",
    "word": "rəngli traktor",
    "forbidden": [
      "kənd",
      "əkin",
      "torpaq",
      "fermer",
      "qoşqu"
    ],
    "category": "Nəqliyyat"
  },
  {
    "id": "2376",
    "word": "səssiz traktor",
    "forbidden": [
      "kənd",
      "əkin",
      "torpaq",
      "fermer",
      "qoşqu"
    ],
    "category": "Nəqliyyat"
  },
  {
    "id": "2377",
    "word": "sürətli traktor",
    "forbidden": [
      "kənd",
      "əkin",
      "torpaq",
      "fermer",
      "qoşqu"
    ],
    "category": "Nəqliyyat"
  },
  {
    "id": "2378",
    "word": "yavaş traktor",
    "forbidden": [
      "kənd",
      "əkin",
      "torpaq",
      "fermer",
      "qoşqu"
    ],
    "category": "Nəqliyyat"
  },
  {
    "id": "2379",
    "word": "ağıllı traktor",
    "forbidden": [
      "kənd",
      "əkin",
      "torpaq",
      "fermer",
      "qoşqu"
    ],
    "category": "Nəqliyyat"
  },
  {
    "id": "2380",
    "word": "qəribə traktor",
    "forbidden": [
      "kənd",
      "əkin",
      "torpaq",
      "fermer",
      "qoşqu"
    ],
    "category": "Nəqliyyat"
  },
  {
    "id": "2381",
    "word": "gizli traktor",
    "forbidden": [
      "kənd",
      "əkin",
      "torpaq",
      "fermer",
      "qoşqu"
    ],
    "category": "Nəqliyyat"
  },
  {
    "id": "2382",
    "word": "parlaq traktor",
    "forbidden": [
      "kənd",
      "əkin",
      "torpaq",
      "fermer",
      "qoşqu"
    ],
    "category": "Nəqliyyat"
  },
  {
    "id": "2383",
    "word": "qaranlıq traktor",
    "forbidden": [
      "kənd",
      "əkin",
      "torpaq",
      "fermer",
      "qoşqu"
    ],
    "category": "Nəqliyyat"
  },
  {
    "id": "2384",
    "word": "bahalı traktor",
    "forbidden": [
      "kənd",
      "əkin",
      "torpaq",
      "fermer",
      "qoşqu"
    ],
    "category": "Nəqliyyat"
  },
  {
    "id": "2385",
    "word": "ucuz traktor",
    "forbidden": [
      "kənd",
      "əkin",
      "torpaq",
      "fermer",
      "qoşqu"
    ],
    "category": "Nəqliyyat"
  },
  {
    "id": "2386",
    "word": "yumşaq traktor",
    "forbidden": [
      "kənd",
      "əkin",
      "torpaq",
      "fermer",
      "qoşqu"
    ],
    "category": "Nəqliyyat"
  },
  {
    "id": "2387",
    "word": "sərt traktor",
    "forbidden": [
      "kənd",
      "əkin",
      "torpaq",
      "fermer",
      "qoşqu"
    ],
    "category": "Nəqliyyat"
  },
  {
    "id": "2388",
    "word": "isti traktor",
    "forbidden": [
      "kənd",
      "əkin",
      "torpaq",
      "fermer",
      "qoşqu"
    ],
    "category": "Nəqliyyat"
  },
  {
    "id": "2389",
    "word": "soyuq traktor",
    "forbidden": [
      "kənd",
      "əkin",
      "torpaq",
      "fermer",
      "qoşqu"
    ],
    "category": "Nəqliyyat"
  },
  {
    "id": "2390",
    "word": "ağır traktor",
    "forbidden": [
      "kənd",
      "əkin",
      "torpaq",
      "fermer",
      "qoşqu"
    ],
    "category": "Nəqliyyat"
  },
  {
    "id": "2391",
    "word": "yüngül traktor",
    "forbidden": [
      "kənd",
      "əkin",
      "torpaq",
      "fermer",
      "qoşqu"
    ],
    "category": "Nəqliyyat"
  },
  {
    "id": "2392",
    "word": "nəhəng traktor",
    "forbidden": [
      "kənd",
      "əkin",
      "torpaq",
      "fermer",
      "qoşqu"
    ],
    "category": "Nəqliyyat"
  },
  {
    "id": "2393",
    "word": "mini traktor",
    "forbidden": [
      "kənd",
      "əkin",
      "torpaq",
      "fermer",
      "qoşqu"
    ],
    "category": "Nəqliyyat"
  },
  {
    "id": "2394",
    "word": "məşhur traktor",
    "forbidden": [
      "kənd",
      "əkin",
      "torpaq",
      "fermer",
      "qoşqu"
    ],
    "category": "Nəqliyyat"
  },
  {
    "id": "2395",
    "word": "nadir traktor",
    "forbidden": [
      "kənd",
      "əkin",
      "torpaq",
      "fermer",
      "qoşqu"
    ],
    "category": "Nəqliyyat"
  },
  {
    "id": "2396",
    "word": "təbii traktor",
    "forbidden": [
      "kənd",
      "əkin",
      "torpaq",
      "fermer",
      "qoşqu"
    ],
    "category": "Nəqliyyat"
  },
  {
    "id": "2397",
    "word": "süni traktor",
    "forbidden": [
      "kənd",
      "əkin",
      "torpaq",
      "fermer",
      "qoşqu"
    ],
    "category": "Nəqliyyat"
  },
  {
    "id": "2398",
    "word": "şəffaf traktor",
    "forbidden": [
      "kənd",
      "əkin",
      "torpaq",
      "fermer",
      "qoşqu"
    ],
    "category": "Nəqliyyat"
  },
  {
    "id": "2399",
    "word": "qızılı traktor",
    "forbidden": [
      "kənd",
      "əkin",
      "torpaq",
      "fermer",
      "qoşqu"
    ],
    "category": "Nəqliyyat"
  },
  {
    "id": "2400",
    "word": "gümüşü traktor",
    "forbidden": [
      "kənd",
      "əkin",
      "torpaq",
      "fermer",
      "qoşqu"
    ],
    "category": "Nəqliyyat"
  },
  {
    "id": "2401",
    "word": "köhnə kitab",
    "forbidden": [
      "səhifə",
      "müəllif",
      "oxumaq",
      "kitabxana",
      "üz qabığı"
    ],
    "category": "Məktəb və elm"
  },
  {
    "id": "2402",
    "word": "yeni kitab",
    "forbidden": [
      "səhifə",
      "müəllif",
      "oxumaq",
      "kitabxana",
      "üz qabığı"
    ],
    "category": "Məktəb və elm"
  },
  {
    "id": "2403",
    "word": "böyük kitab",
    "forbidden": [
      "səhifə",
      "müəllif",
      "oxumaq",
      "kitabxana",
      "üz qabığı"
    ],
    "category": "Məktəb və elm"
  },
  {
    "id": "2404",
    "word": "kiçik kitab",
    "forbidden": [
      "səhifə",
      "müəllif",
      "oxumaq",
      "kitabxana",
      "üz qabığı"
    ],
    "category": "Məktəb və elm"
  },
  {
    "id": "2405",
    "word": "rəngli kitab",
    "forbidden": [
      "səhifə",
      "müəllif",
      "oxumaq",
      "kitabxana",
      "üz qabığı"
    ],
    "category": "Məktəb və elm"
  },
  {
    "id": "2406",
    "word": "səssiz kitab",
    "forbidden": [
      "səhifə",
      "müəllif",
      "oxumaq",
      "kitabxana",
      "üz qabığı"
    ],
    "category": "Məktəb və elm"
  },
  {
    "id": "2407",
    "word": "sürətli kitab",
    "forbidden": [
      "səhifə",
      "müəllif",
      "oxumaq",
      "kitabxana",
      "üz qabığı"
    ],
    "category": "Məktəb və elm"
  },
  {
    "id": "2408",
    "word": "yavaş kitab",
    "forbidden": [
      "səhifə",
      "müəllif",
      "oxumaq",
      "kitabxana",
      "üz qabığı"
    ],
    "category": "Məktəb və elm"
  },
  {
    "id": "2409",
    "word": "ağıllı kitab",
    "forbidden": [
      "səhifə",
      "müəllif",
      "oxumaq",
      "kitabxana",
      "üz qabığı"
    ],
    "category": "Məktəb və elm"
  },
  {
    "id": "2410",
    "word": "qəribə kitab",
    "forbidden": [
      "səhifə",
      "müəllif",
      "oxumaq",
      "kitabxana",
      "üz qabığı"
    ],
    "category": "Məktəb və elm"
  },
  {
    "id": "2411",
    "word": "gizli kitab",
    "forbidden": [
      "səhifə",
      "müəllif",
      "oxumaq",
      "kitabxana",
      "üz qabığı"
    ],
    "category": "Məktəb və elm"
  },
  {
    "id": "2412",
    "word": "parlaq kitab",
    "forbidden": [
      "səhifə",
      "müəllif",
      "oxumaq",
      "kitabxana",
      "üz qabığı"
    ],
    "category": "Məktəb və elm"
  },
  {
    "id": "2413",
    "word": "qaranlıq kitab",
    "forbidden": [
      "səhifə",
      "müəllif",
      "oxumaq",
      "kitabxana",
      "üz qabığı"
    ],
    "category": "Məktəb və elm"
  },
  {
    "id": "2414",
    "word": "bahalı kitab",
    "forbidden": [
      "səhifə",
      "müəllif",
      "oxumaq",
      "kitabxana",
      "üz qabığı"
    ],
    "category": "Məktəb və elm"
  },
  {
    "id": "2415",
    "word": "ucuz kitab",
    "forbidden": [
      "səhifə",
      "müəllif",
      "oxumaq",
      "kitabxana",
      "üz qabığı"
    ],
    "category": "Məktəb və elm"
  },
  {
    "id": "2416",
    "word": "yumşaq kitab",
    "forbidden": [
      "səhifə",
      "müəllif",
      "oxumaq",
      "kitabxana",
      "üz qabığı"
    ],
    "category": "Məktəb və elm"
  },
  {
    "id": "2417",
    "word": "sərt kitab",
    "forbidden": [
      "səhifə",
      "müəllif",
      "oxumaq",
      "kitabxana",
      "üz qabığı"
    ],
    "category": "Məktəb və elm"
  },
  {
    "id": "2418",
    "word": "isti kitab",
    "forbidden": [
      "səhifə",
      "müəllif",
      "oxumaq",
      "kitabxana",
      "üz qabığı"
    ],
    "category": "Məktəb və elm"
  },
  {
    "id": "2419",
    "word": "soyuq kitab",
    "forbidden": [
      "səhifə",
      "müəllif",
      "oxumaq",
      "kitabxana",
      "üz qabığı"
    ],
    "category": "Məktəb və elm"
  },
  {
    "id": "2420",
    "word": "ağır kitab",
    "forbidden": [
      "səhifə",
      "müəllif",
      "oxumaq",
      "kitabxana",
      "üz qabığı"
    ],
    "category": "Məktəb və elm"
  },
  {
    "id": "2421",
    "word": "yüngül kitab",
    "forbidden": [
      "səhifə",
      "müəllif",
      "oxumaq",
      "kitabxana",
      "üz qabığı"
    ],
    "category": "Məktəb və elm"
  },
  {
    "id": "2422",
    "word": "nəhəng kitab",
    "forbidden": [
      "səhifə",
      "müəllif",
      "oxumaq",
      "kitabxana",
      "üz qabığı"
    ],
    "category": "Məktəb və elm"
  },
  {
    "id": "2423",
    "word": "mini kitab",
    "forbidden": [
      "səhifə",
      "müəllif",
      "oxumaq",
      "kitabxana",
      "üz qabığı"
    ],
    "category": "Məktəb və elm"
  },
  {
    "id": "2424",
    "word": "məşhur kitab",
    "forbidden": [
      "səhifə",
      "müəllif",
      "oxumaq",
      "kitabxana",
      "üz qabığı"
    ],
    "category": "Məktəb və elm"
  },
  {
    "id": "2425",
    "word": "nadir kitab",
    "forbidden": [
      "səhifə",
      "müəllif",
      "oxumaq",
      "kitabxana",
      "üz qabığı"
    ],
    "category": "Məktəb və elm"
  },
  {
    "id": "2426",
    "word": "təbii kitab",
    "forbidden": [
      "səhifə",
      "müəllif",
      "oxumaq",
      "kitabxana",
      "üz qabığı"
    ],
    "category": "Məktəb və elm"
  },
  {
    "id": "2427",
    "word": "süni kitab",
    "forbidden": [
      "səhifə",
      "müəllif",
      "oxumaq",
      "kitabxana",
      "üz qabığı"
    ],
    "category": "Məktəb və elm"
  },
  {
    "id": "2428",
    "word": "şəffaf kitab",
    "forbidden": [
      "səhifə",
      "müəllif",
      "oxumaq",
      "kitabxana",
      "üz qabığı"
    ],
    "category": "Məktəb və elm"
  },
  {
    "id": "2429",
    "word": "qızılı kitab",
    "forbidden": [
      "səhifə",
      "müəllif",
      "oxumaq",
      "kitabxana",
      "üz qabığı"
    ],
    "category": "Məktəb və elm"
  },
  {
    "id": "2430",
    "word": "gümüşü kitab",
    "forbidden": [
      "səhifə",
      "müəllif",
      "oxumaq",
      "kitabxana",
      "üz qabığı"
    ],
    "category": "Məktəb və elm"
  },
  {
    "id": "2431",
    "word": "köhnə qələm",
    "forbidden": [
      "mürəkkəb",
      "yazmaq",
      "kağız",
      "dəftər",
      "karandaş"
    ],
    "category": "Məktəb və elm"
  },
  {
    "id": "2432",
    "word": "yeni qələm",
    "forbidden": [
      "mürəkkəb",
      "yazmaq",
      "kağız",
      "dəftər",
      "karandaş"
    ],
    "category": "Məktəb və elm"
  },
  {
    "id": "2433",
    "word": "böyük qələm",
    "forbidden": [
      "mürəkkəb",
      "yazmaq",
      "kağız",
      "dəftər",
      "karandaş"
    ],
    "category": "Məktəb və elm"
  },
  {
    "id": "2434",
    "word": "kiçik qələm",
    "forbidden": [
      "mürəkkəb",
      "yazmaq",
      "kağız",
      "dəftər",
      "karandaş"
    ],
    "category": "Məktəb və elm"
  },
  {
    "id": "2435",
    "word": "rəngli qələm",
    "forbidden": [
      "mürəkkəb",
      "yazmaq",
      "kağız",
      "dəftər",
      "karandaş"
    ],
    "category": "Məktəb və elm"
  },
  {
    "id": "2436",
    "word": "səssiz qələm",
    "forbidden": [
      "mürəkkəb",
      "yazmaq",
      "kağız",
      "dəftər",
      "karandaş"
    ],
    "category": "Məktəb və elm"
  },
  {
    "id": "2437",
    "word": "sürətli qələm",
    "forbidden": [
      "mürəkkəb",
      "yazmaq",
      "kağız",
      "dəftər",
      "karandaş"
    ],
    "category": "Məktəb və elm"
  },
  {
    "id": "2438",
    "word": "yavaş qələm",
    "forbidden": [
      "mürəkkəb",
      "yazmaq",
      "kağız",
      "dəftər",
      "karandaş"
    ],
    "category": "Məktəb və elm"
  },
  {
    "id": "2439",
    "word": "ağıllı qələm",
    "forbidden": [
      "mürəkkəb",
      "yazmaq",
      "kağız",
      "dəftər",
      "karandaş"
    ],
    "category": "Məktəb və elm"
  },
  {
    "id": "2440",
    "word": "qəribə qələm",
    "forbidden": [
      "mürəkkəb",
      "yazmaq",
      "kağız",
      "dəftər",
      "karandaş"
    ],
    "category": "Məktəb və elm"
  },
  {
    "id": "2441",
    "word": "gizli qələm",
    "forbidden": [
      "mürəkkəb",
      "yazmaq",
      "kağız",
      "dəftər",
      "karandaş"
    ],
    "category": "Məktəb və elm"
  },
  {
    "id": "2442",
    "word": "parlaq qələm",
    "forbidden": [
      "mürəkkəb",
      "yazmaq",
      "kağız",
      "dəftər",
      "karandaş"
    ],
    "category": "Məktəb və elm"
  },
  {
    "id": "2443",
    "word": "qaranlıq qələm",
    "forbidden": [
      "mürəkkəb",
      "yazmaq",
      "kağız",
      "dəftər",
      "karandaş"
    ],
    "category": "Məktəb və elm"
  },
  {
    "id": "2444",
    "word": "bahalı qələm",
    "forbidden": [
      "mürəkkəb",
      "yazmaq",
      "kağız",
      "dəftər",
      "karandaş"
    ],
    "category": "Məktəb və elm"
  },
  {
    "id": "2445",
    "word": "ucuz qələm",
    "forbidden": [
      "mürəkkəb",
      "yazmaq",
      "kağız",
      "dəftər",
      "karandaş"
    ],
    "category": "Məktəb və elm"
  },
  {
    "id": "2446",
    "word": "yumşaq qələm",
    "forbidden": [
      "mürəkkəb",
      "yazmaq",
      "kağız",
      "dəftər",
      "karandaş"
    ],
    "category": "Məktəb və elm"
  },
  {
    "id": "2447",
    "word": "sərt qələm",
    "forbidden": [
      "mürəkkəb",
      "yazmaq",
      "kağız",
      "dəftər",
      "karandaş"
    ],
    "category": "Məktəb və elm"
  },
  {
    "id": "2448",
    "word": "isti qələm",
    "forbidden": [
      "mürəkkəb",
      "yazmaq",
      "kağız",
      "dəftər",
      "karandaş"
    ],
    "category": "Məktəb və elm"
  },
  {
    "id": "2449",
    "word": "soyuq qələm",
    "forbidden": [
      "mürəkkəb",
      "yazmaq",
      "kağız",
      "dəftər",
      "karandaş"
    ],
    "category": "Məktəb və elm"
  },
  {
    "id": "2450",
    "word": "ağır qələm",
    "forbidden": [
      "mürəkkəb",
      "yazmaq",
      "kağız",
      "dəftər",
      "karandaş"
    ],
    "category": "Məktəb və elm"
  },
  {
    "id": "2451",
    "word": "yüngül qələm",
    "forbidden": [
      "mürəkkəb",
      "yazmaq",
      "kağız",
      "dəftər",
      "karandaş"
    ],
    "category": "Məktəb və elm"
  },
  {
    "id": "2452",
    "word": "nəhəng qələm",
    "forbidden": [
      "mürəkkəb",
      "yazmaq",
      "kağız",
      "dəftər",
      "karandaş"
    ],
    "category": "Məktəb və elm"
  },
  {
    "id": "2453",
    "word": "mini qələm",
    "forbidden": [
      "mürəkkəb",
      "yazmaq",
      "kağız",
      "dəftər",
      "karandaş"
    ],
    "category": "Məktəb və elm"
  },
  {
    "id": "2454",
    "word": "məşhur qələm",
    "forbidden": [
      "mürəkkəb",
      "yazmaq",
      "kağız",
      "dəftər",
      "karandaş"
    ],
    "category": "Məktəb və elm"
  },
  {
    "id": "2455",
    "word": "nadir qələm",
    "forbidden": [
      "mürəkkəb",
      "yazmaq",
      "kağız",
      "dəftər",
      "karandaş"
    ],
    "category": "Məktəb və elm"
  },
  {
    "id": "2456",
    "word": "təbii qələm",
    "forbidden": [
      "mürəkkəb",
      "yazmaq",
      "kağız",
      "dəftər",
      "karandaş"
    ],
    "category": "Məktəb və elm"
  },
  {
    "id": "2457",
    "word": "süni qələm",
    "forbidden": [
      "mürəkkəb",
      "yazmaq",
      "kağız",
      "dəftər",
      "karandaş"
    ],
    "category": "Məktəb və elm"
  },
  {
    "id": "2458",
    "word": "şəffaf qələm",
    "forbidden": [
      "mürəkkəb",
      "yazmaq",
      "kağız",
      "dəftər",
      "karandaş"
    ],
    "category": "Məktəb və elm"
  },
  {
    "id": "2459",
    "word": "qızılı qələm",
    "forbidden": [
      "mürəkkəb",
      "yazmaq",
      "kağız",
      "dəftər",
      "karandaş"
    ],
    "category": "Məktəb və elm"
  },
  {
    "id": "2460",
    "word": "gümüşü qələm",
    "forbidden": [
      "mürəkkəb",
      "yazmaq",
      "kağız",
      "dəftər",
      "karandaş"
    ],
    "category": "Məktəb və elm"
  },
  {
    "id": "2461",
    "word": "köhnə riyaziyyat",
    "forbidden": [
      "hesab",
      "rəqəm",
      "tənlik",
      "cəbr",
      "həndəsə"
    ],
    "category": "Məktəb və elm"
  },
  {
    "id": "2462",
    "word": "yeni riyaziyyat",
    "forbidden": [
      "hesab",
      "rəqəm",
      "tənlik",
      "cəbr",
      "həndəsə"
    ],
    "category": "Məktəb və elm"
  },
  {
    "id": "2463",
    "word": "böyük riyaziyyat",
    "forbidden": [
      "hesab",
      "rəqəm",
      "tənlik",
      "cəbr",
      "həndəsə"
    ],
    "category": "Məktəb və elm"
  },
  {
    "id": "2464",
    "word": "kiçik riyaziyyat",
    "forbidden": [
      "hesab",
      "rəqəm",
      "tənlik",
      "cəbr",
      "həndəsə"
    ],
    "category": "Məktəb və elm"
  },
  {
    "id": "2465",
    "word": "rəngli riyaziyyat",
    "forbidden": [
      "hesab",
      "rəqəm",
      "tənlik",
      "cəbr",
      "həndəsə"
    ],
    "category": "Məktəb və elm"
  },
  {
    "id": "2466",
    "word": "səssiz riyaziyyat",
    "forbidden": [
      "hesab",
      "rəqəm",
      "tənlik",
      "cəbr",
      "həndəsə"
    ],
    "category": "Məktəb və elm"
  },
  {
    "id": "2467",
    "word": "sürətli riyaziyyat",
    "forbidden": [
      "hesab",
      "rəqəm",
      "tənlik",
      "cəbr",
      "həndəsə"
    ],
    "category": "Məktəb və elm"
  },
  {
    "id": "2468",
    "word": "yavaş riyaziyyat",
    "forbidden": [
      "hesab",
      "rəqəm",
      "tənlik",
      "cəbr",
      "həndəsə"
    ],
    "category": "Məktəb və elm"
  },
  {
    "id": "2469",
    "word": "ağıllı riyaziyyat",
    "forbidden": [
      "hesab",
      "rəqəm",
      "tənlik",
      "cəbr",
      "həndəsə"
    ],
    "category": "Məktəb və elm"
  },
  {
    "id": "2470",
    "word": "qəribə riyaziyyat",
    "forbidden": [
      "hesab",
      "rəqəm",
      "tənlik",
      "cəbr",
      "həndəsə"
    ],
    "category": "Məktəb və elm"
  },
  {
    "id": "2471",
    "word": "gizli riyaziyyat",
    "forbidden": [
      "hesab",
      "rəqəm",
      "tənlik",
      "cəbr",
      "həndəsə"
    ],
    "category": "Məktəb və elm"
  },
  {
    "id": "2472",
    "word": "parlaq riyaziyyat",
    "forbidden": [
      "hesab",
      "rəqəm",
      "tənlik",
      "cəbr",
      "həndəsə"
    ],
    "category": "Məktəb və elm"
  },
  {
    "id": "2473",
    "word": "qaranlıq riyaziyyat",
    "forbidden": [
      "hesab",
      "rəqəm",
      "tənlik",
      "cəbr",
      "həndəsə"
    ],
    "category": "Məktəb və elm"
  },
  {
    "id": "2474",
    "word": "bahalı riyaziyyat",
    "forbidden": [
      "hesab",
      "rəqəm",
      "tənlik",
      "cəbr",
      "həndəsə"
    ],
    "category": "Məktəb və elm"
  },
  {
    "id": "2475",
    "word": "ucuz riyaziyyat",
    "forbidden": [
      "hesab",
      "rəqəm",
      "tənlik",
      "cəbr",
      "həndəsə"
    ],
    "category": "Məktəb və elm"
  },
  {
    "id": "2476",
    "word": "yumşaq riyaziyyat",
    "forbidden": [
      "hesab",
      "rəqəm",
      "tənlik",
      "cəbr",
      "həndəsə"
    ],
    "category": "Məktəb və elm"
  },
  {
    "id": "2477",
    "word": "sərt riyaziyyat",
    "forbidden": [
      "hesab",
      "rəqəm",
      "tənlik",
      "cəbr",
      "həndəsə"
    ],
    "category": "Məktəb və elm"
  },
  {
    "id": "2478",
    "word": "isti riyaziyyat",
    "forbidden": [
      "hesab",
      "rəqəm",
      "tənlik",
      "cəbr",
      "həndəsə"
    ],
    "category": "Məktəb və elm"
  },
  {
    "id": "2479",
    "word": "soyuq riyaziyyat",
    "forbidden": [
      "hesab",
      "rəqəm",
      "tənlik",
      "cəbr",
      "həndəsə"
    ],
    "category": "Məktəb və elm"
  },
  {
    "id": "2480",
    "word": "ağır riyaziyyat",
    "forbidden": [
      "hesab",
      "rəqəm",
      "tənlik",
      "cəbr",
      "həndəsə"
    ],
    "category": "Məktəb və elm"
  },
  {
    "id": "2481",
    "word": "yüngül riyaziyyat",
    "forbidden": [
      "hesab",
      "rəqəm",
      "tənlik",
      "cəbr",
      "həndəsə"
    ],
    "category": "Məktəb və elm"
  },
  {
    "id": "2482",
    "word": "nəhəng riyaziyyat",
    "forbidden": [
      "hesab",
      "rəqəm",
      "tənlik",
      "cəbr",
      "həndəsə"
    ],
    "category": "Məktəb və elm"
  },
  {
    "id": "2483",
    "word": "mini riyaziyyat",
    "forbidden": [
      "hesab",
      "rəqəm",
      "tənlik",
      "cəbr",
      "həndəsə"
    ],
    "category": "Məktəb və elm"
  },
  {
    "id": "2484",
    "word": "məşhur riyaziyyat",
    "forbidden": [
      "hesab",
      "rəqəm",
      "tənlik",
      "cəbr",
      "həndəsə"
    ],
    "category": "Məktəb və elm"
  },
  {
    "id": "2485",
    "word": "nadir riyaziyyat",
    "forbidden": [
      "hesab",
      "rəqəm",
      "tənlik",
      "cəbr",
      "həndəsə"
    ],
    "category": "Məktəb və elm"
  },
  {
    "id": "2486",
    "word": "təbii riyaziyyat",
    "forbidden": [
      "hesab",
      "rəqəm",
      "tənlik",
      "cəbr",
      "həndəsə"
    ],
    "category": "Məktəb və elm"
  },
  {
    "id": "2487",
    "word": "süni riyaziyyat",
    "forbidden": [
      "hesab",
      "rəqəm",
      "tənlik",
      "cəbr",
      "həndəsə"
    ],
    "category": "Məktəb və elm"
  },
  {
    "id": "2488",
    "word": "şəffaf riyaziyyat",
    "forbidden": [
      "hesab",
      "rəqəm",
      "tənlik",
      "cəbr",
      "həndəsə"
    ],
    "category": "Məktəb və elm"
  },
  {
    "id": "2489",
    "word": "qızılı riyaziyyat",
    "forbidden": [
      "hesab",
      "rəqəm",
      "tənlik",
      "cəbr",
      "həndəsə"
    ],
    "category": "Məktəb və elm"
  },
  {
    "id": "2490",
    "word": "gümüşü riyaziyyat",
    "forbidden": [
      "hesab",
      "rəqəm",
      "tənlik",
      "cəbr",
      "həndəsə"
    ],
    "category": "Məktəb və elm"
  },
  {
    "id": "2491",
    "word": "köhnə mikroskop",
    "forbidden": [
      "hüceyrə",
      "böyütmək",
      "linza",
      "laboratoriya",
      "elm"
    ],
    "category": "Məktəb və elm"
  },
  {
    "id": "2492",
    "word": "yeni mikroskop",
    "forbidden": [
      "hüceyrə",
      "böyütmək",
      "linza",
      "laboratoriya",
      "elm"
    ],
    "category": "Məktəb və elm"
  },
  {
    "id": "2493",
    "word": "böyük mikroskop",
    "forbidden": [
      "hüceyrə",
      "böyütmək",
      "linza",
      "laboratoriya",
      "elm"
    ],
    "category": "Məktəb və elm"
  },
  {
    "id": "2494",
    "word": "kiçik mikroskop",
    "forbidden": [
      "hüceyrə",
      "böyütmək",
      "linza",
      "laboratoriya",
      "elm"
    ],
    "category": "Məktəb və elm"
  },
  {
    "id": "2495",
    "word": "rəngli mikroskop",
    "forbidden": [
      "hüceyrə",
      "böyütmək",
      "linza",
      "laboratoriya",
      "elm"
    ],
    "category": "Məktəb və elm"
  },
  {
    "id": "2496",
    "word": "səssiz mikroskop",
    "forbidden": [
      "hüceyrə",
      "böyütmək",
      "linza",
      "laboratoriya",
      "elm"
    ],
    "category": "Məktəb və elm"
  },
  {
    "id": "2497",
    "word": "sürətli mikroskop",
    "forbidden": [
      "hüceyrə",
      "böyütmək",
      "linza",
      "laboratoriya",
      "elm"
    ],
    "category": "Məktəb və elm"
  },
  {
    "id": "2498",
    "word": "yavaş mikroskop",
    "forbidden": [
      "hüceyrə",
      "böyütmək",
      "linza",
      "laboratoriya",
      "elm"
    ],
    "category": "Məktəb və elm"
  },
  {
    "id": "2499",
    "word": "ağıllı mikroskop",
    "forbidden": [
      "hüceyrə",
      "böyütmək",
      "linza",
      "laboratoriya",
      "elm"
    ],
    "category": "Məktəb və elm"
  },
  {
    "id": "2500",
    "word": "qəribə mikroskop",
    "forbidden": [
      "hüceyrə",
      "böyütmək",
      "linza",
      "laboratoriya",
      "elm"
    ],
    "category": "Məktəb və elm"
  },
  {
    "id": "2501",
    "word": "gizli mikroskop",
    "forbidden": [
      "hüceyrə",
      "böyütmək",
      "linza",
      "laboratoriya",
      "elm"
    ],
    "category": "Məktəb və elm"
  },
  {
    "id": "2502",
    "word": "parlaq mikroskop",
    "forbidden": [
      "hüceyrə",
      "böyütmək",
      "linza",
      "laboratoriya",
      "elm"
    ],
    "category": "Məktəb və elm"
  },
  {
    "id": "2503",
    "word": "qaranlıq mikroskop",
    "forbidden": [
      "hüceyrə",
      "böyütmək",
      "linza",
      "laboratoriya",
      "elm"
    ],
    "category": "Məktəb və elm"
  },
  {
    "id": "2504",
    "word": "bahalı mikroskop",
    "forbidden": [
      "hüceyrə",
      "böyütmək",
      "linza",
      "laboratoriya",
      "elm"
    ],
    "category": "Məktəb və elm"
  },
  {
    "id": "2505",
    "word": "ucuz mikroskop",
    "forbidden": [
      "hüceyrə",
      "böyütmək",
      "linza",
      "laboratoriya",
      "elm"
    ],
    "category": "Məktəb və elm"
  },
  {
    "id": "2506",
    "word": "yumşaq mikroskop",
    "forbidden": [
      "hüceyrə",
      "böyütmək",
      "linza",
      "laboratoriya",
      "elm"
    ],
    "category": "Məktəb və elm"
  },
  {
    "id": "2507",
    "word": "sərt mikroskop",
    "forbidden": [
      "hüceyrə",
      "böyütmək",
      "linza",
      "laboratoriya",
      "elm"
    ],
    "category": "Məktəb və elm"
  },
  {
    "id": "2508",
    "word": "isti mikroskop",
    "forbidden": [
      "hüceyrə",
      "böyütmək",
      "linza",
      "laboratoriya",
      "elm"
    ],
    "category": "Məktəb və elm"
  },
  {
    "id": "2509",
    "word": "soyuq mikroskop",
    "forbidden": [
      "hüceyrə",
      "böyütmək",
      "linza",
      "laboratoriya",
      "elm"
    ],
    "category": "Məktəb və elm"
  },
  {
    "id": "2510",
    "word": "ağır mikroskop",
    "forbidden": [
      "hüceyrə",
      "böyütmək",
      "linza",
      "laboratoriya",
      "elm"
    ],
    "category": "Məktəb və elm"
  },
  {
    "id": "2511",
    "word": "yüngül mikroskop",
    "forbidden": [
      "hüceyrə",
      "böyütmək",
      "linza",
      "laboratoriya",
      "elm"
    ],
    "category": "Məktəb və elm"
  },
  {
    "id": "2512",
    "word": "nəhəng mikroskop",
    "forbidden": [
      "hüceyrə",
      "böyütmək",
      "linza",
      "laboratoriya",
      "elm"
    ],
    "category": "Məktəb və elm"
  },
  {
    "id": "2513",
    "word": "mini mikroskop",
    "forbidden": [
      "hüceyrə",
      "böyütmək",
      "linza",
      "laboratoriya",
      "elm"
    ],
    "category": "Məktəb və elm"
  },
  {
    "id": "2514",
    "word": "məşhur mikroskop",
    "forbidden": [
      "hüceyrə",
      "böyütmək",
      "linza",
      "laboratoriya",
      "elm"
    ],
    "category": "Məktəb və elm"
  },
  {
    "id": "2515",
    "word": "nadir mikroskop",
    "forbidden": [
      "hüceyrə",
      "böyütmək",
      "linza",
      "laboratoriya",
      "elm"
    ],
    "category": "Məktəb və elm"
  },
  {
    "id": "2516",
    "word": "təbii mikroskop",
    "forbidden": [
      "hüceyrə",
      "böyütmək",
      "linza",
      "laboratoriya",
      "elm"
    ],
    "category": "Məktəb və elm"
  },
  {
    "id": "2517",
    "word": "süni mikroskop",
    "forbidden": [
      "hüceyrə",
      "böyütmək",
      "linza",
      "laboratoriya",
      "elm"
    ],
    "category": "Məktəb və elm"
  },
  {
    "id": "2518",
    "word": "şəffaf mikroskop",
    "forbidden": [
      "hüceyrə",
      "böyütmək",
      "linza",
      "laboratoriya",
      "elm"
    ],
    "category": "Məktəb və elm"
  },
  {
    "id": "2519",
    "word": "qızılı mikroskop",
    "forbidden": [
      "hüceyrə",
      "böyütmək",
      "linza",
      "laboratoriya",
      "elm"
    ],
    "category": "Məktəb və elm"
  },
  {
    "id": "2520",
    "word": "gümüşü mikroskop",
    "forbidden": [
      "hüceyrə",
      "böyütmək",
      "linza",
      "laboratoriya",
      "elm"
    ],
    "category": "Məktəb və elm"
  },
  {
    "id": "2521",
    "word": "köhnə teleskop",
    "forbidden": [
      "ulduz",
      "planet",
      "kosmos",
      "linza",
      "müşahidə"
    ],
    "category": "Məktəb və elm"
  },
  {
    "id": "2522",
    "word": "yeni teleskop",
    "forbidden": [
      "ulduz",
      "planet",
      "kosmos",
      "linza",
      "müşahidə"
    ],
    "category": "Məktəb və elm"
  },
  {
    "id": "2523",
    "word": "böyük teleskop",
    "forbidden": [
      "ulduz",
      "planet",
      "kosmos",
      "linza",
      "müşahidə"
    ],
    "category": "Məktəb və elm"
  },
  {
    "id": "2524",
    "word": "kiçik teleskop",
    "forbidden": [
      "ulduz",
      "planet",
      "kosmos",
      "linza",
      "müşahidə"
    ],
    "category": "Məktəb və elm"
  },
  {
    "id": "2525",
    "word": "rəngli teleskop",
    "forbidden": [
      "ulduz",
      "planet",
      "kosmos",
      "linza",
      "müşahidə"
    ],
    "category": "Məktəb və elm"
  },
  {
    "id": "2526",
    "word": "səssiz teleskop",
    "forbidden": [
      "ulduz",
      "planet",
      "kosmos",
      "linza",
      "müşahidə"
    ],
    "category": "Məktəb və elm"
  },
  {
    "id": "2527",
    "word": "sürətli teleskop",
    "forbidden": [
      "ulduz",
      "planet",
      "kosmos",
      "linza",
      "müşahidə"
    ],
    "category": "Məktəb və elm"
  },
  {
    "id": "2528",
    "word": "yavaş teleskop",
    "forbidden": [
      "ulduz",
      "planet",
      "kosmos",
      "linza",
      "müşahidə"
    ],
    "category": "Məktəb və elm"
  },
  {
    "id": "2529",
    "word": "ağıllı teleskop",
    "forbidden": [
      "ulduz",
      "planet",
      "kosmos",
      "linza",
      "müşahidə"
    ],
    "category": "Məktəb və elm"
  },
  {
    "id": "2530",
    "word": "qəribə teleskop",
    "forbidden": [
      "ulduz",
      "planet",
      "kosmos",
      "linza",
      "müşahidə"
    ],
    "category": "Məktəb və elm"
  },
  {
    "id": "2531",
    "word": "gizli teleskop",
    "forbidden": [
      "ulduz",
      "planet",
      "kosmos",
      "linza",
      "müşahidə"
    ],
    "category": "Məktəb və elm"
  },
  {
    "id": "2532",
    "word": "parlaq teleskop",
    "forbidden": [
      "ulduz",
      "planet",
      "kosmos",
      "linza",
      "müşahidə"
    ],
    "category": "Məktəb və elm"
  },
  {
    "id": "2533",
    "word": "qaranlıq teleskop",
    "forbidden": [
      "ulduz",
      "planet",
      "kosmos",
      "linza",
      "müşahidə"
    ],
    "category": "Məktəb və elm"
  },
  {
    "id": "2534",
    "word": "bahalı teleskop",
    "forbidden": [
      "ulduz",
      "planet",
      "kosmos",
      "linza",
      "müşahidə"
    ],
    "category": "Məktəb və elm"
  },
  {
    "id": "2535",
    "word": "ucuz teleskop",
    "forbidden": [
      "ulduz",
      "planet",
      "kosmos",
      "linza",
      "müşahidə"
    ],
    "category": "Məktəb və elm"
  },
  {
    "id": "2536",
    "word": "yumşaq teleskop",
    "forbidden": [
      "ulduz",
      "planet",
      "kosmos",
      "linza",
      "müşahidə"
    ],
    "category": "Məktəb və elm"
  },
  {
    "id": "2537",
    "word": "sərt teleskop",
    "forbidden": [
      "ulduz",
      "planet",
      "kosmos",
      "linza",
      "müşahidə"
    ],
    "category": "Məktəb və elm"
  },
  {
    "id": "2538",
    "word": "isti teleskop",
    "forbidden": [
      "ulduz",
      "planet",
      "kosmos",
      "linza",
      "müşahidə"
    ],
    "category": "Məktəb və elm"
  },
  {
    "id": "2539",
    "word": "soyuq teleskop",
    "forbidden": [
      "ulduz",
      "planet",
      "kosmos",
      "linza",
      "müşahidə"
    ],
    "category": "Məktəb və elm"
  },
  {
    "id": "2540",
    "word": "ağır teleskop",
    "forbidden": [
      "ulduz",
      "planet",
      "kosmos",
      "linza",
      "müşahidə"
    ],
    "category": "Məktəb və elm"
  },
  {
    "id": "2541",
    "word": "yüngül teleskop",
    "forbidden": [
      "ulduz",
      "planet",
      "kosmos",
      "linza",
      "müşahidə"
    ],
    "category": "Məktəb və elm"
  },
  {
    "id": "2542",
    "word": "nəhəng teleskop",
    "forbidden": [
      "ulduz",
      "planet",
      "kosmos",
      "linza",
      "müşahidə"
    ],
    "category": "Məktəb və elm"
  },
  {
    "id": "2543",
    "word": "mini teleskop",
    "forbidden": [
      "ulduz",
      "planet",
      "kosmos",
      "linza",
      "müşahidə"
    ],
    "category": "Məktəb və elm"
  },
  {
    "id": "2544",
    "word": "məşhur teleskop",
    "forbidden": [
      "ulduz",
      "planet",
      "kosmos",
      "linza",
      "müşahidə"
    ],
    "category": "Məktəb və elm"
  },
  {
    "id": "2545",
    "word": "nadir teleskop",
    "forbidden": [
      "ulduz",
      "planet",
      "kosmos",
      "linza",
      "müşahidə"
    ],
    "category": "Məktəb və elm"
  },
  {
    "id": "2546",
    "word": "təbii teleskop",
    "forbidden": [
      "ulduz",
      "planet",
      "kosmos",
      "linza",
      "müşahidə"
    ],
    "category": "Məktəb və elm"
  },
  {
    "id": "2547",
    "word": "süni teleskop",
    "forbidden": [
      "ulduz",
      "planet",
      "kosmos",
      "linza",
      "müşahidə"
    ],
    "category": "Məktəb və elm"
  },
  {
    "id": "2548",
    "word": "şəffaf teleskop",
    "forbidden": [
      "ulduz",
      "planet",
      "kosmos",
      "linza",
      "müşahidə"
    ],
    "category": "Məktəb və elm"
  },
  {
    "id": "2549",
    "word": "qızılı teleskop",
    "forbidden": [
      "ulduz",
      "planet",
      "kosmos",
      "linza",
      "müşahidə"
    ],
    "category": "Məktəb və elm"
  },
  {
    "id": "2550",
    "word": "gümüşü teleskop",
    "forbidden": [
      "ulduz",
      "planet",
      "kosmos",
      "linza",
      "müşahidə"
    ],
    "category": "Məktəb və elm"
  },
  {
    "id": "2551",
    "word": "köhnə kimya",
    "forbidden": [
      "reaksiya",
      "maddə",
      "laboratoriya",
      "element",
      "qarışıq"
    ],
    "category": "Məktəb və elm"
  },
  {
    "id": "2552",
    "word": "yeni kimya",
    "forbidden": [
      "reaksiya",
      "maddə",
      "laboratoriya",
      "element",
      "qarışıq"
    ],
    "category": "Məktəb və elm"
  },
  {
    "id": "2553",
    "word": "böyük kimya",
    "forbidden": [
      "reaksiya",
      "maddə",
      "laboratoriya",
      "element",
      "qarışıq"
    ],
    "category": "Məktəb və elm"
  },
  {
    "id": "2554",
    "word": "kiçik kimya",
    "forbidden": [
      "reaksiya",
      "maddə",
      "laboratoriya",
      "element",
      "qarışıq"
    ],
    "category": "Məktəb və elm"
  },
  {
    "id": "2555",
    "word": "rəngli kimya",
    "forbidden": [
      "reaksiya",
      "maddə",
      "laboratoriya",
      "element",
      "qarışıq"
    ],
    "category": "Məktəb və elm"
  },
  {
    "id": "2556",
    "word": "səssiz kimya",
    "forbidden": [
      "reaksiya",
      "maddə",
      "laboratoriya",
      "element",
      "qarışıq"
    ],
    "category": "Məktəb və elm"
  },
  {
    "id": "2557",
    "word": "sürətli kimya",
    "forbidden": [
      "reaksiya",
      "maddə",
      "laboratoriya",
      "element",
      "qarışıq"
    ],
    "category": "Məktəb və elm"
  },
  {
    "id": "2558",
    "word": "yavaş kimya",
    "forbidden": [
      "reaksiya",
      "maddə",
      "laboratoriya",
      "element",
      "qarışıq"
    ],
    "category": "Məktəb və elm"
  },
  {
    "id": "2559",
    "word": "ağıllı kimya",
    "forbidden": [
      "reaksiya",
      "maddə",
      "laboratoriya",
      "element",
      "qarışıq"
    ],
    "category": "Məktəb və elm"
  },
  {
    "id": "2560",
    "word": "qəribə kimya",
    "forbidden": [
      "reaksiya",
      "maddə",
      "laboratoriya",
      "element",
      "qarışıq"
    ],
    "category": "Məktəb və elm"
  },
  {
    "id": "2561",
    "word": "gizli kimya",
    "forbidden": [
      "reaksiya",
      "maddə",
      "laboratoriya",
      "element",
      "qarışıq"
    ],
    "category": "Məktəb və elm"
  },
  {
    "id": "2562",
    "word": "parlaq kimya",
    "forbidden": [
      "reaksiya",
      "maddə",
      "laboratoriya",
      "element",
      "qarışıq"
    ],
    "category": "Məktəb və elm"
  },
  {
    "id": "2563",
    "word": "qaranlıq kimya",
    "forbidden": [
      "reaksiya",
      "maddə",
      "laboratoriya",
      "element",
      "qarışıq"
    ],
    "category": "Məktəb və elm"
  },
  {
    "id": "2564",
    "word": "bahalı kimya",
    "forbidden": [
      "reaksiya",
      "maddə",
      "laboratoriya",
      "element",
      "qarışıq"
    ],
    "category": "Məktəb və elm"
  },
  {
    "id": "2565",
    "word": "ucuz kimya",
    "forbidden": [
      "reaksiya",
      "maddə",
      "laboratoriya",
      "element",
      "qarışıq"
    ],
    "category": "Məktəb və elm"
  },
  {
    "id": "2566",
    "word": "yumşaq kimya",
    "forbidden": [
      "reaksiya",
      "maddə",
      "laboratoriya",
      "element",
      "qarışıq"
    ],
    "category": "Məktəb və elm"
  },
  {
    "id": "2567",
    "word": "sərt kimya",
    "forbidden": [
      "reaksiya",
      "maddə",
      "laboratoriya",
      "element",
      "qarışıq"
    ],
    "category": "Məktəb və elm"
  },
  {
    "id": "2568",
    "word": "isti kimya",
    "forbidden": [
      "reaksiya",
      "maddə",
      "laboratoriya",
      "element",
      "qarışıq"
    ],
    "category": "Məktəb və elm"
  },
  {
    "id": "2569",
    "word": "soyuq kimya",
    "forbidden": [
      "reaksiya",
      "maddə",
      "laboratoriya",
      "element",
      "qarışıq"
    ],
    "category": "Məktəb və elm"
  },
  {
    "id": "2570",
    "word": "ağır kimya",
    "forbidden": [
      "reaksiya",
      "maddə",
      "laboratoriya",
      "element",
      "qarışıq"
    ],
    "category": "Məktəb və elm"
  },
  {
    "id": "2571",
    "word": "yüngül kimya",
    "forbidden": [
      "reaksiya",
      "maddə",
      "laboratoriya",
      "element",
      "qarışıq"
    ],
    "category": "Məktəb və elm"
  },
  {
    "id": "2572",
    "word": "nəhəng kimya",
    "forbidden": [
      "reaksiya",
      "maddə",
      "laboratoriya",
      "element",
      "qarışıq"
    ],
    "category": "Məktəb və elm"
  },
  {
    "id": "2573",
    "word": "mini kimya",
    "forbidden": [
      "reaksiya",
      "maddə",
      "laboratoriya",
      "element",
      "qarışıq"
    ],
    "category": "Məktəb və elm"
  },
  {
    "id": "2574",
    "word": "məşhur kimya",
    "forbidden": [
      "reaksiya",
      "maddə",
      "laboratoriya",
      "element",
      "qarışıq"
    ],
    "category": "Məktəb və elm"
  },
  {
    "id": "2575",
    "word": "nadir kimya",
    "forbidden": [
      "reaksiya",
      "maddə",
      "laboratoriya",
      "element",
      "qarışıq"
    ],
    "category": "Məktəb və elm"
  },
  {
    "id": "2576",
    "word": "təbii kimya",
    "forbidden": [
      "reaksiya",
      "maddə",
      "laboratoriya",
      "element",
      "qarışıq"
    ],
    "category": "Məktəb və elm"
  },
  {
    "id": "2577",
    "word": "süni kimya",
    "forbidden": [
      "reaksiya",
      "maddə",
      "laboratoriya",
      "element",
      "qarışıq"
    ],
    "category": "Məktəb və elm"
  },
  {
    "id": "2578",
    "word": "şəffaf kimya",
    "forbidden": [
      "reaksiya",
      "maddə",
      "laboratoriya",
      "element",
      "qarışıq"
    ],
    "category": "Məktəb və elm"
  },
  {
    "id": "2579",
    "word": "qızılı kimya",
    "forbidden": [
      "reaksiya",
      "maddə",
      "laboratoriya",
      "element",
      "qarışıq"
    ],
    "category": "Məktəb və elm"
  },
  {
    "id": "2580",
    "word": "gümüşü kimya",
    "forbidden": [
      "reaksiya",
      "maddə",
      "laboratoriya",
      "element",
      "qarışıq"
    ],
    "category": "Məktəb və elm"
  },
  {
    "id": "2581",
    "word": "köhnə tarix",
    "forbidden": [
      "keçmiş",
      "hadisə",
      "əsr",
      "sənəd",
      "tarixçi"
    ],
    "category": "Məktəb və elm"
  },
  {
    "id": "2582",
    "word": "yeni tarix",
    "forbidden": [
      "keçmiş",
      "hadisə",
      "əsr",
      "sənəd",
      "tarixçi"
    ],
    "category": "Məktəb və elm"
  },
  {
    "id": "2583",
    "word": "böyük tarix",
    "forbidden": [
      "keçmiş",
      "hadisə",
      "əsr",
      "sənəd",
      "tarixçi"
    ],
    "category": "Məktəb və elm"
  },
  {
    "id": "2584",
    "word": "kiçik tarix",
    "forbidden": [
      "keçmiş",
      "hadisə",
      "əsr",
      "sənəd",
      "tarixçi"
    ],
    "category": "Məktəb və elm"
  },
  {
    "id": "2585",
    "word": "rəngli tarix",
    "forbidden": [
      "keçmiş",
      "hadisə",
      "əsr",
      "sənəd",
      "tarixçi"
    ],
    "category": "Məktəb və elm"
  },
  {
    "id": "2586",
    "word": "səssiz tarix",
    "forbidden": [
      "keçmiş",
      "hadisə",
      "əsr",
      "sənəd",
      "tarixçi"
    ],
    "category": "Məktəb və elm"
  },
  {
    "id": "2587",
    "word": "sürətli tarix",
    "forbidden": [
      "keçmiş",
      "hadisə",
      "əsr",
      "sənəd",
      "tarixçi"
    ],
    "category": "Məktəb və elm"
  },
  {
    "id": "2588",
    "word": "yavaş tarix",
    "forbidden": [
      "keçmiş",
      "hadisə",
      "əsr",
      "sənəd",
      "tarixçi"
    ],
    "category": "Məktəb və elm"
  },
  {
    "id": "2589",
    "word": "ağıllı tarix",
    "forbidden": [
      "keçmiş",
      "hadisə",
      "əsr",
      "sənəd",
      "tarixçi"
    ],
    "category": "Məktəb və elm"
  },
  {
    "id": "2590",
    "word": "qəribə tarix",
    "forbidden": [
      "keçmiş",
      "hadisə",
      "əsr",
      "sənəd",
      "tarixçi"
    ],
    "category": "Məktəb və elm"
  },
  {
    "id": "2591",
    "word": "gizli tarix",
    "forbidden": [
      "keçmiş",
      "hadisə",
      "əsr",
      "sənəd",
      "tarixçi"
    ],
    "category": "Məktəb və elm"
  },
  {
    "id": "2592",
    "word": "parlaq tarix",
    "forbidden": [
      "keçmiş",
      "hadisə",
      "əsr",
      "sənəd",
      "tarixçi"
    ],
    "category": "Məktəb və elm"
  },
  {
    "id": "2593",
    "word": "qaranlıq tarix",
    "forbidden": [
      "keçmiş",
      "hadisə",
      "əsr",
      "sənəd",
      "tarixçi"
    ],
    "category": "Məktəb və elm"
  },
  {
    "id": "2594",
    "word": "bahalı tarix",
    "forbidden": [
      "keçmiş",
      "hadisə",
      "əsr",
      "sənəd",
      "tarixçi"
    ],
    "category": "Məktəb və elm"
  },
  {
    "id": "2595",
    "word": "ucuz tarix",
    "forbidden": [
      "keçmiş",
      "hadisə",
      "əsr",
      "sənəd",
      "tarixçi"
    ],
    "category": "Məktəb və elm"
  },
  {
    "id": "2596",
    "word": "yumşaq tarix",
    "forbidden": [
      "keçmiş",
      "hadisə",
      "əsr",
      "sənəd",
      "tarixçi"
    ],
    "category": "Məktəb və elm"
  },
  {
    "id": "2597",
    "word": "sərt tarix",
    "forbidden": [
      "keçmiş",
      "hadisə",
      "əsr",
      "sənəd",
      "tarixçi"
    ],
    "category": "Məktəb və elm"
  },
  {
    "id": "2598",
    "word": "isti tarix",
    "forbidden": [
      "keçmiş",
      "hadisə",
      "əsr",
      "sənəd",
      "tarixçi"
    ],
    "category": "Məktəb və elm"
  },
  {
    "id": "2599",
    "word": "soyuq tarix",
    "forbidden": [
      "keçmiş",
      "hadisə",
      "əsr",
      "sənəd",
      "tarixçi"
    ],
    "category": "Məktəb və elm"
  },
  {
    "id": "2600",
    "word": "ağır tarix",
    "forbidden": [
      "keçmiş",
      "hadisə",
      "əsr",
      "sənəd",
      "tarixçi"
    ],
    "category": "Məktəb və elm"
  },
  {
    "id": "2601",
    "word": "yüngül tarix",
    "forbidden": [
      "keçmiş",
      "hadisə",
      "əsr",
      "sənəd",
      "tarixçi"
    ],
    "category": "Məktəb və elm"
  },
  {
    "id": "2602",
    "word": "nəhəng tarix",
    "forbidden": [
      "keçmiş",
      "hadisə",
      "əsr",
      "sənəd",
      "tarixçi"
    ],
    "category": "Məktəb və elm"
  },
  {
    "id": "2603",
    "word": "mini tarix",
    "forbidden": [
      "keçmiş",
      "hadisə",
      "əsr",
      "sənəd",
      "tarixçi"
    ],
    "category": "Məktəb və elm"
  },
  {
    "id": "2604",
    "word": "məşhur tarix",
    "forbidden": [
      "keçmiş",
      "hadisə",
      "əsr",
      "sənəd",
      "tarixçi"
    ],
    "category": "Məktəb və elm"
  },
  {
    "id": "2605",
    "word": "nadir tarix",
    "forbidden": [
      "keçmiş",
      "hadisə",
      "əsr",
      "sənəd",
      "tarixçi"
    ],
    "category": "Məktəb və elm"
  },
  {
    "id": "2606",
    "word": "təbii tarix",
    "forbidden": [
      "keçmiş",
      "hadisə",
      "əsr",
      "sənəd",
      "tarixçi"
    ],
    "category": "Məktəb və elm"
  },
  {
    "id": "2607",
    "word": "süni tarix",
    "forbidden": [
      "keçmiş",
      "hadisə",
      "əsr",
      "sənəd",
      "tarixçi"
    ],
    "category": "Məktəb və elm"
  },
  {
    "id": "2608",
    "word": "şəffaf tarix",
    "forbidden": [
      "keçmiş",
      "hadisə",
      "əsr",
      "sənəd",
      "tarixçi"
    ],
    "category": "Məktəb və elm"
  },
  {
    "id": "2609",
    "word": "qızılı tarix",
    "forbidden": [
      "keçmiş",
      "hadisə",
      "əsr",
      "sənəd",
      "tarixçi"
    ],
    "category": "Məktəb və elm"
  },
  {
    "id": "2610",
    "word": "gümüşü tarix",
    "forbidden": [
      "keçmiş",
      "hadisə",
      "əsr",
      "sənəd",
      "tarixçi"
    ],
    "category": "Məktəb və elm"
  },
  {
    "id": "2611",
    "word": "köhnə coğrafiya",
    "forbidden": [
      "xəritə",
      "ölkə",
      "qitə",
      "iqlim",
      "okean"
    ],
    "category": "Məktəb və elm"
  },
  {
    "id": "2612",
    "word": "yeni coğrafiya",
    "forbidden": [
      "xəritə",
      "ölkə",
      "qitə",
      "iqlim",
      "okean"
    ],
    "category": "Məktəb və elm"
  },
  {
    "id": "2613",
    "word": "böyük coğrafiya",
    "forbidden": [
      "xəritə",
      "ölkə",
      "qitə",
      "iqlim",
      "okean"
    ],
    "category": "Məktəb və elm"
  },
  {
    "id": "2614",
    "word": "kiçik coğrafiya",
    "forbidden": [
      "xəritə",
      "ölkə",
      "qitə",
      "iqlim",
      "okean"
    ],
    "category": "Məktəb və elm"
  },
  {
    "id": "2615",
    "word": "rəngli coğrafiya",
    "forbidden": [
      "xəritə",
      "ölkə",
      "qitə",
      "iqlim",
      "okean"
    ],
    "category": "Məktəb və elm"
  },
  {
    "id": "2616",
    "word": "səssiz coğrafiya",
    "forbidden": [
      "xəritə",
      "ölkə",
      "qitə",
      "iqlim",
      "okean"
    ],
    "category": "Məktəb və elm"
  },
  {
    "id": "2617",
    "word": "sürətli coğrafiya",
    "forbidden": [
      "xəritə",
      "ölkə",
      "qitə",
      "iqlim",
      "okean"
    ],
    "category": "Məktəb və elm"
  },
  {
    "id": "2618",
    "word": "yavaş coğrafiya",
    "forbidden": [
      "xəritə",
      "ölkə",
      "qitə",
      "iqlim",
      "okean"
    ],
    "category": "Məktəb və elm"
  },
  {
    "id": "2619",
    "word": "ağıllı coğrafiya",
    "forbidden": [
      "xəritə",
      "ölkə",
      "qitə",
      "iqlim",
      "okean"
    ],
    "category": "Məktəb və elm"
  },
  {
    "id": "2620",
    "word": "qəribə coğrafiya",
    "forbidden": [
      "xəritə",
      "ölkə",
      "qitə",
      "iqlim",
      "okean"
    ],
    "category": "Məktəb və elm"
  },
  {
    "id": "2621",
    "word": "gizli coğrafiya",
    "forbidden": [
      "xəritə",
      "ölkə",
      "qitə",
      "iqlim",
      "okean"
    ],
    "category": "Məktəb və elm"
  },
  {
    "id": "2622",
    "word": "parlaq coğrafiya",
    "forbidden": [
      "xəritə",
      "ölkə",
      "qitə",
      "iqlim",
      "okean"
    ],
    "category": "Məktəb və elm"
  },
  {
    "id": "2623",
    "word": "qaranlıq coğrafiya",
    "forbidden": [
      "xəritə",
      "ölkə",
      "qitə",
      "iqlim",
      "okean"
    ],
    "category": "Məktəb və elm"
  },
  {
    "id": "2624",
    "word": "bahalı coğrafiya",
    "forbidden": [
      "xəritə",
      "ölkə",
      "qitə",
      "iqlim",
      "okean"
    ],
    "category": "Məktəb və elm"
  },
  {
    "id": "2625",
    "word": "ucuz coğrafiya",
    "forbidden": [
      "xəritə",
      "ölkə",
      "qitə",
      "iqlim",
      "okean"
    ],
    "category": "Məktəb və elm"
  },
  {
    "id": "2626",
    "word": "yumşaq coğrafiya",
    "forbidden": [
      "xəritə",
      "ölkə",
      "qitə",
      "iqlim",
      "okean"
    ],
    "category": "Məktəb və elm"
  },
  {
    "id": "2627",
    "word": "sərt coğrafiya",
    "forbidden": [
      "xəritə",
      "ölkə",
      "qitə",
      "iqlim",
      "okean"
    ],
    "category": "Məktəb və elm"
  },
  {
    "id": "2628",
    "word": "isti coğrafiya",
    "forbidden": [
      "xəritə",
      "ölkə",
      "qitə",
      "iqlim",
      "okean"
    ],
    "category": "Məktəb və elm"
  },
  {
    "id": "2629",
    "word": "soyuq coğrafiya",
    "forbidden": [
      "xəritə",
      "ölkə",
      "qitə",
      "iqlim",
      "okean"
    ],
    "category": "Məktəb və elm"
  },
  {
    "id": "2630",
    "word": "ağır coğrafiya",
    "forbidden": [
      "xəritə",
      "ölkə",
      "qitə",
      "iqlim",
      "okean"
    ],
    "category": "Məktəb və elm"
  },
  {
    "id": "2631",
    "word": "yüngül coğrafiya",
    "forbidden": [
      "xəritə",
      "ölkə",
      "qitə",
      "iqlim",
      "okean"
    ],
    "category": "Məktəb və elm"
  },
  {
    "id": "2632",
    "word": "nəhəng coğrafiya",
    "forbidden": [
      "xəritə",
      "ölkə",
      "qitə",
      "iqlim",
      "okean"
    ],
    "category": "Məktəb və elm"
  },
  {
    "id": "2633",
    "word": "mini coğrafiya",
    "forbidden": [
      "xəritə",
      "ölkə",
      "qitə",
      "iqlim",
      "okean"
    ],
    "category": "Məktəb və elm"
  },
  {
    "id": "2634",
    "word": "məşhur coğrafiya",
    "forbidden": [
      "xəritə",
      "ölkə",
      "qitə",
      "iqlim",
      "okean"
    ],
    "category": "Məktəb və elm"
  },
  {
    "id": "2635",
    "word": "nadir coğrafiya",
    "forbidden": [
      "xəritə",
      "ölkə",
      "qitə",
      "iqlim",
      "okean"
    ],
    "category": "Məktəb və elm"
  },
  {
    "id": "2636",
    "word": "təbii coğrafiya",
    "forbidden": [
      "xəritə",
      "ölkə",
      "qitə",
      "iqlim",
      "okean"
    ],
    "category": "Məktəb və elm"
  },
  {
    "id": "2637",
    "word": "süni coğrafiya",
    "forbidden": [
      "xəritə",
      "ölkə",
      "qitə",
      "iqlim",
      "okean"
    ],
    "category": "Məktəb və elm"
  },
  {
    "id": "2638",
    "word": "şəffaf coğrafiya",
    "forbidden": [
      "xəritə",
      "ölkə",
      "qitə",
      "iqlim",
      "okean"
    ],
    "category": "Məktəb və elm"
  },
  {
    "id": "2639",
    "word": "qızılı coğrafiya",
    "forbidden": [
      "xəritə",
      "ölkə",
      "qitə",
      "iqlim",
      "okean"
    ],
    "category": "Məktəb və elm"
  },
  {
    "id": "2640",
    "word": "gümüşü coğrafiya",
    "forbidden": [
      "xəritə",
      "ölkə",
      "qitə",
      "iqlim",
      "okean"
    ],
    "category": "Məktəb və elm"
  },
  {
    "id": "2641",
    "word": "köhnə dəftər",
    "forbidden": [
      "səhifə",
      "yazmaq",
      "xətli",
      "qələm",
      "məktəb"
    ],
    "category": "Məktəb və elm"
  },
  {
    "id": "2642",
    "word": "yeni dəftər",
    "forbidden": [
      "səhifə",
      "yazmaq",
      "xətli",
      "qələm",
      "məktəb"
    ],
    "category": "Məktəb və elm"
  },
  {
    "id": "2643",
    "word": "böyük dəftər",
    "forbidden": [
      "səhifə",
      "yazmaq",
      "xətli",
      "qələm",
      "məktəb"
    ],
    "category": "Məktəb və elm"
  },
  {
    "id": "2644",
    "word": "kiçik dəftər",
    "forbidden": [
      "səhifə",
      "yazmaq",
      "xətli",
      "qələm",
      "məktəb"
    ],
    "category": "Məktəb və elm"
  },
  {
    "id": "2645",
    "word": "rəngli dəftər",
    "forbidden": [
      "səhifə",
      "yazmaq",
      "xətli",
      "qələm",
      "məktəb"
    ],
    "category": "Məktəb və elm"
  },
  {
    "id": "2646",
    "word": "səssiz dəftər",
    "forbidden": [
      "səhifə",
      "yazmaq",
      "xətli",
      "qələm",
      "məktəb"
    ],
    "category": "Məktəb və elm"
  },
  {
    "id": "2647",
    "word": "sürətli dəftər",
    "forbidden": [
      "səhifə",
      "yazmaq",
      "xətli",
      "qələm",
      "məktəb"
    ],
    "category": "Məktəb və elm"
  },
  {
    "id": "2648",
    "word": "yavaş dəftər",
    "forbidden": [
      "səhifə",
      "yazmaq",
      "xətli",
      "qələm",
      "məktəb"
    ],
    "category": "Məktəb və elm"
  },
  {
    "id": "2649",
    "word": "ağıllı dəftər",
    "forbidden": [
      "səhifə",
      "yazmaq",
      "xətli",
      "qələm",
      "məktəb"
    ],
    "category": "Məktəb və elm"
  },
  {
    "id": "2650",
    "word": "qəribə dəftər",
    "forbidden": [
      "səhifə",
      "yazmaq",
      "xətli",
      "qələm",
      "məktəb"
    ],
    "category": "Məktəb və elm"
  },
  {
    "id": "2651",
    "word": "gizli dəftər",
    "forbidden": [
      "səhifə",
      "yazmaq",
      "xətli",
      "qələm",
      "məktəb"
    ],
    "category": "Məktəb və elm"
  },
  {
    "id": "2652",
    "word": "parlaq dəftər",
    "forbidden": [
      "səhifə",
      "yazmaq",
      "xətli",
      "qələm",
      "məktəb"
    ],
    "category": "Məktəb və elm"
  },
  {
    "id": "2653",
    "word": "qaranlıq dəftər",
    "forbidden": [
      "səhifə",
      "yazmaq",
      "xətli",
      "qələm",
      "məktəb"
    ],
    "category": "Məktəb və elm"
  },
  {
    "id": "2654",
    "word": "bahalı dəftər",
    "forbidden": [
      "səhifə",
      "yazmaq",
      "xətli",
      "qələm",
      "məktəb"
    ],
    "category": "Məktəb və elm"
  },
  {
    "id": "2655",
    "word": "ucuz dəftər",
    "forbidden": [
      "səhifə",
      "yazmaq",
      "xətli",
      "qələm",
      "məktəb"
    ],
    "category": "Məktəb və elm"
  },
  {
    "id": "2656",
    "word": "yumşaq dəftər",
    "forbidden": [
      "səhifə",
      "yazmaq",
      "xətli",
      "qələm",
      "məktəb"
    ],
    "category": "Məktəb və elm"
  },
  {
    "id": "2657",
    "word": "sərt dəftər",
    "forbidden": [
      "səhifə",
      "yazmaq",
      "xətli",
      "qələm",
      "məktəb"
    ],
    "category": "Məktəb və elm"
  },
  {
    "id": "2658",
    "word": "isti dəftər",
    "forbidden": [
      "səhifə",
      "yazmaq",
      "xətli",
      "qələm",
      "məktəb"
    ],
    "category": "Məktəb və elm"
  },
  {
    "id": "2659",
    "word": "soyuq dəftər",
    "forbidden": [
      "səhifə",
      "yazmaq",
      "xətli",
      "qələm",
      "məktəb"
    ],
    "category": "Məktəb və elm"
  },
  {
    "id": "2660",
    "word": "ağır dəftər",
    "forbidden": [
      "səhifə",
      "yazmaq",
      "xətli",
      "qələm",
      "məktəb"
    ],
    "category": "Məktəb və elm"
  },
  {
    "id": "2661",
    "word": "yüngül dəftər",
    "forbidden": [
      "səhifə",
      "yazmaq",
      "xətli",
      "qələm",
      "məktəb"
    ],
    "category": "Məktəb və elm"
  },
  {
    "id": "2662",
    "word": "nəhəng dəftər",
    "forbidden": [
      "səhifə",
      "yazmaq",
      "xətli",
      "qələm",
      "məktəb"
    ],
    "category": "Məktəb və elm"
  },
  {
    "id": "2663",
    "word": "mini dəftər",
    "forbidden": [
      "səhifə",
      "yazmaq",
      "xətli",
      "qələm",
      "məktəb"
    ],
    "category": "Məktəb və elm"
  },
  {
    "id": "2664",
    "word": "məşhur dəftər",
    "forbidden": [
      "səhifə",
      "yazmaq",
      "xətli",
      "qələm",
      "məktəb"
    ],
    "category": "Məktəb və elm"
  },
  {
    "id": "2665",
    "word": "nadir dəftər",
    "forbidden": [
      "səhifə",
      "yazmaq",
      "xətli",
      "qələm",
      "məktəb"
    ],
    "category": "Məktəb və elm"
  },
  {
    "id": "2666",
    "word": "təbii dəftər",
    "forbidden": [
      "səhifə",
      "yazmaq",
      "xətli",
      "qələm",
      "məktəb"
    ],
    "category": "Məktəb və elm"
  },
  {
    "id": "2667",
    "word": "süni dəftər",
    "forbidden": [
      "səhifə",
      "yazmaq",
      "xətli",
      "qələm",
      "məktəb"
    ],
    "category": "Məktəb və elm"
  },
  {
    "id": "2668",
    "word": "şəffaf dəftər",
    "forbidden": [
      "səhifə",
      "yazmaq",
      "xətli",
      "qələm",
      "məktəb"
    ],
    "category": "Məktəb və elm"
  },
  {
    "id": "2669",
    "word": "qızılı dəftər",
    "forbidden": [
      "səhifə",
      "yazmaq",
      "xətli",
      "qələm",
      "məktəb"
    ],
    "category": "Məktəb və elm"
  },
  {
    "id": "2670",
    "word": "gümüşü dəftər",
    "forbidden": [
      "səhifə",
      "yazmaq",
      "xətli",
      "qələm",
      "məktəb"
    ],
    "category": "Məktəb və elm"
  },
  {
    "id": "2671",
    "word": "köhnə imtahan",
    "forbidden": [
      "sual",
      "cavab",
      "qiymət",
      "hazırlıq",
      "müəllim"
    ],
    "category": "Məktəb və elm"
  },
  {
    "id": "2672",
    "word": "yeni imtahan",
    "forbidden": [
      "sual",
      "cavab",
      "qiymət",
      "hazırlıq",
      "müəllim"
    ],
    "category": "Məktəb və elm"
  },
  {
    "id": "2673",
    "word": "böyük imtahan",
    "forbidden": [
      "sual",
      "cavab",
      "qiymət",
      "hazırlıq",
      "müəllim"
    ],
    "category": "Məktəb və elm"
  },
  {
    "id": "2674",
    "word": "kiçik imtahan",
    "forbidden": [
      "sual",
      "cavab",
      "qiymət",
      "hazırlıq",
      "müəllim"
    ],
    "category": "Məktəb və elm"
  },
  {
    "id": "2675",
    "word": "rəngli imtahan",
    "forbidden": [
      "sual",
      "cavab",
      "qiymət",
      "hazırlıq",
      "müəllim"
    ],
    "category": "Məktəb və elm"
  },
  {
    "id": "2676",
    "word": "səssiz imtahan",
    "forbidden": [
      "sual",
      "cavab",
      "qiymət",
      "hazırlıq",
      "müəllim"
    ],
    "category": "Məktəb və elm"
  },
  {
    "id": "2677",
    "word": "sürətli imtahan",
    "forbidden": [
      "sual",
      "cavab",
      "qiymət",
      "hazırlıq",
      "müəllim"
    ],
    "category": "Məktəb və elm"
  },
  {
    "id": "2678",
    "word": "yavaş imtahan",
    "forbidden": [
      "sual",
      "cavab",
      "qiymət",
      "hazırlıq",
      "müəllim"
    ],
    "category": "Məktəb və elm"
  },
  {
    "id": "2679",
    "word": "ağıllı imtahan",
    "forbidden": [
      "sual",
      "cavab",
      "qiymət",
      "hazırlıq",
      "müəllim"
    ],
    "category": "Məktəb və elm"
  },
  {
    "id": "2680",
    "word": "qəribə imtahan",
    "forbidden": [
      "sual",
      "cavab",
      "qiymət",
      "hazırlıq",
      "müəllim"
    ],
    "category": "Məktəb və elm"
  },
  {
    "id": "2681",
    "word": "gizli imtahan",
    "forbidden": [
      "sual",
      "cavab",
      "qiymət",
      "hazırlıq",
      "müəllim"
    ],
    "category": "Məktəb və elm"
  },
  {
    "id": "2682",
    "word": "parlaq imtahan",
    "forbidden": [
      "sual",
      "cavab",
      "qiymət",
      "hazırlıq",
      "müəllim"
    ],
    "category": "Məktəb və elm"
  },
  {
    "id": "2683",
    "word": "qaranlıq imtahan",
    "forbidden": [
      "sual",
      "cavab",
      "qiymət",
      "hazırlıq",
      "müəllim"
    ],
    "category": "Məktəb və elm"
  },
  {
    "id": "2684",
    "word": "bahalı imtahan",
    "forbidden": [
      "sual",
      "cavab",
      "qiymət",
      "hazırlıq",
      "müəllim"
    ],
    "category": "Məktəb və elm"
  },
  {
    "id": "2685",
    "word": "ucuz imtahan",
    "forbidden": [
      "sual",
      "cavab",
      "qiymət",
      "hazırlıq",
      "müəllim"
    ],
    "category": "Məktəb və elm"
  },
  {
    "id": "2686",
    "word": "yumşaq imtahan",
    "forbidden": [
      "sual",
      "cavab",
      "qiymət",
      "hazırlıq",
      "müəllim"
    ],
    "category": "Məktəb və elm"
  },
  {
    "id": "2687",
    "word": "sərt imtahan",
    "forbidden": [
      "sual",
      "cavab",
      "qiymət",
      "hazırlıq",
      "müəllim"
    ],
    "category": "Məktəb və elm"
  },
  {
    "id": "2688",
    "word": "isti imtahan",
    "forbidden": [
      "sual",
      "cavab",
      "qiymət",
      "hazırlıq",
      "müəllim"
    ],
    "category": "Məktəb və elm"
  },
  {
    "id": "2689",
    "word": "soyuq imtahan",
    "forbidden": [
      "sual",
      "cavab",
      "qiymət",
      "hazırlıq",
      "müəllim"
    ],
    "category": "Məktəb və elm"
  },
  {
    "id": "2690",
    "word": "ağır imtahan",
    "forbidden": [
      "sual",
      "cavab",
      "qiymət",
      "hazırlıq",
      "müəllim"
    ],
    "category": "Məktəb və elm"
  },
  {
    "id": "2691",
    "word": "yüngül imtahan",
    "forbidden": [
      "sual",
      "cavab",
      "qiymət",
      "hazırlıq",
      "müəllim"
    ],
    "category": "Məktəb və elm"
  },
  {
    "id": "2692",
    "word": "nəhəng imtahan",
    "forbidden": [
      "sual",
      "cavab",
      "qiymət",
      "hazırlıq",
      "müəllim"
    ],
    "category": "Məktəb və elm"
  },
  {
    "id": "2693",
    "word": "mini imtahan",
    "forbidden": [
      "sual",
      "cavab",
      "qiymət",
      "hazırlıq",
      "müəllim"
    ],
    "category": "Məktəb və elm"
  },
  {
    "id": "2694",
    "word": "məşhur imtahan",
    "forbidden": [
      "sual",
      "cavab",
      "qiymət",
      "hazırlıq",
      "müəllim"
    ],
    "category": "Məktəb və elm"
  },
  {
    "id": "2695",
    "word": "nadir imtahan",
    "forbidden": [
      "sual",
      "cavab",
      "qiymət",
      "hazırlıq",
      "müəllim"
    ],
    "category": "Məktəb və elm"
  },
  {
    "id": "2696",
    "word": "təbii imtahan",
    "forbidden": [
      "sual",
      "cavab",
      "qiymət",
      "hazırlıq",
      "müəllim"
    ],
    "category": "Məktəb və elm"
  },
  {
    "id": "2697",
    "word": "süni imtahan",
    "forbidden": [
      "sual",
      "cavab",
      "qiymət",
      "hazırlıq",
      "müəllim"
    ],
    "category": "Məktəb və elm"
  },
  {
    "id": "2698",
    "word": "şəffaf imtahan",
    "forbidden": [
      "sual",
      "cavab",
      "qiymət",
      "hazırlıq",
      "müəllim"
    ],
    "category": "Məktəb və elm"
  },
  {
    "id": "2699",
    "word": "qızılı imtahan",
    "forbidden": [
      "sual",
      "cavab",
      "qiymət",
      "hazırlıq",
      "müəllim"
    ],
    "category": "Məktəb və elm"
  },
  {
    "id": "2700",
    "word": "gümüşü imtahan",
    "forbidden": [
      "sual",
      "cavab",
      "qiymət",
      "hazırlıq",
      "müəllim"
    ],
    "category": "Məktəb və elm"
  },
  {
    "id": "2701",
    "word": "köhnə kino",
    "forbidden": [
      "film",
      "ekran",
      "aktyor",
      "bilet",
      "zal"
    ],
    "category": "Kino və əyləncə"
  },
  {
    "id": "2702",
    "word": "yeni kino",
    "forbidden": [
      "film",
      "ekran",
      "aktyor",
      "bilet",
      "zal"
    ],
    "category": "Kino və əyləncə"
  },
  {
    "id": "2703",
    "word": "böyük kino",
    "forbidden": [
      "film",
      "ekran",
      "aktyor",
      "bilet",
      "zal"
    ],
    "category": "Kino və əyləncə"
  },
  {
    "id": "2704",
    "word": "kiçik kino",
    "forbidden": [
      "film",
      "ekran",
      "aktyor",
      "bilet",
      "zal"
    ],
    "category": "Kino və əyləncə"
  },
  {
    "id": "2705",
    "word": "rəngli kino",
    "forbidden": [
      "film",
      "ekran",
      "aktyor",
      "bilet",
      "zal"
    ],
    "category": "Kino və əyləncə"
  },
  {
    "id": "2706",
    "word": "səssiz kino",
    "forbidden": [
      "film",
      "ekran",
      "aktyor",
      "bilet",
      "zal"
    ],
    "category": "Kino və əyləncə"
  },
  {
    "id": "2707",
    "word": "sürətli kino",
    "forbidden": [
      "film",
      "ekran",
      "aktyor",
      "bilet",
      "zal"
    ],
    "category": "Kino və əyləncə"
  },
  {
    "id": "2708",
    "word": "yavaş kino",
    "forbidden": [
      "film",
      "ekran",
      "aktyor",
      "bilet",
      "zal"
    ],
    "category": "Kino və əyləncə"
  },
  {
    "id": "2709",
    "word": "ağıllı kino",
    "forbidden": [
      "film",
      "ekran",
      "aktyor",
      "bilet",
      "zal"
    ],
    "category": "Kino və əyləncə"
  },
  {
    "id": "2710",
    "word": "qəribə kino",
    "forbidden": [
      "film",
      "ekran",
      "aktyor",
      "bilet",
      "zal"
    ],
    "category": "Kino və əyləncə"
  },
  {
    "id": "2711",
    "word": "gizli kino",
    "forbidden": [
      "film",
      "ekran",
      "aktyor",
      "bilet",
      "zal"
    ],
    "category": "Kino və əyləncə"
  },
  {
    "id": "2712",
    "word": "parlaq kino",
    "forbidden": [
      "film",
      "ekran",
      "aktyor",
      "bilet",
      "zal"
    ],
    "category": "Kino və əyləncə"
  },
  {
    "id": "2713",
    "word": "qaranlıq kino",
    "forbidden": [
      "film",
      "ekran",
      "aktyor",
      "bilet",
      "zal"
    ],
    "category": "Kino və əyləncə"
  },
  {
    "id": "2714",
    "word": "bahalı kino",
    "forbidden": [
      "film",
      "ekran",
      "aktyor",
      "bilet",
      "zal"
    ],
    "category": "Kino və əyləncə"
  },
  {
    "id": "2715",
    "word": "ucuz kino",
    "forbidden": [
      "film",
      "ekran",
      "aktyor",
      "bilet",
      "zal"
    ],
    "category": "Kino və əyləncə"
  },
  {
    "id": "2716",
    "word": "yumşaq kino",
    "forbidden": [
      "film",
      "ekran",
      "aktyor",
      "bilet",
      "zal"
    ],
    "category": "Kino və əyləncə"
  },
  {
    "id": "2717",
    "word": "sərt kino",
    "forbidden": [
      "film",
      "ekran",
      "aktyor",
      "bilet",
      "zal"
    ],
    "category": "Kino və əyləncə"
  },
  {
    "id": "2718",
    "word": "isti kino",
    "forbidden": [
      "film",
      "ekran",
      "aktyor",
      "bilet",
      "zal"
    ],
    "category": "Kino və əyləncə"
  },
  {
    "id": "2719",
    "word": "soyuq kino",
    "forbidden": [
      "film",
      "ekran",
      "aktyor",
      "bilet",
      "zal"
    ],
    "category": "Kino və əyləncə"
  },
  {
    "id": "2720",
    "word": "ağır kino",
    "forbidden": [
      "film",
      "ekran",
      "aktyor",
      "bilet",
      "zal"
    ],
    "category": "Kino və əyləncə"
  },
  {
    "id": "2721",
    "word": "yüngül kino",
    "forbidden": [
      "film",
      "ekran",
      "aktyor",
      "bilet",
      "zal"
    ],
    "category": "Kino və əyləncə"
  },
  {
    "id": "2722",
    "word": "nəhəng kino",
    "forbidden": [
      "film",
      "ekran",
      "aktyor",
      "bilet",
      "zal"
    ],
    "category": "Kino və əyləncə"
  },
  {
    "id": "2723",
    "word": "mini kino",
    "forbidden": [
      "film",
      "ekran",
      "aktyor",
      "bilet",
      "zal"
    ],
    "category": "Kino və əyləncə"
  },
  {
    "id": "2724",
    "word": "məşhur kino",
    "forbidden": [
      "film",
      "ekran",
      "aktyor",
      "bilet",
      "zal"
    ],
    "category": "Kino və əyləncə"
  },
  {
    "id": "2725",
    "word": "nadir kino",
    "forbidden": [
      "film",
      "ekran",
      "aktyor",
      "bilet",
      "zal"
    ],
    "category": "Kino və əyləncə"
  },
  {
    "id": "2726",
    "word": "təbii kino",
    "forbidden": [
      "film",
      "ekran",
      "aktyor",
      "bilet",
      "zal"
    ],
    "category": "Kino və əyləncə"
  },
  {
    "id": "2727",
    "word": "süni kino",
    "forbidden": [
      "film",
      "ekran",
      "aktyor",
      "bilet",
      "zal"
    ],
    "category": "Kino və əyləncə"
  },
  {
    "id": "2728",
    "word": "şəffaf kino",
    "forbidden": [
      "film",
      "ekran",
      "aktyor",
      "bilet",
      "zal"
    ],
    "category": "Kino və əyləncə"
  },
  {
    "id": "2729",
    "word": "qızılı kino",
    "forbidden": [
      "film",
      "ekran",
      "aktyor",
      "bilet",
      "zal"
    ],
    "category": "Kino və əyləncə"
  },
  {
    "id": "2730",
    "word": "gümüşü kino",
    "forbidden": [
      "film",
      "ekran",
      "aktyor",
      "bilet",
      "zal"
    ],
    "category": "Kino və əyləncə"
  },
  {
    "id": "2731",
    "word": "köhnə aktyor",
    "forbidden": [
      "rol",
      "səhnə",
      "film",
      "rejissor",
      "ssenari"
    ],
    "category": "Kino və əyləncə"
  },
  {
    "id": "2732",
    "word": "yeni aktyor",
    "forbidden": [
      "rol",
      "səhnə",
      "film",
      "rejissor",
      "ssenari"
    ],
    "category": "Kino və əyləncə"
  },
  {
    "id": "2733",
    "word": "böyük aktyor",
    "forbidden": [
      "rol",
      "səhnə",
      "film",
      "rejissor",
      "ssenari"
    ],
    "category": "Kino və əyləncə"
  },
  {
    "id": "2734",
    "word": "kiçik aktyor",
    "forbidden": [
      "rol",
      "səhnə",
      "film",
      "rejissor",
      "ssenari"
    ],
    "category": "Kino və əyləncə"
  },
  {
    "id": "2735",
    "word": "rəngli aktyor",
    "forbidden": [
      "rol",
      "səhnə",
      "film",
      "rejissor",
      "ssenari"
    ],
    "category": "Kino və əyləncə"
  },
  {
    "id": "2736",
    "word": "səssiz aktyor",
    "forbidden": [
      "rol",
      "səhnə",
      "film",
      "rejissor",
      "ssenari"
    ],
    "category": "Kino və əyləncə"
  },
  {
    "id": "2737",
    "word": "sürətli aktyor",
    "forbidden": [
      "rol",
      "səhnə",
      "film",
      "rejissor",
      "ssenari"
    ],
    "category": "Kino və əyləncə"
  },
  {
    "id": "2738",
    "word": "yavaş aktyor",
    "forbidden": [
      "rol",
      "səhnə",
      "film",
      "rejissor",
      "ssenari"
    ],
    "category": "Kino və əyləncə"
  },
  {
    "id": "2739",
    "word": "ağıllı aktyor",
    "forbidden": [
      "rol",
      "səhnə",
      "film",
      "rejissor",
      "ssenari"
    ],
    "category": "Kino və əyləncə"
  },
  {
    "id": "2740",
    "word": "qəribə aktyor",
    "forbidden": [
      "rol",
      "səhnə",
      "film",
      "rejissor",
      "ssenari"
    ],
    "category": "Kino və əyləncə"
  },
  {
    "id": "2741",
    "word": "gizli aktyor",
    "forbidden": [
      "rol",
      "səhnə",
      "film",
      "rejissor",
      "ssenari"
    ],
    "category": "Kino və əyləncə"
  },
  {
    "id": "2742",
    "word": "parlaq aktyor",
    "forbidden": [
      "rol",
      "səhnə",
      "film",
      "rejissor",
      "ssenari"
    ],
    "category": "Kino və əyləncə"
  },
  {
    "id": "2743",
    "word": "qaranlıq aktyor",
    "forbidden": [
      "rol",
      "səhnə",
      "film",
      "rejissor",
      "ssenari"
    ],
    "category": "Kino və əyləncə"
  },
  {
    "id": "2744",
    "word": "bahalı aktyor",
    "forbidden": [
      "rol",
      "səhnə",
      "film",
      "rejissor",
      "ssenari"
    ],
    "category": "Kino və əyləncə"
  },
  {
    "id": "2745",
    "word": "ucuz aktyor",
    "forbidden": [
      "rol",
      "səhnə",
      "film",
      "rejissor",
      "ssenari"
    ],
    "category": "Kino və əyləncə"
  },
  {
    "id": "2746",
    "word": "yumşaq aktyor",
    "forbidden": [
      "rol",
      "səhnə",
      "film",
      "rejissor",
      "ssenari"
    ],
    "category": "Kino və əyləncə"
  },
  {
    "id": "2747",
    "word": "sərt aktyor",
    "forbidden": [
      "rol",
      "səhnə",
      "film",
      "rejissor",
      "ssenari"
    ],
    "category": "Kino və əyləncə"
  },
  {
    "id": "2748",
    "word": "isti aktyor",
    "forbidden": [
      "rol",
      "səhnə",
      "film",
      "rejissor",
      "ssenari"
    ],
    "category": "Kino və əyləncə"
  },
  {
    "id": "2749",
    "word": "soyuq aktyor",
    "forbidden": [
      "rol",
      "səhnə",
      "film",
      "rejissor",
      "ssenari"
    ],
    "category": "Kino və əyləncə"
  },
  {
    "id": "2750",
    "word": "ağır aktyor",
    "forbidden": [
      "rol",
      "səhnə",
      "film",
      "rejissor",
      "ssenari"
    ],
    "category": "Kino və əyləncə"
  },
  {
    "id": "2751",
    "word": "yüngül aktyor",
    "forbidden": [
      "rol",
      "səhnə",
      "film",
      "rejissor",
      "ssenari"
    ],
    "category": "Kino və əyləncə"
  },
  {
    "id": "2752",
    "word": "nəhəng aktyor",
    "forbidden": [
      "rol",
      "səhnə",
      "film",
      "rejissor",
      "ssenari"
    ],
    "category": "Kino və əyləncə"
  },
  {
    "id": "2753",
    "word": "mini aktyor",
    "forbidden": [
      "rol",
      "səhnə",
      "film",
      "rejissor",
      "ssenari"
    ],
    "category": "Kino və əyləncə"
  },
  {
    "id": "2754",
    "word": "məşhur aktyor",
    "forbidden": [
      "rol",
      "səhnə",
      "film",
      "rejissor",
      "ssenari"
    ],
    "category": "Kino və əyləncə"
  },
  {
    "id": "2755",
    "word": "nadir aktyor",
    "forbidden": [
      "rol",
      "səhnə",
      "film",
      "rejissor",
      "ssenari"
    ],
    "category": "Kino və əyləncə"
  },
  {
    "id": "2756",
    "word": "təbii aktyor",
    "forbidden": [
      "rol",
      "səhnə",
      "film",
      "rejissor",
      "ssenari"
    ],
    "category": "Kino və əyləncə"
  },
  {
    "id": "2757",
    "word": "süni aktyor",
    "forbidden": [
      "rol",
      "səhnə",
      "film",
      "rejissor",
      "ssenari"
    ],
    "category": "Kino və əyləncə"
  },
  {
    "id": "2758",
    "word": "şəffaf aktyor",
    "forbidden": [
      "rol",
      "səhnə",
      "film",
      "rejissor",
      "ssenari"
    ],
    "category": "Kino və əyləncə"
  },
  {
    "id": "2759",
    "word": "qızılı aktyor",
    "forbidden": [
      "rol",
      "səhnə",
      "film",
      "rejissor",
      "ssenari"
    ],
    "category": "Kino və əyləncə"
  },
  {
    "id": "2760",
    "word": "gümüşü aktyor",
    "forbidden": [
      "rol",
      "səhnə",
      "film",
      "rejissor",
      "ssenari"
    ],
    "category": "Kino və əyləncə"
  },
  {
    "id": "2761",
    "word": "köhnə musiqi",
    "forbidden": [
      "mahnı",
      "melodiya",
      "ritm",
      "alət",
      "dinləmək"
    ],
    "category": "Kino və əyləncə"
  },
  {
    "id": "2762",
    "word": "yeni musiqi",
    "forbidden": [
      "mahnı",
      "melodiya",
      "ritm",
      "alət",
      "dinləmək"
    ],
    "category": "Kino və əyləncə"
  },
  {
    "id": "2763",
    "word": "böyük musiqi",
    "forbidden": [
      "mahnı",
      "melodiya",
      "ritm",
      "alət",
      "dinləmək"
    ],
    "category": "Kino və əyləncə"
  },
  {
    "id": "2764",
    "word": "kiçik musiqi",
    "forbidden": [
      "mahnı",
      "melodiya",
      "ritm",
      "alət",
      "dinləmək"
    ],
    "category": "Kino və əyləncə"
  },
  {
    "id": "2765",
    "word": "rəngli musiqi",
    "forbidden": [
      "mahnı",
      "melodiya",
      "ritm",
      "alət",
      "dinləmək"
    ],
    "category": "Kino və əyləncə"
  },
  {
    "id": "2766",
    "word": "səssiz musiqi",
    "forbidden": [
      "mahnı",
      "melodiya",
      "ritm",
      "alət",
      "dinləmək"
    ],
    "category": "Kino və əyləncə"
  },
  {
    "id": "2767",
    "word": "sürətli musiqi",
    "forbidden": [
      "mahnı",
      "melodiya",
      "ritm",
      "alət",
      "dinləmək"
    ],
    "category": "Kino və əyləncə"
  },
  {
    "id": "2768",
    "word": "yavaş musiqi",
    "forbidden": [
      "mahnı",
      "melodiya",
      "ritm",
      "alət",
      "dinləmək"
    ],
    "category": "Kino və əyləncə"
  },
  {
    "id": "2769",
    "word": "ağıllı musiqi",
    "forbidden": [
      "mahnı",
      "melodiya",
      "ritm",
      "alət",
      "dinləmək"
    ],
    "category": "Kino və əyləncə"
  },
  {
    "id": "2770",
    "word": "qəribə musiqi",
    "forbidden": [
      "mahnı",
      "melodiya",
      "ritm",
      "alət",
      "dinləmək"
    ],
    "category": "Kino və əyləncə"
  },
  {
    "id": "2771",
    "word": "gizli musiqi",
    "forbidden": [
      "mahnı",
      "melodiya",
      "ritm",
      "alət",
      "dinləmək"
    ],
    "category": "Kino və əyləncə"
  },
  {
    "id": "2772",
    "word": "parlaq musiqi",
    "forbidden": [
      "mahnı",
      "melodiya",
      "ritm",
      "alət",
      "dinləmək"
    ],
    "category": "Kino və əyləncə"
  },
  {
    "id": "2773",
    "word": "qaranlıq musiqi",
    "forbidden": [
      "mahnı",
      "melodiya",
      "ritm",
      "alət",
      "dinləmək"
    ],
    "category": "Kino və əyləncə"
  },
  {
    "id": "2774",
    "word": "bahalı musiqi",
    "forbidden": [
      "mahnı",
      "melodiya",
      "ritm",
      "alət",
      "dinləmək"
    ],
    "category": "Kino və əyləncə"
  },
  {
    "id": "2775",
    "word": "ucuz musiqi",
    "forbidden": [
      "mahnı",
      "melodiya",
      "ritm",
      "alət",
      "dinləmək"
    ],
    "category": "Kino və əyləncə"
  },
  {
    "id": "2776",
    "word": "yumşaq musiqi",
    "forbidden": [
      "mahnı",
      "melodiya",
      "ritm",
      "alət",
      "dinləmək"
    ],
    "category": "Kino və əyləncə"
  },
  {
    "id": "2777",
    "word": "sərt musiqi",
    "forbidden": [
      "mahnı",
      "melodiya",
      "ritm",
      "alət",
      "dinləmək"
    ],
    "category": "Kino və əyləncə"
  },
  {
    "id": "2778",
    "word": "isti musiqi",
    "forbidden": [
      "mahnı",
      "melodiya",
      "ritm",
      "alət",
      "dinləmək"
    ],
    "category": "Kino və əyləncə"
  },
  {
    "id": "2779",
    "word": "soyuq musiqi",
    "forbidden": [
      "mahnı",
      "melodiya",
      "ritm",
      "alət",
      "dinləmək"
    ],
    "category": "Kino və əyləncə"
  },
  {
    "id": "2780",
    "word": "ağır musiqi",
    "forbidden": [
      "mahnı",
      "melodiya",
      "ritm",
      "alət",
      "dinləmək"
    ],
    "category": "Kino və əyləncə"
  },
  {
    "id": "2781",
    "word": "yüngül musiqi",
    "forbidden": [
      "mahnı",
      "melodiya",
      "ritm",
      "alət",
      "dinləmək"
    ],
    "category": "Kino və əyləncə"
  },
  {
    "id": "2782",
    "word": "nəhəng musiqi",
    "forbidden": [
      "mahnı",
      "melodiya",
      "ritm",
      "alət",
      "dinləmək"
    ],
    "category": "Kino və əyləncə"
  },
  {
    "id": "2783",
    "word": "mini musiqi",
    "forbidden": [
      "mahnı",
      "melodiya",
      "ritm",
      "alət",
      "dinləmək"
    ],
    "category": "Kino və əyləncə"
  },
  {
    "id": "2784",
    "word": "məşhur musiqi",
    "forbidden": [
      "mahnı",
      "melodiya",
      "ritm",
      "alət",
      "dinləmək"
    ],
    "category": "Kino və əyləncə"
  },
  {
    "id": "2785",
    "word": "nadir musiqi",
    "forbidden": [
      "mahnı",
      "melodiya",
      "ritm",
      "alət",
      "dinləmək"
    ],
    "category": "Kino və əyləncə"
  },
  {
    "id": "2786",
    "word": "təbii musiqi",
    "forbidden": [
      "mahnı",
      "melodiya",
      "ritm",
      "alət",
      "dinləmək"
    ],
    "category": "Kino və əyləncə"
  },
  {
    "id": "2787",
    "word": "süni musiqi",
    "forbidden": [
      "mahnı",
      "melodiya",
      "ritm",
      "alət",
      "dinləmək"
    ],
    "category": "Kino və əyləncə"
  },
  {
    "id": "2788",
    "word": "şəffaf musiqi",
    "forbidden": [
      "mahnı",
      "melodiya",
      "ritm",
      "alət",
      "dinləmək"
    ],
    "category": "Kino və əyləncə"
  },
  {
    "id": "2789",
    "word": "qızılı musiqi",
    "forbidden": [
      "mahnı",
      "melodiya",
      "ritm",
      "alət",
      "dinləmək"
    ],
    "category": "Kino və əyləncə"
  },
  {
    "id": "2790",
    "word": "gümüşü musiqi",
    "forbidden": [
      "mahnı",
      "melodiya",
      "ritm",
      "alət",
      "dinləmək"
    ],
    "category": "Kino və əyləncə"
  },
  {
    "id": "2791",
    "word": "köhnə gitara",
    "forbidden": [
      "sim",
      "mizrab",
      "musiqi",
      "akord",
      "çalmaq"
    ],
    "category": "Kino və əyləncə"
  },
  {
    "id": "2792",
    "word": "yeni gitara",
    "forbidden": [
      "sim",
      "mizrab",
      "musiqi",
      "akord",
      "çalmaq"
    ],
    "category": "Kino və əyləncə"
  },
  {
    "id": "2793",
    "word": "böyük gitara",
    "forbidden": [
      "sim",
      "mizrab",
      "musiqi",
      "akord",
      "çalmaq"
    ],
    "category": "Kino və əyləncə"
  },
  {
    "id": "2794",
    "word": "kiçik gitara",
    "forbidden": [
      "sim",
      "mizrab",
      "musiqi",
      "akord",
      "çalmaq"
    ],
    "category": "Kino və əyləncə"
  },
  {
    "id": "2795",
    "word": "rəngli gitara",
    "forbidden": [
      "sim",
      "mizrab",
      "musiqi",
      "akord",
      "çalmaq"
    ],
    "category": "Kino və əyləncə"
  },
  {
    "id": "2796",
    "word": "səssiz gitara",
    "forbidden": [
      "sim",
      "mizrab",
      "musiqi",
      "akord",
      "çalmaq"
    ],
    "category": "Kino və əyləncə"
  },
  {
    "id": "2797",
    "word": "sürətli gitara",
    "forbidden": [
      "sim",
      "mizrab",
      "musiqi",
      "akord",
      "çalmaq"
    ],
    "category": "Kino və əyləncə"
  },
  {
    "id": "2798",
    "word": "yavaş gitara",
    "forbidden": [
      "sim",
      "mizrab",
      "musiqi",
      "akord",
      "çalmaq"
    ],
    "category": "Kino və əyləncə"
  },
  {
    "id": "2799",
    "word": "ağıllı gitara",
    "forbidden": [
      "sim",
      "mizrab",
      "musiqi",
      "akord",
      "çalmaq"
    ],
    "category": "Kino və əyləncə"
  },
  {
    "id": "2800",
    "word": "qəribə gitara",
    "forbidden": [
      "sim",
      "mizrab",
      "musiqi",
      "akord",
      "çalmaq"
    ],
    "category": "Kino və əyləncə"
  },
  {
    "id": "2801",
    "word": "gizli gitara",
    "forbidden": [
      "sim",
      "mizrab",
      "musiqi",
      "akord",
      "çalmaq"
    ],
    "category": "Kino və əyləncə"
  },
  {
    "id": "2802",
    "word": "parlaq gitara",
    "forbidden": [
      "sim",
      "mizrab",
      "musiqi",
      "akord",
      "çalmaq"
    ],
    "category": "Kino və əyləncə"
  },
  {
    "id": "2803",
    "word": "qaranlıq gitara",
    "forbidden": [
      "sim",
      "mizrab",
      "musiqi",
      "akord",
      "çalmaq"
    ],
    "category": "Kino və əyləncə"
  },
  {
    "id": "2804",
    "word": "bahalı gitara",
    "forbidden": [
      "sim",
      "mizrab",
      "musiqi",
      "akord",
      "çalmaq"
    ],
    "category": "Kino və əyləncə"
  },
  {
    "id": "2805",
    "word": "ucuz gitara",
    "forbidden": [
      "sim",
      "mizrab",
      "musiqi",
      "akord",
      "çalmaq"
    ],
    "category": "Kino və əyləncə"
  },
  {
    "id": "2806",
    "word": "yumşaq gitara",
    "forbidden": [
      "sim",
      "mizrab",
      "musiqi",
      "akord",
      "çalmaq"
    ],
    "category": "Kino və əyləncə"
  },
  {
    "id": "2807",
    "word": "sərt gitara",
    "forbidden": [
      "sim",
      "mizrab",
      "musiqi",
      "akord",
      "çalmaq"
    ],
    "category": "Kino və əyləncə"
  },
  {
    "id": "2808",
    "word": "isti gitara",
    "forbidden": [
      "sim",
      "mizrab",
      "musiqi",
      "akord",
      "çalmaq"
    ],
    "category": "Kino və əyləncə"
  },
  {
    "id": "2809",
    "word": "soyuq gitara",
    "forbidden": [
      "sim",
      "mizrab",
      "musiqi",
      "akord",
      "çalmaq"
    ],
    "category": "Kino və əyləncə"
  },
  {
    "id": "2810",
    "word": "ağır gitara",
    "forbidden": [
      "sim",
      "mizrab",
      "musiqi",
      "akord",
      "çalmaq"
    ],
    "category": "Kino və əyləncə"
  },
  {
    "id": "2811",
    "word": "yüngül gitara",
    "forbidden": [
      "sim",
      "mizrab",
      "musiqi",
      "akord",
      "çalmaq"
    ],
    "category": "Kino və əyləncə"
  },
  {
    "id": "2812",
    "word": "nəhəng gitara",
    "forbidden": [
      "sim",
      "mizrab",
      "musiqi",
      "akord",
      "çalmaq"
    ],
    "category": "Kino və əyləncə"
  },
  {
    "id": "2813",
    "word": "mini gitara",
    "forbidden": [
      "sim",
      "mizrab",
      "musiqi",
      "akord",
      "çalmaq"
    ],
    "category": "Kino və əyləncə"
  },
  {
    "id": "2814",
    "word": "məşhur gitara",
    "forbidden": [
      "sim",
      "mizrab",
      "musiqi",
      "akord",
      "çalmaq"
    ],
    "category": "Kino və əyləncə"
  },
  {
    "id": "2815",
    "word": "nadir gitara",
    "forbidden": [
      "sim",
      "mizrab",
      "musiqi",
      "akord",
      "çalmaq"
    ],
    "category": "Kino və əyləncə"
  },
  {
    "id": "2816",
    "word": "təbii gitara",
    "forbidden": [
      "sim",
      "mizrab",
      "musiqi",
      "akord",
      "çalmaq"
    ],
    "category": "Kino və əyləncə"
  },
  {
    "id": "2817",
    "word": "süni gitara",
    "forbidden": [
      "sim",
      "mizrab",
      "musiqi",
      "akord",
      "çalmaq"
    ],
    "category": "Kino və əyləncə"
  },
  {
    "id": "2818",
    "word": "şəffaf gitara",
    "forbidden": [
      "sim",
      "mizrab",
      "musiqi",
      "akord",
      "çalmaq"
    ],
    "category": "Kino və əyləncə"
  },
  {
    "id": "2819",
    "word": "qızılı gitara",
    "forbidden": [
      "sim",
      "mizrab",
      "musiqi",
      "akord",
      "çalmaq"
    ],
    "category": "Kino və əyləncə"
  },
  {
    "id": "2820",
    "word": "gümüşü gitara",
    "forbidden": [
      "sim",
      "mizrab",
      "musiqi",
      "akord",
      "çalmaq"
    ],
    "category": "Kino və əyləncə"
  },
  {
    "id": "2821",
    "word": "köhnə rəqs",
    "forbidden": [
      "hərəkət",
      "musiqi",
      "ritm",
      "səhnə",
      "cütlük"
    ],
    "category": "Kino və əyləncə"
  },
  {
    "id": "2822",
    "word": "yeni rəqs",
    "forbidden": [
      "hərəkət",
      "musiqi",
      "ritm",
      "səhnə",
      "cütlük"
    ],
    "category": "Kino və əyləncə"
  },
  {
    "id": "2823",
    "word": "böyük rəqs",
    "forbidden": [
      "hərəkət",
      "musiqi",
      "ritm",
      "səhnə",
      "cütlük"
    ],
    "category": "Kino və əyləncə"
  },
  {
    "id": "2824",
    "word": "kiçik rəqs",
    "forbidden": [
      "hərəkət",
      "musiqi",
      "ritm",
      "səhnə",
      "cütlük"
    ],
    "category": "Kino və əyləncə"
  },
  {
    "id": "2825",
    "word": "rəngli rəqs",
    "forbidden": [
      "hərəkət",
      "musiqi",
      "ritm",
      "səhnə",
      "cütlük"
    ],
    "category": "Kino və əyləncə"
  },
  {
    "id": "2826",
    "word": "səssiz rəqs",
    "forbidden": [
      "hərəkət",
      "musiqi",
      "ritm",
      "səhnə",
      "cütlük"
    ],
    "category": "Kino və əyləncə"
  },
  {
    "id": "2827",
    "word": "sürətli rəqs",
    "forbidden": [
      "hərəkət",
      "musiqi",
      "ritm",
      "səhnə",
      "cütlük"
    ],
    "category": "Kino və əyləncə"
  },
  {
    "id": "2828",
    "word": "yavaş rəqs",
    "forbidden": [
      "hərəkət",
      "musiqi",
      "ritm",
      "səhnə",
      "cütlük"
    ],
    "category": "Kino və əyləncə"
  },
  {
    "id": "2829",
    "word": "ağıllı rəqs",
    "forbidden": [
      "hərəkət",
      "musiqi",
      "ritm",
      "səhnə",
      "cütlük"
    ],
    "category": "Kino və əyləncə"
  },
  {
    "id": "2830",
    "word": "qəribə rəqs",
    "forbidden": [
      "hərəkət",
      "musiqi",
      "ritm",
      "səhnə",
      "cütlük"
    ],
    "category": "Kino və əyləncə"
  },
  {
    "id": "2831",
    "word": "gizli rəqs",
    "forbidden": [
      "hərəkət",
      "musiqi",
      "ritm",
      "səhnə",
      "cütlük"
    ],
    "category": "Kino və əyləncə"
  },
  {
    "id": "2832",
    "word": "parlaq rəqs",
    "forbidden": [
      "hərəkət",
      "musiqi",
      "ritm",
      "səhnə",
      "cütlük"
    ],
    "category": "Kino və əyləncə"
  },
  {
    "id": "2833",
    "word": "qaranlıq rəqs",
    "forbidden": [
      "hərəkət",
      "musiqi",
      "ritm",
      "səhnə",
      "cütlük"
    ],
    "category": "Kino və əyləncə"
  },
  {
    "id": "2834",
    "word": "bahalı rəqs",
    "forbidden": [
      "hərəkət",
      "musiqi",
      "ritm",
      "səhnə",
      "cütlük"
    ],
    "category": "Kino və əyləncə"
  },
  {
    "id": "2835",
    "word": "ucuz rəqs",
    "forbidden": [
      "hərəkət",
      "musiqi",
      "ritm",
      "səhnə",
      "cütlük"
    ],
    "category": "Kino və əyləncə"
  },
  {
    "id": "2836",
    "word": "yumşaq rəqs",
    "forbidden": [
      "hərəkət",
      "musiqi",
      "ritm",
      "səhnə",
      "cütlük"
    ],
    "category": "Kino və əyləncə"
  },
  {
    "id": "2837",
    "word": "sərt rəqs",
    "forbidden": [
      "hərəkət",
      "musiqi",
      "ritm",
      "səhnə",
      "cütlük"
    ],
    "category": "Kino və əyləncə"
  },
  {
    "id": "2838",
    "word": "isti rəqs",
    "forbidden": [
      "hərəkət",
      "musiqi",
      "ritm",
      "səhnə",
      "cütlük"
    ],
    "category": "Kino və əyləncə"
  },
  {
    "id": "2839",
    "word": "soyuq rəqs",
    "forbidden": [
      "hərəkət",
      "musiqi",
      "ritm",
      "səhnə",
      "cütlük"
    ],
    "category": "Kino və əyləncə"
  },
  {
    "id": "2840",
    "word": "ağır rəqs",
    "forbidden": [
      "hərəkət",
      "musiqi",
      "ritm",
      "səhnə",
      "cütlük"
    ],
    "category": "Kino və əyləncə"
  },
  {
    "id": "2841",
    "word": "yüngül rəqs",
    "forbidden": [
      "hərəkət",
      "musiqi",
      "ritm",
      "səhnə",
      "cütlük"
    ],
    "category": "Kino və əyləncə"
  },
  {
    "id": "2842",
    "word": "nəhəng rəqs",
    "forbidden": [
      "hərəkət",
      "musiqi",
      "ritm",
      "səhnə",
      "cütlük"
    ],
    "category": "Kino və əyləncə"
  },
  {
    "id": "2843",
    "word": "mini rəqs",
    "forbidden": [
      "hərəkət",
      "musiqi",
      "ritm",
      "səhnə",
      "cütlük"
    ],
    "category": "Kino və əyləncə"
  },
  {
    "id": "2844",
    "word": "məşhur rəqs",
    "forbidden": [
      "hərəkət",
      "musiqi",
      "ritm",
      "səhnə",
      "cütlük"
    ],
    "category": "Kino və əyləncə"
  },
  {
    "id": "2845",
    "word": "nadir rəqs",
    "forbidden": [
      "hərəkət",
      "musiqi",
      "ritm",
      "səhnə",
      "cütlük"
    ],
    "category": "Kino və əyləncə"
  },
  {
    "id": "2846",
    "word": "təbii rəqs",
    "forbidden": [
      "hərəkət",
      "musiqi",
      "ritm",
      "səhnə",
      "cütlük"
    ],
    "category": "Kino və əyləncə"
  },
  {
    "id": "2847",
    "word": "süni rəqs",
    "forbidden": [
      "hərəkət",
      "musiqi",
      "ritm",
      "səhnə",
      "cütlük"
    ],
    "category": "Kino və əyləncə"
  },
  {
    "id": "2848",
    "word": "şəffaf rəqs",
    "forbidden": [
      "hərəkət",
      "musiqi",
      "ritm",
      "səhnə",
      "cütlük"
    ],
    "category": "Kino və əyləncə"
  },
  {
    "id": "2849",
    "word": "qızılı rəqs",
    "forbidden": [
      "hərəkət",
      "musiqi",
      "ritm",
      "səhnə",
      "cütlük"
    ],
    "category": "Kino və əyləncə"
  },
  {
    "id": "2850",
    "word": "gümüşü rəqs",
    "forbidden": [
      "hərəkət",
      "musiqi",
      "ritm",
      "səhnə",
      "cütlük"
    ],
    "category": "Kino və əyləncə"
  },
  {
    "id": "2851",
    "word": "köhnə teatr",
    "forbidden": [
      "səhnə",
      "aktyor",
      "pərdə",
      "tamaşa",
      "rejissor"
    ],
    "category": "Kino və əyləncə"
  },
  {
    "id": "2852",
    "word": "yeni teatr",
    "forbidden": [
      "səhnə",
      "aktyor",
      "pərdə",
      "tamaşa",
      "rejissor"
    ],
    "category": "Kino və əyləncə"
  },
  {
    "id": "2853",
    "word": "böyük teatr",
    "forbidden": [
      "səhnə",
      "aktyor",
      "pərdə",
      "tamaşa",
      "rejissor"
    ],
    "category": "Kino və əyləncə"
  },
  {
    "id": "2854",
    "word": "kiçik teatr",
    "forbidden": [
      "səhnə",
      "aktyor",
      "pərdə",
      "tamaşa",
      "rejissor"
    ],
    "category": "Kino və əyləncə"
  },
  {
    "id": "2855",
    "word": "rəngli teatr",
    "forbidden": [
      "səhnə",
      "aktyor",
      "pərdə",
      "tamaşa",
      "rejissor"
    ],
    "category": "Kino və əyləncə"
  },
  {
    "id": "2856",
    "word": "səssiz teatr",
    "forbidden": [
      "səhnə",
      "aktyor",
      "pərdə",
      "tamaşa",
      "rejissor"
    ],
    "category": "Kino və əyləncə"
  },
  {
    "id": "2857",
    "word": "sürətli teatr",
    "forbidden": [
      "səhnə",
      "aktyor",
      "pərdə",
      "tamaşa",
      "rejissor"
    ],
    "category": "Kino və əyləncə"
  },
  {
    "id": "2858",
    "word": "yavaş teatr",
    "forbidden": [
      "səhnə",
      "aktyor",
      "pərdə",
      "tamaşa",
      "rejissor"
    ],
    "category": "Kino və əyləncə"
  },
  {
    "id": "2859",
    "word": "ağıllı teatr",
    "forbidden": [
      "səhnə",
      "aktyor",
      "pərdə",
      "tamaşa",
      "rejissor"
    ],
    "category": "Kino və əyləncə"
  },
  {
    "id": "2860",
    "word": "qəribə teatr",
    "forbidden": [
      "səhnə",
      "aktyor",
      "pərdə",
      "tamaşa",
      "rejissor"
    ],
    "category": "Kino və əyləncə"
  },
  {
    "id": "2861",
    "word": "gizli teatr",
    "forbidden": [
      "səhnə",
      "aktyor",
      "pərdə",
      "tamaşa",
      "rejissor"
    ],
    "category": "Kino və əyləncə"
  },
  {
    "id": "2862",
    "word": "parlaq teatr",
    "forbidden": [
      "səhnə",
      "aktyor",
      "pərdə",
      "tamaşa",
      "rejissor"
    ],
    "category": "Kino və əyləncə"
  },
  {
    "id": "2863",
    "word": "qaranlıq teatr",
    "forbidden": [
      "səhnə",
      "aktyor",
      "pərdə",
      "tamaşa",
      "rejissor"
    ],
    "category": "Kino və əyləncə"
  },
  {
    "id": "2864",
    "word": "bahalı teatr",
    "forbidden": [
      "səhnə",
      "aktyor",
      "pərdə",
      "tamaşa",
      "rejissor"
    ],
    "category": "Kino və əyləncə"
  },
  {
    "id": "2865",
    "word": "ucuz teatr",
    "forbidden": [
      "səhnə",
      "aktyor",
      "pərdə",
      "tamaşa",
      "rejissor"
    ],
    "category": "Kino və əyləncə"
  },
  {
    "id": "2866",
    "word": "yumşaq teatr",
    "forbidden": [
      "səhnə",
      "aktyor",
      "pərdə",
      "tamaşa",
      "rejissor"
    ],
    "category": "Kino və əyləncə"
  },
  {
    "id": "2867",
    "word": "sərt teatr",
    "forbidden": [
      "səhnə",
      "aktyor",
      "pərdə",
      "tamaşa",
      "rejissor"
    ],
    "category": "Kino və əyləncə"
  },
  {
    "id": "2868",
    "word": "isti teatr",
    "forbidden": [
      "səhnə",
      "aktyor",
      "pərdə",
      "tamaşa",
      "rejissor"
    ],
    "category": "Kino və əyləncə"
  },
  {
    "id": "2869",
    "word": "soyuq teatr",
    "forbidden": [
      "səhnə",
      "aktyor",
      "pərdə",
      "tamaşa",
      "rejissor"
    ],
    "category": "Kino və əyləncə"
  },
  {
    "id": "2870",
    "word": "ağır teatr",
    "forbidden": [
      "səhnə",
      "aktyor",
      "pərdə",
      "tamaşa",
      "rejissor"
    ],
    "category": "Kino və əyləncə"
  },
  {
    "id": "2871",
    "word": "yüngül teatr",
    "forbidden": [
      "səhnə",
      "aktyor",
      "pərdə",
      "tamaşa",
      "rejissor"
    ],
    "category": "Kino və əyləncə"
  },
  {
    "id": "2872",
    "word": "nəhəng teatr",
    "forbidden": [
      "səhnə",
      "aktyor",
      "pərdə",
      "tamaşa",
      "rejissor"
    ],
    "category": "Kino və əyləncə"
  },
  {
    "id": "2873",
    "word": "mini teatr",
    "forbidden": [
      "səhnə",
      "aktyor",
      "pərdə",
      "tamaşa",
      "rejissor"
    ],
    "category": "Kino və əyləncə"
  },
  {
    "id": "2874",
    "word": "məşhur teatr",
    "forbidden": [
      "səhnə",
      "aktyor",
      "pərdə",
      "tamaşa",
      "rejissor"
    ],
    "category": "Kino və əyləncə"
  },
  {
    "id": "2875",
    "word": "nadir teatr",
    "forbidden": [
      "səhnə",
      "aktyor",
      "pərdə",
      "tamaşa",
      "rejissor"
    ],
    "category": "Kino və əyləncə"
  },
  {
    "id": "2876",
    "word": "təbii teatr",
    "forbidden": [
      "səhnə",
      "aktyor",
      "pərdə",
      "tamaşa",
      "rejissor"
    ],
    "category": "Kino və əyləncə"
  },
  {
    "id": "2877",
    "word": "süni teatr",
    "forbidden": [
      "səhnə",
      "aktyor",
      "pərdə",
      "tamaşa",
      "rejissor"
    ],
    "category": "Kino və əyləncə"
  },
  {
    "id": "2878",
    "word": "şəffaf teatr",
    "forbidden": [
      "səhnə",
      "aktyor",
      "pərdə",
      "tamaşa",
      "rejissor"
    ],
    "category": "Kino və əyləncə"
  },
  {
    "id": "2879",
    "word": "qızılı teatr",
    "forbidden": [
      "səhnə",
      "aktyor",
      "pərdə",
      "tamaşa",
      "rejissor"
    ],
    "category": "Kino və əyləncə"
  },
  {
    "id": "2880",
    "word": "gümüşü teatr",
    "forbidden": [
      "səhnə",
      "aktyor",
      "pərdə",
      "tamaşa",
      "rejissor"
    ],
    "category": "Kino və əyləncə"
  },
  {
    "id": "2881",
    "word": "köhnə komediya",
    "forbidden": [
      "gülmək",
      "zarafat",
      "yumor",
      "film",
      "əyləncə"
    ],
    "category": "Kino və əyləncə"
  },
  {
    "id": "2882",
    "word": "yeni komediya",
    "forbidden": [
      "gülmək",
      "zarafat",
      "yumor",
      "film",
      "əyləncə"
    ],
    "category": "Kino və əyləncə"
  },
  {
    "id": "2883",
    "word": "böyük komediya",
    "forbidden": [
      "gülmək",
      "zarafat",
      "yumor",
      "film",
      "əyləncə"
    ],
    "category": "Kino və əyləncə"
  },
  {
    "id": "2884",
    "word": "kiçik komediya",
    "forbidden": [
      "gülmək",
      "zarafat",
      "yumor",
      "film",
      "əyləncə"
    ],
    "category": "Kino və əyləncə"
  },
  {
    "id": "2885",
    "word": "rəngli komediya",
    "forbidden": [
      "gülmək",
      "zarafat",
      "yumor",
      "film",
      "əyləncə"
    ],
    "category": "Kino və əyləncə"
  },
  {
    "id": "2886",
    "word": "səssiz komediya",
    "forbidden": [
      "gülmək",
      "zarafat",
      "yumor",
      "film",
      "əyləncə"
    ],
    "category": "Kino və əyləncə"
  },
  {
    "id": "2887",
    "word": "sürətli komediya",
    "forbidden": [
      "gülmək",
      "zarafat",
      "yumor",
      "film",
      "əyləncə"
    ],
    "category": "Kino və əyləncə"
  },
  {
    "id": "2888",
    "word": "yavaş komediya",
    "forbidden": [
      "gülmək",
      "zarafat",
      "yumor",
      "film",
      "əyləncə"
    ],
    "category": "Kino və əyləncə"
  },
  {
    "id": "2889",
    "word": "ağıllı komediya",
    "forbidden": [
      "gülmək",
      "zarafat",
      "yumor",
      "film",
      "əyləncə"
    ],
    "category": "Kino və əyləncə"
  },
  {
    "id": "2890",
    "word": "qəribə komediya",
    "forbidden": [
      "gülmək",
      "zarafat",
      "yumor",
      "film",
      "əyləncə"
    ],
    "category": "Kino və əyləncə"
  },
  {
    "id": "2891",
    "word": "gizli komediya",
    "forbidden": [
      "gülmək",
      "zarafat",
      "yumor",
      "film",
      "əyləncə"
    ],
    "category": "Kino və əyləncə"
  },
  {
    "id": "2892",
    "word": "parlaq komediya",
    "forbidden": [
      "gülmək",
      "zarafat",
      "yumor",
      "film",
      "əyləncə"
    ],
    "category": "Kino və əyləncə"
  },
  {
    "id": "2893",
    "word": "qaranlıq komediya",
    "forbidden": [
      "gülmək",
      "zarafat",
      "yumor",
      "film",
      "əyləncə"
    ],
    "category": "Kino və əyləncə"
  },
  {
    "id": "2894",
    "word": "bahalı komediya",
    "forbidden": [
      "gülmək",
      "zarafat",
      "yumor",
      "film",
      "əyləncə"
    ],
    "category": "Kino və əyləncə"
  },
  {
    "id": "2895",
    "word": "ucuz komediya",
    "forbidden": [
      "gülmək",
      "zarafat",
      "yumor",
      "film",
      "əyləncə"
    ],
    "category": "Kino və əyləncə"
  },
  {
    "id": "2896",
    "word": "yumşaq komediya",
    "forbidden": [
      "gülmək",
      "zarafat",
      "yumor",
      "film",
      "əyləncə"
    ],
    "category": "Kino və əyləncə"
  },
  {
    "id": "2897",
    "word": "sərt komediya",
    "forbidden": [
      "gülmək",
      "zarafat",
      "yumor",
      "film",
      "əyləncə"
    ],
    "category": "Kino və əyləncə"
  },
  {
    "id": "2898",
    "word": "isti komediya",
    "forbidden": [
      "gülmək",
      "zarafat",
      "yumor",
      "film",
      "əyləncə"
    ],
    "category": "Kino və əyləncə"
  },
  {
    "id": "2899",
    "word": "soyuq komediya",
    "forbidden": [
      "gülmək",
      "zarafat",
      "yumor",
      "film",
      "əyləncə"
    ],
    "category": "Kino və əyləncə"
  },
  {
    "id": "2900",
    "word": "ağır komediya",
    "forbidden": [
      "gülmək",
      "zarafat",
      "yumor",
      "film",
      "əyləncə"
    ],
    "category": "Kino və əyləncə"
  },
  {
    "id": "2901",
    "word": "yüngül komediya",
    "forbidden": [
      "gülmək",
      "zarafat",
      "yumor",
      "film",
      "əyləncə"
    ],
    "category": "Kino və əyləncə"
  },
  {
    "id": "2902",
    "word": "nəhəng komediya",
    "forbidden": [
      "gülmək",
      "zarafat",
      "yumor",
      "film",
      "əyləncə"
    ],
    "category": "Kino və əyləncə"
  },
  {
    "id": "2903",
    "word": "mini komediya",
    "forbidden": [
      "gülmək",
      "zarafat",
      "yumor",
      "film",
      "əyləncə"
    ],
    "category": "Kino və əyləncə"
  },
  {
    "id": "2904",
    "word": "məşhur komediya",
    "forbidden": [
      "gülmək",
      "zarafat",
      "yumor",
      "film",
      "əyləncə"
    ],
    "category": "Kino və əyləncə"
  },
  {
    "id": "2905",
    "word": "nadir komediya",
    "forbidden": [
      "gülmək",
      "zarafat",
      "yumor",
      "film",
      "əyləncə"
    ],
    "category": "Kino və əyləncə"
  },
  {
    "id": "2906",
    "word": "təbii komediya",
    "forbidden": [
      "gülmək",
      "zarafat",
      "yumor",
      "film",
      "əyləncə"
    ],
    "category": "Kino və əyləncə"
  },
  {
    "id": "2907",
    "word": "süni komediya",
    "forbidden": [
      "gülmək",
      "zarafat",
      "yumor",
      "film",
      "əyləncə"
    ],
    "category": "Kino və əyləncə"
  },
  {
    "id": "2908",
    "word": "şəffaf komediya",
    "forbidden": [
      "gülmək",
      "zarafat",
      "yumor",
      "film",
      "əyləncə"
    ],
    "category": "Kino və əyləncə"
  },
  {
    "id": "2909",
    "word": "qızılı komediya",
    "forbidden": [
      "gülmək",
      "zarafat",
      "yumor",
      "film",
      "əyləncə"
    ],
    "category": "Kino və əyləncə"
  },
  {
    "id": "2910",
    "word": "gümüşü komediya",
    "forbidden": [
      "gülmək",
      "zarafat",
      "yumor",
      "film",
      "əyləncə"
    ],
    "category": "Kino və əyləncə"
  },
  {
    "id": "2911",
    "word": "köhnə serial",
    "forbidden": [
      "epizod",
      "mövsüm",
      "aktyor",
      "televizor",
      "süjet"
    ],
    "category": "Kino və əyləncə"
  },
  {
    "id": "2912",
    "word": "yeni serial",
    "forbidden": [
      "epizod",
      "mövsüm",
      "aktyor",
      "televizor",
      "süjet"
    ],
    "category": "Kino və əyləncə"
  },
  {
    "id": "2913",
    "word": "böyük serial",
    "forbidden": [
      "epizod",
      "mövsüm",
      "aktyor",
      "televizor",
      "süjet"
    ],
    "category": "Kino və əyləncə"
  },
  {
    "id": "2914",
    "word": "kiçik serial",
    "forbidden": [
      "epizod",
      "mövsüm",
      "aktyor",
      "televizor",
      "süjet"
    ],
    "category": "Kino və əyləncə"
  },
  {
    "id": "2915",
    "word": "rəngli serial",
    "forbidden": [
      "epizod",
      "mövsüm",
      "aktyor",
      "televizor",
      "süjet"
    ],
    "category": "Kino və əyləncə"
  },
  {
    "id": "2916",
    "word": "səssiz serial",
    "forbidden": [
      "epizod",
      "mövsüm",
      "aktyor",
      "televizor",
      "süjet"
    ],
    "category": "Kino və əyləncə"
  },
  {
    "id": "2917",
    "word": "sürətli serial",
    "forbidden": [
      "epizod",
      "mövsüm",
      "aktyor",
      "televizor",
      "süjet"
    ],
    "category": "Kino və əyləncə"
  },
  {
    "id": "2918",
    "word": "yavaş serial",
    "forbidden": [
      "epizod",
      "mövsüm",
      "aktyor",
      "televizor",
      "süjet"
    ],
    "category": "Kino və əyləncə"
  },
  {
    "id": "2919",
    "word": "ağıllı serial",
    "forbidden": [
      "epizod",
      "mövsüm",
      "aktyor",
      "televizor",
      "süjet"
    ],
    "category": "Kino və əyləncə"
  },
  {
    "id": "2920",
    "word": "qəribə serial",
    "forbidden": [
      "epizod",
      "mövsüm",
      "aktyor",
      "televizor",
      "süjet"
    ],
    "category": "Kino və əyləncə"
  },
  {
    "id": "2921",
    "word": "gizli serial",
    "forbidden": [
      "epizod",
      "mövsüm",
      "aktyor",
      "televizor",
      "süjet"
    ],
    "category": "Kino və əyləncə"
  },
  {
    "id": "2922",
    "word": "parlaq serial",
    "forbidden": [
      "epizod",
      "mövsüm",
      "aktyor",
      "televizor",
      "süjet"
    ],
    "category": "Kino və əyləncə"
  },
  {
    "id": "2923",
    "word": "qaranlıq serial",
    "forbidden": [
      "epizod",
      "mövsüm",
      "aktyor",
      "televizor",
      "süjet"
    ],
    "category": "Kino və əyləncə"
  },
  {
    "id": "2924",
    "word": "bahalı serial",
    "forbidden": [
      "epizod",
      "mövsüm",
      "aktyor",
      "televizor",
      "süjet"
    ],
    "category": "Kino və əyləncə"
  },
  {
    "id": "2925",
    "word": "ucuz serial",
    "forbidden": [
      "epizod",
      "mövsüm",
      "aktyor",
      "televizor",
      "süjet"
    ],
    "category": "Kino və əyləncə"
  },
  {
    "id": "2926",
    "word": "yumşaq serial",
    "forbidden": [
      "epizod",
      "mövsüm",
      "aktyor",
      "televizor",
      "süjet"
    ],
    "category": "Kino və əyləncə"
  },
  {
    "id": "2927",
    "word": "sərt serial",
    "forbidden": [
      "epizod",
      "mövsüm",
      "aktyor",
      "televizor",
      "süjet"
    ],
    "category": "Kino və əyləncə"
  },
  {
    "id": "2928",
    "word": "isti serial",
    "forbidden": [
      "epizod",
      "mövsüm",
      "aktyor",
      "televizor",
      "süjet"
    ],
    "category": "Kino və əyləncə"
  },
  {
    "id": "2929",
    "word": "soyuq serial",
    "forbidden": [
      "epizod",
      "mövsüm",
      "aktyor",
      "televizor",
      "süjet"
    ],
    "category": "Kino və əyləncə"
  },
  {
    "id": "2930",
    "word": "ağır serial",
    "forbidden": [
      "epizod",
      "mövsüm",
      "aktyor",
      "televizor",
      "süjet"
    ],
    "category": "Kino və əyləncə"
  },
  {
    "id": "2931",
    "word": "yüngül serial",
    "forbidden": [
      "epizod",
      "mövsüm",
      "aktyor",
      "televizor",
      "süjet"
    ],
    "category": "Kino və əyləncə"
  },
  {
    "id": "2932",
    "word": "nəhəng serial",
    "forbidden": [
      "epizod",
      "mövsüm",
      "aktyor",
      "televizor",
      "süjet"
    ],
    "category": "Kino və əyləncə"
  },
  {
    "id": "2933",
    "word": "mini serial",
    "forbidden": [
      "epizod",
      "mövsüm",
      "aktyor",
      "televizor",
      "süjet"
    ],
    "category": "Kino və əyləncə"
  },
  {
    "id": "2934",
    "word": "məşhur serial",
    "forbidden": [
      "epizod",
      "mövsüm",
      "aktyor",
      "televizor",
      "süjet"
    ],
    "category": "Kino və əyləncə"
  },
  {
    "id": "2935",
    "word": "nadir serial",
    "forbidden": [
      "epizod",
      "mövsüm",
      "aktyor",
      "televizor",
      "süjet"
    ],
    "category": "Kino və əyləncə"
  },
  {
    "id": "2936",
    "word": "təbii serial",
    "forbidden": [
      "epizod",
      "mövsüm",
      "aktyor",
      "televizor",
      "süjet"
    ],
    "category": "Kino və əyləncə"
  },
  {
    "id": "2937",
    "word": "süni serial",
    "forbidden": [
      "epizod",
      "mövsüm",
      "aktyor",
      "televizor",
      "süjet"
    ],
    "category": "Kino və əyləncə"
  },
  {
    "id": "2938",
    "word": "şəffaf serial",
    "forbidden": [
      "epizod",
      "mövsüm",
      "aktyor",
      "televizor",
      "süjet"
    ],
    "category": "Kino və əyləncə"
  },
  {
    "id": "2939",
    "word": "qızılı serial",
    "forbidden": [
      "epizod",
      "mövsüm",
      "aktyor",
      "televizor",
      "süjet"
    ],
    "category": "Kino və əyləncə"
  },
  {
    "id": "2940",
    "word": "gümüşü serial",
    "forbidden": [
      "epizod",
      "mövsüm",
      "aktyor",
      "televizor",
      "süjet"
    ],
    "category": "Kino və əyləncə"
  },
  {
    "id": "2941",
    "word": "köhnə oyun",
    "forbidden": [
      "qayda",
      "qalib",
      "rəqib",
      "xal",
      "əyləncə"
    ],
    "category": "Kino və əyləncə"
  },
  {
    "id": "2942",
    "word": "yeni oyun",
    "forbidden": [
      "qayda",
      "qalib",
      "rəqib",
      "xal",
      "əyləncə"
    ],
    "category": "Kino və əyləncə"
  },
  {
    "id": "2943",
    "word": "böyük oyun",
    "forbidden": [
      "qayda",
      "qalib",
      "rəqib",
      "xal",
      "əyləncə"
    ],
    "category": "Kino və əyləncə"
  },
  {
    "id": "2944",
    "word": "kiçik oyun",
    "forbidden": [
      "qayda",
      "qalib",
      "rəqib",
      "xal",
      "əyləncə"
    ],
    "category": "Kino və əyləncə"
  },
  {
    "id": "2945",
    "word": "rəngli oyun",
    "forbidden": [
      "qayda",
      "qalib",
      "rəqib",
      "xal",
      "əyləncə"
    ],
    "category": "Kino və əyləncə"
  },
  {
    "id": "2946",
    "word": "səssiz oyun",
    "forbidden": [
      "qayda",
      "qalib",
      "rəqib",
      "xal",
      "əyləncə"
    ],
    "category": "Kino və əyləncə"
  },
  {
    "id": "2947",
    "word": "sürətli oyun",
    "forbidden": [
      "qayda",
      "qalib",
      "rəqib",
      "xal",
      "əyləncə"
    ],
    "category": "Kino və əyləncə"
  },
  {
    "id": "2948",
    "word": "yavaş oyun",
    "forbidden": [
      "qayda",
      "qalib",
      "rəqib",
      "xal",
      "əyləncə"
    ],
    "category": "Kino və əyləncə"
  },
  {
    "id": "2949",
    "word": "ağıllı oyun",
    "forbidden": [
      "qayda",
      "qalib",
      "rəqib",
      "xal",
      "əyləncə"
    ],
    "category": "Kino və əyləncə"
  },
  {
    "id": "2950",
    "word": "qəribə oyun",
    "forbidden": [
      "qayda",
      "qalib",
      "rəqib",
      "xal",
      "əyləncə"
    ],
    "category": "Kino və əyləncə"
  },
  {
    "id": "2951",
    "word": "gizli oyun",
    "forbidden": [
      "qayda",
      "qalib",
      "rəqib",
      "xal",
      "əyləncə"
    ],
    "category": "Kino və əyləncə"
  },
  {
    "id": "2952",
    "word": "parlaq oyun",
    "forbidden": [
      "qayda",
      "qalib",
      "rəqib",
      "xal",
      "əyləncə"
    ],
    "category": "Kino və əyləncə"
  },
  {
    "id": "2953",
    "word": "qaranlıq oyun",
    "forbidden": [
      "qayda",
      "qalib",
      "rəqib",
      "xal",
      "əyləncə"
    ],
    "category": "Kino və əyləncə"
  },
  {
    "id": "2954",
    "word": "bahalı oyun",
    "forbidden": [
      "qayda",
      "qalib",
      "rəqib",
      "xal",
      "əyləncə"
    ],
    "category": "Kino və əyləncə"
  },
  {
    "id": "2955",
    "word": "ucuz oyun",
    "forbidden": [
      "qayda",
      "qalib",
      "rəqib",
      "xal",
      "əyləncə"
    ],
    "category": "Kino və əyləncə"
  },
  {
    "id": "2956",
    "word": "yumşaq oyun",
    "forbidden": [
      "qayda",
      "qalib",
      "rəqib",
      "xal",
      "əyləncə"
    ],
    "category": "Kino və əyləncə"
  },
  {
    "id": "2957",
    "word": "sərt oyun",
    "forbidden": [
      "qayda",
      "qalib",
      "rəqib",
      "xal",
      "əyləncə"
    ],
    "category": "Kino və əyləncə"
  },
  {
    "id": "2958",
    "word": "isti oyun",
    "forbidden": [
      "qayda",
      "qalib",
      "rəqib",
      "xal",
      "əyləncə"
    ],
    "category": "Kino və əyləncə"
  },
  {
    "id": "2959",
    "word": "soyuq oyun",
    "forbidden": [
      "qayda",
      "qalib",
      "rəqib",
      "xal",
      "əyləncə"
    ],
    "category": "Kino və əyləncə"
  },
  {
    "id": "2960",
    "word": "ağır oyun",
    "forbidden": [
      "qayda",
      "qalib",
      "rəqib",
      "xal",
      "əyləncə"
    ],
    "category": "Kino və əyləncə"
  },
  {
    "id": "2961",
    "word": "yüngül oyun",
    "forbidden": [
      "qayda",
      "qalib",
      "rəqib",
      "xal",
      "əyləncə"
    ],
    "category": "Kino və əyləncə"
  },
  {
    "id": "2962",
    "word": "nəhəng oyun",
    "forbidden": [
      "qayda",
      "qalib",
      "rəqib",
      "xal",
      "əyləncə"
    ],
    "category": "Kino və əyləncə"
  },
  {
    "id": "2963",
    "word": "mini oyun",
    "forbidden": [
      "qayda",
      "qalib",
      "rəqib",
      "xal",
      "əyləncə"
    ],
    "category": "Kino və əyləncə"
  },
  {
    "id": "2964",
    "word": "məşhur oyun",
    "forbidden": [
      "qayda",
      "qalib",
      "rəqib",
      "xal",
      "əyləncə"
    ],
    "category": "Kino və əyləncə"
  },
  {
    "id": "2965",
    "word": "nadir oyun",
    "forbidden": [
      "qayda",
      "qalib",
      "rəqib",
      "xal",
      "əyləncə"
    ],
    "category": "Kino və əyləncə"
  },
  {
    "id": "2966",
    "word": "təbii oyun",
    "forbidden": [
      "qayda",
      "qalib",
      "rəqib",
      "xal",
      "əyləncə"
    ],
    "category": "Kino və əyləncə"
  },
  {
    "id": "2967",
    "word": "süni oyun",
    "forbidden": [
      "qayda",
      "qalib",
      "rəqib",
      "xal",
      "əyləncə"
    ],
    "category": "Kino və əyləncə"
  },
  {
    "id": "2968",
    "word": "şəffaf oyun",
    "forbidden": [
      "qayda",
      "qalib",
      "rəqib",
      "xal",
      "əyləncə"
    ],
    "category": "Kino və əyləncə"
  },
  {
    "id": "2969",
    "word": "qızılı oyun",
    "forbidden": [
      "qayda",
      "qalib",
      "rəqib",
      "xal",
      "əyləncə"
    ],
    "category": "Kino və əyləncə"
  },
  {
    "id": "2970",
    "word": "gümüşü oyun",
    "forbidden": [
      "qayda",
      "qalib",
      "rəqib",
      "xal",
      "əyləncə"
    ],
    "category": "Kino və əyləncə"
  },
  {
    "id": "2971",
    "word": "köhnə rəssamlıq",
    "forbidden": [
      "fırça",
      "kətan",
      "rəng",
      "tablo",
      "rəssam"
    ],
    "category": "Kino və əyləncə"
  },
  {
    "id": "2972",
    "word": "yeni rəssamlıq",
    "forbidden": [
      "fırça",
      "kətan",
      "rəng",
      "tablo",
      "rəssam"
    ],
    "category": "Kino və əyləncə"
  },
  {
    "id": "2973",
    "word": "böyük rəssamlıq",
    "forbidden": [
      "fırça",
      "kətan",
      "rəng",
      "tablo",
      "rəssam"
    ],
    "category": "Kino və əyləncə"
  },
  {
    "id": "2974",
    "word": "kiçik rəssamlıq",
    "forbidden": [
      "fırça",
      "kətan",
      "rəng",
      "tablo",
      "rəssam"
    ],
    "category": "Kino və əyləncə"
  },
  {
    "id": "2975",
    "word": "rəngli rəssamlıq",
    "forbidden": [
      "fırça",
      "kətan",
      "rəng",
      "tablo",
      "rəssam"
    ],
    "category": "Kino və əyləncə"
  },
  {
    "id": "2976",
    "word": "səssiz rəssamlıq",
    "forbidden": [
      "fırça",
      "kətan",
      "rəng",
      "tablo",
      "rəssam"
    ],
    "category": "Kino və əyləncə"
  },
  {
    "id": "2977",
    "word": "sürətli rəssamlıq",
    "forbidden": [
      "fırça",
      "kətan",
      "rəng",
      "tablo",
      "rəssam"
    ],
    "category": "Kino və əyləncə"
  },
  {
    "id": "2978",
    "word": "yavaş rəssamlıq",
    "forbidden": [
      "fırça",
      "kətan",
      "rəng",
      "tablo",
      "rəssam"
    ],
    "category": "Kino və əyləncə"
  },
  {
    "id": "2979",
    "word": "ağıllı rəssamlıq",
    "forbidden": [
      "fırça",
      "kətan",
      "rəng",
      "tablo",
      "rəssam"
    ],
    "category": "Kino və əyləncə"
  },
  {
    "id": "2980",
    "word": "qəribə rəssamlıq",
    "forbidden": [
      "fırça",
      "kətan",
      "rəng",
      "tablo",
      "rəssam"
    ],
    "category": "Kino və əyləncə"
  },
  {
    "id": "2981",
    "word": "gizli rəssamlıq",
    "forbidden": [
      "fırça",
      "kətan",
      "rəng",
      "tablo",
      "rəssam"
    ],
    "category": "Kino və əyləncə"
  },
  {
    "id": "2982",
    "word": "parlaq rəssamlıq",
    "forbidden": [
      "fırça",
      "kətan",
      "rəng",
      "tablo",
      "rəssam"
    ],
    "category": "Kino və əyləncə"
  },
  {
    "id": "2983",
    "word": "qaranlıq rəssamlıq",
    "forbidden": [
      "fırça",
      "kətan",
      "rəng",
      "tablo",
      "rəssam"
    ],
    "category": "Kino və əyləncə"
  },
  {
    "id": "2984",
    "word": "bahalı rəssamlıq",
    "forbidden": [
      "fırça",
      "kətan",
      "rəng",
      "tablo",
      "rəssam"
    ],
    "category": "Kino və əyləncə"
  },
  {
    "id": "2985",
    "word": "ucuz rəssamlıq",
    "forbidden": [
      "fırça",
      "kətan",
      "rəng",
      "tablo",
      "rəssam"
    ],
    "category": "Kino və əyləncə"
  },
  {
    "id": "2986",
    "word": "yumşaq rəssamlıq",
    "forbidden": [
      "fırça",
      "kətan",
      "rəng",
      "tablo",
      "rəssam"
    ],
    "category": "Kino və əyləncə"
  },
  {
    "id": "2987",
    "word": "sərt rəssamlıq",
    "forbidden": [
      "fırça",
      "kətan",
      "rəng",
      "tablo",
      "rəssam"
    ],
    "category": "Kino və əyləncə"
  },
  {
    "id": "2988",
    "word": "isti rəssamlıq",
    "forbidden": [
      "fırça",
      "kətan",
      "rəng",
      "tablo",
      "rəssam"
    ],
    "category": "Kino və əyləncə"
  },
  {
    "id": "2989",
    "word": "soyuq rəssamlıq",
    "forbidden": [
      "fırça",
      "kətan",
      "rəng",
      "tablo",
      "rəssam"
    ],
    "category": "Kino və əyləncə"
  },
  {
    "id": "2990",
    "word": "ağır rəssamlıq",
    "forbidden": [
      "fırça",
      "kətan",
      "rəng",
      "tablo",
      "rəssam"
    ],
    "category": "Kino və əyləncə"
  },
  {
    "id": "2991",
    "word": "yüngül rəssamlıq",
    "forbidden": [
      "fırça",
      "kətan",
      "rəng",
      "tablo",
      "rəssam"
    ],
    "category": "Kino və əyləncə"
  },
  {
    "id": "2992",
    "word": "nəhəng rəssamlıq",
    "forbidden": [
      "fırça",
      "kətan",
      "rəng",
      "tablo",
      "rəssam"
    ],
    "category": "Kino və əyləncə"
  },
  {
    "id": "2993",
    "word": "mini rəssamlıq",
    "forbidden": [
      "fırça",
      "kətan",
      "rəng",
      "tablo",
      "rəssam"
    ],
    "category": "Kino və əyləncə"
  },
  {
    "id": "2994",
    "word": "məşhur rəssamlıq",
    "forbidden": [
      "fırça",
      "kətan",
      "rəng",
      "tablo",
      "rəssam"
    ],
    "category": "Kino və əyləncə"
  },
  {
    "id": "2995",
    "word": "nadir rəssamlıq",
    "forbidden": [
      "fırça",
      "kətan",
      "rəng",
      "tablo",
      "rəssam"
    ],
    "category": "Kino və əyləncə"
  },
  {
    "id": "2996",
    "word": "təbii rəssamlıq",
    "forbidden": [
      "fırça",
      "kətan",
      "rəng",
      "tablo",
      "rəssam"
    ],
    "category": "Kino və əyləncə"
  },
  {
    "id": "2997",
    "word": "süni rəssamlıq",
    "forbidden": [
      "fırça",
      "kətan",
      "rəng",
      "tablo",
      "rəssam"
    ],
    "category": "Kino və əyləncə"
  },
  {
    "id": "2998",
    "word": "şəffaf rəssamlıq",
    "forbidden": [
      "fırça",
      "kətan",
      "rəng",
      "tablo",
      "rəssam"
    ],
    "category": "Kino və əyləncə"
  },
  {
    "id": "2999",
    "word": "qızılı rəssamlıq",
    "forbidden": [
      "fırça",
      "kətan",
      "rəng",
      "tablo",
      "rəssam"
    ],
    "category": "Kino və əyləncə"
  },
  {
    "id": "3000",
    "word": "gümüşü rəssamlıq",
    "forbidden": [
      "fırça",
      "kətan",
      "rəng",
      "tablo",
      "rəssam"
    ],
    "category": "Kino və əyləncə"
  }
];
