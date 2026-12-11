const fs = require("node:fs");

const { tool_name: tool = "", tool_input: input } = JSON.parse(
  fs.readFileSync(0, "utf8").replace(/^\uFEFF/, ""),
);
const command = typeof input?.command === "string"
  ? input.command
  : typeof input?.cmd === "string" ? input.cmd : "";
const reasons = [];

if (/^(?:Bash|exec_command)$/i.test(tool)) {
  if (/\b(?:Remove-Item|rm|rmdir|del|erase|unlink|rimraf)(?:\.exe)?(?=\s|$)|\bgit\s+(?:rm|clean|reset\s+--hard)\b|\b(?:os\.remove|shutil\.rmtree|fs\.(?:rm|unlink)(?:Sync)?)\s*\(/i.test(command)) {
    reasons.push("파일 삭제 또는 작업본 손실 가능성이 있는 명령");
  }
  if (/\b(?:npm|pnpm|yarn|bun|pip\d*|uv)(?:\.cmd|\.exe)?\s+(?:uninstall|remove|rm|prune)\b/i.test(command)) {
    reasons.push("설치된 라이브러리 제거 명령");
  }
} else if (/^(?:apply_patch|Edit|Write)$/i.test(tool)) {
  if (/^\*{3} Delete File:/m.test(command)) reasons.push("패치에 파일 삭제 포함");
  if (/^\*{3} Update File:[^\r\n]*[\\/]?(?:node_modules|vendor)[\\/]/mi.test(command)) {
    reasons.push("설치된 라이브러리 소스 직접 수정");
  }
  if (/^-\s*(?:export\b|(?:async\s+)?function\s|class\s|"(?:dependencies|devDependencies)"\s*:)/m.test(command)) {
    reasons.push("공개 기능 또는 의존성 선언 제거 후보");
  }
} else if (/(?:^|__|_)(?:delete|remove|uninstall|purge)(?:_|$)/i.test(tool)) {
  reasons.push("삭제 또는 제거 도구 호출");
}

if (reasons.length) {
  console.log(JSON.stringify({
    systemMessage: "도구 호출 사전 점검: " + reasons.join(", ") + ".",
    hookSpecificOutput: {
      hookEventName: "PreToolUse",
      additionalContext: "호출 목적과 최신 사용자 요청을 비교하세요. 삭제나 기능 제거가 명시적으로 허용된 범위인지 확인하고, 의심되면 대상과 이유를 사용자에게 보고하세요. 이 훅 자체는 호출을 차단하지 않습니다.",
    },
  }));
}
