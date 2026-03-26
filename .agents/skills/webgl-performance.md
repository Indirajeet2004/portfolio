# WebGL Performance Skill

Optimization and safety patterns for React Three Fiber.

## Rules
- **No THREE.Clock**: Use `useFrame((state, delta) => ...)` instead.
- **Decorative Only**: WebGL must not block content.
- **Lazy Loading**: Use `Suspense` and lazy load GLB assets.
- **Fallbacks**: Provide standard CSS/Image fallbacks for no-WebGL environments.
