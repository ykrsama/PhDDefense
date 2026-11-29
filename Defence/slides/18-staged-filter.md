---
layout: default
class: content-slide slide-staged-filter
transition: fade
clicks: 0
title: "Generator-level filtering with staged Geant4 tracking"
---

<div class="eyebrow">Event simulation and reconstruction</div>

# Generator-level filtering for rare process

<div class="filter-flow"><FlowDiagram kind="filterCompact"/></div><div class="physics-decisions"><section class="tone-blue"><div class="section-label blue">Primary interaction</div><h2>Stage 0</h2><p>Select events <b>ElectronNuclear</b> on Target / ECAL (with cut on process energy).</p></section><section class="tone-gold"><div class="section-label gold">Rare secondary process</div><h2>Stage 0 + Stage 1</h2><p>Select <b>PhotonNuclear</b> on Target / ECAL and <b>GammaToMuPair</b> on Target / ECAL (with process energy cut).</p></section><section class="tone-mint"><div class="section-label mint">Visible shower energy</div><h2>Stage 2</h2><p>Used by Inclusive Truth Filter.</p></section></div>

<!--
The filter follows the physics of rare backgrounds. At stage zero, the filter tracks the primary particle and defers its secondaries. It inspects the primary energy loss and can require a hard bremsstrahlung photon. At stage one, it releases secondaries from the selected longitudinal region. The process filter selects a photonuclear, electronuclear or muon-pair interaction and its energy transfer. The particle filter selects the secondary species and energy. Events passing these conditions proceed to stage two, where the remaining tracks are released. The ECAL veto stops an event as soon as its accumulated deposited energy exceeds the production bound.
-->
