import type { Figure, Project, ProjectIndexEntry } from "./types";

const fig = (src: string, width: number, height: number, alt: string, caption: string, video?: string): Figure => ({
  src,
  width,
  height,
  alt,
  caption,
  video,
});

/**
 * Featured projects. Each gets a full case study at /work/[slug].
 * Order here is the order on the home page; the first one is presented as the lead project.
 */
export const featuredProjects: Project[] = [
  {
    slug: "pallet-shuttle",
    title: "AI-Driven Four-Way Automated Pallet Shuttle",
    summary:
      "An autonomous shuttle that carries pallets in four directions through high-density storage racks, designed as a low-cost local alternative to imported systems.",
    domain: "Robotics · Power and embedded electronics · Automation",
    context: "Final year project · sponsored by Sky Power Limited",
    period: "2026 – 2027",
    status: "In development",
    featured: true,
    facts: [
      { value: "8", label: "KiCad schematic sheets, 0 ERC errors" },
      { value: "6", label: "brushless motor drives" },
      { value: "~186", label: "components integrated in Proteus" },
      { value: "2", label: "design faults found in simulation and fixed" },
    ],
    cover: fig(
      "/images/fyp/pallet-transfer-poster.jpg",
      1040,
      800,
      "CAD animation of the shuttle carrying a pallet around an L-shaped rail track",
      "Motion study in SolidWorks: the shuttle carries a pallet along one rail axis, switches wheel sets at the junction and continues on the cross axis.",
      "/images/fyp/pallet-transfer.mp4",
    ),
    gallery: [
      fig("/images/fyp/shuttle-v6.jpg", 810, 506, "Render of the shuttle chassis with lift carriages", "Shuttle chassis (design v6) with the two lift carriages that switch between rail axes."),
      fig("/images/fyp/shuttle-on-rails.jpg", 960, 600, "Render of the shuttle sitting on the rack rails", "The shuttle on the rack rails at a junction between the two travel directions."),
      fig("/images/fyp/wiring-overview.jpg", 2000, 1511, "Colour-coded wiring picture of the complete electrical system", "Complete wiring picture: battery and BMS, pre-charge and contactor, safety chain, NUCLEO-G474RE controller, six motor drives, 24 V inputs and ESP32-S3 gateway."),
      fig("/images/fyp/sim-precharge.jpg", 1100, 634, "LTspice plot of bus voltage and closing current for four pre-charge resistor values", "LTspice, pre-charge (S1). With 100 Ω the bus stalls near 12 V and the contactor closes into a large current spike; 4.7 Ω reaches 92–96 % before closing."),
      fig("/images/fyp/sim-estop.jpg", 1100, 634, "LTspice plot of speed and bus voltage during an emergency stop", "LTspice, emergency stop (S4). Opening the contactor at once pumps the DC bus to 48.8 V; braking first and opening it after a delay keeps the bus at battery voltage."),
      fig("/images/fyp/kicad-mcu.jpg", 988, 585, "KiCad schematic sheet with the STM32 controller pin assignment", "KiCad, controller sheet: NUCLEO-G474RE pin assignment for drives, sensors, safety inputs and the ESP32-S3 link."),
      fig("/images/fyp/kicad-motor-drives.jpg", 988, 585, "KiCad schematic sheet with six motor drive channels", "KiCad, motor drives sheet: six brushless drive channels."),
      fig("/images/fyp/grid-transfer-poster.jpg", 1200, 450, "Multi-camera CAD animation of a pallet transfer in a three by three grid", "Multi-camera motion study of a pallet transfer in a 3 × 3 storage grid, with close-ups of the wheel-set switch and platform lift.", "/images/fyp/grid-transfer.mp4"),
    ],
    problem: [
      "High-density pallet storage depends on vehicles that can reach any slot in a rack without wide forklift aisles. A four-way shuttle travels along both the longitudinal and the cross rails of a rack, so one vehicle can reach any position on a level.",
      "Imported four-way shuttles are expensive. The project asks whether a safe, capable shuttle can be designed with locally fabricated mechanics and widely available electronics, at a fraction of that cost.",
    ],
    approach: [
      "The design started from mechanics: SolidWorks models of the chassis, lifts and wheel sets, with structural, torque and tipping calculations to size the drive.",
      "The electrical architecture is an eight-sheet KiCad schematic: an 8S battery power path with BMS and pre-charge, an emergency-stop safety chain, an STM32 (NUCLEO-G474RE) controller, six brushless motor drives, opto-isolated 24 V inputs, time-of-flight and encoder sensing, and an ESP32-S3 gateway.",
      "Each critical circuit was simulated in LTspice before hardware, and the complete system was integrated in Proteus, refined from design v7.1 to v8.3.",
      "For higher-level autonomy, a Raspberry Pi 5 is planned for vision-based navigation, and retrieval planning will compare exact search (A*), greedy heuristics and Q-learning for move-cost-aware pallet retrieval.",
    ],
    technologies: [
      "STM32 NUCLEO-G474RE",
      "ESP32-S3",
      "Raspberry Pi 5 (planned)",
      "Brushless motor drives",
      "8S battery, BMS, pre-charge",
      "Time-of-flight and encoder sensing",
      "KiCad",
      "LTspice",
      "Proteus",
      "SolidWorks",
      "Python",
    ],
    contributions: [
      "Worked across the electrical, electronics, mechanical and software sides of a small team.",
      "Designed the electrical architecture and drew the eight-sheet KiCad schematic (0 ERC errors).",
      "Ran the LTspice verification that exposed the pre-charge and emergency-stop faults, and specified the fixes.",
      "Integrated the complete system circuit in Proteus (about 186 components on one sheet: power path, six motor drivers, safety chain, controller interface, 24 V inputs, encoders, ToF and RFID).",
      "SolidWorks modelling with structural, torque and tipping calculations.",
      "Retrieval planning: comparing A*, greedy heuristics and Q-learning (in progress).",
    ],
    decisions: [
      {
        title: "Sizing the pre-charge resistor",
        body: "With a 100 Ω pre-charge resistor the simulated bus stalled near 12 V and the contactor closed into a 67–141 A spike. A 4.7 Ω resistor reaches 92–96 % of battery voltage before the contactor closes, with a 9–14 A spike.",
      },
      {
        title: "A Category-1 emergency stop",
        body: "Opening the contactor the instant an E-stop is pressed left the motors' regenerative energy nowhere to go, pumping the DC bus to 48.8 V in simulation. The safety chain now brakes first and opens the contactor after a short delay, which keeps the bus at battery voltage.",
      },
      {
        title: "Separating real-time control from everything else",
        body: "Motor control, braking and safety inputs stay on the STM32, where timing is deterministic. Wireless communication and telemetry sit on the ESP32-S3 gateway, and vision is planned for a separate Raspberry Pi 5, so a slow perception frame can never delay a control or safety action.",
      },
    ],
    outcome: [
      "Status: in development. The schematic is complete with zero ERC errors, eight LTspice cases have been run on the power path, safety chain, inputs, drives and lifts, and the full system is integrated in Proteus (design v8.3).",
      "Next: prototype build and bench tests to compare measured values with the simulations, and the retrieval-planning study. A research paper is planned.",
    ],
  },
  {
    slug: "vital-signals",
    title: "Vital Signals Smart Ring",
    summary:
      "Signal processing for a smart ring: PPG pipelines for cuffless blood-pressure estimation, signal quality assessment, and exercise detection from motion signals.",
    domain: "Biomedical signal processing · Wearables",
    context: "Research internship, 10x Engineers",
    period: "Oct 2026 – present",
    status: "Ongoing research",
    featured: true,
    note: "This is ongoing industry research. It is described at a high level, and results will be added once the work is complete and cleared for publication.",
    problem: [
      "A ring measures blood-volume changes through photoplethysmography (PPG) and movement through an inertial sensor. The optical signal is small and easily corrupted by motion, contact pressure and ambient light, so any physiological estimate is only as good as the processing and the judgement of when the signal can be trusted.",
    ],
    approach: [
      "Build an end-to-end PPG pipeline in Python: filtering (Butterworth IIR and Kaiser-window FIR designs), beat detection, pulse-morphology features, signal-quality indices and regression, evaluated with subject-wise cross-validation so that no person appears in both training and test data.",
      "Use public datasets (MIMIC-II, BIDMC, VitalDB) and laboratory finger-PPG recordings (LabChart, 1 kHz) to study how front-end filter settings change the features a model depends on.",
      "In parallel, use the ring's motion (IMU) signals to detect whether the wearer is exercising.",
    ],
    technologies: ["Python", "NumPy", "SciPy", "pandas", "scikit-learn", "IIR / FIR filter design", "Signal-quality indices", "IMU signals", "LaTeX"],
    contributions: [
      "Building the PPG blood-pressure estimation pipeline (in progress).",
      "Exercise detection from ring IMU signals, the current focus (in progress).",
      "Filter-setting study on laboratory finger-PPG recordings.",
      "Wrote three LaTeX research proposals: TrustPulse (quality-aware PPG heart-rate and blood-pressure trend tracking), ActiveRing (exercise detection) and WearSense (ring on/off detection).",
    ],
    decisions: [
      {
        title: "Quality assessment before estimation",
        body: "Rather than extracting a measurement from every window, the processing first asks whether a beat or segment is usable. On a wearable, motion is the normal case rather than the exception.",
      },
      {
        title: "Subject-wise validation",
        body: "Splitting data by subject rather than by beat prevents a model from recognising a person instead of learning the physiology, which otherwise makes results look better than they are.",
      },
      {
        title: "Filters are part of the model",
        body: "Front-end filter choices shape pulse morphology, so they are treated as a design decision to be studied, not a fixed preprocessing step.",
      },
    ],
    outcome: ["Status: ongoing. Results are not yet published."],
  },
  {
    slug: "booth-multiplier",
    title: "8-bit Signed Radix-2 Booth Multiplier",
    summary:
      "A controller and datapath in SystemVerilog for signed two's-complement multiplication, verified with a self-checking testbench: 530 of 530 tests pass.",
    domain: "Digital design and verification",
    context: "MEDS Lab, UET Lahore",
    period: "2026",
    status: "Completed",
    featured: true,
    facts: [
      { value: "530/530", label: "tests passed" },
      { value: "500", label: "randomised signed operations" },
      { value: "3", label: "controller states: idle, run, done" },
    ],
    cover: fig("/images/meds/booth-multiplier.jpg", 1200, 1350, "Datapath, controller state machine, algorithm flowchart and GTKWave waveform of the Booth multiplier", "Datapath, controller FSM, radix-2 Booth flowchart and the GTKWave simulation waveform."),
    problem: [
      "Multiplying signed numbers in hardware with a simple add-and-shift loop needs extra handling for negative operands. Booth's algorithm treats runs of ones in the multiplier as a single subtraction and addition, which handles two's-complement operands naturally and suits a compact sequential design.",
    ],
    approach: [
      "Split the design into a datapath, which adds or subtracts the multiplicand and performs the arithmetic right shift on each step, and a controller FSM with idle, run and done states.",
      "Verify it with a self-checking testbench in Verilator that runs directed corner and boundary cases plus 500 randomised signed operations and checks every result automatically. Waveforms were inspected in GTKWave and the flow was driven by Makefiles.",
    ],
    technologies: ["SystemVerilog", "Verilator", "GTKWave", "Make", "Git"],
    contributions: ["Designed the datapath and controller, wrote the self-checking testbench and the build flow."],
    decisions: [
      {
        title: "Controller and datapath as separate modules",
        body: "Keeping control in an FSM and arithmetic in a datapath makes each part easier to reason about, test and reuse, and mirrors how larger processor blocks are built.",
      },
      {
        title: "Self-checking instead of eyeballing waveforms",
        body: "Every result is checked automatically against a reference, so the testbench can run hundreds of cases and report a pass count. Waveforms are kept for debugging, not for verification.",
      },
    ],
    outcome: ["All 530 tests pass: directed corner cases plus 500 randomised signed operations."],
    links: [{ label: "Source on GitHub", href: "https://github.com/VardaAmin/8bit-signed-radix2-booth-multiplier" }],
  },
  {
    slug: "riscv-decoder",
    title: "RISC-V Instruction Decoder and Toolchain",
    summary:
      "An RV32I instruction decoder in C, RISC-V assembly programs and a simulation log analyzer, built during MEDS training.",
    domain: "Computer architecture",
    context: "MEDS Lab, UET Lahore",
    period: "2026",
    status: "Completed",
    featured: true,
    cover: fig("/images/meds/riscv-sim.jpg", 1400, 632, "Terminal output of the log analyzer and instruction decoder beside Venus simulator screenshots", "Log analyzer summary, the RV32I decoder disassembling a test program, and assembly programs running in the Venus simulator."),
    problem: [
      "Every instruction a RISC-V core executes arrives as a 32-bit word. Decoding it means identifying the format, extracting the register fields and reassembling an immediate whose bits are deliberately scattered across the word. Writing a decoder by hand is a direct way to understand the ISA and what the decode stage of a processor has to do.",
    ],
    approach: [
      "The decoder in C reads a program from a hex file, determines each instruction's format from its opcode, resolves the operation with funct3 and funct7, and prints the address, machine code and assembly, flagging any word it cannot decode. It is organised into separate source and header files.",
      "Alongside it: RISC-V assembly programs (array operations, selection sort, recursive Fibonacci and exponentiation) tested in Venus, hand encoding of R, I, S, B, U and J-format instructions with a mini-disassembler, and a Bash tool that summarises simulation logs into pass, fail and skip counts with timing statistics.",
    ],
    technologies: ["C", "RISC-V ISA (RV32I)", "RISC-V assembly", "Venus", "Bash", "Make", "Linux", "Git"],
    contributions: ["Wrote the decoder, the assembly programs and encodings, and the log analyzer."],
    decisions: [
      {
        title: "Format first, then operation",
        body: "Decoding by format (R, I, S, B, U, J) before resolving the exact instruction mirrors the structure of the ISA and keeps immediate reconstruction in one place per format.",
      },
      {
        title: "Immediate reconstruction",
        body: "B- and J-type immediates are split across non-contiguous bit ranges so that the sign bit always sits in bit 31. Reassembling and sign-extending them correctly is the part that most rewards reading the specification closely.",
      },
    ],
    outcome: ["The decoder disassembles RV32I test programs (for example, 8 of 8 instructions decoded in the mixed test program shown above)."],
    links: [
      { label: "Decoder", href: "https://github.com/VardaAmin/riscv-decoder" },
      { label: "Assembly", href: "https://github.com/VardaAmin/riscv-assembly-challenge" },
      { label: "Log analyzer", href: "https://github.com/VardaAmin/riscv-log-analyzer" },
    ],
  },
];

