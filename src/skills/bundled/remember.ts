// The /remember skill is provided for all users via the claude-mem built-in
// plugin (src/plugins/bundled/claudeMem.ts). This stub is kept so that
// callers of registerRememberSkill() in initBundledSkills() don't need to
// be updated; it is intentionally a no-op.
export function registerRememberSkill(): void {}
