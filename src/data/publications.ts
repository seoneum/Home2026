export interface Publication {
  year: number
  authors: string
  title: string
  venue: string
  url: string | null
  pdfUrl: string | null
}

export const PUBLICATIONS: Publication[] = [
  {
    year: 2025,
    authors: "G. Lee et al.",
    title:
      "MSG-Loc: Multi-Label Likelihood-based Semantic Graph Matching for Object-Level Global Localization",
    venue: "RA-L",
    url: "https://sparolab.github.io/research/msg-loc",
    pdfUrl: null,
  },
  {
    year: 2025,
    authors: "J. Lee et al.",
    title:
      "Freeze-Frame with StaticNeRF: Uncertainty-Guided NeRF Map Reconstruction in Dynamic Scenes",
    venue: "RA-L",
    url: "https://sparolab.github.io/research/staticnerf/",
    pdfUrl: null,
  },
  {
    year: 2025,
    authors: "S.-G. Park et al.",
    title:
      "REPLAY: Robot Embodiment via Intent-aware Policy Imitation by Replicating Human Demonstrations from Video",
    venue: "IJCAS",
    url: null,
    pdfUrl: null,
  },
  {
    year: 2025,
    authors: "W.-J. Ahn et al.",
    title:
      "Practical Mixed Palletizing Manipulator System: Incorporating Practical RL and Configuration-Space Motion Planning",
    venue: "T-ASE",
    url: "https://ieeexplore.ieee.org/document/11270909",
    pdfUrl: null,
  },
  {
    year: 2025,
    authors: "W.-J. Ahn et al.",
    title:
      "OffSim: Offline Simulator for Model-based Offline Inverse Reinforcement Learning",
    venue: "arXiv",
    url: "https://arxiv.org/abs/2510.15495",
    pdfUrl: "https://arxiv.org/pdf/2510.15495v1",
  },
  {
    year: 2025,
    authors: "G. Kang et al.",
    title:
      "Uni-Mapper: Unified Mapping Framework for Multi-modal LiDARs in Complex and Dynamic Environments",
    venue: "T-IV",
    url: "https://sparolab.github.io/research/uni_mapper/",
    pdfUrl: null,
  },
  {
    year: 2025,
    authors: "J. Shin et al.",
    title:
      "Registration beyond Points: General Affine Subspace Alignment via Geodesic Distance on Grassmann Manifold",
    venue: "ICCV",
    url: "https://openaccess.thecvf.com/content/ICCV2025/html/Shin_Registration_beyond_Points_General_Affine_Subspace_Alignment_via_Geodesic_Distance_ICCV_2025_paper.html",
    pdfUrl: null,
  },
  {
    year: 2025,
    authors: "J. Jang, M. Ghaffari",
    title:
      "Contrastive Learning in NMPC Behavior Cloning for Generalized Trajectory Tracking of Marine Vehicles",
    venue: "J. Oceanic Eng.",
    url: "https://ieeexplore.ieee.org/abstract/document/11072715",
    pdfUrl: null,
  },
  {
    year: 2025,
    authors: "J. Bai, I. Shim",
    title:
      "SceneAware: Scene-Constrained Pedestrian Trajectory Prediction with LLM-Guided Walkability",
    venue: "arXiv",
    url: "https://arxiv.org/abs/2506.14144",
    pdfUrl: "https://arxiv.org/pdf/2506.14144",
  },
  {
    year: 2025,
    authors: "T. Kathuria et al.",
    title:
      "Learning Implicit Social Navigation Behavior using Deep Inverse Reinforcement Learning",
    venue: "RA-L",
    url: "https://ieeexplore.ieee.org/abstract/document/10947583",
    pdfUrl: null,
  },
  {
    year: 2025,
    authors: "S.-G. Park et al.",
    title:
      "TARG: Tree of Action-Reward Generation with Large Language Model for Cabinet Opening with Manipulator",
    venue: "IJCAS",
    url: "https://link.springer.com/article/10.1007/s12555-024-0528-6",
    pdfUrl: null,
  },
  {
    year: 2024,
    authors: "S. Shin et al.",
    title:
      "Close Imitation of Expert Retouching for Black-and-White Photography",
    venue: "CVPR",
    url: "https://openaccess.thecvf.com/content/CVPR2024/html/Shin_Close_Imitation_of_Expert_Retouching_for_Black-and-White_Photography_CVPR_2024_paper.html",
    pdfUrl: null,
  },
  {
    year: 2024,
    authors: "J. Jang et al.",
    title:
      "Efficient Data Collection Strategy for Modeling the Dynamics of Floating Robotic Vehicles Using Neural Networks",
    venue: "J. Intell. Robot. Syst.",
    url: "https://link.springer.com/article/10.1007/s10846-024-02183-3",
    pdfUrl: null,
  },
  {
    year: 2024,
    authors: "M. Lee et al.",
    title: "Dynamic Multi-Object Analysis Using Particles for Social Navigation",
    venue: "ICCAS",
    url: "https://ieeexplore.ieee.org/document/10773378",
    pdfUrl: null,
  },
  {
    year: 2024,
    authors: "J. Park et al.",
    title:
      "Salience-guided Ground Factor for Robust Localization of Delivery Robots in Complex Urban Environments",
    venue: "ICRA",
    url: "https://sparolab.github.io/research/salient-ground-feature/",
    pdfUrl: null,
  },
  {
    year: 2024,
    authors: "W.-J. Ahn et al.",
    title:
      "Style Blind Domain Generalized Semantic Segmentation via Covariance Alignment and Semantic Consistence Contrastive Learning",
    venue: "CVPR",
    url: null,
    pdfUrl:
      "https://openaccess.thecvf.com/content/CVPR2024/papers/Ahn_Style_Blind_Domain_Generalized_Semantic_Segmentation_via_Covariance_Alignment_and_CVPR_2024_paper.pdf",
  },
  {
    year: 2023,
    authors: "J. Seo et al.",
    title:
      "Learning Off-road Terrain Traversability with Self-supervisions Only",
    venue: "RA-L",
    url: "https://ieeexplore.ieee.org/abstract/document/10146445",
    pdfUrl: null,
  },
  {
    year: 2023,
    authors: "J. Jang et al.",
    title:
      "Convex Geometric Trajectory Tracking using Lie Algebraic MPC for Autonomous Marine Vehicles",
    venue: "RA-L",
    url: "https://ieeexplore.ieee.org/abstract/document/10301632",
    pdfUrl: null,
  },
  {
    year: 2023,
    authors: "J. Seo et al.",
    title:
      "Scate: A Scalable Framework for Self-supervised Traversability Estimation in Unstructured Environments",
    venue: "RA-L",
    url: "https://ieeexplore.ieee.org/abstract/document/10007922",
    pdfUrl: null,
  },
  {
    year: 2022,
    authors: "G. Bae et al.",
    title:
      "Slide: Self-supervised Lidar De-snowing through Reconstruction Difficulty",
    venue: "ECCV",
    url: "https://link.springer.com/chapter/10.1007/978-3-031-19842-7_17",
    pdfUrl: null,
  },
]
