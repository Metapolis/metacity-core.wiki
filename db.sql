BEGIN;

CREATE TABLE credential
(
  access_key character varying NOT NULL,
  secret character varying(250) NOT NULL,
  CONSTRAINT credential_pkey PRIMARY KEY (access_key)
)
WITH (
  OIDS=FALSE
);
ALTER TABLE credential
  OWNER TO metacity;

COMMIT;