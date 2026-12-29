"use strict";
(function () {
  var FIELDS = [
    "style", "name", "username", "role", "company", "location", "about",
    "skills", "projects", "email", "website", "linkedin", "x",
    "instagram", "youtube"
  ];

  var SAMPLE = {
    style: "founder",
    name: "Zilly Shah",
    username: "Tzassociates-51214",
    role: "E-commerce Growth Strategist & Web Developer — Founder, TZ Associates",
    company: "TZ Associates",
    location: "Faisalabad, Pakistan",
    about:
      "I build Shopify stores that convert — and scale them with Meta Ads\n" +
      "COD profit systems, checkout fixes and n8n automation for e-commerce brands\n" +
      "Building digital experiences, automating possibilities, enabling growth",
    skills: "Shopify, Meta Ads, JavaScript, n8n, CRO",
    projects:
      "COD Profit Calculator | https://github.com/Tzassociates-51214/shopify-cod-profit-calculator | Real COD profit after RTO, courier charges and ad spend\n" +
      "n8n Shopify COD Order Logger | https://github.com/Tzassociates-51214/n8n-shopify-cod-order-logger | Auto-log and risk-flag new Shopify orders in Google Sheets",
    email: "pinspiremedia1234@gmail.com",
    website: "",
    linkedin: "",
    x: "",
    instagram: "",
    youtube: ""
  };

  function el(id) { return document.getElementById(id); }

  function readInput() {
    var input = { showStats: el("showStats").checked };
    FIELDS.forEach(function (field) { input[field] = el(field).value; });
    return input;
  }

  function render() {
    var input = readInput();
    var markdown = window.ProfileReadmeGenerator.generateReadme(input);
    el("output").value = markdown;
    el("count").textContent = markdown.length + " characters";

    var warnings = window.ProfileReadmeGenerator.validate(input);
    var box = el("warnings");
    box.hidden = warnings.length === 0;
    box.textContent = warnings.join(" ");
  }

  function setStatus(message) {
    el("status").textContent = message;
  }

  FIELDS.forEach(function (field) {
    el(field).addEventListener("input", render);
    el(field).addEventListener("change", render);
  });
  el("showStats").addEventListener("change", render);

  el("sample").addEventListener("click", function () {
    FIELDS.forEach(function (field) { el(field).value = SAMPLE[field] || ""; });
    el("showStats").checked = false;
    render();
    setStatus("Sample loaded — replace it with your own details.");
  });

  el("clear").addEventListener("click", function () {
    FIELDS.forEach(function (field) { el(field).value = field === "style" ? "minimal" : ""; });
    el("showStats").checked = false;
    render();
    setStatus("");
  });

  el("copy").addEventListener("click", function () {
    var text = el("output").value;
    function done() { setStatus("Copied. Paste it into your profile repo's README.md."); }
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(done, function () {
        el("output").select();
        document.execCommand("copy");
        done();
      });
    } else {
      el("output").select();
      document.execCommand("copy");
      done();
    }
  });

  el("download").addEventListener("click", function () {
    var blob = new Blob([el("output").value], { type: "text/markdown" });
    var url = URL.createObjectURL(blob);
    var link = document.createElement("a");
    link.href = url;
    link.download = "README.md";
    document.body.appendChild(link);
    link.click();
    link.remove();
    URL.revokeObjectURL(url);
    setStatus("README.md downloaded.");
  });

  render();
})();
