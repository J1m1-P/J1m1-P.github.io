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
      "Autonomous competition robot built around two ESP32-S3s and a Raspberry Pi, with custom electronics, omnidirectional motion, optical odometry, and computer vision. I led embedded firmware development and contributed to electronics, controls, and integration. Our team placed third in UBC Engineering Physics' competition despite outscoring second place, with the only robot capable of completing all five tasks.",

    skills: [
      "C/C++",
      "Embedded Systems",
      "ESP32-S3",
      "Raspberry Pi",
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
          "I developed modular C/C++ drivers for DC motors, stepper motors, encoders, servos, and tape-following sensors, integrating PWM, SPI optical sensors, I2C ToF sensors, and LiDAR libraries. I also developed a non-blocking task-sequencing framework that separated autonomous behavior from hardware operations, allowing the team to independently tune and modify competition tasks.",
      },

      {
        title: "Inter-Processor Communication",
        description:
          "I designed a custom binary UART protocol connecting two ESP32-S3s and a Raspberry Pi. Packets used a two-byte magic header, payload length, command ID, and checksum. Non-blocking parsing, packet validation, and retransmission supported reliable exchange of commands, sensor measurements, and vision detections.",
      },

      {
        title: "PCB Design & Hardware Validation",
        description:
          "I designed, assembled, and validated four custom PCBs for power distribution, motor-control logic, tape sensing, and H-bridge motor driving. Using oscilloscopes, logic analyzers, and module-level and integration tests, I diagnosed PWM initialization, active-brake behavior, communication timing, and electrical faults.",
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
          "Our team developed a four-wheel omnidirectional drivetrain with a 30-degree wheel bias for improved ramp-climbing torque. Two PMW3610 optical sensors estimated relative motion and heading without an IMU. I contributed to sensor drivers, closed-loop motor control, and firmware integration.",
      },

      {
        title: "Computer Vision",
        description:
          "A teammate and I developed a YOLO-based vision pipeline on the Raspberry Pi, communicating target detections to the embedded controllers for autonomous task execution.",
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
      "Ulysses is the dual-core STM32H745 flight-control firmware for UBC Rocket's experimental thrust-vectoring rocket. As Firmware Lead, I co-lead a nine-member firmware team, guide the modernization of our FreeRTOS-based architecture, and contribute to hardware drivers, communication protocols, system integration, and development infrastructure.",

    skills: [
      "C/C++",
      "STM32H745",
      "FreeRTOS",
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
          "As Firmware Co-Lead, I co-lead a nine-member team modernizing the dual-core STM32H745 FreeRTOS firmware. I define module boundaries, review hardware abstraction and service interfaces, coordinate legacy functionality migration, and guide real-time task and inter-core communication architecture alongside Controls and Avionics.",
        images: [
          {
            src: "/images/projects/ulysses-firmware/architecture.png",
          },
        ],
      },

      {
        title: "Peripheral & Device Drivers",
        description:
          "I implemented asynchronous, interrupt-driven I2C from scratch, developed a generic IMU driver interface supporting synchronous and asynchronous sensor acquisition, refactored servo drivers, developed PWM actuator control, and contributed to early DShot communication. I also review SPI/UART drivers, STM32 clock configurations, peripheral registers, interrupts, DMA, bus arbitration, concurrency, and hardware integration.",
        images: [
          {
            src: "/images/projects/ulysses-firmware/mech-design/mech-design-5.png",
          },
        ],
      },

      {
        title: "Communication & Data Logging",
        description:
          "I contribute to the redesign of Protocol Buffers schemas for commands, telemetry, device health, and PID configuration, accounting for nanopb and embedded memory constraints. The previous firmware uses RFD900/UART, COBS framing, CRC16, and asynchronous DMA-buffered SD logging with Python decoding tools.",
        projectLink: {
          projectId: "ubc-rocket-ulysses-gcs",
          label: "View Ground Control Station",
        },
      },

      {
        title: "Flight Control & State Estimation",
        description:
          "I collaborate with the Controls team to integrate PID flight control and Extended Kalman Filter state estimation into the embedded firmware, focusing on the real-time interfaces connecting sensor measurements, state estimation, control algorithms, and actuator outputs.",
        images: [
          {
            src: "/images/projects/ulysses-firmware/controls-design.png",
          },
        ],
      },

      {
        title: "Development Infrastructure & Testing",
        description:
          "I work with CMake, Ninja, ARM embedded toolchains, and GitHub Actions for independent Cortex-M7/M4 Debug and Release builds, automated testing, and formatting checks. I also help establish unit and integration testing practices, coding conventions, structured PR reviews, and technical documentation.",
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
      "Custom STM32H755-based FPV quadcopter developed by a four-person team, with dual-core firmware builds, modular application architecture, and automated CI.",

    skills: [
      "C/C++",
      "STM32H755",
      "ARM Cortex-M",
      "Dual-Core Firmware",
      "FreeRTOS (planned)",
      "CMake",
      "GitHub Actions",
      "PCB Design",
    ],

    github: "https://github.com/Kestrel-V/Crashy",

    subprojects: [
      {
        title: "Dual-Core Firmware Architecture",
        description:
          "Established separate Cortex-M7/M4 application builds, startup code, linker scripts, and modular firmware boundaries. The planned FreeRTOS architecture assigns flight-critical control to the M7 and background services to the M4, with IPC between cores.",
      },

      {
        title: "Development Infrastructure & Electronics",
        description:
          "Configured CMake Debug/Release presets, ARM GCC cross-compilation, debugging configurations, and GitHub Actions build and formatting checks. Collaborated on component selection for the custom flight-controller PCB.",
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
      "Single-cycle RV32I processor implemented in SystemVerilog, supporting 13 instructions through a custom datapath and control logic.",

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
          "Implemented a 32-bit ALU, 32-register file, program counter, immediate generator, and separate instruction and data memories.",
      },

      {
        title: "Instruction Decode & Control",
        description:
          "Designed instruction decoding and control logic to coordinate arithmetic operations, register access, memory operations, and program execution within a single-cycle architecture.",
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
      "Interrupt-driven Snake game developed in bare-metal C for the Nios V RISC-V platform, using direct VGA rendering and memory-mapped hardware peripherals.",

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
          "Configured RISC-V control and status registers, machine-mode trap handling, and hardware timer and GPIO interrupt service routines to manage game timing and player input without an operating system.",
      },

      {
        title: "Graphics & Hardware Interaction",
        description:
          "Rendered the game directly to a memory-mapped VGA framebuffer, maintained snake state using a circular buffer, and interfaced with pushbuttons, switches, LEDs, and seven-segment displays.",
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
      "C++/Qt 6 ground control station for UBC Rocket, integrating real-time telemetry, interactive rocket visualization, radio communication, PID tuning, and flight diagnostics.",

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
          "Implemented COBS-framed Protocol Buffers decoding and modular QML dashboards for flight state, sensor measurements, and actuator outputs. Developed interactive 3D rocket visualization, sensor-health alerts, UWB positioning displays, and CSV telemetry logging.",
      },

      {
        title: "Communication & Vehicle Control",
        description:
          "Developed Qt SerialPort interfaces for RFD900x radio communication, configurable RX/TX channels, binary commands, PID tuning, vehicle configuration, heartbeats, and reusable controller presets.",
      },

      {
        title: "Build & Deployment",
        description:
          "Contributed to CMake-based application builds, Linux packaging, and deployment workflows to support ground-based testing.",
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
      "Mixed-signal DC motor controller combining optical RPM measurement, digital counting circuitry, and analog PI feedback to regulate motor speed under varying loads.",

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
          "Implemented optical RPM sensing using a phototransistor and a 10-hole encoder wheel. An 8-bit counter, latch, and R-2R DAC converted measured pulse counts into analog feedback for the PI controller.",
      },

      {
        title: "Instrumentation & Validation",
        description:
          "Used the Digilent Analog Discovery 3 oscilloscope, logic analyzer, and pattern generator to debug clock synchronization, latch/reset timing, DAC outputs, and wiring faults. Evaluated closed-loop behavior across different speed setpoints and mechanical loads.",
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
      "Customized Ubuntu/Hyprland desktop environment with integrated system utilities, modular configuration, automated setup, and systemd-managed background services.",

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
          "Integrated Hyprland, Waybar, SwayNC, Rofi, Kitty, Thunar, and Hyprlock/Hypridle into a consistent keyboard-driven desktop, including notifications, session controls, power management, and shared theming.",
      },

      {
        title: "Automation & Service Management",
        description:
          "Organized modular configurations, symlink-based deployment, Bash setup and validation scripts, and systemd user services. Validated automatic service recovery, process ownership, and startup behavior to prevent duplicate background processes. I used AI assistance extensively on this project.",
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
      "Designed and built a custom Cheems-shaped analog signal amplifier PCB, applying schematic capture, component placement, signal routing, and custom board-outline design.",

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
      "Interactive React portfolio featuring responsive layouts, reusable components, project galleries, custom animations, and an interactive terminal. I directed the design and functionality, using Codex extensively for implementation.",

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
          "Designed the website's visual hierarchy, navigation, responsive layouts, project interactions, and overall user experience.",
      },

      {
        title: "AI-Assisted Development",
        description:
          "Used Codex to implement, refactor, and iterate on React components while directing architecture, content, feature requirements, and design decisions.",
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
      "Object-oriented Java image-processing library implementing pixel transformations, neighborhood filters, image similarity matching, and green-screen region detection, with 92.65% branch coverage.",

    skills: [
      "Java",
      "OOP",
      "Image Processing",
      "Algorithms",
      "JUnit",
      "Unit Testing",
    ],

    projectType: "Course Project",
    privateSource: true,

    subprojects: [
      {
        title: "Image Processing Algorithms",
        description:
          "Implemented mirroring, negative transformations, posterization, median denoising, neighborhood weathering, and block painting through direct pixel and RGB operations without an external image-processing library.",
      },

      {
        title: "Similarity & Region Detection",
        description:
          "Implemented grayscale cosine similarity for image matching and eight-neighbour connected-region detection for green-screen background replacement.",
      },

      {
        title: "Software Testing",
        description:
          "Developed JUnit 5 tests covering transformations, filtering, similarity calculations, and edge cases, achieving 92.65% branch coverage and 94.44% line coverage.",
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
      "Java library implementing weighted undirected graphs through adjacency-list and adjacency-matrix representations, with pathfinding, graph analysis, and 97.33% branch coverage.",

    skills: [
      "Java",
      "Data Structures",
      "Graph Algorithms",
      "OOP",
      "JUnit",
      "Unit Testing",
    ],

    projectType: "Course Project",
    privateSource: true,

    subprojects: [
      {
        title: "Data Structures & Abstraction",
        description:
          "Implemented adjacency-list and adjacency-matrix representations behind a shared graph interface, applying object-oriented abstraction to graph construction, modification, and queries.",
      },

      {
        title: "Graph Algorithms",
        description:
          "Implemented path-cost calculations, minimum-cost paths, connected-component traversal, graph diameter, and graph center calculations.",
      },

      {
        title: "Software Testing",
        description:
          "Developed JUnit tests covering graph construction, modification, queries, and path operations, achieving 96.46% overall test coverage and 97.33% branch coverage.",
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
