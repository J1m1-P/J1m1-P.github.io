/**
 * Timeline entries render in this order. To add one, copy the non-rendering
 * template at the end of the file and add the completed object to this array.
 */
export const experiences = [
  {
    title: "Firmware Team Lead",
    organization: "UBC Rocket Design Team",
    date: "Sept 2026 - Present",
    image: "/images/experience/firmware-team-lead2.png",
    imageAlt: "Firmware work with UBC Rocket",
    summary:
      "I co-lead a nine-member firmware team at UBC Rocket, guiding technical decisions, coordinating development, reviewing code, and mentoring new members. My technical work focuses on modernizing our STM32-based flight-control firmware, establishing a modular architecture, and collaborating with the Controls and Avionics teams on system integration.",
  },
  {
    title: "Embedded Firmware Developer",
    organization: "UBC Rocket Design Team",
    date: "July 2025 - Aug 2026",
    image: "/images/experience/embedded-firmware-developer2.jpg",
    imageAlt: "Embedded firmware development with UBC Rocket",
    summary:
      "I contributed to flight-control firmware and developed C++/Qt 6 ground-control software for UBC Rocket's thrust-vectoring vehicle. My work involved real-time telemetry, STM32 peripheral drivers, actuator control, communication protocols, and hardware debugging. This experience helped me build a strong foundation in embedded systems and collaborative software development.",
  },
  {
    title: "Engineering Physics",
    organization: "University of British Columbia",
    date: "May 2025 - Present",
    image: "/images/experience/engineering-physics.png",
    imageAlt: "Engineering Physics at UBC",
    summary:
      "I chose Engineering Physics because I wanted to explore software, hardware, mathematics, and physics without limiting myself to a single discipline. The program's project-based approach has given me hands-on experience in robotics, electronics, instrumentation, and system design, while teaching me to approach engineering problems from different perspectives.",
  },
  {
    title: "Bachelor of Applied Science",
    organization: "University of British Columbia",
    date: "Sept 2024 - Present",
    image: "/images/experience/bachelor-of-applied-science.jpg",
    imageAlt: "Engineering at the University of British Columbia",
    summary:
      "I began my engineering journey at UBC, where I developed an interest in programming, electronics, and engineering design. Through coursework and hands-on projects, I discovered my interest in firmware and embedded systems, which led me to pursue Engineering Physics.",
  },
];

/*
Experience entry template (copy into the array above; this block does not render):
{
  title: "Role or program",
  organization: "Organization",
  date: "Mon YYYY - Present",
  image: "/images/experience/descriptive-file-name.webp",
  imageAlt: "Concise description of the image",
  summary: "What you did, learned, or contributed.",
},
*/
