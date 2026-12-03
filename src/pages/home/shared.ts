export interface ThemeItem {
  value: string;
  label: string;
  color: string;
  rgb: string;
}

export const themes: ThemeItem[] = [
  { value: "bright-violet", label: "亮紫罗兰", color: "#a78bfa", rgb: "167, 139, 250" },
];

export const THEME_DEFAULT = themes[0].value