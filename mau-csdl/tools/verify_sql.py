"""Chạy thật lời giải SQL trên SQL Server: python verify_sql.py <schema.sql> <solutions.json> [collation]

- tạo CSDL tạm KT_<tên file>, chạy DDL + dữ liệu mẫu;
- chạy từng sol và alt; báo lỗi nếu câu lỗi, nếu sol và alt khác kết quả (so như tập dòng),
  hoặc nếu kết quả rỗng mà không có cờ emptyOk;
- mục có mustFail: phải bị chặn (lỗi RAISERROR 50000 hoặc vi phạm CHECK 547);
  mục có expect: các dòng kết quả phải đúng như expect;
- luôn DROP DATABASE ở cuối (kể cả khi lỗi). Thoát mã 1 nếu có lỗi.
"""
import json
import os
import re
import subprocess
import sys
import tempfile

BASE = ["sqlcmd", "-S", "localhost", "-E", "-C", "-f", "65001"]


def run(db, sql=None, path=None):
    """Trả về (ok, các dòng). Dùng file tạm UTF-8 có BOM để giữ tiếng Việt."""
    tmp = None
    if sql is not None:
        fd, tmp = tempfile.mkstemp(suffix=".sql")
        with os.fdopen(fd, "w", encoding="utf-8-sig") as f:
            f.write("SET NOCOUNT ON;\n" + sql + "\n")
        path = tmp
    try:
        args = BASE + ["-b", "-h", "-1", "-W", "-s", "|", "-w", "65535", "-i", os.path.abspath(path)]  # abspath đổi / thành dấu gạch ngược: sqlcmd hiểu "/Users" là tham số /U
        if db:
            args += ["-d", db]
        p = subprocess.run(args, capture_output=True, stdin=subprocess.DEVNULL)
        out = p.stdout.decode("utf-8", "replace") + p.stderr.decode("utf-8", "replace")
        lines = [ln.rstrip() for ln in out.splitlines() if ln.strip()]
        bad = p.returncode != 0 or any(ln.startswith(("Msg ", "Sqlcmd: Error")) for ln in lines)
        return (not bad), lines
    finally:
        if tmp:
            os.remove(tmp)


def main():
    sys.stdout.reconfigure(encoding="utf-8")  # console Windows mặc định cp1252, in tiếng Việt bị lỗi
    schema, sols = sys.argv[1], sys.argv[2]
    coll = f" COLLATE {sys.argv[3]}" if len(sys.argv) > 3 and sys.argv[3] else ""
    db = "KT_" + re.sub(r"\W", "_", os.path.splitext(os.path.basename(schema))[0])
    with open(sols, encoding="utf-8") as f:
        items = json.load(f)
    errors = 0
    ok, out = run("master", f"IF DB_ID('{db}') IS NOT NULL DROP DATABASE {db}; CREATE DATABASE {db}{coll};")
    if not ok:
        print("Không tạo được CSDL:", *out, sep="\n  ")
        return 1
    try:
        ok, out = run(db, path=schema)
        if not ok:
            print("Lỗi khi chạy", schema, *out, sep="\n  ")
            return 1
        for it in items:
            ok, rows = run(db, it["sol"])
            if it.get("mustFail"):
                blocked = not ok and any(ln.startswith(("Msg 50000", "Msg 547")) for ln in rows)
                if not blocked:
                    errors += 1
                print(f"{it['id']:<12} {'bị chặn' if blocked else 'KHÔNG BỊ CHẶN'}: " + " ; ".join(ln for ln in rows if not ln.startswith("Msg "))[:160])
                continue
            if not ok:
                errors += 1
                print(f"[LỖI] {it['id']} sol:", *rows, sep="\n    ")
                continue
            status = "ok"
            norm = lambda rs: ["|".join(c.strip() for c in r.split("|")) for r in rs]  # bỏ khoảng trắng đệm của char(n)
            if it.get("expect") is not None and norm(rows) != norm(it["expect"]):
                errors += 1
                status = "SAI KQ"
                print(f"[SAI KQ] {it['id']} mong đợi:", *it["expect"], sep="\n    ")
            if not rows and not it.get("emptyOk"):
                errors += 1
                status = "RỖNG"
            for k, a in enumerate(it.get("alt", [])):
                ok2, rows2 = run(db, a)
                if not ok2:
                    errors += 1
                    status = f"alt{k + 1} LỖI"
                    print(f"[LỖI] {it['id']} alt{k + 1}:", *rows2, sep="\n    ")
                elif sorted(rows2) != sorted(rows):
                    errors += 1
                    status = f"alt{k + 1} KHÁC"
                    print(f"[KHÁC] {it['id']} alt{k + 1}:", *rows2, sep="\n    ")
            print(f"{it['id']:<12} {status:<9} {len(rows)} dòng: " + " ; ".join(rows[:6]) + (" ..." if len(rows) > 6 else ""))
    finally:
        run("master", f"IF DB_ID('{db}') IS NOT NULL BEGIN ALTER DATABASE {db} SET SINGLE_USER WITH ROLLBACK IMMEDIATE; DROP DATABASE {db}; END")
    print(f"== {os.path.basename(schema)}: {len(items)} câu, {errors} lỗi")
    return 1 if errors else 0


if __name__ == "__main__":
    sys.exit(main())
