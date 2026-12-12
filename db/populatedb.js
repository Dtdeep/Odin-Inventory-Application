import { Client } from "pg";

const SQL = `
CREATE TABLE IF NOT EXISTS cat_pattern(
    cat_pattern_id INTEGER PRIMARY KEY GENERATED ALWAYS AS IDENTITY,
    pattern_name VARCHAR(256),
    description VARCHAR(1024)
);

CREATE TABLE IF NOT EXISTS cat (
    cat_id INTEGER PRIMARY KEY GENERATED ALWAYS AS IDENTITY,
    cat_name VARCHAR(128),
    birth_date DATE,
    sex VARCHAR(100),
    isAlive BOOL,
    personality VARCHAR(1024),
    cat_pattern_id INTEGER REFERENCES cat_pattern(cat_pattern_id),
    mother_id INTEGER REFERENCES cat(cat_id)
);

INSERT INTO cat_pattern(pattern_name,description) VALUES 
('Calico','Calico is a tricolored pattern made up of large, irregular patches of black, orange, and white. As with the tortoiseshell pattern, calico cats are almost always female because the genes that create the color pattern are sex-linked.');

INSERT INTO cat(cat_name,birth_date,sex,isAlive,personality,cat_pattern_id,mother_id) VALUES ('Mikay','2019-3-10','female','true','Mikay is a maldita cat of the cat',1,null);
`;

const main = async () => {
  console.log("Seeding....");
  const client = new Client({ connectionString: process.argv[2] });
  await client.connect();
  await client.query(SQL);
  await client.end();
  console.log("DONE!");
};

main();
