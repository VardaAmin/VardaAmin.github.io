export type Experience = {
  org: string;
  place: string;
  role: string;
  period: string;
  summary: string;
  points: string[];
  tools: string[];
};

export const experience: Experience[] = [
  {
    org: "10x Engineers",
    place: "Remote",
    role: "Research Intern, Wearable Sensing and Biosignal Processing",
    period: "Oct 2026 – present",
    summary:
      "Signal processing and sensing research for Vital Signals, a smart ring that estimates physiological measures from optical and motion sensors.",
    points: [
      "Current focus: detecting whether the wearer is exercising from the ring's motion (IMU) signals (in progress).",
      "Building a PPG pipeline for cuffless blood-pressure estimation in Python: filtering, beat detection, pulse-morphology features, signal-quality indices and regression, with subject-wise cross-validation on public datasets (in progress).",
      "Studying how front-end filter settings change pulse-morphology features on laboratory finger-PPG recordings.",
      "Wrote three LaTeX research proposals: TrustPulse, ActiveRing and WearSense.",
    ],
    tools: ["Python", "NumPy / SciPy", "scikit-learn", "MIMIC-II", "BIDMC", "VitalDB", "LaTeX"],
  },
  {
    org: "MEDS Lab, UET Lahore",
    place: "Lahore",
    role: "Engineering Intern (Summer Training), Digital Design and RISC-V",
    period: "2026 · 4 months",
    summary:
      "Structured training in processor design and professional hardware-development workflows, from the RISC-V instruction set down to RTL.",
    points: [
      "Designed and verified SystemVerilog RTL with self-checking testbenches, linting, simulation and waveform debugging.",
      "Studied the RISC-V ISA, instruction encoding and decoding, and computer architecture; wrote and tested RISC-V assembly programs.",
      "Worked in a Linux / WSL2 flow with Bash, Makefiles, Git, GitHub and SSH.",
    ],
    tools: ["SystemVerilog", "RISC-V", "Verilator", "GTKWave", "Riviera-PRO", "C", "Bash", "Git"],
  },
  {
    org: "Sky Power Ltd.",
    place: "",
    role: "Machine Design Trainee",
    period: "Traineeship",
    summary: "Mechanical design for production machinery. Sky Power Limited later sponsored my final year project.",
    points: ["Modelled parts and assemblies for an extrusion machine in SolidWorks and iterated on the design."],
    tools: ["SolidWorks"],
  },
];

export const leadership = [
  { role: "Female Vice President", org: "Society of Engineering and Technology (SET), UCP" },
  { role: "Director Communications", org: "IEEE UCP Student Branch" },
  { role: "Member", org: "IEEE" },
  { role: "Private Tutor, Mathematics and Science", org: "2020 – present" },
];
