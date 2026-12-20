// Fosmid browser (moved from the old Andersen Lab site, Dec 2026).
// Reads /files/fosmids.tsv (one row per N2 or CB4856 fosmid clone), draws the
// clones in the searched interval with Scribl, and fills the table.
// LAB_BASE is set on the page (fosmid/index.html).



var previous = "II:2000000-9000000";
var chrom_max_len = {"I":"15072434", "II":"15279421", "III":"13783801", 
                      "IV":"17493829", "V":"20924180", "X":"17718942",
                      "MtDNA": "13794"}

// Load Fosmid Data
d3.tsv(LAB_BASE + "/files/fosmids.tsv").get(function(error, d) {
    if (error) throw error;
    d.forEach(function(d) {
      d.start = +d.start;
      d.end = +d.end;
    });
    data = d;
     
      var table = d3.select("#ftable")
          .append("table")
          .classed("table table-condensed table-striped", true), 
          thead = table.append("thead"),
          tbody = table.append("tbody");

       var hrow = thead.append("tr")
            .selectAll("th")
            .data(Object.keys(data[0]))
            .enter()
            .append("th")
            .text(function(d) { return d; });

    // Initial Draw
    draw_fosmids($("#fosmid-search").val())
    });


    d3.select("#fosmid-search").on("input", function() {
      draw_fosmids(this.value);
    });

function draw_fosmids(i) {
  // Remove existing
      d3.selectAll("#ftable tbody tr").remove();
      if (i.search(":") > 0) {
        i = i.split(":")
        chrom = i[0];
        range = i[1];
        if (range.search("-") > 0) {
          range = range.split("-")
          start = parseInt(range[0].replace(/,/g,""));
          end = parseInt(range[1].replace(/,/g,""));
          if (end > start) {
            $("#search_input").removeClass("has-error");
            $("#helpBlock").hide();
            filter_results(chrom, start, end);
          } else {
          $("#search_input").addClass("has-error");
          $("#helpBlock").show();
        }
        }
        else{
          full_range(chrom);
        }

      }
}    

function comma(x) {
    return x.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",");
}

function full_range(chrom){
          $("#fosmid-search").val(chrom+":"+"0-"+chrom_max_len[chrom]);
}

function filter_results(chrom, start, end) {

    filter_data = data.filter(function(d) {
      subset_strain = $('input[name=strain]:checked').val();
      if (d["chromosome"] == chrom && 
            (
              (d["start"] >= start && d["end"] <= end)
               || 
               (d["start"] <= start && start <= d["end"])
               || 
               (d["end"] >= end && end >= d["start"])
            ) 
            &&
            ( d["strain"] == subset_strain || subset_strain == "Both" )
         )
         {
        return d
      }
    })

    var rows = d3.select("tbody").selectAll("tr")
      .data(filter_data)
    .enter()
      .append("tr");

    var cells = rows.selectAll("td")
      .data(function(row) {
          return d3.range(Object.keys(row).length).map(function(column, i) {
              if(["start", "end"].indexOf(Object.keys(row)[i]) >= 0) {
              return comma(row[Object.keys(row)[i]]);
              } else {
              return row[Object.keys(row)[i]];
            }
          }); 
      })
    .enter()
      .append("td")
      .text(function(d) { return d; });

   // Draw Gene Glyph
   // Get Canvas and Create Chart

   var canvas = $("#gene_glyph"); 
   var canv_width = canvas.parent().width()

   $("canvas").attr("width", canv_width);
   // Create Chart
   glyph = new Scribl(canvas[0], canv_width);
   glyph.redraw();

   glyph.laneBuffer = 2;
   glyph.trackBuffer = 5;
   glyph.scale.min = start - (end-start)*0.1;
   glyph.scale.max = end + (end-start)*0.1;

   filter_data.forEach(function(d) {
      track = glyph.addTrack().addLane();
      fosmid = track.addFeature( new Rect('gene', d["start"], d["end"] - d["start"], "+"));
      fosmid.name = d["clone"];
      if (d["strain"] == "N2") {
        fosmid.color = '#F79409';
      } else {
        fosmid.color = "#0080FF";
  
      }
      fosmid.text.color = 'white';
      fosmid.text.size = 18;
      fosmid.text.font = 'monospace';
   })

   glyph.laneSizes = (20 + (glyph.getFeatures().length/12)) / (glyph.getFeatures().length/12)

   $("canvas").attr("height", 480);
   glyph.draw();

   var boundary = document.getElementById("gene_glyph").getContext("2d");
    // Start
    boundary.beginPath();
    boundary.moveTo(glyph.pixelsToNts(start) + glyph.offset - glyph.pixelsToNts(glyph.scale.min), 15);
    boundary.lineTo(glyph.pixelsToNts(start) + glyph.offset - glyph.pixelsToNts(glyph.scale.min), 1000);
    boundary.strokeStyle = "#FF0000";
    boundary.stroke();
    // End
    boundary.beginPath();
    boundary.moveTo(glyph.pixelsToNts(end) + glyph.offset - glyph.pixelsToNts(glyph.scale.min), 15);
    boundary.lineTo(glyph.pixelsToNts(end) + glyph.offset - glyph.pixelsToNts(glyph.scale.min), 1000);
    boundary.strokeStyle = "#FF0000";
    boundary.stroke();



}

// Redraw canvas when the window is resized.
$(window).resize(function() {
    draw_fosmids($("#fosmid-search").val());
});

$('input[name=strain]').change(function() {
    draw_fosmids($("#fosmid-search").val());
})


$('button[type="button"]').on('click', function() { 
  $('.btn').removeClass("clicked")
  $(this).toggleClass('clicked')
   full_range(this.value)
   draw_fosmids($("#fosmid-search").val());
});



