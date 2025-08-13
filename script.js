const totalQuestions = 30;
let currentQuestion = 1;
const answers = {};
let totalSeconds = 0;




const questions = {
  1: {
    text: "The height of a parallelogram is one-third of its base. If the area of the parallelogram is 192 cm², find the height and the base.",
    options: ["8 cm, 24 cm", "16 cm, 48 cm", "14 cm, 42 cm", "18 cm, 54 cm"],
    correct: "1"
  },
  2: {
    text: "The area of a rhombus is 184 cm² and its perimeter is 64 cm. Find its altitude.",
    options: ["23 cm", "11.5 cm", "21 cm", "20 cm"],
    correct: "2"
  },
  3: {
    text: "Find the area of rhombus whose diagonals are: (i) 16 cm, 24 cm (ii) 14.8 cm, 12.5 cm",
    options: ["192 cm², 92.5 cm²", "200 cm², 95 cm²", "180 cm², 90 cm²", "196 cm², 91 cm²"],
    correct: "1"
  },
  4: {
    text: "The area of a rhombus is 138 cm². If one of the diagonals is 11.5 cm long, find the length of the other diagonal.",
    options: ["27 cm", "28 cm", "24 cm", "30 cm"],
    correct: "3"
  },
  5: {
    text: "Find the area of a rhombus, each side of which measures 20 cm and one of whose diagonals is 24 cm.",
    options: ["192 cm²", "180 cm²", "200 cm²", "384 cm²"],
    correct: "4"
  },
  6: {
    text: "The area of a rectangle is 52 m² and its breadth is 6.5 m. Find the length and perimeter of the rectangle.",
    options: ["8 m, 29 m", "10 m, 33 m", "7 m, 29 m", "12 m, 35 m"],
    correct: "1"
  },
  7: {
    text: "A rectangular grassy plot is 125 m long and 74 m broad. It has a path 2.5 m wide all round it on the inside. Find the cost of levelling the path at ₹8.60 per m².",
    options: ["₹5106", "₹8342", "₹9060", "₹4050"],
    correct: "2"
  },
  8: {
    text: "The diagonal of a square is 5½ cm. Find its area.",
    options: ["15.125 cm²", "15.155 cm²", "11.125 cm²", "17.125 cm²"],
    correct: "1"
  },
  9: {
    text: "The cost of ploughing a square field at ₹13.50 per square metre is ₹5400. Find the cost of fencing the field at ₹28.50 per metre.",
    options: ["₹1100", "₹2280", "₹1450", "₹1150"],
    correct: "2"
  },
  10: {
    text: "The perimeter of a rectangle is 42 m and its breadth is 7.4 m. Find the length and the area of the rectangle.",
    options: ["13.6 m, 100.64 m²", "14 m, 104 m²", "13.6 m, 98 m²", "14 m, 102 m²"],
    correct: "1"
  },
  11: {
    text: "The length of a rectangle is 30 cm and one of its diagonals measures 34 cm. Find the breadth, perimeter and area of the rectangle.",
    options: ["16 cm, 92 cm, 480 cm²", "18 cm, 92 cm, 540 cm²", "16 cm, 92 cm, 500 cm²", "18 cm, 94 cm, 540 cm²"],
    correct: "1"
  },
  12: {
    text: "36p² − 49q² = ?",
    options: ["(6p+7q)(6p−7q)", "(6p−q)(6p+7q)", "(p+q)(p−q)", "None of these"],
    correct: "1"
  },
  13: {
    text: "a² − b² + c² − d² = ?",
    options: ["(a−b)(a+b) − (d−c)(d+c)", "(a−b)(a+b) + (d−c)(d+c)", "(a−b)(a+b) − (c−d)(c+d)", "(a−b)(a+b) + (c−d)(c+d)"],
    correct: "4"
  },
  14: {
    text: "p² − 49q² = ?",
    options: ["(p+7q)(p−7q)", "(p+7q)(p+7q)", "(p+q)(p−q)", "(p+7)(p−7)"],
    correct: "1"
  },
  15: {
    text: "If the cost of 40 toys is ₹1024, what is the cost of one dozen such toys?",
    options: ["₹304", "₹308", "₹306", "₹307.2"],
    correct: "4"
  },
  16: {
    text: "If a car covers 585 km in 45 litres of petrol, how many kilometres will it cover in 26 litres of petrol?",
    options: ["338 km", "325 km", "330 km", "329 km"],
    correct: "1"
  },
  17: {
    text: "In a zoo, 28 parrots consume 7420 g of nuts in a day. If 8 parrots are sent to another zoo, what quantity of nuts will be required in a day?",
    options: ["5750 g", "7500 g", "5300 g", "2660 g"],
    correct: "3"
  },
  18: {
    text: "A fort had provisions for 450 soldiers for 40 days. After 10 days, 90 more soldiers come to the fort. Find in how many days will the remaining provisions last at the same rate?",
    options: ["68 days", "70 days", "72 days", "25 days"],
    correct: "4"
  },
  19: {
    text: "7 workers working 6 hours a day can build a wall in 12 days. How many days will 3 workers take to build a similar wall, working 8 hours a day?",
    options: ["21 days", "20 days", "22 days", "23 days"],
    correct: "1"
  },
  20: {
    text: "6xy+20x−9y−30 (Factorize)",
    options: ["(3y+10)(2x−3)", "(2x+5)(3y−6)", "(3y+10)(2x−5)", "(3y+10)(2x−3)"],
    correct: "4"
  },
    21: {
    text: "8abc − 16bc + 7a − 14 (Factorize)",
    options: ["(8bc+7)(a−2)", "(8bc−7)(a+2)", "(8bc+7)(a+2)", "(8bc−7)(a−2)"],
    correct: "1"
  },
  22: {
    text: "a²x − 3ay + 2ax − 6y (Factorize)",
    options: ["(a²−4)(x−3y)", "(a+2y)(ax−3y)", "(a+2)(ax−3y)", "(a+2)(ax−3y−2)"],
    correct: "3"
  },
    23: {
    text: "Factorize: x² + 5x + 6",
    options: ["(x+2)(x+3)", "(x−2)(x+3)", "(x+1)(x+6)", "(x−1)(x−6)"],
    correct: "1"
  },
  24: {
    text: "x² + 22x + 85 (Factorize)",
    options: ["(x+17)(x+5)", "(x+15)(x+14)", "(x+20)(x+9)", "(Prime)"],
    correct: "1"
  },
  25: {
    text: "x² + 27x + 72 (Factorize)",
    options: ["(x+24)(x+3)", "(x+18)(x+9)", "(x+20)(x+7)", "(x+25)(x+2)"],
    correct: "2"
  },
  26: {
    text: "x² − 40x + 375 (Factorize)",
    options: ["(x−25)(x−15)", "(x−30)(x−10)", "(x−35)(x−5)", "(Prime)"],
    correct: "1"
  },
    27: {
    text: "If 8 workers can finish a job in 15 days, how many days will 10 workers take to finish the same job?",
    options: ["12 days", "10 days", "14 days", "13 days"],
    correct: "1"
  },
    28: {
    text: "If the cost of 12 pens is ₹96, what is the cost of 15 pens?",
    options: ["₹120", "₹115", "₹110", "₹125"],
    correct: "1"
  },
  29: {
    text: "25x² − 30x + 9 (Factorize)",
    options: ["(5x−3)²", "(5x−3)(5x−3)", "(5x−3)(5x−3)", "(Prime)"],
    correct: "2"
  },
    30: {
    text: "Factorize: x² − 16",
    options: ["(x−4)(x+4)", "(x−8)(x+2)", "(x−2)(x+8)", "(x+4)(x+4)"],
    correct: "1"
  },
};



