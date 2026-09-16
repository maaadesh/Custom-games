import { test } from "node:test";
import assert from "node:assert/strict";

import {
  ALLOWED_GUILD_ID,
  FORBIDDEN_GUILD_ID,
  EXPECTED_GUILD_NAME,
  GuildGuardError,
  assertGuild,
  checkGuildName,
  isAllowedGuild,
  resolveGuildId,
  withGuild,
} from "../src/guard.js";

/* The guard is the only thing standing between a misrouted call and someone
   else's community, so it is tested against the shapes discord.js actually
   hands callers, plus the malformed input that a bug would produce. */

test("the two guild IDs are distinct", () => {
  assert.notEqual(ALLOWED_GUILD_ID, FORBIDDEN_GUILD_ID);
});

test("resolveGuildId accepts the shapes discord.js passes around", () => {
  assert.equal(resolveGuildId(ALLOWED_GUILD_ID), ALLOWED_GUILD_ID);
  assert.equal(resolveGuildId({ id: ALLOWED_GUILD_ID }), ALLOWED_GUILD_ID);
  assert.equal(resolveGuildId({ guildId: ALLOWED_GUILD_ID }), ALLOWED_GUILD_ID);
  assert.equal(
    resolveGuildId({ guild: { id: ALLOWED_GUILD_ID } }),
    ALLOWED_GUILD_ID,
  );
  assert.equal(resolveGuildId(BigInt(ALLOWED_GUILD_ID)), ALLOWED_GUILD_ID);
  assert.equal(resolveGuildId(`  ${ALLOWED_GUILD_ID}  `), ALLOWED_GUILD_ID);
});

test("resolveGuildId refuses to guess at junk", () => {
  for (const bad of [null, undefined, "", "   ", {}, [], true, () => {}, NaN]) {
    assert.equal(resolveGuildId(bad), null, `should reject ${String(bad)}`);
  }
});

test("resolveGuildId rejects unsafe numbers rather than mangling them", () => {
  // A snowflake exceeds MAX_SAFE_INTEGER; coercing it would silently corrupt
  // the value, which is far worse than refusing it.
  assert.equal(resolveGuildId(1549204372355813549), null);
  assert.equal(resolveGuildId(1.5e21), null);
  assert.equal(resolveGuildId(42), "42"); // safe integer, still not allowed later
});

test("assertGuild lets the authorised guild through", () => {
  assert.equal(assertGuild(ALLOWED_GUILD_ID), ALLOWED_GUILD_ID);
  assert.equal(assertGuild({ id: ALLOWED_GUILD_ID }), ALLOWED_GUILD_ID);
});

test("assertGuild aborts loudly on the forbidden guild", () => {
  assert.throws(
    () => assertGuild(FORBIDDEN_GUILD_ID, "create channel"),
    (err) => {
      assert.ok(err instanceof GuildGuardError);
      assert.equal(err.reason, "forbidden");
      assert.equal(err.actual, FORBIDDEN_GUILD_ID);
      assert.match(err.message, /ABORT create channel/);
      return true;
    },
  );
});

test("assertGuild rejects any other guild", () => {
  assert.throws(
    () => assertGuild("999999999999999999"),
    (err) => err.reason === "mismatch",
  );
});

test("assertGuild rejects a DM or unresolvable target", () => {
  for (const bad of [null, undefined, {}, ""]) {
    assert.throws(
      () => assertGuild(bad),
      (err) => err.reason === "unresolved",
      `should refuse ${String(bad)}`,
    );
  }
});

test("a near-miss ID does not slip through", () => {
  // Digit transposition, truncation, an extra digit, and a whitespace variant.
  for (const near of [
    "1549204372355813548",
    "154920437235581354",
    "15492043723558135490",
    "1549204372355813549​", // zero-width space
  ]) {
    assert.throws(
      () => assertGuild(near),
      (err) => err instanceof GuildGuardError,
      `should refuse near-miss ${near}`,
    );
  }
});

test("isAllowedGuild answers without throwing", () => {
  assert.equal(isAllowedGuild(ALLOWED_GUILD_ID), true);
  assert.equal(isAllowedGuild(FORBIDDEN_GUILD_ID), false);
  assert.equal(isAllowedGuild(null), false);
});

test("withGuild runs the action only for the authorised guild", async () => {
  let ran = false;
  const result = await withGuild(ALLOWED_GUILD_ID, "post", async (id) => {
    ran = true;
    return `posted to ${id}`;
  });
  assert.equal(ran, true);
  assert.equal(result, `posted to ${ALLOWED_GUILD_ID}`);
});

test("withGuild never invokes the action for the forbidden guild", async () => {
  let ran = false;
  await assert.rejects(
    () => withGuild(FORBIDDEN_GUILD_ID, "delete channel", async () => {
      ran = true;
    }),
    (err) => err.reason === "forbidden",
  );
  assert.equal(ran, false, "the action must never have executed");
});

test("checkGuildName cross-checks without blocking", () => {
  assert.equal(checkGuildName({ name: EXPECTED_GUILD_NAME }), true);

  const warnings = [];
  // A rename is legitimate: report it, but do not treat it as authorisation
  // either way — the ID already decided.
  assert.equal(
    checkGuildName({ id: ALLOWED_GUILD_ID, name: "Mikero SMP" }, (m) =>
      warnings.push(m),
    ),
    false,
  );
  assert.equal(warnings.length, 1);
  assert.match(warnings[0], /Proceeding/);
});

test("a matching name does not authorise a wrong ID", () => {
  // The whole point: the forbidden guild could rename itself to match.
  assert.throws(
    () =>
      assertGuild({ id: FORBIDDEN_GUILD_ID, name: EXPECTED_GUILD_NAME }),
    (err) => err.reason === "forbidden",
  );
});
