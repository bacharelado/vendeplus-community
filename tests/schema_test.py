import pathlib
import sqlite3
import unittest

ROOT = pathlib.Path(__file__).resolve().parents[1]
MIGRATION = ROOT / "migrations" / "0001_initial.sql"


class InitialSchemaTests(unittest.TestCase):
    def setUp(self):
        self.db = sqlite3.connect(":memory:")
        self.db.execute("PRAGMA foreign_keys = ON")
        self.sql = MIGRATION.read_text(encoding="utf-8")
        self.db.executescript(self.sql)

    def tearDown(self):
        self.db.close()

    def test_migration_is_repeatable(self):
        self.db.executescript(self.sql)

    def test_schema_starts_empty(self):
        for table in ("sellers", "accounts", "sessions", "listings", "reports"):
            count = self.db.execute(f"SELECT COUNT(*) FROM {table}").fetchone()[0]
            self.assertEqual(count, 0, table)

    def test_public_registration_defaults_to_seller_role(self):
        self.db.execute(
            "INSERT INTO sellers(id, display_name, whatsapp) VALUES ('seller-1', 'Vendedor', '5592999999999')"
        )
        self.db.execute(
            "INSERT INTO accounts(id, email, password_hash) VALUES ('seller-1', 'seller@example.invalid', 'hash')"
        )
        role = self.db.execute("SELECT role FROM accounts WHERE id='seller-1'").fetchone()[0]
        self.assertEqual(role, "seller")

    def test_rejects_unknown_role_and_invalid_listing_price(self):
        self.db.execute(
            "INSERT INTO sellers(id, display_name, whatsapp) VALUES ('seller-1', 'Vendedor', '5592999999999')"
        )
        with self.assertRaises(sqlite3.IntegrityError):
            self.db.execute(
                "INSERT INTO accounts(id, email, password_hash, role) VALUES ('seller-1', 'seller@example.invalid', 'hash', 'superuser')"
            )
        self.db.execute(
            "INSERT INTO accounts(id, email, password_hash) VALUES ('seller-1', 'seller@example.invalid', 'hash')"
        )
        with self.assertRaises(sqlite3.IntegrityError):
            self.db.execute(
                """INSERT INTO listings(id, seller_id, title, description, price_cents, category, condition, neighborhood)
                   VALUES ('listing-1', 'seller-1', 'Produto teste', 'Descrição de teste válida', 0, 'Casa', 'Novo', 'Centro')"""
            )

    def test_only_service_can_omit_price(self):
        self.db.execute(
            "INSERT INTO sellers(id, display_name, whatsapp) VALUES ('seller-1', 'Vendedor', '5592999999999')"
        )
        with self.assertRaises(sqlite3.IntegrityError):
            self.db.execute(
                """INSERT INTO listings(id, seller_id, title, description, category, condition, neighborhood)
                   VALUES ('listing-1', 'seller-1', 'Produto teste', 'Descrição de teste válida', 'Casa', 'Novo', 'Centro')"""
            )


if __name__ == "__main__":
    unittest.main(verbosity=2)
