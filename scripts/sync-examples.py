from pathlib import Path
import re
root=Path(__file__).resolve().parents[1]
script=(root/'scripts/example-helper.js').read_text(encoding='utf-8')
for p in (root/'docs').rglob('index.html'):
 s=p.read_text(encoding='utf-8')
 if 'id="edu-example-helper"' not in s:raise RuntimeError('缺少範例腳本標記：'+str(p))
 s,n=re.subn(r'<script id="edu-example-helper">.*?</script>',lambda m:'<script id="edu-example-helper">'+script+'</script>',s,flags=re.S)
 if n!=1:raise RuntimeError('範例腳本數量錯誤：'+str(p))
 p.write_text(s,encoding='utf-8')
 print(p.relative_to(root))
