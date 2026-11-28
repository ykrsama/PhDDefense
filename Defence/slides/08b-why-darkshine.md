---
layout: default
class: content-slide slide-why-darkshine
transition: fade
clicks: 0
title: "The missing-momentum signature"
---

<div class="eyebrow">Physics motivation and DarkSHINE</div>

# The missing-momentum signature

<div class="signature">
<div class="signature-plot">
<Plot src="physics-output/recoil-energy.svg" caption="Recoil energy in the 8 GeV electron sample: signal electrons are soft, while bremsstrahlung peaks at the beam energy." />
</div>
<div class="signature-side">
<div class="signature-sketch">
<div class="sketch-label">Event topology</div>
<div class="signature-row"><span class="beam">e⁻</span><span class="arrow">→</span><span class="target">W target</span><span class="arrow">→</span><span class="recoil">soft e⁻</span></div>
<div class="signature-row"><span class="plus">+</span><span class="darkstate">A′ → χχ</span><span class="muted">(invisible)</span></div>
<div class="formula-band"><LaTeX formula="\vec p_{\rm miss}=\vec p_{\rm beam}-\vec p_{\rm recoil}" /></div>
</div>
<ul class="probe-points">
<li><b>One tagged particle</b>Each event has one incident track, so the missing momentum is defined event by event.</li>
<li><b>Soft recoil</b>Signal electrons sit at low energy; the bremsstrahlung background peaks at the 8 GeV beam energy.</li>
<li><b>Electrons and positrons</b>The same detector and energy. Positrons add <LaTeX formula="e^+e^-\to A^{\prime}" /> at 90 MeV.</li>
</ul>
</div>
</div>

<div class="takeaway">One tagged particle in, one soft recoil out: the missing momentum is the signal.</div>
<div class="source">8 GeV electron sample, DarkSHINE simulation.</div>

<!--
The signature is a single soft recoil with large missing momentum. One beam particle enters the target, one charged particle leaves, and the difference between the tagged beam momentum and the measured recoil is the missing momentum.

The plot shows why this is a clean measurement at 8 GeV. The signal electrons, for dark photons from 0.1 to 2 GeV, are concentrated at low recoil energy. The bremsstrahlung background is different: most of it puts a hard photon in the calorimeter and leaves a recoil near the beam energy, so it peaks at 8 GeV. A missing-momentum threshold removes that peak while keeping the soft signal.

The same logic works for electrons and positrons. The electron mode is the baseline. The positron mode adds annihilation, which produces the resonance at 90 MeV and a different visible final state.
-->
