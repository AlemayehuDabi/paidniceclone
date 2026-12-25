import { defineModule } from "@/core/module";

export const invoicesModule = defineModule({
  id: "invoices",
  dependsOn: ["customers"],
});
