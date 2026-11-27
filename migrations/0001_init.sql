-- SMP PACKS: skema awal D1 (SQLite)
-- Semua wang dalam SEN (integer) untuk elak ralat perpuluhan. Masa dalam ISO 8601 (UTC).

PRAGMA foreign_keys = ON;

-- Pelanggan (peniaga F&B)
CREATE TABLE pelanggan (
  id            INTEGER PRIMARY KEY AUTOINCREMENT,
  emel          TEXT NOT NULL UNIQUE COLLATE NOCASE,
  nama          TEXT NOT NULL,
  telefon       TEXT,
  nama_kedai    TEXT,
  alamat        TEXT,
  zon           TEXT NOT NULL DEFAULT 'semenanjung' CHECK (zon IN ('semenanjung','sabahSarawak')),
  dicipta       TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ','now'))
);

-- Login guna kod sekali (OTP) ke emel; simpan hash kod sahaja
CREATE TABLE kod_login (
  emel          TEXT NOT NULL COLLATE NOCASE,
  kod_hash      TEXT NOT NULL,
  tamat         TEXT NOT NULL,
  cubaan        INTEGER NOT NULL DEFAULT 0,
  dicipta       TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ','now'))
);
CREATE INDEX idx_kod_login_emel ON kod_login(emel);

-- Sesi log masuk (pelanggan atau staf); simpan hash token sahaja
CREATE TABLE sesi (
  token_hash    TEXT PRIMARY KEY,
  pelanggan_id  INTEGER REFERENCES pelanggan(id) ON DELETE CASCADE,
  staf_id       INTEGER REFERENCES staf(id) ON DELETE CASCADE,
  tamat         TEXT NOT NULL,
  CHECK ((pelanggan_id IS NULL) <> (staf_id IS NULL))
);

-- Staf SMP (panel admin)
CREATE TABLE staf (
  id            INTEGER PRIMARY KEY AUTOINCREMENT,
  emel          TEXT NOT NULL UNIQUE COLLATE NOCASE,
  nama          TEXT NOT NULL,
  peranan       TEXT NOT NULL CHECK (peranan IN ('pemilik','sales','produksi')),
  aktif         INTEGER NOT NULL DEFAULT 1
);

-- Kod artwork untuk ulang order (SMP-BN-0001 / SMP-PW-0001); ulang order = tiada caj blok
CREATE TABLE artwork (
  kod           TEXT PRIMARY KEY,
  pelanggan_id  INTEGER NOT NULL REFERENCES pelanggan(id),
  produk        TEXT NOT NULL CHECK (produk IN ('bn','pw')),
  saiz          TEXT NOT NULL,
  r2_key        TEXT,                       -- PDF muktamad dalam R2
  dicipta       TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ','now'))
);

-- Order
CREATE TABLE pesanan (
  id              INTEGER PRIMARY KEY AUTOINCREMENT,
  kod             TEXT NOT NULL UNIQUE,     -- contoh SMP-2611-0001
  pelanggan_id    INTEGER NOT NULL REFERENCES pelanggan(id),
  status          TEXT NOT NULL DEFAULT 'menunggu_bayaran' CHECK (status IN (
                    'menunggu_bayaran','dibayar','design','menunggu_pengesahan',
                    'produksi','dihantar','selesai','dibatalkan')),
  zon             TEXT NOT NULL CHECK (zon IN ('semenanjung','sabahSarawak')),
  jumlah_barang_sen INTEGER NOT NULL,
  caj_blok_sen    INTEGER NOT NULL DEFAULT 0,
  pos_sen         INTEGER NOT NULL DEFAULT 0,
  kredit_guna_sen INTEGER NOT NULL DEFAULT 0,
  baucar_kod      TEXT REFERENCES baucar(kod),
  jumlah_bayar_sen INTEGER NOT NULL,        -- yang perlu dibayar melalui FPX
  kod_artwork     TEXT REFERENCES artwork(kod), -- jika ulang order
  ubah_kiraan     INTEGER NOT NULL DEFAULT 0,   -- 3 kali percuma, seterusnya RM30
  bayar_ref       TEXT,                     -- rujukan ToyyibPay
  dicipta         TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ','now')),
  dibayar_pada    TEXT,
  selesai_pada    TEXT
);
CREATE INDEX idx_pesanan_pelanggan ON pesanan(pelanggan_id);
CREATE INDEX idx_pesanan_status ON pesanan(status);

