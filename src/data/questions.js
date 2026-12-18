// ─── PRACTICE 3 – Calculator paper (Activities 2, 3 and 4, 45 marks) ────────
// Modelled on the NCFE Level 2 Functional Skills Maths Section B format.
// Every context, number and diagram is new.
//
// Question types supported by logic/answerChecker.js:
//   number, text, choice, yesno, twonumber, threetext (+ q.check), multi, order, table
// Extra display fields:
//   imgSrc/image  – picture (SVG in /public/images)
//   infoTable     – { caption, headers, rows } read-only table shown above the question
//   preText       – scene-setting paragraph shown above the picture

// Pull the first number out of whatever the learner typed ("£942", "164.3 m2", "1,538 ml")
export const num = v => {
  const m = String(v ?? "").replace(/,/g, "").match(/-?\d*\.?\d+/);
  return m ? parseFloat(m[0]) : NaN;
};
const within = (v, target, tol) => Math.abs(num(v) - target) <= tol;

export const questions = [

  // ════════════════════════ ACTIVITY 2 – COMMUNITY GARDEN (15 marks) ═══════════

  {
    id: "2a", sec: "2", marks: 3, type: "number",
    preText: "A community group has a garden plot that residents can use to grow food.\n\nThis is a plan of the plot:",
    image: "2a – Plan of the garden plot", imgSrc: "images/p3-plot-plan.svg",
    text: "What is the area of the plot?\n\nShow your working.",
    hint: "Split the shape into a rectangle and a right-angled triangle (or take a triangle away from a big rectangle).",
    suffix: "m²",
    answer: 164.34, displayAnswer: "164.34 m²",
    check: v => within(v, 164.34, 0.05),
    explanation:
      "Big rectangle: 15.6 × 11.4 = 177.84 m².\n" +
      "Missing triangle: base 15.6 − 9.6 = 6.0 m, height 11.4 − 6.9 = 4.5 m, so area = ½ × 6.0 × 4.5 = 13.5 m².\n" +
      "Plot area = 177.84 − 13.5 = 164.34 m².",
  },

  {
    id: "2b", sec: "2", marks: 4, type: "number",
    preText: "There is an oval pond in the plot.\n\nThe pond is 6 m long, 4 m wide and 75 cm deep.\nThe pond is to be filled in with compost.\n\nVolume of the pond (m³) = π × L/2 × W/2 × D\n(L = length, W = width, D = depth, all in m).  Use π = 3.14",
    image: "2b – The oval pond", imgSrc: "images/p3-pond.svg",
    infoTable: {
      caption: "Compost can be bought in two sizes of bag",
      headers: ["Bag", "Volume of compost", "Price per bag"],
      rows: [["A", "0.8 m³", "£58"], ["B", "2.0 m³", "£128"]],
    },
    text: "The pond should be filled as cheaply as possible.\n\nHow much will it cost?\n\nShow your working.",
    hint: "Change 75 cm to metres first. Try combinations of bags that give at least the volume you need – bag B is cheaper per m³, but you can't buy part of a bag.",
    suffix: "£",
    answer: 942, displayAnswer: "£942",
    check: v => within(v, 942, 0.01),
    explanation:
      "75 cm = 0.75 m.  Volume = 3.14 × 3 × 2 × 0.75 = 14.13 m³.\n" +
      "Bag B costs £64 per m³, bag A £72.50 per m³, so use mostly B.\n" +
      "6 × B = 12 m³; still need 2.13 m³ → 3 × A = 2.4 m³.  Total 14.4 m³ ≥ 14.13 m³.\n" +
      "Cost = 6 × £128 + 3 × £58 = £768 + £174 = £942.  (7 × B = £896 + 1 × A = £954 is dearer.)",
  },

  {
    id: "2c", sec: "2", marks: 2, type: "number",
    text: "If 4 people work together, it would take them 9 hours to fill in the pond.\n\nHow long would it take 6 people working at the same rate?",
    hint: "More people means less time. Work out the total number of 'person-hours' first.",
    suffix: "hours",
    answer: 6, displayAnswer: "6 hours",
    check: v => within(v, 6, 0.001),
    explanation: "4 × 9 = 36 person-hours of work.  36 ÷ 6 = 6 hours.",
  },

  {
    id: "2d", sec: "2", marks: 2, type: "twonumber",
    preText: "Priya wants to grow leeks in a rectangular bed measuring 5 m by 3 m.\n\nThe seed packet says:\n• rows must be 60 cm apart\n• plants in a row must be 40 cm apart\n• keep at least 40 cm between any plant and the edge of the bed",
    image: "2d – Plan of the leek bed (5 m by 3 m)", imgSrc: "images/p3-leek-bed.svg",
    text: "Work out how many leeks Priya can fit into the bed in rows.",
    hint: "Take 40 cm off every side first. Then see how many 60 cm gaps (across) and 40 cm gaps (along) fit, and add 1 for the plant at the start.",
    labels: ["How many rows?", "How many plants in each row?"],
    answer: [4, 11], displayAnswer: "4 rows of 11 plants",
    explanation:
      "Usable space: 5 − 0.8 = 4.2 m long and 3 − 0.8 = 2.2 m wide.\n" +
      "Along a row: 4.2 ÷ 0.4 = 10.5 → 10 gaps → 11 plants.\n" +
      "Across: 2.2 ÷ 0.6 = 3.67 → 3 gaps → 4 rows.\n" +
      "Total = 4 × 11 = 44 plants.",
  },

  {
    id: "2e-i", sec: "2", marks: 2, type: "choice",
    preText: "Priya also finds trial results for two types of tomato, Moneymaker and Sungold.\n\nYield is the weight of tomatoes produced by one plant.\nShe wants to plant the type with the higher yield.",
    infoTable: {
      caption: "Yield per tomato plant (kg)",
      headers: ["Trial number", "Moneymaker", "Sungold"],
      rows: [["1", "3.2", "3.6"], ["2", "2.8", "2.9"], ["3", "3.5", "3.4"], ["4", "3.1", "3.7"], ["5", "3.4", "—"]],
    },
    text: "Use the trial data to decide which type of tomato Priya should plant.",
    hint: "Find the mean yield for each type. Careful – Sungold only has 4 trials.",
    options: ["Moneymaker", "Sungold"],
    answer: "Sungold", displayAnswer: "Sungold",
    explanation:
      "Moneymaker: (3.2 + 2.8 + 3.5 + 3.1 + 3.4) ÷ 5 = 16.0 ÷ 5 = 3.2 kg.\n" +
      "Sungold: (3.6 + 2.9 + 3.4 + 3.7) ÷ 4 = 13.6 ÷ 4 = 3.4 kg.\n" +
      "Sungold has the higher mean yield.",
  },

  {
    id: "2e-ii", sec: "2", marks: 2, type: "number",
    text: "Priya will grow 15 plants of the type you chose.\n\nEstimate the expected total weight of tomatoes in pounds.\n\nUse 1 kg = 2.2 pounds.",
    hint: "Mean yield × 15 gives kg. Then multiply by 2.2.",
    suffix: "pounds",
    answer: 112.2, displayAnswer: "112.2 pounds",
    check: v => within(v, 112.2, 0.05),
    explanation: "3.4 × 15 = 51 kg.  51 × 2.2 = 112.2 pounds.",
  },

  // ════════════════════════ ACTIVITY 3 – COFFEE SHOP (15 marks) ════════════════

  {
    id: "3a", sec: "3", marks: 1, type: "number",
    preText: "Ali is a trainee barista testing two coffee machines, the EspressoPro and the CoolBrew.\n\nHe makes 7 espressos with the EspressoPro and times how long each takes to pour.",
    infoTable: {
      caption: "Pouring time (seconds)",
      headers: ["Test number", "1", "2", "3", "4", "5", "6", "7"],
      rows: [["Time", "27", "31", "24", "29", "33", "28", "26"]],
    },
    text: "Calculate the median pouring time.",
    hint: "Put the times in order, smallest to largest, then pick the middle one.",
    suffix: "seconds",
    answer: 28, displayAnswer: "28 seconds",
    check: v => within(v, 28, 0.001),
    explanation: "In order: 24, 26, 27, 28, 29, 31, 33. The middle (4th) value is 28.",
  },

  {
    id: "3b-i", sec: "3", marks: 1, type: "number",
    preText: "The CoolBrew manual claims that 30 g of ground coffee will make 3/4 of a pint of cold brew.\n\nAli tests the claim by brewing different weights of coffee and measuring the volume produced. He draws this scatter diagram:",
    image: "3b – Scatter graph: weight of coffee against volume of cold brew", imgSrc: "images/p3-scatter.svg",
    text: "Change 3/4 of a pint into ml.\n\nUse 1 pint = 568 ml.",
    hint: "3/4 of 568.",
    suffix: "ml",
    answer: 426, displayAnswer: "426 ml",
    check: v => within(v, 426, 0.5),
    explanation: "568 × 3/4 = 426 ml.",
  },

  {
    id: "3b-ii", sec: "3", marks: 1, type: "number",
    image: "3b – Scatter graph: weight of coffee against volume of cold brew", imgSrc: "images/p3-scatter.svg",
    text: "Use the scatter diagram to estimate the volume of cold brew made from 30 g of coffee.",
    hint: "Find 30 g on the bottom axis, then imagine a line of best fit through the crosses and read across to the volume.",
    suffix: "ml",
    answer: 426, displayAnswer: "about 425 ml (accept 410 – 445)",
    check: v => num(v) >= 410 && num(v) <= 445,
    explanation: "The crosses follow a straight line. At 30 g the line is at about 425 ml.",
  },

  {
    id: "3b-iii", sec: "3", marks: 1, type: "yesno",
    text: "Is the manufacturer's claim correct?\n\nCompare your two answers to decide.",
    hint: "Is your estimate from the graph close to 426 ml?",
    answer: "Yes", displayAnswer: "Yes",
    explanation: "The graph gives about 425 ml and the claim is 426 ml – they agree, so the claim is correct.",
  },

  {
    id: "3c", sec: "3", marks: 2, type: "number",
    text: "Green coffee beans lose 16% of their weight when they are roasted.\n\nThe café needs 420 g of roasted coffee.\n\nWhat weight of green beans should be roasted?",
    hint: "After roasting 84% of the weight is left. 84% of the green weight = 420 g.",
    suffix: "g",
    answer: 500, displayAnswer: "500 g",
    check: v => within(v, 500, 0.5),
    explanation: "100% − 16% = 84%.  84% of the green beans = 420 g, so 1% = 5 g and 100% = 500 g.",
  },

  {
    id: "3d", sec: "3", marks: 2, type: "text",
    preText: "Ali asks 50 customers whether they prefer a latte or a flat white. This table shows their answers:",
    infoTable: {
      headers: ["Age group", "Latte", "Flat white"],
      rows: [["Under 30", "14", "9"], ["30 and over", "11", "16"]],
    },
    text: "One customer is chosen at random.\n\nWhat is the probability that the customer is 30 or over and prefers a flat white?",
    hint: "Probability = favourable outcomes ÷ total outcomes. Fractions, decimals or percentages are all fine.",
    answer: "16/50",
    check: v => {
      const s = String(v).trim().replace(/\s/g, "");
      if (s.includes("/")) { const [n, d] = s.split("/").map(Number); return d > 0 && Math.abs(n / d - 0.32) < 1e-9; }
      if (s.endsWith("%")) return Math.abs(parseFloat(s) - 32) < 1e-9;
      return Math.abs(parseFloat(s) - 0.32) < 1e-9;
    },
    displayAnswer: "16/50 = 8/25 = 0.32",
    explanation: "There are 14 + 9 + 11 + 16 = 50 customers. 16 of them are 30 or over and prefer a flat white. P = 16/50 = 8/25 = 0.32.",
  },

  {
    id: "3e", sec: "3", marks: 5, type: "number",
    preText: "The café makes a fruit cooler by mixing orange juice and lime juice in the ratio 5 : 3.",
    infoTable: {
      caption: "Fruit information",
      headers: ["Fruit", "Juice from 1 fruit", "Price for 1 fruit"],
      rows: [["Orange", "0.1 litres", "35p"], ["Lime", "0.03 litres", "22p"]],
    },
    text: "What is the cost of the fruit needed to make 8 litres of fruit cooler?\n\nShow your working.",
    hint: "Share 8 litres in the ratio 5 : 3. Divide each amount of juice by the juice from one fruit. Then multiply by the prices.",
    suffix: "£",
    answer: 39.5, displayAnswer: "£39.50",
    check: v => within(v, 39.5, 0.005),
    explanation:
      "5 + 3 = 8 parts, so 1 part = 1 litre: 5 litres orange juice and 3 litres lime juice.\n" +
      "Oranges: 5 ÷ 0.1 = 50 oranges.  Limes: 3 ÷ 0.03 = 100 limes.\n" +
      "Cost = 50 × £0.35 + 100 × £0.22 = £17.50 + £22.00 = £39.50.",
  },

  {
    id: "3f", sec: "3", marks: 2, type: "number",
    text: "When the café goes to buy the fruit, oranges have gone up in price from 35p to 40p each.\n\nBy what percentage has the price of oranges increased?\n\nGive your answer to 1 decimal place.",
    hint: "Percentage increase = increase ÷ original × 100.",
    suffix: "%",
    answer: 14.3, displayAnswer: "14.3%",
    check: v => within(v, 14.3, 0.05),
    explanation: "Increase = 5p.  5 ÷ 35 × 100 = 14.2857… = 14.3% (1 d.p.).",
  },

  // ════════════════════════ ACTIVITY 4 – ARTS CENTRE (15 marks) ════════════════

  {
    id: "4a", sec: "4", marks: 2, type: "threetext",
    preText: "Sam is an apprentice at an arts centre. He plans the layout of the exhibition hall on a coordinate grid.\n\nEach small square on the grid is 1 m by 1 m.\nThe plan shows a circular display stand.",
    image: "4a – Plan view of the display stand on a coordinate grid", imgSrc: "images/p3-grid-circle.svg",
    text: "Read the plan and complete the details of the stand.",
    labels: ["x-coordinate of the centre", "y-coordinate of the centre", "Radius of the stand (m)"],
    hint: "Read the centre from the grid (x first, then y – careful with negatives). The radius is the distance from the centre to the edge.",
    answer: null,
    check: (x, y, r) => num(x) === 3 && num(y) === -2 && num(r) === 2,
    displayAnswer: "Centre (3, −2), radius 2 m",
    explanation: "The centre is 3 squares right and 2 squares down from the origin: (3, −2). The edge is 2 squares from the centre, so the radius is 2 m.",
  },

  {
    id: "4b", sec: "4", marks: 2, type: "number",
    preText: "The display stand is a cylinder with radius 2 m and height 0.9 m.",
    image: "4b – The cylinder", imgSrc: "images/p3-cylinder.svg",
    text: "Calculate the volume of the cylinder in m³.\n\nGive your answer to 1 decimal place.\nUse π = 3.14",
    hint: "Volume = π × r² × h.",
    suffix: "m³",
    answer: 11.3, displayAnswer: "11.3 m³",
    check: v => within(v, 11.3, 0.05),
    explanation: "V = 3.14 × 2² × 0.9 = 3.14 × 4 × 0.9 = 11.304 ≈ 11.3 m³.",
  },

  {
    id: "4c", sec: "4", marks: 4, type: "number",
    preText: "Sam needs to paint a giant ball silver for the show.\n\nThe ball has radius 70 cm. The surface area of a sphere is A = 4πr².\nThe paint covers 250 ml per m².\nPaint is sold in tins that each hold 400 ml.\n\nUse π = 3.14",
    image: "4c – The ball", imgSrc: "images/p3-sphere.svg",
    text: "How many tins of paint are needed to cover the ball?\n\nShow your working.",
    hint: "Change 70 cm to metres first. Round your final number of tins UP – you can't buy part of a tin.",
    suffix: "tins",
    answer: 4, displayAnswer: "4 tins",
    check: v => num(v) === 4,
    explanation:
      "r = 0.7 m.  A = 4 × 3.14 × 0.7² = 6.1544 m².\n" +
      "Paint = 6.1544 × 250 = 1538.6 ml.\n" +
      "1538.6 ÷ 400 = 3.85 → 4 tins.",
  },

  {
    id: "4d", sec: "4", marks: 3, type: "choice",
    preText: "The arts centre cinema needs a projector. The width of the picture on the screen is given by:\n\nW = d ÷ T\n\nW = width of the picture (m)\nd = distance from projector to screen (m)\nT = throw ratio of the projector\n\nThe projector will be 6.4 m from the screen. The manager wants a picture about 3.2 m wide.",
    image: "4d – Side view of the cinema", imgSrc: "images/p3-projector.svg",
    infoTable: {
      headers: ["Projector", "Throw ratio (T)"],
      rows: [["P", "1.6"], ["Q", "1.9"], ["R", "2.2"]],
    },
    text: "Which projector gives a picture width closest to 3.2 m?\n\nWork out each width to help you decide.",
    hint: "Calculate 6.4 ÷ T for P, Q and R, then see which is closest to 3.2.",
    options: ["P", "Q", "R"],
    answer: "Q", displayAnswer: "Projector Q",
    explanation:
      "P: 6.4 ÷ 1.6 = 4.0 m (0.8 away)\nQ: 6.4 ÷ 1.9 = 3.37 m (0.17 away)\nR: 6.4 ÷ 2.2 = 2.91 m (0.29 away)\nQ is closest to 3.2 m.",
  },

  {
    id: "4e", sec: "4", marks: 1, type: "number",
    preText: "The theatre in the arts centre needs new stage curtains.\n\nThe total width of fabric must be 1 3/8 times the width of the front of the stage.",
    text: "Write 1 3/8 as a decimal number.",
    hint: "Divide 3 by 8, then add 1.",
    answer: 1.375, displayAnswer: "1.375",
    check: v => within(v, 1.375, 0.0005),
    explanation: "3 ÷ 8 = 0.375, so 1 3/8 = 1.375.",
  },

  {
    id: "4f", sec: "4", marks: 3, type: "number",
    preText: "This is a plan of the stage:\n\nCurtain fabric is sold in widths of 1.4 m.\nSeveral widths are sewn together to make the curtains.\nThe curtains must be 5.8 m long (to allow for hems).",
    image: "4f – Plan of the stage", imgSrc: "images/p3-stage.svg",
    text: "What length of fabric does Sam need to order?\n\nShow your working.",
    hint: "Total fabric width = 1.375 × width of the stage front. Divide by 1.4 and round UP to whole widths. Each width is 5.8 m long.",
    suffix: "m",
    answer: 52.2, displayAnswer: "52.2 m",
    check: v => within(v, 52.2, 0.05),
    explanation:
      "Stage front = 8.4 m.  Fabric width = 8.4 × 1.375 = 11.55 m.\n" +
      "11.55 ÷ 1.4 = 8.25 → 9 widths needed.\n" +
      "Length of fabric = 9 × 5.8 = 52.2 m.",
  },
];
