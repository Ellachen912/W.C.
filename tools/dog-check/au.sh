cd /home/claude/t; for a in $1; do python3 audit.py $a ${2:-day} ${3:-4} 2>&1 | bash f.sh; done
