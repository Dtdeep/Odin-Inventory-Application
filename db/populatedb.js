import { Client } from "pg";

const SQL = `
CREATE TYPE membership AS ENUM ('viewer','member','admin');
CREATE TYPE sex_cat AS ENUM ('male','female','null');
CREATE TABLE IF NOT EXISTS users(
    user_id INTEGER PRIMARY KEY GENERATED ALWAYS AS IDENTITY,
    first_name VARCHAR(256) NOT NULL,
    last_name VARCHAR(256) NOT NULL, 
    user_name VARCHAR(256) NOT NULL UNIQUE,
    phashword VARCHAR(256) NOT NULL,
    membership_status membership NOT NULL DEFAULT 'viewer'
);

CREATE TABLE IF NOT EXISTS cat_pattern(
    cat_pattern_id INTEGER PRIMARY KEY GENERATED ALWAYS AS IDENTITY,
    pattern_name VARCHAR(256) NOT NULL,
    description VARCHAR(1024),
    created_by INTEGER REFERENCES users(user_id) NOT NULL,
    time_created TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS cat (
    cat_id INTEGER PRIMARY KEY GENERATED ALWAYS AS IDENTITY,
    cat_name VARCHAR(128) NOT NULL UNIQUE,
    birth_date DATE,
    sex sex_cat,
    is_alive BOOL,
    cat_description VARCHAR(1024),
    cat_pattern_id INTEGER REFERENCES cat_pattern(cat_pattern_id) ON DELETE SET NULL,
    mother_id INTEGER REFERENCES cat(cat_id) ON DELETE SET NULL,
    created_by INTEGER REFERENCES users(user_id) NOT NULL,
    time_created TIMESTAMPTZ NOT NULL DEFAULT now()
);
`;
//changed personality to cat_description
const main = async () => {
  console.log("Seeding....");
  const client = new Client({ connectionString: process.argv[2] });
  await client.connect();
  await client.query(SQL);
  await client.end();
  console.log("DONE!");
};

main();
