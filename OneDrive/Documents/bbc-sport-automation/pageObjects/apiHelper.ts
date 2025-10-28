import { APIRequestContext, request, expect } from "@playwright/test";
import Ajv from "ajv";
import draft6MetaSchema from "ajv/dist/refs/json-schema-draft-06.json";
import schema from "../schemas/restcountries_schema[9384629].json";

export class ApiHelper {
  private apiContext!: APIRequestContext;
  private ajv: Ajv;

  constructor() {
    // Enable AJV Draft-06 support manually
    this.ajv = new Ajv({ allErrors: true, strict: false });
    this.ajv.addMetaSchema(draft6MetaSchema);
  }

  async init() {
    this.apiContext = await request.newContext({
      extraHTTPHeaders: {
        "User-Agent": "Mozilla/5.0 (Playwright API Test)",
        Accept: "application/json",
      },
    });
  }

  async getAllCountries() {
    const url = "https://restcountries.com/v3.1/all?fields=name,flags";
    const response = await this.apiContext.get(url);

    console.log(`GET ${url} → ${response.status()}`);

    if (!response.ok()) {
      const text = await response.text();
      console.error(" API call failed:", response.status(), text.slice(0, 200));
      throw new Error(`API call failed with status ${response.status()}`);
    }

    const json = await response.json();
    console.log(`Retrieved ${json.length} countries`);
    expect(Array.isArray(json)).toBeTruthy();

    return json;
  }

  async validateResponseSchema(responseBody: any) {
    const validate = this.ajv.compile(schema);
    const valid = validate(responseBody);

    if (!valid) {
      console.error("Schema validation errors:");
      console.table(
        validate.errors?.map((e) => ({
          path: e.instancePath || "(root)",
          message: e.message,
        }))
      );
      throw new Error("Schema validation failed — see console output above.");
    }

    console.log("Schema validation passed successfully");
    expect(valid).toBeTruthy();
  }
}