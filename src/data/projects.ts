export type ProjectPreviewVariant = "portal" | "pipeline" | "commerce";

export type ProjectItem = {
  id: string;
  client: string;
  title: string;
  description: string;
  stack: string[];
  previewVariant: ProjectPreviewVariant;
};

export const projects: ProjectItem[] = [
  {
    id: "project-01",
    client: "[CLIENT NAME 01]",
    title: "[PROJECT TITLE — OPERATIONS WEB PORTAL]",
    description:
      "[ONE-SENTENCE DESCRIPTION OF THE CORE PROBLEM, ARCHITECTURE, AND DELIVERED OUTCOME FOR THIS CLIENT.]",
    stack: ["[NEXT.JS]", "[TYPESCRIPT]", "[POSTGRESQL]"],
    previewVariant: "portal",
  },
  {
    id: "project-02",
    client: "[CLIENT NAME 02]",
    title: "[PROJECT TITLE — API & DATA PLATFORM]",
    description:
      "[ONE-SENTENCE DESCRIPTION OF THE BACKEND SERVICE, INTEGRATIONS, AND RELIABILITY IMPROVEMENTS SHIPPED.]",
    stack: ["[PYTHON]", "[FLASK]", "[REDIS]", "[DOCKER]"],
    previewVariant: "pipeline",
  },
  {
    id: "project-03",
    client: "[CLIENT NAME 03]",
    title: "[PROJECT TITLE — CUSTOMER WEB PLATFORM]",
    description:
      "[ONE-SENTENCE DESCRIPTION OF THE INTERFACE REDESIGN, WORKFLOW SPEEDUP, AND PRODUCTION LAUNCH.]",
    stack: ["[REACT]", "[NODE.JS]", "[MONGODB]", "[AWS]"],
    previewVariant: "commerce",
  },
];
