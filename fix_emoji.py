import io
import re

p = r"C:\Users\trini\Desktop\triviral-app\src\data\library\conditions.ts"
s = io.open(p, encoding="utf-8").read()

# Fix corrupted alligator emoji between Thai text and the literal \n\n escape
s2 = re.sub(
    r"(\u0e15\u0e32\u0e08\u0e23\u0e30\u0e40\u0e02\u0e49 ).*?(\\n\\n\u0e41\u0e17\u0e47\u0e01)",
    lambda m: m.group(1) + "\U0001F40A" + m.group(2),
    s,
)
# Fix corrupted char before the joy emoji at end of that bodyTh line
s2 = re.sub(
    r"(\u0e44\u0e14\u0e49\u0e40\u0e2a\u0e21\u0e2d ).*?(\U0001F602\",)",
    lambda m: m.group(1) + m.group(2),
    s2,
)

if s2 != s:
    io.open(p, "w", encoding="utf-8", newline="").write(s2)
    print("FIXED")
else:
    print("NOCHANGE")

# Scan all library files for replacement chars
import glob

for f in glob.glob(
    r"C:\Users\trini\Desktop\triviral-app\src\data\library\*.ts"
):
    content = io.open(f, encoding="utf-8").read()
    if "\ufffd" in content:
        print("REPLACEMENT CHAR FOUND:", f)
print("scan done")
