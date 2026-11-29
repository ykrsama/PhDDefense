---
layout: default
class: content-slide slide-xbb
transition: fade
clicks: 0
title: "Xbb tagger performance"
---

<div class="eyebrow">ATLAS qualification task · Xbbv3</div>

# Xbb tagger performance

<p class="xbb-lead">The tagger is not characterized by one working point: its efficiency and mistag are functions of mass and flavor, and the calibration has to carry that dependence into analysis.</p>

<div class="xbb-main">
<div class="xbb-left">
<figure class="xbb-result">
<img src="/figures/atlas/xbb_efficiency.png" alt="Xbbv3 efficiency versus pT for mS = 50 to 150 GeV"/>
</figure>
<figure class="xbb-concept">
<img src="/figures/atlas/xbb_cdi_concept.png" alt="CDI concept: calibration group, CDI file, ATLAS analyses"/>
</figure>
<p class="xbb-reading">The efficiency map spans ε = 0.45–0.66 over <i>m</i><sub>S</sub> = 50–150 GeV; its shape follows Δ<i>R</i> ≈ 2<i>m</i>/<i>p</i><sub>T</sub>, not a single working point.</p>
</div>

<div class="xbb-right">
<div class="xbb-matrix">
<div class="xbb-corner"></div>
<div class="xbb-head">Signal <i>X</i> → <i>bb</i></div>
<div class="xbb-head">Background (V+jets, ttbar)</div>

<div class="xbb-rowhead">Mass</div>
<div class="xbb-cell"><b>ε(<i>m</i><sub>X</sub>) = 0.45–0.66</b><span>smaller <i>m</i><sub>X</sub> → smaller Δ<i>R</i> ≈ 2<i>m</i>/<i>p</i><sub>T</sub> → higher ε at high <i>p</i><sub>T</sub></span></div>
<div class="xbb-cell"><b>Mistag vs <i>p</i><sub>T</sub></b><span>ttbar and <i>Z</i>+jets differ at the same flavor: jet substructure is different → no ttbar calibration transfer</span></div>

<div class="xbb-rowhead">Flavor</div>
<div class="xbb-cell"><b>Leading-two-subjet labels</b><span>bb/cc/bc/bl/cl/ll; removes label ambiguity before any efficiency is quoted</span></div>
<div class="xbb-cell"><b>bb 35% → ll &lt; 10<sup>−4</sup></b><span>bb ~35%, bc ~5%, bl/cc ~0.2–1%, cl ~0.02–0.1%</span></div>
</div>

<div class="xbb-cal">
<div class="xbb-cal-head">Calibration chain</div>
<div class="xbb-cal-eq">SF<sub>Data–Alt</sub> = SF<sub>Data–Nom</sub> × ε<sup>MC</sup><sub>Nom</sub> / ε<sup>MC</sup><sub>Alt</sub></div>
<div class="xbb-cal-line">MC-to-MC SF → validated <i>2023-Xbb2020v3-MC16-CDI.root</i> → BTaggingEfficiencyTool r21</div>
</div>
</div>
</div>

<div class="takeaway">A response map, not a number: mass and flavor set both efficiency and mistag, and the CDI carries that map into analysis.</div>

<!--
This page is a summary of the ATLAS qualification task I did with Bingxuan Liu. Xbbv3 is a feed-forward NN tagger for large-R jets from X to bb. The key point is that the tagger cannot be summarized by a single working point: its response depends on the resonance mass and on the jet flavor.

The left figure shows the mass dependence for dark Higgs masses from 50 to 150 GeV, compared with Z to bb and H to bb. The efficiency spans about 0.45 to 0.66. The trend is physical: at fixed pT, a smaller mX gives a smaller Delta R between the two b jets, so the tagger is more efficient; the effect is clearest at high pT.

The matrix organizes the rest of the performance study. For signal, the mass axis is the efficiency map, and the flavor axis is the leading-two-subjet labeling, bb/cc/bc/bl/cl/ll. For background, the mass axis is the mistag versus pT, and the key result is that ttbar and Z+jets differ even at the same flavor because the jet substructure is different, so the ttbar calibration cannot be transferred. The flavor axis is the mistag hierarchy: bb about 35 percent, bc about 5 percent, bl and cc at 0.2 to 1 percent, cl at 0.02 to 0.1 percent, and light flavor below 1e-4.

The calibration chain is at the bottom. The Data-MC scale factor is corrected by the MC-to-MC ratio, so analyses using an alternative generator get the correct efficiency. I produced and validated the 2023 Xbb CDI and integrated it into BTaggingEfficiencyTool in r21. The remaining limitations are the limited Z to cc statistics and the need for a dedicated V+jets data calibration.
-->
