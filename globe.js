// Globe and Slider

// import libraries
import * as d3 from "d3"; // d3 library
import Globe from "globe.gl"

// create globe
const world = Globe()(
    document.getElementById("app"))
    .globeImageUrl("https://unpkg.com/three-globe/example/img/earth-blue-marble.jpg")
    .bumpImageUrl("https://unpkg.com/three-globe/example/img/earth-topology.png")
    .backgroundImageUrl("https://unpkg.com/three-globe/example/img/night-sky.png");

// dictionary for tsunami causes
const causes = {
    0: "Unknown",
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
    .domain([0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11])
    .range([
        "#cccccc", // 0 unknown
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

// load tsunami data
d3.csv("tsunamiClean.csv").then(data => {


    // convert fields
    data.forEach(d => {
        d.country = d.Country;
        d.location = d["Location Name"];
        d.lat = +d.Latitude;
        d.long = +d.Longitude;
        d.year = +d.Year;
        d.waterHeight = +d["Maximum Water Height (m)"];
        d.cause = +d["Tsunami Cause Code"];
    });

    // add tsunami points to globe
    world
    .pointsData(data)
    .pointLat(d => d.lat)
    .pointLng(d => d.long)
    .pointColor(d => causeColor(d.cause))
    .pointResolution(30)
    .pointRadius(0.30)
    .pointAltitude(d => 0.03 + Math.min(d.waterHeight / 50, 0.15))
    .pointLabel(d => `
        <div style="font-size:14px;">
            <b>Location:</b> ${d.location}, ${d.country}<br>
            <b>Year:</b> ${d.year}<br>
            <b>Cause Code:</b> ${d.cause} - ${causes[d.cause]}<br>
            <b>Max Water Height:</b> ${d.waterHeight} m
        </div>
    `);

    // slider
    const years = data.map(d => d.year);
    const minYear = d3.min(years);
    const maxYear = d3.max(years);

    const sliderWidth = 550;
    const sliderHeight = 70;

    const slider = d3.select("#slider")
        .append("svg")
        .attr("width", sliderWidth)
        .attr("height", sliderHeight);

    // Slider axis, exponential
    const x = d3.scalePow()
        .exponent(4.5)
        .domain([minYear, maxYear])
        .range([20, sliderWidth-20]);

    const tickValues = [-1500, 0, 1400, 1600, 1700, 1800, 1900, 2000];

    slider.append("g")
        .attr("transform", `translate(0, ${sliderHeight/2})`)
        .attr("color", "white")
        .call(d3.axisBottom(x).tickValues(tickValues).tickFormat(d3.format("d")).tickPadding(5));
    
    const brush = d3.brushX()
        .extent([[20,10], [sliderWidth - 20, sliderHeight - 20]])
        .on("brush end", brushed);


    // slider labels
    const minLabel = slider.append("text")
        .attr("class", "minLabel")
        .attr("text-anchor", "middle")
        .attr("y", 20)
        .attr("x", x(minYear))
        .attr("fill", "white")
        .text(minYear);

    const maxLabel = slider.append("text")
        .attr("class", "maxLabel")
        .attr("text-anchor", "middle")
        .attr("y", 20)
        .attr("x", x(maxYear))
        .attr("fill", "white")
        .text(maxYear);

    // brush
    function brushed(event){
        const selection = event.selection;
        if (!selection) return;

        const[x0,x1] = selection.map(x.invert);
        const minVal = Math.round(x0);
        const maxVal = Math.round(x1);

        console.log("Brush moved:", minVal, maxVal);

        minLabel.attr("x", x(minVal)).text(minVal);
        maxLabel.attr("x", x(maxVal)).text(maxVal);
            
        updateGlobe(data, minVal, maxVal);
    }

    slider.append("g")
        .attr("class", "brush")
        .call(brush)
        .call(brush.move, [x(minYear), x(maxYear)]);

    updateGlobe(data, minYear, maxYear);
});

// Update the points based on the slider
function updateGlobe(data, minYear, maxYear) {
  const filtered = data.filter(d => d.year >= minYear && d.year <= maxYear);

  world.pointsData(filtered)
       .pointLat(d => d.lat)
       .pointLng(d => d.long)
       .pointColor(d => causeColor(d.cause))
       .pointResolution(30)
       .pointRadius(0.30)
       .pointAltitude(d => 0.03 + Math.min(d.waterHeight / 50, 0.15))
       .pointLabel(d => `
          <div style="font-size:14px;">
              <b>Location:</b> ${d.location}, ${d.country}<br>
              <b>Year:</b> ${d.year}<br>
              <b>Cause Code:</b> ${d.cause} - ${causes[d.cause]}<br>
              <b>Max Water Height:</b> ${d.waterHeight} m
          </div>
       `);
}