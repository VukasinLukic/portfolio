import { test } from "node:test";
import assert from "node:assert/strict";
import { hexColorSchema, slugSchema } from "../src/schema/common.ts";

//slug: mala slova, brojevi i po jedna crtica izmedju reci, 3-40 znakova
test("slug accepts lowercase words joined by single hyphens", () => {
    assert.equal(slugSchema.safeParse("ana-markovic").success, true);
});

test("slug rejects uppercase letters", () => {
    assert.equal(slugSchema.safeParse("Ana").success, false);
});

test("slug rejects values shorter than 3 characters", () => {
    assert.equal(slugSchema.safeParse("a").success, false);
});

test("slug rejects double hyphens", () => {
    assert.equal(slugSchema.safeParse("ana--m").success, false);
});

//boja: samo pun oblik #RRGGBB
test("color accepts #RRGGBB", () => {
    assert.equal(hexColorSchema.safeParse("#1A2B3C").success, true);
});

test("color rejects short #RGB form", () => {
    assert.equal(hexColorSchema.safeParse("#FFF").success, false);
});
