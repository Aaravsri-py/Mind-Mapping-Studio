# 🧠 Mind Mapping Studio

An interactive, visual mind-mapping application built with React, SVG canvas graphics, drag-and-drop node mechanics, local storage persistence, and modern AI workflows[cite: 4]. Designed as a lightweight, browser-native digital workspace for structuring ideas effortlessly[cite: 4].

![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)
![React](https://img.shields.io/badge/Framework-React_18-61DAFB)
![Vite](https://img.shields.io/badge/Build_Tool-Vite-646CFF)
![Tailwind CSS](https://img.shields.io/badge/Styling-Tailwind_CSS-38B2AC)
![Built with Antigravity](https://img.shields.io/badge/AI_Engine-Antigravity-orange)
![Deployed on Netlify](https://img.shields.io/badge/Deployment-Netlify-00C7B7)

🌐 **Live Application:** [mind-mapping-studio.netlify.app](https://mind-mapping-studio.netlify.app)  
💻 **GitHub Repository:** [https://github.com/Aaravsri-py/Portfolio-AI-School](https://github.com/Aaravsri-py/Portfolio-AI-School)

---

## 📋 Table of Contents
- [Project Overview](#-project-overview)
- [Key Features](#-key-features)
- [Project Documentation & Architecture](#-project-documentation--architecture)
- [Analysis Questions & Technical Answers](#-analysis-questions--technical-answers)
- [Tech Stack](#-tech-stack)
- [Getting Started](#-getting-started)

---

## 🌟 Project Overview

**Mind Mapping Studio** is a full-featured, responsive visual workspace where users create, structure, and connect ideas on an interactive digital canvas[cite: 4]. Unlike standard linear note-taking tools, Mind Mapping Studio utilizes an infinite graph canvas model, allowing users to place nodes freely, format them with custom shapes and themes, link them using SVG bezier curves, and save/export their maps effortlessly[cite: 4].

---

## ✨ Key Features

### 1. 🗂️ Mind Map Dashboard
- **Saved Maps Grid**: Browse all mind maps stored in browser `localStorage`[cite: 4].
- **Search & Filter**: Real-time title search to quickly locate maps[cite: 4].
- **Project Actions**: Create blank maps, duplicate existing maps, or delete maps with one click[cite: 4].
- **Import JSON**: Load previously exported JSON map files into the dashboard instantly[cite: 4].

### 2. 🎨 Interactive Canvas Editor
- **Infinite Workspace**: Drag-pan canvas freely with mouse drag; smooth zoom scaling ($40\%$ to $200\%$) with reset zoom controls[cite: 4].
- **Customizable Grid**: Toggle dot-grid or line-grid background patterns[cite: 4].
- **Smooth Drag & Drop**: Position nodes anywhere on the canvas with real-time bounding updates[cite: 4].
- **Node Customization**:
  - **Shapes**: Rounded Rectangle, Pill/Capsule, Circle, Diamond, Hexagon[cite: 4].
  - **Color Palettes**: Curated light & dark color swatches (Indigo, Emerald, Amber, Rose, Cyan, Purple, Slate, White)[cite: 4].
  - **Inline Editing**: Double-click to rename node text inline[cite: 4].
  - **Notes & Details**: Attach rich text notes to any node (indicated with a note badge)[cite: 4].
- **Dynamic SVG Connections**:
  - Connect Node A $\rightarrow$ Node B with directional arrowheads[cite: 4].
  - Support for multiple line styles: **Curved Bezier**, **Straight Line**, and **Orthogonal Step**[cite: 4].
  - Click any connection line to highlight or remove it[cite: 4].

### 3. 🚀 Starter Templates
Includes 3 pre-configured starter maps[cite: 4]:
1. **Study & Exam Planner**: Organizes course chapters, revision topics, and mock tests[cite: 4].
2. **SWOT Analysis Studio**: Matrix of Strengths, Weaknesses, Opportunities, and Threats[cite: 4].
3. **Product Brainstorming Map**: Central concept branching into core features, UI design, and growth goals[cite: 4].

### 4. 💾 LocalStorage & Export Capabilities
- **Auto-Save & Manual Save**: Persists graph state to `localStorage`[cite: 4].
- **Export to PNG**: Generates high-resolution image snapshots of the canvas[cite: 4].
- **Export to JSON**: Download raw graph JSON structure to back up or share[cite: 4].

### 5. 🌙 Dark & Light Mode
- Complete glassmorphism design system supporting light and dark themes seamlessly[cite: 4].

---

## 📄 Project Documentation & Architecture

### Project Purpose & Architecture
**Mind Mapping Studio** bridges the gap between text notes and visual thinking[cite: 4]. The application is designed around a decoupled state model where nodes are maintained as graph vertices $(V)$ with spatial coordinates $(x,y)$, dimensions, and styling properties, while connections represent directed edges $(E)$ linking source and target nodes[cite: 4].

### UI & Layout System
- **Navbar**: Main navigation and global theme switcher[cite: 4].
- **Canvas Container**: Viewport with pan transformation matrices `translate(pan.x, pan.y) scale(zoom)`[cite: 4].
- **SVG Graphics Overlay**: High-performance SVG layer rendering mathematical cubic Bezier paths ($P(t) = (1-t)^3 P_0 + 3(1-t)^2 t P_1 + 3(1-t)t^2 P_2 + t^3 P_3$)[cite: 4].
- **Inspector Panel**: Context-sensitive sidebar enabling deep node customization without cluttering the main canvas[cite: 4].

---

## ❓ Analysis Questions & Technical Answers

### 1. What is a Mind Map?
> **Answer:**
> A **Mind Map** is a visual diagram used to visually organize information, ideas, concepts, and relationships around a central subject[cite: 4]. Instead of linear top-to-bottom text, a mind map uses a radial/graph structure starting with a core topic at the center, branching out into sub-topics, categories, and actionable tasks[cite: 4]. It leverages spatial memory, color coding, and visual shapes to enhance comprehension, memory retention, and creative problem solving[cite: 4].

### 2. Why are interactive mind maps more useful than traditional notes?
> **Answer:**
> Interactive mind maps provide key advantages over traditional static paper/text notes[cite: 4]:
> 1. **Dynamic Re-organization**: Users can drag and re-position ideas as thinking evolves, unlike static paper notes which require rewriting[cite: 4].
> 2. **Non-Linear Brainstorming**: Ideas can branch in any direction, reflecting how human cognition works through associations[cite: 4].
> 3. **Infinite Canvas & Depth**: Users can collapse, zoom, pan, and attach detailed sub-notes inside nodes without cluttering the primary view[cite: 4].
> 4. **Export & Sharing**: Interactive mind maps can be instantly saved, exported as high-res images or JSON datasets, and shared electronically[cite: 4].

### 3. Which feature was the most challenging to build?
> **Answer:**
> The **Dynamic SVG Connection Lines with Bezier Curves and Pan/Zoom Coordinate Math** was the most technically challenging feature[cite: 4]. 
> - **Coordinate Transformations**: Converting raw screen cursor coordinates `(e.clientX, e.clientY)` into world-space canvas coordinates relative to current pan offsets `(pan.x, pan.y)` and zoom scale `zoom` required careful vector math[cite: 4]: 
>   $$\text{World}_X = \frac{\text{Screen}_X - \text{Pan}_X}{\text{Zoom}}$$
> - **Cubic Bezier Alignment**: Calculating anchor points on dynamic node shapes (rectangles, pills, diamonds, circles) so connection paths curve naturally without intersecting node text or distorting when nodes are dragged[cite: 4].

### 4. How can this application be improved in the future?
> **Answer:**
> Future enhancements could include[cite: 4]:
> 1. **Real-time Collaboration**: WebSocket or Firebase integration allowing multiple users to edit the same canvas simultaneously with cursor presence[cite: 4].
> 2. **Auto-Layout Algorithms**: Dagre / Graphviz tree auto-alignment to format messy maps neatly at the click of a button[cite: 4].
> 3. **Rich Media Attachments**: Ability to drop image URLs, voice notes, and clickable hyperlink previews inside nodes[cite: 4].
> 4. **AI-Powered Sub-Branch Expansion**: Integrating LLMs (e.g. Gemini API) to generate sub-ideas automatically based on a node's title[cite: 4].

### 5. Which React concepts did you use during development?
> **Answer:**
> Development utilized core and advanced React principles[cite: 4]:
> 1. **Functional Components & JSX**: Modular UI component composition (`MindNode`, `ConnectionLine`, `Canvas`, `CanvasToolbar`, `NodeInspector`)[cite: 4].
> 2. **React State Hooks (`useState`, `useReducer`)**: Managing active selection, pan/zoom vectors, modal states, and connect modes[cite: 4].
> 3. **Effect Hooks (`useEffect`)**: Synchronizing localStorage, dark theme attributes, and global keyboard shortcuts (`Ctrl+Z`, `Ctrl+Y`, `Delete`)[cite: 4].
> 4. **Ref Hooks (`useRef`)**: Capturing DOM dimensions, tracking drag offsets without triggering unnecessary re-renders[cite: 4].
> 5. **Custom Hooks (`useUndoRedo`)**: Encapsulating undo/redo stack state history management[cite: 4].
> 6. **Callback Optimization (`useCallback`)**: Memoizing heavy graph manipulation callbacks to prevent performance drops during node dragging[cite: 4].

---

## 🛠️ Tech Stack

- **AI-Assisted Engine**: Antigravity[cite: 4]
- **Frontend Framework**: React 18[cite: 4]
- **Build Tool**: Vite[cite: 4]
- **Icons**: Lucide React[cite: 4]
- **Export Tools**: `html-to-image` & Native JSON serialization[cite: 4]
- **Celebration Effects**: `canvas-confetti`[cite: 4]
- **Styling**: Tailwind CSS & Vanilla CSS3 (Glassmorphism, Responsive Flex/Grid)[cite: 4]
- **Deployment**: Deployed via Netlify through GitHub CI/CD[cite: 4]

---

## 🚀 Getting Started

### Prerequisites
- Node.js (v16.0 or higher)
- npm or pnpm

### Installation

1. Clone the repository:
   ```bash
   git clone [https://github.com/Aaravsri-py/Portfolio-AI-School.git](https://github.com/Aaravsri-py/Portfolio-AI-School.git)
   cd Portfolio-AI-School
