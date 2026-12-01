from pathlib import Path
import json, re
root=Path(__file__).resolve().parents[1]
names={'curriculum-architect','inquiry-explorer','material-creator','world-builder','learning-analyst','teacher-mentor','quality-guardian'}
skills=root/'.agents/skills'
assert {p.name for p in skills.iterdir() if p.is_dir()}==names
for name in sorted(names):
    p=skills/name/'SKILL.md'
    s=p.read_text(encoding='utf-8')
    assert s.startswith('---\nname: '+name+'\ndescription: ') and s.count('---')>=2, p
    assert (p.parent/'agents/openai.yaml').is_file()
    assert 'TODO' not in s
for p in (root/'workflows').glob('*.md'):
    for ref in re.findall(r'`(\.agents/skills/[^`]+)`',p.read_text(encoding='utf-8')):
        assert (root/ref).is_file(), ref
for p in root.rglob('*.json'):
    json.loads(p.read_text(encoding='utf-8'))
for p in ['AGENTS.md','README.md','tests/acceptance.md','templates/brief.json','templates/status.json']:
    assert (root/p).is_file(), p
print('PASS: seven skills, metadata, workflow paths, JSON and required files')
