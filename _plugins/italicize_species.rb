# Andersen Lab addition: put genus and species names, and Latin phrases like
# in vivo and de novo, in italics on every page
# (Erik, Dec 18, 2026). Runs after each HTML page is built, so it also covers
# paper titles that come in from ORCID and anything added later. It only
# touches text between tags, never attributes, and leaves text that is already
# in <i> or <em>, and text in <head>, <script>, <style>, <code>, <pre>, <svg>
# and <textarea>, alone. Add a new genus or species to the lists below.

module Jekyll
  module ItalicizeSpecies
    GENERA = %w[
      Caenorhabditis Haemonchus Ancylostoma Heterakis Ascaridia Ascaris
      Pristionchus Brugia Necator Trichuris Teladorsagia Ostertagia Cooperia
      Strongyloides Oscheius Dirofilaria Onchocerca Toxocara Trichostrongylus
      Parascaris Steinernema Heterorhabditis Panagrellus Nippostrongylus
      Heligmosomoides Wuchereria Oesophagostomum Nematodirus Uncinaria
      Meloidogyne Globodera Bursaphelenchus Drosophila Saccharomyces
      Escherichia Bacillus Pseudomonas Staphylococcus Serratia Arabidopsis
      Plasmodium Comamonas Stenotrophomonas Ochrobactrum Enterobacter
    ].freeze

    SPECIES = %w[
      elegans briggsae tropicalis remanei nigoni inopinata latens brenneri
      japonica sinica wallacei doughertyi contortus caninum ceylanicum duodenale
      braziliense spumosa galli dissimilis suum lumbricoides pacificus malayi
      timori americanus muris trichiura circumcincta cincta oncophora
      stercoralis ratti tipulae immitis volvulus canis cati colubriformis
      equorum carpocapsae bacteriophora redivivus brasiliensis polygyrus
      bancrofti dentatum battus stenocephala incognita rostochiensis
      xylophilus melanogaster cerevisiae coli thuringiensis subtilis
      aeruginosa aureus marcescens thaliana falciparum aquatica
    ].freeze

    SKIP_TAGS = %w[i em head script style code pre svg textarea title].freeze

    GENUS_RE = GENERA.join('|')
    SPECIES_RE = SPECIES.join('|')
    # Genus species, or G. species, or the genus alone; "sp." and "spp." stay roman
    NAME = /\b(?:(?:#{GENUS_RE})\s+(?:#{SPECIES_RE})\b|[A-Z]\.(?:\s|&nbsp;)?(?:#{SPECIES_RE})\b|(?:#{GENUS_RE})\b)/

    # Latin phrases (Erik, Dec 18, 2026): italic wherever they appear, any case
    SP = '(?:\\s|&nbsp;)+'
    LATIN = /\b(?:in#{SP}(?:vivo|vitro|situ|silico|utero)|ex#{SP}(?:vivo|situ)|de#{SP}novo|a#{SP}priori|a#{SP}posteriori|per#{SP}se|ad#{SP}hoc|et#{SP}al\b\.?)(?:\b|(?<=\.))/i

    def self.italicize(html)
      depth = Hash.new(0)
      html.split(/(<!--.*?-->|<[^>]*>)/m).map do |part|
        if part.start_with?('<')
          tag = part[%r{\A</?\s*([a-zA-Z0-9]+)}, 1]
          if tag
            tag = tag.downcase
            if SKIP_TAGS.include?(tag) && !part.end_with?('/>')
              depth[tag] += part.start_with?('</') ? -1 : 1
              depth[tag] = 0 if depth[tag] < 0
            end
          end
          part
        elsif depth.values.any?(&:positive?)
          part
        else
          part.gsub(NAME) { |m| "<i>#{m}</i>" }.gsub(LATIN) { |m| "<i>#{m}</i>" }
        end
      end.join
    end
  end
end

Jekyll::Hooks.register [:pages, :documents], :post_render do |item|
  next unless item.output_ext == '.html' || item.output_ext.nil? && item.output.to_s.include?('<html')
  item.output = Jekyll::ItalicizeSpecies.italicize(item.output)
end
