const KEY = "__vBadge";
const POSITIONS = {
  "top-right": { y: "top", x: "right", tx: "50%", ty: "-50%" },
  "bottom-left": { y: "bottom", x: "left", tx: "-50%", ty: "50%" },
}
function setup(el) {
  const badge = document.createElement("span");
  badge.style.position = "absolute";
  badge.style.display = "inline-flex";
  badge.style.alignItems = "center";
  badge.style.justifyContent = "center";
  badge.style.fontSize = "11px";
  badge.style.lineHeight = "1";
  badge.style.fontWeight = "600";
  badge.style.pointerEvents = "none";
  badge.style.boxSizing = "border-box";
  el.style.position = "relative";
  el.appendChild(badge);
  el[KEY] = badge;
  return badge;
}
function render(el, binding) {
  const badge = el[KEY] || setup(el);
  const position = POSITIONS[binding.arg] || POSITIONS["top-right"];
  const isDot = binding.modifiers.dot;
  const isOutline = binding.modifiers.outline;
  const config = binding.value && typeof binding.value === "object"
    ? binding.value : { value: binding.value };

  const size = config.size || 18;
  const color = config.color || "#ef4444";
  badge.textContent = isDot ? "" : String(config.value ?? "");
  badge.style.minWidth = `${size}px`;
  badge.style.height = `${size}px`;
  badge.style.padding = isDot ? "0" : "0 6px";
  badge.style.borderRadius = `${size}px`;
  badge.style.background = isOutline ? "transparent" : color;
  badge.style.color = isOutline ? color : "#ffffff";
  badge.style.border = `2px solid ${color}`;
  badge.style.transform = `translate(${position.tx}, ${position.ty})`;
  badge.style.top = "auto";
  badge.style.bottom = "auto";
  badge.style.left = "auto";
  badge.style.right = "auto";
  badge.style[position.y] = "0";
  badge.style[position.x] = "0";
}
function cleanup(el) {
  if (!el[KEY]) return;
  el.removeChild(el[KEY]);
  delete el[KEY];
}
export const vBadge = {
  mounted: render,
  updated: render,
  unmounted: cleanup,
};
