---
title: "openpilot 1.0 Is Here. What Changes for Drivers?"
date: 2026-12-16T12:00:00.000-06:00
description: "Why openpilot 1.0 took a decade, how Autospeed handles curves and red lights, and why a 2021 Toyota RAV4 gets a feature the 2022 model misses."
category: News
readingTime: 5 min read
---

Imagine you're driving a 2021 Toyota RAV4. The pickup you've been following for the last five miles turns into a gas station. Your lane is wide open, but there's a bend up ahead. Do you want cruise control to speed back up?

With **openpilot 1.0**, your RAV4 can use the same driving model to plan how to steer through the bend and how much to slow down for it. Drive the same stretch in a 2022 RAV4 and openpilot can still help you steer, but Toyota's factory cruise control handles your speed.

[Comma.ai released openpilot 1.0 on December 15](https://blog.comma.ai/openpilot1.0/), ten years after its first public alpha. How much of that update you'll feel from the driver's seat depends on who controls the gas and brakes in your car.

## Why It Took Ten Years to Reach 1.0

If you've seen an old video of openpilot stopping at a red light, you might be wondering what's new. Drivers could try that feature back in 2022.

By the time [openpilot 0.9.0 arrived in November 2022](https://blog.comma.ai/090release/), a driving model was already planning where the car should steer. With that release, drivers of eligible cars could opt in to having the model decide when to speed up and slow down, too. For the next four years, that second piece lived in **Experimental Mode**.

In 2025, comma [spelled out its goal for 1.0](https://blog.comma.ai/010release/). The company wanted that experimental speed control to work well enough for everyday use. With 1.0, it has made the switch. On cars where openpilot controls acceleration and braking, **Autospeed is now on by default**.

That's what comma means by “end-to-end” driving. One model learns from driving footage to plan both the car's path and its speed. The driver still has to judge whether that plan makes sense.

## What Happens When You Set Cruise to 65 MPH?

With Autospeed, [your set speed is the maximum](https://github.com/commaai/openpilot/blob/master/RELEASES.md). Even with an empty lane ahead, openpilot can choose a speed below 65 mph for a bend, then pick up speed as the road straightens. It can also respond to surrounding traffic, stop for a red light and start moving when it turns green.

The driving personality you pick now matters even when there's nobody ahead. **Relaxed** follows the model's preferred pace. **Standard** and **Aggressive** accelerate more briskly toward your set speed when the model sees no reason to slow down.

There's a subtler change in traffic. Say the driver ahead brakes for a red light, then the light turns green before either of you stops. Radar can tell that the gap is closing. The camera can see the light change. Comma now combines radar measurements with the model's prediction of what the other driver will do, which can help openpilot avoid braking harder than necessary.

**Be ready to brake or steer yourself at any time.** You still need to watch every signal and check that the intersection is clear. [Comma's limitations guide](https://github.com/commaai/openpilot/blob/master/docs/LIMITATIONS.md) warns that openpilot can brake unexpectedly, brake too late or run out of steering power on a tight curve.

## Which Cars Get Autospeed?

Find your exact year and model in [openpilot's supported cars table](https://github.com/commaai/openpilot/blob/master/docs/CARS.md) and look under **ACC**, short for adaptive cruise control. Here's how to read the three entries you'll see for US Toyotas.

| Toyota model | ACC entry | Who controls speed on the 1.0 release? |
| --- | --- | --- |
| 2017–2019 Corolla sedan | Stock | Toyota's factory cruise control |
| 2020–2022 Corolla sedan | openpilot | openpilot with Autospeed |
| 2019–2021 RAV4 | openpilot | openpilot with Autospeed |
| 2022–2025 RAV4 | openpilot available | Toyota's factory cruise control |

The easy one to misread is **openpilot available**. For those newer RAV4s, the footnote says openpilot speed control is an alpha feature on development versions. If Autospeed is a priority, include the 2021 RAV4 in your [used car search](/) even if you can afford a 2022.

### What About the Sienna and Tesla Updates?

The [full 1.0 release notes](https://blog.comma.ai/1.0release/) mention support for the **2024–2026 Toyota Sienna**. Before buying one, check [comma's vehicle integration guide](https://github.com/commaai/opendbc/blob/master/docs/CARS.md). It classifies the 2021–2026 Sienna as **Custom**, which means the regular release won't work out of the box. At launch, [comma's consumer chart](https://comma.ai/vehicles) listed only the 2018–2020 Sienna.

For **Tesla Model 3 and Model Y** owners, 1.0 recognizes newer steering firmware. That fixes a problem where some cars would drop into dashcam mode after a Tesla software update.

## What Else Will Drivers Notice?

The new sleep warning can sound even when you're driving manually. On the comma four, a new panel shows both driver attention and following distance. The screen dims further at night, and you can choose the maximum speed openpilot starts with when you engage it. Comma also reports faster startup on both the comma four and comma 3X.

## Where Does This Leave Self-Driving?

For comma, the interesting question is how much better it can make the device already on your windshield. It trained a large model called **Springbok** and used it to teach a smaller one called **Scarab**. Scarab runs on the device itself. That gives comma a way to bring some of the gains from a larger model to existing owners without asking everyone to buy a separate graphics processor.

For the openpilot community, the most useful part of the launch may be the [public model test results](https://blog.comma.ai/1.0release-model-card/). Scarab passed about 73% of comma's simulated highway speed convergence tests, up from 46% for the previous model. On a separate set of simulated turns, the pass rate fell from 59% to 54%.

That's a useful starting point for anyone working on the [open-source project](https://github.com/commaai/openpilot). Can the next model keep those highway gains and do better on turns? Publishing the results gives developers outside comma a way to track both numbers across releases.

The harder question for self-driving is what happens when the model makes a mistake. A simulator score can't tell you how often you'll need to take over on your commute. With openpilot 1.0, you're still responsible for spotting mistakes and correcting them immediately. That's the role [NHTSA describes for drivers using Level 2 assistance](https://www.nhtsa.gov/vehicle-safety/automated-vehicle-safety).

Go back to that empty bend in the road. The 2021 RAV4 can now use what it sees to ease off the gas before the turn, even with nobody to follow. That's a meaningful upgrade for a five-year-old car. You're still the one who has to decide whether it's slowing down enough.
