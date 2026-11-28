-- Rollback: create_auth_tables
-- Created: 2026-11-27T09:23:17.504Z

-- Write your rollback SQL here

DROP TABLE IF EXISTS "verification";
DROP TABLE IF EXISTS "account";
DROP TABLE IF EXISTS "session";
DROP TABLE IF EXISTS "user";
