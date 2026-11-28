---
layout: default
class: content-slide slide-likelihood
transition: fade
clicks: 0
title: "Combined statistical interpretation"
---

<div class="eyebrow">Positron-beam-mode analysis</div>

# Combined statistical interpretation

<div class="panel-kicker" style="margin-bottom:6px;color:#bdbedd"><span class="ordinal">01</span>Build the signal prediction</div>
<div class="formula-band" style="font-size:24px"><LaTeX formula="s_i=\sum_cN_{\mathrm{prod},c}\eta_{ic},\qquad \mu\simeq\frac{\epsilon^2}{\epsilon_{\mathrm{ref}}^2}" /></div>

<div class="columns">
<div class="method-panel tone-blue">
<div class="panel-kicker"><span class="ordinal">02</span>Fit exclusive regions</div>
<h2 class="blue">Joint region model</h2>
<ul><li>Three mutually exclusive signal regions</li><li>One signal strength for all mechanisms</li><li>All channel-to-region migrations</li><li>Nuisance parameters profiled in the fit</li></ul>
</div>
<div class="method-panel tone-gold">
<div class="panel-kicker"><span class="ordinal">03</span>Expected limit</div>
<h2 class="gold">Asymptotic CL<sub>s</sub></h2>
<p class="small">Background-only expectation with <LaTeX formula="\mathrm{CL}_s" /> and profile likelihood at the Asimov data set.</p>
<div class="formula-band" style="font-size:20px"><LaTeX formula="\lambda(\mu)=\frac{\mathcal L(\mu,\hat{\hat{\theta}}_\mu)}{\mathcal L(\hat\mu,\hat\theta)}" /></div>
<p class="small muted">No pseudo-experiments; detector systematics not yet modelled.</p>
</div>
</div>

<div class="source">arXiv:2609.05900</div>

<!--
At each mass point, I sum all three production mechanisms in every signal region, including migration, weighted by a common signal-strength parameter that scales with epsilon squared.

I combine the three exclusive regions in a binned profile likelihood and profile the nuisance parameters. The expected 90 percent confidence-level limit uses CLs and the asymptotic profile likelihood under the background-only hypothesis, evaluated at the Asimov data set.

Two scope statements. First, I use the asymptotic approximation rather than pseudo-experiments; for a prospective study at this stage that is the appropriate choice. Second, the background uncertainty model covers the extrapolation shape uncertainty, which is the dominant contribution I can estimate from simulation. Detector-level systematics — hadronic calibration, digitisation parameters, veto efficiencies — are not modelled until prototype measurements exist. The result is an expected reach under the stated benchmark, not a final experimental limit.
-->