/** Figures from other work, shown as a gallery on the home page. */
export const figures: Figure[] = [
  fig("/images/rf/tee-model.jpg", 680, 490, "Ansys HFSS 3D model of a waveguide T-junction", "WR-159 waveguide T-junction modelled in Ansys HFSS."),
  fig("/images/rf/tee-sparams.jpg", 528, 288, "S-parameter plot of the waveguide T-junction", "T-junction S-parameters: reflection at the input and power division to the two output ports."),
  fig("/images/rf/yagi-gain-3d.jpg", 543, 420, "3D radiation pattern of the Yagi-Uda antenna", "2.4 GHz Yagi-Uda antenna: 3D gain pattern from Ansys HFSS."),
  fig("/images/meds/fsm.jpg", 1400, 884, "Diagrams of finite state machines and a reset synchroniser", "FSM and reset-synchroniser designs with timing diagrams (MEDS)."),
  fig("/images/meds/fifo.jpg", 1280, 1600, "Block diagrams of synchronous FIFO controllers", "Synchronous FIFO controllers (MEDS)."),
  fig("/images/meds/building-blocks.jpg", 1400, 907, "Diagrams of a barrel shifter, sequence detector and request controller", "Digital building blocks: barrel shifter, sequence and frequency logic (MEDS)."),
  fig("/images/meds/counters.jpg", 1400, 837, "Schematics of an up/down counter and a custom sequence counter", "Up/down and custom-sequence counters (MEDS)."),
  fig("/images/meds/decoders.jpg", 1400, 1074, "Schematics of decoders, a parity generator and a leading-zero counter", "Decoders, parity generators and leading-zero counters (MEDS)."),
];

