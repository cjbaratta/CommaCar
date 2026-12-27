---
title: "The History of comma Hardware: From EON to comma four"
category: Guide
date: "2026-05-07T05:00:00.000Z"
readingTime: 7 min read
description: "Trace comma.ai hardware from the EON DevKit to comma four. See how cameras and processing power changed and which devices still support openpilot."
---
Over the last decade, comma.ai has gone from a tiny startup experimenting with smartphone-based driver assistance to one of the most influential names in the open-source ADAS world. Their hardware evolution mirrors the growth of openpilot itself: better cameras, more compute, wider car compatibility, and increasingly refined user experiences.

Today, the latest device — the comma four — represents the company’s most polished and consumer-friendly hardware yet. But getting there required several generations of experimentation and iteration.

---

# The Beginning: EON DevKit

It’s easy to mix up the first public release of openpilot in 2016 with the hardware that followed. Comma [announced the EON Dashcam DevKit](https://blog.comma.ai/announcing-the-eon-dashcam-devkit/) on **October 19, 2017**.

At the time, comma’s approach was radically different from that of traditional automotive suppliers. The EON put an Android-based device on your windshield and ran chffrplus, comma’s dashcam software. A separate panda connected over USB to log information from the car.

That distinction matters if you’re looking back at old photos. The phone on the windshield was only part of the setup. The panda gave it a way to talk to the car, and the software kept evolving. [openpilot 0.5](https://github.com/commaai/openpilot/blob/v1.0/RELEASES.md) added a driver monitoring beta in July 2018.

For an enthusiast, the exciting part was seeing just how much a smartphone could do with the right software and a connection to the car.

This laid the foundation for everything that followed.

---

# comma two: The First Mainstream Device

By January 2020, the [openpilot 0.7.1 release notes](https://github.com/commaai/openpilot/blob/v1.0/RELEASES.md) listed support for the comma two. This was the generation that started to feel like a consumer product. [Comma’s own account of that January](https://blog.comma.ai/a-2020-theme-quality/) gives a sense of how quickly things were changing.

The comma two also showed just how hard it was to build hardware that could spend its life on a windshield. Heat, camera performance and reliability all mattered as much as the software. Comma later [wrote about the cost of returns](https://blog.comma.ai/ready-for-growth/) and what it wanted to improve.

---

# comma three: A Major Leap Forward

In [July 2021](https://blog.comma.ai/comma-three-press-release/), the comma three marked a massive redesign and became the foundation for modern openpilot hardware.

Key upgrades included:
- Triple-camera system
- Wide and narrow road-facing cameras
- Dedicated driver monitoring camera
- Dramatically improved thermals
- Much faster compute
- Higher quality OLED display
- Improved GPS and sensors

The triple-camera setup was especially important. One road camera could take in a wide view while the other looked farther down the road. The interior camera gave the driver monitoring system a better view of the person behind the wheel.

Think about the view coming out of a tunnel on a bright afternoon. The road ahead is in direct sunlight while the pavement right in front of you is still in shadow. Comma’s [launch specs](https://blog.comma.ai/comma-three-press-release/) put the 1080p cameras at over 120 dB of dynamic range, allowing them to pick up detail in both parts of that scene. Inside the car, a pair of infrared LEDs helped the driver-facing camera see you at night.

This generation also pushed openpilot further into “end-to-end” machine learning driving models.

For many enthusiasts, the comma three was the first device that felt genuinely futuristic during everyday driving.

---

# comma 3X: Refinement and CAN FD Support

In 2023, comma released the [comma 3X](https://blog.comma.ai/comma3X/) as a refinement of the comma three. It kept the same triple-camera system and compute performance, lowered the price and added built-in CAN FD support through an upgraded panda.

That last change was easy to miss on a spec sheet. For drivers buying a newer car that used CAN FD, it could save them the trouble of adding a separate interface.

Important specs included:
- Snapdragon 845
- 6-inch OLED display
- 128GB storage
- 360° vision system
- 140 dB HDR cameras
- Integrated Red Panda CAN interface

If you’ve ever wondered what a “panda” is doing on that list, it’s the part that talks to the car. Comma put the same STM32H7 microcontroller used in the standalone red panda inside the 3X. This is why two devices with the same Snapdragon processor and nearly identical screens could have different vehicle compatibility.

There was a nice bit of housekeeping under the hood, too. On the three, the panda shared a USB connection with the cellular modem. On the 3X it got its own dedicated connection to the Snapdragon over SPI. The redesign cut down on parts and reduced power draw while parked.

---

# comma four: The Current Generation

The [comma four launched in November 2025](https://blog.comma.ai/comma-four/) and represents comma’s most compact openpilot device to date.

Interestingly, comma focused less on raw compute increases and more on:
- Miniaturization
- Manufacturing scalability
- Faster setup
- Better usability
- Lower cost

According to comma, the comma four packs essentially the same sensor suite and compute capability as the comma 3X into a dramatically smaller package.

Key improvements include:
- Much smaller physical footprint
- New OLED touchscreen UI
- Faster installation process
- No 48-hour mount cure time
- Improved speakers and alerts
- Simplified onboarding
- Refined thermal behavior

Side by side, the first thing you’d notice is the jump from a 6-inch screen on the 3X to **1.9 inches** on the four. The three cameras fit within the footprint of that little screen, with the computer tucked up behind the mirror. Comma turned the speaker toward the cabin so alerts would be easier to hear.

The changes were just as dramatic back at the [San Diego factory](https://blog.comma.ai/comma-four/). Comma says it builds the four with 60% as many parts and half as many assembly steps as the 3X.

At launch, the comma four retailed for $999, with a trade-in program for existing users. The [current order page](https://comma.ai/shop/comma-four) includes a car harness at that price.

---

# What openpilot Can Actually Do

The hardware is only half the story. Look at two Toyota RAV4s parked next to each other, one from 2021 and the other from 2022. Put a comma four in each, and both can help center the car in its lane. Only the 2021 lets openpilot manage speed on the regular release. The 2022 keeps Toyota’s adaptive cruise control.

With [openpilot 1.0](/blog/openpilot-1-0-what-changes-for-drivers), the speed planning that used to live in Experimental Mode became **Autospeed**. On eligible cars it can slow for a bend or respond to a red light. Low-speed steering and automatic resume still depend on [the specific car](https://docs.comma.ai/cars/).

Driver monitoring is part of the package, too. You're still responsible for watching the road and taking over when needed. For a lane change, you check the blind spot and decide when it's safe to signal and nudge the wheel. [Comma’s limitations guide](https://github.com/commaai/openpilot/blob/v1.0/docs/LIMITATIONS.md) explains what the system can miss.

---

# Support for Older Hardware

One of the biggest questions in the community is how comma handles older devices as new hardware launches.

The good news is that comma has historically supported older hardware for fairly long periods.

## Current Support Situation

### comma two

Treat the comma two as legacy hardware if you’re shopping secondhand. Check which software the device can run before assuming a feature from a current review will be there.

### comma three

With [openpilot 0.10](https://blog.comma.ai/010release/), comma moved the original three to its own long-term support track for bug fixes. Keep that in mind when comparing it with a used 3X.

### comma 3X

The [1.0 release notes](https://blog.comma.ai/1.0release/) document improvements for both the 3X and four, including faster startup. Other changes, like the redesigned comma four display, are device-specific.

---

# Why Older Hardware Eventually Falls Behind

A new driving model has to run quickly enough to keep up with the road, even when the device is sitting in a hot windshield.

Modern end-to-end driving models require:
- More neural network compute
- Better thermal headroom
- Faster memory bandwidth
- Higher quality sensors

That’s how an older device can still run a stable release and receive fixes while missing out on a newer model.

---

# From a Phone to a Desktop GPU

For years, getting more compute meant replacing the device on your windshield. Now comma sells [chestnut](https://comma.ai/shop/chestnut), an external GPU option for comma four.

With openpilot 1.0, the standard device runs a model called Scarab. Adding chestnut lets it run the larger Springbok model. That's a pretty remarkable turn for a project that started with phone hardware.

Whether it’s worth putting a graphics card in your car is a different question. Our [chestnut buying guide](/blog/is-the-chestnut-gpu-upgrade-worth-it-for-comma-four-owners) looks at the kit, the price and the simulation results.

---

# Final Thoughts

comma’s hardware journey is one of the most interesting stories in modern automotive technology.

What began as a hacked smartphone evolved into:
- A fully custom automotive AI platform
- A community-driven ecosystem
- One of the most capable aftermarket ADAS solutions available

The comma four is currently the cleanest expression of that vision:
- Small
- Refined
- Easier to install
- Widely compatible
- Still deeply connected to the open-source openpilot ecosystem

If you're choosing between generations today, start with the car you drive and the software you want to run. The differences are often easier to spot in the release notes than in a photo of the device.
