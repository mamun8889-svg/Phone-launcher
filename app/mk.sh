#!/bin/bash
cd /home/claude/ai-launcher; SH=/home/claude/hishab-project/shell; python3 build.py || exit 1
sed -i "s/versionCode: '[0-9]*'/versionCode: '$1'/; s/versionName: '[^']*'/versionName: '$2'/" proj/apktool.yml
cp out.html proj/assets/index.html; rm -rf X.apk un.apk sg
java -jar $SH/apktool.jar b proj -o X.apk 2>&1 | grep -i "error\|exception" | head -5
python3 - <<'PY'
import zipfile
zi=zipfile.ZipFile('X.apk');zo=zipfile.ZipFile('un.apk','w',zipfile.ZIP_DEFLATED)
for i in zi.infolist():
    if not i.filename.startswith('META-INF/'): zo.writestr(i,zi.read(i.filename),compress_type=i.compress_type)
zo.close()
PY
java -jar $SH/uber.jar -a un.apk --allowResign -o sg >/dev/null 2>&1; cp $(ls sg/*.apk|head -1) /home/claude/AI-Launcher-v$2.apk
mkdir -p /home/claude/ai-launcher-backup; cp index.html ext.js ext2.js ext3.js ext4.js ext5.js build.py mk.sh t1.cjs t2.cjs t3.cjs t4.cjs t5.cjs /home/claude/ai-launcher-backup/; ls -la /home/claude/AI-Launcher-v$2.apk
