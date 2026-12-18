# Andersen Lab addition: each member page's "See <name>'s papers" link
# (Erik, Dec 18, 2026). A paper gets the hidden search words
# "papers by <member name>" for every current member who is one of its
# authors, matched by first initial and surname from the member's name and
# aliases (see Jekyll::LabMarks.keys). The member page links to the
# Publications page with that phrase as the search, so the link finds the
# person however the publisher wrote their name.

module Jekyll
  module MemberPapers
    def self.roster(site)
      @roster ||= {}
      @roster[site.object_id] ||= site.collections['members'].docs.map do |doc|
        names = [doc.data['name']] + Array(doc.data['aliases'])
        keys = names.compact.flat_map { |n| Jekyll::LabMarks.keys(n) }.uniq
        [doc.data['name'], keys]
      end
    end

    def self.phrase(name)
      "papers by #{name}"
    end
  end

  module MemberPapersFilter
    # authors: a citation's author list; returns the hidden search words
    def member_papers(authors)
      site = @context.registers[:site]
      author_keys = Array(authors).flat_map { |a| Jekyll::LabMarks.keys(a.to_s) }
      MemberPapers.roster(site)
        .select { |_, keys| (keys & author_keys).any? }
        .map { |name, _| MemberPapers.phrase(name) }
        .join('; ')
    end

    # the search phrase a member page links to
    def member_papers_phrase(name)
      MemberPapers.phrase(name)
    end
  end
end

Liquid::Template.register_filter(Jekyll::MemberPapersFilter)
