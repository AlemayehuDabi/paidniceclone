import { defineModule } from "@/core/module";

export const importsModule = defineModule({
  id: "imports",
  dependsOn: ["customers", "invoices"],
});
