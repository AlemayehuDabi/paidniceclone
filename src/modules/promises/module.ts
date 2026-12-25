import { defineModule } from "@/core/module";

export const promisesModule = defineModule({
  id: "promises",
  dependsOn: ["invoices"],
});
