/**
 * Portfolio projects are defined here and rendered throughout the site.
 *
 * To add a project, copy the non-rendering template at the end of this file and
 * append the completed object to `projects`. Use `tier: "featured"` for a large
 * card or `tier: "secondary"` for the compact grid. Set `status` to "completed"
 * or "in-progress" for the project status badge. `image`, `imageAlt`,
 * `compactSummary`, `skills`, `github`, `website`, `news`, `githubVisible`,
 * `privateSource`, `projectType`, and `subprojects` are optional. Set
 * `githubVisible` to false to keep a repository URL ready without rendering
 * its link. Each subproject can have a
 * title and a short description. Add `projectLink: { projectId, label }` to
 * link to another project on this page. Add `images: [{ src, alt }, { src, alt }]`
 * to show two photos side by side; one image or no images also works.
 * Project cards and featured subprojects accept `metrics: [{ value, label }]`.
 * Featured and secondary projects, plus each subproject, can add
 * `extraPic: [{ src, alt }]` for a View More gallery button. Videos are supported
 * too: `{ src: "/images/projects/project-folder/demo.mp4", alt: "Demo", type: "video" }`.
 * Prefer MP4 with H.264 video and AAC audio for browser compatibility;
 * MOV files are detected as videos, but playback depends on the browser and codecs.
 */
