---
title: "Which 2027 Cars Already Have Official openpilot Support?"
date: 2026-12-29T12:00:00.000-06:00
description: "Two 2027 Hondas appear on comma’s US chart. Compare CR-V Hybrid and HR-V trims, harnesses and prices, and see where the openpilot 1.0 list differs."
category: Buyer's Guide
readingTime: 4 min read
---

**The 2027 Honda CR-V Hybrid and Honda HR-V** are the two US models we found on [comma’s compatibility chart](https://comma.ai/vehicles) when we checked on December 29, 2026. If you’re shopping for a CR-V, keep the word **Hybrid** in your search. The gas-only version has its own entry, and that one ends at 2026.

There’s one more wrinkle before you put down a deposit. Both cars appear on comma’s shopping chart, but only the HR-V has a 2027 entry in the vehicle table that shipped with openpilot 1.0.

## The 2027 Shortlist

| Search the finder | US trims on the chart | Harness | Starting MSRP |
| --- | --- | --- | --- |
| [Honda CR-V Hybrid](/?make=Honda&q=CR-V%20Hybrid&minYear=2027) | All hybrid trims | Honda Bosch C | $36,030 for Sport Hybrid |
| [Honda HR-V](/?make=Honda&q=HR-V&minYear=2027) | All trims | Honda Bosch B | $26,600 for LX |

The links open filtered results in the [PilotCompatible finder](/). Enter your ZIP code and choose a marketplace to see nearby inventory. The prices above are Honda’s starting figures before the $1,550 destination charge, taxes, fees, accessories or comma hardware.

Comma lists lane centering down to a stop and adaptive cruise control that can resume automatically for both models. Those two features can make a slow commute easier. They don’t tell you whether openpilot gets to decide when to slow down for a curve.

## CR-V Hybrid Buyers Have a $230 Decision

Look at [Honda’s 2027 CR-V lineup](https://automobiles.honda.com/cr-v) and you’ll see two trims just $230 apart. The EX-L starts at $35,800. The Sport Hybrid starts at $36,030. Both offer adaptive cruise control and lane keeping, so searching a dealer’s site for those features can turn up both cars.

The deciding line on the window sticker is the engine. The **LX, EX and EX-L** use a 1.5-liter turbo. The **Sport Hybrid, Sport-L Hybrid, TrailSport Hybrid and Sport Touring Hybrid** use Honda’s two-motor hybrid system. Only that second group matches the 2027 CR-V entry.

So why might you find a different answer on GitHub?

- [Comma’s vehicle chart](https://comma.ai/vehicles), dated December 5, lists the CR-V Hybrid through 2027. The [Honda entries in comma’s vehicle database](https://github.com/commaai/opendbc/blob/master/opendbc/car/honda/values.py) also include 2027.
- The [vehicle table bundled with openpilot 1.0](https://github.com/commaai/openpilot/blob/v1.0/docs/CARS.md) ends at 2026 for the hybrid. The [release notes](https://github.com/commaai/openpilot/releases) don’t identify a first stable release for the 2027 CR-V Hybrid.

If openpilot is the reason you’re buying the car, ask [comma support](https://comma.ai/support) to confirm the current stable software recognizes the exact model before you commit. Include the model year, trim and a copy of the window sticker. If you’d prefer a year both lists agree on, [expand the search to include 2026 CR-V Hybrids](/?make=Honda&q=CR-V%20Hybrid&minYear=2026).

## HR-V Buyers Can Start With the LX

The [2027 HR-V](https://automobiles.honda.com/hr-v) is the easier choice to verify. The LX, Sport and EX-L all qualify, and the 1.0 table explicitly includes 2027. If you’re considering the $28,400 Sport just to get openpilot, you can save **$1,800** at list price by choosing the LX.

There’s a footnote worth reading under **ACC**, short for adaptive cruise control. The HR-V row says “openpilot available.” On the standard 1.0 release, Honda still manages acceleration and braking. The option to hand those jobs to openpilot is an alpha feature on development software.

**Enabling that option disables Honda’s collision mitigation braking system**, including automatic emergency braking and forward collision warning. See footnotes 1 and 5 in the [1.0 table](https://github.com/commaai/openpilot/blob/v1.0/docs/CARS.md#footnotes). We’d keep the factory protections and leave that option alone.

## What About a 2027 Carryover?

The gas-only CR-V is a good test case. Comma lists the same Bosch C harness for the 2026 gas model and the 2027 hybrid. Buying that harness for a 2027 EX-L would still be a guess. A matching plug can’t tell you whether the software will recognize the car.

If a seller says “it’s the same as last year,” ask them to show you the exact year and powertrain on the chart. Until it appears, leave it off your openpilot shortlist. And whichever car you choose, [stay ready to steer and brake](https://github.com/commaai/openpilot/blob/master/docs/LIMITATIONS.md), even in stop-and-go traffic.
