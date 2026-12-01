from pathlib import Path
import json, re
root=Path(__file__).resolve().parents[1]
s=root/'.agents/skills'
expected={'inquiry-explorer', 'teacher-mentor', 'education-data-analyst', 'presentation-designer', 'curriculum-mapper', 'learning-analyst', 'learning-game-developer', 'education-literature-reviewer', 'world-builder', 'worksheet-designer', 'quality-guardian', 'classroom-observer', 'item-diagnostics', 'prompt-optimizer', 'material-creator', 'teaching-research-assistant', 'teacher-digital-twin', 'workshop-needs-analyst', 'curriculum-architect'}
assert expected <= {p.name for p in s.iterdir() if p.is_dir()}
for name in expected:
 p=s/name/'SKILL.md';assert p.read_text(encoding='utf-8').startswith('---\nname: '+name+'\n');assert (p.parent/'agents/openai.yaml').is_file()
for p in (root/'docs').rglob('*.json'):json.loads(p.read_text(encoding='utf-8'))
assert len(json.loads((root/'docs/wisdom-key-pro/wisdom-key-pro.json').read_text(encoding='utf-8')))==50
assert len(json.loads((root/'docs/future-classroom-passport/future-classroom-passport.json').read_text(encoding='utf-8')))==15
assert len(json.loads((root/'docs/workshop-armory/workshops.json').read_text(encoding='utf-8')))==10
assert len(json.loads((root/'docs/time-capsule-2027/time-capsule-2027.json').read_text(encoding='utf-8'))['weeks'])==52
print('PASS: 19 skills, JSON and collection counts')
