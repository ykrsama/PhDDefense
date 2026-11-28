---
layout: default
class: content-slide slide-requirements-rationale
transition: fade
clicks: 0
title: "What sets these requirements?"
---

<div class="eyebrow">Physics motivation and DarkSHINE <BaselineBadge/></div>

# What sets these requirements?

<div class="req-grid">
<div class="req-card">
<div class="req">TAGGING TRACKER</div>
<h2>2% momentum resolution</h2>
<p>The signal region starts at 4 GeV missing momentum. A worse resolution smears hard bremsstrahlung, with true missing momentum near zero, across the threshold.</p>
<div class="value">↳ <LaTeX formula="4\,\mathrm{GeV}" /> missing-momentum boundary</div>
</div>
<div class="req-card">
<div class="req">TUNGSTEN TARGET</div>
<h2>0.1 radiation length</h2>
<p>Thin enough to limit multiple scattering that would degrade the recoil measurement; thick enough to give a usable dark-photon production rate.</p>
<div class="value">↳ <LaTeX formula="350\,\mu\mathrm{m}" /> tungsten</div>
</div>
<div class="req-card">
<div class="req">RECOIL TRACKER</div>
<h2>30 MeV to 2 GeV</h2>
<p>The signal recoil carries only part of the beam energy and can be very soft, close to the radiative endpoint.</p>
<div class="value">↳ soft-recoil acceptance</div>
</div>
<div class="req-card">
<div class="req">HADRONIC CALORIMETER</div>
<h2>10⁻⁵ neutron veto</h2>
<p>At 3×10¹⁴ EOT, even a small inefficiency for energetic neutrons leaves background events after the full selection.</p>
<div class="value">↳ <LaTeX formula="E_n\gtrsim2\,\mathrm{GeV}" /> veto threshold</div>
</div>
</div>

<div class="takeaway">The detector is designed around the 4 GeV missing-momentum threshold and the high-energy neutron tail.</div>

<!--
Each requirement follows from the missing-momentum measurement.

The tagging-tracker momentum resolution of 2 percent at 8 GeV sets the precision of the missing-momentum measurement. The signal region starts at 4 GeV. If the resolution were much worse, hard bremsstrahlung events with true missing momentum near zero would migrate into the signal region and dominate the background.

The tungsten target is 0.1 radiation lengths, about 350 micrometres. It is thin enough to limit multiple scattering that would degrade the recoil measurement, and thick enough to give a usable production rate.

The recoil tracker covers 30 MeV to 2 GeV because the signal recoil carries only a fraction of the beam energy, and near the radiative endpoint it can be very soft.

The HCAL veto of 10 to the minus 5 above 2 GeV is the hardest requirement. The dominant residual background is photonuclear production of hard neutrons that escape the ECAL. At 3 times 10 to the 14 electrons on target, even a small inefficiency leaves too many surviving events. The 2 GeV threshold matches the neutron energy above which the HCAL is fully efficient.
-->
