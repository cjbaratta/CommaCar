import test from "node:test";
import assert from "node:assert/strict";
import { selectUsVehicles } from "../scripts/us-market.mjs";
import { commaVehicles } from "../src/data/vehicles.js";
import { makes, usVehicles } from "../src/lib/vehicles.js";
import { analyzeListings } from "../src/lib/listings.js";

test("the checked-in database contains only reviewed US rows and years", () => {
  assert.deepEqual(selectUsVehicles(commaVehicles), commaVehicles);
  assert.deepEqual(makes, [...new Set(usVehicles.map(v => v.make))].sort());
  for (const make of ["CUPRA", "MAN", "SEAT", "Škoda"]) assert.ok(!makes.includes(make));
  for (const v of usVehicles) {
    assert.ok(v.years.length);
    assert.equal(v.yearsLabel, v.years.join(", "));
  }
});

test("regional names and unsupported hardware variants cannot return on import", () => {
  const models = [
    ["Volkswagen", "Polo"], ["Volkswagen", "T-Roc"], ["Volkswagen", "Passat"],
    ["Ford", "Kuga"], ["Honda", "Odyssey (Singapore)"], ["Hyundai", "Kona Electric (with HDA II, Korea only)"],
    ["Toyota", "Corolla Cross (Non-US only)"], ["Nissan", "X-Trail"], ["Subaru", "XV"],
    ["Kia", "Ceed"], ["Hyundai", "Azera"], ["Honda", "Freed"], ["Audi", "Q2"],
  ];
  assert.deepEqual(selectUsVehicles(models.map(([make, model]) => ({ make, model, years: [2021] }))), []);
});

test("mixed-market ranges retain US years and source-specific identifiers", () => {
  const row = { id: "volkswagen-e-golf-2014", make: "Volkswagen", model: "e-Golf",
    years: [2014, 2015, 2019, 2020], shopUrl: "original" };
  assert.deepEqual(selectUsVehicles([row]), [{ ...row, years: [2015, 2019], yearsLabel: "2015, 2019" }]);
  const byId = id => usVehicles.find(v => v.id === id);
  assert.deepEqual(byId("honda-cr-v-hybrid-2017").years, [2020, 2021, 2022]);
  assert.deepEqual(byId("ford-explorer-hybrid-2020").years, [2020, 2021, 2022, 2023]);
  assert.deepEqual(byId("volkswagen-golf-alltrack-2015").years, [2017, 2018, 2019]);
  assert.equal(byId("genesis-g70-2018"), undefined);
  assert.ok(byId("genesis-g70-2019"));
});

test("listing checker cannot match removed models to similarly named US models", () => {
  for (const line of ["2019 Honda CR-V Hybrid", "2024 Ford Explorer Hybrid",
    "2020 Ford Escape Plug-in Hybrid", "2019 Volkswagen Golf GTE", "2021 Volkswagen Polo", "2021 Kia K5 Hybrid",
    "2020 Toyota C-HR Hybrid", "2021 Toyota Corolla Cross", "2020 Hyundai Kona Hybrid"]) {
    assert.deepEqual(analyzeListings(line)[0].matches, [], line);
  }
  for (const line of ["2019 Volkswagen Golf GTI", "2021 Volkswagen Arteon R-Line", "2020 Toyota C-HR"]) {
    assert.ok(analyzeListings(line)[0].matches.length, line);
  }
});