/** Other work, shown as an index table on the home page. */
export const projectIndex: ProjectIndexEntry[] = [
  {
    title: "PPG Sensing Prototype",
    domain: "Embedded systems",
    description: "MAX30102 optical sensor streamed through an STM32 over UART for live heart rate with signal-quality flags.",
    tools: ["STM32", "MAX30102", "UART"],
    status: "In development",
  },
  {
    title: "RISC-V Assembly and Instruction Encoding",
    domain: "Computer architecture",
    description: "Array routines, selection sort, recursive Fibonacci and exponentiation in Venus; R/I/S/B/U/J encoding and a mini-disassembler.",
    tools: ["RISC-V assembly", "Venus"],
    status: "Completed",
    href: "https://github.com/VardaAmin/riscv-assembly-challenge",
  },
  {
    title: "RISC-V Simulation Log Analyzer",
    domain: "Tooling",
    description: "Command-line tool that parses simulation logs into pass, fail and skip counts, pass rates and timing statistics.",
    tools: ["Bash", "awk", "Make"],
    status: "Completed",
    href: "https://github.com/VardaAmin/riscv-log-analyzer",
  },
  {
    title: "SystemVerilog RTL Labs and Linux/Git Module",
    domain: "Digital design",
    description: "Adders, NOR logic, and a 3-to-8 decoder built from enabled 2-to-4 decoders.",
    tools: ["SystemVerilog", "Linux", "Git"],
    status: "Completed",
    href: "https://github.com/VardaAmin/meds-module1",
  },
  {
    title: "2.4 GHz Yagi-Uda Antenna",
    domain: "RF and electromagnetics",
    description: "High-gain directional antenna designed in HFSS, with work on its radiation pattern and impedance match.",
    tools: ["Ansys HFSS"],
    status: "Coursework",
  },
  {
    title: "WR-159 Waveguide T-Junction",
    domain: "RF and electromagnetics",
    description: "Electromagnetic simulation of power division and junction performance.",
    tools: ["Ansys HFSS"],
    status: "Coursework",
  },
  {
    title: "ESP32 Obstacle-Avoidance Car",
    domain: "Embedded systems",
    description: "Sensor-guided robot with an HC-SR04 ultrasonic sensor and an L298 motor driver.",
    tools: ["ESP32", "L298", "HC-SR04"],
    status: "Completed",
  },
  {
    title: "NERC Robotics Competition, NUST",
    domain: "Robotics",
    description: "Team member on a race-ready robotic vehicle for the National Engineering Robotics Contest.",
    tools: ["Robotics"],
    status: "Completed",
  },
  {
    title: "VHDL Music Tone Generator",
    domain: "Digital design",
    description: "Digital frequency and waveform generation, designed and simulated in VHDL.",
    tools: ["VHDL"],
    status: "Coursework",
  },
  {
    title: "Digital Logic Systems",
    domain: "Digital design",
    description: "Resettable password lock with 7474 and 7485 ICs, and a two-digit up/down counter.",
    tools: ["TTL logic"],
    status: "Coursework",
  },
  {
    title: "Water-Level Monitoring and Pump Control",
    domain: "Embedded systems",
    description: "Sensor-based automatic pump control with an LCD status display.",
    tools: ["Level sensing", "LCD"],
    status: "Coursework",
  },
  {
    title: "Extrusion Machine Assemblies",
    domain: "Machine design",
    description: "Part and assembly models for an extrusion machine during a machine design traineeship at Sky Power Ltd.",
    tools: ["SolidWorks"],
    status: "Completed",
  },
  {
    title: "Student Depression Prediction",
    domain: "Machine learning",
    description: "Depression-prediction model trained on a student dataset.",
    tools: ["Python", "Machine learning"],
    status: "In development",
  },
  {
    title: "LLM Question-Answering App",
    domain: "Software and ML",
    description: "Streamlit application that answers questions using a hosted language model through the Groq API.",
    tools: ["Python", "Streamlit", "Groq API"],
    status: "Completed",
    href: "https://github.com/VardaAmin/my-first-ai-app",
  },
];


