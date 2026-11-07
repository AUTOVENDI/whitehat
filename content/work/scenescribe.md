---
title: SceneScribe, a wearable assistant for people with visual impairments
name: SceneScribe
kind: prototype
order: 4
summary: A headset and a cane that answer a spoken question about what is in front of the wearer, built for people with visual impairments.
sector: Assistive technology
inputs: [A, B, C]
builtWith:
  - vision-language models
  - multi-agent workflow
  - Raspberry Pi and camera in a headset
  - ESP32 in the cane
  - speech to text and text to speech
does: Describes what the camera sees, in answer to the wearer's own question, through earphones.
facts: scenescribe
photos:
  - id: scenescribe-wearer
    alt: A person wearing the SceneScribe headset and holding a white cane, standing in a white corridor.
    caption: The headset and the cane, indoors.
clips: [scenescribe-outdoors]
diagram: scenescribe
how:
  - title: Ask
    text: The wearer holds a button and asks a question, such as which chocolates are on the shelf in front of them.
  - title: Capture
    text: The camera in the headset takes an image of what is in front of them.
  - title: Read the scene
    text: The question becomes text. An explainer agent reads the image with the question, and a wellness agent works on its reply, so the answer keeps to what was asked.
  - title: Answer
    text: The reply is spoken back through the connected earphones.
  - title: Sense the way
    text: An ESP32 in the cane joins the headset's own Wi-Fi access point and handles obstacle detection.
notClaimed:
  - SceneScribe is a prototype. No user trial results are published.
  - It describes what the camera sees. It does not replace a guide dog or a person.
questions:
  - q: What is SceneScribe?
    a: SceneScribe is a prototype wearable assistant for people with visual impairments, designed and built by WhiteHat Design Studio. A headset and a cane answer a spoken question about what is in front of the wearer.
  - q: How does SceneScribe answer a question?
    a: The wearer holds a button and asks. The headset camera takes an image, the question becomes text, a chain of language model agents reads the image through the question, and the answer is spoken through the earphones.
  - q: Is SceneScribe a finished product?
    a: No. SceneScribe is a prototype, and no user trial results are published. It describes what the camera sees and does not replace a guide dog or a person.
sources:
  - label: TechXpert engineering portfolio, SceneScribe
    url: https://www.techxpert.io/portfolio
seo:
  title: SceneScribe wearable scene assistant
  description: A headset and cane prototype that answers a spoken question about what is in front of the wearer, using a camera, vision-language models and a chain of agents.
---

SceneScribe is a wearable assistant for people with visual impairments, built by WhiteHat Design Studio as a prototype. A description is only useful if it answers the question that was asked. Someone at a shelf wants to know which chocolates are there, not a paragraph about the shop. SceneScribe keeps its answers short by putting the wearer's question first: the agents read the image through that question, and only what matters comes back.

The hardware is small: a Raspberry Pi, a camera and a microphone inside a headset shell. The cane carries its own ESP32 and connects to a Wi-Fi access point that the headset creates itself, so the two pieces find each other without any other equipment.
