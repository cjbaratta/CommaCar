---
title: "Can comma four Replace Your Dashcam?"
date: 2026-12-23T12:00:00.000-06:00
description: "Save a comma four drive as an MP4, compare free and paid video storage and see why a parked livestream can miss the moment someone hits your car."
category: Ownership
readingTime: 4 min read
---

A ladder slides off a pickup two lanes over. By the time it skids across your lane, the truck is almost out of sight. You get around the ladder, pull into a gas station and park. Did your comma four catch where it came from?

**If you mainly want video of the road ahead while you drive, a comma four can double as your dashcam.** For that flying ladder, you might even have two useful angles. If you want a clear view out the back window or a recording of someone backing into your parked car, keep a dedicated camera for those jobs.

Here's how to save the part of the drive that matters while you still have it.

## How to Save a Clip From comma four

Once you're safely parked, leave the comma four powered on and connected to the internet. If you haven't paired it yet, follow the [pairing guide on comma's Connect page](https://comma.ai/connect). Then open [comma connect](https://connect.comma.ai/) on your phone or computer.

1. **Find the drive.** Select your device and open the trip you just finished. Work backward from the gas station until you see the ladder in the road.
2. **Start before the ladder falls.** Select a stretch of the timeline that includes the pickup with the ladder still on it. For an incident at 8:14:30, try 8:14:00 through 8:15:00. The current [clip menu](https://github.com/commaai/connect/blob/master/src/components/DriveView/ClipMenu.jsx) accepts up to 30 minutes at a time.
3. **Choose an angle.** Tap **Clip** and try **Wide road** first. It gives you a better chance of seeing the truck off to the side. Choose **Create clip** and keep the device online while it processes the video.
4. **Save the MP4.** Open the finished clip and use the download or share button to save a copy to your phone or computer. Open that file outside Connect and play it all the way through. Can you see the ladder leave the truck?
5. **Check the second view.** If the pickup was too far away to make out, try the same minute with **Road** selected. Save both files if one shows where the ladder came from and the other gives you a clearer look at the truck.

The [Clips feature introduced in openpilot 0.11.2](https://blog.comma.ai/0112release/) uses the comma four itself to assemble the MP4. The [app's clip checks](https://github.com/commaai/connect/blob/master/src/api/clips.js) look for compatible software and a connection to the device. They don't require a Prime subscription. If you see **Device offline**, remember that your phone can have five bars while the comma four is still waiting for Wi-Fi.

## How Long Do You Have to Save the Video?

There are two clocks to watch. One counts hours behind the wheel. The other counts days since your drive.

The [comma four's 128 GB of built-in storage](https://comma.ai/shop/comma-four) holds about **10 hours of footage**. If the ladder fell at the start of a long road trip, you could use up that much space before you reach your hotel. Save the clip at your first safe stop.

For drives uploaded to the cloud, [comma lists three Connect options](https://comma.ai/connect).

| Plan | Monthly cost | Standard cloud history | Cellular data |
| --- | --- | --- | --- |
| Free | $0 | 3 days | None included |
| Prime Lite | $14 | 1 year | Bring your own SIM for cellular service |
| Prime | $24 | 1 year | Included in the US |

You can [mark a drive as Preserved](https://github.com/commaai/connect/blob/master/src/components/DriveView/Media.jsx) to keep it beyond the usual window. Connect allows up to 10 preserved drives on a free account and 100 with Prime.

There's a catch even with a year of history. You can still see a trip in Connect after the device has cleared the camera footage it needs to make a new clip. For a video you care about, **keep your own copy**.

If you're weighing a subscription, our [commacare guide](/blog/commacare-warranty-announced) explains when signing up can also extend your hardware warranty.

## What About the Driver Camera and Parking Mode?

The third angle in the clip menu is **Driver**. It faces into the cabin. [Sharing driver camera video is optional](https://comma.ai/privacy), so check the **Record and Upload Driver Camera** setting before counting on interior footage. For a close look at a car approaching your rear bumper, a camera mounted at the back window has a much better vantage point.

Now imagine you come back from the gas station with a coffee and find a fresh dent in your bumper. With [comma power and an internet connection](https://blog.comma.ai/0112release/), you can open a live view of the road or cabin while parked. That shows you who's there **now**. Opening the stream won't take you back five minutes to see who left the dent.

If that's the incident you're most concerned about, look for a dashcam with automatic parking recording and a power setup that supports it. If the ladder is closer to what you have in mind, try saving a minute of an ordinary drive before you buy another camera. You'll know which angles you can get and whether you can save the file from the places you usually park.
