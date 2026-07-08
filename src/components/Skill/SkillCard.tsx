import { Card } from "antd";
import type { Skill } from "./SkillData";
import { SkillIcons } from "./SkillIcon";

// Icon color cycles primary → tertiary → secondary → repeat, matching
// the reference screenshot exactly.
const ACCENT_CYCLE = ["var(--primary)", "var(--tertiary)", "var(--secondary)"];

export default function SkillCard({
  skill,
  index,
}: {
  skill: Skill;
  index: number;
}) {
  const accent = ACCENT_CYCLE[index % ACCENT_CYCLE.length];

  return (
    <Card
      hoverable
      style={{
        background: "var(--surface-container-low)",
        border: "1px solid var(--glass-border)",
        borderRadius: "var(--radius-lg)",
        textAlign: "center",
      }}
      styles={{ body: { padding: 20 } }}
    >
      <span
        style={{
          display: "inline-flex",
          alignItems: "center",
          justifyContent: "center",
          width: 44,
          height: 44,
          marginBottom: 12,
          borderRadius: "var(--radius-lg)",
          background: "var(--surface-container-high)",
          color: accent,
        }}
      >
        {SkillIcons[skill.icon]}
      </span>

      <h4
        style={{
          fontFamily: "var(--font-mono)",
          fontWeight: 700,
          fontSize: "var(--font-size-sm)",
          color: "var(--on-surface)",
          margin: 0,
        }}
      >
        {skill.name}
      </h4>
    </Card>
  );
}
