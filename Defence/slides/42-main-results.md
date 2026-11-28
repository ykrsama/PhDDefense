---
layout: default
class: content-slide slide-conclusions
transition: fade
clicks: 0
title: "Main results"
---

<div class="eyebrow">Summary and outlook</div>

# Main results

<div class="columns"><div class="method-panel tone-blue"><div class="panel-kicker">My software contributions</div><h2 class="blue">Framework design and implementation</h2><ul><li>General framework design; simulation software (DSimu) and event model (DEvent)</li><li>Rare-process biasing, staged filtering and production optimisation</li><li>ACTS integration for tracking and ECAL extrapolation</li></ul></div><div class="method-panel tone-gold"><div class="panel-kicker">Positron-beam analysis</div><h2 class="gold">Combined positron sensitivity</h2><p>Three production mechanisms, full detector simulation and three exclusive signal regions, including all channel-to-region migrations.</p><div class="summary-limit"><LaTeX formula="\epsilon^2=5.33\times10^{-13}"/></div><p class="small">90% CL expected limit at 90 MeV<br/><LaTeX formula="3\times10^{14}"/> POT, 8 GeV, Baseline 1.0</p></div></div>
<div class="takeaway">At 90 MeV, <LaTeX formula="\epsilon^2=5.3\times10^{-13}" /> — two orders below the electron projection, and below NA64 and BaBar at this mass.</div>

<!--
I designed and built the DarkSHINE simulation framework end to end: the general architecture, DSimu, DEvent, rare-process biasing and staged filtering, and ACTS integration. These components connect simulated interactions to the reconstructed observables used in the physics analysis. Without efficient rare-process simulation, the background estimates in the positron study would not have been achievable within the available computing budget.

Using that framework, I carried out the first detector-level positron-beam sensitivity study for DarkSHINE. I evaluated three production mechanisms — bremsstrahlung, non-resonant annihilation, and resonant annihilation — in a full Geant4 simulation of the Baseline 1.0 detector. I designed three exclusive signal regions, computed all channel-to-region migrations, and combined the regions in a profile-likelihood fit to obtain the expected 90% CL limit.

The result is epsilon squared of about five times ten to the minus thirteen at 90 MeV, roughly two orders of magnitude better than the earlier electron projection at the same luminosity. That gain comes almost entirely from non-resonant annihilation, a channel that simply does not exist for an electron beam. It is a direct, quantified argument for why a positron programme at SHINE would be valuable.
-->
