---
title: Parasitology and drug resistance
nav:
  parent: /research/
  order: 3
  title: Parasitology and drug resistance
---

# Parasitology and drug resistance

<div class="research-hero-art"><span class="area-icon">{% include art/area-drug.svg %}</span></div>

We use natural variation in *C. elegans* and *C. briggsae* to find the genes that underlie anthelmintic resistance. Dose-response studies across 26 anthelmintics in genetically diverse *C. elegans* strains, and across nine drugs in wild *C. briggsae* strains, showed heritable variation within and across drug classes, which tells us which drugs to prioritize for genome-wide association studies. With these mappings, we found that most natural variation in albendazole resistance in *C. elegans* comes from many distinct alleles of the beta-tubulin gene *ben-1*, and we identified the cytochrome P450 gene *cyp-35D1* as the first locus independent of beta-tubulin to play a role in benzimidazole resistance.

We use genome editing to test whether beta-tubulin alleles found in parasite populations cause resistance. Every parasite allele we introduced into *C. elegans*, from the canonical F167Y, E198A, and F200Y alleles to newly identified alleles at position 198, conferred benzimidazole resistance, and competitive fitness assays measured their effects with and without the drug. With collaborators, we validated a new beta-tubulin resistance allele, Q134H, from the dog hookworm *Ancylostoma caninum*, in which benzimidazole resistance is widespread across the USA.

We also study resistance to macrocyclic lactones such as ivermectin, where we found two new loci that underlie natural differences in *C. elegans* abamectin responses, and to other anthelmintics, including emodepside, crystal toxins, and closantel. Because some resistance mechanisms must be studied directly in parasites, we have expanded our work to the rodent ascarid *Heterakis spumosa*, poultry ascarids, the dog hookworm, and the dog heartworm. In poultry ascarids, for example, we found fenbendazole resistance in all eight *Heterakis gallinarum* isolates and one of 13 *Ascaridia galli* isolates that we tested.

{% include section.html %}

## Related papers

Papers from our publication list whose titles match this theme. The list updates on its own as new papers appear.

{% assign project = site.data.projects | where: "slug", "anthelmintic-resistance" | first %}
{% include lab-key.html %}

{% include list.html data="citations" component="citation" style="rich" filter=project.filter %}

{% include button.html link="research" text="Back to research" icon="fa-solid fa-arrow-left" style="bare" %}
