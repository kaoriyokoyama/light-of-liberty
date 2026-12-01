import { appRoot } from "@prisma/composer";
import webService from "./src/service.ts";

export default appRoot("light-of-liberty", ({ provision }) => {
  provision(webService);
});
