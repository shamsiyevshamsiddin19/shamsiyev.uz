import gzip
import tempfile
import unittest
from datetime import date
from pathlib import Path

from visits import daily_counts


class VisitReportTest(unittest.TestCase):
    def test_rotation_utc_rollover_anonymous_and_malformed_rows(self):
        with tempfile.TemporaryDirectory() as tmp:
            log = Path(tmp) / "visits.log"
            archive = Path(tmp) / "visits.log.1.gz"
            key = "a" * 24
            with gzip.open(archive, "wt") as old:
                old.write(f"2026-12-27T20:00:00+00:00 home {key}\n")
            log.write_text(
                f"2026-12-28T00:20:00+03:00 cv {key}\n"
                "2026-12-27T22:00:00+00:00 resume anonymous\n"
                "bad-time home anonymous\n"
                "2026-12-27T22:00:00+00:00 other anonymous\n"
                "2026-12-27T22:00:00+00:00 cv bad-key\n"
                "2026-12-28T00:01:00+00:00 home anonymous\n"
            )
            self.assertEqual(list(daily_counts([log, archive])), [
                (date(2026, 12, 28), 1, 0, 1, 0, 0),
                (date(2026, 12, 27), 3, 1, 1, 1, 1),
            ])
