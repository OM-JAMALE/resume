const data = window.SITE_DATA;

document.title = data.pageTitle;

document.querySelector(".skip-link").addEventListener("click", (event) => {
  event.preventDefault();
  const main = document.querySelector("#main");
  main.focus();
  main.scrollIntoView();
  history.pushState(null, "", "#main");
});

const create = (tag, className, text) => {
  const element = document.createElement(tag);
  if (className) element.className = className;
  if (text) element.textContent = text;
  return element;
};

const appendText = (parent, tag, className, text) => {
  const element = create(tag, className, text);
  parent.append(element);
  return element;
};

const header = document.querySelector("#site-header");
const headerInner = create("div", "header-inner");
appendText(headerInner, "a", "brand", data.intro.name).href = "#";
const nav = create("nav", "navigation");
nav.setAttribute("aria-label", "Primary navigation");
for (const item of data.navigation) {
  const link = appendText(nav, "a", "", item.label);
  link.href = item.href;
}
headerInner.append(nav);
const themeToggle = appendText(headerInner, "button", "theme-toggle", data.themeToggle.text);
themeToggle.type = "button";
themeToggle.setAttribute("aria-label", data.themeToggle.label);
themeToggle.setAttribute("aria-pressed", "false");
const savedTheme = localStorage.getItem("theme");
const preferredDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
const initialTheme = savedTheme || (preferredDark ? "dark" : "light");
document.documentElement.dataset.theme = initialTheme;
themeToggle.setAttribute("aria-pressed", String(initialTheme === "dark"));
themeToggle.addEventListener("click", () => {
  const nextTheme = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
  document.documentElement.dataset.theme = nextTheme;
  localStorage.setItem("theme", nextTheme);
  themeToggle.setAttribute("aria-pressed", String(nextTheme === "dark"));
});
header.append(headerInner);

const main = document.querySelector("#main");

const hero = create("section", "hero");
hero.setAttribute("aria-labelledby", "intro-title");
appendText(hero, "p", "eyebrow", data.labels.intro);
const title = appendText(hero, "h1", "", data.intro.name);
title.id = "intro-title";
appendText(hero, "p", "lead", data.intro.role);
appendText(hero, "p", "muted", data.intro.institution);
appendText(hero, "p", "", data.intro.summary);
appendText(hero, "p", "muted", data.intro.location);
const introActions = create("div", "actions");
const linkedin = appendText(introActions, "a", "button", data.contact.linkedinLabel);
linkedin.href = data.contact.linkedin;
linkedin.target = "_blank";
linkedin.rel = "noopener noreferrer";
const resume = appendText(introActions, "a", "button button-secondary", data.contact.resumeLabel);
resume.href = data.contact.resume;
resume.download = "";
hero.append(introActions);
main.append(hero);

const section = (id, label) => {
  const element = create("section", "section");
  element.id = id;
  appendText(element, "h2", "", label);
  return element;
};

const projectsSection = section("projects", data.labels.projects);
for (const project of data.projects) {
  const card = create("article", "card");
  appendText(card, "h3", "", project.name);
  appendText(card, "p", "lead", project.subtitle);
  const projectDetails = [
    ["Problem", project.problem],
    ["What I built", project.built],
    ["Tools", project.tools],
    ["Result", project.result]
  ];
  for (const [label, text] of projectDetails) {
    appendText(card, "h4", "project-detail-label", label);
    appendText(card, "p", "", text);
  }
  const meta = create("dl", "meta");
  appendText(meta, "dt", "", data.labels.projectRole);
  appendText(meta, "dd", "", project.role);
  appendText(meta, "dt", "", data.labels.projectAssociation);
  appendText(meta, "dd", "", project.association);
  card.append(meta);
  const link = appendText(card, "a", "text-link", project.linkLabel);
  link.href = project.link;
  link.target = "_blank";
  link.rel = "noopener noreferrer";
  projectsSection.append(card);
}
main.append(projectsSection);

const skillsSection = section("skills", data.labels.skills);
const skillGrid = create("div", "grid");
for (const group of data.skills) {
  const card = create("article", "card");
  appendText(card, "h3", "", group.category);
  const list = create("ul", "tag-list");
  for (const skill of group.items) appendText(list, "li", "", skill);
  card.append(list);
  skillGrid.append(card);
}
skillsSection.append(skillGrid);
main.append(skillsSection);

const educationSection = section("education", data.labels.education);
for (const item of data.education) {
  const card = create("article", "card");
  appendText(card, "h3", "", item.institution);
  appendText(card, "p", "lead", item.qualification);
  appendText(card, "p", "muted", item.period);
  if (item.result) appendText(card, "p", "", item.result);
  educationSection.append(card);
}
main.append(educationSection);

const achievementsSection = section("achievements", data.labels.achievements);
for (const item of data.achievements) {
  const card = create("article", "card");
  appendText(card, "h3", "", item.title);
  appendText(card, "p", "", item.organization);
  appendText(card, "p", "muted", item.period);
  achievementsSection.append(card);
}
main.append(achievementsSection);

const contactSection = section("contact", data.contact.heading);
appendText(contactSection, "p", "", data.intro.location);
const contactLink = appendText(contactSection, "a", "text-link", data.contact.linkedinLabel);
contactLink.href = data.contact.linkedin;
contactLink.target = "_blank";
contactLink.rel = "noopener noreferrer";
main.append(contactSection);

const footer = document.querySelector("#site-footer");
appendText(footer, "p", "", data.footer);
