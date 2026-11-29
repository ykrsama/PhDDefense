---
layout: default
class: content-slide slide-filter-performance
transition: fade
clicks: 0
title: "Inclusive Truth Filter"
---

<div class="eyebrow">Event simulation and reconstruction</div>

# Inclusive Truth Filter

<div class="filter-efficiency-line"><span>Filter on <b>Tracker missing momoentum</b> and <b>ECAL Total Energy</b></span><LaTeX formula="\epsilon_{\rm filter}=\frac{N_{\rm stored}}{N_{\rm EOT}}=\frac{270310}{2\times10^{10}}\simeq \textcolor{#ceab6e}{0.0014\%}"/></div>

<div class="filter-pair">
<figure class="filter-item">
<div class="filter-check-plot"><Plot src="physics-output/generator-filter-ecal-cut.png"/></div>
<figcaption><strong>ECAL-energy selection.</strong> Only 0.11% of the prefiltered sample with a reconstructed recoil track passes <i>E</i><sub>ECAL</sub> &lt; 4 GeV.</figcaption>
</figure>
<figure class="filter-item">
<div class="filter-check-plot"><Plot src="physics-output/generator-filter-tracker-missing-p-cut.png"/></div>
<figcaption><strong>Tracker Missing Momentum.</strong> Six events out of 2×10<sup>7</sup> EOT cross the 4 GeV threshold after reconstruction and also pass the truth ECAL-energy cut (Safe for analysis, only make filter effciency slightly worse).</figcaption>
</figure>
</div>

<p class="filter-closure">The selctions are much looser than signal selection cuts. Validation is done by cutflow study against analysis before Inclusive Truth Filter.</p>

<!--
In the inclusive production test, I stored roughly a quarter of a million events from twenty billion incident electrons. That is about one saved event per seventy thousand beam electrons, or roughly five orders of magnitude fewer stored records.

On the left, only about a tenth of a percent of the prefiltered sample with a reconstructed recoil track has ECAL energy below 4 GeV. On the right, the blue histogram selects one reconstructed recoil track and reconstructed missing momentum above 4 GeV. The horizontal axis is truth missing momentum. Adding truth ECAL energy below 4 GeV leaves six threshold-migration events in twenty million incident electrons.

To make sure this aggressive filtering does not bias the physics, I compared the survival distributions against an unfiltered reference sample. The selection-level quantities — recoil energy, ECAL energy, missing momentum — agree within statistical uncertainties between the filtered and unfiltered samples. The filter only discards events that would already fail the analysis selection; it does not change the shape or normalisation of the surviving sample.
-->
