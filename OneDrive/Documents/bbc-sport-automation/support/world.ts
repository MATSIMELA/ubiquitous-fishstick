import { IWorldOptions, setWorldConstructor } from "@cucumber/cucumber";
import { Browser, Page } from "@playwright/test";

export interface ICustomWorld {
  browser?: Browser;
  page?: Page;
  results?: any;
}

class CustomWorld implements ICustomWorld {
  browser?: Browser;
  page?: Page;
  results?: any;

  constructor(options: IWorldOptions) {}
}

setWorldConstructor(CustomWorld);
