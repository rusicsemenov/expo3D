# Three.js Interactive Experience

An immersive Three.js web application featuring 3D model loading, video textures, interactive camera controls, shader-based particles, and smooth animations.

## 🎯 Features

-   **3D Model Loading**: GLTF model support with DRACO compression for optimized loading
-   **Video Screen**: Live video texture displayed on a 3D plane within the scene
-   **Interactive Camera**: Mouse and scroll-based camera interpolation with smooth transitions
-   **Custom Shader Particles**: Animated particle system (1,500 particles) with custom vertex and fragment shaders
-   **Dynamic Lighting**: Ambient and directional lights with realistic shadow mapping
-   **Interactive Tooltips**: YouTube video tooltip that appears when hovering over the video screen
-   **Loading Screen**: Progress indicator during model loading
-   **Development Tools**: Stats panel, axes helper, grid helper, and light visualization
-   **Responsive Design**: Auto-adjusting renderer for different screen sizes and pixel ratios

## 🛠️ Tech Stack

-   [Three.js](https://threejs.org/) ^0.180.0 - 3D graphics library
-   [TypeScript](https://www.typescriptlang.org/) ~5.9.3 - Type-safe JavaScript
-   [Vite](https://vitejs.dev/) ^7.1.12 - Fast build tool and dev server
-   [Biome](https://biomejs.dev/) 2.3.2 - Lightning fast linter and formatter
-   [DRACO Loader](https://github.com/google/draco) - 3D model compression
-   [Tweakpane](https://tweakpane.github.io/) ^4.0.5 - GUI controls (available for future use)

## 📦 Installation

This project uses [pnpm](https://pnpm.io/) as the package manager.

```bash
# Install dependencies
pnpm install
```

## 🚀 Usage

### Development

Start the development server:

```bash
pnpm dev
```

Open your browser to `http://localhost:5173` (or the port shown in the terminal).

### Build

Create a production build:

```bash
pnpm build
```

### Preview

Preview the production build locally:

```bash
pnpm preview
```

## 🎮 Controls

-   **Mouse Movement**: Smooth camera rotation and position interpolation
-   **Scroll Wheel**: Camera animation through predefined waypoints (0-100 range, loops)
-   **Dev Mode Button**: Toggle development helpers (stats FPS counter, axes, grid, light helpers)
-   **Video Screen Hover**: Display YouTube video tooltip on hover

## 📁 Project Structure

```
threeJS-box/
├── public/
│   ├── favicons/              # Site favicons and icons
│   ├── models/
│   │   └── stand.glb         # 3D model (GLTF format)
│   ├── textures/
│   │   └── particle.png       # Particle texture for default particles
│   ├── videos/
│   │   └── breath.mp4        # Video texture source
│   ├── site.webmanifest      # Web app manifest
│   └── style.css             # Global styles
├── src/
│   ├── constants/
│   │   ├── initialOptions.ts # Camera positions and particle count
│   │   └── targetPoints.ts   # Camera interpolation waypoints
│   ├── helpers/
│   │   ├── defaultParticles.ts    # Basic texture-based particle system
│   │   ├── devHelpers.ts          # Development debugging tools (stats, helpers)
│   │   ├── getInterpolatedCamera.ts # Camera interpolation logic
│   │   ├── mouseControll.ts       # Mouse and scroll event handling
│   │   ├── shaderParticles.ts     # Custom shader-based particles
│   │   └── videoScreen.ts         # Video texture screen setup
│   └── main.ts               # Entry point and scene setup
├── biome.json                # Biome linter/formatter config
├── index.html                # HTML entry point
├── package.json              # Dependencies and scripts
├── tsconfig.json             # TypeScript configuration
└── README.md                 # This file
```

## 🎨 Key Components

### Camera System

-   **Initial Position**: Configurable via `initialOptions.ts`
-   **Scroll Interpolation**: Camera smoothly interpolates between waypoints defined in `targetPoints.ts`
-   **Mouse Influence**: Mouse position affects camera position and rotation for dynamic movement
-   **Smooth Transitions**: Uses quaternion slerp and vector lerp for fluid camera movement

### Particle System

The project uses a custom shader-based particle system (`ShaderParticles`):

-   **Vertex Shader**: Animates particles with sine waves based on time and position
-   **Fragment Shader**: Creates glowing, flickering particles with smooth circular edges
-   **Additive Blending**: Beautiful glow effects
-   **Dynamic Opacity**: Per-particle opacity that animates independently

An alternative `DefaultParticles` class is available that uses texture-based particles with upward animation.

### Video Screen

-   Video texture displayed on a 3D plane
-   Automatically plays and loops
-   Interactive tooltip with YouTube embed on hover
-   Positioned within the 3D scene

### Model Loading

-   GLTF loader with DRACO compression support
-   Progress indicator during loading
-   Material optimization (MeshStandardMaterial with custom roughness/metalness)
-   Shadow casting and receiving enabled

## 🛠️ Development

### Configuration

Key settings can be adjusted in:

-   **`src/constants/initialOptions.ts`**: Camera initial position and particle count
-   **`src/constants/targetPoints.ts`**: Camera animation waypoints for scroll-based navigation

### Linting & Formatting

The project uses Biome for linting and formatting:

```bash
# Format code
pnpm biome format --write .

# Lint code
pnpm biome lint .
```

### TypeScript

Type checking is integrated into the build process. Use your IDE's TypeScript integration for real-time error checking.

## ⚙️ Renderer Settings

-   **Antialiasing**: Enabled for smoother edges
-   **Power Preference**: High-performance mode
-   **Shadow Map**: PCFSoftShadowMap for realistic shadows
-   **Tone Mapping**: ACESFilmicToneMapping for better color grading
-   **Color Space**: sRGB color space
-   **Pixel Ratio**: Limited to 2x for performance

## 📝 Notes

-   Particle count is set to 1,500 by default (adjustable in `initialOptions.ts`)
-   Camera interpolation uses 8 waypoints from scroll position 0-100
-   The video screen plays `/videos/breath.mp4` - ensure this file exists
-   GLTF model is loaded from `/models/stand.glb` - ensure this file exists
-   DRACO decoder is loaded from Google's CDN for model decompression
-   Tooltip only appears when hovering over the video screen mesh

## 🎬 Assets Required

Make sure these assets are present in the `public` directory:

-   `models/stand.glb` - 3D model file
-   `videos/breath.mp4` - Video texture source
-   `textures/particle.png` - Particle texture (for DefaultParticles)

## 📄 License

Private project.
