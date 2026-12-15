#!/bin/sh
# Pasang semakan automatik sebelum "git push": sh tools/pasang-hook.sh
printf '#!/bin/sh\npython3 tools/semak.py || { echo "Semakan gagal. Betulkan dahulu."; exit 1; }\n' > .git/hooks/pre-push
chmod +x .git/hooks/pre-push && echo "Hook pre-push dipasang."
