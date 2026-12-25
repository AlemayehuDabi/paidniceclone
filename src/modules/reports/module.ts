import { defineModule } from "@/core/module";

export const reportsModule = defineModule({
  id: "reports",
  dependsOn: ["invoices"],
});
