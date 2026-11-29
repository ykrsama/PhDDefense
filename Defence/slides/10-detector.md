---
layout: default
class: content-slide slide-detector
transition: fade
clicks: 4
title: "DarkSHINE detector conceptual design Baseline 1.0"
---

<div class="eyebrow">Physics motivation and DarkSHINE</div>

# DarkSHINE detector conceptual design <span class="baseline-title">Baseline 1.0</span>

<DetectorTour/>
<div v-click="4" class="detector-extra">
<h2 class="gold">Additional system</h2>
<p>Readout electronics, trigger system, TDAQ, magnetic system (1.5 T), etc.</p>
</div>
<ResearchCallout :works="['bdr']"/>

<!--
This is the DarkSHINE detector in the Baseline 1.0 configuration. Following the beam, the tagging tracker measures the incident electron momentum in the magnetic field. The electron crosses a thin tungsten target, and the recoil tracker measures the outgoing charged particle. The ECAL measures electromagnetic energy and its spatial distribution. The larger HCAL detects hadrons and penetrating muons for background rejection. The trackers use silicon strips, while the ECAL is a segmented LYSO crystal array.

All results in this dissertation use Baseline 1.0. A Baseline 1.6 design is being developed in parallel, with microstrip geometry, thicker silicon layers, a dipole field, ESR film and a smaller HCAL. Its reconstruction is still being developed, so the positron analysis uses Baseline 1.0; I will come back to this in the outlook.
-->
