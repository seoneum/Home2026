export interface RobotSpec {
  label: string
  value: string
}

export interface ApproachItem {
  id: string
  title: string
  summary: string
}

export const ROBOT_MEDIA = {
  hardwarePhoto: "img/inha-united-hardware.png",
  hardwareAlt:
    "Inha-United@Home RB-Y1 mobile humanoid robot hardware setup showing the head sensor pack, Jetson Thor and Jetson AGX Orin computers, ReSpeaker microphone, Britz speaker, RealSense D435f and D405 RGB-D cameras, and Livox MID-360 and LakiBeam LiDAR sensors",
  hardwareCaption: "RB-Y1 (Rainbow Robotics)",
  systemOverviewImage: "img/system_overview.png",
  systemOverviewAlt:
    "Modular system overview diagram of Inha-United@Home: spoken input via Whisper-v3 and RB-Y1 sensor streams (image, point cloud, joint states, laser scan, and odometry) enter the Mission Handler, which coordinates a Behavior Tree Task Planner, human detection, pose estimation, gesture recognition, Memory Bank, VLM, Topometric Map (2D Navigation Map and 3D Semantic Scene Graph), localization, navigation, and manipulation (object perception, grasp pose estimation, and motion planning) to control the head, arms, grippers, wheels, and speech output across Restaurant Serving, Receptionist, and Storing Groceries missions",
} as const

export const ROBOT_SPECS: readonly RobotSpec[] = [
  {
    label: "Platform",
    value: "RB-Y1 humanoid (wheeled, dual-arm)",
  },
  {
    label: "Main computer",
    value: "Jetson AGX Orin",
  },
  {
    label: "Perception computer",
    value: "Jetson Thor",
  },
  {
    label: "Cameras",
    value: "Intel RealSense D435f (head), D405 (arms)",
  },
  {
    label: "LiDAR",
    value: "Livox MID-360 (3D), LakiBeam (2D)",
  },
  {
    label: "Actuators",
    value: "Dual arms with grippers, differential-drive mobile base",
  },
]

export const APPROACH_ITEMS: readonly ApproachItem[] = [
  {
    id: "mission-control",
    title: "Mission Handler & Behavior Trees",
    summary:
      "A central Mission Handler processes speech, camera, and robot state inputs to identify the requested task and coordinate navigation, manipulation, and interaction modules. It pairs a large language model with a Behavior Tree, a vision-language model, and a Memory Bank so instructions are broken into predictable steps with autonomous error recovery.",
  },
  {
    id: "hybrid-mapping",
    title: "Hybrid 2D–3D Topometric Mapping",
    summary:
      "Rather than relying only on a flat floor plan, the robot builds a hybrid map pairing a 2D LiDAR occupancy grid with a 3D semantic scene graph from RGB-D cameras. Organizing rooms, containers, and objects in 3D enables object-goal navigation and scene-aware decisions in cluttered homes.",
  },
  {
    id: "navigation-exploration",
    title: "Dynamic Navigation & Exploration",
    summary:
      "The robot computes global paths with the A* algorithm and adapts its trajectory in real time using a DWB local planner to safely avoid dynamic obstacles. In unmapped spaces, a frontier-based exploration module prioritizes viewpoints by expected coverage to expand the map while moving toward the goal.",
  },
  {
    id: "dual-arm-manipulation",
    title: "Multi-View Perception & Dual-Arm Manipulation",
    summary:
      "Head and arm-mounted cameras detect known and unseen objects and register their 3D geometry before GraspGen generates candidate grasps. A dual-arm reachability map picks the better arm, while collision-aware two-step motion planning and learned dual-arm policies support both single-object grasping and two-handed tasks such as laundry folding.",
  },
  {
    id: "hri",
    title: "Human Perception & Natural Dialogue",
    summary:
      "The robot remembers previously encountered people in its Memory Bank using InsightFace and reads body poses and gestures with YOLOv8-Pose to infer user intent. For spoken dialogue and instructions, it combines Whisper-v3 speech recognition with a single Gemma 3 language model routed through task-specific prompts.",
  },
  {
    id: "sim2real",
    title: "Simulation & Sim2Real Transfer",
    summary:
      "We prototype controllers in MuJoCo and test complex interactions in NVIDIA Isaac Sim across varied lighting, layouts, and occlusions before deploying to physical hardware. Policies trained with domain randomization are adapted to the real RB-Y1 using real-world human demonstrations for stable generalization.",
  },
]
