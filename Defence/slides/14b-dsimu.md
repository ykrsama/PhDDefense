---
layout: default
class: content-slide slide-dsimu
transition: fade
clicks: 0
title: "DSimu: detector simulation"
---

<div class="eyebrow">Event simulation and reconstruction</div>

# DSimu: detector simulation

<div class="dsimu-grid"><section><p>Independently developed based on Geant4 with C++17 standard.</p><b>Key features:</b><ul><li><strong class="red">Multi-Threading</strong> <strong>supported</strong></li><li><b>BSM signal process simulation:</b> integrated with MadGraph / CalHEP <span class="red">Look-up table</span></li><li><b>Rare SM processes:</b> <span class="red">Biasing technique</span> for selected particles in selected logical volumes</li><li><strong class="gold">Truth Filter</strong>: select events of interest on-the-fly using truth information</li><li><b>Flexible detector construction:</b> parameterized placement, GDML import, or configuration files</li><li><b>Bounding volume hierarchy</b> for geometry navigation</li><li>DMagnet: <b>non-uniform magnetic field</b> imported from Mathematica</li><li><strong class="red">Full Optical Physics Simulation</strong></li></ul></section>
<Plot src="/physics-output/schBkg_2D_ECAL_HCAL_trim.png" alt="Inclusive sample distribution with the signal region outlined and labelled" fit="contain" caption="Increase of statistics (around signal region) are important and challanging in simulating rare background experiments"/>
</div>

<!--
DSimu is independently developed on Geant4 using C++17. It supports multi-threaded simulation and imports BSM signal processes through MadGraph or CalHEP look-up tables. For rare Standard Model processes, biasing enhances selected particles in selected logical volumes. A truth filter selects events of interest as they are generated. Detector construction supports parameterized placement, GDML, and configuration files. The framework also uses a bounding volume hierarchy for geometry navigation, supports non-uniform DMagnet fields imported from Mathematica, and includes full optical physics. The ECAL-HCAL distribution illustrates the low-energy signal region against the inclusive sample.
-->

<style>
.slide-dsimu .dsimu-grid{display:grid;grid-template-columns:1.12fr .88fr;gap:24px;height:455px;align-items:stretch}
.slide-dsimu .dsimu-features{padding:13px 18px;border-left:3px solid #ceab6e;background:#ffffff05}
.slide-dsimu .dsimu-lead{font-size:17px;font-weight:600;margin:0 0 10px;color:var(--fg-0)}
.slide-dsimu .dsimu-features h2{font-size:18px;margin:0 0 8px;color:#ceab6e}
.slide-dsimu .dsimu-features ul{margin:0;padding-left:20px;font-size:14px;line-height:1.36}
.slide-dsimu .dsimu-features li{margin:0 0 5px}
.slide-dsimu .dsimu-figure{margin:0;min-width:0;display:flex;flex-direction:column;justify-content:center}
.slide-dsimu .dsimu-figure img{display:block;width:100%;height:360px;object-fit:contain;background:transparent}.slide-dsimu .red{color:#c9151e}.slide-dsimu .gold{color:#b08a42}
.slide-dsimu .dsimu-figure figcaption{font-size:12px;color:var(--fg-1);text-align:center;margin-top:4px}
</style>
