import { defineModule } from "@/core/module";

export const remindersModule = defineModule({
  id: "reminders",
  dependsOn: ["invoices", "schedules", "messages"],
});
