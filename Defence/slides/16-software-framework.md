---
layout: default
class: content-slide slide-workflow
transition: fade
clicks: 0
title: "The DarkSHINE software framework"
---

<div class="eyebrow">Event simulation and reconstruction</div>

# The DarkSHINE software framework

<div class="workflow-evidence"><div><div class="section-label gold">From a beam particle to an analysis sample</div><FlowDiagram kind="workflowCompact"/></div><div class="chart-stage tone-blue" style="height:298px"><Plot src="physics-output/recoil-separation.svg" caption="Transverse separation of the recoil from the beam axis in the 8 GeV sample." /></div></div>
<div class="takeaway"><span class="gold">I designed and implemented</span> the full chain — DSimu, DEvent, rare-process biasing and filtering, and ACTS integration — enabling the detector-level background estimates and sensitivity projections in the physics analysis.</div>


<!--
Generation defines the beam or signal process. DSimu simulates detector interactions with Geant4; DEvent stores truth and hit collections; DAna performs digitisation and reconstruction; DDis displays individual events. The analysis uses reconstructed observables to select events and calculate limits.

The plot on the right shows the transverse separation of the recoil from the beam axis in the 8 GeV sample. It illustrates the kind of detector-level observable the chain produces; the full set of recoil variables feeds the missing-momentum selection.

I designed this chain so that signal and background can be simulated at the detector level with correct efficiencies and rare-process normalisation. The key challenge is rare-background simulation: photonuclear and electronuclear processes have cross sections roughly five orders of magnitude smaller than the total hadronic cross section, yet they dominate after selection. Without efficient biasing and staged filtering, reaching the required background statistics would be computationally intractable. I built those components to make the physics study possible.
-->
