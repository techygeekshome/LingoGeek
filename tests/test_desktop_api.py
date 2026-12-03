"""The object handed to pywebview must expose choose_files and nothing else."""
import inspect
import sys
import types
import unittest

# pywebview is not needed to check the shape of the API object.
if "webview" not in sys.modules:
    stub = types.ModuleType("webview")
    stub.OPEN_DIALOG = 10
    stub.Window = object
    sys.modules["webview"] = stub

from app.desktop_api import DesktopApi  # noqa: E402


class ApiShape(unittest.TestCase):
    def test_only_choose_files_is_public(self):
        api = DesktopApi()
        public = [n for n in dir(api) if not n.startswith("_")]
        self.assertEqual(public, ["choose_files"])

    def test_no_public_attribute_holds_an_object(self):
        # pywebview recurses into any public, non-callable attribute. A window
        # stored that way breaks the whole JavaScript API (1.0.2 and 1.0.3).
        api = DesktopApi()
        api._window = object()
        for name in dir(api):
            if name.startswith("_"):
                continue
            self.assertTrue(inspect.ismethod(getattr(api, name)), name)


if __name__ == "__main__":
    unittest.main()
