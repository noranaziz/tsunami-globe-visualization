// color legend

// Libraries
import * as d3 from "d3"; // d3 library

// dictionary for tsunami causes
// 0 was removed because it was cleaned from the data
const causes = {
    1: "Earthquake",
    2: "Questionable Earthquake",
    3: "Earthquake & Landslide",
    4: "Volcano & Earthquake",
    5: "Volcano, Earthquake, & Landslide",
    6: "Volcano",
    7: "Volcano & Landslide",
    8: "Landslide",
    9: "Meteorological",
    10: "Explosion",
    11: "Astronomical Tide"
}

// color scale for tsunami causes
const causeColor = d3.scaleOrdinal()
    .domain([1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11])
    .range([
        "#faafaa", // 1 earthquake
        "#faceaa", // 2 questionable earthquake
        "#fae9aa", // 3 earthquake + landslide
        "#e6faaa", // 4 volcano + earthquake
        "#bdfaaa", // 5 volcano + earthquake + landslide
        "#aafac5", // 6 volcano
        "#aafae9", // 7 volcano + landslide
        "#aaf2fa", // 8 landslide
        "#aac1fa", // 9 meteorological
        "#d7aafa", // 10 explosion
        "#faaae3"  // 11 astronomical tide
    ]);


const height = 265;
const width = 250;
const box = 15;
const boxSpacing = 20;

// container
const legend = d3.select("#legend")
    .append("svg")
    .attr("width", width)
    .attr("height", height);


// legend title
legend.append("text")
    .attr("x", 10)
    .attr("y", 20)
    .text("Tsunami Cause Legend")
    .style("font-size", "14px")
    .style("font-weight", "bold")
    .style("fill", "#ffffffff");

// group for all legend items
const legendItems = legend.selectAll(".legend-item")
  .data(causeColor.domain())
  .enter()
  .append("g")
  .attr("class", "legend-item")
  .attr("transform", (d, i) => `translate(15, ${i * boxSpacing + 35})`);

// color boxes
legendItems.append("rect")
  .attr("width", box)
  .attr("height", box)
  .attr("fill", d => causeColor(d))
  .style("outline", "1px solid black");

// labels
legendItems.append("text")
  .attr("x", box + 8)
  .attr("y", box / 2)
  .attr("dy", "0.35em")
  .text(d => causes[d])
  .style("font-size", "12px")
  .style("font-weight", "500")
  .style("fill", "#ffffffff");