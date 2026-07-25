import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faReact, faLaravel, faPython, faPhp } from "@fortawesome/free-brands-svg-icons";
import { faDatabase, faRobot } from "@fortawesome/free-solid-svg-icons";

// Six faces, one per corner of the stack. Every icon here is already
// pulled in by mySkills.js, so the cube adds no weight to the bundle.
const faces = [
  { cls: "front", icon: faReact, label: "React" },
  { cls: "right", icon: faLaravel, label: "Laravel" },
  { cls: "back", icon: faPhp, label: "PHP" },
  { cls: "left", icon: faPython, label: "Python" },
  { cls: "top", icon: faRobot, label: "AI" },
  { cls: "bottom", icon: faDatabase, label: "Data" },
];

/**
 * A genuine CSS 3D cube: six faces pushed out along Z inside a
 * `preserve-3d` parent, spun by a single keyframe animation. Decorative
 * only, hence aria-hidden. Hovering pauses the spin so a face can be read.
 */
const TechCube = () => (
  <div className="cube3d" aria-hidden="true">
    <div className="cube3d__box">
      {faces.map(({ cls, icon, label }) => (
        <div key={cls} className={`cube3d__face cube3d__face--${cls}`}>
          <FontAwesomeIcon icon={icon} />
          <span>{label}</span>
        </div>
      ))}
    </div>
  </div>
);

export default TechCube;