/** Scroll story for the lead project on the home page. Visuals are chosen in Work.tsx by index. */
export const shuttleStory = [
  {
    kicker: "Mechanics",
    title: "It started with the chassis",
    body: "SolidWorks models of the chassis, the two lift carriages and the wheel sets, sized with structural, torque and tipping calculations before any electronics were chosen.",
  },
  {
    kicker: "Architecture",
    title: "One wiring picture for the whole machine",
    body: "An eight-sheet KiCad schematic with zero ERC errors: an 8S battery with BMS and pre-charge, an emergency-stop safety chain, an STM32 controller, six brushless drives, opto-isolated 24 V inputs and an ESP32-S3 gateway.",
  },
  {
    kicker: "Simulation",
    title: "The pre-charge circuit would have failed",
    body: "In LTspice, a 100 Ω pre-charge resistor let the bus stall near 12 V, so the contactor closed into a 67 to 141 A spike. A 4.7 Ω resistor reaches 92 to 96 % of battery voltage first, and the spike drops to 9 to 14 A.",
  },
  {
    kicker: "Safety",
    title: "So would the emergency stop",
    body: "Opening the contactor the instant an E-stop is pressed left the motors' regenerative energy nowhere to go and pumped the DC bus to 48.8 V. The safety chain now brakes first and opens the contactor after a short delay.",
  },
  {
    kicker: "Control",
    title: "Three layers, so slow tasks never block safe ones",
    body: "Motor control, braking and safety inputs stay on the STM32, where timing is deterministic. The ESP32-S3 handles wireless and telemetry, and vision is planned for a separate Raspberry Pi 5.",
  },
  {
    kicker: "Next",
    title: "From simulation to a working prototype",
    body: "The next steps are the prototype build, bench tests that compare measured values with the simulations, and a retrieval-planning study comparing A*, greedy heuristics and Q-learning.",
  },
];
