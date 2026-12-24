import { test } from "node:test";
import assert from "node:assert/strict";
import { contrastRatio, MIN_CONTRAST } from "../src/theme/contrast.ts";

//racunanje sa decimalama nije sasvim tacno, pa poredimo sa malom tolerancijom
function assertClose(actual: number, expected: number) {
    assert.ok(Math.abs(actual - expected) < 0.01, `expected ${expected}, got ${actual}`);
}

test("black on white is 21:1", () => {
    assertClose(contrastRatio("#000000", "#FFFFFF"), 21);
});

test("order of colors does not matter", () => {
    assertClose(contrastRatio("#FFFFFF", "#000000"), 21);
});

test("white on white is 1:1", () => {
    assertClose(contrastRatio("#FFFFFF", "#FFFFFF"), 1);
});

//NFZ-11: granica je 4.5:1; #767676 je najsvetlija siva koja prolazi na beloj
test("minimum contrast is 4.5", () => {
    assert.equal(MIN_CONTRAST, 4.5);
});

test("#767676 on white passes the 4.5:1 limit", () => {
    assert.ok(contrastRatio("#767676", "#FFFFFF") >= MIN_CONTRAST);
});

test("#777777 on white fails the 4.5:1 limit", () => {
    assert.ok(contrastRatio("#777777", "#FFFFFF") < MIN_CONTRAST);
});
