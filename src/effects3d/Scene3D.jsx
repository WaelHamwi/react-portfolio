/**
 * Ambient depth layer that sits behind the whole page: three slowly
 * drifting light sources plus a grid floor laid back in 3D.
 *
 * Renders as the first child of `.container` so it paints above the
 * container's opaque background but below every piece of content
 * (see the z-index note in effects3d.css). It is inert: no state, no
 * listeners, no re-renders — the motion is entirely CSS keyframes on
 * `transform`, which the compositor owns.
 */
const Scene3D = () => (
  <div className="scene-3d" aria-hidden="true">
    <span className="scene-3d__orb scene-3d__orb--a" />
    <span className="scene-3d__orb scene-3d__orb--b" />
    <span className="scene-3d__orb scene-3d__orb--c" />
    <span className="scene-3d__grid" />
  </div>
);

export default Scene3D;
