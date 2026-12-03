"""The language list must load even when the live one cannot be fetched."""
import tempfile
import unittest
from pathlib import Path
from unittest import mock

from lingogeek import engine


class IndexFallback(unittest.TestCase):
    def test_bundled_list_is_used_when_the_network_fails(self):
        with tempfile.TemporaryDirectory() as tmp:
            store = engine.ModelStore(Path(tmp))
            with mock.patch.object(engine, "_open", side_effect=OSError("no network")):
                pairs = store.index()
            self.assertGreater(len(pairs), 50)
            self.assertTrue(any(p.key == "en-es" for p in pairs))
            # Not cached, so the next call goes back to the network.
            self.assertFalse((Path(tmp) / "index.json").exists())
            self.assertIsNone(store._index)

    def test_live_list_is_cached(self):
        with tempfile.TemporaryDirectory() as tmp:
            store = engine.ModelStore(Path(tmp))
            payload = engine.FALLBACK_INDEX.read_bytes()
            fake = mock.MagicMock()
            fake.__enter__.return_value.read.return_value = payload
            with mock.patch.object(engine, "_open", return_value=fake):
                pairs = store.index()
            self.assertTrue((Path(tmp) / "index.json").exists())
            self.assertIs(store._index, pairs)


if __name__ == "__main__":
    unittest.main()
