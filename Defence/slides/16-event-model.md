---
layout: default
class: content-slide slide-event-model
transition: fade
clicks: 0
title: "Event model: DEvent"
---

<div class="eyebrow">Event simulation and reconstruction</div>

# Event model: DEvent

<div class="event-observables"><section><div class="section-label gold">Collections</div><div class="event-field"><b class="blue">MC Particle / Step Collection</b><span>Momentum, energy, origin, <strong>endpoint and ancestry</strong></span><em><strong>Trace the interaction</strong>, link particles passing surface</em></div><div class="event-field"><b class="violet">Simulated Hits / Calorimeter Hits / Digitized Optical Hits Collection</b><span>Deposited energy, position, time and cell ID</span><em>Shower topology and detector response</em></div><div class="event-field"><b class="mint">Reconstructed Particles Collection</b><span>Cell signals, fitted tracks and clusters</span><em>Visible energy, recoil momentum and vetoes</em></div></section><section class="chart-stage tone-blue"><div class="event-display"><Plot src="physics-output/event-display.png" caption="Event display: particle trajectories and the resulting shower" plain/></div><div class="event-readout"><b>Optimized object links and event size</b><p><strong>60.1 → 13.7 KB/event</strong> (comparing to Baseline 1.0 version)</p></div></section></div>

<!--
DEvent carries several views of the same physical event. Truth particles and steps record momenta, energies, origins and interaction history. Simulated hits record deposited energy, positions, times and detector cell identifiers. Detector-response collections and reconstructed objects provide cell signals, fitted tracks and clusters. The event display shows the link between a particle trajectory and the shower it produces. For a background entering the signal region, I can trace its origin, inspect veto activity and identify missed tracks or clusters. Stored particle and hit records also let us rerun digitisation and reconstruction.
-->
