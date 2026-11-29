---
layout: default
class: content-slide slide-geometry-speed
transition: fade
clicks: 0
title: "Geometry navigation optimisation"
---

<div class="eyebrow">Event simulation and reconstruction</div>

# Geometry navigation optimisation

<div class="bvh-top">
<div class="bvh-copy">
<p><b>Bounding volume hierarchy:</b> Detector volumes are grouped into small sets and enclosed within larger bounding volumes during building.</p>
<p>This reduces the number of volume checks at each Geant4 step and speeds up step transportation.</p>
<div class="bvh-speed">General simulation speed: <strong>×6</strong></div>
</div>
<figure class="bvh-tree">
<img src="/figures/simulation/bvh_tree.png" alt="Detector volumes grouped into nested bounding volumes and the corresponding tree"/>
<figcaption>Nested volumes → tree of bounding volumes.</figcaption>
</figure>
</div>

<figure class="bvh-hist">
<img src="/figures/simulation/bvh_histograms.png" alt="Event elapsed time distributions without and with the bounding volume hierarchy"/>
</figure>

<div class="source">DSimu workshop, July 2024; 10<sup>14</sup> EOT at 8 GeV.</div>

<!--
A bounding volume hierarchy groups the detector volumes into small sets and encloses each set in a larger bounding volume. At every Geant4 step the navigation then checks the larger volumes first and descends only into the branches that can contain the current point. This reduces the number of individual volume checks and speeds up step transportation.

The two distributions show the event elapsed time for the same 8 GeV, 10 to the 14 electrons-on-target sample. Without the hierarchy the mean is about 260 milliseconds per event; with it the mean is about 42 milliseconds per event. That is a general simulation speed-up of about a factor of six.
-->
