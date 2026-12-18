import { describe, it, expect } from "vitest";
import fs from "node:fs";
import { questions } from "../src/data/questions";
import { checkAnswer } from "../src/logic/answerChecker";

const q = id => questions.find(x => x.id === id);
const blank = { input: "", input2: "", input3: "", selected: null, yesNo: null };
const ask = (id, a) => checkAnswer(q(id), { ...blank, ...a }).correct;
const r2 = x => Math.round(x * 100) / 100;

describe("paper structure", () => {
  it("is worth 45 marks, 15 per activity", () => {
    const tot = sec => questions.filter(x => x.sec === sec).reduce((t, x) => t + x.marks, 0);
    expect(tot("2")).toBe(15);
    expect(tot("3")).toBe(15);
    expect(tot("4")).toBe(15);
  });
  it("has unique ids and every picture exists", () => {
    expect(new Set(questions.map(x => x.id)).size).toBe(questions.length);
    for (const x of questions) if (x.imgSrc) expect(fs.existsSync("public/" + x.imgSrc), x.imgSrc).toBe(true);
  });
});

describe("answers recomputed independently", () => {
  it("2a plot area", () => {
    const area = 15.6 * 11.4 - 0.5 * (15.6 - 9.6) * (11.4 - 6.9);
    expect(r2(area)).toBe(164.34);
    expect(ask("2a", { input: "164.34" })).toBe(true);
    expect(ask("2a", { input: "164.3 m2" })).toBe(true);
    expect(ask("2a", { input: "177.84" })).toBe(false);
  });
  it("2b cheapest compost (brute force over bag combinations)", () => {
    const vol = 3.14 * 3 * 2 * 0.75;
    expect(r2(vol)).toBe(14.13);
    let best = Infinity;
    for (let a = 0; a < 30; a++) for (let b = 0; b < 30; b++)
      if (a * 0.8 + b * 2.0 >= vol) best = Math.min(best, a * 58 + b * 128);
    expect(best).toBe(942);
    expect(ask("2b", { input: "£942" })).toBe(true);
    expect(ask("2b", { input: "954" })).toBe(false);
  });
  it("2c inverse proportion", () => {
    expect((4 * 9) / 6).toBe(6);
    expect(ask("2c", { input: "6" })).toBe(true);
    expect(ask("2c", { input: "13.5" })).toBe(false);
  });
  it("2d leek bed rows and plants (brute force)", () => {
    const rows = Math.floor((300 - 80) / 60) + 1;
    const per = Math.floor((500 - 80) / 40) + 1;
    expect([rows, per]).toEqual([4, 11]);
    expect(ask("2d", { input: "4", input2: "11" })).toBe(true);
    expect(ask("2d", { input: "11", input2: "4" })).toBe(false);
  });
  it("2e tomato means, choice and pounds", () => {
    const m = [3.2, 2.8, 3.5, 3.1, 3.4], s = [3.6, 2.9, 3.4, 3.7];
    const mean = a => a.reduce((t, x) => t + x, 0) / a.length;
    expect(r2(mean(m))).toBe(3.2);
    expect(r2(mean(s))).toBe(3.4);
    expect(mean(s) > mean(m)).toBe(true);
    expect(r2(mean(s) * 15 * 2.2)).toBe(112.2);
    expect(ask("2e-i", { selected: "Sungold" })).toBe(true);
    expect(ask("2e-i", { selected: "Moneymaker" })).toBe(false);
    expect(ask("2e-ii", { input: "112.2" })).toBe(true);
    expect(ask("2e-ii", { input: "51" })).toBe(false);
  });
  it("3a median", () => {
    const d = [27, 31, 24, 29, 33, 28, 26].sort((a, b) => a - b);
    expect(d[3]).toBe(28);
    expect(ask("3a", { input: "28" })).toBe(true);
    expect(ask("3a", { input: "29" })).toBe(false);
  });
  it("3b claim vs line of best fit", () => {
    expect(568 * 3 / 4).toBe(426);
    const pts = [[8,110],[15,205],[22,320],[26,365],[35,500],[42,600]];
    const n = pts.length, sx = pts.reduce((t,p)=>t+p[0],0), sy = pts.reduce((t,p)=>t+p[1],0);
    const sxx = pts.reduce((t,p)=>t+p[0]**2,0), sxy = pts.reduce((t,p)=>t+p[0]*p[1],0);
    const m = (n*sxy - sx*sy)/(n*sxx - sx**2), c = (sy - m*sx)/n;
    const at30 = m*30 + c;
    expect(at30).toBeGreaterThan(410); expect(at30).toBeLessThan(445);
    expect(ask("3b-i", { input: "426" })).toBe(true);
    expect(ask("3b-ii", { input: "425" })).toBe(true);
    expect(ask("3b-ii", { input: "300" })).toBe(false);
    expect(ask("3b-iii", { yesNo: "Yes" })).toBe(true);
    expect(ask("3b-iii", { yesNo: "No" })).toBe(false);
  });
  it("3c reverse percentage", () => {
    expect(r2(420 / 0.84)).toBe(500);
    expect(ask("3c", { input: "500" })).toBe(true);
    expect(ask("3c", { input: "487.2" })).toBe(false);
  });
  it("3d probability", () => {
    const t = [14, 9, 11, 16];
    expect(t.reduce((a, b) => a + b)).toBe(50);
    for (const good of ["16/50", "8/25", "0.32", "32%", " 16 / 50 "]) expect(ask("3d", { input: good }), good).toBe(true);
    for (const bad of ["9/50", "16/100", "0.16"]) expect(ask("3d", { input: bad }), bad).toBe(false);
  });
  it("3e fruit cooler cost", () => {
    const orange = 8 * 5 / 8 / 0.1, lime = 8 * 3 / 8 / 0.03;
    expect([Math.round(orange), Math.round(lime)]).toEqual([50, 100]);
    expect(r2(Math.round(orange) * 0.35 + Math.round(lime) * 0.22)).toBe(39.5);
    expect(ask("3e", { input: "39.50" })).toBe(true);
    expect(ask("3e", { input: "£39.5" })).toBe(true);
    expect(ask("3e", { input: "40" })).toBe(false);
  });
  it("3f percentage increase", () => {
    expect(Math.round((5 / 35) * 1000) / 10).toBe(14.3);
    expect(ask("3f", { input: "14.3" })).toBe(true);
    expect(ask("3f", { input: "12.5" })).toBe(false);
  });
  it("4a circle on grid", () => {
    expect(ask("4a", { input: "3", input2: "-2", input3: "2" })).toBe(true);
    expect(ask("4a", { input: "3", input2: "2", input3: "2" })).toBe(false);
    expect(ask("4a", { input: "-2", input2: "3", input3: "2" })).toBe(false);
  });
  it("4b cylinder", () => {
    expect(Math.round(3.14 * 4 * 0.9 * 10) / 10).toBe(11.3);
    expect(ask("4b", { input: "11.3" })).toBe(true);
    expect(ask("4b", { input: "11.304" })).toBe(true);
    expect(ask("4b", { input: "10.1" })).toBe(false);
  });
  it("4c tins of paint", () => {
    const area = 4 * 3.14 * 0.7 ** 2;
    expect(Math.ceil((area * 250) / 400)).toBe(4);
    expect(ask("4c", { input: "4" })).toBe(true);
    expect(ask("4c", { input: "3.85" })).toBe(false);
    expect(ask("4c", { input: "3" })).toBe(false);
  });
  it("4d projector choice", () => {
    const T = { P: 1.6, Q: 1.9, R: 2.2 };
    const best = Object.keys(T).sort((a, b) => Math.abs(6.4 / T[a] - 3.2) - Math.abs(6.4 / T[b] - 3.2))[0];
    expect(best).toBe("Q");
    expect(ask("4d", { selected: "Q" })).toBe(true);
    expect(ask("4d", { selected: "R" })).toBe(false);
  });
  it("4e and 4f curtains", () => {
    expect(1 + 3 / 8).toBe(1.375);
    expect(ask("4e", { input: "1.375" })).toBe(true);
    const width = 8.4 * 1.375, widths = Math.ceil(width / 1.4);
    expect(r2(width)).toBe(11.55);
    expect(widths).toBe(9);
    expect(r2(widths * 5.8)).toBe(52.2);
    expect(ask("4f", { input: "52.2" })).toBe(true);
    expect(ask("4f", { input: "46.4" })).toBe(false);
  });
});
