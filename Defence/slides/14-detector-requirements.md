---
layout: default
class: content-slide slide-requirements
transition: fade
clicks: 0
title: "Detector requirements for a missing-energy search"
---

<div class="eyebrow">Physics motivation and DarkSHINE <BaselineBadge/></div>

# Detector requirements for a missing-energy search

<div class="columns">
<div>
<table class="detector-requirements-table"><tbody>
<tr><th>Subsystem</th><th>Requirement / benchmark</th></tr>
<tr><td class="blue">Tagging tracker</td><td>Hit resolution <LaTeX formula="&lt;10\,\mu\mathrm{m}" />; momentum resolution <LaTeX formula="&lt;2\%" /> at 8 GeV</td></tr>
<tr><td class="rose">Tungsten target</td><td><LaTeX formula="0.1X_0\simeq350\,\mu\mathrm{m}" /></td></tr>
<tr><td class="blue">Recoil tracker</td><td>Accept recoils from <LaTeX formula="\sim30\,\mathrm{MeV}" /> to 2 GeV; hit resolution <LaTeX formula="&lt;10\,\mu\mathrm{m}" /></td></tr>
<tr><td class="mint">LYSO ECAL</td><td>High granularity; precise e/γ energy measurement</td></tr>
<tr><td class="violet">Fe/scintillator HCAL</td><td>Neutron veto inefficiency <LaTeX formula="&lt;10^{-5}" /> for <LaTeX formula="E_n\gtrsim2\,\mathrm{GeV}" />; <LaTeX formula="&lt;10^{-3}" /> at lower energies</td></tr>
</tbody></table>
</div>
<div class="chart-stage tone-violet">
<div class="plot-mid"><PhysicsScene compact narrow labels/></div>
</div>
</div>

<div class="takeaway">All results in this dissertation use Baseline 1.0. A Baseline 1.6 design is being developed in parallel. Its reconstruction is still being developed, so the positron analysis uses Baseline 1.0; I will come back to this in the outlook.</div>

<!--
This table collects the detector requirements that drive the DarkSHINE design. The tagging tracker needs a hit precision below 10 micrometres and a momentum resolution below 2 percent at 8 GeV. The tungsten target is 0.1 radiation lengths, about 350 micrometres. The recoil tracker must cover 30 MeV to 2 GeV with the same hit precision. The LYSO calorimeter needs high granularity and precise electromagnetic energy measurement. The hadronic calorimeter needs a neutron veto inefficiency below 10 to the minus 5 above 2 GeV, and below 10 to the minus 3 at lower energies.

These numbers are not a wish list. Each one follows from the measurement. The 2 percent momentum resolution protects the 4 GeV missing-momentum threshold from bremsstrahlung migration. The 0.1 radiation length target limits multiple scattering. The recoil tracker spans 30 MeV to 2 GeV because the signal recoil is soft. The 10 to the minus 5 neutron veto is set by the photonuclear neutron tail at 3 times 10 to the 14 electrons on target.
-->
