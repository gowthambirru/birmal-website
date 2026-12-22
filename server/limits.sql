CREATE TABLE IF NOT EXISTS enquiry_limits (
  bucket TEXT PRIMARY KEY,
  expires INTEGER NOT NULL,
  attempts INTEGER NOT NULL
);
CREATE INDEX IF NOT EXISTS expiry ON enquiry_limits(expires);
