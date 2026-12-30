---
title: "What Changed for openpilot Drivers in 2026?"
date: 2026-12-30T12:00:00.000-06:00
description: "How much power comma four saved while parked, which used VW ID.4s gained support and why two RAV4 owners got different results from openpilot 1.0."
category: Explainer
readingTime: 4 min read
---

If you ruled out a used Volkswagen ID.4 in January because you wanted openpilot, it’s worth another look. If you already had a comma four, you might have missed one of the year’s best updates. It does its work while your car is parked.

We went through the [2026 openpilot releases](https://github.com/commaai/openpilot/releases) with one question in mind. Which changes could you get by updating the device on your windshield, and which depended on the car underneath it?

| Release | What changed | Who got it |
| --- | --- | --- |
| March, 0.11.0 | Lower standby power draw | Drivers with a comma four |
| October, 0.11.2 | Volkswagen ID.4 support | Owners of properly equipped 2021–2025 models |
| December, 1.0 | Autospeed became standard | Drivers whose cars let openpilot control acceleration and braking on the regular release |

## March Made a Difference in the Airport Parking Lot

Leave your car at the airport for a week and a small part of your comma four still has a job to do. It listens for the ignition so it can wake the rest of the device when you get back. The car’s 12-volt battery pays for that wait.

In [openpilot 0.11](https://blog.comma.ai/011release/), comma put that controller into a deeper sleep. It shut down parts of the chip that weren’t needed while parked and kept the signals that could wake it up. Comma measured a drop from **225 milliwatts to 52 milliwatts** in standby.

What does that buy you over a seven-day trip? If the device spent all 168 hours in that state, it would draw about **8.7 watt-hours**, down from 37.8. That’s about 29 watt-hours saved while you were away.

The headline 77% reduction applies to the comma four in standby. Your car still powers its own electronics, and the condition of the 12-volt battery matters. You can’t use that percentage to predict how long the car will sit before it needs a jump.

**If you already owned a comma four, a software update was enough.** Comma measured these figures on the four. If you bought your device secondhand, our [history of comma hardware](/blog/the-history-of-comma-hardware-from-eon-to-comma-four) can help you identify which generation you have.

## October Put Five Years of Used ID.4s Back in the Running

Imagine finding a 2021 ID.4 Pro at a good price and a 2024 Pro S that stretches your budget. A forum post from last winter says neither works with openpilot. A newer listing says both do. What changed?

In October, [openpilot 0.11.2 added the 2021–2025 Volkswagen ID.4](https://blog.comma.ai/0112release/). A 2021 Pro with the right equipment now qualifies for the same lane centering down to a stop as the 2024 Pro S. You can keep the older car on your list and weigh the price difference against mileage and battery condition.

Before you make the trip, get the original window sticker. Look under **IQ.DRIVE** for **Adaptive Cruise Control** and **Lane Assist**. Our [ID.4 buying guide](/blog/which-vw-id-4-years-work-with-openpilot) walks through those lines on a real 2021 sticker.

**If you already owned a qualifying ID.4, you could keep the car.** You’d need a supported comma device and the right harness. [Comma’s chart](https://comma.ai/vehicles) lists **VW MEB** for both year groups. If you’re moving a device over from another car, check the harness before reusing it.

## December Changed What Happens When the Lane Clears

You’ve set cruise control to 65 mph. A truck ahead slows to 50, then takes an exit just before the highway bends. With the truck gone, what should your car do with those extra 15 mph?

With [Autospeed in openpilot 1.0](https://blog.comma.ai/1.0release/), the driving model can use the bend ahead to decide how fast to go. It can hold back through the curve and accelerate as the road straightens. The speed you set acts as a ceiling. Until December, drivers needed to opt into Experimental Mode to try that behavior.

One extra word in the **ACC** column of [the 1.0 vehicle table](https://github.com/commaai/openpilot/blob/v1.0/docs/CARS.md) explains why two Toyota owners can have different experiences.

- The **2021 Toyota RAV4** entry says “openpilot.” On this car, the update gave the driving model a say in how quickly you pick up speed again by default.
- The **2022 Toyota RAV4** entry says “openpilot available.” Footnote 1 puts that option on development software. Toyota’s cruise control still makes the decision on the regular release.

**A standard comma four can run Autospeed on a car with openpilot speed control.** It runs the smaller driving model on its own. Buying the [chestnut GPU kit](/blog/is-the-chestnut-gpu-upgrade-worth-it-for-comma-four-owners) won’t change which system controls the pedals in that 2022 RAV4.

If 50 mph already feels too fast for the curve, slow down yourself. [Comma warns](https://github.com/commaai/openpilot/blob/master/docs/LIMITATIONS.md) that steering assistance can reach its limit in a sharp turn and braking can come too late. Keep watching the road and be ready to take over.

Looking at a car for next year? Start with its [exact year and trim](/), then check that ACC column. It’s the quickest way to tell whether a review showing openpilot slowing for a bend applies to the car you’re about to buy.
