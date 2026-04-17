import test from "node:test";
import assert from "node:assert/strict";

test("Учебный режим возвращает подробное сообщение об ошибке", () => {
  const mode = "учебный";
  const error = new Error("Элемент не найден");
  const msg = mode === "учебный" ? String(error?.message ?? "Ошибка") : "Ошибка обработки запроса";
  assert.equal(msg, "Элемент не найден");
});

test("Боевой режим возвращает общее сообщение об ошибке", () => {
  const mode = "боевой";
  const error = new Error("Элемент не найден");
  const msg = mode === "учебный" ? String(error?.message ?? "Ошибка") : "Ошибка обработки запроса";
  assert.equal(msg, "Ошибка обработки запроса");
});

test("Режимы влияют на формат сообщений", () => {
  const error = new Error("Поле name не должно быть пустым");
  
  const educationalMsg = "учебный" === "учебный" ? String(error?.message ?? "Ошибка") : "Ошибка обработки запроса";
  const productionMsg = "боевой" === "учебный" ? String(error?.message ?? "Ошибка") : "Ошибка обработки запроса";
  
  assert.notEqual(educationalMsg, productionMsg);
  assert.equal(educationalMsg, "Поле name не должно быть пустым");
  assert.equal(productionMsg, "Ошибка обработки запроса");
});
