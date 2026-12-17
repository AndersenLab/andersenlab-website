require 'liquid'
require 'open3'
require 'set'

# Andersen Lab additions:
#   1. lab_mark filter: is a paper's author one of the lab's postdocs or
#      graduate students? Each person gets one fixed mark, the role they had
#      when they joined the lab (Erik, Dec 17, 2026). Roles come from
#      _data/alumni.yaml (Postdoctoral researchers, Graduate students) and
#      _members (postdoc, phd). A paper from before the person joined is not
#      marked. Names written another way on papers go in _data/lab_names.yaml.
#   2. page.last_updated: the date of the last git commit that changed the
#      page's own file or the data it lists (papers, alumni, members, news).

module Jekyll
  module LabMarks
    def self.fold(text)
      text.to_s.unicode_normalize(:nfd).gsub(/\p{Mn}/, '')
        .tr("’", "'").gsub(/[.\-]/, ' ').downcase
    end

    # every "first-initial surname" key a name can be written as
    def self.keys(name)
      text = fold(name)
      nicknames = text.scan(/\(([^)]*)\)/).flatten
      words = text.gsub(/\([^)]*\)/, ' ').split
      return [] if words.empty?
      surname = words.last
      firsts = [words.first] + nicknames.map { |n| n.split.first }.compact
      firsts.map { |f| "#{f[0]} #{surname}" }.uniq
    end

    def self.start_year(years)
      found = years.to_s.scan(/\d{4}/).first
      found ? found.to_i : 0
    end

    def self.roster(site)
      @roster ||= {}
      @roster[site.object_id] ||= begin
        people = []
        (site.data['alumni'] || []).each do |a|
          mark = { 'Postdoctoral researchers' => 'postdoc', 'Graduate students' => 'grad' }[a['group']]
          people << [a['name'], mark, start_year(a['years'])] if mark
        end
        (site.collections['members']&.docs || []).each do |m|
          mark = { 'postdoc' => 'postdoc', 'phd' => 'grad' }[m.data['role']]
          people << [m.data['name'], mark, start_year(m.data['years'])] if mark
        end
        (site.data['lab_names'] || []).each do |e|
          people << [e['name'], e['mark'], start_year(e['from'])] if e['name'] && e['mark']
        end
        index = {}
        people.each do |name, mark, start|
          keys(name).each { |k| index[k] = [mark, start] }
        end
        index
      end
    end
  end

  module LabMarkFilter
    # "postdoc", "grad", or "" for an author of a paper from the given date
    def lab_mark(author, date = nil)
      site = @context.registers[:site]
      year = date.to_s[0, 4].to_i
      LabMarks.keys(author).each do |k|
        found = LabMarks.roster(site)[k]
        next unless found
        mark, start = found
        return mark if year.zero? || year >= start
      end
      ''
    end
  end

  module LastUpdated
    DATA_DIRS = {
      'citations' => '_data/citations.yaml',
      'alumni' => '_data/alumni.yaml',
      'projects' => '_data/projects.yaml',
      'protocols' => '_data/protocols.yaml',
      'software' => '_data/software.yaml',
      'posts' => '_posts',
      'members' => '_members',
    }

    def self.git_date(paths)
      return nil if paths.empty?
      out, status = Open3.capture2('git', 'log', '-1', '--format=%cI', '--', *paths)
      return nil unless status.success? && !out.strip.empty?
      Time.parse(out.strip).localtime
    rescue StandardError
      nil
    end

    def self.sources(item)
      paths = [item.relative_path]
      text = item.content.to_s
      DATA_DIRS.each do |name, path|
        if text =~ /site\.data\.#{name}\b|data="#{name}"|site\.#{name}\b/ ||
           (name == 'members' && text.include?('portrait.html'))
          paths << path
        end
      end
      paths.uniq
    end
  end
end

Liquid::Template.register_filter(Jekyll::LabMarkFilter)

# set before any page renders, because a page's Liquid data is copied
# when its own rendering starts
Jekyll::Hooks.register :site, :pre_render do |site|
  (site.pages + site.documents).each do |item|
    next unless item.relative_path.to_s =~ /\.(md|html)$/
    date = Jekyll::LastUpdated.git_date(Jekyll::LastUpdated.sources(item))
    item.data['last_updated'] = date if date
  end
end
