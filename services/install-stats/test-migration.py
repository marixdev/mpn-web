"""Regression checks for safe routing and rollback without a production database."""
import importlib.util
import pathlib
import unittest

HERE = pathlib.Path(__file__).parent
spec = importlib.util.spec_from_file_location('layout', HERE / 'migrate-panel-layout.py')
layout = importlib.util.module_from_spec(spec)
spec.loader.exec_module(layout)


class Routes(unittest.TestCase):
    def setUp(self):
        self.vhost = (HERE.parent.parent / 'deploy/mpanel.vhost.conf').read_text()

    def test_private_configuration_and_direct_php_protection(self):
        v = layout.replace_routes(self.vhost)
        self.assertEqual(v.count('fastcgi_param SCRIPT_FILENAME /home/mpanelweb/htdocs/api/installations.php;'), 2)
        self.assertIn(r'location ~* \.php(?:/|$) { return 404; }', v)
        self.assertEqual(v.count('include fastcgi_params;'), 2)
        source = layout.public_api((HERE / 'api.php').read_text())
        self.assertIn("file_get_contents('/home/mpanelweb/.install-stats/config.json')", source)
        self.assertEqual(layout.public_api(source), source)

    def test_pause_prevents_reports_during_copy_and_preserves_site(self):
        v = layout.replace_routes(self.vhost, paused=True)
        self.assertEqual(v.count('return 503;'), 2)
        self.assertNotIn('fastcgi_pass', v)
        self.assertEqual(v.split(layout.BEGIN)[0], self.vhost.split(layout.BEGIN)[0])
        self.assertEqual(v.split(layout.END)[1], self.vhost.split(layout.END)[1])
        self.assertEqual(layout.replace_routes(v), layout.replace_routes(self.vhost))

    def test_ambiguous_configurations_fail_closed(self):
        for v in ['', self.vhost + self.vhost, self.vhost.replace(layout.END, '')]:
            with self.assertRaises(RuntimeError):
                layout.replace_routes(v)
        with self.assertRaises(RuntimeError):
            layout.public_api('<?php /* unknown entry point */')


if __name__ == '__main__':
    unittest.main()
