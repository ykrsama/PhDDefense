---
layout: default
class: content-slide slide-baseline
transition: fade
clicks: 0
title: "Experimental approach"
---

<div class="eyebrow">Physics motivation and DarkSHINE <BaselineBadge/></div>

# Experimental approach

<div class="detection-principle"><span class="principle-title">Energy + Momentum loss detection</span><span class="principle-line">Synergy of high precision tracking and calorimetry</span></div>

<div class="columns "><div class="method-panel tone-blue"><div class="panel-kicker"><span class="ordinal">Signal</span>dark bremsstrahlung</div><FeynmanDiagram mode="brem" charge="-"/><div class="formula-band"><LaTeX formula="e^-N\to e^-NA^{\prime},\quad A^{\prime}\to\chi\bar\chi" /></div></div><div class="method-panel tone-blue hierarchy-right"><div class="panel-kicker"><span class="ordinal">Background</span>production rates</div><div class="chart-stage plot-mid"><Plot src="figures/DEF-374.png" /></div></div></div>
<ResearchCallout :works="['prospects']"/>

<!--
In electron mode, dark bremsstrahlung produces a dark photon that decays invisibly, together with a recoil electron carrying only part of the beam energy. Ordinary bremsstrahlung can also leave a soft electron, but the photon normally deposits its energy in the ECAL. Rare photonuclear and muon-pair processes can transfer that energy to hadrons or muons, or send it outside the detector acceptance. I combine the measured momentum, electromagnetic energy and HCAL veto to reject these events. On the right is the Standard Model background hierarchy. Hard bremsstrahlung produces a recoil electron and an energetic photon. The rarer photonuclear and muon-pair branches put energy into hadrons or muons, so the HCAL veto is essential. Muon pairs are rejected; the surviving photonuclear and electronuclear tails set the main background. The signal is defined by both energy and momentum loss: high-precision tracking measures the recoil momentum, while the calorimeters measure the energy. Using them together is what suppresses the rare tails.
-->
