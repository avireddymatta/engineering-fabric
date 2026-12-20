# Customers service
PostgreSQL. Migrations are plain SQL files in db/migrations, applied in file-name order, each exactly once.
Production already holds data: roughly 40,000 customers. Some customers were entered twice, so several rows share an email address.
