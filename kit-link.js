const target = document.getElementById("kit");
const sections = ["#kit", "#prompts", "#sources", "#tools"];
if (target.dataset.video === "1") sections.push("#chapters");
location.replace(target.href + (sections.includes(location.hash) ? location.hash : ""));