export const projects = [
  // Featured Projects
  {
    id: "enph-253-autonomous-robot",
    tier: "featured",
    status: "completed",
    title: "Crabby - Autonomous Mars Rover",

    image: "/images/projects/crabby/crabby-cover.png",

    summary:
      "Autonomous competition robot powered by two ESP32-S3s and a Raspberry Pi. I led embedded firmware development, contributed to custom electronics and motion control, and integrated the robot's autonomous subsystems.",
    metrics: [
      { value: "3rd Overall", label: "UBC Engineering Physics Robot Competition" },
      { value: "5/5 Tasks", label: "Only robot capable of completing all five competition tasks" },
      { value: "4 Custom PCBs", label: "Designed, assembled, and validated" },
    ],

    skills: [
      "C/C++",
      "Embedded Systems",
      "Control Systems",
      "Computer Vision",
      "PCB Design",
      "Robotics",
    ],

    github: "https://github.com/J1m1-P/Robot-Summer-Team-5",
    news: "https://engineering.ubc.ca/news/2026/mars-madness-takes-over-annual-ubc-student-robot-competition",
    extraPic: [
      {
        src: "/images/projects/crabby/crabby-handshaking.mp4",
        alt: "Crabby Mars rover handshaking demo",
        type: "video",
      },
      {
        src: "/images/projects/crabby/crabby-team-1.jpg",
        alt: "Crabby Mars rover team, photo 1",
      },
      {
        src: "/images/projects/crabby/crabby-team-2.jpg",
        alt: "Crabby Mars rover team, photo 2",
      },
      {
        src: "/images/projects/crabby/crabby-team-3.png",
        alt: "Crabby Mars rover team, photo 3",
      },
      {
        src: "/images/projects/crabby/crabby-team-4.jpg",
        alt: "Crabby Mars rover team, photo 4",
      },
      {
        src: "/images/projects/crabby/crabby-moving-1.mp4",
        alt: "Crabby Mars rover moving",
        type: "video",
      },
      {
        src: "/images/projects/crabby/crabby-moving-2.mp4",
        alt: "Crabby Mars rover moving, second demo",
        type: "video",
      },
      {
        src: "/images/projects/crabby/crabby-moving-3.mp4",
        alt: "Crabby Mars rover moving, third demo",
        type: "video",
      },
      {
        src: "/images/projects/crabby/crabby-1.jpg",
        alt: "Crabby autonomous Mars rover, photo 1",
      },
      {
        src: "/images/projects/crabby/crabby-2.jpg",
        alt: "Crabby autonomous Mars rover, photo 2",
      },
      {
        src: "/images/projects/crabby/crabby-3.jpg",
        alt: "Crabby autonomous Mars rover, photo 3",
      },
      {
        src: "/images/projects/crabby/crabby-cad-front.png",
        alt: "Crabby CAD model - front",
      },
      {
        src: "/images/projects/crabby/crabby-cad-back.png",
        alt: "Crabby CAD model - back",
      },
    ],

    subprojects: [
      {
        title: "Firmware & Autonomous Control",
        fullWidth: true,
        description:
          "Developed modular drivers for motors, encoders, servos, and sensors, alongside a non-blocking task-sequencing framework that simplified autonomous behavior development and tuning.",
      },

      {
        title: "Inter-Processor Communication",
        description:
          "Designed a custom binary UART protocol connecting two ESP32-S3s and a Raspberry Pi, with non-blocking parsing, packet validation, checksum verification, and retransmission.",
      },

      {
        title: "PCB Design & Hardware Validation",
        description:
          "Designed and validated four custom PCBs for power distribution, motor control, and sensing. Diagnosed electrical faults, PWM initialization issues, and communication timing using oscilloscopes and logic analyzers.",
        images: [
          {
            src: "/images/projects/crabby/pcb/crabby-pcb-schematic-1.png",
            alt: "Crabby drivetrain control schematic",
          },
          {
            src: "/images/projects/crabby/pcb/crabby-pcb-1.jpg",
            alt: "Crabby drivetrain control PCB",
          },
        ],
        extraPic: [
          {
            src: "/images/projects/crabby/pcb/crabby-pcb-1.jpg"
          },
          {
            src: "/images/projects/crabby/pcb/crabby-pcb-2.jpg"
          },
          {
            src: "/images/projects/crabby/pcb/crabby-pcb-3.jpg"
          },
          {
            src: "/images/projects/crabby/pcb/crabby-pcb-4.png"
          },
          {
            src: "/images/projects/crabby/pcb/crabby-pcb-5.png"
          },
          {
            src: "/images/projects/crabby/pcb/crabby-pcb-layout-1.png",
            alt: "Crabby PCB layout 1",
          },
          {
            src: "/images/projects/crabby/pcb/crabby-pcb-layout-2.png",
            alt: "Crabby PCB layout 2",
          },
          {
            src: "/images/projects/crabby/pcb/crabby-pcb-layout-3.png",
            alt: "Crabby PCB layout 3",
          },
          {
            src: "/images/projects/crabby/pcb/crabby-pcb-layout-4.png",
            alt: "Crabby PCB layout 4",
          },
          {
            src: "/images/projects/crabby/pcb/crabby-pcb-schematic-1.png",
            alt: "Crabby PCB schematic 1",
          },
          {
            src: "/images/projects/crabby/pcb/crabby-pcb-schematic-2.png",
            alt: "Crabby PCB schematic 2",
          },
          {
            src: "/images/projects/crabby/pcb/crabby-pcb-schematic-3.png",
            alt: "Crabby PCB schematic 3",
          },
          {
            src: "/images/projects/crabby/pcb/crabby-pcb-schematic-4.png",
            alt: "Crabby PCB schematic 4",
          },
          {
            src: "/images/projects/crabby/pcb/crabby-pcb-schematic-5.png",
            alt: "Crabby PCB schematic 5",
          },
          {
            src: "/images/projects/crabby/pcb/crabby-pcb-schematic-6.png",
            alt: "Crabby PCB schematic 6",
          },
          {
            src: "/images/projects/crabby/pcb/crabby-pcb-schematic-7.png",
            alt: "Crabby PCB schematic 7",
          },
          {
            src: "/images/projects/crabby/pcb/crabby-pcb-schematic-8.png",
            alt: "Crabby PCB schematic 8",
          },
          {
            src: "/images/projects/crabby/pcb/crabby-pcb-schematic-9.png",
            alt: "Crabby PCB schematic 9",
          },
          {
            src: "/images/projects/crabby/pcb/crabby-pcb-schematic-10.png",
            alt: "Crabby PCB schematic 10",
          },
          {
            src: "/images/projects/crabby/pcb/crabby-pcb-schematic-11.png",
            alt: "Crabby PCB schematic 11",
          },
          {
            src: "/images/projects/crabby/pcb/crabby-pcb-schematic-12.png",
            alt: "Crabby PCB schematic 12",
          },
        ],
      },

      {
        title: "Motion Control & Optical Odometry",
        description:
          "Contributed to closed-loop motor control and optical odometry using two PMW3610 sensors to estimate relative motion and heading without an IMU.",
      },

      {
        title: "Computer Vision",
        description:
          "Co-developed a YOLO-based vision pipeline on the Raspberry Pi, communicating target detections to embedded controllers for autonomous task execution.",
        metrics: [
          { label: "Precision", value: "99.9%" },
          { label: "Recall", value: "98.1%" },
          { label: "mAP50–95", value: "88.8%" },
        ],
        images: [
          {
            src: "/images/projects/crabby/vision-pipeline.png",
            alt: "Crabby vision pipeline",
          },
        ],
      },
    ],
  },

  {
    id: "ubc-rocket-firmware",
    tier: "featured",
    status: "in-progress",
    title: "Ulysses - Thrust Vectoring Firmware",

    image: "/images/projects/ulysses-firmware/ulysses-firmware-cover.jpg",

    summary:
      "Dual-core STM32H745 flight-control firmware for UBC Rocket's experimental thrust-vectoring vehicle. I co-lead firmware development, focusing on real-time architecture, peripheral drivers, communication protocols, and system integration.",
    metrics: [
      { value: "9 Members", label: "Firmware team co-lead" },
      { value: "Dual-Core", label: "ARM Cortex-M7 and Cortex-M4" },
      { value: "FreeRTOS", label: "Real-time firmware architecture" },
    ],

    skills: [
      "C/C++",
      "Embedded Systems",
      "Sensor Fusion",
      "CMake",
      "GitHub CI/CD",
      "SPI/I2C/UART",
    ],

    github: "https://github.com/UBC-Rocket/ulysses",
    extraPic: [
      {
        src: "/images/projects/ulysses-firmware/ulysses-video-1.mp4",
        alt: "Ulysses thrust-vectoring prototype demo, video 1",
        type: "video",
      },
      {
        src: "/images/projects/ulysses-firmware/ulysses-video-2.mp4",
        alt: "Ulysses thrust-vectoring prototype demo, video 2",
        type: "video",
      },
      {
        src: "/images/projects/ulysses-firmware/ulysses-video-3.mp4",
        alt: "Ulysses thrust-vectoring prototype demo, video 3",
        type: "video",
      },
      {
        src: "/images/projects/ulysses-firmware/ulysses-video-4.mp4",
        alt: "Ulysses prototype demo, video 4",
        type: "video",
      },
      {
        src: "/images/projects/ulysses-firmware/ulysses-pic-1.jpg",
        alt: "Ulysses prototype frame, landing legs, and propeller assembly",
      },
      {
        src: "/images/projects/ulysses-firmware/ulysses-pic-2.jpg",
        alt: "Ulysses prototype electronics and wiring on the workbench",
      },
      {
        src: "/images/projects/ulysses-firmware/ulysses-pic-3.jpg",
        alt: "Assembled Ulysses prototype with onboard electronics and landing legs",
      },
      {
        src: "/images/projects/ulysses-firmware/ulysses-pic-4.jpg",
        alt: "Ulysses propeller and motor test rig with control electronics on the workbench",
      },
    ],

    subprojects: [
      {
        title: "Firmware Architecture & Leadership",
        description:
          "Co-lead a nine-member firmware team, defining module boundaries, reviewing software interfaces, coordinating development, and guiding real-time architecture and inter-core communication.",
        images: [
          {
            src: "/images/projects/ulysses-firmware/architecture.png",
          },
        ],
      },

      {
        title: "Peripheral & Device Drivers",
        description:
          "Implemented asynchronous, interrupt-driven I²C, developed a generic IMU interface, refactored servo drivers, and contributed to PWM and DShot actuator control. Review peripheral drivers, DMA, interrupts, concurrency, and hardware integration.",
        images: [
          {
            src: "/images/projects/ulysses-firmware/mech-design/mech-design-5.png",
          },
        ],
      },

      {
        title: "Communication & Data Logging",
        description:
          "Contribute to Protocol Buffers schema development for telemetry, commands, device health, and configuration. Work with embedded communication and logging systems using UART, COBS, CRC16, and SD storage.",
        projectLink: {
          projectId: "ubc-rocket-ulysses-gcs",
          label: "View Ground Control Station",
        },
      },

      {
        title: "Flight Control & State Estimation",
        description:
          "Collaborate with the Controls team to integrate PID control and Extended Kalman Filter state estimation, connecting sensor acquisition, estimation, control, and actuator outputs.",
        images: [
          {
            src: "/images/projects/ulysses-firmware/controls-design.png",
          },
        ],
      },

      {
        title: "Development Infrastructure & Testing",
        description:
          "Maintain dual-core builds using CMake, Ninja, ARM toolchains, and GitHub Actions. Help establish testing practices, coding conventions, technical documentation, and structured code reviews.",
      },
    ],
  },

  // Secondary Projects
  {
    id: "crashy-fpv-drone",
    tier: "secondary",
    status: "in-progress",
    title: "Crashy - Dual-Core FPV Quadcopter",

    image: "/images/projects/crashy-fpv-drone/crashy-cover-larp-1.png",
    imageAlt: "Crashy custom FPV quadcopter project",

    summary:
      "On a four-person team building an FPV quadcopter, I set up firmware builds and continuous integration for the dual-core STM32H755.",

    skills: [
      "C/C++",
      "ARM Cortex-M",
      "CMake",
      "GitHub Actions",
      "PCB Design",
    ],

    github: "https://github.com/Kestrel-V/Crashy",

    subprojects: [
      {
        title: "Dual-Core Firmware Architecture",
        description:
          "I separated the Cortex-M7 and M4 builds, startup code, linker scripts, and application modules. Planned work includes FreeRTOS tasks for flight control on the M7 and background services on the M4, with inter-core communication.",
      },

      {
        title: "Development Infrastructure & Electronics",
        description:
          "I configured CMake Debug and Release presets, ARM GCC cross-compilation, and debugging. I added GitHub Actions build and formatting checks and helped select components for the flight-controller PCB.",
      },
    ],
  },

  {
    id: "risc-v-processor",
    tier: "secondary",
    status: "completed",
    title: "32-bit RISC-V Processor",

    image: "/images/projects/risc-v-processor/simpleCPU.jpg",
    imageAlt: "DE10-Lite FPGA board with its seven-segment displays lit",

    summary:
      "I built a single-cycle processor in SystemVerilog that supports 13 RV32I instructions.",

    skills: [
      "SystemVerilog",
      "RISC-V",
      "RTL Design",
      "FPGA",
      "Digital Logic",
      "Computer Architecture",
    ],

    extraPic: [
      {
        src: "/images/projects/risc-v-processor/diagram.png",
        alt: "8-bit datapath reference diagram with a register file, ALU, memory, and display outputs",
      },
      {
        src: "/images/projects/risc-v-processor/instruction_set.png",
        alt: "Instruction and control-signal reference table for the illustrated datapath",
      },
    ],

    subprojects: [
      {
        title: "Processor Datapath",
        description:
          "I connected a 32-bit ALU, a 32-register file, a program counter, and an immediate generator to separate instruction and data memories.",
      },

      {
        title: "Instruction Decode & Control",
        description:
          "I designed the decoder and control logic to select ALU operations, control register and memory access, and update the program counter each cycle.",
      },
    ],
  },

  {
    id: "bare-metal-snake-game",
    tier: "secondary",
    status: "completed",
    title: "Bare-Metal Snake Game",

    image: "/images/projects/bare-metal-snake-game/snake_cover.png",
    imageAlt: "Pixel-art Snake cover with a green snake and red food on a dark grid",

    summary:
      "I built Snake in C for the Nios V RISC-V platform using hardware interrupts and direct VGA rendering.",

    skills: [
      "C",
      "RISC-V Assembly",
      "Bare-Metal",
      "Interrupts",
      "MMIO",
      "FPGA",
      "Data Structures",
    ],

    extraPic: [
      {
        src: "/images/projects/bare-metal-snake-game/snake_cpulator.png",
        alt: "Bare-metal Snake running in CPUlator with the VGA output visible",
      },
    ],

    subprojects: [
      {
        title: "Bare-Metal Programming & Interrupts",
        description:
          "I configured RISC-V control and status registers and machine-mode traps. Timer interrupts drive game updates, while GPIO interrupts capture player input.",
      },

      {
        title: "Graphics & Hardware Interaction",
        description:
          "I stored the snake in a circular buffer and drew it directly to the memory-mapped VGA framebuffer. I interfaced with pushbuttons, switches, LEDs, and seven-segment displays.",
      },
    ],
  },

  {
    id: "ubc-rocket-ulysses-gcs",
    tier: "secondary",
    status: "completed",
    title: "Ulysses - Rocket Ground Control Station",

    image: "/images/projects/ulysses-ground-control-station/ulysses-GCS-cover.png",
    imageAlt: "Ulysses ground control station with telemetry and configuration panels",

    summary:
      "I developed real-time telemetry dashboards, radio controls, and an interactive 3D rocket view in C++ and Qt 6 for UBC Rocket.",

    skills: [
      "C++",
      "Qt 6/QML",
      "Serial Communication",
      "Protocol Buffers",
      "COBS",
      "CMake",
      "Linux Deployment",
    ],

    github: "https://github.com/UBC-Rocket/thrust_vectoring_consolidated/tree/main/embedded-software/ground-station",

    subprojects: [
      {
        title: "Telemetry & Visualization",
        description:
          "I decoded COBS-framed Protocol Buffers and displayed flight state, sensor readings, and actuator outputs in QML. I added sensor-health alerts, UWB positioning, and CSV logging.",
      },

      {
        title: "Communication & Vehicle Control",
        description:
          "I used Qt SerialPort for RFD900x radio communication, configurable RX/TX channels, binary commands, and heartbeats. I added PID tuning, vehicle configuration, and reusable controller presets.",
      },

      {
        title: "Build & Deployment",
        description:
          "I contributed to CMake builds, Linux packaging, and deployment for ground testing.",
      },
    ],
  },

  {
    id: "closed-loop-RPM-motor-control",
    tier: "secondary",
    status: "completed",
    title: "Closed-Loop RPM Motor Control",

    image: "/images/projects/closed-loop-rpm-motor/rpm-motor-cover.jpg",
    imageAlt: "Closed-loop DC motor RPM control circuit",

    summary:
      "I built a mixed-signal DC motor controller that uses optical RPM measurements and analog PI feedback to regulate speed under changing loads.",

    skills: [
      "Analog Circuits",
      "Digital Logic",
      "PI Control",
      "DAC",
      "Oscilloscope",
      "Logic Analyzer",
      "WaveForms",
    ],

    extraPic: [
      {
        src: "/images/projects/closed-loop-rpm-motor/rpm-motor-extra-2.jpg",
        alt: "Top view of the motor controller breadboard circuit, wiring, and motor sensor assembly",
      },
      {
        src: "/images/projects/closed-loop-rpm-motor/rpm-motor-extra-1.jpg",
        alt: "Optical motor RPM measurement with a Digilent instrument and a waveform displayed on a laptop",
      },
    ],

    subprojects: [
      {
        title: "Circuit Design & Feedback Control",
        description:
          "A phototransistor reads a 10-hole encoder wheel. I converted pulses to an analog feedback signal with an 8-bit counter, a latch, and an R-2R DAC.",
      },

      {
        title: "Instrumentation & Validation",
        description:
          "I used the Analog Discovery 3 oscilloscope, logic analyzer, and pattern generator to debug clock synchronization, latch/reset timing, DAC output, and wiring. I tested multiple speeds and loads.",
      },
    ],
  },

  {
    id: "ghost-shell-linux-desktop-environment",
    tier: "secondary",
    status: "completed",
    title: "Ghost Shell - Custom Linux Desktop",

    image: "/images/projects/ghost-shell/ghost-shell-cover.png",
    imageAlt: "Ghost Shell desktop with Hyprland, Waybar, and Rofi",

    summary:
      "I customized Ubuntu with a keyboard-driven Hyprland desktop and automated setup. I used AI extensively on this project.",

    skills: [
      "Linux",
      "Bash",
      "systemd",
      "Hyprland",
      "Wayland",
      "Git",
      "Configuration Management",
    ],

    github: "https://github.com/J1m1-P/rice-config",

    subprojects: [
      {
        title: "Linux Desktop Integration",
        description:
          "I integrated Waybar, SwayNC, Rofi, Kitty, and Thunar with shared themes and shortcuts. I configured Hyprlock and Hypridle for session locking and power management.",
      },

      {
        title: "Automation & Service Management",
        description:
          "I wrote Bash scripts to deploy modular configuration files via symlinks and validate setup. I tested systemd user services for startup, recovery, and process ownership to prevent duplicate processes.",
      },
    ],
  },

  {
    id: "cheems-signal-amplifier",
    tier: "secondary",
    status: "completed",
    title: "Cheems Signal Amplifier",

    image: "/images/projects/cheems-signal-amplifier/cheems-signal-amplifier-cover.jpg",
    imageAlt: "Custom Cheems-shaped signal amplifier PCB",

    summary:
      "I designed and built a Cheems-shaped analog amplifier PCB, from schematic capture and the custom board outline to component placement and signal routing.",

    skills: [
      "PCB Design",
      "Analog Circuits",
      "Schematic Capture",
      "PCB Layout",
    ],

    extraPic: [
      {
        src: "/images/projects/cheems-signal-amplifier/csa-pcb-layout.png",
      },
      {
        src: "/images/projects/cheems-signal-amplifier/csa-pcb-schematic-1.png",
      },
      {
        src: "/images/projects/cheems-signal-amplifier/csa-pcb-schematic-2.png",
      },
    ],
  },

  {
    id: "personal-portfolio-website",
    tier: "secondary",
    status: "completed",
    title: "Portfolio Website",

    image: "/images/projects/portfolio/homepage.png",
    imageAlt: "Portfolio homepage with an engineering introduction and interactive terminal",

    summary:
      "I designed this React portfolio around an interactive terminal, responsive project cards, and media galleries.",

    skills: [
      "React",
      "JavaScript",
      "Three.js",
      "Tailwind CSS",
      "Vite",
      "UI/UX Design",
    ],

    github: "https://github.com/J1m1-P/J1m1-P.github.io",
    website: "https://j1m1-p.github.io/",

    subprojects: [
      {
        title: "Design & Interaction",
        description:
          "I planned the navigation, visual hierarchy, responsive layouts, animations, and project expansion behavior.",
      },

      {
        title: "AI-Assisted Development",
        description:
          "I directed the component architecture, content, and feature requirements and used Codex extensively to implement and refactor React components.",
      },
    ],
  },

  {
    id: "java-image-processor",
    tier: "secondary",
    status: "completed",
    title: "Image Processor",

    image: "/images/projects/java-image-processor/jip-cover.jpg",
    imageAlt: "Three brown bears walking beside a river",

    summary:
      "I built a Java library for pixel transformations, filtering, image matching, and green-screen replacement.",
    metrics: [
      { value: "92.65%", label: "Branch coverage" },
      { value: "94.44%", label: "Line coverage" },
    ],

    skills: [
      "Java",
      "OOP",
      "Image Processing",
      "Algorithms",
      "JUnit",
    ],

    projectType: "Course Project",
    privateSource: true,

    subprojects: [
      {
        title: "Image Processing Algorithms",
        description:
          "I used direct RGB operations for mirroring, negatives, posterization, median denoising, neighborhood weathering, and block painting without an external imaging library.",
      },

      {
        title: "Similarity & Region Detection",
        description:
          "I matched grayscale images with cosine similarity and identified green-screen regions using eight-neighbor connectivity.",
      },

      {
        title: "Software Testing",
        description:
          "I wrote JUnit 5 tests for pixel transformations, filters, similarity calculations, and edge cases.",
      },
    ],
  },

  {
    id: "graph-algorithms-library",
    tier: "secondary",
    status: "completed",
    title: "Graph Algorithms Library",

    image: "/images/projects/graph-algorithms/ga-cover.webp",
    imageAlt: "Abstract network of connected nodes representing a graph",

    summary:
      "I built a Java library for weighted undirected graphs and pathfinding.",
    metrics: [
      { value: "97.33%", label: "Branch coverage" },
      { value: "96.46%", label: "Overall test coverage" },
    ],

    skills: [
      "Java",
      "Data Structures",
      "Graph Algorithms",
      "OOP",
      "JUnit",
    ],

    projectType: "Course Project",
    privateSource: true,

    subprojects: [
      {
        title: "Data Structures & Abstraction",
        description:
          "I implemented adjacency lists and adjacency matrices behind a common interface for creating, modifying, and querying graphs.",
      },

      {
        title: "Graph Algorithms",
        description:
          "I implemented path costs, minimum-cost paths, connected-component traversal, and calculations for graph diameter and center.",
      },

      {
        title: "Software Testing",
        description:
          "I tested construction, updates, queries, and path operations with JUnit.",
      },
    ],
  },
];

/*
Project entry template (copy into the array above; this block does not render):
{
  id: "unique-project-id",
  tier: "secondary", // "featured" or "secondary"
  status: "completed", // "completed" or "in-progress"
  title: "Project title",

  image: "/images/projects/project-folder/cover.webp", // optional
  imageAlt: "Concise description of the image",

  summary:
    "Full project summary.",

  compactSummary:
    "Short summary for a secondary card.",

  skills: [
    "Technology",
    "Skill",
  ],

  github: "https://github.com/...", // omit if unavailable
  website: "https://...", // optional
  news: "https://...", // optional

  extraPic: [ // optional View More gallery beside the project links
    {
      src: "/images/projects/project-folder/extra.webp",
      alt: "...",
    },
  ],

  privateSource: false,
  projectType: "Course Project", // optional source-status context

  subprojects: [
    {
      title: "Area of work",
      description:
        "What you built or contributed.",
      images: [
        {
          src: "/images/projects/project-folder/detail.webp",
          alt: "...",
        },
      ],
      extraPic: [ // optional gallery for this subproject
        {
          src: "/images/projects/project-folder/detail-extra.webp",
          alt: "...",
        },
      ],
    },
  ],
},
*/
