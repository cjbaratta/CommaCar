---
title: "Why Your Car Might Not Work With openpilot: A Friendly Guide to Compatibility"
date: 2026-05-01T17:38:00.000-05:00
description: "Learn six reasons your car may lack openpilot support, from missing factory options to changes in steering hardware between model years."
category: Guide
readingTime: 8 min read
---
If you’ve ever skimmed [comma’s compatibility list](https://comma.ai/vehicles) and noticed your car missing — or only some trims and model years included — you’ve probably wondered why. The short answer is that openpilot talks to the same computers that your factory lane-keep and cruise systems use. If those computers don’t speak the right language, or the car won’t accept the commands, openpilot can’t do its job. Below is a tour of six reasons cars get left off the list.

## 1. CAN Bus vs. FlexRay: A Language Barrier

Modern cars are rolling networks of small computers (ECUs) that gossip with each other over an internal “bus.” One of the most common is CAN, short for Controller Area Network. That's the language openpilot hardware speaks.

Picture yourself going around a bend. The car already knows how fast the wheels are turning and how far you've turned the steering wheel. Those readings travel around the car as little messages. Your dashboard might use one of them to show your speed. A steering controller might use the same information to decide how much help to give you.

For openpilot to steer through that bend, it has to understand the readings *and* be able to send a steering request the car will accept. Two cars can both use CAN and still disagree on what a particular message means. That's part of the work involved in adding support for a new model, often called a “port.”

Some cars use a different network, such as FlexRay, for functions openpilot would need to control. You can’t tell which one a car uses for steering by looking at the badge. Take Audi. [Comma lists several Audis](https://comma.ai/vehicles#audi), including the 2014–2019 A3 with Adaptive Cruise Control and Lane Assist. That doesn't tell you anything about an A6 sitting next to it.

## 2. Can the Car Steer and Slow Down?

openpilot doesn't bolt new actuators onto your steering rack or brake calipers. It relies on the control interfaces already in your car.

There's a pretty big difference between a car that beeps when you drift over a line, one that nudges you back and one that can keep applying steering assistance through a long curve. A lane departure warning tells you the car can spot the line. It tells you very little about what the steering rack can do.

Even on a supported car, there's a limit to how much force the electric power steering will apply. That's why [comma's chart](https://docs.comma.ai/cars/) has separate columns for steering at low speeds and steering through tighter turns. Always be ready to take over.

Adaptive Cruise Control (ACC) and Lane Keeping Assist (LKAS) are promising clues. But even cars with both features can work differently. On a 2021 RAV4, openpilot can manage acceleration and braking. On a 2022 RAV4 running the regular release, Toyota's factory ACC handles speed. Our [openpilot 1.0 guide](/blog/openpilot-1-0-what-changes-for-drivers) explains how to read the ACC column.

### What Does That Feel Like in Traffic?

Say you're doing 55 mph and traffic ahead of you slows to a crawl. Here's how three [supported US cars](https://github.com/commaai/openpilot/blob/v1.0/docs/CARS.md) compare.

| Vehicle | Lane centering | ACC can't accelerate below | Automatic resume |
|---|---|---|---|
| 2017–2019 Corolla sedan | All speeds | 19 mph | No |
| 2020–2022 Corolla sedan | All speeds | No minimum | Yes |
| 2021–2026 Honda Odyssey | 43 mph and up | No minimum | Yes |

In the Odyssey, you'll be steering long before the traffic jam comes to a stop. The older Corolla is almost the reverse. Steering assistance can keep working as traffic slows, but you're responsible for getting the car moving again. That 19 mph figure tells you when cruise can *accelerate*. It doesn't tell you when the car will stop braking.

## 3. Unsupported Model Years: Same Badge, Different Brain

It is common to see a model supported in 2019 but not in 2017, or supported through 2022 and then dropped in 2023. Three things drive this:

- **Hardware revisions.** Manufacturers quietly swap ECUs, radar units, or cameras mid-generation. The 2022+ VW MQB cars, for example, may use a combined CAN gateway and BCM that requires a different harness than earlier models.
- **CAN FD migration.** Some newer cars use a faster version of CAN. The [comma 3X](https://blog.comma.ai/comma3X/) added built-in CAN FD support, so the device you're buying secondhand matters, too.
- **New message requirements.** Some newer Toyotas check messages differently. That can change whether the standard openpilot release will work, even if the car has all the driver-assistance features you were looking for.

For example, a 2020 RAV4 Hybrid is on the regular list. The 2021–2023 RAV4 Prime and 2021–2026 Sienna are marked **Custom** in [comma’s vehicle integration guide](https://github.com/commaai/opendbc/blob/master/docs/CARS.md). Those entries won't work with the standard release. The 2023–2025 bZ4X is listed as incompatible.

### Can a Software Update Really Make a Difference?

It can. When you plug in a comma device, openpilot has to [figure out what car it's in](https://github.com/commaai/opendbc/blob/master/opendbc/car/car_helpers.py). One clue is the combination of software versions on the car's computers. You'll often see this identification process called *fingerprinting*.

In [openpilot 1.0](https://blog.comma.ai/1.0release/), for example, contributors added recognition for new power steering firmware on the Tesla Model 3 and Model Y. An update from Tesla had left some cars falling back to dashcam mode. Same steering wheel, same camera, same model year, different answer from one of the computers.

## 4. Regional Differences: Same Car, Different Market

A car sold in the U.S., Europe, Japan and China can have different firmware, assistance packages and even a different platform depending on where it was sold. [Comma’s footnotes](https://docs.comma.ai/cars/) are full of examples.

- The **Ford Focus** is supported only in the **Mk4 (C519)** sold in Europe, China, Taiwan, and Australasia — *not* the Mk3 (C346) sold in the Americas and Southeast Asia.
- The **VW Passat** entry refers only to the **MQB-based European B8 Passat**, *not* the NMS Passat sold in the U.S., China, and the Middle East.
- The **Škoda Kamiq** is supported except in China, where it is built on the older PQ34 platform.
- For non-U.S. **Subarus**, comma specifically calls for EyeSight with Lane Keep Assistance.
- The 2019 Honda Civic 1.6L Diesel sedan (a European/Asian variant) does not get automated lane centering below 12 mph, while gas-engine North American Civics do.

Shopping for an import? Find out which market the car was originally built for. The country where it's registered today only tells you where it ended up.

## 5. Security Gateways: The Digital Deadbolt

A gateway controls which messages can pass between parts of the car's network. Where a harness plugs in matters, and two cars from the same manufacturer can have very different setups.

Remember that Audi A3? Its [J533 harness](https://docs.comma.ai/cars/) plugs into the gateway under the dashboard, just above the steering column. If you followed our [Corolla installation guide](/blog/install-openpilot-toyota-corolla), you'd be pulling trim off behind the rearview mirror instead.

There's another wrinkle. Some cars check that a message came from an authorized computer before acting on it. Being able to read the steering angle on one of those cars doesn't mean the car will accept a request to turn the wheel.

Take a **2019–2024 Ram 1500** and a **2019–2021 Jeep Grand Cherokee**. Both are on [comma’s chart](https://comma.ai/vehicles) with adaptive cruise control. One calls for the Ram harness, the other for FCA. For a 2021–2023 gas Chrysler Pacifica, all trims qualify. Switch to the Pacifica Hybrid and you'll need to verify ACC.

If you're shopping for a Wrangler or a Charger, neither appears on that chart. Buying an extra cable won't turn an unlisted car into a supported one. Stick to the parts and [installation instructions](https://comma.ai/setup) for the exact vehicle.

## 6. Trims Without the Required Hardware

Even when a model appears on the supported list, the *specific trim* can matter enormously. Sometimes the feature you need was a standalone option, and a perfectly good car gets overlooked because the listing didn't mention it.

Examples are easy to find:

- On the **2016 Honda Civic sedan**, Honda Sensing was standard on Touring. [Honda also offered it](https://hondanews.com/en-US/releases/new-videos-demonstrate-benefits-of-honda-sensing-advanced-safety-and-driver-assistive-technologies-in-the-2016-honda-civic) on LX, EX, EX-T and EX-L. Look for the package.
- The **2022–2023 Bolt EV** needs 2LT with the Adaptive Cruise Control package. The **Bolt EUV** from those years needs Premier or Premier Redline **without Super Cruise**. That one extra letter changes the whole shopping list.
- On Toyota Camry four-cylinder L, LE and SE cars without Full-Speed Range Dynamic Radar Cruise Control, [comma notes a 28 mph cutoff](https://docs.comma.ai/cars/).
- On a **2021–2023 Hyundai Elantra**, look for Smart Cruise Control (SCC). A listing that says “cruise control” leaves that question wide open.

## “I Found My Car on GitHub. Am I Good to Go?”

Look at the last column in [comma's integration guide](https://github.com/commaai/opendbc/blob/master/docs/CARS.md). It includes cars at several different stages of development.

- **Upstream** is the one I'd shop for. Look up the car on the regular compatibility chart to check equipment, speed limits and parts.
- **Under Review** means the code is in, but testing and review are still pending. Wait for release support before spending money.
- **Dashcam mode** means the device can recognize the car, but driving assistance won't engage. A 2019–2023 Jeep Cherokee with ACC falls into this group. The 2019–2021 *Grand* Cherokee with ACC is upstream.
- **Community** means owners or developers have gotten it working outside the main project. The 2023–2025 Acura Integra is one example.
- **Custom** means there's extra work beyond a standard installation, as with the Sienna above. If you want to order a kit and follow the usual setup guide, cross those cars off your list.

## The Big Picture

Two listings can have the same year, model, trim and asking price. If only one has the package you need, a photo of the window sticker can save you a wasted Saturday. Match it to the exact year, market and equipment on [comma's chart](https://comma.ai/vehicles), then take our [used-car checklist](/blog/used-car-buying-checklist-for-openpilot-shoppers) along for the test drive.

> **Shopping for an openpilot-compatible car?** Use the [PilotCompatible vehicle finder](/) to compare US model years, factory equipment and harnesses, then search listings near you.
