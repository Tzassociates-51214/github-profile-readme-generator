/*
 * GitHub Profile README Generator — core logic
 * By Zilly Shah — TZ Associates · pinspiremedia1234@gmail.com
 * Dependency-free. Works in the browser and in Node (for tests).
 */
(function (global) {
  "use strict";

  var STYLES = ["minimal", "developer", "founder"];

  function clean(value) {
    return String(value == null ? "" : value).replace(/\s+/g, " ").trim();
  }

  // Escape characters that would break Markdown / inline HTML in a profile.
  function escapeMarkdown(value) {
    return clean(value)
      .replace(/\\/g, "\\\\")
      .replace(/([`*_{}[\]()#+|<>])/g, "\\$1");
  }

  // GitHub usernames: alphanumeric or single hyphens, max 39 chars.
  function sanitizeUsername(value) {
    var v = clean(value).replace(/^@/, "");
    if (!/^[A-Za-z0-9](?:[A-Za-z0-9-]{0,37}[A-Za-z0-9])?$/.test(v)) return "";
    if (v.indexOf("--") !== -1) return "";
    return v;
  }

  // Only http(s) URLs are emitted; anything else is dropped, never guessed.
  function sanitizeUrl(value) {
    var v = clean(value);
    if (!v) return "";
    if (!/^https?:\/\/[^\s<>"')]+$/i.test(v)) return "";
    return v;
  }

  function sanitizeEmail(value) {
    var v = clean(value);
    return /^[^\s@<>"']+@[^\s@<>"']+\.[^\s@<>"']+$/.test(v) ? v : "";
  }

  function splitList(value) {
    var items = Array.isArray(value) ? value : String(value || "").split(/[,\n]/);
    var seen = {};
    var out = [];
    items.forEach(function (item) {
      var v = clean(item);
      var key = v.toLowerCase();
      if (v && !seen[key]) {
        seen[key] = true;
        out.push(v);
      }
    });
    return out;
  }

  // One project per line: Name | https://url | Short description
  // URL and description are optional.
  function parseProjects(value) {
    var lines = Array.isArray(value) ? value : String(value || "").split(/\n/);
    var out = [];
    lines.forEach(function (line) {
      if (typeof line === "object" && line !== null) {
        if (clean(line.name)) {
          out.push({
            name: clean(line.name),
            url: sanitizeUrl(line.url),
            description: clean(line.description)
          });
        }
        return;
      }
      var parts = String(line || "").split("|").map(clean);
      if (!parts[0]) return;
      out.push({
        name: parts[0],
        url: sanitizeUrl(parts[1] || ""),
        description: parts.slice(2).join(" | ")
      });
    });
    return out;
  }

  // shields.io badge for a skill. The label is URL-encoded so skills like
  // "Node.js", "C++" or "Meta Ads" cannot break the image URL.
  function skillBadge(skill) {
    var label = encodeURIComponent(clean(skill).replace(/-/g, "--"));
    return (
      "![" + escapeMarkdown(skill) + "](https://img.shields.io/badge/" +
      label + "-111827?style=for-the-badge)"
    );
  }

  function socialLinks(input) {
    var defs = [
      ["LinkedIn", input.linkedin],
      ["X", input.x],
      ["Instagram", input.instagram],
      ["YouTube", input.youtube],
      ["Website", input.website]
    ];
    var out = [];
    defs.forEach(function (def) {
      var url = sanitizeUrl(def[1]);
      if (url) out.push("[" + def[0] + "](" + url + ")");
    });
    return out;
  }

  function validate(input) {
    var warnings = [];
    if (!clean(input.name)) warnings.push("Add your name — the heading needs it.");
    if (clean(input.username) && !sanitizeUsername(input.username)) {
      warnings.push("That GitHub username does not look valid, so profile links were left out.");
    }
    ["website", "linkedin", "x", "instagram", "youtube"].forEach(function (field) {
      if (clean(input[field]) && !sanitizeUrl(input[field])) {
        warnings.push("The " + field + " link is not a full http(s) URL, so it was left out.");
      }
    });
    if (clean(input.email) && !sanitizeEmail(input.email)) {
      warnings.push("That email does not look valid, so it was left out.");
    }
    return warnings;
  }

  function generateReadme(input) {
    input = input || {};
    var style = STYLES.indexOf(input.style) !== -1 ? input.style : "minimal";
    var name = clean(input.name) || "Your Name";
    var username = sanitizeUsername(input.username);
    var role = clean(input.role);
    var company = clean(input.company);
    var location = clean(input.location);
    var email = sanitizeEmail(input.email);
    var about = splitList(input.about);
    var skills = splitList(input.skills);
    var projects = parseProjects(input.projects);
    var socials = socialLinks(input);
    var lines = [];

    if (style === "founder") {
      lines.push('<div align="center">');
      lines.push("");
      lines.push("# " + escapeMarkdown(name));
      if (role) lines.push("");
      if (role) lines.push("**" + escapeMarkdown(role) + "**");
      lines.push("");
      lines.push("</div>");
    } else {
      lines.push("# Hi, I'm " + escapeMarkdown(name) + (style === "developer" ? " 👋" : ""));
      if (role) {
        lines.push("");
        lines.push("**" + escapeMarkdown(role) + "**");
      }
    }

    var meta = [];
    if (company) meta.push(escapeMarkdown(company));
    if (location) meta.push("📍 " + escapeMarkdown(location));
    if (username) meta.push("[@" + username + "](https://github.com/" + username + ")");
    if (meta.length) {
      lines.push("");
      lines.push(meta.join(" · "));
    }

    if (about.length) {
      lines.push("");
      lines.push(style === "founder" ? "## What I do" : "## About me");
      lines.push("");
      about.forEach(function (item) {
        lines.push("- " + escapeMarkdown(item));
      });
    }

    if (skills.length) {
      lines.push("");
      lines.push(style === "developer" ? "## Tech stack" : "## Skills");
      lines.push("");
      lines.push(skills.map(skillBadge).join(" "));
    }

    if (projects.length) {
      lines.push("");
      lines.push(style === "founder" ? "## Selected work" : "## Featured projects");
      lines.push("");
      projects.forEach(function (project) {
        var title = project.url
          ? "[" + escapeMarkdown(project.name) + "](" + project.url + ")"
          : "**" + escapeMarkdown(project.name) + "**";
        lines.push("- " + title + (project.description ? " — " + escapeMarkdown(project.description) : ""));
      });
    }

    if (input.showStats && username) {
      lines.push("");
      lines.push("## GitHub stats");
      lines.push("");
      lines.push(
        "![GitHub stats](https://github-readme-stats.vercel.app/api?username=" +
          encodeURIComponent(username) + "&show_icons=true&hide_border=true)"
      );
    }

    if (socials.length || email) {
      lines.push("");
      lines.push(style === "founder" ? "## Work with me" : "## Connect");
      lines.push("");
      var contact = socials.slice();
      if (email) contact.push("[" + email + "](mailto:" + email + ")");
      lines.push(contact.join(" · "));
    }

    return lines.join("\n") + "\n";
  }

  var api = {
    STYLES: STYLES,
    clean: clean,
    escapeMarkdown: escapeMarkdown,
    sanitizeUsername: sanitizeUsername,
    sanitizeUrl: sanitizeUrl,
    sanitizeEmail: sanitizeEmail,
    splitList: splitList,
    parseProjects: parseProjects,
    skillBadge: skillBadge,
    validate: validate,
    generateReadme: generateReadme
  };

  if (typeof module !== "undefined" && module.exports) module.exports = api;
  global.ProfileReadmeGenerator = api;
})(typeof window !== "undefined" ? window : globalThis);
