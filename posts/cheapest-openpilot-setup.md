---
title: "The Cheapest Path to an openpilot Setup"
date: 2026-05-15T00:00:00.000Z
description: "What a comma four costs with the harness, how to check a used car and what to budget if you're starting from scratch."
category: Buyer's Guide
readingTime: 9 min read
---

## What Is openpilot, and Why Does It Matter?

openpilot is an open-source driver assistance system developed by comma.ai. On supported cars it helps steer within the lane. Some cars keep their factory adaptive cruise control (ACC), while others let openpilot manage the gas and brakes. On those cars, [openpilot 1.0's Autospeed](/blog/openpilot-1-0-what-changes-for-drivers) can slow for curves and respond to red lights. You're still responsible for supervising every move.

Already own a compatible car? The short answer is **$999 before tax** for a new comma four with the right harness, as of December 22, 2026. Install it yourself and you can skip the monthly subscription.

Need to buy a car, too? That's where the real cost math starts.

---

## The Hardware: comma four

The current device is the **comma four**, released at COMMA_CON 2025. It packs the same compute and sensor suite as its predecessor (the comma 3X) into a package one-fifth the size, making it far less obtrusive on your windshield. Key specs:

- **Processor:** Qualcomm Snapdragon 845 MAX (custom-cooled for quiet, sustained performance)
- **Display:** 1.9-inch OLED
- **Cameras:** Triple-camera 360° vision system
- **Connectivity:** Built-in Wi-Fi and LTE for over-the-air software updates
- **Price** — [$999 with the car harness](https://comma.ai/shop/comma-four)
- **Warranty:** 1-year limited hardware warranty
- **Trial period:** 30-day money-back guarantee

There are no ongoing subscription fees for openpilot — the software is free and open-source. The comma four does include one free month of *comma prime*, which adds a year of cloud video storage if you want it, but it's entirely optional.

A secondhand comma 3X can save you money if the right harness, cable and mount come with it. Ask for the original order details if you're counting on [remaining warranty coverage](https://comma.ai/support/warranty). If you're upgrading, the [comma four order page](https://comma.ai/shop/comma-four) shows $999 due up front and $699 after a $300 trade-in credit. Check the final amount with your harness selected.

---

## The Harness: What's Included?

The comma four connects to your car's CAN network through a vehicle-specific harness. On many cars it plugs in behind the rearview mirror. On some, the connection is down by the steering column.

**Buying new?** Choose your exact car when you order. The harness is already in that $999 price. There's a $50 discount if you have the right harness and opt out.

**Buying used or switching cars?** The [comma shop](https://comma.ai/shop) lists a separate harness for $99 and a connector for $50. Check which parts you can reuse before buying either. A used device with a missing harness needs to be at least $99 cheaper just to break even on that part.

### How Cheap Is That Used 3X, Really?

Say a seller wants $700 for a 3X that came out of a Civic. You're putting it in a Corolla. The seller has the cable and power accessories, but the old mount is still stuck to their windshield.

| What you'll need | Example cost |
|---|---:|
| Used comma 3X | $700 |
| Complete Corolla harness | $99 |
| Replacement mounts | $20 |
| **Total** | **$819** |

You've saved **$180** over a new comma four. If the seller has the right parts to reuse and you only need the $50 connector, your savings go up another $49. Missing a cable? [Price it separately](https://comma.ai/shop) before making an offer.

I'd ask for a photo of everything laid out on a table, including the label on the connector. Even “came out of a Civic” leaves a pretty big question unanswered. The [2019–2021 Civic sedan takes Honda Bosch A, while the 2022 takes Bosch B](https://docs.comma.ai/cars/).

Ask for the original order number and the email tied to it, too. You'll need both to use any remaining standard warranty. On a device that's already out of warranty, I'd want to see it power up and check the screen, camera lenses and cable connections in person.

Comma estimates about 15 minutes for a typical [installation](https://comma.ai/setup). Give yourself a little extra time on your first one, especially if you want to tuck the cable neatly behind the trim. Our [Corolla walkthrough](/blog/install-openpilot-toyota-corolla) covers what happens between opening the box and that first calibrated drive.

---

## The Car: This Is Where You Actually Spend the Money

This is the critical decision that most openpilot guides underplay. The hardware is the *smaller* part of the budget for most buyers.

### Does Your Current Car Work?

Start with [comma's compatibility chart](https://comma.ai/vehicles). A few gotchas are worth checking before you price the hardware.

- **Trim matters.** The 2021 Civic sedan qualifies across trims, including LX. A 2022 Bolt EV needs both the 2LT trim and the Adaptive Cruise Control package.
- **Year cutoffs are sharp.** The US Corolla sedan runs through 2022. Don't assume a 2023 will work just because the dashboard looks familiar.
- **Check the model, even within a brand.** Some Audis qualify, including the 2019–2024 Q3 with ACC and Lane Assist. Plenty of others don't.
- **Check the release.** A car labeled Custom in [comma's integration guide](https://github.com/commaai/opendbc/blob/master/docs/CARS.md) won't work out of the box with the standard release.

If your current car is on the supported list with the right trim, you're done here. Buy the device and harness and skip the next section.

### "I Need to Buy a Car Anyway": The Smart Play

If you're in the market for a used car and openpilot compatibility is a priority, this is where you can engineer a genuinely cheap all-in setup. The strategy is simple: **target compatible used cars that are common, reliable, and cheap to insure and maintain.**

Here are six cars I'd look at first. The prices are **2026 Kelley Blue Book private-party estimates** for the specific trims linked below. Mileage, condition and your ZIP code can move those numbers quite a bit. An optional package may cost extra, so check the window sticker against [comma's supported-car table](https://docs.comma.ai/cars/) before you make an offer.

| Used car | Example price | What to look for |
|---|---:|---|
| [2020 Toyota Corolla LE sedan](https://www.kbb.com/toyota/corolla/2020/) | $13,250 | All 2020–2022 sedan trims get openpilot speed control and automatic resume |
| [2019 Honda Civic LX sedan](https://www.kbb.com/honda/civic/2019/?bodystyle=sedan) | $13,700 | All 2019–2022 sedan trims qualify. The 2022 gets all-speed centering and a different harness |
| [2021 Hyundai Elantra Limited](https://www.kbb.com/hyundai/elantra/2021/) | $13,650 | Look for Smart Cruise Control (SCC) on 2021–2023 cars. Factory ACC handles speed on the standard release |
| [2022 Kia Forte GT-Line](https://www.kbb.com/kia/forte/2022/) | $14,150 | Verify SCC even on a GT-Line. The 2022 gains automatic resume over the 2019–2021 cars |
| [2018 Honda CR-V EX](https://www.kbb.com/honda/cr-v/2018/) | $16,100 | Look for Honda Sensing. The 2018–2022 gas model loses lane centering below 15 mph |
| [2021 Toyota Camry LE](https://www.kbb.com/toyota/camry/2021/) | $16,450 | Check for full-speed radar cruise. On 2018–2021 four-cylinder L, LE and SE cars without it, openpilot only works above 28 mph |

**My pick for a bumper-to-bumper commute?** The Corolla. You don't have to hunt down an option package, and you get both steering and speed assistance all the way down to a stop. If you regularly load up a stroller and a week's worth of groceries, I'd spend some time with the CR-V instead. Its cruise control can resume automatically even though you'll be doing the steering yourself in crawling traffic.

The Forte is a good example of when I'd pay a little more for a newer car. A 2021 with SCC can help steer at low speeds, but ACC can't accelerate below 6 mph and there's no automatic resume. A 2022 with SCC drops that threshold to zero and adds auto resume. If you drive 40 miles of open interstate every day, you might happily pocket the difference.

At the Elantra's example price you're looking at **$14,649** with the new device, before taxes, registration and repairs. Compare that with the other picks in our [under-$20,000 guide](/blog/best-budget-openpilot-cars-20000).

> **Shopping for an openpilot-compatible car?** Use the [PilotCompatible vehicle finder](/) to compare US model years, factory equipment and harnesses, then search listings near you.

### "I Want to Make My Current Car Work": The Harder Path

Community projects sometimes support additional cars, and the [comma shop](https://comma.ai/shop) offers custom car ports. Before you count on a community project, find out who maintains it, which hardware it runs on and how recently someone tested your model year. You'll be relying on that project's updates and troubleshooting help.

Hiring comma to do the work is a much bigger undertaking. You have to supply the car, and the service is aimed at preproduction and nonproduction vehicles. That's a lot to take on because the cheaper of two used cars on the lot happens to be missing adaptive cruise.

If you want a daily driver, I'd wait for a standard release or shop for another car. A bargain on the wrong trim gets expensive in a hurry.

---

## Insurance and Warranty Reality

### Your Car Warranty

The [FTC explains](https://consumer.ftc.gov/articles/auto-warranties-and-auto-service-contracts) that using aftermarket parts alone doesn't void a vehicle warranty. If a part or its installation causes damage, coverage for that damage can be denied. Follow the setup guide, keep your receipts and read the warranty for your car.

### Car Insurance

[Comma recommends asking your insurer directly](https://comma.ai/support). Before you spend the money, explain what you're installing and ask whether you need to report the modification, whether it affects your premium and whether the device itself would be covered. Get the answer in writing.

One question I'd ask specifically is, “If someone breaks a window and takes the device, which part of my policy would cover it, and what's the deductible?” A $500 deductible, for example, would leave you paying about half the price of a new setup even if the whole kit qualified for replacement.

You're still the driver. Keep watching the road and be ready to take over immediately.

---

## Ongoing Costs: What's Actually Free

One of openpilot's genuine advantages over competing systems is its ongoing cost structure:

- **openpilot software** — Free, with over-the-air updates.
- **[comma prime](https://comma.ai/connect)** — Optional. The US plan is $24 a month, or $14 for Lite without data. Check trial renewal terms if you sign up.
- **Hardware** — A one-year limited warranty is included. [commacare](/blog/commacare-warranty-announced) can extend that for eligible subscribers.
- **Switching cars** — Budget for any harness parts you'll need for the next one.

Moving between two cars in the family? If you want to leave a complete harness and a mount in each, budget another **$119** at the shop prices above. Check the parts list for the second car before you order, especially if you want to leave the power cable tucked away in each one.

Comparing this with [Tesla or Super Cruise](/blog/openpilot-vs-tesla-autopilot-vs-gm-super-cruise)? Check how many months are included with the car and what you'd pay after that. You can run openpilot without either Prime plan.

---

## The Total Budget Breakdown

Here's how the math works if you find a compatible used car for $13,000–$15,000.

| Item | Budget Option | Notes |
|---|---|---|
| **Compatible used car** | $13,000–$15,000 | Example budget for a 2021 Elantra with SCC |
| **comma four** | $999 | New from comma.ai |
| **Car harness** | Included | Select the correct one at checkout |
| **Installation** | $0 | DIY |
| **openpilot software** | $0 | No subscription required |
| **Subtotal** | **$13,999–$15,999** | Before taxes, fees, inspection and repairs |

Already have the car? The same DIY setup starts at **$999** before tax.

---

## Tips Before You Buy

- **Get the window sticker.** Look for the exact equipment named in the compatibility chart.
- **Check the speed limits.** If your commute is mostly stop-and-go, automatic resume may matter more than heated seats.
- **Price the whole kit.** Include any missing hardware when comparing used devices.
- **Watch the calendar.** The [30-day trial](https://comma.ai/shop/comma-four) starts on delivery. Have the car ready so you can try the setup on your actual commute.

---

## The Bottom Line

If the car in your driveway already qualifies, that's your cheapest starting point. If you're shopping anyway, get the window sticker before you negotiate. Spending five minutes checking for an option can save you thousands of dollars on the wrong car.
