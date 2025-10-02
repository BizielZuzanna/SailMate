function showSection(sectionId) {
  // Hide all sections
  const sections = document.querySelectorAll(".content");
  sections.forEach(sec => sec.classList.remove("active"));

  // Show the chosen one
  const selected = document.getElementById(sectionId);
  if (selected) {
    selected.classList.add("active");
  }
}