CREATE TABLE item_pesanan (
  id              INTEGER PRIMARY KEY AUTOINCREMENT,
  pesanan_id      INTEGER NOT NULL REFERENCES pesanan(id) ON DELETE CASCADE,
  produk          TEXT NOT NULL CHECK (produk IN ('bn','pw')),
  saiz            TEXT NOT NULL,
  kuantiti        INTEGER NOT NULL CHECK (kuantiti >= 1000),
  harga_seunit_sen INTEGER NOT NULL         -- harga dikunci semasa order
);

-- Versi design (PDF dari sales, simpan dalam R2)
CREATE TABLE design (
  id              INTEGER PRIMARY KEY AUTOINCREMENT,
  pesanan_id      INTEGER NOT NULL REFERENCES pesanan(id) ON DELETE CASCADE,
  versi           INTEGER NOT NULL,
  r2_key          TEXT NOT NULL,
  status          TEXT NOT NULL DEFAULT 'menunggu' CHECK (status IN ('menunggu','disahkan','minta_ubah')),
  nota_pelanggan  TEXT,
  dimuat_naik_oleh INTEGER REFERENCES staf(id),
  dicipta         TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ','now')),
  UNIQUE (pesanan_id, versi)
);

-- Lejar SMP Points: setiap kredit ada baki sendiri supaya tebusan potong ikut FIFO dan luput 12 bulan
CREATE TABLE lejar_pt (
  id              INTEGER PRIMARY KEY AUTOINCREMENT,
  pelanggan_id    INTEGER NOT NULL REFERENCES pelanggan(id),
  pt              INTEGER NOT NULL,         -- + kredit, - tebusan/luput
  baki_kredit     INTEGER,                  -- untuk baris kredit sahaja
  jenis           TEXT NOT NULL CHECK (jenis IN ('order','bonus_pertama','cabaran','tebus','luput','pelarasan')),
  ket             TEXT,
  pesanan_id      INTEGER REFERENCES pesanan(id),
  luput_pada      TEXT,                     -- untuk baris kredit
  dicipta         TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ','now'))
);
CREATE INDEX idx_lejar_pt_pelanggan ON lejar_pt(pelanggan_id);

-- Baucar hasil tebus points
CREATE TABLE baucar (
  kod             TEXT PRIMARY KEY,         -- SMPR-XXXXX
  pelanggan_id    INTEGER NOT NULL REFERENCES pelanggan(id),
  ganjaran        TEXT NOT NULL,            -- id katalog: rm10, apron, bunting, ...
  pt              INTEGER NOT NULL,
  zon             TEXT,
  pos_sen         INTEGER NOT NULL DEFAULT 0,
  status          TEXT NOT NULL DEFAULT 'aktif' CHECK (status IN ('aktif','diguna','dihantar','batal')),
  dicipta         TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ','now'))
);

-- Kredit akaun (order batal/design ditolak: tiada tunai dipulangkan, jadi kredit)
CREATE TABLE lejar_kredit (
  id              INTEGER PRIMARY KEY AUTOINCREMENT,
  pelanggan_id    INTEGER NOT NULL REFERENCES pelanggan(id),
  amaun_sen       INTEGER NOT NULL,         -- + masuk, - guna
  ket             TEXT NOT NULL,
  pesanan_id      INTEGER REFERENCES pesanan(id),
  staf_id         INTEGER REFERENCES staf(id),
  dicipta         TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ','now'))
);

-- Jejak audit tindakan staf
CREATE TABLE log_audit (
  id              INTEGER PRIMARY KEY AUTOINCREMENT,
  staf_id         INTEGER REFERENCES staf(id),
  tindakan        TEXT NOT NULL,
  butiran         TEXT,
  dicipta         TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ','now'))
);
