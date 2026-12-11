# Jana peta prestasi (Ringan/Sederhana/Berat) + senarai templat ber-SQL ke dalam templat.html (antara penanda /*PF*/ ... /*/PF*/)
import os, re, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import tpl_info
root = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
pf = {k: v[0] for k, v in tpl_info.M.items()}
sq = sorted(f[:-4] for f in os.listdir(os.path.join(root, 'templates', 'sql')) if f.endswith('.sql'))
blk = '/*PF*/const PF=' + repr(pf).replace(' ', '') + ';const SQ=' + repr(sq).replace(' ', '') + ';/*/PF*/'
p = os.path.join(root, 'templat.html'); s = open(p, encoding='utf-8').read()
if '/*PF*/' in s: s = re.sub(r'/\*PF\*/.*?/\*/PF\*/', lambda m: blk, s, flags=re.S)
else: s = s.replace('const g=document.getElementById(\'grid\');', blk + '\nconst g=document.getElementById(\'grid\');', 1)
open(p, 'w', encoding='utf-8').write(s); print('PF', len(pf), 'SQ', len(sq))
