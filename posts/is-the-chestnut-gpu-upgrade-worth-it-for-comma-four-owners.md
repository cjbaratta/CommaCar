---
title: "Is the chestnut GPU Upgrade Worth It for comma four Owners?"
date: 2026-12-22T12:00:00.000-06:00
description: "What the $249 chestnut dock leaves out, how the $899 kit changes openpilot 1.0 and where the bigger driving model beat a standard comma four in testing."
category: Hardware
readingTime: 4 min read
---

**Most comma four owners can skip chestnut for now.** You already have the hardware to run openpilot 1.0. If your car supports Autospeed, you get that feature, too.

The best reason to buy chestnut is to run **Springbok**, the largest driving model comma ships with openpilot 1.0. The catch is the price. That $249 listing in the comma shop gets you a place to plug in a graphics card. You still need the card.

## What Does a Complete chestnut Setup Cost?

If you've already got a comma four on your windshield and you're starting with an empty shopping cart, budget **$899** for the in-car kit. Here's how the [two chestnut options](https://comma.ai/shop/chestnut) work out at US list prices before tax.

| What you already own | What to buy | What you'll spend |
| --- | --- | --- |
| A comma four, a compatible GPU and a suitable power supply | The eGPU dock and any missing car cables or mounting hardware | $249 plus missing parts |
| A working comma four setup | The ready to drive kit | $899 |
| No comma hardware | A $999 comma four and the $899 kit | $1,898 |

The [comma four comes with a car harness](https://comma.ai/shop/comma-four), so there's no separate harness charge in that last row. The $650 difference between the two chestnut options buys an AMD Radeon RX 9060 with 8 GB of memory, a 3-meter USB cable, a 12-volt car power cable and mounting strips.

That longer cable is worth thinking about before you order. The [GPU connects to the AUX port](https://blog.comma.ai/0112release/) on your windshield device and draws power separately. Where would you secure the card, and can you reach a power outlet from there? If your only 12-volt socket already powers a cooler on family trips, you'll want to sort that out first.

## What Runs on a Standard comma four?

With [openpilot 1.0](https://blog.comma.ai/1.0release/), a standard comma four runs **Scarab**. Comma trained this smaller model in simulation and then taught it to mimic Springbok's predictions. That last step is called distillation. It's how some of the work that went into the bigger model benefits drivers who never buy a GPU.

Adding chestnut lets you run Springbok itself. Whether you feel a difference in how the car slows down for a curve depends first on who controls the brakes.

Take a look at the **ACC** column in [openpilot's supported cars table](https://github.com/commaai/openpilot/blob/master/docs/CARS.md). In a 2021 Toyota RAV4, openpilot controls acceleration and braking. In a 2018 RAV4, Toyota's adaptive cruise control handles both. Buying chestnut for the 2018 won't give it Autospeed. Our [guide to openpilot 1.0](/blog/openpilot-1-0-what-changes-for-drivers) explains what to check if your car's entry says “openpilot available.”

## How Much Better Was Springbok in Testing?

Suppose most of your commute is a long stretch of interstate. You're happy with how the car follows traffic, but you wonder whether the bigger model would keep you closer to the middle of your lane.

Two results from [comma's 1.0 model card](https://blog.comma.ai/1.0release-model-card/) help put that question in perspective.

| Simulation test | Scarab on comma four | Springbok with chestnut |
| --- | --- | --- |
| Average sideways tracking error on straight stretches | 21.4 cm | 21.0 cm |
| Distance per at-fault incident in AlpaSim | 8.24 km | 13.81 km |

On straight stretches, the average difference was **4 millimeters**. We'd save the $899 if our only goal were better lane centering on a straight highway.

The second row makes a stronger case for Springbok. Comma ran each model once through the same 875 simulated driving scenes. Springbok covered considerably more distance between incidents attributed to it. That test lets the model steer and change speed, so each decision affects what happens next.

Those kilometers belong to the simulator. They can't tell you how often you'll need to take over on your commute or how much either setup changes your chance of a crash. With either model, keep watching the road and be ready to steer or brake.

## Who Should Buy It?

**If you want to try the biggest model comma releases**, the ready to drive kit is the straightforward choice. If you already own the right graphics card, price out the missing parts against that $650 difference first.

**If you just bought a comma four**, give Scarab a few trips on familiar roads. Think about the last time you took over. If you hit the brakes because factory cruise held its speed going into a bend, you've already got your answer. A bigger driving model can't change a decision your car still makes on its own.

Curious how we got from a phone on the windshield to a desktop graphics card in the car? Here's [the history of comma hardware from EON to comma four](/blog/the-history-of-comma-hardware-from-eon-to-comma-four).
