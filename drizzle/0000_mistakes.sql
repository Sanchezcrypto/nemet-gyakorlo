CREATE TABLE mistakes (
 id TEXT PRIMARY KEY NOT NULL,
 learner TEXT NOT NULL,
 recorded_at INTEGER NOT NULL,
 lesson INTEGER NOT NULL,
 activity TEXT NOT NULL,
 topic TEXT NOT NULL,
 prompt TEXT NOT NULL,
 expected TEXT NOT NULL,
 submitted TEXT NOT NULL
);
