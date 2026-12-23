---
title: How to Install openpilot on a Toyota Corolla
date: "2026-05-01T00:00:00.000Z"
description: A step-by-step guide to the Toyota A harness, windshield mount, software setup and first drive in a 2020–2022 US Corolla sedan.
category: Installation
readingTime: 6 min read
---
The Toyota Corolla is one of the easiest places to start with openpilot. If you're looking at a **2020–2022 US Corolla sedan**, even the base L makes the cut. The tricky part is getting the right hardware and getting the mount in the right spot the first time.

This walkthrough covers that sedan and the **comma four**. If you're shopping for a hybrid, a hatchback or an older Corolla, start with the next section before ordering anything.

## Step 1 — Verify Your Corolla

Here's how [comma's compatibility chart](https://comma.ai/vehicles#toyota) breaks down the US cars as of December 22, 2026.

| Corolla | Listed years | What to know |
|---|---|---|
| Sedan | 2017–2019 | Factory adaptive cruise control (ACC) has a 19 mph acceleration threshold and no automatic resume |
| Sedan | 2020–2022 | All trims, all-speed lane centering and automatic resume from a stop |
| Hatchback | 2019–2022 | Look up the separate hatchback entry |
| Hybrid | 2020–2022 | Select the hybrid entry when you order |

Toyota made [Safety Sense 2.0 standard on the 2020 sedan](https://pressroom.toyota.com/all-new-2020-toyota-corolla-ready-to-rock-the-sedan-world/). Seeing a camera behind the mirror on a newer car doesn't tell you whether openpilot can work with it. The US Corolla entries above end in 2022. The Corolla Cross is a separate vehicle.

**Why does the year matter if both sedans use Toyota A?** On a 2019 sedan, Toyota’s cruise control still manages your speed. On a 2020 sedan, openpilot can manage speed as well as steering. That's why the [Autospeed examples in our openpilot 1.0 guide](/blog/openpilot-1-0-what-changes-for-drivers) apply to one but not the other. A matching plug only answers the hardware question.

## Step 2 — Order and Unbox

Select your exact Corolla in the [comma four shop](https://comma.ai/shop/comma-four). For the 2020–2022 sedan, the harness should say **Toyota A**. It's included in the $999 bundle.

Before you head out to the driveway, lay out the parts from [comma's setup guide](https://comma.ai/setup).

- **Comma four and two windshield mounts.** You only need one mount for this installation. Put the spare somewhere you'll remember if you ever replace the windshield.
- **Toyota A connector and harness box.** The connector sits between the car's wiring and the factory camera. The box is where you'll connect the cable to the comma four.
- **1.5-foot OBD-C cable.** This is the short run from the harness box to the windshield device.
- **Comma power.** This is the optional connection to the car's OBD-II port. You can leave it in the box for the first installation.

Select your vehicle in the setup guide and keep the pictures handy. The connector on the OBD-C cable looks like USB-C, so keep it with the kit to avoid mixing it up with a phone charging cable.

## Step 3 — Install the Harness

With the car parked and turned off, remove the plastic trim behind the rearview mirror. On Toyotas the cover often slides outward. If it doesn't move easily, check the vehicle-specific directions before pulling harder.

1. Unplug the factory connector from the camera module.
2. Plug the factory connector into the harness, then connect the other end of the harness to the camera.
3. Find a spot for the harness box under the cover. Test the fit before peeling off the adhesive backing and securing it.

Leave the cover off until you've connected the device. It's much easier to check the cable routing while you can still see the box.

## Step 4 — Mount the comma four

Sit in the driver's seat and find a spot **high on the windshield, centered horizontally**, just below the trim. Check that you can see the screen, plug in the cable and remove the trim later. Follow local windshield-mounting rules.

Before peeling anything, hold the device where it will sit and look at the windshield from outside. It's easy to line the mount up with the mirror cover and miss the center of the glass. [Comma’s mounting instructions](https://comma.ai/setup) call out horizontal centering because it affects where the car tracks in the lane.

Clean the glass with the supplied wipe and let it dry. Peel the backing off the mount and press firmly from the center out to the edges. Check for air bubbles.

Plug the OBD-C cable fully into the harness box and the comma four, then seat the device in the mount. Reinstall the mirror cover with the cable clear of the trim edges.

**Do you need comma power?** It's optional. It connects the car's OBD-II port to the harness box and allows the device to stay powered and download updates while the car is off. You can add it later.

## Step 5 — First Boot and Software Setup

Follow the prompts on the device to connect to the internet, complete software setup and review the training. You can use the [comma four without an account](https://blog.comma.ai/comma-four/). Pair it with [comma connect](https://comma.ai/connect) if you'd like to view recorded drives.

openpilot identifies the car automatically. If the screen says the car is unrecognized or you're in dashcam mode, check [comma support](https://comma.ai/support) before planning a drive with assistance.

### Before you leave the driveway

- Check that the cover sits flush and you can see the screen from your normal driving position.
- Look for warning lights on the Corolla's dash as well as messages on the comma four. If you see a new camera or safety-system warning, leave assistance off and resolve it first.
- Locate the cruise cancel button and review the controls in the training. This is a much easier thing to do while parked.
- If an update is waiting, follow the on-screen prompts, including any restart, while you're parked.

## Step 6 — Calibration Drive

Pick a familiar road in good conditions and drive manually. Follow the speed and progress prompts on the screen when it's safe to do so. There's no set number of highway miles you need to cover.

Wondering why the percentage barely moved on the way out of your neighborhood? [The calibration routine in openpilot 1.0](https://github.com/commaai/openpilot/blob/v1.0/openpilot/selfdrive/locationd/calibrationd.py#L172-L182) looks for stretches of reasonably straight driving above 15 mph. A string of turns, red lights and stop signs won't give it much to work with. Drive normally and give it time.

**Wait for calibration to finish.** [openpilot blocks engagement while calibration is incomplete](https://github.com/commaai/openpilot/blob/v1.0/openpilot/selfdrive/selfdrived/events.py#L835-L845). Once it's ready, choose an easy stretch of road for your first try.

### What to expect on your first drive

On a 2020–2022 sedan with [openpilot 1.0](https://blog.comma.ai/1.0release/), the speed you set is a ceiling. If you set it to 60 mph on a clear road, you may feel the car slow for a curve even though there's nobody ahead. Watch the road and decide for yourself whether you're slowing down enough.

Keep your first drive simple. Learn how it feels to engage and cancel on a familiar stretch before tackling a busy commute. If you'd like to review a particular moment afterward, note the approximate time once you're safely parked so you can find it in the recording.

## Safety Tips

- Keep watching the road and stay ready to steer and brake. Take over as soon as something looks wrong, even if you haven't heard an alert.
- Use the brake or cruise cancel button to disengage. Steering yourself can override steering assistance while speed control remains active. Check the display.
- Check your mirrors and blind spot yourself before changing lanes. Only signal and nudge the wheel to initiate a lane change when you've confirmed it's safe.
- Read [openpilot's limitations](https://github.com/commaai/openpilot/blob/v1.0/docs/LIMITATIONS.md) and your owner's manual before your first drive.

## Troubleshooting Common Issues

### Device won't power on

Park safely, turn the car off and check that the OBD-C cable is fully seated at both ends. Compare the harness connections with the [setup guide](https://comma.ai/setup).

### Camera warning or calibration error

Leave assistance off. While parked, check the windshield for obstructions and make sure the mount is secure. Follow the device's instructions for any calibration error. If a warning persists, contact [comma support](https://comma.ai/support).

### Lane centering feels jerky

Take control immediately and disengage. Once safely parked, check the mount and camera view. If you can't identify and resolve the problem, leave openpilot off and get help before trying again.

> Still shopping? Compare the Corolla entries in the [PilotCompatible vehicle finder](/) and check the year and body style against the seller's paperwork.
