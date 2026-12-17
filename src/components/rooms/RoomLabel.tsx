/**
 * The sign at the door of every room. In dark rooms it is a small brass
 * plate screwed to the wall; in pale rooms the numeral and name are
 * painted straight onto the plaster, the way museums letter their walls.
 */
export function RoomLabel({
  no,
  name,
  tone = "light",
  className = "",
}: {
  no: string;
  name: string;
  tone?: "light" | "dark";
  className?: string;
}) {
  return (
    <p className={`room-label room-label-${tone} ${className}`}>
      <span className="sr-only">Gallery </span>
      <span className="room-label-no">{no}</span>
      <span className="room-label-name">{name}</span>
    </p>
  );
}
