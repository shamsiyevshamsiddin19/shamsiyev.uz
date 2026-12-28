#!/usr/bin/env python3
"""Read private Nginx visit logs, including compressed rotations, without printing keys."""
from collections import Counter, defaultdict
from datetime import datetime, timezone
from pathlib import Path
import gzip
import re


def daily_counts(paths):
    views = defaultdict(Counter)
    browsers = defaultdict(set)
    for path in paths:
        reader = gzip.open if path.suffix == ".gz" else open
        with reader(path, "rt", errors="replace") as rows:
            for row in rows:
                match = re.fullmatch(r"(\S+) (home|cv|resume) (anonymous|[0-9a-f]{24})", row.strip())
                if not match:
                    continue
                stamp, page, key = match.groups()
                try:
                    day = datetime.fromisoformat(stamp).astimezone(timezone.utc).date()
                except ValueError:
                    continue
                views[day][page] += 1
                if key != "anonymous":
                    browsers[day].add(key)
    for day in sorted(views, reverse=True):
        counts = views[day]
        yield day, sum(counts.values()), len(browsers[day]), counts["home"], counts["cv"], counts["resume"]


if __name__ == "__main__":
    print("Sana (UTC)  Ko‘rishlar  Brauzerlar  Bosh sahifa   CV   Rezyume")
    for day, total, visitors, home, cv, resume in daily_counts(
        Path("/var/log/nginx").glob("shamsiyev.uz.visits.log*")
    ):
        print(f"{day}  {total:10}  {visitors:10}  {home:11}  {cv:3}  {resume:8}")
