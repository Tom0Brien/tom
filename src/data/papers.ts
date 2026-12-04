export type Paper = {
  title: string;
  authors: string;
  venue: string;
  year: number;
  pdf?: string;
  project?: string;
};

// Keep newest first.
export const papers: Paper[] = [
  {
    title: "Point Cloud Based Visual Planning and Servoing for Autonomous Vine Pruning",
    authors: "F. Gebrayel, T. O'Brien, M. Mujica, P. Danès",
    venue: "IEEE Robotics and Automation Letters (RA-L)",
    year: 2026,
    pdf: "/papers/Vine_Pruning_MPC.pdf",
    project: "vine_pruning_mpc",
  },
  {
    title: "Orbital Stabilization of Hybrid Mechanical Systems — A port-Hamiltonian Approach",
    authors: "T. O'Brien, J. Ferguson, A. Donaire",
    venue: "Preprint",
    year: 2025,
  },
  {
    title: "Sampling-based Predictive Control for Non-prehensile Manipulation",
    authors: "T. O'Brien",
    venue: "ACRA 2025, Perth",
    year: 2025,
  },
  {
    title: "Real-Time Humanoid State Estimation with IMU, Kinematic Odometry, and Visual SLAM",
    authors: "W. Burgin, T. O'Brien",
    venue: "ACRA 2025, Perth",
    year: 2025,
    pdf: "/papers/ACRA2025___Humanoid_VSLAM-1.pdf",
    project: "humanoid_vslam",
  },
  {
    title: "A port-Hamiltonian formulation of mechanical systems with switching contact constraints",
    authors: "T. O'Brien, J. Ferguson, A. Donaire",
    venue: "European Control Conference (ECC), Thessaloniki",
    year: 2025,
  },
  {
    title: "Humanoid State Estimation in RoboCup",
    authors: "T. O'Brien",
    venue: "IEEE-RAS Humanoids Workshop, Nancy",
    year: 2024,
    project: "nubots_state_estimation",
  },
  {
    title: "SoS: A Semi-Synthetic RoboCup Soccer Dataset for Visual Segmentation",
    authors: "Y. Sims, T. Houliston, T. O'Brien, et al.",
    venue: "RoboCup Symposium, Eindhoven",
    year: 2024,
  },
  {
    title: "Efficient Sequence Model for Early Fall Detection of Humanoid Robots",
    authors: "K. Saleh, T. O'Brien",
    venue: "RoboCup Symposium, Eindhoven",
    year: 2024,
  },
  {
    title: "The Director: A Composable Behaviour System with Soft Transitions",
    authors: "Y. Sims, T. Houliston, T. O'Brien",
    venue: "RoboCup Symposium, Eindhoven",
    year: 2024,
  },
  {
    title: "Exploring GPT-4 for Robotic Agent Strategy with Real-Time State Feedback",
    authors: "T. O'Brien, Y. Sims",
    venue: "ACRA 2023, Sydney",
    year: 2023,
  },
  {
    title: "Exponentially Stable Regulation of Mechanical Systems to a Path",
    authors: "T. O'Brien, J. Ferguson, A. Donaire",
    venue: "IFAC World Congress, Yokohama",
    year: 2023,
  },
];
