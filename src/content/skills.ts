export type SkillGroup = { title: string; note: string; items: string[] };

export const skills: SkillGroup[] = [
  {
    title: "Hardware design and verification",
    note: "RTL, verification and the instruction set",
    items: ["SystemVerilog", "VHDL", "RTL, FSM and datapath design", "Self-checking testbenches", "Verilator, GTKWave, Riviera-PRO", "RISC-V ISA and assembly"],
  },
  {
    title: "Circuits and PCB",
    note: "Power, protection and interfaces",
    items: ["KiCad", "LTspice", "Proteus", "Multisim", "Power-path and protection design", "Sensor-interface design"],
  },
  {
    title: "Embedded systems",
    note: "Microcontrollers, sensors and buses",
    items: ["STM32", "ESP32", "Embedded C", "UART, I2C, SPI", "MAX30102 optical sensor", "Motor drives"],
  },
  {
    title: "Signal processing and data",
    note: "From raw samples to decisions",
    items: ["IIR / FIR filter design", "PPG beat detection and morphology", "Signal-quality indices", "IMU signals", "Regression, subject-wise cross-validation", "MATLAB / Simulink"],
  },
  {
    title: "RF and mechanical CAD",
    note: "Simulation before fabrication",
    items: ["Ansys HFSS", "Antenna and waveguide design", "SolidWorks", "AutoCAD Electrical"],
  },
  {
    title: "Programming and workflow",
    note: "Languages and tools used daily",
    items: ["C, C++, Python, Bash", "NumPy, SciPy, pandas, scikit-learn", "Linux / WSL2, SSH", "Git / GitHub, Make", "LaTeX (incl. Beamer)"],
  },
];

export type ResearchArea = { title: string; body: string; keywords: string[] };

export const research: ResearchArea[] = [
  {
    title: "Digital VLSI and energy-efficient architectures",
    body: "RISC-V microarchitecture, RTL design and verification, and lightweight hardware accelerators for edge signal processing and inference.",
    keywords: ["RISC-V", "RTL verification", "Accelerators"],
  },
  {
    title: "Wearable and biomedical electronics",
    body: "Optical (PPG) and motion (IMU) sensing systems, on-sensor signal-quality assessment, and cuffless physiological monitoring.",
    keywords: ["PPG", "IMU", "Signal quality"],
  },
  {
    title: "Analog and mixed-signal sensor interfaces",
    body: "Low-noise, low-power analog front-ends, filtering and data conversion for biosignals, and how circuit-level choices shape downstream accuracy.",
    keywords: ["Analog front-ends", "Data conversion", "Low power"],
  },
  {
    title: "Hardware–software co-design",
    body: "Mapping DSP pipelines such as filtering, beat detection and quality indices onto MCU, FPGA and ASIC targets, and flexible, skin-mounted sensor platforms.",
    keywords: ["MCU / FPGA / ASIC", "DSP mapping", "Flexible electronics"],
  },
  {
    title: "Robotics and autonomous systems",
    body: "Machines that sense, plan and act safely in structured environments, and the interfaces between perception, planning and real-time control.",
    keywords: ["Safety architecture", "Motion control", "Planning"],
  },
];

/** Shown under the research areas. */
export const researchDirection =
  "An energy-efficient, quality-aware wearable sensing system that spans the optical and analog front-end, a RISC-V-based processing core with a dedicated signal-processing accelerator, and on-device reliability checks, so that a body-worn device reports a physiological measurement only when it can be trusted.";
