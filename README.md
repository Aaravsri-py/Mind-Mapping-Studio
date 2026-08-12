# 🧠 Assignment 02: Mind Mapping Studio

> **An interactive, visual mind-mapping application built with React, SVG canvas graphics, drag-and-drop node mechanics, and local storage persistence.**

---

## 📋 Table of Contents
- [Project Overview](#-project-overview)
- [Key Features](#-key-features)
- [Project Documentation & 1-Page Explanation](#-project-documentation--1-page-explanation)
- [Analysis Questions & Technical Answers](#-analysis-questions--technical-answers)
- [Tech Stack](#-tech-stack)
- [Getting Started](#-getting-started)

---

## 🌟 Project Overview

**Mind Mapping Studio** is a full-featured, responsive visual workspace where users create, structure, and connect ideas on an interactive digital canvas. Unlike standard linear note-taking tools, Mind Mapping Studio utilizes an infinite graph canvas model, allowing users to place nodes freely, format them with custom shapes and themes, link them using SVG bezier curves, and save/export their maps effortlessly.

---

## ✨ Key Features

### 1. 🗂️ Mind Map Dashboard
- **Saved Maps Grid**: Browse all mind maps stored in browser `localStorage`.
- **Search & Filter**: Real-time title search to quickly locate maps.
- **Project Actions**: Create blank maps, duplicate existing maps, or delete maps with one click.
- **Import JSON**: Load previously exported JSON map files into the dashboard instantly.

### 2. 🎨 Interactive Canvas Editor
- **Infinite Workspace**: Drag-pan canvas freely with mouse drag; smooth zoom scaling ($40\%$ to $200\%$) with reset zoom controls.
- **Customizable Grid**: Toggle dot-grid or line-grid background patterns.
- **Smooth Drag & Drop**: Position nodes anywhere on the canvas with real-time bounding updates.
- **Node Customization**:
  - **Shapes**: Rounded Rectangle, Pill/Capsule, Circle, Diamond, Hexagon.
  - **Color Palettes**: Curated light & dark color swatches (Indigo, Emerald, Amber, Rose, Cyan, Purple, Slate, White).
  - **Inline Editing**: Double-click to rename node text inline.
  - **Notes & Details**: Attach rich text notes to any node (indicated with a note badge).
- **Dynamic SVG Connections**:
  - Connect Node A $\rightarrow$ Node B with directional arrowheads.
  - Support for multiple line styles: **Curved Bezier**, **Straight Line**, and **Orthogonal Step**.
  - Click any connection line to highlight or remove it.

### 3. 🚀 Starter Templates
Includes 3 pre-configured starter maps:
1. **Study & Exam Planner**: Organizes course chapters, revision topics, and mock tests.
2. **SWOT Analysis Studio**: Matrix of Strengths, Weaknesses, Opportunities, and Threats.
3. **Product Brainstorming Map**: Central concept branching into core features, UI design, and growth goals.

### 4. 💾 LocalStorage & Export Capabilities
- **Auto-Save & Manual Save**: Persists graph state to `localStorage`.
- **Export to PNG**: Generates high-resolution image snapshots of the canvas.
- **Export to JSON**: Download raw graph JSON structure to back up or share.

### 5. 🌙 Dark & Light Mode
- Complete glassmorphism design system supporting light and dark themes seamlessly.

---

## 📄 Project Documentation & 1-Page Explanation

### Project Purpose & Architecture
**Mind Mapping Studio** bridges the gap between text notes and visual thinking. The application is designed around a decoupled state model where nodes are maintained as graph vertices $(V)$ with spatial coordinates $(x,y)$, dimensions, and styling properties, while connections represent directed edges $(E)$ linking source and target nodes.

### UI & Layout System
- **Navbar**: Main navigation and global theme switcher.
- **Canvas Container**: Viewport with pan transformation matrices `translate(pan.x, pan.y) scale(zoom)`.
- **SVG Graphics Overlay**: High-performance SVG layer rendering mathematical cubic Bezier paths ($P(t) = (1-t)^3 P_0 + 3(1-t)^2 t P_1 + 3(1-t)t^2 P_2 + t^3 P_3$).
- **Inspector Panel**: Context-sensitive sidebar enabling deep node customization without cluttering the main canvas.

---

## ❓ Analysis Questions & Technical Answers

### 1. What is a Mind Map?
> **Answer:**
> A **Mind Map** is a visual diagram used to visually organize information, ideas, concepts, and relationships around a central subject. Instead of linear top-to-bottom text, a mind map uses a radial/graph structure starting with a core topic at the center, branching out into sub-topics, categories, and actionable tasks. It leverages spatial memory, color coding, and visual shapes to enhance comprehension, memory retention, and creative problem solving.

### 2. Why are interactive mind maps more useful than traditional notes?
> **Answer:**
> Interactive mind maps provide key advantages over traditional static paper/text notes:
> 1. **Dynamic Re-organization**: Users can drag and re-position ideas as thinking evolves, unlike static paper notes which require rewriting.
> 2. **Non-Linear Brainstorming**: Ideas can branch in any direction, reflecting how human cognition works through associations.
> 3. **Infinite Canvas & Depth**: Users can collapse, zoom, pan, and attach detailed sub-notes inside nodes without cluttering the primary view.
> 4. **Export & Sharing**: Interactive mind maps can be instantly saved, exported as high-res images or JSON datasets, and shared electronically.

### 3. Which feature was the most challenging to build?
> **Answer:**
> The **Dynamic SVG Connection Lines with Bezier Curves and Pan/Zoom Coordinate Math** was the most technically challenging feature. 
> - **Coordinate Transformations**: Converting raw screen cursor coordinates `(e.clientX, e.clientY)` into world-space canvas coordinates relative to current pan offsets `(pan.x, pan.y)` and zoom scale `zoom` required careful vector math: 
>   $$\text{World}_X = \frac{\text{Screen}_X - \text{Pan}_X}{\text{Zoom}}$$
> - **Cubic Bezier Alignment**: Calculating anchor points on dynamic node shapes (rectangles, pills, diamonds, circles) so connection paths curve naturally without intersecting node text or distorting when nodes are dragged.

### 4. How can this application be improved in the future?
> **Answer:**
> Future enhancements could include:
> 1. **Real-time Collaboration**: WebSocket or Firebase integration allowing multiple users to edit the same canvas simultaneously with cursor presence.
> 2. **Auto-Layout Algorithms**: Dagre / Graphviz tree auto-alignment to format messy maps neatly at the click of a button.
> 3. **Rich Media Attachments**: Ability to drop image URLs, voice notes, and clickable hyperlink previews inside nodes.
> 4. **AI-Powered Sub-Branch Expansion**: Integrating LLMs (e.g. Gemini API) to generate sub-ideas automatically based on a node's title.

### 5. Which React concepts did you use during development?
> **Answer:**
> Development utilized core and advanced React principles:
> 1. **Functional Components & JSX**: Modular UI component composition (`MindNode`, `ConnectionLine`, `Canvas`, `CanvasToolbar`, `NodeInspector`).
> 2. **React State Hooks (`useState`, `useReducer`)**: Managing active selection, pan/zoom vectors, modal states, and connect modes.
> 3. **Effect Hooks (`useEffect`)**: Synchronizing localStorage, dark theme attributes, and global keyboard shortcuts (`Ctrl+Z`, `Ctrl+Y`, `Delete`).
> 4. **Ref Hooks (`useRef`)**: Capturing DOM dimensions, tracking drag offsets without triggering unnecessary re-renders.
> 5. **Custom Hooks (`useUndoRedo`)**: Encapsulating undo/redo stack state history management.
> 6. **Callback Optimization (`useCallback`)**: Memoizing heavy graph manipulation callbacks to prevent performance drops during node dragging.

---

## 🛠️ Tech Stack

- **Frontend Framework**: React 18
- **Build Tool**: Vite
- **Icons**: Lucide React
- **Export Tools**: `html-to-image` & Native JSON serialization
- **Celebration Effects**: `canvas-confetti`
- **Styling**: Vanilla CSS3 (CSS Custom Properties, Glassmorphism, Responsive Flex/Grid)

---

## 🚀 Getting Started

### Prerequisites
- Node.js (v16.0 or higher)
- npm or yarn

### Installation

1. Navigate to the project directory:
   ```bash
   cd 03-project
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the local development server:
   ```bash
   npm run dev
   ```

4. Open your browser at `http://localhost:3000` to launch **Mind Mapping Studio**.

### Build for Production
To build the production bundle:
```bash
npm run build
```
