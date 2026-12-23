import type { Section } from "@/domain/types";

export const sections: Section[] = [
  {
    id: "start",
    title: "The whole chapter in two lines",
    blocks: [
      { type: "text", text: "Look for a known pattern and use its FORMULA. If there is no pattern, count BY SIZE: 1 piece, then 2 pieces, then 3." },
      {
        type: "table",
        title: "What to look for",
        head: ["You see", "Do this"],
        rows: [
          ["Lines from the top corner", "Add 1 + 2 + 3 ..."],
          ["Box, lines meet in the centre", "Parts x 2"],
          ["Triangle inside triangle", "Start with 1, add 4 each time"],
          ["Boxes in a row with X", "10 for each box, minus 2"],
          ["Plain grid, squares asked", "Multiply sides, reduce by 1, add"],
          ["Plain grid, rectangles asked", "Sum of columns x sum of rows"],
          ["None of these", "Count by size"],
        ],
      },
      {
        type: "callout",
        tone: "key",
        title: "Asked again and again",
        text: "This topic came in RAS Pre 2013, 2015, 2016, 2018, 2021 and 2024, with 1 or 2 questions each time. Only 2023 had none.",
      },
    ],
  },
  {
    id: "size",
    title: "Count by size: the method that always works",
    blocks: [
      {
        type: "points",
        title: "Three rules",
        items: [
          "A triangle needs 3 lines in 3 DIFFERENT directions.",
          "The lines must really meet. If a line stops early, there is no triangle.",
          "Curved lines never make a triangle. Ignore circles.",
        ],
      },
      {
        type: "diagram",
        diagram: "count-figure",
        props: { fig: "two11:tri" },
        caption: "Count it first. Then see each one: 3 small, 4 made of 2 pieces, 1 big.",
      },
      {
        type: "points",
        title: "How to write it",
        items: [
          "Count the 1-piece shapes. Write the number.",
          "Then 2 pieces, then 3, and so on up to the full figure.",
          "Add: 3 + 4 + 1 = 8. Nothing is missed and nothing is counted twice.",
        ],
      },
    ],
  },
  {
    id: "fan",
    title: "Lines from the top corner",
    blocks: [
      { type: "text", text: "Number the parts on the base 1, 2, 3 ... and ADD them. That is all." },
      { type: "diagram", diagram: "pattern-lab", props: { pattern: "fan" }, caption: "Change the parts. Then add a flat line and see the count grow." },
      {
        type: "callout",
        tone: "key",
        title: "Why multiply by flat lines?",
        text: "Every flat line works like a new base. The same 10 triangles come again, so 3 flat lines give 10 x 3 = 30.",
      },
      {
        type: "table",
        title: "Learn this row",
        head: ["Parts on the base", "Triangles"],
        rows: [
          ["2 parts", "3 only"],
          ["3 parts", "6 in all"],
          ["4 parts", "10 in all"],
          ["5 parts", "15 in all"],
          ["6 parts", "21 in all"],
        ],
      },
    ],
  },
  {
    id: "centre",
    title: "Box with lines through the centre",
    blocks: [
      { type: "text", text: "Count the parts round the centre and DOUBLE them." },
      { type: "diagram", diagram: "pattern-lab", props: { pattern: "mid" }, caption: "Start at 8 parts, then remove lines one by one." },
      {
        type: "callout",
        tone: "trap",
        title: "Check before you double",
        text: "Both diagonals of the box must be there, and the parts must go ALL ROUND the centre.",
      },
    ],
  },
  {
    id: "inside",
    title: "Triangle inside triangle",
    blocks: [
      { type: "text", text: "Each new triangle joins the MIDDLE points of the last one. It cuts one triangle into 4, so it adds 4 new ones." },
      { type: "diagram", diagram: "pattern-lab", props: { pattern: "nest" }, caption: "Say 1, 5, 9, 13, 17 as you add triangles." },
      {
        type: "mnemonic",
        title: "Start 1, plus 4",
        text: "1, 5, 9, 13, 17",
        expand: ["2 triangles drawn = 5", "3 triangles drawn = 9", "4 triangles drawn = 13", "Formula: 4 x n - 3"],
      },
    ],
  },
  {
    id: "rows",
    title: "Big triangle cut into rows",
    blocks: [
      {
        type: "points",
        title: "Two steps, no formula needed",
        items: ["Write the running totals: 1, 3, 6, 10. Add them = 20.", "Go backwards. Skip 10, take 6, skip 3, take 1. That is 7.", "Total = 20 + 7 = 27."],
      },
      {
        type: "diagram",
        diagram: "pattern-lab",
        props: { pattern: "rows" },
        caption: "The first step counts triangles standing up. The second counts the ones upside down.",
      },
      {
        type: "table",
        title: "Learn this row",
        head: ["Rows", "Triangles"],
        rows: [
          ["2 rows", "5 in all"],
          ["3 rows", "13 in all"],
          ["4 rows", "27 in all"],
          ["5 rows", "48 in all"],
          ["6 rows", "78 in all"],
        ],
      },
      {
        type: "callout",
        tone: "trap",
        title: "Look at the corners",
        text: "Below, the two bottom corners have no slanting line. Each missing line removes 2 triangles: 27 - 4 = 23. This came in IAS Pre 2011.",
      },
      { type: "diagram", diagram: "count-figure", props: { fig: "q34:tri", title: "Open corners: count again" } },
    ],
  },
  {
    id: "grid-diagonals",
    title: "Grid with big diagonals, and the slanting net",
    blocks: [
      { type: "text", text: "Only the two BIG diagonals are drawn here, from corner to corner." },
      { type: "diagram", diagram: "pattern-lab", props: { pattern: "gridx" }, caption: "The usual exam sizes are 3 x 3 = 32 and 4 x 4 = 48." },
      {
        type: "callout",
        tone: "fix",
        title: "The x 8 shortcut has a limit",
        text: "Counting the inside lines and multiplying by 8 works only up to 4 x 4. For 5 x 5 it gives 64, but the real count is 72. Use the formula.",
      },
      { type: "text", text: "If slanting lines join the middle points also, it is a NET. Use 2 x n x (n + 3)." },
      { type: "diagram", diagram: "pattern-lab", props: { pattern: "net" }, caption: "Two parts on each side = 20. This is the most common one." },
    ],
  },
  {
    id: "two-corners",
    title: "Lines from two corners",
    blocks: [
      { type: "text", text: "Count only the lines drawn INSIDE. The sides of the big triangle do not count." },
      { type: "diagram", diagram: "pattern-lab", props: { pattern: "two" }, caption: "One line from each corner = 8." },
      {
        type: "points",
        title: "Example: 2 lines and 1 line",
        items: ["Add 1 to each: 2 becomes 3, and 1 becomes 2.", "Multiply: 3 x 2 = 6.", "Multiply by their sum: 6 x (3 + 2) = 30.", "Halve it: 15."],
      },
    ],
  },
  {
    id: "joined",
    title: "Joined figures",
    blocks: [
      { type: "text", text: "Count each block ALONE. Then add only the triangles that CROSS the joint." },
      { type: "diagram", diagram: "pattern-lab", props: { pattern: "boxes" }, caption: "Each X box has 8. Each joint adds 2 big triangles." },
      { type: "diagram", diagram: "count-figure", props: { fig: "star36:tri", title: "Star: box with four wings" } },
      {
        type: "table",
        title: "The star, step by step",
        head: ["Part", "Working"],
        rows: [
          ["Middle box", "8 parts x 2 = 16"],
          ["Four wings", "3 each = 12"],
          ["Across the joint", "2 on each side = 8"],
          ["Total", "36 triangles"],
        ],
      },
      { type: "diagram", diagram: "count-figure", props: { fig: "x22:tri", title: "Four X boxes together" } },
    ],
  },
  {
    id: "no-pattern",
    title: "No pattern? Three smart ways",
    blocks: [
      {
        type: "points",
        title: "Pick one",
        items: [
          "SAME on both sides: count one half, double it, then add the ones on the middle line.",
          "Many lines from ONE point: count all triangles at that point first, then the rest.",
          "Nothing special: count BY SIZE.",
        ],
      },
      { type: "diagram", diagram: "count-figure", props: { fig: "kite:tri", title: "Same on both sides" }, caption: "One half has 8. Double it." },
      {
        type: "diagram",
        diagram: "count-figure",
        props: { fig: "star19:tri", title: "Broken star: start at the inner left point" },
        caption: "Most lines meet at the inner left point. Finish that point first.",
      },
      { type: "diagram", diagram: "count-figure", props: { fig: "circle:tri", title: "Star in a circle" }, caption: "The circle itself makes no triangle." },
    ],
  },
  {
    id: "squares",
    title: "Counting squares",
    blocks: [
      { type: "text", text: "Multiply columns x rows. Make both 1 less and multiply again. Stop at 0. ADD all." },
      { type: "diagram", diagram: "grid-lab", props: { mode: "squares" }, caption: "Pick a size and slide it. Count how many places it fits." },
      {
        type: "table",
        title: "Equal grids to remember",
        head: ["Grid", "Squares"],
        rows: [
          ["2 x 2", "5 in all"],
          ["3 x 3", "14 in all"],
          ["4 x 4", "30 in all"],
          ["5 x 5", "55 in all"],
          ["8 x 8 (chess board)", "204 in all"],
        ],
      },
      {
        type: "callout",
        tone: "trap",
        title: "Do not miss tilted squares",
        text: "One X in a big box makes no new square. But an X in EVERY small box makes tilted squares also: 5 straight + 5 tilted = 10.",
      },
      { type: "diagram", diagram: "count-figure", props: { fig: "x22:sq", title: "X in every box: count the squares" } },
      {
        type: "text",
        text: "For joined grids, count each grid alone, then add the squares that CROSS the joint. A part shared by two grids is subtracted once.",
      },
      { type: "diagram", diagram: "count-figure", props: { fig: "s7:sq", title: "Two grids joined" }, caption: "40 + 14 + 4 that cross the joint = 58." },
    ],
  },
  {
    id: "rectangles",
    title: "Counting rectangles",
    blocks: [
      { type: "text", text: "Sum of the COLUMNS x sum of the ROWS. Squares are counted too, because a square is also a rectangle." },
      { type: "diagram", diagram: "grid-lab", props: { mode: "rectangles" }, caption: "Tap one box, then another. They make one rectangle." },
      { type: "callout", tone: "key", title: "Only rectangles, not squares?", text: "Subtract. In a 4 x 4 grid: 100 rectangles - 30 squares = 70." },
      {
        type: "callout",
        tone: "trap",
        title: "Cross or only touch?",
        text: "The two figures below look the same. In the first, the small flat line STOPS at the standing line = 16. In the second it CROSSES = 22.",
      },
      { type: "diagram", diagram: "count-figure", props: { fig: "r25:rect", title: "The line stops" } },
      { type: "diagram", diagram: "count-figure", props: { fig: "r23:rect", title: "The line crosses" } },
    ],
  },
  {
    id: "past",
    title: "Real RAS questions, solved",
    blocks: [
      { type: "text", text: "Try each one in 72 SECONDS. Then tap Show me." },
      { type: "diagram", diagram: "count-figure", props: { fig: "q51:tri", title: "RAS Pre 2024" }, caption: "No formula here. Count by size." },
      {
        type: "diagram",
        diagram: "count-figure",
        props: { fig: "r21:rect", title: "RAS Pre 2021: squares and rectangles both" },
        caption: "Middle box 9 + small box 9 + tall box 3 = 21.",
      },
      {
        type: "diagram",
        diagram: "count-figure",
        props: { fig: "q33:tri", title: "RAS Pre 2016" },
        caption: "Same on both sides. Count the left, double it, add the middle ones.",
      },
      {
        type: "diagram",
        diagram: "count-figure",
        props: { fig: "s12:sq", title: "RAS Pre 2015: squares" },
        caption: "Middle grid 14 + ends of the cross 4 + corners 8 + outer 1 = 27.",
      },
      {
        type: "diagram",
        diagram: "count-figure",
        props: { fig: "rows-4:rhombus", title: "RAS Pre 2015: rhombuses" },
        caption: "Two small triangles make one rhombus: 18. Bigger ones: 3.",
      },
      { type: "diagram", diagram: "count-figure", props: { fig: "q13:tri", title: "RAS Pre 2013" }, caption: "Three X boxes: 3 x 10 - 2 = 28." },
      {
        type: "points",
        title: "RAS Pre 2024, without a figure",
        items: [
          "8 equal points on a circle. One side of each triangle is a diameter. How many right-angled triangles?",
          "8 points make 4 diameters.",
          "Each diameter can join any of the other 6 points.",
          "4 x 6 = 24.",
        ],
      },
    ],
  },
  {
    id: "game",
    title: "Game and revision card",
    blocks: [
      { type: "diagram", diagram: "count-game", caption: "Level 1: name it. Level 2: count it. Level 3: exam figures." },
      {
        type: "table",
        title: "Revision card",
        head: ["Figure", "Formula", "Numbers to learn"],
        rows: [
          ["Lines from the top", "1 + 2 + 3 ..., x flat lines", "3, 6, 10, 15, 21"],
          ["Lines meet in the centre", "parts x 2", "8, 10, 12, 14, 16"],
          ["One inside another", "4n - 3", "5, 9, 13, 17"],
          ["Cut into rows", "running totals + every second one back", "5, 13, 27, 48, 78"],
          ["Grid + 2 big diagonals", "odd 2(n+1)(n+1), even 2n(n+2)", "16, 32, 48, 72, 96"],
          ["Slanting net", "2n(n + 3)", "20, 36, 56"],
          ["Boxes in a row with X", "10k - 2", "8, 18, 28, 38"],
          ["Squares in a grid", "1 + 4 + 9 + 16 ...", "5, 14, 30, 55, 204"],
          ["Rectangles in a grid", "sum of columns x sum of rows", "9, 36, 100"],
        ],
      },
      {
        type: "points",
        title: "Last check in the exam",
        items: [
          "Is any line MISSING in a corner?",
          "Does the line CROSS or only touch?",
          "Did you count the BIGGEST one?",
          "Are two options only 1 apart? Count once more by size.",
        ],
      },
    ],
  },
];
