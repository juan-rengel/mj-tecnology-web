import assert from "node:assert/strict";
import test from "node:test";
import { assertPagesPublication, businessIdentity, publication } from "../src/config/business.ts";

test("cadastro público contém apenas os dados comerciais autorizados", () => {
  assert.deepEqual(businessIdentity, {
    brand: "MJ Tecnology",
    responsible: "Juan José Rengel Linares",
    serviceModel: "Pessoa física, prestador autônomo",
    location: "Manaus — AM",
    serviceAvailability: "Atendimento online e visitas ao cliente mediante agendamento.",
    premises: "Sem estabelecimento aberto ao público.",
  });
});

test("domínio pretendido não libera o build na Cloudflare Pages", () => {
  assert.equal(publication.preferredOrigin, "https://mj-tecnology.pages.dev");
  assert.equal(publication.legalApproved, false);
  assert.throws(() => assertPagesPublication("1"), /Publicação bloqueada/);
  assert.doesNotThrow(() => assertPagesPublication(undefined));
});
