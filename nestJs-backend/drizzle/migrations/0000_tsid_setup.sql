CREATE DOMAIN TSID AS BIGINT
    CHECK (VALUE > 0);

CREATE
OR REPLACE FUNCTION tsid_id() RETURNS TSID AS
$$
DECLARE
    -- this code has been acquired from https://gist.github.com/fabiolimace/6d8d2a4abf67d54d025eca26bcbd1cde/
    -- Milliseconds precision
C_MILLI_PREC TSID := 10 ^ 3;
    -- Random component bit length: 22 bits
    C_RANDOM_LEN
bigint := 2 ^ 22;
    -- TSID epoch: seconds since 2020-01-01Z
    -- extract(epoch from '2020-01-01'::date)
    C_TSID_EPOCH
TSID := 1577836800;
BEGIN
RETURN ((floor((extract('epoch' from clock_timestamp()) - C_TSID_EPOCH) * C_MILLI_PREC) *
         C_RANDOM_LEN)::TSID) + (floor(random() * C_RANDOM_LEN)::TSID);
END
$$
LANGUAGE plpgsql;
