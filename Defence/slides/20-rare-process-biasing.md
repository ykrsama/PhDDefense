---
layout: default
class: content-slide slide-biasing
transition: fade
clicks: 0
title: "Rare-process biasing and physical normalisation"
---

<div class="eyebrow">Event simulation and reconstruction</div>

# Rare-process biasing and physical normalisation

<div class="bias-physics"><section class="method-panel tone-gold"><div class="panel-kicker">01 | Enrich the physics of interest</div><h2>Choose process, material and energy</h2><ul><li>PN, EN or muon-pair production in the target / ECAL</li><li>Increase the selected interaction cross section above an energy threshold</li><li>Simulate secondary interactions, energy deposits and leakage</li></ul><div class="formula-band"><LaTeX formula="\frac{dn_1}{v\,dt}=-\langle\sigma\rangle n_1n_2" /></div>
<div class="bias-defs">
<div><b>σ<sub>rare</sub>:</b> cross section of successfully generated rare process</div>
<div><b>σ<sub>pool</sub>:</b> cross section of produced biasing particle passing the <i>BiasEmin</i> cut</div>
<div><b>σ<sub>extra</sub>:</b> σ<sub>pool</sub> − σ<sub>rare</sub></div>
</div></section><section class="chart-stage tone-blue"><div class="section-label blue">02 | Measure the production rate of rare background processes</div><div class="bias-scan"><Plot src="physics-output/bias-gmm-ecal.png" plain/></div><div class="bias-probability"><div class="section-label blue">Probability of a rare process at bias factor <i>x</i></div><div class="formula-band" style="font-size:16px"><LaTeX formula="P(x)=\frac{kx}{kx+1}\left(1-e^{-p(kx+1)}\right)" /></div></div>
<p class="bias-rate-note">Physical rate: eligible beam fraction × <i>P</i>(<i>b</i> = 1).</p></section></div>


<!--
Biasing increases the statistics for rare photonuclear, electronuclear and muon-pair final states. I select the process, material region and energy threshold, then enhance its interaction cross section. Geant4 simulates the secondary interactions, energy deposits and leakage.

The interaction rate follows dn1 over v dt equals minus langle sigma rangle n1 n2. For a bias factor x, the probability of a rare process is P of x, with k and p describing the biasing efficiency; the ECAL muon-pair scan shows this probability rising and then saturating. I fit the dependence and evaluate the physical probability at bias factor one. The cross sections are separated into sigma rare for the successfully generated process, sigma pool for the produced biasing particle passing the BiasEmin cut, and sigma extra as pool minus rare. Multiplying the eligible beam fraction by the physical probability gives the process rate per incident particle, which sets the expected event count at a given EOT or POT.
-->
