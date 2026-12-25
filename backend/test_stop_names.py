import csv
import json
import unittest
from pathlib import Path

from ml import DATASET


MOCK = Path(__file__).resolve().parents[1] / "frontend" / "src" / "data" / "mock"


class StopNamesTest(unittest.TestCase):
    def test_names_carry_no_prefix_the_interface_adds_itself(self):
        with (DATASET / "validate" / "schedule_plan.csv").open(encoding="utf-8", newline="") as source:
            names = {row["building_address"] for row in csv.DictReader(source)}
        self.assertEqual(sorted(name for name in names if name.startswith("ост.")), [])

    def test_mock_data_is_built_from_the_same_names(self):
        for name in ("snapshot.json", "alerts.json"):
            text = (MOCK / name).read_text(encoding="utf-8")
            self.assertNotIn("ост. «", json.dumps(json.loads(text), ensure_ascii=False), name)


if __name__ == "__main__":
    unittest.main()
