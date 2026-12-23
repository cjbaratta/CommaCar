---
title: Used Car Buying Checklist for openpilot Shoppers
category: Guide
readingTime: 7 min read
date: "2026-05-08T05:00:00.000Z"
description: "Everything you need to verify before buying a used car you plan to run openpilot on — from trim-level gotchas to harness availability "
---
So you've decided to go the openpilot route — smart move. Shopping used gives you plenty of choices, but buying the *wrong* car is a costly mistake. A listing that looks perfect on paper can still fall short because of a missing option, a cracked windshield or a mid-cycle hardware change the seller didn't mention.

This checklist will walk you through everything to verify before you hand over your money.

---

## Before You Even Visit the Car

### ✅ 1. Confirm the Exact Year, Make, Model, and Trim

This is the most critical step. openpilot support is often **trim-specific**, and a one-trim-level difference can mean the difference between full support and a paperweight. For example:
- Some Chevrolet models require a specific trim *without* the Super Cruise package
- Toyota support varies significantly across sub-models and production years
- Honda models from the same year can ship with different camera/radar hardware depending on region

**What to do:**
- Ask for the VIN and get the original window sticker or a dealer build sheet for that car.
- Match the year, body style, powertrain and equipment to the [comma.ai supported vehicles list](https://comma.ai/vehicles) and [openpilot docs](https://docs.comma.ai/cars/).
- Don't rely solely on the listing title. The chart doesn't decode VINs, and sellers sometimes get trim levels wrong.

> **Pro tip** — openpilot [identifies the car automatically](https://comma.ai/support) at startup. Its [matching logic](https://github.com/commaai/opendbc/blob/master/opendbc/car/car_helpers.py) can use firmware and CAN messages, so one unfamiliar firmware version doesn't settle the question. If it can't identify a supported car, it may fall back to dashcam mode.

---

### ✅ 2. Verify the Required Factory Equipment

Adaptive Cruise Control (ACC) and lane assistance are good clues. Check what the chart requires for your exact car, then look for those features by name on the sticker.

- If the chart calls for ACC, ordinary cruise control won't do.
- Lane departure warning alone doesn't confirm the car has lane keeping assistance.
- Look up the exact model even if you've heard a brand is off the table. [Several Audi models](https://comma.ai/vehicles#audi) qualify with ACC and Lane Assist.

**Watch the package names on GM trucks.** A 2020–2021 Chevy Silverado 1500 needs **Safety Package II**. A GMC Sierra 1500 from those years needs **Driver Alert Package II**. Both use the GM harness, but searching for the Chevy package on a GMC sticker could have you passing up a perfectly good truck.

Here's the message I'd send before heading across town.

> Could you send the original window sticker or a dealer equipment printout for this VIN? I'm looking for the exact name of the driver assistance package. If you have a photo of the cruise control buttons on the steering wheel, that would help, too.

Use the photo as a clue, then match the VIN on the paperwork to the one at the base of the windshield when you get there.

---

### ✅ 3. Check Comma Harness Availability

The harness connects your comma device to the car's electronics. Before you buy, pick the exact car in the [comma four shop](https://comma.ai/shop/comma-four) and write down the harness name. One is included with the standard bundle.

If you find an older installation guide that calls for disconnecting a Toyota DSU or GM ASCM, stop and check [today's setup instructions](https://comma.ai/setup). Leave factory safety equipment in place. Read the [vehicle-specific footnotes](https://docs.comma.ai/cars/) too. For example, enabling alpha longitudinal control on certain Hondas disables collision mitigation features, including automatic emergency braking.

---

## At the Dealership or Private Sale

### ✅ 4. Inspect the Windshield and Camera Mounting Area

The comma device mounts near the rearview mirror and uses a forward-facing camera that needs a clear, undamaged view of the road. A compromised windshield is a dealbreaker.

**Look for:**
- Cracks, chips, or deep scratches in the camera's field of view (typically the top-center of the windshield)
- Previous windshield replacements — aftermarket glass can have different tinting or coatings that affect camera performance
- Heated windshields on some Škoda models, which [comma flags](https://docs.comma.ai/cars/) for possible GPS interference
- Obstructions or aftermarket tinting on the upper windshield band

If the windshield was replaced, ask for the glass shop's invoice. Did the manufacturer call for camera calibration afterward? If so, look for a record that it was completed. The factory camera and your new comma device each have their own setup process.

**Also check the mount area** for signs of previous dash cam or GPS installations — adhesive residue, drill holes, or damage to the headliner near the mirror.

---

### ✅ 5. Run a Recall Check

Open safety recalls are common on used vehicles and occasionally affect the very ADAS components openpilot depends on — cameras, radar units, steering modules, and ECUs. An unrepaired recall could mean your car's hardware gets reflashed or replaced after purchase, potentially breaking openpilot compatibility.

**What to do:**
- Enter the VIN at [nhtsa.gov/recalls](https://www.nhtsa.gov/recalls) for the official NHTSA database
- Ask the seller if any open recalls have been addressed and get documentation
- Pay extra attention to any recalls involving the camera, radar, ADAS module, or steering system

---

### ✅ 6. Test Drive the Stock ADAS

Before you commit, test the factory driver assistance features in suitable conditions and follow the owner's manual. Many cars keep their factory ACC with openpilot, and a warning light deserves a diagnosis either way.

**During the test drive:**
- Activate ACC and verify it holds speed and follows the car ahead smoothly
- Engage lane keep/centering and confirm the steering responds
- Check that the ADAS camera isn't throwing warning lights or error messages on the dash
- Drive on a highway if possible — many systems only activate above a minimum speed threshold
- Note any error tones, sudden disengagements, or erratic behavior

If you get a warning, write down the exact message once you're parked. Ask an independent shop to check it during the pre-purchase inspection. I'd want a diagnosis and a written estimate before negotiating a price. A seller's promise that “the comma will fix it” wouldn't cut it.

---

### ✅ 7. Check the CAN Bus Hasn't Been Tampered With

Some modified or fleet vehicles have had aftermarket modules installed (dashcams wired to OBD, trailer brake controllers, remote starters) that can interfere with CAN bus communication. openpilot is sensitive to unusual traffic on the bus.

**Look for:**
- Aftermarket OBD dongles left plugged in
- Wiring that's been run behind the dash or through the firewall
- Evidence of previous telematics or fleet tracking hardware

---

## Before You Buy the Hardware

### ✅ 8. Verify the Return Policy Before Purchasing Your Comma Device

The [comma four's 30-day trial](https://comma.ai/shop/comma-four) starts on delivery. Don't let that window expire before you've confirmed everything works with your specific car. Buy the car first, then order the device.

**Best practice:**
- Order your comma device only after taking possession of the car
- Test the full setup — including fingerprinting, harness fit, and a real drive — well within the 30-day window
- Keep all original packaging until you're confident everything works
- Budget for return shipping. The [US trial terms](https://comma.ai/shop/comma-four) list a $9.99 deduction if you use comma's prepaid return label

Buying a used device with the car? Get the original order number and associated email if you're counting on any [remaining standard warranty](https://comma.ai/support/warranty). Ask the seller about returns separately.

---

## Quick Reference Checklist

| # | Check                                                            | Status |
| - | ---------------------------------------------------------------- | ------ |
| 1 | Confirmed exact year/trim against supported vehicles list        | ☐      |
| 2 | Required factory equipment confirmed on the build sheet | ☐ |
| 3 | Comma harness is available for this specific vehicle             | ☐      |
| 4 | Windshield and camera area inspected — no cracks or obstructions | ☐      |
| 5 | VIN recall check completed via NHTSA                             | ☐      |
| 6 | Stock ADAS test driven and functioning normally                  | ☐      |
| 7 | No aftermarket CAN bus interference found                        | ☐      |
| 8 | Comma device not ordered until car is in hand                    | ☐      |

---

## Best Bets for Used openpilot Shoppers

If you don't have a specific car in mind yet, here are four places I'd start.

- **2020–2022 Toyota Corolla sedan** — All trims, openpilot speed control and automatic resume.
- **2018–2022 Honda Accord** — All trims, with factory ACC on the regular release.
- **2021–2023 Hyundai Elantra** — Look for Smart Cruise Control.
- **2022–2023 Chevrolet Bolt EUV** — Premier or Premier Redline without Super Cruise. Shopping for the smaller Bolt EV? Look for 2LT with the ACC package instead.

**Looking for something a little nicer?** A [2019 Acura ILX](https://docs.comma.ai/cars/) qualifies across trims, but lane centering drops out below 25 mph and ACC can't accelerate below 26 mph. A 2019 Lexus ES or ES Hybrid gives you all-speed steering assistance and automatic resume. If your last five miles are usually the slowest five miles of the day, I'd start with the Lexus.

Compare [more used cars by body type](/blog/best-used-cars-for-openpilot-in-2026-budget-and-premium-picks-by-body-type) if you're still building your shortlist.

---

## Final Thoughts

Buying a used car for openpilot takes a little extra homework. Get the VIN early, match the build sheet to the supported car list, inspect the windshield and test the factory features before you sign anything. It's much easier to ask for a window sticker now than to go car shopping twice.

*Always check* [*comma.ai/vehicles*](https://comma.ai/vehicles) *for the most up-to-date compatibility information, as support is actively expanding.*
