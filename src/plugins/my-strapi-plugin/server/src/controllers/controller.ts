import type { Core } from "@strapi/strapi";
import { errors } from "@strapi/utils";

const controller = ({ strapi }: { strapi: Core.Strapi }) => ({
  index() {
    throw new errors.ValidationError("This is a validation error example");
  },
});

export default controller;
