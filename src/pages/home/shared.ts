export interface ThemeItem {
  value: string;
  label: string;
  color: string;
  rgb: string;
}

export const themes: ThemeItem[] = [
  { value: "bright-violet", label: "紫罗兰", color: "#a78bfa", rgb: "167, 139, 250" },
  { value: "amber-gold", label: "琥珀金", color: "#fbbf24", rgb: "251, 191, 36" },
  { value: "emerald-green", label: "翡翠绿", color: "#34d399", rgb: "52, 211, 153" },
  { value: "sky-blue", label: "天空蓝", color: "#38bdf8", rgb: "56, 189, 248" },
  { value: "rose-red", label: "玫瑰红", color: "#fb7185", rgb: "251, 113, 133" },
  { value: "coral-orange", label: "珊瑚橙", color: "#fb923c", rgb: "251, 146, 60" },
  { value: "light-mode", label: "亮色", color: "#3b82f6", rgb: "59, 130, 246" },
  { value: "night-mode", label: "暗色", color: "#94a3b8", rgb: "148, 163, 184" },
  { value: "night-black", label: "纯黑", color: "#000000", rgb: "0, 0, 0" },
];

export const THEME_DEFAULT = themes[0].value