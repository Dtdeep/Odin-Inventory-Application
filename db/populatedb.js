import { Client } from "pg";

const SQL = `
CREATE TYPE membership AS ENUM ('viewer','member','admin');
CREATE TABLE IF NOT EXISTS users(
    user_id INTEGER PRIMARY KEY GENERATED ALWAYS AS IDENTITY,
    first_name VARCHAR(256) NOT NULL,
    last_name VARCHAR(256) NOT NULL, 
    user_name VARCHAR(256) NOT NULL,
    phashword VARCHAR(256) NOT NULL,
    membership_status membership NOT NULL DEFAULT "viewer",
)

CREATE TABLE IF NOT EXISTS cat_pattern(
    cat_pattern_id INTEGER PRIMARY KEY GENERATED ALWAYS AS IDENTITY,
    pattern_name VARCHAR(256) NOT NULL,
    description VARCHAR(1024),
    created_by INTEGER REFERENCES users(user_id) NOT NULL,
    time_created TIMESTAMPTZ NOT NULL
);

CREATE TABLE IF NOT EXISTS cat (
    cat_id INTEGER PRIMARY KEY GENERATED ALWAYS AS IDENTITY,
    cat_name VARCHAR(128) NOT NULL,
    birth_date DATE,
    sex VARCHAR(100),
    isAlive BOOL,
    cat_description VARCHAR(1024),
    cat_pattern_id INTEGER REFERENCES cat_pattern(cat_pattern_id),
    mother_id INTEGER REFERENCES cat(cat_id),
    created_by INTEGER REFERENCES users(user_id) NOT NULL,
    time_created time_created TIMESTAMPTZ NOT NULL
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
