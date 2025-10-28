# Three.js Box

A modern Three.js visualization project featuring animated 3D cubes, custom shader particles, lighting effects, and interactive controls.

## 🎯 Features

-   **Animated 3D Cubes**: Rotating green boxes with shadow casting and receiving
-   **Custom Shader Particles**: Animated particle system with custom vertex and fragment shaders
-   **Interactive Camera**: OrbitControls for smooth camera navigation
-   **Dynamic Lighting**: Ambient and point lights with realistic shadow mapping
-   **Development Tools**: Built-in dev helpers and visual debugging controls
-   **Responsive Design**: Auto-adjusting renderer for different screen sizes

## 🛠️ Tech Stack

-   [Three.js](https://threejs.org/) - 3D graphics library
-   [TypeScript](https://www.typescriptlang.org/) - Type-safe JavaScript
-   [Vite](https://vitejs.dev/) - Fast build tool and dev server
-   [Biome](https://biomejs.dev/) - Lightning fast linter and formatter
-   [OrbitControls](https://threejs.org/docs/#examples/en/controls/OrbitControls) - Camera controls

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

-   **Mouse Drag**: Rotate the camera around the scene
-   **Mouse Wheel**: Zoom in/out
-   **Dev Mode Button**: Toggle development helpers (axes, lights, etc.)

## 📁 Project Structure

```
threeJS-box/
├── public/
│   └── textures/
│       └── particle.png          # Particle texture
├── src/
│   ├── helpers/
│   │   ├── defaultParticles.ts   # Basic particle system
│   │   ├── devHelpers.ts         # Development debugging tools
│   │   └── shaderParticles.ts    # Custom shader-based particles
│   ├── main.ts                   # Entry point and scene setup
│   └── style.css                 # Global styles
├── biome.json                    # Biome linter/formatter config
├── index.html                    # HTML entry point
├── package.json                  # Dependencies and scripts
├── tsconfig.json                 # TypeScript configuration
└── README.md                     # This file
```

## 🎨 Key Components

### Shader Particles

The project features a custom shader-based particle system (`ShaderParticles`) that uses:

-   **Vertex Shader**: Animates particles with sine waves based on time
-   **Fragment Shader**: Creates glowing, flickering particles with smooth edges
-   **Additive Blending**: Creates beautiful glow effects

### Scene Elements

-   Two rotating green cubes with shadow casting
-   Ambient light for general illumination
-   Point light with soft shadows (PCFSoftShadowMap)
-   Animated particle system (500 particles by default)

## 🛠️ Development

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

## 📝 Notes

-   The scene is configured for real-time rendering with shadows enabled
-   Particle count can be adjusted in `main.ts` by changing the count parameter
-   You can toggle between `DefaultParticles` and `ShaderParticles` by commenting/uncommenting the respective lines in `main.ts`

## 📄 License

Private project.
