"use strict";
const assert = require("node:assert/strict");

function* partitions(n, label = [0], count = 1) {
  if (label.length === n) {
    yield label;
    return;
  }
  for (let next = 0; next <= count; next++) {
    yield* partitions(n, [...label, next], Math.max(count, next + 1));
  }
}

function allMeetOrders(n) {
  const candidates = [];
  for (let x = 0; x < n; x++) {
    for (let y = x + 1; y < n; y++) candidates.push([x, y]);
  }
  const orders = [];
  for (let mask = 0; mask < 2 ** candidates.length; mask++) {
    const le = Array.from({length: n}, (_, x) =>
      Array.from({length: n}, (_, y) => x === y));
    for (const [i, [x, y]] of candidates.entries()) {
      if ((mask & (1 << i)) !== 0) le[x][y] = true;
    }
    let valid = true;
    for (let x = 0; x < n; x++) {
      for (let y = x + 1; y < n; y++) {
        for (let z = y + 1; z < n; z++) {
          if (le[x][y] && le[y][z] && !le[x][z]) valid = false;
        }
      }
    }
    if (!valid) continue;
    const meet = Array.from({length: n}, () => Array(n));
    for (let x = 0; x < n && valid; x++) {
      for (let y = x; y < n && valid; y++) {
        const common = le.map((row, z) => row[x] && row[y] ? z : -1).filter(z => z >= 0);
        const greatest = common.at(-1);
        if (greatest === undefined || !common.every(z => le[z][greatest])) valid = false;
        else meet[x][y] = meet[y][x] = greatest;
      }
    }
    if (valid) orders.push({le, meet});
  }
  return orders;
}

function diagonalOrders(le, meet) {
  const n = le.length;
  let chain = [];
  let antichain = [];
  for (let mask = 1; mask < 2 ** n; mask++) {
    const set = le.map((_, x) => x).filter(x => mask & (1 << x));
    const comparable = (x, y) => le[x][y] || le[y][x];
    if (set.length > chain.length && set.every(x => set.every(y => comparable(x, y)))) chain = set;
    if (set.length > antichain.length && set.every(x => set.every(y => x === y || !comparable(x, y)))) antichain = set;
  }
  const bottom = le.findIndex(row => row.every(Boolean));
  const chainThresholds = chain.filter(x => x !== bottom);
  const thresholds = antichain.length > Math.max(1, chainThresholds.length)
    ? antichain : chainThresholds;
  assert(thresholds.length + 1 >= Math.sqrt(n));
  const signatures = new Set();
  const relations = [];
  for (let mask = 0; mask < 2 ** thresholds.length; mask++) {
    const relation = le.map((row, x) => row.map((order, y) => order &&
      thresholds.every((a, i) => !(mask & (1 << i)) || le[a][x] === le[a][y])));
    for (let x = 0; x < n; x++) assert(relation[x][x]);
    const pairs = relation.flatMap((row, x) =>
      row.flatMap((present, y) => present ? [[x, y]] : []));
    for (const [x, y] of pairs) {
      for (const [u, v] of pairs) assert(relation[meet[x][u]][meet[y][v]]);
    }
    const signature = relation.flat().map(Number).join("");
    assert(!signatures.has(signature));
    signatures.add(signature);
    relations.push(relation);
  }
  return relations;
}

let semilattices = 0;
let congruences = 0;
let compatibleRelations = 0;
for (let n = 1; n <= 6; n++) {
  for (const {le, meet} of allMeetOrders(n)) {
    semilattices++;
    const distinctMinima = new Set();
    const distinctRelations = new Set();
    for (const label of partitions(n)) {
      const k = Math.max(...label) + 1;
      const quotient = Array.from({length: k}, () => Array(k));
      let compatible = true;
      for (let x = 0; x < n; x++) {
        for (let y = 0; y < n; y++) {
          const z = label[meet[x][y]];
          const old = quotient[label[x]][label[y]];
          if (old !== undefined && old !== z) compatible = false;
          quotient[label[x]][label[y]] = z;
        }
      }
      if (!compatible) continue;
      congruences++;
      const minima = [...new Set(label)].map(group => label.findIndex(x => x === group));
      const key = minima.join(",");
      assert(!distinctMinima.has(key));
      distinctMinima.add(key);
      for (let x = 0; x < n; x++) {
        const smallest = minima[label[x]];
        assert(le[smallest][x]);
        assert(minima.filter(a => le[a][x]).every(a => le[a][smallest]));
      }
      const quotientLe = quotient.map((row, x) => row.map(z => z === x));
      for (const relation of diagonalOrders(quotientLe, quotient)) {
        const lifted = label.map(x => label.map(y => relation[x][y]));
        for (let x = 0; x < n; x++) {
          for (let y = 0; y < n; y++) {
            assert.equal(lifted[x][y] && lifted[y][x], label[x] === label[y]);
          }
        }
        const liftedKey = lifted.flat().map(Number).join("");
        assert(!distinctRelations.has(liftedKey));
        distinctRelations.add(liftedKey);
        compatibleRelations++;
      }
    }
  }
}
console.log(JSON.stringify({semilattices, congruences, compatibleRelations}));

const chainCounts = [];
for (let n = 1; n <= 4; n++) {
  const offDiagonal = [];
  for (let x = 0; x < n; x++) {
    for (let y = 0; y < n; y++) if (x !== y) offDiagonal.push([x, y]);
  }
  let diagonalCount = 0;
  for (let mask = 0; mask < 2 ** offDiagonal.length; mask++) {
    const relation = Array.from({length: n}, (_, x) =>
      Array.from({length: n}, (_, y) => x === y));
    const pairs = relation.map((_, x) => [x, x]);
    for (const [i, [x, y]] of offDiagonal.entries()) {
      if (mask & (1 << i)) {
        relation[x][y] = true;
        pairs.push([x, y]);
      }
    }
    if (pairs.every(([x, y]) => pairs.every(([u, v]) =>
      relation[Math.min(x, u)][Math.min(y, v)]))) diagonalCount++;
  }
  const factorial = Array.from({length: n}, (_, i) => i + 1).reduce((product, x) => product * x, 1);
  assert.equal(diagonalCount, factorial ** 2);
  chainCounts.push(diagonalCount);
}
console.log(JSON.stringify({chainCounts}));
