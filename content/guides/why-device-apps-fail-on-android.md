---
title: Why does a device's app work on iPhone and fail on Android?
name: Device apps on iPhone and Android
order: 10
answer: >-
  Usually because Android leaves more to the app when it finds the device and
  when it keeps the connection. On older Android versions the app must take a
  multicast lock to hear the device announce itself, a device's own Wi-Fi gets
  no traffic until the app binds to it, and a link kept with the screen off
  needs a foreground service.
inputs: [A, B]
services: [mobile-and-web-apps, hardware]
work: [auto-vendi, scenescribe]
basis: "Android's and Apple's developer documentation, read in December 2026, not a test of our own. The links are under Sources."
clip: autovendi-delivery
faqs:
  - q: Why can my Android app not find my device on Wi-Fi?
    a: Check two things. On Android 12 and older, and on some Android 13 phones, the app must take a multicast lock before it can receive the device's announcements. And once the app is updated to API level 37, it needs the local network permission, or Android blocks its traffic to local addresses.
  - q: Why does my Android app stop sending to the device on the device's own Wi-Fi?
    a: Since Android 5, the phone does not send an app's requests to a Wi-Fi network that has no internet unless the app asks for that network and binds to it. The device's own access point has no internet, so the requests never reach it.
  - q: Why does my Android app lose the device when the screen turns off?
    a: When the phone sits unused, Doze suspends network access for apps. An app that must stay connected runs a foreground service, which shows a notification while it works, and from Android 14 that service declares its type, connectedDevice for a link to a device.
  - q: Do iPhone apps need permission to reach the local network?
    a: Yes, since iOS 14. The first time the app reaches the local network, the system asks the user, with the reason the app gives in its NSLocalNetworkUsageDescription. If the user declines, a connection made with Apple's Network framework waits instead of failing with an error, so the app has to tell the user what happened.
sources:
  - label: Android Developers, local network permission
    url: https://developer.android.com/privacy-and-security/local-network-permission
  - label: Android Developers, NsdManager reference
    url: https://developer.android.com/reference/android/net/nsd/NsdManager
  - label: Android Developers, use network service discovery
    url: https://developer.android.com/develop/connectivity/wifi/use-nsd
  - label: Android Developers Blog, connecting your app to a Wi-Fi device, 2016
    url: https://android-developers.googleblog.com/2016/07/connecting-your-app-to-wi-fi-device.html
  - label: Android Developers, Wi-Fi network request API for peer-to-peer connectivity
    url: https://developer.android.com/develop/connectivity/wifi/wifi-bootstrap
  - label: Android Developers, ConnectivityManager reference
    url: https://developer.android.com/reference/android/net/ConnectivityManager
  - label: Android Developers, foreground service types
    url: https://developer.android.com/develop/background-work/services/fgs/service-types
  - label: Android Developers, optimize for Doze and App Standby
    url: https://developer.android.com/training/monitoring-device-state/doze-standby
  - label: Apple Developer, TN3179, understanding local network privacy
    url: https://developer.apple.com/documentation/technotes/tn3179-understanding-local-network-privacy
seo:
  title: Why device apps fail on Android
  description: Why an app that finds and holds its device on iPhone fails on Android, from Android's and Apple's own documentation, and what to ask your developers.
---

## Two jobs, and where Android differs

An app for a machine has two jobs before it is any use: find the machine, then keep talking to it. Both are where an app that works on an iPhone most often fails on Android, because Android leaves more of each job to the app, and its rules change from one version to the next.

| What the app has to do | What Android asks of it | Which Android versions |
|---|---|---|
| Hear the device announce itself on Wi-Fi | The app takes a multicast lock first | Android 12 and older, and some Android 13 phones |
| Send to a device's own Wi-Fi, which has no internet | The app asks for that network and binds to it | Android 5 and later |
| Keep the link with the phone put down | A foreground service, declared as connectedDevice | Android 14 and later, for the type |
| Reach the local network at all | The user grants the local network permission | Android 17, for apps updated to API level 37 |

## Finding the device

Many devices announce themselves on the local network with multicast DNS, the protocol Apple calls Bonjour. The app listens for the announcement and connects to the address in it.

On an iPhone, the system listens for the app. The app lists the service types it looks for under NSBonjourServices in its Info.plist, and says why it needs the network in NSLocalNetworkUsageDescription.

On Android, Android's own reference says that on Android 12 and older, and on Android 13 phones without a later system update, the app has to take a multicast lock before it can receive these announcements, even while it is on screen. Newer versions handle this for an app in the foreground. An app tested only on new phones can pass every test and still find nothing on an older one.

## Sending to a device's own Wi-Fi

Some devices make their own Wi-Fi access point, so a phone can reach them without a router. That network has no internet.

Since Android 5, the phone does not send an app's requests to a Wi-Fi network without internet unless the app binds to that network. From Android 10 the app asks for the device's network in code, the system shows the user a dialog, and it remembers their approval for that access point. Android's guide is plain that this connection gives neither the app nor the phone the internet. The app then binds its traffic to the network it was given, all of it or one connection at a time. An app that skips this step joins the device's Wi-Fi and then sends nothing to it.

## Keeping the connection

A phone saves its battery by holding back apps it thinks are idle. When an Android phone sits unused, Doze suspends network access for apps and lets them out only in short maintenance windows, which come less often the longer it sits.

An app that must stay connected to a machine runs a foreground service, which shows a notification while it works. From Android 14 every foreground service declares its type. For a link to an external device over Bluetooth, USB or a network, the type is connectedDevice, with its own permission. For an app that stays paired with one device, Android's documentation suggests considering the companion device manager instead.

On an iPhone, an app that first reaches the local network from the background is refused without the user being asked, so the first contact belongs on screen.

## Asking to reach the local network

Since iOS 14, the first time an app reaches the local network, the iPhone asks the user. If the user declines, the system blocks the traffic: a connection made with Apple's Network framework waits instead of failing with an error, and there is no general call that tells the app whether it has access. If the user later allows it, the system tries again by itself. An app that does not explain any of this looks broken.

Android 17 brings the same idea. Once an app is updated to API level 37, its traffic to and from local network addresses needs the ACCESS_LOCAL_NETWORK permission. The rule covers every networking API, Android's own discovery service included. Without the permission, a TCP connection typically times out and UDP traffic fails with a permission error. Apps not yet updated keep access as long as they hold the internet permission.

So an app that has worked for years can stop finding its device on the day its developers update it to API level 37, unless they add the permission and the screen that asks for it.

## What to ask your developers

- On which Android versions and phones have you tested? Include at least one phone on Android 12 or older and one on the newest version.
- How does the app find the device: an announcement on the network, a fixed address, or a server on the internet? If an announcement, where does the app take the multicast lock?
- If the device makes its own Wi-Fi, how does the app join it, and how does it make sure its traffic goes to that network?
- What happens when the phone sits for ten minutes with the screen off? Which foreground service runs, and which type does it declare?
- What does the app show when the user has said no to local network access, on an iPhone and on Android 17?
- Is the app ready for API level 37 and the local network permission?

## Where our work meets this

Auto Vendi's compartment lock is released from a phone app at the end of a delivery, on film below. SceneScribe's cane and headset find each other on a Wi-Fi network the headset makes itself. An app and a machine that have to find each other and stay in touch are the work of our [mobile and web applications practice](/services/mobile-and-web-apps/) and our [hardware practice](/services/hardware/).
