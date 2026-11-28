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

<div class="takeaway">Every number follows from the missing-momentum measurement — the next page gives the physics reason for each.</div>

<!--
This table collects the detector requirements that drive the DarkSHINE design. The tagging tracker needs a hit precision below 10 micrometres and a momentum resolution below 2 percent at 8 GeV. The tungsten target is 0.1 radiation lengths, about 350 micrometres. The recoil tracker must cover 30 MeV to 2 GeV with the same hit precision. The LYSO calorimeter needs high granularity and precise electromagnetic energy measurement. The hadronic calorimeter needs a neutron veto inefficiency below 10 to the minus 5 above 2 GeV, and below 10 to the minus 3 at lower energies.

These numbers are not a wish list. Each one is set by the physics of a missing-momentum search, and I will show the reason for each on the next page.
-->
